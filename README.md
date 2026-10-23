# Dokumen SOP dan Standar – Engineering, PT Mandiri Intiperkasa

Situs statis (tanpa build). Lihat **PANDUAN-UPDATE.md** untuk cara memperbarui lewat GitHub dan Vercel.

- `index.html`, `assets/app.js`, `assets/style.css` : aplikasi
- `assets/register.js` : daftar induk dokumen
- `assets/sop-XXX.js`, `std-XXX.js`, `ink-XXX.js` : isi dokumen (dimuat otomatis sesuai `hasContent` di register)
- `assets/fig/` : gambar/diagram dari PDF
- `pdf/<ID>.pdf` : PDF asli untuk tombol "Unduh PDF"

Deploy: hubungkan repositori ke Vercel (Framework Preset: Other, tanpa build command).
