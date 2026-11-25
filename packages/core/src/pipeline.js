import { queryKey, partKey, vehicleKey } from './keys.js';
import * as cache from './cache.js';
import { nhtsaVehicle, wikimediaImages, ebayOffers, download } from './adapters.js';
import { seed } from './seed.js';

const TTL = Number(process.env.PARTS_TTL_MS ?? 24 * 60 * 60 * 1000);
const extOf = (title) => (String(title).match(/\.(jpe?g|png|webp)$/i)?.[1] ?? 'jpg').toLowerCase().replace('jpeg', 'jpg');

export function search(q) {
  const qk = queryKey(q);
  const entry = cache.getEntry(qk);
  if (!entry) {
    cache.enqueue({ id: qk, query: q, createdAt: new Date().toISOString() });
    cache.note('misses');
    return { state: 'miss', queued: true, queryKey: qk };
  }
  const age = Date.now() - Date.parse(entry.fetchedAt);
  if (age > TTL) {
    cache.enqueue({ id: qk, query: q, createdAt: new Date().toISOString() });
    cache.note('stales');
    return { state: 'stale', refreshing: true, data: entry, queryKey: qk };
  }
  cache.note('hits');
  return { state: 'hit', data: entry, queryKey: qk };
}

export async function gather(q) {
  const qk = queryKey(q), vk = vehicleKey(q), pk = partKey(q.part);
  const sources = {};
  let assetIds = [];

  const track = async (name, fn) => {
    cache.note('sourceFetches');
    try { sources[name] = await fn(); }
    catch (e) { sources[name] = { available: false, reason: e.message }; }
  };

  await track('vehicle', () => nhtsaVehicle(q));
  cache.putRecord('vehicles', vk, sources.vehicle);

  // Recycle: an already-cached vehicle reuses its photos with zero network.
  assetIds = cache.assetsForVehicle(vk);
  if (assetIds.length) {
    cache.touchAssets(assetIds);
    sources.images = { available: true, fromCache: true, count: assetIds.length };
  } else {
    await track('images', async () => {
      const found = await wikimediaImages({ ...q, limit: q.limit ?? 2 });
      for (const im of found) {
        const a = cache.writeAsset(await download(im.url), extOf(im.title), {
          ...im, vehicleKey: vk, queryKey: qk,
        });
        assetIds.push(a.id);
        if (a.reused) cache.note('assetReuse');
      }
      return { available: true, fromCache: false, count: assetIds.length };
    });
    if (!sources.images) sources.images = { available: false, reason: 'no licensed image matched' };
  }

  await track('offers', () => ebayOffers({ part: q.part, region: q.region }));
  if (sources.offers?.available === false) cache.note('offersUnavailable');

  const part = seed[pk] ?? { partKey: pk, oem: q.part, name: q.partName ?? 'unseeded', fitment: 'unverified' };
  cache.putRecord('parts', pk, { ...part, region: q.region });

  const entry = {
    queryKey: qk, vehicleKey: vk, partKey: pk, region: q.region,
    partIds: [pk], assetIds, sources, fetchedAt: new Date().toISOString(),
  };
  cache.putEntry(qk, entry);
  cache.dequeue(qk);
  return entry;
}

export async function drain() {
  const jobs = cache.pending();
  for (const job of jobs) await gather(job.query);
  return jobs.length;
}
