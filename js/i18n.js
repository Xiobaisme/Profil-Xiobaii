(function(){
  var EN={
    'Beranda':'Home','Tentang':'About','Cerita':'Stories','Kontak':'Contact','Hubungi saya':'Contact me',
    'Builder & Kreator':'Builder & Creator','& Kreator':'& Creator',
    'Saya membuat tools crypto, bot Telegram, cerita animasi, dan drama.':'I build crypto tools, Telegram bots, animated stories, and drama.',
    'Lihat cerita ↗':'See stories ↗',
    'Keahlian':'Skills','Keahlian.':'Skills.','Yang saya kerjakan':'What I do',
    'Web3, riset onchain, dan pembuatan alat video.':'Web3, onchain research, and video tool building.',
    'Membuat alat praktis untuk kebutuhan ekosistem Web3.':'Building practical tools for the Web3 ecosystem.',
    'Membangun bot untuk mengotomatiskan tugas dan layanan.':'Building bots that automate tasks and services.',
    'Meriset data onchain untuk analisis Web3 dan trading.':'Researching onchain data for Web3 analysis and trading.',
    'Mengembangkan web app dengan Node.js dan HTML modern.':'Developing web apps with Node.js and modern HTML.',
    'Menulis skrip otomatisasi dan alat bantu produksi video.':'Writing automation scripts and video production helpers.',
    'Alat Video':'Video Tools',
    'Memproduksi video dengan Three.js, FFmpeg, dan animasi 3D.':'Producing videos with Three.js, FFmpeg, and 3D animation.',
    'Tentang saya.':'About me.','Halo, saya Xiobaii':"Hi, I'm Xiobaii",
    'Saya Xiobaii, seorang builder Web3 dan kreator konten. Saya membuat tools crypto, bot Telegram untuk otomatisasi, serta alat pembuat video dengan JavaScript dan Python. Di sisi kreatif, saya menggarap cerita animasi horor dan misteri di YouTube, video pendek di TikTok, dan drama di Facebook.':'I\'m Xiobaii, a Web3 builder and content creator. I make crypto tools, Telegram bots for automation, and video tools with JavaScript and Python. On the creative side, I produce horror and mystery animated stories on YouTube, short videos on TikTok, and drama on Facebook.',
    'Sehari-hari saya juga aktif trading dan meriset data onchain, lalu mengubah hasil risetnya jadi tools yang bisa dipakai orang lain. Kalau kamu punya ide proyek atau ingin berkolaborasi, jangan ragu untuk menghubungi saya.':'Day to day, I also trade and research onchain data, then turn the findings into tools others can use. If you have a project idea or want to collaborate, feel free to reach out.',
    'Ayo kerja bareng':"Let's work together",
    'Karya.':'Work.','Channel saya':'My channels',
    'Animasi di YouTube, video pendek di TikTok, drama di Facebook.':'Animation on YouTube, short videos on TikTok, drama on Facebook.',
    'Cerita horor, misteri, dan legenda dalam format animasi. Setiap karakter punya kisah, dan setiap kisah menyimpan kegelapan.':'Horror, mystery, and legend stories in animated form. Every character has a story, and every story hides some darkness.',
    'Tonton sampai akhir, jangan sampai ada yang terlewat.':"Watch until the end so you don't miss a thing.",
    'Jelajahi kreativitas lewat cerita menarik, transformasi memuaskan, dan ide-ide unik di setiap video.':'Explore creativity through compelling stories, satisfying transformations, and unique ideas in every video.',
    'Subscribe dan ikuti perjalanannya. Explore Beyond Ordinary.':'Subscribe and follow the journey. Explore Beyond Ordinary.',
    'Video pendek seputar crypto, kode, dan cerita animasi dalam durasi singkat.':'Short videos about crypto, code, and animated stories.',
    'Ikuti supaya tidak ketinggalan konten terbaru.':"Follow so you don't miss new content.",
    'Kumpulan cerita drama yang diangkat dengan alur emosional dan karakter yang dekat dengan keseharian.':'A collection of drama stories with emotional plots and relatable characters.',
    'Ikuti halamannya untuk episode terbaru.':'Follow the page for the latest episodes.',
    'Buka YouTube':'Open YouTube','Buka TikTok':'Open TikTok','Buka Facebook':'Open Facebook',
    'Mau ngobrol atau kolaborasi?':'Want to chat or collaborate?','Kirim pesan lewat sini.':'Send a message here.',
    'Tools crypto, bot Telegram, cerita animasi, dan drama.':'Crypto tools, Telegram bots, animated stories, and drama.',
    'Chat di Telegram':'Chat on Telegram','Chat di WhatsApp':'Chat on WhatsApp','Sosial':'Social'
  };
  var btn=document.querySelector('.lang');
  function apply(lang){
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
    while(n=w.nextNode()){
      var p=n.parentNode.nodeName;if(p==='SCRIPT'||p==='STYLE')continue;
      if(n._o===undefined)n._o=EN[n.nodeValue.trim()]?n.nodeValue:null;
      if(n._o===null)continue;
      var k=n._o.trim();
      n.nodeValue=lang==='en'?n._o.replace(k,function(){return EN[k]}):n._o;
    }
    document.querySelectorAll('[data-t]').forEach(function(el){
      if(!el._o)el._o=el.getAttribute('data-t');
      el.setAttribute('data-t',lang==='en'&&EN[el._o]?EN[el._o]:el._o);
    });
    document.documentElement.lang=lang;
    btn.setAttribute('title',lang==='en'?'Ubah ke Bahasa Indonesia':'Switch to English');
    try{localStorage.setItem('lang',lang)}catch(e){}
  }
  btn.addEventListener('click',function(){
    apply(document.documentElement.lang==='en'?'id':'en');
  });
  var saved='id';try{saved=localStorage.getItem('lang')||'id'}catch(e){}
  if(saved==='en')apply('en');
})();
