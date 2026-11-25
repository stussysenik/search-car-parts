// Platform-neutral style source. Web, SwiftUI and Compose read these tokens;
// no CSS or UI framework is owned here. One fact, one home.

export const axes = ['palette', 'type', 'density', 'motion', 'cursor', 'chrome', 'ornament'];

export const base = {
  paper: '#faf9f6', surface: '#ffffff', ink: '#1b1d1c', muted: '#6f736e',
  line: '#e2e3de', lineStrong: '#c9cbc4', accent: '#2f6b57', accentBg: '#eaf2ed',
  soft: '#f3f4f0', warn: '#8a5a2b', onFill: '#ffffff',
  sans: '-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif',
  mono: 'ui-monospace,SFMono-Regular,Menlo,monospace',
  display: '-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif',
  bodySize: '13px', headSize: '16px', tracking: '-0.02em', case: 'none',
  row: '24px', gutter: '14px', pad: '8px',
  radius: '3px', borderW: '1px', shadow: 'none',
  cursor: 'default', dur: '160ms', ease: 'ease',
  texture: 'none', textureSize: 'auto', textureOp: '0',
};

const star = (fill) => `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><path d="M12 1l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill="${fill}" stroke="#000" stroke-width="1"/></svg>`
)}") 12 12, auto`;
const sparkle = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><path d="M12 2l2 8 8 2-8 2-2 8-2-8-8-2 8-2z" fill="#fff" stroke="#1e5fd8" stroke-width="1.5"/></svg>'
)}") 12 12, auto`;

export const eras = [
  { id: 'tool', label: 'Tool', years: '2019—now', note: 'Dense neutral chrome; colour marks state only', energy: 1, motion: 1,
    tokens: {} },
  { id: 'terminal', label: 'Terminal', years: '1977—1983', note: 'Monochrome text, hard edges, no chrome', energy: 2, motion: 0,
    tokens: { palette: { paper: '#071108', surface: '#0b1a0c', ink: '#7dff9b', muted: '#3f8f56', line: '#1c4426', lineStrong: '#2c6638', accent: '#7dff9b', accentBg: '#102a15', soft: '#0d1f10', onFill: '#061106' },
      type: { sans: 'ui-monospace,SFMono-Regular,Menlo,monospace', display: 'ui-monospace,SFMono-Regular,Menlo,monospace', bodySize: '12px', tracking: '0' },
      chrome: { radius: '0px', borderW: '1px', shadow: 'none' }, cursor: { cursor: 'crosshair' },
      ornament: { texture: 'repeating-linear-gradient(0deg,rgba(125,255,155,.05) 0 1px,transparent 1px 3px)', textureOp: '1' } } },
  { id: 'web93', label: 'Web 93', years: '1993—1996', note: 'Bevelled grey, blue links, browser-default cursor', energy: 3, motion: 0,
    tokens: { palette: { paper: '#c0c0c0', surface: '#c0c0c0', ink: '#000000', muted: '#333333', line: '#808080', lineStrong: '#404040', accent: '#000080', accentBg: '#c0c0c0', soft: '#c0c0c0', onFill: '#ffffff' },
      type: { sans: '"Times New Roman",Times,serif', display: '"Times New Roman",Times,serif', bodySize: '14px', headSize: '18px', tracking: '0' },
      chrome: { radius: '0px', borderW: '2px', shadow: 'inset 1px 1px #ffffff, inset -1px -1px #404040' },
      cursor: { cursor: 'default' } } },
  { id: 'geocities', label: 'GeoCities', years: '1996—1999', note: 'Starfield, neon, impact type, custom star cursor', energy: 9, motion: 1,
    tokens: { palette: { paper: '#050032', surface: '#0d0b45', ink: '#ffff66', muted: '#7ad7ff', line: '#ff00ff', lineStrong: '#00ffff', accent: '#ff00ff', accentBg: '#2a0033', soft: '#140a4a', onFill: '#ffffff' },
      type: { sans: 'Verdana,Geneva,sans-serif', display: 'Impact,"Arial Black",sans-serif', bodySize: '14px', headSize: '24px', tracking: '0.02em' },
      density: { gutter: '18px', pad: '12px' }, chrome: { radius: '0px', shadow: 'none' },
      cursor: { cursor: star('#ffff66') }, motion: { dur: '80ms', ease: 'steps(3,end)' },
      ornament: { texture: 'radial-gradient(#fff 1px,transparent 1px),radial-gradient(#7ad7ff 1px,transparent 1px)', textureSize: '37px 37px,53px 53px', textureOp: '0.35' } } },
  { id: 'y2k', label: 'Y2K', years: '1999—2003', note: 'Gloss, pills, blue glow, sparkle cursor', energy: 7, motion: 1,
    tokens: { palette: { paper: '#dfe8f7', surface: '#ffffff', ink: '#1a2b4a', muted: '#5e7191', line: '#b7c8e6', lineStrong: '#9db2d8', accent: '#1e5fd8', accentBg: '#e8f0ff', soft: '#eef3fb', onFill: '#ffffff' },
      type: { sans: 'Verdana,Geneva,sans-serif', display: 'Verdana,Geneva,sans-serif', headSize: '19px' },
      chrome: { radius: '14px', shadow: '0 6px 18px rgba(30,95,216,.22)' },
      cursor: { cursor: sparkle }, motion: { dur: '260ms', ease: 'cubic-bezier(.2,.8,.2,1)' } } },
  { id: 'swiss', label: 'Swiss', years: '2005—now', note: 'Grid, Helvetica, one red signal, hairlines', energy: 4, motion: 0,
    tokens: { palette: { paper: '#ffffff', surface: '#ffffff', ink: '#111111', muted: '#666666', line: '#000000', lineStrong: '#000000', accent: '#e30613', accentBg: '#ffffff', soft: '#f4f4f4', onFill: '#ffffff' },
      type: { sans: '"Helvetica Neue",Helvetica,Arial,sans-serif', display: '"Helvetica Neue",Helvetica,Arial,sans-serif', headSize: '19px', tracking: '-0.03em' },
      density: { gutter: '20px', pad: '12px' }, chrome: { radius: '0px', borderW: '1px', shadow: 'none' },
      ornament: { texture: 'linear-gradient(90deg,rgba(0,0,0,.05) 1px,transparent 1px)', textureSize: '48px 100%', textureOp: '1' } } },
  { id: 'flat', label: 'Flat', years: '2010—2015', note: 'No shadow, no border, one bright signal', energy: 3, motion: 0,
    tokens: { palette: { paper: '#ffffff', surface: '#ffffff', ink: '#263238', muted: '#78909c', line: '#e0e6e8', lineStrong: '#cfd8dc', accent: '#00bcd4', accentBg: '#e0f7fa', soft: '#f5f7f8', onFill: '#ffffff' },
      type: { sans: 'Roboto,Helvetica,Arial,sans-serif', display: 'Roboto,Helvetica,Arial,sans-serif', headSize: '19px' },
      chrome: { radius: '6px', borderW: '0px', shadow: 'none' } } },
  { id: 'dark', label: 'Dark', years: '2013—now', note: 'Near-black surface, single violet accent, soft lift', energy: 5, motion: 1,
    tokens: { palette: { paper: '#0b0d10', surface: '#12151a', ink: '#e8eaed', muted: '#8b949e', line: '#232830', lineStrong: '#303640', accent: '#7c5cff', accentBg: '#1c1636', soft: '#171b21', onFill: '#ffffff' },
      type: { sans: 'Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif', display: 'Inter,-apple-system,sans-serif' },
      chrome: { radius: '10px', shadow: '0 8px 24px rgba(0,0,0,.45)' }, motion: { dur: '220ms', ease: 'cubic-bezier(.2,.8,.2,1)' } } },
  { id: 'editorial', label: 'Editorial', years: '2020—now', note: 'Serif display, warm paper, generous measure, text cursor', energy: 4, motion: 0,
    tokens: { palette: { paper: '#f6f1e7', surface: '#fffdf8', ink: '#211d18', muted: '#6d6559', line: '#ded6c8', lineStrong: '#c4b8a5', accent: '#8c2f1e', accentBg: '#f3e4dd', soft: '#f0e9dc', onFill: '#ffffff' },
      type: { sans: 'Georgia,"Times New Roman",serif', display: 'Georgia,"Times New Roman",serif', bodySize: '15px', headSize: '27px', tracking: '-0.01em' },
      density: { gutter: '24px', pad: '12px' }, chrome: { radius: '0px', shadow: 'none' }, cursor: { cursor: 'text' } } },
  { id: 'brutalist', label: 'Brutal', years: '2018—now', note: 'Raw structure, hard offset shadow, no rounding', energy: 8, motion: 0,
    tokens: { palette: { paper: '#f2f0e9', surface: '#ffffff', ink: '#000000', muted: '#444444', line: '#000000', lineStrong: '#000000', accent: '#ff3b00', accentBg: '#ff3b00', soft: '#e8e5dc', onFill: '#ffffff' },
      type: { sans: 'Arial,Helvetica,sans-serif', display: '"Arial Black",Arial,sans-serif', headSize: '21px', tracking: '-0.04em' },
      chrome: { radius: '0px', borderW: '2px', shadow: '4px 4px 0 #000000' }, cursor: { cursor: 'crosshair' } } },
];

// Context scoring: the "visual algorithm". Data, not code — each platform
// interprets the same rules and can show why it picked a style.
export const selection = {
  base: { tool: 2 },
  rules: [
    { when: { region: 'eu' }, add: { swiss: 3, editorial: 2 } },
    { when: { region: 'us' }, add: { tool: 3, flat: 2 } },
    { when: { screen: 'pitch' }, add: { editorial: 3, geocities: 2 } },
    { when: { screen: 'vehicle' }, add: { editorial: 2, flat: 2 } },
    { when: { screen: 'parts' }, add: { tool: 3, terminal: 2 } },
    { when: { screen: 'offers' }, add: { tool: 3, dark: 2 } },
    { when: { screen: 'list' }, add: { swiss: 2, dark: 2 } },
    { when: { motionReduced: true }, sub: { geocities: 5, y2k: 5 } },
  ],
};

export function scoreStyles(ctx) {
  const scores = {};
  eras.forEach((e) => { scores[e.id] = selection.base[e.id] ?? 0; });
  selection.rules.forEach((rule) => {
    if (!Object.entries(rule.when).every(([k, v]) => ctx[k] === v)) return;
    Object.entries(rule.add ?? {}).forEach(([k, v]) => { scores[k] = (scores[k] ?? 0) + v; });
    Object.entries(rule.sub ?? {}).forEach(([k, v]) => { scores[k] = (scores[k] ?? 0) - v; });
  });
  return scores;
}

export function selectStyle(ctx) {
  const scores = scoreStyles(ctx);
  return eras.reduce((best, e) => (scores[e.id] > scores[best] ? e.id : best), 'tool');
}

export function resolveTokens(id, enabled = axes) {
  const era = eras.find((e) => e.id === id) ?? eras[0];
  const tokens = { ...base };
  enabled.forEach((a) => Object.assign(tokens, era.tokens[a] ?? {}));
  return tokens;
}

// Native bridge: SwiftUI / Compose consume these names, not CSS variables.
export function toNativeTokens(tokens) {
  return {
    background: tokens.paper, surface: tokens.surface, text: tokens.ink,
    secondary: tokens.muted, separator: tokens.line, tint: tokens.accent,
    font: tokens.sans, titleSize: tokens.headSize, bodySize: tokens.bodySize,
    cornerRadius: tokens.radius, spacing: tokens.gutter,
    animation: { duration: tokens.dur, easing: tokens.ease },
  };
}
