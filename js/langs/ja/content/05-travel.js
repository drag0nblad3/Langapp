// Content pack 05: A trip to Kyoto. Few new words and long, easy stories (mostly
// words you know), made for reading fast and reading again. New grammar: asking
// permission (〜て も いい です か), rules (〜て は いけません), and before / after
// (〜る まえ に, 〜た あと で). Format and rules: see CONTENT.md.
// Never rename or remove ids or reorder story lines: saved progress refers to them.

const vocab = [
  // s47 京都へのりょこう
  { id: 'azukeru', text: 'あずける', en: 'to leave (something) in someone\'s care', pos: 'verb',
    forms: { 'あずけました': 'left (in their care) (polite)' } },
  { id: 'niwa', text: 'にわ', en: 'garden', pos: 'noun' },
  { id: 'kimono', text: 'きもの', en: 'kimono', pos: 'noun' },

  // s48 ホテルで
  { id: 'yoyaku', text: 'よやく', en: 'reservation, booking', pos: 'noun' },
  { id: 'kagi', text: 'かぎ', en: 'key', pos: 'noun' },
  { id: 'oku', text: 'おく', en: 'to put, to leave (something somewhere)', pos: 'verb',
    forms: { 'おいて': 'put, leave (て-form)' } },
  { id: 'puuru', text: 'プール', en: 'swimming pool', pos: 'noun' },
  { id: 'robii', text: 'ロビー', en: 'lobby', pos: 'noun' },
  { id: 'tsukau', text: 'つかう', en: 'to use', pos: 'verb', forms: { 'つかって': 'use (て-form)' } },
  { id: 'mochiron', text: 'もちろん', en: 'of course', pos: 'adverb' },
  { id: 'koe', text: 'こえ', en: 'voice', hint: 'おおきい こえ = a loud voice', pos: 'noun' },

  // s49 おてらで
  { id: 'iriguchi', text: 'いりぐち', en: 'entrance', pos: 'noun' },
  { id: 'nugu', text: 'ぬぐ', en: 'to take off (shoes, clothes)', pos: 'verb', forms: { 'ぬぎます': 'take off (polite)' } },
  { id: 'ike', text: 'いけ', en: 'pond', pos: 'noun' },
  { id: 'suwaru', text: 'すわる', en: 'to sit', pos: 'verb', forms: { 'すわって': 'sit (て-form)' } },
  { id: 'kokoro', text: 'こころ', en: 'heart, mind', pos: 'noun' },
  { id: 'kaeri', text: 'かえり', en: 'the way back, the return', hint: 'かえり に = on the way back', pos: 'noun' },
  { id: 'omamori', text: 'おまもり', en: 'good-luck charm (from a temple or shrine)', pos: 'noun' },

  // s50 あさの京都
  { id: 'kawa', text: 'かわ', en: 'river', pos: 'noun' },
  { id: 'kimochi', text: 'きもち', en: 'feeling', hint: 'きもち が いい = it feels nice', pos: 'noun' },
  { id: 'misoshiru', text: 'みそしる', en: 'miso soup', pos: 'noun' },
  { id: 'basu', text: 'バス', en: 'bus', pos: 'noun' },
  { id: 'kiniro', text: 'きんいろ', en: 'gold (colour)', pos: 'noun' },
  { id: 'omiyage', text: 'おみやげ', en: 'souvenir, gift from a trip', pos: 'noun' },
  { id: 'okashi', text: 'おかし', en: 'sweets, snacks', pos: 'noun' },
  { id: 'hashi', text: 'はし', en: 'chopsticks', pos: 'noun' },
  { id: 'maccha', text: 'まっちゃ', en: 'matcha (powdered green tea)', pos: 'noun' },
  { id: 'nigai', text: 'にがい', en: 'bitter', pos: 'i-adj', forms: { 'にがかった': 'was bitter' } },

  // s51 りょこうのにっき
  { id: 'mikka', text: '三日[みっか]', en: 'three days; the 3rd (of the month)', pos: 'counter' },
  { id: 'odoru', text: 'おどる', en: 'to dance', pos: 'verb',
    forms: { 'おどって': 'dance (て-form)', 'おどりました': 'danced (polite)' } },
  { id: 'mise', text: 'みせ', en: 'shop, store', pos: 'noun' },
  { id: 'zenbu', text: 'ぜんぶ', en: 'all, everything', pos: 'noun' },
];

// Conjugations of words from earlier packs that this pack's stories use.
const moreForms = {
  ookii: { 'おおきかった': 'was big' },
  furui: { 'ふるくて': 'old and… (て-form)' },
  oyogu: { 'およいで': 'swim (て-form)' },
  hanasu: { 'はなして': 'talk (て-form)', 'はなせました': 'could speak (polite)' },
  suzushii: { 'すずしくて': 'cool and… (て-form)' },
  matsu: { 'まちました': 'waited (polite)' },
  kuru: { '来[き]たい': 'want to come' },
  wakaru: { 'わかりませんでした': 'didn\'t understand (polite)' },
  ureshii: { 'うれしかった': 'was happy' },
};

const grammar = [
  { id: 'sama', text: 'さま', roman: 'sama', en: 'Mr./Ms. (very polite)', note: 'A politer さん, used by hotels and shops for their guests: ゆきさま.' },
];

const stories = [
  {
    id: 's47', title: '京都[きょうと] へ の りょこう', en: 'A trip to Kyoto',
    grammar: [['A へ の B', 'B to A: 京都への りょこう = a trip to Kyoto.'], ['ふるくて', 'The て-form of an い-adjective joins two descriptions: old and quiet.']],
    lines: [
      ['きょねん の あき 、 ともだち と 京都[きょうと] へ いきました 。', 'Last autumn, I went to Kyoto with a friend.'],
      ['しんかんせん に のりました 。', 'We took the shinkansen.'],
      ['まど から 富士山[ふじさん] が 見[み]えました 。', 'We could see Mt. Fuji from the window.'],
      ['とても きれい でした 。', 'It was very beautiful.'],
      ['京都[きょうと] 駅[えき] は とても おおきかった です 。', 'Kyoto Station was very big.'],
      ['まず 、 ホテル に にもつ を あずけました 。', 'First, we left our bags at the hotel.'],
      ['それから 、 ゆうめい な おてら へ いきました 。', 'Then we went to a famous temple.'],
      ['おてら は ふるくて 、 しずか でした 。', 'The temple was old and quiet.'],
      ['にわ が とても きれい でした 。', 'The garden was very beautiful.'],
      ['ひる は 、 そば を たべました 。', 'For lunch, we ate soba.'],
      ['おいしかった です 。', 'It was delicious.'],
      ['午後[ごご] は 、 ふるい まち を あるきました 。', 'In the afternoon, we walked around the old town.'],
      ['きもの の 人[ひと] が たくさん いました 。', 'There were lots of people in kimono.'],
      ['わたしたち も しゃしん を たくさん とりました 。', 'We took lots of photos too.'],
      ['よる 、 ホテル の ちかく で ばんごはん を たべました 。', 'In the evening, we had dinner near the hotel.'],
      ['つかれました が 、 たのしい 一日[いちにち] でした 。', 'We were tired, but it was a fun day.'],
      ['あした は 、 おまつり を 見[み] に いきます 。', 'Tomorrow, we are going to see a festival.'],
      ['たのしみ です 。', 'I\'m looking forward to it.'],
    ],
  },
  {
    id: 's48', title: 'ホテル で', en: 'At the hotel',
    grammar: [['〜て も いい です か', 'May I…? て-form + も いい です か.'], ['〜て は いけません', 'You must not… て-form + は いけません.']],
    lines: [
      ['いらっしゃいませ 。', 'Welcome.', 'ホテルの人'],
      ['こんにちは 。 ゆき=name です 。 よやく が あります 。', 'Hello. I\'m Yuki. I have a reservation.', 'ゆき'],
      ['はい 、 ゆき=name さま です ね 。 これ が かぎ です 。', 'Yes, Ms. Yuki. Here is your key.', 'ホテルの人'],
      ['ありがとうございます 。 あのう 、 にもつ を ここ に おいて も いい です か 。', 'Thank you. Um, may I leave my bags here?', 'ゆき'],
      ['はい 、 おいて も いい です よ 。', 'Yes, you may.', 'ホテルの人'],
      ['あさごはん は 何時[なんじ] から です か 。', 'What time does breakfast start?', 'ゆき'],
      ['七時[しちじ] から 十時[じゅうじ] まで です 。', 'From seven to ten.', 'ホテルの人'],
      ['プール で およいで も いい です か 。', 'May I swim in the pool?', 'ゆき'],
      ['はい 。 でも 、 よる 九時[くじ] まで です 。', 'Yes. But only until nine at night.', 'ホテルの人'],
      ['ロビー で パソコン を つかって も いい です か 。', 'May I use a computer in the lobby?', 'ゆき'],
      ['もちろん です 。', 'Of course.', 'ホテルの人'],
      ['でも 、 よる おそく 、 おおきい こえ で はなして は いけません 。', 'But late at night, you must not talk in a loud voice.', 'ホテルの人'],
      ['わかりました 。 ありがとうございます 。', 'I understand. Thank you.', 'ゆき'],
    ],
  },
  {
    id: 's49', title: 'おてら で', en: 'At the temple',
    grammar: [['で は', 'は after で marks a contrast: inside, no, but in the garden, yes.'], ['かえり に', 'On the way back.']],
    lines: [
      ['きょう は 、 ふるい おてら に 来[き]ました 。', 'Today, I came to an old temple.', 'ゆき'],
      ['いりぐち で くつ を ぬぎます 。', 'You take off your shoes at the entrance.', 'ゆき'],
      ['中[なか] で しゃしん を とって も いい です か 。', 'May I take photos inside?', 'ゆき'],
      ['いいえ 、 中[なか] で しゃしん を とって は いけません 。', 'No, you may not take photos inside.', 'おてらの人'],
      ['でも 、 にわ で は とって も いい です よ 。', 'But in the garden, you may.', 'おてらの人'],
      ['にわ は とても しずか でした 。', 'The garden was very quiet.', 'ゆき'],
      ['いけ に さかな が たくさん いました 。', 'There were lots of fish in the pond.', 'ゆき'],
      ['ここ に すわって も いい です か 。', 'May I sit here?', 'ゆき'],
      ['どうぞ 。 ゆっくり して ください 。', 'Please do. Take your time.', 'おてらの人'],
      ['わたし は 五分[ごふん] ぐらい すわって 、 にわ を 見[み]ました 。', 'I sat for about five minutes and looked at the garden.', 'ゆき'],
      ['こころ が しずか に なりました 。', 'My mind became calm.', 'ゆき'],
      ['かえり に 、 おまもり を 買[か]いました 。', 'On the way back, I bought a good-luck charm.', 'ゆき'],
      ['かぞく に あげる つもり です 。', 'I plan to give it to my family.', 'ゆき'],
    ],
  },
  {
    id: 's50', title: 'あさ の 京都[きょうと]', en: 'Kyoto in the morning',
    grammar: [['〜る まえ に', 'Before doing: dictionary form + まえ に.'], ['〜た あと で', 'After doing: た-form + あと で. With a noun: ひるごはん の あと で.']],
    lines: [
      ['きょう は はやく おきました 。', 'Today I got up early.'],
      ['あさごはん を たべる まえ に 、 さんぽ を しました 。', 'Before eating breakfast, I took a walk.'],
      ['あさ の まち は とても しずか でした 。', 'The town was very quiet in the morning.'],
      ['かわ の ちかく を あるきました 。', 'I walked near the river.'],
      ['すずしくて 、 きもち が よかった です 。', 'It was cool, and it felt nice.'],
      ['ホテル に 帰[かえ]って 、 あさごはん を たべました 。', 'I went back to the hotel and ate breakfast.'],
      ['ごはん と みそしる と さかな でした 。', 'It was rice, miso soup and fish.'],
      ['あさごはん を たべた あと で 、 ともだち と でかけました 。', 'After eating breakfast, I went out with my friend.'],
      ['まず 、 バス で きんかくじ=name へ いきました 。', 'First, we went to Kinkakuji by bus.'],
      ['おてら は きんいろ でした 。', 'The temple was gold.'],
      ['いけ も とても きれい でした 。', 'The pond was very beautiful too.'],
      ['しゃしん を とる まえ に 、 すこし まちました 。', 'Before taking photos, we waited a little.'],
      ['人[ひと] が おおかった です 。', 'There were a lot of people.'],
      ['ひるごはん の あと で 、 おみやげ を 買[か]いました 。', 'After lunch, we bought souvenirs.'],
      ['わたし は かぞく に おかし を 買[か]いました 。', 'I bought sweets for my family.'],
      ['ともだち は きれい な はし を 買[か]いました 。', 'My friend bought beautiful chopsticks.'],
      ['ホテル に 帰[かえ]る まえ に 、 カフェ で やすみました 。', 'Before going back to the hotel, we rested at a café.'],
      ['まっちゃ を のみました 。', 'I drank matcha.'],
      ['すこし にがかった です が 、 おいしかった です 。', 'It was a little bitter, but delicious.'],
      ['あした は 東京[とうきょう] に 帰[かえ]ります 。', 'Tomorrow we go back to Tokyo.'],
      ['また 京都[きょうと] に 来[き]たい です 。', 'I want to come to Kyoto again.'],
    ],
  },
  {
    id: 's51', title: 'りょこう の にっき', en: 'My travel diary',
    grammar: [['はなせました', 'The potential form in the past: could speak.'], ['すき に なりました', 'Came to like: すき に なる.']],
    lines: [
      ['京都[きょうと] の りょこう は 三日[みっか] でした 。', 'The trip to Kyoto was three days long.'],
      ['さいしょ の 日[ひ] は 、 おてら と ふるい まち を 見[み]ました 。', 'On the first day, I saw temples and the old town.'],
      ['つぎ の 日[ひ] は 、 はやく おきて 、 さんぽ しました 。', 'The next day, I got up early and took a walk.'],
      ['さいご の 日[ひ] は 、 おまつり に いきました 。', 'On the last day, I went to a festival.'],
      ['おまつり は とても にぎやか でした 。', 'The festival was very lively.'],
      ['みんな が おどって いました 。', 'Everyone was dancing.'],
      ['わたし も すこし おどりました 。', 'I danced a little too.'],
      ['たのしかった です 。', 'It was fun.'],
      ['京都[きょうと] で は 、 日本語[にほんご] を たくさん はなしました 。', 'In Kyoto, I spoke a lot of Japanese.'],
      ['さいしょ は 、 ちょっと こわかった です 。', 'At first, I was a little scared.'],
      ['みんな はやく はなします から 、 よく わかりませんでした 。', 'Everyone talks fast, so I didn\'t understand well.'],
      ['でも 、 ホテル の 人[ひと] は ゆっくり はなして くれました 。', 'But the people at the hotel spoke slowly for me.'],
      ['おてら の 人[ひと] も とても しんせつ でした 。', 'The people at the temple were very kind too.'],
      ['さいご の 日[ひ] に は 、 みせ で ぜんぶ 日本語[にほんご] で はなせました 。', 'On the last day, I could speak only Japanese in the shops.'],
      ['とても うれしかった です 。', 'I was very happy.'],
      ['りょこう の あと で 、 日本語[にほんご] が もっと すき に なりました 。', 'After the trip, I came to like Japanese even more.'],
      ['つぎ は 北海道[ほっかいどう] に いきたい です 。', 'Next, I want to go to Hokkaido.'],
      ['もっと べんきょう して 、 また りょこう します 。', 'I\'ll study more and travel again.'],
    ],
  },
];

const lessons = [
  {
    id: 'te-mo-ii',
    title: 'May I? 〜て も いい です か',
    summary: 'Asking permission, and saying what is not allowed.',
    story: 's48',
    body: [
      'Take the **て-form** of a verb and add **も いい です か** to ask "may I…?". The answer is **はい 、 〜て も いい です よ**.',
      { ex: 'にもつ を ここ に おいて も いい です か 。', en: 'May I leave my bags here?' },
      { ex: 'プール で およいで も いい です か 。', en: 'May I swim in the pool?' },
      'For a rule, "you must not…", use the て-form + **は いけません**.',
      { ex: 'おおきい こえ で はなして は いけません 。', en: 'You must not talk in a loud voice.' },
      { table: [['Verb', 'て-form', 'May I?'], ['おく', 'おいて', 'おいて も いい です か'], ['およぐ', 'およいで', 'およいで も いい です か'], ['つかう', 'つかって', 'つかって も いい です か'], ['とる', 'とって', 'とって も いい です か']], head: true },
      { tip: 'A softer "no" is すみません 、 ちょっと…. People often leave the sentence unfinished to be polite.' },
    ],
    drills: [
      { id: 'tmi-oite', q: 'にもつ を ここ に ___ も いい です か 。', en: 'May I leave my bags here?', answer: 'おいて', choices: ['おいて', 'おく', 'おきます'], note: 'Permission uses the て-form: おいて も いい です か.' },
      { id: 'tmi-mo', q: 'プール で およいで ___ いい です か 。', en: 'May I swim in the pool?', answer: 'も', choices: ['も', 'を', 'が'], note: '〜て も いい = it\'s fine even if I….' },
      { id: 'tmi-tsukatte', q: 'ロビー で パソコン を ___ も いい です か 。', en: 'May I use a computer in the lobby?', answer: 'つかって', choices: ['つかって', 'つかう', 'のって'], note: 'つかう → つかって.' },
      { id: 'tmi-ikemasen', q: '中[なか] で しゃしん を とって は ___ 。', en: 'You may not take photos inside.', answer: 'いけません', choices: ['いけません', 'いい です', 'ください'], note: '〜て は いけません = you must not.' },
      { id: 'tmi-suwatte', q: 'ここ に ___ も いい です か 。', en: 'May I sit here?', answer: 'すわって', choices: ['すわって', 'すわる', 'まって'], note: 'すわる → すわって.' },
    ],
  },
  {
    id: 'mae-ato',
    title: 'Before and after: まえ に, あと で',
    summary: 'Putting two actions in order.',
    story: 's50',
    body: [
      '**Dictionary form + まえ に** means "before doing". The verb before まえ stays in its dictionary form, even when the sentence is in the past.',
      { ex: 'あさごはん を たべる まえ に 、 さんぽ を しました 。', en: 'Before eating breakfast, I took a walk.' },
      '**た-form + あと で** means "after doing".',
      { ex: 'あさごはん を たべた あと で 、 ともだち と でかけました 。', en: 'After eating breakfast, I went out with my friend.' },
      'With a noun, put **の** in between: **ひるごはん の あと で** (after lunch), **しごと の まえ に** (before work).',
      { ex: 'ひるごはん の あと で 、 おみやげ を 買[か]いました 。', en: 'After lunch, we bought souvenirs.' },
      { table: [['', 'before', 'after'], ['verb', 'たべる まえ に', 'たべた あと で'], ['noun', 'しごと の まえ に', 'ひるごはん の あと で']], head: true },
    ],
    drills: [
      { id: 'ma-taberu', q: 'あさごはん を ___ まえ に 、 さんぽ を しました 。', en: 'Before eating breakfast, I took a walk.', answer: 'たべる', choices: ['たべる', 'たべた', 'たべて'], note: 'まえ に takes the dictionary form, even in a past sentence.' },
      { id: 'ma-tabeta', q: 'あさごはん を ___ あと で 、 ともだち と でかけました 。', en: 'After eating breakfast, I went out with my friend.', answer: 'たべた', choices: ['たべた', 'たべる', 'たべます'], note: 'あと で takes the た-form.' },
      { id: 'ma-no', q: 'ひるごはん ___ あと で 、 おみやげ を 買[か]いました 。', en: 'After lunch, we bought souvenirs.', answer: 'の', choices: ['の', 'を', 'で'], note: 'Noun + の + あと で.' },
      { id: 'ma-mae', q: 'しゃしん を とる ___ に 、 すこし まちました 。', en: 'Before taking photos, we waited a little.', answer: 'まえ', choices: ['まえ', 'あと', 'から'], note: 'Before = まえ に.' },
      { id: 'ma-kaeru', q: 'ホテル に ___ まえ に 、 カフェ で やすみました 。', en: 'Before going back to the hotel, we rested at a café.', answer: '帰[かえ]る', choices: ['帰[かえ]る', '帰[かえ]って', '帰[かえ]りました'], note: 'Dictionary form before まえ に.' },
    ],
  },
];

export default { id: '05-travel', title: 'A trip to Kyoto', vocab, moreForms, grammar, stories, lessons };
