const $=q=>document.querySelector(q), modal=$('#modal'), page=$('#page');
const iconsByName=k=>icons[k], out=iconsByName('arrow-up-right');
const ext='target="_blank" rel="noopener noreferrer"';
const local=location.protocol==='file:', root='https://luwenjieph-cyber.github.io/';
const languageNames={'en-NZ':'English (NZ)','zh-Hans':'简体中文',mi:'Te reo Māori',es:'Español',hi:'हिन्दी'};
const code={'en-NZ':'EN','zh-Hans':'中文',mi:'MI',es:'ES',hi:'HI'};
const words={
 'en-NZ':['Home','Program Development','iOS apps','Web projects','Game development','Pinyin Hero','Word adventure','Type pinyin to fight off monsters.','I use short typing challenges as the combat mechanic. Each correct answer helps the player progress.'],
 'zh-Hans':['返回主站','程序开发','iOS 应用','网站与工具','游戏开发','拼音勇者','拼音冒险','一边练拼音，一边击退怪物。','把拼音输入变成战斗操作。玩家需要根据提示输入拼音，答对后才能继续推进。'],
 mi:['Kāinga','Whanaketanga pūmanawa','Taupānga iOS','Paetukutuku','Whanaketanga kēmu','Pinyin Hero','Kēmu kupu','Patohia te pinyin ki te patu i ngā taniwha.','Ka haere tonu te kaitākaro mā te whakautu tika i ngā pātai pinyin.'],
 es:['Inicio','Desarrollo de software','Aplicaciones iOS','Proyectos web','Desarrollo de videojuegos','Pinyin Hero','Aventura de palabras','Escribe en pinyin para derrotar monstruos.','El combate se basa en ejercicios breves de escritura. Cada respuesta correcta permite avanzar.'],
 hi:['होम','प्रोग्राम विकास','iOS ऐप','वेब प्रोजेक्ट','गेम डेवलपमेंट','Pinyin Hero','शब्दों का खेल','पिनयिन लिखकर राक्षसों से लड़ें।','इस खेल में सही पिनयिन लिखने पर खिलाड़ी आगे बढ़ता है।']
};
const apps=[['Site QA Log','sitelog',6815504776],['TradeDesk','tradedesk',6818493842],['SwipePhoto','swipephoto',6812905912],['RentDesk','rentdesk',6819689509],['LanDesk','landesk',6818502052],['PayrollDesk','payrolldesk',6818493951]];
const web={earthco:[9,'earthco-home','earthco-mobile','earthco-services'],desk:[1,'terrain','workspace'],store:[4,'shop','catalogue']};
const games={ferry:[0,'poster','pier'],watch:[5,'mist'],knock:[3,'knock'],pinyin:[11,'pinyin-hero-lan'],sight:[6,'in-plain-sight'],'last-line':[7,'last-line'],lift:[8,'last-lift']};
const order=['all','apps','web','games'],data={...web,...games};
let lang='en-NZ',filter=order.includes(location.hash.slice(1))?location.hash.slice(1):'all',t,u,l,active,slide=0;
try{const value=localStorage.getItem('wl.language');if(Object.hasOwn(words,value))lang=value}catch{}
const query=new URL(location.href).searchParams.get('lang');if(Object.hasOwn(words,query))lang=query;
const home=()=>local?'../wenjie-home/index.html?lang='+lang:root+'wenjie-home/';
const arcade=()=>(local?'../':'https://luwenjieph-cyber.github.io/')+'wenjie-games/index.html?lang='+({'zh-Hans':'zh',es:'es'}[lang]||'en');
const img=(filename,small=false)=>{
 if(filename==='pinyin-hero-lan')return '../wenjie-games/'+(small?'previews':'posters')+'/'+filename+'.webp';
 const prefix=small&&['terrain','shop','knock','last-lift','in-plain-sight','last-line'].includes(filename)?'thumbs/':'';
 return 'assets/'+prefix+filename+'.webp';
};
function project(code){
 const [n]=data[code];
 return n===11?l.slice(5):t.work[n];
}
function card(id){
 const [name,role,intro]=project(id),asset=data[id][1];
 return `<button class="tile" type="button" data-id="${id}" aria-haspopup="dialog" aria-label="${u[20]} · ${name}">
 <span class="thumb"><img loading="lazy" decoding="async" src="${img(asset,true)}" alt=""></span>
 <span class="cardline"><strong>${name}</strong>${out}</span><span class="caption-1">${id in web?intro:role}</span></button>`;
}
const statement={
 'en-NZ':['Web & iOS Developer','I build apps, websites and games in Auckland, New Zealand.'],
 'zh-Hans':['网站与 iOS 开发者','我在新西兰奥克兰开发应用、网站和游戏。'],
 'mi':['Kaiwhanake tukutuku me iOS','Ka hanga au i ngā taupānga, paetukutuku me ngā kēmu ki Tāmaki Makaurau, Aotearoa.'],
 es:['Desarrollador web y de iOS','Desarrollo aplicaciones, sitios web y juegos en Auckland, Nueva Zelanda.'],
 hi:['वेब और iOS डेवलपर','मैं ऑकलैंड, न्यूज़ीलैंड में ऐप, वेबसाइट और गेम बनाता हूँ।']
};
const email='ljj781325@gmail.com';
function render(){
 t=languages[lang];u=t.ui;l=words[lang];
 document.documentElement.lang=lang;document.title=l[1]+' | Wenjie Lu';
 const homeLink=`<a class="homeLink" href="${home()}"><img alt="" width="32" height="32" src="assets/w-dark.svg">${l[0]}</a>`;
 const links=['#apps','#work','index.html'+(local?'?lang='+lang:'')+'#experience','#contact'];
 const roles=[t.identity[0],t.identity[1],statement[lang][0]];
 const cv=`<a class="button-sm outline cv" href="Wenjie-Lu-CV.pdf?v=6" download="Wenjie-Lu-Software-Web-CV.pdf" title="${u[21]}" aria-label="${u[21]}">${u[4]}${icons['download-simple']}</a>`;
 page.innerHTML=`<a class="skip" href="#main">${u[0]}</a>
 <div id="top">
 <header class="wrap">
 <div class="programBrand"><a class="homeLink" href="${home()}"><img alt="" width="40" height="40" src="assets/w-dark.svg">${l[0]} ${out}</a>
 <a class="arcadeLink arcadeJump" href="${arcade()}"><img alt="" class="arcadeIcon" src="assets/arcade.webp" width="46" height="46">${t.arcade} ${out}</a></div>
 <nav id="nav"><a class="title-4 navHome" href="${home()}">${l[0]}</a>${t.nav.map((v,n)=>`<a class="title-4" href="${links[n]}">${v}</a>`).join('')}</nav>
 <div class="tools"><label class="lang title-4">${icons.globe} ${code[lang]} ${icons['caret-down']}<select id="language" aria-label="${u[1]}">${Object.entries(languageNames).map(([k,v])=>`<option value="${k}" lang="${k}" ${k===lang?'selected':''}>${v}</option>`).join('')}</select></label>
 ${cv}<button class="menu" aria-expanded="false" aria-controls="nav" aria-label="${u[2]}">${icons.list}${icons.x}</button></div>
 </header>
 <main id="main">
 <section class="hero"><div class="wrap heroInner"><div class="lead">
 <div class="eyebrow caption-3">${t.hello}</div><h1 class="heading-1">Wenjie Lu<span>.</span></h1>
 <ul class="identity title-2" role="list">${roles.map(role=>`<li>${role}</li>`).join('')}</ul>
 <p class="introNote">${statement[lang][1]}</p>
 <div class="actions"><a class="primary button-md" href="#work">${u[5]} ${icons['arrow-down']}</a>
 <a class="textlink button-md" href="mailto:${email}">${icons['envelope-simple']} ${email} ${out}</a></div>
 </div></div></section>
 <div class="wrap" id="catalogue">
 <section id="work" class="intro"><div class="sectionHead"><h2 class="heading-2">${l[1]}</h2>
 <div class="browse" role="group" aria-label="${u[7]}">${order.map((key,n)=>`<button type="button" data-show="${key}">${[u[8],t.nav[0],u[10],u[9]][n]}</button>`).join('')}</div></div></section>

 <section class="block" id="apps">
 <div class="sectionHead"><h2 class="heading-2">${l[2]}</h2><a href="https://apps.apple.com/nz/developer/wenjie-lu/id6812905914" ${ext}>App Store ${out}</a></div>
 <div class="appgrid">${apps.map(([name,asset,id],n)=>`<a class="app" href="https://apps.apple.com/nz/app/id${id}" ${ext} title="${u[13]}"><img src="assets/${asset}.webp" width="56" height="56" alt=""><span><strong class="heading-6">${name}</strong><span class="body-6">${t.appText[n]}</span></span>${out}</a>`).join('')}</div></section>
 <section class="block ruled" id="web"><div class="sectionHead"><h2 class="heading-2">${l[3]}</h2></div><div class="grid">${Object.keys(web).map(card).join('')}</div></section>
 <section class="block ruled" id="games"><div class="sectionHead"><h2 class="heading-2">${l[4]}</h2></div><div class="grid">${Object.keys(games).map(card).join('')}</div><a class="primary button-md" href="${arcade()}">${icons['game-controller']}${t.arcade} ${out}</a></section>
 </div></main><footer id="contact"><div class="wrap">
 <div class="sectionHead"><h2 class="heading-2">${u[15]}</h2>${cv}</div>
 <div class="contact"><a href="mailto:${email}">${icons['envelope-simple']}${email}</a><span>${icons['map-pin']}${t.area}</span></div>
 <div class="bottom body-6 ruled">${homeLink}<span>© Wenjie Lu</span><a href="#top">${u[16]}${icons['arrow-up']}</a></div></div></footer></div>`;
 setView(filter);
 portfolioReel.mount();
}
function setView(key){
 filter=key;
 for(const name of order.slice(1)) $('#'+name).hidden=filter!=='all'&&name!==filter;
 for(const b of document.querySelectorAll('[data-show]'))b.setAttribute('aria-pressed',String(b.dataset.show===filter));
 refreshFades();
}
function openProject(zoom=false){
 const [title,role,short,desc,caution]=project(active);
 const collection=data[active].slice(1),alt=active==='earthco'?t.earthcoAlt[slide]:active==='store'?t.alt[6+slide]:title;
 const arrows=collection.length>1?`<button data-dir="-1" aria-label="${u[18]}">${icons['arrow-left']}</button><span class="caption-3" aria-live="polite">${slide+1} / ${collection.length}</span><button data-dir="1" aria-label="${u[19]}">${icons['arrow-right']}</button>`:'';
 modal.innerHTML=`<button class="close" aria-label="${u[3]}">${icons.x}</button><div class="detail ${zoom?'zoom':''}">
 <div class="gallery"><div class="pan"><button id="large" aria-label="${zoom?u[24]:u[23]}"><img src="${img(collection[slide])}" alt="${alt}"></button></div>
 <div class="controls">${arrows}<button id="zoom" aria-label="${zoom?u[24]:u[23]}">${icons[zoom?'arrow-left':'magnifying-glass-plus']}</button></div></div>
 <div class="copy"><small class="caption-3">${role}</small><h2 id="dialogTitle" class="heading-3">${title}</h2><p class="title-2">${short}</p><p class="body-3">${desc}</p>
 ${caution?`<p class="body-6">${caution}</p>`:''}${active in games?`<div class="posts"><a class="primary button-md" href="${arcade()}">${icons['game-controller']}${t.arcade}${out}</a></div>`:''}</div></div>`;
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
function move(dir){
 const count=data[active].length-1;if(count===1)return;
 slide=(slide+dir+count)%count;
 openProject(!!$('.zoom'));
 $('[data-dir="'+dir+'"]').focus({preventScroll:true});
}
page.onclick=e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.dataset.show)setView(b.dataset.show);
 if(b.dataset.id){active=b.dataset.id;slide=0;openProject()}
};
page.onchange=e=>{
 if(e.target.id!=='language')return;
 lang=e.target.value;
 try{localStorage.setItem('wl.language',lang)}catch{}
 render();$('#language').focus({preventScroll:true});
};
modal.onclick=e=>{
 if(e.target===modal||e.target.closest('.close')){modal.close();return}
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.dir)move(+b.dataset.dir);
 if(['large','zoom'].includes(b.id)){openProject(!$('.zoom'));$('#zoom').focus({preventScroll:true})}
};
modal.onclose=()=>modal.innerHTML='';
modal.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}};
function menu(open){
 const button=$('.menu');
 $('#top').classList.toggle('expanded',open);
 button.setAttribute('aria-expanded',String(open));
 button.setAttribute('aria-label',open?u[3]:u[2]);
 $('main').inert=open;$('footer').inert=open;
 if(open)$('#nav a').focus({preventScroll:true});
}
page.addEventListener('click',e=>{
 const link=e.target.closest('a,button');if(!link)return;
 if(link.matches('.menu')){menu(!$('.expanded'));return}
 if($('.expanded'))menu(false);
 const hash=link.getAttribute('href');
 if(hash==='#apps'||hash==='#work')setView('all');
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.expanded')){menu(false);$('.menu').focus()}});
matchMedia('(max-width:760px)').addEventListener('change',()=>menu(false));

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
   '.lead,.sectionHead,.app,.tile,.contact,#games .primary'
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
