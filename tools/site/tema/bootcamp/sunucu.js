/* Mappet Bootcamp: sunucu klasörü ve konsolu.

   sunucu: { "deneme": { acik: true, dosya: { "world/mappet/quests/koruyucu.json": { ic: {...} ya da "yazı", gun, boy } }, konsol: ["satır"] } }
   Bir zip: { zip: { "quests/koruyucu.json": içerik } }. Klasör, içindeki dosyalarla vardır; boş klasör: { klasor: true }.
   tur: "klasor" yalnız bir klasördür (indirilenler); tur: "istemci" bir oyuncunun oyun klasörüdür, "baslat" ilk sunucuya bağlanır.
   oyuncular: { "Ece": {} } içerideki oyuncular ve state'leri (mp state set Ece ... için).
   İlk sunucu oyunun dünyasıdır: paneldeki görevler, scriptler... onun world/mappet klasöründeki dosyalardır.

   İşler (yapilan ve çözüm): "sunucu:deneme:durdur", "sunucu:deneme:baslat", "sunucu:deneme:konsol:mp pack export koy",
     "sunucu:deneme:kopyala:a>b" (b başka sunucuda: canli!world/...), "sunucu:deneme:sil:yol", "sunucu:deneme:adlandir:a>b",
     "sunucu:deneme:yaz:yol=metin", "sunucu:deneme:cikar:zip!iç yol" (world/mappet içine; iç yol boşsa hepsi)

   Kurallar Mappet'in BaseManager, AtomicFiles, BackupJob, ContentPack ve MappetLicense sınıflarındaki gibidir.
   Hem sayfada hem Web Worker'da hem Node'da çalışır. */
(function (kok, kur) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = kur(require('./kayit.js'), require('./guvenlik.js'));
  else kok.Sunucu = kur(kok.Kayit, kok.Guvenlik);
})(typeof self !== 'undefined' ? self : this, function (K, G) {
  'use strict';

  var S = {}, KOK = 'world/mappet/', BUGUN = '22.12.2026';
  var TUR = 'quests chains dialogues events functions npcs factions crafting data huds uis scripts'.split(' ');
  S.TUR = TUR; S.KOK = KOK;

  function var_(n, a) { return !!n && Object.prototype.hasOwnProperty.call(n, a); }
  function metin(ic) { return typeof ic === 'string' ? ic : ic === undefined ? '' : JSON.stringify(ic, null, 4); }
  S.metin = metin;
  /** Dosyanın içeriği nesne olarak; okunamıyorsa undefined. */
  function oku(d) { if (!d || d.ic === undefined) return undefined; if (typeof d.ic !== 'string') return d.ic; try { return JSON.parse(d.ic); } catch (e) { return undefined; } }
  S.oku = oku;
  S.ana = function (k) { return Object.keys(k.sunucu || {})[0]; };

  function yaz(s, y) { s.konsol.push(y); if (s.konsol.length > 200) s.konsol.shift(); }
  function koy(s, yol, ic) { var e = s.dosya[yol]; s.dosya[yol] = { ic: ic, gun: 'bugün' }; if (e && e.boy) s.dosya[yol].boy = e.boy; }
  /** Mappet içerik dosyasını yazarken eskisini .bak yapar. */
  function kaydet(s, yol, ic) { if (s.dosya[yol]) s.dosya[yol + '.bak'] = K.kopya(s.dosya[yol]); koy(s, yol, ic); }

  function uzanti(t) { return t === 'scripts' ? '.js' : '.json'; }
  function kimlik(t, yol) { var m = yol.slice(KOK.length + t.length + 1), u = uzanti(t); return m.slice(-u.length) === u ? m.slice(0, -u.length) : null; }
  function dosyalar(s, t) { return Object.keys(s.dosya).filter(function (y) { return y.indexOf(KOK + t + '/') === 0 && kimlik(t, y); }); }

  /** Panelde kaydedilen, eklenen, silinen kayıtları ilk sunucunun dosyalarına yazar. Silmek .bak dosyasını da siler. */
  S.esitle = function (k) {
    var s = (k.sunucu || {})[S.ana(k)]; if (!s || !s.acik) return;
    if (k.guvenlik) guvenlikDosyasi(k, s);
    TUR.forEach(function (t) {
      var l = k[t]; if (!l) return;
      dosyalar(s, t).forEach(function (y) { if (!var_(l, kimlik(t, y))) { delete s.dosya[y]; delete s.dosya[y + '.bak']; silindi(s, y); } });
      Object.keys(l).forEach(function (id) { var y = KOK + t + '/' + id + uzanti(t), d = s.dosya[y]; if (!d || !ayni(t, id, d, l[id])) kaydet(s, y, K.kopya(l[id])); });
    });
  };
  /** Paneldeki kayıt dosyadakiyle aynı mı? Panelin açarken doldurduğu boş alanlar değişiklik sayılmaz: yoksa dokunulmamış dosyanın .bak'ı çıkar. */
  function ayni(t, id, d, v) {
    var a = t === 'scripts' ? d.ic : oku(d), x = {};
    if (metin(a) === metin(v)) return true;
    if (t === 'scripts' || !a || typeof a !== 'object') return false;
    x[t] = {}; x[t][id] = K.kopya(a); if (K.hazirla) K.hazirla(x);
    return metin(x[t][id]) === metin(v);
  }
  /** Denetim için: bu sunucuda silinmiş dosyalar (sonradan geri gelse de listede kalır). */
  function silindi(s, y) { s.silinen = s.silinen || []; if (s.silinen.indexOf(y) < 0) s.silinen.push(y); }
  function guvenlikDosyasi(k, s) {
    var g = k.guvenlik, y = 'config/mappet_security.json', u = {}, ic;
    g.kisiler.forEach(function (x) { u[x.ad] = { Permissions: x.izin, Blacklisted: x.kara }; });
    ic = { Enabled: g.acik, Owner: g.sahip, Users: u, Hardening: g.ayar };
    if (!s.dosya[y] || metin(s.dosya[y].ic) !== metin(ic)) koy(s, y, K.kopya(ic));
  }
  /** Dosyaları panele okur: içerik dosyaları değişince Mappet yenisini kendisi okur. */
  function yukle(k) {
    var s = (k.sunucu || {})[S.ana(k)]; if (!s) return;
    TUR.forEach(function (t) {
      var y = dosyalar(s, t); if (!k[t] && !y.length) return;
      k[t] = {}; y.forEach(function (x) { var v = t === 'scripts' ? metin(s.dosya[x].ic) : oku(s.dosya[x]); if (v !== undefined) k[t][kimlik(t, x)] = K.kopya(v); });
    });
    if (K.hazirla) K.hazirla(k);
  }

  // ---- Açma ve kapama ----

  /** Bir mod dosyasının adından ne olduğu: ["mclib", "1.12.2"] */
  function mod(ad) { var m = /^([a-z]+)-.*?(1\.\d+\.\d+)?\.jar$/i.exec(ad); return m ? [m[1].toLowerCase(), (/1\.(?:7\.10|8\.9|10\.2|12\.2|16\.5)/.exec(ad) || [''])[0]] : null; }
  /** Modun kendi sürümü: mappet-1.3.451-1.12.2.jar -> 1.3.451 */
  function surum(ad) { var m = mod(ad); return ad.replace(/^[a-z]+-/i, '').replace(/\.jar$/i, '').replace(m[1], '').replace(/^-+|-+$/g, ''); }
  function ikiz(s) { var g = {}; return S.modlar(s).filter(function (a) { var x = mod(a), v = x && g[x[0]]; if (x) g[x[0]] = 1; return v; })[0]; }
  /** Çalışan sunucunun ayarı: server.properties yalnız açılışta okunur. */
  S.ayar = function (s, ad) { var m = new RegExp('^' + ad + '=(.*)$', 'm').exec(s.ozellik || ''); return m ? m[1].trim() : ''; };

  /** Oyuncunun bilgisayarından ilk sunucuya bağlanmak: aynı modlar gerekir, Mappet sürümü tam aynı olmalıdır. */
  S.baglan = function (k, s) {
    var ana = k.sunucu[S.ana(k)], m = {}, n = {}, t, x;
    function yok(y) { yaz(s, y); }
    if (s.acik) { yok('Zaten bağlısın.'); return; }
    yaz(s, '> Oyunu aç, sunucuya bağlan');
    if ((t = ikiz(s))) { yok('Oyun açılmadı, Forge hatası: aynı moddan iki dosya var (' + mod(t)[0] + ').'); return; }
    S.modlar(s).forEach(function (a) { x = mod(a); if (x) m[x[0]] = a; }); S.modlar(ana).forEach(function (a) { x = mod(a); if (x) n[x[0]] = a; });
    t = Object.keys(m).filter(function (a) { return mod(m[a])[1] && mod(m[a])[1] !== '1.12.2'; })[0];
    if (t) { yok('Oyun açılmadı, Forge hatası: ' + m[t] + ' başka bir Minecraft sürümü istiyor.'); return; }
    t = m.mappet ? ['mclib', 'metamorph'].filter(function (a) { return !m[a]; }) : [];
    if (t.length) { yok('Oyun açılmadı, Forge hatası: Mappet şu modları istiyor, sende yok: ' + t.join(', ')); return; }
    if (!ana.acik) { yok('Bağlantı reddedildi: sunucu kapalı.'); return; }
    if (n.mappet && !m.mappet) { yok('Bağlantı reddedildi: sunucuda Mappet var, sende yok.'); return; }
    if (n.mappet && surum(n.mappet) !== surum(m.mappet)) { yok('Bağlantı reddedildi: Mappet sürümleri farklı. Sunucuda ' + surum(n.mappet) + ', sende ' + surum(m.mappet) + '.'); yaz(ana, '[Server thread/INFO]: Rejecting connection CLIENT: Mappet'); return; }
    s.acik = true; yok('Bağlandın.'); yaz(ana, '[Server thread/INFO]: ' + (s.oyuncu || 'Naz') + ' joined the game');
  };
  S.modlar = function (s) { return Object.keys(s.dosya).filter(function (y) { return /^mods\/[^/]+\.jar$/.test(y); }).map(function (y) { return y.slice(5); }); };
  var ISTEMCI = { optifine: 1, shaders: 1 };

  S.baslat = function (k, s) {
    var d = s.dosya, m = {}, eksik, lis, yanlis;
    if (s.tur) { if (s.tur === 'istemci') S.baglan(k, s); return; }
    if (s.acik) { yaz(s, 'Sunucu zaten açık.'); return; }
    yaz(s, '> java -jar forge-1.12.2.jar nogui');
    S.modlar(s).forEach(function (a) { var x = mod(a); if (!x) return; if (x[1] && x[1] !== '1.12.2') yanlis = a; else m[x[0]] = a; });
    if ((eksik = ikiz(s))) { yaz(s, '[main/FATAL]: Found a duplicate mod ' + mod(eksik)[0] + ' (' + eksik + ')'); yaz(s, 'Sunucu kapandı.'); return; }
    if (yanlis) { yaz(s, '[main/ERROR]: The mod file ' + yanlis + ' wants another Minecraft version (this server is 1.12.2)'); yaz(s, 'Sunucu kapandı.'); return; }
    eksik = Object.keys(m).filter(function (x) { return ISTEMCI[x]; })[0];
    if (eksik) { yaz(s, '[Server thread/ERROR]: ' + m[eksik] + ': Attempted to load class net/minecraft/client/Minecraft for invalid side SERVER'); yaz(s, 'Sunucu kapandı.'); return; }
    if (m.mappet) {
      eksik = ['mclib', 'metamorph'].filter(function (x) { return !m[x]; });
      if (eksik.length) { yaz(s, '[Server thread/ERROR]: Missing Mods: ' + eksik.join(', ') + ' (mappet needs them)'); yaz(s, 'Sunucu kapandı.'); return; }
    }
    // Forge önce modları yükler; sözleşmeye ve ayarlara sonra bakılır, Mappet anahtara dünya açılırken bakar.
    if (!d['server.properties']) koy(s, 'server.properties', 'level-name=world\nonline-mode=true\nenable-command-block=false\nop-permission-level=4\nspawn-protection=16');
    s.ozellik = metin(d['server.properties'].ic);
    if (s.eulali && !d['eula.txt']) koy(s, 'eula.txt', '# Mojang sözleşmesi: önce oku\neula=false');
    if (d['eula.txt'] && !/eula\s*=\s*true/.test(metin(d['eula.txt'].ic))) { yaz(s, '[main/INFO]: You need to agree to the EULA in order to run the server. Go to eula.txt for more info.'); yaz(s, 'Sunucu kapandı.'); return; }
    if (m.mappet) {
      if (d['config/mappet_license.json'] || s.lisansli === false) {
        if (!d['config/mappet_license.json']) koy(s, 'config/mappet_license.json', { license_key: '', server_address: '', grace_days: 7 });
        lis = oku(d['config/mappet_license.json']);
        if (!lis || !String(lis.license_key || '').trim()) {
          yaz(s, '[Mappet-License] reject: no_license_key - no license_key in config/mappet_license.json');
          yaz(s, '[Mappet] License check failed (no_license_key: no license_key in config/mappet_license.json) - refusing to start. Configure config/mappet_license.json.');
          yaz(s, 'Sunucu kapandı.'); return;
        }
        yaz(s, '[Mappet-License] license ok'); s.dosya['config/.mappet-license/install.id'] = { boy: 1, gun: 'bugün' };
      }
    }
    if (m.mappet || d[KOK + 'states.json']) { if (!d[KOK + 'states.json']) koy(s, KOK + 'states.json', {}); if (!d['config/mappet_security.json'] && m.mappet) koy(s, 'config/mappet_security.json', { Enabled: false, OwnerUUID: '' }); }
    s.acik = true; s.bellek = K.kopya(oku(d[KOK + 'states.json']) || {}); s.acilis = (s.acilis || 0) + 1;
    yaz(s, '[Server thread/INFO]: Done (4.812s)! For help, type "help" or "?"');
    if (S.modlar(s).length === 0 || m.mappet) yedekAl(s);
    if (S.ana(k) && k.sunucu[S.ana(k)] === s) yukle(k);
  };
  S.durdur = function (k, s) {
    if (s.tur) { if (s.acik) { s.acik = false; yaz(s, 'Sunucudan ayrıldın.'); } return; }
    if (!s.acik) { yaz(s, 'Sunucu zaten kapalı.'); return; }
    yaz(s, '[Server thread/INFO]: Stopping server'); yaz(s, '[Server thread/INFO]: Saving worlds');
    durumYaz(s); s.acik = false; s.bellek = null; yaz(s, 'Sunucu kapandı.');
    if (k.sunucu[S.ana(k)] === s) for (var a in k.sunucu) if (k.sunucu[a].tur === 'istemci' && k.sunucu[a].acik) { k.sunucu[a].acik = false; yaz(k.sunucu[a], 'Bağlantı koptu: sunucu kapandı.'); }
  };
  /** Bellekteki state'ler dosyanın üstüne yazılır; arada elle konmuş dosya kaybolur. */
  function durumYaz(s) { if (metin(oku(s.dosya[KOK + 'states.json']) || {}) !== metin(s.bellek || {})) kaydet(s, KOK + 'states.json', K.kopya(s.bellek || {})); }

  /** Günlük yedek: mappet klasörünün zip'i. audio, .bak, .tmp ve .corrupt- girmez. Aynı gün ikincisi alınmaz. */
  function yedekAl(s) {
    var yol = 'world/mappet-backups/mappet-2026-12-22.zip', z = {}, n = 0;
    if (s.dosya[yol] || s.yedeksiz) return;
    Object.keys(s.dosya).forEach(function (y) {
      if (y.indexOf(KOK) !== 0 || s.dosya[y].klasor || /\.(bak|tmp)$|\.corrupt-/.test(y) || y.indexOf(KOK + 'audio/') === 0) return;
      z[y.slice(KOK.length)] = K.kopya(s.dosya[y].ic); n++;
    });
    s.dosya[yol] = { zip: z, gun: 'bugün' };
    yaz(s, '[Mappet] Backup ' + yol + ': ' + n + ' files, 0.1 MB');
  }

  // ---- Konsol ----

  S.konsol = function (k, s, komut) {
    var p = String(komut).trim().replace(/^\//, '').split(/\s+/), c, i;
    yaz(s, '> ' + p.join(' '));
    if (!s.acik) { yaz(s, 'Sunucu kapalı: konsol komut almaz. Önce sunucuyu başlat.'); return; }
    if (p[0] === 'stop') { S.durdur(k, s); return; }
    if (p[0] === 'save-all') { durumYaz(s); yaz(s, 'Saved the world'); return; }
    if (p[0] === 'list') { c = Object.keys(s.oyuncular || {}); yaz(s, 'There are ' + c.length + '/20 players online:'); if (c.length) yaz(s, c.join(', ')); return; }
    if (p[0] === 'op' || p[0] === 'deop') {
      if (!p[1]) { yaz(s, 'Usage: /' + p[0] + ' <player>'); return; }
      s.opler = (s.opler || []).filter(function (x) { return x !== p[1]; }); if (p[0] === 'op') s.opler.push(p[1]);
      if (k.guvenlik && k.sunucu[S.ana(k)] === s) k.guvenlik.opler = s.opler.slice();
      yaz(s, p[0] === 'op' ? 'Opped ' + p[1] : 'De-opped ' + p[1]); return;
    }
    if (p[0] === 'mp' && p[1] === 'pack') { S.paket(k, s, p.slice(2)).forEach(function (y) { yaz(s, y); }); return; }
    if (p[0] === 'mp' && p[1] === 'security') { c = G.konsol(k, p.slice(2)); c.forEach(function (y) { yaz(s, y); }); return; }
    if (p[0] === 'mp' && p[1] === 'script' && p[2] === 'exec') {
      if (!p[4]) { yaz(s, 'Kullanım: /mp script exec <~ ya da oyuncu> <script>'); return; }
      if (!s.dosya[KOK + 'scripts/' + p[4] + '.js']) { yaz(s, p[4] + ' adında bir script yok.'); return; }
      yaz(s, 'Gerçek sunucuda ' + p[4] + ' şimdi ' + (p[3] === '~' ? 'oyuncusuz (getSubject null)' : p[3] + ' ile') + ' çalışırdı. Bu kopyanın konsolu script çalıştırmaz: Scriptler bölümündeki Çalıştır düğmesini kullan.'); return;
    }
    if (p[0] === 'mp' && p[1] === 'state' && p[3]) {
      i = p[4]; c = p[3] === '~' ? s.bellek : (s.oyuncular || {})[p[3]];
      if (!c) { yaz(s, "Player '" + p[3] + "' cannot be found"); return; }
      if (p[2] === 'print') { yaz(s, 'Durumlar (' + p[3] + '):'); Object.keys(c).forEach(function (a) { yaz(s, a + (typeof c[a] === 'string' ? ' (s) = ' : ' (n) = ') + c[a]); }); return; }
      if ((p[2] === 'set' || p[2] === 'add') && p[5] !== undefined) { c[i] = p[2] === 'add' ? (Number(c[i]) || 0) + Number(p[5]) : isNaN(Number(p[5])) ? p.slice(5).join(' ') : Number(p[5]); yaz(s, 'Anahtarı ' + i + ' olan değer ' + c[i] + ' olarak ayarlandı.'); return; }
      if (p[2] === 'clear') { if (i) delete c[i]; else Object.keys(c).forEach(function (a) { delete c[a]; }); yaz(s, i ? 'Anahtarı ' + i + ' olan değer durumlardan kaldırıldı.' : 'Tüm değerler ' + p[3] + ' için durumlardan kaldırıldı.'); return; }
    }
    yaz(s, 'Bu kopyadaki konsol şunları bilir: stop, save-all, op, deop, list, mp pack, mp security, mp state set|add|print|clear <~ ya da oyuncu>, mp script exec');
  };

  // ---- İçerik paketi ----

  S.paket = function (k, s, p) {
    var ad = p[1], yol = 'world/mappet-packs/' + ad + '.zip', a = p.slice(2), z = {}, n = 0, atla = 0, script = [], d;
    if (!/^(export|import)$/.test(p[0]) || !ad) return ['Kullanım: /mp pack export <ad> [türler...]   /mp pack import <ad> [overwrite]'];
    if (!/^[A-Za-z0-9_.-]{1,64}$/.test(ad)) return ['Paket adı ' + ad + ' yalnız harf, rakam, -, _ ve . içerebilir (klasör olamaz).'];
    if (p[0] === 'export') {
      d = a.filter(function (t) { return TUR.indexOf(t) < 0; })[0];
      if (d) return [d + ' bir içerik türü değil. Türler: ' + TUR.join(', ')];
      a = a.length ? a : TUR;
      z['pack.json'] = { format: 1, types: a };
      a.forEach(function (t) { Object.keys(s.dosya).forEach(function (y) { if (y.indexOf(KOK + t + '/') === 0 && !s.dosya[y].klasor && !/\.bak$|\.corrupt-/.test(y)) { z[y.slice(KOK.length)] = K.kopya(s.dosya[y].ic); n++; } }); });
      s.dosya[yol] = { zip: z, gun: 'bugün' };
      return [n + ' dosya ' + yol + ' paketine yazıldı'];
    }
    d = s.dosya[yol];
    if (!d || !d.zip) return [ad + ' diye bir paket yok'];
    Object.keys(d.zip).forEach(function (y) {
      if (y === 'pack.json' || !new RegExp('^(' + TUR.join('|') + ')/').test(y)) return;
      if (s.dosya[KOK + y] && a[0] !== 'overwrite') { atla++; return; }
      koy(s, KOK + y, K.kopya(d.zip[y])); n++;
      if (/^scripts\/.*\.js$/.test(y)) script.push(y.slice(8, -3));
    });
    s.onaysiz = (s.onaysiz || []).filter(function (x) { return script.indexOf(x) < 0; }).concat(script);
    a = a[0] && a[0] !== 'overwrite' ? ['"' + a[0] + '" sözü tanınmadı, var olan dosyalara dokunulmadı. Üzerine yazmak için tam olarak: overwrite'] : [];      // Mappet burada hiçbir şey söylemez
    d = [n + ' dosya içe aktarıldı; zaten olan ' + atla + ' dosya korundu, 0 reddedildi; ' + script.length + ' script onay bekliyor ve yeniden yüklendi.'];
    if (script.length) d.push("Henüz onaylanmamış script'ler: " + script.join(', ') + '. Enforce kipinde onaylanana kadar çalışmazlar; log kipinde çalışır ve bildirilir.', 'Onaylamak için: /mp security approve ' + (script.length === 1 ? script[0] : '<script>'));
    return d.concat(a);
  };

  // ---- İşler ----

  function hedef(k, s, y) { var p = y.split('!'); return p.length > 1 && var_(k.sunucu, p[0]) ? [k.sunucu[p[0]], p.slice(1).join('!')] : [s, y]; }
  /** Bir işi yapar. Sonuçta gösterilecek not döner (yoksa ""). */
  S.yap = function (k, is) {
    var m = /^sunucu:([^:]+):([a-z]+):?([\s\S]*)$/.exec(is), s, f, a, b, d, h, not = '';
    if (!m || !var_(k.sunucu, m[1])) return '';
    S.esitle(k); s = k.sunucu[m[1]]; f = m[2]; a = m[3];
    if (f === 'baslat') S.baslat(k, s);
    else if (f === 'durdur') S.durdur(k, s);
    else if (f === 'konsol') S.konsol(k, s, a);
    else if (f === 'sil') { Object.keys(s.dosya).forEach(function (y) { if (y === a || y.indexOf(a + '/') === 0) { delete s.dosya[y]; silindi(s, y); } }); }
    else if (f === 'yaz') { b = a.indexOf('='); d = a.slice(0, b); koy(s, d, a.slice(b + 1)); }
    else if (f === 'adlandir' || f === 'kopyala') {
      b = a.split('>'); d = s.dosya[b[0]]; h = hedef(k, s, b[1]);
      if (!d) return '"' + b[0] + '" diye bir dosya yok.';
      d = K.kopya(d); if (f === 'adlandir') delete s.dosya[b[0]];
      h[0].dosya[h[1]] = d;
      if (h[0].acik && h[1] === KOK + 'states.json') not = 'Dosya değişti ama sunucu açık: Mappet states.json dosyasını yalnız açılışta okur, kapanırken de belleğindekini üstüne yazar.';
    } else if (f === 'cikar') {
      b = a.split('!'); d = (s.dosya[b[0]] || {}).zip;
      if (!d) return '"' + b[0] + '" açılabilen bir zip değil.';
      Object.keys(d).forEach(function (y) { if (y !== 'pack.json' && (!b[1] || y === b[1] || y.indexOf(b[1].replace(/\/$/, '') + '/') === 0)) { koy(s, KOK + y, K.kopya(d[y])); if (y === 'states.json' && s.acik) not = 'Dosya değişti ama sunucu açık: Mappet states.json dosyasını yalnız açılışta okur, kapanırken de belleğindekini üstüne yazar.'; } });
    }
    if (k.sunucu[S.ana(k)].acik) { yukle(k); if (k.guvenlik) guvenlikDosyasi(k, k.sunucu[S.ana(k)]); }
    return not;
  };

  // ---- Loglar ----

  /** Loglar panelinin süzgeci: { duzey: ["ERROR"], ara, harf (küçük harfi yok say), regex, mesaj (yalnız mesajda ara) } */
  S.logSuz = function (liste, s) {
    var re = null, ne = s.ara || '';
    if (ne && s.regex) { try { re = new RegExp(ne, s.harf ? 'i' : ''); } catch (e) { return []; } }
    return liste.filter(function (x) {
      var m = s.mesaj ? x.yazi : '[' + x.saat + '] [' + x.duzey + '] ' + x.yazi;
      if (s.duzey.indexOf(x.duzey) < 0) return false;
      return !ne || (re ? re.test(m) : s.harf ? m.toLowerCase().indexOf(ne.toLowerCase()) >= 0 : m.indexOf(ne) >= 0);
    });
  };

  S.hazirla = function (k) {
    for (var a in k.sunucu || {}) {
      K.doldur(k.sunucu[a], { acik: !k.sunucu[a].tur, dosya: {}, konsol: [], opler: [] });
      if (k.sunucu[a].dosya['eula.txt']) k.sunucu[a].eulali = true;
      if (k.sunucu[a].dosya['config/mappet_license.json']) k.sunucu[a].lisansli = false;      // dosya silinirse Mappet boşunu yazar ve yine anahtar ister
      if (k.sunucu[a].acik && !k.sunucu[a].ozellik && k.sunucu[a].dosya['server.properties']) k.sunucu[a].ozellik = metin(k.sunucu[a].dosya['server.properties'].ic);
    }
    var s = (k.sunucu || {})[S.ana(k)]; if (!s || s.hazir) return;
    s.hazir = true; if (k.guvenlik && !s.opler.length) s.opler = (k.guvenlik.opler || []).slice();
    // Paneldeki kayıtların dosyaları kurulumda yazılmadıysa şimdi oluşur.
    TUR.forEach(function (t) { Object.keys(k[t] || {}).forEach(function (id) { var y = KOK + t + '/' + id + uzanti(t); if (!s.dosya[y]) s.dosya[y] = { ic: K.kopya(k[t][id]), gun: 'dün' }; }); });
    for (a in k.sunucu) if (k.sunucu[a].acik && !k.sunucu[a].bellek) k.sunucu[a].bellek = K.kopya(oku(k.sunucu[a].dosya[KOK + 'states.json']) || {});
    if (s.acik) yukle(k);
  };
  (K.HAZIRLA = K.HAZIRLA || []).push(S.hazirla);
  (K.EK = K.EK || []).push(function (k, is) { if (/^sunucu:/.test(is)) S.yap(k, is); });
  return S;
});
