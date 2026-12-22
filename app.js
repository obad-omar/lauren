(function(){
var D=document,en=D.documentElement.lang==='en',A=window.ADS||{},$=function(s){return D.querySelector(s)},$$=function(s){return [].slice.call(D.querySelectorAll(s))};
/* تتبع الحملات: يشتغل فقط إذا انحطت الأرقام في build.cjs */
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
function js(u){var s=D.createElement('script');s.async=1;s.src=u;D.head.appendChild(s)}
if(A.google||A.ga4){js('https://www.googletagmanager.com/gtag/js?id='+(A.google||A.ga4));gtag('js',new Date());if(A.google)gtag('config',A.google);if(A.ga4)gtag('config',A.ga4)}
if(A.snap){var sq=window.snaptr=function(){sq.handleRequest?sq.handleRequest.apply(sq,arguments):sq.queue.push(arguments)};sq.queue=[];js('https://sc-static.net/scevent.min.js');snaptr('init',A.snap);snaptr('track','PAGE_VIEW')}
if(A.tiktok){var t=window.ttq=window.ttq||[];window.TiktokAnalyticsObject='ttq';t._i={};t._t={};t._o={};t._i[A.tiktok]=[];t._t[A.tiktok]=+new Date;t._o[A.tiktok]={};['page','track','identify'].forEach(function(m){t[m]=function(){t.push([m].concat([].slice.call(arguments)))}});js('https://analytics.tiktok.com/i18n/pixel/events.js?sdkid='+A.tiktok+'&lib=ttq');ttq.page()}
function hit(k){gtag('event',k);var l=k==='call_click'?A.callLabel:A.waLabel;if(A.google&&l)gtag('event','conversion',{send_to:A.google+'/'+l});if(window.snaptr)snaptr('track','SIGN_UP');if(window.ttq)ttq.track('Contact')}
D.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(a){if(a.href.indexOf('https://wa.me/')===0)hit('whatsapp_click');else if(a.href.indexOf('tel:')===0)hit('call_click')}var m=$('.menu[open]');if(m&&!m.contains(e.target))m.open=false});
/* الهيدر والفيديو */
function sc(){var o=scrollY>innerHeight*.6;$('.top').classList.toggle('sc',scrollY>60);$('.bar').classList.toggle('sc',o)}addEventListener('scroll',sc,{passive:true});sc();
var v=$('#hv'),p=$('#pp');if(v){var lab=function(){p.textContent=v.paused?p.dataset.play:p.dataset.pause};v.onplay=v.onpause=lab;
 /* الفيديو ينزل بعد ما تكتمل الصفحة، والصورة الأولى تظهر فوراً */
 var load=function(){if(v.firstChild)return;var k=v.dataset.v+(matchMedia('(max-width:760px)').matches?'m':'d');[['-av1.mp4','video/mp4; codecs="av01.0.08M.08"'],['.mp4','video/mp4']].forEach(function(x){var s=D.createElement('source');s.src=k+x[0];s.type=x[1];v.appendChild(s)});v.load()};
 p.onclick=function(){load();v.paused?v.play():v.pause()};
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&!(navigator.connection&&navigator.connection.saveData)){var go=function(){load();var q=v.play();if(q)q.catch(function(){})};D.readyState==='complete'?go():addEventListener('load',go)}lab()}
var fan=$$('.fan a');fan.forEach(function(a){a.onmouseenter=a.onfocus=function(){fan.forEach(function(b){b.classList.toggle('on',b===a)})}});
/* المعرض */
var g=$('#gal'),lb=$('#lb');if(g){var it=$$('#gal button'),cur=0,vis=function(){return it.filter(function(b){return !b.hidden})};
 $$('.filt button').forEach(function(b){b.onclick=function(){$$('.filt button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});it.forEach(function(x){x.hidden=!!b.dataset.f&&x.dataset.c!==b.dataset.f});g.classList.toggle('f',!!b.dataset.f)}});
 var show=function(i){var l=vis();cur=(i+l.length)%l.length;var m=l[cur].querySelector('img'),o=lb.querySelector('img');o.src=m.getAttribute('src');o.alt=m.alt;lb.querySelector('p').textContent=m.alt};
 it.forEach(function(b){b.onclick=function(){show(vis().indexOf(b));lb.showModal()}});
 lb.onclick=function(e){var d=e.target.dataset.g;if(d==='0'||e.target===lb)lb.close();else if(d)show(cur+ +d)};
 lb.onkeydown=function(e){var k={ArrowRight:en?1:-1,ArrowLeft:en?-1:1}[e.key];if(k)show(cur+k)};
 var x0;lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(cur+(d<0===en?1:-1))})}
/* صور الجولات تنزل لما يقرب منها الزائر */
var ps=$$('video[data-poster]');if(ps.length){var sp=function(x){x.poster=x.dataset.poster};if(window.IntersectionObserver){var io=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting){sp(e.target);io.unobserve(e.target)}})},{rootMargin:'600px'});ps.forEach(function(x){io.observe(x)})}else ps.forEach(sp)}
/* نموذج الحجز */
var f=$('#bf');if(f){var iso=function(d){return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)},next=function(s){var d=new Date(s+'T12:00');d.setDate(d.getDate()+1);return iso(d)},
 day=function(s){return new Date(s+'T12:00').toLocaleDateString(en?'en-GB':'ar-SA-u-ca-gregory-nu-latn',{weekday:'long',day:'numeric',month:'long',year:'numeric'})};
 f.a.min=iso(new Date());f.b.min=next(f.a.min);f.a.onchange=function(){if(!f.a.value)return;f.b.min=next(f.a.value);if(!f.b.value||f.b.value<=f.a.value)f.b.value=f.b.min};
 f.onsubmit=function(e){e.preventDefault();var er=$('.err'),bad=f.b.value<=f.a.value;er.hidden=!bad;er.textContent=bad?f.dataset.err:'';if(bad)return;
  var w=$$('#bf [name=w]:checked').map(function(c){return c.value}).join(en?', ':'، ');
  var t=en?'Hello, I would like to book at Lauren Chalets.\nCheck-in: '+day(f.a.value)+'\nCheck-out: '+day(f.b.value)+'\nGuests: '+f.g.value+(w?'\nWe would like: '+w:'')+'\nWhat is available, and what is the price?'
   :'السلام عليكم، أبغى أحجز في شاليهات لورين.\nالدخول: '+day(f.a.value)+'\nالخروج: '+day(f.b.value)+'\nعدد الأشخاص: '+f.g.value+(w?'\nيهمنا: '+w:'')+'\nوش المتاح وكم السعر؟';
  hit('whatsapp_click');var u='https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(t);if(!window.open(u,'_blank'))location.href=u}}
})();
