import assert from 'node:assert/strict';
import {makeRound, difficultyPoints} from '../logic.mjs';
for (const [level, low, high] of [[1,1,5],[2,4,7],[3,5,10]]) {
 const totals = new Set();
 for(let sample=0;sample<100;sample++)for(const split of [0,0.5,0.999999]){
   let call=0;
   const round=makeRound(()=>call++===0?sample/100:split,-1,level);
   totals.add(round.total);
   assert.ok(round.total>=low && round.total<=high);
   assert.equal(round.left+round.right,round.total);
   assert.ok(round.left>=0 && round.left<=5 && round.right>=0 && round.right<=5);
   const next=makeRound(()=>sample/100,round.total,level);
   assert.notEqual(next.total,round.total);
   assert.ok(next.total>=low && next.total<=high);
 }
 assert.deepEqual([...totals],Array.from({length:high-low+1},(_,i)=>low+i));
}
assert.equal(difficultyPoints(2999),3);
assert.equal(difficultyPoints(3000),2);
assert.equal(difficultyPoints(5999),2);
assert.equal(difficultyPoints(6000),1);
assert.equal(difficultyPoints(100,true),0);
console.log('OK: level ranges, every total reachable, random hand splits, no immediate repeats, timed progress');
