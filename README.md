# Bedaunik Carousel Creator

Pembuat carousel untuk Instagram dan media sosial lain. Jalan offline di Windows, Mac, Linux, dan Android. Tanpa akun, dan datamu tetap di perangkatmu.

![Editor](docs/gambar/editor.jpg)

## Coba di browser

https://creator.bedaunik.com/demo (Chrome atau Edge). Carousel tersimpan di browser itu saja.

## Unduh

| Perangkat | File |
|---|---|
| Windows 10 dan 11 | [Bedaunik-Carousel-Creator-Windows.exe](https://github.com/bedaunik/bedaunik-carousel-creator/releases/latest/download/Bedaunik-Carousel-Creator-Windows.exe) |
| Mac Apple Silicon (M1 ke atas) | [Bedaunik-Carousel-Creator-Mac-arm64.dmg](https://github.com/bedaunik/bedaunik-carousel-creator/releases/latest/download/Bedaunik-Carousel-Creator-Mac-arm64.dmg) |
| Mac Intel | [Bedaunik-Carousel-Creator-Mac-x64.dmg](https://github.com/bedaunik/bedaunik-carousel-creator/releases/latest/download/Bedaunik-Carousel-Creator-Mac-x64.dmg) |
| Ubuntu, Debian, Mint | [Bedaunik-Carousel-Creator-Linux.deb](https://github.com/bedaunik/bedaunik-carousel-creator/releases/latest/download/Bedaunik-Carousel-Creator-Linux.deb) |
| Linux lainnya | [Bedaunik-Carousel-Creator-Linux.AppImage](https://github.com/bedaunik/bedaunik-carousel-creator/releases/latest/download/Bedaunik-Carousel-Creator-Linux.AppImage) |
| Android 10 ke atas | [Bedaunik-Carousel-Creator-Android.apk](https://github.com/bedaunik/bedaunik-carousel-creator/releases/latest/download/Bedaunik-Carousel-Creator-Android.apk) |
| Tanpa pasang, lewat Chrome atau Edge | [Bedaunik-Carousel-Creator-Offline.html](https://github.com/bedaunik/bedaunik-carousel-creator/releases/latest/download/Bedaunik-Carousel-Creator-Offline.html) |

Aplikasinya belum memakai sertifikat berbayar, jadi Windows, Mac, dan Android menampilkan peringatan saat pertama dibuka. [Cara memasangnya ada di panduan](docs/PANDUAN.md#1-memasang).

## Yang bisa dilakukan

- Mulai dari 126 template dan 129 susunan slide, atau tempel naskah dan langsung jadi slide
- 88 font termasuk Jepang, 38 pasangan judul dan isi, 27 tema, 26 hiasan, 30 gradasi, dan font unggahan sendiri
- Foto dan video di dalam slide, ekspor PNG, JPG, MP4 bersuara, ZIP, dan PDF
- Simpan draft artikel dan ubah jadi carousel
- Brand untuk lebih dari satu akun
- Cadangan otomatis ke folder di laptop

## Panduan

Panduan pemakaian lengkap ada di [creator.bedaunik.com/panduan.html](https://creator.bedaunik.com/panduan.html) dan di [docs/PANDUAN.md](docs/PANDUAN.md). Versi ringkasnya ada di dalam aplikasi, tombol **Panduan**.

[Studi kasus media](docs/STUDI-KASUS-MEDIA.md): contoh lengkap dari membuat brand, menempel berita, sampai siap terbit.

## Untuk pengembang

```bash
npm ci && npm run build        # membuat www/index.html, bisa langsung dibuka di Chrome
cd desktop && npm ci && npm start   # menjalankan aplikasi desktop
```

| Folder | Isi |
|---|---|
| `docs/PANDUAN.md` | Isi panduan. Halaman panduan di situs dibuat dari file ini |
| `app/` | Editor: tampilan, mesin gambar, template |
| `desktop/` | Pembungkus Electron untuk Windows, Mac, dan Linux |
| `android/` | Pembungkus WebView untuk Android |
| `tools/` | Penggabung halaman offline dan uji otomatis |

Setiap perubahan di `main` dibangun dan diuji otomatis di keempat platform. Untuk merilis, buka **Actions**, **Build**, **Run workflow**, lalu isi nomor versinya.

Pustaka dan font pihak ketiga tercatat di [THIRD_PARTY.md](THIRD_PARTY.md).
