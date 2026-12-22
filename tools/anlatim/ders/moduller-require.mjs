// 59. ders: ortak kodu modüle taşımak. require, module.exports, kütüphaneler listesi, önbellek, ortak kutu, döngüsel bağ. Biçim: ../OKU.md (panel adımları)
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/module\.exports/g, 'modyul eksports'], [/\bexports\b/g, 'eksports'], [/\bmodule\b/g, 'modyul'], [/\brequire\b/g, 'rikuayr'], [/lib\//g, 'lib '], [/\bkapi\b/g, 'kapı'], [/\bmain\b/g, 'meyn']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], SC = (o) => Object.fromEntries(Object.entries(o).map(([a, l]) => [a, l.join('\n') + '\n']));
const EX = (...ad) => ['module.exports = {', ...ad.map((a, i) => `    ${a}: ${a}${i < ad.length - 1 ? ',' : ''}`), '};'], P = 'var p = c.getSubject();', REQ = 'var cuzdan = require("lib/cuzdan");';
const BAK = (k = '"altin"') => F('bakiye(p)', `return p.getStates().getNumber(${k});`), HARCA = (k = '"altin"', bak = ['if (bakiye(p) < tutar) return false;', '']) => F('harca(p, tutar)', ...bak, `p.getStates().add(${k}, -tutar);`, '', 'return true;'), VER = (k = '"altin"') => F('ver(p, tutar)', `p.getStates().add(${k}, tutar);`);
const EKMEK = 'p.giveItem(mappet.createItem("minecraft:bread", 1));', YOK = (yazi) => ['{', '    ' + yazi, '', '    return;', '}'];
// 1 ve 2
const C0 = [...BAK(), '', ...HARCA()], EX1 = EX('bakiye', 'harca'), C1 = [...C0, '', ...EX1];
const M1 = (req = REQ) => [req, '', ...F('main(c)', P, '', 'if (!cuzdan.harca(p, 5))', ...YOK('p.send("§cAltının yetmiyor. Kesende " + cuzdan.bakiye(p) + " altın var.");'), '', EKMEK, 'p.send("§aEkmek aldın. Kalan altın: " + cuzdan.bakiye(p));')];
const TOPLA = ['var DOSYA = "cuzdan",', '    cuzdan = require("lib/" + DOSYA);'], G2 = (...req) => [...req, '', ...F('main(c)', P, '', 'p.getStates().add("altin", 10);', 'p.send("§aGörev bitti. Kesende " + cuzdan.bakiye(p) + " altın var.");')], M2 = M1('var cuzdan = require("cuzdan");');
// 3
const KAPI3 = F('main(c)', P, '', 'if (p.getStates().getNumber("altin") < 1)', ...YOK('uyari(p, "Geçiş bir altın.");'), '', 'p.getStates().add("altin", -1);', 'bilgi(p, "Geçebilirsin.");'), ORTAK = [...F('bilgi(p, yazi)', 'p.send("§8[§eKöy§8] §f" + yazi);'), '', ...F('uyari(p, yazi)', 'p.send("§8[§cKöy§8] §c" + yazi);')];
// 5
const C5 = (ad = '" altın"') => [...BAK(), '', ...F('yazi(p)', `return bakiye(p) + ${ad};`), '', ...EX('bakiye', 'yazi')], M5 = [REQ, '', ...F('main(c)', 'c.getSubject().send("§eKesende: §f" + cuzdan.yazi(c.getSubject()));')];
// 6
const EX6 = EX('ekle', 'listele'), SEPET = (ust, ekle, liste) => [...ust, '', ...F('ekle(p, ad)', ...ekle), '', ...F('listele(p)', ...liste), '', ...EX6], S0 = SEPET(['var urunler = [];'], ['urunler.push(ad);'], ['return urunler.join(", ");']);
const KUTU6 = (id = 'p.getUniqueId()', bos = 'if (!sepetler[id]) sepetler[id] = [];') => F('kutu(p)', `var id = ${id};`, '', bos, '', 'return sepetler[id];'), S1 = (kutu = KUTU6()) => SEPET(['var sepetler = {};', '', ...kutu], ['kutu(p).push(ad);'], ['return kutu(p).join(", ");']), S6 = ['var sepet = require("lib/sepet");', '', ...F('main(c)', P, '', 'sepet.ekle(p, "ekmek");', 'p.send("§eSepetin: §f" + sepet.listele(p));')];
// 7
const YAZ7 = 'gunluk.yaz(p, "harcadı: " + tutar);', VER7 = 'gunluk.yaz(p, "harcadı: " + tutar, bakiye(p));', C7 = (yaz = VER7) => ['var gunluk = require("lib/gunluk");', '', ...BAK(), '', ...F('harca(p, tutar)', 'if (bakiye(p) < tutar) return false;', '', 'p.getStates().add("altin", -tutar);', yaz, '', 'return true;'), '', ...EX1];
const L7 = (ust, bas, son, ic = []) => [...ust, ...F(bas, ...ic, `mappet.getLogger().info(p.getName() + " " + olay + ", kalan: " + ${son});`), '', ...EX('yaz')], L70 = L7([REQ, ''], 'yaz(p, olay)', 'cuzdan.bakiye(p)'), L71 = L7([], 'yaz(p, olay, kalan)', 'kalan');
// 8 ve 9
const M8 = (ust, bak, sart, yazi = 'p.send("§cEkmek 5 altın.");', al = [], son = 'cuzdan.bakiye(p)') => [...ust, ...F('main(c)', P, '', `if (${sart})`, ...YOK(yazi), '', ...al, EKMEK, `p.send("§aEkmek aldın. Kalan: " + ${son});`)], G8 = (ust, ver, n = '10', son = 'cuzdan.bakiye(p)') => [...ust, ...F('main(c)', P, '', ver, `p.send("§aGörev ödülü ${n} altın. Kesende: " + ${son});`)];
const D8 = (ust, ver, n = '3', son = 'cuzdan.bakiye(p)') => [...ust, ...F('main(c)', 'var p = c.getSubject(),', '    bugun = Math.floor(Date.now() / 86400000);', '', 'if (p.getStates().getNumber("odul_gunu") === bugun)', ...YOK('p.send("§7Bugünkü ödülünü aldın.");'), '', 'p.getStates().setNumber("odul_gunu", bugun);', ver, `p.send("§aGünlük ödül ${n} altın. Kesende: " + ${son});`)];
const KOPYA = [...BAK(), ''], KENDI = 'bakiye(p)', EKLE = (n) => `p.getStates().add("altin", ${n});`, R8 = [REQ, '', ''], M80 = M8(KOPYA, 0, 'bakiye(p) < 5', undefined, [EKLE(-5)], KENDI), G80 = G8(KOPYA, EKLE(10), undefined, KENDI), D80 = D8(KOPYA, EKLE(3), undefined, KENDI);
const EX8 = EX('bakiye', 'harca', 'ver'), C8 = [...BAK(), '', ...HARCA(), '', ...VER(), '', ...EX8], M81 = M8(R8, 0, '!cuzdan.harca(p, 5)'), G81 = G8(R8, 'cuzdan.ver(p, 10);'), D81 = D8(R8, 'cuzdan.ver(p, 3);');
const AYAR = ['module.exports = {', '    PARA: "altin",', '    EKMEK: 5,', '    GOREV: 10,', '    GUNLUK: 3', '};'], AREQ = 'ayar = require("lib/ayarlar");', R9 = [REQ.replace(';', ','), '    ' + AREQ, '', ''], C9 = ['var ' + AREQ, '', ...BAK('ayar.PARA'), '', ...HARCA('ayar.PARA'), '', ...VER('ayar.PARA'), '', ...EX8];
const M9 = M8(R9, 0, '!cuzdan.harca(p, ayar.EKMEK)', 'p.send("§cEkmek " + ayar.EKMEK + " altın.");'), G9 = G8(R9, 'cuzdan.ver(p, ayar.GOREV);', '" + ayar.GOREV + "'), D9 = D8(R9, 'cuzdan.ver(p, ayar.GUNLUK);', '" + ayar.GUNLUK + "');
// ---- Kurulumlar ve dünyalar (adımların başı) ----
const KAPALI = (...l) => ({araclar: ['ayar'], betik: Object.fromEntries(l.map((a) => ['lib/' + a, {benzersiz: false}]))}), A = ['ayar'];
const K1 = {...KAPALI('cuzdan'), scripts: SC({'lib/cuzdan': C0, market: M1()})}, K2 = {...KAPALI('cuzdan'), scripts: SC({'lib/cuzdan': C1, market: M2, gorev: G2(...TOPLA)})}, K3 = {araclar: ['ayar', 'kutuphane'], scripts: SC({kapi: KAPI3, ortak: ORTAK})};
const K5 = {...KAPALI('cuzdan'), scripts: SC({'lib/cuzdan': C5(), market: M5})}, K6 = {...KAPALI('sepet'), scripts: SC({'lib/sepet': S0, sepet: S6})}, K7 = {...KAPALI('cuzdan', 'gunluk'), scripts: SC({'lib/cuzdan': C7(YAZ7), 'lib/gunluk': L70, market: M1()})};
const K8 = {araclar: A, scripts: SC({market: M80, gorev: G80, gunluk: D80})}, K9 = {...KAPALI('cuzdan'), scripts: SC({gorev: G81, gunluk: D81, 'lib/cuzdan': C8, market: M81})};
export const KURULUM = {1: K1, 2: K2, 3: K3, 5: K5, 6: K6, 7: K7, 8: K8, 9: K9};
const FS = ['f6', 'sohbet'], O1 = {kontrol: FS, defter: {altin: 12}, defterGoster: true}, O3 = {...O1, defter: {altin: 3}}, O5 = {kontrol: FS, defter: {altin: 12}}, O6 = {kontrol: FS, oyuncular: ['Ece']}, O9 = {kontrol: FS, defterGoster: true}, OSAY = {kontrol: FS, oyuncular: [{ad: 'Ece', x: 2, z: 4.6, yaw: 170}], varliklar: []};
// ---- Örnekler: köyün üç kişisi, selam, zil, geçiş sayacı, zar ----
const KISI = (kilik, ad, script) => ({durumlar: {default: {morph: `{Name:"blockbuster.fred",Skin:"b.a:fred/skins/${kilik}.png"}`, yenilmez: true, bak: true, baslatma: [{tur: 'script', satirici: true, kod: `c.getSubject().setName("${ad}");`}], etkilesim: [{tur: 'command', siklik: 1, komut: '/mp script exec ${object_name} ' + script}]}}});
const HALK = {npcs: {firinci: KISI('tuccar', '§6Fırıncı', 'market'), muhtar: KISI('muhtar', '§6Muhtar', 'gorev'), postaci: KISI('koylu', '§6Postacı', 'gunluk')}, canlilar: [['firinci', 3.5], ['muhtar', 0.5], ['postaci', -2.5]].map(([npc, x]) => ({npc, x, z: 5.5}))};
const YAZI = F('yazi(p)', 'return bakiye(p) + " altın";'), ISLER = (ust, al, ver, yazi) => ({market: [...ust, ...F('main(c)', P, '', al(5), EKMEK, `p.send("§aEkmek aldın. Kesende ${yazi[0]});`)], gorev: [...ust, ...F('main(c)', P, '', ver(10), `p.send("§eÖdülün geldi. Kesende ${yazi[1] ?? yazi[0]});`)], gunluk: [...ust, ...F('main(c)', P, '', ver(3), `p.send("§bGünlük hediyen geldi. Kesende ${yazi[1] ?? yazi[0]});`)]});
const KSON = {...KAPALI('cuzdan'), scripts: SC({'lib/cuzdan': [...YAZI, '', ...C8.slice(0, -5), ...EX('yazi', 'bakiye', 'harca', 'ver')], ...ISLER([REQ, ''], (n) => `cuzdan.harca(p, ${n});`, (n) => `cuzdan.ver(p, ${n});`, ['" + cuzdan.yazi(p)'])}), ...HALK};
const KKOPYA = {araclar: A, scripts: SC(ISLER(KOPYA, (n) => EKLE(-n), EKLE, ['" + bakiye(p) + " gümüş"', '" + bakiye(p) + " altın"'])), ...HALK}, OKOY = {kontrol: ['npc', 'sohbet'], defter: {altin: 12}, defterGoster: true, varliklar: []};
const MER = 'p.send("§aHoş geldin " + p.getName() + "!");', SELAM = F('merhaba(p)', MER), KAPIS = ['var selam = require("lib/selam");', '', ...F('main(c)', 'selam.merhaba(c.getSubject());')], KSEL = (...ex) => ({betik: KAPALI('selam').betik, scripts: SC({'lib/selam': [...SELAM, ...ex], kapi: KAPIS})}), EXS = ['', ...EX('merhaba')];
const KZIL = {araclar: K3.araclar, scripts: SC({zil: F('main(c)', 'cal(c.getSubject());'), sesler: F('cal(p)', 'p.playStaticSound("minecraft:block.note.bell", 1, 1);', 'p.send("§eDing dong!");')})};
const KSAY = {betik: KAPALI('sayac').betik, scripts: SC({'lib/sayac': ['var sayi = 0;', '', ...F('artir(p)', 'sayi++;', '', 'return sayi;'), '', ...EX('artir')], gecit: ['var sayac = require("lib/sayac");', '', ...F('main(c)', P, '', 'p.send("§eGeçiş sayın: §f" + sayac.artir(p));')]})};
const KZAR = {araclar: A, scripts: SC({oyun: F('main(c)', 'c.getSubject().send("§eOyun başlasın!");')})}, ZAR = F('at()', 'return 1 + Math.floor(Math.random() * 6);');
const REL = (ad) => '/mp script reload ' + ad, EXEC = (kim, ad) => `/mp script exec ${kim} ${ad}`, ONDE = {x: 0.5, z: -0.4, yon: 0, egim: 6};
// ---- Tahta ----
const KOY2 = KOY3.slice(1), D = (ad, x1, y1, z1, x2, y2, z2) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([ad, x, y, z]); return l; };
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), KUTU = (x, y, boy, ad, r, an, deger, son, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...(son ? {gizle: son} : {}), ...o}), KIM = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o});
const KAGIT = (x, y, w, baslik, isler, an, son) => ({t: 'kagit', x, y, w, baslik, gir: an, goster: an, ...(son ? {gizle: son} : {}), isler}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 4, bak: [[0, 0.5, 1.2, 0, 6]], ...o});
const DUKKAN = [[0, [...D('planks', -1, 64, 5, 2, 64, 5), ...D('stonebrick', -4, 64, 8, 5, 67, 8), ...D('bookshelf', -3, 64, 8, -2, 65, 8), ...D('bookshelf', 3, 64, 8, 4, 65, 8)]]], ESYA = (el, x, y, z, bas, o) => ({tur: 'item', el, x, y, z, bas, ...o});
// ---- Kurulumun JSON yazısındaki yerler ----
const Q = '\\\\"', NL = '\\\\n', G = '(?:[^"\\\\]|\\\\.)*', IN = (ad, x) => `"${ad}":"${G}${x}`, HATALI = 'içinde \\d+\\. satırda';
// ---- Kısa yollar ----
const IS = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], ED = (z) => [[z, 'fare', 'editor']], KUT = ['@0', 'kutla', 'oyun'], KOS = (z) => [[z, 'panelkapat'], [z, 'panelbas', 'f6']], KOMUT = (z, ad) => [[z, 'fare', 'sohbetKutusu'], [z, 'etiket', 'sohbetKutusu', REL(ad), 'sari', '@0+900']], ACIK = {acik: true}, SON = {kod: '^$'}, KOSTU = (ad) => ({yapti: `^(?:calistir|f6):${ad}$`});
const kod = (l) => ['kod', l], b = (...l) => l.map((x) => ['bas', x]), IPU = ['ipucu'], KAY = (ad) => ['bas', 'kayit/' + ad], KD = ['bas', 'kaydet'], CAL = ['bas', 'calistir'], KAPAT = ['bas', 'kapat'], AC = ['bas', 'panelAc'], BAS = ['bas', 'bastan'], YENI = (ad) => [['bas', '+'], ['yaz', 'ad', ad], ['bas', 'tamam']];

const LC = 'lib/cuzdan', LG = 'lib/gunluk', LA = 'lib/ayarlar', T1 = (...ic) => [...C0, '', 'module.exports = {', ...IC(ic), '};'];

export default ders(oku({
  slug: 'moduller-require', no: 59, seviye: 'zor', baslik: 'Dosyalara böl',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 8, kurulum: KSON, ortam: OKOY, duzen: 'oyun', on: 0.9, art: 0.6, c: [
      'Köyde üç kişi benim altınımla iş yapıyor. Fırıncı, muhtar ve postacı.',
    ], i: [['@0', 'kamera', ONDE, 1], ['@0:fırıncı', 'panelbas', 'npc/firinci'], ['@0:muhtar', 'panelbas', 'npc/muhtar'], ['@0:postacı', 'panelbas', 'npc/postaci']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 8, kurulum: KSON, panel: 'scripts/market', ortam: OKOY, duzen: 'esit', on: 0.4, art: 0.9, c: [
      ['Tek bir dosyada, paranın adını gümüş yapıyorum.', null, 0.2],
      ['Üçü birden gümüş dedi! Bu derste onları tek dosyaya bağlayacaksın.', null, 0.3],
    ], i: [['@0', 'panelbas', 'kayit/lib/cuzdan'], ['@0:gümüş', 'degistir', 3, 'altın', 'gümüş'], ['@0!', 'panelkapat'], ['@0!', 'sohbetyaz', REL('*')], ['@1', 'panelbas', 'npc/firinci'], ['@1', 'panelbas', 'npc/muhtar'], ['@1:birden', 'panelbas', 'npc/postaci'], ['@1:gümüş', 'fare', 'sohbet'], ['@1:dedi', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: K1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste cüzdanı tek nesnede topladın. Ama o nesne hâlâ bir scriptin içinde.',
      'Bugün onu kendi dosyasına taşıyacak, her scriptten adıyla isteyeceğiz.',
    ], perde: {gorsel: GIRIS(59, 'Zor', 'Dosyalara böl', [['Kodu kendi dosyasına koymak', '@1:kendi'], ['Dışarı açmak', '@1:taşıyacak'], ['Her yerden istemek', '@1:her'], ['Tuzaklarını bilmek', '@1:isteyeceğiz']])}},
    {ad: 'kopya', kisim: 'anlat', bolum: 'Üç kopya, üç dert', gosteri: true, adim: 8, kurulum: KKOPYA, ortam: OKOY, duzen: 'oyun', on: 0.5, art: 0.8, c: [
      ['Bu köyde her script parayı kendi biliyor. Paraya gümüş dedik, fırıncıyı düzelttim.', null, 0.2],
      ['Muhtarı unutmuşum, altın diyor. Postacı da!', null, 0.2],
      'Kod üç dosyada duruyorsa, hata da üç yerde durur.',
    ], i: [['@0', 'kamera', ONDE, 1], ['@0:fırıncıyı', 'panelbas', 'npc/firinci'], ['@1:muhtarı', 'panelbas', 'npc/muhtar'], ['@1:postacı', 'panelbas', 'npc/postaci'], ['@2:kod', 'fare', 'sohbet']]},
    // ---- 1: tezgâh ----
    {ad: 'tezgah', kisim: 'anlat', bolum: 'Modülün tezgâhı', gosteri: true, adim: 1, kurulum: K1, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Ortak kodu ayrı bir dosyaya koyarız. Adı modüldür. İsteyen script onu require ile çağırır.',
      'Modülü bir dükkân gibi düşün. Arka odada ne varsa var, müşteri yalnız tezgâha konanı alır.',
      'Tezgâhın adı module.exports. Boş bırakırsan müşteri de eli boş döner.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 100, y: 70, w: 1720, punto: 74, gir: 4, parcalar: [['var cuzdan = '], ['require(', 'dosyayı iste', '@0:require', 'mavi'], ['"lib/cuzdan"', 'modülün adı', '@0:çağırır', 'sari'], [');']]},
      OYUN(100, 400, 1080, 580, 'Dükkân', {gir: 10, ek: DUKKAN, bak: [[0, 0.5, 2.2, 0, 10, 2.5]], canlilar: [KIM('Cüzdan', 0.6, 6.8, {salla: ['@1:tezgâha', '@2:boş']}), ESYA('book', 2.4, 66.1, 7.5, '@1:arka'), ESYA('gold_ingot', -1.4, 66.1, 7.5, '@1:arka+8'), ESYA('bread', 1.3, 65, 5.5, '@1:konanı', {bit: '@2:boş'}), ESYA('gold_ingot', -0.2, 65, 5.5, '@1:konanı+8', {bit: '@2:boş'})]}),
      B(1230, 620, 470, 'Modül', 130, 'mavi', '@0:modüldür', '@1:arka-4', {alt: 'ortak kodun dosyası', altAn: '@0:modüldür+8'}), B(1230, 620, 420, 'Arka oda', 96, 'mor', '@1:arka', '@2-4', {alt: 'dışarıdan görünmez', altAn: '@1:varsa'}), B(1230, 620, 720, 'Tezgâh', 96, 'yesil', '@1:tezgâha', '@2-4'),
      KUTU(1360, 430, 360, 'exports', 'yesil', '@2', [['@2:adı', 'harca'], ['@2:boş', 'boş']]),
    ]}},
    {ad: 'canli1', kisim: 'anlat', gosteri: true, adim: 1, kurulum: KSEL(), panel: 'scripts/kapi', ortam: {kontrol: FS}, duzen: 'esit', on: 0.4, art: 0.9, c: [
      ['Kapı scripti, selam modülünden merhaba işini istiyor. Çalıştırıyorum. Böyle bir iş yok, dedi.', null, 0.2],
      ['Modülü açıp en alta tezgâhı yazıyorum. Solda dışarıdaki ad, sağda içerideki fonksiyon.', null, 0.2],
      ['Baştaki module sözcüğünü unutma. Tek başına exports eşittir, tezgâha hiçbir şey koymaz.', null, 0.2],
      'Kapıyı sohbetten yeniden yüklüyor ve çalıştırıyorum.',
      ['Selam geldi! Neden yeniden yüklediğimi beşinci adımda göreceksin.', null, 0.2],
    ], i: [
      ['@0:merhaba', 'fare', '5:selam.merhaba'], ['@0:çalıştırıyorum', 'panelbas', 'calistir'], ['@1:modülü', 'panelbas', 'kayit/lib/selam'], ['@1:tezgâhı', 'ekle', 4, EXS.join('\n')], ['@1:solda', 'fare', '7:merhaba:'], ['@1:sağda', 'fare', '7: merhaba'], ['@2:sözcüğünü', 'fare', '6:module.exports'], ['@2:sözcüğünü', 'isaret', '6:module.exports = {', '@2!'],
      ['@3', 'panelbas', 'kayit/kapi'], ['@3:kapıyı', 'panelkapat'], ['@3:sohbetten', 'sohbetyaz', REL('kapi')], ['@3:çalıştırıyorum', 'panelbas', 'f6'], ['@4', 'fare', 'sohbet'], ['@4:geldi', 'kutla', 'oyun'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Market, cüzdandan iki iş istiyor. Çalıştır ve hatayı gör.',
      'Sonra cüzdan modülünü aç ve iki işi de dışarı ver. Marketi yeniden yükle, çalıştır, ekmeğini al.',
    ], i: [...IS('@0:çalıştır', 'calistir'), ...IS('@1:cüzdan', 'kayit/lib/cuzdan'), ['@1:yeniden', 'fare', 'sohbetKutusu'], ['@1:yeniden', 'etiket', 'sohbetKutusu', REL('market'), 'sari', '@1!']]},
    // ---- 2: ad bir yoldur ----
    {ad: 'adres', bolum: 'Ad bir yoldur', gosteri: true, adim: 1, kurulum: K1, ortam: O1, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Modülün adı bir adrestir. Başta sokağı, yani klasörü durur. Sonra kapısı, yani dosyası.',
      'Postacı, sokağı yazmayan mektubu bulamaz. Harfin büyüğü küçüğü de tutmalı.',
      'Adı parçalardan toplama. Mappet dosyaları kod çalışmadan arar, o sırada kutuların içi boştur.',
      'Şimdi market de görev de cüzdanı bulamıyor. İkisinin adresini düzeltmek senin işin.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 460, y: 70, w: 1000, punto: 104, gir: 4, parcalar: [['"'], ['lib', 'sokak: klasör', '@0:sokağı', 'mavi'], ['/'], ['cuzdan', 'kapı: dosya', '@0:kapısı', 'sari'], ['"']]},
      OYUN(100, 470, 860, 520, 'Postacı', {gir: '@0!', goster: '@0!', gizle: '@2-4', canlilar: [...KOY2, KIM('Postacı', 0.6, 5.4, {el: 'paper', salla: ['@1:sokağı', '@1:bulamaz'], unlem: '@1:bulamaz'})]}),
      {t: 'kod', x: 1010, y: 490, w: 810, punto: 56, r: 'pembe', an: '@1:sokağı', son: '@2-4', satirlar: ['"cuzdan"']}, B(1330, 490, 510, 'Sokak yok', 64, 'pembe', '@1:bulamaz', '@2-4'),
      {t: 'kod', x: 1010, y: 700, w: 810, punto: 56, r: 'pembe', an: '@1:harfin', son: '@2-4', satirlar: ['"lib/Cuzdan"']}, B(1400, 420, 700, 'Harf büyük', 64, 'pembe', '@1:tutmalı', '@2-4'),
      {t: 'duzelt', x: 360, y: 560, w: 1200, punto: 62, baslik: 'Tırnak içinde, bir bütün', yanlis: 'require("lib/" + DOSYA)', dogru: 'require("lib/cuzdan")', an: '@2', duzelt: '@2:arar'},
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Market ile görevin adresini düzelt, ikisini de bir kez çalıştır.',
    ], i: [['@0:market', 'fare', '1:require'], ...IS('@0:görevin', 'kayit/gorev'), ...IS('@0:çalıştır', 'calistir')]},
    // ---- 3: kütüphaneler listesi ----
    {ad: 'yapistir', bolum: 'Kütüphaneler listesi', gosteri: true, adim: 3, kurulum: K3, ortam: O3, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'İkinci bir yol daha var, kütüphaneler listesi. Eklediğin scriptin kodu, seninkinin önüne yapıştırılır.',
      'İkisi tek dosya gibi çalışır. Ne require gerekir, ne de tezgâh.',
    ], perde: {gorsel: [
      {t: 'kod', x: 260, y: 90, w: 1400, punto: 58, an: 6, r: 'sari', satirlar: ['// sesler', 'function cal(p) { ... }'], kay: [['@0:yapıştırılır', 0, 214]]}, {t: 'kod', x: 260, y: 542, w: 1400, punto: 58, an: 12, r: 'mavi', satirlar: ['// zil', 'function main(c) { cal(p); }']},
      B(0, 1920, 860, 'Tek dosya gibi', 110, 'yesil', '@1:tek'),
    ]}},
    {ad: 'canli3', gosteri: true, adim: 3, kurulum: KZIL, panel: 'scripts/zil', ortam: {kontrol: FS}, duzen: 'esit', on: 0.4, art: 1, c: [
      ['Zil scripti, çalma işini tanımıyor. O iş sesler scriptinde.', null, 0.2],
      ['Zil açıkken kütüphaneleri yönetip sesleri ekliyorum. Koda dokunmadım.', null, 0.2],
      'Paneli kapatıp çalıştırıyorum.',
      ['Zil çaldı!', null, 0.3],
    ], i: [['@0:çalma', 'fare', '3:cal'], ['@0!', 'panelbas', 'calistir'], ['@1:kütüphaneleri', 'panelbas', 'kutuphane'], ['@1:sesleri', 'panelsec', 'kutuphane+', 'sesler'], ['@1:koda', 'panelbas', 'pencere/kapat'], ['@2:kapatıp', 'panelkapat'], ['@2:çalıştırıyorum', 'panelbas', 'f6'], ['@3', 'kutla', 'oyun']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Kapı scripti, ortak scriptindeki iki işi kullanıyor. Koda dokunma, onu listeye ekle ve çalıştır.',
    ], i: [['@0:ortak', 'fare', 'panel:kayit/ortak'], ...IS('@0:listeye', 'kutuphane')]},
    // ---- 4: hangisi ----
    {ad: 'cakisma', bolum: 'Hangisi hangisi?', gosteri: true, adim: 3, kurulum: K3, ortam: O3, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Peki farkları ne? İki dosyada da sil adında bir fonksiyon olsun.',
      'Listede ikisi aynı kutuya düşer, sonra gelen öncekini siler. require ile her biri ayrı nesnede durur.',
    ], perde: {gorsel: [
      B(100, 700, 60, 'Liste', 96, 'pembe', 6), B(860, 960, 60, 'require', 96, 'yesil', '@1:require', undefined, {kod: true}),
      KUTU(270, 330, 360, 'sil', 'pembe', 8, [['@1:düşer', 'cüzdan'], ['@1:sonra', 'kapı']]), KUTU(930, 330, 360, 'cuzdan.sil', 'yesil', '@1:require', [['@1:ayrı', 'cüzdan']]), KUTU(1390, 330, 360, 'kapi.sil', 'yesil', '@1:require+6', [['@1:ayrı+8', 'kapı']]), B(100, 700, 880, 'Kimse haber vermez', 64, 'pembe', '@1:gelen'),
    ]}},
    {ad: 'soru', soru: 4, duzen: 'soru', c: ['Kısa bir soru. İki sil fonksiyonu da sana lazım. Hangi cümle doğru?']},
    // ---- 5: önbellek ----
    {ad: 'bayat', bolum: 'Değiştirdim ama değişmedi', gosteri: true, adim: 5, kurulum: KSEL(...EXS), panel: 'scripts/kapi', ortam: {kontrol: FS}, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['En çok zaman yiyen tuzak bu. Modülde selamı değiştiriyor, kaydediyorum.', null, 0.2],
      'Şimdi kapıyı çalıştırıyorum.',
      ['Yine hoş geldin dedi. Eski selam!', null, 0.3],
    ], i: [['@0:modülde', 'panelbas', 'kayit/lib/selam'], ['@0:değiştiriyor', 'degistir', 3, 'Hoş geldin', 'Buyur'], ['@0:kaydediyorum', 'panelbas', 'kaydet'], ['@1:kapıyı', 'panelbas', 'kayit/kapi'], ...KOS('@1:çalıştırıyorum'), ['@2', 'fare', 'sohbet']]},
    {ad: 'fotokopi', gosteri: true, adim: 5, kurulum: K5, ortam: O5, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Fırıncı, fiyat listesinin fotokopisini cebine koymuş. Sen asıl listeyi değiştirdin, o hâlâ cebindekine bakıyor.',
      'Script de böyledir. Yüklenirken modülü yanına alır ve hep onu kullanır. Buna önbellek denir.',
      'Yeni kopya için, modülü isteyen scripti yeniden yüklersin.',
    ], perde: {gorsel: [
      KAGIT(100, 90, 760, 'Asıl liste', [['Ekmek: 5', 10]], 4, '@0:değiştirdin'), KAGIT(100, 90, 760, 'Asıl liste', [['Ekmek: 8', '@0:değiştirdin']], '@0:değiştirdin'), KAGIT(1060, 90, 760, 'Cebindeki kopya', [['Ekmek: 5', '@0:cebine']], '@0:fotokopisini', '@2:yüklersin-6'), KAGIT(1060, 90, 760, 'Cebindeki kopya', [['Ekmek: 8', '@2:yüklersin']], '@2:yüklersin-6'),
      OYUN(560, 420, 800, 470, 'Fırıncı', {gir: 10, gizle: '@1-4', canlilar: [...KOY2, KIM('Fırıncı', 0.6, 5.2, {el: 'paper', salla: ['@0:cebine', '@0:cebindekine'], unlem: '@0:cebindekine'})]}),
      B(100, 760, 440, 'lib/cuzdan', 96, 'sari', '@1:modülü', undefined, {kod: true}), B(1060, 760, 440, 'market', 96, 'mavi', '@1:script', undefined, {kod: true}), B(0, 1920, 640, 'Önbellek', 130, 'mor', '@1:önbellek', '@2-4'), {t: 'kod', x: 360, y: 700, w: 1200, punto: 72, r: 'yesil', an: '@2:isteyen', satirlar: ['/mp script reload market']},
    ]}},
    {ad: 'yenile', gosteri: true, adim: 5, kurulum: {...KSEL(...EXS), scripts: SC({'lib/selam': [...F('merhaba(p)', MER.replace('Hoş geldin', 'Buyur')), ...EXS], kapi: KAPIS})}, ortam: {kontrol: FS}, duzen: 'oyun', on: 0.4, art: 0.9, c: [
      'Modülü değil kapıyı yüklüyorum, çünkü eskisini tutan o.',
      'Bir daha çalıştırıyorum.',
      ['İşte yeni selam!', null, 0.3],
    ], i: [['@0:modülü', 'sohbetyaz', REL('kapi')], ['@1', 'sohbetyaz', EXEC('@p', 'kapi')], ['@2', 'fare', 'sohbet'], ['@2:yeni', 'kutla', 'oyun']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Modülde altın yazısını gümüş yap. Marketi bir kez çalıştır, eskisini kendin gör.',
      'Sonra komutla marketi yeniden yükle ve bir daha dene.',
    ], i: [...IS('@0:modülde', 'kayit/lib/cuzdan'), ['@1:komutla', 'fare', 'gorev']]},
    // ---- 6: ortak kutu ----
    {ad: 'sayac', bolum: 'Herkesin kutusu', gosteri: true, adim: 6, kurulum: KSAY, ortam: OSAY, duzen: 'oyun', on: 0.5, art: 0.7, c: [
      'Bu modül, geçitten kaç kez geçtiğini sayıyor.',
      'Ben geçtim, bir dedi. Ece de ilk kez geçiyor.',
      'Ona iki dedi! Çünkü modül bellekte tektir. En üstündeki kutu da herkesin ortak kutusudur.',
    ], i: [['@0:modül', 'sohbetyaz', EXEC('@p', 'gecit')], ['@1:ece', 'sohbetyaz', EXEC('Ece', 'gecit')], ['@2', 'fare', 'oyun']]},
    {ad: 'dolap', gosteri: true, adim: 6, kurulum: K6, ortam: O6, duzen: 'tahta', art: 0.8, c: [
      'Kutunun yerine çekmeceli bir dolap koyarız. Her oyuncunun kendi çekmecesi olur.',
      'Etiketi, oyuncunun kimlik numarasıdır. Adı değişse de o değişmez.',
      'Çekmecesi olmayana, ilk gelişinde boş bir tane açarız.',
    ], perde: {gorsel: [
      KUTU(760, 130, 400, 'sayi', 'pembe', 4, [[8, '2']], '@0:dolap-4', {not: 'Herkes aynı kutuda'}),
      ...[['Sen', 240, 'mavi', '@0:dolap', 'a91f-07c2', '1'], ['Ece', 800, 'sari', '@0:her', '5e30-b1d8', '1'], ['Can', 1360, 'yesil', '@2', 'c7d4-22ef', '0']].flatMap(([ad, x, r, an, id, n], i) => [KUTU(x, 130, 320, ad, r, an, [[i < 2 ? `@0:kendi+${i * 8}` : '@2:boş', n]]), B(x - 60, 440, 640, id, 66, r, i < 2 ? '@1:kimlik' : '@2:gelişinde', undefined, {kod: true})]),
      {t: 'kod', x: 410, y: 820, w: 1100, punto: 70, r: 'mor', an: '@1:etiketi', satirlar: ['sayi[p.getUniqueId()]']},
    ]}},
    {ad: 'canli6', gosteri: true, adim: 6, kurulum: KSAY, panel: 'scripts/gecit', ortam: OSAY, duzen: 'esit', on: 0.4, art: 1.2, c: [
      ['Kutuyu dolaba çeviriyorum. Kimliği alıyor, yalnız o çekmeceyi artırıyorum.', null, 0.2],
      'Yeniden yüklüyorum. Ben geçiyorum, ardımdan Ece.',
      ['Bana bir dedi, Ece’ye de bir!', null, 0.3],
    ], i: [['@0', 'panelbas', 'kayit/lib/sayac'], ['@0:dolaba', 'degistir', 1, '0', '{}'], ['@0:kimliği', 'degistir', 5, 'sayi++;', 'var id = p.getUniqueId();\n\n    sayi[id] = (sayi[id] || 0) + 1;'], ['@0:artırıyorum', 'degistir', 9, 'sayi;', 'sayi[id];'], ['@1:yeniden', 'panelkapat'], ['@1:yeniden', 'sohbetyaz', REL('gecit')], ['@1:ben', 'sohbetyaz', EXEC('@p', 'gecit')], ['@1:ardımdan', 'sohbetyaz', EXEC('Ece', 'gecit')], ['@2', 'fare', 'oyun']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Senin ekmeğin Ece’nin sepetinde çıkıyor. Herkesin sepetini ayır.',
      'Dışarı verilen iki işin adı aynı kalsın.',
    ], i: [...IS('@0:ekmeğin', 'kayit/lib/sepet'), ['@1:dışarı', 'fare', 'gorev']]},
    // ---- 7: döngü ----
    {ad: 'dongu', bolum: 'Birbirini bekleyen iki modül', gosteri: true, adim: 7, kurulum: K7, ortam: O1, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Market cüzdanı istiyor. Cüzdan daha ilk satırında günlüğü istiyor. Günlük de dönüp cüzdanı istiyor.',
      'Ama cüzdan yarım, tezgâhı henüz boş. Günlüğün eline boş bir nesne geçiyor.',
      'Çözüm, bağı tek yöne indirmek. Günlük cüzdana sormasın, kalan parayı ona cüzdan söylesin.',
    ], perde: {gorsel: [
      OYUN(460, 30, 1000, 500, 'Kim kimi bekliyor?', {canlilar: [KIM('Market', 3.4, 5.6, {salla: ['@0:market']}), KIM('Cüzdan', 0.6, 5.6, {salla: ['@0:cüzdan', '@2:cüzdan'], unlem: '@1:yarım'}), KIM('Günlük', -2.2, 5.6, {el: 'book', salla: ['@0:günlük', '@1:günlüğün', '@2:günlük']})]}),
      B(260, 1400, 640, 'Market cüzdanı ister', 100, 'mavi', '@0:istiyor', '@0:istiyor#2-3'), B(260, 1400, 640, 'Cüzdan günlüğü ister', 100, 'sari', '@0:istiyor#2', '@0:istiyor#3-3'), B(260, 1400, 640, 'Günlük cüzdanı ister', 100, 'pembe', '@0:istiyor#3', '@1-4'),
      KUTU(830, 690, 240, 'cuzdan', 'pembe', '@1', [['@1:boş', 'boş']], '@2-4'), B(260, 1400, 570, 'Tek yön', 120, 'yesil', '@2:tek'),
      {t: 'parcali', x: 260, y: 860, w: 1400, punto: 70, gir: '@2:kalan', goster: '@2:kalan', parcalar: [['gunluk.yaz(p, olay, '], ['kalan', 'üçüncü bilgi', '@2:parayı', 'yesil', 'ust'], [');']]},
    ]}},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Günlük modülü cüzdanı istemesin, kalan parayı üçüncü bilgi olarak alsın.',
      'O bilgiyi cüzdan versin. Sonra marketi yeniden yükle ve dene.',
    ], i: [...IS('@0:günlük', 'kayit/lib/gunluk'), ...IS('@1:cüzdan', 'kayit/lib/cuzdan')]},
    // ---- 8: kendi modülün ----
    {ad: 'yeni', bolum: 'Görev: tek cüzdan', gosteri: true, adim: 8, kurulum: KZAR, panel: 'scripts/oyun', ortam: {kontrol: FS}, duzen: 'esit', on: 0.5, art: 0.8, c: [
      ['Modülü sıfırdan açmayı göstereyim. Ekle diyorum, adını klasörüyle yazıyorum.', null, 0.2],
      ['Hazır kodu silip zar atan işi yazıyor, tezgâha koyuyorum.', null, 0.2],
      ['Bir de Benzersiz kutusunu kapatıyorum. Açık kalırsa sunucu açılırken modülü tek başına çalıştırır. Oysa tezgâh, onu biri isteyince kurulur.', null, 0.2],
    ], i: [['@0:ekle', 'panelbas', '+'], ['@0:adını', 'panelyaz', 'ad', 'lib/zar'], ['@0!', 'panelbas', 'tamam'], ['@1:hazır', 'kod', ZAR], ['@1:tezgâha', 'ekle', 4, ['', ...EX('at')].join('\n')], ['@2:benzersiz', 'panelbas', 'ayar/benzersiz'], ['@2:benzersiz', 'isaret', 'panel:ayar/benzersiz', '@2!']]},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      'Sıra sende, büyük iş bu. Cüzdan modülünü aç. Bakiyeyi söylesin, harcasın, altın versin.',
      'Sonra üç script de onu kullansın. Altın satırının adı yalnız modülde kalsın.',
    ], i: [...IS('@0:cüzdan', '+'), ['@1:üç', 'fare', 'panel:kayit/market'], ['@1:altın', 'fare', 'gorev']]},
    // ---- 9: ayarlar ----
    {ad: 'ayarlar', bolum: 'Zor hali: ayarlar da modül', gosteri: true, adim: 9, kurulum: K9, ortam: O9, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Modül yalnız fonksiyon vermez, sayı ve yazı da verir. Fiyatlar, ödüller ve paranın adı tek bir ayar dosyasında dursun.',
      'Modül de modül isteyebilir. Cüzdan, paranın adını ayarlardan alsın.',
    ], perde: {gorsel: [
      KAGIT(100, 110, 800, 'lib/ayarlar', [['PARA: "altin"', '@0:paranın'], ['EKMEK: 5', '@0:fiyatlar'], ['GOREV: 10', '@0:ödüller'], ['GUNLUK: 3', '@0:ödüller+8']], '@0:sayı'),
      OYUN(960, 110, 860, 560, 'Köy', {gir: 4, canlilar: [KIM('Fırıncı', 3, 6, {el: 'bread', salla: ['@0:fiyatlar']}), KIM('Muhtar', 0.6, 6, {salla: ['@0:ödüller']}), KIM('Postacı', -1.8, 6, {el: 'paper', salla: ['@0:ödüller+8']})]}),
      {t: 'kod', x: 100, y: 780, w: 1720, punto: 66, r: 'yesil', an: '@1:cüzdan', satirlar: ['getNumber(ayar.PARA)']}, B(980, 840, 775, 'lib/cuzdan', 80, 'sari', '@1:cüzdan', undefined, {kod: true}),
    ]}},
    {ad: 'sira9', gorev: 9, duzen: 'esit', c: [
      'Sıra sende. Ayar dosyasını aç, dört dosyadaki sayıları ve altın yazısını oradan aldır.',
      'Ekrana yazılan sayılar da ayardan gelsin.',
    ], i: [...IS('@0:ayar', '+'), ['@1:ekrana', 'fare', 'gorev']]},
    {ad: 'sira10', bolum: 'Kendi oyununda yap', gorev: 10, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi oyununda dört madde var. En az iki yerde geçen bir işini seç ve modüle taşı.',
    ], i: [['@0:dört', 'fare', 'madde-0'], ['@0:taşı', 'isaret', 'madde-1']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 9, kurulum: K9, ortam: O9, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Dışarı vereceğini tezgâha koy.',
      'Adı, klasörüyle bir bütün yaz.',
      'Modül değişince onu isteyeni yeniden yükle.',
      'Kişiye özel bilgiye ayrı çekmece aç, bağı da tek yöne indir.',
    ], perde: {gorsel: OZET([['module.exports tezgâhtır.', '@0:dışarı'], ['Ad, klasörden başlayan yoldur.', '@1'], ['Değişti mi? İsteyeni yükle.', '@2'], ['Ayrı çekmece, tek yönlü bağ.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Paranın kuralı artık tek dosyada, eline sağlık! Sıradaki derste, listedeki bozuk bir kayıt ötekileri durdurmasın diye hatayı yakalayacaksın.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false, kod: {'lib/cuzdan': C1.join('\n'), market: M1().join('\n')}, tani: {hata: 's1-hata', mainyok: 's1-modul'},
      kilavuz: [{ad: 'k-panel', bitti: [ACIK, {kod: 'exports'}]}, {ad: 'k1-calistir', bitti: [KOSTU('market'), {kod: 'exports'}]}, {ad: 'k1-yaz', bitti: {kod: 'exports'}}, {ad: 'k1-iki', bitti: [{kod: 'bakiye: *bakiye.*harca: *harca'}, {kod: 'harca: *harca.*bakiye: *bakiye'}, {kod: 'exports\\.harca'}]}, {ad: 'k1-market', bitti: SON}],
      durum: [
        {kod: '(?:harca|bakiye): *(?:harca|bakiye)\\(', ad: 's1-parantez'}, {kod: NL + 'exports *= *\\{', ad: 's1-exports'}, {neden: '^lib/cuzdan ' + HATALI, ad: 's1-yazim'}, {neden: 'is not a function', kod: 'module\\.export\\b', ad: 's1-s'},
        {neden: 'bakiye is not a function', kod: 'exports', ad: 's1-bakiye', iyi: true}, {neden: 'harca is not a function', kod: 'exports[^}]*bakiye: *bakiye', yok: 'exports[^}]*harca', ad: 's1-harca', iyi: true}, {neden: 'is not a function', kod: 'exports', ad: 's1-ad'}, {hata: 'oyunda', neden: 'is not a function', kod: '(?:bakiye: *bakiye.*harca: *harca|harca: *harca.*bakiye: *bakiye|exports\\.harca *=)', ad: 's1-calistir', iyi: true}, {neden: 'bir kez çalıştır|belleğinde tutuyor', ad: 's1-calistir', iyi: true}, {neden: 'Yeniden yükledin', ad: 's1-son', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false, kod: {market: M1().join('\n'), gorev: G2(REQ).join('\n')}, tani: {hata: 's2-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK]}, {ad: 'k2-oku', bitti: [KOSTU('market'), {kod: IN('market', 'lib/cuzdan')}]}, {ad: 'k2-ters', bitti: {yok: 'require\\([^)]*lib\\\\\\\\'}}, {ad: 'k2-harf', bitti: {yok: 'require\\([^)]*(?:Lib|lib/C)'}}, {ad: 'k2-market', bitti: {kod: IN('market', 'require\\([\\\\"\']+(?:\\./)?lib/cuzdan')}}, {ad: 'k2-gorev', bitti: {kod: IN('gorev', 'require\\([\\\\"\']+(?:\\./)?lib/cuzdan')}}, {ad: 'k2-calistir', bitti: SON},
      ],
      durum: [
        {neden: 'artık yok', ad: 's2-ad'}, {neden: '^"gorev" scriptinde .*bir bütün', ad: 's2-topla', iyi: true}, {neden: '^"gorev" scriptinde .*Klasörünü', ad: 's2-klasor'}, {neden: '^"gorev" scriptinde', ad: 's2-gorev'}, {neden: 'Yalnız require|Görev sonunda', ad: 's2-dokunma'}, {neden: 'bir kez çalıştır', ad: 's2-calistir', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false, tani: {hata: 's3-hata', taninmadi: 's3-hata', mainyok: 's3-ortakta'},
      kilavuz: [{ad: 'k-panel', bitti: [ACIK, {kod: '"kutuphaneler":\\["ortak"'}]}, {ad: 'k3-pencere', bitti: [{panel: 'kutuphane+'}, {kod: '"kutuphaneler":\\["|"genel":true'}]}, {ad: 'k3-sec', bitti: {kod: '"kutuphaneler":\\["|"genel":true'}}, {ad: 'k3-calistir', bitti: SON}],
      durum: [
        {kod: '"ortak":\\{[^}]*"kutuphaneler":\\["kapi"', ad: 's3-ters'}, {neden: 'kopyalamak', kod: IN('kapi', 'require'), ad: 's3-require'}, {neden: 'kopyalamak', ad: 's3-kopya'}, {neden: 'olduğu gibi durmalı', ad: 's3-ortak'}, {neden: '^kapi scriptini bir kez', ad: 's3-calistir', iyi: true},
      ],
    },
    4: {soru: ['s4-ayni', 's4-dogru', 's4-guvenli', 's4-disk'], ipucu: ['s4-ipucu']},
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false, kod: {'lib/cuzdan': C5('" gümüş"').join('\n'), market: M5.join('\n')}, tani: {mainyok: 's8-modul'},
      kilavuz: [{ad: 'k-panel', bitti: [ACIK, {kod: 'gümüş'}]}, {ad: 'k5-yaz', bitti: {kod: 'gümüş'}}, {ad: 'k5-dene', bitti: [KOSTU('market'), {yapti: 'script reload'}]}, {ad: 'k5-kapat', bitti: [{acik: false}, {yapti: 'script reload (?:market|\\*)'}]}, {ad: 'k5-komut', bitti: {yapti: 'script reload (?:market|\\*)'}}, {ad: 'k5-son', bitti: SON}],
      durum: [
        {neden: 'Modülün kendisini', ad: 's5-modul'}, {neden: '^Yazıyı market', kod: IN('market', 'gümüş'), ad: 's5-market'}, {neden: '^Ekranda', kod: Q + 'gümüş', ad: 's5-bosluk'}, {neden: '^Ekranda', ad: 's5-basla', iyi: true},
        {neden: 'bellekteki eski', sohbet: '\\d altın', ad: 's5-eski', iyi: true}, {neden: 'bellekteki eski', ad: 's5-dene', iyi: true}, {neden: 'Yeniden yükledin', ad: 's5-calistir', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], goster: 's6-goster', baska: false, kod: {'lib/sepet': S1().join('\n'), sepet: S6.join('\n')}, tani: {hata: 's6-hata', mainyok: 's6-hata'},
      kilavuz: [{ad: 'k-panel', bitti: [ACIK]}, {ad: 'k6-dolap', bitti: [{kod: '= *\\{\\}'}, {kod: 'getStates'}]}, {ad: 'k6-kimlik', bitti: {kod: 'get(?:UniqueId|Name|States)\\(\\)'}}, {ad: 'k6-bos', bitti: [{kod: '\\] *= *\\[\\]|\\|\\| *\\[\\]'}, {kod: 'getStates'}]}, {ad: 'k6-ekle', bitti: {yok: 'urunler\\.push'}}, {ad: 'k6-listele', bitti: {yok: 'urunler'}}, {ad: 'k-kaydet', bitti: SON}],
      durum: [
        {neden: HATALI, ad: 's6-hata'}, {neden: 'Ece ilk', kod: 'sepetler\\[ *' + Q, ad: 's6-tirnak'}, {neden: 'Ece ilk', kod: 'get(?:UniqueId|Name)(?!\\()', ad: 's6-parantez'}, {neden: '^İki ekmekten', ad: 's6-birik'}, {neden: 'Ece ilk', yok: 'getUniqueId|getName|getStates', ad: 's6-ortak', iyi: true}, {neden: 'Ece ilk', ad: 's6-kullan', iyi: true}, {neden: 'araya Ece', ad: 's6-son'},
      ],
    },
    7: {
      dogru: ['s7-dogru'], goster: 's7-goster', baska: false, kod: {'lib/cuzdan': C7().join('\n'), 'lib/gunluk': L71.join('\n'), market: M1().join('\n')}, tani: {hata: 's7-hata', mainyok: 's7-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK]}, {ad: 'k7-calistir', bitti: [KOSTU('market'), {yok: IN('lib/gunluk', 'require')}]}, {ad: 'k7-sil', bitti: {yok: IN('lib/gunluk', 'require')}}, {ad: 'k7-al', bitti: {kod: 'function yaz\\(p, *olay, *\\w+\\)'}}, {ad: 'k7-yaz', bitti: {yok: IN('lib/gunluk', 'cuzdan\\.')}}, {ad: 'k7-ver', bitti: {kod: 'gunluk\\.yaz\\([^;]*, *bakiye\\(p\\)\\)'}}, {ad: 'k-kaydet', bitti: SON},
      ],
      durum: [
        {neden: '^lib/cuzdan ' + HATALI, ad: 's7-sira'}, {neden: '^lib/gunluk ' + HATALI, kod: IN('lib/gunluk', 'require'), ad: 's7-hata'}, {neden: '^lib/gunluk ' + HATALI, ad: 's7-cuzdansiz', iyi: true}, {neden: 'yazan: .*undefined', ad: 's7-undefined', iyi: true}, {neden: 'yazan: .*kalan: 12', ad: 's7-erken'}, {neden: 'satır beklenirken', ad: 's7-satir'}, {neden: '^Günlükte', ad: 's7-bicim'},
        {neden: 'hâlâ lib/cuzdan', ad: 's7-bag'}, {neden: 'Günlük işi', ad: 's7-cuzdan'},
      ],
    },
    8: {
      dogru: ['s8-dogru'], goster: 's8-goster', baska: false, kod: {'lib/cuzdan': C8.join('\n'), market: M81.join('\n'), gorev: G81.join('\n'), gunluk: D81.join('\n')}, tani: {hata: 's8-hata', taninmadi: 's8-hata', mainyok: 's8-modul'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK]}, {ad: 'k8-ad', bitti: [{kod: '"lib/cuzdan":"'}, {yok: '"cuzdan":"'}]}, {ad: 'k8-ekle', bitti: {kod: '"lib/cuzdan":"'}}, {ad: 'k8-bakiye', bitti: {kod: IN('lib/cuzdan', 'getNumber')}}, {ad: 'k8-harca', bitti: {kod: IN('lib/cuzdan', 'harca')}}, {ad: 'k8-ver', bitti: {kod: IN('lib/cuzdan', '\\bver\\b')}}, {ad: 'k8-tezgah', bitti: {kod: IN('lib/cuzdan', 'exports')}}, {ad: 'k8-benzersiz', bitti: {kod: '"lib/cuzdan":\\{"benzersiz":false'}},
        {ad: 'k8-market', bitti: {kod: IN('market', 'cuzdan\\.harca')}}, {ad: 'k8-gorev', bitti: {kod: IN('gorev', 'cuzdan\\.ver')}}, {ad: 'k8-gunluk', bitti: {kod: IN('gunluk', 'cuzdan\\.ver')}}, {ad: 'k8-kopya', bitti: {yok: '"(?:market|gorev|gunluk)":"function bakiye'}}, {ad: 'k-kaydet', bitti: SON},
      ],
      durum: [
        {neden: 'adında bir script yok', kod: '"cuzdan":"', ad: 's8-klasorsuz'}, {neden: 'adında bir script yok', ad: 's8-yok', iyi: true}, {yok: 'exports', ad: 's8-bosmodul', iyi: true}, {neden: '(?:module|exports)\\W* is not defined', ad: 's8-benzersiz', iyi: true}, {neden: '^lib/cuzdan ' + HATALI, ad: 's8-icinde'},
        {neden: '^Görev 10', ad: 's8-ver'}, {neden: '^Market 5', ad: 's8-satis'}, {neden: '^Günlük ödül', ad: 's8-gun'}, {neden: '^2 altını', ad: 's8-harca'}, {neden: 'gorev hâlâ', ad: 's8-gorev', iyi: true}, {neden: 'market hâlâ', ad: 's8-market', iyi: true}, {neden: 'gunluk hâlâ', ad: 's8-gunluk', iyi: true}, {neden: 'Scriptlerden biri', ad: 's8-altin'}, {neden: 'Benzersiz açık', ad: 's8-benzersiz', iyi: true},
      ],
    },
    9: {
      dogru: ['s9-dogru'], goster: 's9-goster', baska: false, kod: {'lib/ayarlar': AYAR.join('\n'), 'lib/cuzdan': C9.join('\n'), market: M9.join('\n'), gorev: G9.join('\n'), gunluk: D9.join('\n')}, tani: {hata: 's9-hata', taninmadi: 's9-hata', mainyok: 's8-modul'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK]}, {ad: 'k9-ekle', bitti: {kod: '"lib/ayarlar":"'}}, {ad: 'k9-yaz', bitti: {kod: IN('lib/ayarlar', 'PARA') + '.*GUNLUK'}}, {ad: 'k9-benzersiz', bitti: {kod: '"lib/ayarlar":\\{"benzersiz":false'}}, {ad: 'k9-cuzdan', bitti: {yok: IN('lib/cuzdan', 'altin')}}, {ad: 'k9-market', bitti: {kod: 'harca\\(p, *ayar\\.EKMEK'}}, {ad: 'k9-gorev', bitti: {kod: 'ver\\(p, *ayar\\.GOREV'}}, {ad: 'k9-gunluk', bitti: {kod: 'ver\\(p, *ayar\\.GUNLUK'}}, {ad: 'k-kaydet', bitti: SON},
      ],
      durum: [
        {kod: Q + 'ayar\\.(?:PARA|EKMEK|GOREV|GUNLUK)' + Q, ad: 's9-tirnak'}, {neden: '(?:module|exports)\\W* is not defined', ad: 's9-benzersiz', iyi: true}, {neden: 'lib/ayarlar adında', kod: '"ayarlar":"', ad: 's9-klasorsuz'}, {neden: 'lib/ayarlar adında', ad: 's9-yok', iyi: true}, {yok: 'PARA', ad: 's9-bosmodul', iyi: true}, {neden: '^lib/\\w+ ' + HATALI, ad: 's9-hata'}, {neden: '^10 al', ad: 's9-sayi'},
        {neden: 'PARA değişti', ad: 's9-cuzdan', iyi: true}, {neden: 'GOREV 20', ad: 's9-gorev', iyi: true}, {neden: 'EKMEK 8', ad: 's9-market', iyi: true}, {neden: 'GUNLUK 6', ad: 's9-gunluk', iyi: true}, {neden: 'Benzersiz kapalı olmalı', ad: 's9-benzersiz', iyi: true},
      ],
    },
    10: {dogru: ['s10-dogru']},
  },
  tepki: {
    // ---- Ortak yönlendirmeler ----
    'k-panel': {c: ['Panel kapalı. Oyunun altındaki düğmeyle aç, kaldığın yerden sürdürelim.'], i: IS('@0:düğmeyle', 'panelAc')},
    'k-kaydet': {c: ['Her şey yerinde görünüyor. Kaydet düğmesine bas, bir bakalım.'], i: IS('@0:kaydet', 'kaydet')},
    // ---- 1. Tezgâh ----
    's1-dogru': {c: ['Tezgâh kuruldu! Market iki işi de buldu, ekmeğin de geldi.'], i: [KUT]},
    's1-hata': {c: ['İşte o hata. Cüzdan bu işi tezgâha koymamış. Modülü aç ve en alta module.exports nesnesini yaz.'], i: IS('@0:modülü', 'kayit/lib/cuzdan')},
    's1-modul': {c: ['Bu dosya kendi başına çalışmaz, onu biri istemeli. Marketi aç ve onu çalıştır.'], i: IS('@0:marketi', 'kayit/market')},
    's1-parantez': {c: ['Parantez koyunca iş o anda çalışıyor, ortada oyuncu yokken. Yalnız adını yaz, parantezleri sil.'], i: IS('@0:adını', 'kayit/lib/cuzdan')},
    's1-exports': {c: ['Neredeyse! Bu satır tezgâha değil, başka bir kutuya yazıyor. Başına module ve bir nokta ekle.'], i: IS('@0:başına', 'kayit/lib/cuzdan')},
    's1-yazim': {c: ['Modülün içinde bir satır bozuk. İki işin arasında virgül, en sonda süslü parantez olmalı.'], i: IS('@0:virgül', 'kayit/lib/cuzdan')},
    's1-s': {c: ['Tezgâhın adı bir harf eksik. Sonunda s olmalı, exports diye yaz.'].map((x) => [x, x.replace(' s ', ' se ')]), i: IS('@0:harf', 'kayit/lib/cuzdan')},
    's1-bakiye': {c: ['Harcama oldu, ama market kalan parayı da soruyor. Tezgâha bakiye işini de ekle.'], i: IS('@0:tezgâha', 'kayit/lib/cuzdan')},
    's1-harca': {c: ['Bakiye tezgâhta, güzel. Yanına harca işini de koy, araya virgül gelsin.'], i: IS('@0:yanına', 'kayit/lib/cuzdan')},
    's1-ad': {c: ['Tezgâhta bir şey var, ama market onu bu adla bulamıyor. Soldaki adlar bakiye ve harca olsun.'], i: IS('@0:soldaki', 'kayit/lib/cuzdan')},
    's1-son': {c: ['Market tazelendi. Şimdi onu bir kez daha çalıştır, ekmek gelsin.'], i: IS('@0:çalıştır', 'f6')},
    's1-calistir': {c: ['Tezgâh hazır, ama market eski halini hatırlıyor. Sohbetten yeniden yükle, sonra çalıştır ve ekmeğini al.'], i: [...KOMUT('@0:sohbetten', 'market'), ['@0:çalıştır', 'fare', 'panel:kayit/market']]},
    'k1-calistir': {c: ['Market açıkken çalıştır düğmesine bas ve kırmızı yazıyı oku.'], i: IS('@0:çalıştır', 'calistir')},
    'k1-yaz': {c: ['Cüzdan modülünü aç. En sondaki süslü parantezin altına module.exports eşittir yaz ve bir süslü parantez aç.'], i: IS('@0:cüzdan', 'kayit/lib/cuzdan')},
    'k1-iki': {c: ['Tezgâh açık. İçine iki satır yaz, solda dışarıdaki ad, sağda fonksiyonun adı. Bakiye ve harca.'], i: ED('@0:içine')},
    'k1-market': {c: ['İki iş de tezgâhta. Oyun eski modülü tutuyor. Sohbete yükleme komutunu yaz, sonra marketi çalıştır.'], i: [...KOMUT('@0:sohbete', 'market'), ['@0:marketi', 'fare', 'panel:kayit/market']]},
    's1-goster': {gosteri: true, kurulum: K1, panel: 'scripts/market', ortam: O1, c: [
      ['Cüzdan modülünü açıyorum. En alta tezgâhı yazıyorum, iki iş, arada virgül.', null, 0.2], 'Marketi yeniden yükleyip çalıştırıyorum.', ['Ekmek geldi, yedi altın kaldı!', null, 0.3],
    ], i: [['@0:cüzdan', 'panelbas', 'kayit/lib/cuzdan'], ['@0:alta', 'ekle', C0.length, ['', ...EX1].join('\n')], ['@1:marketi', 'panelbas', 'kayit/market'], ['@1:marketi', 'panelkapat'], ['@1:yeniden', 'sohbetyaz', REL('market')], ['@1:çalıştırıyorum', 'panelbas', 'f6'], ['@2', 'fare', 'sohbet']]},
    // ---- 2. Ad bir yoldur ----
    's2-dogru': {c: ['İkisi de aynı kapıyı buldu. Klasör, harf ve tırnak tamam!'], i: [KUT]},
    's2-hata': {c: ['Modül bu adreste bulunamadı. Adresi, listedeki adla harf harf aynı yaz. Klasörüyle ve tırnak içinde bir bütün.'], i: [['@0:adreste', 'fare', '1:'], ...IS('@0:listedeki', 'kayit/lib/cuzdan')]},
    's2-topla': {c: ['Market buldu, sıra görev scriptinde. Orada ad iki parçadan toplanıyor. Kutuyu sil, adresi tırnak içinde bir bütün yaz.'], i: IS('@0:görev', 'kayit/gorev')},
    's2-klasor': {c: ['Görev scriptinde ad artık bir bütün. Yalnız sokağı eksik, başına klasörünü yaz.'], i: IS('@0:görev', 'kayit/gorev')},
    's2-gorev': {c: ['Market tamam. Görev scriptindeki adres hâlâ tutmuyor, listedeki adla harf harf karşılaştır.'], i: IS('@0:görev', 'kayit/gorev')},
    's2-ad': {c: ['Modülün adını değiştirme, onu isteyen her script yolunu şaşırır. Eski adını geri ver, isteyen satırları düzelt.'], i: [['@0:adını', 'fare', 'panel:adlandir']]},
    's2-dokunma': {c: ['Modül bulundu, ama scriptin işi değişmiş. Yalnız require satırına dokun.'], i: [['@0:yalnız', 'fare', '1:']]},
    's2-calistir': {c: ['İki adres de doğru. Şimdi her birini aç ve bir kez çalıştır.'], i: IS('@0:çalıştır', 'calistir')},
    'k2-oku': {c: ['Market açıkken çalıştır düğmesine bas. Kırmızı yazı, hangi adı aradığını söyler.'], i: IS('@0:çalıştır', 'calistir')},
    'k2-ters': {c: ['Klasörü ters bölüyle ayırmışsın. Yolda düz bölü kullanılır, sağa yatık olan.'], i: ED('@0:düz')},
    'k2-harf': {c: ['Listede hepsi küçük harfle yazıyor. Adresteki büyük harfi küçült.'], i: [['@0:listede', 'fare', 'panel:kayit/lib/cuzdan'], ['@0:adresteki', 'fare', 'editor']]},
    'k2-market': {c: ['Market yalnız dosyanın adını yazmış. Başına klasörünü ekle, lib ve düz bölü.'], i: IS('@0:market', 'kayit/market')},
    'k2-gorev': {c: ['Görev scriptini aç. İlk iki satırın yerine tek satır koy, marketteki require satırının aynısı.'], i: IS('@0:görev', 'kayit/gorev')},
    'k2-calistir': {c: ['İki adres de yerinde. Market ve görev, ikisini de aç ve çalıştır.'], i: IS('@0:çalıştır', 'calistir')},
    's2-goster': {gosteri: true, kurulum: K2, panel: 'scripts/market', ortam: O1, c: [
      ['Marketin eksiği klasör. Ekleyip çalıştırıyorum, buldu.', null, 0.2], ['Görev, adı parçalardan topluyor. İki satırı silip tek ve bütün bir adres yazıyorum.', null, 0.2], 'Çalıştırıyorum.', ['O da buldu!', null, 0.3],
    ], i: [['@0:klasör', 'degistir', 1, '"cuzdan"', '"lib/cuzdan"'], ['@0:çalıştırıyorum', 'panelbas', 'calistir'], ['@1:görev', 'panelbas', 'kayit/gorev'], ['@1:silip', 'kod', G2(...TOPLA.slice(0, 1).map(() => ''))], ['@1:tek', 'yaz', 1, REQ], ...KOS('@2:çalıştırıyorum'), ['@3', 'fare', 'sohbet']]},
    // ---- 3. Kütüphaneler ----
    's3-dogru': {c: ['Tek satır kod yazmadan iki iş birden geldi. Kapı artık konuşuyor!'], i: [KUT]},
    's3-hata': {c: ['Kapı bu işi tanımıyor, çünkü o ortak scriptinde. Kapı açıkken kütüphaneleri yönet düğmesine bas.'], i: IS('@0:kütüphaneleri', 'kutuphane')},
    's3-ortakta': {c: ['Ortak scripti kendi başına çalışmaz, içinde main yok. Kapı scriptini aç ve onu çalıştır.'], i: IS('@0:kapı', 'kayit/kapi')},
    's3-ters': {c: ['Listeye ters taraftan girmişsin, kapıyı ortağa eklemişsin. Solda kapıyı seç, onun listesine ortağı ekle.'], i: IS('@0:solda', 'kayit/kapi')},
    's3-require': {c: ['Bu yolda require satırı gerekmez. Onu sil, kapının listesine ortağı ekle.'], i: ED('@0:sil')},
    's3-kopya': {c: ['Çalışıyor, ama kod yine iki yerde duruyor. Kapıyı eski hâline getir, yalnız listeyi kullan.'], i: ED('@0:kapıyı')},
    's3-ortak': {c: ['Ortak scriptinin içi değişmiş ya da silinmiş. Baştan başlat, bu kez yalnız listeye dokun.'], i: IS('@0:baştan', 'bastan')},
    's3-calistir': {c: ['Liste tamam. Pencereyi kapat ve kapıyı çalıştır.'], i: IS('@0:çalıştır', 'calistir')},
    'k3-pencere': {c: ['Solda kapı seçili olsun. Editörün üstünden kütüphaneleri yönet düğmesine bas.'], i: [['@0:kapı', 'fare', 'panel:kayit/kapi'], ...IS('@0:kütüphaneleri', 'kutuphane')]},
    'k3-sec': {c: ['Açılır kutudan ortak scriptini seç.'], i: IS('@0:açılır', 'kutuphane+')},
    'k3-calistir': {c: ['Listeye girdi. Pencereyi kapat, kapı scriptini çalıştır.'], i: [['@0:pencereyi', 'fare', 'panel:pencere/kapat'], ['@0:çalıştır', 'fare', 'panel:calistir']]},
    's3-goster': {gosteri: true, kurulum: K3, panel: 'scripts/kapi', ortam: O3, c: [
      ['Kapı açıkken kütüphanelere giriyorum, ortağı seçip pencereyi kapatıyorum.', null, 0.2], 'Çalıştırıyorum.', ['Geçebilirsin, dedi!', null, 0.3],
    ], i: [['@0:kütüphanelere', 'panelbas', 'kutuphane'], ['@0:ortağı', 'panelsec', 'kutuphane+', 'ortak'], ['@0:kapatıyorum', 'panelbas', 'pencere/kapat'], ...KOS('@1:çalıştırıyorum'), ['@2', 'fare', 'sohbet']]},
    // ---- 4. Soru ----
    's4-dogru': {c: ['Doğru! Biri cüzdanın sil işi, öteki kapının. İkisi kendi nesnesinde durur ve çakışmaz.']},
    's4-ayni': {c: ['Yazılış dışında da fark var. Listede aynı adlı iki fonksiyondan kaçı kalıyordu?']},
    's4-guvenli': {c: ['Mappet burada hiç ses çıkarmaz. Sonra gelen kazanır, sen de yanlış işi çalıştırırsın.']},
    's4-disk': {c: ['İkisi de script yüklenirken okunur. Farkı, gelen kodun nerede durduğunda ara.']},
    's4-ipucu': {c: ['Aynı kutuya düşen iki ad ile, ayrı nesnelerde duran iki adı düşün.']},
    // ---- 5. Önbellek ----
    's5-dogru': {c: ['On iki gümüş! Modülü değiştirdin, onu isteyeni yeniden yükledin. Artık bu tuzak seni durduramaz.'], i: [KUT]},
    's5-basla': {c: ['Market yalnız gösteriyor, yazı modülün içinde. Cüzdan modülünü aç ve altın yazısını gümüş yap.'], i: IS('@0:cüzdan', 'kayit/lib/cuzdan')},
    's5-eski': {c: ['Market hâlâ altın diyor, çünkü cebinde eski modül var. Paneli kapat ve sohbete yeniden yükleme komutunu yaz.'], i: [...IS('@0:paneli', 'kapat'), ['@0:sohbete', 'fare', 'gorev'], ['@0:komutunu', 'etiket', 'gorev', REL('market'), 'sari', '@0+900']]},
    's5-dene': {c: ['Modül değişti. Komuttan önce marketi bir kez çalıştır, bakalım ne diyecek.'], i: [...IS('@0:marketi', 'kayit/market'), ['@0:çalıştır', 'fare', 'panel:calistir']]},
    's5-calistir': {c: ['Market tazelendi, yeni modülü aldı. Bir daha çalıştır.'], i: IS('@0:çalıştır', 'f6')},
    's5-modul': {c: ['Modülü yüklemek yetmez, eskisini cebinde tutan market. Aynı komutu market adıyla yaz.'], i: [['@0:komutu', 'fare', 'sohbetKutusu'], ['@0:market#2', 'etiket', 'sohbetKutusu', REL('market'), 'sari', '@0+900']]},
    's5-market': {c: ['Yazıyı marketin içine koydun. Yarın ikinci bir script yine altın der. Değişikliği cüzdan modülünde yap.'], i: IS('@0:cüzdan', 'kayit/lib/cuzdan')},
    's5-bosluk': {c: ['Sayı ile yazı birbirine yapıştı. Tırnağın içinde, gümüşten önce bir boşluk bırak.'], i: IS('@0:tırnağın', 'kayit/lib/cuzdan')},
    'k5-yaz': {c: ['Cüzdan modülünü aç. Yazıyı kuran fonksiyonda altın yerine gümüş yaz, baştaki boşluk kalsın.'], i: IS('@0:cüzdan', 'kayit/lib/cuzdan')},
    'k5-dene': {c: ['Şimdi marketi aç ve çalıştır. Hangi parayı söyleyecek?'], i: [...IS('@0:marketi', 'kayit/market'), ['@0:çalıştır', 'fare', 'panel:calistir']]},
    'k5-kapat': {c: ['Komut sohbete yazılır. Paneli kapat ki gelen yazıları da göresin.'], i: IS('@0:paneli', 'kapat')},
    'k5-komut': {c: ['Oyunun altındaki kutuya yeniden yükleme komutunu yaz. Sonunda modülün değil, marketin adı olsun.'], i: [['@0:kutuya', 'fare', 'sohbetKutusu'], ['@0:kutuya', 'isaret', 'sohbetKutusu'], ['@0:komutunu', 'etiket', 'sohbetKutusu', REL('market'), 'sari', '@0+900']]},
    'k5-son': {c: ['Yeniden yüklendi. Son scripti çalıştır düğmesine bas ve yeni yazıyı gör.'], i: IS('@0:son', 'f6')},
    's5-goster': {gosteri: true, kurulum: K5, panel: 'scripts/market', ortam: O5, c: [
      'Modülde altını gümüş yapıyorum. Marketi çalıştırıyorum.', ['Hâlâ altın.', null, 0.2], 'Marketi yeniden yüklüyorum. Bir daha çalıştırıyorum.', ['Gümüş oldu!', null, 0.3],
    ], i: [['@0', 'panelbas', 'kayit/lib/cuzdan'], ['@0:gümüş', 'degistir', 8, ' altın', ' gümüş'], ['@0:marketi', 'panelbas', 'kayit/market'], ...KOS('@0:çalıştırıyorum'), ['@1', 'fare', 'sohbet'], ['@2:yeniden', 'sohbetyaz', REL('market')], ['@2:çalıştırıyorum', 'panelbas', 'f6'], ['@3', 'fare', 'sohbet']]},
    // ---- 6. Herkese ayrı sepet ----
    's6-dogru': {c: ['Modül tek, çekmeceler ayrı. Artık Ece kendi ekmeğini görüyor, sen kendininkini!'], i: [KUT]},
    's6-ortak': {c: ['Bütün ekmekler hâlâ aynı dizide, Ece seninkini de görüyor. Diziyi, her oyuncuya çekmecesi olan bir dolaba çevir.'], i: IS('@0:diziyi', 'kayit/lib/sepet')},
    's6-kullan': {c: ['Kimlik işin içinde, güzel. Ama ekleyen ya da listeleyen fonksiyon hâlâ ortak yere bakıyor. İkisi de oyuncunun çekmecesini kullansın.'], i: ED('@0:ikisi')},
    's6-tirnak': {c: ['Köşeli parantezin içinde tırnak var, herkesin etiketi aynı yazı oluyor. Tırnakları sil, kutunun kendisini koy.'], i: ED('@0:tırnakları')},
    's6-parantez': {c: ['Kimliği soran emrin sonunda parantezler eksik, etiket hep aynı çıkıyor. Onları ekle.'], i: ED('@0:parantezler')},
    's6-birik': {c: ['Çekmece her seferinde boşalıyor, ikinci ekmek birincinin üstüne geliyor. Boş diziyi yalnız çekmece yoksa koy.'], i: ED('@0:boş')},
    's6-son': {c: ['Araya Ece girince senin sepetin siliniyor. Son geleni değil, herkesin kendi çekmecesini tut.'], i: ED('@0:herkesin')},
    's6-hata': {c: ['Modül çalışırken takıldı. Çekmece yokken içine bir şey koyulmaz. Yoksa boş dizi aç, sonra ekle.'], i: ED('@0:yoksa')},
    'k6-dolap': {c: ['Sepet modülünün ilk satırındaki tek dizinin yerine boş bir nesne koy. Adı sepetler olsun.'], i: [['@0:sepet', 'fare', 'panel:kayit/lib/sepet'], ['@0:ilk', 'fare', '1:var']]},
    'k6-kimlik': {c: ['Altına kutu adında bir fonksiyon yaz. İçinde oyuncunun kimlik numarasını al.'], i: ED('@0:altına')},
    'k6-bos': {c: ['Kimlik elinde. O kimlikle çekmece yoksa, oraya boş bir dizi koy. Sonunda da çekmeceyi geri ver.'], i: ED('@0:çekmece')},
    'k6-ekle': {c: ['Çekmece hazır. Ekleyen fonksiyon artık ortak diziye değil, oyuncunun kutusuna koysun.'], i: ED('@0:ekleyen')},
    'k6-listele': {c: ['Listeleyen fonksiyon da oyuncunun kutusunu birleştirsin.'], i: ED('@0:listeleyen')},
    's6-goster': {gosteri: true, kurulum: K6, panel: 'scripts/sepet', ortam: O6, c: [
      ['Tek dizinin yerine dolabı koyuyorum. Altına, oyuncunun çekmecesini bulan fonksiyonu yazıyorum.', null, 0.2], ['Ekleyen de listeleyen de o çekmeceyi kullanıyor.', null, 0.2], 'Yeniden yükleyip kendime ve Ece’ye çalıştırıyorum.', ['Herkeste tek ekmek!', null, 0.4],
    ], i: [['@0', 'panelbas', 'kayit/lib/sepet'], ['@0:dolabı', 'degistir', 1, 'urunler = []', 'sepetler = {}'], ['@0:altına', 'ekle', 1, ['', ...KUTU6()].join('\n')], ['@1:ekleyen', 'degistir', 14, 'urunler', 'kutu(p)'], ['@1:listeleyen', 'degistir', 19, 'urunler', 'kutu(p)'], ['@2:yeniden', 'panelkapat'], ['@2:yükleyip', 'sohbetyaz', REL('sepet')], ['@2:kendime', 'sohbetyaz', EXEC('@p', 'sepet')], ['@2:ece', 'kamera', {x: 0, z: 1, yon: -135, egim: 4}, 1.2], ['@2:ece', 'sohbetyaz', EXEC('Ece', 'sepet')], ['@3', 'fare', 'oyun']]},
    // ---- 7. Döngü ----
    's7-dogru': {c: ['Döngü kırıldı! Cüzdan günlüğü biliyor, günlük cüzdanı bilmiyor.'], i: [KUT]},
    's7-hata': {c: ['Günlük cüzdana soruyor, ama eline boş bir nesne geçmiş. Hiç sormasın, kalan parayı üçüncü bilgi olarak alsın.'], i: IS('@0:günlük', 'kayit/lib/gunluk')},
    's7-sira': {c: ['Bu kez yarım kalan öteki modül oldu. Sırayı değiştirmek derdi yalnız yer değiştirtir. Günlükteki require satırını sil.'], i: IS('@0:günlükteki', 'kayit/lib/gunluk')},
    's7-cuzdansiz': {c: ['Bağ koptu, güzel. Ama yazan satır hâlâ cüzdana bakıyor. Oraya gelen üçüncü bilgiyi koy.'], i: IS('@0:yazan', 'kayit/lib/gunluk')},
    's7-undefined': {c: ['Günlük üçüncü bilgiyi bekliyor, ama cüzdan göndermiyor. Cüzdanda günlüğe yazan satırın sonuna bakiyeyi ekle.'], i: IS('@0:cüzdanda', 'kayit/lib/cuzdan')},
    's7-erken': {c: ['Günlüğe harcamadan önceki para yazılmış. Altın düştükten sonra yaz ki yedi görünsün.'], i: IS('@0:altın', 'kayit/lib/cuzdan')},
    's7-satir': {c: ['Günlüğe tek bir satır düşmeli. Cüzdanda günlüğe yazan satır yerinde mi, bir bak.'], i: IS('@0:cüzdanda', 'kayit/lib/cuzdan')},
    's7-bicim': {c: ['Günlükte satır var, ama biçimi tutmuyor. Görevdeki örnekle karşılaştır, sonunda kalan para dursun.'], i: [['@0:görevdeki', 'fare', 'gorev']]},
    's7-bag': {c: ['Çalışıyor, ama iki modül hâlâ birbirine bağlı. Günlük modülündeki require satırını tamamen sil.'], i: IS('@0:günlük', 'kayit/lib/gunluk')},
    's7-cuzdan': {c: ['Bağ iki yönden de kopmuş. Cüzdan, günlüğü istemeye devam etsin.'], i: IS('@0:cüzdan', 'kayit/lib/cuzdan')},
    'k7-calistir': {c: ['Marketi çalıştır ve kırmızı yazıya bak. Hangi dosyada takılmış?'], i: IS('@0:çalıştır', 'calistir')},
    'k7-sil': {c: ['Günlük modülünü aç ve ilk satırdaki require satırını sil.'], i: IS('@0:günlük', 'kayit/lib/gunluk')},
    'k7-al': {c: ['Yazan fonksiyonun parantezine üçüncü bir ad ekle. Kalan olsun.'], i: ED('@0:parantezine')},
    'k7-yaz': {c: ['Satırın sonunda cüzdana sormak yerine, gelen kalan kutusunu yaz.'], i: ED('@0:sonunda')},
    'k7-ver': {c: ['Günlük hazır. Cüzdanda, günlüğe yazan satıra üçüncü bilgi olarak bakiyeyi ver.'], i: IS('@0:cüzdanda', 'kayit/lib/cuzdan')},
    's7-goster': {gosteri: true, kurulum: K7, panel: 'scripts/market', ortam: O1, c: [
      ['Günlükten require satırını siliyorum. Kalan parayı üçüncü bilgi olarak alıp yazıyorum.', null, 0.2], ['Cüzdanda, harcamadan sonra bakiyeyi de veriyorum.', null, 0.2], 'Marketi yeniden yükleyip çalıştırıyorum.', ['Hata yok, günlüğe de kalan yedi diye yazıldı!', null, 0.3],
    ], i: [['@0', 'panelbas', 'kayit/lib/gunluk'], ['@0:siliyorum', 'kod', L7([], 'yaz(p, olay)', 'cuzdan.bakiye(p)')], ['@0:üçüncü', 'arasina', 1, ')', ', kalan'], ['@0:yazıyorum', 'degistir', 3, 'cuzdan.bakiye(p)', 'kalan'], ['@1:cüzdanda', 'panelbas', 'kayit/lib/cuzdan'], ['@1:bakiyeyi', 'arasina', 13, ');', ', bakiye(p)'], ['@2:marketi', 'panelkapat'], ['@2:yeniden', 'sohbetyaz', REL('market')], ['@2:çalıştırıyorum', 'sohbetyaz', EXEC('@p', 'market')], ['@3', 'fare', 'sohbet']]},
    // ---- 8. Tek cüzdan ----
    's8-dogru': {c: ['Üç kopya bire indi! Paranın adını değiştirmek istersen, artık tek bir dosya açacaksın.'], i: [KUT]},
    's8-yok': {c: ['İşe modülden başla. Ekle düğmesine bas, adını klasörüyle yaz, lib cuzdan.'].map((x) => [x.replace('lib cuzdan', 'lib/cuzdan')]).flat(), i: IS('@0:ekle', '+')},
    's8-klasorsuz': {c: ['Modül açıldı ama klasörü yok. Yeniden adlandır düğmesiyle başına klasörünü ekle.'], i: IS('@0:yeniden', 'adlandir')},
    's8-bosmodul': {c: ['Dosya hazır. İçindeki örnek kodu sil, üç fonksiyonu ve en alta tezgâhı yaz.'], i: ED('@0:örnek')},
    's8-benzersiz': {c: ['Modül sunucu açılırken tek başına çalışıp hata veriyor. Solda, modül seçiliyken Benzersiz kutusunu kapat.'], i: IS('@0:benzersiz', 'ayar/benzersiz')},
    's8-icinde': {c: ['Hata modülün kendi içinde. Tezgâha koyduğun her adın yukarıda bir fonksiyonu olmalı.'], i: IS('@0:modülün', 'kayit/lib/cuzdan')},
    's8-modul': {c: ['Bu dosya kendi başına çalışmaz, onu biri istemeli. Onu kullanan scriptlerden birini aç ve çalıştır.'], i: IS('@0:scriptlerden', 'kayit/market')},
    's8-hata': {c: ['Script modüle ulaşamadı. Başta require satırı var mı, işler nokta ile cüzdandan mı isteniyor, bir bak.'], i: [['@0:başta', 'fare', '1:']]},
    's8-ver': {c: ['Görev on altın vermeliydi. Modüldeki ver işi tutarı eklesin, görev de ona on desin.'], i: IS('@0:modüldeki', 'kayit/lib/cuzdan')},
    's8-satis': {c: ['Market beş altına bir ekmek vermeli. Harcama yalnız bir kez yapılsın ve başarınca doğru cevabı dönsün.'], i: IS('@0:market', 'kayit/market')},
    's8-gun': {c: ['Günlük ödül günde bir kez, üç altın olmalı. Bugünü yazan satırlar yerinde kalsın.'], i: IS('@0:günlük', 'kayit/gunluk')},
    's8-harca': {c: ['İki altını olan da ekmek aldı. Harcayan iş, almadan bakiyeye baksın, yetmezse yanlış cevabını dönsün.'], i: IS('@0:harcayan', 'kayit/lib/cuzdan')},
    's8-gorev': {c: ['Modül hazır! Şimdi görev scriptini ona bağla. Başına require, altını veren satıra da cüzdanın ver işi.'], i: IS('@0:görev', 'kayit/gorev')},
    's8-market': {c: ['Görev bağlandı. Sıra markette. Şartın içinde cüzdanın harca işini çağır, eski altın satırını sil.'], i: IS('@0:markette', 'kayit/market')},
    's8-gunluk': {c: ['İkisi tamam, geriye günlük kaldı. Üç altını o da cüzdana verdirsin.'], i: IS('@0:günlük', 'kayit/gunluk')},
    's8-altin': {c: ['Scriptlerden biri altın satırına hâlâ kendi eliyle yazıyor. O satırı sil, işi cüzdana bırak.'], i: ED('@0:sil')},
    'k8-ad': {c: ['Adın başında klasörü eksik. Yeniden adlandır düğmesine bas ve lib/cuzdan yaz.'], i: IS('@0:yeniden', 'adlandir')},
    'k8-ekle': {c: ['Ekle düğmesine bas, adına lib/cuzdan yaz.'], i: IS('@0:ekle', '+')},
    'k8-bakiye': {c: ['Modüldeki hazır kodu sil. İlk fonksiyon bakiye olsun, marketteki kopyayı buraya taşı.'], i: IS('@0:modüldeki', 'kayit/lib/cuzdan')},
    'k8-harca': {c: ['İkinci fonksiyon harca. Para yetmezse false, yeterse tutarı düşüp true dönsün.'].map((x) => [x, x.replace('false', 'fols').replace('true', 'tru')]), i: ED('@0:ikinci')},
    'k8-ver': {c: ['Üçüncü fonksiyon ver. Verilen tutarı oyuncunun altınına eklesin.'], i: ED('@0:üçüncü')},
    'k8-tezgah': {c: ['Üç iş hazır. En alta module.exports yaz ve üçünü de tezgâha koy.'], i: ED('@0:alta')},
    'k8-benzersiz': {c: ['Modül seçiliyken, listenin altındaki Benzersiz kutusunu kapat.'], i: IS('@0:benzersiz', 'ayar/benzersiz')},
    'k8-market': {c: ['Marketi aç. Başına require satırını yaz, şartın içinde cüzdanın harca işini çağır.'], i: IS('@0:marketi', 'kayit/market')},
    'k8-gorev': {c: ['Görev scriptini aç. Aynı require satırı, sonra cüzdanın ver işi, on altın.'], i: IS('@0:görev', 'kayit/gorev')},
    'k8-gunluk': {c: ['Günlük scriptinde de aynısı, bu kez üç altın.'], i: IS('@0:günlük', 'kayit/gunluk')},
    'k8-kopya': {c: ['Scriptlerden birinde eski bakiye kopyası kalmış. Onu sil, bakiyeyi cüzdandan sor.'], i: ED('@0:kopyası')},
    's8-goster': {gosteri: true, kurulum: K8, panel: 'scripts/market', ortam: O1, c: [
      ['Modülü açıyorum. Bakiye, harca ve ver, en altta da tezgâh.', null, 0.2], ['Benzersiz kutusunu kapatıyorum.', null, 0.2], ['Market artık harcama işini cüzdandan istiyor.', null, 0.2], 'Görev ve günlük de altını ona verdiriyor. Çalıştırıyorum.', ['Üç altın geldi!', null, 0.3],
    ], i: [
      ['@0:modülü', 'panelbas', '+'], ['@0:modülü', 'panelyaz', 'ad', 'lib/cuzdan'], ['@0:açıyorum', 'panelbas', 'tamam'], ['@0:bakiye', 'kod', C8.slice(0, -6)], ['@0:altta', 'ekle', C8.length - 6, ['', ...EX8].join('\n')], ['@1:benzersiz', 'panelbas', 'ayar/benzersiz'],
      ['@2:market', 'panelbas', 'kayit/market'], ['@2:harcama', 'kod', M81], ['@2:cüzdandan', 'fare', '8:cuzdan.harca'], ['@3:görev', 'panelbas', 'kayit/gorev'], ['@3:görev', 'kod', G81], ['@3:günlük', 'panelbas', 'kayit/gunluk'], ['@3:günlük', 'kod', D81], ...KOS('@3:çalıştırıyorum'), ['@4', 'fare', 'sohbet'],
    ]},
    // ---- 9. Ayarlar ----
    's9-dogru': {c: ['Artık fiyat değiştirmek için kod okumuyorsun. Tek dosya, dört satır!'], i: [KUT]},
    's9-yok': {c: ['Ayar dosyası daha yok. Ekle düğmesine bas, adını klasörüyle yaz, lib/ayarlar.'], i: IS('@0:ekle', '+')},
    's9-klasorsuz': {c: ['Ayar dosyası açıldı ama klasörü yok. Yeniden adlandır, başına klasörünü ekle.'], i: IS('@0:yeniden', 'adlandir')},
    's9-bosmodul': {c: ['Dosya hazır. İçini sil, tezgâha görevdeki dört ayarı koy.'], i: [['@0:görevdeki', 'fare', 'gorev']]},
    's9-benzersiz': {c: ['Ayar dosyası da bir modül. Onu seç ve Benzersiz kutusunu kapat, yoksa tek başına çalışıp hata verir.'], i: IS('@0:benzersiz', 'ayar/benzersiz')},
    's9-tirnak': {c: ['Ayarın adı tırnak içinde kalmış, olduğu gibi yazı sayılıyor. Tırnakları sil.'], i: ED('@0:tırnakları')},
    's9-hata': {c: ['Bir dosya ayarları bulamadı. Başında ayarları isteyen require satırı var mı, adlar aynı mı, bir bak.'], i: [['@0:başında', 'fare', '1:']]},
    's9-sayi': {c: ['Oyunun sayıları değişti. Ayarlar on, beş ve üç olmalı, büyük harfli adları da birebir tutmalı.'], i: IS('@0:ayarlar', 'kayit/lib/ayarlar')},
    's9-cuzdan': {c: ['Ayarlar hazır, ama cüzdan paranın adını hâlâ kendi biliyor. Üç yerde altın yazısının yerine ayardaki parayı koy.'], i: IS('@0:cüzdan', 'kayit/lib/cuzdan')},
    's9-gorev': {c: ['Cüzdan tamam. Görev scripti ödülü kendi yazıyor, on yerine ayardaki görev sayısını versin.'], i: IS('@0:görev', 'kayit/gorev')},
    's9-market': {c: ['Görev tamam. Marketteki beş yerine ayardaki ekmek fiyatını yaz, iki yerde de.'], i: IS('@0:marketteki', 'kayit/market')},
    's9-gunluk': {c: ['Geriye günlük kaldı. Üç yerine ayardaki günlük ödülü yaz.'], i: IS('@0:günlük', 'kayit/gunluk')},
    'k9-ekle': {c: ['Ekle düğmesine bas, adına lib/ayarlar yaz.'], i: IS('@0:ekle', '+')},
    'k9-yaz': {c: ['Hazır kodu sil. Bu dosyada yalnız tezgâh olacak, dört ayar da görevde yazıyor.'], i: [['@0:hazır', 'fare', 'panel:kayit/lib/ayarlar'], ['@0:görevde', 'fare', 'gorev']]},
    'k9-benzersiz': {c: ['Ayarlar seçiliyken Benzersiz kutusunu kapat.'], i: IS('@0:benzersiz', 'ayar/benzersiz')},
    'k9-cuzdan': {c: ['Cüzdan modülünün başına ayarları iste. Sonra üç yerdeki altın yazısını ayardaki parayla değiştir.'], i: IS('@0:cüzdan', 'kayit/lib/cuzdan')},
    'k9-market': {c: ['Marketin başına da ayarları iste, beş yerine ayardaki ekmek fiyatını yaz.'], i: IS('@0:marketin', 'kayit/market')},
    'k9-gorev': {c: ['Görev scriptinde aynısı, on yerine ayardaki görev ödülü.'], i: IS('@0:görev', 'kayit/gorev')},
    'k9-gunluk': {c: ['Günlük scriptinde aynısı, üç yerine ayardaki günlük ödül.'], i: IS('@0:günlük', 'kayit/gunluk')},
    's9-goster': {gosteri: true, kurulum: K9, panel: 'scripts/market', ortam: O9, c: [
      ['Ayar dosyasını açıyorum. Dört ayar, tek tezgâh. Benzersiz kapalı.', null, 0.2], ['Cüzdan, paranın adını artık oradan alıyor.', null, 0.2], ['Market, görev ve günlük de sayılarını oradan okuyor.', null, 0.2], 'Çalıştırıyorum.', ['Oyun aynı, ama ayarlar tek yerde!', null, 0.3],
    ], i: [
      ['@0:ayar', 'panelbas', '+'], ['@0:ayar', 'panelyaz', 'ad', 'lib/ayarlar'], ['@0:açıyorum', 'panelbas', 'tamam'], ['@0:dört', 'kod', AYAR], ['@0:benzersiz', 'panelbas', 'ayar/benzersiz'], ['@1:cüzdan', 'panelbas', 'kayit/lib/cuzdan'], ['@1:paranın', 'kod', C9], ['@1:oradan', 'fare', '5:ayar.PARA'],
      ['@2:market', 'panelbas', 'kayit/market'], ['@2:market', 'kod', M9], ['@2:görev', 'panelbas', 'kayit/gorev'], ['@2:görev', 'kod', G9], ['@2:günlük', 'panelbas', 'kayit/gunluk'], ['@2:günlük', 'kod', D9], ...KOS('@3:çalıştırıyorum'), ['@4', 'fare', 'sohbet'],
    ]},
    's10-dogru': {c: ['Kendi oyununda da ortak kod tek yerde. Bir daha aynı hatayı üç kez düzeltmeyeceksin!']},
  },
  dene: {
    1: [
      ['k1-calistir', [IPU]], ['k-panel', [KAPAT, IPU]], ['s1-parantez', [AC, KAY(LC), kod(T1('bakiye: bakiye(),', 'harca: harca()')), KD]], ['s1-exports', [kod(T1('bakiye: bakiye,', 'harca: harca').map((x) => x.replace('module.', ''))), KD]], ['s1-s', [kod(T1('bakiye: bakiye,', 'harca: harca').map((x) => x.replace('exports', 'export'))), KD]],
      ['s1-yazim', [kod(T1('bakiye: bakiye', 'harca: harca')), KD]], ['s1-bakiye', [kod(T1('harca: harca')), KD]], ['s1-harca', [kod(T1('bakiye: bakiye')), KD]], ['s1-ad', [kod(T1('para: bakiye,', 'al: harca')), KD]], ['s1-calistir', [kod(C1), KD]], ['k1-market', [IPU]],
      ['s1-hata', [BAS, KAY('market'), CAL]], ['k1-yaz', [IPU]], ['s1-modul', [KAY(LC), kod(T1('harca: harca')), CAL]], ['k1-iki', [IPU]], ['s1-calistir', [kod([...C0, '', 'exports.bakiye = bakiye;', 'exports.harca = harca;']), KAY('market'), CAL]], ['s1-son', [KAPAT, ['sohbet', REL('market')]]], ['s1-dogru', b('f6')],
    ],
    2: [
      ['k2-oku', [IPU]], ['k-panel', [KAPAT, IPU]], ['s2-hata', [AC, CAL]], ['k2-market', [IPU]], ['k2-ters', [kod(M1('var cuzdan = require("lib\\\\cuzdan");')), IPU]], ['k2-harf', [kod(M1('var cuzdan = require("lib/Cuzdan");')), IPU]], ['s2-topla', [kod(M1()), CAL]], ['k2-gorev', [IPU]],
      ['s2-klasor', [KAY('gorev'), kod(G2('var cuzdan = require("cuzdan");')), KD]], ['s2-gorev', [kod(G2('var cuzdan = require("lib/Cuzdan");')), KD]], ['s2-calistir', [kod(G2(REQ)), KD]], ['k2-calistir', [IPU]], ['s2-dokunma', [kod(G2(REQ).map((x) => x.replace('10', '20'))), KD]],
      ['s2-ad', [kod(G2('var cuzdan = require("cuzdan");')), KAY('market'), kod(M2), KAY(LC), ['bas', 'adlandir'], ['yaz', 'ad', 'cuzdan'], ['bas', 'tamam']]], ['s2-dogru', [BAS, KAY('market'), kod(M1('var cuzdan = require("./lib/cuzdan");')), CAL, KAY('gorev'), kod(G2(REQ)), CAL]],
    ],
    3: [
      ['k3-pencere', [IPU]], ['k-panel', [KAPAT, IPU]], ['s3-hata', [AC, CAL]], ['k3-sec', [['bas', 'kutuphane'], IPU]], ['s3-ortakta', [['bas', 'pencere/kapat'], KAY('ortak'), CAL]], ['s3-ters', [['bas', 'kutuphane'], ['sec', 'kutuphane+', 'kapi'], ['bas', 'pencere/kapat'], KD]],
      ['s3-require', [BAS, KAY('ortak'), kod([...ORTAK, '', ...EX('bilgi', 'uyari')]), KAY('kapi'), kod(['var o = require("ortak"),', '    bilgi = o.bilgi,', '    uyari = o.uyari;', '', ...KAPI3]), KD]], ['s3-kopya', [kod([...ORTAK, '', ...KAPI3]), KD]], ['s3-ortak', [BAS, KAY('kapi'), ['bas', 'kutuphane'], ['sec', 'kutuphane+', 'ortak'], ['bas', 'pencere/kapat'], KAY('ortak'), kod(ORTAK.map((x) => x.replace('function bilgi', 'function  bilgi'))), KD]],
      ['s3-calistir', [kod(ORTAK), KD]], ['k3-calistir', [IPU]], ['s3-dogru', [KAY('kapi'), CAL]],
    ],
    4: [['s4-ayni', 0], ['s4-guvenli', 2], ['s4-disk', 3], ['s4-dogru', 1]],
    5: [
      ['k5-yaz', [IPU]], ['k-panel', [KAPAT, IPU]], ['s5-basla', [AC, CAL]], ['s5-market', [kod(M5.map((x) => x.replace('cuzdan.yazi(c.getSubject())', 'cuzdan.bakiye(c.getSubject()) + " gümüş"'))), KD]], ['s5-bosluk', [kod(M5), KAY(LC), kod(C5('"gümüş"')), KD]], ['s8-modul', [CAL]],
      ['s5-dene', [BAS, KAY(LC), kod(C5('" gümüş"')), KD]], ['k5-dene', [IPU]], ['s5-eski', [KAY('market'), CAL]], ['k5-kapat', [IPU]], ['k5-komut', [KAPAT, IPU]], ['s5-modul', [['sohbet', REL(LC)]]], ['s5-calistir', [['sohbet', REL('market')]]], ['k5-son', [IPU]], ['s5-dogru', b('f6')],
    ],
    6: [
      ['k6-dolap', [IPU]], ['k-panel', [KAPAT, IPU]], ['s6-ortak', [AC, KAY('sepet'), CAL]], ['k6-kimlik', [KAY('lib/sepet'), kod(['var sepetler = {};', ...S0.slice(1)]), IPU]], ['k6-bos', [kod(['var sepetler = {};', '', ...F('kutu(p)', 'var id = p.getUniqueId();', '', 'return sepetler[id];'), ...S0.slice(1)]), IPU]], ['s6-hata', [kod(S1(F('kutu(p)', 'return sepetler[p.getUniqueId()];'))), KD]],
      ['k6-ekle', [kod(['var sepetler = {};', '', ...KUTU6(), ...S0.slice(1)]), IPU]], ['k6-listele', [kod(SEPET(['var sepetler = {},', '    urunler = [];', '', ...KUTU6()], ['kutu(p).push(ad);'], ['return urunler.join(", ");'])), IPU]], ['s6-kullan', [kod(SEPET(['var sepetler = {},', '    urunler = [];', '', ...KUTU6()], ['urunler.push(ad);'], ['return urunler.join(", ");'])), KD]],
      ['s6-tirnak', [kod(S1(F('kutu(p)', 'var id = p.getUniqueId();', '', 'if (!sepetler["id"]) sepetler["id"] = [];', '', 'return sepetler["id"];'))), KD]], ['s6-parantez', [kod(S1(KUTU6('p.getUniqueId'))), KD]], ['s6-birik', [kod(S1(KUTU6(undefined, 'sepetler[id] = [];'))), KD]],
      ['s6-son', [kod(SEPET(['var urunler = [],', '    sahip = "";'], ['if (sahip !== p.getUniqueId()) urunler = [];', '', 'sahip = p.getUniqueId();', 'urunler.push(ad);'], ['return urunler.join(", ");'])), KD]], ['k-kaydet', [kod(S1()), IPU]], ['s6-dogru', [KD]],
    ],
    7: [
      ['k7-calistir', [IPU]], ['k-panel', [KAPAT, IPU]], ['s7-hata', [AC, CAL]], ['k7-sil', [IPU]], ['s7-cuzdansiz', [KAY(LG), kod(L7([], 'yaz(p, olay)', 'cuzdan.bakiye(p)')), KD]], ['k7-al', [IPU]], ['k7-yaz', [kod(L7([], 'yaz(p, olay, kalan)', 'cuzdan.bakiye(p)')), IPU]], ['s7-undefined', [kod(L71), KD]], ['k7-ver', [IPU]],
      ['s7-bag', [kod(L7([], 'yaz(p, olay)', 'cuzdan.bakiye(p)', [REQ, ''])), KD]], ['s7-sira', [BAS, KAY('market'), kod(['var gunluk = require("lib/gunluk");', ...M1()]), KD]],
      ['s7-erken', [BAS, KAY(LG), kod(L71), KAY(LC), kod(C7().filter((x) => !/add\("altin/.test(x)).map((x) => x.replace(VER7, VER7 + '\n    p.getStates().add("altin", -tutar);'))), KD]], ['s7-satir', [kod(C7('')), KD]], ['s7-bicim', [kod(C7(VER7.replace('harcadı: ', 'harcama '))), KD]],
      ['s7-cuzdan', [kod([...C7().slice(2).map((x) => x.replace(VER7, 'mappet.getLogger().info(p.getName() + " harcadı: " + tutar + ", kalan: " + bakiye(p));'))]), KD]], ['k-kaydet', [kod(C7()), IPU]], ['s7-dogru', [KD]],
    ],
    8: [
      ['k8-ekle', [IPU]], ['k-panel', [KAPAT, IPU]], ['s8-yok', [AC, CAL]], ['s8-klasorsuz', YENI('cuzdan')], ['k8-ad', [IPU]], ['s8-bosmodul', [BAS, ...YENI(LC)]], ['k8-bakiye', [IPU]], ['k8-harca', [kod(BAK()), IPU]], ['k8-ver', [kod([...BAK(), '', ...HARCA()]), IPU]], ['k8-tezgah', [kod(C8.slice(0, -6)), IPU]],
      ['s8-benzersiz', [kod(C8), KD]], ['k8-benzersiz', [IPU]], ['s8-icinde', [['bas', 'ayar/benzersiz'], kod([...BAK(), '', ...HARCA(), '', ...EX8]), KAY('gorev'), kod(G81), KD]], ['s8-gorev', [kod(G80), KAY(LC), kod(C8), KD]], ['k8-market', [IPU]], ['s8-modul', [CAL]],
      ['s8-market', [KAY('gorev'), kod(G81), KD]], ['s8-ver', [kod(G8(R8, 'cuzdan.ver(p, 1);')), KD]], ['s8-hata', [kod(G81.slice(3)), CAL]], ['s8-satis', [kod(G81), KAY('market'), kod(M8(R8, 0, '!cuzdan.harca(p, 5)', undefined, ['cuzdan.harca(p, 5);'])), KD]],
      ['k8-gorev', [KAY('gorev'), kod(G80), IPU]], ['s8-gunluk', [kod(G81), KAY('market'), kod(M81), KD]], ['k8-gunluk', [IPU]], ['s8-harca', [KAY(LC), kod([...BAK(), '', ...HARCA(undefined, []), '', ...VER(), '', ...EX8]), KD]], ['s8-altin', [kod(C8), KAY('gunluk'), kod(D8(R8, 'cuzdan.ver(p, 3);\n    p.getStates().setNumber("altin", cuzdan.bakiye(p));')), KD]], ['s8-gun', [kod(D8(R8, 'cuzdan.ver(p, 5);')), KD]],
      ['k8-kopya', [kod([...BAK(), '', REQ, '', ...D81.slice(3)]), IPU]], ['k-kaydet', [kod(D81), IPU]], ['s8-dogru', [KD]],
    ],
    9: [
      ['k9-ekle', [IPU]], ['k-panel', [KAPAT, IPU]], ['s9-yok', [AC, CAL]], ['s9-klasorsuz', YENI('ayarlar')], ['s9-bosmodul', [BAS, ...YENI(LA)]], ['k9-yaz', [IPU]], ['s9-benzersiz', [kod(AYAR), KD]], ['k9-benzersiz', [IPU]], ['s9-cuzdan', [['bas', 'ayar/benzersiz'], KD]], ['k9-cuzdan', [IPU]],
      ['s9-hata', [KAY(LC), kod(C9.slice(2)), KD]], ['s9-tirnak', [kod(C9.map((x) => x.replace('ayar.PARA', '"ayar.PARA"'))), KD]], ['s9-gorev', [kod(C9), KD]], ['k9-market', [IPU]], ['s9-market', [KAY('gorev'), kod(G9), KD]], ['k9-gorev', [KAY('gorev'), kod(G81), KAY('market'), kod(M9), IPU]], ['s9-gunluk', [KAY('gorev'), kod(G9), KD]], ['k9-gunluk', [IPU]],
      ['s9-sayi', [KAY(LA), kod(AYAR.map((x) => x.replace('10', '20'))), KD]], ['k-kaydet', [kod(AYAR), KAY('gunluk'), kod(D9), IPU]], ['s9-dogru', [KD]],
    ],
  },
}));
