const $ = s => document.querySelector(s);
const page = $('#page'), modal = $('#modal');
const languageNames = {'en-NZ':'English (NZ)','zh-Hans':'简体中文',mi:'Te reo Māori',es:'Español',hi:'हिन्दी'};
const code = {'en-NZ':'EN','zh-Hans':'中文',mi:'MI',es:'ES',hi:'HI'};
const sections=['apps','work','experience','contact'];
const games='https://luwenjieph-cyber.github.io/';
// Keep both links on the English Online Arcade, including local CV previews.
const arcadeURL='https://luwenjieph-cyber.github.io/wenjie-games/index.html?lang=en';
function arcadeLink(label){
 return `<a class="arcadeLink" href="${arcadeURL}"><img class="arcadeIcon" src="assets/arcade.webp" width="46" height="46" alt="">${label}${out}</a>`;
}
const email='ljj781325@gmail.com';
const storeURL='https://apps.apple.com/nz/developer/wenjie-lu/id6812905914';
const apps=[['Site QA Log','sitelog',6815504776],['TradeDesk','tradedesk',6818493842],['SwipePhoto','swipephoto',6812905912],['RentDesk','rentdesk',6819689509],['LanDesk','landesk',6818502052],['PayrollDesk','payrolldesk',6818493951]];
const projects=[
 {type:1,images:[1,0],game:'fogbound'},
 {type:2,images:[2,9]},
 {type:3,images:[3,4]},
 {type:1,images:[5],game:'echo-loop'},
 {type:2,images:[6,7]},
 {type:1,images:[8],game:'mistwatch'},
 {type:1,images:[10],game:'in-plain-sight'},
 {type:1,images:[11],game:'last-line'},
 {type:1,images:[12],game:'last-lift'},
 {type:2,images:[13,14,15],showcase:true},
 {type:3,images:[16,17,18],album:true}
];
// Full-size dimensions reserve the gallery space before each image loads.
const files=[
 ['poster',860,1290],['pier',1320,743],['terrain',1740,1080],
 ['formation',1280,720],['grading',720,1280],['knock',960,1440],
 ['shop',788,855],['catalogue',788,855],['mist',1024,500],
 ['workspace',1740,1080],['in-plain-sight',960,1440],['last-line',960,1440],
 ['last-lift',960,1440],['earthco-home',1800,840],['earthco-mobile',780,1808],
 ['earthco-services',1800,1133],['allgood-pipework',1200,1600],['allgood-mesh',1200,938],
 ['allgood-paving',1200,1600]
];
const employers=[{name:'Earthco Civil',logo:'assets/earthco-wordmark.png'},{name:'Allgood Plumbing'}];
const studios=[
 ['杭州极智科技有限公司','Hangzhou Jizhi Technology Co., Ltd.'],
 ['上海米哈游','miHoYo · Shanghai','assets/mihoyo.png'],
 ['上海剑灵科技有限公司','Shanghai Jianling Technology Co., Ltd.']
];
const ext='target="_blank" rel="noopener noreferrer"';
const i=n=>icons[n], out=i('arrow-up-right');
function linkGame(n){
 const language=lang==='zh-Hans'?'zh':lang==='es'?'es':'en';
 const url=new URL(projects[n].game+'-play/game.html',games);
 url.searchParams.set('lang',language);
 if(projects[n].game==='mistwatch')url.searchParams.set('v','R26');
 return url.href;
}
// Only game identifiers are stored. Never store a nickname, room code or invitation URL.
function rememberGame(id){
 try{
  const key='wj.hub.recent.v1';
  let list;
  try{list=JSON.parse(localStorage.getItem(key))}catch{}
  const previous=Array.isArray(list)?list.filter(s=>typeof s==='string'&&/^(?:[a-z-]+|party:[a-z]+)$/.test(s)&&s!==id):[];
  localStorage.setItem(key,JSON.stringify([id,...previous].slice(0,3)));
 }catch{}
}
let lang='en-NZ', filter=location.hash==='#games'?1:location.hash==='#web'?2:location.hash==='#civil'?3:0,activeProject=0,slide=0;
try{const pref=localStorage.getItem('wl.language');if(Object.hasOwn(languages,pref))lang=pref}catch{}
let t,u;
function image(n,lazy=true){
 const [file,width,height]=files[n];
 const alt=n>=16?t.allgoodAlt[n-16]:n>=13?t.earthcoAlt[n-13]:n===9?t.work[1][2]:n>=10?t.work[n-4][0]:t.alt[n];
 return `<img ${lazy?'data-src':'src'}="assets/${file}.webp" width="${width}" height="${height}" alt="${alt}" ${lazy?'decoding="async"':''}>`;
}
function languagePicker(id){
 const options=Object.entries(languageNames).map(([key,label])=>
   `<option value="${key}" lang="${key}" ${key===lang?'selected':''}>${label}</option>`
 ).join('');
 return `<label class="lang title-4">${i('globe')} ${code[lang]} ${i('caret-down')}
   <select id="${id}" data-language aria-label="${u[1]}">${options}</select></label>`;
}
function studioMark(n){
 if(studios[n][2])return `<img loading="lazy" class="employerLogo studioLogo" alt="" src="${studios[n][2]}" width="356" height="124">`;
 if(n!==2)return '';
 return `<a class="employerLogo studioLogo gameMark" href="https://bns.qq.com/" ${ext} aria-label="Blade &amp; Soul · ${u[17]}">
   <img loading="lazy" src="assets/blade-and-soul.png" width="183" height="85" alt="剑灵 · Blade &amp; Soul">
   <span>${u[17]} ${out}</span></a>`;
}
function header(){
 return `<a class="skip" href="#main">${u[0]}</a>
 <header class="wrap">
 ${arcadeLink(t.arcade)}
 <nav id="nav">${t.nav.map((v,n)=>`<a class="title-4" href="#${sections[n]}">${v}</a>`).join('')}</nav>
 <div class="tools">${languagePicker('language')}
 <a class="button-sm outline cv" href="Wenjie-Lu-CV.pdf?v=2" download aria-label="${u[21]}" title="${u[21]}">${u[4]}${i('download-simple')}</a>
 <button class="menu" aria-expanded="false" aria-controls="nav" aria-label="${u[2]}">${i('list')}${i('x')}</button></div></header>`
}
// Keep project downloads out of the initial hero request, including on fast scrolls.
const thumbnails=new Set(['pier','terrain','formation','knock','shop','in-plain-sight','last-line','last-lift','allgood-pipework']);
function loadPreview(img,cssWidth=Infinity){
 const url=img.dataset.src;
 const canUseThumb=cssWidth*Math.min(devicePixelRatio,2)<=900&&thumbnails.has(url.split('/').pop().split('.')[0]);
 img.src=canUseThumb?url.replace('assets/','assets/thumbs/'):url;
 img.removeAttribute('data-src');
}
const previews=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting,boundingClientRect} of entries){
  if(!isIntersecting)continue;
  target.querySelectorAll('img[data-src]').forEach(img=>loadPreview(img,boundingClientRect.width));
  previews.unobserve(target);
 }
},{rootMargin:'360px 0px'});
window.addEventListener('beforeprint',()=>page.querySelectorAll('img[data-src]').forEach(img=>loadPreview(img)));
function projectCards(){
 previews.disconnect();
 const order=filter===2?[9,1,4]:[0,1,2,9,3,4,5,10,6,7,8];
 $('#cards').classList.toggle('twoColumns',filter===2||filter===3);
 $('#cards').innerHTML=order.filter(n=>!filter||projects[n].type===filter).map(n=>{
 const p=projects[n];
 if(p.album && !filter)return `<article class="project showcase siteAlbum">
  <button data-project="${n}" class="projectButton" aria-label="${u[22]} · ${t.work[n][0]}">
   <span class="photoStrip">${p.images.map(index=>`<img data-src="assets/${files[index][0]}-small.webp" alt="" decoding="async">`).join("")}</span>
   <span class="siteDescription"><span class="caption-3">${t.work[n][1]}</span><span class="heading-4">${t.work[n][0]}</span>
   <span class="body-3">${t.work[n][2]}</span><span class="button-sm">${i("camera")}${u[22]} · ${p.images.length} ${out}</span></span>
  </button></article>`;
 if(p.showcase) return `<article class="project showcase">
  <button data-project="${n}" class="projectButton" aria-label="${u[20]} · ${t.work[n][0]}">
   <span class="sitePreview">${image(p.images[0])}</span>
   <span class="siteDescription"><span class="caption-3">${t.work[n][1]}</span>
   <span class="heading-4">${t.work[n][0]}</span><span class="body-3">${t.work[n][2]}</span>
   <span class="button-sm">${u[20]} ${out}</span></span></button></article>`;
 const web=p.type===2;
 const badge=web?'':`<span class="open">${p.type===1?i('game-controller'):i('camera')}</span>`;
 return `<article class="project">
 <button data-project="${n}" class="projectButton" aria-label="${u[20]} · ${t.work[n][0]}">
 <span class="thumb art${n}${web?' webPreview':''}">${image(p.images[0])}${badge}</span>
 <span class="cardline"><span class="heading-5">${t.work[n][0]}</span>${out}</span>
 <span class="caption-1">${t.work[n][1]}</span></button></article>`;}).join('');
 document.querySelectorAll('#cards .project').forEach(card=>previews.observe(card));
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.filter===filter));
 refreshFades();
}

function render(){
 t=languages[lang];u=t.ui;
 document.documentElement.lang=lang;
 document.title='Wenjie Lu | '+t.identity.join(' / ');
 document.querySelector('meta[name="description"]').content=t.identity.join(' / ')+'. '+t.intro;
 page.innerHTML=`<div id="top">${header()}
 <main id="main">
 <section class="hero">
 <div class="wrap heroInner">
 <div class="lead">
 <div class="eyebrow caption-3">${t.hello}</div>
 <h1 class="heading-1">Wenjie Lu<span>.</span></h1>
 <ul class="identity title-2" role="list">${t.identity.map(role=>'<li>'+role+'</li>').join('')}</ul>
 <p class="introNote">${t.intro}</p>
 <div class="actions"><a class="primary button-md" href="#apps">${u[5]} ${i('arrow-down')}</a>
 <a class="textlink button-md" href="mailto:${email}">${i('envelope-simple')} ${email} ${out}</a></div></div>
 </div></section>
 <section id="apps" class="wrap block"><div class="sectionHead"><h2 class="heading-2">${t.apps}</h2>
 <a class="textlink button-sm" href="${storeURL}" ${ext}>Wenjie Lu ${out}</a></div>
 <div class="appgrid">${apps.map(([title,id,num],n)=>`<a class="app" href="https://apps.apple.com/nz/app/id${num}" ${ext} title="${u[13]}">
 <img alt="" loading="lazy" src="assets/${id}.webp" width="64" height="64"><span><strong class="heading-6">${title}</strong><span class="body-6">${t.appText[n]}</span></span>${out}</a>`).join('')}</div></section>
 <section id="work" class="wrap block ruled"><span id="civil" aria-hidden="true"></span><span id="web" aria-hidden="true"></span><span id="games" aria-hidden="true"></span>
 <div class="sectionHead"><h2 class="heading-2">${u[7]}</h2><div class="filters">${u.slice(8,12).map((v,n)=>`<button class="button-sm" data-filter="${n}">${v}</button>`).join('')}</div></div>
 <div id="cards" aria-live="polite"></div>
 <div class="more">${arcadeLink(u[12])}</div></section>
 <section class="statement" id="about" aria-labelledby="quote"><div class="wrap about">
   <div class="approach">${t.approach.map(line=>`<p>${line}</p>`).join("")}</div>
   <div class="workGoals"><h2 id="quote" class="heading-3">${t.about}</h2>
   ${t.goals.map(([start,focus,end])=>`<p class="heading-6"><strong>${start}<span>${focus}</span>${end}</strong></p>`).join("")}</div>
 </div></section>
 <section class="wrap block" id="experience">
 <div class="timeline employers"><h2 class="heading-3">${u[14]}</h2><div>
 ${t.jobs.map(([date,title,desc],n)=>{
   const {name,logo}=employers[n];
   return `<article><small class="caption-3">${date}</small>
   <div class="employerName">${logo?`<img loading="lazy" src="${logo}" class="employerLogo" alt="" width="144" height="32">`:""}<h3 class="heading-5">${name}</h3></div>
   <p class="body-1">${title.replace(" / "," /<wbr> ").replace("Project Manager","Project&nbsp;Manager").replace("Site Engineer","Site&nbsp;Engineer")}</p><p class="body-3">${desc}</p>
   ${n===1?`<button type="button" class="jobPhotos button-sm" data-project="10" aria-haspopup="dialog">${i("camera")}${u[22]} · ${projects[10].images.length} ${out}</button>`:""}</article>`;
 }).join('')}</div></div>
 <div class="timeline ruled creative"><h2 class="heading-3">${t.creativeHeading}</h2><div>
 ${t.creativeJobs.map(([date,title],n)=>`<article><small class="caption-3">${date}</small><div class="employerName">${studioMark(n)}<h3 class="heading-5" lang="${lang==='zh-Hans'?'zh-Hans':'en'}">${studios[n][lang==='zh-Hans'?0:1]}</h3></div><p class="body-1">${title}</p></article>`).join('')}</div></div>
</section>
 </main>
 <footer id="contact"><div class="wrap block"><div class="sectionHead"><h2 class="heading-2">${u[15]}</h2><a href="Wenjie-Lu-CV.pdf?v=2" class="outline button-sm" download>${u[21]}${i('download-simple')}</a></div>
 <div class="contact"><a href="mailto:${email}">${i('envelope-simple')}${email}</a><span>${i('map-pin')}${t.area}</span></div>
 <div class="bottom body-6 ruled"><div class="footerIdentity"><span>© Wenjie Lu</span>${languagePicker('footerLanguage')}</div><a href="#top">${u[16]}${i('arrow-up')}</a></div></div></footer></div>`;
 projectCards();portfolioReel.mount();
}

function showModal(content){
 modal.innerHTML=`<button class="close" aria-label="${u[3]}">${i('x')}</button>`+content;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
function showProject(n,zoom=false){
 const p=projects[n], [title,role,short,desc,caution]=t.work[n];
 const buttons=p.images.length>1?`<button data-move="-1" aria-label="${u[18]}">${i('arrow-left')}</button><span class="caption-3" aria-live="polite">${slide+1} / ${p.images.length}</span><button data-move="1" aria-label="${u[19]}">${i('arrow-right')}</button>`:'';
 showModal(`<div class="detail ${n>=6&&p.game?'verticalArt':p.showcase?'siteGallery':p.album?'allgoodGallery':''} ${zoom?'zoom':''}">
 <div class="gallery">
 <div class="pan"><button id="large" aria-label="${zoom?u[24]:u[23]}" aria-pressed="${zoom}">${image(p.images[slide],false)}</button></div>
 <div class="controls">${buttons}<button id="zoom" aria-label="${zoom?u[24]:u[23]}">${i(zoom?'arrow-left':'magnifying-glass-plus')}</button></div></div>
 <div class="copy"><small class="caption-3">${role}</small><h2 class="heading-3" id="dialogTitle">${title}</h2>
 <p class="title-2" aria-live="polite">${p.album?t.allgoodAlt[slide]:short}</p><p class="body-3">${desc}</p>${caution?`<p class="body-6">${caution}</p>`:''}
 ${p.game?`<a class="primary button-md" href="${linkGame(n)}" ${ext}>${i('play-fill')}${u[6]}${out}</a>`:''}</div></div>`);
}
function move(dir){
 const size=projects[activeProject].images.length;
 slide=(slide+dir+size)%size;
 showProject(activeProject,!!$('.zoom'));
 modal.querySelector('[data-move="'+dir+'"]')?.focus({preventScroll:true});
}
function menu(open){
 const b=$('.menu');$('#top').classList.toggle('expanded',open);
 b.setAttribute('aria-expanded',open);document.querySelector('main').inert=open;document.querySelector('footer').inert=open;b.setAttribute('aria-label',open?u[3]:u[2]);
}
page.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;
 if(b.matches('.menu')){menu(!$('.expanded'));if($('.expanded'))$('#nav a').focus();return}
 menu(false);
 if(b.dataset.filter!==undefined){filter=+b.dataset.filter;projectCards();
 if(['#games','#work','#web','#civil'].includes(location.hash)){
  try{history.replaceState(null,'',filter===1?'#games':filter===2?'#web':filter===3?'#civil':'#work')}catch{}
 }}
 if(b.dataset.project!==undefined){activeProject=+b.dataset.project;slide=0;showProject(activeProject)}
});
page.addEventListener('change',e=>{
 if(!e.target.matches('select[data-language]'))return;
 const id=e.target.id;
 const fromFooter=id==='footerLanguage';
 const gap=document.documentElement.scrollHeight-innerHeight-scrollY;
 lang=e.target.value;
 try{localStorage.setItem('wl.language',lang)}catch{}
 render();
 const picker=document.getElementById(id);
 if(fromFooter){
   const bottom=document.documentElement.scrollHeight-innerHeight;
   window.scrollTo({top:bottom-Math.max(0,gap),behavior:'instant'});
 }
 picker.focus({preventScroll:true});
});
modal.addEventListener('click',e=>{
 if(e.target.closest('a.primary')&&projects[activeProject].game)rememberGame(projects[activeProject].game+'-play');
 if(e.target===modal||e.target.closest('.close')){modal.close();return}
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.move)move(+b.dataset.move);
 if(b.id==='large'||b.id==='zoom'){showProject(activeProject,!$('.zoom'));$('#zoom').focus({preventScroll:true})}
});
modal.addEventListener('close',()=>{modal.innerHTML=''});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('.expanded')){menu(false);$('.menu').focus()}
 if(modal.open&&$('[data-move]')&&['ArrowLeft','ArrowRight'].includes(e.key))move(e.key==='ArrowLeft'?-1:1)
});
// Opacity follows the distance travelled through the viewport edge in either direction.
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let fadeFrame=0;
const inRange=new Set();
const fadeObserver=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting,boundingClientRect} of entries){
   if(isIntersecting)inRange.add(target);
   else inRange.delete(target);
 }
 scheduleFades();
},{rootMargin:'200px 0px'});
function refreshFades(){
 fadeObserver.disconnect();inRange.clear();
 const fadeItems=Array.from(page.querySelectorAll(
   '.lead,.sectionHead,.app,.project,.more,.approach,.workGoals,.timeline article,.timeline h2,.contact'
 ));
 if(reduceMotion.matches){
   fadeItems.forEach(el=>el.classList.remove('scrollFade'));
   return;
 }
 for(const el of fadeItems){el.classList.add('scrollFade');fadeObserver.observe(el)}
}
function scheduleFades(){
 if(!fadeFrame&&!reduceMotion.matches)fadeFrame=requestAnimationFrame(paintFades);
}
function paintFades(){
 fadeFrame=0;
 if(reduceMotion.matches)return;
 const h=innerHeight;
 const fadeItems=Array.from(inRange);
 const amounts=fadeItems.map(el=>{
   const box=el.getBoundingClientRect();
   const band=Math.min(144,h*.16,Math.max(56,box.height*.7));
   const distance=Math.min(h-box.top,box.bottom);
   const x=Math.min(1,Math.max(0,distance/band));
   return (x*x*(3-2*x)).toFixed(3);
 });
 fadeItems.forEach((el,n)=>{
   if(el.style.getPropertyValue('--visibility')!==amounts[n]){
     el.style.setProperty('--visibility',amounts[n]);
   }
 });
}
window.addEventListener('scroll',scheduleFades,{passive:true});
window.addEventListener('resize',scheduleFades);
window.addEventListener('pageshow',scheduleFades);
reduceMotion.addEventListener('change',refreshFades);
if('ResizeObserver' in window)new ResizeObserver(scheduleFades).observe(page);

render();


matchMedia('(max-width:760px)').addEventListener('change',()=>menu(false));



