  /* ══════════ v6: القارئ + المسبحة + الأسماء الحسنى + الهجري ══════════ */
  (function(){
    const $=id=>document.getElementById(id);
    const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
    const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
    const ld=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}};
    const toast=m=>{try{showToast(m);}catch(e){}};

    // القارئ
    let cur=ld('noor_read_last',{s:1,a:0}).s||1, fs=ld('noor_read_fs',1.55);
    const rtext=$('reader-text');
    function applyFs(){rtext.style.fontSize=fs+'rem'; sv('noor_read_fs',fs);}
    window.__applyReadFs=(v)=>{fs=Math.max(1,Math.min(2.6,+v||1.55));applyFs();};
    function lastUI(){
      const l=ld('noor_read_last',null);
      if(l){const nm=SUWAR[l.s-1].name; $('home-read-title').textContent='سورة '+nm; $('home-read-sub').textContent=l.a?('آخر موضع: الآية '+AR(l.a)):'اضغط للمتابعة'; $('home-read-btn').textContent='تابع';}
    }
    let tajOn=ld('noor_read_taj',false), nowN=0;
    const tajMem={};
    async function tajSurah(id){
      if(tajMem[id]) return tajMem[id];
      const url='https://api.alquran.cloud/v1/surah/'+id+'/quran-tajweed';
      let json=null;
      try{
        const c=await caches.open('noor-tajweed-v1'); const hit=await c.match(url);
        if(hit) json=await hit.json();
        else { const res=await fetch(url); if(!res.ok) throw 0; await c.put(url,res.clone()); json=await res.json(); }
      }catch(e){
        if(!json){ const res=await fetch(url); if(!res.ok) throw new Error('HTTP '+res.status); json=await res.json(); }
      }
      return tajMem[id]=json.data.ayahs.map(a=>a.text);
    }
    window.__tajSurah=tajSurah;
    function tjHtml(t){
      t=t.replace(/\u0672/g,'\u0670'); /* حرف الألف الخنجرية: يرمز له المصدر بـ U+0672 ويُعرض بـ U+0670 كما في الرسم العثماني */
      let out='',last=0,depth=0; const re=/\[([a-z])(?::\d+)?\[|\]/g; let m;
      while((m=re.exec(t))){
        out+=t.slice(last,m.index).replace(/\[/g,''); last=re.lastIndex;
        if(m[1]){ out+='<span class="tj tj-'+m[1]+'">'; depth++; }
        else if(depth>0){ out+='</span>'; depth--; }
      }
      out+=t.slice(last).replace(/\[/g,''); while(depth-->0) out+='</span>';
      return out;
    }
    window.__tjHtml=tjHtml;
    async function render(id,focus){
      cur=id; nowN=0; $('rd-title').textContent='سورة '+SUWAR[id-1].name;
      rtext.innerHTML='<div class="skel skel-line" style="width:90%"></div><div class="skel skel-line" style="width:70%"></div><div class="skel skel-line" style="width:80%"></div>';
      try{
        const all=await ensureQuranText(); let ay=all[id].map(t=>t.replace(/</g,'&lt;')); let head='';
        if(tajOn){
          try{
            const tj=await tajSurah(id);
            if(tj.length===ay.length){ ay=tj.map(tjHtml);
              if(id!==1&&id!==9){ const f=await tajSurah(1); head='<div class="rv-bism">'+tjHtml(f[0])+'</div>'; } }
            else toast('تعذر مطابقة نص التجويد، عُرض النص العادي');
          }catch(e){ toast('تعذر تحميل التجويد، عُرض النص العادي'); }
        }
        const last=ld('noor_read_last',{s:0,a:0});
        rtext.innerHTML=head+ay.map((t,i)=>'<span class="rv'+(last.s===id&&last.a===i+1?' mark':'')+'" data-i="'+(i+1)+'">'+t+'<span class="rv-n">﴿'+AR(i+1)+'﴾</span></span> ').join('');
        const body=$('reader-body'); const target=focus?rtext.querySelector('.rv[data-i="'+focus+'"]'):rtext.querySelector('.mark');
        if(target) setTimeout(()=>{body.scrollTop=target.offsetTop-90;},60); else body.scrollTop=0;
        follow(true);
      }catch(e){rtext.innerHTML='<div class="reader-hint">تعذر تحميل النص. تأكد من الاتصال بالإنترنت (يُحفظ بعدها للقراءة دون اتصال).</div>';}
      $('rd-prev').style.visibility=id>1?'visible':'hidden'; $('rd-next').style.visibility=id<114?'visible':'hidden';
    }
    window.openReader=function(id,ayah){
      id=id||ld('noor_read_last',{s:1}).s||1;
      const r=$('reader'); r.classList.add('open'); r.setAttribute('aria-hidden','false');
      if(ld('noor_read_last',{s:0}).s!==id) sv('noor_read_last',{s:id,a:0});
      render(id,ayah); lastUI();
    };
    function closeReader(){const r=$('reader'); r.classList.remove('open'); r.setAttribute('aria-hidden','true'); lastUI();}
    applyFs(); lastUI();
    $('rd-close').onclick=closeReader;
    $('rd-plus').onclick=()=>{fs=Math.min(2.6,fs+0.15);applyFs();};
    $('rd-minus').onclick=()=>{fs=Math.max(1.0,fs-0.15);applyFs();};
    $('rd-prev').onclick=()=>{if(cur>1){sv('noor_read_last',{s:cur-1,a:0});render(cur-1);}};
    $('rd-next').onclick=()=>{if(cur<114){sv('noor_read_last',{s:cur+1,a:0});render(cur+1);}};
    rtext.addEventListener('click',e=>{
      const v=e.target.closest('.rv'); if(!v) return;
      rtext.querySelectorAll('.mark').forEach(x=>x.classList.remove('mark'));
      v.classList.add('mark'); sv('noor_read_last',{s:cur,a:+v.dataset.i}); toast('تم حفظ موضعك: الآية '+AR(v.dataset.i));
    });
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('reader').classList.contains('open'))closeReader();});
    const go=()=>openReader();
    $('home-read-btn').onclick=e=>{e.stopPropagation();go();};
    $('home-read-card').onclick=go;
    $('home-read-card').onkeydown=e=>{if(e.key==='Enter'){go();}};

    // المسبحة
    const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
    let tz=ld('noor_tasbih',{n:0,target:33,vib:true,day:today(),dayTotal:0,all:0});
    if(tz.day!==today()){tz.day=today();tz.dayTotal=0;}
    function tzUI(){
      $('tz-btn').textContent=AR(tz.n); $('tz-target').value=String(tz.target);
      $('tz-vib').textContent='اهتزاز: '+(tz.vib?'تشغيل':'إيقاف');
      $('tz-total').textContent='اليوم: '+AR(tz.dayTotal)+' — الإجمالي: '+AR(tz.all);
      sv('noor_tasbih',tz);
    }
    $('tz-btn').onclick=()=>{
      tz.n++; tz.dayTotal++; tz.all++;
      const b=$('tz-btn'); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
      if(tz.vib&&navigator.vibrate){try{navigator.vibrate(tz.target&&tz.n%tz.target===0?[60,40,60]:15);}catch(e){}}
      if(tz.target&&tz.n%tz.target===0) toast('أتممت '+AR(tz.n)+' تسبيحة');
      tzUI();
    };
    $('tz-reset').onclick=()=>{tz.n=0;tzUI();};
    $('tz-target').onchange=e=>{tz.target=+e.target.value;tzUI();};
    $('tz-vib').onclick=()=>{tz.vib=!tz.vib;tzUI();};
    tzUI();

    // الأسماء الحسنى
    try{
      const g=$('asma-grid'), det=$('asma-detail');
      (window.ASMA_DATA||[]).forEach(a=>{
        const b=document.createElement('button'); b.className='asma-cell';
        b.innerHTML='<div class="an">'+a[1]+'</div><div class="ai">'+AR(a[0])+'</div>';
        b.onclick=()=>{det.style.display='block';det.innerHTML='<div class="big">'+a[1]+'</div><div>'+a[2]+' — '+a[3]+'</div><div class="ai" style="margin-top:4px;">الاسم '+AR(a[0])+' من ٩٩</div>';};
        g.appendChild(b);
      });
    }catch(e){}


    // v10: تجويد + دليل ألوان + متابعة التلاوة
    const LEG=[['h','ٱ','همزة الوصل','لا تُنطق عند وصل الكلام'],['s','ـ','حرف لا يُنطق','يُكتب ولا يُلفظ'],['l','ل','لام شمسية','لا تُنطق ويُشدَّد الحرف بعدها'],
      ['n','ـٰ','مدّ طبيعي','حركتان'],['p','ي','مدّ جائز','٢ أو ٤ أو ٦ حركات'],['o','ـ','مدّ واجب','٤ إلى ٥ حركات'],['m','ٓ','مدّ لازم','٦ حركات'],
      ['q','ق','قلقلة','اهتزاز الصوت عند سكون ق ط ب ج د'],['f','ن','إخفاء','نطق بين الإظهار والإدغام مع غنة'],['c','م','إخفاء شفوي','ميم ساكنة قبل الباء'],
      ['w','م','إدغام شفوي','ميم ساكنة قبل ميم'],['i','ن','إقلاب','قلب النون ميماً قبل الباء مع غنة'],['a','ن','إدغام بغنة','في حروف (ي ن م و)'],['u','ن','إدغام بلا غنة','في حرفي (ل ر)'],
      ['d','ت','إدغام متجانسين','حرفان متفقان مخرجاً مختلفان صفة'],['b','ق','إدغام متقاربين','حرفان متقاربان مخرجاً أو صفة'],['g','نّ','غنة','حركتان']];
    $('taj-legend').innerHTML=LEG.map(r=>'<div class="lg-row"><span class="lg-sw tj tj-'+r[0]+'">'+r[1]+'</span><span class="lg-name">'+r[2]+'</span><span>'+r[3]+'</span></div>').join('')+
      '<div class="lg-src">المصدر: ترميز إصدار quran-tajweed من api.alquran.cloud (Islamic Network)، والأسماء العربية للأحكام مترجمة عن وصف المصدر. أداة تعليمية وليست بديلاً عن التلقّي من معلّم متقن.</div>';
    function tajUI(){ $('rd-taj').classList.toggle('on',tajOn); sv('noor_read_taj',tajOn); }
    tajUI();
    $('rd-taj').onclick=()=>{ tajOn=!tajOn; tajUI(); render(cur); if(tajOn) $('taj-legend').classList.add('open'); };
    $('rd-leg').onclick=()=>$('taj-legend').classList.toggle('open');
    document.querySelectorAll('.rt-btns button').forEach(b=>{ if(b.id==='rd-play'||b.id==='rd-taj'||b.id==='rd-leg') b.style.fontFamily='inherit'; });

    const reduce=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    function setNow(n){
      if(n===nowN) return; nowN=n;
      rtext.querySelectorAll('.rv.now').forEach(x=>x.classList.remove('now'));
      if(!n) return;
      const el=rtext.querySelector('.rv[data-i="'+n+'"]'); if(!el) return;
      el.classList.add('now');
      if($('reader').classList.contains('open')) el.scrollIntoView({block:'center',behavior:reduce()?'auto':'smooth'});
    }
    const timingMem={}; let followed=false;
    function surahTiming(read,sid){
      const k=read+':'+sid; if(timingMem[k]!==undefined) return timingMem[k];
      timingMem[k]=null;
      fetch('https://mp3quran.net/api/v3/ayat_timing?surah='+sid+'&read='+read).then(r=>r.json()).then(j=>{timingMem[k]=j.filter(t=>t.ayah>0);}).catch(()=>{timingMem[k]=false;});
      return null;
    }
    function follow(force){
      const open=$('reader').classList.contains('open'); if(!open) return;
      const playing=!audioEl.paused;
      $('rd-play').textContent=(playing&&nowN)?'⏸ إيقاف':'▶ تشغيل ومتابعة';
      if(!playing){ if(force) setNow(0); return; }
      let n=0,note='';
      if(state.mode==='ayah'&&state.ayahData&&state.ayahSurahIdx+1===cur){ const a=state.ayahData.ayahs[state.ayahIdx]; n=a?a.numberInSurah:0; }
      else if(state.mode==='surah'&&SUWAR[state.surahIdx].id===cur){
        const r=state.reciters[state.reciterIdx]; const m=r&&(r.moshaf[state.recitationIdx]||r.moshaf[0]);
        const folder=m&&!m.isLiveRadio?(m.server||'').replace(/\/+$/,''):'';
        const tr=folder&&(state.timingReads||[]).find(t=>(t.folder_url||'').replace(/\/+$/,'')===folder);
        if(tr){ const T=surahTiming(tr.id,cur); if(T){ const ms=audioEl.currentTime*1000; const hit=T.find(t=>ms>=t.start_time&&ms<t.end_time); n=hit?hit.ayah:0; } else note='جاري تحميل توقيت الآيات...'; }
        else note='هذا القارئ لا يوفّر توقيتاً للآيات في تلاوة السورة كاملة؛ اضغط «تشغيل ومتابعة» للاستماع آية بآية مع التظليل.';
      }
      $('rd-follow-note').textContent=note;
      if(!n&&followed&&state.mode==='ayah'&&state.ayahData&&state.ayahSurahIdx+1!==cur){ followed=false; sv('noor_read_last',{s:state.ayahSurahIdx+1,a:0}); render(state.ayahSurahIdx+1); return; }
      if(n) followed=true;
      setNow(n);
      $('rd-play').textContent=n?'⏸ إيقاف':'▶ تشغيل ومتابعة';
    }
    ['timeupdate','play','pause','loadedmetadata'].forEach(ev=>audioEl.addEventListener(ev,()=>follow(ev==='pause')));
    $('rd-play').onclick=()=>{
      if(!audioEl.paused&&nowN){ audioEl.pause(); followed=false; return; }
      const l=ld('noor_read_last',{s:0,a:0}); const a=(l.s===cur&&l.a)?l.a:1;
      try{ jumpToAyah(cur,a,true); }catch(e){ toast('تعذر التشغيل'); }
    };

    // v7: ثيمات القارئ + التفسير
    let rt=ld('noor_read_theme','light');
    const rd=$('reader');
    function applyRt(){rd.dataset.rt=rt; document.querySelectorAll('#rt-btns button').forEach(b=>b.classList.toggle('on',b.dataset.t===rt)); sv('noor_read_theme',rt);}
    document.querySelectorAll('#rt-btns button').forEach(b=>b.onclick=()=>{rt=b.dataset.t;applyRt();});
    applyRt();
    let tfCur=null;
    async function showTafsir(ayahNo){
      const sh=$('taf-sheet'); sh.classList.add('open');
      $('tf-title').textContent='سورة '+SUWAR[cur-1].name+' — الآية '+AR(ayahNo);
      const all=await ensureQuranText(); const txt=all[cur][ayahNo-1];
      $('tf-ay').textContent=txt; $('tf-t').innerHTML='<div class="skel skel-line" style="width:90%"></div><div class="skel skel-line" style="width:60%"></div>';
      let v=null; try{ v=await window.__tafsir(window.__tafsirEd(),cur,ayahNo); }catch(e){}
      const t=v?v.text:null;
      tfClamp($('tf-t'), $('tf-t').parentElement, t||'تعذر تحميل التفسير. تحقق من الاتصال بالإنترنت.');
      const sc=$('tf-src'); if(sc) sc.textContent=v?('المصدر: '+v.srcName+' — عبر '+(v.src||'api.alquran.cloud')):'';
      tfCur={s:cur,a:ayahNo,txt,t};
    }
    rtext.addEventListener('click',e=>{const v=e.target.closest('.rv'); if(v) showTafsir(+v.dataset.i);});
    $('tf-close').onclick=()=>$('taf-sheet').classList.remove('open');
    $('tf-copy').onclick=async()=>{
      if(!tfCur) return;
      const out=tfCur.txt+' ﴿'+AR(tfCur.a)+'﴾ [سورة '+SUWAR[tfCur.s-1].name+']'+(tfCur.t?'\n\nالتفسير: '+tfCur.t:'')+'\n\n— نور الإيمان';
      try{await navigator.clipboard.writeText(out);toast('تم النسخ');}catch(e){toast('تعذر النسخ تلقائياً');}
    };
    $('tf-listen').onclick=()=>{ if(!tfCur) return; $('taf-sheet').classList.remove('open'); try{jumpToAyah(tfCur.s,tfCur.a,true);}catch(e){} };
    const _close=$('rd-close').onclick; $('rd-close').onclick=()=>{$('taf-sheet').classList.remove('open');_close();};
  })();
  