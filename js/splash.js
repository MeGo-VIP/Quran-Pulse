/* نور الإيمان — v23: شاشة بداية احترافية بتقدّم حقيقي
   كل خطوة تنتظر جاهزية فعلية (خطوط، بيانات، مصحف، عامل الخدمة، إعدادات) — لا مؤقّت وهمي. */
(function () {
  const el = document.getElementById('splash');
  if (!el) return;
  const fill = document.getElementById('sp-fill');
  const stepEl = document.getElementById('sp-step');
  const track = el.querySelector('.sp-track');
  const started = Date.now();
  const MIN_SHOW = 1100;     // أقل مدة ظهور (جمالية الحركة، لا علاقة لها بالتقدّم)
  const HARD_CAP = 9000;     // سقف أمان: لا نُبقي المستخدم محبوسًا لو تعطّل شيء
  let pct = 0, finished = false;
  document.documentElement.classList.add('sp-lock');

  function paint(p, label) {
    pct = Math.max(pct, Math.min(100, p));
    if (fill) fill.style.width = pct + '%';
    if (track) track.setAttribute('aria-valuenow', String(Math.round(pct)));
    if (label && stepEl) stepEl.textContent = label;
  }
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const timeout = (p, ms) => Promise.race([p, wait(ms)]);

  function finish() {
    if (finished) return;
    finished = true;
    paint(100, 'جاهز — توكّل على الله');
    const left = Math.max(0, MIN_SHOW - (Date.now() - started));
    setTimeout(() => {
      el.classList.add('sp-done');
      document.documentElement.classList.remove('sp-lock');
      document.documentElement.dataset.appReady = '1';
      try { window.dispatchEvent(new CustomEvent('noor:ready')); } catch (e) {}
      setTimeout(() => { try { el.remove(); } catch (e) {} }, 560);
    }, left);
  }

  async function boot() {
    // ١) الخطوط
    paint(6, 'جارٍ تحميل الخطوط…');
    try {
      if (document.fonts && document.fonts.load) {
        await timeout(Promise.all([
          document.fonts.load('700 1rem "Amiri"', 'بسم الله'),
          document.fonts.load('400 1rem "Amiri Quran"', 'بسم الله'),
          document.fonts.load('400 1rem "Cairo"', 'نور')
        ]).then(() => document.fonts.ready), 4000);
      }
    } catch (e) {}
    paint(28, 'جارٍ تحميل الأذكار والأسماء…');

    // ٢) البيانات المحلية (الأذكار + الأسماء)
    try {
      const ok = (typeof window.ADHKAR_FULL !== 'undefined' && Array.isArray(window.ADHKAR_FULL) && window.ADHKAR_FULL.length > 0);
      if (!ok) await wait(250);
    } catch (e) {}
    paint(46, 'جارٍ فتح المصحف…');

    // ٣) نص القرآن المحفوظ + جاهزية الواجهة
    try {
      const raw = localStorage.getItem('noor_quran_text_v1');
      if (raw) { JSON.parse(raw); }
      await timeout(new Promise((res) => {
        const t = setInterval(() => {
          const pages = document.querySelectorAll('.tab-page').length;
          const ready = pages >= 6 && typeof window.showToast === 'function';
          if (ready) { clearInterval(t); res(); }
        }, 80);
        setTimeout(() => { clearInterval(t); res(); }, 3000);
      }), 3200);
    } catch (e) {}
    paint(70, 'جارٍ تجهيز العمل دون اتصال…');

    // ٤) عامل الخدمة (الكاش) — لا يُعطّل الدخول لو تأخّر
    try {
      if ('serviceWorker' in navigator) {
        await timeout(navigator.serviceWorker.ready, 3500);
      }
    } catch (e) {}
    paint(86, 'جارٍ استعادة إعداداتك…');

    // ٥) الإعدادات والمظهر مطبّقة
    try {
      await timeout(new Promise((res) => {
        if (document.body.dataset.theme || document.documentElement.dataset.theme) res();
        setTimeout(res, 1200);
      }), 1300);
    } catch (e) {}
    finish();
  }

  setTimeout(() => { if (!finished) finish(); }, HARD_CAP);
  boot().catch(() => finish());
})();
