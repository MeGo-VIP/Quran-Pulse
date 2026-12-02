/* نور الإيمان — v23: «استُمعت مؤخرًا» داخل الإعدادات
   يتذكّر كل سورة/قارئ شُغّلا مرة واحدة، ويعرض الحجم والتقدّم وزر تحميل لكل عنصر. */
(function () {
  const KEY = 'noor_recent_plays_v1';
  const SZ = 'noor_recent_sizes_v1';
  const MAX = 15;
  const $ = (id) => document.getElementById(id);
  const AR = (n) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
  const toast = (m) => { try { showToast(m); } catch (e) {} };
  const ld = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const sv = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  let sizes = ld(SZ, {}) || {};
  let list = ld(KEY, []) || [];
  let poll = null;

  function fmt(b) {
    if (!b) return '';
    const kb = b / 1024;
    if (kb < 1024) return AR(Math.round(kb)) + ' ك.ب';
    const mb = kb / 1024;
    if (mb < 1024) return (mb >= 10 ? AR(Math.round(mb)) : AR(mb.toFixed(1)).replace('.', '٫')) + ' م.ب';
    return AR((mb / 1024).toFixed(2)).replace('.', '٫') + ' ج.ب';
  }
  function ago(t) {
    const s = Math.max(0, (Date.now() - t) / 1000);
    if (s < 90) return 'الآن';
    const m = Math.round(s / 60);
    if (m < 60) return m <= 2 ? 'منذ دقيقتين' : (m <= 10 ? 'منذ ' + AR(m) + ' دقائق' : 'منذ ' + AR(m) + ' دقيقة');
    const h = Math.round(m / 60);
    if (h < 24) return h === 1 ? 'منذ ساعة' : (h === 2 ? 'منذ ساعتين' : (h <= 10 ? 'منذ ' + AR(h) + ' ساعات' : 'منذ ' + AR(h) + ' ساعة'));
    const d = Math.round(h / 24);
    if (d < 30) return d === 1 ? 'أمس' : (d === 2 ? 'منذ يومين' : (d <= 10 ? 'منذ ' + AR(d) + ' أيام' : 'منذ ' + AR(d) + ' يوماً'));
    return 'منذ ' + AR(Math.max(2, Math.round(d / 30))) + ' شهر';
  }
  function surahLabel(it) {
    if (it.n) return it.n;
    try { return SUWAR[it.s - 1].name; } catch (e) { return 'سورة ' + AR(it.s); }
  }
  function urlOf(it) {
    if (it.u) return it.u;
    return (it.sv || '').replace(/\/$/, '') + '/' + String(it.s).padStart(3, '0') + '.mp3';
  }
  // تصنيف السور: M = مكية، D = مدنية (من api.alquran.cloud — ٨٦ مكية و٢٨ مدنية)
  const MAKKI = 'MDDDDMMDDMMMDMMMMMMMMDMDMMMMMMMMDMMMMMMMMMMMMMDDDMMMMMDMDDDDDDDDDDMMMMMMMMMDMMMMMMMMMMMMMMMMMMMMMDDMMMMMMMMMMDMMMM';
  function typeOf(n) { return MAKKI[n - 1] === 'M' ? 'مكية' : 'مدنية'; }
  function cached(it) {
    try {
      if (typeof dlFind === 'function' && dlFind(urlOf(it))) return true;
      if (typeof dlMeta !== 'undefined' && dlMeta.some((d) => d.url === urlOf(it))) return true;
    } catch (e) {}
    return false;
  }
  function isSaved(it) {
    const u = urlOf(it);
    try { if (typeof dlFind === 'function' && dlFind(u)) return true; } catch (e) {}
    try { if (typeof dlMeta !== 'undefined' && dlMeta.some((d) => d.url === u)) return true; } catch (e) {}
    return false;
  }

  /* السجل: يُنادى من المشغّل عند بدء التشغيل */
  window.__logPlay = function (info) {
    if (!info || !info.surahId) return;
    const rec = {
      s: info.surahId,
      n: info.surahName || '',
      r: info.reciterUid || '',
      rn: info.reciterName || '',
      m: info.moshafIdx || 0,
      sv: info.server || '',
      u: info.url || '',
      t: Date.now()
    };
    list = (list || []).filter((x) => !(x.s === rec.s && x.r === rec.r));
    list.unshift(rec);
    if (list.length > MAX) list = list.slice(0, MAX);
    sv(KEY, list);
    if (document.getElementById('rp-card')) render();
  };

  /* زر تحميل عنصر واحد */
  async function download(it, btn, row) {
    const u = urlOf(it);
    if (isSaved(it)) { toast('السورة محفوظة بالفعل — تعمل دون إنترنت'); return; }
    if (typeof downloadSurahAudio !== 'function') { toast('التحميل غير متاح في هذا المتصفح'); return; }
    if (!navigator.onLine) { toast('لا يوجد اتصال — التحميل يحتاج إنترنت مرة واحدة'); return; }
    btn.classList.add('busy');
    btn.textContent = 'جارٍ التحميل…';
    row.classList.add('busy');
    startPoll();
    const ok = await downloadSurahAudio(it.r, it.m, it.s);
    btn.classList.remove('busy');
    row.classList.remove('busy');
    if (ok) {
      const rec = (typeof dlMeta !== 'undefined' && dlMeta.find((d) => d.url === u)) || null;
      if (rec && rec.size) { sizes[u] = rec.size; sv(SZ, sizes); }
      render();
      toast('تم الحفظ — السورة تعمل دون إنترنت');
    } else {
      btn.textContent = 'تحميل';
      toast('لم يكتمل التحميل — تحقّق من الاتصال والمساحة');
    }
    stopPollIfIdle();
  }

  function startPoll() {
    if (poll) return;
    poll = setInterval(paintProgress, 350);
  }
  function stopPollIfIdle() {
    let active = false;
    try { active = typeof dlActive !== 'undefined' && dlActive.size > 0; } catch (e) {}
    if (!active && poll) { clearInterval(poll); poll = null; }
  }
  function paintProgress() {
    const rows = document.querySelectorAll('#rp-card .rp-row');
    rows.forEach((row) => {
      const it = list.find((x) => urlOf(x) === row.dataset.u);
      if (!it) return;
      let e = null;
      try { e = typeof dlActive !== 'undefined' ? dlActive.get(row.dataset.u) : null; } catch (err) {}
      const bar = row.querySelector('.rp-bar > i');
      if (e) {
        row.classList.add('busy');
        const p = e.total ? Math.min(100, Math.round((e.received / e.total) * 100)) : 0;
        if (bar) bar.style.width = p + '%';
        const btn = row.querySelector('.rp-dl');
        if (btn) { btn.classList.add('busy'); btn.textContent = e.total ? AR(p) + '٪' : 'جارٍ التحميل…'; }
      } else if (row.classList.contains('busy')) {
        row.classList.remove('busy');
        const btn = row.querySelector('.rp-dl');
        if (btn && !btn.classList.contains('done')) { btn.classList.remove('busy'); btn.textContent = 'تحميل'; }
      }
    });
    stopPollIfIdle();
  }

  /* مقاس الملف عبر الشبكة (مرة واحدة لكل عنصر، ويُحفظ) */
  async function probe(it) {
    const u = urlOf(it);
    if (sizes[u] || !navigator.onLine) return;
    try {
      let n = 0;
      const h = await fetch(u, { method: 'HEAD' });
      if (h && h.ok) n = +(h.headers.get('content-length') || 0);
      if (!n) {
        const r = await fetch(u, { headers: { Range: 'bytes=0-1' } });
        const cr = (r && r.headers.get('content-range')) || '';
        const m = cr.match(/\/(\d+)\s*$/);
        if (m) n = +m[1];
      }
      if (n > 0) { sizes[u] = n; sv(SZ, sizes); paintSizes(); }
    } catch (e) {}
  }
  function paintSizes() {
    document.querySelectorAll('#rp-card .rp-row').forEach((row) => {
      const sp = row.querySelector('.rp-size');
      if (!sp) return;
      const u = row.dataset.u;
      if (cached({ u })) { const rec = (typeof dlMeta !== 'undefined' && dlMeta.find((d) => d.url === u)) || {}; sp.textContent = rec.size ? fmt(rec.size) : (sizes[u] ? fmt(sizes[u]) : ''); return; }
      sp.textContent = sizes[u] ? fmt(sizes[u]) : '';
    });
  }

  function play(it) {
    if (!navigator.onLine && !cached(it)) {
      toast('السورة غير محفوظة على جهازك — تحتاج اتصالاً للتشغيل، أو حمّلها أولاً');
      return;
    }
    try {
      const idx = state.reciters.findIndex((x) => x.uid === it.r);
      if (idx < 0) { toast('القارئ غير متاح — افتح تبويب الاستماع'); return; }
      const si = SUWAR.findIndex((s) => s.id === it.s);
      if (si < 0) return;
      state.reciterIdx = idx;
      state.recitationIdx = it.m || 0;
      state.surahIdx = si;
      if (window.switchTab) window.switchTab('listen');
      if (window.updateUI) window.updateUI();
      setTimeout(() => { try { safePlay(); } catch (e) {} }, 120);
    } catch (e) {}
  }

  function render() {
    const card = $('rp-card');
    if (!card) return;
    if (!list.length) {
      card.innerHTML = '<div class="rp-empty">لم تُشغّل أي سورة بعد.<br>شغّل سورة مرة واحدة وسنجهّز لك هنا زر تحميلها للاستماع دون إنترنت.</div>';
      return;
    }
    card.innerHTML = list.map((it) => {
      const u = urlOf(it);
      const saved = cached(it);
      const sz = saved ? ((typeof dlMeta !== 'undefined' && (dlMeta.find((d) => d.url === u) || {}).size) || sizes[u]) : sizes[u];
      const size = sz ? fmt(sz) : '';
      const tp = typeOf(it.s);
      return '<div class="rp-row" data-u="' + u + '">' +
        '<div class="rp-info" role="button" tabindex="0" data-play="1" aria-label="تشغيل ' + surahLabel(it) + '">' +
          '<div class="rp-name"><span class="rp-dot"></span>' + surahLabel(it) +
            '<span class="rp-type ' + (tp === 'مكية' ? 'makki' : 'madani') + '">' + tp + '</span></div>' +
          '<div class="rp-meta">' + (it.rn || 'قارئ') + ' · ' + ago(it.t) + (size ? ' · ' + size : '') + '</div>' +
        '</div>' +
        '<div class="rp-act">' +
          '<button class="rp-play" type="button" data-play-btn="1" aria-label="تشغيل"><svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.53.85l10-6.5a1 1 0 0 0 0-1.7l-10-6.5A1 1 0 0 0 8 5.5z"/></svg></button>' +
          '<button class="rp-dl' + (saved ? ' done' : '') + '" type="button" data-dl="1"' + (saved ? ' disabled' : '') + '>' + (saved ? 'محفوظة ✓' : 'تحميل') + '</button>' +
          '<button class="rp-x" type="button" data-x="1" aria-label="إزالة من القائمة">✕</button>' +
        '</div>' +
        '<div class="rp-bar"><i></i></div>' +
      '</div>';
    }).join('') + '<div class="rp-foot"><button class="btn-ghost" id="rp-dl-all" type="button">تحميل كل غير المحمّل</button></div>';

    card.querySelectorAll('.rp-row').forEach((row) => {
      const it = list.find((x) => urlOf(x) === row.dataset.u);
      if (!it) return;
      row.querySelector('[data-play]').addEventListener('click', () => play(it));
      row.querySelector('[data-play]').addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(it); } });
      row.querySelector('[data-play-btn]').addEventListener('click', () => play(it));
      row.querySelector('[data-dl]').addEventListener('click', (e) => {
        const b = e.currentTarget;
        if (b.classList.contains('done')) return;
        download(it, b, row);
      });
      row.querySelector('[data-x]').addEventListener('click', () => {
        list = list.filter((x) => urlOf(x) !== row.dataset.u);
        sv(KEY, list); render();
      });
      if (!isSaved(it) && !sizes[row.dataset.u]) probe(it);
    });
    const all = $('rp-dl-all');
    if (all) all.addEventListener('click', downloadAll);
  }

  async function downloadAll() {
    if (!navigator.onLine) { toast('لا يوجد اتصال — التحميل يحتاج إنترنت'); return; }
    const pending = list.filter((it) => !isSaved(it));
    if (!pending.length) { toast('كل ما في القائمة محفوظ بالفعل'); return; }
    const btn = $('rp-dl-all');
    if (btn) { btn.disabled = true; btn.textContent = 'جارٍ التحميل…'; }
    let ok = 0;
    for (const it of pending) {
      if (typeof downloadSurahAudio !== 'function') break;
      startPoll();
      // eslint-disable-next-line no-await-in-loop
      const done = await downloadSurahAudio(it.r, it.m, it.s);
      if (done) ok++;
    }
    stopPollIfIdle();
    render();
    toast(ok ? ('تم حفظ ' + AR(ok) + ' سورة للاستماع دون إنترنت') : 'لم يكتمل التحميل');
  }

  function mount() {
    const body = document.querySelector('#settings-panel .settings-body');
    if (!body || document.getElementById('set-recent-sec')) return;
    const sec = document.createElement('section');
    sec.className = 'set-sec';
    sec.id = 'set-recent-sec';
    sec.innerHTML = '<h4 class="set-h">استُمعت مؤخرًا</h4><div class="set-card" id="rp-card"></div>';
    const secs = Array.prototype.slice.call(body.querySelectorAll('.set-sec'));
    const anchor = secs[2];
    body.insertBefore(sec, anchor ? anchor.nextSibling : null);
    render();
  }

  function start() {
    mount();
    const toggle = $('settings-toggle');
    if (toggle) toggle.addEventListener('click', () => setTimeout(() => { mount(); render(); }, 60));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
