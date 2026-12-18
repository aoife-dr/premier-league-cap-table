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
const card=p=>`<div class="who">${photo(p)}<div><h3>${esc(p.n)}</h3><p>${esc(club)}${/\d/.test(p.y)?' '+esc(p.y):', '+esc(p.y)}</p></div></div><p class="lead">${esc(p.t)}</p><ul class="deals">${p.d.map(([c,w,u])=>{const x=C[c];return `<li>${logo(c)}<div><b>${x[1]?ext('https://dealroom.app/'+x[1],esc(x[0])):esc(x[0])}</b>${x[3]?` <span class="ex">Exit: ${x[3]}</span>`:''}<small>${esc(w)}. ${ext(u,'Source')}</small></div>${x[2]?`<span class="amt">${usd(x[2])}<small>raised</small></span>`:''}</li>`}).join('')}</ul>${p.o.length?`<p class="also">Also on the page for ${p.o.map(s=>`<a href="../${s}/#${p.id}">${esc(N[s])}</a>`).join(', ')}</p>`:''}`;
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
const hit=k=>P.filter(p=>k==='all'||(k==='now'?p.now:k==='w'?p.w:p.k.includes(k)));
function squad(){$('squad').innerHTML=hit(flt).map(p=>`<button class="sq1" data-n="${esc(p.n)}">${photo(p)}<span><b>${esc(p.n)}</b><small>${esc(p.y)}</small><span class="ls">${p.d.map(d=>logo(d[0])).join('')}</span><u>See ${p.d.length>1?many(p.d.length):'venture'}</u></span></button>`).join('')}
$('filters').innerHTML=[['all','Everyone'],['now','At the club now'],['w','Women’s team'],['startup','Investors'],['founder','Founders and owners'],['property','Property']].filter(([k])=>k==='all'||(hit(k).length&&hit(k).length<P.length)).map(([k,l])=>`<button data-k="${k}" aria-pressed="${k==='all'}">${l}</button>`).join('');
$('filters').onclick=e=>{const b=e.target.closest('button');if(!b)return;flt=b.dataset.k;document.querySelectorAll('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));squad()};
$('cred').innerHTML=P.filter(p=>F[p.n]).map(p=>{const f=F[p.n];return `<li>${esc(p.n)}: ${ext(f[4],esc(f[1]))}, ${f[3]?ext(f[3],esc(f[2])):esc(f[2])}</li>`}).join('');
squad();show(P.find(p=>p.at).n);
const go=()=>{const p=P.find(p=>'#'+p.id===location.hash);if(p)show(p.n,small.matches||!p.at)};
go();addEventListener('hashchange',go);
})();
