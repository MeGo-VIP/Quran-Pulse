/* نور الإيمان — v23: «أدعية القرآن»
   نصوص قرآنية كاملة (quran-uthmani) مجمّعة في سبعة أبواب، مع فتح الآية في المصحف. */
(function () {
  const D = window.QURAN_DUAS;
  if (!Array.isArray(D) || !D.length) return;
  const AR = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
  const $ = (id) => document.getElementById(id);
  let built = false, filter = 'الكل';

  function openInMushaf(s, a) {
    close();
    setTimeout(() => {
      try {
        if (window.__openMushafAt) { window.__openMushafAt(s, a); return; }
      } catch (e) {}
      try { if (window.switchTab) window.switchTab('mushaf'); } catch (e) {}
    }, 180);
  }

  function renderChips() {
    const box = $('duas-chips');
    if (!box) return;
    const gs = ['الكل'].concat(Array.from(new Set(D.map((d) => d.g))));
    box.innerHTML = gs.map((g) => '<button type="button" class="duas-chip' + (g === filter ? ' on' : '') + '" data-g="' + g + '">' + g + '</button>').join('');
    box.querySelectorAll('.duas-chip').forEach((b) => {
      b.onclick = () => { filter = b.dataset.g; renderChips(); renderList(); };
    });
  }

  function renderList() {
    const box = $('duas-list');
    if (!box) return;
    const items = filter === 'الكل' ? D : D.filter((d) => d.g === filter);
    box.innerHTML = items.map((d) =>
      '<div class="duas-item">' +
        '<p>' + d.t + '</p>' +
        '<div class="duas-ref">' +
          '<span>' + d.sn + ' — الآية ' + AR(d.a) + '</span>' +
          '<button class="duas-open" type="button" data-s="' + d.s + '" data-a="' + d.a + '">في المصحف</button>' +
        '</div>' +
      '</div>').join('') || '<div class="rp-empty">لا يوجد في هذا الباب.</div>';
    box.querySelectorAll('.duas-open').forEach((b) => {
      b.onclick = () => openInMushaf(+b.dataset.s, +b.dataset.a);
    });
  }

  function open() {
    build();
    const ov = $('duas-overlay');
    if (!ov) return;
    ov.classList.add('open');
    document.documentElement.classList.add('duas-lock');
    renderList();
  }
  function close() {
    const ov = $('duas-overlay');
    if (ov) ov.classList.remove('open');
    document.documentElement.classList.remove('duas-lock');
  }

  function build() {
    if (built) return;
    built = true;
    const ov = document.createElement('div');
    ov.id = 'duas-overlay';
    ov.innerHTML =
      '<div id="duas-panel" role="dialog" aria-modal="true" aria-label="أدعية القرآن">' +
        '<div class="duas-head"><h3>أدعية القرآن</h3><button id="duas-close" type="button" aria-label="إغلاق">✕</button></div>' +
        '<div class="duas-body"><div class="duas-chips" id="duas-chips"></div><div id="duas-list"></div></div>' +
      '</div>';
    document.body.appendChild(ov);
    ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
    $('duas-close').onclick = close;
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && ov.classList.contains('open')) close(); });
    renderChips();
    renderList();
  }

  function mountCard() {
    const inner = document.querySelector('#page-home .page-inner');
    if (!inner || document.getElementById('duas-hero')) return;
    const el = document.createElement('div');
    el.className = 'card duas-hero';
    el.id = 'duas-hero';
    el.setAttribute('role', 'button');
    el.tabIndex = 0;
    el.setAttribute('aria-label', 'أدعية القرآن — افتح القائمة');
    el.innerHTML =
      '<div class="card-title"><span class="gold-dot"></span> أدعية القرآن</div>' +
      '<div class="duas-hero-sub">' + AR(D.length) + ' دعاءً من كتاب الله، مجمّعة في سبعة أبواب — للفرج والمغفرة والثبات.</div>' +
      '<div class="duas-hero-count">افتح القائمة ›</div>';
    el.onclick = open;
    el.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } };
    inner.appendChild(el);
  }

  function start() { mountCard(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  window.__openDuas = open;
})();
