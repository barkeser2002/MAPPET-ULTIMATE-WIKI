/* Mappet Bootcamp: ders sayfası, kod editörü, oyun ekranı ve ilerleme kaydı.
   Öğrencinin kodu burada değil, isci.js'te (Web Worker) çalışır. */
(function () {
  'use strict';

  var kok = new URL(document.documentElement.dataset.kok || './', location.href);
  var SURUM = (document.currentScript && new URL(document.currentScript.src).search) || '';
  var S = window.BootSimge;

  function sec(s, e) { return (e || document).querySelector(s); }
  function hepsi(s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); }
  function yap(etiket, sinif, yazi) {
    var e = document.createElement(etiket);
    if (sinif) e.className = sinif;
    if (yazi !== undefined) e.textContent = yazi;
    return e;
  }
  function dugme(sinif, yazi, tikla) { var d = yap('button', sinif, yazi); d.type = 'button'; if (tikla) d.addEventListener('click', tikla); return d; }

  // ---- İlerleme: yalnız bu tarayıcıda durur ----

  var ANAHTAR = 'mappet-bootcamp';
  var kayit = { ad: '', adim: {}, taslak: {}, canli: {}, son: '', ses: 1 };
  function oku() {
    try {
      var k = JSON.parse(localStorage.getItem(ANAHTAR) || '{}');
      for (var a in kayit) if (k[a] !== undefined && k[a] !== null && typeof k[a] === typeof kayit[a]) kayit[a] = k[a];
    } catch (e) { /* gizli sekme ya da bozuk kayıt */ }
  }
  /** Son kaydı okur, bu sayfada yapılan değişiklikleri üstüne yeniden uygular. Böylece iki sekme
      açıkken biri ötekinin ilerlemesini silmez. ne: değişikliğin adı; aynı adla gelen eskisinin yerine geçer. */
  var degisen = {};
  function sakla(ne, degistir) {
    degisen[ne] = degistir;
    oku();
    for (var a in degisen) degisen[a](kayit);
    try { localStorage.setItem(ANAHTAR, JSON.stringify(kayit)); } catch (e) { /* yer yok ya da gizli sekme */ }
  }
  oku();
  function bitti(ders, no) { return !!(kayit.adim[ders] && kayit.adim[ders][no]); }
  function bitir(ders, no) { sakla('adim/' + ders + '/' + no, function (k) { (k.adim[ders] = k.adim[ders] || {})[no] = 1; }); }
  function sayi(ders) { return Object.keys(kayit.adim[ders] || {}).length; }
  /** Sitenin öteki parçalarına haber: bootcamp:ilerledi { ders, no, dersBitti, seviyeBitti }, bootcamp:sifirlandi.
      Dışarıdan gelen: bootcamp:kayit-degisti (ANAHTAR altındaki kayıt değişti, sayfa yeniden okusun). */
  function haber(ad, detay) { document.dispatchEvent(new CustomEvent('bootcamp:' + ad, { detail: detay })); }

  // ---- § renkleri ----

  var RENKLER = { 0: '#000000', 1: '#0000aa', 2: '#00aa00', 3: '#00aaaa', 4: '#aa0000', 5: '#aa00aa', 6: '#ffaa00', 7: '#aaaaaa', 8: '#6f6f6f', 9: '#5b6bff', a: '#55ff55', b: '#55ffff', c: '#ff5555', d: '#ff55ff', e: '#ffff55', f: '#ffffff' };
  var RENK_ADI = { a: 'yeşil', b: 'açık mavi', c: 'kırmızı', d: 'pembe', e: 'sarı', f: 'beyaz', 6: 'altın', 7: 'gri', 9: 'mavi', 2: 'koyu yeşil', 3: 'turkuaz', 4: 'koyu kırmızı', 5: 'mor', 8: 'koyu gri', 1: 'lacivert', 0: 'siyah' };

  /** "§aMerhaba" yazısını renkli parçalara çevirir. */
  function renkli(yazi) {
    var f = document.createDocumentFragment(), renk = null, bicim = '';
    String(yazi).split(/(§.)/).forEach(function (p) {
      if (/^§.$/.test(p)) {
        var k = p[1].toLowerCase();
        if (RENKLER[k]) { renk = RENKLER[k]; bicim = ''; } else if (k === 'r') { renk = null; bicim = ''; } else if ('lonm'.indexOf(k) >= 0) bicim += k;
        return;
      }
      if (!p) return;
      var s = yap('span', '', p);
      if (renk) s.style.color = renk;
      if (bicim.indexOf('l') >= 0) s.style.fontWeight = '700';
      if (bicim.indexOf('o') >= 0) s.style.fontStyle = 'italic';
      if (/[nm]/.test(bicim)) s.style.textDecoration = (bicim.indexOf('n') >= 0 ? 'underline ' : '') + (bicim.indexOf('m') >= 0 ? 'line-through' : '');
      f.appendChild(s);
    });
    return f;
  }

  // ---- Sesler: oyunun sesleri değil, WebAudio ile üretilen temsili tonlar ----

  var ses = null;
  function cal(ad, perde, siddet) {
    if (!kayit.ses || siddet <= 0) return;
    try {
      ses = ses || new (window.AudioContext || window.webkitAudioContext)();
      if (ses.state === 'suspended') ses.resume();
      var t = ses.currentTime, p = Math.max(0.5, Math.min(2, Number(perde) || 1));
      var ton = function (hz, bas, sure, tur, guc) {
        var o = ses.createOscillator(), g = ses.createGain();
        o.type = tur || 'triangle'; o.frequency.value = hz * p;
        g.gain.setValueAtTime(0.0001, t + bas); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, (guc || 0.12) * (siddet < 1 ? siddet : 1)), t + bas + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + bas + sure);
        o.connect(g); g.connect(ses.destination); o.start(t + bas); o.stop(t + bas + sure + 0.02);
      };
      if (/levelup|challenge/.test(ad)) [523, 659, 784, 1047].forEach(function (h, i) { ton(h, i * 0.08, 0.3); });
      else if (/orb|pling|bell|chime|note/.test(ad)) { ton(1175, 0, 0.25); ton(1568, 0.05, 0.25); }
      else if (/click|button/.test(ad)) ton(900, 0, 0.05, 'square', 0.05);
      else if (/villager\.no|\.hurt|bass/.test(ad)) { ton(196, 0, 0.16, 'sawtooth', 0.07); ton(165, 0.14, 0.22, 'sawtooth', 0.07); }
      else if (/scream|ghast|wither|dragon|howl/.test(ad)) { for (var i = 0; i < 6; i++) ton(700 - i * 60, i * 0.07, 0.14, 'sawtooth', 0.06); }
      else if (/explo|thunder/.test(ad)) { ton(70, 0, 0.6, 'sawtooth', 0.16); ton(48, 0.05, 0.8, 'square', 0.1); }
      else ton(440, 0, 0.18);
    } catch (e) { /* ses yoksa sessiz devam */ }
  }

  /** Oyundaki gibi sağ üstten kayan başarım kutusu. */
  function basarim(ust, yazi, simge) {
    var b = yap('div', 'basarim'), y = yap('div');
    var r = yap('img'); r.src = S.simge(simge); r.alt = '';
    y.append(yap('strong', '', ust), yap('span', '', yazi));
    b.append(r, y);
    b.setAttribute('role', 'status');
    document.body.appendChild(b);
    setTimeout(function () { b.remove(); }, 6000);
  }

  // ---- Kod renklendirme: sitedeki sınıflarla aynı ----

  var KELIME = /^(break|case|catch|continue|default|delete|do|else|finally|for|if|in|instanceof|new|return|switch|throw|try|typeof|void|while|with)$/;
  function boya(kod) {
    return kod.replace(/(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$çğıöşüÇĞİÖŞÜ][\w$çğıöşüÇĞİÖŞÜ]*)|([&<>])/g, function (m, yorum, dizgi, sayi, ad, ozel, yer) {
      var g = m.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      if (ozel) return g;
      var sinif = yorum ? 'c' : dizgi ? 'd' : sayi ? 'n' : KELIME.test(ad) ? 'k' : /^(var|function|Math|JSON|mappet)$/.test(ad) ? 's' : /^(true|false|null|undefined)$/.test(ad) ? 'n'
        : ad === 'this' ? 'o' : /^\s*\(/.test(kod.slice(yer + m.length, yer + m.length + 6)) ? 'f' : '';
      return sinif ? '<i class="' + sinif + '">' + g + '</i>' : g;
    });
  }

  // ---- Öneriler: derslerde geçen emirler ----

  var EMIRLER = {
    c: [['getSubject()', 'olayı başlatan'], ['getObject()', 'olaydaki ikinci varlık'], ['getServer()', 'sunucu'], ['getWorld()', 'dünya'], ['getValue("")', 'olayın getirdiği bilgi'], ['cancel()', 'olayı iptal et'], ['send("")', 'herkese yaz'], ['scheduleScript(20, function (c2) { })', 'sonra çalıştır']],
    p: [['send("")', 'sohbete yaz'], ['sendActionBar("")', 'envanter çubuğunun üstüne yaz'], ['sendTitle("")', 'ekranın ortasına yaz'], ['sendSubtitle("")', 'başlığın altına yaz'], ['getName()', 'adı'], ['getHp()', 'canı'], ['getMaxHp()', 'en çok canı'], ['setHp()', 'canı ayarla'],
      ['getHunger()', 'açlık'], ['setHunger()', 'açlığı ayarla'], ['getXpLevel()', 'seviye'], ['setXp()', 'seviyeyi ayarla'], ['addXp()', 'deneyim ver'], ['getPosition()', 'konumu'], ['setPosition()', 'ışınla'], ['getStates()', 'defteri'], ['giveItem()', 'eşya ver'],
      ['isPlayer()', 'oyuncu mu'], ['isSneaking()', 'eğiliyor mu'], ['isSprinting()', 'koşuyor mu'], ['playStaticSound("", 1.0, 1.0)', 'ses çal'], ['setMotion()', 'it'], ['getMainItem()', 'elindeki eşya']],
    dunya: [['playSound("", )', 'ses çal'], ['isRaining()', 'yağmur var mı'], ['setRaining()', 'yağmuru aç, kapat'], ['getTime()', 'saat'], ['setTime()', 'saati ayarla'], ['setBlock()', 'blok koy'], ['spawnEntity("", )', 'yaratık çağır']],
    defter: [['getNumber("")', 'sayı oku'], ['setNumber("", )', 'sayı yaz'], ['add("", )', 'artır'], ['has("")', 'kayıt var mı'], ['reset("")', 'kaydı sil'], ['getString("")', 'yazı oku'], ['setString("", "")', 'yazı yaz']],
    mappet: [['createItem("minecraft:", 1)', 'eşya oluştur'], ['createBlockState("minecraft:", 0)', 'blok türü']],
    Math: [['floor()', 'aşağı yuvarla'], ['ceil()', 'yukarı yuvarla'], ['random()', '0 ile 1 arası'], ['round()', 'en yakına yuvarla'], ['max()', 'büyüğü'], ['min()', 'küçüğü']],
    liste: [['size()', 'uzunluk'], ['get()', 'sıradaki eleman']],
    sunucu: [['getAllPlayers()', 'bütün oyuncular'], ['getPlayer("")', 'adıyla bul'], ['getStates()', 'ortak defter']]
  };
  function emirler(sol, kod) {
    if (/getStates\(\)$/.test(sol)) return EMIRLER.defter;
    if (/getServer\(\)$/.test(sol)) return EMIRLER.sunucu;
    if (/getWorld\(\)$/.test(sol)) return EMIRLER.dunya;
    var ad = (/([\w$]+)$/.exec(sol) || [])[1];
    if (!ad) return null;
    if (ad === 'c' || ad === 'c2') return EMIRLER.c;
    if (EMIRLER[ad] && ad !== 'p') return EMIRLER[ad];
    var t = new RegExp('var\\s+' + ad.replace(/\$/g, '\\$') + '\\s*=\\s*([^;\\n]*)').exec(kod), d = t ? t[1] : '';
    if (/getAllPlayers\(\)/.test(d)) return EMIRLER.liste;
    if (/getStates\(\)/.test(d)) return EMIRLER.defter;
    if (/getWorld\(\)/.test(d)) return EMIRLER.dunya;
    if (/getServer\(\)$/.test(d)) return EMIRLER.sunucu;
    if (/getSubject\(\)|getObject\(\)|getPlayer\(|\.get\(/.test(d) || ad === 'p' || ad === 'o') return EMIRLER.p;
    return null;
  }

  // ---- Editör ----

  var edNo = 0;
  function Editor(kutu, degisti, calistir) {
    var self = this, bilgi = 'ed-bilgi' + ++edNo;
    this.kutu = kutu;
    kutu.innerHTML = '<div class="ed-kaydir"><pre class="ed-no" aria-hidden="true"></pre><div class="ed-alan"><div class="ed-isik" hidden></div><pre class="ed-boya" aria-hidden="true"></pre><i class="ed-imlec" hidden></i>' +
      '<textarea spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" wrap="off" aria-label="Kod editörü" aria-describedby="' + bilgi + '"></textarea></div></div>' +
      '<p id="' + bilgi + '" class="gizli">Çalıştırmak için Ctrl ve Enter. Sekme tuşu girinti ekler; editörden çıkmak için önce Escape, sonra Sekme.</p><ul class="ed-oneri" role="listbox" aria-label="Öneriler" hidden></ul>';
    this.kaydir = sec('.ed-kaydir', kutu); this.no = sec('.ed-no', kutu); this.boya = sec('.ed-boya', kutu); this.y = sec('textarea', kutu); this.isik = sec('.ed-isik', kutu); this.oneri = sec('.ed-oneri', kutu);
    this.serbest = false;
    this.y.addEventListener('input', function () { self.ciz(); self.hata(0); self.onerileriAc(); degisti(self.y.value); });
    this.y.addEventListener('keydown', function (o) { self.tus(o, calistir); });
    this.y.addEventListener('blur', function () { self.serbest = false; setTimeout(function () { self.oneriKapat(); }, 150); });
    this.y.addEventListener('click', function () { self.oneriKapat(); });
    this.kaydir.addEventListener('scroll', function () { self.oneriKapat(); });
  }
  Editor.prototype = {
    ayarla: function (kod) { this.y.value = kod; this.ciz(); this.hata(0); this.kaydir.scrollTop = this.kaydir.scrollLeft = 0; },
    deger: function () { return this.y.value; },
    ciz: function () {
      var k = this.y.value;
      this.boya.innerHTML = boya(k) + '\n';
      var n = k.split('\n').length;
      if (n !== this.satir) { this.satir = n; var s = ''; for (var i = 1; i <= n; i++) s += i + '\n'; this.no.textContent = s; }
    },
    hata: function (satir) {
      this.isik.hidden = !satir;
      if (!satir) return;
      var h = parseFloat(getComputedStyle(this.boya).lineHeight);
      this.isik.style.top = (satir - 1) * h + parseFloat(getComputedStyle(this.boya).paddingTop) + 'px';
      this.isik.style.height = h + 'px';
      var y = (satir - 1) * h;
      if (y < this.kaydir.scrollTop || y > this.kaydir.scrollTop + this.kaydir.clientHeight - h * 2) this.kaydir.scrollTop = Math.max(0, y - this.kaydir.clientHeight / 2);
    },
    /** Bütün kodu değiştirir, başını gösterir. Geri al (Ctrl+Z) eskisini getirir. */
    degistir: function (kod) { this.y.focus(); this.y.select(); this.yaz(kod); this.kaydir.scrollTop = this.kaydir.scrollLeft = 0; },
    yaz: function (metin, geri) {
      this.y.focus();
      // execCommand geri alma geçmişini korur; olmayan tarayıcıda doğrudan yazılır.
      if (!document.execCommand || !document.execCommand('insertText', false, metin)) {
        this.y.setRangeText(metin, this.y.selectionStart, this.y.selectionEnd, 'end');
        this.y.dispatchEvent(new Event('input'));
      }
      if (geri) { var p = this.y.selectionStart - geri; this.y.setSelectionRange(p, p); }
    },
    tus: function (o, calistir) {
      var y = this.y, bas = y.selectionStart, kod = y.value;
      if (!this.oneri.hidden) {
        if (o.key === 'ArrowDown' || o.key === 'ArrowUp') { o.preventDefault(); this.oneriSec(this.secili + (o.key === 'ArrowDown' ? 1 : -1)); return; }
        if (o.key === 'Tab' || (o.key === 'Enter' && !o.ctrlKey && !o.metaKey)) { o.preventDefault(); this.oneriKoy(); return; }
        if (o.key === 'Escape') { o.preventDefault(); this.oneriKapat(); return; }
      }
      if (o.key === 'Enter' && (o.ctrlKey || o.metaKey)) { o.preventDefault(); calistir(); return; }
      if (o.key === 'Escape') { this.serbest = true; return; }
      if (o.key === 'Tab' && !this.serbest && !o.altKey && !o.ctrlKey) {
        o.preventDefault();
        var sb = kod.lastIndexOf('\n', bas - 1) + 1;
        if (o.shiftKey) {
          var m = /^ {1,4}/.exec(kod.slice(sb));
          if (m) { y.setSelectionRange(sb, sb + m[0].length); this.yaz(''); if (!document.execCommand) return; var p = Math.max(sb, bas - m[0].length); y.setSelectionRange(p, p); }
        } else this.yaz('    ');
        return;
      }
      if (o.key === 'Enter' && !o.shiftKey) {
        var satirBas = kod.lastIndexOf('\n', bas - 1) + 1, satir = kod.slice(satirBas, bas), girinti = /^\s*/.exec(satir)[0];
        o.preventDefault();
        if (/\{\s*$/.test(satir) && kod[y.selectionEnd] === '}') this.yaz('\n' + girinti + '    \n' + girinti, girinti.length + 1);
        else this.yaz('\n' + girinti + (/\{\s*$/.test(satir) ? '    ' : ''));
        return;
      }
      if (o.key === '}' && /^\s+$/.test(kod.slice(kod.lastIndexOf('\n', bas - 1) + 1, bas)) && bas === y.selectionEnd) {
        // Kapanan süslü parantez bir girinti geri gelir.
        var s2 = kod.lastIndexOf('\n', bas - 1) + 1, n = Math.min(4, bas - s2);
        o.preventDefault(); y.setSelectionRange(bas - n, bas); this.yaz('}');
      }
    },

    // Canlı ders: odak almadan, kendi imleciyle yazar (yuzey.js).

    olcu: function () {
      var stil = getComputedStyle(this.boya), o = yap('span', '', '0000000000');
      o.style.cssText = 'position:absolute;visibility:hidden;font:' + stil.font;
      this.boya.appendChild(o); var gen = o.getBoundingClientRect().width / 10; o.remove();
      return { gen: gen, boy: parseFloat(stil.lineHeight), sol: parseFloat(stil.paddingLeft), ust: parseFloat(stil.paddingTop) };
    },
    /** satir 1'den, sutun 0'dan başlar; sutun metinse onun başı, yoksa satırın sonu. satir null: imleç kalkar. */
    yazImleci: function (satir, sutun) {
      if (!satir) { this.yi = null; sec('.ed-imlec', this.kutu).hidden = true; return; }
      var l = this.y.value.split('\n'), s = l[satir - 1] || '';
      this.yi = l.slice(0, satir - 1).join('\n').length + (satir > 1 ? 1 : 0) + (typeof sutun === 'string' ? Math.max(0, s.indexOf(sutun)) : Math.min(sutun === undefined ? s.length : sutun, s.length));
      this.imlecCiz();
    },
    yazar: function (metin, sil) {
      var k = this.y.value, p = this.yi === null || this.yi === undefined ? k.length : Math.min(this.yi, k.length), b = Math.max(0, p - sil);
      this.y.value = k.slice(0, b) + metin + k.slice(p); this.yi = b + metin.length;
      this.ciz(); this.hata(0); this.imlecCiz();
    },
    imlecCiz: function () {
      var once = this.y.value.slice(0, this.yi).split('\n'), o = this.olcu(), i = sec('.ed-imlec', this.kutu), x = o.sol + once[once.length - 1].length * o.gen;
      i.style.cssText = 'left:' + x + 'px;top:' + (o.ust + (once.length - 1) * o.boy) + 'px;height:' + o.boy + 'px';
      i.hidden = false; i.style.animation = 'none'; void i.offsetWidth; i.style.animation = '';
      this.gorunsun(once.length, x);
    },
    gorunsun: function (satir, x) {
      var k = this.kaydir, o = this.olcu(), y = (satir - 1) * o.boy, no = this.no.offsetWidth;
      if (y < k.scrollTop) k.scrollTop = y; else if (y + o.boy * 2.5 > k.scrollTop + k.clientHeight) k.scrollTop = y + o.boy * 2.5 - k.clientHeight;
      if (x < k.scrollLeft + 20) k.scrollLeft = Math.max(0, x - 60); else if (x + 30 > k.scrollLeft + k.clientWidth - no) k.scrollLeft = x + 60 + no - k.clientWidth;
    },
    /** Satırın ya da içindeki metnin ekrandaki yeri. Kaydırma dışındaysa önce görünür yapar. */
    yer: function (satir, metin) {
      var l = this.y.value.split('\n'), s = l[satir - 1], o = this.olcu(), c, n;
      if (s === undefined) return null;
      c = metin ? s.indexOf(metin) : /^\s*/.exec(s)[0].length; n = metin ? metin.length : s.trim().length;
      if (c < 0) return null;
      this.gorunsun(satir, o.sol + c * o.gen);
      var r = this.boya.getBoundingClientRect();
      return new DOMRect(r.left + o.sol + c * o.gen, r.top + o.ust + (satir - 1) * o.boy, Math.max(1, n) * o.gen, o.boy);
    },
    isaretle: function (satirlar) {
      var self = this, o = this.olcu();
      hepsi('.ed-isaret', this.kutu).forEach(function (e) { e.remove(); });
      satirlar.forEach(function (n) { var e = yap('div', 'ed-isaret'); e.style.cssText = 'top:' + (o.ust + (n - 1) * o.boy) + 'px;height:' + o.boy + 'px'; self.isik.after(e); });
      if (satirlar.length) this.gorunsun(satirlar[0], this.kaydir.scrollLeft + 21);
    },

    onerileriAc: function () {
      var y = this.y, once = y.value.slice(0, y.selectionStart), m = /([\w$.()"]+)\.(\w*)$/.exec(once.slice(once.lastIndexOf('\n') + 1));
      var liste = m && !/\/\/|"[^"]*$/.test(once.slice(once.lastIndexOf('\n') + 1).replace(/"[^"]*"/g, '')) ? emirler(m[1], y.value) : null;
      liste = (liste || []).filter(function (e) { return e[0].toLowerCase().indexOf(m[2].toLowerCase()) === 0 && e[0].replace(/\(.*/, '') !== m[2]; });
      if (!liste.length || y.selectionStart !== y.selectionEnd) { this.oneriKapat(); return; }
      var self = this;
      this.liste = liste; this.yazilan = m[2];
      this.oneri.replaceChildren.apply(this.oneri, liste.slice(0, 8).map(function (e, i) {
        var li = yap('li'); li.setAttribute('role', 'option');
        li.append(yap('b', '', e[0].replace(/\(.*/, '')), yap('span', '', e[1]));
        li.addEventListener('mousedown', function (o) { o.preventDefault(); self.secili = i; self.oneriKoy(); });
        return li;
      }));
      this.oneri.hidden = false;
      var satirlar = once.split('\n'), olc = this.olcu(), alan = this.y.getBoundingClientRect(), k = this.kutu.getBoundingClientRect(), h = olc.boy;
      var sol = alan.left - k.left + olc.sol + (satirlar[satirlar.length - 1].length - m[2].length) * olc.gen;
      var ust = alan.top - k.top + olc.ust + satirlar.length * h + 2;
      if (ust + this.oneri.offsetHeight > k.height + 60) ust -= this.oneri.offsetHeight + h + 4;
      this.oneri.style.left = Math.max(4, Math.min(sol, k.width - this.oneri.offsetWidth - 6)) + 'px';
      this.oneri.style.top = ust + 'px';
      this.oneriSec(0);
    },
    oneriSec: function (i) {
      var l = hepsi('li', this.oneri);
      this.secili = (i + l.length) % l.length;
      l.forEach(function (e, j) { e.setAttribute('aria-selected', j === this.secili); }, this);
    },
    oneriKoy: function () {
      var e = this.liste[this.secili][0], kalan = e.slice(this.yazilan.length);
      if (e.toLowerCase().indexOf(this.yazilan.toLowerCase()) === 0 && e.indexOf(this.yazilan) !== 0) { this.y.setSelectionRange(this.y.selectionStart - this.yazilan.length, this.y.selectionStart); kalan = e; }
      var imlec = /""|\(\)$|, \)$/.exec(e);
      var geri = !imlec ? 0 : imlec[0] === '""' ? e.length - imlec.index - 1 : imlec[0] === ', )' ? 1 : /^(get(Subject|Object|Server|World|Name|Hp|MaxHp|Hunger|XpLevel|Position|States|AllPlayers|MainItem|Time)|is\w+|cancel|size|random)\(\)$/.test(e) ? 0 : 1;
      if (/minecraft:"/.test(e)) geri = e.length - e.indexOf('minecraft:') - 10;
      this.yaz(kalan, geri);
      this.oneriKapat();
    },
    oneriKapat: function () { this.oneri.hidden = true; }
  };

  // ---- Oyun ekranı ----

  /** secenek: 3B ekranın kumandası için { yolla(mesaj, cevapli), kullan(), sohbet() } */
  function Oyun(kutu, secenek) {
    var self = this;
    this.kutu = kutu;
    kutu.innerHTML = '<canvas aria-hidden="true"></canvas><p class="oy-etiket">Taklit oyun</p><div class="oy-ust"><p class="oy-ses" hidden></p><ul class="oy-iksir"></ul></div>' +
      '<div class="oy-baslik" hidden><p class="oy-b1"></p><p class="oy-b2"></p></div>' +
      '<div class="oy-sohbet" role="log" aria-label="Oyun sohbeti" tabindex="0"></div>' +
      '<div class="oy-alt"><p class="oy-aksiyon" aria-live="polite"></p><div class="oy-can"><span class="oy-kalp"></span><span class="oy-but"></span></div><div class="oy-xp"><i></i><b></b></div><ol class="oy-cubuk"></ol></div>' +
      '<div class="oy-yok" hidden><p>Oyundan çıktın.</p></div>';
    if (window.BootSahne3b && window.BootSahne3b.uygun()) {
      this.sahne = new window.BootSahne3b(sec('canvas', kutu), Object.assign({ kok: kok, surum: SURUM, renkler: RENKLER, olmadi: function () {
        // 3B açılamadı ya da ekran kartı bıraktı: düz görünüme geç.
        var t = document.createElement('canvas'); t.setAttribute('aria-hidden', 'true');
        kutu.classList.remove('uc-b', 'oynuyor'); hepsi('.oy-yazi, .oy-nisan, .oy-gir, .oy-gorus, .oy-kol, .oy-zipla, .oy-cik', kutu).forEach(function (e) { e.remove(); });
        sec('canvas', kutu).replaceWith(t);
        self.sahne = new window.BootSahne(t);
        if (self.d) self.sahne.guncelle(self.d);
      } }, secenek));
    } else this.sahne = new window.BootSahne(sec('canvas', kutu));
    this.sohbetAlani = sec('.oy-sohbet', kutu);
    if ('ResizeObserver' in window) new ResizeObserver(function (l) { l[0].target.scrollTop = 1e6; }).observe(this.sohbetAlani);      // ekran küçülünce son satır görünür kalsın
    for (var i = 0; i < 10; i++) { sec('.oy-kalp', kutu).appendChild(new Image()).alt = ''; sec('.oy-but', kutu).appendChild(new Image()).alt = ''; }
    for (i = 0; i < 9; i++) sec('.oy-cubuk', kutu).appendChild(yap('li'));
    this.d = null;
  }
  Oyun.prototype = {
    temizle: function () {
      this.sohbetAlani.replaceChildren();
      sec('.oy-aksiyon', this.kutu).textContent = '';
      sec('.oy-baslik', this.kutu).hidden = true;
      this.sahne.sifirla();
      this.cubuk = null;
    },
    guncelle: function (d) {
      var k = this.kutu, b = d.ben, once = this.d;
      if (!d.bloklar) d.bloklar = once ? once.bloklar : [];       // değişmeyen bloklar yeniden yollanmaz
      this.d = d;
      this.sahne.guncelle(d);
      sec('.oy-yok', k).hidden = d.cevrimici;
      hepsi('.oy-kalp img', k).forEach(function (r, i) { var n = b.can - i * 2; r.src = S.simge(n >= 1.5 ? 'kalp' : n > 0 ? 'yarimkalp' : 'boskalp'); r.hidden = i * 2 >= b.enCok; });
      hepsi('.oy-but img', k).forEach(function (r, i) { var n = b.aclik - (9 - i) * 2; r.src = S.simge(n >= 2 ? 'but' : n > 0 ? 'yarimbut' : 'bosbut'); });
      sec('.oy-kalp', k).title = 'Can: ' + Math.round(b.can * 10) / 10 + ' / ' + b.enCok;
      sec('.oy-but', k).title = 'Açlık: ' + b.aclik + ' / 20';
      if (once && b.can < once.ben.can) { var kp = sec('.oy-kalp', k); kp.classList.remove('titre'); void kp.offsetWidth; kp.classList.add('titre'); }
      sec('.oy-xp i', k).style.width = b.xp * 100 + '%';
      sec('.oy-xp b', k).textContent = b.seviye || '';
      var cubuk = JSON.stringify([b.esyalar, b.secili]);
      if (cubuk !== this.cubuk) {
        this.cubuk = cubuk;
        hepsi('.oy-cubuk li', k).forEach(function (li, i) {
          var e = b.esyalar[i];
          li.replaceChildren();
          li.className = i === b.secili ? 'secili' : '';
          if (!e) { li.removeAttribute('title'); return; }
          var r = new Image(); r.src = S.simge(e.id); r.alt = (e.ad || S.ad(e.id)) + (e.n > 1 ? ' x' + e.n : '');
          li.title = r.alt.replace(/§./g, '') + (e.lore && e.lore.length ? '\n' + e.lore.join('\n').replace(/§./g, '') : '');
          li.classList.toggle('ozel', !!e.ad);
          li.appendChild(r);
          if (e.n > 1) li.appendChild(yap('span', '', e.n));
        });
      }
      sec('.oy-iksir', k).replaceChildren.apply(sec('.oy-iksir', k), b.iksir.map(function (i) { return yap('li', '', i.replace(/_/g, ' ')); }));
    },
    satir: function (icerik, sinif) {
      var a = this.sohbetAlani, p = yap('p', sinif || '');
      p.append(icerik);
      a.appendChild(p);
      while (a.childNodes.length > 60) a.firstChild.remove();
      a.scrollTop = a.scrollHeight;
    },
    olay: function (e) {
      var k = this.kutu, ben = this.d ? this.d.ben.uuid : null, bana = e.kim === ben || e.kim === null || ben === null, self = this;
      this.sahne.olay(e);
      if (e.t === 'sohbet' && bana) this.satir(renkli(e.yazi));
      else if (e.t === 'aksiyon' && bana) {
        var a = sec('.oy-aksiyon', k); a.replaceChildren(renkli(e.yazi)); a.classList.add('var');
        clearTimeout(this.az); this.az = setTimeout(function () { a.classList.remove('var'); }, 3000);
      } else if (e.t === 'altbaslik' && bana) this.alt = e.yazi;
      else if (e.t === 'baslik' && bana) {
        var b = sec('.oy-baslik', k), yazi = e.yazi;
        // Alt başlık aynı turda başlıktan sonra da gelebilir; ikisini birlikte göster.
        setTimeout(function () {
          sec('.oy-b1', k).replaceChildren(renkli(yazi)); sec('.oy-b2', k).replaceChildren(renkli(self.alt || '')); self.alt = '';
          b.hidden = false; b.classList.remove('gel'); void b.offsetWidth; b.classList.add('gel');
          clearTimeout(self.bz); self.bz = setTimeout(function () { b.hidden = true; }, e.sure ? (e.sure[0] + e.sure[1] + e.sure[2]) * 50 : 4000);
        }, 0);
      } else if (e.t === 'ses' && bana) {
        cal(e.ad, e.perde, e.guc);
        var s = sec('.oy-ses', k); s.textContent = '♪ ' + e.ad; s.hidden = false;
        clearTimeout(this.sz); this.sz = setTimeout(function () { s.hidden = true; }, 2500);
      } else if (e.t === 'esya' && bana) cal('item.pickup.orb', 1.4);
      else if (e.t === 'patlama') cal('explode', 1);
      else if (e.t === 'hasar' && bana) cal('player.hurt', 1);
      else if (e.t === 'olum' && bana) this.satir('Öldün ve doğduğun yere döndün.', 'sistem');
      else if (e.t === 'iptal') this.satir('(mesajın iptal edildi, kimse görmedi)', 'sistem');
      else if (e.t === 'bosesya') this.satir('(boş eşya: ' + (e.adet !== undefined ? 'adet ' + e.adet + ' yazılmış, en az 1 olmalı' : e.yazi ? '"' + e.yazi + '" adında bir eşya yok' : 'eşya oluşturulamadı') + ')', 'sistem');
      else if (e.t === 'kayit') this.satir('[' + { info: 'BİLGİ', warning: 'UYARI', error: 'HATA', debug: 'AYRINTI' }[e.duzey] + '] ' + e.yazi, 'kayit ' + e.duzey);
      else if (e.t === 'uyari' || e.t === 'sistem') this.satir('(' + e.yazi + ')', 'sistem');
      else if (e.t === 'not') this.satir('Bootcamp notu: ' + e.yazi, 'not');
      else if (e.t === 'komut') this.satir('/' + e.yazi + (e.yetkisiz ? '  (oyuncunun bu komuta yetkisi yok)' : e.bilinen ? '' : '  (bu komut taklit edilmiyor)'), 'sistem');
      else if (e.t === 'hata' && (e.zamanlanmis || e.gunluk)) this.satir('(sunucu günlüğü) ' + (e.hata.satir ? 'satır ' + e.hata.satir + ': ' : '') + e.hata.mesaj, 'kirmizi');
    }
  };

  // ---- Tezgâh: editör, çalıştır çubuğu, sonuç ve oyun ----

  function BOS() { }
  /** Kendi dosyasında duran ekler: (window.BootEk = window.BootEk || []).push({ kur(tz, adim), anlik(tz, d), olay(tz, e), tikla(tz, tus, hedef), dugme(tz, ad, kutu), yaptir(tz, iz) }).
      tikla ve dugme true dönerse iş orada bitmiştir. */
  function ekler(ad, tz, a, b) { return (window.BootEk || []).some(function (e) { return !!e[ad] && e[ad](tz, a, b) === true; }); }
  function Tezgah(kutu, secenek) {
    var self = this;
    this.kutu = kutu; this.s = secenek; this.no = 0;
    kutu.innerHTML = '<div class="tz-ed"><div class="tz-sekme"><span>ilk.js</span><button type="button" class="tz-renk" aria-expanded="false">§ Renk</button><button type="button" class="tz-isaret" aria-label="Süslü parantez aç">{</button><button type="button" class="tz-isaret" aria-label="Süslü parantez kapat">}</button>' +
      '<button type="button" class="tz-isaret" aria-label="Çift tırnak">"</button><button type="button" class="tz-isaret" aria-label="Noktalı virgül">;</button><i></i><button type="button" class="tz-kopya">Kopyala</button><button type="button" class="tz-bas">Başa al</button></div><div class="tz-palet" hidden></div><div class="ed"></div></div>' +
      '<div class="tz-cubuk"><button type="button" class="tz-calis"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1v10l9-5z"/></svg><span>Çalıştır</span></button><p class="tz-ozet"></p></div>' +
      '<div class="tz-durum" role="status" aria-live="polite" hidden></div>' +
      '<div class="tz-oyun"><div class="oyun"></div><div class="tz-kontrol"></div><div class="tz-defter" hidden></div></div>';
    this.durum = sec('.tz-durum', kutu); this.ozet = sec('.tz-ozet', kutu); this.kontrol = sec('.tz-kontrol', kutu); this.defter = sec('.tz-defter', kutu);
    this.ed = new Editor(sec('.ed', kutu), function (k) { secenek.degisti(k); }, function () { self.calistir(); });
    this.oyun = new Oyun(sec('.oyun', kutu), {
      yolla: function (m, cevapli) { if (self.isci) self.yolla(m, cevapli); },
      kullan: function () { if (!self.adim || (self.adim.ortam || {}).tetik !== 'sagtik') return false; self.olay({ tur: 'sagtik' }); return true; },
      sohbet: function () { var i = sec('.tz-sohbet input', self.kontrol); if (i) i.focus(); return !!i; },
      gezi: secenek.gezi || BOS,
      tikla: function (b, n) { return self.dunyaTikla(b, n); },
      cizgiler: function () { return self.bolgeCizgileri(); },
      kaydir: function () { return self.mp && self.mp.acik && self.mp.bosYer(); }
    });
    this.konus = new window.BootKonusma(sec('.oyun', kutu), {
      renkli: renkli, is: function (i, ad) { self.is(i, ad); },
      degisti: function (acik) { sec('.oyun', kutu).classList.toggle('konusuyor', acik); if (acik && self.oyun.sahne.birak) self.oyun.sahne.birak(); }
    });
    this.gunluk = new window.BootGunluk(sec('.oyun', kutu), {
      renkli: renkli, is: function (i, ad) { self.is(i, ad); },
      degisti: function (acik) { sec('.oyun', kutu).classList.toggle('konusuyor', acik); if (acik && self.oyun.sahne.birak) self.oyun.sahne.birak(); }
    });
    sec('.tz-calis', kutu).addEventListener('click', function () { self.calistir(); });
    sec('.tz-bas', kutu).addEventListener('click', function () { self.ed.degistir(self.adim.baslangic); });
    sec('.tz-kopya', kutu).addEventListener('click', function (o) {
      var d = o.currentTarget;
      function de(y) { d.textContent = y; setTimeout(function () { d.textContent = 'Kopyala'; }, 1600); }
      if (navigator.clipboard) navigator.clipboard.writeText(self.ed.deger()).then(function () { de('Kopyalandı'); }, function () { de('Kopyalanamadı'); });
      else { self.ed.y.focus(); self.ed.y.select(); de(document.execCommand('copy') ? 'Kopyalandı' : 'Kopyalanamadı'); }
    });
    hepsi('.tz-isaret', kutu).forEach(function (d) { d.addEventListener('click', function () { self.ed.yaz(d.textContent); }); });
    var palet = sec('.tz-palet', kutu), renk = sec('.tz-renk', kutu);
    'abcdef6792345810'.split('').forEach(function (k) {
      var b = dugme('', '§' + k, function () { self.ed.yaz('§' + k); renk.click(); });
      b.style.setProperty('--r', RENKLER[k]); b.title = RENK_ADI[k]; b.setAttribute('aria-label', '§' + k + ' ' + RENK_ADI[k]);
      palet.appendChild(b);
    });
    renk.addEventListener('click', function () { palet.hidden = !palet.hidden; renk.setAttribute('aria-expanded', !palet.hidden); });
    document.addEventListener('keydown', function (o) {
      if (!self.panelli || kutu.inert || kutu.hidden || o.ctrlKey || o.metaKey || o.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(o.target.tagName)) return;
      var d = { '=': 'panelAc', F6: 'f6', End: 'esyaAc', j: 'gunluk', J: 'gunluk', 0: 'mclibAc' }[o.key], e = d && sec('.tz-kontrol [data-p="' + d + '"]', kutu);
      if (e) { o.preventDefault(); e.click(); }
    });
    this.isciKur();
  }

  Tezgah.prototype = {
    arac: { sec: sec, hepsi: hepsi, yap: yap, dugme: dugme, renkli: renkli, simge: S },
    isciKur: function () {
      var self = this;
      if (this.isci) this.isci.terminate();
      this.isci = new Worker(new URL('tema/bootcamp/isci.js' + SURUM, kok));
      this.isci.onmessage = function (m) { self.gelen(m.data); };
      this.isci.onerror = function (e) { self.bildir('hata', 'Taklit oyun başlatılamadı', 'Sayfayı yenile. Sürerse tarayıcın Web Worker desteklemiyor olabilir. (' + (e.message || 'yüklenemedi') + ')'); };
    },
    yolla: function (m, cevapli) {
      var self = this;
      if (cevapli) m.cevap = true;
      if (m.t === 'kur' || m.t === 'sifirla') m.dunya = this.dunyaNo = (this.dunyaNo || 0) + 1;
      this.isci.postMessage(m);
      if (!cevapli) return;
      clearTimeout(this.bekci);
      this.bekci = setTimeout(function () {
        self.isciKur(); self.oyun.temizle();
        self.yolla({ t: 'kur', ayar: self.panelli ? Object.assign(self.dunya(), { kurulum: self.kurulum }) : self.dunya() });
        self.bildir('hata', 'Sunucu dondu', 'Kod birkaç saniye içinde bitmedi, bu yüzden taklit sunucuyu yeniden başlattık. Hiç bitmeyen bir döngü ara.');
        self.mesgul(false);
        self.s.sonuclandi({ hata: { tur: 'sonsuz', satir: null, mesaj: 'Can\'t keep up!', aciklama: 'Kod birkaç saniye içinde bitmedi. Hiç bitmeyen bir döngü ara.' } });
      }, 5000);
    },
    dunya: function () { var o = this.adim.ortam || {}; return Object.assign({}, o, { ad: o.ad || kayit.ad || 'Oyuncu' }); },

    /** Yeni adım: kod, dünya ve düğmeler. */
    kur: function (adim, kod) {
      this.bekleyen = null;      // önceki adımın ya da gösterinin geç gelen sonucu bu adımı geçirmesin
      this.adim = adim; this.panelli = !!adim.kurulum;
      this.kutu.classList.toggle('panelli', this.panelli);
      ekler('kur', this, adim);
      if (!this.gunluk.k.hidden) this.gunluk.kapat();
      if (this.panelli) { this.bildir(); this.oyun.temizle(); this.panelKur(kod); this.dugmeler(); return; }
      if (this.mp) this.mp.kur({}, []);
      this.ed.ayarla(kod === undefined ? adim.baslangic : kod);
      this.ed.y.setAttribute('aria-label', 'Kod editörü: ' + adim.ad);
      this.bildir();
      this.oyun.temizle();
      this.yolla({ t: 'kur', ayar: this.dunya() });
      this.dugmeler();
      sec('.tz-calis span', this.kutu).textContent = 'Çalıştır';
      this.ozet.textContent = matchMedia('(hover: hover)').matches ? 'Ctrl + Enter' : '';
    },

    // ---- Panel dersleri: öğrenci kod yerine Mappet panelinin küçük kopyasında çalışır (mpanel.js, mappet.js) ----

    /** taslak: kaydedilmiş kurulum (JSON yazısı); yoksa adımın ilk kurulumu. */
    panelKur: function (taslak) {
      var self = this, k = null, kutu = sec('.oyun', this.kutu);
      try { k = taslak ? JSON.parse(taslak) : null; } catch (e) { /* bozuk taslak: baştan */ }
      k = k || JSON.parse(JSON.stringify(this.adim.kurulum)); k.yapilan = k.yapilan || [];
      this.kurulum = k;
      this.mp = this.mp || new window.BootMPanel(kutu, {
        Editor: Editor,
        kaydet: function () { var y = self.kurulum.yapilan; if (y.length && y[y.length - 1] !== 'kaydet') y.push('kaydet'); self.is(null, null, true); },
        calistir: function (ad) { self.is({ tur: 'calistir', ad: ad }, 'calistir:' + ad); },
        is: function (i, ad) { self.is(i, ad); }, oyun: function () { return self.oyun.d; },
        degisti: function (acik) { kutu.classList.toggle('ui-acik', acik); self.kutu.classList.toggle('mp-acik', acik); if (acik && self.oyun.sahne.birak) self.oyun.sahne.birak(); }
      });
      this.mp.kur(k, this.adim.bolumler);
      this.yolla({ t: 'kur', ayar: Object.assign(this.dunya(), { kurulum: k }) });
      if (this.adim.ac) this.mp.ac(this.adim.ac);
    },
    /** Öğrenci bir iş yaptı ya da kurulumu değiştirdi: dünyada çalışır, sonra adım denetlenir. ad: denetimin gördüğü iz, "komut:/mp ..." */
    is: function (is, ad, kaydet) {
      if (!this.panelli) { if (is) this.yolla({ t: 'is', is: is }); return; }      // kod adımı: kurulum yoktur, iş yalnız dünyada olur
      var y = this.kurulum.yapilan;
      if (ad) { y.push(ad); if (y.length > 60) y.splice(Math.max(0, y.findIndex(function (x, i) { return y.indexOf(x, i + 1) > 0; })), 1); }      // önce tekrarlar düşer: yüz kez vurmak "görevi aldın" izini silmesin
      this.s.degisti(JSON.stringify(this.kurulum));
      if (is) this.s.calisti();
      this.yolla({ t: 'panel', no: ++this.no, kurulum: kaydet ? this.kurulum : null, yapilan: y, is: is, denetim: this.adim.denetim || null }, true);
    },
    /** Oyunda kendiliğinden olan ve denetimin bilmesi gereken iş: bölgeye girmek, NPC'ye bakmak... */
    yapildi: function (ad) { var y = this.panelli && this.kurulum.yapilan; if (y && y.lastIndexOf(ad) <= y.lastIndexOf('kaydet')) this.is(null, ad); },      // aynı iş yalnız panelde bir şey değiştikten sonra yeniden yazılır
    /** Hazır çözüm: kurulumu değiştiren küçük kod (k, yap). */
    cozumKoy: function (kod) {
      var y = this.kurulum.yapilan;
      this.mp.kapat();
      new Function('k', 'yap', kod)(this.kurulum, window.Kayit.yap(this.kurulum, (this.adim.ortam || {}).koy));
      this.mp.kur(this.kurulum, this.adim.bolumler); this.is(null, null, true);
      // Çözümün elle yapılan işleri dünyada da görünsün: komutlar ve panelden yazılan durumlar.
      y.forEach(function (ad) {
        var d = /^durum:(~?)([^=]+)=(.*)$/.exec(ad);
        if (d) this.is({ tur: 'durum', hedef: d[1] ? 'sunucu' : 'oyuncu', anahtar: d[2], deger: d[3] !== '' && !isNaN(Number(d[3])) ? Number(d[3]) : d[3] });
        else if (/^komut:/.test(ad)) this.is({ tur: 'komut', yazi: ad.slice(6) });
        else ekler('yaptir', this, ad);
      }, this);
      if (!y.some(function (ad) { return /^durum:/.test(ad); })) this.mp.ac(this.adim.ac);
    },
    /** Konuşma, komutla açılan üretim masası, görev takipçisi ve günlük. */
    ekranlar: function (ben) {
      var m = ben.masa;
      this.konus.guncelle(ben.konusma || (m ? { no: 'm' + m.no, id: m.id, metin: m.baslik || 'Üretim masası', yanitlar: [], kapanir: true, masa: m, tekMasa: true } : null));
      this.gunluk.guncelle(ben);
    },
    /** NPC'nin halini oyunda bir script ya da komut değiştirdi: kaydı da değişir. */
    npcHali: function (e) {
      var temiz = this.mp && !this.mp.degismis();
      (this.kurulum.canlilar || []).forEach(function (c) { if (c.no === e.no) { c.hal = e.hal; c.durum = e.durum; } });
      if (temiz) this.mp.temiz = this.mp.yazi();
    },
    blokNo: function (n) { var l = (this.kurulum || {}).blocks || []; for (var i = 0; n && i < l.length; i++) if (l[i].x === n.x && l[i].y === n.y && l[i].z === n.z) return i; return -1; },
    /** Yaratıcı modda bölgelerin çerçevesi görünür (oyunda F3 ve Bölgeler paneli gösterir). Panelde yazılan ölçü hemen çizilir. */
    bolgeCizgileri: function () {
      if (!this.panelli || !this.kurulum || !this.oyun.d || this.oyun.d.ben.kip !== 1) return null;
      var l = [], sc = this.mp && this.mp.acik && this.mp.bolum === 'regions' ? this.mp.secili.regions : null;
      (this.kurulum.blocks || []).forEach(function (b, i) {
        if (b.id === 'region') (b.sekiller || []).forEach(function (s) { l.push({ tur: s.tur, x: b.x + 0.5 + (s.x || 0), y: b.y + 0.5 + (s.y || 0), z: b.z + 0.5 + (s.z || 0), bx: s.bx || 0, by: s.by || 0, bz: s.bz || 0, renk: String(i) === String(sc) ? '#2f8cff' : '#ffffff' }); });
      });
      // Dünyadaki NPC'lerin devriye (turuncu) ve nöbet (yeşil) noktaları
      function nokta(p, renk) { l.push({ tur: 'box', x: p[0] + 0.5, y: p[1] + 0.06, z: p[2] + 0.5, bx: 0.5, by: 0.06, bz: 0.5, renk: renk }); }
      (this.kurulum.canlilar || []).forEach(function (c) { if (c.hal.nobet) nokta(c.hal.nobetYeri, '#5bbf6a'); else c.hal.devriye.forEach(function (p) { nokta(p, '#ff9a2e'); }); });
      return l;
    },
    /** Mappet bloğuna tıklama: yaratıcı modda, eğilmeden sağ tık düzenleme ekranını açar. */
    blokTikla: function (i, el) {
      var b = this.kurulum.blocks[i], ben = this.oyun.d ? this.oyun.d.ben : {};
      if (ben.kip === 1 && el === 'sol') return;
      if (ben.kip === 1 && (!ben.egil || b.id !== 'trigger')) { this.mp.ac('blocks/' + i); return; }
      if (b.id !== 'trigger') return;
      this.is({ tur: 'blok', x: b.x, y: b.y, z: b.z, el: el }, 'blok:' + el);
    },
    /** 3B ekrandan: true dönerse tıklama burada harcandı. */
    dunyaTikla: function (b, n) {
      if (ekler('tikla', this, b, n)) return true;
      if (!this.panelli) return false;
      var d = this.oyun.d, i = this.blokNo(n), e = (this.kurulum.items || {})[d.ben.secili], v = n && n.varlik ? d.varliklar.filter(function (x) { return x.uuid === n.varlik && x.npc !== undefined; })[0] : null;
      if (b === 2 && (d.ben.esyalar[d.ben.secili] || {}).id === 'mappet:npc_tool') { this.aracKullan(v, n && !n.varlik ? [n.x + n.yuz[0] + 0.5, n.y + n.yuz[1], n.z + n.yuz[2] + 0.5] : null); return true; }
      if (b === 2 && v) { this.npcTikla(v); return true; }
      if (i >= 0) { this.blokTikla(i, b === 2 ? 'sag' : 'sol'); return true; }
      if (b === 2 && e) { this.is({ tur: 'esya', nerede: n && !n.varlik ? 'blok' : 'hava' }, 'esya:sag'); return true; }
      return false;
    },
    // ---- NPC'ler ----

    /** NPC'ye sağ tık. Elinde NPC aracı varsa araç çalışır, yoksa etkileşim tetikleyicisi. */
    npcTikla: function (v) {
      var b = this.oyun.d.ben;
      if ((b.esyalar[b.secili] || {}).id === 'mappet:npc_tool') { this.aracKullan(v); return; }
      if (this.oyun.sahne.salla) this.oyun.sahne.salla();
      this.is({ tur: 'npc', uuid: v.uuid }, 'npc:' + v.npc);
    },
    /** NPC aracı: NPC'de düzenler (eğilince siler), yerde yenisini koyar, havada kendi ayar ekranını açar. */
    aracKullan: function (v, yer) {
      var k = this.kurulum, egil = this.oyun.d.ben.egil, l = k.canlilar = k.canlilar || [], a = k.arac || {}, n, no = l.reduce(function (e, c) { return Math.max(e, c.no); }, 0) + 1, K = window.Kayit;
      if (this.oyun.sahne.salla) this.oyun.sahne.salla();
      if (v) {
        if (egil) { k.canlilar = l.filter(function (c) { return c.no !== v.no; }); if (!v.no) this.yolla({ t: 'npcSil', uuid: v.uuid }); this.is(null, 'arac:sil:' + v.npc, true); this.mp.temiz = this.mp.yazi(); return; }
        if (!v.no) {      // komutla ya da scriptle gelmiş: düzenlenince kaydı tutulur
          n = (k.npcs || {})[v.npc]; n = { no: no, npc: v.npc, durum: v.durum, x: v.x, y: v.y, z: v.z, yaw: v.yaw, hal: K.kopya(n && (n.durumlar[v.durum] || n.durumlar['default']) || K.HAL) };
          l.push(n); this.yolla({ t: 'npcNo', uuid: v.uuid, no: no, durum: n.durum, hal: n.hal }); v.no = no;
        }
        this.mp.temiz = this.mp.yazi(); this.is(null, 'arac:duzenle:' + v.npc);
        for (var i = 0; i < l.length; i++) if (l[i].no === v.no) this.mp.ac('canli/' + i);
        return;
      }
      if (yer) {
        n = (k.npcs || {})[a.npc];
        l.push({ no: no, npc: n ? a.npc : '', durum: n && n.durumlar[a.durum] ? a.durum : 'default', x: yer[0], y: yer[1], z: yer[2], yaw: 0, hal: K.kopya(n ? n.durumlar[a.durum] || n.durumlar['default'] : Object.assign({}, K.HAL, { morph: '{Name:"blockbuster.fred"}' })) });
        this.is(null, 'arac:koy:' + (n ? a.npc : ''), true); this.mp.temiz = this.mp.yazi();
        if (!egil) this.mp.ac('canli/' + (l.length - 1));
        return;
      }
      if (Object.keys(k.npcs || {}).length) { this.mp.ac('arac'); this.is(null, 'arac:ayar'); } else this.oyun.satir('(Panelde hiç NPC yok; araç bu yüzden açılmadı)', 'sistem');
    },
    /** Dünyadaki NPC'lere fareyle nişan almadan da ulaşılsın: her biri için düğme. */
    npcDugmeleri: function (d) {
      var k = sec('.tz-npc', this.kontrol), self = this, l, imza, say = {};
      if (!k) return;
      l = d.varliklar.filter(function (v) { return v.npc !== undefined; }); imza = JSON.stringify(l.map(function (v) { return [v.uuid, v.ad]; }));
      if (imza === k.dataset.imza) return;
      k.dataset.imza = imza;
      k.replaceChildren.apply(k, l.slice(0, 6).reduce(function (r, v) {
        var ad = (v.ad || '').replace(/§./g, '') || v.npc || 'NPC', no = say[ad] = (say[ad] || 0) + 1, y = ad + (no > 1 ? ' ' + no : '');
        function dug(yazi, p, f) { var e = dugme('', yazi, function () { var s = self.oyun.d.varliklar.filter(function (x) { return x.uuid === v.uuid; })[0]; if (s) f(s); }); e.dataset.p = p + '/' + (v.npc || 'npc') + (no > 1 ? '/' + no : ''); r.push(e); }
        dug(y + ': sağ tık', 'npc', function (s) { self.npcTikla(s); });
        if (k.dataset.vur) dug(y + ': vur', 'vur', function (s) { if (self.oyun.sahne.salla) self.oyun.sahne.salla(); self.yolla({ t: 'vur', uuid: s.uuid }, true); });
        return r;
      }, []));
    },
    panelDugmeleri: function (k, istenen) {
      var self = this;
      function d(yazi, p, f, ana) { var e = dugme(ana ? 'tz-tetik' : '', yazi, f); e.dataset.p = p; k.appendChild(e); return e; }
      d('Paneli aç ( = )', 'panelAc', function () { var m = self.mp, baska = m.goz || m.acik && m.acik[0] === 'sunucu'; if (m.acik) { m.kapat(); if (!baska) return; } m.ac(); }, true);      // sunucu ekranı ya da başkasının paneli açıksa kendi panelin gelir
      istenen.forEach(function (ad) {
        if (ekler('dugme', self, ad, k)) return;
        if (ad === 'f6') d('Son scripti çalıştır (F6)', 'f6', function () { if (self.mp.sonScript) self.is({ tur: 'calistir', ad: self.mp.sonScript }, 'f6:' + self.mp.sonScript); else self.oyun.satir('(F6 panelde en son açılan scripti çalıştırır; önce birini aç)', 'sistem'); });
        else if (ad === 'sag') d('Bloğa sağ tıkla', 'blokSag', function () { self.blokTikla(0, 'sag'); }, true);
        else if (ad === 'yuru') ((self.adim.ortam || {}).yerler || []).forEach(function (y, i) { d(y[0], 'yer/' + i, function () { if (self.mp.acik) self.mp.kapat(); self.yolla({ t: 'git', x: y[1], z: y[2] }); }, true); });
        else if (/^(blok|sol):/.test(ad)) {
          var no = Number(ad.split(':')[1]), sol = /^sol/.test(ad), e = d('', (sol ? 'sol/' : 'blok/') + no, function () { self.blokTikla(no, sol ? 'sol' : 'sag'); }, true);
          e.dataset.blok = no; if (sol) e.dataset.sol = 1; self.blokYazisi(e, (self.adim.ortam || {}).kip);
        }
        else if (ad === 'npc' || ad === 'npcVur') { var nk = sec('.tz-npc', k) || k.appendChild(yap('div', 'tz-npc')); if (ad === 'npcVur') nk.dataset.vur = 1; }
        else if (ad === 'yere') d('Yere sağ tıkla', 'yere', function () {
          var b = self.oyun.d.ben, a = b.yaw * Math.PI / 180, y = (self.adim.ortam || {}).koy || [b.x - Math.sin(a) * 3, b.z + Math.cos(a) * 3];
          if ((b.esyalar[b.secili] || {}).id === 'mappet:npc_tool') self.aracKullan(null, [Math.floor(y[0]) + 0.5, 64, Math.floor(y[1]) + 0.5]); else self.oyun.satir('(Elinde NPC aracı yok)', 'sistem');
        }, true);
        else if (/^cagir:/.test(ad)) {      // eskisini siler, paneldeki kaydın bugünkü halinden yenisini koyar
          var kim = ad.slice(6);
          d(kim + ': yeniden koy', 'cagir/' + kim, function () {
            var ku = self.kurulum;
            if (self.mp.acik) self.mp.kapat();
            if (!(ku.npcs || {})[kim]) { self.oyun.satir('(Panelde ' + kim + ' adında bir NPC yok)', 'sistem'); return; }
            self.oyun.d.varliklar.forEach(function (v) { if (v.npc === kim && !v.no) self.yolla({ t: 'npcSil', uuid: v.uuid }); });
            window.Kayit.cagir(ku, kim, (self.adim.ortam || {}).koy);
            self.is(null, 'cagir:' + kim, true); self.mp.temiz = self.mp.yazi();
          }, true);
        }
        else if (ad === 'gunluk') d('Günlük (J)', 'gunluk', function () { if (self.mp.acik) self.mp.kapat(); if (!self.gunluk.k.hidden) self.gunluk.kapat(); else self.is({ tur: 'gunluk' }); });
        else if (ad === 'canavar') d('Canavar çağır', 'canavar', function () { if (self.mp.acik) self.mp.kapat(); self.is({ tur: 'canavar' }); });
        else if (ad === 'vur') d('Yakındaki canavara vur', 'vur', function () {
          if (self.mp.acik) self.mp.kapat();
          var b = self.oyun.d.ben, v = self.oyun.d.varliklar.filter(function (x) { return /^(zombie|skeleton|husk|spider)$/.test(x.tur); }).map(function (x) { return [Math.hypot(x.x - b.x, x.z - b.z), x]; }).sort(function (x, y) { return x[0] - y[0]; })[0];
          if (self.oyun.sahne.salla) self.oyun.sahne.salla();
          if (!v || v[0] > 4) self.oyun.satir(v ? '(En yakın canavar ' + Math.round(v[0]) + ' blok uzakta; gelmesini bekle ya da yaklaş)' : '(Yakında canavar yok)', 'sistem'); else self.yolla({ t: 'vur', uuid: v[1].uuid }, true);
        }, true);
        else if (ad === 'hava') d('Havaya sağ tıkla', 'hava', function () { if (!self.dunyaTikla(2, null)) self.oyun.satir('(Elindekiyle havaya tıklamak bir şey yapmaz)', 'sistem'); }, true);
        else if (ad === 'sol') d('Bloğa sol tıkla', 'blokSol', function () { self.blokTikla(0, 'sol'); });
        else if (ad === 'esya') d('Elindekine sağ tıkla', 'esyaSag', function () { if (self.oyun.sahne.salla) self.oyun.sahne.salla(); self.is({ tur: 'esya', nerede: 'hava' }, 'esya:sag'); }, true);
        else if (ad === 'esyaAc') d('Eşya düzenleyici (END)', 'esyaAc', function () {
          var i = self.oyun.d.ben.secili, e = self.oyun.d.ben.esyalar[i];
          if (!e) { self.oyun.satir('(Elin boş: END, elindeki eşyanın düzenleyicisini açar)', 'sistem'); return; }
          self.kurulum.items = self.kurulum.items || {}; self.kurulum.items[i] = self.kurulum.items[i] || { id: e.id, n: e.n, ad: '', lore: [] }; self.mp.temiz = self.mp.yazi(); self.mp.ac('items/' + i);
        });
        else if (ad === 'giris') d('Sunucuya gir', 'giris', function () { self.is({ tur: 'giris' }, 'giris'); }, true);
        else if (ad === 'kip') {
          var l = yap('label', 'tz-ayar'), s = yap('select'); s.dataset.p = 'kip';
          [['0', 'Hayatta kalma'], ['1', 'Yaratıcı']].forEach(function (x) { var o = yap('option', '', x[1]); o.value = x[0]; s.append(o); });
          s.value = String((self.adim.ortam || {}).kip || 0); l.append('Mod', s); k.appendChild(l);
          s.addEventListener('change', function () { self.isci.postMessage({ t: 'ayar', ad: 'kip', deger: Number(s.value) }); });
        } else if (ad === 'el') {
          var ll = yap('label', 'tz-ayar'), ss = yap('select'); ss.dataset.p = 'el';
          ((self.adim.ortam || {}).esyalar || []).forEach(function (x, i) { var o = yap('option', '', x ? S.ad(x.id || x) : 'Boş'); o.value = i; ss.append(o); });
          ll.append('Elinde', ss); k.appendChild(ll);
          ss.addEventListener('change', function () { var no = Number(ss.value); if (self.oyun.sahne.sec) self.oyun.sahne.sec(no); else self.isci.postMessage({ t: 'ayar', ad: 'secili', deger: no }); });
        } else if (ad === 'sohbet') self.komutKutusu(k);
      });
      d('Baştan kur', 'bastan', function () { self.oyun.temizle(); self.panelKur(); self.s.degisti(JSON.stringify(self.kurulum)); self.dugmeler(); });
    },
    /** Blok düğmesinin yazısı: yaratıcı mod düzenler, hayatta kalma modu kullanır. */
    blokYazisi: function (e, kip) {
      var b = this.kurulum.blocks[e.dataset.blok] || {}, ad = b.ad || 'Blok';
      e.hidden = kip === 1 && !!e.dataset.sol;
      e.textContent = kip === 1 ? ad + ' düzenle' : e.dataset.sol ? b.solYazi || ad + ': sol tık' : b.sagYazi || ad + ': sağ tık';
      if (kip !== 1 && b.id !== 'trigger') e.hidden = true;
    },
    /** Sohbet kutusu: / ile başlayan yazı komuttur. Adaylar Minecraft'ın Sekme tuşundaki gibi son parçayı tamamlar. */
    komutKutusu: function (k) {
      var self = this, f = yap('form', 'tz-sohbet'), i = yap('input'), a = yap('div', 'tz-aday'), gecmis = (this.panelli ? this.kurulum.yapilan : []).filter(function (y) { return /^komut:/.test(y); }).map(function (y) { return y.slice(6); }), yer = gecmis.length;
      i.type = 'text'; i.maxLength = 200; i.placeholder = 'Sohbete yaz; komutlar / ile başlar'; i.setAttribute('aria-label', 'Oyun sohbetine yaz'); i.autocomplete = 'off'; i.autocapitalize = 'off'; i.spellcheck = false;
      var g = dugme('', 'Gönder'); g.type = 'submit'; f.append(a, i, g); a.hidden = true;
      function iste() { if (/^\//.test(i.value)) self.yolla({ t: 'tamamla', yazi: i.value }); else a.hidden = true; }
      function koy(x) { i.value = i.value.replace(/\S*$/, '').replace(/^$/, '/') + x + ' '; i.focus(); iste(); }
      this.adaylar = function (l) {
        a.replaceChildren.apply(a, l.slice(0, 7).map(function (x) { return dugme('', x, function () { koy(x); }); })); a.hidden = !l.length || !/^\//.test(i.value);
      };
      i.addEventListener('input', iste);
      i.addEventListener('blur', function () { setTimeout(function () { if (!f.contains(document.activeElement)) a.hidden = true; }, 200); });
      i.addEventListener('keydown', function (o) {
        if (o.key === 'Tab' && !o.shiftKey && !a.hidden && a.firstChild) { o.preventDefault(); koy(a.firstChild.textContent); }
        else if (o.key === 'ArrowUp' && yer > 0) { o.preventDefault(); i.value = gecmis[--yer]; }
        else if (o.key === 'ArrowDown' && yer < gecmis.length) { o.preventDefault(); i.value = gecmis[++yer] || ''; }
      });
      f.addEventListener('submit', function (o) {
        o.preventDefault(); var y = i.value.trim(); if (!y) return;
        i.value = ''; a.hidden = true;
        if (y[0] === '/') { gecmis.push(y); yer = gecmis.length; self.is({ tur: 'komut', yazi: y }, 'komut:' + y); } else self.is({ tur: 'sohbet', yazi: y }, 'sohbet:' + y);
      });
      k.appendChild(f);
    },

    dugmeler: function () {
      var self = this, a = this.adim.ortam || {}, k = this.kontrol, istenen = a.kontrol || [];
      k.replaceChildren();
      if (this.panelli) this.panelDugmeleri(k, istenen);
      this.defter.hidden = !a.defterGoster;
      function koy(ad, d) { d.dataset.p = ad; k.appendChild(d); }      // data-p: anlatımın faresi düğmeyi bununla bulur
      function tetik(yazi, t) { koy('tetik/' + t.tur, dugme('tz-tetik', yazi, function () { self.olay(t); })); }
      if (a.tetik === 'sagtik') tetik('Eşyaya sağ tıkla', { tur: 'sagtik' });
      if (a.tetik === 'giris') tetik('Sunucuya gir', { tur: 'giris' });
      if (a.tetik === 'blok') (a.tik || []).forEach(function (y) { tetik(y[0], { tur: 'blok', x: y[1], y: y[2], z: y[3] }); });      // block_interact
      if (a.tetik === 'konsol') tetik('Konsoldan çalıştır', { tur: 'konsol' });
      if (a.tetik === 'vurus') tetik('Zombi sana vursun', { tur: 'vurus' });
      if (a.tetik === 'oldur') tetik((a.oldur ? S.varlikAdi(a.oldur) : 'Zombi') + ' öldür', { tur: 'oldur', varlik: a.oldur || 'zombie' });
      if (a.tetik === 'sohbet') {
        var f = yap('form', 'tz-sohbet'), i = yap('input');
        i.type = 'text'; i.maxLength = 100; i.placeholder = 'Oyun sohbetine yaz, Enter\'a bas'; i.setAttribute('aria-label', 'Oyun sohbetine yaz'); i.autocomplete = 'off';
        i.value = a.mesaj || '';
        f.append(i, dugme('', 'Gönder')); f.lastChild.type = 'submit';
        f.addEventListener('submit', function (o) { o.preventDefault(); if (i.value.trim()) self.olay({ tur: 'sohbet', yazi: i.value.trim() }); i.value = ''; });
        k.appendChild(f);
      }
      var AYAR = { can: ['Can', 1, 20], aclik: ['Açlık', 0, 20], seviye: ['Seviye', 0, 30], yaw: ['Yön (yaw)', -180, 180, 0, 15], pitch: ['Eğim (pitch)', -90, 90, 0, 15] };
      var SEC = { egil: 'Eğil', kos: 'Koş', yagmur: 'Yağmur', gece: 'Gece' };
      istenen.forEach(function (ad) {
        if (!self.panelli && ekler('dugme', self, ad, k)) return;      // panel derslerininki panelDugmeleri'nde
        if (!self.panelli && ad === 'sohbet') { self.komutKutusu(k); return; }
        var l = yap('label', 'tz-ayar'), i = yap('input');
        if (AYAR[ad]) {
          i.type = 'number'; i.min = AYAR[ad][1]; i.max = AYAR[ad][2]; i.step = AYAR[ad][4] || 1; i.value = a[ad] === undefined ? (ad === 'seviye' ? 0 : AYAR[ad][3] === undefined ? 20 : AYAR[ad][3]) : a[ad]; i.dataset.ad = ad;
          l.append(AYAR[ad][0], i);
          i.addEventListener('input', function () { if (i.value === '') return; self.isci.postMessage({ t: 'ayar', ad: ad, deger: Math.max(AYAR[ad][1], Math.min(AYAR[ad][2], Number(i.value))) }); });
        } else if (SEC[ad]) {
          i.type = 'checkbox'; i.checked = !!a[ad]; l.append(i, SEC[ad]);
          i.addEventListener('change', function () { self.isci.postMessage({ t: 'ayar', ad: ad, deger: i.checked }); });
        } else if (ad === 'gun') {
          koy('gun', dugme('', 'Ertesi güne geç', function () { self.isci.postMessage({ t: 'gun' }); })); return;
        } else if (/^ileri:/.test(ad)) {      // "ileri:540": saat 9 dakika ileri alınır, tick işlemez
          var dk = Number(ad.slice(6)) / 60, dy = dk < 1 ? dk * 60 + ' saniye' : dk + ' dakika';
          koy('ileri', dugme('', dy + ' sonra', function () { self.isci.postMessage({ t: 'gun', ms: dk * 60000, yazi: dy + ' geçti' }); })); return;
        } else if (ad === 'ilerlet') {
          koy('ilerlet', dugme('', '1 dakika ilerlet', function () { self.yolla({ t: 'ilerlet', tick: 1200 }, true); })); return;
        } else return;
        i.dataset.p = 'ayar/' + ad;
        k.appendChild(l);
      });
      k.appendChild(yap('i'));
      var s = dugme('tz-ses', '', function () { var y = kayit.ses ? 0 : 1; sakla('ses', function (k) { k.ses = y; }); sesYaz(); });
      function sesYaz() { s.textContent = kayit.ses ? 'Ses açık' : 'Ses kapalı'; s.setAttribute('aria-pressed', !!kayit.ses); }
      sesYaz();
      s.dataset.p = 'ses';
      var bas = dugme('', 'Dünyayı sıfırla', function () { self.oyun.temizle(); self.yolla({ t: 'sifirla' }); if (!self.panelli) self.dugmeler(); });
      bas.dataset.p = 'sifirla';
      k.append(s, bas);
    },

    /** Canlı ders gösterirken editör ve oyun öğrenciye kapalıdır. */
    gosteri: function (ac) {
      this.bekleyen = null;
      this.kutu.inert = ac; this.ed.y.readOnly = ac; this.ed.oneriKapat();
      if (!ac) this.ed.yazImleci(null);
      if (ac && this.oyun.sahne.birak) this.oyun.sahne.birak();
    },

    mesgul: function (b) { sec('.tz-calis', this.kutu).setAttribute('aria-busy', b); },
    calistir: function () {
      var a = this.adim.ortam || {}, t = a.tetik || 'calistir';
      this.mesgul(true);
      this.bekleyen = null;
      if (this.oyun.sahne.salla && /sagtik|oldur/.test(t)) this.oyun.sahne.salla();
      this.ed.oneriKapat();
      var tetik = t === 'sohbet' ? (a.mesaj ? { tur: 'sohbet', yazi: a.mesaj } : null) : { tur: t, varlik: a.oldur };
      this.oyun.satir('> ' + (a.scriptAd || 'ilk') + (t === 'calistir' ? '.js çalıştı' : '.js kaydedildi, tetikleyici çalıştı'), 'komut');
      this.yolla({ t: 'calistir', no: ++this.no, kod: this.ed.deger(), denetim: this.adim.denetim || null, tetik: tetik }, true);
      this.s.calisti();
      // Dar ekranda oyun aşağıda kalır; sonucu göster.
      if (!this.s.canli() && matchMedia('(max-width: 960px)').matches) sec('.tz-cubuk', this.kutu).scrollIntoView({ block: 'start', behavior: 'smooth' });
    },
    olay: function (t) { if (this.oyun.sahne.salla && /sagtik|oldur|blok/.test(t.tur)) this.oyun.sahne.salla(); this.yolla({ t: 'olay', tetik: t, kod: this.panelli ? null : this.ed.deger() }, true); },

    gelen: function (m) {
      if (m.dunya !== undefined && m.dunya !== this.dunyaNo) return;      // önceki dünyadan kalan, yolda gecikmiş haber
      if (m.t === 'olaylar') m.liste.forEach(function (e) { this.oyun.olay(e); this.s.oyunda(e); ekler('olay', this, e); if (e.t === 'yapildi') this.yapildi(e.ad); if (e.t === 'npchal') this.npcHali(e); if (e.t === 'gunluk') { this.gunluk.ac(); this.yapildi('gunluk'); } if (e.t === 'scripthatasi' && this.mp) this.mp.hata(e.ad, e.hata); }, this);
      else if (m.t === 'tamamlandi') { if (this.adaylar) this.adaylar(m.liste); }
      else if (m.t === 'anlik') { this.oyun.guncelle(m.d); this.defterCiz(m.d); this.ayarlariEsle(m.d.ben); if (this.panelli) this.npcDugmeleri(m.d); this.ekranlar(m.d.ben); ekler('anlik', this, m.d); }
      else if (m.t === 'bosaldi') { if (this.bekleyen) { var b = this.bekleyen; this.bekleyen = null; this.sonuc(b); } }
      else if (m.t === 'ilerledi') { clearTimeout(this.bekci); this.oyun.satir('(1 dakika geçti)', 'sistem'); }
      else if (m.t === 'oldu') { clearTimeout(this.bekci); if (m.hata) this.hataGoster(m.hata); else if (m.olay && this.hatali) { this.bildir(); this.ed.hata(0); } }
      else if (m.t === 'sonuc' && m.no === this.no) {
        clearTimeout(this.bekci);
        this.mesgul(false);
        var gecti = !m.hata && (!m.denetim || (m.denetim.sonuc && m.denetim.sonuc.every(function (s) { return s.gecti; })));
        if (gecti && m.bekleyen) {
          // Zamanlanmış iş varsa önce oyunda görünsün.
          var self = this;
          this.bekleyen = m; this.bildir('bekle', 'Oyunu izle', 'Script ileriye bir iş bıraktı.');
          setTimeout(function () { if (self.bekleyen === m) { self.bekleyen = null; self.sonuc(m); } }, ((this.adim.ortam || {}).izle || 7) * 1000);
        } else this.sonuc(m);
      }
    },
    sonuc: function (m) {
      var d = m.denetim;
      if (d && d.ic) { this.bildir('hata', 'Denetim çalışamadı', 'Bu bizim hatamız: ' + d.ic); return; }
      this.s.sonuclandi(m);
      if (d && d.sonuc) { d.sonuc.forEach(function (s) { if (s.ic) console.warn('Denetim yarıda kaldı (' + s.etiket + '): ' + s.ic); }); this.s.denetlendi(d.sonuc); }
      if (m.hata) { this.hataGoster(m.hata); return; }
      this.ed.hata(0);
      if (!d || !d.sonuc) { this.s.gecti(); return; }
      var kalan = d.sonuc.filter(function (s) { return !s.gecti; });
      if (!kalan.length) { this.s.gecti(); return; }
      this.bildir('eksik', d.sonuc.length - kalan.length + ' / ' + d.sonuc.length + ' tamam. Sıradaki: ' + kalan[0].etiket, kalan[0].neden);
    },
    hataGoster: function (h) {
      var tur = { yazim: 'Yazım hatası: script hiç çalışmadı', calisma: 'Script çalışırken durdu', sonsuz: 'Sonsuz döngü', taklit: 'Taklit oyunun sınırı' }[h.tur] || 'Hata';
      this.bildir('hata', tur, h.aciklama, ((this.adim.ortam || {}).scriptAd || 'ilk') + '.js' + (h.satir ? ':' + h.satir + (h.sutun ? ':' + h.sutun : '') : '') + '  ' + h.mesaj);
      this.hatali = true; this.ed.hata(h.satir || 0);
    },
    bildir: function (tur, baslik, yazi, kod, ek) {
      var d = this.durum;
      this.hatali = false; d.hidden = !tur;
      d.className = 'tz-durum ' + (tur || '');
      d.replaceChildren();
      if (!tur) return;
      d.appendChild(yap('strong', '', baslik));
      if (kod) d.appendChild(yap('code', '', kod));
      if (yazi) d.appendChild(yap('p', '', yazi));
      if (ek) d.appendChild(ek);
    },
    defterCiz: function (d) {
      if (this.defter.hidden) return;
      var k = JSON.stringify([d.defter, d.sunucuDefteri, d.sureler, d.depolar, d.defterler]);
      if (k === this.defterEski) return;
      this.defterEski = k;
      var kutu = this.defter;
      kutu.replaceChildren();
      var sure = d.sureler || { oyuncu: {}, sunucu: {} };       // betik.js: süreli state'ler ve script depoları
      [['Oyuncunun defteri', d.defter, sure.oyuncu], ['Sunucunun defteri', d.sunucuDefteri, sure.sunucu]].concat(Object.keys(d.defterler || {}).map(function (a) { return ['Defter: ' + a, d.defterler[a], {}, true]; }), Object.keys(d.depolar || {}).map(function (a) { return ['Depo: ' + a, d.depolar[a], {}]; })).forEach(function (t, i) {
        var ad = Object.keys(t[1]);
        if (i && !ad.length && !t[3]) return;
        kutu.appendChild(yap('p', '', t[0]));
        if (!ad.length) { kutu.appendChild(yap('p', 'bos', 'Boş. Henüz hiçbir şey yazılmadı.')); return; }
        var l = yap('dl');
        ad.forEach(function (a) { l.append(yap('dt', '', a), yap('dd', '', (typeof t[1][a] === 'string' ? '"' + t[1][a] + '"' : t[1][a]) + (t[2][a] === undefined ? '' : '  (' + Math.floor(t[2][a] / 60) + ':' + ('0' + t[2][a] % 60).slice(-2) + ' kaldı)'))); });
        kutu.appendChild(l);
      });
    },
    ayarlariEsle: function (b) {
      var self = this, el = sec('select[data-p="el"]', this.kontrol);
      if (el && el.value !== String(b.secili)) el.value = b.secili;
      hepsi('button[data-blok]', this.kontrol).forEach(function (e) { self.blokYazisi(e, b.kip); });
      hepsi('input[data-ad]', this.kontrol).forEach(function (i) {
        var v = i.dataset.ad === 'can' ? Math.ceil(b.can) : Math.round(b[i.dataset.ad]);
        if (document.activeElement !== i) i.value = v;
      });
    }
  };

  // ---- Ders sayfası ----

  function ders(kutu) {
    var veri = JSON.parse(sec('#boot-veri').textContent), slug = veri.slug;
    var adimlar = hepsi('.adim', kutu), noktalar = hepsi('.serit-adim a', kutu), tz = null, simdiki = -1;
    var tezgahKutu = sec('.tezgah', kutu);
    var baslat = sec('.canli-baslat', kutu), canli = null;      // canli: { yuzey, yonetmen } canlı ders açıkken
    kutu.classList.add('etkin');

    function ad(i) { return adimlar[i].id; }
    function isaretle() {
      noktalar.forEach(function (a, i) {
        var b = veri.adimlar[i] ? bitti(slug, i) : i === adimlar.length - 1 && sayi(slug) >= veri.adimlar.length;
        a.classList.toggle('tamam', b);
        a.setAttribute('aria-current', i === simdiki ? 'step' : 'false');
      });
    }
    function tezgahKur() {
      if (tz) return;
      tz = window.bootTezgah = new Tezgah(tezgahKutu, {
        degisti: function (kod) { if (canli && canli.yuzey.demo) return; var t = slug + '/' + simdiki; sakla(t, function (k) { k.taslak[t] = kod; }); if (canli) canli.yuzey.yay({ t: 'yazdi', kod: kod }); },
        calisti: function () { if (canli) canli.yuzey.calisti(); },
        denetlendi: function (l) {
          hepsi('.denetim li', adimlar[simdiki]).forEach(function (li, n) { li.className = !l[n] ? '' : l[n].gecti ? 'gecti' : 'kaldi'; });
        },
        gecti: function () { basari(); },
        sonuclandi: function (m) { if (canli) canli.yuzey.sonuclandi(m); },
        oyunda: function (e) { if (canli) canli.yuzey.konusuldu(e); },
        gezi: function (acik) { if (canli) canli.yuzey.yay({ t: 'oyunda', acik: acik }); },
        canli: function () { return !!canli; }
      });
    }
    /** gosteri: canlı ders bu adımı kendi kodu ve dünyasıyla gösteriyor { kod, ortam }; hiçbir şey kaydedilmez. */
    function git(i, odak, gosteri) {
      i = Math.max(0, Math.min(adimlar.length - 1, i));
      if (i === simdiki && !canli) return;
      if (tz && tz.bekleyen && !gosteri) { tz.bekleyen = null; kazan(simdiki); }      // doğru çözdü, "Oyunu izle" bitmeden başka adıma geçti
      simdiki = i;
      if (seritBaslat) seritBaslat.hidden = i === 0;
      adimlar.forEach(function (a, j) { a.hidden = j !== i; });
      var v = veri.adimlar[i], kodlu = v && (v.tur === 'kod' || v.tur === 'panel');
      kutu.classList.toggle('iki', !!kodlu && !canli); kutu.classList.toggle('kodsuz', v ? v.tur === 'panel' || !kodlu && !gosteri : true);
      tezgahKutu.hidden = !kodlu && !canli;
      if (kodlu || gosteri) {
        tezgahKur();
        v = gosteri ? { ad: v.ad, baslangic: '', ortam: gosteri.ortam || v.ortam || {}, denetim: null, kurulum: gosteri.kurulum || v.kurulum, bolumler: v.bolumler, ac: '' } : v;
        tz.kur(v, gosteri ? gosteri.kod || '' : kayit.taslak[slug + '/' + i]);
        hepsi('.denetim li', adimlar[i]).forEach(function (li) { li.className = !gosteri && bitti(slug, i) ? 'gecti' : ''; });
      }
      else if (tz) tz.bildir();
      if (gosteri) { isaretle(); return; }
      adimlar[i].dispatchEvent(new CustomEvent('bootcamp-acildi'));
      if (i === adimlar.length - 1) { sonEkran(); }
      sakla('son', function (k) { k.son = slug + '#' + ad(i); });
      if (location.hash.slice(1) !== ad(i)) history.replaceState(null, '', '#' + ad(i));
      isaretle();
      if (odak) { window.scrollTo(0, 0); sec('h1, h2', adimlar[i]).focus({ preventScroll: true }); }
    }
    function sonraki() { git(simdiki + 1, true); }
    /** Adım bitince çıkan düğme. Canlı derste sırayı yönetmen bilir, düğme ona haber verir. */
    function ileriDugmesi() {
      if (canli) return dugme('ana', 'Devam', function () { canli.yuzey.yay({ t: 'devam' }); });
      return dugme('ana', simdiki + 1 === adimlar.length - 1 ? 'Dersi bitir' : 'Sonraki adım', sonraki);
    }

    // ---- Canlı ders: sayfa sesle birlikte dersi oynar (yuzey.js ve bootcamp/anlatim/yonetmen.js) ----

    var taban = new URL('bootcamp/anlatim/', kok).href, modul = null, hazir = null;
    function canliHazirla() { return modul || (modul = import(taban + 'yonetmen.js' + SURUM).then(function (m) { return (hazir = m); })); }
    function canliAc() {
      document.documentElement.classList.add('canli-ders');
      kutu.classList.add('canli'); kutu.classList.remove('iki');
      canli = {};
      tezgahKur(); tezgahKutu.hidden = false;
      if (!tz.adim) tz.kur({ ad: 'Giriş', baslangic: '', ortam: (veri.adimlar.filter(function (v) { return v.ortam; })[0] || {}).ortam, denetim: null });
      canli.yuzey = new window.BootYuzey({
        kutu: kutu, veri: veri, tz: function () { return tz; }, simdiki: function () { return simdiki; }, git: git, kazan: kazan, cik: canliKapat,
        bitti: function (n) { return bitti(slug, n); },
        hatirla: function (o) { sakla('canli/' + slug, function (k) { if (o) k.canli[slug] = o; else delete k.canli[slug]; }); },
        hatirlanan: function () { return kayit.canli[slug] || null; }
      });
      canli.yonetmen = hazir.ac(canli.yuzey, { taban: taban, ders: slug, surum: SURUM });
      canli.yonetmen.basla();
    }
    function canliKapat() {
      if (!canli) return;
      var c = canli, i = simdiki;
      canli = null;
      try { if (c.yonetmen) c.yonetmen.kapat(); } finally {
        if (c.yuzey) c.yuzey.kaldir();
        document.documentElement.classList.remove('canli-ders');
        kutu.classList.remove('canli', 'gosteri', 'metin-acik'); delete kutu.dataset.duzen;
        simdiki = -1; git(i, true); baslatYaz();
      }
    }
    function baslatYaz() { baslat.disabled = false; seritBaslat.textContent = sec('b', baslat).textContent = kayit.canli[slug] ? 'Derse devam et' : 'Derse başla'; }
    // Okuma görünümünde her adımdan canlı derse dönülebilsin diye üst şeritte de durur.
    var seritBaslat = baslat && dugme('canli-don', '', function () { baslat.click(); });
    if (baslat) {
      baslatYaz();
      // Ses, düğmeye basıldığı anda açılabilsin diye yönetmen önceden yüklenir.
      if ('requestIdleCallback' in window) requestIdleCallback(function () { canliHazirla().catch(function () { modul = null; }); });
      baslat.addEventListener('click', function () {
        if (hazir) { canliAc(); return; }
        baslat.disabled = true; seritBaslat.textContent = sec('b', baslat).textContent = 'Yükleniyor';
        canliHazirla().then(canliAc).catch(function () { modul = null; canliKapat(); baslat.disabled = false; seritBaslat.textContent = 'Yeniden dene'; sec('b', baslat).textContent = 'Ders açılamadı, yeniden dene'; });
      });
      sec('.serit-adim', kutu).before(seritBaslat, dugme('canli-metin', 'Metni oku', function (o) { o.currentTarget.setAttribute('aria-pressed', kutu.classList.toggle('metin-acik')); }), dugme('canli-cik', 'Çık', canliKapat));
    }
    /** Adımı bitmiş sayar; dersin ya da seviyenin son adımıysa başarım gösterir. */
    function kazan(i) {
      var n = veri.adimlar.length, vardi = sayi(slug) >= n, l = veri.seviye.dersler;
      bitir(slug, i);
      isaretle();
      var ders = sayi(slug) >= n, seviye = ders && veri.seviye.tam && Object.keys(l).every(function (d) { return sayi(d) >= l[d]; });
      haber('ilerledi', { ders: slug, no: i, dersBitti: ders, seviyeBitti: seviye ? veri.seviye.kimlik : null });
      if (vardi || !ders) return;
      basarim('Ders tamamlandı!', veri.baslik, veri.simge);
      if (seviye) {
        setTimeout(function () { basarim('Seviye bitti!', veri.seviye.ad + ' seviyenin bütün dersleri tamam', 'nether_star'); cal('ui.toast.challenge_complete', 1); }, 1200);
      }
    }
    function basari() {
      if (canli && canli.yuzey.demo) { tz.bildir(); return; }
      var ilk = !bitti(slug, simdiki);
      kazan(simdiki);
      if (ilk) cal('entity.player.levelup', 1);
      tz.bildir('tamam', veri.adimlar[simdiki].bravo || 'Oldu!', '', null, ileriDugmesi());
    }
    function sonEkran() {
      var eksik = veri.adimlar.map(function (a, i) { return bitti(slug, i) ? null : i; }).filter(function (i) { return i !== null; });
      var k = sec('.eksikler', adimlar[adimlar.length - 1]);
      k.hidden = !eksik.length;
      k.replaceChildren();
      if (eksik.length) {
        k.append('Atladığın adımlar var: ');
        eksik.forEach(function (i, n) { var a = yap('a', '', veri.adimlar[i].ad); a.href = '#' + ad(i); if (n) k.append(', '); k.append(a); });
        k.append('. Sonra da dönebilirsin.');
      }
      sec('.bitti-baslik', adimlar[adimlar.length - 1]).textContent = eksik.length ? 'Dersin sonu' : 'Ders tamam';
    }

    hepsi('.ileri', kutu).forEach(function (d) { d.addEventListener('click', function () { if (veri.adimlar[simdiki] && veri.adimlar[simdiki].tur === 'giris') kazan(simdiki); sonraki(); }); });
    hepsi('.cozum-koy', kutu).forEach(function (d) { d.addEventListener('click', function () { var v = veri.adimlar[simdiki]; if (v.tur === 'panel') { tz.cozumKoy(v.cozum); return; } tz.ed.degistir(v.cozum); }); });
    hepsi('.soru', kutu).forEach(function (f) {
      var i = adimlar.indexOf(f.closest('.adim')), v = veri.adimlar[i];
      hepsi('button', f).forEach(function (d, n) {
        d.addEventListener('click', function () {
          var s = v.secenek[n];
          if (canli) canli.yuzey.yay({ t: 'cevap', no: i, secenek: n, dogru: !!s.dogru });
          d.classList.add(s.dogru ? 'dogru' : 'yanlis');
          var g = sec('.soru-cevap', f);
          g.replaceChildren(yap('p', '', s.aciklama));
          g.className = 'soru-cevap ' + (s.dogru ? 'dogru' : 'yanlis');
          if (s.dogru) {
            hepsi('button', f).forEach(function (x) { x.disabled = true; });
            if (!bitti(slug, i)) cal('entity.experience_orb.pickup', 1);
            kazan(i);
            g.appendChild(ileriDugmesi());
          }
        });
      });
    });
    // Gerçek oyunda yapılacaklar: hepsi işaretlenince adım biter. İşaretler taslak gibi saklanır.
    hepsi('.yapilacak', kutu).forEach(function (u) {
      var i = adimlar.indexOf(u.closest('.adim')), t = slug + '/' + i, l = hepsi('input', u), durum = u.nextElementSibling;
      l.forEach(function (k, n) { k.checked = (kayit.taslak[t] || '').split(',').indexOf(String(n)) >= 0; k.addEventListener('change', function () { yaz(true); }); });
      function yaz(elle) {
        var s = l.map(function (k, n) { return k.checked ? n : -1; }).filter(function (n) { return n >= 0; }), ilk = !bitti(slug, i);
        durum.replaceChildren(yap('span', '', s.length === l.length ? 'Hepsi tamam!' : s.length + ' / ' + l.length + ' işaretli. Oyun yanında değilse sonra dönebilirsin.'));
        if (elle) { sakla(t, function (k) { k.taslak[t] = s.join(','); }); if (canli) canli.yuzey.yay({ t: 'isaret', no: i, kac: s.length, toplam: l.length }); }
        if (s.length === l.length) { if (elle) { if (ilk) cal('entity.player.levelup', 1); kazan(i); } durum.append(ileriDugmesi()); }
        else durum.append(dugme('sonra', 'Sonra yaparım', function () { if (canli) canli.yuzey.yay({ t: 'devam', atladi: true }); else sonraki(); }));
      }
      u.closest('.adim').addEventListener('bootcamp-acildi', function () { yaz(); });
    });

    // Parçaları doğru kutuya koyma: parçaya sonra kutuya dokunarak ya da sürükleyerek.
    hepsi('.tasi', kutu).forEach(function (t) {
      var i = adimlar.indexOf(t.closest('.adim')), v = veri.adimlar[i], g = sec('.soru-cevap', t), secili = null, l = hepsi('.tasi-parca', t), kutular = hepsi('.tasi-kutu', t);
      function sec_(p) { secili = p; l.forEach(function (x) { x.setAttribute('aria-pressed', x === p); }); }
      function koy(p, n) {
        var b = v.parca[Number(p.dataset.no)], dogru = b.kutu === n;
        g.className = 'soru-cevap ' + (dogru ? 'dogru' : 'yanlis'); g.replaceChildren(yap('p', '', dogru ? b.aciklama : '"' + p.textContent + '" buraya ait değil. Bir daha düşün.'));
        if (canli) canli.yuzey.yay({ t: 'cevap', no: i, parca: Number(p.dataset.no), kutu: n, dogru: dogru });
        if (!dogru) { kutular[n].classList.remove('titre'); void kutular[n].offsetWidth; kutular[n].classList.add('titre'); return; }
        kutular[n].appendChild(p); p.disabled = true; p.draggable = false; sec_(null);
        if (l.every(function (x) { return x.disabled; })) { if (!bitti(slug, i)) cal('entity.experience_orb.pickup', 1); kazan(i); g.appendChild(ileriDugmesi()); }
      }
      l.forEach(function (p) {
        p.draggable = true;
        p.addEventListener('click', function () { sec_(secili === p ? null : p); });
        p.addEventListener('dragstart', function (o) { sec_(p); o.dataTransfer.setData('text/plain', p.textContent); o.dataTransfer.effectAllowed = 'move'; });
      });
      kutular.forEach(function (k, n) {
        k.addEventListener('click', function () { if (secili) koy(secili, n); else if (!l.every(function (x) { return x.disabled; })) { g.className = 'soru-cevap'; g.replaceChildren(yap('p', '', 'Önce yukarıdan bir parça seç, sonra kutuya dokun.')); } });
        k.addEventListener('dragover', function (o) { if (secili) o.preventDefault(); });
        k.addEventListener('drop', function (o) { o.preventDefault(); if (secili) koy(secili, n); });
      });
    });

    kutu.addEventListener('click', function (o) {
      var a = o.target.closest('a[href^="#"]');
      if (!a) return;
      var h = a.getAttribute('href').slice(1);
      for (var i = 0; i < adimlar.length; i++) if (ad(i) === h) { o.preventDefault(); if (canli) canli.yuzey.yay({ t: 'adim', no: i }); else git(i, true); return; }
    });
    function adresten() { for (var i = 0; i < adimlar.length; i++) if (ad(i) === location.hash.slice(1)) { git(i); return true; } return false; }
    addEventListener('hashchange', function () { if (!canli) adresten(); });
    document.addEventListener('bootcamp:kayit-degisti', function () { oku(); isaretle(); });
    if (!adresten()) {
      // Yarım kalan derste ilk bitmemiş adımdan başla.
      var i = 0;
      while (i < veri.adimlar.length && bitti(slug, i)) i++;
      git(i >= veri.adimlar.length ? 0 : i);
    }
  }

  // ---- Kurs girişi: açılış ekranı ve seviye haritası ----

  var KIVILCIM = ['Kurulum yok!', 'Noktalı virgülü unutma!', 'Hata mesajı dostundur!', 'Önce çalıştır, sonra sor!', 'Creeper\'sız öğrenme!', 'Kopyala, boz, düzelt!', '20 tick bir saniye!', 'Sıfırdan başlar!'];
  /** Minecraft adında yalnız İngilizce harf, rakam ve alt çizgi olur: "Çırak Ali" yerine "Cirak_Ali". */
  function temizAd(y) { return y.replace(/ı/g, 'i').normalize('NFD').replace(/ /g, '_').replace(/[^A-Za-z0-9_]/g, '').slice(0, 16); }

  function giris(kutu) {
    var dunya = window.BootDunya ? new window.BootDunya(sec('.acilis-dunya', kutu), kayit.ad) : null;
    var basla = sec('.basla-tusu', kutu), menu = sec('.menu', kutu), adP = sec('.ad-pencere', kutu), ayarP = sec('.ayar-pencere', kutu), kilit = sec('.kilit-kutusu', kutu);
    var biten, ilkYazi = basla.textContent;

    sec('.kivilcim', kutu).textContent = KIVILCIM[Math.floor(Math.random() * KIVILCIM.length)];
    function ciz() {
      biten = haritayiCiz(kutu);
      if (!biten.siradaki) { basla.textContent = 'Dersleri tekrarla'; basla.href = '#harita'; return; }
      var a = sec('a', biten.siradaki);
      basla.textContent = biten.adim ? 'Devam et' : ilkYazi;
      if (biten.adim) basla.appendChild(yap('small', '', a.textContent));
      basla.href = kayit.son && kayit.son.split('#')[0] === biten.siradaki.dataset.ders ? a.href + '#' + kayit.son.split('#')[1] : a.href;
    }
    ciz();
    document.addEventListener('bootcamp:kayit-degisti', function () { oku(); ciz(); });

    // Menü oyundaki gibi yukarı ve aşağı okla da gezilir.
    menu.addEventListener('keydown', function (o) {
      if (o.key !== 'ArrowDown' && o.key !== 'ArrowUp') return;
      var l = hepsi('.tas:not([hidden])', menu), i = l.indexOf(document.activeElement);
      o.preventDefault();
      l[(i + (o.key === 'ArrowDown' ? 1 : l.length - 1)) % l.length].focus();
    });
    kutu.addEventListener('click', function (o) { if (o.target.closest('.tas')) cal('ui.button.click'); });

    function goster(p, odak) { [menu, adP, ayarP].forEach(function (e) { e.hidden = e !== p; }); if (odak) odak.focus(); }
    hepsi('.geri', kutu).forEach(function (g) { g.addEventListener('click', function () { goster(menu, basla); }); });

    // İlk kez başlayan önce karakterine ad verir.
    var yeni = sec('#yeni-ad', kutu), adim = sec('#oyuncu-adi', kutu);
    basla.addEventListener('click', function (o) {
      if (biten.adim || kayit.son || o.ctrlKey || o.metaKey || o.shiftKey) return;
      o.preventDefault();
      yeni.value = kayit.ad;
      goster(adP, yeni);
    });
    [yeni, adim].forEach(function (g) {
      g.addEventListener('input', function () {
        var y = temizAd(g.value);
        if (g.value !== y) g.value = y;
        sakla('ad', function (k) { k.ad = y; });
        if (dunya) dunya.adlandir(y);
      });
    });
    adP.addEventListener('submit', function (o) {
      o.preventDefault();
      if (dunya) dunya.kutla();
      cal('entity.player.levelup', 1);
      setTimeout(function () { location.href = basla.href; }, dunya && !dunya.sahne.az ? 650 : 0);
    });

    // Ayarlar
    var ses = sec('.ses', kutu), sil = sec('.sifirla', kutu), ac = sec('.ayar-ac', kutu);
    ac.hidden = false;
    ac.addEventListener('click', function () { adim.value = kayit.ad; sil.disabled = !biten.adim; goster(ayarP, adim); });
    function sesYaz() { ses.textContent = 'Ses: ' + (kayit.ses ? 'açık' : 'kapalı'); }
    ses.addEventListener('click', function () { var y = kayit.ses ? 0 : 1; sakla('ses', function (k) { k.ses = y; }); sesYaz(); });
    sesYaz();
    sil.addEventListener('click', function () {
      if (sil.dataset.emin) { degisen = {}; sakla('sil', function (k) { k.adim = {}; k.taslak = {}; k.canli = {}; k.son = ''; }); haber('sifirlandi'); location.reload(); return; }
      sil.dataset.emin = 1; sil.textContent = 'Emin misin? Kodların da silinir';
    });

    // Kilitli ders: sırayı önerir ama kapıyı kapatmaz.
    sec('.harita', kutu).addEventListener('click', function (o) {
      var bag = o.target.closest('.kilitli a');
      if (!bag || !kilit.showModal || o.ctrlKey || o.metaKey || o.shiftKey) return;
      o.preventDefault();
      var s = sec('a', biten.siradaki);
      sec('p', kilit).textContent = 'Dersler birbirinin üstüne kurulu. Sıradaki dersin: ' + s.textContent + '. Konuyu zaten biliyorsan bunu yine de açabilirsin.';
      sec('.ana', kilit).href = basla.href;
      sec('.yine', kilit).href = bag.href;
      kilit.showModal();
    });
    sec('.kapat', kilit).addEventListener('click', function () { kilit.close(); });
    kilit.addEventListener('click', function (o) { if (o.target === kilit) kilit.close(); });
  }

  /** Yuvaların durumunu kayda göre boyar. { adim: biten adım, siradaki: ilk bitmemiş ders } döner. */
  function haritayiCiz(kutu) {
    var toplam = 0, biten = 0, bitenDers = 0, siradaki = null, onceki = true, dersler = hepsi('.parkur li[data-ders]', kutu);
    hepsi('.ben', kutu).forEach(function (e) { e.remove(); });
    dersler.forEach(function (li) {
      var n = Number(li.dataset.adim), b = Math.min(n, sayi(li.dataset.ders)), tamam = b === n;
      toplam += n; biten += b;
      // Yalnız "Kendi oyununda yap" listesi kalmışsa ders geçilmiş sayılır: Minecraft'ı yanında olmayan takılmasın.
      var oyunda = (li.dataset.oyunda || '').split(',').filter(Boolean).map(Number), gecti = tamam || b > 0 && Array.apply(null, Array(n)).every(function (_, i) { return bitti(li.dataset.ders, i) || oyunda.indexOf(i) >= 0; });
      if (tamam) bitenDers++;
      if (!gecti && !siradaki) siradaki = li;
      li.classList.toggle('siradaki', li === siradaki);
      li.classList.toggle('tamam', tamam);
      li.classList.toggle('kilitli', !tamam && !b && !onceki);
      sec('.ders-durum', li).textContent = tamam ? 'Tamam' : gecti ? 'Oyunda dene' : b ? b + ' / ' + n + ' adım' : !onceki ? 'Kilitli' : n + ' adım';
      onceki = gecti;
    });
    if (!siradaki) siradaki = dersler.filter(function (li) { return !li.classList.contains('tamam'); })[0] || null;
    hepsi('.seviye', kutu).forEach(function (s) {
      s.style.setProperty('--doku', 'url(' + S.zemin(s.dataset.doku) + ')');
      var l = hepsi('li[data-ders]', s), t = l.filter(function (li) { return li.classList.contains('tamam'); }).length;
      if (!t) return;
      s.classList.toggle('bitti', t === l.length && !sec('.yakinda', s));
      sec('.sv-durum', s).textContent = sec('.yakinda', s) ? 'Açık ' + l.length + ' dersin ' + t + ' tanesi bitti' : t + ' / ' + l.length + ' ders bitti';
    });
    if (siradaki) {
      var ben = yap('img', 'ben');
      ben.src = S.simge('kafa'); ben.alt = 'Buradasın';
      sec('.yuva', siradaki).appendChild(ben);
    }
    sec('.xp i', kutu).style.width = biten / toplam * 100 + '%';
    sec('.xp b', kutu).textContent = bitenDers;
    sec('.xp-yazi', kutu).textContent = !biten ? dersler.length + ' ders, ' + toplam + ' adım seni bekliyor' : siradaki ? biten + ' / ' + toplam + ' adım bitti' : sec('.yakinda', kutu) ? 'Açık derslerin hepsi bitti, yenisi yakında' : 'Bütün dersleri bitirdin';
    return { adim: biten, siradaki: siradaki };
  }

  // ---- Serbest alan ----

  function serbest(kutu) {
    var ornekler = JSON.parse(sec('#boot-veri').textContent).ornekler, secim = sec('#ornek', kutu);
    var tz = window.bootTezgah = new Tezgah(sec('.tezgah', kutu), {
      degisti: function (kod) { var t = 'serbest/' + secim.value; sakla(t, function (k) { k.taslak[t] = kod; }); }, calisti: BOS, denetlendi: BOS, sonuclandi: BOS, oyunda: BOS, canli: BOS,
      gecti: function () { tz.bildir(); }
    });
    function ac() { var o = ornekler[secim.value]; tz.kur(o, kayit.taslak['serbest/' + secim.value]); sec('.ornek-not', kutu).textContent = o.not || ''; }
    secim.addEventListener('change', ac);
    ac();
  }

  hepsi('img[data-simge]').forEach(function (r) { r.src = S.simge(r.dataset.simge); });
  if (sec('.boot-ders')) ders(sec('.boot-ders'));
  if (sec('.boot-giris')) giris(sec('.boot-giris'));
  if (sec('.boot-serbest')) serbest(sec('.boot-serbest'));
})();
