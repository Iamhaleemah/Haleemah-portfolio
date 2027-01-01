(function(){var h=document.documentElement,l=document.getElementById('ld');window.__ldok=1;if(!l)return;if(!h.classList.contains('ld')){l.remove();return}
try{sessionStorage.setItem('ld','1')}catch(e){}
var ims=[].slice.call(l.querySelectorAll('.ldC-sq img')),k=0,cyc,t0=0,done=false;
function step(){ims.forEach(function(m,i){m.classList.toggle('on',i===k%ims.length)});k++}
function out(){if(done)return;done=true;clearInterval(cyc);l.classList.add('out');h.classList.remove('ld');setTimeout(function(){l.remove()},1200)}
function start(){if(t0)return;t0=1;step();requestAnimationFrame(function(){l.classList.add('go')});
 setTimeout(function(){cyc=setInterval(step,130)},700);
 setTimeout(function(){clearInterval(cyc);l.classList.add('big')},2050);
 setTimeout(function(){l.classList.remove('big');l.classList.add('col')},2450);
 setTimeout(out,3250)}
var f=(document.fonts&&document.fonts.load)?document.fonts.load('1em "Alex Brush"'):Promise.resolve();
Promise.race([f,new Promise(function(r){setTimeout(r,900)})]).then(start,start);
setTimeout(out,7000);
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
  var scs=document.querySelectorAll('.wid .sc');function pick(b){svc.forEach(function(x){x.setAttribute('aria-selected',x===b);x.setAttribute('aria-expanded',x===b);x.parentNode.classList.toggle('open',x===b)});if(txt)txt.textContent=b.dataset.text;scs.forEach(function(c){c.classList.toggle('on',c.dataset.sc===b.dataset.svc)});}
  var cur=0,tm=null,vis=true,box=document.querySelector('.wid');
  function go(i){cur=(i+svc.length)%svc.length;pick(svc[cur]);}
  function loop(){clearTimeout(tm);var it=svc[cur]&&svc[cur].parentNode;svc.forEach(function(x){x.parentNode.classList.remove('run')});if(!vis)return;if(it){void it.offsetWidth;it.classList.add('run');}tm=setTimeout(function(){go(cur+1);loop();},7000);}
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
(function(){document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){var t=b.dataset.copy,o=b.textContent;function done(){if(b.hasAttribute('data-icon')){b.classList.add('ok');b.setAttribute('aria-label','Email copied');setTimeout(function(){b.classList.remove('ok');b.setAttribute('aria-label','Copy email')},1600);return}b.textContent='Copied!';b.classList.add('ok');setTimeout(function(){b.textContent=o;b.classList.remove('ok')},1600)}
function fb(){var i=document.createElement('textarea');i.value=t;document.body.appendChild(i);i.select();try{document.execCommand('copy');done()}catch(e){}i.remove()}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,fb);else fb()})})})();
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
  var groups=['#work .card','.cs-row','.cs-gal','.cs-hero','.cs-next','.pj','.fq','#experience .xpn-row','.svc-list','.mq','#kind .kwg','.ft-top > *','#services [data-picture-slot]','header'];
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
 function whenEntered(fn){var h=document.documentElement;if(!h.classList.contains('ld'))return fn();var t=setInterval(function(){if(!h.classList.contains('ld')){clearInterval(t);fn()}},100)}
 whenEntered(lightUp);
})();

;(function(){document.querySelectorAll('.ask-q').forEach(function(b){b.addEventListener('click',function(){var it=b.parentNode,o=!it.classList.contains('open');document.querySelectorAll('.ask-it.open').forEach(function(x){x.classList.remove('open');x.firstChild.setAttribute('aria-expanded','false')});if(o){it.classList.add('open');b.setAttribute('aria-expanded','true')}})})})();
/* footer desk cards: drag on mouse/trackpad */
(function(){if(!matchMedia('(pointer:fine)').matches)return;var z=10;document.querySelectorAll('.dc').forEach(function(c){var sx,sy,bx=0,by=0,moved=false,on=false;c.addEventListener('pointerdown',function(e){if(e.button!==0||innerWidth<=1180)return;on=true;moved=false;sx=e.clientX;sy=e.clientY;c.setPointerCapture(e.pointerId);c.style.zIndex=++z;});c.addEventListener('pointermove',function(e){if(!on)return;var dx=e.clientX-sx,dy=e.clientY-sy;if(!moved&&Math.abs(dx)+Math.abs(dy)<5)return;moved=true;c.classList.add('drag');c.style.setProperty('--dx',(bx+dx)+'px');c.style.setProperty('--dy',(by+dy)+'px');});function up(e){if(!on)return;on=false;c.classList.remove('drag');if(moved){bx+=e.clientX-sx;by+=e.clientY-sy;}}c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);c.addEventListener('click',function(e){if(moved){e.preventDefault();moved=false;}});});})();
/* footer clock */
(function(){var b=document.querySelector('[data-clk]'),a=document.querySelector('[data-clk-ap]');if(!b)return;var f;try{f=new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Lagos',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true})}catch(e){return}function t(){var p=f.formatToParts(new Date()),o={};p.forEach(function(x){o[x.type]=x.value});b.textContent=o.hour+':'+o.minute+':'+o.second;a.textContent=(o.dayPeriod||'').toUpperCase()}t();setInterval(t,1000)})();
/* Drip: Spotify iFrame API (loads when the footer is near; never autoplays) */
(function(){var c=document.querySelector('.dc-mu[data-sp]');if(!c)return;var host=c.querySelector('.mu-sp'),emb=c.querySelector('.mu-emb'),bar=c.querySelector('.mu-bar'),pos=c.querySelector('[data-pos]'),dur=c.querySelector('[data-dur]'),pl=c.querySelector('.mu-pl'),ctl=null,st={p:0,d:0,paused:true},loaded=false;
function fm(ms){var s=Math.max(0,Math.floor(ms/1000));return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
function load(){if(loaded)return;loaded=true;window.onSpotifyIframeApiReady=function(API){API.createController(host,{uri:c.dataset.sp,width:'100%',height:80},function(k){ctl=k;emb.classList.add('ready');var jumped=false;k.addListener('playback_update',function(e){var d=e.data;if(!jumped&&!d.isPaused&&d.duration>60000){jumped=true;if(d.position<43000){k.seek(43);}}st.p=d.position;st.d=d.duration;st.paused=d.isPaused;c.classList.toggle('playing',!d.isPaused);pl.setAttribute('aria-label',d.isPaused?'Play Drip':'Pause Drip');pos.textContent=fm(d.position);dur.textContent=fm(d.duration);var p=d.duration?d.position/d.duration*100:0;bar.style.setProperty('--p',p+'%');bar.setAttribute('aria-valuenow',Math.round(p))})})};var s=document.createElement('script');s.src='https://open.spotify.com/embed/iframe-api/v1';s.async=true;s.onerror=function(){c.classList.add('nosp')};document.head.appendChild(s);setTimeout(function(){if(!ctl)c.classList.add('nosp')},12000)}
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting})){io.disconnect();load()}},{rootMargin:'600px'});io.observe(c)}else load();
c.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b||!ctl)return;var a=b.dataset.act;if(a==='toggle')ctl.togglePlay();else{var t=st.p/1000+(a==='fwd'?10:-10);ctl.seek(Math.max(0,Math.min(t,(st.d/1000)-1)))}});
function seekTo(x){if(!ctl||!st.d)return;var r=bar.getBoundingClientRect();ctl.seek(Math.max(0,Math.min(1,(x-r.left)/r.width))*st.d/1000)}
bar.addEventListener('click',function(e){seekTo(e.clientX)});bar.addEventListener('pointerdown',function(e){e.stopPropagation()});
bar.addEventListener('keydown',function(e){if(!ctl)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();ctl.seek(Math.max(0,st.p/1000+(e.key==='ArrowRight'?5:-5)))}});
c.querySelectorAll('button').forEach(function(b){b.addEventListener('pointerdown',function(e){e.stopPropagation()})});})();
/* Kind words deck: front card shows, slides off, goes to the back; dots fill like a loader */
(function(){var d=document.querySelector('.kwd');if(!d)return;var st=d.querySelector('.kwd-stack'),cs=[].slice.call(st.querySelectorAll('.kwg-c')),ds=[].slice.call(d.querySelectorAll('.kwd-dot')),n=cs.length,cur=0,T=3200,tm=null,left=T,t0=0,busy=false,red=matchMedia('(prefers-reduced-motion:reduce)').matches;
function fit(){var h=0;cs.forEach(function(c){c.style.height='auto';h=Math.max(h,c.offsetHeight)});cs.forEach(function(c){c.style.height=''});d.style.setProperty('--kh',h+'px')}
function lay(){cs.forEach(function(c,i){var p=(i-cur+n)%n;c.dataset.p=p;c.setAttribute('aria-hidden',p?'true':'false')});ds.forEach(function(b,i){b.classList.toggle('on',i===cur);b.setAttribute('aria-current',i===cur?'true':'false')});var on=ds[cur]&&ds[cur].querySelector('i');if(on){on.style.animation='none';void on.offsetWidth;on.style.animation=''}}
function go(to){if(busy||to===cur)return;busy=true;var f=cs[cur];f.classList.add('out');setTimeout(function(){cur=to;f.classList.remove('out');lay();busy=false;arm(T)},red?0:420)}
function next(){go((cur+1)%n)}
function arm(ms){clearTimeout(tm);if(red||d.classList.contains('paused')||!vis)return;left=ms;t0=Date.now();tm=setTimeout(next,ms)}
function pause(){if(d.classList.contains('paused'))return;d.classList.add('paused');clearTimeout(tm);left=Math.max(300,left-(Date.now()-t0))}
function resume(){if(!d.classList.contains('paused'))return;d.classList.remove('paused');arm(left)}
if(red)d.classList.add('still');d.style.setProperty('--kd',T+'ms');
var vis=false;if('IntersectionObserver' in window){new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis){lay();arm(T)}else clearTimeout(tm)}).observe(d)}else{vis=true}
ds.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});
st.addEventListener('mouseenter',pause);st.addEventListener('mouseleave',resume);
var sx=null;st.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;pause()},{passive:true});st.addEventListener('touchend',function(e){if(sx!==null){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)go(dx<0?(cur+1)%n:(cur-1+n)%n);}sx=null;setTimeout(resume,1200)},{passive:true});
fit();lay();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);if(!('IntersectionObserver' in window))arm(T);})();
/* Guest book (About): write on a live sticky note; notes go on the wall straight away */
(function(){var g=document.getElementById('guestbook');if(!g)return;var f=g.querySelector('.gb-form'),paper=g.querySelector('.gb-paper'),wall=g.querySelector('.gb-wall'),st=g.querySelector('.gb-msg'),send=g.querySelector('.gb-send'),ta=f.querySelector('textarea'),cnt=g.querySelector('.gb-count'),t0=Date.now(),drew=false,API='/api/guestbook',CL=['pink','yellow','mint','lilac','peach'];
var R=[-3,2,-1.5,3,-2.5,1.5,-1,2.5],TR=[-4,3,-6,2,5,-2];
function note(n,i){var d=document.createElement('figure');d.className='gb-note gb-'+(CL.indexOf(n.color)>-1?n.color:'pink');d.style.setProperty('--r',R[i%R.length]+'deg');d.style.setProperty('--tr',TR[i%TR.length]+'deg');var p=document.createElement('p');p.textContent=n.msg;d.appendChild(p);if(n.doodle&&/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(n.doodle)){var im=new Image();im.alt='Doodle by '+n.name;im.src=n.doodle;im.loading='lazy';d.appendChild(im)}var b=document.createElement('b');b.textContent=n.name;d.appendChild(b);if(n.at){var tm=document.createElement('time');tm.dateTime=n.at;try{tm.textContent=new Date(n.at).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'})}catch(e){}d.appendChild(tm)}return d}
function closed(){g.classList.add('closed');send.disabled=true;st.textContent='The guest book opens very soon.';}
function render(list,fresh){wall.textContent='';list.forEach(function(n,i){var d=note(n,i);if(fresh&&i===0)d.classList.add('gb-new');wall.appendChild(d)})}
var notes=[];
function load(){fetch(API,{headers:{Accept:'application/json'},cache:'no-store'}).then(function(r){if(r.status===503){closed();return null}return r.json()}).then(function(j){if(!j||!j.notes)return;notes=j.notes;if(notes.length)render(notes)}).catch(function(){closed()})}load();
ta.addEventListener('input',function(){cnt.textContent=ta.value.length+'/240'});
f.querySelectorAll('input[name=color]').forEach(function(r){r.addEventListener('change',function(){paper.className='gb-paper gb-'+r.value})});
var pad=g.querySelector('.gb-pad'),txt=g.querySelector('.gb-txt'),cv=pad.querySelector('canvas'),cx=cv.getContext('2d'),down=false,last=null,tabs=g.querySelectorAll('.gb-tab');
function tab(t){tabs.forEach(function(b){var on=b.dataset.tab===t;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});pad.hidden=t!=='doodle';txt.hidden=t==='doodle';(t==='doodle'?cv:ta).focus({preventScroll:true})}
tabs.forEach(function(b){b.addEventListener('click',function(){tab(b.dataset.tab)})});
g.querySelector('.gb-clear').addEventListener('click',function(){cx.clearRect(0,0,cv.width,cv.height);drew=false});
function pt(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]}
cv.addEventListener('pointerdown',function(e){down=true;last=pt(e);cv.setPointerCapture(e.pointerId);cx.lineCap='round';cx.lineJoin='round';cx.lineWidth=5;cx.strokeStyle='#060606';cx.beginPath();cx.arc(last[0],last[1],2.5,0,7);cx.fillStyle='#060606';cx.fill();drew=true});
cv.addEventListener('pointermove',function(e){if(!down)return;var p=pt(e);cx.beginPath();cx.moveTo(last[0],last[1]);cx.lineTo(p[0],p[1]);cx.stroke();last=p});
['pointerup','pointercancel','pointerleave'].forEach(function(ev){cv.addEventListener(ev,function(){down=false})});
function small(){var c=document.createElement('canvas');c.width=240;c.height=150;c.getContext('2d').drawImage(cv,0,0,240,150);return c.toDataURL('image/png')}
f.addEventListener('submit',function(e){e.preventDefault();if(send.disabled)return;var name=f.elements['name'].value.trim(),msg=ta.value.trim();if(msg.length<2){st.textContent='Write a short note first.';tab('write');return}if(!name){st.textContent='Sign it with your name.';f.elements['name'].focus();return}
var body={name:name,msg:msg,color:(f.querySelector('input[name=color]:checked')||{}).value,website:f.elements['website'].value,t:t0};if(drew)body.doodle=small();
send.disabled=true;st.textContent='Sticking…';fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json().then(function(j){return[r.status,j]})}).then(function(a){if(a[0]===200){f.reset();cnt.textContent='0/240';paper.className='gb-paper gb-pink';cx.clearRect(0,0,cv.width,cv.height);drew=false;tab('write');ta.blur();st.textContent='Thank you! Your note is on the wall.';t0=Date.now();if(a[1].note){notes.unshift(a[1].note);render(notes,true)}else load()}else if(a[0]===503&&a[1].setup){closed()}else{st.textContent=a[1].error||'Something went wrong. Please try again.'}send.disabled=g.classList.contains('closed')}).catch(function(){st.textContent='Could not send. Check your connection and try again.';send.disabled=false})});
})();
