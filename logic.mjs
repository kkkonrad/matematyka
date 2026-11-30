export function makeRound(random = Math.random, previous = -1, level = 1) {
  const [low, high] = [[1,5], [4,7], [5,10]][level - 1];
  let total = low + Math.floor(random() * (high - low + 1));
  if (total === previous) total = total === high ? low : total + 1;
  const min = Math.max(0, total - 5);
  const left = min + Math.floor(random() * (Math.min(5, total) - min + 1));
  return {left, right: total - left, total};
}
export function difficultyPoints(elapsedMs, assisted = false) {
  if (assisted) return 0;
  if (elapsedMs < 3000) return 3;
  if (elapsedMs < 6000) return 2;
  return 1;
}
