/* Mappet Bootcamp: bitirme sertifikası. Belge tarayıcıda çizilir (A4 yatay, 300 dpi); ad ve ilerleme hiçbir yere gönderilmez.
   Açılma şartı: kursun bütün dersleri açık ve geçilmiş, son dersin (mezuniyet projesi) oyundaki listesi de işaretli. */
(function () {
  'use strict';

  var W = 3508, H = 2480, KAYIT = 'mappet-bootcamp', BELGE = 'mappet-sertifika', AYLAR = 'Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık'.split(' ');
  var S = window.BootSimge, kutu = document.querySelector('.boot-sertifika');
  if (!kutu) return;
  var veri = JSON.parse(document.getElementById('boot-veri').textContent), tuval = sec('canvas'), form = sec('form'), alan = sec('#sertifika-ad'), bekleyen = 0;

  function sec(s) { return kutu.querySelector(s); }
  function depo(ad) { try { return JSON.parse(localStorage.getItem(ad)) || {}; } catch (e) { return {}; } }
  function yaz(ad, v) { try { localStorage.setItem(ad, JSON.stringify(v)); } catch (e) { /* gizli sekme */ } }

  /** { biten, acik, tam }: "Kendi oyununda yap" listesi beklerken ders geçilmiş sayılır, yalnız son derste sayılmaz. */
  function durum() {
    var adim = depo(KAYIT).adim || {}, biten = veri.dersler.filter(function (d, i) {
      var son = veri.tam && i === veri.dersler.length - 1, b = adim[d.slug] || {};
      for (var a = 0; a < d.adim; a++) if (!b[a] && (son || d.oyunda.indexOf(a) < 0)) return false;
      return true;
    });
    return { biten: biten, tam: veri.tam && biten.length === veri.dersler.length };
  }

  // ---- Çizim ----

  /** Belgenin çevresi dünyanın blokları: kolaydan zora toprak, taş, nether tuğlası. */
  function cerceve(c, resim) {
    var X = 28, Y = 20, tohum = 7, bw = W / X, bh = H / Y;
    function zar() { tohum = (tohum * 16807) % 2147483647; return tohum / 2147483647; }
    c.imageSmoothingEnabled = false;
    for (var y = 0; y < Y; y++) for (var x = 0; x < X; x++) {
      if (x && y && x < X - 1 && y < Y - 1) continue;
      var k = (x + 0.5) / X * 3 + (zar() - 0.5) * 0.7, l = Math.round(x * bw), u = Math.round(y * bh);
      c.drawImage(resim[k < 1 ? 0 : k < 2 ? 1 : 2], l, u, Math.round((x + 1) * bw) - l, Math.round((y + 1) * bh) - u);
    }
    c.imageSmoothingEnabled = true;
    c.fillStyle = '#11120e'; c.fillRect(bw - 14, bh - 14, W - 2 * bw + 28, H - 2 * bh + 28);
    c.fillStyle = '#fbfbf7'; c.fillRect(bw, bh, W - 2 * bw, H - 2 * bh);
  }
  function yazi(c, metin, x, y, bicim, renk) { c.font = bicim; c.fillStyle = renk; c.fillText(metin, x, y); }
  function sigdir(c, metin, en, boy, bicim) { do { c.font = bicim.replace('$', boy); boy -= 4; } while (c.measureText(metin).width > en && boy > 60); return c.font; }
  function paragraf(c, metin, x, y, en, ara) {
    var satir = '';
    metin.split(' ').forEach(function (s) {
      if (c.measureText(satir + s).width > en) { c.fillText(satir, x, y); y += ara; satir = ''; }
      satir += s + ' ';
    });
    c.fillText(satir, x, y);
  }

  function ciz(ad, tarih, r) {
    var c = tuval.getContext('2d'), SOL = 330, KOYU = '#22231e', SOLUK = '#5f6157', YESIL = '#3a7a1c', SAG = 2520, gecerli = !!tarih;
    c.setTransform(1, 0, 0, 1, 0, 0); c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    cerceve(c, r.zemin);
    yazi(c, 'Mappet Bootcamp', SOL - 6, 500, '400 230px "Jersey 10"', YESIL);
    yazi(c, 'Kurs bitirme sertifikası', SOL, 625, '500 82px Rubik', SOLUK);
    yazi(c, ad, SOL - 8, 1060, sigdir(c, ad, SAG - SOL - 190, 250, '700 $px Rubik'), gecerli ? KOYU : '#b4b6aa');
    c.fillStyle = KOYU; c.font = '400 66px Rubik';
    paragraf(c, 'Kolay, orta ve zor seviyenin ' + veri.plan + ' dersini, kod görevlerini ve mezuniyet projesini tamamladı. Mappet ile komut, özel eşya, NPC, görev, yetenek, arayüz ve boss arenası kurmayı uygulayarak öğrendi.', SOL, 1230, SAG - SOL - 230, 102);

    // Sağda üç seviyenin projesi, haritadaki yuvalarla.
    var kutuX = SAG + 60, boy = 300;
    c.fillStyle = '#22231e'; c.fillRect(kutuX + boy / 2 - 14, 420, 28, 1240);
    veri.projeler.forEach(function (p, i) {
      var y = 380 + i * 500;
      c.fillStyle = '#11120e'; c.fillRect(kutuX - 14, y - 14, boy + 28, boy + 28);
      c.fillStyle = '#ffe58a'; c.fillRect(kutuX, y, boy, boy); c.fillStyle = '#8a5f0c'; c.fillRect(kutuX + 18, y + 18, boy - 18, boy - 18); c.fillStyle = '#e0a92b'; c.fillRect(kutuX + 18, y + 18, boy - 36, boy - 36);
      c.imageSmoothingEnabled = false; c.drawImage(r.simge[i], kutuX + 54, y + 54, boy - 108, boy - 108); c.imageSmoothingEnabled = true;
      yazi(c, p.seviye, kutuX + boy + 50, y + 130, '400 104px "Jersey 10"', KOYU);
      paragrafSag(c, p.ad, kutuX + boy + 50, y + 200);
    });

    // Tarih ve imza
    yazi(c, gecerli ? tarih : 'Bitirdiğin gün', SOL, 2010, '500 72px Rubik', gecerli ? KOYU : '#b4b6aa');
    c.fillStyle = '#c9cbbf'; c.fillRect(SOL, 2050, 700, 5); c.fillRect(1330, 2050, 1180, 5);
    yazi(c, 'Bitirme tarihi', SOL, 2125, '400 50px Rubik', SOLUK);
    if (gecerli) yazi(c, 'Barış Keser', 1400, 2000, '400 260px Allura', '#1b2f6b');
    yazi(c, 'Barış Keser, Mappet Bootcamp', 1330, 2125, '400 50px Rubik', SOLUK);
    yazi(c, 'mappet.bariskeser.com/bootcamp adresindeki kursun bitirildiğini gösterir. Resmî bir yeterlik belgesi değildir.', SOL, 2275, '400 38px Rubik', SOLUK);
    if (!gecerli) {
      c.save(); c.translate(W / 2, H / 2 + 120); c.rotate(-0.42); c.textAlign = 'center';
      yazi(c, 'ÖRNEK', 0, 160, '400 900px "Jersey 10"', 'rgb(58 122 28 / .13)'); c.restore();
    }
  }
  function paragrafSag(c, metin, x, y) { c.font = '400 54px Rubik'; c.fillStyle = '#5f6157'; metin.split('|').forEach(function (s, i) { c.fillText(s, x, y + i * 66); }); }

  function resim(adres) { return new Promise(function (coz, at) { var i = new Image(); i.onload = function () { coz(i); }; i.onerror = at; i.src = adres; }); }
  var hazir = Promise.all([
    Promise.all(veri.zemin.map(function (z) { return resim(S.zemin(z)); })), Promise.all(veri.projeler.map(function (p) { return resim(S.simge(p.simge)); })),
    Promise.all(['400 90px "Jersey 10"', '400 60px Rubik', '500 60px Rubik', '700 60px Rubik', '400 90px Allura'].map(function (f) { return document.fonts.load(f, 'Barış ğüşiöçİĞÜŞÖÇ 126'); }))
  ]).then(function (l) { return { zemin: l[0], simge: l[1] }; });

  // ---- PDF: tek sayfa, içinde belgenin resmi ----

  function pdf(jpeg) {
    var parca = [], yer = [], boy = 0, k = new TextEncoder();
    function ekle(x) { if (typeof x === 'string') x = k.encode(x); parca.push(x); boy += x.length; }
    function nesne(no, govde) { yer[no] = boy; ekle(no + ' 0 obj\n' + govde + '\nendobj\n'); }
    ekle('%PDF-1.4\n');
    nesne(1, '<< /Type /Catalog /Pages 2 0 R /Lang (tr) >>');
    nesne(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    nesne(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 841.89 595.28] /Resources << /XObject << /Im 5 0 R >> >> /Contents 4 0 R >>');
    var ic = 'q 841.89 0 0 595.28 0 0 cm /Im Do Q';
    nesne(4, '<< /Length ' + ic.length + ' >>\nstream\n' + ic + '\nendstream');
    yer[5] = boy; ekle('5 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + W + ' /Height ' + H + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpeg.length + ' >>\nstream\n');
    ekle(jpeg); ekle('\nendstream\nendobj\n');
    nesne(6, '<< /Title (Mappet Bootcamp bitirme sertifikasi) >>');
    var bas = boy;
    ekle('xref\n0 7\n0000000000 65535 f \n' + [1, 2, 3, 4, 5, 6].map(function (n) { return ('0000000000' + yer[n]).slice(-10) + ' 00000 n \n'; }).join(''));
    ekle('trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n' + bas + '\n%%EOF\n');
    return new Blob(parca, { type: 'application/pdf' });
  }
  function indir(blob, ad) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = ad; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
  }

  // ---- Sayfa ----

  function bugun() { var t = new Date(); return t.getDate() + ' ' + AYLAR[t.getMonth()] + ' ' + t.getFullYear(); }
  function goster() {
    var d = durum(), b = depo(BELGE), ad = alan.value.trim();
    kutu.classList.toggle('acik', d.tam);
    sec('.srt-kilitli').hidden = d.tam; form.hidden = !d.tam;
    if (d.tam && !b.tarih) { b.tarih = bugun(); yaz(BELGE, b); }
    if (!d.tam) {
      sec('.xp i').style.width = d.biten.length / veri.plan * 100 + '%'; sec('.xp b').textContent = d.biten.length;
      sec('.xp-yazi').textContent = d.biten.length + ' / ' + veri.plan + ' ders bitti';
      var sira = veri.dersler.filter(function (x) { return d.biten.indexOf(x) < 0; })[0], git = sec('.srt-git');
      git.textContent = sira ? (d.biten.length ? 'Devam et: ' : 'Başla: ') + sira.baslik : 'Haritaya dön'; git.href = sira ? sira.adres : './#harita';
    }
    hazir.then(function (r) { ciz(d.tam ? ad || 'Adını yaz' : 'Senin adın', d.tam && ad ? b.tarih : '', r); kutu.classList.add('cizildi'); });
    Array.prototype.forEach.call(form.querySelectorAll('button[data-tur]'), function (x) { x.disabled = !ad; });
  }

  alan.value = depo(BELGE).ad || '';
  alan.addEventListener('input', function () { var b = depo(BELGE); b.ad = alan.value.trim(); yaz(BELGE, b); clearTimeout(bekleyen); bekleyen = setTimeout(goster, 120); });
  form.addEventListener('submit', function (o) { o.preventDefault(); });
  form.addEventListener('click', function (o) {
    var d = o.target.closest('button[data-tur]');
    if (!d || !alan.value.trim()) return;
    clearTimeout(bekleyen); goster();
    hazir.then(function () {
      if (d.dataset.tur === 'png') tuval.toBlob(function (b) { indir(b, 'mappet-bootcamp-sertifika.png'); }, 'image/png');
      else tuval.toBlob(function (b) { b.arrayBuffer().then(function (x) { indir(pdf(new Uint8Array(x)), 'mappet-bootcamp-sertifika.pdf'); }); }, 'image/jpeg', 0.93);
    });
  });
  // Discord ile giriş yapmışsa adı yalnız öneri olarak yazar; öğrenci değiştirebilir.
  if (!alan.value && window.WikiDiscord) window.WikiDiscord.ben().then(function (b) { if (b && b.ad && !alan.value) { alan.value = b.ad; goster(); } });
  document.addEventListener('bootcamp:kayit-degisti', goster);
  addEventListener('storage', goster);
  goster();
})();
