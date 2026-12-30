const $=q=>document.querySelector(q);
const page=$('#page'),modal=$('#modal'),civil=document.body.dataset.page==='civil';
const origin='https://luwenjieph-cyber.github.io/';
const local=location.protocol==='file:';
const languageNames={'en-NZ':'English (NZ)','zh-Hans':'简体中文',mi:'Te reo Māori',es:'Español',hi:'हिन्दी'};
const code={'en-NZ':'EN','zh-Hans':'中文',mi:'MI',es:'ES',hi:'HI'};
const email='ljj781325@gmail.com';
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
const cvEditions=[
 {id:'field',file:'Wenjie-Lu-Civil-Only.pdf',download:'Wenjie-Lu-Civil-Only.pdf',version:5},
 {id:'civil',file:'Wenjie-Lu-Civil-CV.pdf',download:'Wenjie-Lu-Civil-CV.pdf',version:5},
 {id:'it',file:'Wenjie-Lu-CV.pdf',download:'Wenjie-Lu-Software-Web-CV.pdf',version:7},
 {id:'combined',file:'Wenjie-Lu-Combined-CV.pdf',download:'Wenjie-Lu-Combined-CV.pdf',version:4}
];
const cvStrings={
 'en-NZ':{names:['Civil site work','Civil & digital tools','Software & web','Combined CV'],detail:['Earthworks, drainage and water supply','Field experience and Site QA Log','Apps, websites and technical art','Civil engineering and software'],label:'English CVs',open:'View',save:'Download'},
 'zh-Hans':{names:['纯土木工程','土木工程与工具','软件与网站开发','综合简历'],detail:['现场施工与工程实践','工程经历与数字工具','应用、网站与技术美术','土木工程与软件开发'],label:'英文简历',open:'查看',save:'下载'},
 mi:{names:['Mahi ā-papa','Pūkaha ā iwi','Pūmanawa me te tukutuku','CV whānui'],detail:['Ngā wheako me ngā pūkenga ā-papa','Ngā mahi me ngā taputapu matihiko','Taupānga, paetukutuku me te toi hangarau','Pūkaha ā iwi me te pūmanawa'],label:'Ngā CV reo Ingarihi',open:'Tirohia',save:'Tikiake'},
 es:{names:['Obra civil','Ingeniería civil','Software y web','CV combinado'],detail:['Trabajo y experiencia en obra','Obras y herramientas digitales','Aplicaciones, sitios web y arte técnico','Ingeniería civil y software'],label:'CV en inglés',open:'Ver',save:'Descargar'},
 hi:{names:['सिर्फ़ सिविल','सिविल इंजीनियरिंग','सॉफ़्टवेयर और वेब','संयुक्त सीवी'],detail:['साइट का काम और व्यावहारिक कौशल','अनुभव और डिजिटल उपकरण','ऐप, वेबसाइट और तकनीकी कला','सिविल इंजीनियरिंग और सॉफ़्टवेयर'],label:'अंग्रेज़ी में सीवी',open:'देखें',save:'डाउनलोड'}
};
const cvURL=entry=>entry.file+'?v='+entry.version;
const cvArt=(entry,small=false)=>!small&&entry.id==='it'?'assets/cv-page.png?v='+entry.version:'assets/cv/'+entry.id+(small?'-small':'')+'.png?v='+entry.version;
const cvSelected=new URLSearchParams(location.search).get('cv');
let activeCV=Math.max(0,cvEditions.findIndex(e=>e.id===cvSelected));
function cvLinks(compact=false){
 const s=cvStrings[lang];
 return `<div class="cvLibrary ${compact?'cvCompact':''}" role="group" aria-label="${s.label}">
 <div class="cvListTitle caption-3">${s.label} · PDF</div>
 <div class="cvRows">${cvEditions.map((item,n)=>`<div data-edition="${n}" class="cvRow${n===activeCV?' isPreviewed':''}">
 <a class="cvOpen" href="${cvURL(item)}" ${ext} aria-label="${s.open} · ${s.names[n]} (PDF)">
 ${compact?'':`<img src="${cvArt(item,true)}" width="34" height="48" alt="" decoding="async">`}
 <span class="cvName"><strong>${s.names[n]}</strong>${compact?'':`<small>${s.detail[n]}</small>`}</span>${out}</a>
 <a class="cvSave" download="${item.download}" href="${cvURL(item)}" title="${s.save} · ${s.names[n]}" aria-label="${s.save} · ${s.names[n]} (PDF)">${i('download-simple')}<span>${s.save}</span></a>
 </div>`).join('')}</div></div>`;
}
function cvPaper(){
 const s=cvStrings[lang],item=cvEditions[activeCV];
 return `<a class="paper" href="${cvURL(item)}" ${ext} aria-label="${s.open} · ${s.names[activeCV]} (PDF)"><img src="${cvArt(item)}" width="993" height="1404" alt="" loading="lazy" decoding="async"><span class="button-sm">${s.names[activeCV]} ${out}</span></a>`;
}
function switchPaper(e){
 const entry=e.target.closest('.cvHero [data-edition]');
 if(!entry||e.pointerType==='touch'||!matchMedia('(min-width:761px)').matches)return;
 const n=Number(entry.dataset.edition),paper=$('.cvHero .paper');
 if(n===activeCV||!paper)return;
 activeCV=n;
 document.querySelectorAll('.cvRow').forEach(row=>row.classList.toggle('isPreviewed',Number(row.dataset.edition)===n));
 paper.outerHTML=cvPaper();
}
page.addEventListener('pointerover',switchPaper);
page.addEventListener('focusin',switchPaper);

function footer(){
 return `<footer id="contact"><div class="wrap block">
 <div class="sectionHead"><h2 class="heading-2">${u[15]}</h2>${civil?`<a class="outline button-sm" href="${galleryURL()}">${i('camera')}${l.photos}</a>` :cvLinks(true)}</div>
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
function contractTitle(n){
 const label=t.jobs[n][3];
 return label?`<p class="body-6 contractTitle">${label} · <span lang="en-NZ">Casual Civil Site &amp; Project Assistant</span></p>`:'';
}
function cvPage(){
 return `<section class="hero cvHero"><div class="wrap heroInner">
 <div class="lead"><div class="eyebrow caption-3">${t.hello}</div>
 <h1 class="heading-1">Wenjie Lu<span>.</span></h1>
 <p class="profileLocation">${i('map-pin')} ${t.area}</p>
 <p class="introNote">${l.intro}</p>
 ${cvLinks()}<div class="actions"><a class="textlink button-md" href="mailto:${email}">${i('envelope-simple')} ${email}</a></div></div>
 ${cvPaper()}
 </div></section>
 <section class="wrap block" id="experience"><div class="timeline employers"><h2 class="heading-3">${u[14]}</h2><div>
 ${t.jobs.map(([date,title,desc],n)=>`<article><small class="caption-3">${date}</small><div class="jobHeading"><img class="employerMark ${n?'plumbingMark':'earthMark'}" src="assets/${n?'allgood-wordmark.webp':'earthco-wordmark.png'}" alt="" width="${n?320:500}" height="${n?293:112}"><h3 class="heading-5">${jobs[n]}</h3></div><p class="body-1">${title}</p>${contractTitle(n)}<p class="body-3">${desc}</p></article>`).join('')}</div></div>
 <div class="timeline ruled creative"><h2 class="heading-3">${t.creativeHeading}</h2><div>${t.creativeJobs.map(([date,title,desc],n)=>`<article>${date?`<small class="caption-3">${date}</small>`:""}<div class="jobHeading">${n===0?'<img class="employerMark jizhiMark" src="assets/jizhi.png" alt="" width="200" height="200">':n===1?'<img class="employerMark studioMark" src="assets/mihoyo.png" alt="" width="356" height="124">':`<a class="studioGameMark" href="https://bns.qq.com/" ${ext} aria-label="Blade &amp; Soul · ${u[17]}"><img src="assets/blade-and-soul.png" width="183" height="85" alt="剑灵 · Blade &amp; Soul"><span>${u[17]} ${out}</span></a>`}<h3 class="heading-5" lang="${lang==='zh-Hans'?lang:'en'}">${studios[n][lang==='zh-Hans'?0:1]}</h3></div><p class="body-1">${title}</p><p class="body-3">${desc}</p></article>`).join('')}</div></div>
 <div class="timeline ruled"><h2 class="heading-3">${l.skills}</h2><div><p class="body-1">${l.skillsText}</p><p class="body-3">${l.languages}</p></div></div>
 </section>
 <section class="wrap block ruled" id="work"><div class="sectionHead"><h2 class="heading-2">${l.projects}</h2></div>
 <div id="web" class="pair">${project(9)}${project(4)}</div>
 </section>`;
}
function siteCard(n){
 const company=n?'allgood':'earthco',asset=n?'allgood-pipework':'formation';
 return `<article class="project"><a class="projectButton" href="${galleryURL(company)}">
 <span class="thumb"> <img src="assets/thumbs/${asset}.webp" loading="lazy" decoding="async" alt="${n?t.allgoodAlt[0]:t.alt[3]}">
 <span class="open">${i('camera')}</span></span>
 <span class="cardline"><span class="heading-5">${jobs[n]}</span>${i('arrow-right')}</span>
 <span class="body-1">${n?t.jobs[n][1]:l.earth}</span>${contractTitle(n)}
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
 if(!civil&&location.hash==='#apps'){location.replace('program.html'+location.search+'#apps');return}
 if(!civil&&location.hash==='#civil'){location.replace('civil.html'+location.search);return}
 if(!civil&&['#games','#about','#cv'].includes(location.hash))window.scrollTo({top:0,behavior:'instant'});
}
render();
legacy();
window.addEventListener('hashchange',legacy);
matchMedia('(max-width:760px)').addEventListener('change',()=>menu(false));

