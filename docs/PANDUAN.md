# Panduan pemakaian

1. [Memasang](#1-memasang)
2. [Membuat carousel pertama](#2-membuat-carousel-pertama)
3. [Mengubah slide](#3-mengubah-slide)
4. [Font, warna, dan identitas](#4-font-warna-dan-identitas)
5. [Foto dan video](#5-foto-dan-video)
6. [Tulisan](#6-tulisan)
7. [Ekspor](#7-ekspor)
8. [Cadangan dan pindah perangkat](#8-cadangan-dan-pindah-perangkat)
9. [Tombol cepat](#9-tombol-cepat)
10. [Kalau ada masalah](#10-kalau-ada-masalah)

## 1. Memasang

Unduh file sesuai perangkatmu dari [halaman rilis](https://github.com/bedaunik/bedaunik-carousel-creator/releases/latest).

**Windows.** Buka file `.exe`. Kalau muncul "Windows protected your PC", klik **More info**, lalu **Run anyway**.

**Mac.** Buka file `.dmg` dan seret aplikasinya ke **Applications**. Saat pertama dibuka, Mac akan menolak karena pembuatnya tidak dikenal. Buka **System Settings**, **Privacy & Security**, gulir ke bawah, lalu klik **Open Anyway**. Kalau tertulis aplikasinya rusak, jalankan ini di Terminal, lalu buka lagi:

```bash
xattr -cr "/Applications/Bedaunik Carousel Creator.app"
```

**Ubuntu, Debian, Mint.** Buka file `.deb` dengan pemasang aplikasi, atau jalankan `sudo apt install ./Bedaunik-Carousel-Creator-Linux.deb`.

**Linux lainnya.** Jalankan `chmod +x Bedaunik-Carousel-Creator-Linux.AppImage`, lalu klik dua kali. Beberapa distro perlu paket `libfuse2`.

**Android.** Buka file `.apk` dan izinkan pemasangan dari browser atau pengelola filemu. Kalau Play Protect bertanya, pilih tetap pasang. Butuh Android 10 ke atas.

**Tanpa pasang.** Simpan `Bedaunik-Carousel-Creator-Offline.html`, lalu buka dengan Chrome atau Edge di laptop.

Memperbarui: pasang versi baru di atas versi lama. Carousel dan tulisanmu tetap ada.

## 2. Membuat carousel pertama

![Galeri template](gambar/template.jpg)

**Dari template.** Tekan **Template**, pilih kategori, lalu klik salah satu. **Gaya awal** menentukan warnanya: terang, gelap, warna asli template, atau brand kit kamu. Template bergaya khusus, seperti Microblog dan Bedaunik, selalu memakai warnanya sendiri kecuali kamu memilih brand kit.

**Dari naskah.** Tekan **Naskah** dan tempel tulisanmu.

![Tempel naskah](gambar/naskah.jpg)

Aturannya:

- Baris kosong memisahkan slide.
- Baris pertama tiap bagian jadi judul.
- Bagian pertama jadi sampul.
- Baris yang diawali `-` jadi daftar, dan `1.` jadi slide bernomor.
- Bagian terakhir yang berisi ajakan (ikuti, simpan, bagikan) jadi penutup.

Satu carousel paling banyak 20 slide.

## 3. Mengubah slide

![Editor](gambar/editor.jpg)

- **Menulis:** klik dua kali teksnya.
- **Memindah dan mengubah ukuran:** klik elemen, lalu seret atau tarik sudutnya. Titik merah untuk memutar.
- **Mengganti susunan:** tab **Layout**. Teks dan foto ikut pindah.
- **Menambah hiasan:** tombol **Hiasan** (ikon bintang) berisi stiker, balon kata, selotip, halftone, dan bentuk lain.
- **Kalender:** pilih layout **Kalender**, klik kalendernya, lalu ganti bulan dan tanggal di tab **Edit**.
- **Mengurutkan slide:** seret gambar kecil di bawah. Di HP, tahan sebentar dulu.
- **Memilih banyak:** tahan **Shift** sambil klik, atau seret kotak dari area kosong. Di HP, pakai **Pilih banyak**. Setelah itu bisa diratakan atau dijadikan grup.
- **Mengunci:** tombol **Kunci**, atau ikon gembok di daftar **Lapisan** pada tab **Edit**.

Di dalam teks:

| Tulis | Hasil |
|---|---|
| `**kata**` | tebal |
| `*kata*` | warna aksen |
| `- isi` di awal baris | daftar |

## 4. Font, warna, dan identitas

- Tab **Gaya** berisi tema, font, gradasi, tekstur, dan warna sendiri. Pilih **Slide ini saja** kalau hanya mau mengubah satu slide.
- Font sendiri: **Pilih font**, lalu **Unggah font** (TTF, OTF, WOFF).
- Nama akun ditulis di galeri template atau di tab **Atur**, dan otomatis dipakai di carousel berikutnya.
- **Memperbarui aplikasi:** buka tab **Atur**, tekan **Cek versi**, lalu pasang di atas versi lama tanpa menghapusnya. Cadangkan dulu lewat **Cadangkan semua**.
- Tab **Atur** berisi ukuran slide (4:5, 3:4, 1:1, 9:16), nama akun, logo, nomor halaman, dan panah geser.
- **Brand kit** menyimpan nama akun, logo, font, dan warna. Buat satu untuk tiap akun, lalu pilih saat membuat carousel baru.
- **Simpan carousel ini jadi template** membuat template milikmu sendiri.

## 5. Foto dan video

- Klik tempat foto yang kosong untuk mengisinya. Pilih banyak foto sekaligus supaya terisi berurutan.
- Klik dua kali foto untuk menggeser dan memperbesar isinya.
- Foto HEIC diubah otomatis.
- Video bisa dipotong awal dan akhirnya, atau dibisukan, di tab **Edit**.
- **Sambung ke slide berikutnya** membuat satu foto melintasi dua slide.

**Klip YouTube, hanya di laptop.** Tekan **YouTube**, tempel link, lalu **Buka video**. Jeda videonya, kembali ke aplikasi, tekan **Mulai rekam**, putar bagian yang mau diambil, dan tekan **Berhenti**. Paling lama 2 menit. Pakai video milikmu atau yang sudah diizinkan pemiliknya.

## 6. Tulisan

![Tulisan](gambar/tulisan.jpg)

Tempat menyimpan draft artikel. Setiap tulisan punya status (Ide, Draft, Siap, Terbit) dan nama proyek, dan tersimpan otomatis.

- **Jadikan carousel** memecah tulisan jadi slide. Hasilnya selalu carousel baru.
- **Salin** membawa isi beserta formatnya ke tempat lain.
- `##` di awal baris untuk judul bagian, dan `>` untuk kutipan.

## 7. Ekspor

| Perangkat | Hasilnya disimpan di |
|---|---|
| Laptop | Lokasi yang kamu pilih, sebagai ZIP, PDF, atau per slide |
| Android | Galeri, album **Bedaunik**. ZIP dan PDF masuk ke Unduhan |

Slide berisi video disimpan sebagai MP4 dengan suara. Biarkan layar menyala sampai selesai.

Tempat foto yang masih kosong ikut terlihat sebagai blok warna, dan teks contoh yang belum diisi tidak ikut diekspor.

## 8. Cadangan dan pindah perangkat

Semua data hanya ada di perangkatmu. Tidak ada yang dikirim ke internet, jadi cadangan adalah tanggung jawabmu.

- **Otomatis, di laptop:** tab **Atur**, **Cadangan otomatis**, pilih satu folder. Kalau data hilang, pilih folder yang sama untuk memulihkan.
- **Manual, di semua perangkat:** tab **Atur**, **Cadangkan semua**. Hasilnya satu file ZIP.
- **Pindah perangkat:** kirim file ZIP itu, lalu di perangkat baru pilih **Buka file atau cadangan**.

Menghapus aplikasi di Android juga menghapus datanya. Cadangkan dulu.

## 9. Tombol cepat

Di Mac, pakai **Cmd** sebagai ganti **Ctrl**.

| Tombol | Fungsi |
|---|---|
| Ctrl+Z, Ctrl+Y | Urungkan, ulangi |
| Ctrl+C, Ctrl+V, Ctrl+D | Salin, tempel, duplikat |
| Ctrl+G, Ctrl+Shift+G | Jadikan grup, lepas grup |
| Ctrl+A | Pilih semua |
| Panah | Geser elemen, atau pindah slide |
| Shift+Panah | Geser lebih jauh |
| Alt sambil menyeret | Tanpa menempel ke garis bantu |
| Ctrl+scroll, Ctrl+0 | Zoom, kembali pas layar |
| Spasi sambil menyeret | Geser tampilan |

## 10. Kalau ada masalah

**Foto atau video tidak bisa dibuka.** Pesannya menyebut nama filenya. Simpan ulang foto sebagai JPG, atau video sebagai MP4 (H.264).

**Ekspor video gagal di Android.** Perbarui **Android System WebView** dan **Chrome** lewat Play Store.

**Tulisan "Lanjutkan cadangan" muncul.** Klik sekali untuk mengizinkan folder cadangannya lagi.

**Masalah lain.** Buat laporan di [Issues](https://github.com/bedaunik/bedaunik-carousel-creator/issues). Tulis perangkat, versi aplikasi, dan langkah yang kamu lakukan.
