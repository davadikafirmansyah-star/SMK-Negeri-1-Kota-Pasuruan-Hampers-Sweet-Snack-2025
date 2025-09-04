/* ===== HAMBURGER ===== */
const hamb = document.querySelector('.hamb');
const navLinks = document.querySelector('.nav-links');
hamb.addEventListener('click', () => navLinks.classList.toggle('show'));

/* ===== SLIDER ===== */
const slides = document.querySelector('.slides');
const images = document.querySelectorAll('.slides img');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let index = 0;

function showSlide(i) {
  if (i < 0) index = images.length - 1;
  else if (i >= images.length) index = 0;
  else index = i;
  slides.style.transform = `translateX(${-index * 100}%)`;
}
prevBtn.addEventListener('click', () => showSlide(index - 1));
nextBtn.addEventListener('click', () => showSlide(index + 1));
setInterval(() => showSlide(index + 1), 5000);

/* ===== DARK-MODE ===== */
const modeToggle = document.getElementById('modeToggle');
const body = document.body;

// Load tema dari localStorage
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
  modeToggle.checked = true;
  body.setAttribute('data-theme', 'dark');
}

modeToggle.addEventListener('change', () => {
  if (modeToggle.checked) {
    body.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  } else {
    body.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
  }
});