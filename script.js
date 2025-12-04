// Theme toggle with persistence
const root = document.documentElement;
const toggle = document.getElementById('themeToggle');

const saved = localStorage.getItem('theme');
if (saved) {
  root.setAttribute('data-theme', saved);
}

toggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'light' ? '' : 'light';
  if (next) root.setAttribute('data-theme', next);
  else root.removeAttribute('data-theme');
  localStorage.setItem('theme', next);
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
    }
  });
});

// Parallax effect for preview layers
const preview = document.getElementById('preview');
const layers = preview ? preview.querySelectorAll('.layer') : [];
function parallax(e) {
  const rect = preview.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width - 0.5;
  const y = (e.clientY - rect.top) / rect.height - 0.5;
  layers.forEach(layer => {
    const d = parseFloat(layer.dataset.depth || 0);
    layer.style.transform = `translate3d(${x * d * 50}px, ${y * d * 50}px, ${d * 20}px)`;
  });
}
if (preview) {
  preview.addEventListener('mousemove', parallax);
  preview.addEventListener('mouseleave', () => layers.forEach(l => l.style.transform = 'translate3d(0,0,0)'));
}

// Subtle entrance animations on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(ent => {
    if (ent.isIntersecting) {
      ent.target.style.transform = 'translateY(0)';
      ent.target.style.opacity = '1';
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.card, .tile, .hero-card, .preview').forEach(el => {
  el.style.transform = 'translateY(18px)';
  el.style.opacity = '0';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  observer.observe(el);
});
