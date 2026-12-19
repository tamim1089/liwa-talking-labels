// Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { dirhams, lessons, ROUND, scoreAnswer, stallRound } from './public/lessons.mjs';

function checkQuestion(question) {
  assert.equal(question.options.length, 3);
  for (const language of [0, 1]) {
    assert.equal(new Set(question.options.map((option) => option[language])).size, 3);
    for (const field of ['situation', 'prompt', 'explanation', 'say']) assert.ok(question[field][language]);
  }
  question.why.forEach((why, index) => {
    if (scoreAnswer(question, index)) assert.equal(why, null);
    else assert.ok(why[0] && why[1]);
  });
}

test('every lesson has a full round of complete questions', () => {
  for (const lesson of lessons) {
    const round = lesson.round();
    assert.equal(round.length, ROUND);
    round.forEach(checkQuestion);
  }
});

test('2,000 generated stall rounds give the right change', () => {
  const words = { two: 2, three: 3, four: 4 };
  for (let run = 0; run < 2000; run += 1) {
    for (const question of stallRound(true)) {
      checkQuestion(question);
      const [, quantity, price, paid] = question.situation[0].match(/buys (\w+) items at AED (\d+) each and hands you AED (\d+)/);
      assert.equal(question.options[question.correct][0], `AED ${paid - words[quantity] * price}`);
    }
  }
});

test('Arabic noun follows the number', () => {
  assert.deepEqual([5, 12, 100, 105, 200].map((amount) => dirhams(amount)[1]),
    ['٥ دراهم', '١٢ درهماً', '١٠٠ درهم', '١٠٥ دراهم', '٢٠٠ درهم']);
});

test('an answer outside the options is rejected', () => {
  assert.throws(() => scoreAnswer(stallRound()[0], 3), RangeError);
});
