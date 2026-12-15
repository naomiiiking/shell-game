import { levels, tracks } from './catalog.js';
import { STORAGE_KEY, ROUND_SIZE, byId } from './engine.js';

const PENDING_KEY = `${STORAGE_KEY}-pending`;
const PROGRESS_URL = '/api/progress';
const PROGRESS_TIMEOUT_MS = 6000;
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const isCount = value => Number.isSafeInteger(value) && value >= 0;
const isCommand = id => typeof id === 'string' && Object.hasOwn(byId, id);
const isLevel = value => isCount(value) && value < levels.length;

export function isProgress(state) {
  if (!isRecord(state) || !isCount(state.xp) || !isCount(state.rounds) ||
      !isRecord(state.history) || !isRecord(state.days)) return false;
  if (!Object.entries(state.history).every(([id, seen]) =>
    isCommand(id) && isRecord(seen) && isCount(seen.correct) && isCount(seen.last))) return false;
  if (!Object.entries(state.days).every(([date, count]) => /^\d{4}-\d{2}-\d{2}$/.test(date) && isCount(count))) return false;

  const round = state.active;
  if (round === null) return true;
  if (!isRecord(round) || !isCount(round.index) || round.index > ROUND_SIZE ||
      !isCount(round.attempts) || round.attempts > 3 || !isLevel(round.startedLevel) ||
      typeof round.hint !== 'boolean' || (round.hintUsed !== undefined && typeof round.hintUsed !== 'boolean')) return false;
  if (round.mode === 'track' ? !tracks.some(track => track.id === round.value) :
      !['guided', 'difficulty'].includes(round.mode) || !isLevel(round.value)) return false;
  if (!Array.isArray(round.cards) || round.cards.length !== ROUND_SIZE || !round.cards.every(card =>
    isRecord(card) && isCommand(card.id) && ['discover', 'recall'].includes(card.mode))) return false;
  const feedback = round.feedback;
  if (feedback !== null && (!isRecord(feedback) || typeof feedback.correct !== 'boolean' ||
      typeof feedback.final !== 'boolean' || !isCount(feedback.xp))) return false;
  return Array.isArray(round.results) && round.results.length === round.index + Number(Boolean(feedback?.final)) &&
    round.results.length <= ROUND_SIZE && round.results.every((result, index) =>
      isRecord(result) && result.id === round.cards[index].id && typeof result.correct === 'boolean' && isCount(result.xp));
}

export function readBrowserProgress() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  return isProgress(saved) ? saved : null;
}

export function writeBrowserProgress(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function readPendingProgress() {
  const saved = JSON.parse(localStorage.getItem(PENDING_KEY));
  return isRecord(saved) && isCount(saved.revision) && isProgress(saved.state) ? saved : null;
}

export function writePendingProgress(pending) {
  localStorage.setItem(PENDING_KEY, JSON.stringify(pending));
}

export function clearPendingProgress(pending) {
  if (localStorage.getItem(PENDING_KEY) === JSON.stringify(pending)) localStorage.removeItem(PENDING_KEY);
}

export async function loadDatabaseProgress() {
  const result = await requestProgress();
  if (!isCount(result.revision) || (result.state !== null && !isProgress(result.state))) {
    throw new Error('Invalid saved progress');
  }
  return result;
}

export async function saveDatabaseProgress(pending) {
  const result = await requestProgress({
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pending),
  });
  if (result === null) return null;
  const { revision } = result;
  if (revision !== pending.revision + 1) throw new Error('Invalid save response');
  return revision;
}

async function requestProgress(options) {
  const response = await fetch(PROGRESS_URL, {
    ...options,
    signal: AbortSignal.timeout(PROGRESS_TIMEOUT_MS),
  });
  if (options?.method === 'PUT' && response.status === 409) return null;
  if (!response.ok) {
    const error = new Error('Progress request failed');
    error.status = response.status;
    throw error;
  }
  return response.json();
}
