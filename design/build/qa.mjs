// Проверка геометрии и контраста макетов. Записывает design/qa/report.json.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('/Users/maksimfaterin/Desktop/projects/esd/.dsh-tools/pw-mcp/node_modules/playwright-core');
import { C } from './tokens.mjs';
const ROOT = path.resolve(new URL('../..', import.meta.url).pathname);
const PREVIEW = path.join(ROOT, 'design/preview');
function channel(v) { const c = v / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
function luminance(hex) { const h = hex.replace('#', ''); return 0.2126 * channel(parseInt(h.slice(0, 2), 16)) + 0.7152 * channel(parseInt(h.slice(2, 4), 16)) + 0.0722 * channel(parseInt(h.slice(4, 6), 16)); }
function ratio(a, b) { const l1 = luminance(a), l2 = luminance(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); }
const textPairs = [
  ['Основной текст на фоне', C.ink, C.bg], ['Вторичный текст на фоне', C['ink-2'], C.bg],
  ['Вторичный текст на поверхности', C['ink-2'], C.surface], ['Третичный текст на поверхности', C['ink-3'], C.surface],
  ['Третичный текст на фоне', C['ink-3'], C.bg], ['Акцент на поверхности', C.accent, C.surface],
  ['Белый на акценте', C.surface, C.accent], ['Акцент на мягкой подложке', C.accent, C['accent-soft']],
  ['Доход на поверхности', C.positive, C.surface], ['Доход на подложке', C.positive, C['positive-soft']],
  ['Ошибка на поверхности', C.danger, C.surface], ['Ошибка на подложке', C.danger, C['danger-soft']],
  ['Текст на голубой подложке', C['cyan-ink'], C['cyan-soft']], ['Предупреждение на подложке', C.warning, C['warning-soft']],
  ['Hero-подпись на старте градиента', C['hero-sub'], '#2B5CF0'], ['Hero-подпись на тёмном конце', C['hero-sub'], '#1838B8'],
  ['Белый на старте градиента', C.surface, '#2B5CF0'], ['Белый на тёмном конце', C.surface, '#1838B8']
];
const chartPairs = [['Жильё', C['chart-1']], ['Продукты', C['chart-2']], ['Транспорт', C['chart-3']], ['Кафе', C['chart-4']], ['Здоровье', C['chart-5']], ['Развлечения', C['chart-6']], ['Линия расходов', C.cyan]];
const contrast = { text: [], graphics: [] };
for (const [name, fg, bg] of textPairs) { const r = ratio(fg, bg); contrast.text.push({ name, fg, bg, ratio: +r.toFixed(2), threshold: 4.5, pass: r >= 4.5 }); }
for (const [name, fg] of chartPairs) { const r = ratio(fg, C.surface); contrast.graphics.push({ name, fg, bg: C.surface, ratio: +r.toFixed(2), threshold: 3, pass: r >= 3 }); }
const contrastSummary = { textChecked: contrast.text.length, textPassed: contrast.text.filter(x => x.pass).length, graphicsChecked: contrast.graphics.length, graphicsPassed: contrast.graphics.filter(x => x.pass).length };

const browser = await chromium.launch({ headless: true, executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const geometry = {};
let totalScreens = 0, totalTexts = 0;
for (const name of ['screens', 'states', 'concept', 'hypothesis', 'system', 'before', 'uikit']) {
  const page = await browser.newPage({ viewport: { width: 3000, height: 1200 } });
  await page.goto('file://' + path.join(PREVIEW, name + '.html'));
  await page.evaluate(() => document.fonts.ready);
  const r = await page.evaluate(() => {
    const out = { screens: 0, texts: 0, images: 0, imagesMissing: [], screenOverflow: [], parentOverflow: [], boxOverflow: [], textOverlap: [], duplicateIds: [] };
    const roots = [...document.querySelectorAll('.screen')];
    out.screens = roots.length;
    const images = [...document.querySelectorAll('img')];
    out.images = images.length;
    out.imagesMissing = images.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.getAttribute('src'));
    const ids = [...document.querySelectorAll('[id]')].map(x => x.id); out.duplicateIds = ids.filter((id, i) => ids.indexOf(id) !== i);
    for (const s of roots) {
      const sr = s.getBoundingClientRect();
      const texts = [...s.querySelectorAll('.text')]; out.texts += texts.length;
      for (const t of texts) {
        const rg = document.createRange(); rg.selectNodeContents(t); const gr = rg.getBoundingClientRect();
        if (gr.left < sr.left - 0.5 || gr.right > sr.right + 0.5 || gr.top < sr.top - 0.5 || gr.bottom > sr.bottom + 0.5) out.screenOverflow.push({ slug: s.dataset.slug, text: t.textContent.slice(0, 80) });
        const par = t.parentElement.closest('.node.frame') || s; const pr = par.getBoundingClientRect();
        if (gr.left < pr.left - 0.5 || gr.right > pr.right + 0.5 || gr.top < pr.top - 0.5 || gr.bottom > pr.bottom + 0.5) out.parentOverflow.push({ slug: s.dataset.slug, text: t.textContent.slice(0, 80) });
        if (t.scrollWidth > t.clientWidth + 1 || t.scrollHeight > t.clientHeight + 1) out.boxOverflow.push({ slug: s.dataset.slug, text: t.textContent.slice(0, 80), client: [t.clientWidth, t.clientHeight], scroll: [t.scrollWidth, t.scrollHeight] });
      }
      for (let i = 0; i < texts.length; i += 1) for (let j = i + 1; j < texts.length; j += 1) {
        const a = texts[i], b = texts[j]; if (a.contains(b) || b.contains(a)) continue;
        const ra = document.createRange(); ra.selectNodeContents(a); const ga = ra.getBoundingClientRect();
        const rb = document.createRange(); rb.selectNodeContents(b); const gb = rb.getBoundingClientRect();
        const w = Math.min(ga.right, gb.right) - Math.max(ga.left, gb.left); const h = Math.min(ga.bottom, gb.bottom) - Math.max(ga.top, gb.top);
        if (w > 6 && h > 6) out.textOverlap.push({ slug: s.dataset.slug, a: a.textContent.slice(0, 50), b: b.textContent.slice(0, 50), w: Math.round(w), h: Math.round(h) });
      }
    }
    return out;
  });
  geometry[name] = { screens: r.screens, texts: r.texts, images: r.images, imagesMissing: r.imagesMissing.length, screenOverflow: r.screenOverflow.length, parentOverflow: r.parentOverflow.length, boxOverflow: r.boxOverflow.length, textOverlap: r.textOverlap.length, duplicateIds: r.duplicateIds.length, detail: r };
  totalScreens += r.screens; totalTexts += r.texts;
  await page.close();
}
await browser.close();
const totalIssues = Object.values(geometry).reduce((s, x) => s + x.imagesMissing + x.screenOverflow + x.parentOverflow + x.boxOverflow + x.textOverlap + x.duplicateIds, 0);
const totalImages = Object.values(geometry).reduce((s, x) => s + x.images, 0);
const report = {
  generatedAt: new Date().toISOString(),
  summary: { contrast: contrastSummary, geometry: { screens: totalScreens, texts: totalTexts, images: totalImages, issues: totalIssues } },
  contrast, geometry
};
fs.mkdirSync(path.join(ROOT, 'design/qa'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'design/qa/report.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify(report.summary, null, 2));
if (contrast.text.some(x => !x.pass) || contrast.graphics.some(x => !x.pass) || totalIssues > 0) {
  console.log('ЕСТЬ ЗАМЕЧАНИЯ');
  for (const p of Object.entries(geometry)) if (p[1].detail.screenOverflow.length || p[1].detail.parentOverflow.length || p[1].detail.boxOverflow.length || p[1].detail.textOverlap.length) console.log(p[0], JSON.stringify({ screen: p[1].detail.screenOverflow, parent: p[1].detail.parentOverflow, box: p[1].detail.boxOverflow, overlap: p[1].detail.textOverlap }, null, 2));
  console.log(JSON.stringify({ textFails: contrast.text.filter(x => !x.pass), graphicFails: contrast.graphics.filter(x => !x.pass) }, null, 2));
  process.exitCode = 1;
}
