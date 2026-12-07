import assert from 'node:assert/strict';
import {createBoard,removePair} from '../pairs-logic.mjs';
for(const random of [()=>0,()=>0.99999,Math.random]){
 let board=createBoard(random);
 assert.equal(board.length,100);
 assert.ok(board.every(n=>n>=1&&n<=9));
 assert.equal(removePair(board,0,0),null);
 let count=0;
 while(board.some(n=>n!==null)){
  const first=board.findIndex(n=>n!==null);
  const second=board.findIndex((n,i)=>i!==first&&n!==null&&n+board[first]===10);
  assert.notEqual(second,-1,'Every remaining number has a partner');
  const before=board.slice();
  board=removePair(board,first,second);
  assert.ok(board);
  for(let col=0;col<10;col++){
   const expected=before.filter((n,i)=>i%10===col&&i!==first&&i!==second&&n!==null);
   const actual=board.filter((n,i)=>i%10===col&&n!==null);
   assert.deepEqual(actual,expected,'Columns compact upward without changing order');
   let empty=false;
   for(let row=0;row<10;row++){
    const n=board[row*10+col];
    if(n===null)empty=true;else assert.equal(empty,false);
   }
  }
  count++;
 }
 assert.equal(count,50);
 assert.ok(board.every(n=>n===null));
 assert.equal(removePair(board,0,1),null);
}
const invalid=Array(100).fill(1);
assert.equal(removePair(invalid,0,1),null);
assert.deepEqual(invalid,Array(100).fill(1));
console.log('OK: 100 cells, valid pairs, invalid selections, upward compaction, complete 50-pair games');
