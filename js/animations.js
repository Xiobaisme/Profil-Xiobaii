(function(){
  if(!window.gsap||!window.ScrollTrigger)return;
  gsap.registerPlugin(ScrollTrigger);

  /* progress bar */
  gsap.to('.progress',{scaleX:1,ease:'none',
    scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:true}});

  /* titik navigasi aktif */
  var dots=document.querySelectorAll('.dots a');
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting)dots.forEach(function(d){d.classList.toggle('on',d.getAttribute('href')==='#'+e.target.id)});
    });
  },{rootMargin:'-50% 0px -50% 0px'});
  dots.forEach(function(d){var el=document.querySelector(d.getAttribute('href'));if(el)io.observe(el)});

  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;

    /* ===== 1. REVEAL (teks kecil & tombol): muncul sekali ===== */
  var items='.hero2-side, .skills > div:first-child .tag, .skills > div:first-child p, .two > div:last-child .tag, .two > div:last-child p, .two > div:last-child .btn, #cerita > .tag, #cerita > p, .cta p, .foot-grid > *';
  gsap.set(items,{y:40,opacity:0});
  ScrollTrigger.batch(items,{start:'top 90%',once:true,
    onEnter:function(b){gsap.to(b,{y:0,opacity:1,duration:.8,stagger:.12,ease:'power2.out',clearProps:'transform,opacity'})}});

  /* ===== 2. PARALLAX ===== */
  var U=innerWidth<769?70:140;
  gsap.utils.toArray('[data-speed]').forEach(function(el){
    var s=parseFloat(el.getAttribute('data-speed')),sec=el.closest('.fp')||el,T=s*U,hero=sec.id==='beranda';
    gsap.fromTo(el,{y:hero?0:T/2},{y:hero?-T:-T/2,ease:'none',
      scrollTrigger:{trigger:sec,start:'clamp(top bottom)',end:'clamp(bottom top)',scrub:.6,invalidateOnRefresh:true}});
  });

    /* ===== 3. PECAH JADI SERPIHAN SAAT DIKLIK ===== */
  var SPARK=['#ffffff','#ffb347','#12141b'];
  function rm(n){n.remove()}

  /* bagi area jadi segitiga acak (tepi luar tetap lurus) */
  function cut(w,h){
    var c=Math.max(3,Math.min(5,Math.round(w/50))),
        r=Math.max(3,Math.min(4,Math.round(h/50))),P=[],out=[],i,j;
    for(j=0;j<=r;j++){P[j]=[];for(i=0;i<=c;i++){
      var x=i/c*w,y=j/r*h;
      if(i>0&&i<c)x+=(Math.random()-.5)*w/c*.6;
      if(j>0&&j<r)y+=(Math.random()-.5)*h/r*.6;
      P[j][i]=[x,y];
    }}
    for(j=0;j<r;j++)for(i=0;i<c;i++){
      var a=P[j][i],b=P[j][i+1],d=P[j+1][i],e=P[j+1][i+1];
      if(Math.random()<.5){out.push([a,b,e]);out.push([a,e,d]);}
      else{out.push([a,b,d]);out.push([b,e,d]);}
    }
    return out;
  }

  /* salinan elemen yang dipakai tiap serpihan */
  function ghost(el,cs,w,h){
    var g=el.cloneNode(true);
    g.removeAttribute('id');g.removeAttribute('data-speed');
    g.querySelectorAll('[id]').forEach(function(n){n.removeAttribute('id')});
    var S=g.style;
    S.position='absolute';S.left='0px';S.top='0px';S.right='auto';S.bottom='auto';S.margin='0';
    S.width=w+'px';S.height=h+'px';S.boxSizing='border-box';
    S.transform='none';S.opacity='1';S.visibility='visible';S.animation='none';S.transition='none';
    S.color=cs.color;S.fontFamily=cs.fontFamily;S.fontSize=cs.fontSize;S.fontWeight=cs.fontWeight;
    S.fontStyle=cs.fontStyle;S.lineHeight=cs.lineHeight;S.letterSpacing=cs.letterSpacing;
    return g;
  }

  /* ring gelombang kejut + percikan di titik klik */
  function fx(x,y){
    var ring=document.createElement('i');
    ring.style.cssText='position:fixed;z-index:299;pointer-events:none;left:'+x+'px;top:'+y+'px;width:28px;height:28px;border:3px solid #ffb347;box-shadow:0 0 0 1px rgba(0,0,0,.25);border-radius:50%';
    document.body.appendChild(ring);
    gsap.set(ring,{xPercent:-50,yPercent:-50});
    gsap.fromTo(ring,{scale:.2,opacity:1},{scale:4,opacity:0,duration:.55,ease:'power2.out',onComplete:rm,onCompleteParams:[ring]});
    for(var k=0;k<10;k++){
      var p=document.createElement('i'),a=Math.random()*6.283,d=40+Math.random()*90,sz=2+Math.random()*3;
      p.style.cssText='position:fixed;z-index:299;pointer-events:none;left:'+x+'px;top:'+y+'px;width:'+sz+'px;height:'+sz+'px;border-radius:50%;background:'+SPARK[k%SPARK.length];
      document.body.appendChild(p);
      gsap.to(p,{x:Math.cos(a)*d,y:Math.sin(a)*d,opacity:0,duration:.5+Math.random()*.3,ease:'power3.out',onComplete:rm,onCompleteParams:[p]});
    }
  }

  function shatter(el,ev){
    if(el._busy)return;el._busy=true;
    var r=el.getBoundingClientRect(),w=r.width,h=r.height,cs=getComputedStyle(el),
        ox=ev.clientX||r.left+w/2,oy=ev.clientY||r.top+h/2,
        f=Math.max(.7,Math.min(1.6,Math.max(w,h)/130)),maxD=Math.hypot(w,h)||1,
        keep=el.hasAttribute('data-speed'),
        proto=ghost(el,cs,w,h),
        box=document.createElement('div'),
        tl=gsap.timeline({onComplete:function(){rm(box)}});

    box.style.cssText='position:fixed;left:0;top:0;width:0;height:0;z-index:300;pointer-events:none';
    document.body.appendChild(box);

    cut(w,h).forEach(function(t){
      var cx=(t[0][0]+t[1][0]+t[2][0])/3,cy=(t[0][1]+t[1][1]+t[2][1])/3,
          vx=r.left+cx-ox,vy=r.top+cy-oy,len=Math.hypot(vx,vy)||1,
          pw=(70+Math.random()*110)*f*(1.25-Math.min(len/maxD,1)*.5),
          dx=vx/len*pw,dy=vy/len*pw-30-Math.random()*50,
          rot=(Math.random()-.5)*480,d0=Math.min(len/maxD,1)*.06,
          s=document.createElement('div');
      s.style.cssText='position:absolute;left:'+r.left+'px;top:'+r.top+'px;width:'+w+'px;height:'+h+'px;overflow:hidden;will-change:transform;transform-origin:'+cx+'px '+cy+'px;clip-path:polygon('+t.map(function(p){return p[0]+'px '+p[1]+'px'}).join(',')+')';
      s.appendChild(proto.cloneNode(true));
      box.appendChild(s);
      tl.to(s,{x:dx,y:dy,rotation:rot,duration:.4,ease:'power3.out'},d0)
        .to(s,{x:'+='+(dx*.35),y:'+='+(240+Math.random()*260),rotation:'+='+(rot*.6),opacity:0,duration:.75,ease:'power2.in'},d0+.4);
    });

    el.style.visibility='hidden';
    fx(ox,oy);

    /* elemen asli muncul lagi */
    tl.call(function(){
      el.style.visibility='';
      gsap.fromTo(el,{scale:.4,opacity:0},{scale:1,opacity:1,duration:.55,ease:'back.out(2)',
        clearProps:keep?'opacity':'transform,opacity',
        onComplete:function(){el._busy=false}});
    },null,1.05);
  }

    document.addEventListener('click',function(e){
    var t=e.target.closest('.fr,.chip,.ico,.pill,.thumb');
    if(t)shatter(t,e);
  });

    /* ===== EFEK BARU ===== */

  /* E. judul naik dari balik garis */
  document.querySelectorAll('h1,h2').forEach(function(h){
    var m=document.createElement('span'),i=document.createElement('span');
    m.className='wm';i.className='wi';
    while(h.firstChild)i.appendChild(h.firstChild);
    m.appendChild(i);h.appendChild(m);
    gsap.fromTo(i,{yPercent:115,skewY:6},{yPercent:0,skewY:0,duration:1.1,ease:'power4.out',clearProps:'transform',
      scrollTrigger:{trigger:h,start:'top 88%',once:true}});
  });

  /* A. foto Tentang: tirai + zoom-out */
  function st(el){return{trigger:el,start:'top 85%',once:true}}
  gsap.utils.toArray('.frame').forEach(function(el){
    var img=el.querySelector('img');
    gsap.fromTo(el,{clipPath:'inset(115% -15% -15% -15%)'},{clipPath:'inset(-15% -15% -15% -15%)',
      duration:1.2,ease:'power4.out',clearProps:'clipPath',scrollTrigger:st(el)});
    if(img)gsap.fromTo(img,{scale:1.4},{scale:1,duration:1.6,ease:'power3.out',clearProps:'transform',scrollTrigger:st(el)});
  });

  /* B. kartu keahlian bangun 3D, ikut jari scroll */
  gsap.utils.toArray('.skills .card').forEach(function(c){
    gsap.fromTo(c,{rotationX:-70,y:80,opacity:0,transformPerspective:800,transformOrigin:'top center'},
      {rotationX:0,y:0,opacity:1,ease:'none',
       scrollTrigger:{trigger:c,start:'top 95%',end:'top 55%',scrub:true}});
  });

  /* D. teks berjalan */
  if(document.querySelector('.marquee')){
    gsap.fromTo('.marquee span',{xPercent:0},{xPercent:-25,ease:'none',
      scrollTrigger:{trigger:'.marquee',start:'top bottom',end:'bottom top',scrub:true}});
  }

  /* C. Cerita: geser samping di desktop, tumpuk biasa di HP */
  var sec=document.getElementById('cerita'),track=sec.querySelector('.cards'),mm=gsap.matchMedia();
  mm.add('(min-width: 861px)',function(){
    document.documentElement.classList.add('hscroll');
    function dist(){return Math.max(1,track.scrollWidth+parseFloat(getComputedStyle(sec).paddingLeft)*2-innerWidth)}
    gsap.to(track,{x:function(){return -dist()},ease:'none',
      scrollTrigger:{trigger:sec,start:'top top',end:function(){return '+='+dist()*1.6},
        pin:true,scrub:1,anticipatePin:1,invalidateOnRefresh:true,refreshPriority:1}});
    return function(){document.documentElement.classList.remove('hscroll')};
  });
  mm.add('(max-width: 860px)',function(){
    gsap.utils.toArray('#cerita .card').forEach(function(c){
      gsap.from(c,{y:50,opacity:0,duration:.8,ease:'power2.out',scrollTrigger:{trigger:c,start:'top 90%',once:true}});
    });
  });

  window.addEventListener('load',function(){ScrollTrigger.refresh()});
})();
