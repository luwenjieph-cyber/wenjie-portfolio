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

  let rainScript;
  function startRain(scene){
    if(current!==scene)return;
    if(!rainScript){
      rainScript=new Promise(resolve=>{
        const script=document.createElement('script');
        script.src='weather.js?v=7';
        script.onload=()=>resolve(ferryWeather);
        script.onerror=()=>resolve(null);
        document.head.append(script);
      });
    }
    rainScript.then(weather=>{
      if(current===scene&&weather)scene.stopRain=weather.mount(scene.layer);
    });
  }
  const connection=navigator.connection;
  const narrow=matchMedia('(max-width:760px)');
  let measuredMbps=0;
  function bandwidth(){
    if(location.protocol==='file:')return Infinity;
    return measuredMbps||connection?.downlink||(narrow.matches?6:15);
  }
  function limited(){
    return connection?.saveData||bandwidth()<8;
  }
  function sampleTransfer(img){
    // Network hints can be stale. Use the poster transfer, ignoring cached
    // responses and time waiting for the server.
    const r=performance.getEntriesByName(img.currentSrc).at(-1);
    if(!r||!r.transferSize||!r.encodedBodySize||r.responseEnd<=r.responseStart)return;
    const mbps=r.encodedBodySize*8/(r.responseEnd-r.responseStart)/1000;
    if(!measuredMbps||!current?.video)measuredMbps=mbps;
  }
  function prepare(id){
    const layer=document.createElement('div');
    layer.className='scene '+(clips.has(id)?'gameplay':id==='fogbound'?'ferry':'artwork');
    layer.dataset.game=id;
    const img=new Image();
    const small=limited();
    img.alt='';img.decoding='async';
    img.fetchPriority=current?'low':'high';
    if(id==='fogbound'){
      const path=small?'assets/compact/':'assets/';
      layer.innerHTML='<picture><source media="(max-width:760px)" srcset="'+path+'poster.webp"></picture><canvas class="rainCanvas"></canvas>';
      layer.firstChild.append(img);
      img.src=path+'cover.webp';
    }else{
      layer.append(img);
      img.src=small?'assets/compact/'+id+'.webp':
        id==='knock'?'assets/knock.webp':'assets/reel/'+id+'.webp'+(clips.has(id)?'?v=6':'');
    }
    const scene={layer,id,ready:img.decode().catch(()=>{})};
    scene.ready.then(()=>{
      sampleTransfer(img);
      scene.decoded=true;
      if(scene===current||scene===next)loadClip(scene);
    });
    return scene;
  }
  // A usable still comes first. Only the visible clip and its immediate successor can load.
  function loadClip(scene){
    if(!scene?.decoded||!clips.has(scene.id)||scene.video||motion.matches||
       !visible||document.hidden||connection?.saveData||/^(slow-2g|2g)$/.test(connection?.effectiveType))return;
    const rate=bandwidth();
    const folder=rate<2.8?'compact/low':rate<12?'compact':'reel';
    const v=document.createElement('video');
    v.muted=true;v.defaultMuted=true;v.playsInline=true;v.preload='auto';
    v.disablePictureInPicture=true;
    v.addEventListener('playing',()=>v.classList.add('playing'));
    v.addEventListener('error',()=>v.classList.remove('playing'));
    scene.layer.append(v);
    scene.video=v;
    v.src='assets/'+folder+'/'+scene.id+'.mp4'+(folder==='reel'?'?v=6':'');
    if(scene===current)play(scene);
  }
  function play(scene){
    const v=scene.video;
    if(!v||!v.paused||v.ended||scene.pendingPlay)return;
    // Some browsers preload just the keyframe. Leave the poster up during
    // that initial burst and avoid starting playback on an empty buffer.
    scene.pendingPlay=true;
    let fallback;
    function start(force=false){
      const inactive=current!==scene||!visible||document.hidden||motion.matches;
      const ahead=v.buffered.length?v.buffered.end(v.buffered.length-1)-v.currentTime:0;
      if(!inactive&&!force&&!v.error&&ahead<Math.min(.85,(v.duration||10)-v.currentTime))return;
      clearTimeout(fallback);
      v.removeEventListener('progress',check);
      v.removeEventListener('loadeddata',check);
      scene.pendingPlay=false;
      if(!inactive&&!v.error)v.play().catch(()=>{});
    }
    function check(){start()}
    v.addEventListener('progress',check);
    v.addEventListener('loadeddata',check);
    fallback=setTimeout(()=>start(true),1100);
    start();
  }
  let first=!document.hidden&&['','#top','#main'].includes(location.hash)?prepare(choose()):null;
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
    if(scene.id==='fogbound')scene.ready.then(()=>startRain(scene));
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
    if(visible&&!document.hidden&&!current){show(first||prepare(choose()));first=null}
    if(!current)return;
    if(!visible||document.hidden||motion.matches){
      current.video?.pause();
      current.video?.classList.remove('playing');
      if(started!==null)elapsed+=performance.now()-started;
      started=null;
      return;
    }
    if(started===null)started=performance.now();
    loadClip(current);
    loadClip(next);
    play(current);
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
