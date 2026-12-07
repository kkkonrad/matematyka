import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';

class Element {
  children = [];
  style = {};
  addEventListener() {}
  showModal(){this.open=true;}
  close(){this.open=false;}
  decode() {return Promise.resolve();}
  disabled = false;
  textContent = '';
  classes = new Set();
  classList = {add: name => this.classes.add(name), remove: name => this.classes.delete(name)};
  setAttribute() {}
  replaceChildren() {this.children = [];}
  append(...children) {this.children.push(...children);}
  get firstElementChild() {return this.children[0];}
  focus() {document.activeElement = this;}
}
const elements = Object.fromEntries(['hands', 'round', 'feedback', 'hint', 'answers', 'stars', 'celebration', 'restart'].map(id => [id, new Element()]));
globalThis.Image = class {};
globalThis.document = {getElementById: id => elements[id], createElement: () => new Element(), activeElement: null};
const timers = [];
const originalTimeout = globalThis.setTimeout;
const originalRandom = Math.random;
globalThis.setTimeout = (fn, delay) => timers.push({fn, delay});
Math.random = () => 0;
try {
  const source = (await readFile(new URL('../game.js', import.meta.url), 'utf8')).replace("'./logic.mjs'", JSON.stringify(pathToFileURL(new URL('../logic.mjs', import.meta.url).pathname).href));
  await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
  const views = elements.hands.children.flatMap(hand => hand.children);
  const images = views.map(view => view.children[0]);
  assert.equal(images.length, 12);
  assert.ok(images.slice(0,6).every(image => image.className.includes('mirrored')));
  assert.ok(images.slice(6).every(image => !image.className.includes('mirrored')));
  const activeTotal = () => views.filter(view => view.style.visibility === 'visible')
    .reduce((sum, view) => sum + Number(view.children[0].src.match(/(\d)\.jpg/)[1]), 0);
  elements.answers.children[0].onclick();
  assert.ok(elements.feedback.classes.has('retry'));
  assert.equal(elements.round.textContent, 'Poziom 1 · Zadanie 1', 'Wrong answers must not advance');
  timers.shift().fn();
  assert.ok(!elements.feedback.classes.has('retry'));
  const correct = elements.answers.children[1];
  correct.focus();
  correct.onclick();
  correct.onclick();
  assert.match(elements.feedback.textContent, /Dobrze!/);
  assert.ok(elements.feedback.classes.has('success'));
  assert.equal(elements.feedback.hidden, false);
  assert.equal(elements.stars.textContent, '★ 1');
  assert.equal(timers.length, 1, 'Repeated taps must not schedule extra rounds');
  assert.equal(timers[0].delay, 1600);
  assert.ok(elements.answers.children.every(button => button.disabled));
  assert.equal(elements.round.textContent, 'Poziom 1 · Zadanie 1');
  timers[0].fn();
  assert.equal(elements.round.textContent, 'Poziom 1 · Zadanie 2');
  assert.ok(elements.answers.children.every(button => !button.disabled));
  assert.ok(!elements.feedback.classes.has('success'));
  assert.equal(elements.feedback.hidden, true);
  assert.equal(elements.feedback.textContent, '');
  assert.equal(document.activeElement, elements.answers.firstElementChild);
  // Continue beyond several full cycles and five-star milestones.
  for (let score = 2; score <= 30; score++) {
    elements.hint.onclick();
    const total = activeTotal();
    elements.answers.children[total].onclick();
    assert.equal(elements.stars.textContent, `★ ${score}`);
    timers.at(-1).fn();
    assert.equal(elements.round.textContent, `Poziom 1 · Zadanie ${score + 1}`);
    assert.equal(elements.stars.textContent, `★ ${score}`);
    assert.equal(elements.feedback.hidden, true, 'Success message must disappear each round');
  }
  assert.deepEqual(elements.hands.children.flatMap(hand => hand.children).map(view => view.children[0]), images,
    'Image elements must remain mounted across every round and hint');
  assert.equal(views.filter(view => view.style.visibility === 'visible').length, 2);
  for(let score=31;score<=100;score++){
    elements.hint.onclick();
    const timerCount=timers.length;
    elements.answers.children[activeTotal()].onclick();
    assert.equal(elements.stars.textContent, `★ ${score}`);
    if(score<100) timers.at(-1).fn();
    else assert.equal(timers.length,timerCount,'No next round after 100 stars');
  }
  assert.equal(elements.celebration.open,true);
  assert.equal(document.activeElement,elements.restart);
  elements.restart.onclick();
  assert.equal(elements.celebration.open,false);
  assert.equal(elements.stars.textContent,'★ 0');
  assert.equal(elements.round.textContent,'Poziom 1 · Zadanie 1');
  assert.ok(elements.answers.children.every(button=>!button.disabled));
  console.log('OK: 100-star celebration and restart; persistent photos; endless rounds and cumulative stars; retry, success, tap protection, automatic next round, keyboard focus');
} finally {
  globalThis.setTimeout = originalTimeout;
  Math.random = originalRandom;
  delete globalThis.document;
  delete globalThis.Image;
}
