// Десктопные адаптации пяти экранов «Сальдо».
import { C } from './tokens.mjs';
import { DATA, category, opIcon, money, signedMoney } from './data.mjs';
import { frame, T, rect, oval, line, svg, icon, iconBadge, avatar, logo, heroBackgroundSvg, donutSvg, lineChartSvg, stackedBar } from './primitives.mjs';
import { chip, searchField } from './screens-mobile.mjs';

function sidebar(f, active) {
  const sb = frame('Боковая панель', 24, 24, 224, 852, { fill: C.surface, radius: 28, border: C.border, shadow: 'card' });
  f.children.push(sb);
  logo(sb, 24, 24, 34);
  const nav = [
    { id: 'overview', label: 'Обзор', icon: 'home' },
    { id: 'operations', label: 'Операции', icon: 'list' },
    { id: 'analytics', label: 'Аналитика', icon: 'chart' }
  ];
  nav.forEach((item, i) => {
    const y = 96 + i * 48;
    const on = item.id === active;
    if (on) {
      const bg = frame('Активный раздел', 16, y, 192, 44, { fill: C['accent-soft'], radius: 14 }); sb.children.push(bg);
    }
    icon(sb, 26, y + 11, 22, item.icon, on ? C.accent : C['ink-2'], 1.8);
    T(sb, 58, y + 13, 140, item.label, { size: 14, weight: on ? 600 : 500, lh: 18, color: on ? C.accent : C['ink-2'] });
  });
  line(sb, 20, 250, 184, C.border);
  const add = frame('Добавить операцию', 20, 270, 184, 44, { fill: C.accent, radius: 14, shadow: 'accent' }); sb.children.push(add);
  icon(add, 18, 12, 20, 'plus', C.surface, 2.1);
  T(add, 46, 13, 130, 'Добавить операцию', { size: 12.5, weight: 600, lh: 17, color: C.surface });
  const prof = frame('Профиль', 16, 764, 192, 68, { fill: '#F7F9FE', radius: 20 }); sb.children.push(prof);
  avatar(prof, 12, 16, 36, DATA.initials, { size: 13 });
  T(prof, 58, 15, 120, 'Анна', { size: 13.5, weight: 600, lh: 17 });
  T(prof, 58, 34, 120, 'Личный профиль', { size: 10.5, weight: 500, lh: 14, color: C['ink-3'] });
  return sb;
}

function pageFrame(name, slug, active) {
  const f = frame(name, 0, 0, 1440, 900, { fill: C.bg, clip: true }); f.slug = slug;
  sidebar(f, active);
  return f;
}

function periodChip(f, x, y, w = 136, h = 40, size = 12) {
  const p = frame('Период: Декабрь 2026', x, y, w, h, { fill: C.surface, radius: 12, border: C.border });
  f.children.push(p);
  if (w >= 180) icon(p, 14, (h - 18) / 2, 18, 'calendar', C['ink-2'], 1.9);
  const base = w >= 180 ? 38 : 14;
  T(p, base, Math.round(h / 2 - size * 0.67), w - base - 34, 'Декабрь 2026', { size, weight: 500, lh: Math.round(size * 1.3), color: C['ink-2'] });
  icon(p, w - 28, Math.round(h / 2 - 8), 16, 'chevron-down', C['ink-2'], 2);
  return p;
}

function iconButton(p, x, y, iconName, o = {}) {
  const b = frame(o.name || 'Кнопка-иконка', x, y, o.w || 40, o.h || 40, { fill: C.surface, radius: 12, border: C.border });
  p.children.push(b);
  icon(b, (b.w - (o.iconSize || 20)) / 2, (b.h - (o.iconSize || 20)) / 2, o.iconSize || 20, iconName, o.color || C['ink-2'], 1.8);
  return b;
}

// 01 · Обзор - 1440×900
export function desktopOverview() {
  const f = pageFrame('01 · Обзор - лэптоп 1440×900', 'overview-laptop', 'overview');
  T(f, 280, 44, 700, 'Доброе утро, Анна', { size: 32, weight: 600, lh: 38 });
  T(f, 280, 91, 700, 'Вот как идут ваши дела в декабре', { size: 14, weight: 500, lh: 20, color: C['ink-2'] });
  periodChip(f, 1264, 48, 136, 40, 12);

  const hero = frame('Баланс', 280, 132, 708, 260, { radius: 30, clip: true }); f.children.push(hero);
  svg(hero, 0, 0, 708, 260, heroBackgroundSvg(708, 260, 30), 'Градиент баланса');
  T(hero, 28, 26, 260, 'Текущий баланс', { size: 13, weight: 500, lh: 17, color: C['hero-sub'] });
  T(hero, 28, 44, 340, '127 480 ₽', { size: 52, weight: 700, lh: 64, ls: -1.7, color: C.surface });
  icon(hero, 288, 66, 24, 'eye', C['hero-sub'], 1.8);
  rect(hero, 164, 140, 1, 42, { fill: '#FFFFFF', opacity: 0.22 });
  T(hero, 28, 138, 120, 'Доходы', { size: 11.5, weight: 500, lh: 15, color: C['hero-sub'] });
  T(hero, 28, 156, 120, '96 200 ₽', { size: 16, weight: 600, lh: 21, color: C.surface });
  T(hero, 184, 138, 120, 'Расходы', { size: 11.5, weight: 500, lh: 15, color: C['hero-sub'] });
  T(hero, 184, 156, 120, '54 720 ₽', { size: 16, weight: 600, lh: 21, color: C.surface });
  const quick = [
    { icon: 'plus', label: 'Расход' }, { icon: 'arrow-down-left', label: 'Доход' },
    { icon: 'chart', label: 'Аналитика' }, { icon: 'list', label: 'Операции' }
  ];
  quick.forEach((q, i) => {
    const col = 420 + i * 68;
    oval(hero, col, 74, 44, 44, { fill: '#FFFFFF', opacity: 0.16 });
    icon(hero, col + 12, 86, 20, q.icon, C.surface, 1.9);
    T(hero, col - 6, 126, 56, q.label, { size: 10.5, weight: 500, lh: 13, color: C.surface, align: 'center' });
  });

  const recent = frame('Последние операции', 280, 412, 708, 448, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(recent);
  T(recent, 24, 20, 300, 'Последние операции', { size: 18, weight: 600, lh: 24 });
  T(recent, 538, 24, 120, 'Все операции', { size: 12.5, weight: 500, lh: 16, color: C.accent, align: 'right' });
  icon(recent, 665, 23, 16, 'chevron-right', C.accent, 2);
  DATA.operations.slice(0, 5).forEach((op, i) => {
    const y = 64 + i * 68;
    const c = opIcon(op);
    iconBadge(recent, 43, y + 33, 38, { iconName: c.icon, color: c.ink, bg: c.soft, iconSize: 19 });
    T(recent, 74, y + 12, 390, op.title, { size: 14, weight: 600, lh: 18 });
    T(recent, 74, y + 33, 420, `${op.note} · ${op.shortDate}`, { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
    T(recent, 520, y + 22, 164, signedMoney(op.amount), { size: 14, weight: 600, lh: 18, align: 'right', color: op.amount > 0 ? C.positive : C.ink });
    if (i < 4) line(recent, 24, y + 67, 660, '#EDF1F7');
  });
  T(recent, 24, 416, 300, 'Показано 5 из 32 операций', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });

  const cats = frame('Траты по категориям', 1008, 132, 392, 330, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(cats);
  T(cats, 24, 20, 250, 'Траты по категориям', { size: 17, weight: 600, lh: 22 });
  svg(cats, 26, 62, 160, 160, donutSvg(DATA.categories, 160, 1.6, 0.235), 'Круговая диаграмма расходов');
  T(cats, 36, 121, 140, '54 720 ₽', { size: 18.5, weight: 700, lh: 24, ls: -0.4, align: 'center' });
  T(cats, 36, 147, 140, 'расходы', { size: 10.5, weight: 500, lh: 14, color: C['ink-2'], align: 'center' });
  DATA.categories.forEach((c, i) => {
    const y = 66 + i * 32;
    oval(cats, 212, y + 6, 6, 6, { fill: c.color });
    T(cats, 224, y, 90, c.label, { size: 11, weight: 500, lh: 14 });
    T(cats, 304, y, 64, `${money(c.amount)}`, { size: 11, weight: 600, lh: 14, align: 'right' });
  });
  T(cats, 24, 296, 200, 'Вся аналитика', { size: 12.5, weight: 500, lh: 16, color: C.accent });
  icon(cats, 121, 295, 16, 'chevron-right', C.accent, 2);

  const summary = frame('Итоги декабря', 1008, 480, 392, 380, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(summary);
  T(summary, 24, 20, 280, 'Итоги декабря', { size: 17, weight: 600, lh: 22 });
  T(summary, 24, 53, 300, '41 480 ₽', { size: 36, weight: 700, lh: 45, ls: -1 });
  T(summary, 24, 100, 300, 'осталось от дохода', { size: 12.5, weight: 500, lh: 16, color: C['ink-2'] });
  stackedBar(summary, 24, 132, 344, 10, [{ value: DATA.expense, color: C.accent }, { value: DATA.left, color: C.cyan }]);
  oval(summary, 24, 156, 6, 6, { fill: C.accent }); T(summary, 36, 151, 140, 'Потрачено 57%', { size: 11, weight: 500, lh: 14, color: C['ink-2'] });
  oval(summary, 184, 156, 6, 6, { fill: C.cyan }); T(summary, 196, 151, 150, 'Сохранено 43%', { size: 11, weight: 500, lh: 14, color: C['ink-2'] });
  line(summary, 24, 182, 344, '#EDF1F7');
  T(summary, 24, 196, 160, 'Доходы', { size: 12.5, weight: 500, lh: 16, color: C['ink-2'] });
  T(summary, 240, 194, 128, '96 200 ₽', { size: 14, weight: 600, lh: 19, align: 'right' });
  T(summary, 24, 230, 160, 'Расходы', { size: 12.5, weight: 500, lh: 16, color: C['ink-2'] });
  T(summary, 240, 228, 128, '54 720 ₽', { size: 14, weight: 600, lh: 19, align: 'right' });
  const diff = frame('Расходы ниже ноября', 24, 278, 344, 58, { fill: C['positive-soft'], radius: 16 }); summary.children.push(diff);
  icon(diff, 14, 19, 18, 'arrow-down', C.positive, 2.1);
  T(diff, 42, 9, 280, 'Расходы ниже ноября', { size: 11.5, weight: 500, lh: 15, color: C.positive });
  T(diff, 42, 26, 280, 'на 4 780 ₽ · 8%', { size: 13, weight: 600, lh: 17, color: C.positive });
  return f;
}

// 02 · Операции - 1440×900
export function desktopOperations() {
  const f = pageFrame('02 · Операции - лэптоп 1440×900', 'operations-laptop', 'operations');
  T(f, 280, 44, 700, 'Операции', { size: 32, weight: 600, lh: 38 });
  T(f, 280, 91, 800, 'Все доходы и расходы за декабрь 2026', { size: 14, weight: 500, lh: 20, color: C['ink-2'] });
  periodChip(f, 1264, 48, 136, 40, 12);
  const card = frame('Журнал операций', 280, 132, 1120, 728, { fill: C.surface, radius: 28, border: C.border, shadow: 'card' }); f.children.push(card);
  searchField(card, 24, 22, 348, 42);
  chip(card, 388, 25, 60, 36, 'Все', true);
  chip(card, 456, 25, 94, 36, 'Расходы');
  chip(card, 558, 25, 88, 36, 'Доходы');
  const filters = frame('Фильтры', 662, 24, 108, 40, { fill: C.surface, radius: 12, border: C.border }); card.children.push(filters);
  icon(filters, 12, 10, 20, 'filter', C['ink-2'], 1.8);
  T(filters, 40, 12, 60, 'Фильтры', { size: 12.5, weight: 500, lh: 16, color: C['ink-2'] });
  periodChip(card, 886, 24, 210, 40, 12.5);
  T(card, 24, 92, 160, 'Операция', { size: 11.5, weight: 600, lh: 15, color: C['ink-3'] });
  T(card, 456, 92, 120, 'Категория', { size: 11.5, weight: 600, lh: 15, color: C['ink-3'] });
  T(card, 640, 92, 100, 'Дата', { size: 11.5, weight: 600, lh: 15, color: C['ink-3'] });
  T(card, 912, 92, 184, 'Сумма', { size: 11.5, weight: 600, lh: 15, color: C['ink-3'], align: 'right' });
  line(card, 24, 114, 1072, '#EDF1F7');
  DATA.operations.forEach((op, i) => {
    const y = 120 + i * 63;
    const c = opIcon(op);
    iconBadge(card, 42, y + 31, 36, { iconName: c.icon, color: c.ink, bg: c.soft, iconSize: 18 });
    T(card, 70, y + 12, 330, op.title, { size: 13.5, weight: 600, lh: 17 });
    T(card, 70, y + 31, 330, op.note, { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
    const cat = op.category === 'income' ? { label: 'Доход', color: C.positive } : category(op.category);
    oval(card, 456, y + 26, 6, 6, { fill: cat.color });
    T(card, 470, y + 20, 140, cat.label, { size: 12.5, weight: 500, lh: 16, color: C['ink-2'] });
    T(card, 640, y + 20, 150, op.shortDate, { size: 12.5, weight: 500, lh: 16, color: C['ink-2'] });
    T(card, 912, y + 19, 184, signedMoney(op.amount), { size: 13.5, weight: 600, lh: 18, align: 'right', color: op.amount > 0 ? C.positive : C.ink });
    line(card, 24, y + 62, 1072, '#EDF1F7');
  });
  T(card, 24, 692, 400, 'Показано 9 из 32 операций', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });
  T(card, 930, 691, 166, 'Показать ещё', { size: 12.5, weight: 500, lh: 16, color: C.accent, align: 'right' });
  return f;
}

// 03 · Новая операция - 1440×900
export function desktopForm() {
  const f = pageFrame('03 · Новая операция - лэптоп 1440×900', 'form-laptop', 'operations');
  T(f, 280, 44, 700, 'Новая операция', { size: 32, weight: 600, lh: 38 });
  T(f, 280, 91, 800, 'Заполните сумму, категорию и дату. Остальное - по желанию.', { size: 14, weight: 500, lh: 20, color: C['ink-2'] });
  periodChip(f, 1264, 48, 136, 40, 12);
  const card = frame('Форма операции', 280, 132, 704, 728, { fill: C.surface, radius: 28, border: C.border, shadow: 'card' }); f.children.push(card);
  const toggle = frame('Тип операции', 24, 24, 248, 42, { fill: '#E8EDF5', radius: 14 }); card.children.push(toggle);
  const active = frame('Расход - выбрано', 4, 4, 118, 34, { fill: C.surface, radius: 11, shadow: 'small' }); toggle.children.push(active);
  T(active, 0, 8, 118, 'Расход', { size: 12.5, weight: 600, lh: 16, color: C.accent, align: 'center' });
  T(toggle, 122, 12, 122, 'Доход', { size: 12.5, weight: 500, lh: 16, color: C['ink-2'], align: 'center' });

  const amount = frame('Сумма', 24, 82, 656, 104, { fill: C['accent-soft'], radius: 20, border: C['accent-border'], borderWidth: 1.5 }); card.children.push(amount);
  T(amount, 20, 13, 200, 'Сумма', { size: 11.5, weight: 500, lh: 15, color: C.accent });
  T(amount, 20, 29, 300, '2 460 ₽', { size: 44, weight: 700, lh: 54, ls: -1.1 });

  T(card, 24, 204, 250, 'Категория', { size: 13, weight: 600, lh: 17 });
  DATA.categories.forEach((c, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const sel = c.id === 'food';
    const cell = frame('Категория: ' + c.label + (sel ? ' - выбрано' : ''), 24 + col * 223, 230 + row * 62, 210, 52, { fill: sel ? C['accent-soft'] : C.surface, radius: 14, border: sel ? C.accent : C.border, borderWidth: sel ? 1.5 : 1 });
    card.children.push(cell);
    iconBadge(cell, 24, 26, 30, { iconName: c.icon, color: c.ink, bg: c.soft, iconSize: 17 });
    T(cell, 48, 18, 150, c.label, { size: 12.5, weight: sel ? 600 : 500, lh: 16, color: sel ? C.accent : C.ink });
  });
  T(card, 24, 358, 250, 'Дата и время', { size: 13, weight: 600, lh: 17 });
  const date = frame('Дата', 24, 382, 404, 46, { fill: C.surface, radius: 14, border: C.border }); card.children.push(date);
  icon(date, 14, 13, 19, 'calendar', C['ink-2'], 1.9);
  T(date, 42, 14, 250, '26 декабря 2026', { size: 12.5, weight: 500, lh: 16 });
  const time = frame('Время', 440, 382, 240, 46, { fill: C.surface, radius: 14, border: C.border }); card.children.push(time);
  icon(time, 14, 13, 19, 'clock', C['ink-2'], 1.9);
  T(time, 42, 14, 100, '12:40', { size: 12.5, weight: 500, lh: 16 });
  T(card, 24, 446, 250, 'Комментарий', { size: 13, weight: 600, lh: 17 });
  T(card, 560, 447, 120, 'До 80 символов', { size: 11, weight: 500, lh: 15, color: C['ink-3'], align: 'right' });
  const comment = frame('Комментарий', 24, 470, 656, 88, { fill: C.surface, radius: 16, border: C.border }); card.children.push(comment);
  T(comment, 16, 14, 500, 'Продукты на неделю', { size: 12.5, weight: 500, lh: 17 });
  T(comment, 558, 61, 80, '18 / 80', { size: 10.5, weight: 500, lh: 14, color: C['ink-3'], align: 'right' });
  line(card, 24, 588, 656, '#EDF1F7');
  const cancel = frame('Отмена', 24, 608, 112, 48, { fill: C.surface, radius: 14, border: C.border }); card.children.push(cancel);
  T(cancel, 0, 15, 112, 'Отмена', { size: 13.5, weight: 500, lh: 18, color: C['ink-2'], align: 'center' });
  const save = frame('Сохранить операцию', 428, 608, 252, 48, { fill: C.accent, radius: 14, shadow: 'accent' }); card.children.push(save);
  T(save, 0, 15, 252, 'Сохранить операцию', { size: 13.5, weight: 600, lh: 18, color: C.surface, align: 'center' });
  icon(card, 24, 682, 15, 'lock', C['ink-3'], 1.8);
  T(card, 46, 681, 500, 'Данные сохранятся только в этом браузере', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });

  const prev = frame('Предпросмотр', 1008, 132, 392, 328, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(prev);
  T(prev, 24, 22, 240, 'Предпросмотр', { size: 16, weight: 600, lh: 21 });
  const pv = frame('Карточка операции', 24, 60, 344, 216, { fill: C['accent-soft'], radius: 20 }); prev.children.push(pv);
  iconBadge(pv, 172, 48, 48, { iconName: 'basket', color: C['cyan-ink'], bg: C.surface, iconSize: 23 });
  T(pv, 52, 80, 240, 'Продукты', { size: 18, weight: 600, lh: 24, align: 'center' });
  T(pv, 52, 108, 240, '−2 460 ₽', { size: 30, weight: 700, lh: 37, align: 'center', ls: -0.7 });
  T(pv, 52, 150, 240, '26 декабря, 12:40', { size: 11.5, weight: 500, lh: 15, color: C['ink-2'], align: 'center' });
  T(prev, 24, 286, 344, 'Так операция появится в списке.', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });

  const next = frame('Что дальше', 1008, 478, 392, 272, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(next);
  T(next, 24, 22, 250, 'Что дальше', { size: 16, weight: 600, lh: 21 });
  const steps = ['Операция появится в ленте и аналитике', 'Баланс пересчитается автоматически', 'Данные сохранятся в этом браузере'];
  steps.forEach((s, i) => {
    const y = 64 + i * 48;
    oval(next, 24, y + 1, 24, 24, { fill: C['accent-soft'] });
    T(next, 24, y + 4, 24, String(i + 1), { size: 11.5, weight: 600, lh: 15, color: C.accent, align: 'center' });
    T(next, 60, y + 4, 300, s, { size: 12.5, weight: 500, lh: 16 });
  });
  line(next, 24, 218, 344, '#EDF1F7');
  T(next, 24, 232, 344, 'Сумма, категория и дата обязательны. Комментарий - до 80 символов.', { size: 11.5, weight: 500, lh: 16, color: C['ink-2'], wrap: true, h: 32 });
  return f;
}

// 04 · Детали операции - 1440×900
export function desktopDetail() {
  const f = pageFrame('04 · Детали операции - лэптоп 1440×900', 'detail-laptop', 'operations');
  T(f, 280, 44, 700, 'Детали операции', { size: 32, weight: 600, lh: 38 });
  T(f, 280, 91, 800, 'Чек и параметры операции', { size: 14, weight: 500, lh: 20, color: C['ink-2'] });
  const card = frame('Чек операции', 280, 132, 708, 728, { fill: C.surface, radius: 28, border: C.border, shadow: 'card' }); f.children.push(card);
  iconBadge(card, 354, 64, 64, { iconName: 'basket', color: C['cyan-ink'], bg: C['cyan-soft'], iconSize: 29 });
  T(card, 200, 110, 308, 'Продукты', { size: 22, weight: 600, lh: 28, align: 'center' });
  T(card, 160, 143, 388, '−2 460 ₽', { size: 42, weight: 700, lh: 50, ls: -1, align: 'center' });
  T(card, 150, 200, 408, '26 декабря 2026, 12:40', { size: 12.5, weight: 500, lh: 16, color: C['ink-2'], align: 'center' });
  line(card, 32, 238, 644, '#EDF1F7');
  const rows = [
    ['Статус', 'Проведена'], ['Счёт', 'Основной счёт'], ['Категория', 'Продукты'],
    ['Дата и время', '26 декабря 2026, 12:40'], ['Комментарий', 'Продукты на неделю'], ['Комиссия', '0 ₽']
  ];
  rows.forEach(([label, value], i) => {
    const y = 252 + i * 46;
    T(card, 40, y + 13, 170, label, { size: 12.5, weight: 500, lh: 16, color: C['ink-2'] });
    if (i === 0) {
      icon(card, 540, y + 14, 16, 'check', C.positive, 2.3);
      T(card, 562, y + 13, 106, value, { size: 12.5, weight: 600, lh: 16, color: C.positive, align: 'right' });
    } else {
      T(card, 200, y + 13, 468, value, { size: 12.5, weight: 500, lh: 16, align: 'right' });
    }
    if (i < rows.length - 1) line(card, 40, y + 44, 628, '#EDF1F7');
  });
  line(card, 40, 538, 628, '#EDF1F7');
  const del = frame('Удалить операцию', 40, 560, 190, 48, { fill: C.surface, radius: 14, border: C['danger-border'] }); card.children.push(del);
  icon(del, 32, 15, 18, 'trash', C.danger, 1.9);
  T(del, 56, 15, 120, 'Удалить', { size: 13, weight: 600, lh: 18, color: C.danger });
  const edit = frame('Изменить', 480, 560, 228, 48, { fill: C.accent, radius: 14, shadow: 'accent' }); card.children.push(edit);
  icon(edit, 67, 15, 18, 'edit', C.surface, 1.9);
  T(edit, 91, 15, 100, 'Изменить', { size: 13.5, weight: 600, lh: 18, color: C.surface });
  T(card, 150, 642, 408, 'Изменения сохранятся в этом браузере', { size: 11, weight: 500, lh: 14, color: C['ink-3'], align: 'center' });

  const cat = frame('Категория «Продукты»', 1008, 132, 392, 254, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(cat);
  T(cat, 24, 20, 240, 'Категория', { size: 13, weight: 600, lh: 17 });
  iconBadge(cat, 46, 68, 44, { iconName: 'basket', color: C['cyan-ink'], bg: C['cyan-soft'], iconSize: 22 });
  T(cat, 80, 48, 240, 'Продукты', { size: 18, weight: 600, lh: 23 });
  T(cat, 80, 73, 240, '26% расходов декабря', { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
  line(cat, 24, 112, 344, '#EDF1F7');
  T(cat, 24, 124, 250, '14 260 ₽', { size: 28, weight: 700, lh: 35, ls: -0.6 });
  T(cat, 24, 160, 250, 'за месяц', { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
  rect(cat, 24, 190, 344, 8, { fill: '#EDF1F7', radius: 4 });
  rect(cat, 24, 190, 89, 8, { fill: C.accent, radius: 4 });
  T(cat, 24, 214, 220, 'Смотреть аналитику', { size: 12.5, weight: 500, lh: 16, color: C.accent });
  icon(cat, 146, 213, 16, 'chevron-right', C.accent, 2);

  const note = frame('Что важно знать', 1008, 402, 392, 286, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(note);
  T(note, 24, 20, 280, 'Что важно знать', { size: 16, weight: 600, lh: 21 });
  const facts = ['Изменения пересчитают баланс и аналитику.', 'После удаления операцию нельзя вернуть.', 'Данные хранятся только в этом браузере.'];
  facts.forEach((s, i) => {
    const y = 64 + i * 52;
    oval(note, 24, y + 5, 7, 7, { fill: i === 1 ? C.danger : C.accent });
    T(note, 42, y, 310, s, { size: 12.5, weight: 500, lh: 17, color: C['ink-2'], wrap: true, h: 34 });
  });
  return f;
}

// 05 · Аналитика - 1440×900
export function desktopAnalytics() {
  const f = pageFrame('05 · Аналитика - лэптоп 1440×900', 'analytics-laptop', 'analytics');
  T(f, 280, 44, 700, 'Аналитика', { size: 32, weight: 600, lh: 38 });
  T(f, 280, 91, 800, 'Структура расходов и динамика доходов за декабрь', { size: 14, weight: 500, lh: 20, color: C['ink-2'] });
  periodChip(f, 1264, 48, 136, 40, 12);

  const total = frame('Итоги декабря', 280, 132, 1120, 136, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(total);
  T(total, 24, 18, 240, 'Итоги декабря', { size: 13, weight: 600, lh: 17 });
  const stats = [
    { label: 'Доходы', value: '96 200 ₽', color: C.positive },
    { label: 'Расходы', value: '54 720 ₽', color: C.cyan },
    { label: 'Остаток', value: '41 480 ₽', color: C.accent }
  ];
  stats.forEach((s, i) => {
    const x = 24 + i * 360;
    oval(total, x, 58, 7, 7, { fill: s.color });
    T(total, x + 14, 53, 200, s.label, { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
    T(total, x, 74, 300, s.value, { size: 28, weight: 700, lh: 35, ls: -0.6 });
    if (i > 0) rect(total, x - 28, 45, 1, 68, { fill: '#EDF1F7' });
  });
  T(total, 538, 82, 130, '−8% к ноябрю', { size: 11.5, weight: 600, lh: 15, color: C.positive });

  const don = frame('Структура расходов', 280, 288, 440, 572, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(don);
  T(don, 24, 20, 260, 'Структура расходов', { size: 18, weight: 600, lh: 24 });
  T(don, 24, 47, 260, 'Декабрь 2026', { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
  svg(don, 90, 72, 260, 260, donutSvg(DATA.categories, 260, 1.5, 0.24), 'Круговая диаграмма расходов');
  T(don, 110, 187, 220, '54 720 ₽', { size: 24, weight: 700, lh: 30, align: 'center', ls: -0.5 });
  T(don, 110, 220, 220, 'расходы за месяц', { size: 11.5, weight: 500, lh: 15, color: C['ink-2'], align: 'center' });
  DATA.categories.forEach((c, i) => {
    const y = 352 + i * 28;
    oval(don, 32, y + 6, 7, 7, { fill: c.color });
    T(don, 48, y, 140, `${c.label} · ${c.pct}%`, { size: 12.5, weight: 500, lh: 16 });
    T(don, 292, y, 116, money(c.amount), { size: 12.5, weight: 600, lh: 16, align: 'right' });
  });

  const dyn = frame('Динамика за 6 месяцев', 744, 288, 656, 572, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(dyn);
  T(dyn, 24, 20, 420, 'Динамика за 6 месяцев', { size: 18, weight: 600, lh: 24 });
  T(dyn, 24, 47, 420, 'Доходы и расходы, тыс. ₽', { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
  oval(dyn, 440, 28, 7, 7, { fill: C.accent }); T(dyn, 453, 22, 60, 'Доходы', { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
  oval(dyn, 526, 28, 7, 7, { fill: C.cyan }); T(dyn, 539, 22, 60, 'Расходы', { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
  svg(dyn, 24, 84, 608, 360, lineChartSvg({ w: 608, h: 360, labels: DATA.months, income: DATA.incomeSeries, expense: DATA.expenseSeries, yMax: 120, ticks: [0, 30, 60, 90, 120], labelSize: 10.5 }), 'Линейный график доходов и расходов');
  const insight = frame('Главное за месяц', 24, 468, 608, 66, { fill: C['accent-soft'], radius: 18 }); dyn.children.push(insight);
  icon(insight, 18, 24, 20, 'target', C.accent, 1.9);
  T(insight, 52, 13, 520, 'Доходы достигли максимума за полгода', { size: 13, weight: 600, lh: 17 });
  T(insight, 52, 33, 520, '96 200 ₽ в декабре · доходы растут три месяца подряд', { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
  return f;
}
