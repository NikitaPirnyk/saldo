// UI-кит «Сальдо»: данные, карточки, графики, бейджи.
import { C } from './tokens.mjs';
import { markComponents } from './uikit-components.mjs';
import { DATA, category, money } from './data.mjs';
import { frame, T, rect, oval, line, svg, icon, iconBadge, avatar, donutSvg, lineChartSvg, stackedBar } from './primitives.mjs';
import { opsCard, operationRow } from './screens-mobile.mjs';

function head(f, title, subtitle) {
  T(f, 64, 48, 700, 'САЛЬДО · UI-КИТ', { size: 12, weight: 600, lh: 16, ls: 1.15, color: C.accent });
  T(f, 64, 72, 1000, title, { size: 40, weight: 700, lh: 48, ls: -0.7 });
  T(f, 64, 126, 1150, subtitle, { size: 15, weight: 500, lh: 21, color: C['ink-2'] });
}

function badge(p, x, y, w, label, o) {
  const b = frame('Бейдж: ' + label, x, y, w, 30, { fill: o.bg, radius: 10 }); p.children.push(b);
  icon(b, 10, 7, 16, o.icon, o.color, 2);
  T(b, 32, 7, w - 38, label, { size: 11.5, weight: 600, lh: 15, color: o.color });
  return b;
}

export function uiKitData() {
  const f = frame('UI-кит · Данные и карточки', 0, 0, 1440, 1220, { fill: C.bg, clip: true }); f.slug = 'uikit-data';
  head(f, 'Данные и карточки', 'Строки операций, статусы, метрики и графики.');

  T(f, 64, 170, 400, 'Строки операций', { size: 20, weight: 600, lh: 26 });
  T(f, 64, 198, 600, 'Одна логика для широкого списка и мобильной карточки.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  T(f, 852, 198, 300, 'Мобильная карточка', { size: 11.5, weight: 600, lh: 15, color: C['ink-3'] });
  const wideRows = frame('Список операций: широкая строка', 64, 236, 704, 132, { fill: C.surface, radius: 20, border: C.border }); f.children.push(wideRows);
  operationRow(wideRows, DATA.operations[0], { y: 4, h: 60, w: 704, sub: DATA.operations[0].note, divider: true });
  operationRow(wideRows, DATA.operations[1], { y: 64, h: 60, w: 704, sub: DATA.operations[1].note, divider: false });
  opsCard(f, 852, 236, DATA.operations.slice(0, 2), { sub: op => op.note });

  T(f, 64, 398, 500, 'Статусы, аватары и метки', { size: 20, weight: 600, lh: 26 });
  badge(f, 64, 474, 140, 'Проведена', { icon: 'check', color: C.positive, bg: C['positive-soft'] });
  badge(f, 216, 474, 106, 'Ошибка', { icon: 'alert', color: C.danger, bg: C['danger-soft'] });
  badge(f, 334, 474, 122, 'Черновик', { icon: 'clock', color: C.warning, bg: C['warning-soft'] });
  badge(f, 468, 474, 108, 'Доход', { icon: 'arrow-down-left', color: C.positive, bg: C['positive-soft'] });
  avatar(f, 664, 468, 36, 'А', { size: 13 });
  avatar(f, 716, 462, 48, 'АК', { size: 16 });
  avatar(f, 780, 456, 60, 'АК', { size: 19 });
  T(f, 664, 515, 180, 'Аватары: 36 / 48 / 60', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });
  oval(f, 980, 487, 8, 8, { fill: C['chart-2'] });
  T(f, 996, 477, 170, 'Продукты · 26%', { size: 12.5, weight: 500, lh: 17 });
  T(f, 1160, 477, 150, '14 260 ₽', { size: 12.5, weight: 600, lh: 17, align: 'right' });
  oval(f, 980, 522, 8, 8, { fill: C['chart-1'] });
  T(f, 996, 512, 170, 'Жильё · 34%', { size: 12.5, weight: 500, lh: 17 });
  T(f, 1160, 512, 150, '18 500 ₽', { size: 12.5, weight: 600, lh: 17, align: 'right' });
  T(f, 980, 551, 300, 'Метка категории: цвет и сумма', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });

  T(f, 64, 576, 500, 'Метрики и прогресс', { size: 20, weight: 600, lh: 26 });
  const stats = [ ['Доходы', '96 200 ₽'], ['Расходы', '54 720 ₽'], ['Остаток', '41 480 ₽'] ];
  stats.forEach(([label, value], i) => {
    const x = 64 + i * 238;
    const card = frame('Метрика: ' + label, x, 638, 222, 126, { fill: C.surface, radius: 20, border: C.border }); f.children.push(card);
    T(card, 20, 18, 180, label, { size: 12, weight: 500, lh: 16, color: C['ink-2'] });
    T(card, 20, 42, 190, value, { size: 28, weight: 700, lh: 35, ls: -0.5 });
  });
  const progress = frame('Прогресс: потрачено 57%', 792, 638, 584, 126, { fill: C.surface, radius: 20, border: C.border }); f.children.push(progress);
  T(progress, 24, 18, 300, 'Потрачено 57% от дохода', { size: 13, weight: 600, lh: 18 });
  T(progress, 344, 18, 216, '54 720 из 96 200 ₽', { size: 11.5, weight: 500, lh: 15, color: C['ink-2'], align: 'right' });
  stackedBar(progress, 24, 52, 536, 10, [{ value: DATA.expense, color: C.accent }, { value: DATA.left, color: C.cyan }]);
  oval(progress, 24, 78, 6, 6, { fill: C.accent });
  T(progress, 36, 72, 150, 'Потрачено 57%', { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
  oval(progress, 216, 78, 6, 6, { fill: C.cyan });
  T(progress, 228, 72, 150, 'Сохранено 43%', { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });

  T(f, 64, 798, 500, 'Графики', { size: 20, weight: 600, lh: 26 });
  T(f, 64, 826, 700, 'Донат и линейный график из токенов. Подписи и легенды обязательны.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  const don = frame('График: структура расходов', 64, 884, 420, 300, { fill: C.surface, radius: 20, border: C.border, shadow: 'card' }); f.children.push(don);
  T(don, 20, 16, 300, 'Структура расходов', { size: 16, weight: 600, lh: 21 });
  svg(don, 24, 58, 170, 170, donutSvg(DATA.categories, 170, 1.6, 0.235), 'Донат');
  T(don, 24, 124, 170, '54 720 ₽', { size: 17, weight: 700, lh: 22, ls: -0.4, align: 'center' });
  T(don, 24, 149, 170, 'расходы', { size: 10.5, weight: 500, lh: 14, color: C['ink-2'], align: 'center' });
  DATA.categories.forEach((c, i) => {
    const y = 60 + i * 26;
    oval(don, 212, y + 6, 6, 6, { fill: c.color });
    T(don, 224, y, 100, c.label, { size: 10.5, weight: 500, lh: 14 });
    T(don, 324, y, 72, money(c.amount), { size: 10.5, weight: 600, lh: 14, align: 'right' });
  });
  T(don, 24, 254, 200, 'Все категории', { size: 11.5, weight: 500, lh: 15, color: C.accent });
  const lineCard = frame('График: динамика', 508, 884, 868, 300, { fill: C.surface, radius: 20, border: C.border, shadow: 'card' }); f.children.push(lineCard);
  T(lineCard, 20, 16, 300, 'Динамика за 6 месяцев', { size: 16, weight: 600, lh: 21 });
  T(lineCard, 20, 40, 400, 'Доходы и расходы, тыс. ₽', { size: 10.5, weight: 500, lh: 14, color: C['ink-3'] });
  oval(lineCard, 620, 26, 7, 7, { fill: C.accent });
  T(lineCard, 633, 20, 70, 'Доходы', { size: 10.5, weight: 500, lh: 14, color: C['ink-2'] });
  oval(lineCard, 710, 26, 7, 7, { fill: C.cyan });
  T(lineCard, 723, 20, 70, 'Расходы', { size: 10.5, weight: 500, lh: 14, color: C['ink-2'] });
  svg(lineCard, 20, 62, 828, 200, lineChartSvg({ w: 828, h: 200, labels: DATA.months, income: DATA.incomeSeries, expense: DATA.expenseSeries, yMax: 120, ticks: [0, 30, 60, 90, 120], labelSize: 10.5 }), 'Линейный график');
  T(f, 64, 1196, 1100, 'Компоненты собраны из тех же токенов, что и все экраны.', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });
  return markComponents(f);
}
