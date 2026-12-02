  /* ══════════ v14: الجولة التعريفية عند أول استخدام ══════════ */
  (function(){
    const $=id=>document.getElementById(id);
    const KEY='noor_onboard';
    const IC={
      listen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2" y="14" width="4" height="6" rx="2"/><rect x="18" y="14" width="4" height="6" rx="2"/></svg>',
      book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6c-1.8-1.4-4-2-7-2v14c3 0 5.2.6 7 2 1.8-1.4 4-2 7-2V4c-3 0-5.2.6-7 2z"/><path d="M12 6v14"/></svg>',
      plan:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/><path d="M8.5 15.5l2 2 4-4"/></svg>'
    };
    const SLIDES=[
      {i:'listen', t:'استمع واقرأ', d:'٢٤٤ قارئاً بروايات متعددة، آية بآية أو سورة كاملة، مع تحميل للاستماع دون إنترنت، وتفسير ميسّر لكل آية.'},
      {i:'book', t:'المصحف الورقي', d:'٦٠٤ صفحة بتقليب واقعي — صفحة واحدة على الهاتف وصفحتان متقابلتان على الشاشة الكبيرة، مع تكبير بإصبعين وتسعة تفاسير.'},
      {i:'plan', t:'ختمتك وحفظك', d:'خطة ختمة تحسب وردك اليومي، مراجعة حفظ بالتكرار المتباعد، وسلسلة أيام. كل شيء محفوظ على جهازك وحدك.'}
    ];
    let i=0;
    function paint(){
      const s=SLIDES[i];
      $('onb-icon').innerHTML=IC[s.i];
      $('onb-title').textContent=s.t;
      $('onb-text').textContent=s.d;
      $('onb-dots').innerHTML=SLIDES.map((_,k)=>'<span class="onb-dot'+(k===i?' on':'')+'"></span>').join('');
      $('onb-next').textContent=i===SLIDES.length-1?'ابدأ':'التالي';
    }
    function open(){ const el=$('onboard'); if(!el) return; i=0; paint(); el.classList.add('open'); el.setAttribute('aria-hidden','false'); }
    function close(){ const el=$('onboard'); el.classList.remove('open'); el.setAttribute('aria-hidden','true'); try{ localStorage.setItem(KEY,'1'); }catch(e){} }
    $('onb-next').onclick=()=>{ if(i<SLIDES.length-1){ i++; paint(); } else close(); };
    $('onb-skip').onclick=close;
    document.addEventListener('keydown',e=>{ if(!$('onboard').classList.contains('open')) return; if(e.key==='Escape') close(); else if(e.key==='Enter'||e.key===' '){ e.preventDefault(); $('onb-next').click(); } });
    let seen=false; try{ seen=localStorage.getItem(KEY)==='1'; }catch(e){}
    if(!seen) setTimeout(open,1100);
    window.__showOnboard=open;
  })();
  