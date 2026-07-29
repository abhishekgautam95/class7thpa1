/**
 * Class 7 AI & Robotics Quiz Platform - Core Javascript
 * Orchestrates gamification, state, audio synthesis, canvas effects, and printable certificates.
 */

// ================= AUDIO ENGINE (Web Audio API) =================
const AudioEngine = {
  ctx: null,
  enabled: true,

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  },

  toggle(forceState) {
    this.enabled = forceState !== undefined ? forceState : !this.enabled;
    localStorage.setItem('quiz_sound_enabled', this.enabled);
    return this.enabled;
  },

  playTone(freq, duration, time, type = 'sine', volume = 0.1) {
    if (!this.enabled) return;
    try {
      this.init();
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();
      
      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, time);
      
      gainNode.gain.setValueAtTime(volume, time);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, time + duration);
      
      osc.start(time);
      osc.stop(time + duration);
    } catch (e) {
      console.warn("Audio Context blocked or unsupported:", e);
    }
  },

  playClick() {
    this.playTone(600, 0.08, this.ctx ? this.ctx.currentTime : 0, 'sine', 0.08);
  },

  playCorrect() {
    if (!this.enabled) return;
    this.init();
    const t = this.ctx.currentTime;
    // Energetic arpeggio (C5 -> E5 -> G5 -> C6)
    this.playTone(523.25, 0.08, t, 'sine', 0.1);
    this.playTone(659.25, 0.08, t + 0.06, 'sine', 0.1);
    this.playTone(783.99, 0.08, t + 0.12, 'sine', 0.1);
    this.playTone(1046.50, 0.2, t + 0.18, 'sine', 0.12);
  },

  playWrong() {
    if (!this.enabled) return;
    this.init();
    const t = this.ctx.currentTime;
    // Sad falling tone
    this.playTone(220, 0.12, t, 'triangle', 0.12);
    this.playTone(147.83, 0.25, t + 0.08, 'triangle', 0.12);
  },

  playLevelUp() {
    if (!this.enabled) return;
    this.init();
    const t = this.ctx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, index) => {
      this.playTone(freq, 0.15, t + index * 0.07, 'sine', 0.1);
    });
  },

  playComplete() {
    if (!this.enabled) return;
    this.init();
    const t = this.ctx.currentTime;
    // Happy fanfare
    this.playTone(523.25, 0.12, t, 'sine', 0.1);
    this.playTone(523.25, 0.12, t + 0.12, 'sine', 0.1);
    this.playTone(523.25, 0.12, t + 0.24, 'sine', 0.1);
    this.playTone(659.25, 0.2, t + 0.36, 'sine', 0.1);
    this.playTone(587.33, 0.12, t + 0.55, 'sine', 0.1);
    this.playTone(659.25, 0.12, t + 0.67, 'sine', 0.1);
    this.playTone(783.99, 0.12, t + 0.79, 'sine', 0.1);
    this.playTone(1046.50, 0.4, t + 0.91, 'sine', 0.12);
  },

  playWarning() {
    if (!this.enabled) return;
    this.init();
    const t = this.ctx.currentTime;
    // Dual buzzer sound
    this.playTone(440, 0.15, t, 'sawtooth', 0.06);
    this.playTone(440, 0.15, t + 0.2, 'sawtooth', 0.06);
  }
};

// ================= PARTICLE BACKGROUND ENGINE =================
const ParticleEngine = {
  canvas: null,
  ctx: null,
  particles: [],
  animationId: null,
  active: false,

  init() {
    this.canvas = document.getElementById('particle-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.createParticles();
    this.start();
  },

  resize() {
    if (this.canvas) {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }
  },

  createParticles() {
    this.particles = [];
    const count = Math.min(60, Math.floor((window.innerWidth * window.innerHeight) / 25000));
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        r: Math.random() * 2.5 + 1
      });
    }
  },

  start() {
    if (this.active) return;
    this.active = true;
    this.animate();
  },

  stop() {
    this.active = false;
    if (this.animationId) cancelAnimationFrame(this.animationId);
  },

  animate() {
    if (!this.active || !this.canvas) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    const maxDist = 120;
    
    // Draw lines & nodes
    for (let i = 0; i < this.particles.length; i++) {
      const p1 = this.particles[i];
      p1.x += p1.vx;
      p1.y += p1.vy;
      
      if (p1.x < 0 || p1.x > this.canvas.width) p1.vx *= -1;
      if (p1.y < 0 || p1.y > this.canvas.height) p1.vy *= -1;
      
      this.ctx.beginPath();
      this.ctx.arc(p1.x, p1.y, p1.r, 0, Math.PI * 2);
      this.ctx.fillStyle = 'rgba(0, 210, 255, 0.35)';
      this.ctx.fill();
      
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
        if (dist < maxDist) {
          this.ctx.beginPath();
          this.ctx.moveTo(p1.x, p1.y);
          this.ctx.lineTo(p2.x, p2.y);
          const alpha = (1 - dist / maxDist) * 0.12;
          this.ctx.strokeStyle = `rgba(122, 0, 255, ${alpha})`;
          this.ctx.lineWidth = 0.8;
          this.ctx.stroke();
        }
      }
    }
    this.animationId = requestAnimationFrame(() => this.animate());
  }
};

// ================= CONFETTI CELEBRATION ENGINE =================
const ConfettiEngine = {
  canvas: null,
  ctx: null,
  particles: [],
  animationId: null,

  init() {
    this.canvas = document.getElementById('confetti-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
  },

  resize() {
    if (this.canvas) {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }
  },

  start() {
    this.init();
    this.particles = [];
    const colors = ['#00d2ff', '#7a00ff', '#00f5d4', '#ff007f', '#f59e0b', '#10b981'];
    
    // Create bursts
    for (let i = 0; i < 180; i++) {
      this.particles.push({
        x: this.canvas.width / 2 + (Math.random() - 0.5) * 100,
        y: this.canvas.height + 20,
        vx: (Math.random() - 0.5) * 15,
        vy: -Math.random() * 20 - 10,
        r: Math.random() * 5 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        gravity: 0.35,
        drag: 0.98,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10
      });
    }
    if (this.animationId) cancelAnimationFrame(this.animationId);
    this.animate();
  },

  animate() {
    if (!this.canvas) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    let active = false;

    this.particles.forEach(p => {
      p.vx *= p.drag;
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;

      if (p.y <= this.canvas.height) {
        active = true;
      }

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      this.ctx.fillStyle = p.color;
      this.ctx.fillRect(-p.r, -p.r, p.r * 2, p.r * 2);
      this.ctx.restore();
    });

    if (active) {
      this.animationId = requestAnimationFrame(() => this.animate());
    } else {
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
};

// ================= QUIZ PLATFORM STATE =================
const QuizApp = {
  // Config
  totalQuestions: 60,
  timeLimit: 1800, // 30 minutes in seconds

  // Student Info
  studentName: "",
  rollNumber: "",
  studentClass: "7",

  // Quiz progression
  questions: [], // Randomized questions
  currentIdx: 0,
  selectedAnswers: {}, // index -> chosen option index
  isQuestionLocked: {}, // index -> boolean (has user submitted answer for this question?)
  bookmarks: {}, // index -> boolean
  flags: {}, // index -> boolean
  questionTimes: {}, // index -> time spent in seconds

  // Timer
  timer: 1800,
  timerInterval: null,

  // Gamification & Progression
  xp: 0,
  level: 1,
  coins: 0,
  streak: 0,
  dailyChallengeComplete: false,
  earnedBadges: [],

  // High contrast mode
  highContrast: false,

  init() {
    // Load audio preference
    const soundPref = localStorage.getItem('quiz_sound_enabled');
    if (soundPref !== null) {
      AudioEngine.enabled = soundPref === 'true';
    }
    this.updateSoundIcon();

    // Check Daily Challenge completed today
    const lastDaily = localStorage.getItem('quiz_last_daily_challenge');
    const todayStr = new Date().toDateString();
    if (lastDaily === todayStr) {
      this.dailyChallengeComplete = true;
      this.updateDailyChallengeUI(true);
    }

    // Set up particles
    ParticleEngine.init();

    // Event Bindings
    this.bindEvents();

    // Try to restore saved session
    this.tryRestoreProgress();
  },

  bindEvents() {
    // Welcome Form Submit
    document.getElementById('welcome-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleWelcomeSubmit();
    });

    // Start Button (Instructions)
    document.getElementById('start-quiz-btn').addEventListener('click', () => {
      this.startQuiz();
    });

    // Navigation Controls
    document.getElementById('btn-prev').addEventListener('click', () => this.navigateQuestion(-1));
    document.getElementById('btn-next').addEventListener('click', () => this.navigateQuestion(1));
    document.getElementById('btn-bookmark').addEventListener('click', () => this.toggleBookmark());
    document.getElementById('btn-flag').addEventListener('click', () => this.toggleFlag());
    document.getElementById('btn-submit-review').addEventListener('click', () => this.promptSubmit());

    // Modal Buttons
    document.getElementById('modal-cancel').addEventListener('click', () => this.closeModal());
    document.getElementById('modal-confirm').addEventListener('click', () => this.submitQuizFinal());

    // Result actions
    document.getElementById('btn-restart').addEventListener('click', () => this.resetQuiz());
    document.getElementById('btn-view-cert').addEventListener('click', () => this.showCertificateScreen());
    document.getElementById('btn-print-cert').addEventListener('click', () => window.print());
    document.getElementById('btn-close-cert').addEventListener('click', () => this.showScreen('screen-result'));

    // Top Bar Actions
    document.getElementById('toggle-sound').addEventListener('click', () => this.toggleSound());
    document.getElementById('toggle-contrast').addEventListener('click', () => this.toggleContrast());

    // Celebration close
    document.getElementById('celeb-continue-btn').addEventListener('click', () => {
      document.getElementById('celeb-overlay').classList.remove('active');
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => this.handleKeyboard(e));
  },

  updateSoundIcon() {
    const icon = document.querySelector('#toggle-sound i');
    if (AudioEngine.enabled) {
      icon.className = 'fas fa-volume-up';
      icon.setAttribute('aria-label', 'Sound Effects On');
    } else {
      icon.className = 'fas fa-volume-mute';
      icon.setAttribute('aria-label', 'Sound Effects Muted');
    }
  },

  toggleSound() {
    const isEnabled = AudioEngine.toggle();
    this.updateSoundIcon();
    if (isEnabled) {
      AudioEngine.playClick();
    }
  },

  toggleContrast() {
    this.highContrast = !this.highContrast;
    if (this.highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }
    AudioEngine.playClick();
  },

  updateDailyChallengeUI(completed) {
    const badge = document.querySelector('.daily-challenge-box');
    const title = document.querySelector('.daily-info h4');
    const desc = document.querySelector('.daily-info p');
    if (completed) {
      badge.style.borderColor = 'var(--success)';
      title.innerHTML = 'Daily Mission Complete! <i class="fas fa-check-circle text-success"></i>';
      desc.textContent = 'Earned +50 XP and Steak Bonus!';
    } else {
      title.textContent = 'Daily Challenge';
      desc.textContent = 'Answer 5 questions correctly in a row to earn +50 XP bonus!';
    }
  },

  // ================= STATE & SEEDING =================
  handleWelcomeSubmit() {
    const nameInput = document.getElementById('student-name');
    const rollInput = document.getElementById('roll-number');
    const classSelect = document.getElementById('student-class');

    this.studentName = nameInput.value.trim();
    this.rollNumber = rollInput.value.trim();
    this.studentClass = classSelect.value;

    if (!this.studentName || !this.rollNumber) {
      alert("Please fill in both Name and Roll Number.");
      return;
    }

    AudioEngine.playClick();
    
    // Seed and randomize questions
    this.questions = [...questionBank];
    this.shuffleQuestionsAndOptions(this.questions);
    
    // Set up Palette UI grid
    this.setupPaletteGrid();
    
    // Switch to Instructions screen
    this.showScreen('screen-instructions');
  },

  shuffleQuestionsAndOptions(array) {
    // Fisher-Yates Shuffle for questions
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    
    // Shuffle options of each question, updating correct index
    array.forEach(q => {
      const optionsWithIndices = q.options.map((opt, idx) => ({ text: opt, originalIdx: idx }));
      for (let i = optionsWithIndices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [optionsWithIndices[i], optionsWithIndices[j]] = [optionsWithIndices[j], optionsWithIndices[i]];
      }
      q.options = optionsWithIndices.map(item => item.text);
      q.answer = optionsWithIndices.findIndex(item => item.originalIdx === q.answer);
    });
  },

  startQuiz() {
    AudioEngine.playClick();
    
    // Setup quiz timer
    this.timer = this.timeLimit;
    this.startTimer();
    
    // Load first question
    this.loadQuestion(0);
    
    // Swap screen
    this.showScreen('screen-quiz');
    
    // Save initial state to avoid loss
    this.saveProgressToLocalStorage();
  },

  showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(scr => scr.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    
    // Control background animations: only run particle background on screens that don't need heavy canvas computation
    if (screenId === 'screen-loading' || screenId === 'screen-welcome') {
      ParticleEngine.start();
    } else {
      ParticleEngine.stop();
    }

    // Scroll back to top on transitions
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  // ================= TIMER ENGINE =================
  startTimer() {
    if (this.timerInterval) clearInterval(this.timerInterval);
    
    this.timerInterval = setInterval(() => {
      this.timer--;
      this.updateTimerDisplay();
      
      // Increment question specific timer
      if (this.questionTimes[this.currentIdx] === undefined) this.questionTimes[this.currentIdx] = 0;
      this.questionTimes[this.currentIdx]++;

      // Auto save every 10 seconds
      if (this.timer % 10 === 0) {
        this.saveProgressToLocalStorage();
      }

      if (this.timer <= 0) {
        clearInterval(this.timerInterval);
        this.submitQuizFinal(true); // Force Auto-Submit
      }
    }, 1000);
  },

  updateTimerDisplay() {
    const minutes = Math.floor(this.timer / 60);
    const seconds = this.timer % 60;
    
    const minutesStr = String(minutes).padStart(2, '0');
    const secondsStr = String(seconds).padStart(2, '0');
    
    const timerValEl = document.getElementById('timer-value');
    const timerPill = document.getElementById('timer-pill');
    
    timerValEl.textContent = `${minutesStr}:${secondsStr}`;
    
    // Less than 5 minutes warning
    if (this.timer <= 300) {
      timerPill.classList.add('urgent');
      if (this.timer % 30 === 0) { // play beep every 30 seconds
        AudioEngine.playWarning();
      }
    } else {
      timerPill.classList.remove('urgent');
    }
  },

  // ================= QUESTION PALETTE GRID =================
  setupPaletteGrid() {
    const paletteGrid = document.getElementById('palette-grid');
    paletteGrid.innerHTML = '';
    
    for (let i = 0; i < this.totalQuestions; i++) {
      const btn = document.createElement('button');
      btn.className = 'palette-btn';
      btn.id = `palette-btn-${i}`;
      btn.textContent = i + 1;
      btn.setAttribute('aria-label', `Go to Question ${i + 1}`);
      btn.addEventListener('click', () => {
        AudioEngine.playClick();
        this.loadQuestion(i);
      });
      paletteGrid.appendChild(btn);
    }
  },

  updatePaletteStatus(idx) {
    const btn = document.getElementById(`palette-btn-${idx}`);
    if (!btn) return;
    
    btn.className = 'palette-btn'; // Reset
    
    if (idx === this.currentIdx) {
      btn.classList.add('active');
    } else if (this.isQuestionLocked[idx]) {
      btn.classList.add('answered');
    } else if (this.selectedAnswers[idx] !== undefined) {
      btn.classList.add('visited'); // Answered but not checked/locked
    }
    
    // Bookmarks and flags layer on top
    if (this.bookmarks[idx]) {
      btn.classList.add('bookmarked');
    }
    if (this.flags[idx]) {
      btn.classList.add('flagged');
    }
  },

  // ================= LOAD & RENDER QUESTION =================
  loadQuestion(idx) {
    // Update old question palette icon
    const prevIdx = this.currentIdx;
    this.currentIdx = idx;
    this.updatePaletteStatus(prevIdx);
    this.updatePaletteStatus(idx);

    const question = this.questions[idx];
    
    // Set text elements
    document.getElementById('q-current-num').textContent = idx + 1;
    document.getElementById('q-chapter').textContent = question.chapter;
    
    const diffTag = document.getElementById('q-difficulty');
    diffTag.textContent = question.difficulty;
    diffTag.className = `difficulty-tag ${question.difficulty.toLowerCase()}`;
    
    document.getElementById('q-text').textContent = question.question;

    // Render Option buttons
    const optionsContainer = document.getElementById('q-options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((optText, oIdx) => {
      const button = document.createElement('button');
      button.className = 'option-btn';
      button.setAttribute('aria-label', `Option ${String.fromCharCode(65 + oIdx)}: ${optText}`);
      
      const badge = document.createElement('span');
      badge.className = 'option-badge';
      badge.textContent = String.fromCharCode(65 + oIdx);
      
      const text = document.createElement('span');
      text.textContent = optText;
      
      button.appendChild(badge);
      button.appendChild(text);

      // Check if this question is already answered & locked
      if (this.isQuestionLocked[idx]) {
        // Show correct/incorrect highlights
        if (oIdx === question.answer) {
          button.classList.add('correct');
        } else if (oIdx === this.selectedAnswers[idx]) {
          button.classList.add('wrong');
        }
        button.disabled = true;
      } else {
        // Not locked yet, handle click to check/lock
        button.addEventListener('click', () => this.handleOptionSelection(idx, oIdx));
        
        // Show previous selections if they haven't locked yet
        if (this.selectedAnswers[idx] === oIdx) {
          button.classList.add('selected-glow');
        }
      }
      
      optionsContainer.appendChild(button);
    });

    // Update Action Button states
    document.getElementById('btn-prev').disabled = (idx === 0);
    
    const nextBtn = document.getElementById('btn-next');
    if (idx === this.totalQuestions - 1) {
      nextBtn.innerHTML = 'Submit Review <i class="fas fa-check-double"></i>';
      nextBtn.removeEventListener('click', this.nextBtnHandler);
      nextBtn.onclick = () => this.promptSubmit();
    } else {
      nextBtn.innerHTML = 'Next Question <i class="fas fa-arrow-right"></i>';
      nextBtn.onclick = null;
      // Re-enable simple navigation
      nextBtn.removeEventListener('click', this.nextBtnHandler);
      nextBtn.onclick = () => this.navigateQuestion(1);
    }

    // Toggle states for Bookmarks & Flags
    const bookmarkBtn = document.getElementById('btn-bookmark');
    if (this.bookmarks[idx]) {
      bookmarkBtn.classList.add('btn-cyber');
      bookmarkBtn.classList.remove('btn-secondary');
      bookmarkBtn.innerHTML = '<i class="fas fa-star"></i> Bookmarked';
    } else {
      bookmarkBtn.classList.remove('btn-cyber');
      bookmarkBtn.classList.add('btn-secondary');
      bookmarkBtn.innerHTML = '<i class="far fa-star"></i> Bookmark';
    }

    const flagBtn = document.getElementById('btn-flag');
    if (this.flags[idx]) {
      flagBtn.style.borderColor = 'var(--primary-pink)';
      flagBtn.style.color = 'var(--primary-pink)';
      flagBtn.innerHTML = '<i class="fas fa-flag"></i> Flagged';
    } else {
      flagBtn.style.borderColor = '';
      flagBtn.style.color = '';
      flagBtn.innerHTML = '<i class="far fa-flag"></i> Flag';
    }

    // Update Progress Bars
    this.updateProgressBars();
  },

  handleOptionSelection(qIdx, oIdx) {
    if (this.isQuestionLocked[qIdx]) return;
    
    const question = this.questions[qIdx];
    this.selectedAnswers[qIdx] = oIdx;
    this.isQuestionLocked[qIdx] = true;

    const optionsButtons = document.querySelectorAll('#q-options .option-btn');
    
    // Evaluate correctness
    const isCorrect = (oIdx === question.answer);
    if (isCorrect) {
      optionsButtons[oIdx].classList.add('correct');
      AudioEngine.playCorrect();
      
      // Update Gamification stats
      const points = question.xp;
      this.addXP(points);
      this.coins += 10;
      this.streak += 1;
      
      // Check streak rewards
      if (this.streak > 0 && this.streak % 5 === 0) {
        this.triggerStreakBonus();
      }
      
      // Check Daily challenge completion (5 correct in a row)
      if (this.streak >= 5 && !this.dailyChallengeComplete) {
        this.completeDailyChallenge();
      }

      this.triggerFlyoutXP(points);
    } else {
      optionsButtons[oIdx].classList.add('wrong');
      optionsButtons[question.answer].classList.add('correct');
      AudioEngine.playWrong();
      
      // Reset streak
      this.streak = 0;
    }

    // Disable all options buttons to lock answer
    optionsButtons.forEach(btn => btn.disabled = true);
    
    // Update Palette status
    this.updatePaletteStatus(qIdx);
    this.updateProgressBars();

    // Auto save progress state
    this.saveProgressToLocalStorage();
  },

  triggerFlyoutXP(xpAmount) {
    const qCard = document.getElementById('q-text');
    const flyout = document.createElement('div');
    flyout.className = 'xp-flyout';
    flyout.style.position = 'absolute';
    flyout.style.left = '50%';
    flyout.style.top = '10%';
    flyout.style.transform = 'translate(-50%, 0)';
    flyout.style.color = 'var(--warning)';
    flyout.style.fontWeight = 'bold';
    flyout.style.fontSize = '1.8rem';
    flyout.style.textShadow = '0 0 10px rgba(245, 158, 11, 0.6)';
    flyout.textContent = `+${xpAmount} XP!`;
    flyout.style.pointerEvents = 'none';
    flyout.style.animation = 'flyup 1.2s forwards';

    // Style animation dynamically
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes flyup {
        0% { opacity: 1; transform: translate(-50%, 0) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -40px) scale(1.3); }
      }
    `;
    document.head.appendChild(style);
    
    document.querySelector('.question-card').appendChild(flyout);
    setTimeout(() => {
      flyout.remove();
      style.remove();
    }, 1200);
  },

  triggerStreakBonus() {
    this.addXP(25); // +25 bonus XP
    this.coins += 20; // +20 bonus coins
    
    // Show temporary streak toast notification
    const toast = document.createElement('div');
    toast.className = 'glass-panel';
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.right = '20px';
    toast.style.padding = '15px 25px';
    toast.style.border = '2px solid var(--warning)';
    toast.style.zIndex = '999';
    toast.style.animation = 'slideUp 0.3s ease-out forwards';
    toast.innerHTML = `<h4 style="color:var(--warning);margin-bottom:5px;"><i class="fas fa-fire"></i> STREAK MULTIPLIER!</h4>
                       <p style="font-size:0.85rem;">${this.streak} Correct in a row! Bonus +25 XP +20 Coins!</p>`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.animation = 'slideUp 0.3s ease-in reverse forwards';
      setTimeout(() => toast.remove(), 350);
    }, 3000);
  },

  completeDailyChallenge() {
    this.dailyChallengeComplete = true;
    this.addXP(50);
    this.coins += 50;
    
    // Set daily challenge indicator in storage
    localStorage.setItem('quiz_last_daily_challenge', new Date().toDateString());
    this.updateDailyChallengeUI(true);

    // Play celebrate effect
    ConfettiEngine.start();
    AudioEngine.playLevelUp();
    
    // Show Popup dialog celebrating Daily Challenge completion
    this.triggerCelebration("Daily Challenge Complete!", "🏆", "Answer 5 Correctly In A Row", "You've unlocked the Daily Mission bonus! Earned +50 XP and +50 Cyber-Coins.");
  },

  addXP(amount) {
    this.xp += amount;
    
    // Calculate new level: e.g. level = floor(sqrt(xp / 100)) + 1 or simple brackets
    // Level 1: 0 - 150
    // Level 2: 151 - 400
    // Level 3: 401 - 800
    // Level 4: 801 - 1300
    // Level 5: 1301+
    let newLevel = 1;
    if (this.xp > 1300) newLevel = 5;
    else if (this.xp > 800) newLevel = 4;
    else if (this.xp > 400) newLevel = 3;
    else if (this.xp > 150) newLevel = 2;

    if (newLevel > this.level) {
      this.level = newLevel;
      // Level Up celebration!
      setTimeout(() => {
        AudioEngine.playLevelUp();
        this.triggerCelebration("LEVEL UP!", "⚡", `LEVEL ${this.level}`, `You have leveled up to Level ${this.level}! Keep cracking the neural matrices.`);
      }, 500);
    }
  },

  triggerCelebration(title, icon, subtitle, desc) {
    document.getElementById('celeb-title').textContent = title;
    document.getElementById('celeb-icon').textContent = icon;
    document.getElementById('celeb-subtitle').textContent = subtitle;
    document.getElementById('celeb-desc').textContent = desc;
    document.getElementById('celeb-overlay').classList.add('active');
  },

  navigateQuestion(direction) {
    const targetIdx = this.currentIdx + direction;
    if (targetIdx >= 0 && targetIdx < this.totalQuestions) {
      AudioEngine.playClick();
      this.loadQuestion(targetIdx);
    }
  },

  toggleBookmark() {
    AudioEngine.playClick();
    this.bookmarks[this.currentIdx] = !this.bookmarks[this.currentIdx];
    this.loadQuestion(this.currentIdx);
  },

  toggleFlag() {
    AudioEngine.playClick();
    this.flags[this.currentIdx] = !this.flags[this.currentIdx];
    this.loadQuestion(this.currentIdx);
  },

  updateProgressBars() {
    // Total completion percentage (all answered / total questions)
    const answeredCount = Object.keys(this.isQuestionLocked).length;
    const progressPercent = Math.round((answeredCount / this.totalQuestions) * 100);
    
    document.getElementById('progress-percent-val').textContent = `${progressPercent}%`;
    document.getElementById('progress-bar-fill').style.width = `${progressPercent}%`;
    
    // Remaining counts
    const remaining = this.totalQuestions - answeredCount;
    document.getElementById('stat-remaining').textContent = remaining;
    
    // Current Score display
    let currentScore = 0;
    this.questions.forEach((q, idx) => {
      if (this.selectedAnswers[idx] === q.answer) currentScore++;
    });
    document.getElementById('stat-score').textContent = currentScore;
    
    // XP display
    document.getElementById('stat-xp').textContent = this.xp;
    document.getElementById('progress-xp-val').textContent = `${this.xp} XP`;
    
    // Level progress bar filling
    // Bracket values: Level 1 (0-150), Level 2 (150-400), Level 3 (400-800), Level 4 (800-1300), Level 5 (1300+)
    let lvlMin = 0;
    let lvlMax = 150;
    if (this.level === 2) { lvlMin = 150; lvlMax = 400; }
    else if (this.level === 3) { lvlMin = 400; lvlMax = 800; }
    else if (this.level === 4) { lvlMin = 800; lvlMax = 1300; }
    else if (this.level === 5) { lvlMin = 1300; lvlMax = 2000; } // Soft cap limit for bar display

    const lvlRange = lvlMax - lvlMin;
    const lvlEarned = this.xp - lvlMin;
    const lvlPercent = Math.min(100, Math.max(0, Math.round((lvlEarned / lvlRange) * 100)));
    document.getElementById('xp-bar-fill').style.width = `${lvlPercent}%`;
  },

  // ================= KEYBOARD NAVIGATION =================
  handleKeyboard(e) {
    // If not in the quiz screen, ignore keys
    if (!document.getElementById('screen-quiz').classList.contains('active')) return;
    
    // Ignore if dialogs are open
    if (document.getElementById('confirm-modal').classList.contains('active')) return;
    if (document.getElementById('celeb-overlay').classList.contains('active')) return;

    switch (e.key) {
      case "1": case "2": case "3": case "4":
        const optionIdx = parseInt(e.key) - 1;
        const options = document.querySelectorAll('#q-options .option-btn');
        if (options[optionIdx] && !options[optionIdx].disabled) {
          options[optionIdx].click();
        }
        break;
      case "ArrowRight":
        document.getElementById('btn-next').click();
        break;
      case "ArrowLeft":
        document.getElementById('btn-prev').click();
        break;
      case "b": case "B":
        this.toggleBookmark();
        break;
      case "f": case "F":
        this.toggleFlag();
        break;
      default:
        break;
    }
  },

  // ================= LOCAL STORAGE SESSION SAVING =================
  saveProgressToLocalStorage() {
    const sessionState = {
      studentName: this.studentName,
      rollNumber: this.rollNumber,
      studentClass: this.studentClass,
      currentIdx: this.currentIdx,
      selectedAnswers: this.selectedAnswers,
      isQuestionLocked: this.isQuestionLocked,
      bookmarks: this.bookmarks,
      flags: this.flags,
      timer: this.timer,
      xp: this.xp,
      level: this.level,
      coins: this.coins,
      streak: this.streak,
      dailyChallengeComplete: this.dailyChallengeComplete,
      questionTimes: this.questionTimes,
      questions: this.questions // Store exact randomized question set order!
    };
    localStorage.setItem('class7_ai_quiz_session', JSON.stringify(sessionState));
  },

  tryRestoreProgress() {
    const rawSession = localStorage.getItem('class7_ai_quiz_session');
    if (!rawSession) return;

    try {
      const state = JSON.parse(rawSession);
      if (!state.studentName || !state.rollNumber) return;

      // Restore states
      this.studentName = state.studentName;
      this.rollNumber = state.rollNumber;
      this.studentClass = state.studentClass || "7";
      this.currentIdx = state.currentIdx || 0;
      this.selectedAnswers = state.selectedAnswers || {};
      this.isQuestionLocked = state.isQuestionLocked || {};
      this.bookmarks = state.bookmarks || {};
      this.flags = state.flags || {};
      this.timer = state.timer || this.timeLimit;
      this.xp = state.xp || 0;
      this.level = state.level || 1;
      this.coins = state.coins || 0;
      this.streak = state.streak || 0;
      this.dailyChallengeComplete = state.dailyChallengeComplete || false;
      this.questionTimes = state.questionTimes || {};
      this.questions = state.questions || [];

      // Pre-fill Welcome inputs
      document.getElementById('student-name').value = this.studentName;
      document.getElementById('roll-number').value = this.rollNumber;
      document.getElementById('student-class').value = this.studentClass;

      // Reset Palette and display
      this.setupPaletteGrid();
      
      // Update palettes states
      for (let i = 0; i < this.totalQuestions; i++) {
        this.updatePaletteStatus(i);
      }

      // Resume Quiz directly
      this.startTimer();
      this.loadQuestion(this.currentIdx);
      this.showScreen('screen-quiz');

    } catch (e) {
      console.error("Failed to restore session. Resetting...", e);
      localStorage.removeItem('class7_ai_quiz_session');
    }
  },

  clearSession() {
    localStorage.removeItem('class7_ai_quiz_session');
  },

  // ================= SUBMISSION CONFIRMATION =================
  promptSubmit() {
    AudioEngine.playClick();
    
    // Count stats
    const totalAnswered = Object.keys(this.isQuestionLocked).length;
    const totalBookmarks = Object.values(this.bookmarks).filter(Boolean).length;
    const totalFlags = Object.values(this.flags).filter(Boolean).length;
    const unanswered = this.totalQuestions - totalAnswered;

    document.getElementById('modal-answered').textContent = totalAnswered;
    document.getElementById('modal-unanswered').textContent = unanswered;
    document.getElementById('modal-bookmarked').textContent = totalBookmarks;
    document.getElementById('modal-flagged').textContent = totalFlags;

    document.getElementById('confirm-modal').classList.add('active');
  },

  closeModal() {
    AudioEngine.playClick();
    document.getElementById('confirm-modal').classList.remove('active');
  },

  // ================= SUBMIT & CALCULATE RESULT =================
  submitQuizFinal(forcedByTimer = false) {
    if (this.timerInterval) clearInterval(this.timerInterval);
    document.getElementById('confirm-modal').classList.remove('active');

    // Audio and celebration
    AudioEngine.playComplete();
    ConfettiEngine.start();

    // Calculations
    const answeredCount = Object.keys(this.isQuestionLocked).length;
    const timeTakenSeconds = this.timeLimit - this.timer;
    const minTaken = Math.floor(timeTakenSeconds / 60);
    const secTaken = timeTakenSeconds % 60;
    const timeString = `${minTaken}m ${secTaken}s`;

    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    // Track chapter correctness
    // Ch 1: Google Sites (idx 0 to 19 in randomized, wait - let's check exact question original ID!)
    // Let's check the original chapter name
    const chapterStats = {
      ch1: { name: "Design with Google Sites", correct: 0, total: 0 },
      ch2: { name: "AI Domain: NLP", correct: 0, total: 0 },
      ch3: { name: "Statistical Data & Ethics", correct: 0, total: 0 }
    };

    const topicStats = {};

    this.questions.forEach((q, idx) => {
      const isAns = (this.selectedAnswers[idx] !== undefined);
      const isCorr = (isAns && this.selectedAnswers[idx] === q.answer);

      // Chapter categorization
      let chKey = "ch1";
      if (q.chapter.includes("NLP") || q.chapter.includes("Natural Language Processing")) chKey = "ch2";
      else if (q.chapter.includes("Statistical") || q.chapter.includes("Data")) chKey = "ch3";

      chapterStats[chKey].total++;
      if (isCorr) {
        chapterStats[chKey].correct++;
      }

      // Topic categorization
      if (!topicStats[q.topic]) {
        topicStats[q.topic] = { correct: 0, total: 0 };
      }
      topicStats[q.topic].total++;
      if (isCorr) {
        topicStats[q.topic].correct++;
      }

      if (isAns) {
        if (isCorr) correct++;
        else wrong++;
      } else {
        skipped++;
      }
    });

    const percentage = Math.round((correct / this.totalQuestions) * 100);
    const accuracy = answeredCount > 0 ? Math.round((correct / answeredCount) * 100) : 0;

    // Grades
    let grade = "F";
    if (percentage >= 90) grade = "A+";
    else if (percentage >= 80) grade = "A";
    else if (percentage >= 70) grade = "B";
    else if (percentage >= 60) grade = "C";
    else if (percentage >= 50) grade = "D";

    // Award Badges
    const badgesUnlocked = this.evaluateBadges(correct, chapterStats, timeTakenSeconds);

    // Build & Save Leaderboard
    this.saveLeaderboardScore(percentage, accuracy, timeTakenSeconds);

    // Populate Results Screen
    document.getElementById('r-total-score').textContent = `${correct}/${this.totalQuestions}`;
    document.getElementById('r-percentage').textContent = `${percentage}%`;
    document.getElementById('r-correct').textContent = correct;
    document.getElementById('r-wrong').textContent = wrong;
    document.getElementById('r-skipped').textContent = skipped;
    document.getElementById('r-time-taken').textContent = timeString;
    document.getElementById('r-accuracy').textContent = `${accuracy}%`;
    document.getElementById('r-grade').textContent = grade;
    document.getElementById('r-xp-earned').textContent = `+${this.xp} XP`;
    
    // Congrats header text
    const congratsEl = document.getElementById('r-congrats-text');
    if (percentage >= 50) {
      congratsEl.textContent = forcedByTimer ? "Timer Ended! Excellent Effort!" : "Congratulations! Mission Completed!";
      congratsEl.className = "result-congrats success";
    } else {
      congratsEl.textContent = "Keep Training! AI Core Reboot Needed.";
      congratsEl.className = "result-congrats fail";
    }

    // Unlocked Badge Display on Result Page
    const badgeContainer = document.getElementById('r-badge-earned');
    badgeContainer.innerHTML = '';
    if (badgesUnlocked.length > 0) {
      const topBadge = badgesUnlocked[0]; // Primary badge
      badgeContainer.innerHTML = `
        <div class="earned-badge-icon" aria-label="Unlocked Badge: ${topBadge.name}">${topBadge.icon}</div>
        <div class="earned-badge-name">${topBadge.name}</div>
        <p style="font-size:0.8rem;color:var(--text-muted);">Highest Achievement Earned</p>
      `;
    } else {
      badgeContainer.innerHTML = `
        <div class="earned-badge-icon">🤖</div>
        <div class="earned-badge-name">AI Rookie</div>
      `;
    }

    // Performance analysis charts (bars)
    this.renderPerformanceBars(chapterStats);
    this.renderStrongAndWeakTopics(topicStats);

    // Populate Leaderboard list
    this.renderLeaderboard();

    // Clear saved progress to avoid starting mid-way next time
    this.clearSession();

    // Show result page
    this.showScreen('screen-result');
  },

  evaluateBadges(correctCount, chapterStats, timeTakenSeconds) {
    const list = [];
    const ch1Pct = (chapterStats.ch1.correct / chapterStats.ch1.total) * 100;
    const ch2Pct = (chapterStats.ch2.correct / chapterStats.ch2.total) * 100;
    const ch3Pct = (chapterStats.ch3.correct / chapterStats.ch3.total) * 100;

    // Badges rules
    if (ch1Pct >= 75) list.push({ name: "Website Wizard", icon: "🌐", desc: "Correctly answered 75%+ in Chapter 1" });
    if (ch2Pct >= 75) list.push({ name: "NLP Detective", icon: "💬", desc: "Correctly answered 75%+ in Chapter 2" });
    if (ch3Pct >= 75) list.push({ name: "AI Explorer", icon: "🧭", desc: "Correctly answered 75%+ in Chapter 3" });
    
    if (ch3Pct >= 90) {
      list.push({ name: "Data Guardian", icon: "🛡️", desc: "Data ethics specialist (90%+ accuracy)" });
    }

    if (ch1Pct >= 75 && ch2Pct >= 75 && ch3Pct >= 75) {
      list.push({ name: "AI Master", icon: "🧠", desc: "Mastered all AI topics" });
    }

    const overallPct = (correctCount / this.totalQuestions) * 100;
    if (overallPct >= 90) {
      list.push({ name: "Robot Genius", icon: "🤖", desc: "Finished with 90%+ overall score" });
    }

    if (correctCount === this.totalQuestions) {
      list.push({ name: "Perfect Score", icon: "👑", desc: "100% Correct answers" });
    }

    if (timeTakenSeconds < 900) { // 15 mins
      list.push({ name: "Fast Solver", icon: "⚡", desc: "Completed the matrix in under 15 minutes" });
    }

    this.earnedBadges = list;
    return list;
  },

  renderPerformanceBars(chapterStats) {
    const barsContainer = document.getElementById('chapter-analysis-bars');
    barsContainer.innerHTML = '';

    Object.keys(chapterStats).forEach(key => {
      const ch = chapterStats[key];
      const pct = Math.round((ch.correct / ch.total) * 100);
      
      const row = document.createElement('div');
      row.className = 'chapter-stat-row';
      row.innerHTML = `
        <div class="chapter-stat-meta">
          <span>${ch.name}</span>
          <span>${ch.correct}/${ch.total} (${pct}%)</span>
        </div>
        <div class="bar-bg">
          <div class="bar-fill" style="width: ${pct}%; background: linear-gradient(90deg, var(--primary-purple), var(--primary-cyan));"></div>
        </div>
      `;
      barsContainer.appendChild(row);
    });
  },

  renderStrongAndWeakTopics(topicStats) {
    const strongList = document.getElementById('strong-topics');
    const weakList = document.getElementById('weak-topics');
    const recText = document.getElementById('ai-rec-text');
    
    strongList.innerHTML = '';
    weakList.innerHTML = '';

    const strongArr = [];
    const weakArr = [];

    Object.keys(topicStats).forEach(topic => {
      const stats = topicStats[topic];
      const pct = (stats.correct / stats.total) * 100;

      if (pct >= 80) {
        strongArr.push(topic);
      } else if (pct < 60) {
        weakArr.push(topic);
      }
    });

    if (strongArr.length > 0) {
      strongArr.forEach(t => {
        const tag = document.createElement('span');
        tag.className = 'topic-tag strong';
        tag.textContent = t;
        strongList.appendChild(tag);
      });
    } else {
      strongList.innerHTML = '<span style="font-size:0.85rem;color:var(--text-muted);">None detected yet. Keep practicing!</span>';
    }

    if (weakArr.length > 0) {
      weakArr.forEach(t => {
        const tag = document.createElement('span');
        tag.className = 'topic-tag weak';
        tag.textContent = t;
        weakList.appendChild(tag);
      });
    } else {
      weakList.innerHTML = '<span style="font-size:0.85rem;color:var(--success);">Zero weak spots! Fantastic performance!</span>';
    }

    // Dynamic suggestions based on weak areas
    if (weakArr.length > 0) {
      recText.innerHTML = `Our neural diagnostic suggests reviewing the following topics: <strong>${weakArr.slice(0, 3).join(', ')}</strong>. Re-reading chapters on Google Sites components and NLP tokenization stems can increase accuracy by up to 25%.`;
    } else {
      recText.innerHTML = `Incredible matrix synchronization! You demonstrate a flawless understanding of Google Sites publishing flow, NLP parser models, and statistical data ethics. Recommended next step: Proceed to Class 8 AI syllabus!`;
    }
  },

  // ================= LEADERBOARD LOGIC =================
  saveLeaderboardScore(score, accuracy, timeTakenSeconds) {
    const item = {
      name: this.studentName,
      roll: this.rollNumber,
      score: score,
      accuracy: accuracy,
      time: timeTakenSeconds,
      date: new Date().toLocaleDateString()
    };

    let leaderboard = [];
    const stored = localStorage.getItem('class7_ai_quiz_leaderboard');
    if (stored) {
      try {
        leaderboard = JSON.parse(stored);
      } catch (e) {
        leaderboard = [];
      }
    }

    leaderboard.push(item);

    // Sort by Score desc, Accuracy desc, Time asc
    leaderboard.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.accuracy !== a.accuracy) return b.accuracy - a.accuracy;
      return a.time - b.time;
    });

    // Slice top 10
    leaderboard = leaderboard.slice(0, 10);
    localStorage.setItem('class7_ai_quiz_leaderboard', JSON.stringify(leaderboard));
  },

  renderLeaderboard() {
    const listBody = document.getElementById('leaderboard-rows');
    listBody.innerHTML = '';

    let leaderboard = [];
    const stored = localStorage.getItem('class7_ai_quiz_leaderboard');
    if (stored) {
      try {
        leaderboard = JSON.parse(stored);
      } catch (e) {
        leaderboard = [];
      }
    }

    if (leaderboard.length === 0) {
      listBody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">No records in database. Complete the quiz to rank!</td></tr>`;
      return;
    }

    leaderboard.forEach((item, idx) => {
      const min = Math.floor(item.time / 60);
      const sec = item.time % 60;
      const timeStr = `${min}m ${sec}s`;
      
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <div class="rank-badge rank-${idx + 1}">${idx + 1}</div>
        </td>
        <td style="font-weight:600;">${item.name}</td>
        <td>${item.score}%</td>
        <td>${item.accuracy}%</td>
        <td>${timeStr}</td>
      `;
      listBody.appendChild(tr);
    });
  },

  // ================= CERTIFICATE GENERATOR =================
  showCertificateScreen() {
    AudioEngine.playClick();

    // Populate certificate details
    document.getElementById('c-student-name').textContent = this.studentName;
    document.getElementById('c-roll').textContent = this.rollNumber;
    
    // Total correct calculations
    let correct = 0;
    this.questions.forEach((q, idx) => {
      if (this.selectedAnswers[idx] === q.answer) correct++;
    });

    const pct = Math.round((correct / this.totalQuestions) * 100);
    document.getElementById('c-correct').textContent = correct;
    document.getElementById('c-pct').textContent = pct;

    // Grade calculation
    let grade = "F";
    if (pct >= 90) grade = "A+";
    else if (pct >= 80) grade = "A";
    else if (pct >= 70) grade = "B";
    else if (pct >= 60) grade = "C";
    else if (pct >= 50) grade = "D";
    document.getElementById('c-grade').textContent = grade;

    // Date
    const today = new Date();
    document.getElementById('c-date').textContent = today.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // Badge Stamp selection
    const stampInner = document.getElementById('c-stamp-badge');
    if (this.earnedBadges.length > 0) {
      stampInner.textContent = this.earnedBadges[0].icon;
    } else {
      stampInner.textContent = "🤖";
    }

    // Unique ID
    const randomHex = Math.floor(Math.random() * 16777215).toString(16).toUpperCase().padStart(6, '0');
    const certId = `CERT-AI-7-${randomHex}`;
    document.getElementById('c-id').textContent = certId;

    // Swap screen
    this.showScreen('screen-certificate');
  },

  // ================= RESET ENGINE =================
  resetQuiz() {
    AudioEngine.playClick();
    this.clearSession();
    
    // Reset variables
    this.currentIdx = 0;
    this.selectedAnswers = {};
    this.isQuestionLocked = {};
    this.bookmarks = {};
    this.flags = {};
    this.questionTimes = {};
    this.timer = this.timeLimit;
    this.streak = 0;
    this.xp = 0;
    this.level = 1;
    this.coins = 0;
    
    // Reload form
    document.getElementById('student-name').value = '';
    document.getElementById('roll-number').value = '';
    
    // Restart daily challenge display if needed
    const lastDaily = localStorage.getItem('quiz_last_daily_challenge');
    const todayStr = new Date().toDateString();
    this.dailyChallengeComplete = (lastDaily === todayStr);
    this.updateDailyChallengeUI(this.dailyChallengeComplete);

    // Render screen
    this.showScreen('screen-welcome');
  }
};

// Start application on page load
window.addEventListener('load', () => {
  // Simulate load delay for cyberpunk load screen
  let progress = 0;
  const fill = document.getElementById('load-progress-fill');
  const percentText = document.getElementById('load-percent');
  
  // Try to pre-initialize Audio Context on first user click anywhere
  const initAudioOnInteraction = () => {
    AudioEngine.init();
    document.removeEventListener('click', initAudioOnInteraction);
  };
  document.addEventListener('click', initAudioOnInteraction);

  const loadInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 8) + 3;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loadInterval);
      
      fill.style.width = '100%';
      percentText.textContent = '100% MATRIX ONLINE';
      
      // Slide load screen away
      setTimeout(() => {
        QuizApp.init();
        QuizApp.showScreen('screen-welcome');
      }, 500);
    } else {
      fill.style.width = `${progress}%`;
      percentText.textContent = `${progress}% LOADING MODULES`;
    }
  }, 40);
});
