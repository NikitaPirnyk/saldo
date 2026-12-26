// Десктопная версия 1920×1080: та же система, увеличенный масштаб 1.2 и поля 96 px.
import { frame } from './primitives.mjs';
import { desktopOverview, desktopOperations, desktopForm, desktopDetail, desktopAnalytics } from './screens-desktop.mjs';

const K = 1.2;
const MARGIN = 96;
const round = v => Math.round(v * 100) / 100;

function scaleNode(n) {
  const out = { ...n };
  for (const key of ['x', 'y', 'w', 'h']) if (typeof out[key] === 'number') out[key] = round(out[key] * K);
  if (n.type === 'TEXT') {
    out.size = round(n.size * K); out.lh = round(n.lh * K); out.ls = round((n.ls || 0) * K);
  }
  if (n.type === 'ICON') out.stroke = round((n.stroke || 1.8) * K);
  if (n.type === 'FRAME' || n.type === 'RECT' || n.type === 'ELLIPSE') {
    if (typeof out.radius === 'number') out.radius = round(out.radius * K);
    if (typeof out.borderWidth === 'number') out.borderWidth = round(out.borderWidth * K);
  }
  if (n.children) out.children = n.children.map(scaleNode);
  return out;
}

function wide(name, slug, base) {
  const outer = frame(name, 0, 0, 1920, 1080, { fill: '#F4F6FB', clip: true });
  outer.slug = slug;
  const inner = scaleNode(base);
  inner.x = MARGIN; inner.y = 0;
  inner.name = name + ' · содержимое 1440×900 × 1,2';
  inner.slug = slug + '-inner';
  outer.children.push(inner);
  return outer;
}

export function wideOverview() { return wide('01 · Обзор - десктоп 1920×1080', 'overview-desktop', desktopOverview()); }
export function wideOperations() { return wide('02 · Операции - десктоп 1920×1080', 'operations-desktop', desktopOperations()); }
export function wideForm() { return wide('03 · Новая операция - десктоп 1920×1080', 'form-desktop', desktopForm()); }
export function wideDetail() { return wide('04 · Детали операции - десктоп 1920×1080', 'detail-desktop', desktopDetail()); }
export function wideAnalytics() { return wide('05 · Аналитика - десктоп 1920×1080', 'analytics-desktop', desktopAnalytics()); }
