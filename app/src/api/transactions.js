import { cloneSeed } from '../data/seed.js';
import { readTransactions, writeTransactions } from './storage.js';

const API_URL = String(import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

export function isRemoteMode() {
  return Boolean(API_URL);
}

function checkSimulatedError() {
  let simulate = false;
  try { simulate = typeof localStorage !== 'undefined' && localStorage.getItem('saldo.simulateError') === '1'; } catch (e) { /* приватный режим */ }
  if (simulate) throw new Error('Не удалось подключиться к хранилищу');
}

async function request(path, options = {}) {
  const response = await fetch(API_URL + path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
  });
  if (!response.ok) throw new Error('Сервер вернул ошибку ' + response.status);
  if (response.status === 204) return null;
  return response.json();
}

function validateRows(rows) {
  if (!Array.isArray(rows)) throw new Error('Повреждённые данные операций');
  return rows;
}

async function readRaw() {
  const stored = await readTransactions();
  if (stored === undefined) {
    const seed = cloneSeed();
    await writeTransactions(seed);
    return seed;
  }
  return validateRows(stored);
}

function newId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return 'op-' + crypto.randomUUID();
  return 'op-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
}

export async function listTransactions() {
  await wait(320);
  checkSimulatedError();
  if (API_URL) return validateRows(await request('/transactions'));
  return readRaw();
}

export async function createTransaction(input) {
  await wait(260);
  checkSimulatedError();
  if (API_URL) return request('/transactions', { method: 'POST', body: JSON.stringify(input) });
  const rows = await readRaw();
  const op = { ...input, id: newId(), createdAt: Date.now() };
  rows.push(op);
  await writeTransactions(rows);
  return op;
}

export async function updateTransaction(id, input) {
  await wait(240);
  checkSimulatedError();
  if (API_URL) return request('/transactions/' + encodeURIComponent(id), { method: 'PUT', body: JSON.stringify(input) });
  const rows = await readRaw();
  const index = rows.findIndex(op => op.id === id);
  if (index === -1) throw new Error('Операция не найдена');
  const updated = { ...rows[index], ...input, id };
  rows[index] = updated;
  await writeTransactions(rows);
  return updated;
}

export async function deleteTransaction(id) {
  await wait(220);
  checkSimulatedError();
  if (API_URL) { await request('/transactions/' + encodeURIComponent(id), { method: 'DELETE' }); return true; }
  const rows = await readRaw();
  const next = rows.filter(op => op.id !== id);
  if (next.length === rows.length) throw new Error('Операция не найдена');
  await writeTransactions(next);
  return true;
}

export async function resetDemoData() {
  await wait(280);
  checkSimulatedError();
  if (API_URL) return request('/reset', { method: 'POST' });
  const seed = cloneSeed();
  await writeTransactions(seed);
  return seed;
}

export async function clearTransactions() {
  await wait(140);
  if (API_URL) return request('/transactions', { method: 'DELETE' });
  await writeTransactions([]);
  return [];
}
