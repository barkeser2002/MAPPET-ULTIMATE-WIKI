/* Mappet Ultimate Wiki: tema, menü, kopyalama, satır bağlantısı ve arama. */
(function () {
  'use strict';

  var kok = new URL(document.documentElement.dataset.kok || './', location.href);
  function sec(s, e) { return (e || document).querySelector(s); }
  function hepsi(s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); }
  function yap(etiket, sinif, yazi) {
    var e = document.createElement(etiket);
    if (sinif) e.className = sinif;
    if (yazi !== undefined) e.textContent = yazi;
    return e;
  }

  // ---- Açık / koyu görünüm ----
  sec('.tema-degis').addEventListener('click', function () {
    var kokEleman = document.documentElement;
    var koyu = kokEleman.dataset.tema ? kokEleman.dataset.tema === 'koyu' : matchMedia('(prefers-color-scheme: dark)').matches;
    kokEleman.dataset.tema = koyu ? 'acik' : 'koyu';
    try { localStorage.setItem('tema', kokEleman.dataset.tema); } catch (e) { /* gizli sekme */ }
  });

  // ---- Yan menü ----
  var yan = sec('.yan');
  var menuDugme = sec('.menu-ac');
  function menu(ac) {
    yan.classList.toggle('ac', ac);
    menuDugme.setAttribute('aria-expanded', ac);
    menuDugme.setAttribute('aria-label', ac ? 'Menüyü kapat' : 'Menüyü aç');
    sec('use', menuDugme).setAttribute('href', ac ? '#s-kapat' : '#s-menu');
    document.body.style.overflow = ac ? 'hidden' : '';
    if (ac) seciliyiGoster();
  }
  function seciliyiGoster() {
    var ic = sec('.yan-ic');
    var secili = sec('[aria-current]', ic) || sec('.acik', ic);
    if (secili) ic.scrollTop += secili.getBoundingClientRect().top - ic.getBoundingClientRect().top - ic.clientHeight / 3;
  }
  if (yan) {
    seciliyiGoster();
    menuDugme.addEventListener('click', function () { menu(!yan.classList.contains('ac')); });
    yan.addEventListener('click', function (o) { if (o.target === yan) menu(false); });
    document.addEventListener('keydown', function (o) {
      if (o.key === 'Escape' && yan.classList.contains('ac')) { menu(false); menuDugme.focus(); }
    });
    matchMedia('(min-width: 961px)').addEventListener('change', function (o) { if (o.matches) menu(false); });
  }

  // ---- Kodu kopyalama ----
  function panoyaYaz(metin) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(metin);
    var alan = yap('textarea');
    alan.value = metin;
    document.body.appendChild(alan);
    alan.select();
    var oldu = document.execCommand('copy');
    alan.remove();
    return oldu ? Promise.resolve() : Promise.reject(new Error('kopyalanamadı'));
  }
  hepsi('.kod').forEach(function (kutu) {
    var dugme = yap('button', 'kopyala', 'Kopyala');
    dugme.type = 'button';
    dugme.addEventListener('click', function () {
      function goster(yazi) {
        dugme.textContent = yazi;
        dugme.classList.add('oldu');
        setTimeout(function () { dugme.textContent = 'Kopyala'; dugme.classList.remove('oldu'); }, 1600);
      }
      panoyaYaz(sec('code', kutu).textContent).then(function () { goster('Kopyalandı'); }, function () { goster('Kopyalanamadı'); });
    });
    kutu.appendChild(dugme);
  });

  // ---- Kaynak sayfasında #L120 ----
  function satiraGit() {
    var m = /^#L(\d+)$/.exec(location.hash);
    var kutu = sec('.kaynak');
    if (!m || !kutu) return;
    var pre = sec('code', kutu).parentNode;
    var stil = getComputedStyle(pre);
    var yukseklik = parseFloat(stil.lineHeight);
    var tepe = parseFloat(stil.paddingTop) + (m[1] - 1) * yukseklik;
    var isik = sec('.satir-isik', kutu) || kutu.appendChild(yap('div', 'satir-isik'));
    isik.style.top = tepe + 'px';
    isik.style.height = yukseklik + 'px';
    window.scrollTo({ top: kutu.getBoundingClientRect().top + scrollY + tepe - innerHeight / 3, behavior: 'instant' });
  }
  satiraGit();
  addEventListener('hashchange', satiraGit);

  // ---- "Bu sayfada" listesinde okunan başlık ----
  var tocBaglari = hepsi('.toc a');
  if (tocBaglari.length && 'IntersectionObserver' in window) {
    var gozcu = new IntersectionObserver(function (kayitlar) {
      kayitlar.forEach(function (k) {
        if (!k.isIntersecting) return;
        tocBaglari.forEach(function (a) {
          a.classList.toggle('burada', decodeURIComponent(a.hash.slice(1)) === k.target.id);
        });
      });
    }, { rootMargin: '-70px 0px -70% 0px' });
    hepsi('article :is(h2, h3)[id]').forEach(function (h) { gozcu.observe(h); });
  }

  // ---- Depodaki .md adresiyle gelenler (ör. .../teknikler/tus-bypass-2.md) ----
  if (sec('main h1') && document.title.indexOf('Bu sayfa yok') === 0) {
    var eski = location.pathname.replace(/(-\d+)?\.md$/, '.html');
    if (eski !== location.pathname) {
      fetch(eski, { method: 'HEAD' }).then(function (y) { if (y.ok) location.replace(eski + location.hash); });
    }
  }

  // ---- Arama ----
  // Önce arama.json'daki başlıklarda (anında), sonra Pagefind ile sayfa içeriğinde aranır.
  var pencere, kutu, sonucAlani, suzgecAlani, basliklar, pagefind, secilen = -1, bolum = '', sira = 0;

  function sade(s) {
    return s.replace(/İ/g, 'i').replace(/I/g, 'i').toLowerCase().replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g')
      .replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[âîû]/g, function (h) { return { 'â': 'a', 'î': 'i', 'û': 'u' }[h]; });
  }

  function kur() {
    pencere = yap('dialog', 'arama');
    pencere.setAttribute('aria-label', "Wiki'de ara");
    pencere.innerHTML = '<div class="arama-ust"><svg class="simge" aria-hidden="true"><use href="#s-ara"/></svg>' +
      '<input type="search" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-label="Aranacak metin" placeholder="setMotion, bekleme süresi, is not a function…">' +
      '<button class="dugme" type="button" aria-label="Aramayı kapat"><svg class="simge" aria-hidden="true"><use href="#s-kapat"/></svg></button></div>' +
      '<div class="suzgec" role="group" aria-label="Bölüme göre daralt"></div><div class="sonuclar" aria-live="polite"></div>';
    document.body.appendChild(pencere);
    kutu = sec('input', pencere);
    sonucAlani = sec('.sonuclar', pencere);
    suzgecAlani = sec('.suzgec', pencere);
    sec('.dugme', pencere).addEventListener('click', function () { pencere.close(); });
    pencere.addEventListener('click', function (o) { if (o.target === pencere) pencere.close(); });
    kutu.addEventListener('input', ara);
    kutu.addEventListener('keydown', tus);
  }

  function yukle() {
    if (!basliklar) {
      basliklar = fetch(new URL('arama.json', kok)).then(function (y) { return y.json(); }).then(function (liste) {
        var bolumler = [];
        liste.forEach(function (k) {
          k.sade = sade(k[0]);
          k.sadeUst = sade(k[2]);
          if (bolumler.indexOf(k[3]) < 0) bolumler.push(k[3]);
        });
        suzgecKur(bolumler);
        return liste;
      });
      basliklar.catch(function () { basliklar = null; });
    }
    if (!pagefind) {
      pagefind = import(new URL('pagefind/pagefind.js', kok).href).then(function (p) {
        return p.options({ baseUrl: kok.pathname, excerptLength: 22 }).then(function () { return p.init(); }).then(function () { return p; });
      });
      pagefind.catch(function () { pagefind = null; });
    }
  }

  function suzgecKur(bolumler) {
    // Menüdeki sırayı kullan.
    var menuSirasi = hepsi('.yan-ic > ul > li > a').map(function (a) { return a.textContent; });
    bolumler.sort(function (a, b) { return menuSirasi.indexOf(a) - menuSirasi.indexOf(b); });
    [''].concat(bolumler).forEach(function (ad) {
      var d = yap('button', '', ad || 'Hepsi');
      d.type = 'button';
      d.setAttribute('aria-pressed', ad === bolum);
      d.addEventListener('click', function () {
        bolum = ad;
        hepsi('button', suzgecAlani).forEach(function (x) { x.setAttribute('aria-pressed', x === d); });
        ara();
      });
      suzgecAlani.appendChild(d);
    });
  }

  function ac() {
    if (!pencere) kur();
    yukle();
    if (!pencere.open) pencere.showModal();
    kutu.select();
    if (!kutu.value) ara();
  }

  function puanla(k, sorgu, sozcukler) {
    var ad = k.sade, p = 0;
    if (ad === sorgu || ad === sorgu + '()') p = 100;
    else if (ad.indexOf(sorgu) === 0) p = 80;
    else if (ad.indexOf(' ' + sorgu) >= 0) p = 60;
    else if (ad.indexOf(sorgu) >= 0) p = 45;
    else {
      var tam = ad + ' ' + k.sadeUst;
      for (var i = 0; i < sozcukler.length; i++) if (tam.indexOf(sozcukler[i]) < 0) return 0;
      p = 30;
    }
    return p - (k[4] ? 25 : 0) - Math.min(ad.length, 60) / 10;
  }

  function sonucYaz(adres, ad, ust, ozet) {
    var a = yap('a');
    a.href = adres;
    a.appendChild(yap('b', '', ad));
    if (ust) a.appendChild(yap('small', '', ust));
    if (ozet) {
      // Pagefind özeti kaçırılmış metin ve <mark> etiketlerinden oluşur.
      var p = yap('p');
      p.innerHTML = ozet;
      a.appendChild(p);
    }
    return a;
  }

  function bos(yazi) { sonucAlani.replaceChildren(yap('p', 'bos', yazi)); }

  function ara() {
    var benim = ++sira;
    var ham = kutu.value.trim();
    var sorgu = sade(ham);
    secilen = -1;
    if (ham.length < 2) {
      bos('En az iki harf yaz. Türkçe harf kullanmadan da arayabilirsin: "parcacik" sayfa adlarında "parçacık" bulur.');
      return;
    }
    if (!basliklar) yukle();
    basliklar.then(function (liste) {
      if (benim !== sira) return;
      var sozcukler = sorgu.split(/\s+/);
      var bulunan = liste.map(function (k) { return [bolum && k[3] !== bolum ? 0 : puanla(k, sorgu, sozcukler), k]; })
        .filter(function (x) { return x[0] > 0; })
        .sort(function (a, b) { return b[0] - a[0]; })
        .slice(0, 8);
      var parca = document.createDocumentFragment();
      if (bulunan.length) {
        parca.appendChild(yap('h2', '', 'Sayfa adları'));
        bulunan.forEach(function (x) {
          parca.appendChild(sonucYaz(new URL(x[1][1], kok).href, x[1][0], x[1][2] || x[1][3]));
        });
      }
      sonucAlani.replaceChildren(parca);
      sonucAlani.scrollTop = 0;
      setTimeout(function () { if (benim === sira) icerikte(benim, ham, bulunan); }, 180);
    }, function () { bos('Arama dizini yüklenemedi. Bağlantını denetleyip yeniden dene.'); });
  }

  function icerikte(benim, ham, bulunan) {
    if (!pagefind) yukle();
    pagefind.then(function (p) {
      return p.search(ham, bolum ? { filters: { bolum: bolum } } : {});
    }).then(function (sonuc) {
      if (benim !== sira) return;
      var bakilan = 0;
      var liste = yap('div');
      var baslik = yap('h2', '', 'Sayfa içinde');
      var daha = yap('button', 'kopyala oldu', 'Daha fazla göster');
      daha.type = 'button';
      daha.style.cssText = 'position:static;margin:8px 10px';
      // Pagefind bir sözcüğü bulamazsa kısaltıp arar ("dondur" için "dosya" gibi); o sonuçları ele.
      var kokler = sade(ham).split(/[^a-z0-9_$]+/).filter(Boolean).map(function (s) { return s.slice(0, Math.max(3, Math.ceil(s.length * 0.75))); });
      function ilgili(v) {
        return (v.excerpt.match(/<mark>.*?<\/mark>/g) || []).some(function (m) {
          var yazi = sade(m);
          return kokler.some(function (k) { return yazi.indexOf(k) >= 0; });
        });
      }
      function ekle(kalan, tur) {
        var dilim = sonuc.results.slice(bakilan, bakilan + 12);
        bakilan += dilim.length;
        return Promise.all(dilim.map(function (r) { return r.data(); })).then(function (veri) {
          if (benim !== sira) return;
          var uygun = veri.filter(ilgili);
          uygun.forEach(function (v) { liste.appendChild(sonucYaz(v.url, v.meta.title, v.meta.ust, v.excerpt)); });
          var bitti = bakilan >= sonuc.results.length || tur >= 4;
          if (uygun.length < kalan && !bitti) return ekle(kalan - uygun.length, tur + 1);
          daha.hidden = bitti;
          if (liste.childNodes.length && !baslik.isConnected) sonucAlani.append(baslik, liste, daha);
          if (!liste.childNodes.length && !bulunan.length) {
            bos('"' + ham + '" için sonuç yok. Daha kısa bir sözcük dene ya da bölüm süzgecini kaldır.');
          }
        });
      }
      daha.addEventListener('click', function () { ekle(8, 1); });
      return ekle(8, 1);
    }).catch(function () {
      if (benim === sira && !bulunan.length) bos('Sayfa içi arama yüklenemedi. Sayfayı yenileyip yeniden dene.');
    });
  }

  function tus(o) {
    var baglar = hepsi('a', sonucAlani);
    if (o.key === 'ArrowDown' || o.key === 'ArrowUp') {
      if (!baglar.length) return;
      o.preventDefault();
      secilen = (secilen + (o.key === 'ArrowDown' ? 1 : -1) + baglar.length) % baglar.length;
      baglar.forEach(function (a, i) { a.classList.toggle('secili', i === secilen); });
      baglar[secilen].scrollIntoView({ block: 'nearest' });
    } else if (o.key === 'Enter' && baglar.length) {
      o.preventDefault();
      (baglar[secilen] || baglar[0]).click();
    }
  }

  hepsi('.ara-ac').forEach(function (d) { d.addEventListener('click', ac); });
  document.addEventListener('keydown', function (o) {
    var yaziyor = /^(INPUT|TEXTAREA|SELECT)$/.test(o.target.tagName) || o.target.isContentEditable;
    if ((o.key === '/' && !yaziyor && !o.ctrlKey && !o.metaKey) || (o.key.toLowerCase() === 'k' && (o.ctrlKey || o.metaKey))) {
      o.preventDefault();
      ac();
    }
  });
})();
