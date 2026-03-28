let messages = [
  ["Hey Rashmi 💕"],
  ["I made this special page", "just for you..."],
  ["From the first moment", "I saw your smile..."],
  ["My heart knew", "you were the one 💖"],
  ["Every moment with you", "feels like a dream"],
  ["Your laughter lights up", "my darkest days ✨"],
  ["You make ordinary moments", "magical"],
  ["I cherish our", "late-night conversations"],
  ["Your kindness touches", "my soul deeply"],
  ["Thinking of our future together", "warms my heart ❤️"],
  ["You are my best friend", "and my love"],
  ["Thank you", "for being you, Rashmi"],
  ["Forever grateful", "for your love"],
  ["I love you", "more than words 💝"]
];

let currentIndex = 0;
let currentLine = 0;
let charIndex = 0;
let lineSpans = [];
let isTyping = false;
let autoAdvance = false;
let autoInterval;

function start() {
  document.getElementById('intro').classList.add('fade-out');
  setTimeout(() => {
    document.getElementById('intro').classList.add('hidden');
    document.getElementById('main').classList.remove('hidden');
    document.getElementById('main').classList.add('fade-in');
    showNextScreen();
  }, 500);
}

function showNextScreen() {
  const textEl = document.getElementById('text');
  textEl.innerHTML = '';
  lineSpans = [];
  currentLine = 0;
  typeLine();
}

function typeLine() {
  const textEl = document.getElementById('text');
  if (currentLine >= messages[currentIndex].length) {
    // All lines done, start auto or wait
    isTyping = false;
    if (autoAdvance) {
      autoInterval = setTimeout(() => next(), 4000);
    }
    return;
  }

  const lineText = messages[currentIndex][currentLine];
  const span = document.createElement('span');
  span.className = 'message-line';
  span.dataset.line = currentLine;
  textEl.appendChild(span);
  lineSpans.push(span);
  
  charIndex = 0;
  typeChar(span, lineText);
}

function typeChar(span, lineText) {
  if (charIndex < lineText.length) {
    span.innerHTML = lineText.slice(0, charIndex + 1) + '<span class="cursor">|</span>';
    charIndex++;
    setTimeout(() => typeChar(span, lineText), 100);
  } else {
    span.innerHTML = lineText;
    // Sparkle effect on complete line
    span.classList.add('line-complete');
    charIndex = 0;
    currentLine++;
    setTimeout(typeLine, 300); // Stagger next line
  }
}

function next() {
  if (autoInterval) clearTimeout(autoInterval);
  autoInterval = null;
  
  // Stop any ongoing typing
  isTyping = false;
  
  currentIndex++;
  if (currentIndex < messages.length) {
    const textEl = document.getElementById('text');
    textEl.classList.add('fade-out');
    setTimeout(() => {
      textEl.classList.remove('fade-out');
      showNextScreen();
    }, 500);
  } else {
    createConfetti();
    document.getElementById('main').classList.add('fade-out');
    setTimeout(() => {
      document.getElementById('main').classList.add('hidden');
      document.getElementById('final').classList.remove('hidden');
      document.getElementById('final').classList.add('fade-in');
    }, 800);
  }
}

function toggleAuto() {
  autoAdvance = !autoAdvance;
  const btn = document.getElementById('autoBtn');
  btn.textContent = autoAdvance ? '⏸️ Pause' : '▶️ Auto';
  if (!autoAdvance && autoInterval) {
    clearTimeout(autoInterval);
    autoInterval = null;
  } else if (autoAdvance && !isTyping) {
    autoInterval = setTimeout(() => next(), 4000);
  }
}

// Add confetti function
function createConfetti() {
  for (let i = 0; i < 100; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      confetti.innerHTML = ['💖','💕','❤️','✨','🌟'][Math.floor(Math.random()*5)];
      confetti.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}vw;
        top: 0;
        font-size: ${Math.random() * 20 + 10}px;
        pointer-events: none;
        z-index: 20;
        animation: fall 3s linear forwards;
      `;
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 3000);
    }, i * 20);
  }
}

// Audio for romantic feel - Pal Pal by Talwinder (local copy)
let bgMusic = new Audio('./pal-pal.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.25;
bgMusic.crossOrigin = 'anonymous';
let musicPlaying = false;

function toggleMusic() {
  const btn = document.getElementById('musicBtn');
  if (musicPlaying) {
    bgMusic.pause();
    btn.textContent = '▶️ Play Music';
    btn.style.background = 'linear-gradient(45deg, #4ade80, #22c55e)';
  } else {
    bgMusic.play().catch(e => {
      console.log('Audio play failed:', e);
      btn.textContent = '❌ Music Load Error';
    });
    btn.textContent = '⏸️ Pause Music';
    btn.style.background = 'linear-gradient(45deg, #ef4444, #dc2626)';
  }
  musicPlaying = !musicPlaying;
}

// Auto-start music option on first interaction
let firstInteraction = true;
document.addEventListener('click', function autoStartMusic() {
  if (firstInteraction) {
    firstInteraction = false;
    // Optional: toggleMusic(); // Uncomment to auto-play
  }
  document.removeEventListener('click', autoStartMusic);
});

// Keyboard support for convenience
document.addEventListener('keydown', (e) => {
  if (document.getElementById('main').offsetParent === null) return;
  
  if (e.key === 'ArrowRight' || e.key === 'Enter') {
    e.preventDefault();
    next();
  } else if (e.key === ' ') {
    e.preventDefault();
    toggleAuto();
  } else if (e.key === 'm' || e.key === 'M') {
    toggleMusic();
  }
});

// Prevent context menu on long press
document.addEventListener('contextmenu', e => e.preventDefault());




