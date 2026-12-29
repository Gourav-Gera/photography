import assert from 'node:assert/strict';
import { test } from 'node:test';
import { validateInquiry } from './inquiry.js';
import { isValidEventDate, isValidPhone, todayInIndia } from './inquiryRules.js';

test('accepts Indian mobiles and foreign numbers with a country code', () => {
  for (const phone of [
    '9876543210',
    '98765 43210',
    '098765-43210',
    '919876543210',
    '+91 98765 43210',
    '+1 (415) 555-0132',
    '+971 50 123 4567',
  ]) {
    assert.ok(isValidPhone(phone), phone);
  }
});

test('refuses short, long and impossible phone numbers', () => {
  for (const phone of ['', '1234567', '987654321', '98765432101', '1234567890', '+91 12345 67890', '+123', '9876x43210']) {
    assert.equal(isValidPhone(phone), false, phone);
  }
});

test('refuses event dates in the past and days that do not exist', () => {
  const now = new Date('2026-12-29T10:00:00Z');
  assert.ok(isValidEventDate('2026-12-29', now));
  assert.ok(isValidEventDate('2027-02-14', now));
  for (const date of ['2026-12-28', '2027-02-31', '2027-13-01', '14-02-2027', '']) {
    assert.equal(isValidEventDate(date, now), false, date);
  }
});

test('uses the date in India, which starts before the date in UTC', () => {
  assert.equal(todayInIndia(new Date('2026-12-29T19:00:00Z')), '2026-12-30');
});

test('the server applies the same phone and date rules', () => {
  const inquiry = { name: 'Test Person', phone: '9876543210', event_type: 'Wedding' };
  assert.equal(validateInquiry(inquiry).error, undefined);
  assert.ok(validateInquiry({ ...inquiry, phone: '1234567' }).error);
  assert.ok(validateInquiry({ ...inquiry, event_date: '2020-01-01' }).error);
});
