/* ============================================
   LE TABELLINE DI CHIARA ✨
   Activities Implementation — v2
   ============================================ */

const Activities = {};

/* ============================================
   1. CANTATEBELLINA 🎵
   Spotify-like lyrics player with speed control
   ============================================ */
Activities.canta = {
  playing: false,
  currentTable: 2,
  beatTimer: null,
  beatStep: 0,
  baseBPM: 72,

  speeds: [
    { label: '🐢 Lenta', multiplier: 0.6 },
    { label: '🚶 Normale', multiplier: 1.0 },
    { label: '🏃 Veloce', multiplier: 1.5 },
    { label: '🚀 Super', multiplier: 2.0 },
  ],
  currentSpeedIdx: 1,

  getBeatMs() {
    const bpm = this.baseBPM * this.speeds[this.currentSpeedIdx].multiplier;
    return (60 / bpm) * 1000;
  },

  // Famous melodies: each entry is an array of [frequency, relativeDuration]
  // Duration is relative to beat (1=full beat, 0.5=half beat)
  famousMelodies: {
    2: { // Twinkle Twinkle Little Star
      name: '✨ Twinkle Twinkle',
      notes: [261.63,261.63,392.00,392.00,440.00,440.00,392.00, 349.23,349.23,329.63,329.63,293.66,293.66,261.63, 392.00,392.00,349.23,349.23,329.63,329.63,293.66, 392.00,392.00,349.23,349.23,329.63,329.63,293.66, 261.63,261.63,392.00,392.00,440.00,440.00,392.00, 349.23,349.23,329.63,329.63,293.66,293.66,261.63]
    },
    3: { // Fra Martino (Frère Jacques)
      name: '🔔 Fra Martino',
      notes: [261.63,293.66,329.63,261.63, 261.63,293.66,329.63,261.63, 329.63,349.23,392.00,392.00, 329.63,349.23,392.00,392.00, 392.00,440.00,392.00,349.23,329.63,261.63, 392.00,440.00,392.00,349.23,329.63,261.63, 261.63,196.00,261.63,261.63, 261.63,196.00,261.63,261.63]
    },
    4: { // Ode to Joy (Inno alla Gioia)
      name: '🎵 Inno alla Gioia',
      notes: [329.63,329.63,349.23,392.00, 392.00,349.23,329.63,293.66, 261.63,261.63,293.66,329.63, 329.63,293.66,293.66, 329.63,329.63,349.23,392.00, 392.00,349.23,329.63,293.66, 261.63,261.63,293.66,329.63, 293.66,261.63,261.63]
    },
    5: { // La Bella Lavanderina
      name: '👗 La Bella Lavanderina',
      notes: [392.00,392.00,440.00,493.88, 523.25,523.25,493.88,440.00, 392.00,440.00,493.88,440.00, 392.00,392.00, 392.00,392.00,440.00,493.88, 523.25,523.25,493.88,440.00, 392.00,440.00,493.88,440.00, 392.00,392.00]
    },
    6: { // Oh Che Bel Castello
      name: '🏰 Oh Che Bel Castello',
      notes: [329.63,329.63,329.63,392.00, 440.00,440.00,392.00, 329.63,329.63,329.63,392.00,440.00, 392.00,329.63, 329.63,392.00,440.00,523.25, 493.88,440.00,392.00, 329.63,392.00,440.00,392.00, 329.63,329.63]
    },
    7: { // Giro Giro Tondo
      name: '🔄 Giro Giro Tondo',
      notes: [392.00,392.00,440.00,392.00, 349.23,329.63,293.66, 293.66,329.63,349.23,392.00, 440.00,392.00, 392.00,392.00,440.00,392.00, 349.23,329.63,293.66, 293.66,329.63,349.23, 293.66,261.63]
    },
    8: { // London Bridge
      name: '🌉 London Bridge',
      notes: [392.00,440.00,392.00,349.23, 329.63,349.23,392.00, 293.66,329.63,349.23, 329.63,349.23,392.00, 392.00,440.00,392.00,349.23, 329.63,349.23,392.00, 293.66,392.00,329.63, 261.63]
    },
    9: { // Happy Birthday
      name: '🎂 Happy Birthday',
      notes: [261.63,261.63,293.66,261.63, 349.23,329.63, 261.63,261.63,293.66,261.63, 392.00,349.23, 261.63,261.63,523.25,440.00, 349.23,329.63,293.66, 466.16,466.16,440.00,349.23, 392.00,349.23]
    },
    10: { // Tanti Auguri / Victory fanfare
      name: '🏆 Fanfara della Vittoria',
      notes: [261.63,261.63,261.63,349.23, 329.63,329.63,329.63,523.25, 493.88,440.00,493.88,523.25, 392.00,392.00, 261.63,329.63,392.00,523.25, 493.88,440.00,392.00,349.23, 329.63,293.66, 523.25,523.25]
    }
  },

  init() {
    const c = document.getElementById('activity-container');
    c.innerHTML = `
      <div class="canta-player">
        <div class="canta-track-selector" id="canta-tracks"></div>
        <div class="canta-now-playing" id="canta-player-card">
          <div class="canta-album-art" id="canta-art">🎵</div>
          <div class="canta-track-title" id="canta-title">Scegli una tabellina!</div>
          <div class="canta-track-subtitle" id="canta-subtitle">Le Tabelline di Chiara</div>
          <div class="canta-lyrics-container" id="canta-lyrics"></div>
          <div class="canta-controls">
            <button class="canta-ctrl-btn" onclick="Activities.canta.prev()">⏮️</button>
            <button class="canta-ctrl-btn canta-play-btn" id="canta-play-btn" onclick="Activities.canta.togglePlay()">▶️</button>
            <button class="canta-ctrl-btn" onclick="Activities.canta.next()">⏭️</button>
          </div>
          <div class="canta-speed-control" id="canta-speed-control">
            <span class="canta-speed-label">Velocità musica:</span>
          </div>
        </div>
      </div>
    `;
    this.renderTracks();
    this.renderSpeedButtons();
    this.selectTable(2);
  },

  renderTracks() {
    const container = document.getElementById('canta-tracks');
    container.innerHTML = '';
    for (let t = 2; t <= 10; t++) {
      const btn = document.createElement('button');
      btn.className = 'canta-track-btn';
      btn.id = `canta-track-${t}`;
      btn.textContent = `${t}`;
      btn.addEventListener('click', () => this.selectTable(t));
      container.appendChild(btn);
    }
  },

  renderSpeedButtons() {
    const container = document.getElementById('canta-speed-control');
    this.speeds.forEach((s, i) => {
      const btn = document.createElement('button');
      btn.className = 'canta-speed-btn';
      btn.id = `canta-speed-${i}`;
      btn.textContent = s.label;
      if (i === this.currentSpeedIdx) btn.classList.add('active');
      btn.addEventListener('click', () => this.setSpeed(i));
      container.appendChild(btn);
    });
  },

  setSpeed(idx) {
    this.currentSpeedIdx = idx;
    document.querySelectorAll('.canta-speed-btn').forEach((b, i) => {
      b.classList.toggle('active', i === idx);
    });
    if (this.playing) {
      clearInterval(this.beatTimer);
      this.startBeatTimer();
    }
  },

  selectTable(t) {
    this.stop();
    this.currentTable = t;
    document.querySelectorAll('.canta-track-btn').forEach(b => b.classList.remove('active'));
    const activeBtn = document.getElementById(`canta-track-${t}`);
    if (activeBtn) activeBtn.classList.add('active');
    const data = App.lyrics[t];
    document.getElementById('canta-art').textContent = data.art;
    document.getElementById('canta-art').style.background = data.artBg;
    document.getElementById('canta-title').textContent = data.title;
    document.getElementById('canta-subtitle').textContent = 'Le Tabelline di Chiara';
    document.getElementById('canta-art').classList.remove('playing');
    // Show ALL lyrics statically
    this.renderLyrics(data.lines);
  },

  renderLyrics(lines) {
    const container = document.getElementById('canta-lyrics');
    container.innerHTML = '';
    lines.forEach((line) => {
      const div = document.createElement('div');
      div.className = 'canta-lyric-line active';
      div.textContent = line;
      container.appendChild(div);
    });
  },

  togglePlay() {
    if (this.playing) this.stop(); else this.play();
  },

  play() {
    this.playing = true;
    this.beatStep = 0;
    document.getElementById('canta-play-btn').textContent = '⏸️';
    document.getElementById('canta-art').classList.add('playing');
    App.getAudioCtx();
    this.playBeat();
    this.startBeatTimer();
  },

  startBeatTimer() {
    this.beatTimer = setInterval(() => this.playBeat(), this.getBeatMs());
  },

  playBeat() {
    if (!this.playing) return;
    const melody = this.famousMelodies[this.currentTable] || this.famousMelodies[2];
    const notes = melody.notes;
    const beatDurSec = this.getBeatMs() / 1000;
    const freq = notes[this.beatStep % notes.length];
    App.playNote(freq, beatDurSec * 0.7, 0, 'triangle', 0.09);
    // Bass note on even beats
    if (this.beatStep % 2 === 0) App.playNote(freq / 2, beatDurSec * 1.2, 0, 'sine', 0.04);
    // Light percussive click
    if (this.beatStep % 4 === 0) App.playNote(freq * 2, 0.05, 0, 'sine', 0.02);
    this.beatStep++;
  },

  stop() {
    this.playing = false;
    const btn = document.getElementById('canta-play-btn');
    if (btn) btn.textContent = '▶️';
    const art = document.getElementById('canta-art');
    if (art) art.classList.remove('playing');
    clearInterval(this.beatTimer);
    this.beatStep = 0;
  },

  prev() { this.selectTable(this.currentTable > 2 ? this.currentTable - 1 : 10); },
  next() { this.selectTable(this.currentTable < 10 ? this.currentTable + 1 : 2); },
  cleanup() { this.stop(); }
};

/* ============================================
   2. QUIZ LAMPO ⚡
   ============================================ */
Activities.quiz = {
  score: 0, streak: 0, total: 0, maxQuestions: 15,
  timerVal: 100, timerInterval: null, currentQ: null, active: false,

  init() {
    this.score = 0; this.streak = 0; this.total = 0; this.active = false;
    const c = document.getElementById('activity-container');
    const pId = 'power_hint';
    const hasPower = (App.inventory[pId] || 0) > 0;
    c.innerHTML = `
      <div class="start-screen">
        <div class="start-emoji">⚡</div>
        <h3>Quiz Lampo!</h3>
        <p>Rispondi a ${this.maxQuestions} domande il più velocemente possibile!</p>
        ${hasPower ? `<div style="margin: 16px 0; font-size: 16px;"><label><input type="checkbox" id="use-power-hint" style="transform: scale(1.5); margin-right: 8px;"> Usa Suggerimento 💡 (Ne hai ${App.inventory[pId]})</label></div>` : ''}
        <button class="btn btn-primary btn-lg" onclick="Activities.quiz.start()">Inizia! 🚀</button>
      </div>`;
  },

  start() {
    const usePower = document.getElementById('use-power-hint') && document.getElementById('use-power-hint').checked;
    if (usePower) App.consumeItem('power_hint');

    this.score = 0; this.streak = 0; this.total = 0; this.active = true;
    this.hintsRemaining = usePower ? 3 : 0; // 3 hints total per round if active
    const c = document.getElementById('activity-container');
    c.innerHTML = `
      <div class="game-panel">
        <div class="game-stats">
          <div class="stat-item"><div class="stat-value" id="quiz-score">0</div><div class="stat-label">Punti</div></div>
          <div class="stat-item">
            <div class="quiz-streak" id="quiz-streak" style="display:none">
              <span class="streak-fire">🔥</span><span class="streak-count" id="quiz-streak-count">0</span>
            </div><div class="stat-label">Streak</div>
          </div>
          <div class="stat-item"><div class="stat-value" id="quiz-remaining">${this.maxQuestions}</div><div class="stat-label">Restanti</div></div>
        </div>
        <div class="quiz-timer-bar"><div class="quiz-timer-fill" id="quiz-timer-fill" style="width:100%"></div></div>
        <div class="game-question" id="quiz-question"></div>
        <div class="feedback-text" id="quiz-feedback">&nbsp;</div>
        <div class="quiz-options" id="quiz-options"></div>
        <div id="quiz-hints-container" style="margin-top:16px; min-height:36px;"></div>
      </div>`;
    this.nextQuestion();
  },

  nextQuestion() {
    if (this.total >= this.maxQuestions) { this.finish(); return; }
    this.currentQ = App.randomQuestion();
    this.timerVal = 100;
    document.getElementById('quiz-question').textContent = `${this.currentQ.a} × ${this.currentQ.b} = ?`;
    document.getElementById('quiz-feedback').innerHTML = '&nbsp;';
    document.getElementById('quiz-remaining').textContent = this.maxQuestions - this.total;
    const wrongs = App.generateWrongAnswers(this.currentQ.answer, 3);
    const options = App.shuffle([this.currentQ.answer, ...wrongs]);
    const container = document.getElementById('quiz-options');
    container.innerHTML = '';
    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option'; btn.textContent = opt;
      btn.addEventListener('click', () => this.answer(opt, btn));
      container.appendChild(btn);
    });
    
    const hintsContainer = document.getElementById('quiz-hints-container');
    if (hintsContainer) {
      if (this.hintsRemaining > 0) {
        hintsContainer.innerHTML = `<button class="btn btn-secondary btn-sm" onclick="Activities.quiz.useHint()">💡 Usa Aiuto (${this.hintsRemaining})</button>`;
      } else {
        hintsContainer.innerHTML = '';
      }
    }

    clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      this.timerVal -= 1;
      document.getElementById('quiz-timer-fill').style.width = `${this.timerVal}%`;
      if (this.timerVal <= 0) this.answer(null, null);
    }, 50);
  },

  answer(val, btn) {
    if (!this.active) return;
    clearInterval(this.timerInterval);
    this.total++;
    const correct = val === this.currentQ.answer;
    const feedback = document.getElementById('quiz-feedback');
    document.querySelectorAll('.quiz-option').forEach(b => {
      b.style.pointerEvents = 'none';
      if (parseInt(b.textContent) === this.currentQ.answer) b.classList.add('correct');
    });
    const hintsContainer = document.getElementById('quiz-hints-container');
    if (hintsContainer) hintsContainer.innerHTML = '';

    App.trackAnswer(this.currentQ.a, this.currentQ.b, correct);
    if (correct) {
      this.score++; this.streak++;
      if (btn) btn.classList.add('correct');
      feedback.textContent = 'Perfetto! ✨'; feedback.className = 'feedback-text correct';
      App.playCorrectSound();
      const streakEl = document.getElementById('quiz-streak');
      const streakCount = document.getElementById('quiz-streak-count');
      if (this.streak >= 2) { streakEl.style.display = 'flex'; streakCount.textContent = this.streak; }
      if (this.streak >= 5) App.launchConfetti();
    } else {
      this.streak = 0;
      if (btn) btn.classList.add('wrong');
      feedback.textContent = `Era ${this.currentQ.answer} 😊`; feedback.className = 'feedback-text wrong';
      App.playWrongSound();
      document.getElementById('quiz-streak').style.display = 'none';
    }
    document.getElementById('quiz-score').textContent = this.score;
    setTimeout(() => { if (this.active) this.nextQuestion(); }, 1200);
  },

  useHint() {
    if (this.hintsRemaining <= 0 || !this.active) return;
    this.hintsRemaining--;
    const hintsContainer = document.getElementById('quiz-hints-container');
    if (hintsContainer) hintsContainer.innerHTML = ''; // Hide button after use
    
    // Find wrong options
    const btns = Array.from(document.querySelectorAll('.quiz-option'));
    const wrongBtns = btns.filter(b => parseInt(b.textContent) !== this.currentQ.answer && b.style.visibility !== 'hidden');
    if (wrongBtns.length > 0) {
      // Hide one random wrong button
      wrongBtns[Math.floor(Math.random() * wrongBtns.length)].style.visibility = 'hidden';
      App.playClickSound();
    }
  },

  finish() {
    this.active = false; clearInterval(this.timerInterval);
    const stars = this.score >= 14 ? 3 : this.score >= 10 ? 2 : 1;
    App.showSuccess('Quiz Completato! ⚡', `${this.score} su ${this.maxQuestions} corrette!`, stars, stars * 12,
      { perfectQuiz: this.score === this.maxQuestions, streak: this.streak });
  },
  onTableChange() {}, cleanup() { this.active = false; clearInterval(this.timerInterval); }
};

/* ============================================
   3. BUBBLE POP 🫧
   ============================================ */
Activities.bubble = {
  score: 0, total: 0, maxRounds: 12, currentQ: null, active: false,

  init() {
    this.score = 0; this.total = 0; this.active = false;
    const c = document.getElementById('activity-container');
    c.innerHTML = `
      <div class="start-screen">
        <div class="start-emoji">🫧</div><h3>Bubble Pop!</h3>
        <p>Scoppia la bolla con la risposta giusta!</p>
        <button class="btn btn-primary btn-lg" onclick="Activities.bubble.start()">Inizia! 🫧</button>
      </div>`;
  },

  start() {
    this.score = 0; this.total = 0; this.active = true;
    const c = document.getElementById('activity-container');
    c.innerHTML = `
      <div class="game-panel" style="padding:16px">
        <div class="game-stats">
          <div class="stat-item"><div class="stat-value" id="bubble-score">0</div><div class="stat-label">Punti</div></div>
          <div class="stat-item"><div class="stat-value" id="bubble-round">1/${this.maxRounds}</div><div class="stat-label">Round</div></div>
        </div>
        <div class="game-question" id="bubble-question"></div>
        <div class="feedback-text" id="bubble-feedback">&nbsp;</div>
        <div class="bubble-arena bubble-grid" id="bubble-arena"></div>
      </div>`;
    this.nextRound();
  },

  nextRound() {
    if (this.total >= this.maxRounds) { this.finish(); return; }
    this.currentQ = App.randomQuestion();
    document.getElementById('bubble-question').textContent = `${this.currentQ.a} × ${this.currentQ.b} = ?`;
    document.getElementById('bubble-feedback').innerHTML = '&nbsp;';
    document.getElementById('bubble-round').textContent = `${this.total + 1}/${this.maxRounds}`;
    const arena = document.getElementById('bubble-arena'); arena.innerHTML = '';
    const wrongs = App.generateWrongAnswers(this.currentQ.answer, 5);
    const allNums = App.shuffle([this.currentQ.answer, ...wrongs]);
    const colors = ['var(--coral)', 'var(--teal)', 'var(--purple)', 'var(--pink)', 'var(--blue)', 'var(--orange)'];
    allNums.forEach((num, i) => {
      const bubble = document.createElement('div');
      bubble.className = 'bubble'; bubble.textContent = num;
      bubble.style.background = `radial-gradient(circle at 30% 30%, ${colors[i % colors.length]}, rgba(0,0,0,0.3))`;
      bubble.style.animationDelay = `${Math.random() * 2}s`;
      bubble.style.animationDuration = `${3 + Math.random() * 3}s`;
      bubble.addEventListener('click', () => this.popBubble(num, bubble));
      arena.appendChild(bubble);
    });
  },

  popBubble(num, el) {
    if (!this.active) return;
    const feedback = document.getElementById('bubble-feedback');
    if (num === this.currentQ.answer) {
      this.score++; this.total++;
      App.trackAnswer(this.currentQ.a, this.currentQ.b, true);
      el.classList.add('correct-pop');
      feedback.textContent = 'Fantastico! 🎉'; feedback.className = 'feedback-text correct';
      App.playCorrectSound();
      document.getElementById('bubble-score').textContent = this.score;
      setTimeout(() => { document.querySelectorAll('.bubble:not(.correct-pop)').forEach(b => b.classList.add('pop')); }, 200);
      setTimeout(() => this.nextRound(), 1000);
    } else {
      App.trackAnswer(this.currentQ.a, this.currentQ.b, false);
      el.classList.add('pop');
      feedback.textContent = 'Riprova! 💪'; feedback.className = 'feedback-text wrong';
      App.playWrongSound();
    }
  },

  finish() {
    this.active = false;
    const stars = this.score >= 11 ? 3 : this.score >= 8 ? 2 : 1;
    App.showSuccess('Bubble Pop Completato! 🫧', `${this.score} bolle corrette su ${this.maxRounds}!`, stars, stars * 10);
  },
  onTableChange() { if (this.active) this.start(); },
  cleanup() { this.active = false; }
};

/* ============================================
   4. MEMORIA MAGICA 🃏
   ============================================ */
Activities.memoria = {
  cards: [], flipped: [], matched: 0, totalPairs: 0, moves: 0, locked: false,

  init() {
    const c = document.getElementById('activity-container');
    c.innerHTML = `
      <div class="start-screen">
        <div class="start-emoji">🃏</div><h3>Memoria Magica!</h3>
        <p>Trova le coppie: moltiplicazione e risultato!</p>
        <button class="btn btn-primary btn-lg" onclick="Activities.memoria.start()">Inizia! 🃏</button>
      </div>`;
  },

  start() {
    this.matched = 0; this.moves = 0; this.flipped = []; this.locked = false;
    const questions = []; const tables = App.selectedTables; const used = new Set();
    while (questions.length < 6) {
      const q = App.randomQuestion(tables);
      const key = `${q.a}x${q.b}`;
      if (!used.has(key)) { used.add(key); questions.push(q); }
    }
    this.totalPairs = questions.length;
    this.cards = [];
    questions.forEach((q, i) => {
      this.cards.push({ id: `q${i}`, pairId: i, text: `${q.a}×${q.b}`, type: 'question' });
      this.cards.push({ id: `a${i}`, pairId: i, text: `${q.answer}`, type: 'answer' });
    });
    this.cards = App.shuffle(this.cards);
    const c = document.getElementById('activity-container');
    c.innerHTML = `
      <div class="game-panel">
        <div class="game-stats">
          <div class="stat-item"><div class="stat-value" id="mem-matched">0/${this.totalPairs}</div><div class="stat-label">Coppie</div></div>
          <div class="stat-item"><div class="stat-value" id="mem-moves">0</div><div class="stat-label">Mosse</div></div>
        </div>
        <div class="memory-grid" id="memory-grid" style="grid-template-columns: repeat(4, 90px)"></div>
      </div>`;
    const grid = document.getElementById('memory-grid');
    this.cards.forEach((card, index) => {
      const el = document.createElement('div');
      el.className = 'memory-card'; el.id = `mcard-${index}`;
      el.innerHTML = `<div class="memory-card-inner"><div class="memory-card-front">❓</div><div class="memory-card-back">${card.text}</div></div>`;
      el.addEventListener('click', () => this.flipCard(index));
      grid.appendChild(el);
    });
  },

  flipCard(index) {
    if (this.locked) return;
    const el = document.getElementById(`mcard-${index}`);
    if (el.classList.contains('flipped') || el.classList.contains('matched')) return;
    el.classList.add('flipped'); App.playClickSound(); this.flipped.push(index);
    if (this.flipped.length === 2) {
      this.moves++; document.getElementById('mem-moves').textContent = this.moves;
      this.locked = true;
      const [i1, i2] = this.flipped;
      const c1 = this.cards[i1], c2 = this.cards[i2];
      if (c1.pairId === c2.pairId && c1.type !== c2.type) {
        setTimeout(() => {
          document.getElementById(`mcard-${i1}`).classList.add('matched');
          document.getElementById(`mcard-${i2}`).classList.add('matched');
          this.matched++;
          document.getElementById('mem-matched').textContent = `${this.matched}/${this.totalPairs}`;
          App.playCorrectSound(); this.flipped = []; this.locked = false;
          if (this.matched === this.totalPairs) setTimeout(() => this.finish(), 500);
        }, 500);
      } else {
        setTimeout(() => {
          document.getElementById(`mcard-${i1}`).classList.remove('flipped');
          document.getElementById(`mcard-${i2}`).classList.remove('flipped');
          this.flipped = []; this.locked = false;
        }, 900);
      }
    }
  },

  finish() {
    const stars = this.moves <= 10 ? 3 : this.moves <= 16 ? 2 : 1;
    App.showSuccess('Memoria Perfetta! 🃏', `Tutte le coppie in ${this.moves} mosse!`, stars, stars * 12);
  },
  onTableChange() {}, cleanup() { this.locked = false; }
};

/* ============================================
   5. SCALA STELLARE ⭐
   ============================================ */
Activities.scala = {
  currentStep: 0, totalSteps: 10, currentQ: null, active: false,

  init() {
    this.currentStep = 0; this.active = false;
    const c = document.getElementById('activity-container');
    c.innerHTML = `
      <div class="start-screen">
        <div class="start-emoji">⭐</div><h3>Scala Stellare!</h3>
        <p>10 gradini fino al trofeo! Rispondi correttamente per salire!</p>
        <button class="btn btn-primary btn-lg" onclick="Activities.scala.start()">Inizia! ⭐</button>
      </div>`;
  },

  start() {
    this.currentStep = 0; this.active = true;
    this.render(); this.askQuestion();
  },

  render() {
    const c = document.getElementById('activity-container');
    c.innerHTML = `
      <div class="scala-container">
        <div class="scala-trophy">🏆</div>
        <div class="scala-track" id="scala-track"></div>
        <div class="scala-question-panel game-panel">
          <div class="game-question" id="scala-question"></div>
          <div class="feedback-text" id="scala-feedback">&nbsp;</div>
          <div style="display:flex; gap:12px; justify-content:center; align-items:center; flex-wrap:wrap;">
            <input type="number" class="game-input" id="scala-input" placeholder="?" autocomplete="off">
            <button class="btn btn-primary btn-sm" onclick="Activities.scala.checkAnswer()">Vai! 🚀</button>
          </div>
        </div>
      </div>`;
    const track = document.getElementById('scala-track');
    for (let i = this.totalSteps; i >= 1; i--) {
      const step = document.createElement('div');
      step.className = 'scala-step';
      if (i <= this.currentStep) step.classList.add('completed');
      if (i === this.currentStep + 1) step.classList.add('current');
      step.innerHTML = `
        <div class="scala-step-number">${i}</div>
        <div class="scala-step-star">${i <= this.currentStep ? '⭐' : '☆'}</div>
        ${i === this.currentStep + 1 ? `<div class="scala-character">${App.activeAvatar}</div>` : ''}`;
      track.appendChild(step);
    }
    const input = document.getElementById('scala-input');
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') this.checkAnswer(); });
    setTimeout(() => input.focus(), 100);
  },

  askQuestion() {
    this.currentQ = App.randomQuestion();
    const qEl = document.getElementById('scala-question');
    if (qEl) qEl.textContent = `${this.currentQ.a} × ${this.currentQ.b} = ?`;
    const input = document.getElementById('scala-input');
    if (input) { input.value = ''; input.focus(); }
    const fb = document.getElementById('scala-feedback');
    if (fb) fb.innerHTML = '&nbsp;';
  },

  checkAnswer() {
    if (!this.active) return;
    const input = document.getElementById('scala-input');
    const val = parseInt(input.value);
    const feedback = document.getElementById('scala-feedback');
    if (isNaN(val)) return;
    App.trackAnswer(this.currentQ.a, this.currentQ.b, val === this.currentQ.answer);
    if (val === this.currentQ.answer) {
      this.currentStep++;
      feedback.textContent = 'Esatto! ⭐'; feedback.className = 'feedback-text correct';
      App.playCorrectSound();
      if (this.currentStep >= this.totalSteps) {
        this.active = false;
        setTimeout(() => App.showSuccess('Hai raggiunto la vetta! 🏆', 'Tutte le stelle scalate!', 3, 40), 600);
      } else {
        setTimeout(() => { this.render(); this.askQuestion(); }, 800);
      }
    } else {
      feedback.textContent = `Era ${this.currentQ.answer}. Riprova! 💪`; feedback.className = 'feedback-text wrong';
      App.playWrongSound(); input.value = '';
      setTimeout(() => this.askQuestion(), 1500);
    }
  },
  onTableChange() {}, cleanup() { this.active = false; }
};

/* ============================================
   6. CASCATA DI NUMERI 🌊
   ============================================ */
Activities.cascata = {
  score: 0, lives: 3, currentQ: null, active: false, speed: 2,
  spawnInterval: null, animFrame: null, numbers: [],

  init() {
    this.score = 0; this.lives = 3; this.speed = 2; this.active = false; this.numbers = [];
    const c = document.getElementById('activity-container');
    const pId = 'power_vite';
    const hasPower = (App.inventory[pId] || 0) > 0;
    c.innerHTML = `
      <div class="start-screen">
        <div class="start-emoji">🌊</div><h3>Cascata di Numeri!</h3>
        <p>Clicca la risposta giusta prima che cada! Hai 3 vite!</p>
        ${hasPower ? `<div style="margin: 16px 0; font-size: 16px;"><label><input type="checkbox" id="use-power-vite" style="transform: scale(1.5); margin-right: 8px;"> Usa Vite Extra ❤️ (Ne hai ${App.inventory[pId]})</label></div>` : ''}
        <button class="btn btn-primary btn-lg" onclick="Activities.cascata.start()">Inizia! 🌊</button>
      </div>`;
  },

  start() {
    const usePower = document.getElementById('use-power-vite') && document.getElementById('use-power-vite').checked;
    if (usePower) App.consumeItem('power_vite');
    this.hasVitePower = usePower;

    this.score = 0; 
    this.lives = usePower ? 4 : 3; 
    this.speed = 1.5; 
    this.active = true; 
    this.numbers = [];
    const c = document.getElementById('activity-container');
    c.innerHTML = `
      <div class="game-panel" style="padding:16px">
        <div class="game-stats">
          <div class="stat-item"><div class="stat-value" id="cascata-score">0</div><div class="stat-label">Punti</div></div>
          <div class="stat-item"><div class="cascata-lives" id="cascata-lives">${'❤️'.repeat(this.lives)}</div><div class="stat-label">Vite</div></div>
        </div>
        <div class="game-question" id="cascata-question" style="font-size:28px; min-height:48px;"></div>
        <div class="feedback-text" id="cascata-feedback">&nbsp;</div>
        <div class="cascata-arena" id="cascata-arena"></div>
      </div>`;
    this.newQuestion();
    this.spawnInterval = setInterval(() => this.spawnNumbers(), 2500);
    this.animate();
  },

  newQuestion() {
    this.currentQ = App.randomQuestion();
    const el = document.getElementById('cascata-question');
    if (el) el.textContent = `${this.currentQ.a} × ${this.currentQ.b} = ?`;
    this.spawnNumbers();
  },

  spawnNumbers() {
    if (!this.active || !this.currentQ) return;
    const arena = document.getElementById('cascata-arena');
    if (!arena) return;
    const wrongs = App.generateWrongAnswers(this.currentQ.answer, 3);
    const nums = App.shuffle([this.currentQ.answer, ...wrongs]);
    const colors = ['var(--coral)', 'var(--teal)', 'var(--purple)', 'var(--pink)'];
    nums.forEach((num, i) => {
      const el = document.createElement('div');
      el.className = 'falling-number'; el.textContent = num;
      el.style.background = `linear-gradient(135deg, ${colors[i % colors.length]}, rgba(0,0,0,0.3))`;
      el.style.left = `${10 + (i * 22) + Math.random() * 5}%`;
      el.style.top = '-70px';
      
      const wobbleDur = 2 + Math.random() * 2;
      el.style.animation = `wobble ${wobbleDur}s ease-in-out infinite alternate`;
      
      el.addEventListener('click', () => this.catchNumber(num, el));
      arena.appendChild(el);
      
      const speedOffset = (Math.random() - 0.2) * 1.5;
      this.numbers.push({ el, y: -70, speed: Math.max(0.6, this.speed + speedOffset), num });
    });
  },

  catchNumber(num, el) {
    if (!this.active) return;
    const feedback = document.getElementById('cascata-feedback');
    if (num === this.currentQ.answer) {
      this.score++; el.classList.add('caught');
      App.trackAnswer(this.currentQ.a, this.currentQ.b, true);
      document.getElementById('cascata-score').textContent = this.score;
      feedback.textContent = 'Preso! 🎯'; feedback.className = 'feedback-text correct';
      App.playCorrectSound(); this.clearNumbers(); this.speed += 0.15;
      setTimeout(() => this.newQuestion(), 600);
    } else {
      el.classList.add('caught');
      feedback.textContent = 'Sbagliato! 😅'; feedback.className = 'feedback-text wrong';
      App.playWrongSound();
    }
  },

  clearNumbers() {
    this.numbers.forEach(n => { if (n.el && n.el.parentNode) n.el.remove(); });
    this.numbers = [];
  },

  animate() {
    if (!this.active) return;
    const arena = document.getElementById('cascata-arena');
    if (!arena) return;
    const aH = arena.offsetHeight;
    for (let i = this.numbers.length - 1; i >= 0; i--) {
      const n = this.numbers[i];
      n.y += n.speed; n.el.style.top = `${n.y}px`;
      if (n.y > aH) {
        n.el.remove();
        if (n.num === this.currentQ.answer) {
          this.lives--; this.updateLives();
          if (this.lives <= 0) { this.finish(); return; }
        }
        this.numbers.splice(i, 1);
      }
    }
    this.animFrame = requestAnimationFrame(() => this.animate());
  },

  updateLives() {
    const el = document.getElementById('cascata-lives');
    const totalLives = this.hasVitePower ? 4 : 3;
    if (el) el.textContent = '❤️'.repeat(Math.max(0, this.lives)) + '🖤'.repeat(Math.max(0, totalLives - this.lives));
  },

  finish() {
    this.active = false; clearInterval(this.spawnInterval); cancelAnimationFrame(this.animFrame);
    const stars = this.score >= 15 ? 3 : this.score >= 8 ? 2 : 1;
    App.showSuccess('Cascata Finita! 🌊', `${this.score} numeri catturati!`, stars, stars * 10);
  },
  onTableChange() { if (this.active) { this.clearNumbers(); this.newQuestion(); } },
  cleanup() { this.active = false; clearInterval(this.spawnInterval); cancelAnimationFrame(this.animFrame); }
};

/* ============================================
   X. ACCHIAPPA LA TALPA 🐹
   ============================================ */
Activities.talpa = {
  bestKey: 'chiara_best_talpa',

  init() {
    this.score = 0; this.timeLeft = 45; this.active = false;
    const best = localStorage.getItem(this.bestKey) || 0;
    const c = document.getElementById('activity-container');
    c.innerHTML = `
      <div class="start-screen">
        <div class="start-emoji">🐹</div><h3>Acchiappa la Talpa!</h3>
        <p>Colpisci la talpa con la prima risposta giusta prima che torni giù! Una talpa sbagliata ti toglie 3 secondi!</p>
        ${best > 0 ? `<div class="sfida-best" style="margin-top:10px;"><span class="sfida-best-label">Record: </span><span class="sfida-best-value">${best} Punti</span></div>` : ''}
        <div class="mt-24"><button class="btn btn-primary btn-lg" onclick="Activities.talpa.start()">Inizia! 🔨</button></div>
      </div>`;
  },

  start() {
    this.score = 0; this.timeLeft = 45; this.active = true;
    const c = document.getElementById('activity-container');
    c.innerHTML = `
      <div class="game-panel">
        <div class="sfida-timer" id="talpa-timer">${this.timeLeft}</div>
        <div class="game-stats">
          <div class="stat-item"><div class="stat-value" id="talpa-score">0</div><div class="stat-label">Punti</div></div>
        </div>
        <div class="game-question" id="talpa-question" style="font-size: 32px; min-height: 50px;"></div>
        <div class="feedback-text" id="talpa-feedback">&nbsp;</div>
        <div class="talpa-arena" id="talpa-arena" style="margin-top:20px;">
          ${Array(9).fill().map((_, i) => `<div class="talpa-hole"><div class="talpa-character" id="talpa-${i}" onclick="Activities.talpa.hit(${i})" style="bottom: -150px;"></div></div>`).join('')}
        </div>
      </div>`;
    
    this.timerInterval = setInterval(() => {
      this.timeLeft--;
      const timerEl = document.getElementById('talpa-timer');
      if (timerEl) timerEl.textContent = Math.max(0, this.timeLeft);
      if (this.timeLeft <= 0) this.finish();
    }, 1000);

    this.newRound();
  },

  newRound() {
    if (!this.active) return;
    this.currentQ = App.randomQuestion();
    const qEl = document.getElementById('talpa-question');
    if (qEl) qEl.textContent = `${this.currentQ.a} × ${this.currentQ.b} = ?`;
    
    const wrongs = App.generateWrongAnswers(this.currentQ.answer, 4);
    const nums = App.shuffle([this.currentQ.answer, ...wrongs]);
    
    const allHoles = [0,1,2,3,4,5,6,7,8];
    this.activeHoles = App.shuffle(allHoles).slice(0, 5);
    
    for(let i=0; i<9; i++) {
      const h = document.getElementById(`talpa-${i}`);
      if(h) {
        h.style.bottom = '-150px';
        h.classList.remove('hit', 'wrong');
      }
    }

    setTimeout(() => {
      if (!this.active) return;
      this.activeHoles.forEach((holeId, idx) => {
        const h = document.getElementById(`talpa-${holeId}`);
        if (h) {
          h.textContent = nums[idx];
          h.dataset.num = nums[idx];
          h.style.bottom = '10px';
        }
      });

      const showTime = Math.max(1200, 2500 - (this.score * 75));
      this.hideTimeout = setTimeout(() => {
        if (this.active) {
          document.getElementById('talpa-feedback').textContent = 'Sei troppo lento! 😟';
          document.getElementById('talpa-feedback').className = 'feedback-text wrong';
          this.newRound();
        }
      }, showTime);
    }, 400);
  },

  hit(holeId) {
    if (!this.active) return;
    const h = document.getElementById(`talpa-${holeId}`);
    if (!h || h.style.bottom === '-150px') return;

    const num = parseInt(h.dataset.num);
    clearTimeout(this.hideTimeout);

    if (num === this.currentQ.answer) {
      this.score++;
      App.trackAnswer(this.currentQ.a, this.currentQ.b, true);
      document.getElementById('talpa-score').textContent = this.score;
      document.getElementById('talpa-feedback').textContent = 'Preso! 🎯';
      document.getElementById('talpa-feedback').className = 'feedback-text correct';
      App.playCorrectSound();
      h.classList.add('hit');
    } else {
      App.playWrongSound();
      document.getElementById('talpa-feedback').textContent = 'Sbagliato! 😅 (-3s)';
      document.getElementById('talpa-feedback').className = 'feedback-text wrong';
      h.classList.add('wrong');
      this.timeLeft = Math.max(0, this.timeLeft - 3);
      document.getElementById('talpa-timer').textContent = this.timeLeft;
    }
    
    for(let i=0; i<9; i++) {
      const m = document.getElementById(`talpa-${i}`);
      if(m) setTimeout(() => m.style.bottom = '-150px', 250);
    }

    setTimeout(() => this.newRound(), 700);
  },

  finish() {
    this.active = false;
    clearInterval(this.timerInterval);
    clearTimeout(this.hideTimeout);
    const prevBest = parseInt(localStorage.getItem(this.bestKey) || '0');
    let isNewRecord = false;
    if (this.score > prevBest) {
      localStorage.setItem(this.bestKey, this.score);
      isNewRecord = true;
    }
    
    const xp = this.score * 5;
    const stars = this.score > 20 ? 3 : this.score > 10 ? 2 : 1;
    let msg = `Hai colpito ${this.score} talpe corrette!`;
    if (isNewRecord) msg += ' Nuovo Record Assoluto! 🏆';
    
    App.showSuccess('Tempo Scaduto!', msg, stars, xp);
  },

  cleanup() {
    this.active = false;
    clearInterval(this.timerInterval);
    clearTimeout(this.hideTimeout);
  }
};

/* ============================================
   7. SFIDA A TEMPO ⏱️
   ============================================ */
Activities.sfida = {
  score: 0, timeLeft: 60, currentQ: null, active: false, timer: null,
  bestKey: 'chiara_sfida_best',

  init() {
    this.score = 0; this.timeLeft = 60; this.active = false;
    const best = localStorage.getItem(this.bestKey) || 0;
    const c = document.getElementById('activity-container');
    const pId = 'power_tempo';
    const hasPower = (App.inventory[pId] || 0) > 0;
    c.innerHTML = `
      <div class="start-screen">
        <div class="start-emoji">⏱️</div><h3>Sfida a Tempo!</h3>
        <p>60 secondi per rispondere a più domande possibili!</p>
        ${best > 0 ? `<div class="sfida-best"><span class="sfida-best-label">Record: </span><span class="sfida-best-value">${best} ⭐</span></div>` : ''}
        <div class="mt-24">
          ${hasPower ? `<div style="margin-bottom:16px; font-size:16px;"><label><input type="checkbox" id="use-power-tempo" style="transform: scale(1.5); margin-right: 8px;"> Usa Tempo Extra ⏰ (Ne hai ${App.inventory[pId]})</label></div>` : ''}
          <button class="btn btn-primary btn-lg" onclick="Activities.sfida.start()">Inizia! ⏱️</button>
        </div>
      </div>`;
  },

  start() {
    const usePower = document.getElementById('use-power-tempo') && document.getElementById('use-power-tempo').checked;
    if (usePower) App.consumeItem('power_tempo');

    this.score = 0; 
    this.timeLeft = usePower ? 75 : 60; 
    this.active = true;
    const best = localStorage.getItem(this.bestKey) || 0;
    const c = document.getElementById('activity-container');
    c.innerHTML = `
      <div class="game-panel">
        <div class="sfida-timer" id="sfida-timer">${this.timeLeft}</div>
        <div class="game-stats">
          <div class="stat-item"><div class="stat-value" id="sfida-score">0</div><div class="stat-label">Risposte</div></div>
          <div class="stat-item"><div class="sfida-best"><span class="sfida-best-label">Record: </span><span class="sfida-best-value" id="sfida-best">${best}</span></div></div>
        </div>
        <div class="game-question" id="sfida-question"></div>
        <div class="feedback-text" id="sfida-feedback">&nbsp;</div>
        <div style="display:flex; gap:12px; justify-content:center; align-items:center; flex-wrap:wrap;">
          <input type="number" class="game-input" id="sfida-input" placeholder="?" autocomplete="off">
          <button class="btn btn-primary btn-sm" onclick="Activities.sfida.checkAnswer()">OK ✅</button>
        </div>
      </div>`;
    document.getElementById('sfida-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') this.checkAnswer(); });
    this.nextQuestion();
    this.timer = setInterval(() => {
      this.timeLeft--;
      const timerEl = document.getElementById('sfida-timer');
      if (timerEl) { timerEl.textContent = this.timeLeft; timerEl.classList.toggle('critical', this.timeLeft <= 10); }
      if (this.timeLeft <= 0) this.finish();
    }, 1000);
  },

  nextQuestion() {
    this.currentQ = App.randomQuestion();
    document.getElementById('sfida-question').textContent = `${this.currentQ.a} × ${this.currentQ.b} = ?`;
    const input = document.getElementById('sfida-input');
    if (input) { input.value = ''; input.focus(); }
  },

  checkAnswer() {
    if (!this.active) return;
    const input = document.getElementById('sfida-input');
    const val = parseInt(input.value);
    const feedback = document.getElementById('sfida-feedback');
    if (isNaN(val)) return;
    App.trackAnswer(this.currentQ.a, this.currentQ.b, val === this.currentQ.answer);
    if (val === this.currentQ.answer) {
      this.score++; document.getElementById('sfida-score').textContent = this.score;
      feedback.textContent = 'Sì! ⚡'; feedback.className = 'feedback-text correct'; App.playCorrectSound();
    } else {
      feedback.textContent = `${this.currentQ.answer} 😊`; feedback.className = 'feedback-text wrong'; App.playWrongSound();
    }
    this.nextQuestion();
  },

  finish() {
    this.active = false; clearInterval(this.timer);
    const best = parseInt(localStorage.getItem(this.bestKey) || '0');
    const newBest = this.score > best;
    if (newBest) localStorage.setItem(this.bestKey, this.score);
    const stars = this.score >= 20 ? 3 : this.score >= 12 ? 2 : 1;
    App.showSuccess(newBest ? 'Nuovo Record! 🏆' : 'Tempo Scaduto! ⏱️',
      `${this.score} risposte corrette in 60 secondi!${newBest ? ' Nuovo record!' : ''}`, stars, stars * 15,
      { sfidaScore: this.score });
  },
  onTableChange() {}, cleanup() { this.active = false; clearInterval(this.timer); }
};

/* ============================================
   8. COLORA E IMPARA 🎨
   Bigger 5×5 grid
   ============================================ */
Activities.colora = {
  gridSize: 5,
  cells: [], solved: 0, total: 0,

  colorMap: [
    { bg: '#FF6B6B', label: 'Rosso' },   { bg: '#4ECDC4', label: 'Verde Acqua' },
    { bg: '#A78BFA', label: 'Viola' },    { bg: '#FFE66D', label: 'Giallo' },
    { bg: '#F472B6', label: 'Rosa' },     { bg: '#60A5FA', label: 'Azzurro' },
    { bg: '#34D399', label: 'Verde' },    { bg: '#FB923C', label: 'Arancio' },
  ],

  patterns: [
    { name: '🌈 Arcobaleno', grid: [0,1,2,3,4,5,6,7,0,1,2,3,4,5,6,7,0,1,2,3,4,5,6,7,0] },
    { name: '🌸 Fiore', grid:       [5,5,4,5,5,5,4,3,4,5,4,3,3,3,4,5,4,3,4,5,5,5,4,5,5] },
    { name: '⭐ Stella', grid:      [5,5,3,5,5,5,3,3,3,5,3,3,3,3,3,5,3,3,3,5,5,5,3,5,5] },
    { name: '🐱 Gattino', grid:     [7,6,5,6,7,6,3,5,3,6,6,3,3,3,6,6,0,3,0,6,6,6,6,6,6] },
    { name: '❤️ Cuore', grid:       [5,0,5,0,5,0,0,0,0,0,0,0,0,0,0,5,0,0,0,5,5,5,0,5,5] },
    { name: '🦋 Farfalla', grid:    [5,2,5,2,5,2,2,2,2,2,5,5,2,5,5,2,2,2,2,2,5,2,5,2,5] },
  ],

  init() {
    const c = document.getElementById('activity-container');
    c.innerHTML = `
      <div class="start-screen">
        <div class="start-emoji">🎨</div><h3>Colora e Impara!</h3>
        <p>Risolvi le moltiplicazioni per scoprire i colori!</p>
        <button class="btn btn-primary btn-lg" onclick="Activities.colora.start()">Inizia! 🎨</button>
      </div>`;
  },

  start() {
    this.solved = 0; this.cells = [];
    const pattern = this.patterns[Math.floor(Math.random() * this.patterns.length)];
    this.total = this.gridSize * this.gridSize;
    for (let i = 0; i < this.total; i++) {
      const q = App.randomQuestion();
      this.cells.push({ question: `${q.a}×${q.b}`, answer: q.answer, colorIdx: pattern.grid[i], solved: false });
    }
    const cellSize = Math.min(100, Math.floor((window.innerWidth - 80) / this.gridSize));
    const c = document.getElementById('activity-container');
    c.innerHTML = `
      <div class="game-panel">
        <h3 style="margin-bottom:8px">${pattern.name}</h3>
        <div class="game-stats">
          <div class="stat-item"><div class="stat-value" id="colora-progress">0/${this.total}</div><div class="stat-label">Completato</div></div>
        </div>
        <div class="colora-palette" id="colora-palette"></div>
        <div class="colora-grid" id="colora-grid" style="grid-template-columns: repeat(${this.gridSize}, ${cellSize}px)"></div>
      </div>`;
    const palette = document.getElementById('colora-palette');
    const usedColors = [...new Set(pattern.grid)];
    usedColors.forEach(idx => {
      const swatch = document.createElement('div');
      swatch.className = 'colora-swatch'; swatch.style.background = this.colorMap[idx].bg;
      swatch.title = this.colorMap[idx].label; palette.appendChild(swatch);
    });
    const grid = document.getElementById('colora-grid');
    this.cells.forEach((cell, i) => {
      const el = document.createElement('div');
      el.className = 'colora-cell'; el.id = `colora-cell-${i}`;
      el.style.width = `${cellSize}px`; el.style.height = `${cellSize}px`;
      el.innerHTML = `<div class="cell-question">${cell.question}</div><input type="number" class="cell-input" id="colora-input-${i}" placeholder="?" autocomplete="off" style="width:${cellSize - 16}px">`;
      const input = el.querySelector('input');
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') this.checkCell(i); });
      input.addEventListener('change', () => this.checkCell(i));
      grid.appendChild(el);
    });
  },

  checkCell(idx) {
    const cell = this.cells[idx];
    if (cell.solved) return;
    const input = document.getElementById(`colora-input-${idx}`);
    const val = parseInt(input.value);
    if (isNaN(val)) return;
    if (val === cell.answer) {
      cell.solved = true; this.solved++;
      const el = document.getElementById(`colora-cell-${idx}`);
      el.classList.add('solved'); el.style.background = this.colorMap[cell.colorIdx].bg;
      el.innerHTML = `<span style="font-size:20px;font-weight:700;">${cell.answer}</span>`;
      App.playCorrectSound();
      document.getElementById('colora-progress').textContent = `${this.solved}/${this.total}`;
      if (this.solved === this.total) {
        setTimeout(() => App.showSuccess('Disegno Completato! 🎨', 'Hai colorato tutto il disegno!', 3, 40), 500);
      }
    } else {
      const el = document.getElementById(`colora-cell-${idx}`);
      el.classList.add('feedback-wrong'); App.playWrongSound(); input.value = '';
      setTimeout(() => el.classList.remove('feedback-wrong'), 500);
    }
  },
  onTableChange() {}, cleanup() {}
};

/* ============================================
   9. SALVA LA PRINCIPESSA 👸
   Adventure through doors defeating monsters
   ============================================ */
Activities.princess = {
  currentDoor: 0,
  totalDoors: 8,
  currentQ: null,
  active: false,
  monsters: ['🐉', '👹', '🧟', '🦇', '🕷️', '👻', '🐺', '🧙‍♂️'],
  monsterNames: ['Il Drago', 'L\'Orco', 'Lo Zombie', 'Il Pipistrello', 'Il Ragno Gigante', 'Il Fantasma', 'Il Lupo Cattivo', 'Lo Stregone Malvagio'],
  stories: [
    'La principessa è intrappolata nella torre più alta del castello oscuro...',
    'Un drago terribile blocca il primo passaggio! Rispondi per sconfiggerlo!',
    'Un orco enorme ruggisce davanti alla porta! Forza Chiara!',
    'Gli zombie del castello ti circondano... risolvi per salvarti!',
    'Pipistrelli ovunque! Solo la matematica li può scacciare!',
    'Un ragno gigante ha tessuto la tela sulla porta...',
    'Un fantasma spettrale fluttua nel corridoio... non aver paura!',
    'Il lupo cattivo ringhia... mostra la tua bravura!',
    'Lo stregone malvagio protegge la principessa... l\'ultimo ostacolo!',
    '✨ Hai salvato la principessa! ✨',
  ],

  init() {
    this.currentDoor = 0; this.active = false;
    const c = document.getElementById('activity-container');
    const pId = 'power_scudo';
    const hasPower = (App.inventory[pId] || 0) > 0;
    c.innerHTML = `
      <div class="start-screen">
        <div class="start-emoji">👸</div>
        <h3>Salva la Principessa!</h3>
        <p>La principessa è prigioniera nel castello! Affronta 8 mostri risolvendo le tabelline per salvarla!</p>
        ${hasPower ? `<div style="margin: 16px 0; font-size: 16px;"><label><input type="checkbox" id="use-power-scudo" style="transform: scale(1.5); margin-right: 8px;"> Usa Scudo Magico 🛡️ (Ne hai ${App.inventory[pId]})</label></div>` : ''}
        <button class="btn btn-primary btn-lg" onclick="Activities.princess.start()">Inizia l'avventura! ⚔️</button>
      </div>`;
  },

  start() {
    const usePower = document.getElementById('use-power-scudo') && document.getElementById('use-power-scudo').checked;
    if (usePower) App.consumeItem('power_scudo');
    this.hasScudo = usePower;
    this.scudoUsed = false;

    this.currentDoor = 0; this.active = true;
    this.render();
  },

  render() {
    const c = document.getElementById('activity-container');
    const isVictory = this.currentDoor >= this.totalDoors;

    if (isVictory) {
      App.showSuccess('Principessa Salvata! 👸✨', 'Hai sconfitto tutti i mostri e salvato la principessa!', 3, 50,
        { princessSaved: true });
      return;
    }

    const monster = this.monsters[this.currentDoor];
    const monsterName = this.monsterNames[this.currentDoor];
    const story = this.stories[this.currentDoor + 1];
    this.currentQ = App.randomQuestion();

    c.innerHTML = `
      <div class="princess-scene">
        <div class="princess-path" id="princess-path"></div>
        <div class="princess-story" id="princess-story">${story}</div>
        <div style="margin:20px 0">
          <span class="princess-monster" id="princess-monster">${monster}</span>
          <div style="font-family:var(--font-display);font-size:16px;color:var(--text-muted);margin-top:8px">${monsterName}</div>
        </div>
        <div class="game-panel" style="margin-top:16px">
          <div class="game-question" id="princess-question">${this.currentQ.a} × ${this.currentQ.b} = ?</div>
          <div class="feedback-text" id="princess-feedback">&nbsp;</div>
          <div style="display:flex; gap:12px; justify-content:center; align-items:center; flex-wrap:wrap;">
            <input type="number" class="game-input" id="princess-input" placeholder="?" autocomplete="off">
            <button class="btn btn-danger btn-sm" onclick="Activities.princess.attack()">Attacca! ⚔️</button>
          </div>
        </div>
      </div>`;

    // Render path
    const path = document.getElementById('princess-path');
    // Player
    const player = document.createElement('span');
    player.className = 'princess-character';
    player.textContent = App.activeAvatar;
    path.appendChild(player);

    for (let i = 0; i < this.totalDoors; i++) {
      const door = document.createElement('div');
      door.className = 'princess-door';
      if (i < this.currentDoor) {
        door.classList.add('unlocked'); door.textContent = '✅';
      } else if (i === this.currentDoor) {
        door.classList.add('current'); door.textContent = this.monsters[i];
      } else {
        door.classList.add('locked'); door.textContent = '🔒';
      }
      door.innerHTML += `<span class="princess-door-number">${i + 1}</span>`;
      path.appendChild(door);
    }
    // Princess at end
    const princessDoor = document.createElement('div');
    princessDoor.className = 'princess-door final';
    princessDoor.textContent = '👸';
    path.appendChild(princessDoor);

    const input = document.getElementById('princess-input');
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') this.attack(); });
    setTimeout(() => input.focus(), 100);
  },

  attack() {
    if (!this.active) return;
    const input = document.getElementById('princess-input');
    const val = parseInt(input.value);
    const feedback = document.getElementById('princess-feedback');
    if (isNaN(val)) return;

    App.trackAnswer(this.currentQ.a, this.currentQ.b, val === this.currentQ.answer);
    if (val === this.currentQ.answer) {
      feedback.textContent = 'Mostro sconfitto! ⚔️✨'; feedback.className = 'feedback-text correct';
      App.playCorrectSound();
      const monsterEl = document.getElementById('princess-monster');
      if (monsterEl) monsterEl.classList.add('defeated');
      this.currentDoor++;

      setTimeout(() => {
        if (this.currentDoor >= this.totalDoors) {
          this.active = false;
          this.render();
        } else {
          this.render();
        }
      }, 1200);
    } else {
      if (this.hasScudo && !this.scudoUsed) {
        this.scudoUsed = true;
        feedback.textContent = `Scudo Magico attivato! Riprova, il mostro aspetta! 🛡️`; feedback.className = 'feedback-text wrong';
        App.playWrongSound(); input.value = '';
        setTimeout(() => {
           // Retry without completely showing new monster but same question/door or new question?
           this.currentQ = App.randomQuestion();
           const qEl = document.getElementById('princess-question');
           if (qEl) qEl.textContent = `${this.currentQ.a} × ${this.currentQ.b} = ?`;
           const fb = document.getElementById('princess-feedback');
           if (fb) fb.innerHTML = '&nbsp;';
           const inp = document.getElementById('princess-input');
           if (inp) { inp.value = ''; inp.focus(); }
        }, 1500);
      } else {
        feedback.textContent = `Era ${this.currentQ.answer}! Il mostro ti ha respinto... 😅`; feedback.className = 'feedback-text wrong';
        App.playWrongSound(); input.value = '';
        this.currentDoor = Math.max(0, this.currentDoor - 1); // Fall back one door as penalty instead of full restart
        this.scudoUsed = false;
        setTimeout(() => {
          this.render();
        }, 1500);
      }
    }
  },

  onTableChange() {},
  cleanup() { this.active = false; }
};

/* ============================================
   10. FLASHCARDS 🗂️
   3D flip cards with known/unknown tracking
   ============================================ */
Activities.flashcard = {
  cards: [], currentIdx: 0, known: 0, unknown: 0, flipped: false,

  init() {
    this.cards = []; this.currentIdx = 0; this.known = 0; this.unknown = 0; this.flipped = false;
    const c = document.getElementById('activity-container');
    c.innerHTML = `
      <div class="start-screen">
        <div class="start-emoji">🗂️</div><h3>Flashcards!</h3>
        <p>Gira la carta, guarda la risposta e segna se la sapevi!</p>
        <button class="btn btn-primary btn-lg" onclick="Activities.flashcard.start()">Inizia! 🗂️</button>
      </div>`;
  },

  start() {
    this.cards = []; this.currentIdx = 0; this.known = 0; this.unknown = 0; this.flipped = false;
    // Generate questions from selected tables
    const tables = App.selectedTables;
    tables.forEach(t => {
      for (let m = 1; m <= 10; m++) {
        this.cards.push({ a: t, b: m, answer: t * m });
      }
    });
    this.cards = App.shuffle(this.cards).slice(0, 15); // max 15 cards
    this.render();
  },

  render() {
    if (this.currentIdx >= this.cards.length) {
      this.finish();
      return;
    }
    const card = this.cards[this.currentIdx];
    this.flipped = false;
    const c = document.getElementById('activity-container');
    c.innerHTML = `
      <div class="game-panel flashcard-panel">
        <div class="game-stats">
          <div class="stat-item"><div class="stat-value" style="color:var(--green)">${this.known}</div><div class="stat-label">✅ Sapevo</div></div>
          <div class="stat-item"><div class="stat-value">${this.currentIdx + 1}/${this.cards.length}</div><div class="stat-label">Carta</div></div>
          <div class="stat-item"><div class="stat-value" style="color:var(--coral)">${this.unknown}</div><div class="stat-label">❌ Non sapevo</div></div>
        </div>
        <div class="flashcard-wrapper" id="flashcard-wrapper" onclick="Activities.flashcard.flip()">
          <div class="flashcard-card" id="flashcard-card">
            <div class="flashcard-front">
              <div class="flashcard-question">${card.a} × ${card.b}</div>
              <div class="flashcard-hint">Tocca per girare 👆</div>
            </div>
            <div class="flashcard-back">
              <div class="flashcard-answer">${card.answer}</div>
              <div class="flashcard-equation">${card.a} × ${card.b} = ${card.answer}</div>
            </div>
          </div>
        </div>
        <div class="flashcard-actions" id="flashcard-actions" style="display:none">
          <button class="btn btn-success btn-sm" onclick="Activities.flashcard.mark(true)">Lo sapevo! ✅</button>
          <button class="btn btn-danger btn-sm" onclick="Activities.flashcard.mark(false)">Non lo sapevo 😅</button>
        </div>
        <div class="flashcard-progress-bar">
          <div class="flashcard-progress-fill" style="width:${(this.currentIdx / this.cards.length) * 100}%"></div>
        </div>
      </div>`;
  },

  flip() {
    if (this.flipped) return;
    this.flipped = true;
    const card = document.getElementById('flashcard-card');
    card.classList.add('flipped');
    App.playClickSound();
    document.getElementById('flashcard-actions').style.display = 'flex';
  },

  mark(knew) {
    const card = this.cards[this.currentIdx];
    if (knew) {
      this.known++;
      App.trackAnswer(card.a, card.b, true);
    } else {
      this.unknown++;
      App.trackAnswer(card.a, card.b, false);
    }
    this.currentIdx++;
    this.render();
  },

  finish() {
    const total = this.cards.length;
    const pct = Math.round((this.known / total) * 100);
    const stars = pct >= 80 ? 3 : pct >= 50 ? 2 : 1;
    App.showSuccess(
      pct >= 80 ? 'Campionessa! 🗂️' : 'Continua così! 💪',
      `${this.known} su ${total} le sapevi (${pct}%)!`,
      stars, stars * 10
    );
  },

  onTableChange() { if (this.currentIdx > 0) this.start(); },
  cleanup() {}
};

/* ============================================
   11. NEGOZIO 🏪
   Shop with purchasable items
   ============================================ */
Activities.shop = {
  init() {
    this.render();
  },

  render() {
    const items = App.shopItems;
    const owned = App.ownedItems;
    const coins = App.totalCoins;

    // Group by category
    const categories = {};
    items.forEach(item => {
      if (!categories[item.cat]) categories[item.cat] = [];
      categories[item.cat].push(item);
    });

    let html = `
      <div class="shop-dashboard">
        <div class="shop-header">
          <div class="shop-balance">
            <span class="shop-balance-icon">💵</span>
            <span class="shop-balance-amount">${coins}</span>
            <span class="shop-balance-label">monete</span>
          </div>
        </div>`;

    Object.entries(categories).forEach(([catName, catItems]) => {
      html += `<div class="shop-category">
        <h3 class="shop-category-title">${catName}</h3>
        <div class="shop-items-grid">`;
      catItems.forEach(item => {
        const isTheme = !item.cat.includes('Potenziamenti');
        const isOwned = isTheme ? owned.includes(item.id) : false;
        const count = !isTheme ? 0 : (App.inventory[item.id] || 0);
        const canAfford = coins >= item.price;
        html += `
          <div class="shop-item ${isOwned ? 'owned' : ''} ${!canAfford && !isOwned ? 'too-expensive' : ''}" id="shop-item-${item.id}">
            <div class="shop-item-emoji">${item.emoji}</div>
            <div class="shop-item-name">${item.name}</div>
            <div class="shop-item-desc">${item.desc}</div>
            ${isTheme 
              ? (isOwned
                  ? (this.isActive(item) 
                      ? `<button class="btn btn-sm btn-danger" onclick="App.unequipItem('${item.id}'); Activities.shop.render()">Rimuovi</button>` 
                      : `<button class="btn btn-sm btn-secondary" onclick="App.equipItem('${item.id}'); Activities.shop.render()">Usa Questo</button>`)
                  : `<button class="btn btn-sm ${canAfford ? 'btn-primary' : 'btn-disabled'}" onclick="Activities.shop.buy('${item.id}')" ${!canAfford ? 'disabled' : ''}>${item.price} 💵</button>`)
              : `<div class="shop-item-badge" style="margin-bottom:8px">Posseduti: ${count}</div>
                 <button class="btn btn-sm ${canAfford ? 'btn-primary' : 'btn-disabled'}" onclick="Activities.shop.buy('${item.id}')" ${!canAfford ? 'disabled' : ''}>Compra: ${item.price} 💵</button>`
            }
          </div>`;
      });
      html += `</div></div>`;
    });

    html += `
        <div class="shop-footer">
          <button class="btn btn-secondary btn-sm" onclick="App.goHome()">Torna alla Home 🏠</button>
        </div>
      </div>`;

    document.getElementById('activity-container').innerHTML = html;
  },

  isActive(item) {
    if (item.cat.includes('Temi')) return App.activeTheme === item.id;
    if (item.cat.includes('Avatar')) return App.activeAvatar === item.emoji;
    if (item.cat.includes('Cursori')) return App.activeCursor === item.id;
    if (item.cat.includes('Potenziamenti')) return App.activePowerups.includes(item.id);
    return false;
  },

  buy(itemId) {
    const item = App.shopItems.find(i => i.id === itemId);
    if (!item) return;

    const c = document.getElementById('activity-container');

    const overlay = document.createElement('div');
    overlay.className = 'shop-confirm-overlay';
    overlay.innerHTML = `
      <div class="shop-confirm-box">
        <div class="shop-confirm-emoji">${item.emoji}</div>
        <h3>Vuoi comprare ${item.name}?</h3>
        <p>${item.desc}</p>
        <p class="shop-confirm-price">${item.price} 💵</p>
        <div class="shop-confirm-buttons">
          <button class="btn btn-primary btn-sm" id="shop-confirm-yes">Compra! 🛒</button>
          <button class="btn btn-secondary btn-sm" id="shop-confirm-no">Annulla</button>
        </div>
      </div>`;
    c.appendChild(overlay);

    document.getElementById('shop-confirm-yes').addEventListener('click', () => {
      if (App.purchaseItem(itemId)) {
        App.playCorrectSound();
        overlay.remove();
        this.render();
      }
    });

    document.getElementById('shop-confirm-no').addEventListener('click', () => {
      overlay.remove();
    });
  },

  onTableChange() {},
  cleanup() {}
};

/* ============================================
   12. SFIDA GIORNALIERA 🎯
   Daily challenge with bonus rewards
   ============================================ */
Activities.daily = {
  score: 0,
  total: 0,
  maxQuestions: 5,
  currentQ: null,
  active: false,
  dailyTable: 2,

  init() {
    this.score = 0; this.total = 0; this.active = false;
    this.dailyTable = App.getDailyTable();
    const completed = App.isDailyCompleted();
    const streak = App.dailyStreak;
    const c = document.getElementById('activity-container');

    if (completed) {
      c.innerHTML = `
        <div class="start-screen">
          <div class="start-emoji">✅</div>
          <h3>Sfida di Oggi Completata!</h3>
          <p>Hai già completato la sfida giornaliera di oggi. Torna domani per la prossima!</p>
          <div class="daily-streak-display">
            <span class="daily-streak-fire">🔥</span>
            <span class="daily-streak-num">${streak}</span>
            <span class="daily-streak-label">giorni consecutivi</span>
          </div>
          <button class="btn btn-secondary btn-lg" onclick="App.goHome()">Torna alla Home 🏠</button>
        </div>`;
      return;
    }

    c.innerHTML = `
      <div class="start-screen daily-start">
        <div class="start-emoji">🎯</div>
        <h3>Sfida Giornaliera!</h3>
        <p>Oggi: <strong>Tabellina del ${this.dailyTable}</strong></p>
        <p>5 domande con <strong>bonus doppio</strong> XP e monete!</p>
        ${streak > 0 ? `<div class="daily-streak-display"><span class="daily-streak-fire">🔥</span><span class="daily-streak-num">${streak}</span><span class="daily-streak-label">giorni consecutivi</span></div>` : ''}
        <button class="btn btn-primary btn-lg" onclick="Activities.daily.start()">Accetta la Sfida! 🎯</button>
      </div>`;
  },

  start() {
    this.score = 0; this.total = 0; this.active = true;
    const c = document.getElementById('activity-container');
    c.innerHTML = `
      <div class="game-panel daily-panel">
        <div class="daily-badge">🎯 Sfida del Giorno — Tabellina del ${this.dailyTable}</div>
        <div class="game-stats">
          <div class="stat-item"><div class="stat-value" id="daily-score">0</div><div class="stat-label">Punti</div></div>
          <div class="stat-item"><div class="stat-value" id="daily-remaining">${this.maxQuestions}</div><div class="stat-label">Restanti</div></div>
        </div>
        <div class="game-question" id="daily-question"></div>
        <div class="feedback-text" id="daily-feedback">&nbsp;</div>
        <div class="quiz-options" id="daily-options"></div>
      </div>`;
    this.nextQuestion();
  },

  nextQuestion() {
    if (this.total >= this.maxQuestions) { this.finish(); return; }
    const mult = Math.floor(Math.random() * 10) + 1;
    this.currentQ = { a: this.dailyTable, b: mult, answer: this.dailyTable * mult };
    document.getElementById('daily-question').textContent = `${this.currentQ.a} × ${this.currentQ.b} = ?`;
    document.getElementById('daily-feedback').innerHTML = '&nbsp;';
    document.getElementById('daily-remaining').textContent = this.maxQuestions - this.total;
    const wrongs = App.generateWrongAnswers(this.currentQ.answer, 3);
    const options = App.shuffle([this.currentQ.answer, ...wrongs]);
    const container = document.getElementById('daily-options');
    container.innerHTML = '';
    options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'quiz-option'; btn.textContent = opt;
      btn.addEventListener('click', () => this.answer(opt, btn));
      container.appendChild(btn);
    });
  },

  answer(val, btn) {
    if (!this.active) return;
    this.total++;
    const correct = val === this.currentQ.answer;
    const feedback = document.getElementById('daily-feedback');
    document.querySelectorAll('#daily-options .quiz-option').forEach(b => {
      b.style.pointerEvents = 'none';
      if (parseInt(b.textContent) === this.currentQ.answer) b.classList.add('correct');
    });
    App.trackAnswer(this.currentQ.a, this.currentQ.b, correct);
    if (correct) {
      this.score++;
      if (btn) btn.classList.add('correct');
      feedback.textContent = 'Perfetto! ✨'; feedback.className = 'feedback-text correct';
      App.playCorrectSound();
    } else {
      if (btn) btn.classList.add('wrong');
      feedback.textContent = `Era ${this.currentQ.answer} 😊`; feedback.className = 'feedback-text wrong';
      App.playWrongSound();
    }
    document.getElementById('daily-score').textContent = this.score;
    setTimeout(() => { if (this.active) this.nextQuestion(); }, 1200);
  },

  finish() {
    this.active = false;
    App.completeDailyChallenge();
    const stars = this.score >= 5 ? 3 : this.score >= 3 ? 2 : 1;
    // Double rewards for daily!
    const xp = stars * 12 * 2;
    const extraCoins = stars >= 3 ? 25 : stars >= 2 ? 12 : 5;
    App.addCoins(extraCoins); // bonus coins on top of normal ones
    App.showSuccess('Sfida Giornaliera Completata! 🎯',
      `${this.score} su ${this.maxQuestions} corrette! Bonus x2!`, stars, xp);
  },

  onTableChange() {},
  cleanup() { this.active = false; }
};

