// Сборка: страницы дизайна → Figma-плагин (manifest.json + code.js) и HTML-превью.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { C } from './tokens.mjs';
import { T, ICON_PATHS, SHADOWS } from './primitives.mjs';
import { mobileOverview, mobileOperations, mobileForm, mobileDetail, mobileAnalytics } from './screens-mobile.mjs';
import { mobileLoading, mobileEmpty, mobileError } from './screens-extra.mjs';
import { desktopOverview, desktopOperations, desktopForm, desktopDetail, desktopAnalytics } from './screens-desktop.mjs';
import { wideOverview, wideOperations, wideForm, wideDetail, wideAnalytics } from './screens-desktop-wide.mjs';
import { conceptOverview, conceptAnalogs, conceptScenario } from './boards-concept.mjs';
import { hypothesisBoard } from './boards-hypothesis.mjs';
import { systemFoundations, systemComponents } from './boards-system.mjs';
import { uiKitControls } from './boards-uikit.mjs';
import { uiKitData } from './boards-uikit-data.mjs';
import { uiKitNavigation } from './boards-uikit-navigation.mjs';
import { uiKitFeedback } from './boards-uikit-feedback.mjs';

export const ROOT = path.resolve(new URL('../..', import.meta.url).pathname);
const OUT = path.join(ROOT, 'design');

const pages = [];
function newPage(name) { const p = { name, background: C.bg, children: [] }; pages.push(p); return p; }
function caption(p, x, y, w, text, size = 14) {
  T(p, x, y, w, text, { size, weight: 600, lh: Math.round(size * 1.35), color: C['ink-2'] });
}

// 00 · Концепция
const concept = newPage('00 · Концепция');
[conceptOverview(), conceptAnalogs(), conceptScenario()].forEach((f, i) => { f.x = i * 1540; f.y = 0; concept.children.push(f); });

// 01 · Экраны
const screensPage = newPage('01 · Экраны');
T(screensPage, 0, 0, 1000, 'Мобильная основа · 390 × 844', { size: 20, weight: 600, lh: 26 });
const mobileSpecs = [
  ['01 · Обзор', mobileOverview], ['02 · Операции', mobileOperations], ['03 · Новая операция', mobileForm],
  ['04 · Детали операции', mobileDetail], ['05 · Аналитика', mobileAnalytics]
];
mobileSpecs.forEach(([label, build], i) => {
  const x = i * 438;
  caption(screensPage, x, 54, 390, label);
  const f = build(); f.x = x; f.y = 90; screensPage.children.push(f);
});
T(screensPage, 0, 1012, 1000, 'Лэптоп · 1440 × 900', { size: 20, weight: 600, lh: 26 });
const laptopSpecs = [
  ['01 · Обзор', desktopOverview], ['02 · Операции', desktopOperations], ['03 · Новая операция', desktopForm],
  ['04 · Детали операции', desktopDetail], ['05 · Аналитика', desktopAnalytics]
];
laptopSpecs.forEach(([label, build], i) => {
  const x = i * 1500;
  caption(screensPage, x, 1060, 1440, label);
  const f = build(); f.x = x; f.y = 1096; screensPage.children.push(f);
});
T(screensPage, 0, 2078, 1200, 'Десктоп · 1920 × 1080', { size: 20, weight: 600, lh: 26 });
const desktopSpecs = [
  ['01 · Обзор', wideOverview], ['02 · Операции', wideOperations], ['03 · Новая операция', wideForm],
  ['04 · Детали операции', wideDetail], ['05 · Аналитика', wideAnalytics]
];
desktopSpecs.forEach(([label, build], i) => {
  const x = i * 1980;
  caption(screensPage, x, 2126, 1920, label);
  const f = build(); f.x = x; f.y = 2162; screensPage.children.push(f);
});

// 02 · Гипотеза
const hypPage = newPage('02 · Гипотеза');
hypPage.children.push(hypothesisBoard());

// 03 · Система
const systemPage = newPage('03 · Система');
const s1 = systemFoundations(); systemPage.children.push(s1);
const s2 = systemComponents(); s2.x = 1540; systemPage.children.push(s2);
const kitFrames = [uiKitControls(), uiKitData(), uiKitNavigation(), uiKitFeedback()];
kitFrames.forEach((f, i) => { f.x = i * 1540; f.y = 0; });

// 04 · Состояния
const statesPage = newPage('04 · Состояния');
T(statesPage, 0, 0, 1000, 'Состояния экрана «Обзор» и формы', { size: 20, weight: 600, lh: 26 });
const stateSpecs = [
  ['Загрузка', mobileLoading], ['Пусто', mobileEmpty], ['Ошибка загрузки', mobileError], ['Ошибка формы', () => mobileForm('error')]
];
stateSpecs.forEach(([label, build], i) => {
  const x = i * 438;
  caption(statesPage, x, 52, 390, label);
  const f = build(); f.x = x; f.y = 88; statesPage.children.push(f);
});
T(statesPage, 0, 968, 1200, 'Состояния: загрузка · пусто · ошибка · ошибка формы.', { size: 12, weight: 500, lh: 16, color: C['ink-3'] });

// Figma Starter разрешает только три страницы. Укладываем весь дизайн в три смысловых листа.
if (hypPage.children[0]) hypPage.children[0].y = 1000;
const finalPages = [
  { name: 'Концепция', background: C.bg, children: [...concept.children, ...hypPage.children] },
  { name: 'Компоненты', background: C.bg, children: kitFrames },
  { name: 'Экраны', background: C.bg, children: screensPage.children }
];
pages.length = 0;
for (const p of finalPages) pages.push(p);

// Хэш страницы позволяет плагину пропускать уже собранные страницы при повторном запуске.
for (const p of pages) p.hash = crypto.createHash('sha1').update(JSON.stringify({ background: p.background, children: p.children })).digest('hex').slice(0, 16);

// --- Подсчёт слоёв
function countNodes(nodes) { let n = 0; (function walk(a) { for (const x of a) { n += 1; if (x.children) walk(x.children); } })(nodes); return n; }
let totalNodes = 0;
for (const p of pages) { const c = countNodes(p.children); totalNodes += c; console.log(p.name, '- слоёв:', c); }
console.log('Всего слоёв:', totalNodes);

// --- Figma-плагин
const shadowSpec = {};
for (const [k, v] of Object.entries(SHADOWS)) shadowSpec[k] = { ...v.figma, color: k === 'accent' ? C.accent : '#122654' };
let runtime = fs.readFileSync(path.join(OUT, 'build/figma-runtime.js'), 'utf8');
runtime = runtime.replace('__SALDO_PAGES__', () => JSON.stringify(pages));
runtime = runtime.replace('__SALDO_SHADOWS__', () => JSON.stringify(shadowSpec));
runtime = runtime.replace('__SALDO_ICON_PATHS__', () => JSON.stringify(ICON_PATHS));
const logoBase64 = fs.readFileSync(path.join(OUT, 'assets/logo-full-768.png')).toString('base64');
runtime = runtime.replace('__SALDO_IMAGES__', () => JSON.stringify({ logo: logoBase64 }));
const pluginDir = path.join(OUT, 'figma-plugin');
fs.mkdirSync(pluginDir, { recursive: true });
fs.writeFileSync(path.join(pluginDir, 'code.js'), runtime);
const manifest = {
  name: 'Сальдо - макеты',
  api: '1.0.0',
  main: 'code.js',
  editorType: ['figma'],
  documentAccess: 'dynamic-page',
  networkAccess: { allowedDomains: ['none'] }
};
fs.writeFileSync(path.join(pluginDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

// --- Спецификация для проверок и превью
fs.mkdirSync(path.join(OUT, 'preview'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'preview/pages.json'), JSON.stringify(pages));
console.log('Figma-плагин: design/figma-plugin/manifest.json');
