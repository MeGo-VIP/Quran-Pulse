  /* ══════════ v18: «المحمّل على جهازك» — ما هو مخزّن فعليًا مع تجربة وحذف ══════════ */
  (function(){
    const $=id=>document.getElementById(id);
    const LS=window.localStorage;
    const q=(k,d)=>{try{const v=JSON.parse(LS.getItem(k));return v==null?d:v;}catch(e){return d;}};
    const toast=m=>{try{showToast(m);}catch(e){}};
    const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
    const fmt=b=>{ const t=b>=1048576?(b/1048576).toFixed(1)+' م.ب':(b>=1024?Math.round(b/1024)+' ك.ب':Math.max(0,Math.round(b))+' بايت'); return AR(t); };
    const TF_CACHE='noor-tafsir-v1', TAJ_CACHE='noor-tajweed-v1', AUD_CACHE='noor-audio-v1';
    let playing=null;

    async function cacheInfo(name){
      const out={count:0,bytes:0,urls:[]};
      try{
        const c=await caches.open(name); const ks=await c.keys();
        for(const k of ks){
          let sz=0;
          try{ const r=await c.match(k); if(r){ const b=await r.clone().blob(); sz=b.size; } }catch(e){}
          out.count++; out.bytes+=sz; out.urls.push({url:k.url,size:sz});
        }
      }catch(e){}
      return out;
    }
    function tfEditionOf(url){
      let m=url.match(/tafsirs\/([^\/]+)\/by_ayah\/(\d+):(\d+)/);
      if(m) return {ed:m[1],s:+m[2],a:+m[3]};
      m=url.match(/v1\/ayah\/(\d+):(\d+)\/([a-z.]+)/);
      if(m) return {ed:m[3],s:+m[1],a:+m[2]};
      return null;
    }
    function edName(ed){
      try{ const L=window.__tfList||{}; if(L[ed]&&L[ed].n) return L[ed].n; }catch(e){}
      return ed;
    }
    function sName(s){ try{ if(typeof SUWAR!=='undefined'&&SUWAR[s-1]) return SUWAR[s-1].name; }catch(e){} return String(s); }
    function dstr(ts){
      if(!ts) return '';
      try{ return new Date(ts).toLocaleDateString('ar-EG',{day:'numeric',month:'long'}); }catch(e){ return ''; }
    }

    function row(opts){
      const d=document.createElement('div');
      d.className='stored-row';
      const main=document.createElement('div');
      main.className='stored-main';
      main.innerHTML='<div class="stored-t">'+opts.title+(opts.on?'<span class="stored-badge">محفوظ</span>':'<span class="stored-badge off">غير محفوظ</span>')+'</div>'+
        '<div class="stored-s">'+opts.sub+'</div>';
      d.appendChild(main);
      if(opts.act&&opts.on){
        const a=document.createElement('button');
        a.className='stored-act'; a.type='button'; a.textContent=opts.actLabel||'جرّب';
        a.onclick=()=>{ try{ opts.act(); }catch(e){ toast('تعذّر الفتح'); } };
        d.appendChild(a);
      }
      if(opts.del&&opts.on){
        const x=document.createElement('button');
        x.className='stored-del'; x.type='button'; x.textContent='حذف';
        x.onclick=async()=>{ if(!confirm(opts.confirm||'حذف هذا المحتوى من الجهاز؟')) return; try{ await opts.del(); }catch(e){} toast('تم الحذف'); render(); };
        d.appendChild(x);
      }
      return d;
    }

    async function render(){
      const list=$('set-stored-list'); if(!list) return;
      const note=$('set-stored-note'), allBtn=$('set-stored-all');
      if(note) note.textContent='جارٍ حساب المساحة الحقيقية من التخزين…';
      list.innerHTML='';

      // 1) Quran text (localStorage)
      let txt=null, txtBytes=0;
      try{ const raw=LS.getItem('noor_quran_text_v1'); if(raw){ txt=JSON.parse(raw); txtBytes=raw.length; } }catch(e){}
      const hasText=!!(txt&&Object.keys(txt).length>=114);

      // 2) tajweed cache
      const taj=await cacheInfo(TAJ_CACHE);
      // 3) tafsir cache
      const tf=await cacheInfo(TF_CACHE);
      const byEd={};
      tf.urls.forEach(u=>{ const p=tfEditionOf(u.url); if(!p) return; const k=p.ed;
        if(!byEd[k]) byEd[k]={n:0,bytes:0,first:p,minS:p.s,maxS:p.s,minA:p.a,sur:{}};
        byEd[k].n++; byEd[k].bytes+=u.size;
        if(p.s<byEd[k].minS){byEd[k].minS=p.s; byEd[k].minA=p.a;} else if(p.s===byEd[k].minS&&p.a<byEd[k].minA){byEd[k].minA=p.a;}
        if(p.s>byEd[k].maxS)byEd[k].maxS=p.s;
        byEd[k].sur[p.s]=1; });
      const tfDates=(()=>{ try{ return JSON.parse(LS.getItem('noor_tafsir_dates')||'{}'); }catch(e){ return {}; } })();
      const tfPack=(()=>{ try{ return JSON.parse(LS.getItem('noor_tafsir_pack')||'null'); }catch(e){ return null; } })();
      // 4) audio
      const aud=await cacheInfo(AUD_CACHE);
      const dlMeta=(()=>{ try{ return JSON.parse(LS.getItem('noor_dl_meta')||'[]'); }catch(e){ return []; } })();
      // 5) app shell + fonts
      let shell=0, fonts=0;
      try{
        const names=await caches.keys();
        for(const n of names){
          if(n===TAJ_CACHE||n===TF_CACHE||n===AUD_CACHE) continue;
          const inf=await cacheInfo(n);
          if(n.indexOf('font')>=0) fonts+=inf.bytes; else shell+=inf.bytes;
        }
      }catch(e){}
      // 6) local data
      let lsBytes=0, lsKeys=0;
      for(let i=0;i<LS.length;i++){ const k=LS.key(i); if(k&&k.indexOf('noor_')===0){ lsKeys++; lsBytes+=(LS.getItem(k)||'').length; } }

      const total=txtBytes+taj.bytes+tf.bytes+aud.bytes+shell+fonts;

      list.appendChild(row({
        title:'نص القرآن', on:hasText,
        sub: hasText?(fmt(txtBytes)+' · ١١٤ سورة'):'غير محفوظ — حمّله من قسم «العمل دون اتصال»',
        actLabel:'اقرأ',
        act:()=>{ try{ window.openReader(1,1); }catch(e){} },
        del:async()=>{ try{ LS.removeItem('noor_quran_text_v1'); }catch(e){} try{ if(typeof state!=='undefined') state.quranText=null; }catch(e){} }
      }));

      list.appendChild(row({
        title:'نص التجويد', on:taj.count>0,
        sub: taj.count>0?(AR(taj.count)+' سورة · '+fmt(taj.bytes)):'غير محفوظ',
        actLabel:'المصحف',
        act:()=>{ try{ window.openMushaf(1); }catch(e){} },
        del:async()=>{ try{ await caches.delete(TAJ_CACHE); }catch(e){} }
      }));

      Object.keys(byEd).forEach(ed=>{
        const g=byEd[ed];
        const nS=Object.keys(g.sur).length;
        const rng=nS===1?(sName(g.minS)+' كاملة'):('من '+sName(g.minS)+' إلى '+sName(g.maxS));
        const dt=dstr(tfDates[ed]||((tfPack&&tfPack.ed===ed)?tfPack.at:0));
        list.appendChild(row({
          title:'تفسير — '+edName(ed), on:true,
          sub:rng+' · '+AR(g.n)+' آية · '+fmt(g.bytes)+(dt?' · حُمّل '+dt:''),
          actLabel:'جرّب',
          act:()=>{ try{ if(window.__setTafsirEd) window.__setTafsirEd(ed); }catch(e){}
            if(window.__openMushafAt) window.__openMushafAt(g.minS,g.minA); else { try{ window.openReader(g.minS,g.minA); }catch(e){} } },
          confirm:'حذف تفسير «'+edName(ed)+'» من الجهاز؟',
          del:async()=>{
            const c=await caches.open(TF_CACHE);
            for(const u of tf.urls){ const p=tfEditionOf(u.url); if(p&&p.ed===ed) await c.delete(u.url); }
          }
        }));
      });

      if(dlMeta.length){
        const byR={};
        dlMeta.forEach(d=>{ const k=d.reciterUid||d.reciterName||'r'; if(!byR[k]) byR[k]={name:d.reciterName||k,list:[]}; byR[k].list.push(d); });
        Object.keys(byR).forEach(k=>{
          const g=byR[k];
          const bytes=g.list.reduce((a,d)=>a+(d.size||0),0);
          const first=g.list[0];
          const lastTs=g.list.reduce((a,d)=>Math.max(a,d.ts||0),0);
          const adt=dstr(lastTs);
          list.appendChild(row({
            title:'صوت — '+g.name, on:true,
            sub:AR(g.list.length)+' سورة · '+fmt(bytes)+' · مثال: '+first.surahName+(adt?' · حُمّل '+adt:''),
            actLabel:'شغّل',
            act:async()=>{
              try{
                if(playing){ playing.pause(); playing=null; }
                const c=await caches.open(AUD_CACHE); const r=await c.match(first.url);
                if(!r){ toast('الملف غير موجود في التخزين'); return; }
                const blob=await r.blob(); const au=new Audio(URL.createObjectURL(blob));
                playing=au;
                try{ if('mediaSession' in navigator){ navigator.mediaSession.metadata=new MediaMetadata({
                  title:'سورة '+first.surahName, artist:'MeGo Mohmed | محمد ميجو', album:'نور الإيمان',
                  artwork:[{src:'artwork/noor-artwork-96.png',sizes:'96x96',type:'image/png'},{src:'artwork/noor-artwork-192.png',sizes:'192x192',type:'image/png'},{src:'artwork/noor-artwork-512.png',sizes:'512x512',type:'image/png'}] }); } }catch(e){}
                await au.play(); toast('يعمل من النسخة المحفوظة — '+first.surahName);
              }catch(e){ toast('تعذّر التشغيل'); }
            },
            confirm:'حذف صوت «'+g.name+'» من الجهاز؟',
            del:async()=>{ const c=await caches.open(AUD_CACHE); for(const d of g.list) await c.delete(d.url); }
          }));
        });
      }

      list.appendChild(row({ title:'ملفات التطبيق', on:shell>0, sub: shell>0?fmt(shell):'—' }));
      list.appendChild(row({ title:'الخطوط', on:fonts>0, sub: fonts>0?fmt(fonts):'—' }));
      list.appendChild(row({ title:'بياناتك المحلية', on:lsBytes>0, sub: AR(lsKeys)+' عنصر · '+fmt(lsBytes)+' (علامات، خطة، إحصائيات، إعدادات)' }));

      const hasAny=hasText||taj.count>0||tf.count>0||aud.count>0;
      if(!hasAny){
        const e=document.createElement('div');
        e.className='stored-empty';
        e.innerHTML='لا يوجد محتوى محمّل على جهازك بعد.<br>حمّل القرآن كاملًا من قسم «العمل دون اتصال» ليصبح التطبيق مستقلًا عن الشبكة.';
        list.insertBefore(e,list.firstChild);
      }
      const tot=document.createElement('div');
      tot.className='stored-total';
      tot.innerHTML='<span>إجمالي المحمّل</span><span>'+fmt(total)+'</span>';
      list.appendChild(tot);
      if(note) note.textContent=hasAny?'محسوب من التخزين الفعلي على هذا الجهاز — اضغط «جرّب» لتفتحه من الذاكرة.':'';
      if(allBtn) allBtn.classList.toggle('hidden',!hasAny);
    }

    window.__storedRender=render;
    window.__storedPoke=function(){ try{ clearTimeout(window.__storedPokeT); window.__storedPokeT=setTimeout(function(){ try{ if($('set-stored-list')) render(); }catch(e){} },600); }catch(e){} };
    function buildUI(){
      if($('set-stored-sec')) return;
      const sec=document.createElement('section');
      sec.className='set-sec'; sec.id='set-stored-sec';
      sec.innerHTML='<h4 class="set-h">المحمّل على جهازك</h4><div class="set-card">'+
        '<div class="set-note" id="set-stored-note">جارٍ الحساب…</div>'+
        '<div id="set-stored-list"></div>'+
        '<button id="set-stored-all" class="btn-ghost danger hidden">حذف كل ما هو محمّل</button>'+
        '</div>';
      const host=document.querySelector('.settings-body');
      const off=$('set-dl-state')?$('set-dl-state').closest('.set-sec'):null;
      if(host&&off&&off.parentElement===host) host.insertBefore(sec,off.nextSibling);
      else if(host) host.insertBefore(sec,host.firstChild);
      $('set-stored-all').onclick=async()=>{
        if(!confirm('حذف كل المحتوى المحمّل (النص والتجويد والتفاسير والصوت) من هذا الجهاز؟')) return;
        try{ await caches.delete(TAJ_CACHE); await caches.delete(TF_CACHE); await caches.delete(AUD_CACHE); }catch(e){}
        try{ LS.removeItem('noor_quran_text_v1'); LS.removeItem('noor_dl_meta'); LS.removeItem('noor_offline_v1'); LS.removeItem('noor_tafsir_pack'); LS.removeItem('noor_tafsir_dates'); }catch(e){}
        try{ if(typeof state!=='undefined') state.quranText=null; }catch(e){}
        toast('تم حذف كل ما هو محمّل'); render();
      };
    }
    buildUI();
    // أعد الحساب عند فتح الإعدادات
    const tg=$('settings-toggle');
    if(tg) tg.addEventListener('click',()=>setTimeout(()=>{ buildUI(); render(); },60));
    if(document.getElementById('set-stored-list')) render();
  })();
