import { commands, levels, tracks } from './catalog.js';
import { ROUND_SIZE, byId, dayKey, failQuestion, initialState, levelIndex, markAnswerCorrect, prepareRound, streak, submitAnswer } from './engine.js';
import { isProgress, readBrowserProgress, writeBrowserProgress, readPendingProgress, writePendingProgress, clearPendingProgress, loadDatabaseProgress, saveDatabaseProgress } from './progress.js';

const paths = {
  terminal: '<path d="m5 7 5 5-5 5m8 0h6"/>',
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/>',
  book: '<path d="M4 19V5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1 0-4h13M8 7h7m-7 4h5"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  back: '<path d="M20 12H5m6-6-6 6 6 6"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  play: '<path d="m8 5 12 7-12 7z" fill="currentColor" stroke-linejoin="round"/>',
  flame: '<path d="M12 22c4 0 7-2.8 7-6.6 0-2.5-1.1-4.2-2.3-5.5-.1 2-1.2 2.9-2.3 3C15 8.5 12.5 4.4 10 2c.3 3.8-1.2 5.5-2.5 7.2C6.1 11 5 12.8 5 15.4 5 19.2 8 22 12 22z"/><path d="M12 22c-1.5-.5-2.7-1.7-2.7-3.2 0-1.4.8-2.3 2.1-3.8.3 1.1 1.6 1.6 2.1 2.4 1.2 1.8.5 3.7-1.5 4.6z"/>',
  bolt: '<path d="m13.5 2-9 12h6L10 22l9.5-12h-6z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  flag: '<path d="M5 21V4m0 1c6-5 8 4 14 0v10c-6 4-8-5-14 0"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h.01m4 0h.01m4 0h.01m-8 3h.01m4 0h.01"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  cross: '<path d="m6 6 12 12M18 6 6 18"/>',
  bulb: '<path d="M9 18h6m-5 3h4m-2-18a6 6 0 0 0-4.4 10.1C8.6 14.2 9 15 9 16h6c0-1 .4-1.8 1.4-2.9A6 6 0 0 0 12 3z"/>',
  heart: '<path d="M20.8 5.9a5 5 0 0 0-7 0L12 7.7l-1.8-1.8a5 5 0 0 0-7 7l8.8 8.8 8.8-8.8a5 5 0 0 0 0-7z"/>',
  apple: '<path d="M15.8 7.4c1.5 0 3 .8 4 2.1-3.4 1.8-2.8 6 .5 7.1-.8 2.1-2.1 4.4-4 4.4-1.5 0-2.1-.9-4.1-.9s-2.7.9-4.1.9C5.3 21 3 16.1 3 13c0-3.5 2.2-5.6 5.1-5.6 1.5 0 2.7.9 4 .9 1.2 0 2.1-.9 3.7-.9zM12 6.7c0-2 1.4-3.7 3.9-4.3-.1 2.2-1.5 4-3.9 4.3z" fill="currentColor" stroke="none"/>',
  linux: '<path d="M9 8a3 3 0 1 1 6 0c0 2 1 3 2.5 5 1 1.5 1.7 2.9 1 4.2L21 19c-.3 1.4-3 2.1-5 1.5-2.7.6-5.3.6-8 0C6 21.1 3.3 20.4 3 19l2.5-1.8c-.7-1.3 0-2.7 1-4.2C8 11 9 10 9 8z"/><path d="m10 10 2 1.5 2-1.5M9 17c0-2 1.2-4 3-4s3 2 3 4"/>',
  branch: '<circle cx="6" cy="5" r="2.4"/><circle cx="6" cy="19" r="2.4"/><circle cx="18" cy="6" r="2.4"/><path d="M6 7.4v9.2m12-8c0 5-3.4 7-12 7"/>',
  docker: '<path d="M3 12h14c.5 0 1.5-.1 2.2-.6-.7-1 .1-2.5.6-3 .5.4 1 1.2 1 2 .8-.1 1.4 0 2 .5-.7 1.2-1.5 1.5-2.7 1.5C18.2 17 14.5 20 8.7 20 5.1 20 3 17.4 3 12z"/><path d="M6 12V9h3v3m0 0V9h3v3m0 0V9h3v3m-6-3V6h3v3m0 0V6h3v3m0-3V3h3v3h-3"/>',
  cloud: '<path d="M6 18h12a4 4 0 0 0 0-8h-.5A6 6 0 0 0 6 11a3.5 3.5 0 0 0 0 7z"/>',
  kube: '<path d="m12 2 8 4 2 8-5 7H7l-5-7 2-8z"/><circle cx="12" cy="12" r="4"/><path d="M12 6v2m0 8v2M6 12h2m8 0h2m-2.8-3.2 1.4-1.4m-7.8 7.8-1.4 1.4m7.8-1.4 1.4 1.4M8.8 8.8 7.4 7.4"/>',
  github: '<path d="M9 19c-4 1-4-2-6-2m12 4v-3.2c0-.9-.3-1.4-.6-1.7 2-.2 4.6-1 4.6-4.8 0-1-.4-2-1-2.6.1-.3.5-1.4-.1-2.7 0 0-.9-.3-2.8 1.1a11 11 0 0 0-6.2 0C7 5.7 6.1 6 6.1 6c-.6 1.3-.2 2.4-.1 2.7-.6.6-1 1.6-1 2.6 0 3.8 2.6 4.6 4.6 4.8-.3.3-.6.8-.6 1.7V21"/><path d="M3 13a9 9 0 1 1 18 0"/>',
  code: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14.5 4l-5 16"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  trophy: '<path d="M7 3h10v7a5 5 0 0 1-10 0zm0 2H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4m-5 4v6m-5 0h10"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
};

const icon = (name, size = 20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const app = document.querySelector('#app');
const tracksById = Object.fromEntries(tracks.map(track => [track.id, track]));
const standalone = document.documentElement.hasAttribute('data-standalone');
const progressStatus = document.querySelector('#progress-status');
const progressNotice = document.querySelector('#progress-notice');
const progressNoticeMessage = document.querySelector('#progress-notice-message');
const importButton = document.querySelector('#import-progress');
const exportButton = document.querySelector('#export-progress');
const retryButton = document.querySelector('#retry-progress');
const progressFile = document.querySelector('#progress-file');
let state = initialState();
let revision = null;
let pending = null;
let saving = false;
let progressError = null;
let progressMessage = '';
let tab = 'track';
let libraryTrack = 'all';
let libraryLevel = 'all';
let librarySearch = '';

function renderProgressStatus() {
  progressStatus.textContent = progressMessage || (standalone ? 'Progress saved in this browser' : 'Progress saved in SQLite');
  progressNotice.hidden = !progressError;
  progressNoticeMessage.textContent = progressError ? progressMessage : '';
  retryButton.disabled = saving;
  retryButton.textContent = { load: 'Retry connection', save: 'Retry save', conflict: 'Load saved progress' }[progressError] ?? '';
  importButton.hidden = standalone || revision !== 0 || Boolean(pending) || saving;
  exportButton.disabled = !standalone && revision === null && !pending;
}

function readLocalProgress() {
  try { return readBrowserProgress(); }
  catch { return null; }
}

function finishPendingSave() {
  try { clearPendingProgress(pending); }
  catch { /* SQLite remains the source of truth when browser storage is unavailable. */ }
  pending = null;
}

async function syncProgress() {
  saving = true;
  progressError = null;
  progressMessage = 'Saving progress…';
  renderProgressStatus();
  try {
    const saved = await saveDatabaseProgress(pending);
    if (saved === null) {
      progressError = 'conflict';
      progressMessage = 'Progress changed in another tab. Export this copy or load the saved version.';
    } else {
      revision = saved;
      finishPendingSave();
      progressMessage = '';
    }
  } catch (error) {
    progressError = 'save';
    progressMessage = error.status === 404
      ? 'The progress API returned 404. Start Shell Quest with npm start, then retry the save.'
      : 'SQLite save failed. Your answer is still here. Retry to continue.';
  } finally {
    saving = false;
    renderProgressStatus();
  }
}

function save() {
  if (standalone) {
    try {
      writeBrowserProgress(state);
      progressMessage = '';
    } catch {
      progressMessage = 'Browser storage unavailable. Export to keep your progress.';
    }
    renderProgressStatus();
    return;
  }
  pending = { revision, state };
  try { writePendingProgress(pending); }
  catch { /* The current draft can still be saved to SQLite or exported. */ }
  void syncProgress();
}

async function loadProgress({ discardDraft = false } = {}) {
  saving = true;
  progressMessage = 'Loading progress…';
  renderProgressStatus();
  let legacy = null;
  try {
    const saved = await loadDatabaseProgress();
    if (discardDraft) finishPendingSave();
    revision = saved.revision;
    legacy = saved.state === null ? readLocalProgress() : null;
    state = saved.state ?? legacy ?? initialState();
    progressMessage = '';
    progressError = null;
  } catch (error) {
    progressError = discardDraft ? 'conflict' : 'load';
    progressMessage = error.status === 404
      ? 'The progress API returned 404. Start Shell Quest with npm start, then retry.'
      : 'SQLite connection failed. Check that the app server is running, then retry.';
  } finally {
    saving = false;
  }
  if (legacy) save();
  render({ focus: location.hash === '#round' });
}

function canChangeProgress() {
  return standalone || (!saving && !progressError && revision !== null);
}

exportButton.addEventListener('click', () => {
  const link = document.createElement('a');
  const file = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  link.href = URL.createObjectURL(file);
  link.download = 'shell-quest-progress.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 0);
});

importButton.addEventListener('click', () => progressFile.click());
progressFile.addEventListener('change', async () => {
  const file = progressFile.files[0];
  progressFile.value = '';
  if (!file || revision !== 0 || !canChangeProgress()) return;
  let imported;
  try {
    imported = JSON.parse(await file.text());
    if (!isProgress(imported)) throw new Error('Invalid progress');
  } catch {
    progressMessage = 'Choose a Shell Quest progress JSON export.';
    renderProgressStatus();
    return;
  }
  if (revision !== 0 || !canChangeProgress()) return;
  state = imported;
  save();
  render();
});

retryButton.addEventListener('click', () => {
  if (progressError === 'save') void syncProgress();
  else void loadProgress({ discardDraft: progressError === 'conflict' });
});

function trackIcon(track, size = 23) {
  return `<span class="tile-icon ${track.color}">${icon(track.icon, size)}</span>`;
}

function renderHeader(page) {
  document.querySelector('.brand-mark').innerHTML = icon('terminal', 21);
  document.querySelector('#nav').innerHTML = [
    ['home', 'Overview', 'home'], ['practice', 'Practice', 'grid'], ['library', 'Library', 'book'],
  ].map(([id, text, symbol]) => `<a href="#${id}" ${page === id ? 'aria-current="page"' : ''}>${icon(symbol, 16)}<span>${text}</span></a>`).join('');
  document.querySelector('#header-stats').innerHTML = `
    <span class="streak-pill" aria-label="${streak(state.days)} day streak" title="Day streak">${icon('flame', 17)} <strong>${streak(state.days)}</strong></span>
    <span class="xp-pill">${icon('bolt', 16)} <strong>${state.xp} XP</strong></span>`;
}

function activity() {
  const today = new Date();
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - (today.getDay() + 6) % 7 - 15 * 7);
  const months = [];
  let month = -1;
  const cells = Array.from({ length: 16 * 7 }, (_, index) => {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
    if (index % 7 === 0 && date.getMonth() !== month) {
      month = date.getMonth();
      months.push(`<span style="grid-column:${index / 7 + 1}">${date.toLocaleDateString(undefined, { month: 'short' })}</span>`);
    }
    const key = dayKey(date);
    const count = state.days[key] ?? 0;
    const shade = count >= 15 ? 4 : count >= 8 ? 3 : count >= 4 ? 2 : count ? 1 : 0;
    const label = `${date.toLocaleDateString(undefined, { dateStyle: 'medium' })} · ${count} ${count === 1 ? 'command' : 'commands'}`;
    return date > today ? '<span class="day future"></span>' : `<span class="day heat-${shade} ${key === dayKey(today) ? 'today' : ''}" title="${escape(label)}"></span>`;
  }).join('');
  const sum = Object.values(state.days).reduce((total, count) => total + count, 0);
  const activeDays = Object.keys(state.days).length;
  return `<section class="side-card activity">
    <div class="side-title">${icon('calendar', 19)}<h2>Practice activity</h2></div>
    <p>${sum ? `${sum} commands practiced across ${activeDays} active ${activeDays === 1 ? 'day' : 'days'}` : 'Your practice will show up here.'}</p>
    <div class="heatmap" role="img" aria-label="Practice activity for the last sixteen weeks. ${sum} commands practiced overall.">
      <div class="months" aria-hidden="true">${months.join('')}</div>
      <div class="weekdays" aria-hidden="true"><span>Mon</span><span>Wed</span><span>Fri</span></div>
      <div class="heat-grid" aria-hidden="true">${cells}</div>
    </div>
    <div class="heat-legend" aria-hidden="true">Less ${[0, 1, 2, 3, 4].map(shade => `<i class="day heat-${shade}"></i>`).join('')} More</div>
  </section>`;
}

function journey() {
  const current = levelIndex(state.xp);
  const next = levels[current + 1];
  const progress = next ? Math.floor((state.xp - levels[current].xp) / (next.xp - levels[current].xp) * 100) : 100;
  return `<section class="side-card journey">
    <div class="side-title">${icon('flag', 19)}<h2>Learning path</h2></div>
    <ol class="level-list">${levels.map((level, index) => `
      <li class="${index === current ? 'current' : index > current ? 'locked' : 'cleared'}">
        <span class="level-symbol">${index > current ? icon('lock', 15) : index < current ? icon('check', 16) : icon('terminal', 17)}</span>
        <div><strong>${level.title}</strong><small>${level.detail}</small></div>
        <span class="level-state">${index === current ? 'Current' : index > current ? `${level.xp} XP` : 'Cleared'}</span>
      </li>`).join('')}</ol>
    <div class="journey-progress"><span>${next ? 'XP to next level' : 'All levels unlocked'}</span><strong>${next ? `${state.xp} / ${next.xp} XP` : `${state.xp} XP`}</strong></div>
    <div class="meter" role="progressbar" aria-label="Progress toward next level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}"><i style="width:${progress}%"></i></div>
  </section>`;
}

function trackCard(track) {
  const available = commands.filter(command => command.track === track.id);
  const mastered = available.filter(command => state.history[command.id]?.correct).length;
  return `<button class="track-card" data-start="track" data-value="${track.id}">
    ${trackIcon(track)}
    <span class="track-name">${track.name}</span>
    <span class="track-label">${track.label}</span>
    <span class="track-bottom"><span>${mastered ? `${mastered} / ${available.length} learned` : `${available.length} commands`}</span>${icon('chevron', 16)}</span>
  </button>`;
}

function home() {
  const current = levelIndex(state.xp);
  const learning = levels[current];
  const seen = Object.values(state.history).filter(entry => entry.correct).length;
  return `<section class="intro">
    <h1>Your training ground<span>.</span></h1>
    <p>Build real terminal instincts, one command at a time.</p>
  </section>
  <section class="hero">
    <div class="hero-copy">
      <span class="hero-label">${icon('terminal', 15)} GUIDED TRAINING</span>
      <h2>${['Terminal fundamentals', 'Everyday workflows', 'Advanced workflows'][current]}</h2>
      <p>${['Start with everyday commands, then work your way up to real engineering workflows.', 'Build fluency with options, debugging commands, and project workflows.', 'Put your command recall to work with pipelines, cloud tooling, and deployments.'][current]}</p>
      <div class="hero-actions">
        ${state.active ? `<a class="button primary" href="#round">${icon('play', 16)} ${state.active.index === ROUND_SIZE ? 'View results' : 'Resume round'} ${icon('arrow', 17)}</a>` :
          `<button class="button primary" data-start="guided" data-value="${current}">${icon('play', 16)} Start training ${icon('arrow', 17)}</button>`}
        <span><i></i> ${learning.name} · 10 commands</span>
      </div>
    </div>
    <img class="hero-art" src="assets/terminal-hero.jpg" alt="" width="780" height="520">
  </section>
  <div class="dashboard">
    <section class="tracks-panel">
      <div class="section-head"><div><h2>Practice by tool</h2><p>Pick a tool and jump into a 10-command round.</p></div><a class="text-link" href="#practice">All practice ${icon('arrow', 16)}</a></div>
      <div class="track-grid">${tracks.map(trackCard).join('')}</div>
    </section>
    <aside class="sidebar" aria-label="Your progress">
      ${journey()}
      ${activity()}
      <div class="side-card mini-stats"><span><strong>${seen}</strong> commands learned</span><span><strong>${state.rounds}</strong> rounds completed</span></div>
    </aside>
  </div>`;
}

function practice() {
  return `<section class="intro"><h1>Practice<span>.</span></h1><p>Choose a tool or difficulty for a 10-command round.</p></section>
    <div class="tabs" aria-label="Practice mode">
      <button data-tab="track" aria-pressed="${tab === 'track'}">${icon('grid', 17)} By tool</button>
      <button data-tab="difficulty" aria-pressed="${tab === 'difficulty'}">${icon('layers', 17)} By difficulty</button>
    </div>
    ${tab === 'track' ? `<div class="track-grid practice-grid">${tracks.map(trackCard).join('')}</div>` :
      `<div class="track-grid practice-grid">${levels.map((level, index) => `<button class="track-card difficulty" data-start="difficulty" data-value="${index}">
        <span class="tile-icon ${['green', 'violet', 'peach'][index]}">${icon('layers', 24)}</span>
        <span class="track-name">${level.name}</span><span class="track-label">${level.detail}</span>
        <span class="track-bottom"><span>${commands.filter(command => command.level === index).length} commands</span>${icon('chevron', 16)}</span>
      </button>`).join('')}</div>`}
    <p class="practice-note">${icon('target', 17)} Each round draws from the selected pool. Keep playing to work through every command.</p>`;
}

function library() {
  return `<section class="intro"><h1>Command library<span>.</span></h1><p>Look up all ${commands.length} commands and their references.</p></section>
    <div class="library-filters">
      <label class="search-box">${icon('search', 19)}<input type="search" id="library-search" placeholder="Search commands or descriptions" aria-label="Search commands or descriptions" value="${escape(librarySearch)}"></label>
      <label><span class="sr-only">Filter by tool</span><select id="library-track"><option value="all">All tools</option>${tracks.map(track => `<option value="${track.id}" ${libraryTrack === track.id ? 'selected' : ''}>${track.name}</option>`).join('')}</select></label>
      <label><span class="sr-only">Filter by difficulty</span><select id="library-level"><option value="all">All difficulties</option>${levels.map((level, index) => `<option value="${index}" ${libraryLevel === String(index) ? 'selected' : ''}>${level.name}</option>`).join('')}</select></label>
    </div>
    <div id="library-list"></div>
    <details class="side-card sources"><summary>Command references</summary>
      <ul>${tracks.map(track => `<li><strong>${track.name}</strong><span>${track.sources.map(([label, url]) => `<a href="${url}" target="_blank" rel="noreferrer">${label}</a>`).join('')}</span></li>`).join('')}</ul>
    </details>`;
}

function updateLibrary() {
  const query = librarySearch.toLowerCase().trim();
  const matches = commands.filter(command => (libraryTrack === 'all' || command.track === libraryTrack) &&
    (libraryLevel === 'all' || command.level === Number(libraryLevel)) &&
    [command.command, command.prompt, ...command.aliases].some(text => text.toLowerCase().includes(query)));
  document.querySelector('#library-list').innerHTML = `<p class="result-count" role="status">${matches.length} ${matches.length === 1 ? 'command' : 'commands'}</p>
    ${matches.length ? `<div class="library-rows">${matches.map(command => {
      const track = tracksById[command.track];
      return `<article class="library-row">${trackIcon(track, 18)}<div><code>${escape(command.command)}</code><p>${escape(command.prompt)}</p></div>
        <span class="library-difficulty">${levels[command.level].name}</span></article>`;
    }).join('')}</div>` : '<p class="empty">No matching commands.</p>'}`;
}

function roundTitle(round) {
  if (round.mode === 'track') return tracksById[round.value].name;
  return round.mode === 'guided' ? 'Guided training' : levels[round.value].name;
}

function game(round) {
  const card = round.cards[round.index];
  const command = byId[card.id];
  const track = tracksById[command.track];
  const discover = card.mode === 'discover';
  const feedback = round.feedback;
  const final = feedback?.final;
  const answered = round.results.length;
  const overridden = round.results[round.index]?.overridden;
  const correctLabel = overridden ? 'Marked correct' : 'Correct';
  const showBreakdown = final && round.attempts === 3 && (!feedback.correct || overridden);
  return `<div class="round-wrap">
    <div class="round-top"><a class="text-link" href="#${round.mode === 'guided' ? 'home' : 'practice'}">${icon('back', 17)} Pause round</a><span>${roundTitle(round)}</span></div>
    <div class="round-status"><strong>Command ${round.index + 1} of ${ROUND_SIZE}</strong><span>${answered} completed</span></div>
    <div class="segments" aria-hidden="true">${round.cards.map((_, index) => `<i class="${index < answered ? (round.results[index].correct ? 'complete' : 'missed') : index === round.index ? 'here' : ''}"></i>`).join('')}</div>
    <section class="game-card">
      <div class="game-tags">${trackIcon(track, 19)} <strong>${track.name}</strong><span class="tag">${levels[command.level].name}</span><span class="tag purple">${discover ? 'New command' : card.review ? 'Review' : 'Recall'}</span></div>
      <h1>${discover ? 'What does this command do?' : 'Which command does this?'}</h1>
      ${discover ? `<pre class="command-prompt"><span aria-hidden="true">$</span> <code>${escape(command.command)}</code></pre>` : `<p class="description">${escape(command.prompt)}</p>`}
      <form id="answer-form" autocomplete="off">
        <label class="sr-only" for="answer">${discover ? 'Describe what the command does' : 'Type the command'}</label>
        ${final ? '' : `<div class="answer-box ${discover ? 'prose-answer' : ''}">${discover ? icon('book', 20) : '<span class="prompt-sign" aria-hidden="true">$</span>'}<input id="answer" name="answer" required placeholder="${discover ? 'Describe it in your own words…' : 'Type the command…'}" spellcheck="false" autocapitalize="off"></div>`}
        ${round.hint && !final ? `<p class="hint-box">${icon('bulb', 18)} ${escape(command.hint)}</p>` : ''}
        ${feedback ? `<div class="feedback ${feedback.correct ? 'right' : 'wrong'}" role="status">
          ${icon(feedback.correct ? 'check' : 'cross', 20)}<div><strong>${feedback.correct ? `${correctLabel} · +${feedback.xp} XP` : final ? 'Out of attempts' : 'Try again'}</strong>
            <span>${final ? (discover ? escape(command.prompt) : `<code>${escape(command.command)}</code>${feedback.correct ? '' : ` · ${escape(command.prompt)}`}`) : discover ? 'Include the command’s main action and what it applies to.' : 'Check the command name, options, and arguments.'}</span></div>
        </div>` : ''}
        ${showBreakdown ? `<section class="command-breakdown" aria-labelledby="breakdown-heading">
          <h2 id="breakdown-heading">Command breakdown</h2>
          <dl>${command.breakdown.map(([part, meaning]) =>
            `<div><dt><code>${escape(part)}</code></dt><dd>${escape(meaning)}</dd></div>`).join('')}</dl>
        </section>` : ''}
        <div class="answer-actions">
          ${final && !feedback.correct ? '<button class="button secondary" type="button" data-mark-correct>I was correct</button>' : ''}
          ${final ? `<button class="button primary next-button" type="submit">${answered === ROUND_SIZE ? 'See results' : 'Next command'} ${icon('arrow', 17)}</button>` :
            `<button class="button secondary" type="button" data-hint aria-expanded="${round.hint}">${icon('bulb', 18)} ${round.hint ? 'Hide hint' : 'Show hint'}</button>
             <button class="button secondary" type="button" data-fail-question>I don't know</button>
             <span class="attempts" aria-label="${3 - round.attempts} attempts left">${Array.from({ length: 3 }, (_, index) => `<i class="${index >= 3 - round.attempts ? 'used' : ''}">${icon('heart', 17)}</i>`).join('')} <span>${3 - round.attempts} left</span></span>
             <button class="button primary" type="submit">Check answer ${icon('arrow', 17)}</button>`}
        </div>
      </form>
    </section>
  </div>`;
}

function results(round) {
  const count = round.results.filter(result => result.correct).length;
  const earned = round.results.reduce((sum, result) => sum + result.xp, 0);
  const unlocked = levelIndex(state.xp) > round.startedLevel;
  return `<div class="round-wrap results-wrap">
    <section class="game-card result-card"><span class="tile-icon violet">${icon('trophy', 31)}</span><h1>Round complete<span>.</span></h1>
      <p>${roundTitle(round)} · ${ROUND_SIZE} commands</p>
      <div class="score"><div><strong>${count}/${ROUND_SIZE}</strong><span>Correct</span></div><div><strong>+${earned}</strong><span>XP earned</span></div></div>
      ${unlocked ? `<p class="unlock-message">${icon('flag', 18)} Level unlocked · ${levels[levelIndex(state.xp)].name}</p>` : ''}
      <div class="result-actions"><a class="button secondary" href="#home">Back to overview</a><button class="button primary" data-start="${round.mode}" data-value="${round.mode === 'guided' ? levelIndex(state.xp) : round.value}">Play again ${icon('arrow', 16)}</button></div>
    </section>
    <section class="side-card results-review"><h2>Round review</h2>
    <ul>${round.results.map(result => {
      const command = byId[result.id];
      return `<li><span class="${result.correct ? 'review-correct' : 'review-wrong'}" aria-label="${result.correct ? 'Correct' : 'Missed'}">${icon(result.correct ? 'check' : 'cross', 17)}</span><div><code>${escape(command.command)}</code><p>${escape(command.prompt)}</p></div></li>`;
    }).join('')}</ul></section>
  </div>`;
}

function render({ focus = false } = {}) {
  const requested = location.hash.slice(1);
  const page = ['home', 'practice', 'library', 'round'].includes(requested) && (requested !== 'round' || state.active) ? requested : 'home';
  renderHeader(page);
  const round = state.active;
  app.dataset.page = page;
  app.innerHTML = page === 'home' ? home() : page === 'practice' ? practice() : page === 'library' ? library() :
    round.index === ROUND_SIZE ? results(round) : game(round);
  if (page === 'library') updateLibrary();
  renderProgressStatus();
  if (focus) {
    const node = (page === 'round' && app.querySelector('#answer, .next-button')) || app.querySelector('h1');
    if (node && node.tagName === 'H1') node.tabIndex = -1;
    node?.focus({ preventScroll: true });
  }
}

function openRound(mode, value) {
  if (!canChangeProgress()) return;
  if (state.active?.index < ROUND_SIZE && state.active.results.length < ROUND_SIZE) {
    const same = state.active.mode === mode && state.active.value === value;
    if (same) {
      location.hash = 'round';
      return;
    }
    if (!confirm('Start a new round? Your completed commands and XP are saved.')) return;
  }
  state.active = prepareRound(state, mode, value);
  save();
  if (location.hash === '#round') {
    window.scrollTo(0, 0);
    render({ focus: true });
  } else location.hash = 'round';
}

app.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.start) {
    const mode = button.dataset.start;
    openRound(mode, mode === 'track' ? button.dataset.value : Number(button.dataset.value));
  } else if (button.dataset.tab) {
    tab = button.dataset.tab;
    render();
    app.querySelector(`[data-tab="${tab}"]`).focus();
  } else if (button.hasAttribute('data-mark-correct')) {
    if (!canChangeProgress() || !markAnswerCorrect(state)) return;
    save();
    render({ focus: true });
  } else if (button.hasAttribute('data-fail-question')) {
    if (!canChangeProgress() || !failQuestion(state)) return;
    save();
    render({ focus: true });
  } else if (button.hasAttribute('data-hint') && canChangeProgress()) {
    const draft = document.querySelector('#answer').value;
    const round = state.active;
    round.hint = !round.hint;
    round.hintUsed ||= round.hint;
    save();
    render();
    document.querySelector('#answer').value = draft;
    app.querySelector('[data-hint]').focus();
  }
});

app.addEventListener('submit', event => {
  if (event.target.id !== 'answer-form') return;
  event.preventDefault();
  if (!canChangeProgress()) return;
  const round = state.active;
  if (round.feedback?.final) {
    round.index++;
    round.attempts = 0;
    round.feedback = null;
    round.hint = false;
    round.hintUsed = false;
    if (round.index === ROUND_SIZE) window.scrollTo(0, 0);
  } else if (!submitAnswer(state, new FormData(event.target).get('answer'))) return;
  save();
  render({ focus: true });
});

app.addEventListener('input', event => {
  if (event.target.id !== 'library-search') return;
  librarySearch = event.target.value;
  updateLibrary();
});

app.addEventListener('change', event => {
  if (event.target.id === 'library-track') libraryTrack = event.target.value;
  else if (event.target.id === 'library-level') libraryLevel = event.target.value;
  else return;
  updateLibrary();
});

window.addEventListener('hashchange', () => {
  window.scrollTo(0, 0);
  render({ focus: true });
});
if (standalone) {
  state = readLocalProgress() ?? state;
  render({ focus: location.hash === '#round' });
} else {
  try { pending = readPendingProgress(); }
  catch { /* Browser backup may be unavailable. */ }
  if (pending) {
    state = pending.state;
    revision = pending.revision;
    void syncProgress();
    render({ focus: location.hash === '#round' });
  } else {
    void loadProgress();
  }
}
