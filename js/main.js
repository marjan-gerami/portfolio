// Nav scroll state
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav?.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const mobileNav = document.querySelector('.nav-mobile');
toggle?.addEventListener('click', () => {
  toggle.classList.toggle('open');
  mobileNav?.classList.toggle('open');
});
mobileNav?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    toggle?.classList.remove('open');
    mobileNav.classList.remove('open');
  });
});

// Fade-up on scroll (IntersectionObserver)
const fadeEls = document.querySelectorAll('.fade-up');
if (fadeEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  fadeEls.forEach(el => io.observe(el));
}

// Lightbox
const overlay = document.querySelector('.lightbox-overlay');
const overlayImg = overlay?.querySelector('img');
const closeBtn = overlay?.querySelector('.lightbox-close');

document.querySelectorAll('[data-lightbox]').forEach(img => {
  img.style.cursor = 'zoom-in';
  img.addEventListener('click', () => {
    if (!overlay || !overlayImg) return;
    overlayImg.src = img.src;
    overlayImg.alt = img.alt;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});
function closeLightbox() {
  overlay?.classList.remove('open');
  document.body.style.overflow = '';
}
closeBtn?.addEventListener('click', closeLightbox);
overlay?.addEventListener('click', e => { if (e.target === overlay) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
