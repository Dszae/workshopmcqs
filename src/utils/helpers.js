export function shuffle(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

export function formatTime(seconds) {
  if (typeof seconds !== 'number' || Number.isNaN(seconds) || seconds < 0) {
    return '00:00';
  }
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
  return `${minutes}:${(seconds % 60).toString().padStart(2, '0')}`;
}

// Saved progress can be damaged or edited by hand; a field of the wrong type falls back to its default.
export function cleanState(saved, defaults) {
  const state = { ...defaults, ...saved };
  if (typeof state.answers !== 'object' || state.answers === null || Array.isArray(state.answers)) state.answers = defaults.answers;
  for (const key of ['bookmarks', 'review', 'attempts']) if (!Array.isArray(state[key])) state[key] = defaults[key];
  return state;
}
