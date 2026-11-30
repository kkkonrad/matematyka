import assert from 'node:assert/strict';
import {makeRound, difficultyStep} from '../logic.mjs';
for (const randomValue of [0, 0.5, 0.999999]) {
  let previous;
  for (let step = 0; step < 23; step++) {
    const round = makeRound(() => randomValue, previous);
    assert.equal(round.total, step % 11);
    assert.equal(round.left + round.right, round.total);
    assert.ok(round.left >= 0 && round.left <= 5);
    assert.ok(round.right >= 0 && round.right <= 5);
    previous = round.total;
  }
}
assert.deepEqual(makeRound(() => 0, 3), {left:0, right:4, total:4});
assert.deepEqual(makeRound(() => 0.999999, 3), {left:4, right:0, total:4});
console.log('OK: ascending rounds, restart after 10, random splits within hand limits');

assert.equal(difficultyStep(2999), 3);
assert.equal(difficultyStep(3000), 2);
assert.equal(difficultyStep(5999), 2);
assert.equal(difficultyStep(6000), 1);
assert.equal(difficultyStep(100, true), 1);
assert.equal(makeRound(() => 0, 8, 3).total, 10);
assert.equal(makeRound(() => 0, 10, 3).total, 0);
assert.equal(makeRound(() => 0, 2, 3).total, 5);
console.log('OK: timed difficulty, assistance, maximum and restart');
