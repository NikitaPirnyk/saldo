// Примитивы и генераторы SVG для дизайн-системы «Сальдо».
import { C } from './tokens.mjs';

let seq = 0;
export function uid(prefix = 'n') { seq += 1; return `${prefix}-${String(seq).padStart(4, '0')}`; }
export function resetUid() { seq = 0; }

export const WEIGHT = { 400: 'Regular', 500: 'Medium', 600: 'Semi Bold', 700: 'Bold' };

export const SHADOWS = {
  card: { css: '0 2px 10px rgba(18, 38, 84, 0.035)', figma: { x: 0, y: 2, blur: 10, alpha: 0.035 } },
  nav: { css: '0 10px 30px rgba(18, 38, 84, 0.10)', figma: { x: 0, y: 10, blur: 30, alpha: 0.10 } },
  accent: { css: '0 10px 22px rgba(36, 86, 230, 0.25)', figma: { x: 0, y: 10, blur: 22, alpha: 0.25 } },
  small: { css: '0 2px 8px rgba(18, 38, 84, 0.06)', figma: { x: 0, y: 2, blur: 8, alpha: 0.06 } }
};

export function frame(name, x, y, w, h, o = {}) {
  return { type: 'FRAME', id: uid('f'), name, x, y, w, h, fill: o.fill ?? null, radius: o.radius ?? 0,
    border: o.border ?? null, borderWidth: o.borderWidth ?? 1, shadow: o.shadow ?? null,
    clip: o.clip ?? false, opacity: o.opacity ?? 1, children: [] };
}

export function T(p, x, y, w, text, o = {}) {
  const size = o.size ?? 14;
  const weight = o.weight ?? 500;
  const lh = o.lh ?? Math.round(size * 1.35 * 10) / 10;
  const explicitH = o.h;
  const lines = String(text).split('\n').length;
  const h = explicitH ?? Math.ceil(lh * lines + 1);
  const node = { type: 'TEXT', id: uid('t'), name: o.name ?? String(text).replace(/\n/g, ' ').slice(0, 46),
    x, y, w, h, text: String(text), size, weight, lh, color: o.color ?? C.ink, align: o.align ?? 'left',
    ls: o.ls ?? 0, wrap: o.wrap ?? false, opacity: o.opacity ?? 1 };
  p.children.push(node); return node;
}

export function rect(p, x, y, w, h, o = {}) {
  const node = { type: 'RECT', id: uid('r'), name: o.name ?? 'Прямоугольник', x, y, w, h,
    fill: o.fill ?? null, radius: o.radius ?? 0, border: o.border ?? null, borderWidth: o.borderWidth ?? 1,
    shadow: o.shadow ?? null, opacity: o.opacity ?? 1, dash: o.dash ?? null };
  p.children.push(node); return node;
}

export function oval(p, x, y, w, h, o = {}) {
  const node = { type: 'ELLIPSE', id: uid('e'), name: o.name ?? 'Эллипс', x, y, w, h,
    fill: o.fill ?? null, border: o.border ?? null, borderWidth: o.borderWidth ?? 1,
    opacity: o.opacity ?? 1, shadow: o.shadow ?? null };
  p.children.push(node); return node;
}

export function line(p, x, y, w, color = C.border) {
  return rect(p, x, y, w, 1, { fill: color, name: 'Разделитель' });
}

export function svg(p, x, y, w, h, markup, name = 'Вектор') {
  const node = { type: 'SVG', id: uid('s'), name, x, y, w, h, svg: markup };
  p.children.push(node); return node;
}

export function icon(p, x, y, size, name, color = C.ink, stroke = 1.8) {
  const node = { type: 'ICON', id: uid('i'), name: `Иконка ${name}`, x, y, w: size, h: size, icon: name, color, stroke };
  p.children.push(node); return node;
}

export function image(p, x, y, w, h, src = 'logo', name = 'Логотип «Сальдо»') {
  const node = { type: 'IMAGE', id: uid('img'), name, x, y, w, h, src };
  p.children.push(node); return node;
}

export function logo(p, x, y, h = 30, name = 'Логотип «Сальдо»') {
  const w = Math.round(h * (1935 / 468) * 100) / 100;
  return image(p, x, y, w, h, 'logo', name);
}

// --- Иконки: 24×24, контурные, без эмодзи ---
export const ICON_PATHS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3.2 6h.01M3.2 12h.01M3.2 18h.01"/>',
  chart: '<path d="M21 12a9 9 0 1 1-9-9v9h9Z"/><path d="M15 3.5a9 9 0 0 1 5.5 5.5H15V3.5Z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  'arrow-left': '<path d="M19 12H5m7-7-7 7 7 7"/>',
  'arrow-right': '<path d="M5 12h14m-7-7 7 7-7 7"/>',
  'arrow-up-right': '<path d="M7 17 17 7M8 7h9v9"/>',
  'arrow-down-left': '<path d="M17 7 7 17M8 17h9V8"/>',
  'arrow-down': '<path d="M12 5v14m-7-7 7 7 7-7"/>',
  'arrow-up': '<path d="M12 19V5m-7 7 7-7 7 7"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'chevron-right': '<path d="m9 6 6 6-6 6"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  basket: '<path d="M5 8h14l-1.5 12h-11L5 8Z"/><path d="m8 3 3 5M16 3l-3 5"/>',
  coffee: '<path d="M4 8h13v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Z"/><path d="M17 10h2a2 2 0 1 1 0 4h-2"/><path d="M8 2v3M12 2v3"/>',
  bus: '<rect x="4" y="3" width="16" height="16" rx="3"/><path d="M4 11h16M8 19v2M16 19v2M7.5 15h.01M16.5 15h.01"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 12h18"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/><path d="M16 12h4v4h-4a2 2 0 0 1 0-4Z"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  alert: '<path d="M10.3 3.7 2.2 17a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.7a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14-4L3 10M3 4v6h6M4 13a8 8 0 0 0 14 4l3-3M21 20v-6h-6"/>',
  receipt: '<path d="M6 3h12v18l-2.5-1.5L13 21l-1-1-1 1-2.5-1.5L6 21V3Z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'
};

export function iconSvg(name, color, size, stroke = 1.8) {
  const body = ICON_PATHS[name] || ICON_PATHS.info;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
}

// --- Градиентный фон герой-блока ---
let heroGradientSeq = 0;
export function heroBackgroundSvg(w, h, radius = 28) {
  const gid = `heroGrad-${++heroGradientSeq}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
    `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2B5CF0"/><stop offset="1" stop-color="#1838B8"/></linearGradient></defs>` +
    `<rect width="${w}" height="${h}" rx="${radius}" fill="url(#${gid})"/>` +
    `<circle cx="${w - 28}" cy="34" r="${Math.round(h * 0.44)}" fill="#FFFFFF" fill-opacity="0.055"/>` +
    `<circle cx="${w - 60}" cy="${h - 16}" r="${Math.round(h * 0.30)}" fill="#9FE9FF" fill-opacity="0.08"/>` +
    `<circle cx="18" cy="${h - 8}" r="${Math.round(h * 0.18)}" fill="#FFFFFF" fill-opacity="0.045"/>` +
    `</svg>`;
}

// --- Круговая диаграмма ---
export function donutSvg(segments, size = 160, gapDeg = 1.6, thickness = 0.235) {
  const cx = 100, cy = 100, rO = 96, rI = rO * (1 - thickness);
  const val = s => (s.value !== undefined ? s.value : s.amount);
  const total = segments.reduce((s, x) => s + val(x), 0);
  let angle = -90;
  const d = [];
  segments.forEach((s, i) => {
    const sweep = (val(s) / total) * 360;
    const a1 = (angle + gapDeg / 2) * Math.PI / 180;
    const a2 = (angle + sweep - gapDeg / 2) * Math.PI / 180;
    const large = sweep > 180 ? 1 : 0;
    const p = (r, a) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
    d.push(`<path d="M ${p(rO, a1)} A ${rO} ${rO} 0 ${large} 1 ${p(rO, a2)} L ${p(rI, a2)} A ${rI} ${rI} 0 ${large} 0 ${p(rI, a1)} Z" fill="${s.color}"/>`);
    angle += sweep;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 200 200"><g>${d.join('')}</g></svg>`;
}

// --- Линейный график: сглаженные линии и точки ---
function smoothPath(points) {
  if (!points.length) return '';
  let d = `M ${points[0][0].toFixed(2)} ${points[0][1].toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] || points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] || p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
  }
  return d;
}

export function lineChartSvg({ w, h, labels, income, expense, yMax = 120, ticks = [0, 30, 60, 90, 120], labelSize = 9.5 }) {
  const left = 34, right = 10, top = 10, bottom = 22;
  const plotW = w - left - right, plotH = h - top - bottom;
  const x = i => left + (i / (labels.length - 1)) * plotW;
  const y = v => top + (1 - v / yMax) * plotH;
  const inkMuted = '#65728A';
  const grid = '#E6ECF5';
  const parts = [];
  ticks.forEach(t => {
    const yy = y(t).toFixed(1);
    parts.push(`<line x1="${left}" y1="${yy}" x2="${w - right}" y2="${yy}" stroke="${grid}" stroke-width="1"/>`);
    parts.push(`<text x="${left - 7}" y="${(y(t) + 3.2).toFixed(1)}" text-anchor="end" font-family="Inter, Arial, sans-serif" font-size="${labelSize}" fill="${inkMuted}">${t}</text>`);
  });
  labels.forEach((l, i) => {
    parts.push(`<text x="${x(i).toFixed(1)}" y="${h - 4}" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="${labelSize}" fill="${inkMuted}">${l}</text>`);
  });
  const series = [
    { values: expense, color: C.cyan, width: 2.4 },
    { values: income, color: C.accent, width: 2.8 }
  ];
  series.forEach(s => {
    const pts = s.values.map((v, i) => [x(i), y(v)]);
    parts.push(`<path d="${smoothPath(pts)}" fill="none" stroke="${s.color}" stroke-width="${s.width}" stroke-linecap="round" stroke-linejoin="round"/>`);
    pts.forEach((pt, i) => {
      const last = i === pts.length - 1;
      parts.push(`<circle cx="${pt[0].toFixed(2)}" cy="${pt[1].toFixed(2)}" r="${last ? 4 : 2.8}" fill="#FFFFFF" stroke="${s.color}" stroke-width="${last ? 2.6 : 2}"/>`);
    });
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${parts.join('')}</svg>`;
}

// --- Блочная полоса состава расходов ---
export function stackedBar(p, x, y, w, h, parts, radius = 99) {
  const f = frame('Состав расходов', x, y, w, h, { radius, clip: true });
  const total = parts.reduce((s, a) => s + a.value, 0);
  let cur = 0;
  parts.forEach((a, i) => {
    const ww = i === parts.length - 1 ? w - cur : Math.round((w * a.value) / total);
    rect(f, cur, 0, ww, h, { fill: a.color, name: a.name || 'Сегмент' });
    cur += ww;
  });
  p.children.push(f); return f;
}

// --- Контурные иконки-кружки ---
export function iconBadge(p, cx, cy, d, { iconName, color, bg, iconSize }) {
  const f = frame('Иконка ' + iconName, cx - d / 2, cy - d / 2, d, d, { fill: bg, radius: d / 2, clip: false });
  const size = iconSize ?? Math.round(d * 0.48);
  icon(f, (d - size) / 2, (d - size) / 2, size, iconName, color, 1.8);
  p.children.push(f); return f;
}

export function avatar(p, x, y, d, initials, { bg = C['accent-soft'], color = C.accent, size = null } = {}) {
  const f = frame('Аватар ' + initials, x, y, d, d, { fill: bg, radius: d / 2, clip: false });
  const fs = size ?? Math.round(d * 0.37);
  T(f, 0, Math.round(d / 2 - fs * 0.68), d, initials, { size: fs, weight: 600, color, lh: fs * 1.25, align: 'center' });
  p.children.push(f); return f;
}
