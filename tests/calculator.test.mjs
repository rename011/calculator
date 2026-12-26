import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(import.meta.dirname, '..');

function loadCalc() {
  const ctx = {};
  const src = fs.readFileSync(path.join(root, 'src/js/calculator.js'), 'utf8');
  vm.runInNewContext(`${src}\nthis.__exports = { calc, fmt, evalOp, pressInput };`, ctx);
  return ctx.__exports;
}

test('evalOp handles basic arithmetic and divide-by-zero', () => {
  const { evalOp, fmt } = loadCalc();
  assert.equal(evalOp(12, 8, '+'), 20);
  assert.equal(evalOp(12, 8, '-'), 4);
  assert.equal(evalOp(7, 6, '*'), 42);
  assert.equal(evalOp(15, 3, '/'), 5);
  assert.equal(fmt(evalOp(5, 0, '/')), 'Error');
});

test('pressInput computes sequential key presses accurately', () => {
  const { calc, pressInput } = loadCalc();
  ['2', '5', '+', '1', '7', '='].forEach((k) => pressInput(k));
  assert.equal(calc.value, '42');
  pressInput('NEG');
  assert.equal(calc.value, '-42');
  pressInput('AC');
  assert.equal(calc.value, '0');
});
