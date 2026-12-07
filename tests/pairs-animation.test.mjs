import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const pending=[];
class Element {
 children=[];
 append(child){this.children.push(child);}
 setAttribute(){}
 focus(){}
 addEventListener(){}
 animate(){return {finished:new Promise(resolve=>pending.push(resolve))};}
 getAnimations(){return [{cancel(){}}];}
}
const elements=Object.fromEntries(['board','score','message','again','win'].map(id=>[id,new Element()]));
const source=(await readFile(new URL('../pairs.js',import.meta.url),'utf8')).replace("'./pairs-logic.mjs'",JSON.stringify(new URL('../pairs-logic.mjs',import.meta.url).href));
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
 pending.forEach(resolve=>resolve());
 await removing;
 assert.equal(elements.score.textContent,'★ 1 / 50');
 assert.equal(buttons.filter(b=>b.disabled).length,2);
 console.log('OK: waits for both disappearance animations and blocks repeated taps');
}finally{delete globalThis.document;delete globalThis.window;}
