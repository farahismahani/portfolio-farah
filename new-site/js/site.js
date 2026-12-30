/* Farah Ismahani portfolio - original script, no libraries */
(function(){
  'use strict';
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* header: shadow on scroll + mobile menu */
  var header=$('.site-header'),nav=$('.nav'),tog=$('.nav-toggle');
  function onScroll(){header.classList.toggle('scrolled',window.scrollY>30)}
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});
  if(tog){
    var set=function(open){
      nav.classList.toggle('open',open);tog.classList.toggle('open',open);
      tog.setAttribute('aria-expanded',open);tog.innerHTML=open?'<i class="bi bi-x"></i>':'<i class="bi bi-list"></i>';
      document.body.style.overflow=open?'hidden':'';
    };
    tog.addEventListener('click',function(){set(!nav.classList.contains('open'))});
    $$('a',nav).forEach(function(a){a.addEventListener('click',function(){set(false)})});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
  }

  /* reveal on scroll */
  var rev=$$('.reveal');
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
    },{threshold:.12});
    rev.forEach(function(el){io.observe(el)});
  }else{rev.forEach(function(el){el.classList.add('in')})}

  /* typewriter */
  var ty=$('[data-type]');
  if(ty){
    var words=ty.getAttribute('data-type').split('|'),w=0,c=0,del=false;
    if(reduce){ty.textContent=words[0]}
    else (function tick(){
      var word=words[w];
      ty.textContent=word.slice(0,c);
      var wait=del?45:95;
      if(!del&&c===word.length){wait=1700;del=true}
      else if(del&&c===0){del=false;w=(w+1)%words.length;wait=350}
      else c+=del?-1:1;
      setTimeout(tick,wait);
    })();
  }

  /* counters */
  $$('[data-count]').forEach(function(el){
    var end=parseInt(el.getAttribute('data-count'),10);
    var run=function(){
      if(reduce){el.textContent=end.toLocaleString();return}
      var t0=null;
      (function step(t){
        if(!t0)t0=t;var p=Math.min((t-t0)/1100,1);
        el.textContent=Math.round(end*p).toLocaleString();
        if(p<1)requestAnimationFrame(step);
      })(performance.now());
    };
    if('IntersectionObserver' in window){
      var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){run();o.disconnect()}});o.observe(el);
    }else run();
  });

  /* carousels (CSS scroll-snap + dots + autoplay) */
  $$('.gal').forEach(function(g){
    var track=$('.gal-track',g),slides=track.children,n=slides.length;
    if(n<2)return;
    var dots=document.createElement('div');dots.className='gal-dots';
    for(var i=0;i<n;i++){(function(i){
      var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Photo '+(i+1));
      b.addEventListener('click',function(){go(i)});dots.appendChild(b);
    })(i)}
    g.appendChild(dots);
    var cur=0,hold=false;
    function mark(){$$('button',dots).forEach(function(b,i){b.classList.toggle('on',i===cur)})}
    function go(i){cur=(i+n)%n;track.scrollTo({left:cur*track.clientWidth,behavior:reduce?'auto':'smooth'});mark()}
    track.addEventListener('scroll',function(){
      var i=Math.round(track.scrollLeft/track.clientWidth);if(i!==cur){cur=i;mark()}
    },{passive:true});
    g.addEventListener('mouseenter',function(){hold=true});
    g.addEventListener('mouseleave',function(){hold=false});
    g.addEventListener('touchstart',function(){hold=true},{passive:true});
    mark();
    if(!reduce)setInterval(function(){if(!hold&&!document.hidden)go(cur+1)},4200);
  });

  var y=$('#year');if(y)y.textContent=new Date().getFullYear();
})();
