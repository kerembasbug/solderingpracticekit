// Draws the guide cover diagrams as SVG, in the site's own palette.
// Every figure on a cover is taken from the guide it belongs to — change the guide, change it here.
//   node scripts/gen-guide-covers.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images', 'guides');

// global.css tokens
const C = {
  bg: '#0f172a', // ink-900
  board: '#1e293b', // ink-800
  line: '#334155', // ink-700
  dim: '#64748b', // ink-500
  mute: '#94a3b8', // ink-400
  soft: '#cbd5e1', // ink-300
  pale: '#e2e8f0', // ink-200
  text: '#f1f5f9', // ink-100
  cu: '#d98a2b', // brand-400
  cuL: '#e6a94f', // brand-300
  cuPale: '#f0cb8d', // brand-200
  hot: '#c2410c', // brand-500
};
const FONT = "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const t = (x, y, str, o = {}) =>
  `<text x="${x}" y="${y}" font-size="${o.size ?? 16}" font-weight="${o.weight ?? 400}" fill="${o.fill ?? C.text}"${
    o.anchor ? ` text-anchor="${o.anchor}"` : ''
  }${o.ls ? ` letter-spacing="${o.ls}"` : ''}>${esc(str)}</text>`;
const lines = (x, y, arr, o = {}) => arr.map((s, i) => t(x, y + i * (o.lh ?? 20), s, o)).join('');

const frame = (label, aria, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720" role="img" aria-label="${esc(aria)}" font-family="${FONT}">
<defs>
<pattern id="perf" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="1.6" fill="${C.board}"/></pattern>
<radialGradient id="solder" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="${C.text}"/><stop offset="1" stop-color="${C.mute}"/></radialGradient>
<marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C.mute}"/></marker>
</defs>
<rect width="1280" height="720" fill="${C.bg}"/>
<rect width="1280" height="720" fill="url(#perf)"/>
${t(80, 86, label, { size: 19, weight: 700, fill: C.cuL, ls: 2.6 })}
${t(1200, 668, 'solderingpracticekit.com', { size: 15, fill: C.dim, anchor: 'end' })}
${body}
</svg>
`;

/* ---------------------------------------------------------------- temperature */
function temperature() {
  const x = (T) => 100 + (T - 150) * 3.6;
  const rows = [
    { name: 'Small / surface-mount', y: 215, leaded: [300, 325], free: [340, 360] },
    { name: 'General through-hole', y: 285, leaded: [315, 340], free: [350, 370] },
    { name: 'Large joints, thick wire', y: 355, leaded: [340, 370], free: [370, 390] },
  ];
  const F = (c) => Math.round((c * 9) / 5 + 32);
  let b = '';
  // zone where uncontrolled irons run
  b += `<rect x="${x(400)}" y="150" width="${1200 - x(400)}" height="280" fill="${C.hot}" opacity="0.16"/>`;
  b += `<line x1="${x(400)}" y1="150" x2="${x(400)}" y2="430" stroke="${C.hot}" stroke-width="2" stroke-dasharray="6 6"/>`;
  b += t(x(400) + 14, 180, 'over 400°C', { size: 18, weight: 700, fill: C.cuPale });
  b += lines(x(400) + 14, 203, ['basic 25–60 W irons', 'with no control run here'], { size: 14, fill: C.mute, lh: 19 });
  // grid + axis
  for (let T = 150; T <= 450; T += 50) {
    b += `<line x1="${x(T)}" y1="150" x2="${x(T)}" y2="438" stroke="${C.board}" stroke-width="1.5"/>`;
    b += t(x(T), 464, `${T}°C`, { size: 16, fill: C.soft, anchor: 'middle', weight: 600 });
    b += t(x(T), 485, `${F(T)}°F`, { size: 13, fill: C.dim, anchor: 'middle' });
  }
  b += `<line x1="100" y1="430" x2="1200" y2="430" stroke="${C.line}" stroke-width="2"/>`;
  // legend
  b += `<rect x="948" y="72" width="16" height="16" rx="3" fill="${C.cuL}"/>` + t(972, 86, 'leaded', { size: 15, fill: C.soft });
  b += `<rect x="1062" y="72" width="16" height="16" rx="3" fill="${C.hot}"/>` + t(1086, 86, 'lead-free', { size: 15, fill: C.soft });
  // rows
  for (const r of rows) {
    b += t(100, r.y + 7, r.name, { size: 20, weight: 600 });
    const bar = ([a, z], fill, ink) =>
      `<rect x="${x(a)}" y="${r.y - 20}" width="${x(z) - x(a) - 3}" height="40" rx="6" fill="${fill}"/>` +
      t((x(a) + x(z)) / 2 - 1, r.y + 5, `${a}–${z}`, { size: 14, weight: 700, fill: ink, anchor: 'middle' });
    b += bar(r.leaded, C.cuL, C.bg) + bar(r.free, C.hot, '#ffffff');
  }
  // melting points
  const melt = (T, label, sub, y) =>
    `<line x1="${x(T)}" y1="430" x2="${x(T)}" y2="${y - 24}" stroke="${C.mute}" stroke-width="1.5"/>` +
    `<circle cx="${x(T)}" cy="430" r="6" fill="${C.pale}"/>` +
    t(x(T), y, label, { size: 18, weight: 700, anchor: 'middle' }) +
    t(x(T), y + 20, sub, { size: 14, fill: C.mute, anchor: 'middle' });
  b += melt(183, '183°C', '63/37 leaded melts', 545);
  b += melt(218.5, '217–220°C', 'SAC305 lead-free melts', 608);
  b += lines(640, 560, ['Use the lowest setting that makes', 'solder flow in 2–3 seconds.'], { size: 24, weight: 600, lh: 32 });
  return frame('IRON SETTING BY JOB', 'Chart of soldering iron temperature settings by job for leaded and lead-free solder', b);
}

/* ---------------------------------------------------------------- wire gauge */
function wireGauge() {
  const rows = [
    ['0.3 mm', '0.012"', '28 AWG', ['very fine-pitch', 'SMD, rework'], 0.3],
    ['0.5 mm', '0.020"', '24 AWG', ['surface-mount,', 'fine through-hole'], 0.5],
    ['0.6 mm', '0.024"', '22–23 AWG', ['dense boards,', 'small SMD'], 0.6],
    ['0.8 mm', '0.031"', '20 AWG', ['most through-hole', 'work'], 0.8],
    ['1.0 mm', '0.039"', '18 AWG', ['larger joints,', 'wires, connectors'], 1.0],
    ['1.2 mm', '0.047"', '16–17 AWG', ['thick wires,', 'terminals'], 1.2],
    ['1.6 mm', '0.063"', '14 AWG', ['heavy wire,', 'battery leads'], 1.6],
  ];
  const colW = 1100 / rows.length;
  const cx = (i) => 90 + colW * (i + 0.5);
  let b = '';
  // 0.6–0.8 bracket
  const l = cx(2) - colW / 2 + 14;
  const r = cx(3) + colW / 2 - 14;
  b += `<rect x="${l}" y="188" width="${r - l}" height="330" rx="14" fill="${C.cu}" opacity="0.12"/>`;
  b += `<path d="M${l} 176v-12h${r - l}v12" fill="none" stroke="${C.cuL}" stroke-width="2.5"/>`;
  b += t((l + r) / 2, 150, 'for electronics: 0.6–0.8 mm', { size: 19, weight: 700, fill: C.cuL, anchor: 'middle' });
  rows.forEach(([mm, inch, awg, best, d], i) => {
    const R = (d * 90) / 2;
    b += `<circle cx="${cx(i)}" cy="300" r="${R}" fill="url(#solder)"/>`;
    b += `<circle cx="${cx(i)}" cy="300" r="${Math.max(2.2, R * 0.24)}" fill="${C.cu}"/>`;
    b += t(cx(i), 420, mm, { size: 25, weight: 800, anchor: 'middle', fill: d === 0.8 ? C.cuPale : C.text });
    b += t(cx(i), 447, inch, { size: 15, fill: C.mute, anchor: 'middle' });
    b += t(cx(i), 468, awg, { size: 15, fill: C.mute, anchor: 'middle' });
    b += lines(cx(i), 564, best, { size: 14, fill: C.soft, anchor: 'middle', lh: 19 });
  });
  b += `<circle cx="87" cy="662" r="5" fill="${C.cu}"/>` + t(102, 668, 'rosin flux core · cross-sections drawn to scale with each other', { size: 15, fill: C.mute });
  return frame('SOLDER WIRE DIAMETER', 'Solder wire diameters from 0.3 to 1.6 mm drawn to scale, with inches and AWG', b);
}

/* ---------------------------------------------------------------- good joint */
function joint() {
  const cxs = [260, 640, 1020];
  let b = '';
  const base = (cx) =>
    `<rect x="${cx - 150}" y="400" width="300" height="40" rx="4" fill="${C.board}" stroke="${C.line}" stroke-width="1.5"/>` +
    `<rect x="${cx - 80}" y="391" width="160" height="9" rx="2" fill="${C.cu}"/>`;
  const leg = (cx) => `<rect x="${cx - 7}" y="286" width="14" height="184" rx="3" fill="${C.pale}"/>`;
  // good: concave cone that wets pad and leg
  b += base(cxs[0]);
  b += `<path d="M${cxs[0] - 80} 392Q${cxs[0] - 22} 380 ${cxs[0] - 7} 318h14Q${cxs[0] + 22} 380 ${cxs[0] + 80} 392z" fill="url(#solder)"/>`;
  b += leg(cxs[0]);
  b += `<line x1="${cxs[0] + 14}" y1="298" x2="${cxs[0] + 44}" y2="298" stroke="${C.dim}"/>` + t(cxs[0] + 50, 303, 'component leg', { size: 14, fill: C.mute });
  b += `<line x1="${cxs[0] + 82}" y1="395" x2="${cxs[0] + 96}" y2="372" stroke="${C.dim}"/>` + t(cxs[0] + 92, 364, 'copper pad', { size: 14, fill: C.mute });
  b += t(cxs[0] - 138, 426, 'board', { size: 13, fill: C.dim });
  // cold: dull ball that sits on the pad
  b += base(cxs[1]) + leg(cxs[1]);
  b += `<ellipse cx="${cxs[1]}" cy="362" rx="40" ry="31" fill="${C.dim}" stroke="${C.mute}" stroke-width="1.5" stroke-dasharray="2 5"/>`;
  b += `<rect x="${cxs[1] - 7}" y="286" width="14" height="50" rx="3" fill="${C.pale}"/>`;
  // too much: convex blob past the pad edge
  b += base(cxs[2]) + leg(cxs[2]);
  b += `<path d="M${cxs[2] - 94} 394C${cxs[2] - 114} 334 ${cxs[2] - 46} 277 ${cxs[2]} 281C${cxs[2] + 46} 277 ${cxs[2] + 114} 334 ${cxs[2] + 94} 394z" fill="url(#solder)"/>`;
  const cap = (cx, title, sub, good) =>
    t(cx, 512, title, { size: 27, weight: 800, anchor: 'middle', fill: good ? C.cuL : C.text }) +
    t(cx, 541, sub, { size: 16, fill: C.mute, anchor: 'middle' });
  b += cap(cxs[0], 'Good', 'shiny, concave, wets pad and leg', true);
  b += cap(cxs[1], 'Cold', 'dull and grainy: moved, or too cool');
  b += cap(cxs[2], 'Too much', 'bulges, and can bridge two pins');
  b += `<line x1="80" y1="588" x2="1200" y2="588" stroke="${C.line}" stroke-width="1.5"/>`;
  const steps = ['Tip on pad and leg', 'count “one, two”', 'feed solder into the joint', 'solder off, then iron off'];
  const xs = [80, 322, 528, 812];
  steps.forEach((s, i) => {
    b += t(xs[i], 630, s, { size: 19, weight: 600 });
    if (i < steps.length - 1) b += `<line x1="${xs[i + 1] - 44}" y1="624" x2="${xs[i + 1] - 16}" y2="624" stroke="${C.mute}" stroke-width="2" marker-end="url(#arrow)"/>`;
  });
  b += t(1200, 630, '2–3 seconds', { size: 19, weight: 800, fill: C.cuL, anchor: 'end' });
  return frame('WHAT A GOOD JOINT LOOKS LIKE', 'Cross-sections of a good solder joint, a cold joint and a joint with too much solder', b);
}

/* ---------------------------------------------------------------- wire splices */
function wires() {
  let b = '';
  const y = 270;
  const ins = (x1, x2, yy, col) => `<line x1="${x1}" y1="${yy}" x2="${x2}" y2="${yy}" stroke="${col}" stroke-width="26" stroke-linecap="round"/>`;
  const bare = (x1, x2, yy) => `<line x1="${x1}" y1="${yy}" x2="${x2}" y2="${yy}" stroke="${C.cu}" stroke-width="9" stroke-linecap="round"/>`;
  // Western Union
  b += bare(190, 330, y) + ins(96, 190, y, C.hot) + ins(404, 310, y, C.dim);
  for (let i = 0; i < 5; i++) {
    b += `<line x1="${176 + i * 13}" y1="${y + 13}" x2="${184 + i * 13}" y2="${y - 13}" stroke="${C.cuPale}" stroke-width="6" stroke-linecap="round"/>`;
    b += `<line x1="${262 + i * 13}" y1="${y - 13}" x2="${270 + i * 13}" y2="${y + 13}" stroke="${C.cuPale}" stroke-width="6" stroke-linecap="round"/>`;
  }
  // Inline lap
  b += ins(486, 570, y - 7, C.hot) + ins(794, 710, y + 7, C.dim) + bare(570, 700, y - 7) + bare(580, 710, y + 7);
  b += `<ellipse cx="640" cy="${y}" rx="72" ry="19" fill="url(#solder)" opacity="0.88"/>`;
  // Pigtail
  b += ins(876, 980, y - 14, C.hot) + ins(876, 980, y + 14, C.dim);
  const wave = (sign) => {
    let d = '';
    for (let px = 980; px <= 1160; px += 4) {
      const amp = 14 - ((px - 980) / 180) * 8;
      d += `${px === 980 ? 'M' : 'L'}${px} ${(y - sign * amp * Math.cos(((px - 980) / 44) * 2 * Math.PI)).toFixed(1)}`;
    }
    return `<path d="${d}" fill="none" stroke="${sign > 0 ? C.cu : C.cuPale}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
  };
  b += wave(1) + wave(-1);
  const cap = (cx, title, sub) =>
    t(cx, 356, title, { size: 25, weight: 800, anchor: 'middle' }) + t(cx, 384, sub, { size: 16, fill: C.mute, anchor: 'middle' });
  b += cap(250, 'Western Union', 'strongest inline join, takes strain');
  b += cap(640, 'Inline (lap)', 'slim joint on thin wire');
  b += cap(1030, 'Pigtail', 'two or more wires to one');
  b += t(1200, 86, 'slide the heat-shrink on before you solder', { size: 16, fill: C.mute, anchor: 'end' });
  // temperature by wire size
  b += `<line x1="80" y1="448" x2="1200" y2="448" stroke="${C.line}" stroke-width="1.5"/>`;
  b += t(80, 492, 'STARTING TEMPERATURE BY WIRE SIZE', { size: 15, weight: 700, fill: C.cuL, ls: 2 });
  const sizes = [
    ['30–26 AWG', '310–330°C', 'small chisel or fine conical', 4],
    ['24–22 AWG', '320–340°C', 'small chisel', 6],
    ['20–16 AWG', '340–360°C', 'medium chisel', 9],
    ['14 AWG and up', '360–380°C', 'large chisel, high wattage', 14],
  ];
  sizes.forEach(([awg, temp, tip, r], i) => {
    const x0 = 80 + i * 280;
    b += `<circle cx="${x0 + 16}" cy="556" r="${r}" fill="${C.cu}"/>`;
    b += t(x0 + 44, 550, awg, { size: 21, weight: 700 });
    b += t(x0 + 44, 578, temp, { size: 19, fill: C.cuPale, weight: 600 });
    b += t(x0 + 44, 602, tip, { size: 14, fill: C.mute });
  });
  return frame('THREE WAYS TO SPLICE A WIRE', 'Western Union, inline lap and pigtail wire splices, with starting iron temperature by wire size', b);
}

/* ---------------------------------------------------------------- tip care */
function tip() {
  const cxs = [260, 640, 1020];
  let b = '';
  const iron = (cx, top, endFill, coneFill) =>
    `<rect x="${cx - 22}" y="${top}" width="44" height="150" fill="${C.dim}"/>` +
    `<rect x="${cx - 13}" y="${top}" width="7" height="150" fill="${C.mute}" opacity="0.6"/>` +
    `<path d="M${cx - 22} ${top + 150}h44l-11 62h-22z" fill="${coneFill}"/>` +
    `<path d="M${cx - 11} ${top + 212}h22l-5 46h-12z" fill="${endFill}"/>`;
  // 1 oxidized
  b += iron(cxs[0], 160, '#020617', C.line);
  b += `<path d="M${cxs[0] - 11} 372h22l-5 46h-12z" fill="none" stroke="${C.dim}" stroke-width="1.5" stroke-dasharray="2 4"/>`;
  b += `<circle cx="${cxs[0] + 34}" cy="424" r="10" fill="url(#solder)"/><path d="M${cxs[0] + 22} 398q10 4 13 14" fill="none" stroke="${C.dim}" stroke-width="1.5" stroke-dasharray="3 4"/>`;
  // 2 brass wool
  b += `<path d="M${cxs[1] - 120} 418h240l-18 62h-204z" fill="${C.board}" stroke="${C.line}" stroke-width="1.5"/>`;
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 46; i++) {
    const px = cxs[1] - 104 + rnd() * 208;
    const py = 398 + rnd() * 52;
    const r = 9 + rnd() * 12;
    const a = rnd() * 6.28;
    b += `<path d="M${(px + r * Math.cos(a)).toFixed(1)} ${(py + r * Math.sin(a)).toFixed(1)}A${r.toFixed(1)} ${r.toFixed(1)} 0 1 1 ${(px + r * Math.cos(a + 4)).toFixed(1)} ${(
      py +
      r * Math.sin(a + 4)
    ).toFixed(1)}" fill="none" stroke="${i % 3 ? C.cuL : C.cu}" stroke-width="2.2" opacity="0.9"/>`;
  }
  b += iron(cxs[1], 150, C.mute, C.line);
  // 3 tinned
  b += iron(cxs[2], 160, C.text, C.mute);
  for (const [x1, x2] of [
    [404, 484],
    [796, 876],
  ])
    b += `<line x1="${x1}" y1="300" x2="${x2}" y2="300" stroke="${C.mute}" stroke-width="2.5" marker-end="url(#arrow)"/>`;
  const cap = (cx, title, sub, hi) =>
    t(cx, 540, title, { size: 26, weight: 800, anchor: 'middle', fill: hi ? C.cuL : C.text }) +
    t(cx, 569, sub, { size: 16, fill: C.mute, anchor: 'middle' });
  b += cap(cxs[0], 'Oxidized', 'black tip: solder balls up and rolls off');
  b += cap(cxs[1], 'Wipe on brass wool', 'scrubs clean without cooling the tip');
  b += cap(cxs[2], 'Tinned', 'bright, with a thin coat of fresh solder', true);
  b += t(80, 640, 'Tin the tip every time it rests in the stand, and before you switch off.', { size: 20, weight: 600 });
  return frame('FROM BLACK TIP TO TINNED TIP', 'A soldering iron tip shown oxidized, being wiped on brass wool, and tinned', b);
}

/* ---------------------------------------------------------------- battery tabs */
function battery() {
  let b = '';
  // cell
  b += `<rect x="110" y="250" width="360" height="130" rx="18" fill="${C.line}"/>`;
  b += `<rect x="110" y="250" width="54" height="130" rx="18" fill="${C.dim}"/><rect x="146" y="250" width="18" height="130" fill="${C.line}"/>`;
  b += `<rect x="470" y="287" width="16" height="56" rx="3" fill="${C.soft}"/>`;
  b += t(300, 328, '18650', { size: 34, weight: 800, fill: C.mute, anchor: 'middle', ls: 6 });
  // nickel strip, edge-on
  b += `<rect x="486" y="196" width="12" height="238" rx="2" fill="${C.pale}"/>`;
  b += `<line x1="492" y1="190" x2="492" y2="166" stroke="${C.dim}"/>` + t(492, 156, 'pure nickel strip', { size: 15, fill: C.mute, anchor: 'middle' });
  // iron
  b += `<g transform="translate(499 315) rotate(-32)"><path d="M0 0L58 -15V15z" fill="${C.soft}"/><rect x="58" y="-17" width="120" height="34" fill="${C.dim}"/><rect x="178" y="-25" width="26" height="50" rx="4" fill="${C.line}"/></g>`;
  b += `<path d="M499 303l12 12l-12 12z" fill="url(#solder)"/>`;
  // contact time
  const x = (s) => 720 + s * 46;
  b += t(720, 232, 'IRON ON THE CELL', { size: 15, weight: 700, fill: C.cuL, ls: 2 });
  b += `<rect x="${x(0)}" y="258" width="${x(2) - x(0)}" height="42" fill="${C.cuL}" opacity="0.45"/><rect x="${x(2)}" y="258" width="${x(3) - x(2)}" height="42" fill="${C.cuL}"/>`;
  b += t(x(3) + 14, 286, '2–3 s: join and lift off', { size: 19, weight: 700 });
  b += `<rect x="${x(0)}" y="318" width="${x(10) - x(0)}" height="42" fill="${C.hot}"/>`;
  b += t(x(10) - 14, 346, '10 s: the cell takes the heat', { size: 17, weight: 700, fill: '#ffffff', anchor: 'end' });
  b += `<line x1="${x(0)}" y1="384" x2="${x(10)}" y2="384" stroke="${C.line}" stroke-width="2"/>`;
  for (let s = 0; s <= 10; s += 2) {
    b += `<line x1="${x(s)}" y1="384" x2="${x(s)}" y2="392" stroke="${C.line}" stroke-width="2"/>`;
    b += t(x(s), 414, `${s} s`, { size: 15, fill: C.soft, anchor: 'middle' });
  }
  // method
  b += `<line x1="80" y1="486" x2="1200" y2="486" stroke="${C.line}" stroke-width="1.5"/>`;
  [
    ['80–100 W iron', 'a large tip stores the heat'],
    ['Pre-tin both surfaces', 'terminal and tab, separately'],
    ['Plenty of flux', 'on a lightly abraded terminal'],
  ].forEach(([a, c], i) => {
    const x0 = 80 + i * 380;
    b += `<rect x="${x0}" y="524" width="10" height="10" rx="2" fill="${C.cu}"/>`;
    b += t(x0 + 24, 537, a, { size: 22, weight: 700 });
    b += t(x0 + 24, 563, c, { size: 15, fill: C.mute });
  });
  b += t(80, 632, 'Spot-welding is the safer way to tab a lithium cell. Soldering is the compromise.', { size: 18, fill: C.soft });
  return frame('SOLDERING A TAB TO A LITHIUM CELL', 'Diagram of soldering a nickel strip to an 18650 cell with a 2 to 3 second contact time', b);
}

const covers = {
  'soldering-iron-temperature-guide': temperature(),
  'solder-wire-types-and-gauge': wireGauge(),
  'how-to-solder-for-beginners': joint(),
  'how-to-solder-wires-together': wires(),
  'how-to-clean-and-tin-a-soldering-iron-tip': tip(),
  'how-to-solder-battery-tabs': battery(),
};
for (const [id, svg] of Object.entries(covers)) {
  writeFileSync(join(OUT, `${id}.svg`), svg);
  console.log(`${id}.svg  ${(svg.length / 1024).toFixed(1)} KB`);
}
