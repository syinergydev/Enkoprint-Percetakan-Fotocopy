(function(){
  var WA='https://wa.me/6287855604896?text=';
  var rp=function(n){return 'Rp '+Math.round(n).toLocaleString('id-ID');};
  var P=[
    {id:'idcard',name:'ID card (8.4 x 5.6 cm)',unit:'pcs',normal:20000,spesial:15000,min:6,minTxt:'6 pcs'},
    {id:'kartu1',name:'Kartu nama 1 sisi',unit:'box (100 pcs)',normal:40000,spesial:35000,min:5,minTxt:'5 box'},
    {id:'kartu2',name:'Kartu nama 2 sisi',unit:'box (100 pcs)',normal:60000,spesial:55000,min:5,minTxt:'5 box'},
    {id:'stiker',name:'Stiker vinyl A3+ per lembar',unit:'lembar',normal:10000,spesial:7500,min:5,minTxt:'5 lembar'},
    {id:'banner',name:'Banner',unit:'meter',normal:20000,spesial:18000,min:30,minTxt:'30 meter'},
    {id:'poster',name:'Poster artpaper A3+',unit:'lembar',normal:8000,spesial:7000,min:5,minTxt:'5 lembar'},
    {id:'stempel',name:'Stempel',unit:'pcs',normal:90000,spesial:80000,min:5,minTxt:'5 pcs'},
    {id:'yasin',name:'Buku yasin & tahlil',unit:'buku',normal:7000,spesial:6000,min:50,minTxt:'50 buku'},
    {id:'laminasi',name:'Laminating A4 / F4',unit:'lembar',normal:4000,spesial:4000,min:1,minTxt:'1 lembar'},
    {id:'dtfa4',name:'Sablon DTF A4 (20 x 30 cm)',unit:'lembar',normal:25000,spesial:25000,min:1,minTxt:'1 lembar'},
    {id:'dtfa3',name:'Sablon DTF A3 (30 x 40 cm)',unit:'lembar',normal:35000,spesial:35000,min:1,minTxt:'1 lembar'},
    {id:'dtfa2',name:'Sablon DTF A2 (40 x 50 cm)',unit:'lembar',normal:50000,spesial:50000,min:1,minTxt:'1 lembar'}
  ];
  function $(id){return document.getElementById(id);}
  var sel=$('calc-prod'), qty=$('calc-qty'), out=$('calc-out');
  if(sel){
    P.forEach(function(p){var o=document.createElement('option');o.value=p.id;o.textContent=p.name;sel.appendChild(o);});
    function calc(){
      var p=P.filter(function(x){return x.id===sel.value;})[0];
      var n=Math.max(1,parseInt(qty.value,10)||1);
      var spesialOn=n>=p.min && p.spesial!==p.normal;
      var unit=spesialOn?p.spesial:p.normal, total=unit*n;
      var tip=spesialOn?'Harga spesial sudah berlaku.':(p.spesial!==p.normal?'Tambah jumlah hingga '+p.minTxt+' untuk harga spesial.':'');
      out.innerHTML='<span>Estimasi total</span><b>'+rp(total)+'</b><small>'+n+' '+p.unit+' × '+rp(unit)+'. '+tip+' Belum termasuk desain dan ongkir.</small>';
      var msg=encodeURIComponent('Halo ENKOPRINT, saya ingin pesan '+p.name+' sebanyak '+n+' '+p.unit+'. Estimasi '+rp(total)+'.');
      $('calc-wa').href=WA+msg;
    }
    sel.addEventListener('change',calc); qty.addEventListener('input',calc); calc();
  }
  var pk=$('pack-qty'), pout=$('pack-out');
  if(pk){
    function packCalc(){
      var n=Math.max(1,parseInt(pk.value,10)||1);
      pout.innerHTML='<span>Estimasi total</span><b>'+rp(n*60000)+'</b><small>'+n+' pack (isi '+(n*100)+' pcs) × Rp 60.000. Belum termasuk desain.</small>';
      $('pack-wa').href=WA+encodeURIComponent('Halo ENKOPRINT, saya ingin pesan undangan mini / buwuh '+n+' pack (isi '+(n*100)+' pcs). Estimasi '+rp(n*60000)+'.');
    }
    pk.addEventListener('input',packCalc); packCalc();
  }
  var sz=$('size-sel'), szout=$('size-out');
  if(sz){
    var S=[['14R','40 x 50 cm'],['12R','30 x 40 cm'],['12RS','30 x 45 cm'],['16R','50 x 60 cm'],['14RS','40 x 60 cm'],['16RS','50 x 75 cm'],['24R','60 x 80 cm'],['24RS','60 x 90 cm']];
    S.forEach(function(s){var o=document.createElement('option');o.value=s[0];o.textContent=s[0]+' — '+s[1];sz.appendChild(o);});
    function sizeShow(){
      var s=S.filter(function(x){return x[0]===sz.value;})[0];
      szout.innerHTML='<span>Ukuran dipilih</span><b>'+s[0]+'</b><small>Ukuran cetak '+s[1]+'. Harga cetak foto dan frame dikonfirmasi lewat WhatsApp.</small>';
      $('size-wa').href=WA+encodeURIComponent('Halo ENKOPRINT, saya ingin cetak foto ukuran '+s[0]+' ('+s[1]+').');
    }
    sz.addEventListener('change',sizeShow); sizeShow();
  }
  var rf=$('reservasi');
  if(rf){
    rf.addEventListener('submit',function(e){
      e.preventDefault();
      var v=function(n){return (rf.elements[n].value||'').trim();};
      var msg='Halo ENKOPRINT, saya ingin reservasi.%0ANama: '+encodeURIComponent(v('nama'))+'%0AWhatsApp: '+encodeURIComponent(v('hp'))+'%0ALayanan: '+encodeURIComponent(v('layanan'))+'%0AJumlah: '+encodeURIComponent(v('jumlah'))+'%0ATanggal ambil/acara: '+encodeURIComponent(v('tanggal'))+'%0ACatatan: '+encodeURIComponent(v('catatan'));
      window.open(WA+msg,'_blank','noopener');
    });
  }
})();
