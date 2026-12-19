(function () {
  'use strict';
  const T = window.I18N || {};
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- Idiomas (ES / EN / AR) ---------- */
  const textEls = $$('[data-i18n]');
  const phEls = $$('[data-i18n-ph]');
  // Guardar el español original del HTML
  textEls.forEach(el => { el.dataset.es = el.innerHTML; });
  phEls.forEach(el => { el.dataset.esPh = el.getAttribute('placeholder') || ''; });
  const esTitle = document.title;
  let current = 'es';

  function t(key) {
    return (T[current] && T[current][key]) || (T.es && T.es[key]) || '';
  }

  function setLang(lang) {
    if (!['es', 'en', 'ar'].includes(lang)) lang = 'es';
    current = lang;
    const dict = T[lang] || {};
    textEls.forEach(el => {
      const k = el.dataset.i18n;
      el.innerHTML = lang === 'es' ? el.dataset.es : (dict[k] ?? el.dataset.es);
    });
    phEls.forEach(el => {
      const k = el.dataset.i18nPh;
      el.setAttribute('placeholder', lang === 'es' ? el.dataset.esPh : (dict[k] ?? el.dataset.esPh));
    });
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = lang === 'es' ? esTitle : (dict['meta.title'] || esTitle);
    $$('.lang button').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    try { localStorage.setItem('tubocas-lang', lang); } catch (e) {}
    const url = new URL(location.href);
    url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
    updateCalc();
  }

  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------- Menú móvil ---------- */
  const burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    nav.classList.toggle('open');
  });
  $$('#nav a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open'); nav.classList.remove('open');
  }));

  /* ---------- Enlace activo según la sección ---------- */
  const navLinks = $$('.nav > ul > li > a');
  const sectionToTop = {
    inicio: 'inicio', areas: 'inicio',
    empresa: 'empresa', historia: 'empresa', instalaciones: 'empresa', equipo: 'empresa', idi: 'empresa',
    pellet: 'pellet', medioambiente: 'pellet', ahorro: 'pellet', 'fabrica-pellet': 'pellet',
    calderas: 'calderas', 'fabrica-calderas': 'calderas', sectores: 'calderas', postventa: 'calderas',
    briquetas: 'briquetas', faq: 'faq', contacto: 'contacto'
  };
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const top = sectionToTop[e.target.id];
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + top && !a.classList.contains('btn')));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  /* ---------- Botón subir ---------- */
  const totop = $('#totop');
  addEventListener('scroll', () => totop.classList.toggle('show', scrollY > 600), { passive: true });

  /* ---------- Contadores ---------- */
  const fmt = n => n.toLocaleString(current === 'en' ? 'en-GB' : 'es-ES');
  const counter = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target, end = +el.dataset.count, dur = 1500, t0 = performance.now();
      const step = now => {
        const p = Math.min((now - t0) / dur, 1);
        el.textContent = fmt(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      counter.unobserve(el);
    });
  }, { threshold: .5 });
  $$('[data-count]').forEach(el => counter.observe(el));

  /* ---------- Aparición al hacer scroll ---------- */
  const rev = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rev.unobserve(e.target); } });
  }, { threshold: .12 });
  $$('.card, .step, .benefit, .timeline li, .split__media, .split__text, .section__head, .briq__box, .facts > div, .sections5 > div, .ci')
    .forEach(el => { el.classList.add('reveal'); rev.observe(el); });

  /* ---------- Calculadora de ahorro ---------- */
  const range = $('#calcRange'), input = $('#calcInput');
  const euro = n => new Intl.NumberFormat(current === 'en' ? 'en-GB' : 'es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
  function updateCalc() {
    if (!input) return;
    const v = Math.max(0, +input.value || 0);
    const pellet = v * 0.5;
    $('#calcPellet').textContent = euro(pellet);
    $('#calcSave').textContent = euro(v - pellet);
    $('#calcSave10').textContent = euro((v - pellet) * 10);
  }
  range.addEventListener('input', () => { input.value = range.value; updateCalc(); });
  input.addEventListener('input', () => { range.value = Math.min(+input.value || 0, +range.max); updateCalc(); });

  /* ---------- Galería (lightbox) ---------- */
  const lb = $('#lightbox'), lbImg = $('img', lb);
  let group = [], idx = 0;
  const show = i => { idx = (i + group.length) % group.length; lbImg.src = group[idx].src; };
  $$('.gallery').forEach(g => {
    const imgs = $$('img', g);
    imgs.forEach((img, i) => img.addEventListener('click', () => {
      group = imgs; show(i); lb.hidden = false; document.body.style.overflow = 'hidden';
    }));
  });
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; };
  $('.lb-close', lb).addEventListener('click', close);
  $('.lb-prev', lb).addEventListener('click', e => { e.stopPropagation(); show(idx - 1); });
  $('.lb-next', lb).addEventListener('click', e => { e.stopPropagation(); show(idx + 1); });
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'ArrowLeft') show(idx - 1);
  });

  /* ---------- Formularios: abren el correo con los datos ---------- */
  const toast = $('#toast');
  const labels = { nombre: 'js.f.name', email: 'js.f.email', telefono: 'js.f.phone', empresa: 'js.f.company', perfil: 'js.f.profile', asunto: 'js.f.subject', mensaje: 'js.f.message' };
  $$('.js-mail').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    let subject = form.dataset.subject;
    const lines = [];
    for (const [k, v] of data.entries()) {
      if (!v) continue;
      if (k === 'asunto') subject += ' - ' + v;
      lines.push((t(labels[k]) || k) + ': ' + v);
    }
    lines.push('', '[' + current.toUpperCase() + ']');
    location.href = 'mailto:info@tubocas.net?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    toast.textContent = t('js.mailOk');
    toast.hidden = false;
    setTimeout(() => { toast.hidden = true; }, 5000);
    form.reset();
  }));

  /* ---------- Año ---------- */
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Idioma inicial ---------- */
  let initial = new URLSearchParams(location.search).get('lang');
  if (!initial) { try { initial = localStorage.getItem('tubocas-lang'); } catch (e) {} }
  if (!initial) {
    const nl = (navigator.language || 'es').slice(0, 2);
    initial = ['es', 'en', 'ar'].includes(nl) ? nl : 'es';
  }
  setLang(initial);
})();
