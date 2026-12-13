/* DCT Cinema Wrapped 2026: local, read-only recap */
(function installWrapped(stats) {
  'use strict';
  const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money=v=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(v);
  const day=()=>{const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const f=k=>p.find(v=>v.type===k).value;return f('year')+'-'+f('month')+'-'+f('day')};
  const label=d=>new Date(d+'T00:00:00Z').toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
  const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const css=`.dct-wrapped-link,.dct-wrapped{box-sizing:border-box;color:#fff!important;background:radial-gradient(ellipse at 95% 100%,#553292 0%,transparent 63%),linear-gradient(145deg,#151629,#080811);border:1px solid #a997ed55;border-radius:24px;overflow:hidden;text-align:left}.dct-wrapped-link{display:block;width:100%;padding:20px;margin:0 0 14px;position:relative}.dct-wrapped-link small,.dct-wrapped .dw-kicker{color:#d3c1ff!important;font-size:10px;font-weight:800;letter-spacing:2px;text-transform:uppercase}.dct-wrapped-link strong{display:block;font-size:32px;letter-spacing:-1.6px;line-height:1.1;margin:10px 0}.dct-wrapped-link span{font-size:12px;color:#efebff}.dct-wrapped-link b{display:block;margin-top:15px;font-size:12px;color:#fff}.dct-wrapped{--dw-accent:#7045aa;display:flex;flex-direction:column;position:relative;isolation:isolate;min-height:min(640px,78dvh);padding:20px 18px;background:radial-gradient(ellipse at 100% 85%,var(--dw-accent),transparent 72%),linear-gradient(145deg,#17182d,#080811);transition:background .35s}.dct-wrapped *{box-sizing:border-box}.dct-wrapped:before{content:'';position:absolute;z-index:-1;right:-170px;top:100px;width:400px;height:400px;border:1px solid #ffffff20;border-radius:50%;box-shadow:inset 0 0 0 22px #ffffff08,inset 0 0 0 65px #ffffff06,0 0 80px #ad8aff20;pointer-events:none}.dct-wrapped .dw-progress{display:flex;gap:4px;margin-bottom:16px}.dct-wrapped .dw-progress i{height:3px;flex:1;border-radius:8px;background:#ffffff35}.dct-wrapped .dw-progress i.on{background:white}.dct-wrapped .dw-top,.dct-wrapped .dw-controls{display:flex;align-items:center;justify-content:space-between;gap:8px}.dct-wrapped .dw-top{font-size:10px;letter-spacing:2px;font-weight:800}.dct-wrapped .dw-status{font-size:9px;letter-spacing:.5px;border:1px solid #ffffff50;padding:5px 8px;border-radius:50px}.dct-wrapped .dw-scene{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:360px;padding:28px 4px 20px;overflow-wrap:anywhere}.dct-wrapped .dw-enter{animation:dw-in .5s cubic-bezier(.2,.75,.3,1) both}@keyframes dw-in{from{opacity:0;transform:translateY(18px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}.dct-wrapped .dw-big{font-size:clamp(49px,15vw,86px)!important;line-height:1.02;font-weight:900;letter-spacing:-.075em;margin:12px 0;background:linear-gradient(145deg,#fff 15%,#d9c4ff 70%,#9fb4ff);background-clip:text;-webkit-background-clip:text;color:transparent}.dct-wrapped .dw-money{font-size:clamp(36px,11vw,65px)!important}.dct-wrapped h2{font-size:clamp(28px,8vw,43px)!important;line-height:1.06!important;font-weight:850!important;letter-spacing:-1.5px!important;color:#fff!important;margin:9px 0 13px!important;text-transform:none!important}.dct-wrapped p{color:#f2eeff!important;font-size:13px!important;line-height:1.5!important;margin:7px 0!important}.dct-wrapped .dw-sub{font-size:10px!important;color:#d4cced!important;line-height:1.5}.dct-wrapped .dw-glass{padding:13px 15px;margin:9px 0;border-radius:16px;border:1px solid #ffffff30;background:#ffffff12;backdrop-filter:blur(12px)}.dct-wrapped .dw-glass b{display:block;font-size:20px;line-height:1.2;color:#fff}.dct-wrapped .dw-glass small{color:#ddd4fa;font-size:10px}.dct-wrapped button{border:1px solid #ffffff50!important;background:#ffffff15!important;color:#fff!important;border-radius:100px!important;min-height:40px;padding:8px 14px;font-size:12px;font-weight:700;cursor:pointer}.dct-wrapped button.dw-next{background:#f3edff!important;color:#201936!important}.dct-wrapped button:disabled{opacity:.35}.dct-wrapped .dw-count{font-size:10px;letter-spacing:1px;color:#dfd8f6}.dct-wrapped .dw-bar{display:flex;align-items:center;gap:8px;margin:9px 0;font-size:11px;color:#fff}.dct-wrapped .dw-bar span{flex:0 0 86px;overflow-wrap:anywhere}.dct-wrapped .dw-track{flex:1;min-width:25px;background:#ffffff20;height:8px;border-radius:10px;overflow:hidden}.dct-wrapped .dw-track i{display:block;height:100%;background:linear-gradient(90deg,#a487ff,#eee2ff);border-radius:10px}.dct-wrapped .dw-posters{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:16px 0}.dct-wrapped .dw-poster{aspect-ratio:2/3;background:#302545;border:1px solid #ffffff40;border-radius:12px;overflow:hidden;position:relative;display:flex;align-items:end;padding:8px;font-size:11px;font-weight:700;color:#fff}.dct-wrapped .dw-poster img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.dct-wrapped .dw-poster span{z-index:1;text-shadow:0 2px 6px #000;background:#0008;padding:4px;border-radius:5px}.dct-wrapped .dw-months{display:grid;grid-template-columns:repeat(6,1fr);gap:7px;margin:12px 0}.dct-wrapped .dw-months div{background:#ffffff12;border:1px solid #ffffff20;padding:8px 2px;text-align:center;border-radius:8px;font-size:10px}.dct-wrapped .dw-months b{display:block;font-size:17px}.dct-wrapped .dw-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.dct-wrapped .dw-note{font-size:10px;color:#d4cced;margin-top:14px;line-height:1.5}.dct-wrapped .dw-exit{margin-top:10px}.dct-wrapped .dw-share-status{font-size:11px;color:#f0e6ff;margin-top:8px}@media(prefers-reduced-motion:reduce){.dct-wrapped,.dct-wrapped .dw-enter{animation:none;transition:none}}`;
  const style=document.createElement('style');style.id='dct-wrapped-style';style.textContent=css;document.head.appendChild(style);
  function topNames(a){if(!a.length)return 'Not recorded';return a.filter(v=>v.count===a[0].count).map(v=>v.name).join(' · ')}
  function metric(a,b){return '<div class="dw-glass"><small>'+E(a)+'</small><b>'+E(b)+'</b></div>'}
  function bars(a){return a.slice(0,5).map(v=>'<div class="dw-bar"><span>'+E(v.name)+'</span><div class="dw-track"><i style="width:'+Math.round(v.count/a[0].count*100)+'%"></i></div><b>'+v.count+'</b></div>').join('')}
  function poster(m){let src=String(m.img||m.poster||m.poster_path||'');if(/^\/(?!\/)/.test(src))src='https://image.tmdb.org/t/p/w342'+src;if(!/^https?:\/\//i.test(src)&&!/^data:image\/(?:png|jpeg|webp);base64,/i.test(src))src='';return '<div class="dw-poster">'+(src?'<img src="'+E(src)+'" alt="" loading="lazy">':'')+'<span>'+E(m.title)+'</span></div>'}
  function slides(s){
    const n=s.records.length, max=Math.max(...s.months), busy=max?s.months.map((v,i)=>v===max?months[i]:null).filter(Boolean).join(' · '):'No visits';
    const top=s.best.length?Number(s.best[0].rating):0, highest=s.best.filter(m=>Number(m.rating)===top);
    const personality=n===0?'Your story starts here':s.formats.length&&s.formats[0].count>n/2&&/imax|4dx|3d/i.test(s.formats[0].name)?'The Immersion Seeker':s.titles.some(x=>x.count>=3)?'The Encore Enthusiast':s.cinemas.length>=4?'The Cinema Explorer':'The Big Screen Devotee';
    const scene=(k,body,bg)=>({k,body,bg});
    return [
      scene('A year on the big screen','<div class="dw-big">2026.</div><h2>Your year.<br>Your cinema.</h2><p>Every film. Every ticket. Every memory.</p><p class="dw-sub">'+(s.preview?'Preview through ':'Recap through ')+E(label(s.cutoff))+'. '+(s.preview?'Full Wrapped unlocks 30 December.':'Your diary remains live through 31 December.')+'</p>','#62409a'),
      scene('Your cinema journey','<div class="dw-big">'+n+'</div><h2>Times the lights went down.</h2>'+metric('Unique recorded titles',s.titles.length)+'<p>'+E(n?'Every screening tells a story.':'Add your watched screenings to begin.')+'</p>','#5930aa'),
      scene('Beyond the screen','<h2>'+E(topNames(s.formats))+'</h2><p>Most logged viewing format'+(s.formats.length&&s.formats.filter(v=>v.count===s.formats[0].count).length>1?'s (tie)':'')+'.</p>'+bars(s.formats)+'<p class="dw-sub">Format counts use recorded ticket labels.</p>','#175a82'),
      scene('Your second home','<h2>'+E(topNames(s.cinemas))+'</h2>'+metric('Visits per leading cinema',s.cinemas[0]?.count??0)+bars(s.cinemas),'#843968'),
      scene('The masterpieces','<div class="dw-big">'+s.masterpieces.length+'</div><h2>More than just movies.</h2><div class="dw-posters">'+s.masterpieces.slice(0,6).map(poster).join('')+'</div><p>'+E(s.masterpieces.length?'Your personally marked masterpiece titles.':'No masterpieces marked yet.')+'</p>','#8a5429'),
      scene('On repeat','<h2>'+E(s.titles[0]?.count>1?topNames(s.titles):'No repeat screenings')+'</h2>'+(s.titles[0]?.count>1?metric('Visits per most rewatched title',s.titles[0].count)+bars(s.titles.filter(v=>v.count>1)):'<p>Every recorded title has been watched once.</p>'),'#754b92'),
      scene('Your biggest month','<h2>'+E(busy)+'</h2>'+metric('Peak monthly visits',max)+'<div class="dw-months">'+s.months.map((v,i)=>'<div><b>'+v+'</b>'+months[i]+'</div>').join('')+'</div>','#275877'),
      scene('Your personal taste','<h2>'+E(topNames(s.genres))+'</h2>'+bars(s.genres)+metric('Highest recorded diary rating',top?top.toFixed(1)+'/5':'Not rated')+(top?'<p>'+E(Array.from(new Set(highest.map(m=>m.title))).slice(0,5).join(' · '))+'</p>':''),'#594b9e'),
      scene('The price of passion','<div class="dw-big dw-money">'+E(s.paidCount?money(s.paid):'—')+'</div><h2>Worth every big-screen moment.</h2>'+metric('Recorded ticket savings',s.savedCount?money(s.saved):'Not recorded')+metric('Average paid per priced visit',s.paidCount?money(s.avg):'Not recorded')+'<p class="dw-sub">Prices recorded for '+s.paidCount+'/'+n+' visits; savings for '+s.savedCount+'/'+n+'.</p>','#216d60'),
      scene('Cinema memories','<div class="dw-big">'+s.memories+'</div><h2>Some films end.<br>The memories stay.</h2>'+metric('Personal reviews written',s.reviews)+'<p>From your saved cinema diary.</p>','#654877'),
      scene('Your cinema personality','<div class="dw-big">◉</div><h2>'+E(personality)+'</h2><p>A playful title based on your logged cinema habits, not a measured personality trait.</p>','#633ca4'),
      scene('That’s a wrap','<h2>See you at the movies.</h2>'+metric('2026 '+(s.preview?'preview':'Wrapped'),n+' visits · '+s.masterpieces.length+' masterpieces')+metric('Recorded spending',s.paidCount?money(s.paid):'Not recorded')+'<p>'+E(s.preview?'The full story unlocks 30 December.':'The credits roll. The story continues in 2027.')+'</p><div class="dw-actions"><button type="button" data-dw-download>Save story card</button><button type="button" data-dw-share>Share summary</button></div><div class="dw-share-status" role="status"></div>','#805328')
    ];
  }
  let model=null;
  window.dctWrappedHomeCard=function(){const preview=day()<'2026-12-30';return '<button type="button" class="dct-wrapped-link" data-ed-route="yearbook"><small>'+ (preview?'EARLY ACCESS · 30 DECEMBER':'YOUR YEAR ON THE BIG SCREEN')+'</small><strong>Cinema Wrapped<br>2026.</strong><span>Every film. Every memory.</span><b>'+(preview?'Watch your preview':'Watch your Wrapped')+'　▶</b></button>'};
  window.dctWrappedPage=function(rows,deleted){model=stats(rows,deleted,day());return '<section class="dct-wrapped" id="dct-wrapped" aria-label="Cinema Wrapped 2026"><div class="dw-progress"></div><div class="dw-top"><span>◉ DCT CINEMA</span><span class="dw-status">'+(model.preview?'LIVE PREVIEW':'2026 WRAPPED')+'</span></div><div class="dw-scene" aria-live="polite"></div><div class="dw-controls"><button type="button" data-dw-prev>‹ Back</button><span class="dw-count"></span><button type="button" class="dw-next" data-dw-next>Begin ›</button></div><div class="dw-note">Diary through '+E(label(model.cutoff))+'. '+model.excluded.imported+' imported release-date entries, '+model.excluded.future+' future entries and '+model.excluded.duplicate+' repeated IDs excluded. No movie records changed.</div><button class="dw-exit" type="button" data-ed-route="home">Return home</button></section>'};
  window.dctWrappedBind=function(){
    const root=document.getElementById('dct-wrapped'),s=model;if(!root||!s)return;
    const a=slides(s);let i=0,x=0,y=0;
    const scene=root.querySelector('.dw-scene'),prev=root.querySelector('[data-dw-prev]'),next=root.querySelector('[data-dw-next]');
    function show(){const v=a[i];root.style.setProperty('--dw-accent',v.bg);root.querySelector('.dw-progress').innerHTML=a.map((_,n)=>'<i class="'+(n<=i?'on':'')+'"></i>').join('');scene.innerHTML='<div class="dw-enter"><div class="dw-kicker">'+E(v.k)+'</div>'+v.body+'</div>';scene.querySelectorAll('img').forEach(im=>im.addEventListener('error',()=>im.remove(),{once:true}));root.querySelector('.dw-count').textContent=String(i+1).padStart(2,'0')+' / '+a.length;prev.disabled=i===0;next.textContent=i===a.length-1?'Replay ↻':i===0?'Begin ›':'Next ›'}
    function go(n){i=Math.max(0,Math.min(a.length-1,n));show()}
    prev.onclick=()=>go(i-1);next.onclick=()=>go(i===a.length-1?0:i+1);
    scene.addEventListener('touchstart',e=>{x=e.changedTouches[0].clientX;y=e.changedTouches[0].clientY},{passive:true});scene.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))go(i+(dx<0?1:-1))},{passive:true});
    root.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(i-1);if(e.key==='ArrowRight')go(i+1)});
    const summary=()=>`DCT Cinema Wrapped 2026${s.preview?' • Preview':''}\nThrough ${label(s.cutoff)}\n${s.records.length} cinema visits • ${s.titles.length} unique titles • ${s.masterpieces.length} masterpieces`;
    root.addEventListener('click',async e=>{
      const b=e.target.closest('[data-dw-download],[data-dw-share]');if(!b)return;
      const status=root.querySelector('.dw-share-status');
      try{
        if(b.hasAttribute('data-dw-share')){
          if(navigator.share)await navigator.share({title:'DCT Cinema Wrapped 2026',text:summary()});
          else if(navigator.clipboard){await navigator.clipboard.writeText(summary());status.textContent='Summary copied.'}
          else status.textContent=summary();
        }else{
          const c=document.createElement('canvas');c.width=1080;c.height=1920;const ctx=c.getContext('2d');if(!ctx)throw Error('Canvas unavailable');
          const grad=ctx.createLinearGradient(0,0,1080,1920);grad.addColorStop(0,'#101225');grad.addColorStop(1,'#563186');ctx.fillStyle=grad;ctx.fillRect(0,0,1080,1920);ctx.fillStyle='#ffffff';ctx.font='bold 42px sans-serif';ctx.fillText('DCT CINEMA  /  '+(s.preview?'PREVIEW':'WRAPPED'),90,155);ctx.font='900 230px sans-serif';ctx.fillText('2026.',72,485);ctx.font='bold 66px sans-serif';ctx.fillText('Your year. Your cinema.',90,620);ctx.font='900 220px sans-serif';ctx.fillText(String(s.records.length),80,1000);ctx.font='bold 45px sans-serif';ctx.fillText('THEATRICAL VISITS',90,1080);ctx.font='bold 54px sans-serif';ctx.fillText(s.titles.length+' unique films',90,1320);ctx.fillText(s.masterpieces.length+' masterpieces',90,1430);ctx.font='36px sans-serif';ctx.fillText('Through '+label(s.cutoff),90,1640);ctx.fillText('Every film. Every memory.',90,1780);
          c.toBlob(blob=>{if(!blob){status.textContent='Unable to create image.';return}const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='DCT-Cinema-Wrapped-2026'+(s.preview?'-preview':'')+'.png';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),10000);status.textContent='Story card created.'},'image/png');
        }
      }catch(err){if(err?.name!=='AbortError'&&status)status.textContent='Sharing is unavailable on this device.'}
    });show()
  };
})(function wrappedStats(rows, deleted, day) {
  const clean = v => String(v ?? '').trim();
  const norm = v => clean(v).toLowerCase().replace(/\s+/g,' ');
  const cutoff = day < '2026-12-31' ? day : '2026-12-31';
  const seen = new Set(), records = [], excluded = {imported:0,future:0,duplicate:0};
  for (const m of Array.isArray(rows)?rows:[]) {
    if (!m || !clean(m.title) || !/^2026-\d{2}-\d{2}$/.test(clean(m.date))) continue;
    if (m.id != null && deleted && Object.prototype.hasOwnProperty.call(deleted,String(m.id)) && deleted[String(m.id)]) continue;
    if (m.releaseEntry) {excluded.imported++;continue}
    const dt=new Date(m.date+'T00:00:00Z');
    if(!Number.isFinite(dt.getTime())||dt.toISOString().slice(0,10)!==m.date)continue;
    if(m.date>cutoff){excluded.future++;continue}
    if(m.id!=null){const id=String(m.id);if(seen.has(id)){excluded.duplicate++;continue}seen.add(id)}
    records.push(m)
  }
  records.sort((a,b)=>a.date.localeCompare(b.date));
  function rank(values){
    const map=new Map();
    for(const v of values){const name=clean(v),k=norm(name);if(!k)continue;const old=map.get(k);if(old)old.count++;else map.set(k,{name,count:1})}
    return Array.from(map.values()).sort((a,b)=>b.count-a.count||a.name.localeCompare(b.name))
  }
  const titles=rank(records.map(m=>m.title)), cinemas=rank(records.map(m=>m.cin)), formats=rank(records.map(m=>m.fmt)), genres=rank(records.map(m=>m.g));
  const months=Array.from({length:12},(_,i)=>records.filter(m=>Number(m.date.slice(5,7))===i+1).length);
  const money = v=>v!==null&&v!==undefined&&v!==''&&Number.isFinite(Number(v))&&Number(v)>=0?Number(v):null;
  const paidRows=records.map(m=>money(m.price)).filter(v=>v!==null), savedRows=records.map(m=>money(m.disc)).filter(v=>v!==null);
  const total=a=>Math.round(a.reduce((s,v)=>s+v,0)*100)/100;
  const mp=records.filter(m=>m.masterpiece===true), masterpieces=Array.from(new Map(mp.map(m=>[norm(m.title),m])).values());
  const rated=records.filter(m=>Number(m.rating)>0&&Number(m.rating)<=5);
  const best=rated.slice().sort((a,b)=>Number(b.rating)-Number(a.rating)||a.date.localeCompare(b.date));
  return {records,excluded,cutoff,day,preview:day<'2026-12-30',titles,cinemas,formats,genres,months,masterpieces,best,paid:total(paidRows),saved:total(savedRows),paidCount:paidRows.length,savedCount:savedRows.length,avg:paidRows.length?total(paidRows)/paidRows.length:0,memories:records.reduce((n,m)=>n+(Array.isArray(m.memories)?m.memories.filter(x=>x&&x.id).length:0),0),reviews:records.filter(m=>m.review&&Number(m.review.overall)>0).length};
});
