import { CATEGORIES, getCategory } from '../data/categories.js';
import { STARTING_BALANCE, PREV_EXPENSE, MONTH_HISTORY, DEFAULT_MONTH } from '../data/seed.js';

export const MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];

export function signedAmount(op) {
  return op.type === 'income' ? op.amount : -op.amount;
}

export function parseLocalDate(dateStr) {
  const [y, m, d] = String(dateStr).split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function formatMoney(value) {
  const abs = Math.abs(Number(value) || 0).toLocaleString('ru-RU').replace(/\u00A0/g, ' ');
  return abs + ' ₽';
}

export function formatSigned(value) {
  const n = Number(value) || 0;
  return (n < 0 ? '−' : '+') + formatMoney(n);
}

export function formatDateLong(dateStr) {
  const d = parseLocalDate(dateStr);
  return `${d.getDate()} ${MONTHS_GEN[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatShortDate(op) {
  const d = parseLocalDate(op.date);
  return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}, ${op.time || ''}`;
}

export function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function dayWord(dateStr) {
  const heading = dayHeading(dateStr);
  return heading.split(',')[0];
}

export function dayHeading(dateStr) {
  const d = parseLocalDate(dateStr);
  const today = startOfToday();
  const diff = Math.round((today - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000);
  if (diff === 0) return `Сегодня, ${d.getDate()} ${MONTHS_GEN[d.getMonth()]}`;
  if (diff === 1) return `Вчера, ${d.getDate()} ${MONTHS_GEN[d.getMonth()]}`;
  return `${d.getDate()} ${MONTHS_GEN[d.getMonth()]}`;
}

export function sortOperations(list) {
  return [...list].sort((a, b) => {
    const da = `${a.date}T${a.time || '00:00'}`;
    const db = `${b.date}T${b.time || '00:00'}`;
    if (da !== db) return db.localeCompare(da);
    return String(b.id).localeCompare(String(a.id));
  });
}

export function deriveStats(operations, categories = CATEGORIES, month) {
  const selected = month ? operations.filter(op => inMonth(op.date, month)) : operations;
  let income = 0;
  let expense = 0;
  for (const op of selected) {
    if (op.type === 'income') income += op.amount;
    else expense += op.amount;
  }
  const cats = categories.map(c => ({
    ...c,
    amount: selected.filter(o => o.type !== 'income' && o.category === c.id).reduce((s, o) => s + o.amount, 0)
  })).map(c => ({ ...c, share: expense ? c.amount / expense : 0, pct: expense ? Math.round((c.amount / expense) * 100) : 0 }));
  const left = income - expense;
  const change = expense - PREV_EXPENSE;
  return {
    income, expense, left,
    balance: STARTING_BALANCE + left,
    categories: cats,
    prevExpense: PREV_EXPENSE,
    expenseChange: Math.abs(change),
    expenseChangePct: Math.abs(Math.round((change / PREV_EXPENSE) * 100)),
    expenseBelowPrev: change <= 0
  };
}

function inMonth(value, month) {
  const date = String(value || '').slice(0, 7);
  return date.length === 7 && date === month;
}

// За демо-месяцы история фиксированная; текущий и последующие берут фактические суммы.
export function historyFromStats(stats, month = DEFAULT_MONTH) {
  const index = Number(month.slice(5, 7)) - 1;
  const previous = [...MONTH_HISTORY, { label: 'дек', income: stats.income / 1000, expense: stats.expense / 1000 }].slice(-6, -1);
  return [...previous, { label: MONTHS_SHORT[index], income: stats.income / 1000, expense: stats.expense / 1000 }];
}

export function filterOperations(operations, { query = '', type = 'all', category = 'all', month = '', categories = CATEGORIES } = {}) {
  const q = query.trim().toLowerCase();
  return sortOperations(operations.filter(op => {
    if (month && !inMonth(op.date, month)) return false;
    if (type !== 'all' && op.type !== type) return false;
    if (category !== 'all' && (op.type === 'income' || op.category !== category)) return false;
    if (!q) return true;
    return `${op.title} ${op.note || ''} ${getCategory(op.category, op.type, categories).label}`.toLowerCase().includes(q);
  }));
}

export function groupByDate(operations) {
  const groups = [];
  for (const op of operations) {
    const last = groups[groups.length - 1];
    if (last && last.date === op.date) last.items.push(op);
    else groups.push({ date: op.date, heading: dayHeading(op.date), items: [op] });
  }
  return groups;
}

export function validateOperation(values) {
  const errors = {};
  const raw = String(values.amount ?? '').replace(',', '.').trim();
  const amount = Number(raw);
  if (!raw) errors.amount = 'Укажите сумму';
  else if (!Number.isFinite(amount) || amount <= 0) errors.amount = 'Укажите сумму больше нуля';
  else if (amount > 999999999) errors.amount = 'Слишком большая сумма';
  if (values.type !== 'income' && !values.category) errors.category = 'Выберите категорию';
  if (!values.date) errors.date = 'Укажите дату';
  if (!values.time) errors.time = 'Укажите время';
  if ((values.note || '').length > 80) errors.note = 'Не больше 80 символов';
  return errors;
}

export function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Доброе утро, Анна';
  if (hour < 18) return 'Добрый день, Анна';
  return 'Добрый вечер, Анна';
}

export function todayInputValue() {
  const d = new Date();
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function timeInputValue() {
  const d = new Date();
  const pad = n => String(n).padStart(2, '0');
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
