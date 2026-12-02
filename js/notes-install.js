  /* ══════════ v17: ملاحظات على العلامات + بانر تثبيت مخصص ══════════ */
  (function(){
    const $=id=>document.getElementById(id);
    const LS=window.localStorage;
    const q=(k,d)=>{try{const v=JSON.parse(LS.getItem(k));return v==null?d:v;}catch(e){return d;}};
    const toast=m=>{try{showToast(m);}catch(e){}};
    const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
    const BMK='noor_ayah_bookmarks';

    /* ---------- ملاحظات مرتبطة بالعلامة ---------- */
    function bmLoad(){ try{ return JSON.parse(LS.getItem(BMK)||'[]'); }catch(e){ return []; } }
    function bmSave(b){ try{ LS.setItem(BMK,JSON.stringify(b)); }catch(e){} }

    function ensureNoteUI(){
      if($('note-overlay')) return;
      const o=document.createElement('div');
      o.id='note-overlay'; o.className='hidden';
      o.innerHTML='<div id="note-panel" role="dialog" aria-label="ملاحظة على الآية">'+
        '<div id="note-title">ملاحظة</div>'+
        '<textarea id="note-text" placeholder="اكتب ملاحظتك أو تدبّرك لهذه الآية…"></textarea>'+
        '<div class="note-actions"><button id="note-save" class="btn-gold">حفظ الملاحظة</button><button id="note-cancel" class="btn-ghost">إلغاء</button></div>'+
        '</div>';
      document.body.appendChild(o);
      o.onclick=e=>{ if(e.target.id==='note-overlay') closeNote(); };
      $('note-cancel').onclick=()=>closeNote();
    }
    let noteRef=null;
    function openNote(s,a){
      ensureNoteUI();
      noteRef={s:s,a:a};
      const bm=bmLoad().find(x=>x.s===s&&x.a===a);
      let nm=null; try{ if(typeof SUWAR!=='undefined'&&SUWAR[s-1]) nm=SUWAR[s-1].name; }catch(e){}
      $('note-title').textContent='ملاحظة على سورة '+(nm||AR(s))+' — آية '+AR(a);
      $('note-text').value=(bm&&bm.n)||'';
      $('note-overlay').classList.remove('hidden');
      setTimeout(()=>$('note-text').focus(),80);
    }
    function closeNote(){ const o=$('note-overlay'); if(o) o.classList.add('hidden'); noteRef=null; }
    window.__openNote=openNote;
    function saveNote(){
      if(!noteRef) return;
      const t=$('note-text').value.trim();
      let bm=bmLoad();
      const ix=bm.findIndex(x=>x.s===noteRef.s&&x.a===noteRef.a);
      if(ix>=0){ bm[ix].n=t; if(!t) delete bm[ix].n; }
      else if(t){ bm.push({s:noteRef.s,a:noteRef.a,ts:Date.now(),n:t}); }
      bmSave(bm); closeNote();
      try{ window.renderBookmarks&&window.renderBookmarks(); }catch(e){}
      toast(t?'حُفظت الملاحظة':'حُذفت الملاحظة');
    }

    function enhanceBookmarks(){
      const list=$('bm-list'); if(!list) return;
      let bm=[]; try{ bm=bmLoad().sort((x,y)=>(y.ts||0)-(x.ts||0)); }catch(e){}
      const rows=[...list.querySelectorAll('.bm-row')];
      rows.forEach((row,i)=>{
        const b=bm[i]; if(!b) return;
        if(b.n){
          const n=document.createElement('div');
          n.className='bm-note'; n.textContent=b.n;
          row.appendChild(n);
        }
        const nb=document.createElement('button');
        nb.className='bm-note-btn'; nb.type='button';
        nb.textContent=b.n?'تعديل الملاحظة':'إضافة ملاحظة';
        nb.onclick=()=>openNote(b.s,b.a);
        row.appendChild(nb);
      });
    }
    try{
      if(typeof window.renderBookmarks==='function'){
        const orig=window.renderBookmarks;
        window.renderBookmarks=function(){ const r=orig.apply(this,arguments); enhanceBookmarks(); return r; };
        enhanceBookmarks();
      }
    }catch(e){}
    // احفظ من أي فتح للنافذة
    document.addEventListener('click',e=>{ if(e.target&&e.target.id==='note-save') saveNote(); },true);

    /* ---------- بانر التثبيت المخصص ---------- */
    let installEvent=null;
    function hideBanner(){ const b=$('install-banner'); if(b) b.remove(); }
    function showBanner(){
      if(q('noor_install_dismissed',false)) return;
      if($('install-banner')) return;
      const host=$('page-home'); if(!host) return;
      const b=document.createElement('div');
      b.id='install-banner'; b.className='install-banner';
      b.innerHTML='<div class="ib-ico"><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v11"/><path d="M8 10l4 4 4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg></div>'+
        '<div class="ib-txt"><div class="ib-t">ثبّت «نور الإيمان» على جهازك</div><div class="ib-s">يفتح بلا متصفح ويعمل دون اتصال</div></div>'+
        '<button class="ib-go" id="ib-go">تثبيت</button><button class="ib-x" id="ib-x" aria-label="إخفاء">✕</button>';
      host.insertBefore(b,host.firstChild);
      $('ib-x').onclick=()=>{ LS.setItem('noor_install_dismissed','true'); hideBanner(); };
      $('ib-go').onclick=async()=>{
        if(!installEvent){ toast('افتح قائمة المتصفح واختر «إضافة إلى الشاشة الرئيسية»'); return; }
        try{ installEvent.prompt(); const r=await installEvent.userChoice; if(r&&r.outcome==='accepted'){ hideBanner(); toast('تم التثبيت — افتحه من شاشتك الرئيسية'); } }catch(e){}
      };
    }
    window.addEventListener('beforeinstallprompt',e=>{
      e.preventDefault(); installEvent=e; showBanner();
    });
    window.addEventListener('appinstalled',()=>{ hideBanner(); LS.setItem('noor_install_dismissed','true'); });
    if(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches) hideBanner();
    // اختبر الأهلية إن كان المتصفح قد أطلق الحدث قبل تحميلنا
    setTimeout(()=>{ if(!installEvent && !q('noor_install_dismissed',false)) { /* لا شيء: البانر يظهر عند إشارة المتصفح فقط */ } },1200);
  })();
