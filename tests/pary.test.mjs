import assert from 'node:assert/strict';
import {createBoard,removePair} from '../pary-logic.mjs';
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

for(let sample=0;sample<200;sample++){
 const board=createBoard();
 for(let i=0;i<100;i++){
  if(i%10!==9)assert.notEqual(board[i],board[i+1]);
  if(i<90)assert.notEqual(board[i],board[i+10]);
 }
 for(let n=1;n<=9;n++){
  const count=board.filter(value=>value===n).length;
  if(n===5)assert.equal(count%2,0);
  else assert.equal(count,board.filter(value=>value===10-n).length);
 }
}
console.log('OK: 200 initial boards without equal horizontal or vertical neighbors, preserving all pairs');
