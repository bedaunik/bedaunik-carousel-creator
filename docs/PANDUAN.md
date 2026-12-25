# Panduan pemakaian

Dari memasang aplikasi, membuat carousel pertama, menyimpan brand, sampai mengekspor. Panduan ini mengikuti versi 1.4.0.

1. [Memasang](#1-memasang)
2. [Kenalan dengan layarnya](#2-kenalan-dengan-layarnya)
3. [Membuat carousel pertama](#3-membuat-carousel-pertama)
4. [Membuat brand](#4-membuat-brand)
5. [Mengatur slide](#5-mengatur-slide)
6. [Teks, font, dan warna](#6-teks-font-dan-warna)
7. [Foto, video, dan YouTube](#7-foto-video-dan-youtube)
8. [Draft tulisan](#8-draft-tulisan)
9. [Membuka dan merapikan proyek](#9-membuka-dan-merapikan-proyek)
10. [Template buatan sendiri](#10-template-buatan-sendiri)
11. [Ekspor](#11-ekspor)
12. [Memakai di HP](#12-memakai-di-hp)
13. [Cadangan dan pindah perangkat](#13-cadangan-dan-pindah-perangkat)
14. [Memperbarui aplikasi](#14-memperbarui-aplikasi)
15. [Tombol cepat](#15-tombol-cepat)
16. [Kalau ada masalah](#16-kalau-ada-masalah)

## 1. Memasang

Mau coba dulu? Buka [creator.bedaunik.com/demo](https://creator.bedaunik.com/demo/) di browser, tanpa memasang apa pun. Untuk pemakaian rutin, unduh aplikasinya dari [halaman unduh](https://creator.bedaunik.com/#unduh).

**Windows.** Buka file `.exe`. Kalau muncul "Windows protected your PC", klik **More info**, lalu **Run anyway**.

**Mac.** Buka file `.dmg` dan seret aplikasinya ke **Applications**. Saat pertama dibuka, Mac akan menolak karena pembuatnya tidak dikenal. Buka **System Settings**, **Privacy & Security**, gulir ke bawah, lalu klik **Open Anyway**. Kalau tertulis aplikasinya rusak, jalankan ini di Terminal, lalu buka lagi:

```bash
xattr -cr "/Applications/Bedaunik Carousel Creator.app"
```

**Ubuntu, Debian, Mint.** Buka file `.deb` dengan pemasang aplikasi, atau jalankan `sudo apt install ./Bedaunik-Carousel-Creator-Linux.deb`.

**Linux lainnya.** Jalankan `chmod +x Bedaunik-Carousel-Creator-Linux.AppImage`, lalu klik dua kali. Beberapa distro perlu paket `libfuse2`.

**Android.** Buka file `.apk` dan izinkan pemasangan dari browser atau pengelola filemu. Kalau Play Protect bertanya, pilih tetap pasang. Butuh Android 10 ke atas.

**Tanpa pasang.** Simpan `Bedaunik-Carousel-Creator-Offline.html`, lalu buka dengan Chrome atau Edge di laptop.

## 2. Kenalan dengan layarnya

![Layar utama dengan nomor penunjuk](gambar/p-layar.jpg)

1. **Baris kiri** untuk memulai dan menambah: Naskah, Draft, Template, Teks, Media, YouTube. Di bawahnya ada label, blok, lingkaran, garis, hiasan, panah, dan pilih banyak.
2. **Ikon folder** membuka semua carousel yang pernah kamu buat. Di sebelahnya ada nama proyek yang sedang dibuka.
3. **Slide** yang sedang dikerjakan. Klik elemennya untuk memilih.
4. **Baris alat** muncul saat ada elemen yang dipilih.
5. **Daftar slide.** Tombol **+** menambah slide.
6. **Panel kanan:** Susunan untuk tata letak slide, Edit untuk elemen yang dipilih, Warna & font, lalu Brand & ukuran yang juga berisi cadangan.
7. **Ekspor** menyimpan hasilnya jadi gambar, video, atau PDF.

Tidak ada tombol simpan, karena setiap perubahan tersimpan otomatis.

## 3. Membuat carousel pertama

Saat aplikasi dibuka pertama kali, ada tiga langkah singkat.

![Tiga langkah di layar mulai](gambar/p-mulai.jpg)

1. **Kenalan.** Tulis nama akunmu. Nama brand dan logo boleh menyusul.
2. **Pilih gaya.** Enam pilihan warna dan font. Contohnya sudah memakai namamu.
3. **Mulai dari mana.** Pilih **Tempel naskah** kalau tulisannya sudah ada, atau **Pilih template** kalau mau mulai dari desain jadi.

Dari sini brandmu sudah tersimpan dan terpilih otomatis untuk carousel berikutnya.

Setelah carouselnya jadi, ikuti penunjuk di atas daftar slide: **Ganti foto**, **Periksa teks**, lalu **Ekspor**. Tiap langkah tercentang sendiri, dan penunjuknya hilang setelah carousel pertamamu diekspor.

Satu carousel adalah satu proyek. Untuk yang berikutnya, ada tiga cara memulai. Mau lihat contoh utuh? Baca [studi kasus media](STUDI-KASUS-MEDIA.md), dari berita sampai siap terbit.

### Dari template

![Galeri template dengan nomor penunjuk](gambar/p-galeri.jpg)

Tekan **Template**, lalu:

1. Tulis nama akunmu. Cukup sekali, karena akan dipakai lagi di proyek berikutnya.
2. Pilih kategori, atau ketik di kolom **Cari**.
3. Pilih **Warna**: terang, gelap, warna asli template, atau brand yang sudah kamu simpan. Belum punya brand? Pilih **Terang** dulu.
4. Klik templatenya. Di laptop, arahkan kursor ke gambarnya untuk mengintip slide berikutnya.

Setelah terbuka, klik nama proyek di bagian atas dan ganti supaya gampang dicari.

Template bergaya khusus, seperti Microblog dan Bedaunik, tetap memakai warnanya sendiri kecuali kamu memilih brand.

### Dari naskah

Cocok kalau tulisannya sudah ada. Hasilnya selalu carousel baru, jadi yang sedang dibuka tetap aman.

1. Tekan **Naskah**, lalu tempel tulisanmu.
2. Pilih **Warna**: brandmu, terang, gelap, atau warna template.
3. Pilih template di bawahnya. Gambarnya memakai judul yang kamu tulis, jadi hasilnya langsung terlihat. **Lihat semua** membuka daftar lengkap.
4. Tekan **Jadikan carousel**.

![Menempel naskah](gambar/naskah.jpg)

Contoh naskah yang bisa langsung kamu coba:

```text
Biar tanaman nggak cepat layu
Tiga kebiasaan yang gampang dimulai

1. Siram pagi hari
Air sempat meresap sebelum panas.

2. Cek tanahnya dulu
Kalau masih lembap, tunggu besok.

Yang perlu disiapkan
- Pot berlubang
- Tanah gembur
- Air secukupnya

"Tanaman yang sehat dimulai dari akarnya."

Mau coba akhir pekan ini?
Simpan dan bagikan ke temanmu
```

| Tulis | Jadinya |
|---|---|
| Baris kosong | Pindah ke slide berikutnya |
| Baris pertama tiap bagian | Judul slide |
| Bagian pertama | Sampul |
| `1.` di awal baris | Slide bernomor |
| `-` di awal baris | Daftar |
| Kalimat dalam tanda kutip | Slide kutipan. `"Kutipan," kata Nama.` juga terbaca, lengkap dengan namanya |
| Bagian terakhir berisi ajakan | Slide penutup |

Mau mengubah carousel yang sedang dibuka? **Tambah di akhir** menambah slide dengan gaya yang sudah ada, dan **Ganti isinya** menukar semua slidenya.

Satu carousel paling banyak 20 slide. Kalau naskahnya lebih panjang, ada peringatan berapa bagian yang tidak ikut. Jendelanya tertutup sebelum selesai? Naskahmu muncul lagi saat dibuka.

### Dari nol

1. Tekan **Template** dan pilih **Mulai kosong**, kartu pertama di daftar.
2. Buka tab **Susunan** dan pilih susunan untuk slide pertama.
3. Tekan **+** di bawah untuk slide berikutnya, lalu pilih layoutnya.

## 4. Membuat brand

Brand menyimpan nama akun, logo, font, dan warna. Yang pertama dibuat di layar mulai. Punya beberapa akun? Buat satu brand untuk tiap akun.

1. Buka tab **Brand & ukuran**, bagian **Brand**, lalu tekan **Buat brand baru**.
2. Isi nama akun dan logonya, lalu pilih gayanya.

**Mau warna dan font yang persis?** Buka carousel yang memakai brand itu, lalu:

![Tiga langkah menyesuaikan brand](gambar/p-brand.jpg)

1. Ubah nama akun atau logo di tab **Brand & ukuran**, bagian **Identitas**. Untuk logo gambar, pakai PNG transparan supaya menyatu dengan latar.
2. Ubah warna dan font di tab **Warna & font**. Kode warna bisa diisi di **Atur warna sendiri**.
3. Kembali ke bagian **Brand**, lalu tekan **Simpan perubahan brand**.

**Memakai brand di proyek baru.** Brand yang terakhir disimpan atau dipakai sudah terpilih otomatis di **Template** dan **Draft**. Mau brand lain? Klik namanya di baris **Warna**.

**Memakai brand di proyek yang sedang dibuka.** Buka tab **Brand & ukuran**, lalu klik nama brandnya di bagian **Brand**. Kalau tidak cocok, tekan urungkan.

**Template favorit.** Buka **Template**, pilih brandmu, lalu tekan bintang di template yang sering dipakai. Template itu muncul paling depan di galeri dan di jendela naskah. Setiap brand punya favoritnya sendiri. Di laptop, bintangnya terlihat saat kursor ada di atas gambarnya.

**Setelah brand diubah,** carousel lama tidak ikut berubah. Klik nama brandnya lagi di carousel itu kalau mau disamakan. Kalau nama brandnya diganti, tersimpan sebagai brand baru.

**Menghapus brand.** Klik tanda silang di sebelah namanya dua kali. Carousel yang sudah memakainya tidak berubah.

Pilihan lain di **Identitas**:

- **Tampilkan di semua slide** untuk memunculkan atau menyembunyikan nama akun, logo, nomor, dan panah.
- **Nomor halaman** dan **Panah geser** di bagian bawah slide.
- **Garis kemajuan di tepi atas** menunjukkan sudah sampai slide ke berapa.
- **Nama di atas, garis halaman di bawah** untuk susunan bergaya microblog.
- Untuk satu slide saja: jangan pilih elemen apa pun, buka tab **Edit**, lalu nyalakan **Sembunyikan identitas di slide ini**.

## 5. Mengatur slide

**Menambah dan mengurutkan**

- **+** menambah slide di akhir.
- Di sebelah kanannya ada tombol duplikat, geser ke kiri, geser ke kanan, dan hapus.
- Seret gambar kecilnya untuk mengubah urutan. Di HP, tahan sebentar dulu.

**Mengganti susunan.** Buka tab **Susunan** dan pilih yang baru. Teks dan foto ikut pindah. Pilih **Tambah slide baru** kalau slide yang sekarang mau dibiarkan.

**Memindah elemen**

- Klik untuk memilih, seret untuk memindah, tarik sudutnya untuk mengubah ukuran. Titik merah untuk memutar.
- Kartu bawaan susunan membawa isinya saat digeser. Tahan **Alt** kalau hanya mau menggeser kartunya.
- **Ke depan** dan **Ke belakang** mengatur tumpukan.
- **Kunci** membuat elemen tidak tersenggol. Untuk membukanya, klik ikon gembok di daftar **Lapisan** pada tab **Edit**.

**Memilih banyak.** Tahan **Shift** sambil klik, atau seret kotak dari area kosong. Setelah itu elemennya bisa diratakan, disamakan jaraknya, atau dijadikan grup.

**Menambah elemen.** Pilih **Teks**, **Label**, **Blok**, **Lingkaran**, **Garis**, **Panah**, atau **Hiasan** (ikon bintang) untuk stiker, balon kata, selotip, dan bentuk lain.

**Kalender.** Pilih susunan **Kalender**, klik kalendernya, lalu isi bulan dan tanggal yang ditandai di tab **Edit**.

**Ukuran slide.** Buka tab **Brand & ukuran**. Kalau ragu, biarkan di 4:5.

| Ukuran | Untuk |
|---|---|
| 4:5 | Carousel dan postingan feed. Paling lazim |
| 3:4 | Tampilan yang pas di grid profil. Beberapa alat penjadwal belum menerimanya |
| 1:1 | Postingan kotak |
| 9:16 | Story, Reels, dan TikTok |

Isinya menyesuaikan saat ukuran diganti, tapi cek lagi tiap slide. Untuk 4:5, nyalakan **Garis batas potongan 3:4 di grid profil** saat mengatur sampul, supaya judulnya tidak terpotong di halaman profil. Garis itu tidak ikut diekspor.

## 6. Teks, font, dan warna

![Panel Susunan, teks, dan foto](gambar/p-panel.jpg)

**Menulis.** Klik dua kali teks di slide, atau tulis di tab **Edit**. Kalau tidak ada elemen yang dipilih, tab **Edit** menampilkan semua teks di slide itu sekaligus.

| Tulis | Hasil |
|---|---|
| `**kata**` | tebal |
| `*kata*` | warna aksen |
| `- isi` di awal baris | daftar |

Mau katanya seperti distabilo? Pilih teksnya, lalu nyalakan **Tandai \*kata\* dengan stabilo**.

**Menyamakan teks.** Setelah mengatur satu judul, tekan **Samakan** di bagian bawah tab **Edit** supaya judul di semua slide ikut.

**Font.** Buka tab **Warna & font**. Pilih pasangan font yang sudah jadi, atau pilih font judul dan font isi satu per satu. Untuk font sendiri, pilih **Unggah font** di daftar font (TTF, OTF, WOFF, atau WOFF2).

**Warna.** Pilih tema di tab **Warna & font**. Pilih **Slide ini saja** kalau hanya mau mengubah satu slide. Di bawahnya ada gradasi, tekstur, bintik film, dan **Atur warna sendiri**.

**Ganti gaya seluruhnya.** Buka tab **Susunan**, lalu tekan **Ganti template** di paling atas. Teks dan fotomu tetap. Di baris **Warna**, pilih brandmu, **Seperti sekarang**, atau **Warna template**. Kalau carouselnya memakai brand, brand itu sudah terpilih.

## 7. Foto, video, dan YouTube

**Mengisi foto.** Klik dua kali tempat foto yang kosong, lalu pilih filenya. Pilih banyak foto sekaligus supaya terisi berurutan. Di laptop, foto juga bisa diseret ke slide atau ditempel dengan Ctrl+V. Foto HEIC dari iPhone diubah otomatis.

**Mengatur foto**

- Klik dua kali foto yang sudah terisi untuk menggeser dan memperbesar isinya.
- Di tab **Edit** ada lengkungan sudut, bentuk bulat, penuh satu slide, terang, kontras, buram, bayangan, dan hitam putih.
- **Gelap bawah** membuat judul di atas foto lebih mudah dibaca.
- **Sambung ke slide berikutnya** membuat satu foto melintasi dua slide.

**Video.** Masukkan lewat **Media**. Potong awal dan akhirnya, atau nyalakan **Tanpa suara**, di tab **Edit**.

**Klip YouTube, hanya di laptop**

1. Tekan **YouTube** dan tempel link videonya.
2. Tekan **Buka video**, lalu jeda videonya.
3. Kembali ke aplikasi dan tekan **Mulai rekam**.
4. Putar bagian yang mau diambil, lalu tekan **Berhenti**.

Paling lama 2 menit. Pakai video milikmu atau yang sudah diizinkan pemiliknya.

## 8. Draft tulisan

Tempat menyimpan ide dan draft artikel sebelum jadi carousel.

![Menulis di Draft](gambar/tulisan.jpg)

1. Tekan **Draft**, lalu **Baru**.
2. Pilih status: **Ide**, **Ditulis**, **Siap**, atau **Terbit**.
3. Isi nama di kolom **Proyek**, misalnya "Blog" atau "Konten Januari". Tulisan dengan nama proyek yang sama jadi satu kelompok.
4. Tulis judul dan isinya. Semuanya tersimpan otomatis.

Kalau tulisannya sudah banyak, saring berdasarkan status atau proyek di bagian atas daftar.

Saat menulis, awali baris dengan `##` untuk judul bagian, `-` untuk daftar, dan `>` untuk kutipan.

- **Jadikan carousel** memecah tulisan jadi slide. Hasilnya selalu carousel baru, jadi tulisan aslinya aman.
- **Kaitkan ke carousel terbuka** menyambungkan tulisan dengan carousel yang sudah ada, supaya bisa dibuka dari situ.
- **Salin** membawa isinya beserta formatnya ke aplikasi lain.

Proyek di sini hanya untuk mengelompokkan tulisan. Carousel dikelompokkan lewat namanya, seperti dijelaskan di bagian berikutnya.

## 9. Membuka dan merapikan proyek

![Daftar carousel tersimpan](gambar/p-saya.jpg)

1. Tekan ikon folder di atas, atau buka **Template** lalu tab **Carousel saya**.
2. Cari berdasarkan nama. Beri awalan yang sama supaya mudah dikumpulkan, misalnya "Kedai: menu Januari" dan "Kedai: promo akhir pekan".
3. Klik gambarnya untuk membuka. Yang terakhir diubah ada paling depan.
4. Tombol di sudutnya untuk menduplikat dan menghapus. Menghapus perlu diklik dua kali dan tidak bisa dibatalkan. Carousel yang sedang dibuka tidak bisa dihapus, jadi buka yang lain dulu.

Mau membuat versi baru dari carousel lama? Duplikat dulu, lalu ubah salinannya.

## 10. Template buatan sendiri

Untuk format yang rutin dipakai, misalnya tips mingguan atau daftar menu.

1. Rapikan carousel yang mau dijadikan acuan.
2. Buka tab **Brand & ukuran**, lalu tekan **Simpan carousel ini jadi template**.
3. Lain kali, buka **Template**, tab **Template saya**, dan klik templatenya. Yang terbuka adalah salinan, jadi templatenya tidak berubah.

## 11. Ekspor

Tekan **mata** di atas untuk melihat pratinjaunya, lalu tekan **Ekspor**.

![Jendela ekspor](gambar/ekspor.jpg)

1. Pilih **PNG** untuk hasil paling tajam, atau **JPG** untuk file yang lebih kecil.
2. Baca peringatannya kalau ada. Kalau nama akun belum diisi, tekan **Isi sekarang**. Tempat foto yang kosong akan terlihat sebagai blok warna, dan teks contoh yang belum diisi tidak ikut diekspor.
3. Pilih cara menyimpannya:

| Perangkat | Pilihan | Hasilnya |
|---|---|---|
| Laptop dan browser | Unduh semua (ZIP) | Semua slide dalam satu file |
| Android | Simpan ke galeri | Album **Bedaunik**, siap diunggah |
| Semua | PDF | Satu file PDF. Video jadi gambar diam |
| Semua | Tombol unduh di tiap slide | Satu slide saja |

Slide berisi video disimpan sebagai MP4 dengan suara. Biarkan layar menyala sampai selesai.

**Mengunggah dari laptop ke Instagram lewat HP:** kirim ZIP ke HP, buka dan ekstrak lewat aplikasi pengelola file, lalu unggah sesuai nomor slidenya.

## 12. Memakai di HP

![Tampilan di HP](gambar/p-hp.jpg)

Fiturnya sama, hanya letaknya yang berbeda:

- **Ikon folder** di atas membuka carousel tersimpan dan template buatanmu.
- **Baris di bawahnya** berisi Naskah, Template, Draft, Teks, Media, dan elemen lain. Geser ke samping untuk melihat semuanya.
- **Susunan, Edit, Warna & font, dan Brand & ukuran** ada di paling bawah. Tekan sekali untuk membuka panelnya, tekan lagi untuk menutup.
- **Dua jari** untuk memperbesar slide. Kalau ada elemen yang dipilih, dua jari mengubah ukuran dan memutar elemennya.
- **Pilih banyak** ada di ujung baris alat.
- **Panduan singkat** ada di tab **Brand & ukuran**, bagian **Bantuan**.

## 13. Cadangan dan pindah perangkat

Semua data hanya ada di perangkatmu. Tidak ada yang dikirim ke internet, jadi cadangannya kamu simpan sendiri.

**Otomatis, di laptop.** Buka tab **Brand & ukuran**, **Cadangan otomatis**, lalu **Pilih folder**. Setiap perubahan disalin ke folder itu. Kalau datanya hilang, pilih folder yang sama untuk memulihkan.

**Manual, di semua perangkat.** Buka tab **Brand & ukuran**, lalu tekan **Cadangkan semua**. Hasilnya satu file ZIP berisi semua carousel, tulisan, template, brand, foto, video, dan font.

**Pindah perangkat atau ganti HP**

1. Di perangkat lama, tekan **Cadangkan semua**.
2. Kirim file ZIP itu ke perangkat baru. Jangan diekstrak.
3. Di perangkat baru, buka tab **Brand & ukuran** dan tekan **Buka file atau cadangan**.

**Membagikan satu carousel.** Tekan **Carousel ini** di bagian **File proyek**, lalu kirim filenya. Penerimanya membuka lewat **Buka file atau cadangan**.

Menghapus aplikasi di Android juga menghapus datanya. Kalau memakai demo di browser, menghapus data browser juga menghapus carouselmu. Cadangkan dulu.

## 14. Memperbarui aplikasi

1. Buka tab **Brand & ukuran** dan tekan **Cadangkan semua**.
2. Tekan **Cek versi**. Kalau ada yang baru, tekan tombol unduhnya.
3. Pasang di atas versi lama tanpa menghapusnya.

Demo di browser diperbarui sendiri. Cukup muat ulang halamannya.

## 15. Tombol cepat

Di Mac, pakai **Cmd** sebagai ganti **Ctrl**.

| Tombol | Fungsi |
|---|---|
| Ctrl+Z, Ctrl+Y | Urungkan, ulangi |
| Ctrl+C, Ctrl+V, Ctrl+D | Salin, tempel, duplikat |
| Ctrl+G, Ctrl+Shift+G | Jadikan grup, lepas grup |
| Ctrl+A | Pilih semua |
| Delete | Hapus elemen |
| Panah | Geser elemen, atau pindah slide |
| Shift+Panah | Geser lebih jauh |
| Alt sambil menyeret | Tanpa menempel ke garis bantu |
| Ctrl+scroll, Ctrl+0 | Zoom, kembali pas layar |
| Spasi sambil menyeret | Geser tampilan |

## 16. Kalau ada masalah

**Isi carousel tertukar setelah menekan Ganti isinya.** Tekan urungkan. Lain kali, pakai **Jadikan carousel** supaya hasilnya jadi carousel baru.

**Nama akun tidak muncul.** Buka tab **Brand & ukuran**, isi **Nama akun**, dan nyalakan **Tampilkan di semua slide**. Kalau hanya hilang di satu slide, cek **Sembunyikan identitas di slide ini** di tab **Edit**.

**Elemen tidak bisa diklik.** Mungkin terkunci. Buka tab **Edit** tanpa memilih apa pun, lalu klik gemboknya di daftar **Lapisan**.

**Foto atau video tidak bisa dibuka.** Pesannya menyebut nama filenya. Simpan ulang foto sebagai JPG, atau video sebagai MP4 (H.264).

**Ekspor video gagal di Android.** Perbarui **Android System WebView** dan **Chrome** lewat Play Store.

**Tulisan "Lanjutkan cadangan" muncul.** Klik sekali untuk mengizinkan folder cadangannya lagi.

**Masalah lain.** Buat laporan di [Issues](https://github.com/bedaunik/bedaunik-carousel-creator/issues). Tulis perangkat, versi aplikasi, dan langkah yang kamu lakukan.
