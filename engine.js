import { commands, levels } from './catalog.js';

export const ROUND_SIZE = 10;
export const STORAGE_KEY = 'shell-quest-v1';
export const byId = Object.fromEntries(commands.map(command => [command.id, command]));
export const initialState = () => ({ xp: 0, history: {}, days: {}, rounds: 0, active: null });

export function dayKey(date = new Date()) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((value, index) => String(value).padStart(index ? 2 : 4, '0')).join('-');
}

export function levelIndex(xp) {
  return levels.reduce((index, level, position) => xp >= level.xp ? position : index, 0);
}

export function streak(days, today = new Date()) {
  const cursor = new Date(today);
  if (!days[dayKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
  let count = 0;
  while (days[dayKey(cursor)]) {
    count++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

function stablePriority(first, second, history) {
  const a = history[first.id];
  const b = history[second.id];
  return Number(Boolean(a)) - Number(Boolean(b)) ||
    Number(Boolean(a?.correct)) - Number(Boolean(b?.correct)) ||
    (a?.last ?? 0) - (b?.last ?? 0) || first.level - second.level;
}

export function prepareRound(state, mode, value, random = Math.random) {
  const pool = commands.filter(command => {
    if (mode === 'track') return command.track === value;
    return command.level === value;
  });
  if (pool.length < ROUND_SIZE) throw new Error('A round needs ten distinct commands.');
  const history = state.history;
  const nextRound = [...pool].map(command => ({ command, tie: random() }))
    .sort((a, b) => stablePriority(a.command, b.command, history) || a.tie - b.tie)
    .map(item => item.command);
  if (mode === 'guided' && state.rounds === 0 && !history['mac-0']) {
    nextRound.splice(nextRound.indexOf(byId['mac-0']), 1);
    nextRound.unshift(byId['mac-0']);
  }

  const review = mode === 'guided' ? commands
    .filter(command => command.level <= value && history[command.id])
    .sort((a, b) => stablePriority(a, b, history)) : [];
  const cards = [];
  while (cards.length < ROUND_SIZE) {
    const used = command => cards.some(card => card.id === command.id);
    const reviewCard = [3, 7].includes(cards.length) && review.find(command => !used(command));
    const command = reviewCard || nextRound.find(command => !used(command));
    const known = history[command.id];
    cards.push({ id: command.id, mode: known ? 'recall' : 'discover', review: Boolean(reviewCard) });
  }
  return { mode, value, cards, index: 0, attempts: 0, hint: false, hintUsed: false, feedback: null, results: [], startedLevel: levelIndex(state.xp) };
}

// Parse simple shell quoting for comparison only. The app evaluates no command.
export function commandTokens(input) {
  const pattern = /\s+|&&|\|\||>>|[|;<>]|(?:[^\s"'|;<>\\&]+|"(?:\\.|[^"\\])*"|'[^']*'|\\.)+/gy;
  const tokens = [];
  let position = 0;
  while (position < input.length) {
    pattern.lastIndex = position;
    const match = pattern.exec(input);
    if (!match) return null;
    const raw = match[0];
    if (/^(&&|\|\||>>|[|;<>])$/.test(raw)) tokens.push(['operator', raw]);
    else if (raw.trim()) {
      const value = raw.replace(/"((?:\\.|[^"\\])*)"|'([^']*)'|\\(.)/g, (_, double, single, escaped) =>
        double?.replace(/\\(["\\$`])/g, '$1') ?? single ?? escaped);
      const unquoted = raw.replace(/"(?:\\.|[^"\\])*"|'[^']*'|\\./g, '');
      const expandsGlob = /[*?\[]/.test(unquoted);
      const flag = /^(--[\w-]+)=(.+)$/.exec(value);
      if (flag) tokens.push(['word', flag[1]], ['word', flag[2]]);
      else tokens.push([expandsGlob ? 'glob' : 'word', value]);
    }
    position = pattern.lastIndex;
  }
  return JSON.stringify(tokens);
}

export function checkAnswer(command, mode, answer) {
  if (mode === 'discover') {
    const words = answer.toLowerCase().replace(/[’']/g, '').replace(/[-_]/g, ' ');
    const singular = words.replace(/\b([a-z]{3,})s\b/g, '$1');
    const baseVerbs = words.replace(/\b([a-z]{3,})(?:ing|ed)\b/g, '$1');
    const baseWithE = words.replace(/\b([a-z]{3,})(?:ing|ed)\b/g, '$1e');
    return command.concepts.split(';').every(group => {
      const match = new RegExp(`\\b(?:${group})\\b`, 'i');
      return [words, singular, baseVerbs, baseWithE].some(variant => match.test(variant));
    });
  }
  const submitted = commandTokens(answer);
  return submitted !== null && [command.command, ...command.aliases].some(value => commandTokens(value) === submitted);
}

function correctAnswerXP(round) {
  return 10 - (round.attempts - 1) * 2 - (round.hintUsed ? 3 : 0);
}

export function submitAnswer(state, answer, now = new Date()) {
  const round = state.active;
  const card = round?.cards[round.index];
  if (!card || round.feedback?.final || !answer.trim()) return false;
  const command = byId[card.id];
  round.attempts++;
  recordAnswer(state, card.id, checkAnswer(command, card.mode, answer), now);
  return true;
}

export function failQuestion(state, now = new Date()) {
  const round = state.active;
  const card = round?.cards[round.index];
  if (!card || round.feedback?.final) return false;
  round.attempts = 3;
  recordAnswer(state, card.id, false, now);
  return true;
}

function recordAnswer(state, id, correct, now) {
  const round = state.active;
  const final = correct || round.attempts === 3;
  const xp = correct ? correctAnswerXP(round) : 0;
  round.feedback = { correct, final, xp };
  if (!final) return;

  const previous = state.history[id];
  state.history[id] = { correct: (previous?.correct ?? 0) + Number(correct), last: now.getTime() };
  const date = dayKey(now);
  state.days[date] = (state.days[date] ?? 0) + 1;
  state.xp += xp;
  round.results.push({ id, correct, xp });
  if (round.results.length === ROUND_SIZE) state.rounds++;
}

export function markAnswerCorrect(state) {
  const round = state.active;
  if (!round?.feedback?.final || round.feedback.correct || round.attempts !== 3) return false;
  const result = round.results[round.index];
  const history = result && state.history[result.id];
  if (!history || result.correct) return false;

  const xp = correctAnswerXP(round);
  round.feedback = { correct: true, final: true, xp };
  round.results[round.index] = { ...result, correct: true, xp, overridden: true };
  history.correct++;
  state.xp += xp;
  return true;
}
