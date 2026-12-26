// HTML-превью макетов: рендерит те же данные, что получает Figma-плагин.
import { C } from './tokens.mjs';
import { iconSvg, SHADOWS } from './primitives.mjs';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function commonStyle(n) {
  const a = [`position:absolute`, `left:${n.x}px`, `top:${n.y}px`, `width:${n.w}px`, `height:${n.h}px`, 'box-sizing:border-box'];
  if (n.opacity !== undefined && n.opacity !== 1) a.push(`opacity:${n.opacity}`);
  return a;
}

function frameStyle(n, isRoot) {
  const a = commonStyle(n);
  if (!isRoot) { /* left/top already present */ }
  a.push(`background:${n.fill || 'transparent'}`);
  if (n.radius) a.push(`border-radius:${n.radius}px`);
  const shadows = [];
  if (n.border) shadows.push(`inset 0 0 0 ${n.borderWidth ?? 1}px ${n.border}`);
  if (n.shadow && SHADOWS[n.shadow]) shadows.push(SHADOWS[n.shadow].css);
  if (shadows.length) a.push(`box-shadow:${shadows.join(', ')}`);
  a.push(`overflow:${n.clip ? 'hidden' : 'visible'}`);
  return a.join(';');
}

export function renderNode(n) {
  if (n.type === 'FRAME' || n.type === 'COMPONENT') {
    const kids = n.children.map(renderNode).join('');
    const cls = n.type === 'COMPONENT' ? 'node frame component' : 'node frame';
    return `<div class="${cls}" data-type="${n.type}" data-slug="${n.slug || ''}" style="${frameStyle(n, false)}">${kids}</div>`;
  }
  if (n.type === 'TEXT') {
    const a = commonStyle(n);
    a.push(`font-family:Inter, Arial, sans-serif`, `font-size:${n.size}px`, `font-weight:${n.weight}`, `line-height:${n.lh}px`, `letter-spacing:${n.ls || 0}px`, `color:${n.color}`, `text-align:${n.align}`, `white-space:${n.wrap ? 'pre-wrap' : 'nowrap'}`, 'overflow:visible', 'font-variant-numeric:tabular-nums');
    return `<div class="node text" data-type="TEXT" data-name="${esc(n.name)}" style="${a.join(';')}">${esc(n.text)}</div>`;
  }
  if (n.type === 'RECT' || n.type === 'ELLIPSE') {
    const a = commonStyle(n);
    a.push(`background:${n.fill || 'transparent'}`);
    a.push(`border-radius:${n.type === 'ELLIPSE' ? '50%' : (n.radius || 0) + 'px'}`);
    const sh = [];
    if (n.border) sh.push(`inset 0 0 0 ${n.borderWidth ?? 1}px ${n.border}`);
    if (n.shadow && SHADOWS[n.shadow]) sh.push(SHADOWS[n.shadow].css);
    if (sh.length) a.push(`box-shadow:${sh.join(', ')}`);
    return `<div class="node shape" data-type="${n.type}" style="${a.join(';')}"></div>`;
  }
  if (n.type === 'ICON') {
    const a = commonStyle(n);
    a.push('display:flex', 'align-items:center', 'justify-content:center');
    return `<div class="node icon" data-type="ICON" style="${a.join(';')}">${iconSvg(n.icon, n.color, n.w ?? n.size ?? 20, n.stroke)}</div>`;
  }
  if (n.type === 'SVG') {
    const a = commonStyle(n);
    return `<div class="node vector" data-type="SVG" style="${a.join(';')}">${n.svg}</div>`;
  }
  if (n.type === 'IMAGE') {
    const a = commonStyle(n);
    a.push('display:block', 'object-fit:contain', 'object-position:center');
    const file = n.src === 'logo' ? 'logo-full-768.png' : n.src;
    return `<img class="node image" data-type="IMAGE" src="../assets/${esc(file)}" alt="${esc(n.name)}" style="${a.join(';')}">`;
  }
  throw new Error('Unknown node type: ' + n.type);
}

export function renderRootFrame(f, opts = {}) {
  const a = frameStyle(f, true).split(';');
  a[a.findIndex(x => x.startsWith('position:'))] = 'position:relative';
  const kids = f.children.map(renderNode).join('');
  return `<div class="screen" id="frame-${f.slug || 'art'}" data-slug="${f.slug || ''}" style="${a.join(';')}">${kids}</div>`;
}

export const baseCss = `
  * { box-sizing: border-box; }
  html { background: #E9EDF5; }
  body { margin: 0; color: #111C33; -webkit-font-smoothing: antialiased; }
  .screen { position: relative; flex: none; }
  .screen svg { display:block; }
  .screen .node.vector svg { width:100%; height:100%; }
  .screen .node { pointer-events: none; }
`;

export function documentHtml(title, body, css = '') {
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">` +
    `<title>${esc(title)}</title><style>${baseCss}\n${css}</style></head><body>${body}</body></html>`;
}
