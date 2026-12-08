// 1. footer year
const year = document.querySelector('[data-year]');
if (year) year.textContent = new Date().getFullYear();

// carousels
function initCarousel(root) {
  const track = root.querySelector('[data-carousel-track]');
  const buttons = root.querySelectorAll('[data-carousel-go]');
  const prev = root.querySelector('[data-carousel-prev]');
  const next = root.querySelector('[data-carousel-next]');
  if (!track) return;

  const count = track.children.length;
  const reduceMotion = () =>
    matchMedia('(prefers-reduced-motion: reduce)').matches;
  const currentIndex = () => Math.round(track.scrollLeft / track.clientWidth);
  const goTo = (index) =>
    track.scrollTo({
      left: index * track.clientWidth,
      behavior: reduceMotion() ? 'auto' : 'smooth',
    });

  // highlight thumbnail and limit arrows at ends
  function setCurrent(index) {
    buttons.forEach((btn) => {
      const isActive = Number(btn.dataset.carouselGo) === index;
      btn.setAttribute('aria-current', String(isActive));
    });
    if (prev) prev.disabled = index <= 0;
    if (next) next.disabled = index >= count - 1;
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => goTo(Number(btn.dataset.carouselGo)));
  });
  if (prev) {
    prev.addEventListener('click', () => goTo(Math.max(currentIndex() - 1, 0)));
  }
  if (next) {
    next.addEventListener('click', () =>
      goTo(Math.min(currentIndex() + 1, count - 1))
    );
  }

  track.addEventListener('scroll', () => setCurrent(currentIndex()), {
    passive: true,
  });

  setCurrent(0);
}

document.querySelectorAll('[data-carousel]').forEach(initCarousel);

const menu = document.querySelector('#mobile-menu');
if (menu) {
  const openBtn = document.querySelector('[data-menu-open]');
  openBtn?.addEventListener('click', () => menu.showModal());
  menu
    .querySelector('[data-menu-close]')
    ?.addEventListener('click', () => menu.close());
  menu.addEventListener('click', (e) => {
    if (e.target === menu || e.target.closest('a')) menu.close();
  });
  matchMedia('(width >= 80rem)').addEventListener('change', (e) => {
    if (e.matches) menu.close();
  });
}
