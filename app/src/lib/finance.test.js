import { describe, expect, it } from 'vitest';
import { DEFAULT_MONTH, SEED_OPERATIONS } from '../data/seed.js';
import { CATEGORIES, CATEGORY_ICON_NAMES, CATEGORY_PALETTE, cloneDefaultCategories } from '../data/categories.js';
import {
  deriveStats, filterOperations, validateOperation, formatMoney, formatSigned,
  groupByDate, sortOperations, historyFromStats
} from './finance.js';

describe('Сальдо: финансовая логика', () => {
  it('считает доходы, расходы, остаток и баланс по демо-данным', () => {
    const stats = deriveStats(SEED_OPERATIONS);
    expect(stats.income).toBe(96200);
    expect(stats.expense).toBe(54720);
    expect(stats.left).toBe(41480);
    expect(stats.balance).toBe(127480);
    expect(stats.categories.reduce((sum, c) => sum + c.amount, 0)).toBe(54720);
  });

  it('сортирует операции от новых к старым', () => {
    const sorted = sortOperations(SEED_OPERATIONS);
    expect(sorted[0].id).toBe('op1');
    expect(sorted[0].date).toBe('2026-12-26');
    expect(sorted.length).toBe(32);
  });

  it('фильтрует по типу, категории и поиску', () => {
    expect(filterOperations(SEED_OPERATIONS, { type: 'income' }).length).toBe(4);
    expect(filterOperations(SEED_OPERATIONS, { type: 'expense', category: 'food' }).length).toBe(5);
    expect(filterOperations(SEED_OPERATIONS, { query: 'такси' }).length).toBe(3);
    expect(filterOperations(SEED_OPERATIONS, { query: 'такси', type: 'income' }).length).toBe(0);
  });

  it('фильтрует по календарному месяцу и сочетает месяц с остальными фильтрами', () => {
    expect(filterOperations(SEED_OPERATIONS, { month: '2026-12' })).toHaveLength(32);
    expect(filterOperations(SEED_OPERATIONS, { month: '2026-11' })).toEqual([]);
    expect(filterOperations(SEED_OPERATIONS, { month: '2026-12', query: 'такси' })).toHaveLength(3);
    expect(filterOperations(SEED_OPERATIONS, { month: '2026-12', type: 'expense', category: 'food' })).toHaveLength(5);
    const mixed = [
      ...SEED_OPERATIONS,
      { id: 'nov', type: 'income', amount: 20000, date: '2026-11-30', time: '23:59' },
      { id: 'jan', type: 'expense', amount: 150, date: '2027-01-01', time: '00:00' },
      { id: 'dec-prev-year', type: 'expense', amount: 100, date: '2025-12-26', time: '12:00' }
    ];
    expect(filterOperations(mixed, { month: '2026-12' })).toHaveLength(32);
    expect(filterOperations(mixed, { month: '2026-11' }).map(op => op.id)).toEqual(['nov']);
    expect(filterOperations(mixed, { month: '2027-01' }).map(op => op.id)).toEqual(['jan']);
    expect(filterOperations(mixed, { month: '2025-12' }).map(op => op.id)).toEqual(['dec-prev-year']);
    expect(filterOperations(mixed, { query: 'такси', month: '2027-01' })).toEqual([]);
  });

  it('группирует операции по дате', () => {
    const groups = groupByDate(sortOperations(SEED_OPERATIONS));
    expect(groups[0].date).toBe('2026-12-26');
    expect(groups[0].items.length).toBe(3);
    expect(groups.length).toBeGreaterThan(5);
  });

  it('валидирует сумму, категорию, дату и комментарий', () => {
    const errors = validateOperation({ type: 'expense', amount: '', category: '', date: '', time: '', note: '' });
    expect(errors.amount).toBeTruthy();
    expect(errors.category).toBeTruthy();
    expect(errors.date).toBeTruthy();
    expect(errors.time).toBeTruthy();
    expect(validateOperation({ type: 'expense', amount: '2460', category: 'food', date: '2026-12-26', time: '12:40', note: 'Продукты' })).toEqual({});
    expect(validateOperation({ type: 'income', amount: '1000', category: '', date: '2026-12-26', time: '12:40', note: '' })).toEqual({});
  });

  it('форматирует рубли и историю месяцев', () => {
    expect(formatMoney(127480)).toBe('127 480 ₽');
    expect(formatSigned(-2460)).toBe('−2 460 ₽');
    const history = historyFromStats(deriveStats(SEED_OPERATIONS));
    expect(history.at(-1)).toEqual({ label: 'дек', income: 96.2, expense: 54.72 });
  });

  it('сохраняет прежние итоги декабря при данных прошлых месяцев и пересчитывает выбранный месяц', () => {
    const data = [
      ...SEED_OPERATIONS,
      { id: 'nov', type: 'income', amount: 5000, date: '2026-11-30' },
      { id: 'oct', type: 'expense', amount: 700, category: 'food', date: '2026-10-01' },
      { id: 'dec-incoming', type: 'income', amount: 25000, date: '2026-12-01' }
    ];
    const december = deriveStats(data, CATEGORIES, DEFAULT_MONTH);
    expect([december.balance, december.left, december.income, december.expense]).toEqual([152480, 66480, 121200, 54720]);
    expect(historyFromStats(december, DEFAULT_MONTH).at(-1)).toEqual({ label: 'дек', income: 121.2, expense: 54.72 });
    expect(historyFromStats(december).at(-1)).toEqual({ label: 'дек', income: 121.2, expense: 54.72 });
    expect(deriveStats(SEED_OPERATIONS).income).toBe(96200);
    const november = deriveStats(data, CATEGORIES, '2026-11');
    expect([november.income, november.expense, november.left, november.balance]).toEqual([5000, 0, 5000, 91000]);
    expect(historyFromStats(november, '2026-11').map(item => item.label)).toHaveLength(6);
    expect(historyFromStats(november, '2026-11').at(-1)).toEqual({ label: 'ноя', income: 5, expense: 0 });
    const october = deriveStats(data, CATEGORIES, '2026-10');
    expect([october.income, october.expense, october.left, october.balance]).toEqual([0, 700, -700, 85300]);
    expect(october.categories.find(c => c.id === 'food').amount).toBe(700);
    expect(historyFromStats(october, '2026-10').at(-1)).toEqual({ label: 'окт', income: 0, expense: .7 });
    const empty = deriveStats(data, CATEGORIES, '2025-01');
    expect([empty.income, empty.expense, empty.left, empty.balance]).toEqual([0, 0, 0, 86000]);
    expect(empty.categories.every(c => c.amount === 0)).toBe(true);
    expect(historyFromStats(empty, '2025-01').at(-1)).toEqual({ label: 'янв', income: 0, expense: 0 });
  });

  it('поддерживает свои категории: 32 иконки, палитра и расчёт по новому id', () => {
    expect(CATEGORY_ICON_NAMES).toHaveLength(32);
    expect(CATEGORY_PALETTE).toHaveLength(8);
    expect(CATEGORIES).toHaveLength(6);
    const custom = { id: 'cat-travel', label: 'Путешествия', icon: 'plane', color: '#7C67C5', ink: '#6A55B0', soft: '#F2EFFF', custom: true };
    const categories = [...cloneDefaultCategories(), custom];
    const operations = [...SEED_OPERATIONS, { id: 'op-x', type: 'expense', amount: 1200, category: 'cat-travel', title: 'Билет', date: '2026-12-26', time: '18:45', note: '' }];
    const stats = deriveStats(operations, categories);
    expect(stats.expense).toBe(54720 + 1200);
    const travel = stats.categories.find(c => c.id === 'cat-travel');
    expect(travel.amount).toBe(1200);
    expect(travel.color).toBe('#7C67C5');
    expect(filterOperations(operations, { category: 'cat-travel', categories }).length).toBe(1);
  });
});
