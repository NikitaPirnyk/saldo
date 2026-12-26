// Рендер финальных PNG из HTML-превью.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('/Users/maksimfaterin/Desktop/projects/esd/.dsh-tools/pw-mcp/node_modules/playwright-core');
const ROOT = path.resolve(new URL('../..', import.meta.url).pathname);
const PREVIEW = path.join(ROOT, 'design/preview');
const EXPORTS = path.join(ROOT, 'design/exports');
for (const d of ['mobile', 'laptop', 'desktop', 'states', 'concept', 'system', 'hypothesis', 'uikit']) fs.mkdirSync(path.join(EXPORTS, d), { recursive: true });
const fileUrl = p => 'file://' + p;
const browser = await chromium.launch({ headless: true, executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });

async function withPage(file, opts, fn) {
  const ctx = await browser.newContext({ viewport: { width: opts.width || 1800, height: opts.height || 1100 }, deviceScaleFactor: opts.dpr || 1 });
  const page = await ctx.newPage();
  await page.goto(fileUrl(file));
  await page.evaluate(() => document.fonts.ready);
  await fn(page);
  await ctx.close();
}
async function shot(page, selector, out) {
  const loc = page.locator(selector);
  await loc.screenshot({ path: out, type: 'png' });
  console.log(path.relative(ROOT, out));
}

const mobileShots = [
  ['overview-mobile', 'mobile/01-overview.png'], ['operations-mobile', 'mobile/02-operations.png'],
  ['form-mobile', 'mobile/03-new-operation.png'], ['detail-mobile', 'mobile/04-operation-details.png'], ['analytics-mobile', 'mobile/05-analytics.png']
];
const laptopShots = [
  ['overview-laptop', 'laptop/01-overview.png'], ['operations-laptop', 'laptop/02-operations.png'],
  ['form-laptop', 'laptop/03-new-operation.png'], ['detail-laptop', 'laptop/04-operation-details.png'], ['analytics-laptop', 'laptop/05-analytics.png']
];
const desktopShots = [
  ['overview-desktop', 'desktop/01-overview.png'], ['operations-desktop', 'desktop/02-operations.png'],
  ['form-desktop', 'desktop/03-new-operation.png'], ['detail-desktop', 'desktop/04-operation-details.png'], ['analytics-desktop', 'desktop/05-analytics.png']
];

await withPage(path.join(PREVIEW, 'screens.html'), { width: 2600, height: 1100, dpr: 2 }, async page => {
  for (const [slug, out] of mobileShots) await shot(page, '#frame-' + slug, path.join(EXPORTS, out));
  await shot(page, '#frame-overview-mobile', path.join(EXPORTS, 'hypothesis/after.png'));
});
await withPage(path.join(PREVIEW, 'screens.html'), { width: 1600, height: 1000, dpr: 1.5 }, async page => {
  for (const [slug, out] of laptopShots) await shot(page, '#frame-' + slug, path.join(EXPORTS, out));
});
await withPage(path.join(PREVIEW, 'screens.html'), { width: 2000, height: 1200, dpr: 1.25 }, async page => {
  for (const [slug, out] of desktopShots) await shot(page, '#frame-' + slug, path.join(EXPORTS, out));
});
await withPage(path.join(PREVIEW, 'before.html'), { width: 700, height: 1000, dpr: 2 }, async page => {
  await shot(page, '#frame-before-mobile', path.join(EXPORTS, 'hypothesis/before.png'));
});
await withPage(path.join(PREVIEW, 'states.html'), { width: 2400, height: 1100, dpr: 2 }, async page => {
  await shot(page, '#frame-loading-mobile', path.join(EXPORTS, 'states/loading.png'));
  await shot(page, '#frame-empty-mobile', path.join(EXPORTS, 'states/empty.png'));
  await shot(page, '#frame-error-mobile', path.join(EXPORTS, 'states/error.png'));
  await shot(page, '#frame-form-error-mobile', path.join(EXPORTS, 'states/form-error.png'));
});
await withPage(path.join(PREVIEW, 'concept.html'), { width: 1600, height: 1100, dpr: 1.5 }, async page => {
  await shot(page, '#frame-concept-overview', path.join(EXPORTS, 'concept/01-overview.png'));
  await shot(page, '#frame-concept-analogs', path.join(EXPORTS, 'concept/02-analogs.png'));
  await shot(page, '#frame-concept-scenario', path.join(EXPORTS, 'concept/03-scenario.png'));
});
await withPage(path.join(PREVIEW, 'system.html'), { width: 1600, height: 1100, dpr: 1.5 }, async page => {
  await shot(page, '#frame-system-foundations', path.join(EXPORTS, 'system/01-foundations.png'));
  await shot(page, '#frame-system-components', path.join(EXPORTS, 'system/02-components.png'));
});
await withPage(path.join(PREVIEW, 'hypothesis.html'), { width: 1560, height: 1160, dpr: 1.5 }, async page => {
  await shot(page, '#frame-hypothesis-board', path.join(EXPORTS, 'hypothesis/before-after-board.png'));
});
await withPage(path.join(PREVIEW, 'uikit.html'), { width: 1600, height: 1200, dpr: 1.5 }, async page => {
  await shot(page, '#frame-uikit-controls', path.join(EXPORTS, 'uikit/01-controls.png'));
  await shot(page, '#frame-uikit-data', path.join(EXPORTS, 'uikit/02-data-and-charts.png'));
  await shot(page, '#frame-uikit-navigation', path.join(EXPORTS, 'uikit/03-navigation-and-overlays.png'));
  await shot(page, '#frame-uikit-feedback', path.join(EXPORTS, 'uikit/04-states-and-feedback.png'));
});

// Контактные листы из экспортированных PNG.
const contactCss = `
@font-face{font-family:Inter;src:url('fonts/InterVariable.woff2') format('woff2');font-weight:100 900;font-display:block}
*{box-sizing:border-box}html,body{margin:0;background:#E9EDF5;font-family:Inter,Arial,sans-serif;color:#111C33}
.sheet{padding:48px 56px 56px;width:max-content}
.head{display:flex;justify-content:space-between;align-items:flex-end;width:100%;margin-bottom:28px}
.eyebrow{font-size:12px;font-weight:700;letter-spacing:1.15px;color:#2456E6;margin-bottom:8px}
h1{font-size:38px;line-height:44px;letter-spacing:-0.8px;margin:0 0 6px;font-weight:700}
.sub{font-size:14px;line-height:20px;color:#4D5B76}
.row{display:flex;align-items:flex-start}
.item{flex:none}.cap{font-size:13px;font-weight:600;margin:0 0 10px;color:#263653}
.item img{display:block}
`;
const contactDefs = {
  mobile: { dir: 'mobile', w: 390, h: 844, gap: 28, title: 'Пять экранов · мобильная основа', sub: '390 × 844 · референс: синий градиент, белые карточки, голубой акцент', size: '390 × 844' },
  laptop: { dir: 'laptop', w: 456, h: 285, gap: 24, title: 'Пять экранов · лэптоп', sub: '1440 × 900 · один визуальный язык', size: '1440 × 900' },
  desktop: { dir: 'desktop', w: 600, h: 337.5, gap: 24, title: 'Пять экранов · десктоп', sub: '1920 × 1080 · широкий каркас и поля 96 px', size: '1920 × 1080' }
};
const contactLabels = ['01 · Обзор', '02 · Операции', '03 · Новая операция', '04 · Детали операции', '05 · Аналитика'];
const contactFiles = ['01-overview.png', '02-operations.png', '03-new-operation.png', '04-operation-details.png', '05-analytics.png'];
function contactHtml(kind) {
  const d = contactDefs[kind];
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><style>${contactCss}</style></head><body><div class="sheet">` +
    `<div class="head"><div><div class="eyebrow">САЛЬДО · ДИЗАЙН-КОНЦЕПЦИЯ</div><h1>${d.title}</h1><div class="sub">${d.sub}</div></div><div class="sub">${d.size}</div></div>` +
    `<div class="row" style="gap:${d.gap}px">${contactFiles.map((f, i) => `<div class="item" style="width:${d.w}px"><div class="cap">${contactLabels[i]}</div><img src="../exports/${d.dir}/${f}" style="width:${d.w}px;height:${d.h}px" alt="${contactLabels[i]}"></div>`).join('')}</div></div></body></html>`;
}
for (const kind of Object.keys(contactDefs)) {
  const htmlPath = path.join(PREVIEW, 'contact-' + kind + '.html');
  fs.writeFileSync(htmlPath, contactHtml(kind));
  const d = contactDefs[kind];
  const sheetWidth = Math.ceil(d.w * 5 + d.gap * 4 + 112 + 80);
  await withPage(htmlPath, { width: sheetWidth, height: 1100, dpr: 1 }, async page => {
    const el = page.locator('.sheet');
    await el.screenshot({ path: path.join(EXPORTS, 'contact-' + kind + '.png'), type: 'png' });
    console.log('design/exports/contact-' + kind + '.png');
  });
}
await browser.close();
console.log('Готово: PNG-экспорты в design/exports/');
