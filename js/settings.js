  /* ══════════ v15: الإعدادات الاحترافية + التحميل دون اتصال ══════════ */
  (function(){
    const $=id=>document.getElementById(id);
    const LS=window.localStorage;
    const q=(k,d)=>{try{const v=JSON.parse(LS.getItem(k));return v==null?d:v;}catch(e){return d;}};
    const set=(k,v)=>{try{LS.setItem(k,JSON.stringify(v));}catch(e){}};
    const toast=m=>{try{showToast(m);}catch(e){}};

    const ACCENTS=[
      {hex:'#b8860b', light:'#7a5b06', dark:'#e3c368', label:'ذهبي'},
      {hex:'#0f7a5a', light:'#0b5c44', dark:'#5fd3a8', label:'زمردي'},
      {hex:'#2a5aa8', light:'#1e4279', dark:'#8ab4f8', label:'أزرق'},
      {hex:'#8c2f39', light:'#6d2029', dark:'#f08a94', label:'عنابي'}
    ];
    const hx=h=>{h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];};
    const toHex=(r,g,b)=>'#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
    const mix=(hex,t,amt)=>{const c=hx(hex),d=hx(t);return toHex(c[0]+(d[0]-c[0])*amt,c[1]+(d[1]-c[1])*amt,c[2]+(d[2]-c[2])*amt);};

    function sysDark(){try{return window.matchMedia('(prefers-color-scheme: dark)').matches;}catch(e){return false;}}
    function applyAccent(hex){
      const a=ACCENTS.find(x=>x.hex===hex)||ACCENTS[0];
      const dark=document.documentElement.getAttribute('data-theme')==='dark';
      const s=document.documentElement.style;
      s.setProperty('--gold',a.hex);
      s.setProperty('--gold-light',dark?a.dark:mix(a.hex,'#ffffff',0.28));
      s.setProperty('--gold-text',dark?a.dark:a.light);
      s.setProperty('--header-bg','linear-gradient(135deg,'+mix(a.hex,'#000000',0.86)+' 0%,'+mix(a.hex,'#000000',0.62)+' 50%,'+mix(a.hex,'#000000',0.86)+' 100%)');
      document.querySelectorAll('#set-accent-row .sw').forEach(b=>b.classList.toggle('on',b.dataset.ac===a.hex));
    }
    function applyTheme(mode){
      const dark=(mode==='dark')||(mode==='auto'&&sysDark());
      document.documentElement.setAttribute('data-theme',dark?'dark':'light');
      try{state.darkMode=dark;LS.setItem('noor_dark',dark);}catch(e){}
      try{if(typeof setDarkIcon==='function')setDarkIcon();}catch(e){}
      set('noor_theme_mode',mode);
      applyAccent(q('noor_accent',ACCENTS[0].hex));
      document.querySelectorAll('#set-theme-seg .seg-b').forEach(b=>b.classList.toggle('on',b.dataset.tm===mode));
    }

    /* ---- accents + theme ---- */
    const arow=$('set-accent-row');
    if(arow){
      ACCENTS.forEach(a=>{
        const b=document.createElement('button');
        b.type='button'; b.className='sw'; b.dataset.ac=a.hex; b.title=a.label;
        b.setAttribute('aria-label','لون '+a.label);
        b.style.setProperty('--sw',a.hex);
        b.onclick=()=>{set('noor_accent',a.hex);applyAccent(a.hex);};
        arow.appendChild(b);
      });
      document.querySelectorAll('#set-theme-seg .seg-b').forEach(b=>{b.onclick=()=>applyTheme(b.dataset.tm);});
    }
    const mode0=q('noor_theme_mode', LS.getItem('noor_dark')==='true'?'dark':'light');
    applyTheme(mode0);
    try{window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(q('noor_theme_mode','light')==='auto')applyTheme('auto');});}catch(e){}
    const dt=$('dark-toggle');
    if(dt)dt.onclick=()=>{const d=document.documentElement.getAttribute('data-theme')==='dark';applyTheme(d?'light':'dark');};

    /* ---- reading font + size ---- */
    const fsv=$('set-fs'), fsvl=$('set-fs-val'), rf=$('set-rfont');
    function setFsUi(v,apply){
      v=Math.max(1,Math.min(2.6,+v||1.55));
      fsv.value=v; if(fsvl)fsvl.textContent=String(v.toFixed(2)).replace('.', '٫').replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d])+'×';
      if(apply){try{localStorage.setItem('noor_read_fs',JSON.stringify(v));}catch(e){} if(window.__applyReadFs)window.__applyReadFs(v);}
    }
    if(fsv){fsv.oninput=()=>setFsUi(fsv.value,true); setFsUi(q('noor_read_fs',1.55),false);}
    function applyRFont(name){
      const rt=$('reader-text'); if(rt)rt.style.fontFamily="'"+name+"', serif";
      set('noor_read_font',name); if(rf)rf.value=name;
    }
    if(rf){rf.onchange=()=>applyRFont(rf.value); applyRFont(q('noor_read_font','Amiri'));}

    /* ---- default reciter ---- */
    const dsel=$('set-default-reciter');
    function fillReciters(){
      if(!dsel)return;
      let list=[]; try{list=(state.ayahCombined&&state.ayahCombined.length)?state.ayahCombined:(state.reciters||[]);}catch(e){}
      if(!list||!list.length)return;
      const saved=q('noor_default_reciter','');
      dsel.innerHTML='';
      const o0=document.createElement('option'); o0.value=''; o0.textContent='تلقائي (آخر قارئ استخدمته)'; dsel.appendChild(o0);
      list.slice(0,200).forEach(it=>{
        const uid=it.uid||it.identifier||it.id; if(!uid)return;
        const o=document.createElement('option'); o.value=uid; o.textContent=it.name||uid; dsel.appendChild(o);
      });
      dsel.value=saved||'';
    }
    if(dsel)dsel.onchange=()=>{
      const v=dsel.value; set('noor_default_reciter',v);
      if(v){const s=$('ayah-reciter-select'); if(s){s.value=v; s.dispatchEvent(new Event('change'));}}
      toast(v?'تم تعيين القارئ الافتراضي':'سيُستخدم آخر قارئ اخترته');
    };
    let recTries=0;
    const recTimer=setInterval(()=>{
      recTries++;
      let has=false; try{has=!!((state.ayahCombined&&state.ayahCombined.length)||(state.reciters&&state.reciters.length));}catch(e){}
      if(has||recTries>40){
        clearInterval(recTimer); fillReciters();
        const saved=q('noor_default_reciter','');
        if(saved){const s=$('ayah-reciter-select'); if(s&&s.value!==saved){s.value=saved; s.dispatchEvent(new Event('change'));}}
      }
    },500);

    /* ---- daily reminder ---- */
    const rOn=$('set-remind-on'), rTime=$('set-remind-time');
    function loadRemind(){const r=q('noor_remind',{on:false,time:'21:00'}); if(rOn)rOn.checked=!!r.on; if(rTime)rTime.value=r.time||'21:00';}
    loadRemind();
    if(rOn)rOn.onchange=async()=>{
      if(rOn.checked&&'Notification' in window&&Notification.permission!=='granted'){
        try{await Notification.requestPermission();}catch(e){}
        if(Notification.permission!=='granted'){rOn.checked=false;toast('لم يتم منح إذن الإشعارات');}
      }
      set('noor_remind',{on:rOn.checked,time:(rTime&&rTime.value)||'21:00'});
      if(rOn.checked)toast('سنذكّرك يوميًا أثناء فتح التطبيق');
    };
    if(rTime)rTime.onchange=()=>set('noor_remind',{on:rOn?rOn.checked:false,time:rTime.value||'21:00'});
    setInterval(()=>{
      const r=q('noor_remind',{on:false,time:'21:00'});
      if(!r.on||!r.time)return;
      const n=new Date();
      const hm=String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0');
      if(hm!==r.time)return;
      const today=n.toDateString();
      if(LS.getItem('noor_remind_last')===today)return;
      LS.setItem('noor_remind_last',today);
      try{ if('Notification' in window&&Notification.permission==='granted')new Notification('نور الإيمان',{body:'وقت وردك اليومي من القرآن'}); else toast('وقت وردك اليومي من القرآن'); }catch(e){}
    },30000);

    /* ---- offline ---- */
    const ARn=x=>String(x).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
    const fmt=b=>ARn(b>=1048576?(b/1048576).toFixed(1)+' م.ب':Math.max(1,Math.round(b/1024))+' ك.ب');
    function netChip(){
      const el=$('set-net-chip'); if(!el)return;
      const on=navigator.onLine!==false;
      el.textContent=on?'متصل':'دون اتصال';
      el.className='set-chip '+(on?'ok':'bad');
    }
    netChip();
    window.addEventListener('online',netChip); window.addEventListener('offline',netChip);

    async function tajCount(){
      try{const c=await caches.open('noor-tajweed-v1');const ks=await c.keys();return ks.length;}catch(e){return -1;}
    }
    async function renderOffline(){
      const st=$('set-dl-state'), rm=$('set-dl-remove');
      if(!st)return;
      const meta=q('noor_offline_v1',null);
      const n=await tajCount();
      let est='';
      try{ if(navigator.storage&&navigator.storage.estimate){const e=await navigator.storage.estimate(); if(e.usage)est=' • مساحة مستخدمة: '+fmt(e.usage);} }catch(e){}
      let txt='';
      if(meta){txt='النص القرآني محمّل للعمل دون اتصال ('+fmt(meta.bytes)+')';}
      else if(n>0){txt='النص القرآني محفوظ من الاستخدام السابق'+(n>0?' • '+ARn(n)+' سورة تجويد':'')+est;}
      else {txt='لم يُحمَّل بعد'+est;}
      if(meta&&n>0)txt+=' • '+n+' سورة تجويد';
      st.textContent=txt;
      if(rm)rm.classList.toggle('hidden',!(meta||n>0));
    }
    renderOffline();

    let dlBusy=false;
    const dbtn=$('set-dl-start'), dbar=$('set-dl-bar'), dtxt=$('set-dl-txt'), drm=$('set-dl-remove');
    const prog=(p,l)=>{if(dbar)dbar.style.width=Math.round(p*100)+'%'; if(l&&dtxt)dtxt.textContent=l;};
    if(dbtn)dbtn.onclick=async()=>{
      if(dlBusy)return;
      if(!('caches' in window)){toast('التخزين دون اتصال غير متاح في هذا المتصفح');return;}
      if(navigator.onLine===false){toast('أنت دون اتصال — وصّل الإنترنت أولًا');return;}
      dlBusy=true; dbtn.disabled=true; const old=dbtn.textContent; dbtn.textContent='جارٍ التحميل…';
      let bytes=0;
      try{
        prog(0.03,'الخطوة 1/2 — تحميل النص القرآني (١١٤ سورة)…');
        let text=null;
        try{text=JSON.parse(LS.getItem('noor_quran_text_v1')||'null');}catch(e){}
        if(!text||Object.keys(text).length<114){
          const r=await fetch('https://api.alquran.cloud/v1/quran/quran-uthmani',{cache:'no-store'});
          if(!r.ok)throw new Error('HTTP '+r.status);
          const j=await r.json(); text={};
          j.data.surahs.forEach(s=>{text[s.number]=s.ayahs.map(a=>a.text);});
          const ser=JSON.stringify(text); bytes+=ser.length;
          try{LS.setItem('noor_quran_text_v1',ser);}catch(e){}
        }
        prog(0.18,'الخطوة 2/2 — تحميل نص التجويد…');
        const tr=await fetch('https://api.alquran.cloud/v1/quran/quran-tajweed',{cache:'no-store'});
        if(!tr.ok)throw new Error('HTTP '+tr.status);
        const tj=await tr.json();
        const c=await caches.open('noor-tajweed-v1');
        const arr=tj.data.surahs, n=arr.length;
        for(let i=0;i<n;i++){
          const s=arr[i];
          const url='https://api.alquran.cloud/v1/surah/'+s.number+'/quran-tajweed';
          const body=JSON.stringify({code:200,status:'OK',data:s});
          bytes+=body.length;
          await c.put(url,new Response(body,{headers:{'Content-Type':'application/json; charset=utf-8'}}));
          if(i%8===0)prog(0.18+0.8*((i+1)/n),'حفظ سورة '+s.number+' من '+n+'…');
        }
        prog(1,'اكتمل — التطبيق يعمل الآن دون اتصال');
        set('noor_offline_v1',{at:Date.now(),bytes:bytes,surahs:n});
        await renderOffline();
        if(window.__storedPoke) window.__storedPoke();
        toast('تم تحميل القرآن كاملًا للاستخدام دون اتصال');
      }catch(e){
        prog(0,'تعذّر إكمال التحميل: '+(e&&e.message?e.message:'خطأ في الشبكة'));
        toast('تعذّر إكمال التحميل — تحقق من الاتصال');
      }finally{dlBusy=false;dbtn.disabled=false;dbtn.textContent=old;}
    };
    if(drm)drm.onclick=async()=>{
      if(!confirm('حذف البيانات المحمّلة للعمل دون اتصال؟ (نص القرآن المحفوظ محليًا سيُحذف أيضًا من التخزين المؤقت للتجويد)'))return;
      try{await caches.delete('noor-tajweed-v1');}catch(e){}
      try{LS.removeItem('noor_offline_v1');}catch(e){}
      prog(0,''); if(dtxt)dtxt.textContent='';
      await renderOffline(); if(window.__storedPoke) window.__storedPoke(); toast('تم حذف البيانات المحمّلة');
    };

    /* ---- backup / restore / reset ---- */
    const SKIP=['noor_quran_text_v1','noor_reciters_cache_v1','noor_ayah_reciters_cache_v1'];
    function collect(){const o={};for(let i=0;i<LS.length;i++){const k=LS.key(i);if(!k||k.indexOf('noor_')!==0||SKIP.indexOf(k)>=0)continue;o[k]=LS.getItem(k);}return o;}
    const ex=$('set-backup-export');
    if(ex)ex.onclick=()=>{
      const data={app:'noor-al-iman',v:15,at:new Date().toISOString(),data:collect()};
      const blob=new Blob([JSON.stringify(data)],{type:'application/json'});
      const a=document.createElement('a');
      a.href=URL.createObjectURL(blob);
      a.download='noor-backup-'+new Date().toISOString().slice(0,10)+'.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),4000);
      toast('تم تصدير النسخة الاحتياطية');
    };
    const im=$('set-backup-import'), fi=$('set-backup-file');
    if(im&&fi){
      im.onclick=()=>fi.click();
      fi.onchange=()=>{
        const f=fi.files&&fi.files[0]; if(!f)return;
        const rd=new FileReader();
        rd.onload=()=>{
          try{
            const j=JSON.parse(rd.result);
            if(!j||j.app!=='noor-al-iman'||!j.data)throw new Error('bad');
            if(!confirm('استيراد النسخة؟ سيستبدل بياناتك المحلية الحالية.'))return;
            Object.keys(j.data).forEach(k=>{if(k.indexOf('noor_')===0){try{LS.setItem(k,j.data[k]);}catch(e){}}});
            toast('تم الاستيراد — إعادة التحميل…');
            setTimeout(()=>location.reload(),700);
          }catch(e){toast('ملف النسخة غير صالح');}
          fi.value='';
        };
        rd.readAsText(f);
      };
    }
    const rs=$('set-reset');
    if(rs)rs.onclick=()=>{
      if(!confirm('إعادة تعيين التطبيق؟ ستُحذف العلامات والخطة والتقدم والإعدادات.'))return;
      Object.keys(LS).forEach(k=>{if(k.indexOf('noor_')===0){try{LS.removeItem(k);}catch(e){}}});
      try{caches.delete('noor-tajweed-v1');}catch(e){}
      location.reload();
    };

    /* ---- refresh on open ---- */
    function refresh(){
      applyTheme(q('noor_theme_mode',LS.getItem('noor_dark')==='true'?'dark':'light'));
      setFsUi(q('noor_read_fs',1.55),false);
      if(rf)rf.value=q('noor_read_font','Amiri');
      fillReciters(); loadRemind(); netChip(); renderOffline();
    }
    const tg=$('settings-toggle'); if(tg)tg.addEventListener('click',()=>setTimeout(refresh,30));
  })();
