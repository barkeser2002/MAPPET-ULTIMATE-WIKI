// 86. ders: geçiş tablosu. Zinciri tabloya dökmek, beklenmeyeni günlüğe yazmak, beşinci hal, olay işleyen fonksiyon, gözle beyin ayak döngüsü, koşullu geçiş. Gösterilerin örneği: köpek Karabaş. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\bmain\b/g, 'meyn'], [/\bnull\b/g, 'nal'], [/\btypeof\b/g, 'tayp of'], [/\btick/g, 'tik']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], TAB = (ad, l) => [`var ${ad} = {`, ...l.map((x, i) => '    ' + x + (i < l.length - 1 ? ',' : '')), '};'], HZ = ['', '// ---- Hazır parçalar ----', ''];
const SAT = ['sakin:     { gordu: "tetikte" }', 'tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" }', 'kovaliyor: { kayboldu: "donuyor" }', 'donuyor:   { vardi: "sakin", gordu: "tetikte" }'], GEC = (l = SAT) => TAB('GECIS', l);
const GELEN = (...l) => F('main(c)', 'var hal = "sakin",', `    gelen = [${l.map((x) => `"${x}"`).join(', ')}];`, '', 'for (var i = 0; i < gelen.length; i++)', '{', '    hal = olayGeldi(hal, gelen[i]);', '    c.send("§7Olay: §f" + gelen[i] + " §7Yeni hal: §e" + hal);', '}');
// 1: zincir ve tablo
const DAL = (hal, ...l) => [`if (hal === "${hal}")`, '{', ...l.map(([o, y]) => `    if (olay === "${o}") return "${y}";`), '}'], EGER = (l) => ['else ' + l[0], ...l.slice(1)];
const ZINCIR = [...DAL('sakin', ['gordu', 'tetikte']), ...EGER(DAL('tetikte', ['yaklasti', 'kovaliyor'], ['kayboldu', 'sakin'])), ...EGER(DAL('kovaliyor', ['kayboldu', 'donuyor'])), ...EGER(DAL('donuyor', ['vardi', 'sakin'], ['gordu', 'tetikte'])), '', 'return hal;'];
const BAK1 = 'return GECIS[hal][olay] || hal;', K1 = (tablo, ic) => [...tablo, '', ...F('olayGeldi(hal, olay)', ...ic), '', ...GELEN('gordu', 'yaklasti', 'kayboldu', 'vardi')], ILK1 = ['var GECIS = {', '    sakin: { gordu: "tetikte" }', '};'], B1 = K1(ILK1, ZINCIR), C1 = K1(GEC(), [BAK1]);
// 2: beklenmeyen günlüğe
const OKU2 = 'var yeni = GECIS[hal] && GECIS[hal][olay];', VER2 = 'if (yeni) return yeni;', GUN2 = 'mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");', BUL = [OKU2, '', VER2, '', GUN2, '', 'return hal;'];
const K2 = (...ic) => [...GEC(), '', ...F('olayGeldi(hal, olay)', ...ic), '', ...F('main(c)', ...[['sakin', 'gordu'], ['sakin', 'yaklasti'], ['kovaliyor', 'vardi']].map(([h, o]) => `c.send("§e" + olayGeldi("${h}", "${o}"));`))], B2 = K2(BAK1), C2 = K2(...BUL);
// 4: beşinci hal
const SAK4 = 'sakin:     { gordu: "tetikte", gece: "uyuyor" }', UYU4 = 'uyuyor:    { gurultu: "tetikte", sabah: "sakin" }', K4 = (tablo, ic = BUL) => [...GEC(tablo), '', ...F('olayGeldi(hal, olay)', ...ic), '', ...GELEN('gece', 'gurultu', 'kayboldu', 'gece', 'sabah')], B4 = K4(SAT), C4 = K4([SAK4, ...SAT.slice(1), UYU4]);
// 5: olayları işleyen fonksiyon
const GIR = ['sakin:     function (c, g) { g.setName("§7Muhafız"); }', 'tetikte:   function (c, g) { g.setName("§eMuhafız: kim var orada?"); ses(c, g, "block.note.pling", 0.8); }', 'kovaliyor: function (c, g) { g.setName("§cMuhafız: dur!"); ses(c, g, "entity.villager.no", 0.6); }', 'donuyor:   function (c, g) { g.setName("§9Muhafız: kaçtı..."); }'];
const HALOKU = F('halOku(c)', 'return c.getServer().getStates().getString("muhafiz") || "sakin";'), KISI = (ad, tur, x, z, r) => F(ad + '(c)', `var l = c.getWorld().getEntities(${x}, 65, ${z}, ${r});`, '', 'for (var i = 0; i < l.size(); i++)', '{', `    if (l.get(i).getEntityId() === "minecraft:${tur}") return l.get(i);`, '}', '', 'return null;'), MUHAFIZ = KISI('muhafiz', 'villager_golem', 0.5, 6.5, 24);
const SES = F('ses(c, g, ad, perde)', 'var k = g.getPosition();', '', 'c.getWorld().playSound("minecraft:" + ad, k.x, k.y, k.z, 1, perde);'), ESKI5 = ['var eski = halOku(c),', '    yeni = olayGeldi(eski, olay);'], AYNI5 = 'if (yeni === eski) return;', KOY5 = 'c.getServer().getStates().setString("muhafiz", yeni);', HAB5 = 'c.send("§7" + eski + " halinde §f" + olay + "§7: §e" + yeni);', GIR5 = 'if (GIRIS[yeni]) GIRIS[yeni](c, g);';
const OLDU = [...ESKI5, '', AYNI5, '', KOY5, HAB5, '', GIR5], K5 = (...ic) => [...GEC(), '', ...TAB('GIRIS', GIR), '', ...F('olayGeldi(hal, olay)', ...BUL), '', ...F('olayOldu(c, g, olay)', ...ic), '', ...['gordu', 'yaklasti', 'kayboldu', 'vardi'].map((o) => `function ${o}(c) { olayOldu(c, muhafiz(c), "${o}"); }`), '', ...F('main(c)', 'GIRIS[halOku(c)](c, muhafiz(c));'), ...HZ, ...HALOKU, '', ...MUHAFIZ, '', ...SES], B5 = K5(''), C5 = K5(...OLDU);
// 6: döngü
const YER6 = ['var NOBET = { x: 0.5, z: 12.5 },', '    bolge = "uzak";', ''], ADIM6 = ['tetikte:   function (g, p) { bak(g, p.getPosition()); }', 'kovaliyor: function (g, p) { yuru(g, p.getPosition(), 0.16, 1.8); }', 'donuyor:   function (g, p) { yuru(g, NOBET, 0.2, 0); }'];
const SAT6 = ['sakin:     { gordu: "tetikte", yaklasti: "kovaliyor" }', 'tetikte:   { yaklasti: "kovaliyor", kayboldu: "sakin" }', 'kovaliyor: { kayboldu: "donuyor", yaklasti: "kovaliyor" }', 'donuyor:   { vardi: "sakin", gordu: "tetikte", yaklasti: "kovaliyor" }'];
const GOR6 = 'var olay = gozle(g, p, halOku(c));', ISLET6 = 'if (olay) olayOldu(c, g, olay);', IS6 = 'var is = ADIM[halOku(c)];', YAP6 = 'if (is) is(g, p);', KUR6 = 'c.scheduleScript(1, function (c2) { don(c2, g, p); });', DON = [GOR6, '', ISLET6, '', IS6, '', YAP6, '', KUR6], ANA6 = F('main(c)', 'var g = muhafiz(c);', '', 'GIRIS[halOku(c)](c, g);', 'don(c, g, c.getSubject());');
const UZAK = F('uzaklik(a, b)', 'return Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.z - b.z, 2));'), GOZLE = (sart) => ['/** Bölge değiştiyse olayın adını verir, değişmediyse null. 8 ile 10 blok arası karar değiştirmez. */', ...F('gozle(g, p, hal)', 'var u = uzaklik(g.getPosition(), p.getPosition()),', '    eski = bolge;', '', `if (${sart} && uzaklik(g.getPosition(), NOBET) < 0.3) return "vardi";`, '', 'if (u < 4) bolge = "dip";', 'else if (u < 8) bolge = "yakin";', 'else if (u > 10) bolge = "uzak";', '', 'if (bolge === eski) return null;', 'if (bolge === "uzak") return "kayboldu";', 'if (bolge === "dip") return "yaklasti";', '', 'return eski === "uzak" ? "gordu" : null;')];
const YURU = ['/** Hedefe bir adım atar, dur kadar yaklaşınca bekler. */', ...F('yuru(g, hedef, hiz, dur)', 'var k = g.getPosition(),', '    u = uzaklik(k, hedef),', '    adim = Math.min(hiz, u - dur);', '', 'if (adim <= 0) return;', '', 'g.setPosition(k.x + (hedef.x - k.x) / u * adim, k.y, k.z + (hedef.z - k.z) / u * adim);', 'bak(g, hedef);'), '', ...F('bak(g, hedef)', 'var k = g.getPosition(),', '    yon = Math.atan2(k.x - hedef.x, hedef.z - k.z) * 180 / Math.PI;', '', 'g.setRotations(0, yon, yon);')], ALET = (sart) => [...HZ, ...HALOKU, '', ...MUHAFIZ, '', ...SES, '', ...UZAK, '', ...GOZLE(sart), '', ...YURU];
const K6 = (...ic) => [...YER6, ...TAB('ADIM', ADIM6), '', ...GEC(SAT6), '', ...TAB('GIRIS', GIR), '', ...F('don(c, g, p)', ...ic), '', ...ANA6, '', ...F('olayGeldi(hal, olay)', ...BUL), '', ...F('olayOldu(c, g, olay)', ...OLDU), ...ALET('hal === "donuyor"')], B6 = K6(''), C6 = K6(...DON);
// 7: koşullu geçiş
const VUR7 = 'vuruldu: VURULUNCA }', EK7 = (l) => l.map((x) => x.replace(' }', ', ' + VUR7)), LIS7 = 'var VURULUNCA = [{ kosul: canAz, hal: "kaciyor" }, { hal: "kovaliyor" }];', YAZI7 = 'if (typeof yeni === "string") return yeni;', GEZ7 = (sart = '!yeni[i].kosul || yeni[i].kosul(g)', ver = 'yeni[i].hal') => ['for (var i = 0; i < yeni.length; i++)', '{', `    if (${sart}) return ${ver};`, '}'], BUL7 = [YAZI7, '', ...GEZ7(), '', 'return hal;'];
const K7 = (...ic) => [...YER6, ...TAB('ADIM', [...ADIM6, 'kaciyor:   function (g, p) { yuru(g, NOBET, 0.4, 0); }']), '', ...F('canAz(g)', 'return g.getHp() <= 30;'), '', LIS7, '', ...GEC([...EK7(SAT6), 'kaciyor:   { vardi: "sakin", gordu: "kaciyor", yaklasti: "kaciyor", kayboldu: "kaciyor" }']), '', ...F('olayGeldi(hal, olay, g)', OKU2, '', 'if (!yeni)', '{', '    ' + GUN2, '', '    return hal;', '}', '', ...ic), '', ...F('vur(c)', 'var g = muhafiz(c);', '', 'g.damage(25);', 'olayOldu(c, g, "vuruldu");'), '',
  ...TAB('GIRIS', [...GIR, 'kaciyor:   function (c, g) { g.setName("§dMuhafız: yeter!"); }']), '', ...F('don(c, g, p)', ...DON), '', ...ANA6, '', ...F('olayOldu(c, g, olay)', ...OLDU.map((x) => x.replace('(eski, olay)', '(eski, olay, g)'))), ...ALET('(hal === "donuyor" || hal === "kaciyor")')], B7 = K7('return yeni;'), C7 = K7(...BUL7);
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 4: [B4, C4], 5: [B5, C5], 6: [B6, C6], 7: [B7, C7]};
// ---- Gösterilerin örneği: köpek Karabaş ----
const KOP = ['yatiyor: { islik: "bakiyor" }', 'bakiyor: { top: "kosuyor" }', 'kosuyor: { yoruldu: "yatiyor" }'], KTAB = (l = KOP) => TAB('KOPEK', l), KBAK = 'return KOPEK[hal][olay] || hal;';
const KBUL = ['var yeni = KOPEK[hal] && KOPEK[hal][olay];', '', 'if (yeni) return yeni;', '', 'mappet.getLogger().debug(hal + " halinde " + olay + " beklenmiyor");', '', 'return hal;'];
const D1 = (tablo, ...ic) => [...KTAB(tablo), '', ...F('duydu(hal, olay)', ...ic), '', ...F('main(c)', 'var hal = duydu("yatiyor", "islik");', '', 'c.send("§7Islık çaldım: §e" + hal);', 'c.send("§7Top attım: §e" + duydu(hal, "top"));')], KZIN = ['if (hal === "yatiyor" && olay === "islik") return "bakiyor";', 'if (hal === "bakiyor" && olay === "top") return "kosuyor";', 'if (hal === "kosuyor" && olay === "yoruldu") return "yatiyor";', '', 'return hal;'];
const D2 = [...KTAB(), '', ...F('duydu(hal, olay)', KBAK), '', ...F('main(c)', 'c.send("§7Top attım: §e" + duydu("yatiyor", "top"));')];
const KALET = [...F('halOku(c)', 'return c.getServer().getStates().getString("kopek") || "yatiyor";'), '', ...KISI('kopek', 'wolf', 0.5, 4.5, 24)], KKOY = 'c.getServer().getStates().setString("kopek", yeni);';
const D5 = (...ic) => [...TAB('GIRIS', ['yatiyor: function (c, k) { k.setName("§7Karabaş: zzz"); }', 'bakiyor: function (c, k) { c.send("§eHav!"); k.setName("§eKarabaş: hav!"); }', 'kosuyor: function (c, k) { k.setName("§aKarabaş: top!"); }']), '', ...F('oldu(c, k, olay)', ...ic), '', 'function islik(c) { oldu(c, kopek(c), "islik"); }', 'function top(c) { oldu(c, kopek(c), "top"); }', '', ...F('main(c)', 'GIRIS[halOku(c)](c, kopek(c));'), ...HZ, ...KTAB(), '', ...F('duydu(hal, olay)', ...KBUL), '', ...KALET], D5A = D5('var yeni = duydu(halOku(c), olay);', '', KKOY, 'GIRIS[yeni](c, k);');
const D6 = (...ic) => [...KTAB(['yatiyor: { uzaklasti: "kosuyor" }', 'kosuyor: { yetisti: "yatiyor" }']), '', ...TAB('ADIM', ['kosuyor: function (k, p) { yuru(k, p.getPosition()); }']), '', ...F('don(c, k, p)', ...ic, '', IS6, '', 'if (is) is(k, p);', '', 'c.scheduleScript(1, function (c2) { don(c2, k, p); });'), '', ...F('main(c)', 'don(c, kopek(c), c.getSubject());'), ...HZ, ...F('duydu(hal, olay)', ...KBUL), '', ...F('oldu(c, k, olay)', 'var eski = halOku(c),', '    yeni = duydu(eski, olay);', '', 'if (yeni === eski) return;', '', KKOY, 'k.setName(yeni === "kosuyor" ? "§aKarabaş: bekle!" : "§7Karabaş: zzz");'), '', ...KALET, '',
  'var uzakta = false;', '', ...F('gozle(k, p)', 'var a = k.getPosition(),', '    b = p.getPosition(),', '    u = Math.sqrt(Math.pow(a.x - b.x, 2) + Math.pow(a.z - b.z, 2)),', '    once = uzakta;', '', 'if (u > 6) uzakta = true;', 'else if (u < 3.5) uzakta = false;', '', 'if (uzakta === once) return null;', '', 'return uzakta ? "uzaklasti" : "yetisti";'), '', ...F('yuru(k, hedef)', 'var a = k.getPosition(),', '    u = Math.sqrt(Math.pow(a.x - hedef.x, 2) + Math.pow(a.z - hedef.z, 2)),', '    yon = Math.atan2(a.x - hedef.x, hedef.z - a.z) * 180 / Math.PI;', '', 'k.setPosition(a.x + (hedef.x - a.x) / u * 0.6, a.y, a.z + (hedef.z - a.z) / u * 0.6);', 'k.setRotations(0, yon, yon);')];
const SEL6 = 'oldu(c, k, gozle(k, p));', KUTU6 = ['var olay = gozle(k, p);', '', 'if (olay) oldu(c, k, olay);'], D6A = D6(SEL6), D6B = D6(...KUTU6);
const D7 = (...ic) => ['var TOP = [', '    { kosul: yorgun, hal: "yatiyor" },', '    { kosul: dinc, hal: "kosuyor" }', '];', '', ...KTAB([KOP[0], 'bakiyor: { top: TOP }', KOP[2]]), '', ...F('duydu(hal, olay, k)', 'var yeni = KOPEK[hal][olay];', '', ...ic), '', ...F('main(c)', 'var k = kopek(c);', '', 'k.setHp(8);', 'c.send("§7Dinçken: §e" + duydu("bakiyor", "top", k));', 'k.setHp(2);', 'c.send("§7Yorgunken: §e" + duydu("bakiyor", "top", k));'), ...HZ, ...F('yorgun(k)', 'return k.getHp() <= 4;'), '', ...F('dinc(k)', 'return k.getHp() > 4;'), '', ...KALET.slice(5)];
// ---- Dünyalar ----
const D3 = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const KULUBE = [...D3('planks', 2, 64, 8, 4, 65, 9), ['planks', 2, 64, 7], ['planks', 2, 65, 7], ['planks', 4, 64, 7], ['planks', 4, 65, 7], ...D3('brick_block', 1, 66, 7, 5, 66, 9), ...D3('brick_block', 2, 67, 8, 4, 67, 8), ...D3('fence', -7, 64, 10, 7, 64, 10), ['hay_block', -4, 64, 8], ['hay_block', -5, 64, 8], ['hay_block', -5, 65, 8], ['yellow_flower', -2, 64, 6], ['red_flower', -3, 64, 7], ['tallgrass', 6, 64, 6]];
const BAHCE = (o = {}) => ({bloklar: KULUBE, varliklar: [['wolf', 0.5, 4.5, {yaw: 180, ad: 'Karabaş'}], ['chicken', -3.4, 5.4]], ...o});
const NOBET = (z, kontrol, o = {}) => ({dunya: 'nobet', taze: true, defterGoster: true, varliklar: [['villager_golem', 0.5, z, {yaw: 180}]], kontrol, ...o});
const N5 = (o) => NOBET(6.5, [['fonk', 'gordu', 'Gördü'], ['fonk', 'yaklasti', 'Yaklaştı'], ['fonk', 'kayboldu', 'Kayboldu'], ['fonk', 'vardi', 'Vardı']], o), GEZ = [['git', 0.5, 6.5, 'Yaklaş'], ['git', 0.5, 9.5, 'Dibine gir'], ['geri', 0.5, -10.5, 'Kaç']], N6 = (o) => NOBET(12.5, GEZ, o), N7 = (o) => NOBET(12.5, [['fonk', 'vur', 'Muhafıza vur'], ...GEZ], o);
// ---- Tahta ----
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), KUTU = (x, y, boy, ad, r, an, deger, son, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...(son ? {gizle: son} : {}), ...o});
const KAGIT = (x, y, w, baslik, isler, an, okuma, son) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(okuma ? {okuma} : {}), ...(son ? {gizle: son} : {})}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o});
const KIM = (ad, x, z, o) => ({tur: 'villager', ...(ad ? {ad} : {}), x, z, yon: 180, ...o}), GOLEM = (x, z, o) => ({tur: 'villager_golem', x, z, yon: 180, ...o}), KART = (x, y, w, yazi, r, an, son, punto = 76) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi], ...(son ? {son} : {})});
const BOS = D3('air', -14, 64, 0, 14, 74, 24);
/** Metro istasyonu: m duvardaki şeridin rengi; tren yedi blok, x sağ ucu */
const ISTAS = (m, ...ek) => [...BOS, ...D3('quartz_block', -9, 63, 3, 10, 63, 6), ...D3('gravel', -14, 63, 7, 14, 63, 10), ...D3('stonebrick', -14, 64, 11, 14, 70, 11), ...D3('wool', -14, 68, 11, 14, 68, 11, m), ...ek], TREN = (x, m) => [...D3('air', -14, 64, 8, 14, 67, 9), ...D3('concrete', x, 64, 8, x + 6, 64, 9, 15), ...D3('wool', x, 65, 8, x + 6, 66, 9, m), ...[1, 3, 5].map((i) => ['glass', x + i, 66, 8]), ...D3('quartz_block', x, 67, 8, x + 6, 67, 9)], IBAK = [[0, 1, 0.4, 0, 1, 2]];
/** Nöbet yeri: altın plaka, arkasında sur */
const NYER = [...BOS, ...D3('gravel', 0, 63, 2, 0, 63, 11), ...D3('stonebrick', -8, 64, 15, 9, 66, 15), ...[-8, -6, -4, -2, 0, 2, 4, 6, 8].map((x) => ['stonebrick', x, 67, 15]), ['gold_block', 0, 63, 12], ...[-3, 4].flatMap((x) => [['fence', x, 64, 13], ['fence', x, 65, 13], ['glowstone', x, 66, 13]]), ['hay_block', 6, 64, 14], ['hay_block', 7, 64, 14], ['hay_block', 7, 65, 14]];
const EV = [...BOS, ...D3('planks', -2, 64, 9, 4, 66, 12), ...D3('log', -2, 64, 9, -2, 66, 9), ...D3('log', 4, 64, 9, 4, 66, 9), ...D3('air', 1, 64, 9, 1, 65, 9), ['glass', -1, 65, 9], ['glass', 3, 65, 9], ...D3('brick_block', -3, 67, 8, 5, 67, 12)], DAM = [[0, 1, 1, 0, -6, 2]];
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], GOR = (z) => [z, 'fare', 'gorev'], SOH = (z) => [z, 'fare', 'sohbet'], DEFT = (z) => [z, 'fare', 'defter'], OYN = (z) => [z, 'fare', 'oyun'], P = (z, yol) => [z, 'panelbas', yol], CAL = (z) => [z, 'tikla', 'calistir'], /* döngülü kodda tikla sıradaki cümleyi bekletir: fare gider, kod sessizce çalışır */ CALD = (z) => [[z, 'fare', 'calistir'], [z + '+16', 'sohbet']], IPU = [['ipucu']];
const YAK = 'git/0.5/6.5', DIP = 'git/0.5/9.5', KAC = 'geri/0.5/-10.5', VUR = 'fonk/vur', DURDUR = (an, kod) => [[an, 'kod', F('main(c)', '')], [an, 'sohbet'], [an, 'kod', kod]];

export default ders(oku({
  slug: 'gecis-tablosu', no: 86, seviye: 'zor', baslik: 'Geçiş tablosu',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 6, kod: C6, ortam: N6(), duzen: 'oyun', on: 0.9, art: 1.4, c: [
      'Bu muhafız nöbet tutuyor. Yanına yürüyorum. Kim var orada, diyor.',
      ['Dibine giriyorum, peşime takıldı! Geri geri kaçıyorum.', null, 0.6],
      ['Gözden kaybolunca vazgeçti, yerine dönüyor. Bütün bu davranış tek bir tabloda yazıyor.', null, 1.2],
    ], i: [['@0', 'sohbet'], P('@0:yanına', YAK), OYN('@0:kim'), P('@1', DIP), P('@1:geri', KAC), DEFT('@2:kaybolunca'), OYN('@2:yerine'), ['@2:tek', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 7, kod: C7, ortam: NOBET(12.5, [['fonk', 'vur', 'Muhafıza vur'], ['git', 0.5, 2.5, 'Yaklaş']]), duzen: 'oyun', on: 0.5, art: 1.6, c: [
      'Şimdi de ona vuruyorum. Kızdı, üstüme geliyor.',
      ['İyice yaklaştı. İki kez daha vuruyorum. Canı azaldı, bu kez o kaçıyor!', null, 1.8],
    ], i: [['@0', 'sohbet'], P('@0:vuruyorum', VUR), OYN('@0:üstüme'), P('@1:iki', VUR), P('@1:vuruyorum+8', VUR), OYN('@1:canı+12'), ['@1!', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: BAHCE(), duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste kapıya bir hal verdik. Onun tek olayı vardı, düğme. Muhafızda ise çok olay var.',
      'Kuralları tabloya dökecek, eksikleri günlüğe yazdıracak, sonra muhafızı yürüteceğiz. En sonda, canı azalınca kaçacak.',
    ], perde: {gorsel: GIRIS(86, 'Zor', 'Geçiş tablosu', [['Kuralları tabloya dökmek', '@1:tabloya'], ['Eksik geçişi yakalamak', '@1:eksikleri'], ['Muhafızı yürütmek', '@1:yürüteceğiz'], ['Koşullu geçiş', '@1:canı']])}},
    // ---- 1: zincir ve tablo ----
    {ad: 'metro', kisim: 'anlat', bolum: 'Metro haritası', gosteri: true, adim: 1, kod: B1, ortam: BAHCE(), duzen: 'tahta', on: 0.5, art: 1, c: [
      'Metro haritasını düşün. Hangi istasyondan, hangi hatla, nereye gidileceği tek kâğıtta yazar.',
      'Meydandasın, mavi hatta bindin. Haritaya bakarsın, sıradaki istasyon kale.',
      'Yeni bir istasyon açılınca makinistler yeniden eğitilmez. Haritaya bir satır eklenir, o kadar.',
    ], perde: {gorsel: [
      OYUN(230, 60, 850, 610, 'Meydan istasyonu', {gizle: '@1:kale-4', bak: IBAK, ek: [[0, ISTAS(4)], ...[['@1', -12], ['@1+7', -9], ['@1+14', -6], ['@1+21', -3], ['@1:haritaya', 0], ['@1:haritaya+7', 4], ['@1:haritaya+14', 8]].map(([an, x]) => [an, TREN(x, 11)])], canlilar: [KIM('Ada', 1, 5.6, {bit: '@1:bindin', salla: ['@0:nereye']}), {tur: 'pig', x: 4.4, z: 5.4, yon: 150}, {tur: 'chicken', x: -3, z: 5, yon: 200}]}),
      OYUN(230, 60, 850, 610, 'Kale istasyonu', {goster: '@1:kale', gizle: '@2-4', bak: IBAK, ek: [[0, ISTAS(14, ...D3('stonebrick', -7, 64, 6, -6, 67, 6), ...D3('stonebrick', 8, 64, 6, 9, 67, 6), ...TREN(-3, 11))]], canlilar: [KIM('Ada', 1, 6.4, {bas: '@1:kale', yol: [['@1:kale', 1, 6.6], ['@1!', 2.4, 4.6]]}), {tur: 'sheep', x: -3, z: 5.2, yon: 170}]}),
      OYUN(230, 60, 850, 610, 'Pazar istasyonu', {goster: '@2', bak: IBAK, ek: [[0, ISTAS(5, ...D3('planks', -6, 64, 6, -3, 64, 6), ['melon_block', -6, 65, 6], ['pumpkin', -5, 65, 6], ['cake', -4, 65, 6], ['hay_block', 7, 64, 6], ['hay_block', 7, 65, 6])], ...[['@2:satır', -10], ['@2:satır+8', -7], ['@2:satır+16', -3]].map(([an, x]) => [an, TREN(x, 5)])], canlilar: [KIM('Pazarcı', -4, 5.2, {salla: ['@2:açılınca', '@2:satır']}), {tur: 'pig', x: 3.6, z: 5.4, yon: 160}]}),
      KAGIT(1110, 70, 620, 'Metro haritası', [['Meydan + mavi: Kale', '@0:hangi'], ['Kale + sarı: Liman', '@0:hangi#2'], ['Liman + mavi: Meydan', '@0:nereye'], ['Kale + yeşil: Pazar', '@2:satır']], 4, [[1, '@1:haritaya'], [4, '@2:satır']]),
      B(0, 1920, 750, 'Nereden, hangi hatla, nereye', 116, 'sari', 8, '@1'), B(0, 1920, 750, 'Meydan + mavi = Kale', 138, 'mavi', '@1:mavi', '@2'), B(0, 1920, 750, 'Yeni istasyon: bir satır', 130, 'yesil', '@2'),
    ]}},
    {ad: 'ikisoru', kisim: 'anlat', bolum: 'İki soru birden', gosteri: true, adim: 1, kod: B1, ortam: BAHCE(), duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Muhafızın dört olayı var. Gördü, yaklaştı, kayboldu, vardı.',
      'Aynı olay her halde aynı şeyi yapmaz. Tetikteyken kaybolursan sakinleşir. Kovalarken kaybolursan yerine döner.',
      'O yüzden hep iki şey birden sorulur. Hangi haldeyim, ne oldu?',
    ], perde: {gorsel: [
      OYUN(230, 60, 850, 610, 'Nöbet yeri', {bak: [[0, 0.5, 1.2, 0, 3]], ek: [[0, NYER]], canlilar: [GOLEM(0.5, 12, {yol: [['@1:kovalarken', 0.5, 12], ['@1:kaybolursan#2', 1.6, 8.6], ['@1:yerine', 1.6, 8.6], ['@2:hangi', 0.5, 12]], unlem: '@1:tetikteyken'}),
        {tur: 'player', x: -2.4, z: 6, yon: 0, bit: '@1', yol: [[0, -5, 5], ['@0:gördü', -2.6, 6], ['@0:yaklaştı', -1.2, 8], ['@0:kayboldu', -6, 5]]}, {tur: 'player', x: -1.6, z: 7, yon: 0, bas: '@1:tetikteyken', bit: '@1:kaybolursan+14', yol: [['@1:tetikteyken', -1.6, 7], ['@1:kaybolursan', -1.6, 7], ['@1:kaybolursan+14', -6, 5]]}, {tur: 'player', x: 2.4, z: 6, yon: 0, bas: '@1:kovalarken', bit: '@1:kaybolursan#2+14', yol: [['@1:kovalarken', 2.4, 6.6], ['@1:kaybolursan#2', 3, 5], ['@1:kaybolursan#2+14', 7, 3.4]]}]}),
      KUTU(1120, 220, 270, 'hal', 'sari', 4, [[8, 'sakin'], ['@1:tetikteyken', 'tetikte'], ['@1:sakinleşir', 'sakin'], ['@1:kovalarken', 'kovaliyor'], ['@1:döner', 'donuyor']]), KUTU(1440, 220, 270, 'olay', 'mavi', 4, [['@0:gördü', 'gordu'], ['@0:yaklaştı', 'yaklasti'], ['@0:kayboldu', 'kayboldu'], ['@0:vardı', 'vardi'], ['@1:tetikteyken', '?'], ['@1:kaybolursan', 'kayboldu'], ['@1:kovalarken', '?'], ['@1:kaybolursan#2', 'kayboldu']]),
      B(0, 1920, 750, 'Dört hal, dört olay', 160, 'mavi', 8, '@1'), B(0, 1920, 750, 'Aynı olay, iki ayrı yer', 144, 'pembe', '@1', '@1:tetikteyken'), B(0, 1920, 750, 'Tetikteyken: sakinleşir', 130, 'yesil', '@1:tetikteyken', '@1:kovalarken'), B(0, 1920, 750, 'Kovalarken: yerine döner', 130, 'turuncu', '@1:kovalarken', '@2'), B(0, 1920, 750, 'Hangi haldeyim? Ne oldu?', 130, 'sari', '@2'),
    ]}},
    {ad: 'canli1', kisim: 'anlat', gosteri: true, adim: 1, kod: D1([KOP[0]], ...KZIN), ortam: BAHCE(), duzen: 'esit', on: 0.4, art: 0.9, c: [
      'Bu köpek Karabaş. Islık çalınca bakar, top atınca koşar, yorulunca yatar. Üç kural, üç soru satırı.',
      ['Aynı kuralları tabloya yazıyorum. Dışta hal, içte olay, karşısında yeni hal.', null, 0.2],
      ['Artık sorulara gerek yok. Siliyorum, yerine tek satır yazıyorum.', null, 0.2],
      ['Bu halin satırına git, bu olaya bak. Karşılığı yoksa eski hal kalsın.', null, 0.2],
      ['Çalıştırıyorum. Islıkta baktı, topta koştu. Bütün kurallar tek bakışta okunuyor.', null, 0.3],
    ], i: [OYN('@0:köpek'), ['@0:ıslık', 'fare', '7:islik'], ['@0:top', 'fare', '8:top'], ['@0:yorulunca', 'fare', '9:yoruldu'], ['@1:aynı', 'yaz', 2, ','], ['@1:aynı', 'ekle', 2, `    ${KOP[1]},\n    ${KOP[2]}`], ['@1:dışta', 'fare', '2:yatiyor'], ['@1:içte', 'fare', '2:islik'], ['@1:karşısında', 'fare', '2:bakiyor'],
      ['@2:siliyorum', 'sec', 9, 13], ['@2:siliyorum+22', 'kod', D1(KOP, '')], ['@2:tek', 'yaz', 9, '    ' + KBAK], ['@3:bu', 'fare', '9:return'], ['@3:halin', 'etiket', '9:[hal]', 'kutunun içindeki ad', 'mavi', '@3:karşılığı'], ['@3:olaya', 'fare', '9:olay'], ['@3:karşılığı', 'fare', '9:|| hal'], ['@3:karşılığı', 'etiket', '9:|| hal', 'yoksa eskisi', 'yesil', '@3!'], CAL('@4'), SOH('@4:ıslıkta'), ['@4:bütün', 'odak', [2, 3, 4]]]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Muhafızın zinciri daha uzun. Bütün geçişlerini tabloya taşı, ilkini ben yazdım.',
      'Sonra zinciri sil, fonksiyon tabloya baksın. Karşılığı yoksa eski hal kalsın.',
    ], i: [['@0:zinciri', 'fare', '7:sakin'], ['@0:bütün', 'fare', '13:yaklasti'], ['@0:ilkini', 'fare', '2:gordu'], ['@0:ilkini', 'isaret', '2:sakin: { gordu: "tetikte" }'], ['@1:fonksiyon', 'fare', '5:olayGeldi']]},
    // ---- 2: beklenmeyeni yazdır ----
    {ad: 'bekci', bolum: 'Çatıdaki inek', gosteri: true, adim: 2, kod: B2, ortam: BAHCE(), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Gece bekçisi çatıda bir inek gördü. Elindeki kâğıtta inek yazmıyor. Omuz silkti, geçip gitti.',
      'Sabah kimsenin haberi yok. Bizim tablomuz da böyle, sessizce eski hali veriyor.',
      'İyi bekçi nöbet defterine yazar. Sabah bakar, karar verirsin. Önemsiz mi, yoksa kâğıtta bir satır mı eksik?',
    ], perde: {gorsel: [
      OYUN(230, 60, 850, 610, 'Gece 03:00', {gizle: '@1-4', saat: 16500, bak: DAM, ek: [[0, EV]], canlilar: [{tur: 'cow', x: 2.4, z: 9.4, y: 68, yon: 150}, KIM('Bekçi', -2, 6, {yol: [[0, -6, 6], ['@0:gördü', -0.6, 6.4], ['@0:omuz', -0.6, 6.4], ['@0!', 6.4, 5.4]], unlem: '@0:inek', salla: ['@0:omuz', '@0:omuz+10']})]}),
      OYUN(230, 60, 850, 610, 'Sabah 08:00', {goster: '@1-4', saat: 2000, bak: DAM, ek: [[0, EV]], canlilar: [{tur: 'cow', x: 2.4, z: 9.4, y: 68, yon: 200}, KIM('Ada', -1.6, 6.4, {yon: 160, salla: ['@1:kimsenin'], unlem: '@2:bakar'}), KIM('Efe', 3.4, 6, {yon: 200, salla: ['@1:haberi']})]}),
      KAGIT(1110, 70, 620, 'Bekçinin kâğıdı', [['Hırsız: bağır', 6], ['Yangın: su getir', 6], ['Kapı açık: kapat', 6]], 4, null, '@2-4'), B(1110, 650, 560, 'inek: ???', 112, 'pembe', '@0:elindeki', '@2-4'),
      KAGIT(1110, 70, 620, 'Nöbet defteri', [['03:00 çatıda inek', '@2:defterine'], ['Beklenmiyor', '@2:defterine+14'], ['Önemsiz mi?', '@2:önemsiz'], ['Satır mı eksik?', '@2:kâğıtta']], '@2', [[1, '@2:defterine'], [2, '@2:defterine+14'], [3, '@2:önemsiz'], [4, '@2:kâğıtta']]),
      B(0, 1920, 750, 'Kâğıtta yok: geç git', 142, 'turuncu', '@0:omuz', '@1'), B(0, 1920, 750, 'Kimsenin haberi yok', 144, 'pembe', '@1', '@2'), B(0, 1920, 750, 'Bilmiyorsan deftere yaz', 130, 'yesil', '@2'),
    ]}},
    {ad: 'canli2', gosteri: true, adim: 2, kod: D2, ortam: BAHCE(), duzen: 'esit', on: 0.4, art: 1, c: [
      'Karabaş yatarken top atıyorum. Kalkmadı. Tabloda satır mı eksik, böyle mi olsun istedim, belli değil.',
      ['Satırı bölüyorum. Bulduysan ver ve çık. Bulamadıysan aşağı inersin, orada günlüğe yazarsın.', null, 0.2],
      ['Yeniden atıyorum. Hal yine aynı, ama bu kez izi var. Bunu oyunda yalnız Loglar panelinde görürsün, oyuncular görmez.', null, 0.3],
    ], i: [CAL('@0:atıyorum'), SOH('@0:kalkmadı'), ['@1:satırı', 'degistir', 9, KBAK, KBUL[0]], ['@1:bulduysan', 'ekle', 9, '\n    ' + KBUL[2]], ['@1:aşağı', 'ekle', 11, '\n' + IC(KBUL.slice(4)).join('\n')], CAL('@2'), SOH('@2:izi'), ['@2:izi', 'isaret', 'sohbet', '@2!']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Muhafız beklemediği bir olayla karşılaşınca, hangi halde ne olduğunu günlüğe yazsın.',
      'Eski hal yine kalsın. Tabloda olan geçişler günlüğe hiç düşmesin.',
    ], i: [['@0:muhafız', 'fare', '10:GECIS'], ['@0:muhafız', 'isaret', '10:' + BAK1], GOR('@0:hangi'), ['@1:tabloda', 'fare', '2:gordu']]},
    // ---- 3: kaç yer değişir ----
    {ad: 'soru', bolum: 'Kaç yer değişir?', soru: 3, duzen: 'soru', c: ['Muhafıza beşinci bir hal geliyor, uyuyor. Eski zincirde bunun için bütün dalları gezerdin. Peki tabloluyken kaç yer değişir?']},
    // ---- 4: beşinci hal ----
    {ad: 'ray', bolum: 'Beşinci hal', gosteri: true, adim: 4, kod: B4, ortam: BAHCE(), duzen: 'tahta', on: 0.5, art: 1, c: [
      'Yeni istasyona iki türlü ray gerekir. Biri oraya götürür, öteki oradan çıkarır.',
      'Gideni unutursan oraya kimse varamaz. Çıkanı unutursan, varan bir daha dönemez!',
      'Götüren olay, eski halin satırına yazılır. Çıkaran olaylar, yeni halin kendi satırına.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1740, 640, 'Mama istasyonu', {bak: [[0, 1, 0.6, 0, 1, 2]], ek: [[0, ISTAS(1, ['cake', 5, 64, 6], ['hay_block', -6, 64, 6])], ...[['@0:oraya', -13], ['@0:oraya+7', -8], ['@0:oraya+14', -3], ['@0:çıkarır', 2], ['@0:çıkarır+7', 7]].map(([an, x]) => [an, TREN(x, 1)]), ['@1', D3('air', -14, 64, 8, 14, 67, 9)], ...[['@2', -9], ['@2+8', -3]].map(([an, x]) => [an, TREN(x, 1)])],
        canlilar: [{tur: 'wolf', ad: 'Karabaş', x: 1.4, z: 6, yon: 180, bas: '@0:oraya+18', bit: '@1', yol: [['@0:oraya+18', 1.4, 6.6], ['@0:öteki', 3, 5]]}, {tur: 'wolf', ad: 'Karabaş', x: 1.4, z: 5.2, yon: 180, bas: '@1:çıkanı', unlem: '@1:dönemez'}]}),
      B(90, 1740, 720, 'Giden ray ve çıkan ray', 120, 'mavi', 6, '@1'), B(90, 1740, 720, 'Giden yok: hep boş', 120, 'pembe', '@1', '@1:çıkanı'), B(90, 1740, 720, 'Çıkan yok: takılı kalır', 120, 'pembe', '@1:çıkanı', '@2'),
      KART(90, 730, 850, 'bakiyor: { mama: "yiyor" }', 'yesil', '@2:götüren', undefined, 46), B(90, 850, 860, 'eski satır: götürür', 78, 'yesil', '@2:eski'), KART(980, 730, 850, 'yiyor: { doydu: "yatiyor" }', 'turuncu', '@2:çıkaran', undefined, 46), B(980, 850, 860, 'yeni satır: çıkarır', 78, 'turuncu', '@2:yeni'),
    ]}},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Muhafız gece olunca uyusun. Gürültüde kalkıp tetikte olsun, sabah olunca sakinleşsin.',
      'Yalnız tabloya dokun. Götüren olay eski satıra, çıkaranlar yeni satıra.',
    ], i: [['@0:gece', 'fare', '2:sakin'], ['@0:gürültüde', 'fare', 'gorev'], ['@1:tabloya', 'fare', '1:GECIS'], ['@1:eski', 'fare', '2:gordu'], ['@1:yeni', 'fare', '5:donuyor'], ['@1:yeni', 'isaret', '5:' + SAT[3]]]},
    // ---- 5: olayları işleyen fonksiyon ----
    {ad: 'canli5', bolum: 'Ne olduğunu söyle', gosteri: true, adim: 5, kod: D5A, ortam: BAHCE({taze: true, defterGoster: true, kontrol: [['fonk', 'islik', 'Islık çal'], ['fonk', 'top', 'Top at']]}), duzen: 'esit', on: 0.5, art: 0.7, c: [
      'Karabaş’a artık ne yapacağını söylemiyorum. Yalnız olanı söylüyorum, ıslık çaldım. Nereye geçeceğine tablo karar verdi, giriş işi de havlattı.',
      ['Bir daha çalıyorum, bir daha. Hali değişmedi, ama her seferinde yeniden havlıyor!', null, 0.2],
    ], i: [['@0:olanı', 'fare', '7:olay'], P('@0:çaldım', 'fonk/islik'), ['@0:nereye', 'fare', '9:duydu'], DEFT('@0:karar'), ['@0:giriş', 'fare', '3:bakiyor'], OYN('@0:havlattı'), P('@1', 'fonk/islik'), P('@1:bir#2', 'fonk/islik'), DEFT('@1:hali'), SOH('@1:her')]},
    {ad: 'canli5b', gosteri: true, adim: 5, kod: D5A, ortam: BAHCE({taze: true, defterGoster: true, sira: 2, kontrol: [['fonk', 'islik', 'Islık çal'], ['fonk', 'top', 'Top at']]}), duzen: 'esit', on: 0.3, art: 0.9, c: [
      ['Eski hali de bir kutuya alıyorum. Yenisi onunla aynıysa, hiçbir şey olmamış demektir. Çık.', null, 0.2],
      ['Şimdi üst üste çalıyorum. Bir kez havladı, gerisini umursamıyor.', null, 0.4],
    ], i: [['@0:eski', 'degistir', 9, 'var yeni = duydu(halOku(c), olay);', 'var eski = halOku(c),\n        yeni = duydu(eski, olay);'], ['@0:aynıysa', 'ekle', 10, '\n    ' + AYNI5], P('@1:üst', 'fonk/islik'), P('@1:üste', 'fonk/islik'), P('@1:çalıyorum', 'fonk/islik'), SOH('@1:bir'), ['@1:gerisini', 'kutla', 'oyun']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Muhafızın giriş işleri hazır, olayları işleyen fonksiyon ise boş. Eski hali oku, tablodan yenisini al, aynıysa çık.',
      'Değiştiyse sunucu defterine yaz, sohbete haber ver, giriş işini çalıştır. Sonra düğmelere sırayla bas, muhafızın adını izle.',
    ], i: [['@0:giriş', 'fare', '8:GIRIS'], ['@0:olayları', 'fare', '26:olayOldu'], ['@0:olayları', 'isaret', '26:function olayOldu(c, g, olay)'], DEFT('@1:sunucu'), GOR('@1:sohbete'), ['@1:düğmelere', 'fare', 'panel:fonk/gordu']]},
    // ---- 6: döngü ----
    {ad: 'govde', bolum: 'Göz, beyin, ayak', gosteri: true, adim: 6, kod: B6, ortam: N6(), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Şimdi olayları düğme değil, oyunun kendisi üretecek. Üç parça var, her turda sırayla çalışıyorlar.',
      'Göz bakar. Bir şey değiştiyse söyler, değişmediyse susar. Beyin tabloya bakıp hali değiştirir. Ayak da o halin işini yapar.',
      'Kovalıyorsa yürür, dönüyorsa nöbet yerine gider. Sakinken iş yok, durur.',
    ], perde: {gorsel: [
      OYUN(230, 60, 850, 610, 'Nöbet yeri', {bak: [[0, 0.5, 1.2, 0, 3]], ek: [[0, NYER]], canlilar: [GOLEM(0.5, 12, {unlem: '@1:göz', yol: [['@1:ayak', 0.5, 12], ['@2', 0.5, 11], ['@2:yürür', 2.4, 8], ['@2:dönüyorsa', 2.4, 8], ['@2:sakinken', 0.5, 12]]}), {tur: 'player', x: 3, z: 5.4, yon: 20, bit: '@2:dönüyorsa', yol: [[0, 6, 4], ['@0:üç', 3, 6]]}]}),
      KAGIT(1110, 70, 620, 'Her turda, sırayla', [['Göz: ne değişti?', '@0:üç'], ['Beyin: hangi hal?', '@0:her'], ['Ayak: iş ne?', '@0:sırayla']], '@0:üç', [[1, '@1:göz'], [2, '@1:beyin'], [3, '@1:ayak'], [1, '@2'], [2, '@2:yürür'], [3, '@2:nöbet']]),
      B(0, 1920, 750, 'Düğme yok, oyun var', 140, 'mavi', 8, '@1'), ...[['Göz, kodda: gozle', 'mavi', '@1', '@1:beyin', 116], ['Beyin, kodda: olayOldu', 'sari', '@1:beyin', '@1:ayak', 100], ['Ayak, kodda: ADIM', 'yesil', '@1:ayak', '@2', 116]].map(([ad, r, an, son, punto]) => B(0, 1920, 760, ad, punto, r, an, son, {kod: true})), B(0, 1920, 750, 'Her halin kendi işi', 160, 'yesil', '@2', '@2:sakinken'), B(0, 1920, 750, 'Sakinken işi yok, durur', 130, 'sari', '@2:sakinken'),
    ]}},
    {ad: 'olu', gosteri: true, adim: 6, kod: B6, ortam: N6(), duzen: 'tahta', on: 0.4, art: 1, c: [
      'Gözün iki sınırı var. Sekiz bloktan yakına gelince görür, on bloktan uzağa çıkınca kaybeder.',
      'Tek sınır olsaydı, tam çizgide kıpırdanan oyuncu saniyede defalarca görünür, kaybolurdu.',
      'Kalorifer de böyledir. On dokuzda yanar, yirmi birde söner. Aradaki boşluğa ölü bölge denir.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1740, 690, 'Yandan bakış', {gizle: '@2-4', bak: [[0, 2.5, -0.6, 0, 20, 5.4]], ek: [[0, [...BOS, ...D3('wool', 0, 63, 5, 0, 63, 11, 4), ...D3('wool', -2, 63, 5, -2, 63, 11, 14)]], ['@1', D3('grass', -2, 63, 5, -2, 63, 11)]], sohbet: Array.from({length: 7}, (_, i) => [`@1:kıpırdanan+${i * 11}`, i % 2 ? '§9kayboldu' : '§egordu']), canlilar: [GOLEM(8.5, 8, {yon: 90, unlem: '@0:görür'}),
        {tur: 'player', x: -6, z: 8, yon: -90, bit: '@1', yol: [[0, -6, 8], ['@0:sekiz', -1.4, 8], ['@0:görür', 2, 8], ['@0:on', 2, 8], ['@0:kaybeder', -4.6, 8]]}, {tur: 'player', x: 0.5, z: 8, yon: -90, bas: '@1', yol: [['@1:kıpırdanan-10', 0.4, 8], ...Array.from({length: 8}, (_, i) => [`@1:kıpırdanan+${i * 11}`, i % 2 ? -0.5 : 1.3, 8])]}]}),
      B(90, 1740, 790, 'Sarı 8: görür', 130, 'sari', 8, '@0:on'), B(90, 1740, 790, 'Kırmızı 10: kaybeder', 130, 'pembe', '@0:on', '@1'), B(90, 1740, 790, 'Tek çizgi olsaydı: titrer', 130, 'pembe', '@1', '@2-4'),
      OYUN(230, 60, 850, 610, 'Oda', {goster: '@2', bak: [[0, 1, 1.4, 0, 6]], ek: [[0, [...BOS, ...D3('planks', -6, 63, 3, 8, 63, 9), ...D3('brick_block', -6, 64, 10, 8, 69, 10), ...D3('furnace', 0, 64, 9, 1, 65, 9), ...D3('bookshelf', -4, 64, 9, -3, 65, 9)]], ['@2:yanar', D3('lit_furnace', 0, 64, 9, 1, 65, 9)], ['@2:söner', D3('furnace', 0, 64, 9, 1, 65, 9)]], parcacik: [['@2:yanar', 'flame', 1, 65.4, 8.8, 24, 0.4, 0.02], ['@2:söner', 'smoke', 1, 66.2, 8.8, 26, 0.4, 0.03]], canlilar: [KIM('Ada', 3.6, 6.4, {yon: 200, salla: ['@2:yanar']}), {tur: 'pig', x: -2.4, z: 6.4, yon: 160}]}),
      KUTU(1200, 220, 380, 'derece', 'turuncu', '@2', [['@2+4', '20'], ['@2:on', '19'], ['@2:yanar', '20'], ['@2:yirmi', '21'], ['@2:söner', '20']]), B(0, 1920, 750, 'Kalorifer 19: yanar', 150, 'turuncu', '@2:on', '@2:yirmi'), B(0, 1920, 750, 'Kalorifer 21: söner', 150, 'mavi', '@2:yirmi', '@2:aradaki'), B(0, 1920, 750, 'Aradaki boşluk: ölü bölge', 130, 'yesil', '@2:aradaki'),
    ]}},
    {ad: 'canli6', gosteri: true, adim: 6, kod: D6A, ortam: BAHCE({taze: true, kontrol: [['geri', 0.5, -9.5, 'Geri çekil'], ['git', 0.5, 0.5, 'Geri dön']]}), duzen: 'esit', on: 0.4, art: 1.3, c: [
      'Karabaş’ın da gözü, beyni, ayağı var. Ben uzaklaşınca peşimden koşacak.',
      ['Başlatıyorum. Günlüğe bak, sel gibi akıyor! Hem de hiçbir şey olmadığı halde.', null, 0.7],
    ], i: [['@0:gözü', 'fare', '12:gozle'], ['@0:beyni', 'fare', '12:oldu'], ['@0:ayağı', 'fare', '14:ADIM'], ...CALD('@1:başlatıyorum'), SOH('@1:günlüğe+8'), ['@1:sel', 'isaret', 'sohbet', '@1!'], ...DURDUR('@1!+16', D6A)]},
    {ad: 'dokun', gosteri: true, adim: 6, kod: D6A, ortam: BAHCE({taze: true, kontrol: [['geri', 0.5, -9.5, 'Geri çekil'], ['git', 0.5, 0.5, 'Geri dön']]}), duzen: 'kod', c: ['Göz çoğu zaman boş döner, çünkü bir şey değişmemiştir. O boşluğu beyne yollayan satır hangisi? Üstüne dokun.'],
      dokun: {dogru: ['12:' + SEL6], yakin: ['14:' + IS6, '16:if (is) is(k, p);', '18:c.scheduleScript(1, function'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'canli6b', gosteri: true, adim: 6, kod: D6A, ortam: BAHCE({taze: true, sira: 2, kontrol: [['geri', 0.5, -9.5, 'Geri çekil'], ['git', 0.5, 0.5, 'Geri dön']]}), duzen: 'esit', on: 0.3, art: 1.2, c: [
      ['Olayı bir kutuya alıyorum. Doluysa beyne gidiyor, boşsa hiç gitmiyor.', null, 0.2],
      ['Şimdi çalıştırıp geri çekiliyorum.', null, 0.2],
      ['Peşimden koştu, yetişti, yattı! Günlük de tertemiz.', null, 0.8],
    ], i: [['@0:olayı', 'degistir', 12, SEL6, KUTU6[0]], ['@0:doluysa', 'ekle', 12, '\n    ' + KUTU6[2]], ...CALD('@1:çalıştırıp'), P('@1:çekiliyorum+12', 'geri/0.5/-9.5'), OYN('@2'), ['@2:yattı', 'kutla', 'oyun'], SOH('@2:günlük'), ...DURDUR('@2!+20', D6B)]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende, muhafızın döngüsünü yaz. Göze sor. Olay varsa işlet. O anki halin işi varsa yaptır. En sonda döngüyü yeniden kur.',
      'Hali, olaydan sonra bir daha oku. Çünkü az önce değişmiş olabilir.',
    ], i: [['@0:muhafızın', 'fare', '24:don'], ['@0:muhafızın', 'isaret', '24:function don(c, g, p)'], ['@0:işi', 'fare', '4:ADIM'], GOR('@0:döngüyü')]},
    // ---- 7: koşullu geçiş ----
    {ad: 'semsiye', bolum: 'Zor hali: koşullu geçiş', gosteri: true, adim: 7, kod: B7, ortam: N7(), duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Muhafıza vurdular. Canı yerindeyse kovalasın, azsa kaçsın. Olay aynı, sonuç farklı.',
      'Evden çıkarken sen de böyle seçersin. Yağmur mu var? Şemsiye. Yoksa şapka.',
      'Liste yukarıdan aşağı okunur, ilk tutan kazanır. Koşulu olmayan satır, yoksa şu demektir. O en sona yazılır.',
    ], perde: {gorsel: [
      OYUN(230, 60, 850, 610, 'Nöbet yeri', {gizle: '@1-4', bak: [[0, 0.5, 1.2, 0, 3]], ek: [[0, NYER]], parcacik: [['@0:vurdular', 'crit', 0.5, 66, 9.4, 30, 0.6, 0.2]], canlilar: [GOLEM(0.5, 10, {yol: [['@0:canı', 0.5, 10], ['@0:kovalasın', 1.8, 7], ['@0:azsa', 1.8, 7], ['@0:olay', 0.5, 13]]}), {tur: 'player', x: 1.6, z: 7.4, yon: 20, el: 'iron_sword', salla: ['@0:vurdular'], yol: [['@0:canı', 1.6, 7.6], ['@0:kovalasın', 4.6, 4.6]]}]}),
      OYUN(230, 60, 850, 610, 'Evin önü', {goster: '@1-4', gizle: '@1:yoksa-4', yagmur: true, bak: [[0, 1, 1.4, 0, 3]], ek: [[0, EV], ['@1:şemsiye', [...D3('wool', 0, 66, 6, 2, 66, 6, 14), ...D3('wool', 1, 66, 5, 1, 66, 7, 14), ['wool', 1, 67, 6, 14]]]], canlilar: [KIM('Ada', 1.5, 6.5, {salla: ['@1:yağmur', '@1:şemsiye']})]}),
      OYUN(230, 60, 850, 610, 'Evin önü', {goster: '@1:yoksa-4', bak: [[0, 1, 1.4, 0, 3]], ek: [[0, EV], ['@1:şapka', [['hay_block', 1, 66, 6]]]], canlilar: [KIM('Ada', 1.5, 6.5, {salla: ['@1:şapka']}), {tur: 'chicken', x: 4, z: 6, yon: 150}]}),
      KUTU(1200, 220, 380, 'can', 'pembe', 4, [[8, '100'], ['@0:vurdular+6', '75'], ['@0:azsa', '25']], '@1-4'),
      KAGIT(1110, 70, 620, 'Kapıdaki liste', [['Yağmur: şemsiye', '@1'], ['Kar: bot', '@1'], ['Yoksa: şapka', '@1']], '@1-4', [[1, '@1:yağmur'], [3, '@1:yoksa'], [1, '@2'], [2, '@2:aşağı'], [3, '@2:okunur'], [1, '@2:ilk'], [3, '@2:koşulu']]),
      B(0, 1920, 750, 'Muhafıza vurdular', 160, 'sari', 8, '@0:canı'), B(0, 1920, 750, 'Canı yerindeyse: kovalar', 130, 'mavi', '@0:canı', '@0:azsa'), B(0, 1920, 750, 'Canı azaldıysa: kaçar', 136, 'pembe', '@0:azsa', '@0:olay'), B(0, 1920, 750, 'Aynı olay, iki sonuç', 152, 'sari', '@0:olay', '@1'), B(0, 1920, 750, 'Yağmur var mı, yok mu?', 130, 'mavi', '@1', '@2'), B(0, 1920, 750, 'Sırayla: ilk tutan kazanır', 114, 'yesil', '@2', '@2:koşulu'), B(0, 1920, 750, 'Koşulsuz satır en sona', 130, 'turuncu', '@2:koşulu'),
    ]}},
    {ad: 'canli7', gosteri: true, adim: 7, kod: D7('return yeni;'), ortam: BAHCE({kontrol: []}), duzen: 'esit', on: 0.4, art: 1, c: [
      'Karabaş’ın topu da artık bir liste. Yorgunsa yatar, dinçse koşar. Ama fonksiyon listenin kendisini verdi, hal yerine bu yazıldı!',
      ['Hücre yazıysa hemen ver. Listeyse satırları gez, koşulu çağır, tutan ilk satırın halini ver.', null, 0.2],
      ['Dinçken koştu, yorgunken yattı. Senin listende bir de koşulsuz satır var, onu unutma.', null, 0.3],
    ], i: [['@0:topu', 'fare', '8:TOP'], ['@0:yorgunsa', 'fare', '2:yorgun'], ['@0:dinçse', 'fare', '3:dinc'], CAL('@0:fonksiyon'), SOH('@0:hal'), ['@0:hal', 'isaret', 'sohbet', '@0!'], ['@1:hücre', 'degistir', 16, 'return yeni;', YAZI7], ['@1:listeyse', 'ekle', 16, '\n    for (var i = 0; i < yeni.length; i++)\n    {'], ['@1:koşulu', 'ekle', 19, '        if (yeni[i].kosul(k)) return yeni[i].hal;\n    }'], CAL('@2'), SOH('@2:koştu'), ['@2:yattı', 'kutla', 'sohbet'], ['@2:koşulsuz', 'fare', '3:kosul']]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Muhafızın fonksiyonu da iki türlü hücreyi anlasın. Yazıysa onu, listeyse tutan ilk satırın halini versin.',
      'Koşulu olmayan satır da tutmuş sayılır. Hiçbiri tutmazsa eski hal kalsın.',
    ], i: [['@0:fonksiyonu', 'fare', '26:olayGeldi'], ['@0:listeyse', 'fare', '16:VURULUNCA'], ['@0:tutan', 'fare', '37:yeni'], ['@0:tutan', 'isaret', '37:return yeni;'], ['@1:koşulu', 'fare', '16:{ hal']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kod: C7, ortam: N7(), duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Hal ve olay birlikte sorulur, kural tabloda yazar.',
      'Beklenmeyen olay günlüğe düşer.',
      'Hal değişmediyse giriş işi de yok.',
      'Göz, yalnız bir şey değişince konuşur.',
      'Koşul da tabloda durur, ilk tutan kazanır.',
    ], perde: {gorsel: OZET([['Kural kodda değil, tabloda', '@0:kural'], ['Beklenmeyeni günlüğe yaz', '@1'], ['Hal aynıysa çık', '@2'], ['Olay, bir şey değişince doğar', '@3'], ['Koşullu geçiş: ilk tutan kazanır', '@4']], 66)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Muhafızın kendi kararını kendi veriyor, eline sağlık! Ama bir zayıf yeri var. Dönerken önüne duvar örülürse sonsuza kadar döner. Sıradaki derste her hale bir süre koyacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos', hicsohbet: 's1-zincir', eksik: 's1-zincir'},
      durum: [
        ...['tetikte', 'kovaliyor', 'donuyor'].map((h) => ({hata: true, kod: `\\}\\s*\\n\\s*${h}\\s*:`, ad: 's1-virgul', yer: `~${h}:`, yazi: `${h} satırından bir önceki satırın sonuna virgül koy.`})), {hata: true, kod: '"\\s+(?:kayboldu|gordu|vardi|yaklasti)\\s*:', ad: 's1-icvirgul', yer: '~var GECIS', yazi: 'Aynı satırdaki iki olayın arasına da virgül: { yaklasti: "kovaliyor", kayboldu: "sakin" }'},
        {neden: 'satırları da olmalı', yok: 'GECIS\\s*[\\[.]', ad: 's1-bos', yer: '~function olayGeldi'}, {hata: null, kod: 'GECIS\\.hal|\\]\\.olay|\\[hal\\.', ad: 's1-nokta', yer: '~return GECIS', yazi: 'Kutunun içindeki adla bakmak için köşeli parantez: GECIS[hal][olay]'}, {hata: null, kod: '\\["(?:hal|olay)"\\]', ad: 's1-tirnak', yer: '~["', yazi: 'Tırnaksız yaz: GECIS[hal][olay]'}, {hata: null, kod: 'GECIS\\[olay\\]', ad: 's1-ters', yer: '~GECIS[olay]', yazi: 'Dışta hal, içte olay var: GECIS[hal][olay]'}, {hata: null, kod: ':\\s*(?:sakin|tetikte|kovaliyor|donuyor)\\s*[,}]', ad: 's1-deger', yer: '~var GECIS', yazi: 'Tablodaki hal adları yazıdır, tırnak ister: "kovaliyor"'},
        ...['tetikte', 'kovaliyor', 'donuyor'].map((h) => ({hata: null, kod: 'GECIS\\[hal\\]', yok: `[\\s"]${h}"?\\s*:`, ad: 's1-satir', yer: '~var GECIS', yazi: `Tabloda ${h} satırı yok.`, iyi: true})), {neden: '^(\\S+) halinde \\S+ olunca \\S+ beklenir, gelen: (?:\\1|undefined)(?:\\n|$)', ad: 's1-cikis', yer: '~var GECIS', iyi: true}, {neden: '^\\S+ halinde \\S+ olunca', ad: 's1-hedef', yer: '~var GECIS'},
        {neden: '^sakin halinde vardi olayının', ad: 's1-veya', yer: '~GECIS[hal]', iyi: true}, {neden: 'olayGeldi içinde hâlâ', kod: 'GECIS\\[hal\\]', ad: 's1-kalan', yer: '~if (', iyi: true}, {neden: '.', ad: 's1-zincir', yer: '~function olayGeldi', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-bos', eksik: 's2-yok'},
      durum: [
        {kod: '\\{\\s*return GECIS\\[hal\\]\\[olay\\] \\|\\| hal;\\s*\\}', ad: 's2-bos', yer: '~return GECIS'}, {hata: null, kod: '\\bc\\.send\\([^\\n]*beklenm', ad: 's2-send', yer: '~beklenm', yazi: 'Günlüğe yaz: mappet.getLogger().debug(...)'}, {hata: true, kod: 'mappet\\.(?:debug|log|info)|getLogger(?!\\s*\\()|\\bLogger\\.', ad: 's2-logger', yer: '~ogger', yazi: 'Günlüğü Mappet\'ten iste, sonra yaz: mappet.getLogger().debug(...)'}, {hata: true, kod: 'mappet\\.(?:debug|log|info)', ad: 's2-logger', yer: '~mappet.'},
        {kod: 'return hal;[\\s\\S]*(?:debug|info|warning|error)\\(', yok: '\\{[^{}]*return hal;[^{}]*\\}[^{}]*(?:debug|info|warning|error)\\(', neden: 'Günlükte bir satır beklenir', ad: 's2-altta', yer: '~getLogger'}, {neden: 'Günlük satırında halin', kod: '\\(\\s*"[^"]*\\bhal\\b[^"]*"\\s*\\)', ad: 's2-tirnak', yer: '~getLogger'}, {neden: 'Günlük satırında halin', ad: 's2-adsiz', yer: '~getLogger', iyi: true},
        {neden: 'Tabloda olan geçiş de günlüğe', ad: 's2-ust', yer: '~getLogger', iyi: true}, {neden: 'Tablodaki geçiş çalışmıyor', ad: 's2-bulunan', yer: '~var yeni'}, {neden: 'Eski hal geri gelmeliydi, gelen: undefined', kod: 'getLogger', ad: 's2-donmedi', yer: '~getLogger', iyi: true}, {neden: 'Günlükte bir satır beklenir', ad: 's2-yok', yer: '~function olayGeldi', iyi: true},
      ],
    },
    3: {soru: ['s3-dogru', 's3-iki', 's3-hic'], ipucu: ['s3-ipucu']},
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos', eksik: 's4-bos'},
      durum: [
        {hata: true, kod: '\\}\\s*\\n\\s*"?uyuyor"?\\s*:', ad: 's4-virgul', yer: '~uyuyor:', yazi: 'Bir üstteki satırın sonuna virgül koy.'}, {hata: true, kod: '"\\s+(?:gece|sabah|gurultu)\\s*:', ad: 's4-icvirgul', yer: '~var GECIS', yazi: 'Aynı satırdaki iki olayın arasına virgül: gordu: "tetikte", gece: "uyuyor"'}, {hata: null, kod: ':\\s*(?:uyuyor|sakin|tetikte)\\s*[,}]', ad: 's4-deger', yer: '~var GECIS', yazi: 'Hal adları tırnak ister: "uyuyor"'}, {hata: null, kod: 'g[üu]r[üu]lt[üu]\\s*"?\\s*:', yok: 'gurultu\\s*"?\\s*:', ad: 's4-turkce', yer: '~ültü', yazi: 'Olayın adı kodda böyle: gurultu'},
        {yok: 'uyuyor|gece\\s*"?\\s*:', ad: 's4-bos', yer: '~sakin:'}, {neden: 'uyuyor yazısı tablonun dışında|uyuyor satırı yok', kod: 'return "uyuyor"', ad: 's4-kodda', yer: '~return "uyuyor"'}, {neden: 'uyuyor yazısı tablonun dışında', ad: 's4-kodda', yer: '~if ('}, {kod: 'uyuyor"?\\s*:\\s*\\{[^}]*gece\\s*:', ad: 's4-yer', yer: '~gece:'}, {neden: '^sakin halinde gece', kod: 'uyuyor"?\\s*:\\s*\\{', ad: 's4-giris', yer: '~gordu: "tetikte"', iyi: true}, {neden: 'uyuyor satırı yok', ad: 's4-satir', yer: '~donuyor:', iyi: true}, {neden: 'Gelen: sakin ve tetikte', ad: 's4-ters', yer: '~uyuyor:'}, {neden: '^uyuyor halinde gurultu', ad: 's4-yarim', yer: '~uyuyor:', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos', hicsohbet: 's5-eksik', eksik: 's5-eksik'},
      durum: [
        {kod: 'olayOldu\\(c, g, olay\\)\\s*\\{\\s*\\}', ad: 's5-bos', yer: '~function olayOldu'}, {hata: null, kod: '\\bg\\.getStates', ad: 's5-golem', yer: '~g.getStates', yazi: 'Defter sunucuda: c.getServer().getStates()'}, {hata: null, kod: 'GIRIS\\.(?:yeni|eski)', ad: 's5-nokta', yer: '~GIRIS.', yazi: 'Kutudaki adla bakmak için köşeli parantez: GIRIS[yeni]'}, {hata: null, kod: 'GIRIS\\[yeni\\]\\((?!\\s*c\\s*,\\s*g\\s*\\))', ad: 's5-eline', yer: '~GIRIS[yeni](', yazi: 'İşin eline olayı ve golemi ver: GIRIS[yeni](c, g)'}, {hata: null, kod: 'olayGeldi\\(\\s*olay', ad: 's5-sira', yer: '~olayGeldi(olay', yazi: 'Sıra: hal, sonra olay. olayGeldi(eski, olay)'},
        {hata: null, kod: 'if *\\( *(?:yeni|eski) *= *(?:yeni|eski) *\\)', ad: 's5-esit', yer: '~if (yeni = ', yazi: 'Karşılaştırmak için üç eşittir: yeni === eski'}, {hata: null, kod: 'if *\\( *(?:yeni *!==? *eski|eski *!==? *yeni) *\\) *(?:\\{\\s*)?return', ad: 's5-ters', yer: '~!=', yazi: 'Aynıysa çıkılır: if (yeni === eski) return;'}, {kod: 'setString\\([\\s\\S]*eski = halOku', yok: 'eski = halOku[\\s\\S]*setString\\(', ad: 's5-gec', yer: '~halOku(c)'}, {kod: 'getSubject\\(\\)\\.getStates', ad: 's5-oyuncu', yer: '~getSubject'}, {kod: 'setString\\(\\s*"(?!muhafiz")', ad: 's5-ad', yer: '~setString'},
        {neden: '^gordu olayından', yok: 'olayOldu\\(c, g, olay\\)\\s*\\{[\\s\\S]*setString', ad: 's5-defter', yer: '~function olayOldu', iyi: true}, {neden: 'giriş işi çalışmadı', kod: 'GIRIS\\[eski\\]', ad: 's5-eski', yer: '~GIRIS[eski'}, {neden: 'giriş işi çalışmadı', kod: 'GIRIS\\[yeni\\] *;', ad: 's5-cagir', yer: '~GIRIS[yeni]'}, {neden: 'giriş işi çalışmadı', ad: 's5-giris', yer: '~setString', iyi: true}, {neden: 'Geçiş sohbete yazılmadı', ad: 's5-haber', yer: '~setString', iyi: true}, {neden: 'ses yeniden çaldı', ad: 's5-tekrar', yer: '~olayGeldi(', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos', hicsohbet: 's6-eksik', eksik: 's6-eksik'},
      durum: [
        {kod: 'don\\(c, g, p\\)\\s*\\{\\s*\\}', ad: 's6-bos', yer: '~function don'}, {hata: null, kod: 'scheduleScript\\([^,\\n]*, *don\\(', ad: 's6-hemen', yer: '~scheduleScript', yazi: 'Sonraya bırakmak için sar: function (c2) { don(c2, g, p); }'}, {hata: null, kod: 'scheduleScript\\([^,\\n]*, *don *\\)|\\{ *don\\( *c2? *\\)', ad: 's6-bilgisiz', yer: '~scheduleScript', yazi: 'Golemi ve oyuncuyu da ver: don(c2, g, p)'}, {hata: null, kod: 'ADIM\\.(?:hal|is|olay)', ad: 's6-nokta', yer: '~ADIM.', yazi: 'Köşeli parantezle bak: ADIM[halOku(c)]'},
        {hata: null, kod: 'ADIM\\[[^\\]\\n]*\\]\\(', yok: 'if *\\( *ADIM\\[', ad: 's6-sakin', yer: '~ADIM[', yazi: 'Sakin halin işi yok. Kutuya al, varsa çağır: if (is) is(g, p);'}, {hata: null, kod: '\\bis\\((?!\\s*g\\s*,\\s*p\\s*\\))', ad: 's6-eline', yer: '~is(', yazi: 'İş iki şey bekliyor: is(g, p)'}, {hata: null, kod: 'var is = ADIM\\[', yok: 'if *\\(\\s*is\\b|is *&&|typeof is', ad: 's6-sakin', yer: '~is(', yazi: 'Sakin halin işi yok. Varsa çağır: if (is) is(g, p);'}, {kod: '\\) *is *;', ad: 's6-cagir', yer: '~is;'},
        {neden: 'Hiçbir şey olmadığı halde', ad: 's6-null', yer: '~olayOldu(', iyi: true}, {yok: 'don\\(c, g, p\\)\\s*\\{[\\s\\S]*scheduleScript', ad: 's6-tektur', yer: '~function main', iyi: true}, {kod: 'gozle\\(\\s*g\\s*,\\s*p\\s*\\)', ad: 's6-gozhal', yer: '~gozle(g, p)', yazi: 'Göz hali de bilmek ister: gozle(g, p, halOku(c))'}, {kod: 'scheduleScript\\(\\s*(?:[2-9]|\\d\\d+)\\s*,', ad: 's6-sure', yer: '~scheduleScript', iyi: true}, {neden: '^6 blok', ad: 's6-beyin', yer: '~function don', iyi: true}, {neden: 'yeterince ayrılmadı', ad: 's6-ayak', yer: '~scheduleScript', iyi: true},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-bos', hicsohbet: 's7-eksik', eksik: 's7-eksik'},
      durum: [
        {kod: 'return hal;\\s*\\}\\s*return yeni;\\s*\\}', yok: 'typeof|isArray|yeni\\[', ad: 's7-bos', yer: '~return yeni;'}, {hata: null, kod: 'typeof yeni *[!=]==? *(?:string|"(?!string")[^"]*")', ad: 's7-tirnak', yer: '~typeof', yazi: 'Tür adı küçük harfle, tırnak içinde: "string"'}, {kod: 'return yeni\\[i\\] *;', ad: 's7-hal', yer: '~return yeni[i]', yazi: 'Satırın tamamı değil, içindeki hal: yeni[i].hal'}, {kod: 'return yeni\\[0\\]', ad: 's7-ilk', yer: '~yeni[0]'}, {hata: null, kod: '\\.kosul\\(\\s*\\)', ad: 's7-eline', yer: '~kosul()', yazi: 'Koşul goleme bakar: yeni[i].kosul(g)'},
        {kod: '\\.kosul\\b', yok: '\\.kosul\\(', ad: 's7-cagirmadi', yer: '~.kosul'}, {hata: null, kod: '\\.kosul\\(', yok: '![\\w\\[\\]]*\\.kosul\\b|\\.kosul (?:&&|===|==|\\?)|typeof \\w+(?:\\[i\\])?\\.kosul', ad: 's7-kosulsuz', yer: '~.kosul(', yazi: 'İkinci satırın koşulu yok. Yoksa da tutmuş say: !yeni[i].kosul || ...'}, {kod: 'return yeni\\[i\\]\\.hal;\\s*(?:else\\s+)?return hal;', ad: 's7-erken', yer: '~return yeni[i].hal'},
        {hata: null, kod: 'yeni\\[i\\]|yeni\\.', yok: 'typeof|isArray', ad: 's7-yazi', yer: '~for (', iyi: true}, {neden: 'gelen: liste ya da boş', yok: 'yeni\\[|yeni\\.', ad: 's7-liste', yer: '~typeof', iyi: true},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Gözden ne gelirse gelsin beyne gidiyor, boş gelse bile. Arada bir soru eksik.'], i: [['@0:arada', 'etiket', '12:gozle(k, p)', 'olay var mı?', 'yesil']]},
    'dokun-yakin': {c: ['Orası sağlam. Göze bakan, cevabını da hemen beyne yollayan satır daha yukarıda.'], i: [['@0:göze', 'odak', [12]]]},
    'dokun-uzak': {c: ['Orası değil. Döngünün ilk satırına bak, gözün cevabı nereye gidiyor?'], i: [['@0:döngünün', 'odak', [12]]]},
    // ---- 1. Zincir ve tablo ----
    's1-dogru': {c: ['Zincir bitti, tablo kaldı! Muhafızın bütün davranışını dört satırda okuyorsun.'], i: [KUT, ['@0:bütün', 'fare', '2:sakin'], SOH('@0:okuyorsun')]},
    's1-bos': {c: ['Zincir hâlâ yerinde. Tabloya tetikte satırını ekleyerek başla.'], i: [['@0:zincir', 'fare', '11:tetikte'], ['@0:tabloya', 'isaret', '2:sakin: { gordu: "tetikte" }']]},
    's1-virgul': {c: ['Tabloda iki satırın arası virgülsüz kalmış. Bir üstteki satırın sonuna virgül koy.'], i: YER('@0')},
    's1-icvirgul': {c: ['Bir halin iki olayı varsa, onların arasına da virgül girer.'], i: YER('@0')},
    's1-nokta': {c: ['Noktayla yazınca tabloda gerçekten o adda bir satır arar. Kutunun içindeki ad için köşeli parantez koy.'], i: YER('@0:köşeli')},
    's1-tirnak': {c: ['Tırnak koyunca kutuyu değil, o sözcüğün kendisini arıyor. Tırnakları kaldır.'], i: YER('@0:tırnakları')},
    's1-ters': {c: ['Tabloya ters girdin. Dışarıda hal var, içeride olay. Haritada da bulunduğun istasyondan başlarsın.'], i: YER('@0')},
    's1-deger': {c: ['Tablodaki yeni haller birer yazı, tırnak ister. Yoksa Mappet onları kutu sanıyor.'], i: YER('@0')},
    's1-satir': {c: ['Fonksiyon tabloya bakıyor, güzel. Ama tabloda bir hal eksik. Zincirdeki her hal kendi satırını istiyor.'], i: YER('@0:tabloda')},
    's1-cikis': {c: ['Çok yaklaştın, bir geçiş eksik kalmış. Kırmızı yazıdaki halin satırına, o olayı da ekle.'], i: [GOR('@0:kırmızı'), ...YER('@0:satırına')]},
    's1-hedef': {c: ['Bir geçiş yanlış yere götürüyor. Kırmızı yazıya bak. Hangi halden, hangi olayla, nereye?'], i: [GOR('@0:kırmızı'), ...YER('@0:hangi')]},
    's1-veya': {c: ['Tablo tamam! Ama karşılığı olmayan bir olay gelince elinde hiçbir şey kalmıyor. Yoksa eski hal kalsın, diye ekle.'], i: YER('@0:eski')},
    's1-kalan': {c: ['Tablo çalışıyor, ama eski soruların bir kısmı duruyor. Onları sil, yalnız tabloya bakan satır kalsın.'], i: YER('@0:eski')},
    's1-zincir': {c: ['Cevabı hâlâ zincir veriyor. Tabloyu tamamla, sonra bütün soruları sil, yerine tabloya bakan tek satır yaz.'], i: YER('@0:zincir')},
    's1-ipucu': {c: ['Zincirdeki her hal, tabloda bir satır. Altındaki her soru, o satırda bir olay. Tetikte ile dönüyor ikişer olaylı.'], i: [['@0:altındaki', 'fare', '13:yaklasti']]},
    's1-ipucu2': {c: ['Fonksiyonda tek satır yeter. Tabloda hali bul, onun içinde olayı bul, yoksa eski hali ver.'], i: [['@0:fonksiyonda', 'fare', '5:olayGeldi']]},
    's1-goster': {gosteri: true, kod: B1, ortam: BAHCE(), duzen: 'esit', c: [
      ['Zincirin her halini tabloda bir satıra çeviriyorum.', null, 0.2], ['Zinciri siliyorum, yerine tek satır. Bu hal, bu olay, yoksa eskisi.', null, 0.2], ['Çalıştırıyorum. Dört olay, dört yeni hal!', null, 0.3],
    ], i: [['@0:her', 'yaz', 2, ','], ['@0:her', 'ekle', 2, SAT.slice(1).map((x, i) => '    ' + x + (i < 2 ? ',' : '')).join('\n')], ['@1:siliyorum', 'sec', 10, 29], ['@1:siliyorum+22', 'kod', K1(['var GECIS = {', '    sakin: { gordu: "tetikte" },', ...GEC().slice(2)], [''])], ['@1:tek', 'yaz', 10, '    ' + BAK1], CAL('@2'), SOH('@2:dört')]},
    // ---- 2. Beklenmeyen ----
    's2-dogru': {c: ['Eksik geçiş artık iz bırakıyor. Günlükte iki satır var, ikisi de tabloda olmayan olaylar.'], i: [KUT, ['@0:günlükte', 'isaret', 'sohbet']]},
    's2-bos': {c: ['Fonksiyon hâlâ sessizce geçiyor. Tek satırı böl, bulduğun yeni hali bir kutuya koyarak başla.'], i: [['@0:tek', 'isaret', '10:' + BAK1]]},
    's2-send': {c: ['Bu satır oyunculara değil, sana. Sohbete yollama, Mappet’in günlüğüne yaz.'], i: YER('@0:günlüğüne')},
    's2-logger': {c: ['Günlüğe giden yolda bir durak eksik. Mappet’ten günlüğü iste, parantezini de koy, yazıyı ona ver.'], i: YER('@0')},
    's2-altta': {c: ['Günlük satırı, eski hali verip çıkan satırın altında kalmış. Oraya hiç inilmiyor. Yukarı al.'], i: YER('@0')},
    's2-tirnak': {c: ['Günlükte hal ve olay sözcüklerinin kendisi yazıyor. Onları tırnaktan çıkar, artıyla bağla.'], i: [SOH('@0'), ...YER('@0:onları')]},
    's2-adsiz': {c: ['Günlüğe düştü, güzel! Ama hangi halde ne oldu, belli değil. İkisinin de adını yazıya ekle.'], i: [SOH('@0'), ...YER('@0:ikisinin')]},
    's2-ust': {c: ['Beklenen geçişler de günlüğe düşüyor. Yeni hal bulunduysa, günlük satırına gelmeden ver ve çık.'], i: YER('@0:günlük')},
    's2-bulunan': {c: ['Tabloda olan geçişler artık çalışmıyor. Yeni hali buldun, ama vermedin. Bulunduysa onu ver.'], i: YER('@0:yeni')},
    's2-donmedi': {c: ['Günlük tamam! Ama sonunda eski hal geri gelmiyor, muhafız halsiz kalıyor. En alta onu veren satırı koy.'], i: YER('@0:alta')},
    's2-yok': {c: ['Bu yolun günlüğe uğraması gerek. Yeni hal bulunamadıysa, eski hali vermeden bir satır yaz.'], i: YER('@0')},
    's2-ipucu': {c: ['Üç adım. Yeni hali kutuya al. Doluysa ver ve çık. Boşsa günlüğe yaz, eski hali ver.'], i: [['@0:yeni', 'fare', '10:GECIS']]},
    's2-ipucu2': {c: ['Günlüğü Mappet verir, sen de ona yazdırırsın. Yazının içinde hal, halinde sözcüğü, olay ve beklenmiyor olsun.'], i: [GOR('@0:yazının')]},
    's2-goster': {gosteri: true, kod: B2, ortam: BAHCE(), duzen: 'esit', c: [
      ['Yeni hali bir kutuya alıyorum. Doluysa verip çıkıyorum.', null, 0.2], ['Buraya inen, tabloda yok demektir. Günlüğe yazıyorum, eski hali veriyorum.', null, 0.2], ['Çalıştırıyorum. İki eksik geçiş, iki satır!', null, 0.3],
    ], i: [['@0:yeni', 'degistir', 10, BAK1, OKU2], ['@0:doluysa', 'ekle', 10, '\n    ' + VER2], ['@1:günlüğe', 'ekle', 12, '\n    ' + GUN2 + '\n\n    return hal;'], CAL('@2'), SOH('@2:iki')]},
    // ---- 3. Kaç yer değişir ----
    's3-dogru': {c: ['Evet, yalnız tablo! Fonksiyon hal adı bilmez, haritaya bakar. Kural değişmedi, yalnız harita büyüdü.']},
    's3-iki': {c: ['Fonksiyonun içinde bir hal adı yazıyor mu? Yazmıyor, o yalnız tabloya bakar. O zaman onu değiştirmeye gerek var mı?']},
    's3-hic': {c: ['Haritada olmayan bir istasyona tren gitmez. Yeni hale nasıl girileceğini, nasıl çıkılacağını bir yere yazman gerek.']},
    's3-ipucu': {c: ['Metroyu hatırla. Yeni istasyon açılınca makinistler mi değişti, harita mı?']},
    // ---- 4. Beşinci hal ----
    's4-dogru': {c: ['Muhafız uyudu, gürültüye kalktı, sabah da sakinleşti! Koda hiç dokunmadın, yalnız harita büyüdü.'], i: [KUT, SOH('@0:uyudu'), ['@0:koda', 'fare', '2:sakin']]},
    's4-bos': {c: ['Tablo hâlâ dört halli. Sakin satırına gece olayını ekleyerek başla.'], i: [['@0:sakin', 'isaret', '2:' + SAT[0]]]},
    's4-virgul': {c: ['Yeni satır tamam, ama ondan önceki satırın sonunda virgül yok. Onu koy.'], i: YER('@0')},
    's4-icvirgul': {c: ['Aynı satıra ikinci bir olay ekleyince, araya virgül girer.'], i: YER('@0')},
    's4-deger': {c: ['Yeni halin adı bir yazı, tırnak ister.'], i: YER('@0')},
    's4-turkce': {c: ['Olayın adını kodun yazdığı gibi yaz, noktasız harflerle. Aşağıdaki listede de öyle geçiyor.'], i: [...YER('@0'), ['@0:aşağıdaki', 'fare', '22:gurultu']]},
    's4-kodda': {c: ['Çalışıyor, ama uyumayı fonksiyonun içine yazdın. Artık kural iki yerde duruyor. Onu tabloya taşı, fonksiyonu eski haline getir.'], i: YER('@0:fonksiyonun')},
    's4-yer': {c: ['Gece, uyuyana değil sakin olana gelir. Götüren olay, eski halin satırına yazılır.'], i: YER('@0:gece')},
    's4-giris': {c: ['Uyuyanın çıkışları hazır. Ama uykuya götüren bir yol yok! Sakin satırına gece olayını ekle.'], i: YER('@0:sakin')},
    's4-satir': {c: ['Muhafız uyudu, ama bir daha kalkamıyor. Tabloya uyuyor satırını aç, içine iki çıkışını yaz.'], i: YER('@0:tabloya')},
    's4-ters': {c: ['İki çıkış yer değiştirmiş. Gürültüde irkilip tetikte olur, sabah ise sakin kalkar.'], i: YER('@0')},
    's4-yarim': {c: ['Uyuyan halin bir çıkışı eksik ya da yanlış. İkisi de gerek, gürültü ve sabah.'], i: YER('@0')},
    's4-ipucu': {c: ['İki yere dokunacaksın. Sakin satırına bir götüren, tablonun sonuna yeni bir satır.'], i: [['@0:sakin', 'fare', '2:gordu'], ['@0:sonuna', 'fare', '5:donuyor']]},
    's4-ipucu2': {c: ['Yeni satırın adı uyuyor. İçinde iki olay var, gürültü tetikteye, sabah sakine götürür. Üstündeki satıra virgül koymayı unutma.'], i: [['@0:üstündeki', 'fare', '5:}']]},
    's4-goster': {gosteri: true, kod: B4, ortam: BAHCE(), duzen: 'esit', c: [
      ['Uykuya götüren olay, sakin satırına. Gece.', null, 0.2], ['Uykudan çıkaranlar, yeni bir satıra. Gürültü ve sabah.', null, 0.2], ['Çalıştırıyorum. Uyudu, kalktı, sakinleşti. Günlük de boş!', null, 0.3],
    ], i: [['@0:uykuya', 'degistir', 2, '"tetikte" }', '"tetikte", gece: "uyuyor" }'], ['@1:uykudan', 'yaz', 5, ','], ['@1:uykudan', 'ekle', 5, '    ' + UYU4], CAL('@2'), SOH('@2:uyudu')]},
    // ---- 5. Olayları işleyen fonksiyon ----
    's5-dogru': {c: ['Muhafız canlandı! Gördü, yaklaştı, kayboldu.', ['Şimdi sırayı bozuyorum. Yaklaştı diyorum. Dönerken bunu beklemiyordu, umursamadı, ama günlüğe yazdı.', null, 0.4]], i: [KUT, P('@0:gördü', 'fonk/gordu'), P('@0:yaklaştı', 'fonk/yaklasti'), P('@0:kayboldu', 'fonk/kayboldu'), P('@1:yaklaştı', 'fonk/yaklasti'), DEFT('@1:umursamadı'), SOH('@1:günlüğe')]},
    's5-bos': {c: ['Fonksiyonun içi boş, düğmeler hiçbir şey yapmıyor. Eski hali okuyarak başla.'], i: [['@0:içi', 'isaret', '26:function olayOldu(c, g, olay)'], ['@0:eski', 'fare', '43:halOku']]},
    's5-golem': {c: ['Golemin kendi defteri yok. Defter yalnız oyuncuda ve sunucuda olur. Hali sunucununkine yaz.'], i: [...YER('@0'), DEFT('@0:sunucununkine')]},
    's5-oyuncu': {c: ['Bunu oyuncunun defterine yazdın, okuyan ise sunucununkine bakıyor. İkisi aynı yer olmalı.'], i: YER('@0')},
    's5-ad': {c: ['Defterde başka bir satıra yazdın. Hali okuyan fonksiyon muhafiz adlı satıra bakıyor.'], i: YER('@0')},
    's5-nokta': {c: ['Noktayla yazınca gerçekten o adda bir iş arar. Kutudaki hal için köşeli parantez koy.'], i: YER('@0:köşeli')},
    's5-eline': {c: ['Giriş işi iki şey bekliyor, olay ve golem. İkisini de bu sırayla ver.'], i: YER('@0')},
    's5-sira': {c: ['İkisini ters verdin. Tabloya soran fonksiyon, başa hali, sona olayı ister.'], i: YER('@0')},
    's5-esit': {c: ['Tek eşittir sormaz, kutuya koyar. İki hali karşılaştırmak için üç eşittir yaz.'], i: YER('@0')},
    's5-ters': {c: ['Soru ters dönmüş. Değişince çıkıyorsun, değişmeyince çalışıyor. Aynıysa çık.'], i: YER('@0')},
    's5-gec': {c: ['Eski hali, defter değiştikten sonra okuyorsun. O zaman eski de yeni oluyor. O satırı en üste al.'], i: YER('@0')},
    's5-defter': {c: ['Fonksiyon çalışıyor, ama defterdeki hal değişmiyor. Yeni hali sunucu defterine yaz.'], i: [DEFT('@0:defterdeki'), ...YER('@0:yeni')]},
    's5-eski': {c: ['Giriş işi, girilen hale bakar. Köşeli parantezin içine yeni hali koy.'], i: YER('@0:köşeli')},
    's5-cagir': {c: ['İşi tabloda buldun, ama çalıştırmadın. Sonuna parantez aç, olayı ve golemi ver.'], i: YER('@0:sonuna')},
    's5-giris': {c: ['Hal değişiyor, güzel! Ama muhafızın adı aynı kaldı. En sona yeni halin giriş işini ekle.'], i: [OYN('@0:adı'), ...YER('@0:sona')]},
    's5-haber': {c: ['Muhafız çalışıyor! Yalnız sohbette iz yok. Eski hali, olayı ve yeni hali tek satırda yazdır.'], i: [SOH('@0:sohbette'), ...YER('@0:eski')]},
    's5-tekrar': {c: ['Her saçma olayda muhafız yeniden bağırıyor. Karabaş da böyle havlıyordu. Yeni hal eskisiyle aynıysa, hemen çık.'], i: YER('@0:yeni')},
    's5-eksik': {c: ['Biraz eksik kalmış. Kırmızı yazı hangi olaydan sonra ne beklendiğini söylüyor.'], i: [GOR('@0:kırmızı')]},
    's5-ipucu': {c: ['Sıra şöyle. Eski hali oku, tablodan yenisini al, aynıysa çık. Sonra defter, haber, giriş işi.'], i: [['@0:tablodan', 'fare', '15:olayGeldi']]},
    's5-ipucu2': {c: ['Giriş işini köşeli parantezle bul. Eline olayı ve golemi ver.'], i: [['@0:giriş', 'fare', '8:GIRIS']]},
    's5-goster': {gosteri: true, kod: B5, ortam: N5(), duzen: 'esit', c: [
      ['Eski hal, yeni hal. Aynıysa çık.', null, 0.2], ['Değiştiyse deftere yaz, haber ver.', null, 0.2], ['En sonda yeni halin giriş işi.', null, 0.2], ['Gördü, yaklaştı, kayboldu, vardı. Bir tur tamam!', null, 0.4],
    ], i: [['@0:eski', 'yaz', 28, '    ' + ESKI5.join('\n    ')], ['@0:aynıysa', 'ekle', 29, '\n    ' + AYNI5], ['@1:deftere', 'ekle', 31, '\n    ' + KOY5], ['@1:haber', 'ekle', 33, '    ' + HAB5], ['@2:yeni', 'ekle', 34, '\n    ' + GIR5], P('@3:gördü', 'fonk/gordu'), P('@3:yaklaştı', 'fonk/yaklasti'), P('@3:kayboldu', 'fonk/kayboldu'), P('@3:vardı', 'fonk/vardi'), OYN('@3:bir')]},
    // ---- 6. Döngü ----
    's6-dogru': {art: 2.4, c: ['Döngü işliyor! Yaklaşıyorum. Beni gördü.', ['Dibine giriyorum, kovalıyor. Kaçıyorum!', null, 0.6], ['Beni kaybetti, yerine dönüyor.', null, 1.6]], i: [KUT, P('@0:yaklaşıyorum', YAK), P('@1', DIP), P('@1:kaçıyorum', KAC), DEFT('@2'), OYN('@2:yerine')]},
    's6-bos': {c: ['Döngünün içi boş, muhafız gözünü bile açmıyor. Göze sorarak başla.'], i: [['@0:içi', 'isaret', '24:function don(c, g, p)'], GOR('@0:göze')]},
    's6-hemen': {c: ['Döngü beklemeden kendini çağırıyor, bir anda binlerce kez. Onu bir fonksiyonun içine sar, öyle ver.'], i: YER('@0:onu')},
    's6-bilgisiz': {c: ['Döngü kuruldu, ama ikinci turda golemi de oyuncuyu da tanımıyor. Küçük bir fonksiyon aç, üçünü de ver.'], i: YER('@0:küçük')},
    's6-nokta': {c: ['Tabloya noktayla değil, köşeli parantezle bak. İçine de o anki hali okut.'], i: YER('@0')},
    's6-sakin': {c: ['Sakin halin işi yok. Olmayan işi çağırınca döngü durdu. Kutuya al, varsa çağır.'], i: YER('@0')},
    's6-eline': {c: ['O iş iki şey bekliyor, golem ve oyuncu. İkisini bu sırayla ver.'], i: YER('@0')},
    's6-cagir': {c: ['İşi buldun, ama yaptırmadın. Sonuna parantez aç, golemi ve oyuncuyu ver.'], i: YER('@0:sonuna')},
    's6-null': {c: ['Muhafız çalışıyor, ama günlük sel oldu. Göz boş dönünce beyne gitme. Olay varsa işlet.'], i: [SOH('@0:günlük'), ...YER('@0:olay')]},
    's6-tektur': {c: ['Bir tur döndü, sonra durdu. En sonda döngüyü kendisi yeniden kursun.'], i: YER('@0')},
    's6-gozhal': {c: ['Göz, vardığını anlamak için muhafızın halini de bilmek ister. Üçüncü sıraya hali ekle.'], i: YER('@0:üçüncü')},
    's6-sure': {c: ['Döngü ağır dönüyor, muhafız geç kalıyor. Görevde yazdığı gibi, süre bir olsun.'], i: [...YER('@0'), GOR('@0:görevde')]},
    's6-beyin': {c: ['Yaklaştım, ama hal değişmedi. Gözden gelen olayı, tabloyu işleten fonksiyona ver.'], i: [DEFT('@0:hal'), ...YER('@0:gözden')]},
    's6-ayak': {c: ['Göz ve beyin tamam! Ama muhafız yerinden kıpırdamıyor. O anki halin işini tablodan al, varsa yaptır.'], i: [OYN('@0:muhafız'), ...YER('@0:işini'), ['@0:tablodan', 'fare', '4:ADIM']]},
    's6-eksik': {c: ['Döngüde bir halka eksik. Kırmızı yazı, muhafızın nerede takıldığını söylüyor.'], i: [GOR('@0:kırmızı')]},
    's6-ipucu': {c: ['Göz, beyin, ayak, sonra yeniden kur. Göz boş dönerse beyni atla.'], i: [GOR('@0:göz')]},
    's6-ipucu2': {c: ['Göz üç şey ister, golem, oyuncu ve hal. Ayağın işini kutuya al, doluysa golem ve oyuncuyla çağır.'], i: [['@0:ayağın', 'fare', '4:ADIM']]},
    's6-goster': {gosteri: true, art: 2.2, kod: B6, ortam: N6(), duzen: 'esit', c: [
      ['Göze soruyorum. Olay varsa beyne gidiyor.', null, 0.2], ['Hali yeniden okuyup işini alıyorum. Varsa yaptırıyorum.', null, 0.2], ['En sonda döngüyü kuruyorum.', null, 0.2], ['Çalıştırıp dibine giriyorum. İşte, kovalıyor!', null, 0.3],
    ], i: [['@0:göze', 'yaz', 26, '    ' + GOR6], ['@0:olay', 'ekle', 26, '\n    ' + ISLET6], ['@1:hali', 'ekle', 28, '\n    ' + IS6], ['@1:varsa', 'ekle', 30, '\n    ' + YAP6], ['@2:döngüyü', 'ekle', 32, '\n    ' + KUR6], ...CALD('@3:çalıştırıp'), P('@3:giriyorum+8', DIP), OYN('@3:işte+10'), ...DURDUR('@son-6', C6)]},
    // ---- 7. Koşullu geçiş ----
    's7-dogru': {art: 2, c: ['İki hücreyi de anlıyor! Dibine girip vuruyorum.', ['Geri kaçıyorum, peşimde.', null, 0.4], ['İki vuruş daha. Canı azaldı, şimdi o kaçıyor!', null, 1]], i: [KUT, P('@0:dibine', DIP), P('@0:vuruyorum', VUR), P('@1', KAC), P('@2', VUR), P('@2:daha', VUR), OYN('@2:şimdi')]},
    's7-bos': {c: ['Fonksiyon listeyi hâlâ olduğu gibi veriyor. Hücre yazı mı, liste mi, onu sorarak başla.'], i: [['@0:listeyi', 'isaret', '37:return yeni;']]},
    's7-tirnak': {c: ['Türün adı bir yazıdır. Küçük harfle, tırnak içinde yaz.'], i: YER('@0')},
    's7-hal': {c: ['Doğru satırı buldun, ama satırın tamamını verdin. İçindeki hali ver.'], i: YER('@0')},
    's7-ilk': {c: ['Hep ilk satırı veriyorsun, koşula bakan yok. Satırları sırayla gez, tutanı ver.'], i: YER('@0')},
    's7-eline': {c: ['Koşul, golemin canına bakıyor. Eline golemi ver.'], i: YER('@0')},
    's7-cagirmadi': {c: ['Koşulu çağırmadın, yalnız var mı diye baktın. Var olduğu için hep ilk satır tutuyor. Parantez aç, golemi ver.'], i: YER('@0:parantez')},
    's7-kosulsuz': {c: ['İkinci satırın koşulu yok, olmayan şey çağrılınca script durur. Koşulu yoksa da tutmuş say.'], i: YER('@0')},
    's7-erken': {c: ['İlk satır tutmayınca hemen eski hali verip çıkıyorsun. O satırı döngünün altına al, ötekilere de sıra gelsin.'], i: YER('@0')},
    's7-yazi': {c: ['Listeler tamam! Ama yazı olan hücreler bozuldu. Döngüden önce sor. Yazıysa, olduğu gibi ver.'], i: YER('@0:sor')},
    's7-liste': {c: ['Yazı olan hücreler çalışıyor. Sıra listede. Satırları gez, koşulu tutan ilkinin halini ver.'], i: YER('@0:sıra')},
    's7-eksik': {c: ['Az kaldı. Kırmızı yazıya bak, hangi canda hangi hal bekleniyor?'], i: [GOR('@0:kırmızı')]},
    's7-ipucu': {c: ['Üç parça. Yazıysa hemen ver. Listeyse satırları gez. Hiçbiri tutmazsa eski hal.'], i: [['@0:listeyse', 'fare', '16:VURULUNCA']]},
    's7-ipucu2': {c: ['Döngünün içinde tek soru var. Bu satırın koşulu yok mu, ya da golem için tutuyor mu? Öyleyse halini ver.'], i: [['@0:koşulu', 'fare', '16:kosul']]},
    's7-goster': {gosteri: true, art: 1.6, kod: B7, ortam: N7(), duzen: 'esit', c: [
      ['Hücre yazıysa hemen veriyorum.', null, 0.2], ['Listeyse satırları geziyorum. Koşulu yoksa ya da tutuyorsa, halini veriyorum.', null, 0.2], ['Hiçbiri tutmazsa eski hal.', null, 0.2], ['Çalıştırıp üç kez vuruyorum.', null, 0.3], ['Kovaladı. Bir daha, bir daha. Canı azaldı, kaçtı!', null, 1.4],
    ], i: [['@0:yazıysa', 'degistir', 37, 'return yeni;', YAZI7], ['@1:listeyse', 'ekle', 37, '\n    for (var i = 0; i < yeni.length; i++)\n    {'], ['@1:koşulu', 'ekle', 40, '    ' + GEZ7()[2] + '\n    }'], ['@2:eski', 'ekle', 42, '\n    return hal;'], ...CALD('@3:çalıştırıp'), P('@3:üç+14', VUR), P('@4:bir', VUR), P('@4:daha#2', VUR), OYN('@4:azaldı'), ...DURDUR('@son-6', C7)]},
  },
  dene: {
    1: [
      ['s1-bos', B1], ['s1-virgul', K1(GEC().map((x) => x.replace('" },', '" }')), [BAK1])], ['s1-icvirgul', K1(GEC().map((x) => x.replace('"kovaliyor",', '"kovaliyor"')), [BAK1])], ['s1-nokta', K1(GEC(), ['return GECIS.hal.olay || hal;'])], ['s1-tirnak', K1(GEC(), ['return GECIS["hal"]["olay"] || hal;'])], ['s1-ters', K1(GEC(), ['return GECIS[olay][hal] || hal;'])], ['s1-deger', K1(GEC().map((x) => x.replace('"kovaliyor"', 'kovaliyor')), [BAK1])],
      ['s1-satir', K1(ILK1, [BAK1])], ['s1-cikis', K1(GEC([...SAT.slice(0, 3), 'donuyor: { vardi: "sakin" }']), [BAK1])], ['s1-hedef', K1(GEC().map((x) => x.replace('kayboldu: "sakin"', 'kayboldu: "donuyor"')), [BAK1])], ['s1-veya', K1(GEC(), ['return GECIS[hal][olay];'])], ['s1-kalan', K1(GEC(), [...ZINCIR.slice(0, 13), '', BAK1])], ['s1-zincir', K1(GEC(), ZINCIR)], ['s1-ipucu', IPU], ['s1-ipucu2', IPU],
      ['s1-dogru', K1(GEC(), ['var satir = GECIS[hal];', '', 'if (!satir || !satir[olay]) return hal;', '', 'return satir[olay];'])],
    ],
    2: [
      ['s2-bos', B2], ['s2-send', K2(OKU2, VER2, 'c.send(hal + " halinde " + olay + " beklenmiyor");', 'return hal;')], ['s2-logger', K2(OKU2, VER2, GUN2.replace('getLogger()', 'getLogger'), 'return hal;')], ['s2-altta', K2(OKU2, VER2, 'return hal;', GUN2)], ['s2-tirnak', K2(OKU2, VER2, 'mappet.getLogger().debug("hal halinde olay beklenmiyor");', 'return hal;')], ['s2-adsiz', K2(OKU2, VER2, 'mappet.getLogger().debug("beklenmeyen bir şey oldu");', 'return hal;')], ['s2-ust', K2(OKU2, GUN2, VER2, 'return hal;')],
      ['s2-bulunan', K2(OKU2, GUN2.replace('mappet', 'if (!yeni) mappet'), 'return hal;')], ['s2-donmedi', K2(OKU2, VER2, GUN2)], ['s2-yok', K2(OKU2, VER2, 'return hal;')], ['s2-ipucu', IPU], ['s2-ipucu2', IPU], ['s2-dogru', K2('var satir = GECIS[hal] || {};', '', 'if (!satir[olay])', '{', '    ' + GUN2, '', '    return hal;', '}', '', 'return satir[olay];')],
    ],
    3: [['s3-iki', 1], ['s3-hic', 2], ['s3-ipucu', IPU], ['s3-dogru', 0]],
    4: [
      ['s4-bos', B4], ['s4-virgul', C4.map((x) => x.replace('gordu: "tetikte" },', 'gordu: "tetikte" }'))], ['s4-icvirgul', C4.map((x) => x.replace('"tetikte", gece', '"tetikte" gece'))], ['s4-deger', C4.map((x) => x.replace('"uyuyor"', 'uyuyor'))], ['s4-turkce', C4.map((x) => x.replace('gurultu:', 'gürültü:'))], ['s4-kodda', K4(SAT, ['if (hal === "sakin" && olay === "gece") return "uyuyor";', 'if (hal === "uyuyor" && olay === "gurultu") return "tetikte";', 'if (hal === "uyuyor" && olay === "sabah") return "sakin";', '', ...BUL])],
      ['s4-yer', K4([...SAT, 'uyuyor: { gece: "uyuyor", gurultu: "tetikte", sabah: "sakin" }'])], ['s4-giris', K4([...SAT, UYU4])], ['s4-satir', K4([SAK4, ...SAT.slice(1)])], ['s4-ters', K4([SAK4, ...SAT.slice(1), 'uyuyor: { gurultu: "sakin", sabah: "tetikte" }'])], ['s4-yarim', K4([SAK4, ...SAT.slice(1), 'uyuyor: { sabah: "sakin" }'])], ['s4-ipucu', IPU], ['s4-ipucu2', IPU],
      ['s4-dogru', K4(['"uyuyor": { "sabah": "sakin", "gurultu": "tetikte" }', 'sakin: { gece: "uyuyor", gordu: "tetikte" }', ...SAT.slice(1)])],
    ],
    5: [
      ['s5-bos', B5], ['s5-golem', K5(...ESKI5, AYNI5, KOY5.replace('c.getServer()', 'g'), HAB5, GIR5)], ['s5-oyuncu', K5(...ESKI5, AYNI5, KOY5.replace('getServer', 'getSubject'), HAB5, GIR5)], ['s5-ad', K5(...ESKI5, AYNI5, KOY5.replace('"muhafiz"', '"hal"'), HAB5, GIR5)], ['s5-nokta', K5(...ESKI5, AYNI5, KOY5, HAB5, 'if (GIRIS.yeni) GIRIS.yeni(c, g);')], ['s5-eline', K5(...ESKI5, AYNI5, KOY5, HAB5, 'if (GIRIS[yeni]) GIRIS[yeni](c);')], ['s5-sira', K5(ESKI5[0], '    yeni = olayGeldi(olay, eski);', AYNI5, KOY5, HAB5, GIR5)],
      ['s5-esit', K5(...ESKI5, 'if (yeni = eski) return;', KOY5, HAB5, GIR5)], ['s5-ters', K5(...ESKI5, 'if (yeni !== eski) return;', KOY5, HAB5, GIR5)], ['s5-gec', K5('var yeni = olayGeldi(halOku(c), olay);', KOY5, 'var eski = halOku(c);', AYNI5, HAB5, GIR5)], ['s5-defter', K5(...ESKI5, AYNI5, HAB5, GIR5)], ['s5-eski', K5(...ESKI5, AYNI5, KOY5, HAB5, GIR5.replaceAll('yeni', 'eski'))], ['s5-cagir', K5(...ESKI5, AYNI5, KOY5, HAB5, 'GIRIS[yeni];')], ['s5-giris', K5(...ESKI5, AYNI5, KOY5, HAB5)], ['s5-haber', K5(...ESKI5, AYNI5, KOY5, GIR5)],
      ['s5-tekrar', K5(...ESKI5, KOY5, HAB5, GIR5)], ['s5-ipucu', IPU], ['s5-ipucu2', IPU], ['s5-dogru', K5('var d = c.getServer().getStates(),', '    eski = halOku(c),', '    yeni = olayGeldi(eski, olay);', '', 'if (yeni !== eski)', '{', '    d.setString("muhafiz", yeni);', '    c.send(eski + ", " + olay + ", " + yeni);', '    GIRIS[yeni](c, g);', '}')],
    ],
    6: [
      ['s6-bos', B6], ['s6-hemen', K6(GOR6, ISLET6, IS6, YAP6, 'c.scheduleScript(1, don(c, g, p));')], ['s6-bilgisiz', K6(GOR6, ISLET6, IS6, YAP6, 'c.scheduleScript(1, don);')], ['s6-nokta', K6(GOR6, ISLET6, 'var hal = halOku(c);', 'if (ADIM.hal) ADIM.hal(g, p);', KUR6)], ['s6-sakin', K6(GOR6, ISLET6, 'ADIM[halOku(c)](g, p);', KUR6)], ['s6-eline', K6(GOR6, ISLET6, IS6, 'if (is) is(c, g);', KUR6)], ['s6-cagir', K6(GOR6, ISLET6, IS6, 'if (is) is;', KUR6)],
      ['s6-null', K6(GOR6, 'olayOldu(c, g, olay);', IS6, YAP6, KUR6)], ['s6-tektur', K6(GOR6, ISLET6, IS6, YAP6)], ['s6-gozhal', K6('var olay = gozle(g, p);', ISLET6, IS6, YAP6, KUR6)], ['s6-sure', K6(GOR6, ISLET6, IS6, YAP6, KUR6.replace('(1,', '(20,'))], ['s6-beyin', K6(GOR6, IS6, YAP6, KUR6)], ['s6-ayak', K6(GOR6, ISLET6, KUR6)], ['s6-ipucu', IPU], ['s6-ipucu2', IPU],
      ['s6-dogru', K6('var o = gozle(g, p, halOku(c));', '', 'if (o !== null) olayOldu(c, g, o);', '', 'var hal = halOku(c);', '', 'if (ADIM[hal]) ADIM[hal](g, p);', '', KUR6)],
    ],
    7: [
      ['s7-bos', B7], ['s7-tirnak', K7(YAZI7.replace('"string"', 'string'), ...GEZ7(), 'return hal;')], ['s7-hal', K7(YAZI7, ...GEZ7(undefined, 'yeni[i]'), 'return hal;')], ['s7-ilk', K7(YAZI7, 'return yeni[0].hal;')], ['s7-eline', K7(YAZI7, ...GEZ7('!yeni[i].kosul || yeni[i].kosul()'), 'return hal;')], ['s7-cagirmadi', K7(YAZI7, ...GEZ7('yeni[i].kosul'), 'return hal;')], ['s7-kosulsuz', K7(YAZI7, ...GEZ7('yeni[i].kosul(g)'), 'return hal;')], ['s7-erken', K7(YAZI7, ...GEZ7().slice(0, 3), '    return hal;', '}')],
      ['s7-yazi', K7(...GEZ7(), 'return hal;')], ['s7-liste', K7(YAZI7)], ['s7-ipucu', IPU], ['s7-ipucu2', IPU], ['s7-dogru', K7('if (Array.isArray(yeni))', '{', '    for (var i = 0; i < yeni.length; i++)', '    {', '        var s = yeni[i];', '', '        if (!s.kosul || s.kosul(g)) return s.hal;', '    }', '', '    return hal;', '}', '', 'return yeni;')],
    ],
  },
}));
