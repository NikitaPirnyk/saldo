// Вариант «до» и состояния экрана «Обзор».
import { C } from './tokens.mjs';
import { DATA, signedMoney } from './data.mjs';
import { frame, T, rect, oval, line, icon, iconBadge, logo, svg } from './primitives.mjs';
import { statusBar, brandRow, bottomNav } from './screens-mobile.mjs';

// Вариант А: главный экран - плоский список операций.
export function mobileBefore() {
  const f = frame('Гипотеза А · Обзор ДО', 0, 0, 390, 844, { fill: C.bg, clip: true }); f.slug = 'before-mobile';
  brandRow(f);
  T(f, 20, 70, 260, 'Обзор', { size: 26, weight: 600, lh: 32 });
  T(f, 20, 104, 280, 'Все операции за декабрь', { size: 12.5, weight: 500, lh: 16, color: C['ink-2'] });
  const card = frame('Плоский список операций', 20, 132, 350, 444, { fill: C.surface, radius: 20, border: C.border, shadow: 'card' });
  f.children.push(card);
  DATA.operations.slice(0, 8).forEach((op, i) => {
    const y = 6 + i * 54;
    T(card, 16, y + 8, 240, op.title, { size: 13.5, weight: 600, lh: 17 });
    T(card, 16, y + 26, 240, `${op.day}, ${op.time}`, { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
    T(card, 210, y + 17, 124, signedMoney(op.amount), { size: 13.5, weight: 600, lh: 18, align: 'right' });
    if (i < 7) line(card, 16, y + 53, 318, '#EDF1F7');
  });
  T(f, 95, 592, 200, 'Показать ещё 24 операции', { size: 12.5, weight: 500, lh: 16, color: C.accent, align: 'center' });
  bottomNav(f, 0);
  return f;
}

function skeletonRect(p, x, y, w, h, radius = 8, fill = '#E8EEF7') {
  return rect(p, x, y, w, h, { fill, radius, name: 'Skeleton' });
}

// Обзор · загрузка
export function mobileLoading() {
  const f = frame('Состояние · Обзор - загрузка', 0, 0, 390, 844, { fill: C.bg, clip: true }); f.slug = 'loading-mobile';
  brandRow(f);
  skeletonRect(f, 20, 74, 175, 28, 8, '#DDE5F1');
  skeletonRect(f, 20, 112, 350, 244, 30, '#DEE6F2');
  skeletonRect(f, 40, 134, 140, 12, 6, '#F1F5FB');
  skeletonRect(f, 40, 166, 220, 40, 10, '#F1F5FB');
  skeletonRect(f, 40, 228, 130, 12, 6, '#F1F5FB');
  skeletonRect(f, 40, 260, 240, 12, 6, '#F1F5FB');
  skeletonRect(f, 20, 374, 170, 16, 6, '#DDE5F1');
  skeletonRect(f, 300, 376, 70, 12, 6, '#DDE5F1');
  const list = frame('Skeleton: список операций', 20, 400, 350, 228, { fill: C.surface, radius: 24, border: C.border }); f.children.push(list);
  for (let i = 0; i < 4; i += 1) {
    const y = 8 + i * 54;
    oval(list, 14, y + 10, 34, 34, { fill: '#E8EEF7' });
    skeletonRect(list, 56, y + 11, 124, 13, 5, '#E8EEF7');
    skeletonRect(list, 56, y + 30, 82, 10, 4, '#EFF3F9');
    skeletonRect(list, 242, y + 17, 92, 13, 5, '#E8EEF7');
    if (i < 3) line(list, 14, y + 53, 322, '#EDF1F7');
  }
  const bottom = frame('Skeleton: сводка', 20, 640, 350, 108, { fill: C.surface, radius: 24, border: C.border }); f.children.push(bottom);
  skeletonRect(bottom, 16, 16, 150, 14, 5);
  skeletonRect(bottom, 16, 46, 318, 8, 4);
  skeletonRect(bottom, 16, 70, 90, 11, 4, '#EFF3F9');
  skeletonRect(bottom, 132, 70, 90, 11, 4, '#EFF3F9');
  skeletonRect(bottom, 246, 70, 76, 11, 4, '#EFF3F9');
  bottomNav(f, 0);
  return f;
}

// Обзор · пусто
export function mobileEmpty() {
  const f = frame('Состояние · Обзор - пусто', 0, 0, 390, 844, { fill: C.bg, clip: true }); f.slug = 'empty-mobile';
  brandRow(f);
  T(f, 20, 70, 260, 'Доброе утро, Анна', { size: 22, weight: 600, lh: 28 });
  T(f, 20, 102, 280, 'Декабрь 2026', { size: 12, weight: 500, lh: 16, color: C['ink-2'] });
  const card = frame('Пустое состояние', 20, 136, 350, 438, { fill: C.surface, radius: 28, border: C.border, shadow: 'card' }); f.children.push(card);
  iconBadge(card, 175, 92, 88, { iconName: 'wallet', color: C.accent, bg: C['accent-soft'], iconSize: 36 });
  T(card, 24, 154, 302, 'Пока нет операций', { size: 20, weight: 600, lh: 26, align: 'center' });
  T(card, 28, 190, 294, 'Добавьте первый расход или доход -\n«Сальдо» рассчитает баланс и покажет,\nкуда уходят деньги.', { size: 12.5, weight: 500, lh: 18, color: C['ink-2'], align: 'center', wrap: true, h: 54 });
  const btn = frame('Добавить операцию', 36, 272, 278, 48, { fill: C.accent, radius: 14, shadow: 'accent' }); card.children.push(btn);
  icon(btn, 61, 15, 18, 'plus', C.surface, 2);
  T(btn, 87, 14, 140, 'Добавить операцию', { size: 13.5, weight: 600, lh: 18, color: C.surface });
  T(card, 24, 340, 302, 'Заполнить демо-данными', { size: 12.5, weight: 500, lh: 16, color: C.accent, align: 'center' });
  icon(card, 71, 402, 15, 'lock', C['ink-3'], 1.8);
  T(card, 94, 401, 190, 'Данные останутся в этом браузере', { size: 10.5, weight: 500, lh: 14, color: C['ink-3'] });
  bottomNav(f, 0);
  return f;
}

// Обзор · ошибка
export function mobileError() {
  const f = frame('Состояние · Обзор - ошибка', 0, 0, 390, 844, { fill: C.bg, clip: true }); f.slug = 'error-mobile';
  brandRow(f);
  T(f, 20, 70, 260, 'Обзор', { size: 26, weight: 600, lh: 32 });
  const card = frame('Ошибка загрузки', 20, 122, 350, 414, { fill: C.surface, radius: 28, border: C.border, shadow: 'card' }); f.children.push(card);
  iconBadge(card, 175, 96, 88, { iconName: 'alert', color: C.danger, bg: C['danger-soft'], iconSize: 36 });
  T(card, 24, 160, 302, 'Не удалось загрузить данные', { size: 20, weight: 600, lh: 26, align: 'center' });
  T(card, 30, 198, 290, 'Проверьте, что браузер разрешает\nхранилище этого сайта, и попробуйте\nещё раз.', { size: 12.5, weight: 500, lh: 18, color: C['ink-2'], align: 'center', wrap: true, h: 54 });
  const retry = frame('Повторить', 36, 286, 278, 48, { fill: C.accent, radius: 14, shadow: 'accent' }); card.children.push(retry);
  icon(retry, 82, 15, 18, 'refresh', C.surface, 2);
  T(retry, 108, 14, 150, 'Повторить', { size: 13.5, weight: 600, lh: 18, color: C.surface });
  T(card, 24, 352, 302, 'Если ошибка осталась, проверьте настройки приватности браузера.', { size: 11, weight: 500, lh: 15, color: C['ink-3'], align: 'center', wrap: true, h: 30 });
  bottomNav(f, 0);
  return f;
}
