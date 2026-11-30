import {makeRound, difficultyPoints} from './logic.mjs';
const $ = id => document.getElementById(id);
const handViews = [true, false].map(mirror => {
  const hand = document.createElement('div');
  hand.className = 'hand hand-stack';
  $('hands').append(hand);
  return Array.from({length:6}, (_, count) => {
    const view = document.createElement('div');
    view.className = 'hand-view';
    view.style.visibility = 'hidden';
    const image = document.createElement('img');
    image.className = `hand-photo${mirror ? ' mirrored' : ''}`;
    image.alt = '';
    image.width = 640;
    image.height = 760;
    image.draggable = false;
    image.src = `assets/hands/${count}.jpg`;
    view.append(image);
    hand.append(view);
    return {view, image};
  });
});
let round, number = 0, score = 0, solved = false, startedAt = 0, assisted = false, level = 1, progress = 0, feedbackTimer;
function draw(){
  handViews.forEach((views, side) => views.forEach(({view}, count) => {
    view.style.visibility = count === (side === 0 ? round.left : round.right) ? 'visible' : 'hidden';
  }));
}
function start(){round=makeRound(Math.random,round?.total,level);number++;solved=false;assisted=false;startedAt=performance.now();clearTimeout(feedbackTimer);$('feedback').classList.remove('success');$('feedback').classList.remove('retry');$('round').textContent=`Poziom ${level} · Zadanie ${number}`;$('feedback').textContent='';$('feedback').hidden=true;draw();$('answers').replaceChildren();for(let i=0;i<=10;i++){const button=document.createElement('button');button.className='answer';button.textContent=i;button.setAttribute('aria-label',`${i} palców`);button.onclick=()=>answer(i,button);$('answers').append(button);}}
function answer(value,button){if(solved)return;$('feedback').hidden=false;clearTimeout(feedbackTimer);$('feedback').classList.remove('retry');if(value!==round.total){assisted=true;button.classList.add('wrong');$('feedback').textContent='Spróbuj jeszcze raz! Dasz radę!';$('feedback').classList.add('retry');feedbackTimer=setTimeout(()=>{$('feedback').classList.remove('retry');$('feedback').textContent='';$('feedback').hidden=true;},1400);return;}solved=true;progress+=difficultyPoints(performance.now()-startedAt,assisted);if(level<3 && progress>=6){level++;progress=0;}score++;button.classList.add('correct');$('feedback').textContent=`Dobrze! Brawo! +1 gwiazdka!`; $('feedback').classList.add('success');$('stars').textContent=`★ ${score}`;$('stars').setAttribute('aria-label',`Zdobyte gwiazdki: ${score}`);for(const b of $('answers').children)b.disabled=true;setTimeout(() => {const keyboardFocus = document.activeElement === button; start(); if(keyboardFocus) $('answers').firstElementChild.focus({preventScroll:true});}, 1600);}
$('feedback').textContent = 'Przygotowuję zdjęcia dłoni…';
try {
  await Promise.all(handViews.flat().map(({image}) => image.decode()));
  start();
} catch {
  $('feedback').textContent = 'Nie udało się załadować zdjęć. Odśwież stronę, aby spróbować ponownie.';
}
