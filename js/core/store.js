// Saved progress (on this device) and the daily study queue.
import { newCard, review, recall, dayKey, Rating, MIN } from './srs.js';
import { LETTERS, WORDS, WORD_BY_ID, STORY_LIST, STORY_BY_ID, LESSON_LIST, LESSON_BY_ID, GLYPHS, GLYPH_BY_CHAR, wordUnits, drillForms, formStories } from './content.js';

// Progress is saved per language: hibi-ja, hibi-es, …
let KEY = null;

const DEFAULT_SETTINGS = {
  newPerDay: 12,
  goalMinutes: 15,
  autoplay: true,
  furigana: true,
  spacing: true,
  rate: 0.9,
  voice: null,
  mixVoices: true,     // rotate voices/pitches for listening variety
  quiet: false,        // no sound: listening cards become reading cards
  hideKnownRuby: false, // hide furigana over characters you have learned
};

function blank() {
  return { v: 1, cards: {}, settings: { ...DEFAULT_SETTINGS }, days: {}, lastNewKind: 'word', stories: {}, lessons: {}, created: Date.now() };
}

export let state = blank();

export function initStore(langCode) {
  KEY = `hibi-${langCode}`;
  try {
    // Early versions saved Japanese progress under 'hibi-v1'.
    if (langCode === 'ja' && !localStorage.getItem(KEY) && localStorage.getItem('hibi-v1')) {
      localStorage.setItem(KEY, localStorage.getItem('hibi-v1'));
      localStorage.removeItem('hibi-v1');
    }
  } catch (e) { /* storage unavailable */ }
  state = load();
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw);
      s.settings = { ...DEFAULT_SETTINGS, ...s.settings };
      return { ...blank(), ...s };
    }
  } catch (e) { /* storage unavailable */ }
  return blank();
}

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

export function replaceState(next) {
  state = { ...blank(), ...next, settings: { ...DEFAULT_SETTINGS, ...(next.settings || {}) } };
  save();
}
export function resetAll() { state = blank(); save(); }

export function today() {
  const k = dayKey(Date.now());
  return (state.days[k] ||= { reviews: 0, newCount: 0, ms: 0, read: 0 });
}

export function addTime(ms) {
  if (ms > 0 && ms < 10 * MIN) { today().ms += ms; save(); }
}

// ---- card helpers -------------------------------------------------------

export function cardKind(id) {
  return { k: 'letter', r: 'recognize', p: 'produce', s: 'sentence', g: 'grammar', l: 'listen', c: 'conjugate', h: 'glyph', a: 'hear', b: 'build', u: 'rule' }[id[0]];
}
export const letterCardId = (kana) => `k:${kana}`;
export const recogId = (wordId) => `r:${wordId}`;
export const prodId = (wordId) => `p:${wordId}`;
export const sentenceId = (storyId, line) => `s:${storyId}:${line}`;
export const drillCardId = (drillId) => `g:${drillId}`;
export const listenId = (storyId, line) => `l:${storyId}:${line}`;
export const conjId = (wordId, form) => `c:${wordId}:${form}`;
export const glyphId = (char) => `h:${char}`;
export const hearId = (wordId) => `a:${wordId}`;
export const buildId = (storyId, line) => `b:${storyId}:${line}`;
export const ruleCardId = (ruleId) => `u:${ruleId}`;

/** Word cards that can turn into leeches: meaning, say it, hear it. */
const LEECH_KINDS = ['r', 'p', 'a'];
export const LEECH_AT = 5;
export const isLeech = (c) => !!c && LEECH_KINDS.includes(c.id[0]) && c.lapses >= LEECH_AT;

/** A character counts as learned once its card has graduated to review. */
export function glyphLearned(char) { return state.cards[glyphId(char)]?.state === 'review'; }

export function isKnownLetter(kana) { return !!state.cards[letterCardId(kana)]; }
export function isLearnedWord(wordId) { return !!state.cards[recogId(wordId)]; }

export function wordEligible(word) {
  return wordUnits(word).every(isKnownLetter);
}

/** Start learning an item: it enters the first learning step. */
export function introduce(id, { countNew = true } = {}) {
  if (state.cards[id]) return state.cards[id];
  const c = newCard(id);
  review(c, Rating.Hard, Date.now()); // enter learning at step 0
  c.reps = 0;
  state.cards[id] = c;
  if (countNew) { const d = today(); d.newCount += 1; (d.newIds ||= []).push(id); }
  save();
  return c;
}

export function answer(id, rating) {
  const c = state.cards[id];
  const wasReview = c.state === 'review';
  review(c, rating);
  today().reviews += 1;
  // A word forgotten again and again gets re-taught with a fresh example
  // (at the 5th lapse, then every 4th), instead of just cycling.
  if (wasReview && rating === Rating.Again && isLeech(c) && (c.lapses - LEECH_AT) % 4 === 0) c.reteach = true;
  // Once you can recognise a word, start practising producing it.
  if (id.startsWith('r:') && c.state === 'review' && !wasReview) {
    const pid = prodId(id.slice(2));
    if (!state.cards[pid]) {
      const p = introduce(pid, { countNew: false });
      p.due = Date.now() + 10 * MIN;
    }
  }
  save();
  return c;
}

// ---- new items ---------------------------------------------------------

function nextLetter() {
  return LETTERS.find((k) => !state.cards[letterCardId(k.unit)]) || null;
}
function nextWord() {
  return WORDS.find((w) => !state.cards[recogId(w.id)] && wordEligible(w)) || null;
}

export function newBudget() {
  const d = today();
  return Math.max(0, state.settings.newPerDay + (d.extraNew || 0) - d.newCount);
}

/** Raise today's new-item limit, e.g. "learn 5 more" after the daily lesson. */
export function addExtraNew(n) {
  const d = today();
  // Top up from what has actually been taught, so unused extras don't stack.
  d.extraNew = Math.max(0, d.newCount - state.settings.newPerDay) + n;
  save();
}

// ---- next batch early ---------------------------------------------------
// Once today's new items are used up you can take a short, optional check on
// them. Pass it and the next full batch opens today instead of tomorrow.

export const CHECK_PASS = 0.8;
const CHECK_MIN = 5;

/** Offer the check when today's batch is finished and there is more to learn. */
export function canCheckAhead() {
  const d = today();
  return newBudget() === 0 && d.newCount > 0 && !!pickNew();
}

/** Cards for the check: what you learned today, topped up with weak known cards. */
export function readyCheckQueue(size = 10, now = Date.now()) {
  const ids = [...new Set(today().newIds || [])].filter((id) => state.cards[id]);
  for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  const pick = ids.slice(0, size);
  if (pick.length < CHECK_MIN) {
    for (const id of practiceQueue(size, now)) { if (pick.length >= CHECK_MIN) break; if (!pick.includes(id)) pick.push(id); }
  }
  return pick;
}

/** Open another full day's worth of new items. */
export function unlockNextBatch() {
  addExtraNew(state.settings.newPerDay);
  const d = today();
  d.batches = (d.batches || 0) + 1;
  save();
}

/** Characters (kanji) open up once you have started a word that uses them. */
const GLYPHS_PER_DAY = 3;
function nextGlyph() {
  if ((today().glyphs || 0) >= GLYPHS_PER_DAY) return null;
  return GLYPHS.find((g) => !state.cards[glyphId(g.char)] && g.words.some(isLearnedWord)) || null;
}

/** Choose the next thing to teach, alternating kana and words when both are available,
 *  with a character (kanji) after a word now and then. */
export function pickNew() {
  const k = nextLetter();
  const w = nextWord();
  const g = state.lastNewKind === 'word' ? nextGlyph() : null;
  if (g) return { kind: 'glyph', item: g };
  if (k && w) return state.lastNewKind === 'letter' ? { kind: 'word', item: w } : { kind: 'letter', item: k };
  if (w) return { kind: 'word', item: w };
  if (k) return { kind: 'letter', item: k };
  const g2 = nextGlyph();
  return g2 ? { kind: 'glyph', item: g2 } : null;
}

export function teach(pick) {
  state.lastNewKind = pick.kind;
  if (pick.kind === 'glyph') today().glyphs = (today().glyphs || 0) + 1;
  const id = pick.kind === 'letter' ? letterCardId(pick.item.unit)
    : pick.kind === 'glyph' ? glyphId(pick.item.char) : recogId(pick.item.id);
  return introduce(id);
}

// ---- cards that grow out of what you know ----------------------------------
// Each day a few listening cards (for sentences you have learned to read) and
// conjugation cards (for verbs you know) join your reviews, so they never flood in.

const LISTEN_PER_DAY = 3;
const CONJ_PER_DAY = 4;
const HEAR_PER_DAY = 4;
const BUILD_PER_DAY = 3;
const RULES_PER_DAY = 3; // rule cards for lessons finished before rule cards existed
const BUILD_MIN = 3; // words in a sentence to build
const BUILD_MAX = 10;

/** The words (tiles) of a story line to put in order: everything but punctuation. */
export function buildTiles(line) {
  return line.tokens.filter((t) => t.kind !== 'punct');
}

/** A line is ready to build once you know every word in it. */
function buildReady(line) {
  const tiles = buildTiles(line);
  if (tiles.length < BUILD_MIN || tiles.length > BUILD_MAX) return false;
  return line.tokens.every((t) => t.kind !== 'word' || state.cards[recogId(t.id)]?.state === 'review');
}

/**
 * A conjugated form is taught once you have done the grammar lesson for it, or, when
 * no lesson covers it, once you have read a story that uses it. Only then is it quizzed.
 */
export function formTaught(word, f) {
  if (f.lessons) return f.lessons.some(lessonDone);
  return formStories(word.id, f.plain).some((sid) => state.stories[sid]);
}

/** Conjugation cards from before this rule, for forms not taught yet, wait until they are.
 *  Ones you already answer well (in review) are kept. */
function dropUntaughtForms() {
  let changed = false;
  for (const c of Object.values(state.cards)) {
    if (!c.id.startsWith('c:') || c.state === 'review') continue;
    const [, wid, ...rest] = c.id.split(':');
    const w = WORD_BY_ID[wid];
    const f = w && drillForms(w).find((x) => x.plain === rest.join(':'));
    if (f && formTaught(w, f)) continue;
    delete state.cards[c.id];
    changed = true;
  }
  return changed;
}

export function addDailyExtras() {
  const d = today();
  let changed = dropUntaughtForms();
  for (const c of Object.values(state.cards)) {
    if ((d.listenAdded || 0) >= LISTEN_PER_DAY) break;
    if (!c.id.startsWith('s:') || c.state !== 'review') continue;
    const [, sid, li] = c.id.split(':');
    const lid = listenId(sid, li);
    if (state.cards[lid] || !STORY_BY_ID[sid]?.parsed[+li]) continue;
    introduce(lid, { countNew: false });
    d.listenAdded = (d.listenAdded || 0) + 1;
    changed = true;
  }
  for (const w of WORDS) {
    if ((d.conjAdded || 0) >= CONJ_PER_DAY) break;
    if (state.cards[recogId(w.id)]?.state !== 'review') continue;
    for (const f of drillForms(w)) {
      const cid = conjId(w.id, f.plain);
      if (state.cards[cid] || !formTaught(w, f)) continue;
      introduce(cid, { countNew: false }).teachForm = true; // shown once before it is asked
      d.conjAdded = (d.conjAdded || 0) + 1;
      changed = true;
      break; // one form per word per day, so a verb's forms are spread out
    }
  }
  // Hear it: words you can read, now by ear only.
  for (const w of WORDS) {
    if ((d.hearAdded || 0) >= HEAR_PER_DAY) break;
    const rc = state.cards[recogId(w.id)];
    if (rc?.state !== 'review' || state.cards[hearId(w.id)]) continue;
    introduce(hearId(w.id), { countNew: false });
    d.hearAdded = (d.hearAdded || 0) + 1;
    changed = true;
  }
  // Build it: lines from stories you have read (or saved), once every word is known.
  for (const s of STORY_LIST) {
    if ((d.buildAdded || 0) >= BUILD_PER_DAY) break;
    s.parsed.forEach((line, i) => {
      if ((d.buildAdded || 0) >= BUILD_PER_DAY) return;
      const bid = buildId(s.id, i);
      if (state.cards[bid]) return;
      if (!state.stories[s.id] && state.cards[sentenceId(s.id, i)]?.state !== 'review') return;
      if (!buildReady(line)) return;
      introduce(bid, { countNew: false });
      d.buildAdded = (d.buildAdded || 0) + 1;
      changed = true;
    });
  }
  // Rule cards of lessons you finished before they were written, a few a day.
  for (const l of LESSON_LIST) {
    if ((d.rulesAdded || 0) >= RULES_PER_DAY) break;
    if (!lessonDone(l.id)) continue;
    for (const r of l.rules) {
      if ((d.rulesAdded || 0) >= RULES_PER_DAY) break;
      if (state.cards[ruleCardId(r.id)]) continue;
      introduce(ruleCardId(r.id), { countNew: false });
      d.rulesAdded = (d.rulesAdded || 0) + 1;
      changed = true;
    }
  }
  if (changed) save();
}

/** Words you keep forgetting, most-forgotten first. */
export function leeches() {
  const byWord = {};
  for (const c of Object.values(state.cards)) {
    if (!isLeech(c)) continue;
    const wid = c.id.slice(2);
    byWord[wid] = Math.max(byWord[wid] || 0, c.lapses);
  }
  return Object.entries(byWord).filter(([id]) => WORD_BY_ID[id]).sort((a, b) => b[1] - a[1])
    .map(([id, lapses]) => ({ word: WORD_BY_ID[id], lapses }));
}

// ---- backups ----------------------------------------------------------------

const WEEK = 7 * 24 * 60 * MIN;

/** Remind about backups once there is progress worth losing and a week has passed. */
export function backupDue(now = Date.now()) {
  if (Object.keys(state.cards).length < 30) return false;
  const b = state.backup || {};
  // Very old saves may lack `created`; the first study day is a good stand-in.
  const firstDay = Date.parse(Object.keys(state.days).sort()[0]) || now;
  const start = Math.min(state.created || now, firstDay);
  return now - Math.max(b.last || 0, b.snoozed || 0, start) > WEEK;
}
export function noteBackup() { (state.backup ||= {}).last = Date.now(); save(); }
export function snoozeBackup() { (state.backup ||= {}).snoozed = Date.now(); save(); }

// ---- queue ----------------------------------------------------------------

const LEARN_AHEAD = 20 * MIN;

export function dueCounts(now = Date.now()) {
  let learn = 0; let rev = 0;
  for (const c of Object.values(state.cards)) {
    if (c.due > now) continue;
    if (c.state === 'review') rev++; else learn++;
  }
  return { learn, review: rev, new: Math.min(newBudget(), pickNew() ? newBudget() : 0) };
}

/** What to show next in a session: { card } | { teach } | null */
export function nextItem(session, now = Date.now()) {
  const cards = Object.values(state.cards);
  const notLast = (c) => c.id !== session.lastId;
  const byDue = (a, b) => a.due - b.due;
  const learning = cards.filter((c) => c.state !== 'review' && c.due <= now).sort(byDue);
  const reviews = cards.filter((c) => c.state === 'review' && c.due <= now).sort(byDue);
  const learnFirst = learning.filter(notLast);
  if (learnFirst.length) return { card: learnFirst[0] };

  const budget = newBudget();
  const pick = budget > 0 ? pickNew() : null;
  const revs = reviews.filter(notLast);
  if (pick && (!revs.length || session.sinceNew >= 4)) return { teach: pick };
  if (revs.length) return { card: revs[0] };
  if (pick) return { teach: pick };

  const ahead = cards.filter((c) => c.state !== 'review' && c.due <= now + LEARN_AHEAD).sort(byDue);
  const aheadOther = ahead.filter(notLast);
  if (aheadOther.length) return { card: aheadOther[0] };
  if (ahead.length) return { card: ahead[0] };
  if (learning.length) return { card: learning[0] };
  if (reviews.length) return { card: reviews[0] };
  return null;
}

// ---- extra practice ------------------------------------------------------
// Practice rounds quiz cards you already know without touching their schedule,
// so you can study as much as you like and FSRS intervals stay accurate.

const practicedAt = {}; // card id -> last time practised (this app run only)

/** Cards to drill in a practice round: weakest first, recently practised last. */
export function practiceQueue(size = 15, now = Date.now()) {
  const pool = Object.values(state.cards).filter((c) => c.reps > 0 || c.state === 'review');
  const score = (c) => recall(c, now) + (practicedAt[c.id] ? 1 + practicedAt[c.id] / now : 0);
  const pick = pool.sort((a, b) => score(a) - score(b)).slice(0, size);
  // Shuffle so a round doesn't always run in the same order.
  for (let i = pick.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pick[i], pick[j]] = [pick[j], pick[i]];
  }
  return pick.map((c) => c.id);
}

export function practiceCount() {
  return Object.values(state.cards).filter((c) => c.reps > 0 || c.state === 'review').length;
}

export function notePractice(id) {
  practicedAt[id] = Date.now();
  today().practiced = (today().practiced || 0) + 1;
  save();
}

/** Reviews due by the end of tomorrow. */
export function forecastTomorrow() {
  const end = Date.now() + 24 * 60 * MIN;
  return Object.values(state.cards).filter((c) => c.state === 'review' && c.due > Date.now() && c.due <= end).length;
}

export function streak() {
  const active = (k) => { const d = state.days[k]; return d && (d.reviews > 0 || d.read > 0 || d.practiced > 0); };
  let n = 0;
  const t = new Date();
  const key = (d) => dayKey(d.getTime());
  if (!active(key(t))) t.setDate(t.getDate() - 1);
  while (active(key(t))) { n++; t.setDate(t.getDate() - 1); }
  return n;
}

// ---- reading -----------------------------------------------------------

export function storyCoverage(story) {
  let total = 0; let known = 0;
  for (const l of story.parsed) {
    for (const t of l.tokens) {
      if (t.kind !== 'word') continue;
      total++;
      if (isLearnedWord(t.id)) known++;
    }
  }
  return total ? known / total : 1;
}

export function recommendedStory() {
  const unread = STORY_LIST.filter((s) => !state.stories[s.id]);
  const pool = unread.length ? unread : STORY_LIST;
  let best = null;
  for (const s of pool) {
    const cov = storyCoverage(s);
    if (cov >= 0.8) return { story: s, coverage: cov };
    if (!best || cov > best.coverage) best = { story: s, coverage: cov };
  }
  return best;
}

/** A story you finished a week or more ago, to read again: the one read longest ago. */
const REREAD_AFTER = 7 * 24 * 60 * MIN;
export function rereadStory(now = Date.now()) {
  let best = null;
  for (const s of STORY_LIST) {
    const r = state.stories[s.id];
    if (!r || now - r.read < REREAD_AFTER) continue;
    if (!best || r.read < state.stories[best.id].read) best = s;
  }
  return best ? { story: best, coverage: storyCoverage(best), times: state.stories[best.id].times || 1 } : null;
}

export function markRead(storyId) {
  const prev = state.stories[storyId];
  state.stories[storyId] = { read: Date.now(), times: (prev?.times || (prev ? 1 : 0)) + 1 };
  today().read += 1;
  save();
}

export function learnWordNow(wordId) {
  if (!WORD_BY_ID[wordId]) return;
  state.lastNewKind = 'word';
  introduce(recogId(wordId));
}

export function strength(card) {
  if (!card) return 'none';
  if (card.state !== 'review') return 'learning';
  return card.s >= 21 ? 'strong' : 'review';
}

// ---- grammar lessons -------------------------------------------------------
// A lesson is "ready" once you have started half the words in the story it prepares
// you for, so you meet the grammar a little before the story becomes easy to read.

export function lessonProgress(lesson) {
  const story = STORY_BY_ID[lesson.story];
  if (!story) return 1;
  let total = 0; let started = 0;
  for (const l of story.parsed) {
    for (const t of l.tokens) {
      if (t.kind !== 'word') continue;
      total++;
      if (isLearnedWord(t.id)) started++;
    }
  }
  return total ? started / total : 1;
}

export const LESSON_READY = 0.5;
export const lessonReady = (lesson) => lessonProgress(lesson) >= LESSON_READY;
export const lessonDone = (id) => !!state.lessons?.[id];

/** The first lesson you are ready for but haven't done yet. */
export function nextLesson() {
  return LESSON_LIST.find((l) => !lessonDone(l.id) && lessonReady(l)) || null;
}

/** Finish a lesson: its drills join your reviews as practice cards. */
export function completeLesson(id) {
  const lesson = LESSON_BY_ID[id];
  if (!lesson) return 0;
  (state.lessons ||= {})[id] = { done: Date.now() };
  let added = 0;
  for (const id of lessonCardIds(lesson)) {
    if (!state.cards[id]) { introduce(id, { countNew: false }); added++; }
  }
  save();
  return added;
}

/** A lesson's practice cards: its fill-in drills, then its rule cards. */
export function lessonCardIds(lesson) {
  return [...lesson.drills.map((d) => drillCardId(d.id)), ...lesson.rules.map((r) => ruleCardId(r.id))];
}
