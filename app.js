(()=>{
const {slug,club,C,P,F,BG,N}=D,$=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let flt='all',sel;
const usd=v=>v>=1e9?'$'+(v/1e9).toFixed(2)+'bn':v>=1e7?'$'+Math.round(v/1e6)+'m':v>=1e6?'$'+(v/1e6).toFixed(1)+'m':'$'+Math.round(v/1e3)+'k';
const ext=(u,t)=>`<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`;
const ini=s=>s.replace(/[^\p{L}\p{N} ]/gu,'').split(' ').filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const nm=c=>C[c][0],last=p=>p.s;
const logo=(c,full)=>BG[c]?`<img class="lg" src="../img/logos/${c}.png" alt="${esc(nm(c))}" width="48" height="48" loading="lazy">`:`<span class="lg t"${full?'':` role="img" aria-label="${esc(nm(c))}"`}>${esc(full?nm(c):ini(nm(c)))}</span>`;
const photo=p=>F[p.n]?`<img class="ph" src="../img/players/${F[p.n][0]}.jpg" alt="" width="400" height="400">`:`<span class="ph t" aria-hidden="true">${esc(ini(p.n))}</span>`;
const many=n=>`${n} venture${n>1?'s':''}`;
const card=p=>`<div class="who">${photo(p)}<div><h3>${esc(p.n)}</h3><p>${esc(club)}${/\d/.test(p.y)?' '+esc(p.y):', '+esc(p.y)}</p></div></div><p class="lead">${esc(p.t)}</p><ul class="deals">${p.d.map(([c,w,u,y,sn])=>{const x=C[c];return `<li>${logo(c)}<div><b>${x[1]?ext('https://dealroom.app/'+x[1],esc(x[0])):esc(x[0])}</b>${x[3]?` <span class="ex">Exit: ${x[3]}</span>`:''}<small>${esc(w)}. ${ext(u,'Source')}</small>${sn?`<small class="since">Has raised about ${usd(sn)} more since ${y}</small>`:''}</div>${x[2]?`<span class="amt">${usd(x[2])}<small>raised</small></span>`:''}</li>`}).join('')}</ul><p class="share"><button type="button" class="shb" data-n="${esc(p.n)}">Share image</button><button type="button" class="cpl" data-id="${p.id}">Copy link</button></p>${p.o.length?`<p class="also">Also on the page for ${p.o.map(s=>`<a href="../${s}/#${p.id}">${esc(N[s])}</a>`).join(', ')}</p>`:''}`;
const small=matchMedia('(max-width:860px)');
function show(n,pop){sel=n;const p=P.find(p=>p.n===n),h=card(p);
 document.querySelectorAll('.pl').forEach(b=>b.setAttribute('aria-pressed',P[b.dataset.i].n===n));
 if(p.at)$('panel').innerHTML=h;
 if(pop){$('dc').innerHTML=h;if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0}}
const pick=n=>{$('pitch').classList.remove('fresh');show(n,small.matches)};
const step=l=>l[(l.findIndex(p=>p.n===sel)+1)%l.length].n;
$('next').onclick=()=>pick(step(P.filter(p=>p.at)));
$('dn').onclick=()=>show(step(P),true);$('dx').onclick=()=>$('dlg').close();
$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
P.forEach((p,i)=>{if(!p.at)return;const b=document.createElement('button');b.className='pl';b.dataset.i=i;b.style.cssText=`left:${p.at[0]}%;top:${p.at[1]}%;--d:${(i%5)*.35}s`;
 b.innerHTML=`<span class="face">${photo(p)}<svg class="kit" viewBox="0 0 80 70" aria-hidden="true"><path d="M27 3 5 15l9 20 9-4v36h34V31l9 4 9-20L53 3c-5 8-21 8-26 0Z"/><text x="40" y="52">${p.d.length}</text></svg></span><span class="nm">${esc(last(p))}</span>`;
 b.setAttribute('aria-label',`${p.n}, ${many(p.d.length)}`);b.onclick=()=>pick(p.n);$('pitch').append(b)});
const cos=new Set(P.flatMap(p=>p.d.map(d=>d[0]))),now=P.filter(p=>p.now).length;
$('figs').innerHTML=[[P.length,'players'],...(now?[[now,'at the club now']]:[]),[cos.size,'ventures'],...((k=>k?[[k,k==1?'exit':'exits']]:[])([...cos].filter(c=>C[c]&&C[c][3]).length))].map(([n,l])=>`<div><span class="n">${n}</span>${l}</div>`).join('');
// area of each square is proportional to funding
const rows=[...cos].filter(k=>C[k][2]>0&&BG[k]).sort((a,b)=>C[b][2]-C[a][2]);
if(rows.length<2)$('sc').hidden=true;
function scale(){const m=innerWidth<521?170:innerWidth<861?210:250;
$('scale').innerHTML=rows.map(k=>{const s=Math.max(4,m*Math.sqrt(C[k][2]/C[rows[0]][2])),l=Math.min(s,s>100?100:s);return `<figure><div class="sq" style="width:${s.toFixed(1)}px;height:${s.toFixed(1)}px;background:${BG[k]}"><img src="../img/logos/${k}.png" alt="" width="${l.toFixed(1)}" height="${l.toFixed(1)}"></div><figcaption><b>${esc(nm(k))}</b><strong>${usd(C[k][2])}</strong><br>${P.filter(p=>p.d.some(d=>d[0]===k)).map(p=>esc(last(p))).join(', ')}</figcaption></figure>`}).join('')}
scale();addEventListener('resize',scale);
const T=P.flatMap(p=>p.d.filter(d=>d[3]).map(d=>({y:d[3],c:d[0],p})));
if(T.length<4)$('tl').hidden=true;else{
const ys=T.map(t=>t.y),y0=Math.min(...ys),y1=Math.max(...ys),yrs=Array.from({length:y1-y0+1},(_,i)=>y0+i);
const per=yrs.map(y=>T.filter(t=>t.y===y)),m=Math.max(...per.map(l=>l.length)),best=per.filter(l=>l.length===m);
$('th').textContent=best.length===1?`${best[0][0].y} was the busiest year, with ${m} investments`:'When they invested';
$('tn').textContent=`${T.length} investments we could date, by year. Each tile shows the company and the player. Pick one for the details.`;
for(const e of ['time','years'])$(e).style.setProperty('--cols',yrs.length);
$('time').innerHTML=per.map((l,i)=>`<div class="col" data-y="${yrs[i]}">${l.map(t=>`<button class="dot" data-n="${esc(t.p.n)}" aria-label="${esc(t.p.n)}, ${esc(nm(t.c))}, ${t.y}" title="${esc(t.p.n)}: ${esc(nm(t.c))}">${logo(t.c,1)}${photo(t.p)}</button>`).join('')}</div>`).join('');
$('years').innerHTML=yrs.map(y=>`<div class="yr0">${y}</div>`).join('')}
$('time').onclick=$('squad').onclick=e=>{const b=e.target.closest('[data-n]');if(b)show(b.dataset.n,true)};
const hit=k=>P.filter(p=>k==='all'||(k==='now'?p.now:k==='w'?p.w:k==='ex'?p.d.some(d=>C[d[0]][3]):k.startsWith('s:')?p.d.some(d=>C[d[0]][4]===k.slice(2)):p.k.includes(k)));
function squad(){$('squad').innerHTML=hit(flt).map(p=>`<button class="sq1" data-n="${esc(p.n)}">${photo(p)}<span><b>${esc(p.n)}</b><small>${esc(p.y)}</small><span class="ls">${p.d.map(d=>logo(d[0])).join('')}</span><u>See ${p.d.length>1?many(p.d.length):'venture'}</u></span></button>`).join('')}
$('filters').innerHTML=[['all','Everyone'],['now','At the club now'],['w','Women’s team'],['startup','Investors'],['founder','Founders and owners'],['property','Property'],['ex','Backed an exit']].filter(([k])=>k==='all'||(hit(k).length&&hit(k).length<P.length)).map(([k,l])=>`<button data-k="${k}" aria-pressed="${k==='all'}">${l}</button>`).join('');
const secs=[...new Set(P.flatMap(p=>p.d.map(d=>C[d[0]][4]).filter(Boolean)))].filter(x=>x!=='Other').map(x=>[x,hit('s:'+x).length]).filter(([,n])=>n>1).sort((a,b)=>b[1]-a[1]);
if(secs.length>1)$('sfil').innerHTML='<span>By sector</span>'+secs.map(([x,n])=>`<button data-k="s:${esc(x)}" aria-pressed="false">${esc(x)} <small>${n}</small></button>`).join('');
const fbar=e=>{const b=e.target.closest('button');if(!b)return;flt=b.getAttribute('aria-pressed')==='true'&&b.dataset.k.startsWith('s:')?'all':b.dataset.k;document.querySelectorAll('#filters button,#sfil button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===flt));squad()};
$('filters').onclick=fbar;$('sfil').onclick=fbar;
const EX=[...cos].filter(c=>C[c][3]).sort((a,b)=>(C[b][2]||0)-(C[a][2]||0));
if(EX.length){$('exs').hidden=false;$('exl').innerHTML=EX.map(c=>{const x=C[c];return `<li>${logo(c)}<div><b>${x[1]?ext('https://dealroom.app/'+x[1],esc(x[0])):esc(x[0])}</b> <span class="ex">${esc(x[3][0].toUpperCase()+x[3].slice(1))}</span><small>Backed by ${P.filter(p=>p.d.some(d=>d[0]===c)).map(p=>`<a href="#${p.id}">${esc(p.n)}</a>`).join(', ')}</small></div>${x[2]?`<span class="amt">${usd(x[2])}<small>raised</small></span>`:''}</li>`}).join('')}
// share image
const img=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
async function shareImg(n,btn){const p=P.find(p=>p.n===n),W=1200,H=630,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
 g.fillStyle='#001234';g.fillRect(0,0,W,H);g.fillStyle='#3e64e0';g.fillRect(0,H-12,W,12);
 const lg=await img('../img/dealroom-white.png');if(lg)g.drawImage(lg,64,52,126,30);
 const ph=F[p.n]?await img(`../img/players/${F[p.n][0]}.jpg`):null;
 g.save();g.beginPath();g.roundRect(64,140,300,300,24);g.clip();if(ph)g.drawImage(ph,64,140,300,300);else{g.fillStyle='#3e64e0';g.fillRect(64,140,300,300)}g.restore();
 const fit=(t,f,mw)=>{let z=f;do{g.font=`650 ${z}px "Source Sans 3",sans-serif`;z-=2}while(g.measureText(t).width>mw&&z>20);};
 g.fillStyle='#fff';fit(p.n,64,740);g.fillText(p.n,410,200);
 g.font='400 28px "DM Sans",sans-serif';g.fillStyle='#c3cfe3';g.fillText(`${club} ${/\d/.test(p.y)?p.y:''}`.trim(),410,246);
 g.font='500 24px "DM Sans",sans-serif';g.fillStyle='#9fb3ff';g.fillText(p.d.length>1?`Backed or built ${p.d.length} ventures`:'Backed or built',410,306);
 let yy=340;for(const d of p.d.slice(0,4)){const x=C[d[0]];
  const l=BG[d[0]]?await img(`../img/logos/${d[0]}.png`):null;g.fillStyle=l?'#fff':'#3e64e0';g.beginPath();g.roundRect(410,yy,48,48,8);g.fill();if(l)g.drawImage(l,410,yy,48,48);else{g.fillStyle='#fff';g.font='650 20px "Source Sans 3",sans-serif';g.textAlign='center';g.fillText(ini(x[0]),434,yy+31);g.textAlign='left'}
  g.font='600 28px "DM Sans",sans-serif';g.fillStyle='#fff';let t=x[0];g.fillText(t,474,yy+34);let tx=474+g.measureText(t).width+14;
  if(x[3]){g.font='600 20px "DM Sans",sans-serif';const lb='Exit: '+x[3],w=g.measureText(lb).width+20;g.fillStyle='#e3f6ec';g.beginPath();g.roundRect(tx,yy+10,w,30,6);g.fill();g.fillStyle='#0a5c3c';g.fillText(lb,tx+10,yy+32)}
  yy+=62}
 if(p.d.length>4){g.font='400 22px "DM Sans",sans-serif';g.fillStyle='#c3cfe3';g.fillText(`and ${p.d.length-4} more`,410,yy+24)}
 g.font='400 22px "DM Sans",sans-serif';g.fillStyle='#c3cfe3';g.fillText((location.host+location.pathname).replace(/\/$/,''),64,H-44);
 const blob=await new Promise(r=>cv.toBlob(r,'image/png')),file=new File([blob],`${p.id}-ventures.png`,{type:'image/png'}),url=location.origin+location.pathname+'#'+p.id;
 if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:`${p.n}: ventures`,url})}catch(e){}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);btn.textContent='Image saved'}
document.addEventListener('click',e=>{const b=e.target.closest('.shb,.cpl');if(!b)return;
 if(b.classList.contains('shb'))shareImg(b.dataset.n,b);
 else{navigator.clipboard?.writeText(location.origin+location.pathname+'#'+b.dataset.id).then(()=>{b.textContent='Link copied'},()=>{b.textContent='Copy failed'})}});
$('cred').innerHTML=P.filter(p=>F[p.n]).map(p=>{const f=F[p.n];return `<li>${esc(p.n)}: ${ext(f[4],esc(f[1]))}, ${f[3]?ext(f[3],esc(f[2])):esc(f[2])}</li>`}).join('');
squad();show(P.find(p=>p.at).n);
const go=()=>{const p=P.find(p=>'#'+p.id===location.hash);if(p)show(p.n,small.matches||!p.at)};
go();addEventListener('hashchange',go);
})();
