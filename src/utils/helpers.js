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

export const MAX_ATTEMPTS = 10;

// Newest first. The id is the time an attempt was submitted, so a repeated import adds nothing.
export function mergeAttempts(current, imported) {
  const valid = (Array.isArray(imported) ? imported : []).filter((item) => item && [item.id, item.score, item.total, item.attempted, item.accuracy].every(Number.isFinite));
  const byId = new Map([...valid, ...current].map((item) => [item.id, item]));
  return [...byId.values()].sort((a, b) => b.id - a.id).slice(0, MAX_ATTEMPTS);
}

export function secondsLeft(endsAt, now = Date.now()) {
  return Math.max(0, Math.ceil((endsAt - now) / 1000));
}
