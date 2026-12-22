/* Mappet Bootcamp: c.httpGet ve c.httpPost.

   Gerçek ağa hiç çıkılmaz: cevapları adımın kendi taklit web sunucusu verir. Kurallar Mappet'in ScriptHttp ve ScriptHttpRules
   sınıflarındaki gibidir. İzinsiz adres, bozuk adres, fonksiyon yerine başka bir şey ve dolu sıra (2 çalışan + 8 bekleyen)
   hemen hata verir. Bağlantı, süre ve boyut sorunları ise cevabın getError() yazısında gelir; o zaman getStatus() 0'dır.
   Cevap sonraki bir tick'te, isteyen olayın kopyasıyla gelir.

     ortam: { "http": { "izin": "oyun.example.com", "sure": 10, "enCokKb": 1024, "kapali": false,
              "cevap": { "https://oyun.example.com/odul.json": { "durum": 200, "govde": {...} ya da "yazı", "gecikme": 12, "baslik": {...},
                                                                 "hata": "ConnectException: ...", "sus": true } } } }
     sus: sunucu hiç cevap vermez, süre dolar. Listede olmayan sayfa 404, listede olmayan alan adı "could not be resolved".
     Panel adımında izin listesi McLib ayarlarındadır: kurulum { "ayar": { "http_allowed_hosts": "" } } (mpanel-ag.js).

   kap.js'e takılır. Hem Web Worker'da hem Node'da çalışır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) { require('./kap.js'); module.exports = kur(require('./taklit.js'), require('./denetim.js')); }
  else kok.Ag = kur(kok.Taklit, kok.Denetim);
})(typeof self !== 'undefined' ? self : this, function (T, Denetim) {
  'use strict';

  var A = T.arac, hataAt = A.hataAt, CALISAN = 2, SIRA = 8;

  // ---- İzin ----

  function sade(h) { h = String(h).trim().toLowerCase(); return h.slice(-1) === '.' ? h.slice(0, -1) : h; }
  function kayitlar(l) { return String(l || '').split(',').map(sade).filter(function (e) { return e.slice(0, 2) === '*.' ? e.length > 2 && e.indexOf('*', 1) < 0 : e && e.indexOf('*') < 0; }); }
  /** "*.example.com" alt adlara izin verir, example.com'un kendisine vermez. */
  function izinli(l, ev) { ev = sade(ev); return !!ev && kayitlar(l).some(function (e) { return e[0] === '*' ? ev.length > e.length - 1 && ev.slice(1 - e.length) === e.slice(1) : e === ev; }); }
  function ayir(url) { var m = /^([a-z][a-z0-9+.-]*):\/\/(?:([^\/?#@\s]*)@)?([^\/?#:\s]*)(?::\d+)?([\/?#]\S*)?$/i.exec(String(url).trim()); return m ? { tur: m[1].toLowerCase(), kisi: m[2], ev: m[3] } : null; }
  /** [İngilizce neden, Türkçe açıklama] ya da null */
  function neden(url, izin) {
    var u, p;
    if (!kayitlar(izin).length) return ['the HTTP helper is off: scripts.http_allowed_hosts is empty', 'İnternet istekleri kapalı: izinli adres listesi boş. Sunucu sahibi McLib ayarlarında Script\'lerin çağırabileceği adresler kutusuna alan adını yazar.'];
    if (url === null || url === undefined || !String(url).trim()) return ['no address given', 'Adres boş geldi. Adresi bir state\'ten okuyorsan o satır hiç yazılmamış olabilir.'];
    if (String(url).length > 2048) return ['the address is longer than 2048 characters', 'Adres çok uzun. Uzun bilgiyi adrese değil, httpPost gövdesine koy.'];
    if (!(u = ayir(url))) return ['not a valid address', '"' + url + '" bir web adresi değil. https:// ile başlamalı, içinde boşluk olmamalı.'];
    if (u.tur !== 'https') return ['only https:// addresses are allowed', 'Yalnız https:// ile başlayan adresler çalışır.'];
    if (u.kisi !== undefined) return ['addresses with a user name or password are not allowed', 'Adresin içine kullanıcı adı ya da parola yazılmaz.'];
    if (!u.ev) return ['the address has no host', 'Adreste alan adı yok.'];
    p = /^(\d+)\.(\d+)\.\d+\.\d+$/.exec(u.ev);
    if (p && (/^(0|10|127)$/.test(p[1]) || p[1] === '192' && p[2] === '168' || p[1] === '169' && p[2] === '254' || p[1] === '172' && p[2] >= 16 && p[2] <= 31)) return [u.ev + ' is a local or private address', 'Kendi bilgisayarına ya da ev ağına istek atılamaz.'];
    if (!izinli(izin, u.ev)) return [u.ev + ' is not in scripts.http_allowed_hosts', '"' + u.ev + '" izinli adres listesinde yok. Listeye yalnız alan adı yazılır: https:// ve sayfa adı olmadan.'];
    return null;
  }

  function ayar(o) {
    var k = o.sistem && o.sistem.k && o.sistem.k.ayar, a = o.ag.ayar;
    return k ? { izin: k.http_allowed_hosts || '', sure: k.http_timeout_seconds || 10, kb: k.http_max_kb || 1024 } : { izin: a.izin || '', sure: a.sure || 10, kb: a.enCokKb || 1024 };
  }

  // ---- Cevap ----

  var Cevap = A.sinif('IScriptHttpResponse', {
    getUrl: function () { return this._.url; }, getStatus: function () { return this._.durum; }, getBody: function () { return this._.govde; }, getError: function () { return this._.hata; },
    isOk: function () { return !this._.hata && this._.durum >= 200 && this._.durum < 300; },
    getHeader: function (ad) { var b = this._.baslik, k = Object.keys(b).filter(function (x) { return x.toLowerCase() === String(ad).toLowerCase(); })[0]; return k ? String(b[k]) : ''; }
  });
  function boy(s) { return unescape(encodeURIComponent(s)).length; }
  /** Taklit web sunucusu: { bekle (tick), durum, govde, hata, baslik } */
  function sor(o, url, post, a) {
    var ag = o.ag, l = ag.ayar.cevap || {}, ev = ayir(url).ev.toLowerCase(), r = l[url], sure = a.sure * 20, x;
    if (!Object.keys(l).some(function (k) { return ayir(k).ev.toLowerCase() === ev; })) return { bekle: 4, durum: 0, govde: '', hata: ev + ' could not be resolved', baslik: {} };
    if (ag.kapali) return { bekle: 6, durum: 0, govde: '', hata: 'ConnectException: Connection refused', baslik: {} };
    r = r || { durum: 404, govde: 'Not Found' };
    x = { bekle: r.gecikme === undefined ? 12 : r.gecikme, durum: r.durum === undefined ? (post ? 204 : 200) : r.durum, govde: r.govde === undefined ? '' : typeof r.govde === 'string' ? r.govde : JSON.stringify(r.govde), hata: r.hata || '', baslik: r.baslik || {} };
    if (r.sus || x.bekle > sure) { x.bekle = sure; x.hata = 'the response took too long'; }
    else if (boy(x.govde) > a.kb * 1024) x.hata = 'the response is larger than ' + a.kb + ' KB (scripts.http_max_kb)';
    if (x.hata) { x.durum = 0; x.govde = ''; x.baslik = {}; }
    return x;
  }

  function iste(c, yontem, url, govde, tur, geri) {
    var o = c._.o, ag = o.ag, a = ayar(o), n, i, x, bas, son, ev;
    if (typeof geri !== 'function') hataAt('java.lang.IllegalStateException: http' + (yontem === 'GET' ? 'Get' : 'Post') + ' needs a function to call with the response in script ' + (c._.script || 'ilk.js') + '!',
      'Son bilgi, cevap gelince çağrılacak fonksiyondur. Adının sonuna parantez koyduysan kaldır: cevapGeldi() yerine cevapGeldi.');
    n = neden(url, a.izin);
    if (n) hataAt('java.lang.IllegalStateException: HTTP request refused: ' + n[0], n[1]);
    url = String(url).trim(); ev = ayir(url).ev;
    if (govde !== null && boy(govde) > a.kb * 1024) hataAt('java.lang.IllegalStateException: HTTP request refused: the body is larger than ' + a.kb + ' KB (scripts.http_max_kb)', 'Göndermek istediğin yazı izin verilenden büyük.');
    if (ag.biten.filter(function (t) { return t > o.tick; }).length >= CALISAN + SIRA) hataAt('java.lang.IllegalStateException: HTTP request refused: 10 requests are already running or waiting', 'Aynı anda en çok 10 istek olur. Her tick ya da her tıkta istek atma; cevabı sakla, seyrek sor.');
    ag.istek.push({ yontem: yontem, adres: url, govde: govde === null ? '' : govde, tur: govde === null ? '' : tur && String(tur).trim() || 'text/plain; charset=utf-8', tick: o.tick });
    x = sor(o, url, govde !== null, a);
    i = ag.bos[0] <= ag.bos[1] ? 0 : 1; bas = Math.max(o.tick, ag.bos[i]); son = ag.bos[i] = bas + Math.max(1, x.bekle);
    ag.biten = ag.biten.filter(function (t) { return t > o.tick; }).concat(son);
    o.yay({ t: 'uyari', yazi: 'Ağ: ' + yontem + ' ' + ev + ' isteği yola çıktı' });
    o.kuyruk.push({ kalan: son - o.tick - 1, olay: c._, f: function (c2) {
      o.yay({ t: 'uyari', yazi: 'Ağ: ' + ev + (x.hata ? ' cevap vermedi: ' + x.hata : ' cevabı geldi, durum ' + x.durum) });
      geri(A.yeni(Cevap, { url: url, durum: x.durum, govde: x.govde, hata: x.hata, baslik: x.baslik }), c2);
    } });
  }
  A.Olay.httpGet = function (url, geri) { iste(this, 'GET', url, null, null, geri); };
  A.Olay.httpPost = function (url, govde, tur, geri) { iste(this, 'POST', url, govde === null || govde === undefined ? '' : String(govde), tur, geri); };

  T.KUR.push(function (o, ayar) { o.ag = { ayar: Object.assign({}, ayar.http), kapali: !!(ayar.http || {}).kapali, istek: [], bos: [0, 0], biten: [] }; });
  /** Ekrandaki "Web sunucusunu kapat" düğmesi. */
  T.EK.ag = function (o) { o.ag.kapali = !o.ag.kapali; o.kirli = true; o.yay({ t: 'uyari', yazi: o.ag.kapali ? 'Web sunucusu kapandı: artık hiçbir adres cevap vermiyor' : 'Web sunucusu yeniden açıldı' }); };
  T.ANLIK.push(function (o, d) { d.ag = o.ag.ayar.cevap ? { kapali: o.ag.kapali } : null; });

  // ---- Denetim ----

  var De = Denetim.Deneme.prototype;
  /** Web sunucusuna ulaşan istekler: [{ yontem, adres, govde, tur, tick }] */
  De.istekler = function (yontem) { return this.ortam.ag.istek.filter(function (i) { return !yontem || i.yontem === yontem; }); };
  /** Web sunucusunu kapatır ya da açar. */
  De.webKapat = function (evet) { this.ortam.ag.kapali = evet !== false; };
  /** Taklit sayfanın cevabını değiştirir: d.web("https://...", { govde: { odul: "minecraft:apple" } }) */
  De.web = function (url, cevap) { var a = this.ortam.ag.ayar; a.cevap = Object.assign({}, a.cevap); a.cevap[url] = cevap; };

  return { izinli: izinli, neden: neden };
});
