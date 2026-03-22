/* =============================================
   web.js — Render logic for Web Developer page
   Expects WEB_PROJECTS array from web_projects.js
   ============================================= */

(function () {
  'use strict';

  /* ── Custom cursor ── */
  if (window.matchMedia('(pointer:fine)').matches) {
    const dot  = document.getElementById('cDot');
    const ring = document.getElementById('cRing');
    if (dot && ring) {
      let mx = window.innerWidth / 2, my = window.innerHeight / 2;
      let rx = mx, ry = my;
      document.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        dot.style.left = mx + 'px'; dot.style.top = my + 'px';
      });
      (function loop() {
        rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
        ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
        requestAnimationFrame(loop);
      })();
      document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hov'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hov'));
      });
    }
  }

  /* ── Filter bar ── */
  let activeFilter = 'all';
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderGrid();
    });
  });

  /* ── Grid render ── */
  const grid = document.getElementById('workGrid');

  function renderGrid() {
    if (!grid) return;
    const projects = (typeof WEB_PROJECTS !== 'undefined') ? WEB_PROJECTS : [];
    const filtered = activeFilter === 'all'
      ? projects
      : projects.filter(p => p.tag === activeFilter);

    grid.innerHTML = '';

    if (filtered.length === 0) {
      grid.innerHTML = '<p style="font-family:var(--label);font-size:.6rem;letter-spacing:.3em;text-transform:uppercase;color:var(--ivory-mute);padding:2rem;">No projects found.</p>';
      return;
    }

    filtered.forEach((p, i) => {
      const card = document.createElement('div');
      card.className = 'proj-card';
      card.style.cssText = `--card-color:${p.color || '#111'}; transition-delay:${i * 70}ms`;

      /* Thumbnail — use img tag so it actually loads */
      const thumbHTML = p.img
        ? `<div class="proj-thumb" style="background-color:${p.color || '#111'}">
             <img src="${p.img}" alt="${p.title}"
               style="width:100%;height:100%;object-fit:cover;object-position:center top;display:block;transition:transform 1.2s cubic-bezier(0.16,1,0.3,1);"
               loading="lazy"
               onerror="this.parentElement.innerHTML='<div class=proj-thumb-fallback>${p.title[0]}</div>'"
             >
           </div>`
        : `<div class="proj-thumb-fallback">${p.title ? p.title[0] : '?'}</div>`;

      card.innerHTML = `
        ${thumbHTML}
        <div class="proj-watermark">${p.tag}</div>
        <div class="proj-body">
          <span class="proj-tag">${p.tag}</span>
          <div class="proj-title">${p.title}</div>
          ${p.sub ? `<div class="proj-sub">${p.sub}</div>` : ''}
          <div class="proj-rule"></div>
          ${p.desc ? `<p class="proj-desc">${p.desc}</p>` : ''}
          <span class="proj-cta">View live <span class="proj-cta-arrow">→</span></span>
        </div>
      `;

      /* Hover zoom on thumb img */
      card.addEventListener('mouseenter', () => {
        const img = card.querySelector('.proj-thumb img');
        if (img) img.style.transform = 'scale(1.05)';
      });
      card.addEventListener('mouseleave', () => {
        const img = card.querySelector('.proj-thumb img');
        if (img) img.style.transform = 'scale(1)';
      });

      card.addEventListener('click', () => openModal(p));
      grid.appendChild(card);
    });

    /* Scroll reveal */
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
      });
    }, { threshold: 0.05 });
    grid.querySelectorAll('.proj-card').forEach(el => observer.observe(el));
  }

  /* ── Project modal ── */
  const modal   = document.getElementById('projModal');
  const pmTitle = document.getElementById('pmTitle');
  const pmTag   = document.getElementById('pmTag');
  const pmOpen  = document.getElementById('pmOpen');
  const pmFrame = document.getElementById('pmFrame');
  const pmClose = document.getElementById('pmClose');

  function openModal(p) {
    if (!modal) return;
    pmTitle.textContent = p.title;
    pmTag.textContent   = p.tag;
    pmOpen.href         = p.url;
    pmFrame.src         = p.url;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    pmFrame.src = '';
    document.body.style.overflow = '';
  }

  if (pmClose)  pmClose.addEventListener('click', closeModal);
  if (modal)    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* ── Init ── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderGrid);
  } else {
    renderGrid();
  }

})();