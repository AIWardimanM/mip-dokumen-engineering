# Dokumen SOP dan Standar – Engineering, PT Mandiri Intiperkasa

Situs statis (tanpa build). Deploy: `vercel --prod` dari folder ini, atau push ke GitHub lalu impor di Vercel
(Framework Preset: Other, tanpa build command).

- `index.html`, `assets/`   : aplikasi
- `assets/register.js`      : daftar induk dokumen (dari Excel)
- `assets/sop-XXX.js`, `assets/std-XXX.js` : isi dokumen yang sudah dimuat
- `assets/fig/`             : gambar/diagram yang dipotong dari PDF
- `pdf/<ID>.pdf`            : PDF asli; tombol "Unduh PDF" memakainya otomatis jika ada
  (ID = nomor dokumen dengan "-", contoh MIP-STD-ENG-001.pdf); jika tidak ada, memakai cetak ke PDF

Menambah dokumen: tambahkan barisnya di `assets/register.js`, buat `assets/<jenis>-<nomor>.js`
(format sama dengan berkas yang ada), lalu daftarkan di `index.html`.
