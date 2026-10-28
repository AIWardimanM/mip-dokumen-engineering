/* Konfigurasi tab "Roster Cuti" (#/cuti). Data dibaca langsung dari tab "Jadwal Cuti Mine Plan".

   Struktur tab yang dibaca:
   - Baris 12 ke bawah = satu baris per tanggal. Kolom A = catatan/agenda, B = tahun, C = bulan, D = tanggal.
   - Tiap orang punya blok 4 kolom: Sch HR, Count1, Actual, Count2. Kolom "kolom" di bawah = kolom pertama blok.
   - Ringkasan per orang di AI3:AO7 (urutan baris harus sama dengan urutan "orang" di bawah).

   Kenapa dua range, bukan A1:AO2000 sekaligus? Google menyamakan jenis data per kolom (angka atau teks).
   Bila baris judul dan baris data dicampur, sebagian sel terbaca kosong. Dengan dua range terpisah,
   semua nilai terbaca utuh.

   CARA 1 (default): spreadsheet dibagikan "Siapa saja yang memiliki link: Dapat melihat".
   CARA 2 (lebih aman, spreadsheet tetap privat): File > Bagikan > Publikasikan ke web > pilih tab
     "Jadwal Cuti Mine Plan" > format CSV. Tempel link-nya di csv.url. Posisi baris dan kolom tetap
     mengikuti range di bawah. */
window.MIP_CUTI={
  sheetId:"10sPTZo-GGXUnlf-fLMq1_R04F6EVKhGFf8dv12wEtLE",
  gid:"1505741401",
  harian:{range:"A12:AC2000"},
  ringkasan:{range:"AI3:AO7"},
  csv:{url:""},
  orang:[
    {nama:"Ardi Nashri S",jabatan:"Superintendent Engineering",kolom:"F"},
    {nama:"Khairani Ritonga",jabatan:"Supervisor Mine Plan",kolom:"J"},
    {nama:"Muh. Wardiman M.",jabatan:"Mine Plan",kolom:"N"},
    {nama:"Jhonyardi",jabatan:"Mine Plan",kolom:"V"},
    {nama:"Tri Nugroho",jabatan:"Mine Plan",kolom:"Z"}
  ],
  /* kolom "jumlah orang on site" di timeline: merah bila di bawah angka ini, kuning bila sama, hijau bila di atas */
  minimalOnSite:3,
  /* arti kode status (kolom Actual). "n" = nama tampil, "d" = keterangan (tampil di bawah legenda timeline). */
  kode:{
    M:{n:"On site"},
    C:{n:"Cuti"},
    CT:{n:"Cuti tahunan"},
    MD:{n:"Dinas luar site",d:"Jadwal dinas ke luar site, tetap terhitung hari kerja (bukan cuti)."},
    I:{n:"Izin",d:"Izin, bisa karena berbagai alasan."}
  }
};
