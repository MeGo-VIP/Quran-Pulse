  /* ══════════ v17: فتح المصحف عند آية + لمس الصفحة + لوحة الآية + إصلاحات ══════════ */
  (function(){
    const $=id=>document.getElementById(id);
    const toast=m=>{try{showToast(m);}catch(e){}};
    const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);

    /* 1) فتح المصحف عند آية محددة وتحديدها */
    let pendingSel=null;
    window.__openMushafAt=function(s,a){
      const p=window.mkPageOf?window.mkPageOf(s,a):0;
      try{ window.openMushaf(p||undefined); }catch(e){ try{ window.openMushaf(); }catch(e2){} }
      pendingSel={s:s,a:a};
      let tries=0;
      const tick=setInterval(()=>{
        tries++;
        const el=document.querySelector('.mk-ay[data-s="'+s+'"][data-a="'+a+'"]');
        if(el){ el.click(); el.scrollIntoView({block:'center',behavior:'smooth'}); clearInterval(tick); pendingSel=null; }
        else if(tries>16) clearInterval(tick);
      },220);
    };

    /* 2) اللمس في أي مكان من الصفحة يحدد أقرب آية */
    function nearestAyah(x,y){
      const ays=[...document.querySelectorAll('#mk-book .mk-ay')];
      if(!ays.length) return null;
      let best=null,bd=1e9;
      ays.forEach(el=>{
        const r=el.getBoundingClientRect();
        if(!r.width||!r.height) return;
        const cy=r.top+r.height/2;
        const dx=Math.max(r.left-x,0,x-r.right);
        const dy=Math.max(r.top-y,0,y-r.bottom);
        const d=dx*dx+dy*dy+Math.abs(cy-y)*0.2;
        if(d<bd){bd=d;best=el;}
      });
      return best;
    }
    const book=$('mk-book');
    if(book){
      book.addEventListener('click',e=>{
        if(e.target.closest('.mk-ay')) return;
        const el=nearestAyah(e.clientX,e.clientY);
        if(el) el.click();
      },true);
    }

    /* 3) لوحة الآية: حجم الخط + مشاركة (بجانب التفسير والعلامة والاستماع) */
    function enhanceSheet(){
      const btns=document.querySelector('#mk-sheet .tf-btns');
      if(!btns||btns.dataset.v17) return;
      btns.dataset.v17='1';
      const zin=document.createElement('button');
      zin.className='btn-ghost mk-zbtn'; zin.type='button'; zin.textContent='أ+';
      zin.setAttribute('aria-label','تكبير خط المصحف');
      zin.onclick=()=>{ const b=$('mk-zin'); if(b) b.click(); };
      const zout=document.createElement('button');
      zout.className='btn-ghost mk-zbtn'; zout.type='button'; zout.textContent='أ−';
      zout.setAttribute('aria-label','تصغير خط المصحف');
      zout.onclick=()=>{ const b=$('mk-zout'); if(b) b.click(); };
      const sh=document.createElement('button');
      sh.className='btn-ghost'; sh.type='button'; sh.textContent='مشاركة';
      sh.onclick=async()=>{
        const tt=($('mk-tt')&&$('mk-tt').innerText)||'';
        const ay=($('mk-ta')&&$('mk-ta').innerText)||'';
        const txt=tt+'\n'+ay+'\n— نور الإيمان';
        try{
          if(navigator.share){ await navigator.share({text:txt}); }
          else { await navigator.clipboard.writeText(txt); toast('نُسخت الآية'); }
        }catch(e){}
      };
      btns.insertBefore(zout,btns.firstChild);
      btns.insertBefore(zin,btns.firstChild);
      btns.appendChild(sh);
    }
    const sheet=$('mk-sheet');
    if(sheet){ new MutationObserver(()=>{ if(sheet.classList.contains('open')) enhanceSheet(); }).observe(sheet,{attributes:true,attributeFilter:['class']}); enhanceSheet(); }

    /* 4) زر البحث في الهيدر */
    const st=$('search-toggle');
    if(st){
      st.onclick=()=>{
        try{ switchTab('home'); }catch(e){}
        setTimeout(()=>{
          const inp=$('quran-search-input');
          const area=$('search-area')||inp;
          if(area&&area.scrollIntoView) area.scrollIntoView({block:'center',behavior:'smooth'});
          if(inp){ inp.focus(); inp.select&&inp.select(); }
        },220);
      };
    }

    /* 5) إصلاح إدراج بانر التثبيت (كان يرمي NotFoundError) */
    function safeInsertBefore(host,node,ref){
      if(!host) return false;
      if(ref&&ref.parentNode===host){ host.insertBefore(node,ref); return true; }
      host.insertBefore(node,host.firstChild); return true;
    }
    window.__safeInsertBefore=safeInsertBefore;
  })();
