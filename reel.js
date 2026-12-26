/* Backgrounds use this browser's remaining list. Only a displayed scene counts. */
const portfolioReel=(()=>{
  const games=['fogbound','lastline','mistwatch','pinyin','sight','lift','knock'];
  const clips=new Set(['lastline','mistwatch','pinyin']);
  const storageKey='wl.hero.v1',motion=matchMedia('(prefers-reduced-motion: reduce)');
  const duration=10000,preloadAt=5000;
  let left=[],last;
  try{
    const saved=JSON.parse(localStorage.getItem(storageKey));
    if(games.includes(saved?.last)&&Array.isArray(saved.left)&&saved.left.length<games.length&&
       saved.left.every(id=>games.includes(id)&&id!==saved.last)&&new Set(saved.left).size===saved.left.length){
      ({left,last}=saved);
    }
  }catch{}
  function choose(){
    if(!left.length)left=games.slice();
    const choices=left.filter(id=>id!==last);
    return choices[Math.floor(Math.random()*choices.length)];
  }
  function remember(id){
    last=id;
    left=left.filter(game=>game!==id);
    try{localStorage.setItem(storageKey,JSON.stringify({left,last}))}catch{}
  }

  const stage=document.createElement('div');
  stage.className='heroMedia';
  stage.setAttribute('aria-hidden','true');
  let visible=false,current,next,timer,started=null,elapsed=0;

  function prepare(id){
    const layer=document.createElement('div');
    layer.className='scene '+(clips.has(id)?'gameplay':id==='fogbound'?'ferry':'artwork');
    layer.dataset.game=id;
    const img=new Image();
    img.alt='';
    img.fetchPriority=current?'low':'high';
    if(id==='fogbound'){
      layer.innerHTML='<picture><source media="(max-width:760px)" srcset="assets/poster.webp"></picture><canvas class="rainCanvas"></canvas>';
      layer.firstChild.append(img);
      img.src='assets/cover.webp';
    }else{
      layer.append(img);
      img.src=id==='knock'?'assets/knock.webp':'assets/reel/'+id+'.webp'+(clips.has(id)?'?v=5':'');
    }
    const scene={layer,id,ready:img.decode().catch(()=>{})};
    if(clips.has(id)&&!motion.matches&&!navigator.connection?.saveData){
      const v=document.createElement('video');
      v.muted=true;v.defaultMuted=true;v.playsInline=true;v.preload='auto';
      v.disablePictureInPicture=true;
      v.src='assets/reel/'+id+'.mp4?v=5';
      v.addEventListener('playing',()=>v.classList.add('playing'));
      v.addEventListener('error',()=>v.classList.remove('playing'));
      layer.append(v);
      scene.video=v;
    }
    return scene;
  }
  function show(scene){
    const old=current;
    current=scene;
    next=null;
    remember(scene.id);
    stage.append(scene.layer);
    if(old){
      old.video?.pause();
      old.stopRain?.();
      old.layer.classList.add('leaving');
      setTimeout(()=>{
        old.layer.remove();
        if(old.video){old.video.removeAttribute('src');old.video.load()}
      },850);
    }
    if(scene.id==='fogbound')scene.stopRain=ferryWeather.mount(scene.layer);
    elapsed=0;started=null;
  }
  function advance(){
    if(started===null)return;
    if(!next)next=prepare(choose());
    const remaining=duration-elapsed-(performance.now()-started);
    if(remaining>0){timer=setTimeout(advance,remaining);return}
    const pending=next;
    pending.ready.then(()=>{
      if(started===null||next!==pending)return;
      show(pending);sync();
    });
  }
  function sync(){
    clearTimeout(timer);
    if(visible&&!document.hidden&&!current)show(prepare(choose()));
    if(!current)return;
    if(!visible||document.hidden||motion.matches){
      current.video?.pause();
      current.video?.classList.remove('playing');
      if(started!==null)elapsed+=performance.now()-started;
      started=null;
      return;
    }
    if(started===null)started=performance.now();
    const v=current.video;
    if(v&&v.paused&&!v.ended)v.play().catch(()=>{});
    const due=next?duration:preloadAt;
    timer=setTimeout(advance,Math.max(0,due-elapsed-(performance.now()-started)));
  }
  const observer=new IntersectionObserver(entries=>{
    visible=entries.at(-1).isIntersecting;sync();
  });
  observer.observe(stage);
  document.addEventListener('visibilitychange',sync);
  motion.addEventListener('change',sync);
  function mount(){
    // Keep the same scene, clock and shuffle bag when the language changes.
    document.querySelector('.hero').prepend(stage);
    sync();
  }
  return {mount};
})();
