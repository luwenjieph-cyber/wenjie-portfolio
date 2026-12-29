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
function render(){
 t=languages[lang];u=t.ui;l=words[lang];
 document.documentElement.lang=lang;document.title=l[1]+' | Wenjie Lu';
 const homeLink=`<a class="homeLink" href="${home()}"><img alt="" width="32" height="32" src="assets/w-dark.svg">${l[0]}</a>`;
 page.innerHTML=`<a class="skip" href="#main">${u[0]}</a>
 <header id="top" class="wrap">${homeLink}<a class="arcadeJump" href="${arcade()}"><img alt="" src="assets/arcade.webp" width="32" height="32">${t.arcade} ${out}</a>
 <label class="lang title-4">${icons.globe} ${code[lang]} ${icons['caret-down']}<select id="language" aria-label="${u[1]}">${Object.entries(languageNames).map(([k,v])=>`<option value="${k}" lang="${k}" ${k===lang?'selected':''}>${v}</option>`).join('')}</select></label></header>
 <main id="main" class="wrap">
 <section class="intro"><div class="eyebrow caption-3">Wenjie Lu</div>
 <h1 class="heading-1">${l[1]}<span>.</span></h1>
 <div class="browse" role="group" aria-label="${u[7]}">${order.map((key,n)=>`<button type="button" data-show="${key}">${[u[8],t.nav[0],u[10],u[9]][n]}</button>`).join('')}</div></section>
 <section class="block" id="apps">
 <div class="sectionHead"><h2 class="heading-2">${l[2]}</h2><a href="https://apps.apple.com/nz/developer/wenjie-lu/id6812905914" ${ext}>App Store ${out}</a></div>
 <div class="appgrid">${apps.map(([name,asset,id],n)=>`<a class="app" href="https://apps.apple.com/nz/app/id${id}" ${ext} title="${u[13]}"><img src="assets/${asset}.webp" width="56" height="56" alt=""><span><strong class="heading-6">${name}</strong><span class="body-6">${t.appText[n]}</span></span>${out}</a>`).join('')}</div></section>
 <section class="block ruled" id="web"><div class="sectionHead"><h2 class="heading-2">${l[3]}</h2></div><div class="grid">${Object.keys(web).map(card).join('')}</div></section>
 <section class="block ruled" id="games"><div class="sectionHead"><h2 class="heading-2">${l[4]}</h2></div><div class="grid">${Object.keys(games).map(card).join('')}</div><a class="primary button-md" href="${arcade()}">${icons['game-controller']}${t.arcade} ${out}</a></section>
 </main><footer><div class="wrap bottom body-6">${homeLink}<span>© Wenjie Lu</span><a href="#top">${u[16]}${icons['arrow-up']}</a></div></footer>`;
 setView(filter);
}
function setView(key){
 filter=key;
 for(const name of order.slice(1)) $('#'+name).hidden=filter!=='all'&&name!==filter;
 for(const b of document.querySelectorAll('[data-show]'))b.setAttribute('aria-pressed',String(b.dataset.show===filter));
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
render();

