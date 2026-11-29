// ===== Переключение слайдов =====
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function nextSlide() {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
  createHearts(10); // при переходе — салют из сердечек
}

// ===== Финальное сообщение =====
function showLove() {
  const msg = document.getElementById('loveMessage');
  msg.classList.toggle('show');
  if (msg.classList.contains('show')) {
    createHearts(25); // много сердечек!
  }
}

// ===== Летающие сердечки =====
function createHearts(count) {
  const container = document.querySelector('.hearts-bg');
  const emojis = ['❤️', '💖', '💕', '🌸', '🌷', '💗', '💐', '💝'];

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (5 + Math.random() * 5) + 's';
    heart.style.fontSize = (16 + Math.random() * 24) + 'px';
    heart.style.animationDelay = Math.random() * 3 + 's';
    container.appendChild(heart);

    setTimeout(() => heart.remove(), 12000);
  }
}

// ===== Фоновые сердечки при загрузке =====
window.addEventListener('load', () => {
  // Первая порция
  createHearts(8);
  // Постоянный лёгкий поток
  setInterval(() => createHearts(2), 1600);
});
