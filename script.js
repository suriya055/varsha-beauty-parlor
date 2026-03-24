/* ============================================
   SPLENDOUR SALON — Main Script
   ============================================ */

// ─── Page Navigation ───────────────────────
const pages    = document.querySelectorAll('.page');
const navBtns  = document.querySelectorAll('.nav-btn');
const deskNav  = document.querySelectorAll('.desktop-nav a');

function showPage(id) {
  pages.forEach(p => p.classList.toggle('active', p.id === id));
  navBtns.forEach(b => b.classList.toggle('active', b.dataset.page === id));
  deskNav.forEach(a => a.classList.toggle('active', a.dataset.page === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // Trigger fade-ins for new page
  setTimeout(observeFadeIns, 100);
}

navBtns.forEach(btn => btn.addEventListener('click', () => showPage(btn.dataset.page)));
deskNav.forEach(a   => a.addEventListener('click',   () => showPage(a.dataset.page)));

// Allow in-page "Book" links to switch pages
document.addEventListener('click', e => {
  const t = e.target.closest('[data-goto]');
  if (t) { e.preventDefault(); showPage(t.dataset.goto); }
});

// ─── Sticky Header Shadow ───────────────────
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

// ─── Scroll Fade-In Animations ─────────────
function observeFadeIns() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.fade-in:not(.visible)').forEach(el => io.observe(el));
}
observeFadeIns();

// ─── Before / After Slider ─────────────────
function initSlider(slider) {
  const after  = slider.querySelector('.ba-after');
  const handle = slider.querySelector('.ba-handle');
  let dragging = false;

  function setPos(clientX) {
    const rect = slider.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    pct = Math.max(5, Math.min(95, pct));
    after.style.clipPath  = `inset(0 ${100 - pct}% 0 0)`;
    handle.style.left     = `${pct}%`;
  }

  // Mouse
  handle.addEventListener('mousedown', e => { dragging = true; e.preventDefault(); });
  window.addEventListener('mousemove', e => { if (dragging) setPos(e.clientX); });
  window.addEventListener('mouseup',   () => { dragging = false; });

  // Touch
  handle.addEventListener('touchstart', e => { dragging = true; }, { passive: true });
  window.addEventListener('touchmove',  e => { if (dragging) setPos(e.touches[0].clientX); }, { passive: true });
  window.addEventListener('touchend',   () => { dragging = false; });

  // Click anywhere on slider
  slider.addEventListener('click', e => setPos(e.clientX));
}

document.querySelectorAll('.ba-slider').forEach(initSlider);

// ─── Gallery Filter ─────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item[data-cat]');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    galleryItems.forEach(item => {
      if (cat === 'all' || item.dataset.cat === cat) {
        item.style.display = '';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// ─── Lightbox ──────────────────────────────
const lightbox      = document.getElementById('lightbox');
const lightboxImg   = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

document.querySelectorAll('.gallery-item img, .bridal-card img').forEach(img => {
  img.style.cursor = 'pointer';
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// ─── Init ───────────────────────────────────
showPage('home');
