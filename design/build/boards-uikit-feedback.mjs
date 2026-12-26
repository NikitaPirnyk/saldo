// UI-кит «Сальдо»: загрузка, скелетоны, ошибки, успех, пусто.
import { C } from './tokens.mjs';
import { markComponents } from './uikit-components.mjs';
import { frame, T, rect, oval, line, svg, icon, iconBadge, avatar } from './primitives.mjs';

function head(f, title, subtitle) {
  T(f, 64, 48, 700, 'САЛЬДО · UI-КИТ', { size: 12, weight: 600, lh: 16, ls: 1.15, color: C.accent });
  T(f, 64, 72, 1000, title, { size: 40, weight: 700, lh: 48, ls: -0.7 });
  T(f, 64, 126, 1150, subtitle, { size: 15, weight: 500, lh: 21, color: C['ink-2'] });
}

function sk(p, x, y, w, h, r = 6, fill = '#E8EEF7') {
  return rect(p, x, y, w, h, { fill, radius: r, name: 'Skeleton' });
}

function spinner(p, x, y, size, color = C.accent) {
  const s = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="#D9E2F2" stroke-width="2.6"/><path d="M12 3a9 9 0 1 1-9 9" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round"/></svg>`;
  return svg(p, x, y, size, size, s, 'Спиннер');
}

export function uiKitFeedback() {
  const f = frame('UI-кит · Состояния и обратная связь', 0, 0, 1440, 1000, { fill: C.bg, clip: true }); f.slug = 'uikit-feedback';
  head(f, 'Состояния и обратная связь', 'Загрузка, скелетоны, ошибки, успех и пустое состояние.');

  T(f, 64, 170, 500, 'Загрузка', { size: 20, weight: 600, lh: 26 });
  T(f, 64, 198, 600, 'Спиннер, загрузка кнопки и линейный индикатор.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  const lp = frame('Индикаторы загрузки', 64, 232, 620, 132, { fill: C.surface, radius: 20, border: C.border, shadow: 'card' }); f.children.push(lp);
  spinner(lp, 28, 32, 32);
  T(lp, 74, 22, 300, 'Загружаем данные…', { size: 14, weight: 600, lh: 19 });
  T(lp, 74, 46, 300, 'Собираем баланс, операции и категории.', { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
  const loadBtn = frame('Кнопка загрузки', 402, 28, 190, 42, { fill: C.accent, radius: 14 }); lp.children.push(loadBtn);
  T(loadBtn, 0, 12, 190, 'Сохраняем…', { size: 13, weight: 600, lh: 18, color: C.surface, align: 'center' });
  rect(lp, 28, 94, 564, 6, { fill: '#E8EDF5', radius: 3 });
  rect(lp, 28, 94, 338, 6, { fill: C.accent, radius: 3 });
  T(lp, 28, 107, 300, 'Загрузка 60%', { size: 10.5, weight: 500, lh: 13, color: C['ink-3'] });

  T(f, 64, 394, 500, 'Скелетоны', { size: 20, weight: 600, lh: 26 });
  T(f, 64, 422, 600, 'Повторяют ритм будущего контента, пока данные в пути.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  const skList = frame('Скелетон списка операций', 64, 456, 300, 164, { fill: C.surface, radius: 20, border: C.border }); f.children.push(skList);
  sk(skList, 20, 20, 120, 12, 6);
  [0, 1, 2].forEach(i => {
    const y = 52 + i * 34;
    oval(skList, 20, y, 24, 24, { fill: '#E8EEF7' });
    sk(skList, 54, y + 2, 116, 10, 5);
    sk(skList, 54, y + 17, 72, 8, 4, '#EFF3F9');
    sk(skList, 210, y + 7, 70, 10, 5);
  });
  const skChart = frame('Скелетон графика', 384, 456, 300, 164, { fill: C.surface, radius: 20, border: C.border }); f.children.push(skChart);
  sk(skChart, 20, 20, 132, 12, 6);
  rect(skChart, 20, 48, 260, 88, { fill: '#F3F6FB', radius: 12 });
  [24, 40, 32, 56, 44, 64].forEach((h, i) => rect(skChart, 38 + i * 38, 128 - h, 18, h, { fill: '#DDE5F1', radius: 5 }));
  sk(skChart, 20, 146, 80, 8, 4, '#EFF3F9');
  sk(skChart, 110, 146, 60, 8, 4, '#EFF3F9');
  T(f, 64, 636, 600, 'Скелетон повторяет структуру контента до загрузки.', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });

  T(f, 720, 170, 500, 'Ошибки', { size: 20, weight: 600, lh: 26 });
  T(f, 720, 198, 620, 'Сообщение говорит, что случилось и что делать дальше.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  T(f, 720, 238, 300, 'Сумма', { size: 12.5, weight: 600, lh: 17, color: C.danger });
  const errField = frame('Поле с ошибкой', 720, 262, 300, 46, { fill: C.surface, radius: 14, border: C.danger, borderWidth: 1.5 }); f.children.push(errField);
  T(errField, 16, 12, 260, '0 ₽', { size: 16, weight: 500, lh: 21, color: C['ink-3'] });
  icon(f, 720, 316, 16, 'alert', C.danger, 2.1);
  T(f, 742, 315, 280, 'Укажите сумму больше нуля', { size: 12.5, weight: 500, lh: 17, color: C.danger });
  const errBanner = frame('Ошибка сохранения', 1040, 232, 336, 116, { fill: C['danger-soft'], radius: 16 }); f.children.push(errBanner);
  icon(errBanner, 16, 16, 20, 'alert', C.danger, 2.1);
  T(errBanner, 44, 16, 270, 'Не удалось сохранить', { size: 13, weight: 600, lh: 18, color: C.danger });
  T(errBanner, 44, 38, 272, 'Проверьте соединение и попробуйте ещё раз.', { size: 11.5, weight: 500, lh: 16, color: C['ink-2'], wrap: true, h: 32 });
  T(errBanner, 44, 82, 160, 'Повторить', { size: 12, weight: 600, lh: 17, color: C.danger });

  T(f, 720, 384, 500, 'Успех', { size: 20, weight: 600, lh: 26 });
  T(f, 720, 412, 620, 'Успех подтверждает действие и показывает следующий шаг.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  const okBanner = frame('Успешное сохранение', 720, 446, 656, 68, { fill: C['positive-soft'], radius: 16 }); f.children.push(okBanner);
  iconBadge(okBanner, 34, 34, 32, { iconName: 'check', color: C.surface, bg: C.positive, iconSize: 18 });
  T(okBanner, 64, 16, 340, 'Операция сохранена', { size: 13.5, weight: 600, lh: 18, color: C.positive });
  T(okBanner, 64, 36, 380, 'Баланс и аналитика уже обновлены.', { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
  T(okBanner, 548, 24, 96, 'Открыть', { size: 12.5, weight: 600, lh: 17, color: C.positive, align: 'right' });
  const toast = frame('Тост: операция добавлена', 720, 530, 440, 68, { fill: C.surface, radius: 18, border: C.border, shadow: 'nav' }); f.children.push(toast);
  iconBadge(toast, 28, 34, 30, { iconName: 'check', color: C.surface, bg: C.positive, iconSize: 16 });
  T(toast, 52, 15, 300, 'Операция добавлена', { size: 13, weight: 600, lh: 17 });
  T(toast, 52, 36, 300, 'Продукты · −2 460 ₽', { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
  icon(toast, 404, 25, 18, 'close', C['ink-2'], 1.9);

  T(f, 720, 628, 500, 'Пусто', { size: 20, weight: 600, lh: 26 });
  T(f, 720, 656, 620, 'Объясняет, почему пусто и какое действие сделать первым.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  const empty = frame('Пустое состояние: компактное', 720, 692, 656, 250, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(empty);
  iconBadge(empty, 56, 56, 56, { iconName: 'wallet', color: C.accent, bg: C['accent-soft'], iconSize: 28 });
  T(empty, 104, 32, 480, 'Пока нет операций', { size: 18, weight: 600, lh: 24 });
  T(empty, 104, 64, 500, 'Добавьте первый расход или доход - «Сальдо» рассчитает баланс и покажет, куда уходят деньги.', { size: 12.5, weight: 500, lh: 18, color: C['ink-2'], wrap: true, h: 40 });
  const emptyBtn = frame('Добавить операцию', 104, 120, 236, 44, { fill: C.accent, radius: 14, shadow: 'accent' }); empty.children.push(emptyBtn);
  icon(emptyBtn, 64, 13, 18, 'plus', C.surface, 2);
  T(emptyBtn, 88, 13, 140, 'Добавить операцию', { size: 12.5, weight: 600, lh: 17, color: C.surface });
  T(empty, 104, 176, 300, 'Заполнить демо-данными', { size: 12.5, weight: 500, lh: 17, color: C.accent });
  icon(empty, 104, 212, 15, 'lock', C['ink-3'], 1.8);
  T(empty, 126, 211, 430, 'Данные останутся в этом браузере', { size: 10.5, weight: 500, lh: 14, color: C['ink-3'] });

  T(f, 64, 966, 1100, 'Полноэкранные состояния «Обзор» и ошибка формы - на листе «Состояния».', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });
  return markComponents(f);
}
