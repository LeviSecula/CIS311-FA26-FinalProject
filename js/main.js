// 1. Footer year
const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();

// 2. Product gallery carousel
function initCarousel(root) {
  const track = root.querySelector('[data-carousel-track]');
  const buttons = root.querySelectorAll('[data-carousel-go]');

  // Mark one thumbnail/dot as the current one
  function setCurrent(index) {
    buttons.forEach((btn) => {
      const isActive = Number(btn.dataset.carouselGo) === index;
      btn.setAttribute('aria-current', String(isActive));
    });
  }

  // Clicking a thumbnail or dot scrolls the track to that photo
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const index = Number(btn.dataset.carouselGo);
      track.scrollTo({ left: index * track.clientWidth, behavior: 'smooth' });
    });
  });

  // Swiping or scrolling the track updates which one is highlighted
  track.addEventListener(
    'scroll',
    () => setCurrent(Math.round(track.scrollLeft / track.clientWidth)),
    { passive: true }
  );

  setCurrent(0); // start with the first photo highlighted
}

// Run it on every element marked
document.querySelectorAll('[data-carousel]').forEach(initCarousel);

const menu = document.querySelector('#mobile-menu');
if (menu) {
  document.querySelector('[data-menu-open]')?.addEventListener('click', () => menu.showModal());
  menu.querySelector('[data-menu-close]')?.addEventListener('click', () => menu.close());
  menu.addEventListener('click', (e) => {
    if (e.target === menu || e.target.closest('a')) menu.close();
  });
}