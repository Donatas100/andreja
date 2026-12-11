(() => {
  const STARS_KEY = 'andrejai-stars';
  const RECENT_WORDS_KEY = 'andrejai-recent-words';
  const RECENT_MATH_KEY = 'andrejai-recent-math';
  const SYL_ROUNDS = 12;
  const TRAIN_ROUNDS = 10;
  const MATH_ROUNDS = 20;
  const RECENT_WORDS_MAX = 48;
  const RECENT_MATH_MAX = 60;

  /* Kindergarten: mostly 2–3 syllables, uppercase, picture cue.
     word = audio key (lowercase); syllables shown/compared in UPPERCASE. */
  const WORDS = [
    { word: 'mama', syllables: ['MA', 'MA'], emoji: '👩' },
    { word: 'tėtis', syllables: ['TĖ', 'TIS'], emoji: '👨' },
    { word: 'brolis', syllables: ['BRO', 'LIS'], emoji: '👦' },
    { word: 'sesė', syllables: ['SE', 'SĖ'], emoji: '👧' },
    { word: 'senelis', syllables: ['SE', 'NE', 'LIS'], emoji: '👴' },
    { word: 'senelė', syllables: ['SE', 'NE', 'LĖ'], emoji: '👵' },
    { word: 'vaikas', syllables: ['VAI', 'KAS'], emoji: '🧒' },
    { word: 'draugas', syllables: ['DRAU', 'GAS'], emoji: '🤝' },
    { word: 'katė', syllables: ['KA', 'TĖ'], emoji: '🐱' },
    { word: 'pelė', syllables: ['PE', 'LĖ'], emoji: '🐭' },
    { word: 'bitė', syllables: ['BI', 'TĖ'], emoji: '🐝' },
    { word: 'žuvis', syllables: ['ŽU', 'VIS'], emoji: '🐟' },
    { word: 'varlė', syllables: ['VAR', 'LĖ'], emoji: '🐸' },
    { word: 'karvė', syllables: ['KAR', 'VĖ'], emoji: '🐄' },
    { word: 'ožka', syllables: ['OŽ', 'KA'], emoji: '🐐' },
    { word: 'avis', syllables: ['A', 'VIS'], emoji: '🐑' },
    { word: 'višta', syllables: ['VIŠ', 'TA'], emoji: '🐔' },
    { word: 'antis', syllables: ['AN', 'TIS'], emoji: '🦆' },
    { word: 'zuikis', syllables: ['ZUI', 'KIS'], emoji: '🐰' },
    { word: 'meška', syllables: ['MEŠ', 'KA'], emoji: '🐻' },
    { word: 'lapė', syllables: ['LA', 'PĖ'], emoji: '🦊' },
    { word: 'vilkas', syllables: ['VIL', 'KAS'], emoji: '🐺' },
    { word: 'ežys', syllables: ['E', 'ŽYS'], emoji: '🦔' },
    { word: 'voras', syllables: ['VO', 'RAS'], emoji: '🕷️' },
    { word: 'drugelis', syllables: ['DRU', 'GE', 'LIS'], emoji: '🦋' },
    { word: 'arklys', syllables: ['AR', 'KLYS'], emoji: '🐴' },
    { word: 'šuniukas', syllables: ['ŠU', 'NIU', 'KAS'], emoji: '🐶' },
    { word: 'paukštis', syllables: ['PAU', 'KŠTIS'], emoji: '🐦' },
    { word: 'medus', syllables: ['ME', 'DUS'], emoji: '🍯' },
    { word: 'duona', syllables: ['DUO', 'NA'], emoji: '🍞' },
    { word: 'pienas', syllables: ['PIE', 'NAS'], emoji: '🥛' },
    { word: 'obuolys', syllables: ['O', 'BUO', 'LYS'], emoji: '🍎' },
    { word: 'sūris', syllables: ['SŪ', 'RIS'], emoji: '🧀' },
    { word: 'sriuba', syllables: ['SRIU', 'BA'], emoji: '🍲' },
    { word: 'uoga', syllables: ['UO', 'GA'], emoji: '🫐' },
    { word: 'kriaušė', syllables: ['KRIAU', 'ŠĖ'], emoji: '🍐' },
    { word: 'bananas', syllables: ['BA', 'NA', 'NAS'], emoji: '🍌' },
    { word: 'pyragas', syllables: ['PY', 'RA', 'GAS'], emoji: '🍰' },
    { word: 'ledai', syllables: ['LE', 'DAI'], emoji: '🍦' },
    { word: 'morka', syllables: ['MOR', 'KA'], emoji: '🥕' },
    { word: 'bulvė', syllables: ['BUL', 'VĖ'], emoji: '🥔' },
    { word: 'vyšnia', syllables: ['VYŠ', 'NIA'], emoji: '🍒' },
    { word: 'arbata', syllables: ['AR', 'BA', 'TA'], emoji: '🍵' },
    { word: 'sultys', syllables: ['SUL', 'TYS'], emoji: '🧃' },
    { word: 'vanduo', syllables: ['VAN', 'DUO'], emoji: '💧' },
    { word: 'saulė', syllables: ['SAU', 'LĖ'], emoji: '☀️' },
    { word: 'gėlė', syllables: ['GĖ', 'LĖ'], emoji: '🌸' },
    { word: 'medis', syllables: ['ME', 'DIS'], emoji: '🌳' },
    { word: 'pieva', syllables: ['PIE', 'VA'], emoji: '🌿' },
    { word: 'mėnulis', syllables: ['MĖ', 'NU', 'LIS'], emoji: '🌙' },
    { word: 'ežeras', syllables: ['E', 'ŽE', 'RAS'], emoji: '🏞️' },
    { word: 'upė', syllables: ['U', 'PĖ'], emoji: '🏞️' },
    { word: 'kalnas', syllables: ['KAL', 'NAS'], emoji: '⛰️' },
    { word: 'miškas', syllables: ['MIŠ', 'KAS'], emoji: '🌲' },
    { word: 'debesis', syllables: ['DE', 'BE', 'SIS'], emoji: '☁️' },
    { word: 'lietus', syllables: ['LIE', 'TUS'], emoji: '🌧️' },
    { word: 'sniegas', syllables: ['SNIE', 'GAS'], emoji: '❄️' },
    { word: 'žolė', syllables: ['ŽO', 'LĖ'], emoji: '🌱' },
    { word: 'lapas', syllables: ['LA', 'PAS'], emoji: '🍃' },
    { word: 'šaka', syllables: ['ŠA', 'KA'], emoji: '🪵' },
    { word: 'dangus', syllables: ['DAN', 'GUS'], emoji: '🌌' },
    { word: 'žemė', syllables: ['ŽE', 'MĖ'], emoji: '🌍' },
    { word: 'ugnis', syllables: ['UG', 'NIS'], emoji: '🔥' },
    { word: 'namas', syllables: ['NA', 'MAS'], emoji: '🏠' },
    { word: 'langas', syllables: ['LAN', 'GAS'], emoji: '🪟' },
    { word: 'durys', syllables: ['DU', 'RYS'], emoji: '🚪' },
    { word: 'stalas', syllables: ['STA', 'LAS'], emoji: '⬜', picture: '../assets/words/stalas.jpg' },
    { word: 'kėdė', syllables: ['KĖ', 'DĖ'], emoji: '🪑' },
    { word: 'lova', syllables: ['LO', 'VA'], emoji: '🛏️' },
    { word: 'lėlė', syllables: ['LĖ', 'LĖ'], emoji: '🪆' },
    { word: 'kamuolys', syllables: ['KA', 'MUO', 'LYS'], emoji: '⚽' },
    { word: 'traukinys', syllables: ['TRAU', 'KI', 'NYS'], emoji: '🚂' },
    { word: 'dviratis', syllables: ['DVI', 'RA', 'TIS'], emoji: '🚲' },
    { word: 'valtis', syllables: ['VAL', 'TIS'], emoji: '🛶' },
    { word: 'laivas', syllables: ['LAI', 'VAS'], emoji: '🚢' },
    { word: 'lėktuvas', syllables: ['LĖK', 'TU', 'VAS'], emoji: '✈️' },
    { word: 'ratas', syllables: ['RA', 'TAS'], emoji: '🛞' },
    { word: 'batai', syllables: ['BA', 'TAI'], emoji: '👟' },
    { word: 'kepurė', syllables: ['KE', 'PU', 'RĖ'], emoji: '🧢' },
    { word: 'paltas', syllables: ['PAL', 'TAS'], emoji: '🧥' },
    { word: 'krepšys', syllables: ['KREP', 'ŠYS'], emoji: '👜' },
    { word: 'ranka', syllables: ['RAN', 'KA'], emoji: '✋' },
    { word: 'koja', syllables: ['KO', 'JA'], emoji: '🦵' },
    { word: 'galva', syllables: ['GAL', 'VA'], emoji: '🗣️' },
    { word: 'nosis', syllables: ['NO', 'SIS'], emoji: '👃' },
    { word: 'akis', syllables: ['A', 'KIS'], emoji: '👁️' },
    { word: 'ausis', syllables: ['AU', 'SIS'], emoji: '👂' },
    { word: 'burna', syllables: ['BUR', 'NA'], emoji: '👄' },
    { word: 'dantis', syllables: ['DAN', 'TIS'], emoji: '🦷' },
    { word: 'plaukai', syllables: ['PLAU', 'KAI'], emoji: '💇' },
    { word: 'širdis', syllables: ['ŠIR', 'DIS'], emoji: '❤️' },
    { word: 'mokykla', syllables: ['MO', 'KY', 'KLA'], emoji: '🏫' },
    { word: 'pieštukas', syllables: ['PIEŠ', 'TU', 'KAS'], emoji: '✏️' },
    { word: 'sąsiuvinis', syllables: ['SĄ', 'SIU', 'VI', 'NIS'], emoji: '📓' },
    { word: 'knyga', syllables: ['KNY', 'GA'], emoji: '📖' },
    { word: 'mokytoja', syllables: ['MO', 'KY', 'TO', 'JA'], emoji: '👩‍🏫' },
    { word: 'žaislas', syllables: ['ŽAIS', 'LAS'], emoji: '🧸' },
    { word: 'muilas', syllables: ['MUI', 'LAS'], emoji: '🧼' },
    { word: 'šukos', syllables: ['ŠU', 'KOS'], emoji: '💇' },
    { word: 'šaukštas', syllables: ['ŠAUKŠ', 'TAS'], emoji: '🥄' },
    { word: 'lėkštė', syllables: ['LĖKŠ', 'TĖ'], emoji: '🍽️' },
    { word: 'puodelis', syllables: ['PUO', 'DE', 'LIS'], emoji: '☕' },
    { word: 'šakutė', syllables: ['ŠA', 'KU', 'TĖ'], emoji: '🍴' },
    { word: 'peilis', syllables: ['PEI', 'LIS'], emoji: '🔪' },
    { word: 'sviestas', syllables: ['SVIES', 'TAS'], emoji: '🧈' },
    { word: 'kiaušinis', syllables: ['KIAU', 'ŠI', 'NIS'], emoji: '🥚' },
    { word: 'pomidoras', syllables: ['PO', 'MI', 'DO', 'RAS'], emoji: '🍅' },
    { word: 'agurkas', syllables: ['A', 'GUR', 'KAS'], emoji: '🥒' },
    { word: 'svogūnas', syllables: ['SVO', 'GŪ', 'NAS'], emoji: '🧅' },
    { word: 'kopūstas', syllables: ['KO', 'PŪS', 'TAS'], emoji: '🥬' },
    { word: 'grybai', syllables: ['GRY', 'BAI'], emoji: '🍄' },
    { word: 'riešutas', syllables: ['RIE', 'ŠU', 'TAS'], emoji: '🌰' },
    { word: 'saldainis', syllables: ['SAL', 'DAI', 'NIS'], emoji: '🍬' },
    { word: 'tortas', syllables: ['TOR', 'TAS'], emoji: '🎂' },
    { word: 'sriubytė', syllables: ['SRIU', 'BY', 'TĖ'], emoji: '🥣' },
  ];

  const DECOYS = [
    'LA', 'LI', 'LO', 'LU', 'BA', 'BE', 'BO', 'BU', 'DA', 'DI', 'DO', 'DU',
    'GA', 'GI', 'GO', 'GU', 'KA', 'KE', 'KI', 'KO', 'KU', 'PA', 'PI', 'PO', 'PU',
    'SA', 'SE', 'SI', 'SO', 'SU', 'TA', 'TE', 'TI', 'TO', 'TU', 'VA', 'VE', 'VI', 'VO', 'VU',
    'MA', 'ME', 'MI', 'MO', 'MU', 'NA', 'NE', 'NI', 'NO', 'NU', 'RA', 'RE', 'RI', 'RO', 'RU',
    'ŽU', 'ŠA', 'ŠE', 'ŠI', 'ČE', 'ČI', 'BRO', 'KAR', 'LAN', 'PIE', 'SAU', 'VAR', 'ZUI',
  ];

  const el = {
    stars: document.getElementById('stars-count'),
    overlay: document.getElementById('overlay'),
    overlayTitle: document.getElementById('overlay-title'),
    overlayText: document.getElementById('overlay-text'),
    overlayStars: document.getElementById('overlay-stars'),
    overlayAgain: document.getElementById('overlay-again'),
    sylBuilt: document.getElementById('syl-built'),
    sylBank: document.getElementById('syl-bank'),
    sylHint: document.getElementById('syl-hint'),
    sylEmoji: document.getElementById('syl-emoji'),
    sylPicture: document.getElementById('syl-picture'),
    sylFeedback: document.getElementById('syl-feedback'),
    sylProgress: document.getElementById('syl-progress'),
    sylRound: document.getElementById('syl-round'),
    sylSpeak: document.getElementById('syl-speak'),
    sylClear: document.getElementById('syl-clear'),
    sylCheck: document.getElementById('syl-check'),
    trainProgress: document.getElementById('train-progress'),
    trainRound: document.getElementById('train-round'),
    trainEmoji: document.getElementById('train-emoji'),
    trainPicture: document.getElementById('train-picture'),
    trainSpeak: document.getElementById('train-speak'),
    trainTrack: document.getElementById('train-track'),
    trainBank: document.getElementById('train-bank'),
    trainFeedback: document.getElementById('train-feedback'),
    trainTimer: document.getElementById('train-timer'),
    worldStudio: document.getElementById('world-studio'),
    worldPicker: document.getElementById('world-picker'),
    worldStage: document.getElementById('world-stage'),
    worldBg: document.getElementById('world-bg'),
    worldPaint: document.getElementById('world-paint'),
    worldStickers: document.getElementById('world-stickers'),
    worldFx: document.getElementById('world-fx'),
    worldSky: document.getElementById('world-sky'),
    worldBrushes: document.getElementById('world-brushes'),
    worldStickerBank: document.getElementById('world-sticker-bank'),
    worldTime: document.getElementById('world-time'),
    worldWeather: document.getElementById('world-weather'),
    stickerHandles: document.getElementById('sticker-handles'),
    stickerGrow: document.getElementById('sticker-grow'),
    stickerShrink: document.getElementById('sticker-shrink'),
    stickerSpin: document.getElementById('sticker-spin'),
    stickerTrash: document.getElementById('sticker-trash'),
    worldUndo: document.getElementById('world-undo'),
    worldClear: document.getElementById('world-clear'),
    worldSave: document.getElementById('world-save'),
    worldLife: document.getElementById('world-life'),
    worldWake: document.getElementById('world-wake'),
    mathPrompt: document.getElementById('math-prompt'),
    mathOrchard: document.getElementById('math-orchard'),
    mathEquation: document.getElementById('math-equation'),
    mathPad: document.getElementById('math-pad'),
    mathFeedback: document.getElementById('math-feedback'),
    mathProgress: document.getElementById('math-progress'),
    mathRound: document.getElementById('math-round'),
    raceEquation: document.getElementById('race-equation'),
    raceLaps: document.getElementById('race-laps'),
    raceScore: document.getElementById('race-score'),
    raceTrack: document.getElementById('race-track'),
    raceGates: document.getElementById('race-gates'),
    raceCar: document.getElementById('race-car'),
    raceLeft: document.getElementById('race-left'),
    raceRight: document.getElementById('race-right'),
    raceHint: document.getElementById('race-hint'),
    raceRoad: document.getElementById('race-road'),
    musicPrompt: document.getElementById('music-prompt'),
    musicPads: document.getElementById('music-pads'),
    musicFeedback: document.getElementById('music-feedback'),
    musicProgressRow: document.getElementById('music-progress-row'),
    musicProgress: document.getElementById('music-progress'),
    musicRound: document.getElementById('music-round'),
    musicListen: document.getElementById('music-listen'),
    musicModeFree: document.getElementById('music-mode-free'),
    musicModeEcho: document.getElementById('music-mode-echo'),
    petPrompt: document.getElementById('pet-prompt'),
    petMeters: document.getElementById('pet-meters'),
    petHunger: document.getElementById('pet-hunger'),
    petJoy: document.getElementById('pet-joy'),
    petEnergy: document.getElementById('pet-energy'),
    petStage: document.getElementById('pet-stage'),
    petCreature: document.getElementById('pet-creature'),
    petArt: document.getElementById('pet-art'),
    petFx: document.getElementById('pet-fx'),
    petBubble: document.getElementById('pet-bubble'),
    petHatchBar: document.getElementById('pet-hatch-bar'),
    petHatchFill: document.getElementById('pet-hatch-fill'),
    petActions: document.getElementById('pet-actions'),
    petStatus: document.getElementById('pet-status'),
    memoryPrompt: document.getElementById('memory-prompt'),
    memoryGrid: document.getElementById('memory-grid'),
    memoryFeedback: document.getElementById('memory-feedback'),
    memoryProgress: document.getElementById('memory-progress'),
    memoryRound: document.getElementById('memory-round'),
    habitatPrompt: document.getElementById('habitat-prompt'),
    habitatEmoji: document.getElementById('habitat-emoji'),
    habitatName: document.getElementById('habitat-name'),
    habitatChoices: document.getElementById('habitat-choices'),
    habitatFeedback: document.getElementById('habitat-feedback'),
    habitatProgress: document.getElementById('habitat-progress'),
    habitatRound: document.getElementById('habitat-round'),
    storiesTitle: document.getElementById('stories-title'),
    storiesSub: document.getElementById('stories-sub'),
    storiesList: document.getElementById('stories-list'),
    storiesBack: document.getElementById('stories-back'),
    storyReader: document.getElementById('story-reader'),
    storyArt: document.getElementById('story-art'),
    storyDots: document.getElementById('story-dots'),
    storyCaption: document.getElementById('story-caption'),
    storyPrev: document.getElementById('story-prev'),
    storyPlay: document.getElementById('story-play'),
    storyNext: document.getElementById('story-next'),
    storyExit: document.getElementById('story-exit'),
    robotPrompt: document.getElementById('robot-prompt'),
    robotTitle: document.getElementById('robot-title'),
    robotMenu: document.getElementById('robot-menu'),
    robotPlay: document.getElementById('robot-play'),
    robotBack: document.getElementById('robot-back'),
    robotExit: document.getElementById('robot-exit'),
    robotBoard: document.getElementById('robot-board'),
    robotProgram: document.getElementById('robot-program'),
    robotProgress: document.getElementById('robot-progress'),
    robotRound: document.getElementById('robot-round'),
    robotFeedback: document.getElementById('robot-feedback'),
    robotUndo: document.getElementById('robot-undo'),
    robotClear: document.getElementById('robot-clear'),
    robotRun: document.getElementById('robot-run'),
  };

  const state = {
    view: 'hub',
    stars: loadStars(),
    lastGame: null,
    syl: { queue: [], index: 0, picked: [], correct: 0, locked: false, advanceTimer: 0 },
    train: {
      queue: [],
      index: 0,
      car: 0,
      filled: [],
      locked: false,
      finishing: false,
      waitingRetry: false,
      correct: 0,
      timer: 0,
      advanceTimer: 0,
      wrongTimer: 0,
      deadline: 0,
      epoch: 0,
    },
    math: { queue: [], index: 0, correct: 0, answer: 0, locked: false },
    race: {
      queue: [],
      index: 0,
      correct: 0,
      lane: 1,
      answerLane: 1,
      options: [0, 0, 0],
      locked: false,
      ready: false,
      raf: 0,
      gateY: -20,
      speed: 0.085,
      scroll: 0,
      bendPhase: 0,
      epoch: 0,
    },
    music: {
      mode: 'free',
      ready: false,
      sequence: [],
      input: [],
      round: 0,
      correct: 0,
      locked: false,
      playingDemo: false,
      timers: [],
    },
    pet: {
      ready: false,
      stage: 'egg',
      hatch: 0,
      hunger: 80,
      joy: 80,
      energy: 80,
      care: 0,
      sleeping: false,
      lastTick: Date.now(),
      bubbleTimer: 0,
      fxTimer: 0,
      tickTimer: 0,
      busy: false,
    },
    memory: {
      cards: [],
      flipped: [],
      matched: 0,
      locked: false,
      pairs: 6,
    },
    habitat: {
      queue: [],
      index: 0,
      correct: 0,
      locked: false,
    },
    stories: {
      ready: false,
      storyId: null,
      page: 0,
      playing: false,
      auto: true,
      token: 0,
    },
    robot: {
      ready: false,
      packs: null,
      packId: null,
      level: 0,
      program: [],
      pos: { x: 0, y: 0 },
      running: false,
      timers: [],
      token: 0,
    },
    draw: {
      ready: false,
      world: 'forest',
      brush: null,
      time: 'day',
      weather: 'clear',
      drawing: false,
      last: null,
      stickers: [],
      selectedId: null,
      paintHistory: [],
      stickerHistory: [],
      alive: false,
      fxParticles: [],
      fxRaf: 0,
      drag: null,
      placeEmoji: null,
    },
  };

  function loadStars() {
    const n = parseInt(localStorage.getItem(STARS_KEY) || '0', 10);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  }

  function saveStars() {
    localStorage.setItem(STARS_KEY, String(state.stars));
    el.stars.textContent = String(state.stars);
  }

  function addStars(n) {
    state.stars += n;
    saveStars();
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickUnique(pool, n) {
    return shuffle(pool).slice(0, n);
  }

  function loadRecent(key) {
    try {
      const raw = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(raw) ? raw.map(String) : [];
    } catch (_) {
      return [];
    }
  }

  function pushRecent(key, value, max) {
    const list = loadRecent(key).filter((x) => x !== String(value));
    list.push(String(value));
    while (list.length > max) list.shift();
    localStorage.setItem(key, JSON.stringify(list));
  }

  function pickWordsFresh(n) {
    const recent = new Set(loadRecent(RECENT_WORDS_KEY));
    const fresh = WORDS.filter((w) => !recent.has(w.word));
    const pool = fresh.length >= n ? fresh : WORDS;
    return pickUnique(pool, n);
  }

  function rememberWord(word) {
    pushRecent(RECENT_WORDS_KEY, word, RECENT_WORDS_MAX);
  }

  function mathKey(q) {
    return `${q.kind}:${q.a}:${q.b}`;
  }

  function makeMathQuestionRaw() {
    const kind = Math.random() < 0.55 ? 'add' : 'sub';
    if (kind === 'add') {
      const a = 1 + Math.floor(Math.random() * 12);
      const b = 1 + Math.floor(Math.random() * Math.min(8, 20 - a));
      return { kind, a, b, answer: a + b };
    }
    const a = 3 + Math.floor(Math.random() * 15);
    const b = 1 + Math.floor(Math.random() * Math.min(a - 1, 9));
    return { kind, a, b, answer: a - b };
  }

  // Race: easy kindergarten sums (mostly 1–5 + 1–5, tiny subtractions)
  function makeRaceQuestionRaw() {
    const kind = Math.random() < 0.8 ? 'add' : 'sub';
    if (kind === 'add') {
      const a = 1 + Math.floor(Math.random() * 5);
      const b = 1 + Math.floor(Math.random() * 5);
      return { kind, a, b, answer: a + b };
    }
    const a = 2 + Math.floor(Math.random() * 5); // 2–6
    const b = 1 + Math.floor(Math.random() * Math.min(a - 1, 2)); // 1–2
    return { kind, a, b, answer: a - b };
  }

  function makeMathQueue(n, easy) {
    const recent = new Set(loadRecent(RECENT_MATH_KEY));
    const used = new Set();
    const queue = [];
    let guard = 0;
    const make = easy ? makeRaceQuestionRaw : makeMathQuestionRaw;
    while (queue.length < n && guard < n * 40) {
      guard += 1;
      const q = make();
      const key = mathKey(q);
      if (used.has(key)) continue;
      if (recent.has(key) && used.size + (n - queue.length) < 80) continue;
      used.add(key);
      queue.push(q);
    }
    while (queue.length < n) queue.push(make());
    return queue;
  }

  const audio = {
    manifest: null,
    current: null,
    token: 0,
    endingTimer: 0,
    unlocked: false,
    // If HTMLAudio autoplay is blocked (common on iOS deep-link boot),
    // replay this clip on the next user gesture — no visible nag.
    pending: null,
  };

  function flushPendingSpeak() {
    const job = audio.pending;
    if (!job) return;
    audio.pending = null;
    playUrl(job.url, job.fallbackText, job.onDone, job.maxMs);
  }

  function unlockMediaFromGesture() {
    if (!audio.unlocked) {
      audio.unlocked = true;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          const ctx = new AC();
          if (ctx.state === 'suspended') ctx.resume();
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          g.gain.value = 0.0001;
          o.connect(g);
          g.connect(ctx.destination);
          o.start();
          o.stop(ctx.currentTime + 0.02);
        }
      } catch (_) { /* ignore */ }
    }
    flushPendingSpeak();
  }

  ['pointerdown', 'touchstart', 'keydown'].forEach((ev) => {
    window.addEventListener(ev, unlockMediaFromGesture, { capture: true, passive: true });
  });

  function slugLt(text) {
    return String(text)
      .normalize('NFC')
      .toLowerCase()
      .replace(/ą/g, 'a').replace(/č/g, 'c').replace(/ę/g, 'e').replace(/ė/g, 'e')
      .replace(/į/g, 'i').replace(/š/g, 's').replace(/ų/g, 'u').replace(/ū/g, 'u')
      .replace(/ž/g, 'z')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  async function loadManifest() {
    if (audio.manifest !== null) return audio.manifest;
    try {
      const res = await fetch('audio/manifest.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error('missing');
      audio.manifest = await res.json();
    } catch (_) {
      audio.manifest = false;
    }
    return audio.manifest;
  }

  function resolveClip(kind, key) {
    const m = audio.manifest;
    if (!m) return null;
    if (kind === 'word' && m.words && m.words[key]) return 'audio/' + m.words[key];
    if (kind === 'phrase' && m.phrases && m.phrases[key]) return 'audio/' + m.phrases[key];
    if (kind === 'number' && m.numbers && m.numbers[String(key)]) return 'audio/' + m.numbers[String(key)];
    // fallback guess by slug
    if (kind === 'word') return 'audio/' + slugLt(key) + '.wav';
    if (kind === 'phrase') return 'audio/' + slugLt(key) + '.wav';
    return null;
  }

  function bgmDuck(ms) {
    try { window.AndrejaBgm?.duck(ms); } catch (_) { /* ignore */ }
  }

  function bgmUnduck() {
    try { window.AndrejaBgm?.unduck(); } catch (_) { /* ignore */ }
  }

  function bgmPatternForView(name) {
    if (name === 'stories' || name === 'pet') return 'calm';
    if (name === 'hub' || name === 'draw') return 'hub';
    return 'play';
  }

  function stopAudio() {
    audio.token += 1;
    clearTimeout(audio.endingTimer);
    audio.endingTimer = 0;
    try {
      if (audio.current) {
        audio.current.onended = null;
        audio.current.onerror = null;
        audio.current.pause();
        audio.current = null;
      }
    } catch (_) { /* ignore */ }
    try {
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    } catch (_) { /* ignore */ }
    bgmUnduck();
  }

  function speakBrowser(text, onDone) {
    try {
      if (!window.speechSynthesis) {
        if (onDone) onDone();
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'lt-LT';
      u.rate = 0.88;
      const voices = window.speechSynthesis.getVoices();
      const lt = voices.find((v) => /^lt/i.test(v.lang));
      if (lt) u.voice = lt;
      bgmDuck(Math.max(1800, String(text).length * 200));
      const done = () => {
        bgmUnduck();
        if (onDone) onDone();
      };
      u.onend = done;
      u.onerror = done;
      window.speechSynthesis.speak(u);
      // safety if onend never fires
      clearTimeout(audio.endingTimer);
      audio.endingTimer = setTimeout(done, Math.max(1200, String(text).length * 180));
    } catch (_) {
      if (onDone) onDone();
    }
  }

  function playUrl(url, fallbackText, onDone, maxMs) {
    const token = audio.token;
    let settled = false;
    const finish = () => {
      if (settled || token !== audio.token) return;
      settled = true;
      clearTimeout(audio.endingTimer);
      audio.endingTimer = 0;
      audio.pending = null;
      bgmUnduck();
      if (onDone) onDone();
    };
    const fallbackOrWait = () => {
      if (settled || token !== audio.token) return;
      // Deep-link boot has no user gesture yet — queue clip for the next tap.
      if (!audio.unlocked) {
        audio.pending = { url, fallbackText, onDone, maxMs };
        bgmUnduck();
        clearTimeout(audio.endingTimer);
        audio.endingTimer = 0;
        return;
      }
      speakBrowser(fallbackText, finish);
    };
    bgmDuck(maxMs || Math.max(4000, String(fallbackText || '').length * 120));
    try {
      if (audio.current) {
        audio.current.onended = null;
        audio.current.onerror = null;
        audio.current.pause();
        audio.current = null;
      }
      // Fresh element each time — reused Audio nodes start clipping after many plays on mobile
      const a = new Audio(url);
      audio.current = a;
      a.onended = finish;
      a.onerror = () => {
        if (settled || token !== audio.token) return;
        // Missing file → TTS. Autoplays blocked are handled in play().catch.
        speakBrowser(fallbackText, finish);
      };
      const p = a.play();
      if (p && typeof p.catch === 'function') {
        p.catch(fallbackOrWait);
      }
      clearTimeout(audio.endingTimer);
      const safety = maxMs || Math.max(4000, String(fallbackText || '').length * 90);
      audio.endingTimer = setTimeout(finish, safety);
    } catch (_) {
      fallbackOrWait();
    }
  }

  async function speakClip(kind, key, fallback, onDone) {
    const token = ++audio.token;
    clearTimeout(audio.endingTimer);
    await loadManifest();
    if (token !== audio.token) return;
    const url = resolveClip(kind, key);
    const text = fallback != null ? fallback : String(key);
    if (url) playUrl(url, text, onDone);
    else speakBrowser(text, onDone);
  }

  function speakWord(word, onDone) {
    return speakClip('word', word, word, onDone);
  }

  function speakNumber(n, onDone) {
    return speakClip('number', n, String(n), onDone);
  }

  function speakPhrase(id, fallback, onDone) {
    return speakClip('phrase', id, fallback || id, onDone);
  }

  const PRAISE = [
    { id: 'valio', say: 'Valio!', show: 'VALIO!' },
    { id: 'saunu', say: 'Šaunu tau!', show: 'ŠAUNU!' },
    { id: 'teisingai', say: 'Teisingai!', show: 'TEISINGAI!' },
    { id: 'gerai', say: 'Gerai!', show: 'GERAI!' },
    { id: 'taip', say: 'Taip!', show: 'TAIP!' },
    { id: 'puiku', say: 'Puiku!', show: 'PUIKU!' },
    { id: 'super', say: 'Super!', show: 'SUPER!' },
    { id: 'sauniai', say: 'Šauniai!', show: 'ŠAUNIAI!' },
    { id: 'nuostabu', say: 'Nuostabu!', show: 'NUOSTABU!' },
  ];
  let praiseIdx = 0;

  function celebrate(onDone) {
    const p = PRAISE[praiseIdx % PRAISE.length];
    praiseIdx += 1;
    speakPhrase(p.id, p.say, onDone);
    return p.show;
  }

  /** @deprecated use speakWord / speakNumber / speakPhrase */
  function speak(text) {
    if (/^\d+$/.test(String(text))) speakNumber(text);
    else speakWord(String(text));
  }

  const SPA_VIEWS = new Set([
    'syllables', 'train', 'math', 'race', 'draw', 'music', 'pet',
    'memory', 'habitat', 'stories', 'robot'
  ]);
  const SPA_ALIASES = {
    skiemenys: 'syllables',
    skaiciai: 'math',
    lenktynes: 'race',
    piesimas: 'draw',
    muzika: 'music',
    atmintis: 'memory',
    kurGyvena: 'habitat',
    pasakos: 'stories',
    robotukas: 'robot'
  };

  function goPlanetMenu() {
    location.href = '/#meniu';
  }

  function resolveBootGame() {
    try {
      const q = new URLSearchParams(location.search);
      let g = (q.get('g') || q.get('game') || '').trim();
      if (!g && location.hash) g = location.hash.replace(/^#/, '').trim();
      g = SPA_ALIASES[g] || g;
      if (SPA_VIEWS.has(g)) return g;
    } catch (_) { /* ignore */ }
    return '';
  }

  function showView(name) {
    // Old hub menu is retired — planet pearls are the games menu.
    if (name === 'hub') {
      goPlanetMenu();
      return;
    }
    state.view = name;
    document.querySelectorAll('.view').forEach((node) => {
      node.classList.toggle('hidden', node.dataset.view !== name);
    });
    el.overlay.classList.add('hidden');
    // Header "← DARŽELIS" stays available inside SPA games (same as folder games).
    document.querySelector('header.top .back')?.classList.remove('hidden');
    try {
      window.AndrejaBgm?.tryUnlock?.();
      window.AndrejaBgm?.setPattern(bgmPatternForView(name));
      // BGM only on planet menu — suppress inside every SPA game
      window.AndrejaBgm?.setSuppressed?.(true);
      window.AndrejaBgm?.setHoldDuck?.(false);
    } catch (_) { /* ignore */ }
    if (name !== 'music') stopMusicTimers();
    if (name !== 'pet') stopPetLoop();
    if (name !== 'stories') stopStoryPlayback();
    if (name === 'syllables') startSyllables();
    if (name === 'train') startTrain();
    if (name === 'math') startMath();
    if (name !== 'race') stopRaceLoop();
    if (name === 'race') startRace();
    if (name === 'draw') startDraw();
    if (name === 'music') startMusic();
    if (name === 'pet') startPet();
    if (name === 'memory') startMemory();
    if (name === 'habitat') startHabitat();
    if (name === 'stories') startStories();
    if (name !== 'robot') stopRobotRun();
    if (name === 'robot') startRobot();
  }

  function showOverlay(title, text, earned) {
    el.overlayTitle.textContent = title;
    el.overlayText.textContent = text;
    el.overlayStars.textContent = '★'.repeat(Math.max(1, Math.min(5, earned)));
    el.overlay.classList.remove('hidden');
  }

  /* ——— Syllables ——— */
  function startSyllables() {
    clearTimeout(state.syl.advanceTimer);
    state.syl.queue = pickWordsFresh(SYL_ROUNDS);
    state.syl.index = 0;
    state.syl.correct = 0;
    state.syl.locked = false;
    state.lastGame = 'syllables';
    loadSyllableRound();
  }

  function currentWord() {
    return state.syl.queue[state.syl.index];
  }

  function setWordCue(node, item) {
    if (!node) return;
    const src = item && item.picture;
    if (src) {
      node.textContent = '';
      const img = document.createElement('img');
      img.className = 'word-cue-img';
      img.src = src;
      img.alt = '';
      img.decoding = 'async';
      img.width = 120;
      img.height = 120;
      node.appendChild(img);
      return;
    }
    node.textContent = (item && item.emoji) || '⭐';
  }

  function loadSyllableRound() {
    const item = currentWord();
    clearTimeout(state.syl.advanceTimer);
    state.syl.locked = false;
    state.syl.picked = [];
    el.sylFeedback.hidden = true;
    el.sylFeedback.textContent = '';
    el.sylFeedback.className = 'feedback';
    if (el.sylHint) {
      el.sylHint.hidden = true;
      el.sylHint.textContent = '';
    }
    setWordCue(el.sylEmoji, item);
    el.sylRound.textContent = `${state.syl.index + 1} / ${SYL_ROUNDS}`;
    el.sylProgress.style.width = `${(state.syl.index / SYL_ROUNDS) * 100}%`;
    renderBuilt();
    renderBank(item);
    rememberWord(item.word);
    // Picture + auto speech → child can play without reading help
    setTimeout(() => {
      if (state.view === 'syllables') speakWord(item.word);
    }, 220);
  }

  function renderBuilt() {
    const item = currentWord();
    const slots = item.syllables.map((syl, i) => {
      const filled = state.syl.picked[i];
      return `<span class="slot${filled ? ' filled' : ''}">${filled || '·'}</span>`;
    });
    el.sylBuilt.innerHTML = slots.join('');
  }

  function renderBank(item) {
    const needed = item.syllables.slice();
    const decoyCount = Math.min(3, Math.max(2, 5 - needed.length));
    const decoys = shuffle(DECOYS.filter((d) => !needed.includes(d))).slice(0, decoyCount);
    const bank = shuffle(needed.map((s, i) => ({ text: s, id: `n${i}` })).concat(
      decoys.map((s, i) => ({ text: s, id: `d${i}` }))
    ));

    el.sylBank.innerHTML = '';
    bank.forEach((chip) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'syl-btn';
      btn.textContent = chip.text;
      btn.dataset.text = chip.text;
      btn.addEventListener('click', () => onSyllableTap(btn));
      el.sylBank.appendChild(btn);
    });
  }

  function onSyllableTap(btn) {
    if (state.syl.locked || btn.classList.contains('used')) return;
    const item = currentWord();
    if (state.syl.picked.length >= item.syllables.length) return;
    state.syl.picked.push(btn.dataset.text);
    btn.classList.add('used');
    renderBuilt();
    if (state.syl.picked.length === item.syllables.length) {
      clearTimeout(state.syl.advanceTimer);
      state.syl.advanceTimer = setTimeout(() => checkSyllables(), 180);
    }
  }

  function clearSyllables() {
    if (state.syl.locked) return;
    state.syl.picked = [];
    el.sylFeedback.hidden = true;
    el.sylBank.querySelectorAll('.syl-btn').forEach((b) => b.classList.remove('used'));
    renderBuilt();
  }

  function checkSyllables() {
    if (state.syl.locked) return;
    const item = currentWord();
    if (state.syl.picked.length !== item.syllables.length) {
      el.sylFeedback.hidden = false;
      el.sylFeedback.className = 'feedback bad';
      el.sylFeedback.textContent = 'DAR TRŪKSTA SKIEMENŲ';
      return;
    }
    const ok = state.syl.picked.every((s, i) => s === item.syllables[i]);
    el.sylFeedback.hidden = false;
    if (ok) {
      state.syl.locked = true;
      el.sylFeedback.className = 'feedback ok';
      el.sylFeedback.textContent = `${celebrate(() => {
        clearTimeout(state.syl.advanceTimer);
        state.syl.advanceTimer = setTimeout(() => {
          if (state.view !== 'syllables') return;
          if (state.syl.index + 1 >= SYL_ROUNDS) finishSyllables();
          else {
            state.syl.index += 1;
            loadSyllableRound();
          }
        }, 450);
      })} ${item.word.toLocaleUpperCase('lt-LT')}`;
      state.syl.correct += 1;
      addStars(1);
      el.sylProgress.style.width = `${((state.syl.index + 1) / SYL_ROUNDS) * 100}%`;
    } else {
      el.sylFeedback.className = 'feedback bad';
      el.sylFeedback.textContent = 'BANDYK DAR KARTĄ';
      speakPhrase('bandyk', 'Bandyk dar kartą');
      clearTimeout(state.syl.advanceTimer);
      state.syl.advanceTimer = setTimeout(clearSyllables, 900);
    }
  }

  function finishSyllables() {
    const earned = state.syl.correct;
    const win = earned >= SYL_ROUNDS - 1;
    showOverlay(
      win ? 'SUPER!' : 'ŠAUNU!',
      `ŠAUNU: ${earned} IŠ ${SYL_ROUNDS}. ŽVAIGŽDUTĖS JAU TAVO!`,
      Math.min(5, Math.max(1, earned))
    );
    speakPhrase(win ? 'super' : 'saunu', win ? 'Super!' : 'Šaunu!');
  }

  /* ——— Train (moving load-at-dock) ——— */
  const TRAIN_LOAD_MS = 6500;

  function clearTrainAdvance() {
    clearTimeout(state.train.advanceTimer);
    state.train.advanceTimer = 0;
  }

  function stopTrainTimer() {
    clearTimeout(state.train.timer);
    state.train.timer = 0;
    if (el.trainTimer) {
      el.trainTimer.classList.remove('running');
      el.trainTimer.style.transitionDuration = '0ms';
      el.trainTimer.style.transform = 'scaleX(1)';
    }
  }

  function stopTrainAll() {
    stopTrainTimer();
    clearTrainAdvance();
  }

  function startTrain() {
    stopTrainAll();
    state.train.epoch += 1;
    state.train.queue = pickWordsFresh(TRAIN_ROUNDS);
    state.train.index = 0;
    state.train.correct = 0;
    state.train.finishing = false;
    state.lastGame = 'train';
    loadTrainRound();
  }

  function currentTrainWord() {
    return state.train.queue[state.train.index];
  }

  function trainLoadMs(item) {
    // More time for longer words; kids need a beat after each load
    return TRAIN_LOAD_MS + Math.max(0, item.syllables.length - 2) * 900;
  }

  function loadTrainRound() {
    const item = currentTrainWord();
    if (!item) {
      finishTrain();
      return;
    }
    stopTrainAll();
    const epoch = ++state.train.epoch;
    state.train.car = 0;
    state.train.filled = item.syllables.map(() => '');
    state.train.locked = false;
    state.train.finishing = false;
    state.train.waitingRetry = false;
    el.trainFeedback.hidden = true;
    el.trainFeedback.style.cursor = '';
    el.trainFeedback.textContent = '';
    el.trainFeedback.className = 'feedback';
    setWordCue(el.trainEmoji, item);
    el.trainRound.textContent = `${state.train.index + 1} / ${TRAIN_ROUNDS}`;
    el.trainProgress.style.width = `${(state.train.index / TRAIN_ROUNDS) * 100}%`;
    rememberWord(item.word);
    renderTrainConvoy();
    renderTrainBank(item);
    positionTrainToCar(0, false);
    // Speak the whole word first; only then start the timed dock (avoids cutting audio / rushing)
    clearTrainAdvance();
    state.train.advanceTimer = setTimeout(() => {
      if (state.view !== 'train' || state.train.epoch !== epoch) return;
      speakWord(item.word, () => {
        if (state.view !== 'train' || state.train.epoch !== epoch || state.train.finishing) return;
        openTrainDock(epoch);
      });
    }, 280);
  }

  function renderTrainConvoy() {
    const item = currentTrainWord();
    if (!item) return;
    const cars = item.syllables.map((syl, i) => {
      const filled = state.train.filled[i];
      const active = i === state.train.car && !filled && !state.train.finishing;
      let cls = 'train-car';
      if (filled) cls += ' filled';
      if (active) cls += ' active';
      return `<span class="${cls}" data-car="${i}">${filled || '·'}</span>`;
    }).join('');
    el.trainTrack.innerHTML = `<span class="train-engine" aria-hidden="true">🚂</span>${cars}`;
  }

  function positionTrainToCar(carIndex, animate) {
    // Measure real DOM so the active wagon sits under the dock on any phone size.
    const engine = el.trainTrack.querySelector('.train-engine');
    const car = el.trainTrack.querySelector(`.train-car[data-car="${carIndex}"]`);
    let carCenter;
    if (engine && car) {
      carCenter = car.offsetLeft + car.offsetWidth / 2;
    } else {
      const engineW = 52;
      const gap = 10;
      const carW = 64;
      carCenter = engineW + gap + carIndex * (carW + gap) + carW / 2;
    }
    if (!animate) el.trainTrack.style.transition = 'none';
    else el.trainTrack.style.transition = '';
    el.trainTrack.style.transform = `translateX(${-carCenter}px)`;
    if (!animate) {
      void el.trainTrack.offsetWidth;
      el.trainTrack.style.transition = '';
    }
  }

  function renderTrainBank(item) {
    const needed = item.syllables.slice();
    const decoyCount = Math.min(3, Math.max(2, 5 - needed.length));
    const decoys = shuffle(DECOYS.filter((d) => !needed.includes(d))).slice(0, decoyCount);
    const bank = shuffle(needed.map((s, i) => ({ text: s, id: `n${i}` })).concat(
      decoys.map((s, i) => ({ text: s, id: `d${i}` }))
    ));
    el.trainBank.innerHTML = '';
    bank.forEach((chip) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'syl-btn';
      btn.textContent = chip.text;
      btn.dataset.text = chip.text;
      btn.addEventListener('click', () => onTrainLoad(chip.text, btn));
      el.trainBank.appendChild(btn);
    });
  }

  function openTrainDock(epoch) {
    if (state.view !== 'train' || state.train.finishing) return;
    if (epoch != null && state.train.epoch !== epoch) return;
    const item = currentTrainWord();
    if (!item || state.train.car >= item.syllables.length) return;
    const myEpoch = state.train.epoch;
    state.train.locked = false;
    renderTrainConvoy();
    positionTrainToCar(state.train.car, true);

    const ms = trainLoadMs(item);
    state.train.deadline = performance.now() + ms;
    if (el.trainTimer) {
      el.trainTimer.classList.remove('running');
      el.trainTimer.style.transitionDuration = '0ms';
      el.trainTimer.style.transform = 'scaleX(1)';
      void el.trainTimer.offsetWidth;
      el.trainTimer.style.transitionDuration = `${ms}ms`;
      el.trainTimer.classList.add('running');
      el.trainTimer.style.transform = 'scaleX(0)';
    }
    clearTimeout(state.train.timer);
    state.train.timer = setTimeout(() => {
      if (state.train.epoch !== myEpoch) return;
      onTrainTimeout();
    }, ms + 40);
  }

  function askTrainRetry(message) {
    state.train.locked = true;
    state.train.waitingRetry = true;
    stopTrainTimer();
    clearTrainAdvance();
    el.trainFeedback.hidden = false;
    el.trainFeedback.className = 'feedback bad';
    el.trainFeedback.textContent = message;
    el.trainFeedback.style.cursor = 'pointer';
  }

  function resumeTrainAfterRetry() {
    if (state.view !== 'train' || !state.train.waitingRetry || state.train.finishing) return;
    state.train.waitingRetry = false;
    el.trainFeedback.hidden = true;
    el.trainFeedback.style.cursor = '';
    openTrainDock(state.train.epoch);
  }

  function onTrainTimeout() {
    if (state.view !== 'train' || state.train.locked || state.train.finishing) return;
    const carEl = el.trainTrack.querySelector(`.train-car[data-car="${state.train.car}"]`);
    if (carEl) carEl.classList.add('miss');
    askTrainRetry('VAGONAS PRAVAŽIAVO — SPAUSK ČIA!');
    speakPhrase('bandyk', 'Bandyk dar kartą');
  }

  function advanceTrainAfterLoad(epoch) {
    if (epoch != null && state.train.epoch !== epoch) return;
    const item = currentTrainWord();
    if (!item) return;
    if (state.train.car >= item.syllables.length) {
      completeTrainWord();
      return;
    }
    el.trainFeedback.hidden = true;
    openTrainDock(state.train.epoch);
  }

  function completeTrainWord() {
    const item = currentTrainWord();
    if (!item || state.train.finishing) return;
    const epoch = state.train.epoch;
    state.train.finishing = true;
    state.train.locked = true;
    stopTrainTimer();
    state.train.correct += 1;
    addStars(1);
    el.trainFeedback.hidden = false;
    el.trainFeedback.className = 'feedback ok';
    el.trainFeedback.textContent = celebrate(() => {
      if (state.view !== 'train' || state.train.epoch !== epoch) return;
      clearTrainAdvance();
      state.train.advanceTimer = setTimeout(() => {
        if (state.view !== 'train' || state.train.epoch !== epoch) return;
        if (state.train.index + 1 >= TRAIN_ROUNDS) finishTrain();
        else {
          state.train.index += 1;
          loadTrainRound();
        }
      }, 350);
    });
    el.trainProgress.style.width = `${((state.train.index + 1) / TRAIN_ROUNDS) * 100}%`;
    renderTrainConvoy();
    el.trainTrack.style.transition = '';
    el.trainTrack.style.transform = 'translateX(-160%)';
    clearTrainAdvance();
  }

  function onTrainLoad(text, btn) {
    if (state.view !== 'train' || state.train.finishing) return;
    if (state.train.waitingRetry) {
      resumeTrainAfterRetry();
      return;
    }
    if (btn.classList.contains('used')) return;
    const item = currentTrainWord();
    if (!item) return;
    if (state.train.car >= item.syllables.length) return;

    const need = item.syllables[state.train.car];
    if (text !== need) {
      // Wrong chip: brief shake, keep timer running so kid can try again
      btn.classList.add('used');
      setTimeout(() => btn.classList.remove('used'), 400);
      el.trainFeedback.hidden = false;
      el.trainFeedback.className = 'feedback bad';
      el.trainFeedback.textContent = 'NE TAS SKIEMUO';
      speakPhrase('bandyk', 'Bandyk dar kartą');
      clearTimeout(state.train.wrongTimer);
      state.train.wrongTimer = setTimeout(() => {
        if (!state.train.finishing) el.trainFeedback.hidden = true;
      }, 650);
      return;
    }

    // Correct — consume chip immediately so fast taps keep working
    btn.classList.add('used');
    btn.disabled = true;
    stopTrainTimer();
    state.train.filled[state.train.car] = text;
    state.train.car += 1;
    renderTrainConvoy();
    el.trainFeedback.hidden = false;
    el.trainFeedback.className = 'feedback ok';
    el.trainFeedback.textContent = 'PAKRAUTA!';

    if (state.train.car >= item.syllables.length) {
      completeTrainWord();
      return;
    }

    // Next wagon: short beat, then start dock — do not hard-lock input beyond this
    const epoch = state.train.epoch;
    state.train.locked = false;
    positionTrainToCar(state.train.car, true);
    clearTrainAdvance();
    state.train.advanceTimer = setTimeout(() => {
      if (state.view !== 'train' || state.train.finishing || state.train.epoch !== epoch) return;
      advanceTrainAfterLoad(epoch);
    }, 320);
  }

  function finishTrain() {
    stopTrainAll();
    state.train.finishing = false;
    state.train.locked = false;
    const earned = state.train.correct;
    const win = earned >= TRAIN_ROUNDS - 1;
    showOverlay(
      win ? 'SUPER!' : 'ŠAUNU!',
      `PAKRAUTA TRAUKINIŲ: ${earned} IŠ ${TRAIN_ROUNDS}.`,
      Math.min(5, Math.max(1, earned))
    );
    speakPhrase(win ? 'super' : 'saunu', win ? 'Super!' : 'Šaunu!');
  }

  /* ——— Magical worlds studio ——— */
  const WORLDS = [
    {
      id: 'antarctica',
      name: 'ANTARKTIDA',
      emoji: '🐧',
      stickers: ['🐧', '🦭', '🐻‍❄️', '❄️', '🧊', '🐟', '🐋', '⛄️', '🦈', '⛺', '🎿', '💎'],
    },
    {
      id: 'forest',
      name: 'MIŠKAS',
      emoji: '🌲',
      stickers: ['🦄', '🧚', '🍄', '🦊', '🦉', '🦋', '🦌', '🌳', '🌸', '🐿️', '🐞', '✨'],
    },
    {
      id: 'ocean',
      name: 'VANDENYNAS',
      emoji: '🌊',
      stickers: ['🐠', '🐙', '🐢', '🐬', '🧜‍♀️', '🦀', '🪸', '🐡', '🦈', '🐚', '⚓', '💎'],
    },
    {
      id: 'space',
      name: 'KOSMOSAS',
      emoji: '🚀',
      stickers: ['🚀', '👽', '🪐', '🌟', '🛸', '🌙', '☄️', '👩‍🚀', '🛰️', '💫', '🌌', '🤖'],
    },
    {
      id: 'dino',
      name: 'DINOSAURAI',
      emoji: '🦕',
      stickers: ['🦕', '🦖', '🌋', '🥚', '🌴', '🦴', '🪨', '🦎', '🐉', '🔥', '🍃', '💎'],
    },
    {
      id: 'castle',
      name: 'PILIS',
      emoji: '🏰',
      stickers: ['🏰', '👑', '👸', '🐉', '🪄', '🛡️', '🦄', '🗝️', '🪞', '🐎', '🌹', '✨'],
    },
    {
      id: 'candy',
      name: 'SALDAINIAI',
      emoji: '🍬',
      stickers: ['🍬', '🍭', '🧁', '🍩', '🍪', '🍦', '🎂', '🍫', '🐻', '🎈', '🎀', '⭐'],
    },
    {
      id: 'farm',
      name: 'ŪKIS',
      emoji: '🚜',
      stickers: ['🐄', '🐷', '🐔', '🐑', '🐴', '🌽', '🍎', '🌻', '🚜', '🐶', '🐱', '🪿'],
    },
  ];

  const BRUSHES = [
    { id: 'stars', emoji: '⭐' },
    { id: 'flowers', emoji: '🌸' },
    { id: 'snow', emoji: '❄️' },
    { id: 'rainbow', emoji: '🌈' },
    { id: 'bubbles', emoji: '🫧' },
    { id: 'sparkle', emoji: '✨' },
    { id: 'hearts', emoji: '❤️' },
    { id: 'fire', emoji: '🔥' },
  ];

  const TIMES = [
    { id: 'day', emoji: '☀️' },
    { id: 'dusk', emoji: '🌅' },
    { id: 'night', emoji: '🌙' },
  ];

  const WEATHERS = [
    { id: 'clear', emoji: '🌤️' },
    { id: 'rain', emoji: '🌧️' },
    { id: 'snow', emoji: '🌨️' },
    { id: 'wind', emoji: '💨' },
    { id: 'storm', emoji: '⚡' },
    { id: 'magic', emoji: '🔮' },
  ];

  let worldAudioCtx = null;
  let stickerSeq = 1;

  function paintCtx() {
    return el.worldPaint ? el.worldPaint.getContext('2d') : null;
  }

  function bgCtx() {
    return el.worldBg ? el.worldBg.getContext('2d') : null;
  }

  function fxCtx() {
    return el.worldFx ? el.worldFx.getContext('2d') : null;
  }

  function stagePoint(evt, canvas) {
    const target = canvas || el.worldPaint;
    const rect = target.getBoundingClientRect();
    const src = evt.touches && evt.touches[0] ? evt.touches[0] : evt;
    return {
      x: ((src.clientX - rect.left) / rect.width) * target.width,
      y: ((src.clientY - rect.top) / rect.height) * target.height,
      clientX: src.clientX,
      clientY: src.clientY,
    };
  }

  function ensureAudio() {
    if (!worldAudioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      worldAudioCtx = new AC();
    }
    if (worldAudioCtx.state === 'suspended') worldAudioCtx.resume();
    return worldAudioCtx;
  }

  function playTone(freq, dur, type, gain) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    g.gain.value = gain || 0.08;
    o.connect(g);
    g.connect(ctx.destination);
    const now = ctx.currentTime;
    g.gain.setValueAtTime(gain || 0.08, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    o.start(now);
    o.stop(now + dur + 0.02);
  }

  function playWorldSound(kind) {
    if (kind === 'place') {
      playTone(520, 0.12, 'triangle', 0.07);
      setTimeout(() => playTone(780, 0.1, 'sine', 0.05), 40);
    } else if (kind === 'brush') {
      playTone(340 + Math.random() * 420, 0.06, 'sine', 0.035);
    } else if (kind === 'life') {
      playTone(392, 0.18, 'triangle', 0.08);
      setTimeout(() => playTone(523, 0.2, 'sine', 0.07), 120);
      setTimeout(() => playTone(659, 0.28, 'sine', 0.06), 240);
    } else if (kind === 'pop') {
      playTone(180, 0.08, 'square', 0.04);
    } else if (kind === 'whoosh') {
      playTone(220, 0.2, 'sawtooth', 0.03);
    } else if (kind === 'tap') {
      playTone(660, 0.05, 'triangle', 0.04);
    }
  }

  function currentWorld() {
    return WORLDS.find((w) => w.id === state.draw.world) || WORLDS[1];
  }

  function pushPaintHistory() {
    try {
      const snap = el.worldPaint.toDataURL('image/png');
      state.draw.paintHistory.push(snap);
      if (state.draw.paintHistory.length > 20) state.draw.paintHistory.shift();
    } catch (_) { /* ignore */ }
  }

  function snapshotStickers() {
    return state.draw.stickers.map((s) => ({ ...s }));
  }

  function pushStickerHistory() {
    state.draw.stickerHistory.push(snapshotStickers());
    if (state.draw.stickerHistory.length > 20) state.draw.stickerHistory.shift();
  }

  function clearPaint() {
    const ctx = paintCtx();
    if (!ctx) return;
    ctx.clearRect(0, 0, el.worldPaint.width, el.worldPaint.height);
  }

  function drawSoftEllipse(ctx, x, y, rx, ry, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function paintWorldBackground(worldId) {
    const ctx = bgCtx();
    if (!ctx) return;
    const W = el.worldBg.width;
    const H = el.worldBg.height;
    ctx.clearRect(0, 0, W, H);

    if (worldId === 'antarctica') {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#93c5fd');
      sky.addColorStop(0.45, '#e0f2fe');
      sky.addColorStop(1, '#f8fafc');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);
      // sun glow
      const sun = ctx.createRadialGradient(W * 0.78, H * 0.18, 10, W * 0.78, H * 0.18, 90);
      sun.addColorStop(0, 'rgba(254, 249, 195, 0.95)');
      sun.addColorStop(1, 'rgba(254, 249, 195, 0)');
      ctx.fillStyle = sun;
      ctx.fillRect(0, 0, W, H);
      // distant ice mountains
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.moveTo(0, H * 0.58);
      ctx.lineTo(W * 0.18, H * 0.32);
      ctx.lineTo(W * 0.34, H * 0.55);
      ctx.lineTo(W * 0.52, H * 0.28);
      ctx.lineTo(W * 0.7, H * 0.52);
      ctx.lineTo(W * 0.86, H * 0.3);
      ctx.lineTo(W, H * 0.5);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.fill();
      ctx.fillStyle = '#f1f5f9';
      ctx.beginPath();
      ctx.moveTo(0, H * 0.72);
      ctx.quadraticCurveTo(W * 0.25, H * 0.62, W * 0.45, H * 0.7);
      ctx.quadraticCurveTo(W * 0.7, H * 0.8, W, H * 0.66);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.fill();
      // icebergs
      [[0.15, 0.68, 70], [0.42, 0.74, 55], [0.7, 0.7, 80]].forEach(([px, py, s]) => {
        ctx.fillStyle = '#bae6fd';
        ctx.beginPath();
        ctx.moveTo(W * px, H * py);
        ctx.lineTo(W * px + s * 0.5, H * py - s);
        ctx.lineTo(W * px + s, H * py);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.beginPath();
        ctx.moveTo(W * px + s * 0.15, H * py - 4);
        ctx.lineTo(W * px + s * 0.5, H * py - s + 8);
        ctx.lineTo(W * px + s * 0.55, H * py - 4);
        ctx.fill();
      });
      // water strip
      const water = ctx.createLinearGradient(0, H * 0.82, 0, H);
      water.addColorStop(0, '#38bdf8');
      water.addColorStop(1, '#0369a1');
      ctx.fillStyle = water;
      ctx.fillRect(0, H * 0.82, W, H * 0.18);
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = `rgba(255,255,255,${0.15 + (i % 3) * 0.08})`;
        ctx.fillRect(i * 120 + 20, H * 0.86 + (i % 2) * 10, 50, 4);
      }
    } else if (worldId === 'forest') {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#a5b4fc');
      sky.addColorStop(0.4, '#fde68a');
      sky.addColorStop(1, '#86efac');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);
      // sun
      drawSoftEllipse(ctx, W * 0.82, H * 0.16, 48, 48, '#fde047');
      drawSoftEllipse(ctx, W * 0.82, H * 0.16, 70, 70, 'rgba(253, 224, 71, 0.25)');
      // distant hills
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.moveTo(0, H * 0.62);
      ctx.quadraticCurveTo(W * 0.3, H * 0.48, W * 0.55, H * 0.6);
      ctx.quadraticCurveTo(W * 0.8, H * 0.72, W, H * 0.55);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.fill();
      // trees
      const trees = [
        [0.08, 0.55, 1.1], [0.22, 0.58, 0.9], [0.38, 0.52, 1.25],
        [0.55, 0.56, 1], [0.72, 0.5, 1.35], [0.88, 0.54, 1.05],
      ];
      trees.forEach(([px, py, sc]) => {
        const x = W * px;
        const y = H * py;
        ctx.fillStyle = '#7c2d12';
        ctx.fillRect(x - 8 * sc, y, 16 * sc, 70 * sc);
        ctx.fillStyle = '#166534';
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.moveTo(x, y - 30 * sc - i * 28 * sc);
          ctx.lineTo(x - 42 * sc + i * 6, y + 10 * sc - i * 18 * sc);
          ctx.lineTo(x + 42 * sc - i * 6, y + 10 * sc - i * 18 * sc);
          ctx.closePath();
          ctx.fill();
        }
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.moveTo(x, y - 70 * sc);
        ctx.lineTo(x - 28 * sc, y - 20 * sc);
        ctx.lineTo(x + 28 * sc, y - 20 * sc);
        ctx.closePath();
        ctx.fill();
      });
      // mushrooms
      [[0.3, 0.78], [0.62, 0.82], [0.48, 0.86]].forEach(([px, py]) => {
        ctx.fillStyle = '#fff';
        ctx.fillRect(W * px - 4, H * py - 8, 8, 16);
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.ellipse(W * px, H * py - 12, 16, 10, 0, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#fff';
        drawSoftEllipse(ctx, W * px - 5, H * py - 14, 2.5, 2.5, '#fff');
        drawSoftEllipse(ctx, W * px + 4, H * py - 12, 2, 2, '#fff');
      });
      // path
      ctx.fillStyle = 'rgba(180, 83, 9, 0.35)';
      ctx.beginPath();
      ctx.moveTo(W * 0.42, H);
      ctx.quadraticCurveTo(W * 0.5, H * 0.85, W * 0.48, H * 0.7);
      ctx.quadraticCurveTo(W * 0.55, H * 0.88, W * 0.6, H);
      ctx.fill();
      // fireflies
      for (let i = 0; i < 18; i++) {
        ctx.fillStyle = `rgba(253, 224, 71, ${0.35 + (i % 4) * 0.15})`;
        ctx.beginPath();
        ctx.arc((i * 97) % W, H * 0.35 + ((i * 53) % 180), 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (worldId === 'ocean') {
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.45);
      sky.addColorStop(0, '#7dd3fc');
      sky.addColorStop(1, '#bae6fd');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H * 0.45);
      drawSoftEllipse(ctx, W * 0.18, H * 0.14, 36, 36, '#fef08a');
      // clouds
      [[0.4, 0.1], [0.65, 0.16], [0.85, 0.08]].forEach(([px, py]) => {
        drawSoftEllipse(ctx, W * px, H * py, 40, 18, 'rgba(255,255,255,0.85)');
        drawSoftEllipse(ctx, W * px + 28, H * py + 4, 28, 14, 'rgba(255,255,255,0.75)');
      });
      const sea = ctx.createLinearGradient(0, H * 0.4, 0, H);
      sea.addColorStop(0, '#22d3ee');
      sea.addColorStop(0.4, '#0284c7');
      sea.addColorStop(1, '#0c4a6e');
      ctx.fillStyle = sea;
      ctx.fillRect(0, H * 0.4, W, H * 0.6);
      // waves
      for (let row = 0; row < 5; row++) {
        ctx.strokeStyle = `rgba(165, 243, 252, ${0.25 + row * 0.08})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 20) {
          const y = H * (0.45 + row * 0.08) + Math.sin(x * 0.04 + row) * 6;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      // coral / seabed
      ctx.fillStyle = '#854d0e';
      ctx.beginPath();
      ctx.moveTo(0, H);
      ctx.lineTo(0, H * 0.88);
      ctx.quadraticCurveTo(W * 0.3, H * 0.8, W * 0.5, H * 0.9);
      ctx.quadraticCurveTo(W * 0.75, H * 0.98, W, H * 0.84);
      ctx.lineTo(W, H);
      ctx.fill();
      [[0.2, '#f472b6'], [0.45, '#fb923c'], [0.7, '#a78bfa'], [0.88, '#34d399']].forEach(([px, col]) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(W * px, H * 0.92);
        ctx.quadraticCurveTo(W * px - 10, H * 0.8, W * px + 5, H * 0.72);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(W * px, H * 0.92);
        ctx.quadraticCurveTo(W * px + 18, H * 0.78, W * px + 8, H * 0.7);
        ctx.stroke();
      });
      // bubbles
      for (let i = 0; i < 20; i++) {
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.55)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc((i * 73) % W, H * 0.5 + ((i * 41) % 200), 4 + (i % 4), 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (worldId === 'space') {
      const sky = ctx.createRadialGradient(W * 0.5, H * 0.55, 40, W * 0.5, H * 0.4, W * 0.7);
      sky.addColorStop(0, '#312e81');
      sky.addColorStop(0.45, '#1e1b4b');
      sky.addColorStop(1, '#020617');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);
      // stars
      for (let i = 0; i < 120; i++) {
        const x = (i * 97 + 13) % W;
        const y = (i * 53 + 29) % H;
        const r = (i % 5 === 0) ? 2.2 : 1;
        ctx.fillStyle = i % 7 === 0 ? '#fde68a' : '#e2e8f0';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      // nebula
      drawSoftEllipse(ctx, W * 0.3, H * 0.35, 140, 70, 'rgba(192, 132, 252, 0.22)');
      drawSoftEllipse(ctx, W * 0.7, H * 0.55, 160, 80, 'rgba(56, 189, 248, 0.18)');
      drawSoftEllipse(ctx, W * 0.55, H * 0.25, 90, 50, 'rgba(244, 114, 182, 0.15)');
      // planets
      drawSoftEllipse(ctx, W * 0.18, H * 0.7, 55, 55, '#fb923c');
      drawSoftEllipse(ctx, W * 0.15, H * 0.68, 18, 12, 'rgba(254, 215, 170, 0.5)');
      drawSoftEllipse(ctx, W * 0.78, H * 0.28, 38, 38, '#38bdf8');
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(W * 0.78, H * 0.28, 58, 14, -0.4, 0, Math.PI * 2);
      ctx.stroke();
      // distant galaxy swirl
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.25)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 4; a += 0.2) {
        const r = 10 + a * 8;
        const x = W * 0.5 + Math.cos(a) * r;
        const y = H * 0.72 + Math.sin(a) * r * 0.55;
        if (a === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    } else if (worldId === 'dino') {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#fdba74');
      sky.addColorStop(0.35, '#fef3c7');
      sky.addColorStop(0.7, '#86efac');
      sky.addColorStop(1, '#15803d');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);
      // volcano
      ctx.fillStyle = '#57534e';
      ctx.beginPath();
      ctx.moveTo(W * 0.62, H * 0.7);
      ctx.lineTo(W * 0.78, H * 0.28);
      ctx.lineTo(W * 0.94, H * 0.7);
      ctx.closePath();
      ctx.fill();
      const lava = ctx.createLinearGradient(W * 0.78, H * 0.25, W * 0.78, H * 0.55);
      lava.addColorStop(0, '#fbbf24');
      lava.addColorStop(1, '#dc2626');
      ctx.fillStyle = lava;
      ctx.beginPath();
      ctx.moveTo(W * 0.74, H * 0.32);
      ctx.lineTo(W * 0.78, H * 0.26);
      ctx.lineTo(W * 0.82, H * 0.32);
      ctx.lineTo(W * 0.8, H * 0.55);
      ctx.lineTo(W * 0.76, H * 0.5);
      ctx.closePath();
      ctx.fill();
      // smoke
      drawSoftEllipse(ctx, W * 0.78, H * 0.18, 28, 18, 'rgba(148, 163, 184, 0.45)');
      drawSoftEllipse(ctx, W * 0.74, H * 0.12, 22, 14, 'rgba(148, 163, 184, 0.35)');
      // hills / ferns ground
      ctx.fillStyle = '#166534';
      ctx.beginPath();
      ctx.moveTo(0, H * 0.72);
      ctx.quadraticCurveTo(W * 0.25, H * 0.62, W * 0.5, H * 0.72);
      ctx.quadraticCurveTo(W * 0.75, H * 0.82, W, H * 0.68);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.fill();
      // palm / fern silhouettes
      [[0.1, 0.68], [0.28, 0.74], [0.48, 0.7]].forEach(([px, py]) => {
        ctx.strokeStyle = '#14532d';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(W * px, H * py + 40);
        ctx.quadraticCurveTo(W * px + 5, H * py, W * px - 5, H * py - 50);
        ctx.stroke();
        for (let i = -2; i <= 2; i++) {
          ctx.beginPath();
          ctx.moveTo(W * px - 5, H * py - 30);
          ctx.quadraticCurveTo(W * px + i * 28, H * py - 20 + Math.abs(i) * 8, W * px + i * 35, H * py - 5);
          ctx.stroke();
        }
      });
      // pond
      drawSoftEllipse(ctx, W * 0.35, H * 0.88, 90, 28, 'rgba(56, 189, 248, 0.55)');
      drawSoftEllipse(ctx, W * 0.35, H * 0.88, 60, 14, 'rgba(125, 211, 252, 0.45)');
    } else if (worldId === 'castle') {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#c4b5fd');
      sky.addColorStop(0.4, '#fce7f3');
      sky.addColorStop(0.75, '#86efac');
      sky.addColorStop(1, '#166534');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);
      drawSoftEllipse(ctx, W * 0.15, H * 0.16, 42, 42, '#fde047');
      // hills
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.moveTo(0, H * 0.7);
      ctx.quadraticCurveTo(W * 0.35, H * 0.58, W * 0.7, H * 0.72);
      ctx.lineTo(W, H * 0.65);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.fill();
      // castle body
      const cx = W * 0.55;
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(cx - 90, H * 0.38, 180, H * 0.42);
      // towers
      [[-90, 0.28], [50, 0.22], [-20, 0.18]].forEach(([ox, top]) => {
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(cx + ox, H * top, 50, H * (0.72 - top));
        ctx.fillStyle = '#be123c';
        ctx.beginPath();
        ctx.moveTo(cx + ox - 6, H * top);
        ctx.lineTo(cx + ox + 25, H * top - 28);
        ctx.lineTo(cx + ox + 56, H * top);
        ctx.closePath();
        ctx.fill();
      });
      // gate
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.moveTo(cx - 28, H * 0.8);
      ctx.lineTo(cx - 28, H * 0.62);
      ctx.quadraticCurveTo(cx, H * 0.52, cx + 28, H * 0.62);
      ctx.lineTo(cx + 28, H * 0.8);
      ctx.fill();
      // windows
      ctx.fillStyle = '#fde68a';
      [[-55, 0.48], [20, 0.45], [-10, 0.55], [55, 0.5]].forEach(([ox, py]) => {
        ctx.fillRect(cx + ox, H * py, 16, 22);
      });
      // path
      ctx.fillStyle = 'rgba(253, 230, 138, 0.55)';
      ctx.beginPath();
      ctx.moveTo(cx - 40, H);
      ctx.lineTo(cx - 24, H * 0.8);
      ctx.lineTo(cx + 24, H * 0.8);
      ctx.lineTo(cx + 50, H);
      ctx.fill();
    } else if (worldId === 'candy') {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#fbcfe8');
      sky.addColorStop(0.45, '#fde68a');
      sky.addColorStop(1, '#fda4af');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);
      // candy hills
      ctx.fillStyle = '#f9a8d4';
      ctx.beginPath();
      ctx.moveTo(0, H * 0.62);
      ctx.quadraticCurveTo(W * 0.25, H * 0.48, W * 0.5, H * 0.64);
      ctx.quadraticCurveTo(W * 0.75, H * 0.8, W, H * 0.58);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.fill();
      ctx.fillStyle = '#a7f3d0';
      ctx.beginPath();
      ctx.moveTo(0, H * 0.78);
      ctx.quadraticCurveTo(W * 0.4, H * 0.7, W * 0.7, H * 0.82);
      ctx.lineTo(W, H * 0.76);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.fill();
      // lollipop trees
      [[0.18, 0.55, '#f472b6'], [0.4, 0.5, '#60a5fa'], [0.72, 0.52, '#fbbf24'], [0.88, 0.58, '#c084fc']].forEach(([px, py, col]) => {
        ctx.strokeStyle = '#fef3c7';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(W * px, H * py + 70);
        ctx.lineTo(W * px, H * py);
        ctx.stroke();
        drawSoftEllipse(ctx, W * px, H * py - 10, 36, 36, col);
        drawSoftEllipse(ctx, W * px - 8, H * py - 16, 8, 8, 'rgba(255,255,255,0.45)');
      });
      // gumdrop dots
      for (let i = 0; i < 24; i++) {
        const colors = ['#fb7185', '#34d399', '#60a5fa', '#fbbf24', '#e879f9'];
        ctx.fillStyle = colors[i % colors.length];
        ctx.beginPath();
        ctx.arc((i * 79 + 30) % W, H * 0.72 + ((i * 37) % 90), 6 + (i % 3) * 2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (worldId === 'farm') {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#7dd3fc');
      sky.addColorStop(0.4, '#fef9c3');
      sky.addColorStop(1, '#86efac');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);
      drawSoftEllipse(ctx, W * 0.8, H * 0.14, 44, 44, '#fde047');
      // clouds
      [[0.2, 0.12], [0.45, 0.08]].forEach(([px, py]) => {
        drawSoftEllipse(ctx, W * px, H * py, 36, 16, 'rgba(255,255,255,0.9)');
        drawSoftEllipse(ctx, W * px + 24, H * py + 2, 28, 14, 'rgba(255,255,255,0.85)');
      });
      // field
      ctx.fillStyle = '#4d7c0f';
      ctx.fillRect(0, H * 0.62, W, H * 0.38);
      ctx.fillStyle = '#65a30d';
      for (let i = 0; i < 14; i++) {
        ctx.fillRect(i * 70, H * 0.62, 35, H * 0.38);
      }
      // barn
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(W * 0.12, H * 0.42, 150, 130);
      ctx.fillStyle = '#7f1d1d';
      ctx.beginPath();
      ctx.moveTo(W * 0.12 - 10, H * 0.42);
      ctx.lineTo(W * 0.12 + 75, H * 0.28);
      ctx.lineTo(W * 0.12 + 160, H * 0.42);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#fef3c7';
      ctx.fillRect(W * 0.12 + 55, H * 0.55, 40, 55);
      // fence
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(W * 0.4, H * 0.72);
      ctx.lineTo(W * 0.95, H * 0.72);
      ctx.moveTo(W * 0.4, H * 0.8);
      ctx.lineTo(W * 0.95, H * 0.8);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.moveTo(W * 0.42 + i * 60, H * 0.68);
        ctx.lineTo(W * 0.42 + i * 60, H * 0.84);
        ctx.stroke();
      }
      // hay
      drawSoftEllipse(ctx, W * 0.7, H * 0.78, 40, 22, '#fbbf24');
      drawSoftEllipse(ctx, W * 0.78, H * 0.8, 28, 16, '#f59e0b');
    }
  }

  function paintMagicStamp(ctx, brush, x, y) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (brush === 'stars') {
      const glyphs = ['⭐', '✨', '🌟'];
      for (let i = 0; i < 3; i++) {
        const ang = Math.random() * Math.PI * 2;
        const dist = Math.random() * 18;
        ctx.font = `${16 + Math.random() * 18}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`;
        ctx.globalAlpha = 0.7 + Math.random() * 0.3;
        ctx.fillText(glyphs[i % glyphs.length], x + Math.cos(ang) * dist, y + Math.sin(ang) * dist);
      }
    } else if (brush === 'flowers') {
      const glyphs = ['🌸', '🌼', '🌺', '🌷'];
      ctx.font = `${22 + Math.random() * 14}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`;
      ctx.fillText(glyphs[Math.floor(Math.random() * glyphs.length)], x, y);
    } else if (brush === 'snow') {
      for (let i = 0; i < 4; i++) {
        ctx.font = `${14 + Math.random() * 16}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`;
        ctx.globalAlpha = 0.65 + Math.random() * 0.35;
        ctx.fillText('❄️', x + (Math.random() - 0.5) * 24, y + (Math.random() - 0.5) * 24);
      }
    } else if (brush === 'rainbow') {
      const colors = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6'];
      colors.forEach((c, i) => {
        ctx.strokeStyle = c;
        ctx.lineWidth = 5;
        ctx.globalAlpha = 0.75;
        ctx.beginPath();
        ctx.arc(x, y + 20, 28 - i * 4, Math.PI, 0);
        ctx.stroke();
      });
    } else if (brush === 'bubbles') {
      for (let i = 0; i < 3; i++) {
        const r = 6 + Math.random() * 14;
        const bx = x + (Math.random() - 0.5) * 22;
        const by = y + (Math.random() - 0.5) * 22;
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.9)';
        ctx.fillStyle = 'rgba(125, 211, 252, 0.25)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(bx, by, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.beginPath();
        ctx.arc(bx - r * 0.3, by - r * 0.3, r * 0.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (brush === 'sparkle') {
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI * 2 * i) / 6 + Math.random();
        const len = 8 + Math.random() * 16;
        ctx.strokeStyle = `hsla(${40 + Math.random() * 40}, 95%, 65%, 0.9)`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
        ctx.stroke();
      }
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (brush === 'hearts') {
      const glyphs = ['❤️', '💕', '💗', '💖'];
      ctx.font = `${18 + Math.random() * 16}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`;
      ctx.globalAlpha = 0.75 + Math.random() * 0.25;
      ctx.fillText(glyphs[Math.floor(Math.random() * glyphs.length)], x + (Math.random() - 0.5) * 12, y);
    } else if (brush === 'fire') {
      const glyphs = ['🔥', '🧡', '✨'];
      for (let i = 0; i < 3; i++) {
        ctx.font = `${16 + Math.random() * 18}px "Apple Color Emoji","Segoe UI Emoji",sans-serif`;
        ctx.globalAlpha = 0.7 + Math.random() * 0.3;
        ctx.fillText(glyphs[i % glyphs.length], x + (Math.random() - 0.5) * 16, y - i * 8 - Math.random() * 6);
      }
    }
    ctx.restore();
  }

  function paintBrushStroke(from, to) {
    const ctx = paintCtx();
    if (!ctx || !to) return;
    const brush = state.draw.brush;
    if (!brush) return;
    if (!from) {
      paintMagicStamp(ctx, brush, to.x, to.y);
      return;
    }
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const dist = Math.hypot(dx, dy);
    const step = brush === 'rainbow' ? 28 : brush === 'sparkle' ? 10 : 16;
    const n = Math.max(1, Math.floor(dist / step));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      paintMagicStamp(ctx, brush, from.x + dx * t, from.y + dy * t);
    }
  }

  function applySky() {
    if (!el.worldSky) return;
    el.worldSky.className = 'world-sky';
    if (state.draw.time === 'night') el.worldSky.classList.add('night');
    if (state.draw.time === 'dusk') el.worldSky.classList.add('dusk');
    if (state.draw.weather && state.draw.weather !== 'clear') {
      el.worldSky.classList.add('wx-' + state.draw.weather);
    }
  }

  function rebuildFxParticles() {
    const W = el.worldFx.width;
    const H = el.worldFx.height;
    const weather = state.draw.weather;
    const list = [];
    const count =
      weather === 'clear' ? 8 :
      weather === 'magic' ? 70 :
      weather === 'storm' ? 90 :
      weather === 'snow' ? 80 :
      weather === 'wind' ? 45 :
      100;
    for (let i = 0; i < count; i++) {
      list.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 2 + Math.random() * 5,
        v: 0.8 + Math.random() * 2.8,
        drift: (Math.random() - 0.5) * 2.2,
        hue: Math.random() * 360,
        phase: Math.random() * Math.PI * 2,
        len: 14 + Math.random() * 18,
        kind: i % 3,
      });
    }
    state.draw.fxParticles = list;
    state.draw.flashUntil = 0;
  }

  function tickFx(ts) {
    const ctx = fxCtx();
    if (!ctx) return;
    const W = el.worldFx.width;
    const H = el.worldFx.height;
    ctx.clearRect(0, 0, W, H);
    const weather = state.draw.weather;
    const aliveBoost = state.draw.alive ? 1.7 : 1;
    const t = ts || performance.now();

    if (weather === 'rain') {
      ctx.fillStyle = 'rgba(30, 58, 138, 0.18)';
      ctx.fillRect(0, 0, W, H);
      state.draw.fxParticles.forEach((p) => {
        p.y += p.v * 5.5 * aliveBoost;
        p.x += p.drift * 0.8 + 0.8;
        if (p.y > H) { p.y = -20; p.x = Math.random() * W; }
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.85)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + 3, p.y + p.len);
        ctx.stroke();
      });
    } else if (weather === 'snow') {
      ctx.fillStyle = 'rgba(186, 230, 253, 0.22)';
      ctx.fillRect(0, 0, W, H);
      state.draw.fxParticles.forEach((p) => {
        p.y += p.v * 1.2 * aliveBoost;
        p.x += Math.sin(t * 0.002 + p.phase) * 1.2 + p.drift * 0.4;
        if (p.y > H) { p.y = -12; p.x = Math.random() * W; }
        ctx.fillStyle = 'rgba(255,255,255,0.95)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (p.kind === 0) {
          ctx.strokeStyle = 'rgba(224, 242, 254, 0.8)';
          ctx.lineWidth = 1.5;
          for (let a = 0; a < 3; a++) {
            const ang = a * Math.PI / 3;
            ctx.beginPath();
            ctx.moveTo(p.x - Math.cos(ang) * p.r, p.y - Math.sin(ang) * p.r);
            ctx.lineTo(p.x + Math.cos(ang) * p.r, p.y + Math.sin(ang) * p.r);
            ctx.stroke();
          }
        }
      });
    } else if (weather === 'wind') {
      ctx.fillStyle = 'rgba(253, 230, 138, 0.08)';
      ctx.fillRect(0, 0, W, H);
      state.draw.fxParticles.forEach((p) => {
        p.x += (3.5 + p.v) * aliveBoost;
        p.y += Math.sin(t * 0.004 + p.phase) * 1.4;
        if (p.x > W + 40) { p.x = -30; p.y = Math.random() * H; }
        // leaf-like dashes
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(Math.sin(t * 0.01 + p.phase));
        ctx.fillStyle = p.kind === 0 ? 'rgba(134, 239, 172, 0.85)' : 'rgba(253, 224, 71, 0.7)';
        ctx.beginPath();
        ctx.ellipse(0, 0, 10, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(p.x - 30, p.y - 8);
        ctx.quadraticCurveTo(p.x - 10, p.y, p.x + 10, p.y - 4);
        ctx.stroke();
      });
    } else if (weather === 'storm') {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.38)';
      ctx.fillRect(0, 0, W, H);
      state.draw.fxParticles.forEach((p) => {
        p.y += p.v * 7 * aliveBoost;
        p.x += 1.5 + p.drift;
        if (p.y > H) { p.y = -20; p.x = Math.random() * W; }
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.9)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + 5, p.y + p.len + 6);
        ctx.stroke();
      });
      if (!state.draw.flashUntil || t > state.draw.flashUntil) {
        if (Math.random() < 0.012 * aliveBoost) {
          state.draw.flashUntil = t + 120 + Math.random() * 80;
        }
      }
      if (state.draw.flashUntil && t < state.draw.flashUntil) {
        const alpha = 0.35 + Math.random() * 0.35;
        ctx.fillStyle = `rgba(254, 249, 195, ${alpha})`;
        ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = `rgba(253, 224, 71, ${0.7 + Math.random() * 0.3})`;
        ctx.lineWidth = 3;
        const lx = W * (0.2 + Math.random() * 0.6);
        ctx.beginPath();
        ctx.moveTo(lx, 0);
        ctx.lineTo(lx - 20, H * 0.25);
        ctx.lineTo(lx + 10, H * 0.28);
        ctx.lineTo(lx - 15, H * 0.55);
        ctx.stroke();
      }
    } else if (weather === 'magic') {
      ctx.fillStyle = 'rgba(88, 28, 135, 0.2)';
      ctx.fillRect(0, 0, W, H);
      state.draw.fxParticles.forEach((p) => {
        p.phase += 0.05 * aliveBoost;
        p.y += Math.sin(p.phase) * 0.7;
        p.x += Math.cos(p.phase * 0.7) * 0.8;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
        const glow = 0.45 + Math.sin(p.phase) * 0.35;
        ctx.fillStyle = `hsla(${p.hue}, 95%, 65%, ${glow})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + Math.sin(p.phase) * 2.2, 0, Math.PI * 2);
        ctx.fill();
        if (p.kind === 0) {
          ctx.strokeStyle = `hsla(${p.hue}, 95%, 75%, ${glow})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(p.x - 8, p.y);
          ctx.lineTo(p.x + 8, p.y);
          ctx.moveTo(p.x, p.y - 8);
          ctx.lineTo(p.x, p.y + 8);
          ctx.stroke();
        }
      });
    } else {
      // clear: soft sunny sparkles, stronger when alive
      const n = state.draw.alive ? 18 : 8;
      for (let i = 0; i < n; i++) {
        const x = (Math.sin(t * 0.001 + i * 1.3) * 0.5 + 0.5) * W;
        const y = (Math.cos(t * 0.0013 + i * 1.7) * 0.5 + 0.5) * H * 0.7;
        ctx.fillStyle = `rgba(253, 224, 71, ${0.2 + (i % 3) * 0.12})`;
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    state.draw.fxRaf = requestAnimationFrame(tickFx);
  }

  function startFxLoop() {
    if (state.draw.fxRaf) cancelAnimationFrame(state.draw.fxRaf);
    rebuildFxParticles();
    state.draw.fxRaf = requestAnimationFrame(tickFx);
  }

  function applyStickerStyle(node, s) {
    const rect = el.worldStage.getBoundingClientRect();
    const left = (s.x / el.worldPaint.width) * rect.width;
    const top = (s.y / el.worldPaint.height) * rect.height;
    node.style.left = `${left}px`;
    node.style.top = `${top}px`;
    node.style.setProperty('--rot', `${s.rot}deg`);
    node.style.setProperty('--scale', String(s.scale));
  }

  function renderStickers() {
    if (!el.worldStickers) return;
    el.worldStickers.innerHTML = '';
    state.draw.stickers.forEach((s) => {
      const node = document.createElement('button');
      node.type = 'button';
      node.className = 'world-sticker' + (s.id === state.draw.selectedId ? ' selected' : '');
      node.dataset.id = String(s.id);
      node.innerHTML = `<span class="world-sticker-face">${s.emoji}</span>`;
      applyStickerStyle(node, s);
      node.setAttribute('aria-label', 'Lipdukas');
      node.addEventListener('pointerdown', onStickerPointerDown);
      el.worldStickers.appendChild(node);
    });
    positionHandles();
  }

  function getSelectedSticker() {
    return state.draw.stickers.find((s) => s.id === state.draw.selectedId) || null;
  }

  function positionHandles() {
    const s = getSelectedSticker();
    if (!s || !el.stickerHandles || state.draw.alive) {
      if (el.stickerHandles) el.stickerHandles.classList.add('hidden');
      return;
    }
    const rect = el.worldStage.getBoundingClientRect();
    const sx = (s.x / el.worldPaint.width) * rect.width;
    const sy = (s.y / el.worldPaint.height) * rect.height;
    el.stickerHandles.classList.remove('hidden');
    el.stickerHandles.style.left = `${sx}px`;
    el.stickerHandles.style.top = `${sy}px`;
  }

  function selectSticker(id) {
    state.draw.selectedId = id;
    state.draw.placeEmoji = null;
    syncBrushUi();
    renderStickers();
    playWorldSound('tap');
  }

  function onStickerPointerDown(evt) {
    if (state.draw.alive) return;
    evt.preventDefault();
    evt.stopPropagation();
    const id = Number(evt.currentTarget.dataset.id);
    pushStickerHistory();
    selectSticker(id);
    const s = getSelectedSticker();
    if (!s) return;
    const p = stagePoint(evt);
    state.draw.drag = {
      id,
      ox: p.x - s.x,
      oy: p.y - s.y,
    };
    evt.currentTarget.classList.add('dragging');
    evt.currentTarget.setPointerCapture?.(evt.pointerId);
  }

  function addSticker(emoji, x, y) {
    pushStickerHistory();
    const s = {
      id: stickerSeq++,
      emoji,
      x: x ?? el.worldPaint.width * (0.35 + Math.random() * 0.3),
      y: y ?? el.worldPaint.height * (0.35 + Math.random() * 0.3),
      scale: 1,
      rot: (Math.random() - 0.5) * 20,
    };
    state.draw.stickers.push(s);
    state.draw.selectedId = s.id;
    state.draw.placeEmoji = null;
    renderStickers();
    playWorldSound('place');
    addStars(1);
  }

  function fillStickerBank() {
    if (!el.worldStickerBank) return;
    const world = currentWorld();
    el.worldStickerBank.innerHTML = '';
    world.stickers.forEach((emoji) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bank-sticker' + (state.draw.placeEmoji === emoji ? ' active' : '');
      btn.textContent = emoji;
      btn.setAttribute('aria-label', 'Lipdukas');
      btn.addEventListener('click', () => {
        clearBrushMode(); // sticker mode — exit brush first
        state.draw.placeEmoji = emoji;
        state.draw.selectedId = null;
        positionHandles();
        fillStickerBank();
        playWorldSound('tap');
        // quick place in center-ish for very young kids
        addSticker(emoji);
        state.draw.placeEmoji = null;
        fillStickerBank();
      });
      el.worldStickerBank.appendChild(btn);
    });
  }

  function clearBrushMode() {
    state.draw.brush = null;
    state.draw.drawing = false;
    state.draw.last = null;
    state.draw.placeEmoji = null;
    syncBrushUi();
  }

  function syncBrushUi() {
    el.worldBrushes?.querySelectorAll('.brush-btn').forEach((btn) => {
      const id = btn.dataset.brush;
      if (id === '' || btn.classList.contains('brush-clear')) {
        btn.classList.toggle('active', !state.draw.brush);
      } else {
        btn.classList.toggle('active', !!state.draw.brush && id === state.draw.brush);
      }
    });
    if (el.worldPaint) {
      el.worldPaint.style.cursor = state.draw.brush ? 'crosshair' : 'default';
    }
  }

  function syncMoodUi() {
    el.worldTime?.querySelectorAll('.mood-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.time === state.draw.time);
    });
    el.worldWeather?.querySelectorAll('.mood-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.weather === state.draw.weather);
    });
  }

  function syncWorldPicker() {
    el.worldPicker?.querySelectorAll('.world-card').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.world === state.draw.world);
    });
  }

  function switchWorld(id) {
    if (state.draw.world === id) return;
    state.draw.world = id;
    pushPaintHistory();
    pushStickerHistory();
    clearPaint();
    state.draw.stickers = [];
    state.draw.selectedId = null;
    state.draw.placeEmoji = null;
    paintWorldBackground(id);
    fillStickerBank();
    syncWorldPicker();
    renderStickers();
    playWorldSound('whoosh');
    addStars(1);
  }

  function setAlive(on) {
    state.draw.alive = on;
    el.worldStudio?.classList.toggle('alive', on);
    document.getElementById('view-draw')?.classList.toggle('alive', on);
    el.worldWake?.classList.toggle('hidden', !on);
    if (on) {
      state.draw.selectedId = null;
      positionHandles();
      playWorldSound('life');
      speakPhrase('saunu', 'Šaunu!');
      addStars(2);
    } else {
      playWorldSound('tap');
      renderStickers();
    }
  }

  function undoWorld() {
    if (state.draw.stickerHistory.length) {
      state.draw.stickers = state.draw.stickerHistory.pop() || [];
      state.draw.selectedId = null;
      renderStickers();
    }
    if (state.draw.paintHistory.length) {
      const prev = state.draw.paintHistory.pop();
      const img = new Image();
      img.onload = () => {
        clearPaint();
        paintCtx().drawImage(img, 0, 0);
      };
      img.src = prev;
    }
    playWorldSound('pop');
  }

  function clearWorld() {
    pushPaintHistory();
    pushStickerHistory();
    clearPaint();
    state.draw.stickers = [];
    state.draw.selectedId = null;
    renderStickers();
    playWorldSound('whoosh');
  }

  function saveWorld() {
    try {
      const out = document.createElement('canvas');
      out.width = el.worldBg.width;
      out.height = el.worldBg.height;
      const ctx = out.getContext('2d');
      ctx.drawImage(el.worldBg, 0, 0);
      ctx.drawImage(el.worldPaint, 0, 0);

      // draw stickers
      state.draw.stickers.forEach((s) => {
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate((s.rot * Math.PI) / 180);
        ctx.scale(s.scale, s.scale);
        ctx.font = '48px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(s.emoji, 0, 0);
        ctx.restore();
      });

      // sky / weather tint
      if (state.draw.time === 'night') {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
        ctx.fillRect(0, 0, out.width, out.height);
      } else if (state.draw.time === 'dusk') {
        const g = ctx.createLinearGradient(0, 0, 0, out.height);
        g.addColorStop(0, 'rgba(251, 146, 60, 0.22)');
        g.addColorStop(1, 'rgba(192, 132, 252, 0.08)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, out.width, out.height);
      }
      const wxTint = {
        rain: 'rgba(30, 58, 138, 0.18)',
        snow: 'rgba(186, 230, 253, 0.2)',
        wind: 'rgba(253, 230, 138, 0.08)',
        storm: 'rgba(15, 23, 42, 0.32)',
        magic: 'rgba(88, 28, 135, 0.18)',
      };
      if (wxTint[state.draw.weather]) {
        ctx.fillStyle = wxTint[state.draw.weather];
        ctx.fillRect(0, 0, out.width, out.height);
      }

      // sample fx layer
      ctx.drawImage(el.worldFx, 0, 0);

      const a = document.createElement('a');
      a.href = out.toDataURL('image/png');
      a.download = `andrejos-${state.draw.world}.png`;
      a.click();
      addStars(3);
      speakPhrase('saunu', 'Šaunu!');
      playWorldSound('life');
    } catch (_) {
      alert('Nepavyko išsaugoti piešinio.');
    }
  }

  function setupDrawUi() {
    if (!el.worldPaint || state.draw.ready) return;
    state.draw.ready = true;

    // worlds
    el.worldPicker.innerHTML = '';
    WORLDS.forEach((w) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'world-card' + (w.id === state.draw.world ? ' active' : '');
      btn.dataset.world = w.id;
      btn.innerHTML = `<span class="world-emoji">${w.emoji}</span><span class="world-name">${w.name}</span>`;
      btn.addEventListener('click', () => switchWorld(w.id));
      el.worldPicker.appendChild(btn);
    });

    // brushes — first button puts the brush away
    el.worldBrushes.innerHTML = '';
    const clearBrushBtn = document.createElement('button');
    clearBrushBtn.type = 'button';
    clearBrushBtn.className = 'brush-btn brush-clear' + (!state.draw.brush ? ' active' : '');
    clearBrushBtn.dataset.brush = '';
    clearBrushBtn.textContent = '✋';
    clearBrushBtn.setAttribute('aria-label', 'Padėti teptuką');
    clearBrushBtn.addEventListener('click', () => {
      clearBrushMode();
      playWorldSound('tap');
    });
    el.worldBrushes.appendChild(clearBrushBtn);

    BRUSHES.forEach((b) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'brush-btn' + (b.id === state.draw.brush ? ' active' : '');
      btn.dataset.brush = b.id;
      btn.textContent = b.emoji;
      btn.setAttribute('aria-label', b.id);
      btn.addEventListener('click', () => {
        if (state.draw.brush === b.id) {
          clearBrushMode();
        } else {
          state.draw.brush = b.id;
          state.draw.placeEmoji = null;
          state.draw.selectedId = null;
          state.draw.drawing = false;
          state.draw.last = null;
          positionHandles();
          fillStickerBank();
          syncBrushUi();
        }
        playWorldSound('tap');
      });
      el.worldBrushes.appendChild(btn);
    });

    // time / weather
    el.worldTime.innerHTML = '';
    TIMES.forEach((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mood-btn' + (t.id === state.draw.time ? ' active' : '');
      btn.dataset.time = t.id;
      btn.textContent = t.emoji;
      btn.addEventListener('click', () => {
        state.draw.time = t.id;
        applySky();
        syncMoodUi();
        playWorldSound('whoosh');
      });
      el.worldTime.appendChild(btn);
    });

    el.worldWeather.innerHTML = '';
    WEATHERS.forEach((w) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mood-btn' + (w.id === state.draw.weather ? ' active' : '');
      btn.dataset.weather = w.id;
      btn.textContent = w.emoji;
      btn.addEventListener('click', () => {
        state.draw.weather = w.id;
        rebuildFxParticles();
        applySky();
        syncMoodUi();
        playWorldSound('whoosh');
      });
      el.worldWeather.appendChild(btn);
    });

    fillStickerBank();

    // paint interactions
    const onDown = (evt) => {
      if (state.draw.alive) return;
      if (evt.target.closest?.('.world-sticker') || evt.target.closest?.('.sticker-handles')) return;
      evt.preventDefault();
      const p = stagePoint(evt);
      if (state.draw.placeEmoji) {
        addSticker(state.draw.placeEmoji, p.x, p.y);
        fillStickerBank();
        return;
      }
      // No brush selected → only deselect stickers, don't scribble on the world
      if (!state.draw.brush) {
        if (state.draw.selectedId != null) {
          state.draw.selectedId = null;
          positionHandles();
          renderStickers();
        }
        return;
      }
      state.draw.selectedId = null;
      positionHandles();
      renderStickers();
      pushPaintHistory();
      state.draw.drawing = true;
      state.draw.last = p;
      paintBrushStroke(null, p);
      playWorldSound('brush');
      el.worldPaint.setPointerCapture?.(evt.pointerId);
    };
    const onMove = (evt) => {
      if (state.draw.drag) {
        evt.preventDefault();
        const p = stagePoint(evt);
        const s = state.draw.stickers.find((st) => st.id === state.draw.drag.id);
        if (s) {
          s.x = Math.max(20, Math.min(el.worldPaint.width - 20, p.x - state.draw.drag.ox));
          s.y = Math.max(20, Math.min(el.worldPaint.height - 20, p.y - state.draw.drag.oy));
          const node = el.worldStickers.querySelector(`[data-id="${s.id}"]`);
          if (node) applyStickerStyle(node, s);
          positionHandles();
        }
        return;
      }
      if (!state.draw.drawing) return;
      evt.preventDefault();
      const p = stagePoint(evt);
      paintBrushStroke(state.draw.last, p);
      state.draw.last = p;
      if (Math.random() < 0.08) playWorldSound('brush');
    };
    const onUp = () => {
      if (state.draw.drag) {
        state.draw.drag = null;
        renderStickers();
      }
      state.draw.drawing = false;
      state.draw.last = null;
    };

    el.worldPaint.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);

    el.stickerGrow?.addEventListener('click', () => {
      const s = getSelectedSticker();
      if (!s) return;
      pushStickerHistory();
      s.scale = Math.min(2.4, s.scale + 0.15);
      renderStickers();
      playWorldSound('tap');
    });
    el.stickerShrink?.addEventListener('click', () => {
      const s = getSelectedSticker();
      if (!s) return;
      pushStickerHistory();
      s.scale = Math.max(0.45, s.scale - 0.15);
      renderStickers();
      playWorldSound('tap');
    });
    el.stickerSpin?.addEventListener('click', () => {
      const s = getSelectedSticker();
      if (!s) return;
      pushStickerHistory();
      s.rot = (s.rot + 25) % 360;
      renderStickers();
      playWorldSound('tap');
    });
    el.stickerTrash?.addEventListener('click', () => {
      const s = getSelectedSticker();
      if (!s) return;
      pushStickerHistory();
      state.draw.stickers = state.draw.stickers.filter((st) => st.id !== s.id);
      state.draw.selectedId = null;
      renderStickers();
      playWorldSound('pop');
    });

    el.worldUndo?.addEventListener('click', undoWorld);
    el.worldClear?.addEventListener('click', clearWorld);
    el.worldSave?.addEventListener('click', saveWorld);
    el.worldLife?.addEventListener('click', () => setAlive(true));
    el.worldWake?.addEventListener('click', () => setAlive(false));

    window.addEventListener('resize', () => {
      renderStickers();
      positionHandles();
    });

    paintWorldBackground(state.draw.world);
    applySky();
    startFxLoop();
    syncBrushUi();
    syncMoodUi();
  }

  function startDraw() {
    state.lastGame = 'draw';
    setupDrawUi();
    if (state.draw.alive) setAlive(false);
    paintWorldBackground(state.draw.world);
    applySky();
    fillStickerBank();
    renderStickers();
    syncWorldPicker();
    syncBrushUi();
    syncMoodUi();
    if (!state.draw.fxRaf) startFxLoop();
  }

  /* ——— Math race ——— */
  const RACE_ROUNDS = 8;
  // Side lanes pushed outward so lane changes feel wide
  const RACE_LANE_X = ['27%', '50%', '73%'];

  function stopRaceLoop() {
    if (state.race.raf) {
      cancelAnimationFrame(state.race.raf);
      state.race.raf = 0;
    }
    state.race.epoch += 1;
    state.race.locked = false;
  }

  function raceChoices(answer) {
    const set = new Set([answer]);
    while (set.size < 3) {
      const delta = (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * 3));
      const n = Math.max(0, Math.min(20, answer + delta));
      if (n !== answer) set.add(n);
    }
    const opts = [...set];
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    return opts;
  }

  function setRaceLane(lane, hop) {
    const next = Math.max(0, Math.min(2, lane));
    const changed = next !== state.race.lane;
    state.race.lane = next;
    if (el.raceCar) {
      el.raceCar.dataset.lane = String(state.race.lane);
      if (hop && changed) {
        el.raceCar.classList.remove('is-hop');
        void el.raceCar.offsetWidth;
        el.raceCar.classList.add('is-hop');
      }
    }
    applyRaceCarPose();
  }

  function nudgeRace(dir) {
    if (state.view !== 'race' || state.race.locked) return;
    setRaceLane(state.race.lane + dir, true);
    playTone(520 + state.race.lane * 40, 0.08, 'triangle', 0.08);
  }

  function renderRaceGates() {
    if (!el.raceGates) return;
    el.raceGates.innerHTML = '';
    state.race.options.forEach((n) => {
      const g = document.createElement('div');
      g.className = 'race-gate';
      g.textContent = String(n);
      el.raceGates.appendChild(g);
    });
  }

  function applyRaceCarPose() {
    if (!el.raceTrack) return;
    const bend = Math.sin(state.race.bendPhase) * 22;
    const laneLean = (state.race.lane - 1) * 5;
    const steer = Math.sin(state.race.bendPhase) * 12 + laneLean;
    el.raceTrack.style.setProperty('--lane-x', RACE_LANE_X[state.race.lane] || '50%');
    el.raceTrack.style.setProperty('--steer', `${steer.toFixed(1)}deg`);
    el.raceTrack.style.setProperty('--bend', String(bend.toFixed(1)));
    if (el.raceCar) el.raceCar.dataset.lane = String(state.race.lane);
  }

  function applyRaceScene() {
    const scrollPx = Math.round(state.race.scroll);
    if (el.raceTrack) {
      el.raceTrack.style.setProperty('--scroll', `${scrollPx}px`);
    }
    applyRaceCarPose();
  }

  function applyRaceGateTransform() {
    if (!el.raceGates) return;
    const y = Math.max(4, Math.min(78, state.race.gateY));
    el.raceGates.style.top = `${y}%`;
    const scale = 0.85 + (y / 100) * 0.55;
    el.raceGates.style.transform = `scale(${scale.toFixed(2)})`;
  }

  function raceGateReachedCar() {
    if (!el.raceCar || !el.raceGates) return state.race.gateY >= 52;
    if (state.race.gateY < 16) return false;
    const car = el.raceCar.getBoundingClientRect();
    const row = el.raceGates.getBoundingClientRect();
    if (row.height < 4) return state.race.gateY >= 52;
    // Fire the moment the number strip reaches the car nose (real screen overlap)
    return row.bottom >= car.top + car.height * 0.2;
  }

  function loadRaceRound() {
    const q = state.race.queue[state.race.index];
    if (!q) {
      finishRace();
      return;
    }
    state.race.locked = false;
    state.race.gateY = 6;
    // Slow start (−30%), then climb a little each lap
    const ramp = state.race.index / Math.max(1, RACE_ROUNDS - 1);
    state.race.speed = 0.038 + ramp * 0.065;
    state.race.options = raceChoices(q.answer);
    state.race.answerLane = state.race.options.indexOf(q.answer);
    if (el.raceEquation) {
      el.raceEquation.textContent = q.kind === 'add'
        ? `${q.a} + ${q.b} = ?`
        : `${q.a} − ${q.b} = ?`;
    }
    if (el.raceLaps) el.raceLaps.textContent = `${state.race.index + 1} / ${RACE_ROUNDS} RATAI`;
    if (el.raceScore) el.raceScore.textContent = String(state.stars);
    if (el.raceHint) el.raceHint.textContent = 'ŠOK Į TEISINGĄ JUOSTĄ!';
    renderRaceGates();
    setRaceLane(1, false);
    pushRecent(RECENT_MATH_KEY, mathKey(q), RECENT_MATH_MAX);
    // Race rounds stay silent: show the formula visually without TTS.
    startRaceAnim();
  }

  function startRaceAnim() {
    stopRaceLoop();
    const epoch = state.race.epoch;
    const tick = () => {
      if (state.view !== 'race' || epoch !== state.race.epoch) return;
      const ramp = state.race.index / Math.max(1, RACE_ROUNDS - 1);
      // Road scroll: slow start, eases up across laps + slightly within the approach
      const approach = 1 + Math.min(0.35, state.race.gateY / 180);
      state.race.scroll += (2.1 + ramp * 2.4) * approach;
      state.race.bendPhase += 0.016 + ramp * 0.01;
      applyRaceScene();
      if (!state.race.locked) {
        state.race.gateY += state.race.speed * 1.05 * approach;
        applyRaceGateTransform();
        if (raceGateReachedCar()) {
          resolveRaceHit();
          return;
        }
      }
      state.race.raf = requestAnimationFrame(tick);
    };
    applyRaceGateTransform();
    applyRaceScene();
    state.race.raf = requestAnimationFrame(tick);
  }

  function resolveRaceHit() {
    if (state.race.locked) return;
    state.race.locked = true;
    const ok = state.race.lane === state.race.answerLane;
    const gates = el.raceGates?.querySelectorAll('.race-gate');
    gates?.forEach((g, i) => {
      const correct = i === state.race.answerLane;
      const chosen = i === state.race.lane;
      g.classList.toggle('is-correct-flash', correct);
      g.classList.toggle('is-wrong-flash', !ok && chosen);
      g.classList.toggle('is-dim', !correct && !(chosen && !ok));
    });
    // Pin numbers at the car so the color change reads as “on impact”
    applyRaceGateTransform();
    if (el.raceTrack) {
      el.raceTrack.classList.remove('is-hit-ok', 'is-hit-bad');
      void el.raceTrack.offsetWidth;
      el.raceTrack.classList.add(ok ? 'is-hit-ok' : 'is-hit-bad');
    }
    if (el.raceCar) {
      el.raceCar.classList.remove('is-bump-ok', 'is-bump-bad', 'is-bump');
      void el.raceCar.offsetWidth;
      el.raceCar.classList.add(ok ? 'is-bump-ok' : 'is-bump-bad');
    }
    // Keep scenery scrolling gently during feedback (numbers stay put)
    const epoch = state.race.epoch;
    const keepScroll = () => {
      if (state.view !== 'race' || epoch !== state.race.epoch || !state.race.locked) return;
      state.race.scroll += 2.2;
      state.race.bendPhase += 0.016;
      applyRaceScene();
      state.race.raf = requestAnimationFrame(keepScroll);
    };
    state.race.raf = requestAnimationFrame(keepScroll);

    if (ok) {
      state.race.correct += 1;
      addStars(1);
      if (el.raceScore) el.raceScore.textContent = String(state.stars);
      const p = PRAISE[praiseIdx % PRAISE.length];
      praiseIdx += 1;
      if (el.raceHint) {
        el.raceHint.classList.remove('is-bad');
        el.raceHint.classList.add('is-ok');
        el.raceHint.textContent = p.show;
      }
      playTone(660, 0.18, 'triangle', 0.14);
      playTone(880, 0.22, 'sine', 0.1);
      // Always speak praise (clip + browser fallback)
      speakPhrase(p.id, p.say);
    } else {
      if (el.raceHint) {
        el.raceHint.classList.remove('is-ok');
        el.raceHint.classList.add('is-bad');
        el.raceHint.textContent = 'BANDYK DAR KARTĄ!';
      }
      playTone(180, 0.25, 'sawtooth', 0.08);
      speakPhrase('bandyk', 'Bandyk dar kartą!');
    }
    setTimeout(() => {
      if (state.view !== 'race') return;
      if (el.raceTrack) el.raceTrack.classList.remove('is-hit-ok', 'is-hit-bad');
      if (el.raceCar) el.raceCar.classList.remove('is-bump-ok', 'is-bump-bad');
      if (el.raceHint) el.raceHint.classList.remove('is-ok', 'is-bad');
      state.race.index += 1;
      if (state.race.index >= RACE_ROUNDS) finishRace();
      else loadRaceRound();
    }, ok ? 1700 : 1900);
  }

  function finishRace() {
    stopRaceLoop();
    const earned = state.race.correct;
    const win = earned >= RACE_ROUNDS - 2;
    showOverlay(
      win ? 'ČEMPIONĖ LENKTYNĖSE!' : 'ŠAUNU!',
      `PRAVAŽIAVAI TEISINGAI: ${earned} IŠ ${RACE_ROUNDS}.`,
      Math.min(5, Math.max(1, earned))
    );
    if (win) speakPhrase('cempione', 'Čempionė!');
    else speakPhrase('saunu', 'Šaunu!');
  }

  function setupRaceUi() {
    if (state.race.ready) return;
    state.race.ready = true;
    el.raceLeft?.addEventListener('click', (e) => {
      e.stopPropagation();
      nudgeRace(-1);
    });
    el.raceRight?.addEventListener('click', (e) => {
      e.stopPropagation();
      nudgeRace(1);
    });
    el.raceTrack?.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.race-steer')) return;
      const rect = el.raceTrack.getBoundingClientRect();
      const x = e.clientX - rect.left;
      nudgeRace(x < rect.width / 2 ? -1 : 1);
    });
    window.addEventListener('keydown', (e) => {
      if (state.view !== 'race') return;
      if (e.key === 'ArrowLeft' || e.key === 'a') {
        e.preventDefault();
        nudgeRace(-1);
      } else if (e.key === 'ArrowRight' || e.key === 'd') {
        e.preventDefault();
        nudgeRace(1);
      }
    });
  }

  function startRace() {
    setupRaceUi();
    stopRaceLoop();
    state.lastGame = 'race';
    state.race.queue = makeMathQueue(RACE_ROUNDS, true);
    state.race.index = 0;
    state.race.correct = 0;
    state.race.scroll = 0;
    state.race.bendPhase = 0;
    setRaceLane(1, false);
    loadRaceRound();
  }

  /* ——— Math ——— */
  function startMath() {
    state.math.queue = makeMathQueue(MATH_ROUNDS);
    state.math.index = 0;
    state.math.correct = 0;
    state.math.locked = false;
    state.lastGame = 'math';
    buildNumberPad();
    loadMathRound();
  }

  function buildNumberPad() {
    el.mathPad.innerHTML = '';
    for (let n = 0; n <= 20; n++) {
      if (n > 20) break;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'num-btn';
      btn.textContent = String(n);
      btn.dataset.n = String(n);
      btn.addEventListener('click', () => onMathAnswer(n, btn));
      el.mathPad.appendChild(btn);
      if (n === 20) break;
    }
    // 0..20 = 21 buttons; grid is 5 cols — fine
  }

  function loadMathRound() {
    const q = state.math.queue[state.math.index];
    state.math.answer = q.answer;
    state.math.locked = false;
    el.mathFeedback.hidden = true;
    el.mathFeedback.textContent = '';
    el.mathRound.textContent = `${state.math.index + 1} / ${MATH_ROUNDS}`;
    el.mathProgress.style.width = `${(state.math.index / MATH_ROUNDS) * 100}%`;
    el.mathPad.querySelectorAll('.num-btn').forEach((b) => {
      b.classList.remove('correct-flash', 'wrong-flash');
      b.disabled = false;
    });

    pushRecent(RECENT_MATH_KEY, mathKey(q), RECENT_MATH_MAX);
    el.mathPrompt.textContent = 'PASIRINK TEISINGĄ ATSAKYMĄ';
    el.mathEquation.textContent = q.kind === 'add'
      ? `${q.a} + ${q.b} = ?`
      : `${q.a} − ${q.b} = ?`;
    renderOrchard(q.a, q.b, q.kind);
  }

  function renderOrchard(a, b, kind) {
    el.mathOrchard.innerHTML = '';
    const total = kind === 'add' ? a + b : a;
    for (let i = 0; i < total; i++) {
      const span = document.createElement('span');
      span.className = 'apple';
      span.textContent = '🍎';
      span.style.animationDelay = `${i * 0.03}s`;
      if (kind === 'add' && i >= a) span.classList.add('added');
      if (kind === 'sub' && i >= a - b) span.classList.add('gone');
      el.mathOrchard.appendChild(span);
    }
  }

  function onMathAnswer(n, btn) {
    if (state.math.locked) return;
    state.math.locked = true;
    const ok = n === state.math.answer;
    if (ok) {
      btn.classList.add('correct-flash');
      el.mathFeedback.hidden = false;
      el.mathFeedback.className = 'feedback ok';
      el.mathFeedback.textContent = celebrate();
      state.math.correct += 1;
      addStars(1);
      el.mathProgress.style.width = `${((state.math.index + 1) / MATH_ROUNDS) * 100}%`;
      setTimeout(() => {
        if (state.math.index + 1 >= MATH_ROUNDS) finishMath();
        else {
          state.math.index += 1;
          loadMathRound();
        }
      }, 1400);
    } else {
      btn.classList.add('wrong-flash');
      el.mathFeedback.hidden = false;
      el.mathFeedback.className = 'feedback bad';
      el.mathFeedback.textContent = 'NE TAIP — BANDYK VĖL';
      speakPhrase('bandyk', 'Bandyk dar kartą');
      setTimeout(() => {
        btn.classList.remove('wrong-flash');
        state.math.locked = false;
        el.mathFeedback.hidden = true;
      }, 900);
    }
  }

  function finishMath() {
    const earned = state.math.correct;
    const win = earned >= MATH_ROUNDS - 1;
    showOverlay(
      win ? 'ČEMPIONĖ!' : 'PUIKU!',
      `ŠAUNU: ${earned} IŠ ${MATH_ROUNDS}.`,
      Math.min(5, Math.max(1, earned))
    );
    speakPhrase(win ? 'cempione' : 'puiku', win ? 'Čempionė!' : 'Puiku!');
  }

  /* ——— Music orchestra ——— */
  const MUSIC_ROUNDS = 8;
  const MUSIC_PADS = [
    { id: 0, emoji: '🐱', label: 'KATĖ', freq: 261.63, color: '#fda4af' },
    { id: 1, emoji: '🐶', label: 'ŠUO', freq: 293.66, color: '#fdba74' },
    { id: 2, emoji: '🐸', label: 'VARLĖ', freq: 329.63, color: '#86efac' },
    { id: 3, emoji: '🐤', label: 'VIŠČIUKAS', freq: 392.0, color: '#fde047' },
    { id: 4, emoji: '🐰', label: 'ZUIKIS', freq: 440.0, color: '#93c5fd' },
    { id: 5, emoji: '🦄', label: 'VIENARAGIS', freq: 523.25, color: '#d8b4fe' },
  ];

  function stopMusicTimers() {
    state.music.timers.forEach((id) => clearTimeout(id));
    state.music.timers = [];
    state.music.playingDemo = false;
    el.musicPads?.classList.remove('demoing');
    el.musicPads?.querySelectorAll('.music-pad.pulse').forEach((btn) => {
      btn.classList.remove('pulse');
    });
  }

  function musicLater(fn, ms) {
    const id = setTimeout(fn, ms);
    state.music.timers.push(id);
    return id;
  }

  function playMusicNote(padIndex, visual) {
    const pad = MUSIC_PADS[padIndex];
    if (!pad) return;
    playTone(pad.freq, 0.42, 'triangle', 0.28);
    playTone(pad.freq * 2, 0.28, 'sine', 0.1);
    playTone(pad.freq * 0.5, 0.35, 'sine', 0.06);
    if (visual) pulseMusicPad(padIndex);
  }

  function pulseMusicPad(padIndex, holdMs) {
    const btn = el.musicPads?.querySelector(`[data-pad="${padIndex}"]`);
    if (!btn) return;
    btn.classList.remove('pulse');
    void btn.offsetWidth;
    btn.classList.add('pulse');
    setTimeout(() => btn.classList.remove('pulse'), holdMs || 520);
  }

  function setMusicPrompt(text) {
    if (el.musicPrompt) el.musicPrompt.textContent = text;
  }

  function setMusicFeedback(text, show) {
    if (!el.musicFeedback) return;
    if (!show) {
      el.musicFeedback.hidden = true;
      el.musicFeedback.textContent = '';
      return;
    }
    el.musicFeedback.hidden = false;
    el.musicFeedback.textContent = text;
  }

  function setMusicPadsEnabled(on) {
    el.musicPads?.querySelectorAll('.music-pad').forEach((btn) => {
      btn.disabled = !on;
    });
  }

  function updateMusicProgress() {
    const round = Math.min(state.music.round + 1, MUSIC_ROUNDS);
    if (el.musicRound) el.musicRound.textContent = `${round} / ${MUSIC_ROUNDS}`;
    if (el.musicProgress) {
      el.musicProgress.style.width = `${(state.music.round / MUSIC_ROUNDS) * 100}%`;
    }
  }

  function renderMusicPads() {
    if (!el.musicPads) return;
    el.musicPads.innerHTML = '';
    MUSIC_PADS.forEach((pad) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'music-pad';
      btn.dataset.pad = String(pad.id);
      btn.style.background = `radial-gradient(circle at 30% 25%, #fff8, ${pad.color} 55%, ${pad.color})`;
      btn.setAttribute('aria-label', pad.label);
      btn.innerHTML = `<span class="pad-emoji" aria-hidden="true">${pad.emoji}</span><span class="pad-label">${pad.label}</span>`;
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        onMusicPad(pad.id);
      });
      el.musicPads.appendChild(btn);
    });
  }

  function setMusicMode(mode) {
    state.music.mode = mode === 'echo' ? 'echo' : 'free';
    el.musicModeFree?.classList.toggle('active', state.music.mode === 'free');
    el.musicModeEcho?.classList.toggle('active', state.music.mode === 'echo');
    el.musicProgressRow?.classList.toggle('hidden', state.music.mode !== 'echo');
    el.musicListen?.classList.toggle('hidden', state.music.mode !== 'echo');
    stopMusicTimers();
    setMusicFeedback('', false);
    if (state.music.mode === 'free') {
      state.music.locked = false;
      state.music.playingDemo = false;
      setMusicPadsEnabled(true);
      setMusicPrompt('PASPAUSK ŽVĖRELIUS IR GROK!');
    } else {
      startMusicEcho();
    }
  }

  function startMusic() {
    state.lastGame = 'music';
    setupMusicUi();
    stopMusicTimers();
    setMusicMode(state.music.mode || 'free');
  }

  function setupMusicUi() {
    if (state.music.ready) return;
    state.music.ready = true;
    renderMusicPads();
    el.musicModeFree?.addEventListener('click', () => setMusicMode('free'));
    el.musicModeEcho?.addEventListener('click', () => setMusicMode('echo'));
    el.musicListen?.addEventListener('click', () => {
      if (state.music.mode !== 'echo' || state.music.playingDemo) return;
      replayMusicSequence();
    });
  }

  function sequenceLengthForRound(round) {
    return Math.min(2 + Math.floor(round / 2), 5);
  }

  function startMusicEcho() {
    stopMusicTimers();
    state.music.round = 0;
    state.music.correct = 0;
    state.music.sequence = [];
    state.music.input = [];
    state.music.locked = true;
    updateMusicProgress();
    setMusicFeedback('', false);
    setMusicPrompt('KLAUSYK MELODIJOS...');
    musicLater(() => beginMusicRound(), 450);
  }

  function beginMusicRound() {
    if (state.view !== 'music' || state.music.mode !== 'echo') return;
    const len = sequenceLengthForRound(state.music.round);
    state.music.sequence = [];
    for (let i = 0; i < len; i += 1) {
      state.music.sequence.push(Math.floor(Math.random() * MUSIC_PADS.length));
    }
    state.music.input = [];
    updateMusicProgress();
    replayMusicSequence();
  }

  function replayMusicSequence() {
    if (state.view !== 'music' || state.music.mode !== 'echo') return;
    stopMusicTimers();
    state.music.playingDemo = true;
    state.music.locked = true;
    state.music.input = [];
    setMusicPadsEnabled(false);
    setMusicFeedback('', false);
    setMusicPrompt('KLAUSYK...');
    el.musicPads?.classList.add('demoing');
    const seq = state.music.sequence;
    const startDelay = 700;
    const stepMs = 1100;
    const holdMs = 650;
    seq.forEach((padIndex, i) => {
      musicLater(() => {
        if (state.view !== 'music') return;
        playTone(MUSIC_PADS[padIndex].freq, 0.6, 'triangle', 0.3);
        playTone(MUSIC_PADS[padIndex].freq * 2, 0.35, 'sine', 0.11);
        playTone(MUSIC_PADS[padIndex].freq * 0.5, 0.4, 'sine', 0.07);
        pulseMusicPad(padIndex, holdMs);
      }, startDelay + i * stepMs);
    });
    musicLater(() => {
      if (state.view !== 'music' || state.music.mode !== 'echo') return;
      el.musicPads?.classList.remove('demoing');
      state.music.playingDemo = false;
      state.music.locked = false;
      setMusicPadsEnabled(true);
      setMusicPrompt('DABAR TU! KARTOK.');
    }, startDelay + seq.length * stepMs + 280);
  }

  function onMusicPad(padIndex) {
    ensureAudio();
    if (state.music.mode === 'free') {
      playMusicNote(padIndex, true);
      return;
    }
    if (state.music.locked || state.music.playingDemo) return;
    playMusicNote(padIndex, true);
    state.music.input.push(padIndex);
    const step = state.music.input.length - 1;
    const expected = state.music.sequence[step];
    if (padIndex !== expected) {
      state.music.locked = true;
      setMusicPadsEnabled(false);
      setMusicFeedback('BANDYK DAR KARTĄ', true);
      setMusicPrompt('OOPS — KLAUSYK IŠ NAUJO');
      speakPhrase('bandyk', 'Bandyk dar kartą!');
      musicLater(() => {
        setMusicFeedback('', false);
        replayMusicSequence();
      }, 900);
      return;
    }
    if (state.music.input.length === state.music.sequence.length) {
      state.music.locked = true;
      setMusicPadsEnabled(false);
      state.music.correct += 1;
      state.music.round += 1;
      addStars(1);
      const show = celebrate();
      setMusicFeedback(show || 'ŠAUNU!', true);
      updateMusicProgress();
      if (state.music.round >= MUSIC_ROUNDS) {
        musicLater(() => finishMusic(), 700);
        return;
      }
      musicLater(() => {
        setMusicFeedback('', false);
        beginMusicRound();
      }, 850);
    }
  }

  function finishMusic() {
    const earned = state.music.correct;
    const win = earned >= MUSIC_ROUNDS - 1;
    showOverlay(
      win ? 'ORKESTRO ŽVAIGŽDĖ!' : 'PUIKU!',
      `ŠAUNU: ${earned} IŠ ${MUSIC_ROUNDS} MELODIJŲ.`,
      Math.min(5, Math.max(1, earned))
    );
    speakPhrase(win ? 'cempione' : 'puiku', win ? 'Čempionė!' : 'Puiku!');
  }

  /* ——— Dragon pet (tamagotchi) ——— */
  const PET_KEY = 'andrejai-dragon';
  const PET_EGG_SRC = '../assets/pet/pet-egg.jpg';
  const PET_DRAGON_SRC = '../assets/pet/pet-dragon.jpg';
  const PET_CARE_TO_GROW = 12;

  function defaultPet() {
    return {
      stage: 'egg',
      hatch: 0,
      hunger: 80,
      joy: 80,
      energy: 80,
      care: 0,
      sleeping: false,
      lastTick: Date.now(),
    };
  }

  function loadPet() {
    try {
      const raw = localStorage.getItem(PET_KEY);
      if (!raw) return defaultPet();
      const data = JSON.parse(raw);
      return { ...defaultPet(), ...data };
    } catch (_) {
      return defaultPet();
    }
  }

  function savePet() {
    const p = state.pet;
    localStorage.setItem(PET_KEY, JSON.stringify({
      stage: p.stage,
      hatch: p.hatch,
      hunger: Math.round(p.hunger),
      joy: Math.round(p.joy),
      energy: Math.round(p.energy),
      care: p.care,
      sleeping: p.sleeping,
      lastTick: Date.now(),
    }));
  }

  function clampPet(n) {
    return Math.max(0, Math.min(100, n));
  }

  function stopPetLoop() {
    if (state.pet.tickTimer) clearInterval(state.pet.tickTimer);
    state.pet.tickTimer = 0;
    if (state.pet.bubbleTimer) clearTimeout(state.pet.bubbleTimer);
    if (state.pet.fxTimer) clearTimeout(state.pet.fxTimer);
    savePet();
  }

  function showPetBubble(text) {
    if (!el.petBubble) return;
    el.petBubble.textContent = text;
    el.petBubble.classList.remove('hidden');
    if (state.pet.bubbleTimer) clearTimeout(state.pet.bubbleTimer);
    state.pet.bubbleTimer = setTimeout(() => {
      el.petBubble.classList.add('hidden');
    }, 2200);
  }

  function showPetFx(emoji) {
    if (!el.petFx) return;
    el.petFx.textContent = emoji;
    el.petFx.classList.add('show');
    if (state.pet.fxTimer) clearTimeout(state.pet.fxTimer);
    state.pet.fxTimer = setTimeout(() => el.petFx.classList.remove('show'), 900);
  }

  function applyPetDecay() {
    const p = state.pet;
    if (p.stage === 'egg' || p.stage === 'hatch') return;
    const now = Date.now();
    const minutes = Math.min(180, (now - (p.lastTick || now)) / 60000);
    p.lastTick = now;
    if (minutes < 0.2) return;
    const rate = p.sleeping ? 0.35 : 1;
    p.hunger = clampPet(p.hunger - minutes * 1.1 * rate);
    p.joy = clampPet(p.joy - minutes * 0.9 * rate);
    if (p.sleeping) p.energy = clampPet(p.energy + minutes * 4);
    else p.energy = clampPet(p.energy - minutes * 0.8);
    if (p.sleeping && p.energy >= 92) p.sleeping = false;
  }

  function petMoodClass() {
    const p = state.pet;
    if (p.stage === 'egg') return 'egg';
    if (p.stage === 'hatch') return 'hatching';
    const parts = [];
    if (p.stage === 'big') parts.push('big');
    if (p.sleeping) parts.push('sleeping');
    else if (p.joy < 35 || p.hunger < 30) parts.push('sad');
    else if (p.joy > 75 && p.hunger > 60) parts.push('happy');
    return parts.join(' ');
  }

  function petNeedLine() {
    const p = state.pet;
    if (p.stage === 'egg') return 'ŠILDYK KIAUŠINĮ — JIS JUDES!';
    if (p.stage === 'hatch') return 'IŠSIRITA...';
    if (p.sleeping) return 'MIEGA... PABUSK ARBA PALAUK';
    if (p.hunger < 35) return 'ALKANA! DUOK MAISTO';
    if (p.energy < 30) return 'PAVARGO — NORI MIEGOTI';
    if (p.joy < 35) return 'LIŪDNA — PAŽAISK ARBA APKABINK';
    if (p.stage === 'big') return 'DIDELIS DRAKONIUKAS MYLI TAVE!';
    if (p.care >= PET_CARE_TO_GROW - 2) return 'GREITAI UŽAUGS...';
    return 'LAIMINGAS DRAKONIUKAS!';
  }

  function renderPet() {
    const p = state.pet;
    if (el.petArt) {
      el.petArt.src = (p.stage === 'egg' || p.stage === 'hatch') ? PET_EGG_SRC : PET_DRAGON_SRC;
    }
    if (el.petCreature) {
      el.petCreature.className = `pet-creature ${petMoodClass()}`;
      el.petCreature.setAttribute(
        'aria-label',
        p.stage === 'egg' || p.stage === 'hatch' ? 'KIAUŠINIS' : 'DRAKONIUKAS'
      );
    }
    const egg = p.stage === 'egg' || p.stage === 'hatch';
    if (el.petMeters) el.petMeters.hidden = egg;
    if (el.petHatchBar) el.petHatchBar.classList.toggle('hidden', !egg);
    if (el.petHatchFill) el.petHatchFill.style.width = `${clampPet(p.hatch)}%`;
    if (el.petHunger) el.petHunger.style.width = `${clampPet(p.hunger)}%`;
    if (el.petJoy) el.petJoy.style.width = `${clampPet(p.joy)}%`;
    if (el.petEnergy) el.petEnergy.style.width = `${clampPet(p.energy)}%`;
    if (el.petPrompt) {
      el.petPrompt.textContent = egg
        ? 'ŠILDYK KIAUŠINĮ, KOL IŠSIRIS DRAKONIUKAS'
        : 'RŪPINKIS DRAKONIUKU KIEKVIENĄ DIENĄ';
    }
    if (el.petStatus) el.petStatus.textContent = petNeedLine();
    renderPetActions();
  }

  function renderPetActions() {
    if (!el.petActions) return;
    const p = state.pet;
    el.petActions.innerHTML = '';
    let actions;
    if (p.stage === 'egg' || p.stage === 'hatch') {
      actions = [
        { id: 'warm', emoji: '🔥', label: 'ŠILDYK' },
        { id: 'tap', emoji: '👆', label: 'PAGLOSTYK' },
        { id: 'sing', emoji: '🎵', label: 'PADAINUOK' },
      ];
    } else {
      actions = [
        { id: 'feed', emoji: '🍎', label: 'MAITINK' },
        { id: 'play', emoji: '🎾', label: 'ŽAISK' },
        { id: 'hug', emoji: '🤗', label: 'APKABINK' },
        { id: 'sleep', emoji: '😴', label: p.sleeping ? 'PABUDINK' : 'MIEGOTI' },
        { id: 'clean', emoji: '🫧', label: 'IŠMAUDYK' },
        { id: 'treat', emoji: '🍪', label: 'SKANUKAS' },
      ];
    }
    actions.forEach((act) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pet-action';
      btn.dataset.petAct = act.id;
      btn.disabled = state.pet.busy || p.stage === 'hatch';
      btn.innerHTML = `<span class="act-emoji" aria-hidden="true">${act.emoji}</span><span>${act.label}</span>`;
      btn.addEventListener('click', () => doPetAction(act.id));
      el.petActions.appendChild(btn);
    });
  }

  function growPetIfReady() {
    const p = state.pet;
    if (p.stage === 'baby' && p.care >= PET_CARE_TO_GROW) {
      p.stage = 'big';
      showPetBubble('UŽAUGAVAU!');
      showPetFx('✨');
      celebrate();
      addStars(5);
      playWorldSound('life');
    }
  }

  function hatchDragon() {
    const p = state.pet;
    p.stage = 'hatch';
    p.busy = true;
    renderPet();
    showPetBubble('TREŠK...');
    playWorldSound('whoosh');
    setTimeout(() => {
      p.stage = 'baby';
      p.hatch = 100;
      p.hunger = 70;
      p.joy = 85;
      p.energy = 80;
      p.sleeping = false;
      p.busy = false;
      showPetBubble('LABAS!');
      showPetFx('🐉');
      celebrate();
      addStars(5);
      playWorldSound('life');
      speakPhrase('valio', 'Valio!');
      savePet();
      renderPet();
    }, 1600);
  }

  function doPetAction(id) {
    const p = state.pet;
    if (p.busy) return;
    ensureAudio();

    if (p.stage === 'egg') {
      const boost = id === 'warm' ? 14 : id === 'sing' ? 10 : 8;
      p.hatch = clampPet(p.hatch + boost + Math.random() * 4);
      showPetFx(id === 'warm' ? '🔥' : id === 'sing' ? '🎵' : '✨');
      showPetBubble(p.hatch > 70 ? 'JUDU!' : 'MMM...');
      playWorldSound('tap');
      if (p.hatch >= 100) hatchDragon();
      else {
        savePet();
        renderPet();
      }
      return;
    }

    if (p.stage === 'hatch') return;

    if (p.sleeping && id !== 'sleep') {
      showPetBubble('MIEGA...');
      showPetFx('💤');
      return;
    }

    p.busy = true;
    if (id === 'feed') {
      p.hunger = clampPet(p.hunger + 28);
      p.joy = clampPet(p.joy + 6);
      p.care += 1;
      showPetFx('🍎');
      showPetBubble('SKANU!');
      playWorldSound('place');
      addStars(1);
      celebrate();
    } else if (id === 'play') {
      if (p.energy < 18) {
        showPetBubble('PER PAVARGĘS...');
        showPetFx('😮‍💨');
        p.busy = false;
        renderPet();
        return;
      }
      p.joy = clampPet(p.joy + 24);
      p.energy = clampPet(p.energy - 12);
      p.hunger = clampPet(p.hunger - 6);
      p.care += 1;
      showPetFx('🎾');
      showPetBubble('HUHU!');
      playWorldSound('life');
      addStars(1);
      celebrate();
    } else if (id === 'hug') {
      p.joy = clampPet(p.joy + 18);
      p.care += 1;
      showPetFx('💗');
      showPetBubble('MYLIU!');
      playWorldSound('place');
      addStars(1);
      celebrate();
    } else if (id === 'sleep') {
      if (p.sleeping) {
        p.sleeping = false;
        showPetBubble('LABAS IŠ NAUJO!');
        showPetFx('☀️');
        playWorldSound('tap');
      } else {
        p.sleeping = true;
        showPetBubble('MIEGU...');
        showPetFx('💤');
        playWorldSound('whoosh');
      }
    } else if (id === 'clean') {
      p.joy = clampPet(p.joy + 12);
      p.energy = clampPet(p.energy + 4);
      p.care += 1;
      showPetFx('🫧');
      showPetBubble('ŠVARUS!');
      playWorldSound('tap');
      addStars(1);
    } else if (id === 'treat') {
      p.hunger = clampPet(p.hunger + 14);
      p.joy = clampPet(p.joy + 16);
      p.care += 1;
      showPetFx('🍪');
      showPetBubble('MMM!');
      playWorldSound('place');
      addStars(1);
      celebrate();
    }

    growPetIfReady();
    savePet();
    renderPet();
    setTimeout(() => {
      p.busy = false;
      renderPet();
    }, 500);
  }

  function onPetCreatureTap() {
    const p = state.pet;
    if (p.stage === 'egg') doPetAction('tap');
    else if (p.stage !== 'hatch') {
      showPetFx(p.sleeping ? '💤' : '💗');
      showPetBubble(p.sleeping ? 'Zzz...' : 'HI!');
      playWorldSound('tap');
      if (!p.sleeping) {
        p.joy = clampPet(p.joy + 3);
        savePet();
        renderPet();
      }
    }
  }

  function startPet() {
    state.lastGame = 'pet';
    const saved = loadPet();
    Object.assign(state.pet, saved, { busy: false, ready: state.pet.ready });
    applyPetDecay();
    setupPetUi();
    renderPet();
    stopPetLoop();
    state.pet.tickTimer = setInterval(() => {
      if (state.view !== 'pet') return;
      const p = state.pet;
      if (p.stage === 'egg' || p.stage === 'hatch') return;
      if (p.sleeping) {
        p.energy = clampPet(p.energy + 3);
        p.hunger = clampPet(p.hunger - 0.4);
        if (p.energy >= 92) p.sleeping = false;
      } else {
        p.hunger = clampPet(p.hunger - 0.8);
        p.joy = clampPet(p.joy - 0.6);
        p.energy = clampPet(p.energy - 0.5);
      }
      p.lastTick = Date.now();
      savePet();
      renderPet();
    }, 15000);
  }

  function setupPetUi() {
    if (state.pet.ready) return;
    state.pet.ready = true;
    el.petCreature?.addEventListener('click', onPetCreatureTap);
  }

  /* ——— Memory matching (Nat Geo style) ——— */
  const MEMORY_ANIMALS = [
    { id: 'cat', emoji: '🐱' },
    { id: 'dog', emoji: '🐶' },
    { id: 'frog', emoji: '🐸' },
    { id: 'bird', emoji: '🐦' },
    { id: 'fish', emoji: '🐟' },
    { id: 'bunny', emoji: '🐰' },
    { id: 'bear', emoji: '🐻' },
    { id: 'fox', emoji: '🦊' },
  ];

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startMemory() {
    state.lastGame = 'memory';
    const picks = shuffle(MEMORY_ANIMALS).slice(0, 6);
    const deck = shuffle(picks.concat(picks).map((item, i) => ({
      ...item,
      key: `${item.id}-${i}`,
      matched: false,
    })));
    state.memory.cards = deck;
    state.memory.flipped = [];
    state.memory.matched = 0;
    state.memory.locked = false;
    state.memory.pairs = picks.length;
    if (el.memoryPrompt) el.memoryPrompt.textContent = 'ATVERK DVI KORTELES IR RASK PORĄ';
    if (el.memoryFeedback) el.memoryFeedback.hidden = true;
    updateMemoryProgress();
    renderMemoryGrid();
  }

  function updateMemoryProgress() {
    const total = state.memory.pairs;
    const done = state.memory.matched;
    if (el.memoryRound) el.memoryRound.textContent = `${done} / ${total}`;
    if (el.memoryProgress) el.memoryProgress.style.width = `${(done / total) * 100}%`;
  }

  function renderMemoryGrid() {
    if (!el.memoryGrid) return;
    el.memoryGrid.innerHTML = '';
    state.memory.cards.forEach((card, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'memory-card';
      if (card.matched) btn.classList.add('matched');
      if (state.memory.flipped.includes(index) || card.matched) btn.classList.add('flipped');
      btn.disabled = card.matched || state.memory.locked;
      btn.setAttribute('aria-label', card.matched ? card.emoji : 'KORTELĖ');
      btn.innerHTML = `<span class="card-back" aria-hidden="true">?</span><span class="card-face" aria-hidden="true">${card.emoji}</span>`;
      btn.addEventListener('click', () => onMemoryCard(index));
      el.memoryGrid.appendChild(btn);
    });
  }

  function onMemoryCard(index) {
    const m = state.memory;
    const card = m.cards[index];
    if (!card || card.matched || m.locked || m.flipped.includes(index)) return;
    if (m.flipped.length >= 2) return;
    ensureAudio();
    playWorldSound('tap');
    m.flipped.push(index);
    renderMemoryGrid();
    if (m.flipped.length < 2) return;

    m.locked = true;
    const [a, b] = m.flipped;
    const cardA = m.cards[a];
    const cardB = m.cards[b];
    if (cardA.id === cardB.id) {
      cardA.matched = true;
      cardB.matched = true;
      m.matched += 1;
      m.flipped = [];
      m.locked = false;
      addStars(1);
      const show = celebrate();
      if (el.memoryFeedback) {
        el.memoryFeedback.hidden = false;
        el.memoryFeedback.textContent = show || 'PORA!';
      }
      playWorldSound('place');
      updateMemoryProgress();
      renderMemoryGrid();
      if (m.matched >= m.pairs) {
        setTimeout(() => finishMemory(), 700);
      } else {
        setTimeout(() => {
          if (el.memoryFeedback) el.memoryFeedback.hidden = true;
        }, 700);
      }
    } else {
      if (el.memoryFeedback) {
        el.memoryFeedback.hidden = false;
        el.memoryFeedback.textContent = 'BANDYK DAR';
      }
      playWorldSound('pop');
      setTimeout(() => {
        el.memoryGrid?.querySelectorAll('.memory-card').forEach((node, i) => {
          if (i === a || i === b) node.classList.add('miss');
        });
      }, 40);
      setTimeout(() => {
        m.flipped = [];
        m.locked = false;
        if (el.memoryFeedback) el.memoryFeedback.hidden = true;
        renderMemoryGrid();
      }, 850);
    }
  }

  function finishMemory() {
    showOverlay('ATMINTIES ČEMPIONĖ!', 'VISOS POROS RASTOS!', 5);
    speakPhrase('cempione', 'Čempionė!');
  }

  /* ——— Habitat homes (Nat Geo style) ——— */
  const HABITAT_ROUNDS = 10;
  const HABITATS = [
    { id: 'forest', emoji: '🌲', label: 'MIŠKAS' },
    { id: 'ocean', emoji: '🌊', label: 'JŪRA' },
    { id: 'farm', emoji: '🏡', label: 'ŪKIS' },
  ];
  const HABITAT_ANIMALS = [
    { name: 'LAPĖ', emoji: '🦊', home: 'forest' },
    { name: 'MEŠKA', emoji: '🐻', home: 'forest' },
    { name: 'VILKAS', emoji: '🐺', home: 'forest' },
    { name: 'ELNIAS', emoji: '🦌', home: 'forest' },
    { name: 'PELIEDA', emoji: '🦉', home: 'forest' },
    { name: 'VOVERĖ', emoji: '🐿️', home: 'forest' },
    { name: 'ŽUVIS', emoji: '🐟', home: 'ocean' },
    { name: 'BANGINIS', emoji: '🐳', home: 'ocean' },
    { name: 'AŠTUONKOJIS', emoji: '🐙', home: 'ocean' },
    { name: 'JŪRŲ ŽVAIGŽDĖ', emoji: '⭐', home: 'ocean' },
    { name: 'VĖŽLYS', emoji: '🐢', home: 'ocean' },
    { name: 'DELFINAS', emoji: '🐬', home: 'ocean' },
    { name: 'KARVĖ', emoji: '🐄', home: 'farm' },
    { name: 'VIŠTA', emoji: '🐔', home: 'farm' },
    { name: 'ARKLYS', emoji: '🐴', home: 'farm' },
    { name: 'AVIS', emoji: '🐑', home: 'farm' },
    { name: 'KIAULĖ', emoji: '🐷', home: 'farm' },
    { name: 'ANTIS', emoji: '🦆', home: 'farm' },
  ];

  function startHabitat() {
    state.lastGame = 'habitat';
    state.habitat.queue = shuffle(HABITAT_ANIMALS).slice(0, HABITAT_ROUNDS);
    state.habitat.index = 0;
    state.habitat.correct = 0;
    state.habitat.locked = false;
    if (el.habitatFeedback) el.habitatFeedback.hidden = true;
    renderHabitatRound();
  }

  function currentHabitatAnimal() {
    return state.habitat.queue[state.habitat.index];
  }

  function updateHabitatProgress() {
    const i = Math.min(state.habitat.index + 1, HABITAT_ROUNDS);
    if (el.habitatRound) el.habitatRound.textContent = `${i} / ${HABITAT_ROUNDS}`;
    if (el.habitatProgress) {
      el.habitatProgress.style.width = `${(state.habitat.index / HABITAT_ROUNDS) * 100}%`;
    }
  }

  function renderHabitatRound() {
    const animal = currentHabitatAnimal();
    if (!animal) {
      finishHabitat();
      return;
    }
    state.habitat.locked = false;
    updateHabitatProgress();
    if (el.habitatEmoji) el.habitatEmoji.textContent = animal.emoji;
    if (el.habitatName) el.habitatName.textContent = animal.name;
    if (el.habitatPrompt) el.habitatPrompt.textContent = `KUR GYVENA ${animal.name}?`;
    if (el.habitatFeedback) el.habitatFeedback.hidden = true;
    if (!el.habitatChoices) return;
    el.habitatChoices.innerHTML = '';
    shuffle(HABITATS).forEach((hab) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `habitat-choice ${hab.id}`;
      btn.innerHTML = `<span class="hab-emoji" aria-hidden="true">${hab.emoji}</span><span>${hab.label}</span>`;
      btn.addEventListener('click', () => onHabitatChoice(hab.id, btn));
      el.habitatChoices.appendChild(btn);
    });
  }

  function onHabitatChoice(homeId, btn) {
    if (state.habitat.locked) return;
    const animal = currentHabitatAnimal();
    if (!animal) return;
    state.habitat.locked = true;
    el.habitatChoices?.querySelectorAll('.habitat-choice').forEach((node) => {
      node.disabled = true;
    });
    ensureAudio();
    if (homeId === animal.home) {
      btn.classList.add('correct');
      state.habitat.correct += 1;
      addStars(1);
      const show = celebrate();
      if (el.habitatFeedback) {
        el.habitatFeedback.hidden = false;
        el.habitatFeedback.textContent = show || 'TEISINGAI!';
      }
      playWorldSound('place');
      setTimeout(() => {
        state.habitat.index += 1;
        if (state.habitat.index >= HABITAT_ROUNDS) finishHabitat();
        else renderHabitatRound();
      }, 850);
    } else {
      btn.classList.add('wrong');
      if (el.habitatFeedback) {
        el.habitatFeedback.hidden = false;
        el.habitatFeedback.textContent = 'BANDYK DAR';
      }
      speakPhrase('bandyk', 'Bandyk dar kartą!');
      playWorldSound('pop');
      setTimeout(() => {
        state.habitat.locked = false;
        if (el.habitatFeedback) el.habitatFeedback.hidden = true;
        el.habitatChoices?.querySelectorAll('.habitat-choice').forEach((node) => {
          node.disabled = false;
          node.classList.remove('wrong');
        });
      }, 800);
    }
  }

  function finishHabitat() {
    const earned = state.habitat.correct;
    const win = earned >= HABITAT_ROUNDS - 1;
    if (el.habitatProgress) el.habitatProgress.style.width = '100%';
    showOverlay(
      win ? 'GAMTOS ŽINOVĖ!' : 'PUIKU!',
      `ŠAUNU: ${earned} IŠ ${HABITAT_ROUNDS}.`,
      Math.min(5, Math.max(1, earned))
    );
    speakPhrase(win ? 'cempione' : 'puiku', win ? 'Čempionė!' : 'Puiku!');
  }

  /* ——— Stories (narrated picture books, Gemini TTS) ——— */
  let STORIES = [];
  let storiesLoad = null;

  function loadStoriesData() {
    if (STORIES.length) return Promise.resolve(STORIES);
    if (storiesLoad) return storiesLoad;
    storiesLoad = fetch('stories/data.json', { cache: 'no-cache' })
      .then((r) => r.json())
      .then((data) => {
        STORIES = Array.isArray(data.stories) ? data.stories : [];
        return STORIES;
      })
      .catch(() => {
        STORIES = [];
        return STORIES;
      });
    return storiesLoad;
  }

  function stopStoryPlayback() {
    state.stories.token += 1;
    state.stories.playing = false;
    stopAudio();
    updateStoryPlayButton();
  }

  function currentStory() {
    return STORIES.find((s) => s.id === state.stories.storyId) || null;
  }

  function currentStoryPage() {
    const story = currentStory();
    if (!story) return null;
    return story.pages[state.stories.page] || null;
  }

  function speakStoryLine(page, onDone) {
    ++audio.token;
    clearTimeout(audio.endingTimer);
    const text = page?.say || '';
    const url = page?.audio;
    bgmDuck(); // stay ducked through story narration
    if (url) {
      // Gemini WAV — long safety window; onended advances when clip finishes
      playUrl(url, text, onDone, Math.max(18000, text.length * 160));
      return;
    }
    speakBrowser(text, onDone);
  }

  async function startStories() {
    state.lastGame = 'stories';
    setupStoriesUi();
    if (el.storiesSub) el.storiesSub.textContent = 'KRAUNAMA...';
    await loadStoriesData();
    showStoriesList();
  }

  function setupStoriesUi() {
    if (state.stories.ready) return;
    state.stories.ready = true;
    el.storyPrev?.addEventListener('click', () => stepStory(-1));
    el.storyNext?.addEventListener('click', () => stepStory(1));
    el.storyPlay?.addEventListener('click', toggleStoryPlay);
    el.storyExit?.addEventListener('click', () => {
      stopStoryPlayback();
      showStoriesList();
    });
    el.storiesBack?.addEventListener('click', (e) => {
      if (state.stories.storyId) {
        e.preventDefault();
        e.stopPropagation();
        stopStoryPlayback();
        showStoriesList();
      }
    }, true);
  }

  function showStoriesList() {
    state.stories.storyId = null;
    state.stories.page = 0;
    state.stories.playing = false;
    if (el.storiesTitle) el.storiesTitle.textContent = 'PASAKOS';
    if (el.storiesSub) el.storiesSub.textContent = 'PASIRINK PASAKĄ IR KLAUSYK';
    if (el.storiesList) el.storiesList.classList.remove('hidden');
    if (el.storyReader) el.storyReader.classList.add('hidden');
    if (el.storiesBack) el.storiesBack.setAttribute('data-go', 'hub');
    renderStoriesList();
  }

  function renderStoriesList() {
    if (!el.storiesList) return;
    el.storiesList.innerHTML = '';
    STORIES.forEach((story) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'story-pick';
      btn.setAttribute('role', 'listitem');
      btn.innerHTML = `
        <img src="${story.cover}" alt="" width="176" height="144" decoding="async">
        <span>
          <span class="story-pick-title">${story.title}</span>
          <span class="story-pick-meta">${story.meta}</span>
        </span>
      `;
      btn.addEventListener('click', () => openStory(story.id));
      el.storiesList.appendChild(btn);
    });
  }

  function openStory(id) {
    const story = STORIES.find((s) => s.id === id);
    if (!story) return;
    state.stories.storyId = id;
    state.stories.page = 0;
    state.stories.auto = true;
    if (el.storiesTitle) el.storiesTitle.textContent = story.title;
    if (el.storiesSub) el.storiesSub.textContent = 'KLAUSYK IR ŽIŪRĖK PAVEIKSLĖLIUS';
    if (el.storiesList) el.storiesList.classList.add('hidden');
    if (el.storyReader) el.storyReader.classList.remove('hidden');
    if (el.storiesBack) el.storiesBack.removeAttribute('data-go');
    renderStoryPage(true);
    playCurrentStoryPage();
  }

  function updateStoryPlayButton() {
    if (!el.storyPlay) return;
    el.storyPlay.textContent = state.stories.playing ? '⏸' : '▶';
    el.storyPlay.setAttribute('aria-label', state.stories.playing ? 'PAUZA' : 'GROTI');
  }

  function renderStoryPage(animate) {
    const story = currentStory();
    const page = currentStoryPage();
    if (!story || !page) return;
    if (el.storyCaption) el.storyCaption.textContent = page.show;
    if (el.storyArt) {
      if (animate) {
        el.storyArt.classList.add('swap');
        setTimeout(() => {
          el.storyArt.src = page.img;
          el.storyArt.classList.remove('swap');
        }, 180);
      } else {
        el.storyArt.src = page.img;
      }
    }
    if (el.storyDots) {
      el.storyDots.innerHTML = story.pages
        .map((_, i) => `<span class="${i === state.stories.page ? 'on' : ''}"></span>`)
        .join('');
    }
    if (el.storyPrev) el.storyPrev.disabled = state.stories.page <= 0;
    if (el.storyNext) el.storyNext.disabled = state.stories.page >= story.pages.length - 1;
    updateStoryPlayButton();
  }

  function playCurrentStoryPage() {
    const page = currentStoryPage();
    if (!page) return;
    const localToken = ++state.stories.token;
    state.stories.playing = true;
    updateStoryPlayButton();
    speakStoryLine(page, () => {
      if (localToken !== state.stories.token) return;
      state.stories.playing = false;
      updateStoryPlayButton();
      const story = currentStory();
      if (!story) return;
      if (state.stories.auto && state.stories.page < story.pages.length - 1) {
        setTimeout(() => {
          if (localToken !== state.stories.token) return;
          stepStory(1);
        }, 450);
      } else if (state.stories.page >= story.pages.length - 1) {
        addStars(2);
        setTimeout(() => {
          if (localToken !== state.stories.token) return;
          showOverlay('PUIKU!', 'PASAKA BAIGTA. GALI RINKTIS KITĄ.', 3);
          speakPhrase('puiku', 'Puiku!');
        }, 400);
      }
    });
  }

  function toggleStoryPlay() {
    if (state.stories.playing) {
      stopStoryPlayback();
      state.stories.auto = false;
      return;
    }
    state.stories.auto = true;
    playCurrentStoryPage();
  }

  function stepStory(dir) {
    const story = currentStory();
    if (!story) return;
    const next = state.stories.page + dir;
    if (next < 0 || next >= story.pages.length) return;
    stopStoryPlayback();
    state.stories.page = next;
    state.stories.auto = true;
    renderStoryPage(true);
    playCurrentStoryPage();
  }

  /* ——— Robot programming (arrow sequences) ——— */
  const ROBOT_DIRS = {
    up: { x: 0, y: -1, icon: '↑' },
    down: { x: 0, y: 1, icon: '↓' },
    left: { x: -1, y: 0, icon: '←' },
    right: { x: 1, y: 0, icon: '→' },
  };

  let robotPacksLoad = null;

  function loadRobotPacks() {
    if (state.robot.packs) return Promise.resolve(state.robot.packs);
    if (robotPacksLoad) return robotPacksLoad;
    robotPacksLoad = fetch('robot-levels.json', { cache: 'no-cache' })
      .then((r) => r.json())
      .then((data) => {
        state.robot.packs = data || {};
        return state.robot.packs;
      })
      .catch(() => {
        state.robot.packs = {};
        return state.robot.packs;
      });
    return robotPacksLoad;
  }

  function currentRobotPack() {
    if (!state.robot.packs || !state.robot.packId) return null;
    return state.robot.packs[state.robot.packId] || null;
  }

  function currentRobotLevels() {
    const pack = currentRobotPack();
    return (pack && pack.levels) || [];
  }

  function stopRobotRun() {
    state.robot.token += 1;
    state.robot.timers.forEach((id) => clearTimeout(id));
    state.robot.timers = [];
    state.robot.running = false;
    setRobotControlsEnabled(true);
  }

  function robotLater(fn, ms) {
    const id = setTimeout(fn, ms);
    state.robot.timers.push(id);
    return id;
  }

  function parseRobotLevel(level) {
    const rows = level.map;
    const h = rows.length;
    const w = Math.max(...rows.map((r) => r.length));
    let start = { x: 0, y: 0 };
    let goal = { x: w - 1, y: h - 1 };
    const walls = new Set();
    for (let y = 0; y < h; y += 1) {
      const row = rows[y].padEnd(w, '.');
      for (let x = 0; x < w; x += 1) {
        const ch = row[x];
        if (ch === 'R') start = { x, y };
        if (ch === 'G') goal = { x, y };
        if (ch === '#') walls.add(`${x},${y}`);
      }
    }
    return { w, h, start, goal, walls, name: level.name };
  }

  function currentRobotLevel() {
    const levels = currentRobotLevels();
    const raw = levels[state.robot.level] || levels[0];
    return raw ? parseRobotLevel(raw) : null;
  }

  function setRobotControlsEnabled(on) {
    document.querySelectorAll('.robot-arrow').forEach((btn) => {
      btn.disabled = !on;
    });
    if (el.robotUndo) el.robotUndo.disabled = !on;
    if (el.robotClear) el.robotClear.disabled = !on;
    if (el.robotRun) el.robotRun.disabled = !on || state.robot.program.length === 0;
  }

  function setRobotFeedback(text, show) {
    if (!el.robotFeedback) return;
    if (!show) {
      el.robotFeedback.hidden = true;
      el.robotFeedback.textContent = '';
      return;
    }
    el.robotFeedback.hidden = false;
    el.robotFeedback.textContent = text;
  }

  function updateRobotProgress() {
    const total = currentRobotLevels().length || 1;
    const i = Math.min(state.robot.level + 1, total);
    if (el.robotRound) el.robotRound.textContent = `${i} / ${total}`;
    if (el.robotProgress) {
      el.robotProgress.style.width = `${(state.robot.level / total) * 100}%`;
    }
  }

  function renderRobotProgram(activeIndex) {
    if (!el.robotProgram) return;
    el.robotProgram.innerHTML = '';
    state.robot.program.forEach((dir, i) => {
      const step = document.createElement('span');
      step.className = 'robot-step' + (i === activeIndex ? ' active' : '');
      step.textContent = ROBOT_DIRS[dir].icon;
      el.robotProgram.appendChild(step);
    });
  }

  function renderRobotBoard(trail) {
    const level = currentRobotLevel();
    if (!el.robotBoard || !level) return;
    el.robotBoard.style.setProperty('--robot-cols', String(level.w));
    el.robotBoard.innerHTML = '';
    const trailSet = new Set((trail || []).map((p) => `${p.x},${p.y}`));
    for (let y = 0; y < level.h; y += 1) {
      for (let x = 0; x < level.w; x += 1) {
        const cell = document.createElement('div');
        cell.className = 'robot-cell';
        const key = `${x},${y}`;
        if (level.walls.has(key)) {
          cell.classList.add('wall');
          cell.textContent = '🪨';
        } else if (state.robot.pos.x === x && state.robot.pos.y === y) {
          cell.classList.add('robot');
          cell.textContent = '🤖';
        } else if (level.goal.x === x && level.goal.y === y) {
          cell.classList.add('goal');
          cell.textContent = '⭐';
        } else if (trailSet.has(key)) {
          cell.classList.add('trail');
          cell.textContent = '·';
        } else {
          cell.textContent = '';
        }
        el.robotBoard.appendChild(cell);
      }
    }
  }

  async function startRobot() {
    state.lastGame = 'robot';
    setupRobotUi();
    if (el.robotPrompt) el.robotPrompt.textContent = 'KRAUNAMA...';
    await loadRobotPacks();
    showRobotMenu();
  }

  function setupRobotUi() {
    if (state.robot.ready) return;
    state.robot.ready = true;
    document.querySelectorAll('[data-robot-pack]').forEach((btn) => {
      btn.addEventListener('click', () => openRobotPack(btn.dataset.robotPack));
    });
    document.querySelectorAll('.robot-arrow').forEach((btn) => {
      btn.addEventListener('click', () => addRobotStep(btn.dataset.dir));
    });
    el.robotUndo?.addEventListener('click', undoRobotStep);
    el.robotClear?.addEventListener('click', clearRobotProgram);
    el.robotRun?.addEventListener('click', runRobotProgram);
    el.robotExit?.addEventListener('click', () => {
      stopRobotRun();
      showRobotMenu();
    });
    el.robotBack?.addEventListener('click', (e) => {
      if (state.robot.packId) {
        e.preventDefault();
        e.stopPropagation();
        stopRobotRun();
        showRobotMenu();
      }
    }, true);
  }

  function showRobotMenu() {
    stopRobotRun();
    state.robot.packId = null;
    state.robot.level = 0;
    state.robot.program = [];
    if (el.robotTitle) el.robotTitle.textContent = 'ROBOTUKAS';
    if (el.robotPrompt) el.robotPrompt.textContent = 'PASIRINK SUNKUMĄ';
    if (el.robotMenu) el.robotMenu.classList.remove('hidden');
    if (el.robotPlay) el.robotPlay.classList.add('hidden');
    if (el.robotBack) el.robotBack.setAttribute('data-go', 'hub');
    // refresh pack hints with room counts
    document.querySelectorAll('[data-robot-pack]').forEach((btn) => {
      const id = btn.dataset.robotPack;
      const pack = state.robot.packs?.[id];
      const hint = btn.querySelector('.pack-hint');
      if (pack && hint) {
        const n = (pack.levels || []).length;
        hint.textContent = `${n} KAMBARIŲ · ${pack.hint || ''}`.trim();
      }
    });
  }

  function openRobotPack(packId) {
    const pack = state.robot.packs?.[packId];
    if (!pack || !(pack.levels || []).length) return;
    state.robot.packId = packId;
    state.robot.level = 0;
    if (el.robotTitle) el.robotTitle.textContent = pack.title || 'ROBOTUKAS';
    if (el.robotMenu) el.robotMenu.classList.add('hidden');
    if (el.robotPlay) el.robotPlay.classList.remove('hidden');
    if (el.robotBack) el.robotBack.removeAttribute('data-go');
    loadRobotLevel();
  }

  function loadRobotLevel() {
    stopRobotRun();
    const level = currentRobotLevel();
    if (!level) {
      showRobotMenu();
      return;
    }
    state.robot.program = [];
    state.robot.pos = { ...level.start };
    updateRobotProgress();
    if (el.robotPrompt) {
      el.robotPrompt.textContent = `KAMBARYS: ${level.name}`;
    }
    setRobotFeedback('', false);
    renderRobotProgram();
    renderRobotBoard();
    setRobotControlsEnabled(true);
  }

  function addRobotStep(dir) {
    if (state.robot.running || !ROBOT_DIRS[dir]) return;
    const maxSteps = state.robot.packId === 'hard' ? 28 : 20;
    if (state.robot.program.length >= maxSteps) {
      setRobotFeedback('PER DAUG ŽINGSNIŲ', true);
      return;
    }
    ensureAudio();
    playWorldSound('tap');
    state.robot.program.push(dir);
    setRobotFeedback('', false);
    renderRobotProgram();
    setRobotControlsEnabled(true);
  }

  function undoRobotStep() {
    if (state.robot.running || !state.robot.program.length) return;
    state.robot.program.pop();
    renderRobotProgram();
    setRobotControlsEnabled(true);
  }

  function clearRobotProgram() {
    if (state.robot.running) return;
    state.robot.program = [];
    const level = currentRobotLevel();
    if (level) state.robot.pos = { ...level.start };
    setRobotFeedback('', false);
    renderRobotProgram();
    renderRobotBoard();
    setRobotControlsEnabled(true);
  }

  function runRobotProgram() {
    if (state.robot.running || !state.robot.program.length) return;
    stopRobotRun();
    const token = ++state.robot.token;
    const level = currentRobotLevel();
    if (!level) return;
    state.robot.running = true;
    state.robot.pos = { ...level.start };
    setRobotControlsEnabled(false);
    setRobotFeedback('BĖGA...', true);
    renderRobotBoard();
    ensureAudio();

    const trail = [];
    let step = 0;

    const tick = () => {
      if (token !== state.robot.token || state.view !== 'robot') return;
      if (step >= state.robot.program.length) {
        const won = state.robot.pos.x === level.goal.x && state.robot.pos.y === level.goal.y;
        state.robot.running = false;
        renderRobotProgram(-1);
        if (won) {
          addStars(1);
          const show = celebrate();
          setRobotFeedback(show || 'ŽVAIGŽDĖ!', true);
          playWorldSound('life');
          robotLater(() => {
            if (token !== state.robot.token) return;
            state.robot.level += 1;
            if (state.robot.level >= currentRobotLevels().length) finishRobot();
            else loadRobotLevel();
          }, 900);
        } else {
          setRobotFeedback('NEPRIEJO. TAISYK PROGRAMĄ', true);
          speakPhrase('bandyk', 'Bandyk dar kartą!');
          playWorldSound('pop');
          state.robot.pos = { ...level.start };
          renderRobotBoard();
          setRobotControlsEnabled(true);
        }
        return;
      }

      const dir = state.robot.program[step];
      renderRobotProgram(step);
      const move = ROBOT_DIRS[dir];
      const next = { x: state.robot.pos.x + move.x, y: state.robot.pos.y + move.y };
      const key = `${next.x},${next.y}`;
      const blocked =
        next.x < 0 || next.y < 0 || next.x >= level.w || next.y >= level.h || level.walls.has(key);

      if (blocked) {
        playWorldSound('pop');
        renderRobotBoard(trail);
        const cells = el.robotBoard?.children;
        const idx = state.robot.pos.y * level.w + state.robot.pos.x;
        if (cells && cells[idx]) cells[idx].classList.add('bump');
        setRobotFeedback('AI! ATSITRĖNKĖ', true);
        speakPhrase('bandyk', 'Bandyk dar kartą!');
        state.robot.running = false;
        robotLater(() => {
          if (token !== state.robot.token) return;
          state.robot.pos = { ...level.start };
          renderRobotProgram();
          renderRobotBoard();
          setRobotControlsEnabled(true);
        }, 700);
        return;
      }

      trail.push({ ...state.robot.pos });
      state.robot.pos = next;
      playWorldSound('tap');
      renderRobotBoard(trail);
      step += 1;
      robotLater(tick, 420);
    };

    robotLater(tick, 280);
  }

  function finishRobot() {
    if (el.robotProgress) el.robotProgress.style.width = '100%';
    const pack = currentRobotPack();
    const title = pack?.title || '';
    showOverlay(
      'ROBOTŲ ČEMPIONĖ!',
      title ? `${title}: VISI KAMBARIAI ĮVEIKTI!` : 'VISI KAMBARIAI ĮVEIKTI!',
      5
    );
    speakPhrase('cempione', 'Čempionė!');
  }

  /* ——— Wire UI ——— */
  document.querySelectorAll('[data-go]').forEach((node) => {
    node.addEventListener('click', () => showView(node.dataset.go));
  });

  function replayCurrentWord() {
    const item = currentWord();
    if (item) speakWord(item.word);
  }

  el.sylSpeak.addEventListener('click', replayCurrentWord);
  if (el.sylPicture) el.sylPicture.addEventListener('click', replayCurrentWord);

  function replayTrainWord() {
    const item = currentTrainWord();
    if (item) speakWord(item.word);
  }
  if (el.trainSpeak) el.trainSpeak.addEventListener('click', replayTrainWord);
  if (el.trainPicture) el.trainPicture.addEventListener('click', replayTrainWord);
  if (el.trainFeedback) {
    el.trainFeedback.addEventListener('click', resumeTrainAfterRetry);
  }

  // Stop timers when leaving the train view
  document.querySelectorAll('[data-go]').forEach((node) => {
    node.addEventListener('click', () => {
      if (node.dataset.go !== 'train') {
        stopTrainAll();
        stopAudio();
        state.train.waitingRetry = false;
      }
    });
  });

  // Stop looping speech if the tab is backgrounded / Mac keeps talking
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    stopAudio();
    if (state.view === 'train' && !state.train.finishing) {
      stopTrainAll();
      askTrainRetry('SPAUSK ČIA IR TĘSK');
    }
  });

  loadManifest();
  el.sylClear.addEventListener('click', clearSyllables);
  el.sylCheck.addEventListener('click', checkSyllables);

  el.overlayAgain.addEventListener('click', () => {
    el.overlay.classList.add('hidden');
    if (state.lastGame === 'math') startMath();
    else if (state.lastGame === 'race') startRace();
    else if (state.lastGame === 'train') startTrain();
    else if (state.lastGame === 'draw') startDraw();
    else if (state.lastGame === 'music') {
      state.music.mode = 'echo';
      startMusic();
    } else if (state.lastGame === 'pet') startPet();
    else if (state.lastGame === 'memory') startMemory();
    else if (state.lastGame === 'habitat') startHabitat();
    else if (state.lastGame === 'stories') startStories();
    else if (state.lastGame === 'robot') {
      if (state.robot.packId) openRobotPack(state.robot.packId);
      else startRobot();
    } else startSyllables();
  });

  // Chrome loads voices async
  if (window.speechSynthesis) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }

  saveStars();

  const bootGame = resolveBootGame();
  if (bootGame) showView(bootGame);
  else goPlanetMenu();
})();
