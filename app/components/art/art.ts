/**
 * Ilustraciones SVG de línea para cada sección.
 * Se dibujan con clases (ver home.css): ln = trazo blanco, lna = trazo acento,
 * lnd = trazo tenue, fa = relleno acento, fl = relleno blanco, fb = relleno de fondo.
 * Todo es determinista (sin Math.random) para que el servidor y el cliente coincidan.
 */

export type ArtKind =
  | "icons"
  | "flags"
  | "world"
  | "components"
  | "backgrounds"
  | "loaders"
  | "social"
  | "brand"
  | "files"
  | "shaders"
  | "manifest"
  | "film";

const f = (n: number): string => n.toFixed(1);
const rad = (d: number): number => (d * Math.PI) / 180;

/** vértice de un hexágono con punta arriba */
const hexV = (cx: number, cy: number, r: number, i: number): [number, number] => {
  const a = rad(-90 + 60 * i);
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
};

const hexPts = (cx: number, cy: number, r: number): string =>
  [0, 1, 2, 3, 4, 5].map((i) => hexV(cx, cy, r, i).map(f).join(",")).join(" ");

/** Logo de Resources (hexágono con cubo interior) */
const brandMark = (cx: number, cy: number, r: number, cls = "ln"): string => {
  const ri = r * 0.41;
  const lines: string[] = [];
  for (let i = 0; i < 6; i++) {
    const [x1, y1] = hexV(cx, cy, r, i);
    const [x2, y2] = hexV(cx, cy, ri, i);
    lines.push(`M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`);
  }
  // Y del cubo interior: centro -> vértices 5 (arriba-izq), 1 (arriba-der), 3 (abajo)
  [5, 1, 3].forEach((i) => {
    const [x, y] = hexV(cx, cy, ri, i);
    lines.push(`M${f(cx)} ${f(cy)}L${f(x)} ${f(y)}`);
  });
  return (
    `<polygon class="${cls}" points="${hexPts(cx, cy, r)}"/>` +
    `<polygon class="${cls}" points="${hexPts(cx, cy, ri)}"/>` +
    `<path class="${cls}" d="${lines.join("")}"/>`
  );
};

/** cubo isométrico; faces: relleno opcional por cara */
const cube = (
  cx: number,
  cy: number,
  s: number,
  fill: { top?: string; left?: string; right?: string } = {},
): string => {
  const w = s * 0.866;
  const T: [number, number] = [cx, cy - s];
  const UR: [number, number] = [cx + w, cy - s / 2];
  const LR: [number, number] = [cx + w, cy + s / 2];
  const B: [number, number] = [cx, cy + s];
  const LL: [number, number] = [cx - w, cy + s / 2];
  const UL: [number, number] = [cx - w, cy - s / 2];
  const C: [number, number] = [cx, cy];
  const p = (pts: [number, number][]): string => pts.map((q) => `${f(q[0])},${f(q[1])}`).join(" ");
  return (
    `<polygon class="${fill.top ?? "fb"} ln" points="${p([T, UR, C, UL])}"/>` +
    `<polygon class="${fill.left ?? "fb"} ln" points="${p([UL, C, B, LL])}"/>` +
    `<polygon class="${fill.right ?? "fb"} ln" points="${p([C, UR, LR, B])}"/>`
  );
};

/** línea ondulada como path suave */
const wave = (
  x0: number,
  x1: number,
  y: number,
  amp: number,
  freq: number,
  phase = 0,
): string => {
  const pts: string[] = [];
  for (let x = x0; x <= x1; x += 6) {
    const yy = y + amp * Math.sin(((x - x0) / (x1 - x0)) * Math.PI * 2 * freq + phase);
    pts.push(`${pts.length ? "L" : "M"}${f(x)} ${f(yy)}`);
  }
  return pts.join("");
};

const backdrop = `<circle class="fb2" cx="200" cy="200" r="150"/>`;

/* ---------- Iconos ---------- */
const star = (): string => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 66 : 28;
    const a = rad(-90 + 36 * i);
    pts.push(`${f(200 + r * Math.cos(a))},${f(195 + r * Math.sin(a))}`);
  }
  return pts.join(" ");
};

const icons = `${backdrop}
<polygon class="ln fb" points="${star()}"/>
<rect class="lnd" x="82" y="82" width="66" height="66" rx="14"/>
<path class="lnd" d="M115 99v32M99 115h32"/>
<circle class="lna" cx="306" cy="110" r="34"/>
<path class="lna" d="M290 110l11 11 20-22"/>
<path class="lnd" transform="translate(305 292) scale(.62)" d="M0 -10C-20 -34 -52 -8 -30 20L0 48L30 20C52 -8 20 -34 0 -10Z"/>
<circle class="fa" cx="96" cy="270" r="5"/><circle class="fl" cx="330" cy="200" r="3"/><circle class="fl" cx="70" cy="190" r="3"/>`;

/* ---------- Banderas ---------- */
const flagBand = (i: number): string => {
  const x0 = 140;
  const x1 = 310;
  const yt = 96 + i * 44;
  const yb = yt + 44;
  const w = (x: number): number => 12 * Math.sin(((x - x0) / 170) * Math.PI * 2.2) * ((x - x0) / 170 + 0.1);
  const top: string[] = [];
  const bot: string[] = [];
  for (let x = x0; x <= x1; x += 8) {
    top.push(`${f(x)},${f(yt + w(x))}`);
    bot.unshift(`${f(x)},${f(yb + w(x))}`);
  }
  const cls = i === 1 ? "fa ln" : "fb ln";
  return `<polygon class="${cls}" points="${top.join(" ")} ${bot.join(" ")}"/>`;
};

const flags = `${backdrop}
<path class="ln" d="M140 86V320"/>
<circle class="fl" cx="140" cy="80" r="6"/>
${flagBand(0)}${flagBand(1)}${flagBand(2)}
<path class="lnd" d="M250 330h110"/>
<path class="lnd" d="M300 330V268"/>
<polygon class="lna fb" points="300,268 346,284 300,300"/>`;

/* ---------- Mundo ---------- */
const lat = (dy: number): string => {
  const hw = Math.sqrt(110 * 110 - dy * dy);
  return `M${f(200 - hw)} ${f(200 + dy)}L${f(200 + hw)} ${f(200 + dy)}`;
};

const world = `${backdrop}
<circle class="ln" cx="200" cy="200" r="110"/>
<ellipse class="lnd" cx="200" cy="200" rx="55" ry="110"/>
<ellipse class="lnd" cx="200" cy="200" rx="100" ry="110"/>
<path class="lnd" d="M200 90V310${lat(0)}${lat(-55)}${lat(55)}${lat(-92)}${lat(92)}"/>
<ellipse class="lna dash" cx="200" cy="200" rx="172" ry="44" transform="rotate(-24 200 200)"/>
<g transform="translate(282 150)">
  <path class="fb ln" d="M0 0C-14 -20 -22 -30 -22 -42a22 22 0 1 1 44 0c0 12 -8 22 -22 42z"/>
  <circle class="fa" cx="0" cy="-42" r="8"/>
</g>`;

/* ---------- Componentes ---------- */
const components = `${backdrop}
${cube(157, 268, 50)}${cube(243, 268, 50)}
${cube(200, 193, 50, { top: "fa" })}
<g class="float">${cube(318, 108, 22)}</g>
<path class="lnd dash" d="M296 120L252 160"/>
<circle class="fl" cx="84" cy="130" r="3"/><circle class="fa" cx="96" cy="300" r="4"/>`;

/* ---------- Fondos ---------- */
const backgrounds = `${backdrop}
<rect class="ln fb" x="92" y="110" width="216" height="180" rx="14"/>
<path class="lnd" d="M92 142H308"/>
<circle class="fl" cx="112" cy="126" r="3.5"/><circle class="fl" cx="126" cy="126" r="3.5"/><circle class="fl" cx="140" cy="126" r="3.5"/>
<circle class="fa" cx="262" cy="178" r="15"/>
<path class="ln" d="${wave(104, 296, 214, 9, 1.5, 0)}"/>
<path class="lna" d="${wave(104, 296, 238, 9, 1.5, 1)}"/>
<path class="lnd" d="${wave(104, 296, 262, 9, 1.5, 2)}"/>`;

/* ---------- Loaders ---------- */
const loaderDots = (): string => {
  const out: string[] = [];
  for (let i = 0; i < 8; i++) {
    const a = rad(-90 + 45 * i);
    const op = (0.15 + (i / 7) * 0.85).toFixed(2);
    out.push(`<circle class="fl" cx="${f(200 + 96 * Math.cos(a))}" cy="${f(170 + 96 * Math.sin(a))}" r="4" opacity="${op}"/>`);
  }
  return out.join("");
};

const loaders = `${backdrop}
${loaderDots()}
<circle class="lnd" cx="200" cy="170" r="62"/>
<circle class="lna spin" cx="200" cy="170" r="62" stroke-dasharray="190 200"/>
<rect class="lnd" x="110" y="292" width="180" height="8" rx="4"/>
<rect class="fa" x="110" y="292" width="124" height="8" rx="4"/>
<text class="t" x="200" y="334" text-anchor="middle">72%</text>`;

/* ---------- Social ---------- */
const social = `${backdrop}
<path class="lnd" d="M146 200L254 138M146 200L254 262"/>
<circle class="ln fb" cx="128" cy="200" r="28"/>
<circle class="lna fb" cx="272" cy="130" r="28"/>
<circle class="ln fb" cx="272" cy="270" r="28"/>
<circle class="fa" cx="128" cy="200" r="8"/>
<path class="ln fb" d="M82 82h92a12 12 0 0 1 12 12v40a12 12 0 0 1 -12 12h-54l-20 18v-18h-18a12 12 0 0 1 -12 -12v-40a12 12 0 0 1 12 -12z" transform="translate(-6 -8)"/>
<path class="lnd" d="M104 104h56M104 120h36"/>`;

/* ---------- Marcas ---------- */
const brand = `${backdrop}
<circle class="lnd dash" cx="200" cy="200" r="140"/>
${brandMark(200, 200, 98)}
<circle class="fa" cx="318" cy="118" r="7"/><circle class="fl" cx="84" cy="288" r="3"/>
<rect class="lna fb" x="262" y="292" width="64" height="26" rx="13"/>
<text class="t" x="294" y="310" text-anchor="middle">®</text>`;

/* ---------- Archivos ---------- */
const files = `${backdrop}
<g transform="rotate(-9 200 200)">
  <rect class="lnd fb" x="106" y="96" width="132" height="176" rx="10"/>
</g>
<path class="ln fb" d="M148 112h82l44 44v142a10 10 0 0 1 -10 10h-116a10 10 0 0 1 -10 -10v-176a10 10 0 0 1 10 -10z"/>
<path class="ln" d="M230 112v34a10 10 0 0 0 10 10h34"/>
<path class="lnd" d="M170 190h76M170 214h76M170 238h48"/>
<rect class="fa" x="150" y="276" width="60" height="26" rx="6"/>
<text class="t dark" x="180" y="294" text-anchor="middle">.SVG</text>`;

/* ---------- Shaders (esfera de puntos) ---------- */
const sphere = (): string => {
  const n = 260;
  const g = Math.PI * (3 - Math.sqrt(5));
  const tilt = 0.45;
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const y = 1 - (2 * i) / (n - 1);
    const r = Math.sqrt(1 - y * y);
    const th = g * i;
    const x = Math.cos(th) * r;
    const z = Math.sin(th) * r;
    const y2 = y * Math.cos(tilt) - z * Math.sin(tilt);
    const z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
    const rr = 1 + 1.7 * ((z2 + 1) / 2);
    const op = (0.2 + 0.8 * ((z2 + 1) / 2)).toFixed(2);
    const cls = i % 23 === 0 ? "fa" : "fl";
    out.push(`<circle class="${cls}" cx="${f(200 + 112 * x)}" cy="${f(200 + 112 * y2)}" r="${f(rr)}" opacity="${op}"/>`);
  }
  return out.join("");
};

const shaders = `${backdrop}
${sphere()}
<ellipse class="lna dash" cx="200" cy="200" rx="160" ry="38" transform="rotate(18 200 200)"/>`;

/* ---------- Manifiesto (hexágonos concéntricos con el logo) ---------- */
const manifest = `<circle class="fb2" cx="200" cy="250" r="190"/>
<polygon class="lnd dash" points="${hexPts(200, 250, 190)}" opacity=".5"/>
<polygon class="lnd dash" points="${hexPts(200, 250, 150)}" opacity=".8"/>
${brandMark(200, 250, 110)}
<circle class="fa" cx="${f(hexV(200, 250, 190, 1)[0])}" cy="${f(hexV(200, 250, 190, 1)[1])}" r="6"/>
<circle class="fl" cx="${f(hexV(200, 250, 150, 4)[0])}" cy="${f(hexV(200, 250, 150, 4)[1])}" r="4"/>`;

/* ---------- Película (infinito) ---------- */
const infinity = (): string => {
  const pts: string[] = [];
  for (let k = 0; k <= 160; k++) {
    const t = (k / 160) * Math.PI * 2;
    const d = 1 + Math.sin(t) * Math.sin(t);
    const x = 600 + (400 * Math.cos(t)) / d;
    const y = 250 + (400 * Math.sin(t) * Math.cos(t)) / d;
    pts.push(`${k === 0 ? "M" : "L"}${f(x)} ${f(y)}`);
  }
  return pts.join("") + "Z";
};

const film = `<path class="lnd" d="${infinity()}"/>
<path class="lna run" d="${infinity()}" stroke-dasharray="140 1400"/>`;

export const ART: Record<ArtKind, string> = {
  icons,
  flags,
  world,
  components,
  backgrounds,
  loaders,
  social,
  brand,
  files,
  shaders,
  manifest,
  film,
};

export const VIEWBOX: Record<ArtKind, string> = {
  icons: "0 0 400 400",
  flags: "0 0 400 400",
  world: "0 0 400 400",
  components: "0 0 400 400",
  backgrounds: "0 0 400 400",
  loaders: "0 0 400 400",
  social: "0 0 400 400",
  brand: "0 0 400 400",
  files: "0 0 400 400",
  shaders: "0 0 400 400",
  manifest: "0 0 400 500",
  film: "0 0 1200 500",
};
