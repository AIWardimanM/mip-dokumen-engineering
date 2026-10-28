/* Isi halaman tab "Struktur Organisasi MIP" dan "Daftar Email MIP".
   Kedua halaman dirender otomatis dari "data" di bawah (lihat app.js).
   - kontak.data       : { "DIVISI": [ ["Nama","email","Jabatan"], ... ], ... }
                         Jabatan boleh dikosongkan ("") bila tidak ada.
   - kontak.klasifikasi: pengelompokan divisi (Operasional, Support, Head Office).
                         Divisi yang tidak tercantum otomatis masuk "Tanpa klasifikasi".
   - kontak.jabatan    : daftar pilihan filter jabatan.
   - kontak.namaDivisi : nama tampilan divisi (bila tidak ada, dipakai nama aslinya).
   - struktur.data: daftar tab bagan. Tiap unit: {t:"Judul", p:["Nama",...], c:[unit anak]}
       "Vacant"      -> tampil sebagai "Posisi kosong"
       "Nama **"     -> tampil dengan label "Plan promosi"
   Jika "data" dihapus, halaman kembali memakai "isi" (HTML biasa). */
window.MIP_PAGES={
  struktur:{
    judul:"Struktur Organisasi MIP",
    deskripsi:"Bagan Engineering Management dan struktur MIP Site beserta Kantor Pusat.",
    data:{tabs:[
      {id:"eng",label:"Engineering",judul:"Engineering Management",berlaku:"Berlaku 20 September 2025",pdf:"assets/struktur-engineering.pdf",
       catatan:"** Plan promosi.  * Proses promosi.",
       top:{t:"Engineering Dept. Head",p:["Ardi Nashri S"]},
       groups:[{title:"Seksi Engineering",nodes:[
         {t:"Mine Development",p:["Finaldy Hari Mulia"],c:[
           {t:"Project, Road & System",p:["Arif"]},
           {t:"Waste & Water Management Plan",p:["Wildan R"]}]},
         {t:"Mine Plan",p:["Khairani Ritonga"],c:[
           {t:"Shortterm Plan",p:["Joniardi","Tri Nugroho"]},
           {t:"Longterm Plan",p:["Muh. Wardiman M."]}]},
         {t:"Mine Service",p:["Luther Tuntunan"],c:[
           {t:"Output & Open Channel",p:["Kenny T."],c:[
             {t:"Crew",p:["Herman Carles","Dani Irawan","Akbal","Eka Ferdiansyah"]}]},
           {t:"Inpit & Reklamasi",p:["Hendry C"]}]},
         {t:"Mine Survey",p:["Hasanudin","Andhi Triyono **"],c:[
           {t:"General (CPP, Enviro, Civil)",p:["Ambar Waskito S","Vacant"],c:[
             {t:"Ass. Survey General",p:["Vacant"],c:[
               {t:"Instrument & Crew",p:["Muhamad Ridwan H","Alan Abdul Fajar","Ari Indar Jaya","Ridwansyah","Abetman"]}]}]},
           {t:"PIT",p:["Dicky I Parrangan","Vacant"],c:[
             {t:"Ass. Surveyor PIT",p:["Didik Agus Y","Muhammad Aris"],c:[
               {t:"Instrument & Crew",p:["Joni Paliling","Aris Sigit P","Salim","Agus Jamhari","Restudiansya","Tamzir","Vacant"]}]}]},
           {t:"Aero Drone",p:["Bosi Api Rambe"],c:[
             {t:"Ass. Aero Survey",p:["Rifai H"]}]}]}
       ]}]},
      {id:"site",label:"MIP Site dan Kantor Pusat",judul:"Struktur Organisasi MIP Site dan Kantor Pusat",berlaku:"Disahkan 1 Juli 2025",pdf:"assets/struktur-ho-site.pdf",
       catatan:"*act. = pelaksana tugas. Tanggal disahkan diambil dari tanda tangan pada bagan.",
       top:{t:"GM Support / Kepala Teknik Tambang",p:["M. Robert Boro"]},
       groups:[
         {title:"Operasional Site",sub:"Operational Manager: Krishna",nodes:[
           {t:"Engineering Superintendent",p:["Ardi Nashri"],c:[
             {t:"Mine Plan Supervisor",p:["Khairani Ritonga"]},
             {t:"Survey Supervisor",p:["Hasanudin"]},
             {t:"Mine Development Supervisor",p:["Finaldy Hari Mulia"]},
             {t:"Mine Service & Project Supervisor",p:["Luther Tuntunan"]}]},
           {t:"Geology & QC Superintendent",p:["Freddy Leonardo"],c:[
             {t:"Geotechnic & Geohydrology Supervisor",p:["Efraim Alexander"]},
             {t:"Geology Supervisor",p:["Satwika Abhimantra"]},
             {t:"Quality Control Supervisor",p:["Fachriyadin U.T"]}]},
           {t:"Production Superintendent",p:["Vacant"],c:[
             {t:"Production Section A Supervisor",p:["Michael Karel T"]},
             {t:"Production Section B Supervisor",p:["Tony Franky H"]}]},
           {t:"CPP Superintendent",p:["Iwan Harijadi"],c:[
             {t:"CPP Krassi Supervisor",p:["Andhi Triyono","Darjat Gotama"]},
             {t:"CPP Sesayap Supervisor",p:["M Jafar"]},
             {t:"Washing Plant Supervisor",p:["Rusidi"]}]}
         ]},
         {title:"Support",sub:"Support Manager: Rochmad Mujiono",nodes:[
           {t:"GA & WHS Superintendent",p:["Marthen Petrus"],c:[
             {t:"M / E Supervisor",p:["Wilhelmus Y Nikky"]},
             {t:"Construction Supervisor",p:["Christian Samara P"]},
             {t:"General Services Supervisor",p:["Hairil Syahputra"]},
             {t:"Warehouse Supervisor",p:["Budiman"]}]},
           {t:"IT Supervisor",p:["Herdadi Purwalaksana"]},
           {t:"HRD Supervisor",p:["Johanes Suwandi W"]},
           {t:"Community Dev. Supervisor",p:["Aris Setiawan"]}
         ]},
         {title:"K3",sub:"*act. HSE Superintendent: M Hasim Dwi P",nodes:[
           {t:"Safety Supervisor",p:["Didik Setiawan"]},
           {t:"Environment Supervisor",p:["Gilang Prima K"]},
           {t:"Head of Clinic",p:["Qotrunnada Alwi Zubaidah"]}
         ]},
         {title:"Staff KTT",nodes:[
           {t:"Staf Kepala Teknik Tambang",p:["Rochmad Mujiono","Ardi Nashri","Agustini Pardosi","M Hasim Dwi P","Gilang Prima K","Christian Samara P","Heru Rizka","Ersha Amanah"]}
         ]},
         {title:"Kantor Pusat",sub:"Di bawah Board of Director",chips:["Internal Auditor","GM Operasional","Finance","HRD - GA","ITE","Legal","Accounting","Technical & SHE","Marketing","Procurement","EXIM"]}
       ]}
    ]}
  },
  kontak:{
    judul:"Daftar Email MIP",
    deskripsi:"Cari dan salin alamat email PT Mandiri Intiperkasa. Pilih beberapa divisi, jabatan, dan jenis email sekaligus.",
    klasifikasi:{
      "Operasional":["ENGINEERING","MINE PLAN","MINE DEV","MINE SERV","SURVEY","PRODUKSI","QUALITY","CPP","GEOTEK","GEOLOGI"],
      "Support":["COMDEV","HSE","SAFETY","ENVIRO","KLINIK","ITE","HRD","GA SIPIL","GA","WAREHOUSE"],
      "Head Office":["TARAKAN","PROCUREMENT","SAP"]
    },
    jabatan:["Foreman","Supervisor","Departemen Head","Managerial","KTT","Admin"],
    namaDivisi:{"ENGINEERING": "Engineering", "MINE PLAN": "Mine Plan", "MINE DEV": "Mine Development", "MINE SERV": "Mine Service", "SURVEY": "Survey", "PRODUKSI": "Produksi", "QUALITY": "Quality", "CPP": "CPP", "GEOTEK": "Geotek", "GEOLOGI": "Geologi", "COMDEV": "Community Development", "HSE": "HSE", "SAFETY": "Safety", "ENVIRO": "Enviro", "KLINIK": "Klinik", "ITE": "ITE", "HRD": "HRD", "GA SIPIL": "GA Sipil", "GA": "GA", "WAREHOUSE": "Warehouse", "TARAKAN": "Tarakan", "PROCUREMENT": "Procurement", "SAP": "SAP", "DPM": "DPM", "EX KTT / HO": "Ex KTT / HO", "FINANCE": "Finance", "HEAD OFFICE": "Head Office", "KTT": "KTT", "SITE": "Site", "WASHING PLANT": "Washing Plant"},
    data:{
      "COMDEV":[["Aris Setiawan","aris.setiawan@mandirigroup.net","Supervisor"],["Comdev MIP","comdev-mip@mandirigroup.net",""]],
      "CPP":[["Andarias Irianto","andarias.irianto@mandirigroup.net",""],["MIP CPP Andhi Triyono","andhi.triyono@mandirigroup.net","Supervisor"],["MIP CPP Darjat Gotama","darjat.gotama@mandirigroup.net","Supervisor"],["Heldy Try Anjasmara","heldy.tryanjasmara@mandirigroup.net",""],["Iwan Harijadi","iwan.harijadi@mandirigroup.net","Departemen Head"],["Lukas Ampang Allo","lukas.ampangallo@mandirigroup.net",""],["Muhammad Jafar","muhammad.jafar@mandirigroup.net","Supervisor"],["Okto Albert Warouw","okto.albertwarouw@mandirigroup.net",""],["Roni","roni@mandirigroup.net",""]],
      "DPM":[["Rochmad Mujiono","rochmad.mujiono@mandiricoal.co.id","Managerial"]],
      "ENGINEERING":[["Engineering MIP","all.eng@mandirigroup.net",""],["Ardi Nashri","ardi.nashri@mandirigroup.net","Departemen Head"]],
      "ENVIRO":[["Environment MIP","enviro-mip@mandirigroup.net",""],["Eva Dwirizkiyah","eva.dwirizkiyah@mandirigroup.net",""],["Gilang Prima Kusuma","gilang.prima@mandirigroup.net","Supervisor"],["Sakaria","sakaria@mandirigroup.net",""]],
      "EX KTT / HO":[["Robbyboro KTT","robbyboro@mandirigroup.net",""]],
      "FINANCE":[["Dewi Finance","dewi@mandirigroup.net",""]],
      "GA":[["Admin GA","ga-admin@mandirigroup.net","Admin"],["Hairil Syahputra","hairil.syahputra@mandirigroup.net","Supervisor"],["Marthen Petrus","marthen.petrus@mandirigroup.net","Departemen Head"],["Wilhelmus Y. Nikky","wilhelmus@mandirigroup.net","Supervisor"]],
      "GA SIPIL":[["Admin Teknis GA","adminteknis-ga@mandirigroup.net","Admin"],["Christian Samara","christian.samara@mandirigroup.net","Supervisor"]],
      "GEOLOGI":[["Freddy Leonardo Sinurat","freddy.leonardo@mandirigroup.net","Departemen Head"],["MIP GEO Pandu Pangestu","pandu.pangestu@mandirigroup.net",""],["Satwika Abhimantra","geologi-mip@mandirigroup.net","Supervisor"]],
      "GEOTEK":[["Efraim Alexander Sipahelut","alex.geost@mandirigroup.net","Supervisor"],["Bagoes Rachmad Swastiko","bagoes.swastiko@mandirigroup.net",""],["Geotek MIP","geotek-mip@mandirigroup.net",""],["Rinaldi Rizwi Hanifar","rinaldi.rizwi@mandirigroup.net",""]],
      "HEAD OFFICE":[["Andri Himawan S","andri-himawan@mandirigroup.net",""],["Asril Beta","asril.beta@mandiricoal.co.id",""],["Eddy Marlon","eddy.marlon@mandirigroup.net",""],["Gondan Silapurotul Yoka","gondan.survey@mandirigroup.net",""],["Horas Nainggolan","horas.nainggolan@mandirigroup.net",""],["Melissa Rosalin","lissa@mandirigroup.net",""],["Margaretha","margaretha@mandirigroup.net",""],["Mila Sri Meiliyawati","mila@mandirigroup.net",""],["Retno Wijayanti","retno@mandirigroup.net",""],["Yenny Koean","yenny@mandirigroup.net",""]],
      "HRD":[["HRD Site","hrd-site@mandirigroup.net",""],["Johanes Suwandi","johanes.suwandi@mandirigroup.net","Supervisor"],["Mohamad Mundari","mohamad.mundari@mandirigroup.net",""],["Abdul Muid","muid@mandirigroup.net",""],["Siti Damania Putri","putri@mandirigroup.net",""]],
      "HSE":[["Hasim Dwi Prajitno","hasim.dwi@mandirigroup.net","Departemen Head"]],
      "ITE":[["Andika Debi Putra","andika.putra@mandirigroup.net",""],["Annis Syafiqa","annis.syafiqa@mandirigroup.net",""],["Mahful Fauzi","fauzi@mandirigroup.net",""],["Herdadi Purwalaksana","herdadi@mandirigroup.net","Supervisor"],["Hiskia P Pulungan","hiskia.pulungan@mandirigroup.net",""],["Ilham Nuril Huda","ilham.nuril@mandirigroup.net",""],["Melina IT","melina@mandirigroup.net",""],["Rina Sihotang","rina.sihotang@mandirigroup.net",""],["Saefudin","saefudin@mandirigroup.net",""],["Sasmito Handoko","sasmito.handoko@mandirigroup.net",""],["Wayan","wayan@mandirigroup.net",""]],
      "KLINIK":[["Klinik MIP","klinik_mip@mandirigroup.net",""],["Qotrunnada Alwi Zubaidah","qotrunnada@mandirigroup.net",""]],
      "KTT":[["Krishna Blassmara","krishna@mandiricoal.co.id","KTT"],["Krishna Blassmara","krishna@mandirigroup.net","KTT"],["KTT MIP","ktt-mip@mandirigroup.net","KTT"]],
      "MINE DEV":[["Finaldy Hari Mulia","finaldy.hari@mandirigroup.com","Supervisor"],["Finaldy Hari Mulia","finaldy.hari@mandirigroup.net","Supervisor"],["Mine Dev & Mine Service","mindev-minser@mandirigroup.net",""],["MIP MDV M. Rizqi Rafi","muhammad.rizqi@intra.mandiricoal.co.id",""],["MIP MDV Rizqy Rafi","rizqyrafi@gmail.com",""],["Wildan Ramadhan","wildan.ramadhan@mandirigroup.net",""]],
      "MINE PLAN":[["MIP MPE Joniardi","joniardi@mandirigroup.net",""],["Khairani Ritonga","khairani.mineplan@mandirigroup.com","Supervisor"],["MIP MPE Khairani Ritonga","khairani.mineplan@mandirigroup.net","Supervisor"],["Mine Plan MIP","mineplan.mip@mandirigroup.net",""],["Muhammad Wardiman Manan","muhammad.wardiman@mandirigroup.com",""],["MIP MPE Muh Wardiman Manan","muhammad.wardiman@mandirigroup.net",""],["Tri Nugroho","tri.nugroho.three@gmail.com",""],["Tri Nugroho","tri.nugroho@mandirigroup.net",""]],
      "MINE SERV":[["Hendry Christian","hendry.christian@mandirigroup.net",""],["Kenny Tanujaya","kenny.tanujaya@mandirigroup.net",""],["Luther Tuntunan","ltrtuntunan@yahoo.com","Supervisor"],["Luther Tuntunan","luther.tuntunan@mandirigroup.net","Supervisor"]],
      "PROCUREMENT":[["Ari","ari@mandirigroup.net",""],["Eskarina Leonardi","eskarina@mandirigroup.net",""],["Wiedy","wiedy@mandirigroup.net",""]],
      "PRODUKSI":[["Operational MIP","all.opr@mandirigroup.net",""],["Arif Nafi’ah","arif.nafiah@mandirigroup.net",""],["July Rezky Purba","july.rezky@mandirigroup.net",""],["Michael Tandiabang","michael@mandirigroup.com","Supervisor"],["Michael Tandiabang","michael@mandirigroup.net","Supervisor"],["Peridotit Tory","peridotit.tory@mandirigroup.net",""],["Produksi MIP Site","produksi-mip@mandirigroup.net",""],["Raditya Mahardhika","raditya.mahardhika@mandirigroup.net",""],["Roby Prayoga","roby.prayoga@mandirigroup.net",""],["Tedy Mere","tedy.mere@mandirigroup.net",""],["Toni Franky","toni.franky@mandirigroup.net","Supervisor"],["Toni Franky","tony.franky@mandirigroup.net","Supervisor"],["MIP PRD Dian Wahyudi","wahyudidian488@gmail.com",""]],
      "QUALITY":[["MIP QC Aditia Akbar Prawiranegara","aditia.prawiranegara@mandirigroup.net",""],["Fachriyadin Unjung Tari","fachriyadin.ut@mandiricoal.co.id","Supervisor"],["Fachriyadin Unjung Tari","fachriyadin.ut@mandirigroup.net","Supervisor"],["MIP QC Ilham Ramdan","ilham.ramdan@mandirigroup.net",""],["Quality MIP","quality-mip@mandirigroup.net",""]],
      "SAFETY":[["Abdul Rohim","abdul.rohim@mandirigroup.net",""],["Aditya","aditya@mandirigroup.net",""],["Agustini Pardosi","agustini.pardosi@mandirigroup.net",""],["Didik Setyawan","didik.setyawan@mandirigroup.net","Supervisor"],["Tim ERT","ert-mip@mandirigroup.net",""],["Fajar Setiawan","fajar.setiawan@mandirigroup.net",""],["Jepri Kristiawan","jepri.kristiawan@mandirigroup.net",""],["Trainer Operator MIP","miptrainer.operator@mandirigroup.net",""],["RaZlan","razlan@mandirigroup.net",""],["Safety MIP","safety-mip@mandirigroup.net",""],["Safety Trainer","safety-trainer@mandirigroup.net",""],["Syafrudin Rahmat","syafrudin.rahmat@mandirigroup.net",""]],
      "SAP":[["Askar Panji SAP","askar_panji@yahoo.com",""],["Hananto","hananto@mandirigroup.net",""],["Hardi Tonji","hardi_tonji@yahoo.co.id",""],["Henrik","henrik_love89@yahoo.co.id",""],["Ivan Darwin","ivan.darwin.strauss@gmail.com",""],["Restu","restu@mandirigroup.net",""],["Wiwin Sry Adinda Banjarnahor","wiwin.banjarnahor@gmail.com",""]],
      "SITE":[["MIP Site","mip-site@mandirigroup.net",""]],
      "SURVEY":[["Hasanudin","hasanudin.survey@mandirigroup.net","Supervisor"],["Survey MIP","survey-mip@mandirigroup.com",""],["Survey MIP","survey-mip@mandirigroup.net",""]],
      "TARAKAN":[["Ersha Amanah","ersha.amanah@mandirigroup.net",""],["Juwita","juwita@mandirigroup.net",""]],
      "WAREHOUSE":[["Budiman","budiman.whsmip@mandirigroup.net","Supervisor"],["Warehouse MIP","warehouse-mip@mandirigroup.net",""]],
      "WASHING PLANT":[["Dimas Ragil Saputra","dimas.saputra@mandirigroup.net",""],["Rusidi","rusidi@mandirigroup.net","Supervisor"],["Washing Plant","washing.plant@mandirigroup.net",""]]
    }
  }
};
