// HTML-превью для просмотра и скриншотов. Макеты не зависят от React-приложения.
import fs from 'node:fs';
import path from 'node:path';
import { C } from './tokens.mjs';
import { renderRootFrame, documentHtml } from './render-html.mjs';
import { mobileOverview, mobileOperations, mobileForm, mobileDetail, mobileAnalytics } from './screens-mobile.mjs';
import { mobileBefore, mobileLoading, mobileEmpty, mobileError } from './screens-extra.mjs';
import { desktopOverview, desktopOperations, desktopForm, desktopDetail, desktopAnalytics } from './screens-desktop.mjs';
import { wideOverview, wideOperations, wideForm, wideDetail, wideAnalytics } from './screens-desktop-wide.mjs';
import { conceptOverview, conceptAnalogs, conceptScenario } from './boards-concept.mjs';
import { hypothesisBoard } from './boards-hypothesis.mjs';
import { systemFoundations, systemComponents } from './boards-system.mjs';
import { uiKitControls } from './boards-uikit.mjs';
import { uiKitData } from './boards-uikit-data.mjs';
import { uiKitNavigation } from './boards-uikit-navigation.mjs';
import { uiKitFeedback } from './boards-uikit-feedback.mjs';

const ROOT = path.resolve(new URL('../..', import.meta.url).pathname);
const PREVIEW = path.join(ROOT, 'design/preview');
fs.mkdirSync(PREVIEW, { recursive: true });

const css = `
@font-face { font-family: Inter; src: url('fonts/InterVariable.woff2') format('woff2'); font-weight: 100 900; font-style: normal; font-display: block; }
html, body { font-family: Inter, Arial, sans-serif; background: #DCE2EE; }
.gallery { display: flex; flex-wrap: wrap; gap: 56px; padding: 56px; width: max-content; align-items: flex-start; }
.art { display: flex; flex-direction: column; gap: 14px; }
.art-label { display: flex; justify-content: space-between; gap: 16px; color: #263653; font-size: 14px; font-weight: 600; }
.art-label span { font-weight: 400; color: #6B7890; }
.solo { display:flex; gap:48px; flex-wrap:wrap; padding:48px; width:max-content; align-items:flex-start; }
`;

function art(frame, label) {
  return `<div class="art"><div class="art-label">${label}<span>${frame.slug}</span></div>${renderRootFrame(frame)}</div>`;
}
function gallery(items) { return `<main class="gallery">${items.join('')}</main>`; }

const mobileSpecs = [
  ['01 · Обзор', mobileOverview], ['02 · Операции', mobileOperations], ['03 · Новая операция', mobileForm],
  ['04 · Детали операции', mobileDetail], ['05 · Аналитика', mobileAnalytics]
];
const laptopSpecs = [
  ['01 · Обзор - лэптоп', desktopOverview], ['02 · Операции - лэптоп', desktopOperations], ['03 · Новая операция - лэптоп', desktopForm],
  ['04 · Детали операции - лэптоп', desktopDetail], ['05 · Аналитика - лэптоп', desktopAnalytics]
];
const desktopSpecs = [
  ['01 · Обзор - десктоп 1920', wideOverview], ['02 · Операции - десктоп 1920', wideOperations], ['03 · Новая операция - десктоп 1920', wideForm],
  ['04 · Детали операции - десктоп 1920', wideDetail], ['05 · Аналитика - десктоп 1920', wideAnalytics]
];
const mobile = mobileSpecs.map(([label, build]) => { const f = build(); return { label, f }; });
const laptop = laptopSpecs.map(([label, build]) => { const f = build(); return { label, f }; });
const desktop = desktopSpecs.map(([label, build]) => { const f = build(); return { label, f }; });

fs.writeFileSync(path.join(PREVIEW, 'screens.html'), documentHtml('Сальдо - пять экранов', gallery([
  ...mobile.map(x => art(x.f, x.label)), ...laptop.map(x => art(x.f, x.label)), ...desktop.map(x => art(x.f, x.label))
]), css));

const stateSpecs = [
  ['Загрузка', mobileLoading], ['Пусто', mobileEmpty], ['Ошибка загрузки', mobileError], ['Ошибка формы', () => mobileForm('error')]
];
const states = stateSpecs.map(([label, build]) => { const f = build(); return { label, f }; });
fs.writeFileSync(path.join(PREVIEW, 'states.html'), documentHtml('Сальдо - состояния', gallery(states.map(x => art(x.f, x.label))), css));

const concept = [conceptOverview(), conceptAnalogs(), conceptScenario()];
fs.writeFileSync(path.join(PREVIEW, 'concept.html'), documentHtml('Сальдо - концепция', gallery(concept.map(f => renderRootFrame(f))), css));
fs.writeFileSync(path.join(PREVIEW, 'hypothesis.html'), documentHtml('Сальдо - гипотеза', `<main class="solo">${renderRootFrame(hypothesisBoard())}</main>`, css));
const system = [systemFoundations(), systemComponents()];
fs.writeFileSync(path.join(PREVIEW, 'system.html'), documentHtml('Сальдо - система', gallery(system.map(f => renderRootFrame(f))), css));
const uikit = [uiKitControls(), uiKitData(), uiKitNavigation(), uiKitFeedback()];
fs.writeFileSync(path.join(PREVIEW, 'uikit.html'), documentHtml('Сальдо - UI-кит', gallery(uikit.map(f => renderRootFrame(f))), css));
fs.writeFileSync(path.join(PREVIEW, 'before.html'), documentHtml('Сальдо - до', `<main class="solo">${renderRootFrame(mobileBefore())}</main>`, css));

console.log('HTML-превью: design/preview/{screens,states,concept,hypothesis,system,before}.html');
