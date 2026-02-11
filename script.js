document.getElementById('year').textContent = new Date().getFullYear();

const buddy = document.getElementById('ironBuddy');
const blastArea = document.getElementById('blastArea');
const buddyText = document.getElementById('buddyText');

let t = 0;
let caughtUntil = 0;
let blastTimer = null;
let resetTimer = null;

function resetBuddyNow() {
  caughtUntil = 0;
  buddy?.classList.remove('caught');
  buddyText?.classList.remove('show');
  blastArea?.classList.remove('active');
  if (blastTimer) clearTimeout(blastTimer);
  if (resetTimer) clearTimeout(resetTimer);
  blastTimer = null;
  resetTimer = null;
}

if (buddy) {
  setInterval(() => {
    t += 0.08;
    if (Date.now() < caughtUntil) return;

    const x = Math.sin(t) * 220;
    const y = Math.cos(t * 1.7) * 20;
    buddy.style.transform = `translate(${x}px, ${y}px)`;
  }, 30);

  const catchBuddy = () => {
    // If clicked again before 7s, return to normal immediately
    if (buddy.classList.contains('caught')) {
      resetBuddyNow();
      return;
    }

    caughtUntil = Date.now() + 7600;
    buddy.classList.add('caught');

    if (buddyText) {
      buddyText.textContent = 'Hey there! 👋 Need a website or app? I’m here to help you build something awesome 😎🔥';
      buddyText.classList.add('show');
    }

    blastTimer = setTimeout(() => {
      blastArea?.classList.remove('active');
      void blastArea?.offsetWidth;
      blastArea?.classList.add('active');
    }, 6200);

    resetTimer = setTimeout(() => {
      resetBuddyNow();
    }, 7000);
  };

  buddy.addEventListener('mousedown', catchBuddy);
  buddy.addEventListener('touchstart', catchBuddy, { passive: true });
}

// Satisfying click bounce + ripple on buttons
const clickable = document.querySelectorAll('.btn, .iron-card');
clickable.forEach(el => {
  el.addEventListener('click', (e) => {
    el.classList.remove('bounce-click');
    void el.offsetWidth;
    el.classList.add('bounce-click');

    if (el.classList.contains('btn')) {
      const circle = document.createElement('span');
      const rect = el.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      circle.style.width = circle.style.height = `${size}px`;
      circle.style.left = `${e.clientX - rect.left - size / 2}px`;
      circle.style.top = `${e.clientY - rect.top - size / 2}px`;
      circle.className = 'ripple';
      el.appendChild(circle);
      setTimeout(() => circle.remove(), 600);
    }
  });
});

// Small tilt effect on cards
document.querySelectorAll('.iron-card').forEach(card => {
  card.classList.add('tilt');
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
