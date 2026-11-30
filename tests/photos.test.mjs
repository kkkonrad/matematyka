import assert from 'node:assert/strict';
import {access} from 'node:fs/promises';
import {handPhoto} from '../logic.mjs';
for(let n=0;n<=5;n++){
 await access(new URL(`../assets/hands/${n}.jpg`,import.meta.url));
 assert.match(handPhoto(n),new RegExp(`assets/hands/${n}.jpg`));
 assert.ok(!handPhoto(n).includes('mirrored'));
 assert.ok(handPhoto(n,true).includes('mirrored'));
 assert.ok(!handPhoto(n).includes('finger-hint'));
 assert.equal((handPhoto(n,true,true).match(/<span>\d<\/span>/g)||[]).length,n);
}
console.log('OK: six photos, independent mirror, optional hint counts');
