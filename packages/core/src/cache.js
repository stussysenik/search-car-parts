import fs from 'node:fs';
import path from 'node:path';
import { sha256 } from './keys.js';

const root = () => process.env.PARTS_CACHE_DIR || path.resolve('.cache');
const dir = (...p) => path.join(root(), ...p);
const read = (f, fallback) => {
  try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return fallback; }
};
const write = (f, v) => {
  fs.mkdirSync(path.dirname(f), { recursive: true });
  const tmp = `${f}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(v, null, 2));
  fs.renameSync(tmp, f);
};
const indexFile = () => dir('index.json');
const assetIndexFile = () => dir('assets', 'index.json');
const countersFile = () => dir('stats.json');

export const getEntry = (qk) => read(indexFile(), {})[qk] ?? null;
export const putEntry = (qk, entry) => {
  const i = read(indexFile(), {});
  i[qk] = entry;
  write(indexFile(), i);
};
export const putRecord = (kind, key, rec) => write(dir(kind, `${key}.json`), rec);
export const getRecord = (kind, key) => read(dir(kind, `${key}.json`), null);

// Content-addressed: identical bytes occupy one file, ever.
export const writeAsset = (bytes, ext, meta) => {
  const id = sha256(bytes);
  const file = dir('assets', `${id}.${ext}`);
  const reused = fs.existsSync(file);
  if (!reused) {
    fs.mkdirSync(dir('assets'), { recursive: true });
    fs.writeFileSync(file, bytes);
  }
  const ai = read(assetIndexFile(), {});
  ai[id] = {
    ...(ai[id] ?? { id, ext, createdAt: new Date().toISOString() }),
    ...meta,
    refs: (ai[id]?.refs ?? 0) + 1,
    bytes: bytes.length,
  };
  write(assetIndexFile(), ai);
  return { id, file, reused, bytes: bytes.length };
};
export const readAsset = (id) => {
  const meta = read(assetIndexFile(), {})[id];
  if (!meta) return null;
  const f = dir('assets', `${id}.${meta.ext}`);
  return fs.existsSync(f) ? fs.readFileSync(f) : null;
};
export const assetsForVehicle = (vk) => Object.values(read(assetIndexFile(), {}))
  .filter((a) => a.vehicleKey === vk).map((a) => a.id);
export const touchAssets = (ids) => {
  const ai = read(assetIndexFile(), {});
  ids.forEach((id) => { if (ai[id]) ai[id].refs = (ai[id].refs ?? 0) + 1; });
  write(assetIndexFile(), ai);
};
export const assetIndex = () => read(assetIndexFile(), {});

export const note = (kind) => {
  const s = read(countersFile(), {});
  s[kind] = (s[kind] ?? 0) + 1;
  s.updatedAt = new Date().toISOString();
  write(countersFile(), s);
};

export const enqueue = (job) => write(dir('jobs', `${job.id}.json`), job);
export const pending = () => {
  const d = dir('jobs');
  if (!fs.existsSync(d)) return [];
  return fs.readdirSync(d).filter((f) => f.endsWith('.json'))
    .map((f) => read(path.join(d, f), null)).filter(Boolean);
};
export const dequeue = (id) => fs.rmSync(dir('jobs', `${id}.json`), { force: true });

export const stats = () => {
  const c = read(countersFile(), {});
  const ai = read(assetIndexFile(), {});
  const assets = Object.values(ai);
  const count = (kind) => {
    const d = dir(kind);
    return fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith('.json')).length : 0;
  };
  return {
    queries: Object.keys(read(indexFile(), {})).length,
    parts: count('parts'), vehicles: count('vehicles'), jobs: count('jobs'),
    assets: assets.length,
    assetBytes: assets.reduce((n, a) => n + (a.bytes ?? 0), 0),
    assetRefs: assets.reduce((n, a) => n + (a.refs ?? 0), 0),
    dedupBytesSaved: assets.reduce((n, a) => n + Math.max(0, (a.refs ?? 1) - 1) * (a.bytes ?? 0), 0),
    hits: c.hits ?? 0, misses: c.misses ?? 0, stales: c.stales ?? 0,
    sourceFetches: c.sourceFetches ?? 0, assetReuse: c.assetReuse ?? 0,
    offersUnavailable: c.offersUnavailable ?? 0,
  };
};

export const clear = () => fs.rmSync(root(), { recursive: true, force: true });
