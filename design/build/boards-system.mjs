// Листы визуальной системы и компонентов.
import { C } from './tokens.mjs';
import { frame, T, rect, oval, line, icon, iconBadge, logo } from './primitives.mjs';
import { chip } from './screens-mobile.mjs';

const COLOR_TOKENS = [
  { name: 'Акцент', hex: C.accent, desc: 'Действия, ссылки, выбранное состояние' },
  { name: 'Основной текст', hex: C.ink, desc: 'Заголовки, подписи, суммы' },
  { name: 'Вторичный текст', hex: C['ink-2'], desc: 'Пояснения и метаданные' },
  { name: 'Фон', hex: C.bg, desc: 'Светлая холодная основа' },
  { name: 'Поверхность', hex: C.surface, desc: 'Карточки, поля, панели' },
  { name: 'Голубой акцент', hex: C.cyan, desc: 'Линия расходов и сегменты графика' },
  { name: 'Доход', hex: C.positive, desc: 'Положительные суммы и успех' },
  { name: 'Ошибка', hex: C.danger, desc: 'Ошибки и удаление' }
];

export function systemFoundations() {
  const f = frame('Система · Токены', 0, 0, 1440, 940, { fill: C.bg, clip: true }); f.slug = 'system-foundations';
  T(f, 64, 48, 700, 'САЛЬДО · ВИЗУАЛЬНАЯ СИСТЕМА', { size: 12, weight: 600, lh: 16, ls: 1.15, color: C.accent });
  T(f, 64, 72, 1000, 'Визуальная система «Сальдо»', { size: 40, weight: 700, lh: 48, ls: -0.7 });
  T(f, 64, 126, 1100, 'Цвет, типографика и ритм задают один язык для пяти экранов и трёх адаптаций.', { size: 15, weight: 500, lh: 21, color: C['ink-2'] });
  COLOR_TOKENS.forEach((c, i) => {
    const x = 64 + (i % 4) * 334, y = 168 + Math.floor(i / 4) * 132;
    const card = frame('Токен: ' + c.name, x, y, 310, 120, { fill: C.surface, radius: 18, border: C.border }); f.children.push(card);
    rect(card, 16, 16, 48, 48, { fill: c.hex, radius: 14, border: c.hex === C.surface || c.hex === C.bg ? C.border : null });
    T(card, 80, 16, 220, c.name, { size: 14.5, weight: 600, lh: 19 });
    T(card, 80, 38, 220, c.hex, { size: 12.5, weight: 500, lh: 16, color: C['ink-2'] });
    T(card, 16, 78, 278, c.desc, { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
  });

  const type = frame('Типографика', 64, 448, 740, 400, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(type);
  T(type, 24, 20, 300, 'Типографика', { size: 20, weight: 600, lh: 26 });
  T(type, 24, 46, 300, 'Inter · кириллица · цифры', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  T(type, 24, 74, 360, '127 480 ₽', { size: 50, weight: 700, lh: 58, ls: -1.3 });
  T(type, 480, 106, 236, 'Суммы · 36-52 / Bold', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'], align: 'right' });
  T(type, 24, 154, 360, 'Доброе утро, Анна', { size: 28, weight: 600, lh: 34 });
  T(type, 430, 167, 286, 'Заголовки · 24-32 / Semi Bold', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'], align: 'right' });
  T(type, 24, 212, 360, 'Добавьте первый расход или доход.', { size: 16, weight: 500, lh: 22 });
  T(type, 470, 219, 246, 'Текст · 14-16 / Medium', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'], align: 'right' });
  T(type, 24, 256, 360, 'Баланс и итоги месяца', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  T(type, 470, 258, 246, 'Подписи · 11-13 / Medium', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'], align: 'right' });
  line(type, 24, 298, 692, '#EDF1F7');
  T(type, 24, 316, 600, 'Четыре начертания: Regular 400 · Medium 500 · Semi Bold 600 · Bold 700', { size: 12, weight: 500, lh: 17, color: C['ink-2'] });
  T(type, 24, 340, 600, 'Высота строки 130-135% · цифры табличные · без декоративных шрифтов', { size: 12, weight: 500, lh: 17, color: C['ink-2'] });

  const rhythm = frame('Ритм и форма', 828, 448, 548, 400, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(rhythm);
  T(rhythm, 24, 20, 300, 'Ритм и форма', { size: 20, weight: 600, lh: 26 });
  T(rhythm, 24, 46, 300, 'Базовая сетка 4 px · скругления и движение', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  T(rhythm, 24, 84, 300, 'Шаг сетки', { size: 11.5, weight: 600, lh: 15, color: C['ink-2'] });
  T(rhythm, 24, 104, 500, '4 · 8 · 12 · 16 · 24 · 32 · 40 · 56 px', { size: 14.5, weight: 600, lh: 19, color: C.accent });
  T(rhythm, 24, 146, 300, 'Скругления', { size: 11.5, weight: 600, lh: 15, color: C['ink-2'] });
  [12, 16, 20, 24, 28].forEach((rad, i) => {
    const box = frame('Радиус ' + rad, 24 + i * 66, 170, 56, 52, { fill: C['accent-soft'], radius: rad, border: C['accent-border'] }); rhythm.children.push(box);
    T(box, 0, 17, 56, String(rad), { size: 11.5, weight: 600, lh: 16, color: C.accent, align: 'center' });
  });
  T(rhythm, 24, 250, 300, 'Движение', { size: 11.5, weight: 600, lh: 15, color: C['ink-2'] });
  T(rhythm, 24, 270, 500, '120-240 мс · ease-out · короткая обратная связь', { size: 12.5, weight: 500, lh: 17 });
  T(rhythm, 24, 308, 500, 'Один акцент. Сумма громче подписи. Тень мягкая: карточки, навигация, акцентная кнопка.', { size: 12, weight: 500, lh: 17, color: C['ink-2'], wrap: true, h: 36 });

  T(f, 64, 886, 1200, 'Токены: design/tokens/saldo.tokens.json · значения проверяются на контраст отдельным скриптом.', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });
  return f;
}

export function systemComponents() {
  const f = frame('Система · Компоненты и состояния', 0, 0, 1440, 940, { fill: C.bg, clip: true }); f.slug = 'system-components';
  T(f, 64, 48, 800, 'САЛЬДО · КОМПОНЕНТЫ', { size: 12, weight: 600, lh: 16, ls: 1.15, color: C.accent });
  T(f, 64, 72, 1000, 'Компоненты и состояния', { size: 40, weight: 700, lh: 48, ls: -0.7 });
  T(f, 64, 126, 1100, 'Базовая библиотека: одна геометрия, один акцент и предсказуемые состояния.', { size: 15, weight: 500, lh: 21, color: C['ink-2'] });

  T(f, 64, 172, 400, 'Кнопки', { size: 20, weight: 600, lh: 26 });
  T(f, 64, 200, 700, 'Основное действие - одно на экране. Синий акцент только у него.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  const states = [
    { label: 'Обычная', text: 'Добавить', fill: C.accent, color: C.surface },
    { label: 'Наведение', text: 'Добавить', fill: C['accent-deep'], color: C.surface },
    { label: 'Фокус', text: 'Добавить', fill: C.accent, color: C.surface, ring: true },
    { label: 'Нажатие', text: 'Добавить', fill: C.navy, color: C.surface },
    { label: 'Загрузка', text: 'Сохраняем…', fill: C.accent, color: C.surface },
    { label: 'Недоступна', text: 'Недоступно', fill: '#DCE4F1', color: '#7B8BA3' }
  ];
  states.forEach((s, i) => {
    const x = 64 + i * 214;
    T(f, x, 232, 190, s.label, { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });
    if (s.ring) rect(f, x - 4, 252, 184, 52, { border: C.accent, borderWidth: 2, radius: 18, name: 'Фокусное кольцо' });
    const b = frame('Кнопка: ' + s.label, x, 260, 176, 44, { fill: s.fill, radius: 14 }); f.children.push(b);
    T(b, 0, 13, 176, s.text, { size: 13.5, weight: 600, lh: 18, color: s.color, align: 'center' });
  });

  T(f, 64, 346, 400, 'Поля ввода', { size: 20, weight: 600, lh: 26 });
  T(f, 64, 374, 700, 'Ошибка появляется до отправки, подсказка - рядом с полем.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  const fields = [
    { label: 'Обычное', text: '2 460 ₽', border: C.border, fill: C.surface, color: C.ink, helper: 'Обычное состояние' },
    { label: 'В фокусе', text: '2 460 ₽', border: C.accent, fill: C.surface, color: C.ink, helper: 'Фокус: обводка 2 px', w: 2 },
    { label: 'Ошибка', text: '0 ₽', border: C.danger, fill: C.surface, color: C['ink-3'], helper: 'Укажите сумму больше нуля', error: true },
    { label: 'Недоступно', text: '0 ₽', border: C.border, fill: '#F0F3F8', color: C['ink-3'], helper: 'Недоступное поле' }
  ];
  fields.forEach((fs, i) => {
    const x = 64 + i * 334;
    T(f, x, 408, 300, 'Сумма', { size: 12.5, weight: 600, lh: 17, color: fs.error ? C.danger : C.ink });
    const field = frame('Поле: ' + fs.label, x, 432, 310, 46, { fill: fs.fill, radius: 14, border: fs.border, borderWidth: fs.w || 1 }); f.children.push(field);
    T(field, 16, 13, 278, fs.text, { size: 14, weight: 500, lh: 19, color: fs.color });
    if (fs.error) {
      icon(f, x, 488, 15, 'alert', C.danger, 2.1);
      T(f, x + 20, 487, 290, fs.helper, { size: 11.5, weight: 500, lh: 15, color: C.danger });
    } else {
      T(f, x, 488, 290, fs.helper, { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });
    }
  });

  T(f, 64, 548, 500, 'Фильтры и переключатели', { size: 20, weight: 600, lh: 26 });
  chip(f, 64, 590, 60, 36, 'Все', true);
  chip(f, 132, 590, 94, 36, 'Расходы');
  chip(f, 234, 590, 88, 36, 'Доходы');
  const period = frame('Период', 338, 590, 182, 36, { fill: C.surface, radius: 12, border: C.border }); f.children.push(period);
  T(period, 12, 10, 120, 'Декабрь 2026', { size: 12, weight: 500, lh: 16, color: C['ink-2'] });
  icon(period, 152, 10, 17, 'chevron-down', C['ink-2'], 2);
  const toggle = frame('Тип операции', 546, 590, 248, 38, { fill: '#E8EDF5', radius: 13 }); f.children.push(toggle);
  const sel = frame('Расход - выбрано', 4, 4, 118, 30, { fill: C.surface, radius: 10, shadow: 'small' }); toggle.children.push(sel);
  T(sel, 0, 7, 118, 'Расход', { size: 12, weight: 600, lh: 16, color: C.accent, align: 'center' });
  T(toggle, 122, 10, 122, 'Доход', { size: 12, weight: 500, lh: 16, color: C['ink-2'], align: 'center' });
  T(f, 64, 642, 800, 'Выбранный фильтр - заливка акцентом; выбранный тип операции - светлая вкладка.', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });

  T(f, 64, 692, 400, 'Иконки', { size: 20, weight: 600, lh: 26 });
  T(f, 64, 720, 800, 'Контур 24×24 · stroke 1.8 · без эмодзи', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  const iconNames = ['home', 'list', 'chart', 'plus', 'search', 'filter', 'calendar', 'wallet', 'receipt', 'check', 'alert', 'trash'];
  iconNames.forEach((name, i) => {
    const tile = frame('Иконка ' + name, 64 + i * 60, 750, 46, 46, { fill: C['accent-soft'], radius: 14 }); f.children.push(tile);
    icon(tile, 12, 12, 22, name, C.accent, 1.8);
  });
  T(f, 64, 820, 800, 'Все иконки - векторные и наследуют цвет текста.', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });
  T(f, 64, 886, 1200, 'Состояния «загрузка», «пусто» и «ошибка» для экранов - на отдельном листе «Состояния».', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });
  return f;
}
