// Starts the server on a spare port and checks ping, history, key, count and message relay.
import { spawn } from 'node:child_process';
import WebSocket from 'ws';
import assert from 'node:assert';

const PORT = 18080 + Math.floor(Math.random() * 1000);
const proc = spawn(process.execPath, ['server.js'], { env: { ...process.env, PORT: String(PORT) }, stdio: 'pipe' });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const base = `http://127.0.0.1:${PORT}`;

function open() {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(`ws://127.0.0.1:${PORT}`);
    ws.got = [];
    ws.on('message', (m) => ws.got.push(JSON.parse(m.toString())));
    ws.on('open', () => resolve(ws));
    ws.on('error', reject);
  });
}

try {
  await wait(600);
  assert.equal(await (await fetch(`${base}/ping`)).text(), 'ok');
  assert.deepEqual(await (await fetch(`${base}/chat/getchat/`)).json(), { chat: [] });

  const a = await open();
  const b = await open();
  await wait(200);
  assert.ok(a.got.some((m) => m.key), 'key sent on connect');
  assert.ok(b.got.some((m) => m.count === 2), 'online count sent');

  a.send(JSON.stringify({ name: 'Tester', chat: 'hello there' }));
  a.send(JSON.stringify({ name: 'Tester', chat: 'too fast' }));
  b.send(JSON.stringify({ ring: true }));
  await wait(300);
  assert.ok(b.got.some((m) => m.chat === 'hello there' && m.name === 'Tester' && m.date), 'message relayed');
  assert.ok(!b.got.some((m) => m.chat === 'too fast'), 'rate limit holds');
  assert.ok(a.got.some((m) => m.ring), 'nudge relayed');
  assert.ok(!b.got.some((m) => m.ring), 'nudge not echoed to sender');

  const hist = await (await fetch(`${base}/chat/getchat/`)).json();
  assert.equal(hist.chat.length, 1);
  a.close(); b.close();
  console.log('chat server tests passed');
} finally {
  proc.kill();
}
