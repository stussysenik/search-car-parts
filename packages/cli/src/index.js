import fs from 'node:fs';
import path from 'node:path';
import { search, gather, drain, stats, assetIndex, seedQueries, partCatalog,
  axes, base, eras, selection } from '../../core/src/index.js';
import { wikimediaImages, partImages, download } from '../../core/src/adapters.js';
import { creditsToTS } from '../../core/src/credits.js';
import { slug } from '../../core/src/keys.js';

const out = (v) => console.log(JSON.stringify(v, null, 2));
const parse = (s) => { try { return JSON.parse(s); } catch { throw new Error('query must be JSON'); } };

async function seedImages(target) {
  const lines = ['# Image credits', ''];
  const written = [];
  for (const q of seedQueries) {
    const [best] = await wikimediaImages({ ...q, limit: 1 });
    if (!best) { lines.push(`- ${q.make} ${q.model} — no licensed match, skipped`); continue; }
    const bytes = await download(best.url);
    const ext = (best.title.match(/\.(jpe?g|png|webp)$/i)?.[1] ?? 'jpg').toLowerCase().replace('jpeg', 'jpg');
    const name = `${slug(q.make)}-${slug(q.model)}.${ext}`;
    fs.mkdirSync(target, { recursive: true });
    fs.writeFileSync(path.join(target, name), bytes);
    written.push({ file: name, bytes: bytes.length, score: best.score });
    lines.push(`- \`${name}\` — ${best.license} by ${best.artist || 'unknown'} — [source](${best.sourceUrl})`);
  }
  fs.writeFileSync(path.join(target, 'CREDITS.md'), lines.join('\n') + '\n');
  return { written, credits: path.join(target, 'CREDITS.md') };
}

async function seedPartImages(target) {
  const lines = ['# Part image credits', ''];
  const written = [];
  for (const part of partCatalog) {
    const [best] = await partImages(part, 1);
    if (!best) { lines.push(`- ${part.name} — no licensed match, skipped`); continue; }
    const bytes = await download(best.url);
    const ext = (best.title.match(/\.(jpe?g|png|webp)$/i)?.[1] ?? 'jpg').toLowerCase().replace('jpeg', 'jpg');
    const name = `${part.key}.${ext}`;
    fs.mkdirSync(target, { recursive: true });
    fs.writeFileSync(path.join(target, name), bytes);
    written.push({ file: name, name: part.name, bytes: bytes.length, score: best.score });
    lines.push(`- \`${name}\` — ${best.license} by ${best.artist || 'unknown'} — [source](${best.sourceUrl})`);
  }
  fs.writeFileSync(path.join(target, 'CREDITS.md'), lines.join('\n') + '\n');
  return { written, credits: path.join(target, 'CREDITS.md') };
}

function emitCredits(target) {
  const read = (f) => fs.readFileSync(f, 'utf8');
  const body = creditsToTS(
    read('apps/web/assets/cars/CREDITS.md'),
    read('apps/web/assets/parts/CREDITS.md'),
  );
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, body);
  return { file: target, entries: (body.match(/"source":/g) ?? []).length };
}

function emitStyles(target) {
  const body = '// Generated from packages/core/src/styles/eras.js — do not edit.\n'
    + 'window.FITMENT_STYLES = ' + JSON.stringify({ base, axes, eras, selection }, null, 2) + ';\n';
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, body);
  return { file: target, eras: eras.length, bytes: body.length };
}

const [cmd, arg] = process.argv.slice(2);
try {
  switch (cmd) {
    case 'search': out(search(parse(arg))); break;
    case 'gather': out(await gather(parse(arg))); break;
    case 'drain': out({ processed: await drain() }); break;
    case 'stats': out(stats()); break;
    case 'assets': out(Object.values(assetIndex()).map((a) => ({
      id: a.id, family: a.family, license: a.license, refs: a.refs,
      bytes: a.bytes, vehicleKey: a.vehicleKey, sourceUrl: a.sourceUrl,
    }))); break;
    case 'seed-images': out(await seedImages(arg || 'docs/mocks/2026-11-25-parts-pitch/assets')); break;
    case 'part-images': out(await seedPartImages(arg || 'apps/web/assets/parts')); break;
    case 'styles:emit': out(emitStyles(arg || 'docs/mocks/2026-11-25-parts-pitch/styles.js')); break;
    case 'credits:emit': out(emitCredits(arg || 'apps/web/src/data/credits.ts')); break;
    case 'clear':
      if (arg !== '--yes') throw new Error('pass --yes to clear the cache');
      (await import('../../core/src/cache.js')).clear();
      out({ cleared: true });
      break;
    default:
      console.log('commands: search <json> | gather <json> | drain | stats | assets | seed-images [dir] | part-images [dir] | styles:emit [file] | credits:emit [file] | clear --yes');
  }
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
