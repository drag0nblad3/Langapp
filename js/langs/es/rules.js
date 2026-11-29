// Rule cards and in-depth notes for lessons that were published before rule cards existed.
// { lessonId: { grammar, more, rules } }. New lessons can carry these fields themselves.
//   grammar: grammar entry ids this lesson explains (their look-up sheet gets "Explain more").
//   more:    the in-depth explanation, in the same block format as a lesson body ("## " starts a heading).
//   rules:   rule cards (u:<id>). Ids are published like drill ids: never rename or remove one.
//            q is the question, choices include the answer, why is shown after answering.
//            **bold** marks Spanish text in q, choices and why.

export default {
  'ser-estar': {
    more: [
      '## The core idea',
      '**ser** answers "what is it?" and "what is it like?": identity, jobs, nationality, personality, what something is made of, the time and the date. **estar** answers "where is it?" and "how is it right now?": location, feelings, conditions, and actions in progress.',
      { table: [['ser', 'estar'], ['Es médico. (job)', 'Está en casa. (place)'], ['Es de México. (origin)', 'Está cansada. (how she feels)'], ['Es simpática. (personality)', 'Está bien. (condition)'], ['Son las tres. (time)', 'Está comiendo. (in progress)']], head: true },
      '## Same adjective, different meaning',
      'Some adjectives change meaning with the verb, which shows the difference clearly:',
      { table: [['', 'with ser', 'with estar'], ['aburrido', 'es aburrido: boring', 'está aburrido: bored'], ['listo', 'es listo: clever', 'está listo: ready'], ['rico', 'es rico: rich', 'está rico: tastes good']], head: true },
      '## Two exceptions worth knowing',
      'Where an **event** takes place uses ser: **la fiesta es en mi casa**, "the party is at my house" (but **mi casa está en el centro**, a place). And "dead" uses estar, even though it is permanent: **está muerto**.',
      { tip: '"Temporary versus permanent" is a handy first guess, but the real test is identity versus state. Está casada (she is married) uses estar, and that isn\'t meant to be temporary.' },
    ],
    rules: [
      { id: 'se-r-where', q: 'For where someone or something is (in the park, at home), use…', answer: '**estar**', choices: ['**estar**', '**ser**'], why: 'Location takes estar: Ana y Tomás están en el parque.' },
      { id: 'se-r-job', q: 'For a job or a nationality (doctor, Mexican), use…', answer: '**ser**', choices: ['**ser**', '**estar**'], why: 'Identity takes ser: Es médico. Es mexicana.' },
      { id: 'se-r-feel', q: 'For how someone feels right now (tired, fine), use…', answer: '**estar**', choices: ['**estar**', '**ser**'], why: 'States and feelings take estar: Estoy cansado. Está bien.' },
      { id: 'se-r-bored', q: '**Está aburrido** means…', answer: 'he is bored', choices: ['he is bored', 'he is boring'], why: 'With estar it is how he feels now. Es aburrido would be "he is boring".' },
    ],
  },

  gender: {
    grammar: ['el', 'la', 'los', 'las', 'un', 'una'],
    more: [
      '## Endings that give it away',
      'Most nouns in **-o** are masculine and most in **-a** are feminine. Some other endings are reliable too:',
      { table: [['Ending', 'Gender', 'Examples'], ['-ción, -sión', 'feminine', 'la canción, la televisión'], ['-dad, -tad', 'feminine', 'la ciudad, la libertad'], ['-ma (many)', 'masculine', 'el problema, el idioma'], ['-or', 'usually masculine', 'el color, el amor']], head: true },
      'A few common exceptions: **el día** (masculine, despite -a) and **la mano** (feminine, despite -o). That\'s why it pays to learn every noun with its article.',
      '## Everything around the noun matches',
      'Articles, adjectives and words like **este / esta** all take the noun\'s gender and number:',
      { table: [['', 'singular', 'plural'], ['masculine', 'el gato negro', 'los gatos negros'], ['feminine', 'la casa blanca', 'las casas blancas']], head: true },
      'Adjectives ending in **-e** or a consonant don\'t change for gender, only for number: **una casa grande**, **unas casas grandes**, **un coche azul**, **unos coches azules**.',
      '## Making plurals',
      'Add **-s** after a vowel (**el libro → los libros**) and **-es** after a consonant (**la flor → las flores**).',
      '## Mixed groups',
      'A group with any masculine member uses the masculine plural: **los niños** can be "the boys" or "the children", **mis padres** is "my parents".',
      { tip: 'Feminine nouns that start with a stressed a take el in the singular, just for the sound: el agua (water), but it is still feminine: el agua fría.' },
    ],
    rules: [
      { id: 'gn-r-agree', q: 'A small house: **una casa**…', answer: '**pequeña**', choices: ['**pequeña**', '**pequeño**', '**pequeñas**'], why: 'Adjectives match the noun: casa is feminine and singular, so pequeña.' },
      { id: 'gn-r-pos', q: 'Most Spanish adjectives go…', answer: 'after the noun', choices: ['after the noun', 'before the noun'], why: 'una ventana grande, un día bonito.' },
      { id: 'gn-r-e', q: 'An adjective ending in **-e**, like **grande**, with a feminine noun…', answer: 'stays the same: **una ventana grande**', choices: ['stays the same: **una ventana grande**', 'changes to -a: **una ventana granda**'], why: 'Adjectives in -e only change for the plural: grandes.' },
      { id: 'gn-r-dia', q: '**día** ends in -a, but it is…', answer: 'masculine: **el día**', choices: ['masculine: **el día**', 'feminine: **la día**'], why: 'One of the common exceptions: el día, buenos días.' },
    ],
  },

  present: {
    more: [
      '## All the endings',
      { table: [['', '-ar (hablar)', '-er (comer)', '-ir (vivir)'], ['yo', 'hablo', 'como', 'vivo'], ['tú', 'hablas', 'comes', 'vives'], ['él, ella, usted', 'habla', 'come', 'vive'], ['nosotros', 'hablamos', 'comemos', 'vivimos'], ['ellos, ustedes', 'hablan', 'comen', 'viven']], head: true },
      '-er and -ir verbs only differ in the nosotros form (comemos, vivimos).',
      '## usted and ustedes',
      '**usted** (polite "you") uses the same form as él and ella: **usted habla**. **ustedes** ("you all") uses the ellos form: **ustedes hablan**. In Latin America ustedes is used for any group, friends included.',
      '## Stem changes',
      'Many common verbs change the vowel in their stem when it is stressed. The nosotros form keeps the original vowel.',
      { table: [['Change', 'Verb', 'yo', 'nosotros'], ['e → ie', 'querer', 'quiero', 'queremos'], ['o → ue', 'poder', 'puedo', 'podemos'], ['o → ue', 'dormir', 'duermo', 'dormimos'], ['e → i', 'pedir', 'pido', 'pedimos']], head: true },
      '## Irregular yo forms',
      'Some verbs are regular except for **yo**: **tengo** (tener), **hago** (hacer), **pongo** (poner), **salgo** (salir), **conozco** (conocer). A few are irregular everywhere: **soy**, **voy**, **estoy**.',
      '## More than "now"',
      'The present also covers habits (**trabajo los lunes**) and fixed plans in the near future: **mañana trabajo**, "I\'m working tomorrow".',
      { tip: 'Subject words like yo and ella are used for emphasis or contrast: Yo estudio y ella trabaja, "I study and she works".' },
    ],
    rules: [
      { id: 'pr-r-yo', q: 'The **yo** (I) form of a regular verb ends in…', answer: '**-o**', choices: ['**-o**', '**-a**', '**-amos**'], why: 'estudio, como, vivo.' },
      { id: 'pr-r-nos', q: '"We" (nosotros) with an -ar verb ends in…', answer: '**-amos**', choices: ['**-amos**', '**-an**', '**-as**'], why: 'estudiamos, trabajamos. -an is "they", -as is "you".' },
      { id: 'pr-r-usted', q: '**usted** (the polite "you") uses the same form as…', answer: '**él / ella**: usted habla', choices: ['**él / ella**: usted habla', '**tú**: usted hablas', '**yo**: usted hablo'], why: 'usted habla, usted come. ustedes uses the ellos form: hablan.' },
      { id: 'pr-r-drop', q: 'Why can you usually leave out **yo**, **tú** or **ella**?', answer: 'the verb ending already shows who', choices: ['the verb ending already shows who', 'they are impolite', 'only in questions'], why: 'Estudio can only be "I study", so yo isn\'t needed.' },
    ],
  },

  reflexive: {
    grammar: ['me', 'te', 'se'],
    more: [
      '## The full set',
      { table: [['', 'levantarse'], ['yo', 'me levanto'], ['tú', 'te levantas'], ['él, ella, usted', 'se levanta'], ['nosotros', 'nos levantamos'], ['ellos, ustedes', 'se levantan']], head: true },
      'In the dictionary the small word is stuck to the end: **levantarse**, **llamarse**. That tells you the verb is reflexive.',
      '## Where it goes',
      'Before a conjugated verb: **me levanto**. With a dictionary form or an -ando form, it can also attach to the end: **voy a levantarme** or **me voy a levantar**, both fine.',
      '## It can change the meaning',
      { table: [['Plain', 'Reflexive'], ['llamar: to call', 'llamarse: to be called'], ['dormir: to sleep', 'dormirse: to fall asleep'], ['ir: to go', 'irse: to leave'], ['levantar: to lift', 'levantarse: to get up']], head: true },
      '## Body parts take "the"',
      'With reflexive verbs, Spanish uses the article for body parts and clothes, not "my": **me lavo las manos**, "I wash my hands", **me pongo la chaqueta**, "I put on my jacket". The me already says whose.',
    ],
    rules: [
      { id: 'rf-r-me', q: 'With **yo**, a reflexive verb takes…', answer: '**me**', choices: ['**me**', '**se**', '**te**'], why: 'me llamo, me levanto.' },
      { id: 'rf-r-se', q: 'With **él**, **ella** or **usted**, a reflexive verb takes…', answer: '**se**', choices: ['**se**', '**me**', '**te**'], why: 'Mi padre se llama Carlos.' },
      { id: 'rf-r-place', q: 'With a conjugated verb, the small word (me, te, se) goes…', answer: 'before the verb', choices: ['before the verb', 'after the verb'], why: 'Me levanto a las siete. It attaches to the end only of a dictionary form, an -ando form or a command.' },
    ],
  },

  quiero: {
    more: [
      '## Two verbs in a row',
      'When two verbs come together, only the **first** is conjugated. The second stays in the dictionary form. This works with many verbs, not just querer:',
      { table: [['', 'Means'], ['quiero ir', 'I want to go'], ['puedo ir', 'I can go'], ['necesito comprar', 'I need to buy'], ['me gusta nadar', 'I like swimming']], head: true },
      '## querer changes its stem',
      'querer is an e → ie verb: the e becomes ie in every form except nosotros.',
      { table: [['', 'querer'], ['yo', 'quiero'], ['tú', 'quieres'], ['él, ella, usted', 'quiere'], ['nosotros', 'queremos'], ['ellos, ustedes', 'quieren']], head: true },
      '## With a thing',
      'querer also takes a noun: **quiero un café**. When ordering, though, quiero can sound blunt. **Quisiera…** or **Me gustaría…** ("I would like…") are softer, and **¿Me da…?** ("Can you give me…?") is very common in shops.',
      { tip: 'With a person, querer means "to love": te quiero, "I love you". It\'s the usual way to say it to family and friends.' },
    ],
    rules: [
      { id: 'qi-r-inf', q: 'After **quiero**, the next verb is…', answer: 'in the dictionary form: **quiero ir**', choices: ['in the dictionary form: **quiero ir**', 'conjugated too: **quiero voy**'], why: 'Only the first verb changes: quiero ir, quieres comer.' },
      { id: 'qi-r-quieres', q: '"You want" (tú) is…', answer: '**quieres**', choices: ['**quieres**', '**quiero**', '**quiere**'], why: 'quiero (I), quieres (you), quiere (he, she, usted).' },
      { id: 'qi-r-queremos', q: '"We want" is…', answer: '**queremos**', choices: ['**queremos**', '**quieremos**', '**queramos**'], why: 'querer only changes to quier- when the stem is stressed, so nosotros keeps quer-.' },
    ],
  },

  time: {
    more: [
      '## es la una, son las dos',
      'The hour is treated as a noun ("the hour(s)"), so the verb matches it: **es la una** (one, singular) but **son las dos**, **son las diez** (plural). **¿Qué hora es?** always uses es.',
      '## Minutes',
      { table: [['Spanish', 'English'], ['las tres y cinco', '3:05'], ['las tres y cuarto', '3:15'], ['las tres y media', '3:30'], ['las tres menos cuarto', '2:45'], ['un cuarto para las tres', '2:45 (common in Latin America)']], head: true },
      'Many people simply read the numbers: **las tres y cuarenta y cinco**.',
      '## at, in the morning',
      '**a las…** is "at…": **¿A qué hora empieza?** "What time does it start?" → **A las ocho.**',
      'With a clock time, use **de**: **las siete de la mañana**. Without one, use **por**: **estudio por la mañana**, "I study in the morning".',
      { tip: 'Schedules, tickets and timetables often use the 24-hour clock: a las 19:00 (diecinueve horas) is 7 pm.' },
    ],
    rules: [
      { id: 'ti-r-una', q: '1:00 is…', answer: '**Es la una**', choices: ['**Es la una**', '**Son las una**', '**Son la una**'], why: 'One o\'clock is singular: es la una. Every other hour is son las.' },
      { id: 'ti-r-a', q: '"At eight" is…', answer: '**a las ocho**', choices: ['**a las ocho**', '**en las ocho**', '**son las ocho**'], why: 'La clase empieza a las ocho.' },
      { id: 'ti-r-de', q: 'With a clock time, "in the morning" is…', answer: '**de la mañana**', choices: ['**de la mañana**', '**por la mañana**'], why: 'Las siete de la mañana. Without a clock time it is por la mañana.' },
      { id: 'ti-r-media', q: '**y media** means…', answer: 'half past', choices: ['half past', 'quarter past', 'quarter to'], why: 'Las ocho y media is 8:30. y cuarto is quarter past.' },
    ],
  },

  gustar: {
    grammar: ['le', 'les'],
    more: [
      '## How it is built',
      'With gustar, the thing that pleases is the subject, so the verb agrees with **it**, not with the person. The person is shown by **me / te / le / nos / les**.',
      { table: [['', 'one thing', 'more than one'], ['I like', 'me gusta', 'me gustan'], ['you like', 'te gusta', 'te gustan'], ['he, she likes', 'le gusta', 'le gustan'], ['we like', 'nos gusta', 'nos gustan'], ['they like', 'les gusta', 'les gustan']], head: true },
      '## Naming the person',
      'With a name or a noun, add **a** at the front and keep le / les: **A mi madre le gusta nadar**, **A mis padres les gusta viajar**. The same works for emphasis: **A mí me gusta**, "I like it (as for me)".',
      '## Verbs are always singular',
      'With one or more activities, use **gusta**: **me gusta nadar y correr**. Only plural nouns take gustan: **me gustan los perros**.',
      '## Not liking',
      '**no** goes before the little word: **no me gusta el café**.',
      '## Other verbs that work the same way',
      '**encantar** (to love something): **me encanta la música**. **interesar**: **me interesa la historia**. **doler** (to hurt): **me duele la cabeza**, "my head hurts".',
      { tip: 'Careful with me gustas: it means "I like you", and it is usually romantic. For things you just like, it is always gusta or gustan.' },
    ],
    rules: [
      { id: 'gu-r-plural', q: 'When the thing you like is plural (los perros), use…', answer: '**gustan**', choices: ['**gustan**', '**gusta**', '**gustas**'], why: 'Me gustan los perros. The verb agrees with what you like.' },
      { id: 'gu-r-le', q: 'To say "she likes", use…', answer: '**le gusta**', choices: ['**le gusta**', '**se gusta**', '**la gusta**'], why: 'me (I), te (you), le (he, she, usted).' },
      { id: 'gu-r-a', q: '"My mother likes swimming" is…', answer: '**A mi madre le gusta nadar**', choices: ['**A mi madre le gusta nadar**', '**Mi madre gusta nadar**', '**A mi madre gusta nadar**'], why: 'With a name, add a at the front and keep le.' },
      { id: 'gu-r-verbs', q: '"I like swimming and running" is…', answer: '**Me gusta nadar y correr**', choices: ['**Me gusta nadar y correr**', '**Me gustan nadar y correr**'], why: 'Activities always take gusta, even when there are two.' },
    ],
  },

  'estar-ando': {
    more: [
      '## Making the -ando / -iendo form',
      { table: [['Verb', 'Rule', 'Form'], ['hablar', '-ar → -ando', 'hablando'], ['comer', '-er → -iendo', 'comiendo'], ['escribir', '-ir → -iendo', 'escribiendo'], ['leer', 'vowel + -iendo → -yendo', 'leyendo'], ['dormir', 'o → u in -ir verbs', 'durmiendo'], ['pedir', 'e → i in -ir verbs', 'pidiendo']], head: true },
      'Only **estar** changes for the person: **estoy cocinando**, **estamos cocinando**. The -ando form never changes.',
      '## When not to use it',
      'English uses "-ing" for plans: "I\'m leaving tomorrow". Spanish doesn\'t. Use the present or **ir a**: **salgo mañana**, **voy a salir mañana**. And for ongoing situations, the plain present is usual: **vivo en Lima**, "I\'m living in Lima".',
      '## Pronouns',
      'Object words can go before estar or attach to the end: **lo estoy leyendo** or **estoy leyéndolo** (with an added accent to keep the stress).',
      { tip: 'seguir + -ando means "to keep doing": sigue lloviendo, "it\'s still raining".' },
    ],
    rules: [
      { id: 'ea-r-ar', q: 'For -ar verbs, the "-ing" form ends in…', answer: '**-ando**', choices: ['**-ando**', '**-iendo**', '**-ado**'], why: 'cocinar → cocinando. -ado is the "have done" ending.' },
      { id: 'ea-r-er', q: 'For -er and -ir verbs, the "-ing" form ends in…', answer: '**-iendo**', choices: ['**-iendo**', '**-ando**', '**-ido**'], why: 'comer → comiendo, escribir → escribiendo.' },
      { id: 'ea-r-leer', q: '"Reading" (from **leer**) is…', answer: '**leyendo**', choices: ['**leyendo**', '**leiendo**', '**leando**'], why: 'Between two vowels, the i becomes y: leyendo.' },
      { id: 'ea-r-plans', q: '"I\'m leaving tomorrow" (a plan) is…', answer: '**Salgo mañana**', choices: ['**Salgo mañana**', '**Estoy saliendo mañana**'], why: 'estar + -ando is only for what is happening right now. For plans, use the present or voy a.' },
    ],
  },

  preterite: {
    more: [
      '## The regular endings',
      { table: [['', '-ar (comprar)', '-er / -ir (comer)'], ['yo', 'compré', 'comí'], ['tú', 'compraste', 'comiste'], ['él, ella, usted', 'compró', 'comió'], ['nosotros', 'compramos', 'comimos'], ['ellos, ustedes', 'compraron', 'comieron']], head: true },
      '## The accent changes the meaning',
      'Only an accent separates some present and past forms: **compro** "I buy" versus **compró** "she bought", **hablo** "I speak" versus **habló** "he spoke". Listen for the stress at the end.',
      '## Common irregulars',
      { table: [['Verb', 'yo', 'él, ella'], ['ir / ser', 'fui', 'fue'], ['hacer', 'hice', 'hizo'], ['tener', 'tuve', 'tuvo'], ['estar', 'estuve', 'estuvo'], ['ver', 'vi', 'vio']], head: true },
      'Irregular preterites have no written accent: **fui**, **hice**, **vi**.',
      '## When to use it',
      'For events that happened and finished: **ayer**, **anoche**, **el sábado**, **en 2020**. For background and habits in the past there is another past tense, the imperfect, which comes later.',
      { tip: 'For -ar and -ir verbs, the nosotros form is the same as the present: compramos is "we buy" or "we bought". Time words make it clear.' },
    ],
    rules: [
      { id: 'pret-r-yo', q: '"I bought" (from **comprar**) is…', answer: '**compré**', choices: ['**compré**', '**compró**', '**compro**'], why: '-ar verbs: -é for yo, -ó for él and ella.' },
      { id: 'pret-r-el', q: '"She ate" (from **comer**) is…', answer: '**comió**', choices: ['**comió**', '**comí**', '**come**'], why: '-er and -ir verbs: -í for yo, -ió for él and ella.' },
      { id: 'pret-r-fui', q: '**fui** can mean…', answer: '"I went" or "I was"', choices: ['"I went" or "I was"', 'only "I went"', '"I go"'], why: 'ir and ser share the preterite: fui, fue, fuimos.' },
      { id: 'pret-r-accent', q: '**compro** (no accent) means…', answer: 'I buy', choices: ['I buy', 'he bought', 'I bought'], why: 'compro is the present. Compró is "he bought", compré "I bought".' },
    ],
  },

  comparisons: {
    grammar: ['que-c'],
    more: [
      '## More, less, as…as',
      { table: [['', 'Means'], ['más alto que', 'taller than'], ['menos alto que', 'less tall than'], ['tan alto como', 'as tall as'], ['más dinero que', 'more money than'], ['tanto dinero como', 'as much money as']], head: true },
      '**tanto** matches the noun: **tanta gente como**, **tantos libros como**.',
      '## Irregular forms',
      '**mejor** (better), **peor** (worse), **mayor** (older), **menor** (younger). Don\'t add más to them: it is just **mejor que**, never más mejor.',
      '## The most',
      'Use **el / la / los / las** + (noun) + **más** + adjective, and **de** for the group: **la estación más bonita del año**, "the prettiest season of the year". English says "in" or "of"; Spanish always uses de.',
      '## Numbers take de',
      'Before a number, "more than" is **más de**: **más de diez personas**.',
      { tip: '-ísimo adds "very, extremely": bonita → bonitísima, rico → riquísimo.' },
    ],
    rules: [
      { id: 'cm-r-que', q: '"Than" in a comparison is…', answer: '**que**', choices: ['**que**', '**de**', '**como**'], why: 'Más fresco que el verano. (Before a number it is de: más de diez.)' },
      { id: 'cm-r-mejor', q: 'The usual word for "better" is…', answer: '**mejor**', choices: ['**mejor**', '**más mejor**', '**más bien**'], why: 'mejor already means "better", so it never takes más.' },
      { id: 'cm-r-tan', q: '"As tall as" is…', answer: '**tan alto como**', choices: ['**tan alto como**', '**más alto que**', '**tan alto que**'], why: 'Equal comparisons use tan … como.' },
      { id: 'cm-r-del', q: '"The prettiest season of the year" is **la estación más bonita**…', answer: '**del año**', choices: ['**del año**', '**en el año**', '**que el año**'], why: 'The group in a "the most" sentence takes de.' },
    ],
  },

  'preterite-trip': {
    more: [
      '## The whole -ar set',
      { table: [['', 'viajar'], ['yo', 'viajé'], ['tú', 'viajaste'], ['él, ella, usted', 'viajó'], ['nosotros', 'viajamos'], ['ellos, ustedes', 'viajaron']], head: true },
      '## Spelling changes in the yo form',
      'To keep the sound, a few verbs change their spelling before -é:',
      { table: [['Verb', 'yo', 'Why'], ['buscar', 'busqué', 'c → qu keeps the k sound'], ['llegar', 'llegué', 'g → gu keeps the hard g'], ['pagar', 'pagué', 'g → gu'], ['empezar', 'empecé', 'z → c before e']], head: true },
      'The other forms are regular: **buscó**, **llegamos**.',
      '## Telling a story',
      'Story words help order events: **primero** (first), **luego** and **después** (then), **al final** (in the end). Time words like **ayer**, **anoche**, **la semana pasada** and **hace dos años** ("two years ago") all signal the preterite.',
      { tip: 'viajamos is both "we travel" and "we travelled". In a story about last year, it is clearly the past.' },
    ],
    rules: [
      { id: 'pt2-r-e', q: '"I travelled" is…', answer: '**viajé**', choices: ['**viajé**', '**viajo**', '**viajó**'], why: 'viajo is "I travel", viajó "he travelled". The yo past ends in -é.' },
      { id: 'pt2-r-amos', q: '**viajamos** can mean…', answer: '"we travel" or "we travelled"', choices: ['"we travel" or "we travelled"', 'only "we travel"', '"they travelled"'], why: 'For -ar verbs, nosotros is the same in the present and the preterite.' },
      { id: 'pt2-r-llegue', q: '"I arrived" (from **llegar**) is spelt…', answer: '**llegué**', choices: ['**llegué**', '**llegé**', '**llegó**'], why: 'g → gu before é, to keep the hard g. llegó is "she arrived".' },
    ],
  },

  'ir-a': {
    more: [
      '## The pattern',
      'A form of **ir** + **a** + a verb in the dictionary form. Only ir changes:',
      { table: [['', 'ir a + verb'], ['yo', 'voy a comer'], ['tú', 'vas a comer'], ['él, ella, usted', 'va a comer'], ['nosotros', 'vamos a comer'], ['ellos, ustedes', 'van a comer']], head: true },
      '## a + el = al',
      'Going **to a place** also uses a. Before el it joins up: **voy al cine**, **vamos al parque**. That is different from **voy a ir al cine**, "I\'m going to go to the movies".',
      '## Plans versus the future tense',
      'In conversation, ir a is the normal way to talk about plans and things about to happen: **va a llover**, "it\'s going to rain". The future tense (trabajaré) sounds more formal or more distant.',
      '## In the past',
      'With the imperfect of ir, it becomes "was going to": **iba a llamarte**, "I was going to call you".',
    ],
    rules: [
      { id: 'ira-r-make', q: '"I\'m going to study" is…', answer: '**Voy a estudiar**', choices: ['**Voy a estudiar**', '**Voy estudiar**', '**Voy a estudio**'], why: 'ir + a + the dictionary form.' },
      { id: 'ira-r-vamos', q: '**Vamos a comer** can mean…', answer: '"we\'re going to eat" or "let\'s eat"', choices: ['"we\'re going to eat" or "let\'s eat"', '"we ate"', '"we eat every day"'], why: 'Vamos a + verb is a plan or a suggestion.' },
      { id: 'ira-r-al', q: '"I\'m going to the cinema" is…', answer: '**Voy al cine**', choices: ['**Voy al cine**', '**Voy a el cine**', '**Voy a cine**'], why: 'a + el always joins into al.' },
    ],
  },

  commands: {
    more: [
      '## Regular tú commands',
      'For a friend, the command is the same as the él / ella present: **habla**, **come**, **escribe**. Tone and context make it a command.',
      '## The eight short ones',
      { table: [['Verb', 'Command'], ['decir', 'di'], ['hacer', 'haz'], ['ir', 've'], ['poner', 'pon'], ['salir', 'sal'], ['ser', 'sé'], ['tener', 'ten'], ['venir', 'ven']], head: true },
      '## Pronouns go on the end',
      'With a positive command, words like lo, la, me and te attach to the end, and an accent is often added to keep the stress: **ponlo** (put it), **dímelo** (tell me), **siéntate** (sit down).',
      '## "Don\'t…"',
      'Negative commands use a different form, which you\'ll meet later: **no hables**, **no comas**. The pronouns then go before: **no lo pongas**.',
      '## Polite commands',
      'With **usted**, the endings swap: -ar verbs take -e and -er / -ir verbs take -a: **hable**, **coma**, **escriba**. In shops and with strangers, a question often sounds friendlier: **¿Me pasa la sal?**',
    ],
    rules: [
      { id: 'cmd-r-form', q: 'A command to a friend (tú), for a regular verb, uses the same form as…', answer: '**él / ella** in the present: **corta**', choices: ['**él / ella** in the present: **corta**', '**yo**: **corto**', 'the dictionary form: **cortar**'], why: 'corta, agrega, espera: the same as "she cuts", "she adds", "she waits".' },
      { id: 'cmd-r-poner', q: '"Put!" (from **poner**), to a friend, is…', answer: '**pon**', choices: ['**pon**', '**pone**', '**pona**'], why: 'poner is one of the short commands: pon.' },
      { id: 'cmd-r-hacer', q: '"Do it! / Make it!" (from **hacer**), to a friend, is…', answer: '**haz**', choices: ['**haz**', '**hace**', '**hago**'], why: 'hacer is one of the short commands: haz.' },
      { id: 'cmd-r-attach', q: 'In a positive command, a word like **lo** goes…', answer: 'on the end: **ponlo**', choices: ['on the end: **ponlo**', 'before it: **lo pon**'], why: 'Pronouns attach to positive commands. They go before negative ones: no lo pongas.' },
    ],
  },

  imperfect: {
    more: [
      '## The endings',
      { table: [['', '-ar (jugar)', '-er / -ir (vivir)'], ['yo', 'jugaba', 'vivía'], ['tú', 'jugabas', 'vivías'], ['él, ella, usted', 'jugaba', 'vivía'], ['nosotros', 'jugábamos', 'vivíamos'], ['ellos, ustedes', 'jugaban', 'vivían']], head: true },
      'Only three verbs are irregular: **ser** (era), **ir** (iba) and **ver** (veía). There are no stem changes: **jugaba**, not juegaba.',
      '## Imperfect or preterite?',
      { table: [['Imperfect: the background', 'Preterite: the events'], ['habits: íbamos al río', 'one time: fuimos al río'], ['descriptions: era alto', 'a change: se casó'], ['age, time: tenía diez años, eran las tres', 'a fixed period: viví allí dos años']], head: true },
      'In a story they often appear together. The imperfect sets the scene, and the preterite moves the story on: **Leía cuando sonó el teléfono**, "I was reading when the phone rang".',
      '## Same form for yo and él',
      'jugaba can be "I played" or "he played". Add yo or él when it isn\'t clear.',
      { tip: 'English "used to" and "would" (for habits: "every summer we would…") are both the imperfect in Spanish.' },
    ],
    rules: [
      { id: 'imp-r-use', q: 'The imperfect is for…', answer: 'habits and descriptions in the past', choices: ['habits and descriptions in the past', 'one finished event', 'plans for the future'], why: 'Vivía en un pueblo. Los domingos íbamos al río.' },
      { id: 'imp-r-ar', q: '"I used to play" (from **jugar**) is…', answer: '**jugaba**', choices: ['**jugaba**', '**jugué**', '**juego**'], why: '-ar verbs: -aba. Jugué is one finished time, juego the present.' },
      { id: 'imp-r-ir', q: '"I used to live" (from **vivir**) is…', answer: '**vivía**', choices: ['**vivía**', '**vivaba**', '**viví**'], why: '-er and -ir verbs: -ía.' },
      { id: 'imp-r-scene', q: 'In **Leía cuando sonó el teléfono**, the background action is…', answer: '**leía** (I was reading)', choices: ['**leía** (I was reading)', '**sonó** (it rang)'], why: 'The imperfect sets the scene. The preterite is the event that interrupts it.' },
    ],
  },

  deberias: {
    more: [
      '## deberías is soft',
      '**deberías** is the "would" form (conditional) of deber, so it sounds like "you ought to". The present, **debes**, is firmer: "you must", "you should".',
      { table: [['', 'Strength'], ['deberías dormir', 'you should sleep (friendly advice)'], ['debes dormir', 'you must sleep (firm)'], ['tienes que dormir', 'you have to sleep (an obligation)']], head: true },
      '## For other people',
      '**debería** is "I should" or "he / she should": **debería estudiar más**, "I should study more". **deberíamos** is "we should".',
      '## Other ways to give advice',
      '**Es mejor** + verb, "it\'s better to…". **¿Por qué no…?** + present, "why don\'t you…?", sounds like an invitation: **¿Por qué no vienes?**. **Te recomiendo** + verb, "I recommend…".',
      { tip: 'No goes before deberías, not before the second verb: no deberías tomar café.' },
    ],
    rules: [
      { id: 'deb-r-inf', q: 'After **deberías**, the next verb is…', answer: 'in the dictionary form: **deberías dormir**', choices: ['in the dictionary form: **deberías dormir**', 'conjugated: **deberías duermes**'], why: 'Like quiero ir: only the first verb changes.' },
      { id: 'deb-r-no', q: '"You shouldn\'t drink coffee" is…', answer: '**No deberías tomar café**', choices: ['**No deberías tomar café**', '**Deberías tomar no café**'], why: 'no goes before deberías.' },
      { id: 'deb-r-soft', q: 'Which is the softer, friendlier advice?', answer: '**deberías**', choices: ['**deberías**', '**debes**'], why: 'deberías ("you ought to") is gentler than debes ("you must").' },
    ],
  },

  future: {
    more: [
      '## On top of the whole verb',
      'The future adds its endings to the **whole** dictionary form, and the endings are the same for all three groups.',
      { table: [['', 'trabajar', 'comer', 'vivir'], ['yo', 'trabajaré', 'comeré', 'viviré'], ['tú', 'trabajarás', 'comerás', 'vivirás'], ['él, ella, usted', 'trabajará', 'comerá', 'vivirá'], ['nosotros', 'trabajaremos', 'comeremos', 'viviremos'], ['ellos, ustedes', 'trabajarán', 'comerán', 'vivirán']], head: true },
      'Watch the difference: **trabajé** (I worked) adds -é to the stem, **trabajaré** (I will work) adds it to the whole verb.',
      '## Irregular stems',
      'A few common verbs shorten their stem, but keep the same endings:',
      { table: [['Verb', 'Stem', 'yo'], ['tener', 'tendr-', 'tendré'], ['poder', 'podr-', 'podré'], ['salir', 'saldr-', 'saldré'], ['venir', 'vendr-', 'vendré'], ['hacer', 'har-', 'haré'], ['decir', 'dir-', 'diré']], head: true },
      '## Guessing about now',
      'The future can also make a guess about the present: **¿Dónde estará Ana?**, "Where can Ana be?", **Serán las tres**, "It must be about three".',
      { tip: 'For everyday plans, voy a + verb is more common. The future sounds like a promise, a prediction or something further away.' },
    ],
    rules: [
      { id: 'fut-r-base', q: 'The future endings go on…', answer: 'the whole dictionary form: **trabajar + é**', choices: ['the whole dictionary form: **trabajar + é**', 'the stem: **trabaj + é**'], why: 'trabajaré is "I will work". trabajé is "I worked".' },
      { id: 'fut-r-same', q: 'The future endings for -ar, -er and -ir verbs are…', answer: 'the same', choices: ['the same', 'different for each group'], why: 'trabajaré, comeré, viviré: always -é, -ás, -á, -emos, -án.' },
      { id: 'fut-r-tener', q: '"I will have" (from **tener**) is…', answer: '**tendré**', choices: ['**tendré**', '**teneré**', '**tenré**'], why: 'tener has the short stem tendr-, with the usual endings.' },
    ],
  },

  'saber-poder': {
    more: [
      '## Know-how versus able-to',
      { table: [['', 'Means'], ['No sé nadar.', 'I can\'t swim. (I never learned)'], ['No puedo nadar hoy.', 'I can\'t swim today. (I\'m hurt, the pool is closed)'], ['¿Puedo pasar?', 'May I come in? (permission)'], ['¿Puedes ayudarme?', 'Can you help me? (a request)']], head: true },
      '## saber and conocer',
      'On its own, **saber** is "to know" a fact or information: **sé la respuesta**, **no sé dónde está**. For knowing a **person or place** ("being familiar with"), Spanish uses **conocer**: **conozco a Ana**, **conozco Lima**.',
      '## The forms',
      'saber is irregular only in yo: **sé, sabes, sabe, sabemos, saben**. poder is an o → ue verb: **puedo, puedes, puede, podemos, pueden**.',
      { tip: 'Sé (I know, or "be!" as a command) has an accent. Se without one is the small word in se llama. The accent doesn\'t change the sound.' },
    ],
    rules: [
      { id: 'sp-r-skill', q: 'For a skill you have learned (swimming, driving), "can" is…', answer: '**saber**', choices: ['**saber**', '**poder**'], why: 'Sé nadar, "I can swim (I know how)".' },
      { id: 'sp-r-able', q: 'For "can" meaning allowed, or able right now ("Can I come in?"), use…', answer: '**poder**', choices: ['**poder**', '**saber**'], why: '¿Puedo pasar? Yo te puedo enseñar.' },
      { id: 'sp-r-se', q: '**sé**, with an accent, means…', answer: '"I know"', choices: ['"I know"', 'the small word in **se llama**'], why: 'sé is from saber. se without an accent is the reflexive word.' },
      { id: 'sp-r-conocer', q: '"I know Ana" (a person) is…', answer: '**Conozco a Ana**', choices: ['**Conozco a Ana**', '**Sé a Ana**'], why: 'People and places take conocer. saber is for facts and skills.' },
    ],
  },

  'si-present': {
    more: [
      '## Real possibilities',
      'For something that may really happen, the **si** part is in the **present**, and the result can be the future, the present, ir a, or a command:',
      { table: [['', 'Means'], ['Si llueve, iremos al museo.', 'If it rains, we\'ll go to the museum.'], ['Si llueve, vamos al museo.', 'If it rains, we go to the museum.'], ['Si tienes tiempo, llámame.', 'If you have time, call me.']], head: true },
      'Never put the future after si in this kind of sentence: **si lloverá** is a mistake, just like "if it will rain" in English.',
      '## Either order',
      'The si part can come first or second: **iremos a la playa si hace sol**. With si first, put a comma after it.',
      '## Imagining',
      'For things that are unlikely or imaginary ("If I were rich…"), Spanish uses other forms, which come later.',
      { tip: 'Si quieres… ("if you like…") is a friendly way to offer something: Si quieres, te ayudo.' },
    ],
    rules: [
      { id: 'si-r-present', q: 'After **si** (if), for something that may really happen, the verb is…', answer: 'in the present: **si llueve**', choices: ['in the present: **si llueve**', 'in the future: **si lloverá**'], why: 'Even about tomorrow: si mañana hace sol, iremos a la playa.' },
      { id: 'si-r-accent', q: '**si** without an accent means…', answer: 'if', choices: ['if', 'yes'], why: 'sí (with an accent) is "yes".' },
      { id: 'si-r-result', q: 'In **Si llueve, iremos al museo**, iremos means…', answer: 'we will go', choices: ['we will go', 'we went', 'we used to go'], why: 'The result is often in the future: iremos, compraré.' },
    ],
  },

  'present-perfect': {
    more: [
      '## haber + participle',
      'Only **haber** changes for the person. The participle stays the same, whoever did it, male or female: **ella ha comido**, **ellos han comido**.',
      '## Irregular participles',
      { table: [['Verb', 'Participle'], ['hacer', 'hecho'], ['decir', 'dicho'], ['ver', 'visto'], ['escribir', 'escrito'], ['poner', 'puesto'], ['volver', 'vuelto'], ['abrir', 'abierto']], head: true },
      '## Nothing goes in between',
      'haber and the participle stay together. Object words go before haber: **lo he comido**, never he lo comido.',
      '## Words that go with it',
      '**ya** (already), **todavía no** (not yet), **alguna vez** (ever), **nunca** (never): **¿Alguna vez has probado el mole?**, "Have you ever tried mole?".',
      '## Latin America',
      'Much of Latin America prefers the simple past where English says "have done": **¿Ya comiste?** is as natural as ¿Ya has comido?. The present perfect is still common for experiences (**nunca he estado en Cuba**).',
    ],
    rules: [
      { id: 'pp-r-ar', q: 'The participle of an -ar verb (comprar) ends in…', answer: '**-ado**', choices: ['**-ado**', '**-ido**', '**-ando**'], why: 'comprar → comprado. -ando is the "-ing" form.' },
      { id: 'pp-r-er', q: 'The participle of -er and -ir verbs ends in…', answer: '**-ido**', choices: ['**-ido**', '**-ado**', '**-iendo**'], why: 'comer → comido, subir → subido.' },
      { id: 'pp-r-hecho', q: '"We have done" (from **hacer**) is…', answer: '**hemos hecho**', choices: ['**hemos hecho**', '**hemos hacido**', '**hemos hacer**'], why: 'hacer has an irregular participle: hecho.' },
      { id: 'pp-r-lo', q: '"I\'ve eaten it" is…', answer: '**Lo he comido**', choices: ['**Lo he comido**', '**He lo comido**', '**He comido lo**'], why: 'Nothing goes between haber and the participle, so lo goes in front.' },
    ],
  },

  conditional: {
    more: [
      '## The endings',
      'Like the future, the conditional adds endings to the **whole** dictionary form, the same for all verbs.',
      { table: [['', 'preferir'], ['yo', 'preferiría'], ['tú', 'preferirías'], ['él, ella, usted', 'preferiría'], ['nosotros', 'preferiríamos'], ['ellos, ustedes', 'preferirían']], head: true },
      'Watch the difference: **prefería** (stem + -ía) is the imperfect, "I used to prefer". **preferiría** (whole verb + -ía) is "I would prefer".',
      '## Same short stems as the future',
      '**poder → podría**, **tener → tendría**, **hacer → haría**, **decir → diría**, **salir → saldría**, **venir → vendría**.',
      '## Three everyday uses',
      { table: [['Use', 'Example'], ['polite requests', '¿Podría ayudarme? Could you help me?'], ['wishes', 'Me gustaría un café. I\'d like a coffee.'], ['imagining', 'Yo iría en tren. I would go by train.']], head: true },
      '**¿Podría…?** is for usted. With a friend, **¿Podrías…?**.',
      { tip: 'Quisiera ("I would like") is another very polite way to ask for something: Quisiera una mesa para dos.' },
    ],
    rules: [
      { id: 'cond-r-polite', q: 'The most polite way to ask for a taxi is…', answer: '**¿Podría llamar un taxi?**', choices: ['**¿Podría llamar un taxi?**', '**Llame un taxi.**', '**¡Llama un taxi!**'], why: 'The conditional softens a request: "Could you…?".' },
      { id: 'cond-r-like', q: '"I would like to visit the ruins" is…', answer: '**Me gustaría visitar las ruinas**', choices: ['**Me gustaría visitar las ruinas**', '**Me gustaré visitar las ruinas**', '**Me gusto visitar las ruinas**'], why: 'gustar in the conditional: gustaría.' },
      { id: 'cond-r-ending', q: 'Most verbs form the conditional by adding **-ía** to…', answer: 'the whole dictionary form: **preferiría**', choices: ['the whole dictionary form: **preferiría**', 'the stem: **prefería**'], why: 'prefería is the imperfect ("I used to prefer").' },
    ],
  },

  'antes-despues': {
    more: [
      '## Always the dictionary form',
      'After **antes de** and **después de** (and other words like **para**, **sin** and **al**), a verb stays in the dictionary form. English uses -ing here, which makes this a common mistake: "before leaving" is **antes de salir**, never antes de saliendo.',
      '## With nouns',
      '**antes del viaje** (de + el = del), **después de la cena**.',
      '## Alone',
      'Without anything after them, **antes** is "before, earlier" and **después** is "afterwards, then": **Después, fuimos al hotel.**',
      '## al + verb',
      '**al** + dictionary form means "on doing", "when (doing)": **al llegar, llamé a mi madre**, "when I arrived, I called my mother".',
      { tip: 'With a different person doing each action ("before you leave"), Spanish uses antes de que plus another verb form that comes later.' },
    ],
    rules: [
      { id: 'ad-r-inf', q: 'After **antes de** and **después de**, a verb is…', answer: 'in the dictionary form: **antes de salir**', choices: ['in the dictionary form: **antes de salir**', 'the -ing form: **antes de saliendo**', 'conjugated: **antes de salimos**'], why: 'English uses -ing, Spanish the dictionary form.' },
      { id: 'ad-r-del', q: '"Before the trip" is…', answer: '**antes del viaje**', choices: ['**antes del viaje**', '**antes de el viaje**', '**antes el viaje**'], why: 'de + el always joins into del.' },
      { id: 'ad-r-al', q: '**al llegar** means…', answer: 'when I arrived, on arriving', choices: ['when I arrived, on arriving', 'before arriving', 'without arriving'], why: 'al + the dictionary form is "on doing".' },
    ],
  },
};
