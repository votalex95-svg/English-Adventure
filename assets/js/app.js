'use strict';

(() => {
  const D = window.EA_DATA;
  const STORAGE_KEY = 'english-adventure-modules-v1';

  const safeLoad = () => {
    try {
      const x = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return x && typeof x === 'object' ? x : {};
    } catch {
      return {};
    }
  };

  const prev = safeLoad();
  const todayKey = () => new Date().toISOString().slice(0, 10);

  const state = {
    mode: prev.mode === 'adult' ? 'adult' : 'child',
    level: D.LEVELS.includes(prev.level) ? prev.level : 'A0',
    xp: Number(prev.xp) || 0,
    coins: Number(prev.coins) || 0,
    completed: Math.max(0, Number(prev.completed) || 0),
    onboardingDone: Boolean(prev.onboardingDone),
    progress: prev.progress && typeof prev.progress === 'object' ? prev.progress : {},
    mistakes: Array.isArray(prev.mistakes) ? prev.mistakes.slice(-80) : [],
    learned: Array.isArray(prev.learned) ? prev.learned.slice(-120) : [],
    daily: prev.daily && typeof prev.daily === 'object' ? prev.daily : { date: '', done: [] },
    screen: 'home',
    module: null,
    lesson: null,
    step: 0,
    points: 0,
    total: 0,
    locked: false,
    chosen: null,
    queue: [],
    first: null,
    found: [],
    listenRevealed: false
  };

  const $ = (id) => document.getElementById(id);
  const content = () => $('content');
  const escapeHTML = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);
  const pickN = (arr, n) => shuffle(arr).slice(0, Math.min(n, arr.length));

  const save = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        mode: state.mode,
        level: state.level,
        xp: state.xp,
        coins: state.coins,
        completed: state.completed,
        onboardingDone: state.onboardingDone,
        progress: state.progress,
        mistakes: state.mistakes,
        learned: state.learned,
        daily: state.daily
      }));
    } catch {
      say('Не удалось сохранить прогресс.', 'thinking');
    }
  };

  let animationTimeout;
  const say = (phrase, mood = 'idle') => {
    $('speech').textContent = phrase;
    const cat = $('cat');
    cat.classList.remove('happy', 'sad', 'thinking', 'waving');
    void cat.offsetWidth;
    if (mood !== 'idle') cat.classList.add(mood);
    clearTimeout(animationTimeout);
    animationTimeout = setTimeout(() => {
      cat.classList.remove('happy', 'sad', 'thinking', 'waving');
    }, 1800);
  };

  const progressBar = () => {
    $('xp').textContent = state.xp;
    $('coins').textContent = state.coins;
    $('completed').textContent = state.completed;
    document.body.classList.toggle('adult', state.mode === 'adult');
    document.body.classList.toggle('child', state.mode !== 'adult');
  };

  const speak = (text, lang = 'en-US') => {
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      u.rate = 0.9;
      const voices = window.speechSynthesis.getVoices();
      const en = voices.find((v) => /en(-|_|$)/i.test(v.lang));
      if (en) u.voice = en;
      window.speechSynthesis.speak(u);
    } catch {
      say('Озвучка недоступна в этом браузере.', 'thinking');
    }
  };

  const markProgress = (moduleId, extra = 1) => {
    const key = `${moduleId}:${state.level}`;
    state.progress[key] = (Number(state.progress[key]) || 0) + extra;
  };

  const rememberMistake = (item) => {
    state.mistakes.push({ ...item, at: Date.now(), level: state.level });
    if (state.mistakes.length > 80) state.mistakes = state.mistakes.slice(-80);
  };

  const rememberLearned = (item) => {
    state.learned.push({ ...item, at: Date.now(), level: state.level });
    if (state.learned.length > 120) state.learned = state.learned.slice(-120);
  };

  const award = (points, total) => {
    const earned = points * 10;
    const coins = Math.max(1, Math.round(points * 2));
    state.xp += earned;
    state.coins += coins;
    state.completed += 1;
    markProgress(state.module || 'general');
    save();
    progressBar();
    return { earned, coins };
  };

  const chrome = (title, total) => `
    <div class="row">
      <button class="secondary" id="back">← Назад</button>
      <span class="tag">${Math.min(state.step + 1, total)} / ${total}</span>
    </div>
    <h2>${escapeHTML(title)}</h2>
    <div class="progress"><div class="fill" style="width:${Math.min(100, (state.step / Math.max(total, 1)) * 100)}%"></div></div>
  `;

  const finishScreen = (title, points, total) => {
    const { earned, coins } = award(points, total);
    say('Урок завершён! Ты молодец! 🌟', 'happy');
    content().innerHTML = `
      <div class="result">
        <div class="big">🏆</div>
        <h2>${escapeHTML(title)}</h2>
        <p class="lead">Правильных ответов: ${points} из ${total}</p>
        <div class="score-ring">${Math.round((points / Math.max(total, 1)) * 100)}%</div>
        <div class="statbar" style="justify-content:center">
          <div class="chip">⭐ +${earned} XP</div>
          <div class="chip">🪙 +${coins} монет</div>
        </div>
        <div class="btnrow">
          <button class="primary" id="again">Ещё раз</button>
          <button class="secondary" id="homeBtn">К модулям</button>
        </div>
      </div>`;
    $('again').onclick = () => openModule(state.module);
    $('homeBtn').onclick = home;
  };

  const seededShuffle = (arr, seed) => {
    const a = [...arr];
    let s = seed;
    const rnd = () => {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    };
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const dailyTasks = () => {
    if (state.daily.date !== todayKey()) {
      state.daily = { date: todayKey(), done: [] };
      save();
    }
    const pool = D.DAILY_POOL[state.level] || D.DAILY_POOL.A0;
    const seed = Number(todayKey().replace(/-/g, '')) + state.level.charCodeAt(1);
    return seededShuffle(pool, seed).slice(0, 4);
  };

  /* ---------------- Screens ---------------- */

  function onboarding() {
    state.screen = 'onboarding';
    progressBar();
    say('Сначала выбери режим обучения!', 'waving');
    content().innerHTML = `
      <h1 class="section-title">Добро пожаловать!</h1>
      <p class="lead">При первом входе выбери режим. Его можно изменить позже в настройках.</p>
      <div class="modes">
        <button class="mode ${state.mode === 'child' ? 'active' : ''}" data-mode="child">
          <strong>🧒 Детский (6–12)</strong>
          <span class="muted">Яркие задания, крупные кнопки, простой язык</span>
        </button>
        <button class="mode ${state.mode === 'adult' ? 'active' : ''}" data-mode="adult">
          <strong>🎓 Подростки и взрослые (13+)</strong>
          <span class="muted">Практические диалоги, работа и повседневное общение</span>
        </button>
      </div>
      <p class="help">Стартовый уровень можно сменить в любой момент.</p>
      <div class="levels">
        ${D.LEVELS.map((lv) => `<button class="level-btn ${state.level === lv ? 'active' : ''}" data-level="${lv}">${lv}</button>`).join('')}
      </div>
      <div class="btnrow"><button class="primary" id="startApp">Начать обучение</button></div>`;
    content().querySelectorAll('[data-mode]').forEach((b) => {
      b.onclick = () => {
        state.mode = b.dataset.mode;
        save();
        onboarding();
      };
    });
    content().querySelectorAll('[data-level]').forEach((b) => {
      b.onclick = () => {
        state.level = b.dataset.level;
        save();
        onboarding();
      };
    });
    $('startApp').onclick = () => {
      state.onboardingDone = true;
      save();
      home();
      say(state.mode === 'child' ? 'Ура! Приключение начинается!' : 'Отлично. Переходим к практике.', 'happy');
    };
  }

  function home() {
    state.screen = 'home';
    state.module = null;
    progressBar();
    const title = state.mode === 'child' ? '🌟 Твоё английское приключение' : 'Обучающие модули';
    const lead = state.mode === 'child'
      ? 'Выбирай раздел, учись с Пушиком и собирай звёзды!'
      : 'Десять разделов с реальными упражнениями по уровням A0–B2.';
    content().innerHTML = `
      <h1 class="section-title">${title}</h1>
      <p class="lead">${lead}</p>
      <div class="row">
        <h3 style="margin:0">Уровень</h3>
        <button class="secondary" id="settingsBtn" style="flex:0">⚙️ Настройки</button>
      </div>
      <div class="levels">
        ${D.LEVELS.map((lv) => `<button class="level-btn ${state.level === lv ? 'active' : ''}" data-level="${lv}">${lv}</button>`).join('')}
      </div>
      <div class="modules">
        ${D.MODULES.map((m) => {
          const done = Number(state.progress[`${m.id}:${state.level}`]) || 0;
          return `<button class="module-card" data-module="${m.id}">
            <span class="emoji">${m.emoji}</span>
            <strong>${escapeHTML(m.title)}</strong>
            <span class="muted">${escapeHTML(m.desc)}</span>
            <span class="tag" style="margin-top:10px">пройдено: ${done}</span>
          </button>`;
        }).join('')}
      </div>
      <div class="banner">Сегодня: ${dailyTasks().filter((t) => state.daily.done.includes(t.id)).length} / 4 ежедневных заданий · режим: ${state.mode === 'child' ? 'детский' : 'взрослый'}</div>`;
    content().querySelectorAll('[data-level]').forEach((b) => {
      b.onclick = () => {
        state.level = b.dataset.level;
        save();
        home();
        say(`Уровень ${state.level}. Поехали!`, 'waving');
      };
    });
    content().querySelectorAll('[data-module]').forEach((b) => {
      b.onclick = () => openModule(b.dataset.module);
    });
    $('settingsBtn').onclick = settings;
  }

  function settings() {
    state.screen = 'settings';
    content().innerHTML = `
      <div class="row"><button class="secondary" id="back">← Назад</button><span class="tag">Настройки</span></div>
      <h2>Настройки</h2>
      <div class="settings-grid">
        <label>Режим обучения
          <select class="select-line" id="modeSelect">
            <option value="child" ${state.mode === 'child' ? 'selected' : ''}>Детский (6–12)</option>
            <option value="adult" ${state.mode === 'adult' ? 'selected' : ''}>Подростки и взрослые (13+)</option>
          </select>
        </label>
        <label>Уровень по умолчанию
          <select class="select-line" id="levelSelect">
            ${D.LEVELS.map((lv) => `<option value="${lv}" ${state.level === lv ? 'selected' : ''}>${lv}</option>`).join('')}
          </select>
        </label>
      </div>
      <div class="btnrow">
        <button class="primary" id="saveSettings">Сохранить</button>
        <button class="secondary" id="reset">Сбросить прогресс</button>
      </div>
      <div class="banner">Данные хранятся только в этом браузере.</div>`;
    $('back').onclick = home;
    $('saveSettings').onclick = () => {
      state.mode = $('modeSelect').value;
      state.level = $('levelSelect').value;
      save();
      progressBar();
      home();
      say('Настройки сохранены!', 'happy');
    };
    $('reset').onclick = () => {
      if (!confirm('Удалить XP, монеты, прогресс модулей и ежедневные задания?')) return;
      state.xp = 0;
      state.coins = 0;
      state.completed = 0;
      state.progress = {};
      state.mistakes = [];
      state.learned = [];
      state.daily = { date: '', done: [] };
      save();
      progressBar();
      home();
      say('Начнём новое приключение!', 'waving');
    };
  }

  function openModule(id) {
    state.module = id;
    state.screen = 'module';
    state.step = 0;
    state.points = 0;
    state.locked = false;
    state.chosen = null;
    state.queue = [];
    state.listenRevealed = false;
    say(D.TIPS[id] || 'Давай учиться!', 'thinking');
    const map = {
      alphabet: renderAlphabetHub,
      vocabulary: renderVocabularyHub,
      grammar: renderGrammarHub,
      pronunciation: startPronunciation,
      listening: renderListeningHub,
      sentences: startSentences,
      dialogues: renderDialoguesHub,
      daily: renderDaily,
      review: startReview,
      tests: startTest
    };
    (map[id] || home)();
  }

  /* ---------------- Alphabet ---------------- */

  function renderAlphabetHub() {
    content().innerHTML = `
      <div class="row"><button class="secondary" id="back">← Модули</button><span class="tag">Алфавит · ${state.level}</span></div>
      <h2>🔤 Английский алфавит</h2>
      <p class="lead">26 букв с примерами слов. Нажми букву, чтобы открыть карточку.</p>
      <div class="letter-grid">
        ${D.ALPHABET.map((item) => {
          const done = (state.progress[`alphabet-letter:${item.letter}`] || 0) > 0;
          return `<button class="letter-btn ${done ? 'done' : ''}" data-letter="${item.letter}">${item.letter}</button>`;
        }).join('')}
      </div>
      <div class="btnrow">
        <button class="primary" id="quizLetters">Упражнение: угадай букву</button>
        <button class="secondary" id="quizCase">Большая / маленькая</button>
      </div>`;
    $('back').onclick = home;
    content().querySelectorAll('[data-letter]').forEach((b) => {
      b.onclick = () => showLetter(b.dataset.letter);
    });
    $('quizLetters').onclick = startAlphabetQuiz;
    $('quizCase').onclick = startCaseQuiz;
  }

  function showLetter(letter) {
    const item = D.ALPHABET.find((x) => x.letter === letter);
    if (!item) return;
    state.progress[`alphabet-letter:${letter}`] = 1;
    rememberLearned({ type: 'letter', en: letter, ru: item.name });
    save();
    speak(item.letter);
    content().innerHTML = `
      <div class="row"><button class="secondary" id="back">← Алфавит</button><span class="tag">${item.letter}</span></div>
      <div class="question" style="font-size:4rem">${item.letter} / ${item.letter.toLowerCase()}</div>
      <p class="help">Название: <strong>${escapeHTML(item.name)}</strong> · ${escapeHTML(item.tip)}</p>
      <div class="lesson-box">
        <h3>Примеры</h3>
        <ul>${item.examples.map(([en, ru]) => `<li><strong>${escapeHTML(en)}</strong> — ${escapeHTML(ru)}</li>`).join('')}</ul>
      </div>
      <div class="btnrow">
        <button class="primary" id="sayLetter">🔊 Буква</button>
        <button class="secondary" id="sayWord">🔊 Пример</button>
        <button class="secondary" id="nextLetter">Следующая →</button>
      </div>`;
    $('back').onclick = renderAlphabetHub;
    $('sayLetter').onclick = () => speak(item.letter);
    $('sayWord').onclick = () => speak(item.examples[0][0]);
    $('nextLetter').onclick = () => {
      const idx = D.ALPHABET.findIndex((x) => x.letter === letter);
      const next = D.ALPHABET[(idx + 1) % D.ALPHABET.length];
      showLetter(next.letter);
    };
  }

  function startAlphabetQuiz() {
    state.module = 'alphabet';
    state.step = 0;
    state.points = 0;
    state.queue = shuffle(D.ALPHABET).slice(0, 8).map((item) => {
      const wrong = shuffle(D.ALPHABET.filter((x) => x.letter !== item.letter)).slice(0, 3).map((x) => x.letter);
      return { prompt: `Какая буква называется «${item.name}»?`, options: shuffle([item.letter, ...wrong]), answer: item.letter, speak: item.letter };
    });
    renderChoiceQuiz('Угадай букву', () => openModule('alphabet'));
  }

  function startCaseQuiz() {
    state.module = 'alphabet';
    state.step = 0;
    state.points = 0;
    state.queue = shuffle(D.ALPHABET).slice(0, 8).map((item) => ({
      prompt: `Какая маленькая буква соответствует ${item.letter}?`,
      options: shuffle([item.letter.toLowerCase(), ...shuffle('abcdefghijklmnopqrstuvwxyz'.split('').filter((c) => c !== item.letter.toLowerCase())).slice(0, 3)]),
      answer: item.letter.toLowerCase()
    }));
    renderChoiceQuiz('Большая и маленькая буква', () => openModule('alphabet'));
  }

  /* ---------------- Vocabulary ---------------- */

  function renderVocabularyHub() {
    const topics = D.VOCAB[state.level] || D.VOCAB.A0;
    content().innerHTML = `
      <div class="row"><button class="secondary" id="back">← Модули</button><span class="tag">Слова · ${state.level}</span></div>
      <h2>📚 Слова и словарный запас</h2>
      <p class="lead">Выбери тему, изучи слова, затем проверь себя.</p>
      <div class="modules">
        ${topics.map((t, i) => `<button class="module-card" data-topic="${i}">
          <strong>${escapeHTML(t.topic)}</strong>
          <span class="muted">${t.words.length} слов</span>
        </button>`).join('')}
      </div>`;
    $('back').onclick = home;
    content().querySelectorAll('[data-topic]').forEach((b) => {
      b.onclick = () => showTopic(+b.dataset.topic);
    });
  }

  function showTopic(index) {
    const topics = D.VOCAB[state.level] || D.VOCAB.A0;
    const topic = topics[index];
    content().innerHTML = `
      <div class="row"><button class="secondary" id="back">← Темы</button><span class="tag">${escapeHTML(topic.topic)}</span></div>
      <h2>${escapeHTML(topic.topic)}</h2>
      <div class="vocab-grid">
        ${topic.words.map(([en, ru]) => `
          <div class="vocab-card">
            <strong>${escapeHTML(en)}</strong>
            <span class="muted">${escapeHTML(ru)}</span>
            <div class="btnrow" style="margin-top:8px">
              <button class="secondary" data-say="${escapeHTML(en)}" style="flex:0;padding:8px 12px">🔊</button>
            </div>
          </div>`).join('')}
      </div>
      <div class="btnrow">
        <button class="primary" id="quizEnRu">Квиз EN → RU</button>
        <button class="secondary" id="quizRuEn">Квиз RU → EN</button>
      </div>`;
    $('back').onclick = renderVocabularyHub;
    content().querySelectorAll('[data-say]').forEach((b) => {
      b.onclick = () => speak(b.dataset.say);
    });
    $('quizEnRu').onclick = () => startVocabQuiz(topic, 'enru');
    $('quizRuEn').onclick = () => startVocabQuiz(topic, 'ruen');
  }

  function startVocabQuiz(topic, dir) {
    state.module = 'vocabulary';
    state.step = 0;
    state.points = 0;
    state.queue = shuffle(topic.words).map(([en, ru]) => {
      if (dir === 'enru') {
        const wrong = shuffle(topic.words.filter((w) => w[1] !== ru)).slice(0, 3).map((w) => w[1]);
        return { prompt: `Как переводится «${en}»?`, options: shuffle([ru, ...wrong]), answer: ru, speak: en, learn: { type: 'word', en, ru } };
      }
      const wrong = shuffle(topic.words.filter((w) => w[0] !== en)).slice(0, 3).map((w) => w[0]);
      return { prompt: `Как по-английски «${ru}»?`, options: shuffle([en, ...wrong]), answer: en, learn: { type: 'word', en, ru } };
    });
    renderChoiceQuiz(`Слова: ${topic.topic}`, () => openModule('vocabulary'));
  }

  /* ---------------- Grammar ---------------- */

  function renderGrammarHub() {
    const lessons = D.GRAMMAR[state.level] || D.GRAMMAR.A0;
    content().innerHTML = `
      <div class="row"><button class="secondary" id="back">← Модули</button><span class="tag">Грамматика · ${state.level}</span></div>
      <h2>🧩 Грамматика</h2>
      <p class="lead">Правило → примеры → упражнения.</p>
      <div class="modules">
        ${lessons.map((l) => `<button class="module-card" data-lesson="${escapeHTML(l.id)}">
          <strong>${escapeHTML(l.title)}</strong>
          <span class="muted">${l.exercises.length} упражнений</span>
        </button>`).join('')}
      </div>`;
    $('back').onclick = home;
    content().querySelectorAll('[data-lesson]').forEach((b) => {
      b.onclick = () => showGrammarLesson(b.dataset.lesson);
    });
  }

  function showGrammarLesson(id) {
    const lessons = D.GRAMMAR[state.level] || D.GRAMMAR.A0;
    const lesson = lessons.find((l) => l.id === id);
    if (!lesson) return;
    content().innerHTML = `
      <div class="row"><button class="secondary" id="back">← Уроки</button><span class="tag">${state.level}</span></div>
      <h2>${escapeHTML(lesson.title)}</h2>
      <div class="lesson-box">
        <h3>Правило</h3>
        <div>${lesson.theory}</div>
        <h3 style="margin-top:12px">Примеры</h3>
        <ul>${lesson.examples.map((e) => `<li>${escapeHTML(e)}</li>`).join('')}</ul>
      </div>
      <div class="btnrow"><button class="primary" id="practice">Практиковать</button></div>`;
    $('back').onclick = renderGrammarHub;
    $('practice').onclick = () => {
      state.module = 'grammar';
      state.step = 0;
      state.points = 0;
      state.queue = lesson.exercises.map((ex) => ({
        prompt: ex.prompt,
        options: shuffle(ex.options),
        answer: ex.answer,
        learn: { type: 'grammar', en: lesson.title, ru: ex.prompt }
      }));
      renderChoiceQuiz(lesson.title, () => openModule('grammar'));
    };
  }

  /* ---------------- Pronunciation ---------------- */

  function startPronunciation() {
    const packs = D.PRONUNCIATION[state.level] || D.PRONUNCIATION.A0;
    const pack = packs[0];
    state.module = 'pronunciation';
    state.step = 0;
    state.points = 0;
    state.queue = shuffle(pack.items).map((item) => ({
      prompt: `Слушай и выбери слово`,
      help: `${pack.tip} · ${item.ipa}`,
      options: shuffle([item.word, ...item.distractors]),
      answer: item.word,
      speak: item.word,
      autoSpeak: true,
      learn: { type: 'pronunciation', en: item.word, ru: item.ipa }
    }));
    renderChoiceQuiz(pack.title, home, true);
  }

  /* ---------------- Listening ---------------- */

  function renderListeningHub() {
    const list = D.LISTENING[state.level] || D.LISTENING.A0;
    content().innerHTML = `
      <div class="row"><button class="secondary" id="back">← Модули</button><span class="tag">Аудирование · ${state.level}</span></div>
      <h2>🎧 Аудирование</h2>
      <p class="lead">Слушай короткий текст (озвучка браузера) и отвечай на вопросы.</p>
      <div class="modules">
        ${list.map((item) => `<button class="module-card" data-listen="${escapeHTML(item.id)}">
          <strong>${escapeHTML(item.title)}</strong>
          <span class="muted">${item.questions.length} вопроса</span>
        </button>`).join('')}
      </div>`;
    $('back').onclick = home;
    content().querySelectorAll('[data-listen]').forEach((b) => {
      b.onclick = () => startListening(b.dataset.listen);
    });
  }

  function startListening(id) {
    const list = D.LISTENING[state.level] || D.LISTENING.A0;
    const item = list.find((x) => x.id === id);
    if (!item) return;
    state.lesson = item;
    state.listenRevealed = false;
    state.module = 'listening';
    state.step = 0;
    state.points = 0;
    content().innerHTML = `
      <div class="row"><button class="secondary" id="back">← Список</button><span class="tag">${escapeHTML(item.title)}</span></div>
      <h2>${escapeHTML(item.title)}</h2>
      <p class="lead">Сначала прослушай текст. Текст можно открыть после первого прослушивания.</p>
      <div class="btnrow">
        <button class="primary" id="play">🔊 Слушать</button>
        <button class="secondary" id="reveal">Показать текст</button>
      </div>
      <div id="scriptBox" class="lesson-box hidden"><em>${escapeHTML(item.text)}</em></div>
      <div class="btnrow"><button class="primary" id="goQ">Перейти к вопросам</button></div>`;
    $('back').onclick = renderListeningHub;
    $('play').onclick = () => {
      speak(item.text);
      state.listenRevealed = true;
    };
    $('reveal').onclick = () => {
      if (!state.listenRevealed) {
        say('Сначала нажми «Слушать».', 'thinking');
        return;
      }
      $('scriptBox').classList.remove('hidden');
    };
    $('goQ').onclick = () => {
      state.queue = item.questions.map((q) => ({
        prompt: q.q,
        options: shuffle(q.options),
        answer: q.answer,
        learn: { type: 'listening', en: item.title, ru: q.q }
      }));
      state.step = 0;
      state.points = 0;
      renderChoiceQuiz(`Аудирование: ${item.title}`, () => openModule('listening'));
    };
  }

  /* ---------------- Sentences ---------------- */

  function startSentences() {
    const list = D.SENTENCES[state.level] || D.SENTENCES.A0;
    state.module = 'sentences';
    state.step = 0;
    state.points = 0;
    state.queue = shuffle(list);
    renderSentenceStep();
  }

  function renderSentenceStep() {
    const total = state.queue.length;
    if (state.step >= total) return finishScreen('Предложения собраны!', state.points, total);
    const item = state.queue[state.step];
    const parts = item.en.split(' ');
    const choices = shuffle(parts.map((word, i) => ({ word, id: i })));
    state.chosen = [];
    state.locked = false;
    content().innerHTML = chrome('✍️ Составь предложение', total) + `
      <p class="help">${escapeHTML(item.ru)}</p>
      <div class="slot" id="slot"><span class="muted">Нажимай слова по порядку</span></div>
      <div class="tokens" id="tokens">
        ${choices.map((t) => `<button class="token" data-word-id="${t.id}">${escapeHTML(t.word)}</button>`).join('')}
      </div>
      <div id="feedback" class="banner hidden"></div>
      <div class="btnrow">
        <button class="secondary" id="clear">Очистить</button>
        <button class="primary" id="check">Проверить</button>
        <button class="primary hidden" id="next">Дальше →</button>
      </div>`;
    $('back').onclick = home;
    const redraw = () => {
      $('slot').innerHTML = state.chosen.length
        ? state.chosen.map((id) => `<button class="token" data-remove="${id}">${escapeHTML(parts[id])} ×</button>`).join('')
        : '<span class="muted">Нажимай слова по порядку</span>';
      $('slot').querySelectorAll('[data-remove]').forEach((b) => {
        b.onclick = () => {
          if (state.locked) return;
          state.chosen = state.chosen.filter((x) => x !== Number(b.dataset.remove));
          redraw();
        };
      });
      content().querySelectorAll('[data-word-id]').forEach((b) => {
        b.disabled = state.chosen.includes(Number(b.dataset.wordId));
      });
    };
    content().querySelectorAll('[data-word-id]').forEach((b) => {
      b.onclick = () => {
        if (state.locked) return;
        state.chosen.push(Number(b.dataset.wordId));
        redraw();
      };
    });
    $('clear').onclick = () => {
      if (!state.locked) {
        state.chosen = [];
        redraw();
      }
    };
    $('check').onclick = () => {
      if (state.chosen.length !== parts.length) {
        say('Сначала используй все слова!', 'thinking');
        return;
      }
      state.locked = true;
      const built = state.chosen.map((i) => parts[i]).join(' ');
      const ok = built.toLowerCase() === item.en.toLowerCase();
      if (ok) {
        state.points++;
        rememberLearned({ type: 'sentence', en: item.en, ru: item.ru });
      } else {
        rememberMistake({ type: 'sentence', en: item.en, ru: item.ru, prompt: item.ru });
      }
      save();
      $('feedback').classList.remove('hidden');
      $('feedback').className = `banner ${ok ? 'ok' : 'bad'}`;
      $('feedback').textContent = ok ? '✅ Excellent! Правильно.' : `Правильный порядок: ${item.en}`;
      say(ok ? 'Супер! Предложение собрано!' : 'Почти! Смотри правильный порядок.', ok ? 'happy' : 'sad');
      $('clear').classList.add('hidden');
      $('check').classList.add('hidden');
      $('next').classList.remove('hidden');
    };
    $('next').onclick = () => {
      state.step++;
      renderSentenceStep();
    };
  }

  /* ---------------- Dialogues ---------------- */

  function renderDialoguesHub() {
    const list = D.DIALOGUES[state.level] || D.DIALOGUES.A0;
    content().innerHTML = `
      <div class="row"><button class="secondary" id="back">← Модули</button><span class="tag">Диалоги · ${state.level}</span></div>
      <h2>💬 Диалоги</h2>
      <p class="lead">Реальные короткие разговоры с вопросами на понимание.</p>
      <div class="modules">
        ${list.map((d) => `<button class="module-card" data-dialog="${escapeHTML(d.id)}">
          <strong>${escapeHTML(d.title)}</strong>
          <span class="muted">${d.lines.length} реплик</span>
        </button>`).join('')}
      </div>`;
    $('back').onclick = home;
    content().querySelectorAll('[data-dialog]').forEach((b) => {
      b.onclick = () => showDialogue(b.dataset.dialog);
    });
  }

  function showDialogue(id) {
    const list = D.DIALOGUES[state.level] || D.DIALOGUES.A0;
    const d = list.find((x) => x.id === id);
    if (!d) return;
    content().innerHTML = `
      <div class="row"><button class="secondary" id="back">← Диалоги</button><span class="tag">${escapeHTML(d.title)}</span></div>
      <h2>${escapeHTML(d.title)}</h2>
      <div class="dialogue">
        ${d.lines.map((line, i) => {
          const side = ['A', 'Waiter', 'Manager', 'Guest'].includes(line.who)
            ? 'a'
            : (['B', 'You', 'Clerk'].includes(line.who) ? 'b' : (i % 2 ? 'b' : 'a'));
          return `<div class="bubble ${side}">
            <span class="who">${escapeHTML(line.who)}</span>
            ${escapeHTML(line.text)}
          </div>`;
        }).join('')}
      </div>
      <div class="btnrow">
        <button class="secondary" id="playDialog">🔊 Прослушать</button>
        <button class="primary" id="practiceDialog">Задания</button>
      </div>`;
    $('back').onclick = renderDialoguesHub;
    $('playDialog').onclick = () => speak(d.lines.map((l) => l.text).join('. '));
    $('practiceDialog').onclick = () => {
      state.module = 'dialogues';
      state.step = 0;
      state.points = 0;
      state.queue = d.tasks.filter((t) => t.type === 'choice').map((t) => ({
        prompt: t.prompt,
        options: shuffle(t.options),
        answer: t.answer,
        learn: { type: 'dialogue', en: d.title, ru: t.prompt }
      }));
      renderChoiceQuiz(`Диалог: ${d.title}`, () => openModule('dialogues'));
    };
  }

  /* ---------------- Daily ---------------- */

  function renderDaily() {
    const tasks = dailyTasks();
    content().innerHTML = `
      <div class="row"><button class="secondary" id="back">← Модули</button><span class="tag">${todayKey()}</span></div>
      <h2>📅 Ежедневные задания</h2>
      <p class="lead">Четыре небольших шага на сегодня для уровня ${state.level}.</p>
      <div class="task-list">
        ${tasks.map((t) => {
          const done = state.daily.done.includes(t.id);
          return `<button class="task-item ${done ? 'done' : ''}" data-task="${escapeHTML(t.id)}" data-kind="${escapeHTML(t.kind)}">
            <div class="check">${done ? '✓' : ''}</div>
            <div>
              <strong>${escapeHTML(t.title)}</strong>
              <div class="muted">${escapeHTML(t.detail)}</div>
            </div>
          </button>`;
        }).join('')}
      </div>
      <div class="banner">Выполнено: ${tasks.filter((t) => state.daily.done.includes(t.id)).length} / ${tasks.length}. Нажми задание, чтобы перейти в нужный модуль и отметить его.</div>`;
    $('back').onclick = home;
    content().querySelectorAll('[data-task]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.task;
        if (!state.daily.done.includes(id)) {
          state.daily.done.push(id);
          state.xp += 5;
          state.coins += 1;
          save();
          progressBar();
          say('Задание дня отмечено! +5 XP', 'happy');
        }
        const kind = b.dataset.kind;
        if (kind && kind !== 'review' && kind !== 'daily') openModule(kind);
        else renderDaily();
      };
    });
  }

  /* ---------------- Review ---------------- */

  function startReview() {
    state.module = 'review';
    const fromMistakes = state.mistakes.filter((m) => m.en && m.ru).slice(-20);
    const fromLearned = state.learned.filter((m) => m.en && m.ru).slice(-20);
    let pool = [...fromMistakes, ...fromLearned];

    if (pool.length < 6) {
      const vocab = (D.VOCAB[state.level] || D.VOCAB.A0).flatMap((t) => t.words.map(([en, ru]) => ({ type: 'word', en, ru })));
      pool = pool.concat(pickN(vocab, 10));
    }

    const unique = [];
    const seen = new Set();
    pool.forEach((item) => {
      const key = `${item.en}|${item.ru}`;
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(item);
      }
    });

    state.step = 0;
    state.points = 0;
    state.queue = shuffle(unique).slice(0, 8).map((item) => {
      const others = unique.filter((x) => x.ru !== item.ru).map((x) => x.ru);
      const options = shuffle([item.ru, ...pickN(others, 3)]);
      while (options.length < 2) options.push('—');
      return {
        prompt: `Вспомни: «${item.en}»`,
        options,
        answer: item.ru,
        speak: /[a-z]/i.test(item.en) ? item.en : undefined,
        learn: item
      };
    });

    if (!state.queue.length) {
      content().innerHTML = `
        <div class="row"><button class="secondary" id="back">← Модули</button></div>
        <h2>🔁 Повторение</h2>
        <p class="lead">Пока мало материала для повторения. Пройди алфавит, слова или грамматику.</p>
        <div class="btnrow"><button class="primary" id="goVocab">К словам</button></div>`;
      $('back').onclick = home;
      $('goVocab').onclick = () => openModule('vocabulary');
      return;
    }
    renderChoiceQuiz('Повторение изученного', home);
  }

  /* ---------------- Tests ---------------- */

  function startTest() {
    const questions = D.TESTS[state.level] || D.TESTS.A0;
    state.module = 'tests';
    state.step = 0;
    state.points = 0;
    state.queue = shuffle(questions).map((q) => ({
      prompt: q.q,
      options: shuffle(q.options),
      answer: q.answer
    }));
    renderChoiceQuiz(`Итоговый тест · ${state.level}`, home);
  }

  /* ---------------- Shared choice quiz ---------------- */

  function renderChoiceQuiz(title, onBack, withSpeakButton = false) {
    const total = state.queue.length;
    if (state.step >= total) {
      const ratio = state.points / Math.max(total, 1);
      if (state.module === 'tests') {
        const pass = ratio >= 0.7;
        say(pass ? 'Тест сдан! Отличный результат!' : 'Повтори темы и попробуй снова.', pass ? 'happy' : 'thinking');
      }
      return finishScreen(title, state.points, total);
    }

    const item = state.queue[state.step];
    state.locked = false;
    content().innerHTML = chrome(title, total) + `
      <div class="question">${escapeHTML(item.prompt)}</div>
      ${item.help ? `<p class="help">${escapeHTML(item.help)}</p>` : '<p class="help">Выбери правильный ответ</p>'}
      ${item.speak || withSpeakButton ? `<div class="btnrow" style="justify-content:center"><button class="secondary" id="speakBtn" style="flex:0">🔊 Слушать</button></div>` : ''}
      <div class="answers">
        ${item.options.map((o) => `<button class="answer" data-answer="${escapeHTML(o)}">${escapeHTML(o)}</button>`).join('')}
      </div>
      <div id="feedback" class="banner hidden"></div>
      <div class="btnrow"><button id="next" class="primary hidden">Дальше →</button></div>`;

    $('back').onclick = onBack;
    if ($('speakBtn') && item.speak) {
      $('speakBtn').onclick = () => speak(item.speak);
      if (item.autoSpeak) setTimeout(() => speak(item.speak), 250);
    }

    content().querySelectorAll('[data-answer]').forEach((btn) => {
      btn.onclick = () => {
        if (state.locked) return;
        state.locked = true;
        const chosen = btn.dataset.answer;
        const ok = chosen === item.answer;
        if (ok) {
          state.points++;
          if (item.learn) rememberLearned(item.learn);
        } else {
          rememberMistake({
            type: item.learn?.type || 'quiz',
            en: item.learn?.en || item.answer,
            ru: item.learn?.ru || item.prompt,
            prompt: item.prompt
          });
        }
        save();
        btn.classList.add(ok ? 'correct' : 'wrong');
        content().querySelectorAll('[data-answer]').forEach((b) => {
          b.disabled = true;
          if (b.dataset.answer === item.answer) b.classList.add('correct');
        });
        $('feedback').classList.remove('hidden');
        $('feedback').className = `banner ${ok ? 'ok' : 'bad'}`;
        $('feedback').textContent = ok ? '✅ Правильно!' : `Правильный ответ: ${item.answer}`;
        say(ok ? 'Amazing! ⭐' : 'Ничего страшного, запомним это.', ok ? 'happy' : 'sad');
        $('next').classList.remove('hidden');
      };
    });

    $('next').onclick = () => {
      state.step++;
      renderChoiceQuiz(title, onBack, withSpeakButton);
    };
  }

  /* ---------------- Wire chrome ---------------- */

  function init() {
    progressBar();
    if (window.speechSynthesis) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
    }
    $('pet').onclick = () => {
      const phrases = state.mode === 'child'
        ? ['Мур-р! Давай выучим новое слово!', 'Meow! Ты сегодня супер!', 'Purr! Выбери любой модуль!']
        : ['Готов потренировать диалоги?', 'Короткая практика каждый день работает лучше всего.', 'Можем повторить ошибки из модуля Review.'];
      say(phrases[Math.floor(Math.random() * phrases.length)], 'happy');
    };
    $('catButton').onclick = $('pet').onclick;
    $('catButton').onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        $('pet').click();
      }
    };
    $('hint').onclick = () => {
      const tip = D.TIPS[state.module] || 'Выбери модуль слева на главном экране и пройди упражнения.';
      say(tip, 'thinking');
    };

    if (!state.onboardingDone) onboarding();
    else {
      home();
      say(state.mode === 'child' ? 'Привет! Я Пушик. Выбирай модуль!' : 'С возвращением. Выберите раздел.', 'waving');
    }
  }

  init();
})();
