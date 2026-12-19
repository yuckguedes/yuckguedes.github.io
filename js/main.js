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

/* Ampliar imagens dos projetos */
(() => {
  const dlg = document.getElementById('lightbox');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  const big = document.getElementById('lb-img');
  const cap = document.getElementById('lb-cap');
  const root = document.documentElement;

  const abrir = (img) => {
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    cap.textContent = img.alt;
    root.classList.add('lb-open');
    dlg.showModal();
  };
  dlg.addEventListener('close', () => { root.classList.remove('lb-open'); big.removeAttribute('src'); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('.lb-close')) dlg.close(); });

  const svgNS = 'http://www.w3.org/2000/svg';
  const lupa = () => {
    const s = document.createElementNS(svgNS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor');
    s.setAttribute('stroke-width', '2'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('aria-hidden', 'true');
    const c = document.createElementNS(svgNS, 'circle'); c.setAttribute('cx', '11'); c.setAttribute('cy', '11'); c.setAttribute('r', '7');
    const l = document.createElementNS(svgNS, 'path'); l.setAttribute('d', 'M20 20l-4-4M11 8v6M8 11h6');
    s.append(c, l);
    return s;
  };

  document.querySelectorAll('.project .shot').forEach((shot) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'zoom-btn';
    btn.setAttribute('aria-label', 'Ampliar imagem');
    btn.title = 'Ampliar imagem';
    btn.append(lupa());
    btn.addEventListener('click', () => {
      const atual = [...shot.querySelectorAll('img')].find((i) => !i.hidden);
      if (atual) abrir(atual);
    });
    shot.append(btn);
    shot.querySelectorAll('img').forEach((img) => img.addEventListener('click', () => abrir(img)));
  });
})();
