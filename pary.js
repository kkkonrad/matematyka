import {createBoard,removePair} from './pary-logic.mjs?v=1796670032496';
const $=id=>document.getElementById(id);
let board, selected=null, pairs=0, animating=false;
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
async function choose(index){
  if(animating || board[index]===null)return;
  if(selected===index){selected=null;render();return;}
  if(selected===null){selected=index;render();return;}
  const first=selected;
  selected=null;
  const next=removePair(board,first,index);
  if(next){
    $('message').textContent=`Brawo! ${board[first]} + ${board[index]} = 10!`;
    animating=true;
    const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animations=[];
    try {
      for(const position of [first,index]) animations.push(buttons[position].animate(
        [{transform:'scale(1)',opacity:1,background:'#f8c7e6'},
         {transform:'scale(1.12)',opacity:1,offset:0.25},
         {transform:'scale(0.1)',opacity:0}],
        {duration:reducedMotion ? 0 : 800,easing:'ease-in',fill:'forwards'}
      ));
      await Promise.all(animations.map(animation=>animation.finished));
      const moves=[];
      for(let column=0;column<10;column++){
        let destination=column;
        for(let source=column;source<100;source+=10){
          if(board[source]===null || source===first || source===index)continue;
          if(source!==destination) moves.push({destination,top:buttons[source].getBoundingClientRect().top});
          destination+=10;
        }
      }
      animations.forEach(animation=>animation.cancel());
      animations.length=0;
      board=next;pairs++;
      render();
      for(const {destination,top} of moves){
        const button=buttons[destination];
        const offset=top-button.getBoundingClientRect().top;
        animations.push(button.animate(
          [{transform:`translateY(${offset}px)`},{transform:'translateY(0)'}],
          {duration:reducedMotion ? 0 : 500,easing:'ease-out'}
        ));
      }
      await Promise.all(animations.map(animation=>animation.finished));
    } finally {
      animations.forEach(animation=>animation.cancel());
      animating=false;
    }
  }else $('message').textContent=`${board[first]} + ${board[index]} = ${board[first]+board[index]}. Spróbuj innej pary!`;
  render();
  if(board.every(value=>value===null)){$('win').showModal();$('again').focus();}
  else if(next)buttons.find(button=>!button.disabled)?.focus({preventScroll:true});
}
$('again').onclick=()=>{$('win').close();start();buttons[0].focus({preventScroll:true});};
$('win').addEventListener('cancel',event=>event.preventDefault());
start();
