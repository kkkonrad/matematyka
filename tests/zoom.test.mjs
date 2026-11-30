import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
const handlers = new Map();
runInNewContext(await readFile(new URL('../zoom.js', import.meta.url), 'utf8'), {
 document:{addEventListener(type, handler, options){
   assert.equal(options.passive,false);
   handlers.set(type,handler);
 }}
});
for (const type of ['gesturestart','gesturechange','gestureend','dblclick','touchmove']) {
 const event = {touches:[{},{}], prevented:false, preventDefault(){this.prevented=true;}};
 handlers.get(type)(event);
 assert.equal(event.prevented,true);
}
const scroll = {touches:[{}], preventDefault(){assert.fail('One-finger scrolling must remain available');}};
handlers.get('touchmove')(scroll);
console.log('OK: zoom gestures blocked; one-finger scrolling preserved');
