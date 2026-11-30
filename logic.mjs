export function makeRound(random = Math.random, previous = -1) {
  let total = Math.floor(random() * 11);
  if (total === previous) total = (total + 1) % 11;
  const min = Math.max(0, total - 5);
  const left = min + Math.floor(random() * (Math.min(5, total) - min + 1));
  return {left, right: total - left, total};
}
export function handSvg(count, mirror = false, hint = false) {
  const fingers = [{x:70,y:65,h:100},{x:110,y:35,h:130},{x:150,y:49,h:116},{x:190,y:82,h:83}];
  const raised = Math.min(count,4);
  let shapes = fingers.map((f,i) => i < raised
    ? `<rect class="skin" x="${f.x}" y="${f.y}" width="34" height="${f.h+35}" rx="17"/><rect class="nail" x="${f.x+7}" y="${f.y+7}" width="20" height="22" rx="9"/>`
    : '').join('');
  shapes += '<path class="skin" d="M69 158 Q65 146 80 146 H209 Q225 146 225 164 V218 Q224 254 194 270 L191 295 H112 L109 267 Q74 250 69 219Z"/>';
  shapes += count === 5
    ? '<path class="skin" d="M77 222 L25 169 Q12 153 24 141 Q36 130 49 143 L94 184 Q113 206 98 228Z"/><path class="nail" d="M25 145 Q35 136 44 147 L52 156 L38 169 L29 159 Q21 151 25 145Z"/>'
    : '<path class="skin" d="M80 194 Q54 173 49 192 Q43 209 64 227 L103 249 Q122 255 130 238 Q136 225 119 216Z"/>';
  shapes += fingers.map((f,i)=> i>=raised ? `<rect class="skin" x="${f.x}" y="147" width="34" height="56" rx="16"/><path class="crease" d="M${f.x+9} 174 h16"/>` : '').join('');
  shapes += '<path class="crease" d="M139 228 Q164 214 191 220 M120 272 Q153 279 181 272"/>';
  if(hint) shapes += fingers.slice(0,raised).map((f,i)=>`<text class="count-label" text-anchor="middle" x="${f.x+17}" y="${f.y-12}" transform="${mirror ? `translate(${2*(f.x+17)} 0) scale(-1 1)` : ''}">${i+1}</text>`).join('') + (count===5?`<text class="count-label" x="15" y="124" ${mirror?'transform="translate(45 0) scale(-1 1)"':''}>5</text>`:'');
  return `<svg class="hand" viewBox="0 0 250 325" aria-hidden="true"><ellipse class="shadow" cx="140" cy="305" rx="83" ry="10"/><g transform="${mirror?'translate(250 0) scale(-1 1)':''}">${shapes}</g></svg>`;
}
