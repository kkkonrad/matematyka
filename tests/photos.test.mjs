import {access} from 'node:fs/promises';
for(let n=0;n<=5;n++) await access(new URL(`../assets/hands/${n}.jpg`,import.meta.url));
console.log('OK: all six local photos exist');
