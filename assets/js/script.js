const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
      hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
      navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
    }


const track = document.getElementById('merchTrack');
const prevBtn = document.getElementById('merchPrev');
const nextBtn = document.getElementById('merchNext');

if (track && prevBtn && nextBtn) {
  let currentIndex = 0;
  const cards = Array.from(track.querySelectorAll('.merch-card'));
  const gap = 20; // must match CSS gap

  function getVisibleCount() {
    return window.innerWidth <= 768 ? 1 : 4;
  }

  function getCardWidth() {
    return cards[0] ? cards[0].getBoundingClientRect().width : 0;
  }

  function getMaxIndex() {
    return Math.max(0, cards.length - getVisibleCount());
  }

  function updateCarousel() {
    const cardWidth = getCardWidth();
    const offset = currentIndex * (cardWidth + gap);
    track.style.transform = `translateX(-${offset}px)`;
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= getMaxIndex();
  }

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateCarousel();
    }
  });

  nextBtn.addEventListener('click', () => {
    if (currentIndex < getMaxIndex()) {
      currentIndex++;
      updateCarousel();
    }
  });

  window.addEventListener('resize', () => {
    currentIndex = Math.min(currentIndex, getMaxIndex());
    updateCarousel();
  });

  window.addEventListener('load', updateCarousel);
  updateCarousel();
}