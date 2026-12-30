import test from 'node:test';
import assert from 'node:assert/strict';
import { redact } from '../utils/redact.js';
import { explain } from '../services/aiExplanation.js';
import { scanMessage } from '../services/detectionEngine.js';

test('secrets are masked', () => {
  const out = redact('OTP is 482913, password: Hunter2, call 98765 43210, a@b.com');
  for (const secret of ['482913', 'Hunter2', '43210', 'a@b.com']) assert.ok(!out.includes(secret), secret);
});

test('AI success, masking and fallback', async () => {
  Object.assign(process.env, { AI_API_KEY: 'x', AI_BASE_URL: 'http://ai.test', AI_MODEL: 'm' });
  const scan = scanMessage('Send OTP 123456');
  let sent;
  globalThis.fetch = async (url, opts) => {
    sent = opts.body;
    return { ok: true, json: async () => ({ choices: [{ message: { content: 'Because.' } }] }) };
  };
  assert.equal((await explain('Send OTP 123456', scan, 'en')).explanation, 'Because.');
  assert.ok(!sent.includes('123456'));
  globalThis.fetch = async () => { throw new Error('offline'); };
  const failed = await explain('Send OTP', scan, 'hi');
  assert.equal(failed.aiUsed, false);
  assert.match(failed.explanation, /संकेत/);
});
