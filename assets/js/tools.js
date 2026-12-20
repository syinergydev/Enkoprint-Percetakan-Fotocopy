/* ENKOPRINT — aplikasi & tools.
   TARIF: angka dengan ph:true adalah TARIF SEMENTARA, belum ada di materi ENKOPRINT.
   Ganti nilainya di daftar PRODUK di bawah setelah owner menyetujui harga. */
(function(){
  var WA='https://wa.me/6287855604896?text=';
  var rp=function(n){return 'Rp '+Math.round(n).toLocaleString('id-ID');};
  function $(id){return document.getElementById(id);}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}

  /* ---------- daftar produk & tarif ---------- */
  var PRODUK=[
    /* Cetak (tarif dari daftar harga ENKOPRINT) */
    {cat:'Cetak',id:'idcard',name:'ID card (8.4 x 5.6 cm)',unit:'pcs',normal:20000,spesial:15000,min:6,minTxt:'6 pcs'},
    {cat:'Cetak',id:'kartu1',name:'Kartu nama 1 sisi',unit:'box (100 pcs)',normal:40000,spesial:35000,min:5,minTxt:'5 box'},
    {cat:'Cetak',id:'kartu2',name:'Kartu nama 2 sisi',unit:'box (100 pcs)',normal:60000,spesial:55000,min:5,minTxt:'5 box'},
    {cat:'Cetak',id:'stiker',name:'Stiker vinyl A3+',unit:'lembar',normal:10000,spesial:7500,min:5,minTxt:'5 lembar'},
    {cat:'Cetak',id:'banner',name:'Banner',unit:'meter',normal:20000,spesial:18000,min:30,minTxt:'30 meter'},
    {cat:'Cetak',id:'poster',name:'Poster artpaper A3+',unit:'lembar',normal:8000,spesial:7000,min:5,minTxt:'5 lembar'},
    {cat:'Cetak',id:'laminasi',name:'Laminating A4 / F4',unit:'lembar',normal:4000,spesial:4000,min:1,minTxt:'1 lembar'},
    {cat:'Cetak',id:'kalender',name:'Kalender dinding 2027',unit:'pcs',normal:4500,spesial:4500,min:1,minTxt:'1 pcs'},
    {cat:'Cetak',id:'jilid',name:'Jilid proposal',unit:'buku',normal:3000,spesial:3000,min:1,minTxt:'1 buku'},
    {cat:'Cetak',id:'yasin',name:'Buku yasin & tahlil',unit:'buku',normal:7000,spesial:6000,min:50,minTxt:'50 buku'},
    {cat:'Cetak',id:'piala',name:'Piala kejuaraan',unit:'pcs',normal:25000,spesial:25000,min:1,minTxt:'1 pcs',ph:true},
    {cat:'Cetak',id:'stempel',name:'Stempel',unit:'pcs',normal:90000,spesial:80000,min:5,minTxt:'5 pcs'},
    {cat:'Cetak',id:'brosur',name:'Brosur / flyer A4',unit:'lembar',normal:1500,spesial:1500,min:1,minTxt:'1 lembar',ph:true},
    {cat:'Cetak',id:'nota',name:'Nota NCR (per rim)',unit:'rim',normal:150000,spesial:150000,min:1,minTxt:'1 rim',ph:true},
    {cat:'Cetak',id:'plakat',name:'Plakat / pamflet',unit:'lembar',normal:20000,spesial:20000,min:1,minTxt:'1 lembar',ph:true},
    /* Sablon kaos (DTF) */
    {cat:'Sablon kaos',id:'dtfa4',name:'Sablon DTF A4 (20 x 30 cm)',unit:'lembar',normal:25000,spesial:25000,min:1,minTxt:'1 lembar'},
    {cat:'Sablon kaos',id:'dtfa3',name:'Sablon DTF A3 (30 x 40 cm)',unit:'lembar',normal:35000,spesial:35000,min:1,minTxt:'1 lembar'},
    {cat:'Sablon kaos',id:'dtfa2',name:'Sablon DTF A2 (40 x 50 cm)',unit:'lembar',normal:50000,spesial:50000,min:1,minTxt:'1 lembar'},
    {cat:'Sablon kaos',id:'dtfm',name:'Sablon DTF meteran (per meter)',unit:'meter',normal:65000,spesial:65000,min:1,minTxt:'1 meter'},
    {cat:'Sablon kaos',id:'press',name:'Tambahan press',unit:'sisi',normal:10000,spesial:10000,min:1,minTxt:'1 sisi'},
    /* Undangan */
    {cat:'Undangan',id:'mini',name:'Undangan mini / buwuh (isi 100 pcs)',unit:'pack',normal:60000,spesial:60000,min:1,minTxt:'1 pack'},
    {cat:'Undangan',id:'katalog',name:'Undangan cetak katalog',unit:'pcs',normal:1000,spesial:1000,min:1,minTxt:'1 pcs',ph:true},
    {cat:'Undangan',id:'digital',name:'Undangan digital (express 1 hari)',unit:'paket',normal:150000,spesial:150000,min:1,minTxt:'1 paket',ph:true},
    {cat:'Undangan',id:'xbanner',name:'Paket X-banner wedding',unit:'paket',normal:350000,spesial:350000,min:1,minTxt:'1 paket',ph:true},
    {cat:'Undangan',id:'label',name:'Label souvenir / nama undangan',unit:'lembar',normal:5000,spesial:5000,min:1,minTxt:'1 lembar',ph:true},
    /* Foto & frame */
    {cat:'Foto & frame',id:'f4r',name:'Cetak foto 4R',unit:'lembar',normal:3000,spesial:3000,min:1,minTxt:'1 lembar',ph:true},
    {cat:'Foto & frame',id:'f8r',name:'Cetak foto 8R',unit:'lembar',normal:8000,spesial:8000,min:1,minTxt:'1 lembar',ph:true},
    {cat:'Foto & frame',id:'f12r',name:'Cetak foto 12R',unit:'lembar',normal:15000,spesial:15000,min:1,minTxt:'1 lembar',ph:true},
    {cat:'Foto & frame',id:'f16r',name:'Cetak foto 16R',unit:'lembar',normal:30000,spesial:30000,min:1,minTxt:'1 lembar',ph:true},
    {cat:'Foto & frame',id:'f24rs',name:'Cetak foto 24RS',unit:'lembar',normal:70000,spesial:70000,min:1,minTxt:'1 lembar',ph:true},
    {cat:'Foto & frame',id:'frame',name:'Frame Jasmine 4R–12RS',unit:'pcs',normal:35000,spesial:35000,min:1,minTxt:'1 pcs',ph:true},
    {cat:'Foto & frame',id:'pigura',name:'Paket pigura + foto 16RS (40 x 60 cm)',unit:'paket',normal:150000,spesial:150000,min:1,minTxt:'1 paket',ph:true}
  ];

  /* ---------- kalkulator harga ---------- */
  var cat=$('calc-cat'), prod=$('calc-prod'), qty=$('calc-qty'), out=$('calc-out'), wa=$('calc-wa');
  if(cat){
    var cats=[]; PRODUK.forEach(function(p){if(cats.indexOf(p.cat)<0)cats.push(p.cat);});
    cats.forEach(function(c){var o=document.createElement('option');o.value=c;o.textContent=c;cat.appendChild(o);});
    var fillProd=function(){
      prod.innerHTML='';
      PRODUK.filter(function(p){return p.cat===cat.value;}).forEach(function(p){
        var o=document.createElement('option');o.value=p.id;o.textContent=p.name+(p.ph?' (tarif sementara)':'');prod.appendChild(o);
      });
    };
    var calc=function(){
      var p=PRODUK.filter(function(x){return x.id===prod.value;})[0];
      if(!p) return;
      var n=Math.max(1,parseInt(qty.value,10)||1);
      var on=n>=p.min && p.spesial!==p.normal;
      var unit=on?p.spesial:p.normal, total=unit*n;
      var tip=on?'Harga spesial sudah berlaku.':(p.spesial!==p.normal?'Tambah jumlah hingga '+p.minTxt+' untuk harga spesial.':'');
      var note=p.ph?' Tarif sementara, akan dikonfirmasi admin.':'';
      out.innerHTML='<span>Estimasi total</span><b>'+rp(total)+'</b><small>'+n+' '+p.unit+' × '+rp(unit)+'. '+tip+note+' Belum termasuk desain dan ongkir.</small>';
      wa.href=WA+encodeURIComponent('Halo ENKOPRINT, saya ingin pesan '+p.name+' sebanyak '+n+' '+p.unit+'. Estimasi '+rp(total)+'.');
    };
    cat.addEventListener('change',function(){fillProd();calc();});
    prod.addEventListener('change',calc); qty.addEventListener('input',calc);
    fillProd(); calc();
  }

  /* ---------- huruf timbul (konsep kalkulator huruf 3D) ---------- */
  var ht=$('hf-text');
  if(ht){
    var BAHAN={galv:{f:1,n:'Plat galvanis'},stain:{f:1.6,n:'Stainless'},akrilik:{f:1.3,n:'Akrilik'}};
    var PASANG={dinding:{h:150000,n:'Pasang di dinding'},tiang:{h:250000,n:'Pasang di tiang'},tanpa:{h:0,n:'Tanpa pemasangan'}};
    var hfa=function(){
      var t=(ht.value||'ENKOPRINT').slice(0,30);
      var huruf=t.replace(/\s/g,'').length||1;
      var tinggi=Math.max(5,Math.min(100,parseInt($('hf-size').value,10)||30));
      var b=BAHAN[$('hf-bahan').value], p=PASANG[$('hf-pasang').value];
      var lampu=$('hf-lampu').checked;
      var harga=huruf*tinggi*6000*b.f*(lampu?1.3:1)+p.h;
      harga=Math.ceil(harga/1000)*1000;
      var prev=$('hf-prev');
      prev.textContent=t;
      prev.style.fontFamily=$('hf-font').value;
      prev.style.color=$('hf-color').value;
      prev.style.fontWeight=$('hf-tebal').checked?'800':'500';
      prev.style.fontSize=Math.round(tinggi*0.9)+'px';
      prev.style.textShadow=lampu?'0 0 14px rgba(255,220,140,.9),0 0 4px #fff':'0 1px 0 #cfd6e8,0 2px 0 #b9c3dc,0 3px 0 #a3aecb,0 6px 10px rgba(11,29,79,.35)';
      $('hf-out').innerHTML='<span>Estimasi sementara</span><b>'+rp(harga)+'</b><small>'+huruf+' huruf, tinggi '+tinggi+' cm, '+b.n+', '+(lampu?'dengan lampu':'tanpa lampu')+', '+p.n+'. Tarif sementara, dikonfirmasi admin.</small>';
      wa.href=WA+encodeURIComponent('Halo ENKOPRINT, saya ingin huruf timbul "'+t+'" tinggi '+tinggi+' cm, '+b.n+', '+(lampu?'dengan lampu':'tanpa lampu')+'. Estimasi '+rp(harga)+'.');
    };
    var hwa=$('hf-wa');
    ['input','change'].forEach(function(ev){
      ['hf-text','hf-font','hf-color','hf-tebal','hf-size','hf-bahan','hf-pasang','hf-lampu'].forEach(function(id){$(id).addEventListener(ev,hfa);});
    });
    hfa();
  }

  /* ---------- numerator ---------- */
  var nst=$('num-start');
  if(nst){
    var nprev=$('num-prev');
    var nump=function(){
      var a=parseInt(nst.value,10)||1, c=Math.min(60,Math.max(1,parseInt($('num-count').value,10)||10));
      var pre=$('num-prefix').value||'';
      var h='';
      for(var i=0;i<c;i++){h+='<div class="num-item">'+esc(pre)+esc(String(a+i).padStart(3,'0'))+'</div>';}
      nprev.className='num-sheet '+$('num-orient').value.replace('p','num-portrait').replace('l','num-landscape')+' '+$('num-style').value;
      nprev.innerHTML=h;
    };
    ['input','change'].forEach(function(ev){['num-start','num-count','num-prefix','num-orient','num-style'].forEach(function(id){$(id).addEventListener(ev,nump);});});
    nump();
    $('num-print').addEventListener('click',function(){
      var w=window.open('','_blank'); if(!w) return;
      w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Numerator ENKOPRINT</title><style>body{font-family:Arial,sans-serif;margin:24px}.g{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.i{border:1px solid #333;padding:14px;text-align:center;font-size:22px;font-weight:700}.b .i{font-weight:900}.s .i{font-style:italic}</style></head><body><div class="g '+($('num-style').value==='b'?'b':$('num-style').value==='s'?'s':'')+'">'+nprev.innerHTML.replace(/num-item/g,'i')+'</div></body></html>');
      w.document.close(); w.focus(); w.print();
    });
  }

  /* ---------- cetak foto ---------- */
  var pf=$('ph-file');
  if(pf){
    var SZ={'4R':[10,15],'5R':[12.7,17.8],'6R':[15,20],'8R':[20,25],'10R':[21,25.4],'12R':[30,40],'12RS':[30,45],'14R':[40,50],'14RS':[40,60],'16R':[50,60],'16RS':[50,75],'24R':[60,80],'24RS':[60,90]};
    var ps=$('ph-size'), cv=$('ph-canvas'), ctx=cv.getContext('2d'), img=null, pout=$('ph-out');
    Object.keys(SZ).forEach(function(k){var o=document.createElement('option');o.value=k;o.textContent=k+' ('+SZ[k][0]+' x '+SZ[k][1]+' cm)';ps.appendChild(o);});
    var pid={'4R':'f4r','8R':'f8r','12R':'f12r','16R':'f16r','24RS':'f24rs'};
    var draw=function(){
      var s=SZ[ps.value], W=600, H=Math.round(W*s[1]/s[0]);
      cv.width=W; cv.height=H; ctx.fillStyle='#ffffff'; ctx.fillRect(0,0,W,H);
      var pr=PRODUK.filter(function(x){return x.id===pid[ps.value];})[0];
      pout.innerHTML=pr?'<span>Estimasi cetak</span><b>'+rp(pr.normal)+' / lembar</b><small>Tarif sementara. Belum termasuk frame dan desain.</small>':'<span>Ukuran dipilih</span><b>'+ps.value+'</b><small>Harga dikonfirmasi lewat WhatsApp.</small>';
      if(!img){ctx.fillStyle='#8a94b3';ctx.font='20px Arial';ctx.textAlign='center';ctx.fillText('Unggah foto untuk melihat hasil',W/2,H/2);return;}
      var zoom=parseInt($('ph-zoom').value,10)/100, ox=parseInt($('ph-x').value,10)/100, oy=parseInt($('ph-y').value,10)/100;
      var pad=$('ph-mode').value==='border'?Math.round(W*0.05):0;
      var bw=W-pad*2, bh=H-pad*2;
      var sc=Math.max(bw/img.width,bh/img.height)*zoom;
      var dw=img.width*sc, dh=img.height*sc;
      var dx=pad+(bw-dw)/2+ox*(dw-bw)*0.5, dy=pad+(bh-dh)/2+oy*(dh-bh)*0.5;
      ctx.save(); ctx.beginPath(); ctx.rect(pad,pad,bw,bh); ctx.clip(); ctx.drawImage(img,dx,dy,dw,dh); ctx.restore();
      var f=$('ph-filter').value;
      if(f!=='none'){
        var d=ctx.getImageData(0,0,W,H), px=d.data;
        for(var i=0;i<px.length;i+=4){
          var r=px[i],g=px[i+1],b=px[i+2];
          if(f==='bw'){var y=0.3*r+0.59*g+0.11*b;px[i]=px[i+1]=px[i+2]=y;}
          else {px[i]=Math.min(255,r*1.08+12);px[i+1]=g*1.02;px[i+2]=b*0.9;}
        }
        ctx.putImageData(d,0,0);
      }
    };
    ['change','input'].forEach(function(ev){['ph-size','ph-zoom','ph-x','ph-y','ph-filter','ph-mode'].forEach(function(id){$(id).addEventListener(ev,draw);});});
    pf.addEventListener('change',function(){
      var f=pf.files&&pf.files[0]; if(!f) return;
      var r=new FileReader(); r.onload=function(e){var im=new Image();im.onload=function(){img=im;draw();};im.src=e.target.result;}; r.readAsDataURL(f);
    });
    $('ph-dl').addEventListener('click',function(){
      if(!img){alert('Unggah foto dulu.');return;}
      var a=document.createElement('a'); a.download='cetak-foto-'+ps.value+'.jpg'; a.href=cv.toDataURL('image/jpeg',0.92); a.click();
    });
    draw();
  }
})();
