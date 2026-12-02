    const $ = id => document.getElementById(id);
    /* v13: طيّ التفسير الطويل مع زر «اقرأ المزيد» */
    function tfClamp(el, host, text){
      if(!el) return;
      el.textContent=text||'';
      if(host){ const old=host.querySelector(':scope > .tf-more'); if(old) old.remove(); }
      el.classList.remove('tf-clamped');
      if(!host || !text || text.length<700) return;
      el.classList.add('tf-clamped');
      const b=document.createElement('button');
      b.type='button'; b.className='btn-ghost tf-more'; b.textContent='اقرأ المزيد';
      b.onclick=()=>{ el.classList.remove('tf-clamped'); b.remove(); };
      host.appendChild(b);
    }
    const SVG_OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
    const ICONS = {
      play: SVG_OPEN + '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/></svg>',
      pause: SVG_OPEN + '<rect x="6" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1.2" fill="currentColor" stroke="none"/></svg>',
      heart: SVG_OPEN + '<path d="M12 20.5S3.5 15.4 1.8 11C.4 7.4 2.6 4 6.2 4c2.1 0 3.7 1.1 4.6 2.6L12 8.2l1.2-1.6C14.1 5.1 15.7 4 17.8 4c3.6 0 5.8 3.4 4.4 7-1.7 4.4-10.2 9.5-10.2 9.5z" fill="currentColor" stroke="none"/></svg>',
      heartOutline: SVG_OPEN + '<path d="M12 20.5S3.5 15.4 1.8 11C.4 7.4 2.6 4 6.2 4c2.1 0 3.7 1.1 4.6 2.6L12 8.2l1.2-1.6C14.1 5.1 15.7 4 17.8 4c3.6 0 5.8 3.4 4.4 7-1.7 4.4-10.2 9.5-10.2 9.5z"/></svg>',
      moon: SVG_OPEN + '<path d="M20 13.5A8 8 0 1 1 10.5 4a6.6 6.6 0 0 0 9.5 9.5z"/></svg>',
      sun: SVG_OPEN + '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
      radio: SVG_OPEN + '<circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/></svg>',
      pin: SVG_OPEN + '<path d="M12 21s-6-5.4-6-10a6 6 0 0 1 12 0c0 4.6-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>',
      share: SVG_OPEN + '<path d="M12 14.5V3.5"/><path d="M8 7.5l4-4 4 4"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>'
    };
    function setPlayIcon() {
      const ic = audioEl.paused ? ICONS.play : ICONS.pause;
      $('btn-play').innerHTML = ic;
      $('mp-play-btn').innerHTML = ic;
      $('home-continue-play').innerHTML = ICONS.play;
    }
    function setDarkIcon() { $('dark-toggle').innerHTML = state.darkMode ? ICONS.sun : ICONS.moon; }
    const SUWAR = [{id:1,name:'الفاتحة'},{id:2,name:'البقرة'},{id:3,name:'آل عمران'},{id:4,name:'النساء'},{id:5,name:'المائدة'},{id:6,name:'الأنعام'},{id:7,name:'الأعراف'},{id:8,name:'الأنفال'},{id:9,name:'التوبة'},{id:10,name:'يونس'},{id:11,name:'هود'},{id:12,name:'يوسف'},{id:13,name:'الرعد'},{id:14,name:'إبراهيم'},{id:15,name:'الحجر'},{id:16,name:'النحل'},{id:17,name:'الإسراء'},{id:18,name:'الكهف'},{id:19,name:'مريم'},{id:20,name:'طه'},{id:21,name:'الأنبياء'},{id:22,name:'الحج'},{id:23,name:'المؤمنون'},{id:24,name:'النور'},{id:25,name:'الفرقان'},{id:26,name:'الشعراء'},{id:27,name:'النمل'},{id:28,name:'القصص'},{id:29,name:'العنكبوت'},{id:30,name:'الروم'},{id:31,name:'لقمان'},{id:32,name:'السجدة'},{id:33,name:'الأحزاب'},{id:34,name:'سبأ'},{id:35,name:'فاطر'},{id:36,name:'يس'},{id:37,name:'الصافات'},{id:38,name:'ص'},{id:39,name:'الزمر'},{id:40,name:'غافر'},{id:41,name:'فصلت'},{id:42,name:'الشورى'},{id:43,name:'الزخرف'},{id:44,name:'الدخان'},{id:45,name:'الجاثية'},{id:46,name:'الأحقاف'},{id:47,name:'محمد'},{id:48,name:'الفتح'},{id:49,name:'الحجرات'},{id:50,name:'ق'},{id:51,name:'الذاريات'},{id:52,name:'الطور'},{id:53,name:'النجم'},{id:54,name:'القمر'},{id:55,name:'الرحمن'},{id:56,name:'الواقعة'},{id:57,name:'الحديد'},{id:58,name:'المجادلة'},{id:59,name:'الحشر'},{id:60,name:'الممتحنة'},{id:61,name:'الصف'},{id:62,name:'الجمعة'},{id:63,name:'المنافقون'},{id:64,name:'التغابن'},{id:65,name:'الطلاق'},{id:66,name:'التحريم'},{id:67,name:'الملك'},{id:68,name:'القلم'},{id:69,name:'الحاقة'},{id:70,name:'المعارج'},{id:71,name:'نوح'},{id:72,name:'الجن'},{id:73,name:'المزمل'},{id:74,name:'المدثر'},{id:75,name:'القيامة'},{id:76,name:'الإنسان'},{id:77,name:'المرسلات'},{id:78,name:'النبأ'},{id:79,name:'النازعات'},{id:80,name:'عبس'},{id:81,name:'التكوير'},{id:82,name:'الإنفطار'},{id:83,name:'المطففين'},{id:84,name:'الانشقاق'},{id:85,name:'البروج'},{id:86,name:'الطارق'},{id:87,name:'الأعلى'},{id:88,name:'الغاشية'},{id:89,name:'الفجر'},{id:90,name:'البلد'},{id:91,name:'الشمس'},{id:92,name:'الليل'},{id:93,name:'الضحى'},{id:94,name:'الشرح'},{id:95,name:'التين'},{id:96,name:'العلق'},{id:97,name:'القدر'},{id:98,name:'البينة'},{id:99,name:'الزلزلة'},{id:100,name:'العاديات'},{id:101,name:'القارعة'},{id:102,name:'التكاثر'},{id:103,name:'العصر'},{id:104,name:'الهمزة'},{id:105,name:'الفيل'},{id:106,name:'قريش'},{id:107,name:'الماعون'},{id:108,name:'الكوثر'},{id:109,name:'الكافرون'},{id:110,name:'النصر'},{id:111,name:'المسد'},{id:112,name:'الإخلاص'},{id:113,name:'الفلق'},{id:114,name:'الناس'}];
    const AYAH_COUNT = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
    const TOTAL_AYAT = 6236;

    let state = {
      reciters: [], reciterIdx: 0, recitationIdx: 0, surahIdx: 0,
      favorites: { reciters: [], suwar: [] },
      showingFavs: null, repeatMode: 0,
      darkMode: localStorage.getItem('noor_dark') === 'true',
      prayerTimes: null, prayerMeta: null, prayerLoaded: false,
      shareCache: new Map(),
      mode: 'surah',
      ayahReciters: [], ayahSurahIdx: 0, ayahIdx: 0, ayahData: null,
      timingReads: [], ayahCombined: [], quranText: null,
      hasPlayed: false,
      tafsirEdition: localStorage.getItem('noor_tafsir_ed') || 'ar.muyassar',
      tafsirCache: new Map(), tafsirFor: null,
      settings: { autoLocation: true, manualCity: '', notifyPrayer: false, autoNextSurah: true }
    };

    const audioEl = new Audio();
    audioEl.preload = "auto";
    const savedFavs = localStorage.getItem('noor_favs');
    if(savedFavs) { try { state.favorites = JSON.parse(savedFavs); } catch(e){} }

    function loadSettings() {
      const raw = localStorage.getItem('noor_settings');
      if(raw) { try { state.settings = Object.assign(state.settings, JSON.parse(raw)); } catch(e){} }
    }
    function saveSettings() { localStorage.setItem('noor_settings', JSON.stringify(state.settings)); }

    let toastTimer = null;
    function showToast(msg) {
      const t = $('toast');
      t.innerText = msg;
      t.classList.add('toast-show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => t.classList.remove('toast-show'), 3000);
    }

    function normalizeName(name) {
      if(!name) return "";
      return name.replace(/[ً-ٟ]/g, "").replace(/\s+/g, " ").trim()
                 .replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
    }

    /* ══════════ التنقل بين التبويبات (لا يوقف الصوت أبداً) ══════════ */
    let currentTab = 'home';
    function switchTab(tab) {
      if (currentTab === tab) return;
      currentTab = tab;
      document.querySelectorAll('.tab-page').forEach(p => p.classList.toggle('active', p.id === 'page-' + tab));
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
      if (tab === 'listen') { renderSuwar(); }
      if (tab === 'khatma') { renderKhatma(); }
      if (tab === 'prayer') { renderPrayerPage(); }
      if (tab === 'dl') { renderDownloads(); }
      try { sessionStorage.setItem('noor_tab', tab); } catch(e){}
    }
    document.querySelectorAll('.nav-btn').forEach(b => {
      b.onclick = () => switchTab(b.dataset.tab);
    });

    /* ══════════ المشغل المصغّر ══════════ */
    function updateMiniPlayer() {
      const mp = $('mini-player');
      const r = state.reciters[state.reciterIdx];
      const show = state.hasPlayed || !audioEl.paused;
      mp.classList.toggle('hidden', !show);
      if (!show) return;
      if (state.mode === 'ayah' && state.ayahData) {
        $('mp-title').innerText = state.ayahData.reciterName || '';
        const a = state.ayahData.ayahs[state.ayahIdx];
        $('mp-sub').innerText = a ? `سورة ${SUWAR[state.ayahSurahIdx].name} · آية ${arDigits(a.numberInSurah)}` : '';
      } else if (r) {
        const m = r.moshaf[state.recitationIdx] || r.moshaf[0];
        $('mp-title').innerText = r.name;
        $('mp-sub').innerText = m.isLiveRadio ? 'بث مباشر' : 'سورة ' + SUWAR[state.surahIdx].name;
      }
      mp.classList.toggle('paused', audioEl.paused);
      $('mp-play-btn').innerHTML = audioEl.paused ? ICONS.play : ICONS.pause;
    }
    $('mini-player').onclick = (e) => {
      if (e.target.id === 'mp-play-btn') return;
      switchTab('listen');
    };
    $('mini-player').onkeydown = (e) => {
      if (e.key === 'Enter' && e.target.id !== 'mp-play-btn') switchTab('listen');
    };
    $('mp-play-btn').onclick = (e) => { e.stopPropagation(); $('btn-play').click(); };

    /* ══════════ الصفحة الرئيسية ══════════ */
    function renderGreeting() {
      const h = new Date().getHours();
      let g = 'أهلاً بك في نور الإيمان';
      if (h >= 4 && h < 12) g = 'صباح النور، ابدأ يومك بآيات وأذكار';
      else if (h >= 12 && h < 17) g = 'طاب يومك بذكر الله';
      else if (h >= 17 && h < 22) g = 'مساء الخير، وردك وأذكارك بانتظارك';
      else g = 'ليلة هادئة مع كتاب الله';
      $('home-greeting').innerText = g;
    }

    function renderContinueCard() {
      const r = state.reciters[state.reciterIdx];
      if (r) {
        const m = r.moshaf[state.recitationIdx] || r.moshaf[0];
        $('home-continue-title').innerText = r.name;
        $('home-continue-sub').innerText = m.isLiveRadio ? 'بث مباشر' : `سورة ${SUWAR[state.surahIdx].name} · ${m.name}`;
      } else {
        $('home-continue-title').innerText = 'لم تبدأ الاستماع بعد';
        $('home-continue-sub').innerText = 'اختر قارئاً وسورة من تبويب الاستماع';
      }
    }
    $('home-continue-play').onclick = () => {
      if (!state.reciters.length) { switchTab('listen'); showToast('اختر قارئاً أولاً'); return; }
      switchTab('listen');
      if (audioEl.paused) $('btn-play').click();
    };
    $('home-go-listen').onclick = () => switchTab('listen');

    function renderHomeKhatma() {
      const k = loadKhatma();
      const n = k.read.length;
      const pct = Math.round(n / 114 * 100);
      $('home-khatma-fill').style.width = pct + '%';
      $('home-khatma-pct').innerText = arDigits(pct) + '٪';
      if (n === 0 && !k.pos) {
        $('home-khatma-caption').innerText = 'لم تبدأ بعد — سجّل ما قرأت من تبويب ختمتي';
      } else {
        let cap = `أتممت ${n} من 114 سورة`;
        if (k.pos) cap += ` · توقفت عند ${SUWAR[k.pos.surah - 1].name} ${arDigits(k.pos.ayah)}`;
        $('home-khatma-caption').innerText = cap;
      }
    }

    /* آية اليوم: من api.alquran.cloud فقط، وتُخزَّن ليوم واحد */
    async function loadAyahOfDay() {
      const todayStr = new Date().toDateString();
      try {
        const cached = JSON.parse(localStorage.getItem('noor_ayah_day') || 'null');
        if (cached && cached.date === todayStr) {
          window.__ayahDay = cached;
          $('home-ayah-text').innerText = cached.text;
          $('home-ayah-text').classList.add('fade-swap');
          $('home-ayah-src').innerText = cached.s ? (SUWAR[cached.s - 1].name + ' · الآية ' + arDigits(cached.a)) : cached.src;
          return;
        }
      } catch(e){}
      const start = new Date(new Date().getFullYear(), 0, 0);
      const doy = Math.floor((new Date() - start) / 86400000);
      const ref = 1 + ((doy * 97) % TOTAL_AYAT);
      try {
        const res = await fetch(`https://api.alquran.cloud/v1/ayah/${ref}/quran-uthmani`);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const json = await res.json();
        const d = json.data;
        const text = d.text;
        const src = `${d.surah.name} · الآية ${arDigits(d.numberInSurah)}`;
        window.__ayahDay = { s: d.surah.number, a: d.numberInSurah, text, src, date: todayStr };
        $('home-ayah-text').innerText = text;
        $('home-ayah-text').classList.add('fade-swap');
        $('home-ayah-src').innerText = src;
        try { localStorage.setItem('noor_ayah_day', JSON.stringify(window.__ayahDay)); } catch(e){}
      } catch(e) {
        $('home-ayah-text').innerHTML = '<span style="font-size:0.8rem; font-family:Cairo, sans-serif; color:var(--text-muted);">تعذّر تحميل آية اليوم — تحقق من الاتصال بالإنترنت</span>';
        $('home-ayah-src').innerText = '';
      }
    }

    $('home-khatma-card').onclick = () => switchTab('khatma');
    $('home-khatma-card').onkeydown = (e) => { if (e.key === 'Enter') switchTab('khatma'); };
    $('home-next-prayer-card').onclick = () => switchTab('prayer');
    $('home-next-prayer-card').onkeydown = (e) => { if (e.key === 'Enter') switchTab('prayer'); };

    /* ══════════ تفسير الآية الحالية (api.alquran.cloud — نص التفسير كما يرد من المصدر) ══════════ */
    const TF = {
      'ar.muyassar': {n:'التفسير الميسّر', a:'ac'},
      'ar.jalalayn': {n:'تفسير الجلالين', a:'ac'},
      'ar.miqbas': {n:'تنوير المقباس من تفسير ابن عباس', a:'ac'},
      'ar.qurtubi': {n:'تفسير القرطبي', a:'ac'},
      'ar.waseet': {n:'التفسير الوسيط', a:'ac'},
      'ar.baghawi': {n:'تفسير البغوي', a:'ac'},
      'ar-tafseer-al-saddi': {n:'تفسير السعدي', a:'qc'},
      'ar-tafsir-ibn-kathir': {n:'تفسير ابن كثير', a:'qc'},
      'ar-tafsir-al-tabari': {n:'تفسير الطبري', a:'qc'}
    };
    const TAFSIR_EDITIONS = Object.fromEntries(Object.entries(TF).map(([k,v])=>[k,v.n]));
    if (!TF[state.tafsirEdition]) state.tafsirEdition = 'ar.muyassar';
    $('tafsir-edition-select').value = state.tafsirEdition;
    function htmlToText(h){
      const d=document.createElement('div'); d.innerHTML=h||'';
      d.querySelectorAll('br').forEach(b=>b.replaceWith('\n'));
      d.querySelectorAll('p,div,li,h1,h2,h3,h4,tr').forEach(el=>el.append('\n'));
      return (d.textContent||'').replace(/[ \t\u00A0]+/g,' ').replace(/\n{3,}/g,'\n\n').trim();
    }
    async function fetchTafsir(ed, s, a){
      const key=ed+':'+s+':'+a;
      if(state.tafsirCache.has(key)) return state.tafsirCache.get(key);
      if(tafsirStore[key]){ state.tafsirCache.set(key,tafsirStore[key]); return tafsirStore[key]; }
      const info=TF[ed]||{n:ed,a:'ac'}; let text='', srcName=info.n, src='api.alquran.cloud';
      if(info.a==='qc'){
        src='api.quran.com';
        const r=await window.__tfFetch('https://api.quran.com/api/v4/tafsirs/'+ed+'/by_ayah/'+s+':'+a);
        if(!r.ok) throw new Error('HTTP '+r.status);
        const j=await r.json(); text=htmlToText(j.tafsir&&j.tafsir.text);
        if(j.tafsir&&j.tafsir.resource_name) srcName=j.tafsir.resource_name;
      } else {
        const r=await window.__tfFetch('https://api.alquran.cloud/v1/ayah/'+s+':'+a+'/'+ed);
        if(!r.ok) throw new Error('HTTP '+r.status);
        const j=await r.json(); text=((j.data&&j.data.text)||'').trim();
        if(j.data&&j.data.edition&&j.data.edition.name) srcName=j.data.edition.name;
      }
      if(!text) throw new Error('empty');
      if(!/[\u0600-\u06FF]/.test(srcName)) srcName=info.n;
      const val={text, srcName, src};
      state.tafsirCache.set(key,val);
      try{ if(text.length<4000){ tafsirStore[key]=val; saveTafsirStore(); } }catch(e){}
      return val;
    }
    window.__tafsir=fetchTafsir;
    window.__tafsirEd=()=>state.tafsirEdition;
    window.__setTafsirEd=function(ed){
      try{ if(TF[ed]) state.tafsirEdition=ed; }catch(e){}
      try{ const sl=$('mk-tf-ed'); if(sl&&TF[ed]) sl.value=ed; }catch(e){}
      try{ const s2=$('tafsir-edition-select'); if(s2&&TF[ed]) s2.value=ed; }catch(e){}
    };
    window.__tfList=TF;

    function currentAyahRef() {
      if (!state.ayahData) return null;
      const a = state.ayahData.ayahs[state.ayahIdx];
      if (!a) return null;
      return { surah: SUWAR[state.ayahSurahIdx].id, ayah: a.numberInSurah };
    }

    async function loadTafsir() {
      const box = $('tafsir-box');
      if (!box.classList.contains('open')) return;
      const ref = currentAyahRef();
      const ed = state.tafsirEdition;
      if (!ref) {
        $('tafsir-text').innerText = 'شغّل آية أولاً لعرض تفسيرها.';
        $('tafsir-src').innerText = '';
        return;
      }
      const key = ed + ':' + ref.surah + ':' + ref.ayah;
      state.tafsirFor = key;
      const show = (v) => {
        tfClamp($('tafsir-text'), $('tafsir-body'), v.text);
        $('tafsir-src').innerText = 'المصدر: ' + v.srcName + ' — عبر ' + (v.src || 'api.alquran.cloud');
      };
      const cached = state.tafsirCache.get(key) || tafsirStore[key];
      if (cached) { show(cached); return; }
      $('tafsir-text').innerHTML = '<span class="tafsir-loading"><span class="spinner"></span> جاري تحميل التفسير...</span>';
      $('tafsir-src').innerText = '';
      try {
        const v = await fetchTafsir(ed, ref.surah, ref.ayah);
        if (state.tafsirFor !== key) return;
        show(v);
      } catch(e) {
        if (state.tafsirFor !== key) return;
        $('tafsir-text').innerHTML = '<span style="color:var(--text-muted); font-size:0.8rem;">تعذّر تحميل التفسير — تحقق من الاتصال ثم أعد المحاولة.</span> <button class="btn-ghost" style="min-height:34px; padding:4px 12px; font-size:0.72rem;" onclick="loadTafsir()">إعادة المحاولة</button>';
        $('tafsir-src').innerText = '';
      }
    }

    function toggleTafsirBox() {
      const box = $('tafsir-box');
      box.classList.toggle('open');
      const open = box.classList.contains('open');
      $('tafsir-head').setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) loadTafsir();
    }
    $('tafsir-head').onclick = (e) => {
      if (e.target.id === 'tafsir-edition-select') return;
      toggleTafsirBox();
    };
    $('tafsir-head').onkeydown = (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.id !== 'tafsir-edition-select') { e.preventDefault(); toggleTafsirBox(); }
    };
    $('tafsir-edition-select').onchange = (e) => {
      state.tafsirEdition = e.target.value;
      localStorage.setItem('noor_tafsir_ed', state.tafsirEdition);
      loadTafsir();
    };

    /* ══════════ الأذكار (من حصن المسلم — نصوص منقولة كما وردت من hisnmuslim.com) ══════════ */
    let adhkarChapter = 27;
    let adhkarCounts = {};
    function loadAdhkarCounts() {
      try {
        const d = JSON.parse(localStorage.getItem('noor_adhkar_counts') || 'null');
        if (d && d.date === new Date().toDateString()) adhkarCounts = d.counts || {};
        else adhkarCounts = {};
      } catch(e) { adhkarCounts = {}; }
    }
    function saveAdhkarCounts() {
      try { localStorage.setItem('noor_adhkar_counts', JSON.stringify({ date: new Date().toDateString(), counts: adhkarCounts })); } catch(e){}
    }
    function stripTashkeel(t) {
      return (t || '').replace(/[\u064B-\u065F\u0670\u0640\u06D6-\u06ED]/g, '')
        .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627').replace(/\u0629/g, '\u0647').replace(/\u0649/g, '\u064A')
        .replace(/\s+/g, ' ').trim();
    }
    function adhkarChapters() { return typeof ADHKAR_FULL !== 'undefined' ? ADHKAR_FULL : []; }
    function renderAdhkarSelect() {
      const sel = $('adhkar-chapter-select');
      sel.innerHTML = '';
      adhkarChapters().forEach(c => {
        const o = document.createElement('option');
        o.value = c.id; o.innerText = c.title + ' (' + arDigits(c.items.length) + ')';
        sel.appendChild(o);
      });
      sel.value = adhkarChapter;
    }
    let adhkarFavOnly = false;
    let adhkarFavs = (function(){ try { return JSON.parse(localStorage.getItem('noor_adhkar_favs')||'[]'); } catch(e){ return []; } })();
    function saveAdhkarFavs(){ try{ localStorage.setItem('noor_adhkar_favs', JSON.stringify(adhkarFavs)); }catch(e){} }
    function currentAdhkarItems() {
      if (adhkarFavOnly) {
        const res = [];
        adhkarChapters().forEach(c => c.items.forEach((it, ix) => { if (adhkarFavs.includes('c'+c.id+':'+ix)) res.push({ c, i: ix, it }); }));
        return { search: true, fav: true, items: res, total: res.length };
      }
      const q = stripTashkeel($('adhkar-search-input').value);
      if (q.length >= 2) {
        const res = [];
        adhkarChapters().forEach(c => c.items.forEach((it, ix) => {
          if (stripTashkeel(it.t).includes(q)) res.push({ c, i: ix, it });
        }));
        return { search: true, items: res.slice(0, 60), total: res.length };
      }
      const ch = adhkarChapters().find(c => c.id === adhkarChapter) || adhkarChapters()[0];
      return { search: false, ch, items: (ch ? ch.items : []).map((it, ix) => ({ c: ch, i: ix, it })) };
    }
    function renderAdhkarList() {
      const view = currentAdhkarItems();
      const list = $('adhkar-list');
      list.innerHTML = '';
      if (!view.items.length) {
        list.innerHTML = '<div class="empty-state"><span>' + (view.fav ? 'لا أذكار مفضلة بعد — اضغط ☆ على أي ذكر' : 'لا نتائج — جرّب كلمات أخرى') + '</span></div>';
        $('adhkar-fill').style.width = '0%';
        $('adhkar-caption').innerText = '';
        $('adhkar-pct').innerText = '';
        return;
      }
      let doneCount = 0;
      view.items.forEach(({ c, i, it }) => {
        const key = 'c' + c.id + ':' + i;
        const cnt = adhkarCounts[key] || 0;
        const done = cnt >= it.n;
        if (done) doneCount++;
        const card = document.createElement('div');
        card.className = 'zekr-card' + (done ? ' done' : '');
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', 'ذكر: اضغط للعد');
        card.innerHTML = `
          ${view.search ? '<div class="zekr-chapter">' + c.title + '</div>' : ''}
          <button class="zekr-star ${adhkarFavs.includes(key) ? 'on' : ''}" data-star aria-label="مفضلة" style="float:left;">${adhkarFavs.includes(key) ? '★' : '☆'}</button>
          <div class="zekr-text">${it.t}</div>
          ${it.s ? '<div class="quran-result-meta">' + it.s + '</div>' : ''}
          <div class="zekr-foot">
            <span class="zekr-repeat">${it.n > 1 ? 'يُقال ' + (it.n === 2 ? 'مرتان' : arDigits(it.n) + (it.n <= 10 ? ' مرات' : ' مرة')) + ' — اضغط للعدّ' : 'يُقال مرة واحدة'}</span>
            <span class="zekr-counter">${done ? 'تم ✓' : arDigits(cnt) + ' / ' + arDigits(it.n)}</span>
          </div>`;
        const bump = () => {
          const cur = (adhkarCounts[key] || 0) + 1;
          adhkarCounts[key] = Math.min(cur, it.n);
          saveAdhkarCounts();
          const counterEl = card.querySelector('.zekr-counter');
          const isDone = adhkarCounts[key] >= it.n;
          counterEl.innerText = isDone ? 'تم ✓' : arDigits(adhkarCounts[key]) + ' / ' + arDigits(it.n);
          counterEl.classList.remove('pop');
          void counterEl.offsetWidth;
          counterEl.classList.add('pop');
          if (isDone) { card.classList.add('done'); showToast('تم إتمام الذكر، تقبل الله'); }
          const totalDone = view.items.filter(x => (adhkarCounts['c' + x.c.id + ':' + x.i] || 0) >= x.it.n).length;
          const pctNow = Math.round(totalDone / view.items.length * 100);
          $('adhkar-fill').style.width = pctNow + '%';
          $('adhkar-pct').innerText = arDigits(pctNow) + '٪';
        };
        card.querySelector('[data-star]').onclick = (e) => {
          e.stopPropagation();
          const k = adhkarFavs.indexOf(key);
          if (k > -1) adhkarFavs.splice(k, 1); else adhkarFavs.push(key);
          saveAdhkarFavs();
          if (adhkarFavOnly) renderAdhkarList();
          else { const b = e.currentTarget; const on = adhkarFavs.includes(key); b.classList.toggle('on', on); b.textContent = on ? '★' : '☆'; }
        };
        card.onclick = bump;
        card.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bump(); } };
        list.appendChild(card);
      });
      const pct = Math.round(doneCount / view.items.length * 100);
      $('adhkar-fill').style.width = pct + '%';
      const nf = (n) => n === 1 ? 'ذكر واحد' : (n === 2 ? 'ذكران' : (n <= 10 ? arDigits(n) + ' أذكار' : arDigits(n) + ' ذكراً'));
      $('adhkar-caption').innerText = view.fav ? ('المفضلة — ' + nf(view.items.length)) : view.search
        ? ('نتائج البحث — ' + arDigits(view.items.length) + ' من ' + arDigits(view.total))
        : ((view.ch ? view.ch.title : '') + ' — تمّ ' + arDigits(doneCount) + ' من ' + arDigits(view.items.length));
      $('adhkar-pct').innerText = arDigits(pct) + '٪';
    }
    $('adhkar-fav-btn').onclick = () => { adhkarFavOnly = !adhkarFavOnly; $('adhkar-fav-btn').textContent = adhkarFavOnly ? '★ المفضلة (اضغط للرجوع)' : '☆ المفضلة'; renderAdhkarList(); };
    $('adhkar-chapter-select').onchange = (e) => { adhkarFavOnly = false; $('adhkar-fav-btn').textContent = '☆ المفضلة'; adhkarChapter = +e.target.value; $('adhkar-search-input').value = ''; renderAdhkarList(); };
    $('adhkar-search-input').oninput = renderAdhkarList;

    /* ══════════ الختمة (تُحفظ محلياً على الجهاز فقط) ══════════ */
    function loadKhatma() {
      try {
        const k = JSON.parse(localStorage.getItem('noor_khatma_v1') || 'null');
        if (k && Array.isArray(k.read)) return { read: k.read.filter(n => n >= 1 && n <= 114), pos: k.pos || null };
      } catch(e){}
      return { read: [], pos: null };
    }
    function saveKhatma(k) {
      try { localStorage.setItem('noor_khatma_v1', JSON.stringify(k)); } catch(e){}
      renderHomeKhatma();
    }

    function renderKhatma() {
      const k = loadKhatma();
      const n = k.read.length;
      const pct = Math.round(n / 114 * 100);
      $('khatma-read-count').innerText = arDigits(n);
      $('khatma-remain-count').innerText = arDigits(114 - n);
      $('khatma-pct').innerText = arDigits(pct) + '٪';
      $('khatma-fill').style.width = pct + '%';
      const ring = $('khatma-ring');
      if (ring) ring.style.strokeDashoffset = String(201 - 201 * pct / 100);
      if (window.renderBookmarks) renderBookmarks();
      if (k.pos) {
        const s = SUWAR[k.pos.surah - 1];
        const d = new Date(k.pos.ts);
        $('khatma-pos-display').innerHTML = `توقفت عند سورة <span>${s.name}</span> — الآية <span>${k.pos.ayah}</span> <span style="font-size:0.7rem; color:var(--text-muted);">(${d.toLocaleDateString('ar-EG', {day:'numeric', month:'long'})})</span>`;
        $('khatma-surah-select').value = k.pos.surah;
        $('khatma-ayah-input').value = k.pos.ayah;
      } else {
        $('khatma-pos-display').innerText = 'لم تحدد موضعاً بعد — حدّده يدوياً هنا أو من زر الحفظ في وضع آية بآية';
      }
      const grid = $('khatma-grid');
      grid.innerHTML = '';
      SUWAR.forEach(s => {
        const item = document.createElement('button');
        const read = k.read.includes(s.id);
        item.className = 'khatma-item' + (read ? ' read' : '');
        item.setAttribute('aria-pressed', read ? 'true' : 'false');
        item.innerHTML = `<span class="kn">${arDigits(s.id)}</span> ${s.name}`;
        item.onclick = () => {
          const kk = loadKhatma();
          const i = kk.read.indexOf(s.id);
          if (i > -1) kk.read.splice(i, 1); else kk.read.push(s.id);
          saveKhatma(kk);
          renderKhatma();
        };
        grid.appendChild(item);
      });
    }

    function populateKhatmaSelects() {
      const sel = $('khatma-surah-select');
      sel.innerHTML = '';
      SUWAR.forEach(s => {
        const opt = document.createElement('option');
        opt.value = s.id; opt.innerText = `${arDigits(s.id)}. ${s.name}`;
        sel.appendChild(opt);
      });
      sel.onchange = () => { $('khatma-ayah-input').max = AYAH_COUNT[sel.value - 1]; };
    }

    $('khatma-save-pos').onclick = () => {
      const surah = parseInt($('khatma-surah-select').value);
      const ayah = parseInt($('khatma-ayah-input').value);
      const max = AYAH_COUNT[surah - 1];
      if (!surah || !ayah || ayah < 1 || ayah > max) {
        showToast(`أدخل رقم آية صحيحاً (من 1 إلى ${max})`);
        return;
      }
      const k = loadKhatma();
      k.pos = { surah, ayah, ts: Date.now() };
      saveKhatma(k);
      renderKhatma();
      showToast('تم حفظ موضع القراءة');
    };

    $('khatma-reset').onclick = () => {
      if (!confirm('سيتم مسح كل تقدم الختمة المحفوظ على هذا الجهاز. هل أنت متأكد؟')) return;
      saveKhatma({ read: [], pos: null });
      renderKhatma();
      showToast('تمت إعادة ضبط الختمة');
    };

    /* زر حفظ الموضع من وضع آية بآية */
    $('save-pos-btn').onclick = () => {
      const ref = currentAyahRef();
      if (!ref) { showToast('شغّل آية أولاً ثم احفظ الموضع'); return; }
      const k = loadKhatma();
      k.pos = { surah: ref.surah, ayah: ref.ayah, ts: Date.now() };
      saveKhatma(k);
      showToast(`تم حفظ الموضع: ${SUWAR[ref.surah - 1].name} — آية ${ref.ayah}`);
    };

    /* ══════════ التحميلات دون إنترنت (Cache API — تبقى بعد إغلاق التطبيق) ══════════ */
    const DL_CACHE = 'noor-audio-v1';
    let dlMeta = [];
    const dlActive = new Map();
    let dlBatch = null;
    let dlEstimate = null;
    function dlSupported() { return 'caches' in window; }
    function loadDlMeta() { try { dlMeta = JSON.parse(localStorage.getItem('noor_dl_meta') || '[]'); } catch(e) { dlMeta = []; } }
    function saveDlMeta() { try { localStorage.setItem('noor_dl_meta', JSON.stringify(dlMeta)); } catch(e){} try{ if(window.__storedPoke) window.__storedPoke(); }catch(e){} }
    function dlFind(url) { return dlMeta.find(d => d.url === url); }
    function surahUrl(server, surahId) { return `${server}/${String(surahId).padStart(3, '0')}.mp3`; }
    async function freeSpace(){
      try{ if(navigator.storage&&navigator.storage.estimate){ const e=await navigator.storage.estimate(); if(e&&e.quota) return Math.max(0,(e.quota||0)-(e.usage||0)); } }catch(e){}
      return -1;
    }
    async function spaceOk(need,label){
      const free=await freeSpace();
      if(free<0) return true;
      if(free<need*1.3||free<60*1048576){
        return confirm('المساحة المتاحة على جهازك '+fmtSize(free)+' فقط.\n'+label+' يحتاج تقريبًا '+fmtSize(need)+'.\nهل تريد المتابعة؟');
      }
      return true;
    }
    const arNum = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
    function fmtSize(b) {
      if (!b) return '—';
      if (b < 1048576) return arNum(Math.round(b / 1024)) + ' كيلوبايت';
      if (b < 1073741824) return arNum((b / 1048576).toFixed(1)) + ' ميجابايت';
      return arNum((b / 1073741824).toFixed(2)) + ' جيجابايت';
    }

    let lastBlobUrl = null;
    async function resolvePlayableUrl(url) {
      if (!dlSupported()) return url;
      try {
        const c = await caches.open(DL_CACHE);
        const hit = await c.match(url);
        if (hit) {
          if (lastBlobUrl) { try { URL.revokeObjectURL(lastBlobUrl); } catch(e){} }
          lastBlobUrl = URL.createObjectURL(await hit.blob());
          return lastBlobUrl;
        }
      } catch(e){}
      return url;
    }

    async function downloadSurahAudio(reciterUid, moshafIdx, surahId) {
      if (!dlSupported()) { showToast('التخزين داخل التطبيق غير مدعوم في هذا المتصفح'); return false; }
      if (!dlBatch && !(await spaceOk(12 * 1048576, 'تحميل السورة'))) return false;
      const r = state.reciters.find(x => x.uid === reciterUid);
      if (!r) return false;
      const m = r.moshaf[moshafIdx] || r.moshaf[0];
      if (!m || m.isLiveRadio) { showToast('لا يمكن تحميل البث المباشر'); return false; }
      const url = surahUrl(m.server, surahId);
      if (dlFind(url) || dlActive.has(url)) return true;
      const ctrl = new AbortController();
      const entry = { ctrl, received: 0, total: 0, url, name: 'سورة ' + SUWAR[surahId - 1].name, reciterName: r.name };
      dlActive.set(url, entry);
      renderDownloads();
      try {
        if (navigator.storage && navigator.storage.persist) { try { await navigator.storage.persist(); } catch(e){} }
        const res = await fetch(url, { signal: ctrl.signal });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        entry.total = +(res.headers.get('content-length') || 0);
        let blob;
        if (res.body && res.body.getReader) {
          const reader = res.body.getReader();
          const chunks = [];
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value);
            entry.received += value.byteLength;
            updateDlRow(url);
          }
          blob = new Blob(chunks, { type: 'audio/mpeg' });
        } else {
          blob = await res.blob();
          entry.received = blob.size;
        }
        try {
          const c = await caches.open(DL_CACHE);
          await c.put(url, new Response(blob, { headers: { 'Content-Type': 'audio/mpeg' } }));
        } catch (storeErr) {
          showToast('التخزين ممتلئ — احذف بعض السور من تبويب «التنزيلات» ثم أعد المحاولة');
          dlActive.delete(url); renderDownloads();
          return false;
        }
        dlMeta.push({ url, reciterUid: r.uid, reciterName: r.name, surahId, surahName: SUWAR[surahId - 1].name, size: blob.size, ts: Date.now() });
        saveDlMeta();
        if (window.prefetchSurahTafsir) prefetchSurahTafsir(surahId);
        dlActive.delete(url);
        renderDownloads(); renderSuwar();
        return true;
      } catch (e) {
        dlActive.delete(url); renderDownloads();
        if (e && e.name !== 'AbortError') showToast('فشل التحميل — تحقق من الاتصال');
        return false;
      }
    }

    function cancelDownload(url) {
      const e = dlActive.get(url);
      if (e) { try { e.ctrl.abort(); } catch(err){} dlActive.delete(url); renderDownloads(); }
    }

    async function deleteDownload(url) {
      dlMeta = dlMeta.filter(d => d.url !== url);
      saveDlMeta();
      if (dlSupported()) { try { const c = await caches.open(DL_CACHE); await c.delete(url); } catch(e){} }
      renderDownloads(); renderSuwar();
    }

    async function deleteReciterDownloads(uid) {
      const items = dlMeta.filter(d => d.reciterUid === uid);
      if (!confirm(`حذف ${items.length} سورة محمّلة لهذا القارئ؟`)) return;
      if (dlSupported()) {
        try { const c = await caches.open(DL_CACHE); for (const d of items) await c.delete(d.url); } catch(e){}
      }
      dlMeta = dlMeta.filter(d => d.reciterUid !== uid);
      saveDlMeta();
      renderDownloads(); renderSuwar();
    }

    async function downloadWholeReciter() {
      const r = state.reciters[state.reciterIdx];
      if (!r) { showToast('اختر قارئاً أولاً من تبويب الاستماع'); return; }
      const m = r.moshaf[state.recitationIdx] || r.moshaf[0];
      if (m.isLiveRadio) { showToast('اختر قارئاً وليس إذاعة مباشرة'); return; }
      const ids = m.surah_list ? m.surah_list.split(',').map(Number) : Array.from({length:114}, (_,i)=>i+1);
      const remaining = ids.filter(id => !dlFind(surahUrl(m.server, id)));
      if (!remaining.length) { showToast('كل سور هذا القارئ محمّلة بالفعل'); return; }
      const _free=await freeSpace();
      const _est=fmtSize(remaining.length * 12 * 1048576);
      const _space=_free>=0?`\nالمساحة المتاحة على جهازك: ${fmtSize(_free)}`:'' ;
      if (!confirm(`سيتم تحميل ${remaining.length} سورة بصوت ${r.name} للاستماع دون إنترنت.\nالحجم التقريبي: ${_est} أو أكثر حسب القارئ.${_space}\nمتابعة؟`)) return;
      dlBatch = { total: remaining.length, done: 0, cancelled: false };
      renderDownloads();
      for (const id of remaining) {
        if (dlBatch.cancelled) break;
        const ok = await downloadSurahAudio(r.uid, state.recitationIdx, id);
        dlBatch.done++;
        renderDownloads();
        if (!ok) break;
      }
      showToast(dlBatch.cancelled ? 'تم إلغاء تحميل الباقي' : 'اكتمل تحميل سور القارئ');
      dlBatch = null;
      renderDownloads();
    }
    function cancelBatch() {
      if (dlBatch) dlBatch.cancelled = true;
      Array.from(dlActive.keys()).forEach(cancelDownload);
      renderDownloads();
    }

    function updateDlRow(url) {
      const e = dlActive.get(url);
      const el = document.querySelector(`[data-dl-url="${CSS.escape(url)}"]`);
      if (!e || !el) return;
      const pct = e.total ? Math.round(e.received / e.total * 100) : 0;
      const fill = el.querySelector('.progress-fill');
      const cap = el.querySelector('.dl-row-sub');
      if (fill) fill.style.width = pct + '%';
      if (cap) cap.innerText = e.total ? `${fmtSize(e.received)} من ${fmtSize(e.total)} · ${arNum(pct)}%` : (e.received ? fmtSize(e.received) : 'جارٍ البدء…');
    }

    async function refreshStorageSummary() {
      if (!dlSupported()) {
        $('dl-storage-summary').innerText = 'متصفحك لا يدعم التخزين داخل التطبيق (يتطلب HTTPS ومتصفحاً حديثاً).';
        $('dl-storage-fill').style.width = '0%';
        $('dl-storage-caption').innerText = '';
        $('dl-persist-btn').classList.add('hidden');
        return;
      }
      try {
        dlEstimate = await navigator.storage.estimate();
        const used = dlEstimate.usage || 0, quota = dlEstimate.quota || 0;
        const mineSize = dlMeta.reduce((a, d) => a + (d.size || 0), 0);
        $('dl-storage-summary').innerText = `تحميلات التطبيق: ${fmtSize(mineSize)} (${arNum(dlMeta.length)} سورة) · المساحة المستخدمة من المتصفح: ${fmtSize(used)} من ${fmtSize(quota)}`;
        $('dl-storage-fill').style.width = quota ? Math.min(100, used / quota * 100) + '%' : '0%';
        const persisted = navigator.storage.persisted ? await navigator.storage.persisted() : false;
        $('dl-storage-caption').innerText = persisted ? 'التخزين الدائم مفعّل — لن يحذفه المتصفح تلقائياً' : 'التخزين غير دائم — قد يحذفه المتصفح عند ضغط المساحة';
        $('dl-persist-btn').classList.toggle('hidden', persisted);
      } catch(e) {
        $('dl-storage-summary').innerText = `تحميلات التطبيق: ${arNum(dlMeta.length)} سورة`;
      }
    }

    function renderDownloads() {
            refreshStorageSummary();
      const r = state.reciters[state.reciterIdx];
      const m = r ? (r.moshaf[state.recitationIdx] || r.moshaf[0]) : null;
      if (r && m && !m.isLiveRadio) {
        const ids = m.surah_list ? m.surah_list.split(',').map(Number) : Array.from({length:114},(_,i)=>i+1);
        const mine = dlMeta.filter(d => d.reciterUid === r.uid).length;
        $('dl-reciter-name').innerText = r.name;
        $('dl-reciter-sub').innerText = `${m.name} · محمّل ${arNum(mine)} من ${arNum(ids.length)} سورة`;
        $('dl-reciter-btn').disabled = false;
      } else {
        $('dl-reciter-name').innerText = 'لم يُختر قارئ';
        $('dl-reciter-sub').innerText = 'اختر قارئاً من تبويب الاستماع أولاً';
        $('dl-reciter-btn').disabled = true;
      }
      if (dlBatch) {
        $('dl-batch-progress').classList.remove('hidden');
        $('dl-batch-cancel').classList.remove('hidden');
        $('dl-batch-fill').style.width = Math.round(dlBatch.done / dlBatch.total * 100) + '%';
        $('dl-batch-caption').innerText = `جاري التحميل: ${arNum(dlBatch.done)} من ${arNum(dlBatch.total)} سورة`;
      } else {
        $('dl-batch-progress').classList.add('hidden');
        $('dl-batch-cancel').classList.add('hidden');
      }

      const act = $('dl-active-wrap');
      act.innerHTML = '';
      if (dlActive.size) {
        const wrap = document.createElement('div');
        wrap.className = 'card';
        wrap.innerHTML = '<div class="card-title"><span class="gold-dot"></span> جاري التحميل الآن</div>';
        dlActive.forEach((e, url) => {
          const pct = e.total ? Math.round(e.received / e.total * 100) : 0;
          const row = document.createElement('div');
          row.className = 'dl-row';
          row.setAttribute('data-dl-url', url);
          row.innerHTML = `
            <div class="dl-row-info">
              <div class="dl-row-name">${e.name}</div>
              <div class="dl-row-sub">${e.total ? fmtSize(e.received) + ' من ' + fmtSize(e.total) + ' · ' + arNum(pct) + '%' : (e.received ? fmtSize(e.received) : 'جارٍ البدء…')}</div>
              <div class="progress-track" style="margin-top:4px;"><div class="progress-fill" style="width:${pct}%"></div></div>
            </div>
            <button class="dl-del" aria-label="إلغاء التحميل">✕</button>`;
          row.querySelector('.dl-del').onclick = () => cancelDownload(url);
          wrap.appendChild(row);
        });
        act.appendChild(wrap);
      }

      const list = $('dl-list');
      list.innerHTML = '';
      if (!dlMeta.length) {
        list.innerHTML = '<div class="empty-state"><span class="big">—</span><span>لا توجد تحميلات بعد — حمّل سورة من زر التحميل في المشغل، أو قارئاً كاملاً من الأعلى، واستمع بلا إنترنت</span></div>';
        return;
      }
      const groups = new Map();
      dlMeta.forEach(d => {
        if (!groups.has(d.reciterUid)) groups.set(d.reciterUid, []);
        groups.get(d.reciterUid).push(d);
      });
      groups.forEach((items, uid) => {
        items.sort((a, b) => a.surahId - b.surahId);
        const total = items.reduce((a, d) => a + (d.size || 0), 0);
        const g = document.createElement('div');
        g.className = 'dl-group';
        const head = document.createElement('div');
        head.className = 'dl-group-head';
        head.innerHTML = `<div><div class="dl-group-name">${items[0].reciterName}</div><div class="dl-group-meta">${arNum(items.length)} سورة · ${fmtSize(total)}</div></div>`;
        const delAll = document.createElement('button');
        delAll.className = 'dl-del';
        delAll.setAttribute('aria-label', 'حذف كل تحميلات القارئ');
        delAll.innerText = '✕';
        delAll.onclick = () => deleteReciterDownloads(uid);
        head.appendChild(delAll);
        g.appendChild(head);
        items.forEach(d => {
          const row = document.createElement('div');
          row.className = 'dl-row';
          row.innerHTML = `
            <div class="dl-row-info">
              <div class="dl-row-name">سورة ${d.surahName}</div>
              <div class="dl-row-sub">${fmtSize(d.size)}</div>
            </div>
            <button class="dl-del" aria-label="حذف السورة">✕</button>`;
          row.querySelector('.dl-del').onclick = () => deleteDownload(d.url);
          g.appendChild(row);
        });
        list.appendChild(g);
      });
    }
    loadDlMeta();
    $('dl-reciter-btn').onclick = downloadWholeReciter;
    $('dl-batch-cancel').onclick = cancelBatch;
    $('dl-persist-btn').onclick = async () => {
      try {
        const ok = await navigator.storage.persist();
        showToast(ok ? 'تم تفعيل التخزين الدائم' : 'لم يسمح المتصفح بالتخزين الدائم');
      } catch(e) { showToast('غير مدعوم في هذا المتصفح'); }
      refreshStorageSummary();
    };

    /* ══════════ القراء والتلاوات (mp3quran.net) ══════════ */
    function validateReciter(reciter) {
      if (!reciter.moshaf || reciter.moshaf.length === 0) return false;
      reciter.moshaf = reciter.moshaf.filter(m => m.server && m.server.trim() !== "");
      return reciter.moshaf.length > 0;
    }

    /* إزالة التكرار الحقيقية: نفس القارئ قد يرد بالعربية والإنجليزية وبأكثر من رواية.
       المفتاح الأساسي هو رابط خادم المصحف (لا يتغير بين اللغات)، ثم دمج بالاسم بعد
       إزالة التشكيل والألقاب والمسافات لجمع روايات القارئ الواحد تحت بطاقة واحدة. */
    function buildRecitersFromApi(arData, engData, radData) {
      const isArabic = n => /[\u0600-\u06FF]/.test(n || '');
      const cleanServer = s => (s || '').trim().replace(/\/+$/, '');
      const nameKey = n => normalizeName(n).replace(/^(الشيخ|القارئ|الدكتور|الاستاذ|المعلم)\s+/g, '').replace(/\s+/g, '');

      // المرحلة 1: سجل واحد لكل خادم مصحف، ونفضّل الاسم العربي دائماً
      const byServer = new Map();
      const allRawReciters = [...(arData.reciters || []), ...(engData.reciters || [])];
      for (let r of allRawReciters) {
        if (!validateReciter(r)) continue;
        const arabic = isArabic(r.name);
        for (const m of r.moshaf) {
          const key = cleanServer(m.server);
          if (!key) continue;
          if (byServer.has(key)) {
            const ex = byServer.get(key);
            if (arabic && !ex._arabic) { ex.name = r.name; ex._arabic = true; }
          } else {
            byServer.set(key, { uid: 'r_' + r.id, name: r.name, moshaf: [m], _arabic: arabic });
          }
        }
      }
      // المرحلة 2: دمج خوادم القارئ الواحد (رواياته المتعددة) تحت اسم واحد
      const byName = new Map();
      for (const rec of byServer.values()) {
        const nk = nameKey(rec.name);
        if (!byName.has(nk)) { byName.set(nk, rec); continue; }
        const ex = byName.get(nk);
        if (rec._arabic && !ex._arabic) { ex.name = rec.name; ex._arabic = true; }
        rec.moshaf.forEach(m => {
          if (!ex.moshaf.some(em => cleanServer(em.server) === cleanServer(m.server))) ex.moshaf.push(m);
        });
      }
      const reciters = Array.from(byName.values());
      const radios = (radData.radios || []).filter(rad => rad.url);
      radios.forEach(rad => {
        reciters.push({
          uid: 'rad_' + rad.id, name: rad.name,
          moshaf: [{ name: 'بث مباشر', server: rad.url, surah_list: '', isLiveRadio: true }]
        });
      });
      return reciters;
    }

    async function loadData() {
      try {
        const cached = JSON.parse(localStorage.getItem('noor_reciters_cache_v1') || 'null');
        if (cached && Array.isArray(cached.reciters) && cached.reciters.length) {
          state.reciters = cached.reciters;
          renderReciters(); restoreSelection(); updateUI();
        }
      } catch (e) {}

      try {
        const [arRes, engRes, radRes] = await Promise.all([
          fetch('https://www.mp3quran.net/api/v3/reciters?language=ar'),
          fetch('https://www.mp3quran.net/api/v3/reciters?language=eng'),
          fetch('https://www.mp3quran.net/api/v3/radios?language=ar')
        ]);
        const arData = await arRes.json();
        const engData = await engRes.json();
        const radData = await radRes.json();
        state.reciters = buildRecitersFromApi(arData, engData, radData);
        try { localStorage.setItem('noor_reciters_cache_v1', JSON.stringify({ reciters: state.reciters, ts: Date.now() })); } catch (e) {}
        renderReciters(); restoreSelection(); updateUI();
      } catch (e) {
        if (!state.reciters.length) {
          showToast('خطأ في تحميل البيانات، تحقق من الاتصال');
          $('suwar-empty-text').innerText = 'تعذّر تحميل قائمة القراء — تحقق من الاتصال بالإنترنت وأعد فتح التطبيق';
          $('suwar-empty').classList.remove('hidden');
        }
      }
    }

    function renderReciters() {
      const query = normalizeName($('search-input').value);
      const list = $('suggester-list');
      list.innerHTML = '';
      const filtered = state.reciters.filter(r => {
        const matchesSearch = normalizeName(r.name).includes(query);
        const matchesFav = state.showingFavs === 'reciters' ? state.favorites.reciters.includes(r.uid) : true;
        return matchesSearch && matchesFav;
      }).slice(0, 100);

      filtered.forEach(r => {
        const li = document.createElement('li');
        const isFav = state.favorites.reciters.includes(r.uid);
        li.setAttribute('role', 'option');
        li.innerText = (isFav ? '♥ ' : '') + r.name;
        li.onclick = () => selectReciter(r);
        list.appendChild(li);
      });
    }

    function selectReciter(r) {
      state.reciterIdx = state.reciters.indexOf(r);
      state.recitationIdx = 0;
      $('suggester-list').classList.remove('active');
      if (!$('drawer-overlay').classList.contains('hidden')) closeDrawer();
      updateUI();
      if (!audioEl.paused) safePlay();
    }

    function toggleFavView(type) {
      state.showingFavs = (state.showingFavs === type) ? null : type;
      $('fav-main-btn').classList.toggle('active', !!state.showingFavs);
      $('fav-dropdown-menu').classList.remove('show');
      $('fav-main-btn').setAttribute('aria-expanded', 'false');
      renderReciters(); renderSuwar();
    }
    $('fav-main-btn').onclick = (e) => {
      e.stopPropagation();
      const menu = $('fav-dropdown-menu');
      menu.classList.toggle('show');
      $('fav-main-btn').setAttribute('aria-expanded', menu.classList.contains('show') ? 'true' : 'false');
    };
    document.querySelectorAll('#fav-dropdown-menu button').forEach(b => {
      b.onclick = () => toggleFavView(b.dataset.fav);
    });

    function updateUI() {
      const r = state.reciters[state.reciterIdx]; if(!r) return;
      const m = r.moshaf[state.recitationIdx] || r.moshaf[0];
      const isLive = !!m.isLiveRadio;
      $('now-playing-title').innerText = r.name;
      if(isLive) {
        $('suwar-container').classList.add('hidden');
        $('now-playing-surah').innerText = 'بث مباشر';
      } else {
        $('suwar-container').classList.remove('hidden');
        $('now-playing-surah').innerText = 'سورة ' + SUWAR[state.surahIdx].name;
      }
      const isFavR = state.favorites.reciters.includes(r.uid);
      $('fav-reciter-btn').innerHTML = isFavR ? ICONS.heart : ICONS.heartOutline;

      const sel = $('recitation-select'); sel.innerHTML = '';
      r.moshaf.forEach((mo, i) => {
        const opt = document.createElement('option');
        opt.value = i; opt.innerText = mo.name;
        if(i === state.recitationIdx) opt.selected = true;
        sel.appendChild(opt);
      });
      renderSuwar(); saveSelection(); updateMediaSession(); renderContinueCard(); updateMiniPlayer();
    }

    function renderSuwar() {
      const query = normalizeName($('surah-search-input').value);
      const container = $('suwar-list');
      container.innerHTML = '';
      const r = state.reciters[state.reciterIdx];
      const m = r ? (r.moshaf[state.recitationIdx] || r.moshaf[0]) : null;
      const availableSuwar = m && m.surah_list ? m.surah_list.split(',').map(Number) : Array.from({length:114}, (_,i)=>i+1);
      const khatmaRead = loadKhatma().read;
      let shown = 0;

      SUWAR.forEach((s, i) => {
        if(query && !normalizeName(s.name).includes(query)) return;
        if(state.showingFavs === 'suwar' && !state.favorites.suwar.includes(i)) return;
        if(!availableSuwar.includes(s.id)) return;
        shown++;

        const li = document.createElement('li');
        const isFav = state.favorites.suwar.includes(i);
        li.className = 'surah-item' + (i === state.surahIdx ? ' active' : '');
        li.setAttribute('tabindex', '0');
        li.setAttribute('role', 'button');
        li.setAttribute('aria-label', 'سورة ' + s.name);
        li.innerHTML = `
          <div class="surah-no">${arDigits(s.id)}</div>
          <div class="surah-name"><span class="surah-t">${s.name}</span>${
            (khatmaRead.includes(s.id) ? '<span class="surah-chip">مقروءة ✓</span>' : '') +
            ((m && !m.isLiveRadio && dlFind(surahUrl(m.server, s.id))) ? '<span class="surah-chip dl">محمّلة ✓</span>' : '')
          }</div>
          <div class="surah-actions">
            <button class="action-icon ${isFav ? 'active' : ''}" data-act="fav" aria-label="مفضلة">♥</button>
            <button class="act-read" data-act="read" aria-label="قراءة">قراءة</button>
            <button class="action-icon" data-act="share" aria-label="مشاركة"></button>
          </div>
        `;
        li.querySelector('[data-act="fav"]').onclick = (e) => toggleFavSurah(i, e);
        li.querySelector('[data-act="read"]').onclick = (e) => { e.stopPropagation(); openReader(s.id); };
        const shareBtn = li.querySelector('[data-act="share"]');
        shareBtn.innerHTML = ICONS.share;
        shareBtn.onclick = (e) => shareSurah(i, e);
        const play = () => { state.surahIdx = i; updateUI(); safePlay(); };
        li.onclick = (e) => { if (e.target.closest('.action-icon')) return; play(); };
        li.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } };
        container.appendChild(li);
      });
      $('suwar-empty').classList.toggle('hidden', shown > 0 || !state.reciters.length);
      if (shown === 0 && state.reciters.length) {
        $('suwar-empty-text').innerText = state.showingFavs === 'suwar' ? 'لا توجد سور في المفضلة بعد — اضغط ♥ على أي سورة' : 'لا توجد سور مطابقة لبحثك';
      }
    }

    function toggleFavSurah(idx, e) {
      e.stopPropagation();
      const i = state.favorites.suwar.indexOf(idx);
      if(i > -1) state.favorites.suwar.splice(i, 1);
      else state.favorites.suwar.push(idx);
      saveFavs(); renderSuwar();
    }

    function toggleFavReciterUid(uid) {
      const i = state.favorites.reciters.indexOf(uid);
      if (i > -1) state.favorites.reciters.splice(i, 1);
      else state.favorites.reciters.push(uid);
      saveFavs();
    }
    $('fav-reciter-btn').onclick = () => {
      const r = state.reciters[state.reciterIdx];
      if (!r) return;
      toggleFavReciterUid(r.uid);
      updateUI();
    };

    function saveFavs() { localStorage.setItem('noor_favs', JSON.stringify(state.favorites)); }

    function saveSelection() {
      const r = state.reciters[state.reciterIdx];
      if(r) {
        try {
          localStorage.setItem('noor_last', JSON.stringify({
            r: r.uid, s: state.surahIdx, m: state.recitationIdx, t: audioEl.currentTime
          }));
        } catch(e){}
      }
    }

    function restoreSelection() {
      const last = localStorage.getItem('noor_last');
      if(last) {
        try {
          const d = JSON.parse(last);
          const idx = state.reciters.findIndex(r => r.uid === d.r);
          if(idx > -1) {
            state.reciterIdx = idx;
            state.surahIdx = d.s || 0;
            state.recitationIdx = d.m || 0;
            if(d.t) { try { audioEl.currentTime = d.t; } catch(e){} }
          }
        } catch(e){}
      }
    }

    async function safePlay() {
      const r = state.reciters[state.reciterIdx];
      if (!r) { showToast('اختر قارئاً أولاً'); return; }
      const m = r.moshaf[state.recitationIdx] || r.moshaf[0];
      let url = m.isLiveRadio ? m.server : `${m.server}/${String(SUWAR[state.surahIdx].id).padStart(3, '0')}.mp3`;
      const needsResolve = (audioEl.dataset.remote !== url) || !/^blob:/.test(audioEl.src || '');
      if (needsResolve) {
        audioEl.dataset.remote = url;
        const resolved = m.isLiveRadio ? url : await resolvePlayableUrl(url);
        if (audioEl.src !== resolved) { audioEl.src = resolved; audioEl.load(); }
        setCachedBadge(!m.isLiveRadio && /^blob:/.test(resolved));
      }
      state.hasPlayed = true;
      try { if (window.__logPlay) window.__logPlay({ surahId: SUWAR[state.surahIdx].id, surahName: SUWAR[state.surahIdx].name, reciterUid: r.uid, reciterName: r.name, moshafIdx: state.recitationIdx, server: m.server, url: m.isLiveRadio ? '' : url }); } catch (e) {}
      audioEl.play().catch(() => showToast('خطأ في التشغيل'));
      updateMediaSession(); updateMiniPlayer();
    }

    function setCachedBadge(on){ const b=$('np-cached'); if(b) b.classList.toggle('hidden',!on); }
    audioEl.addEventListener('error', async function(){
      const remote = audioEl.dataset.remote || '';
      if (!remote || /^blob:/.test(audioEl.src || '')) return;
      try{
        const c = await caches.open(DL_CACHE);
        const hit = await c.match(remote);
        if (!hit) return;
        audioEl.src = URL.createObjectURL(await hit.blob());
        audioEl.load();
        setCachedBadge(true);
        audioEl.play().catch(function(){});
        showToast('تعذّر الاتصال — يعمل من النسخة المحفوظة');
      }catch(e){}
    });

    /* ══════════ Media Session — شاشة القفل والإشعار (v21) ══════════
       العنوان: نص الآية الجارية (أو اسم السورة والآية لو النص غير متاح)
       الفنان: MeGo Mohmed | محمد ميجو — الألبوم: نور الإيمان */
    const MS_ARTIST = 'MeGo Mohmed | محمد ميجو';
    const MS_ALBUM = 'نور الإيمان';
    const MS_ARTWORK = [
      { src: 'artwork/noor-artwork-96.png',  sizes: '96x96',   type: 'image/png' },
      { src: 'artwork/noor-artwork-192.png', sizes: '192x192', type: 'image/png' },
      { src: 'artwork/noor-artwork-512.png', sizes: '512x512', type: 'image/png' }
    ];
    const MS_LOGO = [
      { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }
    ];

    function msAyahText() {
      const a = state.ayahData && state.ayahData.ayahs[state.ayahIdx];
      return a && a.text ? String(a.text).trim() : '';
    }
    function msSurahName() {
      const s = (state.mode === 'ayah' ? SUWAR[state.ayahSurahIdx] : SUWAR[state.surahIdx]) || SUWAR[state.surahIdx];
      return s ? s.name : '';
    }
    function msAyahLabel() {
      const a = state.ayahData && state.ayahData.ayahs[state.ayahIdx];
      const n = a ? String(a.numberInSurah).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }) : '';
      return 'سورة ' + msSurahName() + ' — آية ' + n;
    }

    /* وصف التشغيل الحالي كما يظهر على شاشة القفل */
    function buildMediaMetadata() {
      const r = state.reciters[state.reciterIdx];
      const m = r ? (r.moshaf[state.recitationIdx] || r.moshaf[0]) : null;
      if (state.mode === 'ayah' && state.ayahData) {
        const txt = msAyahText();
        return {
          title: txt || msAyahLabel(),
          artist: MS_ARTIST,
          album: MS_ALBUM,
          artwork: txt ? MS_ARTWORK : MS_LOGO
        };
      }
      return {
        title: (m && m.isLiveRadio) ? 'بث مباشر' : ('سورة ' + msSurahName()),
        artist: MS_ARTIST,
        album: MS_ALBUM,
        artwork: MS_ARTWORK
      };
    }

    function updateMediaSessionMeta() {
      if (!('mediaSession' in navigator)) return;
      try { navigator.mediaSession.metadata = new MediaMetadata(buildMediaMetadata()); } catch (e) {}
    }

    function updateMediaPositionState() {
      if (!('mediaSession' in navigator) || !navigator.mediaSession.setPositionState) return;
      try {
        const d = audioEl.duration;
        if (!isFinite(d) || d <= 0) return;
        navigator.mediaSession.setPositionState({
          duration: d, playbackRate: audioEl.playbackRate || 1,
          position: Math.min(Math.max(audioEl.currentTime, 0), d)
        });
      } catch (e) {}
    }

    /* أزرار شاشة القفل: تشغيل/إيقاف، السابق/التالي (آية أو سورة حسب الوضع)، ±١٠ ثوانٍ */
    function msPlay() {
      if (state.mode === 'ayah' && state.ayahData) {
        const a = state.ayahData.ayahs[state.ayahIdx];
        if (a && audioEl.dataset.remote === a.audio && audioEl.currentTime > 0 && !audioEl.ended) {
          audioEl.play().catch(function () {});
          return;
        }
        playCurrentAyah();
        return;
      }
      if (audioEl.paused) safePlay();
    }
    function msPause() { try { audioEl.pause(); } catch (e) {} }
    function msPrev() {
      if (state.mode === 'ayah' && state.ayahData) { prevAyah(); return; }
      try { $('btn-prev').click(); } catch (e) {}
    }
    function msNext() {
      if (state.mode === 'ayah' && state.ayahData) { nextAyah(); return; }
      try { $('btn-next').click(); } catch (e) {}
    }
    function msSeek(delta) {
      try {
        const d = audioEl.duration;
        let t = audioEl.currentTime + delta;
        if (isFinite(d) && d > 0) t = Math.min(d - 0.25, t);
        audioEl.currentTime = Math.max(0, t);
        /* مع مصدر التوقيتات: الملف واحد للسورة، فنحدّث الآية المعروضة لتطابق الموضع الجديد */
        if (state.mode === 'ayah' && state.ayahData && state.ayahData.source === 'timing') {
          const ms = audioEl.currentTime * 1000;
          const i = state.ayahData.ayahs.findIndex(function (a) {
            return a.startMs != null && a.endMs != null && ms >= a.startMs && ms < a.endMs;
          });
          if (i > -1 && i !== state.ayahIdx) { state.ayahIdx = i; updateAyahUI(); updateMediaSessionMeta(); }
        }
        updateMediaPositionState();
      } catch (e) {}
    }

    function registerMediaHandlers() {
      if (!('mediaSession' in navigator)) return;
      const set = function (name, fn) { try { navigator.mediaSession.setActionHandler(name, fn); } catch (e) {} };
      set('play', msPlay);
      set('pause', msPause);
      set('previoustrack', msPrev);
      set('nexttrack', msNext);
      set('seekbackward', function (d) { msSeek(-((d && d.seekOffset) || 10)); });
      set('seekforward', function (d) { msSeek((d && d.seekOffset) || 10); });
    }

    function updateMediaSession() { updateMediaSessionMeta(); }

    /* للتحقق من شاشة القفل من الـ console */
    window.__mediaSession = { metadata: buildMediaMetadata, update: updateMediaSessionMeta, register: registerMediaHandlers };
    registerMediaHandlers();

    $('btn-dl').onclick = () => {
      const r = state.reciters[state.reciterIdx];
      if (!r) return;
      downloadSurahAudio(r.uid, state.recitationIdx, SUWAR[state.surahIdx].id).then(ok => { if (ok) showToast('تم التحميل — متاح دون إنترنت'); });
    };
    $('btn-dl').title = 'تحميل للاستماع دون إنترنت';
    $('btn-dl').setAttribute('aria-label', 'تحميل السورة للاستماع دون إنترنت');


    async function shareSurah(idx, e) {
      e.stopPropagation();
      const r = state.reciters[state.reciterIdx];
      if (!r) return;
      const m = r.moshaf[state.recitationIdx] || r.moshaf[0];
      const url = `${m.server}/${String(SUWAR[idx].id).padStart(3, '0')}.mp3`;
      const fileName = `سورة ${SUWAR[idx].name} - ${r.name}.mp3`;
      if (state.shareCache.has(url)) {
        try { await navigator.share({ files: [state.shareCache.get(url)], title: 'مشاركة سورة' }); } catch(err){}
        return;
      }
      showToast('جاري تجهيز السورة للمشاركة...');
      try {
        if(window.Android && typeof window.Android.shareFile === 'function') {
          window.Android.shareFile(url, fileName);
        } else if (navigator.canShare && navigator.share) {
          const response = await fetch(url);
          if (!response.ok) throw new Error('Network response was not ok');
          const blob = await response.blob();
          const file = new File([blob], fileName, { type: 'audio/mpeg' });
          if (!navigator.canShare({ files: [file] })) { showToast('المشاركة غير مدعومة'); return; }
          state.shareCache.set(url, file);
          await navigator.share({ files: [file], title: 'مشاركة سورة' });
        } else {
          showToast('المشاركة غير مدعومة');
        }
      } catch (err) {
        if (err && err.name !== 'AbortError') showToast('فشلت المشاركة');
      }
    }

    $('btn-play').onclick = async () => {
      if(state.mode === 'ayah') {
        if(audioEl.paused) {
          if(!state.ayahData) await loadAyahSurah();
          playCurrentAyah();
        } else { audioEl.pause(); }
      } else {
        if(audioEl.paused) safePlay(); else audioEl.pause();
      }
    };
    audioEl.onplay = () => {
      setPlayIcon();
      updateMiniPlayer();
      updateMediaSessionMeta();
      updateMediaPositionState();
      if ('mediaSession' in navigator) navigator.mediaSession.playbackState = "playing";
    };
    audioEl.onpause = () => {
      setPlayIcon();
      updateMiniPlayer();
      updateMediaSessionMeta();
      updateMediaPositionState();
      if ('mediaSession' in navigator) navigator.mediaSession.playbackState = "paused";
    };
    audioEl.ontimeupdate = () => {
      updateMediaPositionState();
      if(isFinite(audioEl.duration)) {
        $('seeker-fill').style.width = (audioEl.currentTime / audioEl.duration) * 100 + '%';
        $('time-passed').innerText = formatTime(audioEl.currentTime);
        $('time-remaining').innerText = formatTime(audioEl.duration - audioEl.currentTime);
        if (Math.floor(audioEl.currentTime) % 5 === 0) saveSelection();
      }
    };

    audioEl.onended = () => {
      if (typeof sleepAtSurahEnd !== 'undefined' && sleepAtSurahEnd) { sleepStop('توقف التشغيل — انتهت السورة'); return; }
      if (state.mode === 'ayah') {
        if (!state.memorizing) nextAyah();
      } else if (state.repeatMode === 1) {
        safePlay();
      } else {
        $('btn-next').click();
      }
    };

    const arDigits = v => String(v).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
    function formatTime(s) { const m = Math.floor(s / 60); const sec = Math.floor(s % 60); return arDigits(m) + ':' + arDigits(String(sec).padStart(2, '0')); }

    $('seeker-container').onclick = (e) => {
      if (!isFinite(audioEl.duration) || !audioEl.duration) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (rect.right - e.clientX) / rect.width));
      audioEl.currentTime = ratio * audioEl.duration;
    };
    $('seeker-container').onkeydown = (e) => {
      if (!isFinite(audioEl.duration) || !audioEl.duration) return;
      if (e.key === 'ArrowLeft') { audioEl.currentTime = Math.min(audioEl.duration, audioEl.currentTime + 5); e.preventDefault(); }
      if (e.key === 'ArrowRight') { audioEl.currentTime = Math.max(0, audioEl.currentTime - 5); e.preventDefault(); }
    };

    $('dark-toggle').onclick = () => {
      state.darkMode = !state.darkMode; localStorage.setItem('noor_dark', state.darkMode);
      document.documentElement.setAttribute('data-theme', state.darkMode ? 'dark' : 'light');
      setDarkIcon();
    };

    /* ══════════ مواقيت الصلاة (aladhan.com) ══════════ */
    const PRAYER_NAMES = { Fajr: 'الفجر', Sunrise: 'الشروق', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء' };
    const PRAYER_MAIN = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

    async function loadPrayersByCoords(lat, lng) {
      try {
        const res = await fetch(`https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lng}&method=5`);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        state.prayerTimes = data.data.timings;
        state.prayerMeta = { hijri: data.data.date && data.data.date.hijri, loc: 'موقعك الحالي' };
        state.prayerLoaded = true;
        try { localStorage.setItem('noor_last_coords', JSON.stringify({ lat, lng })); } catch(e){}
        renderPrayers(); renderPrayerPage();
      } catch(e) { prayerLoadError(); }
    }

    async function loadPrayersByCity(cityCountry) {
      const [city, country] = cityCountry.split(',').map(s => (s || '').trim());
      try {
        const res = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city || 'Cairo')}&country=${encodeURIComponent(country || 'Egypt')}&method=5`);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        state.prayerTimes = data.data.timings;
        state.prayerMeta = { hijri: data.data.date && data.data.date.hijri, loc: (city || 'Cairo') + (country ? '، ' + country : '') };
        state.prayerLoaded = true;
        renderPrayers(); renderPrayerPage();
      } catch(e) { prayerLoadError(); }
    }

    function prayerLoadError() {
      if (!state.prayerTimes) {
        $('prayer-countdown').innerText = 'تعذّر تحميل المواقيت — تحقق من الاتصال';
        $('prayer-full-error').classList.remove('hidden');
        $('prayer-full-list').innerHTML = '';
        $('prayer-loc-label').innerHTML = ICONS.pin + ' تعذّر تحديد الموقع';
        $('home-next-prayer-loc').innerText = 'تعذّر تحميل المواقيت';
      }
    }

    function initPrayerLocation() {
      const s = state.settings;
      if (s.manualCity) { loadPrayersByCity(s.manualCity); return; }
      if (s.autoLocation && navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          pos => loadPrayersByCoords(pos.coords.latitude, pos.coords.longitude),
          () => loadPrayersByCity('Cairo,Egypt'),
          { timeout: 8000 }
        );
      } else {
        loadPrayersByCity('Cairo,Egypt');
      }
    }

    function nextPrayerInfo() {
      if (!state.prayerTimes) return null;
      const t = state.prayerTimes;
      const now = new Date();
      for (const k of PRAYER_MAIN) {
        const [h, m] = t[k].split(':');
        const pDate = new Date(); pDate.setHours(+h, +m, 0, 0);
        if (now < pDate) return { key: k, name: PRAYER_NAMES[k], date: pDate };
      }
      // بعد العشاء: القادمة فجر الغد
      const [fh, fm] = t.Fajr.split(':');
      const fDate = new Date(); fDate.setDate(fDate.getDate() + 1); fDate.setHours(+fh, +fm, 0, 0);
      return { key: 'Fajr', name: PRAYER_NAMES.Fajr, date: fDate, tomorrow: true };
    }

    function checkPrayerNotification() {
      if (!state.settings.notifyPrayer || !state.prayerTimes) return;
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      const todayStr = new Date().toDateString();
      let notified = {};
      try { notified = JSON.parse(localStorage.getItem('noor_notified') || '{}'); } catch(e) {}
      if (notified.date !== todayStr) notified = { date: todayStr, prayers: [] };
      const hhmm = new Date().toTimeString().slice(0, 5);
      PRAYER_MAIN.forEach(k => {
        if (state.prayerTimes[k] === hhmm && !notified.prayers.includes(k)) {
          try { new Notification('حان وقت الصلاة', { body: `حان الآن وقت صلاة ${PRAYER_NAMES[k]}`, icon: 'icons/icon-192.png' }); } catch(e) {}
          notified.prayers.push(k);
        }
      });
      localStorage.setItem('noor_notified', JSON.stringify(notified));
    }

    function renderPrayers() {
      if(!state.prayerTimes) return;
      const t = state.prayerTimes;
      const np = nextPrayerInfo();
      $('prayer-content').innerHTML = PRAYER_MAIN.map(k =>
        `<div class="prayer-item ${np && np.key === k && !np.tomorrow ? 'active' : ''}"><span class="prayer-name">${PRAYER_NAMES[k]}</span><span class="prayer-time">${arDigits(t[k])}</span></div>`
      ).join('');
      if (np) {
        const diff = np.date - new Date();
        const hh = Math.floor(diff / 3600000);
        const mm = Math.floor((diff % 3600000) / 60000);
        const ss = Math.floor((diff % 60000) / 1000);
        const countStr = `${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`;
        const countAr = arDigits(countStr);
        $('prayer-countdown').innerText = `متبقي ${countAr} على صلاة ${np.name}${np.tomorrow ? ' (غداً)' : ''}`;
        $('home-next-prayer-name').innerText = 'صلاة ' + np.name + (np.tomorrow ? ' — غداً' : '');
        $('home-next-prayer-count').innerText = countAr;
        $('home-next-prayer-loc').innerText = np.date.toLocaleTimeString('ar-EG', {hour:'2-digit', minute:'2-digit'}) + ' · ' + (state.prayerMeta ? state.prayerMeta.loc : '');
      }
    }

    function renderPrayerPage() {
      if (!state.prayerTimes) {
        if (!state.prayerLoaded) return;
        return;
      }
      $('prayer-full-error').classList.add('hidden');
      const t = state.prayerTimes;
      const np = nextPrayerInfo();
      $('prayer-loc-label').innerHTML = ICONS.pin + ' ' + (state.prayerMeta ? state.prayerMeta.loc : '');
      if (state.prayerMeta && state.prayerMeta.hijri) {
        const h = state.prayerMeta.hijri;
        const WD = { 'الاحد': 'الأحد', 'الاربعاء': 'الأربعاء', 'الخميس': 'الخميس' };
        const wdName = WD[h.weekday.ar] || h.weekday.ar;
        $('prayer-hijri-big').innerText = `${wdName}، ${arDigits(h.day)} ${h.month.ar} ${arDigits(h.year)} هـ`;
      }
      $('prayer-greg-big').innerText = new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      $('prayer-full-list').innerHTML = Object.keys(PRAYER_NAMES).map(k => {
        const isNext = np && np.key === k && !np.tomorrow;
        return `<div class="prayer-full-row ${isNext ? 'next' : ''}">
          <span class="prayer-full-name">${PRAYER_NAMES[k]} ${isNext ? '<span class="next-badge">القادمة</span>' : ''}</span>
          <span class="prayer-full-time">${arDigits(t[k])}</span>
        </div>`;
      }).join('');
    }
    $('prayer-retry').onclick = () => {
      $('prayer-full-error').classList.add('hidden');
      $('prayer-full-list').innerHTML = '<div class="tafsir-loading" style="justify-content:center; padding:20px;"><span class="spinner"></span> جاري تحميل المواقيت...</div>';
      initPrayerLocation();
    };
    $('prayer-change-loc').onclick = openSettings;
    $('prayer-bar').onclick = () => switchTab('prayer');
    $('prayer-bar').onkeydown = (e) => { if (e.key === 'Enter') switchTab('prayer'); };

    function startClock() {
      function tick() {
        const now = new Date();
        $('digital-clock').innerText = now.toLocaleTimeString('ar-EG', {hour12:false});
        $('gregorian-date').innerText = now.toLocaleDateString('ar-EG', {year:'numeric',month:'long',day:'numeric'});
        try { $('hijri-date').innerText = new Intl.DateTimeFormat('ar-SA-u-ca-islamic', {year:'numeric',month:'long',day:'numeric'}).format(now); } catch(e){}
        renderPrayers();
        checkPrayerNotification();
      }
      tick(); setInterval(tick, 1000);
    }

    /* ══════════ وضع "آية بآية" ══════════ */
    async function ensureQuranText() {
      if (state.quranText) return state.quranText;
      try {
        const cached = localStorage.getItem('noor_quran_text_v1');
        if (cached) { state.quranText = JSON.parse(cached); return state.quranText; }
      } catch (e) {}
      const res = await fetch('https://api.alquran.cloud/v1/quran/quran-uthmani');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      const bySurah = {};
      json.data.surahs.forEach(s => { bySurah[s.number] = s.ayahs.map(a => a.text); });
      state.quranText = bySurah;
      try { localStorage.setItem('noor_quran_text_v1', JSON.stringify(bySurah)); } catch (e) {}
      return bySurah;
    }

    async function loadAyahReciters() {
      try {
        const cached = JSON.parse(localStorage.getItem('noor_ayah_reciters_cache_v1') || 'null');
        if (cached && Array.isArray(cached.list) && cached.list.length) {
          state.ayahReciters = cached.list;
          buildAyahCombinedList();
        }
      } catch (e) {}
      try {
        const res = await fetch('https://api.alquran.cloud/v1/edition?format=audio');
        const data = await res.json();
        const list = (data.data || []).slice();
        list.sort((a, b) => (a.language === 'ar' ? 0 : 1) - (b.language === 'ar' ? 0 : 1) || a.englishName.localeCompare(b.englishName));
        state.ayahReciters = list;
        try { localStorage.setItem('noor_ayah_reciters_cache_v1', JSON.stringify({ list })); } catch (e) {}
      } catch (e) { if (!state.ayahReciters.length) showToast('تعذر تحميل بعض قراء وضع آية بآية'); }
      buildAyahCombinedList();
    }

    async function loadTimingReads() {
      try {
        const cached = JSON.parse(localStorage.getItem('noor_timing_reads_cache_v1') || 'null');
        if (cached && Array.isArray(cached.list) && cached.list.length) {
          state.timingReads = cached.list;
          buildAyahCombinedList();
        }
      } catch (e) {}
      try {
        const res = await fetch('https://mp3quran.net/api/v3/ayat_timing/reads');
        const list = await res.json();
        state.timingReads = list;
        try { localStorage.setItem('noor_timing_reads_cache_v1', JSON.stringify({ list })); } catch (e) {}
      } catch (e) {}
      buildAyahCombinedList();
    }

    const EVERYAYAH = [["Abdul_Basit_Murattal_64kbps", "Abdul Basit Murattal", "64kbps"], ["Abdul_Basit_Murattal_192kbps", "Abdul Basit Murattal", "192kbps"], ["Abdul_Basit_Mujawwad_128kbps", "Abdul Basit Mujawwad", "128kbps"], ["Abdullah_Basfar_32kbps", "Abdullah Basfar", "32kbps"], ["Abdullah_Basfar_64kbps", "Abdullah Basfar", "64kbps"], ["Abdullah_Basfar_192kbps", "Abdullah Basfar", "192kbps"], ["Abdurrahmaan_As-Sudais_64kbps", "Abdurrahmaan As-Sudais", "64kbps"], ["Abdurrahmaan_As-Sudais_192kbps", "Abdurrahmaan As-Sudais", "192kbps"], ["AbdulSamad_64kbps_QuranExplorer.Com", "AbdulSamad QuranExplorer.Com", "64kbps"], ["Abu_Bakr_Ash-Shaatree_64kbps", "Abu Bakr Ash-Shaatree", "64kbps"], ["Abu_Bakr_Ash-Shaatree_128kbps", "Abu Bakr Ash-Shaatree", "128kbps"], ["Ahmed_ibn_Ali_al-Ajamy_64kbps_QuranExplorer.Com", "Ahmed ibn Ali al-Ajamy QuranExplorer.Com", "64kbps"], ["Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net", "Ahmed ibn Ali al-Ajamy KetabAllah.Net", "128kbps"], ["Alafasy_64kbps", "Alafasy", "64kbps"], ["Alafasy_128kbps", "Alafasy", "128kbps"], ["Ghamadi_40kbps", "Ghamadi", "40kbps"], ["Hani_Rifai_64kbps", "Hani Rifai", "64kbps"], ["Hani_Rifai_192kbps", "Hani Rifai", "192kbps"], ["Husary_64kbps", "Husary", "64kbps"], ["Husary_128kbps", "Husary", "128kbps"], ["Husary_Mujawwad_64kbps", "Husary Mujawwad", "64kbps"], ["Husary_128kbps_Mujawwad", "Husary Mujawwad", "128kbps"], ["Hudhaify_32kbps", "Hudhaify", "32kbps"], ["Hudhaify_64kbps", "Hudhaify", "64kbps"], ["Hudhaify_128kbps", "Hudhaify", "128kbps"], ["Ibrahim_Akhdar_32kbps", "Ibrahim Akhdar", "32kbps"], ["Ibrahim_Akhdar_64kbps", "Ibrahim Akhdar", "64kbps"], ["Maher_AlMuaiqly_64kbps", "Maher Al Muaiqly", "64kbps"], ["MaherAlMuaiqly128kbps", "Maher Al Muaiqly", "128kbps"], ["Menshawi_16kbps", "Menshawi", "16kbps"], ["Menshawi_32kbps", "Menshawi", "32kbps"], ["Minshawy_Mujawwad_64kbps", "Minshawy Mujawwad", "64kbps"], ["Minshawy_Mujawwad_192kbps", "Minshawy Mujawwad", "192kbps"], ["Minshawy_Murattal_128kbps", "Minshawy Murattal", "128kbps"], ["Mohammad_al_Tablaway_64kbps", "Mohammad al Tablaway", "64kbps"], ["Mohammad_al_Tablaway_128kbps", "Mohammad al Tablaway", "128kbps"], ["Muhammad_Ayyoub_128kbps", "Muhammad Ayyoub", "128kbps"], ["Muhammad_Ayyoub_64kbps", "Muhammad Ayyoub", "64kbps"], ["Muhammad_Ayyoub_32kbps", "Muhammad Ayyoub", "32kbps"], ["Muhammad_Jibreel_64kbps", "Muhammad Jibreel", "64kbps"], ["Muhammad_Jibreel_128kbps", "Muhammad Jibreel", "128kbps"], ["Mustafa_Ismail_48kbps", "Mustafa Ismail", "48kbps"], ["Saood_ash-Shuraym_64kbps", "Saood bin Ibraaheem Ash-Shuraym", "64kbps"], ["Saood_ash-Shuraym_128kbps", "Saood bin Ibraaheem Ash-Shuraym", "128kbps"], ["English/Sahih_Intnl_Ibrahim_Walk_192kbps", "(English) Translated by Sahih International Recited by Ibrahim Walk", "192kbps"], ["MultiLanguage/Basfar_Walk_192kbps", "MultiLanguage/Basfar Walk", "192kbps"], ["translations/Makarem_Kabiri_16Kbps", "(Persian) Translated by Makarem Recited by Kabiri", "64Kbps"], ["translations/Fooladvand_Hedayatfar_40Kbps", "(Persian) Translated by Fooladvand Recited by Hedayatfar", "64Kbps"], ["Parhizgar_48kbps", "Parhizgar_64Kbps", "64Kbps"], ["translations/azerbaijani/balayev", "Balayev", "64Kbps"], ["Salaah_AbdulRahman_Bukhatir_128kbps", "Salaah AbdulRahman Bukhatir", "128kbps"], ["Muhsin_Al_Qasim_192kbps", "Muhsin Al Qasim", "192kbps"], ["Abdullaah_3awwaad_Al-Juhaynee_128kbps", "Abdullaah 3awwaad Al-Juhaynee", "128kbps"], ["Salah_Al_Budair_128kbps", "Salah Al Budair", "128kbps"], ["Abdullah_Matroud_128kbps", "Abdullah Matroud", "128kbps"], ["Ahmed_Neana_128kbps", "Ahmed Neana", "128kbps"], ["Muhammad_AbdulKareem_128kbps", "Muhammad AbdulKareem", "128kbps"], ["khalefa_al_tunaiji_64kbps", "Khalefa Al-Tunaiji", "64kbps"], ["mahmoud_ali_al_banna_32kbps", "Mahmoud Ali Al-Banna", "32kbps"], ["warsh/warsh_ibrahim_aldosary_128kbps", "(Warsh) Ibrahim Al-Dosary", "128kbps"], ["warsh/warsh_yassin_al_jazaery_64kbps", "(Warsh) Yassin Al-Jazaery", "64kbps"], ["warsh/warsh_Abdul_Basit_128kbps", "(Warsh) Abdul Basit", "128kbps"], ["translations/urdu_shamshad_ali_khan_46kbps", "(Urdu) Shamshad Ali Khan", "46kbps"], ["Karim_Mansoori_40kbps", "Karim Mansoori (Iran)", "40kbps"], ["Husary_Muallim_128kbps", "Husary (Muallim)", "128kbps"], ["Khaalid_Abdullaah_al-Qahtaanee_192kbps", "Khalid Abdullah al-Qahtanee", "192kbps"], ["Yasser_Ad-Dussary_128kbps", "Yasser_Ad-Dussary", "128kbps"], ["Nasser_Alqatami_128kbps", "Nasser_Alqatami", "128kbps"], ["Ali_Hajjaj_AlSuesy_128kbps", "Ali_Hajjaj_AlSuesy", "128kbps"], ["Sahl_Yassin_128kbps", "Sahl_Yassin", "128kbps"], ["ahmed_ibn_ali_al_ajamy_128kbps", "Ahmed Ibn Ali Al Ajamy", "128kbps"], ["translations/besim_korkut_ajet_po_ajet", "Besim Korkut (Bosnian)", "128kbps"], ["aziz_alili_128kbps", "Aziz Alili", "128kbps"], ["Yaser_Salamah_128kbps", "Yaser Salamah", "128kbps"], ["Akram_AlAlaqimy_128kbps", "Akram Al Alaqimy", "128kbps"], ["Ali_Jaber_64kbps", "Ali Jaber", "64kbps"], ["Fares_Abbad_64kbps", "Fares Abbad", "64kbps"], ["translations/urdu_farhat_hashmi", "Farhat Hashmi (Urdu word for word translation)", "32kbps"], ["Ayman_Sowaid_64kbps", "Ayman Sowaid", "64kbps"]];
    function buildAyahCombinedList() {
      const combined = [];
      try {
        (state.timingReads || []).forEach(tr => {
          try {
            const folder = (tr.folder_url || '').replace(/\/+$/, '');
            if (!folder) return;
            const match = (state.reciters || []).find(r =>
              r && Array.isArray(r.moshaf) && r.moshaf.length > 0 && !r.moshaf[0].isLiveRadio &&
              r.moshaf.some(m => (m && m.server || '').replace(/\/+$/, '') === folder)
            );
            if (match) combined.push({ uid: 'tm_' + tr.id, name: match.name, source: 'timing', readId: tr.id, server: folder });
          } catch (innerErr) {}
        });
      } catch (e) {}
      try {
        EVERYAYAH.forEach(e => {
          combined.push({ uid: 'ea_' + e[0], source: 'everyayah', folder: e[0], name: e[1] + ' (' + e[2] + ')' });
        });
      } catch (e) {}
      try {
        (state.ayahReciters || []).forEach(r => {
          combined.push({
            uid: 'ar_' + r.identifier, source: r.type === 'surahbysurah' ? 'surahonly' : 'alcloud', identifier: r.identifier,
            name: r.language === 'ar' ? r.name : `${r.englishName} (${r.language})`
          });
        });
      } catch (e) {}
      state.ayahCombined = combined;
      try { renderAyahReciterSelect(); } catch (e) {}
    }

    function renderAyahReciterSelect() {
      const sel = $('ayah-reciter-select');
      const prevVal = sel.value;
      sel.innerHTML = '';
      if (state.ayahCombined.length === 0) {
        const opt = document.createElement('option');
        opt.value = ''; opt.innerText = 'جاري تحميل القراء...';
        sel.appendChild(opt);
        return;
      }
      const grp = document.createElement('optgroup');
      grp.label = 'تلاوة السورة كاملة فقط (لا يتوفر آية بآية)';
      state.ayahCombined.forEach(item => {
        const opt = document.createElement('option');
        opt.value = item.uid;
        opt.innerText = item.source === 'timing' ? `${item.name} (دقيق)` : item.name;
        (item.source === 'surahonly' ? grp : sel).appendChild(opt);
      });
      if (grp.children.length) sel.appendChild(grp);
      if (prevVal) sel.value = prevVal;
      // تحميل آيات السورة مسبقاً عند فتح وضع آية بآية ليكون زر التشغيل جاهزاً فوراً
      if (state.mode === 'ayah' && !state.ayahData && !state.ayahAutoLoaded && sel.value) {
        state.ayahAutoLoaded = true;
        loadAyahSurah();
      }
    }

    function populateAyahSurahSelect() {
      const sel = $('ayah-surah-select');
      sel.innerHTML = '';
      SUWAR.forEach((s, i) => {
        const opt = document.createElement('option');
        opt.value = i; opt.innerText = `${arDigits(s.id)}. ${s.name}`;
        sel.appendChild(opt);
      });
    }

    async function loadAyahSurah() {
      const uid = $('ayah-reciter-select').value;
      $('ayah-line-prev').innerText = ''; $('ayah-line-next').innerText = '';
      if (!uid) {
        $('ayah-line-current').innerText = state.ayahCombined.length === 0
          ? 'جاري تحميل قائمة القراء... لو استمر الانتظار، تأكد من اتصال الإنترنت وجرّب تبديل وضع آية بآية مرة أخرى'
          : 'اختر قارئاً أولاً من القائمة فوق';
        return;
      }
      const item = state.ayahCombined.find(x => x.uid === uid);
      if (!item) {
        $('ayah-line-current').innerText = 'تعذّر إيجاد بيانات هذا القارئ، جرّب اختيار قارئ آخر';
        return;
      }
      const surahNum = SUWAR[state.ayahSurahIdx].id;
      showToast('جاري تحميل آيات السورة...');
      try {
        const textBySurah = await ensureQuranText();
        const textArr = textBySurah[surahNum] || [];
        let ayahs;
        if (item.source === 'surahonly') {
          state.ayahData = null;
          $('ayah-line-current').innerText = 'هذا القارئ يوفّر تلاوة السورة كاملة فقط ولا يوجد له صوت آية بآية. اختر قارئاً آخر من القائمة، أو استمع إليه في وضع «سورة كاملة».';
          showToast('هذا القارئ بلا آية بآية — اختر قارئاً آخر');
          return;
        }
        if (item.source === 'everyayah') {
          const p3 = n => String(n).padStart(3, '0');
          ayahs = textArr.map((t, i) => ({ numberInSurah: i + 1, audio: `https://everyayah.com/data/${item.folder}/${p3(surahNum)}${p3(i + 1)}.mp3`, startMs: null, endMs: null, text: t }));
        } else if (item.source === 'timing') {
          const audioUrl = `${item.server}/${String(surahNum).padStart(3, '0')}.mp3`;
          const res = await fetch(`https://mp3quran.net/api/v3/ayat_timing?surah=${surahNum}&read=${item.readId}`);
          if (!res.ok) throw new Error('HTTP ' + res.status);
          const timing = await res.json();
          ayahs = timing.filter(t => t.ayah > 0).map(t => ({
            numberInSurah: t.ayah, audio: audioUrl,
            startMs: t.start_time, endMs: t.end_time,
            text: textArr[t.ayah - 1] || ''
          }));
        } else {
          const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/${item.identifier}`);
          if (!res.ok) throw new Error('HTTP ' + res.status);
          const json = await res.json();
          ayahs = json.data.ayahs.map((a, i) => ({
            numberInSurah: a.numberInSurah, audio: a.audio, startMs: null, endMs: null,
            text: textArr[i] || a.text || ''
          }));
        }
        if (!ayahs || ayahs.length === 0) throw new Error('empty');
        if (item.source !== 'timing' && !ayahs.every(x => x.audio)) throw new Error('هذا القارئ لا يوفّر تلاوة آية بآية');
        state.ayahData = { source: item.source, reciterName: item.name, ayahs };
        state.ayahIdx = 0;
        updateAyahUI();
      } catch (e) {
        $('ayah-line-current').innerText = 'تعذّر تحميل الآيات (' + (e.message || 'خطأ غير معروف') + ') — جرّب قارئاً آخر أو أعد المحاولة';
        showToast('تعذر تحميل الآيات، تحقق من الاتصال');
      }
    }

    function updateAyahUI() {
      if (!state.ayahData) return;
      const ayahs = state.ayahData.ayahs;
      const a = ayahs[state.ayahIdx];
      const total = ayahs.length;
      $('now-playing-title').innerText = state.ayahData.reciterName || '';
      $('now-playing-surah').innerText = `سورة ${SUWAR[state.ayahSurahIdx].name} - آية ${arDigits(a.numberInSurah)}`;
      $('ayah-progress-text').innerText = arDigits(a.numberInSurah) + ' / ' + arDigits(total);
      if ($('ayah-stage-title')) $('ayah-stage-title').innerText = 'سورة ' + SUWAR[state.ayahSurahIdx].name + ' — الآية ' + arDigits(a.numberInSurah);

      const prev = ayahs[state.ayahIdx - 1];
      const next = ayahs[state.ayahIdx + 1];
      $('ayah-line-prev').innerText = prev ? prev.text : '';
      $('ayah-line-current').innerText = a.text || '—';
      $('ayah-line-next').innerText = next ? next.text : '';
      if (window.updateBookmarkBtn) updateBookmarkBtn();
      updateMiniPlayer();
      updateMediaSessionMeta();
      if ($('tafsir-box').classList.contains('open')) loadTafsir();
    }

    function playCurrentAyah() {
      const a = state.ayahData && state.ayahData.ayahs[state.ayahIdx];
      if (!a) return;
      if (!a.audio) { showToast('لا يوجد صوت لهذه الآية، جرّب قارئاً آخر'); return; }
      state.hasPlayed = true;
      const seekAndPlay = () => {
        if (a.startMs != null) { try { audioEl.currentTime = a.startMs / 1000; } catch (e) {} }
        audioEl.play().catch(() => showToast('خطأ في تشغيل الآية'));
      };
      if (audioEl.dataset.remote !== a.audio) {
        const u = a.audio;
        audioEl.dataset.remote = u;
        resolvePlayableUrl(u).then(v => {
          if (audioEl.dataset.remote !== u) return;
          audioEl.src = v; audioEl.load();
          audioEl.addEventListener('loadedmetadata', seekAndPlay, { once: true });
        });
      } else {
        seekAndPlay();
      }
      updateAyahUI();
      updateMediaSessionAyah();
    }

    audioEl.addEventListener('timeupdate', () => {
      if (state.mode !== 'ayah' || !state.ayahData || state.ayahData.source !== 'timing') return;
      const a = state.ayahData.ayahs[state.ayahIdx];
      if (a && a.endMs != null && audioEl.currentTime * 1000 >= a.endMs - 60) nextAyah();
    });

    async function nextAyah() {
      if (!state.ayahData) return;
      if (state.ayahIdx < state.ayahData.ayahs.length - 1) {
        state.ayahIdx++;
        playCurrentAyah();
      } else if (state.settings.autoNextSurah) {
        state.ayahSurahIdx = (state.ayahSurahIdx + 1) % 114;
        $('ayah-surah-select').value = state.ayahSurahIdx;
        await loadAyahSurah();
        playCurrentAyah();
      }
    }
    function prevAyah() {
      if (!state.ayahData) return;
      if (state.ayahIdx > 0) { state.ayahIdx--; playCurrentAyah(); }
    }

    function updateMediaSessionAyah() { updateMediaSessionMeta(); }

    /* تبديل وضع الاستماع لا يوقف الصوت — يستمر حتى يختار المستخدم تشغيلاً جديداً */
    function switchMode(m) {
      state.mode = m;
      document.body.classList.toggle('mode-ayah', m === 'ayah');
      $('ayah-text-box').classList.toggle('hidden', m !== 'ayah');
      $('tab-surah').classList.toggle('active', m === 'surah');
      $('tab-ayah').classList.toggle('active', m === 'ayah');
      $('tab-surah').setAttribute('aria-selected', m === 'surah' ? 'true' : 'false');
      $('tab-ayah').setAttribute('aria-selected', m === 'ayah' ? 'true' : 'false');
      if (!$('drawer-overlay').classList.contains('hidden')) closeDrawer();
      if (m === 'ayah' && state.ayahCombined.length === 0) { loadAyahReciters(); loadTimingReads(); }
      if (m === 'ayah' && !state.ayahData) {
        $('now-playing-title').innerText = 'اختر قارئاً وسورة';
        $('now-playing-surah').innerText = 'وضع آية بآية';
        if (state.ayahCombined.length > 0 && $('ayah-reciter-select').value) loadAyahSurah();
      }
      else if (m === 'surah') updateUI();
      updateMiniPlayer();
      if (window.__placeAyahBox) { try { window.__placeAyahBox(); } catch (e) {} }
    }
    $('tab-surah').onclick = () => switchMode('surah');
    $('tab-ayah').onclick = () => switchMode('ayah');
    $('ayah-reciter-select').onchange = () => { state.ayahData = null; audioEl.pause(); loadAyahSurah(); };
    $('ayah-surah-select').onchange = (e) => { state.ayahSurahIdx = parseInt(e.target.value); state.ayahData = null; loadAyahSurah(); };
    $('ayah-go-btn').onclick = async () => {
      if (!state.ayahData) await loadAyahSurah();
      const n = parseInt($('ayah-number-input').value);
      if (state.ayahData && n >= 1 && n <= state.ayahData.ayahs.length) {
        state.ayahIdx = n - 1;
        playCurrentAyah();
      }
    };
    $('ayah-number-input').onkeydown = (e) => { if (e.key === 'Enter') $('ayah-go-btn').click(); };

    /* ══════════ الإعدادات ══════════ */
    function openSettings() {
      $('set-auto-location').checked = state.settings.autoLocation;
      $('set-manual-city').value = state.settings.manualCity || '';
      $('set-notify-prayer').checked = state.settings.notifyPrayer;
      $('set-auto-next').checked = state.settings.autoNextSurah;
      $('set-install-btn').classList.toggle('hidden', !deferredInstallPrompt);
      $('settings-overlay').classList.remove('hidden');
      $('settings-close').focus();
    }
    function closeSettings() { $('settings-overlay').classList.add('hidden'); $('settings-toggle').focus(); }
    $('settings-toggle').onclick = openSettings;
    $('settings-close').onclick = closeSettings;
    $('settings-overlay').onclick = (e) => { if (e.target.id === 'settings-overlay') closeSettings(); };
    $('set-auto-location').onchange = (e) => { state.settings.autoLocation = e.target.checked; saveSettings(); };
    $('set-manual-city').onchange = (e) => { state.settings.manualCity = e.target.value.trim(); saveSettings(); };
    $('set-apply-location').onclick = () => { initPrayerLocation(); showToast('جاري تحديث مواقيت الصلاة...'); };
    $('set-notify-prayer').onchange = async (e) => {
      if (e.target.checked) {
        if (!('Notification' in window)) { e.target.checked = false; showToast('المتصفح لا يدعم الإشعارات'); return; }
        const perm = await Notification.requestPermission();
        if (perm !== 'granted') { e.target.checked = false; showToast('لم يتم منح إذن الإشعارات'); return; }
      }
      state.settings.notifyPrayer = e.target.checked; saveSettings();
    };
    $('set-auto-next').onchange = (e) => { state.settings.autoNextSurah = e.target.checked; saveSettings(); };

    /* ══════════ زر التكرار ══════════ */
    $('btn-repeat').onclick = () => {
      state.repeatMode = state.repeatMode === 1 ? 0 : 1;
      $('btn-repeat').style.opacity = state.repeatMode === 1 ? '1' : '0.5';
      $('btn-repeat').style.color = state.repeatMode === 1 ? 'var(--gold)' : '';
      showToast(state.repeatMode === 1 ? 'تكرار السورة الحالية: مفعّل' : 'تكرار السورة الحالية: متوقف');
    };

    /* ══════════ القائمة الجانبية للقراء ══════════ */
    let drawerFilter = 'all';
    function avatarInitials(name) {
      const parts = (name || '').trim().split(/\s+/).filter(Boolean);
      if (parts.length === 0) return '؟';
      if (parts.length === 1) return parts[0].charAt(0);
      return parts[0].charAt(0) + parts[parts.length - 1].charAt(0);
    }
    function avatarColor(name) {
      let hash = 0;
      for (let i = 0; i < (name || '').length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
      const hue = Math.abs(hash) % 360;
      return `hsl(${hue}, 48%, 40%)`;
    }
    function openDrawer() {
      $('drawer-title').innerText = state.mode === 'ayah' ? 'قراء آية بآية' : 'القراء والإذاعات';
      $('drawer-chip-radio').style.display = state.mode === 'ayah' ? 'none' : '';
      drawerFilter = 'all';
      document.querySelectorAll('.drawer-chip').forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
      $('drawer-search').value = '';
      renderDrawerList();
      $('drawer-overlay').classList.remove('hidden');
      $('drawer-search').focus();
    }
    function closeDrawer() { $('drawer-overlay').classList.add('hidden'); }
    $('drawer-close').onclick = closeDrawer;
    $('drawer-overlay').onclick = (e) => { if (e.target.id === 'drawer-overlay') closeDrawer(); };
    $('drawer-search').oninput = renderDrawerList;
    document.querySelectorAll('.drawer-chip').forEach(btn => {
      btn.onclick = () => {
        if (btn.id === 'drawer-chip-radio' && state.mode === 'ayah') return;
        document.querySelectorAll('.drawer-chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        drawerFilter = btn.dataset.filter;
        renderDrawerList();
      };
    });
    $('browse-reciters-btn').onclick = openDrawer;
    $('reciter-avatar').onclick = openDrawer;
    $('reciter-avatar').onkeydown = (e) => { if (e.key === 'Enter') openDrawer(); };
    $('reciter-bar').querySelector('.reciter-info').onclick = openDrawer;
    $('reciter-bar').querySelector('.reciter-info').onkeydown = (e) => { if (e.key === 'Enter') openDrawer(); };

    function renderDrawerList() {
      const q = normalizeName($('drawer-search').value);
      const list = $('drawer-list');
      let source, countLabel;

      if (state.mode === 'ayah') {
        const precise = state.ayahCombined.filter(x => x.source === 'timing').length;
        source = state.ayahCombined.map(item => ({ uid: item.uid, name: item.name, isLive: false, _item: item }));
        countLabel = `${state.ayahCombined.length} قارئ (منهم ${precise} بتوقيت دقيق للآية)`;
      } else {
        const radios = state.reciters.filter(r => r.moshaf[0] && r.moshaf[0].isLiveRadio);
        const real = state.reciters.length - radios.length;
        source = state.reciters.map(r => ({ uid: r.uid, name: r.name, isLive: !!(r.moshaf[0] && r.moshaf[0].isLiveRadio), _r: r }));
        countLabel = `${real} قارئ (كل رواياته) · ${radios.length} إذاعة مباشرة`;
      }
      $('drawer-count').innerText = countLabel;

      let filtered = source.filter(item => normalizeName(item.name).includes(q));
      if (state.mode !== 'ayah') {
        if (drawerFilter === 'fav') filtered = filtered.filter(item => state.favorites.reciters.includes(item.uid));
        else if (drawerFilter === 'radio') filtered = filtered.filter(item => item.isLive);
        else filtered = filtered.filter(item => !item.isLive);
      }
      filtered = filtered.slice(0, 250);

      list.innerHTML = '';
      if (filtered.length === 0) {
        list.innerHTML = '<div class="drawer-empty">لا توجد نتائج مطابقة</div>';
        return;
      }

      filtered.forEach(item => {
        const div = document.createElement('div');
        div.className = 'drawer-item';
        div.setAttribute('tabindex', '0');
        const sub = state.mode === 'ayah' ? (item._item.source === 'timing' ? 'توقيت دقيق' : 'آية بآية') : (item.isLive ? 'بث مباشر' : `${item._r.moshaf.length} رواية`);
        const favBtn = (state.mode === 'ayah') ? '' :
          `<button class="drawer-item-fav" type="button" aria-label="مفضلة">${state.favorites.reciters.includes(item.uid) ? ICONS.heart : ICONS.heartOutline}</button>`;
        div.innerHTML = `
          <div class="drawer-avatar" style="background:${avatarColor(item.name)}">${item.isLive ? ICONS.radio : avatarInitials(item.name)}</div>
          <div class="drawer-item-info">
            <div class="drawer-item-name">${item.name}</div>
            <div class="drawer-item-sub">${sub}</div>
          </div>
          ${favBtn}`;
        const favEl = div.querySelector('.drawer-item-fav');
        if (favEl) {
          favEl.onclick = (e) => {
            e.stopPropagation();
            toggleFavReciterUid(item.uid);
            renderDrawerList();
          };
        }
        const pick = () => {
          if (state.mode === 'ayah') {
            $('ayah-reciter-select').value = item._item.uid;
            state.ayahData = null;
            closeDrawer();
            showToast('تم اختيار القارئ، اختر السورة الآن');
          } else {
            selectReciter(item._r);
          }
        };
        div.onclick = (e) => { if (!e.target.closest('.drawer-item-fav')) pick(); };
        div.onkeydown = (e) => { if (e.key === 'Enter') pick(); };
        list.appendChild(div);
      });
    }

    /* ══════════ لوحة المفاتيح: Escape يغلق النوافذ ══════════ */
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!$('settings-overlay').classList.contains('hidden')) { closeSettings(); return; }
      if (!$('drawer-overlay').classList.contains('hidden')) { closeDrawer(); return; }
      $('suggester-list').classList.remove('active');
      $('fav-dropdown-menu').classList.remove('show');
    });

    /* ══════════ تثبيت التطبيق (PWA) ══════════ */
    let deferredInstallPrompt = null;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      $('install-btn').classList.remove('hidden');
      $('set-install-btn').classList.remove('hidden');
    });
    function triggerInstall() {
      if (!deferredInstallPrompt) { showToast('التطبيق مثبت بالفعل، أو التثبيت غير مدعوم في هذا المتصفح'); return; }
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.finally(() => {
        deferredInstallPrompt = null;
        $('install-btn').classList.add('hidden');
        $('set-install-btn').classList.add('hidden');
      });
    }
    $('install-btn').onclick = triggerInstall;
    $('set-install-btn').onclick = triggerInstall;
    window.addEventListener('appinstalled', () => showToast('تم تثبيت التطبيق بنجاح ✅'));
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
    }

    window.addEventListener('error', (e) => {
      try { showToast('خطأ غير متوقع: ' + (e.message || 'غير معروف')); } catch (err) {}
    });
    window.addEventListener('unhandledrejection', (e) => {
      const msg = (e.reason && e.reason.message) ? e.reason.message : String(e.reason || 'غير معروف');
      try { showToast('خطأ غير متوقع: ' + msg); } catch (err) {}
    });

    /* ══════════ بدء التشغيل ══════════ */
    window.onload = () => {
      document.documentElement.setAttribute('data-theme', state.darkMode ? 'dark' : 'light');
      setDarkIcon(); setPlayIcon();
      $('fav-reciter-btn').innerHTML = ICONS.heartOutline;
      loadSettings();
      loadData();
      populateAyahSurahSelect();
      populateKhatmaSelects();
      initPrayerLocation();
      startClock();
      renderGreeting();
      renderContinueCard();
      renderHomeKhatma();
      loadAyahOfDay();
      loadAdhkarCounts();
      renderAdhkarSelect();
      renderAdhkarList();
      try {
        const t = sessionStorage.getItem('noor_tab');
        if (t && document.getElementById('page-' + t)) switchTab(t);
      } catch(e){}
    };
    $('search-input').oninput = renderReciters;
    $('search-input').onfocus = () => $('suggester-list').classList.add('active');
    $('surah-search-input').oninput = renderSuwar;
    $('recitation-select').onchange = (e) => { state.recitationIdx = parseInt(e.target.value); updateUI(); if(!audioEl.paused) safePlay(); };
    $('btn-next').onclick = () => {
      if (state.mode === 'ayah') { nextAyah(); return; }
      state.surahIdx = (state.surahIdx + 1) % 114; updateUI(); safePlay();
    };
    $('btn-prev').onclick = () => {
      if (state.mode === 'ayah') { prevAyah(); return; }
      state.surahIdx = (state.surahIdx - 1 + 114) % 114; updateUI(); safePlay();
    };
    document.addEventListener('click', (e) => {
      if(!$('search-area').contains(e.target)) $('suggester-list').classList.remove('active');
      if (!e.target.closest('.fav-dropdown')) {
        $('fav-dropdown-menu').classList.remove('show');
        $('fav-main-btn').setAttribute('aria-expanded', 'false');
      }
    });
  