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
 {id:'field',file:'Wenjie-Lu-Civil-Only.pdf',download:'Wenjie-Lu-Civil-Only.pdf',version:7},
 {id:'civil',file:'Wenjie-Lu-Civil-CV.pdf',download:'Wenjie-Lu-Civil-CV.pdf',version:6},
 {id:'it',file:'Wenjie-Lu-CV.pdf',download:'Wenjie-Lu-Software-Web-CV.pdf',version:8},
 {id:'combined',file:'Wenjie-Lu-Combined-CV.pdf',download:'Wenjie-Lu-Combined-CV.pdf',version:5}
];
const resumeCopy={
 "en-NZ": {
  "intro": "I study civil engineering at Manukau Institute of Technology. I work on site and build apps for crews. I expect to graduate in November 2027.",
  "head": [
   "Civil engineering",
   "Design & technical art",
   "Skills"
  ],
  "skills": [
   "Site measurements, field sketches and drawing checks",
   "AutoCAD and Civil 3D coursework",
   "Swift, JavaScript, web development and UI/UX design"
  ],
  "spoken": "Mandarin (native) and English (working proficiency)",
  "names": [
   "Civil site work",
   "Civil & digital tools",
   "Software & web",
   "Combined CV"
  ],
  "jobs": [
   [
    "Plan work with site supervisors. Arrange deliveries and equipment repairs with suppliers.",
    "Check super silt fences for damage. Take photos and report defects.",
    "Update drawings and draft inspection and test plans for earthworks.",
    "Take minutes at meetings with the client’s consultants."
   ],
   [
    "Helped manage at least five projects, from pipe repairs to home renovations.",
    "Helped replace about 84 m of water pipe on a directional drilling job.",
    "Prepared quotes for clients, scheduled crews and delivered materials to site.",
    "Operated an excavator and helped lay underground pipes and ducts.",
    "Helped recruit workers. Recorded hours on site and submitted reports to Inland Revenue."
   ],
   [
    "Used market research to set the visual direction for new products.",
    "Led a team designing launch posters, illustrations and brochures.",
    "Designed logos and worked with developers on interfaces and animation. Worked with suppliers on materials."
   ],
   [
    "Designed interfaces and drew CG concept art for a new project.",
    "Created particle effects and rendered scenes. Planned animations with level engineers.",
    "Worked with the environment team on backgrounds for character illustrations."
   ],
   [
    "Drew concept art for characters, scenes and backgrounds. Developed sketches into finished illustrations."
   ]
  ]
 },
 "zh-Hans": {
  "intro": "我在马努卡理工学院读土木工程，预计 2027 年 11 月毕业。我有现场施工经验，也开发工地巡检应用。",
  "head": [
   "土木工程",
   "设计与技术美术",
   "技能"
  ],
  "skills": [
   "现场测量、绘制草图、核对施工图",
   "在课程中使用 AutoCAD 和 Civil 3D",
   "Swift、JavaScript、网站开发、界面与交互设计"
  ],
  "spoken": "普通话（母语）和英语（工作交流）",
  "names": [
   "纯土木工程",
   "土木工程与数字工具",
   "软件与网站开发",
   "综合简历"
  ],
  "jobs": [
   [
    "和现场主管安排施工，联系供应商送货、检修设备。",
    "检查加强型拦泥网，拍照记录松动或破损并汇报。",
    "修改施工图，起草土方检查与试验计划，交给团队审核。",
    "参加与业主方顾问的会议，撰写会议纪要。"
   ],
   [
    "协助管理至少 5 个项目，涉及管道补漏、供水管安装和住宅装修。",
    "参与更换约 84 米供水管，施工中采用了定向钻进。",
    "与客户确认施工范围、编制报价、安排班组，采购材料并送到现场。",
    "操作挖掘机，参与铺设地下管线和套管。",
    "参与招聘。在现场记录工时，录入系统后向新西兰税务局汇报。"
   ],
   [
    "参与市场调研和产品设计，确定产品的视觉方向。",
    "带领团队为产品发布制作海报、插图和宣传册。",
    "设计标志，与开发团队一起做界面、交互和动效设计。我也负责联系材料供应商。"
   ],
   [
    "参与新项目开发，负责界面与交互设计，绘制 CG 设计稿。",
    "制作粒子特效、渲染场景，和关卡工程师一起安排动画和场景布局。",
    "与地编工程师合作，为角色插图设计背景。"
   ],
   [
    "负责角色、场景和背景原画，从草图绘制到最终定稿。"
   ]
  ]
 },
 "es": {
  "intro": "Estudio Ingeniería Civil en el Instituto Tecnológico de Manukau. Trabajo en obra y desarrollo aplicaciones para los equipos de campo. Espero graduarme en noviembre de 2027.",
  "head": [
   "Ingeniería civil",
   "Diseño y arte técnico",
   "Habilidades"
  ],
  "skills": [
   "Mediciones, croquis y revisión de planos en obra",
   "Prácticas académicas con AutoCAD y Civil 3D",
   "Swift, JavaScript, desarrollo web y diseño de interfaces"
  ],
  "spoken": "Mandarín nativo e inglés de uso profesional",
  "names": [
   "Obra civil",
   "Obra y herramientas digitales",
   "Software y desarrollo web",
   "Ingeniería civil y software"
  ],
  "jobs": [
   [
    "Planifico el trabajo con los supervisores y coordino las entregas y reparaciones con los proveedores.",
    "Inspecciono las barreras de retención de sedimentos, fotografío los daños y los comunico al equipo.",
    "Actualizo planos y preparo borradores de planes de inspección y ensayo de movimiento de tierras.",
    "Redacto las actas de las reuniones con los consultores del cliente."
   ],
   [
    "Ayudé a gestionar al menos cinco proyectos, desde reparaciones de fugas hasta reformas de viviendas.",
    "Participé en la sustitución de unos 84 m de tubería de agua mediante perforación direccional.",
    "Preparé presupuestos, organicé cuadrillas y entregué materiales en obra.",
    "Manejé una excavadora y ayudé a instalar tuberías y conductos subterráneos.",
    "Apoyé la contratación de personal. Registré horas en obra y envié informes a Inland Revenue."
   ],
   [
    "Definí la línea visual de los productos a partir de estudios de mercado.",
    "Dirigí al equipo que creó carteles, ilustraciones y folletos para los lanzamientos.",
    "Diseñé logotipos y trabajé con desarrolladores en interfaces y animaciones. Coordiné el trabajo con proveedores de materiales."
   ],
   [
    "Diseñé interfaces y dibujé arte conceptual para un nuevo proyecto.",
    "Creé efectos de partículas, rendericé escenas y planifiqué animaciones con los ingenieros de niveles.",
    "Diseñé fondos para las ilustraciones de personajes junto al equipo de entornos."
   ],
   [
    "Dibujé personajes, escenarios y fondos desde los primeros bocetos hasta las ilustraciones finales."
   ]
  ]
 },
 "mi": {
  "intro": "Kei te ako au i te pūkaha ā-iwi ki Manukau Institute of Technology. Ka mahi au i ngā wāhi hanga, ka waihanga taupānga hoki mō ngā kaimahi. Ko taku whāinga kia puta i te Whiringa-ā-rangi 2027.",
  "head": [
   "Pūkaha ā-iwi",
   "Hoahoa me te toi hangarau",
   "Ngā pūkenga"
  ],
  "skills": [
   "Te ine me te tuhi huahua i te wāhi hanga me te arotake mahere",
   "He mahi ako ki AutoCAD me Civil 3D",
   "Swift, JavaScript, whanaketanga paetukutuku me te hoahoa atanga"
  ],
  "spoken": "Hainamana Manarini (reo tuatahi) me te reo Ingarihi mō te mahi",
  "names": [
   "Mahi ā-papa",
   "Mahi ā-papa me ngā taputapu matihiko",
   "Pūmanawa me te tukutuku",
   "Pūkaha ā-iwi me te pūmanawa"
  ],
  "jobs": [
   [
    "Ka whakarite au i ngā mahi me ngā kaiwhakahaere, me te tuku rawa me te whakatika taputapu ki ngā kaiwhakarato.",
    "Ka tirotiro au i ngā taiapa ārai parahua, ka whakaahua i ngā pakaru, ka tuku pūrongo.",
    "Ka whakahou au i ngā tānga hanga, ka tuhi hukihuki i ngā mahere tirotiro me ngā whakamātautau mō ngā mahi whenua.",
    "Ka tuhi au i ngā meneti o ngā hui me ngā kaitohutohu a te kiritaki."
   ],
   [
    "I āwhina au ki te whakahaere i ngā kaupapa e rima neke atu, mai i te whakatika turuturu paipa ki te whakahou whare.",
    "I āwhina au ki te whakakapi i te 84 m pea o te paipa wai mā te keri ahunga.",
    "I whakarite au i ngā utu me ngā wā mahi, ā, i kawe rawa ki te wāhi hanga.",
    "I whakahaere au i te mīhini keri, ā, i āwhina ki te whakatakoto paipa ki raro i te whenua.",
    "I āwhina au ki te kimi kaimahi, i tuhi i ngā hāora mahi, ā, i tuku pūrongo ki Te Tari Taake."
   ],
   [
    "I whakamahi au i ngā rangahau mākete hei whakatau i te aronga ā-ataata o ngā hua.",
    "I ārahi au i te tīma i hoahoa i ngā pānui, ngā pikitia me ngā mātārere mō ngā hua hou.",
    "I hoahoa au i ngā waitohu, i mahi tahi me ngā kaiwhakawhanake i ngā atanga me ngā hākoritanga, ā, i kōrero ki ngā kaiwhakarato rawa."
   ],
   [
    "I hoahoa au i ngā atanga me ngā pikitia ariā mō tētahi kaupapa hou.",
    "I hanga au i ngā pānga matūriki me ngā whakaahua ā-rorohiko. I whakamahere au i ngā hākoritanga me ngā kaipūkaha taumata.",
    "I mahi tahi au me te tīma taiao ki te hanga i ngā papamuri mō ngā whakaahua kiripuaki."
   ],
   [
    "I tuhi au i ngā kiripuaki, ngā tirohanga me ngā papamuri, mai i ngā huahua tuatahi ki ngā pikitia whakamutunga."
   ]
  ]
 },
 "hi": {
  "intro": "मैं Manukau Institute of Technology में सिविल इंजीनियरिंग पढ़ रहा हूँ। मैं साइट पर काम करता हूँ और वहाँ की टीमों के लिए ऐप बनाता हूँ। नवंबर 2027 में मेरी पढ़ाई पूरी होने की उम्मीद है।",
  "head": [
   "सिविल इंजीनियरिंग",
   "डिज़ाइन और तकनीकी कला",
   "कौशल"
  ],
  "skills": [
   "साइट पर माप लेना, स्केच बनाना और ड्रॉइंग जाँचना",
   "पाठ्यक्रम में AutoCAD और Civil 3D का अभ्यास",
   "Swift, JavaScript, वेब डेवलपमेंट और UI/UX डिज़ाइन"
  ],
  "spoken": "मंदारिन मातृभाषा है और कामकाज के लिए अंग्रेज़ी का उपयोग करता हूँ।",
  "names": [
   "सिविल साइट का काम",
   "सिविल व डिजिटल टूल",
   "सॉफ़्टवेयर और वेब",
   "सिविल और सॉफ़्टवेयर"
  ],
  "jobs": [
   [
    "साइट पर्यवेक्षकों के साथ काम की योजना बनाता हूँ और आपूर्तिकर्ताओं से सामग्री और उपकरणों की मरम्मत की व्यवस्था करता हूँ।",
    "गाद रोकने वाली बाड़ की जाँच करता हूँ, नुकसान की तस्वीरें लेता हूँ और टीम को बताता हूँ।",
    "निर्माण के नक्शे संशोधित करता हूँ और मिट्टी के काम के लिए निरीक्षण और परीक्षण योजनाओं का मसौदा बनाता हूँ।",
    "क्लाइंट के सलाहकारों के साथ बैठकों का कार्यवृत्त लिखता हूँ।"
   ],
   [
    "पाइप की मरम्मत से लेकर घरों के नवीनीकरण तक कम से कम पाँच परियोजनाओं के प्रबंधन में मदद की।",
    "दिशात्मक ड्रिलिंग से लगभग 84 मीटर पानी की पाइप बदलने में मदद की।",
    "ग्राहकों के लिए कोटेशन बनाए, काम बाँटा और साइट पर सामग्री पहुँचाई।",
    "एक्सकेवेटर चलाया और भूमिगत पाइप और डक्ट बिछाने में मदद की।",
    "भर्ती में मदद की। साइट पर काम के घंटे दर्ज किए और Inland Revenue को रिपोर्ट भेजी।"
   ],
   [
    "बाज़ार शोध के आधार पर उत्पादों की दृश्य शैली तय की।",
    "नए उत्पादों के पोस्टर, चित्र और ब्रोशर बनाने वाली टीम का नेतृत्व किया।",
    "लोगो बनाए और डेवलपर के साथ इंटरफ़ेस और एनिमेशन पर काम किया। सामग्री आपूर्तिकर्ताओं से भी संपर्क रखा।"
   ],
   [
    "नए प्रोजेक्ट के लिए इंटरफ़ेस और सीजी कॉन्सेप्ट आर्ट बनाए।",
    "पार्टिकल इफ़ेक्ट बनाए और दृश्यों को रेंडर किया। लेवल इंजीनियरों के साथ एनिमेशन की योजना बनाई।",
    "एनवायरनमेंट टीम के साथ पात्रों के चित्रों की पृष्ठभूमि बनाई।"
   ],
   [
    "पात्रों, दृश्यों और पृष्ठभूमियों के शुरुआती स्केच से लेकर अंतिम चित्र तक बनाए।"
   ]
  ]
 }
};
const cvStrings={
 'en-NZ':{names:resumeCopy['en-NZ'].names,label:'English CVs',open:'View',save:'Download'},
 'zh-Hans':{names:resumeCopy['zh-Hans'].names,label:'英文简历',open:'查看',save:'下载'},
 mi:{names:resumeCopy['mi'].names,label:'Ngā CV reo Ingarihi',open:'Tirohia',save:'Tikiake'},
 es:{names:resumeCopy['es'].names,label:'CV en inglés',open:'Ver',save:'Descargar'},
 hi:{names:resumeCopy['hi'].names,label:'अंग्रेज़ी में सीवी',open:'देखें',save:'डाउनलोड'}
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
 <span class="cvName"><strong>${s.names[n]}</strong></span>${out}</a>
 <a class="cvSave" download="${item.download}" href="${cvURL(item)}" title="${s.save} · ${s.names[n]}" aria-label="${s.save} · ${s.names[n]} (PDF)">${i('download-simple')}<span>${s.save}</span></a>
 </div>`).join('')}</div></div>`;
}
function cvPaper(){
 const s=cvStrings[lang],item=cvEditions[activeCV];
 return `<a class="paper" href="${cvURL(item)}" ${ext} aria-label="${s.open} · ${s.names[activeCV]} (PDF)"><img src="${cvArt(item)}" width="993" height="1404" alt="" loading="lazy" decoding="async"></a>`;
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
function keepUnits(text){
 return text.replace(/2027 年 11 月|November 2027|84 米|84 m\b/g,value=>`<span class="keepUnit">${value}</span>`);
}
function cvList(lines){
 return `<ul class="resumeNotes body-3">${lines.map(line=>`<li>${keepUnits(line)}</li>`).join('')}</ul>`;
}
function cvPage(){
 const copy=resumeCopy[lang];
 return `<section class="hero cvHero"><div class="wrap heroInner">
 <div class="lead">
 <h1 class="heading-1">Wenjie Lu<span>.</span></h1>
 <p class="profileLocation">${i('map-pin')} ${t.area}</p>
 <p class="introNote">${keepUnits(copy.intro)}</p>
 ${cvLinks()}<div class="actions"><a class="textlink button-md" href="mailto:${email}">${i('envelope-simple')} ${email}</a></div></div>
 ${cvPaper()}
 </div></section>
 <section class="wrap block" id="experience"><div class="timeline employers"><h2 class="heading-3">${copy.head[0]}</h2><div>
 ${t.jobs.map(([date,title],n)=>`<article><small class="caption-3">${date}</small><div class="jobHeading"><img class="employerMark ${n?'plumbingMark':'earthMark'}" src="assets/${n?'allgood-wordmark.webp':'earthco-wordmark.png'}" alt="" width="${n?320:500}" height="${n?293:112}"><h3 class="heading-5">${jobs[n]}</h3></div><p class="body-1">${title}</p>${contractTitle(n)}${cvList(copy.jobs[n])}</article>`).join('')}</div></div>
 <div class="timeline ruled creative"><h2 class="heading-3">${copy.head[1]}</h2><div>${t.creativeJobs.map(([date,title],n)=>`<article>${date?`<small class="caption-3">${date}</small>`:""}<div class="jobHeading">${n===0?'<img class="employerMark jizhiMark" src="assets/jizhi.png" alt="" width="200" height="200">':n===1?'<img class="employerMark studioMark" src="assets/mihoyo.png" alt="" width="356" height="124">':`<a class="studioGameMark" href="https://bns.qq.com/" ${ext} aria-label="Blade &amp; Soul · ${u[17]}"><img src="assets/blade-and-soul.png" width="183" height="85" alt="剑灵 · Blade &amp; Soul"><span>${u[17]} ${out}</span></a>`}<h3 class="heading-5" lang="${lang==='zh-Hans'?lang:'en'}">${studios[n][lang==='zh-Hans'?0:1]}</h3></div><p class="body-1">${title}</p>${cvList(copy.jobs[n+2])}</article>`).join('')}</div></div>
 <div class="timeline ruled"><h2 class="heading-3">${copy.head[2]}</h2><div>${cvList(copy.skills)}<p class="body-3 spoken">${copy.spoken}</p></div></div>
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

