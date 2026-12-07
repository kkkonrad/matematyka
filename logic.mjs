export function makeRound(random = Math.random, recent = [], level = 1, levelRound = 1) {
  let sourceLevel = level;
  if (level === 3 && levelRound % 3 === 0) {
    sourceLevel = random() < 0.5 ? 1 : 2;
  }
  const [low, high] = [[1,5], [4,7], [5,10]][sourceLevel - 1];
  const choices = Array.from({length:high-low+1}, (_, i) => low+i)
    .filter(total => !recent.slice(-3).includes(total));
  const total = choices[Math.floor(random() * choices.length)];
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
