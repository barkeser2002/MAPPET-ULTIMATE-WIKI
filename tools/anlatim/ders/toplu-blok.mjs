// 113. ders: toplu blok ve şematik. Tek satırda duvar (fill), yıkılmadan fotoğraf (şematik), havanın kaderi, kat kat kurma, bir kez alınan kayıt ve meşgul tabelası, uykudaki bölge, yalnız bozulanı koyma. Benzetmeler: vazo ile kedi, düğün pastası, dükkân tabelası, telefondaki usta, yapboz. Gösterilerin örneği: creeper resmi. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\bCreeper/g, 'Kriper'], [/\bcreeper/g, 'kriper'], [/\bfill\b/gi, 'fil'], [/\btick/g, 'tik'], [/\btrue\b/g, 'tru'], [/\bfalse\b/g, 'fols'], [/\bmain\b/g, 'meyn'], [/\breturn\b/g, 'ritörn']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BLOK = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], DEG = (l, a, b) => l.map((x) => x.replace(a, () => b));
const PAT = 'c.getWorld().explode(0.5, 66, 6.5, 3);', SEM = 'c.getWorld().createSchematic()', D6 = '-3, 64, 6, 3, 67, 6', KAT = '-3, y, 6, 3, y, 6';
// 1: duvar ve kapı
const DUVAR = `dunya.fill(tas, ${D6});`, KAPI = 'dunya.fill(hava, 0, 64, 6, 0, 65, 6);';
const K1 = (...s) => F('main(c)', 'var dunya = c.getWorld(),', '    tas = mappet.createBlockState("minecraft:stonebrick", 0),', '    hava = mappet.createBlockState("minecraft:air", 0);', '', ...s), B1 = K1('dunya.setBlock(tas, -3, 64, 6);'), C1 = K1(DUVAR, KAPI);
// 2: önce fotoğraf
const ONAR2 = `${SEM}.loadFromFile(AD).place(-3, 64, 6);`, SAYAC = ['', 'c.scheduleScript(40, onar);'];
const K2 = (onar, ...main) => ['var AD = "kale";', '', ...F('kaydet(c)', `${SEM}.loadFromWorld(${D6}).saveToFile(AD);`), '', ...F('onar(c)', ...[onar].flat().filter(Boolean)), '', ...F('main(c)', ...main)];
const B2 = K2(null, PAT, 'kaydet(c);', ...SAYAC), C2 = K2(ONAR2, 'kaydet(c);', PAT, ...SAYAC);
// 3: havanın kaderi
const MOLOZ = 'var moloz = mappet.createBlockState("minecraft:cobblestone", 0);', YIG = 'c.getWorld().fill(moloz, 0, 64, 6, 0, 65, 6);', CEK3 = `${SEM}.loadFromWorld(${D6}).saveToFile("kale");`;
const K3 = (son, savas = [MOLOZ, '', 'c.getWorld().explode(2.5, 67, 6.5, 2);', YIG], main = [CEK3, '', 'savas(c);', 'c.scheduleScript(40, onar);']) => [...F('savas(c)', ...savas), '', ...F('onar(c)', `${SEM}.loadFromFile("kale").place(${son});`), '', ...F('main(c)', ...main)];
const B3 = K3('-3, 64, 6, true, false'), C3 = K3('-3, 64, 6, true, true');
// 5: kat kat
const CEK5 = `${SEM}.loadFromWorld(${KAT}).saveToFile(AD + y);`, KUR5 = `${SEM}.loadFromFile(AD + y).place(-3, y, 6);`, SON5 = (n = 10, ne = 'y + 1') => `c.scheduleScript(${n}, function (c2) { katKur(c2, ${ne}); });`, HABER5 = 'c.getSubject().send("§aKale onarıldı!");', DUR5 = (...s) => [...BLOK('if (y > UST)', ...s, 'return;'), ''];
const UST = (ad, ...ek) => [`var AD = "${ad}",`, '    ALT = 64,', ...(ek.length ? ['    UST = 67,', ...ek] : ['    UST = 67;']), ''], DONGU = (...s) => BLOK('for (var y = ALT; y <= UST; y++)', ...s), MAIN5 = ['', ...F('main(c)', 'kaydet(c);', PAT, '', 'c.scheduleScript(40, function (c2) { katKur(c2, ALT); });')];
const K5 = (kaydet, ...kur) => [...UST('kale_'), ...F('kaydet(c)', ...DONGU(...[kaydet].flat().filter(Boolean))), '', ...F('katKur(c, y)', ...kur), ...MAIN5];
const B5 = K5(null), C5 = K5(CEK5, ...DUR5(HABER5), KUR5, SON5());
// 6: kendini onaran arena
const KUR6 = [KUR5, SON5()], PAT6 = [PAT, 'c.scheduleScript(60, function (c2) { katKur(c2, ALT); });'], HAZIR = 'c.getSubject().send("§aArena hazır!");', BOSALT = 'mesgul = false;', DOLU = 'mesgul = true;', MESAJ6 = 'c.getSubject().send("§eArena hazırlanıyor.");', DEF6 = 'var durum = c.getServer().getStates();', YAZ6 = 'durum.setNumber("arena.kayitli", 1);';
const BEKCI = (...s) => [...BLOK('if (mesgul)', ...(s.length ? s : [MESAJ6, 'return;'])), ''], ILK = (sart = 'if (!durum.has("arena.kayitli"))', ...s) => [...BLOK(sart, ...(s.length ? s : ['kaydet(c);', YAZ6])), ''];
const K6 = (kur, ...main) => [...UST('arena_', '    mesgul = false;'), ...F('kaydet(c)', ...DONGU(CEK5)), '', ...F('katKur(c, y)', ...kur), '', ...F('main(c)', ...main)];
const S6 = [...DUR5(BOSALT, HAZIR), ...KUR6], M6 = [DEF6, '', ...BEKCI(), DOLU, '', ...ILK(), ...PAT6];
const B6 = K6(['if (y > UST) return;', '', ...KUR6], 'kaydet(c);', '', ...PAT6), C6 = K6(S6, ...M6);
// 7: uzaktaki arena
const OR7 = 'dunya.fill(tas, 200, 64, 6, 206, 67, 6);', OK7 = 'p.send("§aDuvar kuruldu.");', YOK7 = 'p.send("§cBölge yüklü değil, yaklaş.");', OKU7 = 'dunya.getBlock(200, 64, 6)';
const K7 = (...s) => F('main(c)', 'var p = c.getSubject(),', '    dunya = c.getWorld(),', '    tas = mappet.createBlockState("minecraft:stonebrick", 0);', '', ...s), SEC7 = (sart, a = OK7, b = YOK7) => [...BLOK(`if (${sart})`, a), ...(b ? BLOK('else', b) : [])];
const B7 = K7(OR7, '', OK7), C7 = K7(OR7, '', ...SEC7(OKU7 + '.isSame(tas)'));
// 8: yalnız bozulan
const DUN = 'var dunya = c.getWorld();', KOY8 = 'dunya.setBlock(k.blok, k.x, k.y, k.z);', GEZ8 = 'for (var i = 0; i < kayit.length; i++)', FARK = '!dunya.getBlock(k.x, k.y, k.z).isSame(k.blok)', DEV8 = 'c.scheduleScript(0, function (c2) { isle(c2, isler, toplam); });', HAB8 = (n = 'toplam') => `c.getSubject().send("§aOnarıldı: " + ${n} + " blok");`;
const KAYDET8 = F('kaydet(c)', DUN, '', 'kayit = [];', '', ...BLOK('for (var y = 64; y <= 67; y++)', ...BLOK('for (var x = -3; x <= 3; x++)', 'kayit.push({ x: x, y: y, z: 6, blok: dunya.getBlock(x, y, 6) });')));
const ISLE8 = (sart = 'i < DILIM && isler.length', dev = [...BLOK('if (isler.length)', DEV8, 'return;'), ''], hab = HAB8()) => F('isle(c, isler, toplam)', DUN, '', ...BLOK(`for (var i = 0; ${sart}; i++)`, 'var k = isler.shift();', '', KOY8), '', ...dev, ...(hab ? [hab] : [])), ELE8 = (sart = `if (${FARK}) isler.push(k);`, son = 'isle(c, isler, isler.length);') => ['var dunya = c.getWorld(),', '    isler = [];', '', ...BLOK(GEZ8, 'var k = kayit[i];', '', sart), ...(son ? ['', son] : [])];
const K8 = (isle, onar, dilim = 4) => [`var DILIM = ${dilim},`, '    kayit = [];', '', ...KAYDET8, '', ...(isle ? [...isle, ''] : []), ...F('onar(c)', ...onar), '', ...F('main(c)', 'kaydet(c);', PAT, '', 'c.scheduleScript(40, onar);')];
const B8 = K8(null, [DUN, '', ...BLOK(GEZ8, 'var k = kayit[i];', '', KOY8), '', HAB8('kayit.length')]), C8 = K8(ISLE8(), ELE8());
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 3: [B3, C3], 5: [B5, C5], 6: [B6, C6], 7: [B7, C7], 8: [B8, C8]};
// ---- Bloklar ----
const D3 = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let y = y1; y <= y2; y++) for (let x = x1; x <= x2; x++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
/** Creeper resmi: 8 x 8 yün, sol alt köşesi (x0, y0, z). Y: gözler ve ağız, k: koyu yeşil benekler */
const YUZ = ['..k...k.', 'k....k..', '.YY..YY.', '.YY..YY.', '...YY..k', 'k.YYYY..', '..YYYY.k', '.kY..Y..'], CREEPER = (x0, y0, z, sec = () => true) => YUZ.flatMap((s, r) => [...s].map((h, i) => ['wool', x0 + i, y0 + 7 - r, z, h === 'Y' ? 15 : h === 'k' ? 13 : 5])).filter(sec);
const RESIM = CREEPER(-3, 64, 10);
// ---- Gösterilerin örneği: creeper resmi ----
const RK = (l) => l.map((x) => x.replace(KAT, '-3, y, 10, 4, y, 10').replace('-3, y, 6', '-3, y, 10').replace(PAT, () => 'c.getWorld().explode(1, 67, 10.5, 4);').replace('UST = 67', 'UST = 71').replace('"arena_"', '"resim_"').replace('Script(10', 'Script(6').replace('Script(60', 'Script(40').replace('Arena hazır', 'Resim hazır'));
const DS = RK(C6), DP = 'c.getWorld().explode(1, 67, 10.5, 4);', R6 = '-3, 64, 10, 4, 71, 10', RCEK = `${SEM}.loadFromWorld(${R6}).saveToFile(AD);`, RKUR = `${SEM}.loadFromFile(AD).place(-3, 64, 10);`;
const DUG = (...l) => l.map(([f, ad]) => ['fonk', f, ad]), HAYVAN = [['villager', 7, 6.5], ['pig', -6.6, 6], ['sheep', 8.4, 10], ['chicken', -7.4, 9]];
const OR = (kontrol, o = {}) => ({bloklar: RESIM, varliklar: HAYVAN, kontrol, ...o});
const D1 = F('main(c)', 'var w = c.getWorld(),', '    tahta = mappet.createBlockState("minecraft:planks", 0),', '    hava = mappet.createBlockState("minecraft:air", 0);', '', 'w.fill(tahta, -2, 64, 7, 2, 67, 11);');
const D2 = (kur = null) => ['var AD = "resim";', '', ...F('cek(c)', RCEK), '', ...F('patlat(c)', DP), '', ...F('kur(c)', ...(kur ? [kur] : []))];
const D3K = [...F('hepsi(c)', 'ac(c).place(-3, 64, 9, true, true);'), '', ...F('havasiz(c)', 'ac(c).place(-3, 64, 9, true, false);'), '', ...F('yalnizBos(c)', 'ac(c).place(-3, 64, 9, false);'), '', ...F('ac(c)', `return ${SEM}.loadFromFile("kemer");`), '', ...F('cek(c)', `${SEM}.loadFromWorld(-3, 64, 9, 3, 68, 9).saveToFile("kemer");`), '', ...F('boz(c)', 'var w = c.getWorld(),', '    kum = mappet.createBlockState("minecraft:sand", 0),', '    karpuz = mappet.createBlockState("minecraft:melon_block", 0);', '', 'w.setBlock(karpuz, -3, 67, 9);', 'w.removeBlock(3, 67, 9);', 'w.fill(kum, -1, 64, 9, 1, 65, 9);')];
const KEMER = [...D3('quartz_block', -3, 64, 9, -2, 66, 9), ...D3('quartz_block', 2, 64, 9, 3, 66, 9), ...D3('quartz_block', -3, 67, 9, 3, 68, 9)];
const D5 = (...kur) => ['var AD = "resim_",', '    ALT = 64,', '    UST = 71;', '', ...F('katKur(c, y)', ...kur), '', ...F('kaydet(c)', ...BLOK('for (var y = ALT; y <= UST; y++)', RK([CEK5])[0])), '', ...F('main(c)', 'kaydet(c);', DP, '', 'c.scheduleScript(30, function (c2) { katKur(c2, ALT); });')];
const DUR = 'if (y > UST) return;', KK5 = RK([KUR5, SON5()]), D6E = RK(K6([DUR, '', ...KUR6], 'kaydet(c);', '', ...PAT6)).filter((x) => !/mesgul/.test(x)).map((x) => x.replace('UST = 71,', 'UST = 71;'));
const D7 = F('main(c)', 'var p = c.getSubject(),', '    w = c.getWorld(),', '    isik = mappet.createBlockState("minecraft:glowstone", 0);', '', 'w.fill(isik, 150, 64, 8, 150, 70, 8);', '', 'p.send("§eFener yandı!");');
const D8 = (...s) => ['var kayit = [];', '', ...F('say(c)', 'var w = c.getWorld(),', '    n = 0;', '', ...BLOK(GEZ8, 'var k = kayit[i];', '', ...s), '', 'c.getSubject().send("§eBozulan: " + n);'), '', ...F('kaydet(c)', 'var w = c.getWorld();', '', 'kayit = [];', '', ...BLOK('for (var y = 64; y <= 71; y++)', ...BLOK('for (var x = -3; x <= 4; x++)', 'kayit.push({ x: x, y: y, z: 10, blok: w.getBlock(x, y, 10) });'))), '', ...F('patlat(c)', 'kaydet(c);', DP)];
// ---- Tahta ----
const BOS = D3('air', -14, 64, 0, 14, 74, 24);
const BY = (l) => l.map(([yazi, punto, r, an, son]) => ({t: 'buyuk', x: 90, w: 1740, y: 830, yazi, punto, r, an, ...(son ? {son: son + '-5'} : {})})), OYUN = (ad, o) => ({t: 'oyun', x: 90, y: 40, w: 1740, h: 740, ad, gir: 2, ...o}), KIM = (tur, x, z, o) => ({tur, x, z, yon: 180, ...o});
/** Adım adım gelen bloklar: her parça öncekinden ara kare sonra */
const AK = (z, l, ara, ilk = 0) => l.map((b, i) => [`${z}${ilk + i * ara < 0 ? '' : '+'}${ilk + i * ara}`, b]);
const TUGLA = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((x) => D3('brick_block', -x, 64, 10, -x, 68, 10)), KOSE = (x, y) => [['gold_block', x, y, 10]];
const FIL = [...D3('wool', -3, 66, 9, 2, 69, 11, 8), ...D3('wool', -3, 64, 9, -3, 65, 9, 8), ...D3('wool', 2, 64, 9, 2, 65, 9, 8), ...D3('wool', -3, 64, 11, -3, 65, 11, 8), ...D3('wool', 1, 64, 11, 1, 65, 11, 8), ...D3('wool', 3, 67, 9, 5, 70, 11, 8), ...D3('wool', 6, 65, 10, 6, 68, 10, 8), ['wool', 7, 65, 10, 8], ...D3('wool', 2, 67, 8, 3, 70, 8, 7), ['wool', 5, 69, 8, 15], ['wool', 4, 66, 9, 0]].map((b) => b);
// Vazo ve duvardaki fotoğrafı
const VAZO = (x, y, z) => [...D3('concrete', x + 1, y, z, x + 2, y, z, 11), ...D3('concrete', x, y + 1, z, x + 3, y + 2, z, 11), ...D3('concrete', x + 1, y + 3, z, x + 2, y + 3, z, 11), ...D3('concrete', x, y + 4, z, x + 3, y + 4, z, 3), ...[14, 13, 4, 14].map((m, i) => ['wool', x + i, y + 5 + (i === 1 ? 0 : i % 2), z, m]), ['wool', x + 3, y + 5, z, 13]];
const VSIL = D3('air', 1, 64, 9, 6, 70, 9), KIRIK = [...VSIL, ...[[1, 11], [3, 3], [4, 11], [6, 11], [5, 14]].map(([x, m]) => [m === 14 ? 'wool' : 'concrete', x, 64, 9, m])], CERCEVE = [...D3('planks', -8, 64, 11, -1, 72, 11), ...D3('concrete', -7, 65, 11, -2, 71, 11, 0)], FSAG = [...CERCEVE, ...VAZO(-6, 65, 11)], FKIRIK = [...CERCEVE, ...[[-7, 11], [-5, 3], [-4, 11], [-2, 11], [-3, 14]].map(([x, m]) => [m === 14 ? 'wool' : 'concrete', x, 65, 11, m])];
// Pasta ve kale
const PASTA = [[5, 64, 0], [4, 66, 6], [3, 68, 4], [1, 70, 3]].map(([r, y, m]) => D3('wool', -r, y, 11 - Math.min(r, 3), r, y + 1, 11, m)), MUM = [['glowstone', 0, 72, 10]];
const KALE = (r) => [...D3('stonebrick', -7, 64 + r * 2, 10, 7, 65 + r * 2, 10), ...(r === 3 ? [-7, -5, -3, -1, 1, 3, 5, 7].map((x) => ['stonebrick', x, 72, 10]) : []), ...(r === 0 ? D3('air', -1, 64, 10, 1, 65, 10) : [])], KRENK = [14, 4, 5, 3];
// Yapboz
const PARCA = (sec = () => true) => [0, 1, 2, 3, 4, 5].flatMap((i) => [0, 1, 2].map((j) => ({i, j}))).filter(({i, j}) => sec(i, j)).map(({i, j}) => D3('concrete', -6 + i * 2, 64 + j * 2, 10, -5 + i * 2, 65 + j * 2, 10, [14, 4, 5, 3, 11, 10, 1, 9][(i + j * 3) % 8])), KAYIP = (i, j) => (i === 1 && j === 2) || (i === 3 && j === 1) || (i === 4 && j === 0), SANDIK = [['chest', 8, 64, 9]];
const KEM = {bloklar: KEMER, varliklar: [['villager', 5.4, 6.6], ['chicken', -5.4, 6]], kontrol: DUG(['cek', 'Fotoğraf çek'], ['boz', 'Boz'], ['hepsi', 'Hepsini koy'], ['havasiz', 'Havayı atla'], ['yalnizBos', 'Yalnız boş yere koy'])};
/** Öğrencinin adımındaki duvar */
const DVR = {doldur: [['stonebrick', -3, 64, 6, 3, 67, 6], ['air', 0, 64, 6, 0, 65, 6]], varliklar: []};
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], GOR = (z) => [z, 'fare', 'gorev'], SOH = (z) => [z, 'fare', 'sohbet'], OY = (z) => [z, 'fare', 'oyun'], BAS = (z, f = 'main') => [z, 'panelbas', `fonk/${f}`], TEMIZ = (z) => [z, 'panelbas', 'sifirla'], CAL = (z) => [z, 'olay', {tur: 'calistir'}], KAM = (z, o, sn = 0.8) => [z, 'kamera', o, sn], KARSI = {x: 0.8, z: -0.5, yon: 0, egim: -14};
// ---- Gerçek sayfada denenen durumlar ----
const IPU = [['ipucu']], CIK = (l, a) => l.filter((x) => !x.includes(a));
const DENE = {
  1: [
    ['s1-ayni', B1], ['s1-dunya', K1(DUVAR.replace('dunya.', ''), KAPI)], ['s1-tirnak', K1(DUVAR.replace('tas', '"minecraft:stonebrick"'), KAPI)], ['s1-bloksuz', K1(DUVAR.replace('tas, ', ''), KAPI)], ['s1-sayi', K1('dunya.fill(tas, -3, 64, 3, 67, 6);', KAPI)], ['s1-ipucu', IPU], ['s1-kose', K1('dunya.fill(tas, -3, 64, 6, 3, 64, 6);', KAPI)], ['s1-kapisiz', K1(DUVAR)], ['s1-tasla', K1(DUVAR, KAPI.replace('hava', 'tas'))],
    ['s1-sira', K1(KAPI, DUVAR)], ['s1-ipucu2', IPU], ['s1-alcak', K1(DUVAR, 'dunya.setBlock(hava, 0, 64, 6);')], ['s1-kapiyer', K1(DUVAR, 'dunya.fill(hava, 2, 64, 6, 2, 65, 6);')], ['s1-genis', K1(DUVAR, KAPI.replace('65', '67'))], ['s1-kalin', K1(DUVAR.replace('67, 6', '67, 8'), KAPI)], ['s1-dogru', K1('dunya.fill(tas, 3, 67, 6, -3, 64, 6);', 'dunya.removeBlock(0, 64, 6);', 'dunya.setBlock(hava, 0, 65, 6);')],
  ],
  2: [
    ['s2-ayni', B2], ['s2-onarsiz', K2(null, 'kaydet(c);', PAT, ...SAYAC)], ['s2-sirasiz', K2(ONAR2, PAT, 'kaydet(c);', ...SAYAC)], ['s2-iki', K2(ONAR2, 'kaydet(c);', PAT, 'kaydet(c);', ...SAYAC)], ['s2-ipucu', IPU], ['s2-ad', K2(ONAR2.replace('AD', '"Kale"'), 'kaydet(c);', PAT, ...SAYAC)], ['s2-adtirnak', K2(ONAR2.replace('AD', '"AD"'), 'kaydet(c);', PAT, ...SAYAC)], ['s2-acmadan', K2(`${SEM}.place(-3, 64, 6);`, 'kaydet(c);', PAT, ...SAYAC)],
    ['s2-konmadi', K2(`${SEM}.loadFromFile(AD);`, 'kaydet(c);', PAT, ...SAYAC)], ['s2-ipucu2', IPU], ['s2-kose', K2(ONAR2.replace('-3', '0'), 'kaydet(c);', PAT, ...SAYAC)], ['s2-yenifoto', K2(`${SEM}.loadFromWorld(${D6}).place(-3, 64, 6);`, 'kaydet(c);', PAT, ...SAYAC)], ['s2-hemen', K2(ONAR2, 'kaydet(c);', PAT, '', 'c.scheduleScript(40, onar(c));')], ['s2-kaydetyok', K2(ONAR2, PAT, ...SAYAC)], ['s2-patlamasiz', K2(ONAR2, 'kaydet(c);', ...SAYAC)],
    ['s2-dogru', ['function main(c)', '{', `    var kayit = ${SEM}.loadFromWorld(3, 67, 6, -3, 64, 6);`, '', '    ' + PAT, '    c.scheduleScript(40, function (c2) { kayit.place(-3, 64, 6); });', '}']],
  ],
  3: [
    ['s3-ayni', B3], ['s3-ters', K3('-3, 64, 6, false, true')], ['s3-yalnizbos', K3('-3, 64, 6, false')], ['s3-ipucu', IPU], ['s3-molozsuz', K3('-3, 64, 6, true, false', ['c.getWorld().explode(2.5, 67, 6.5, 2);'])], ['s3-sonra', K3('-3, 64, 6, true, true', undefined, ['savas(c);', CEK3, '', 'c.scheduleScript(40, onar);'])], ['s3-ipucu2', IPU], ['s3-yer', K3('3, 64, 6, true, true')], ['s3-dogru', K3('-3, 64, 6')],
  ],
  4: [['s4-temiz', 0], ['s4-ipucu', IPU], ['s4-hata', 2], ['s4-dogru', 1]],
  5: [
    ['s5-ayni', B5], ['s5-kurbos', K5(CEK5)], ['s5-tekad', K5(CEK5.replace('AD + y', 'AD'), ...DUR5(HABER5), KUR5.replace('AD + y', 'AD'), SON5())], ['s5-tirnakad', K5(CEK5.replace('AD + y', '"AD + y"'), ...DUR5(HABER5), KUR5, SON5())], ['s5-butun', K5(CEK5.replace(KAT, D6), ...DUR5(HABER5), KUR5, SON5())], ['s5-ipucu', IPU], ['s5-tekkat', K5(CEK5, KUR5)], ['s5-durmaz', K5(CEK5, KUR5, SON5())], ['s5-ayniy', K5(CEK5, ...DUR5(HABER5), KUR5, SON5(10, 'y'))],
    ['s5-hemen', K5(CEK5, ...DUR5(HABER5), KUR5, 'c.scheduleScript(10, katKur(c, y + 1));')], ['s5-ipucu2', IPU], ['s5-dongu', K5(CEK5, ...BLOK('for (; y <= UST; y++)', KUR5), '', HABER5)], ['s5-yer', K5(CEK5, ...DUR5(HABER5), KUR5.replace('-3, y', '-3, 64'), SON5())], ['s5-sonkat', DEG(C5, 'y > UST', 'y >= UST')], ['s5-sure', K5(CEK5, ...DUR5(HABER5), KUR5, SON5(3))], ['s5-mesajsiz', K5(CEK5, ...DUR5(), KUR5, SON5())], ['s5-erken', K5(CEK5, ...DUR5(), HABER5, KUR5, SON5())],
    ['s5-ustten', DEG(DEG(DEG(C5, 'y > UST', 'y < ALT'), 'y + 1', 'y - 1'), 'c2, ALT', 'c2, UST')], ['s5-kaydetbos', K5(null, ...DUR5(HABER5), KUR5, SON5())], ['s5-dosya', K5(CEK5, ...DUR5(HABER5), KUR5.replace('AD + y', '"kale" + y'), SON5())], ['s5-mesaj', DEG(C5, 'onarıldı!', 'bitti!')], ['s5-genel', K5(CEK5, ...DUR5(HABER5), KUR5.replace('-3', '0'), SON5())],
    ['s5-dogru', [...UST('kale_'), ...F('kaydet(c)', ...DONGU(CEK5)), '', ...F('kat(c, y)', ...BLOK('c.scheduleScript((y - ALT) * 10, function (c2)', KUR5.replace('c.', 'c2.'), '', 'if (y === UST) c2.getSubject().send("§aKale onarıldı!");').join('\n').replace(/\}$/, '});').split('\n')), '', ...F('main(c)', 'kaydet(c);', PAT, '', ...BLOK('c.scheduleScript(40, function (c2)', 'for (var y = ALT; y <= UST; y++) kat(c2, y);').join('\n').replace(/\}$/, '});').split('\n'))]],
  ],
  6: [
    ['s6-ayni', B6], ['s6-hazirsiz', K6(['if (y > UST) return;', '', ...KUR6], ...M6)], ['s6-esittir', DEG(C6, 'if (mesgul)', 'if (mesgul = true)')], ['s6-yerel', DEG(C6, DEF6, 'var durum = c.getServer().getStates(),\n        mesgul = false;')], ['s6-ipucu', IPU], ['s6-kaldirmadi', K6(S6, DEF6, '', ...BEKCI(), ...ILK(), ...PAT6)], ['s6-bekcisiz', K6(S6, DEF6, '', DOLU, '', ...ILK(), ...PAT6)], ['s6-donmedi', K6(S6, DEF6, '', ...BEKCI(MESAJ6), DOLU, '', ...ILK(), ...PAT6)],
    ['s6-sessiz', K6(S6, DEF6, '', ...BEKCI('return;'), DOLU, '', ...ILK(), ...PAT6)], ['s6-ipucu2', IPU], ['s6-inmedi', K6([...DUR5(HAZIR), ...KUR6], ...M6)], ['s6-erken', K6([...DUR5(HAZIR), ...KUR6], ...M6, BOSALT)], ['s6-hep', K6(S6, ...BEKCI(), DOLU, 'kaydet(c);', '', ...PAT6)], ['s6-yazmadi', K6(S6, DEF6, '', ...BEKCI(), DOLU, '', ...ILK(undefined, 'kaydet(c);'), ...PAT6)], ['s6-adlar', DEG(C6, 'setNumber("arena.kayitli"', 'setNumber("arena.kayit"')],
    ['s6-terskosul', DEG(C6, '!durum.has', 'durum.has')], ['s6-kayitsiz', DEG(DEG(C6, 'kaydet(c);', ''), 'mesgul = true;', 'mesgul = true;')], ['s6-sonrasi', K6([...BLOK('if (y > UST)', HAZIR, 'return;', BOSALT), '', ...KUR6], ...M6)], ['s6-mesajsiz', K6([...DUR5(BOSALT, HAZIR.replace('hazır', 'tamam')), ...KUR6], ...M6)], ['s6-genel', K6([...DUR5(BOSALT, HAZIR), KUR5, SON5(60)], ...M6)], ['s6-dogru', DEG(DEG(C6, '!durum.has("arena.kayitli")', 'durum.getNumber("arena.kayitli") !== 1'), 'return;', 'return;')],
  ],
  7: [
    ['s7-ayni', B7], ['s7-null', K7(OR7, '', ...SEC7(OKU7 + ' !== null'))], ['s7-ikisi', K7(OR7, '', OK7, '', ...BLOK(`if (!${OKU7}.isSame(tas))`, YOK7))], ['s7-ipucu', IPU], ['s7-konum', K7(...BLOK('if (p.getPosition().x < 150)', YOK7, 'return;'), '', OR7, OK7)], ['s7-once', K7(...SEC7(OKU7 + '.isSame(tas)', OK7), OR7)], ['s7-terscevap', K7(OR7, '', ...SEC7(OKU7 + '.isSame(tas)', YOK7, OK7))], ['s7-ipucu2', IPU],
    ['s7-sessiz', K7(OR7, '', ...SEC7(OKU7 + '.isSame(tas)', OK7, null))], ['s7-yer', K7(OR7, '', ...SEC7('dunya.getBlock(0, 64, 6).isSame(tas)'))], ['s7-parantez', K7(OR7, '', ...SEC7(OKU7 + '.isAir', YOK7, OK7))], ['s7-tirnak', K7(OR7, '', ...SEC7(OKU7 + '.isSame("minecraft:stonebrick")'))], ['s7-mesaj', K7(OR7, '', ...SEC7(OKU7 + '.isSame(tas)', 'p.send("§aOldu.");'))],
    ['s7-dogru', K7(OR7, '', ...BLOK('if (dunya.getBlock(206, 67, 6).isAir())', YOK7, 'return;'), '', OK7)],
  ],
  8: [
    ['s8-ayni', B8], ['s8-dilimsiz', K8(null, [DUN.replace(';', ','), '    sayi = 0;', '', ...BLOK(GEZ8, 'var k = kayit[i];', '', ...BLOK(`if (${FARK})`, KOY8, 'sayi++;')), '', HAB8('sayi')])], ['s8-hepsi', K8(ISLE8(), ELE8('isler.push(k);'))], ['s8-terssart', K8(ISLE8(), ELE8(`if (${FARK.slice(1)}) isler.push(k);`))], ['s8-ipucu', IPU], ['s8-cagirmadi', K8(ISLE8(), ELE8(undefined, null))], ['s8-tekdilim', K8(ISLE8(undefined, []), ELE8())],
    ['s8-hemen', K8(DEG(ISLE8(), DEV8, 'c.scheduleScript(0, isle(c, isler, toplam));'), ELE8())], ['s8-ipucu2', IPU], ['s8-bos', K8(ISLE8('i < DILIM'), ELE8())], ['s8-sifir', K8(ISLE8(undefined, undefined, HAB8('isler.length')), ELE8())], ['s8-cokmesaj', K8(ISLE8(undefined, [`if (isler.length) ${DEV8}`, '']), ELE8())], ['s8-dilim', K8(ISLE8(), ELE8(), 8)], ['s8-ipucu3', IPU], ['s8-mesaj', DEG(C8, 'Onarıldı: ', 'Bitti: ')],
    ['s8-dogru', DEG(DEG(C8, 'isler.length; i++', 'isler.length > 0; i++'), 'var k = isler.shift();', 'var k = isler.pop();')],
  ],
};

export default ders(oku({
  slug: 'toplu-blok', no: 113, seviye: 'zor', baslik: 'Toplu blok ve şematik',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 6, kod: DS, ortam: OR(DUG(['main', 'Patlat'])), duzen: 'oyun', on: 0.9, art: 1.2, c: [
      'Bu creeper resmini yünden ördüm. Şimdi patlatıyorum. Güm!',
      ['Hiçbir şeye dokunmuyorum. Bak, kat kat kendisi örülüyor!', null, 0.6],
    ], i: [KAM('@0', KARSI, 1), BAS('@0:patlatıyorum'), OY('@1:bak'), ['@1!', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 6, kod: DS, ortam: OR(DUG(['main', 'Patlat'])), duzen: 'oyun', on: 0.3, art: 2.4, c: [
      'Bir daha patlatıyorum, ardından bir daha basıyorum. Dur bakalım, hazırlanıyor diyor.',
      ['Kaç savaş görürse görsün, hep ilk gününe dönüyor. Bu arenayı bugün sen kuracaksın.', null, 0.3],
    ], i: [BAS('@0:patlatıyorum'), BAS('@0:basıyorum'), SOH('@0:dur'), OY('@1')]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste havaya görüntü astın. Bugün yeni bir bölüm açılıyor, dünya işleri.',
      'Tek satırda duvar örecek, yapının fotoğrafını çekecek, yıkılınca kat kat geri kuracaksın.',
    ], perde: {gorsel: GIRIS(113, 'Zor', 'Toplu blok ve şematik', [['Tek satırda koca bir duvar', '@1:tek'], ['Yapının fotoğrafı: şematik', '@1:fotoğrafını'], ['Kat kat geri kurmak', '@1:yıkılınca'], ['Kendini onaran arena', '@1:kuracaksın']])}},
    // ---- 1: fill ----
    {ad: 'usta', kisim: 'anlat', bolum: 'İki köşe yeter', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Duvar ustasına her tuğlayı tek tek göstermezsin. İki çapraz köşeyi gösterirsin, arayı o doldurur.',
      'Kodda bu ustanın adı fill. Fil gibi okunur, fil gibi yer kaplar.',
      'Üç şey ister. Hangi blok, bir köşe, karşı köşe.',
    ], perde: {gorsel: [
      OYUN('Boş arsa', {bak: [[0, 0.5, -0.4, 0, -4]], ek: [[0, BOS], ['@0:iki', KOSE(5, 64)], ['@0:çapraz', KOSE(-5, 68)], ...AK('@0:doldurur', TUGLA, 3, -10), ['@1:fil', [...D3('air', -5, 64, 10, 5, 68, 10), ...FIL]], ['@2', D3('air', -3, 64, 8, 7, 70, 11)], ['@2:blok', [['brick_block', 0, 64, 7]]], ['@2:bir', KOSE(5, 64)], ['@2:karşı', KOSE(-5, 68)], ...AK('@2!', TUGLA, 2)],
        canlilar: [KIM('villager', 6.6, 7.4, {ad: 'Usta', yon: 150, el: 'brick', salla: ['@0:iki', '@0:çapraz', '@0:doldurur', '@2!']}), KIM('chicken', -6.4, 6, {yon: 200})], parcacik: [['@1:fil', 'cloud', 1, 67, 8.4, 26, 1.6, 0.05]]}),
      ...BY([['Boş arsa', 124, undefined, 6, '@0:iki'], ['İki çapraz köşe', 130, 'sari', '@0:iki', '@0:arayı'], ['Arası dolar', 130, 'yesil', '@0:arayı', '@1'], ['fill: kutuyu doldur', 130, 'mavi', '@1', '@2'], ['Hangi blok?', 130, 'turuncu', '@2', '@2:bir'], ['Bir köşe', 130, 'sari', '@2:bir', '@2:karşı'], ['Karşı köşe', 130, 'yesil', '@2:karşı']]),
    ]}},
    {ad: 'ahir', kisim: 'anlat', gosteri: true, adim: 1, kod: D1, ortam: {varliklar: [['pig', 3.7, 7], ['chicken', -3.4, 6.2]]}, duzen: 'esit', on: 0.4, art: 1, c: [
      'Domuza ahır lazım. Bu satır tahtadan bir küp koyuyor. Tam yüz blok, tek satır!',
      ['Ama içi dolu, domuz nereye girecek? Aynı işi havayla yapıyorum. Hava da bir bloktur, doldurduğu yer boşalır.', null, 0.2],
      ['Oldu! Sıra önemli. Hava ilk gelseydi, küp arkasından içini yine kapatırdı.', null, 0.2],
    ], i: [KAM('@0', {x: 0.6, z: -1.6, yon: 0, egim: -2}, 0.6), ['@0:bu', 'fare', '7:fill(tahta'], ['@0:küp', 'tikla', 'calistir'], ['@1:aynı', 'ekle', 7, '    w.fill(hava, -1, 64, 7, 1, 66, 10);'], ['@1:hava', 'fare', '8:hava'], ['@2', 'tikla', 'calistir'], ['@2:sıra', 'isaret', '7:w.fill(tahta', '@2:hava'], ['@2:hava', 'isaret', '8:w.fill(hava', '@son']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Kalenin ön duvarını tek satırda ör. İki köşesi görevde yazıyor.',
      'Altına kapıyı aç, havayla. Kapı bir blok geniş, iki blok yüksek.',
    ], i: [['@0:tek', 'fare', '7:dunya.setBlock'], GOR('@0:iki'), ['@1:havayla', 'fare', '5:hava']]},
    // ---- 2: fotoğraf ----
    {ad: 'vazo', kisim: 'anlat', bolum: 'Fotoğrafı ne zaman çektin?', gosteri: true, adim: 2, kod: B2, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Evde güzel bir vazo var, bir de kedi. Sonunu biliyorsun.',
      'Vazo sağlamken fotoğrafını çektiysen dert değil, bakıp aynısını yaparsın.',
      'Kırıldıktan sonra çektiysen, elinde kırık vazonun fotoğrafı kalır.',
      'Minecraft’ta bir kutu dolusu bloğun fotoğrafına şematik denir.',
    ], perde: {gorsel: [
      OYUN('Salon', {bak: [[0, 0.5, -1.4, 0, -2]], ek: [[0, [...BOS, ...D3('planks', -14, 63, 4, 14, 63, 12), ...D3('quartz_block', -10, 64, 12, 10, 73, 12), ...VAZO(2, 64, 9)]], ['@0:biliyorsun', KIRIK], ['@1', [...VSIL, ...VAZO(2, 64, 9)]], ['@1:çektiysen', FSAG], ['@1:dert', KIRIK], ['@1:aynısını', [...VSIL, ...VAZO(2, 64, 9)]], ['@2', KIRIK], ['@2:çektiysen', FKIRIK], ['@3', [...VSIL, ...VAZO(2, 64, 9), ...FSAG]]],
        canlilar: [KIM('ocelot', -7, 7.4, {yol: [[0, -7, 7.4], ['@0:kedi', -5, 7.4], ['@0:biliyorsun', 3, 8], ['@0!+20', 8.4, 7]], yon: 90}), KIM('villager', -1.2, 6.6, {bas: '@1', yon: 190, salla: ['@1:çektiysen', '@2:çektiysen'], unlem: '@2:kırık'})], parcacik: [['@0:biliyorsun', 'cloud', 3.6, 66, 8.6, 20, 1, 0.05], ['@1:çektiysen', 'fireworksSpark', -4, 68, 10, 16, 1.4, 0.05], ['@2:çektiysen', 'fireworksSpark', -4, 68, 10, 16, 1.4, 0.05]]}),
      ...BY([['Vazo ve kedi', 130, undefined, 6, '@0:biliyorsun'], ['Şangır!', 150, 'pembe', '@0:biliyorsun', '@1'], ['Sağlamken çektin: kurtuldu', 112, 'yesil', '@1', '@2'], ['Geç çektin: kırık fotoğraf', 112, 'pembe', '@2', '@3'], ['Blokların fotoğrafı: şematik', 108, 'sari', '@3']]),
    ]}},
    {ad: 'foto', kisim: 'anlat', bolum: 'Çek, patlat, kur', gosteri: true, adim: 2, kod: D2(), ortam: OR(DUG(['cek', 'Fotoğraf çek'], ['patlat', 'Patlat'], ['kur', 'Kur'])), duzen: 'kod', on: 0.4, art: 1.2, c: [
      'Çeken satır iki köşe alıyor, o kutunun fotoğrafını dosyaya yazıyor.',
      ['Kuranı ben yazıyorum. Boş bir şematik iste, dosyadan aç, yerine koy.', null, 0.2],
      ['Koyarken tek köşe yeter, en küçük köşe. En küçük x, y ve z.', 'Koyarken tek köşe yeter, en küçük köşe. En küçük iks, ye ve ze.', 0.3],
      ['Deneyelim. Çekiyorum, yeşil çerçeve. Patlatıyorum. Kuruyorum. İşte geri geldi!', null, 0.2],
    ], i: [['@0:iki', 'fare', '5:loadFromWorld'], ['@0:dosyaya', 'fare', '5:saveToFile'], ['@1:kuranı', 'yaz', 14, '\n    ' + RKUR], ['@2:tek', 'isaret', '15:.place(-3, 64, 10)', '@3'], ['@3', 'duzen', 'oyun'], KAM('@3', KARSI), BAS('@3:çekiyorum', 'cek'), BAS('@3:patlatıyorum', 'patlat'), BAS('@3:kuruyorum', 'kur'), ['@3:geri', 'kutla', 'oyun']]},
    {ad: 'ters', kisim: 'anlat', gosteri: true, adim: 2, kod: D2(RKUR), ortam: OR(DUG(['cek', 'Fotoğraf çek'], ['patlat', 'Patlat'], ['kur', 'Kur']), {sira: 2}), duzen: 'oyun', on: 0.4, art: 1.1, c: [
      'Şimdi sırayı bozuyorum. Patlatıyorum, sonra çekiyorum, sonra da kuruyorum.',
      ['Hiçbir şey düzelmedi! Yıkıntının fotoğrafını çektim, eskisinin üstüne yazdım. Sağlam hali hiçbir yerde yok.', null, 0.5],
    ], i: [KAM('@0', KARSI, 0.5), BAS('@0:patlatıyorum', 'patlat'), BAS('@0:çekiyorum', 'cek'), BAS('@0:kuruyorum', 'kur'), OY('@1'), ['@1:üstüne', 'fare', 'panel:fonk/cek']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Burada fotoğraf patlamadan sonra çekiliyor. Onu patlamanın üstüne al.',
      'Sonra onaran fonksiyonu doldur. Dosyayı aç, kutunun en küçük köşesine koy.',
    ], i: [['@0:fotoğraf', 'isaret', '15:kaydet(c)', '@1'], ['@1:onaran', 'fare', '8:onar'], ['@1:onaran', 'isaret', '8:function onar(c)'], ['@1:en', 'fare', '5:-3, 64, 6']]},
    // ---- 3: hava ----
    {ad: 'kemer', kisim: 'anlat', bolum: 'Havanın kaderi', gosteri: true, adim: 3, kod: D3K, ortam: KEM, duzen: 'oyun', on: 0.4, art: 0.9, c: [
      'Fotoğrafta boşluklar da vardır, şu kemerin altı gibi. Çekiyorum, sonra bozuyorum.',
      ['Bir taş eksik, biri karpuz olmuş, geçidi de kum doldurmuş.', null, 0.2],
      ['Hepsini koyarsam her şey fotoğraftaki gibi olur. Kum bile gitti.', null, 0.2],
      ['Bir daha bozup bu kez havayı atlıyorum. Karpuz düzeldi, ama kum duruyor.', null, 0.2],
      ['Son kez bozuyorum, yalnız boş yerlere koyuyorum. Eksik taş geldi. Karpuzla kuma dokunmadı.', null, 0.2],
    ], i: [KAM('@0', {x: 0.5, z: 1.2, yon: 0, egim: -6}, 0.6), BAS('@0:çekiyorum', 'cek'), BAS('@0:bozuyorum', 'boz'), OY('@1:karpuz'), BAS('@2:hepsini', 'hepsi'), OY('@2:kum'), BAS('@3:bozup', 'boz'), BAS('@3:atlıyorum', 'havasiz'), OY('@3:kum'), BAS('@4:bozuyorum', 'boz'), BAS('@4:boş', 'yalnizBos'), OY('@4:karpuzla')]},
    {ad: 'ikisoru', kisim: 'anlat', gosteri: true, adim: 3, kod: D3K, ortam: KEM, duzen: 'kod', on: 0.3, art: 0.7, c: [
      'Bunu sondaki iki bilgi seçiyor. İlki, dolu yerin üstüne yazayım mı? İkincisi, havayı da koyayım mı?',
      'Hiçbirini yazmazsan ikisi de evet sayılır.',
    ], i: [['@0:sondaki', 'isaret', '3:true, true', '@0:ilki'], ['@0:ilki', 'isaret', '13:false', '@0:ikincisi'], ['@0:ikincisi', 'isaret', '8:false', '@1'], ['@1', 'fare', '3:place']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Savaşta oyuncular kapıya kırık taş yığmış. Duvar onarılıyor, ama kapı tıkalı kalıyor.',
      'Onaran satırın sonundaki iki bilgiye bak. Kapı yine açık olsun.',
    ], i: [['@0:kırık', 'fare', '6:moloz'], ['@1:onaran', 'fare', '11:.place('], ['@1:iki', 'isaret', '11:true, false']]},
    // ---- 4 ----
    {ad: 'soru', soru: 4, duzen: 'soru', on: 0.3, c: ['Boş bir salonun fotoğrafı var. Oyuncular içeriye toprak kuleler dikmiş. Sen havayı atlayarak onardın. Kapıyı açınca ne görürsün?']},
    // ---- 5: kat kat ----
    {ad: 'pasta', kisim: 'anlat', bolum: 'Kat kat kur', gosteri: true, adim: 5, kod: B5, ortam: {}, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Kocaman bir kale kırk sekiz bin bloktur. Yerine koyma işi yarıda durmaz. Hepsi tek tickte konur, herkes donar.',
      'Düğün pastası da tek parça taşınmaz. Her katı ayrı kutuda gelir, masada alttan üste dizilir.',
      'Kaleyi de öyle saklarız. Her katın ayrı bir fotoğrafı olur.',
    ], perde: {gorsel: [
      OYUN('Şenlik alanı', {bak: [[0, 0.5, -2.4, 0, -6]], ek: [[0, BOS], ['@0:tek', [0, 1, 2, 3].flatMap(KALE)], ['@1', D3('air', -7, 64, 10, 7, 72, 10)], ['@1:kutuda', PASTA[0]], ['@1:alttan', PASTA[1]], ['@1:üste', PASTA[2]], ['@1:dizilir', [...PASTA[3], ...MUM]], ['@2', D3('air', -5, 64, 8, 5, 72, 11)], ...[0, 1, 2, 3].map((r) => [`@2:her+${r * 9}`, D3('wool', -6, 64 + r * 2, 10, 6, 64 + r * 2, 10, KRENK[r])])],
        canlilar: [KIM('villager', 6.8, 6.2, {yol: [[0, -6, 5.4], ['@0:hepsi', 5, 5.6], ['@0!', 5, 5.6], ['@0!+8', 6.8, 6.2]], yon: 180, unlem: '@0:donar'}), KIM('sheep', -6.6, 6, {yol: [[0, 6, 7], ['@0:hepsi', -4, 6.4], ['@0!', -4, 6.4], ['@0!+8', -6.6, 6]]})]}),
      ...BY([['Büyük kale: 48.000 blok', 118, 'mavi', 6, '@0:hepsi'], ['Tek tick: herkes donar', 124, 'pembe', '@0:hepsi', '@1'], ['Her kat ayrı kutuda', 130, 'sari', '@1', '@1:alttan'], ['Alttan üste dizilir', 130, 'yesil', '@1:alttan', '@2'], ['Her katın ayrı fotoğrafı', 118, 'turuncu', '@2']]),
    ]}},
    {ad: 'katlar', kisim: 'anlat', gosteri: true, adim: 5, kod: D5(), ortam: OR(DUG(['main', 'Patlat'])), duzen: 'kod', on: 0.4, art: 2.2, c: [
      'Şu döngü her kat için bir fotoğraf çekiyor. Adının sonuna da katın yüksekliğini ekliyor.',
      ['Kuran fonksiyon bir katı koyuyor. Altı tick sonra da bir üst kat için kendini çağırıyor.', null, 0.2],
      ['En üstü geçince dursun. Durmazsa olmayan bir kat arar.', null, 0.2],
      ['Patlatıyorum. Bekle. Bak, creeper ayaklarından başlayıp yükseliyor!', null, 0.3],
    ], i: [['@0:döngü', 'fare', '11:for'], ['@0:yüksekliğini', 'isaret', '13:AD + y', '@0!'], ['@1:kuran', 'yaz', 6, '\n' + IC(KK5).join('\n')], ['@1:üst', 'fare', '8:y + 1'], ['@2:en', 'arasina', 7, '    c.getWorld()', '    ' + DUR + '\n\n'], ['@2:durmazsa', 'fare', '7:return'], ['@3', 'duzen', 'oyun'], KAM('@3', KARSI, 0.5), BAS('@3:patlatıyorum'), OY('@3:bak')]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 5, kod: D5(DUR, '', ...KK5), ortam: OR(DUG(['main', 'Patlat'])), duzen: 'kod', c: ['Küçük bir deneme. Bir satırı silersen resim yine tamamlanır, ama arkasından kırmızı bir hata çıkar. Hangi satır o? Üstüne dokun.'],
      dokun: {dogru: ['7:if (y > UST) return;'], yakin: ['9:c.getWorld()', '10:c.scheduleScript(6'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Dört katı ayrı ayrı kaydet. Kuran fonksiyon on tick arayla bir üst kata geçsin.',
      'Son kattan sonra dursun ve kale onarıldı yazsın. Adları görevde.',
    ], i: [['@0:kaydet', 'isaret', '7:for (var y = ALT; y <= UST; y++)', '@0:kuran'], ['@0:kuran', 'isaret', '12:function katKur(c, y)'], GOR('@1:adları')]},
    // ---- 6: kendini onaran arena ----
    {ad: 'ezilen', kisim: 'anlat', bolum: 'Kaybolan resim', gosteri: true, adim: 6, kod: D6E, ortam: OR(DUG(['main', 'Patlat']), {sira: 6}), duzen: 'oyun', on: 0.4, art: 1, c: [
      'Bu kod her savaşta yeniden fotoğraf çekiyor. Patlatıyorum, onarım bitmeden sabırsız biri yine basıyor.',
      ['Onarılıyor, onarılıyor, bitti. Ama delik deşik!', null, 1.6],
      ['İkinci basış yıkıntının fotoğrafını çekti. Sağlam resim sonsuza kadar kayboldu.', null, 0.6],
    ], i: [KAM('@0', KARSI, 0.6), BAS('@0:patlatıyorum'), BAS('@0:yine'), OY('@1'), ['@2:basış', 'fare', 'panel:fonk/main']]},
    {ad: 'defter', kisim: 'anlat', bolum: 'Defter ve tabela', gosteri: true, adim: 6, kod: B6, ortam: {}, duzen: 'tahta', on: 0.4, art: 1, c: [
      'İki şey lazım. İlki defter. Fotoğraf bir kez çekilir, çekildiği sunucu defterine yazılır.',
      'Öteki kapıdaki tabela. Onarım başlarken meşgul, bitince boş.',
      'Tabelayı deftere yazma. Sunucu kapanırsa yarım kalan onarım silinir. Defterde meşgul kalsaydı, arena bir daha hiç açılmazdı.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 460, y: 110, w: 1000, baslik: 'Sunucu defteri', gir: 4, goster: 4, gizle: '@1:kapıdaki-4', isler: [['Fotoğraf çekildi', '@0:çekilir'], ['Bir daha çekme!', '@0:sunucu']], okuma: [[1, '@0:çekilir'], [2, '@0:sunucu']]},
      {t: 'kagit', x: 460, y: 110, w: 1000, baslik: 'Sunucu defteri', gir: '@2:defterde', goster: '@2:defterde', isler: [['Fotoğraf çekildi', '@2:defterde'], ['Arena meşgul', '@2:meşgul']], okuma: [[2, '@2:meşgul']]},
      {t: 'kutu', x: 740, y: 100, boy: 440, ad: 'mesgul', r: 'turuncu', gir: '@1:kapıdaki', goster: '@1:kapıdaki', gizle: '@2:defterde-4', deger: [['@1:tabela', 'false'], ['@1:onarım', 'true'], ['@1:bitince', 'false'], ['@2:yarım', 'true'], ['@2:silinir', 'false']]},
      ...[['Fotoğraf bir kez', 140, 'sari', '@0:fotoğraf', '@1:kapıdaki'], ['Kapıdaki tabela', 140, 'mavi', '@1:kapıdaki', '@1:onarım'], ['Onarım var: meşgul', 130, 'pembe', '@1:onarım', '@1:bitince'], ['Bitti: buyurun', 140, 'yesil', '@1:bitince', '@2'], ['Deftere yazılmaz', 140, 'pembe', '@2', '@2:sunucu'], ['Sunucu kapandı: tabela sıfır', 108, 'yesil', '@2:sunucu', '@2:defterde'], ['Defterde kalsaydı: hep kilitli', 104, 'pembe', '@2:defterde']].map(([yazi, punto, r, an, son]) => ({t: 'buyuk', x: 210, w: 1500, y: 760, yazi, punto, r, an, ...(son ? {son: son + '-5'} : {})})),
    ]}},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Ana fonksiyonun başında tabelaya bak. Meşgulse haber ver ve çık, değilse meşgul yap.',
      'Fotoğrafı yalnız ilk savaşta çek, çektiğini deftere yaz. Son kattan sonra tabelayı indir, hazır de.',
    ], i: [['@0:ana', 'fare', '22:function main'], ['@0:tabelaya', 'fare', '4:mesgul'], ['@1:ilk', 'isaret', '24:kaydet(c);', '@1:son'], GOR('@1:deftere'), ['@1:son', 'isaret', '16:if (y > UST) return;']]},
    // ---- 7: uykudaki bölge ----
    {ad: 'telefon', kisim: 'anlat', bolum: 'Ördüm abi', gosteri: true, adim: 7, kod: B7, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Başka şehirdeki ustaya telefon açtın, duvarı ör dedin. Ördüm abi, diyor. Gidip bakmadan bilemezsin.',
      'Minecraft da kimsenin olmadığı bölgeyi uyutur. Uyuyan yere blok koyarsan hiçbir şey olmaz. Hata bile çıkmaz.',
    ], perde: {gorsel: [
      OYUN('Uzak arsa', {bak: [[0, 0.5, 0.6, 0, 2]], saat: 3600, ek: [[0, BOS], ['@1:blok', D3('brick_block', -4, 64, 10, 4, 67, 10)], ['@1:hiçbir', D3('air', -4, 64, 10, 4, 67, 10)]],
        canlilar: [KIM('villager', 3.4, 6.4, {ad: 'Usta', yon: 170, el: 'brick', salla: ['@0:ördüm', '@0:abi'], bit: '@1'}), KIM('chicken', -4, 7, {yon: 210, bit: '@1'})], parcacik: [['@1:hiçbir', 'cloud', 0.5, 66, 9, 24, 2, 0.04]]}),
      ...BY([['Duvarı ör!', 140, 'mavi', 6, '@0:ördüm'], ['Ördüm abi', 140, 'yesil', '@0:ördüm', '@0:gidip'], ['Gidip baktın mı?', 140, 'pembe', '@0:gidip', '@1'], ['Kimse yok: bölge uykuda', 114, 'mavi', '@1', '@1:blok'], ['Blok kondu mu? Hayır', 124, 'pembe', '@1:blok', '@1:hata'], ['Hata da yok', 140, 'turuncu', '@1:hata']]),
    ]}},
    {ad: 'fener', kisim: 'anlat', gosteri: true, adim: 7, kod: D7, ortam: {yuklu: 48, konum: [0.5, 0.5]}, duzen: 'esit', on: 0.4, art: 1, c: [
      'Yüz elli blok öteye bir fener dikiyorum. Çalıştırıyorum, yandı diyor.',
      ['Kamerayı oraya uçuruyorum. Fener nerede? Bomboş!', null, 0.2],
      ['Söze güvenme, geri oku. Koyduğum yerdeki bloğun adını yazdırıyorum.', null, 0.3],
      ['Çalıştırıyorum. Hava! Yakalandın.', null, 0.2],
      ['Şematik farklıdır, uyuyan bölgeyi kendisi uyandırır.', null, 0.2],
    ], i: [['@0:yüz', 'fare', '7:150'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], SOH('@0:yandı'), KAM('@1', {x: 150.5, z: 0, yon: 0, egim: -6}, 1.6), OY('@1:fener'), ['@2:geri', 'degistir', 9, '"§eFener yandı!"', '"Orada: " + w.getBlock(150, 64, 8).getBlockId()'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:hava', 'isaret', 'sohbet', '@4']]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Duvarı ördükten sonra bir köşesini geri oku. Taş oradaysa kuruldu de, değilse yaklaş de.',
      'Karşılaştırırken eşittir işaretini kullanma. İki blok aynı mı diye soran emir var, isSame.',
    ].map((x) => (x.includes('isSame') ? [x, x.replace('isSame', 'iz seym')] : x)), i: [['@0:duvarı', 'fare', '7:fill'], ['@0:köşesini', 'isaret', '7:200, 64, 6', '@0:taş'], ['@0:kuruldu', 'isaret', '9:p.send('], GOR('@0:yaklaş'), ['@1:blok', 'fare', '5:tas']]},
    // ---- 8: yalnız bozulan ----
    {ad: 'yapboz', kisim: 'anlat', bolum: 'Yalnız eksik parça', gosteri: true, adim: 8, kod: B8, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Yapbozdan üç parça düştü. Hepsini söküp baştan dizmezsin, yalnız eksikleri koyarsın.',
      'Şematik ise bütün kutuyu baştan yazar. Sandığın içi bile fotoğraftaki haline döner. Ganimet her savaşta yeniden dolar. Oyuncular bayram eder.',
    ], perde: {gorsel: [
      OYUN('Yapboz', {bak: [[0, 0.8, -0.6, 0, -2]], ek: [[0, [...BOS, ...PARCA((i, j) => !KAYIP(i, j)).flat()]], ...AK('@0:eksikleri', PARCA(KAYIP), 9, -6), ['@1:şematik', SANDIK], ['@1:bütün', D3('air', -6, 64, 10, 5, 69, 10)], ...AK('@1:baştan', PARCA(), 1), ['@1:ganimet', [['gold_block', 8, 65, 9]]]],
        canlilar: [KIM('villager', -7.4, 7, {yon: 200, salla: ['@0:eksikleri', '@0:koyarsın']}), KIM('villager', 6.4, 7, {bas: '@1:ganimet', yon: 90, salla: ['@1:dolar', '@1:bayram', '@1:oyuncular'], unlem: '@1:bayram'})], parcacik: [['@1:ganimet', 'happyVillager', 8.5, 65.6, 8.6, 14, 0.6, 0.05]]}),
      ...BY([['Üç parça düştü', 134, 'pembe', 6, '@0:yalnız'], ['Yalnız eksikleri koy', 130, 'yesil', '@0:yalnız', '@1'], ['Şematik: hepsini baştan yazar', 100, 'turuncu', '@1', '@1:sandığın'], ['Sandık da baştan dolar', 122, 'sari', '@1:sandığın']]),
    ]}},
    {ad: 'say', kisim: 'anlat', gosteri: true, adim: 8, kod: D8(), ortam: OR(DUG(['patlat', 'Patlat'], ['say', 'Bozulanı say'])), duzen: 'kod', on: 0.4, art: 1, c: [
      'Burada fotoğraf yerine bir liste var. Her bloğun yeri ve sağlam hali yazıyor.',
      ['Listeyi geziyorum. Dünyadaki blok listedekiyle aynı değilse sayıyorum.', null, 0.2],
      ['Patlatıyorum, sayıyorum. Altmış dört bloktan yalnız otuz ikisi bozulmuş. Gerisine dokunmak boşa iş.', null, 0.2],
    ], i: [['@0:liste', 'fare', '1:kayit'], ['@0:yeri', 'fare', '27:kayit.push'], ['@0:yeri', 'isaret', '27:x: x, y: y, z: 10, blok:', '@0!-6'], ['@1:dünyadaki', 'yaz', 11, '        if (!w.getBlock(k.x, k.y, k.z).isSame(k.blok)) n++;'], ['@1!', 'fare', '11:n++'], ['@2', 'duzen', 'oyun'], KAM('@2', KARSI, 0.5), BAS('@2:patlatıyorum', 'patlat'), BAS('@2:sayıyorum', 'say'), ['@2:altmış', 'isaret', 'sohbet', '@son']]},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      'Son büyük iş senin. Bozulan blokları listeye topla. Bir tickte en çok dördünü koy, kalanı sonraki ticke bırak.',
      'İşi ticklere yayarken kurduğun kuyruk bu. Bitince kaç blok onardığını yaz. O sayıyı işe başlamadan al.',
    ], i: [['@0:bozulan', 'isaret', '23:for (var i', '@0:bir'], ['@0:dördünü', 'fare', '1:DILIM'], ['@1:kuyruk', 'fare', 'editor'], ['@1:kaç', 'isaret', '30:kayit.length']]},
    // ---- 9: kendi oyunun ----
    {ad: 'sira9', bolum: 'Kendi oyununda yap', gorev: 9, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi dünyanda, beş kısa iş. Küçük bir duvarla başla. Kaydı boş arenada al, yoksa kutudaki domuz da kopyalanır. Yaptıkça işaretle.',
    ], i: [['@0:kendi', 'fare', 'madde-0'], ['@0:kaydı', 'fare', 'madde-1'], ['@0:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kod: C6, ortam: {}, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Fotoğrafı yıkımdan önce ve bir kez çek.',
      'Koyarken hava da konur. Atlarsan fazladan bloklar kalır.',
      'Büyük yapıyı katlara böl, katları ticklere yay.',
      'Uyuyan bölgede kimse hata vermez. Koyduğun bloğu geri oku.',
    ], perde: {gorsel: OZET([['Fotoğraf: yıkımdan önce, bir kez', '@0:fotoğrafı'], ['Havayı atlarsan fazlalık kalır', '@1'], ['Kat kat böl, ticklere yay', '@2'], ['Koyduğun bloğu geri oku', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Kaç savaş çıkarsa çıksın arenan ayakta kalıyor, eline sağlık! Sıradaki derste oyuncunun gözünden bir ışın çıkaracağız, nereye baktığını blok blok bulacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-genel', hicsohbet: 's1-genel'},
      durum: [
        {hata: null, neden: 'is not defined', kod: '\\n\\s*fill\\s*\\(', ad: 's1-dunya', yer: '~fill('}, {hata: null, kod: 'fill\\(\\s*"', ad: 's1-tirnak', yer: '~fill("'}, {hata: null, kod: 'fill\\(\\s*-?\\d', ad: 's1-bloksuz', yer: '~fill('}, {hata: null, neden: 'dunya\\.fill 7 bilgi', ad: 's1-sayi', yer: '~fill('},
        {neden: 'Kapının yerinde', kod: 'fill\\(\\s*hava[\\s\\S]*fill\\(\\s*tas', ad: 's1-sira', yer: '~fill(hava', iyi: true}, {neden: 'Kapının yerinde', kod: '\\(\\s*tas\\s*,\\s*0\\s*,\\s*6[45]', ad: 's1-tasla', yer: '~(tas, 0'}, {neden: 'bir köşesi eksik', ad: 's1-kose', yer: '~fill(tas'},
        {neden: 'Kapının yerinde alt', yok: '\\(\\s*hava|removeBlock', ad: 's1-kapisiz', yer: '~fill(tas', iyi: true}, {neden: 'Kapının yerinde üst', ad: 's1-alcak', yer: '~(hava, 0'}, {neden: 'Kapının yerinde alt', ad: 's1-kapiyer', yer: '~(hava'}, {neden: '26 taş kalmalı', kod: 'fill\\(\\s*tas', ad: 's1-genis', yer: '~(hava'}, {neden: 'Duvarın dışına', ad: 's1-kalin', yer: '~fill(tas'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-genel', hicsohbet: 's2-genel'},
      durum: [
        {hata: null, kod: 'scheduleScript\\(\\s*\\d+\\s*,\\s*onar\\s*\\(', ad: 's2-hemen', yer: '~onar(c));'}, {hata: null, kod: 'loadFromFile\\(\\s*"AD"', ad: 's2-adtirnak', yer: '~loadFromFile'}, {hata: null, neden: 'adında kayıtlı', yok: '\\n\\s*kaydet\\s*\\(', ad: 's2-kaydetyok', yer: '~function main'}, {hata: null, neden: 'adında kayıtlı', ad: 's2-ad', yer: '~loadFromFile'}, {hata: null, neden: 'içi boş', ad: 's2-acmadan', yer: '~.place('},
        {neden: 'hiç yıkılmadı', ad: 's2-patlamasiz', yer: '~function main'}, {kod: 'function onar[^}]*loadFromWorld', ad: 's2-yenifoto', yer: '~.place('}, {kod: '\\n\\s*kaydet\\(c\\)[\\s\\S]*explode\\([\\s\\S]*\\n\\s*kaydet\\(c\\)', ad: 's2-iki', yer: '~explode'},
        {neden: 'yanlış yere', ad: 's2-kose', yer: '~.place('}, {kod: 'loadFromFile', yok: '\\.place\\s*\\(', ad: 's2-konmadi', yer: '~loadFromFile'}, {kod: 'explode\\([\\s\\S]*\\n\\s*kaydet\\(c\\)[\\s\\S]*', yok: 'function onar\\(c\\)\\s*\\{\\s*\\}', ad: 's2-sirasiz', yer: '~explode', iyi: true}, {kod: '\\n\\s*kaydet\\(c\\)[\\s\\S]*explode\\(', yok: '\\.place\\s*\\(', ad: 's2-onarsiz', yer: '~function onar', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-genel', hicsohbet: 's3-genel'},
      durum: [
        {neden: 'moloz yığan', ad: 's3-molozsuz', yer: '~function savas'}, {neden: 'Duvarda 26', kod: '\\n\\s+savas\\(c\\)[\\s\\S]*loadFromWorld', ad: 's3-sonra', yer: '~loadFromWorld'}, {neden: 'Duvarda 26', ad: 's3-yer', yer: '~.place('}, {kod: 'place\\([^)]*,\\s*false\\s*,\\s*true\\s*\\)', ad: 's3-ters', yer: '~.place('}, {kod: 'place\\((\\s*-?\\d+\\s*,){3}\\s*false', ad: 's3-yalnizbos', yer: '~.place('},
      ],
    },
    4: {soru: ['s4-temiz', 's4-dogru', 's4-hata'], ipucu: ['s4-ipucu']},
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2', 's5-ipucu3'], goster: 's5-goster', tani: {degismedi: 's5-ayni', eksik: 's5-genel', hicsohbet: 's5-genel'},
      durum: [
        {hata: null, kod: 'scheduleScript\\(\\s*\\d+\\s*,\\s*katKur\\s*\\(', ad: 's5-hemen', yer: '~, katKur('}, {hata: null, kod: '"AD\\s*\\+\\s*y"', ad: 's5-tirnakad', yer: '~"AD'}, {hata: null, neden: '_68" adında', ad: 's5-durmaz', yer: '~function katKur'}, {hata: null, neden: 'adında kayıtlı', yok: 'saveToFile', ad: 's5-kaydetbos', yer: '~function kaydet'}, {hata: null, neden: 'adında kayıtlı', ad: 's5-dosya', yer: '~loadFromFile'},
        {kod: 'saveToFile\\(\\s*AD\\s*\\)', ad: 's5-tekad', yer: '~saveToFile'}, {kod: 'loadFromWorld\\((?=[^)]*\\b64\\b)[^)]*\\b67\\b', ad: 's5-butun', yer: '~loadFromWorld'}, {kod: 'saveToFile', yok: '\\.place\\s*\\(', ad: 's5-kurbos', yer: '~function katKur', iyi: true}, {neden: 'aynı tickte', kod: 'function katKur[\\s\\S]*?(for|while)\\s*\\(', ad: 's5-dongu', yer: '~for (;'}, {neden: 'aynı tickte', kod: 'y\\s*-\\s*1|y--|--y', ad: 's5-ustten', yer: '~y - 1'},
        {kod: 'scheduleScript[^;]*katKur\\(\\s*\\w+\\s*,\\s*y(\\s*\\+\\+)?\\s*\\)', ad: 's5-ayniy', yer: '~katKur(c2, y'}, {kod: 'place\\(\\s*-3\\s*,\\s*6\\d', ad: 's5-yer', yer: '~.place('}, {kod: 'y\\s*>=\\s*UST', neden: '^Sonunda', ad: 's5-sonkat', yer: '~>= UST'}, {neden: '^Sonunda duvarda 26 taş olmalı, 14', yok: 'scheduleScript[\\s\\S]*scheduleScript', ad: 's5-tekkat', yer: '~.place(', iyi: true},
        {neden: '^İki kat arasında', ad: 's5-sure', yer: '~katKur(c2, y + 1)'}, {neden: 'Daha ilk katta', ad: 's5-erken', yer: '~.send('}, {neden: '^İş bitince', yok: '\\.send\\s*\\(', ad: 's5-mesajsiz', yer: '~y > UST', iyi: true}, {neden: '^İş bitince', ad: 's5-mesaj', yer: '~.send('},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2', 's6-ipucu3'], goster: 's6-goster', tani: {degismedi: 's6-ayni', eksik: 's6-genel', hicsohbet: 's6-genel'},
      durum: [
        {hata: null, kod: 'if\\s*\\(\\s*mesgul\\s*=\\s*(true|false)', ad: 's6-esittir', yer: '~if (mesgul ='}, {hata: null, kod: 'function main[\\s\\S]*(var\\s+mesgul|,\\s*mesgul\\s*=)', ad: 's6-yerel', yer: '~function main'}, {hata: null, kod: 'if\\s*\\([^!\\n]*\\.has\\(', yok: '\\.has\\([^\\n]*(false|else)', neden: 'adında kayıtlı', ad: 's6-terskosul', yer: '~.has('}, {hata: null, neden: 'adında kayıtlı', ad: 's6-kayitsiz', yer: '~function main'},
        {neden: 'ikinci patlama', kod: 'mesgul\\s*=\\s*true', yok: 'if\\s*\\(\\s*mesgul', ad: 's6-bekcisiz', yer: '~mesgul = true', iyi: true}, {neden: 'ikinci patlama', kod: 'if\\s*\\(\\s*mesgul', yok: 'mesgul\\s*=\\s*true', ad: 's6-kaldirmadi', yer: '~if (mesgul', iyi: true}, {neden: 'ikinci patlama', kod: 'if\\s*\\(\\s*mesgul\\s*\\)\\s*\\{((?!return)[^}])*\\}', ad: 's6-donmedi', yer: '~if (mesgul'}, {neden: 'ikinci patlama', kod: 'function main[\\s\\S]*mesgul\\s*=\\s*false', ad: 's6-erken', yer: '~    mesgul = false;'},
        {neden: 'ikinci patlama', ad: 's6-ayni', yer: '~function main'}, {neden: 'savaş başlamadı', yok: 'Arena hazır!', ad: 's6-hazirsiz', yer: '~y > UST', iyi: true}, {neden: 'savaş başlamadı', yok: 'function katKur[\\s\\S]*mesgul\\s*=\\s*false', ad: 's6-inmedi', yer: '~y > UST'}, {neden: 'savaş başlamadı', kod: 'return;\\s*mesgul\\s*=\\s*false', ad: 's6-sonrasi', yer: '~return;'},
        {neden: 'iki taş söktüm', yok: '\\.has\\(|getNumber\\(', ad: 's6-hep', yer: '~    kaydet(c);'}, {neden: 'iki taş söktüm', yok: '\\.set\\w+\\(', ad: 's6-yazmadi', yer: '~    kaydet(c);'}, {neden: 'iki taş söktüm', ad: 's6-adlar', yer: '~.set'}, {neden: '^İkinci basışta', ad: 's6-sessiz', yer: '~if (mesgul', iyi: true}, {neden: '^Onarım bitince', ad: 's6-mesajsiz', yer: '~y > UST', iyi: true},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-ayni', eksik: 's7-genel', hicsohbet: 's7-genel'},
      durum: [
        {hata: null, kod: 'isSame\\(\\s*"', ad: 's7-tirnak', yer: '~isSame('}, {kod: 'getPosition|distance|isPlayerIn', ad: 's7-konum', yer: '~getPosition'}, {kod: 'getBlock\\([\\s\\S]*fill\\(', ad: 's7-once', yer: '~fill('}, {kod: '\\.isAir(?!\\s*\\()', ad: 's7-parantez', yer: '~.isAir'}, {neden: 'yüklü değildi', kod: 'null|undefined', ad: 's7-null', yer: '~getBlock('},
        {neden: 'yüklü değildi[\\s\\S]*Duvar örüldü', ad: 's7-terscevap', yer: '~getBlock('}, {neden: 'yüklü değildi', kod: 'fill\\([^)]*\\)[;\\s]*p\\.send\\([^)]*kuruldu[\\s\\S]*getBlock', ad: 's7-ikisi', yer: '~kuruldu'}, {neden: '^Duvar örüldü', kod: 'getBlock\\((?!\\s*20[0-6]\\s*,\\s*6[4-7]\\s*,\\s*6\\s*\\))', ad: 's7-yer', yer: '~getBlock('}, {neden: '^"Bölge yüklü', yok: 'yaklaş', ad: 's7-sessiz', yer: '~getBlock(', iyi: true}, {neden: '^"Bölge yüklü|^Duvar örüldü', ad: 's7-mesaj', yer: '~p.send('},
      ],
    },
    8: {
      dogru: ['s8-dogru'], ipucu: ['s8-ipucu', 's8-ipucu2', 's8-ipucu3'], goster: 's8-goster', tani: {degismedi: 's8-ayni', eksik: 's8-genel', hicsohbet: 's8-genel'},
      durum: [
        {hata: null, kod: 'scheduleScript\\(\\s*\\d+\\s*,\\s*isle\\s*\\(', ad: 's8-hemen', yer: '~, isle('}, {hata: null, neden: '"\\w+" from undefined', ad: 's8-bos', yer: '~i < DILIM'}, {neden: '^Duvarda 26 taş olmalı, 12', kod: 'if\\s*\\(\\s*(dunya|c\\.)[^\\n]*isSame', ad: 's8-terssart', yer: '~.isSame('}, {neden: 'ama 0 blok', kod: 'isler\\.push', ad: 's8-cagirmadi', yer: '~isler.push', iyi: true},
        {neden: '^Duvarda 26 taş olmalı, 1[5-9]', kod: 'function isle', ad: 's8-tekdilim', yer: '~function isle', iyi: true}, {neden: 'ama 28 blok', kod: 'shift|splice|pop|slice', ad: 's8-hepsi', yer: '~isler.push'}, {neden: '^Bir tickte 1\\d', ad: 's8-dilimsiz', yer: '~setBlock', iyi: true}, {neden: '^Bir tickte', ad: 's8-dilim', yer: '~DILIM ='}, {neden: '"[^"]*Onarıldı: 0 blok" yazıyor', ad: 's8-sifir', yer: '~Onarıldı'}, {neden: 'Mesaj bir kez', ad: 's8-cokmesaj', yer: '~Onarıldı'}, {neden: '^"Onarıldı', ad: 's8-mesaj', yer: '~c.getSubject().send'},
      ],
    },
    9: {dogru: ['s9-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! O satır olmasa dokuzuncu katı da arardı. Öyle bir dosya yok.', 'Tuhafı şu, dosyayı açan emir susar. Hata bir adım sonra, yerine koyarken çıkar. Bu hatada ilk bakacağın yer dosya adı.'], i: [['@0:satır', 'fare', '7:if'], ['@1:açan', 'odak', [9]]]},
    'dokun-yakin': {c: ['O işini yapan bir satır, silersen resim yarım kalır. Biz bekçiyi arıyoruz, en üst katı geçince dur diyen satırı.'], i: [['@0:bekçiyi', 'odak', [7]]]},
    'dokun-uzak': {c: ['Orası değil. Kuran fonksiyonun içine bak. Katlar bitince onu durduran bir satır var.'], i: [['@0:kuran', 'odak', [7, 9, 10]]]},
    // ---- 1. Duvar ve kapı ----
    's1-dogru': {c: ['Yirmi altı blok, iki satır. Köşeleri bilmen yetti, eline sağlık!'], i: [KUT]},
    's1-ayni': {c: ['Şimdilik tek taş var, köşede. O satırı sil, yerine iki köşe isteyen doldurma satırını yaz.'], i: [OY('@0:tek'), ['@0:satırı', 'isaret', '7:dunya.setBlock']]},
    's1-dunya': {c: ['Doldurma işini kimin yapacağını yazmadın. Duvarı dünya örer, başına dünya kutusunu ve bir nokta koy.'], i: YER('@0:başına')},
    's1-tirnak': {c: ['Buraya bloğun adını yazmışsın, o ise bloğun kendisini istiyor. Yukarıda hazır, tas kutusunu koy.'], i: [...YER('@0'), ['@0:yukarıda', 'fare', '4:tas']]},
    's1-bloksuz': {c: ['Sayılar tamam, ama hangi bloktan öreceğini söylemedin. En başa blok gelir, sonra köşeler.'], i: YER('@0:en')},
    's1-sayi': {c: ['Bilgilerden biri eksik ya da fazla. Bir blok, sonra üç sayı bir köşe, üç sayı karşı köşe. Toplam yedi.'], i: YER('@0:bir')},
    's1-sira': {c: ['İki satır da doğru, ama kapıyı ilk açmışsın. Duvar arkasından gelip kapattı. İki satırın yerini değiştir.'], i: YER('@0:kapıyı')},
    's1-tasla': {c: ['Kapının yeri doğru, ama onu taşla doldurmuşsun. Boşaltmak için oraya hava koyarsın.'], i: YER('@0:taşla')},
    's1-kose': {c: ['Duvarın bir köşesi boş kaldı. Karşı köşe hem yanda hem yukarıda olmalı. Sayıları görevle karşılaştır.'], i: [...YER('@0'), GOR('@0:sayıları')]},
    's1-kapisiz': {c: ['Duvar tamam! Şimdi kapı. Altına aynı işi havayla yapan bir satır yaz.'], i: [OY('@0'), ...YER('@0:altına')]},
    's1-alcak': {c: ['Kapı açıldı, ama bir blokluk. Bizim oyuncu iki blok boyunda, kafasını çarpar. Bir üstünü de boşalt.'], i: [OY('@0'), ...YER('@0:bir#2')]},
    's1-kapiyer': {c: ['Boşluk başka yere açılmış. Kapı duvarın tam ortasında olacak. Köşelerini görevden al.'], i: [OY('@0'), ...YER('@0:köşelerini')]},
    's1-genis': {c: ['Kapı biraz fazla büyük olmuş, duvardan da taş gitmiş. Bir blok geniş, iki blok yüksek kalsın.'], i: [OY('@0'), ...YER('@0:bir')]},
    's1-kalin': {c: ['Duvar bir kat değil, kalın bir blok olmuş. İki köşenin son sayısı aynı olsun, ikisi de altı.'], i: [OY('@0'), ...YER('@0:iki')]},
    's1-genel': {c: ['Duvar henüz görevdeki gibi değil. Taşla doldur, altına havayla kapıyı aç. Köşeler görevde yazıyor.'], i: [GOR('@0:köşeler')]},
    's1-ipucu': {c: ['Dünyaya doldur dersin, eline yedi bilgi verirsin. Taş, sonra bir köşenin üç sayısı, sonra karşı köşenin üç sayısı.'], i: [['@0:taş', 'fare', '4:tas'], GOR('@0:köşenin')]},
    's1-ipucu2': {c: ['Kapının iki köşesi alt alta iki blok. Yalnız ortadaki sayı değişir, altmış dört ve altmış beş.'], i: [GOR('@0:altmış')]},
    's1-goster': {gosteri: true, kod: B1, ortam: {varliklar: []}, duzen: 'esit', c: [
      ['Tek taşın yerine, sol alttan sağ üste bütün duvar.', null, 0.2], ['Altına havayla kapı. İkisini çalıştırıyorum.', null, 0.2], ['Duvar da tamam, kapı da!', null, 0.4],
    ], i: [['@0:tek', 'degistir', 7, 'dunya.setBlock(tas, -3, 64, 6);', DUVAR], ['@1:altına', 'ekle', 7, '    ' + KAPI], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@2', 'fare', 'oyun']]},
    // ---- 2. Önce fotoğraf ----
    's2-dogru': {c: ['Taşı taşına geri geldi! Tertemiz bir duvarla bir daha izle.', ['Yeşil çerçeve, fotoğraf. Patladı. İki saniye sonra sarı çerçeve, işte duvar!', null, 0.2]], i: [KUT, TEMIZ('@0:tertemiz'), CAL('@1'), OY('@1:patladı')]},
    's2-ayni': {c: ['Patladı ve öyle kaldı. İlk iş, fotoğrafı çeken satırı patlamanın üstüne almak.'], i: [OY('@0'), ['@0:fotoğrafı', 'isaret', '15:kaydet(c)']]},
    's2-hemen': {c: ['Onarımı ileriye bırakmadın, hemen çağırdın. Zamanlayan emir yalnız adını ister. Adın arkasındaki parantezi sil.'], i: YER('@0:adın')},
    's2-adtirnak': {c: ['Bu, içinde AD yazan bir dosya arıyor. O bir kutunun adı, tırnakları kaldır.'].map((x) => [x, x.replace('AD', 'ad')]), i: [...YER('@0'), ['@0:kutunun', 'fare', '1:AD']]},
    's2-kaydetyok': {c: ['Fotoğraf hiç çekilmedi, açılacak dosya da yok. Ana fonksiyonda, patlamadan önce kaydı çağır.'], i: YER('@0:ana')},
    's2-ad': {c: ['Bu adda bir fotoğraf yok. Kaydederken kullandığın kutuyu burada da kullan, harfi harfine aynı olur.'], i: [...YER('@0'), ['@0:kaydederken', 'fare', '5:AD']]},
    's2-acmadan': {c: ['Boş bir şematiği yerine koymaya çalıştın. İçinde hiç fotoğraf yok. Arada dosyayı açmayı unutma.'], i: YER('@0:arada')},
    's2-patlamasiz': {c: ['Patlama satırı gitmiş, onarılacak bir şey kalmadı. Onu geri koy, kaydın altına.'], i: YER('@0:onu')},
    's2-yenifoto': {c: ['Onarırken yeni bir fotoğraf çekiyorsun, duvar o an yıkık. Dünyadan değil, dosyadan al.'], i: YER('@0:dünyadan')},
    's2-iki': {c: ['İlk fotoğraf güzeldi, ama patlamadan sonra bir tane daha çektin. Yenisi eskisini ezdi. Alttakini sil.'], i: YER('@0:alttakini')},
    's2-kose': {c: ['Duvar yan tarafa kaydı. Koyarken kutunun ortasını değil, en küçük köşesini ver.'], i: [OY('@0'), ...YER('@0:koyarken')]},
    's2-konmadi': {c: ['Dosyayı açtın, ama fotoğraf elinde kaldı. Zincirin sonuna yerine koyan emri ekle, köşesiyle.'], i: YER('@0:zincirin')},
    's2-sirasiz': {c: ['Onarım yazıldı, yolun yarısı bitti! Ama fotoğraf hâlâ patlamadan sonra. Yıkıntı geri geliyor. Kaydı üste al.'], i: [...YER('@0:fotoğraf'), OY('@0:yıkıntı')]},
    's2-onarsiz': {c: ['Güzel, fotoğraf artık zamanında çekiliyor. Şimdi onaran fonksiyonun içini doldur.'], i: YER('@0:onaran')},
    's2-genel': {c: ['Duvar tamamlanmadı. Sıra şöyle olmalı. Fotoğrafı çek, patlat, sonra dosyadan açıp köşesine koy.'], i: [OY('@0')]},
    's2-ipucu': {c: ['Onaran fonksiyon tek satır. Boş bir şematik iste, dosyadan aç, yerine koy. Üç emir, aralarında nokta.'], i: [['@0:onaran', 'fare', '5:createSchematic']]},
    's2-ipucu2': {c: ['Yerine koyarken kutunun en küçük köşesi. Kaydederken yazdığın ilk üç sayı zaten o.'], i: [['@0:kaydederken', 'fare', '5:-3, 64, 6']]},
    's2-goster': {gosteri: true, art: 0.8, kod: B2, ortam: DVR, duzen: 'esit', c: [
      ['Kaydı patlamanın üstüne alıyorum.', null, 0.2], ['Onaran fonksiyon. Dosyadan aç, köşesine koy.', null, 0.2], ['Çalıştırıyorum. Patladı, iki saniye, geri geldi!', null, 0.3],
    ], i: [['@0:kaydı', 'degistir', 15, 'kaydet(c);', PAT], ['@0:üstüne', 'degistir', 14, PAT, 'kaydet(c);'], ['@1:dosyadan', 'yaz', 9, '\n    ' + ONAR2], ['@2', 'fare', 'calistir'], CAL('@2:çalıştırıyorum+16'), OY('@2:iki')]},
    // ---- 3. Hava ----
    's3-dogru': {c: ['Fotoğrafta boş olan yer, dünyada da boşaldı! Tertemiz bir duvarla bir daha bak.', ['Moloz kapıda. Bekle. Ve kapı açık!', null, 0.2]], i: [KUT, TEMIZ('@0:tertemiz'), CAL('@1'), OY('@1:kapı')]},
    's3-ayni': {c: ['Duvar onarıldı, kapı hâlâ tıkalı. En sondaki bilgi, havayı da koyayım mı diye soruyor. Şimdi ne diyor?'], i: [OY('@0:kapı'), ['@0:en', 'isaret', '11:true, false']]},
    's3-molozsuz': {c: ['Molozu hiç yığmazsan temizlenecek bir şey de kalmaz, ama gerçek savaşta oyuncular yığar. O satır dursun, onaranı değiştir.'], i: YER('@0:o')},
    's3-sonra': {c: ['Fotoğraf savaştan sonraya kaymış, molozu da çekti. Onu en üste geri al. Değişecek tek yer, onaran satır.'], i: YER('@0:onu')},
    's3-yer': {c: ['Duvar başka yere kuruldu. İlk üç sayı köşe, onlara dokunma. Yalnız sondaki iki bilgiyle oyna.'], i: [OY('@0'), ...YER('@0:yalnız')]},
    's3-ters': {c: ['Hava geldi, ama bu kez dolu yerin üstüne yazma dedin. Moloz dolu yer sayılıyor. İki sorunun cevabı da evet olmalı.'], i: YER('@0:iki')},
    's3-yalnizbos': {c: ['Bu, yalnız boş yerlere koy demek. Moloz yer kapladığı için ona dokunmadı. Dolu yerin üstüne de yazsın.'], i: [...YER('@0'), OY('@0:moloz')]},
    's3-genel': {c: ['Kapı daha açılmadı. Yalnız onaran satırın sonundaki iki bilgiyi değiştir, gerisi kalsın.'], i: [['@0:onaran', 'fare', '11:.place(']]},
    's3-ipucu': {c: ['Kapıyı açacak olan şey hava bloklarıdır. Şu an onları atlıyorsun.'], i: [['@0:onları', 'isaret', '11:true, false']]},
    's3-ipucu2': {c: ['Sondaki false, havayı koyma demek. Onu true yap.'], i: [['@0:sondaki', 'isaret', '11:true, false']]},
    's3-goster': {gosteri: true, kod: B3, ortam: DVR, duzen: 'esit', c: [
      ['Son bilgi, havayı da koyayım mı? Evet.', null, 0.2], ['Çalıştırıyorum. Moloz kapıda.', null, 0.3], ['Ve gitti!', null, 0.9],
    ], i: [['@0:evet', 'degistir', 11, 'true, false', 'true, true'], ['@1', 'fare', 'calistir'], CAL('@1:çalıştırıyorum+16'), OY('@1:moloz'), ['@2:gitti', 'kutla', 'oyun']]},
    // ---- 4. Soru ----
    's4-dogru': {c: ['Evet. Eksik taşlar gelir, sonradan dikilen kuleler kalır. Boş salonu geri istiyorsan havayı da koyarsın.']},
    's4-temiz': {c: ['Kuleleri silecek olan şey havaydı, sen onu atladın. Kumlu kemeri düşün, ne kalmıştı?']},
    's4-hata': {c: ['Hata çıkmaz, eksik taşlar da yerine konur. Yalnız boşluklar atlanır. O zaman kulelere ne olur?']},
    's4-ipucu': {c: ['Kemerde havayı atladığımda kum yerinde kalmıştı. Kuleler de kum gibi, sonradan geldi.']},
    // ---- 5. Kat kat ----
    's5-dogru': {c: ['Dört kat, dört fotoğraf! Tertemiz bir duvarla bir daha izle.', ['Alttan başlıyor. Bir, iki, üç, dört. Büyük kalede de tick başına yalnız bir kat işlenir.', null, 1.6]], i: [KUT, TEMIZ('@0:tertemiz'), CAL('@0!'), OY('@1')]},
    's5-ayni': {c: ['Patladı, ama ne kaydeden var ne kuran. Döngünün içinden başla. Her turda tek bir katın fotoğrafını çek.'], i: [['@0:döngünün', 'isaret', '7:for (var y = ALT; y <= UST; y++)']]},
    's5-hemen': {c: ['Üst katı hemen çağırdın, beklemeye bir şey kalmadı. Çağrıyı küçük bir fonksiyonun içine sar, öyle ver.'], i: YER('@0:çağrıyı')},
    's5-tirnakad': {c: ['Tırnağın içindeki artı, artık bir harf. Tırnakları kaldır, ad ile kat numarası gerçekten birleşsin.'], i: YER('@0')},
    's5-durmaz': {c: ['Duvar bitti, kod durmadı. Beşinci katı aradı, öyle bir dosya yok. Fonksiyonun başında en üst katı geçtin mi diye sor, geçtiysen çık.'], i: YER('@0:fonksiyonun')},
    's5-kaydetbos': {c: ['Kuran fonksiyon hazır, ama açacak dosya yok. Kaydeden döngünün içi hâlâ boş.'], i: YER('@0:kaydeden')},
    's5-dosya': {c: ['Bu adda bir kat kaydedilmemiş. Açarken de kaydederken kullandığın adı kullan, ad artı kat numarası.'], i: YER('@0')},
    's5-tekad': {c: ['Dört fotoğraf da aynı dosyaya yazıldı, geriye yalnız en üst kat kaldı. Adın sonuna kat numarasını ekle.'], i: YER('@0:adın')},
    's5-butun': {c: ['Her turda bütün duvarı çekiyorsun. Tek kat olsun. İki köşenin yüksekliği de döngüdeki sayı olmalı.'], i: YER('@0:iki')},
    's5-kurbos': {c: ['Dört kat da kaydedildi, güzel! Şimdi kuran fonksiyon. Dosyayı aç, o katın köşesine koy.'], i: YER('@0:kuran')},
    's5-tekkat': {c: ['İlk kat yerine geldi! Şimdi altına, on tick sonra bir üst kat için kendini çağıran satırı yaz.'], i: [OY('@0'), ...YER('@0:altına')]},
    's5-ayniy': {c: ['On tick sonra yine aynı katı kuruyor, hep zemin katta kalmış. Çağırırken kat numarasına bir ekle.'], i: [OY('@0'), ...YER('@0:çağırırken')]},
    's5-dongu': {c: ['Döngü hepsini aynı tickte kurdu, yani yine tek parça. Döngüyü kaldır. Bir kat koy, sonrakini zamanla.'], i: YER('@0')},
    's5-ustten': {c: ['Çatıdan başlamışsın! Duvar havada asılı kaldı. En alttan başla, her seferinde bir ekle.'], i: [OY('@0'), ...YER('@0:en')]},
    's5-yer': {c: ['Bütün katlar aynı yüksekliğe konuyor. Koyduğun köşenin ortadaki sayısı, katın numarası olsun.'], i: YER('@0:koyduğun')},
    's5-sonkat': {c: ['Bir kat erken durdu, tepesi eksik kaldı. En üst katı da kursun, ancak onu geçince çıksın.'], i: [OY('@0'), ...YER('@0:en')]},
    's5-sure': {c: ['Katlar sırayla geliyor, çok iyi. Ama görev iki kat arasında on tick istiyor. Süreyi düzelt.'], i: YER('@0:süreyi')},
    's5-erken': {c: ['Daha ilk katta onarıldı dedi. Mesaj, en üst katı geçince çalışan yerde dursun. Oradan çıkmadan hemen önce.'], i: [SOH('@0'), ...YER('@0:mesaj')]},
    's5-mesajsiz': {c: ['Duvar kat kat yükseldi! Yalnız kimsenin haberi yok. Durduğun yerde, çıkmadan önce mesajı yaz.'], i: [OY('@0'), ...YER('@0:durduğun')]},
    's5-mesaj': {c: ['Mesaj geldi, ama görevdekinden farklı. Kale onarıldı, sonunda da ünlem.'], i: [SOH('@0'), GOR('@0:görevdekinden')]},
    's5-genel': {c: ['Duvar beklenen gibi tamamlanmadı. Her kat kendi adıyla kaydedilsin, kendi yüksekliğine konsun, sonra bir üst kat zamanlansın.'], i: [OY('@0')]},
    's5-ipucu': {c: ['Tek katın iki köşesinde yükseklik aynıdır. İkisinin de ortasına döngüdeki sayıyı yaz, dosya adının sonuna da ekle.'], i: [['@0:döngüdeki', 'fare', '7:y']]},
    's5-ipucu2': {c: ['Kuran fonksiyon ilk iş sınıra bakar. Geçtiyse haber verir ve çıkar.']},
    's5-ipucu3': {c: ['Geçmediyse iki satır. Biri o katı koyar, öteki on tick sonra bir üst katla kendini çağırır.']},
    's5-goster': {gosteri: true, art: 1.2, kod: B5, ortam: DVR, duzen: 'esit', c: [
      ['Döngüde her katı kendi adıyla kaydediyorum.', null, 0.2], ['En üstü geçtiysek haber ver ve çık.', null, 0.2], ['Değilse bu katı koy, on tick sonra bir üst kata geç.', null, 0.2], ['Çalıştırıyorum. Patladı, bekle.', null, 0.3], ['Bak, kat kat yükseliyor!', null, 0.7],
    ], i: [['@0:her', 'yaz', 8, '\n' + IC(IC([CEK5])).join('\n')], ['@1:geçtiysek', 'yaz', 14, '\n' + IC(DUR5(HABER5)).join('\n')], ['@2:katı', 'yaz', 20, '\n    ' + KUR5], ['@2:on', 'ekle', 21, '    ' + SON5()], ['@3', 'fare', 'calistir'], CAL('@3:çalıştırıyorum+16'), OY('@3:patladı')]},
    // ---- 6. Kendini onaran arena ----
    's6-dogru': {c: ['Arena kendi kendini onarıyor! Tertemiz bir arenada iki kez üst üste basıyorum.', ['Hazırlanıyor dedi, ikinci patlama olmadı. Kaç savaş görürse görsün, ilk gününe dönecek.', null, 0.3]], i: [KUT, TEMIZ('@0:tertemiz'), CAL('@0:iki'), CAL('@0:basıyorum'), SOH('@1'), OY('@1:kaç')]},
    's6-ayni': {c: ['Patlıyor, onarılıyor. Ama bu kod her savaşta yeniden çekiyor, üst üste basılınca da durmuyor. Tabeladan başla. Meşgulse haber ver ve çık.'], i: [['@0:her', 'isaret', '24:kaydet(c);'], ['@0:tabeladan', 'fare', '4:mesgul']]},
    's6-esittir': {c: ['Tek eşittir sormaz, yazar. Tabelayı her basışta kendin meşgul yapıyorsun, kapı hiç açılmıyor. Yalnız adını yazman yeter.'], i: YER('@0:tabelayı')},
    's6-yerel': {c: ['Tabelayı fonksiyonun içinde yeniden kurmuşsun. Her basışta sıfırdan başlıyor, eskisini unutuyor. En üstteki tek tabela yeter, bunu sil.'], i: [...YER('@0'), ['@0:en', 'fare', '4:mesgul']]},
    's6-terskosul': {c: ['Soru ters dönmüş. Çekildi yazıyorsa bir daha çekiyor, yazmıyorsa hiç çekmiyor. Başına ünlem koy.'], i: YER('@0:başına')},
    's6-kayitsiz': {c: ['Hiç fotoğraf çekilmemiş, açılacak dosya yok. İlk savaşta, patlamadan önce kaydı çağır.'], i: YER('@0:ilk')},
    's6-bekcisiz': {c: ['Tabelayı meşgule çevirdin, güzel. Ama kimse dönüp bakmıyor. En başta sor, meşgulse haber ver ve çık.'], i: YER('@0:en')},
    's6-kaldirmadi': {c: ['Bekçi tabelaya bakıyor, ama tabelada hep boş yazıyor. Bekçiden sonra onu meşgul yap.'], i: YER('@0:bekçiden')},
    's6-donmedi': {c: ['Hazırlanıyor dedi, sonra yine de patlattı. Mesajdan sonra fonksiyondan çık.'], i: [SOH('@0'), ...YER('@0:mesajdan')]},
    's6-erken': {c: ['Tabelayı ana fonksiyonda hemen indirmişsin, onarım daha başlamadı bile. Onu son kattan sonraya taşı.'], i: YER('@0')},
    's6-hazirsiz': {c: ['Bekçi iş başında! Ama onarım bitince tabelayı indiren yok. En üst katı geçince indir, hazır de, sonra çık.'], i: YER('@0:en')},
    's6-inmedi': {c: ['Hazır diyor, ama tabela hâlâ meşgul. İkinci savaş hiç başlamıyor. Aynı yerde tabelayı da indir.'], i: [SOH('@0'), ...YER('@0:aynı')]},
    's6-sonrasi': {c: ['Tabelayı indiren satır, çıkıştan sonra kalmış, ona hiç sıra gelmiyor. Çıkmadan önceye al.'], i: YER('@0:çıkıştan')},
    's6-hep': {c: ['Fotoğraf her savaşta yeniden çekiliyor. İki taş söktüm, eksik hali kaydetti. Kaydı, defterde daha yazmıyorsa koşuluna bağla.'], i: [...YER('@0'), ['@0:defterde', 'fare', 'defter']]},
    's6-yazmadi': {c: ['Deftere bakıyorsun, ama deftere hiç yazmıyorsun. O yüzden hep ilk savaş sanıyor. Kaydın altına çekildi diye yaz.'], i: [['@0:deftere', 'fare', 'defter'], ...YER('@0:kaydın')]},
    's6-adlar': {c: ['Bir adla soruyorsun, başka adla yazıyorsun. İki yerde de aynı ad olsun, görevdeki.'], i: [...YER('@0'), GOR('@0:görevdeki')]},
    's6-sessiz': {c: ['İkinci basışı durdurdun, çok iyi. Ama oyuncu düğme bozuk sanacak. Çıkmadan önce ona haber ver.'], i: [SOH('@0:oyuncu'), ...YER('@0:çıkmadan')]},
    's6-mesajsiz': {c: ['Tabela iniyor, savaş yeniden başlıyor. Eksik olan tek şey haber. Onarım bitince arena hazır yaz, ünlemiyle.'], i: YER('@0:onarım')},
    's6-genel': {c: ['Duvar zamanında tamamlanmadı. Kuran kısım hazırdı, katların arası on tick kalsın. Sen yalnız başını ve sonunu değiştir.'], i: [OY('@0'), GOR('@0:sen')]},
    's6-ipucu': {c: ['Ana fonksiyonun ilk satırları bekçidir. Meşgulse haber ver ve çık. Onu geçen, tabelayı meşgul yapar.'], i: [['@0:tabelayı', 'fare', '4:mesgul']]},
    's6-ipucu2': {c: ['Kayıt için sunucu defterine sor. Bu ad yoksa kaydet, sonra o adla bir yaz.'], i: [['@0:sunucu', 'fare', 'defter'], GOR('@0:ad')]},
    's6-ipucu3': {c: ['Tabela tek yerde iner, en üst kat geçilince. Orada üç iş var. İndir, hazır de, çık.']},
    's6-goster': {gosteri: true, kod: B6, ortam: {...DVR, defterGoster: true}, duzen: 'esit', c: [
      ['Son kattan sonra tabelayı indir, hazır de, çık.', null, 0.2], ['Başta bekçi. Meşgulse haber ver ve çık, değilse meşgul yap.', null, 0.2], ['Fotoğraf yalnız ilk savaşta. Çekildi diye deftere yaz.', null, 0.2], ['İki kez basıyorum. İkincisini geri çevirdi!', null, 0.3],
    ], i: [['@0:son', 'degistir', 16, 'if (y > UST) return;', DUR5(BOSALT, HAZIR).slice(0, -1).join('\n    ')], ['@1:meşgulse', 'arasina', 29, '    kaydet(c);', '    ' + DEF6 + '\n\n' + IC([...BEKCI(), DOLU]).join('\n') + '\n\n'], ['@2:ilk', 'degistir', 39, 'kaydet(c);', ILK().slice(0, -1).join('\n    ')], ['@3', 'fare', 'calistir'], CAL('@3:iki+16'), CAL('@3:ikincisini'), SOH('@3:geri')]},
    // ---- 7. Uykudaki bölge ----
    's7-dogru': {c: ['Script artık yalan söylemiyor. Taşı görmeden kuruldu demiyor.'], i: [KUT, SOH('@0')]},
    's7-ayni': {c: ['Kuruldu diyor, ama orada hiçbir şey yok. Doldurduktan sonra bir köşeyi oku, mesajı ona göre seç.'], i: [SOH('@0'), ['@0:doldurduktan', 'fare', '7:200, 64, 6']]},
    's7-tirnak': {c: ['Bu soru bir blokla karşılaştırır, sen bir yazı verdin. Yukarıdaki tas kutusunu koy.'], i: [...YER('@0'), ['@0:yukarıdaki', 'fare', '5:tas']]},
    's7-konum': {c: ['Sen uzaktasın, ama arenada başka biri olabilir. O zaman bölge uyanıktır, duvar da örülür. Uzaklığa değil, bloğa bak.'], i: YER('@0:uzaklığa')},
    's7-once': {c: ['Köşeyi duvarı örmeden okuyorsun. O an orası herkes için boş. Okumayı doldurmanın altına al.'], i: YER('@0:okumayı')},
    's7-parantez': {c: ['Soru yarım kalmış, parantezi yok. Öyle yazınca cevap hep evet çıkar. Sonuna parantez koy.'], i: YER('@0:sonuna')},
    's7-null': {c: ['Uyuyan bölge boş cevap vermez, hava verir. O yüzden bu soru hep evet. Oradaki blok taş mı, onu sor.'], i: YER('@0:o')},
    's7-terscevap': {c: ['Cevaplar yer değiştirmiş. Taş oradaysa kuruldu, değilse yaklaş. İki mesajı değiş tokuş et.'], i: YER('@0:taş')},
    's7-ikisi': {c: ['Eski mesaj yerinde kalmış, bakmadan kuruldu diyor. Onu sil, sonra bloğu görünce söyle.'], i: YER('@0')},
    's7-yer': {c: ['Bakıyorsun, ama yanlış yere. Duvarın bir köşesini oku, doldururken verdiğin sayılarla.'], i: [...YER('@0'), ['@0:doldururken', 'fare', '7:200, 64, 6']]},
    's7-sessiz': {c: ['Yalan söylemeyi bıraktı, güzel. Ama şimdi de hiç konuşmuyor. Taş yoksa yaklaş mesajını yaz.'], i: [SOH('@0'), ...YER('@0:taş')]},
    's7-mesaj': {c: ['Doğru yere bakıyorsun, ama mesaj görevdekinden farklı. İkisini de görevdeki gibi yaz.'], i: [SOH('@0'), GOR('@0:ikisini')]},
    's7-genel': {c: ['Olmadı daha. Duvarı doldur, köşesini oku. Taşsa kuruldu, değilse yaklaş.'], i: [GOR('@0:taşsa')]},
    's7-ipucu': {c: ['Doldurduktan sonra dünyadan o köşenin bloğunu iste. Sonra ona, taş ile aynı mısın diye sor.'], i: [['@0:köşenin', 'fare', '7:200, 64, 6'], ['@0:taş', 'fare', '5:tas']]},
    's7-ipucu2': {c: ['Aynıysa kuruldu mesajı, değilse yaklaş mesajı. Eski mesaj satırı da koşulun içine girer.'], i: [['@0:eski', 'isaret', '9:p.send(']]},
    's7-goster': {gosteri: true, kod: B7, ortam: {yuklu: 48, konum: [0.5, 0.5]}, duzen: 'esit', c: [
      ['Köşeyi geri okuyorum. Taşla aynıysa kuruldu.', null, 0.2], ['Değilse yaklaş.', null, 0.2], ['Çalıştırıyorum. Bu kez doğruyu söyledi!', null, 0.3],
    ], i: [['@0:köşeyi', 'degistir', 9, OK7, SEC7(OKU7 + '.isSame(tas)').slice(0, 4).join('\n    ')], ['@1', 'ekle', 12, IC(SEC7('').slice(4)).join('\n')], ['@2:çalıştırıyorum', 'tikla', 'calistir'], SOH('@2:doğruyu')]},
    // ---- 8. Yalnız bozulan ----
    's8-dogru': {c: ['Yalnız bozulanı koydun, sağlam taşa dokunmadın. Tertemiz bir duvarda bir daha izle.', ['Dörder dörder geliyor. On dört blok, ne bir eksik ne bir fazla!', null, 1.4]], i: [KUT, TEMIZ('@0:tertemiz'), CAL('@0!'), OY('@1'), SOH('@1:on')]},
    's8-ayni': {c: ['Duvar onarıldı, ama yirmi sekiz blok yazdı. Çoğu zaten sağlamdı. Döngüde bak, aynı değilse bir listeye ekle.'], i: [SOH('@0'), ['@0:döngüde', 'isaret', '27:dunya.setBlock']]},
    's8-hemen': {c: ['Kalan işi sonraki ticke bırakmadın, hemen çağırdın. Onu küçük bir fonksiyonun içine sar, öyle ver.'], i: YER('@0:onu')},
    's8-bos': {c: ['Liste bitti, sen yine de dört kayıt almaya çalıştın. Döngünün koşuluna, listede kayıt varsa diye ekle.'], i: YER('@0:döngünün')},
    's8-terssart': {c: ['Koşul ters. Aynı olanları listeye aldın, bozuklar öyle kaldı. Başına ünlem koy.'], i: YER('@0:başına')},
    's8-cagirmadi': {c: ['Bozulanlar listede, güzel. Ama kimse onları yerine koymuyor. Döngü bitince işi başlat.'], i: YER('@0:döngü')},
    's8-tekdilim': {c: ['İlk dört blok geldi, sonra durdu. Listede kayıt kaldıysa, sonraki tickte kendini yeniden çağırsın.'], i: [OY('@0'), ...YER('@0:listede')]},
    's8-hepsi': {c: ['Dilimleme çalışıyor! Ama listeye bütün blokları almışsın. Yalnız kayıttakinden farklı olanı ekle.'], i: YER('@0:yalnız')},
    's8-dilimsiz': {c: ['Yalnız bozulanlar onarıldı, harika. Ama hepsi aynı tickte kondu. Listeye topla, her tickte dört tanesini koy.'], i: YER('@0:listeye')},
    's8-dilim': {c: ['Bir tickte dörtten fazla blok konuyor. Dilimin boyuna bak, dört kalsın.'], i: YER('@0:dilimin')},
    's8-sifir': {c: ['Her şey tamam, yalnız sıfır blok diyor. Liste boşaldıkça boyu küçülür. Sayıyı işe başlamadan alıp yanında taşı.'], i: [SOH('@0:sıfır'), ...YER('@0:sayıyı')]},
    's8-cokmesaj': {c: ['Mesaj her dilimde geliyor. Liste boşalmadıysa zamanla ve çık, mesaj satırına inmesin.'], i: [SOH('@0'), ...YER('@0:liste')]},
    's8-mesaj': {c: ['Onarım kusursuz, mesaj görevdekine benzemiyor. Onarıldı, iki nokta, sayı, sonra blok.'], i: [SOH('@0'), GOR('@0:görevdekine')]},
    's8-genel': {c: ['Tam olmadı daha. Üç parçaya böl. Bozulanı listele, dörder dörder koy, bitince sayıyı yaz.'], i: [GOR('@0:üç')]},
    's8-ipucu': {c: ['Az önce saydığım gibi. Dünyadaki blok kayıttakiyle aynı değilse, sayma, o kaydı listeye ekle.'], i: [['@0:dünyadaki', 'fare', '25:kayit']]},
    's8-ipucu2': {c: ['İşleyen fonksiyon, dörde kadar ve liste dolu oldukça döner. Baştaki kaydı alır, koyar.'], i: [['@0:dörde', 'fare', '1:DILIM']]},
    's8-ipucu3': {c: ['Listede kayıt kaldıysa sonraki ticke kendini kurar ve çıkar. Kalmadıysa, en başta aldığın sayıyı yazar.']},
    's8-goster': {gosteri: true, kod: B8, ortam: DVR, duzen: 'kod', c: [
      ['Bozulanı hemen koymuyorum, bir listeye topluyorum. Sonra listeyi boyuyla birlikte işçiye veriyorum.', null, 0.2], ['İşçi bir tickte dört kayıt alıyor, koyuyor.', null, 0.2], ['Kaldıysa sonraki ticke, bittiyse sayıyı yaz.', null, 0.2], ['Çalıştırıyorum. Patladı, bekle.', null, 0.3], ['On dört blok, tam bozulduğu kadar!', null, 0.9],
    ], i: [['@0:bozulanı', 'degistir', 21, 'c.getWorld();', 'c.getWorld(),\n        isler = [];'], ['@0:listeye', 'degistir', 28, KOY8, `if (${FARK}) isler.push(k);`], ['@0:boyuyla', 'degistir', 31, HAB8('kayit.length'), 'isle(c, isler, isler.length);'], ['@1:tickte', 'arasina', 19, 'function onar', [...ISLE8().slice(0, 10), '}', ''].join('\n') + '\n'], ['@2:ticke', 'ekle', 28, '\n' + ISLE8().slice(11, -1).join('\n')], ['@3', 'duzen', 'oyun'], ['@3:çalıştırıyorum', 'fare', 'oyun'], CAL('@3:çalıştırıyorum+16'), SOH('@4:on')]},
    // ---- 9. Kendi oyunun ----
    's9-dogru': {c: ['Beşi de tamam! Artık kendi dünyanda da yıkılan duvar geri geliyor.'], i: [['@0:artık', 'kutla', 'metin']]},
  },
  dene: DENE,
}));
