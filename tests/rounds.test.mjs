import assert from 'node:assert/strict';
import {makeRound, difficultyPoints} from '../logic.mjs';
for (const [level, low, high] of [[1,1,5],[2,4,7],[3,5,10]]) {
 const totals = new Set();
 for(let sample=0;sample<100;sample++)for(const split of [0,0.5,0.999999]){
   const values = [sample/100, split];
   const round=makeRound(()=>values.shift(),[],level);
   totals.add(round.total);
   assert.ok(round.total>=low && round.total<=high);
   assert.equal(round.left+round.right,round.total);
   assert.ok(round.left>=0 && round.left<=5 && round.right>=0 && round.right<=5);
   const nextValues = [sample/100, split];
   const next=makeRound(()=>nextValues.shift(),[round.total],level);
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

for(let round=1;round<=12;round++){
  for(const reviewRoll of [0,0.999999]){
    const values=round%3===0 ? [reviewRoll,0,0] : [0,0];
    const result=makeRound(()=>values.shift(),[],3,round);
    assert.equal(result.total,round%3===0 ? (reviewRoll<0.5 ? 1 : 4) : 5);
  }
}
console.log('OK: every third level-3 round reviews level 1 or 2');

for(const level of [1,2,3]){
 for(const randomValue of [0,0.5,0.999999]){
  let recent=[];
  for(let i=1;i<=100;i++){
   const round=makeRound(()=>randomValue,recent,level,i);
   assert.ok(!recent.includes(round.total), 'Must exclude all three recent totals');
   assert.ok(Number.isInteger(round.total));
   recent=[...recent,round.total].slice(-3);
  }
 }
}
for(const recent of [[4,5,6],[4,6,7],[5,6,7],[4,5,7]]){
 const round=makeRound(()=>0,recent,2);
 assert.ok(!recent.includes(round.total));
 assert.ok(round.total>=4 && round.total<=7);
}
console.log('OK: last three totals excluded across levels and review rounds, including narrow level 2');
