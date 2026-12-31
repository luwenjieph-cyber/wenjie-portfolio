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

const catCopy={
 "en-NZ": {
  "section": "Desktop & mobile pet",
  "filter": "Desktop & mobile",
  "title": "Cat Café",
  "subtitle": "Take your little black cat from your desk to your phone.",
  "lines": [
   "Chestnut lays bricks while you focus. When you take a break, go fishing together.",
   "Serve strawberry milk in a seaside café. Learn 12 recipes and get to know 16 regulars.",
   "Take a walk, bring home a treasure and read the story your pet wrote about it."
  ],
  "alt": [
   "A black kitten in a yellow hard hat lays miniature bricks by a keyboard.",
   "A kitten serves strawberry milk to a yellow chick in a seaside café.",
   "A black kitten holds up a pink shell near a lighthouse and a coastal train."
  ],
  "download": "Download for Windows",
  "details": "Release notes",
  "portable": "Portable",
  "hint": "Free to play on Windows and Android. Saves stay on each device.",
  "preview": "Preview",
  "ios": "iOS · Awaiting review",
  "android": "Download for Android"
 },
 "zh-Hans": {
  "section": "桌面 / 手机宠物",
  "filter": "桌面与手机",
  "title": "猫咖",
  "subtitle": "在电脑桌面养一只小黑猫，也能把它带到手机上。",
  "lines": [
   "你专注工作，栗团戴上小黄帽砌砖。休息时，带它去湖边钓鱼。",
   "在海边开一家小店。从一杯草莓牛奶开始，学会 12 款饮品，认识 16 位熟客。",
   "带小猫去灯塔下散步。捡到的宝贝摆进小窝，背后的故事藏在日记里。"
  ],
  "alt": [
   "小黑猫戴着黄色安全帽，在键盘旁砌砖。",
   "黑猫店长在海边猫咖为小鸡端上草莓牛奶。",
   "海边的灯塔和列车前，小黑猫举起一枚粉色海螺。"
  ],
  "download": "下载 Windows 版",
  "details": "版本说明",
  "portable": "免安装",
  "hint": "免费游玩，无需登录。电脑和手机分别存档。",
  "preview": "预览版",
  "ios": "iOS · 等待审核",
  "android": "下载安卓预览版"
 },
 "mi": {
  "section": "He mōkai mō te papamahi me te waea",
  "filter": "Papamahi me te waea",
  "title": "Cat Café",
  "subtitle": "He hoa ngeru pango mō tō rorohiko me tō waea.",
  "lines": [
   "Whakaritea te wā arotahi. Ka mahi tō ngeru i a koe e mahi ana. Ka mutu, haere ki te hī ika.",
   "Whakahaerehia he kawhe i te taha moana. Akohia ngā tohutaka 12, ā, tūtaki ki ngā kiritaki 16.",
   "Haere tahi ki te takutai. Kawea mai he taonga, ka pānui ai i tōna kōrero i te rātaka."
  ],
  "alt": [
   "E whakatakoto pereki ana te ngeru pōtae kōwhai i te taha o te papapātuhi.",
   "He miraka rōpere mā te pīpī i te kawhe i te taha moana.",
   "He ngeru me tētahi anga māwhero i te taha o te whare rama."
  ],
  "download": "Tikiake mō Windows",
  "details": "Ngā panonitanga",
  "portable": "Kāore he tāutanga",
  "hint": "He koreutu. Ka tiakina tō kēmu ki ia pūrere.",
  "preview": "Putanga arokite",
  "ios": "iOS · Kei te tatari mō te arotake",
  "android": "Tikiake mō Android"
 },
 "es": {
  "section": "Mascota de escritorio y móvil",
  "filter": "Escritorio y móvil",
  "title": "Café Gatuno",
  "subtitle": "Un gatito negro en tu ordenador o en tu móvil.",
  "lines": [
   "Castaña se pone el casco mientras te concentras. En tu descanso, salid a pescar juntos.",
   "Abre una cafetería junto al mar. Prepara 12 bebidas y conoce a 16 clientes habituales.",
   "Pasea hasta el faro, trae un tesoro a casa y descubre su historia en el diario de tu gato."
  ],
  "alt": [
   "Un gatito con casco amarillo coloca ladrillos junto a un teclado.",
   "El gatito le sirve leche de fresa a un pollito junto al mar.",
   "El gatito muestra una caracola rosa frente al faro y el tren costero."
  ],
  "download": "Descargar para Windows",
  "details": "Novedades",
  "portable": "Portátil",
  "hint": "Juega gratis y sin cuenta. Cada dispositivo guarda su propia partida.",
  "preview": "Versión previa",
  "ios": "iOS · En espera de revisión",
  "android": "Descargar para Android"
 },
 "hi": {
  "section": "डेस्कटॉप और मोबाइल पालतू साथी",
  "filter": "डेस्कटॉप और मोबाइल",
  "title": "Cat Café",
  "subtitle": "आपके कंप्यूटर और फ़ोन पर एक नन्ही काली बिल्ली।",
  "lines": [
   "फ़ोकस टाइमर शुरू करें। आपके काम करते समय बिल्ली ईंटें लगाती है। ब्रेक में उसके साथ मछली पकड़ें।",
   "समुद्र किनारे कैफ़े चलाएँ। 12 तरह के पेय बनाना सीखें और 16 नियमित ग्राहकों से मिलें।",
   "बिल्ली के साथ सैर पर जाएँ, कोई ख़ज़ाना घर लाएँ और उसकी कहानी डायरी में पढ़ें।"
  ],
  "alt": [
   "पीला हेलमेट पहने बिल्ली कीबोर्ड के पास ईंटें लगा रही है।",
   "समुद्र किनारे कैफ़े में बिल्ली एक चूज़े को स्ट्रॉबेरी दूध परोस रही है।",
   "लाइटहाउस और ट्रेन के पास बिल्ली एक गुलाबी सीप दिखा रही है।"
  ],
  "download": "Windows के लिए डाउनलोड करें",
  "details": "रिलीज़ की जानकारी",
  "portable": "पोर्टेबल",
  "hint": "मुफ़्त खेलें। हर डिवाइस पर आपकी प्रगति अलग से सेव होती है।",
  "preview": "पूर्वावलोकन",
  "ios": "iOS · समीक्षा की प्रतीक्षा में",
  "android": "Android के लिए डाउनलोड करें"
 }
};
const catAssets=['cat-cafe/focus','cat-cafe/cafe','cat-cafe/explore'];
const catRelease='https://github.com/luwenjieph-cyber/cat-cafe-cats/releases';
let catChoice=0;
function petDownloads(){
 const c=catCopy[lang],icon=icons['download-simple'];
 return `<div class="catDownloads">
  <div class="catActions">
   <a class="catBuild catWin" href="${catRelease}/latest/download/CatCafe.exe" aria-label="${c.download} · 2.29.1">
    ${icon}<span><strong>Windows</strong><small>${c.portable} · 2.29.1</small></span>
   </a>
   <a class="catBuild catDroid" href="${catRelease}/download/android-v1.0.1/CatCafe-1.0.1-Android.apk" aria-label="${c.android} · 1.0.1">
    ${icon}<span><strong>Android</strong><small>${c.preview} · 1.0.1</small></span>
   </a>
  </div>
  <div class="catMeta"><span>${c.ios}</span><a class="catNotes" href="${catRelease}" ${ext}>${c.details}${out}</a></div>
 </div>`;
}
function petSection(){
 const c=catCopy[lang];
 return `<section class="block ruled" id="windows" aria-labelledby="windowsLabel">
  <div class="sectionHead"><h2 class="heading-2" id="windowsLabel">${c.section}</h2></div>
  <article class="catFeature" id="cat-cafe" aria-labelledby="catTitle">
    <button class="catArt" data-id="catcafe" type="button" aria-haspopup="dialog" aria-label="${u[23]} · ${c.title}">
      <img src="${img(catAssets[catChoice])}" loading="lazy" decoding="async" width="1586" height="992" alt="${c.alt[catChoice]}"><span>${icons['magnifying-glass-plus']}</span>
    </button>
    <div class="catCopy">
      <div class="catTitle"><img src="cat-cafe/icon.png?v=2" alt="" width="60" height="60" loading="lazy"><div><span class="catCategory">${c.section}</span><h3 id="catTitle">${c.title}</h3></div></div>
      <p class="catLine" aria-live="polite">${c.lines[catChoice]}</p>
      <div class="catChoices" role="group" aria-label="${c.title}">
        ${catAssets.map((art,i)=>`<button type="button" data-poster="${i}" aria-label="${c.alt[i]}" aria-pressed="${catChoice===i}"><img alt="" loading="lazy" decoding="async" width="256" height="160" src="${img(art+'-sm')}"></button>`).join('')}
      </div>
      ${petDownloads()}
    </div>
  </article>
 </section>`;
}
function selectPoster(i){
 const c=catCopy[lang];
 catChoice=(i+catAssets.length)%catAssets.length;
 const art=$('.catArt img');
 art.src=img(catAssets[catChoice]);art.alt=c.alt[catChoice];
 $('.catLine').textContent=c.lines[catChoice];
 for(const b of document.querySelectorAll('.catChoices button'))b.setAttribute('aria-pressed',String(Number(b.dataset.poster)===catChoice));
}
page.addEventListener('keydown',event=>{
 const choice=event.target.closest('[data-poster]');
 if(!choice||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
 event.preventDefault();
 const i=event.key==='Home'?0:event.key==='End'?2:+choice.dataset.poster+(event.key==='ArrowRight'?1:-1);
 selectPoster(i);
 $(`[data-poster="${catChoice}"]`).focus({preventScroll:true});
});

const order=['all','apps','windows','web','games'],data={...web,...games,catcafe:[-1,...catAssets]};
let lang='en-NZ',filter=location.hash==='#cat-cafe'?'windows':order.includes(location.hash.slice(1))?location.hash.slice(1):'all',t,u,l,active,slide=0;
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
 if(code==='catcafe'){
  const c=catCopy[lang];
  return [c.title,c.section,c.subtitle,c.lines[slide],c.hint];
 }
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
 const cv=`<a class="button-sm outline cv" href="Wenjie-Lu-CV.pdf?v=8" download="Wenjie-Lu-Software-Web-CV.pdf" title="${u[21]}" aria-label="${u[21]}">${u[4]}${icons['download-simple']}</a>`;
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
 <div class="browse" role="group" aria-label="${u[7]}">${order.map((key,n)=>`<button type="button" data-show="${key}">${[u[8],t.nav[0],catCopy[lang].filter,u[10],u[9]][n]}</button>`).join('')}</div></div></section>

 <section class="block" id="apps">
 <div class="sectionHead"><h2 class="heading-2">${l[2]}</h2><a href="https://apps.apple.com/nz/developer/wenjie-lu/id6812905914" ${ext}>App Store ${out}</a></div>
 <div class="appgrid">${apps.map(([name,asset,id],n)=>`<a class="app" href="https://apps.apple.com/nz/app/id${id}" ${ext} title="${u[13]}"><img src="assets/${asset}.webp" width="56" height="56" alt=""><span><strong class="heading-6">${name}</strong><span class="body-6">${t.appText[n]}</span></span>${out}</a>`).join('')}</div></section>
 ${petSection()}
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
 const pet=$('#cat-cafe');
 if(key==='games')$('#games .grid').before(pet);
 else $('#windows').append(pet);
 for(const name of order.slice(1)) $('#'+name).hidden=filter!=='all'&&name!==filter;
 for(const b of document.querySelectorAll('[data-show]'))b.setAttribute('aria-pressed',String(b.dataset.show===filter));
 refreshFades();
}
function openProject(zoom=false){
 const [title,role,short,desc,caution]=project(active);
 const collection=data[active].slice(1),alt=active==='catcafe'?catCopy[lang].alt[slide]:active==='earthco'?t.earthcoAlt[slide]:active==='store'?t.alt[6+slide]:title;
 const arrows=collection.length>1?`<button data-dir="-1" aria-label="${u[18]}">${icons['arrow-left']}</button><span class="caption-3" aria-live="polite">${slide+1} / ${collection.length}</span><button data-dir="1" aria-label="${u[19]}">${icons['arrow-right']}</button>`:'';
 modal.innerHTML=`<button class="close" aria-label="${u[3]}">${icons.x}</button><div class="detail ${zoom?'zoom':''}">
 <div class="gallery"><div class="pan"><button id="large" aria-label="${zoom?u[24]:u[23]}"><img src="${img(collection[slide])}" alt="${alt}"></button></div>
 <div class="controls">${arrows}<button id="zoom" aria-label="${zoom?u[24]:u[23]}">${icons[zoom?'arrow-left':'magnifying-glass-plus']}</button></div></div>
 <div class="copy"><small class="caption-3">${role}</small><h2 id="dialogTitle" class="heading-3">${title}</h2><p class="title-2">${short}</p><p class="body-3">${desc}</p>
 ${caution?`<p class="body-6">${caution}</p>`:''}${active==='catcafe'?petDownloads():''}${active in games?`<div class="posts"><a class="primary button-md" href="${arcade()}">${icons['game-controller']}${t.arcade}${out}</a></div>`:''}</div></div>`;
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
 if(b.dataset.poster!==undefined){selectPoster(Number(b.dataset.poster));return}
 if(b.dataset.show){
   setView(b.dataset.show);
   if(order.includes(b.dataset.show)){
     const url=new URL(location.href);url.hash=b.dataset.show==='all'?'work':b.dataset.show;
     history.replaceState(history.state,'',url);
   }
 }
 if(b.dataset.id){active=b.dataset.id;slide=active==='catcafe'?catChoice:0;openProject()}
};
page.onchange=e=>{
 if(e.target.id!=='language')return;
 lang=e.target.value;
 try{localStorage.setItem('wl.language',lang)}catch{}
 if(!local){
   const url=new URL(location.href);
   if(url.searchParams.has('lang')){url.searchParams.set('lang',lang);history.replaceState(history.state,'',url)}
 }
 render();$('#language').focus({preventScroll:true});
};
modal.onclick=e=>{
 if(e.target===modal||e.target.closest('.close')){modal.close();return}
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.dir)move(+b.dataset.dir);
 if(['large','zoom'].includes(b.id)){openProject(!$('.zoom'));$('#zoom').focus({preventScroll:true})}
};
modal.onclose=()=>{if(active==='catcafe')selectPoster(slide);modal.innerHTML=''};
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
window.addEventListener('hashchange',()=>{
 const target=location.hash.slice(1);
 if(order.includes(target)||target==='cat-cafe'){
  setView(target==='cat-cafe'?'windows':target);
  document.getElementById(target)?.scrollIntoView({block:'start'});
 }
});
reduceMotion.addEventListener('change',refreshFades);
if('ResizeObserver' in window)new ResizeObserver(scheduleFades).observe(page);

render();
