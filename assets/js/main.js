/* VAL. — site scripts */
{
const root=document.documentElement;
document.getElementById('tog').onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('val-theme',root.dataset.theme)}catch(e){}};
document.getElementById('yr').textContent=new Date().getFullYear();

const words=['Video editing','AI content','Motion graphics','Social media','Content planning','Virtual assistance'];
const t=words.map(w=>w+'<em>✦</em>').join('');document.getElementById('tick').innerHTML=t+t;

const G=['radial-gradient(120% 80% at 20% 10%,#5b4a36,#151210 70%)','radial-gradient(120% 80% at 80% 20%,#3d3d3d,#0c0c0c 70%)','radial-gradient(120% 80% at 50% 95%,#4a3c2e,#121010 70%)','linear-gradient(160deg,#2b2b2b,#0f0f0f 60%,#3a3024)','radial-gradient(100% 70% at 30% 70%,#463a2c,#0e0e0e 70%)'];
const yt=id=>'https://www.youtube.com/watch?v='+id;
const work=[
 ['Motion graphics','Motion piece 01','XWiEPm9EPLo',0],['Motion graphics','Motion piece 02','Esv45N6IzQE',1],['Motion graphics','Motion piece 03','bLp7Qwz8eR4',0],
 ['Video editing','Short-form edit 01','fmFkULFqat8',0],['Video editing','Short-form edit 02','EZnTBaA6dqU',0],['Video editing','Short-form edit 03','77h4y2q8xQk',0],['Video editing','Short-form edit 04','NZsJv9yeFAY',0],
 ['Video editing','Short-form edit 05','QwP_oyRKxi0',0],['Video editing','Short-form edit 06','KgOHxf_aSwM',0],['Video editing','Short-form edit 07','yIirz0F1MrY',0],['Video editing','Long-form edit 01','96_VwNqFW2Q',1],
 ['AI creations','AI story 01','94mpN9eGE4k',0],['AI creations','AI story 03','https://drive.google.com/file/d/14HOEehI6fLzQZ8KRyLNbCD24TTs7tTwK/view',0],['AI creations','AI story 04','Q4Pq_EtxulU',0],['AI creations','AI story 05','_sGX9V4R0_Y',0],
 ['Short films','Advocacy film 01','PfX2mbBw8WE',1],['Short films','Advocacy film 02','g4MGa8M-kA0',1]
];
const cats=['All','Video editing','Motion graphics','AI creations','Short films'];
const grid=document.getElementById('grid'),fl=document.getElementById('filters');
fl.innerHTML=cats.map((c,i)=>`<button aria-pressed="${i===0}" data-c="${c}">${c}</button>`).join('');
const ID=w=>w[2].startsWith('http')?null:w[2];
const render=c=>{grid.innerHTML=work.map((w,i)=>[w,i]).filter(([w])=>c==='All'||w[0]===c).map(([w,i],k)=>{
  const id=ID(w),img=id?`<img src="https://i.ytimg.com/vi/${id}/${w[3]?'maxresdefault':'oar2'}.jpg" alt="" loading="lazy" onload="this.classList.add('ok')" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='https://i.ytimg.com/vi/${id}/hqdefault.jpg'}else{this.remove()}">`:'';
  return `<button class="item${w[3]?' wide':''}" data-i="${i}" aria-label="Play ${w[1]}"><div class="thumb" style="--g:${G[k%G.length]}">${img}<span class="tc">${w[3]?'16:9':'9:16'} · ${String(k+1).padStart(2,'0')}</span><span class="play">▶</span></div><div class="meta"><h3>${w[1]}</h3><span class="mono">${w[0]}</span></div></button>`}).join('')};
render('All');
fl.onclick=e=>{const b=e.target.closest('button');if(!b)return;fl.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));render(b.dataset.c)};

/* lightbox: plays the video on the page */
const lb=document.getElementById('lb'),box=document.getElementById('lbbox');
const openV=w=>{
  const id=ID(w),src=id?`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`:w[2].replace(/\/view.*$/,'/preview');
  const ext=id?'https://www.youtube.com/watch?v='+id:w[2];
  box.className='lb-box '+(w[3]?'h':'v');
  document.getElementById('lbext').innerHTML=`Not loading? <a href="${ext}" target="_blank" rel="noopener">Open the original ↗</a>`;
  box.innerHTML=`<div class="lb-fb"><p>Loading video…</p></div><iframe src="${src}" title="${w[1]}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  document.getElementById('lbt').textContent=w[0]+' · '+w[1];
  try{lb.showModal()}catch(e){lb.setAttribute('open','')}
};
const closeV=()=>{box.innerHTML='';lb.close?lb.close():lb.removeAttribute('open')};
grid.onclick=e=>{const b=e.target.closest('.item');if(b)openV(work[+b.dataset.i])};
document.getElementById('lbx').onclick=closeV;
document.getElementById('lbin').onclick=e=>{if(e.target.id==='lbin')closeV()};
lb.addEventListener('close',()=>{box.innerHTML=''});

/* services switcher */
const I={
 film:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>',
 spark:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>',
 cal:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M7 14h3M14 14h3M7 17h3"/></svg>',
 stack:'<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/><path d="M3 17.5l9 5 9-5" opacity=".5"/></svg>'
};
const svc=[
 ['Video editing & creative production','film','Edits built for attention and retention — paced, sound-designed and formatted for every platform. One of my core specialties.','Creators and brands posting short-form every week','Video editing',['Short-form (Reels, TikTok, Shorts)','Long-form editing','Commercial & promo videos','Product videos','Video repurposing','Motion graphics & animation','Captions & transitions','Sound design','Platform formatting']],
 ['AI content & digital creation','spark','AI-generated films, ads and visuals with consistent characters, directed scenes and real storytelling — not random generations.','Brands that want scroll-stopping visuals without a film crew','AI content',['AI short films & drama','Image-to-video','AI product ads','AI social content','AI image generation','Character consistency','Scene consistency','Prompt development','Creative direction']],
 ['Social media & content management','cal','A consistent, organized presence — from the idea and the calendar to the caption and the publish button.','Growing accounts that need consistency more than more ideas','Social media',['Content planning','Content calendars','Social content creation','Captions & copywriting','Hashtag & topic research','Scheduling & publishing','Account support','Content repurposing','Basic performance reports']],
 ['Virtual assistance & operations','stack','The organized back office behind a creative business — so you spend your time on the work only you can do.','Founders buried in inboxes, spreadsheets and admin','Virtual assistance',['Data entry & spreadsheets','Internet research','Email & inbox management','File organization','Calendar & appointments','Customer support','Task coordination','Presentations','Document formatting']]
];
const svl=document.getElementById('svlist'),stage=document.getElementById('stage');
svl.innerHTML=svc.map((s,i)=>`<button role="tab" id="sv${i}" aria-selected="${i===0}" data-i="${i}"><span class="mono">0${i+1}</span><h3>${s[0]}</h3><span class="ar">→</span></button>`).join('');
const showSv=i=>{const s=svc[i];
  svl.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.i==i));
  stage.innerHTML=`<div class="glow" style="transform:translate(${-i*40}px,${i*60}px)"></div><div class="swap"><div class="ico">${I[s[1]]}</div><h3>${s[0]}</h3><p class="lead">${s[2]}</p><p class="best"><b>Best for</b> — ${s[3]}</p></div><div class="dl">${s[5].map((x,k)=>`<span style="--i:${k}">${x}</span>`).join('')}</div><a href="#contact" class="btn solid go" data-need="${s[4]}">Get started with this →</a>`};
showSv(0);
svl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;showSv(+b.dataset.i);if(innerWidth<860)stage.scrollIntoView({behavior:'smooth',block:'start'})});
svl.addEventListener('mouseover',e=>{const b=e.target.closest('button');if(b&&matchMedia('(hover:hover)').matches&&b.getAttribute('aria-selected')!=='true')showSv(+b.dataset.i)});
svl.addEventListener('keydown',e=>{if(!/Arrow(Up|Down)/.test(e.key))return;e.preventDefault();const n=[...svl.children].findIndex(b=>b.getAttribute('aria-selected')==='true');const j=(n+(e.key==='ArrowDown'?1:3))%4;showSv(j);svl.children[j].focus()});

/* skills & software */
const TI={
 edit:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z" fill="currentColor"/></svg>',
 motion:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="12" r="4"/><path d="M14 8h7M15 12h6M14 16h7"/></svg>',
 design:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 7l3 3"/></svg>',
 ai:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>',
 doc:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
 sheet:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M4 15h16M10 4v16"/></svg>',
 folder:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>',
 slide:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8"/></svg>',
 wave:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2"/></svg>',
 block:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><path d="M13 16.5h7M16.5 13v7"/></svg>'
};
const sw=[['CapCut','Short-form editing','edit'],['Adobe Premiere Pro','Video editing','edit'],['DaVinci Resolve','Editing & colour','edit'],['Adobe After Effects','Motion graphics','motion'],['Canva','Design & graphics','design'],['ChatGPT','AI writing & ideas','ai'],['Claude','AI writing & research','ai'],['Gemini','AI visuals & research','ai'],['Grok','AI visuals','ai'],['Google Docs','Documents','doc'],['Google Sheets','Spreadsheets','sheet'],['Google Drive','File organization','folder'],['Microsoft Excel','Spreadsheets','sheet'],['Microsoft PowerPoint','Presentations','slide'],['Google Flow','AI video generation','ai'],['ElevenLabs','AI voice & audio','wave']];
const skills=[
 ['Creative production',[['Video editing',['CapCut','Adobe Premiere Pro','DaVinci Resolve']],['Storytelling & pacing',['CapCut','Adobe Premiere Pro']],['Sound design',['CapCut','Adobe Premiere Pro','DaVinci Resolve','ElevenLabs']],['Motion graphics',['Adobe After Effects','CapCut']],['Visual composition',['Canva','Adobe After Effects']],['Brand consistency',['Canva','Google Drive']]]],
 ['AI production',[['Prompt development',['ChatGPT','Claude','Gemini','Grok']],['AI visuals',['Gemini','Grok','ChatGPT']],['Image-to-video',['Google Flow','Gemini','Grok']],['AI storytelling',['ChatGPT','Claude','Google Flow','ElevenLabs']],['AI-assisted workflows',['ChatGPT','Claude','Gemini','Google Flow']]]],
 ['Content',[['Content planning',['Google Sheets','Google Docs']],['Content calendars',['Google Sheets','Microsoft Excel']],['Caption writing',['ChatGPT','Claude']],['Content research',['ChatGPT','Claude','Gemini']]]],
 ['Operations',[['Data entry',['Google Sheets','Microsoft Excel']],['Spreadsheets',['Google Sheets','Microsoft Excel']],['Document organization',['Google Docs','Google Drive']],['Presentations',['Microsoft PowerPoint','Canva']],['Internet research',['ChatGPT','Gemini','Google Docs']]]]
];
document.getElementById('sw').innerHTML=sw.map(t=>`<div class="tool" data-t="${t[0]}"><span class="ti">${TI[t[2]]}</span><span><b>${t[0]}</b><small>${t[1]}</small></span></div>`).join('');
const SK={};skills.forEach(g=>g[1].forEach(x=>SK[x[0]]=x[1]));
const skg=document.getElementById('skgroups'),skw=document.getElementById('sk');
skg.innerHTML=skills.map(g=>`<div><h4>${g[0]}</h4><div class="chipset">${g[1].map(x=>`<button aria-pressed="false" data-s="${x[0]}">${x[0]}</button>`).join('')}</div></div>`).join('');
skg.onclick=e=>{const b=e.target.closest('button');if(!b)return;const on=b.getAttribute('aria-pressed')!=='true';
  skg.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed','false'));
  skw.classList.toggle('filtering',on);
  document.querySelectorAll('.tool').forEach(t=>t.classList.toggle('on',on&&SK[b.dataset.s].includes(t.dataset.t)));
  if(on)b.setAttribute('aria-pressed','true')};

/* process timeline */
const steps=[
 ['Understand','We start with a conversation about your goals, brand, audience and what success looks like for you.',['A clear picture of your goals','Your brand, style and references gathered']],
 ['Plan','I organize the workflow, deliverables and timeline — and we agree on all of it in writing before work begins.',['Agreed scope and deliverables','A timeline you can plan around']],
 ['Create','The editing, content and operational work gets done, with progress you can see along the way.',['Work-in-progress updates','Direct communication with me']],
 ['Refine','You review, I polish — within the revision rounds included in your package.',['Feedback handled quickly','Revisions within your allowance']],
 ['Deliver','Final files arrive organized, named and ready to post or use.',['Organized final files','Ready-to-publish deliverables']]
];
const track=document.getElementById('track'),det=document.getElementById('detail'),ph=document.getElementById('ph');
track.insertAdjacentHTML('beforeend',steps.map((s,i)=>`<button class="clip" role="tab" data-i="${i}" aria-selected="${i===0}"><span>0${i+1}</span><b>${s[0]}</b></button>`).join(''));
let cur=0,auto=null;
const showStep=i=>{cur=i;const s=steps[i],c=track.querySelectorAll('.clip');
  c.forEach(b=>b.setAttribute('aria-selected',b.dataset.i==i));
  ph.style.left=(c[i].offsetLeft+c[i].offsetWidth/2)+'px';
  det.innerHTML=`<div class="swap"><span class="mono">Step 0${i+1} of 05</span><h3>${s[0]}</h3><p>${s[1]}</p></div><div class="get swap"><span class="mono">What you get</span><ul>${s[2].map(x=>`<li>${x}</li>`).join('')}</ul></div>`};
showStep(0);
const stopAuto=()=>{clearInterval(auto);auto=null};
track.onclick=e=>{const b=e.target.closest('.clip');if(!b)return;stopAuto();showStep(+b.dataset.i)};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const tio=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting&&!auto&&!reduce&&cur<4){auto=setInterval(()=>{if(cur>=4){stopAuto();return}showStep(cur+1)},3200)}else if(!x.isIntersecting)stopAuto()}),{threshold:.5});
tio.observe(track);
addEventListener('resize',()=>showStep(cur));

const plans=[
 ['01','Digital Assist','$650','Up to 15 hours monthly','For business owners and entrepreneurs who need dependable support behind their daily operations.',['Administrative & virtual assistance','Internet research & data gathering','Email & document management','Spreadsheet & data organization','File management','Task & project coordination','Presentation & document preparation'],'Video editing not included — available through a separate project quote.'],
 ['02','Content Management','$1,250','Up to 30 hours monthly','For creators and growing brands that want a consistent, organized social media presence.',['Up to 8 short-form videos','Content planning & research','Monthly content calendar','Caption preparation','Scheduling & publishing','Content organization','Basic performance reporting'],'Videos up to 60s · client-provided footage · standard editing, captions, transitions, sound design · up to 3 revision rounds per video.'],
 ['03','Creative Partner','$2,000','Up to 40 hours monthly','For businesses that want creative production and digital support working together.',['Up to 12 short-form videos','Advanced editing & storytelling','AI-assisted content creation','Content planning & creative direction','Social media support & scheduling','Content research & organization','Administrative & project assistance'],'Videos up to 60s · client footage where applicable · selected creative enhancements · up to 5 revision rounds per video.']
];
document.getElementById('plans').innerHTML=plans.map((p,i)=>`<div class="plan${i===2?' feat':''}"><div style="display:flex;justify-content:space-between;align-items:center"><span class="mono">${p[0]}</span>${i===2?'<span class="tag">Most complete</span>':''}</div><h3>${p[1]}</h3><div class="from mono">Starting at</div><div class="price">${p[2]}<small> / month</small></div><div class="mono" style="margin-bottom:14px">${p[3]}</div><p class="for">${p[4]}</p><ul>${p[5].map(x=>`<li>${x}</li>`).join('')}</ul><p class="spec">${p[6]}</p><a href="#contact" class="btn${i===2?' solid':''}" data-plan="${p[1]}">Choose ${p[1]}</a></div>`).join('');

const needs=['Video editing','AI content','Social media','Virtual assistance','Not sure yet'];
document.getElementById('chips').innerHTML=needs.map((n,i)=>`<input type="checkbox" id="n${i}" value="${n}"><label for="n${i}">${n}</label>`).join('');
document.addEventListener('click',e=>{const n=e.target.closest('[data-need]');if(n){document.querySelectorAll('#chips input').forEach(c=>{if(c.value===n.dataset.need)c.checked=true})}const a=e.target.closest('[data-plan]');if(a){const s=document.getElementById('f-plan');[...s.options].forEach(o=>{if(o.text===a.dataset.plan)s.value=o.text})}});

const form=document.getElementById('form'),note=document.getElementById('note');
const FORM_KEY='3fd96afa-57ac-4fd6-a188-dbe53763e79a';
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const v=id=>document.getElementById(id).value.trim();
  if(!v('f-name')||!/^\S+@\S+\.\S+$/.test(v('f-email'))){note.textContent='Please add your name and a valid email.';return}
  const sel=[...document.querySelectorAll('#chips input:checked')].map(x=>x.value).join(', ')||'—';
  const btn=form.querySelector('button[type=submit]');btn.disabled=true;btn.textContent='Sending…';note.textContent='';
  try{
    const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({access_key:FORM_KEY,subject:'New VAL. inquiry — '+(v('f-brand')||v('f-name')),from_name:'VAL. website',replyto:v('f-email'),
        Name:v('f-name'),Brand:v('f-brand')||'—',Email:v('f-email'),Services:sel,Partnership:v('f-plan'),Workload:v('f-load'),Message:v('f-msg')||'—'})});
    const d=await r.json();
    if(!d.success)throw 0;
    form.reset();btn.textContent='Sent ✓';note.textContent="Thank you! Your inquiry is on its way — I'll reply personally within 1–2 working days.";
  }catch(err){
    btn.disabled=false;btn.textContent='Send inquiry';
    note.textContent='Something went wrong. Please email nocetevalerie01@gmail.com or message me on WhatsApp.';
  }
});

/* hero: muted looping clips, only when on screen; falls back to the frame design */
const hv=[...document.querySelectorAll('.reel video')];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches||(navigator.connection&&navigator.connection.saveData);
if(!calm){hv.forEach(v=>{v.addEventListener('loadeddata',()=>v.classList.add('ok'));v.addEventListener('error',()=>v.remove(),true);v.src=v.dataset.src;v.load()});
  const vio=new IntersectionObserver(es=>es.forEach(x=>{const v=x.target;if(!v.isConnected)return;x.isIntersecting?v.play().catch(()=>{}):v.pause()}),{threshold:.2});
  hv.forEach(v=>vio.observe(v));}
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
}
