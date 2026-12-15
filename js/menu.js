(function(){
  var b=document.querySelector('.hamburger'),body=document.body;
  function set(o){body.classList.toggle('menu-open',o);b.classList.toggle('open',o);b.setAttribute('aria-expanded',o)}
  b.addEventListener('click',function(){set(!body.classList.contains('menu-open'))});
  document.querySelectorAll('.sun-menu a').forEach(function(a){a.addEventListener('click',function(){set(false)})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
  window.addEventListener('resize',function(){if(innerWidth>768)set(false)});
})();
