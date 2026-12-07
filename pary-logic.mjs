export function createBoard(random = Math.random) {
  const board = [];
  for(let i=0;i<50;i++){
    const value=1+Math.floor(random()*9);
    board.push(value,10-value);
  }
  for(let i=board.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1));
    [board[i],board[j]]=[board[j],board[i]];
  }
  return board;
}
export function removePair(board, first, second) {
  if(first===second || board[first]===null || board[second]===null || board[first]+board[second]!==10) return null;
  const next=board.slice();
  next[first]=next[second]=null;
  for(let column=0;column<10;column++){
    const values=[];
    for(let row=0;row<10;row++) if(next[row*10+column]!==null) values.push(next[row*10+column]);
    for(let row=0;row<10;row++) next[row*10+column]=values[row]??null;
  }
  return next;
}
