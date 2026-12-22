// 87. ders: zaman aşımı. Takılan hale süre, geri alınamayan iş, jeton (fiş numarası), kapanışta kaybolan işler, tek döngülü geri sayım. Gösteriler: yaya ışığı (85. ders) ve pizzacı. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki sözcüklerin okunuşu */
const SOZ = [[/\btick\b/g, 'tik']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], DEG = (l, a, b) => l.map((x) => x.replace(a, () => b));
const HZ = ['', '// ---- Hazır parçalar ----', ''];
// 1: takılan muhafız
const MUH = F('muhafiz(c)', 'var l = c.getWorld().getEntities(0.5, 65, 6.5, 24);', '', 'for (var i = 0; i < l.size(); i++)', '{', '    if (l.get(i).getEntityId() === "minecraft:villager_golem") return l.get(i);', '}', '', 'return null;');
const YURU = ['/** Hedefe bir adım atar. Vardıysa true. Önünde duvar varsa olduğu yerde kalır. */', ...F('yuru(c, g, hedef, hiz)', 'var w = c.getWorld(),', '    k = g.getPosition(),', '    dx = hedef.x - k.x,', '    dz = hedef.z - k.z,', '    u = Math.sqrt(dx * dx + dz * dz);', '', 'if (u <= hiz)', '{', '    g.setPosition(hedef.x, k.y, hedef.z);', '', '    return true;', '}', '',
  'var x = k.x + dx / u * hiz,', '    z = k.z + dz / u * hiz,', '    on = z + dz / u * 0.7;', '', 'if (w.getBlock(Math.floor(x), 64, Math.floor(on)).hasCollision(w, Math.floor(x), 64, Math.floor(on))) return false;', '', 'g.setPosition(x, k.y, z);', '', 'return false;')];
const SAAT = 'd.setNumber("muhafiz_zaman", Date.now());', SOR1 = 'if (Date.now() - d.getNumber("muhafiz_zaman") > ENCOK[hal] * 1000)', KOY1 = 'g.setPosition(NOBET.x, 64, NOBET.z);', SAKIN = 'gec(c, "sakin");', YURUR = 'if (yuru(c, g, NOBET, 0.3)) gec(c, "sakin");';
const DOLU1 = (sor = SOR1, ...ic) => [sor, '{', ...IC(ic.length ? ic : [KOY1, SAKIN]), '}', 'else ' + YURUR];
const K1 = (saat, don, sn = 5) => ['var NOBET = { x: 0.5, z: 12.5 },', `    ENCOK = { donuyor: ${sn} };`, '', ...F('gec(c, yeni)', 'var d = c.getServer().getStates();', '', 'd.setString("muhafiz", yeni);', ...[saat ?? []].flat(), 'c.send("§7Muhafız: §e" + yeni);'), '',
  ...F('don(c, g)', 'var d = c.getServer().getStates(),', '    hal = d.getString("muhafiz");', '', 'if (hal !== "donuyor") return;', '', ...don, '', 'c.scheduleScript(1, function (c2) { don(c2, g); });'), '', ...F('main(c)', 'gec(c, "donuyor");', 'don(c, muhafiz(c));'), ...HZ, ...MUH, '', ...YURU];
const B1 = K1(null, [YURUR]), C1 = K1(SAAT, DOLU1());
// 2, 3: düello isteği
const KABUL = F('kabul(c, p)', 'var kim = p.getStates().getString("duello");', '', 'if (!kim) return p.send("§cBekleyen bir isteğin yok");', '', 'p.getStates().reset("duello");', 'c.send("§aDüello başladı: §f" + kim + " §7ve §f" + p.getName());');
const ANA = F('main(c)', 'var p = c.getSubject(),', '    yazi = String(c.getValue("message"));', '', 'if (yazi === "!kabul") return kabul(c, p);', 'if (yazi.indexOf("!duello ") !== 0) return;', '', 'var rakip = c.getServer().getPlayer(yazi.slice(8));', '', 'if (!rakip) return p.send("§cO oyuncu burada değil");', '', 'istek(c, p, rakip);');
const ADLAR = ['var kimden = p.getName(),', '    kime = rakip.getName();'], NO = 'no = rakip.getStates().add("duello_no", 1);', ADLARNO = [ADLAR[0], '    kime = rakip.getName(),', '    ' + NO];
const YOLLA = ['rakip.getStates().setString("duello", kimden);', 'rakip.send("§6" + kimden + " düello istiyor: §f!kabul");', 'p.send("§7İstek gitti: §f" + kime);'];
const IS = (ek = '', sure = 'SURE') => `c.scheduleScript(${sure}, function (c2) { dusur(c2, kimden, kime${ek}); });`, BUL = ['var p = c.getServer().getPlayer(kimden),', '    r = c.getServer().getPlayer(kime);'];
const VARMI = 'if (!r || !r.getStates().has("duello")) return;', JETON = 'if (r.getStates().getNumber("duello_no") !== no) return;', SIL = 'r.getStates().reset("duello");', DUSTU = 'r.send("§7Düello isteği düştü");', ASIM = 'if (p) p.send("§7İsteğin zaman aşımına uğradı");', SON = ['', SIL, DUSTU, ASIM];
const K2 = (istek, dusur, par = '') => ['var SURE = 300;', '', ...F('istek(c, p, rakip)', ...istek), '', ...F(`dusur(c, kimden, kime${par})`, ...dusur), '', ...KABUL, '', ...ANA];
const I2 = (is = IS()) => [...ADLAR, '', ...YOLLA, '', ...[is].flat()], D2D = (...s) => [...BUL, '', ...s];
const B2 = K2(I2([]), D2D()), C2 = K2(I2(), D2D(VARMI, ...SON)), I3 = (is = IS(', no'), ad = ADLARNO) => [...ad, '', ...YOLLA, '', is], D3D = (jeton = JETON) => D2D(VARMI, ...[jeton].flat(), ...SON), C3 = K2(I3(), D3D(), ', no');
// 5: bütün istek
const VAZGEC = F('vazgec(c, p, rakip)', 'var d = rakip.getStates();', '', 'if (d.getString("duello") !== p.getName()) return p.send("§cEce\'ye giden bir isteğin yok");', '', 'd.reset("duello");', 'p.send("§7İsteğini geri aldın");');
const ANA5 = F('main(c)', 'var p = c.getSubject(),', '    yazi = String(c.getValue("message"));', '', 'if (yazi === "!kabul") return kabul(c, p);', 'if (yazi !== "!duello Ece" && yazi !== "!vazgec Ece") return;', '', 'var rakip = c.getServer().getPlayer("Ece");', '', 'if (!rakip) return p.send("§cEce burada değil");', 'if (rakip.isSame(p)) return p.send("§cKendine istek yollayamazsın");', '', 'if (yazi === "!vazgec Ece") vazgec(c, p, rakip);', 'else istek(c, p, rakip);');
const BEKLER = 'if (rakip.getStates().has("duello")) return p.send("§cEce\'yi bekleyen bir istek var");';
const K5 = (istek, dusur, par = ', no') => ['var SURE = 300;', '', ...F('istek(c, p, rakip)', ...istek), '', ...F(`dusur(c, kimden, kime${par})`, ...dusur), '', ...KABUL, '', ...VAZGEC, '', ...ANA5], B5 = K5([''], ['']), I5 = (bas = BEKLER, ...k) => [...(bas ? [bas, ''] : []), ...I3(...k)], C5 = K5(I5(), D3D());
// 6: sunucu kapanıp açılınca
const HABER6 = ['rakip.send("§6" + p.getName() + " düello istiyor: §f!kabul");', 'p.send("§7İstek gitti: §f" + rakip.getName());'], BITER = 'd.setNumber("duello_biter", Date.now() + SURE * 50);', GIRDI = 'if (p.getStates().has("duello")) sureKur(c, p);';
const I6 = (biter, son = ['', 'sureKur(c, rakip);']) => F('istek(c, p, rakip)', 'var d = rakip.getStates();', '', 'd.add("duello_no", 1);', 'd.setString("duello", p.getName());', ...[biter ?? []].flat(), ...HABER6, ...son), G6 = (...s) => F('girdi(c)', 'var p = c.getSubject();', '', ...s);
const KUR6 = F('sureKur(c, r)', 'var d = r.getStates(),', '    kime = r.getName(),', '    no = d.getNumber("duello_no"),', '    kalan = Math.ceil((d.getNumber("duello_biter") - Date.now()) / 50);', '', 'c.scheduleScript(Math.max(0, kalan), function (c2) { dusur(c2, kime, no); });');
const DUS6 = F('dusur(c, kime, no)', 'var r = c.getServer().getPlayer(kime);', '', 'if (!r) return;', '', 'var d = r.getStates(),', '    p = c.getServer().getPlayer(d.getString("duello"));', '', 'if (!d.has("duello") || d.getNumber("duello_no") !== no) return;', '', 'd.reset("duello");', DUSTU, ASIM);
const K6 = (istek, girdi) => ['var SURE = 300;', '', ...istek, '', ...girdi, '', ...KABUL, '', ...ANA, ...HZ, ...KUR6, '', ...DUS6], B6 = K6(I6(), G6()), C6 = K6(I6(BITER), G6(GIRDI));
// 7: geri sayım
const UC7 = 'if (!r || !r.getStates().has("duello") || r.getStates().getNumber("duello_no") !== no) return;', KAL7 = ['var p = c.getServer().getPlayer(r.getStates().getString("duello")),', '    kalan = Math.ceil((r.getStates().getNumber("duello_biter") - Date.now()) / 1000);'], BIT7 = 'if (kalan <= 0) return dusur(c, kime, no);';
const YAZ7 = ['r.sendActionBar("§6Düello isteği: §f" + kalan + " sn");', 'if (p) p.sendActionBar("§7Cevap bekleniyor: §f" + kalan + " sn");'], KUR7 = 'c.scheduleScript(19, function (c2) { say(c2, kime, no); });';
const S7 = (uc = UC7, kal = KAL7, bit = BIT7, yaz = YAZ7, kur = KUR7) => [...[uc].flat(), '', ...kal, '', ...(bit ? [bit, ''] : []), ...yaz, ...(kur ? ['', kur] : [])];
const K7 = (say, sure = 300) => [`var SURE = ${sure};`, '', ...F('say(c, kime, no)', 'var r = c.getServer().getPlayer(kime);', '', ...say), '', ...G6(GIRDI), '', ...I6(BITER), '', ...KABUL, '', ...ANA, ...HZ, ...F('sureKur(c, r)', 'say(c, r.getName(), r.getStates().getNumber("duello_no"));'), '', ...DUS6], B7 = K7([]), C7 = K7(S7());
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 3: [C2, C3], 5: [B5, C5], 6: [B6, C6], 7: [B7, C7]};
// ---- Gösteri 1: yaya ışığı (85. dersten) ----
const BOYA = [...F('boya(c, renk)', 'lamba(c, 66, renk === "kirmizi" ? 14 : 7);', 'lamba(c, 64, renk === "yesil" ? 5 : 7);'), '', ...F('lamba(c, y, renk)', 'var yun = mappet.createBlockState("minecraft:wool", renk);', '', 'c.getWorld().setBlock(yun, 0, y, 5);')];
const GECTI = ['/** Karşıya geçen oldu mu? */', ...F('gecti(c)', 'var l = c.getWorld().getEntities(-3, 65, 0.5, 2);', '', 'return l.size() > 0;')];
const ISIKKOD = ['var ENCOK = { yesil: 5 };', '', ...F('yak(c, yeni)', 'var d = c.getServer().getStates();', '', 'd.setString("isik", yeni);', 'boya(c, yeni);'), '', ...F('bekle(c)', 'var d = c.getServer().getStates();', '', 'if (d.getString("isik") !== "yesil") return;', 'if (gecti(c)) yak(c, "kirmizi");', '', 'c.scheduleScript(1, function (c2) { bekle(c2); });'), '', ...F('main(c)', 'yak(c, "yesil");', 'bekle(c);'), ...HZ, ...GECTI, '', ...BOYA];
// ---- Gösteri 2: pizzacı ----
const MASA = F('masa(c, ne)', 'var ad = ne === "pizza" ? "wooden_slab" : "air",', '    blok = mappet.createBlockState("minecraft:" + ad, 0);', '', 'c.getWorld().setBlock(blok, -1, 65, 4);'), AL = F('al(c)', 'c.getSubject().getStates().reset("pizza");', 'masa(c, "bos");', 'c.send("§aAfiyet olsun!");');
const SOR2 = 'if (!p || !p.getStates().has("pizza")) return;', TOPLA = [SOR2, '', 'p.getStates().reset("pizza");', 'masa(c, "bos");', 'c.send("§7Pizza soğudu, garson götürdü.");'], IS2 = (ek = '') => `c.scheduleScript(SURE, function (c2) { topla(c2, kim${ek}); });`;
const P2 = (is, topla, ek = '', no = []) => ['var SURE = 400;', '', ...F('main(c)', 'var p = c.getSubject(),', ...(no.length ? ['    kim = p.getName(),', ...no] : ['    kim = p.getName();']), '', 'p.getStates().setString("pizza", "masada");', 'masa(c, "pizza");', ...(is ? ['', ...[is].flat()] : [])), '', ...F(`topla(c, kim${ek})`, 'var p = c.getServer().getPlayer(kim);', '', ...topla), '', ...AL, ...HZ, ...MASA];
const FIS = '    fis = p.getStates().add("fis", 1);', FISSOR = 'if (p.getStates().getNumber("fis") !== fis) return;', TOPLAF = [SOR2, FISSOR, ...TOPLA.slice(1)];
const PIZZA1 = P2(null, []), PIZZA2 = P2(IS2(), TOPLA), PIZZA3 = P2(IS2(', fis'), TOPLAF, ', fis', [FIS]);
const TUZAK = P2(['c.scheduleScript(SURE, function (c2)', '{', '    var fis = p.getStates().getNumber("fis");', '', '    topla(c2, kim, fis);', '});'], TOPLAF, ', fis').flatMap((x) => (x === '    p.getStates().setString("pizza", "masada");' ? ['    p.getStates().add("fis", 1);', x] : [x]));
const GARSON = F('garson(c, p)', 'var d = p.getStates(),', '    kim = p.getName(),', '    fis = d.getNumber("fis"),', '    kalan = (d.getNumber("biter") - Date.now()) / 50;', '', 'c.scheduleScript(Math.max(0, kalan), function (c2) { topla(c2, kim, fis); });');
const P6 = (biter, girdi) => ['var SURE = 400;', '', ...F('main(c)', 'var p = c.getSubject(),', '    d = p.getStates();', '', 'd.add("fis", 1);', 'd.setString("pizza", "masada");', ...biter, 'masa(c, "pizza");', '', 'garson(c, p);'), '', ...F('girdi(c)', 'var p = c.getSubject();', '', ...girdi), '', ...AL, ...HZ, ...GARSON, '', ...F('topla(c, kim, fis)', 'var p = c.getServer().getPlayer(kim);', '', ...TOPLAF), '', ...MASA], PIZZA6 = P6([], []);
const P7 = (...say) => ['var SURE = 400;', '', ...F('say(c, kim, fis)', 'var p = c.getServer().getPlayer(kim);', '', SOR2, FISSOR, '', ...say), '', ...F('main(c)', 'var p = c.getSubject(),', '    d = p.getStates();', '', 'd.setString("pizza", "masada");', 'd.setNumber("biter", Date.now() + SURE * 50);', 'masa(c, "pizza");', '', 'say(c, p.getName(), d.add("fis", 1));'), '', ...AL, ...HZ, ...F('topla(c, p)', ...TOPLA.slice(2)), '', ...MASA], PIZZA7 = P7();
const SAY7 = ['var kalan = Math.ceil((p.getStates().getNumber("biter") - Date.now()) / 1000);', 'if (kalan <= 0) return topla(c, p);', 'p.sendActionBar("§6Pizza soğuyor: §f" + kalan);', 'c.scheduleScript(19, function (c2) { say(c2, kim, fis); });'];
// ---- Dünyalar ----
const D3 = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const DIREK = [...D3('concrete', -1, 64, 5, -1, 66, 5, 15), ...D3('concrete', 1, 64, 5, 1, 66, 5, 15), ...D3('concrete', -1, 67, 5, 1, 67, 5, 15), ['wool', 0, 66, 5, 14], ['concrete', 0, 65, 5, 15], ['wool', 0, 64, 5, 7]];
const YOL = [...D3('concrete', -7, 63, 2, 8, 63, 3, 7), ...[-6, -4, -2, 0, 2, 4, 6].flatMap((x) => D3('quartz_block', x, 63, 2, x, 63, 3))];
const ISIK = (o = {}) => ({bloklar: [...YOL, ...DIREK], defterGoster: true, kontrol: [['fonk', 'main', 'Düğmeye bas'], ['sonra', 100, '5 sn geç']], varliklar: [['villager', 4.4, 9.5, {ad: 'Ada'}], ['pig', 3.6, 3.2], ['sheep', -3.6, 3.4]], ...o});
const DUVAR = D3('cobblestone', -2, 64, 8, 3, 66, 8), NOBET = (o = {}) => ({dunya: 'nobet', taze: true, defterGoster: true, varliklar: [['villager_golem', 0.5, 4.5]], bloklar: DUVAR, ...o}), YANDAN = {x: 8.4, z: 7.4, yon: 75, egim: 8}, TEZGAH = ['@0', 'kamera', {x: 0.5, z: 0.6, yon: 0, egim: 16}, 0.5];
const DUKKAN = [...D3('planks', -4, 63, 3, 5, 63, 8, 1), ...D3('brick_block', -4, 64, 9, 5, 67, 9), ...D3('furnace', -3, 64, 8, -2, 65, 8), ...D3('concrete', -2, 64, 4, 2, 64, 4, 14), ['glowstone', -4, 66, 8], ['glowstone', 5, 66, 8], ['hay_block', 4, 64, 8], ['hay_block', 4, 65, 8]];
const PIZZACI = (sira, o = {}) => ({ad: 'Oyuncu', bloklar: DUKKAN, sira, defterGoster: true, kontrol: [['fonk', 'main', 'Pizza iste'], ['fonk', 'al', 'Pizzayı al'], ['sonra', 200, '10 sn geç']], varliklar: [['villager', 1.1, 6.2, {ad: 'Pizzacı'}]], ...o});
const ACIK = {olaylar: {player_login: 'girdi'}}, KAPAT = ['kapat', 5, 'Kapat aç (5 sn)'], PKAPAT = {kontrol: [['fonk', 'main', 'Pizza iste'], ['sonra', 200, '10 sn geç'], KAPAT]};
const DER = ['soyle', 'Ece', '!kabul', 'Ece: !kabul'], DUEL = (o = {}) => ({ad: 'Oyuncu', tetik: 'sohbet', mesaj: '!duello Ece', taze: true, oyuncular: [{ad: 'Ece', x: 0.5, z: 4.5, yaw: 180}], kontrol: [DER, ['sonra', 200, '10 sn geç'], ['sonra', 100, '5 sn geç']], ...o}), KON6 = {kontrol: [DER, ['sonra', 100, '5 sn geç'], KAPAT, ['kapat', 60, 'Kapat aç (1 dk)']]}, KON7 = {kontrol: [DER, KAPAT]};
// ---- Tahta ----
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), KUTU = (x, y, boy, ad, r, an, deger, son, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...(son ? {gizle: son} : {}), ...o});
const KAGIT = (x, y, w, baslik, isler, an, okuma, son) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(okuma ? {okuma} : {}), ...(son ? {gizle: son} : {})}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o});
const KIM = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o});
const BOS = D3('air', -14, 64, 0, 14, 74, 24), SALON = [...BOS, ...D3('planks', -8, 63, 3, 9, 63, 9, 1), ...D3('brick_block', -8, 64, 10, 9, 68, 10), ...D3('furnace', -5, 64, 9, -4, 65, 9), ...D3('concrete', -1, 64, 6, 2, 64, 6, 14), ['glowstone', -6, 67, 9], ['glowstone', 7, 67, 9], ...D3('hay_block', 5, 64, 9, 6, 65, 9)], PASTA = (v, x = 0) => [[v ? 'wooden_slab' : 'air', x, 65, 6]];
const FIRIN = [...BOS, ...D3('planks', -5, 63, 4, 6, 63, 9), ...D3('brick_block', -5, 64, 10, 6, 68, 10), ...D3('furnace', 0, 64, 8, 1, 65, 8), ...D3('planks', 3, 64, 8, 4, 64, 8), ...D3('hay_block', -4, 64, 8, -3, 64, 8), ['hay_block', -4, 65, 8]], LAMP = (y) => D3(y ? 'glowstone' : 'coal_block', -1, 68, 9, 2, 68, 9);
const KAPI5 = [...BOS, ...D3('stonebrick', -6, 64, 9, 7, 68, 9), ...D3('air', 0, 64, 9, 1, 66, 9), ...D3('grass_path', -7, 63, 4, 8, 63, 12), ['glowstone', -1, 67, 8], ['glowstone', 2, 67, 8]];
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], GOR = (z) => [z, 'fare', 'gorev'], SOH = (z) => [z, 'fare', 'sohbet'], DEFT = (z) => [z, 'fare', 'defter'], BAS = (z, ne = 'fonk/main') => [z, 'panelbas', ne], YOLLAR = (z) => [z, 'sohbetyaz', '!duello Ece'], IPU = [['ipucu']], ON = 'sonra/200', BES = 'sonra/100', KAB = 'soyle/Ece/!kabul';

export default ders(oku({
  slug: 'zaman-asimi', no: 87, seviye: 'zor', baslik: 'Zaman aşımı',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 7, kod: K7(S7(), 520), ortam: DUEL({...ACIK, kontrol: [['sonra', 400, '20 sn geç'], KAPAT]}), duzen: 'oyun', on: 0.9, art: 1.4, c: [
      'Ece’ye düello isteği yolladım. Kalan süre ekranımda geri sayıyor.',
      ['Tam o sırada sunucu kapanıp açıldı. Sayaç şaşmadı, kapalı kaldığı süreyi bile saydı!', null, 0.3],
      ['Ece cevap vermedi. Süre bitti, istek kendiliğinden düştü.', null, 0.3],
    ], i: [['@0', 'sohbet'], ['@0:kalan', 'fare', 'oyun'], BAS('@1:kapanıp', 'kapat/5'), BAS('@2:cevap', 'sonra/400'), ['@2:kendiliğinden', 'kutla', 'oyun'], SOH('@2:kendiliğinden')]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 1, kod: K1(SAAT, DOLU1(), 9), ortam: NOBET({kontrol: [['sonra', 120, '6 sn geç']]}), duzen: 'oyun', on: 0.4, art: 1.2, c: [
      'Bu muhafızın yolu kapanmış. Nöbet yerine dönmek istiyor, duvar bırakmıyor.',
      ['Bir süre uğraştı. Olmadı, yerine ışınlandı! Artık hiçbir bekleyiş sonsuza kadar sürmüyor.', null, 0.3],
    ], i: [['@0', 'kamera', YANDAN, 0.8], ['@0', 'sohbet'], ['@0:duvar', 'fare', 'oyun'], BAS('@1:uğraştı', 'sonra/120'), ['@1:ışınlandı', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: NOBET(), duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste muhafızı tablodan yürüttün. Peki beklediği olay hiç gelmezse, ne olacak?',
      'Bugün her bekleyişe bir süre koyacağız. Eskiyen işi numarasından tanıyacak, sunucu kapansa bile şaşırmayacağız. Sonunda da geri sayım var.',
    ], perde: {gorsel: GIRIS(87, 'Zor', 'Zaman aşımı', [['Takılan hale süre koymak', '@1:süre'], ['Eskiyen işi tanımak', '@1:eskiyen'], ['Sunucu kapansa da şaşırmamak', '@1:sunucu'], ['Tek döngüyle geri sayım', '@1:geri']])}},
    // ---- 1: takılan hal ----
    {ad: 'pizza', kisim: 'anlat', bolum: 'Sonsuza kadar beklemek', gosteri: true, adim: 1, kod: B1, ortam: NOBET(), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Pizza istedin, sonra gelip almadın. Pizzacı seni sonsuza kadar beklemez.',
      'On dakika geçer, siparişi iptal eder ve işine bakar. Buna zaman aşımı denir.',
      'Kodda da beklenen olay bazen hiç gelmez. Oyuncu çıkar, yol kapanır, sunucu kapanır. O yüzden her bekleyişin bir sonu olmalı.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1740, 740, 'Pizzacı', {gizle: '@2-4', bak: [[0, 0.8, 1.4, 0, 6]], ek: [[0, SALON], ['@0:istedin', PASTA(1, 1)], ['@1:iptal', PASTA(0, 1)]],
        canlilar: [KIM('Pizzacı', 0.6, 7.6, {salla: ['@0:istedin', '@1:iptal'], el: 'clock', bit: '@1:işine'}), KIM('Pizzacı', 0.6, 7.6, {bas: '@1:işine', yol: [['@1:işine', 0.6, 7.6], ['@1:bakar', -3.6, 7.8]]}), {tur: 'player', ad: 'Ada', x: 2.4, z: 4.6, yon: 20, salla: ['@0:istedin'], yol: [[0, 2.4, 4.6], ['@0:sonra', 2.4, 4.6], ['@0:almadın', -9, 4.4]]}],
        parcacik: [['@1:geçer', 'smoke', 1.5, 65.6, 6.5, 24, 0.2, 0.02], ['@1:iptal', 'cloud', 1.5, 65.4, 6.5, 16, 0.3, 0.03]]}),
      ...[['Pizza masada', 'sari', 6, '@0:sonra'], ['Ada gelmedi', 'turuncu', '@0:sonra', '@1'], ['10 dakika: iptal', 'pembe', '@1', '@1:buna'], ['Zaman aşımı', 'yesil', '@1:buna', '@2-4']].map(([yazi, r, an, son]) => B(90, 1740, 830, yazi, 132, r, an, son)),
      KAGIT(520, 90, 880, 'Olay neden gelmez?', [['Oyuncu çıkar', '@2:oyuncu'], ['Yol kapanır', '@2:yol'], ['Sunucu kapanır', '@2:sunucu']], '@2'), B(0, 1920, 760, 'Her bekleyişin bir sonu var', 118, 'yesil', '@2:her'),
    ]}},
    {ad: 'isik', kisim: 'anlat', gosteri: true, adim: 1, kod: ISIKKOD, ortam: ISIK(), duzen: 'esit', on: 0.4, art: 1, c: [
      'Yaya ışığına dönelim. Ada düğmeye bastı, sonra vazgeçip gitti. Yeşil ise, biri karşıya geçince sönüyor.',
      ['Basıyorum ve beş saniye geçiriyorum. Hâlâ yeşil. Geçen yok, domuz yolda bekleyip duruyor.', null, 0.2],
      ['Işık değişirken, o anki saati deftere yazıyorum.', null, 0.2],
      ['Her turda da soruyorum. Yanalı ne kadar oldu? Saat milisaniyeyle sayılır, saniyeyi binle çarp.', null, 0.2],
      ['Basıyorum. Beş saniye doldu, kırmızı! Kimse geçmedi, ama yol açıldı.', null, 0.3],
    ], i: [['@0', 'kamera', {x: 1.6, z: -3.2, yon: 0, egim: 20}, 0.8], ['@0:ada', 'fare', 'oyun'], ['@0:karşıya', 'fare', '16:gecti'], BAS('@1'), BAS('@1:geçiriyorum', BES), ['@1:hâlâ', 'fare', 'oyun'], ['@2:saati', 'ekle', 7, '    d.setNumber("zaman", Date.now());'], ['@3:her', 'ekle', 17, '\n    var gecen = Date.now() - d.getNumber("zaman");'], ['@3:saat', 'ekle', 19, '    if (gecen > ENCOK.yesil * 1000) yak(c, "kirmizi");'], ['@3:binle', 'fare', '20:* 1000'], BAS('@4'), BAS('@4:doldu', BES), ['@4:kırmızı', 'kutla', 'oyun'], DEFT('@4:kimse')]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Muhafızın yolunda duvar var. Hale girerken o anki saati deftere yaz.',
      'Her turda bak. Beş saniye geçtiyse onu nöbet yerine koy ve sakinleştir, geçmediyse yürümeye devam etsin.',
    ], i: [['@0:hale', 'fare', '4:gec'], ['@0:saati', 'isaret', '8:d.setString("muhafiz", yeni);'], ['@1:bak', 'fare', '19:yuru'], ['@1:beş', 'fare', '2:donuyor'], ['@1:nöbet', 'fare', '1:NOBET']]},
    // ---- 2: isteğe süre ----
    {ad: 'garson', bolum: 'Süreli istek', gosteri: true, adim: 2, kod: PIZZA1, ortam: PIZZACI(1), duzen: 'esit', on: 0.4, art: 1, c: [
      ['Şimdi pizzacıyı kuralım. Pizza istedim, masaya geldi. Almazsam orada sonsuza kadar duruyor.', null, 0.2],
      ['Garsona bir iş kuruyorum. Yirmi saniye sonra gel, masayı topla. Eline beni değil, adımı veriyorum.', null, 0.2],
      ['Çünkü o gelene kadar ben çıkmış olabilirim. Ya da pizzamı çoktan yemişimdir. İkisini de soruyor, sonra topluyor.', null, 0.2],
      ['İstiyorum. On saniye, on saniye daha. Garson geldi, götürdü!', null, 0.3],
    ], i: [TEZGAH, BAS('@0:istedim'), ['@0:almazsam', 'fare', 'oyun'], ['@1:garsona', 'ekle', 9, '\n    ' + IS2()], ['@1:adımı', 'fare', '11:kim'], ['@2:çıkmış', 'yaz', 17, '    ' + SOR2 + '\n'], ['@2:sonra', 'ekle', 18, IC(TOPLA.slice(2)).join('\n')], BAS('@3'), BAS('@3:on', ON), BAS('@3:daha', ON), ['@3:geldi', 'fare', 'oyun'], ['@3:götürdü', 'kutla', 'oyun']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende, bu kez bir düello var. Ece’ye giden istek hiç düşmüyor. On beş saniye sonraya bir iş kur.',
      'O iş gelince baksın. Ece buradaysa ve istek duruyorsa silsin, ikinize de haber versin.',
    ], i: [['@0:ece’ye', 'fare', '8:setString'], ['@0:on', 'fare', '1:SURE'], ['@0:iş', 'isaret', '10:p.send("§7İstek gitti: §f" + kime);'], ['@1:o', 'fare', '14:dusur'], ['@1:o', 'isaret', '14:function dusur(c, kimden, kime)'], GOR('@1:haber')]},
    // ---- 3: eski iş ----
    {ad: 'eski', bolum: 'Eski iş hâlâ geliyor', gosteri: true, adim: 3, kod: PIZZA2, ortam: PIZZACI(2), duzen: 'oyun', on: 0.4, art: 1.1, c: [
      ['Aynı pizzacı. Pizza istedim, on saniye sonra aldım. Çok güzeldi, bir tane daha istiyorum.', null, 0.2],
      ['On saniye daha geçti. Pizzam gitti! Daha on saniyelikti, yirmi saniye durması gerekiyordu.', null, 0.3],
    ], i: [TEZGAH, BAS('@0:istedim'), BAS('@0:on', ON), BAS('@0:aldım', 'fonk/al'), BAS('@0:bir'), BAS('@1:on', ON), SOH('@1:gitti')]},
    {ad: 'fis', gosteri: true, adim: 3, kod: PIZZA2, ortam: PIZZACI(2), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Gelen, ilk pizzanın garsonuydu. Kurulan iş geri alınamaz, vakti gelince mutlaka gelir.',
      'Çözüm fiş numarası. Her siparişe yeni bir numara ver, garsonun eline de aynısını tutuştur.',
      'Garson gelir ve bakar. Elinde bir, masada iki. Demek ki ben eskiyim, der ve sessizce döner.',
      'Programcılar bu numaraya jeton der.',
    ], perde: {gorsel: [
      OYUN(330, 60, 720, 620, 'Pizzacı', {bak: [[0, 0.8, 1.6, 0, 6]], ek: [[0, [...SALON, ...PASTA(1)]], ['@0:mutlaka', PASTA(0)], ['@1', PASTA(1)]],
        canlilar: [KIM('Garson', 6.6, 5, {bit: '@1', yol: [[0, 7, 5], ['@0:kurulan', 7, 5], ['@0:mutlaka', 2, 4.9], ['@1', 7, 4.9]], salla: ['@0:mutlaka']}), KIM('Garson', 4.4, 5, {bas: '@1:garsonun', el: 'paper', yol: [['@1:garsonun', 6, 5], ['@2', 6, 5], ['@2:bakar', 2.2, 4.9], ['@2:sessizce', 2.2, 4.9], ['@3', 7.4, 5]], salla: ['@1:aynısını'], unlem: '@2:masada'}), KIM('Pizzacı', -1.6, 7.6, {salla: ['@1:fiş', '@2:masada']})]}),
      KUTU(1090, 250, 240, 'garson', 'turuncu', '@1:garsonun', [['@1:aynısını', '1']]), KUTU(1350, 250, 240, 'masa', 'sari', '@1:fiş', [['@1:numara#2', '1'], ['@2', '2']]),
      ...[['İlk garson hâlâ yolda', 'pembe', 6, '@1'], ['Her siparişe yeni numara', 'sari', '@1', '@2'], ['1 değil 2: eskimişim', 'turuncu', '@2', '@3'], ['Fiş numarası: jeton', 'yesil', '@3']].map(([yazi, r, an, son]) => B(0, 1920, 830, yazi, 134, r, an, son)),
    ]}},
    {ad: 'fis2', gosteri: true, adim: 3, kod: PIZZA2, ortam: PIZZACI(3), duzen: 'esit', on: 0.3, art: 1, c: [
      ['Siparişte fişi bir artırıyorum, çıkan sayıyı da garsona veriyorum.', null, 0.2],
      ['Masaya gelince tek bir soru daha. Numara aynı değilse, hiçbir şeye dokunma.', null, 0.2],
      ['Deniyorum. İstedim, on saniye sonra aldım, yeniden istedim. On saniye daha. Pizzam yerinde!', null, 0.3],
    ], i: [TEZGAH, ['@0:fişi', 'degistir', 6, 'p.getName();', 'p.getName(),\n    ' + FIS], ['@0:garsona', 'degistir', 12, 'kim);', 'kim, fis);'], ['@0:garsona', 'degistir', 15, 'kim)', 'kim, fis)'], ['@1:tek', 'ekle', 19, '    ' + FISSOR], BAS('@2:istedim'), BAS('@2:on', ON), BAS('@2:aldım', 'fonk/al'), BAS('@2:yeniden'), BAS('@2:on#2', ON), ['@2:yerinde', 'kutla', 'oyun']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Düelloda da aynı kaza var. Her isteğe yeni bir numara ver, numarayı da işe götür.',
      'Defterdeki numara artık onunki değilse, iş hiçbir şeye dokunmadan çıksın.',
    ], i: [['@0:her', 'fare', '6:kime'], ['@0:numara', 'isaret', '6:kime = rakip.getName();'], ['@0:işe', 'fare', '12:dusur'], ['@1:defterdeki', 'fare', '20:has'], ['@1:defterdeki', 'isaret', '20:' + VARMI]]},
    // ---- 4: soru ----
    {ad: 'soru', bolum: 'Kısa soru', soru: 4, duzen: 'soru', c: ['Kısa bir soru. Vakti gelen iş uyandı. Elinde dört numara var, defterde beş yazıyor. Bu ona ne söyler?']},
    {ad: 'tuzak', gosteri: true, adim: 3, kod: TUZAK, ortam: PIZZACI(4), duzen: 'kod', c: ['Küçük bir tuzak. Bu pizzacıda da fiş var, ama garson yine yeni pizzayı götürüyor. Numarayı çok geç alan satır hangisi? Üstüne dokun.'],
      dokun: {dogru: ['14:var fis = p.getStates().getNumber'], yakin: ['8:p.getStates().add', '16:topla(c2, kim, fis);', '12:c.scheduleScript'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    // ---- 5: bütün istek ----
    {ad: 'uc', bolum: 'Kapıdaki üç soru', gosteri: true, adim: 5, kod: B5, ortam: DUEL(), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Şimdi hepsi bir arada. Yeni bir komut da var, vazgeç. İsteğini geri alan, hemen yenisini yollayabilir.',
      'O yüzden vakti gelen iş kapıda üç soruya takılır. Ece burada mı? İstek duruyor mu? Numara benimki mi?',
      'Üçü de evetse, isteği düşürür. Biri bile hayırsa, sessizce döner.',
    ], perde: {gorsel: [
      OYUN(290, 60, 620, 620, 'Düello kapısı', {bak: [[0, 0.9, 1.4, 0, 3]], ek: [[0, KAPI5]], sohbet: [['@0:şimdi', '§7İstek gitti: §fEce'], ['@0:geri', '§7İsteğini geri aldın'], ['@0:yenisini', '§7İstek gitti: §fEce'], ['@2:düşürür', '§7İsteğin zaman aşımına uğradı']],
        canlilar: [{tur: 'player', ad: 'Ece', x: 4.6, z: 7.4, yon: 160, unlem: '@1:ece'}, KIM('İş', -5, 6, {el: 'paper', yol: [[0, -7, 6], ['@1', -7, 6], ['@1:kapıda', 1, 6.4], ['@2:evetse', 1, 6.4], ['@2:düşürür', 1, 11.4], ['@2:biri', 1, 11.4]], bit: '@2:biri', salla: ['@1:ece', '@1:istek', '@1:numara']}), KIM('İş', 1, 6.4, {el: 'paper', bas: '@2:biri', yol: [['@2:biri', 1, 6.4], ['@2:hayırsa', 1, 6.4], ['@2:döner', -7, 6]]})]}),
      KAGIT(940, 90, 690, 'Üç soru', [['Ece burada mı?', '@1:ece'], ['İstek duruyor mu?', '@1:istek'], ['Numara benimki mi?', '@1:numara']], '@1', [[1, '@1:ece'], [2, '@1:istek'], [3, '@1:numara']]),
      KAGIT(940, 90, 690, 'Hepsi bir arada', [['!duello Ece', '@0:şimdi'], ['!vazgec Ece', '@0:vazgeç'], ['!duello Ece', '@0:yenisini']], 4, null, '@1-6'),
      ...[['Vazgeç, hemen yeniden iste', 'sari', 6, '@1'], ['Vakti gelen iş kapıda', 'mavi', '@1', '@2'], ['Üç evet: isteği düşür', 'yesil', '@2', '@2:biri'], ['Bir hayır: sessizce dön', 'pembe', '@2:biri']].map(([yazi, r, an, son]) => B(0, 1920, 830, yazi, 134, r, an, son)),
    ]}},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende, iki fonksiyonu baştan yazıyorsun. Ece’yi bekleyen bir istek varsa, ikincisi açılmasın, nedenini söyle.',
      'Yoksa numarayı artır, deftere yaz, haber ver, işi kur. Düşüren fonksiyon da o üç soruyu sorsun.',
    ], i: [['@0:iki', 'fare', '3:istek'], ['@0:iki', 'isaret', '3:function istek(c, p, rakip)'], ['@0:nedenini', 'fare', 'gorev'], ['@1:düşüren', 'fare', '8:dusur'], ['@1:düşüren', 'isaret', '8:function dusur(c, kimden, kime, no)']]},
    // ---- 6: kapanış ----
    {ad: 'kapanis', bolum: 'Sunucu kapanınca', gosteri: true, adim: 6, kod: PIZZA3, ortam: PIZZACI(5, PKAPAT), duzen: 'oyun', on: 0.4, art: 1, c: [
      ['Pizzam masada. Garson yirmi saniye sonra gelecek. Tam bu sırada sunucuyu kapatıp açıyorum.', null, 0.2],
      ['On saniye geçti, yirmi geçti. Garson gelmiyor! Kapanınca sıradaki bütün işler silindi, defter ise yerinde.', null, 0.3],
    ], i: [TEZGAH, BAS('@0'), BAS('@0:sunucuyu', 'kapat/5'), BAS('@1', ON), BAS('@1:yirmi', ON), ['@1:gelmiyor', 'fare', 'oyun'], DEFT('@1:defter')]},
    {ad: 'firin', gosteri: true, adim: 6, kod: PIZZA3, ortam: PIZZACI(5, PKAPAT), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Fırını hatırla. Elektrik kesildi, zamanlayıcı sıfırlandı. Ekmek hâlâ içeride.',
      'Kâğıda on beş dakika yazdıysan işe yaramaz. Neyin on beş dakikası? Beşte çıkar yazdıysan, saate bakman yeter.',
      'Deftere süreyi değil, bitiş saatini yaz.',
    ], perde: {gorsel: [
      OYUN(300, 60, 680, 620, 'Fırın', {bak: [[0, 1, 2.6, 0, 1, 1.9]], ek: [[0, [...FIRIN, ...LAMP(1)]], ['@0:kesildi', LAMP(0)], ['@1', LAMP(1)]],
        canlilar: [{tur: 'villager', x: 2.8, z: 6.8, yon: 150, el: 'clock', bit: '@1:beşte', unlem: '@0:sıfırlandı'}, {tur: 'villager', x: 2.8, z: 6.8, yon: 60, el: 'clock', bas: '@1:beşte', bit: '@1:yeter'}, {tur: 'villager', x: 2.8, z: 6.6, yon: 180, el: 'bread', bas: '@1:yeter', salla: ['@1:yeter', '@2:bitiş']}],
        parcacik: [[8, 'flame', 1, 65.4, 7.8, 20, 0.3, 0.02], ['@0:kesildi', 'smoke', 1, 66.4, 7.8, 30, 0.4, 0.03], ['@1:yeter', 'happyVillager', 2.8, 66, 6.6, 24, 0.5, 0.1]]}),
      KAGIT(1010, 90, 610, 'Kâğıtta yazan', [['15 dakika', '@1:kâğıda'], ['17:00’de çıkar', '@1:beşte']], '@1', [[1, '@1:kâğıda'], [2, '@1:beşte']]), KUTU(1130, 200, 340, 'sayaç', 'turuncu', 4, [[6, '15'], ['@0:sıfırlandı', '0']], '@1-6'),
      ...[['Elektrik kesildi, sayaç sıfır', 'pembe', '@0:elektrik', '@1'], ['Süre: ne zamandan beri?', 'turuncu', '@1', '@1:beşte'], ['Bitiş saati: bak, yeter', 'mavi', '@1:beşte', '@2'], ['Süre değil, bitiş saati', 'yesil', '@2']].map(([yazi, r, an, son]) => B(0, 1920, 830, yazi, 134, r, an, son)),
    ]}},
    {ad: 'biter', gosteri: true, adim: 6, kod: PIZZA6, ortam: PIZZACI(6, {...PKAPAT, ...ACIK}), duzen: 'esit', on: 0.4, art: 1, c: [
      ['Siparişte bitiş saatini yazıyorum. Şimdi, artı süre. Bir tick elli milisaniyedir, o yüzden elliyle çarptım.', null, 0.2],
      ['Oyuncu girince deftere bakıyorum. Pizzası varsa, garson kalan süreyle yeniden kurulsun.', null, 0.2],
      ['İstedim, kapatıp açtım. On saniye geçiyor, biraz daha. Garson tam vaktinde geldi!', null, 0.3],
    ], i: [TEZGAH, ['@0:bitiş', 'ekle', 9, '    d.setNumber("biter", Date.now() + SURE * 50);'], ['@0:elliyle', 'fare', '10:SURE * 50'], ['@1:deftere', 'yaz', 19, '    if (p.getStates().has("pizza")) garson(c, p);'], ['@1:garson', 'fare', '19:garson'], BAS('@2:istedim'), BAS('@2:kapatıp', 'kapat/5'), BAS('@2:on', ON), BAS('@2:biraz', ON), ['@2:vaktinde', 'kutla', 'oyun']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. İstek açılırken bitiş saatini deftere yaz. Süre tick ile duruyor, elliyle çarpmayı unutma.',
      'Sonra giriş fonksiyonunu doldur. Giren oyuncuyu bekleyen bir istek varsa, süresini yeniden kur.',
    ], i: [['@0:bitiş', 'fare', '8:setString'], ['@0:bitiş', 'isaret', '8:d.setString("duello", p.getName());'], ['@0:süre', 'fare', '1:SURE'], ['@1:giriş', 'fare', '15:girdi'], ['@1:giriş', 'isaret', '15:function girdi(c)'], ['@1:süresini', 'fare', '12:sureKur']]},
    // ---- 7: geri sayım ----
    {ad: 'iki', bolum: 'Zor hali: geri sayım', gosteri: true, adim: 7, kod: B7, ortam: DUEL({...ACIK, ...KON7}), duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Kalan süre ekranda da görünsün. İlk akla gelen, yanına ikinci bir sayaç koymak.',
      'Ama iki ayrı saat bir gün ayrı düşer. Ekranda sıfır yazar, istek hâlâ durur.',
      'Tek saat yeter, defterdeki bitiş saati. Her saniye ona bak. Kaldıysa ekrana yaz, bittiyse düşür.',
    ], perde: {gorsel: [
      OYUN(330, 60, 720, 620, 'Ece’nin ekranı', {bak: [[0, 0.5, 2, 0, 4]], ek: [[0, KAPI5]], canlilar: [{tur: 'player', ad: 'Oyuncu', x: 0.6, z: 6.4, yon: 180, el: 'iron_sword', salla: ['@0:ekranda', '@2:düşür']}, {tur: 'pig', x: -4, z: 7, yon: 150}],
        aksiyon: [['@0:ekranda', '§6Düello isteği: §f3 sn', '@0:akla'], ['@0:akla', '§6Düello isteği: §f2 sn', '@1'], ['@1', '§6Düello isteği: §f1 sn', '@1:sıfır'], ['@1:sıfır', '§6Düello isteği: §f0 sn', '@2'], ['@2:her', '§6Düello isteği: §f2 sn', '@2:kaldıysa'], ['@2:kaldıysa', '§6Düello isteği: §f1 sn', '@2:bittiyse']], sohbet: [['@2:düşür', '§7Düello isteği düştü']]}),
      KUTU(1090, 250, 240, 'ekran', 'turuncu', '@0:ikinci', [['@0:ikinci', '2'], ['@1', '1'], ['@1:sıfır', '0']], '@2-6'), KUTU(1350, 250, 240, 'istek', 'pembe', 4, [[8, 'VAR']], '@2-6'), KUTU(1160, 220, 360, 'biter', 'yesil', '@2', [['@2:defterdeki', '17:00']]),
      ...[['Ekranda da görünsün', 'mavi', 6, '@0:ilk'], ['İkinci bir sayaç mı?', 'turuncu', '@0:ilk', '@1:ekranda'], ['Ekran 0, istek duruyor', 'pembe', '@1:ekranda', '@2'], ['Tek saat, tek döngü', 'yesil', '@2']].map(([yazi, r, an, son]) => B(0, 1920, 830, yazi, 134, r, an, son)),
    ]}},
    {ad: 'soguyor', gosteri: true, adim: 7, kod: PIZZA7, ortam: PIZZACI(7), duzen: 'esit', on: 0.4, art: 1.1, c: [
      ['Pizzada deneyelim. Bitişten şimdiyi çıkarıyorum, bine bölüp yukarı yuvarlıyorum. Kalan saniye bu.', null, 0.2],
      ['Bittiyse masa toplansın. Bitmediyse ekrana yazıp bir saniye sonra yine geliyorum.', null, 0.2],
      ['İstiyorum. Yirmi, on dokuz, on sekiz. İleri alıyorum. Sayan da toplayan da aynı döngü!', null, 0.3],
    ], i: [TEZGAH, ['@0:bitişten', 'yaz', 9, '    ' + SAY7[0] + '\n'], ['@1:bittiyse', 'ekle', 10, '    ' + SAY7[1]], ['@1:bitmediyse', 'ekle', 11, '    ' + SAY7[2]], ['@1:bir', 'ekle', 12, '    ' + SAY7[3]], BAS('@2'), ['@2:yirmi', 'fare', 'oyun'], BAS('@2:ileri', ON), BAS('@2:toplayan', ON), ['@2:aynı', 'kutla', 'oyun']]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Sayan fonksiyonun içi boş. İstek yoksa ya da numara eskiyse dursun, süre bittiyse düşürsün.',
      'Yoksa kalan saniyeyi ikinizin de ekranına yazsın ve bir saniye sonra yine gelsin.',
    ], i: [['@0:sayan', 'fare', '3:say'], ['@0:sayan', 'isaret', '3:function say(c, kime, no)'], ['@0:süre', 'fare', '1:SURE'], GOR('@1:ekranına')]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kod: C7, ortam: DUEL({...ACIK, ...KON7}), duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Hale girerken saati yaz, süresi dolana başka bir çıkış ver.',
      'Kurulan iş geri alınamaz. Eskiyip eskimediğini numarasından anlar.',
      'Sunucu kapanınca işler gider, defter kalır. Süreyi değil, bitiş saatini yaz.',
      'Sayan da düşüren de tek döngü olsun.',
      'Haber vermeyeceksen, defterdeki satıra süre vermek bile yeter. Vakti gelince Mappet onu kendisi siler.',
    ], perde: {gorsel: OZET([['Her halin bir süresi olsun', '@0:hale'], ['Eski işi jetonundan tanı', '@1'], ['Süreyi değil, bitiş saatini yaz', '@2'], ['Sayan ve düşüren tek döngü', '@3'], ['Haber gerekmiyorsa: setExpiry', '@4']], 66)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık hiçbir bekleyişin sonsuza kadar sürmüyor, eline sağlık! Sıradaki derste aynı parkurda yirmi kişi koşacak, tek makineyi herkese ayrı ayrı çalıştıracağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos', eksik: 's1-bos'},
      durum: [
        {hata: null, kod: 'Date\\.now(?!\\s*\\()', ad: 's1-parantez', yer: '~Date.now', yazi: 'Saati sormak için parantez ister: Date.now()'}, {hata: null, kod: 'NOBET\\.y', ad: 's1-y', yer: '~NOBET.y', yazi: 'Yükseklik tabloda yok, 64 yaz: g.setPosition(NOBET.x, 64, NOBET.z)'}, {hata: null, kod: 'setString\\(\\s*"muhafiz_zaman"', ad: 's1-sayi', yer: '~"muhafiz_zaman"', yazi: 'Saat bir sayı: setNumber("muhafiz_zaman", Date.now())'},
        {hata: null, kod: 'ENCOK\\.hal', ad: 's1-koseli', yer: '~ENCOK.hal', yazi: 'Kutudaki adla bakmak için köşeli parantez: ENCOK[hal]'}, {kod: 'getNumber\\("muhafiz_zaman"\\) *- *Date', ad: 's1-eksi', yer: '~getNumber("muhafiz_zaman")'}, {kod: 'function don\\((?:(?!function main)[\\s\\S])*setNumber\\(', ad: 's1-herturda', yer: '~setNumber'},
        {kod: '"muhafiz_zaman"', yok: 'setNumber', ad: 's1-saatyok', yer: '~setString("muhafiz"', iyi: true}, {kod: 'setNumber\\("muhafiz_zaman"', yok: 'getNumber', ad: 's1-yarim', yer: '~if (yuru', iyi: true}, {neden: '^Daha dört', kod: 'Date\\.now\\(\\) *- *d\\.getNumber\\("muhafiz_zaman"\\) *<', ad: 's1-kucuk', yer: '~Date.now() -'}, {neden: '^Daha dört', ad: 's1-bin', yer: '~Date.now() -'},
        {neden: '^Altı saniye', kod: 'setPosition\\(NOBET', ad: 's1-hal', yer: '~setPosition(NOBET', iyi: true}, {neden: '^Muhafız z', ad: 's1-yer', yer: '~Date.now() -', iyi: true}, {neden: '^Yol açık', ad: 's1-yurumedi', yer: '~yuru(', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-bos', eksik: 's2-dusurbos'},
      durum: [
        {kod: 'dusur\\(c, kimden, kime\\)\\s*\\{\\s*var p[^;]*;\\s*\\}', yok: 'scheduleScript', ad: 's2-bos'}, {hata: null, kod: 'scheduleScript\\([^,\\n]*, *dusur\\(', ad: 's2-hemen', yer: '~scheduleScript', yazi: 'Sonraya bırakmak için sar: function (c2) { dusur(c2, kimden, kime); }'}, {hata: null, kod: 'dusur\\(c2?, *p, *rakip', ad: 's2-ad', yer: '~dusur(c', yazi: 'Oyuncunun kendisini değil adını götür: dusur(c2, kimden, kime)'},
        {kod: 'scheduleScript\\(\\s*(?:15|SURE */ *20)\\s*,', ad: 's2-saniye', yer: '~scheduleScript'}, {kod: 'function dusur\\((?:(?!function kabul)[\\s\\S])*\\bp\\.getStates', ad: 's2-kimin', yer: '~p.getStates'}, {kod: '(?:\\|\\||if \\() *r\\.getStates\\(\\)\\.has\\("duello"\\) *\\) *return', ad: 's2-ters', yer: '~r.getStates().has'},
        {neden: '^15 saniye', yok: 'scheduleScript', ad: 's2-kurulmadi', yer: '~İstek gitti', iyi: true}, {neden: '^15 saniye', ad: 's2-dusurbos', yer: '~function dusur', iyi: true}, {neden: '^İsteyene zaman', ad: 's2-haber', yer: '~reset("duello")', iyi: true},
        {neden: '^Düello başladığı', ad: 's2-sorusuz', yer: '~function dusur', iyi: true}, {neden: '^Zamanlanmış işte', ad: 's2-cikti', yer: '~r = c.getServer', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-bos', eksik: 's3-sorusuz'},
      durum: [
        {hata: null, kod: 'function *\\(c2\\)[^;\\n]*getNumber', ad: 's3-gec', yer: '~scheduleScript', yazi: 'Numarayı iş kurulurken al, işin içinde değil.'}, {kod: 'function istek\\((?:(?!function dusur)[\\s\\S])*\\.reset\\("duello"\\)', ad: 's3-iptal', yer: '~reset("duello")'}, {kod: 'getNumber\\("duello_no"\\) *={2,3} *no *\\) *return', ad: 's3-ters', yer: '~getNumber("duello_no")'},
        {kod: '\\bno *= *p\\.getStates', ad: 's3-kimin', yer: '~p.getStates().'}, {kod: '\\bno *= *rakip\\.getStates\\(\\)\\.getNumber\\("duello_no"\\)(?! *\\+)', ad: 's3-artmiyor', yer: '~getNumber("duello_no")'}, {neden: '^Zamanlanmış işte', kod: 'function dusur\\(c, *kimden, *kime *\\)', ad: 's3-param', yer: '~function dusur', iyi: true}, {neden: '^Zamanlanmış işte', ad: 's3-saklamadi', yer: '~duello_no', iyi: true},
        {kod: 'duello_no', neden: '^İkinci istek 16', yok: 'dusur\\(c2, *kimden, *kime, *\\w', ad: 's3-yollanmadi', yer: '~scheduleScript', iyi: true}, {kod: 'duello_no', neden: '^İkinci istek daha', ad: 's3-sorusuz', yer: '~has("duello")) return', iyi: true}, {neden: '^İkinci istek 16', ad: 's3-tutmuyor', yer: '~duello_no'},
      ],
    },
    4: {soru: ['s4-iptal', 's4-dogru', 's4-sure'], ipucu: ['s4-ipucu']},
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos', hicsohbet: 's5-bos', eksik: 's5-dusurbos'},
      durum: [
        {kod: 'istek\\(c, p, rakip\\)\\s*\\{\\s*\\}', ad: 's5-bos'}, {kod: 'function istek\\((?:(?!function dusur)[\\s\\S])*\\bp\\.getStates\\(\\)\\.setString', ad: 's5-kimin', yer: '~p.getStates().setString'}, {neden: '^Ece.nin defterindeki', ad: 's5-alan', yer: '~function istek', iyi: true}, {neden: '^Bekleyen istek', ad: 's5-bekleyen', yer: '~function istek', iyi: true}, {neden: '^İkinci istek açılmadı', ad: 's5-neden', yer: '~has("duello")', iyi: true},
        {neden: '^Yeni istek 7', ad: 's5-jeton', yer: '~function dusur', iyi: true}, {neden: '^Zamanlanmış işte', ad: 's5-cikti', yer: '~function dusur', iyi: true}, {neden: '^Yeni istek kendi', yok: 'scheduleScript', ad: 's5-kurulmadi', yer: '~function istek', iyi: true}, {neden: '^Yeni istek kendi', kod: 'dusur\\(c, kimden, kime(?:, *no)?\\)\\s*\\{\\s*\\}', ad: 's5-dusurbos', yer: '~function dusur', iyi: true},
        {neden: '^Yeni istek kendi', yok: 'zaman a[sş]', ad: 's5-haber', yer: '~reset("duello")', iyi: true}, {neden: '^Yeni istek kendi', ad: 's5-numara', yer: '~duello_no'}, {neden: '^Ece isteği kabul', ad: 's5-kabul', yer: '~function dusur', iyi: true}, {neden: '^Ece oyunda', ad: 's5-cikti', yer: '~function dusur', iyi: true},
        {neden: '^İlk istek 15', ad: 's5-erken', yer: '~duello_no'},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos', eksik: 's6-girdi'},
      durum: [
        {hata: null, kod: 'sureKur\\( *c *\\)', ad: 's6-kime', yer: '~sureKur(c)', yazi: 'Kimin süresi? sureKur(c, p)'}, {kod: 'sureKur\\(c, *rakip\\);(?:(?!function girdi)[\\s\\S])*duello_biter', ad: 's6-sira', yer: '~setNumber("duello_biter"'}, {kod: 'function istek\\((?:(?!function girdi)[\\s\\S])*\\bp\\.getStates\\(\\)\\.setNumber', ad: 's6-kimin', yer: '~p.getStates().setNumber'}, {kod: 'function girdi\\((?:(?!function kabul)[\\s\\S])*duello_biter', ad: 's6-bastan', yer: '~setNumber("duello_biter"'},
        {kod: 'function girdi\\((?:(?!function kabul)[\\s\\S])*(?:dusur\\(|reset\\()', ad: 's6-hemen', yer: '~function girdi'}, {kod: 'SURE *\\* *1000', ad: 's6-bin', yer: '~* 1000'}, {neden: '^İstek açılır', yok: 'setNumber\\("duello_biter"', ad: 's6-bos'}, {neden: '^İstek açılır', kod: 'setNumber\\("duello_biter", *Date\\.now\\(\\) *\\)', ad: 's6-simdi', yer: '~setNumber("duello_biter"'}, {neden: '^İstek açılır', ad: 's6-sure', yer: '~setNumber("duello_biter"'},
        {neden: '^Toplam 12', ad: 's6-elli', yer: '~setNumber("duello_biter"'}, {neden: '^Sunucu yeniden', ad: 's6-girdi', yer: '~function girdi', iyi: true},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-bos', eksik: 's7-bos'},
      durum: [
        {kod: 'say\\(c, kime, no\\)\\s*\\{\\s*var r = [^;]*;\\s*\\}', ad: 's7-bos'}, {neden: '^5 saniyede ekrana 0', kod: 'say\\(c, kime, no\\)(?:(?!function girdi)[\\s\\S])*\\.send\\(', ad: 's7-bar', yer: '~.send('}, {neden: '^5 saniyede ekrana 1 ', ad: 's7-tek', yer: '~sendActionBar', iyi: true}, {neden: '^5 saniyede ekrana 0', ad: 's7-yazmadi', yer: '~function say', iyi: true}, {neden: '^5 saniyede ekrana', ad: 's7-sik', yer: '~scheduleScript'},
        {neden: '^15.ten geriye', yok: '/ *1000', ad: 's7-bin', yer: '~duello_biter'}, {neden: '^15.ten geriye', ad: 's7-sayi', yer: '~duello_biter'}, {neden: '^Bekleyen oyuncu', ad: 's7-isteyen', yer: '~sendActionBar', iyi: true}, {neden: '^Sayaç bitti', ad: 's7-dusur', yer: '~sendActionBar', iyi: true}, {neden: '^Zamanlanmış işte', ad: 's7-cikti', yer: '~r = c.getServer', iyi: true},
        {neden: '^5 saniyede \\d+ yazı geldi', ad: 's7-jeton', yer: '~r = c.getServer', iyi: true}, {neden: '^(?:Ece kabul|İstek düştü)', ad: 's7-kabul', yer: '~r = c.getServer', iyi: true},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! O satır yirmi saniye sonra okunuyor. O zaman masada yeni fiş var, numara hep tutuyor. Fişi iş kurulurken almalı.'], i: [['@0:o', 'fare', '14:var fis'], ['@0:fişi', 'etiket', '14:var fis', 'Bir üst kata taşı', 'yesil']]},
    'dokun-yakin': {c: ['Çok yakınsın, o satır sağlam. Yirmi saniye sonra çalışan kısmın içine bak. Numarayı orada kim soruyor?'], i: [['@0:yirmi', 'odak', [12, 13, 14, 15, 16, 17]]]},
    'dokun-uzak': {c: ['Orası değil. Garsona iş kurulan yere bak. Numara ne zaman okunuyor?'], i: [['@0:garsona', 'odak', [12, 13, 14, 15, 16, 17]]]},
    // ---- 1. Takılan muhafız ----
    's1-dogru': {c: ['Süreyi koydun! Duvara dayandı, beş saniye uğraştı.', ['Süresi doldu ve nöbet yerine geçti, bak! Hiçbir hal artık sonsuza kadar sürmüyor.', null, 0.2]], i: [KUT, ['@0:duvara', 'kamera', YANDAN, 1.2], ['@1', 'kamera', YANDAN, 0.1, YANDAN], ['@1:nöbet', 'fare', 'oyun'], DEFT('@1:hiçbir')]},
    's1-bos': {c: ['Muhafız hâlâ duvarın önünde bekliyor. İlk iş, hale girerken o anki saati deftere yazmak.'], i: [['@0:muhafız', 'fare', 'oyun'], ['@0:hale', 'isaret', '8:d.setString("muhafiz", yeni);']]},
    's1-parantez': {c: ['Saati soran işin sonunda parantez yok. Parantezsiz yazınca saati değil, işin kendisini alırsın.'], i: YER('@0')},
    's1-y': {c: ['Nöbet yeri tablosunda yükseklik yok, boş geldi. Ortadaki sayıya altmış dört yaz.'], i: YER('@0')},
    's1-sayi': {c: ['Saat bir sayıdır, sen onu yazı olarak sakladın. Deftere sayı koyan emri kullan.'], i: YER('@0')},
    's1-koseli': {c: ['Noktayla yazınca tabloda hal adında bir satır arar, bulamaz. Kutunun içindeki adla aramak için köşeli parantez koy.'], i: YER('@0:köşeli')},
    's1-eksi': {c: ['Çıkarma ters duruyor, sonuç hep eksi. Şimdiki saatten, girdiği saati çıkar.'], i: YER('@0')},
    's1-herturda': {c: ['Saati her turda yeniden yazıyorsun, süre hep sıfırdan başlıyor. Onu yalnız hale girerken, geçiş fonksiyonunda yaz.'], i: [...YER('@0'), ['@0:geçiş', 'fare', '4:gec']]},
    's1-saatyok': {c: ['Süreye bakıyorsun, ama saati deftere yazan yok. Boş satır sıfır sayılır, süre hemen dolar. Hale girerken saati yaz.'], i: YER('@0:hale')},
    's1-yarim': {c: ['Saat deftere yazılıyor, güzel. Şimdi her turda ona bak. Beş saniye geçtiyse başka bir çıkış ver.'], i: [DEFT('@0'), ...YER('@0:şimdi')]},
    's1-kucuk': {c: ['İşaret ters dönmüş, süre dolmadan ışınlandı. Geçen süre, sınırdan büyükse çalışsın.'], i: YER('@0')},
    's1-bin': {c: ['Muhafız hemen ışınlandı. Saat milisaniyeyle sayılır, sen saniyeyle karşılaştırdın. Tablodaki sayıyı binle çarp.'], i: YER('@0:tablodaki')},
    's1-hal': {c: ['Muhafız yerinde, ama hali hâlâ dönüyor. Işınladıktan sonra onu sakin hale geçir.'], i: [DEFT('@0:hali'), ...YER('@0:ışınladıktan')]},
    's1-yer': {c: ['Süre dolunca sakinleşti, ama hâlâ duvarın önünde. Onu nöbet yerine de koy.'], i: [['@0:hâlâ', 'fare', 'oyun'], ...YER('@0:onu')]},
    's1-yurumedi': {c: ['Yol açıkken de yürümüyor. Süre dolmadıysa eski iş sürsün, adım atsın.'], i: YER('@0:süre')},
    's1-ipucu': {c: ['Saati her turda değil, hale girerken bir kez yaz. Yeri, halin deftere yazıldığı satırın altı.'], i: [['@0:yeri', 'fare', '8:setString']]},
    's1-ipucu2': {c: ['Geçen süre, şimdiki saatten defterdekini çıkarınca çıkar. Beş saniye, beş bin eder.'], i: [['@0:beş', 'fare', '2:donuyor']]},
    's1-goster': {gosteri: true, kod: B1, ortam: NOBET({kontrol: [['sonra', 80, '4 sn geç']]}), duzen: 'esit', c: [
      ['Hale girerken saati yazıyorum.', null, 0.2], ['Her turda soruyorum. Beş saniyeyi geçtiyse yerine koy, sakinleştir. Geçmediyse yürü.', null, 0.2], ['Çalıştırıyorum. Duvara dayandı, bekliyoruz.', null, 0.2], ['Süre doldu, yerine geçti!', null, 0.4],
    ], i: [['@0:saati', 'ekle', 8, '    ' + SAAT], ['@1:soruyorum', 'ekle', 19, IC(DOLU1().slice(0, 5)).join('\n')], ['@1:geçmediyse', 'arasina', 25, 'if (yuru', 'else '], ['@2', 'fare', 'calistir'], ['@2', 'sohbet'], ['@2:duvara', 'kamera', YANDAN, 1], ['@3', 'kamera', YANDAN, 0.1, YANDAN], BAS('@3', 'sonra/80'), ['@3:geçti', 'fare', 'oyun']]},
    // ---- 2. İsteğe süre ----
    's2-dogru': {c: ['İsteğin artık bir ömrü var! On saniye geçiyorum, beş saniye daha.', ['Düştü! Ece şimdi kabul etse bile düello başlamaz.', null, 0.3]], i: [KUT, BAS('@0:on', ON), BAS('@0:beş', BES), SOH('@1'), BAS('@1:kabul', KAB)]},
    's2-bos': {c: ['İstek hâlâ sonsuza kadar bekliyor. İsteğin sonuna, on beş saniye sonra çalışacak bir iş kur.'], i: [['@0:isteğin', 'isaret', '10:p.send("§7İstek gitti: §f" + kime);']]},
    's2-hemen': {c: ['Düşüren fonksiyon sonraya kalmadı, hemen çalıştı. Onu küçük bir fonksiyonun içine sar, öyle ver.'], i: YER('@0:onu')},
    's2-ad': {c: ['İşe oyuncunun kendisini verdin. O gelene kadar çıkmış olabilir. Adını götür, orada yeniden ara.'], i: YER('@0')},
    's2-saniye': {c: ['İstek çok erken düştü. Süre tick ile sayılır, saniyede yirmi tane. Üstteki süre kutusunu kullan.'], i: [...YER('@0'), ['@0:üstteki', 'fare', '1:SURE']]},
    's2-kimin': {c: ['İsteyenin defterine bakıyorsun. İstek ise Ece’nin defterinde yazıyor. Oradan sil.'], i: YER('@0')},
    's2-ters': {c: ['Soru ters dönmüş, istek dururken çıkıyor. İstek yoksa çıkmalı. Başına bir ünlem koy.'], i: YER('@0')},
    's2-kurulmadi': {c: ['Düşüren fonksiyon hazır, ama onu çağıran yok. İsteğin sonunda, süre dolunca çalışacak işi kur.'], i: YER('@0:isteğin')},
    's2-dusurbos': {c: ['İş vaktinde geliyor, ama isteğe dokunmuyor. Düşüren fonksiyonda, Ece’nin defterindeki isteği sil.'], i: YER('@0:düşüren')},
    's2-haber': {c: ['İstek düştü, güzel. Ama isteyenin haberi yok. Ona, zaman aşımına uğradı diyen bir mesaj gönder.'], i: YER('@0:ona')},
    's2-sorusuz': {c: ['Ece kabul etmişti, yine de zaman aşımı haberi geldi. Silmeden önce sor. İstek hâlâ duruyor mu?'], i: YER('@0:silmeden')},
    's2-cikti': {c: ['Ece çıkınca script durdu, çünkü olmayan birinin defterini istedin. Oyuncu burada değilse çık.'], i: YER('@0:oyuncu')},
    's2-ipucu': {c: ['On beş saniye, üç yüz tick eder. Üstteki kutu bunu zaten tutuyor.'], i: [['@0:üstteki', 'fare', '1:SURE']]},
    's2-ipucu2': {c: ['Düşüren fonksiyon iki şey sorar. Ece burada mı, istek duruyor mu? İkisi de evetse siler ve haber verir.'], i: [['@0:düşüren', 'fare', '14:dusur']]},
    's2-goster': {gosteri: true, kod: B2, ortam: DUEL(), duzen: 'esit', c: [
      ['İsteğin sonunda işi kuruyorum. İki adı da yanına alıyor.', null, 0.2], ['Gelince soruyor. Ece yoksa ya da istek yoksa çık. Varsa sil, haber ver.', null, 0.2], ['İstek yolladım, on beş saniye geçiyor. Ece geç kaldı!', null, 0.3],
    ], i: [['@0:işi', 'yaz', 11, '\n    ' + IS()], ['@1:soruyor', 'yaz', 19, '    ' + VARMI + '\n'], ['@1:varsa', 'ekle', 20, IC(SON.slice(1)).join('\n')], YOLLAR('@2'), BAS('@2:on', ON), BAS('@2:geçiyor', BES), BAS('@2:ece', KAB), SOH('@2:kaldı')]},
    // ---- 3. Jeton ----
    's3-dogru': {c: ['Jetonu taktın! On saniye geçti, yeniden istiyorum, beş saniye daha.', ['Eski iş geldi, numarasına baktı ve döndü. Ece kabul ediyor, düello başladı!', null, 0.3]], i: [KUT, BAS('@0:on', ON), ['@0:yeniden', 'sohbetyaz', '!duello Ece'], BAS('@0:daha', BES), SOH('@1'), BAS('@1:kabul', KAB), ['@1:başladı', 'kutla', 'sohbet']]},
    's3-bos': {c: ['İlk isteğin işi ikincisini hâlâ siliyor. İstek açılırken Ece’nin defterindeki numarayı bir artır.'], i: [['@0:istek', 'isaret', '6:kime = rakip.getName();']]},
    's3-gec': {c: ['Numarayı on beş saniye sonra okuyorsun. O zaman defterde yeni numara var, hep tutar. İşi kurmadan önce al.'], i: YER('@0')},
    's3-iptal': {c: ['Defteri temizlemek eski işi durdurmaz, o yine gelir. Kurulan iş geri alınamaz. Ona bir numara ver ki eskidiğini anlasın.'], i: YER('@0')},
    's3-ters': {c: ['Koşul ters dönmüş. Numarası tutan iş çıkıyor, eskiyen iş siliyor. Numaralar farklıysa çıksın.'], i: YER('@0')},
    's3-kimin': {c: ['Numarayı isteyenin defterinde artırdın, ama Ece’nin defterinde arıyorsun. İkisi de Ece’ninki olsun.'], i: YER('@0')},
    's3-artmiyor': {c: ['Numarayı okuyorsun, ama artırmıyorsun. Her istek aynı numarayı alır. Önce bir ekle, çıkan sayıyı sakla.'], i: YER('@0')},
    's3-param': {c: ['Numarayı yolladın, ama düşüren fonksiyon onu almıyor. Parantezine dördüncü adı ekle.'], i: YER('@0:parantezine')},
    's3-saklamadi': {c: ['Numara arttı, ama çıkan sayıyı bir kutuya koymadın. Başına bir ad yaz, işe o adı götür.'], i: YER('@0')},
    's3-yollanmadi': {c: ['Fonksiyon numara bekliyor, iş ise eli boş geliyor. Çağırırken numarayı da yanına ver.'], i: YER('@0:çağırırken')},
    's3-sorusuz': {c: ['Numara hazır, ama ona bakan yok. Silmeden önce sor. Defterdeki numara hâlâ benimki mi?'], i: YER('@0:silmeden')},
    's3-tutmuyor': {c: ['Artık hiçbir istek düşmüyor, demek ki numaralar hiç tutmuyor. İki yerde de aynı satıra mı bakıyorsun?'], i: YER('@0:iki')},
    's3-ipucu': {c: ['Deftere ekleyen emir hem artırır, hem de yeni sayıyı geri verir. Onu bir kutuya koy.'], i: [['@0:onu', 'fare', '6:kime']]},
    's3-ipucu2': {c: ['Dört yer değişecek. Numarayı al, işe ver, fonksiyonun parantezine ekle, silmeden önce karşılaştır.'], i: [['@0:işe', 'fare', '12:dusur'], ['@0:fonksiyonun', 'fare', '15:dusur']]},
    's3-goster': {gosteri: true, kod: C2, ortam: DUEL(), duzen: 'esit', c: [
      ['Her istekte numarayı artırıp saklıyorum. İşe veriyorum, fonksiyon da alıyor.', null, 0.2], ['Silmeden önce, defterdeki hâlâ benimki mi?', null, 0.2], ['İstek yolladım, on saniye sonra bir daha. Eski iş geldi ve döndü. Ece kabul etti!', null, 0.3],
    ], i: [['@0:numarayı', 'degistir', 6, 'getName();', 'getName(),\n        ' + NO], ['@0:işe', 'degistir', 13, 'kime)', 'kime, no)'], ['@0:fonksiyon', 'degistir', 16, 'kime)', 'kime, no)'], ['@1:defterdeki', 'ekle', 21, '    ' + JETON], YOLLAR('@2'), BAS('@2:on', ON), YOLLAR('@2:bir'), BAS('@2:eski', BES), BAS('@2:ece', KAB), SOH('@2:kabul')]},
    // ---- 4. Soru ----
    's4-dogru': {c: ['Evet. Kurulduğundan beri yeni bir istek açılmış. Kararı da iş kendisi verir, numara tutmuyorsa çekilir.']},
    's4-iptal': {c: ['İş çalışıyor zaten, bu soruyu soran o. Kurulan işi durduran bir emir yok. Peki numaranın değişmesi ne demek?']},
    's4-sure': {c: ['Bu bir süre değil, sıra numarası. Büyüklüğüne değil, aynı olup olmadığına bakılır. Aynı değilse ne olmuş?']},
    's4-ipucu': {c: ['Garsonu düşün. Elinde eski fiş, masada yeni fiş var.']},
    // ---- 5. Bütün istek ----
    's5-dogru': {c: ['İkisini de baştan yazdın! Vazgeçip hemen yeniden istiyorum.', ['Yeni istek kendi süresini yaşıyor. Hangi sırayla gelirse gelsin, eski iş ona dokunamaz.', null, 0.2]], i: [KUT, ['@0:vazgeçip', 'sohbetyaz', '!vazgec Ece'], ['@0:yeniden', 'sohbetyaz', '!duello Ece'], SOH('@1')]},
    's5-bos': {c: ['İstek açılmıyor, çünkü fonksiyonun içi boş. İlk iş, Ece’nin defterine isteyenin adını yazmak.'], i: [['@0:fonksiyonun', 'isaret', '3:function istek(c, p, rakip)']]},
    's5-kimin': {c: ['İsteği kendi defterine yazdın. Kabul eden Ece, o yüzden onun defterinde durmalı.'], i: YER('@0')},
    's5-alan': {c: ['Fonksiyon çalıştı, ama Ece’nin defterinde isteyenin adı yok. Düello satırına o adı yaz.'], i: YER('@0:düello')},
    's5-bekleyen': {c: ['İstek gidiyor! Ama biri beklerken ikincisi de gitti. En başta sor, bekleyen varsa söyle ve çık.'], i: YER('@0:en')},
    's5-neden': {c: ['İkinci istek açılmadı, doğru. Ama isteyen nedenini bilmiyor. Çıkarken ona bir mesaj gönder.'], i: YER('@0:çıkarken')},
    's5-jeton': {c: ['Vazgeçilen isteğin işi, yenisini sildi. İşin elinde bir numara olsun, düşürmeden önce karşılaştır.'], i: YER('@0:düşürmeden')},
    's5-cikti': {c: ['Ece çıkmışken iş yine de çalışmaya kalktı. İlk soru bu olsun. Ece burada değilse çık.'], i: YER('@0:ilk')},
    's5-kurulmadi': {c: ['İstek açılıyor, ama onu düşürecek iş yok. Sonuna, süre dolunca çalışacak işi kur.'], i: YER('@0:sonuna')},
    's5-dusurbos': {c: ['İlk fonksiyon tamam! İş vaktinde geliyor, ama ne yapacağını bilmiyor. Şimdi düşüren fonksiyonu doldur.'], i: YER('@0:şimdi')},
    's5-haber': {c: ['İstek düşüyor, ama isteyen duymuyor. Ona, zaman aşımına uğradı diyen bir mesaj gönder.'], i: YER('@0:ona')},
    's5-numara': {c: ['İstek hiç düşmüyor, demek ki iş her seferinde geri dönüyor. Artırdığın numara ile karşılaştırdığın aynı satırda mı?'], i: YER('@0:artırdığın')},
    's5-kabul': {c: ['Ece kabul etmişti, süre dolunca yine de düştü haberi geldi. Silmeden önce, istek duruyor mu diye sor.'], i: YER('@0:silmeden')},
    's5-erken': {c: ['Reddedilen ikinci istek de numarayı artırdı. İlkinin işi, kendi numarasını artık bulamıyor. Numarayı, bekleyen var mı diye sorduktan sonra artır.'], i: YER('@0:sorduktan')},
    's5-ipucu': {c: ['Önceki iki adımın kodu işine yarar. Yeni olan tek satır, baştaki soru. Bekleyen var mı?'], i: [['@0:baştaki', 'fare', '3:istek']]},
    's5-ipucu2': {c: ['Vazgeçmek yalnız defterdeki satırı siler, iş sırada kalır. Onu durduran tek şey numara sorusudur.'], i: [['@0:onu', 'fare', '8:dusur']]},
    's5-goster': {gosteri: true, kod: B5, ortam: DUEL(), duzen: 'esit', c: [
      ['Bekleyen varsa söyle ve çık. Yoksa numarayı artır, yaz, haber ver.', null, 0.2], ['Süre dolunca çalışacak işi kur.', null, 0.2], ['Düşüren fonksiyonda üç soru. Üçü de evetse sil ve haber ver.', null, 0.2], ['İstedim, vazgeçtim, yeniden istedim. On beş saniye boyunca güvende.', null, 0.3],
    ], i: [['@0:bekleyen', 'yaz', 5, '    ' + BEKLER], ['@0:numarayı', 'ekle', 5, IC(['', ...ADLARNO]).join('\n')], ['@0:yaz', 'ekle', 9, IC(['', ...YOLLA]).join('\n')], ['@1:işi', 'ekle', 13, '\n    ' + IS(', no')], ['@2:düşüren', 'yaz', 20, IC(BUL).join('\n')], ['@2:üç', 'ekle', 21, IC(['', VARMI, JETON]).join('\n')], ['@2:evetse', 'ekle', 24, IC(SON).join('\n')], YOLLAR('@3'), ['@3:vazgeçtim', 'sohbetyaz', '!vazgec Ece'], YOLLAR('@3:yeniden'), SOH('@3:güvende')]},
    // ---- 6. Kapanış ----
    's6-dogru': {c: ['Bitiş saati defterde! Sunucuyu kapatıp açıyorum, sonra on saniye geçiyor.', ['Vaktinde düştü! Eski iş silinmişti, girişte yenisi kuruldu.', null, 0.3]], i: [KUT, BAS('@0:kapatıp', 'kapat/5'), BAS('@0:on', BES), BAS('@0:geçiyor', BES), SOH('@1'), ['@1:girişte', 'fare', 'oyun']]},
    's6-bos': {c: ['İstek açılır açılmaz düşüyor, çünkü bitiş saati defterde boş duruyor. İstek açılırken onu yaz.'], i: [SOH('@0'), ['@0:onu', 'isaret', '8:d.setString("duello", p.getName());']]},
    's6-kime': {c: ['Süreyi kuran fonksiyon, kimin süresi olduğunu bilmiyor. Parantezin içine giren oyuncuyu da ekle.'], i: YER('@0:parantezin')},
    's6-sira': {c: ['İş, saat yazılmadan kuruluyor. Hesap boş satırla yapılıyor. Saati, süreyi kuran satırın üstüne taşı.'], i: YER('@0')},
    's6-kimin': {c: ['Bitiş saatini kendi defterine yazdın. İstek Ece’nin defterinde, saati de orada dursun.'], i: YER('@0')},
    's6-bastan': {c: ['Girişte bitiş saatini yeniden yazınca süre baştan başlıyor. Yazılı saate dokunma, yalnız işi yeniden kur.'], i: YER('@0')},
    's6-hemen': {c: ['Giren oyuncunun isteği hemen silindi. Süresi daha dolmamış olabilir. Silme, kalan süreyi yeniden kur.'], i: YER('@0:silme')},
    's6-bin': {c: ['Süre çok uzadı. Kutudaki sayı saniye değil, tick. Bir tick elli milisaniye eder.'], i: YER('@0:kutudaki')},
    's6-simdi': {c: ['Şimdiki saati yazdın, bitiş saatini değil. Üstüne süreyi de ekle.'], i: YER('@0:üstüne')},
    's6-sure': {c: ['Deftere süreyi yazdın, bitiş saatini değil. Bu yüzden istek hemen düştü. Şimdiki saate süreyi ekle.'], i: YER('@0:şimdiki')},
    's6-elli': {c: ['İstek erken düştü. Saat milisaniyeyle, süre tick ile sayılıyor. Süreyi elliyle çarp.'], i: YER('@0:süreyi')},
    's6-girdi': {c: ['Bitiş saati tamam! Ama sunucu açılınca işi yeniden kuran yok. Oyuncu girince bak, isteği varsa süresini kur.'], i: YER('@0:oyuncu')},
    's6-ipucu': {c: ['Bitiş saati bir andır. Şimdiki saat, artı süre çarpı elli.'], i: [['@0:süre', 'fare', '1:SURE']]},
    's6-ipucu2': {c: ['Giriş fonksiyonunda tek satır yeter. Giren oyuncuyu bekleyen istek varsa, hazır fonksiyonla süresini kur.'], i: [['@0:giriş', 'fare', '15:girdi']]},
    's6-goster': {gosteri: true, kod: B6, ortam: DUEL({...ACIK, ...KON6}), duzen: 'esit', c: [
      ['İstek açılırken bitiş saatini yazıyorum. Şimdi, artı üç yüz tick.', null, 0.2], ['Oyuncu girince, isteği varsa süresini yeniden kuruyorum.', null, 0.2], ['İstek yolladım. Bir dakika kapalı kaldı, açılışta hemen düştü!', null, 0.3],
    ], i: [['@0:bitiş', 'ekle', 8, '    ' + BITER], ['@1:isteği', 'yaz', 19, '    ' + GIRDI], YOLLAR('@2'), BAS('@2:bir', 'kapat/60'), SOH('@2:açılışta')]},
    // ---- 7. Geri sayım ----
    's7-dogru': {c: ['Geri sayıyor! Sunucuyu da kapatıp açayım.', ['Sayı yine doğru, çünkü her saniye defterdeki saate bakıyor. Bitince de kendisi düşürecek.', null, 0.3]], i: [KUT, ['@0:geri', 'fare', 'oyun'], BAS('@0:kapatıp', 'kapat/5'), ['@1:sayı', 'fare', 'oyun']]},
    's7-bos': {c: ['Sayan fonksiyon hâlâ eksik. İlk satır üç soru olsun. Ece burada mı, istek duruyor mu, numara aynı mı?'], i: [['@0:ilk', 'isaret', '3:function say(c, kime, no)']]},
    's7-bar': {c: ['Kalan süre sohbete gitti, orası her saniye dolar. Onu hızlı çubuğun üstündeki satıra yazan emirle gönder.'], i: [SOH('@0'), ...YER('@0:onu')]},
    's7-tek': {c: ['Süre ekrana geldi! Ama bir kez, sonra durdu. Bir saniye sonra kendini yeniden kursun.'], i: [['@0:süre', 'fare', 'oyun'], ...YER('@0:bir#2')]},
    's7-yazmadi': {c: ['Ekrana daha bir şey gelmedi. Kalan saniyeyi hesapla, Ece’nin ekranına yaz.'], i: YER('@0:kalan')},
    's7-sik': {c: ['Yazılar saniyede bir gelmiyor. Bir saniye yirmi tick eder. İşin içinden kurarken, on dokuz yaz.'], i: YER('@0:işin')},
    's7-bin': {c: ['Ekrandaki sayı binlerce. Kalan süre milisaniye çıkıyor, saniyeye çevirmek için bine böl.'], i: [['@0:ekrandaki', 'fare', 'oyun'], ...YER('@0:kalan')]},
    's7-sayi': {c: ['Sayılar on beşten geriye gitmiyor. Defterdeki bitiş saatinden, şimdiki saati çıkar.'], i: YER('@0:defterdeki')},
    's7-isteyen': {c: ['Ece sayacı görüyor, sen görmüyorsun. İsteyeni adıyla bul, onun ekranına da yaz.'], i: YER('@0:isteyeni')},
    's7-dusur': {c: ['Süre bitti, ama istek hâlâ duruyor. Kalan sıfıra indiyse, düşüren fonksiyonu çağır ve çık.'], i: YER('@0:kalan')},
    's7-cikti': {c: ['Ece çıkınca sayaç hata verdi, çünkü olmayan birinin defterini istedi. Oyuncu yoksa dursun.'], i: YER('@0:oyuncu')},
    's7-jeton': {c: ['Şimdi iki sayaç birden yazıyor, eski istek hâlâ sayıyor. İlk satırda numarayı da sor.'], i: YER('@0:ilk')},
    's7-kabul': {c: ['İstek bitti, sayaç yazmaya devam ediyor. İlk satırda sor, bekleyen istek yoksa dursun.'], i: YER('@0:ilk')},
    's7-ipucu': {c: ['Kalanı yukarı yuvarla. O zaman sıfır, ancak süre gerçekten bitince görünür.'], i: [GOR('@0:kalanı')]},
    's7-ipucu2': {c: ['Sırası şöyle. Üç soru, kalan saniye, bittiyse düşür. Bitmediyse iki ekrana yaz, on dokuz tick sonra yine gel.'], i: [['@0:sırası', 'fare', '3:say']]},
    's7-goster': {gosteri: true, kod: B7, ortam: DUEL({...ACIK, ...KON7}), duzen: 'esit', c: [
      ['Üç soru yine ilk satırda.', null, 0.2], ['İsteyeni buluyorum, kalan saniyeyi hesaplıyorum. Bittiyse düşür.', null, 0.2], ['İki ekrana da yaz, bir saniye sonra yine gel.', null, 0.2], ['İstek yolluyorum.', null, 0.3], ['On beş, on dört, on üç!', null, 0.5],
    ], i: [['@0:üç', 'yaz', 6, '    ' + UC7], ['@1:isteyeni', 'ekle', 6, IC(['', ...KAL7]).join('\n')], ['@1:bittiyse', 'ekle', 9, '\n    ' + BIT7], ['@2:iki', 'ekle', 11, IC(['', ...YAZ7]).join('\n')], ['@2:bir', 'ekle', 14, '\n    ' + KUR7], YOLLAR('@3'), ['@4:on', 'fare', 'oyun']]},
  },
  dene: {
    1: [
      ['s1-bos', B1], ['s1-parantez', K1(SAAT, DOLU1(SOR1.replace('Date.now()', 'Date.now')))], ['s1-y', K1(SAAT, DOLU1(SOR1, KOY1.replace('64', 'NOBET.y'), SAKIN))], ['s1-sayi', K1(SAAT.replace('setNumber', 'setString'), DOLU1())], ['s1-koseli', K1(SAAT, DOLU1(SOR1.replace('ENCOK[hal]', 'ENCOK.hal')))], ['s1-eksi', K1(SAAT, DOLU1('if (d.getNumber("muhafiz_zaman") - Date.now() > ENCOK[hal] * 1000)'))],
      ['s1-herturda', K1(null, [SAAT, '', ...DOLU1()])], ['s1-saatyok', K1(null, DOLU1())], ['s1-yarim', K1(SAAT, [YURUR])], ['s1-kucuk', K1(SAAT, DOLU1(SOR1.replace(') > ', ') < ')))], ['s1-bin', K1(SAAT, DOLU1(SOR1.replace(' * 1000', '')))], ['s1-hal', K1(SAAT, DOLU1(SOR1, KOY1))], ['s1-yer', K1(SAAT, DOLU1(SOR1, SAKIN))], ['s1-yurumedi', K1(SAAT, DOLU1().slice(0, 5))],
      ['s1-ipucu', IPU], ['s1-ipucu2', IPU], ['s1-dogru', K1(SAAT, ['var gecen = Date.now() - d.getNumber("muhafiz_zaman");', '', 'if (gecen >= 5000)', '{', '    g.setPosition(NOBET.x, 64, NOBET.z);', '    return gec(c, "sakin");', '}', '', YURUR])],
    ],
    2: [
      ['s2-bos', B2], ['s2-hemen', K2(I2('c.scheduleScript(SURE, dusur(c, kimden, kime));'), D2D(VARMI, ...SON))], ['s2-ad', K2(I2('c.scheduleScript(SURE, function (c2) { dusur(c2, p, rakip); });'), D2D(VARMI, ...SON))], ['s2-saniye', K2(I2(IS('', 15)), D2D(VARMI, ...SON))], ['s2-kimin', K2(I2(), D2D('if (!p || !p.getStates().has("duello")) return;', ...DEG(SON, /^r\.get/, 'p.get')))], ['s2-ters', K2(I2(), D2D(VARMI.replace('|| !', '|| '), ...SON))],
      ['s2-kurulmadi', K2(I2([]), D2D(VARMI, ...SON))], ['s2-dusurbos', K2(I2(), D2D())], ['s2-haber', K2(I2(), D2D(VARMI, '', SIL, DUSTU))], ['s2-sorusuz', K2(I2(), D2D('if (!r) return;', ...SON))], ['s2-cikti', K2(I2(), D2D('if (!r.getStates().has("duello")) return;', ...SON))],
      ['s2-ipucu', IPU], ['s2-ipucu2', IPU], ['s2-dogru', K2(I2(), D2D('if (r && r.getStates().has("duello"))', '{', '    r.getStates().reset("duello");', '    r.send("İstek düştü");', '    if (p) p.send("Zaman aşımına uğradı");', '}'))],
    ],
    3: [
      ['s3-bos', C2], ['s3-gec', K2(['rakip.getStates().add("duello_no", 1);', '', ...I2('c.scheduleScript(SURE, function (c2) { dusur(c2, kimden, kime, rakip.getStates().getNumber("duello_no")); });')], D3D(), ', no')], ['s3-iptal', K2([...ADLAR, '', 'rakip.getStates().reset("duello");', ...YOLLA, '', IS()], D2D(VARMI, ...SON))], ['s3-ters', K2(I3(), D3D(JETON.replace('!==', '===')), ', no')], ['s3-kimin', K2(I3(undefined, DEG(ADLARNO, 'no = rakip', 'no = p')), D3D(), ', no')],
      ['s3-artmiyor', K2(I3(undefined, DEG(ADLARNO, 'add("duello_no", 1)', 'getNumber("duello_no")')), D3D(), ', no')], ['s3-param', K2(I3(), D3D())], ['s3-saklamadi', K2([...ADLAR, '', 'rakip.getStates().add("duello_no", 1);', ...YOLLA, '', IS(', no')], D3D(), ', no')], ['s3-yollanmadi', K2(I3(IS()), D3D(), ', no')], ['s3-sorusuz', K2(I3(), D3D([]), ', no')], ['s3-tutmuyor', K2(I3(), D3D(JETON.replace('duello_no', 'no')), ', no')],
      ['s3-ipucu', IPU], ['s3-ipucu2', IPU], ['s3-dogru', K2([...ADLAR, '', 'var no = Date.now();', 'rakip.getStates().setNumber("duello_no", no);', ...YOLLA, '', IS(', no')], D3D(), ', no')],
    ],
    4: [['s4-iptal', 0], ['s4-sure', 2], ['s4-ipucu', IPU], ['s4-dogru', 1]],
    5: [
      ['s5-bos', B5], ['s5-kimin', K5(DEG(I5(), 'rakip.getStates().setString', 'p.getStates().setString'), D3D())], ['s5-alan', K5(['p.send("İstek gitti: " + rakip.getName());'], [''])], ['s5-bekleyen', K5(I5(null), D3D())], ['s5-neden', K5(I5('if (rakip.getStates().has("duello")) return;'), D3D())], ['s5-jeton', K5(I5(BEKLER, IS(), ADLAR), D3D([]), '')], ['s5-cikti', K5(I5(), D2D('if (!r.getStates().has("duello")) return;', JETON, ...SON))],
      ['s5-kurulmadi', K5(I5(BEKLER, ''), D3D())], ['s5-dusurbos', K5(I5(), [''])], ['s5-haber', K5(I5(), D2D(VARMI, JETON, '', SIL, DUSTU))], ['s5-numara', K5(I5(), D3D(JETON.replace('duello_no', 'numara')))], ['s5-kabul', K5(I5(), D2D('if (!r) return;', JETON, ...SON))],
      ['s5-erken', K5([...ADLARNO, '', BEKLER, '', ...I3().slice(4)], D3D())], ['s5-ipucu', IPU], ['s5-ipucu2', IPU], ['s5-dogru', K5(['var d = rakip.getStates();', '', 'if (d.has("duello")) { p.send("Ece zaten bir isteği düşünüyor"); return; }', '', 'var no = d.getNumber("duello_no") + 1;', 'd.setNumber("duello_no", no);', 'd.setString("duello", p.getName());', 'rakip.send("Düello? !kabul");', 'p.send("İstek gitti");', '', 'c.scheduleScript(SURE, function (c2) { dusur(c2, p.getName(), "Ece", no); });'], D3D())],
    ],
    6: [
      ['s6-bos', B6], ['s6-kime', K6(I6(BITER), G6('if (p.getStates().has("duello")) sureKur(c);'))], ['s6-sira', K6(I6(null, ['', 'sureKur(c, rakip);', BITER]), G6(GIRDI))], ['s6-kimin', K6(I6(BITER.replace('d.', 'p.getStates().')), G6(GIRDI))], ['s6-bastan', K6(I6(BITER), G6('if (!p.getStates().has("duello")) return;', '', 'p.getStates().setNumber("duello_biter", Date.now() + SURE * 50);', 'sureKur(c, p);'))], ['s6-hemen', K6(I6(BITER), G6('p.getStates().reset("duello");'))],
      ['s6-bin', K6(I6(BITER.replace('50', '1000')), G6(GIRDI))], ['s6-simdi', K6(I6('d.setNumber("duello_biter", Date.now());'), G6(GIRDI))], ['s6-sure', K6(I6('d.setNumber("duello_biter", SURE);'), G6(GIRDI))], ['s6-elli', K6(I6(BITER.replace(' * 50', '')), G6(GIRDI))], ['s6-girdi', K6(I6(BITER), G6())],
      ['s6-ipucu', IPU], ['s6-ipucu2', IPU], ['s6-dogru', K6(I6('d.setNumber("duello_biter", Date.now() + 15000);'), G6('if (!p.getStates().getString("duello")) return;', '', 'sureKur(c, p);'))],
    ],
    7: [
      ['s7-bos', B7], ['s7-bar', K7(DEG(S7(), 'sendActionBar', 'send'))], ['s7-tek', K7(S7(undefined, undefined, undefined, undefined, null))], ['s7-yazmadi', K7(S7(undefined, undefined, undefined, []))], ['s7-sik', K7(S7(undefined, undefined, undefined, undefined, KUR7.replace('19', '1')))], ['s7-bin', K7(S7(undefined, DEG(KAL7, ' / 1000', '')))], ['s7-sayi', K7(S7(undefined, [KAL7[0], '    kalan = Math.ceil(r.getStates().getNumber("duello_biter") / 1000);']))],
      ['s7-isteyen', K7(S7(undefined, undefined, undefined, [YAZ7[0]]))], ['s7-dusur', K7(S7(undefined, undefined, null))], ['s7-cikti', K7(S7(UC7.replace('!r || ', '')))], ['s7-jeton', K7(S7(VARMI))], ['s7-kabul', K7(S7('if (!r || r.getStates().getNumber("duello_no") !== no) return;', DEG(KAL7, 'r.getStates().getString("duello")', '"Oyuncu"')))],
      ['s7-ipucu', IPU], ['s7-ipucu2', IPU], ['s7-dogru', K7(S7([VARMI, JETON], undefined, 'if (kalan < 1) { dusur(c, kime, no); return; }', undefined, KUR7.replace('19', '20')))],
    ],
  },
}));
