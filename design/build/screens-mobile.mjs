// Мобильные экраны «Сальдо»: 5 основных, вариант «до» и состояния.
import { C } from './tokens.mjs';
import { DATA, category, opIcon, money, signedMoney } from './data.mjs';
import { frame, T, rect, oval, line, svg, icon, iconBadge, avatar, logo, heroBackgroundSvg, donutSvg, lineChartSvg, stackedBar } from './primitives.mjs';

export function statusBar(f) {
  T(f, 24, 10, 44, '9:41', { size: 12, weight: 600, lh: 15, color: C.ink });
  rect(f, 320, 19, 3, 5, { fill: C.ink, radius: 1 });
  rect(f, 325, 17, 3, 7, { fill: C.ink, radius: 1 });
  rect(f, 330, 14, 3, 10, { fill: C.ink, radius: 1 });
  rect(f, 335, 12, 3, 12, { fill: C.ink, radius: 1 });
  rect(f, 344, 12, 24, 12, { border: C.ink, borderWidth: 1.3, radius: 4 });
  rect(f, 346.5, 14.5, 17, 7, { fill: C.ink, radius: 1.5 });
  rect(f, 369.5, 16, 2, 4, { fill: C.ink, radius: 1 });
}

export function wordmark(f, x = 20, y = 36, size = 25) {
  T(f, x, y, 160, 'сальдо', { size, weight: 700, lh: Math.round(size * 1.2), ls: -0.03 * size, color: C.ink, name: 'Словесный знак «сальдо»' });
}

export function brandRow(f) {
  statusBar(f);
  avatar(f, 336, 34, 36, DATA.initials, { size: 13 });
}

export function bottomNav(f, active = 0, labels = ['Обзор', 'Операции', '', 'Аналитика']) {
  const nav = frame('Нижняя навигация', 16, 764, 358, 64, { fill: C.surface, radius: 24, border: C.border, shadow: 'nav' });
  f.children.push(nav);
  const col = 358 / 4;
  const items = [
    { icon: 'home', label: labels[0] },
    { icon: 'list', label: labels[1] },
    null,
    { icon: 'chart', label: labels[3] }
  ];
  items.forEach((item, i) => {
    if (!item) {
      const b = frame('Добавить операцию', i * col + (col - 44) / 2, 10, 44, 44, { fill: C.accent, radius: 22, shadow: 'accent' });
      icon(b, 12, 12, 20, 'plus', C.surface, 2.1);
      nav.children.push(b);
      return;
    }
    const on = i === active;
    if (item.label) {
      icon(nav, i * col + (col - 22) / 2, 10, 22, item.icon, on ? C.accent : C['ink-3'], 1.8);
      T(nav, i * col, 35, col, item.label, { size: 10.5, weight: on ? 600 : 500, lh: 13, color: on ? C.accent : C['ink-3'], align: 'center' });
    }
  });
  return nav;
}

export function roundBack(f, y = 38) {
  const b = frame('Назад', 20, y, 36, 36, { fill: C.surface, radius: 18, border: C.border });
  icon(b, 8, 8, 20, 'arrow-left', C.ink, 2);
  f.children.push(b); return b;
}

export function chip(f, x, y, w, h, label, active = false, size = 12.5) {
  const ch = frame('Фильтр: ' + label, x, y, w, h, { fill: active ? C.accent : C.surface, radius: 12, border: active ? null : C.border, borderWidth: 1 });
  T(ch, 0, Math.round(h / 2 - size * 0.67), w, label, { size, weight: active ? 600 : 500, lh: Math.round(size * 1.3), color: active ? C.surface : C['ink-2'], align: 'center' });
  f.children.push(ch); return ch;
}

export function searchField(f, x, y, w, h, placeholder = 'Поиск по операциям') {
  const s = frame('Поиск', x, y, w, h, { fill: C.surface, radius: 14, border: C.border });
  icon(s, 14, (h - 18) / 2, 18, 'search', C['ink-2'], 1.9);
  T(s, 41, Math.round(h / 2 - 8), w - 55, placeholder, { size: 12.5, weight: 500, lh: 16, color: C['ink-3'] });
  f.children.push(s); return s;
}

export function operationRow(card, op, args = {}) {
  const { y = 0, h = 54, w = 350, sub = null, pad = 0, divider = false } = args;
  const c = opIcon(op);
  iconBadge(card, 31, y + h / 2, 34, { iconName: c.icon, color: c.ink, bg: c.soft, iconSize: 18 });
  T(card, 56, y + 8, w - 180, op.title, { size: 13.5, weight: 600, lh: 17 });
  const subtitle = sub ?? `${op.day}, ${op.time}`;
  T(card, 56, y + 26, w - 180, subtitle, { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
  T(card, w - 136, y + 17, 122, signedMoney(op.amount), { size: 13.5, weight: 600, lh: 18, align: 'right', color: op.amount > 0 ? C.positive : C.ink });
  if (divider) line(card, 14, y + h - 1, w - 28, '#EDF1F7');
}

export function opsCard(f, x, y, ops, opts = {}) {
  const { sub = null, rowH = 54, pad = 6 } = opts;
  const card = frame('Список операций', x, y, 350, ops.length * rowH + pad * 2, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' });
  f.children.push(card);
  ops.forEach((op, i) => operationRow(card, op, { y: pad + i * rowH, h: rowH, w: 350, sub: sub ? sub(op) : undefined, divider: i < ops.length - 1 }));
  return card;
}

// 01 · Обзор
export function mobileOverview() {
  const f = frame('01 · Обзор - мобильный', 0, 0, 390, 844, { fill: C.bg, clip: true }); f.slug = 'overview-mobile';
  brandRow(f);
  const hx = 20, hy = 82, hw = 350, hh = 250;
  svg(f, hx, hy, hw, hh, heroBackgroundSvg(hw, hh, 30), 'Градиент баланса');
  T(f, hx + 20, hy + 16, 260, 'Доброе утро, Анна', { size: 15, weight: 500, lh: 20, color: C.surface });
  T(f, hx + 20, hy + 38, 160, 'Декабрь 2026', { size: 11, weight: 500, lh: 14, color: C['hero-sub'] });
  T(f, hx + 20, hy + 68, 180, 'Текущий баланс', { size: 11.5, weight: 500, lh: 15, color: C['hero-sub'] });
  T(f, hx + 20, hy + 83, 250, '127 480 ₽', { size: 35, weight: 700, lh: 43, color: C.surface, ls: -1.1 });
  icon(f, hx + 207, hy + 99, 20, 'eye', C['hero-sub'], 1.8);
  rect(f, hx + 116, hy + 136, 1, 31, { fill: '#FFFFFF', opacity: 0.22 });
  T(f, hx + 20, hy + 134, 90, 'Доходы', { size: 10.5, weight: 500, lh: 13, color: C['hero-sub'] });
  T(f, hx + 20, hy + 148, 90, '96 200 ₽', { size: 13, weight: 600, lh: 17, color: C.surface });
  T(f, hx + 132, hy + 134, 90, 'Расходы', { size: 10.5, weight: 500, lh: 13, color: C['hero-sub'] });
  T(f, hx + 132, hy + 148, 110, '54 720 ₽', { size: 13, weight: 600, lh: 17, color: C.surface });
  const quick = [
    { icon: 'plus', label: 'Расход' },
    { icon: 'arrow-down-left', label: 'Доход' },
    { icon: 'chart', label: 'Аналитика' },
    { icon: 'list', label: 'Операции' }
  ];
  quick.forEach((q, i) => {
    const offset = 18 + i * 78.5;
    oval(f, hx + offset + 17.25, hy + 176, 44, 44, { fill: '#FFFFFF', opacity: 0.16 });
    icon(f, hx + offset + 29.25, hy + 188, 20, q.icon, C.surface, 1.9);
    T(f, hx + offset, hy + 224, 78.5, q.label, { size: 10.5, weight: 500, lh: 13, color: C.surface, align: 'center' });
  });
  T(f, 20, 346, 190, 'Последние операции', { size: 16, weight: 600, lh: 22 });
  T(f, 262, 349, 86, 'Все операции', { size: 11.5, weight: 500, lh: 15, color: C.accent, align: 'right' });
  icon(f, 351, 348, 15, 'chevron-right', C.accent, 2);
  opsCard(f, 20, 372, DATA.operations.slice(0, 4), { sub: op => `${op.day}, ${op.time}` });
  const mini = frame('Траты за декабрь', 20, 610, 350, 118, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' });
  f.children.push(mini);
  T(mini, 16, 12, 180, 'Траты за декабрь', { size: 14.5, weight: 600, lh: 19 });
  T(mini, 218, 12, 116, '54 720 ₽', { size: 14.5, weight: 700, lh: 19, align: 'right' });
  stackedBar(mini, 16, 42, 318, 8, DATA.categories.map(c => ({ value: c.value ?? c.amount, color: c.color, name: c.label })));
  const miniLegend = [[16, 'Жильё', '34%', C['chart-1']], [126, 'Продукты', '26%', C['chart-2']], [240, 'Транспорт', '14%', C['chart-3']]];
  miniLegend.forEach(([x, label, pct, color]) => {
    oval(mini, x, 67, 6, 6, { fill: color });
    T(mini, x + 12, 61, 100, `${label} ${pct}`, { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
  });
  T(mini, 16, 89, 160, 'Все категории', { size: 11.5, weight: 500, lh: 15, color: C.accent });
  icon(mini, 99, 88, 16, 'chevron-right', C.accent, 2);
  bottomNav(f, 0);
  return f;
}

// 02 · Операции
export function mobileOperations() {
  const f = frame('02 · Операции - мобильный', 0, 0, 390, 844, { fill: C.bg, clip: true }); f.slug = 'operations-mobile';
  brandRow(f);
  T(f, 20, 70, 260, 'Операции', { size: 26, weight: 600, lh: 32 });
  searchField(f, 20, 108, 350, 42);
  chip(f, 20, 160, 60, 36, 'Все', true);
  chip(f, 88, 160, 94, 36, 'Расходы');
  chip(f, 190, 160, 88, 36, 'Доходы');
  const filterBtn = frame('Фильтры', 328, 160, 42, 36, { fill: C.surface, radius: 12, border: C.border });
  icon(filterBtn, 11, 8, 20, 'filter', C['ink-2'], 1.8); f.children.push(filterBtn);
  T(f, 20, 212, 260, 'Сегодня, 26 декабря', { size: 13, weight: 600, lh: 17 });
  opsCard(f, 20, 236, DATA.operations.slice(0, 3), { sub: op => op.note });
  T(f, 20, 428, 260, 'Вчера, 25 декабря', { size: 13, weight: 600, lh: 17 });
  opsCard(f, 20, 452, DATA.operations.slice(3, 6), { sub: op => op.note });
  T(f, 95, 640, 200, 'Показать ещё 26 операций', { size: 12.5, weight: 500, lh: 16, color: C.accent, align: 'center' });
  bottomNav(f, 1);
  return f;
}

// 03 · Форма новой операции
export function mobileForm(state = 'default') {
  const f = frame(state === 'error' ? 'Состояние · Ошибка формы' : '03 · Новая операция - мобильный', 0, 0, 390, 844, { fill: C.bg, clip: true });
  f.slug = state === 'error' ? 'form-error-mobile' : 'form-mobile';
  statusBar(f);
  roundBack(f, 40);
  T(f, 310, 49, 60, 'Отмена', { size: 12.5, weight: 500, lh: 16, color: C.accent, align: 'right' });
  T(f, 20, 91, 320, 'Новая операция', { size: 26, weight: 600, lh: 32 });
  const toggle = frame('Тип операции', 20, 138, 350, 42, { fill: '#E8EDF5', radius: 14 }); f.children.push(toggle);
  const active = frame('Расход - выбрано', 4, 4, 167, 34, { fill: C.surface, radius: 11, shadow: 'small' }); toggle.children.push(active);
  T(active, 0, 8, 167, 'Расход', { size: 12.5, weight: 600, lh: 16, color: C.accent, align: 'center' });
  T(toggle, 175, 12, 167, 'Доход', { size: 12.5, weight: 500, lh: 16, color: C['ink-2'], align: 'center' });
  const err = state === 'error';
  const amount = frame('Сумма', 20, 192, 350, 94, { fill: C.surface, radius: 20, border: err ? C.danger : C.accent, borderWidth: err ? 1.5 : 1.5 }); f.children.push(amount);
  T(amount, 16, 12, 200, 'Сумма', { size: 11.5, weight: 500, lh: 15, color: err ? C.danger : C.accent });
  T(amount, 16, 29, 300, err ? '0 ₽' : '2 460 ₽', { size: 36, weight: 700, lh: 44, ls: -0.8, color: err ? C['ink-3'] : C.ink });
  if (err) {
    icon(f, 20, 294, 16, 'alert', C.danger, 2);
    T(f, 42, 293, 300, 'Укажите сумму больше нуля', { size: 12, weight: 500, lh: 16, color: C.danger });
  }
  T(f, 20, err ? 318 : 300, 260, 'Категория', { size: 13, weight: 600, lh: 17 });
  const gy = err ? 342 : 324;
  DATA.categories.forEach((c, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const sel = c.id === 'food';
    const cell = frame('Категория: ' + c.label + (sel ? ' - выбрано' : ''), 20 + col * 179, gy + row * 58, 171, 50, { fill: sel ? C['accent-soft'] : C.surface, radius: 14, border: sel ? C.accent : C.border, borderWidth: sel ? 1.5 : 1 });
    f.children.push(cell);
    iconBadge(cell, 24, 25, 28, { iconName: c.icon, color: c.ink, bg: c.soft, iconSize: 16 });
    T(cell, 46, 16, 117, c.label, { size: 12.5, weight: sel ? 600 : 500, lh: 16, color: sel ? C.accent : C.ink });
  });
  const dy = gy + 166 + 18;
  T(f, 20, dy, 250, 'Дата и время', { size: 13, weight: 600, lh: 17 });
  const date = frame('Дата и время', 20, dy + 24, 350, 46, { fill: C.surface, radius: 14, border: C.border }); f.children.push(date);
  icon(date, 13, 13, 19, 'calendar', C['ink-2'], 1.9);
  T(date, 40, 14, 190, '26 декабря 2026', { size: 12.5, weight: 500, lh: 16 });
  rect(date, 243, 12, 1, 22, { fill: C.border });
  icon(date, 257, 13, 19, 'clock', C['ink-2'], 1.9);
  T(date, 282, 14, 60, '12:40', { size: 12.5, weight: 500, lh: 16 });
  const cy = dy + 86;
  T(f, 20, cy, 220, 'Комментарий', { size: 13, weight: 600, lh: 17 });
  T(f, 274, cy + 1, 96, 'необязательно', { size: 11, weight: 500, lh: 14, color: C['ink-3'], align: 'right' });
  const comment = frame('Комментарий', 20, cy + 24, 350, 74, { fill: C.surface, radius: 16, border: C.border }); f.children.push(comment);
  T(comment, 14, 14, 300, 'Продукты на неделю', { size: 12.5, weight: 500, lh: 16 });
  T(comment, 264, 51, 72, '18 / 80', { size: 10.5, weight: 500, lh: 13, color: C['ink-3'], align: 'right' });
  const btn = frame('Сохранить операцию', 20, 748, 350, 52, { fill: C.accent, radius: 16, shadow: 'accent' }); f.children.push(btn);
  T(btn, 0, 16, 350, 'Сохранить операцию', { size: 14, weight: 600, lh: 19, color: C.surface, align: 'center' });
  return f;
}

// 04 · Детали операции
export function mobileDetail() {
  const f = frame('04 · Детали операции - мобильный', 0, 0, 390, 844, { fill: C.bg, clip: true }); f.slug = 'detail-mobile';
  statusBar(f); roundBack(f, 38);
  T(f, 20, 88, 300, 'Детали операции', { size: 24, weight: 600, lh: 30 });
  iconBadge(f, 195, 154, 64, { iconName: 'basket', color: C['cyan-ink'], bg: C['cyan-soft'], iconSize: 29 });
  T(f, 80, 194, 230, 'Продукты', { size: 20, weight: 600, lh: 26, align: 'center' });
  T(f, 60, 223, 270, '−2 460 ₽', { size: 36, weight: 700, lh: 44, ls: -0.8, align: 'center' });
  T(f, 60, 268, 270, '26 декабря 2026, 12:40', { size: 12.5, weight: 500, lh: 16, color: C['ink-2'], align: 'center' });
  const rc = frame('Чек операции', 20, 300, 350, 288, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(rc);
  const rows = [
    ['Статус', 'Проведена'],
    ['Счёт', 'Основной счёт'],
    ['Категория', 'Продукты'],
    ['Дата и время', '26 декабря 2026, 12:40'],
    ['Комментарий', 'Продукты на неделю'],
    ['Комиссия', '0 ₽']
  ];
  rows.forEach(([label, value], i) => {
    const ry = 12 + i * 44;
    T(rc, 16, ry + 13, 100, label, { size: 12, weight: 500, lh: 16, color: C['ink-2'] });
    if (i === 0) {
      icon(rc, 244, ry + 13, 16, 'check', C.positive, 2.3);
      T(rc, 262, ry + 13, 72, value, { size: 12.5, weight: 600, lh: 16, color: C.positive, align: 'right' });
    } else {
      T(rc, 106, ry + 13, 228, value, { size: 12.5, weight: 500, lh: 16, align: 'right' });
    }
    if (i < rows.length - 1) line(rc, 16, ry + 43, 318, '#EDF1F7');
  });
  const edit = frame('Изменить операцию', 20, 604, 350, 50, { fill: C.accent, radius: 16, shadow: 'accent' }); f.children.push(edit);
  icon(edit, 116, 16, 18, 'edit', C.surface, 1.9);
  T(edit, 140, 15, 120, 'Изменить', { size: 14, weight: 600, lh: 19, color: C.surface });
  const del = frame('Удалить операцию', 20, 664, 350, 46, { fill: C.surface, radius: 16, border: C['danger-border'] }); f.children.push(del);
  icon(del, 112, 14, 18, 'trash', C.danger, 1.9);
  T(del, 136, 14, 130, 'Удалить операцию', { size: 13, weight: 600, lh: 17, color: C.danger });
  T(f, 50, 728, 290, 'Изменения сохранятся в этом браузере', { size: 11, weight: 500, lh: 14, color: C['ink-3'], align: 'center' });
  return f;
}

// 05 · Аналитика
export function mobileAnalytics() {
  const f = frame('05 · Аналитика - мобильный', 0, 0, 390, 844, { fill: C.bg, clip: true }); f.slug = 'analytics-mobile';
  brandRow(f);
  T(f, 20, 70, 200, 'Аналитика', { size: 26, weight: 600, lh: 32 });
  const period = frame('Период: Декабрь 2026', 230, 66, 140, 36, { fill: C.surface, radius: 12, border: C.border }); f.children.push(period);
  T(period, 12, 10, 96, 'Декабрь 2026', { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
  icon(period, 112, 10, 17, 'chevron-down', C['ink-2'], 2);

  const dc = frame('Структура расходов', 20, 112, 350, 356, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(dc);
  T(dc, 16, 16, 230, 'Структура расходов', { size: 15, weight: 600, lh: 20 });
  svg(dc, 98, 48, 154, 154, donutSvg(DATA.categories, 154, 1.6, 0.235), 'Круговая диаграмма расходов');
  T(dc, 110, 110, 130, '54 720 ₽', { size: 18.5, weight: 700, lh: 24, align: 'center', ls: -0.5 });
  T(dc, 110, 136, 130, 'расходы', { size: 10.5, weight: 500, lh: 14, color: C['ink-2'], align: 'center' });
  DATA.categories.forEach((c, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const lx = col === 0 ? 16 : 180, ly = 224 + row * 32;
    oval(dc, lx, ly + 6, 6, 6, { fill: c.color });
    T(dc, lx + 12, ly, 100, `${c.label} · ${c.pct}%`, { size: 10.8, weight: 500, lh: 14 });
    T(dc, lx + 96, ly, 59, `${c.amount.toLocaleString('ru-RU').replace(/\u00A0/g, ' ')} ₽`, { size: 10.8, weight: 600, lh: 14, align: 'right' });
  });

  const lc = frame('Динамика доходов и расходов', 20, 482, 350, 236, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(lc);
  T(lc, 16, 14, 180, 'Доходы и расходы', { size: 15, weight: 600, lh: 20 });
  T(lc, 16, 34, 180, 'за 6 месяцев, тыс. ₽', { size: 10.5, weight: 500, lh: 14, color: C['ink-3'] });
  oval(lc, 206, 20, 6, 6, { fill: C.accent }); T(lc, 216, 15, 52, 'Доходы', { size: 10.5, weight: 500, lh: 14, color: C['ink-2'] });
  oval(lc, 271, 20, 6, 6, { fill: C.cyan }); T(lc, 281, 15, 54, 'Расходы', { size: 10.5, weight: 500, lh: 14, color: C['ink-2'] });
  svg(lc, 12, 62, 326, 154, lineChartSvg({ w: 326, h: 154, labels: DATA.months, income: DATA.incomeSeries, expense: DATA.expenseSeries, yMax: 120, ticks: [0, 30, 60, 90, 120], labelSize: 9.2 }), 'Линейный график доходов и расходов');
  bottomNav(f, 3);
  return f;
}
