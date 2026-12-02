  /* ══════════ v14: استماع/مصحف/مشاركة آية اليوم كصورة ══════════ */
  (function(){
    const $=id=>document.getElementById(id);
    const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
    const say=m=>{ try{ if(typeof toast==='function') toast(m); else if(typeof showToast==='function') showToast(m); }catch(e){} };
    const ad=()=>window.__ayahDay||null;
    function wrap(x, txt, maxW){
      const words=String(txt||'').split(/\s+/), lines=[]; let line='';
      for(const w of words){ const test=line?line+' '+w:w; if(x.measureText(test).width>maxW&&line){ lines.push(line); line=w; } else line=test; }
      if(line) lines.push(line);
      return lines;
    }
    async function makeImage(){
      const c0=ad(); if(!c0||!c0.text) return null;
      try{ await document.fonts.load('700 60px "Amiri Quran"'); await document.fonts.load('700 34px "Amiri"'); }catch(e){}
      const S=1080, c=document.createElement('canvas'); c.width=S; c.height=S;
      const x=c.getContext('2d');
      const g=x.createLinearGradient(0,0,S,S); g.addColorStop(0,'#fdf8ea'); g.addColorStop(1,'#eee0bc');
      x.fillStyle=g; x.fillRect(0,0,S,S);
      x.strokeStyle='#b8860b'; x.lineWidth=5; x.strokeRect(46,46,S-92,S-92);
      x.strokeStyle='rgba(184,134,11,.4)'; x.lineWidth=1.5; x.strokeRect(64,64,S-128,S-128);
      x.textAlign='center'; x.direction='rtl';
      x.fillStyle='#8a6508'; x.font='700 32px "Amiri", serif';
      x.fillText('آية اليوم', S/2, 148);
      x.beginPath(); x.moveTo(S/2-70,176); x.lineTo(S/2+70,176); x.strokeStyle='rgba(184,134,11,.6)'; x.lineWidth=2; x.stroke();
      let fs=62, lines=[], lh=0, total=0;
      for(; fs>=30; fs-=4){
        x.font='700 '+fs+'px "Amiri Quran", "Amiri", serif';
        lines=wrap(x, c0.text, S-260); lh=Math.round(fs*1.85); total=lines.length*lh;
        if(total<=690) break;
      }
      x.fillStyle='#2a1d0c';
      let y=S/2-total/2+fs;
      for(const L of lines){ x.fillText(L, S/2, y); y+=lh; }
      x.fillStyle='#8a6508'; x.font='700 30px "Amiri", serif';
      x.fillText(String(c0.src||'').replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]), S/2, S-200);
      x.fillStyle='rgba(138,101,8,.7)'; x.font='700 26px "Amiri", serif';
      x.fillText('نور الإيمان — القرآن الكريم', S/2, S-140);
      return c.toDataURL('image/png');
    }
    async function share(){
      const url=await makeImage(); if(!url){ say('انتظر تحميل آية اليوم'); return; }
      window.__lastAyahImage=url;
      try{
        const blob=await (await fetch(url)).blob();
        const file=new File([blob],'ayah.png',{type:'image/png'});
        if(navigator.canShare && navigator.canShare({files:[file]})){ await navigator.share({files:[file],text:'آية اليوم — نور الإيمان'}); return; }
      }catch(e){}
      const c0=ad();
      const a=document.createElement('a'); a.href=url; a.download='ayah-'+(c0?c0.s+'-'+c0.a:'day')+'.png';
      document.body.appendChild(a); a.click(); a.remove();
      say('تم إنشاء الصورة — احفظها من التنزيلات');
    }
    const L=$('ad-listen'), M=$('ad-mushaf'), S=$('ad-share');
    if(L) L.onclick=()=>{ const c=ad(); if(!c) return; try{ jumpToAyah(c.s,c.a,true); }catch(e){ say('تعذر التشغيل'); } };
    if(M) M.onclick=()=>{ const c=ad(); if(!c) return; try{ openMushaf(window.mkPageOf?window.mkPageOf(c.s,c.a):undefined); }catch(e){} };
    if(S) S.onclick=()=>{ S.disabled=true; share().catch(()=>say('تعذر إنشاء الصورة')).then(()=>{ S.disabled=false; }); };
    window.__shareAyah=share;
  })();
  