import assert from 'node:assert/strict';
import { test } from 'node:test';
import { handleInquiry, isRateLimited, validateInquiry } from './inquiry.js';

const valid = {
  name: 'Test Person',
  phone: '+91 98765 43210',
  email: '',
  event_type: 'Haldi / Mehndi',
  event_date: '',
  message: '',
};
const ok = async () => true;
const skipped = async () => false;
const fails = async () => {
  throw new Error('secret internal detail');
};

test('accepts a valid enquiry with optional fields empty', () => {
  assert.equal(validateInquiry(valid).error, undefined);
});

test('rejects invalid fields', () => {
  const bad = [
    { name: '' },
    { name: { $ne: 1 } },
    { phone: '123' },
    { phone: 'call me 9876543210' },
    { email: 'not-an-email' },
    { event_type: '' },
    { event_date: 'tomorrow' },
    { message: 'x'.repeat(2001) },
  ];
  for (const change of bad) {
    assert.ok(validateInquiry({ ...valid, ...change }).error, JSON.stringify(change).slice(0, 60));
  }
  assert.ok(validateInquiry(undefined).error);
});

test('removes line breaks from single-line fields', () => {
  const { inquiry } = validateInquiry({ ...valid, name: 'A\r\nBcc: x@y.z' });
  assert.equal(inquiry.name, 'A Bcc: x@y.z');
});

test('succeeds when either saving or emailing works', async () => {
  assert.equal((await handleInquiry(valid, 'a', { save: ok, email: fails })).status, 200);
  assert.equal((await handleInquiry(valid, 'a', { save: fails, email: ok })).status, 200);
});

test('fails without exposing internal errors when nothing works', async () => {
  const result = await handleInquiry(valid, 'b', { save: skipped, email: fails });
  assert.equal(result.status, 500);
  assert.doesNotMatch(result.body.detail, /secret/);
});

test('ignores bots that fill the hidden field', async () => {
  let called = false;
  const spy = async () => (called = true);
  const result = await handleInquiry({ ...valid, website: 'spam' }, 'c', { save: spy, email: spy });
  assert.equal(result.status, 200);
  assert.equal(called, false);
});

test('limits repeated enquiries and resets after the window', () => {
  for (let i = 0; i < 5; i++) assert.equal(isRateLimited('d', 1000), false);
  assert.equal(isRateLimited('d', 1000), true);
  assert.equal(isRateLimited('e', 1000), false);
  assert.equal(isRateLimited('d', 1000 + 10 * 60 * 1000), false);
});
