const openBtn = document.getElementById('openBtn');
const gameScreen = document.getElementById('gameScreen');
const gameCard = document.getElementById('gameCard');
const heartTarget = document.getElementById('heartTarget');
const gameArea = document.getElementById('gameArea');
const gameScore = document.getElementById('gameScore');
const surpriseCard = document.getElementById('surpriseCard');
const revealBtn = document.getElementById('revealBtn');
const surpriseSound = document.getElementById('surpriseSound');
const backgroundMusic = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
const toast = document.getElementById('toast');
const main = document.querySelector('main');
const nav = document.querySelector('.nav');
const cardPages = [...document.querySelectorAll('[data-card-page]')];
const cardPagination = document.getElementById('cardPagination');
const previousPage = document.getElementById('previousPage');
const nextPage = document.getElementById('nextPage');
const pageCount = document.getElementById('pageCount');
const targetScore = 5;
let score = 0;
let currentPage = 0;
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2600);
}

function startGame() {
  gameScreen.hidden = false;
  document.body.classList.add('game-open');
  main.inert = true;
  nav.inert = true;
  heartTarget.focus();
}

function moveHeart() {
  const maxLeft = gameArea.clientWidth - heartTarget.offsetWidth;
  const maxTop = gameArea.clientHeight - heartTarget.offsetHeight;
  heartTarget.style.left = `${Math.random() * maxLeft}px`;
  heartTarget.style.top = `${Math.random() * maxTop}px`;
}

function collectHeart() {
  if (score >= targetScore) return;

  score += 1;
  gameScore.textContent = `Hati terkumpul: ${score} dari ${targetScore}`;

  if (score === targetScore) {
    heartTarget.disabled = true;
    heartTarget.hidden = true;
    gameCard.hidden = true;
    surpriseCard.hidden = false;
    gameScreen.setAttribute('aria-labelledby', 'surpriseTitle');
    revealBtn.focus();
    surpriseSound.play().catch(() => {
      if (!gameScreen.hidden) {
        showToast('Audio kejutan belum bisa diputar di browser ini.');
      }
    });
    return;
  }

  moveHeart();
}

function updateMusicButton() {
  const isPlaying = !backgroundMusic.paused;
  musicToggle.textContent = isPlaying ? '♫ Jeda lagu' : '♫ Putar lagu';
  musicToggle.setAttribute('aria-pressed', String(isPlaying));
}

function showCardPage(index) {
  currentPage = Math.max(0, Math.min(index, cardPages.length - 1));
  cardPages.forEach((page, pageIndex) => {
    page.classList.toggle('card-current', pageIndex === currentPage);
  });
  pageCount.textContent = `${currentPage + 1} / ${cardPages.length}`;
  previousPage.disabled = currentPage === 0;
  nextPage.disabled = currentPage === cardPages.length - 1;
}

function revealCard() {
  surpriseSound.pause();
  gameScreen.hidden = true;
  document.body.classList.remove('game-open');
  main.inert = false;
  nav.inert = false;
  document.body.classList.add('card-revealed');
  showCardPage(0);
  cardPagination.hidden = false;
  musicToggle.hidden = false;
  musicToggle.focus();

  backgroundMusic.play().then(updateMusicButton).catch(() => {
    updateMusicButton();
    showToast('Lagu belum bisa diputar. Tekan tombol ♫ untuk mencoba lagi.');
  });
  showToast('Surat kecil dari anak cantekk ♡');
}

openBtn.addEventListener('click', startGame);
heartTarget.addEventListener('click', collectHeart);
revealBtn.addEventListener('click', revealCard);
previousPage.addEventListener('click', () => showCardPage(currentPage - 1));
nextPage.addEventListener('click', () => showCardPage(currentPage + 1));
backgroundMusic.addEventListener('play', updateMusicButton);
backgroundMusic.addEventListener('pause', updateMusicButton);
musicToggle.addEventListener('click', () => {
  if (backgroundMusic.paused) {
    backgroundMusic.play().then(updateMusicButton).catch(() => {
      showToast('Lagu belum bisa diputar. Coba tekan tombol ♫ lagi.');
    });
  } else {
    backgroundMusic.pause();
  }
});

const petals = document.querySelector('.petals');
function makePetal() {
  const petal = document.createElement('span');
  petal.className = 'petal';
  petal.textContent = ['✿', '♡', '❀'][Math.floor(Math.random() * 3)];
  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.fontSize = `${10 + Math.random() * 13}px`;
  petal.style.animationDuration = `${9 + Math.random() * 8}s`;
  petal.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
  petals.appendChild(petal);
  setTimeout(() => petal.remove(), 18000);
}
setInterval(makePetal, 850);
