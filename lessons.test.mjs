// Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { dirhams, giveBack, lessons, priceRound, ROUND, scoreAnswer, stallRound } from './public/lessons.mjs';
import { firstGood, unsupported } from './functions/_ai.mjs';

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

test('every price from 1 to 400 gets correct change sums', () => {
  for (let price = 1; price <= 400; price += 1) {
    const round = priceRound(price);
    assert.ok(round.length >= 1, `no sum for ${price}`);
    round.forEach((question) => {
      const quantity = { two: 2, three: 3, four: 4 }[question.situation[0].match(/buys (\w+)/)[1]];
      checkQuestion(question);
      const paid = Number(question.situation[0].match(/hands you AED (\d+)/)[1]);
      assert.equal(question.options[question.correct][0], `AED ${paid - quantity * price}`);
    });
  }
});

test('claims and numbers the seller never confirmed are caught', () => {
  const facts = { name: 'Dates', price: 25, maker: 'my uncle', inside: '' };
  assert.deepEqual(unsupported('These are dates. They are AED 25.', facts), []);
  assert.deepEqual(unsupported('Fresh local dates for AED 20.', facts), ['Fresh', 'local', '20']);
  assert.deepEqual(unsupported('From our family farm.', { ...facts, maker: 'our family farm' }), []);
});

test('a failed or slow model hands over to the next one', async () => {
  const fail = () => Promise.reject(new Error('down'));
  const slow = () => new Promise((resolve) => setTimeout(resolve, 200, 'slow'));
  assert.equal(await firstGood([fail, async () => 'backup']), 'backup');
  assert.equal(await firstGood([slow, async () => 'backup'], 20), 'backup');
  await assert.rejects(firstGood([fail, fail]), /down/);
});

test('live change adds up for every total and payment', () => {
  for (let total = 1; total <= 1000; total += 7) {
    for (const paid of [20, 50, 100, 150, 200, 500, 1000]) {
      if (paid < total) continue;
      const { change, notes } = giveBack(total, paid);
      assert.equal(notes.reduce((sum, note) => sum + note, 0), change);
      assert.equal(total + change, paid);
    }
  }
  assert.deepEqual(giveBack(30, 100).notes, [50, 20]);
});
