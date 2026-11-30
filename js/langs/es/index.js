// Spanish language pack (Latin American Spanish, ustedes rather than vosotros).
import basics from './content/01-basics.js';
import dailyLife from './content/02-daily-life.js';
import routines from './content/03-routines.js';
import people from './content/04-people.js';
import travel from './content/05-travel.js';
import home from './content/06-home.js';
import lessonExtras from './rules.js';

const ARTICLE = /^(el|la|los|las|un|una)\s+/;
const stripAccents = (s) => s.normalize('NFD').replace(/[̀-́̈]/g, '').normalize('NFC');
const clean = (s) => s.toLowerCase().replace(/[¿¡?!.,;:"]/g, '').replace(/\s+/g, ' ').trim();

export default {
  code: 'es',
  name: 'Spanish',
  nativeName: 'Español',
  speechLang: 'es-MX',
  font: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',

  usesSpaces: true,
  punctuation: /^[.,!?¡¿;:…"«»—-]+$/,
  letters: null, // Latin alphabet: no letter stage, words unlock from day one

  /**
   * Which grammar lesson teaches a verb form, so its conjugation card waits for that
   * lesson. Returns a lesson id, null when no lesson covers it (the card then waits
   * until you have read the form in a story), or false for forms not worth drilling.
   */
  formLesson(word, form, gloss) {
    const f = form.plain.toLowerCase();
    const g = gloss.toLowerCase();
    const inf = word.plain.toLowerCase().replace(/se$/, '');
    if (/subjunctive/.test(g)) return 'subjunctive';
    if (word.id === 'acabar' && /just/.test(g)) return 'acabar-de';
    if (f.startsWith(inf) && /^(lo|la|los|las)$/.test(f.slice(inf.length))) return 'object-pronouns'; // devolverlo
    if (f.startsWith(inf) && /^(me|te|se|nos)$/.test(f.slice(inf.length))) return null; // rendirme, conocerte: no lesson yet
    if (word.id === 'haber' && !/will/.test(g)) return 'present-perfect';
    if (/participle/.test(g)) return 'present-perfect';
    if (/\bwill\b/.test(g)) return 'future';
    if (/\bshould\b/.test(g) && /ías$/.test(f)) return 'deberias';
    if (/\bwould\b|\bcould you\b|i could/.test(g)) return 'conditional';
    if (/command|!|\(don't\)/.test(g)) return 'commands';
    if (/(ando|iendo|yendo)$/.test(f) && /ing\b/.test(g)) return 'estar-ando';
    if (/^\(/.test(g)) return 'reflexive'; // (I) get up
    if (/used to|imperfect|were dancing/.test(g) || /(aba|aban|ábamos|ía|ían|íamos)$/.test(f) || /^(era|eras|éramos|eran)$/.test(f)) return 'imperfect';
    // The simple past, unless the form is also the present ("we take; we took").
    const pastFirst = /^(i |you |he |she |he\/she |she\/he |it |we |they )?(was|were|went|ate|drank|saw|gave|said|told|began|swam|tried|called|came|learned|understood|met|showed|lost|found|travelled|liked|took)\b/;
    if (/(é|í|ó|ió|aste|iste|aron|ieron)$/.test(f) && !/^(sé|está|estás|ré)$/.test(f) || pastFirst.test(g) || /^(i|you|he|she|he\/she|she\/he|it|we|they) (had|made|did)\b/.test(g)) return 'preterite';
    if (word.id === 'gustar' || word.id === 'encantar') return 'gustar';
    return 'present';
  },

  input: {
    placeholder: 'escribe en español',
    hint: (w) => `Type it in Spanish.${ARTICLE.test(w.reading) ? ' Include el/la.' : ''} Accents are optional, but try them.`,
    convert: (raw) => raw,
    /** Lenient comparison: ignore case, accents, punctuation and a leading article. */
    normalize: (s) => stripAccents(clean(s)).replace(ARTICLE, '').replace(/ñ/g, 'n'),
    /** Gentle feedback when the answer was accepted but not exact. */
    note(raw, w, ok) {
      if (!ok) return '';
      const given = clean(raw);
      const target = clean(w.reading);
      if (given === target) return '';
      const art = target.match(ARTICLE);
      if (art && !ARTICLE.test(given)) return `Nouns come with their article: ${w.reading}. That tells you the gender.`;
      if (art && !w.anyGender && given.match(ARTICLE)?.[1] !== art[1] && stripAccents(given.replace(ARTICLE, '')) === stripAccents(target.replace(ARTICLE, ''))) return `Careful with the gender: it's ${w.reading}.`;
      if (w.anyGender && stripAccents(given.replace(ARTICLE, '')) === stripAccents(target.replace(ARTICLE, ''))) return given.replace(ARTICLE, '') === target.replace(ARTICLE, '') ? '' : `Watch the accents: ${w.reading}.`;
      if (stripAccents(given) === stripAccents(target)) return `Watch the accents: ${w.reading}.`;
      return `Exact spelling: ${w.reading}.`;
    },
  },

  validateWord(w) {
    const p = [];
    if (w.text !== w.text.trim()) p.push('text has leading/trailing spaces');
    if (w.pos === 'noun' && !ARTICLE.test(w.text)) p.push('nouns should include their article (el/la)');
    return p;
  },

  content: [basics, dailyLife, routines, people, travel, home],

  // Rule cards and in-depth notes for published lessons (see rules.js).
  lessonExtras,

  ui: {
    welcome: '¡Bienvenido!',
    greeting(hour) {
      if (hour < 5) return 'Buenas noches';
      if (hour < 12) return 'Buenos días';
      if (hour < 19) return 'Buenas tardes';
      return 'Buenas noches';
    },
    sessionDone: '¡Bien!',
    intro: 'You\'ll learn everyday Spanish words with flashcards, then read short stories built from them. Stories get easier to read as your deck grows.',
    voiceTest: 'Hola. Vamos a practicar español.',
    voiceHelp: 'On Android, open <b>Settings → System → Languages → Text-to-speech output</b>, tap the gear next to <b>Google</b>, choose <b>Install voice data</b> and download <b>Spanish</b>. Then reopen Hibi.',
  },
};
