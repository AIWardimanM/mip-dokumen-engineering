# Panduan memperbarui website dokumen (tanpa bantuan Claude)

Alur kerjanya: **GitHub (tempat berkas) → Vercel (otomatis deploy)**. Setiap kali kamu menyimpan perubahan
(*Commit*) di GitHub, Vercel membangun ulang website dalam ±1 menit. Tidak ada yang perlu dipasang di komputer.

## Peta berkas

| Lokasi                    | Isinya                                                            |
|---------------------------|-------------------------------------------------------------------|
| `assets/register.js`      | Daftar induk: satu baris per dokumen (judul, revisi, tanggal, dll) |
| `assets/sop-010.js` dst.  | Isi lengkap dokumen (`sop-`, `std-`, `ink-` + 3 digit nomor)      |
| `assets/fig/`             | Gambar/diagram yang dipotong dari PDF                             |
| `pdf/MIP-SOP-ENG-010.pdf` | PDF asli untuk tombol "Unduh PDF" (nama = ID dokumen)             |
| `index.html`, `assets/app.js`, `assets/style.css` | Mesin dan tampilan. Biasanya tidak perlu diubah |

**ID dokumen** = nomor dokumen dengan garis hubung. `MIP/SOP/ENG/010` → `MIP-SOP-ENG-010`.

## Tugas 1. Mengubah data dokumen (judul, revisi, tanggal)

1. Di GitHub, buka `assets/register.js`, klik ikon **pensil** (Edit this file).
2. Tekan Ctrl+F, cari nomor dokumen (mis. `MIP/SOP/ENG/010`).
3. Ubah nilainya, **jangan menghapus tanda kutip `"`, koma `,`, atau kurung `{ }`**.
4. Klik **Commit changes** (kanan atas) → **Commit changes**. Tunggu ±1 menit, lalu buka website (tekan Ctrl+F5).

Arti kolom pada satu baris:

| Kolom        | Contoh                          | Keterangan                                              |
|--------------|---------------------------------|---------------------------------------------------------|
| `no`         | `"MIP/SOP/ENG/010"`             | Nomor dokumen                                           |
| `jenis`      | `"SOP"`                         | `SOP`, `INK`, `STD`, atau `JSA`                         |
| `judul`      | `"Pembuatan dan Perawatan ..."` | Judul                                                   |
| `seksi`      | `"MSV"`                         | Kode seksi (SVY, MPE, MDV, MSV)                         |
| `efektif`    | `"2024-10-07"`                  | Tanggal berlaku, format TAHUN-BULAN-TANGGAL             |
| `rev`        | `"00"`                          | Nomor revisi                                            |
| `tglDok`     | `"2024-10-07"`                  | (opsional) tanggal pada header dokumen                  |
| `id`         | `"MIP-SOP-ENG-010"`             | Jangan diubah                                           |
| `hasContent` | `true`                          | `true` jika ada berkas isi `assets/sop-010.js`          |
| `pages`      | `7`                             | (opsional) jumlah halaman                               |
| `link`       | `"https://..."` atau `null`     | (opsional) tautan sumber (Drive/Bitrix)                 |

## Tugas 2. Mengganti PDF asli dengan revisi baru

1. Beri nama file PDF baru **persis** seperti ID dokumen, mis. `MIP-SOP-ENG-010.pdf`.
2. Di GitHub buka folder `pdf`, klik **Add file → Upload files**, seret file itu, **Commit changes**.
   Nama yang sama otomatis menimpa file lama.
3. Ubah `rev` dan `efektif` di `register.js` (Tugas 1).

> Isi teks di halaman web tidak ikut berubah dari PDF. Untuk memperbarui teksnya, lihat Tugas 4.

## Tugas 3. Menambah dokumen baru (hanya data + PDF)

1. Di `register.js`, **salin satu baris dokumen yang sudah ada** (dari `{` sampai `},`), tempel di bawahnya, lalu ubah
   isinya. Pastikan `"hasContent"` dihapus atau diubah menjadi `false` (belum ada berkas isi).
2. Unggah PDF-nya ke folder `pdf/` dengan nama `ID-dokumen.pdf`.
3. Commit. Dokumen muncul di daftar dengan tombol **Unduh PDF asli**.

## Tugas 4. Menambah / memperbarui isi dokumen lengkap (bisa dicari dan dibaca di web)

Isi dokumen disimpan sebagai berkas `assets/sop-019.js` (format khusus). Cara paling mudah:

1. Kirim PDF-nya ke Claude di chat dan minta: *"tambahkan dokumen ini ke website"* (atau *"perbarui isi SOP-010 dengan revisi baru"*).
2. Claude memberi berkas hasil. Unggah ke GitHub: berkas `assets/sop-019.js` ke folder `assets`, gambar ke `assets/fig`,
   PDF ke `pdf`, lalu Commit. Baris di `register.js` diberi `"hasContent": true`.

Memuat berkas isi **tidak** butuh mengubah `index.html`: website membacanya otomatis dari `register.js`.

## Tugas 5. Menghapus dokumen

Hapus barisnya di `register.js` (dari `{` sampai `},`), lalu Commit. Berkas lain boleh dibiarkan.

## Memeriksa hasil dan mengembalikan bila salah

- **Cek deploy:** buka vercel.com → proyekmu → **Deployments**. Status **Ready** = sukses; **Error** = gagal.
- **Halaman putih / daftar kosong:** hampir pasti ada tanda kutip, koma, atau kurung yang terhapus di `register.js`.
  Perbaiki, atau batalkan perubahan: di GitHub buka **Commits**, pilih commit terakhir, klik **Revert**.
- **Kembali ke versi sebelumnya segera:** di Vercel → Deployments → pilih deployment lama yang baik →
  titik tiga → **Promote to Production** (atau **Instant Rollback**).
- **Perubahan belum tampak:** tekan Ctrl+F5 untuk memuat ulang tanpa cache.

## Catatan

- Selalu edit lewat GitHub (web); jangan mengunggah ulang seluruh paket kecuali untuk pertama kali.
- Unggahan lewat browser GitHub dibatasi ±100 berkas sekali jalan. Unggah folder `assets`, `fig`, dan `pdf` terpisah.
- PDF asli menyatakan bahwa salinan di luar bitrix.mandiricoal.co.id berstatus Dokumen Tidak Terkendali.
  Bila kebijakan perusahaan tidak mengizinkan, hapus folder `pdf` (tombol Unduh PDF lalu memakai cetak ke PDF).
