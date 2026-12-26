/* Fogbound Ferry. Phase is always measured in fractions of one 12 second loop. */
const ferryWeather = (() => {
  const duration = 12000, tau = Math.PI * 2;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let elapsed = 0;
  const {sin,cos,exp,floor,max,min,round} = Math;
  const frac = n => n - floor(n);
  function randomStream(seed) {
    return () => {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }
  // Use the same soft light profile for the lantern, scatter in the air and portholes.
  function opticalSpot(rgb) {
    const tex = document.createElement('canvas');
    tex.width = tex.height = 192;
    const g = tex.getContext('2d'), grad = g.createRadialGradient(96,96,0,96,96,96);
    for (const [at,a] of [[0,1],[.12,.86],[.36,.48],[.7,.10],[1,0]])
      grad.addColorStop(at,'rgba('+rgb+','+a+')');
    g.fillStyle = grad;
    g.fillRect(0,0,192,192);
    return tex;
  }
  let amber, white, mist;
  function scene(canvas, photo) {
    amber ??= opticalSpot('255,184,82');
    white ??= opticalSpot('255,244,190');
    mist ??= opticalSpot('122,212,217');
    const ctx = canvas.getContext('2d', {alpha:true});
    const w = photo.clientWidth, h = photo.clientHeight;
    const mobile = matchMedia('(max-width:760px)').matches;
    const ratio = min(devicePixelRatio || 1, mobile?1.5:2, Math.sqrt(1800000/(w*h)));
    canvas.width = round(w*ratio); canvas.height = round(h*ratio);
    ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
    // Project points on the two paintings using the same cover crop as the browser.
    const [iw,ih] = mobile ? [440,660] : [1200,600];
    const scale = max(w/iw,h/ih);
    const pos = getComputedStyle(photo).objectPosition.split(' ').map(v=>parseFloat(v)/100);
    const ox = (w-iw*scale)*pos[0], oy = (h-ih*scale)*pos[1];
    const X = x=>ox+x*scale, Y = y=>oy+y*scale;
    const [bx,by,fx,fy,sx,sy] = mobile ? [396,66,224,211,261,462] : [1110,42,983,264,620,475];
    const lampX=X(bx),lampY=Y(by),faceX=X(fx),faceY=Y(fy);
    const radius=scale*(mobile?72:120);
    const rng = randomStream(137522);
    const depth = min(1.45,max(.74,h/700));
    const drops=[];
    // Each row is a depth band. Integer traversals put every streak back in
    // phase at the wrap. Resampling its x coordinate happens off screen only.
    for (const [density,passes,spread,len,thick,alpha] of [
      [590,7,6,9,.70,.23],[285,13,7,19,.98,.32],[64,21,8,34,1.45,.29]
    ]) {
      const count=round(density*(mobile?1.32:1)*w*h/1000000/(depth*depth));
      for(let i=0;i<count;i++){
        const laps=passes+floor(spread*rng());
        drops.push({laps,offset:rng(),x:rng(),stride:.33+.39*rng(),
          size:len*depth*(.72+.58*rng()),weight:thick*(.74+.46*rng()),
          alpha:alpha*(mobile?1.33:1.1)*(.5+.65*rng()),lean:.285+rng()*.107,angle:rng()*tau});
      }
    }
    const spray=[];
    if(!mobile){
      for(const [x,y,direction,count] of [[531,531,-1,45],[635,532,1,88],[756,520,1,38]]){
        for(let k=0;k<count;k++){
          spray.push({x:X(x+(rng()-.5)*39),y:Y(y+(rng()-.5)*10),
            velocity:direction*(10+43*rng())*scale,height:(3+20*rng())*scale,
            size:(.4+rng()*.98)*scale,angle:tau*rng(),offset:rng(),laps:15+floor(13*rng())});
        }
      }
    }
    function bloom(sprite,x,y,rx,ry,alpha,angle=0) {
      ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.globalAlpha=alpha;
      ctx.drawImage(sprite,-rx,-ry,rx*2,ry*2);ctx.restore();
    }
    function draw(phase) {
      const a=phase*tau, gust=.57*sin(a*2)+.29*sin(5*a+.7)+.14*cos(7*a);
      const beam=Math.pow(.5+.5*cos(2*a-1),3);
      const tilt=(mobile?-.376:-.243)+.028*sin(2*a-1);
      ctx.clearRect(0,0,w,h);
      ctx.globalCompositeOperation='lighter';
      // Light scattered by rain in the existing lighthouse beam.
      const reach=(mobile?118:258)*scale;
      bloom(amber,lampX-reach*.36*cos(tilt),lampY-reach*.36*sin(tilt),
        reach*.55,reach*.084,.04+.24*beam,tilt);
      bloom(amber,lampX,lampY,scale*58,scale*49,.10+.38*beam);
      bloom(white,lampX,lampY,scale*16,scale*12,.19+.52*beam);
      bloom(white,lampX,lampY,scale*46,scale*2,.30*beam,tilt*.15);
      for(let j=0;j<4;j++) {
        const flicker=.058+.035*sin(3*a+j)+.022*sin(7*a-j*2);
        bloom(amber,X(sx+(j-1.5)*(mobile?23:35)),Y(sy+(j%2?2:-5)),
          scale*27,scale*15,flicker);
      }
      if(!mobile) {
        bloom(mist,X(455+52*cos(a)),Y(467+9*sin(3*a)),214*scale,52*scale,.06+.032*gust,-.08);
        bloom(mist,X(508+29*cos(a)),Y(235+18*sin(a*2)),144*scale,88*scale,.033+.02*sin(2*a),-.63);
      }
      const wind=.064*gust;
      for (const d of drops) {
        const age=phase*d.laps+d.offset, lap=floor(age)%d.laps;
        const y=(frac(age)*(h+120))-60;
        if(y<0||y>h+d.size)continue;
        const slope=d.lean+wind+.019*sin(a*3+d.angle);
        const x=frac(d.x+lap*d.stride)*(w+h*.49+60)-y*slope-30;
        if(x < -24 || x > w)continue;
        const dx=(x-faceX)/radius,dy=(y-faceY)/radius;
        const face=1-.76*max(0,1-(dx*dx+dy*dy)*.72);
        const copy=mobile?1:.41+.59*min(1,max(0,(x/w-.23)*3.5));
        const sweep=.79+.16*sin(3*a+x*.008+y*.002)+.05*cos(a*9+d.angle);
        const delta=lampX-x;
        const lit=delta>0&&delta<reach&&Math.abs(y-lampY+delta*tilt)<(12*scale+.09*delta);
        ctx.globalAlpha=d.alpha*copy*face*sweep*(lit?1.42:1);
        ctx.strokeStyle=lit?'#ffc06b':'#a7dce8';
        ctx.lineWidth=d.weight;
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+d.size*slope,y-d.size);ctx.stroke();
      }
      // The spray follows ballistic arcs with a soft rise and decay at the bow.
      ctx.fillStyle='#c4eeee';
      for(const s of spray){
        const t=frac(phase*s.laps+s.offset);
        const crest=.5+.5*sin(a*5+s.x*.026+.36*sin(a*7));
        const x=s.x+s.velocity*t,y=s.y-4*t*(1-t)*s.height*(.42+crest);
        ctx.globalAlpha=(.08+.48*crest)*sin(Math.PI*t);
        ctx.fillRect(x,y,s.size,s.size);
      }
      ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
    }
    return draw;
  }
  function mount(hero) {
    const photo=hero.querySelector('picture img');
    const canvas=hero.querySelector('.rainCanvas');
    if(!canvas.getContext('2d'))return;
    let draw, interval, raf=0, inView=false, origin=null, painted=-Infinity;
    function tick(now) {
      if(origin===null)origin=now-elapsed;
      elapsed=(now-origin)%duration;
      if(now-painted>=interval){
        draw(elapsed/duration);
        painted=now;
      }
      raf=requestAnimationFrame(tick);
    }
    function reconcile() {
      const active=draw && inView && !document.hidden && !reduced.matches;
      if(active&&!raf)raf=requestAnimationFrame(tick);
      if(!active&&raf){cancelAnimationFrame(raf);raf=0;origin=null;painted=-Infinity}
      if(reduced.matches)canvas.getContext('2d').clearRect(0,0,canvas.width,canvas.height);
    }
    function resize() {
      if(!photo.clientWidth||!photo.clientHeight)return;
      interval=1000/(photo.clientWidth<=760?30:60)-1;
      if(!reduced.matches){draw=scene(canvas,photo);draw(elapsed/duration)}
      reconcile();
    }
    const observer=new IntersectionObserver(entries=>{inView=entries.at(-1).isIntersecting;reconcile()});
    const dimensions=new ResizeObserver(resize);
    observer.observe(photo);dimensions.observe(photo);
    document.addEventListener('visibilitychange',reconcile);
    reduced.addEventListener('change',resize);
    return ()=>{
      observer.disconnect();dimensions.disconnect();cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange',reconcile);
      reduced.removeEventListener('change',resize);
    };
  }
  return {mount};
})();


