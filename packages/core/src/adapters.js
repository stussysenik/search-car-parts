import { slug, familyKey, relevanceScore } from './keys.js';

const UA = 'fitment-index/0.1 (research; senik456@gmail.com)';
const OPEN_LICENSES = ['cc0', 'public domain', 'cc by', 'cc by-sa'];
const strip = (s) => String(s ?? '').replace(/<[^>]*>/g, '').trim();

const json = async (url, headers = {}) => {
  const r = await fetch(url, {
    headers: { 'User-Agent': UA, ...headers },
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) throw new Error(`${r.status} ${new URL(url).host}`);
  return r.json();
};

async function commons(term, limit = 12) {
  const url = 'https://commons.wikimedia.org/w/api.php?action=query'
    + '&generator=search&gsrsearch=' + encodeURIComponent(term)
    + `&gsrnamespace=6&gsrlimit=${limit}`
    + '&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=640&format=json';
  const j = await json(url);
  return Object.values(j.query?.pages ?? {}).map((p) => {
    const ii = p.imageinfo?.[0], md = ii?.extmetadata ?? {};
    return {
      title: p.title, family: familyKey(p.title),
      url: ii?.thumburl, sourceUrl: ii?.descriptionurl,
      license: md.LicenseShortName?.value ?? '',
      artist: strip(md.Artist?.value),
      description: strip(md.ImageDescription?.value),
    };
  });
}

const licensed = (x) => x.url && /\.(jpe?g|png|webp)$/i.test(x.title)
  && OPEN_LICENSES.some((l) => x.license.toLowerCase().includes(l));

// Free, no key. Real make/model/year identity from NHTSA vPIC.
export async function nhtsaVehicle(q) {
  const j = await json(`https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMakeYear/make/${encodeURIComponent(q.make)}/modelyear/${q.year}?format=json`);
  const hit = (j.Results ?? []).find((r) => slug(r.Model_Name) === slug(q.model));
  return {
    source: 'nhtsa-vpic', available: true, verified: Boolean(hit),
    make: hit?.Make_Name ?? q.make, model: hit?.Model_Name ?? q.model,
    year: q.year, modelId: hit?.Model_ID ?? null,
  };
}

// Real CC photos of a car, ranked by make/model/generation/year in the title.
export async function wikimediaImages(q) {
  const ascii = (s) => String(s ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
  // Broad query: generation and year rank results, they do not filter them.
  const term = [ascii(q.make), q.model, q.year].filter(Boolean).join(' ');
  const seen = new Set();
  return (await commons(term, 12)).filter(licensed).map((x) => ({
    ...x, score: relevanceScore(q, `${x.title} ${x.description}`),
  })).filter((x) => x.score >= 6 && !seen.has(x.family) && seen.add(x.family))
    .sort((a, b) => b.score - a.score)
    .slice(0, q.limit ?? 2);
}

// Real CC photos of a part type, ranked by how many query tokens the title holds.
export async function partImages(part, limit = 1) {
  const term = part.query ?? part.name;
  const tokens = term.toLowerCase().split(/\s+/).filter((t) => t.length > 3);
  const prefer = part.prefer ?? [];
  const reject = part.reject ?? [];
  return (await commons(term, 12)).filter(licensed).map((x) => {
    const title = x.title.toLowerCase();
    const score = tokens.reduce((n, t) => n + (title.includes(t) ? 2 : 0), 0)
      + (prefer.some((p) => title.includes(p)) ? 6 : 0)
      - (reject.some((r) => title.includes(r)) ? 20 : 0);
    return { ...x, score };
  }).filter((x) => x.score >= 2)
    .sort((a, b) => b.score - a.score || a.title.length - b.title.length)
    .slice(0, limit);
}

export async function download(url) {
  const r = await fetch(url, {
    headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000),
  });
  if (!r.ok) throw new Error(`${r.status} image download`);
  return Buffer.from(await r.arrayBuffer());
}

// eBay Browse needs credentials; missing keys return an honest gap, never a price.
export async function ebayOffers(q) {
  const id = process.env.EBAY_CLIENT_ID, secret = process.env.EBAY_CLIENT_SECRET;
  if (!id || !secret) {
    return { source: 'ebay-browse', available: false, reason: 'credentials missing — no prices invented' };
  }
  const auth = Buffer.from(`${id}:${secret}`).toString('base64');
  const t = await fetch('https://api.ebay.com/identity/v1/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded', Authorization: `Basic ${auth}` },
    body: 'grant_type=client_credentials&scope=https%3A%2F%2Fapi.ebay.com%2Foauth%2Fapi_scope',
  }).then((r) => r.json());
  const url = 'https://api.ebay.com/buy/browse/v1/item_summary/search?q='
    + encodeURIComponent(q.part) + '&limit=5';
  const j = await json(url, { Authorization: `Bearer ${t.access_token}` });
  return {
    source: 'ebay-browse', available: true,
    offers: (j.itemSummaries ?? []).map((o) => ({
      title: o.title, price: o.price?.value, currency: o.price?.currency,
      seller: o.seller?.username, url: o.itemWebUrl,
    })),
  };
}
