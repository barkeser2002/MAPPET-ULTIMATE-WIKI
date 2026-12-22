// 95. ders: yetenek çerçevesi. Bütün yetenekler tek tabloda, ortak kurallar tek kapıda. Gösterilerin örnekleri: lunapark gişesi, üç tuşlu piyano, bozulan oyuncaklar, skor tabelası, zıplama, kahveci. Biçim: ../OKU.md
import {GIRIS, OZET, UCLU, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\bNaN\b/g, 'nan'], [/\bundefined\b/g, 'andifaynd'], [/\bfalse\b/g, 'fols'], [/\btrue\b/g, 'tru'], [/\breturn\b/g, 'ritörn'], [/\btry\b/g, 'tıray'], [/\bcatch\b/g, 'keç'], [/\bisSame\b/g, 'iz seym'], [/\bR\b/g, 're'], [/\bK\b/g, 'ka'], [/\bH\b/g, 'he'], [/\bJ\b/g, 'je'], [/\bG\b/g, 'ge']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f));
const HZ = ['// ---- Hazır parçalar ----'], TB = (...l) => ['var TABLO = {', ...l.map((x, i) => '    ' + x + (i < l.length - 1 ? ',' : '')), '};'];
const TR = 'atil:   { kod: 19, tus: "R", bekleme: 3,  enerji: 20, is: atil }', TK = 'kalkan: { kod: 37, tus: "K", bekleme: 10, enerji: 40, is: kalkan }', TH = 'sifa:   { kod: 35, tus: "H", bekleme: 5,  enerji: 30, is: sifa }', TS = 'simsek: { kod: 36, tus: "J", bekleme: 4,  enerji: 25, is: simsek }', TH8 = TH.replace('bekleme: 5', 'bekleme: 8'), TI = 'it:     { kod: 36, tus: "J", bekleme: 5,  enerji: 40, is: it }', UC3 = TB(TR, TK, TH);
const DOLU = 'c.getSubject().getStates().setNumber("enerji", 100);', KURDU = 'c.send("§aTuşlar kuruldu, enerjin 100.");', TOZ = F('toz(c, p, tur, ses)', 'var k = p.getPosition();', '', 'c.getWorld().spawnParticles(mappet.getParticleType(tur), true, k.x, k.y + 1, k.z, 15, 0.4, 0.6, 0.4, 0.05);', 'c.getWorld().playSound(ses, k.x, k.y, k.z, 0.6, 1.3);');
const ATIL = F('atil(c, p)', 'var yon = p.getLook();', '', 'p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);', 'toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");'), KALKAN = F('kalkan(c, p)', 'p.getStates().setNumber("kalkan", 3);', 'toz(c, p, "magicCrit", "minecraft:item.armor.equip_iron");');
const CANLI = 'p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));', KALP = 'toz(c, p, "heart", "minecraft:entity.experience_orb.pickup");', TAMSA = 'if (p.getHp() >= p.getMaxHp()) return false;', SIFA0 = F('sifa(c, p)', CANLI, KALP), SIFA = F('sifa(c, p)', TAMSA, '', CANLI, KALP);
// 2: gişe
const Y = 'var y = TABLO[ad],', D = '    d = p.getStates()', KALAN = '    kalan = y.bekleme - (Date.now() - d.getNumber("son_" + ad)) / 1000;', S1 = 'if (d.has("sersem")) return p.sendActionBar("§cSersemsin");', S2 = 'if (kalan > 0) return p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");', S3 = 'if (d.getNumber("enerji") < y.enerji) return p.sendActionBar("§cEnerjin yetmiyor");', SAAT = 'd.setNumber("son_" + ad, Date.now());', ODE = 'd.add("enerji", -y.enerji);', IS = 'y.is(c, p);';
const GISE = [Y, D + ',', KALAN, '', S1, S2, S3, '', SAAT, ODE, IS], TUS3 = [['r', 'atil'], ['k', 'kalkan'], ['h', 'sifa']].map(([t, ad]) => F(t + 'Tusu(c)', `kullan(c, c.getSubject(), "${ad}");`));
const SERSEMLE = F('sersemle(c)', 'var d = c.getSubject().getStates();', '', 'd.setNumber("sersem", 1);', 'd.setExpiry("sersem", 3);', 'c.send("§63 saniye sersemsin");');
const K2 = (...g) => ALT(UC3, F('kullan(c, p, ad)', ...g), HZ, F('main(c)', DOLU, 'c.send("§aEnerjin 100. §7R, K ve H tuşlarına bas.");'), ...TUS3, ATIL, KALKAN, SIFA0, SERSEMLE, TOZ), B2 = K2(Y, D + ';', '', IS), C2 = K2(...GISE);
// 3: tek tuş fonksiyonu
const KUR = F('kur(c)', 'var sunucu = c.getServer(),', '    ben = c.getScript();', '', ...BL('for (var ad in TABLO)', 'var y = TABLO[ad],', '    sahip = sunucu.getHotkeyScript(y.kod);', '', 'if (sahip && sahip !== ben) c.send("§c" + y.tus + " tuşu dolu: §f" + sahip);', 'else sunucu.setHotkey(y.kod, ben, "tus", false);'));
const KODU = 'var kod = c.getValue("key");', DON = 'for (var ad in TABLO)', ESIT = 'if (TABLO[ad].kod === kod) return kullan(c, c.getSubject(), ad);', TUS = F('tus(c)', KODU, '', ...BL(DON, ESIT)), ANA3 = F('main(c)', 'kur(c);', DOLU, KURDU);
const K3 = (...g) => ALT(UC3, F('tus(c)', ...g), HZ, ANA3, KUR, F('kullan(c, p, ad)', ...GISE), ATIL, KALKAN, SIFA0, TOZ), B3 = K3(KODU, ''), C3 = K3(KODU, '', ...BL(DON, ESIT));
// 4: bozulan yetenek
const DENE = 'return TABLO[ad].is(c, p) !== false;', LOG = 'mappet.getLogger().error("Yetenek bozuk: " + ad + " (" + e.message + ")");', YAKALA = (d = DENE, l = [LOG, ''], s = 'return false;') => [...BL('try', d), ...BL('catch (e)', ...l, s)], SIL = 'd.reset("son_" + ad);', IADE = 'd.add("enerji", y.enerji);', HABER = 'p.sendActionBar("§7" + ad + " çalışmadı, bedeli geri verildi");', KOSTU = 'if (calistir(c, p, ad)) return;';
const SIMSEK = F('simsek(c, p)', 'var hedef = p.rayTrace(12).getEntity();', '', 'hedef.damage(8);', 'toz(c, hedef, "fireworksSpark", "minecraft:entity.generic.explode");');
const K4 = (cal, son) => ALT(TB(TH, TS), F('calistir(c, p, ad)', ...cal), F('kullan(c, p, ad)', ...GISE.slice(0, -1), KOSTU, '', ...son), HZ, ANA3, TUS, KUR, SIFA, SIMSEK, TOZ), B4 = K4(['TABLO[ad].is(c, p);', '', 'return true;'], ['// buraya geri verme']), C4 = K4(YAKALA(), [SIL, IADE, HABER]);
// 5: gösterge
const EN = 'var enerji = p.getStates().getNumber("enerji"),', BOSY = '    yazi = "";', GY = 'var y = TABLO[ad],', GK = '    kalan = kalanSure(p, ad);', GRI = 'if (kalan > 0) yazi += "§7" + y.tus + " " + Math.ceil(kalan) + "  ";', RENK = 'else yazi += (enerji < y.enerji ? "§c" : "§a") + y.tus + "  ";', YOLLA = 'p.sendActionBar(yazi + "§bEnerji " + enerji);';
const GOS = (...g) => F('gosterge(p)', EN, BOSY, '', ...(g.length ? [...BL(DON, ...g), ''] : []), YOLLA), GOSTERGE = GOS(GY, GK, '', GRI, RENK);
const ANA5 = F('main(c)', 'kur(c);', 'basla(c);'), BASLA = F('basla(c)', 'var p = c.getSubject(),', '    d = p.getStates();', '', 'if (!d.has("enerji")) d.setNumber("enerji", 100);', '', 'dongu(c, p.getName(), d.add("gosterge_no", 1));');
const DONGU = F('dongu(c, kim, no)', 'var p = c.getServer().getPlayer(kim),', '    d = p ? p.getStates() : null;', '', 'if (!p || d.getNumber("gosterge_no") !== no) return;', '', 'd.setNumber("enerji", Math.min(100, d.getNumber("enerji") + 1));', 'gosterge(p);', '', 'c.scheduleScript(10, function (c2) { dongu(c2, kim, no); });');
const KALANS = (b = 'TABLO[ad].bekleme') => F('kalanSure(p, ad)', `return ${b} - (Date.now() - p.getStates().getNumber("son_" + ad)) / 1000;`), S2B = 'if (kalanSure(p, ad) > 0) return p.sendActionBar("§c" + ad + " bekliyor");', CALISTIR = F('calistir(c, p, ad)', ...YAKALA()), KULLAN = F('kullan(c, p, ad)', Y, D + ';', '', S1, S2B, S3, '', SAAT, ODE, KOSTU, '', SIL, IADE, HABER);
const K5 = (gos) => ALT(UC3, gos, HZ, ANA5, BASLA, DONGU, KALANS(), TUS, KUR, KULLAN, CALISTIR, ATIL, KALKAN, SIFA, TOZ), B5 = K5(GOS()), C5 = K5(GOSTERGE);
// 7: iki yeni yetenek
const ARA = ['var k = p.getPosition(),', '    yakin = c.getWorld().getEntities(k.x, k.y, k.z, 4);', ''], GEZ = 'for (var i = 0; i < yakin.size(); i++)', UZAK = '    u = Math.max(0.5, Math.sqrt((n.x - k.x) * (n.x - k.x) + (n.z - k.z) * (n.z - k.z)));', VAR = ['var v = yakin.get(i),', '    n = v.getPosition(),', UZAK, ''], ITTI = 'if (!v.isSame(p)) v.setMotion((n.x - k.x) / u, 0.4, (n.z - k.z) / u);', PAT = 'toz(c, p, "explode", "minecraft:entity.generic.explode");';
const IT = [...ARA, ...BL(GEZ, ...VAR, ITTI), '', PAT], K7 = (tablo, sifa, it) => ALT(TB(TR, TK, ...tablo), F('sifa(c, p)', ...sifa), F('it(c, p)', ...it), HZ, ANA5, BASLA, DONGU, GOSTERGE, KALANS(), TUS, KUR, KULLAN, CALISTIR, ATIL, KALKAN, TOZ), SF = [TAMSA, '', CANLI, KALP], B7 = K7([], [''], ['']), C7 = K7([TH8, TI], SF, IT);
// 8: seviye
const TA8 = 'atil: { kod: 19, tus: "R", bekleme: [4, 3, 2], enerji: 20, guc: [0.8, 1.2, 1.7], is: atil }', TS8 = 'sifa: { kod: 35, tus: "H", bekleme: 6, enerji: [40, 30, 20], guc: [4, 6, 10], is: sifa }', V0 = 'var v = TABLO[ad][alan];', V1 = ['var v = TABLO[ad][alan],', '    seviye = p.getStates().getNumber("seviye_" + ad) || 1;', ''], AYNEN = 'if (!Array.isArray(v)) return v;', SIRA = 'return v[Math.min(seviye, v.length) - 1];';
const ATLAT = F('seviyeAtlat(c)', 'var d = c.getSubject().getStates(),', '    yeni = (d.getNumber("seviye_sifa") || 1) + 1;', '', '["atil", "sifa"].forEach(function (ad) { d.setNumber("seviye_" + ad, yeni); });', 'c.send("§6Yeteneklerin seviye " + yeni);');
const KULLAN8 = F('kullan(c, p, ad)', 'var d = p.getStates(),', '    bedel = deger(p, ad, "enerji");', '', S1, S2B, S3.replace('y.enerji', 'bedel'), '', SAAT, ODE.replace('y.enerji', 'bedel'), KOSTU, '', SIL, IADE.replace('y.enerji', 'bedel'), HABER), ATIL8 = F('atil(c, p)', 'var yon = p.getLook(),', '    guc = deger(p, "atil", "guc");', '', 'p.setMotion(yon.x * guc, 0.35, yon.z * guc);', 'toz(c, p, "cloud", "minecraft:entity.enderdragon.flap");');
const K8 = (...g) => ALT(TB(TA8, TS8), F('deger(p, ad, alan)', ...g), HZ, ANA5, ATLAT, BASLA, DONGU, GOSTERGE.map((x) => x.replace('< y.enerji', '< deger(p, ad, "enerji")')), KALANS('deger(p, ad, "bekleme")'), TUS, KUR, KULLAN8, CALISTIR, ATIL8, F('sifa(c, p)', TAMSA, '', CANLI.replace('+ 6', '+ deger(p, "sifa", "guc")'), KALP), TOZ), B8 = K8(V0, '', 'return Array.isArray(v) ? v[0] : v;'), C8 = K8(...V1, AYNEN, '', SIRA);
export const KONTROL = {2: [B2, C2], 3: [B3, C3], 4: [B4, C4], 5: [B5, C5], 7: [B7, C7], 8: [B8, C8]};
// ---- Gösterilerin örnekleri ----
const OYUNCAK = ['var OYUNCAK = {', '    trambolin: { jeton: 1, is: trambolin },', '    roket: { jeton: 4, is: roket }', '};'], JAL = 'd.add("jeton", -o.jeton);', JSOR = (x) => `if (d.getNumber("jeton") < ${x}) return c.send("§cJetonun yetmiyor");`;
const D2 = (...g) => ALT(OYUNCAK, F('gise(c, p, ad)', 'var o = OYUNCAK[ad],', '    d = p.getStates();', '', ...g, '', 'o.is(c, p);'), HZ, F('main(c)', 'c.getSubject().getStates().setNumber("jeton", 3);', 'c.send("§e3 jetonun var");'), F('zTusu(c)', 'gise(c, c.getSubject(), "trambolin");'), F('xTusu(c)', 'gise(c, c.getSubject(), "roket");'),
  F('trambolin(c, p)', 'p.setMotion(0, 0.9, 0);', 'toz(c, p, "cloud", "minecraft:entity.slime.jump");'), F('roket(c, p)', 'p.setMotion(0, 1.6, 0);', 'toz(c, p, "fireworksSpark", "minecraft:entity.firework.launch");'), TOZ);
const D3 = ALT(['var NOTA = {', '    kalin: { kod: 44, x: 2, perde: 0.7, renk: 14 },', '    orta:  { kod: 45, x: 0, perde: 1, renk: 4 },', '    ince:  { kod: 46, x: -2, perde: 1.5, renk: 5 }', '};'], F('tus(c)', 'var kod = c.getValue("key");', '', 'c.send("§7Gelen sayı: §f" + kod);'), HZ, F('main(c)', 'c.send("§ePiyano hazır");'),
  F('cal(c, ad)', 'var n = NOTA[ad],', '    w = c.getWorld();', '', 'w.setBlock(mappet.createBlockState("minecraft:glowstone", 0), n.x, 64, 5);', 'w.spawnParticles(mappet.getParticleType("note"), true, n.x + 0.5, 65.5, 5, 5, 0.3, 0.3, 0.3, 1);', 'w.playSound("minecraft:block.note.harp", n.x, 64, 5, 1, n.perde);', 'c.scheduleScript(9, function (c2) { sondur(c2, n); });'), F('sondur(c, n)', 'c.getWorld().setBlock(mappet.createBlockState("minecraft:wool", n.renk), n.x, 64, 5);'));
const D4 = ALT(['var OYUNCAK = {', '    trambolin: trambolin,', '    korku: korkuTreni,', '    roket: roket', '};'], F('oynat(c, p, ad)', 'OYUNCAK[ad](c, p);', '', 'return true;'), HZ, F('main(c)', 'var p = c.getSubject();', '', ...BL('for (var ad in OYUNCAK)', 'var gitti = oynat(c, p, ad);', '', 'c.send(ad + (gitti ? ": §6bilet gitti" : ": §abilet iade"));')),
  F('trambolin(c, p)', 'p.setMotion(0, 0.9, 0);'), F('korkuTreni(c, p)', 'var vagon = null;', '', 'vagon.kalk();'), F('roket(c, p)', 'c.send("§7Boyun kısa, binemezsin");', '', 'return false;'));
const D5 = ALT(['var TAKIM = {', '    kirmizi: { ad: "Kırmızı", puan: 3 },', '    mavi:    { ad: "Mavi", puan: 8 },', '    yesil:   { ad: "Yeşil", puan: 5 }', '};'], F('tabela(p)', ...BL('for (var ad in TAKIM)', 'var t = TAKIM[ad];', '', 'p.sendActionBar(t.ad + " " + t.puan);')), F('main(c)', 'tabela(c.getSubject());'));
const D7 = ALT(TB(TR, TK), F('zipla(c, p)', ''), HZ, ANA5, BASLA, DONGU, GOSTERGE, KALANS(), TUS, KUR, KULLAN, CALISTIR, ATIL, KALKAN, TOZ);
const D8 = ALT(['var MENU = { cay: 5, kahve: [10, 15, 20] };'], F('fiyat(ad, boy)', 'var v = MENU[ad];', '', 'return v[boy];'), F('main(c)', 'c.send("§fÇay: §e" + fiyat("cay", 1));', 'c.send("§f1. boy kahve: §e" + fiyat("kahve", 1));', 'c.send("§f9. boy kahve: §e" + fiyat("kahve", 9));'));
const DOKUN = K2(Y, D + ',', KALAN, '', S1, S2, SAAT, S3, '', ODE, IS);
/** Bir fonksiyonun içinde geçiyor (ICI) / geçmiyor (YOKI) */
const ARA_ = '(?:(?!\\n\\})[\\s\\S])*?', ICI = (f, x) => `function ${f}\\([^)]*\\)\\s*\\{(?:(?!\\n\\})[\\s\\S])*?(?:${x})`, YOKI = (f, x) => `function ${f}\\([^)]*\\)\\s*\\{(?:(?!\\n\\}|${x})[\\s\\S])*\\n\\}`;
// ---- Denenecek yanlışların kısa yazılışı ----
const DEG4 = (l, a, b) => l.map((x) => x.replace(a, () => b)), G2 = (sor = [S1, S2, S3], ode = [SAAT, ODE]) => K2(Y, D + ',', KALAN, '', ...sor, '', ...ode, IS), T3 = (is, don = DON) => K3(KODU, '', ...BL(don, is)), SON4 = [SIL, IADE, HABER], G5 = (...g) => K5(GOS(...g));
const GOS5E = F('gosterge(p)', EN, '    yazi = "";', '', ...BL('["atil", "kalkan", "sifa"].forEach(function (ad)', GY, GK, '', GRI, RENK).map((x, i, l) => (i === l.length - 1 ? '});' : x)), '', YOLLA);
// ---- Dünyalar: adımların ortam satırlarıyla aynı ----
const RA = ['tus', 'R', 'Atıl'], KA = ['tus', 'K', 'Kalkan'], HA = ['tus', 'H', 'Şifa'], N = (kontrol, o = {}) => ({dunya: 'nobet', gorus: 1, kip: 0, can: 4, tuslar: [], ...o, kontrol}), TUSLAR = (o) => Object.entries(o).map(([tus, fonksiyon]) => ({tus, fonksiyon}));
const O2 = N([RA, KA, HA, ['fonk', 'sersemle', 'Sersemle']], {defterGoster: true, defter: {enerji: 100}, tuslar: TUSLAR({R: 'rTusu', K: 'kTusu', H: 'hTusu'})}), O3 = N([RA, KA, HA, ['tusDurum']], {defterGoster: true}), O5 = N([RA, KA, HA], {taze: true, defter: {enerji: 90}});
const O4 = {dunya: 'nobet', kip: 0, taze: true, gercekHasar: true, hasarSayisi: true, tuslar: [], varliklar: [['zombie', 0.5, 8.5, {can: 60, yaw: 180}]], kontrol: [['tus', 'J', 'Şimşek'], HA, ['bak', 0, -40, 'Göğe bak'], ['bak', 0, 5, 'Zombiye bak']], defterGoster: true};
const O7 = N([RA, KA, HA, ['tus', 'J', 'İt']], {taze: true, gercekHasar: true, varliklar: [['zombie', 0.5, 3.6, {yaw: 180}], ['zombie', 2.6, 2.6, {yaw: 90}], ['zombie', -1.8, 3.4, {yaw: 230}]]}), O8 = N([RA, HA, ['fonk', 'seviyeAtlat', 'Seviye atlat']], {taze: true, defterGoster: true});
const OL = N([['tus', 'Z', 'Trambolin'], ['tus', 'X', 'Roket']], {can: 20, defterGoster: true, tuslar: TUSLAR({Z: 'zTusu', X: 'xTusu'})}), OP = {dunya: 'nobet', kip: 0, bloklar: [['wool', 2, 64, 5, 14], ['wool', 0, 64, 5, 4], ['wool', -2, 64, 5, 5]], tuslar: TUSLAR({Z: 'tus', X: 'tus', C: 'tus'}), kontrol: [['tus', 'Z', 'Kalın'], ['tus', 'X', 'Orta'], ['tus', 'C', 'İnce']]};
const OO = {dunya: 'nobet', gorus: 1, kip: 0}, OZ = N([RA, KA, ['tus', 'G', 'Zıpla']], {taze: true, can: 20});
// ---- Tahta ----
const D_ = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; }, BOS = [...D_('air', -14, 64, -4, 14, 74, 24), ...D_('grass', -7, 63, -3, 8, 63, 16)];
const B = (y, yazi, r, an, son, punto = 140) => ({t: 'buyuk', x: 0, w: 1920, y, yazi, punto, r, an, ...(son ? {son} : {})}), ALTA = (y, l, punto) => l.map(([yazi, r, an], i) => B(y, yazi, r, an, l[i + 1]?.[2], punto)), KUTU = (x, y, boy, ad, r, an, deger) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger}), KART = (x, y, w, yazi, r, an, son, punto = 76) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi].flat(), ...(son ? {son} : {})});
const KAGIT = (x, y, w, baslik, isler, an, okuma) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(okuma ? {okuma} : {})}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o}), HARF = (x, y, boy, yazi, gir, bas) => ({t: 'tus', x, y, boy, yazi, gir, bas}), TOP = (an, x, y, z, n = 14, d = 0.4, ad = 'cloud') => [an, ad, x, y, z, n, d, 0], ON = [[0, 0.5, 1, 0, 3, 1.7]];
/** Üç oyuncak: yün kuleler. r: üç renk; kare i: renkler kayar, dönüyor gibi görünür */
const KULE = (i = 0) => [2.9, 0, -2.9].flatMap((x, k) => [0, 1, 2].map((h) => ['wool', Math.round(x), 64 + h, 8, [14, 4, 5, 11, 1, 10][(k * 2 + h + i) % 6]])), DON_ = (an, n, ara = 10) => Array.from({length: n}, (_, i) => [ZA(an, i * ara), KULE(i + 1)]);
const ZA = (an, k) => { if (typeof an === 'number') return an + k; const [, z, e] = an.match(/^(.*?)([+-]\d+)?$/), t = +(e ?? 0) + k; return t ? `${z}${t > 0 ? '+' : ''}${t}` : z; };
const KOYLU = (x, z, ad, o) => ({tur: 'villager', x, z, yon: 180, ad, ...o}), KISI = (x, z, yon, o) => ({tur: 'player', x, z, yon, ...o});
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], OY_ = (z) => [z, 'fare', 'oyun'], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], DEFT = (z) => [z, 'fare', 'defter'], BAS = (z, yol) => [z, 'panelbas', yol], TU = (z, h) => BAS(z, 'tus/' + h), CAL = (z) => [z, 'tikla', 'calistir'], IPU = [['ipucu']], IK = '        ';
/** Döngülü kodu cümleyi bekletmeden çalıştırır / sahnenin sonunda durdurur */
const DCAL = (z) => [[z, 'fare', 'calistir'], [ZA(z, 16), 'sohbet']], DURDUR = (z, kod) => [[z, 'kod', F('main(c)', '')], [z, 'sohbet'], [z, 'kod', kod]];

export default ders(oku({
  slug: 'yetenek-cercevesi', no: 95, seviye: 'zor', baslik: 'Yetenek çerçevesi',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 7, kod: C7, ortam: O7, duzen: 'oyun', on: 1.2, art: 0.9, c: [
      'Dört yeteneğim var. Zombiler çevremi sarmış, itiyorum.',
      ['Uçtular! Ekrandaki yazıya bak. Kullandığım griye döndü, hazır olanlar yeşil.', null, 0.2],
      ['Bir şifa, bir de atılma. Enerjim azaldı, kalkan kırmızı oldu.', null, 0.3],
    ], i: [...DCAL(2), TU('@0:itiyorum', 'J'), ['@1', 'kutla', 'oyun'], OY_('@1:yazıya'), TU('@2:şifa', 'H'), TU('@2:atılma+8', 'R'), OY_('@2:kalkan+10')]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 8, kod: C8, ortam: O8, duzen: 'oyun', on: 0.9, art: 1.2, c: [
      'Üstelik seviye atlıyorlar. Bu, birinci seviye atılmam.',
      ['İki seviye birden yükseliyorum. Tuş aynı, kod aynı.', null, 0.6],
      ['Bak, çok daha uzağa! Değişen yalnız tablodaki sayı. Bu çerçeveyi sen kuracaksın.', null, 0.3],
    ], i: [...DCAL(2), TU('@0:birinci', 'R'), BAS('@1:iki', 'fonk/seviyeAtlat'), BAS('@1:iki+28', 'fonk/seviyeAtlat'), TU('@2', 'R'), ['@2:uzağa', 'kutla', 'oyun'], ...DURDUR('@son-6', C8)]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste yeteneğine bir animasyon verdin. Ama her yetenek kuralını kendi taşıyor.',
      'Bugün hepsine tek bir gişe kuracaksın. Tuşları tek fonksiyona bağlayacak, bozulanın bedelini geri verecek, hepsini tek satırda göstereceksin.',
    ], perde: {gorsel: GIRIS(95, 'Zor', 'Yetenek çerçevesi', [['Bütün kurallar tek gişede', '@1:gişe'], ['Tek tuş fonksiyonu', '@1:tuşları'], ['Bozulursa bedel geri', '@1:bozulanın'], ['Tek satırlık gösterge', '@1:hepsini']])}},
    // ---- 1: gişenin işi ----
    {ad: 'lunapark', kisim: 'anlat', bolum: 'Lunaparkta tek gişe', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Bir lunapark düşün. Üç oyuncak, başlarında üç görevli. Bilet beş jeton.',
      'Bilet yedi olunca tek tek anlatıyorsun. İkisi tamam, üçüncüyü unuttun. O hâlâ beşe satıyor!',
      'Gerçek lunaparkta tek gişe vardır. Fiyatı orada bir kez değiştirirsin. Oyuncak yalnız dönmeyi bilir.',
    ], perde: {gorsel: [
      OYUN(410, 30, 1100, 520, 'Lunapark', {bak: [[0, 0.5, 0.2, 0, 3, 2]], canlilar: [KOYLU(3.4, 6, 'Görevli', {bit: '@2', salla: ['@0:başlarında', '@1:tek']}), KOYLU(0.5, 6, 'Görevli', {bit: '@2', salla: ['@0:görevli', '@1:tamam']}), KOYLU(-2.4, 6, 'Görevli', {bit: '@2', salla: ['@1:satıyor'], unlem: '@1:unuttun'}), KOYLU(0.5, 4, 'Gişe', {bas: '@2', salla: ['@2:gişe', '@2:değiştirirsin']})],
        ek: [[0, [...BOS, ...KULE()]], ...DON_('@0:oyuncak', 14, 12), ...DON_('@2:oyuncak', 10, 9)], parcacik: [TOP('@2', 0.5, 65, 4, 24, 0.5), TOP('@1:unuttun', -2.4, 66.4, 5.8, 8, 0.3, 'angryVillager'), ...[3.4, 0.5, -2.4].map((x) => TOP('@2:yalnız', x, 67.6, 7.6, 12, 0.5, 'happyVillager'))]}),
      KUTU(500, 535, 230, 'bilet', 'mavi', '@0:bilet', [['@0:bilet', '5'], ['@1:tek', '7'], ['@2:orada', '9']]), KUTU(845, 535, 230, 'bilet', 'mor', '@0:bilet', [['@0:bilet', '5'], ['@1:tamam', '7'], ['@2:orada', '9']]), KUTU(1190, 535, 230, 'bilet', 'turuncu', '@0:bilet', [['@0:bilet', '5'], ['@2:orada', '9']]),
      ...ALTA(900, [['Üç oyuncak, üç görevli', 'mavi', 8], ['Herkese tek tek', 'sari', '@1'], ['Birini unuttun', 'pembe', '@1:üçüncüyü'], ['Tek gişe', 'yesil', '@2'], ['Bir kez değiştir, yeter', 'yesil', '@2:orada']], 130),
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'soru', c: ['Sıra sende. Altı iş var, her birini ait olduğu kutuya taşı. Takılırsan kendine sor, bu işi hepsi mi yapar, yalnız biri mi?'], i: [['@0:altı', 'fare', 'parca-0'], ['@0:altı', 'isaret', 'parca-0'], ['@0:kutuya', 'fare', 'kutu-0'], ['@0:yalnız', 'fare', 'kutu-1']]},
    // ---- 2: gişe ----
    {ad: 'bozuk2', bolum: 'Gişeyi kur', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Yeteneklerin sayıları tabloda duruyor, ama bakan yok. Şifaya üst üste basıyorum.',
      ['Enerjim hâlâ yüz, bekleme de sormadı. Gişe boş, herkes bedava giriyor!', null, 0.3],
    ], i: [CAL('@0:sayıları'), TU('@0:üst', 'H'), TU('@0:üst+28', 'H'), DEFT('@1:enerjim'), ['@1:gişe', 'fare', '12:y.is(']]},
    {ad: 'jeton', bolum: 'Sor, al, bırak', gosteri: true, adim: 2, kod: D2(JAL, JSOR('0')), ortam: OL, duzen: 'esit', on: 0.5, art: 1, c: [
      'Lunaparkın gişesini yazalım. Üç jetonum var, roket dört istiyor. Basıyorum.',
      ['Binemedim, üstelik jetonum eksi bire düştü! Gişe parayı aldı, sonra baktı.', null, 0.2],
      ['Yerlerini değiştiriyorum. Soru yukarı, para alma aşağı.', null, 0.2],
      ['Soru da değişti. Jetonun bu oyuncağın fiyatından azsa, hayır de ve çık.', null, 0.2],
      ['Bir daha. Roket olmaz, jetonlarım duruyor. Trambolin bir jeton, hop!', null, 0.2],
    ], i: [CAL('@0:üç'), TU('@0:basıyorum', 'X'), DEFT('@1:jetonum'), ['@1:parayı', 'fare', '11:d.add'], ['@2:soru', 'degistir', 11, JAL, JSOR('o.jeton')], ['@2:para', 'degistir', 12, JSOR('0'), JAL], ['@3:jetonun', 'fare', '11:o.jeton'], ['@3:çık', 'fare', '11:return'], CAL('@4'), TU('@4:roket', 'X'), DEFT('@4:duruyor'), TU('@4:trambolin', 'Z'), ['@4:hop', 'kutla', 'oyun']]},
    {ad: 'sira', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Senin gişenin sırası da bu. Üç soru, sonra ödeme, en sonda iş.',
      'Bekleme için saate bakarsın. Kullandığın an deftere yazılır. Şimdiden onu çıkar, geçen süreyi bulursun.',
      'Beklemeden de geçeni çıkar. Kalan sıfırdan büyükse, daha hazır değil.',
    ], perde: {gorsel: [
      OYUN(330, 40, 690, 700, 'Gişe', {bak: [[0, 0.7, 0, 0, 5, 1.9]], canlilar: [KOYLU(0.5, 6, 'Gişe', {salla: ['@0:soru', '@0:ödeme', '@1:saate', '@2:değil']}), KISI(2.1, 4.8, -40, {ad: 'Sen', salla: ['@0:iş', '@1:kullandığın']})], ek: [[0, [...BOS, ...D_('planks', -1, 64, 5, 1, 64, 5), ...D_('wool', -2, 66, 7, 2, 67, 7, 14), ...D_('wool', -1, 66, 7, -1, 67, 7, 0), ...D_('wool', 1, 66, 7, 1, 67, 7, 0)]]], parcacik: [TOP('@0:ödeme', 0.5, 65.4, 5, 10, 0.4, 'happyVillager'), TOP('@0:iş', 2.1, 66, 4.8, 16, 0.5, 'totem')]}),
      {...KAGIT(1080, 40, 520, 'Sıra', [['Sersem mi?', '@0:üç'], ['Bekliyor mu?', '@0:üç+8'], ['Enerji yeter mi?', '@0:soru'], ['Saati yaz', '@0:ödeme'], ['Enerjiyi düş', '@0:ödeme+10'], ['Çalıştır', '@0:iş']], 8, [[2, '@1:saate'], [4, '@1:kullandığın'], [2, '@2']])},
      ...ALTA(830, [['Sor, al, bırak', 'mavi', 8]], 140).map((x) => ({...x, son: '@1'})), KART(360, 830, 1200, 'geçen = şimdi - son saat', 'sari', '@1:şimdiden', '@2', 72), B(830, 'Son saat deftere', 'sari', '@1', '@1:şimdiden'), KART(360, 830, 1200, 'kalan = bekleme - geçen', 'yesil', '@2', undefined, 72),
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Üç soruyu, ödemeyi ve işi yaz. Hayır dediğinde nedenini hızlı çubuğun üstüne yaz ve çık.',
      'Sersem oyuncunun defterinde sersem adlı bir satır olur. Saatin adı da son, alt çizgi, sonra yeteneğin adı. Her yeteneğin saati ayrı.',
      'Saat milisaniye sayar. Bine bölmeyi unutma.',
    ], i: [['@0:işi', 'isaret', '12:y.is(c, p);', '@1'], ['@0:hızlı', 'fare', 'hotbar'], ['@1:sersem', 'fare', 'panel:fonk/sersemle'], DEFT('@1:saatin'), GOR('@2')]},
    {ad: 'dokun', bolum: 'Küçük bir soru', gosteri: true, adim: 2, kod: DOKUN, ortam: O2, duzen: 'kod', c: ['Küçük bir soru. Bu gişede enerjisi yetmeyen oyuncu, üstüne bir de boşuna bekliyor. Yanlış yerde duran satır hangisi? Üstüne dokun.'], i: [['@0', 'fare', '7:function kullan']],
      dokun: {dogru: ['15:d.setNumber("son_"'], yakin: ['16:if (d.getNumber("enerji")', '14:if (kalan', '18:d.add('], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    // ---- 3: tek tuş fonksiyonu ----
    {ad: 'zil', bolum: 'Hangi tuşa basıldı?', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Her tuşa ayrı fonksiyon yazdık. Dördüncü yetenek, dördüncü fonksiyon demek.',
      'Oysa her tuş basılınca kendi numarasını yollar. R on dokuz, K otuz yedi, H otuz beş.',
      'O numarayı tabloda ara. Kodu tutan hangisiyse, o yetenek çalışsın.',
    ], perde: {gorsel: [
      HARF(660, 170, 220, 'R', 2, '@1:on'), HARF(960, 170, 220, 'K', 4, '@1:otuz'), HARF(1260, 170, 220, 'H', 6, '@1:otuz#2'),
      KUTU(410, 250, 330, 'kod', 'sari', '@1', [['@1:on', '19'], ['@1:otuz', '37'], ['@1:otuz#2', '35']]), KAGIT(860, 350, 640, 'Tablo', [['atil   19', 10], ['kalkan   37', 16], ['sifa   35', 22]], 8, [[1, '@2:tabloda'], [2, '@2:kodu'], [3, '@2:hangisiyse']]),
      ...ALTA(850, [['Üç tuş, üç fonksiyon', 'mavi', 8], ['Her tuşun numarası var', 'sari', '@1'], ['Numarayı tabloda ara', 'mor', '@2'], ['Tuttu! Şifa çalışır', 'yesil', '@2:hangisiyse']]),
    ]}},
    {ad: 'piyano', gosteri: true, adim: 3, kod: D3, ortam: OP, duzen: 'esit', on: 0.5, art: 1, c: [
      'Üç tuşlu bir piyanom var. Şimdilik yalnız gelen sayıyı yazıyor. İki tuşa basıyorum.',
      ['Kırk dört, kırk beş.', null, 0.2],
      ['Notaları tek tek geziyorum. Kodu gelen sayıya eşitse, onu çal.', null, 0.2],
      'Döngünün kutusunda yalnız ad durur. O yüzden tabloya köşeli parantezle soruyorum.',
      ['Dinle! Kalın, sonra orta, sonra ince.', null, 0.3],
    ], i: [CAL('@0:üç'), TU('@0:iki', 'Z'), TU('@0:iki+30', 'X'), SOH('@1:kırk'), ['@2', 'degistir', 11, 'c.send("§7Gelen sayı: §f" + kod);', 'for (var ad in NOTA)\n    {\n        if (NOTA[ad].kod === kod) return cal(c, ad);\n    }'], ['@3', 'fare', '11:ad in'], ['@3:köşeli', 'fare', '13:NOTA[ad]'], CAL('@4'), TU('@4:kalın+10', 'Z'), TU('@4:orta+14', 'X'), TU('@4:ince+18', 'C')]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Basılan tuşun kodunu tabloda ara, bulduğun yeteneği gişeden geçir.',
      'Gişe üç şey ister. Olay, oyuncu, bir de yeteneğin adı.',
    ], i: [['@0:kodunu', 'isaret', '9:var kod = c.getValue("key");', '@1'], ['@0:tabloda', 'fare', '2:kod'], GOR('@1')]},
    // ---- 4: bozulursa ----
    {ad: 'bozuk4', bolum: 'Yetenek bozulursa', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Yeni yeteneğim şimşek, baktığım varlığa vurur. Göğe bakıp basıyorum, orada kimse yok.',
      ['Şimşek yok! Ama yirmi beş enerjim gitti, bekleme de başladı.', null, 0.2],
      'Hedef boştu, script orada durdu. Bunu düzeltirim, yarın başkası bozulur. Gişe kendini korusun.',
    ], i: [CAL('@0:yeni'), BAS('@0:göğe', 'bak/0/-40'), TU('@0:orada+12', 'J'), DEFT('@1:yirmi'), ['@2:hedef', 'fare', '76:hedef.damage'], ['@2:gişe', 'fare', '8:TABLO[ad]']]},
    {ad: 'ucson', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Bir oyuncağın üç sonu vardır. Güzelce döner, bilet gişede kalır.',
      'Bozulur. Görevli günlüğe yazar, paranı geri verir.',
      'Ya da seni hiç almaz, boyun kısa der. Binmediysen para yine senin.',
    ], perde: {gorsel: UCLU([
      ['Döndü', 'Bilet gişede', 4, {bak: ON, canlilar: [KISI(0.5, 5.5, 180, {ad: 'Sen', salla: ['@0:güzelce']})], ek: [[0, [...BOS, ...D_('wool', -1, 63, 4, 2, 63, 7, 5)]], ...Array.from({length: 6}, (_, i) => [ZA('@0:güzelce', i * 12), D_('wool', -1, 63, 4, 2, 63, 7, [4, 1, 14, 10, 11, 5][i])])], parcacik: [TOP('@0:döner', 0.5, 66, 5, 20, 0.7, 'happyVillager')]}],
      ['Bozuldu', 'Yaz, geri ver', '@1', {bak: ON, canlilar: [KISI(1.7, 5.5, 180, {ad: 'Sen'}), KOYLU(-0.8, 5.5, 'Görevli', {salla: ['@1:yazar', '@1:geri']})], ek: [[0, [...BOS, ...D_('wool', -1, 63, 4, 2, 63, 7, 14)]]], parcacik: [0, 12, 24, 36].map((k) => TOP(ZA('@1:bozulur', k), 0.5, 65.4, 5, 14, 0.6, 'largesmoke'))}],
      ['Almadı', 'Yine geri ver', '@2', {bak: ON, canlilar: [KISI(1.7, 5.5, 180, {ad: 'Sen'}), KOYLU(-0.8, 5.5, 'Görevli', {salla: ['@2:boyun', '@2:para']})], ek: [[0, [...BOS, ...D_('wool', -1, 63, 4, 2, 63, 7, 4), ['fence', 0, 64, 6], ['fence', 0, 65, 6]]]], parcacik: [TOP('@2:boyun', 1.7, 66.3, 5.2, 6, 0.3, 'angryVillager'), TOP('@2:senin', 1.7, 66, 5.2, 12, 0.5, 'happyVillager')]}],
    ], 150)}},
    {ad: 'bilet', gosteri: true, adim: 4, kod: D4, ortam: OO, duzen: 'esit', on: 0.5, art: 1, c: [
      'Üç oyuncağı sırayla çalıştırıyorum. Zıpladım, sonra korku treninde script durdu. Rokete sıra gelmedi.',
      ['try, dene demektir. Bozulursa catch yakalar. Günlüğe adını yazar, hayır döndürür.', null, 0.2],
      ['Tren artık kimseyi durdurmuyor. Ama trambolin de iade edildi, oysa zıpladım!', null, 0.3],
      ['Çünkü trambolin hiçbir şey döndürmüyor. Boş, hayır demek değil. Yalnız açıkça false diyeni hayır sayıyorum.', null, 0.2],
      ['Bir daha. Trambolin tamam, öteki ikisi iade.', null, 0.2],
    ], i: [CAL('@0'), SOH('@0:rokete'), ['@1', 'degistir', 9, 'OYUNCAK[ad](c, p);', 'try { return OYUNCAK[ad](c, p); }'], ['@1:bozulursa', 'degistir', 11, 'return true;', 'catch (e) { mappet.getLogger().error("Bozuk: " + ad); return false; }'], CAL('@2'), SOH('@2:trambolin'), ['@3:boş', 'fare', '9:return'], ['@3:açıkça', 'arasina', 9, '; }', ' !== false'], CAL('@4'), SOH('@4:trambolin'), ['@4:tamam', 'kutla', 'oyun']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende, iki yer var. Çalıştıran fonksiyon denesin, bozulanı yakalasın, günlüğe yeteneğin adını yazsın. Sonunda evet ya da hayır desin.',
      'Hayır derse gişe bedeli geri versin. Enerjiyi ekle, yazdığın saati de sil.',
    ], i: [['@0:çalıştıran', 'isaret', '8:TABLO[ad].is(c, p);', '@1'], ['@0:evet', 'fare', '10:return'], ['@1', 'isaret', '27:// buraya geri verme'], ['@1:enerjiyi', 'fare', '24:d.add'], ['@1:saati', 'fare', '23:d.setNumber']]},
    // ---- 5: gösterge ----
    {ad: 'tabela', bolum: 'Tek satırlık tabela', gosteri: true, adim: 5, kod: B5, ortam: O5, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Kasabanın tek satırlık bir tabelası var. Fırıncı yazıyor. Manav onu silip kendininkini yazıyor. Sonra balıkçı.',
      'Yalnız son yazan görünür, ötekileri kimse bilmez. Ekrandaki yazı da böyledir.',
      'Çözüm tek kişi. Haberleri toplar, tabelaya bir kez yazar.',
    ], perde: {gorsel: [
      KART(310, 590, 1300, 'Yazı bekleniyor', 'mavi', 4, '@0:fırıncı', 92), KART(310, 590, 1300, 'Ekmek çıktı', 'sari', '@0:fırıncı', '@0:manav', 92), KART(310, 590, 1300, 'Domates taze', 'pembe', '@0:manav', '@0:balıkçı', 92), KART(310, 590, 1300, 'Hamsi geldi', 'mavi', '@0:balıkçı', '@2:tabelaya', 92), KART(310, 590, 1300, 'Ekmek  Domates  Hamsi', 'yesil', '@2:tabelaya', undefined, 92),
      OYUN(410, 30, 1100, 520, 'Kasaba meydanı', {bak: [[0, 0.5, 0.4, 0, 5, 1.9]], canlilar: [KOYLU(3.2, 5.6, 'Fırıncı', {salla: ['@0:fırıncı', '@1:ötekileri', '@2:çözüm']}), KOYLU(0.5, 6.2, 'Manav', {salla: ['@0:manav', '@2:haberleri']}), KOYLU(-2.2, 5.6, 'Balıkçı', {salla: ['@0:balıkçı', '@2:toplar']}), KISI(0.5, 3.8, 0, {ad: 'Tabelacı', bas: '@2', salla: ['@2:tabelaya']})],
        ek: [[0, [...BOS, ...KULE()]]], parcacik: [TOP('@0:fırıncı', 3.2, 66.3, 5.4, 10), TOP('@0:manav', 0.5, 66.3, 6, 10), TOP('@0:balıkçı', -2.2, 66.3, 5.4, 10), TOP('@1:ötekileri', 3.2, 66.4, 5.4, 8, 0.4, 'angryVillager'), TOP('@1:ötekileri', 0.5, 66.4, 6, 8, 0.4, 'angryVillager'), TOP('@2', 0.5, 65, 3.8, 20, 0.5), TOP('@2:tabelaya', 0.5, 66.4, 4, 16, 0.6, 'happyVillager')]}),
      ...ALTA(860, [['Herkes kendi yazıyor', 'mavi', 8], ['Son yazan kalır', 'pembe', '@1'], ['Tek kişi, tek yazı', 'yesil', '@2']]),
    ]}},
    {ad: 'skor', gosteri: true, adim: 5, kod: D5, ortam: OO, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Bu fonksiyon üç takımın puanını ekrana yazmalı. Çalıştırıyorum.',
      ['Yalnız yeşil kaldı. Döngü üç kez yazdı, her biri öncekini sildi.', null, 0.2],
      ['Boş bir yazı kutusu açıyorum. Döngüde artı eşittirle ucuna ekliyorum. Döngü bitince bir kez yolluyorum.', null, 0.2],
      ['Renk de katalım. Puanı yediden çoksa yeşil, değilse gri. Renk kodu yazının hemen önünde.', null, 0.2],
      ['İşte, üçü yan yana! Önde olan da belli.', null, 0.2],
    ], i: [CAL('@0:çalıştırıyorum'), OY_('@1:yalnız'), ['@1:döngü', 'fare', '13:p.sendActionBar'], ['@2', 'ekle', 8, '    var yazi = "";\n'], ['@2:döngüde', 'degistir', 15, 'p.sendActionBar(t.ad + " " + t.puan);', 'yazi += t.ad + " " + t.puan + "  ";'], ['@2:döngü#2', 'ekle', 16, '\n    p.sendActionBar(yazi);'], ['@3:puanı', 'arasina', 15, 't.ad', '(t.puan > 7 ? "§a" : "§7") + '], CAL('@4'), OY_('@4:üçü'), ['@4:önde', 'kutla', 'oyun']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Yazı kutusu ve yollama satırı hazır, aradaki döngüyü yaz.',
      ['Bekleyen tuş gri olsun, kodu yedi. Enerjisi yetmeyen kırmızı, kodu c. Hazır olan yeşil, kodu a.', 'Bekleyen tuş gri olsun, kodu yedi. Enerjisi yetmeyen kırmızı, kodu ce. Hazır olan yeşil, kodu a.'],
      'Renk kodu tuşun hemen önüne gelir. Bekleyende bir boşluk bırak, kalan saniyeyi yukarı yuvarlayıp yaz.',
    ], i: [['@0:yazı', 'fare', '10:yazi'], ['@0:yollama', 'fare', '12:p.sendActionBar'], ['@0:aradaki', 'isaret', '10:yazi = "";', '@1'], ['@1', 'fare', 'renk'], GOR('@2')]},
    {ad: 'soru6', soru: 6, duzen: 'soru', c: ['Bir hafta sonra arkadaşın ışınlanma istedi. Çerçeven hazır. Kaç yere dokunursun?']},
    // ---- 7: kayıt ve fonksiyon ----
    {ad: 'zipla', bolum: 'Bir kayıt, bir fonksiyon', gosteri: true, adim: 7, kod: D7, ortam: OZ, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Zıplama ekleyelim. Tabloya bir kayıt yazıyorum. Kodu, tuşu, beklemesi, bir de işi.',
      ['Fonksiyonda yalnız zıplama var, ne bekleme ne enerji.', null, 0.2],
      ['Basıyorum. Enerji yazısı NaN oldu, yani sayı değil! Kayıtta enerjiyi unutmuşum.', null, 0.6],
      ['On beş enerji yazıyorum. Şimdi bak.', null, 0.2],
      ['Zıpladım! Tuş, bekleme ve gösterge kendiliğinden geldi.', null, 0.5],
    ], i: [['@0:tabloya', 'yaz', 3, ','], ['@0:kodu', 'ekle', 3, '    zipla:  { kod: 34, tus: "G", bekleme: 4, is: zipla }'], ['@1:yalnız', 'yaz', 9, '    p.setMotion(0, 0.8, 0);'], ...DCAL('@1!-14'), TU('@2:basıyorum+10', 'G'), OY_('@2:enerji'), ['@2:kayıtta', 'fare', '4:bekleme'], ['@3', 'arasina', 4, 'is: zipla', 'enerji: 15, '], ...DCAL('@3:şimdi'), TU('@4', 'G'), ['@4:kendiliğinden', 'kutla', 'oyun'], OY_('@4:gösterge')]},
    {ad: 'damga', gosteri: true, adim: 7, kod: B7, ortam: O7, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Bir tuzak var. Sinemada gişe biletini az önce damgaladı. İçeride ikinci bir görevli damgaya bakıyor, bu kullanılmış diyor!',
      'Parayı verdin ama giremedin. Beklemeyi yeteneğin içinde bir daha sorarsan aynısı olur.',
      'Kural yalnız gişede durur. Yetenek kendi işini yapar.',
    ], perde: {gorsel: [
      OYUN(330, 40, 1260, 690, 'Sinema', {bak: [[0, -3.8, 5.8, -90, 12, 2.6]], canlilar: [KOYLU(1.6, 3.4, 'Gişe', {yon: 90, salla: ['@0:gişe', '@2:gişede']}), KOYLU(1.6, 8.6, 'Görevli', {yon: 90, salla: ['@0:ikinci', '@0:kullanılmış', '@1:giremedin'], unlem: '@0:kullanılmış', bit: '@2'}), KISI(0.5, 1.4, 0, {ad: 'Sen', yol: [[0, 0.5, 1.4], ['@0:biletini', 0.5, 3.4], ['@0:damgaladı', 0.5, 3.4], ['@0:ikinci', 0.5, 6.8], ['@2:yalnız', 0.5, 6.8], ['@2:işini', 0.5, 12]]})],
        ek: [[0, [...BOS, ...D_('wool', 0, 63, -2, 0, 63, 16, 8), ...D_('wool', 3, 64, 0, 3, 66, 14, 14), ['glowstone', 3, 66, 1], ['glowstone', 3, 66, 6], ['glowstone', 3, 66, 11], ...D_('fence', 0, 64, 9, 0, 64, 9)]], ['@2', [['air', 0, 64, 9]]]], parcacik: [TOP('@0:damgaladı', 0.5, 66, 3.4, 12, 0.4, 'crit'), TOP('@0:kullanılmış', 0.5, 66.2, 7.2, 8, 0.3, 'angryVillager'), TOP('@2', 1.6, 65, 8.6, 24, 0.5), TOP('@2:işini', 0.5, 66, 10, 14, 0.6, 'happyVillager')]}),
      ...ALTA(820, [['Gişe damgaladı', 'mavi', 8], ['Bu kullanılmış!', 'pembe', '@0:ikinci'], ['Bir daha sorma', 'turuncu', '@1:beklemeyi'], ['Kural yalnız gişede', 'yesil', '@2']], 150),
    ]}},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, iki yetenek ekle. Şifa sekiz saniye bekler, otuz enerji ister. İtme beş saniye, kırk enerji.',
      'Şifa canı altı artırır, can doluysa false der. İtme, dört blok içindekileri senden uzağa savurur.',
      'Yön için onun yerinden senin yerini çıkar, aranızdaki uzaklığa böl. Listede sen de varsın, kendini atla.',
    ], i: [['@0:iki', 'isaret', '3:is: kalkan }', '@1'], GOR('@0:şifa'), ['@1:şifa', 'fare', '6:function sifa'], ['@1:itme', 'fare', '11:function it'], GOR('@2')]},
    // ---- 8: seviye ----
    {ad: 'kahve', bolum: 'Sayı yerine liste', gosteri: true, adim: 8, kod: B8, ortam: O8, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Kahvecide çayın tek fiyatı, kahvenin üç boyu, üç fiyatı var.',
      'Sen birinci boy dersin, liste ise sıfırdan sayar. Birinci boy sıfırıncı sırada, yani boydan bir çıkar.',
      'Dokuzuncu boyu istersen? Kahveci güler, en büyüğünü verir.',
    ], perde: {gorsel: [
      KUTU(465, 425, 290, 'sıra 0', 'mavi', 4, [[10, '10']]), KUTU(815, 425, 290, 'sıra 1', 'mor', 6, [[14, '15']]), KUTU(1165, 425, 290, 'sıra 2', 'turuncu', 8, [[18, '20']]),
      OYUN(510, 20, 900, 440, 'Kahveci', {bak: [[0, 0.5, 2, 0, 5, 1.8]], canlilar: [KOYLU(-0.6, 5.6, 'Kahveci', {salla: ['@0:kahvenin', '@1:birinci', '@2:güler', '@2:verir']}), KISI(1.8, 5, 200, {ad: 'Sen', salla: ['@1:dersin', '@2:istersen']})], ek: [[0, [...BOS, ...D_('planks', -2, 63, 4, 3, 63, 9), ...D_('wool', -2, 66, 8, 3, 66, 8, 12), ['planks', -1, 64, 7], ['planks', 0, 64, 7]]]], parcacik: [TOP('@2:güler', -0.6, 66.4, 5.4, 10, 0.4, 'happyVillager')]}),
      ...ALTA(900, [['Üç boy, üç fiyat', 'mavi', 8], ['1. boy, sıra 0', 'sari', '@1'], ['Boydan bir çıkar', 'yesil', '@1:yani'], ['9. boy? En büyüğü!', 'turuncu', '@2']], 130),
    ]}},
    {ad: 'menu', gosteri: true, adim: 8, kod: D8, ortam: OO, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Aynısı kodda. Beş, on, yirmi çıkmalı. Çalıştırıyorum.',
      ['Üçü de yanlış! Çayla dokuzuncu boy boş geldi, ilk boy on beş oldu.', null, 0.2],
      ['Çay liste değil ki sırası olsun. Liste değilse, olduğu gibi veriyorum.', null, 0.2],
      ['Listeyse boydan bir çıkarıyorum. Boy listeden uzunsa, küçük olanı, yani listenin uzunluğunu alıyorum.', null, 0.2],
      ['Bir daha. Beş, on, yirmi!', null, 0.2],
    ], i: [CAL('@0:çalıştırıyorum'), SOH('@1:üçü'), ['@1:çayla', 'fare', '7:v[boy]'], ['@2:liste#2', 'ekle', 5, '\n    if (!Array.isArray(v)) return v;'], ['@3:boydan', 'degistir', 9, 'v[boy]', 'v[boy - 1]'], ['@3:küçük', 'degistir', 9, 'boy', 'Math.min(boy, v.length)'], CAL('@4'), SOH('@4:beş'), ['@4:yirmi', 'kutla', 'oyun']]},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. Bu fonksiyon hep listenin ilkini veriyor. Sen seviyeye düşeni ver.',
      'Seviye oyuncunun defterinde. Satırın adı seviye, alt çizgi, sonra yeteneğin adı. Satır yoksa seviyeyi bir say.',
      'Şifayı dene, seviye atla, bir daha dene. Daha çok can, daha az enerji!',
    ], i: [['@0:ilkini', 'fare', '10:v[0]'], ['@0:ilkini', 'isaret', '10:return Array.isArray(v) ? v[0] : v;', '@1'], DEFT('@1:defterinde'), ['@2:şifayı', 'fare', 'panel:tus/H'], ['@2:seviye', 'fare', 'panel:fonk/seviyeAtlat']]},
    // ---- Kendi oyununda ----
    {ad: 'sira9', bolum: 'Kendi oyununda yap', gorev: 9, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi dünyana geç. Çerçeveyi tek scripte koy, bir kez çalıştır. Giriş olayına da başlatan fonksiyonu bağla.',
      'Bir yeteneği bilerek boz ve bas. Bedeli geri gelmeli, günlükte adı görünmeli. Yaptıkça işaretle.',
    ], i: [['@0:tek', 'fare', 'madde-0'], ['@0:giriş', 'fare', 'madde-1'], ['@1:boz', 'fare', 'madde-3'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 8, kod: C8, ortam: O8, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Ortak soru gişeye, özel iş yeteneğe, sayı tabloya.',
      'Gişe sorar, öder, çalıştırır. Olmazsa geri verir. Göstergeyi tek döngü yazar. Yeni yetenek de bir kayıt, bir fonksiyon.',
    ], perde: {gorsel: OZET([['Ortak soru gişeye, sayı tabloya', '@0:ortak'], ['Sor, öde, çalıştır. Olmadıysa geri ver', '@1:sorar'], ['Bütün göstergeyi tek döngü yazar', '@1:gösterge'], ['Yeni yetenek: bir kayıt, bir fonksiyon', '@1:yeni']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Artık kendi yetenek çerçeven var. Eline sağlık! Göstergen şimdilik tek satır. Sıradaki derste düğmeleri olan gerçek bir panel açacaksın.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {dogru: ['s1-dogru'], tasi: {0: 's1-bekleme', 1: 's1-enerji', 2: 's1-sersem', 3: 's1-iade', 4: 's1-firlat', 5: 's1-can'}},
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-bos'},
      durum: [
        {kod: ICI('kullan', 'd = p\\.getStates\\(\\);\\s*y\\.is'), ad: 's2-bos', yer: '~y.is('}, {hata: null, kod: '\\bc\\.sendActionBar', ad: 's2-kime', yer: '~c.sendActionBar', yazi: 'Yazıyı oyuncu görecek: p.sendActionBar(...)'}, {kod: ICI('kullan', 'y\\.is\\(' + ARA_ + '\\bif *\\('), ad: 's2-isust', yer: '~y.is('}, {kod: ICI('kullan', 'd\\.add\\(' + ARA_ + '< *y\\.enerji'), ad: 's2-once', yer: '~d.add("enerji"'}, {kod: 'if *\\([^\\n]*\\) *\\{?\\s*p\\.sendActionBar\\([^\\n]*\\);(?!\\s*return)', ad: 's2-cikis', yer: '~) p.sendActionBar'},
        {neden: '^Şifa çalışınca', kod: ICI('kullan', 'kalan *= *\\(?Date'), ad: 's2-gecen', yer: '~kalan ='}, {neden: '^Şifa çalışınca', kod: 'kalan *<=? *0', ad: 's2-ters', yer: '~kalan <'}, {neden: '^Şifa çalışınca', kod: '"enerji"\\) *>=? *y\\.', ad: 's2-ters', yer: '~> y.enerji'}, {neden: '^Şifa çalışınca', kod: '! *d\\.has', ad: 's2-ters', yer: '~!d.has'}, {neden: '^Şifa çalışınca', yok: 'y\\.is\\(', ad: 's2-is', yer: '~d.add("enerji"', iyi: true},
        {kod: ICI('kullan', 'setNumber\\("enerji", *-'), ad: 's2-yazdi', yer: '~setNumber("enerji"'}, {neden: '^Şifa 30', kod: 'add\\("enerji", *y\\.enerji', ad: 's2-arti', yer: '~d.add("enerji"'}, {kod: 'bekleme *- *Date\\.now', ad: 's2-parantez', yer: '~Date.now()', yazi: 'Çıkarma parantezin içinde: (Date.now() - ...) / 1000'}, {neden: '^Şifaya yarım', kod: 'kalan', yok: '/ *1000', ad: 's2-bin', yer: '~Date.now()'}, {neden: '^Şifaya yarım', kod: 'kalan *[>]', ad: 's2-saatyok', yer: '~y.is(', iyi: true}, {neden: '^Şifa 30', ad: 's2-odeme', yer: '~y.is(', iyi: true},
        {neden: '^Şifaya yarım', ad: 's2-bekle', yer: '~y.is(', iyi: true}, {neden: '^5 saniye', ad: 's2-sure', yer: '~kalan ='}, {neden: '^Enerjisi yetmeyen', ad: 's2-saat', yer: '~d.setNumber("son_'}, {neden: '^Enerji 10', ad: 's2-enerji', yer: '~d.setNumber("son_', iyi: true}, {neden: '^Oyuncu sersem', ad: 's2-sersem', yer: '~kalan > 0', iyi: true},
        {neden: '^Şifadan hemen', ad: 's2-ortak', yer: '~"son_'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-bos'},
      durum: [
        {kod: 'function tus\\(c\\)\\s*\\{\\s*var kod = c\\.getValue\\("key"\\);\\s*\\}', ad: 's3-bos', yer: '~var kod ='}, {hata: true, kod: ICI('tus', '\\bof +TABLO'), ad: 's3-of', yer: '~of TABLO', yazi: 'Mappet of yazımını tanımaz: for (var ad in TABLO)'}, {hata: null, kod: ICI('tus', 'TABLO\\.ad\\b'), ad: 's3-nokta', yer: '~TABLO.ad', yazi: 'Kutudaki adı kullanmak için köşeli parantez: TABLO[ad]'}, {hata: null, kod: ICI('tus', 'kod *= *kod\\b'), ad: 's3-tekesit', yer: '~.kod = kod', yazi: 'Sormak için üç eşittir: TABLO[ad].kod === kod'}, {hata: null, kod: ICI('tus', '\\(\\) *, *"ad"'), ad: 's3-tirnak', yer: '~"ad")', yazi: 'Kutunun içindeki gitsin, tırnaksız: ad'}, {hata: null, kod: ICI('tus', 'kullan\\( *c *, *ad\\b'), ad: 's3-oyuncu', yer: '~kullan(c, ad', yazi: 'Üç şey gider: kullan(c, c.getSubject(), ad)'},
        {kod: ICI('tus', '\\.tus *===? *kod'), ad: 's3-harf', yer: '~].tus'}, {kod: ICI('tus', '(?:=== *TABLO\\[ad\\] *\\)|TABLO\\[ad\\] *===)'), ad: 's3-kodsuz', yer: '~=== '}, {kod: ICI('tus', 'TABLO\\.length'), ad: 's3-uzunluk', yer: '~TABLO.length'}, {kod: ICI('tus', '\\]\\.is\\('), ad: 's3-gise', yer: '~].is('}, {kod: ICI('tus', 'else\\s*\\{?\\s*return'), ad: 's3-erken', yer: '~else'},
        {neden: '^H\'ye', kod: ICI('tus', 'return +kullan'), yok: ICI('tus', '===? *kod|kod *===?'), ad: 's3-sormadi', yer: '~return kullan'}, {kod: ICI('tus', '[( ]ad\\.kod'), ad: 's3-adkod', yer: '~ad.kod', yazi: 'Adla tabloda ara: TABLO[ad].kod'}, {neden: '^Tabloya', ad: 's3-elle', yer: '~kullan(c, c.getSubject(), "', iyi: true}, {neden: '^H\'ye', kod: ICI('tus', '\\bif\\b'), yok: ICI('tus', 'kullan\\('), ad: 's3-kullan', yer: '~=== kod', iyi: true}, {neden: '^H\'ye', ad: 's3-genel', yer: '~function tus'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos'},
      durum: [
        {hata: true, kod: '\\btry\\b', yok: '\\bcatch\\b', ad: 's4-catch', yer: '~try', yazi: 'try tek başına olmaz, altına catch (e) { ... } gerekir'}, {kod: 'function calistir\\(c, p, ad\\)\\s*\\{\\s*TABLO\\[ad\\]\\.is\\(c, p\\);\\s*return true;[\\s\\S]*buraya geri verme\\s*\\}', yok: 'if *\\( *!? *hedef', ad: 's4-bos', yer: '~TABLO[ad].is('}, {kod: 'if *\\( *!? *hedef', ad: 's4-simsek', yer: '~hedef)'}, {hata: null, neden: 'damage|satırda hata', yok: '\\btry\\b', ad: 's4-koru', yer: '~TABLO[ad].is('},
        {neden: '^Şimşek vurdu', kod: 'is\\(c, p\\) *===? *true', ad: 's4-sessiz', yer: '~=== true'}, {neden: '^Şimşek vurdu', kod: 'return +TABLO\\[ad\\]\\.is\\(c, p\\) *;', ad: 's4-sessiz', yer: '~return TABLO'}, {neden: '^Şimşek vurdu', kod: 'is\\(c, p\\) *===? *false', ad: 's4-ters', yer: '~== false'}, {neden: '^Şimşek vurdu', ad: 's4-hepiade', yer: '~d.add("enerji", y'}, {neden: '^Zombiye', ad: 's4-vurmadi', yer: '~function calistir'},
        {neden: '^Şimşek boşluğa', kod: 'catch[^{]*\\{[^}]*return true', ad: 's4-evet', yer: '~return true'}, {neden: '^Şimşek boşluğa', kod: 'getLogger[\\s\\S]*?\\}\\s*return true', ad: 's4-evet', yer: '~return true'}, {neden: '^Şimşek boşluğa', kod: 'buraya geri verme|calistir\\(c, p, ad\\)\\) return;\\s*\\}', ad: 's4-iade', yer: '~if (calistir', iyi: true}, {neden: '^Şimşek boşluğa', kod: 'return;[\\s\\S]*?add\\("enerji", *- *y', ad: 's4-eksi', yer: '~if (calistir'}, {neden: '^Şimşek boşluğa', yok: 'return;[\\s\\S]*?add\\("enerji"', ad: 's4-enerji', yer: '~d.reset', iyi: true}, {neden: '^Şimşek boşluğa', ad: 's4-iade', yer: '~if (calistir'},
        {neden: '^Enerji geri', ad: 's4-bekleme', yer: '~d.add("enerji", y', iyi: true}, {neden: '^Yetenek patladı', kod: 'getLogger', ad: 's4-adsiz', yer: '~getLogger', iyi: true}, {neden: '^Yetenek patladı', ad: 's4-gunluk', yer: '~catch', iyi: true}, {neden: '^Canın doluydu', ad: 's4-hayir', yer: '~TABLO[ad].is(', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos'},
      durum: [
        {kod: 'yazi = "";\\s*p\\.sendActionBar', ad: 's5-bos', yer: '~yazi = ""'}, {hata: null, kod: ICI('gosterge', 'kalanSure\\( *(?:"?ad|p *\\))'), ad: 's5-kim', yer: '~kalanSure(', yazi: 'İki şey ister: kalanSure(p, ad)'}, {hata: null, kod: ICI('gosterge', 'TABLO\\.ad\\b'), ad: 's5-nokta', yer: '~TABLO.ad', yazi: 'Kutudaki adı kullanmak için köşeli parantez: TABLO[ad]'}, {kod: ICI('gosterge', 'sendActionBar' + ARA_ + 'sendActionBar'), ad: 's5-ayri', yer: '~p.sendActionBar'}, {kod: ICI('gosterge', 'for *\\(' + ARA_ + '\\byazi *= *'), yok: ICI('gosterge', 'yazi *(?:\\+=|= *yazi *\\+)'), ad: 's5-siliyor', yer: '~yazi = "§'},
        {neden: '^[RKH] hazır', kod: ICI('gosterge', 'y\\.kod|TABLO\\[ad\\]\\.kod'), ad: 's5-harf', yer: '~y.kod'}, {neden: '^[RKH] hazır', kod: ICI('gosterge', '\\+ *ad\\b'), ad: 's5-harf', yer: '~+ ad'}, {kod: ICI('gosterge', '\\? *"§a" *: *"§c"'), yok: ICI('gosterge', 'enerji *>=? *y'), ad: 's5-ters', yer: '~"§a" : "§c"'}, {neden: '^[RKH] hazır', kod: ICI('gosterge', '"§a +"'), ad: 's5-yapisik', yer: '~§a '}, {neden: '^[RKH] hazır', kod: ICI('gosterge', 'kalan *<=? *0\\) *\\{?\\s*yazi *\\+= *"§7'), ad: 's5-ters', yer: '~kalan <'}, {neden: '^[RKH] hazır', yok: ICI('gosterge', 'sendActionBar'), ad: 's5-gonder', yer: '~function gosterge', iyi: true}, {neden: '^[RKH] hazır', ad: 's5-yesil', yer: '~yazi +='},
        {neden: '^K\'ye', yok: ICI('gosterge', '\\+[^\\n]*kalan'), ad: 's5-gri', yer: '~yazi +=', iyi: true}, {neden: '^K\'ye', kod: ICI('gosterge', '§8'), ad: 's5-yedi', yer: '~§8'}, {neden: '^K\'ye', kod: ICI('gosterge', 'Math\\.(?:floor|round)'), ad: 's5-yukari', yer: '~Math.'}, {neden: '^K\'ye', yok: ICI('gosterge', 'Math\\.'), ad: 's5-kusur', yer: '~+ kalan', iyi: true}, {neden: '^K\'ye', kod: ICI('gosterge', 'tus *\\+ *Math\\.ceil'), ad: 's5-bosluk', yer: '~Math.ceil', iyi: true}, {neden: '^K\'ye', ad: 's5-bicim', yer: '~kalan > 0'},
        {neden: '^Enerji 26', ad: 's5-kirmizi', yer: '~"§a"', iyi: true}, {neden: '^Atılma 20', ad: 's5-ters', yer: '~enerji'}, {neden: '^Tabloya', ad: 's5-elle', yer: '~function gosterge', iyi: true},
        {neden: '^K bekliyor', ad: 's5-ikikez', yer: '~yazi += "§7', iyi: true},
      ],
    },
    6: {soru: ['s6-dort', 's6-dogru', 's6-hic'], ipucu: ['s6-ipucu']},
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-bos'},
      durum: [
        {hata: true, kod: 'is: *\\w+ *\\}\\s*\\n\\s*(?:sifa|it) *:', ad: 's7-virgul', yer: '~is: kalkan }', yazi: 'Kayıtların arasına virgül koy: { ... },'}, {hata: null, kod: 'is: *(?:sifa|it) *\\(', ad: 's7-cagirdi', yer: '~is: sifa(', yazi: 'Parantezsiz yaz: is: sifa'}, {kod: 'is: *"', ad: 's7-tirnak', yer: '~is: "'}, {kod: 'function (?:sifa|it)\\(c, p\\)\\s*\\{(?:(?!\\n\\})[\\s\\S])*?(?:kalanSure|son_|"enerji")', ad: 's7-ic', yer: '~kalanSure(p, "'}, {kod: '\\b(?:sifa|it): *\\{(?:(?!enerji|\\})[\\s\\S])*\\}', ad: 's7-nan', yer: '~tus: "H"', yazi: 'Her kayıtta beş alan: kod, tus, bekleme, enerji, is'}, {kod: '\\b(?:sifa|it): *\\{(?:(?!bekleme|\\})[\\s\\S])*\\}|\\b(?:sifa|it): *\\{(?:(?!\\bis:|\\})[\\s\\S])*\\}', ad: 's7-eksik', yer: '~tus: "H"', yazi: 'Her kayıtta beş alan: kod, tus, bekleme, enerji, is'}, {neden: '^H\'ye|^\\d\\. zombi', kod: '\\bsifa: *\\{[^}]*kod: *(?!35\\b)\\d|\\bit: *\\{[^}]*kod: *(?!36\\b)\\d', ad: 's7-kod', yer: '~sifa:', yazi: 'H tuşu 35, J tuşu 36'},
        {yok: '\\b(?:sifa|it): *\\{', kod: 'function sifa\\(c, p\\)\\s*\\{\\s*\\}\\s*function it\\(c, p\\)\\s*\\{\\s*\\}', ad: 's7-bos', yer: '~kalkan:'}, {neden: '^H\'ye', yok: '\\bsifa: *\\{', ad: 's7-kayit', yer: '~kalkan:', iyi: true}, {neden: '^H\'ye', kod: 'function sifa\\(c, p\\)\\s*\\{\\s*\\}', ad: 's7-sifabos', yer: '~function sifa', iyi: true}, {neden: '^H\'ye', ad: 's7-sifa', yer: '~function sifa'}, {neden: '^Şifa 30', ad: 's7-bedel', yer: '~sifa:'}, {neden: '^Canın doluydu', ad: 's7-dolu', yer: '~p.setHp', iyi: true}, {neden: '^İtme seni', ad: 's7-kendin', yer: '~v.setMotion', iyi: true},
        {neden: '^\\d\\. zombi', yok: '\\bit: *\\{', ad: 's7-kayit2', yer: '~sifa:', iyi: true}, {neden: '^\\d\\. zombi', kod: 'function it\\(c, p\\)\\s*\\{\\s*\\}', ad: 's7-itbos', yer: '~function it', iyi: true}, {neden: '^\\d\\. zombi|^Senden', kod: 'k\\.x *- *n\\.x|k\\.z *- *n\\.z', ad: 's7-ters', yer: '~k.x - n.x'}, {neden: '^\\d\\. zombi|^Senden', kod: ICI('it', 'getLook'), ad: 's7-bakis', yer: '~getLook'}, {neden: '^\\d\\. zombi', ad: 's7-yutuldu', yer: '~function it'},
        {neden: '^Şifa 8', ad: 's7-sekiz', yer: '~sifa:'}, {neden: '^İt 5', ad: 's7-bes', yer: '~it:'}, {neden: '^Senden', ad: 's7-bol', yer: '~v.setMotion', iyi: true}, {neden: '^Sekiz', ad: 's7-genis', yer: '~getEntities(k'},
      ],
    },
    8: {
      dogru: ['s8-dogru'], ipucu: ['s8-ipucu', 's8-ipucu2'], goster: 's8-goster', tani: {degismedi: 's8-bos'},
      durum: [
        {kod: '\\? *v\\[0\\] *: *v', ad: 's8-bos', yer: '~v[0]'}, {hata: null, kod: ICI('deger', 'p\\.getNumber'), ad: 's8-defter', yer: '~p.getNumber', yazi: 'Seviye defterde: p.getStates().getNumber(...)'}, {kod: ICI('deger', '\\]\\.alan'), ad: 's8-alan', yer: '~].alan', yazi: 'Kutudaki adla ararken köşeli parantez: TABLO[ad][alan]'}, {kod: ICI('deger', 'if *\\( *Array\\.isArray\\(v\\) *\\) *\\{?\\s*return v;'), ad: 's8-liste', yer: '~Array.isArray'}, {kod: ICI('deger', 'Math\\.max'), ad: 's8-max', yer: '~Math.max'}, {kod: ICI('deger', '"seviye_" *\\+ *alan|"seviye_ad"|getNumber\\("seviye"\\)'), ad: 's8-ad', yer: '~"seviye'}, {kod: ICI('deger', 'v\\.length *- *1 *\\)|v\\[ *seviye *\\]|\\(seviye, *v\\.length\\) *\\]'), ad: 's8-kayma', yer: '~return v['}, {kod: YOKI('deger', '\\|\\| *1|\\? *[^:]*: *1|< *1'), neden: '^Defterde|satırda hata', ad: 's8-yok', yer: '~"seviye_"', iyi: true},
        {neden: '^Defterde', ad: 's8-ilk', yer: '~return v['}, {neden: '^2\\. seviyede', ad: 's8-iki', yer: '~return v['}, {neden: '^9\\. seviyede|satırda hata', ad: 's8-tasma', yer: '~return v[', iyi: true}, {neden: '^3\\. seviyede', ad: 's8-ad', yer: '~"seviye'},
        {neden: '^Atılmanın', ad: 's8-tek', yer: '~return v[', iyi: true},
      ],
    },
    9: {dogru: ['s9-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Saat, enerjiye bakılmadan yazılıyor. O satır son sorunun altına inerse, giremeyen beklemez de.'], i: [['@0:saat', 'fare', '15:d.setNumber("son_"'], ['@0:sorunun', 'fare', '16:if (d.getNumber']]},
    'dokun-yakin': {c: ['Yaklaştın, tam oralarda. Soru sormak bedava, bir şey yazmak değil. Soruların arasına hangi yazma işi karışmış?'], i: [['@0:soruların', 'odak', [13, 14, 15, 16]]]},
    'dokun-uzak': {c: ['Orası değil. Boşuna beklemek, saatin erken yazılması demek. Saati yazan satırı bul.'], i: [['@0:saati', 'odak', [13, 14, 15, 16]]]},
    // ---- 1. Gişenin işi ----
    's1-dogru': {c: ['Gişenin listesi her yetenekte aynı, yeteneğin listesi yalnız ona ait. Çizgiyi tam yerinden çektin!']},
    's1-bekleme': {c: ['Bu soruyu kaç yetenek soruyor? Saniyesi değişir, soru değişmez.']},
    's1-enerji': {c: ['Atılma da şifa da enerji harcıyor. Aynı hesabı ikisine de yazmak ister misin?']},
    's1-sersem': {c: ['Sersem oyuncu hangi yeteneği kullanabilir? Hiçbirini. O zaman kapıda soran kim olmalı?']},
    's1-iade': {c: ['Parayı kim aldıysa, geri veren de o olur. Sence kim aldı?']},
    's1-firlat': {c: ['Şifaya basınca da fırlar mısın? Bu işi kaç yeteneğin yaptığını düşün.']},
    's1-can': {c: ['Bunu kalkan yapmaz, atılma da yapmaz. Yani ortak bir iş değil.']},
    // ---- 2. Gişe ----
    's2-dogru': {c: ['Üç yetenek, tek gişe! Şifaya iki kez basıyorum.', ['İkincisinde bekle dedi. Kuralı değiştirmek istersen, bakacağın tek yer burası.', null, 0.3]], i: [KUT, TU('@0:iki', 'H'), TU('@0:iki+28', 'H'), ['@1:kuralı', 'fare', '7:kullan']]},
    's2-bos': {c: ['Gişenin içi hâlâ boş, herkes geçiyor. İlk sorudan başla. Oyuncu sersemse yaz ve çık.'], i: YER('@0:ilk')},
    's2-kime': {c: ['Bu yazıyı oyuncu görecek. Onu olay değil, oyuncu gönderir. Başındaki harfi değiştir.'], i: YER('@0:başındaki')},
    's2-isust': {c: ['Yetenek, sorulardan önce çalışıyor. İçeri giren adama bilet sorulmaz. Çalıştıran satırı en alta indir.'], i: YER('@0:çalıştıran')},
    's2-once': {c: ['Enerji düştü, sonra yetiyor mu diye soruldu. Lunaparktaki roket gibi. Ödemeyi soruların altına indir.'], i: YER('@0:ödemeyi')},
    's2-cikis': {c: ['Nedenini yazdı, ama fonksiyon devam etti. Yazan satırın başına return koy, hem yazsın hem çıksın.'], i: YER('@0:yazan')},
    's2-ters': {c: ['Soru ters duruyor, hazır olan geri dönüyor. Hangi durumda hayır diyeceksin? İşareti ona göre çevir.'], i: YER('@0:işareti')},
    's2-is': {c: ['Bilet kesildi, enerji düştü. Ama oyuncak dönmedi. En alta, yeteneği çalıştıran satırı koy.'], i: YER('@0:en')},
    's2-gecen': {c: ['Bu, kullandığından beri geçen süre. Bize kalan lazım. Bekleme süresinden, geçen saniyeyi çıkar.'], i: YER('@0:kalan')},
    's2-arti': {c: ['Enerji azalacağına arttı. Eklerken önüne bir eksi koy.'], i: [DEFT('@0:enerji'), ...YER('@0:eklerken')]},
    's2-yazdi': {c: ['Bu emir üstüne yazar, eskisini unutur. Var olandan düşmek için ekleme emrini eksi sayıyla kullan.'], i: [DEFT('@0:eskisini'), ...YER('@0:ekleme')]},
    's2-parantez': {c: ['Bölme yalnız sona yapıştı. Şimdiden son saati çıkardığın yeri paranteze al, bine onu böl.'], i: YER('@0:şimdiden')},
    's2-bin': {c: ['Saat milisaniye verir, tablo saniye ister. Aradaki farkı bine böl.'], i: YER('@0:aradaki')},
    's2-saatyok': {c: ['Soru hazır, ama bakacağı saat hiç yazılmıyor. Ödemenin yanına, şimdiki zamanı deftere yazan satırı ekle.'], i: [DEFT('@0:saat'), ...YER('@0:ödemenin')]},
    's2-odeme': {c: ['Şifa çalıştı ama enerji tam otuz azalmadı. Bedel tabloda duruyor, onu eksiyle enerjiye ekle.'], i: [DEFT('@0:enerji'), ...YER('@0:onu')]},
    's2-bekle': {c: ['Hemen ikinci kez çalıştı. Kalan süreyi hesapla, sıfırdan büyükse yaz ve çık.'], i: YER('@0:kalan')},
    's2-sure': {c: ['Bekleme var, ama süresi tablodaki gibi değil. Sayıyı elle yazma, yeteneğin kaydından al.'], i: YER('@0:sayıyı')},
    's2-saat': {c: ['Enerjisi yetmeyen oyuncu, boşuna da bekledi. Saati yazan satırı üç sorunun da altına indir.'], i: YER('@0:saati')},
    's2-enerji': {c: ['Bekleme tamam! Ama enerjisi yetmeyen de girdi. Defterdeki enerjiyi, yeteneğin istediğiyle karşılaştır.'], i: YER('@0:defterdeki')},
    's2-sersem': {c: ['İki soru tamam! Sersem oyuncu hâlâ giriyor. Defterinde sersem adlı satır varsa, yaz ve çık.'], i: YER('@0:defterinde')},
    's2-ortak': {c: ['Şifayı kullandın, kalkan da beklemeye girdi. Hepsi aynı saate bakıyor. Satırın sonuna yeteneğin adını ekle.'], i: [DEFT('@0:saate'), ...YER('@0:satırın')]},
    's2-ipucu': {c: ['Kalan süreyle başla. Beklemeden, son kullanıştan beri geçen saniyeyi çıkar. Saatin adı son, alt çizgi, yeteneğin adı.'], i: [['@0:beklemeden', 'fare', '2:bekleme']]},
    's2-ipucu2': {c: ['Üç soru, üç satır. Her biri aynı kalıpta. Hayırsa, ekrana yazdırırken return ile çık. Altına saat, enerji, iş.'], i: YER('@0')},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, duzen: 'esit', c: [
      ['Kalan süreyi bir kutuda hesaplıyorum. Altına üç soru, hepsi yazıp çıkıyor.', null, 0.2], ['Sonra saat, enerji ve en altta iş.', null, 0.2], ['Şifaya iki kez basıyorum. İlki oldu, ikincisi bekliyor!', null, 0.2],
    ], i: [['@0:kalan', 'degistir', 10, 'd = p.getStates();', 'd = p.getStates(),\n    ' + KALAN], ['@0:üç', 'ekle', 12, IC([S1, S2, S3]).join('\n')], ['@1:saat', 'ekle', 15, '\n' + IC([SAAT, ODE]).join('\n')], CAL('@2'), TU('@2:iki', 'H'), TU('@2:ikincisi', 'H')]},
    // ---- 3. Tek tuş fonksiyonu ----
    's3-dogru': {c: ['Üç fonksiyonun yerine bir tane! Kalkana basıyorum.', ['Yarın dördüncü yetenek gelirse, tuşunu da kendisi getirir.', null, 0.3]], i: [KUT, TU('@0:kalkana', 'K'), ['@1:tuşunu', 'fare', '3:kod']]},
    's3-bos': {c: ['Tuşun kodu geldi, ama kimse bakmıyor. Altına, tabloyu gezen bir döngü yaz.'], i: YER('@0:altına')},
    's3-of': {c: ['Döngünün ortasındaki sözcüğü Mappet tanımıyor. Tablonun adlarını gezmek için in yaz.'], i: YER('@0:in')},
    's3-nokta': {c: ['Noktayla yazınca tabloda gerçekten o adı arar. Kutunun içindeki adla aramak için köşeli parantez koy.'], i: YER('@0:köşeli')},
    's3-tekesit': {c: ['Tek eşittir soru sormaz, tablodaki kodu değiştirir. Üç eşittir yaz.'], i: YER('@0')},
    's3-tirnak': {c: ['Gişeye hep aynı sözcük gidiyor. Tırnakları kaldır, kutunun içindeki ad gitsin.'], i: YER('@0:tırnakları')},
    's3-oyuncu': {c: ['Gişe üç şey bekliyor, sen iki tane verdin. Araya oyuncuyu ekle.'], i: YER('@0:araya')},
    's3-harf': {c: ['O alan ekranda göstermek için, içinde harf var. Mappet ise sayı yollar. Kod alanıyla karşılaştır.'], i: [...YER('@0'), ['@0:kod', 'fare', '2:kod']]},
    's3-kodsuz': {c: ['Bütün kaydı bir sayıyla karşılaştırıyorsun. Kaydın içindeki kodu iste.'], i: YER('@0:kaydın')},
    's3-adkod': {c: ['Bu kutuda yalnız bir ad var, içinde kod yok. O adla tabloda ara, kodu oradan al.'], i: YER('@0:adla')},
    's3-uzunluk': {c: ['Bu bir liste değil, sıra sayısı da uzunluğu da yok. Adlarını gezen döngüyü kullan.'], i: YER('@0:adlarını')},
    's3-gise': {c: ['Yetenek çalıştı, ama gişenin yanından geçti. Bekleme de enerji de sorulmadı. İşi doğrudan değil, gişeyle çalıştır.'], i: YER('@0:işi')},
    's3-erken': {c: ['İlk yetenek tutmayınca hemen çıkıyorsun, ötekilere sıra gelmiyor. Tutmadıysa hiçbir şey yapma, döngü sürsün.'], i: YER('@0:tutmadıysa')},
    's3-sormadi': {c: ['Hangi tuşa bassan ilk yetenek çalışıyor. Başına bir soru koy, kodu gelen sayıya eşit mi?'], i: YER('@0:başına')},
    's3-elle': {c: ['Üçü çalışıyor, güzel! Ama tabloya bir dördüncü ekledim, onu görmedi. Adları elle yazma, tabloyu gez.'], i: YER('@0:adları')},
    's3-kullan': {c: ['Doğru yeteneği buldun! Şimdi onu gişeden geçir. Olay, oyuncu ve ad gitsin.'], i: YER('@0:gişeden')},
    's3-genel': {c: ['Tuşa bastım, beklediğimiz yetenek çalışmadı. Tablodaki kod gelen sayıya eşit mi diye sor, eşitse gişeye yolla.'], i: YER('@0:tablodaki')},
    's3-ipucu': {c: ['Tablodaki adları gezen bir döngü yaz. Harfe değil, sayıya bak. R için on dokuz.'], i: [['@0:sayıya', 'fare', '2:kod']]},
    's3-ipucu2': {c: ['Döngünün içi tek satır. O adın kodu gelen sayıya eşitse, gişeyi olay, oyuncu ve adla çağır.'], i: YER('@0:o')},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, duzen: 'esit', c: [
      ['Tablodaki adları geziyorum. Kodu tutanı bulunca gişeye yolluyorum.', null, 0.2], ['Şifa, sonra kalkan. İkisi de aynı fonksiyondan geçti!', null, 0.4],
    ], i: [['@0:tablodaki', 'ekle', 10, IC(BL(DON, '')).join('\n')], ['@0:kodu', 'yaz', 13, IK + ESIT], CAL('@1'), TU('@1:şifa+18', 'H'), TU('@1:kalkan+24', 'K')]},
    // ---- 4. Yetenek bozulursa ----
    's4-dogru': {c: ['Göğe bir şimşek daha!', ['Bozuldu, ama enerjim yerinde. Hatayı oyuncu değil, günlük taşıyor.', null, 0.4]], i: [KUT, BAS('@0', 'bak/0/-40'), TU('@0:şimşek', 'J'), DEFT('@1:enerjim')]},
    's4-bos': {c: ['Gişe kendini henüz korumuyor. Yeteneği çalıştıran satırı try içine al.'], i: YER('@0:yeteneği')},
    's4-catch': {c: ['Denedin, ama bozulursa ne olacağı yazmıyor. Altına catch ile yakalayan bölümü ekle.'], i: YER('@0:altına')},
    's4-simsek': {c: ['Şimşek düzeldi, bravo. Ama yarın başka bir yetenek bozulur. Sen onu bırak, gişenin çalıştıran fonksiyonunu koru.'], i: [...YER('@0:şimşek'), ['@0:çalıştıran', 'fare', '6:calistir']]},
    's4-koru': {c: ['Şimşek yine bütün scripti durdurdu. Yeteneği çalıştıran satırı try içine al, catch ile yakala.'], i: YER('@0:yeteneği')},
    's4-sessiz': {c: ['Şimşek vurdu, ama bedeli geri verildi. Başarılı şimşek hiçbir şey söylemez. Yalnız false dönerse hayır say.'], i: YER('@0:yalnız')},
    's4-ters': {c: ['Soru ters. Vuran şimşek geri ödendi. Sonuç false değilse evet demelisin.'], i: YER('@0:sonuç')},
    's4-hepiade': {c: ['Şimşek vurdu, ama gişe parayı yine geri verdi. Yetenek düzgün çalıştıysa true döndür.'], i: YER('@0:yetenek')},
    's4-vurmadi': {c: ['Zombiye baktım, bastım, bir şey olmadı. Yeteneği hâlâ çalıştırıyor musun? O satır try içinde durmalı.'], i: YER('@0:yeteneği')},
    's4-evet': {c: ['Yetenek patladı, sen yine de çalıştı dedin. Yakalayan bölümün sonunda hayır de.'], i: YER('@0:yakalayan')},
    's4-iade': {c: ['Hata yakalandı, güzel! Sıra bedelde. Gişenin sonunda enerjiyi geri ekle, saati sil.'], i: YER('@0:gişenin')},
    's4-eksi': {c: ['Geri vereceğine bir daha aldın. Bu kez başında eksi olmasın.'], i: [DEFT('@0:bir'), ...YER('@0:başında')]},
    's4-enerji': {c: ['Bekleme silindi, enerji hâlâ eksik. Aldığın kadarını geri ekle.'], i: [DEFT('@0:enerji'), ...YER('@0:aldığın')]},
    's4-bekleme': {c: ['Enerji geri geldi! Ama saat defterde kaldı, oyuncu boşuna bekliyor. O satırı defterden sil.'], i: [DEFT('@0:saat'), ...YER('@0:satırı')]},
    's4-adsiz': {c: ['Günlüğe yazdın, ama hangi yetenek belli değil. Yazının içine adını da ekle.'], i: YER('@0:yazının')},
    's4-gunluk': {c: ['Hata sessizce kayboldu, kimse bilmeyecek. Yakaladığın yerde günlüğe yeteneğin adını yaz.'], i: YER('@0:yakaladığın')},
    's4-hayir': {c: ['Canım doluydu, şifa olmaz dedi. Gişe duymadı, parayı aldı. Yeteneğin söylediğine bak, false ise hayır de.'], i: YER('@0:yeteneğin')},
    's4-ipucu': {c: ['İki kötü son var. Patlarsa catch yakalar. Olmaz derse, yetenek false döndürür. İkisinde de hayır de.'], i: [['@0:olmaz', 'fare', '8:TABLO[ad]']]},
    's4-ipucu2': {c: ['Şimşek vurunca hiçbir şey döndürmez, o da başarıdır. Sonucun false olmadığını sor. Gişenin sonunda saati sil, enerjiyi ekle.'], i: [['@0:sonucun', 'fare', '8:TABLO[ad]']]},
    's4-goster': {gosteri: true, kod: B4, ortam: O4, duzen: 'esit', c: [
      ['Yeteneği deniyorum. Patlarsa yakalıyorum, günlüğe adını yazıyorum, hayır diyorum.', null, 0.2], ['Hayırsa saati siliyor, enerjiyi geri veriyorum. Oyuncuya da söylüyorum.', null, 0.2], ['Göğe bakıp basıyorum. Enerjim yerinde!', null, 0.2],
    ], i: [['@0:deniyorum', 'degistir', 8, 'TABLO[ad].is(c, p);', YAKALA(DENE, [LOG], '').slice(0, -2).map((x, i) => (i ? '    ' + x : x)).join('\n')], ['@0:hayır', 'degistir', 16, 'return true;', '    return false;\n    }'], ['@1:saati', 'degistir', 34, '// buraya geri verme', SIL], ['@1:enerjiyi', 'ekle', 34, '    ' + IADE], ['@1:oyuncuya', 'ekle', 35, '    ' + HABER], CAL('@2'), BAS('@2:göğe+10', 'bak/0/-40'), TU('@2:basıyorum+20', 'J'), DEFT('@2:yerinde')]},
    // ---- 5. Gösterge ----
    's5-dogru': {c: ['Şu satıra bak! Kalkana basıyorum.', ['Griye döndü, geri sayıyor. Üç yeteneği tek döngü çiziyor.', null, 0.6]], i: [KUT, TU('@0:kalkana', 'K'), OY_('@1:griye')]},
    's5-bos': {c: ['Yazı hâlâ boş yollanıyor. Yollamadan önce, tabloyu gezen bir döngüyle içini doldur.'], i: YER('@0:yollamadan')},
    's5-kim': {c: ['Kalan süreyi soran fonksiyon, hangi oyuncunun hangi yeteneği diye iki şey ister. İkisini de ver.'], i: YER('@0:ikisini')},
    's5-nokta': {c: ['Noktayla yazınca tabloda gerçekten o adı arar. Kutunun içindeki adla aramak için köşeli parantez koy.'], i: YER('@0:köşeli')},
    's5-ayri': {c: ['Her yetenek kendi yazısını yolluyor, son gelen ötekileri siliyor. Döngüde biriktir, döngü bitince bir kez yolla.'], i: YER('@0:döngüde')},
    's5-siliyor': {c: ['Tek eşittir, yazıyı her turda baştan yazıyor. Ucuna eklemek için önüne artı koy.'], i: YER('@0:ucuna')},
    's5-harf': {c: ['Oyuncu hangi tuşa basacağını görmeli. Yeteneğin kaydındaki tuş harfini yaz.'], i: YER('@0:kaydındaki')},
    's5-ters': {c: ['Soru ters duruyor, renkler yer değiştirdi. Küçüktür ile büyüktür işaretine bir daha bak.'], i: [OY_('@0:renkler'), ...YER('@0:küçüktür')]},
    's5-yapisik': {c: ['Renk koduyla tuşun arasına boşluk girmiş. Kod, tuşun hemen önünde dursun.'], i: YER('@0:kod')},
    's5-gonder': {c: ['Yazıyı topladın, ama oyuncuya giden satır kalkmış. Döngüden sonra bir kez yolla.'], i: YER('@0:döngüden')},
    's5-yesil': {c: ['Hazır olan tuş yeşil değil. Yeşilin kodu a, tuş da hemen ardından gelsin.'], i: [OY_('@0:hazır'), ...YER('@0:yeşilin')]},
    's5-gri': {c: ['Yeşil tamam! Bekleyen tuş ise gri olmalı, yanında da kalan saniyesi yazmalı.'], i: YER('@0:bekleyen')},
    's5-yedi': {c: ['Bu koyu gri, ekranda zor okunur. Açık grinin kodu yedi.'], i: YER('@0:açık')},
    's5-yukari': {c: ['Aşağı yuvarlayınca sıfır görünür, ama yetenek hâlâ bekler. Yukarı yuvarla.'], i: YER('@0:yukarı')},
    's5-kusur': {c: ['Az kaldı! Saniye uzun bir kesirle yazılıyor. Onu yukarı yuvarla.'], i: YER('@0:onu')},
    's5-bosluk': {c: ['Çok az kaldı! Tuşla saniye yapışmış. Aralarına bir boşluk koy.'], i: YER('@0:aralarına')},
    's5-bicim': {c: ['Bekleyen tuşun yazılışı tutmuyor. Sırası şöyle olsun. Gri kodu, tuş, bir boşluk, saniye.'], i: YER('@0:sırası')},
    's5-kirmizi': {c: ['Gri de yeşil de tamam! Enerjisi yetmeyen tuş kırmızı olsun. Enerjiyi, yeteneğin istediğiyle karşılaştır.'], i: YER('@0:enerjiyi')},
    's5-elle': {c: ['Üçü de doğru, güzel! Ama tabloya bir dördüncü ekledim, görünmedi. Adları elle yazma, tabloyu gez.'], i: YER('@0:adları')},
    's5-ikikez': {c: ['Bekleyen tuş iki kez yazıldı, bir gri, bir renkli. Bekliyorsa yalnız gri olsun, öteki satır yoksa diye başlasın.'], i: YER('@0:öteki')},
    's5-ipucu': {c: ['Tuş dersindeki döngünün aynısı. Her turda kalan süreyi al. Sıfırdan büyükse gri kodu, tuş, bir boşluk, yuvarlanmış saniye.'], i: YER('@0:her')},
    's5-ipucu2': {c: ['Beklemiyorsa enerjiye bak. Yetmiyorsa kırmızı, yetiyorsa yeşil. Hepsini artı eşittirle yazının ucuna ekle.'], i: YER('@0:hepsini')},
    's5-goster': {gosteri: true, kod: B5, ortam: O5, duzen: 'esit', c: [
      ['Tabloyu geziyorum, her turda kaydı ve kalan süreyi alıyorum.', null, 0.2], ['Bekliyorsa gri ve saniye. Değilse, enerjiye göre kırmızı ya da yeşil.', null, 0.2], ['Kalkana basıyorum. Griye döndü, sayıyor!', null, 0.8],
    ], i: [['@0:tabloyu', 'ekle', 11, IC(BL(DON, GY, GK)).join('\n') + '\n'], ['@1:bekliyorsa', 'ekle', 15, '\n' + IK + GRI], ['@1:enerjiye', 'ekle', 17, IK + RENK], ...DCAL('@1!-10'), TU('@2:basıyorum+10', 'K'), OY_('@2:griye'), ...DURDUR('@son-6', C5)]},
    // ---- 6. Beşinci yetenek ----
    's6-dogru': {c: ['Evet! Bir kayıt, bir fonksiyon. Tuş, bekleme, enerji, gösterge ve koruma kendiliğinden gelir.']},
    's6-dort': {c: ['Bu dört yerde yazan bir yetenek adı gördün mü? Hepsi listeyi nereden okuyordu?']},
    's6-hic': {c: ['Gişe ancak tabloda yazanı tanır. Işınlanma orada henüz yok.']},
    's6-ipucu': {c: ['Gişe, tuşlar ve gösterge listeyi tek bir yerden okuyor. Yeni ad nereye yazılırsa hepsi görür?']},
    // ---- 7. İki yetenek ----
    's7-dogru': {c: ['İki kayıt, iki kısa fonksiyon! İtiyorum.', ['Bekleme, enerji ve gösterge için tek satır yazmadın. Çerçeve bunun için var.', null, 0.4]], i: [KUT, TU('@0:itiyorum', 'J'), OY_('@1')]},
    's7-bos': {c: ['Tabloda hâlâ iki yetenek var. Şifanın kaydıyla başla. Kalkanın satırına bak, aynı kalıbı altına yaz.'], i: YER('@0:kalkanın')},
    's7-virgul': {c: ['İki kaydın arasında virgül eksik. Kalkan satırının sonuna koy.'], i: YER('@0:kalkan')},
    's7-cagirdi': {c: ['Parantez koyunca fonksiyon hemen çalışır. Biz onu tabloya koyuyoruz, yalnız adını yaz.'], i: YER('@0')},
    's7-tirnak': {c: ['Tırnak içindeki bir yazıdır, çalıştırılamaz. Fonksiyonun adını tırnaksız yaz.'], i: YER('@0')},
    's7-ic': {c: ['Bekleme ya da enerji yeteneğin içinde de var. Gişe saati az önce yazdı, yetenek hep bekliyor sanır. O kısmı sil.'], i: YER('@0:kısmı')},
    's7-nan': {c: ['Kayıtta enerji yok. Olmayan sayıyla hesap yapılınca enerji NaN olur. Beşinci alanı da ekle.'], i: YER('@0:beşinci')},
    's7-eksik': {c: ['Kayıtta bir alan eksik. Kod, tuş, bekleme, enerji ve iş. Beşi de dursun.'], i: YER('@0')},
    's7-kod': {c: ['Kayıttaki sayı başka bir tuşun. H otuz beş, J otuz altı.'], i: YER('@0')},
    's7-kayit': {c: ['Fonksiyonlar duruyor, ama tabloda şifa yok. Gişe onu tanımıyor. Kalkanın altına kaydını yaz.'], i: YER('@0:kalkanın')},
    's7-sifabos': {c: ['Kayıtlar tamam! Şimdi şifanın içi. Can doluysa false döndür, değilse altı can ekle.'], i: YER('@0:şifanın')},
    's7-sifa': {c: ['Şifa altı can vermeli, sonuç tutmadı. Şimdiki canın üstüne altı ekle, en çok canı aşma.'], i: YER('@0:şimdiki')},
    's7-bedel': {c: ['Şifa otuz enerji ister. Kaydındaki sayıyı düzelt.'], i: YER('@0:kaydındaki')},
    's7-dolu': {c: ['Şifa çalışıyor! Ama canım doluyken de enerji aldı. İlk satırda can doluysa false döndür.'], i: YER('@0:ilk')},
    's7-kendin': {c: ['İttin, ama kendini de uçurdun! Listede sen de varsın. Bu ben miyim diye sor, sensen atla.'], i: [OY_('@0:uçurdun'), ...YER('@0:sor')]},
    's7-kayit2': {c: ['Şifa tamam! İtmenin kaydı eksik. J tuşu, beş saniye, kırk enerji.'], i: YER('@0:itmenin')},
    's7-itbos': {c: ['Şifa tamam! İtmenin içi boş. Dört blok içindekileri topla, her birini senden uzağa savur.'], i: YER('@0:itmenin')},
    's7-ters': {c: ['Zombiler sana doğru geldi! Çıkarma ters. Onun yerinden, senin yerini çıkar.'], i: [OY_('@0:zombiler'), ...YER('@0:onun')]},
    's7-bakis': {c: ['Hepsi baktığın yöne gitti. Arkandaki de senden uzaklaşmalı. Yönü, onun yeriyle senin yerinden bul.'], i: YER('@0:yönü')},
    's7-yutuldu': {c: ['İtme çalışmadı, gişe de hatayı yakalayıp günlüğe yazdı. Aramaya üç yer sayısını, bir de dört bloğu ver.'], i: YER('@0:aramaya')},
    's7-sekiz': {c: ['Şifa sekiz saniye beklemeli. Kaydındaki beklemeyi düzelt.'], i: YER('@0:kaydındaki')},
    's7-bes': {c: ['İtme beş saniyede dolmalı. Kaydındaki beklemeye bak.'], i: YER('@0:kaydındaki')},
    's7-bol': {c: ['Uzaktaki daha hızlı uçuyor. İki farkı da aranızdaki uzaklığa böl, herkes aynı hızla gitsin.'], i: YER('@0:iki')},
    's7-genis': {c: ['Çok uzaktaki de uçtu. Arama dört blokta kalsın.'], i: YER('@0:arama')},
    's7-ipucu': {c: ['Kalkanın sonuna virgül koy, altına aynı kalıpta iki kayıt yaz. Beş alanın hepsi olsun. H otuz beş, J otuz altı.'], i: YER('@0:kalkanın')},
    's7-ipucu2': {c: ['Şifa tek soru, tek ekleme. İtme, isabet dersindeki gibi çevreyi gezer. Aynı kişi mi diye isSame ile sor, kendini atla.'], i: [['@0:itme', 'fare', '3:kalkan']]},
    's7-goster': {gosteri: true, kod: B7, ortam: O7, duzen: 'esit', c: [
      ['İki kayıt, beşer alan.', null, 0.2], ['Şifa, can doluysa olmaz der. Değilse altı ekler.', null, 0.2], ['İtme çevreyi geziyor. Beni atlıyor, ötekileri benden uzağa savuruyor.', null, 0.2], ['Çalıştırıp itiyorum. Uçtular!', null, 0.2],
    ], i: [['@0:iki', 'yaz', 3, ','], ['@0:kayıt', 'ekle', 3, '    ' + TH8 + ',\n    ' + TI], ['@1:şifa', 'yaz', 10, '    ' + TAMSA], ['@1:değilse', 'ekle', 10, '\n' + IC([CANLI, KALP]).join('\n')], ['@2:itme', 'yaz', 18, '    ' + IT[0]], ['@2:çevreyi', 'ekle', 18, IC(IT.slice(1)).join('\n')], ...DCAL('@3'), TU('@3:itiyorum+22', 'J'), OY_('@3:uçtular+10'), ...DURDUR('@son-6', C7)]},
    // ---- 8. Seviye ----
    's8-dogru': {c: ['Dördüncü seviyeyi eklemek, listeye bir sayı yazmak demek! Seviye atlayıp şifaya basıyorum.', ['Daha çok can, daha az enerji. Kod aynı kaldı.', null, 0.4]], i: [KUT, BAS('@0:seviye', 'fonk/seviyeAtlat'), TU('@0:basıyorum+16', 'H'), DEFT('@1:enerji')]},
    's8-bos': {c: ['Fonksiyon hâlâ hep ilk sayıyı veriyor. İlk iş, oyuncunun seviyesini defterinden okumak.'], i: YER('@0:ilk')},
    's8-defter': {c: ['Seviye oyuncunun üstünde değil, defterinde. Araya defteri isteyen parçayı ekle.'], i: [DEFT('@0:defterinde'), ...YER('@0:araya')]},
    's8-alan': {c: ['Noktayla yazınca tabloda alan adlı bir şey arar. Kutunun içindekini aramak için köşeli parantez koy.'], i: YER('@0:köşeli')},
    's8-liste': {c: ['Soru ters. Bu haliyle listeyi olduğu gibi veriyorsun. Liste olmayan aynen dönsün, başına ünlem koy.'], i: YER('@0:liste')},
    's8-max': {c: ['Bu, büyük olanı seçer ve listenin dışına taşar. Bize küçük olan lazım.'], i: YER('@0:bize')},
    's8-ad': {c: ['Defterde bu adla bir satır yok, o yüzden hep birinci seviye çıkıyor. Seviye, alt çizgi, sonra yeteneğin adı.'], i: [DEFT('@0:satır'), ...YER('@0:seviye#2')]},
    's8-kayma': {c: ['Sayılar bir sıra kaymış. Liste sıfırdan sayar. Küçük olanı seç, sonra bir çıkar.'], i: YER('@0:küçük')},
    's8-yok': {c: ['Yeni oyuncunun seviye satırı yok, sıfır geliyor. O zaman seviyeyi bir say.'], i: [DEFT('@0:satırı'), ...YER('@0:zaman')]},
    's8-ilk': {c: ['Birinci seviye yanlış sayıyı aldı. Birinci seviye, listenin sıfırıncı sırasıdır. Seviyeden bir çıkar.'], i: YER('@0:seviyeden')},
    's8-iki': {c: ['Birinci seviye doğru, ikincisi değil. Listenin ortasını da seviyeye göre seç.'], i: YER('@0:listenin')},
    's8-tasma': {c: ['İlk seviyeler tamam! Ama dokuzuncu seviyede liste bitti. Seviye ile listenin uzunluğundan küçük olanı al.'], i: YER('@0:küçük')},
    's8-tek': {c: ['Şifa tamam, ama atılma bozuldu. Onun enerjisi liste değil, tek bir sayı. Liste değilse olduğu gibi geri ver.'], i: YER('@0:liste')},
    's8-ipucu': {c: ['Defterdeki satırın adı seviye, alt çizgi, yeteneğin adı. Boşsa bir say. Değer liste değilse aynen ver.'], i: [DEFT('@0'), ['@0:değer', 'fare', '8:v = TABLO']]},
    's8-ipucu2': {c: ['Kahveciyi hatırla. Seviye ile uzunluktan küçük olanı seç, bir çıkar, o sıradakini ver.'], i: YER('@0:küçük')},
    's8-goster': {gosteri: true, kod: B8, ortam: O8, duzen: 'esit', c: [
      ['Seviyeyi defterden okuyorum, satır yoksa bir.', null, 0.2], ['Liste değilse aynen veriyorum. Listeyse küçük olanı seçip bir çıkarıyorum.', null, 0.2], ['Seviye atlayıp şifaya basıyorum. Altı can geldi, otuz enerji gitti!', null, 0.8],
    ], i: [['@0:defterden', 'degistir', 8, '[alan];', '[alan],\n    ' + V1[1]], ['@1:liste', 'ekle', 10, '    ' + AYNEN + '\n'], ['@1:küçük', 'degistir', 13, 'Array.isArray(v) ? v[0] : v', 'v[Math.min(seviye, v.length) - 1]'], ...DCAL('@1!-10'), BAS('@2:atlayıp+10', 'fonk/seviyeAtlat'), TU('@2:basıyorum+20', 'H'), DEFT('@2:altı+10'), ...DURDUR('@son-6', C8)]},
    's9-dogru': {c: ['Çerçeve artık senin dünyanda. Bundan sonra yeni yetenek, bir çay demleme süresi!'], i: [['@0', 'kutla', 'gorev']]},
  },
  dene: {
    1: [['tasi-ipucu', IPU], ['s1-bekleme', [['tasi', 1, 2]]], ['s1-enerji', [['tasi', 2, 2]]], ['s1-sersem', [['tasi', 3, 2]]], ['s1-iade', [['tasi', 4, 2]]], ['s1-firlat', [['tasi', 5, 1]]], ['s1-can', [['tasi', 6, 1]]], ['s1-dogru', [[1, 1], [2, 1], [3, 1], [4, 1], [5, 2], [6, 2]].map((x) => ['tasi', ...x])]],
    2: [
      ['s2-bos', B2], ['s2-kime', G2([S1.replace('p.', 'c.')])], ['s2-isust', K2(Y, D + ',', KALAN, '', IS, '', S1, S2, S3, '', SAAT, ODE)], ['s2-once', K2(Y, D + ',', KALAN, '', ODE, S1, S2, S3, '', SAAT, IS)], ['s2-cikis', K2(Y, D + ',', KALAN, '', ...[S1, S2, S3].map((x) => x.replace('return ', '')), '', SAAT, ODE, IS)], ['s2-ters', G2([S1, S2.replace('>', '<'), S3])], ['s2-is', K2(...GISE.slice(0, -1))], ['s2-arti', G2(undefined, [SAAT, ODE.replace('-', '')])],
      ['s2-gecen', K2(Y, D + ',', '    kalan = Date.now() - d.getNumber("son_" + ad);', '', S1, S2, S3, '', SAAT, ODE, IS)], ['s2-yazdi', G2(undefined, [SAAT, 'd.setNumber("enerji", -y.enerji);'])],
      ['s2-parantez', K2(Y, D + ',', '    kalan = y.bekleme - Date.now() - d.getNumber("son_" + ad) / 1000;', '', S1, S2, S3, '', SAAT, ODE, IS)], ['s2-bin', K2(Y, D + ',', KALAN.replace(' / 1000', ''), '', S1, S2, S3, '', SAAT, ODE, IS)], ['s2-saatyok', G2(undefined, [ODE])], ['s2-odeme', G2(undefined, [SAAT])], ['s2-bekle', K2(Y, D + ';', '', S1, S3, '', SAAT, ODE, IS)], ['s2-sure', K2(Y, D + ',', KALAN.replace('y.bekleme', '10'), '', S1, S2, S3, '', SAAT, ODE, IS)],
      ['s2-saat', K2(Y, D + ',', KALAN, '', S1, S2, SAAT, '', S3, '', ODE, IS)], ['s2-enerji', G2([S1, S2])], ['s2-sersem', G2([S2, S3])], ['s2-ortak', K2(...GISE.join('\n').replaceAll('"son_" + ad', '"son_ad"').split('\n'))], ['s2-ipucu', IPU], ['s2-ipucu2', IPU],
      ['s2-dogru', K2(Y, D + ',', '    gecen = (Date.now() - d.getNumber("son_" + ad)) / 1000;', '', ...BL('if (d.has("sersem"))', 'p.sendActionBar("§cSersemsin");', 'return;'), '', S2.replace('kalan > 0', 'gecen < y.bekleme').replace('Math.ceil(kalan)', 'Math.ceil(y.bekleme - gecen)'), S3, '', SAAT, ODE, IS)],
    ],
    3: [
      ['s3-bos', B3], ['s3-of', T3(ESIT, DON.replace(' in ', ' of '))], ['s3-nokta', T3(ESIT.replace('TABLO[ad]', 'TABLO.ad'))], ['s3-tekesit', T3(ESIT.replace('===', '='))], ['s3-tirnak', T3(ESIT.replace(', ad)', ', "ad")'))], ['s3-oyuncu', T3(ESIT.replace('c.getSubject(), ', ''))], ['s3-harf', T3(ESIT.replace('.kod', '.tus'))], ['s3-kodsuz', T3(ESIT.replace('].kod', ']'))], ['s3-uzunluk', T3('if (TABLO[i].kod === kod) return kullan(c, c.getSubject(), i);', 'for (var i = 0; i < TABLO.length; i++)')], ['s3-gise', T3('if (TABLO[ad].kod === kod) return TABLO[ad].is(c, c.getSubject());')],
      ['s3-erken', K3(KODU, '', ...BL(DON, ESIT, 'else return;'))], ['s3-adkod', T3(ESIT.replace('TABLO[ad]', 'ad'))], ['s3-sormadi', T3('return kullan(c, c.getSubject(), ad);')], ['s3-elle', K3(KODU, '', ...[[19, 'atil'], [37, 'kalkan'], [35, 'sifa']].map(([k, ad]) => `if (kod === ${k}) kullan(c, c.getSubject(), "${ad}");`))], ['s3-kullan', T3('if (TABLO[ad].kod === kod) return ad;')], ['s3-genel', T3('if (TABLO[ad].kod !== kod) return kullan(c, c.getSubject(), ad);')], ['s3-ipucu', IPU], ['s3-ipucu2', IPU],
      ['s3-dogru', K3('var kod = c.getValue("key"),', '    ad = Object.keys(TABLO).filter(function (x) { return TABLO[x].kod === kod; })[0];', '', 'if (ad) kullan(c, c.getSubject(), ad);')],
    ],
    4: [
      ['s4-bos', B4], ['s4-catch', K4(BL('try', DENE), SON4)], ['s4-simsek', DEG4(C4, 'hedef.damage(8);', 'if (!hedef) return false;\n\n    hedef.damage(8);')], ['s4-koru', K4(['TABLO[ad].is(c, p);', '', 'return true;'], SON4)], ['s4-sessiz', K4(YAKALA(DENE.replace(' !== false', '')), SON4)], ['s4-ters', K4(YAKALA(DENE.replace('!==', '===')), SON4)], ['s4-hepiade', K4(YAKALA('TABLO[ad].is(c, p);'), SON4)], ['s4-vurmadi', K4(YAKALA('return false;'), SON4)],
      ['s4-evet', K4(YAKALA(DENE, [LOG, ''], 'return true;'), SON4)], ['s4-iade', K4(YAKALA(), ['// buraya geri verme'])], ['s4-eksi', K4(YAKALA(), [SIL, IADE.replace('y.', '-y.')])], ['s4-enerji', K4(YAKALA(), [SIL, HABER])], ['s4-bekleme', K4(YAKALA(), [IADE, HABER])], ['s4-adsiz', K4(YAKALA(DENE, ['mappet.getLogger().error("Yetenek bozuk: " + e.message);', '']), SON4)], ['s4-gunluk', K4(YAKALA(DENE, []), SON4)],
      ['s4-hayir', K4([...BL('try', 'TABLO[ad].is(c, p);', '', 'return true;'), ...BL('catch (e)', LOG, '', 'return false;')], SON4)], ['s4-ipucu', IPU], ['s4-ipucu2', IPU],
      ['s4-dogru', K4(['var sonuc;', '', ...BL('try', 'sonuc = TABLO[ad].is(c, p);'), ...BL('catch (e)', 'mappet.getLogger().error(ad + " patladı: " + e.message);', 'sonuc = false;'), '', 'return sonuc !== false;'], [IADE, SIL])],
    ],
    5: [
      ['s5-bos', B5], ['s5-kim', G5(GY, GK.replace('p, ', ''), '', GRI, RENK)], ['s5-nokta', G5(GY.replace('[ad]', '.ad'), GK, '', GRI, RENK)], ['s5-ayri', K5(F('gosterge(p)', 'var enerji = p.getStates().getNumber("enerji");', '', ...BL(DON, GY, GK, '', 'if (kalan > 0) p.sendActionBar("§7" + y.tus + " " + Math.ceil(kalan));', 'else p.sendActionBar((enerji < y.enerji ? "§c" : "§a") + y.tus + " §bEnerji " + enerji);')))], ['s5-siliyor', G5(GY, GK, '', GRI.replace('+=', '='), RENK.replace('+=', '='))], ['s5-harf', G5(GY, GK, '', GRI.replace('y.tus', 'ad'), RENK.replace('y.tus', 'ad'))],
      ['s5-ters', G5(GY, GK, '', GRI, RENK.replace('"§c" : "§a"', '"§a" : "§c"'))], ['s5-yapisik', G5(GY, GK, '', GRI, RENK.replace('"§c" : "§a"', '"§c " : "§a "'))], ['s5-gri', G5('var y = TABLO[ad];', '', RENK.replace('else ', ''))], ['s5-yedi', G5(GY, GK, '', GRI.replace('§7', '§8'), RENK)], ['s5-yukari', G5(GY, GK, '', GRI.replace('ceil', 'floor'), RENK)], ['s5-kusur', G5(GY, GK, '', GRI.replace('Math.ceil(kalan)', 'kalan'), RENK)], ['s5-bosluk', G5(GY, GK, '', GRI.replace('y.tus + " " + ', 'y.tus + '), RENK)], ['s5-bicim', G5(GY, GK, '', GRI.replace('"§7" + y.tus', 'y.tus + "§7"'), RENK)],
      ['s5-gonder', K5(GOS(GY, GK, '', GRI, RENK).filter((x) => x !== '    ' + YOLLA))], ['s5-kirmizi', G5(GY, GK, '', GRI, 'else yazi += "§a" + y.tus + "  ";')], ['s5-elle', K5(GOS5E)], ['s5-yesil', G5(GY, GK, '', GRI, RENK.replace('"§a"', '"§2"'))], ['s5-ikikez', G5(GY, GK, '', GRI, RENK.replace('else ', ''))], ['s5-ipucu', IPU], ['s5-ipucu2', IPU],
      ['s5-dogru', G5('var kalan = kalanSure(p, ad),', '    renk = enerji < TABLO[ad].enerji ? "§c" : "§a";', '', 'if (kalan > 0) renk = "§7";', '', 'yazi += renk + TABLO[ad].tus + (kalan > 0 ? " " + Math.ceil(kalan) : "") + " ";')],
    ],
    6: [['s6-dort', 0], ['s6-hic', 2], ['s6-ipucu', IPU], ['s6-dogru', 1]],
    7: [
      ['s7-bos', B7], ['s7-virgul', DEG4(C7, 'is: kalkan },', 'is: kalkan }')], ['s7-cagirdi', K7([TH8.replace('is: sifa', 'is: sifa()'), TI], SF, IT)], ['s7-tirnak', K7([TH8.replace('is: sifa', 'is: "sifa"'), TI], SF, IT)], ['s7-ic', K7([TH8, TI], [TAMSA.replace(')) return', ') || kalanSure(p, "sifa") > 0) return').replace('(p.getHp() >= p.getMaxHp(', '(p.getHp() >= p.getMaxHp('), '', CANLI, KALP], IT)], ['s7-nan', K7([TH8.replace('  enerji: 30,', ''), TI], SF, IT)],
      ['s7-eksik', K7([TH8.replace(', is: sifa', ''), TI], SF, IT)], ['s7-kod', K7([TH8, TI.replace('kod: 36', 'kod: 35')], SF, IT)], ['s7-kayit', K7([], SF, IT)], ['s7-sifabos', K7([TH8, TI], [''], [''])], ['s7-sifa', K7([TH8, TI], ['p.setHp(p.getMaxHp());'], IT)], ['s7-bedel', K7([TH8.replace('30', '20'), TI], SF, IT)], ['s7-dolu', K7([TH8, TI], [CANLI, KALP], IT)], ['s7-kendin', K7([TH8, TI], SF, [...ARA, ...BL(GEZ, ...VAR, ITTI.replace('if (!v.isSame(p)) ', '')), '', PAT])], ['s7-kayit2', K7([TH8], SF, IT)], ['s7-itbos', K7([TH8, TI], SF, [''])],
      ['s7-ters', K7([TH8, TI], SF, [...ARA, ...BL(GEZ, ...VAR, ITTI.replace('n.x - k.x', 'k.x - n.x').replace('n.z - k.z', 'k.z - n.z'))])], ['s7-bakis', K7([TH8, TI], SF, [...ARA, ...BL(GEZ, 'var v = yakin.get(i);', '', 'if (!v.isSame(p)) v.setMotion(p.getLook().x, 0.4, p.getLook().z);')])], ['s7-yutuldu', K7([TH8, TI], SF, ['var yakin = c.getWorld().getEntities(p, 4);', '', ...IT.slice(3)])], ['s7-sekiz', K7([TH, TI], SF, IT)], ['s7-bes', K7([TH8, TI.replace('bekleme: 5', 'bekleme: 8')], SF, IT)],
      ['s7-bol', K7([TH8, TI], SF, [...ARA, ...BL(GEZ, 'var v = yakin.get(i),', '    n = v.getPosition();', '', 'if (!v.isSame(p)) v.setMotion((n.x - k.x) * 2, 0.4, (n.z - k.z) * 2);')])], ['s7-genis', K7([TH8, TI], SF, [ARA[0], ARA[1].replace('4)', '20)'), '', ...IT.slice(3)])], ['s7-ipucu', IPU], ['s7-ipucu2', IPU],
      ['s7-dogru', K7([TH8, TI], SF, [...ARA, ...BL(GEZ, 'var v = yakin.get(i),', '    n = v.getPosition();', '', 'if (v.isSame(p)) continue;', '', 'v.setMotion(n.x > k.x ? 0.8 : -0.8, 0.4, n.z > k.z ? 0.8 : -0.8);')])],
    ],
    8: [
      ['s8-bos', B8], ['s8-defter', K8(V1[0], V1[1].replace('getStates().', ''), '', AYNEN, '', SIRA)], ['s8-max', K8(...V1, AYNEN, '', SIRA.replace('min', 'max'))], ['s8-ad', K8(V1[0], V1[1].replace('+ ad', '+ alan'), '', AYNEN, '', SIRA)], ['s8-kayma', K8(...V1, AYNEN, '', 'return v[Math.min(seviye, v.length - 1)];')], ['s8-yok', K8(V1[0], V1[1].replace(' || 1', ''), '', AYNEN, '', SIRA)], ['s8-ilk', K8(...V1, AYNEN, '', 'return v[Math.min(seviye, 2)];')], ['s8-iki', K8(...V1, AYNEN, '', 'return v[seviye > 2 ? 2 : 0];')], ['s8-alan', K8(V1[0].replace('[alan]', '.alan'), V1[1], '', AYNEN, '', SIRA)], ['s8-liste', K8(...V1, AYNEN.replace('!', ''), '', SIRA)], ['s8-tasma', K8(...V1, AYNEN, '', 'return v[seviye - 1];')], ['s8-tek', K8(...V1, SIRA)], ['s8-ipucu', IPU], ['s8-ipucu2', IPU],
      ['s8-dogru', K8(...V1, 'if (Array.isArray(v)) v = seviye > v.length ? v[v.length - 1] : v[seviye - 1];', '', 'return v;')],
    ],
  },
}));
