// UI-кит «Сальдо»: контролы, данные, навигация, состояния.
import { C } from './tokens.mjs';
import { markComponents } from './uikit-components.mjs';
import { DATA, category, money } from './data.mjs';
import { frame, T, rect, oval, line, svg, icon, iconBadge, avatar, donutSvg, lineChartSvg, stackedBar } from './primitives.mjs';
import { chip, operationRow, opsCard } from './screens-mobile.mjs';

function ukitHeader(f, title, subtitle) {
  T(f, 64, 48, 700, 'САЛЬДО · UI-КИТ', { size: 12, weight: 600, lh: 16, ls: 1.15, color: C.accent });
  T(f, 64, 72, 1000, title, { size: 40, weight: 700, lh: 48, ls: -0.7 });
  T(f, 64, 126, 1150, subtitle, { size: 15, weight: 500, lh: 21, color: C['ink-2'] });
}

function fieldBox(p, x, y, w, h, o = {}) {
  const ff = frame('Поле: ' + (o.label || ''), x, y, w, h, { fill: o.fill || C.surface, radius: o.radius || 14, border: o.border || C.border, borderWidth: o.borderWidth || 1 });
  p.children.push(ff); return ff;
}

function badge(p, x, y, w, label, o = {}) {
  const b = frame('Бейдж: ' + label, x, y, w, 30, { fill: o.bg || C['positive-soft'], radius: 10 }); p.children.push(b);
  if (o.icon) icon(b, 10, 7, 16, o.icon, o.color || C.positive, 2);
  T(b, o.icon ? 32 : 12, 7, w - (o.icon ? 38 : 20), label, { size: o.size || 11.5, weight: 600, lh: 15, color: o.color || C.positive });
  return b;
}

export function uiKitControls() {
  const f = frame('UI-кит · Контролы и действия', 0, 0, 1440, 1120, { fill: C.bg, clip: true }); f.slug = 'uikit-controls';
  ukitHeader(f, 'Контролы и действия', 'Кнопки, поля и выбор. Базовые элементы, из которых собраны экраны.');

  // Кнопки
  const bc = frame('Кнопки', 64, 166, 1312, 196, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(bc);
  T(bc, 24, 18, 300, 'Кнопки', { size: 20, weight: 600, lh: 26 });
  T(bc, 24, 46, 600, 'Уровни действия и размеры.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  const button = (x, y, w, h, label, o = {}) => {
    const b = frame('Кнопка: ' + label, x, y, w, h, { fill: o.fill || C.accent, radius: o.radius || 14, border: o.border || null, borderWidth: o.borderWidth || 1, shadow: o.shadow || null }); bc.children.push(b);
    T(b, 0, Math.round(h / 2 - 9), w, label, { size: o.size || 13.5, weight: o.weight || 600, lh: 18, color: o.color || C.surface, align: 'center' });
    return b;
  };
  button(24, 82, 228, 48, 'Добавить операцию', { size: 14, radius: 16, shadow: 'accent' });
  button(270, 84, 170, 44, 'Сохранить', { size: 13.5 });
  button(456, 84, 120, 44, 'Отмена', { fill: C.surface, border: C.border, color: C['ink-2'], weight: 500, size: 13.5 });
  const d = frame('Кнопка: Удалить', 592, 84, 184, 44, { fill: C.surface, radius: 14, border: C['danger-border'] }); bc.children.push(d);
  icon(d, 57, 13, 18, 'trash', C.danger, 1.9);
  T(d, 82, 13, 80, 'Удалить', { size: 13, weight: 600, lh: 18, color: C.danger });
  T(bc, 800, 94, 100, 'Все операции', { size: 13, weight: 500, lh: 18, color: C.accent });
  icon(bc, 896, 95, 16, 'chevron-right', C.accent, 2);
  const ib = frame('Иконочная кнопка', 944, 84, 44, 44, { fill: C.surface, radius: 14, border: C.border }); bc.children.push(ib);
  icon(ib, 12, 12, 20, 'filter', C['ink-2'], 1.8);
  const fab = frame('Плавающая кнопка', 1008, 78, 52, 52, { fill: C.accent, radius: 26, shadow: 'accent' }); bc.children.push(fab);
  icon(fab, 15, 15, 22, 'plus', C.surface, 2.1);
  const dis = frame('Кнопка: Недоступно', 1082, 84, 170, 44, { fill: '#DCE4F1', radius: 14 }); bc.children.push(dis);
  T(dis, 0, 13, 170, 'Недоступно', { size: 13, weight: 600, lh: 18, color: '#7B8BA3', align: 'center' });
  T(bc, 24, 141, 228, 'Основная · 48 px', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'], align: 'center' });
  T(bc, 270, 141, 170, 'Средняя · 44 px', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'], align: 'center' });
  T(bc, 456, 141, 120, 'Вторичная', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'], align: 'center' });
  T(bc, 592, 141, 184, 'Опасное действие', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'], align: 'center' });
  T(bc, 786, 141, 128, 'Текстовая ссылка', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'], align: 'center' });
  T(bc, 932, 141, 68, 'Иконочная', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'], align: 'center' });
  T(bc, 1008, 141, 80, 'Плавающая', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'], align: 'center' });
  T(bc, 1082, 141, 170, 'Недоступна', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'], align: 'center' });

  // Поля ввода
  const ic = frame('Поля ввода', 64, 380, 1312, 358, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(ic);
  T(ic, 24, 18, 300, 'Поля ввода', { size: 20, weight: 600, lh: 26 });
  T(ic, 24, 46, 800, 'Подпись сверху, подсказка и ошибка - под полем.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  const cols = [24, 346, 668, 990];
  const labels1 = ['Комментарий', 'Сумма', 'Поиск', 'Категория'];
  const helpers1 = ['Текстовое поле', 'Фокус', 'Поиск', 'Выпадающий список'];
  labels1.forEach((l, i) => T(ic, cols[i], 84, 298, l, { size: 12.5, weight: 600, lh: 17, color: i === 1 ? C.accent : C.ink }));
  const f0 = fieldBox(ic, cols[0], 106, 298, 46, { label: labels1[0] });
  T(f0, 16, 13, 260, 'Продукты на неделю', { size: 12.5, weight: 500, lh: 17 });
  const f1 = fieldBox(ic, cols[1], 106, 298, 46, { label: labels1[1], border: C.accent, borderWidth: 1.5 });
  T(f1, 16, 11, 260, '2 460 ₽', { size: 18, weight: 600, lh: 24 });
  const f2 = fieldBox(ic, cols[2], 106, 298, 46, { label: labels1[2] });
  icon(f2, 14, 14, 18, 'search', C['ink-2'], 1.9);
  T(f2, 40, 14, 240, 'Поиск по операциям', { size: 12.5, weight: 500, lh: 17, color: C['ink-3'] });
  const f3 = fieldBox(ic, cols[3], 106, 298, 46, { label: labels1[3] });
  T(f3, 16, 13, 230, 'Продукты', { size: 12.5, weight: 500, lh: 17 });
  icon(f3, 266, 14, 18, 'chevron-down', C['ink-2'], 2);
  helpers1.forEach((s, i) => T(ic, cols[i], 160, 298, s, { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] }));

  const labels2 = ['Дата', 'Время', 'Счёт', 'Заметка'];
  labels2.forEach((l, i) => T(ic, cols[i], 196, 298, l, { size: 12.5, weight: 600, lh: 17 }));
  const d0 = fieldBox(ic, cols[0], 218, 298, 46, { label: labels2[0] });
  icon(d0, 14, 14, 18, 'calendar', C['ink-2'], 1.9);
  T(d0, 40, 14, 230, '26 декабря 2026', { size: 12.5, weight: 500, lh: 17 });
  const d1 = fieldBox(ic, cols[1], 218, 298, 46, { label: labels2[1] });
  icon(d1, 14, 14, 18, 'clock', C['ink-2'], 1.9);
  T(d1, 40, 14, 230, '12:40', { size: 12.5, weight: 500, lh: 17 });
  const d2 = fieldBox(ic, cols[2], 218, 298, 46, { label: labels2[2] });
  icon(d2, 14, 14, 18, 'wallet', C['ink-2'], 1.9);
  T(d2, 40, 14, 200, 'Основной счёт', { size: 12.5, weight: 500, lh: 17 });
  icon(d2, 266, 14, 18, 'chevron-down', C['ink-2'], 2);
  const d3 = fieldBox(ic, cols[3], 218, 298, 74, { label: labels2[3] });
  T(d3, 14, 13, 256, 'Добавьте комментарий…', { size: 12.5, weight: 500, lh: 17, color: C['ink-3'] });
  T(d3, 230, 51, 54, '0 / 80', { size: 10.5, weight: 500, lh: 13, color: C['ink-3'], align: 'right' });
  T(ic, cols[0], 272, 298, 'Дата', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });
  T(ic, cols[1], 272, 298, 'Время', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });
  T(ic, cols[2], 272, 298, 'Счёт', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });
  T(ic, cols[3], 300, 298, 'Многострочное поле', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });

  // Выбор и фильтры
  const sc = frame('Выбор и фильтры', 64, 754, 1312, 332, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(sc);
  T(sc, 24, 18, 400, 'Выбор и фильтры', { size: 20, weight: 600, lh: 26 });
  T(sc, 24, 46, 800, 'Чипы, вкладки, переключатели и плитка категории.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  chip(sc, 24, 84, 60, 36, 'Все', true);
  chip(sc, 92, 84, 94, 36, 'Расходы');
  chip(sc, 194, 84, 88, 36, 'Доходы');
  const period = frame('Период', 312, 84, 182, 36, { fill: C.surface, radius: 12, border: C.border }); sc.children.push(period);
  icon(period, 12, 10, 17, 'calendar', C['ink-2'], 1.9);
  T(period, 36, 10, 110, 'Декабрь 2026', { size: 12, weight: 500, lh: 16, color: C['ink-2'] });
  icon(period, 152, 10, 17, 'chevron-down', C['ink-2'], 2);
  const tabs = frame('Вкладки', 528, 84, 240, 40); sc.children.push(tabs);
  T(tabs, 0, 9, 100, 'Транзакции', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  T(tabs, 122, 9, 100, 'Аналитика', { size: 12.5, weight: 600, lh: 17, color: C.accent });
  line(tabs, 0, 37, 240, C.border);
  rect(tabs, 122, 35, 82, 3, { fill: C.accent, radius: 2 });
  const seg = frame('Тип операции', 802, 84, 248, 38, { fill: '#E8EDF5', radius: 13 }); sc.children.push(seg);
  const segA = frame('Расход - выбрано', 4, 4, 118, 30, { fill: C.surface, radius: 10, shadow: 'small' }); seg.children.push(segA);
  T(segA, 0, 7, 118, 'Расход', { size: 12, weight: 600, lh: 16, color: C.accent, align: 'center' });
  T(seg, 122, 10, 122, 'Доход', { size: 12, weight: 500, lh: 16, color: C['ink-2'], align: 'center' });

  // Чекбоксы, радио, переключатели
  rect(sc, 24, 142, 20, 20, { fill: C.accent, radius: 6 });
  icon(sc, 27, 145, 14, 'check', C.surface, 2.3);
  T(sc, 52, 142, 160, 'Помнить выбор', { size: 12.5, weight: 500, lh: 17 });
  rect(sc, 220, 142, 20, 20, { fill: C.surface, radius: 6, border: C['border-strong'] });
  T(sc, 248, 142, 180, 'Показывать советы', { size: 12.5, weight: 500, lh: 17 });
  oval(sc, 454, 142, 20, 20, { border: C.accent, borderWidth: 1.5 });
  oval(sc, 459, 147, 10, 10, { fill: C.accent });
  T(sc, 482, 142, 60, 'Расход', { size: 12.5, weight: 500, lh: 17 });
  oval(sc, 568, 142, 20, 20, { border: C['border-strong'] });
  T(sc, 596, 142, 60, 'Доход', { size: 12.5, weight: 500, lh: 17 });
  const on = frame('Переключатель: включён', 704, 140, 42, 24, { fill: C.accent, radius: 12 }); sc.children.push(on);
  oval(on, 20, 3, 18, 18, { fill: C.surface });
  T(sc, 756, 142, 120, 'Уведомления', { size: 12.5, weight: 500, lh: 17 });
  const off = frame('Переключатель: выключен', 892, 140, 42, 24, { fill: '#D9E2F0', radius: 12 }); sc.children.push(off);
  oval(off, 3, 3, 18, 18, { fill: C.surface });
  T(sc, 944, 142, 120, 'Тихий режим', { size: 12.5, weight: 500, lh: 17 });

  T(sc, 24, 186, 300, 'Плитка категории', { size: 11.5, weight: 600, lh: 15, color: C['ink-3'] });
  const tileA = frame('Плитка категории: выбрана', 24, 212, 171, 50, { fill: C['accent-soft'], radius: 14, border: C.accent, borderWidth: 1.5 }); sc.children.push(tileA);
  iconBadge(tileA, 24, 25, 28, { iconName: 'basket', color: C['cyan-ink'], bg: C['cyan-soft'], iconSize: 16 });
  T(tileA, 46, 16, 112, 'Продукты', { size: 12.5, weight: 600, lh: 17, color: C.accent });
  const tileB = frame('Плитка категории: обычная', 205, 212, 171, 50, { fill: C.surface, radius: 14, border: C.border }); sc.children.push(tileB);
  iconBadge(tileB, 24, 25, 28, { iconName: 'bus', color: '#4A5DD8', bg: '#EEF0FF', iconSize: 16 });
  T(tileB, 46, 16, 112, 'Транспорт', { size: 12.5, weight: 500, lh: 17 });
  T(sc, 24, 273, 500, 'Выбранная плитка выделяется акцентом; остальные - белые с тонкой обводкой.', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });

  T(f, 64, 1091, 1100, 'Компоненты собраны из токенов: один акцент, одна сетка, одна геометрия.', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });
  return markComponents(f);
}
