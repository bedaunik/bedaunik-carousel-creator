// Data: ukuran, tema, gradasi, font, layout, template
const SIZES=[['4:5',1080,1350],['3:4',1080,1440],['1:1',1080,1080],['9:16',1080,1920]];

// bg, text, soft, b1 (blok 1), b2 (blok 2), accent, card
const THEMES=[
 ['Terang','#ffffff','#141414','#6b6b6b','#f1f1ef','#dcdcd8','#b9563a','#f5f5f3'],
 ['Gelap','#121212','#f7f7f5','#a5a5a0','#242424','#3a3a3a','#d4714f','#1f1f1f'],
 ['Kobalt','#2f55e8','#ffffff','#d5deff','#2443c2','#6f8bf5','#ffe14a','#ffffff'],
 ['Mentega','#ffd84d','#1d1a0c','#6b5d1c','#f3c61f','#ffeb9c','#d9301a','#fff8dc'],
 ['Tomat','#e8432d','#fff6ef','#ffd3c6','#c93320','#ff8068','#ffe27a','#fff6ef'],
 ['Permen','#ffc9dc','#4a0d28','#8b4260','#ffb0cc','#ffe3ec','#e3135f','#fff4f8'],
 ['Lilac','#d5ccf7','#221544','#62558c','#bfb2ef','#ebe6fc','#5a2be0','#f7f5ff'],
 ['Pistachio','#cfe3b4','#1d2b12','#566b40','#b9d495','#e6f1d6','#d4481c','#f6faee'],
 ['Hutan','#12382b','#f1f7e9','#a9c6b2','#1b4c3b','#2f6a53','#d8f25c','#eef5e6'],
 ['Langit','#cfe8f7','#0c2a3d','#4b6d82','#b3d9ef','#e8f5fc','#ff5a36','#f6fbfe'],
 ['Anggur','#2a0c2e','#fbeaf6','#c79dc2','#431a48','#64306a','#ff8ac2','#fbeaf6'],
 ['Pasir','#e6d9c6','#2a2118','#75654f','#d8c7ae','#f2eadd','#1f5f5b','#fbf7f0'],
 ['Tosca','#0f6f73','#f0fbf9','#a8dad6','#0b5a5e','#2f9094','#ffcf5c','#f0fbf9'],
 ['Neon','#0b0b0d','#ffffff','#9a9aa3','#1b1b20','#2e2e36','#c8ff2e','#1b1b20'],
 ['Aprikot','#ffb584','#3a1607','#8a4a28','#ff9f63','#ffd4b5','#2b3fd6','#fff3ea']
].map(a=>({name:a[0],bg:a[1],text:a[2],soft:a[3],b1:a[4],b2:a[5],accent:a[6],card:a[7]}));

// [sudut, warna...]
const GRADS=[
 [180,'#2f55e8','#f1e8ee'],[180,'#101820','#5f7d88'],[180,'#ff6a3d','#ffd9b8'],[180,'#2a0c2e','#e6bfd6'],[180,'#f7f7f5','#cfd6dc'],[180,'#0c3b2e','#c9dfb4'],
 [135,'#ff5f8f','#ffc56b'],[135,'#5a2be0','#ff8ac2'],[135,'#0f6f73','#a8e6cf'],[135,'#1b2a6b','#4fa3e0'],[135,'#ffe14a','#ff8a5c'],[135,'#d5ccf7','#ffd9e6'],
 [180,'#0b0b0d','#2c2c34'],[180,'#3a0d0d','#e8432d'],[180,'#1a1033','#6a4fd1'],[180,'#052b3a','#1d9fb0'],[180,'#2b2118','#b08a5b'],[180,'#0b1f14','#3f8f5c'],
 [160,'#ffffff','#ffe3ec','#cfe8f7'],[160,'#fff3c9','#ffd0b0','#f7a8c4'],[160,'#cfe8f7','#d5ccf7','#ffd9e6'],[160,'#e8f8df','#cfe8f7','#ffffff'],[160,'#fde7d3','#f3c7b8','#c9b3d9'],[160,'#dfe7ef','#b8c7d9','#8fa3bd'],
 ['r','#ff8a5c','#e8432d','#5a1020'],['r','#6f8bf5','#2443c2','#0c1440'],['r','#d8f25c','#4e9b4a','#0f3326'],['r','#ffd9e6','#ff8ac2','#8a2be0'],['r','#ffffff','#e8e4dc','#c9c0b0'],['r','#3a3a44','#17171b','#050506']
];

const PATS=[['','Polos'],['dot','Titik'],['grid','Kotak'],['line','Garis'],['diag','Serong'],['ring','Lingkar']];

// [nama, kelompok, bobot]
const FONTS=[
 ['Zen Kaku Gothic New','Jepang',[500,900]],['Libre Franklin','Sans',[400,900]],['Schibsted Grotesk','Sans',[400,800]],['Chivo','Sans',[400,900]],['Epilogue','Sans',[400,800]],['Gabarito','Sans',[400,800]],['Rubik','Sans',[400,800]],['Instrument Sans','Sans',[400,700]],['Inter','Sans',[400,800]],['Plus Jakarta Sans','Sans',[400,800]],['DM Sans','Sans',[400,700]],['Poppins','Sans',[400,700]],['Montserrat','Sans',[400,800]],['Manrope','Sans',[400,800]],['Outfit','Sans',[400,700]],['Sora','Sans',[400,700]],['Figtree','Sans',[400,800]],['Work Sans','Sans',[400,700]],['Space Grotesk','Sans',[400,700]],['Urbanist','Sans',[400,800]],['Nunito','Sans',[400,800]],
 ['Bricolage Grotesque','Sans',[400,800]],['Source Sans 3','Sans',[400,700]],['Open Sans','Sans',[400,800]],['Lato','Sans',[400,900]],['Roboto','Sans',[400,900]],['Hind','Sans',[400,700]],['Quicksand','Sans',[400,700]],['Josefin Sans','Sans',[400,700]],['Karla','Sans',[400,800]],['Mulish','Sans',[400,800]],['IBM Plex Sans','Sans',[400,700]],['Andika','Sans',[400,700]],
 ['Fjalla One','Tebal',[400]],['Unica One','Tebal',[400]],
 ['Newsreader','Serif',[400,700]],['Merriweather','Serif',[400,900]],['Libre Baskerville','Serif',[400,700]],['EB Garamond','Serif',[400,700]],['Crimson Text','Serif',[400,700]],['Spectral','Serif',[400,700]],['IBM Plex Serif','Serif',[400,700]],['Arvo','Serif',[400,700]],['Yeseva One','Serif',[400]],['Philosopher','Serif',[400,700]],
 ['Amatic SC','Tangan',[400,700]],
 ['Anton','Tebal',[400]],['Archivo Black','Tebal',[400]],['Bebas Neue','Tebal',[400]],['Oswald','Tebal',[400,700]],['League Spartan','Tebal',[400,800]],['Barlow Condensed','Tebal',[400,700]],['Syne','Tebal',[400,800]],['Unbounded','Tebal',[400,800]],['Bowlby One','Tebal',[400]],['Rubik Mono One','Tebal',[400]],
 ['Playfair Display','Serif',[400,800]],['DM Serif Display','Serif',[400]],['Source Serif 4','Serif',[400,700]],['Fraunces','Serif',[400,700]],['Lora','Serif',[400,700]],['Instrument Serif','Serif',[400]],['Cormorant Garamond','Serif',[400,700]],['Abril Fatface','Serif',[400]],['Bitter','Serif',[400,700]],['Young Serif','Serif',[400]],
 ['Caveat','Tangan',[400,700]],['Permanent Marker','Tangan',[400]],['Pacifico','Tangan',[400]],['Gochi Hand','Tangan',[400]],['Shadows Into Light','Tangan',[400]],['Kalam','Tangan',[400,700]],
 ['Fredoka','Unik',[400,700]],['Baloo 2','Unik',[400,800]],['Lilita One','Unik',[400]],['Righteous','Unik',[400]],['Bungee','Unik',[400]],['Press Start 2P','Unik',[400]],['Space Mono','Unik',[400,700]],['Special Elite','Unik',[400]],
 ['Noto Sans JP','Jepang',[400,800]],['Zen Maru Gothic','Jepang',[400,700]],['Dela Gothic One','Jepang',[400]],['RocknRoll One','Jepang',[400]],['Yusei Magic','Jepang',[400]],['Reggae One','Jepang',[400]],['Shippori Mincho','Jepang',[400,700]],['DotGothic16','Jepang',[400]]
];
const PAIRS=[['Zen Kaku Gothic New','Zen Kaku Gothic New'],['Libre Franklin','Libre Franklin'],['Shippori Mincho','Zen Kaku Gothic New'],['Anton','Libre Franklin'],['Schibsted Grotesk','Schibsted Grotesk'],['Young Serif','Zen Kaku Gothic New'],['Dela Gothic One','Zen Kaku Gothic New'],['Archivo Black','Work Sans'],['Bebas Neue','Barlow Condensed'],['Chivo','Chivo'],['Lilita One','Nunito'],['Gabarito','Gabarito'],['Playfair Display','Libre Franklin'],['RocknRoll One','Zen Kaku Gothic New'],['Bricolage Grotesque','Newsreader','Modern'],['Montserrat','Hind','Modern'],['Quicksand','Quicksand','Modern'],['Oswald','Merriweather','Tegas'],['Oswald','EB Garamond','Tegas'],['Fjalla One','Libre Baskerville','Tegas'],['Abril Fatface','Poppins','Tegas'],['Arvo','Lato','Tegas'],['Unica One','Crimson Text','Tegas'],['Playfair Display','Source Sans 3','Elegan'],['DM Serif Display','DM Sans','Elegan'],['Yeseva One','Josefin Sans','Elegan'],['Libre Baskerville','Montserrat','Elegan'],['Fraunces','DM Sans','Elegan'],['Instrument Serif','Instrument Sans','Elegan'],['Lora','Roboto','Hangat'],['Lora','Merriweather','Hangat'],['Spectral','Karla','Hangat'],['Philosopher','Mulish','Hangat'],['Amatic SC','Andika','Hangat'],['Source Sans 3','Source Serif 4','Rapi'],['IBM Plex Serif','IBM Plex Sans','Rapi'],['Work Sans','Open Sans','Rapi'],['Montserrat','Crimson Text','Rapi']]; // [judul, isi, kelompok]

// ---- Layout ----
let _n=0;const uid=()=>Date.now().toString(36)+(_n++).toString(36)+Math.random().toString(36).slice(2,5);
const T=(slot,text,x,y,w,h,fs,o={})=>({t:'text',slot,text,x,y,w,h,fs,f:'body',b:0,c:'text',al:'left',va:'top',lh:1.35,...o});
const Hd=(text,x,y,w,h,fs,o={})=>T('head',text,x,y,w,h,fs,{f:'head',b:1,lh:1.1,ls:0,...o});
const I=(slot,x,y,w,h,o={})=>({t:'img',slot,m:'',x,y,w,h,r:0,z:1,px:0,py:0,...o});
const B=(x,y,w,h,c,o={})=>({t:'box',deco:1,x,y,w,h,c,r:0,...o});
const M=84;
const LAY=[
 // Sampul
 ['c1','Sampul','Tengah',(W,H)=>[T('label','Kategori',M,H*.2,W-M*2,70,34,{al:'center',b:1,box:'hug',bc:'accent',c:'onAccent',br:60}),Hd('Judul carousel yang bikin berhenti scroll',M,H*.27,W-M*2,H*.36,112,{al:'center',va:'middle'}),T('sub','Satu kalimat yang menjelaskan isinya',M+60,H*.655,W-M*2-120,H*.14,48,{al:'center',c:'soft'})]],
 ['c2','Sampul','Judul besar',(W,H)=>[T('label','Kategori',M,M,W-M*2,60,34,{b:1,c:'accent'}),Hd('Judul besar di sini',M,H*.17,W-M*2,H*.52,184,{va:'bottom',lh:.98,ls:-1}),T('sub','Satu kalimat penjelas yang singkat',M,H*.72,W*.74,H*.14,48,{c:'soft'})]],
 ['c3','Sampul','Foto penuh',(W,H)=>[I('img1',0,0,W,H,{sh:.75}),Hd('Judul di atas foto',M,H*.46,W-M*2,H*.3,116,{va:'bottom',c:'#ffffff'}),T('sub','Keterangan singkat',M,H*.775,W-M*2,H*.1,46,{c:'#ffffff'})]],
 ['c4','Sampul','Foto atas',(W,H)=>[I('img1',0,0,W,H*.55),Hd('Judul carousel kamu',M,H*.59,W-M*2,H*.2,100),T('sub','Keterangan singkat',M,H*.8,W-M*2,H*.08,44,{c:'soft'})]],
 ['c5','Sampul','Bingkai',(W,H)=>[Hd('Judul carousel kamu',M,M,W-M*2,H*.24,104,{al:'center',va:'middle'}),I('img1',M,H*.33,W-M*2,H*.53,{r:44})]],
 ['c6','Sampul','Kolase',(W,H)=>[I('img1',M,M,W*.5,H*.34,{r:28}),I('img2',M+W*.5+24,M,W-M*2-W*.5-24,H*.165,{r:28}),I('img3',M+W*.5+24,M+H*.165+24,W-M*2-W*.5-24,H*.175-24,{r:28}),Hd('Judul dengan tiga foto',M,H*.46,W-M*2,H*.28,120,{va:'middle'}),T('sub','Keterangan singkat',M,H*.76,W-M*2,H*.1,46,{c:'soft'})]],
 ['c7','Sampul','Blok warna',(W,H)=>[B(0,0,W,H*.6,'accent'),I('img1',W*.52,H*.33,W*.4,W*.4,{r:999}),Hd('Judul di blok warna',M,M,W-M*2,H*.24,120,{c:'onAccent'}),T('sub','Keterangan singkat yang menjelaskan isi carousel',M,H*.71,W*.62,H*.15,44)]],
 // Teks
 ['t1','Teks','Judul dan isi',(W,H)=>[Hd('Judul slide',M,H*.1,W-M*2,H*.24,92,{va:'bottom'}),T('body','Tulis penjelasannya di sini. Dua sampai empat kalimat sudah cukup supaya enak dibaca.',M,H*.38,W-M*2,H*.48,54)]],
 ['t2','Teks','Nomor besar',(W,H)=>[T('num','1',M,H*.05,W*.6,H*.32,380,{f:'head',b:1,c:'accent',lh:1,ls:-2}),Hd('Judul poin',M,H*.41,W-M*2,H*.16,84),T('body','Penjelasan singkat untuk poin ini.',M,H*.58,W-M*2,H*.28,52,{c:'soft'})]],
 ['t3','Teks','Kutipan',(W,H)=>[T('num','“',M-10,H*.08,300,H*.2,360,{f:'head',b:1,c:'accent',lh:1}),Hd('Tulis kutipannya di sini',M,H*.27,W-M*2,H*.42,88,{b:0,lh:1.18}),T('sub','Nama, peran',M,H*.73,W-M*2,H*.1,46,{b:1,c:'soft'})]],
 ['t4','Teks','Satu kalimat',(W,H)=>[Hd('Satu kalimat yang paling penting.',M,H*.12,W-M*2,H*.7,150,{va:'middle',lh:1.04,ls:-1})]],
 ['t5','Teks','Kartu',(W,H)=>[B(M,H*.12,W-M*2,H*.72,'card',{r:48}),Hd('Judul kartu',M+64,H*.17,W-M*2-128,H*.18,80,{c:'onCard',va:'bottom'}),T('body','Isi kartu. Cocok untuk definisi, catatan, atau rangkuman.',M+64,H*.38,W-M*2-128,H*.41,52,{c:'onCard'})]],
 ['t6','Teks','Dua sisi',(W,H)=>{const w=(W-M*2-28)/2,y=H*.32,h=H*.53;return[Hd('Ini atau itu?',M,H*.09,W-M*2,H*.19,92,{va:'middle'}),B(M,y,w,h,'b1',{r:36}),B(M+w+28,y,w,h,'accent',{r:36}),T('a1','Pilihan A',M+40,y+44,w-80,110,48,{b:1,c:'onB1'}),T('b1','Kelebihan dan kekurangan pilihan pertama.',M+40,y+160,w-80,h-200,46,{c:'onB1'}),T('a2','Pilihan B',M+w+68,y+44,w-80,110,48,{b:1,c:'onAccent'}),T('b2','Kelebihan dan kekurangan pilihan kedua.',M+w+68,y+160,w-80,h-200,46,{c:'onAccent'})]}],
 // Daftar
 ['d1','Daftar','Poin',(W,H)=>[Hd('Judul daftar',M,H*.09,W-M*2,H*.21,92,{va:'bottom'}),T('body','- Poin pertama\n- Poin kedua\n- Poin ketiga\n- Poin keempat',M,H*.35,W-M*2,H*.51,54,{lh:1.5})]],
 ['d2','Daftar','Tiga langkah',(W,H)=>{const o=[Hd('Tiga langkah',M,H*.07,W-M*2,H*.17,84,{va:'middle'})],h=H*.185;for(let i=0;i<3;i++){const y=H*.27+i*(h+20);o.push(B(M,y,W-M*2,h,'b1',{r:32}),{...T('',''+(i+1),M+16,y,120,h,84,{f:'head',b:1,c:'accent',al:'center',va:'middle'}),deco:1},T('a'+(i+1),'Langkah '+(i+1),M+160,y+h*.08,W-M*2-200,h*.38,50,{b:1,c:'onB1',va:'bottom',lh:1.2}),T('b'+(i+1),'Penjelasan singkat langkah ini.',M+160,y+h*.49,W-M*2-200,h*.45,40,{c:'onB1'}))}return o}],
 ['d3','Daftar','Empat kotak',(W,H)=>{const o=[Hd('Empat hal penting',M,H*.07,W-M*2,H*.17,84,{va:'middle'})],w=(W-M*2-24)/2,h=(H*.6-24)/2;for(let i=0;i<4;i++){const x=M+(i%2)*(w+24),y=H*.265+(i>1?h+24:0);o.push(B(x,y,w,h,i==0||i==3?'b1':'b2',{r:32}),T('a'+(i+1),'Hal '+(i+1),x+34,y+34,w-68,h*.32,52,{b:1,c:i==0||i==3?'onB1':'onB2'}),T('b'+(i+1),'Keterangan singkat.',x+34,y+34+h*.34,w-68,h*.56-34,42,{c:i==0||i==3?'onB1':'onB2'}))}return o}],
 // Angka
 ['a1','Angka','Satu angka',(W,H)=>[T('label','Tahukah kamu?',M,H*.11,W-M*2,70,40,{b:1,c:'soft'}),T('num','87%',M,H*.2,W-M*2,H*.34,380,{f:'head',b:1,c:'accent',lh:1,ls:-2,va:'middle'}),Hd('Jelaskan arti angkanya di sini',M,H*.58,W-M*2,H*.26,64,{lh:1.2,ls:0})]],
 ['a2','Angka','Tiga angka',(W,H)=>{const o=[Hd('Hasilnya',M,H*.07,W-M*2,H*.14,84,{va:'middle'})];for(let i=0;i<3;i++){const y=H*.25+i*H*.205;o.push(B(M,y,W-M*2,4,'b2'),T('a'+(i+1),['12rb','4,8','3x'][i],M,y+22,W*.42,H*.165,130,{f:'head',b:1,c:'accent',va:'middle',lh:1,ls:-1}),T('b'+(i+1),'Keterangan angka',M+W*.44,y+22,W-M*2-W*.44,H*.165,48,{va:'middle'}))}return o}],
 // Foto & video
 ['f1','Foto dan video','Penuh',(W,H)=>[I('img1',0,0,W,H,{sh:.55}),T('sub','Keterangan foto',M,H*.7,W-M*2,H*.17,46,{c:'#ffffff',va:'bottom',b:1})]],
 ['f2','Foto dan video','Atas, teks bawah',(W,H)=>[I('img1',M,M,W-M*2,H*.5,{r:36}),Hd('Judul foto',M,H*.6,W-M*2,H*.1,68,{va:'middle'}),T('body','Cerita singkat di balik foto ini.',M,H*.705,W-M*2,H*.155,46,{c:'soft'})]],
 ['f3','Foto dan video','Samping',(W,H)=>[I('img1',0,0,W*.47,H),Hd('Judul',W*.53,H*.12,W*.47-M,H*.26,84,{va:'bottom'}),T('body','Teks di samping foto. Cocok untuk profil atau detail.',W*.53,H*.41,W*.47-M,H*.44,46,{c:'soft'})]],
 ['f4','Foto dan video','Dua foto',(W,H)=>[I('img1',M,M,(W-M*2-24)/2,H*.6,{r:32}),I('img2',M+(W-M*2+24)/2,M,(W-M*2-24)/2,H*.6,{r:32}),Hd('Sebelum dan sesudah',M,H*.7,W-M*2,H*.16,72,{va:'middle'})]],
 ['f5','Foto dan video','Empat foto',(W,H)=>{const w=(W-20)/2,h=(H-20)/2;return[0,1,2,3].map(i=>I('img'+(i+1),(i%2)*(w+20),(i>1)*(h+20),w,h))}],
 ['f6','Foto dan video','Bersambung',(W,H)=>[Hd('Foto yang nyambung ke slide berikutnya',M,H*.08,W-M*2,H*.22,80,{va:'middle'}),I('img1',W*.3,H*.36,W*1.4,H*.48,{r:36,span:1})]],
 ['f9','Foto dan video','Sambungan',(W,H)=>[Hd('Lanjutan foto dari slide sebelumnya',M,H*.08,W-M*2,H*.22,80,{va:'middle'})]],
 ['f7','Foto dan video','Polaroid',(W,H)=>{const w=W*.7,h=H*.58,x=W*.15,y=H*.1;return[B(x,y,w,h,'#ffffff',{rot:-4,sw:.35}),I('img1',x+34,y+34,w-68,h-150,{rot:-4}),T('sub','Tulis kenangannya',M,H*.72,W-M*2,H*.13,60,{f:'head',al:'center',va:'middle'})]}],
 ['f8','Foto dan video','Video tegak',(W,H)=>{const h=H*.76,w=Math.min(h*9/16,W*.56);return[I('img1',M,H*.08,w,h,{r:40}),Hd('Judul video',M+w+44,H*.08,W-w-M*2-44,H*.3,72),T('body','Jelaskan isi videonya di sini.',M+w+44,H*.4,W-w-M*2-44,H*.44,44,{c:'soft'})]}],
 // Produk
 ['p1','Produk','Kartu produk',(W,H)=>[B(M,M,W-M*2,H*.54,'b1',{r:44}),I('img1',M+40,M+40,W-M*2-80,H*.54-80,{r:28}),Hd('Nama produk',M,H*.635,W-M*2,H*.09,72,{va:'middle'}),T('body','Satu keunggulan utama.',M,H*.73,W*.44,H*.13,44,{c:'soft'}),T('num','Rp99.000',W*.52,H*.73,W*.48-M,H*.09,64,{f:'head',b:1,al:'right',c:'accent',va:'middle'})]],
 // Penutup
 ['e1','Penutup','Ajakan',(W,H)=>[Hd('Suka kontennya?',M,H*.2,W-M*2,H*.28,128,{al:'center',va:'bottom'}),T('body','Simpan dulu, lalu kirim ke teman yang butuh.',M+60,H*.51,W-M*2-120,H*.14,50,{al:'center',c:'soft'}),T('label','Ikuti akun ini',M,H*.69,W-M*2,100,44,{al:'center',va:'middle',b:1,box:'hug',bc:'accent',c:'onAccent',br:80})]],
 ['e2','Penutup','Profil',(W,H)=>[I('img1',W/2-170,H*.14,340,340,{r:999}),Hd('Nama akun',M,H*.14+380,W-M*2,H*.14,92,{al:'center',va:'middle'}),T('body','Bahas apa saja di akun ini, dalam satu kalimat.',M+60,H*.61,W-M*2-120,H*.13,48,{al:'center',c:'soft'}),T('label','Ikuti',M,H*.76,W-M*2,96,44,{al:'center',va:'middle',b:1,box:'hug',bc:'accent',c:'onAccent',br:80})]],
 ['e3','Penutup','Pertanyaan',(W,H)=>[B(0,0,W,H*.52,'accent'),Hd('Tim mana kamu?',M,H*.1,W-M*2,H*.34,140,{c:'onAccent',va:'bottom'}),T('body','Tulis jawabanmu di komentar.',M,H*.58,W-M*2,H*.14,50),T('label','Ikuti',M,H*.75,W-M*2,96,44,{va:'middle',b:1,box:'hug',bc:'text',c:'bg',br:80})]],
 // Sampul tambahan
 ['c8','Sampul','Stabilo',(W,H)=>[I('img1',0,0,W,H,{sh:.45}),Hd('Judul dengan stabilo',M,H*.42,W-M*2,H*.42,104,{va:'bottom',box:'line',bc:'accent',c:'onAccent',br:8,lh:1.24})]],
 ['c9','Sampul','Majalah',(W,H)=>[T('label','Edisi ini',M,H*.055,W-M*2,56,36,{b:1,c:'accent'}),Hd('Judul besar di atas',M,H*.11,W-M*2,H*.29,170,{lh:.96,ls:-1}),I('img1',M,H*.43,W-M*2,H*.44)]],
 ['c10','Sampul','Foto bulat',(W,H)=>{const q=Math.min(W*.56,H*.42);return[I('img1',(W-q)/2,H*.08,q,q,{r:999}),Hd('Nama atau judul',M,H*.1+q,W-M*2,H*.2,110,{al:'center',va:'middle'}),T('sub','Keterangan singkat',M+40,H*.31+q,W-M*2-80,H*.1,46,{al:'center',c:'soft'})]}],
 // Teks tambahan
 ['q1','Teks','Tanya jawab',(W,H)=>[B(M,H*.08,W-M*2,H*.24,'accent',{r:40}),Hd('Tulis pertanyaannya di sini?',M+48,H*.08+30,W-M*2-96,H*.24-60,62,{c:'onAccent',va:'middle',lh:1.15,ls:0}),T('body','Jawaban narasumber, ditulis apa adanya.',M,H*.37,W-M*2,H*.33,50),I('img1',M,H*.74,120,120,{r:999}),T('sub','Nama, peran',M+150,H*.74,W-M*2-150,120,42,{b:1,va:'middle'})]],
 ['q2','Teks','Mitos dan fakta',(W,H)=>[B(M,H*.08,W-M*2,H*.36,'b1',{r:40}),T('a1','Mitos',M+52,H*.08+44,W-M*2-104,70,46,{b:1,c:'onB1'}),T('b1','Tulis anggapan yang sering didengar.',M+52,H*.08+130,W-M*2-104,H*.36-170,56,{c:'onB1'}),B(M,H*.47,W-M*2,H*.39,'accent',{r:40}),T('a2','Fakta',M+52,H*.47+44,W-M*2-104,70,46,{b:1,c:'onAccent'}),T('b2','Tulis yang sebenarnya, singkat dan jelas.',M+52,H*.47+130,W-M*2-104,H*.39-170,56,{b:1,c:'onAccent'})]],
 ['q3','Teks','Kosakata',(W,H)=>[Hd('推し',M,H*.12,W-M*2,H*.32,300,{al:'center',va:'middle',lh:1.1}),T('sub','oshi',M,H*.45,W-M*2,H*.08,56,{al:'center',c:'accent',b:1}),B(W/2-50,H*.555,100,6,'b2'),T('body','Arti kata dan contoh pemakaiannya.',M+40,H*.59,W-M*2-80,H*.26,50,{al:'center'})]],
 // Daftar tambahan
 ['d4','Daftar','Jadwal',(W,H)=>{const o=[Hd('Jadwal',M,H*.07,W-M*2,H*.16,96,{va:'middle'})];for(let i=0;i<4;i++){const y=H*.26+i*H*.15;o.push(B(M,y,W-M*2,4,'b2'),T('a'+(i+1),['10.00','12.00','15.00','19.00'][i],M,y+10,W*.26,H*.13,58,{f:'head',b:1,c:'accent',va:'middle',lh:1.1}),T('b'+(i+1),'Nama kegiatan',M+W*.29,y+10,W-M*2-W*.29,H*.13,48,{va:'middle'}))}return o}],
 ['r1','Daftar','Peringkat',(W,H)=>[I('img1',M,M,W-M*2,H*.5,{r:36}),T('num','#1',M+32,M+H*.5-170,400,120,88,{f:'head',b:1,lh:1.1,va:'middle',box:'hug',bc:'accent',c:'onAccent',br:26}),Hd('Nama pilihan',M,H*.595,W-M*2,H*.11,76,{va:'middle'}),T('body','Alasan singkat kenapa masuk daftar.',M,H*.71,W-M*2,H*.155,46,{c:'soft'})]],
 // Angka tambahan
 ['r2','Angka','Nilai ulasan',(W,H)=>{const o=[Hd('Nilai akhir',M,H*.07,W-M*2,H*.12,80,{va:'middle'}),T('num','8,5',M,H*.19,W-M*2,H*.27,320,{f:'head',b:1,c:'accent',lh:1,ls:-2,va:'middle'})];for(let i=0;i<3;i++){const y=H*.49+i*H*.125;o.push(B(M,y,W-M*2,4,'b2'),T('a'+(i+1),['Cerita','Visual','Musik'][i],M,y+8,W*.4,H*.11,50,{b:1,va:'middle'}),T('b'+(i+1),['9','8','8,5'][i],M+W*.4,y+8,W-M*2-W*.4,H*.11,56,{f:'head',b:1,al:'right',va:'middle'}))}return o}],
 // Foto tambahan
 ['f10','Foto dan video','Tiga foto',(W,H)=>{const w=(W-M*2-20)/2;return[I('img1',M,M,W-M*2,H*.42,{r:28}),I('img2',M,M+H*.42+20,w,H*.25,{r:28}),I('img3',M+w+20,M+H*.42+20,w,H*.25,{r:28}),T('sub','Keterangan foto',M,H*.775,W-M*2,H*.09,44,{b:1,va:'middle'})]}],
 // Produk tambahan
 ['p2','Produk','Diskon',(W,H)=>[T('label','Promo',M,H*.09,W-M*2,80,40,{b:1,box:'hug',bc:'accent',c:'onAccent',br:60}),T('num','30%',M,H*.18,W-M*2,H*.32,420,{f:'head',b:1,c:'accent',lh:1,ls:-2,va:'middle'}),Hd('Untuk produk apa',M,H*.53,W-M*2,H*.15,88,{va:'middle'}),T('body','Syarat dan tanggal berlakunya.',M,H*.7,W-M*2,H*.15,46,{c:'soft'})]],
 ['p3','Produk','Testimoni',(W,H)=>[B(M,H*.1,W-M*2,H*.74,'card',{r:48}),T('num','“',M+60,H*.13,300,H*.16,280,{f:'head',b:1,c:'accent',lh:1}),T('body','Tulis ulasan asli dari pelanggan di sini.',M+64,H*.29,W-M*2-128,H*.35,58,{c:'onCard'}),I('img1',M+64,H*.685,120,120,{r:999}),T('sub','Nama pelanggan',M+214,H*.685,W-M*2-278,120,42,{b:1,c:'onCard',va:'middle'})]],
 // Acara
 ['i1','Acara','Info acara',(W,H)=>{const o=[Hd('Nama acara',M,H*.08,W-M*2,H*.24,120,{va:'middle'})];[['Tanggal','Hari, tanggal'],['Jam','Mulai sampai selesai'],['Tempat','Nama tempat, kota']].forEach(([a,b],i)=>{const y=H*.36+i*H*.165;o.push(B(M,y,W-M*2,4,'b2'),T('a'+(i+1),a,M,y+24,W-M*2,50,36,{c:'soft'}),T('b'+(i+1),b,M,y+72,W-M*2,H*.165-84,58,{b:1,va:'top',lh:1.15}))});return o}],
 ['i2','Acara','Pengisi acara',(W,H)=>{const o=[Hd('Pengisi acara',M,H*.05,W-M*2,H*.11,76,{va:'middle'})],w=(W-M*2-24)/2;for(let i=0;i<4;i++){const x=M+(i%2)*(w+24),y=H*.175+(i>1)*H*.35;o.push(I('img'+(i+1),x,y,w,H*.27,{r:28}),T('a'+(i+1),'Nama '+(i+1),x,y+H*.275,w,H*.055,42,{b:1,va:'middle'}))}return o}],
 ['i3','Acara','Tiket',(W,H)=>{const o=[Hd('Harga tiket',M,H*.07,W-M*2,H*.15,96,{va:'middle'})],h=H*.185;for(let i=0;i<3;i++){const y=H*.25+i*(h+20);o.push(B(M,y,W-M*2,h,i==1?'accent':'b1',{r:32}),T('a'+(i+1),['Presale','Reguler','VIP'][i],M+44,y,W*.36,h,52,{b:1,va:'middle',c:i==1?'onAccent':'onB1'}),T('b'+(i+1),['Rp50.000','Rp75.000','Rp150.000'][i],M+W*.4,y,W-M*2-W*.4-44,h,60,{f:'head',b:1,al:'right',va:'middle',c:i==1?'onAccent':'onB1'}))}return o}],
 ['z0','Penutup','Kosong',()=>[]]
].map(a=>({id:a[0],g:a[1],name:a[2],fn:a[3]}));
const layOf=id=>LAY.find(l=>l.id==id)||LAY[0];

// ---- Template satu carousel ----
const TPL=[
 {id:'tips',k:'Edukasi',name:'Tips dan edukasi',desc:'Poin bernomor, satu ide per slide',theme:'Terang',fonts:['Zen Kaku Gothic New','Zen Kaku Gothic New'],s:[
  ['c2',{label:'Tips',head:'Kebiasaan kecil biar kerja lebih ringan',sub:'Bisa dimulai besok pagi, tanpa alat apa pun.'}],
  ['t2',{num:'1',head:'Tulis tiga tugas saja',body:'Pilih tiga yang paling berdampak. Sisanya bonus, bukan utang.'}],
  ['t2',{num:'2',head:'Kerjakan yang berat dulu',body:'Tenaga paling penuh ada di awal hari. Jangan habiskan untuk balas chat.'}],
  ['d1',{head:'Sebelum rapat, cek ini',body:'- Tujuannya apa\n- Siapa yang **wajib** hadir\n- Keputusan yang dicari\n- Bisa lewat pesan saja?'}],
  ['t4',{head:'Selesai lebih baik daripada *sempurna.*'}],
  ['e1',{head:'Mana yang mau kamu coba?',body:'Simpan dulu, lalu kirim ke teman yang butuh.',label:'Ikuti untuk tips lain'}]]},
 {id:'cerita',k:'Personal',name:'Cerita foto',desc:'Foto besar, bersambung antar slide',theme:'Pasir',fonts:['Shippori Mincho','Zen Kaku Gothic New'],s:[
  ['c3',{head:'Tiga hari di kota yang belum pernah kutulis',sub:'Catatan perjalanan'}],
  ['f6',{head:'Pagi dimulai dari pasar'}],
  ['t1',{head:'',body:''}],
  ['f2',{head:'Warung di ujung gang',body:'Menunya cuma dua, dan dua-duanya habis sebelum jam sepuluh.'}],
  ['f7',{sub:'Sore terakhir'}],
  ['e2',{head:'Sampai ketemu lagi',body:'Cerita berikutnya minggu depan.',label:'Ikuti'}]]},
 {id:'produk',k:'Bisnis',name:'Katalog produk',desc:'Satu produk per slide, ada harga',theme:'Aprikot',fonts:['Archivo Black','Work Sans'],s:[
  ['c7',{head:'Koleksi baru sudah datang',sub:'Geser untuk lihat semuanya dan harganya.'}],
  ['p1',{head:'Produk satu',body:'Satu keunggulan utama.',num:'Rp99.000'}],
  ['p1',{head:'Produk dua',body:'Satu keunggulan utama.',num:'Rp149.000'}],
  ['d3',{head:'Kenapa pilih ini',a1:'Bahan',b1:'Tebal dan tidak panas.',a2:'Ukuran',b2:'S sampai XXL.',a3:'Kirim',b3:'Dikirim di hari yang sama.',a4:'Tukar',b4:'Bisa tukar ukuran.'}],
  ['e1',{head:'Mau yang mana?',body:'Tulis nama produknya di komentar.',label:'Cek link di bio'}]]},
 {id:'berita',k:'Media',name:'Berita singkat',desc:'Foto, fakta, lalu angka',theme:'Gelap',fonts:['Anton','Libre Franklin'],s:[
  ['c3',{head:'Judul berita utama ditulis di sini',sub:'Kota, tanggal'}],
  ['t1',{head:'Apa yang terjadi',body:'Tulis siapa, di mana, dan kapan dalam dua kalimat pertama.\n\nLalu tambah satu kalimat konteks.'}],
  ['a1',{label:'Angka kunci',num:'87%',head:'Jelaskan arti angkanya dan dari mana sumbernya'}],
  ['t3',{num:'“',head:'Kutipan narasumber ditulis persis seperti ucapannya.',sub:'Nama narasumber, jabatan'}],
  ['e1',{head:'Menurut kamu gimana?',body:'Tulis pendapatmu di komentar.',label:'Baca lengkapnya'}]]},
 {id:'event',k:'Acara',name:'Pengumuman acara',desc:'Tanggal, pengisi, cara daftar',theme:'Neon',fonts:['Dela Gothic One','Zen Kaku Gothic New'],s:[
  ['c1',{label:'Segera',head:'Nama acaramu di sini',sub:'Hari, tanggal, dan tempat'}],
  ['f5',{}],
  ['d2',{head:'Cara ikut',a1:'Pilih tiket',b1:'Cek kategori dan harganya.',a2:'Bayar',b2:'Simpan bukti pembayaran.',a3:'Datang',b3:'Tunjukkan tiket di pintu masuk.'}],
  ['d1',{head:'Yang perlu dibawa',body:'- Tiket di ponsel\n- Kartu identitas\n- Botol minum'}],
  ['e1',{head:'Sampai ketemu di sana',body:'Ajak temanmu sekalian.',label:'Link tiket di bio'}]]},
 {id:'update',k:'Bisnis',name:'Update dan rekap',desc:'Angka hasil dan perbandingan',theme:'Kobalt',fonts:['Chivo','Chivo'],s:[
  ['c2',{label:'Rekap',head:'Sebulan dalam angka',sub:'Apa yang naik, apa yang turun.'}],
  ['a2',{head:'Hasilnya',a1:'12rb',b1:'Pengunjung baru',a2:'4,8',b2:'Rata-rata ulasan',a3:'3x',b3:'Lebih banyak pesanan'}],
  ['t6',{head:'Sebelum dan sesudah',a1:'Sebelum',b1:'Semua dicatat manual, sering terlewat.',a2:'Sesudah',b2:'Masuk otomatis, tinggal dicek.'}],
  ['f8',{head:'Lihat cara kerjanya',body:'Masukkan video pendek di sini.'}],
  ['e1',{head:'Bulan depan apa lagi?',body:'Tulis permintaanmu di komentar.',label:'Ikuti kabarnya'}]]},
 {id:'kutipan',k:'Personal',name:'Kutipan',desc:'Satu kalimat per slide',theme:'Lilac',fonts:['Shippori Mincho','Zen Kaku Gothic New'],s:[
  ['c1',{label:'Kutipan',head:'Buat yang lagi capek',sub:'Kalimat pendek untuk disimpan'}],
  ['t4',{head:'Pelan juga termasuk *jalan.*'}],
  ['t4',{head:'Istirahat bukan hadiah. Istirahat itu *bagian dari kerja.*'}],
  ['t4',{head:'Tidak semua hal harus selesai *hari ini.*'}],
  ['e1',{head:'Kirim ke seseorang',body:'Mungkin dia butuh baca ini.',label:'Simpan'}]]},
 {id:'wawancara',k:'Media',name:'Wawancara',desc:'Tanya jawab dengan narasumber',theme:'Pasir',fonts:['Schibsted Grotesk','Schibsted Grotesk'],s:[
  ['c10',{head:'Ngobrol dengan narasumber',sub:'Satu kalimat tentang siapa dia'}],['q1',{head:'Bagaimana awal mulanya?',body:'Tulis jawabannya persis seperti yang diucapkan.',sub:'Nama narasumber'}],['q1',{head:'Apa bagian yang paling sulit?',body:'Tulis jawabannya di sini. Dua sampai empat kalimat paling enak dibaca.',sub:'Nama narasumber'}],['t3',{num:'“',head:'Pilih satu kutipan yang paling kuat.',sub:'Nama narasumber'}],['q1',{head:'Pesan untuk yang baru mulai?',body:'Tulis jawaban penutupnya di sini.',sub:'Nama narasumber'}],['e1',{head:'Mau tanya apa lagi?',body:'Tulis pertanyaanmu di komentar.',label:'Baca versi lengkap'}]]},
 {id:'top',k:'Media',name:'Rekomendasi Top 5',desc:'Peringkat dengan foto',theme:'Neon',fonts:['Anton','Libre Franklin'],s:[
  ['c8',{head:'5 anime yang wajib masuk daftar tontonanmu'}],...[5,4,3,2,1].map(n=>['r1',{num:'#'+n,head:'Judul pilihan',body:'Alasan singkat kenapa masuk daftar, tanpa spoiler.'}]),['e3',{head:'Setuju sama urutannya?',body:'Tulis versi kamu di komentar.',label:'Simpan daftarnya'}]]},
 {id:'fakta',k:'Media',name:'Fakta unik',desc:'Satu fakta per slide',theme:'Mentega',fonts:['Archivo Black','Work Sans'],s:[
  ['c2',{label:'Fakta unik',head:'Hal yang jarang orang tahu',sub:'Yang terakhir paling bikin kaget.'}],['t2',{num:'1',head:'Tulis fakta pertama',body:'Tambahkan satu kalimat konteks dan sumbernya.'}],['f2',{head:'Tulis fakta kedua',body:'Pakai foto kalau faktanya lebih jelas dilihat.'}],['a1',{label:'Fakta ketiga',num:'100',head:'Pakai slide ini kalau faktanya berupa angka'}],['e1',{head:'Mana yang baru kamu tahu?',body:'Kirim ke temanmu yang suka hal begini.',label:'Ikuti'}]]},
 {id:'ulasan',k:'Media',name:'Ulasan',desc:'Anime, film, atau game dengan nilai',theme:'Anggur',fonts:['Syne','Manrope'],s:[
  ['c3',{head:'Ulasan: judul karyanya',sub:'Tanpa spoiler'}],['t1',{head:'Tentang apa?',body:'Ringkas premisnya dalam dua atau tiga kalimat.'}],['t6',{head:'Kesan',a1:'Yang bagus',b1:'Tulis dua hal yang paling menonjol.',a2:'Yang kurang',b2:'Tulis satu atau dua hal yang mengganggu.'}],['r2',{head:'Nilai akhir',num:'8,5',a1:'Cerita',b1:'9',a2:'Visual',b2:'8',a3:'Musik',b3:'8,5'}],['e3',{head:'Berapa nilai darimu?',body:'Tulis di komentar.',label:'Ikuti'}]]},
 {id:'profil',k:'Media',name:'Profil idol atau tokoh',desc:'Biodata, foto, dan fakta',theme:'Permen',fonts:['Lilita One','Nunito'],s:[
  ['c10',{head:'Nama panggung',sub:'Nama grup atau peran'}],['i1',{head:'Biodata',a1:'Nama lengkap',b1:'Tulis di sini',a2:'Warna atau posisi',b2:'Tulis di sini',a3:'Hobi',b3:'Tulis di sini'}],['f10',{sub:'Momen favorit dari panggung'}],['d1',{head:'Fakta tentang dia',body:'- Fakta pertama\n- Fakta kedua\n- Fakta ketiga'}],['t3',{num:'“',head:'Pesan untuk penggemar ditulis di sini.',sub:'Nama panggung'}],['e2',{head:'Dukung dia di sini',body:'Tulis nama akun resminya.',label:'Ikuti'}]]},
 {id:'rilis',k:'Media',name:'Jadwal rilis',desc:'Daftar tanggal dalam satu bulan',theme:'Langit',fonts:['Bebas Neue','Montserrat'],s:[
  ['c9',{label:'Jadwal',head:'Rilis bulan ini'}],['d4',{head:'Minggu 1 dan 2',a1:'Tgl 2',b1:'Judul rilis',a2:'Tgl 5',b2:'Judul rilis',a3:'Tgl 9',b3:'Judul rilis',a4:'Tgl 13',b4:'Judul rilis'}],['d4',{head:'Minggu 3 dan 4',a1:'Tgl 16',b1:'Judul rilis',a2:'Tgl 20',b2:'Judul rilis',a3:'Tgl 24',b3:'Judul rilis',a4:'Tgl 28',b4:'Judul rilis'}],['f2',{head:'Paling ditunggu',body:'Tulis kenapa rilis ini layak ditunggu.'}],['e1',{head:'Kamu tunggu yang mana?',body:'Simpan supaya tidak kelewat.',label:'Simpan jadwalnya'}]]},
 {id:'cosplay',k:'Media',name:'Sorotan cosplay',desc:'Karakter, detail, dan proses',theme:'Hutan',fonts:['Dela Gothic One','Zen Kaku Gothic New'],s:[
  ['c3',{head:'Nama cosplayer',sub:'Karakter dan serinya'}],['f6',{head:'Kostumnya dari dekat'}],['f9',{head:'Dikerjakan berapa lama'}],['f8',{head:'Di balik layar',body:'Masukkan video proses atau pose.'}],['f5',{}],['e2',{head:'Nama cosplayer',body:'Tulis nama akunnya dan kredit fotografer.',label:'Ikuti'}]]},
 {id:'lineup',k:'Acara',name:'Pengisi acara',desc:'Foto dan nama penampil',theme:'Anggur',fonts:['Unbounded','Libre Franklin'],s:[
  ['c9',{label:'Lineup',head:'Siapa saja yang tampil'}],['i2',{head:'Hari pertama',a1:'Nama 1',a2:'Nama 2',a3:'Nama 3',a4:'Nama 4'}],['i2',{head:'Hari kedua',a1:'Nama 1',a2:'Nama 2',a3:'Nama 3',a4:'Nama 4'}],['i1',{head:'Catat tanggalnya',a1:'Tanggal',b1:'Hari, tanggal',a2:'Jam',b2:'Mulai sampai selesai',a3:'Tempat',b3:'Nama tempat, kota'}],['e1',{head:'Mau nonton siapa?',body:'Tandai temanmu di komentar.',label:'Link tiket di bio'}]]},
 {id:'rundown',k:'Acara',name:'Rundown dan peraturan',desc:'Jadwal lengkap hari H',theme:'Tosca',fonts:['League Spartan','Work Sans'],s:[
  ['c2',{label:'Hari H',head:'Rundown acara',sub:'Hari, tanggal, dan tempat'}],['d4',{head:'Siang',a1:'10.00',b1:'Pintu dibuka',a2:'11.00',b2:'Pembukaan',a3:'12.30',b3:'Penampil pertama',a4:'14.00',b4:'Istirahat'}],['d4',{head:'Sore',a1:'15.00',b1:'Penampil kedua',a2:'17.00',b2:'Sesi foto',a3:'19.00',b3:'Penampil utama',a4:'20.30',b4:'Selesai'}],['t6',{head:'Peraturan',a1:'Boleh',b1:'Tulis yang diperbolehkan.',a2:'Dilarang',b2:'Tulis yang tidak diperbolehkan.'}],['e1',{head:'Sampai ketemu!',body:'Simpan supaya gampang dicari saat hari H.',label:'Simpan rundown'}]]},
 {id:'tiket',k:'Acara',name:'Info tiket',desc:'Harga, cara beli, dan batas waktu',theme:'Tomat',fonts:['Archivo Black','Work Sans'],s:[
  ['c1',{label:'Tiket dibuka',head:'Nama acaramu di sini',sub:'Hari, tanggal, dan tempat'}],['i3',{head:'Harga tiket',a1:'Presale',b1:'Rp50.000',a2:'Reguler',b2:'Rp75.000',a3:'VIP',b3:'Rp150.000'}],['d3',{head:'Yang kamu dapat',a1:'Presale',b1:'Tulis isinya.',a2:'Reguler',b2:'Tulis isinya.',a3:'VIP',b3:'Tulis isinya.',a4:'Bonus',b4:'Tulis isinya.'}],['d2',{head:'Cara beli',a1:'Buka link di bio',b1:'Pilih tanggal dan kategori.',a2:'Bayar',b2:'Tulis metode yang tersedia.',a3:'Simpan e-tiket',b3:'Tunjukkan di pintu masuk.'}],['e1',{head:'Jangan sampai kehabisan',body:'Tulis batas waktu pembelian.',label:'Link tiket di bio'}]]},
 {id:'dokumentasi',k:'Acara',name:'Dokumentasi acara',desc:'Rekap foto dan angka',theme:'Terang',fonts:['Young Serif','Libre Franklin'],s:[
  ['c3',{head:'Terima kasih sudah datang',sub:'Nama acara, tanggal'}],['f5',{}],['f10',{sub:'Suasana di depan panggung'}],['f1',{sub:'Satu momen yang paling diingat'}],['a2',{head:'Hari itu',a1:'0',b1:'Pengunjung',a2:'0',b2:'Penampil',a3:'0',b3:'Jam acara'}],['e2',{head:'Sampai tahun depan',body:'Kredit foto: tulis nama fotografer.',label:'Ikuti'}]]},
 {id:'promo',k:'Bisnis',name:'Promo dan diskon',desc:'Angka besar, syarat jelas',theme:'Tomat',fonts:['Anton','Libre Franklin'],s:[
  ['p2',{label:'Promo',num:'30%',head:'Untuk produk pilihan',body:'Tulis tanggal berlakunya.'}],['p1',{head:'Produk satu',body:'Harga setelah diskon.',num:'Rp69.000'}],['p1',{head:'Produk dua',body:'Harga setelah diskon.',num:'Rp99.000'}],['d1',{head:'Syaratnya',body:'- Minimal pembelian\n- Berlaku sampai tanggal\n- Tidak digabung promo lain'}],['e1',{head:'Buruan sebelum habis',body:'Pesan lewat chat atau marketplace.',label:'Cek link di bio'}]]},
 {id:'testimoni',k:'Bisnis',name:'Testimoni',desc:'Ulasan asli dari pelanggan',theme:'Lilac',fonts:['Young Serif','Zen Kaku Gothic New'],s:[
  ['c1',{label:'Kata mereka',head:'Yang sudah coba bilang begini',sub:'Ulasan dari pelanggan kami'}],...[1,2,3].map(()=>['p3',{num:'“',body:'Tempel ulasan asli dari pelanggan di sini.',sub:'Nama pelanggan'}]),['e1',{head:'Giliran kamu',body:'Sudah pernah coba? Tulis pengalamanmu.',label:'Pesan sekarang'}]]},
 {id:'sebelum',k:'Bisnis',name:'Sebelum dan sesudah',desc:'Tunjukkan hasil kerja',theme:'Kobalt',fonts:['Epilogue','Epilogue'],s:[
  ['c4',{head:'Dari begini jadi begitu',sub:'Geser untuk lihat hasilnya'}],['f4',{head:'Sebelum dan sesudah'}],['t1',{head:'Masalah awalnya',body:'Tulis kondisi sebelum dikerjakan.'}],['d2',{head:'Yang dikerjakan',a1:'Tahap pertama',b1:'Penjelasan singkat.',a2:'Tahap kedua',b2:'Penjelasan singkat.',a3:'Tahap ketiga',b3:'Penjelasan singkat.'}],['e1',{head:'Mau hasil serupa?',body:'Ceritakan kebutuhanmu lewat DM.',label:'Kirim pesan'}]]},
 {id:'loker',k:'Bisnis',name:'Lowongan dan rekrutmen',desc:'Posisi, syarat, cara daftar',theme:'Langit',fonts:['Libre Franklin','Libre Franklin'],s:[
  ['c2',{label:'Kami mencari',head:'Nama posisi',sub:'Lokasi dan jenis kerja'}],['d1',{head:'Yang dikerjakan',body:'- Tugas pertama\n- Tugas kedua\n- Tugas ketiga'}],['d1',{head:'Yang dibutuhkan',body:'- Syarat pertama\n- Syarat kedua\n- Syarat ketiga'}],['d2',{head:'Cara daftar',a1:'Siapkan berkas',b1:'Tulis berkas yang diminta.',a2:'Kirim',b2:'Tulis alamat atau link formulir.',a3:'Tunggu kabar',b3:'Tulis perkiraan waktunya.'}],['e1',{head:'Kenal orang yang cocok?',body:'Kirim carousel ini ke dia.',label:'Daftar sekarang'}]]},
 {id:'tutorial',k:'Edukasi',name:'Tutorial langkah demi langkah',desc:'Foto dan penjelasan tiap langkah',theme:'Pistachio',fonts:['Rubik','Rubik'],s:[
  ['c5',{head:'Cara membuat sesuatu dari nol'}],['d1',{head:'Siapkan dulu',body:'- Alat atau bahan pertama\n- Alat atau bahan kedua\n- Alat atau bahan ketiga'}],...[1,2,3].map(n=>['r1',{num:''+n,head:'Langkah '+n,body:'Jelaskan apa yang dilakukan di langkah ini.'}]),['f1',{sub:'Hasil akhirnya'}],['e1',{head:'Sudah coba?',body:'Kirim hasilmu lewat DM.',label:'Simpan tutorialnya'}]]},
 {id:'mitos',k:'Edukasi',name:'Mitos dan fakta',desc:'Luruskan anggapan yang keliru',theme:'Hutan',fonts:['League Spartan','Libre Franklin'],s:[
  ['c2',{label:'Cek dulu',head:'Mitos yang masih sering dipercaya',sub:'Berapa yang pernah kamu dengar?'}],...[1,2,3].map(()=>['q2',{a1:'Mitos',b1:'Tulis anggapan yang sering didengar.',a2:'Fakta',b2:'Tulis yang sebenarnya beserta sumbernya.'}]),['e1',{head:'Mitos apa lagi?',body:'Tulis di komentar, nanti dibahas.',label:'Ikuti'}]]},
 {id:'kosakata',k:'Edukasi',name:'Kosakata Jepang',desc:'Satu kata per slide',theme:'Permen',fonts:['Zen Maru Gothic','Zen Maru Gothic'],s:[
  ['c1',{label:'Bahasa Jepang',head:'Kata yang sering dipakai wota',sub:'Tiga kata untuk hari ini'}],['q3',{head:'推し',sub:'oshi',body:'Idola atau karakter yang paling kamu dukung.'}],['q3',{head:'尊い',sub:'toutoi',body:'Arti harfiahnya “berharga”. Dipakai saat sesuatu terasa terlalu indah.'}],['q3',{head:'現場',sub:'genba',body:'Arti harfiahnya “lokasi”. Di dunia idol, maksudnya acara langsung.'}],['e3',{head:'Siapa oshi kamu?',body:'Jawab di komentar.',label:'Simpan'}]]},
 {id:'banding',k:'Edukasi',name:'Perbandingan',desc:'A atau B, pilih yang mana',theme:'Gelap',fonts:['Gabarito','Gabarito'],s:[
  ['c1',{label:'A atau B',head:'Pilih yang mana?',sub:'Dibandingkan dari dua sisi'}],['t6',{head:'Harga',a1:'Pilihan A',b1:'Tulis harganya.',a2:'Pilihan B',b2:'Tulis harganya.'}],['t6',{head:'Kelebihan',a1:'Pilihan A',b1:'Tulis kelebihannya.',a2:'Pilihan B',b2:'Tulis kelebihannya.'}],['t4',{head:'Pilih A kalau butuh murah. Pilih B kalau butuh *awet.*'}],['e3',{head:'Kamu tim mana?',body:'Tulis A atau B di komentar.',label:'Ikuti'}]]},
 {id:'kenalan',k:'Personal',name:'Kenalan',desc:'Perkenalan akun atau diri',theme:'Aprikot',fonts:['Fredoka','Nunito'],s:[
  ['c10',{head:'Halo, aku siapa',sub:'Satu kalimat tentang kamu'}],['t1',{head:'Yang aku kerjakan',body:'Ceritakan dalam dua atau tiga kalimat.'}],['d3',{head:'Empat hal tentangku',a1:'Suka',b1:'Tulis di sini.',a2:'Tidak suka',b2:'Tulis di sini.',a3:'Lagi belajar',b3:'Tulis di sini.',a4:'Cita-cita',b4:'Tulis di sini.'}],['e2',{head:'Salam kenal!',body:'Di akun ini aku bahas apa saja.',label:'Ikuti'}]]},
 {id:'dump',k:'Personal',name:'Kumpulan foto',desc:'Banyak foto, sedikit teks',theme:'Terang',fonts:['Caveat','Zen Kaku Gothic New'],s:[
  ['f1',{sub:'Bulan ini'}],['f5',{}],['f7',{sub:'Yang ini favoritku'}],['f10',{sub:'Tiga foto lagi'}],['f4',{head:'Pagi dan malam'}]]},
 {id:'kosong',k:'',name:'Mulai kosong',desc:'Satu slide polos',theme:'Terang',fonts:['Zen Kaku Gothic New','Zen Kaku Gothic New'],s:[['z0',{}]]}
];
TPL.find(t=>t.id=='cerita').s.splice(2,1,['f9',{head:'Jam enam, jalanan masih basah'}]);
const TCAT=['Semua','Media','Acara','Bisnis','Edukasi','Personal'];
