// 45. ders: görev zinciri. Diyalogdan görev, zincir, veren ve alan, koddan görev sorma, kalıcı unvan. Biçim: ../OKU.md (panel adımları)
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
// ---- Kayıtlar (dersin kurulumlarıyla aynı parçalar) ----
const KILIC = {0: {id: 'stone_sword', ad: '', lore: []}};
const KISI = (kilik, ad, diyalog) => ({durumlar: {default: {morph: `{Name:"blockbuster.fred",Skin:"b.a:fred/skins/${kilik}.png"}`, yenilmez: true, bak: true, baslatma: [{tur: 'script', satirici: true, kod: `c.getSubject().setName("${ad}");`}], etkilesim: [{tur: 'dialogue', ad: diyalog}]}}});
/** Bir söz ve iki yanıt; alt: birinci yanıtın altındaki düğüm */
const KONUS = (soz, y1, y2, alt, okundu) => ({ana: 1, dugum: [{no: 1, tur: 'tepki', x: 190, y: 10, metin: soz, ...(okundu ? {okundu} : {})}, {no: 2, tur: 'yanit', x: 20, y: 110, metin: y1}, {no: 3, tur: 'yanit', x: 360, y: 110, metin: y2}, ...(alt ? [{no: 4, x: 20, y: 220, ...alt}] : [])], bag: [[1, 2], [1, 3], ...(alt ? [[2, 4]] : [])]});
const GOR = (gorev) => ({tur: 'gorev', gorev, atla: false}), ZIN = (zincir, kisi) => ({tur: 'zincir', zincir, kisi}), HALKALAR = (...l) => ({dugum: l.map(([gorev, veren, alan], i) => ({no: i + 1, tur: 'halka', gorev, veren, alan, x: 40, y: 20 + i * 110})), bag: l.slice(1).map((_, i) => [i + 1, i + 2])});
const OKUDU = (id, mesaj) => ({tur: 'durum', mesaj, kosul: {kip: 'kosul', ifade: '', bloklar: [{tur: 'dialogue', degil: false, veya: false, id, isaret: '', hedef: 'subject'}]}});
const MUH = (alt) => KONUS('Hoş geldin ${player_name}. Köyün derdi bitmiyor.', 'Yapabileceğim bir iş var mı?', 'Kolay gelsin.', alt), BEK = (alt) => KONUS('Dur! Kim gönderdi seni?', 'Muhtar gönderdi.', 'Yanlış geldim.', alt, true);
const KORU = {baslik: '§6Köyün Koruyucusu', oyku: 'Gece köye zombiler iniyor. Üçünü durdur.', hedefler: [{tur: 'oldur', varlik: 'minecraft:zombie', n: 3}], oduller: [{id: 'emerald', n: 3}]};
const KEMIK = {baslik: '§6Köpeğin Payı', oyku: 'Muhtarın köpeği aç. Ona dört kemik getir.', hedefler: [{tur: 'topla', esya: {id: 'bone', n: 4}}], oduller: [{id: 'bread', n: 5}]};
const HABER = {baslik: '§6Bekçiye Haber', oyku: 'Bekçiye git, seni tanısın.', hedefler: [OKUDU('bekci', 'Bekçiyle konuş')], oduller: [{id: 'compass', n: 1}]};
const MUHTAR = {muhtar: KISI('muhtar', '§6Muhtar', 'muhtar')}, IKI = {...MUHTAR, bekci: KISI('muhafiz', '§7Bekçi', 'bekci')}, YER1 = [{npc: 'muhtar', x: -1.5, z: 6.5}], YER2 = [...YER1, {npc: 'bekci', x: 3.5, z: 6.5}];
const H1 = ['koruyucu', 'muhtar', 'muhtar'], H2 = ['kemik', 'muhtar', 'muhtar'], H3 = ['haber', 'muhtar', 'bekci'];
const G1 = {items: KILIC, npcs: MUHTAR, canlilar: YER1, dialogues: {muhtar: MUH()}, quests: {koruyucu: KORU}};
const G2 = {items: KILIC, npcs: MUHTAR, canlilar: YER1, dialogues: {muhtar: MUH(ZIN('koy', 'muhtar'))}, quests: {koruyucu: KORU, kemik: KEMIK}, chains: {koy: HALKALAR(H1)}};
const G3 = {items: KILIC, npcs: IKI, canlilar: YER2, dialogues: {muhtar: MUH(ZIN('koy', 'muhtar')), bekci: BEK()}, quests: {koruyucu: KORU, kemik: KEMIK, haber: HABER}, chains: {koy: HALKALAR(H1, H2)}};
const F = (...s) => ['function main(c)', '{', ...s.map((x) => (x ? '    ' + x : x)), '}'], P1 = 'var p = c.getSubject();';
const G6 = {...G3, dialogues: {muhtar: MUH(ZIN('koy', 'muhtar')), bekci: BEK(ZIN('koy', 'bekci'))}, chains: {koy: HALKALAR(H1, H2, H3)}, scripts: {karsila: F(P1, '').join('\n')}, settings: {player_login: [{tur: 'script', ad: 'karsila', fonksiyon: ''}]}};
// ---- Kapı scripti ----
const Q = 'var gorevler = p.getQuests();', DAL = (soru, ...is) => [soru, '{', ...is.map((x) => '    ' + x), '}'], SOYLE = (s) => `p.sendActionBar("${s}");`;
const AC5 = 'c.getServer().getStates().setNumber("kapi_acik", 1);', DEFTER = 'if (p.getStates().getNumber("quests.koruyucu") > 0)', YOKSA = 'else if (!gorevler.has("koruyucu"))', TAMSA = 'else if (gorevler.isComplete("koruyucu"))';
const D1 = DAL(DEFTER, AC5, SOYLE('§aGeç, Koruyucu.')), D2 = DAL(YOKSA, SOYLE('§eÖnce muhtarla konuş.')), D3 = DAL(TAMSA, SOYLE('§eGörevini muhtara teslim et.')), D4 = DAL('else', SOYLE('§7Görevin sürüyor.'));
const NOT = ['// 1. Görevi teslim etmiş mi? Kapıyı aç', '// 2. Görev elinde değil', '// 3. Elinde ve hedefleri tamam', '// 4. Elinde ama sürüyor'], KAPI = (...l) => F(P1, Q, '', ...l.flat()), K5 = KAPI(D1, D2, D3, D4), K0 = KAPI(NOT, '');
const BOLGE = (ad, script, z) => ({id: 'region', ad, x: 0, y: 64, z, gecilir: true, varlik: false, etkin: {kip: 'kosul', bloklar: [], ifade: ''}, gecikme: 0, siklik: 3, giris: [{tur: 'script', ad: script, fonksiyon: ''}], cikis: [], tik: [], durumYaz: false, durum: '', hedef: 'subject', eklemeli: true, birKez: false, sekiller: [{tur: 'box', x: 0, y: 1, z: 0, bx: 1.5, by: 2, bz: 1.2}]});
const G5 = (kod) => ({items: KILIC, npcs: MUHTAR, canlilar: [{npc: 'muhtar', x: -3.5, z: 1.5}], dialogues: {muhtar: MUH(GOR('koruyucu'))}, quests: {koruyucu: KORU}, scripts: {kapi: kod.join('\n')}, blocks: [{id: 'emitter', ad: 'Yayıcı', x: 1, y: 65, z: 6, kosul: {kip: 'ifade', bloklar: [], ifade: 'state("kapi_acik", "~") == 1'}, yaricap: 0, siklik: 5, kapat: false}, BOLGE('Kapı önü', 'kapi', 4)]});
// ---- Karşılama scripti ----
const OKU6 = 'var unvan = p.getStates().getString("unvan");', DUR6 = 'if (!unvan) return;', DE6 = 'c.send("§6" + unvan + " §f" + p.getName() + " §7köye döndü.");', K6 = (oku = OKU6, dur = DUR6, de = DE6) => F(P1, oku, '', dur, '', de);
// ---- Dünyalar ----
const M = {dunya: 'meydan', kip: 0, konum: [0.5, 1.5]}, KON = ['npc', 'vur', 'canavar', 'gunluk', 'sohbet'];
/** Kale: tools/site/bootcamp/dunyalar.py içindekiyle aynı bloklar */
const D = (ad, x1, y1, z1, x2, y2, z2) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([ad, x, y, z]); return l; };
const KALE = [...D('stonebrick', -6, 64, 6, 6, 67, 6).filter(([, x, y]) => !(x === 0 && y < 66 || x === 1 && (y === 65 || y === 66))), ...[-6, -4, -2, 0, 2, 4, 6].map((x) => ['stonebrick', x, 68, 6]), ['iron_door', 0, 64, 6], ['iron_door', 0, 65, 6], ['redstone_lamp', 1, 66, 6],
  ...[-3, 3].flatMap((x) => D('stonebrick', x, 64, 7, x, 66, 11)), ...D('stonebrick', -3, 64, 12, 3, 66, 12), ...D('planks', -3, 67, 7, 3, 67, 11), ['gold_block', -1, 64, 11], ['diamond_block', 0, 64, 11], ['gold_block', 1, 64, 11], ['glowstone', 0, 65, 11], ['glowstone', -2, 66, 8], ['glowstone', 2, 66, 8]];
const O5 = {kontrol: ['yuru', 'npc', 'vur', 'canavar'], kip: 0, konum: [1, -1.5], bloklar: KALE, defterGoster: true, varliklar: [], yerler: [['Kapıya yürü', 0.5, 4], ['Geri çekil', 1, -1.5]]};
// Gösterilerdeki canavarların canı az: her biri bir vuruşta düşer
const YAKIN = (tur, ...l) => l.map(([x, z]) => [tur, x, z, {can: 7}]), OI = {...M, kontrol: ['npc', 'vur', 'gunluk'], varliklar: YAKIN('skeleton', [-0.6, 4.4], [1.9, 4.6])}, OZ = {...OI, varliklar: YAKIN('zombie', [-1.2, 4.4], [0.6, 4.8], [2.3, 4.4])};
const OK3 = {...M, kontrol: ['npc', 'gunluk', 'sohbet'], varliklar: [], defter: {'quests.iskelet_avi': 1}}, O3 = {...OK3, defter: {'quests.koruyucu': 1, 'quests.kemik': 1}};
const ARKA = {x: 0.5, z: -2.4, yon: -8, egim: 8}, ORTA = {x: 0.8, z: -2.4, yon: 0, egim: 8}, KAPIDA = {x: 0.9, z: -0.6, yon: 2, egim: 3};
// ---- Örnek: demirci ile çoban ----
const DEM = (alt) => KONUS('Hoş geldin ${player_name}. Ocağım soğuk, işim çok.', 'Yardım edeyim mi?', 'Kolay gelsin.', alt), COB = (alt) => KONUS('Buyur, kimi aradın?', 'Demirci yolladı.', 'Hiç, geziyorum.', alt, true);
const ISK = {baslik: '§fİskelet Avı', oyku: 'Madende iki iskelet var. Onları yen.', hedefler: [{tur: 'oldur', varlik: 'minecraft:skeleton', n: 2}], oduller: [{id: 'bread', n: 3}]}, ODUN = {baslik: '§6Ocağa Odun', oyku: 'Ocak sönmesin. Dört kütük getir.', hedefler: [{tur: 'topla', esya: {id: 'log', n: 4}}], oduller: [{id: 'iron_sword', n: 1}]};
const NAL = {baslik: '§7Çobana Nal', oyku: 'Bu nalı çobana götür.', hedefler: [OKUDU('coban', 'Çobanla konuş')], oduller: [{id: 'emerald', n: 2}]};
const DN = {demirci: KISI('demirci', '§6Demirci', 'demirci')}, DC = {...DN, coban: KISI('koylu', '§aÇoban', 'coban')}, DY = [{npc: 'demirci', x: -1.5, z: 6.5}], DCY = [...DY, {npc: 'coban', x: 3.5, z: 6.5}];
const I1 = ['iskelet_avi', 'demirci', 'demirci'], I2 = ['nal', 'demirci', 'coban'];
const E1 = {items: KILIC, npcs: DN, canlilar: DY, dialogues: {demirci: DEM()}, quests: {iskelet_avi: ISK}}, E2 = {...E1, dialogues: {demirci: DEM(ZIN('ocak', 'demirci'))}, quests: {iskelet_avi: ISK, odun_getir: ODUN}, chains: {ocak: HALKALAR(I1)}};
const E3 = {items: KILIC, npcs: DC, canlilar: DCY, dialogues: {demirci: DEM(ZIN('ocak', 'demirci')), coban: COB()}, quests: {iskelet_avi: ISK, nal: NAL}, chains: {ocak: HALKALAR(I1)}};
const TUZAK = F(P1, 'var g = p.getQuests();', '', ...DAL('if (g.has("iskelet_avi"))', SOYLE('§7Avın sürüyor.')), ...DAL('else', SOYLE('§eDemirciye uğra.'))), E5 = {...E1, dialogues: {demirci: DEM(GOR('iskelet_avi'))}, scripts: {ocak: TUZAK.join('\n')}, blocks: [BOLGE('Ocak önü', 'ocak', 5)]};
const E6 = {...E3, dialogues: {...E3.dialogues, coban: COB(ZIN('ocak', 'coban'))}, chains: {ocak: HALKALAR(I1, I2)}, scripts: {selam: F(P1, '').join('\n')}, settings: {player_login: [{tur: 'script', ad: 'selam', fonksiyon: ''}]}};
// ---- Tahta ----
const KOY2 = KOY3.slice(1), KIM = (tur, x, z, o) => ({tur, x, z, yon: 180, ...o}), BASTA = (o) => KIM('villager', -1.8, 6.4, {ad: 'Muhtar', ...o}), SEN = (o) => KIM('player', 0.8, 5, {ad: 'Sen', yon: 40, ...o});
/** Düğüm: üstündeki kutudan inen ok ve renkli levha. mavi söz, yeşil yanıt, sarı görev */
const DUG = (x, kat, yazi, r, an, son) => ({t: 'etiket', x, y: kat ? 80 + kat * 200 : 190, yer: 'alt', uzak: kat ? 110 : 0, punto: 56, yazi, r, an, ...(son ? {son} : {})});
// ---- Kurulumun JSON yazısındaki yerler. BAG: bağlar listesi, ZB: köyün zinciri, BD: bekçinin diyaloğu ----
const BAG = '"bag":\\[[^"]*', ZB = '"chains":.*' + BAG, BD = '"bekci":\\{"ana"(?:(?!"quests":).)*', BZ = BD + '"tur":"zincir"', BITTI6 = '"bitti":\\[\\{"tur":"state"[^}]*';
// ---- Kısa yollar ----
const KAPAT = ['bas', 'kapat'], AC = ['bas', 'panelAc'], IPU = ['ipucu'], BAS = ['bas', 'bastan'], SEL = ['sohbet', 'selam'], BIT = ['bas', 'bitti'], B = (...l) => l.map((x) => ['bas', x]), yaz = (y, m) => ['yaz', y, m], sec = (y, m) => ['sec', y, m];
/** Paneldeki bir düğmeyi ya da kutuyu gösterir */
const GO = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], PA = (z) => [[z, 'fare', 'panel:panelAc']];
// Deneme işleri: E düğüm ekler, O ok çeker, HAL zincire kutu ekler
const E = (ust, tur) => B(`dugum/${ust}`, 'dugum+', `dugumtur/${tur}`), O = (a, b) => B(`cikis/${a}`, `dugum/${b}`), HAL = (gorev, veren, alan) => [...B('dugum+', 'dugumtur/halka'), ...(gorev ? [sec('alan/gorev', gorev)] : []), ...(veren ? [yaz('alan/veren', veren)] : []), ...(alan ? [yaz('alan/alan', alan)] : [])];
const KG = [...E(2, 'gorev'), sec('alan/gorev', 'koruyucu')], K2 = HAL('kemik', 'muhtar', 'muhtar'), K3 = [...HAL('haber', 'muhtar', 'bekci'), ...O(2, 3)], BKD = [...B('bolum/dialogues', 'kayit/bekci'), ...E(2, 'zincir')], KO3 = B('bolum/chains', 'kayit/koy', 'dugum/3');
const BD6 = (deger, hedef = 'subject', anahtar = 'unvan', yer = 'alan/bitti') => [...B(yer, 'blok+', 'tur/state'), yaz('alan/anahtar', anahtar), yaz('alan/deger', deger), sec('alan/hedef', hedef), BIT], UNV = 'Köyün Koruyucusu', KS = B('bolum/scripts', 'kayit/karsila'), kod = (...l) => ['kod', l.flat()];
const SONRA = {kod: '^$'}, KONUSTU = {yapti: '^npc:konus:muhtar$'};

export default ders({
  slug: 'gorev-zinciri', no: 45, seviye: 'orta', baslik: 'Görev zinciri',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 2, kurulum: {...G2, chains: {koy: HALKALAR(H1, H2)}}, ortam: OZ, duzen: 'oyun', on: 1, art: 0.9, c: [
      ['Köyde iş arıyorum. Muhtara soralım. Bak, hemen bir görev verdi.', null, 0.4],
      ['Üç zombi, üç vuruş!', null, 0.5],
      ['Muhtara dönüp görevi teslim ediyorum.', null, 0.3],
      ['Zümrütler geldi, üstelik sıradaki iş açıldı!', null, 0.6],
    ], i: [['@0', 'kamera', ARKA, 1], ['@0:muhtara', 'panelbas', 'npc/muhtar'], ['@0:bak', 'panelbas', 'yanit/0'], ['@0:verdi', 'panelbas', 'gorev/koruyucu'], ['@1-12', 'panelbas', 'konusma/kapat'], ['@1:üç', 'panelbas', 'vur'], ['@1:üç#2', 'panelbas', 'vur'], ['@1:vuruş', 'panelbas', 'vur'], ['@2-4', 'panelbas', 'npc/muhtar'], ['@2:görevi', 'panelbas', 'yanit/0'], ['@2:ediyorum', 'panelbas', 'gorev/koruyucu'], ['@3:zümrütler', 'kutla', 'oyun'], ['@3:sıradaki', 'fare', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 5, kurulum: G5(K5), ortam: {...O5, defter: {'quests.koruyucu': 1}}, duzen: 'oyun', on: 0.3, art: 1.2, c: [
      ['Kalenin kapısı da görevimi biliyor. Yaklaşıyorum ve bana açılıyor!', null, 0.8],
    ], i: [['@0', 'kamera', KAPIDA, 0.8], ['@0:yaklaşıyorum', 'panelbas', 'yer/0'], ['@0:açılıyor', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: G1, ortam: OZ, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste görevi kendine komutla verdin. Oyuncun ise komut yazmaz, gider muhtarla konuşur.',
      'Bugün görevi ona muhtar verecek. İşleri sıraya dizeceğiz, birini bekçi teslim alacak. Kapı görevi soracak, sonda da bir unvan var.',
    ], perde: {gorsel: GIRIS(45, 'Orta', 'Görev zinciri', [['Görevi muhtar versin', '@1:muhtar'], ['Görevleri sıraya dizmek', '@1:sıraya'], ['Biri verir, öteki alır', '@1:bekçi'], ['Kapı görevi sorsun', '@1:kapı'], ['Kalıcı unvan', '@1:unvan']])}},
    {ad: 'kart', kisim: 'anlat', bolum: 'Görev muhtardan', gosteri: true, adim: 1, kurulum: G1, ortam: OZ, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Diyalogda Görev adında bir kutu türü var. Konuşma oraya gelince oyuncu bir görev kartı görür.',
      'Kartın altı kendiliğinden değişir. Görevi almadıysa Kabul et yazar, sürüyorsa sayılar, bittiyse Tamamla.',
      'Bu kutuyu yanıtın altına bağla. İlk söze bağlarsan kart hemen açılır, yanıtlar hiç görünmez.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 860, h: 880, ad: 'Meydan', gir: 4, gizle: '@2-4', bak: [[0, -0.3, 1.6, 0, 6]], canlilar: [...KOY2, BASTA({salla: ['@0:konuşma', '@1:tamamla']}), SEN({unlem: '@0:görev#2', salla: ['@1:kabul', '@1:tamamla']})]},
      {t: 'buyuk', x: 1030, w: 790, y: 330, yazi: 'Görev kutusu', punto: 110, r: 'sari', an: 8, alt: 'diyalogda yeni bir tür', altAn: '@0:kutu', son: '@0:görev#2-4'},
      {t: 'kagit', x: 1030, y: 110, w: 790, baslik: 'Köyün Koruyucusu', gir: '@0:görev#2', goster: '@0:görev#2', gizle: '@2-4', isler: [['Üç zombiyi yen', '@0:kartı'], ['Ödül: 3 zümrüt', '@0:görür']]},
      {t: 'buyuk', x: 1030, w: 790, y: 660, yazi: 'Kabul et', punto: 130, r: 'yesil', an: '@1:kabul', son: '@1:sürüyorsa-4'}, {t: 'buyuk', x: 1030, w: 790, y: 660, yazi: '1 / 3', punto: 130, r: 'sari', an: '@1:sürüyorsa', son: '@1:bittiyse-4'}, {t: 'buyuk', x: 1030, w: 790, y: 660, yazi: 'Tamamla', punto: 130, r: 'yesil', an: '@1:bittiyse', son: '@2-4'},
      DUG(960, 0, 'Hoş geldin.', 'mavi', '@2-2'), {t: 'buyuk', y: 800, yazi: 'Yanıtın altına', punto: 90, r: 'yesil', an: '@2:altına', son: '@2:ilk-4'}, DUG(600, 1, 'Bir iş var mı?', 'yesil', '@2-2', '@2:yanıtlar'), DUG(1320, 1, 'Kolay gelsin.', 'yesil', '@2-2', '@2:yanıtlar'), DUG(600, 2, 'Görev', 'sari', '@2:altına', '@2:ilk-4'), DUG(960, 1, 'Görev', 'pembe', '@2:söze'), {t: 'buyuk', y: 760, yazi: 'Yanıtlar kayboldu', punto: 90, r: 'pembe', an: '@2:yanıtlar'},
    ]}},
    {ad: 'canli1', kisim: 'anlat', gosteri: true, adim: 1, kurulum: E1, panel: 'dialogues/demirci', ortam: OI, duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['Demircinin de bir işi var. Yanıtın altına Görev kutusu ekliyorum, içinden iskelet avını seçiyorum.', null, 0.2],
      ['Kutu daha boşta duruyor. Yanıtın altındaki yuvarlağa, sonra kutuya basıyorum. Çizgi çıktı!', null, 0.2],
      ['Kapatıp konuşuyorum. Yardım edeyim mi? Kartım geldi, kabul ediyorum.', null, 0.3],
      ['İki iskelet, iki vuruş!', null, 0.5],
      ['Demirciye döndüm, düğme artık Tamamla oldu. Ekmekler benim!', null, 0.6],
    ], i: [
      ['@0:yanıtın', 'panelbas', 'dugum/2'], ['@0:altına', 'panelbas', 'dugum+'], ['@0:ekliyorum', 'panelbas', 'dugumtur/gorev'], ['@0:avını', 'panelsec', 'alan/gorev', 'iskelet_avi'], ['@1:yuvarlağa', 'panelbas', 'cikis/2'], ['@1:kutuya', 'panelbas', 'dugum/4'],
      ['@2:kapatıp', 'panelkapat'], ['@2:kapatıp', 'kamera', ARKA, 1], ['@2:konuşuyorum', 'panelbas', 'npc/demirci'], ['@2:yardım', 'panelbas', 'yanit/0'], ['@2:kabul', 'panelbas', 'gorev/iskelet_avi'],
      ['@3-12', 'panelbas', 'konusma/kapat'], ['@3:iki', 'panelbas', 'vur'], ['@3:vuruş', 'panelbas', 'vur'], ['@4:demirciye', 'panelbas', 'npc/demirci'], ['@4:düğme', 'panelbas', 'yanit/0'], ['@4:tamamla', 'panelbas', 'gorev/iskelet_avi'], ['@4:ekmekler', 'kutla', 'oyun'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Oyuncu iş var mı diye sorunca koruyucu görevi çıksın.',
      'Sonra paneli kapat, muhtarla konuş ve görevi kabul et.',
    ], i: [['@0:sorunca', 'fare', 'panel:dugum/2'], ['@0:sorunca', 'isaret', 'panel:dugum/2'], ['@1:paneli', 'fare', 'panel:kapat']]},
    // ---- 2: zincir ----
    {ad: 'zincir', kisim: 'anlat', bolum: 'İki halka', gosteri: true, adim: 2, kurulum: G2, ortam: OZ, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Muhtarın ikinci bir işi daha var, ama sırası gelmeden görünmesin. Görev zinciri bunun için.',
      'Domino taşları gibi düşün. Öndeki devrilmeden arkadaki kıpırdamaz.',
      'Her kutu bir görev, ok da bu bitince şu demek. Üstüne ok gelmeyen kutu ilk görev olur.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 860, h: 880, ad: 'Domino', gir: 4, bak: [[0, 0.5, -1, 0, 14]], canlilar: [...KOY2, BASTA({x: -1.5, z: 8, unlem: '@0:ikinci', salla: ['@1:öndeki', '@2:kutu']})], ek: [[0, [...D('gold_block', -3, 64, 6, -3, 66, 6), ...D('diamond_block', 0, 64, 6, 0, 66, 6), ...D('emerald_block', 3, 64, 6, 3, 66, 6)]], ['@1:devrilmeden', [...D('air', -3, 64, 6, -3, 66, 6), ...D('gold_block', -3, 64, 6, -1, 64, 6)]], ['@1:kıpırdamaz', [...D('air', 0, 64, 6, 0, 66, 6), ...D('diamond_block', 0, 64, 6, 2, 64, 6)]], ['@2:görev', [...D('air', 3, 64, 6, 3, 66, 6), ...D('emerald_block', 3, 64, 6, 5, 64, 6)]]], parcacik: [['@1:devrilmeden', 'cloud', -1.5, 64.6, 6, 16, 1, 0.3], ['@1:kıpırdamaz', 'cloud', 1.5, 64.6, 6, 16, 1, 0.3], ['@2:görev', 'cloud', 4.5, 64.6, 6, 16, 1, 0.3]]},
      DUG(1400, 0, 'koruyucu', 'sari', 6), DUG(1400, 1, 'kemik', 'turuncu', '@0:ikinci'), {t: 'buyuk', x: 1000, w: 820, y: 560, yazi: 'Sırası gelince', punto: 90, r: 'sari', an: '@0:sırası', son: '@1-4'}, {t: 'buyuk', x: 1000, w: 820, y: 560, yazi: 'Öndeki devrilsin', punto: 90, r: 'turuncu', an: '@1:öndeki', son: '@2:bitince-4'}, {t: 'buyuk', x: 1000, w: 820, y: 560, yazi: 'Bu bitince şu', punto: 90, r: 'yesil', an: '@2:bitince', alt: 'Oksuz kutu ilk görev', altAn: '@2:üstüne'},
    ]}},
    {ad: 'isim', kisim: 'anlat', gosteri: true, adim: 2, kurulum: G2, ortam: OZ, duzen: 'tahta', art: 0.8, c: [
      'Her kutuda iki isim yazar. Görevi veren ve teslim alan.',
      'Diyalogdaki zincir kutusunda da bir isim var, adı Özne. Şu an kiminle konuşuluyor, onu söyler.',
      'Bunlar yaka kartı gibidir. Harfi harfine aynıysa eşleşir, büyük harf bile bozar.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 100, y: 90, w: 820, baslik: 'Zincirdeki kutu', gir: 4, isler: [['Görev sağlayıcı: muhtar', '@0:veren'], ['Görev alıcı: muhtar', '@0:teslim']]},
      {t: 'kagit', x: 100, y: 530, w: 820, baslik: 'Diyalogdaki kutu', gir: '@1-2', goster: '@1-2', isler: [['Görev zinciri: koy', '@1:zincir'], ['Özne: muhtar', '@1:özne']]},
      {t: 'oyun', x: 1000, y: 90, w: 820, h: 880, ad: 'Meydan', gir: 8, gizle: '@2-4', bak: [[0, 0.2, 1.4, 0, 6]], canlilar: [...KOY2, BASTA({ad: 'muhtar', x: -1.2, z: 5.6, yon: 180, salla: ['@0:veren', '@0:alan', '@1:konuşuluyor'], unlem: '@1:kiminle'}), SEN({x: 1.8, z: 5.4, salla: ['@1:diyalogdaki']})]},
      {t: 'duzelt', x: 1000, y: 330, w: 820, baslik: 'Harfine dikkat', yanlis: 'Muhtar', dogru: 'muhtar', an: '@2-2', duzelt: '@2:büyük'},
    ]}},
    {ad: 'canli2', kisim: 'anlat', gosteri: true, adim: 2, kurulum: E2, panel: 'chains/ocak', ortam: OI, duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['Demircinin zincirine odun görevini ekliyorum. Veren demirci, alan demirci.', null, 0.2],
      ['Bilerek bağlamadım. Kapatıp demirciye soruyorum. Bak, iki işi birden sunuyor.', null, 0.9],
      ['Paneli yeniden açtım, iskelet kutusundan oduna bir ok çekiyorum. Kapatıp soruyorum, artık tek iş var.', null, 0.6],
      ['Kabul ediyorum ve iki iskeleti yeniyorum.', null, 0.4],
      ['Dönüp teslim ettim. Odun işi kendiliğinden açıldı!', null, 0.7],
    ], i: [
      ['@0', 'panelbas', 'dugum+'], ['@0:zincirine', 'panelbas', 'dugumtur/halka'], ['@0:odun', 'panelsec', 'alan/gorev', 'odun_getir'], ['@0:veren', 'panelyaz', 'alan/veren', 'demirci'], ['@0:alan', 'panelyaz', 'alan/alan', 'demirci'],
      ['@1:kapatıp', 'panelkapat'], ['@1:kapatıp', 'kamera', ARKA, 1], ['@1:demirciye', 'panelbas', 'npc/demirci'], ['@1:bak', 'panelbas', 'yanit/0'], ['@1:birden', 'etiket', 'oyun', 'İki iş birden', 'pembe', '@1!-6'], ['@1!-4', 'panelbas', 'konusma/kapat'], ['@2-8', 'panelac', 'chains/ocak'], ['@2:iskelet', 'panelbas', 'cikis/1'], ['@2:oduna', 'panelbas', 'dugum/2'], ['@2:kapatıp', 'panelkapat'], ['@2:soruyorum', 'panelbas', 'npc/demirci'], ['@2:artık', 'panelbas', 'yanit/0'], ['@2:iş', 'etiket', 'oyun', 'Tek iş', 'yesil', '@3:kabul'],
      ['@3:kabul', 'panelbas', 'gorev/iskelet_avi'], ['@3:ediyorum', 'panelbas', 'konusma/kapat'], ['@3:iskeleti', 'panelbas', 'vur'], ['@3:yeniyorum', 'panelbas', 'vur'], ['@4:dönüp', 'panelbas', 'npc/demirci'], ['@4:teslim', 'panelbas', 'yanit/0'], ['@4:ettim', 'panelbas', 'gorev/iskelet_avi'], ['@4:kendiliğinden', 'kutla', 'oyun'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Zincire kemik görevini ekle. Koruyucu teslim edilince açılsın, muhtar versin, yine muhtar alsın.',
      'Sonra muhtardan ilk görevi al.',
    ], i: [['@0:ekle', 'fare', 'panel:dugum+'], ['@0:ekle', 'isaret', 'panel:dugum+'], ['@1:muhtardan', 'fare', 'panel:kapat']]},
    // ---- 3: biri verir, öteki alır ----
    {ad: 'mektup', kisim: 'anlat', bolum: 'Biri verir, öteki alır', gosteri: true, adim: 3, kurulum: G3, ortam: O3, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Veren ile alan ayrı kişiler olabilir. Mektup gibi, muhtar yazar, sen taşırsın, bekçi açar.',
      'İkisinin diyaloğu da aynı zincire bakar. Yalnız Özne değişir, çünkü bu kez bekçiyle konuşuyorsun.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 980, h: 880, ad: 'Meydan', gir: 4, bak: [[0, 0.5, 0.4, 0, 6]], canlilar: [...KOY2, BASTA({x: -3, z: 5.8, yon: 220, salla: ['@0:yazar', '@1:ikisinin']}), KIM('player', 4, 5.8, {ad: 'Bekçi', el: 'iron_sword', yon: 130, salla: ['@0:açar', '@1:bekçiyle']}), KIM('player', -0.8, 5, {ad: 'Sen', el: 'paper', yol: [[0, -0.8, 5], ['@0:sen', -0.8, 5], ['@0:bekçi', 1.8, 5]]})], parcacik: [['@0:açar', 'crit', 4, 65.4, 5.8, 20, 0.5, 0.5]]},
      {t: 'buyuk', x: 1130, w: 690, y: 180, yazi: 'Muhtar verir', punto: 96, r: 'sari', an: '@0:muhtar', son: '@1-4'}, {t: 'buyuk', x: 1130, w: 690, y: 420, yazi: 'Sen taşırsın', punto: 96, r: 'mavi', an: '@0:sen', son: '@1-4'}, {t: 'buyuk', x: 1130, w: 690, y: 660, yazi: 'Bekçi alır', punto: 96, r: 'yesil', an: '@0:bekçi', son: '@1-4'},
      {t: 'kagit', x: 1130, y: 100, w: 690, baslik: 'Muhtarın diyaloğu', gir: '@1-2', goster: '@1-2', isler: [['Zincir: koy', '@1:aynı'], ['Özne: muhtar', '@1:özne']]}, {t: 'kagit', x: 1130, y: 540, w: 690, baslik: 'Bekçinin diyaloğu', gir: '@1:ikisinin', goster: '@1:ikisinin', isler: [['Zincir: koy', '@1:zincire'], ['Özne: bekci', '@1:bekçiyle']]},
    ]}},
    {ad: 'canli3', kisim: 'anlat', gosteri: true, adim: 3, kurulum: E3, panel: 'chains/ocak', ortam: OK3, duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['Demirci çobana bir nal yolluyor. Kutuyu ekleyip bağlıyorum. Veren demirci, alan bu kez çoban.', null, 0.2],
      ['Çobanın diyaloğuna geçiyorum. Görev zinciri kutusu, zincir aynı, Özne çoban.', null, 0.2],
      ['Yanıta bağlıyorum. Kapatıp demirciden nalı alıyorum.', null, 0.3],
      ['Çobana gidiyorum. Beni demirci yolladı. Tamamla düğmesi onda çıktı!', null, 0.4],
    ], i: [
      ['@0:kutuyu', 'panelbas', 'dugum+'], ['@0:kutuyu', 'panelbas', 'dugumtur/halka'], ['@0:ekleyip', 'panelsec', 'alan/gorev', 'nal'], ['@0:veren', 'panelyaz', 'alan/veren', 'demirci'], ['@0:alan', 'panelyaz', 'alan/alan', 'coban'], ['@0!', 'panelbas', 'cikis/1'], ['@0!', 'panelbas', 'dugum/2'],
      ['@1', 'panelbas', 'bolum/dialogues'], ['@1:diyaloğuna', 'panelbas', 'kayit/coban'], ['@1:geçiyorum', 'panelbas', 'dugum/2'], ['@1:görev', 'panelbas', 'dugum+'], ['@1:kutusu', 'panelbas', 'dugumtur/zincir'], ['@1:aynı', 'panelsec', 'alan/zincir', 'ocak'], ['@1:özne', 'panelyaz', 'alan/kisi', 'coban'],
      ['@2:yanıta', 'panelbas', 'cikis/2'], ['@2:bağlıyorum', 'panelbas', 'dugum/4'], ['@2:kapatıp', 'panelkapat'], ['@2:kapatıp', 'kamera', ORTA, 1], ['@2:demirciden', 'panelbas', 'npc/demirci'], ['@2:nalı', 'panelbas', 'yanit/0'], ['@2:alıyorum', 'panelbas', 'gorev/nal'],
      ['@3:gidiyorum', 'panelbas', 'npc/coban'], ['@3:demirci', 'panelbas', 'yanit/0'], ['@3:çıktı', 'panelbas', 'gorev/nal'], ['@3!', 'kutla', 'oyun'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Haber görevini zincirin sonuna bağla. Muhtar versin, bekçi teslim alsın.',
      'Bekçinin diyaloğuna da zincir kutusunu ekle. Sonra haberi götür ve teslim et.',
    ], i: [['@0:haber', 'fare', 'panel:dugum+'], ['@1:diyaloğuna', 'fare', 'panel:bolum/dialogues'], ['@1:diyaloğuna', 'isaret', 'panel:bolum/dialogues']]},
    {ad: 'soru', bolum: 'Kısa soru', soru: 4, duzen: 'soru', on: 0.4, c: ['Kısa bir soru. Köpek yarın yine acıkır, bu yüzden kemik görevi yeniden alınabiliyor. Üç kez teslim eden oyuncunun defterinde ne yazar?']},
    // ---- 5: kapı ----
    {ad: 'tuzak', kisim: 'anlat', bolum: 'Kapı koddan soruyor', gosteri: true, adim: 5, kurulum: G5(K0), ortam: O5, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Kod iki soru sorar, ikisi de oyuncunun görev çantasına bakar. Görev elinde mi, hedefleri tamam mı?',
      'Tuzak şu. Teslim edilen görev çantadan çıkar, iki soru da artık hayır der.',
      'Teslim ettiğin ödevi çantanda aramak gibi. Bitirdiğin iş not defterinde yazar.',
      'O yüzden kapı deftere bakarak başlar. Orada yoksa çantaya geçer. Görev elinde değil mi, tamam mı, yoksa sürüyor mu?',
    ], perde: {gorsel: [
      {t: 'parcali', x: 100, y: 90, w: 780, punto: 62, gir: 4, gizle: '@1-4', parcalar: [['has("koruyucu")', 'elinde mi?', '@0:elinde', 'sari']]},
      {t: 'parcali', x: 920, y: 90, w: 900, punto: 62, gir: '@0:ikisi', gizle: '@1-4', parcalar: [['isComplete("koruyucu")', 'hedefler tamam mı?', '@0:hedefleri', 'yesil']]},
      {t: 'oyun', x: 100, y: 440, w: 860, h: 530, ad: 'Meydan', gir: 8, gizle: '@3-4', bak: [[0, -0.3, 1.8, 0, 8]], canlilar: [...KOY2, BASTA({salla: ['@1:teslim', '@2:teslim']}), SEN({salla: ['@0:oyuncunun', '@1:teslim'], unlem: '@1:hayır'})], parcacik: [['@1:teslim', 'crit', -0.4, 65.4, 5.6, 18, 0.4, 0.4]]},
      {t: 'kutu', x: 1220, y: 480, boy: 400, ad: 'çanta', r: 'mavi', gir: '@0:çantasına', goster: '@0:çantasına', gizle: '@2:bitirdiğin-4', deger: [['@0:görev#2', 'görev'], ['@1:çıkar', 'boş']]},
      {t: 'buyuk', x: 100, w: 1720, y: 130, yazi: 'Elinde mi? Hayır.', punto: 110, r: 'pembe', an: '@1:hayır', son: '@2-4'}, {t: 'buyuk', x: 100, w: 1720, y: 130, yazi: 'Ödev artık öğretmende', punto: 110, r: 'sari', an: '@2-2', son: '@2:bitirdiğin-4'},
      {t: 'kagit', x: 1030, y: 440, w: 790, baslik: 'Not defteri', gir: '@2:bitirdiğin', goster: '@2:bitirdiğin', gizle: '@3-4', isler: [['quests.koruyucu: 1', '@2:defterinde']]}, {t: 'buyuk', x: 100, w: 1720, y: 130, yazi: 'Biten iş defterde', punto: 110, r: 'yesil', an: '@2:bitirdiğin', son: '@3-4'},
      {t: 'maddeler', x: 260, y: 130, w: 1400, baslik: 'Kapının soruları', simge: 'numara', r: 'turuncu', punto: 72, an: '@3-2', maddeler: [['Defterde yazıyor mu?', '@3:deftere'], ['Görev elinde değil mi?', '@3:elinde'], ['Hedefler tamam mı?', '@3:tamam'], ['Hiçbiri değilse sürüyor', '@3:sürüyor']]},
    ]}},
    {ad: 'yayici', kisim: 'anlat', gosteri: true, adim: 5, kurulum: G5(K0), ortam: {...O5, kontrol: ['yuru', 'sohbet']}, duzen: 'oyun', on: 0.4, art: 0.8, c: [
      ['Kapıyı yanındaki yayıcı açıyor. Sunucunun defterinde kapı satırı bir olsun, ona yeter.', null, 0.3],
      ['Satırı elle yazıyorum. Kapı açıldı! Birazdan bunu senin kodun yapacak.', null, 0.6],
    ], i: [['@0', 'kamera', KAPIDA, 1], ['@0:sunucunun', 'fare', 'defter'], ['@1:satırı', 'sohbetyaz', '/mp state set ~ kapi_acik 1'], ['@1:açıldı', 'kutla', 'oyun'], ['@1:birazdan', 'fare', 'defter']]},
    {ad: 'canli5', kisim: 'anlat', gosteri: true, adim: 5, kurulum: E5, panel: 'scripts/ocak', ortam: {...M, kontrol: ['yuru', 'npc'], varliklar: [], defterGoster: true, defter: {'quests.iskelet_avi': 1}, konum: [0.5, 0.5], yerler: [['Ocağa yürü', 0.5, 4.8], ['Geri çekil', 0.5, 0.5]]}, duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['Ocağın önünde bir bölge var. Av elimdeyse sürüyor diyor, değilse demirciye yolluyor.', null, 0.2],
      ['Ben avı çoktan teslim ettim. Yürüyorum ama yine demirciye uğra dedi. İşte tuzak!', null, 0.4],
      ['En başa, deftere bakan soruyu koyuyorum.', null, 0.2],
      ['Orada yazıyorsa hoş geldin desin. Eski soru da onun altına, değilse diye geçsin.', null, 0.3],
      ['Kapatıp bir daha yürüyorum. Bu kez beni tanıdı!', null, 0.8],
    ], i: [
      ['@0:av', 'odak', [6, 7, 8, 9]], ['@0:değilse', 'odak', [10, 11, 12, 13]], ['@1', 'odak', null], ['@1:ben', 'panelkapat'], ['@1:ben', 'kamera', ARKA, 1], ['@1:yürüyorum', 'panelbas', 'yer/0'], ['@1:uğra', 'etiket', 'oyun', 'Demirciye uğra', 'pembe', '@1!'], ['@1:tuzak', 'fare', 'defter'],
      ['@2-10', 'panelbas', 'yer/1'], ['@2-2', 'panelac', 'scripts/ocak'], ['@2:soruyu', 'ekle', 5, '    if (p.getStates().getNumber("quests.iskelet_avi") > 0)'], ['@3:orada', 'ekle', 6, `    {\n        ${SOYLE('§aHoş geldin avcı!')}\n    }`], ['@3:altına', 'degistir', 10, 'if', 'else if'],
      ['@4:kapatıp', 'panelkapat'], ['@4:yürüyorum', 'panelbas', 'yer/0'], ['@4:tanıdı', 'etiket', 'oyun', 'Hoş geldin avcı!', 'yesil'], ['@4:tanıdı', 'kutla', 'oyun'],
    ]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Kapıya yaklaşan oyuncuya dört ayrı cevap ver, teslim ettiyse kapıyı da aç.',
      'Yorum satırları sırayı gösteriyor. Yazınca kapat, muhtardan görevi al ve her halde kapıya yürü.',
    ], i: [['@0:dört', 'fare', 'metin'], ['@1:yorum', 'fare', '6:// 1.'], ['@1:yorum', 'isaret', '6:// 1.'], ['@1:kapat', 'fare', 'panel:kapat']]},
    // ---- 6: unvan ----
    {ad: 'unvan', bolum: 'Zor hali: kalıcı unvan', gosteri: true, adim: 6, kurulum: G6, ortam: {...O3, defterGoster: true}, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Zinciri bitiren oyuncu köyde tanınsın. Son görev bitince defterine unvanı yazılır.',
      'Deftere yazılan silinmez. Oyuncu çıkıp yarın girse bile karşılama scripti unvanını okur, herkese duyurur.',
      'Defterinde unvan yoksa script hiçbir şey demeden durur.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 980, h: 880, ad: 'Köy', gir: 4, gizle: '@2-4', bak: [[0, 0.5, 1.2, 0, 7]], sohbet: [['@1:herkese', '§6Köyün Koruyucusu §fEfe §7köye döndü.']], canlilar: [...KOY2, BASTA({x: -2.6, salla: ['@0:tanınsın', '@1:herkese'], unlem: '@1:herkese'}), KIM('player', 0.5, 5, {ad: 'Efe', salla: ['@0:bitince'], bit: '@1:çıkıp'}), KIM('player', 0.5, 5, {ad: 'Efe', bas: '@1:girse', salla: ['@1:duyurur']}), KIM('player', 2.8, 6.4, {ad: 'Ece', el: 'red_flower', unlem: '@1:herkese', salla: ['@1:duyurur']})], parcacik: [['@0:bitince', 'crit', 0.5, 65.4, 5, 24, 0.6, 0.6], ['@1:çıkıp', 'cloud', 0.5, 65, 5, 14, 0.4, 0.6], ['@1:girse', 'cloud', 0.5, 65, 5, 14, 0.4, 0.6]]},
      {t: 'kagit', x: 1130, y: 130, w: 690, baslik: 'Efe’nin defteri', gir: '@0:defterine', goster: '@0:defterine', gizle: '@2-4', isler: [['unvan:', '@0:unvanı'], ['Köyün Koruyucusu', '@0:yazılır']]}, {t: 'buyuk', x: 1130, w: 690, y: 660, yazi: 'Kalıcı', punto: 130, r: 'yesil', an: '@1:silinmez', son: '@2-4'},
      {t: 'oyun', x: 100, y: 90, w: 980, h: 880, ad: 'Köy', gir: '@2-4', goster: '@2-4', bak: [[0, 0.5, 1.2, 0, 7]], canlilar: [...KOY2, BASTA({x: -2.6}), KIM('player', 2.8, 6.4, {ad: 'Ece', el: 'red_flower'}), KIM('player', 0.5, 5, {ad: 'Yeni gelen', bas: '@2:unvan', salla: ['@2:durur']})], parcacik: [['@2:unvan', 'cloud', 0.5, 65, 5, 14, 0.4, 0.6]]},
      {t: 'kagit', x: 1130, y: 130, w: 690, baslik: 'Yeni gelen', gir: '@2-2', goster: '@2-2', isler: [['unvan yok', '@2:yoksa']]}, {t: 'buyuk', x: 1130, w: 690, y: 660, yazi: 'Sessizce dur', punto: 100, r: 'mor', an: '@2:hiçbir'},
    ]}},
    {ad: 'canli6', gosteri: true, adim: 6, kurulum: E6, panel: 'quests/nal', ortam: {...OK3, kontrol: ['npc', 'giris', 'gunluk', 'sohbet'], defterGoster: true}, duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['Nalı götürenin lakabı Postacı olsun. Tamamlandığında satırına durum ekliyorum.', null, 0.2],
      ['Anahtar lakap, değer Postacı. Hedef genel geldi, özne yapıyorum.', null, 0.2],
      ['Giriş scriptinde lakabı okuyorum. Boşsa dur, doluysa herkese yaz.', null, 0.2],
      ['Kapatıp demirciden nalı alıyorum, çobana götürüp teslim ediyorum.', null, 0.4],
      ['Şimdi çıkıp yeniden giriyorum. Bütün köy gördü!', null, 1.4],
    ], i: [
      ['@0:tamamlandığında', 'panelbas', 'alan/bitti'], ['@0:durum', 'panelbas', 'blok+'], ['@0:ekliyorum', 'panelbas', 'tur/state'], ['@1:anahtar', 'panelyaz', 'alan/anahtar', 'lakap'], ['@1:değer', 'panelyaz', 'alan/deger', 'Postacı', 1], ['@1:özne', 'panelsec', 'alan/hedef', 'subject'], ['@1!', 'panelbas', 'bitti'],
      ['@2', 'panelbas', 'bolum/scripts'], ['@2:giriş', 'panelbas', 'kayit/selam'], ['@2:lakabı', 'ekle', 3, '    var lakap = p.getStates().getString("lakap");'], ['@2:boşsa', 'ekle', 5, '    if (!lakap) return;'], ['@2:herkese', 'ekle', 6, '    c.send("§b" + lakap + " " + p.getName() + " geldi!");'],
      ['@3:kapatıp', 'panelkapat'], ['@3:kapatıp', 'kamera', ORTA, 1], ['@3:demirciden', 'panelbas', 'npc/demirci'], ['@3:nalı', 'panelbas', 'yanit/0'], ['@3:alıyorum', 'panelbas', 'gorev/nal'], ['@3:çobana', 'panelbas', 'npc/coban'], ['@3:götürüp', 'panelbas', 'yanit/0'], ['@3!', 'panelbas', 'gorev/nal'], ['@4-6', 'panelbas', 'konusma/kapat'], ['@4:yeniden', 'panelbas', 'giris'], ['@4:bütün', 'fare', 'sohbet'], ['@4:gördü', 'kutla', 'oyun'],
    ]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Haber görevi bitince oyuncunun defterine unvan yazılsın, değeri Köyün Koruyucusu olsun.',
      'Karşılama scripti de unvanı olan girince herkese adını ve unvanını söylesin.',
    ], i: [['@0:bitince', 'fare', 'editor'], ['@0:unvan', 'fare', 'metin'], ['@1:scripti', 'fare', 'panel:bolum/scripts'], ['@1:scripti', 'isaret', 'panel:bolum/scripts']]},
    {ad: 'sira7', bolum: 'Kendi oyununda', gorev: 7, duzen: 'soru', c: [
      'Şimdi kendi oyununda, beş madde var. İki görevi zincirle, muhtarın diyaloğuna bağla.',
      'Sonra çıkıp gir, yarıda bırak, baştan başlat. Zincir hepsinde nerede kaldığını biliyor.',
    ], i: [['@0:görevi', 'fare', 'madde-0'], ['@0:görevi', 'isaret', 'madde-0'], ['@0:diyaloğuna', 'fare', 'madde-1'], ['@1:çıkıp', 'fare', 'madde-2'], ['@1:baştan', 'fare', 'madde-4']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kurulum: G6, ortam: O3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Görev kutusunu yanıtın altına bağla.',
      'Zincirdeki ok, bu bitince şu demek.',
      'Veren, alan ve özne harfi harfine aynı yazılır.',
      'Biten görevi çantaya değil, deftere sor.',
    ], perde: {gorsel: OZET([['Görev kutusu yanıtın altına.', '@0:görev'], ['Ok: bu bitince şu.', '@1:ok'], ['İsimler harfi harfine aynı.', '@2:harfi'], ['Biten görev defterde.', '@3:deftere']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Köyünün artık bir hikayesi var. Muhtar veriyor, bekçi alıyor, kapı biliyor. Eline sağlık! Sırada köyün seni sevip sevmediği var, yani fraksiyonlar.'], i: [['@0:sağlık', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [
        {ad: 'k-panel', bitti: [{acik: true}, {kod: '"tur":"gorev","x".*' + BAG + '\\[2,[4-9]'}]}, {ad: 'k1-ekle', bitti: {kod: '"tur":"gorev"'}}, {ad: 'k1-sec', bitti: {kod: '"gorev":"koruyucu"'}}, {ad: 'k1-bag', bitti: {kod: BAG + '\\[2,[4-9]\\]'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k-konus', bitti: KONUSTU}, {ad: 'k1-kabul', bitti: SONRA},
      ],
      durum: [
        {neden: 'diyaloğu açılmıyor', ad: 's1-giris'}, {neden: 'daha soru sorulmadan', ad: 's1-tepki'}, {neden: 'yanıta bağlı değil', yok: 'bir iş var mı', ad: 's1-metin'}, {neden: 'yanıta bağlı değil', kod: BAG + '\\[3,[4-9]\\]', ad: 's1-obur'}, {neden: 'yanıta bağlı değil', kod: BAG + '\\[[4-9],2\\]', ad: 's1-ters'},
        {neden: 'yanıta bağlı değil', ad: 's1-bag'}, {neden: 'görev çıkmadı', ad: 's1-yok'}, {neden: 'seçili değil', kod: '"tur":"zincir"', ad: 's1-zincir'}, {neden: 'seçili değil', ad: 's1-sec'}, {neden: 'Tamamla düğmesi çıkmadı', ad: 's1-hedef'}, {neden: 'üç zümrüt', ad: 's1-odul'}, {neden: 'Muhtarla konuş', ad: 's1-konus', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false,
      kilavuz: [
        {ad: 'k-panel', bitti: [{acik: true}, {kod: ZB + '\\[1,[2-9]\\]'}]}, {ad: 'k2-ekle', bitti: {kod: '(?:"tur":"halka".*){2}'}}, {ad: 'k2-kutu', bitti: {kod: '"gorev":"kemik"'}}, {ad: 'k2-veren', bitti: {kod: '"gorev":"kemik","veren":"muhtar"'}}, {ad: 'k2-alan', bitti: {kod: '"gorev":"kemik","veren":"muhtar","alan":"muhtar"'}},
        {ad: 'k2-bag', bitti: {kod: ZB + '\\[1,[2-9]\\]'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k-konus', bitti: KONUSTU}, {ad: 'k2-kabul', bitti: SONRA},
      ],
      durum: [
        {neden: 'Zincirde kemik görevi yok', kod: '"chains":.*"gorev":"koruyucu".*"gorev":"koruyucu"', ad: 's2-ayni'}, {neden: 'Zincirde kemik görevi yok', kod: '(?:"tur":"halka".*){2}', ad: 's2-bos'}, {neden: 'Zincirde kemik görevi yok', ad: 's2-yok'},
        {neden: 'sağlayıcısı ""', ad: 's2-isimsiz'}, {neden: 'sağlayıcısı "muhtar"', ad: 's2-harf'}, {neden: 'kutusunun görev sağlayıcısı', ad: 's2-veren'}, {neden: 'iki görevi birden', ad: 's2-bagsiz'}, {neden: 'hiç görev sunmuyor', kod: '\\[1,2\\],\\[2,1\\]|\\[2,1\\],\\[1,2\\]', ad: 's2-cember'}, {neden: 'İlk sunulan görev', kod: ZB + '\\[2,1\\]', ad: 's2-ters'},
        {neden: 'İlk sunulan|hiç görev sunmuyor|isimlere dokunma', ad: 's2-ilk'}, {neden: 'Oku kontrol et', ad: 's2-kendi'}, {neden: 'alıcı kutusuna muhtar', ad: 's2-alan'}, {neden: 'görevi kabul et', ad: 's2-konus', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false,
      kilavuz: [
        {ad: 'k-panel', bitti: [{acik: true}, {kod: BD + BAG + '\\[2,[4-9]\\]'}]}, {ad: 'k3-ekle', bitti: {kod: '(?:"tur":"halka".*){3}'}}, {ad: 'k3-haber', bitti: {kod: '"gorev":"haber"'}}, {ad: 'k3-veren', bitti: {kod: '"gorev":"haber","veren":"muhtar"'}}, {ad: 'k3-alan', bitti: {kod: '"gorev":"haber","veren":"muhtar","alan":"bekci"'}}, {ad: 'k3-bag', bitti: {kod: ZB + '\\[2,[3-9]\\]'}},
        {ad: 'k3-gec', bitti: [{panel: 'kayit/bekci'}, {kod: BZ}]}, {ad: 'k3-dugum', bitti: {kod: BZ}}, {ad: 'k3-zincir', bitti: {kod: BZ + '[^}]*"zincir":"koy"'}}, {ad: 'k3-ozne', bitti: {kod: BZ + '[^}]*"kisi":"bekci"'}}, {ad: 'k3-yanit', bitti: {kod: BD + BAG + '\\[2,[4-9]\\]'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k3-al', bitti: {yapti: '^gorev:alindi:haber$'}}, {ad: 'k3-gotur', bitti: SONRA},
      ],
      durum: [
        {neden: 'Zincirde haber görevi yok', kod: BZ, ad: 's3-yalniz', iyi: true}, {neden: 'Zincirde haber görevi yok', ad: 's3-yok'}, {neden: 'muhtar sunmuyor', kod: '"gorev":"haber","veren":""', ad: 's3-isimsiz'}, {neden: 'muhtar sunmuyor', ad: 's3-veren'}, {neden: 'Yeni oyuncuya', kod: ZB + '\\[3,[12]\\]', ad: 's3-ters'}, {neden: 'Yeni oyuncuya', ad: 's3-bagsiz'},
        {neden: 'görev ekranı çıkmıyor', kod: BD + '\\[1,[4-9]\\]', ad: 's3-tepki'}, {neden: 'görev ekranı çıkmıyor', kod: BZ, ad: 's3-bekci'}, {neden: 'görev ekranı çıkmıyor', ad: 's3-dugum', iyi: true}, {neden: 'başka görev yok', kod: '"gorev":"haber"[^}]*"alan":"muhtar"', ad: 's3-alan'}, {neden: 'başka görev yok', kod: BZ + '[^}]*"zincir":""', ad: 's3-secim'},
        {neden: 'başka görev yok', kod: BZ + '[^}]*"kisi":"muhtar"', ad: 's3-ozne'}, {neden: 'başka görev yok', ad: 's3-isim'}, {neden: 'pusula gelmedi', ad: 's3-odul'}, {neden: 'Muhtardan haber', ad: 's3-gotur', iyi: true},
      ],
    },
    4: {soru: ['s4-dogru', 's4-bir', 's4-silinir'], ipucu: ['s4-ipucu']},
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false, kod: K5.join('\n'), tani: {hata: 's5-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: [{acik: true}, {kod: '\\.has\\(.*isComplete\\('}]}, {ad: 'k5-defter', bitti: {kod: 'getNumber\\(\\\\"quests\\.koruyucu'}}, {ad: 'k5-kapi', bitti: {kod: 'setNumber\\(\\\\"kapi_acik'}}, {ad: 'k5-yok', bitti: {kod: '\\.has\\('}}, {ad: 'k5-tamam', bitti: {kod: 'isComplete\\('}}, {ad: 'k5-son', bitti: {kod: '\\.send\\w*\\([^;]*[sS]ürüyor'}},
        {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k5-yuru', bitti: SONRA},
      ],
      durum: [
        {kod: '\\.get(Quest|State)\\(', ad: 's5-emir'}, {kod: '[^r]p\\.(has|isComplete)\\(', ad: 's5-canta'}, {neden: 'satırda hata', ad: 's5-hata'}, {neden: 'olmayan oyuncuya kapı açıldı', ad: 's5-acik'}, {neden: 'teslim edilmeden kapı', ad: 's5-erken'}, {neden: 'kapalı kaldı', kod: 'isComplete\\((?:(?!else).)*kapi_acik', ad: 's5-tuzak'}, {neden: 'kapalı kaldı', kod: '\\.has\\(.*getNumber\\(\\\\"quests', ad: 's5-sira'}, {neden: 'kapalı kaldı', kod: '[^r]p\\.getStates\\(\\)\\.set\\w+\\(\\\\"kapi', ad: 's5-oyuncu'},
        {neden: 'kapalı kaldı', kod: 'getNumber\\(\\\\"quests', yok: 'set\\w+\\(\\\\"kapi', ad: 's5-kapisiz'}, {neden: 'kapalı kaldı', kod: 'getNumber\\(', ad: 's5-satir'}, {neden: 'kapalı kaldı', kod: '\\.has\\(|isComplete\\(', ad: 's5-defter'}, {neden: 'kapalı kaldı', ad: 's5-bos'},
        {neden: 'muhtarla konuş" yazısını', kod: '(?<!! *)gorevler\\.has\\(', ad: 's5-unlem'}, {neden: 'muhtarla konuş" yazısını', ad: 's5-muhtar', iyi: true}, {neden: '"sürüyor" yazısını', kod: 'gorevler\\.complete\\(', ad: 's5-bitiren'}, {neden: '"sürüyor" yazısını', ad: 's5-suruyor'}, {neden: '"teslim et" yazısını', ad: 's5-teslim'},
      ],
    },
    6: {
      dogru: ['s6-dogru'], goster: 's6-goster', baska: false, kod: {karsila: K6().join('\n')}, tani: {hata: 's6-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: [{acik: true}, {kod: '"bitti":\\[\\{.*c\\.send\\('}]}, {ad: 'k6-bitti', bitti: [{panel: 'blok+'}, {kod: '"bitti":\\[\\{'}]}, {ad: 'k6-durum', bitti: {kod: '"bitti":\\[\\{"tur":"(state|script)"'}}, {ad: 'k6-anahtar', bitti: [{kod: '"anahtar":"unvan"'}, {kod: 'setString\\(\\\\"unvan'}]}, {ad: 'k6-deger', bitti: [{kod: '"deger":"[^"]*Köyün Koruyucusu'}, {kod: 'setString\\(\\\\"unvan'}]},
        {ad: 'k6-hedef', bitti: [{kod: BITTI6 + '"hedef":"subject"'}, {kod: 'setString\\(\\\\"unvan'}]}, {ad: 'k6-gec', bitti: [{panel: 'kayit/karsila'}, {kod: 'getString\\('}]}, {ad: 'k6-oku', bitti: {kod: 'getString\\(\\\\"unvan'}}, {ad: 'k6-dur', bitti: {kod: 'if *\\('}}, {ad: 'k6-yaz', bitti: {kod: 'c\\.send\\('}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k6-gir', bitti: SONRA},
      ],
      durum: [
        {neden: 'satırda hata', ad: 's6-hata'}, {neden: 'sunucunun defterine', ad: 's6-genel'}, {neden: 'unvan satırı yok', kod: '"(kabul|red)":\\[\\{', ad: 's6-olay'}, {neden: 'unvan satırı yok', kod: BITTI6 + '"anahtar":"unvan"', ad: 's6-harf'}, {neden: 'unvan satırı yok', kod: BITTI6, ad: 's6-anahtar'}, {neden: 'unvan satırı yok', kod: '"bitti":\\[\\{', ad: 's6-blok'},
        {neden: 'unvan satırı yok', kod: 'c\\.send\\(', ad: 's6-yarim', iyi: true}, {neden: 'unvan satırı yok', ad: 's6-yok'}, {neden: 'unvan satırı "', ad: 's6-deger'}, {neden: 'oyuncunun adı yok', ad: 's6-ad'}, {neden: 'Unvanı olmayan girince', kod: 'if *\\( *unvan *\\) *return', ad: 's6-ters'}, {neden: 'Unvanı olmayan girince', ad: 's6-sessiz'},
        {neden: 'Ece sohbette|sohbete hiçbir şey', kod: '[^r]p\\.send\\(', ad: 's6-tek'}, {neden: 'Ece sohbette|sohbete hiçbir şey', yok: '\\.send\\(', ad: 's6-karsila', iyi: true}, {neden: 'Ece sohbette|sohbete hiçbir şey', kod: 'getServer\\(\\)\\.getStates\\(\\)\\.get', ad: 's6-sunucu'}, {neden: 'Ece sohbette|sohbete hiçbir şey', ad: 's6-gormedi'},
      ],
    },
    7: {dogru: ['s7-dogru']},
  },
  tepki: {
    // ---- Ortak yönlendirmeler ----
    'k-panel': {c: ['İlk iş paneli açmak. Oyunun altındaki düğmeye bas.'], i: GO('@0:oyunun', 'panelAc')},
    'k-kapat': {c: ['Hepsi yerinde. Paneli kapat, kendisi kaydolur.'], i: GO('@0:kapat', 'kapat')},
    'k-konus': {c: ['Panel tamam. Şimdi muhtara sağ tıkla.'], i: GO('@0:muhtara', 'npc/muhtar')},
    // ---- 1. Görev muhtardan ----
    's1-dogru': {c: ['Görevi muhtar verdi, komuta gerek kalmadı!', ['Zombileri yen, muhtara dön ve Tamamla düğmesine bas.', null, 4]], i: [['@0', 'kutla', 'oyun'], ['@1:zombileri', 'fare', 'panel:vur']]},
    'k1-ekle': {c: ['İş var mı yanıtını seç. Düğüm ekle düğmesine bas, türlerden Görevi seç.'], i: [['@0:yanıtını', 'fare', 'panel:dugum/2'], ...GO('@0:düğüm', 'dugum+')]},
    'k1-sec': {c: ['Görev kutusu geldi ama içi boş. Alttaki listeden koruyucuyu seç.'], i: GO('@0:listeden', 'alan/gorev')},
    'k1-bag': {c: ['Şimdi yanıtın altındaki yuvarlağa, sonra yeni kutuya bas.'], i: [...GO('@0:yuvarlağa', 'cikis/2'), ['@0:yeni', 'fare', 'panel:dugum/4']]},
    'k1-kabul': {c: ['İş var mı diye sor, kart gelince Kabul et düğmesine bas.'], i: [['@0:sor', 'fare', 'panel:yanit/0'], ['@0:kabul', 'fare', 'panel:gorev/koruyucu']]},
    's1-giris': {c: ['Muhtar susuyor, çünkü konuşmanın girişi değişmiş. Hoş geldin kutusunu seç ve giriş düğümü yap.'], i: PA('@0:hoş')},
    's1-tepki': {c: ['Kart daha soru sorulmadan açıldı ve yanıtları kapattı. Oku ilk sözden kaldır, iş var mı yanıtından çek.'], i: PA('@0:oku')},
    's1-metin': {c: ['İş var mı diye soran yanıt kaybolmuş. O kutunun yazısını geri getir.'], i: PA('@0:kutunun')},
    's1-obur': {c: ['Görev, kolay gelsin yanıtının altında kalmış. Oku iş var mı yanıtından çek.'], i: PA('@0:oku')},
    's1-ters': {c: ['Ok ters yönde. Yanıtın altındaki yuvarlağa basarak başla, görev kutusunda bitir.'], i: PA('@0:yuvarlağa')},
    's1-bag': {c: ['Görev kutusu var ama kimse ona gitmiyor. Yanıtın altındaki yuvarlaktan kutuya bir çizgi çek.'], i: PA('@0:yanıtın')},
    's1-yok': {c: ['Oyuncu işi soruyor, muhtar susuyor. O yanıtın altına bir Görev kutusu ekle.'], i: PA('@0:altına')},
    's1-zincir': {c: ['Eklediğin kutu görev zinciri, onu birazdan kullanacağız. Bu adımda düz Görev kutusu gerekiyor.'], i: PA('@0:düz')},
    's1-sec': {c: ['Kutu doğru yerde ama hangi görev olduğu seçilmemiş. Listeden koruyucuyu seç.'], i: PA('@0:listeden')},
    's1-hedef': {c: ['Diyalog tamam, ama görevin hedefi değişmiş. Üç zombi yetmeli, Görevler bölümünde sayıya bak.'], i: PA('@0:görevler')},
    's1-odul': {c: ['Görev teslim ediliyor, ödülü değişmiş. Koruyucu görevinde üç zümrüt dursun.'], i: PA('@0:üç')},
    's1-konus': {c: ['Diyalog kusursuz! Şimdi muhtarla konuş ve görevi kabul et.'], i: GO('@0:muhtarla', 'npc/muhtar')},
    's1-goster': {gosteri: true, kurulum: G1, panel: 'dialogues/muhtar', ortam: {...OZ, kontrol: KON}, c: [
      ['Yanıtı seçip bir Görev kutusu ekliyorum. İçinden koruyucu.', null, 0.2], ['Yanıttan ona çizgi çekiyorum.', null, 0.2], ['Kapatıp muhtara soruyorum. Kart geldi, kabul ettim!', null, 0.6],
    ], i: [
      ['@0:yanıtı', 'panelbas', 'dugum/2'], ['@0:görev', 'panelbas', 'dugum+'], ['@0:ekliyorum', 'panelbas', 'dugumtur/gorev'], ['@0:koruyucu', 'panelsec', 'alan/gorev', 'koruyucu'], ['@1', 'panelbas', 'cikis/2'], ['@1:çizgi', 'panelbas', 'dugum/4'],
      ['@2:kapatıp', 'panelkapat'], ['@2:kapatıp', 'kamera', ARKA, 1], ['@2:muhtara', 'panelbas', 'npc/muhtar'], ['@2:soruyorum', 'panelbas', 'yanit/0'], ['@2:kabul', 'panelbas', 'gorev/koruyucu'],
    ]},
    // ---- 2. İki halka ----
    's2-dogru': {c: ['İki iş de sırada, önde yalnız biri görünüyor!', ['Zombileri yenip teslim et, kemik görevi kendiliğinden açılacak.', null, 4]], i: [['@0', 'kutla', 'oyun'], ['@1:zombileri', 'fare', 'panel:vur']]},
    'k2-ekle': {c: ['Zincirde tek kutu var. Düğüm ekle düğmesine bas, Görevi seç.'], i: GO('@0:düğüm', 'dugum+')},
    'k2-kutu': {c: ['Yeni kutu geldi, içi boş. Listeden kemik görevini seç.'], i: GO('@0:listeden', 'alan/gorev')},
    'k2-veren': {c: ['Görev sağlayıcı kutusuna muhtar yaz, küçük harfle.'], i: GO('@0:sağlayıcı', 'alan/veren')},
    'k2-alan': {c: ['Bitince de muhtar alsın. Görev alıcı kutusuna muhtar yaz.'], i: GO('@0:alıcı', 'alan/alan')},
    'k2-bag': {c: ['Sıra okta. Koruyucu kutusunun altındaki yuvarlağa, sonra kemik kutusuna bas.'], i: [...GO('@0:yuvarlağa', 'cikis/1'), ['@0:kemik', 'fare', 'panel:dugum/2']]},
    'k2-kabul': {c: ['Zincir hazır. İş var mı diye sor ve koruyucu görevini kabul et.'], i: [['@0:sor', 'fare', 'panel:yanit/0'], ['@0:kabul', 'fare', 'panel:gorev/koruyucu']]},
    's2-yok': {c: ['Zincirde hâlâ tek iş var. Yeni bir kutu ekle, görevi kemik olsun.'], i: PA('@0:ekle')},
    's2-bos': {c: ['Kutu eklenmiş ama hangi görev olduğu belli değil. Listeden kemiği seç.'], i: PA('@0:listeden')},
    's2-ayni': {c: ['İki kutuda da koruyucu var. İkincisinin görevini kemik yap.'], i: PA('@0:ikincisinin')},
    's2-isimsiz': {c: ['Kemik zincirde ama onu kimin vereceği yazmıyor. Görev sağlayıcı kutusuna muhtar yaz.'], i: PA('@0:sağlayıcı')},
    's2-harf': {c: ['İsim büyük harfle başlamış, muhtar o kartı tanımıyor. Hepsini küçük harfle yaz.'], i: PA('@0:küçük')},
    's2-veren': {c: ['Kemiği başka biri veriyor görünüyor. Diyalogdaki Özne muhtar, buradaki isim de muhtar olmalı.'], i: PA('@0:isim')},
    's2-bagsiz': {c: ['Muhtar iki işi birden sunuyor, çünkü ikisinin de üstüne ok gelmiyor. Koruyucudan kemiğe bir ok çek.'], i: PA('@0:ok')},
    's2-cember': {c: ['İki ok birbirini kovalıyor, başta duran kutu kalmadı. Kemikten çıkan oku kaldır.'], i: PA('@0:kemikten')},
    's2-ters': {c: ['Ok ters dönmüş, kemik öne geçti. Ok koruyucudan başlayıp kemikte bitmeli.'], i: PA('@0:ok#2')},
    's2-ilk': {c: ['Baştaki kutu değişmiş. Görevi koruyucu, iki ismi de muhtar olmalı.'], i: PA('@0:baştaki')},
    's2-kendi': {c: ['Kemik görevi sormadan başladı. Kutudaki Otomatik kabul işaretini kaldır, oyuncu kendi seçsin.'], i: PA('@0:otomatik')},
    's2-alan': {c: ['Kemikler toplandı ama teslim alan yok. Kemik kutusunda Görev alıcıya muhtar yaz.'], i: PA('@0:alıcıya')},
    's2-konus': {c: ['Zincir tam istediğin gibi! Muhtarla konuş ve ilk görevi al.'], i: GO('@0:muhtarla', 'npc/muhtar')},
    's2-goster': {gosteri: true, kurulum: G2, panel: 'chains/koy', ortam: {...OZ, kontrol: KON}, c: [
      ['Yeni kutu, kemik. Veren muhtar, alan muhtar.', null, 0.2], ['Koruyucudan kemiğe ok çekiyorum.', null, 0.2], ['Kapatıp muhtara soruyorum. Tek iş geldi, kabul ettim!', null, 0.6],
    ], i: [
      ['@0', 'panelbas', 'dugum+'], ['@0:kutu', 'panelbas', 'dugumtur/halka'], ['@0:kemik', 'panelsec', 'alan/gorev', 'kemik'], ['@0:veren', 'panelyaz', 'alan/veren', 'muhtar'], ['@0:alan', 'panelyaz', 'alan/alan', 'muhtar'], ['@1', 'panelbas', 'cikis/1'], ['@1:ok', 'panelbas', 'dugum/2'],
      ['@2:kapatıp', 'panelkapat'], ['@2:kapatıp', 'kamera', ARKA, 1], ['@2:muhtara', 'panelbas', 'npc/muhtar'], ['@2:soruyorum', 'panelbas', 'yanit/0'], ['@2:kabul', 'panelbas', 'gorev/koruyucu'],
    ]},
    // ---- 3. Biri verir, öteki alır ----
    's3-dogru': {c: ['Muhtar verdi, bekçi teslim aldı. Köyde artık iki kişi aynı işi biliyor!'], i: [['@0', 'kutla', 'oyun'], ['@0:bekçi', 'fare', 'oyun']]},
    'k3-ekle': {c: ['Zincirin sonuna bir kutu daha gerekiyor. Düğüm ekle düğmesine bas, Görevi seç.'], i: GO('@0:düğüm', 'dugum+')},
    'k3-haber': {c: ['Yeni kutunun listesinden haber görevini seç.'], i: GO('@0:listesinden', 'alan/gorev')},
    'k3-veren': {c: ['Haberi muhtar veriyor. Görev sağlayıcı kutusuna muhtar yaz.'], i: GO('@0:sağlayıcı', 'alan/veren')},
    'k3-alan': {c: [['Teslim alan bu kez başkası. Görev alıcı kutusuna bekci yaz, ç yerine c ile.', 'Teslim alan bu kez başkası. Görev alıcı kutusuna bekci yaz, çe yerine ce ile.']], i: GO('@0:alıcı', 'alan/alan')},
    'k3-bag': {c: ['Kemik kutusunun altındaki yuvarlağa, sonra haber kutusuna bas.'], i: [...GO('@0:yuvarlağa', 'cikis/2'), ['@0:haber', 'fare', 'panel:dugum/3']]},
    'k3-gec': {c: ['Zincir tamam. Şimdi üstten Diyaloglar bölümüne geç.'], i: GO('@0:diyaloglar', 'bolum/dialogues')},
    'k3-dugum': {c: ['Bekçinin diyaloğunu aç. Muhtar gönderdi yanıtını seç, altına Görev zinciri kutusu ekle.'], i: [['@0:bekçinin', 'fare', 'panel:kayit/bekci'], ['@0:yanıtını', 'fare', 'panel:dugum/2'], ['@0:zinciri', 'fare', 'panel:dugum+']]},
    'k3-zincir': {c: ['Kutu geldi. Hangi zincire bakacak? Listeden köyün zincirini seç.'], i: GO('@0:listeden', 'alan/zincir')},
    'k3-ozne': {c: ['Özne kutusuna bekci yaz. Zincirdeki alıcıyla harfi harfine aynı olsun.'], i: GO('@0:kutusuna', 'alan/kisi')},
    'k3-yanit': {c: ['Son bağ kaldı. Muhtar gönderdi yanıtının yuvarlağına, sonra yeni kutuya bas.'], i: [...GO('@0:yuvarlağına', 'cikis/2'), ['@0:yeni', 'fare', 'panel:dugum/4']]},
    'k3-al': {c: ['Her şey hazır. Muhtarla konuş, haber görevini al.'], i: GO('@0:muhtarla', 'npc/muhtar')},
    'k3-gotur': {c: ['Görev sende. Bekçiyle konuş, muhtar gönderdi de ve Tamamla düğmesine bas.'], i: GO('@0:bekçiyle', 'npc/bekci')},
    's3-yok': {c: ['Zincir hâlâ iki halkalı. Sonuna haber görevini ekle.'], i: PA('@0:sonuna')},
    's3-yalniz': {c: ['Bekçinin diyaloğu hazır, güzel! Zincire de haber kutusunu eklemen kaldı.'], i: PA('@0:zincire')},
    's3-isimsiz': {c: ['Haber zincirde ama kimin vereceği boş. Görev sağlayıcıya muhtar yaz.'], i: PA('@0:sağlayıcıya')},
    's3-veren': {c: ['Muhtar bu işi kendisinin saymıyor. Haber kutusunda Görev sağlayıcı tam olarak muhtar olmalı.'], i: PA('@0:sağlayıcı')},
    's3-ters': {c: ['Ok haberden çıkıyor, o yüzden haber başa geçti. Kemikten başlat, haberde bitir.'], i: PA('@0:kemikten')},
    's3-bagsiz': {c: ['Haber zincire bağlı değil, köye yeni gelen bile onu görüyor. Kemikten habere bir ok çek.'], i: PA('@0:kemikten')},
    's3-tepki': {c: ['Zincir kutusu bekçinin ilk sözüne bağlanmış. Oku muhtar gönderdi yanıtından çek.'], i: PA('@0:oku')},
    's3-bekci': {c: ['Bekçide zincir kutusu var ama yanıta bağlı değil. Muhtar gönderdi yanıtından ona bir ok çek.'], i: PA('@0:yanıtından')},
    's3-dugum': {c: ['Zincir tamam, muhtar haberi veriyor! Bekçi ise henüz bakmıyor. Onun diyaloğuna Görev zinciri kutusu ekle.'], i: PA('@0:diyaloğuna')},
    's3-alan': {c: ['Haberi teslim alan hâlâ muhtar. Zincirde haber kutusunun Görev alıcısını bekci yap.'], i: PA('@0:alıcısını')},
    's3-secim': {c: ['Bekçinin kutusunda hangi zincir olduğu seçilmemiş. Listeden köyün zincirini seç.'], i: PA('@0:listeden')},
    's3-ozne': {c: ['Bekçinin kutusunda Özne muhtar kalmış, bekçi kendini muhtar sanıyor. Oraya bekci yaz.'], i: PA('@0:özne')},
    's3-isim': {c: ['Bekçi elindeki işi tanımadı. Görev alıcı ve Özne harfi harfine aynı olmalı, ikisi de küçük harfle bekci.'], i: PA('@0:alıcı')},
    's3-odul': {c: ['Teslim tuttu ama pusula yok. Haber görevinin ödülünde bir pusula dursun.'], i: PA('@0:ödülünde')},
    's3-gotur': {c: ['Her şey yerinde! Muhtardan haberi al, bekçiye götür ve teslim et.'], i: GO('@0:muhtardan', 'npc/muhtar')},
    's3-goster': {gosteri: true, kurulum: G3, panel: 'chains/koy', ortam: O3, c: [
      ['Haber kutusunu ekliyorum. Veren muhtar, alan bekçi. Kemikten ona ok çekiyorum.', null, 0.3], ['Bekçinin diyaloğunda yanıtın altına zincir kutusu. Zincir köy, Özne bekçi.', null, 0.3], ['Yanıttan bağlayıp kapatıyorum. Muhtardan aldım.', null, 0.3], ['Bekçiye gittim, teslim ettim!', null, 0.8],
    ], i: [
      ['@0', 'panelbas', 'dugum+'], ['@0:kutusunu', 'panelbas', 'dugumtur/halka'], ['@0:ekliyorum', 'panelsec', 'alan/gorev', 'haber'], ['@0:muhtar', 'panelyaz', 'alan/veren', 'muhtar'], ['@0:bekçi', 'panelyaz', 'alan/alan', 'bekci'], ['@0:kemikten', 'panelbas', 'cikis/2'], ['@0:ok', 'panelbas', 'dugum/3'],
      ['@1', 'panelbas', 'bolum/dialogues'], ['@1:diyaloğunda', 'panelbas', 'kayit/bekci'], ['@1:yanıtın', 'panelbas', 'dugum/2'], ['@1:altına', 'panelbas', 'dugum+'], ['@1:zincir', 'panelbas', 'dugumtur/zincir'], ['@1:köy', 'panelsec', 'alan/zincir', 'koy'], ['@1:özne', 'panelyaz', 'alan/kisi', 'bekci'],
      ['@2', 'panelbas', 'cikis/2'], ['@2:bağlayıp', 'panelbas', 'dugum/4'], ['@2:kapatıyorum', 'panelkapat'], ['@2:kapatıyorum', 'kamera', ORTA, 1], ['@2:muhtardan', 'panelbas', 'npc/muhtar'], ['@2:aldım', 'panelbas', 'yanit/0'], ['@2!', 'panelbas', 'gorev/haber'],
      ['@3:gittim', 'panelbas', 'npc/bekci'], ['@3:teslim', 'panelbas', 'yanit/0'], ['@3!', 'panelbas', 'gorev/haber'],
    ]},
    // ---- 4. Soru ----
    's4-dogru': {c: ['Evet! Her teslimde bir artar. On kez getirene özel ödül bile verebilirsin.']},
    's4-bir': {c: ['Bir, yalnız ilk teslimden sonraki değer. Köpek iki kez daha doydu, satıra ne olur?']},
    's4-silinir': {c: ['Bu satır kalıcıdır, teslim onu silmez. Yalnız içindeki sayı değişir, nasıl?']},
    's4-ipucu': {c: ['O satır görevin adını değil, kaç kez teslim edildiğini tutar.']},
    // ---- 5. Kapı ----
    's5-dogru': {c: ['Dört hal, dört cevap. Kapı artık herkesi tanıyor!', ['Kapıya yürü, görevi al, bitir ve teslim et. Her seferinde kapıya yeniden git.', null, 4]], i: [['@0', 'kutla', 'oyun'], ...GO('@1:kapıya', 'yer/0')]},
    'k5-defter': {c: ['İlk soru deftere gider. Birinci yorumun yerine, defterdeki görev satırı sıfırdan büyük mü diye soran koşulu yaz.'], i: [['@0:yorumun', 'fare', 'editor'], ['@0:koşulu', 'fare', 'metin']]},
    'k5-kapi': {c: ['Koşul hazır. İçinde kapı satırını bir yap, sunucunun defterinde.'], i: [['@0:kapı', 'fare', 'editor'], ['@0:sunucunun', 'fare', 'metin']]},
    'k5-yok': {c: ['İkinci soru çantaya. Görev elinde değilse muhtarla konuş yazdır. Başına ünlem koymayı unutma.'], i: [['@0:ikinci', 'fare', 'editor']]},
    'k5-tamam': {c: ['Üçüncü soru, hedefler tamam mı? Tamamsa teslim et yazdır.'], i: [['@0:üçüncü', 'fare', 'editor']]},
    'k5-son': {c: ['Geriye tek hal kaldı. Hiçbiri tutmazsa sürüyor yazdır.'], i: [['@0:hiçbiri', 'fare', 'editor']]},
    'k5-yuru': {c: ['Kod hazır. Kapıya yürü ve ne yazdığına bak.'], i: GO('@0:kapıya', 'yer/0')},
    's5-hata': {c: ['Script bu satırda takıldı. Görev soruları görevler kutusuna, sayı sorusu deftere sorulur.'], i: [['@0:satırda', 'fare', '$yer']]},
    's5-emir': {c: ['Script takılıyor, emir adlarından birinin sonunda s harfi eksik. Hem görevler hem defter çoğul istenir.'], i: PA('@0:emir')},
    's5-canta': {c: ['Bu soruyu oyuncunun kendisine sormuşsun. Noktadan önce görevler kutusu dursun, çanta orada.'], i: PA('@0:görevler')},
    's5-acik': {c: ['Kapı görevi hiç almamış olana da açıldı. Defterdeki sayı sıfırdan büyük mü diye sor.'], i: PA('@0:defterdeki')},
    's5-erken': {c: ['Kapı görev teslim edilmeden açıldı. Hedeflerin tamam olması yetmez, kapıyı yalnız defter açsın.'], i: PA('@0:kapıyı')},
    's5-tuzak': {c: ['İşte tuzak! Teslim edilen görev çantadan çıkar, tamam mı sorusu artık hayır der. Kapıyı açan soru deftere gitsin.'], i: PA('@0:kapıyı')},
    's5-sira': {c: ['Teslim eden oyuncu ilk soruda takılıyor, çünkü görev artık elinde değil. Deftere bakan soruyu en başa al.'], i: PA('@0:deftere')},
    's5-oyuncu': {c: ['Kapı satırı oyuncunun defterine yazıldı, yayıcı ise sunucununkine bakıyor. Yazarken sunucunun defterini kullan.'], i: PA('@0:sunucunun')},
    's5-kapisiz': {c: ['Teslim edeni tanıdın ama kapı kıpırdamadı. Aynı yerde sunucunun kapı satırını bir yap.'], i: PA('@0:kapı')},
    's5-satir': {c: ['Teslim eden geldi, kapı kapalı kaldı. Görev satırının ve kapı satırının adını harfi harfine kontrol et.'], i: PA('@0:adını')},
    's5-defter': {c: ['Teslimden sonra görev elden çıkar, bu sorular onu bulamaz. En başa deftere bakan soruyu ekle.'], i: PA('@0:deftere')},
    's5-bos': {c: ['Kapı henüz kimseyle konuşmuyor. Birinci yorumla başla, teslim edeni defterden tanı.'], i: PA('@0:birinci')},
    's5-unlem': {c: ['Soru ters çalışıyor, muhtarla konuş yazısı görevi olana çıktı. Sorunun başına ünlem koy.'], i: PA('@0:ünlem')},
    's5-muhtar': {c: ['Teslim eden geçiyor, güzel! Görevi hiç almayana da muhtarla konuş diye bir yol göster.'], i: PA('@0:muhtarla')},
    's5-bitiren': {c: ['Bu emir sormaz, görevi hemen bitirir ve ödülü verir. Tamam mı diye soran emri kullan.'], i: PA('@0:soran')},
    's5-suruyor': {c: ['Görevi süren oyuncu ne yapacağını öğrenemedi. Son dala, içinde sürüyor geçen bir yazı koy.'], i: PA('@0:son')},
    's5-teslim': {c: ['Üç zombi bitti, oyuncu nereye gideceğini bilmiyor. Hedefler tamamsa teslim et yazdır.'], i: PA('@0:hedefler')},
    's5-goster': {gosteri: true, kurulum: G5(K0), panel: 'scripts/kapi', ortam: {...O5, varliklar: YAKIN('zombie', [-0.6, 1.6], [0.9, 1.9], [2.4, 1.6])}, c: [
      ['İlk soru deftere. Teslim ettiyse kapıyı açıyorum.', null, 0.3], ['Görev elinde değilse muhtara yolluyorum.', null, 0.3], ['Hedefler tamamsa teslim et, kalanına sürüyor diyorum.', null, 0.3], ['Kapatıp yürüyorum. Görevim yok, beni muhtara yolladı!', null, 0.8],
    ], i: [
      ['@0:ilk', 'degistir', 6, '    ' + NOT[0], D1.map((x) => '    ' + x).join('\n')], ['@1:görev', 'degistir', 11, '    ' + NOT[1], D2.map((x) => '    ' + x).join('\n')], ['@2:hedefler', 'degistir', 15, '    ' + NOT[2], D3.map((x) => '    ' + x).join('\n')], ['@2:kalanına', 'degistir', 19, '    ' + NOT[3], D4.map((x) => '    ' + x).join('\n')],
      ['@3:kapatıp', 'panelkapat'], ['@3:kapatıp', 'kamera', KAPIDA, 1], ['@3:yürüyorum', 'panelbas', 'yer/0'], ['@3:muhtara', 'fare', 'oyun'],
    ]},
    // ---- 6. Unvan ----
    's6-dogru': {c: ['Unvan deftere yazıldı, sunucu kapansa bile duruyor!', 'Muhtardan haberi al, bekçiye teslim et. Sonra sunucuya gir ve sohbete bak.', ['Haber zaten sendeyse eski halidir. Günlükten bırak, yeniden al.', null, 5]], i: [['@0', 'kutla', 'oyun'], ['@1:sunucuya', 'fare', 'panel:giris'], ['@1:sohbete', 'fare', 'sohbet']]},
    'k6-bitti': {c: ['Haber görevinde en aşağı kaydır, Tamamlandığında satırına bas.'], i: [['@0:aşağı', 'fare', 'editor'], ...GO('@0:satırına', 'alan/bitti')]},
    'k6-durum': {c: ['Ekle düğmesine bas ve türlerden durumu seç.'], i: GO('@0:ekle', 'blok+')},
    'k6-anahtar': {c: ['Durum anahtarına unvan yaz, küçük harfle.'], i: GO('@0:anahtarına', 'alan/anahtar')},
    'k6-deger': {c: ['Değer kutusuna Köyün Koruyucusu yaz.'], i: GO('@0:değer', 'alan/deger')},
    'k6-hedef': {c: ['Hedef genel duruyor, öyle kalırsa unvan herkesin olur. Özneyi seç.'], i: GO('@0:hedef', 'alan/hedef')},
    'k6-gec': {c: ['Görev tarafı bitti. Tamam de ve Scriptler bölümüne geç.'], i: [['@0:tamam', 'fare', 'panel:bitti'], ...GO('@0:scriptler', 'bolum/scripts')]},
    'k6-oku': {c: ['Karşılama scriptini aç. Oyuncunun defterinden unvan yazısını oku ve bir kutuya koy.'], i: [['@0:karşılama', 'fare', 'panel:kayit/karsila'], ['@0:oku', 'fare', 'editor']]},
    'k6-dur': {c: ['Unvan okundu. Altına, unvan boşsa duran satırı ekle.'], i: [['@0:altına', 'fare', 'editor']]},
    'k6-yaz': {c: ['Son satır duyuru. Unvanı ve oyuncunun adını herkese gönder.'], i: [['@0:duyuru', 'fare', 'editor']]},
    'k6-gir': {c: ['Hepsi hazır. Haberi muhtardan al, bekçiye teslim et, sonra sunucuya gir.'], i: [['@0:muhtardan', 'fare', 'panel:npc/muhtar'], ['@0:bekçiye', 'fare', 'panel:npc/bekci'], ...GO('@0:sunucuya', 'giris')]},
    's6-hata': {c: ['Giriş scripti bu satırda takıldı. Unvan oyuncunun kendisine değil, defterine sorulur.'], i: [['@0:satırda', 'fare', '$yer']]},
    's6-genel': {c: ['Unvan sunucunun defterine yazıldı, yani herkesin oldu. Durum bloğunda hedefi özne yap.'], i: PA('@0:durum')},
    's6-olay': {c: ['Unvan bloğu başka bir satırda duruyor. Görev bitince yazılsın istiyorsan yeri Tamamlandığında satırıdır.'], i: PA('@0:yeri')},
    's6-harf': {c: ['Blok var ama haber bitince çalışmadı. Haber görevinde durduğuna ve anahtarın küçük harfle unvan olduğuna bak.'], i: PA('@0:haber')},
    's6-anahtar': {c: ['Değer başka bir satıra yazılıyor. Durum anahtarı tam olarak unvan olmalı.'], i: PA('@0:durum')},
    's6-blok': {c: ['Tamamlandığında satırı çalışıyor ama deftere unvan yazmıyor. Eklediğin bloğu açıp içine bak.'], i: PA('@0:bloğu')},
    's6-yarim': {c: ['Karşılama hazır, güzel! Unvanı deftere yazan kimse yok. Haber görevinin Tamamlandığında satırına durum ekle.'], i: PA('@0:haber')},
    's6-yok': {c: ['Görev bitiyor ama defterde unvan yok. Haber görevinin Tamamlandığında satırına bir durum bloğu ekle.'], i: PA('@0:tamamlandığında')},
    's6-deger': {c: ['Unvan satırı açılmış, içinde beklediğim yazı yok. Değere Köyün Koruyucusu yaz.'], i: PA('@0:değere')},
    's6-ad': {c: ['Herkes unvanı gördü ama kimin olduğunu bilmiyor. Yazıya oyuncunun adını da ekle.'], i: PA('@0:adını')},
    's6-ters': {c: ['Koşul tersine çalışıyor, unvanı olan duruyor, olmayan duyuruluyor. Başına ünlem koy.'], i: PA('@0:ünlem')},
    's6-sessiz': {c: ['Unvanı olmayan girince de yazı çıktı. Göndermenin üstüne, unvan boşsa duran satırı koy.'], i: PA('@0:üstüne')},
    's6-tek': {c: ['Yazıyı yalnız giren oyuncu gördü. Herkes görsün diye göndermeyi oyuncudan değil, olayın kendisinden yap.'], i: PA('@0:herkes')},
    's6-karsila': {c: ['Unvan artık deftere yazılıyor! Şimdi karşılama scriptini aç, unvanı oku ve herkese duyur.'], i: PA('@0:karşılama')},
    's6-sunucu': {c: ['Unvan oyuncunun defterinde, script ise sunucununkine bakıyor. Oyuncunun defterinden oku.'], i: PA('@0:oyuncunun')},
    's6-gormedi': {c: ['Unvan defterde ama sohbete çıkmadı. Scriptte okuduğun satırın adı unvan olmalı, yazı olarak okunmalı.'], i: PA('@0:scriptte')},
    's6-goster': {gosteri: true, kurulum: G6, panel: 'quests/haber', ortam: {...O3, kontrol: ['npc', 'giris', 'gunluk', 'sohbet'], defterGoster: true}, c: [
      ['Tamamlandığında satırına durum ekliyorum.', null, 0.2], ['Anahtar unvan, değer Köyün Koruyucusu, hedef özne.', null, 0.2], ['Karşılama scriptinde unvanı okuyorum. Boşsa duruyorum, doluysa herkese yazıyorum.', null, 0.2], ['Kapatıp haberi alıyorum, bekçiye teslim ediyorum.', null, 0.4], ['Şimdi yeniden giriyorum. Herkes gördü!', null, 1.2],
    ], i: [
      ['@0:satırına', 'panelbas', 'alan/bitti'], ['@0:durum', 'panelbas', 'blok+'], ['@0:ekliyorum', 'panelbas', 'tur/state'], ['@1:unvan', 'panelyaz', 'alan/anahtar', 'unvan'], ['@1:köyün', 'panelyaz', 'alan/deger', UNV, 1], ['@1:özne', 'panelsec', 'alan/hedef', 'subject'], ['@1!', 'panelbas', 'bitti'],
      ['@2', 'panelbas', 'bolum/scripts'], ['@2:scriptinde', 'panelbas', 'kayit/karsila'], ['@2:unvanı', 'ekle', 3, '    ' + OKU6], ['@2:boşsa', 'ekle', 5, '    ' + DUR6], ['@2:herkese', 'ekle', 6, '\n    ' + DE6],
      ['@3:kapatıp', 'panelkapat'], ['@3:kapatıp', 'kamera', ORTA, 1], ['@3:haberi', 'panelbas', 'npc/muhtar'], ['@3:haberi', 'panelbas', 'yanit/0'], ['@3:alıyorum', 'panelbas', 'gorev/haber'], ['@3:bekçiye', 'panelbas', 'npc/bekci'], ['@3:teslim', 'panelbas', 'yanit/0'], ['@3!', 'panelbas', 'gorev/haber'], ['@4-6', 'panelbas', 'konusma/kapat'], ['@4:yeniden', 'panelbas', 'giris'], ['@4:gördü', 'fare', 'sohbet'],
    ]},
    // ---- 7. Kendi oyununda ----
    's7-dogru': {c: ['Beşi de tamam! Kendi köyünde de işler artık sırayla açılıyor.'], i: [['@0', 'kutla', 'oyun']]},
  },
  dene: {
    1: [
      ['k1-ekle', [IPU]], ['s1-yok', [KAPAT, SEL]], ['k-panel', [IPU]], ['k1-sec', [AC, ...E(2, 'gorev'), IPU]], ['s1-bag', [KAPAT]], ['k1-bag', [AC, ...B('dugum/4'), sec('alan/gorev', 'koruyucu'), IPU]], ['s1-tepki', [...O(1, 4), KAPAT]],
      ['s1-obur', [BAS, ...KG, ...O(3, 4), KAPAT]], ['s1-ters', [BAS, ...KG, ...O(4, 2), KAPAT]], ['s1-metin', [BAS, ...KG, ...O(2, 4), ...B('dugum/2'), yaz('alan/metin', 'Merhaba'), KAPAT]], ['s1-giris', [BAS, ...KG, ...O(2, 4), ...B('dugum/4', 'giris-yap'), KAPAT]], ['s1-sec', [BAS, ...E(2, 'gorev'), ...O(2, 4), KAPAT]], ['s1-zincir', [BAS, ...E(2, 'zincir'), ...O(2, 4), KAPAT]],
      ['s1-hedef', [BAS, ...KG, ...O(2, 4), ...B('bolum/quests', 'kayit/koruyucu'), yaz('hedef/0/alan/n', '5'), KAPAT]], ['s1-odul', [AC, yaz('hedef/0/alan/n', '3'), yaz('oduller/0/n', '1'), KAPAT]], ['k-kapat', [BAS, ...KG, ...O(2, 4), IPU]], ['s1-konus', [KAPAT]], ['k-konus', [IPU]], ['k1-kabul', [...B('npc/muhtar'), IPU]], ['s1-dogru', B('yanit/0', 'gorev/koruyucu')],
    ],
    2: [
      ['k2-ekle', [IPU]], ['s2-yok', [KAPAT, SEL]], ['k-panel', [IPU]], ['k2-kutu', [AC, ...HAL(), IPU]], ['s2-bos', [KAPAT]], ['s2-ayni', [AC, ...B('dugum/2'), sec('alan/gorev', 'koruyucu'), KAPAT]], ['k2-veren', [AC, ...B('dugum/2'), sec('alan/gorev', 'kemik'), IPU]], ['s2-isimsiz', [KAPAT]], ['s2-harf', [AC, ...B('dugum/2'), yaz('alan/veren', 'Muhtar'), KAPAT]], ['s2-veren', [AC, ...B('dugum/2'), yaz('alan/veren', 'koy'), KAPAT]],
      ['k2-alan', [AC, ...B('dugum/2'), yaz('alan/veren', 'muhtar'), IPU]], ['k2-bag', [yaz('alan/alan', 'muhtar'), IPU]], ['s2-bagsiz', [KAPAT]], ['s2-ters', [AC, ...O(2, 1), KAPAT]], ['s2-cember', [AC, ...O(1, 2), KAPAT]], ['s2-ilk', [BAS, ...K2, ...O(1, 2), ...B('dugum/1'), yaz('alan/veren', 'bekci'), KAPAT]], ['s2-alan', [BAS, ...HAL('kemik', 'muhtar'), ...O(1, 2), KAPAT]], ['s2-kendi', [BAS, ...K2, ...B('alan/kendi'), ...O(1, 2), KAPAT]],
      ['k-kapat', [BAS, ...K2, ...O(1, 2), IPU]], ['s2-konus', [KAPAT]], ['k-konus', [IPU]], ['k2-kabul', [...B('npc/muhtar'), IPU]], ['s2-dogru', B('yanit/0', 'gorev/koruyucu')],
    ],
    3: [
      ['k3-ekle', [IPU]], ['s3-yok', [KAPAT, SEL]], ['k-panel', [IPU]], ['k3-haber', [AC, ...HAL(), IPU]], ['k3-veren', [sec('alan/gorev', 'haber'), IPU]], ['s3-isimsiz', [KAPAT]], ['s3-veren', [AC, ...B('dugum/3'), yaz('alan/veren', 'bekci'), KAPAT]], ['k3-alan', [AC, ...B('dugum/3'), yaz('alan/veren', 'muhtar'), IPU]], ['k3-bag', [yaz('alan/alan', 'bekci'), IPU]], ['s3-bagsiz', [KAPAT]], ['s3-ters', [AC, ...O(3, 2), KAPAT]],
      ['k3-gec', [BAS, ...K3, IPU]], ['s3-dugum', [KAPAT]], ['k3-dugum', [AC, ...B('bolum/dialogues'), IPU]], ['k3-zincir', [...B('kayit/bekci'), ...E(2, 'zincir'), IPU]], ['s3-bekci', [KAPAT]], ['k3-ozne', [AC, ...B('dugum/4'), sec('alan/zincir', 'koy'), IPU]], ['k3-yanit', [yaz('alan/kisi', 'bekci'), IPU]], ['s3-tepki', [...O(1, 4), KAPAT]],
      ['s3-secim', [BAS, ...K3, ...BKD, yaz('alan/kisi', 'bekci'), ...O(2, 4), KAPAT]], ['s3-ozne', [AC, ...B('dugum/4'), sec('alan/zincir', 'koy'), yaz('alan/kisi', 'muhtar'), KAPAT]], ['s3-isim', [AC, ...B('dugum/4'), yaz('alan/kisi', 'Bekçi'), KAPAT]], ['s3-alan', [AC, ...B('dugum/4'), yaz('alan/kisi', 'bekci'), ...KO3, yaz('alan/alan', 'muhtar'), KAPAT]],
      ['s3-odul', [AC, ...B('dugum/3'), yaz('alan/alan', 'bekci'), ...B('bolum/quests', 'kayit/haber'), sec('oduller/0/id', 'bread'), KAPAT]], ['s3-yalniz', [BAS, ...BKD, sec('alan/zincir', 'koy'), yaz('alan/kisi', 'bekci'), ...O(2, 4), KAPAT]], ['k-kapat', [BAS, ...K3, ...BKD, sec('alan/zincir', 'koy'), yaz('alan/kisi', 'bekci'), ...O(2, 4), IPU]], ['s3-gotur', [KAPAT]], ['k3-al', [IPU]], ['k3-gotur', [...B('npc/muhtar', 'yanit/0', 'gorev/haber'), IPU]], ['s3-dogru', B('npc/bekci', 'yanit/0', 'gorev/haber')],
    ],
    4: [['s4-ipucu', [IPU]], ['s4-bir', 1], ['s4-silinir', 2], ['s4-dogru', 0]],
    5: [
      ['k5-defter', [IPU]], ['s5-bos', [KAPAT, ...B('yer/0')]], ['k-panel', [IPU]], ['k5-kapi', [AC, kod(KAPI(DAL(DEFTER, SOYLE('Geç')))), IPU]], ['s5-kapisiz', [KAPAT]], ['k5-yok', [AC, kod(KAPI(D1)), IPU]], ['s5-muhtar', [KAPAT]], ['k5-tamam', [AC, kod(KAPI(D1, D2)), IPU]], ['s5-suruyor', [KAPAT]], ['k5-son', [AC, kod(KAPI(D1, D2, D3)), IPU]], ['s5-teslim', [kod(KAPI(D1, D2, D4)), KAPAT]],
      ['s5-acik', [AC, kod(K5.map((x) => x.replace('> 0', '>= 0'))), KAPAT]], ['s5-erken', [AC, kod(KAPI(D1, D2, DAL(TAMSA, AC5, SOYLE('teslim et')), D4)), KAPAT]], ['s5-tuzak', [AC, kod(KAPI(DAL('if (gorevler.isComplete("koruyucu"))', AC5, SOYLE('Geç')), D2, D4)), KAPAT]], ['s5-sira', [AC, kod(KAPI(DAL(YOKSA.slice(5), SOYLE('muhtarla konuş')), DAL('else ' + DEFTER, AC5), D3, D4)), KAPAT]], ['s5-oyuncu', [AC, kod(K5.map((x) => x.replace('c.getServer()', 'p'))), KAPAT]],
      ['s5-satir', [AC, kod(K5.map((x) => x.replace('"kapi_acik"', '"kapi"'))), KAPAT]], ['s5-defter', [AC, kod(KAPI(DAL(YOKSA.slice(5), SOYLE('muhtarla konuş')), D3, D4)), KAPAT]], ['s5-unlem', [AC, kod(K5.map((x) => x.replace('!gorevler', 'gorevler'))), KAPAT]], ['s5-bitiren', [AC, kod(K5.map((x) => x.replace('isComplete', 'complete'))), KAPAT]], ['s5-emir', [AC, kod(K5.map((x) => x.replace('getQuests', 'getQuest'))), KAPAT]], ['s5-canta', [AC, kod(K5.map((x) => x.replace('gorevler.has', 'p.has'))), KAPAT]], ['s5-hata', B('yer/0')],
      ['k-kapat', [AC, kod(K5), IPU]], ['s5-dogru', [KAPAT]],
    ],
    6: [
      ['k6-bitti', [IPU]], ['s6-yok', [KAPAT, SEL]], ['k-panel', [IPU]], ['k6-durum', [AC, ...B('alan/bitti'), IPU]], ['k6-anahtar', [...B('blok+', 'tur/state'), IPU]], ['k6-deger', [yaz('alan/anahtar', 'unvan'), IPU]], ['k6-hedef', [yaz('alan/deger', UNV), IPU]], ['s6-genel', [BIT, KAPAT]], ['k6-gec', [AC, ...B('alan/bitti', 'blok/0'), sec('alan/hedef', 'subject'), IPU]], ['s6-karsila', [BIT, KAPAT]],
      ['k6-oku', [AC, ...KS, IPU]], ['k6-dur', [kod(F(P1, OKU6)), IPU]], ['k6-yaz', [kod(F(P1, OKU6, DUR6)), IPU]], ['s6-tek', [kod(K6(OKU6, DUR6, DE6.replace('c.', 'p.'))), KAPAT]], ['s6-ad', [AC, kod(K6(OKU6, DUR6, 'c.send(unvan + " geldi");')), KAPAT]], ['s6-sessiz', [AC, kod(K6(OKU6, '')), KAPAT]], ['s6-ters', [AC, kod(K6(OKU6, 'if (unvan) return;')), KAPAT]], ['s6-sunucu', [AC, kod(K6(OKU6.replace('p.', 'c.getServer().'))), KAPAT]], ['s6-gormedi', [AC, kod(K6(OKU6.replace('"unvan"', '"Unvan"'))), KAPAT]], ['s6-hata', [AC, kod(K6(OKU6.replace('.getStates()', ''))), KAPAT]],
      ['s6-yarim', [BAS, ...KS, kod(K6()), KAPAT]], ['s6-anahtar', [BAS, ...BD6(UNV, 'subject', 'nam'), KAPAT]], ['s6-harf', [BAS, ...BD6(UNV, 'subject', 'Unvan'), KAPAT]], ['s6-deger', [BAS, ...BD6('Koruyucu'), KAPAT]], ['s6-olay', [BAS, ...BD6(UNV, 'subject', 'unvan', 'alan/red'), KAPAT]], ['s6-blok', [BAS, ...B('alan/bitti', 'blok+', 'tur/sound'), BIT, KAPAT]], ['k-kapat', [BAS, ...BD6(UNV), ...KS, kod(K6()), IPU]], ['s6-dogru', [KAPAT]],
    ],
  },
});
