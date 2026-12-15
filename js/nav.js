(function(){
  var nav=document.querySelector('nav'),links=document.querySelectorAll('.menu a');
  function onScroll(){nav.classList.toggle('scrolled',scrollY>10)}
  onScroll();addEventListener('scroll',onScroll,{passive:true});
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){
        links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)});
      }
    });
  },{rootMargin:'-45% 0px -50% 0px'});
  ['beranda','tentang','cerita','kontak'].forEach(function(id){
    var el=document.getElementById(id);if(el)io.observe(el);
  });
})();
