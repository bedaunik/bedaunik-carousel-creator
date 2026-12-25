# Memotret gambar untuk docs/STUDI-KASUS-MEDIA.md: menjalankan kasusnya lewat tombol di www/index.html (butuh Playwright, Chrome, Pillow)
import io,base64,pathlib
from PIL import Image
from playwright.sync_api import sync_playwright
JUDUL='Perpustakaan Kota Selasar kini buka sampai pukul 22.00'
ISI='''Perpustakaan Kota Selasar memperpanjang jam buka hingga pukul 22.00 mulai Senin, 11 Januari. Sebelumnya, layanan berakhir pukul 17.00.

Perubahan ini berlaku setiap Senin sampai Jumat. Pada akhir pekan, perpustakaan tetap buka pukul 09.00 sampai 17.00.

Kepala perpustakaan, Rini Astuti, mengatakan jam malam dibuka setelah banyak pengunjung meminta waktu tambahan. Mereka umumnya pekerja dan mahasiswa yang baru sempat datang setelah pukul 17.00.

"Banyak yang datang saat kami sudah mau tutup," kata Rini.

Ruang baca lantai satu dan dua dapat dipakai sampai malam. Peminjaman buku dilayani hingga pukul 21.30. Ruang anak tetap tutup pukul 17.00.

Pengunjung cukup membawa kartu anggota. Pendaftaran anggota baru gratis dan bisa dilakukan di meja depan dengan menunjukkan kartu identitas.'''

RAPI='''Perpustakaan Kota Selasar buka sampai pukul 22.00
Mulai Senin, 11 Januari

Jam buka yang baru
- Senin sampai Jumat: Tutup pukul 22.00
- Sabtu dan Minggu: Pukul 09.00 sampai 17.00
- Ruang anak: Tetap tutup pukul 17.00

Kenapa jamnya ditambah?
Banyak pekerja dan mahasiswa baru sempat datang setelah pukul 17.00.

"Banyak yang datang saat kami sudah mau tutup."
Rini Astuti, kepala perpustakaan

Yang bisa dipakai sampai malam
- Ruang baca lantai satu dan dua
- Peminjaman buku, sampai pukul 21.30

Belum jadi anggota?
Daftar gratis di meja depan. Bawa kartu identitas.

Simpan info jam bukanya
Kirim ke teman yang suka membaca malam
Bagikan'''
JUDUL2='Sampah plastik Pasar Selasar turun 40 persen dalam enam bulan'
ISI2='''Sampah plastik di Pasar Selasar turun 40 persen dalam enam bulan terakhir, dari 500 kilogram menjadi 300 kilogram per hari. Pengelola pasar mengumumkan angka itu pada Jumat, 15 Januari.

Penurunan terjadi setelah pasar menjalankan program pinjam tas sejak Juli. Pembeli bisa meminjam tas kain di pintu masuk dan mengembalikannya saat pulang atau pada kunjungan berikutnya.

Pengelola menyediakan 800 tas di tiga titik. Peminjaman tidak dipungut biaya, tetapi pembeli meninggalkan nomor telepon.

"Pembeli sebenarnya mau, asal tasnya ada di depan mata," ujar Dimas Prakoso, pengelola pasar.

Tidak semua pedagang langsung bisa ikut. Penjual ikan dan daging masih memakai plastik karena alasan kebersihan. Pengelola akan menguji wadah pinjaman untuk kedua kelompok itu mulai Februari.'''
RAPI2='''Sampah plastik Pasar Selasar turun 40 persen
Dalam enam bulan, sejak ada tas pinjaman

40%
Dari 500 kilogram jadi 300 kilogram per hari

Cara pinjam tasnya
- Ambil: Pilih tas kain di pintu masuk
- Catat: Tinggalkan nomor telepon
- Kembalikan: Saat pulang atau datang lagi

"Pembeli sebenarnya mau, asal tasnya ada di depan mata."
Dimas Prakoso, pengelola pasar

Yang belum beres
Penjual ikan dan daging masih memakai plastik karena alasan kebersihan. Wadah pinjaman untuk mereka diuji mulai Februari.

Pasar dekat rumahmu sudah punya?
Ceritakan di komentar'''

# foto contoh: rak dan meja baca perpustakaan malam hari
FOTO='''(()=>{const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d'),R=(s=>()=>(s=s*16807%2147483647)/2147483647)(77);
let g=x.createLinearGradient(0,0,0,1350);g.addColorStop(0,'#3a2a20');g.addColorStop(1,'#1f1712');x.fillStyle=g;x.fillRect(0,0,1080,1350);
x.fillStyle='#13233f';x.fillRect(390,90,300,520);g=x.createRadialGradient(600,190,5,600,190,46);x.fillStyle='#f4ecd2';x.beginPath();x.arc(600,190,34,0,7);x.fill();for(let i=0;i<26;i++){x.fillStyle='rgba(255,255,255,.75)';x.fillRect(400+R()*280,100+R()*480,3,3)}
x.fillStyle='#5a3d29';x.fillRect(532,90,16,520);x.fillRect(390,330,300,16);x.lineWidth=18;x.strokeStyle='#5a3d29';x.strokeRect(390,90,300,520);
const W=['#9c3b34','#c98f3d','#3f6d66','#e4d3ae','#506a91','#7a4a63','#8b9a5b'];
for(const X of[30,750]){x.fillStyle='#6d4a31';x.fillRect(X-18,60,336,830);for(let r=0;r<5;r++){const Y=80+r*160;x.fillStyle='#2b1d14';x.fillRect(X,Y,300,142);let p=X+6;while(p<X+282){const w=16+R()*20,h=84+R()*46;x.fillStyle=W[R()*7|0];x.fillRect(p,Y+142-h,Math.min(w,X+294-p),h);x.fillStyle='rgba(255,255,255,.25)';x.fillRect(p+3,Y+142-h+14,Math.min(w,X+294-p)-6,5);p+=w+2}}}
x.fillStyle='#8a5a37';x.fillRect(0,960,1080,54);x.fillStyle='#6b432a';x.fillRect(0,1014,1080,336);
g=x.createRadialGradient(540,760,20,540,840,430);g.addColorStop(0,'rgba(255,214,130,.75)');g.addColorStop(1,'rgba(255,214,130,0)');x.fillStyle=g;x.fillRect(60,480,960,560);
x.strokeStyle='#d9b26a';x.lineWidth=12;x.beginPath();x.moveTo(540,960);x.lineTo(540,740);x.stroke();x.fillStyle='#1f6a57';x.beginPath();x.moveTo(440,745);x.quadraticCurveTo(540,630,640,745);x.fill();x.fillStyle='#d9b26a';x.fillRect(480,944,120,18);
x.fillStyle='#f3ead6';x.beginPath();x.moveTo(690,962);x.quadraticCurveTo(760,905,830,948);x.quadraticCurveTo(900,905,970,962);x.fill();x.strokeStyle='#c7b999';x.lineWidth=4;x.beginPath();x.moveTo(830,948);x.lineTo(830,962);x.stroke();
['#506a91','#c98f3d','#9c3b34'].forEach((k,i)=>{x.fillStyle=k;x.fillRect(120+i*10,926-i*32,230-i*22,32)});return c})()'''
R=pathlib.Path(__file__).resolve().parent.parent;G=R/'docs/gambar'
NMR='''window.CAP=(e,n,ax,ay)=>{const r=e.getBoundingClientRect(),b=document.createElement('b');b.className='nmr';b.textContent=n;b.style.cssText=`position:fixed;z-index:99;left:${r.left+r.width*ax-15}px;top:${r.top+r.height*ay-15}px;width:30px;height:30px;border-radius:50%;background:#e74c3c;color:#fff;font:700 16px/30px "Zen Kaku Gothic New",sans-serif;text-align:center;box-shadow:0 0 0 3px #fff`;(document.querySelector('dialog[open]')||document.body).append(b)};
window.SEC=t=>[...document.querySelectorAll('#pbody section')].find(s=>s.textContent.trim().startsWith(t));window.LEPAS=()=>document.querySelectorAll('.nmr').forEach(b=>b.remove())'''
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');g=b.new_context(viewport={'width':1360,'height':820},device_scale_factor=2,accept_downloads=True).new_page();g.on('pageerror',lambda e:print('ERR',str(e)[:200]));g.goto((R/'www/index.html').as_uri());g.wait_for_timeout(2500);ev=g.evaluate;ev(NMR)
    def jeda(t=700):g.wait_for_timeout(t);ev("$('#toast').classList.remove('on')");g.wait_for_timeout(300)
    def foto(q=None):
        im=Image.open(io.BytesIO((g.locator(q) if q else g).screenshot())).convert('RGB');return im
    def simpan(im,n,w=1360):
        if im.width>w:im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
        im.save(G/(n+'.jpg'),quality=86);print(n,im.size)
    def jajar(a,gap=28,bg='#0e0e10',tegak=False):
        W=max(i.width for i in a) if tegak else sum(i.width for i in a)+gap*(len(a)-1);H=sum(i.height for i in a)+gap*(len(a)-1) if tegak else max(i.height for i in a);o=Image.new('RGB',(W+gap*2,H+gap*2),bg);x=y=gap
        for i in a:
            o.paste(i,(x,y))
            if tegak:y+=i.height+gap
            else:x+=i.width+gap
        return o
    def slide(lebar=540):
        a=[]
        for i in range(ev("P.slides.length")):
            u=ev("async i=>{await fontsReady();const b=await still(i,'png'),r=new FileReader();return new Promise(k=>{r.onload=()=>k(r.result);r.readAsDataURL(b.blob||b)})}",i);m=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB');a.append(m.resize((lebar,round(m.height*lebar/m.width)),Image.LANCZOS))
        return a
    # 1. brand lewat layar mulai
    g.fill('#mu-h','@wartaselasar');g.fill('#mu-l','Warta Selasar');jeda();a=foto('#dlg');g.click('[data-act=mu-2]');jeda(1600);c=foto('#dlg');g.click('[data-act=mu-3]');jeda();simpan(jajar([a,c]),'k-brand');g.click('.dh [data-act=close]')
    g.click('[data-tab=atur]');ev("SEC('Identitas').querySelectorAll('input[type=checkbox]')[1].closest('label').click()");jeda(300);g.click('[data-act=kit]');jeda();print('brand',ev("[KITS.length,KITS[0].name,KITS[0].brand.num,KITS[0].theme.accent,KITS[0].fonts.join()]"))
    # 2. tulisan
    g.click('[data-act=tulis]');jeda(500)
    if not g.locator('#at').count():g.click('[data-act=a-new]')
    g.fill('#at',JUDUL);g.fill('#apr','Berita');g.fill('#abd',ISI);g.click('[data-ast=Draft]');jeda(1300)
    ev("$('#abd').scrollTop=0");ev("CAP($('#apr'),1,1,0);CAP($('#abd'),2,.97,.06);CAP(document.querySelector('[data-act=a-car]'),3,1,0)");simpan(foto(),'k-tulisan');ev("LEPAS()")
    # 3. naskah sebelum dan sesudah
    g.click('[data-act=a-car]');jeda();ev("$('#nk').style.height='590px';$('#nkg').style.display='none'");n0=foto('#dlg');g.fill('#nk',RAPI);ev("$('#nk').scrollTop=0");jeda();n1=foto('#dlg');ev("$('#nkg').style.display=''");simpan(jajar([n0,n1]),'k-naskah');print(g.inner_text('#nkc'))
    # 4. brand dan template di jendela naskah
    g.click('[data-act=nk-all]');jeda(1200);g.click('[data-gcat=Media]');jeda(1500)
    for i in('berita','budaya'):g.hover(f'#gg [data-nkpick={i}]');g.click(f'[data-fav={i}]')
    g.click('[data-gcat=Media]');g.hover('#gq');jeda(2500);simpan(foto(),'k-favorit');g.click('.dh [data-act=close]');jeda(900);g.click('[data-nktp=berita]');jeda(1200)
    ev("$('#nkg').scrollIntoView({block:'end'});$('#db').scrollTop=9999");jeda(300);ev("CAP(document.querySelector('[data-nkst].on'),1,1,0);CAP(document.querySelector('[data-nktp=berita]'),2,1,0);CAP(document.querySelector('[data-act=nk-new]'),3,1,0)");simpan(foto(),'k-gaya');ev("LEPAS()")
    g.click('[data-act=nk-new]');jeda(1200);print(ev("P.slides.map(s=>s.lay)"),ev("P.art!=null"))
    # 6. foto sampul
    ev("goSlide(0)");jeda();r=ev("(()=>{const e=S().els.find(e=>e.t=='img'),q=$('#page').getBoundingClientRect();return[q.left+(e.x+e.w/2)*k,q.top+(e.y+e.h/4)*k]})()")
    f=base64.b64decode(ev("()=>"+FOTO+".toDataURL('image/jpeg',.92)").split(',')[1])
    with g.expect_file_chooser() as fc:g.mouse.click(*r,delay=40);g.wait_for_timeout(110);g.mouse.click(*r,delay=40)
    fc.value.set_files({'name':'perpustakaan.jpg','mimeType':'image/jpeg','buffer':f});jeda(1500);simpan(foto(),'k-foto')
    # 7. hasil
    s=slide(540);simpan(jajar([jajar(s[:4],20,'#ffffff'),jajar(s[4:],20,'#ffffff')],0,'#ffffff',True),'k-hasil')
    # 8. ekspor dan status
    g.click('[data-act=export]');jeda(900);e=foto('#dlg')
    with g.expect_download(timeout=60000) as dl:g.click('[data-act=xzip]')
    import zipfile;z=zipfile.ZipFile(dl.value.path());print(dl.value.suggested_filename,[(n.filename,n.file_size) for n in z.infolist()],Image.open(io.BytesIO(z.read(z.namelist()[0]))).size)
    ev("$('#dlg').close()");g.click('[data-act=tulis]');jeda();g.click('[data-ast=Terbit]');jeda(1200);t=foto('#dlg');h=e.height;simpan(jajar([e,t.resize((round(t.width*h/t.height),h),Image.LANCZOS)]),'k-ekspor')
    # berita kedua: brand yang sama, tanpa foto
    g.click('[data-act=a-new]');jeda(400);g.fill('#at',JUDUL2);g.fill('#apr','Berita');g.fill('#abd',ISI2);jeda(1300)
    g.click('[data-act=a-car]');jeda();ev("$('#nk').style.height='590px';$('#nkg').style.display='none'");n0=foto('#dlg');g.fill('#nk',RAPI2);jeda();simpan(jajar([n0,foto('#dlg')]),'k2-naskah');ev("$('#nkg').style.display=''")
    g.click('[data-nktp=budaya]');g.click('[data-act=nk-new]');jeda(1200);print(ev("P.slides.map(s=>s.lay)"),'foto kosong',ev("P.slides.flatMap(s=>s.els).filter(e=>e.t=='img'&&!e.m).length"),'teks contoh',ev("P.slides.flatMap(s=>s.els).filter(e=>e.ph).length"))
    s=slide(540);simpan(jajar([jajar(s[:3],20,'#ffffff'),jajar(s[3:],20,'#ffffff')],0,'#ffffff',True),'k2-hasil')
    g.click('[data-act=tulis]');jeda();g.click('[data-ast=Siap]');jeda(1300);ev("$('#abd').scrollTop=0");simpan(foto('#dlg'),'k2-tulisan')
    b.close()
