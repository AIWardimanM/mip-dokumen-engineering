/* Daftar tautan halaman "Tautan operasional harian" (#/tautan).
   Tambah grup baru atau tautan baru dengan menyalin pola di bawah.
   name  : nama yang tampil (wajib)
   url   : alamat lengkap, harus diawali http:// atau https:// (wajib)
   desc  : keterangan singkat (boleh dikosongkan atau dihapus)
   tampil: false untuk menyembunyikan tautan tanpa menghapusnya (boleh dihapus)
   dari  : "2026-11-01" baru tampil mulai tanggal itu (boleh dihapus)
   sampai: "2026-11-30" berhenti tampil setelah tanggal itu (boleh dihapus) */
window.MIP_LINKS={groups:[
  {title:"Aplikasi perusahaan",items:[
    {name:"PAYDAY",    desc:"Check Payslip",   url:"https://payday.mandiricoal.co.id/login"},
    {name:"OPTIMALS",    desc:"Daily Inspection Report", url:"https://optimals.mandiricoal.co.id"},
    {name:"SISAKTY",    desc:"Hazard Report MIP", url:"https://sisakty.mandiricoal.co.id/dashboard"},
    {name:"SIAGA",    desc:"Report GA MIP", url:"https://siaga.mandiricoal.co.id/dashboard"},
    {name:"CENTRIS",  desc:"Helpdesk IT", url:"https://centris.mandiricoal.co.id/front/helpdesk.public.php"},
    {name:"BITRIX",   desc:"Dokumen Terkendali", url:"https://bitrix.mandiricoal.co.id/~Zn17v"},
    {name:"P2H SISAKTY",   desc:"Cek P2H Report", url:"https://sisakty.mandiricoal.co.id/administrator/p2h/Details"}
  ]}
]};
