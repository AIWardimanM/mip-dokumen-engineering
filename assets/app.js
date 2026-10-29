(function(){
"use strict";
window.MIP_CONTENT=window.MIP_CONTENT||{};
var REG=window.MIP_REGISTER,CON=window.MIP_CONTENT;
var DOCS=REG.docs,main=document.getElementById("main");
var JN={
  SOP:{full:"Standar Operasional Prosedur",c:"var(--sop)",c2:"#E8A317",t:"#EEF0FA"},
  INK:{full:"Instruksi Kerja",c:"var(--ink-c)",c2:"#C8702A",t:"#F1F2F5"},
  STD:{full:"Standar Parameter",c:"var(--std)",c2:"#4FB98A",t:"#E8F5F0"},
  JSA:{full:"Job Safety Analysis",c:"var(--jsa)",c2:"#E30613",t:"#FDF1E6"}
};
var ORDER=["SOP","INK","STD","JSA"];
var MON=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
var S={q:"",jenis:"all",seksi:"all",tahap:"all",only:false};

/* daur tambang: tahap -> dokumen. Untuk dokumen baru, tambahkan id-nya di TMAP
   atau isi field "tahap" langsung di register.js (nilai: plan, svy, road, drain, rec). */
var TAHAP=[
  {k:"plan",n:"Perencanaan",s:"Rencana dan desain",c:"#3F4FC4",i:'<ellipse cx="12" cy="12" rx="9" ry="6.5"/><ellipse cx="12.8" cy="12.4" rx="5" ry="3.3"/><ellipse cx="13.4" cy="12.6" rx="1.6" ry="1"/>'},
  {k:"svy",n:"Pengukuran",s:"Survei dan volume",c:"#0F8B8D",i:'<circle cx="12" cy="6.5" r="3"/><path d="M12 9.5V12M12 12l-5 9M12 12l5 9M12 12v9"/>'},
  {k:"road",n:"Jalan dan Hauling",s:"Jalan dan angkut",c:"#D98200",i:'<path d="M8 21L10.5 3M16 21L13.5 3M12 5.5v2.5M12 11v3M12 17v3"/>'},
  {k:"drain",n:"Penyaliran",s:"Air dan lumpur",c:"#2B7BD6",i:'<path d="M12 3C9 7.5 5.5 11 5.5 15a6.5 6.5 0 0013 0C18.5 11 15 7.5 12 3z"/>'},
  {k:"rec",n:"Reklamasi",s:"Pemulihan lahan",c:"#2E8B3E",i:'<path d="M12 21v-8M12 13c0-4-3-6.5-7-6.5 0 4 3 6.5 7 6.5zM12 15c0-3.2 2.4-5.5 6.5-5.5 0 3.5-2.6 5.5-6.5 5.5z"/>'}
];
var TMAP={
  "MIP-SOP-ENG-002":"plan","MIP-SOP-ENG-005":"plan","MIP-SOP-ENG-007":"plan","MIP-SOP-ENG-008":"plan",
  "MIP-SOP-ENG-001":"svy","MIP-SOP-ENG-003":"svy","MIP-SOP-ENG-004":"svy","MIP-SOP-ENG-015":"svy","MIP-SOP-ENG-018":"svy",
  "MIP-SOP-ENG-009":"road","MIP-SOP-ENG-010":"road","MIP-SOP-ENG-016":"road","MIP-SOP-ENG-017":"road","MIP-SOP-ENG-019":"road",
  "MIP-SOP-ENG-011":"drain","MIP-SOP-ENG-013":"drain","MIP-SOP-ENG-014":"drain",
  "MIP-SOP-ENG-006":"rec","MIP-SOP-ENG-012":"rec",
  "MIP-INK-ENG-001":"plan","MIP-INK-ENG-002":"svy","MIP-INK-ENG-003":"drain","MIP-INK-ENG-004":"road",
  "MIP-INK-ENG-008":"svy","MIP-INK-ENG-009":"svy","MIP-INK-ENG-010":"svy",
  "MIP-STD-ENG-001":"plan","MIP-STD-ENG-002":"plan","MIP-STD-ENG-003":"plan","MIP-STD-ENG-004":"svy",
  "MIP-STD-ENG-005":"plan","MIP-STD-ENG-006":"plan","MIP-STD-ENG-007":"drain"
};

function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var IDSET=null;
function linkify(h){
  if(!IDSET){IDSET={};DOCS.forEach(function(d){IDSET[d.id]=1})}
  h=h.replace(/https?:\/\/[^\s<]+/g,function(u){var t="",m=u.match(/[.,;:)]+$/);if(m){t=m[0];u=u.slice(0,-t.length)}return '<a href="'+u+'" target="_blank" rel="noopener">'+u+"</a>"+t});
  return h.replace(/MIP[\/.](SOP|STD|INK)[\/.]ENG[\/.](\d{3})/g,function(m,a,b){var id="MIP-"+a+"-ENG-"+b;return IDSET[id]?'<a href="#/d/'+id+'">'+m+"</a>":m});
}
function inl(s){return linkify(esc(s).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\*(.+?)\*/g,"<em>$1</em>").replace(/\n/g,"<br>"))}
function secId(b){return /^\d+$/.test(b[1])?b[1]:(b[2]||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function pcls(n){
  if(/^([a-z]\.|\d+\.)$/.test(n))return " l";
  if(/^(\d+\)|[a-z]\.\d+)$/.test(n))return " l l2";
  if(/^\d+(\.\d+)+$/.test(n)){var k=n.split(".").length;return k>=4?" d4":k===3?" d3":""}
  return "";
}
function fmt(iso,short){if(!iso)return "—";var p=iso.split("-"),m=MON[+p[1]-1];return (+p[2])+" "+(short?m.slice(0,3):m)+" "+p[0]}
function strs(x,o){o=o||[];if(typeof x==="string")o.push(x);else if(Array.isArray(x))x.forEach(function(v){strs(v,o)});else if(x&&typeof x==="object")Object.keys(x).forEach(function(k){if(k!=="bg"&&k!=="fg")strs(x[k],o)});return o}
function rx(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}
function hl(txt,toks){if(!toks.length)return esc(txt);var re=new RegExp("("+toks.map(rx).join("|")+")","gi");return txt.split(re).map(function(p,i){return i%2?"<mark>"+esc(p)+"</mark>":esc(p)}).join("")}

/* index */
function buildIndex(){DOCS.forEach(function(d){
  d.c=CON[d.id]||null;d.tahap=d.tahap||TMAP[d.id]||"";
  d.body=d.c?strs(d.c.blocks).join(" ").replace(/\*/g,"").replace(/\s+/g," "):"";
  d.head=(d.no+" "+d.judul+" "+d.seksi+" "+d.jenis+" "+JN[d.jenis].full).toLowerCase();
  d.hay=(d.head+" "+d.body).toLowerCase();
});}
var SEKSI=[];DOCS.forEach(function(d){if(d.seksi&&SEKSI.indexOf(d.seksi)<0)SEKSI.push(d.seksi)});SEKSI.sort();

function toks(){return S.q.toLowerCase().split(/\s+/).filter(Boolean)}
function match(d,t,skipJenis,skipTahap){
  if(!skipJenis&&S.jenis!=="all"&&d.jenis!==S.jenis)return false;
  if(!skipTahap&&S.tahap!=="all"&&d.tahap!==S.tahap)return false;
  if(S.seksi!=="all"&&d.seksi!==S.seksi)return false;
  if(S.only&&!d.c)return false;
  return t.every(function(k){return d.hay.indexOf(k)>=0});
}
function snippet(d,t){
  if(!d.body||!t.length)return "";
  if(t.every(function(k){return d.head.indexOf(k)>=0}))return "";
  var low=d.body.toLowerCase(),i=-1;
  t.forEach(function(k){var j=low.indexOf(k);if(j>=0&&(i<0||j<i))i=j});
  if(i<0)return "";
  var s=Math.max(0,i-60),e=Math.min(d.body.length,i+130);
  return '<p class="snip">'+(s?"… ":"")+hl(d.body.slice(s,e).trim(),t)+(e<d.body.length?" …":"")+"</p>";
}

/* list view */
var ICON_SEARCH='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';
/* topografi: kontur minor/mayor, label RL, jalan hauling spiral, sump. Murni SVG, tanpa aset. */
function r1(p){return (Math.round(p[0]*10)/10)+" "+(Math.round(p[1]*10)/10)}
function hsh(s){var h=7,i;for(i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function topo(o){
  var N=o.n,W=o.w,H=o.h,cx=o.cx,cy=o.cy,rx=o.rx,ry=o.ry,sx=o.sx,sy=o.sy,ev=o.every||5,ph=o.ph||0,sMin=.1,PI2=Math.PI*2;
  function f(a,s){return 1+.10*Math.sin(2*a+ph+s*1.3)+.06*Math.sin(3*a+1.7+ph-s*.9)+.035*Math.sin(5*a+.6+s*2.1)}
  function pt(s,a){var k=Math.pow(1-s,1.25),r=f(a,s);return [cx+sx*k+rx*s*r*Math.cos(a),cy+sy*k+ry*s*r*Math.sin(a)]}
  function mid(a,b){return [(a[0]+b[0])/2,(a[1]+b[1])/2]}
  function ring(s){var P=[],n=60,i,d;for(i=0;i<n;i++)P.push(pt(s,i/n*PI2));
    d="M"+r1(mid(P[n-1],P[0]));for(i=0;i<n;i++)d+="Q"+r1(P[i])+" "+r1(mid(P[i],P[(i+1)%n]));return d+"Z"}
  var minor="",major="",lab="",i,s,sIn=1-(N-1)*(1-sMin)/(N-1);
  for(i=0;i<N;i++){
    s=1-i*(1-sMin)/(N-1);
    if(i%ev===0){
      major+='<path class="tp-M" d="'+ring(s)+'"/>';
      if(o.rl0!=null){
        var a=o.la+i*.07,p=pt(s,a),rot=a*180/Math.PI+90;if(rot>90)rot-=180;if(rot<-90)rot+=180;
        lab+='<text class="tp-l" transform="translate('+r1(p)+') rotate('+Math.round(rot)+')" dy="3.5">RL '+(o.rl0-i*5)+'</text>';
      }
    }else minor+='<path class="tp-m" d="'+ring(s)+'"/>';
  }
  var road="",u,steps=150;
  for(u=0;u<=steps;u++){var q=u/steps;road+=(u?"L":"M")+r1(pt(.97-q*.6,o.ra+q*PI2*1.55))}
  return '<svg class="'+o.cls+'" viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="'+(o.par||"xMidYMid meet")+'" aria-hidden="true" focusable="false">'+
    '<path class="tp-w" d="'+ring(sIn+.02)+'"/>'+minor+major+'<path class="tp-r" d="'+road+'"/>'+lab+'</svg>';
}
var _heroTopo="";
function heroTopo(){return _heroTopo||(_heroTopo=topo({cls:"topo heroTopo",w:640,h:400,n:21,cx:335,cy:200,rx:250,ry:150,sx:-70,sy:28,ph:.4,la:-.85,ra:2.3,rl0:100,par:"xMaxYMid meet"}))}
function docTopo(id){
  var h=hsh(id);
  return topo({cls:"topo docTopo",w:520,h:300,n:16,every:4,cx:300,cy:150,rx:196,ry:110,sx:-34-h%22,sy:8+h%16,ph:(h%628)/100,la:-.9,ra:(hsh(id+"r")%628)/100,rl0:60+(h%5)*10,par:"xMaxYMid meet"});
}
/* siluet jenjang (bench) tampak samping: tepi bawah hero */
function benches(){
  function prof(y0,dy,bm,fc,fl){var p=[[0,y0]],x=130,y=y0,i;p.push([x,y]);
    for(i=0;i<4;i++){x+=fc;y+=dy;p.push([x,y]);x+=bm;p.push([x,y])}
    x+=fl;p.push([x,y]);
    for(i=0;i<3;i++){x+=fc;y-=dy;p.push([x,y]);x+=bm*.8;p.push([x,y])}
    p.push([1200,y]);return p}
  function pts(p){return p.map(function(a){return a[0]+" "+a[1]}).join("L")}
  var back=prof(8,8,74,14,170),front=prof(26,11,64,18,210);
  return '<svg class="benches" viewBox="0 0 1200 80" preserveAspectRatio="none" aria-hidden="true" focusable="false">'+
    '<path class="bb" d="M'+pts(back)+'L1200 80L0 80Z"/><path class="bf" d="M'+pts(front)+'L1200 80L0 80Z"/>'+
    '<path class="bc" d="M'+pts(front)+'"/></svg>';
}

function viewList(){
  document.title="Dokumen SOP dan Standar · Engineering · Mandiri Intiperkasa";
  main.innerHTML=
  '<section class="hero">'+heroTopo()+'<div class="wrap"><span class="eyebrow">Kaidah Pertambangan yang Baik</span><h1>SOP, INK, dan standar Engineering</h1>'+
  '<p>Daftar induk dokumen Departemen Engineering, semua seksi. Dokumen yang isinya sudah dimuat bisa dibaca langsung di sini, dicari per kata, dan diunduh sebagai PDF.</p></div>'+benches()+'</section>'+
  '<div class="wrap"><section class="cycle" aria-labelledby="cyh"><div class="cy-h"><b id="cyh">Daur tambang</b><span>Pilih satu tahap untuk menyaring dokumen</span></div><ol class="cy" id="cy"></ol></section><div class="tools">'+
  '<div class="search" role="search">'+ICON_SEARCH+'<input id="q" type="search" autocomplete="off" aria-label="Cari dokumen" placeholder="Cari nomor, judul, atau isi dokumen (tekan / untuk mulai)"></div>'+
  '<div class="row"><div class="seg" id="tabs" role="group" aria-label="Jenis dokumen"></div></div>'+
  '<div class="row"><span class="lbl">Seksi</span><div class="seg" id="sek" role="group" aria-label="Seksi"></div>'+
  '<label class="chk"><input type="checkbox" id="only"> Hanya yang isinya sudah dimuat</label></div>'+
  '</div><div class="count" id="cnt" aria-live="polite"></div><div id="res"></div></div>';
  var q=document.getElementById("q");q.value=S.q;
  document.getElementById("only").checked=S.only;
  q.addEventListener("input",function(){S.q=q.value;update()});
  document.getElementById("only").addEventListener("change",function(e){S.only=e.target.checked;update()});
  document.getElementById("tabs").addEventListener("click",function(e){var b=e.target.closest("[data-j]");if(b){S.jenis=b.dataset.j;update()}});
  document.getElementById("sek").addEventListener("click",function(e){var b=e.target.closest("[data-s]");if(b){S.seksi=b.dataset.s;update()}});
  document.getElementById("cy").addEventListener("click",function(e){var b=e.target.closest("[data-t]");if(b){S.tahap=S.tahap===b.dataset.t?"all":b.dataset.t;update()}});
  document.getElementById("res").addEventListener("click",function(e){
    if(e.target.closest("[data-reset]")){S.q="";S.jenis="all";S.seksi="all";S.tahap="all";S.only=false;q.value="";document.getElementById("only").checked=false;update();return}
    var tr=e.target.closest("tr[data-id]");if(tr&&!e.target.closest("a"))location.hash="#/d/"+tr.dataset.id;
  });
  update();
}
function update(){
  var t=toks(),i,h="";
  var tabs=document.getElementById("tabs"),cnt={all:0};
  ORDER.forEach(function(j){cnt[j]=0});
  DOCS.forEach(function(d){if(match(d,t,true)){cnt[d.jenis]++;cnt.all++}});
  h="";["all"].concat(ORDER).forEach(function(j){
    h+='<button class="chip" type="button" data-j="'+j+'" aria-pressed="'+(S.jenis===j)+'">'+(j==="all"?"Semua":j)+'<span class="n">'+cnt[j]+"</span></button>"});
  tabs.innerHTML=h;
  h='<button class="chip" type="button" data-s="all" aria-pressed="'+(S.seksi==="all")+'">Semua</button>';
  SEKSI.forEach(function(s){h+='<button class="chip" type="button" data-s="'+esc(s)+'" aria-pressed="'+(S.seksi===s)+'">'+esc(s)+"</button>"});
  document.getElementById("sek").innerHTML=h;
  var tc={};TAHAP.forEach(function(x){tc[x.k]=0});DOCS.forEach(function(d){if(d.tahap&&match(d,t,false,true))tc[d.tahap]++});
  h="";TAHAP.forEach(function(x,n){h+='<li><button class="cy-b" type="button" data-t="'+x.k+'" style="--t:'+x.c+'" aria-pressed="'+(S.tahap===x.k)+'">'+
    '<span class="cy-n">0'+(n+1)+'</span><span class="cy-c">'+tc[x.k]+' dok.</span>'+
    '<span class="cy-i"><svg viewBox="0 0 24 24" aria-hidden="true">'+x.i+'</svg></span><span class="cy-l">'+x.n+'<small>'+x.s+'</small></span></button></li>'});
  document.getElementById("cy").innerHTML=h;

  var list=DOCS.filter(function(d){return match(d,t)});
  document.getElementById("cnt").textContent="Menampilkan "+list.length+" dari "+DOCS.length+" dokumen";
  var res=document.getElementById("res");
  if(!list.length){
    res.innerHTML='<div class="empty"><b>Tidak ada dokumen yang cocok</b>Coba kata kunci lain, atau tampilkan semua jenis, seksi, dan tahap.<br><button class="btn" type="button" data-reset>Hapus pencarian dan filter</button></div>';return;
  }
  h='<table class="reg"><thead><tr><th scope="col">Nomor</th><th scope="col">Judul</th><th scope="col">Seksi</th><th scope="col">Berlaku</th><th scope="col">Rev</th></tr></thead><tbody>';
  var last="";
  list.forEach(function(d){
    if(S.jenis==="all"&&d.jenis!==last){last=d.jenis;var n=list.filter(function(x){return x.jenis===last}).length;
      h+='<tr class="gh" style="--c:'+JN[last].c+'"><td colspan="5">'+esc(JN[last].full)+'<span>'+n+" dokumen</span></td></tr>"}
    var c=JN[d.jenis].c;
    h+='<tr class="r" data-id="'+d.id+'" style="--c:'+c+'"><td class="no">'+hl(d.pending?d.no:d.no,t)+"</td>"+
    '<td class="ti"><a href="#/d/'+d.id+'">'+hl(d.judul,t)+"</a>"+
    (d.c?'<span class="badge">Isi tersedia</span>':d.pending?'<span class="badge mute">Belum bernomor</span>':"")+
    snippet(d,t)+"</td>"+
    '<td class="se">'+esc(d.seksi)+'</td><td class="ef">'+fmt(d.efektif,true)+'</td><td class="rv">'+esc(d.rev||"—")+"</td></tr>";
  });
  res.innerHTML=h+"</tbody></table>";
}

/* detail blocks */
function list(items){var h="<ul>";for(var i=0;i<items.length;i++){var it=items[i];if(Array.isArray(it))continue;h+="<li>"+inl(it);if(Array.isArray(items[i+1]))h+=list(items[i+1]);h+="</li>"}return h+"</ul>"}
function cell(c){
  if(typeof c==="string")return "<td>"+inl(c)+"</td>";
  var st=c.bg?' style="background:'+c.bg+";color:"+(c.fg||"#fff")+'"':"";
  return '<td class="'+(c.bg?"cd":"")+'"'+(c.c?' colspan="'+c.c+'"':"")+st+">"+inl(c.x)+"</td>";
}
function table(b){
  var cap=b[1],head=b[2],rows=b[3],o=b[4]||{};
  var h='<div class="tw">'+(cap?'<div class="cap">'+inl(cap)+"</div>":"")+'<div class="sc"><table class="t'+(head.length===2?" kv":"")+(o.cls?" "+o.cls:"")+'"><thead><tr>'+
    head.map(function(x){return '<th scope="col">'+inl(x)+"</th>"}).join("")+"</tr></thead><tbody>";
  rows.forEach(function(r){
    if(!Array.isArray(r))h+='<tr class="g">'+(r.n?"<td>"+esc(r.n)+'</td><td colspan="'+(head.length-1)+'">':'<td colspan="'+head.length+'">')+inl(r.g)+"</td></tr>";
    else h+="<tr>"+r.map(cell).join("")+"</tr>";
  });
  return h+"</tbody></table></div>"+(o.note?'<p class="tnote">'+inl(o.note)+"</p>":"")+"</div>";
}
function block(b){
  switch(b[0]){
    case "h":{var id=secId(b);return '<h2 id="s-'+id+'" data-sec="s-'+id+'"><span class="n">'+(/^\d+$/.test(b[1])?esc(b[1]):"")+"</span><span>"+inl(b[2])+"</span></h2>"}
    case "h3":return '<h3><span class="n">'+esc(b[1])+"</span><span>"+inl(b[2])+"</span></h3>";
    case "p":{var n=b[1];if(!n)return '<p class="pl">'+inl(b[2])+"</p>";
      return '<div class="pn'+pcls(n)+'"'+(b[3]?' id="s-'+n+'" data-sec="s-'+n+'"':"")+'><span class="n">'+esc(n)+"</span><p>"+inl(b[2])+"</p></div>"}
    case "h4":return '<h4 class="h4"><span class="n">'+esc(b[1])+"</span><span>"+inl(b[2])+"</span></h4>";
    case "img":return '<figure class="fig"><img src="'+esc(b[1])+'" alt="'+esc(b[2])+'" loading="lazy" onerror="this.parentNode.classList.add(\'miss\')"><figcaption>'+(b[3]?esc(b[3])+" ":"")+'<span class="alt">'+esc(b[2])+' <em>(Gambar tidak ikut dimuat di salinan ini; lihat PDF asli.)</em></span></figcaption></figure>';
    case "sub":return '<h4 class="sub">'+inl(b[1])+"</h4>";
    case "ul":return list(b[1]);
    case "tbl":return table(b);
    case "eq":return '<div class="eq">'+esc(b[1])+"</div>";
    case "sum":return '<div class="sum"><div class="st">'+esc(b[1])+"</div><dl>"+b[2].map(function(r){return "<dt>"+esc(r[0])+"</dt><dd>"+esc(r[1])+"</dd>"}).join("")+"</dl></div>";
    case "tl":return '<div class="tlw"><div class="cap">'+inl(b[1])+'</div><div class="tl">'+b[2].map(function(s){
      return '<div class="s'+(s[2]?" a":"")+'"><div class="lb">'+esc(s[0])+'</div><div class="bar">'+(s[2]?"Actual":"")+"</div>"+(s[1]?'<div class="mk"><span aria-hidden="true">↑</span> '+esc(s[1])+"</div>":"")+"</div>"}).join("")+"</div></div>";
    case "flow":{
      var row=function(a,cls){return a.map(function(t,i){return (i?'<span class="ar" aria-hidden="true">→</span>':"")+'<div class="b '+((cls&&cls[i])||"")+'">'+esc(t)+"</div>"}).join("")};
      return '<figure class="flow"><div class="r">'+row(b[1])+'</div><div class="lab">Jalur di luar jadwal</div><div class="r">'+row(b[2],["bad","ok"])+"</div><figcaption>"+esc(b[3])+"</figcaption></figure>"}
  }
  return "";
}
function tocOf(blocks){
  var t=[];blocks.forEach(function(b){
    if(b[0]==="h"){t.push({id:"s-"+secId(b),l:(/^\d+$/.test(b[1])?b[1]+". ":"")+b[2],sb:false})}
    else if(b[0]==="p"&&b[3])t.push({id:"s-"+b[1],l:b[1]+" "+b[3],sb:true});
  });return t;
}
function front(c){
  var a='<div><h2>Pengesahan</h2><div class="sc"><table><thead><tr><th scope="col">Peran</th><th scope="col">Jabatan dan nama</th><th scope="col">Tanggal</th></tr></thead><tbody>'+
    c.approval.map(function(r){return "<tr><td>"+esc(r[0])+"</td><td><b>"+esc(r[1])+"</b>"+esc(r[2])+"</td><td>"+esc(r[3])+"</td></tr>"}).join("")+"</tbody></table></div></div>";
  var b='<div><h2>Catatan perubahan</h2><div class="sc"><table><thead><tr><th scope="col">Rev</th><th scope="col">Halaman</th><th scope="col">Bagian yang direvisi</th><th scope="col">Disetujui / tanggal</th></tr></thead><tbody>'+
    (c.history&&c.history.length?c.history.map(function(r){return "<tr><td>"+esc(r[0])+"</td><td>"+esc(r[1])+"</td><td>"+esc(r[2])+"</td><td>"+(r[3]?"<b>"+esc(r[3])+"</b>"+esc(r[4]):"")+"</td></tr>"}).join(""):'<tr><td colspan="4">Belum ada catatan perubahan (revisi awal).</td></tr>')+"</tbody></table></div></div>";
  return '<section class="front" aria-label="Pengesahan dan catatan perubahan">'+a+b+"</section>";
}
var ICON_DL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5M5 20h14"/></svg>';
var ICON_EXT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';

function viewDetail(id){
  var d=DOCS.filter(function(x){return x.id===id})[0];
  if(!d){main.innerHTML='<div class="wrap" style="padding:48px 24px"><div class="empty"><b>Dokumen tidak ditemukan</b><a class="btn" href="#/dokumen">Kembali ke daftar</a></div></div>';return}
  var c=d.c,jn=JN[d.jenis];
  document.title=d.no+" "+d.judul+" · Mandiri Intiperkasa";
  var meta='<div><dt>Revisi</dt><dd>'+esc(d.rev||"—")+'</dd></div><div><dt>Berlaku</dt><dd>'+fmt(d.efektif)+'</dd></div>'+(d.tglDok&&d.tglDok!==d.efektif?'<div><dt>Tanggal dokumen</dt><dd>'+fmt(d.tglDok)+"</dd></div>":"")+'<div><dt>Seksi</dt><dd>ENG – '+esc(d.seksi)+"</dd></div>"+(d.pages?'<div><dt>Halaman</dt><dd>'+d.pages+"</dd></div>":"");
  var parent="";
  if(c&&c.parent){var p=DOCS.filter(function(x){return x.id===c.parent})[0];if(p)parent='<p class="parent">Bagian dari <a href="#/d/'+p.id+'">'+esc(p.no)+" "+esc(p.judul)+"</a></p>"}
  var acts='';
  if(c)acts+='<a class="btn primary" id="pdf" href="#" role="button">'+ICON_DL+"Unduh PDF</a>";
  else acts+='<a class="btn primary" id="pdf0" href="#" hidden>'+ICON_DL+"Unduh PDF asli</a>";
  if(d.link)acts+='<a class="btn" href="'+esc(d.link)+'" target="_blank" rel="noopener">'+ICON_EXT+"Buka sumber</a>";
  var h='<div class="dhead" style="--c:'+jn.c+';--c2:'+jn.c2+';--tint:'+jn.t+'">'+docTopo(d.id)+'<div class="wrap"><a class="back" href="#/dokumen">← Semua dokumen</a>'+
    '<div class="dno"><span class="tag">'+esc(d.jenis)+"</span>"+esc(d.no)+"</div><h1>"+esc(d.judul)+"</h1>"+parent+
    '<dl class="meta">'+meta+"</dl>"+(acts?'<div class="actions">'+acts+"</div>":"")+'<p class="hint" id="hint"></p>'+
    '<div class="print-note">Salinan cetak dari website. Dokumen yang dicetak atau disimpan di luar bitrix.mandiricoal.co.id berstatus Dokumen Tidak Terkendali.</div></div></div>';
  if(!c){
    h+='<div class="wrap" style="padding-top:32px;padding-bottom:48px"><div class="nocontent" style="--c:'+jn.c+'"><h2>Isi dokumen belum dimuat</h2><p>'+
      (d.pending?"Dokumen ini belum memiliki nomor di daftar induk. ":"")+"Untuk saat ini, rujuk dokumen terkendali di Bitrix"+(d.link?" atau buka tautan sumber di atas.":".")+
      '</p><a class="btn" href="https://bitrix.mandiricoal.co.id" target="_blank" rel="noopener">Buka Bitrix</a></div></div>';
    main.innerHTML=h;
    fetch("pdf/"+d.id+".pdf",{method:"HEAD"}).then(function(r){if(r.ok&&/pdf/i.test(r.headers.get("content-type")||"")){var a=document.getElementById("pdf0");if(a){a.href="pdf/"+d.id+".pdf";a.setAttribute("download",d.id+".pdf");a.hidden=false}}}).catch(function(){});
    return;
  }
  var toc=tocOf(c.blocks);
  h+='<div class="wrap body"><nav class="toc" aria-label="Daftar isi"><h2>Daftar isi</h2><ol>'+
    toc.map(function(x){return '<li class="'+(x.sb?"sb":"")+'"><a href="#/d/'+d.id+'" data-t="'+x.id+'">'+esc(x.l)+"</a></li>"}).join("")+
    '</ol></nav><article><div class="doc-top">'+
    (d.listRev&&d.listRev!==d.rev?'<p class="listnote">Daftar induk (diperbarui '+fmt(REG.updated)+") masih mencatat Rev "+esc(d.listRev)+", berlaku "+fmt(d.listEfektif)+". Halaman ini mengikuti dokumen PDF terbaru.</p>":"")+
    front(c)+'</div><div class="doc">'+c.blocks.map(block).join("")+"</div></article></div>";
  main.innerHTML=h;
  setupToc();setupPdf(d);
}
function setupToc(){
  var links=[].slice.call(document.querySelectorAll(".toc a"));
  main.querySelector(".toc").addEventListener("click",function(e){
    var a=e.target.closest("a[data-t]");if(!a)return;e.preventDefault();
    var el=document.getElementById(a.dataset.t);if(el)el.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"start"});
  });
  if(!("IntersectionObserver" in window))return;
  var secs=[].slice.call(document.querySelectorAll("[data-sec]"));
  var io=new IntersectionObserver(function(es){
    es.forEach(function(en){if(en.isIntersecting){links.forEach(function(l){l.removeAttribute("aria-current")});
      var l=links.filter(function(x){return x.dataset.t===en.target.dataset.sec})[0];if(l)l.setAttribute("aria-current","true")}});
  },{rootMargin:"-72px 0px -70% 0px"});
  secs.forEach(function(s){io.observe(s)});
}
function setupPdf(d){
  var btn=document.getElementById("pdf"),hint=document.getElementById("hint");if(!btn)return;
  var url="pdf/"+d.id+".pdf",file=false;
  hint.textContent="PDF dibuat dari halaman ini lewat dialog cetak peramban. Pilih “Simpan sebagai PDF”.";
  fetch(url,{method:"HEAD"}).then(function(r){
    if(r.ok&&/pdf/i.test(r.headers.get("content-type")||"")){file=true;btn.href=url;btn.setAttribute("download",d.id+".pdf");hint.textContent="Unduhan memakai berkas PDF asli yang bertanda tangan."}
  }).catch(function(){});
  btn.addEventListener("click",function(e){
    if(file)return;e.preventDefault();
    var old=document.title;document.title=d.no.replace(/\//g,"-")+" Rev "+d.rev;
    var back=function(){document.title=old;window.removeEventListener("afterprint",back)};
    window.addEventListener("afterprint",back);window.print();
  });
}

/* halaman tautan operasional */
var _lt="";
function linkTopo(){return _lt||(_lt=topo({cls:"topo heroTopo",w:640,h:400,n:21,cx:335,cy:200,rx:250,ry:150,sx:-60,sy:-34,ph:2.1,la:-1.1,ra:.7,rl0:100,par:"xMaxYMid meet"}))}
function viewLinks(){
  document.title="Tautan Operasional · Mandiri Intiperkasa";
  var G=((window.MIP_LINKS&&window.MIP_LINKS.groups)||[]).slice(),pal=TAHAP.map(function(x){return x.c}),k=0,h;
  if(REG.folder)G.push({title:"Dokumen Engineering",items:[{name:"Folder Drive",desc:"Berkas sumber daftar induk",url:REG.folder}]});
  h='<section class="hero">'+linkTopo()+'<div class="wrap"><span class="eyebrow">Akses cepat</span><h1>Tautan operasional harian</h1>'+
    '<p>Aplikasi dan situs yang sering dipakai Departemen Engineering. Semua tautan terbuka di tab baru.</p></div>'+benches()+'</section><div class="wrap lk">';
  G.forEach(function(g){
    var items=(g.items||[]).filter(function(i){return i&&/^https?:\/\//i.test(i.url||"")});if(!items.length)return;
    h+='<section class="lg"><h2>'+esc(g.title||"Tautan")+'<span>'+items.length+' tautan</span></h2><ul class="lc">';
    items.forEach(function(i){
      var host="";try{host=new URL(i.url).hostname}catch(e){}
      h+='<li><a class="lcard" href="'+esc(i.url)+'" target="_blank" rel="noopener noreferrer" style="--t:'+pal[k++%pal.length]+'">'+
        '<span class="lk-n">'+esc(i.name)+'</span>'+ICON_EXT+(i.desc?'<span class="lk-d">'+esc(i.desc)+'</span>':'')+'<span class="lk-h">'+esc(host)+'</span></a></li>';
    });
    h+='</ul></section>';
  });
  if(!k)h+='<div class="empty"><b>Belum ada tautan</b>Tambahkan tautan di assets/links.js.</div>';
  main.innerHTML=h+'</div>';
}

/* halaman tab: struktur organisasi dan kontak email (isi diatur di assets/halaman.js) */
var PGDEF={
  struktur:{judul:"Struktur Organisasi MIP",eyebrow:"Organisasi",deskripsi:"Bagan struktur organisasi PT Mandiri Intiperkasa."},
  kontak:{judul:"Daftar Email MIP",eyebrow:"Kontak",deskripsi:"Daftar kontak email PT Mandiri Intiperkasa."}
};
var _pt={};
function pageTopo(k){return _pt[k]||(_pt[k]=topo({cls:"topo heroTopo",w:640,h:400,n:21,cx:335,cy:200,rx:250,ry:150,sx:-64,sy:20,ph:(hsh(k)%628)/100,la:-.95,ra:(hsh(k+"r")%628)/100,rl0:100,par:"xMaxYMid meet"}))}
/* tab Daftar Email: pencarian + filter divisi + salin */
var EK={q:"",div:{},jab:{},jen:{},off:{}};
function initials(n){var p=n.replace(/[^A-Za-z ]/g," ").trim().split(/\s+/);return ((p[0]||"?").charAt(0)+(p.length>1?p[p.length-1].charAt(0):"")).toUpperCase()}
function copyText(s,btn){
  var o=btn.textContent;
  function done(){btn.textContent="Tersalin";btn.classList.add("ok");setTimeout(function(){btn.textContent=o;btn.classList.remove("ok")},1400)}
  function fb(){var a=document.createElement("textarea");a.value=s;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();try{document.execCommand("copy");done()}catch(e){}document.body.removeChild(a)}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(s).then(done,fb);else fb();
}
function viewKontak(P,box){
  var D=P.data||{},KLC=P.klasifikasi||{},KLN=Object.keys(KLC),ND=P.namaDivisi||{},JB=P.jabatan||[];
  var order=[],dk={};
  KLN.forEach(function(k,ki){(KLC[k]||[]).forEach(function(d){if(D[d]&&order.indexOf(d)<0){order.push(d);dk[d]=ki}})});
  var others=Object.keys(D).filter(function(d){return order.indexOf(d)<0});
  others.forEach(function(d){order.push(d)});
  var rows=[];
  order.forEach(function(d){(D[d]||[]).forEach(function(r){rows.push({id:rows.length,n:r[0],e:r[1],d:d,dn:ND[d]||d,ki:dk[d]!=null?dk[d]:-1,j:r[2]||"",p:/@(gmail|yahoo)\./i.test(r[1])?"Pribadi":"Perusahaan"})})});
  function has(o){return Object.keys(o).length>0}
  function dname(d){return ND[d]||d}
  function tokens(){return EK.q.toLowerCase().split(/\s+/).filter(Boolean)}
  function ok(r,skip,t){
    if(skip!=="div"&&has(EK.div)&&!EK.div[r.d])return false;
    if(skip!=="jab"&&has(EK.jab)&&!EK.jab[r.j||"(kosong)"])return false;
    if(skip!=="jen"&&has(EK.jen)&&!EK.jen[r.p])return false;
    if(t.length){var s=(r.n+" "+r.e+" "+r.dn+" "+(r.ki>=0?KLN[r.ki]:"")+" "+r.j).toLowerCase();if(!t.every(function(k){return s.indexOf(k)>=0}))return false}
    return true;
  }
  function cb(kind,val,label,n,cls){return '<label class="ek-cb'+(cls||"")+'"><input type="checkbox" data-k="'+kind+'" data-v="'+esc(val)+'"'+(EK[kind][val]?" checked":"")+'><span class="ek-bx"></span><span class="ek-tx">'+esc(label)+'</span><span class="ek-n">'+n+'</span></label>'}
  box.innerHTML='<div class="ek"><button class="btn ek-ft" type="button" id="ekft" aria-expanded="false" aria-controls="ekf">Filter<span class="ek-n" id="ekfn"></span></button>'+
    '<div class="ek-lay"><aside class="ek-f" id="ekf" aria-label="Filter email"></aside><section class="ek-r"><div class="search" role="search">'+ICON_SEARCH+
    '<input id="q" type="search" autocomplete="off" aria-label="Cari nama, email, divisi, atau jabatan" placeholder="Cari nama, email, divisi, atau jabatan (tekan / untuk mulai)"></div><div id="ekr"></div></section></div></div>';
  var q=document.getElementById("q"),fe=document.getElementById("ekf"),re=document.getElementById("ekr");
  q.value=EK.q;
  function focusSel(el){
    if(!el||!el.dataset)return "";
    if(el.dataset.k)return 'input[data-k="'+el.dataset.k+'"][data-v="'+(window.CSS&&CSS.escape?CSS.escape(el.dataset.v):el.dataset.v)+'"]';
    if(el.dataset.grp)return 'input[data-grp="'+el.dataset.grp+'"]';
    if(el.dataset.row)return 'input[data-row="'+el.dataset.row+'"]';
    if(el.hasAttribute("data-all"))return "input[data-all]";
    return "";
  }
  function draw(){
    var t=tokens(),fs=focusSel(document.activeElement),st=fe.scrollTop,i;
    var list=rows.filter(function(r){return ok(r,"",t)});
    var chosen=list.filter(function(r){return !EK.off[r.id]});
    function cnt(skip,f){return rows.filter(function(r){return f(r)&&ok(r,skip,t)}).length}
    var h='<div class="ek-fh"><b>Filter</b><button type="button" class="ek-rs" data-reset>Reset</button></div><section><h3>Divisi<span>pilih satu atau lebih</span></h3>';
    KLN.forEach(function(k,ki){
      var ds=(KLC[k]||[]).filter(function(d){return D[d]}),on=ds.filter(function(d){return EK.div[d]}).length,tot=cnt("div",function(r){return r.ki===ki});
      h+='<div class="ek-g"><label class="ek-cb grp k'+ki+'"><input type="checkbox" data-grp="'+ki+'"'+(on===ds.length&&ds.length?" checked":"")+(on&&on<ds.length?' data-ind="1"':"")+'><span class="ek-bx"></span><span class="ek-tx">'+esc(k)+'</span><span class="ek-n">'+tot+'</span></label><div class="ek-sub">'+
        ds.map(function(d){return cb("div",d,dname(d),cnt("div",function(r){return r.d===d}))}).join("")+'</div></div>';
    });
    if(others.length)h+='<div class="ek-g"><div class="ek-cb grp ot"><span class="ek-tx">Tanpa klasifikasi</span></div><div class="ek-sub">'+others.map(function(d){return cb("div",d,dname(d),cnt("div",function(r){return r.d===d}))}).join("")+'</div></div>';
    h+='</section><section><h3>Jabatan</h3>'+JB.map(function(j){return cb("jab",j,j,cnt("jab",function(r){return r.j===j}))}).join("")+cb("jab","(kosong)","Tanpa jabatan",cnt("jab",function(r){return !r.j}))+'</section>'+
      '<section><h3>Jenis email</h3>'+cb("jen","Perusahaan","Email perusahaan",cnt("jen",function(r){return r.p==="Perusahaan"}))+cb("jen","Pribadi","Email pribadi (Gmail/Yahoo)",cnt("jen",function(r){return r.p==="Pribadi"}))+'</section>';
    fe.innerHTML=h;fe.scrollTop=st;
    Array.prototype.forEach.call(fe.querySelectorAll("input[data-ind]"),function(x){x.indeterminate=true});
    var nf=Object.keys(EK.div).length+Object.keys(EK.jab).length+Object.keys(EK.jen).length;
    document.getElementById("ekfn").textContent=nf?String(nf):"";document.getElementById("ekfn").hidden=!nf;
    /* label filter aktif */
    var chips="";
    KLN.forEach(function(k,ki){var ds=(KLC[k]||[]).filter(function(d){return D[d]});if(ds.length&&ds.every(function(d){return EK.div[d]}))chips+='<span class="ek-chip k'+ki+'">'+esc(k)+'<button type="button" data-x="grp:'+ki+'" aria-label="Hapus filter '+esc(k)+'">×</button></span>'});
    Object.keys(EK.div).forEach(function(d){var ki=dk[d];if(ki!=null&&(KLC[KLN[ki]]||[]).filter(function(x){return D[x]}).every(function(x){return EK.div[x]}))return;chips+='<span class="ek-chip">'+esc(dname(d))+'<button type="button" data-x="div:'+esc(d)+'" aria-label="Hapus filter '+esc(dname(d))+'">×</button></span>'});
    Object.keys(EK.jab).forEach(function(j){chips+='<span class="ek-chip jb">'+esc(j==="(kosong)"?"Tanpa jabatan":j)+'<button type="button" data-x="jab:'+esc(j)+'" aria-label="Hapus filter '+esc(j)+'">×</button></span>'});
    Object.keys(EK.jen).forEach(function(j){chips+='<span class="ek-chip jn">'+esc(j)+'<button type="button" data-x="jen:'+esc(j)+'" aria-label="Hapus filter '+esc(j)+'">×</button></span>'});
    var out='<div class="ek-chips">'+(chips||'<span class="ek-none">Belum ada filter aktif. Menampilkan semua email.</span>')+'</div>'+
      '<div class="ek-bar"><div class="count" aria-live="polite">'+list.length+' dari '+rows.length+' email cocok · <b>'+chosen.length+'</b> dipilih untuk disalin</div><div class="ek-btns"><button class="btn pri" type="button" id="ekcp"'+(chosen.length?"":" disabled")+'>Salin '+chosen.length+' email</button><button class="btn" type="button" id="ekcn"'+(chosen.length?"":" disabled")+'>Salin nama + email</button></div></div>';
    if(!list.length)out+='<div class="empty"><b>Tidak ada email yang cocok</b>Coba kata kunci lain atau kurangi filter.<br><button class="btn" type="button" data-reset>Hapus pencarian dan filter</button></div>';
    else{
      out+='<div class="ek-tb"><table><thead><tr><th class="ek-ck"><label class="ek-cb one"><input type="checkbox" data-all aria-label="Pilih semua yang tampil"'+(chosen.length===list.length?" checked":"")+'><span class="ek-bx"></span></label></th><th>Nama</th><th>Email</th><th>Divisi</th><th>Jabatan</th></tr></thead><tbody>';
      list.forEach(function(r){var on=!EK.off[r.id];
        out+='<tr'+(on?"":' class="off"')+'><td class="ek-ck"><label class="ek-cb one"><input type="checkbox" data-row="'+r.id+'" aria-label="Pilih '+esc(r.e)+'"'+(on?" checked":"")+'><span class="ek-bx"></span></label></td>'+
          '<td class="ek-nm">'+hl(r.n,t)+'</td><td class="ek-em"><a href="mailto:'+esc(r.e)+'" title="'+esc(r.e)+'">'+hl(r.e,t)+'</a>'+(r.p==="Pribadi"?'<em>pribadi</em>':"")+'</td>'+
          '<td><div class="ek-dv">'+hl(r.dn,t)+'</div>'+(r.ki>=0?'<span class="ek-kb k'+r.ki+'">'+esc(KLN[r.ki])+'</span>':'<span class="ek-nil">tanpa klasifikasi</span>')+'</td>'+
          '<td>'+(r.j?'<span class="ek-jb">'+hl(r.j,t)+'</span>':'<span class="ek-nil">—</span>')+'</td></tr>'});
      out+='</tbody></table></div>';
    }
    re.innerHTML=out;
    if(fs){var f=box.querySelector(fs);if(f&&f.focus)f.focus({preventScroll:true})}
    return {list:list,chosen:chosen};
  }
  var cur=draw();
  function redraw(){cur=draw()}
  q.addEventListener("input",function(){EK.q=q.value;redraw()});
  box.addEventListener("change",function(e){
    var el=e.target;
    if(el.dataset.k){if(el.checked)EK[el.dataset.k][el.dataset.v]=1;else delete EK[el.dataset.k][el.dataset.v];redraw()}
    else if(el.dataset.grp!=null&&el.dataset.grp!==""){var ds=(KLC[KLN[+el.dataset.grp]]||[]).filter(function(d){return D[d]});ds.forEach(function(d){if(el.checked)EK.div[d]=1;else delete EK.div[d]});redraw()}
    else if(el.dataset.row!=null&&el.dataset.row!==""){if(el.checked)delete EK.off[el.dataset.row];else EK.off[el.dataset.row]=1;redraw()}
    else if(el.hasAttribute("data-all")){cur.list.forEach(function(r){if(el.checked)delete EK.off[r.id];else EK.off[r.id]=1});redraw()}
  });
  box.addEventListener("click",function(e){
    var b=e.target.closest("[data-x]");
    if(b){var p=b.dataset.x.split(":"),v=p.slice(1).join(":");
      if(p[0]==="grp")(KLC[KLN[+v]]||[]).forEach(function(d){delete EK.div[d]});else delete EK[p[0]][v];
      redraw();return}
    if(e.target.closest("[data-reset]")){EK.q="";EK.div={};EK.jab={};EK.jen={};EK.off={};q.value="";redraw();return}
    b=e.target.closest("#ekft");if(b){var o=fe.classList.toggle("open");b.setAttribute("aria-expanded",o?"true":"false");return}
    b=e.target.closest("#ekcp");if(b){var u=[];cur.chosen.forEach(function(r){if(u.indexOf(r.e)<0)u.push(r.e)});copyText(u.join("; "),b);return}
    b=e.target.closest("#ekcn");if(b){var seen={},v2=[];cur.chosen.forEach(function(r){var k=r.n+"|"+r.e;if(!seen[k]){seen[k]=1;v2.push(r.n+" <"+r.e+">")}});copyText(v2.join("; "),b)}
  });
}

/* tab Struktur Organisasi: bagan dari data di halaman.js */
function soNames(a){return (a||[]).map(function(s){var v=s==="Vacant",pr=/\*\*$/.test(s),n=s.replace(/\s*\*\*$/,"");return '<li'+(v?' class="vac"':'')+'>'+esc(v?"Posisi kosong":n)+(pr?'<em>Plan promosi</em>':"")+'</li>'}).join("")}
function soUnit(n,d){
  var h='<div class="ou d'+Math.min(d,3)+'"><div class="ou-h"><b>'+esc(n.t)+'</b>'+(n.p&&n.p.length?'<ul class="ou-p">'+soNames(n.p)+'</ul>':"")+'</div>';
  if(n.c&&n.c.length)h+='<div class="ou-c">'+n.c.map(function(c){return soUnit(c,d+1)}).join("")+'</div>';
  return h+'</div>';
}
function viewStruktur(P,box){
  var T=(P.data&&P.data.tabs)||[],cur=T[0]?T[0].id:"";
  function draw(){
    var t=T.filter(function(x){return x.id===cur})[0]||T[0],h="";
    h+='<div class="so"><div class="seg" role="group" aria-label="Pilih bagan">'+T.map(function(x){return '<button class="chip" type="button" data-so="'+x.id+'" aria-pressed="'+(x.id===t.id)+'">'+esc(x.label)+'</button>'}).join("")+'</div>';
    h+='<div class="so-hd"><div><h2>'+esc(t.judul)+'</h2><p>'+esc(t.berlaku||"")+'</p></div>'+(t.pdf?'<a class="btn" href="'+esc(t.pdf)+'" target="_blank" rel="noopener">'+ICON_EXT+'Buka PDF asli</a>':"")+'</div>';
    h+='<div class="so-top">'+soUnit(t.top,0)+'<span class="so-stem" aria-hidden="true"></span></div>';
    (t.groups||[]).forEach(function(g){
      h+='<section class="so-g"><h3>'+esc(g.title)+(g.sub?'<span>'+esc(g.sub)+'</span>':"")+'</h3>';
      if(g.chips)h+='<ul class="so-chips">'+g.chips.map(function(c){return "<li>"+esc(c)+"</li>"}).join("")+'</ul>';
      else h+='<div class="so-grid">'+g.nodes.map(function(n){return soUnit(n,0)}).join("")+'</div>';
      h+='</section>';
    });
    if(t.catatan)h+='<p class="so-note">'+esc(t.catatan)+'</p>';
    box.innerHTML=h+'</div>';
  }
  box.addEventListener("click",function(e){var b=e.target.closest("[data-so]");if(b){cur=b.dataset.so;draw()}});
  draw();
}

function viewPage(k){
  var D=PGDEF[k],P=(window.MIP_PAGES&&window.MIP_PAGES[k])||{},isi=String(P.isi||"").trim(),jd=P.judul||D.judul;
  document.title=jd+" · Mandiri Intiperkasa";
  main.innerHTML='<section class="hero">'+pageTopo(k)+'<div class="wrap"><span class="eyebrow">'+esc(P.eyebrow||D.eyebrow)+'</span><h1>'+esc(jd)+'</h1>'+
    '<p>'+esc(P.deskripsi||D.deskripsi)+'</p></div>'+benches()+'</section>'+
    '<div class="wrap pg"><div id="pgbox">'+(P.data?'':(isi?'<div class="page">'+isi+'</div>':'<div class="empty"><b>Segera hadir</b>Halaman ini sedang disiapkan.</div>'))+'</div></div>';
  if(P.data){var bx=document.getElementById("pgbox");if(k==="kontak")viewKontak(P,bx);else viewStruktur(P,bx)}
}
function setTab(k){
  [].forEach.call(document.querySelectorAll(".tabs a"),function(a){if(a.dataset.k===k)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
}

/* halaman beranda: data di assets/beranda.js */
var _ht="";
function homeTopo(){return _ht||(_ht=topo({cls:"topo heroTopo",w:640,h:400,n:21,cx:335,cy:200,rx:250,ry:150,sx:-76,sy:10,ph:3.3,la:-.8,ra:1.4,rl0:100,par:"xMaxYMid meet"}))}
function todayISO(){var d=new Date(),m=d.getMonth()+1,x=d.getDate();return d.getFullYear()+"-"+(m<10?"0":"")+m+"-"+(x<10?"0":"")+x}
function okLink(u){return /^(https?:\/\/|#\/)/i.test(u||"")}
function linkBtn(u,t){return okLink(u)?'<a class="btn" href="'+esc(u)+'"'+(/^https?:/i.test(u)?' target="_blank" rel="noopener"':'')+'>'+esc(t||"Selengkapnya")+'</a>':""}
/* lightbox */
var LB={items:[],i:0,from:null};
function lbEl(){
  var d=document.getElementById("lb");if(d)return d;
  d=document.createElement("div");d.id="lb";d.className="lb";d.hidden=true;d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label","Tampilan gambar");
  d.innerHTML='<button class="lb-x" type="button" aria-label="Tutup">×</button><button class="lb-s lb-p" type="button" aria-label="Sebelumnya">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-s lb-n" type="button" aria-label="Berikutnya">›</button>';
  document.body.appendChild(d);
  d.addEventListener("click",function(e){
    if(e.target===d||e.target.tagName==="FIGURE"||e.target.closest(".lb-x"))lbClose();
    else if(e.target.closest(".lb-p"))lbStep(-1);else if(e.target.closest(".lb-n"))lbStep(1);
  });
  document.addEventListener("keydown",function(e){
    if(d.hidden)return;
    if(e.key==="Escape")lbClose();else if(e.key==="ArrowLeft")lbStep(-1);else if(e.key==="ArrowRight")lbStep(1);
    else if(e.key==="Tab"){e.preventDefault();d.querySelector(".lb-x").focus()}
  });
  return d;
}
function lbShow(){
  var d=lbEl(),it=LB.items[LB.i],img=d.querySelector("img"),cap=d.querySelector("figcaption");
  img.src=it.src;img.alt=it.alt||it.judul||it.caption||"";
  cap.innerHTML=(it.judul||it.caption?'<b>'+esc(it.judul||it.caption)+'</b>':"")+(it.tanggal?' <span>'+fmt(it.tanggal)+'</span>':"")+(okLink(it.link)?' <a href="'+esc(it.link)+'" target="_blank" rel="noopener">Buka tautan</a>':"")+
    ' <a href="'+esc(it.src)+'" target="_blank" rel="noopener">Ukuran penuh</a>';
  d.classList.toggle("one",LB.items.length<2);
}
function lbOpen(items,i,from){var d=lbEl();LB.items=items;LB.i=i;LB.from=from;lbShow();d.hidden=false;document.body.classList.add("lb-open");d.querySelector(".lb-x").focus()}
function lbStep(n){LB.i=(LB.i+n+LB.items.length)%LB.items.length;lbShow()}
function lbClose(){var d=lbEl();d.hidden=true;document.body.classList.remove("lb-open");if(LB.from&&document.body.contains(LB.from))LB.from.focus()}

function viewHome(){
  document.title="Beranda · Dokumen Engineering · Mandiri Intiperkasa";
  var B=window.MIP_BERANDA||{},td=todayISO();
  var live=function(x){return x&&!(x.sampai&&x.sampai<td)};
  var ann=(B.pengumuman||[]).filter(function(a){return live(a)&&a.judul});
  ann.sort(function(a,b){return (b.penting?1:0)-(a.penting?1:0)||String(b.tanggal||"").localeCompare(String(a.tanggal||""))});
  var pos=(B.poster||[]).filter(function(p){return live(p)&&p.src});
  var gal=(B.galeri||[]).filter(function(g){return live(g)&&g.src});
  var nm=0,kd=(window.MIP_PAGES&&window.MIP_PAGES.kontak&&window.MIP_PAGES.kontak.data)||{};Object.keys(kd).forEach(function(k){nm+=kd[k].length});
  var nl=0;((window.MIP_LINKS&&window.MIP_LINKS.groups)||[]).forEach(function(g){nl+=(g.items||[]).length});
  var img=function(src,alt){return '<img src="'+esc(src)+'" alt="'+esc(alt||"")+'" loading="lazy" onerror="this.parentNode.classList.add(\'miss\')">'};
  var h='<section class="hero">'+homeTopo()+'<div class="wrap"><span class="eyebrow">'+esc(B.eyebrow||"Beranda")+'</span><h1>'+esc(B.judul||"Dokumen dan informasi Engineering")+'</h1>'+
    '<p>'+esc(B.deskripsi||"Pusat dokumen SOP, standar, tautan kerja, dan kontak Departemen Engineering PT Mandiri Intiperkasa.")+'</p></div>'+benches()+'</section><div class="wrap hm">';
  if(ann.length){
    h+='<section class="hm-s" aria-labelledby="h-an"><h2 id="h-an">Pengumuman<span>'+ann.length+' info</span></h2><div class="an-l">';
    ann.forEach(function(a){
      h+='<article class="an'+(a.penting?' hot':'')+'"><div class="an-m"><span class="an-t'+(a.penting?'':' info')+'">'+(a.penting?'Penting':'Info')+'</span>'+(a.tanggal?'<time datetime="'+esc(a.tanggal)+'">'+fmt(a.tanggal)+'</time>':'')+'</div>'+
        '<h3>'+esc(a.judul)+'</h3>'+(a.isi?'<p>'+inl(a.isi)+'</p>':'')+linkBtn(a.link,a.tombol)+'</article>';
    });
    h+='</div></section>';
  }
  h+='<section class="hm-s" aria-labelledby="h-qa"><h2 id="h-qa">Akses cepat</h2><ul class="qa">'+
    [["#/dokumen","Dokumen ENG MIP","SOP, INK, dan standar","<b>"+DOCS.length+"</b> dokumen","#3F4FC4"],
     ["#/tautan","Daftar Tautan","Aplikasi dan situs kerja",nl?"<b>"+nl+"</b> tautan":"","#0F8B8D"],
     ["#/struktur","Struktur Organisasi","Engineering, Site, dan Kantor Pusat","","#D98200"],
     ["#/kontak","Daftar Email","Cari dan salin email",nm?"<b>"+nm+"</b> email":"","#2E8B3E"]].map(function(x){
      return '<li><a class="qa-c" href="'+x[0]+'" style="--t:'+x[4]+'"><span class="qa-n">'+x[1]+'</span><span class="qa-d">'+x[2]+'</span>'+(x[3]?'<span class="qa-k">'+x[3]+'</span>':"")+'<span class="qa-go" aria-hidden="true">→</span></a></li>'}).join("")+'</ul></section>';
  if(pos.length){
    h+='<section class="hm-s" aria-labelledby="h-ps"><h2 id="h-ps">Poster dan materi<span>Klik untuk memperbesar</span></h2><ul class="ps">';
    pos.forEach(function(p,i){h+='<li><button class="pc" type="button" data-lb="p" data-i="'+i+'"><span class="pc-i">'+img(p.src,p.alt||p.judul)+'<span class="pc-m">Gambar tidak ditemukan</span></span>'+
      '<span class="pc-t">'+esc(p.judul||"")+'</span>'+(p.tanggal?'<span class="pc-d">'+fmt(p.tanggal)+'</span>':"")+'</button></li>'});
    h+='</ul></section>';
  }
  if(gal.length){
    h+='<section class="hm-s" aria-labelledby="h-gl"><h2 id="h-gl">Galeri foto<span>'+gal.length+' foto</span></h2><ul class="gl">';
    gal.forEach(function(g,i){h+='<li><button class="gc" type="button" data-lb="g" data-i="'+i+'"><span class="gc-i">'+img(g.src,g.alt||g.caption)+'<span class="pc-m">Gambar tidak ditemukan</span></span>'+(g.caption?'<span class="gc-t">'+esc(g.caption)+'</span>':"")+'</button></li>'});
    h+='</ul></section>';
  }
  main.innerHTML=h+'</div>';
  main.querySelector(".hm").addEventListener("click",function(e){
    var b=e.target.closest("[data-lb]");if(!b)return;
    lbOpen(b.dataset.lb==="p"?pos:gal,+b.dataset.i,b);
  });
}

/* agenda tim: data dari Google Sheets (konfigurasi di assets/agenda.js) */
var AG={q:"",when:"next",tipe:"all",view:"list",ym:"",sel:""},EN3=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],HARI=["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
var TIPE={MEET:{n:"Meeting",c:"#D98200"},RECON:{n:"Rekonsil",c:"#2B7BD6"},INSP:{n:"Inspeksi",c:"#2E8B3E"},SLIDING:{n:"Sliding",c:"#0F8B8D"},LIBNAS:{n:"Libur nasional",c:"var(--red)"}};
function p2(n){return (n<10?"0":"")+n}
function enDate(f){var p=String(f||"").match(/^\s*(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);if(!p)return "";var m=EN3.indexOf(p[2].slice(0,3).toLowerCase());return m<0?"":p[3]+"-"+p2(m+1)+"-"+p2(+p[1])}
function gvDate(c){if(!c||c.v==null)return "";var m=String(c.v).match(/^Date\((\d+),(\d+),(\d+)/);return m?m[1]+"-"+p2(+m[2]+1)+"-"+p2(+m[3]):enDate(c.f||c.v)}
function gvText(c){if(!c)return "";var v=(c.f!=null&&c.f!=="")?c.f:c.v;return v==null?"":String(v).trim()}
function csvParse(t){var R=[],r=[],f="",q=false,i,c;
  for(i=0;i<t.length;i++){c=t.charAt(i);
    if(q){if(c==='"'){if(t.charAt(i+1)==='"'){f+='"';i++}else q=false}else f+=c}
    else if(c==='"')q=true;else if(c===","){r.push(f);f=""}
    else if(c==="\n"||c==="\r"){if(c==="\r"&&t.charAt(i+1)==="\n")i++;r.push(f);R.push(r);r=[];f=""}else f+=c}
  if(f!==""||r.length){r.push(f);R.push(r)}return R}
function agGet(C,range){
  var csv=C.csv&&C.csv.url,url;
  if(csv)url=csv+(csv.indexOf("?")<0?"?":"&")+"_="+Date.now();
  else url="https://docs.google.com/spreadsheets/d/"+C.sheetId+"/gviz/tq?tqx=out:json&headers=1&sheet="+encodeURIComponent(C.sheet||"")+"&range="+encodeURIComponent(range||"")+"&_="+Date.now();
  return fetch(url,{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.text()});
}
/* kind "ag" = blok agenda, "hol" = blok hari libur nasional. Urutan kolom sama: Tanggal, Hari, Nama, N, Tipe, SORT */
function agParse(C,t,kind){
  var out=[],csv=C.csv&&C.csv.url,hol=kind==="hol";
  if(csv){
    var L=(hol?(C.libur&&C.libur.csv):C.csv)||{},R=csvParse(t),b=(L.barisAwal||4)-1,k=(L.kolomAwal||(hol?2:9))-1;
    R.slice(b).forEach(function(r){out.push({d:enDate(r[k]),j:(r[k+2]||"").trim(),n:(r[k+3]||"").trim(),t:(r[k+4]||"").trim().toUpperCase(),s:(r[k+5]||"").trim()})});
  }else{
    var j=JSON.parse(t.slice(t.indexOf("{"),t.lastIndexOf("}")+1));
    if(j.status==="error")throw new Error((j.errors&&j.errors[0]&&j.errors[0].message)||"gviz error");
    (j.table.rows||[]).forEach(function(r){var c=r.c||[];out.push({d:gvDate(c[0]),j:gvText(c[2]),n:gvText(c[3]),t:gvText(c[4]).toUpperCase(),s:gvText(c[5])})});
  }
  return out.filter(function(x){return x.d&&x.j});
}
function agFetch(C){return agGet(C,C.range).then(function(t){return agParse(C,t,"ag")})}
function holFetch(C){
  if(!C.libur||!(C.libur.range||(C.csv&&C.csv.url)))return Promise.resolve([]);
  return agGet(C,C.libur.range).then(function(t){return agParse(C,t,"hol")});
}
function agLbl(t){return TIPE[t]?TIPE[t].n:(t||"Lainnya")}
function agDraw(box,rows0,note,hol){
  /* hari libur nasional digabung ke daftar agenda sebagai jenis "LIBNAS" (h:1) */
  var rows=rows0.concat((function(){var seen={},o=[];(hol||[]).forEach(function(h){var k=h.d+"|"+h.j;if(!seen[k]){seen[k]=1;o.push({d:h.d,j:h.j,n:"",t:"LIBNAS",s:"",h:1})}});return o})());
  var td=todayISO(),tm=new Date();tm.setDate(tm.getDate()+1);var tmr=tm.getFullYear()+"-"+p2(tm.getMonth()+1)+"-"+p2(tm.getDate());
  var ys=rows.map(function(x){return +x.d.slice(0,4)}).concat([+td.slice(0,4)]),Y0=Math.min.apply(null,ys),Y1=Math.max.apply(null,ys);
  if(!AG.ym)AG.ym=td.slice(0,7);
  box.innerHTML='<div class="tools"><div class="search" role="search">'+ICON_SEARCH+'<input id="q" type="search" autocomplete="off" aria-label="Cari agenda" placeholder="Cari agenda atau pihak terkait (tekan / untuk mulai)"></div>'+
    '<div class="row"><span class="lbl">Tampilan</span><div class="seg" id="agv" role="group" aria-label="Tampilan"></div></div>'+
    '<div class="row" id="agwrow"><span class="lbl">Periode</span><div class="seg" id="agw" role="group" aria-label="Periode"></div></div>'+
    '<div class="row"><span class="lbl">Jenis</span><div class="seg" id="agt" role="group" aria-label="Jenis agenda"></div></div></div>'+
    (note?'<p class="ag-note">'+esc(note)+'</p>':"")+'<div class="count" id="agc" aria-live="polite"></div><div id="agr"></div>';
  var q=document.getElementById("q");q.value=AG.q;
  q.addEventListener("input",function(){AG.q=q.value;up()});
  function shift(n){var y=+AG.ym.slice(0,4),m=+AG.ym.slice(5,7)-1+n;y+=Math.floor(m/12);m=((m%12)+12)%12;AG.ym=y+"-"+p2(m+1);AG.sel=""}
  box.addEventListener("click",function(e){
    var b=e.target.closest("[data-v]");if(b){AG.view=b.dataset.v;up();return}
    b=e.target.closest("[data-w]");if(b){AG.when=b.dataset.w;up();return}
    b=e.target.closest("[data-ty]");if(b){AG.tipe=b.dataset.ty;up();return}
    b=e.target.closest("[data-cn]");if(b){if(b.dataset.cn==="today"){AG.ym=td.slice(0,7);AG.sel=td}else shift(+b.dataset.cn);up();return}
    b=e.target.closest("[data-day]");if(b){var d=b.dataset.day;AG.ym=d.slice(0,7);AG.sel=d;AG.kf=1;AG.ks=1;up();return}
    if(e.target.closest("[data-reset]")){AG.q="";AG.when="all";AG.tipe="all";q.value="";up()}
  });
  box.addEventListener("keydown",function(e){
    var b=e.target.closest&&e.target.closest("[data-day]");if(!b)return;
    var dl={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];if(!dl)return;
    e.preventDefault();var p=b.dataset.day.split("-");AG.sel=dstr(new Date(+p[0],+p[1]-1,+p[2]+dl));AG.ym=AG.sel.slice(0,7);AG.kf=1;up();
  });
  box.addEventListener("change",function(e){
    if(e.target.id==="calm"||e.target.id==="caly"){var m=document.getElementById("calm").value,y=document.getElementById("caly").value;AG.ym=y+"-"+p2(+m);AG.sel="";up()}
  });
  function rowHtml(x,t){
    var y=+x.d.slice(0,4),m=+x.d.slice(5,7),d=+x.d.slice(8,10);
    var col=TIPE[x.t]?TIPE[x.t].c:"#5F6778",cx=/batal/i.test(x.s+" "+x.j),rel=x.d===td?"Hari ini":x.d===tmr?"Besok":"";
    return '<li class="ag-r'+(x.h?" hol":"")+(x.d===td?" now":"")+(x.d<td?" old":"")+(cx?" x":"")+'" style="--t:'+col+'"><div class="ag-d"><span class="ag-h">'+HARI[new Date(y,m-1,d).getDay()]+'</span><b>'+d+'</b><span class="ag-mo">'+MON[m-1].slice(0,3)+'</span></div>'+
      '<div class="ag-b"><div class="ag-t">'+hl(x.j,t)+'</div><div class="ag-x"><span class="ag-k">'+esc(agLbl(x.t))+'</span>'+(x.n?'<span class="ag-c">'+esc(x.n)+'</span>':"")+(x.s?'<span class="ag-s2">'+hl(x.s,t)+'</span>':"")+(rel?'<span class="ag-rel">'+rel+'</span>':"")+'</div></div></li>';
  }
  function dstr(dt){return dt.getFullYear()+"-"+p2(dt.getMonth()+1)+"-"+p2(dt.getDate())}
  function calHtml(list,t){
    var y=+AG.ym.slice(0,4),m=+AG.ym.slice(5,7),mk=AG.ym,h="",i,byD={};
    list.forEach(function(o){(byD[o.x.d]=byD[o.x.d]||[]).push(o.x)});
    /* pilih tanggal otomatis: hari ini bila di bulan ini, kalau tidak tanggal pertama yang berisi agenda/libur */
    if(!(AG.sel&&AG.sel.slice(0,7)===mk)){
      if(td.slice(0,7)===mk)AG.sel=td;
      else{var ks=Object.keys(byD).filter(function(d){return d.slice(0,7)===mk}).sort();AG.sel=ks[0]||(mk+"-01")}
    }
    var off=(new Date(y,m-1,1).getDay()+6)%7,dim=new Date(y,m,0).getDate(),cells=Math.ceil((off+dim)/7)*7,y0=Math.min(Y0,y),y1=Math.max(Y1,y);
    var mo="",yo="";for(i=1;i<=12;i++)mo+='<option value="'+i+'"'+(i===m?" selected":"")+'>'+MON[i-1]+'</option>';
    for(i=y0;i<=y1;i++)yo+='<option value="'+i+'"'+(i===y?" selected":"")+'>'+i+'</option>';
    h+='<div class="cal-wrap"><div class="cal"><div class="cal-top"><div class="cal-title"><select id="calm" aria-label="Bulan">'+mo+'</select><select id="caly" aria-label="Tahun">'+yo+'</select></div>'+
      '<div class="cal-nav" role="group" aria-label="Navigasi kalender"><button class="cb" type="button" data-cn="-12" aria-label="Tahun sebelumnya">«</button><button class="cb" type="button" data-cn="-1" aria-label="Bulan sebelumnya">‹</button>'+
      '<button class="cb txt" type="button" data-cn="today">Hari ini</button><button class="cb" type="button" data-cn="1" aria-label="Bulan berikutnya">›</button><button class="cb" type="button" data-cn="12" aria-label="Tahun berikutnya">»</button></div></div>';
    h+='<div class="cal-g" role="grid">'+["Sen","Sel","Rab","Kam","Jum","Sab","Min"].map(function(d,k){return '<div class="cal-w'+(k>4?" we":"")+'" role="columnheader">'+d+'</div>'}).join("");
    for(i=0;i<cells;i++){
      var dt=new Date(y,m-1,1-off+i),iso=dstr(dt),ai=byD[iso]||[],ev=ai.filter(function(x){return !x.h}),hn=ai.filter(function(x){return x.h}).map(function(x){return x.j}),out=dt.getMonth()!==m-1,k=(i%7);
      var tip=hn.concat(ev.map(function(x){return x.j})).join(" • ");
      h+='<button type="button" class="cal-c'+(out?" out":"")+(k>4?" we":"")+(hn.length?" hol":"")+(iso===td?" today":"")+(iso===AG.sel?" sel":"")+'" data-day="'+iso+'" aria-pressed="'+(iso===AG.sel)+'"'+(tip?' title="'+esc(tip)+'"':"")+
        ' aria-label="'+dt.getDate()+" "+MON[dt.getMonth()]+" "+dt.getFullYear()+(hn.length?", libur nasional: "+esc(hn.join(", ")):"")+", "+(ev.length?ev.length+" agenda":"tidak ada agenda")+'"><span class="cal-n">'+dt.getDate()+'</span>'+
        (ev.length?'<span class="cal-ct" aria-hidden="true">'+ev.length+'</span>':"")+
        (hn.length?'<span class="cal-l">'+esc(hn[0])+'</span>':"")+
        ((ev.length||hn.length)?'<span class="cal-dots" aria-hidden="true">'+(hn.length?'<i class="hd" style="--t:var(--red)"></i>':"")+ev.slice(0,6).map(function(x){return '<i style="--t:'+(TIPE[x.t]?TIPE[x.t].c:"#5F6778")+'"></i>'}).join("")+(ev.length>6?'<b>+'+(ev.length-6)+'</b>':"")+'</span>':"")+
        '</button>';
    }
    h+='</div>';
    var tp=["MEET","RECON","INSP"];rows.forEach(function(x){if(x.t&&tp.indexOf(x.t)<0)tp.push(x.t)});var lg=tp.indexOf("LIBNAS");if(lg>=0){tp.splice(lg,1);tp.push("LIBNAS")}
    h+='<ul class="cal-lg" aria-label="Keterangan warna">'+tp.map(function(k){return '<li><i style="--t:'+(TIPE[k]?TIPE[k].c:"#5F6778")+'"></i>'+esc(agLbl(k))+'</li>'}).join("")+'</ul></div>';
    /* panel agenda di sisi kanan */
    var sp=AG.sel.split("-"),sd=new Date(+sp[0],+sp[1]-1,+sp[2]),evs=(byD[AG.sel]||[]).slice().sort(function(a,b){return (b.h?1:0)-(a.h?1:0)}),na=evs.filter(function(x){return !x.h}).length;
    h+='<aside class="dp" aria-label="Agenda tanggal terpilih" aria-live="polite"><div class="dp-h"><div class="dp-d"><b>'+sd.getDate()+'</b><span>'+MON[sd.getMonth()].slice(0,3)+'</span></div>'+
      '<div><div class="dp-w">'+HARI[sd.getDay()]+'</div><div class="dp-f">'+sd.getDate()+" "+MON[sd.getMonth()]+" "+sd.getFullYear()+'</div></div><span class="dp-n">'+na+' agenda</span></div><div class="dp-b">';
    if(evs.length){
      h+='<ul class="dp-l">'+evs.map(function(x){
        var cx=/batal/i.test(x.s+" "+x.j);
        return '<li class="dp-c'+(cx?" x":"")+(x.h?" hol":"")+'" style="--t:'+(TIPE[x.t]?TIPE[x.t].c:"#5F6778")+'"><div class="dp-t">'+hl(x.j,t)+'</div><div class="ag-x"><span class="ag-k">'+esc(agLbl(x.t))+'</span>'+(x.n?'<span class="ag-c">'+esc(x.n)+'</span>':"")+(x.s?'<span class="ag-s2">'+hl(x.s,t)+'</span>':"")+'</div></li>'}).join("")+'</ul>'+(na?"":'<p class="dp-none">Tidak ada agenda pada tanggal ini.</p>');
    }else h+='<p class="dp-none">Tidak ada agenda pada tanggal ini.</p>';
    return h+'</div></aside></div>';
  }
  function up(){
    var t=AG.q.toLowerCase().split(/\s+/).filter(Boolean),i,h,cal=AG.view==="cal";
    function mq(x){var s=(x.j+" "+x.s+" "+x.n+" "+agLbl(x.t)).toLowerCase();return t.every(function(k){return s.indexOf(k)>=0})}
    function okW(x){return cal||AG.when==="all"||(AG.when==="next"?x.d>=td:x.d<td)}
    function okT(x){return AG.tipe==="all"||x.t===AG.tipe}
    var cw={next:0,past:0,all:0},ct={all:0},tk=["MEET","RECON","INSP"];
    rows.forEach(function(x){
      if(mq(x)&&okT(x)){cw.all++;if(x.d>=td)cw.next++;else cw.past++}
      if(mq(x)){ct.all+=okW(x)?1:0;if(okW(x)){ct[x.t]=(ct[x.t]||0)+1}if(tk.indexOf(x.t)<0&&x.t)tk.push(x.t)}
    });
    var lq=tk.indexOf("LIBNAS");if(lq>=0){tk.splice(lq,1);tk.push("LIBNAS")}
    h="";[["list","Daftar"],["cal","Kalender"]].forEach(function(v){h+='<button class="chip" type="button" data-v="'+v[0]+'" aria-pressed="'+((v[0]==="cal")===cal)+'">'+v[1]+'</button>'});
    document.getElementById("agv").innerHTML=h;
    document.getElementById("agwrow").hidden=cal;
    h="";[["next","Mendatang"],["past","Sudah lewat"],["all","Semua"]].forEach(function(w){h+='<button class="chip" type="button" data-w="'+w[0]+'" aria-pressed="'+(AG.when===w[0])+'">'+w[1]+'<span class="n">'+cw[w[0]]+'</span></button>'});
    document.getElementById("agw").innerHTML=h;
    h='<button class="chip" type="button" data-ty="all" aria-pressed="'+(AG.tipe==="all")+'">Semua<span class="n">'+ct.all+'</span></button>';
    tk.forEach(function(k){h+='<button class="chip" type="button" data-ty="'+esc(k)+'" aria-pressed="'+(AG.tipe===k)+'">'+esc(agLbl(k))+'<span class="n">'+(ct[k]||0)+'</span></button>'});
    document.getElementById("agt").innerHTML=h;
    var list=rows.map(function(x,n){return {x:x,n:n}}).filter(function(o){return mq(o.x)&&okW(o.x)&&okT(o.x)});
    var res=document.getElementById("agr");
    if(cal){
      var mk=AG.ym,inM=list.filter(function(o){return o.x.d.slice(0,7)===mk}),nh=inM.filter(function(o){return o.x.h}).length,nm=inM.length-nh;
      document.getElementById("agc").textContent=nm+" agenda"+(nh?", "+nh+" hari libur nasional":"")+" pada "+MON[+mk.slice(5,7)-1]+" "+mk.slice(0,4)+" (total "+list.length+" agenda dan libur"+(AG.q||AG.tipe!=="all"?" sesuai filter":"")+")";
      res.innerHTML=calHtml(list,t);
      if(AG.kf){AG.kf=0;var f=res.querySelector('[data-day="'+AG.sel+'"]');if(f&&f.focus)f.focus({preventScroll:true})}
      if(AG.ks){AG.ks=0;if(window.matchMedia&&window.matchMedia("(max-width:1000px)").matches){var dp=res.querySelector(".dp");if(dp&&dp.scrollIntoView)dp.scrollIntoView({behavior:"smooth",block:"nearest"})}}
      return;
    }
    var dir=AG.when==="past"?-1:1;
    list.sort(function(a,b){return a.x.d===b.x.d?a.n-b.n:(a.x.d<b.x.d?-dir:dir)});
    document.getElementById("agc").textContent="Menampilkan "+list.length+" dari "+rows.length+" agenda dan hari libur";
    if(!list.length){res.innerHTML='<div class="empty"><b>'+(rows.length?"Tidak ada agenda yang cocok":"Belum ada agenda")+'</b>'+(rows.length?(AG.when==="next"?"Tidak ada agenda mendatang dengan filter ini. Coba pilih “Semua” atau buka tampilan Kalender.":"Coba kata kunci lain atau ubah filter.")+'<br><button class="btn" type="button" data-reset>Hapus pencarian dan filter</button>':"Data pada spreadsheet masih kosong.")+'</div>';return}
    h="";var last="";
    list.forEach(function(o){
      var x=o.x,m=+x.d.slice(5,7),mk=x.d.slice(0,7);
      if(mk!==last){if(last)h+="</ul></section>";last=mk;
        h+='<section class="ag-s"><h2 class="ag-g">'+MON[m-1]+" "+x.d.slice(0,4)+'<span>'+(function(){var a=list.filter(function(z){return z.x.d.slice(0,7)===mk}),hh=a.filter(function(z){return z.x.h}).length;return (a.length-hh)+" agenda"+(hh?" · "+hh+" libur":"")})()+'</span></h2><ul class="ag-l">'}
      h+=rowHtml(x,t);
    });
    res.innerHTML=h+"</ul></section>";
  }
  up();
}
function viewAgenda(){
  document.title="Agenda Tim · Mandiri Intiperkasa";
  var C=window.MIP_AGENDA||{};
  main.innerHTML='<section class="hero">'+pageTopo("agenda")+'<div class="wrap"><span class="eyebrow">Jadwal tim</span><h1>Agenda Tim Engineering</h1>'+
    '<p>Meeting, rekonsil, dan inspeksi yang dijadwalkan. Data diambil langsung dari spreadsheet, jadi selalu mengikuti pembaruan terbaru.</p></div>'+benches()+'</section>'+
    '<div class="wrap ag"><div id="agbox"></div></div>';
  var box=document.getElementById("agbox");
  box.innerHTML='<div class="empty"><b>Memuat agenda…</b>Mengambil data terbaru dari spreadsheet.</div>';
  function cache(){var c=null;try{c=JSON.parse(localStorage.getItem("mip_agenda_v1")||"null")}catch(e){}return c}
  Promise.all([agFetch(C),holFetch(C).catch(function(){return null})]).then(function(a){
    var c=cache(),hol=a[1]||(c&&c.hol)||[];
    try{localStorage.setItem("mip_agenda_v1",JSON.stringify({t:Date.now(),rows:a[0],hol:hol}))}catch(e){}
    return {rows:a[0],hol:hol,note:""};
  },function(err){
    var c=cache();
    if(c&&c.rows)return {rows:c.rows,hol:c.hol||[],note:"Data terbaru tidak dapat diambil. Menampilkan salinan tersimpan pada "+fmt(new Date(c.t).toISOString().slice(0,10))+"."};
    throw err;
  }).then(function(r){
    if(!document.body.contains(box))return;agDraw(box,r.rows,r.note,r.hol);
  }).catch(function(err){
    if(!document.body.contains(box))return;
    box.innerHTML='<div class="empty"><b>Agenda belum dapat dimuat</b>Pastikan spreadsheet dibagikan “siapa saja yang memiliki link dapat melihat” (atau tab sudah dipublikasikan ke web), lalu coba lagi.<br><button class="btn" type="button" id="agretry">Coba lagi</button></div>';
    document.getElementById("agretry").addEventListener("click",viewAgenda);
  });
}

/* roster cuti: data dari Google Sheets (konfigurasi di assets/cuti.js) */
var CU={ym:""},CU_SCH={RM:"M",RC:"C",RCT:"CT"};
var CU_MON={jan:1,feb:2,mar:3,apr:4,mei:5,may:5,jun:6,jul:7,agu:8,ags:8,aug:8,sep:9,okt:10,oct:10,nov:11,des:12,dec:12};
function cuIso(y,m,d){return y+"-"+p2(m)+"-"+p2(d)}
function cuDate(s){var p=String(s||"").trim().match(/^(\d{1,2})[\s\/-]+([A-Za-z]+)[\s\/-]+(\d{2,4})$/);if(!p)return "";var m=CU_MON[p[2].slice(0,3).toLowerCase()];if(!m)return "";var y=+p[3];if(y<100)y+=2000;return cuIso(y,m,+p[1])}
function cuLetter(s){var n=0;String(s).toUpperCase().split("").forEach(function(ch){n=n*26+ch.charCodeAt(0)-64});return n-1}
function cuRange(r){var m=String(r).toUpperCase().match(/^([A-Z]+)(\d+):([A-Z]+)(\d+)$/);return m?{c0:cuLetter(m[1]),r0:+m[2]-1,c1:cuLetter(m[3]),r1:+m[4]-1}:{c0:0,r0:0,c1:0,r1:0}}
function cuGv(C,range){
  var url="https://docs.google.com/spreadsheets/d/"+C.sheetId+"/gviz/tq?tqx=out:json&headers=0&"+(C.gid?"gid="+encodeURIComponent(C.gid):"sheet="+encodeURIComponent(C.sheet||""))+"&range="+encodeURIComponent(range)+"&_="+Date.now();
  return fetch(url,{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.text()}).then(function(t){
    var j=JSON.parse(t.slice(t.indexOf("{"),t.lastIndexOf("}")+1));
    if(j.status==="error")throw new Error((j.errors&&j.errors[0]&&j.errors[0].message)||"gviz error");
    return (j.table.rows||[]).map(function(r){return (r.c||[]).map(function(c){return gvText(c)})});
  });
}
function cuLoad(C){
  var csv=C.csv&&C.csv.url,H=(C.harian||{}).range||"A12:AC2000",S=(C.ringkasan||{}).range||"AI3:AO7",pr;
  if(csv){
    pr=fetch(csv+(csv.indexOf("?")<0?"?":"&")+"_="+Date.now(),{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.text()}).then(function(t){
      var R=csvParse(t),a=cuRange(H),b=cuRange(S);
      function cut(g){return R.slice(g.r0,g.r1+1).map(function(row){return row.slice(g.c0,g.c1+1)})}
      return [cut(a),cut(b)];
    });
  }else pr=Promise.all([cuGv(C,H),cuGv(C,S)]);
  return pr.then(function(g){return cuModel(C,g[0],g[1],cuRange(H).c0)});
}
function cuModel(C,hr,sr,c0){
  var ppl=C.orang||[],days=[];
  hr.forEach(function(r){
    var y=parseInt(String(r[1]||"").replace(/[^\d]/g,""),10),m=CU_MON[String(r[2]||"").trim().slice(0,3).toLowerCase()],d=parseInt(String(r[3]||"").replace(/[^\d]/g,""),10);
    if(!y||!m||!d)return;
    var p=ppl.map(function(o){var k=cuLetter(o.kolom)-c0;return [String(r[k]||"").trim().toUpperCase(),String(r[k+2]||"").trim().toUpperCase(),parseInt(r[k+3],10)||0]});
    days.push({d:cuIso(y,m,d),a:String(r[0]||"").trim(),p:p});
  });
  var summ=sr.map(function(r){return {last:cuDate(r[1]),next:cuDate(r[2]),sl:cuDate(r[3]),sn:cuDate(r[4]),act:(r[5]===""||r[5]==null)?null:parseInt(r[5],10),hr:(r[6]===""||r[6]==null)?null:parseInt(r[6],10)}});
  return {days:days,summ:summ};
}
function cuRender(box){
  var S=box._cs,M=S.M,C=S.C,td=todayISO(),ppl=C.orang||[],min=C.minimalOnSite==null?null:C.minimalOnSite,idx={},i,h;
  var KN={M:"On site",C:"Cuti",CT:"Cuti tahunan",MD:"Dinas luar site",I:"Izin"},KDS={MD:"Jadwal dinas ke luar site, tetap terhitung hari kerja (bukan cuti).",I:"Izin, bisa karena berbagai alasan."};
  Object.keys(C.kode||{}).forEach(function(k){var o=C.kode[k];if(!o)return;if(o.n)KN[k]=o.n;if(o.d)KDS[k]=o.d});
  M.days.forEach(function(x,n){idx[x.d]=n});
  function nm(c){return KN[c]||c}
  function sh(s){return s?(+s.slice(8,10)+" "+MON[+s.slice(5,7)-1].slice(0,3)+" "+s.slice(0,4)):"—"}
  function dd(a,b){return Math.round((Date.UTC(+a.slice(0,4),+a.slice(5,7)-1,+a.slice(8,10))-Date.UTC(+b.slice(0,4),+b.slice(5,7)-1,+b.slice(8,10)))/864e5)}
  function code(day,pi){var q=(day&&day.p[pi])||["","",0],a=q[1],c=a||CU_SCH[q[0]]||"";return {c:c,plan:!a||day.d>td,n:q[2]}}
  function off(c){return !!c&&c!=="M"}
  function nextOff(pi){for(var n=0;n<M.days.length;n++){var x=M.days[n];if(x.d<=td)continue;if(off(code(x,pi).c)&&(n===0||!off(code(M.days[n-1],pi).c)))return x.d}return ""}
  function nextOn(pi){for(var n=0;n<M.days.length;n++){var x=M.days[n];if(x.d>td&&code(x,pi).c==="M")return x.d}return ""}
  function lastOff(pi){var r="";for(var n=0;n<M.days.length;n++){var x=M.days[n];if(x.d>td)break;if(off(code(x,pi).c)&&(n===0||!off(code(M.days[n-1],pi).c)))r=x.d}return r}
  function ini(n){var p=n.replace(/[^A-Za-z ]/g," ").trim().split(/\s+/);return ((p[0]||"?").charAt(0)+(p[1]?p[1].charAt(0):"")).toUpperCase()}
  function cls(c){return c==="M"?"on":(c==="C"||c==="CT")?"off":c==="MD"?"md":c==="I"?"i":"none"}
  /* kartu status hari ini */
  var ti=idx[td],st=ppl.map(function(o,pi){return ti==null?{c:"",n:0}:code(M.days[ti],pi)});
  var withData=st.filter(function(x){return x.c}).length,onN=st.filter(function(x){return x.c==="M"}).length;
  var cN=st.filter(function(x){return x.c==="C"||x.c==="CT"}).length,mdN=st.filter(function(x){return x.c==="MD"}).length,iN=st.filter(function(x){return x.c==="I"}).length,oN=withData-onN-cN-mdN-iN;
  var cards=ppl.map(function(o,pi){
    var s=st[pi],c=s.c,ln="",sm=M.summ[pi]||{};
    if(c==="M"){var nx=(sm.next&&sm.next>=td)?sm.next:nextOff(pi);ln=(s.n?'<div class="rc-ln"><span>Hari ke-<b>'+s.n+'</b> on site</span></div>':"")+'<div class="rc-ln"><span>Cuti berikutnya <b>'+sh(nx)+'</b></span>'+(nx?'<em>'+dd(nx,td)+' hari lagi</em>':"")+'</div>'}
    else if(c){var rt=nextOn(pi);ln=(s.n?'<div class="rc-ln"><span>'+esc(nm(c))+' hari ke-<b>'+s.n+'</b></span></div>':"")+'<div class="rc-ln"><span>Kembali bertugas <b>'+sh(rt)+'</b></span>'+(rt?'<em>'+dd(rt,td)+' hari lagi</em>':"")+'</div>'}
    else ln='<div class="rc-ln">Belum ada data untuk hari ini</div>';
    return '<li class="rc-card '+cls(c)+'"><div class="rc-av">'+esc(ini(o.nama))+'</div><div class="rc-who"><b>'+esc(o.nama)+'</b><span>'+esc(o.jabatan||"")+'</span></div><span class="rc-st"><i></i>'+(c?esc(nm(c)):"Tidak ada data")+'</span>'+ln+'</li>';
  }).join("");
  h='<section class="rc-s"><h2>Status hari ini<span>'+fmt(td)+'</span></h2><div class="rc-sum"><div class="rc-big"><b>'+onN+'<small>/'+withData+'</small></b><span>orang on site</span></div><div class="rc-big warn"><b>'+cN+'</b><span>sedang cuti</span></div>'+(mdN?'<div class="rc-big md"><b>'+mdN+'</b><span>'+esc(nm("MD").toLowerCase())+'</span></div>':"")+(iN?'<div class="rc-big i"><b>'+iN+'</b><span>'+esc(nm("I").toLowerCase())+'</span></div>':"")+(oN>0?'<div class="rc-big i"><b>'+oN+'</b><span>status lainnya</span></div>':"")+'</div><ul class="rc-cards">'+cards+'</ul></section>';
  /* timeline bulanan */
  var ys=M.days.map(function(x){return +x.d.slice(0,4)}).concat([+td.slice(0,4)]),Y0=Math.min.apply(null,ys),Y1=Math.max.apply(null,ys);
  if(!CU.ym)CU.ym=td.slice(0,7);
  var y=+CU.ym.slice(0,4),m=+CU.ym.slice(5,7),dim=new Date(y,m,0).getDate(),y0=Math.min(Y0,y),y1=Math.max(Y1,y),mo="",yo="";
  for(i=1;i<=12;i++)mo+='<option value="'+i+'"'+(i===m?" selected":"")+'>'+MON[i-1]+'</option>';
  for(i=y0;i<=y1;i++)yo+='<option value="'+i+'"'+(i===y?" selected":"")+'>'+i+'</option>';
  var wd=["M","S","S","R","K","J","S"],hd='<div class="rc-n0">Nama</div>',seen={},notes=[],d;
  for(d=1;d<=dim;d++){var dw=new Date(y,m-1,d).getDay(),iso=cuIso(y,m,d);hd+='<div class="rc-hd'+(dw===0||dw===6?" we":"")+(iso===td?" today":"")+'"><b>'+d+'</b><span>'+wd[dw]+'</span></div>'}
  var body=ppl.map(function(o,pi){
    var r='<div class="rc-n1"><span class="rc-av sm">'+esc(ini(o.nama))+'</span><span><b>'+esc(o.nama)+'</b><small>'+esc(o.jabatan||"")+'</small></span></div>';
    for(d=1;d<=dim;d++){
      var iso=cuIso(y,m,d),x=M.days[idx[iso]],c=x?code(x,pi):{c:"",plan:false},k=c.c?(KN[c.c]!=null&&/^(M|C|CT|MD|I)$/.test(c.c)?c.c.toLowerCase():"u"):"z";
      r+='<div class="rc-c '+k+(c.c&&c.plan?" plan":"")+(iso===td?" today":"")+'" title="'+esc(o.nama)+" · "+d+" "+MON[m-1]+" · "+(c.c?esc(nm(c.c))+(c.plan?" (rencana)":""):"tidak ada data")+'" aria-label="'+esc(o.nama)+", "+d+" "+MON[m-1]+", "+(c.c?esc(nm(c.c)):"tidak ada data")+'">'+(c.c&&!c.plan?esc(c.c):"")+'</div>';
    }
    return r}).join("");
  var cnt='<div class="rc-n1 sumr"><span><b>Orang on site</b>'+(min!=null?'<small>minimal aman: '+(min+1)+' orang</small>':"")+'</span></div>';
  for(d=1;d<=dim;d++){
    var iso=cuIso(y,m,d),x=M.days[idx[iso]],n=0,N=0;
    if(x){ppl.forEach(function(o,pi){var c=code(x,pi).c;if(c){N++;if(c==="M")n++}});if(x.a)notes.push({d:iso,t:x.a})}
    var k=!N?"":(min==null?"ok":n<min?"bad":n===min?"warn":"ok");
    cnt+='<div class="rc-c cnt '+k+(iso===td?" today":"")+'" title="'+n+" dari "+N+' orang on site">'+(N?n:"·")+'</div>';
  }
  var used={};M.days.forEach(function(x){x.p.forEach(function(q){var c=q[1]||CU_SCH[q[0]];if(c)used[c]=1})});
  var order=["M","C","CT","MD","I"].filter(function(c){return used[c]}).concat(Object.keys(used).filter(function(c){return !/^(M|C|CT|MD|I)$/.test(c)}));
  var lg=order.map(function(c){return '<li'+(KDS[c]?' title="'+esc(KDS[c])+'"':"")+'><i class="'+(/^(M|C|CT|MD|I)$/.test(c)?c.toLowerCase():"u")+'"></i>'+esc(nm(c))+'</li>'}).join("")+'<li><i class="plan m"></i>Rencana (belum terjadi)</li>';
  var ket=order.filter(function(c){return KDS[c]}).map(function(c){return '<span><b>'+esc(nm(c))+'</b> ('+esc(c)+'): '+esc(KDS[c])+'</span>'}).join("");
  h+='<section class="rc-s"><h2>Jadwal harian<span>On site dan cuti per orang</span></h2><div class="cal rc-cal"><div class="cal-top"><div class="cal-title"><select id="cum" aria-label="Bulan">'+mo+'</select><select id="cuy" aria-label="Tahun">'+yo+'</select></div>'+
    '<div class="cal-nav" role="group" aria-label="Navigasi bulan"><button class="cb" type="button" data-cn="-12" aria-label="Tahun sebelumnya">«</button><button class="cb" type="button" data-cn="-1" aria-label="Bulan sebelumnya">‹</button><button class="cb txt" type="button" data-cn="today">Hari ini</button><button class="cb" type="button" data-cn="1" aria-label="Bulan berikutnya">›</button><button class="cb" type="button" data-cn="12" aria-label="Tahun berikutnya">»</button></div></div>'+
    '<div class="rc-scroll"><div class="rc-grid" style="--dim:'+dim+'">'+hd+body+cnt+'</div></div><ul class="rc-lg" aria-label="Keterangan warna">'+lg+'</ul>'+(ket?'<p class="rc-ket">'+ket+'</p>':"")+'</div>'+
    (notes.length?'<ul class="rc-notes" aria-label="Catatan bulan ini">'+notes.map(function(o){return '<li><b>'+(+o.d.slice(8,10))+" "+MON[m-1].slice(0,3)+'</b>'+esc(o.t)+'</li>'}).join("")+'</ul>':"")+'</section>';
  /* tabel ringkasan */
  var rows=ppl.map(function(o,pi){
    var sm=M.summ[pi]||{},last=sm.last||lastOff(pi),nx=(sm.next&&sm.next>=td)?sm.next:nextOff(pi),dn=nx?dd(nx,td):null;
    var has=sm.act!=null&&sm.hr,pct=has?Math.max(0,Math.min(100,sm.act/sm.hr*100)):0;
    return '<div class="rc-r"><div class="rc-td nm" data-l="Nama"><span class="rc-av sm">'+esc(ini(o.nama))+'</span><span><b>'+esc(o.nama)+'</b><small>'+esc(o.jabatan||"")+'</small></span></div>'+
      '<div class="rc-td" data-l="Cuti terakhir">'+sh(last)+'</div>'+
      '<div class="rc-td" data-l="Cuti berikutnya"><b>'+sh(nx)+'</b>'+(dn!=null?'<em class="'+(dn<=14?"soon":"")+'">'+dn+' hari lagi</em>':"")+'</div>'+
      '<div class="rc-td" data-l="Jadwal HR">'+(sm.sl||sm.sn?sh(sm.sl)+' <i>→</i> '+sh(sm.sn):"—")+'</div>'+
      '<div class="rc-td" data-l="Hari on site">'+(has?'<div class="rc-bar"><i style="width:'+pct+'%"></i></div><span>'+(sm.act<0?"−"+Math.abs(sm.act):sm.act)+' / '+sm.hr+' hari</span>':"—")+'</div></div>';
  }).join("");
  h+='<section class="rc-s"><h2>Ringkasan jadwal cuti<span>Terakhir, berikutnya, dan jadwal HR</span></h2><div class="rc-tb"><div class="rc-r head"><div>Nama</div><div>Cuti terakhir</div><div>Cuti berikutnya</div><div>Jadwal HR (terakhir → berikutnya)</div><div>Hari on site (aktual / HR)</div></div>'+rows+'</div></section>';
  box.innerHTML=(S.note?'<p class="ag-note">'+esc(S.note)+'</p>':"")+h;
  var tc=box.querySelector(".rc-hd.today"),sc=box.querySelector(".rc-scroll");
  if(tc&&sc)sc.scrollLeft=Math.max(0,tc.offsetLeft-sc.clientWidth/2);
}
function viewCuti(){
  document.title="Roster Cuti · Mandiri Intiperkasa";
  var C=window.MIP_CUTI||{};
  main.innerHTML='<section class="hero">'+pageTopo("cuti")+'<div class="wrap"><span class="eyebrow">Jadwal tim</span><h1>Roster Cuti Mine Plan</h1>'+
    '<p>Status on site dan cuti tim, jadwal harian, serta cuti berikutnya. Data diambil langsung dari spreadsheet, jadi selalu mengikuti pembaruan terbaru.</p></div>'+benches()+'</section><div class="wrap rcp"><div id="cubox"></div></div>';
  var box=document.getElementById("cubox");
  box.innerHTML='<div class="empty"><b>Memuat roster…</b>Mengambil data terbaru dari spreadsheet.</div>';
  function cache(){var c=null;try{c=JSON.parse(localStorage.getItem("mip_cuti_v1")||"null")}catch(e){}return c}
  function shift(n){var y=+CU.ym.slice(0,4),m=+CU.ym.slice(5,7)-1+n;y+=Math.floor(m/12);m=((m%12)+12)%12;CU.ym=y+"-"+p2(m+1)}
  box.addEventListener("click",function(e){
    var b=e.target.closest("[data-cn]");if(!b||!box._cs)return;
    if(b.dataset.cn==="today")CU.ym=todayISO().slice(0,7);else shift(+b.dataset.cn);
    cuRender(box);
  });
  box.addEventListener("change",function(e){
    if(box._cs&&(e.target.id==="cum"||e.target.id==="cuy")){CU.ym=document.getElementById("cuy").value+"-"+p2(+document.getElementById("cum").value);cuRender(box)}
  });
  cuLoad(C).then(function(M){
    try{localStorage.setItem("mip_cuti_v1",JSON.stringify({t:Date.now(),M:M}))}catch(e){}
    return {M:M,note:""};
  },function(err){
    var c=cache();
    if(c&&c.M)return {M:c.M,note:"Data terbaru tidak dapat diambil. Menampilkan salinan tersimpan pada "+fmt(new Date(c.t).toISOString().slice(0,10))+"."};
    throw err;
  }).then(function(r){
    if(!document.body.contains(box))return;
    box._cs={M:r.M,C:C,note:r.note};cuRender(box);
  }).catch(function(err){
    if(!document.body.contains(box))return;
    box.innerHTML='<div class="empty"><b>Roster belum dapat dimuat</b>Pastikan spreadsheet dibagikan “siapa saja yang memiliki link dapat melihat” (atau tab sudah dipublikasikan ke web), lalu coba lagi.<br><button class="btn" type="button" id="curetry">Coba lagi</button></div>';
    document.getElementById("curetry").addEventListener("click",viewCuti);
  });
}

/* router */
function route(){
  if(!location.hash||location.hash==="#"||location.hash==="#/")history.replaceState(null,"","#/beranda");
  var hs=location.hash,m=hs.match(/^#\/d\/([\w-]+)/);
  var pk=(hs.match(/^#\/(struktur|kontak)\/?$/)||[])[1],tab;
  if(m){viewDetail(m[1]);tab="dok"}
  else if(/^#\/tautan\/?$/.test(hs)){viewLinks();tab="tautan"}
  else if(pk){viewPage(pk);tab=pk}
  else if(/^#\/agenda\/?$/.test(hs)){viewAgenda();tab="agenda"}
  else if(/^#\/cuti\/?$/.test(hs)){viewCuti();tab="cuti"}
  else if(/^#\/dokumen\/?$/.test(hs)){viewList();tab="dok"}
  else{viewHome();tab="beranda"}
  setTab(tab);
  var lb=document.getElementById("lb");if(lb&&!lb.hidden)lbClose();
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);
document.addEventListener("keydown",function(e){
  if(e.key==="/"&&!/input|textarea|select/i.test((e.target.tagName||""))){var q=document.getElementById("q");if(q){e.preventDefault();q.focus()}}
});
function loadContent(cb){
  var need=DOCS.filter(function(d){return d.hasContent&&!CON[d.id]}),left=need.length;
  if(!left)return cb();
  need.forEach(function(d){
    var sc=document.createElement("script");
    sc.src="assets/"+d.id.replace(/^MIP-/,"").replace(/-ENG-/,"-").toLowerCase()+".js";
    sc.onload=sc.onerror=function(){if(--left===0)cb()};
    document.head.appendChild(sc);
  });
}
loadContent(function(){
  buildIndex();
  var dv=document.getElementById("drive");if(REG.folder&&dv){dv.href=REG.folder;dv.hidden=false}
  var up_=document.getElementById("upd");if(up_)up_.textContent="Daftar induk diperbarui "+fmt(REG.updated)+".";
  route();
});
})();
