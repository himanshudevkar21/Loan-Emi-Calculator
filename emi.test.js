import test from 'node:test';
import assert from 'node:assert/strict';
import { validate, calculateEmi } from './src/emi.js';

test('standard loan', () => {
  const { emi } = calculateEmi(500000, 10.5, 60);
  assert.equal(Math.round(emi), 10747);
});

test('zero interest', () => {
  const r = calculateEmi(120000, 0, 12);
  assert.equal(r.emi, 10000);
  assert.equal(r.totalInterest, 0);
});

test('validation', () => {
  assert.equal(validate('amount', '5,00,000'), '');
  for (const bad of ['', 'abc', '-5', '999']) assert.notEqual(validate('amount', bad), '');
  assert.notEqual(validate('years', '2.5'), '');
  assert.notEqual(validate('rate', '51'), '');
});
