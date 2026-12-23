// Live chat backend for the MSN window.
// HTTP:  GET /ping            -> "ok" (wakes a sleeping free-tier server)
//        GET /chat/getchat/   -> { chat: [...] } recent messages
// WebSocket (same host): sends { key } on connect and { count } when people join or leave,
// relays { ring: true } nudges, and stores and broadcasts { name, chat, date } messages.
import http from 'node:http';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { WebSocketServer } from 'ws';

const PORT = Number(process.env.PORT || 8080);
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';
const HISTORY_FILE = process.env.HISTORY_FILE || '';
const MAX_HISTORY = Number(process.env.MAX_HISTORY || 200);
const MAX_LEN = 300;
const MIN_GAP_MS = 3000;

let history = [];
if (HISTORY_FILE && fs.existsSync(HISTORY_FILE)) {
  try { history = JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf8')); } catch { history = []; }
}
function saveHistory() {
  if (!HISTORY_FILE) return;
  fs.writeFile(HISTORY_FILE, JSON.stringify(history), () => {});
}

function headers(extra = {}) {
  return {
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Headers': 'Content-Type, Access-Control-Allow-Origin',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    ...extra,
  };
}

const server = http.createServer((req, res) => {
  const path = (req.url || '/').split('?')[0];
  if (req.method === 'OPTIONS') { res.writeHead(204, headers()); return res.end(); }
  if (req.method === 'GET' && path === '/ping') {
    res.writeHead(200, headers({ 'Content-Type': 'text/plain' }));
    return res.end('ok');
  }
  if (req.method === 'GET' && (path === '/chat/getchat' || path === '/chat/getchat/')) {
    res.writeHead(200, headers({ 'Content-Type': 'application/json' }));
    return res.end(JSON.stringify({ chat: history }));
  }
  res.writeHead(404, headers({ 'Content-Type': 'text/plain' }));
  res.end('not found');
});

const wss = new WebSocketServer({ server, maxPayload: 4096 });

function broadcast(obj, except) {
  const msg = JSON.stringify(obj);
  for (const client of wss.clients) {
    if (client !== except && client.readyState === 1) client.send(msg);
  }
}
function sendCount() { broadcast({ count: wss.clients.size }); }

function clean(text, max) {
  return String(text ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
}

wss.on('connection', (ws) => {
  ws.key = crypto.randomUUID();
  ws.lastSent = 0;
  ws.send(JSON.stringify({ key: ws.key }));
  sendCount();

  ws.on('message', (raw) => {
    let data;
    try { data = JSON.parse(raw.toString()); } catch { return; }
    if (!data || typeof data !== 'object') return;

    if (data.ring) { broadcast({ ring: true }, ws); return; }

    const chat = clean(data.chat, MAX_LEN);
    if (!chat) return;
    const now = Date.now();
    if (now - ws.lastSent < MIN_GAP_MS) return;
    ws.lastSent = now;

    const entry = {
      name: clean(data.name, 30) || 'Anonymous',
      chat,
      date: new Date(now).toISOString(),
    };
    history.push(entry);
    if (history.length > MAX_HISTORY) history = history.slice(-MAX_HISTORY);
    saveHistory();
    broadcast(entry);
  });

  ws.on('close', sendCount);
});

server.listen(PORT, () => console.log(`chat server on :${PORT}`));
