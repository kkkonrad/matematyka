import {createBoard,removePair} from './pairs-logic.mjs';
const $=id=>document.getElementById(id);
let board, selected=null, pairs=0;
const buttons=Array.from({length:100},(_,index)=>{
  const button=document.createElement('button');
  button.className='tile';
  button.onclick=()=>choose(index);
  $('board').append(button);
  return button;
});
function render(){
  buttons.forEach((button,index)=>{
    button.textContent=board[index]??'';
    button.disabled=board[index]===null;
    button.setAttribute('aria-pressed',String(selected===index));
    button.setAttribute('aria-label',`Wiersz ${Math.floor(index/10)+1}, kolumna ${index%10+1}: ${board[index]??'puste'}`);
  });
  $('score').textContent=`★ ${pairs} / 50`;
}
function start(){board=createBoard();selected=null;pairs=0;$('message').textContent='Wybierz dwie liczby, które razem dają 10.';render();}
function choose(index){
  if(board[index]===null)return;
  if(selected===index){selected=null;render();return;}
  if(selected===null){selected=index;render();return;}
  const first=selected;
  selected=null;
  const next=removePair(board,first,index);
  if(next){
    $('message').textContent=`Brawo! ${board[first]} + ${board[index]} = 10!`;
    board=next;pairs++;
  }else $('message').textContent=`${board[first]} + ${board[index]} = ${board[first]+board[index]}. Spróbuj innej pary!`;
  render();
  if(board.every(value=>value===null)){$('win').showModal();$('again').focus();}
  else if(next)buttons.find(button=>!button.disabled)?.focus({preventScroll:true});
}
$('again').onclick=()=>{$('win').close();start();buttons[0].focus({preventScroll:true});};
$('win').addEventListener('cancel',event=>event.preventDefault());
start();
