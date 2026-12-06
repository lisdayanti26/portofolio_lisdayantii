/* ===== Data (kata-kata mengikuti CV Lisdayanti) ===== */
const IMG = f => `img/${f}`;
const L='#d9ccff', P='#ff9ecb', M='#a8f0d8', B='#ffe9a0';
const skills = [
  // [nama, kelompok, ikon, warna]
  ['Pengalamatan Jaringan (IP & CIDR)','Jaringan','bi bi-123',M],['Cisco Packet Tracer','Jaringan','bi bi-diagram-3',B],
  ['Pengkabelan','Jaringan','bi bi-ethernet',P],['Setting MikroTik','Jaringan','bi bi-router',L],
  ['Setting Access Point','Jaringan','bi bi-wifi',M],['Setting Switch Unmanageable','Jaringan','bi bi-hdd-network',B],
  ['Membangun Topologi Jaringan','Jaringan','bi bi-diagram-2',P],['Network Environment: Basic Config','Jaringan','bi bi-gear-wide-connected',L],
  ['Switching Config','Jaringan','bi bi-hdd-rack',M],['Routing Config','Jaringan','bi bi-signpost-split',B],
  ['DNS','Sistem','bi bi-globe2',P],['Web Server','Sistem','devicon-apache-plain colored',L],['Mail Server','Sistem','bi bi-envelope-at',M],
  ['FTP','Sistem','bi bi-cloud-arrow-up',B],['VPN','Sistem','bi bi-shield-lock',P],['Firewall','Sistem','bi bi-bricks',L],
  ['Linux Environment','Sistem','devicon-linux-plain',B],['Windows Environment','Sistem','devicon-windows8-original colored',M],
  ['Flutter','Pemrograman','devicon-flutter-plain colored',L],['Java','Pemrograman','devicon-java-plain colored',B],
  ['C++','Pemrograman','devicon-cplusplus-plain colored',P],['PHP','Pemrograman','devicon-php-plain colored',L],
  ['JavaScript','Pemrograman','devicon-javascript-plain colored',P],['HTML','Pemrograman','devicon-html5-plain colored',B],
  ['CSS','Pemrograman','devicon-css3-plain colored',M],['Database','Pemrograman','devicon-mysql-plain colored',L],
  ['VS Code','Tools','devicon-vscode-plain colored',M],['XAMPP','Tools','bi bi-box-seam',B],['NetBeans','Tools','devicon-netbeans-plain colored',P],
  ['Android Studio','Tools','devicon-androidstudio-plain colored',L],['Firebase','Tools','devicon-firebase-plain colored',B],
  ['draw.io','Tools','bi bi-bezier2',P],['OpenRefine','Tools','bi bi-funnel',L],['KNIME','Tools','bi bi-bar-chart-steps',M],
  ['Canva','Tools','bi bi-palette-fill',B],['CapCut','Tools','bi bi-scissors',P]
];
document.getElementById('softSkills').textContent = 'Kepemimpinan, komunikasi & kehumasan, koordinasi tim, pengelolaan media sosial, notulensi';

const projects = [
  ['Aplikasi Termometer','Flutter','Aplikasi Flutter untuk menampilkan suhu dengan tampilan sederhana.','flutter-termometer.jpg'],
  ['Aplikasi Pengukur Indeks Massa Tubuh','Flutter','Aplikasi Flutter yang menghitung berat badan dan menampilkan kategorinya.','flutter-berat-badan.jpg'],
  ['Aplikasi Keuangan UMKM','Flutter','Pencatatan keuangan usaha kecil dengan form login.','flutter-keuangan-umkm.jpg'],
  ['Aplikasi Perpustakaan Saidjah Adinda','Flutter','Aplikasi layanan perpustakaan yang dibuat dengan Flutter.','flutter-perpustakaan.jpg'],
  ['Class Diagram Sistem Perpustakaan & Akademik','draw.io','Pemodelan sistem menggunakan class diagram.','drawio-class-diagram.jpg'],
  ['Sequence Diagram Login','draw.io','Alur interaksi halaman login, sistem, dan database.','drawio-sequence-diagram.jpg'],
  ['Konfigurasi Lingkungan Linux','Linux','Konfigurasi jaringan dan instalasi database MariaDB di Linux.','linux-mariadb.jpg'],
  ['Perancangan Topologi Jaringan','Cisco Packet Tracer','Membangun topologi jaringan beserta konfigurasi switching dan routing.','topologi-packet-tracer.jpg']
];
const exp = [
 ['Pengalaman Kerja','2024 - Sekarang','SMK Mulia Hati Insani | Guru Produktif TKJ','Teknik Komputer dan Jaringan',['Mengampu mata pelajaran Perencanaan Perangkat Jaringan dan Teknologi Jaringan Kabel dan Nirkabel: topologi jaringan, pengalamatan IP, CIDR, perencanaan jaringan, konfigurasi, serta perawatan jaringan.','Membimbing siswa dalam praktik pembuatan dan konfigurasi jaringan kabel dan nirkabel di laboratorium.','Menjalankan peran sebagai Wali Kelas dan panitia Praktik Kerja Lapangan (PKL) siswa.']],
 ['Pengalaman Kerja','2024 - Sekarang','SMK Mulia Hati Insani | Pelatih (Coach) Lomba IT','Network System Administrator & Olimpiade Jaringan Mikrotik',['Melatih dan mendampingi peserta lomba IT Network System Administrator tingkat kabupaten dan provinsi.','Mendampingi peserta Olimpiade Jaringan Mikrotik tingkat nasional (2025 dan 2026).']],
 ['Pengalaman Kerja','2025 - Sekarang','SMK Mulia Hati Insani | Admin Sekolah','Humas & Media Sosial',['Mengelola media sosial sekolah untuk mendukung publikasi dan citra sekolah.','Membantu Wakasek Humas: pendampingan MoU, penerimaan tamu, dan penyusunan notulensi rapat.']],
 ['Pengalaman Kerja','Agu - Nov 2026','MySkill | Campus Ambassador Batch 3','Ambassador Level 3 Crew',['Menyelesaikan program MySkill Campus Ambassador Batch 3 dan aktif mengikuti bootcamp serta seminar yang berkaitan dengan Sistem Informasi.']],
 ['Pengalaman Kerja','PKL','Dinas Penanaman Modal dan PTSP Kab. Lebak','Divisi Sekretariat',['Menjalani Praktik Kerja Lapangan (PKL) di bidang kesekretariatan dan administrasi perkantoran.']],
 ['Pendidikan','Saat Ini','Universitas Pamulang (Kampus Serang) | S1 Sistem Informasi','IPK Sementara: 3,69',['Pembersihan data (data cleansing) menggunakan OpenRefine dan KNIME.','Pemodelan sistem: use case diagram dan sequence diagram menggunakan draw.io.','Proyek aplikasi Flutter: Termometer, Keuangan UMKM, dan Perpustakaan Saidjah Adinda.']],
 ['Pendidikan','Lulus: 2024','SMK Mulia Hati Insani Warunggunung | Teknik Komputer dan Jaringan','',['Juara Umum Jurusan TKJ tiga kali berturut-turut dan Juara 1 peringkat kelas dari kelas X hingga XII.']],
 ['Organisasi','2023 - 2024','OSIS SMK Mulia Hati Insani | Ketua','',['Memimpin pengurus OSIS dalam merencanakan dan melaksanakan program kerja kesiswaan.']],
 ['Organisasi','2023 - 2024','Pusat Informasi dan Konseling Remaja (PIK-R) | Wakil Ketua','',['Mendampingi ketua dalam kegiatan edukasi dan konseling sebaya bagi remaja.']],
 ['Organisasi','Semasa SMK','Patroli Keamanan Sekolah (PKS) | Divisi Humas','',['Menjalankan fungsi kehumasan dan komunikasi organisasi.']],
 ['Organisasi','Semasa SMK','Panitia Kegiatan Sekolah & Luar Sekolah','',['Aktif sebagai panitia berbagai kegiatan, serta mengikuti kegiatan ekstrakurikuler dan kokurikuler.']],
 ['Penghargaan','2024','Juara 1 IT Network System Administrator Tingkat Kabupaten Lebak','',[]],
 ['Penghargaan','2024','Peserta IT Network System Administrator Tingkat Provinsi Banten','',[]],
 ['Penghargaan','2023','Peserta Olimpiade Mikrotik Nasional Citraweb','',[]],
 ['Penghargaan','2022 - 2024','Juara Umum Jurusan TKJ (3 kali berturut-turut) & Juara 1 Kelas X-XII','',[]]
];
const gallery = [
 ['juara-lomba-1.jpg','Juara 1 ITNSA Tingkat Kabupaten Lebak 2024','Prestasi Lomba'],['lks-provinsi-banten.jpg','Peserta ITNSA Tingkat Provinsi Banten 2024','Prestasi Lomba'],
 ['koleksi-penghargaan.jpg','Koleksi piala & sertifikat penghargaan','Prestasi Lomba'],['siswa-juara.jpg','Bersama siswa peraih piala','Prestasi Lomba'],
 ['lks-2026-juara.jpg','Siswa binaan peraih medali LKS','Prestasi Lomba'],['piagam.jpg','Dengan piagam penghargaan','Prestasi Lomba'],
 ['melatih-1.jpg','Pendampingan peserta lomba tingkat kabupaten','Pelatih & Pendamping'],['lks-2026-spanduk.jpg','Pendampingan LKS Tingkat Provinsi Banten','Pelatih & Pendamping'],
 ['sertifikat-omn-2026.jpg','Sertifikat Pendamping Olimpiade Jaringan Mikrotik 2026','Pelatih & Pendamping'],['lomba-lab.jpg','Suasana lomba di laboratorium','Pelatih & Pendamping'],
 ['latihan-1.jpg','Sesi latihan peserta lomba','Pelatih & Pendamping'],['latihan-2.jpg','Latihan konfigurasi jaringan','Pelatih & Pendamping'],
 ['bimbingan-1.jpg','Membimbing praktikum siswa TKJ','Mengajar & Praktikum'],['melatih-2.jpg','Pendampingan praktik di laboratorium komputer','Mengajar & Praktikum'],
 ['mengajar-lab.jpg','Kegiatan praktikum di laboratorium','Mengajar & Praktikum'],['bimbingan-2.jpg','Membimbing siswa di laboratorium','Mengajar & Praktikum'],
 ['kerja-lab.jpg','Menyiapkan perangkat praktik','Mengajar & Praktikum'],['wali-kelas.jpg','Bersama siswa kelas wali','Mengajar & Praktikum'],['foto-bersama.jpg','Kegiatan bersama siswa dan guru','Mengajar & Praktikum'],
 ['flutter-termometer.jpg','Aplikasi Termometer (Flutter)','Proyek Aplikasi'],['flutter-berat-badan.jpg','Aplikasi pengukur Indeks Massa Tubuh (Flutter)','Proyek Aplikasi'],
 ['flutter-keuangan-umkm.jpg','Aplikasi Keuangan UMKM (Flutter)','Proyek Aplikasi'],['flutter-perpustakaan.jpg','Aplikasi Perpustakaan Saidjah Adinda','Proyek Aplikasi'],
 ['drawio-class-diagram.jpg','Class diagram sistem perpustakaan & akademik','Proyek Aplikasi'],['drawio-sequence-diagram.jpg','Sequence diagram login (draw.io)','Proyek Aplikasi'],['desain-canva.jpg','Desain konten dengan Canva','Proyek Aplikasi'],
 ['linux-1.jpg','Konfigurasi lingkungan Linux','Jaringan & Linux'],['linux-2.jpg','Konfigurasi jaringan di Linux','Jaringan & Linux'],['linux-mariadb.jpg','Instalasi MariaDB di Linux','Jaringan & Linux'],
 ['cisco-switch-config.jpg','Konfigurasi switch Cisco','Jaringan & Linux'],['vlan-switch.jpg','Konfigurasi VLAN pada switch','Jaringan & Linux'],['topologi-packet-tracer.jpg','Perancangan topologi jaringan','Jaringan & Linux'],
 ['sertifikat-myskill.jpg','MySkill Campus Ambassador Batch 3','Sertifikat & Kegiatan'],['sertifikat-omn-2025a.jpg','Sertifikat Olimpiade Jaringan Mikrotik 2025','Sertifikat & Kegiatan'],
 ['sertifikat-omn-2025b.jpg','Sertifikat Pendamping Olimpiade Jaringan Mikrotik 2025','Sertifikat & Kegiatan'],['seminar-online.jpg','Mengikuti seminar online','Sertifikat & Kegiatan'],['humas-tamu.jpg','Dokumentasi kegiatan sekolah','Sertifikat & Kegiatan']
];

/* ===== Latar IT: jaringan titik yang saling terhubung ===== */
(function(){
  const c=document.getElementById('bg'), x=c.getContext('2d'), reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w,h,pts=[];
  function size(){ w=c.width=innerWidth; h=c.height=innerHeight; pts=Array.from({length:Math.min(70,w/18|0)},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35})); }
  function draw(){
    x.clearRect(0,0,w,h);
    for(const p of pts){ if(!reduce){p.x+=p.vx;p.y+=p.vy; if(p.x<0||p.x>w)p.vx*=-1; if(p.y<0||p.y>h)p.vy*=-1;}
      x.fillStyle='rgba(94,234,212,.7)'; x.beginPath(); x.arc(p.x,p.y,2,0,6.3); x.fill(); }
    for(let i=0;i<pts.length;i++) for(let j=i+1;j<pts.length;j++){
      const d=Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y);
      if(d<150){ x.strokeStyle=`rgba(255,158,203,${.28*(1-d/150)})`; x.beginPath(); x.moveTo(pts[i].x,pts[i].y); x.lineTo(pts[j].x,pts[j].y); x.stroke(); } }
    if(!reduce) requestAnimationFrame(draw);
  }
  addEventListener('resize',()=>{size(); if(reduce)draw();}); size(); draw();
})();

/* ===== Helper filter ===== */
function filterBar(el, items, onPick){
  const groups = ['Semua', ...new Set(items)];
  el.innerHTML = groups.map((g,i)=>`<button class="${i?'':'on'}" data-g="${g}">${g}</button>`).join('');
  el.addEventListener('click', e=>{
    const b = e.target.closest('button'); if(!b) return;
    el.querySelectorAll('button').forEach(v=>v.classList.toggle('on', v===b));
    onPick(b.dataset.g);
  });
}

/* ===== Skills ===== */
const grid = document.getElementById('skillGrid');
function renderSkills(g='Semua'){
  grid.innerHTML = skills.filter(s=>g==='Semua'||s[1]===g).map(s =>
    `<div class="app"><span class="ico" style="--bg2:${s[3]}"><i class="${s[2]}"></i></span>${s[0]}</div>`).join('');
}
filterBar(document.getElementById('skillFilters'), skills.map(s=>s[1]), renderSkills); renderSkills();

/* ===== Projects ===== */
document.getElementById('projectGrid').innerHTML = projects.map(p =>
  `<div class="col-md-6 col-lg-3"><article class="card-p"><img src="${IMG(p[3])}" alt="${p[0]}" data-cap="${p[0]}" loading="lazy">
   <div><span class="tag">${p[1]}</span><h3>${p[0]}</h3><p>${p[2]}</p></div></article></div>`).join('');

/* ===== Pengalaman / Pendidikan / Organisasi / Penghargaan ===== */
const tl = document.getElementById('timeline');
function renderExp(g='Semua'){
  tl.innerHTML = exp.filter(e=>g==='Semua'||e[0]===g).map(e =>
    `<li><time>${e[1]}</time><h3>${e[2]}</h3>${e[3]?`<p class="sub">${e[3]}</p>`:''}${e[4].length?`<ul>${e[4].map(i=>`<li>${i}</li>`).join('')}</ul>`:''}</li>`).join('');
}
filterBar(document.getElementById('expFilters'), exp.map(e=>e[0]), renderExp); renderExp();

/* ===== Gallery ===== */
const gal = document.getElementById('galGrid');
function renderGallery(g='Semua'){
  gal.innerHTML = gallery.filter(x=>g==='Semua'||x[2]===g).map(x =>
    `<div class="col-6 col-md-4 col-lg-3"><div class="g-item"><figure><img src="${IMG(x[0])}" alt="${x[1]}" data-cap="${x[1]}" loading="lazy"><figcaption>${x[1]}</figcaption></figure></div></div>`).join('');
}
filterBar(document.getElementById('galFilters'), gallery.map(x=>x[2]), renderGallery); renderGallery();

/* ===== Lightbox ===== */
const lb = new bootstrap.Modal(document.getElementById('lightbox'));
document.addEventListener('click', e=>{
  const img = e.target.closest('.g-item img, .card-p img'); if(!img) return;
  document.getElementById('lbImg').src = img.src;
  document.getElementById('lbImg').alt = img.alt;
  document.getElementById('lbCap').textContent = img.dataset.cap;
  lb.show();
});

/* ===== Lanyard: foto formal menggantung & berayun saat scroll ===== */
(function(){
  const el = document.getElementById('lanyard'), sec = document.getElementById('about');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let angle = 0, vel = 0, lastY = scrollY, drop = 1;
  function frame(){
    const dy = scrollY - lastY; lastY = scrollY;
    const r = sec.getBoundingClientRect(), vh = innerHeight;
    const target = Math.min(Math.max((vh - r.top) / (vh * .55), 0), 1);   // 0 = di luar layar, 1 = tergantung
    drop += ((1 - target) - drop) * .12;
    if(!reduce){ vel += -angle * .045 - vel * .06 + dy * .035; angle += vel; angle = Math.max(-28, Math.min(28, angle)); }
    el.style.transform = `translateY(${-drop * 520}px) rotate(${angle}deg)`;
    requestAnimationFrame(frame);
  }
  frame();
})();

/* ===== Mini app: Kalkulator CIDR ===== */
(function(){
  const ip = document.getElementById('ip'), c = document.getElementById('cidr'),
        out = document.getElementById('cidrOut'), res = document.getElementById('cidrRes');
  const toStr = n => [n>>>24, n>>>16&255, n>>>8&255, n&255].join('.');
  function calc(){
    out.textContent = c.value;
    const p = ip.value.trim().split('.').map(Number);
    if(p.length!==4 || p.some(x=>isNaN(x)||x<0||x>255)){ res.innerHTML = '<dt>Status</dt><dd>IP belum valid</dd>'; return; }
    const n = ((p[0]<<24)|(p[1]<<16)|(p[2]<<8)|p[3])>>>0, len = +c.value;
    const mask = (0xFFFFFFFF << (32-len))>>>0, net = (n & mask)>>>0, bc = (net | ~mask)>>>0;
    res.innerHTML = [['Network',toStr(net)+'/'+len],['Subnet mask',toStr(mask)],['Broadcast',toStr(bc)],
      ['Host pertama',toStr(net+1)],['Host terakhir',toStr(bc-1)],['Jumlah host',(2**(32-len)-2).toLocaleString('id-ID')]]
      .map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join('');
  }
  ip.addEventListener('input', calc); c.addEventListener('input', calc); calc();
})();

/* ===== Form kontak -> membuka aplikasi email ===== */
document.getElementById('contactForm').addEventListener('submit', e=>{
  e.preventDefault();
  const n = fName.value, m = fMail.value, t = fMsg.value;
  location.href = `mailto:elislisdayanti656@gmail.com?subject=${encodeURIComponent('Pesan dari '+n)}&body=${encodeURIComponent(t+'\n\n'+n+' ('+m+')')}`;
});
