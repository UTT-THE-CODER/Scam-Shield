import test from 'node:test';
import assert from 'node:assert/strict';
import { scanMessage, scanUrl } from '../services/detectionEngine.js';

const level = (m) => scanMessage(m).riskLevel;

test('scam messages', () => {
  assert.equal(level('URGENT: your account will be blocked. Share the OTP now.'), 'High');
  assert.equal(level('You have won a lottery! Pay a processing fee of Rs 500 at http://bit.ly/x1'), 'High');
  assert.equal(level('आपका खाता बंद हो जाएगा। तुरंत OTP बताएं।'), 'High');
  assert.equal(level('Please send OTP'), 'Medium');
});

test('genuine messages stay Low', () => {
  assert.equal(level('123456 is your OTP. Do not share your OTP with anyone.'), 'Low');
  assert.equal(level('Never share your OTP, PIN or password.'), 'Low');
  assert.equal(level('अपना OTP किसी को न बताएं।'), 'Low');
  assert.equal(level('Your parcel arrives today. Track it at https://amazon.in/orders'), 'Low');
});

test('a warning does not hide a later request', () => {
  assert.ok(scanMessage('Do not share it with others, send OTP to me').flagIds.includes('otp'));
});

test('duplicates count once and score caps at 100', () => {
  assert.equal(scanMessage('urgent urgent immediately').riskScore, 15);
  assert.equal(scanMessage('Urgent! You won a lottery. Send OTP and UPI PIN, enter password, pay fee, install app.apk').riskScore, 100);
});

test('URLs', () => {
  assert.deepEqual(scanUrl('https://onlinesbi.sbi/login').flagIds, []);
  for (const u of ['http://192.168.1.5/a', 'http://bit.ly/a', 'https://paypa1.com'])
    assert.deepEqual(scanUrl(u).flagIds, ['suspicious_url'], u);
  for (const u of ['javascript:alert(1)', 'file:///etc/passwd', 'data:text/html,x', 'hello'])
    assert.equal(scanUrl(u), null, u);
});

test('returns the phrases to highlight', () => {
  const { matches } = scanMessage('Urgent! Send OTP at http://bit.ly/a');
  assert.ok(matches.includes('Urgent') && matches.includes('http://bit.ly/a'));
});

test('several signs in one link raise the level', () => {
  assert.equal(scanUrl('http://192.0.2.10/login').riskLevel, 'Medium');
  assert.equal(scanUrl('http://sbi-kyc-verify-update.example/login').riskLevel, 'High');
});
