import test from 'node:test';
import assert from 'node:assert/strict';
import { createContactHandler } from '../lib/contact-handler.mjs';
const config = { RESEND_API_KEY: 'test-key', MAIL_FROM: 'Schräder Fotografie <test@example.com>' };
const input = { email: 'klant@example.com', message: 'Een fotoshoot voor mijn hond, graag.' };
const request = (body = input, headers = {}) => new Request('https://example.com/api/contact', { method: 'POST', headers: { origin: 'https://example.com', 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) });
test('valid request sends to the fixed recipient with customer reply-to and literal message', async () => {
  let sent;
  const handler = createContactHandler({ fetcher: async (url, options) => { sent = { url, ...JSON.parse(options.body) }; return Response.json({ id: 'mail_123' }); } });
  const response = await handler(request({ ...input, message: '<b>Hallo</b>', to: 'attacker@example.com' }), config);
  assert.equal(response.status, 200);
  assert.equal(sent.url, 'https://api.resend.com/emails');
  assert.deepEqual(sent.to, ['jelleschrader@gmail.com']);
  assert.equal(sent.reply_to, input.email);
  assert.equal(sent.text, `E-mailadres: ${input.email}\n\n<b>Hallo</b>`);
  assert.equal(sent.html, undefined);
});
test('empty, invalid, oversized and spam submissions never send', async () => {
  let calls = 0;
  for (const body of [null, [], {}, { ...input, email: 'bad' }, { ...input, email: 'a@example.com\r\nBcc: other@example.com' }, { ...input, message: '  ' }, { ...input, message: 'x'.repeat(5001) }, { ...input, website: 'bot.example' }]) {
    const handler = createContactHandler({ fetcher: async () => { calls++; return Response.json({ id: 'mail' }); } });
    assert.equal((await handler(request(body), config)).status, 400);
  }
  assert.equal(calls, 0);
});
test('missing config fails honestly, cross-origin and oversized body are refused', async () => {
  const handler = createContactHandler({ fetcher: async () => { throw new Error('must not send'); } });
  const unavailable = await handler(request(), {});
  assert.equal(unavailable.status, 503);
  assert.doesNotMatch(await unavailable.text(), /jelleschrader@gmail\.com|mailto:/);
  assert.equal((await handler(request(input, { origin: 'https://evil.example' }), config)).status, 403);
  assert.equal((await handler(request(input, { 'content-type': 'text/plain' }), config)).status, 415);
  assert.equal((await handler(request({ ...input, message: 'x'.repeat(25000) }), config)).status, 413);
});
test('provider failures and timeouts never return success or expose private errors', async () => {
  for (const fetcher of [async () => Response.json({ error: 'secret provider detail' }, { status: 500 }), async () => Response.json({}), async () => { throw new Error('secret key detail'); }]) {
    const response = await createContactHandler({ fetcher })(request(), config);
    assert.equal(response.status, 502);
    assert.doesNotMatch(await response.text(), /secret/);
  }
});
test('per-isolate throttle limits bursts and expires after one minute', async () => {
  let time = 0;
  const handler = createContactHandler({ now: () => time, fetcher: async () => Response.json({ id: 'mail' }) });
  for (let i = 0; i < 5; i++) assert.equal((await handler(request(), config)).status, 200);
  assert.equal((await handler(request(), config)).status, 429);
  time = 60001;
  assert.equal((await handler(request(), config)).status, 200);
});
