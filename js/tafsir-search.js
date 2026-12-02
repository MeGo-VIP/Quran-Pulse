    /* ══════════ v4: تفسير دائم + بحث + قبلة + تحفيظ + مشاركة صورة + مؤقت/سرعة + علامات + تحميل الآيات ══════════ */
    var tafsirStore = {};
    function loadTafsirStore() { try { tafsirStore = JSON.parse(localStorage.getItem('noor_tafsir_store') || '{}'); } catch(e) { tafsirStore = {}; } }
    function saveTafsirStore() {
      try { localStorage.setItem('noor_tafsir_store', JSON.stringify(tafsirStore)); }
      catch(e) { try { localStorage.removeItem('noor_tafsir_store'); tafsirStore = {}; } catch(e2){} }
    }
    loadTafsirStore();

    async function prefetchSurahTafsir(surahId) {
      try {
        const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahId}/ar.muyassar`);
        if (!res.ok) return;
        const json = await res.json();
        const srcName = (json.data.edition && json.data.edition.name) || 'التفسير الميسّر';
        json.data.ayahs.forEach(a => { tafsirStore[`ar.muyassar:${surahId}:${a.numberInSurah}`] = { text: (a.text || '').trim(), srcName }; });
        saveTafsirStore();
      } catch(e){}
    }

    /* ── البحث في القرآن ── */
    async function jumpToAyah(surahId, ayahNo, stay) {
      if (!stay) switchTab('listen');
      state.ayahAutoLoaded = true;
      switchMode('ayah');
      for (let w = 0; w < 60 && !($('ayah-reciter-select').value); w++) await new Promise(r => setTimeout(r, 250));
      if (!$('ayah-reciter-select').value) { showToast('تعذر تحميل قائمة القراء، تحقق من الاتصال'); return; }
      state.ayahSurahIdx = surahId - 1;
      const sel = $('ayah-surah-select');
      if (sel) sel.value = state.ayahSurahIdx;
      state.ayahData = null;
      await loadAyahSurah();
      if (state.ayahData && ayahNo >= 1 && ayahNo <= state.ayahData.ayahs.length) {
        state.ayahIdx = ayahNo - 1;
        playCurrentAyah();
      }
    }
    async function quranSearch() {
      const q = $('quran-search-input').value.trim();
      const box = $('quran-search-results');
      if (q.length < 2) { showToast('اكتب كلمتين على الأقل للبحث'); return; }
      box.innerHTML = '<div class="tafsir-loading" style="padding:10px;"><span class="spinner"></span> جاري البحث...</div>';
      try {
        let json = null;
        try { json = await window.__localSearch(q); } catch(e) { json = null; }
        if (!json) {
          const res = await fetch('https://api.alquran.cloud/v1/search/' + encodeURIComponent(q) + '/all/quran-uthmani');
          if (!res.ok) throw new Error('HTTP ' + res.status);
          json = await res.json();
        }
        let matches = (json.data && json.data.matches) || [];
        const _fs = $('qs-surah') && $('qs-surah').value ? +$('qs-surah').value : 0;
        if (_fs) matches = matches.filter(m => m.surah && m.surah.number === _fs);
        if (!matches.length) { box.innerHTML = '<div class="empty-state"><span>لا نتائج مطابقة — جرّب كتابة الكلمة بدون تشكيل</span></div>'; return; }
        box.innerHTML = '';
        matches.slice(0, 20).forEach(m => {
          const d = document.createElement('div');
          d.className = 'quran-result';
          d.setAttribute('role', 'button');
          d.tabIndex = 0;
          const surahName = (m.surah.name || '').replace('سُورَةُ ', 'سورة ');
          const _hi = (window.__qsHi ? window.__qsHi(m.text, q) : m.text);
          let _pg = 0;
          try { _pg = window.mkPageOf ? window.mkPageOf(m.surah.number, m.numberInSurah) : 0; } catch(e) { _pg = 0; }
          const _ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
          d.className = 'quran-result qs-card';
          d.innerHTML = '<div class="qs-card-top"><span class="qs-badge">' + (String(surahName).indexOf('سورة')===0?surahName:'سورة '+surahName) + '</span>'
            + '<span class="qs-badge">آية ' + _ar(m.numberInSurah) + '</span>'
            + (_pg ? '<span class="qs-badge qs-pg">صفحة ' + _ar(_pg) + '</span>' : '') + '</div>'
            + '<div class="quran-result-text">' + _hi + '</div>';
          const go = () => {
            if (_pg && window.__openMushafAt) { window.__openMushafAt(m.surah.number, m.numberInSurah); }
            else { jumpToAyah(m.surah.number, m.numberInSurah); }
          };
          d.onclick = go;
          d.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
          box.appendChild(d);
        });
        const more = document.createElement('div');
        more.className = 'quran-result-meta';
        more.style.textAlign = 'center';
        more.innerText = `عرض ${Math.min(20, matches.length)} من ${json.data.count || matches.length} نتيجة`;
        box.appendChild(more);
      } catch(e) {
        box.innerHTML = '<div class="empty-state"><span>تعذّر البحث — تحقق من الاتصال بالإنترنت</span></div>';
      }
    }
    $('quran-search-btn').onclick = quranSearch;
    $('quran-search-input').onkeydown = (e) => { if (e.key === 'Enter') quranSearch(); };

    /* ── القبلة ── */
    function qiblaBearing(lat, lng) {
      const ka = 21.422487 * Math.PI / 180, la = lat * Math.PI / 180;
      const dLng = (39.826206 - lng) * Math.PI / 180;
      const y = Math.sin(dLng);
      const x = Math.cos(la) * Math.tan(ka) - Math.sin(la) * Math.cos(dLng);
      return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
    }
    function showStaticQibla(b, why) {
      const needle = $('qibla-needle');
      if (needle) needle.style.transform = `rotate(${b.toFixed(1)}deg)`;
      $('qibla-info').innerText = why + ' — اتجاه القبلة من موقعك: ' + Math.round(b) + '° من الشمال الحقيقي. السهم الذهبي يشير إليها عندما يكون حرف «ش» للأعلى.';
    }
    async function startQibla() {
      const info = $('qibla-info');
      let lat, lng;
      try { const c = JSON.parse(localStorage.getItem('noor_last_coords') || 'null'); if (c && c.lat != null) { lat = c.lat; lng = c.lng; } } catch(e){}
      if (lat == null) {
        if (!navigator.geolocation) { info.innerText = 'المتصفح لا يدعم تحديد الموقع — حدد مدينتك من الإعدادات وشغّل المواقيت أولاً'; return; }
        info.innerText = 'جاري تحديد موقعك...';
        try {
          const pos = await new Promise((res, rej) => navigator.geolocation.getCurrentPosition(res, rej, { timeout: 10000 }));
          lat = pos.coords.latitude; lng = pos.coords.longitude;
          try { localStorage.setItem('noor_last_coords', JSON.stringify({ lat, lng })); } catch(e){}
        } catch(e) { info.innerText = 'تعذّر تحديد الموقع — فعّل خدمة الموقع، أو افتح تبويب المواقيت أولاً ليُحفظ موقعك'; return; }
      }
      const b = qiblaBearing(lat, lng);
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        try {
          const r = await DeviceOrientationEvent.requestPermission();
          if (r !== 'granted') { showStaticQibla(b, 'لم يُسمح بالوصول إلى حساس الاتجاه'); return; }
        } catch(e) { showStaticQibla(b, 'تعذّر الوصول إلى حساس الاتجاه'); return; }
      }
      let got = false;
      const handler = (e) => {
        let h = null;
        if (e.webkitCompassHeading != null) h = e.webkitCompassHeading;
        else if (e.alpha != null) h = (360 - e.alpha) % 360;
        if (h == null) return;
        if (!got) { got = true; }
        const needle = $('qibla-needle');
        if (needle) needle.style.transform = `rotate(${(b - h).toFixed(1)}deg)`;
        const north = $('qibla-north');
        if (north) north.style.transform = `rotate(${(-h).toFixed(1)}deg)`;
        info.innerText = `اتجاه القبلة: ${Math.round(b)}° — أدر هاتفك حتى يشير السهم الذهبي للأعلى تماماً`;
      };
      window.addEventListener('deviceorientationabsolute', handler, true);
      window.addEventListener('deviceorientation', handler, true);
      info.innerText = 'حرّك الهاتف على شكل الرقم 8 لمعايرة البوصلة...';
      setTimeout(() => { if (!got) showStaticQibla(b, 'لا يستجيب حساس البوصلة في هذا الجهاز'); }, 3000);
    }
    $('qibla-start').onclick = startQibla;

    /* ── التحفيظ ── */
    function sleepMs(ms) { return new Promise(r => setTimeout(r, ms)); }
    function waitAyahEnd(a) {
      return new Promise(res => {
        const iv = setInterval(() => {
          if (!state.memorizing) { clearInterval(iv); res(); return; }
          if (a && a.endMs != null) { if (audioEl.currentTime * 1000 >= a.endMs - 60) { clearInterval(iv); res(); } }
          else if (audioEl.ended) { clearInterval(iv); res(); }
        }, 250);
      });
    }
    async function startMemorize() {
      if (state.memorizing) return;
      if (!state.ayahData) await loadAyahSurah();
      if (!state.ayahData || !state.ayahData.ayahs.length) { showToast('اختر قارئاً وسورة وانتظر تحميل الآيات أولاً'); return; }
      const total = state.ayahData.ayahs.length;
      const f = Math.min(Math.max(1, +$('mem-from').value || 1), total);
      const t = Math.min(Math.max(f, +$('mem-to').value || f), total);
      const repeat = Math.min(Math.max(1, +$('mem-repeat').value || 3), 50);
      const pause = Math.min(Math.max(0, +$('mem-pause').value || 3), 60);
      state.memorizing = true;
      $('mem-stop').classList.remove('hidden');
      $('mem-start').classList.add('hidden');
      for (let r = 1; r <= repeat && state.memorizing; r++) {
        for (let i = f; i <= t && state.memorizing; i++) {
          $('mem-status').innerText = 'التكرار ' + arDigits(r) + ' من ' + arDigits(repeat) + ' — آية ' + arDigits(i) + ' من ' + arDigits(t);
          state.ayahIdx = i - 1;
          playCurrentAyah();
          await waitAyahEnd(state.ayahData.ayahs[i - 1]);
          if (!state.memorizing) break;
          audioEl.pause();
          await sleepMs(pause * 1000);
        }
      }
      state.memorizing = false;
      $('mem-stop').classList.add('hidden');
      $('mem-start').classList.remove('hidden');
      $('mem-status').innerText = '';
      showToast('انتهت جلسة التحفيظ، تقبل الله منك');
    }
    $('mem-start').onclick = startMemorize;
    $('mem-stop').onclick = () => { state.memorizing = false; audioEl.pause(); };
    $('mem-hide').onchange = (e) => {
      $('ayah-text-box').classList.toggle('hide-text', e.target.checked);
      document.querySelectorAll('#ayah-text-box .ayah-line').forEach(l => l.classList.remove('revealed'));
    };
    $('ayah-text-box').addEventListener('click', (e) => {
      if (!$('ayah-text-box').classList.contains('hide-text')) return;
      const l = e.target.closest('.ayah-line');
      if (l) l.classList.toggle('revealed');
    });

    /* ── v22: صندوق الآية ينتقل لعمود العرض الواسع على الشاشات الكبيرة ── */
    const mqWide = window.matchMedia('(min-width: 900px)');
    function placeAyahBox() {
      const box = $('ayah-text-box'), card = $('ayah-stage-card');
      const player = $('player'), seeker = $('seeker-container');
      if (!box || !card || !player) return;
      const wide = mqWide.matches && state.mode === 'ayah';
      if (wide) { if (box.parentElement !== card) card.appendChild(box); }
      else if (box.parentElement !== player) { player.insertBefore(box, seeker); }
    }
    window.__placeAyahBox = placeAyahBox;
    if (mqWide.addEventListener) mqWide.addEventListener('change', placeAyahBox);
    else if (mqWide.addListener) mqWide.addListener(placeAyahBox);
    placeAyahBox();

    /* ══════════ v22: مشاركة الآية كصورة (تعمل دون إنترنت) ══════════ */
    const SC_DIMS = { square: [1080, 1080], story: [1080, 1920] };
    const scState = { ratio: 'square', blob: null, url: '', text: '', surahName: '', ayahNum: 0 };

    function scRound(ctx, x, y, w, h, r) {
      ctx.beginPath();
      if (ctx.roundRect) { ctx.roundRect(x, y, w, h, r); return; }
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }

    /* شبكة النجمة الثمانية — نفس هوية الغلاف */
    function scLattice(ctx, W, H, tile, alpha, lw) {
      ctx.save();
      ctx.strokeStyle = 'rgba(212,175,55,' + alpha + ')';
      ctx.lineWidth = lw;
      const h = tile * 0.30;
      for (let cy = tile / 2; cy < H + tile; cy += tile) {
        for (let cx = tile / 2; cx < W + tile; cx += tile) {
          ctx.strokeRect(cx - h, cy - h, h * 2, h * 2);
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.PI / 4);
          ctx.strokeRect(-h, -h, h * 2, h * 2);
          ctx.restore();
        }
      }
      ctx.restore();
    }

    function scEmblem(ctx, cx, cy, r, stroke) {
      ctx.save();
      ctx.strokeStyle = stroke; ctx.lineWidth = Math.max(2, r * 0.075); ctx.lineJoin = 'round';
      const h = r * 0.78;
      ctx.strokeRect(cx - h, cy - h, h * 2, h * 2);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.PI / 4); ctx.strokeRect(-h, -h, h * 2, h * 2); ctx.restore();
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.34, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.1, 0, Math.PI * 2);
      ctx.fillStyle = '#f2d777'; ctx.fill();
      ctx.restore();
    }

    function scWrap(ctx, text, maxW) {
      const words = String(text).replace(/\s+/g, ' ').trim().split(' ');
      const lines = []; let cur = '';
      words.forEach(function (w) {
        const test = cur ? cur + ' ' + w : w;
        if (cur && ctx.measureText(test).width > maxW) { lines.push(cur); cur = w; }
        else cur = test;
      });
      if (cur) lines.push(cur);
      return lines;
    }

    async function scFontsReady() {
      if (!document.fonts || !document.fonts.load) return;
      try {
        await Promise.race([
          Promise.all([
            document.fonts.load('400 80px "Amiri Quran"'),
            document.fonts.load('400 80px Amiri'),
            document.fonts.load('700 40px Cairo')
          ]),
          new Promise(function (r) { setTimeout(r, 1800); })
        ]);
      } catch (e) {}
    }

    async function scBuild(ratio) {
      await scFontsReady();
      const dims = SC_DIMS[ratio] || SC_DIMS.square;
      const W = dims[0], H = dims[1];
      const cvs = document.createElement('canvas');
      cvs.width = W; cvs.height = H;
      const ctx = cvs.getContext('2d');

      /* خلفية بنّية متدرجة + شبكة هندسية + هالة ذهبية */
      const bg = ctx.createRadialGradient(W / 2, H * 0.30, W * 0.04, W / 2, H * 0.45, Math.max(W, H) * 0.85);
      bg.addColorStop(0, '#5e3a16'); bg.addColorStop(0.48, '#36200c'); bg.addColorStop(1, '#120a04');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      scLattice(ctx, W, H, W / 11, 0.11, Math.max(1, W / 900));
      const halo = ctx.createRadialGradient(W / 2, H * 0.15, W * 0.02, W / 2, H * 0.15, W * 0.55);
      halo.addColorStop(0, 'rgba(240,207,106,0.18)'); halo.addColorStop(1, 'rgba(240,207,106,0)');
      ctx.fillStyle = halo; ctx.fillRect(0, 0, W, H);

      /* إطار ذهبي مزدوج */
      ctx.strokeStyle = 'rgba(212,175,55,0.60)'; ctx.lineWidth = W * 0.004;
      scRound(ctx, W * 0.042, H * 0.026, W * 0.916, H * 0.948, W * 0.05); ctx.stroke();
      ctx.strokeStyle = 'rgba(212,175,55,0.22)'; ctx.lineWidth = W * 0.0018;
      scRound(ctx, W * 0.058, H * 0.036, W * 0.884, H * 0.928, W * 0.04); ctx.stroke();

      /* الشعار أعلى البطاقة */
      scEmblem(ctx, W / 2, H * 0.105, W * 0.072, 'rgba(216,179,63,0.9)');

      /* نص الآية بخط المصحف، مع تصغير تلقائي حتى يدخل كله */
      const maxW = W * 0.78;
      const areaTop = H * 0.175, areaBottom = H * 0.735;
      const areaH = areaBottom - areaTop;
      let size = W * 0.095;
      const minSize = W * 0.036;
      let lines = [], lh = 0;
      for (let attempt = 0; attempt < 7; attempt++) {
        ctx.font = size + 'px "Amiri Quran","Amiri",serif';
        lines = scWrap(ctx, scState.text, maxW);
        lh = size * 1.78;
        const fits = lines.length * lh <= areaH;
        /* نتجنّب سطراً أخيراً بكلمة واحدة (شكل غير متوازن) */
        const lastWords = lines.length > 1 ? lines[lines.length - 1].trim().split(/\s+/).length : 2;
        if (fits && lastWords > 1) break;
        if (size <= minSize) { size = minSize; ctx.font = size + 'px "Amiri Quran","Amiri",serif'; lines = scWrap(ctx, scState.text, maxW); lh = size * 1.78; break; }
        size = Math.max(minSize, size * 0.92);
      }
      const blockH = lines.length * lh;
      let y = areaTop + (areaH - blockH) / 2 + lh / 2;
      ctx.direction = 'rtl'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#f9efd8';
      ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = W * 0.012;
      lines.forEach(function (l) { ctx.fillText(l, W / 2, y); y += lh; });
      ctx.shadowBlur = 0;

      /* فاصل ذهبي + اسم السورة ورقم الآية */
      const sepY = H * 0.785;
      ctx.strokeStyle = 'rgba(212,175,55,0.45)'; ctx.lineWidth = Math.max(1.2, W * 0.0016);
      ctx.beginPath(); ctx.moveTo(W * 0.30, sepY); ctx.lineTo(W * 0.455, sepY); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W * 0.545, sepY); ctx.lineTo(W * 0.70, sepY); ctx.stroke();
      ctx.save(); ctx.translate(W / 2, sepY); ctx.rotate(Math.PI / 4);
      ctx.fillStyle = 'rgba(216,179,63,0.85)'; ctx.fillRect(-W * 0.008, -W * 0.008, W * 0.016, W * 0.016);
      ctx.restore();

      ctx.textAlign = 'center'; ctx.direction = 'rtl';
      ctx.fillStyle = '#e6c463';
      ctx.font = '700 ' + Math.round(W * 0.036) + 'px Cairo, "Noto Kufi Arabic", sans-serif';
      ctx.fillText('سورة ' + scState.surahName + ' — الآية ' + arDigits(scState.ayahNum), W / 2, H * 0.828);

      /* اسم التطبيق + التوقيع أسفل البطاقة */
      ctx.fillStyle = '#f0dcae';
      ctx.font = '700 ' + Math.round(W * 0.040) + 'px "Amiri","Cairo",serif';
      ctx.fillText('نور الإيمان', W / 2, H * 0.888);

      /* سطر التوقيع: الاسم اللاتيني يساراً والعربي يميناً (نفس ترتيب الغلاف) */
      const latinFont = Math.round(W * 0.024) + 'px "Cairo","DejaVu Sans",sans-serif';
      const arabFont = '700 ' + Math.round(W * 0.026) + 'px "Cairo","Noto Kufi Arabic",sans-serif';
      ctx.font = latinFont; const lw = ctx.measureText('MeGo Mohmed').width;
      ctx.font = arabFont; const aw = ctx.measureText('محمد ميجو').width;
      const gap = W * 0.016, barW = W * 0.010;
      const totalW = lw + gap * 2 + barW + aw;
      const x0 = W / 2 - totalW / 2;
      const creditY = H * 0.932;
      ctx.textAlign = 'left'; ctx.direction = 'ltr';
      ctx.fillStyle = 'rgba(200,181,138,0.92)'; ctx.font = latinFont;
      ctx.fillText('MeGo Mohmed', x0, creditY);
      ctx.fillStyle = 'rgba(212,175,55,0.55)';
      ctx.fillText('|', x0 + lw + gap, creditY);
      ctx.textAlign = 'right'; ctx.direction = 'rtl';
      ctx.fillStyle = 'rgba(200,181,138,0.92)'; ctx.font = arabFont;
      ctx.fillText('محمد ميجو', x0 + lw + gap * 2 + barW + aw, creditY);
      ctx.textAlign = 'center'; ctx.direction = 'rtl';
      return cvs;
    }

    function scSyncChips() {
      document.querySelectorAll('#share-card-overlay .sc-chip').forEach(function (b) {
        b.classList.toggle('on', b.dataset.ratio === scState.ratio);
      });
    }

    async function scRender() {
      const note = $('sc-note');
      if (note) note.innerText = 'جارٍ تجهيز الصورة...';
      try {
        const cvs = await scBuild(scState.ratio);
        const blob = await new Promise(function (res) { cvs.toBlob(res, 'image/png'); });
        if (!blob) throw new Error('empty');
        if (scState.url) URL.revokeObjectURL(scState.url);
        scState.blob = blob;
        scState.url = URL.createObjectURL(blob);
        $('sc-preview').src = scState.url;
        if (note) note.innerText = (scState.ratio === 'story' ? 'ستوري ١٠٨٠×١٩٢٠' : 'مربع ١٠٨٠×١٠٨٠') + ' — الصورة تُصنع على جهازك وتعمل دون إنترنت.';
      } catch (e) {
        if (note) note.innerText = 'تعذّر تجهيز الصورة، حاول مرة أخرى.';
        showToast('تعذّر إنشاء الصورة');
      }
    }

    function scDownload() {
      if (!scState.blob) { showToast('الصورة لسه بتتجهز'); return; }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(scState.blob);
      a.download = 'آية-' + scState.surahName + '-' + scState.ayahNum + '.png';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
      showToast('تم حفظ الصورة على جهازك');
    }

    async function scShare() {
      if (!scState.blob) { showToast('الصورة لسه بتتجهز'); return; }
      const file = new File([scState.blob], 'ayah.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: 'آية من القرآن الكريم', text: 'سورة ' + scState.surahName + ' — الآية ' + arDigits(scState.ayahNum) });
          return;
        } catch (e) {
          if (e && e.name === 'AbortError') return;
        }
      }
      scDownload();
    }

    function scClose() { const ov = $('share-card-overlay'); if (ov) ov.classList.remove('open'); }

    function buildShareCardUI() {
      if ($('share-card-overlay')) return;
      const ov = document.createElement('div');
      ov.id = 'share-card-overlay';
      ov.setAttribute('role', 'dialog');
      ov.setAttribute('aria-modal', 'true');
      ov.setAttribute('aria-label', 'مشاركة الآية كصورة');
      ov.innerHTML =
        '<div class="sc-panel">' +
          '<div class="sc-head"><span class="sc-title">مشاركة الآية كصورة</span><button class="sc-close" id="sc-close" type="button" aria-label="إغلاق">✕</button></div>' +
          '<div class="sc-preview-wrap"><img id="sc-preview" alt="معاينة صورة الآية"></div>' +
          '<div class="sc-chips">' +
            '<button class="sc-chip on" type="button" data-ratio="square">مربع ١:١</button>' +
            '<button class="sc-chip" type="button" data-ratio="story">ستوري ٩:١٦</button>' +
          '</div>' +
          '<div class="sc-actions"><button id="sc-share" type="button">مشاركة</button><button id="sc-download" type="button">تحميل الصورة</button></div>' +
          '<div class="sc-note" id="sc-note">الصورة تُصنع على جهازك وتعمل دون إنترنت.</div>' +
        '</div>';
      document.body.appendChild(ov);
      ov.addEventListener('click', function (e) { if (e.target === ov) scClose(); });
      $('sc-close').onclick = scClose;
      $('sc-share').onclick = scShare;
      $('sc-download').onclick = scDownload;
      ov.querySelectorAll('.sc-chip').forEach(function (b) {
        b.onclick = function () {
          if (scState.ratio === b.dataset.ratio) return;
          scState.ratio = b.dataset.ratio; scSyncChips(); scRender();
        };
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && ov.classList.contains('open')) scClose();
      });
    }

    function openShareCard() {
      const ref = currentAyahRef();
      const a = state.ayahData && state.ayahData.ayahs[state.ayahIdx];
      if (!ref || !a) { showToast('اختر آية من وضع آية بآية أولاً'); return; }
      const txt = (a.text || '').trim();
      scState.text = txt || ('الآية ' + arDigits(a.numberInSurah));
      scState.surahName = (SUWAR[ref.surah - 1] || {}).name || '';
      scState.ayahNum = ref.ayah;
      scState.ratio = 'square';
      buildShareCardUI();
      scSyncChips();
      $('share-card-overlay').classList.add('open');
      scRender();
    }

    $('btn-ayah-share').onclick = openShareCard;
    if ($('btn-ayah-share-stage')) $('btn-ayah-share-stage').onclick = openShareCard;

    /* ── مؤقت النوم (٥/١٠/١٥/٣٠/٦٠ دقيقة أو آخر السورة) ── */
    const arN=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
    /* صيغة عربية سليمة للدقائق: دقيقة واحدة / دقيقتين / ٣–١٠ دقائق / ١١+ دقيقة */
    const arMinuteLabel=function(n){
      n=Math.round(n);
      if(n===1) return 'دقيقة واحدة';
      if(n===2) return 'دقيقتين';
      if(n>=3 && n<=10) return arN(n)+' دقائق';
      return arN(n)+' دقيقة';
    };
    let sleepTimer=null, sleepTick=null, sleepEndAt=0, sleepAtSurahEnd=false;
    const sleepLeftEl=()=>$('sleep-left');
    function sleepClear(){
      if(sleepTimer){ clearTimeout(sleepTimer); sleepTimer=null; }
      if(sleepTick){ clearInterval(sleepTick); sleepTick=null; }
      sleepEndAt=0; sleepAtSurahEnd=false;
      const l=sleepLeftEl(); if(l){ l.classList.add('hidden'); l.textContent=''; }
      if($('sleep-select')) $('sleep-select').value='0';
    }
    function sleepStop(msg){
      try{ audioEl.pause(); }catch(e){}
      sleepClear();
      showToast(msg||'توقف التشغيل — انتهى مؤقت النوم، تصبح على خير');
    }
    function sleepStart(min){
      sleepClear();
      if(!min||min<=0) return;
      sleepEndAt=Date.now()+Math.round(min*60000);
      sleepTimer=setTimeout(function(){ sleepStop('توقف التشغيل — انتهى مؤقت النوم، تصبح على خير'); }, Math.max(400, sleepEndAt-Date.now()));
      const upd=function(){
        const l=sleepLeftEl(); if(!l) return;
        const left=Math.max(0,sleepEndAt-Date.now());
        const m=Math.floor(left/60000), sec=Math.floor((left%60000)/1000);
        l.textContent='مؤقت النوم: '+arN(m)+':'+(sec<10?'٠':'')+arN(sec);
        l.classList.remove('hidden');
      };
      upd(); sleepTick=setInterval(upd,1000);
      if($('sleep-select')) $('sleep-select').value=String(min);
      showToast('سيتوقف التشغيل بعد '+arMinuteLabel(min));
    }
    function sleepEndSurah(){
      sleepClear();
      sleepAtSurahEnd=true;
      if($('sleep-select')) $('sleep-select').value='end';
      const l=sleepLeftEl(); if(l){ l.textContent='مؤقت النوم: آخر السورة'; l.classList.remove('hidden'); }
      showToast('سيتوقف التشغيل عند نهاية السورة');
    }
    window.__sleepStart=sleepStart;
    window.__audioEl=audioEl;
    $('sleep-select').onchange = (e) => {
      const v=e.target.value;
      if(v==='end') sleepEndSurah();
      else if(+v>0) sleepStart(+v);
      else sleepClear();
    };

    const SPEEDS = [1, 1.25, 1.5, 1.75, 2, 0.75];
    let speedIdx = 0;
    $('btn-speed').onclick = () => {
      speedIdx = (speedIdx + 1) % SPEEDS.length;
      audioEl.playbackRate = SPEEDS[speedIdx];
      $('btn-speed').innerText = arDigits(String(SPEEDS[speedIdx]).replace('.', '٫')) + '×';
      showToast('سرعة التشغيل: ' + SPEEDS[speedIdx] + '×');
    };

    /* ── علامات الآيات ── */
    function loadBookmarks() { try { return JSON.parse(localStorage.getItem('noor_ayah_bookmarks') || '[]'); } catch(e) { return []; } }
    function saveBookmarks(b) { try { localStorage.setItem('noor_ayah_bookmarks', JSON.stringify(b)); } catch(e){} }
    function toggleBookmark() {
      const ref = currentAyahRef();
      if (!ref) { showToast('شغّل آية في وضع آية بآية أولاً'); return; }
      let bm = loadBookmarks();
      const ix = bm.findIndex(x => x.s === ref.surah && x.a === ref.ayah);
      if (ix >= 0) { bm.splice(ix, 1); showToast('أزيلت العلامة'); }
      else { bm.push({ s: ref.surah, a: ref.ayah, ts: Date.now() }); showToast('حُفظت العلامة — تجدها في تبويب ختمتي'); }
      saveBookmarks(bm);
      if (window.updateBookmarkBtn) updateBookmarkBtn();
      renderBookmarks();
    }
    function updateBookmarkBtn() {
      const btn = $('btn-ayah-bookmark');
      if (!btn) return;
      const ref = currentAyahRef();
      const on = ref && loadBookmarks().some(x => x.s === ref.surah && x.a === ref.ayah);
      btn.classList.toggle('active', !!on);
    }
    function renderBookmarks() {
      const list = $('bm-list');
      if (!list) return;
      const bm = loadBookmarks().sort((x, y) => (y.ts || 0) - (x.ts || 0));
      list.innerHTML = '';
      if (!bm.length) {
        list.innerHTML = '<div class="empty-state"><span>لا علامات بعد — من وضع آية بآية اضغط زر «علامة» على الآية الحالية</span></div>';
        return;
      }
      bm.forEach(b => {
        if (!SUWAR[b.s - 1]) return;
        const row = document.createElement('div');
        row.className = 'bm-row';
        row.innerHTML = `<div class="bm-info">سورة ${SUWAR[b.s - 1].name} — آية ${b.a}</div>`;
        const go = document.createElement('button');
        go.className = 'btn-gold'; go.style.minHeight = '38px'; go.style.padding = '4px 14px';
        go.innerText = 'انتقال';
        go.onclick = () => jumpToAyah(b.s, b.a);
        const del = document.createElement('button');
        del.className = 'dl-del';
        del.setAttribute('aria-label', 'حذف العلامة');
        del.innerText = '✕';
        del.onclick = () => { saveBookmarks(loadBookmarks().filter(x => !(x.s === b.s && x.a === b.a))); renderBookmarks(); updateBookmarkBtn(); };
        row.appendChild(go); row.appendChild(del);
        list.appendChild(row);
      });
    }
    $('btn-ayah-bookmark').onclick = toggleBookmark;

    /* ── تحميل صوت الآيات آية بآية ── */
    async function downloadAyahAudio() {
      if (!dlSupported()) { showToast('التخزين داخل التطبيق غير مدعوم في هذا المتصفح'); return; }
      const uid = $('ayah-reciter-select').value;
      const item = state.ayahCombined.find(x => x.uid === uid);
      if (!item) { showToast('من تبويب الاستماع اختر قارئاً في وضع آية بآية أولاً'); return; }
      if (item.source === 'timing') { showToast('هذا القارئ يعمل بملف سورة واحد — حمّل السورة كاملة من المشغل بدلاً من الآيات'); return; }
      if (!state.ayahData) await loadAyahSurah();
      if (!state.ayahData || !state.ayahData.ayahs.length) { showToast('تعذّر تحميل بيانات الآيات — تحقق من الاتصال'); return; }
      const surahId = SUWAR[state.ayahSurahIdx].id;
      const n = state.ayahData.ayahs.length;
      if (!confirm(`تحميل ${n} ملفاً صوتياً (آية آية) لسورة ${SUWAR[state.ayahSurahIdx].name} بصوت ${item.name}؟`)) return;
      let ok = 0;
      try {
        const c = await caches.open(DL_CACHE);
        for (const a of state.ayahData.ayahs) {
          const url = a.audio;
          if (!url) continue;
          if (!dlFind(url)) {
            try {
              const res = await fetch(url);
              if (!res.ok) throw new Error('HTTP ' + res.status);
              const blob = await res.blob();
              await c.put(url, new Response(blob, { headers: { 'Content-Type': 'audio/mpeg' } }));
              dlMeta.push({ url, reciterUid: uid, reciterName: item.name + ' — آيات', surahId, surahName: SUWAR[state.ayahSurahIdx].name + ' · آية ' + a.numberInSurah, size: blob.size, ts: Date.now() });
              saveDlMeta();
            } catch(e) { showToast('توقف التحميل عند الآية ' + a.numberInSurah + ' — تحقق من الاتصال والمساحة'); break; }
          }
          ok++;
          $('dl-ayah-sub').innerText = `جاري التحميل: ${ok} من ${n} آية`;
        }
      } catch(e) { showToast('تعذّر فتح التخزين'); }
      $('dl-ayah-sub').innerText = 'يحمّل صوت كل آية على حدة للسورة المحددة في وضع آية بآية.';
      renderDownloads();
      showToast('اكتمل تحميل الآيات: ' + ok + ' من ' + n);
    }
    $('dl-ayah-btn').onclick = downloadAyahAudio;

    /* ── شاشة البداية ── */

    /* ── سلسلة المواظبة اليومية ── */
    (function streak() {
      const el = $('home-streak');
      if (!el) return;
      let st = { n: 0, last: '' };
      try { st = JSON.parse(localStorage.getItem('noor_streak') || 'null') || st; } catch(e){}
      const today = new Date().toDateString();
      const yest = new Date(Date.now() - 86400000).toDateString();
      if (st.last !== today) {
        st.n = (st.last === yest) ? (st.n || 0) + 1 : 1;
        st.last = today;
        try { localStorage.setItem('noor_streak', JSON.stringify(st)); } catch(e){}
      }
      const n = st.n || 1;
      const an = v => String(v).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
      el.innerText = n > 1
        ? 'مواظبتك: ' + (n === 2 ? 'يومان متتاليان' : an(n) + ' ' + (n <= 10 ? 'أيام' : 'يوماً') + ' متتالية') + '، استمر'
        : 'أول يوم في سلسلة مواظبتك — عُد غداً';
    })();
  