const LINE = /^- `([^`]+)` — (.+?) by (.+?) — \[source\]\((https:\/\/.+)\)$/;

export function parseCredits(text) {
  return String(text ?? '').split('\n')
    .map((line) => line.match(LINE))
    .filter(Boolean)
    .map((m) => ({ file: m[1], license: m[2], author: m[3], source: m[4] }));
}

export function creditsToTS(cars, parts) {
  const rows = [
    ...parseCredits(cars).map((c) => ({ kind: 'car', ...c })),
    ...parseCredits(parts).map((c) => ({ kind: 'part', ...c })),
  ];
  return '// Generated from apps/web/assets/{cars,parts}/CREDITS.md — do not edit.\n'
    + 'export type Credit = {\n'
    + '  kind: "car" | "part";\n  file: string;\n  license: string;\n  author: string;\n'
    + '  source: `https://${string}`;\n};\n'
    + `export const CREDITS: Credit[] = ${JSON.stringify(rows, null, 2)};\n`;
}
