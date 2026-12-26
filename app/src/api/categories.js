import { cloneDefaultCategories, paletteFor } from '../data/categories.js';
import { readCategories, writeCategories } from './storage.js';

const API_URL = String(import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

function checkSimulatedError() {
  let simulate = false;
  try { simulate = typeof localStorage !== 'undefined' && localStorage.getItem('saldo.simulateError') === '1'; } catch (e) { /* приватный режим */ }
  if (simulate) throw new Error('Не удалось подключиться к хранилищу');
}

async function request(path, options = {}) {
  const response = await fetch(API_URL + path, { ...options, headers: { 'Content-Type': 'application/json', ...(options.headers || {}) } });
  if (!response.ok) throw new Error('Сервер вернул ошибку ' + response.status);
  if (response.status === 204) return null;
  return response.json();
}

function validateRows(rows) {
  if (!Array.isArray(rows)) throw new Error('Повреждённые данные категорий');
  return rows;
}

async function readRaw() {
  const stored = await readCategories();
  if (stored === undefined) {
    const seed = cloneDefaultCategories();
    await writeCategories(seed);
    return seed;
  }
  return validateRows(stored);
}

function newId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return 'cat-' + crypto.randomUUID();
  return 'cat-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
}

export async function listCategories() {
  await wait(260);
  checkSimulatedError();
  if (API_URL) return validateRows(await request('/categories'));
  return readRaw();
}

export async function createCategory(input) {
  await wait(220);
  checkSimulatedError();
  const palette = paletteFor(input.paletteId);
  const category = {
    id: newId(),
    label: String(input.label || '').trim(),
    paletteId: palette.id,
    color: palette.color,
    ink: palette.ink,
    soft: palette.soft,
    icon: input.icon,
    custom: true
  };
  if (API_URL) return request('/categories', { method: 'POST', body: JSON.stringify(category) });
  const rows = await readRaw();
  rows.push(category);
  await writeCategories(rows);
  return category;
}
