/**
 * THE DAILY DEVELOPER - NEWSPAPER CORE APPLICATION SCRIPT
 * Manages typography audio engine, theme selector, date & weather feeds,
 * telegram dispatch system, reading progress, and print edition triggers.
 */

// --------------------------------------------------
// 1. Web Audio Sound Engine (Zero external dependencies)
// --------------------------------------------------
class NewspaperSoundEngine {
  constructor() {
    this.audioCtx = null;
    this.enabled = true;
    this.profile = 'pop'; // 'pop', 'typewriter', 'mechanical', 'chime', 'retro'
    this.init();
  }

  init() {
    const savedEnabled = localStorage.getItem('newspaper_sound_enabled');
    if (savedEnabled !== null) {
      this.enabled = savedEnabled === 'true';
    } else {
      this.enabled = true;
    }
    const savedProfile = localStorage.getItem('newspaper_sound_profile');
    if (savedProfile) {
      this.profile = savedProfile;
    }
    this.updateUI();
  }

  setProfile(profile) {
    this.profile = profile;
    localStorage.setItem('newspaper_sound_profile', profile);
    this.updateUI();
    if (this.enabled) {
      this.playKey();
    }
    const labels = {
      pop: '🫧 Soft Pop & Bubble',
      typewriter: '🖨️ Vintage Press Typewriter',
      mechanical: '⌨️ Tactile Mechanical Keyboard',
      chime: '🔔 Gentle Harmonic Chime',
      retro: '🕹️ 8-Bit Arcade Blip'
    };
    window.showToast && window.showToast(`Sound Mode: ${labels[profile] || profile}`);
  }

  getAudioContext() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioCtx = new AudioContext();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem('newspaper_sound_enabled', this.enabled);
    this.updateUI();
    if (this.enabled) {
      this.playBell();
      window.showToast && window.showToast('🔊 Press Sound Effects: Enabled');
    } else {
      window.showToast && window.showToast('🔇 Press Sound Effects: Muted');
    }
  }

  updateUI() {
    const btn = document.getElementById('btnToggleSound');
    if (btn) {
      if (this.enabled) {
        btn.classList.add('active');
        btn.innerHTML = '<i class="bi bi-volume-up-fill"></i> Sound: ON';
      } else {
        btn.classList.remove('active');
        btn.innerHTML = '<i class="bi bi-volume-mute-fill"></i> Sound: OFF';
      }
    }
    const select = document.getElementById('soundProfileSelect');
    if (select && select.value !== this.profile) {
      select.value = this.profile;
    }
  }

  // 1. Regular Click / Key Press
  playKey() {
    if (!this.enabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const t = ctx.currentTime;

      if (this.profile === 'pop') {
        // Soft round modern UI bubble / pop
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const baseFreq = 540 + Math.random() * 60;
        osc.frequency.setValueAtTime(baseFreq, t);
        osc.frequency.exponentialRampToValueAtTime(190, t + 0.032);

        gain.gain.setValueAtTime(0.2, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.035);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.04);
      }
      else if (this.profile === 'typewriter') {
        // High quality multi-layer vintage typewriter strike
        const bufferSize = Math.floor(ctx.sampleRate * 0.015);
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const nFilter = ctx.createBiquadFilter();
        nFilter.type = 'bandpass';
        nFilter.frequency.setValueAtTime(3200, t);
        const nGain = ctx.createGain();
        nGain.gain.setValueAtTime(0.18, t);
        noise.connect(nFilter);
        nFilter.connect(nGain);
        nGain.connect(ctx.destination);
        noise.start(t);

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(240 + Math.random() * 60, t);
        osc.frequency.exponentialRampToValueAtTime(60, t + 0.03);
        gain.gain.setValueAtTime(0.15, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.035);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.04);
      }
      else if (this.profile === 'mechanical') {
        // Tactile Mechanical Keyboard Click
        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(1800, t);
        osc1.frequency.exponentialRampToValueAtTime(300, t + 0.012);
        gain1.gain.setValueAtTime(0.22, t);
        gain1.gain.exponentialRampToValueAtTime(0.001, t + 0.015);
        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc1.start(t);
        osc1.stop(t + 0.02);

        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(160, t + 0.006);
        osc2.frequency.exponentialRampToValueAtTime(50, t + 0.03);
        gain2.gain.setValueAtTime(0.18, t + 0.006);
        gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(t + 0.006);
        osc2.stop(t + 0.035);
      }
      else if (this.profile === 'chime') {
        // Wooden marimba / acoustic chime note
        const notes = [523.25, 587.33, 659.25, 783.99, 880.00]; // C5, D5, E5, G5, A5
        const freq = notes[Math.floor(Math.random() * notes.length)];
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.15, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.13);
      }
      else if (this.profile === 'retro') {
        // 8-Bit Arcade blip
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(440, t);
        osc.frequency.setValueAtTime(880, t + 0.02);
        gain.gain.setValueAtTime(0.1, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.05);
      }
    } catch (e) {
      console.warn('Audio synthesis error:', e);
    }
  }

  // 2. Carriage Return Bell / Action Confirmation
  playBell() {
    if (!this.enabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const t = ctx.currentTime;

      if (this.profile === 'pop' || this.profile === 'mechanical') {
        [659.25, 880.00].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t + i * 0.04);
          gain.gain.setValueAtTime(0.2, t + i * 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.04 + 0.3);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t + i * 0.04);
          osc.stop(t + i * 0.04 + 0.35);
        });
      }
      else if (this.profile === 'typewriter') {
        [2093.00, 2637.02].forEach((freq) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.18, t);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.55);
        });
      }
      else if (this.profile === 'chime') {
        [1046.50, 1318.51, 1567.98].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t + idx * 0.05);
          gain.gain.setValueAtTime(0.15, t + idx * 0.05);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + idx * 0.05 + 0.6);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t + idx * 0.05);
          osc.stop(t + idx * 0.05 + 0.65);
        });
      }
      else if (this.profile === 'retro') {
        [440, 554.37, 659.25, 880].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(freq, t + idx * 0.06);
          gain.gain.setValueAtTime(0.12, t + idx * 0.06);
          gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.06 + 0.08);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t + idx * 0.06);
          osc.stop(t + idx * 0.06 + 0.09);
        });
      }
    } catch (e) {
      console.warn('Audio synthesis error:', e);
    }
  }

  // 3. Success Fanfare (Project Submissions & Telegrams)
  playSuccess() {
    if (!this.enabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const t = ctx.currentTime;
      const chord = [523.25, 659.25, 783.99, 1046.50]; // C Major
      chord.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = this.profile === 'retro' ? 'square' : 'sine';
        osc.frequency.setValueAtTime(freq, t + idx * 0.08);
        gain.gain.setValueAtTime(0.2, t + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + idx * 0.08 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t + idx * 0.08);
        osc.stop(t + idx * 0.08 + 0.5);
      });
    } catch (e) {
      console.warn('Audio synthesis error:', e);
    }
  }

  // 4. Subtle Paper Rustle
  playRustle() {
    if (!this.enabled) return;
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const t = ctx.currentTime;
      const bufferSize = Math.floor(ctx.sampleRate * 0.08);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.4));
      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, t);
      filter.Q.setValueAtTime(1.8, t);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      whiteNoise.start(t);
      whiteNoise.stop(t + 0.085);
    } catch (e) {
      console.warn('Audio synthesis error:', e);
    }
  }

  playPaper() {
    this.playRustle();
  }
}

// --------------------------------------------------
// 2. Global Helper: Toast Notifications
// --------------------------------------------------
window.showToast = function (message, duration = 3500) {
  let toast = document.getElementById('newspaperToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'newspaperToast';
    toast.className = 'newspaper-toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="bi bi-newspaper me-2"></i> ${message}`;
  toast.classList.add('show');

  if (window._toastTimeout) clearTimeout(window._toastTimeout);
  window._toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
};

// --------------------------------------------------
// 3. Application Initialization & Interactivity
// --------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Sound Engine
  window.appSound = new NewspaperSoundEngine();

  // Attach sound click listeners to buttons & inputs
  document.addEventListener('click', (e) => {
    if (e.target.closest('button, a, .nav-link, .btn-press-control, .btn-card-action')) {
      window.appSound.playKey();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea')) {
      if (e.key === 'Enter') {
        window.appSound.playBell();
      } else {
        window.appSound.playKey();
      }
    }
  });

  // Sound toggle button
  const soundBtn = document.getElementById('btnToggleSound');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => window.appSound.toggle());
  }

  // Sound profile select dropdown
  const profileSelect = document.getElementById('soundProfileSelect');
  if (profileSelect) {
    profileSelect.addEventListener('change', (e) => {
      window.appSound.setProfile(e.target.value);
    });
  }

  // Mobile Navigation Auto-Collapse
  const navLinks = document.querySelectorAll('.newspaper-nav-bar .nav-link');
  const navCollapse = document.getElementById('navEditorialMenu');
  if (navCollapse && window.bootstrap) {
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 992) {
          const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
          if (bsCollapse) {
            bsCollapse.hide();
          }
        }
      });
    });
  }

  // --------------------------------------------------
  // 4. Edition Date, Volume, and Live Weather Feed
  // --------------------------------------------------
  const today = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const dateFormatted = today.toLocaleDateString('en-US', options);

  const dateEl = document.getElementById('mastheadCurrentDate');
  if (dateEl) dateEl.textContent = dateFormatted;

  const editionDateEl = document.getElementById('editionBannerDate');
  if (editionDateEl) editionDateEl.textContent = `${today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).toUpperCase()}`;

  // Issue Number Calculation (e.g. Vol. LXXIV, No. 240)
  const startOfYear = new Date(today.getFullYear(), 0, 1);
  const dayOfYear = Math.floor((today - startOfYear) / (1000 * 60 * 60 * 24)) + 1;
  const issueNumberEl = document.getElementById('mastheadIssueNumber');
  if (issueNumberEl) {
    issueNumberEl.textContent = `VOL. ${today.getFullYear() - 1950} • NO. ${dayOfYear}`;
  }

  // Simulated Weather Widget
  const weatherEl = document.getElementById('mastheadWeather');
  if (weatherEl) {
    const forecasts = [
      '⛅ 72°F • Mild with a high probability of clean commits',
      '☀️ 76°F • Clear skies over production servers',
      '🌤️ 68°F • Optimal humidity for uninterrupted coding',
      '⚡ 74°F • Rapid compilation storm approaching'
    ];
    const picked = forecasts[dayOfYear % forecasts.length];
    weatherEl.innerHTML = `<i class="bi bi-cloud-sun me-1"></i> ${picked}`;
  }

  // --------------------------------------------------
  // 5. Theme Switcher (Morning Broadsheet / Sepia / Dark)
  // --------------------------------------------------
  const themeButtons = document.querySelectorAll('[data-set-theme]');
  const currentTheme = localStorage.getItem('newspaper_theme') || 'dark';

  function applyTheme(themeName) {
    if (themeName === 'light') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', themeName);
    }
    localStorage.setItem('newspaper_theme', themeName);

    themeButtons.forEach(btn => {
      if (btn.getAttribute('data-set-theme') === themeName) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  applyTheme(currentTheme);

  themeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const theme = e.currentTarget.getAttribute('data-set-theme');
      applyTheme(theme);
      window.appSound.playRustle();
      window.showToast(`📰 Palette set to: ${e.currentTarget.textContent.trim()}`);
    });
  });

  // --------------------------------------------------
  // 6. Font Size Accessibility Scaler (A- / A / A+)
  // --------------------------------------------------
  const fontSizes = {
    small: '14px',
    normal: '16px',
    large: '18px'
  };

  let currentSize = localStorage.getItem('newspaper_font_size') || 'normal';
  document.documentElement.style.setProperty('--font-base-size', fontSizes[currentSize] || '16px');

  document.querySelectorAll('[data-font-size]').forEach(btn => {
    if (btn.getAttribute('data-font-size') === currentSize) btn.classList.add('active');

    btn.addEventListener('click', (e) => {
      const size = e.currentTarget.getAttribute('data-font-size');
      document.documentElement.style.setProperty('--font-base-size', fontSizes[size]);
      localStorage.setItem('newspaper_font_size', size);

      document.querySelectorAll('[data-font-size]').forEach(b => b.classList.remove('active'));
      e.currentTarget.classList.add('active');
      window.appSound.playKey();
    });
  });

  // --------------------------------------------------
  // 7. Print Edition Handler
  // --------------------------------------------------
  const printBtn = document.getElementById('btnPrintEdition');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.appSound.playBell();
      window.print();
    });
  }

  // --------------------------------------------------
  // 8. Reading Progress Bar, Sticky Nav State & ScrollSpy
  // --------------------------------------------------
  const progressBar = document.getElementById('readingProgressBar');
  const backToTopBtn = document.getElementById('btnBackToTop');
  const navbar = document.getElementById('newspaperNav');
  const sections = document.querySelectorAll('section.newspaper-section');
  const navItems = document.querySelectorAll('.newspaper-nav-bar .nav-link');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;

    if (progressBar) {
      progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }

    if (navbar) {
      if (scrollTop > 180) {
        navbar.classList.add('is-scrolled');
      } else {
        navbar.classList.remove('is-scrolled');
      }
    }

    if (backToTopBtn) {
      if (scrollTop > 450) {
        backToTopBtn.style.display = 'flex';
      } else {
        backToTopBtn.style.display = 'none';
      }
    }

    // ScrollSpy active link detection
    let currentActiveSec = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;
      if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
        currentActiveSec = section.getAttribute('id');
      }
    });

    if (currentActiveSec) {
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentActiveSec}`) {
          item.classList.add('active');
        }
      });
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.appSound.playRustle();
    });
  }

  // --------------------------------------------------
  // 9. Interactive Skill Cards Hover Sound Feedback
  // --------------------------------------------------
  const skillCards = document.querySelectorAll('.newspaper-skill-card');
  skillCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      window.appSound && window.appSound.playKey();
    });
  });

  // --------------------------------------------------
  // 9.1 Service Card Order Buttons Pre-fill & Scroll
  // --------------------------------------------------
  const serviceOrderBtns = document.querySelectorAll('.btn-order-service');
  serviceOrderBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const serviceName = btn.getAttribute('data-service');
      const selectEl = document.getElementById('senderWebsiteType');
      const subjectEl = document.getElementById('telegramSubject');
      if (selectEl && serviceName) {
        // Find matching option
        for (let i = 0; i < selectEl.options.length; i++) {
          if (selectEl.options[i].value.toLowerCase().includes(serviceName.toLowerCase()) || 
              serviceName.toLowerCase().includes(selectEl.options[i].value.toLowerCase())) {
            selectEl.selectedIndex = i;
            break;
          }
        }
      }
      if (subjectEl && serviceName) {
        subjectEl.value = `Inquiry regarding ${serviceName}`;
      }
      window.appSound && window.appSound.playKey();
    });
  });

  // --------------------------------------------------
  // 10. Contact Telegram Dispatch Form & Modal Receipt
  // --------------------------------------------------
  let lastTelegramWireText = '';
  const contactForm = document.getElementById('contactTelegramForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('senderName')?.value.trim();
      const mobile = document.getElementById('senderMobile')?.value.trim();
      const email = document.getElementById('senderEmail')?.value.trim();
      const address = document.getElementById('senderAddress')?.value.trim();
      const websiteType = document.getElementById('senderWebsiteType')?.value || 'Website Development';
      const subject = document.getElementById('telegramSubject')?.value.trim();
      const priority = document.getElementById('telegramPriority')?.value || 'Routine Dispatch';
      const message = document.getElementById('telegramMessage')?.value.trim();

      if (!name || !mobile || !email || !address || !message) {
        alert('Please complete all required fields: Name, Mobile No, Email, Address, and Telegram Message.');
        return;
      }

      // Generate random dispatch wire ID
      const wireId = 'WIRE-' + Math.floor(100000 + Math.random() * 900000);
      const timestampStr = new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });
      const targetWhatsAppNumber = '919487851243';

      // Build WhatsApp message formatted to user specifications
      const waMessage = 
`👋 *HI! I LIKE YOUR PORTFOLIO - NEW TELEGRAPH DISPATCH*
━━━━━━━━━━━━━━━━━━━━
👤 *SENDER IDENTITY & LOCATION:*
• *Name:* ${name}
• *Mobile / WhatsApp:* ${mobile}
• *Email:* ${email}
• *From (Address / Location):* ${address}

🌐 *WEBSITE REQUIREMENT & METHOD:*
• *Website Service / Type:* ${websiteType}
• *Subject:* ${subject || 'Website Creation & Development Inquiry'}
• *Priority:* ${priority.toUpperCase()}

✉️ *TELEGRAPH MESSAGE:*
${message}

⏰ *Dispatched at:* ${timestampStr}
🔖 *Wire Ref:* ${wireId}
━━━━━━━━━━━━━━━━━━━━`;

      lastTelegramWireText = waMessage;

      // WhatsApp direct URL
      const waUrl = `https://api.whatsapp.com/send?phone=${targetWhatsAppNumber}&text=${encodeURIComponent(waMessage)}`;

      // Populate telegram receipt modal
      const receiptWireId = document.getElementById('receiptWireId');
      const receiptSender = document.getElementById('receiptSender');
      const receiptMobile = document.getElementById('receiptMobile');
      const receiptEmail = document.getElementById('receiptEmail');
      const receiptAddress = document.getElementById('receiptAddress');
      const receiptWebsiteType = document.getElementById('receiptWebsiteType');
      const receiptSubject = document.getElementById('receiptSubject');
      const receiptPriority = document.getElementById('receiptPriority');
      const receiptMessage = document.getElementById('receiptMessage');
      const receiptTime = document.getElementById('receiptTimestamp');
      const receiptWaBtn = document.getElementById('btnDirectTelegramWhatsApp');

      if (receiptWireId) receiptWireId.textContent = wireId;
      if (receiptSender) receiptSender.textContent = name;
      if (receiptMobile) receiptMobile.textContent = mobile;
      if (receiptEmail) receiptEmail.textContent = email;
      if (receiptAddress) receiptAddress.textContent = address;
      if (receiptWebsiteType) receiptWebsiteType.textContent = websiteType;
      if (receiptSubject) receiptSubject.textContent = subject || 'WEBSITE CREATION INQUIRY';
      if (receiptPriority) receiptPriority.textContent = priority.toUpperCase();
      if (receiptMessage) receiptMessage.textContent = message;
      if (receiptTime) receiptTime.textContent = timestampStr;
      if (receiptWaBtn) receiptWaBtn.href = waUrl;

      // Try opening WhatsApp in new tab
      try {
        window.open(waUrl, '_blank');
      } catch (err) {
        console.warn('Popup blocked by browser:', err);
      }

      // Play bell & show modal
      window.appSound && window.appSound.playBell();

      const modalEl = document.getElementById('telegramReceiptModal');
      if (modalEl && window.bootstrap) {
        const bsModal = new bootstrap.Modal(modalEl);
        bsModal.show();
      }

      window.showToast && window.showToast(`⚡ Telegram dispatched to WhatsApp (+91 9487851243)! Ref: ${wireId}`);
      contactForm.reset();
    });
  }

  // Copy tracking ID and message button
  const copyWireBtn = document.getElementById('btnCopyWireId');
  if (copyWireBtn) {
    copyWireBtn.addEventListener('click', () => {
      const textToCopy = lastTelegramWireText || document.getElementById('receiptWireId')?.textContent;
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          window.showToast && window.showToast('📋 Telegraph wire details copied to clipboard!');
          window.appSound && window.appSound.playKey();
        });
      }
    });
  }

  // Print Telegram Receipt button
  const printTelegramBtn = document.getElementById('btnPrintTelegramReceipt');
  if (printTelegramBtn) {
    printTelegramBtn.addEventListener('click', () => {
      window.appSound && window.appSound.playBell();
      window.print();
    });
  }

  // --------------------------------------------------
  // 11. Universal Resume PDF & Image Download Engine
  // --------------------------------------------------
  function base64ToBlob(base64Data, contentType = 'application/pdf') {
    const byteCharacters = atob(base64Data);
    const byteArrays = [];
    const sliceSize = 512;

    for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
      const slice = byteCharacters.slice(offset, offset + sliceSize);
      const byteNumbers = new Array(slice.length);
      for (let i = 0; i < slice.length; i++) {
        byteNumbers[i] = slice.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      byteArrays.push(byteArray);
    }
    return new Blob(byteArrays, { type: contentType });
  }

  // Universal Resume PDF Downloader (Works on file://, http://, https://, Mobile, and Desktop)
  window.downloadResumePdf = function(filename = 'Jebin_Joseph_Resume.pdf') {
    window.appSound && window.appSound.playBell();
    window.showToast && window.showToast('📥 Downloading Jebin Joseph Resume (PDF)...');

    // 1. Instant download via Base64 Blob (Guaranteed 100% offline & local file:// compatibility)
    try {
      if (window.JEBIN_RESUME_PDF_B64) {
        const blob = base64ToBlob(window.JEBIN_RESUME_PDF_B64, 'application/pdf');
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = blobUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          URL.revokeObjectURL(blobUrl);
          a.remove();
        }, 1500);
        return;
      }
    } catch (err) {
      console.warn('Base64 blob download fallback:', err);
    }

    // 2. Fetch Blob Download Fallback
    fetch('img/resume.pdf')
      .then(res => {
        if (!res.ok) throw new Error('File fetch failed');
        return res.blob();
      })
      .then(blob => {
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = blobUrl;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          URL.revokeObjectURL(blobUrl);
          a.remove();
        }, 1500);
      })
      .catch(() => {
        // 3. Direct anchor trigger fallback
        const a = document.createElement('a');
        a.href = 'img/resume.pdf';
        a.download = filename;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => a.remove(), 1000);
      });
  };

  // Universal Resume PDF Open Fullscreen/New Tab
  window.openResumePdf = function() {
    window.appSound && window.appSound.playPaper();
    try {
      if (window.JEBIN_RESUME_PDF_B64) {
        const blob = base64ToBlob(window.JEBIN_RESUME_PDF_B64, 'application/pdf');
        const blobUrl = URL.createObjectURL(blob);
        window.open(blobUrl, '_blank');
        return;
      }
    } catch (e) {
      console.warn('Base64 open fallback:', e);
    }
    window.open('img/resume.pdf', '_blank');
  };

  // Universal Resume Image Downloader
  window.downloadResumeImage = function(imgSrc, filename) {
    window.appSound && window.appSound.playBell();
    window.showToast && window.showToast('📥 Downloading Resume Image (' + (filename || 'JPG') + ')...');

    fetch(imgSrc)
      .then(res => {
        if (!res.ok) throw new Error('Image fetch failed');
        return res.blob();
      })
      .then(blob => {
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.style.display = 'none';
        a.href = blobUrl;
        a.download = filename || 'Jebin_Joseph_Resume.jpg';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          URL.revokeObjectURL(blobUrl);
          a.remove();
        }, 1500);
      })
      .catch(() => {
        const a = document.createElement('a');
        a.href = imgSrc;
        a.download = filename || 'Jebin_Joseph_Resume.jpg';
        a.target = '_blank';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => a.remove(), 1000);
      });
  };

  // Attach click events to all resume download elements
  document.addEventListener('click', (e) => {
    const downloadTrigger = e.target.closest('[data-action="download-resume-pdf"], .btn-download-resume');
    if (downloadTrigger) {
      e.preventDefault();
      window.downloadResumePdf('Jebin_Joseph_Resume.pdf');
    }

    const openPdfTrigger = e.target.closest('#btnOpenResumePdf, #btnModalFooterOpenFullscreen');
    if (openPdfTrigger) {
      e.preventDefault();
      window.openResumePdf();
    }
  });

  const printResumeBtn = document.getElementById('btnPrintResumeAction');
  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', () => {
      window.appSound && window.appSound.playBell();
      const textTabBtn = document.getElementById('resume-text-tab');
      if (textTabBtn && window.bootstrap) {
        const tabInstance = bootstrap.Tab.getOrCreateInstance(textTabBtn);
        tabInstance.show();
      }
      setTimeout(() => {
        window.print();
      }, 250);
    });
  }

  // Guaranteed direct click handler for ALL resume modal triggers
  const resumeModalTriggers = document.querySelectorAll('[data-bs-target="#resumeModal"], .btn-open-resume-modal, a[href="#resumeModal"]');
  resumeModalTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      window.appSound && window.appSound.playPaper();
      const resumeModalEl = document.getElementById('resumeModal');
      if (resumeModalEl && window.bootstrap) {
        const bsModal = bootstrap.Modal.getOrCreateInstance(resumeModalEl);
        bsModal.show();
        window.showToast && window.showToast('📄 Opening Official Broadsheet Resume & CV...');
      }
    });
  });

  const resumeModalEl = document.getElementById('resumeModal');
  if (resumeModalEl) {
    resumeModalEl.addEventListener('show.bs.modal', () => {
      window.appSound && window.appSound.playPaper();
    });
  }

  // --------------------------------------------------
  // 12. Resume Visual Viewer & Page Switcher Engine
  // --------------------------------------------------
  const resumePosterImg = document.getElementById('resumePosterImg');
  const btnZoomIn = document.getElementById('btnZoomInResume');
  const btnZoomOut = document.getElementById('btnZoomOutResume');
  const btnZoomReset = document.getElementById('btnZoomResetResume');
  const resumeDocTitle = document.getElementById('resumeViewerDocTitle');
  const resumePageBadge = document.getElementById('resumeViewerPageBadge');
  const downloadImgBtn = document.getElementById('btnDownloadResumeImg');
  const modalFooterDownloadImgBtn = document.getElementById('btnModalFooterDownloadImg');
  const directImgLink = document.getElementById('directImgLink');
  const btnPrevPage = document.getElementById('btnResumePrevPage');
  const btnNextPage = document.getElementById('btnResumeNextPage');

  const resumePagesData = {
    '1': {
      src: 'img/resume_page_1.jpg',
      download: 'Jebin_Joseph_Resume_Page1.jpg',
      docTitle: 'resume.pdf',
      badge: 'Page 1 of 2',
      alt: 'Jebin Joseph - Official Resume Page 1'
    },
    '2': {
      src: 'img/resume_page_2.jpg',
      download: 'Jebin_Joseph_Resume_Page2.jpg',
      docTitle: 'resume.pdf',
      badge: 'Page 2 of 2',
      alt: 'Jebin Joseph - Official Resume Page 2'
    },
    'full': {
      src: 'img/resume_full.jpg',
      download: 'Jebin_Joseph_Resume_Full.jpg',
      docTitle: 'resume.pdf',
      badge: 'Full 2-Page View',
      alt: 'Jebin Joseph - Full 2-Page Resume'
    },
    'poster': {
      src: 'img/POSTER_page_1.jpg',
      download: 'Jebin_Joseph_Poster_Flyer.jpg',
      docTitle: 'POSTER.pdf',
      badge: 'Poster Flyer',
      alt: 'Jebin Joseph - Official Poster Flyer'
    }
  };

  let activeResumePageKey = '1';
  let currentPosterZoom = 1;

  function updatePosterZoom(zoomLevel) {
    currentPosterZoom = Math.max(0.6, Math.min(2.5, zoomLevel));
    if (resumePosterImg) {
      if (currentPosterZoom === 1) {
        resumePosterImg.style.transform = 'none';
        resumePosterImg.style.maxWidth = '100%';
        resumePosterImg.style.cursor = 'zoom-in';
      } else {
        resumePosterImg.style.transform = `scale(${currentPosterZoom})`;
        resumePosterImg.style.transformOrigin = 'top center';
        resumePosterImg.style.cursor = currentPosterZoom > 1 ? 'zoom-out' : 'zoom-in';
      }
    }
  }

  function setResumePage(pageKey) {
    const pageInfo = resumePagesData[pageKey];
    if (!pageInfo || !resumePosterImg) return;

    activeResumePageKey = pageKey;
    resumePosterImg.src = pageInfo.src;
    resumePosterImg.alt = pageInfo.alt;

    if (resumeDocTitle) resumeDocTitle.textContent = pageInfo.docTitle;
    if (resumePageBadge) resumePageBadge.textContent = pageInfo.badge;

    if (downloadImgBtn) {
      downloadImgBtn.href = pageInfo.src;
      downloadImgBtn.download = pageInfo.download;
    }
    if (modalFooterDownloadImgBtn) {
      modalFooterDownloadImgBtn.href = pageInfo.src;
      modalFooterDownloadImgBtn.download = pageInfo.download;
    }
    if (directImgLink) {
      directImgLink.href = pageInfo.src;
    }

    // Update active state on page buttons
    document.querySelectorAll('[data-resume-page]').forEach(btn => {
      if (btn.getAttribute('data-resume-page') === pageKey) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Reset zoom when switching pages
    updatePosterZoom(1);
  }

  // Attach click listener for downloading current image
  if (downloadImgBtn) {
    downloadImgBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const current = resumePagesData[activeResumePageKey];
      if (current) {
        window.downloadResumeImage(current.src, current.download);
      }
    });
  }

  if (modalFooterDownloadImgBtn) {
    modalFooterDownloadImgBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const current = resumePagesData[activeResumePageKey];
      if (current) {
        window.downloadResumeImage(current.src, current.download);
      }
    });
  }

  // Attach listeners to page selection buttons
  document.querySelectorAll('[data-resume-page]').forEach(btn => {
    btn.addEventListener('click', () => {
      window.appSound && window.appSound.playKey();
      const targetPage = btn.getAttribute('data-resume-page');
      setResumePage(targetPage);
    });
  });

  // Prev / Next Page Buttons
  if (btnPrevPage) {
    btnPrevPage.addEventListener('click', () => {
      window.appSound && window.appSound.playKey();
      if (activeResumePageKey === '2') {
        setResumePage('1');
      } else if (activeResumePageKey === 'full') {
        setResumePage('2');
      } else if (activeResumePageKey === 'poster') {
        setResumePage('full');
      } else {
        setResumePage('1');
      }
    });
  }

  if (btnNextPage) {
    btnNextPage.addEventListener('click', () => {
      window.appSound && window.appSound.playKey();
      if (activeResumePageKey === '1') {
        setResumePage('2');
      } else if (activeResumePageKey === '2') {
        setResumePage('full');
      } else if (activeResumePageKey === 'full') {
        setResumePage('poster');
      } else {
        setResumePage('1');
      }
    });
  }

  // Zoom controls
  if (btnZoomIn) {
    btnZoomIn.addEventListener('click', (e) => {
      e.stopPropagation();
      window.appSound && window.appSound.playKey();
      updatePosterZoom(currentPosterZoom + 0.25);
    });
  }

  if (btnZoomOut) {
    btnZoomOut.addEventListener('click', (e) => {
      e.stopPropagation();
      window.appSound && window.appSound.playKey();
      updatePosterZoom(currentPosterZoom - 0.25);
    });
  }

  if (btnZoomReset) {
    btnZoomReset.addEventListener('click', (e) => {
      e.stopPropagation();
      window.appSound && window.appSound.playKey();
      updatePosterZoom(1);
    });
  }

  if (resumePosterImg) {
    resumePosterImg.addEventListener('click', () => {
      window.appSound && window.appSound.playKey();
      if (currentPosterZoom === 1) {
        updatePosterZoom(1.4);
      } else {
        updatePosterZoom(1);
      }
    });
  }

  // --------------------------------------------------
  // Smooth Scroll Reveal Animations (IntersectionObserver)
  // --------------------------------------------------
  const revealTargets = document.querySelectorAll(
    '.newspaper-section, .chronicle-item, .service-rate-card, .classified-category-box, .wire-dispatch-card'
  );
  if ('IntersectionObserver' in window && revealTargets.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    revealTargets.forEach(el => {
      el.classList.add('reveal-on-scroll');
      revealObserver.observe(el);
    });
  }
});
