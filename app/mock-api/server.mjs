// Простой REST API для локальной проверки режима VITE_API_URL.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { cloneSeed } from '../src/data/seed.js';

const PORT = Number(process.env.PORT) || 3001;
const DB_PATH = path.join(import.meta.dirname, 'db.json');

function load() {
  if (!fs.existsSync(DB_PATH)) { const seed = cloneSeed(); save(seed); return seed; }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}
function save(rows) { fs.writeFileSync(DB_PATH, JSON.stringify(rows, null, 2)); }
function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS' });
  res.end(JSON.stringify(body));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => { raw += chunk; });
    req.on('end', () => { try { resolve(raw ? JSON.parse(raw) : {}); } catch (e) { reject(e); } });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, null);
  const url = new URL(req.url, 'http://localhost');
  const isList = url.pathname === '/api/transactions';
  const match = url.pathname.match(/^\/api\/transactions\/([^/]+)$/);
  try {
    if (url.pathname === '/api/reset' && req.method === 'POST') { const seed = cloneSeed(); save(seed); return send(res, 200, seed); }
    if (isList && req.method === 'GET') return send(res, 200, load());
    if (isList && req.method === 'POST') { const input = await readBody(req); const rows = load(); const op = { ...input, id: 'op-' + randomUUID(), createdAt: Date.now() }; rows.push(op); save(rows); return send(res, 201, op); }
    if (isList && req.method === 'DELETE') { save([]); return send(res, 200, []); }
    if (match) {
      const id = decodeURIComponent(match[1]);
      const rows = load();
      const index = rows.findIndex(op => op.id === id);
      if (index === -1) return send(res, 404, { error: 'Операция не найдена' });
      if (req.method === 'GET') return send(res, 200, rows[index]);
      if (req.method === 'PUT') { const input = await readBody(req); rows[index] = { ...rows[index], ...input, id }; save(rows); return send(res, 200, rows[index]); }
      if (req.method === 'DELETE') { rows.splice(index, 1); save(rows); res.writeHead(204, { 'Access-Control-Allow-Origin': '*' }); return res.end(); }
    }
    return send(res, 404, { error: 'Маршрут не найден' });
  } catch (error) {
    return send(res, 400, { error: 'Некорректный запрос', details: error.message });
  }
});
server.listen(PORT, '127.0.0.1', () => console.log(`Сальдо API: http://127.0.0.1:${PORT}/api/transactions`));
