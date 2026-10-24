/* Konfigurasi tab "Agenda Tim" (#/agenda). Data dibaca langsung dari Google Sheets setiap halaman dibuka.

   CARA 1 (default, paling mudah): spreadsheet dibagikan "Siapa saja yang memiliki link: Dapat melihat".
     sheetId : bagian acak di alamat spreadsheet, antara /d/ dan /edit
     sheet   : nama tab
     range   : blok data. Baris pertama range dianggap judul kolom.
     Urutan kolom di dalam range harus: Tanggal, Hari, Agenda, N, Tipe, Pihak/SORT
     (jadi I:N = Tanggal, Hari, Hari Libur/Agenda, N, Tipe, SORT).

   CARA 2 (lebih aman, spreadsheet tetap privat): di Google Sheets pilih
     File > Bagikan > Publikasikan ke web > pilih tab LIST_AGENDA > format CSV > Publikasikan.
     Salin link-nya ke csv.url di bawah. Hanya tab itu yang terbuka ke publik.
     barisAwal : nomor baris data pertama di sheet (baris judul = 3, jadi data mulai 4)
     kolomAwal : nomor kolom Tanggal (A=1, I=9; untuk blok libur B=2) */
window.MIP_AGENDA={
  sheetId:"10sPTZo-GGXUnlf-fLMq1_R04F6EVKhGFf8dv12wEtLE",
  sheet:"LIST_AGENDA",
  range:"I3:N1001",
  csv:{url:"",barisAwal:4,kolomAwal:9},
  /* hari libur nasional (muncul di kalender). Urutan kolom sama: Tanggal, Hari, Nama libur, N, Tipe, SORT.
     Hapus blok "libur" ini kalau tidak ingin menampilkan hari libur. */
  libur:{range:"B3:G1001",csv:{barisAwal:4,kolomAwal:2}}
};
