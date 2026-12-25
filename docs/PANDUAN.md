# Panduan pemakaian

Dari memasang aplikasi, membuat proyek pertama, menyimpan brand, sampai mengekspor. Panduan ini mengikuti versi 1.3.0.

1. [Memasang](#1-memasang)
2. [Kenalan dengan layarnya](#2-kenalan-dengan-layarnya)
3. [Membuat proyek pertama](#3-membuat-proyek-pertama)
4. [Membuat brand](#4-membuat-brand)
5. [Mengatur slide](#5-mengatur-slide)
6. [Teks, font, dan warna](#6-teks-font-dan-warna)
7. [Foto, video, dan YouTube](#7-foto-video-dan-youtube)
8. [Tulisan dan proyek tulisan](#8-tulisan-dan-proyek-tulisan)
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

1. **Baris kiri** untuk memulai dan menambah: Naskah, Tulisan, Template, Teks, Media, YouTube. Di bawahnya ada label, blok, lingkaran, garis, hiasan, panah, dan pilih banyak.
2. **Ikon folder** membuka semua carousel yang pernah kamu buat. Di sebelahnya ada nama proyek yang sedang dibuka.
3. **Slide** yang sedang dikerjakan. Klik elemennya untuk memilih.
4. **Baris alat** muncul saat ada elemen yang dipilih.
5. **Daftar slide.** Tombol **+** menambah slide.
6. **Panel kanan:** Layout untuk susunan, Edit untuk elemen yang dipilih, Gaya untuk warna dan font, Atur untuk ukuran, brand, dan cadangan.
7. **Ekspor** menyimpan hasilnya jadi gambar, video, atau PDF.

Tidak ada tombol simpan, karena setiap perubahan tersimpan otomatis.

## 3. Membuat proyek pertama

Satu carousel adalah satu proyek. Ada tiga cara memulai.

### Dari template

![Galeri template dengan nomor penunjuk](gambar/p-galeri.jpg)

Tekan **Template**, lalu:

1. Tulis nama akunmu. Cukup sekali, karena akan dipakai lagi di proyek berikutnya.
2. Pilih kategori, atau ketik di kolom **Cari**.
3. Pilih **Gaya awal**: terang, gelap, warna asli template, atau brand yang sudah kamu simpan. Belum punya brand? Pilih **Terang** dulu.
4. Klik templatenya. Di laptop, arahkan kursor ke gambarnya untuk mengintip slide berikutnya.

Setelah terbuka, klik nama proyek di bagian atas dan ganti supaya gampang dicari.

Template bergaya khusus, seperti Microblog dan Bedaunik, tetap memakai warnanya sendiri kecuali kamu memilih brand.

### Dari naskah

Cocok kalau tulisannya sudah ada. Naskah **mengganti isi carousel yang sedang dibuka**, jadi mulai dari proyek baru:

1. Tekan **Template** dan pilih **Mulai kosong**, kartu pertama di daftar.
2. Tekan **Naskah**, lalu tempel tulisanmu.
3. Tekan **Jadikan carousel**.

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
| Kalimat dalam tanda kutip | Slide kutipan |
| Bagian terakhir berisi ajakan | Slide penutup |

Kalau hanya mau menambah slide ke carousel yang sedang dibuka, pilih **Tambah di akhir**. Satu carousel paling banyak 20 slide.

### Dari nol

1. Tekan **Template** dan pilih **Mulai kosong**, kartu pertama di daftar.
2. Buka tab **Layout** dan pilih susunan untuk slide pertama.
3. Tekan **+** di bawah untuk slide berikutnya, lalu pilih layoutnya.

## 4. Membuat brand

Brand kit menyimpan nama akun, logo, font, dan warna. Buat sekali, lalu pakai di semua proyek. Punya beberapa akun? Buat satu brand untuk tiap akun.

![Tiga langkah membuat brand](gambar/p-brand.jpg)

1. Buka tab **Atur**, bagian **Identitas**. Isi **Nama akun** dan **Logo teks**, atau unggah gambar lewat **Logo gambar**. Pakai PNG transparan supaya logonya menyatu dengan latar.
2. Buka tab **Gaya**. Pilih tema warna dan font. Mau warna yang persis? Isi di **Atur warna sendiri**: latar, teks, aksen, blok, dan kartu.
3. Kembali ke tab **Atur**, bagian **Brand kit**, lalu tekan **Simpan jadi brand kit**.

Nama brand diambil dari logo teks. Kalau logo teksnya kosong, yang dipakai nama akunnya.

**Memakai brand di proyek baru.** Tekan **Template**, lalu pilih nama brandmu di **Gaya awal** sebelum mengklik template.

**Memakai brand di proyek yang sedang dibuka.** Buka tab **Atur**, lalu klik nama brandnya di **Brand kit**. Kalau tidak cocok, tekan urungkan.

**Mengubah brand.** Buka proyek yang memakai brand itu, ubah warna atau fontnya, lalu tekan **Simpan jadi brand kit** lagi. Selama namanya sama, brand lama diperbarui. Kalau logo teksnya diganti, tersimpan sebagai brand baru. Proyek lama tidak ikut berubah, jadi klik nama brandnya lagi kalau mau disamakan.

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

**Mengganti susunan.** Buka tab **Layout** dan pilih yang baru. Teks dan foto ikut pindah. Pilih **Tambah slide baru** kalau slide yang sekarang mau dibiarkan.

**Memindah elemen**

- Klik untuk memilih, seret untuk memindah, tarik sudutnya untuk mengubah ukuran. Titik merah untuk memutar.
- Kartu bawaan layout membawa isinya saat digeser. Tahan **Alt** kalau hanya mau menggeser kartunya.
- **Ke depan** dan **Ke belakang** mengatur tumpukan.
- **Kunci** membuat elemen tidak tersenggol. Untuk membukanya, klik ikon gembok di daftar **Lapisan** pada tab **Edit**.

**Memilih banyak.** Tahan **Shift** sambil klik, atau seret kotak dari area kosong. Setelah itu elemennya bisa diratakan, disamakan jaraknya, atau dijadikan grup.

**Menambah elemen.** Pilih **Teks**, **Label**, **Blok**, **Lingkaran**, **Garis**, **Panah**, atau **Hiasan** (ikon bintang) untuk stiker, balon kata, selotip, dan bentuk lain.

**Kalender.** Pilih layout **Kalender**, klik kalendernya, lalu isi bulan dan tanggal yang ditandai di tab **Edit**.

**Ukuran slide.** Buka tab **Atur** dan pilih 4:5, 3:4, 1:1, atau 9:16. Isinya menyesuaikan, tapi cek lagi tiap slide setelah diganti.

## 6. Teks, font, dan warna

![Panel Layout, teks, dan foto](gambar/p-panel.jpg)

**Menulis.** Klik dua kali teks di slide, atau tulis di tab **Edit**. Kalau tidak ada elemen yang dipilih, tab **Edit** menampilkan semua teks di slide itu sekaligus.

| Tulis | Hasil |
|---|---|
| `**kata**` | tebal |
| `*kata*` | warna aksen |
| `- isi` di awal baris | daftar |

Mau katanya seperti distabilo? Pilih teksnya, lalu nyalakan **Tandai \*kata\* dengan stabilo**.

**Menyamakan teks.** Setelah mengatur satu judul, tekan **Samakan** di bagian bawah tab **Edit** supaya judul di semua slide ikut.

**Font.** Buka tab **Gaya**. Pilih pasangan font yang sudah jadi, atau pilih font judul dan font isi satu per satu. Untuk font sendiri, pilih **Unggah font** di daftar font (TTF, OTF, WOFF, atau WOFF2).

**Warna.** Pilih tema di tab **Gaya**. Pilih **Slide ini saja** kalau hanya mau mengubah satu slide. Di bawahnya ada gradasi, tekstur, bintik film, dan **Atur warna sendiri**.

**Ganti gaya seluruhnya.** Buka tab **Layout**, lalu pilih **Ganti gaya dari template**. Layout, font, dan warnanya mengikuti template, sedangkan teks dan fotomu tetap.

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

## 8. Tulisan dan proyek tulisan

Tempat menyimpan ide dan draft artikel sebelum jadi carousel.

![Menulis draft di Tulisan](gambar/tulisan.jpg)

1. Tekan **Tulisan**, lalu **Baru**.
2. Pilih status: **Ide**, **Draft**, **Siap**, atau **Terbit**.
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
2. Buka tab **Atur**, lalu tekan **Simpan carousel ini jadi template**.
3. Lain kali, buka **Template**, tab **Template saya**, dan klik templatenya. Yang terbuka adalah salinan, jadi templatenya tidak berubah.

## 11. Ekspor

Tekan **mata** di atas untuk melihat pratinjaunya, lalu tekan **Ekspor**.

![Jendela ekspor](gambar/ekspor.jpg)

1. Pilih **PNG** untuk hasil paling tajam, atau **JPG** untuk file yang lebih kecil.
2. Baca peringatannya kalau ada. Tempat foto yang kosong akan terlihat sebagai blok warna, dan teks contoh yang belum diisi tidak ikut diekspor.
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

- **Ikon folder** di atas membuka template, carousel tersimpan, dan template buatanmu.
- **Baris di bawahnya** berisi Tempel naskah, Tulisan, Teks, foto, dan elemen lain. Geser ke samping untuk melihat semuanya.
- **Layout, Edit, Gaya, dan Atur** ada di paling bawah. Tekan sekali untuk membuka panelnya, tekan lagi untuk menutup.
- **Dua jari** untuk memperbesar slide. Kalau ada elemen yang dipilih, dua jari mengubah ukuran dan memutar elemennya.
- **Pilih banyak** ada di ujung baris alat.
- **Panduan singkat** ada di tab **Atur**, bagian **Bantuan**.

## 13. Cadangan dan pindah perangkat

Semua data hanya ada di perangkatmu. Tidak ada yang dikirim ke internet, jadi cadangannya kamu simpan sendiri.

**Otomatis, di laptop.** Buka tab **Atur**, **Cadangan otomatis**, lalu **Pilih folder**. Setiap perubahan disalin ke folder itu. Kalau datanya hilang, pilih folder yang sama untuk memulihkan.

**Manual, di semua perangkat.** Buka tab **Atur**, lalu tekan **Cadangkan semua**. Hasilnya satu file ZIP berisi semua carousel, tulisan, template, brand kit, foto, video, dan font.

**Pindah perangkat atau ganti HP**

1. Di perangkat lama, tekan **Cadangkan semua**.
2. Kirim file ZIP itu ke perangkat baru. Jangan diekstrak.
3. Di perangkat baru, buka tab **Atur** dan tekan **Buka file atau cadangan**.

**Membagikan satu carousel.** Tekan **Carousel ini** di bagian **File proyek**, lalu kirim filenya. Penerimanya membuka lewat **Buka file atau cadangan**.

Menghapus aplikasi di Android juga menghapus datanya. Kalau memakai demo di browser, menghapus data browser juga menghapus carouselmu. Cadangkan dulu.

## 14. Memperbarui aplikasi

1. Buka tab **Atur** dan tekan **Cadangkan semua**.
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

**Naskah menimpa carousel yang sedang dibuka.** Tekan urungkan. Lain kali, mulai dari template **Mulai kosong** dulu.

**Nama akun tidak muncul.** Buka tab **Atur**, isi **Nama akun**, dan nyalakan **Tampilkan di semua slide**. Kalau hanya hilang di satu slide, cek **Sembunyikan identitas di slide ini** di tab **Edit**.

**Elemen tidak bisa diklik.** Mungkin terkunci. Buka tab **Edit** tanpa memilih apa pun, lalu klik gemboknya di daftar **Lapisan**.

**Foto atau video tidak bisa dibuka.** Pesannya menyebut nama filenya. Simpan ulang foto sebagai JPG, atau video sebagai MP4 (H.264).

**Ekspor video gagal di Android.** Perbarui **Android System WebView** dan **Chrome** lewat Play Store.

**Tulisan "Lanjutkan cadangan" muncul.** Klik sekali untuk mengizinkan folder cadangannya lagi.

**Masalah lain.** Buat laporan di [Issues](https://github.com/bedaunik/bedaunik-carousel-creator/issues). Tulis perangkat, versi aplikasi, dan langkah yang kamu lakukan.
