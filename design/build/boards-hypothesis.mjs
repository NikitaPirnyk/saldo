// Лист гипотезы: до/после, улучшения, методика проверки.
import { C } from './tokens.mjs';
import { frame, T, rect, oval, line, icon, iconBadge, logo } from './primitives.mjs';
import { mobileBefore } from './screens-extra.mjs';
import { mobileOverview } from './screens-mobile.mjs';

export function hypothesisBoard() {
  const f = frame('Гипотеза · Главный экран до и после', 0, 0, 1440, 1080, { fill: C.bg, clip: true });
  f.slug = 'hypothesis-board';
  T(f, 48, 34, 800, 'САЛЬДО · ГИПОТЕЗА', { size: 12, weight: 600, lh: 16, ls: 1.15, color: C.accent });
  T(f, 48, 58, 1310, 'Гипотеза: главный экран помогает понять картину денег', { size: 36, weight: 700, lh: 44, ls: -0.6 });
  T(f, 48, 108, 1310, 'Исходный экран - плоский список операций. Проверяем, помогает ли обзор с балансом, итогами, категориями и быстрыми действиями быстрее сориентироваться.', { size: 14, weight: 500, lh: 20, color: C['ink-2'] });
  T(f, 48, 146, 300, 'ДО · ВАРИАНТ А', { size: 12.5, weight: 700, lh: 17, ls: 0.5, color: C['ink-2'] });
  T(f, 462, 146, 300, 'ПОСЛЕ · ВАРИАНТ Б', { size: 12.5, weight: 700, lh: 17, ls: 0.5, color: C.accent });
  const before = mobileBefore(); before.x = 48; before.y = 176; f.children.push(before);
  const after = mobileOverview(); after.x = 462; after.y = 176; f.children.push(after);

  const panel = frame('Что улучшали и как проверить', 884, 176, 508, 844, { fill: C.surface, radius: 24, border: C.border, shadow: 'card' }); f.children.push(panel);
  T(panel, 28, 22, 300, 'Что улучшали', { size: 20, weight: 600, lh: 26 });
  T(panel, 28, 50, 452, 'Исходный экран показывает только список операций.', { size: 12.5, weight: 500, lh: 17, color: C['ink-2'] });
  const improvements = [
    ['Баланс - на первом плане', 'Главная сумма отвечает на вопрос «сколько у меня есть?» ещё до списка операций.'],
    ['Итоги месяца без подсчётов', 'Доходы и расходы стоят рядом с балансом.'],
    ['Видно структуру трат', 'Круговая диаграмма и легенда показывают крупнейшие категории.'],
    ['Действие - в один тап', 'Расход, доход, аналитика и операции доступны с главного экрана.']
  ];
  improvements.forEach(([title, desc], i) => {
    const y = 82 + i * 78;
    oval(panel, 28, y, 28, 28, { fill: C['accent-soft'] });
    T(panel, 28, y + 5, 28, String(i + 1), { size: 12, weight: 600, lh: 17, color: C.accent, align: 'center' });
    T(panel, 68, y - 1, 412, title, { size: 14.5, weight: 600, lh: 19 });
    T(panel, 68, y + 23, 412, desc, { size: 12.5, weight: 500, lh: 17, color: C['ink-2'], wrap: true, h: 36 });
  });
  line(panel, 28, 396, 452, '#EDF1F7');
  T(panel, 28, 410, 300, 'ГИПОТЕЗА', { size: 12, weight: 600, lh: 16, ls: 0.9, color: C.accent });
  T(panel, 28, 432, 452, 'Если заменить плоский список обзором с балансом, итогами месяца, структурой трат и быстрыми действиями, пользователь быстрее поймёт финансовое положение и дойдёт до нужного действия.', { size: 14, weight: 500, lh: 20, wrap: true, h: 80 });
  T(panel, 28, 526, 300, 'КАК ПРОВЕРИТЬ', { size: 12, weight: 600, lh: 16, ls: 0.9, color: C.accent });
  const checks = [
    'Показать оба варианта и дать три задачи: назвать баланс, найти самую большую категорию расходов, добавить расход.',
    'Сравнить время выполнения, число ошибок, оценку 1-10 и выбор варианта.',
    'Проверить, понимает ли человек, куда ушли деньги, без подсказки.'
  ];
  checks.forEach((s, i) => {
    const y = 552 + i * 46;
    oval(panel, 28, y + 6, 6, 6, { fill: C.accent });
    T(panel, 42, y, 438, s, { size: 12.5, weight: 500, lh: 17, color: C['ink-2'], wrap: true, h: 34 });
  });
  T(panel, 28, 696, 452, 'Критерии: время · точность · уверенность · предпочтение', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });
  line(panel, 28, 722, 452, '#EDF1F7');
  T(panel, 28, 736, 300, 'СТАТУС ПРОВЕРКИ', { size: 12, weight: 600, lh: 16, ls: 0.9, color: C['ink-2'] });
  const badge = frame('Статус проверки', 28, 760, 452, 34, { fill: C['warning-soft'], radius: 12 }); panel.children.push(badge);
  T(badge, 12, 8, 428, 'Гипотеза сформулирована · опрос ещё не проводился', { size: 12.5, weight: 600, lh: 17, color: C.warning });
  T(panel, 28, 808, 452, 'Не выдаём проектную гипотезу за результат исследования.', { size: 11.5, weight: 500, lh: 15, color: C['ink-3'] });

  T(f, 48, 1040, 1300, 'Скриншоты «до» и «после» - часть дизайн-файла. Проверка гипотезы запланирована, данные не собраны.', { size: 12, weight: 500, lh: 16, color: C['ink-3'] });
  return f;
}
