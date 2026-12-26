// Демонстрационные данные макетов «Сальдо».
import { C } from './tokens.mjs';

export const DATA = {
  name: 'Анна',
  initials: 'А',
  month: 'Декабрь 2026',
  monthShort: 'Декабрь',
  balance: 127480,
  income: 96200,
  expense: 54720,
  left: 41480,
  prevExpense: 59500,
  diff: 4780,
  categories: [
    { id: 'housing', label: 'Жильё', amount: 18500, pct: 34, color: C['chart-1'], ink: C.accent, soft: C['accent-soft'], icon: 'home' },
    { id: 'food', label: 'Продукты', amount: 14260, pct: 26, color: C['chart-2'], ink: C['cyan-ink'], soft: C['cyan-soft'], icon: 'basket' },
    { id: 'transport', label: 'Транспорт', amount: 7850, pct: 14, color: C['chart-3'], ink: '#4A5DD8', soft: '#EEF0FF', icon: 'bus' },
    { id: 'cafe', label: 'Кафе', amount: 6400, pct: 12, color: C['chart-4'], ink: C.warning, soft: C['warning-soft'], icon: 'coffee' },
    { id: 'health', label: 'Здоровье', amount: 3900, pct: 7, color: C['chart-5'], ink: C.positive, soft: C['positive-soft'], icon: 'heart' },
    { id: 'fun', label: 'Развлечения', amount: 3810, pct: 7, color: C['chart-6'], ink: '#6A55B0', soft: '#F2EFFF', icon: 'film' }
  ],
  operations: [
    { id: 'op1', title: 'Продукты', note: 'Продукты на неделю', category: 'food', day: 'Сегодня', time: '12:40', shortDate: '26 дек, 12:40', amount: -2460, dayNumber: '26 декабря' },
    { id: 'op2', title: 'Кофейня', note: 'Завтрак', category: 'cafe', day: 'Сегодня', time: '09:15', shortDate: '26 дек, 09:15', amount: -390, dayNumber: '26 декабря' },
    { id: 'op3', title: 'Такси', note: 'Дорога на работу', category: 'transport', day: 'Сегодня', time: '08:20', shortDate: '26 дек, 08:20', amount: -540, dayNumber: '26 декабря' },
    { id: 'op4', title: 'Зарплата', note: 'Доход', category: 'income', day: 'Вчера', time: '18:00', shortDate: '25 дек, 18:00', amount: 68500, dayNumber: '25 декабря', icon: 'briefcase', soft: C['positive-soft'], ink: C.positive },
    { id: 'op5', title: 'Жильё', note: 'Квартира', category: 'housing', day: 'Вчера', time: '11:30', shortDate: '25 дек, 11:30', amount: -18500, dayNumber: '25 декабря' },
    { id: 'op6', title: 'Аптека', note: 'Витамины', category: 'health', day: 'Вчера', time: '16:45', shortDate: '25 дек, 16:45', amount: -1240, dayNumber: '25 декабря' },
    { id: 'op7', title: 'Кино', note: 'Вечерний сеанс', category: 'fun', day: '23 декабря', time: '20:30', shortDate: '23 дек, 20:30', amount: -700, dayNumber: '23 декабря' },
    { id: 'op8', title: 'Метро', note: 'Проезд', category: 'transport', day: '23 декабря', time: '08:45', shortDate: '23 дек, 08:45', amount: -80, dayNumber: '23 декабря' },
    { id: 'op9', title: 'Интернет', note: 'Домашний интернет', category: 'housing', day: '22 декабря', time: '10:00', shortDate: '22 дек, 10:00', amount: -690, dayNumber: '22 декабря' }
  ],
  months: ['июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
  incomeSeries: [84, 90, 87, 92, 94, 96.2],
  expenseSeries: [49, 52, 50, 56, 59.5, 54.7]
};

export function category(id) {
  return DATA.categories.find(c => c.id === id) || DATA.categories[0];
}

export function opIcon(op) {
  if (op.category === 'income') return { icon: op.icon || 'briefcase', ink: op.ink || C.positive, soft: op.soft || C['positive-soft'] };
  const c = category(op.category);
  return { icon: c.icon, ink: c.ink, soft: c.soft };
}

export function money(n) {
  const abs = Math.abs(n).toLocaleString('ru-RU').replace(/\u00A0/g, ' ');
  return abs + ' ₽';
}

export function signedMoney(n) {
  return (n < 0 ? '−' : '+') + money(n);
}
