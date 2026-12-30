(function(){var h=document.documentElement,l=document.getElementById('ld');window.__ldok=1;if(!l)return;if(!h.classList.contains('ld')){l.remove();return}
try{sessionStorage.setItem('ld','1')}catch(e){}
var n=l.querySelector('.ld-n'),btn=l.querySelector('.ld-go'),tip=l.querySelector('.ld-tip'),t0=0,D=1700,done=false,ready=false,live=true;
var small=innerWidth<640,S=[],W=innerWidth,H=innerHeight,FL;
function floor(){return H-(small?58:64)}
var defs=[['astra','ph'],['foodmenu','ph'],['me','me'],['novaro','ph'],['ridenow','ph'],['flower','fl'],['nexus','ph'],['habita','ph'],['star','fl']];
if(small)defs=defs.filter(function(d){return d[0]!=='nexus'&&d[0]!=='star'});
var svgs={flower:'<svg viewBox="0 0 100 100"><g fill="#F0A6BD"><ellipse cx="50" cy="24" rx="17" ry="24"/><ellipse cx="50" cy="24" rx="17" ry="24" transform="rotate(72 50 50)"/><ellipse cx="50" cy="24" rx="17" ry="24" transform="rotate(144 50 50)"/><ellipse cx="50" cy="24" rx="17" ry="24" transform="rotate(216 50 50)"/><ellipse cx="50" cy="24" rx="17" ry="24" transform="rotate(288 50 50)"/></g><circle cx="50" cy="50" r="13" fill="#F7D36B"/></svg>',star:'<svg viewBox="0 0 100 100"><path d="M50 4C54 34 66 46 96 50C66 54 54 66 50 96C46 66 34 54 4 50C34 46 46 34 50 4Z" fill="#D0577F"/></svg>'};
defs.forEach(function(d,i){var e=document.createElement('div');e.className='ld-s '+d[1];var w=d[1]==='ph'?(small?66:104):d[1]==='me'?(small?62:88):(small?46:62);e.style.width=w+'px';
 if(svgs[d[0]])e.innerHTML=svgs[d[0]];else{var im=new Image();im.alt='';im.draggable=false;im.src='assets/ld/'+d[0]+(d[1]==='me'?'.jpg':'.webp');e.appendChild(im)}
 l.appendChild(e);var hh=d[1]==='ph'?w*2.17:w;
 S.push({el:e,w:w,h:hh,x:(W-w)*(.06+.88*((i*0.618)%1)),y:-hh-80-i*90,vx:(Math.random()-.5)*120,vy:0,r:(Math.random()-.5)*40,vr:(Math.random()-.5)*60,drag:false,delay:300+i*120,on:false});});
var last=performance.now();
function step(t){if(!live)return;var dt=Math.min(.033,(t-last)/1000);last=t;FL=floor();
 S.forEach(function(s){if(!s.on){if(t-st<s.delay)return;s.on=true;s.el.classList.add('on')}
  if(!s.drag){s.vy+=2600*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.r+=s.vr*dt;
   if(s.x<-s.w*.3){s.x=-s.w*.3;s.vx=Math.abs(s.vx)*.6}if(s.x>W-s.w*.7){s.x=W-s.w*.7;s.vx=-Math.abs(s.vx)*.6}
   if(s.y+s.h>FL){s.y=FL-s.h;if(s.vy>0)s.vy*=-.42;if(Math.abs(s.vy)<60)s.vy=0;s.vx*=.9;s.vr*=.8;if(Math.abs(s.vx)<4)s.vx=0}}
  s.el.style.transform='translate3d('+s.x.toFixed(1)+'px,'+s.y.toFixed(1)+'px,0) rotate('+s.r.toFixed(1)+'deg)'});
 requestAnimationFrame(step)}
var z=3;
S.forEach(function(s){var px,py,hist=[];
 s.el.addEventListener('pointerdown',function(e){e.preventDefault();s.el.setPointerCapture(e.pointerId);s.drag=true;s.on=true;s.el.classList.add('on');s.el.classList.add('drag');s.el.style.zIndex=++z;px=e.clientX-s.x;py=e.clientY-s.y;hist=[[e.clientX,e.clientY,e.timeStamp]];s.vx=s.vy=0});
 s.el.addEventListener('pointermove',function(e){if(!s.drag)return;s.x=e.clientX-px;s.y=e.clientY-py;hist.push([e.clientX,e.clientY,e.timeStamp]);if(hist.length>6)hist.shift();var dx=hist[hist.length-1][0]-hist[0][0];s.r+=(dx*.02-s.r*.02)});
 function up(e){if(!s.drag)return;s.drag=false;s.el.classList.remove('drag');var a=hist[0],b=hist[hist.length-1],dtt=Math.max(16,b[2]-a[2])/1000;if(b[2]-a[2]<160&&hist.length>1){s.vx=Math.max(-3000,Math.min(3000,(b[0]-a[0])/dtt));s.vy=Math.max(-3600,Math.min(3000,(b[1]-a[1])/dtt))}s.vr=s.vx*.08}
 s.el.addEventListener('pointerup',up);s.el.addEventListener('pointercancel',up)});
addEventListener('resize',function(){W=innerWidth;H=innerHeight});
// counter
function tick(t){var p=Math.min(1,(t-t0)/D),e=1-Math.pow(1-p,3);n.textContent=Math.round(e*100);l.style.setProperty('--p',e);if(p<1)requestAnimationFrame(tick);else{ready=true;l.classList.add('ready')}}
var st=performance.now();
function start(){if(t0)return;l.classList.add('go');t0=st=last=performance.now();requestAnimationFrame(tick);requestAnimationFrame(step)}
var f=(document.fonts&&document.fonts.load)?document.fonts.load('1em "Alex Brush"'):Promise.resolve();
Promise.race([f,new Promise(function(r){setTimeout(r,1500)})]).then(start,start);
// hold to enter
var hv=0,holding=false,hr=0,HOLD=650;
function hloop(){var now=performance.now(),d=now-hr;hr=now;hv+=(holding?d/HOLD:-d/250);hv=Math.max(0,Math.min(1,hv));btn.style.setProperty('--h',hv);if(hv>=1)return enter();if(holding||hv>0)requestAnimationFrame(hloop)}
function hold(e){if(!ready||done)return;if(e)e.preventDefault();if(!holding){holding=true;btn.classList.add('hold');hr=performance.now();requestAnimationFrame(hloop)}}
function rel(){if(!holding)return;holding=false;btn.classList.remove('hold');if(hv<1&&!done){tip.textContent='Keep holding…';btn.classList.remove('nudge');void btn.offsetWidth;btn.classList.add('nudge')}}
btn.addEventListener('pointerdown',hold);btn.addEventListener('pointerup',rel);btn.addEventListener('pointerleave',rel);btn.addEventListener('pointercancel',rel);
btn.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){if(!e.repeat)hold(e);else e.preventDefault()}});btn.addEventListener('keyup',function(e){if(e.key==='Enter'||e.key===' ')rel()});
btn.addEventListener('contextmenu',function(e){e.preventDefault()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!done)enter()});
// magnetic button on mouse
if(matchMedia('(pointer:fine)').matches)l.addEventListener('pointermove',function(e){if(!ready)return;var r=btn.getBoundingClientRect(),cx=r.left+r.width/2-(parseFloat(btn.style.getPropertyValue('--mx'))||0),cy=r.top+r.height/2-(parseFloat(btn.style.getPropertyValue('--my'))||0),dx=e.clientX-cx,dy=e.clientY-cy,dd=Math.hypot(dx,dy);if(dd<150){btn.style.setProperty('--mx',dx*.25+'px');btn.style.setProperty('--my',dy*.25+'px');btn.style.setProperty('--s',1.06)}else{btn.style.setProperty('--mx','0px');btn.style.setProperty('--my','0px');btn.style.setProperty('--s',1)}});
function enter(){if(done)return;done=true;holding=false;S.forEach(function(s){s.drag=false;s.on=true;s.vy=-1800-Math.random()*900;s.vx=(Math.random()-.5)*900;s.vr=(Math.random()-.5)*500});
 setTimeout(function(){l.classList.add('out');h.classList.remove('ld');setTimeout(function(){live=false;l.remove()},1100)},220)}
})();
(function(){
  var root=document.getElementById('root'), html=document.documentElement;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  // theme
  function applyTheme(){var d=html.dataset.theme==='dark';root.dataset.dark=d;document.querySelectorAll('[data-theme-toggle]').forEach(function(b){b.setAttribute('aria-pressed',d);b.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')});}
  document.querySelectorAll('[data-theme-toggle]').forEach(function(b){b.addEventListener('click',function(){var d=html.dataset.theme!=='dark';if(d)html.dataset.theme='dark';else delete html.dataset.theme;try{localStorage.setItem('theme',d?'dark':'light')}catch(e){}applyTheme();});});
  applyTheme();
  // clock
  function tick(){var t=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});document.querySelectorAll('[data-time]').forEach(function(e){e.textContent=t});}
  tick();setInterval(tick,30000);
  // cursor pill
  var cur=document.getElementById('cursor'),mx=0,my=0,cx=0,cy=0,hover=false,about=document.getElementById('aboutStage');
  document.addEventListener('mousemove',function(e){mx=e.clientX+16;my=e.clientY+16;
    if(about&&!reduce.matches){var r=about.getBoundingClientRect();if(e.clientY>r.top&&e.clientY<r.bottom){about.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));about.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3));}}});
  document.querySelectorAll('[data-cursor]').forEach(function(a){a.addEventListener('mouseenter',function(){hover=true;cur&&cur.classList.add('on')});a.addEventListener('mouseleave',function(){hover=false;cur&&cur.classList.remove('on')});});
  /* cursor pill: only on mouse devices, and the loop sleeps once the pill has caught up */
  var fine=window.matchMedia('(hover: hover) and (pointer: fine)').matches,running=false;
  function loop(){var k=reduce.matches?1:.22;cx+=(mx-cx)*k;cy+=(my-cy)*k;cur.style.transform='translate3d('+cx+'px,'+cy+'px,0) rotate('+(hover?-6:0)+'deg)';if(Math.abs(mx-cx)+Math.abs(my-cy)>.3)requestAnimationFrame(loop);else running=false;}
  if(cur&&fine)window.addEventListener('pointermove',function(){if(!running){running=true;requestAnimationFrame(loop);}},{passive:true});
  // reveals
  var rv=document.querySelectorAll('[data-reveal]');
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.1});rv.forEach(function(el){io.observe(el)});}else rv.forEach(function(el){el.classList.add('in')});
  // services
  var svc=document.querySelectorAll('[data-svc]'),txt=document.querySelector('[data-svc-text]');
  var scs=document.querySelectorAll('.wid .sc');function pick(b){svc.forEach(function(x){x.setAttribute('aria-selected',x===b)});if(txt)txt.textContent=b.dataset.text;scs.forEach(function(c){c.classList.toggle('on',c.dataset.sc===b.dataset.svc)});}
  var cur=0,tm=null,vis=true,box=document.querySelector('.wid');
  function go(i){cur=(i+svc.length)%svc.length;pick(svc[cur]);}
  function loop(){clearTimeout(tm);if(!vis)return;tm=setTimeout(function(){go(cur+1);loop();},7000);}
  svc.forEach(function(b,i){b.addEventListener('click',function(){go(i);loop();});});
  if(svc.length){go(0);
    if(box&&'IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){var was=vis;vis=e.isIntersecting;if(vis&&!was)loop();if(!vis)clearTimeout(tm);});}).observe(box);}
    loop();}
  // kind-word hearts (copies stay in sync)
  document.querySelectorAll('[data-like]').forEach(function(b){b.addEventListener('click',function(){var j=b.dataset.like,on=b.dataset.on!=='true';
    document.querySelectorAll('[data-like="'+j+'"]').forEach(function(x){x.dataset.on=on;x.setAttribute('aria-pressed',on);x.setAttribute('aria-label',on?'Unlike this kind word':'Like this kind word');var p=x.querySelector('path');if(p)p.setAttribute('fill',on?'#D0577F':'none');});});});
})();
(function(){
  var chips=document.querySelectorAll('[data-filter]'),cards=document.querySelectorAll('.pj');if(!chips.length)return;
  function apply(f){chips.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.filter===f?'true':'false')});
    cards.forEach(function(k){var show=k.dataset.type===f;k.hidden=!show;if(show){k.style.animation='none';k.offsetHeight;k.style.animation='';}});}
  chips.forEach(function(c){c.addEventListener('click',function(){apply(c.dataset.filter)})});
  function reset(){apply('mobile')}
  reset();window.addEventListener('pageshow',reset);
})();
(function(){if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelectorAll('video.pv').forEach(function(v){v.removeAttribute('autoplay');v.pause()});})();
(function(){var f=document.querySelectorAll('details.fq');f.forEach(function(d){d.addEventListener('toggle',function(){if(d.open)f.forEach(function(o){if(o!==d)o.open=false})})});})();
(function(){document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){var t=b.dataset.copy,o=b.textContent;function done(){b.textContent='Copied!';setTimeout(function(){b.textContent=o},1600)}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,function(){});else{var i=document.createElement('textarea');i.value=t;document.body.appendChild(i);i.select();try{document.execCommand('copy');done()}catch(e){}i.remove()}})})})();
/* scroll animation: smooth scroll, progress bar, staggered reveals, footer parallax */
(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch=window.matchMedia('(hover: none), (pointer: coarse)').matches;
  var sp=document.getElementById('sp'),wm=document.querySelector('.wm-box'),foot=document.querySelector('footer');
  /* geometry is measured once (and on resize), never inside the scroll handler, to avoid layout thrash */
  var vh=0,max=0,fTop=0,fH=0,lastP=-1,lastWy='';
  function measure(){vh=window.innerHeight;max=document.documentElement.scrollHeight-vh;if(foot){var r=foot.getBoundingClientRect();fTop=r.top+window.scrollY;fH=r.height;}}
  function onScroll(){
    var y=window.scrollY,p=max>0?Math.min(1,y/max):0;
    if(sp&&p!==lastP){sp.style.transform='scaleX('+p.toFixed(4)+')';lastP=p;}
    if(wm&&foot&&!reduce&&!touch&&y+vh>fTop){var q=Math.max(0,Math.min(1,(y+vh-fTop)/(fH+vh*.3))),wy=((1-q)*90).toFixed(1)+'px';if(wy!==lastWy){wm.style.setProperty('--wy',wy);lastWy=wy;}}
  }
  measure();window.addEventListener('resize',function(){measure();onScroll();});window.addEventListener('load',measure);
  if('ResizeObserver' in window)new ResizeObserver(function(){measure();}).observe(document.body);
  /* phones and tablets keep their own native scrolling (fastest, esp. Firefox on Android); smooth scroll is for mouse wheels only */
  if(!reduce&&!touch&&window.Lenis){
    var lenis=new Lenis({lerp:.1,smoothWheel:true,anchors:true});
    lenis.on('scroll',onScroll);
    (function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(performance.now());
  }else{var tick=false;window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(function(){tick=false;onScroll();});}},{passive:true});}
  onScroll();
  if(reduce||!('IntersectionObserver' in window))return;
  var groups=['#work .card','.cs-row','.cs-gal','.cs-hero','.cs-next','.pj','.fq','#experience .row','.svc-list','.mq','#kind .kw','.ft-top > *','#services [data-picture-slot]','header'];
  var els=[];
  groups.forEach(function(sel){var list=document.querySelectorAll(sel);list.forEach(function(el,i){if(el.classList.contains('sr'))return;el.classList.add('sr');el.style.setProperty('--sd',(Math.min(i,5)*0.08)+'s');els.push(el);});});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('sr-in');io.unobserve(e.target);}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(el){io.observe(el)});
})();

/* pause project videos while they are off screen, so scrolling has less work to do */
(function(){if(!('IntersectionObserver' in window))return;var vs=document.querySelectorAll('video.pv');if(!vs.length)return;
var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){var pr=v.play();if(pr&&pr.catch)pr.catch(function(){});}else v.pause();});},{rootMargin:'200px 0px'});
vs.forEach(function(v){io.observe(v)});})();

/* decorative looping animations pause while off screen */
(function(){if(!('IntersectionObserver' in window))return;
var els=document.querySelectorAll('header,footer,.about-stage');
var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('anim-off',!e.isIntersecting)})});
els.forEach(function(el){io.observe(el)});})();
(function(){var w=document.querySelector('.wid');if(!w||!('IntersectionObserver' in window))return;new IntersectionObserver(function(es){es.forEach(function(e){w.classList.toggle('anim-off',!e.isIntersecting)})}).observe(w);})();
