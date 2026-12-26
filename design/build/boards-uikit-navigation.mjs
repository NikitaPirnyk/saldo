// UI-кит «Сальдо»: навигация и оверлеи.
import { C } from './tokens.mjs';
import { markComponents } from './uikit-components.mjs';
import { frame, T, rect, oval, line, icon, iconBadge } from './primitives.mjs';

function head(f, title, subtitle) {
  T(f, 64, 48, 700, 'САЛЬДО · UI-КИТ', { size: 12, weight: 600, lh: 16, ls: 1.15, color: C.accent });
  T(f, 64, 72, 1000, title, { size: 40, weight: 700, lh: 48, ls: -0.7 });
  T(f, 64, 126, 1150, subtitle, { size: 15, weight: 500, lh: 21, color: C['ink-2'] });
}

function navItem(p, x, y, label, iconName, active) {
  if (active) { const bg = frame('Активный пункт', x, y, 204, 44, { fill: C['accent-soft'], radius: 14 }); p.children.push(bg); }
  icon(p, x + 20, y + 11, 22, iconName, active ? C.accent : C['ink-2'], 1.8);
  T(p, x + 50, y + 13, 140, label, { size: 14, weight: active ? 600 : 500, lh: 18, color: active ? C.accent : C['ink-2'] });
}

function bottomNavDemo(p, x, y) {
  const nav = frame('Нижняя навигация', x, y, 358, 64, { fill: C.surface, radius: 24, border: C.border, shadow: 'nav' }); p.children.push(nav);
  const col = 358 / 4;
  const items = [{ icon: 'home', label: 'Обзор' }, { icon: 'list', label: 'Операции' }, null, { icon: 'chart', label: 'Аналитика' }];
  items.forEach((item, i) => {
    if (!item) {
      const b = frame('Добавить операцию', i * col + (col - 44) / 2, 10, 44, 44, { fill: C.accent, radius: 22, shadow: 'accent' }); nav.children.push(b);
      icon(b, 12, 12, 20, 'plus', C.surface, 2.1); return;
    }
    const on = i === 0;
    icon(nav, i * col + (col - 22) / 2, 10, 22, item.icon, on ? C.accent : C['ink-3'], 1.8);
    T(nav, i * col, 35, col, item.label, { size: 10.5, weight: on ? 600 : 500, lh: 13, color: on ? C.accent : C['ink-3'], align: 'center' });
  });
  return nav;
}

export function uiKitNavigation() {
  const f = frame('UI-кит · Навигация и оверлеи', 0, 0, 1440, 1000, { fill: C.bg, clip: true }); f.slug = 'uikit-navigation';
  head(f, 'Навигация и оверлеи', 'Пункты меню, нижняя панель, диалоги, меню и уведомления.');
  T(f, 64, 170, 500, 'Навигация', { size: 20, weight: 600, lh: 26 });
  T(f, 64, 198, 700, 'Один набор пунктов для боковой и нижней навигации.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });

  const side = frame('Пункты боковой навигации', 64, 232, 560, 240, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(side);
  navItem(side, 24, 28, 'Обзор', 'home', true);
  navItem(side, 24, 76, 'Операции', 'list', false);
  navItem(side, 24, 124, 'Аналитика', 'chart', false);
  const add = frame('Кнопка: Добавить операцию в сайдбаре', 24, 174, 204, 44, { fill: C.accent, radius: 14, shadow: 'accent' }); side.children.push(add);
  icon(add, 18, 12, 20, 'plus', C.surface, 2.1);
  T(add, 46, 13, 140, 'Добавить операцию', { size: 12.5, weight: 600, lh: 17, color: C.surface });

  T(f, 660, 198, 360, 'Нижняя навигация', { size: 11.5, weight: 600, lh: 15, color: C['ink-3'] });
  bottomNavDemo(f, 660, 232);
  const back = frame('Кнопка: Назад', 660, 330, 44, 44, { fill: C.surface, radius: 22, border: C.border }); f.children.push(back);
  icon(back, 12, 12, 20, 'arrow-left', C.ink, 2);
  T(f, 622, 386, 120, 'Назад', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'], align: 'center' });
  const iconBtn = frame('Иконочная кнопка закрытия', 732, 330, 44, 44, { fill: C.surface, radius: 14, border: C.border }); f.children.push(iconBtn);
  icon(iconBtn, 12, 12, 20, 'close', C['ink-2'], 1.9);
  T(f, 708, 386, 96, 'Закрыть', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'], align: 'center' });

  T(f, 64, 510, 500, 'Оверлеи', { size: 20, weight: 600, lh: 26 });
  T(f, 64, 538, 800, 'Диалог, меню действий и всплывающее уведомление.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });

  const dlg = frame('Диалог: удалить операцию?', 64, 584, 520, 310, { fill: C.surface, radius: 24, border: C.border, shadow: 'nav' }); f.children.push(dlg);
  T(dlg, 24, 22, 400, 'Удалить операцию?', { size: 20, weight: 600, lh: 26 });
  icon(dlg, 472, 25, 20, 'close', C['ink-2'], 1.9);
  T(dlg, 24, 60, 470, 'Операция «Продукты» на 2 460 ₽ исчезнет из истории. Отменить удаление будет нельзя.', { size: 13, weight: 500, lh: 19, color: C['ink-2'], wrap: true, h: 46 });
  const cancel = frame('Отмена', 24, 238, 118, 48, { fill: C.surface, radius: 14, border: C.border }); dlg.children.push(cancel);
  T(cancel, 0, 15, 118, 'Отмена', { size: 13.5, weight: 500, lh: 18, color: C['ink-2'], align: 'center' });
  const remove = frame('Удалить', 316, 238, 180, 48, { fill: C.danger, radius: 14 }); dlg.children.push(remove);
  T(remove, 0, 15, 180, 'Удалить', { size: 13.5, weight: 600, lh: 18, color: C.surface, align: 'center' });

  const menu = frame('Меню действий', 624, 584, 244, 190, { fill: C.surface, radius: 16, border: C.border, shadow: 'nav' }); f.children.push(menu);
  T(menu, 16, 12, 200, 'ДЕЙСТВИЯ', { size: 10.5, weight: 600, lh: 14, ls: 0.8, color: C['ink-3'] });
  const action = (y, label, iconName, color) => { icon(menu, 16, y + 10, 18, iconName, color || C['ink-2'], 1.9); T(menu, 44, y + 8, 180, label, { size: 13, weight: 500, lh: 18, color: color || C.ink }); };
  action(32, 'Изменить', 'edit');
  action(70, 'Открыть детали', 'receipt');
  line(menu, 16, 108, 212, '#EDF1F7');
  action(118, 'Удалить', 'trash', C.danger);

  const toast = frame('Тост: операция сохранена', 926, 584, 450, 76, { fill: C.navy, radius: 18, shadow: 'nav' }); f.children.push(toast);
  iconBadge(toast, 34, 38, 32, { iconName: 'check', color: C.surface, bg: C.positive, iconSize: 18 });
  T(toast, 64, 18, 300, 'Операция сохранена', { size: 13.5, weight: 600, lh: 18, color: C.surface });
  T(toast, 64, 40, 320, 'Продукты · −2 460 ₽', { size: 11.5, weight: 500, lh: 15, color: C['hero-sub'] });
  icon(toast, 410, 28, 18, 'close', C['hero-sub'], 1.9);
  T(f, 926, 678, 300, 'Тост', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });

  const tip = frame('Подсказка', 926, 720, 340, 46, { fill: C.navy, radius: 12 }); f.children.push(tip);
  T(tip, 14, 14, 312, 'Данные хранятся только в этом браузере', { size: 11.5, weight: 500, lh: 16, color: C.surface });
  T(f, 926, 774, 300, 'Подсказка', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });

  T(f, 64, 930, 1100, 'Диалог всегда называет действие и его последствие; опасная кнопка - последняя.', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });
  return markComponents(f);
}
