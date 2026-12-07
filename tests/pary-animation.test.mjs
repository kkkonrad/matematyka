import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const pending=[];
const frames=[];
class Element {
 children=[];
 append(child){this.children.push(child);}
 setAttribute(){}
 focus(){}
 addEventListener(){}
 getBoundingClientRect(){return {top:Math.floor(elements.board.children.indexOf(this)/10)*50};}
 animate(keyframes){frames.push(keyframes);return {finished:new Promise(resolve=>pending.push(resolve)),cancel(){}};}
 getAnimations(){return [{cancel(){}}];}
}
const elements=Object.fromEntries(['board','score','message','again','win'].map(id=>[id,new Element()]));
const source=(await readFile(new URL('../pary.js',import.meta.url),'utf8')).replace(/'\.\/pary-logic\.mjs(?:\?v=\d+)?'/,JSON.stringify(new URL('../pary-logic.mjs',import.meta.url).href));
globalThis.document={getElementById:id=>elements[id],createElement:()=>new Element()};
globalThis.window={matchMedia:()=>({matches:false})};
try{
 await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
 const buttons=elements.board.children;
 const first=0,second=buttons.findIndex((b,i)=>i!==first&&Number(b.textContent)+Number(buttons[first].textContent)===10);
 await buttons[first].onclick();
 const removing=buttons[second].onclick();
 assert.equal(pending.length,2);
 assert.equal(elements.score.textContent,'★ 0 / 50');
 await buttons[3].onclick();
 assert.equal(pending.length,2,'Taps during animation must be ignored');
 pending.splice(0).forEach(resolve=>resolve());
 await new Promise(resolve=>setImmediate(resolve));
 assert.ok(pending.length>0,'Remaining tiles should animate upward');
 assert.ok(frames.slice(2).every(frame=>/^translateY\([1-9]/.test(frame[0].transform)));
 const animationCount=frames.length;
 await buttons[3].onclick();
 assert.equal(frames.length,animationCount,'Input remains locked during upward movement');
 pending.splice(0).forEach(resolve=>resolve());
 await removing;
 assert.equal(elements.score.textContent,'★ 1 / 50');
 assert.equal(buttons.filter(b=>b.disabled).length,2);
 console.log('OK: waits for both disappearance animations and blocks repeated taps');
}finally{delete globalThis.document;delete globalThis.window;}
