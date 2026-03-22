/* ═══════════════════════════════════════
   WORK CATALOGUE
   Each item: { key, title, tag, span }
   span: 'tall' | 'wide' | '' (normal)
   ═══════════════════════════════════════ */
const WORKS = [
    { key: 'freshes',      title: 'Freshes — Product Ad',       tag: 'social'     },
    { key: 'stand_justice',title: 'Stand for Justice',           tag: 'poster'     },
    { key: 'aforia',       title: 'Aforia — Brand Identity',     tag: 'branding'   },
    { key: 'reforest',     title: 'Reforest — Campaign',         tag: 'branding'   },
    { key: 'wa1',          title: 'Energy Goals — Poster',       tag: 'poster'     },
    { key: 'grounds',      title: 'Grounds for Growth',          tag: 'typography' },
    { key: 'wa2',          title: 'Class 10 — Thumbnail',        tag: 'social'     },
    { key: 'plot_logo',    title: 'Plot — Wordmark Logo',        tag: 'branding'   },
    { key: 'dhatt_teri',   title: 'Dhatt Teri — T-Shirt Design', tag: 'poster'     },
    { key: 'wa3',          title: 'Walk Alone — Quote Poster',   tag: 'poster'     },
    { key: 'wa4',          title: 'Calm Heart — Quote Poster',   tag: 'poster'     },
];

/* ═══ RENDER GRID ═══ */
function renderGrid(filter = 'all') {
    const grid = document.getElementById('workGrid');
    const filtered = filter === 'all' ? WORKS : WORKS.filter(w => w.tag === filter);

    grid.innerHTML = filtered.map((w, i) => `
        <div class="work-item" data-key="${w.key}" data-title="${w.title}" data-tag="${w.tag}"
             style="transition-delay:${i * 60}ms">
            <img class="wi-img" src="${IMGS[w.key]}" alt="${w.title}" loading="lazy">
            <div class="wi-overlay">
                <div class="wi-title">${w.title}</div>
                <div class="wi-tag">${w.tag}</div>
            </div>
            <div class="wi-expand">&#x2B;</div>
        </div>
    `).join('');

    // Staggered reveal via IntersectionObserver
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.05 });

    grid.querySelectorAll('.work-item').forEach(el => io.observe(el));

    // Click → lightbox
    grid.querySelectorAll('.work-item').forEach(el => {
        el.addEventListener('click', () => openLightbox(el.dataset.key, el.dataset.title, el.dataset.tag));
    });
}

/* ═══ LIGHTBOX ═══ */
let currentKeys = [];
let currentIdx  = 0;

function openLightbox(key, title, tag) {
    const lb = document.getElementById('lightbox');
    document.getElementById('lbImg').src   = IMGS[key];
    document.getElementById('lbTitle').textContent = title;
    document.getElementById('lbTag').textContent   = tag;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Track current position for prev/next
    const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
    currentKeys = (activeFilter === 'all' ? WORKS : WORKS.filter(w => w.tag === activeFilter)).map(w => w.key);
    currentIdx  = currentKeys.indexOf(key);
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
}

function lbNav(dir) {
    currentIdx = (currentIdx + dir + currentKeys.length) % currentKeys.length;
    const w = WORKS.find(x => x.key === currentKeys[currentIdx]);
    const img = document.getElementById('lbImg');
    img.style.opacity = '0';
    img.style.transform = 'scale(.97)';
    setTimeout(() => {
        img.src = IMGS[w.key];
        document.getElementById('lbTitle').textContent = w.title;
        document.getElementById('lbTag').textContent   = w.tag;
        img.style.opacity = '1';
        img.style.transform = 'scale(1)';
    }, 120);
    img.style.transition = 'opacity .2s ease, transform .2s ease';
}

document.getElementById('lbClose')   .addEventListener('click', closeLightbox);
document.getElementById('lbBackdrop').addEventListener('click', closeLightbox);
document.getElementById('lbPrev')    .addEventListener('click', () => lbNav(-1));
document.getElementById('lbNext')    .addEventListener('click', () => lbNav(+1));
document.addEventListener('keydown', e => {
    if (!document.getElementById('lightbox').classList.contains('open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  lbNav(-1);
    if (e.key === 'ArrowRight') lbNav(+1);
});

/* ═══ FILTER ═══ */
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderGrid(btn.dataset.filter);
    });
});

/* ═══ CURSOR ═══ */
const isFinePntr = window.matchMedia('(pointer:fine)').matches;
if (isFinePntr) {
    const dot  = document.getElementById('cDot');
    const ring = document.getElementById('cRing');
    if (dot && ring) {
        let rx=0,ry=0,mx=0,my=0;
        document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; dot.style.left=mx+'px'; dot.style.top=my+'px'; });
        (function lag(){ rx+=(mx-rx)*.11; ry+=(my-ry)*.11; ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(lag); })();
        document.querySelectorAll('a,button,.work-item').forEach(el => {
            el.addEventListener('mouseenter', () => ring.classList.add('hov'));
            el.addEventListener('mouseleave', () => ring.classList.remove('hov'));
        });
    }
}

/* ═══ INIT ═══ */
renderGrid('all');
