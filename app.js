/* ============================================
   LE TABELLINE DI CHIARA ✨
   Core Application — v2 with Levels & XP
   ============================================ */

const App = {
  currentView: 'home',
  currentActivity: null,
  selectedTables: [2,3,4,5,6,7,8,9,10],
  totalStars: parseInt(localStorage.getItem('chiara_stars') || '0'),
  totalXP: parseInt(localStorage.getItem('chiara_xp') || '0'),
  totalCoins: parseInt(localStorage.getItem('chiara_coins') || '0'),
  level: parseInt(localStorage.getItem('chiara_level') || '1'),
  ownedItems: JSON.parse(localStorage.getItem('chiara_owned') || '[]'),
  activeTheme: localStorage.getItem('chiara_theme') || '',
  activeAvatar: localStorage.getItem('chiara_avatar') || '🧒',
  activeCursor: localStorage.getItem('chiara_cursor') || '',
  activePowerups: [], // Deprecated for consumables, keeping for fallback
  inventory: JSON.parse(localStorage.getItem('chiara_inventory') || '{}'),
  unlockedAchievements: JSON.parse(localStorage.getItem('chiara_achievements') || '[]'),
  darkMode: localStorage.getItem('chiara_dark') === 'true',
  dailyStreak: parseInt(localStorage.getItem('chiara_daily_streak') || '0'),
  lastDailyDate: localStorage.getItem('chiara_last_daily') || '',
  audioCtx: null,

  // --- Level thresholds and names ---
  levels: [
    { xp: 0,    name: 'Principiante',       emoji: '🌱' },
    { xp: 100,  name: 'Apprendista',        emoji: '🌟' },
    { xp: 250,  name: 'Studentessa',         emoji: '📚' },
    { xp: 500,  name: 'Esperta',             emoji: '🧠' },
    { xp: 850,  name: 'Maestra',             emoji: '👩‍🏫' },
    { xp: 1300, name: 'Campionessa',         emoji: '🏆' },
    { xp: 1900, name: 'Superstar',           emoji: '⭐' },
    { xp: 2700, name: 'Regina delle Tabelline', emoji: '👑' },
    { xp: 3800, name: 'Leggenda Matematica', emoji: '🦄' },
    { xp: 5000, name: 'Genio Assoluto',      emoji: '🚀' },
  ],

  // --- Activities Registry ---
  activities: [
    { id: 'canta',     name: 'CantaTabellina',      emoji: '🎵', color: 1, desc: 'Impara le tabelline cantando con filastrocche e musica!' },
    { id: 'quiz',      name: 'Quiz Lampo',           emoji: '⚡', color: 2, desc: 'Rispondi alle domande il più velocemente possibile!' },
    { id: 'bubble',    name: 'Bubble Pop',           emoji: '🫧', color: 3, desc: 'Scoppia la bolla con la risposta giusta!' },
    { id: 'memoria',   name: 'Memoria Magica',       emoji: '🃏', color: 4, desc: 'Trova le coppie: moltiplicazione e risultato!' },
    { id: 'scala',     name: 'Scala Stellare',       emoji: '⭐', color: 5, desc: 'Scala le stelle rispondendo correttamente!' },
    { id: 'cascata',   name: 'Cascata di Numeri',    emoji: '🌊', color: 6, desc: 'Cattura il numero giusto prima che cada!' },
    { id: 'sfida',     name: 'Sfida a Tempo',        emoji: '⏱️', color: 7, desc: '60 secondi per rispondere a più domande possibili!' },
    { id: 'talpa',     name: 'Acchiappa la Talpa',   emoji: '🐹', color: 8, desc: 'Colpisci la talpa con la prima risposta esatta!' },
    { id: 'colora',    name: 'Colora e Impara',      emoji: '🎨', color: 9, desc: 'Risolvi le moltiplicazioni per colorare il disegno!' },
    { id: 'princess',  name: 'Salva la Principessa', emoji: '👸', color: 10, desc: 'Affronta i mostri e salva la principessa dal castello!' },
    { id: 'flashcard', name: 'Flashcards',            emoji: '🗂️', color: 11, desc: 'Gira le carte e scopri se conosci le risposte!' },
    { id: 'daily',     name: 'Sfida Giornaliera',     emoji: '🎯', color: 12, desc: 'Sfida speciale del giorno con bonus doppio!', isDaily: true },
  ],

  // --- Shop Items ---
  shopItems: [
    // --- TEMI ---
    { id: 'tema_arcobaleno', cat: '🎨 Temi', name: 'Arcobaleno',      emoji: '🌈', price: 30, desc: 'Bordi arcobaleno sulle card!' },
    { id: 'tema_spazio',     cat: '🎨 Temi', name: 'Spazio Profondo', emoji: '🌌', price: 50, desc: 'Un viaggio tra le stelle e i pianeti!' },
    { id: 'tema_princess',   cat: '🎨 Temi', name: 'Castello Rosa',   emoji: '👑', price: 40, desc: 'Trasforma l\'app nel tuo castello reale!' },
    { id: 'tema_oceano',     cat: '🎨 Temi', name: 'Oceano',          emoji: '🌊', price: 45, desc: 'Immergiti tra i pesci e l\'acqua azzurra!' },
    { id: 'tema_foresta',    cat: '🎨 Temi', name: 'Foresta Magica',  emoji: '🌲', price: 45, desc: 'Un bosco fatato pieno di natura!' },
    { id: 'theme_inverno',   cat: '🎨 Temi', name: 'Inverno Glaciale',emoji: '❄️', price: 60, desc: 'Un tema fresco e nevoso!' },
    { id: 'theme_tramonto',  cat: '🎨 Temi', name: 'Tramonto d\'Oro', emoji: '🌅', price: 60, desc: 'Colori caldi per rilassarti studiando.' },
    { id: 'theme_hacker',    cat: '🎨 Temi', name: 'Matrix Hacker',   emoji: '💻', price: 100, desc: 'Stile verde e nero da vero programmatore!' },

    // --- AVATAR ---
    { id: 'avatar_unicorno', cat: '👤 Avatar', name: 'Unicorno',       emoji: '🦄', price: 20, desc: 'Cambia il tuo avatar!' },
    { id: 'avatar_drago',    cat: '👤 Avatar', name: 'Drago',          emoji: '🐉', price: 25, desc: 'Diventa un drago!' },
    { id: 'avatar_fata',     cat: '👤 Avatar', name: 'Fata',           emoji: '🧚', price: 30, desc: 'Diventa una fata magica!' },
    { id: 'avatar_astro',    cat: '👤 Avatar', name: 'Astronauta',     emoji: '🧑‍🚀', price: 35, desc: 'Vai nello spazio!' },
    { id: 'avatar_alieno',   cat: '👤 Avatar', name: 'Alieno',         emoji: '👽', price: 40, desc: 'Dal profondo dell\'universo!' },
    { id: 'avatar_ninja',    cat: '👤 Avatar', name: 'Ninja',          emoji: '🥷', price: 40, desc: 'Super veloce e furtivo!' },
    { id: 'avatar_robot',    cat: '👤 Avatar', name: 'Robot',         emoji: '🤖', price: 40, desc: 'Calcola tutto alla velocità della luce!' },
    { id: 'avatar_dino',     cat: '👤 Avatar', name: 'Dinosauro',     emoji: '🦖', price: 40, desc: 'Roar! Per i più feroci in matematica.' },
    { id: 'avatar_fox',      cat: '👤 Avatar', name: 'Volpe Furbetta',emoji: '🦊', price: 40, desc: 'Furba come poche!' },
    { id: 'avatar_cat',      cat: '👤 Avatar', name: 'Gattino',       emoji: '🐈', price: 45, desc: 'Miao! Purrrr-fetto.' },
    { id: 'avatar_mage',     cat: '👤 Avatar', name: 'Mago',          emoji: '🧙‍♂️', price: 50, desc: 'Lancia incantesimi coi numeri!' },
    { id: 'avatar_pirate',   cat: '👤 Avatar', name: 'Pirata',        emoji: '🏴‍☠️', price: 50, desc: 'Alla ricerca del tesoro perduto.' },

    // --- CURSORI ---
    { id: 'cursor_magia',    cat: '🖱️ Cursori', name: 'Bacchetta Magica', emoji: '🪄', price: 35, desc: 'Usa la magia per cliccare!' },
    { id: 'cursor_spada',    cat: '🖱️ Cursori', name: 'Spada da Cavaliere', emoji: '⚔️', price: 35, desc: 'Taglia le risposte giuste!' },
    { id: 'cursor_razzo',    cat: '🖱️ Cursori', name: 'Razzo Spaziale', emoji: '🚀', price: 45, desc: 'Clicca alla velocità della luce!' },
    { id: 'cursor_stella',   cat: '🖱️ Cursori', name: 'Stella Cometa',  emoji: '🌠', price: 45, desc: 'Lascia una scia stellare!' },
    { id: 'cursor_zampa',    cat: '🖱️ Cursori', name: 'Zampa di Gatto', emoji: '🐾', price: 45, desc: 'Un "miao" ad ogni clic!' },

    // --- POTENZIAMENTI ---
    { id: 'power_tempo',     cat: '⚡ Potenziamenti', name: 'Tempo Extra',   emoji: '⏰', price: 50, desc: 'Consumabile: +15 sec in Sfida a Tempo!' },
    { id: 'power_vite',      cat: '⚡ Potenziamenti', name: 'Vite Extra',    emoji: '❤️', price: 50, desc: 'Consumabile: +1 vita in Cascata!' },
    { id: 'power_hint',      cat: '⚡ Potenziamenti', name: 'Suggerimento',  emoji: '💡', price: 50, desc: 'Consumabile: Elimina 1 risposta sbagliata!' },
    { id: 'power_scudo',     cat: '⚡ Potenziamenti', name: 'Scudo Magico',  emoji: '🛡️', price: 60, desc: 'Consumabile: Evita il reset contro 1 mostro!' },
  ],

  // --- Achievements Registry ---
  achievements: [
    { id: 'first_star',      name: 'Prima Stella',        emoji: '⭐', desc: 'Completa un\'attività per la prima volta' },
    { id: 'streak_5',        name: 'Serie di 5',          emoji: '🔥', desc: '5 risposte consecutive corrette' },
    { id: 'streak_10',       name: 'Serie di 10',         emoji: '💥', desc: '10 risposte consecutive corrette' },
    { id: 'master_2',        name: 'Maestra del 2',       emoji: '🥇', desc: '100% nella tabellina del 2' },
    { id: 'master_5',        name: 'Maestra del 5',       emoji: '🥇', desc: '100% nella tabellina del 5' },
    { id: 'master_7',        name: 'Maestra del 7',       emoji: '🥇', desc: '100% nella tabellina del 7' },
    { id: 'master_9',        name: 'Maestra del 9',       emoji: '🥇', desc: '100% nella tabellina del 9' },
    { id: 'collector_3',     name: 'Collezionista',       emoji: '🛍️', desc: 'Compra 3 oggetti dal negozio' },
    { id: 'level_5',         name: 'Livello 5!',          emoji: '🌟', desc: 'Raggiungi il livello 5' },
    { id: 'level_10',        name: 'Livello Massimo!',    emoji: '👑', desc: 'Raggiungi il livello 10' },
    { id: 'princess_saved',  name: 'Eroina!',             emoji: '👸', desc: 'Salva la principessa' },
    { id: 'speed_demon',     name: 'Velocità Pura',       emoji: '⚡', desc: '20+ punti in Sfida a Tempo' },
    { id: 'perfect_quiz',    name: 'Quiz Perfetto',       emoji: '💎', desc: 'Nessun errore in Quiz Lampo' },
    { id: 'daily_3',         name: 'Costanza!',           emoji: '📅', desc: '3 sfide giornaliere consecutive' },
    { id: 'daily_7',         name: 'Una Settimana!',      emoji: '🗓️', desc: '7 sfide giornaliere consecutive' },
    { id: 'xp_500',          name: 'Studiosa',            emoji: '📚', desc: 'Accumula 500 XP totali' },
    { id: 'xp_1000',         name: 'Super Studiosa',      emoji: '🧠', desc: 'Accumula 1000 XP totali' },
    { id: 'all_activities',  name: 'Esploratrice',        emoji: '🗺️', desc: 'Prova tutte le 10 attività' },
  ],

  // --- Initialize ---
  init() {
    if (this.darkMode) document.documentElement.setAttribute('data-theme', 'dark');
    this.createBgShapes();
    this.renderGrid();
    this.renderTableButtons();
    this.updateStars();
    this.updateCoins();
    this.updateLevelDisplay();
    this.updateDarkModeBtn();
    document.getElementById('total-stars').textContent = this.totalStars;
    this.applyTheme(this.activeTheme);
    this.applyCursor(this.activeCursor);
    this.updateHomeAvatar();
  },

  updateHomeAvatar() {
    const el = document.getElementById('home-avatar');
    if (el) el.textContent = this.activeAvatar;
  },

  applyTheme(themeId) {
    this.shopItems.filter(i => i.cat.includes('Temi')).forEach(item => {
      const cls = item.id.replace('tema_', 'theme-').replace('theme_', 'theme-');
      document.body.classList.remove(cls);
    });
    if (themeId) {
      const cls = themeId.replace('tema_', 'theme-').replace('theme_', 'theme-');
      document.body.classList.add(cls);
    }
  },

  applyCursor(cursorId) {
    this.shopItems.filter(i => i.cat.includes('Cursori')).forEach(item => {
      const cls = item.id.replace('_', '-');
      document.body.classList.remove(cls);
    });
    if (cursorId) {
      const cls = cursorId.replace('_', '-');
      document.body.classList.add(cls);
    }
  },

  // --- Background shapes ---
  createBgShapes() {
    const bg = document.getElementById('bg-shapes');
    for (let i = 0; i < 5; i++) {
      const shape = document.createElement('div');
      shape.className = 'bg-shape';
      bg.appendChild(shape);
    }
  },

  // --- Render Activity Grid ---
  renderGrid() {
    const grid = document.getElementById('activities-grid');
    grid.innerHTML = '';
    
    let displayActs = [...this.activities];
    const dailyIdx = displayActs.findIndex(a => a.isDaily);
    if (dailyIdx !== -1) {
      const dailyAct = displayActs.splice(dailyIdx, 1)[0];
      if (this.isDailyCompleted()) displayActs.push(dailyAct);
      else displayActs.unshift(dailyAct);
    }

    displayActs.forEach((act, i) => {
      const card = document.createElement('div');
      card.className = `activity-card card-color-${act.color}`;
      card.id = `card-${act.id}`;

      // Special daily card treatment
      if (act.isDaily) {
        card.classList.add('daily-highlight');
        const dailyTable = this.getDailyTable();
        const completed = this.isDailyCompleted();
        card.innerHTML = `
          <span class="daily-tag">${completed ? '✅ Fatto' : 'Bonus x2'}</span>
          <span class="card-emoji">${act.emoji}</span>
          <h3 class="card-title">${act.name}</h3>
          <p class="card-desc">Oggi: Tabellina del ${dailyTable} — ${completed ? 'Completata!' : 'Bonus doppio XP e monete!'}</p>
          ${this.dailyStreak > 0 ? `<div style="margin-top:8px;font-size:13px;color:var(--coral);">🔥 ${this.dailyStreak} giorni consecutivi</div>` : ''}
        `;
      } else {
        card.innerHTML = `
          <span class="card-emoji">${act.emoji}</span>
          <h3 class="card-title">${act.name}</h3>
          <p class="card-desc">${act.desc}</p>
        `;
      }
      card.addEventListener('click', () => this.openActivity(act.id));
      grid.appendChild(card);
    });
  },

  // --- Table Selector ---
  renderTableButtons() {
    const container = document.getElementById('table-buttons');
    container.innerHTML = '';
    const allBtn = document.createElement('button');
    allBtn.className = 'table-btn table-btn-all';
    allBtn.textContent = 'Tutte';
    allBtn.id = 'table-btn-all';
    if (this.selectedTables.length === 9) allBtn.classList.add('active');
    allBtn.addEventListener('click', () => {
      this.selectedTables = [2,3,4,5,6,7,8,9,10];
      this.updateTableButtons();
      if (this.currentActivity && Activities[this.currentActivity] && Activities[this.currentActivity].onTableChange) {
        Activities[this.currentActivity].onTableChange();
      }
    });
    container.appendChild(allBtn);
    for (let t = 2; t <= 10; t++) {
      const btn = document.createElement('button');
      btn.className = 'table-btn';
      btn.textContent = t;
      btn.id = `table-btn-${t}`;
      if (this.selectedTables.includes(t)) btn.classList.add('active');
      btn.addEventListener('click', () => {
        if (this.selectedTables.includes(t) && this.selectedTables.length > 1) {
          this.selectedTables = this.selectedTables.filter(x => x !== t);
        } else if (!this.selectedTables.includes(t)) {
          this.selectedTables.push(t);
        }
        this.updateTableButtons();
        if (this.currentActivity && Activities[this.currentActivity] && Activities[this.currentActivity].onTableChange) {
          Activities[this.currentActivity].onTableChange();
        }
      });
      container.appendChild(btn);
    }
  },

  updateTableButtons() {
    const allBtn = document.getElementById('table-btn-all');
    if (allBtn) allBtn.classList.toggle('active', this.selectedTables.length === 9);
    for (let t = 2; t <= 10; t++) {
      const btn = document.getElementById(`table-btn-${t}`);
      if (btn) btn.classList.toggle('active', this.selectedTables.includes(t));
    }
  },

  // --- Navigation ---
  openActivity(id) {
    this.currentActivity = id;
    const act = this.activities.find(a => a.id === id) || { emoji: '🏪', name: 'Negozio' };
    document.getElementById('home-view').classList.remove('active');
    document.getElementById('activity-view').classList.add('active');
    document.getElementById('activity-title').textContent = `${act.emoji} ${act.name}`;
    document.getElementById('nav-title').textContent = act.name;
    this.currentView = 'activity';
    const selector = document.getElementById('table-selector');
    selector.style.display = (id === 'canta' || id === 'princess' || id === 'shop' || id === 'daily') ? 'none' : 'flex';
    // Track tried activities
    const tried = JSON.parse(localStorage.getItem('chiara_tried_activities') || '[]');
    if (!tried.includes(id) && id !== 'shop') {
      tried.push(id);
      localStorage.setItem('chiara_tried_activities', JSON.stringify(tried));
    }
    if (Activities[id] && Activities[id].init) Activities[id].init();
  },

  goHome() {
    if (this.currentActivity && Activities[this.currentActivity] && Activities[this.currentActivity].cleanup) {
      Activities[this.currentActivity].cleanup();
    }
    this.currentActivity = null;
    document.getElementById('activity-view').classList.remove('active');
    document.getElementById('home-view').classList.add('active');
    document.getElementById('nav-title').textContent = 'Le Tabelline di Chiara';
    document.getElementById('activity-container').innerHTML = '';
    this.currentView = 'home';
    this.updateLevelDisplay();
  },

  // --- Replay Activity ---
  replayActivity() {
    this.closeModal();
    if (this.currentActivity && Activities[this.currentActivity]) {
      if (Activities[this.currentActivity].cleanup) Activities[this.currentActivity].cleanup();
      if (Activities[this.currentActivity].init) Activities[this.currentActivity].init();
    }
  },

  // --- Reset All Data ---
  resetData() {
    // Prima conferma
    if (confirm("⚠️ ATTENZIONE: Sei sicuro di voler resettare TUTTI i tuoi progressi, monete, stelle, livelli e oggetti sbloccati? Questa azione non può essere annullata!")) {
      // Seconda conferma
      if (confirm("Ne sei VERAMENTE sicuro? Ricomincerai da zero!")) {
        localStorage.clear();
        location.reload();
      }
    }
  },

  // --- Stars & Score ---
  addStars(n) {
    this.totalStars += n;
    localStorage.setItem('chiara_stars', this.totalStars);
    this.updateStars();
  },

  updateStars() {
    document.getElementById('total-stars').textContent = this.totalStars;
  },

  // --- XP & Level System ---
  getLevelInfo(lvl) {
    const idx = Math.min(lvl - 1, this.levels.length - 1);
    return this.levels[idx];
  },

  getXPForNextLevel() {
    if (this.level >= this.levels.length) return this.levels[this.levels.length - 1].xp;
    return this.levels[this.level].xp;
  },

  getXPForCurrentLevel() {
    return this.levels[this.level - 1].xp;
  },

  addXP(amount) {
    const oldLevel = this.level;
    this.totalXP += amount;
    localStorage.setItem('chiara_xp', this.totalXP);

    // Recalculate level
    let newLevel = 1;
    for (let i = this.levels.length - 1; i >= 0; i--) {
      if (this.totalXP >= this.levels[i].xp) {
        newLevel = i + 1;
        break;
      }
    }
    this.level = newLevel;
    localStorage.setItem('chiara_level', this.level);
    this.updateLevelDisplay();

    return { leveled: newLevel > oldLevel, newLevel, oldLevel };
  },

  updateLevelDisplay() {
    const info = this.getLevelInfo(this.level);
    const currentXP = this.getXPForCurrentLevel();
    const nextXP = this.getXPForNextLevel();
    const xpInLevel = this.totalXP - currentXP;
    const xpNeeded = nextXP - currentXP;
    const pct = xpNeeded > 0 ? Math.min(100, (xpInLevel / xpNeeded) * 100) : 100;

    // Nav badge
    const badge = document.getElementById('level-badge');
    if (badge) badge.textContent = `Lv.${this.level}`;
    const miniBar = document.getElementById('xp-bar-mini');
    if (miniBar) miniBar.style.width = `${pct}%`;

    // Home display
    const title = document.getElementById('level-title');
    if (title) title.textContent = `${info.emoji} Livello ${this.level} — ${info.name}`;
    const fill = document.getElementById('xp-bar-fill');
    if (fill) fill.style.width = `${pct}%`;
    const text = document.getElementById('xp-text');
    if (text) text.textContent = `${this.totalXP} / ${nextXP} XP`;
  },

  // --- Success Modal ---
  showSuccess(title, message, stars, xpEarned, extra) {
    extra = extra || {};
    const xp = xpEarned || (stars || 3) * 10;
    const starCount = stars || 3;
    const coinsEarned = starCount >= 3 ? 25 : starCount >= 2 ? 12 : 5;
    const modal = document.getElementById('success-modal');
    document.getElementById('success-title').textContent = title || 'Bravissima! 🎉';
    document.getElementById('success-message').textContent = message || '';

    // Stars
    const starsContainer = document.getElementById('success-stars');
    starsContainer.innerHTML = '';
    for (let i = 0; i < starCount; i++) {
      const star = document.createElement('span');
      star.className = 'star';
      star.textContent = '⭐';
      starsContainer.appendChild(star);
    }

    // XP display
    const xpEl = document.getElementById('success-xp');
    xpEl.textContent = `+${xp} XP`;
    xpEl.style.display = 'inline-block';

    // Coins display
    const coinsEl = document.getElementById('success-coins');
    coinsEl.textContent = `+${coinsEarned} 💰`;
    coinsEl.style.display = 'inline-block';

    // Level up check
    const levelResult = this.addXP(xp);
    this.addStars(starCount);
    this.addCoins(coinsEarned);

    const levelUpEl = document.getElementById('success-levelup');
    if (levelResult.leveled) {
      const newInfo = this.getLevelInfo(levelResult.newLevel);
      levelUpEl.textContent = `⬆️ Livello ${levelResult.newLevel} — ${newInfo.name}!`;
      levelUpEl.style.display = 'block';
    } else {
      levelUpEl.style.display = 'none';
    }

    modal.style.display = 'flex';
    this.launchConfetti();

    if (levelResult.leveled) {
      setTimeout(() => this.showLevelUp(levelResult.newLevel), 1200);
    }

    this.checkAchievements(extra);
  },

  showLevelUp(newLevel) {
    const info = this.getLevelInfo(newLevel);
    document.getElementById('levelup-level-text').textContent = newLevel;
    document.getElementById('levelup-name-text').textContent = `${info.emoji} ${info.name}`;
    document.getElementById('levelup-overlay').style.display = 'flex';
    this.launchConfetti();
  },

  closeLevelUp() {
    document.getElementById('levelup-overlay').style.display = 'none';
  },

  closeModal() {
    document.getElementById('success-modal').style.display = 'none';
  },

  // --- Audio Engine (Web Audio API) ---
  getAudioCtx() {
    if (!this.audioCtx) {
      this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.audioCtx.state === 'suspended') this.audioCtx.resume();
    return this.audioCtx;
  },

  playNote(freq, duration, delay, type, volume) {
    const ctx = this.getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'triangle';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, ctx.currentTime + (delay || 0));
    gain.gain.linearRampToValueAtTime(volume || 0.12, ctx.currentTime + (delay || 0) + 0.05);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + (delay || 0) + (duration || 0.3));
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + (delay || 0));
    osc.stop(ctx.currentTime + (delay || 0) + (duration || 0.3) + 0.05);
    return osc;
  },

  playCorrectSound() {
    this.playNote(523.25, 0.12, 0, 'sine', 0.15);
    this.playNote(659.25, 0.12, 0.1, 'sine', 0.15);
    this.playNote(783.99, 0.2, 0.2, 'sine', 0.15);
  },

  playWrongSound() {
    this.playNote(311.13, 0.2, 0, 'sawtooth', 0.08);
    this.playNote(277.18, 0.3, 0.15, 'sawtooth', 0.08);
  },

  playClickSound() {
    this.playNote(880, 0.06, 0, 'sine', 0.08);
  },

  // --- Melody for CantaTabellina ---
  melodyIntervals: {},

  playMelody(tableNum, bpm) {
    this.stopMelody(tableNum);
    const ctx = this.getAudioCtx();
    const beatDur = 60 / (bpm || 72);

    const scales = {
      2: [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25],
      3: [293.66, 329.63, 369.99, 392.00, 440.00, 493.88, 554.37, 587.33],
      4: [329.63, 369.99, 415.30, 440.00, 493.88, 554.37, 622.25, 659.25],
      5: [349.23, 392.00, 440.00, 493.88, 523.25, 587.33, 659.25, 698.46],
      6: [392.00, 440.00, 493.88, 523.25, 587.33, 659.25, 698.46, 783.99],
      7: [440.00, 493.88, 554.37, 587.33, 659.25, 739.99, 783.99, 880.00],
      8: [261.63, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25, 783.99],
      9: [293.66, 349.23, 440.00, 493.88, 587.33, 659.25, 783.99, 880.00],
      10:[329.63, 392.00, 493.88, 523.25, 659.25, 698.46, 783.99, 1046.50],
    };

    const scale = scales[tableNum] || scales[2];
    const patterns = [
      [0,2,4,5,4,2,0,2], [0,1,2,3,4,3,2,1], [0,4,2,6,4,2,0,5],
      [0,2,4,7,4,2,0,4], [0,3,5,7,5,3,0,2], [7,5,4,2,0,2,4,5],
      [0,2,0,4,2,5,4,2], [0,4,7,4,0,2,5,2], [0,3,5,3,0,4,7,4]
    ];
    const pattern = patterns[tableNum % patterns.length];
    let step = 0;

    const playBeat = () => {
      const noteIdx = pattern[step % pattern.length];
      this.playNote(scale[noteIdx], beatDur * 0.6, 0, 'triangle', 0.07);
      if (step % 2 === 0) this.playNote(scale[0] / 2, beatDur * 1.2, 0, 'sine', 0.04);
      if (step % 4 === 0) this.playNote(scale[4] * 2, 0.08, 0, 'sine', 0.03);
      step++;
    };

    playBeat();
    this.melodyIntervals[tableNum] = setInterval(playBeat, beatDur * 1000);
  },

  stopMelody(tableNum) {
    if (tableNum !== undefined) {
      if (this.melodyIntervals[tableNum]) {
        clearInterval(this.melodyIntervals[tableNum]);
        delete this.melodyIntervals[tableNum];
      }
    } else {
      Object.keys(this.melodyIntervals).forEach(k => clearInterval(this.melodyIntervals[k]));
      this.melodyIntervals = {};
    }
  },

  // --- Confetti System ---
  launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#A78BFA', '#F472B6', '#60A5FA', '#34D399', '#FB923C'];
    const particles = [];
    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height * -1,
        w: Math.random() * 10 + 5, h: Math.random() * 6 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 4, vy: Math.random() * 4 + 3,
        rot: Math.random() * 360, rotSpeed: (Math.random() - 0.5) * 10, opacity: 1
      });
    }
    let frame = 0;
    const maxFrames = 180;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach(p => {
        if (p.opacity <= 0) return;
        alive = true;
        p.x += p.vx; p.y += p.vy; p.vy += 0.08; p.rot += p.rotSpeed;
        if (frame > maxFrames - 60) p.opacity -= 0.02;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot * Math.PI / 180);
        ctx.globalAlpha = Math.max(0, p.opacity); ctx.fillStyle = p.color;
        ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h); ctx.restore();
      });
      frame++;
      if (alive && frame < maxFrames) requestAnimationFrame(animate);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    animate();
  },

  // --- Utility Functions ---
  randomQuestion(tables) {
    const t = tables || this.selectedTables;
    const table = t[Math.floor(Math.random() * t.length)];
    const mult = Math.floor(Math.random() * 10) + 1;
    return { a: table, b: mult, answer: table * mult };
  },

  shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },

  generateWrongAnswers(correct, count) {
    const wrongs = new Set();
    while (wrongs.size < count) {
      let w = correct + Math.floor(Math.random() * 20) - 10;
      if (w <= 0) w = correct + Math.floor(Math.random() * 10) + 1;
      if (w !== correct) wrongs.add(w);
    }
    return [...wrongs];
  },

  // --- Improved Lyrics for CantaTabellina ---
  // Slower pace, better rhymes, child-friendly rhythm
  lyrics: {
    2: {
      title: 'La Tabellina del 2',
      art: '🦋', artBg: 'linear-gradient(135deg, #FF6B6B, #F472B6)',
      lines: [
        '🎶 Ecco la tabellina del due, cantala tu! 🎶',
        'Due per uno fa due — il cammello ha la gobba in su! 🐫',
        'Due per due fa quattro — si va tutti a teatro! 🎭',
        'Due per tre fa sei — che belli i trofei miei! 🏆',
        'Due per quattro fa otto — il polpo nuota sotto! 🐙',
        'Due per cinque fa dieci — ecco che mi piaci! 😊',
        'Due per sei fa dodici — come i mesi felici! 📅',
        'Due per sette, quattordici — fiori profumati! 🌸',
        'Due per otto, sedici — giorni colorati! 🌈',
        'Due per nove, diciotto — un bel biscotto! 🍪',
        'Due per dieci fa venti — che bei momenti! ✨',
        '🎶 Bravissima Chiara, la sai già! 🎶',
      ]
    },
    3: {
      title: 'La Tabellina del 3',
      art: '🌺', artBg: 'linear-gradient(135deg, #4ECDC4, #60A5FA)',
      lines: [
        '🎶 La tabellina del tre, imparala con me! 🎶',
        'Tre per uno fa tre — il galletto fa chicchirichè! 🐓',
        'Tre per due fa sei — vieni a giocare con lei! 🎮',
        'Tre per tre fa nove — guarda come si muove! 💃',
        'Tre per quattro, dodici — come i mesi felici! 📆',
        'Tre per cinque, quindici — quante belle ciliegie! 🍒',
        'Tre per sei, diciotto — che buon biscotto! 🍪',
        'Tre per sette, ventuno — un abbraccio a ognuno! 🤗',
        'Tre per otto, ventiquattro — si gioca nel prato! ⚽',
        'Tre per nove, ventisette — sotto le copertine strette! 🛏️',
        'Tre per dieci fa trenta — e la gioia aumenta! 💖',
        '🎶 Chiara è una stella, evviva! 🎶',
      ]
    },
    4: {
      title: 'La Tabellina del 4',
      art: '🌟', artBg: 'linear-gradient(135deg, #FFE66D, #FB923C)',
      lines: [
        '🎶 Quattro per quattro, che bello spettacolo! 🎶',
        'Quattro per uno fa quattro — andiamo a teatro! 🎪',
        'Quattro per due fa otto — il gattino è sotto! 🐱',
        'Quattro per tre, dodici — sono i mesi felici! 🗓️',
        'Quattro per quattro, sedici — fiori nei calici! 🌷',
        'Quattro per cinque fa venti — che bravi contenti! 🌬️',
        'Quattro per sei, ventiquattro — un bel ritratto! 🖼️',
        'Quattro per sette, ventotto — il gatto sotto il letto! 🛏️',
        'Quattro per otto, trentadue — siamo io e tu! 👫',
        'Quattro per nove, trentasei — questi gelati miei! 🍧',
        'Quattro per dieci, quaranta — la rana che canta! 🐸',
        '🎶 Fantastica Chiara, bravissima! 🎶',
      ]
    },
    5: {
      title: 'La Tabellina del 5',
      art: '🖐️', artBg: 'linear-gradient(135deg, #A78BFA, #818CF8)',
      lines: [
        '🎶 Cinque, cinque, come le dita! 🎶',
        'Cinque per uno fa cinque — le dita della mano! ✋',
        'Cinque per due fa dieci — contiamo piano piano! 🔢',
        'Cinque per tre fa quindici — tra le stelline! ✨',
        'Cinque per quattro fa venti — denti sorridenti! 😁',
        'Cinque per cinque, venticinque — il sole splende! ☀️',
        'Cinque per sei fa trenta — la gioia aumenta! 🎵',
        'Cinque per sette, trentacinque — rose nel giardino! 🌹',
        'Cinque per otto, quaranta — la rana che canta! 🐸',
        'Cinque per nove, quarantacinque — farfalle in volo! 🦋',
        'Cinque per dieci, cinquanta — che festa tanta! 🎉',
        '🎶 Chiara le sa tutte, che brava! 🎶',
      ]
    },
    6: {
      title: 'La Tabellina del 6',
      art: '🎀', artBg: 'linear-gradient(135deg, #F472B6, #EF4444)',
      lines: [
        '🎶 Sei, sei, giochiamo con lei! 🎶',
        'Sei per uno fa sei — vieni a giocar con lei! 🎲',
        'Sei per due fa dodici — come i mesi felici! 📅',
        'Sei per tre, diciotto — con un bell\'abbraccio sotto! 🤗',
        'Sei per quattro, ventiquattro — andiamo a teatro! 🎭',
        'Sei per cinque fa trenta — la musica aumenta! 🎵',
        'Sei per sei fa trentasei — quanti amici miei! 👯',
        'Sei per sette, quarantadue — con le scarpe blu! 👟',
        'Sei per otto, quarantotto — un tuffo di botto! 🏊',
        'Sei per nove, cinquantaquattro — che bel ritratto! 🎨',
        'Sei per dieci, sessanta — tutto il mondo canta! 🌍',
        '🎶 Sei una campionessa, Chiara! 🎶',
      ]
    },
    7: {
      title: 'La Tabellina del 7',
      art: '🌈', artBg: 'linear-gradient(135deg, #34D399, #4ECDC4)',
      lines: [
        '🎶 Sette, i sette colori! 🎶',
        'Sette per uno fa sette — sette le pecorette! 🐑',
        'Sette per due, quattordici — fiori profumati! 🌺',
        'Sette per tre fa ventuno — un bacio a ognuno! 😘',
        'Sette per quattro, ventotto — il gatto dorme sotto! 🐈',
        'Sette per cinque, trentacinque — tra le stelle del prato! ⭐',
        'Sette per sei, quarantadue — saltiamo qua e là! 💃',
        'Sette per sette, quarantanove — tutto si muove! 🌀',
        'Sette per otto, cinquantasei — nei sogni miei! 💭',
        'Sette per nove, sessantatré — una tazza di tè! ☕',
        'Sette per dieci, settanta — e chi è che canta? 🎤',
        '🎶 Chiara canta meglio di tutti! 🎶',
      ]
    },
    8: {
      title: 'La Tabellina del 8',
      art: '🐙', artBg: 'linear-gradient(135deg, #60A5FA, #818CF8)',
      lines: [
        '🎶 Otto, otto, come il polpo! 🎶',
        'Otto per uno fa otto — il pesciolino nuota sotto! 🐟',
        'Otto per due fa sedici — che giorni felici! 🌞',
        'Otto per tre, ventiquattro — giochi nel prato! 🏐',
        'Otto per quattro, trentadue — ci siamo io e tu! 💕',
        'Otto per cinque fa quaranta — la ranocchia canta! 🐸',
        'Otto per sei, quarantotto — un buon risotto! 🍲',
        'Otto per sette, cinquantasei — che belli i sogni miei! 🌙',
        'Otto per otto, sessantaquattro — facciamo un ritratto! 🖌️',
        'Otto per nove, settantadue — le stelle lassù! 🌟',
        'Otto per dieci fa ottanta — tutta la classe canta! 👩‍🎤',
        '🎶 Chiara è la rockstar delle tabelline! 🎶',
      ]
    },
    9: {
      title: 'La Tabellina del 9',
      art: '🔮', artBg: 'linear-gradient(135deg, #A78BFA, #F472B6)',
      lines: [
        '🎶 Nove, nove, tutto si muove! 🎶',
        'Nove per uno fa nove — guarda come si muove! 🎡',
        'Nove per due, diciotto — mangiamo un biscotto! 🍩',
        'Nove per tre, ventisette — sotto le coperte strette! 🛌',
        'Nove per quattro, trentasei — i compagni miei! 👧👦',
        'Nove per cinque, quarantacinque — tra le api e il miele! 🐝',
        'Nove per sei, cinquantaquattro — facciamo un ritratto! 🖼️',
        'Nove per sette, sessantatré — con una tazza di tè! 🍵',
        'Nove per otto, settantadue — sotto il cielo blu! 💙',
        'Nove per nove, ottantuno — un abbraccio a ciascuno! 💗',
        'Nove per dieci, novanta — la Chiara che canta! 🎶',
        '🎶 Bravissima, quasi finita! 🎶',
      ]
    },
    10: {
      title: 'La Tabellina del 10',
      art: '💯', artBg: 'linear-gradient(135deg, #FFE66D, #34D399)',
      lines: [
        '🎶 Dieci, dieci, batti le mani! 🎶',
        'Dieci per uno fa dieci — tutti batti le mani! 👏',
        'Dieci per due fa venti — quanti bei momenti! 🎊',
        'Dieci per tre fa trenta — e la gioia aumenta! 🌻',
        'Dieci per quattro, quaranta — chi è che canta? 🎙️',
        'Dieci per cinque, cinquanta — la musica è tanta! 🎧',
        'Dieci per sei, sessanta — la festa è santa! 🥳',
        'Dieci per sette, settanta — l\'allegria è tanta! 🎈',
        'Dieci per otto fa ottanta — la ranocchia canta! 🐸',
        'Dieci per nove, novanta — l\'arcobaleno incanta! 🌈',
        'Dieci per dieci fa cento — che magnifico momento! 💯',
        '🎶 Chiara le sa TUTTE! Campionessa suprema! 🎶',
      ]
    }
  },

  // --- Coins System ---
  addCoins(n) {
    this.totalCoins += n;
    localStorage.setItem('chiara_coins', this.totalCoins);
    this.updateCoins();
  },

  spendCoins(amount) {
    if (this.totalCoins >= amount) {
      this.totalCoins -= amount;
      localStorage.setItem('chiara_coins', this.totalCoins);
      this.updateCoins();
      return true;
    }
    return false;
  },

  updateCoins() {
    const el = document.getElementById('total-coins');
    if (el) el.textContent = this.totalCoins;
  },

  purchaseItem(itemId) {
    const item = this.shopItems.find(i => i.id === itemId);
    if (!item) return false;
    
    const isPowerUp = item.cat.includes('Potenziamenti');
    if (!isPowerUp && this.ownedItems.includes(itemId)) return false;

    if (!this.spendCoins(item.price)) return false;

    if (isPowerUp) {
      if (!this.inventory[itemId]) this.inventory[itemId] = 0;
      this.inventory[itemId]++;
      localStorage.setItem('chiara_inventory', JSON.stringify(this.inventory));
    } else {
      this.ownedItems.push(itemId);
      localStorage.setItem('chiara_owned', JSON.stringify(this.ownedItems));
    }

    this.checkAchievements();
    return true;
  },

  consumeItem(itemId) {
    if (this.inventory[itemId] && this.inventory[itemId] > 0) {
      this.inventory[itemId]--;
      localStorage.setItem('chiara_inventory', JSON.stringify(this.inventory));
      return true;
    }
    return false;
  },

  equipItem(itemId) {
    const item = this.shopItems.find(i => i.id === itemId);
    if (!item) return;

    if (item.cat.includes('Temi')) {
      this.activeTheme = itemId;
      localStorage.setItem('chiara_theme', itemId);
      this.applyTheme(itemId);
    } else if (item.cat.includes('Avatar')) {
      this.activeAvatar = item.emoji;
      localStorage.setItem('chiara_avatar', item.emoji);
      this.updateHomeAvatar();
    } else if (item.cat.includes('Cursori')) {
      this.activeCursor = itemId;
      localStorage.setItem('chiara_cursor', itemId);
      this.applyCursor(itemId);
    }
  },

  unequipItem(itemId) {
    const item = this.shopItems.find(i => i.id === itemId);
    if (!item) return;

    if (item.cat.includes('Temi')) {
      this.activeTheme = '';
      localStorage.setItem('chiara_theme', '');
      this.applyTheme('');
    } else if (item.cat.includes('Avatar')) {
      this.activeAvatar = '🧒';
      localStorage.setItem('chiara_avatar', '🧒');
      this.updateHomeAvatar();
    } else if (item.cat.includes('Cursori')) {
      this.activeCursor = '';
      localStorage.setItem('chiara_cursor', '');
      this.applyCursor('');
    }
  },

  // --- Shop Navigation ---
  openShop() {
    this.openActivity('shop');
  },

  // --- Stats Toggle ---
  toggleStats() {
    const section = document.getElementById('home-stats-section');
    if (section.style.display === 'none') {
      this.renderHomeStats();
      section.style.display = 'block';
      document.getElementById('btn-show-stats').classList.add('active');
    } else {
      section.style.display = 'none';
      document.getElementById('btn-show-stats').classList.remove('active');
    }
  },

  renderHomeStats() {
    const log = this.getAnswerLog();
    const today = new Date().toISOString().slice(0, 10);
    const todayData = log[today] || [];

    // Today
    const todayTotal = todayData.length;
    const todayCorrect = todayData.filter(a => a.c === 1).length;
    const todayPct = todayTotal > 0 ? Math.round((todayCorrect / todayTotal) * 100) : 0;

    // This week
    let weekTotal = 0, weekCorrect = 0, weekDaysActive = 0, bestDayCount = 0, bestDayName = '';
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const dayData = log[key] || [];
      if (dayData.length > 0) weekDaysActive++;
      weekTotal += dayData.length;
      weekCorrect += dayData.filter(a => a.c === 1).length;
      if (dayData.length > bestDayCount) {
        bestDayCount = dayData.length;
        bestDayName = d.toLocaleDateString('it-IT', { weekday: 'long' });
      }
    }

    // Per-table mastery
    const tableSummary = {};
    for (let t = 2; t <= 10; t++) tableSummary[t] = { total: 0, correct: 0 };
    Object.values(log).forEach(day => day.forEach(e => {
      if (tableSummary[e.t]) { tableSummary[e.t].total++; tableSummary[e.t].correct += e.c; }
    }));

    // Strongest / weakest
    let strongest = null, weakest = null, strongPct = -1, weakPct = 101;
    for (let t = 2; t <= 10; t++) {
      const s = tableSummary[t];
      if (s.total >= 3) {
        const p = Math.round((s.correct / s.total) * 100);
        if (p > strongPct) { strongPct = p; strongest = t; }
        if (p < weakPct) { weakPct = p; weakest = t; }
      }
    }

    // Table bars
    let tableBarsHTML = '';
    for (let t = 2; t <= 10; t++) {
      const s = tableSummary[t];
      const pct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
      const barColor = pct >= 80 ? 'var(--green)' : pct >= 50 ? 'var(--yellow)' : pct > 0 ? 'var(--coral)' : 'var(--card-border)';
      const badge = t === strongest ? ' \u2B50' : t === weakest ? ' \uD83D\uDCAA' : '';
      tableBarsHTML += `
        <div class="stats-table-row">
          <span class="stats-table-num">${t}</span>
          <div class="stats-bar-bg"><div class="stats-bar-fill" style="width:${pct}%;background:${barColor}"></div></div>
          <span class="stats-table-pct">${s.total > 0 ? pct + '%' : '\u2014'}${badge}</span>
        </div>`;
    }

    // 30-day calendar
    let calendarHTML = '';
    for (let i = 29; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const dayName = d.toLocaleDateString('it-IT', { weekday: 'short' }).slice(0, 2);
      const dayNum = d.getDate();
      const count = (log[key] || []).length;
      const intensity = count >= 20 ? 'high' : count >= 5 ? 'mid' : count > 0 ? 'low' : '';
      calendarHTML += `<div class="stats-cal-day ${intensity}" title="${key}: ${count} risposte"><span class="stats-cal-name">${dayName}</span><span class="stats-cal-num">${dayNum}</span></div>`;
    }

    // Personal records
    const sfidaBest = localStorage.getItem('chiara_sfida_best') || '0';

    const section = document.getElementById('home-stats-section');
    section.innerHTML = `
      <div class="stats-dashboard">
        <div class="stats-row">
          <div class="stats-section stats-section-sm">
            <h3>\uD83D\uDCC5 Oggi</h3>
            <div class="stats-today">
              <div class="stats-today-item"><div class="stats-today-value">${todayTotal}</div><div class="stats-today-label">Risposte</div></div>
              <div class="stats-today-item"><div class="stats-today-value" style="color:var(--green)">${todayCorrect}</div><div class="stats-today-label">Corrette</div></div>
              <div class="stats-today-item"><div class="stats-today-value ${todayPct >= 70 ? '' : 'stats-low'}">${todayPct}%</div><div class="stats-today-label">Precisione</div></div>
            </div>
          </div>
          <div class="stats-section stats-section-sm">
            <h3>\uD83D\uDCC6 Questa Settimana</h3>
            <div class="stats-today">
              <div class="stats-today-item"><div class="stats-today-value">${weekTotal}</div><div class="stats-today-label">Risposte</div></div>
              <div class="stats-today-item"><div class="stats-today-value" style="color:var(--purple)">${weekDaysActive}/7</div><div class="stats-today-label">Giorni</div></div>
              <div class="stats-today-item"><div class="stats-today-value">${bestDayCount > 0 ? bestDayName : '\u2014'}</div><div class="stats-today-label">Miglior giorno</div></div>
            </div>
          </div>
        </div>
        <div class="stats-row">
          <div class="stats-section">
            <h3>\uD83D\uDCCA Padronanza per Tabellina ${strongest ? '<span class="stats-highlight">\u2B50 Più forte: ' + strongest + ' (' + strongPct + '%)</span>' : ''} ${weakest && weakest !== strongest ? '<span class="stats-highlight weak">\uD83D\uDCAA Da migliorare: ' + weakest + ' (' + weakPct + '%)</span>' : ''}</h3>
            <div class="stats-tables-grid">${tableBarsHTML}</div>
          </div>
        </div>
        <div class="stats-row">
          <div class="stats-section">
            <h3>\uD83D\uDD25 Ultimi 30 giorni</h3>
            <div class="stats-calendar">${calendarHTML}</div>
            <div class="stats-cal-legend">
              <span class="stats-cal-legend-item"><span class="stats-cal-dot"></span> Nessuna</span>
              <span class="stats-cal-legend-item"><span class="stats-cal-dot low"></span> Poche</span>
              <span class="stats-cal-legend-item"><span class="stats-cal-dot mid"></span> Alcune</span>
              <span class="stats-cal-legend-item"><span class="stats-cal-dot high"></span> Tante</span>
            </div>
          </div>
        </div>
        <div class="stats-row">
          <div class="stats-section stats-section-sm">
            <h3>\uD83C\uDFC6 Record Personali</h3>
            <div class="stats-today">
              <div class="stats-today-item"><div class="stats-today-value">${this.totalStars}</div><div class="stats-today-label">\u2B50 Stelle</div></div>
              <div class="stats-today-item"><div class="stats-today-value">${this.totalXP}</div><div class="stats-today-label">XP Totali</div></div>
              <div class="stats-today-item"><div class="stats-today-value">${sfidaBest}</div><div class="stats-today-label">Sfida a Tempo</div></div>
            </div>
          </div>
        </div>
      </div>`;
  },

  // --- Stats Tracking ---
  trackAnswer(tableNum, multiplier, correct) {
    const today = new Date().toISOString().slice(0, 10);
    const log = JSON.parse(localStorage.getItem('chiara_answer_log') || '{}');
    if (!log[today]) log[today] = [];
    log[today].push({ t: tableNum, m: multiplier, c: correct ? 1 : 0 });
    const keys = Object.keys(log).sort();
    if (keys.length > 30) {
      keys.slice(0, keys.length - 30).forEach(k => delete log[k]);
    }
    localStorage.setItem('chiara_answer_log', JSON.stringify(log));
  },

  getAnswerLog() {
    return JSON.parse(localStorage.getItem('chiara_answer_log') || '{}');
  },

  // --- Achievements System ---
  checkAchievements(extra) {
    const toUnlock = [];
    const u = this.unlockedAchievements;
    const log = this.getAnswerLog();
    const allEntries = Object.values(log).flat();

    // first_star: completed any activity
    if (!u.includes('first_star') && this.totalStars >= 1) toUnlock.push('first_star');

    // streak_5, streak_10
    if (extra && extra.streak) {
      if (!u.includes('streak_5') && extra.streak >= 5) toUnlock.push('streak_5');
      if (!u.includes('streak_10') && extra.streak >= 10) toUnlock.push('streak_10');
    }

    // master tables
    [2, 5, 7, 9].forEach(t => {
      const key = `master_${t}`;
      if (u.includes(key)) return;
      const entries = allEntries.filter(e => e.t === t);
      if (entries.length >= 10) {
        const correct = entries.filter(e => e.c === 1).length;
        if (correct / entries.length >= 1.0) toUnlock.push(key);
      }
    });

    // collector_3
    if (!u.includes('collector_3') && this.ownedItems.length >= 3) toUnlock.push('collector_3');

    // level_5, level_10
    if (!u.includes('level_5') && this.level >= 5) toUnlock.push('level_5');
    if (!u.includes('level_10') && this.level >= 10) toUnlock.push('level_10');

    // princess_saved
    if (extra && extra.princessSaved && !u.includes('princess_saved')) toUnlock.push('princess_saved');

    // speed_demon
    if (extra && extra.sfidaScore && extra.sfidaScore >= 20 && !u.includes('speed_demon')) toUnlock.push('speed_demon');

    // perfect_quiz
    if (extra && extra.perfectQuiz && !u.includes('perfect_quiz')) toUnlock.push('perfect_quiz');

    // daily streaks
    if (!u.includes('daily_3') && this.dailyStreak >= 3) toUnlock.push('daily_3');
    if (!u.includes('daily_7') && this.dailyStreak >= 7) toUnlock.push('daily_7');

    // XP milestones
    if (!u.includes('xp_500') && this.totalXP >= 500) toUnlock.push('xp_500');
    if (!u.includes('xp_1000') && this.totalXP >= 1000) toUnlock.push('xp_1000');

    // all_activities
    const tried = JSON.parse(localStorage.getItem('chiara_tried_activities') || '[]');
    const realActivities = this.activities.filter(a => a.id !== 'daily').map(a => a.id).filter(id => id !== 'shop');
    if (!u.includes('all_activities') && realActivities.every(id => tried.includes(id))) toUnlock.push('all_activities');

    // Unlock them
    if (toUnlock.length > 0) {
      toUnlock.forEach(id => {
        if (!this.unlockedAchievements.includes(id)) this.unlockedAchievements.push(id);
      });
      localStorage.setItem('chiara_achievements', JSON.stringify(this.unlockedAchievements));
      // Show popup for the first one
      this.showAchievementPopup(toUnlock[0]);
    }
  },

  showAchievementPopup(achId) {
    const ach = this.achievements.find(a => a.id === achId);
    if (!ach) return;
    const overlay = document.getElementById('achievement-overlay');
    document.getElementById('achievement-emoji').textContent = ach.emoji;
    document.getElementById('achievement-name').textContent = ach.name;
    document.getElementById('achievement-desc').textContent = ach.desc;
    overlay.style.display = 'flex';
    this.playNote(523.25, 0.15, 0, 'sine', 0.12);
    this.playNote(659.25, 0.15, 0.12, 'sine', 0.12);
    this.playNote(783.99, 0.15, 0.24, 'sine', 0.12);
    this.playNote(1046.50, 0.3, 0.36, 'sine', 0.15);
    setTimeout(() => { overlay.style.display = 'none'; }, 3500);
  },

  closeAchievement() {
    document.getElementById('achievement-overlay').style.display = 'none';
  },

  // --- Trophies View ---
  toggleTrophies() {
    const section = document.getElementById('home-trophies-section');
    if (section.style.display === 'none') {
      this.renderTrophies();
      section.style.display = 'block';
      document.getElementById('btn-show-trophies').classList.add('active');
    } else {
      section.style.display = 'none';
      document.getElementById('btn-show-trophies').classList.remove('active');
    }
  },

  renderTrophies() {
    const section = document.getElementById('home-trophies-section');
    let html = '<div class="trophies-grid">';
    this.achievements.forEach(ach => {
      const unlocked = this.unlockedAchievements.includes(ach.id);
      html += `
        <div class="trophy-card ${unlocked ? 'unlocked' : 'locked'}">
          <div class="trophy-emoji">${unlocked ? ach.emoji : '🔒'}</div>
          <div class="trophy-name">${ach.name}</div>
          <div class="trophy-desc">${ach.desc}</div>
        </div>`;
    });
    html += '</div>';
    html += `<div class="trophies-count">${this.unlockedAchievements.length} / ${this.achievements.length} sbloccati</div>`;
    section.innerHTML = html;
  },

  // --- Dark Mode ---
  toggleDarkMode() {
    this.darkMode = !this.darkMode;
    localStorage.setItem('chiara_dark', this.darkMode);
    if (this.darkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    this.updateDarkModeBtn();
  },

  updateDarkModeBtn() {
    const btn = document.getElementById('dark-mode-toggle');
    if (btn) btn.textContent = this.darkMode ? '☀️' : '🌙';
  },

  // --- Daily Challenge ---
  getDailyTable() {
    const today = new Date();
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
    return (dayOfYear % 9) + 2; // cycles 2-10
  },

  isDailyCompleted() {
    const today = new Date().toISOString().slice(0, 10);
    return this.lastDailyDate === today;
  },

  completeDailyChallenge() {
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (this.lastDailyDate === yesterday) {
      this.dailyStreak++;
    } else if (this.lastDailyDate !== today) {
      this.dailyStreak = 1;
    }
    this.lastDailyDate = today;
    localStorage.setItem('chiara_daily_streak', this.dailyStreak);
    localStorage.setItem('chiara_last_daily', this.lastDailyDate);
    this.checkAchievements();
  },
};

document.addEventListener('DOMContentLoaded', () => App.init());
