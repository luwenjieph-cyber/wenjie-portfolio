const langKeys=['en-NZ','zh-Hans','mi','es','hi'];
const names={earthco:'Earthco Civil',allgood:'Allgood Plumbing'};
const categories=['all','earthworks','pipes','road','surfaces','equipment'];
const copy=[
 ['Home','Civil Engineering','Site photos','Search by project, activity or keyword','All companies','All','Earthworks','Pipework','Road work','Reinstatement','Equipment','Copy link','Link copied','No matching photos. Try a different keyword or clear the filters.','Clear filters','Back to top','Previous photo','Next photo','Close','Zoom in','Zoom out','Language','Category','Skip to photos','photos','Link','Photo unavailable'],
 ['返回主站','土木工程','现场相册','搜索项目、工种或关键词','全部公司','全部','土方','管道','道路作业','路面恢复','设备','复制链接','链接已复制','没有找到相关照片，请换个关键词或清除筛选。','清除筛选','返回顶部','上一张','下一张','关闭','放大','还原','语言','工种','跳到照片','张照片','链接','照片暂时无法加载'],
 ['Kāinga','Pūkaha ā iwi','Whakaahua ā-papa','Rapua mā te kaupapa, te mahi, te kupu rānei','Ngā kamupene katoa','Katoa','Mahi whenua','Paipa','Mahi rori','Whakaora papa','Taputapu','Tārua hononga','Kua tāruatia','Kāore he whakaahua i kitea. Whakamātauhia he kupu anō.','Ūkuia ngā tātari','Hoki ki runga','Whakaahua o mua','Whakaahua o muri','Katia','Whakarahi','Whakaiti','Reo','Momo mahi','Haere ki ngā whakaahua','whakaahua','Hononga','Kāore te whakaahua i te wātea'],
 ['Inicio','Ingeniería civil','Fotos de obra','Buscar por proyecto, tarea o palabra clave','Todas las empresas','Todas','Movimiento de tierras','Tuberías','Obras viales','Reposición','Equipos','Copiar enlace','Enlace copiado','No hay resultados. Cambia la búsqueda o borra los filtros.','Borrar filtros','Volver arriba','Foto anterior','Foto siguiente','Cerrar','Ampliar','Reducir','Idioma','Actividad','Saltar a las fotos','fotos','Enlace','Foto no disponible'],
 ['होम','सिविल इंजीनियरिंग','साइट की तस्वीरें','प्रोजेक्ट या काम से खोजें','सभी कंपनियाँ','सभी','मिट्टी का काम','पाइप','सड़क का काम','मरम्मत','उपकरण','लिंक कॉपी करें','लिंक कॉपी हो गया','कोई तस्वीर नहीं मिली। दूसरा शब्द आज़माएँ।','फ़िल्टर हटाएँ','ऊपर जाएँ','पिछली तस्वीर','अगली तस्वीर','बंद करें','बड़ा करें','छोटा करें','भाषा','काम का प्रकार','तस्वीरों पर जाएँ','तस्वीरें','लिंक','तस्वीर उपलब्ध नहीं है']
];
const $=q=>document.querySelector(q);
const modal=$('dialog'),company=$('#company'),query=$('#query'),language=$('#language'),grid=$('#photos'),full=$('#full');
const local=location.protocol==='file:',mainURL='https://luwenjieph-cyber.github.io/wenjie-home/';
const canonical='https://luwenjieph-cyber.github.io/wenjie-portfolio/Civil_Site/';
let lang=0,words=copy[0],cat='all',shown=[],active=null,returnFocus=null,shareTimer,managed=false;
const params=new URLSearchParams(location.search);
try{lang=Math.max(0,langKeys.indexOf(localStorage.getItem('wl.language')))}catch{}
if(langKeys.includes(params.get('lang')))lang=langKeys.indexOf(params.get('lang'));
const norm=s=>s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const typeName=p=>words[5+categories.indexOf(p.category)];
const searchData=new Map(pictures.map(p=>[p.id,norm([p.id,names[p.company],p.category,...copy.map(l=>l[5+categories.indexOf(p.category)]),...p.words,p.keywords].join(' '))]));
const linkIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19"/></svg>';
function urlFor(photo,publicURL=false){
 const u=new URL(publicURL?canonical:location.href);
 u.search='';u.hash='';
 if(company.value)u.searchParams.set('company',company.value);
 if(cat!=='all')u.searchParams.set('type',cat);
 if(query.value.trim())u.searchParams.set('q',query.value.trim().slice(0,90));
 if(local||params.has('lang')||publicURL)u.searchParams.set('lang',langKeys[lang]);
 if(photo)u.hash='photo='+photo.id;
 return u.href;
}
function sync(photo=null,push=false){
 try{
  const href=urlFor(photo);
  if(href!==location.href)history[push?'pushState':'replaceState']({viewer:!!photo&&managed},'',href);
 }catch{}
}
function restore(){
 const args=new URLSearchParams(location.search);
 company.value=Object.hasOwn(names,args.get('company'))?args.get('company'):'';
 query.value=(args.get('q')||'').slice(0,90);
 cat=categories.includes(args.get('type'))?args.get('type'):'all';
 const id=new URLSearchParams(location.hash.slice(1)).get('photo');
 if(modal.open)modal.close();
 active=null;managed=false;
 renderResults();
 if(id){
  const match=shown.find(p=>p.id===id);
  if(match){managed=!!history.state?.viewer;display(match)}else sync();
 }
}
function button(id,symbol,label){
 const b=$(id);b.innerHTML=symbol;b.setAttribute('aria-label',label);b.title=label;
}
function setLanguage(){
 words=copy[lang];document.documentElement.lang=language.value=langKeys[lang];
 document.title=words[2]+' | Wenjie Lu';
 for(const a of document.querySelectorAll('.home')){
  a.querySelector('span').textContent=words[0];a.href=local?'../../wenjie-home/index.html?lang='+language.value:mainURL;
 }
 $('#civil').innerHTML=icons['arrow-left']+words[1];
 $('#civil').href='../civil.html'+(local?'?lang='+language.value:'');
 $('h1').textContent=words[2];
 query.placeholder=words[3];query.setAttribute('aria-label',words[3]);
 company.setAttribute('aria-label',words[4]);company.options[0].text=words[4];
 language.setAttribute('aria-label',words[21]);$('#categories').setAttribute('aria-label',words[22]);
 $('#categories').innerHTML=categories.map((item,i)=>`<button type="button" data-cat="${item}">${words[i+5]}</button>`).join('');
 $('#empty p').textContent=words[13];$('#reset').textContent=words[14];
 $('#up').innerHTML=words[15]+icons['arrow-up'];$('#skip').textContent=words[23];
 button('#share',linkIcon+words[11],words[11]);button('#photoShare',linkIcon,words[11]);
 button('#prev',icons['arrow-left'],words[16]);button('#next',icons['arrow-right'],words[17]);button('#close',icons.x,words[18]);
}
function renderResults(){
 const terms=norm(query.value).split(/\s+/).filter(Boolean);
 shown=pictures.filter(p=>(!company.value||company.value===p.company)&&(cat==='all'||p.category===cat)&&terms.every(term=>searchData.get(p.id).includes(term)));
 for(const b of document.querySelectorAll('[data-cat]'))b.setAttribute('aria-pressed',String(cat===b.dataset.cat));
 $('#empty').hidden=shown.length>0;
 $('#count').textContent=(shown.length===pictures.length?shown.length:shown.length+' / '+pictures.length)+' '+words[24];
 grid.innerHTML=shown.map((p,n)=>`<button class="tile" type="button" data-id="${p.id}" aria-haspopup="dialog"><span class="preview">
 <img alt="" width="${p.width}" height="${p.height}" src="${p.thumb}" decoding="async" loading="${n<4?'eager':'lazy'}">${icons['magnifying-glass-plus']}</span>
 <strong>${p.words[lang]}</strong><small>${names[p.company]} · ${typeName(p)}</small></button>`).join('');
 $('#notice').textContent='';
}
function update(){renderResults();sync()}
function zoom(enlarged){
 modal.classList.toggle('zoomed',enlarged);
 button('#zoom',icons[enlarged?'arrow-left':'magnifying-glass-plus'],words[enlarged?20:19]);
 $('#zoom').setAttribute('aria-pressed',String(enlarged));
 const pan=$('.pan');
 pan.scrollTop=enlarged?(pan.scrollHeight-pan.clientHeight)/2:0;
 pan.scrollLeft=enlarged?(pan.scrollWidth-pan.clientWidth)/2:0;
}
function display(photo){
 active=photo;zoom(false);
 $('#caption').textContent=photo.words[lang];$('#meta').textContent=names[photo.company]+' · '+typeName(photo);
 $('#position').textContent=(shown.indexOf(photo)+1)+' / '+shown.length;
 $('#status').textContent='';
 full.alt=photo.words[lang];full.src=photo.full;
 $('#prev').hidden=$('#next').hidden=shown.length<2;
 if(!modal.open){modal.showModal();$('#close').focus({preventScroll:true})}
}
function move(step){
 if(!active||!shown.length)return;
 display(shown[(shown.indexOf(active)+step+shown.length)%shown.length]);sync(active);
}
function closeViewer(){
 modal.close();active=null;
 if(managed&&history.state?.viewer)history.back();else sync();
 managed=false;
 if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
}
async function share(){
 const target=active?$('#status'):$('#notice'),link=urlFor(active,true);
 clearTimeout(shareTimer);
 try{
  await navigator.clipboard.writeText(link);
  target.textContent=words[12];shareTimer=setTimeout(()=>target.textContent='',3000);
 }catch{window.prompt(words[25],link)}
}
language.onchange=()=>{lang=langKeys.indexOf(language.value);try{localStorage.setItem('wl.language',language.value)}catch{}setLanguage();update()};
company.onchange=query.oninput=update;
$('#categories').onclick=e=>{const b=e.target.closest('[data-cat]');if(b){cat=b.dataset.cat;update()}};
$('#reset').onclick=()=>{query.value=company.value='';cat='all';update();query.focus()};
$('#share').onclick=$('#photoShare').onclick=share;
$('#up').onclick=e=>{e.preventDefault();window.scrollTo({top:0});$('header .home').focus({preventScroll:true})};
grid.onclick=e=>{
 const b=e.target.closest('[data-id]');if(!b)return;
 returnFocus=b;managed=true;display(shown.find(p=>p.id===b.dataset.id));sync(active,true);
};
$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1);
$('#close').onclick=closeViewer;modal.oncancel=e=>{e.preventDefault();closeViewer()};
modal.onclick=e=>{if(e.target===modal)closeViewer()};
full.onerror=()=>$('#status').textContent=words[26];
full.onclick=$('#zoom').onclick=()=>zoom(!modal.classList.contains('zoomed'));
modal.onkeydown=e=>{if(!modal.classList.contains('zoomed')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}};
let start;
full.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
full.addEventListener('touchend',e=>{
 if(!start||modal.classList.contains('zoomed')||!e.changedTouches.length)return;
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;start=null;
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.8)move(dx<0?1:-1);
},{passive:true});
window.addEventListener('popstate',restore);
setLanguage();restore();

