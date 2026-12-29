import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanState, formatTime, mergeAttempts, secondsLeft, shuffle } from '../src/utils/helpers.js';

test('formatTime formats seconds into mm:ss', () => {
  assert.equal(formatTime(0), '00:00');
  assert.equal(formatTime(59), '00:59');
  assert.equal(formatTime(60), '01:00');
  assert.equal(formatTime(125), '02:05');
  assert.equal(formatTime(3600), '60:00');
});

test('formatTime handles invalid inputs gracefully', () => {
  assert.equal(formatTime(-10), '00:00');
  assert.equal(formatTime(NaN), '00:00');
  assert.equal(formatTime(null), '00:00');
});

test('shuffle preserves elements and length', () => {
  const input = [1, 2, 3, 4, 5];
  const result = shuffle(input);

  assert.equal(result.length, input.length);
  assert.deepEqual([...result].sort((a, b) => a - b), input);
  assert.notEqual(result, input);
});

test('shuffle handles empty and single-element arrays', () => {
  assert.deepEqual(shuffle([]), []);
  assert.deepEqual(shuffle([42]), [42]);
});

test('cleanState replaces fields of the wrong type', () => {
  const defaults = { answers: {}, bookmarks: [], review: [], attempts: [], theme: 'light' };
  assert.deepEqual(cleanState({ answers: null, bookmarks: 'x', attempts: {}, theme: 'dark' }, defaults), { ...defaults, theme: 'dark' });
  const good = { answers: { 1: 2 }, bookmarks: [1], review: [2], attempts: [{ id: 1 }], theme: 'dark' };
  assert.deepEqual(cleanState(good, defaults), good);
});

test('mergeAttempts adds imported attempts once, newest first', () => {
  const attempt = (id) => ({ id, score: 1, total: 2, attempted: 2, accuracy: 50 });
  assert.deepEqual(mergeAttempts([attempt(3)], [attempt(1), attempt(3), null, { id: 'x' }]).map((item) => item.id), [3, 1]);
  assert.deepEqual(mergeAttempts([attempt(3)], undefined), [attempt(3)]);
  assert.equal(mergeAttempts([], Array.from({ length: 15 }, (_, id) => attempt(id))).length, 10);
});

test('secondsLeft follows the clock and stops at zero', () => {
  assert.equal(secondsLeft(60000, 0), 60);
  assert.equal(secondsLeft(60000, 45500), 15);
  assert.equal(secondsLeft(60000, 90000), 0);
});
