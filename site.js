const $=q=>document.querySelector(q);
const page=$('#page'),modal=$('#modal'),civil=document.body.dataset.page==='civil';
const origin='https://luwenjieph-cyber.github.io/';
const local=location.protocol==='file:';
const languageNames={'en-NZ':'English (NZ)','zh-Hans':'简体中文',mi:'Te reo Māori',es:'Español',hi:'हिन्दी'};
const code={'en-NZ':'EN','zh-Hans':'中文',mi:'MI',es:'ES',hi:'HI'};
const email='ljj781325@gmail.com';
const storeURL='https://apps.apple.com/nz/developer/wenjie-lu/id6812905914';
const apps=[['Site QA Log','sitelog',6815504776],['TradeDesk','tradedesk',6818493842],['SwipePhoto','swipephoto',6812905912],['RentDesk','rentdesk',6819689509],['LanDesk','landesk',6818502052],['PayrollDesk','payrolldesk',6818493951]];
const jobs=['Earthco Civil','Allgood Plumbing'];
const studios=[
 ['杭州极智科技有限公司','Hangzhou Jizhi Technology Co., Ltd.'],
 ['上海米哈游','miHoYo · Shanghai'],
 ['上海剑灵科技有限公司','Shanghai Jianling Technology Co., Ltd.']
];
const files={
 terrain:[1740,1080],workspace:[1740,1080],shop:[788,855],catalogue:[788,855],
 'earthco-home':[1800,840],'earthco-mobile':[780,1808],'earthco-services':[1800,1133]
};
const projects={1:['terrain','workspace'],4:['shop','catalogue'],9:['earthco-home','earthco-mobile','earthco-services']};
const ext='target="_blank" rel="noopener noreferrer"';
const i=n=>icons[n],out=i('arrow-up-right');
let lang='en-NZ',activeProject=0,slide=0,t,u,l;
try{const pref=localStorage.getItem('wl.language');if(Object.hasOwn(labels,pref))lang=pref}catch{}
const explicit=new URLSearchParams(location.search).get('lang');
if(Object.hasOwn(labels,explicit))lang=explicit;
const homeURL=()=>local?'../wenjie-home/index.html?lang='+lang:origin+'wenjie-home/';
const galleryURL=(company='')=>{
 const args=new URLSearchParams();
 if(company)args.set('company',company);
 if(local)args.set('lang',lang);
 return 'Civil_Site/'+(local?'index.html':'')+(args.size?'?'+args:'');
};
function languagePicker(id){
 return `<label class="lang title-4">${i('globe')} ${code[lang]} ${i('caret-down')}
  <select id="${id}" data-language aria-label="${u[1]}">${Object.entries(languageNames).map(([key,label])=>`<option value="${key}" lang="${key}" ${lang===key?'selected':''}>${label}</option>`).join('')}</select></label>`;
}
function homeLink(){return `<a class="homeLink" href="${homeURL()}"><img src="assets/w-dark.svg" alt="" width="32" height="32">${l.home}</a>`}
function header(){
 const links=civil?[['work',l.site],['tools',l.tools],['contact',t.nav[3]]]:[['experience',t.nav[2]],['work',t.nav[1]],['contact',t.nav[3]]];
 return `<a class="skip" href="#main">${u[0]}</a><header class="wrap">
 ${homeLink()}<nav id="nav">${links.map(([id,title])=>`<a class="title-4" href="#${id}">${title}</a>`).join('')}</nav>
 <div class="tools">${languagePicker('language')}<button class="menu" aria-expanded="false" aria-controls="nav" aria-label="${u[2]}">${i('list')}${i('x')}</button></div></header>`;
}
const cvTitles={
 'en-NZ':['Civil CV','Games & Web CV','View'],
 'zh-Hans':['土木工程简历','游戏与互联网简历','预览'],
 mi:['CV pūkaha','CV kēmu me te tukutuku','Tirohia'],
 es:['CV de ingeniería','CV de juegos y web','Ver'],
 hi:['सिविल सीवी','गेम और वेब सीवी','देखें']
};
const cvFiles=['Wenjie-Lu-Civil-CV.pdf?v=1','Wenjie-Lu-CV.pdf?v=4'];
function cvLinks(){
 return `<div class="cvLinks">${cvFiles.map((url,index)=>`<div class="cvChoice">
 <a class="cvPreview" href="${url}" ${ext} aria-label="${cvTitles[lang][2]} · ${cvTitles[lang][index]}">${cvTitles[lang][index]} ${out}</a>
 <a class="cvDownload" href="${url}" download aria-label="${u[4]} · ${cvTitles[lang][index]}" title="${u[21]}">${i('download-simple')}</a>
 </div>`).join('')}</div>`;
}
function footer(){
 return `<footer id="contact"><div class="wrap block">
 <div class="sectionHead"><h2 class="heading-2">${u[15]}</h2>${civil?`<a class="outline button-sm" href="${galleryURL()}">${i('camera')}${l.photos}</a>` :cvLinks()}</div>
 <div class="contact"><a href="mailto:${email}">${i('envelope-simple')}${email}</a><span>${i('map-pin')}${t.area}</span></div>
 <div class="bottom body-6 ruled"><div class="footerIdentity">${homeLink()} <span>© Wenjie Lu</span>${languagePicker('footerLanguage')}</div><a href="#top">${u[16]}${i('arrow-up')}</a></div></div></footer>`;
}
function image(file,alt,thumb=false){
 const [w,h]=files[file];
 return `<img src="assets/${thumb&&['terrain','shop'].includes(file)?'thumbs/':''}${file}.webp" width="${w}" height="${h}" alt="${alt}" ${thumb?'loading="lazy" decoding="async"':''}>`;
}
function project(n){
 const [name,role,short]=t.work[n];
 return `<article class="project"><button class="projectButton" data-project="${n}" aria-haspopup="dialog" aria-label="${u[20]} · ${name}">
 <span class="thumb webPreview art${n}">${image(projects[n][0],name,true)}</span>
 <span class="cardline"><span class="heading-5">${name}</span>${out}</span><span class="body-3">${short}</span></button></article>`;
}
function cvPage(){
 return `<section class="hero cvHero"><div class="wrap heroInner">
 <div class="lead"><div class="eyebrow caption-3">${t.hello}</div>
 <h1 class="heading-1">Wenjie Lu<span>.</span></h1>
 <p class="profileLocation">${i('map-pin')} ${t.area}</p>
 <p class="introNote">${l.intro}</p>
 ${cvLinks()}<div class="actions"><a class="textlink button-md" href="mailto:${email}">${i('envelope-simple')} ${email}</a></div></div>
 <a class="paper" href="Wenjie-Lu-CV.pdf?v=4" ${ext} aria-label="${cvTitles[lang][1]}"><img src="assets/cv-page.png?v=qr1" width="1012" height="1432" alt=""><span class="button-sm">${cvTitles[lang][1]} ${out}</span></a>
 </div></section>
 <section class="wrap block" id="experience"><div class="timeline employers"><h2 class="heading-3">${u[14]}</h2><div>
 ${t.jobs.map(([date,title,desc],n)=>`<article><small class="caption-3">${date}</small><h3 class="heading-5">${jobs[n]}</h3><p class="body-1">${n===1?({'en-NZ':'Civil Site Assistant','zh-Hans':'土木施工现场助理',mi:'Kaiāwhina ā-papa',es:'Asistente de obra',hi:'साइट सहायक'})[lang]:title}</p><p class="body-3">${desc}</p></article>`).join('')}</div></div>
 <div class="timeline ruled creative"><h2 class="heading-3">${t.creativeHeading}</h2><div>${t.creativeJobs.map(([date,title],n)=>`<article><small class="caption-3">${date}</small><h3 class="heading-5" lang="${lang==='zh-Hans'?lang:'en'}">${studios[n][lang==='zh-Hans'?0:1]}</h3><p class="body-1">${title}</p></article>`).join('')}</div></div>
 <div class="timeline ruled"><h2 class="heading-3">${l.skills}</h2><div><p class="body-1">${l.skillsText}</p><p class="body-3">${l.languages}</p></div></div>
 </section>
 <section class="wrap block ruled" id="work"><div class="sectionHead"><h2 class="heading-2">${l.projects}</h2></div>
 <div id="web" class="pair">${project(9)}${project(4)}</div>
 <div id="apps"><div class="sectionHead"><h3 class="heading-3">${t.apps}</h3><a class="textlink button-sm" href="${storeURL}" ${ext}>App Store ${out}</a></div>
 <div class="appgrid">${apps.map(([name,asset,id],n)=>`<a class="app" href="https://apps.apple.com/nz/app/id${id}" ${ext} title="${u[13]}">
 <img alt="" loading="lazy" src="assets/${asset}.webp" width="64" height="64"><span><strong class="heading-6">${name}</strong><span class="body-6">${t.appText[n]}</span></span>${out}</a>`).join('')}</div></div></section>`;
}
function siteCard(n){
 const company=n?'allgood':'earthco',asset=n?'allgood-pipework':'formation';
 return `<article class="project"><a class="projectButton" href="${galleryURL(company)}">
 <span class="thumb"> <img src="assets/thumbs/${asset}.webp" loading="lazy" decoding="async" alt="${n?t.allgoodAlt[0]:t.alt[3]}">
 <span class="open">${i('camera')}</span></span>
 <span class="cardline"><span class="heading-5">${jobs[n]}</span>${i('arrow-right')}</span>
 <span class="body-1">${n?l.pipes:l.earth}</span>
 <span class="body-3">${t.jobs[n][2]}</span></a></article>`;
}
function civilPage(){
 return `<section class="hero civilHero"><div class="heroMedia"><picture>
 <source media="(max-width:760px)" srcset="assets/site-mobile.webp">
 <img fetchpriority="high" src="assets/site-wide.webp" alt=""></picture></div>
 <div class="wrap heroInner"><div class="lead"><div class="eyebrow caption-3">Wenjie Lu</div>
 <h1 class="heading-1">${l.civil}<span>.</span></h1>
 <p class="introNote">${l.field}</p>
 <div class="actions"><a class="primary button-md" href="${galleryURL()}">${i('camera')} ${l.photos} ${i('arrow-right')}</a>
 <a class="textlink button-md" href="#work">${l.site} ${i('arrow-down')}</a></div></div></div></section>
 <section id="work" class="wrap block"><div class="sectionHead"><h2 class="heading-2">${l.site}</h2>
 <a class="textlink button-sm" href="${galleryURL()}">${l.album} ${i('arrow-right')}</a></div>
 <div class="pair">${siteCard(0)}${siteCard(1)}</div></section>
 <section id="tools" class="wrap block ruled"><div class="sectionHead"><h2 class="heading-2">${l.tools}</h2></div>
 <div class="pair">${project(1)}
 <article class="toolApp"><img src="assets/sitelog.webp" loading="lazy" width="72" height="72" alt=""><h3 class="heading-5">Site QA Log</h3>
 <p class="body-3">${l.civilApp}</p>
 <a class="outline button-sm" href="https://apps.apple.com/nz/app/id6815504776" ${ext}>${l.view} ${out}</a></article></div></section>`;
}
function render(){
 t=languages[lang];u=t.ui;l=labels[lang];
 document.documentElement.lang=lang;
 document.title=civil?'Wenjie Lu | '+l.civil:l.profile+' | Wenjie Lu';
 page.innerHTML=`<div id="top">${header()}<main id="main">${civil?civilPage():cvPage()}</main>${footer()}</div>`;
}
function showProject(n,zoom=false){
 const items=projects[n], [title,role,short,desc,caution]=t.work[n];
 const alt=n===9?t.earthcoAlt[slide]:n===4?t.alt[slide+6]:slide?short:t.alt[2];
 modal.innerHTML=`<button class="close" aria-label="${u[3]}">${i('x')}</button>
 <div class="detail ${n===9?'siteGallery':''} ${zoom?'zoom':''}">
 <div class="gallery"><div class="pan"><button id="large" aria-label="${zoom?u[24]:u[23]}" aria-pressed="${zoom}">${image(items[slide],alt)}</button></div>
 <div class="controls"><button data-move="-1" aria-label="${u[18]}">${i('arrow-left')}</button><span class="caption-3" aria-live="polite">${slide+1} / ${items.length}</span>
 <button data-move="1" aria-label="${u[19]}">${i('arrow-right')}</button><button id="zoom" aria-label="${zoom?u[24]:u[23]}">${i(zoom?'arrow-left':'magnifying-glass-plus')}</button></div></div>
 <div class="copy"><small class="caption-3">${role}</small><h2 class="heading-3" id="dialogTitle">${title}</h2>
 <p class="title-2" aria-live="polite">${short}</p><p class="body-3">${desc}</p>${caution?`<p class="body-6">${caution}</p>`:''}</div></div>`;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
function move(dir){
 const count=projects[activeProject].length;
 slide=(slide+dir+count)%count;
 showProject(activeProject,!!$('.zoom'));
 modal.querySelector('[data-move="'+dir+'"]')?.focus({preventScroll:true});
}
function menu(open){
 const b=$('.menu');$('#top').classList.toggle('expanded',open);
 b.setAttribute('aria-expanded',open);$('main').inert=open;$('footer').inert=open;b.setAttribute('aria-label',open?u[3]:u[2]);
}
page.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;
 if(b.matches('.menu')){menu(!$('.expanded'));if($('.expanded'))$('#nav a').focus({preventScroll:true});return}
 menu(false);
 if(b.dataset.project!==undefined){activeProject=+b.dataset.project;slide=0;showProject(activeProject)}
});
page.addEventListener('change',e=>{
 if(!e.target.matches('select[data-language]'))return;
 const id=e.target.id,gap=document.documentElement.scrollHeight-innerHeight-scrollY;
 lang=e.target.value;
 try{localStorage.setItem('wl.language',lang)}catch{}
 try{if(location.search.includes('lang=')){const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url)}}catch{}
 render();
 if(id==='footerLanguage')window.scrollTo({top:document.documentElement.scrollHeight-innerHeight-Math.max(0,gap),behavior:'instant'});
 document.getElementById(id).focus({preventScroll:true});
});
modal.addEventListener('click',e=>{
 if(e.target===modal||e.target.closest('.close')){modal.close();return}
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.move)move(+b.dataset.move);
 if(b.id==='large'||b.id==='zoom'){showProject(activeProject,!$('.zoom'));$('#zoom').focus({preventScroll:true})}
});
modal.addEventListener('close',()=>{modal.innerHTML=''});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('.expanded')){menu(false);$('.menu').focus()}
 if(modal.open&&['ArrowLeft','ArrowRight'].includes(e.key))move(e.key==='ArrowLeft'?-1:1)
});
function legacy(){
 if(!civil&&location.hash==='#civil'){location.replace('civil.html'+location.search);return}
 if(!civil&&['#games','#about','#cv'].includes(location.hash))window.scrollTo({top:0,behavior:'instant'});
}
render();
legacy();
window.addEventListener('hashchange',legacy);
matchMedia('(max-width:760px)').addEventListener('change',()=>menu(false));

