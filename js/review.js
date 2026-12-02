  /* ══════════ v13: مراجعة الحفظ بالتكرار المتباعد (محفوظة على الجهاز) ══════════ */
  (function(){
    const $=id=>document.getElementById(id);
    const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
    const say=m=>{ try{ if(typeof toast==='function') say(m); else if(typeof showToast==='function') showToast(m); }catch(e){} };
    const KEY='noor_srs_v1';
    const _dn=x=>x.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/\u0671/g,'\u0627');
    const B4=['\u0628\u0633\u0645','\u0627\u0644\u0644\u0647','\u0627\u0644\u0631\u062D\u0645\u0646','\u0627\u0644\u0631\u062D\u064A\u0645'];
    function stripB(t,s,a){ if(a!==1||s===1||!t) return t; const w=t.split(/\s+/); if(w.length>4&&B4.every((x,i)=>_dn(w[i])===x)) return w.slice(4).join(' '); return t; }
    const DAYS=[0,1,3,7,16,35,75];
    const MAXQ=15;
    function load(){ try{ const d=JSON.parse(localStorage.getItem(KEY)||'null'); if(d&&d.items) return d; }catch(e){} return {items:{},done:{}}; }
    function save(){ try{ localStorage.setItem(KEY,JSON.stringify(db)); }catch(e){ say('تعذر الحفظ على الجهاز'); } }
    let db=load();
    const now=()=>Date.now();
    const tk=()=>new Date().toDateString();
    const kid=(s,a)=>s+':'+a;
    const dueList=()=>Object.values(db.items).filter(x=>x.due<=now()).sort((x,y)=>x.due-y.due);
    function counts(){ const all=Object.values(db.items), t=now();
      return {all:all.length, due:all.filter(x=>x.due<=t).length, learned:all.filter(x=>x.box>=3).length}; }
    function add(s,a){
      const id=kid(s,a); if(db.items[id]) return false;
      db.items[id]={s,a,box:0,due:now(),seen:0,lapses:0}; save(); return true;
    }
    window.__srsAdd=(s,a)=>add(s,a);
    function render(){
      const b=$('srs-body'); if(!b) return;
      const c=counts(), doneToday=(db.done&&db.done[tk()])||0;
      let h='';
      if(!c.all) h='<div class="srs-empty">أضف آيات لمراجعتها بالتكرار المتباعد: تُعرض عليك على فترات متزايدة (يوم، ٣ أيام، أسبوع…) حتى تثبت. كل شيء يُحفظ على جهازك.</div>';
      else h='<div class="srs-stats"><div class="srs-stat"><b>'+AR(c.due)+'</b><span>مستحقة الآن</span></div><div class="srs-stat"><b>'+AR(c.all)+'</b><span>إجمالي الآيات</span></div><div class="srs-stat"><b>'+AR(c.learned)+'</b><span>ثابتة</span></div><div class="srs-stat"><b>'+AR(doneToday)+'</b><span>راجعتها اليوم</span></div></div>';
      h+='<div class="srs-add"><select id="srs-s" aria-label="السورة"></select><input type="number" id="srs-a1" min="1" max="286" placeholder="من آية" aria-label="من آية"><input type="number" id="srs-a2" min="1" max="286" placeholder="إلى آية" aria-label="إلى آية"><button class="btn-ghost" id="srs-addbtn" type="button">أضف</button></div>';
      h+='<div class="srs-row">'+(c.due?'<button class="btn-gold" id="srs-start" type="button">ابدأ المراجعة ('+AR(c.due)+')</button>':'<span class="srs-empty" style="padding:0">لا شيء مستحق الآن — عُد غداً أو أضف آيات جديدة.</span>')+(c.all?'<button class="btn-ghost" id="srs-clear" type="button">حذف الكل</button>':'')+'</div>';
      b.innerHTML=h;
      const sel=$('srs-s');
      for(let i=1;i<=114;i++){ const o=document.createElement('option'); o.value=i; o.textContent=AR(i)+'. '+SUWAR[i-1].name; sel.appendChild(o); }
      $('srs-addbtn').onclick=()=>{
        const s=+sel.value, a1=Math.max(1,+$('srs-a1').value||1), a2=Math.max(a1,+$('srs-a2').value||a1);
        if(a2-a1>49){ say('أضف ٥٠ آية كحد أقصى في المرة'); return; }
        let n=0; for(let a=a1;a<=a2;a++) if(add(s,a)) n++;
        render(); say(n?'أُضيفت '+AR(n)+' آية للمراجعة':'هذه الآيات مضافة بالفعل');
      };
      const st=$('srs-start'); if(st) st.onclick=start;
      const cl=$('srs-clear'); if(cl) cl.onclick=()=>{ if(confirm('حذف كل آيات المراجعة؟')){ db={items:{},done:db.done||{}}; save(); render(); } };
    }
    let q=[], idx=0, sess={good:0,near:0,again:0}, again=new Set();
    function start(){
      q=dueList().slice(0,MAXQ); idx=0; sess={good:0,near:0,again:0}; again=new Set();
      if(!q.length){ say('لا آيات مستحقة الآن'); return; }
      const el=$('srs'); el.classList.add('open'); el.setAttribute('aria-hidden','false');
      show();
    }
    async function show(){
      const it=q[idx]; if(!it) return finish();
      $('srs-progress').textContent=AR(idx+1)+' / '+AR(q.length);
      $('srs-title').textContent='سورة '+SUWAR[it.s-1].name+' — الآية '+AR(it.a);
      const tx=$('srs-txt'); tx.classList.add('hidden'); tx.textContent='…';
      $('srs-show').style.display='';
      $('srs-cap').classList.remove('off');
      $('srs-btns').classList.add('hidden');
      try{ const all=await ensureQuranText(); tx.textContent=stripB((all[it.s]&&all[it.s][it.a-1])||'',it.s,it.a); }
      catch(e){ tx.textContent='(تعذر تحميل نص الآية — تحقق من الاتصال)'; }
    }
    function reveal(){ $('srs-txt').classList.remove('hidden'); $('srs-show').style.display='none'; $('srs-btns').classList.remove('hidden'); $('srs-cap').classList.add('off'); }
    function grade(g){
      const it=q[idx]; if(!it) return;
      const d=db.items[kid(it.s,it.a)];
      if(d){
        d.seen=(d.seen||0)+1;
        if(g==='good'){ d.box=Math.min(DAYS.length-1,(d.box||0)+1); d.due=now()+DAYS[d.box]*86400000; sess.good++; }
        else if(g==='near'){ d.due=now()+86400000; sess.near++; }
        else { d.box=Math.max(0,(d.box||0)-1); d.lapses=(d.lapses||0)+1; d.due=now(); sess.again++;
               const id=kid(it.s,it.a); if(!again.has(id)){ again.add(id); q.push(it); } }
      }
      db.done=db.done||{}; const t=tk(); db.done[t]=(db.done[t]||0)+1;
      save(); idx++;
      if(idx>=q.length) return finish();
      show();
    }
    function finish(){
      const el=$('srs'); el.classList.remove('open'); el.setAttribute('aria-hidden','true');
      if(sess.good+sess.near+sess.again) say('انتهت الجلسة: '+AR(sess.good)+' أتقنتها، '+AR(sess.near)+' قريبة، '+AR(sess.again)+' نسيتها');
      render();
    }
    $('srs-close').onclick=finish;
    $('srs-reset').onclick=start;
    $('srs-show').onclick=reveal;
    $('srs-good').onclick=()=>grade('good');
    $('srs-near').onclick=()=>grade('near');
    $('srs-again').onclick=()=>grade('again');
    $('srs-txt').onclick=()=>{ if($('srs-txt').classList.contains('hidden')) reveal(); };
    document.addEventListener('keydown',e=>{
      if(!$('srs').classList.contains('open')) return;
      if(e.key==='Escape'){ e.preventDefault(); finish(); }
      else if(e.key===' '||e.key==='Enter'){ e.preventDefault(); if($('srs-txt').classList.contains('hidden')) reveal(); }
      else if(e.key==='1') grade('again'); else if(e.key==='2') grade('near'); else if(e.key==='3') grade('good');
    });
    render();
    window.__srsRefresh=render;
  })();
  