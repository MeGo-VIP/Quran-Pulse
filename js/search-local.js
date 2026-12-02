  /* ══════════ v17: بحث محلي بلا تشكيل ولا إنترنت ══════════ */
  (function(){
    const STRIP=/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
    const norm=t=>String(t).replace(STRIP,'')
      .replace(/[\u0627\u0623\u0625\u0622\u0671\u0670]/g,'')
      .replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647')
      .replace(/\u0624/g,'\u0648').replace(/\u0626/g,'\u064A').replace(/\u0621/g,'')
      .replace(/\s+/g,' ').trim();
    window.__localSearch=async function(qs){
      const q=norm(qs).trim();
      if(q.length<2) return null;
      let all=null;
      try{ all=(typeof state!=='undefined'&&state.quranText)?state.quranText:null; }catch(e){}
      if(!all){
        try{ const c=JSON.parse(localStorage.getItem('noor_quran_text_v1')||'null'); if(c&&Object.keys(c).length===114) all=c; }catch(e){}
      }
      if(!all){
        try{
          const r=await fetch('https://api.alquran.cloud/v1/quran/quran-uthmani');
          if(!r.ok) throw 0;
          const j=await r.json(); all={};
          j.data.surahs.forEach(x=>{ all[x.number]=x.ayahs.map(a=>a.text); });
          try{ localStorage.setItem('noor_quran_text_v1',JSON.stringify(all)); }catch(e){}
        }catch(e){ all=null; }
      }
      if(!all) return null;
      const matches=[]; let count=0;
      for(let s=1;s<=114;s++){
        const arr=all[s]; if(!arr) continue;
        for(let a=1;a<=arr.length;a++){
          if(norm(arr[a-1]).indexOf(q)>=0){
            count++;
            if(matches.length<200){
              matches.push({ text:arr[a-1], numberInSurah:a, surah:{ number:s, name:(typeof SUWAR!=='undefined'&&SUWAR[s-1])?('سُورَةُ '+SUWAR[s-1].name):('سورة '+s) } });
            }
          }
        }
      }
      return { data:{ count:count, matches:matches } };
    };
  })();
