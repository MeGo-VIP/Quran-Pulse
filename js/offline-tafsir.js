  /* ══════════ v16: تفسير دون اتصال + إحصاءات القراءة + بحث محسّن + وصولية ══════════ */
  (function(){
    const $=id=>document.getElementById(id);
    const LS=window.localStorage;
    const q=(k,d)=>{try{const v=JSON.parse(LS.getItem(k));return v==null?d:v;}catch(e){return d;}};
    const set=(k,v)=>{try{LS.setItem(k,JSON.stringify(v));}catch(e){}};
    const toast=m=>{try{showToast(m);}catch(e){}};
    const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
    const TFC='noor-tafsir-v1';

    /* ---------- 1) تفسير: قراءة من الذاكرة أولًا ---------- */
    window.__tfFetch=async function(url){
      try{ const c=await caches.open(TFC); const hit=await c.match(url); if(hit) return hit; }catch(e){}
      const r=await fetch(url);
      if(r&&r.ok){ try{ const c=await caches.open(TFC); await c.put(url,r.clone()); }catch(e){} }
      return r;
    };

    /* ---------- 2) بحث: تظليل المطابقات + فلتر السورة ---------- */
    const STRIP=/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
    window.__qsHi=function(text,qs){
      const words=String(qs||'').trim().split(/\s+/).filter(w=>w.replace(STRIP,'').length>1).slice(0,6);
      if(!words.length) return text;
      let out=String(text);
      words.forEach(w=>{
        const core=w.replace(STRIP,'');
        if(!core) return;
        const AMAP={'\u0627':'[\u0627\u0623\u0625\u0622\u0671]','\u0623':'[\u0627\u0623\u0625\u0622\u0671]','\u0625':'[\u0627\u0623\u0625\u0622\u0671]','\u0622':'[\u0627\u0623\u0625\u0622\u0671]','\u0671':'[\u0627\u0623\u0625\u0622\u0671]','\u064A':'[\u064A\u0649]','\u0649':'[\u064A\u0649]','\u0629':'[\u0629\u0647]','\u0647':'[\u0647\u0629]','\u0621':'[\u0621\u0626\u0624]','\u0626':'[\u0621\u0626\u0624]','\u0624':'[\u0621\u0626\u0624]'};
        const pat=core.split('').map(c=>AMAP[c]||c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('[\\u0610-\\u061A\\u064B-\\u065F\\u0670\\u06D6-\\u06ED\\u0640]*');
        try{ out=out.replace(new RegExp(pat,'g'),m=>'<mark class="qs-hit">'+m+'</mark>'); }catch(e){}
      });
      return out;
    };
    const sbtn=$('quran-search-btn'), sinp=$('quran-search-input');
    if(sbtn&&sinp&&!$('qs-surah')){
      const sel=document.createElement('select');
      sel.id='qs-surah'; sel.className='qs-filter';
      sel.setAttribute('aria-label','تضييق البحث على سورة');
      let opts='<option value="">البحث في كل القرآن</option>';
      try{
        for(let i=1;i<=114;i++){
          const nm=(typeof SUWAR!=='undefined'&&SUWAR[i-1])?SUWAR[i-1].name:String(i);
          opts+='<option value="'+i+'">سورة '+nm+'</option>';
        }
      }catch(e){ for(let i=1;i<=114;i++) opts+='<option value="'+i+'">سورة '+i+'</option>'; }
      sel.innerHTML=opts;
      sbtn.parentElement.insertBefore(sel,sbtn);
    }

    /* ---------- 3) إحصاءات القراءة ---------- */
    const JUZ=[[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
    const dkey=(d)=>{const x=d||new Date();return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');};
    function stGet(){ const o=q('noor_stats_v1',null); if(!o||typeof o!=='object'||!o.days) return {days:{}}; return o; }
    function stSave(o){ set('noor_stats_v1',o); }
    function stAdd(field,n){
      if(!n||n<0) return;
      const o=stGet(), k=dkey();
      if(!o.days[k]) o.days[k]={a:0,p:0,s:0};
      o.days[k][field]=(o.days[k][field]||0)+n;
      if(field==='a') o.days[k].a=Math.min(o.days[k].a,20000);
      if(field==='p') o.days[k].p=Math.min(o.days[k].p,3000);
      if(field==='s') o.days[k].s=Math.min(o.days[k].s,14400);
      stSave(o);
    }
    let lastN=0, lastSurah='';
    function readerObserve(){
      const rt=$('reader-text'); if(!rt) return;
      const upd=()=>{
        const open=$('reader')&&$('reader').classList.contains('open');
        if(!open) return;
        const t=($('rd-title')&&$('rd-title').innerText)||'';
        const n=rt.children.length;
        if(t!==lastSurah){ lastSurah=t; lastN=0; }
        if(n>lastN){ stAdd('a',Math.min(n-lastN,300)); lastN=n; }
        refreshStatsCard();
      };
      try{ new MutationObserver(()=>{ clearTimeout(rt.__t); rt.__t=setTimeout(upd,400); }).observe(rt,{childList:true,subtree:false}); }catch(e){}
    }
    readerObserve();
    let lastPage='';
    function mushafObserve(){
      const pn=$('mk-pnum'); if(!pn) return;
      try{
        new MutationObserver(()=>{
          const open=$('mushaf')&&$('mushaf').classList.contains('open');
          const v=pn.innerText.trim();
          if(open&&v&&v!==lastPage){ lastPage=v; stAdd('p',1); refreshStatsCard(); }
        }).observe(pn,{childList:true,subtree:true,characterData:true});
      }catch(e){}
    }
    mushafObserve();
    setInterval(()=>{
      const rOpen=$('reader')&&$('reader').classList.contains('open');
      const mOpen=$('mushaf')&&$('mushaf').classList.contains('open');
      if(rOpen||mOpen){ stAdd('s',15); refreshStatsCard(); }
    },15000);

    function streak(o){
      let n=0; const d=new Date();
      for(let i=0;i<400;i++){
        const k=dkey(d);
        const day=o.days[k];
        if(day&&((day.a||0)>0||(day.p||0)>0||(day.s||0)>=60)){ n++; d.setDate(d.getDate()-1); }
        else if(i===0){ d.setDate(d.getDate()-1); }
        else break;
      }
      return n;
    }
    let statsEl=null;
    function buildStatsCard(){
      const host=$('page-khatma'); if(!host||statsEl) return;
      statsEl=document.createElement('div');
      statsEl.className='stats-card';
      statsEl.id='stats-card';
      statsEl.style.cssText='display:block;width:100%;max-width:100%;box-sizing:border-box;align-self:stretch;flex:0 0 auto;border:1px solid var(--card-border);border-radius:16px;background:var(--card-bg);box-shadow:var(--shadow-card);padding:14px 16px;margin:14px 0;';
      statsEl.innerHTML='<div class="stats-head"><div class="stats-title">إحصاءات القراءة</div><div class="stats-lbl" id="stats-today-lbl"></div></div>'+
        '<div class="stats-grid">'+
        '<div class="stats-cell"><div class="stats-num" id="stats-a">٠</div><div class="stats-lbl">آية اليوم</div></div>'+
        '<div class="stats-cell"><div class="stats-num" id="stats-m">٠</div><div class="stats-lbl">دقائق اليوم</div></div>'+
        '<div class="stats-cell"><div class="stats-num" id="stats-streak">٠</div><div class="stats-lbl">يوم متواصل</div></div>'+
        '<div class="stats-cell"><div class="stats-num" id="stats-ta">٠</div><div class="stats-lbl">إجمالي الآيات</div></div>'+
        '<div class="stats-cell"><div class="stats-num" id="stats-tp">٠</div><div class="stats-lbl">إجمالي الصفحات</div></div>'+
        '<div class="stats-cell"><div class="stats-num" id="stats-td">٠</div><div class="stats-lbl">أيام قراءة</div></div>'+
        '</div><div class="stats-bars" id="stats-bars"></div><div class="stats-lbl" style="text-align:center;margin-top:6px;">آخر ٧ أيام — اليوم على اليسار</div>';
      const grid=statsEl.querySelector('.stats-grid');
      if(grid) grid.style.cssText='display:flex;flex-wrap:wrap;gap:8px;width:100%;';
      statsEl.querySelectorAll('.stats-cell').forEach(c=>{ c.style.cssText='flex:1 1 calc(33.333% - 8px);min-width:88px;box-sizing:border-box;background:var(--item-bg);border:1px solid var(--item-border);border-radius:12px;padding:10px 6px;text-align:center;'; });
      const bmHost=$('bm-list');
      const bmCard=bmHost?bmHost.closest('.card'):null;
      if(bmCard&&bmCard.parentElement) bmCard.parentElement.insertBefore(statsEl,bmCard); else host.appendChild(statsEl);
      refreshStatsCard();
    }
    function refreshStatsCard(){
      if(!statsEl) return;
      const o=stGet(), k=dkey(), t=o.days[k]||{a:0,p:0,s:0};
      let ta=0,tp=0,td=0;
      Object.keys(o.days).forEach(d=>{const v=o.days[d];ta+=(v.a||0);tp+=(v.p||0);if((v.a||0)>0||(v.p||0)>0||(v.s||0)>=60)td++;});
      const g=id=>$(id);
      const mins=(t.s>0)?Math.max(1,Math.round(t.s/60)):0;
      const pick=(n,f)=>f[n===1?'one':n===2?'two':(n>=3&&n<=10)?'few':'many'];
      const setCell=(numId,f,val,show)=>{
        const el=g(numId); if(!el) return;
        el.textContent=(val===2)?'':AR(val);
        const cell=el.closest('.stats-cell');
        if(cell){ const L=cell.querySelector('.stats-lbl'); if(L) L.textContent=pick(val,f); cell.style.display=show?'':'none'; }
      };
      const stk=streak(o);
      setCell('stats-a',{one:'آية اليوم',two:'آيتان اليوم',few:'آيات اليوم',many:'آية اليوم'},t.a||0,(t.a||0)>0);
      setCell('stats-m',{one:'دقيقة اليوم',two:'دقيقتان اليوم',few:'دقائق اليوم',many:'دقيقة اليوم'},mins,mins>0);
      setCell('stats-streak',{one:'يوم متواصل',two:'يومان متواصلان',few:'أيام متواصلة',many:'يوم متواصل'},stk,true);
      setCell('stats-ta',{one:'آية إجمالًا',two:'آيتان',few:'آيات',many:'آية'},ta,ta>0);
      setCell('stats-tp',{one:'صفحة',two:'صفحتان',few:'صفحات',many:'صفحة'},tp,tp>0);
      setCell('stats-td',{one:'يوم قراءة',two:'يومان قراءة',few:'أيام قراءة',many:'يوم قراءة'},td,td>0);
      const bars=$('stats-bars');
      if(bars){
        const days=[],max=1; const d=new Date();
        const DN=['أحد','اثن','ثلا','أرب','خمي','جمع','سبت'];
        for(let i=6;i>=0;i--){ const x=new Date(); x.setDate(d.getDate()-i); const kk=dkey(x); const v=o.days[kk]||{a:0,s:0}; days.push({k:kk,a:(v.a||0)+(v.p||0)*8+Math.round((v.s||0)/60),lbl:(i===0?'اليوم':DN[x.getDay()]),today:i===0}); }
        const mx=Math.max(1,...days.map(x=>x.a));
        bars.style.cssText='display:flex;flex-direction:row;align-items:flex-end;gap:6px;height:62px;width:100%;margin-top:14px;';
        bars.innerHTML=days.map(x=>'<div class="stats-bar'+(x.today?' is-today':'')+'" style="flex:1 1 0;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%;"><i style="display:block;width:100%;max-width:22px;border-radius:5px 5px 2px 2px;background:linear-gradient(180deg,var(--gold-light),var(--gold));height:'+Math.round(6+34*(x.a/mx))+'px;opacity:'+(x.a?0.95:0.25)+'"></i><span style="font-size:.58rem;color:'+(x.today?'var(--gold-text)':'var(--text-muted)')+';font-weight:'+(x.today?'800':'400')+';">'+x.lbl+'</span></div>').join('');
      }
    }
    const kb=$('page-khatma'); if(kb){ buildStatsCard(); }
    document.querySelectorAll('.nav-btn').forEach(b=>{ if(b.dataset.tab==='khatma') b.addEventListener('click',()=>{ setTimeout(refreshStatsCard,80); }); });

    /* ---------- 4) حزمة التفسير دون اتصال ---------- */
    function tfUrl(ed,s2,a){
      const info=(window.__tfList&&window.__tfList[ed])||{a:'ac'};
      return info.a==='qc' ? ('https://api.quran.com/api/v4/tafsirs/'+ed+'/by_ayah/'+s2+':'+a)
                           : ('https://api.alquran.cloud/v1/ayah/'+s2+':'+a+'/'+ed);
    }
    let counts=null;
    async function ayahCounts(){
      if(counts) return counts;
      try{ const t=JSON.parse(LS.getItem('noor_quran_text_v1')||'null'); if(t&&Object.keys(t).length===114){ counts={}; for(let i=1;i<=114;i++) counts[i]=t[i].length; return counts; } }catch(e){}
      try{
        const r=await fetch('https://api.alquran.cloud/v1/meta'); const j=await r.json();
        counts={}; (j.data.surahs.references||[]).forEach(x=>counts[x.number]=x.numberOfAyahs);
        return counts;
      }catch(e){ return null; }
    }
    function rangePairs(counts,val){
      const out=[];
      if(!counts) return out;
      if(val==='all'){ for(let i=1;i<=114;i++) for(let a=1;a<=counts[i];a++) out.push([i,a]); return out; }
      if(val[0]==='j'){
        const j=+val.slice(1); const st=JUZ[j-1]; const en=(j<30?JUZ[j]:[114,counts[114]]);
        for(let su=st[0]; su<=en[0]; su++){
          const a0=(su===st[0])?st[1]:1;
          const a1=(su===en[0])?en[1]:counts[su];
          for(let a=a0;a<=a1;a++) out.push([su,a]);
        }
        return out;
      }
      if(val[0]==='s'){ const su=+val.slice(1); for(let a=1;a<=counts[su];a++) out.push([su,a]); }
      return out;
    }
    let tfBusy=false, tfStop=false;
    function tfUI(){
      const ed=$('set-tf-ed'), rg=$('set-tf-range');
      const sec=document.createElement('section');
      sec.className='set-sec';
      let eds='';
      try{ const L=window.__tfList||{}; Object.keys(L).forEach(k=>{ eds+='<option value="'+k+'">'+((L[k]&&L[k].n)||k)+'</option>'; }); }catch(e){}
      if(!eds) eds='<option value="ar.muyassar">التفسير الميسّر</option>';
      let ranges='<option value="all">القرآن كاملًا (٦٢٣٦ آية)</option><optgroup label="جزء">';
      for(let j=1;j<=30;j++) ranges+='<option value="j'+j+'">الجزء '+AR(j)+'</option>';
      ranges+='</optgroup><optgroup label="سورة">';
      for(let i=1;i<=114;i++){ let nm=AR(i); try{ if(typeof SUWAR!=='undefined'&&SUWAR[i-1]) nm=SUWAR[i-1].name; }catch(e){} ranges+='<option value="s'+i+'">سورة '+nm+'</option>'; }
      ranges+='</optgroup>';
      sec.innerHTML='<h4 class="set-h">التفسير دون اتصال</h4><div class="set-card">'+
        '<div class="settings-row"><span>الطبعة</span><select id="set-tf-ed" class="set-select" aria-label="طبعة التفسير">'+eds+'</select></div>'+
        '<div class="settings-row"><span>النطاق</span><select id="set-tf-range" class="set-select" aria-label="نطاق التحميل">'+ranges+'</select></div>'+
        '<div class="set-note" id="set-tf-state">جارٍ التحقق…</div>'+
        '<div class="set-bar"><i id="set-tf-bar"></i></div>'+
        '<div class="set-note" id="set-tf-txt"></div>'+
        '<button id="set-tf-start" class="btn-gold">تحميل التفسير للاستخدام دون اتصال</button>'+
        '<button id="set-tf-stop" class="btn-ghost hidden">إيقاف التحميل</button>'+
        '<button id="set-tf-del" class="btn-ghost danger">حذف التفاسير المحمّلة</button>'+
        '</div>';
      const host=document.querySelector('.settings-body');
      const anchor=$('set-backup-export');
      const before=anchor?anchor.closest('.set-sec'):null;
      if(host&&before) host.insertBefore(sec,before); else if(host) host.appendChild(sec);

      const bar=$('set-tf-bar'), txt=$('set-tf-txt'), state=$('set-tf-state');
      const prog=(p,l)=>{ if(bar)bar.style.width=Math.round(p*100)+'%'; if(l&&txt)txt.textContent=l; };
      const fmt=b=>b>=1048576?(b/1048576).toFixed(1)+' م.ب':Math.max(1,Math.round(b/1024))+' ك.ب';
      async function refresh(){
        try{
          const c=await caches.open(TFC); const ks=await c.keys();
          if(state) state.textContent=ks.length?('محفوظ دون اتصال: '+ks.length+' تفسير آية'):'لم يُحمَّل تفسير بعد — ما تفتحه من تفسير يُحفظ تلقائيًا';
        }catch(e){ if(state) state.textContent='التخزين دون اتصال غير متاح في هذا المتصفح'; }
      }
      refresh();
      $('set-tf-start').onclick=async()=>{
        if(tfBusy) return;
        const ed=$('set-tf-ed').value, val=$('set-tf-range').value;
        const c0=await ayahCounts();
        if(!c0){ toast('تعذّر قراءة عدد الآيات — تحقق من الاتصال'); return; }
        const pairs=rangePairs(c0,val);
        if(!pairs.length){ toast('النطاق غير صالح'); return; }
        if(pairs.length>1500 && !confirm('سيتم تحميل '+pairs.length+' آية تفسير. قد يستغرق دقائق ويستهلك بيانات. المتابعة؟')) return;
        tfBusy=true; tfStop=false;
        $('set-tf-start').disabled=true; $('set-tf-stop').classList.remove('hidden');
        let done=0, bytes=0, fail=0;
        try{
          const c=await caches.open(TFC);
          const workers=4; let idx=0;
          const work=async()=>{
            while(!tfStop){
              const i=idx++; if(i>=pairs.length) return;
              const pr=pairs[i]; const url=tfUrl(ed,pr[0],pr[1]);
              try{
                const hit=await c.match(url);
                if(!hit){ const r=await fetch(url); if(r.ok){ const t=await r.clone().text(); bytes+=t.length; await c.put(url,r.clone()); } else fail++; }
                else bytes+=0;
              }catch(e){ fail++; }
              done++;
              if(done%5===0||done===pairs.length) prog(done/pairs.length,'حفظ '+done+' من '+pairs.length+' — '+fmt(bytes));
            }
          };
          await Promise.all(Array.from({length:workers},work));
          prog(1, tfStop?('أُوقف عند '+done+' من '+pairs.length):('اكتمل: '+done+' تفسير — '+fmt(bytes)));
          set('noor_tafsir_pack',{ed:ed,at:Date.now(),n:done});
          try{ const m=JSON.parse(LS.getItem('noor_tafsir_dates')||'{}'); m[ed]=Date.now(); LS.setItem('noor_tafsir_dates',JSON.stringify(m)); }catch(e){}
          toast(tfStop?'أُوقف التحميل':'تم تحميل التفسير للاستخدام دون اتصال');
        }catch(e){ prog(0,'تعذّر التحميل: '+(e&&e.message||'خطأ')); }
        finally{ tfBusy=false; $('set-tf-start').disabled=false; $('set-tf-stop').classList.add('hidden'); refresh(); if(window.__storedPoke) window.__storedPoke(); }
      };
      $('set-tf-stop').onclick=()=>{ tfStop=true; toast('جارٍ الإيقاف…'); };
      $('set-tf-del').onclick=async()=>{
        if(!confirm('حذف كل التفاسير المحمّلة من هذا الجهاز؟')) return;
        try{ await caches.delete(TFC); }catch(e){}
        try{ LS.removeItem('noor_tafsir_pack'); }catch(e){}
        try{ LS.removeItem('noor_tafsir_dates'); }catch(e){}
        prog(0,''); if(txt) txt.textContent=''; refresh(); if(window.__storedPoke) window.__storedPoke(); toast('تم حذف التفاسير المحمّلة');
      };
    }
    tfUI();

    /* ---------- 5) وصولية ---------- */
    const tEl=$('toast');
    if(tEl){ tEl.setAttribute('role','status'); tEl.setAttribute('aria-live','polite'); }
    if(!document.querySelector('.skip-link')){
      const sk=document.createElement('a');
      sk.className='skip-link'; sk.href='#page-home'; sk.textContent='تخطَّ إلى المحتوى';
      document.body.insertBefore(sk,document.body.firstChild);
    }
    document.querySelectorAll('.icon-btn:not([aria-label])').forEach(b=>{ if(b.title) b.setAttribute('aria-label',b.title); });
  })();
