/* Mappet Bootcamp: güvenlik paneli, izinler, denetim kaydı ve script bütünlüğü.

   guvenlik: { acik: false, sahip: "", kisiler: [{ ad, izin: ["dashboard"], kara: false, not: "" }], opler: ["Ece"],
               denetim: [{ saat, kim, ne }], ayar: { ScriptIntegrity: "log" }, onay: { market: true ya da "onaylanan metin" } }

   Kurallar Mappet'in MappetSecurity, SecurityPresets, AdminGrantRule ve ScriptIntegrity sınıflarındaki gibidir.
   Hem sayfada (mpanel-sunucu) hem Web Worker'da hem Node'da çalışır; yalnız kurulumu okur ve değiştirir. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./kayit.js'));
  else kok.Guvenlik = kur(kok.Kayit);
})(typeof self !== 'undefined' ? self : this, function (K) {
  'use strict';

  var G = {};
  /** İzin -> panelde yazan adı, gruplar paneldeki sırayla. */
  G.AD = {
    all_access: 'Tüm yetkiler', admin: 'Yönetici', dashboard: 'Panel erişimi', security_access: 'Güvenlik menüsü', security_view_audit: 'Denetim kaydını gör', logs: 'Loglar',
    uis: 'Arayüz düzenleyici', huds: "HUD'lar", scripts: 'Scriptler', functions: 'Fonksiyonlar', blocks: 'Tetikleyici ve blok düzenleyicileri', item_scripts: 'Scriptli eşyalar',
    dialogues: 'Diyaloglar', regions: 'Bölgeler', condition_models: 'Koşul modelleri', npcs: "NPC'ler", factions: 'Fraksiyonlar', chains: 'Görev zincirleri',
    settings: 'Sunucu ayarları', crafting: 'Üretim', quests: 'Görevler', events: 'Olaylar', sounds: 'Sesler', textures: 'Dokular', models: 'Modeller', dimensions: 'Boyutlar'
  };
  G.GRUP = [
    ['Hızlı roller', ['all_access', 'admin']], ['Temel erişim', ['dashboard', 'security_access', 'security_view_audit', 'logs']],
    ['Düzenleyiciler ve çalışma zamanı', ['uis', 'huds', 'scripts', 'functions', 'blocks', 'item_scripts']], ['Hikâye ve dünya', ['dialogues', 'regions', 'condition_models', 'npcs', 'factions', 'chains']],
    ['İçerik düzenleyiciler', ['settings', 'crafting', 'quests', 'events', 'sounds', 'textures', 'models', 'dimensions']]
  ];
  G.HAZIR = {
    admin: ['all_access', 'admin'], audit: ['dashboard', 'logs', 'security_access', 'security_view_audit'],
    content: 'dashboard settings crafting quests events dialogues regions condition_models npcs factions chains uis scripts huds functions sounds textures models dimensions blocks item_scripts'.split(' ')
  };
  /** Güvenlik ayarları (Hardening): [kabul edilen değerler, ilk değer] */
  G.ANAHTAR = { ScriptSandbox: ['off | log | enforce', 'enforce'], CommandGuard: ['off | log | enforce', 'enforce'], ScriptIntegrity: ['off | log | enforce', 'log'] };

  function saat(k) { var g = k.guvenlik, n = g.sayac = (g.sayac || 0) + 1; function i(x) { return (x < 10 ? '0' : '') + x; } return '20:' + i(Math.floor(n / 6) % 60) + ':' + i(n * 10 % 60); }
  G.yaz = function (k, kim, ne) { k.guvenlik.denetim.push({ saat: saat(k), kim: kim, ne: ne }); };
  G.kisi = function (k, ad) { return k.guvenlik.kisiler.filter(function (x) { return x.ad.toLowerCase() === String(ad).toLowerCase(); })[0] || null; };
  G.sahipMi = function (k, ad) { return !!k.guvenlik.sahip && k.guvenlik.sahip.toLowerCase() === String(ad).toLowerCase(); };
  /** Mod kapalıyken ya da sahip yokken yetkiler uygulanmaz: her op her yere girer. */
  G.uygulanir = function (k) { return k.guvenlik.acik && !!k.guvenlik.sahip; };
  G.yetkisi = function (k, ad, izin) {
    var g = k.guvenlik, u = G.kisi(k, ad);
    if (!G.uygulanir(k)) return g.opler.some(function (x) { return x.toLowerCase() === String(ad).toLowerCase(); });
    if (G.sahipMi(k, ad)) return true;
    if (!u || u.kara) return false;
    return u.izin.indexOf(izin) >= 0 || u.izin.indexOf('admin') >= 0 && /^security_/.test(izin);
  };
  G.girer = function (k, ad) { return G.yetkisi(k, ad, 'dashboard'); };
  /** Hazır ayar: bütün yetkiler silinir, yalnız ayarınkiler verilir, kara liste kalkar. */
  G.hazirAyar = function (u, ad) { u.izin = ad === 'clear' ? [] : (G.HAZIR[ad] || []).slice(); if (u.izin.indexOf('all_access') >= 0) u.izin = Object.keys(G.AD); u.kara = false; };
  G.cevir = function (u, izin, ac) {
    u.izin = u.izin.filter(function (x) { return x !== izin; });
    if (izin === 'all_access') { u.izin = ac ? Object.keys(G.AD).filter(function (x) { return x !== 'admin' || u.izin.indexOf('admin') >= 0; }) : []; return; }
    if (ac) u.izin.push(izin); else u.izin = u.izin.filter(function (x) { return x !== 'all_access'; });
  };

  // ---- Script bütünlüğü ----

  /** APPROVED, CHANGED, NEW ya da MISSING; liste dosya adına göre. */
  G.butunluk = function (k) {
    var o = k.guvenlik.onay, l = {}, s = k.scripts || {};
    Object.keys(s).forEach(function (a) { l[a] = o[a] === undefined ? 'NEW' : o[a] === s[a] ? 'APPROVED' : 'CHANGED'; });
    Object.keys(o).forEach(function (a) { if (s[a] === undefined) l[a] = 'MISSING'; });
    return l;
  };
  /** Panelde kaydetmek de onaydır: eski kurulumdan farklı olan scriptler onaylanır. */
  G.panelKaydi = function (k, once) {
    if (!k.guvenlik) return;
    Object.keys(k.scripts || {}).forEach(function (a) { if (k.scripts[a] !== (once.scripts || {})[a]) k.guvenlik.onay[a] = k.scripts[a]; });
    Object.keys(once.scripts || {}).forEach(function (a) { if ((k.scripts || {})[a] === undefined) delete k.guvenlik.onay[a]; });
  };
  /** Scriptin kendisi ve istediği modüller arasında onaysız olan ilk ad; hepsi onaylıysa null. */
  G.onaysiz = function (k, ad) {
    if (!k.guvenlik) return null;
    var b = G.butunluk(k), bak = [ad], gor = {}, x;
    while ((x = bak.pop()) !== undefined) {
      if (gor[x] || b[x] === undefined) continue;
      gor[x] = 1; if (b[x] !== 'APPROVED') return x;
      String(k.scripts[x]).replace(/require\s*\(\s*["']([^"']+)["']/g, function (_, y) { bak.push(y.replace(/^\.\//, '').replace(/\.js$/, '')); });
    }
    return null;
  };
  /** Bu script çalışır mı? enforce kipinde onaysız script ya da onaysız modülü olan script çalışmaz. */
  G.calisir = function (k, ad) { return !k.guvenlik || k.guvenlik.ayar.ScriptIntegrity !== 'enforce' || G.onaysiz(k, ad) === null; };

  /** Sunucu konsolundaki /mp security komutu: yazılan satırlar. */
  G.konsol = function (k, p) {
    var g = k.guvenlik, alt = p[0], a = p.slice(1), l, b, s;
    if (!g) return ['Mappet güvenliği bu sunucuda yüklü değil.'];
    if (alt === 'owner') {
      if (!a[0]) return ["Güvenlik owner'ı: " + (g.sahip || '-') + ', sabitlenen UUID: -'];
      var eski = g.sahip; g.sahip = a[0];
      if (eski && eski !== a[0] && !G.kisi(k, eski)) g.kisiler.push({ ad: eski, izin: ['dashboard'], kara: false, not: '' });
      g.kisiler = g.kisiler.filter(function (u) { return u.ad.toLowerCase() !== a[0].toLowerCase(); });
      G.yaz(k, 'CONSOLE', eski && eski !== a[0] ? 'Transferred security owner from ' + eski + ' to ' + a[0] + '.' : 'Owner set from the server console: ' + a[0] + '.');
      return ["Güvenlik owner'ı artık " + a[0] + '. Değişiklik config/mappet_security.json dosyasına ve denetim kaydına yazıldı.'];
    }
    if (alt === 'set') {
      var ad = Object.keys(G.ANAHTAR).filter(function (x) { return x.toLowerCase() === String(a[0]).toLowerCase(); })[0];
      if (!ad) return ['Bilinmeyen güvenlik ayarı: ' + (a[0] || '') + '. Anahtarlar: ' + Object.keys(G.ANAHTAR).join(', ') + ' (kopyada yalnız bunlar var).'];
      if (!a[1]) return ['Hardening > ' + ad + ' değeri: ' + g.ayar[ad] + '. Geçerli değerler: ' + G.ANAHTAR[ad][0] + '.'];
      if (G.ANAHTAR[ad][0].split(' | ').indexOf(a[1]) < 0) return [a[1] + ', ' + ad + ' için geçerli bir değer değil. Geçerli değerler: ' + G.ANAHTAR[ad][0] + '. Hiçbir şey değişmedi.'];
      G.yaz(k, 'CONSOLE', 'Hardening > ' + ad + ': ' + g.ayar[ad] + ' -> ' + a[1] + '.'); g.ayar[ad] = a[1];
      return ['Hardening > ' + ad + ' artık ' + a[1] + '. Değişiklik config/mappet_security.json dosyasına ve denetim kaydına yazıldı.'];
    }
    if (alt === 'integrity') {
      b = G.butunluk(k); l = Object.keys(b); s = function (d) { return l.filter(function (x) { return b[x] === d; }).length; };
      var satir = [Object.keys(k.scripts || {}).length + ' script: ' + s('APPROVED') + ' onaylı, ' + s('CHANGED') + ' değişmiş, ' + s('NEW') + ' yeni, ' + s('MISSING') + ' kayıp (Hardening > ScriptIntegrity: ' + g.ayar.ScriptIntegrity + '). Liste: config/mappet_integrity/world.json'];
      l.forEach(function (x) { if (b[x] !== 'APPROVED') satir.push(b[x] + ' ' + x); });
      satir.push(satir.length > 1 ? "CHANGED (değişmiş) ve NEW (yeni) script'ler panel dışından yazıldı. Önce onlara bakın; sonra birini /mp security approve <script> ile, diskteki hepsini /mp security approve all ile onaylayın. Script'i panelde kaydetmek de onaydır." : 'Diskteki her script onaylı.');
      return satir;
    }
    if (alt === 'approve') {
      if (!a[0]) return ['Kullanım: /mp security approve <script|all>'];
      if (a[0] === 'all') { g.onay = K.kopya(k.scripts || {}); G.yaz(k, 'CONSOLE', 'Script integrity: approved all ' + Object.keys(g.onay).length + ' scripts.'); return ['Diskteki ' + Object.keys(g.onay).length + ' script onaylandı; diskte artık olmayan script\'ler listeden çıkarıldı.']; }
      var y = a[0].replace(/\.js$/, '');
      if ((k.scripts || {})[y] === undefined) return ['Scripts klasöründe ' + a[0] + ' adlı script dosyası yok. Hiçbir şey onaylanmadı.'];
      g.onay[y] = k.scripts[y]; G.yaz(k, 'CONSOLE', 'Script integrity: approved ' + y + '.');
      return [y + " script'i diskteki şimdiki haliyle onaylandı."];
    }
    if (alt === 'rawusage') {
      if (a[0] === 'reset') { g.ham = []; return ['Ham nesne kullanım tablosu temizlendi.']; }
      if (!(g.ham || []).length) return ['Sunucu açıldığından (ya da son sıfırlamadan) beri hiçbir script ham Minecraft nesnesi kullanmadı.'];
      return ["Script'lerin kullandığı ham Minecraft nesneleri (metot: script çalışırken çağrı | doğrudan çağıran script'ler):"].concat(g.ham.map(function (x) { return x[0] + ': ' + x[1] + ' | ' + x[2]; }));
    }
    return ['Kullanım: /mp security <owner|set|integrity|approve|rawusage>'];
  };

  /** Kurulumdaki eksikleri doldurur. */
  G.hazirla = function (k) {
    var g = k.guvenlik; if (!g) return;
    K.doldur(g, { acik: false, sahip: '', kisiler: [], opler: ['Sen'], denetim: [], ayar: {}, onay: null });
    for (var a in G.ANAHTAR) if (g.ayar[a] === undefined) g.ayar[a] = G.ANAHTAR[a][1];
    g.kisiler.forEach(function (u) { K.doldur(u, { izin: [], kara: false, not: '' }); });
    if (!g.onay) g.onay = K.kopya(k.scripts || {});
    for (a in g.onay) if (g.onay[a] === true) g.onay[a] = (k.scripts || {})[a];
  };
  (K.HAZIRLA = K.HAZIRLA || []).push(G.hazirla);
  return G;
});
