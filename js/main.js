const btn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
btn.addEventListener('click', () => {
  const open = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!open));
  menu.classList.toggle('open', !open);
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  btn.setAttribute('aria-expanded', 'false');
  menu.classList.remove('open');
}));

const els = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('anim');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

document.querySelectorAll('[data-gallery]').forEach(g => {
  const imgs = g.querySelectorAll('[data-slide]');
  const tabs = g.querySelectorAll('[data-go]');
  tabs.forEach(t => t.addEventListener('click', () => {
    const n = Number(t.dataset.go);
    imgs.forEach(im => { im.hidden = Number(im.dataset.slide) !== n; });
    tabs.forEach(b => {
      const on = b === t;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }));
});
