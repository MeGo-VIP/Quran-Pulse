  /* ══════════ v19: لوحة «علاماتي» ══════════ */
  (function(){
    const $=id=>document.getElementById(id);
    const LS=window.localStorage;
    const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
    const BMK='noor_ayah_bookmarks';
    const toast=m=>{try{showToast(m);}catch(e){}};
    const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    const load=()=>{ try{ const v=JSON.parse(LS.getItem(BMK)||'[]'); return Array.isArray(v)?v:[]; }catch(e){ return []; } };
    const save=b=>{ try{ LS.setItem(BMK,JSON.stringify(b)); }catch(e){} };
    const sName=s=>{ try{ if(typeof SUWAR!=='undefined'&&SUWAR[s-1]) return SUWAR[s-1].name; }catch(e){} try{ if(window.SUWAR&&window.SUWAR[s-1]) return window.SUWAR[s-1].name; }catch(e){} return String(s); };
    function pg(s,a){
      try{ if(window.mkPageOf){ const p=window.mkPageOf(s,a); if(p) return p; } }catch(e){}
      try{ if(typeof pageOf==='function'){ const p=pageOf(s,a); if(p) return p; } }catch(e){}
      return 0;
    }
    function dstr(ts){ if(!ts) return ''; try{ return new Date(ts).toLocaleDateString('ar-EG',{day:'numeric',month:'long',year:'numeric'}); }catch(e){ return ''; } }
    let mode='new';

    /* ---------- بناء اللوحة ---------- */
    function ensure(){
      if($('bmk')) return;
      const d=document.createElement('div');
      d.id='bmk'; d.setAttribute('role','dialog'); d.setAttribute('aria-label','علاماتي'); d.setAttribute('aria-hidden','true');
      d.innerHTML=
        '<div class="mk-bar">'+
          '<button id="bmk-close" aria-label="إغلاق">✕</button>'+
          '<div class="mt">علاماتي</div>'+
          '<button id="bmk-json" aria-label="تصدير JSON">JSON</button>'+
          '<button id="bmk-txt" aria-label="تصدير نصي">نص</button>'+
        '</div>'+
        '<div class="bmk-wrap">'+
          '<div class="bmk-seg"><button type="button" data-m="new" class="on">الأحدث أولًا</button><button type="button" data-m="surah">حسب السورة</button></div>'+
          '<div class="bmk-count" id="bmk-count"></div>'+
          '<div id="bmk-list"></div>'+
        '</div>';
      document.body.appendChild(d);
      $('bmk-close').onclick=close;
      $('bmk-json').onclick=exportJSON;
      $('bmk-txt').onclick=exportTXT;
      d.querySelectorAll('.bmk-seg button').forEach(function(b){
        b.onclick=function(){ mode=b.getAttribute('data-m');
          d.querySelectorAll('.bmk-seg button').forEach(function(x){ x.classList.toggle('on',x===b); });
          render(); };
      });
    }

    /* ---------- العرض ---------- */
    function render(){
      ensure();
      const list=$('bmk-list'); if(!list) return;
      const all=load();
      const cnt=$('bmk-count');
      list.innerHTML='';
      if(!all.length){
        if(cnt) cnt.textContent='';
        list.innerHTML='<div class="bmk-empty">لا توجد علامات بعد.<br>من المصحف: اضغط أي آية ثم زر «علامة» في اللوحة، ومن القارئ: زر «علامة» في وضع آية بآية.</div>';
        return;
      }
      const withNote=all.filter(function(b){ return b.n&&String(b.n).trim(); }).length;
      if(cnt) cnt.textContent=AR(all.length)+' علامة'+(withNote?' · '+AR(withNote)+' بملاحظة':'');
      const items=all.slice().sort(mode==='new'
        ? function(x,y){ return (y.ts||0)-(x.ts||0); }
        : function(x,y){ return (x.s-y.s)||(x.a-y.a); });
      let lastS=0;
      items.forEach(function(b){
        if(mode==='surah'&&b.s!==lastS){
          lastS=b.s;
          const n=items.filter(function(x){ return x.s===b.s; }).length;
          const h=document.createElement('div');
          h.className='bmk-group';
          h.innerHTML='<span>سورة '+esc(sName(b.s))+'</span><span>'+AR(n)+' علامة</span>';
          list.appendChild(h);
        }
        list.appendChild(card(b));
      });
    }

    function card(b){
      const p=pg(b.s,b.a);
      const hasNote=!!(b.n&&String(b.n).trim());
      const el=document.createElement('div');
      el.className='bmk-card'+(hasNote?' has-note':'');
      el.setAttribute('role','button');
      el.setAttribute('tabindex','0');
      el.innerHTML='<div class="bmk-top"><div class="bmk-ref">سورة '+esc(sName(b.s))+' · آية '+AR(b.a)+
          (p?'<span class="bmk-page">صفحة '+AR(p)+'</span>':'')+'</div>'+
          '<div class="bmk-date">'+esc(dstr(b.ts))+'</div></div>'+
        (hasNote?'<div class="bmk-note">'+esc(b.n)+'</div>':'')+
        '<div class="bmk-acts">'+
          '<button class="bmk-go" type="button">افتح</button>'+
          '<button class="bmk-nb" type="button">'+(hasNote?'تعديل الملاحظة':'أضف ملاحظة')+'</button>'+
          '<button class="bmk-del" type="button">حذف</button>'+
        '</div>';
      el.onclick=function(e){ if(e.target.closest('button')) return; openAt(b.s,b.a); };
      el.onkeydown=function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); openAt(b.s,b.a); } };
      el.querySelector('.bmk-go').onclick=function(){ openAt(b.s,b.a); };
      el.querySelector('.bmk-nb').onclick=function(){ if(window.__openNote) window.__openNote(b.s,b.a); else toast('غير متاح'); };
      el.querySelector('.bmk-del').onclick=function(){
        if(!confirm('حذف علامة سورة '+sName(b.s)+' — آية '+AR(b.a)+'؟')) return;
        save(load().filter(function(x){ return !(x.s===b.s&&x.a===b.a); }));
        render(); syncSheet();
        try{ if(window.renderBookmarks) window.renderBookmarks(); }catch(e){}
        toast('حُذفت العلامة');
      };
      return el;
    }

    /* ---------- فتح/إغلاق ---------- */
    function open(){ ensure(); render(); syncSheet(); const d=$('bmk'); if(!d) return; d.classList.add('open'); d.setAttribute('aria-hidden','false'); }
    function close(){ const d=$('bmk'); if(!d) return; d.classList.remove('open'); d.setAttribute('aria-hidden','true'); }
    function openAt(s,a){
      close();
      setTimeout(function(){
        try{
          if(window.__openMushafAt) window.__openMushafAt(s,a);
          else if(window.openMushaf) window.openMushaf(pg(s,a)||undefined);
        }catch(e){}
      },140);
    }

    /* ---------- علامة من لوحة الآية ---------- */
    function toggleBM(s,a){
      const bm=load();
      const i=bm.findIndex(function(x){ return x.s===s&&x.a===a; });
      if(i>=0){ bm.splice(i,1); save(bm); toast('أُزيلت العلامة'); }
      else { bm.push({s:s,a:a,ts:Date.now()}); save(bm); toast('حُفظت العلامة — تجدها في «علاماتي»'); }
      syncSheet();
      if($('bmk')&&$('bmk').classList.contains('open')) render();
      try{ if(window.renderBookmarks) window.renderBookmarks(); }catch(e){}
    }

    function syncSheet(){
      const r=window.__mkSel?window.__mkSel():null;
      const nb=$('mk-sh-bm'), nt=$('mk-sh-note');
      let marked=false, noted=false;
      if(r){ const b=load().find(function(x){ return x.s===r.s&&x.a===r.a; }); marked=!!b; noted=!!(b&&b.n&&String(b.n).trim()); }
      if(nb){ nb.textContent=marked?'مُعلّمة ✓':'علامة'; nb.classList.toggle('on',marked); }
      if(nt){ nt.textContent=noted?'تعديل الملاحظة':'ملاحظة'; nt.classList.toggle('has-note',noted); }
    }

    /* ---------- تصدير ---------- */
    function stamp(){ const d=new Date(); const p=n=>String(n).padStart(2,'0'); return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate()); }
    function dl(name,text,type,bom){
      try{
        const blob=new Blob([(bom?'\ufeff':'')+text],{type:type});
        const a=document.createElement('a');
        a.href=URL.createObjectURL(blob); a.download=name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function(){ URL.revokeObjectURL(a.href); },5000);
        return true;
      }catch(e){ return false; }
    }
    function sorted(){ return load().slice().sort(function(x,y){ return (x.s-y.s)||(x.a-y.a); }); }
    function exportJSON(){
      const bm=sorted();
      if(!bm.length){ toast('لا توجد علامات للتصدير'); return; }
      const data={app:'noor-al-iman',kind:'bookmarks',v:19,at:new Date().toISOString(),count:bm.length,
        bookmarks:bm.map(function(b){
          return {surah:b.s,surahName:sName(b.s),ayah:b.a,page:pg(b.s,b.a),note:(b.n||''),addedAt:b.ts?new Date(b.ts).toISOString():null};
        })};
      const ok=dl('noor-bookmarks-'+stamp()+'.json',JSON.stringify(data,null,2),'application/json',false);
      toast(ok?'تم تصدير '+AR(bm.length)+' علامة (JSON)':'تعذّر التصدير');
    }
    function exportTXT(){
      const bm=sorted();
      if(!bm.length){ toast('لا توجد علامات للتصدير'); return; }
      const L=['نور الإيمان — علاماتي','عدد العلامات: '+AR(bm.length),'تاريخ التصدير: '+dstr(Date.now()),''];
      bm.forEach(function(b){
        const p=pg(b.s,b.a);
        L.push('سورة '+sName(b.s)+' — آية '+AR(b.a)+(p?' (صفحة '+AR(p)+')':'')+(b.ts?' — '+dstr(b.ts):''));
        if(b.n&&String(b.n).trim()) L.push('  ملاحظة: '+String(b.n).replace(/\n/g,' '));
        L.push('');
      });
      const ok=dl('noor-bookmarks-'+stamp()+'.txt',L.join('\n'),'text/plain;charset=utf-8',true);
      toast(ok?'تم تصدير '+AR(bm.length)+' علامة (نصي)':'تعذّر التصدير');
    }

    /* ---------- أزرار الوصول ---------- */
    const bar=document.querySelector('#mushaf .mk-bar');
    if(bar&&!$('mk-bmk')){
      const b=document.createElement('button');
      b.id='mk-bmk'; b.type='button'; b.setAttribute('aria-label','علاماتي');
      b.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5h11V21l-5.5-4-5.5 4z"/></svg>';
      bar.insertBefore(b,$('mk-taj')||null);
      b.onclick=open;
    }
    const bml=$('bm-list');
    if(bml){
      const cd=bml.closest('.card'); const tt=cd&&cd.querySelector('.card-title');
      if(tt&&!$('khatma-bmk')){
        const b=document.createElement('button');
        b.id='khatma-bmk'; b.type='button'; b.className='bmk-open-btn'; b.textContent='لوحة علاماتي';
        b.onclick=open; tt.appendChild(b);
      }
    }
    const sb=document.querySelector('#mk-sheet .tf-btns');
    if(sb){
      if(!$('mk-sh-bm')){
        const b=document.createElement('button'); b.className='btn-ghost'; b.id='mk-sh-bm'; b.type='button'; b.textContent='علامة';
        b.onclick=function(){ const r=window.__mkSel?window.__mkSel():null; if(!r){ toast('اختر آية أولًا'); return; } toggleBM(r.s,r.a); };
        sb.insertBefore(b,$('mk-sh-copy')||null);
      }
      if(!$('mk-sh-note')){
        const b=document.createElement('button'); b.className='btn-ghost'; b.id='mk-sh-note'; b.type='button'; b.textContent='ملاحظة';
        b.onclick=function(){ const r=window.__mkSel?window.__mkSel():null; if(!r){ toast('اختر آية أولًا'); return; } if(window.__openNote) window.__openNote(r.s,r.a); else toast('غير متاح'); };
        sb.insertBefore(b,$('mk-sh-copy')||null);
      }
    }
    const ttEl=$('mk-tt');
    if(ttEl&&window.MutationObserver){
      new MutationObserver(function(){ syncSheet(); }).observe(ttEl,{childList:true,characterData:true,subtree:true});
    }
    document.addEventListener('keydown',function(e){ const d=$('bmk'); if(e.key==='Escape'&&d&&d.classList.contains('open')) close(); });

    /* ---------- تحديث عند أي تغيير في العلامات ---------- */
    window.__bmkOpen=open;
    window.__bmkRefresh=function(){ if($('bmk')&&$('bmk').classList.contains('open')) render(); syncSheet(); };
    try{
      if(typeof window.renderBookmarks==='function'){
        const o=window.renderBookmarks;
        window.renderBookmarks=function(){ const r=o.apply(this,arguments); try{ window.__bmkRefresh(); }catch(e){} return r; };
      }
    }catch(e){}
    syncSheet();
  })();
