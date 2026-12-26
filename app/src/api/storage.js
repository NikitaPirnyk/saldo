// Локальное хранилище: IndexedDB как основной слой, localStorage - резерв и быстрый снимок.
const DB_NAME = 'saldo-finance-db';
const STORE = 'kv';
const LS_KEYS = {
  transactions: 'saldo.transactions.v1',
  categories: 'saldo.categories.v1'
};
let dbPromise = null;

function openDb() {
  if (typeof indexedDB === 'undefined') return Promise.reject(new Error('IndexedDB недоступна'));
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE); };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('Не удалось открыть IndexedDB'));
    });
  }
  return dbPromise;
}

async function idbGet(key) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readonly');
    const req = tx.objectStore(STORE).get(key);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function idbSet(key, value) {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function readValue(key) {
  try {
    const value = await idbGet(key);
    if (value !== undefined) return value;
  } catch (e) { /* переходим к localStorage */ }
  try {
    const raw = localStorage.getItem(LS_KEYS[key]);
    if (raw !== null) {
      const parsed = JSON.parse(raw);
      try { await idbSet(key, parsed); } catch (e) { /* не критично */ }
      return parsed;
    }
  } catch (e) { /* нет доступа к localStorage */ }
  return undefined;
}

async function writeValue(key, value) {
  let saved = false;
  try { localStorage.setItem(LS_KEYS[key], JSON.stringify(value)); saved = true; } catch (e) { /* IndexedDB ниже */ }
  try { await idbSet(key, value); saved = true; } catch (e) { /* localStorage выше */ }
  if (!saved) throw new Error('Не удалось сохранить данные в браузере');
}

export function readTransactions() { return readValue('transactions'); }
export function writeTransactions(rows) { return writeValue('transactions', rows); }
export function readCategories() { return readValue('categories'); }
export function writeCategories(rows) { return writeValue('categories', rows); }
