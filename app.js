const S=window.SITE,$=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
let lang='it';try{lang=localStorage.getItem('lang')==='en'?'en':'it'}catch{}
const t=v=>v[lang==='it'?0:1];
let io;
function render(){
 document.documentElement.lang=lang;
 $$('[data-t]').forEach(e=>e.textContent=t(S.t[e.dataset.t]));
 $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang));
 $('#areas').innerHTML=S.areas.map(a=>`<article data-tone="${a.tone}" style="--c:${a.tone}"><h3>${t(a.title)}</h3><ul>${a.items.map(i=>`<li>${t(i)}</li>`).join('')}</ul></article>`).join('');
 $('#projects').innerHTML=S.projects.map(p=>`<article class="project ${p.id}"><img class="logo" src="assets/${p.id==='mip'?'mip.svg':'wf.ico'}" alt="${p.name}">
 <div><h3>${p.name}</h3><p>${t(p.text)}</p><div class="actions"><a class="btn main" href="${p.url}">${t(S.t.visit)}</a><a class="btn" href="${p.repo}">Repository</a><button class="btn" data-docs="${p.id}">${t(S.t.docs)} (${p.docs.length})</button></div></div></article>`).join('');
 $$('[data-p]').forEach(e=>e.placeholder=t(S.t[e.dataset.p]));
 $('#msg textarea').value=t(S.t.pre);
 $$('[data-docs]').forEach(b=>b.onclick=()=>list(S.projects.find(p=>p.id===b.dataset.docs)));
 motion();
}
const show=h=>{$('#doc').innerHTML=h;$('#drawer').classList.add('open');$('#drawer').setAttribute('aria-hidden','false');$('#drawer').scrollTop=0};
function list(p){
 show(`<h2>${p.name}</h2>${p.docs.map((d,i)=>`<p><button class="btn" data-i="${i}">${t([d[1],d[2]])}</button></p>`).join('')}`);
 $$('[data-i]').forEach(b=>b.onclick=async()=>{
  const [f]=p.docs[b.dataset.i],url=new URL(p.dir+f,p.repo+'/blob/main/').href,back='<button class="btn" id="back">←</button> ',gh=`<a class="btn" href="${url}" target="_blank" rel="noopener">GitHub</a>`;
  const stem=f.replace('.pdf','');
  if(/brand.book/i.test(f))show(back+gh+PAGES[p.id].map(s=>`<img loading="lazy" src="${s}" alt="">`).join(''));
  else if(f.endsWith('.md')||MD.includes(stem)){show(back+gh+'<p>…</p>');
   try{const r=await fetch(url.replace('github.com','raw.githubusercontent.com').replace('/blob/','/').replace('.pdf','.md'));if(!r.ok)throw 0;show(back+gh+marked.parse(await r.text()))}catch{show(back+gh)}}
  else show(back+gh);
  $('#back').onclick=()=>list(p);
 });
}
$('#dx').onclick=()=>{$('#drawer').classList.remove('open')};
addEventListener('keydown',e=>e.key==='Escape'&&$('#dx').click());
let lenis,ctx;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function motion(){
 if(calm)return;gsap.registerPlugin(ScrollTrigger);ctx?.revert();
 if(!lenis){lenis=new Lenis({anchors:true,prevent:n=>n.closest?.('#drawer,dialog,.chips')});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(x=>lenis.raf(x*1000));
  $$('h1 span').forEach(s=>s.innerHTML=[...s.textContent].map(c=>`<i>${c}</i>`).join(''));
  gsap.fromTo('h1 i',{yPercent:80,opacity:0,filter:'blur(14px)'},{yPercent:0,opacity:1,filter:'blur(0px)',stagger:.045,duration:.9,ease:'power3.out'});}
 ctx=gsap.context(()=>{
  const st={trigger:'.hero',start:'top top',end:'bottom top',scrub:true};
  gsap.to('.me',{scale:1.18,transformOrigin:'50% 100%',scrollTrigger:st});gsap.fromTo('h1',{yPercent:0,opacity:1,filter:'blur(0px)'},{yPercent:-35,opacity:.15,filter:'blur(8px)',immediateRender:false,scrollTrigger:st});
  gsap.utils.toArray('section:not(.hero)>h2,.areas article h3,.areas li,.project>*,.tabs,.pane').forEach(el=>gsap.fromTo(el,{y:60,opacity:0,filter:'blur(10px)'},{y:0,opacity:1,filter:'blur(0px)',scrollTrigger:{trigger:el,start:'top 95%',end:'top 70%',scrub:.5}}));
  gsap.utils.toArray('.project').forEach(el=>gsap.from(el,{scale:.9,scrollTrigger:{trigger:el,start:'top bottom',end:'top 45%',scrub:true}}));
 });
}
const swap=f=>document.startViewTransition&&!calm?document.startViewTransition(f):f();
$$('[data-tab]').forEach(b=>b.onclick=()=>{swap(()=>{$$('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#msg').hidden=b.dataset.tab!=='msg';$('#cal2').hidden=b.dataset.tab!=='cal'});if(b.dataset.tab==='cal')slots();setTimeout(()=>window.ScrollTrigger?.refresh(),300)});
let loaded;
async function slots(){
 $('#note2').hidden=!S.showNote;
 if(!S.endpoint){$('#cal2 h3').hidden=true;return}
 $('#gfall').hidden=true;if(loaded)return;
 try{const {slots:all}=await(await fetch(S.endpoint)).json();loaded=1;
  const fmt=(d,o)=>new Intl.DateTimeFormat(lang,{timeZone:'Europe/Rome',...o}).format(new Date(d)),days={};
  all.forEach(s=>(days[fmt(s,{weekday:'short',day:'numeric',month:'short'})]??=[]).push(s));
  const chips=(el,items,pick)=>{el.innerHTML=items.map(x=>`<button type="button">${x[0]}</button>`).join('');[...el.children].forEach((c,i)=>c.onclick=()=>{[...el.children].forEach(y=>y.setAttribute('aria-pressed',y===c));pick(items[i][1])})};
  chips($('#days'),Object.entries(days),v=>chips($('#times'),v.map(s=>[fmt(s,{hour:'2-digit',minute:'2-digit'}),s]),s=>{$('#bk').hidden=false;$('#bk [name=start]').value=s;ScrollTrigger.refresh()}));
 }catch{$('#gfall').hidden=false}
}
[['#msg','message'],['#bk','book']].forEach(([id,type])=>$(id).onsubmit=async e=>{
 e.preventDefault();const f=e.target,o=f.querySelector('output'),btn=f.querySelector('.main');
 if(!S.endpoint){o.textContent=t(S.t.off);return}
 btn.disabled=true;o.textContent=t(S.t.sending);
 try{const r=await(await fetch(S.endpoint,{method:'POST',body:JSON.stringify({type,...Object.fromEntries(new FormData(f))})})).json();if(!r.ok)throw 0;o.textContent=t(S.t.sent);f.reset();loaded=0}catch{o.textContent=t(S.t.fail)}
 btn.disabled=false;
});
$$('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;try{localStorage.setItem('lang',lang)}catch{}render()});
$$('[data-linkedin]').forEach(a=>a.href=S.linkedin);
$$('[data-mail]').forEach(a=>a.href='mailto:'+S.email);
const dlg=$('#dlg'),cal=$('#cal');
$('#newtab').href=S.bookingShort;$('#note').hidden=!S.showNote;
$$('[data-book]').forEach(b=>b.onclick=()=>{if(!cal.getAttribute('src'))cal.src=S.booking;dlg.showModal()});
$('#x').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
$('.stage').onpointermove=e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--x',(e.clientX-r.left)/r.width*100+'%');e.currentTarget.style.setProperty('--y',(e.clientY-r.top)/r.height*100+'%')};
render();

addEventListener('scroll',()=>{const r=$('#contatti').getBoundingClientRect();$('.fab').classList.toggle('on',scrollY>innerHeight*.6&&!(r.top<innerHeight/2&&r.bottom>innerHeight/2))},{passive:true});
