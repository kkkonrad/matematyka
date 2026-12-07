export function createBoard(random = Math.random) {
  const counts=Array(10).fill(0);
  for(let i=0;i<50;i++){
    // Limit repeated values so there is always room to separate them.
    const choices=Array.from({length:9},(_,i)=>i+1)
      .filter(n=>counts[n]+(n===5?2:1)<=20 && counts[10-n]+(n===5?2:1)<=20);
    const value=choices[Math.floor(random()*choices.length)];
    counts[value]++;counts[10-value]++;
  }
  const board=[];
  function place(index){
    if(index===100)return true;
    const choices=Array.from({length:9},(_,i)=>i+1)
      .filter(n=>counts[n]>0 && (index%10===0 || board[index-1]!==n) && (index<10 || board[index-10]!==n))
      .map(value=>({value,tie:random()}))
      .sort((a,b)=>counts[b.value]-counts[a.value] || a.tie-b.tie);
    for(const {value} of choices){
      board[index]=value;counts[value]--;
      if(place(index+1))return true;
      counts[value]++;
    }
    return false;
  }
  if(!place(0))throw new Error('Nie udało się ułożyć planszy.');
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
