(function(){var h=document.documentElement,l=document.getElementById('ld');window.__ldok=1;if(!l)return;if(!h.classList.contains('ld')){l.remove();return}
try{sessionStorage.setItem('ld','1')}catch(e){}
var t0=performance.now(),done=false,loaded=document.readyState==='complete';
function out(){if(done)return;done=true;l.classList.add('out');h.classList.remove('ld');setTimeout(function(){l.remove()},600)}
function check(){if(loaded&&performance.now()-t0>=1650)out();else if(!done)setTimeout(check,100)}
addEventListener('load',function(){loaded=true});check();setTimeout(out,4500);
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

(function(){
 // hero keywords light up one by one
 var hk=[].slice.call(document.querySelectorAll('.hk'));
 function lightUp(){hk.forEach(function(k,i){setTimeout(function(){k.classList.add('on')},500+i*650)})}
 // signpost
 var board=document.querySelector('.sgn');
 function whenEntered(fn){var h=document.documentElement;if(!h.classList.contains('ld'))return fn();var t=setInterval(function(){if(!h.classList.contains('ld')){clearInterval(t);fn()}},100)}
 whenEntered(function(){lightUp();if(board)setTimeout(function(){board.classList.add('in');kickAll()},150)});
 if(!board)return;
 var clk=board.querySelector('.sg-clk');
 function tickClock(){try{clk.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Africa/Lagos'}).format(new Date())}catch(e){}}
 tickClock();setInterval(tickClock,30000);
 var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 var S=[].slice.call(board.querySelectorAll('.sg')).map(function(el){return{el:el,a:0,w:0,drag:false}});
 var running=false,last=0;
 function loop(t){var dt=Math.min(.032,(t-last)/1000||.016);last=t;var moving=false;
  S.forEach(function(s){if(!s.drag){var acc=-140*s.a-7*s.w;s.w+=acc*dt;s.a+=s.w*dt;if(Math.abs(s.a)<.05&&Math.abs(s.w)<.05){s.a=0;s.w=0}else moving=true}else moving=true;s.el.style.rotate=s.a.toFixed(2)+'deg'});
  if(moving)requestAnimationFrame(loop);else running=false}
 function wake(){if(!running){running=true;last=performance.now();requestAnimationFrame(loop)}}
 function kick(s,v){if(reduce)return;s.w+=v;wake()}
 function kickAll(){S.forEach(function(s,i){setTimeout(function(){kick(s,(i%2?1:-1)*(90+Math.random()*60))},200+i*90)})}
 function pin(s){var r=s.el.getBoundingClientRect(),o=getComputedStyle(s.el).transformOrigin.split(' ');var el=s.el,ox=parseFloat(o[0]),oy=parseFloat(o[1]);
  // approximate pivot from the unrotated box
  var b=board.getBoundingClientRect();return{x:b.left+el.offsetLeft+ox,y:b.top+el.offsetTop+oy}}
 S.forEach(function(s){var p0,a0,ang0,moved=0,lastA,lastT,vel=0;
  s.el.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'&&!s.drag)kick(s,(Math.random()<.5?-1:1)*70)});
  s.el.addEventListener('pointerdown',function(e){if(e.button>0)return;s.el.setPointerCapture(e.pointerId);s.drag=true;s.el.classList.add('drag');p0=pin(s);ang0=Math.atan2(e.clientY-p0.y,e.clientX-p0.x)*180/Math.PI;a0=s.a;moved=0;lastA=s.a;lastT=e.timeStamp;vel=0;wake()});
  s.el.addEventListener('pointermove',function(e){if(!s.drag)return;var ang=Math.atan2(e.clientY-p0.y,e.clientX-p0.x)*180/Math.PI,d=ang-ang0;if(d>180)d-=360;if(d<-180)d+=360;moved=Math.max(moved,Math.abs(d));s.a=Math.max(-60,Math.min(60,a0+d));var dt=(e.timeStamp-lastT)/1000;if(dt>0){vel=(s.a-lastA)/dt;lastA=s.a;lastT=e.timeStamp}});
  function up(){if(!s.drag)return;s.drag=false;s.el.classList.remove('drag');s.w=Math.max(-900,Math.min(900,vel*.6));if(moved<4)s.w+=(Math.random()<.5?-1:1)*120;wake()}
  s.el.addEventListener('pointerup',up);s.el.addEventListener('pointercancel',up);
  s.el.addEventListener('click',function(e){if(moved>=4){e.preventDefault();e.stopPropagation()}},true);
  s.el.addEventListener('dragstart',function(e){e.preventDefault()});
 });
})();
