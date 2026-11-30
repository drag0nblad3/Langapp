import * as S from './store.js';
import { Rating, describeInterval as describeIntervalFor, recall } from './srs.js';
import { speak as speakRaw, listen, record, similarity, languageVoices, setVoice, setMixVoices, setSpeechLang, recognitionAvailable, ttsAvailable } from './speech.js';
import {
  initContent, PACK, LETTER_GROUPS, LETTER_BY_UNIT, CONFUSE, WORDS, WORD_BY_ID, GRAMMAR_BY_ID,
  STORY_LIST, STORY_BY_ID, LESSON_LIST, LESSON_BY_ID, DRILL_BY_ID, RULE_BY_ID, GRAMMAR_LESSON, GLYPHS, GLYPH_BY_CHAR, exampleFor, examplesFor, formExample, drillForms,
  wordUnits, romanize, parseRuby,
} from './content.js';
import { LANGUAGES, DEFAULT_LANGUAGE } from '../langs/index.js';

const $ = (sel, root = document) => root.querySelector(sel);
const app = $('#app');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cfg = () => S.state.settings;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
/** Quiet mode: no sound at all, for when audio can't be used. */
const quiet = () => cfg().quiet || !ttsAvailable();
function speak(text, opts) { return cfg().quiet ? Promise.resolve() : speakRaw(text, opts); }
function applyQuiet() { document.body.classList.toggle('quiet', !!cfg().quiet); }
const romanHTML = (reading) => { const r = romanize(reading); return r ? `<p class="roman">${esc(r)}</p>` : ''; };

// ---------------------------------------------------------------- icons

const ICON = {
  play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>',
  slow: '<path d="M4 6v12l8-6zM13 6v12l7-6z" fill="currentColor" opacity=".55"/>',
  mic: '<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  rec: '<circle cx="12" cy="12" r="6" fill="currentColor"/>',
  stop: '<rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/>',
  you: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20a8 8 0 0 1 16 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  plus: '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  x: '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  back: '<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  book: '<path d="M4 5.5C6.5 4 9.5 4 12 6c2.5-2 5.5-2 8-.5V19c-2.5-1.5-5.5-1.5-8 .5-2.5-2-5.5-2-8-.5z M12 6v13.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  grid: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  gear: '<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M19.4 13a7.5 7.5 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7.6 7.6 0 0 0-1.7-1L15 3.5h-4l-.4 2.5a7.6 7.6 0 0 0-1.7 1l-2.4-1-2 3.4L6.6 11a7.5 7.5 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7.6 7.6 0 0 0 1.7 1l.3 2.5h4l.4-2.5a7.6 7.6 0 0 0 1.7-1l2.4 1 2-3.4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2.2 1.2-3.6 2.3-4.6.2 1.6 1 2.6 2 2.9C10.8 8.6 11 5.5 12 3z" fill="currentColor"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.8" fill="currentColor"/>',
  mute: '<path d="M4 9h4l5-4v14l-5-4H4zM16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  sound: '<path d="M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  prev: '<path d="M6 5v14M19 5.5v13L9 12z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  next: '<path d="M18 5v14M5 5.5v13L15 12z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
  pause: '<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  ear: '<path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0M10 9.5a2 2 0 0 1 4 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
};
const icon = (name, size = 20) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true">${ICON[name]}</svg>`;

// ---------------------------------------------------------------- shared rendering

/** Ruby markup → HTML. With no explicit choice, follows the settings, which can hide the
 *  reading over characters the learner has already learned. */
function rubyHTML(segments, furigana = null) {
  const auto = furigana === null;
  const on = auto ? cfg().furigana : furigana;
  const knownRuby = (t) => auto && cfg().hideKnownRuby && [...t].every((ch) => GLYPH_BY_CHAR[ch] && S.glyphLearned(ch));
  return segments.map((s) => (s.r && on && !knownRuby(s.t) ? `<ruby>${esc(s.t)}<rt>${esc(s.r)}</rt></ruby>` : esc(s.t))).join('');
}

function tokenClass(t) {
  if (t.kind === 'word') return S.isLearnedWord(t.id) ? 'tok known' : 'tok new';
  if (t.kind === 'punct') return 'tok punct';
  return `tok ${t.kind}`;
}

// No space before closing punctuation or after opening punctuation.
const NO_SPACE_BEFORE = /^[.,!?;:%)\]」』。、？！…]/;
const NO_SPACE_AFTER = /[¡¿(\[「『]$/;
function lineHTML(tokens, attrs = (j) => '') {
  const gap = PACK.usesSpaces ? ' ' : cfg().spacing ? '<span class="sp"> </span>' : '';
  return tokens.map((t, j) => {
    const html = `<span class="${tokenClass(t)}" ${attrs(j)}>${rubyHTML(t.segments)}</span>`;
    const prev = tokens[j - 1];
    const sep = j && gap && !NO_SPACE_BEFORE.test(t.plain) && !NO_SPACE_AFTER.test(prev.plain) ? gap : '';
    return sep + html;
  }).join('');
}

function wordHTML(w, big = false) {
  return `<span class="tl ${big ? 'tl-big' : ''}">${rubyHTML(w.segments)}</span>`;
}

function sayWord(w) { return speak(w.plain, { rate: cfg().rate }); }

let toastTimer;
function toast(msg) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

// ---------------------------------------------------------------- time tracking

let activeSince = null;
function startClock() { if (!activeSince) activeSince = Date.now(); }
function stopClock() { if (activeSince) { S.addTime(Date.now() - activeSince); activeSince = null; } }
document.addEventListener('visibilitychange', () => { if (document.hidden) stopClock(); else if (studying()) startClock(); });
setInterval(() => { if (activeSince) { stopClock(); startClock(); } }, 30000);
const studying = () => /^#\/(session|practice|check|read\/|grammar\/)/.test(location.hash);

// ---------------------------------------------------------------- router

const routes = [
  [/^#\/?$|^#\/today$/, viewToday, 'today'],
  [/^#\/known\/(letters|glyphs|words|sentences)$/, viewKnown, 'today'],
  [/^#\/read$/, viewStories, 'read'],
  [/^#\/read\/(\w+)$/, viewReader, 'read'],
  [/^#\/grammar$/, viewGrammar, 'grammar'],
  [/^#\/grammar\/([\w-]+)$/, viewLesson, 'grammar'],
  [/^#\/progress$/, viewProgress, 'progress'],
  [/^#\/settings$/, viewSettings, 'settings'],
  [/^#\/session$/, viewSession, null],
  [/^#\/practice$/, viewPractice, null],
  [/^#\/check$/, viewCheck, null],
  [/^#\/listen$/, viewHandsFree, null],
  [/^#\/listen\/(\w+)$/, viewListen, null],
];

let cleanup = null;
function route() {
  if (cleanup) { cleanup(); cleanup = null; }
  closeSheet();
  stopClock();
  const h = location.hash || '#/today';
  for (const [re, view, tab] of routes) {
    const m = h.match(re);
    if (m) {
      document.body.dataset.tab = tab || '';
      document.querySelectorAll('.tabbar a').forEach((a) => a.classList.toggle('on', a.dataset.tab === tab));
      $('.tabbar').hidden = !tab;
      window.scrollTo(0, 0);
      cleanup = view(...m.slice(1)) || null;
      if (studying()) startClock();
      return;
    }
  }
  location.hash = '#/today';
}
window.addEventListener('hashchange', route);

// ---------------------------------------------------------------- Today

let installPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); installPrompt = e; if (!location.hash || location.hash === '#/today') route(); });

function viewToday() {
  S.addDailyExtras();
  const d = S.today();
  const due = S.dueCounts();
  const pending = due.learn + due.review;
  const newLeft = S.pickNew() ? S.newBudget() : 0;
  const minutes = Math.round(d.ms / 60000);
  const goal = cfg().goalMinutes;
  const pct = Math.min(100, Math.round((minutes / goal) * 100));
  const streak = S.streak();
  const lettersKnown = Object.keys(S.state.cards).filter((id) => id.startsWith('k:')).length;
  const lettersTotal = Object.keys(LETTER_BY_UNIT).length;
  const wordsKnown = WORDS.filter((w) => S.isLearnedWord(w.id)).length;
  const sentences = Object.keys(S.state.cards).filter((id) => id.startsWith('s:')).length;
  const glyphsKnown = GLYPHS.filter((g) => S.state.cards[S.glyphId(g.char)]).length;
  const rec = S.recommendedStory();
  const fresh = !Object.keys(S.state.cards).length;
  const anything = pending + newLeft > 0;
  const canPractice = S.practiceCount() > 0;

  app.innerHTML = `
    <header class="top">
      <div>
        <p class="eyebrow">${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}${Object.keys(LANGUAGES).length > 1 ? ` · <a href="#/settings" class="lang-link">${esc(PACK.name)}</a>` : ''}</p>
        <h1 class="tl">${fresh ? PACK.ui.welcome : PACK.ui.greeting(new Date().getHours())}</h1>
      </div>
      <div class="streak ${streak ? 'lit' : ''}" title="Day streak">${icon('flame', 22)}<b>${streak}</b></div>
    </header>

    ${fresh ? `<section class="card intro">
      <p>Welcome to <b>Hibi</b> (日々, "day by day"). ${PACK.ui.intro}</p>
      <p class="muted">About 15 minutes a day. Turn your sound on.</p>
    </section>` : ''}

    ${S.backupDue() ? `<section class="card backup-card">
      <p><b>Back up your progress.</b> It is saved on this phone only, so clearing the browser's data or losing the phone would erase it. ${S.state.backup?.last ? `Last backup: ${Math.round((Date.now() - S.state.backup.last) / 864e5)} days ago.` : 'You haven\'t made one yet.'}</p>
      <div class="row-btns"><button class="btn primary" data-action="export">Export backup</button><button class="btn ghost" data-action="snoozebackup">Later</button></div>
      <p class="muted small">Keep the file somewhere safe, like Google Drive. Restore it in Settings.</p>
    </section>` : ''}

    <section class="card session-card">
      <div class="goal">
        <div class="ring" style="--p:${pct}"><span>${minutes}<small>/${goal}m</small></span></div>
        <div class="counts">
          <div><b>${pending}</b><span>to review</span></div>
          <div><b>${newLeft}</b><span>new today</span></div>
          <div><b>${d.reviews}</b><span>done today</span></div>
        </div>
      </div>
      ${anything
        ? `<a class="btn primary big" href="#/session">${fresh ? 'Start your first lesson' : pending ? 'Start session' : 'Learn something new'}</a>`
        : `<p class="done-msg">${icon('check', 18)} All caught up for today. ${S.forecastTomorrow()} reviews tomorrow.</p>
           ${moreButtons()}`}
      ${anything && canPractice ? `<a class="btn ghost wide more" href="#/practice">${icon('refresh', 18)} Extra practice</a>` : ''}
      ${hfPool().length >= HF_MIN ? `<a class="btn ghost wide more" href="#/listen">${icon('ear', 18)} Listen hands-free</a>` : ''}
    </section>

    ${rec && wordsKnown >= 5 ? `<a class="card story-rec" href="#/read/${rec.story.id}">
      <p class="eyebrow">Read next</p>
      <div class="story-row">
        <div><h2 class="tl">${lineHTML(rec.story.titleTokens)}</h2><p class="muted">${esc(rec.story.en)}</p></div>
        ${coverageBadge(rec.coverage)}
      </div>
    </a>` : ''}

    ${(() => {
      const r = S.rereadStory();
      return r && wordsKnown >= 5 ? `<a class="card story-rec reread" href="#/read/${r.story.id}">
      <p class="eyebrow">Read again</p>
      <div class="story-row">
        <div><h2 class="tl">${lineHTML(r.story.titleTokens)}</h2><p class="muted">${esc(r.story.en)}</p><p class="muted small">Read ${r.times === 1 ? 'once' : `${r.times} times`}. Try it with the English hidden.</p></div>
        ${coverageBadge(r.coverage)}
      </div>
    </a>` : '';
    })()}

    ${(() => {
      const l = S.nextLesson();
      return l ? `<a class="card story-rec lesson-rec" href="#/grammar/${l.id}">
      <p class="eyebrow">New grammar lesson</p>
      <div class="story-row"><div><h2>${titleHTML(l.title)}</h2><p class="muted">${esc(l.summary || '')}</p></div><span class="go">${icon('book', 22)}</span></div>
    </a>` : '';
    })()}

    <section class="stats">
      ${lettersTotal ? `<a class="stat" href="#/known/letters"><b>${lettersKnown}<small>/${lettersTotal}</small></b><span>${esc(PACK.letters.name)}</span></a>` : ''}
      ${glyphsKnown ? `<a class="stat" href="#/known/glyphs"><b>${glyphsKnown}<small>/${GLYPHS.length}</small></b><span>${esc(PACK.glyphs.name)}</span></a>` : ''}
      <a class="stat" href="#/known/words"><b>${wordsKnown}<small>/${WORDS.length}</small></b><span>words</span></a>
      <a class="stat" href="#/known/sentences"><b>${sentences}</b><span>sentences saved</span></a>
    </section>

    ${installPrompt ? `<button class="btn ghost wide" data-action="install">Install Hibi on your home screen</button>` : ''}
  `;
}

function coverageBadge(c) {
  const p = Math.round(c * 100);
  const cls = p >= 90 ? 'good' : p >= 70 ? 'ok' : 'hard';
  return `<span class="cov ${cls}" title="Words you know">${p}%<small>known</small></span>`;
}

// ---------------------------------------------------------------- Known items (browse)
// A read-only grid of everything started in one deck, opened from the Today counts.
// Tapping plays the item; it never grades or reschedules anything.

const knownOpts = { sort: 'newest', hideEN: false };

function knownItems(kind) {
  const cards = S.state.cards;
  const ids = Object.keys(cards); // insertion order = the order things were started
  const pick = (prefix) => ids.filter((id) => id.startsWith(prefix)).map((id) => ({ id, card: cards[id], key: id.slice(prefix.length) }));
  if (kind === 'letters') return pick('k:').filter((x) => LETTER_BY_UNIT[x.key]).map((x) => ({ ...x, item: LETTER_BY_UNIT[x.key] }));
  if (kind === 'glyphs') return pick('h:').filter((x) => GLYPH_BY_CHAR[x.key]).map((x) => ({ ...x, item: GLYPH_BY_CHAR[x.key] }));
  if (kind === 'words') return pick('r:').filter((x) => WORD_BY_ID[x.key]).map((x) => ({ ...x, item: WORD_BY_ID[x.key] }));
  return pick('s:').map((x) => {
    const [story, line] = [x.key.slice(0, x.key.lastIndexOf(':')), +x.key.slice(x.key.lastIndexOf(':') + 1)];
    const l = STORY_BY_ID[story]?.parsed[line];
    return l ? { ...x, item: l, story, line } : null;
  }).filter(Boolean);
}

function viewKnown(kind) {
  if (kind === 'glyphs' && !GLYPHS.length) { location.hash = '#/today'; return; }
  if (kind === 'letters' && !PACK.letters) { location.hash = '#/today'; return; }
  const title = { letters: cap(PACK.letters?.name || 'letters'), glyphs: cap(PACK.glyphs?.name || ''), words: 'Words', sentences: 'Saved sentences' }[kind];
  let items = knownItems(kind);
  const now = Date.now();
  if (knownOpts.sort === 'weakest') {
    // learning cards first, then by how likely you are to remember right now
    const score = (c) => (c.state === 'review' ? recall(c, now) : -1 + (c.step || 0) * 0.01);
    items = items.map((x, i) => ({ ...x, i, sc: score(x.card) })).sort((a, b) => a.sc - b.sc || a.i - b.i);
  } else items = items.reverse();

  const tile = (x) => {
    const st = S.strength(x.card);
    if (kind === 'letters') return `<button class="ktile ${st}" data-action="say" data-text="${esc(x.item.unit)}"><span class="tl">${esc(x.item.unit)}</span><small class="en">${esc(x.item.answers[0])}</small><i class="dot"></i></button>`;
    if (kind === 'glyphs') return `<button class="ktile glyph ${st}" data-action="knownglyph" data-id="${esc(x.item.char)}"><span class="tl">${esc(x.item.char)}</span><small class="en">${esc(x.item.en.split(/[;,]/)[0])}</small><i class="dot"></i></button>`;
    if (kind === 'words') {
      const w = x.item;
      const roman = romanize(w.reading || '');
      return `<button class="ktile word ${st}" data-action="sayword" data-id="${w.id}"><span class="tl">${rubyHTML(w.segments)}</span>${roman && roman !== w.plain ? `<small class="roman">${esc(roman)}</small>` : ''}<small class="en">${esc(w.en)}</small><i class="dot"></i></button>`;
    }
    return `<button class="ktile sent ${st}" data-action="sayline" data-s="${esc(x.story)}" data-l="${x.line}"><span class="tl">${lineHTML(x.item.tokens)}</span><small class="en">${esc(x.item.en)}</small><i class="dot"></i></button>`;
  };

  const empty = {
    letters: `Start a session to learn your first ${esc(PACK.letters?.name || 'letters')}.`,
    glyphs: `${cap(PACK.glyphs?.name || '')} cards open up once you have started a word that uses them.`,
    words: 'Words you start learning will show up here.',
    sentences: 'Save a line while reading a story and it shows up here.',
  }[kind];

  app.innerHTML = `
    <header class="top reader-top">
      <a class="icon-btn" href="#/today" aria-label="Back">${icon('back')}</a>
      <div class="grow"><p class="eyebrow">${items.length} started</p><h1>${esc(title)}</h1></div>
    </header>
    ${items.length ? `
    <div class="listen-opts known-opts">
      <button class="chip ${knownOpts.sort === 'newest' ? 'on' : ''}" data-action="knownsort" data-sort="newest">Newest</button>
      <button class="chip ${knownOpts.sort === 'weakest' ? 'on' : ''}" data-action="knownsort" data-sort="weakest">Weakest first</button>
      <button class="chip ${knownOpts.hideEN ? 'on' : ''}" data-action="knownhide">Hide English</button>
    </div>
    <p class="muted small center">${knownOpts.hideEN ? 'Say the meaning to yourself, then tap to check and hear it.' : 'Tap to hear. Browsing here doesn\'t change your reviews.'}</p>
    <div class="known-grid ${kind} ${knownOpts.hideEN ? 'hide-en' : ''}">${items.map(tile).join('')}</div>
    <div class="legend"><span><i class="dot learning"></i>learning</span><span><i class="dot review"></i>learned</span><span><i class="dot strong"></i>strong (3+ weeks)</span></div>`
    : `<section class="card"><p class="muted">${empty}</p></section>`}`;
}

// ---------------------------------------------------------------- Session

let session = null;

function viewSession() {
  S.addDailyExtras();
  session = { lastId: null, sinceNew: 0, done: 0, startedAt: Date.now() };
  nextInSession();
  const onKey = (e) => {
    if (e.key !== 'Enter' || e.target.tagName === 'INPUT') return;
    const b = $('[data-default]');
    if (b) { e.preventDefault(); b.click(); }
  };
  document.addEventListener('keydown', onKey);
  return () => document.removeEventListener('keydown', onKey);
}

function sessionFrame(inner, { label = '' } = {}) {
  let left; let total;
  if (session.practice) {
    left = session.queue.length;
    total = session.done + left;
  } else {
    const due = S.dueCounts();
    left = due.learn + due.review + (S.pickNew() ? S.newBudget() : 0);
    total = session.done + left;
  }
  const pct = total ? Math.round((session.done / total) * 100) : 100;
  app.innerHTML = `
    <div class="session">
      <div class="session-top">
        <a class="icon-btn" href="#/today" aria-label="${session.practice ? 'End practice' : 'End session'}">${icon('x')}</a>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <span class="left">${left}</span>
        <button class="icon-btn quiet-btn" data-action="quiet" aria-label="${cfg().quiet ? 'Turn sound on' : 'Quiet mode'}" title="${cfg().quiet ? 'Quiet mode is on' : 'Quiet mode'}">${icon(cfg().quiet ? 'mute' : 'sound', 18)}</button>
      </div>
      ${label ? `<p class="kind">${session.check ? 'Quick check · ' : session.practice ? 'Practice · ' : ''}${label}</p>` : ''}
      <div class="stage">${inner}</div>
    </div>`;
}

function nextInSession() {
  if (session.practice) {
    let id;
    while ((id = session.queue.shift()) && !S.state.cards[id]);
    if (!id) return practiceDone();
    return showCard(S.state.cards[id]);
  }
  const next = S.nextItem(session);
  if (!next) return sessionDone();
  if (next.teach) return showTeach(next.teach);
  showCard(next.card);
}

function showCard(c) {
  const kind = S.cardKind(c.id);
  if (c.reteach && !session.practice) return showReteach(c);
  if (c.teachForm && kind === 'conjugate' && !session.practice) return showFormTeach(c);
  if (kind === 'hear') return showHear(c);
  if (kind === 'build') return showBuild(c);
  if (kind === 'letter') return showLetter(c);
  if (kind === 'recognize') return showRecognize(c);
  if (kind === 'produce') return showProduce(c);
  if (kind === 'sentence') return showSentence(c);
  if (kind === 'grammar') return showDrill(c);
  if (kind === 'rule') return showRule(c);
  if (kind === 'listen') return showListenCard(c);
  if (kind === 'conjugate') return showConj(c);
  if (kind === 'glyph') return showGlyph(c);
  // unknown card: drop it
  delete S.state.cards[c.id];
  S.save();
  nextInSession();
}

function finishCard(id, rating) {
  if (session.practice) return finishPractice(id, rating);
  S.answer(id, rating);
  session.lastId = id;
  session.done += 1;
  session.sinceNew += 1;
  nextInSession();
}

function finishPractice(id, rating) {
  if (!session.missed) session.missed = new Set();
  if (!session.misses) session.misses = {};
  if (rating === Rating.Again && (session.misses[id] || 0) < 2) {
    // Bring a miss back a few cards later (at most twice), so a round always ends.
    session.misses[id] = (session.misses[id] || 0) + 1;
    session.queue.splice(Math.min(3, session.queue.length), 0, id);
    session.missed.add(id);
  } else {
    if (rating !== Rating.Again && !session.missed.has(id)) session.right += 1;
    session.done += 1;
  }
  S.notePractice(id);
  session.lastId = id;
  nextInSession();
}

function sessionDone() {
  stopClock(); startClock();
  const d = S.today();
  const rec = S.recommendedStory();
  app.innerHTML = `
    <div class="session done">
      <div class="stage center">
        <div class="seal">${esc(PACK.ui.sessionDone)}</div>
        <h1>Session complete</h1>
        <p class="muted">${session.done} cards this session · ${d.reviews} today · ${Math.round(d.ms / 60000)} min</p>
        ${rec && rec.coverage >= 0.5 ? `<p>Now read something you mostly understand:</p>
          <a class="card story-rec" href="#/read/${rec.story.id}"><div class="story-row"><div><h2 class="tl">${lineHTML(rec.story.titleTokens)}</h2><p class="muted">${esc(rec.story.en)}</p></div>${coverageBadge(rec.coverage)}</div></a>` : ''}
        <div class="more-row">${moreButtons()}</div>
        <a class="btn primary big" href="#/today">Done</a>
      </div>
    </div>`;
}

/** "Keep going" options once the daily queue is empty. */
function moreButtons() {
  const out = [];
  if (S.canCheckAhead()) out.push(`<a class="btn wide" href="#/check">${icon('check', 18)} Ready for the next batch? Quick check</a>`);
  if (S.practiceCount()) out.push(`<a class="btn wide" href="#/practice">${icon('refresh', 18)} Practice what you know</a>`);
  if (S.pickNew()) out.push(`<button class="btn wide" data-action="learnmore">${icon('plus', 18)} Learn ${MORE_NEW} more</button>`);
  return out.join('');
}
const MORE_NEW = 5;

// --- extra practice: drill known cards without changing their schedule

function viewPractice() {
  const queue = pendingPractice || S.practiceQueue();
  pendingPractice = null;
  if (!queue.length) { location.hash = '#/today'; return; }
  session = { practice: true, queue, total: queue.length, lastId: null, sinceNew: 0, done: 0, right: 0, startedAt: Date.now() };
  nextInSession();
  const onKey = (e) => {
    if (e.key !== 'Enter' || e.target.tagName === 'INPUT') return;
    const b = $('[data-default]');
    if (b) { e.preventDefault(); b.click(); }
  };
  document.addEventListener('keydown', onKey);
  return () => document.removeEventListener('keydown', onKey);
}

/** Optional check on today's new items; passing it opens the next batch. */
function viewCheck() {
  const queue = S.readyCheckQueue();
  if (!queue.length) { location.hash = '#/today'; return; }
  session = { practice: true, check: true, queue, total: queue.length, lastId: null, sinceNew: 0, done: 0, right: 0, startedAt: Date.now() };
  nextInSession();
  const onKey = (e) => {
    if (e.key !== 'Enter' || e.target.tagName === 'INPUT') return;
    const b = $('[data-default]');
    if (b) { e.preventDefault(); b.click(); }
  };
  document.addEventListener('keydown', onKey);
  return () => document.removeEventListener('keydown', onKey);
}

function checkDone() {
  stopClock(); startClock();
  const n = cfg().newPerDay;
  const passed = session.total && session.right / session.total >= S.CHECK_PASS;
  const need = Math.ceil(session.total * S.CHECK_PASS);
  app.innerHTML = `
    <div class="session done">
      <div class="stage center">
        <div class="seal">${icon(passed ? 'check' : 'refresh', 44)}</div>
        <h1>${passed ? 'Ready for more' : 'Not quite yet'}</h1>
        <p class="muted">${session.right} of ${session.total} right first time${passed ? '' : ` · ${need} needed`}</p>
        ${passed
          ? `<p>Today's words are sticking. You can start the next batch of ${n} now, or stop here and they'll be waiting tomorrow.</p>
             <div class="more-row"><button class="btn primary big" data-default data-action="nextbatch">${icon('plus', 18)} Start the next batch</button></div>`
          : `<p class="muted small">Give today's words a little longer to settle. A practice round helps, and you can take the check again any time.</p>
             <div class="more-row">
               <a class="btn wide" href="#/practice">${icon('refresh', 18)} Practice what you know</a>
               <button class="btn wide" data-action="practiceagain">${icon('check', 18)} Try the check again</button>
             </div>`}
        <a class="btn ${passed ? 'ghost' : 'primary'} big" href="#/today">${passed ? 'Not now' : 'Done'}</a>
      </div>
    </div>`;
}

function practiceDone() {
  if (session.check) return checkDone();
  stopClock(); startClock();
  const d = S.today();
  app.innerHTML = `
    <div class="session done">
      <div class="stage center">
        <div class="seal">${icon('check', 44)}</div>
        <h1>Practice round done</h1>
        <p class="muted">${session.right} of ${session.total} right first time · ${Math.round(d.ms / 60000)} min today</p>
        <p class="muted small">Practice doesn't change when cards are due, so your schedule stays on track.</p>
        <div class="more-row">
          <button class="btn wide" data-action="practiceagain">${icon('refresh', 18)} Another round</button>
          ${S.pickNew() ? `<button class="btn wide" data-action="learnmore">${icon('plus', 18)} Learn ${MORE_NEW} more</button>` : ''}
        </div>
        <a class="btn primary big" href="#/today">Done</a>
      </div>
    </div>`;
}

// --- teaching screens

function showTeach(pick) {
  session.sinceNew = 0;
  if (pick.kind === 'letter') {
    const k = pick.item;
    const group = LETTER_GROUPS.find((g) => g.id === k.group);
    const confuse = (CONFUSE[k.unit] || []).filter(S.isKnownLetter);
    sessionFrame(`
      <div class="teach">
        <p class="badge">New ${group.script}</p>
        ${k.first && group.note ? `<p class="note">${esc(group.note)}</p>` : ''}
        <button class="letter-big" data-action="say" data-text="${esc(k.unit)}">${esc(k.unit)}</button>
        <p class="roman">${esc(k.answers[0])}</p>
        ${confuse.length ? `<p class="muted small">Don't mix it up with ${confuse.map((c) => `<span class="tl">${c}</span> (${LETTER_BY_UNIT[c].answers[0]})`).join(', ')}.</p>` : ''}
        <p class="muted small">Tap the character to hear it. Say it out loud.</p>
      </div>
      <div class="actions"><button class="btn primary big" data-default data-action="taught" data-kind="letter" data-id="${esc(k.unit)}">Got it</button></div>
    `, { label: `${group.name} · new` });
    if (cfg().autoplay) speak(k.unit, { rate: cfg().rate });
    return;
  }
  if (pick.kind === 'glyph') {
    const g = pick.item;
    sessionFrame(`
      <div class="teach">
        <p class="badge">New ${esc(PACK.glyphs.name)}</p>
        ${glyphFaceHTML(g)}
        ${glyphInfoHTML(g)}
        <p class="muted small">You already know words with it. Look at its shape, then say its meaning to yourself.</p>
      </div>
      <div class="actions"><button class="btn primary big" data-default data-action="taught" data-kind="glyph" data-id="${esc(g.char)}">Got it</button></div>
    `, { label: `${cap(PACK.glyphs.name)} · new` });
    return;
  }
  const w = pick.item;
  const ex = exampleFor(w.id);
  sessionFrame(`
    <div class="teach">
      <p class="badge">New word</p>
      <button class="word-big" data-action="sayword" data-id="${w.id}">${wordHTML(w, true)}</button>
      ${romanHTML(w.reading)}
      <p class="meaning">${esc(w.en)}</p>
      <p class="muted small">${esc(w.pos)}${w.hint ? ` · ${esc(w.hint)}` : ''}</p>
      ${ex ? exampleHTML(ex) : ''}
    </div>
    <div class="actions"><button class="btn primary big" data-default data-action="taught" data-kind="word" data-id="${w.id}">Got it</button></div>
  `, { label: 'New word' });
  if (cfg().autoplay) sayWord(w);
}

function exampleHTML(ex) {
  return `<div class="example">
    <button class="icon-btn sm" data-action="say" data-text="${esc(ex.text)}" aria-label="Play">${icon('play', 16)}</button>
    <div><p class="tl">${lineHTML(ex.tokens)}</p><p class="muted small">${esc(ex.en)}</p></div>
  </div>`;
}

// --- letter card (type the reading)

function showLetter(c) {
  const kana = c.id.slice(2);
  const k = LETTER_BY_UNIT[kana];
  if (!k) { delete S.state.cards[c.id]; S.save(); return nextInSession(); }
  sessionFrame(`
    <form class="quiz" data-action="checkLetter" data-id="${esc(c.id)}">
      <div class="letter-big static">${esc(kana)}</div>
      <input class="answer" name="a" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="type the reading${PACK.romanName ? ` in ${PACK.romanName}` : ''}" aria-label="Reading">
      <div class="actions"><button class="btn primary big" type="submit">Check</button></div>
    </form>
  `, { label: cap(k.script || PACK.letters.name) });
  focusAnswer();
}

function checkLetter(form) {
  const id = form.dataset.id;
  const kana = id.slice(2);
  const k = LETTER_BY_UNIT[kana];
  const given = form.a.value.trim().toLowerCase();
  if (!given) return;
  const ok = k.answers.includes(given);
  speak(kana, { rate: cfg().rate });
  resultScreen({ id, ok, given, right: `<span class="letter-mid tl">${esc(kana)}</span> = <b>${esc(k.answers[0])}</b>${k.answers.length > 1 ? ` <span class="muted">(also ${k.answers.slice(1).join(', ')})</span>` : ''}` });
}

function resultScreen({ id, ok, given, right, extra = '', override = true, retried = false }) {
  const card = S.state.cards[id];
  const describeInterval = session.practice ? () => '' : describeIntervalFor;
  const stage = $('.stage');
  stage.innerHTML = `
    <div class="result ${ok ? 'ok' : 'bad'}">
      <div class="verdict">${icon(ok ? 'check' : 'x', 28)}<span>${ok ? (retried ? 'Got it on the second try' : 'Correct') : 'Not quite'}</span></div>
      ${!ok ? `<p class="muted">You answered <b>${esc(given)}</b></p>` : ''}
      <p class="right">${right}</p>
      ${extra}
    </div>
    <div class="actions row">
      ${ok && retried
        ? `<button class="btn primary" data-default data-action="rate" data-id="${esc(id)}" data-r="${Rating.Hard}">Continue <small>${describeInterval(card, Rating.Hard)}</small></button>`
        : ok
        ? `<button class="btn" data-action="rate" data-id="${esc(id)}" data-r="${Rating.Easy}">Too easy <small>${describeInterval(card, Rating.Easy)}</small></button>
           <button class="btn primary" data-default data-action="rate" data-id="${esc(id)}" data-r="${Rating.Good}">Continue <small>${describeInterval(card, Rating.Good)}</small></button>`
        : `${override ? `<button class="btn" data-action="rate" data-id="${esc(id)}" data-r="${Rating.Good}">I was right</button>` : ''}
           <button class="btn primary" data-default data-action="rate" data-id="${esc(id)}" data-r="${Rating.Again}">Continue</button>`}
    </div>`;
  setTimeout(() => $('[data-default]')?.focus(), 50);
}

// --- word recognition (see/hear → recall meaning)

function showRecognize(c) {
  const w = WORD_BY_ID[c.id.slice(2)];
  if (!w) { delete S.state.cards[c.id]; S.save(); return nextInSession(); }
  sessionFrame(`
    <div class="flash">
      <button class="word-big" data-action="sayword" data-id="${w.id}">${wordHTML(w, true)}</button>
      <p class="muted small">What does it mean?</p>
    </div>
    <div class="actions"><button class="btn primary big" data-default data-action="reveal" data-id="${esc(c.id)}">Show answer</button></div>
  `, { label: 'Word · meaning' });
  if (cfg().autoplay) sayWord(w);
}

function gradeButtons(id) {
  const c = S.state.cards[id];
  const describeInterval = session.practice ? () => '' : describeIntervalFor;
  const b = (r, label, cls = '') => `<button class="btn grade ${cls}" ${r === Rating.Good ? 'data-default' : ''} data-action="rate" data-id="${esc(id)}" data-r="${r}">${label}<small>${describeInterval(c, r)}</small></button>`;
  return `<div class="actions grades">
    ${b(Rating.Again, 'Forgot', 'again')}${b(Rating.Hard, 'Hard')}${b(Rating.Good, 'Got it', 'primary')}${b(Rating.Easy, 'Easy')}
  </div>`;
}

function reveal(id) {
  const kind = S.cardKind(id);
  const stage = $('.stage');
  if (kind === 'recognize' || kind === 'hear') {
    const w = WORD_BY_ID[id.slice(2)];
    const ex = variedExample(w.id, S.state.cards[id]?.reps || 0);
    stage.innerHTML = `
      <div class="flash">
        <button class="word-big" data-action="sayword" data-id="${w.id}">${wordHTML(w, true)}</button>
        ${romanHTML(w.reading)}
        <p class="meaning">${esc(w.en)}</p>
        ${ex ? exampleHTML(ex) : ''}
      </div>
      ${gradeButtons(id)}`;
  } else if (kind === 'glyph') {
    const g = GLYPH_BY_CHAR[id.slice(2)];
    stage.innerHTML = `<div class="flash">${glyphFaceHTML(g)}${glyphInfoHTML(g)}</div>${gradeButtons(id)}`;
  } else if (kind === 'sentence' || kind === 'listen') {
    const [, sid, li] = id.split(':');
    const line = STORY_BY_ID[sid].parsed[+li];
    stage.innerHTML = `
      <div class="flash">
        <p class="sentence tl">${lineHTML(line.tokens)}</p>
        <p class="meaning">${esc(line.en)}</p>
        <button class="btn ghost" data-action="say" data-text="${esc(line.text)}">${icon('play', 16)} Play again</button>
      </div>
      ${gradeButtons(id)}`;
  }
}

/** A story line using this word, different on each review, preferring lines whose
 *  other words you already know. Seeing a word in several contexts helps it transfer. */
function variedExample(wordId, n = 0) {
  const all = examplesFor(wordId);
  if (!all.length) return null;
  const easy = all.filter((l) => l.tokens.every((t) => t.kind !== 'word' || t.id === wordId || S.isLearnedWord(t.id)));
  const pool = easy.length ? easy : all.slice(0, 1);
  return pool[n % pool.length];
}

/** First wrong typed answer: give a hint and one more try instead of the answer.
 *  Returns false once the retry is used up. */
function offerRetry(form, given, target) {
  if (form.dataset.tried) return false;
  form.dataset.tried = '1';
  let i = 0;
  const g = [...given]; const t = [...target];
  while (i < g.length && i < t.length && g[i] === t[i]) i++;
  const hint = t.slice(0, Math.min(t.length - 1, i + 1)).join('');
  let box = form.querySelector('.retry');
  if (!box) { box = document.createElement('p'); box.className = 'retry note'; form.querySelector('.actions').before(box); }
  box.innerHTML = `Not quite. Try once more.${hint ? ` It starts with <b class="tl">${esc(hint)}</b>…` : ''}`;
  const input = form.a;
  input.select();
  input.focus();
  return true;
}

// --- leech rescue: a word missed again and again is taught again, in a new sentence

function showReteach(c) {
  const w = WORD_BY_ID[c.id.slice(2)];
  delete c.reteach;
  S.save();
  if (!w) return showCard(c);
  const ex = variedExample(w.id, c.lapses + 1);
  sessionFrame(`
    <div class="teach">
      <p class="badge">Tricky word</p>
      <p class="muted small">You've missed this one ${c.lapses} times. Here it is again, in a sentence you may not have seen with it.</p>
      <button class="word-big" data-action="sayword" data-id="${w.id}">${wordHTML(w, true)}</button>
      ${romanHTML(w.reading)}
      <p class="meaning">${esc(w.en)}</p>
      <p class="muted small">${esc(w.pos)}${w.hint ? ` · ${esc(w.hint)}` : ''}</p>
      ${ex ? exampleHTML(ex) : ''}
      <p class="note">Make it stick: picture the meaning, say the word out loud three times, and link its sound to something you already know.</p>
    </div>
    <div class="actions"><button class="btn primary big" data-default data-action="retaught" data-id="${esc(c.id)}">Got it, test me</button></div>
  `, { label: 'Word · again' });
  if (cfg().autoplay) sayWord(w);
}

// --- hear it (word audio only → recall meaning)

function showHear(c) {
  const w = WORD_BY_ID[c.id.slice(2)];
  if (!w) { delete S.state.cards[c.id]; S.save(); return nextInSession(); }
  if (quiet()) {
    // No sound: fall back to reading the word, so the review still counts.
    sessionFrame(`
      <div class="flash">
        <button class="word-big" data-action="sayword" data-id="${w.id}">${wordHTML(w, true)}</button>
        <p class="muted small">Quiet mode: say it in your head. What does it mean?</p>
      </div>
      <div class="actions"><button class="btn primary big" data-default data-action="reveal" data-id="${esc(c.id)}">Show answer</button></div>
    `, { label: 'Word · hear it (reading version)' });
    return;
  }
  sessionFrame(`
    <div class="flash">
      <button class="listen-big" data-action="sayword" data-id="${w.id}" aria-label="Play">${icon('ear', 44)}</button>
      <p class="muted small">Listen. What does it mean?</p>
    </div>
    <div class="actions"><button class="btn primary big" data-default data-action="reveal" data-id="${esc(c.id)}">Show answer</button></div>
  `, { label: 'Word · hear it' });
  sayWord(w);
}

// --- build the sentence (English → put the words in order)

let build = null; // { id, line, tiles, order, picked, tried }

function showBuild(c) {
  const [, sid, li] = c.id.split(':');
  const line = STORY_BY_ID[sid]?.parsed[+li];
  if (!line) { delete S.state.cards[c.id]; S.save(); return nextInSession(); }
  const tiles = S.buildTiles(line);
  const order = tiles.map((_, i) => i);
  // Shuffle until it differs from the answer.
  for (let n = 0; n < 5 && order.every((v, i) => v === i); n++) {
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  }
  build = { id: c.id, line, tiles, order, picked: [], tried: false };
  sessionFrame(`
    <div class="flash build">
      <p class="prompt">${esc(line.en)}</p>
      <p class="muted small">Tap the words in order.</p>
      <div class="build-answer tl" aria-live="polite"></div>
      <div class="build-tiles"></div>
      <p class="retry note" hidden></p>
    </div>
    <div class="actions"><button class="btn primary big" data-action="buildcheck" disabled>Check</button></div>
  `, { label: 'Sentence · build it' });
  renderBuild();
}

/** Tile text: words lose a sentence-start capital, so it doesn't give the order away. */
function tileHTML(t) {
  const base = t.kind === 'word' && WORD_BY_ID[t.id]?.plain;
  if (PACK.usesSpaces && base && base[0] === base[0].toLowerCase()) return esc(t.plain.charAt(0).toLowerCase() + t.plain.slice(1));
  return rubyHTML(t.segments);
}

function renderBuild() {
  const b = build;
  $('.build-answer').innerHTML = b.picked.length
    ? b.picked.map((ti, k) => `<button class="btn tile placed" data-action="buildundo" data-k="${k}">${tileHTML(b.tiles[ti])}</button>`).join('')
    : '<span class="muted small">&nbsp;</span>';
  $('.build-tiles').innerHTML = b.order.map((ti) => (b.picked.includes(ti)
    ? `<span class="btn tile used" aria-hidden="true">${tileHTML(b.tiles[ti])}</span>`
    : `<button class="btn tile tl" data-action="buildpick" data-i="${ti}">${tileHTML(b.tiles[ti])}</button>`)).join('');
  $('[data-action="buildcheck"]').disabled = b.picked.length !== b.tiles.length;
  if (b.picked.length === b.tiles.length) $('[data-action="buildcheck"]').setAttribute('data-default', '');
}

function checkBuild() {
  const b = build;
  const norm = (t) => t.plain.toLowerCase();
  // Tiles with the same text are interchangeable.
  const wrongAt = b.picked.findIndex((ti, k) => norm(b.tiles[ti]) !== norm(b.tiles[k]));
  const ok = wrongAt < 0;
  if (!ok && !b.tried) {
    b.tried = true;
    const keep = b.picked.slice(0, wrongAt);
    b.picked = keep;
    const box = $('.build .retry');
    box.hidden = false;
    box.textContent = keep.length
      ? `Not quite. The first ${keep.length === 1 ? 'word is' : `${keep.length} words are`} right. Try the rest once more.`
      : 'Not quite. Try once more: think about which word comes first.';
    $('[data-action="buildcheck"]').removeAttribute('data-default');
    renderBuild();
    return;
  }
  const given = b.picked.map((ti) => b.tiles[ti].plain).join(' ');
  speak(b.line.text, { rate: cfg().rate, who: b.line.who || b.id });
  resultScreen({
    id: b.id, ok, given, retried: b.tried, override: false,
    right: `<span class="tl sentence-sm">${lineHTML(b.line.tokens)}</span>`,
    extra: `<p class="muted small">${esc(b.line.en)}</p>
      <button class="btn ghost sm" data-action="say" data-text="${esc(b.line.text)}">${icon('play', 16)} Play</button>`,
  });
}

// --- word production (English → type it in the target language)

function showProduce(c) {
  const w = WORD_BY_ID[c.id.slice(2)];
  if (!w) { delete S.state.cards[c.id]; S.save(); return nextInSession(); }
  sessionFrame(`
    <form class="quiz" data-action="checkProduce" data-id="${esc(c.id)}">
      <p class="prompt">${esc(w.en)}</p>
      ${w.hint ? `<p class="muted small">${esc(w.hint)}</p>` : ''}
      <p class="muted small">${esc(PACK.input.hint(w))}</p>
      <input class="answer" name="a" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${esc(PACK.input.placeholder)}" data-word="${w.id}" data-live="1" aria-label="Answer">
      <p class="preview tl" aria-live="polite">&nbsp;</p>
      <div class="actions"><button class="btn primary big" type="submit">Check</button></div>
    </form>
  `, { label: 'Word · say it' });
  focusAnswer();
}

function livePreview(input) {
  const shown = PACK.input.convert(input.value, false, WORD_BY_ID[input.dataset.word]);
  input.form.querySelector('.preview').innerHTML = shown && shown !== input.value ? esc(shown) : '&nbsp;';
}

function checkProduce(form) {
  const id = form.dataset.id;
  const w = WORD_BY_ID[id.slice(2)];
  const raw = form.a.value.trim();
  if (!raw) return;
  const given = PACK.input.convert(raw, true, w);
  const norm = PACK.input.normalize;
  const ok = norm(given) === norm(w.reading) || norm(raw) === norm(w.plain);
  if (!ok && offerRetry(form, norm(given), norm(w.reading))) return;
  sayWord(w);
  resultScreen({
    id, ok, given, retried: !!form.dataset.tried,
    right: `${wordHTML(w)} <span class="muted">${esc(romanize(w.reading))}</span>`,
    extra: `<p class="muted small">${esc(w.en)}</p>${(() => { const n = PACK.input.note?.(raw, w, ok); return n ? `<p class="note">${esc(n)}</p>` : ''; })()}`,
  });
}

// --- sentence card (hear/read sentence → understand)

function showSentence(c) {
  const [, sid, li] = c.id.split(':');
  const line = STORY_BY_ID[sid]?.parsed[+li];
  if (!line) { delete S.state.cards[c.id]; S.save(); return nextInSession(); }
  sessionFrame(`
    <div class="flash">
      <p class="sentence tl">${lineHTML(line.tokens)}</p>
      <button class="btn ghost" data-action="say" data-text="${esc(line.text)}">${icon('play', 16)} Listen</button>
      <p class="muted small">Do you understand it?</p>
    </div>
    <div class="actions"><button class="btn primary big" data-default data-action="reveal" data-id="${esc(c.id)}">Show meaning</button></div>
  `, { label: 'Sentence' });
  if (cfg().autoplay) speak(line.text, { rate: cfg().rate });
}

function focusAnswer() {
  setTimeout(() => $('.answer')?.focus(), 60);
}

// --- listening card (hear a sentence you can already read → understand it by ear)

function showListenCard(c) {
  const [, sid, li] = c.id.split(':');
  const line = STORY_BY_ID[sid]?.parsed[+li];
  if (!line) { delete S.state.cards[c.id]; S.save(); return nextInSession(); }
  if (quiet()) {
    // No sound available: the same sentence as a reading card, so the review still counts.
    sessionFrame(`
      <div class="flash">
        <p class="sentence tl">${lineHTML(line.tokens)}</p>
        <p class="muted small">Quiet mode: read it, and say it in your head. Do you understand it?</p>
      </div>
      <div class="actions"><button class="btn primary big" data-default data-action="reveal" data-id="${esc(c.id)}">Show meaning</button></div>
    `, { label: 'Listening · reading version' });
    return;
  }
  sessionFrame(`
    <div class="flash">
      <button class="listen-big" data-action="say" data-text="${esc(line.text)}" aria-label="Play">${icon('ear', 44)}</button>
      <button class="btn ghost" data-action="sayline" data-s="${esc(sid)}" data-l="${+li}" data-slow="1">${icon('slow', 16)} Slower</button>
      <p class="muted small">Listen without reading. What does it mean?</p>
    </div>
    <div class="actions"><button class="btn primary big" data-default data-action="reveal" data-id="${esc(c.id)}">Show sentence</button></div>
  `, { label: 'Listening' });
  speak(line.text, { rate: cfg().rate });
}

// --- conjugation card (dictionary form + meaning → type the form)

function conjParts(id) {
  const [, wid, ...rest] = id.split(':');
  const w = WORD_BY_ID[wid];
  const form = rest.join(':');
  const f = w && drillForms(w).find((x) => x.plain === form);
  return { w, f };
}

// First time a form comes up: show it, with the lesson it belongs to and a sentence, then ask.
function showFormTeach(c) {
  const { w, f } = conjParts(c.id);
  if (!f) { delete S.state.cards[c.id]; S.save(); return nextInSession(); }
  const ex = formExample(w.id, f.plain);
  const lesson = f.lessons && LESSON_BY_ID[f.lessons.find(S.lessonDone) || f.lessons[0]];
  sessionFrame(`
    <div class="teach">
      <p class="badge">New form</p>
      <p class="conj-from">${wordHTML(w)} <span class="muted small">${esc(w.en)}</span></p>
      <button class="word-big" data-action="say" data-text="${esc(f.plain)}"><span class="tl tl-big">${rubyHTML(f.segments, true)}</span></button>
      ${romanHTML(f.reading)}
      <p class="meaning">${esc(f.gloss)}</p>
      ${lesson ? `<p class="muted small">From the lesson <b>${titleHTML(lesson.title)}</b></p>${explainButton(lesson.id)}` : ''}
      ${ex ? exampleHTML(ex) : ''}
      <p class="muted small">Next you'll type it from the meaning.</p>
    </div>
    <div class="actions"><button class="btn primary big" data-default data-action="formtaught" data-id="${esc(c.id)}">Got it, test me</button></div>
  `, { label: 'Conjugation · new' });
  if (cfg().autoplay) speak(f.plain, { rate: cfg().rate });
}

function showConj(c) {
  const { w, f } = conjParts(c.id);
  if (!f) { delete S.state.cards[c.id]; S.save(); return nextInSession(); }
  sessionFrame(`
    <form class="quiz" data-action="checkConj" data-id="${esc(c.id)}">
      <p class="conj-from">${wordHTML(w)} <span class="muted small">${esc(w.en)}</span></p>
      <p class="prompt">→ ${esc(f.gloss)}</p>
      <p class="muted small">Type this form of the word.</p>
      <input class="answer" name="a" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${esc(PACK.input.placeholder)}" data-word="${w.id}" data-live="1" aria-label="Answer">
      <p class="preview tl" aria-live="polite">&nbsp;</p>
      <div class="actions"><button class="btn primary big" type="submit">Check</button></div>
    </form>
  `, { label: 'Conjugation' });
  focusAnswer();
}

function checkConj(form) {
  const id = form.dataset.id;
  const { w, f } = conjParts(id);
  const raw = form.a.value.trim();
  if (!raw) return;
  const given = PACK.input.convert(raw, true, w);
  const norm = PACK.input.normalize;
  // Any form with the same meaning counts (e.g. two spellings of one form).
  const ok = drillForms(w).filter((x) => x.gloss === f.gloss)
    .some((x) => norm(given) === norm(x.reading) || norm(raw) === norm(x.plain));
  if (!ok && offerRetry(form, norm(given), norm(f.reading))) return;
  speak(f.plain, { rate: cfg().rate });
  const ex = formExample(w.id, f.plain);
  resultScreen({
    id, ok, given, retried: !!form.dataset.tried,
    right: `<span class="tl">${rubyHTML(f.segments)}</span> <span class="muted">${esc(romanize(f.reading))}</span>`,
    extra: `<p class="muted small">${esc(w.plain)} → ${esc(f.gloss)}</p>${(() => { const n = PACK.input.note?.(raw, { ...w, plain: f.plain, reading: f.reading, anyGender: false }, ok); return n ? `<p class="note">${esc(n)}</p>` : ''; })()}${ex ? exampleHTML(ex) : ''}${f.lessons ? explainButton(f.lessons.find(S.lessonDone) || f.lessons[0]) : ''}`,
  });
}

// --- characters (kanji): see it → recall its meaning

function glyphFaceHTML(g) {
  return `<div class="glyph-big tl">${esc(g.char)}</div>`;
}

function glyphInfoHTML(g) {
  const words = g.words.map((id) => WORD_BY_ID[id]).slice(0, 4);
  return `<p class="meaning">${esc(g.en)}</p>
    <p class="glyph-readings">${g.on ? `<span><small>${esc(PACK.glyphs.onName || 'reading')}</small> <span class="tl">${esc(g.on)}</span></span>` : ''}${g.kun ? `<span><small>${esc(PACK.glyphs.kunName || 'native reading')}</small> <span class="tl">${esc(g.kun)}</span></span>` : ''}</p>
    ${words.length ? `<ul class="glyph-words">${words.map((w) => `<li><span class="tl">${rubyHTML(w.segments, true)}</span> <span class="muted small">${esc(w.en)}</span></li>`).join('')}</ul>` : ''}`;
}

function showGlyph(c) {
  const g = GLYPH_BY_CHAR[c.id.slice(2)];
  if (!g) { delete S.state.cards[c.id]; S.save(); return nextInSession(); }
  sessionFrame(`
    <div class="flash">
      ${glyphFaceHTML(g)}
      <p class="muted small">What does it mean? Can you think of a word that uses it?</p>
    </div>
    <div class="actions"><button class="btn primary big" data-default data-action="reveal" data-id="${esc(c.id)}">Show answer</button></div>
  `, { label: cap(PACK.glyphs.name) });
}

// ---------------------------------------------------------------- Listening mode

const listenState = { sid: null, i: 0, playing: false, token: 0, showText: false, showEN: false, repeat: false, slow: false };
let wakeLock = null;

function viewListen(id) {
  const s = STORY_BY_ID[id];
  if (!s) { location.hash = '#/read'; return null; }
  if (listenState.sid !== id) Object.assign(listenState, { sid: id, i: 0, playing: false });
  renderListen();
  return () => { listenPause(); };
}

function renderListen() {
  const s = STORY_BY_ID[listenState.sid];
  if (!s) return;
  const st = listenState;
  const n = s.parsed.length;
  const done = st.i >= n;
  const line = s.parsed[Math.min(st.i, n - 1)];
  const blocked = quiet();
  app.innerHTML = `
    <div class="listen">
      <header class="top reader-top">
        <a class="icon-btn" href="#/read/${s.id}" aria-label="Back">${icon('back')}</a>
        <div class="grow"><p class="eyebrow">Listening mode</p><h1 class="tl">${lineHTML(s.titleTokens)}</h1></div>
      </header>
      ${blocked ? `<section class="card">
        <p>${cfg().quiet ? 'Quiet mode is on, so nothing will play.' : 'This browser has no speech output.'}</p>
        ${cfg().quiet ? `<button class="btn primary" data-action="quiet">${icon('sound', 16)} Turn sound on</button>` : ''}
      </section>` : ''}
      <section class="card listen-now">
        ${done ? `<p class="center"><b>End of the story.</b></p>
          <div class="row-btns center"><button class="btn primary" data-action="lmagain">${icon('refresh', 16)} Play again</button><a class="btn" href="#/read/${s.id}">Read it</a></div>`
        : `<p class="muted small">Line ${st.i + 1} of ${n}${line.who ? ` · <span class="tl">${esc(line.who)}</span>` : ''}</p>
          ${st.showText ? `<p class="sentence tl">${lineHTML(line.tokens)}</p>` : `<button class="hidden-line" data-action="lmtext">Tap to show the text</button>`}
          ${st.showEN ? `<p class="muted">${esc(line.en)}</p>` : ''}`}
      </section>
      <div class="listen-controls">
        <button class="icon-btn" data-action="lmprev" aria-label="Previous line">${icon('prev', 22)}</button>
        <button class="play-big" data-action="lmplay" aria-label="${st.playing ? 'Pause' : 'Play'}" ${blocked ? 'disabled' : ''}>${icon(st.playing ? 'pause' : 'play', 34)}</button>
        <button class="icon-btn" data-action="lmnext" aria-label="Next line">${icon('next', 22)}</button>
      </div>
      <div class="listen-opts">
        <button class="chip ${st.showText ? 'on' : ''}" data-action="lmtext">Text</button>
        <button class="chip ${st.showEN ? 'on' : ''}" data-action="lmen">English</button>
        <button class="chip ${st.repeat ? 'on' : ''}" data-action="lmrepeat">Each line twice</button>
        <button class="chip ${st.slow ? 'on' : ''}" data-action="lmslow">Slow</button>
      </div>
      <ol class="listen-list">
        ${s.parsed.map((l, i) => `<li class="${i === st.i ? 'on' : ''}"><button data-action="lmline" data-i="${i}">${st.showText ? `<span class="tl">${esc(l.text)}</span>` : `Line ${i + 1}`}${st.showEN ? `<small class="muted">${esc(l.en)}</small>` : ''}</button></li>`).join('')}
      </ol>
      <p class="muted small">Try it without the text first. Shadow each line: say it along with the voice, matching the rhythm.</p>
    </div>`;
}

async function listenPlay() {
  const s = STORY_BY_ID[listenState.sid];
  if (!s || quiet()) return;
  const my = ++listenState.token;
  if (listenState.i >= s.parsed.length) listenState.i = 0;
  listenState.playing = true;
  try { wakeLock = await navigator.wakeLock?.request('screen'); } catch (e) { /* not allowed */ }
  renderListen();
  const rate = () => (listenState.slow ? Math.min(0.65, cfg().rate) : cfg().rate);
  while (my === listenState.token && listenState.i < s.parsed.length) {
    const text = s.parsed[listenState.i].text;
    const who = s.parsed[listenState.i].who || s.id;
    await speak(text, { rate: rate(), who });
    if (my !== listenState.token) return;
    if (listenState.repeat) {
      await new Promise((r) => setTimeout(r, 900));
      if (my !== listenState.token) return;
      await speak(text, { rate: rate(), who });
      if (my !== listenState.token) return;
    }
    await new Promise((r) => setTimeout(r, 900));
    if (my !== listenState.token) return;
    listenState.i += 1;
    if (location.hash.startsWith('#/listen/')) renderListen();
  }
  if (my === listenState.token) { listenState.playing = false; releaseWake(); if (location.hash.startsWith('#/listen/')) renderListen(); }
}

function listenPause() {
  listenState.token++;
  listenState.playing = false;
  window.speechSynthesis?.cancel?.();
  releaseWake();
  if (location.hash.startsWith('#/listen/')) renderListen();
}

function listenJump(d) {
  const s = STORY_BY_ID[listenState.sid];
  const wasPlaying = listenState.playing;
  listenState.token++;
  window.speechSynthesis?.cancel?.();
  listenState.i = Math.max(0, Math.min(s.parsed.length - 1, Math.min(listenState.i, s.parsed.length - 1) + d));
  if (wasPlaying) listenPlay(); else renderListen();
}

function releaseWake() { try { wakeLock?.release(); } catch (e) { /* ignore */ } wakeLock = null; }

// ---------------------------------------------------------------- Hands-free listening
// Passive review out loud: a word or sentence you already know, a pause to recall it,
// then its meaning, on a loop until you stop. Nothing is graded, so it never changes
// when cards are due.

const HF_MIN = 3;
const HF_GAPS = [2, 3, 5, 8];
const HF_TIMERS = [0, 10, 20, 30, 60];
const hf = { playing: false, token: 0, item: null, phase: '', played: new Set(), queue: [], count: 0, startedAt: 0, stopAt: 0, dark: false };
let hfWake = null;

function hfOpts() {
  return {
    first: 'tl', gap: 3, sentences: true, forms: true, echo: true, slow: false, timer: 0,
    ...(cfg().handsFree || {}),
  };
}
function setHf(k, v) { cfg().handsFree = { ...hfOpts(), [k]: v }; S.save(); }

// Meanings are written for reading; make them read well aloud.
const sayableEN = (en) => String(en || '').replace(/\s*\/\s*/g, ' or ').replace(/;/g, ',').replace(/[…~]/g, '');

/** Everything you know well enough to review by ear: cards that have reached review. */
function hfPool() {
  const o = hfOpts();
  const now = Date.now();
  const out = [];
  const seen = new Set();
  for (const c of Object.values(S.state.cards)) {
    if (c.state !== 'review') continue;
    const k = c.id[0];
    if (k === 'r') {
      const w = WORD_BY_ID[c.id.slice(2)];
      if (w) out.push({ key: c.id, kind: 'word', text: w.plain, segments: w.segments, en: w.en, r: recall(c, now) });
    } else if (k === 'c' && o.forms) {
      const { w, f } = conjParts(c.id);
      if (w && f) out.push({ key: c.id, kind: 'form', text: f.plain, segments: parseRuby(f.key).segments, en: f.gloss, from: w, r: recall(c, now) });
    } else if ((k === 's' || k === 'l' || k === 'b') && o.sentences) {
      const [, sid, li] = c.id.split(':');
      const line = STORY_BY_ID[sid]?.parsed[+li];
      const key = `line:${sid}:${li}`;
      if (!line || seen.has(key)) continue;
      seen.add(key);
      out.push({ key, kind: 'line', text: line.text, tokens: line.tokens, en: line.en, who: line.who || sid, r: recall(c, now) });
    }
  }
  return out;
}

/** Next item: the weakest things you haven't heard yet this sitting, in a shuffled batch. */
function hfNext() {
  if (!hf.queue.length) {
    const pool = hfPool();
    let fresh = pool.filter((x) => !hf.played.has(x.key));
    if (!fresh.length) { hf.played.clear(); fresh = pool.filter((x) => x.key !== hf.item?.key); if (!fresh.length) fresh = pool; }
    const batch = fresh.sort((a, b) => a.r - b.r).slice(0, 20);
    for (let i = batch.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [batch[i], batch[j]] = [batch[j], batch[i]]; }
    hf.queue = batch;
  }
  const item = hf.queue.shift() || null;
  if (item) hf.played.add(item.key);
  return item;
}

function viewHandsFree() {
  hf.dark = false;
  renderHandsFree();
  const onVis = async () => { if (!document.hidden && hf.playing && !hfWake) { try { hfWake = await navigator.wakeLock?.request('screen'); } catch (e) { /* not allowed */ } } };
  document.addEventListener('visibilitychange', onVis);
  return () => { document.removeEventListener('visibilitychange', onVis); hfStop(); };
}

function hfItemHTML(it) {
  if (!it) return '';
  const tl = it.kind === 'line' ? `<p class="sentence tl">${lineHTML(it.tokens)}</p>` : `<p class="tl tl-big">${rubyHTML(it.segments)}</p>`;
  const o = hfOpts();
  const showTL = o.first === 'tl' || hf.phase !== 'prompt';
  const showEN = o.first === 'en' || hf.phase !== 'prompt';
  return `${showTL ? tl : '<p class="hf-think">?</p>'}
    ${showEN ? `<p class="hf-en">${esc(it.en)}</p>` : '<p class="hf-think small">…</p>'}
    ${it.kind === 'form' ? `<p class="muted small">a form of ${wordHTML(it.from)}</p>` : ''}`;
}

function renderHandsFree() {
  if (location.hash !== '#/listen') return;
  const o = hfOpts();
  const n = hfPool().length;
  const blocked = quiet();
  const mins = hf.startedAt ? Math.floor((Date.now() - hf.startedAt) / 60000) : 0;
  const lang = esc(PACK.name);
  app.innerHTML = `
    <div class="listen hands-free">
      <header class="top reader-top">
        <a class="icon-btn" href="#/today" aria-label="Back">${icon('back')}</a>
        <div class="grow"><p class="eyebrow">Hands-free</p><h1>Listen and recall</h1></div>
      </header>
      ${blocked ? `<section class="card">
        <p>${cfg().quiet ? 'Quiet mode is on, so nothing will play.' : 'This browser has no speech output.'}</p>
        ${cfg().quiet ? `<button class="btn primary" data-action="quiet">${icon('sound', 16)} Turn sound on</button>` : ''}
      </section>` : ''}
      ${n < HF_MIN ? `<section class="card"><p>Nothing to play yet. Words and sentences show up here once they reach review (after you have seen them a couple of times on different days).</p></section>` : `
      <section class="card listen-now hf-now">
        ${hf.item ? hfItemHTML(hf.item) : `<p class="muted">${n} things you know, weakest first. You hear ${o.first === 'tl' ? `the ${lang}, then a pause to recall the meaning, then the English` : `the English, then a pause to say it in ${lang}, then the ${lang}`}. It keeps going until you stop it.</p>`}
        ${hf.count ? `<p class="muted small">${hf.count} heard${mins ? ` · ${mins} min` : ''}${hf.stopAt ? ` · stops in ${Math.max(0, Math.ceil((hf.stopAt - Date.now()) / 60000))} min` : ''}</p>` : ''}
      </section>
      <div class="listen-controls">
        <button class="icon-btn" data-action="hfdark" aria-label="Darken screen" title="Darken screen" ${hf.playing ? '' : 'disabled'}>${icon('eye', 22)}</button>
        <button class="play-big" data-action="hfplay" aria-label="${hf.playing ? 'Stop' : 'Start'}" ${blocked ? 'disabled' : ''}>${icon(hf.playing ? 'stop' : 'play', 34)}</button>
        <button class="icon-btn" data-action="hfskip" aria-label="Skip" ${hf.playing ? '' : 'disabled'}>${icon('next', 22)}</button>
      </div>
      <div class="listen-opts">
        <button class="chip on" data-action="hffirst">${o.first === 'tl' ? `${lang} first` : 'English first'}</button>
        <button class="chip on" data-action="hfgap">Pause ${o.gap}s</button>
        <button class="chip ${o.sentences ? 'on' : ''}" data-action="hftoggle" data-k="sentences">Sentences</button>
        <button class="chip ${o.forms ? 'on' : ''}" data-action="hftoggle" data-k="forms">Verb forms</button>
        <button class="chip ${o.echo ? 'on' : ''}" data-action="hftoggle" data-k="echo">Say it again</button>
        <button class="chip ${o.slow ? 'on' : ''}" data-action="hftoggle" data-k="slow">Slow</button>
        <button class="chip ${o.timer ? 'on' : ''}" data-action="hftimer">${o.timer ? `Stop after ${o.timer} min` : 'No timer'}</button>
      </div>
      <p class="muted small">Only things you have already learned play here, and nothing is graded, so your review schedule doesn't change. The screen stays on while it plays: tap the eye to black it out, and tap again to bring it back. If the phone locks, it may pause until you open it again.</p>`}
      ${hf.dark ? `<button class="hf-dark" data-action="hfdark" aria-label="Show controls"><span>Playing · tap to show</span></button>` : ''}
    </div>`;
}

const hfWait = (ms) => new Promise((r) => setTimeout(r, ms));

async function hfPlay() {
  if (quiet() || hfPool().length < HF_MIN) return;
  const my = ++hf.token;
  hf.playing = true;
  hf.startedAt ||= Date.now();
  const timer = hfOpts().timer;
  hf.stopAt = timer ? Date.now() + timer * 60000 : 0;
  try { hfWake = await navigator.wakeLock?.request('screen'); } catch (e) { /* not allowed */ }
  const live = () => my === hf.token;
  while (live()) {
    if (hf.stopAt && Date.now() >= hf.stopAt) { hfStop(); toast('Timer done'); return; }
    const it = hfNext();
    if (!it) { hfStop(); return; }
    const o = hfOpts();
    const rate = o.slow ? Math.min(0.65, cfg().rate) : cfg().rate;
    const tl = () => speak(it.text, { rate, who: it.who });
    const en = () => speak(sayableEN(it.en), { rate: 1, native: true });
    hf.item = it;
    hf.phase = 'prompt';
    renderHandsFree();
    await (o.first === 'tl' ? tl() : en());
    if (!live()) return;
    await hfWait(o.gap * 1000 + (it.kind === 'line' ? 1000 : 0));
    if (!live()) return;
    hf.phase = 'answer';
    renderHandsFree();
    await (o.first === 'tl' ? en() : tl());
    if (!live()) return;
    if (o.echo) {
      await hfWait(700);
      if (!live()) return;
      await tl();
      if (!live()) return;
    }
    hf.count += 1;
    renderHandsFree();
    await hfWait(1600);
  }
}

function hfStop() {
  hf.token++;
  hf.playing = false;
  hf.dark = false;
  hf.stopAt = 0;
  window.speechSynthesis?.cancel?.();
  try { hfWake?.release(); } catch (e) { /* ignore */ }
  hfWake = null;
  renderHandsFree();
}

function hfSkip() {
  if (!hf.playing) return;
  hf.token++;
  window.speechSynthesis?.cancel?.();
  hfPlay();
}

// --- grammar drill (fill the gap: pick the right form)

function blankLineHTML(tokens, fill = null) {
  return lineHTML(tokens.map((t) => (t.kind === 'blank'
    ? { ...t, kind: 'blank', plain: '___', segments: [{ t: fill || '＿＿＿' }] }
    : t)));
}

function showDrill(c) {
  const d = DRILL_BY_ID[c.id.slice(2)];
  if (!d) { delete S.state.cards[c.id]; S.save(); return nextInSession(); }
  const lesson = LESSON_BY_ID[d.lesson];
  const order = d.choices.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  sessionFrame(`
    <div class="flash drill">
      <p class="sentence tl">${blankLineHTML(d.qTokens)}</p>
      <p class="muted">${esc(d.en)}</p>
      <div class="choices">
        ${order.map((i) => `<button class="btn choice tl" data-action="pick" data-id="${esc(c.id)}" data-i="${i}">${rubyHTML(parseRuby(d.choices[i]).segments)}</button>`).join('')}
      </div>
    </div>
  `, { label: `Grammar · ${titleText(lesson.title)}` });
}

function checkDrill(el) {
  const id = el.dataset.id;
  const d = DRILL_BY_ID[id.slice(2)];
  const given = d.choices[+el.dataset.i];
  const ok = given === d.answer;
  speak(d.text, { rate: cfg().rate });
  resultScreen({
    id, ok, given: parseRuby(given).plain, override: false,
    right: `<span class="tl sentence-sm">${lineHTML(d.tokens)}</span>`,
    extra: `<p class="muted small">${esc(d.en)}</p>
      ${d.note ? `<p class="note">${esc(d.note)}</p>` : ''}
      <div class="row-btns">
        <button class="btn ghost sm" data-action="say" data-text="${esc(d.text)}">${icon('play', 16)} Play</button>
        ${explainButton(d.lesson)}
      </div>
      <a class="muted small lesson-ref" href="#/grammar/${d.lesson}">Lesson: ${titleHTML(LESSON_BY_ID[d.lesson].title)}</a>`,
  });
}

// --- rule card: a question about the rule itself, not about one word or sentence

function showRule(c) {
  const r = RULE_BY_ID[c.id.slice(2)];
  if (!r) { delete S.state.cards[c.id]; S.save(); return nextInSession(); }
  const lesson = LESSON_BY_ID[r.lesson];
  const order = r.choices.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  const long = r.choices.some((x) => x.replace(/\*\*|\[[^\]]*\]/g, '').length > 14);
  sessionFrame(`
    <div class="flash drill rule">
      <p class="rule-q">${proseHTML(r.q)}</p>
      <div class="choices ${long ? 'stack' : ''}">
        ${order.map((i) => `<button class="btn choice" data-action="pickrule" data-id="${esc(c.id)}" data-i="${i}">${proseHTML(r.choices[i])}</button>`).join('')}
      </div>
    </div>
  `, { label: `Rule · ${titleText(lesson.title)}` });
}

function checkRule(el) {
  const id = el.dataset.id;
  const r = RULE_BY_ID[id.slice(2)];
  const given = r.choices[+el.dataset.i];
  const ok = given === r.answer;
  resultScreen({
    id, ok, given: given.replace(/\*\*/g, ''), override: false,
    right: `<b>${proseHTML(r.answer)}</b>`,
    extra: `<p class="muted small">${proseHTML(r.q)}</p>${r.why ? `<p class="note">${proseHTML(r.why)}</p>` : ''}
      ${explainButton(r.lesson)}
      <a class="muted small lesson-ref" href="#/grammar/${r.lesson}">Lesson: ${titleHTML(LESSON_BY_ID[r.lesson].title)}</a>`,
  });
}

// --- "Explain more": a lesson's in-depth notes, in a sheet, from wherever its rule shows up

function explainButton(lessonId) {
  if (!LESSON_BY_ID[lessonId]) return '';
  return `<button class="btn ghost sm explain-btn" data-action="explain" data-id="${esc(lessonId)}">${icon('bulb', 16)} Explain more</button>`;
}

function explainSheet(lessonId) {
  const l = LESSON_BY_ID[lessonId];
  if (!l) return;
  const inLesson = location.hash === `#/grammar/${l.id}`;
  openSheet(`
    <div class="explain">
      <p class="eyebrow">${l.more.length ? 'In depth' : 'Lesson'}</p>
      <h2>${titleHTML(l.title)}</h2>
      <div class="lesson">${blocksHTML(l.more.length ? l.more : l.body)}</div>
      ${inLesson ? '' : `<a class="btn wide" href="#/grammar/${l.id}" data-action="openlesson" data-id="${l.id}">${icon('book', 18)} Open the lesson${session && /^#\/(session|practice|check)/.test(location.hash) ? ' (ends this session)' : ''}</a>`}
      <button class="btn primary wide" data-action="closesheet">Close</button>
    </div>`, { tall: true });
}

// ---------------------------------------------------------------- Grammar lessons

let pendingPractice = null; // a lesson's drills, for "try them now"
let lessonTokens = [];      // tokens of the examples on screen, for tap-to-look-up

/** Lesson titles may hold target-language text with ruby: "The て-form", "ser vs estar". */
function titleHTML(title) { return rubyHTML(parseRuby(title).segments); }
function titleText(title) { return parseRuby(title).plain; }

/** Lesson paragraphs: **bold** marks target-language words, and ruby markup works as in titles. */
function proseHTML(text) {
  return text.split('**').map((part, i) => {
    const html = rubyHTML(parseRuby(part).segments);
    return i % 2 ? `<b class="tl">${html}</b>` : html;
  }).join('');
}

function viewGrammar() {
  const next = S.nextLesson();
  app.innerHTML = `
    <header class="top"><div><p class="eyebrow">Short lessons</p><h1>Grammar</h1></div></header>
    <p class="muted lead">Each lesson explains one point with examples. A lesson opens up once you know half the words of the story it goes with. Finish it, and its fill-in-the-blank cards join your daily reviews. Verb forms it teaches start showing up as conjugation cards too, never before.</p>
    <div class="list">
      ${LESSON_LIST.map((l, i) => {
        const done = S.lessonDone(l.id);
        const ready = S.lessonReady(l);
        const state = done ? 'done' : l === next ? 'next' : ready ? 'ready' : 'later';
        return `<a class="card story-item lesson-item ${state}" href="#/grammar/${l.id}">
          <span class="num">${i + 1}</span>
          <div class="grow"><h2>${titleHTML(l.title)}</h2><p class="muted">${esc(l.summary || '')}</p></div>
          ${done ? `<span class="read-mark" title="Done">${icon('check', 18)}</span>` : l === next ? '<span class="cov good">Next</span>' : ready ? '' : `<span class="cov hard" title="Words you know from its story">${Math.round(S.lessonProgress(l) * 100)}%<small>of words</small></span>`}
        </a>`;
      }).join('')}
    </div>`;
}

/** Lesson text blocks: paragraphs, examples, tables, tips, and ## headings.
 *  tappable: example words open the look-up sheet (on the lesson page only). */
function blocksHTML(blocks, tappable = false) {
  return blocks.map((b) => {
    if (typeof b === 'string') return b.startsWith('## ') ? `<h3>${proseHTML(b.slice(3))}</h3>` : `<p>${proseHTML(b)}</p>`;
    if (b.ex) {
      const i = tappable ? lessonTokens.push(b.tokens) - 1 : -1;
      const text = b.tokens.map((t) => t.plain).join(PACK.usesSpaces ? ' ' : '');
      return `<div class="example">
        <button class="icon-btn sm" data-action="say" data-text="${esc(text)}" aria-label="Play">${icon('play', 16)}</button>
        <div><p class="tl">${lineHTML(b.tokens, tappable ? (j) => `data-action="ltok" data-i="${i}" data-t="${j}"` : undefined)}</p><p class="muted small">${esc(b.en)}</p></div>
      </div>`;
    }
    if (b.table) {
      // Cells hold target-language text with ruby; **bold** in a cell marks it as prose instead.
      const cell = (c) => (c.includes('**') ? `<td>${proseHTML(c)}</td>` : `<td class="tl">${rubyHTML(parseRuby(c).segments)}</td>`);
      return `<table class="gtable">${b.table.map((row, r) => `<tr>${row.map((c) => (r === 0 && b.head ? `<th>${proseHTML(c)}</th>` : cell(c))).join('')}</tr>`).join('')}</table>`;
    }
    if (b.tip) return `<p class="note">${proseHTML(b.tip)}</p>`;
    return '';
  }).join('');
}

function viewLesson(id) {
  const l = LESSON_BY_ID[id];
  if (!l) { location.hash = '#/grammar'; return; }
  const story = STORY_BY_ID[l.story];
  const done = S.lessonDone(l.id);
  lessonTokens = [];
  const body = blocksHTML(l.body, true);
  const nCards = l.drills.length + l.rules.length;
  app.innerHTML = `
    <header class="top reader-top">
      <a class="icon-btn" href="#/grammar" aria-label="Back">${icon('back')}</a>
      <div class="grow"><p class="eyebrow">Grammar</p><h1>${titleHTML(l.title)}</h1>${l.summary ? `<p class="muted">${esc(l.summary)}</p>` : ''}</div>
    </header>
    <article class="lesson">${body}</article>
    ${l.more.length ? `<details class="card deeper"><summary>${icon('bulb', 18)} In depth <span class="muted small">how it works, exceptions, common mistakes</span></summary><div class="lesson">${blocksHTML(l.more, true)}</div></details>` : ''}
    ${story ? `<a class="card lesson-link" href="#/read/${story.id}">${icon('book', 18)}<span class="grow">See it in a story: <b class="tl">${lineHTML(story.titleTokens)}</b></span>${coverageBadge(S.storyCoverage(story))}</a>` : ''}
    <div class="reader-end">
      <p class="muted small">${nCards} practice cards: ${l.drills.length} where you pick the word that fits the gap${l.rules.length ? `, and ${l.rules.length} that check the rule itself` : ''}.</p>
      ${done
        ? `<p class="done-msg">${icon('check', 18)} Done. Its cards are in your reviews.</p>
           <button class="btn wide" data-action="lessonpractice" data-id="${l.id}">${icon('refresh', 18)} Practise these now</button>`
        : `<button class="btn primary big" data-action="lessondone" data-id="${l.id}">Add ${nCards} cards to my reviews</button>
           <button class="btn wide" data-action="lessonpractice" data-id="${l.id}">${icon('refresh', 18)} Add them and practise now</button>`}
    </div>`;
}

// ---------------------------------------------------------------- Stories

function viewStories() {
  app.innerHTML = `
    <header class="top"><div><p class="eyebrow">Graded reading</p><h1>Read</h1></div></header>
    <p class="muted lead">Short stories made of words you're learning. Aim for ones where you know <b>90%</b> or more. New words are underlined: tap any word to look it up.</p>
    <div class="list">
      ${STORY_LIST.map((s, i) => `
        <a class="card story-item" href="#/read/${s.id}">
          <span class="num">${i + 1}</span>
          <div class="grow"><h2 class="tl">${lineHTML(s.titleTokens)}</h2><p class="muted">${esc(s.en)}</p></div>
          ${S.state.stories[s.id] ? `<span class="read-mark" title="Read">${icon('check', 18)}</span>` : ''}
          ${coverageBadge(S.storyCoverage(s))}
        </a>`).join('')}
    </div>`;
}

let playAllToken = 0;
const recordings = {};

function viewReader(id) {
  const s = STORY_BY_ID[id];
  if (!s) { location.hash = '#/read'; return; }
  const cov = S.storyCoverage(s);
  const canRec = !!(navigator.mediaDevices && window.MediaRecorder);
  app.innerHTML = `
    <header class="top reader-top">
      <a class="icon-btn" href="#/read" aria-label="Back">${icon('back')}</a>
      <div class="grow"><h1 class="tl">${lineHTML(s.titleTokens)}</h1><p class="muted">${esc(s.en)}</p></div>
      ${coverageBadge(cov)}
    </header>
    <div class="reader-tools">
      <button class="btn ghost sm" data-action="playall" data-id="${s.id}">${icon('ear', 16)} Listen to all</button>
      <a class="btn ghost sm" href="#/listen/${s.id}">${icon('sound', 16)} Listening mode</a>
      ${PACK.rubyBase ? `<button class="btn ghost sm" data-action="toggle" data-key="furigana">${cfg().furigana ? 'Hide' : 'Show'} ${esc(PACK.rubyName)}</button>` : ''}
      <button class="btn ghost sm" data-action="toggleEN">${icon('eye', 16)} English</button>
    </div>
    ${LESSON_LIST.filter((l) => l.story === s.id).map((l) => `<a class="card lesson-link" href="#/grammar/${l.id}">${icon('book', 18)}<span class="grow">Grammar lesson: <b>${titleHTML(l.title)}</b></span>${S.lessonDone(l.id) ? icon('check', 18) : ''}</a>`).join('')}
    ${s.grammar?.length ? `<details class="card grammar"><summary>Grammar in this story</summary>
      <dl>${s.grammar.map(([a, b]) => `<dt class="tl">${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>
    </details>` : ''}
    <div class="lines">
      ${s.parsed.map((l, i) => {
        const saved = !!S.state.cards[S.sentenceId(s.id, i)];
        return `<div class="line" id="line-${i}">
          ${l.who ? `<span class="who tl">${esc(l.who)}</span>` : ''}
          <p class="tl text">${lineHTML(l.tokens, (j) => `data-action="tok" data-s="${s.id}" data-l="${i}" data-t="${j}"`)}</p>
          <p class="en muted">${esc(l.en)}</p>
          <div class="line-tools">
            <button class="icon-btn sm" data-action="sayline" data-s="${s.id}" data-l="${i}" aria-label="Play">${icon('play', 16)}</button>
            <button class="icon-btn sm" data-action="sayline" data-s="${s.id}" data-l="${i}" data-slow="1" aria-label="Play slowly">${icon('slow', 16)}</button>
            ${canRec ? `<button class="icon-btn sm" data-action="rec" data-s="${s.id}" data-l="${i}" aria-label="Record yourself">${icon('rec', 14)}</button>
            <button class="icon-btn sm" data-action="playrec" data-s="${s.id}" data-l="${i}" aria-label="Play your recording" ${recordings[`${s.id}:${i}`] ? '' : 'hidden'}>${icon('you', 16)}</button>` : ''}
            ${recognitionAvailable() ? `<button class="icon-btn sm" data-action="check" data-s="${s.id}" data-l="${i}" aria-label="Check pronunciation">${icon('mic', 16)}</button>` : ''}
            <span class="grow"></span>
            <button class="btn sm ${saved ? 'saved' : ''}" data-action="mine" data-s="${s.id}" data-l="${i}">${saved ? `${icon('check', 14)} Saved` : `${icon('plus', 14)} Save`}</button>
          </div>
          <p class="heard muted small" hidden></p>
        </div>`;
      }).join('')}
    </div>
    <div class="reader-end">
      <p class="muted small">Shadowing tip: play a line, then say it along with the audio, matching the rhythm. Record yourself and compare.</p>
      <button class="btn primary big" data-action="finish" data-id="${s.id}">${S.state.stories[s.id] ? 'Read again ✓' : 'Finished reading'}</button>
    </div>`;
  return () => { playAllToken++; window.speechSynthesis?.cancel?.(); };
}

function showTokenSheet(t) {
  let body = '';
  if (t.kind === 'word') {
    const w = WORD_BY_ID[t.id];
    const learned = S.isLearnedWord(w.id);
    body = `
      <div class="sheet-head">
        <button class="word-big sm" data-action="say" data-text="${esc(t.plain)}">${rubyHTML(t.segments, true)}</button>
        ${romanHTML(t.reading)}
      </div>
      <p class="meaning">${esc(t.formGloss || w.en)}</p>
      ${t.form && t.formGloss !== w.en ? `<p class="muted small">Form of ${wordHTML(w)}: ${esc(w.en)}</p>` : `<p class="muted small">${t.form ? `${wordHTML(w)} · ` : ''}${esc(w.pos)}</p>`}
      ${(() => { const ls = t.form && drillForms(w).find((x) => x.plain === t.form)?.lessons; return ls ? explainButton(ls.find(S.lessonDone) || ls[0]) : ''; })()}
      ${learned
        ? `<p class="muted small">${icon('check', 14)} In your deck</p>`
        : S.wordEligible(w)
          ? `<button class="btn primary wide" data-action="learn" data-id="${w.id}">${icon('plus', 16)} Add to my deck</button>`
          : `<p class="muted small">This word unlocks after you learn the ${esc(PACK.letters?.name || 'letters')}: ${wordUnits(w).filter((u) => !S.isKnownLetter(u)).map(esc).join(' ')}</p>
             <button class="btn wide" data-action="learn" data-id="${w.id}">Add it anyway</button>`}`;
  } else if (t.kind === 'grammar') {
    const g = GRAMMAR_BY_ID[t.id];
    body = `
      <div class="sheet-head"><button class="word-big sm" data-action="say" data-text="${esc(t.plain)}">${esc(t.plain)}</button>${g.roman ? `<p class="roman">${esc(g.roman)}</p>` : ''}</div>
      <p class="meaning">${esc(g.en)}</p>
      ${g.note ? `<p class="muted">${esc(g.note)}</p>` : ''}
      <p class="badge">grammar</p>
      ${GRAMMAR_LESSON[g.id] ? explainButton(GRAMMAR_LESSON[g.id]) : ''}`;
  } else if (t.kind === 'name') {
    body = `<div class="sheet-head"><button class="word-big sm" data-action="say" data-text="${esc(t.plain)}">${esc(t.plain)}</button>${romanHTML(t.reading)}</div><p class="meaning">a name</p>`;
  } else if (t.kind === 'gloss') {
    body = `<div class="sheet-head"><button class="word-big sm" data-action="say" data-text="${esc(t.plain)}">${rubyHTML(t.segments, true)}</button>${romanHTML(t.reading)}</div><p class="meaning">${esc(t.gloss)}</p>`;
  } else return;
  openSheet(body);
  speak(t.plain, { rate: cfg().rate });
}

function openSheet(html, { tall = false } = {}) {
  closeSheet();
  const el = document.createElement('div');
  el.className = 'sheet-wrap';
  el.innerHTML = `<div class="scrim" data-action="closesheet"></div><div class="sheet${tall ? ' tall' : ''}" role="dialog">${html}</div>`;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('open'));
}
function closeSheet() { document.querySelector('.sheet-wrap')?.remove(); }

async function playAll(id) {
  const s = STORY_BY_ID[id];
  const my = ++playAllToken;
  for (let i = 0; i < s.parsed.length; i++) {
    if (my !== playAllToken) return;
    const el = document.getElementById(`line-${i}`);
    document.querySelectorAll('.line.playing').forEach((x) => x.classList.remove('playing'));
    el?.classList.add('playing');
    el?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    await speak(s.parsed[i].text, { rate: cfg().rate, who: s.parsed[i].who || s.id });
    await new Promise((r) => setTimeout(r, 500));
  }
  document.querySelectorAll('.line.playing').forEach((x) => x.classList.remove('playing'));
}

let stopRecording = null;
async function toggleRecord(btn) {
  const key = `${btn.dataset.s}:${btn.dataset.l}`;
  if (stopRecording) {
    const stop = stopRecording; stopRecording = null;
    const url = await stop();
    recordings[key] = url;
    document.querySelectorAll('[data-action="rec"]').forEach((b) => { b.classList.remove('recording'); b.innerHTML = icon('rec', 14); });
    const pb = btn.parentElement.querySelector('[data-action="playrec"]');
    pb.hidden = false;
    // play model then you
    const line = STORY_BY_ID[btn.dataset.s].parsed[+btn.dataset.l];
    await speak(line.text, { rate: cfg().rate });
    new Audio(url).play();
    return;
  }
  try {
    stopRecording = await record();
    btn.classList.add('recording');
    btn.innerHTML = icon('stop', 14);
    toast('Recording… tap again to stop');
  } catch (e) {
    toast('Microphone not available');
  }
}

async function checkPronunciation(btn) {
  const line = STORY_BY_ID[btn.dataset.s].parsed[+btn.dataset.l];
  const out = btn.closest('.line').querySelector('.heard');
  out.hidden = false;
  out.textContent = 'Listening… say the sentence';
  btn.classList.add('recording');
  try {
    const alts = await listen();
    if (!alts.length) { out.textContent = 'Didn\'t catch anything. Try again.'; return; }
    let best = { score: 0, text: alts[0] };
    for (const a of alts) {
      const sc = Math.max(similarity(a, line.text), similarity(a, line.reading));
      if (sc > best.score) best = { score: sc, text: a };
    }
    const p = Math.round(best.score * 100);
    out.innerHTML = `Heard: <span class="tl">${esc(best.text)}</span> · <b class="${p >= 85 ? 'good' : p >= 60 ? 'ok' : 'hard'}">${p}% match</b>`;
  } catch (e) {
    out.textContent = `Speech check unavailable (${e.message}).`;
  } finally {
    btn.classList.remove('recording');
  }
}

// ---------------------------------------------------------------- Progress

function viewProgress() {
  const chip = (kana) => {
    const st = S.strength(S.state.cards[S.letterCardId(kana)]);
    return `<button class="kchip ${st}" data-action="say" data-text="${esc(kana)}">${esc(kana)}<small>${esc(LETTER_BY_UNIT[kana].answers[0])}</small></button>`;
  };
  const scripts = [...new Set(LETTER_GROUPS.map((g) => g.script))];
  const script = (name) => LETTER_GROUPS.filter((g) => g.script === name)
    .map((g) => `<div class="krow">${g.items.map((it) => chip(it.unit)).join('')}</div>`).join('');
  const words = WORDS.map((w) => {
    const rs = S.strength(S.state.cards[S.recogId(w.id)]);
    const locked = rs === 'none' && !S.wordEligible(w);
    return `<li class="word-row ${rs} ${locked ? 'locked' : ''}" data-action="sayword" data-id="${w.id}">
      <span class="tl">${rubyHTML(w.segments)}</span><span class="muted grow">${esc(w.en)}</span><i class="dot"></i></li>`;
  }).join('');
  const tricky = S.leeches();
  app.innerHTML = `
    <header class="top"><div><p class="eyebrow">Your progress</p><h1>Progress</h1></div></header>
    ${tricky.length ? `<details class="card" open><summary>Tricky words <span class="muted small">${tricky.length}</span></summary>
      <p class="muted small">Words you've forgotten ${S.LEECH_AT} or more times. They get re-taught in a new sentence. Reading a story that uses them helps too.</p>
      <ul class="words">${tricky.map(({ word: w, lapses }) => `<li class="word-row leech" data-action="sayword" data-id="${w.id}"><span class="tl">${rubyHTML(w.segments)}</span><span class="muted grow">${esc(w.en)}</span><span class="muted small">${lapses}×</span></li>`).join('')}</ul>
    </details>` : ''}
    <div class="legend"><span><i class="dot learning"></i>learning</span><span><i class="dot review"></i>learned</span><span><i class="dot strong"></i>strong (3+ weeks)</span></div>
    ${scripts.map((sc, i) => `<details class="card" ${i === 0 ? 'open' : ''}><summary>${esc(cap(sc || PACK.letters.name))}</summary><div class="kgrid">${script(sc)}</div></details>`).join('')}
    ${GLYPHS.length ? `<details class="card"><summary>${esc(cap(PACK.glyphs.name))} <span class="muted small">${GLYPHS.filter((g) => S.state.cards[S.glyphId(g.char)]).length}/${GLYPHS.length}</span></summary><div class="kgrid">${GLYPHS.map((g) => `<span class="kchip glyph ${S.strength(S.state.cards[S.glyphId(g.char)])}">${esc(g.char)}<small>${esc(g.en.split(/[;,]/)[0])}</small></span>`).join('')}</div></details>` : ''}
    <details class="card" open><summary>Words</summary><ul class="words">${words}</ul></details>`;
}

// ---------------------------------------------------------------- Settings

function viewSettings() {
  const s = cfg();
  const voices = languageVoices();
  const langs = Object.entries(LANGUAGES);
  app.innerHTML = `
    <header class="top"><div><p class="eyebrow">Hibi</p><h1>Settings</h1></div></header>
    ${langs.length > 1 ? `<section class="card form">
      <label class="field"><span>Language</span>
        <select data-action="language">${langs.map(([code, l]) => `<option value="${code}" ${code === PACK.code ? 'selected' : ''}>${esc(l.name)}</option>`).join('')}</select></label>
      <p class="muted small">Each language keeps its own progress.</p>
    </section>` : ''}
    <section class="card form">
      <label class="field"><span>New items per day</span>
        <input type="number" min="0" max="50" value="${s.newPerDay}" data-setting="newPerDay"></label>
      <label class="field"><span>Daily goal (minutes)</span>
        <input type="number" min="5" max="120" step="5" value="${s.goalMinutes}" data-setting="goalMinutes"></label>
      <label class="field switch"><span>Quiet mode <small class="muted">No sound. Listening cards become reading cards.</small></span><input type="checkbox" ${s.quiet ? 'checked' : ''} data-setting="quiet"></label>
      <label class="field switch"><span>Play audio automatically</span><input type="checkbox" ${s.autoplay ? 'checked' : ''} data-setting="autoplay"></label>
      ${PACK.rubyBase ? `<label class="field switch"><span>Show ${esc(PACK.rubyName)}</span><input type="checkbox" ${s.furigana ? 'checked' : ''} data-setting="furigana"></label>` : ''}
      ${GLYPHS.length ? `<label class="field switch"><span>Hide ${esc(PACK.rubyName)} over ${esc(PACK.glyphs.name)} you know <small class="muted">Once a ${esc(PACK.glyphs.name)} card is learned, its reading disappears.</small></span><input type="checkbox" ${s.hideKnownRuby ? 'checked' : ''} data-setting="hideKnownRuby"></label>` : ''}
      ${PACK.usesSpaces ? '' : `<label class="field switch"><span>Space between words</span><input type="checkbox" ${s.spacing ? 'checked' : ''} data-setting="spacing"></label>`}
    </section>

    <section class="card form">
      <h2>Voice</h2>
      ${!ttsAvailable() ? '<p class="warn">This browser has no speech output.</p>' : voices.length ? `
        <label class="field"><span>${esc(PACK.name)} voice</span>
          <select data-setting="voice">${voices.map((v) => `<option value="${esc(v.name)}" ${v.name === s.voice ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></label>` : `
        <p class="warn">No ${esc(PACK.name)} voice found yet. ${PACK.ui.voiceHelp}</p>`}
      <label class="field switch"><span>Mix voices <small class="muted">Use different voices (or pitches) so you get used to more than one speaker. Characters in a story keep their voice.</small></span><input type="checkbox" ${s.mixVoices ? 'checked' : ''} data-setting="mixVoices"></label>
      <label class="field"><span>Speed <b>${s.rate.toFixed(2)}×</b></span>
        <input type="range" min="0.5" max="1.2" step="0.05" value="${s.rate}" data-setting="rate"></label>
      <button class="btn" data-action="say" data-text="${esc(PACK.ui.voiceTest)}">${icon('play', 16)} Test voice</button>
    </section>

    <section class="card form">
      <h2>Your data</h2>
      <p class="muted small">Progress is saved on this phone only. Export a backup now and then.</p>
      <div class="row-btns">
        <button class="btn" data-action="export">Export backup</button>
        <label class="btn">Import backup<input type="file" accept="application/json" data-action="import" hidden></label>
      </div>
      <button class="btn danger" data-action="reset">Reset all progress</button>
    </section>

    <section class="card about">
      <h2>How Hibi works</h2>
      <p><b>Spaced repetition:</b> each card comes back just before you'd forget it (FSRS scheduling, targeting 90% recall). Be honest when you grade yourself.</p>
      <p><b>Active recall:</b> you type readings and words instead of picking from a list. A wrong answer gets a hint and one more try.</p>
      <p><b>Many ways in:</b> once you know a word, you also hear it without seeing it, and once you've read a story, you build its sentences from their words. Each review shows the word in a different sentence.</p>
      <p><b>Comprehensible input:</b> stories show how much you already know. Read ones at 90% or more, and save sentences you like as cards.</p>
      <p><b>Speaking:</b> shadow lines in the reader, record yourself, and use the mic check.</p>
      <p><b>Hands-free:</b> on Today, "Listen hands-free" plays words and sentences you already know, with a pause to recall each one before the meaning. Good for walks and chores. It doesn't grade anything, so your schedule stays the same.</p>
      <p><b>No sound?</b> Turn on quiet mode. Keep typing answers, read stories with the English hidden, say lines in your head, and catch up with listening mode later.</p>
    </section>`;
}

function onSetting(el) {
  const key = el.dataset.setting;
  let v = el.type === 'checkbox' ? el.checked : el.type === 'number' || el.type === 'range' ? Number(el.value) : el.value;
  if (key === 'newPerDay') v = Math.max(0, Math.min(50, v | 0));
  if (key === 'goalMinutes') v = Math.max(5, Math.min(120, v | 0));
  cfg()[key] = v;
  if (key === 'voice') setVoice(v);
  if (key === 'mixVoices') setMixVoices(v);
  if (key === 'quiet') applyQuiet();
  S.save();
  if (key === 'rate') el.previousElementSibling.querySelector('b').textContent = `${v.toFixed(2)}×`;
}

function exportData() {
  S.noteBackup();
  const blob = new Blob([JSON.stringify(S.state)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `hibi-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

async function importData(input) {
  const f = input.files[0];
  if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    if (!data.cards || !data.settings) throw new Error('bad file');
    if (!confirm('Replace your current progress with this backup?')) return;
    S.replaceState(data);
    setVoice(cfg().voice);
    setMixVoices(cfg().mixVoices);
    applyQuiet();
    toast('Backup restored');
    route();
  } catch (e) {
    toast('That file isn\'t a Hibi backup');
  }
}

// ---------------------------------------------------------------- events

const actions = {
  say: (el) => speak(el.dataset.text, { rate: cfg().rate }),
  sayword: (el) => sayWord(WORD_BY_ID[el.dataset.id]),
  knownsort: (el) => { knownOpts.sort = el.dataset.sort; route(); },
  knownhide: () => { knownOpts.hideEN = !knownOpts.hideEN; route(); },
  knownglyph: (el) => {
    const g = GLYPH_BY_CHAR[el.dataset.id];
    const words = g.words.filter(S.isLearnedWord).map((id) => WORD_BY_ID[id]);
    openSheet(`<div class="sheet-head"><p class="word-big sm tl">${esc(g.char)}</p></div>
      <p class="meaning">${esc(g.en)}</p>
      <p class="muted small">${esc(PACK.glyphs.onName || 'on')}: ${esc(g.on || '–')} · ${esc(PACK.glyphs.kunName || 'kun')}: ${esc(g.kun || '–')}</p>
      ${words.length ? `<ul class="words">${words.map((w) => `<li class="word-row" data-action="sayword" data-id="${w.id}"><span class="tl">${rubyHTML(w.segments)}</span><span class="muted grow">${esc(w.en)}</span></li>`).join('')}</ul>` : ''}`);
    el.classList.add('shown');
  },
  taught: (el) => {
    const k = el.dataset.kind;
    if (k === 'letter') S.teach({ kind: 'letter', item: LETTER_BY_UNIT[el.dataset.id] });
    else if (k === 'glyph') S.teach({ kind: 'glyph', item: GLYPH_BY_CHAR[el.dataset.id] });
    else S.teach({ kind: 'word', item: WORD_BY_ID[el.dataset.id] });
    session.lastId = k === 'letter' ? S.letterCardId(el.dataset.id) : k === 'glyph' ? S.glyphId(el.dataset.id) : S.recogId(el.dataset.id);
    session.done += 1;
    nextInSession();
  },
  reveal: (el) => reveal(el.dataset.id),
  retaught: (el) => showCard(S.state.cards[el.dataset.id]),
  formtaught: (el) => {
    const c = S.state.cards[el.dataset.id];
    delete c.teachForm;
    S.save();
    showCard(c);
  },
  buildpick: (el) => { build.picked.push(+el.dataset.i); renderBuild(); },
  buildundo: (el) => { build.picked.splice(+el.dataset.k, 1); renderBuild(); },
  buildcheck: () => checkBuild(),
  pick: (el) => checkDrill(el),
  pickrule: (el) => checkRule(el),
  explain: (el) => explainSheet(el.dataset.id),
  openlesson: (el) => { closeSheet(); location.hash = `#/grammar/${el.dataset.id}`; },
  ltok: (el) => showTokenSheet(lessonTokens[+el.dataset.i][+el.dataset.t]),
  lessondone: (el) => {
    const n = S.completeLesson(el.dataset.id);
    toast(n ? `${n} practice cards added to your reviews` : 'Lesson done');
    route();
  },
  lessonpractice: (el) => {
    S.completeLesson(el.dataset.id);
    pendingPractice = S.lessonCardIds(LESSON_BY_ID[el.dataset.id]);
    location.hash = '#/practice';
  },
  rate: (el) => finishCard(el.dataset.id, Number(el.dataset.r)),
  learnmore: () => {
    S.addExtraNew(MORE_NEW);
    if (location.hash === '#/session') route(); else location.hash = '#/session';
  },
  practiceagain: () => route(),
  nextbatch: () => {
    S.unlockNextBatch();
    toast(`${cfg().newPerDay} more new items unlocked for today`);
    location.hash = '#/session';
  },
  tok: (el) => {
    const s = STORY_BY_ID[el.dataset.s];
    showTokenSheet(s.parsed[+el.dataset.l].tokens[+el.dataset.t]);
  },
  closesheet: closeSheet,
  learn: (el) => { S.learnWordNow(el.dataset.id); closeSheet(); toast('Added. It will come up in your next session.'); refreshReader(); },
  sayline: (el) => {
    const l = STORY_BY_ID[el.dataset.s].parsed[+el.dataset.l];
    playAllToken++;
    speak(l.text, { rate: el.dataset.slow ? Math.min(0.6, cfg().rate) : cfg().rate, who: l.who || el.dataset.s });
  },
  playall: (el) => playAll(el.dataset.id),
  rec: (el) => toggleRecord(el),
  playrec: (el) => { const u = recordings[`${el.dataset.s}:${el.dataset.l}`]; if (u) new Audio(u).play(); },
  check: (el) => checkPronunciation(el),
  mine: (el) => {
    const id = S.sentenceId(el.dataset.s, +el.dataset.l);
    if (S.state.cards[id]) { delete S.state.cards[id]; S.save(); toast('Removed from your deck'); }
    else { S.introduce(id, { countNew: false }); toast('Sentence saved as a card'); }
    const saved = !!S.state.cards[id];
    el.classList.toggle('saved', saved);
    el.innerHTML = saved ? `${icon('check', 14)} Saved` : `${icon('plus', 14)} Save`;
  },
  toggleEN: () => document.querySelector('.lines')?.classList.toggle('show-en'),
  toggle: (el) => { cfg()[el.dataset.key] = !cfg()[el.dataset.key]; S.save(); refreshReader(); },
  finish: (el) => { S.markRead(el.dataset.id); toast('Nice! Story marked as read.'); location.hash = '#/read'; },
  export: () => { exportData(); if (!location.hash || location.hash === '#/today') setTimeout(route, 300); },
  snoozebackup: () => { S.snoozeBackup(); toast('I\'ll remind you next week'); route(); },
  quiet: () => {
    cfg().quiet = !cfg().quiet; S.save(); applyQuiet();
    if (cfg().quiet) window.speechSynthesis?.cancel?.();
    toast(cfg().quiet ? 'Quiet mode on: no sound' : 'Sound on');
    const b = $('.quiet-btn');
    if (b) { b.innerHTML = icon(cfg().quiet ? 'mute' : 'sound', 18); b.title = cfg().quiet ? 'Quiet mode is on' : 'Quiet mode'; }
    if (location.hash.startsWith('#/listen/')) renderListen();
    if (location.hash === '#/listen') { if (cfg().quiet) hfStop(); else renderHandsFree(); }
  },
  hfplay: () => (hf.playing ? hfStop() : hfPlay()),
  hfskip: () => hfSkip(),
  hfdark: () => { hf.dark = !hf.dark; renderHandsFree(); },
  hffirst: () => { setHf('first', hfOpts().first === 'tl' ? 'en' : 'tl'); renderHandsFree(); },
  hfgap: () => { const g = hfOpts().gap; setHf('gap', HF_GAPS[(HF_GAPS.indexOf(g) + 1) % HF_GAPS.length]); renderHandsFree(); },
  hftoggle: (el) => { setHf(el.dataset.k, !hfOpts()[el.dataset.k]); hf.queue = []; renderHandsFree(); },
  hftimer: () => {
    const t = HF_TIMERS[(HF_TIMERS.indexOf(hfOpts().timer) + 1) % HF_TIMERS.length];
    setHf('timer', t);
    if (hf.playing) hf.stopAt = t ? Date.now() + t * 60000 : 0;
    renderHandsFree();
  },
  lmplay: () => (listenState.playing ? listenPause() : listenPlay()),
  lmprev: () => listenJump(-1),
  lmnext: () => listenJump(1),
  lmtext: () => { listenState.showText = !listenState.showText; renderListen(); },
  lmen: () => { listenState.showEN = !listenState.showEN; renderListen(); },
  lmrepeat: () => { listenState.repeat = !listenState.repeat; renderListen(); },
  lmslow: () => { listenState.slow = !listenState.slow; renderListen(); },
  lmagain: () => { listenState.i = 0; listenPlay(); },
  lmline: (el) => { listenState.i = +el.dataset.i; listenPlay(); },
  reset: () => {
    if (confirm('Delete all progress on this device? This cannot be undone.')) { S.resetAll(); toast('Progress reset'); location.hash = '#/today'; route(); }
  },
  install: async () => { if (!installPrompt) return; installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; route(); },
};

function refreshReader() {
  const m = location.hash.match(/^#\/read\/(\w+)$/);
  if (!m) return;
  const y = window.scrollY;
  const showEN = document.querySelector('.lines')?.classList.contains('show-en');
  viewReader(m[1]);
  if (showEN) document.querySelector('.lines')?.classList.add('show-en');
  window.scrollTo(0, y);
}

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (!el || el.tagName === 'FORM' || el.tagName === 'INPUT') return;
  const fn = actions[el.dataset.action];
  if (fn) { e.preventDefault(); fn(el); }
  if (el.classList.contains('ktile')) el.classList.add('shown'); // reveal its meaning when English is hidden
});
document.addEventListener('submit', (e) => {
  const f = e.target;
  e.preventDefault();
  if (f.dataset.action === 'checkLetter') checkLetter(f);
  if (f.dataset.action === 'checkProduce') checkProduce(f);
  if (f.dataset.action === 'checkConj') checkConj(f);
});
document.addEventListener('input', (e) => {
  if (e.target.dataset.live) livePreview(e.target);
});
document.addEventListener('change', (e) => {
  if (e.target.dataset.setting) onSetting(e.target);
  if (e.target.dataset.action === 'import') importData(e.target);
  if (e.target.dataset.action === 'language') { setLanguage(e.target.value); location.hash = '#/today'; location.reload(); }
});

// ---------------------------------------------------------------- boot

function currentLanguage() {
  let code = DEFAULT_LANGUAGE;
  try { code = localStorage.getItem('hibi-language') || code; } catch (e) { /* ignore */ }
  return LANGUAGES[code] ? code : DEFAULT_LANGUAGE;
}
function setLanguage(code) {
  try { localStorage.setItem('hibi-language', code); } catch (e) { /* ignore */ }
}

async function boot() {
  const code = currentLanguage();
  const pack = (await LANGUAGES[code].load()).default;
  initContent(pack);
  S.initStore(pack.code);
  setSpeechLang(pack.speechLang);
  setVoice(cfg().voice);
  setMixVoices(cfg().mixVoices);
  applyQuiet();
  document.documentElement.style.setProperty('--tl', pack.font);
  route();
}

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
boot();
