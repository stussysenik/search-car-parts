import { createHash } from 'node:crypto';

export const slug = (v) => String(v ?? '').normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const partKey = (oem) => String(oem ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');

export const vehicleKey = (v) => [slug(v.make), slug(v.model), v.year,
  slug(v.generation ?? ''), slug(v.trim ?? ''), slug(v.region ?? 'us')].join('|');

export const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');

export const queryKey = (q) => sha256([
  vehicleKey(q), partKey(q.part), slug(q.region ?? 'us'),
].join('::'));

// Same Commons photo at two resolutions is one asset family.
export const familyKey = (title) => slug(String(title ?? '')
  .replace(/^File:/, '').replace(/\.(jpe?g|png|webp)$/i, ''));

export const relevanceScore = (q, text) => {
  const t = String(text ?? '').replace(/<[^>]*>/g, ' ').toLowerCase();
  return (slug(q.model) && t.includes(slug(q.model)) ? 4 : 0)
    + (slug(q.generation) && t.includes(slug(q.generation)) ? 2 : 0)
    + (q.year && t.includes(String(q.year)) ? 2 : 0)
    + (slug(q.make) && t.includes(slug(q.make)) ? 1 : 0);
};
