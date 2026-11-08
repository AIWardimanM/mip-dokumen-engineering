# Dokumen Engineering MIP

Situs internal Departemen Engineering PT Mandiri Intiperkasa. Situs ini menyatukan daftar dan isi dokumen SOP, INK, dan Standar Parameter, agenda dan roster tim, tautan kerja, struktur organisasi, serta daftar email, dalam satu alamat web.

- Alamat situs: https://dokumen-eng-mip.vercel.app/
- Repository: https://github.com/AIWardimanM/mip-dokumen-engineering
- Cara memperbarui isi: lihat [PANDUAN-UPDATE.md](PANDUAN-UPDATE.md)

> **Penting.** Salinan dokumen di situs ini hanya untuk referensi. Menurut ketentuan pada setiap dokumen, dokumen yang diakses, disimpan, atau diarsipkan di luar bitrix.mandiricoal.co.id berstatus *Dokumen Tidak Terkendali*. Rujuk Bitrix untuk versi terkendali. Catatan ini tampil di bagian bawah setiap halaman.

## Isi situs

| Menu | Alamat | Isi |
|---|---|---|
| Beranda | `#/beranda` | Halaman pertama. Pengumuman, akses cepat, poster, dan galeri foto. |
| Dokumen ENG MIP | `#/dokumen` | Daftar induk 32 dokumen (SOP, INK, STD) dengan pencarian dan filter per jenis, seksi, dan tahap daur tambang. Dokumen yang isinya tersedia dibuka di `#/d/<ID dokumen>`. |
| Agenda Tim | `#/agenda` | Meeting, rekonsil, dan inspeksi dari Google Sheets, dalam tampilan Daftar atau Kalender, lengkap dengan hari libur nasional. |
| Roster Cuti | `#/cuti` | Status on site dan cuti tim Mine Plan, timeline harian per bulan, dan ringkasan cuti, dari Google Sheets. |
| Daftar Tautan | `#/tautan` | Aplikasi dan situs kerja, ditambah tautan folder dokumen. |
| Struktur Organisasi MIP | `#/struktur` | Bagan Engineering serta MIP Site dan Kantor Pusat, dengan PDF asli. |
| Daftar Email MIP | `#/kontak` | Pencarian email dengan filter checkbox (divisi, klasifikasi, jabatan, jenis email) dan penyalinan massal. |

Membuka alamat tanpa tambahan apa pun otomatis diarahkan ke `#/beranda`. Halaman, bagian halaman, dan elemen tertentu dapat ditampilkan atau disembunyikan lewat satu berkas, `assets/tampilan.js`.

## Cara kerja

Situs ini **statis**: tidak ada server, basis data, atau proses build. Semua halaman dirender di peramban oleh JavaScript. Berkas diserahkan apa adanya oleh Vercel, dan setiap perubahan yang di-*push* ke cabang `main` langsung diterbitkan otomatis.

Data berasal dari dua sumber:

1. **Berkas di repository**, yaitu daftar dokumen, isi dokumen, tautan, struktur organisasi, daftar email, dan isi Beranda.
2. **Google Sheets**, yaitu Agenda Tim dan Roster Cuti. Data dibaca langsung setiap halaman dibuka, jadi perubahan di spreadsheet langsung terlihat tanpa deploy ulang.

## Struktur berkas

```
index.html                  Kerangka halaman, menu, banner, urutan pemuatan skrip
assets/
  app.js                    Seluruh logika halaman (jangan diubah tanpa perlu)
  style.css                 Seluruh tampilan
  tampilan.js               Saklar tampil/sembunyi halaman dan elemen
  register.js               Daftar induk dokumen
  sop-001.js ... std-007.js Isi dokumen, satu berkas per dokumen (huruf kecil)
  links.js                  Daftar tautan
  halaman.js                Struktur organisasi dan daftar email
  beranda.js                Pengumuman, poster, dan galeri Beranda
  agenda.js                 Pengaturan sumber data Agenda Tim
  cuti.js                   Pengaturan sumber data Roster Cuti
  beranda/                  Gambar poster dan galeri
  struktur-engineering.pdf  PDF asli bagan Engineering
  struktur-ho-site.pdf      PDF asli bagan MIP Site dan Kantor Pusat
  logo.png, favicon.png
pdf/                        (opsional) PDF asli dokumen, dinamai <ID>.pdf
```

Berkas yang paling sering diubah adalah `beranda.js`, `tampilan.js`, `links.js`, `register.js`, dan `halaman.js`. `app.js` dan `style.css` hanya perlu disentuh bila ingin mengubah perilaku atau tampilan situs.

## Menjalankan di komputer sendiri

Karena situs statis, cukup sajikan foldernya dengan server web apa pun, misalnya:

```
python -m http.server 8000
```

lalu buka http://localhost:8000/. Membuka `index.html` langsung dengan klik ganda (alamat `file://`) tidak disarankan, karena pembacaan data dari Google Sheets bisa diblokir peramban.

## Data pribadi dan keamanan

Situs ini memakai `noindex`, sehingga tidak muncul di mesin pencari, **tetapi tidak dilindungi kata sandi**. Siapa pun yang tahu alamatnya dapat membukanya. Perlakukan semua isi repository dan spreadsheet yang terhubung sebagai informasi yang dapat dilihat orang yang memegang alamatnya.

- Daftar email dan roster cuti memuat nama dan jadwal pribadi. Pertimbangkan dengan sungguh-sungguh sebelum membuka spreadsheet-nya ke publik.
- Untuk Agenda Tim dan Roster Cuti tersedia opsi yang lebih aman: *Publikasikan ke web* hanya pada tab yang dibutuhkan (format CSV), sehingga spreadsheet utama tetap privat. Langkahnya ada di [PANDUAN-UPDATE.md](PANDUAN-UPDATE.md).
- Menyembunyikan halaman lewat `tampilan.js` hanya mengubah tampilan. Berkas dan data di belakangnya tetap dapat diambil oleh orang yang tahu alamatnya.
- Jangan menyimpan kata sandi, token, atau tautan yang memberi akses ubah di repository ini.

## Teknologi

HTML, CSS, dan JavaScript biasa tanpa framework dan tanpa dependensi, ditambah font Barlow dan Barlow Condensed dari Google Fonts. Dihosting di Vercel.
