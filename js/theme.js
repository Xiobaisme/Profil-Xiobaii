(function(){
  var root=document.documentElement,btn=document.querySelector('.theme');
  function sync(){
    var d=root.classList.contains('dark');
    btn.setAttribute('aria-pressed',d);
    btn.title=d?'Mode terang':'Mode gelap';
  }
  btn.addEventListener('click',function(){
    var d=!root.classList.contains('dark');
    root.classList.toggle('dark',d);
    try{localStorage.setItem('theme',d?'dark':'light')}catch(e){}
    sync();
  });
  sync();
})();
