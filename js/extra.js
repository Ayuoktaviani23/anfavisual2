(function(){
var C=window.ANFA,$=function(i){return document.getElementById(i)};
var wa=function(t){return "https://wa.me/"+C.wa.nomor+"?text="+encodeURIComponent(t)};
function toast(m){var t=$("toast");t.textContent=m;t.classList.add("on");setTimeout(function(){t.classList.remove("on")},2500)}
function make(tag,cls,html){var n=document.createElement(tag);n.className=cls||"";n.innerHTML=html||"";return n}
var ico=function(i){return '<svg class="ico" aria-hidden="true"><use href="#i-'+i+'"/></svg>'};
/* katalog */
var list=C.katalog||[],kat=$("kat"),tabs=$("tabs");
function show(k){
  kat.innerHTML="";
  list.filter(function(x){return k==="Semua"||x[0]===k}).forEach(function(x){
    var h=x[4]?"Mulai Rp"+x[4].toLocaleString("id-ID")+" /"+x[5]:"Tanya harga";
    kat.appendChild(make("li","item",'<div class="pic">'+ico(x[1])+'</div><div class="isi"><h3>'+x[2]+'</h3><p>'+x[3]+'</p><strong>'+h+'</strong><a class="btn btn--sm" target="_blank" rel="noopener" href="'+wa("Halo ANFA Visual, saya mau pesan "+x[2]+".")+'">Pesan</a></div>'));
  });
  [].forEach.call(tabs.children,function(b){b.setAttribute("aria-pressed",b.textContent===k)});
}
["Semua"].concat(list.map(function(x){return x[0]}).filter(function(v,i,a){return a.indexOf(v)===i})).forEach(function(k){
  var b=make("button","btn btn--sm");b.type="button";b.textContent=k;b.onclick=function(){show(k)};tabs.appendChild(b);
});
show("Semua");
/* sosmed */
var float=make("nav","melayang");float.setAttribute("aria-label","Sosial media");
[["kontakWa","wa","WhatsApp",wa(C.wa.pesanUmum)],["linkIg","ig","Instagram",C.sosmed.instagram],["linkTt","tt","TikTok",C.sosmed.tiktok]].forEach(function(s){
  var main=$(s[0]),f=make("a",s[1],ico(s[1]));f.setAttribute("aria-label",s[2]);float.appendChild(f);
  main.hidden=false;
  [main,f].forEach(function(a){
    if(s[3]){a.href=s[3];a.target="_blank";a.rel="noopener"}
    else{a.href="#kontak";a.removeAttribute("target");a.addEventListener("click",function(){toast(s[2]+" segera hadir ya!")})}
  });
});
document.body.appendChild(float);
/* kucing piksel */
var cat='<svg viewBox="0 0 16 16" aria-hidden="true"><path class="ekor" fill="#f5b800" stroke="#102a7a" stroke-width=".4" d="M11 12h2V7h2v7h-4z"/><path fill="#f5b800" stroke="#102a7a" stroke-width=".4" d="M2 1h1v1h1v1h4V2h1V1h1v8h-1v1h1v4h1v2H8v-1H6v1H2v-2h1v-4h1V9H2z"/><g class="mata" fill="#102a7a"><path d="M4 5h1v2H4zM7 5h1v2H7z"/></g><path fill="#ff7ab6" d="M5.5 7h1v1h-1z"/></svg>';
var kata=["Meong! Mau desain apa?","Cek katalognya yuk!","Purr... chat WA aja","Revisi? Santai!"],n=0;
[].forEach.call(document.querySelectorAll(".kucing"),function(k){k.innerHTML=cat;k.onclick=function(){toast(kata[n++%kata.length])}});
/* kupu-kupu: terbang bebas, mendatangi titik yang diketuk */
if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
var bugs=["#2fa4e7","#f5b800","#ff7ab6","#8b5cf6"].map(function(c){
  var b=make("i","kupu",'<svg viewBox="0 0 11 9"><path fill="'+c+'" stroke="#102a7a" stroke-width=".3" d="M0 0h4v1h1v4h-1v3H2V7H1V3H0zM11 0H7v1H6v4h1v3h2V7h1V3h1z"/><path fill="#102a7a" d="M5 1h1v7H5z"/></svg>');
  b.setAttribute("aria-hidden","true");document.body.appendChild(b);return b;
});
function go(b,x,y){b.style.transform="translate("+x+"px,"+y+"px) rotate("+(Math.random()*40-20)+"deg)"}
function roam(){bugs.forEach(function(b){go(b,Math.random()*(innerWidth-40),70+Math.random()*(innerHeight-150))})}
roam();setInterval(roam,3800);
var i=0;addEventListener("pointerdown",function(e){go(bugs[i++%bugs.length],e.clientX-14,e.clientY-30)});
})();
