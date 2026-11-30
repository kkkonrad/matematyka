export function makeRound(random = Math.random, previous = -1, step = 1) {
  const total = previous === 10 ? 0 : Math.min(10, previous + step);
  const min = Math.max(0, total - 5);
  const left = min + Math.floor(random() * (Math.min(5, total) - min + 1));
  return {left, right: total - left, total};
}
export function handPhoto(count, mirror = false, hint = false) {
  const markers = hint ? `<span class="finger-hint">${Array.from({length:count}, (_, i) => `<span>${i + 1}</span>`).join('') || '0'}</span>` : '';
  return `<div class="hand"><img class="hand-photo${mirror ? ' mirrored' : ''}" src="assets/hands/${count}.jpg" alt="" width="640" height="760" draggable="false">${markers}</div>`;
}

export function difficultyStep(elapsedMs, assisted = false) {
  if (assisted) return 1;
  if (elapsedMs < 3000) return 3;
  if (elapsedMs < 6000) return 2;
  return 1;
}
