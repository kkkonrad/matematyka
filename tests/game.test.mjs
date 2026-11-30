import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';

class Element {
  children = [];
  disabled = false;
  textContent = '';
  classes = new Set();
  classList = {add: name => this.classes.add(name), remove: name => this.classes.delete(name)};
  setAttribute() {}
  replaceChildren() {this.children = [];}
  append(child) {this.children.push(child);}
  get firstElementChild() {return this.children[0];}
  focus() {document.activeElement = this;}
}
const elements = Object.fromEntries(['hands', 'round', 'feedback', 'hint', 'answers', 'stars'].map(id => [id, new Element()]));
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
  assert.match(elements.hands.innerHTML, /hand-photo mirrored/);
  assert.equal((elements.hands.innerHTML.match(/mirrored/g) || []).length, 1);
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
  assert.equal(elements.stars.textContent, '★ 1');
  assert.equal(timers.length, 1, 'Repeated taps must not schedule extra rounds');
  assert.equal(timers[0].delay, 1600);
  assert.ok(elements.answers.children.every(button => button.disabled));
  assert.equal(elements.round.textContent, 'Poziom 1 · Zadanie 1');
  timers[0].fn();
  assert.equal(elements.round.textContent, 'Poziom 1 · Zadanie 2');
  assert.ok(elements.answers.children.every(button => !button.disabled));
  assert.ok(!elements.feedback.classes.has('success'));
  assert.equal(document.activeElement, elements.answers.firstElementChild);
  // Continue beyond several full cycles and five-star milestones.
  for (let score = 2; score <= 30; score++) {
    elements.hint.onclick();
    const photos = [...elements.hands.innerHTML.matchAll(/hands\/(\d)\.jpg/g)];
    const total = photos.reduce((sum, match) => sum + Number(match[1]), 0);
    elements.answers.children[total].onclick();
    assert.equal(elements.stars.textContent, `★ ${score}`);
    timers.at(-1).fn();
    assert.equal(elements.round.textContent, `Poziom 1 · Zadanie ${score + 1}`);
    assert.equal(elements.stars.textContent, `★ ${score}`);
  }
  console.log('OK: endless rounds and cumulative stars; retry, success, tap protection, automatic next round, keyboard focus');
} finally {
  globalThis.setTimeout = originalTimeout;
  Math.random = originalRandom;
  delete globalThis.document;
  delete globalThis.Image;
}
