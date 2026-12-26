// Дополнительные листы Figma: концепция, гипотеза и визуальная система.
import { C } from './tokens.mjs';
import { DATA, category, money } from './data.mjs';
import { frame, T, rect, oval, line, svg, icon, iconBadge, avatar, logo, heroBackgroundSvg, donutSvg, stackedBar } from './primitives.mjs';

function boardFrame(name, slug, h = 900, w = 1440) {
  const f = frame(name, 0, 0, w, h, { fill: C.bg, clip: true }); f.slug = slug; return f;
}

function eyebrow(f, text, y = 48) {
  T(f, 64, y, 800, text, { size: 12, weight: 600, lh: 16, ls: 1.15, color: C.accent });
}

function pill(p, x, y, w, h, text, o = {}) {
  const f = frame('Метка: ' + text, x, y, w, h, { fill: o.fill || C['accent-soft'], radius: h / 2 });
  T(f, 0, Math.round(h / 2 - 8), w, text, { size: o.size || 11.5, weight: o.weight || 500, lh: 16, color: o.color || C.accent, align: 'center' });
  p.children.push(f); return f;
}

// --- 00.1 Концепция ---
export function conceptOverview() {
  const f = boardFrame('Концепция · Ясная картина денег', 'concept-overview', 900);
  eyebrow(f, 'САЛЬДО · КОНЦЕПЦИЯ');
  T(f, 64, 72, 920, 'Ясная картина личных денег', { size: 52, weight: 700, lh: 60, ls: -1.2 });
  T(f, 64, 146, 780, 'Персональный финансовый трекер для тех, кто хочет понимать, куда уходят деньги.', { size: 18, weight: 500, lh: 26, color: C['ink-2'], wrap: true, h: 34 });
  T(f, 1000, 64, 376, '5 экранов', { size: 26, weight: 700, lh: 32, align: 'right' });
  T(f, 1000, 102, 376, '2 адаптации · 1 проверяемая гипотеза', { size: 13, weight: 500, lh: 18, color: C['ink-2'], align: 'right' });

  const prob = frame('Проблема', 64, 224, 640, 300, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(prob);
  T(prob, 28, 24, 240, 'ПРОБЛЕМА', { size: 12, weight: 600, lh: 16, ls: 1, color: C.accent });
  T(prob, 28, 48, 584, 'Траты разбросаны, а общей картины нет.', { size: 26, weight: 600, lh: 32 });
  T(prob, 28, 96, 584, 'Человек видит отдельные списания, но не понимает, сколько у него осталось, на что уходит большая часть денег и что изменить в следующем месяце.', { size: 15, weight: 500, lh: 22, color: C['ink-2'], wrap: true, h: 66 });
  pill(prob, 28, 242, 166, 32, 'Сколько осталось?');
  pill(prob, 206, 242, 184, 32, 'Куда ушли деньги?');
  pill(prob, 402, 242, 152, 32, 'Что изменить?');

  const aud = frame('Аудитория', 728, 224, 648, 300, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(aud);
  T(aud, 28, 24, 240, 'АУДИТОРИЯ', { size: 12, weight: 600, lh: 16, ls: 1, color: C.accent });
  T(aud, 28, 48, 592, '18-35 лет:\nстуденты и начинающие специалисты', { size: 26, weight: 600, lh: 32, wrap: true, h: 64 });
  T(aud, 28, 124, 592, 'Впервые ведут личный бюджет и не хотят разбираться в бухгалтерских терминах. Повод открыть приложение: проверить баланс, записать трату, понять структуру расходов.', { size: 15, weight: 500, lh: 22, color: C['ink-2'], wrap: true, h: 66 });
  pill(aud, 28, 242, 144, 32, 'Первый бюджет');
  pill(aud, 184, 242, 110, 32, 'Смартфон');
  pill(aud, 306, 242, 164, 32, 'Ежедневные траты');

  const helps = frame('Как помогает «Сальдо»', 64, 548, 1312, 264, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(helps);
  T(helps, 28, 22, 500, 'Как помогает «Сальдо»', { size: 22, weight: 600, lh: 28 });
  T(helps, 28, 54, 700, 'Четыре действия закрывают ежедневные задачи.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  const feats = [
    { icon: 'wallet', title: 'Баланс на виду', desc: 'Баланс и итоги месяца на первом экране.' },
    { icon: 'receipt', title: 'Учёт без усилий', desc: 'Доходы и расходы в одном журнале с поиском.' },
    { icon: 'chart', title: 'Категории трат', desc: 'Диаграмма показывает крупнейшие категории.' },
    { icon: 'target', title: 'Динамика', desc: 'График доходов и расходов за шесть месяцев.' }
  ];
  feats.forEach((x, i) => {
    const cx = 28 + i * 318;
    iconBadge(helps, cx + 22, 104, 44, { iconName: x.icon, color: C.accent, bg: C['accent-soft'], iconSize: 22 });
    T(helps, cx, 144, 290, x.title, { size: 16, weight: 600, lh: 21 });
    T(helps, cx, 170, 270, x.desc, { size: 13, weight: 500, lh: 18, color: C['ink-2'], wrap: true, h: 42 });
  });
  T(f, 64, 838, 1100, 'Пять экранов: Обзор · Операции · Новая операция · Детали операции · Аналитика', { size: 12.5, weight: 500, lh: 17, color: C['ink-3'] });
  return f;
}

// --- 00.2 Аналоги и требования ---
export function conceptAnalogs() {
  const f = boardFrame('Концепция · Аналоги и требования', 'concept-analogs', 900);
  eyebrow(f, 'САЛЬДО · АНАЛИЗ АНАЛОГОВ');
  T(f, 64, 72, 1000, 'Что уже делают другие', { size: 40, weight: 700, lh: 48, ls: -0.7 });
  T(f, 64, 128, 900, 'Смотрим на сильные решения и на то, чего не хватает новичку.', { size: 16, weight: 500, lh: 22, color: C['ink-2'] });
  const analogs = [
    { name: 'CoinKeeper', desc: 'Учёт расходов и бюджетов', letter: 'К', tint: C['accent-soft'], color: C.accent,
      plus: ['Быстрый ввод и наглядные счета', 'Игровые механики мотивируют копить'], minus: ['Часть возможностей платная', 'Плотный экран для первого знакомства'] },
    { name: 'Дзен-мани', desc: 'Бюджеты и аналитика', letter: 'Д', tint: C['warning-soft'], color: C.warning,
      plus: ['Гибкие бюджеты и категории', 'Глубокая аналитика расходов'], minus: ['Много разделов и настроек', 'Новичку нужен онбординг'] },
    { name: 'Wallet', desc: 'Счета, бюджеты и цели', letter: 'W', tint: C['cyan-soft'], color: C['cyan-ink'],
      plus: ['Счета, бюджеты и цели в одном месте', 'Синхронизация между устройствами'], minus: ['Часть функций и синхронизация платные', 'Интерфейс плотнее, чем нужно для простого учёта'] }
  ];
  analogs.forEach((a, i) => {
    const x = 64 + i * 445;
    const card = frame('Аналог: ' + a.name, x, 176, 421, 336, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(card);
    const logo = frame('Логотип ' + a.name, 24, 24, 46, 46, { fill: a.tint, radius: 15 }); card.children.push(logo);
    T(logo, 0, 10, 46, a.letter, { size: 20, weight: 700, lh: 26, color: a.color, align: 'center' });
    T(card, 84, 28, 320, a.name, { size: 20, weight: 600, lh: 25 });
    T(card, 84, 54, 320, a.desc, { size: 11.5, weight: 500, lh: 15, color: C['ink-2'] });
    line(card, 24, 92, 373, '#EDF1F7');
    T(card, 24, 108, 200, 'Что удачно', { size: 11.5, weight: 600, lh: 15, color: C.positive });
    a.plus.forEach((s, j) => {
      const y = 130 + j * 25;
      icon(card, 24, y + 1, 14, 'check', C.positive, 2.4);
      T(card, 44, y, 338, s, { size: 12.5, weight: 500, lh: 17, wrap: true, h: 34 });
    });
    T(card, 24, 194, 200, 'Что мешает', { size: 11.5, weight: 600, lh: 15, color: C.warning });
    a.minus.forEach((s, j) => {
      const y = 216 + j * 25;
      icon(card, 24, y + 1, 14, 'alert', C.warning, 2.1);
      T(card, 44, y, 338, s, { size: 12.5, weight: 500, lh: 17, wrap: true, h: 34 });
    });
  });
  T(f, 64, 536, 900, 'Требования к интерфейсу «Сальдо»', { size: 24, weight: 600, lh: 30 });
  T(f, 64, 570, 900, 'Сформулированы по итогам анализа аналогов.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  const reqs = [
    { icon: 'eye', title: 'Главное - на первом экране', desc: 'Баланс, итоги месяца и структура трат видны без переходов.' },
    { icon: 'plus', title: 'Добавить операцию за один экран', desc: 'Форма без лишних шагов, с подсказками и проверкой до сохранения.' },
    { icon: 'chart', title: 'Один акцент и ясная иерархия', desc: 'Суммы и категории читаются первыми; декор не спорит с данными.' },
    { icon: 'list', title: 'Мобильная основа и десктоп', desc: 'Одинаково удобно на телефоне и в широком окне.' }
  ];
  reqs.forEach((r, i) => {
    const x = 64 + i * 334;
    const card = frame('Требование: ' + r.title, x, 604, 310, 186, { fill: C.surface, radius: 20, border: C.border }); f.children.push(card);
    iconBadge(card, 46, 46, 40, { iconName: r.icon, color: C.accent, bg: C['accent-soft'], iconSize: 20 });
    T(card, 24, 82, 266, r.title, { size: 15.5, weight: 600, lh: 21, wrap: true, h: 42 });
    T(card, 24, 124, 266, r.desc, { size: 12.5, weight: 500, lh: 18, color: C['ink-2'], wrap: true, h: 48 });
  });
  T(f, 64, 826, 1310, 'Вывод: берём быстрый ввод и аналитику, убираем перегруженность и делаем главное видимым сразу.', { size: 14, weight: 500, lh: 20, color: C['ink-2'] });
  return f;
}

// --- 00.3 Задачи, сценарий, карта ---
export function conceptScenario() {
  const f = boardFrame('Концепция · Задачи и сценарий', 'concept-scenario', 900);
  eyebrow(f, 'САЛЬДО · СЦЕНАРИЙ И СТРУКТУРА');
  T(f, 64, 72, 1000, 'Путь пользователя и карта экранов', { size: 40, weight: 700, lh: 48, ls: -0.7 });
  T(f, 64, 128, 900, 'Пять экранов связаны одним сценарием: от вопроса «сколько у меня есть?» до решения об изменении трат.', { size: 15, weight: 500, lh: 21, color: C['ink-2'] });

  T(f, 64, 178, 500, 'Пользовательские задачи', { size: 20, weight: 600, lh: 26 });
  const tasks = [
    'Увидеть текущий баланс и итоги месяца',
    'Добавить расход или доход',
    'Найти операцию, изменить или удалить её',
    'Понять структуру расходов по категориям',
    'Оценить динамику доходов и расходов'
  ];
  tasks.forEach((s, i) => {
    const y = 218 + i * 38;
    oval(f, 64, y, 26, 26, { fill: C['accent-soft'] });
    T(f, 64, y + 4, 26, String(i + 1), { size: 11.5, weight: 600, lh: 16, color: C.accent, align: 'center' });
    T(f, 102, y + 4, 580, s, { size: 14, weight: 500, lh: 18 });
  });
  T(f, 64, 426, 500, 'Ключевой сценарий', { size: 20, weight: 600, lh: 26 });
  const steps = [
    'Открыть «Обзор» и увидеть баланс.',
    'Нажать «Расход» среди быстрых действий.',
    'Заполнить сумму, категорию и дату.',
    'Сохранить операцию.',
    'Открыть операцию и изменить сумму.',
    'Найти операцию в «Операциях» или удалить её.',
    'Открыть «Аналитику» и увидеть изменения.'
  ];
  steps.forEach((s, i) => {
    const y = 466 + i * 43;
    oval(f, 64, y, 26, 26, { fill: C.accent });
    T(f, 64, y + 4, 26, String(i + 1), { size: 11.5, weight: 600, lh: 16, color: C.surface, align: 'center' });
    T(f, 102, y + 4, 600, s, { size: 14, weight: 500, lh: 18 });
  });

  const map = frame('Карта экранов', 760, 178, 616, 628, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(map);
  T(map, 28, 24, 250, 'Карта экранов', { size: 20, weight: 600, lh: 26 });
  T(map, 28, 55, 400, 'Основные маршруты и точки входа.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  const nodes = [
    { x: 28, y: 100, title: 'Обзор', sub: 'баланс · итоги · траты', active: true },
    { x: 224, y: 100, title: 'Операции', sub: 'поиск · фильтры · список' },
    { x: 420, y: 100, title: 'Детали операции', sub: 'чек · изменить · удалить' },
    { x: 224, y: 254, title: 'Аналитика', sub: 'категории · динамика' },
    { x: 420, y: 254, title: 'Новая операция', sub: 'форма · сумма · дата' }
  ];
  nodes.forEach(n => {
    const card = frame('Экран: ' + n.title, n.x, n.y, 168, 94, { fill: n.active ? C.accent : '#F9FBFF', radius: 18, border: n.active ? null : C.border }); map.children.push(card);
    T(card, 14, 14, 140, n.title, { size: 13, weight: 600, lh: 17, color: n.active ? C.surface : C.ink, wrap: true, h: 34 });
    T(card, 14, 58, 142, n.sub, { size: 10, weight: 500, lh: 13, color: n.active ? C['hero-sub'] : C['ink-2'], wrap: true, h: 28 });
  });
  icon(map, 198, 137, 18, 'arrow-right', C.accent, 2);
  icon(map, 394, 137, 18, 'arrow-right', C.accent, 2);
  // Вертикальная связь «Обзор → Новая операция» и «Операции → Аналитика» показана подписями маршрутов.
  T(map, 28, 376, 560, 'Маршруты', { size: 12, weight: 600, lh: 16, color: C['ink-2'] });
  const routes = [
    'Обзор → Новая операция → сохранение → Обзор или Операции',
    'Операции → Детали операции → Изменить → форма операции',
    'Обзор ↔ Аналитика; нижняя навигация доступна на основных экранах',
    'С любого основного экрана - центральная кнопка «Добавить»'
  ];
  routes.forEach((s, i) => {
    const y = 406 + i * 32;
    oval(map, 28, y + 7, 6, 6, { fill: C.accent });
    T(map, 42, y, 540, s, { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  });
  T(map, 28, 556, 552, 'После сохранения пользователь возвращается в список или обзор и видит обновлённые суммы.', { size: 12, weight: 500, lh: 17, color: C['ink-3'], wrap: true, h: 34 });
  return f;
}
