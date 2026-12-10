// ===================================================
// Mobile nav toggle
// ===================================================
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close menu after a link is tapped (mobile)
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ===================================================
// Hero carousel
// ===================================================
const slides = document.querySelectorAll('.hero-slide');
const dotsWrap = document.getElementById('heroDots');
let currentSlide = 0;
let carouselTimer;

const SLIDE_DURATION = 4500; // ms

function buildDots() {
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('hero-dot');
    dot.setAttribute('aria-label', `Show slide ${i + 1}`);
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });
}

function updateDots() {
  const dots = dotsWrap.querySelectorAll('.hero-dot');
  dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
}

function goToSlide(index) {
  slides[currentSlide].classList.remove('active');
  currentSlide = index;
  slides[currentSlide].classList.add('active');
  updateDots();
  resetTimer();
}

function nextSlide() {
  const next = (currentSlide + 1) % slides.length;
  goToSlideNoReset(next);
}

function goToSlideNoReset(index) {
  slides[currentSlide].classList.remove('active');
  currentSlide = index;
  slides[currentSlide].classList.add('active');
  updateDots();
}

function resetTimer() {
  clearInterval(carouselTimer);
  carouselTimer = setInterval(nextSlide, SLIDE_DURATION);
}

if (slides.length && dotsWrap) {
  buildDots();
  resetTimer();

  // Pause on hover/focus for accessibility & readability
  const hero = document.getElementById('hero');
  hero.addEventListener('mouseenter', () => clearInterval(carouselTimer));
  hero.addEventListener('mouseleave', resetTimer);
}
