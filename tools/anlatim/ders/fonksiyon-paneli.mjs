// 109. ders: fonksiyon düğümleri. Döndür, true tuzağı, Koşul ve min, tek hesap, zincir, liste, koşula durumdan geçmek. Sahne: mutfaktaki tartı. Biçim: ../OKU.md (panel adımları)
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const TEK = (h) => new RegExp(`(?<![\\p{L}\\p{N}_])${h}(?![\\p{L}\\p{N}_])`, 'gu');
const SOZ = [['mp event trigger', 'em pi, ivent trigır,'], ['true', 'tru'], ['floor', 'flor'], ['create', 'kıriyeyt'], ['state', 'steyt'], ['subject', 'sabcekt'], ['odul', 'ödül'], ['gorev', 'görev'], ['sandik', 'sandık'], ['boss_odulu', 'boss ödülü'], ['return', 'ritörn'], ['executeFunction', 'eksekyut fankşın'], ['setNumber', 'set nambır'], ['altin', 'altın'], ['sira', 'sıra'], ['mp', 'em pi']].map(([a, b]) => [TEK(a), b]);
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kurulumlar (adımların başıyla birebir) ----
const M = (l) => l.join('\n') + '\n', DUR = (no, deger, x, y) => ({no, tur: 'dondur', x, y, deger}), IF = (no, ifade, x, y) => ({no, tur: 'kosul', x, y, ikili: true, kosul: {kip: 'ifade', bloklar: [], ifade}}), TET = (no, fonksiyon, ad) => ({no, tur: 'tetik', x: 90, y: 20, tetik: [{tur: 'script', siklik: 1, ad, fonksiyon, satirici: false, kod: ''}]});
const FN = (ana, dugum, bag, girdiler = 'seviye', ciktilar = 'altın sayısı', test = '{seviye:5}') => ({ana, dugum, bag, girdiler, ciktilar, test});
const KISA = () => M(['function main(c)', '{', '    var p = c.getSubject();', '', ...[5, 30].map((n) => `    p.send("${n}. seviyenin ödülü: " + c.executeFunction("odul", "{seviye:${n}}"));`), '}']);
const ODUL = () => FN(1, [IF(1, 'seviye < 10', 90, 20), DUR(2, '5', 10, 130), {no: 3, tur: 'hesap', x: 170, y: 130, islem: 'min', a: 'seviye * 2', b: '40', cikti: 'altin'}, DUR(4, 'altin', 170, 230)], [[1, 2], [1, 3], [3, 4]]);
const FORMUL = (n, uc) => ['var s = c.getSubject().getXpLevel();', '', uc ? `ver(c, (s < 10 ? 5 : Math.min(s * 2, ${n})) * 3);` : `ver(c, s < 10 ? 5 : Math.min(s * 2, ${n}));`], IS_ = (ad, ...ic) => [`function ${ad}`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'];
const VER = (esya, ek) => IS_('ver(c, n)', `c.getSubject().giveItem(mappet.createItem("minecraft:${esya}", n));`, `c.getSubject().send("${ek.replace('#', '" + n + "')}");`), ARALI = (...l) => l.flatMap((x, i) => (i ? ['', ...x] : x));
const SORU4 = 'c.executeFunction("odul", "{seviye:" + c.getSubject().getXpLevel() + "}")', VER4 = VER('gold_ingot', '§6# altın');
const S4 = ARALI(IS_('sandik(c)', ...FORMUL(40)), IS_('gorev(c)', ...FORMUL(30)), IS_('boss(c)', ...FORMUL(40, true)), VER4), KOPRU = (soru = SORU4, bas = 'return ') => IS_('seviyeOdulu(c)', `${bas}${soru};`);
const C4 = (o = {}) => ARALI(o.kopru ?? KOPRU(), IS_('sandik(c)', ...[o.sandik ?? 'ver(c, seviyeOdulu(c));'].flat()), IS_('gorev(c)', ...[o.gorev ?? 'ver(c, seviyeOdulu(c));'].flat()), IS_('boss(c)', ...[o.boss ?? 'ver(c, seviyeOdulu(c) * 3);'].flat()), VER4);
const K1 = {functions: {}, scripts: {dene: KISA()}}, K2 = {functions: {odul: FN(1, [{no: 1, tur: 'hesap', x: 90, y: 20, islem: 'multiply', a: 'seviye', b: '2', cikti: 'carpim'}, DUR(2, 'carpim + 3', 90, 150)], [])}, scripts: {dene: KISA()}};
const K3 = {functions: {odul: FN(null, [], [])}, scripts: {dene: KISA()}}, OLAY4 = Object.fromEntries(['sandik', 'gorev', 'boss'].map((x) => [x, {ana: 1, dugum: [TET(1, x, 'odul_ver')], bag: []}])), K4 = {functions: {odul: ODUL()}, events: OLAY4, scripts: {odul_ver: M(S4)}};
const K5 = {functions: {odul: ODUL()}, scripts: {dene: M(IS_('main(c)', 'c.getSubject().send("Boss ödülü: " + c.executeFunction("boss_odulu", "{seviye:12}"));'))}};
const K6 = {functions: {unvan: FN(null, [], [], 'seviye', 'unvan', '{seviye:25}')}, scripts: {dene: M(IS_('main(c)', 'for (var s = 5; s < 30; s += 10)', '{', '    c.getSubject().send(s + ". seviye: " + c.executeFunction("unvan", "{seviye:" + s + "}"));', '}'))}};
const KOMUT = (no, x, yazi) => ({no, tur: 'komut', x, y: 250, komut: `tellraw @s {"text":"${yazi}"}`}), KAPI = (ifade, ac, yok) => ({ana: 2, dugum: [IF(2, ifade, 90, 130), KOMUT(3, 10, ac), KOMUT(4, 170, yok)], bag: [[2, 3], [2, 4]]});
const K8 = {functions: {odul: ODUL()}, events: {kapi: KAPI('', 'Kapı açık, geç.', 'Henüz erken.')}};
export const KURULUM = {1: K1, 2: K2, 3: K3, 4: K4, 5: K5, 6: K6, 8: K8};
const O = (o) => ({kip: 0, konum: [0.5, 1.5], seviye: 12, kontrol: ['sohbet'], ...o}), O1 = O(), O4 = O({kontrol: ['sohbet', 'seviye']}), O8 = O({kontrol: ['sohbet', 'seviye'], defterGoster: true});
// ---- Gösteriler: aşçının mutfağı ----
const ELMA = (ana, dugum, bag = [], test = '{can:12}') => FN(ana, dugum, bag, 'can', 'elma sayısı', test), ASCI = (a, b) => ({asci: M(IS_('main(c)', 'var p = c.getSubject();', '', ...[a, b].map((n) => `p.send("Canı ${n} olana: " + c.executeFunction("elma", "{can:${n}}"));`)))});
const YALIN = () => ELMA(1, [DUR(1, '20 - can', 90, 20)]), CAN = 'c.getSubject().getHp()', SORU = `c.executeFunction("elma", "{can:" + ${CAN} + "}")`;
const E1 = {functions: {}, scripts: ASCI(12, 18)}, E2 = {functions: {elma: ELMA(1, [{no: 1, tur: 'hesap', x: 90, y: 20, islem: 'subtract', a: '20', b: 'can', cikti: 'eksik'}, DUR(2, 'eksik + 1', 90, 150)], [[1, 2]])}, scripts: ASCI(12, 18)}, E3 = {functions: {elma: ELMA(null, [])}, scripts: ASCI(3, 18)};
const E1B = {functions: {elma: YALIN()}, scripts: ASCI(12, 18)}, NOBET = ARALI(IS_('sabah(c)', `ver(c, 20 - ${CAN});`), IS_('aksam(c)', `ver(c, 15 - ${CAN});`), VER('apple', '§a# elma'));
const E4 = {functions: {elma: YALIN()}, events: Object.fromEntries(['sabah', 'aksam'].map((x) => [x, {ana: 1, dugum: [TET(1, x, 'mutfak')], bag: []}])), scripts: {mutfak: M(NOBET)}};
const E5 = {functions: {elma: YALIN()}, scripts: {asci: M(IS_('main(c)', 'c.getSubject().send("Yolluk: " + c.executeFunction("yolluk", "{can:12}"));'))}};
const E6 = {functions: {yemek: FN(null, [], [], 'gun', 'yemek adı', '{gun:1}')}, scripts: {asci: M(IS_('main(c)', 'c.getSubject().send("Bugün: " + c.executeFunction("yemek", "{gun:1}"));'))}};
const E8 = {functions: {elma: YALIN()}, events: {revir: KAPI('elma(can) >= 5', 'İçeri gel.', 'Sen iyisin.')}}, YAZAN = (ad, bilgi, al) => `c.getSubject().getStates().setNumber("${ad}", c.executeFunction("${ad}", "{${bilgi}:" + c.getSubject().${al}() + "}"));`, YAZ8 = YAZAN('odul', 'seviye', 'getXpLevel'), YAZE = YAZAN('elma', 'can', 'getHp');
const SONUC = {...K4, scripts: {odul_ver: M(C4())}}, TETIKLE = (ad) => '/mp event trigger @p ' + ad;
// ---- Tahta: mutfak. x artı sol, x eksi sağ taraftır; tartı ortada ----
const KUP = (ad, x1, y1, z1, x2, y2, z2) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([ad, x, y, z]); return l; };
const TARTI = (ad) => [[ad, 0, 64, 7]], USTU = (ad) => [[ad, 0, 65, 7]];
const MUTFAK = [...KUP('air', -10, 64, 1, 10, 70, 12), ...KUP('planks', -7, 63, 5, 7, 63, 11), ...KUP('brick_block', -7, 64, 11, 7, 67, 11), ...KUP('log', -7, 64, 10, -7, 67, 10), ...KUP('log', 7, 64, 10, 7, 67, 10), ...[-5, -4, 4, 5].map((x) => ['lit_furnace', x, 64, 10]), ['cauldron', -3, 64, 10], ['chest', 3, 64, 10], ['crafting_table', 6, 64, 10], ['hay_block', -6, 64, 10], ...KUP('bookshelf', -1, 66, 10, 1, 66, 10), ...[-4, 4].map((x) => ['glowstone', x, 67, 10]), ...TARTI('iron_block')];
const KIM = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 0, ...o});
const OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 4, bak: [[0, 0.5, 0.6, 0, 1]], ...o}), B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), ALTI = (l) => l.map(([yazi, r, an, son]) => B(0, 1920, 890, yazi, 110, r, an, son));
const KUTU = (x, y, boy, ad, r, an, deger, son) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger: deger.map(([z, v]) => [z, v.padStart(3 + v.length / 2).padEnd(6)]), ...(son ? {gizle: son} : {})});
/** Düğüm: üstündeki kutudan inen ok ve renkli levha */
const DUG = (x, kat, yazi, r, an, son) => ({t: 'etiket', x, y: kat ? 80 + kat * 200 : 190, yer: 'alt', uzak: kat ? 110 : 0, punto: 56, yazi, r, an, ...(son ? {son} : {})});
// ---- Kısa yollar ----
const IS = (z, ...l) => [...l.map((y) => [z, 'fare', 'panel:' + y]), [z, 'isaret', 'panel:' + l[l.length - 1]]], KUT = ['@0', 'kutla', 'oyun'], BAS = (z, ...l) => l.map((x) => [z, 'panelbas', x]), YAZ = (z, yol, m, sil) => [z, 'panelyaz', yol, m, ...(sil ? [sil] : [])], SEC = (z, yol, m) => [z, 'panelsec', yol, m];
/** Yeni düğüm ve ok */
const DGM = (z, tur) => BAS(z, 'dugum+', 'dugumtur/' + tur), OK = (z, a, b_) => BAS(z, 'cikis/' + a, 'dugum/' + b_), CAL = (z) => BAS(z, 'bolum/scripts', 'calistir');
const ACIK = {acik: true}, SON = {kod: '^$'}, YAP = (r) => ({yapti: r}), PANEL = {ad: 'k-panel', bitti: ACIK}, DENE = {ad: 'k-dene', bitti: SON};
// ---- Kurulumun JSON yazısındaki yerler. BAG: bağlar listesi ----
const BAG = '"bag":\\[[^"]*', DN = '"tur":"dondur"', KNO = '"no":(\\d+),"tur":"kosul".*' + BAG, TNO = '"no":(\\d+),"tur":"tetik".*' + BAG, FONK = (ad) => `function ${ad}(?:(?!function ).)*`, NED = "dene'yi seç", TIR = '(?:\\\\"|\')';
const b = (...l) => l.map((x) => ['bas', x]), yaz = (p, m) => ['yaz', p, m], sec = (p, m) => ['sec', p, m], IPU = ['ipucu'], KAP = ['bas', 'kapat'], AC = ['bas', 'panelAc'], BSN = ['bas', 'bastan'], ok = (a, c) => b('cikis/' + a, 'dugum/' + c), ekle = (tur) => b('dugum+', 'dugumtur/' + tur), SOH = (...l) => l.map((x) => ['sohbet', TETIKLE(x)]), CALIS = b('bolum/scripts', 'kayit/dene', 'calistir'), FNK = (ad) => b('bolum/functions', 'kayit/' + ad);
const YENI = (ad) => [...b('+'), yaz('ad', ad), ...b('tamam')], ADI = (ad) => [...b('adlandir'), yaz('ad', ad), ...b('tamam')], IFADE = (x) => [...b('dugum/2'), yaz('alan/kosul', x)], DOGRU8 = 'state("odul", subject) >= 20', UNVAN = [[['liste', 'unvanlar'], ['deger', 'Çırak,Kalfa,Usta']], [['a', 'seviye / 10'], ['cikti', 'sira']], [['liste', 'unvanlar'], ['deger', 'sira'], ['cikti', 'unvan']]].map((l) => l.map(([x, y]) => yaz('alan/' + x, y)));

export default ders(oku({
  slug: 'fonksiyon-paneli', no: 109, seviye: 'zor', baslik: 'Fonksiyon düğümleri',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 4, kurulum: SONUC, ortam: O4, duzen: 'oyun', on: 0.8, art: 1.4, c: [
      'Sandık, görev, boss. Üç ayrı ödül var, ama hesap tek bir yerde duruyor.',
      ['O tek yerde, seviyenin iki katını üç katı yapıyorum.', null, 0.2],
      ['Bak, üçü birden değişti. Hiçbirinin koduna dokunmadım!', null, 0.3],
    ], i: [['@0', 'sohbetyaz', TETIKLE('sandik')], ['@0:ama', 'fare', 'sohbet'], ['@1-10', 'panelac', 'functions/odul'], ...BAS('@1:tek', 'dugum/3'), YAZ('@1:üç', 'alan/a', '3', 1), ['@1!', 'panelkapat'], ...['sandik', 'gorev', 'boss'].map((x) => ['@1!', 'sohbetyaz', TETIKLE(x)]), ['@2', 'fare', 'sohbet'], ['@2:dokunmadım', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: E1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Olay bir iş yapar. Fonksiyon ise bir soruya cevap verir.',
      'Bugün hesabını tek yere toplayacak, ona scriptten, olaydan, hatta bir koşuldan soracaksın. Cevap true gelirse nereye bakacağını da bileceksin.',
    ], perde: {gorsel: GIRIS(109, 'Zor', 'Fonksiyon düğümleri', [['Hesabı tek yere toplamak', '@1:hesabını'], ['Scriptten ve olaydan sormak', '@1:scriptten'], ['Cevabı koşulda kullanmak', '@1:koşuldan'], ['true gelirse nereye bakılır?', '@1:true']])}},
    // ---- 1: girdi ve Döndür ----
    {ad: 'tarti', kisim: 'anlat', bolum: 'Mutfaktaki tartı', gosteri: true, adim: 1, kurulum: E1, ortam: O1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Kalabalık bir mutfak düşün. Ortada tek bir tartı var. Üstüne bir şey koyarsın, sana bir sayı söyler.',
      'Fırıncı da ona sorar, çorbacı da. Tartı yemek yapmaz, yalnız cevap verir.',
      'Ayarı bozulursa bir kez düzeltirsin, herkes doğru tartar. Panelde bu tartının yeri, Fonksiyonlar bölümüdür.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'Mutfak', {bak: [[0, 0.5, 2.4, 0, 4]], ek: [[0, MUTFAK], ['@0:üstüne', USTU('melon_block')], ['@1', USTU('air')], ['@1:sorar', USTU('hay_block')], ['@1:çorbacı', USTU('pumpkin')], ['@2', [...USTU('air'), ...TARTI('coal_block')]], ['@2:düzeltirsin', TARTI('iron_block')], ['@2:herkes', USTU('hay_block')]], parcacik: [['@2:düzeltirsin', 'crit', 0, 65.4, 7, 22, 0.5, 0.1]],
        canlilar: [KIM('Aşçı', 2.6, 8.9, {yon: 180, yol: [['@0:üstüne', 2.6, 8.9], ['@0:koyarsın', 1.7, 7.4], ['@0:söyler', 1.7, 7.4], ['@1', 3, 9.2], ['@2', 3, 9.2], ['@2:bozulursa', 1.7, 7.6]], salla: ['@0:koyarsın', '@2:düzeltirsin']}), KIM('Fırıncı', 5.4, 8, {yol: [['@1:fırıncı', 5.4, 8], ['@1:ona', 1.9, 6.6], ['@2', 1.9, 6.6], ['@2:ayarı', 3.4, 6.4]], salla: ['@1:sorar']}), KIM('Çorbacı', -4.6, 8, {yol: [['@1:sorar', -4.6, 8], ['@1:çorbacı', -1.2, 6.8]], salla: ['@1:çorbacı+6']})]}),
      ...ALTI([['Üstüne koy: 4', 'sari', '@0:üstüne', '@1-4'], ['Herkes aynı tartıya sorar', 'mavi', '@1', '@2-4'], ['Ayarı bozuk: 700', 'pembe', '@2', '@2:düzeltirsin-4'], ['Bir kez düzelt, herkes doğru tartar', 'yesil', '@2:düzeltirsin', '@2:panelde-4'], ['Tartının yeri: Fonksiyonlar', 'turuncu', '@2:panelde']]),
    ]}},
    {ad: 'kur', kisim: 'anlat', gosteri: true, adim: 1, kurulum: E1, ortam: O1, duzen: 'oyun', on: 0.5, art: 1.3, c: [
      ['Bizim aşçı, yaralıya kaç elma vereceğini soruyor. Elma adında bir fonksiyon açıyorum.', null, 0.2],
      ['Cevabı veren kutu, Döndür. İçine formülü yazıyorum. Yirmi eksi can.', null, 0.2],
      ['Soran hangi sayıyı yollarsa, can onun yerine geçer. Girişi de unutmuyorum.', null, 0.2],
      ['Soruyu bir script soruyor. Canı on iki olana, canı on sekiz olana. Çalıştırıyorum.', null, 0.3],
      ['Sekiz ve iki. Tam eksik canları kadar!', null, 0.3],
    ], i: [['@0-10', 'panelac', 'functions'], ...BAS('@0:elma#2', '+'), YAZ('@0:adında', 'ad', 'elma'), ...BAS('@0:açıyorum', 'tamam'), ...DGM('@1:cevabı', 'dondur'), YAZ('@1:formülü', 'alan/deger', '20 - can'), ['@2:can', 'fare', 'panel:alan/deger'], ...BAS('@2:girişi', 'giris-yap'),
      ...BAS('@3', 'bolum/scripts', 'kayit/asci'), ['@3:canı', 'fare', '5:{can:12}'], ['@3:canı', 'isaret', '5:{can:12}', '@3:canı#2'], ['@3:canı#2', 'fare', '6:{can:18}'], ['@3:canı#2', 'isaret', '6:{can:18}', '@3:çalıştırıyorum'], ...BAS('@3:çalıştırıyorum', 'calistir'), ['@3!', 'panelkapat'], ['@4', 'fare', 'sohbet'], ['@4:tam', 'kutla', 'oyun']]},
    {ad: 'dugme', gosteri: true, adim: 1, kurulum: E1B, ortam: O1, duzen: 'oyun', on: 0.4, art: 1, c: [
      'Panelde bir de tetikle düğmesi var. Basınca ne oluyor, bak.',
      ['Kırmızı bir hata. Bu sürümde o düğmenin komutu kayıtlı değil, sende bir sorun yok. Fonksiyonu hep küçük bir scriptle dene.', null, 0.5],
    ], i: [['@0-10', 'panelac', 'functions/elma'], ['@0:tetikle', 'fare', 'panel:calistir'], ...BAS('@0:bak', 'calistir'), ['@1:kırmızı', 'fare', 'sohbet'], ['@1:kırmızı', 'isaret', 'sohbet', '@1:sende']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bir ödül fonksiyonu kur, seviyenin iki katının üç fazlasını döndürsün.',
      'Formülde sayı değil, seviye adı geçsin. Sonra dene scriptini çalıştır.',
    ], i: [['@0:ödül', 'fare', 'panel:+'], ['@0:seviyenin', 'fare', 'gorev'], ['@1:dene', 'fare', 'panel:bolum/scripts']]},
    // ---- 2: true ----
    {ad: 'kurye', bolum: 'true ne demek?', gosteri: true, adim: 2, kurulum: E2, ortam: O1, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Şimdi bir tuzak. Kuryeyi mutfağa yolladın, kaç elma diye soracaktı.',
      'Tezgâha varmadan yol bitti. Kurye geri döndü ve sana yalnız, evet, dedi.',
      'Mappet de böyle. Akış Döndür’e varmazsa hata çıkmaz, cevap true olur. Yani, kimse beni durdurmadı.',
      'Üstelik üç katını alırsan üç eder. Oyuncu, sessizce yanlış altın alır.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'Mutfağın yolu', {gizle: '@2-4', bak: [[0, 0.5, 0.2, 0, 9]], ek: [[0, [...MUTFAK, ...KUP('gravel', -1, 63, 1, 1, 63, 4)]], ['@1:yol', KUP('lava', -9, 63, 5, 9, 63, 6)]], sohbet: [['@0:kaç', '<Kurye> Kaç elma?'], ['@1:evet', '<Kurye> Evet.']],
        canlilar: [KIM('Aşçı', -1.6, 8.6, {yon: 180}), KIM('Kurye', 5.4, 4.2, {el: 'paper', yol: [['@0:kuryeyi', 5.4, 4.2], ['@0:soracaktı', 2, 4.2], ['@1:geri', 2, 4.2], ['@1:evet', 1.4, 3]], unlem: '@1:bitti'})]}),
      ...ALTI([['Kaç elma?', 'sari', '@0:kaç', '@1:yol-4'], ['Yol bitti, soru sorulmadı', 'pembe', '@1:yol', '@1:evet-4'], ['Cevap: evet', 'turuncu', '@1:evet', '@2-4']]),
      DUG(960, 0, 'Matematik', 'sari', '@2-2', '@3-4'), B(0, 1920, 330, 'ok yok', 80, 'pembe', '@2:varmazsa', '@3-4'), {...DUG(960, 0, 'Döndür', 'yesil', '@2+10', '@3-4'), y: 500}, B(0, 1920, 720, 'cevap: true', 150, 'pembe', '@2:cevap', '@3-4', {alt: 'kimse beni durdurmadı', altAn: '@2:yani'}),
      {t: 'parcali', x: 260, y: 300, w: 1400, punto: 130, gir: '@3', goster: '@3', parcalar: [['true', 'cevap', '@3', 'pembe'], [' * 3 = '], ['3', 'altın', '@3:üç#2', 'turuncu', 'ust']]}, B(0, 1920, 760, 'Hata yok, uyarı yok', 110, 'pembe', '@3:sessizce'),
    ]}},
    {ad: 'kopuk', gosteri: true, adim: 2, kurulum: E2, ortam: O1, duzen: 'oyun', on: 0.5, art: 1.2, c: [
      ['Aşçı hesabı bu kez iki kutuyla kurdu. Matematik çıkarıyor, sonuca eksik adını veriyor. Döndür de bir tane ekliyor.', null, 0.2],
      ['Çalıştırıyorum. Dokuz ve üç. Köşedeki haritada iki kutu da yandı.', null, 0.3],
      ['Aradaki oku bilerek kesiyorum. Bir daha çalıştırıyorum.', null, 0.2],
      ['Bak, cevap true! Haritada sönük kalan kutu, varılamayan kutudur.', null, 0.6],
    ], i: [['@0-10', 'panelac', 'functions/elma'], ...BAS('@0:matematik', 'dugum/1'), ['@0:eksik', 'fare', 'panel:alan/cikti'], ...BAS('@0:döndür', 'dugum/2'), ...CAL('@1'), ['@1:dokuz-14', 'panelkapat'], ['@1:dokuz', 'fare', 'sohbet'], ['@1:haritada', 'fare', 'oyun'],
      ['@2-10', 'panelac', 'functions/elma'], ...BAS('@2:oku', 'dugum/1'), ...BAS('@2:kesiyorum', 'bagsiz'), ...CAL('@2:bir'), ['@2!', 'panelkapat'], ['@3:cevap', 'fare', 'sohbet'], ['@3:cevap', 'isaret', 'sohbet', '@3:haritada'], ['@3:haritada', 'fare', 'oyun']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Arkadaşın ödül hesabını iki kutuyla kurmuş, ama script true yazıyor.',
      'Çalıştır, haritaya bak, eksik olan tek şeyi bul.',
    ], i: [['@0:kutuyla', 'fare', 'panel:dugum/1'], ['@1:çalıştır', 'fare', 'panel:bolum/scripts']]},
    // ---- 3: Koşul ve min ----
    {ad: 'kural', bolum: 'Yol ayrımı ve tavan', gosteri: true, adim: 3, kurulum: E3, ortam: O1, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Gerçek bir kural tek formüle sığmaz. Ağır yaralı, yani canı beşten az olan, hep on elma alsın.',
      'Yolu Koşul ayırır. İkili işaretliyse birinci ok evet, ikinci ok hayır yoludur.',
      'Her yolun sonunda bir Döndür durur. Hangisine varılırsa cevap odur.',
      'Bir de tavan gerekir. min, iki sayının küçüğünü verir. Hesap altmış da çıksa, kırkı geçemez.',
    ], perde: {gorsel: [
      DUG(960, 0, 'Canı 5’ten az mı?', 'pembe', 4, '@3-6'), B(0, 1920, 470, 'Evetse hep 10 elma', 100, 'sari', '@0:ağır', '@1:birinci-4'), DUG(600, 1, '1. evet', 'sari', '@1:birinci', '@3-6'), DUG(1320, 1, '2. hayır', 'sari', '@1:ikinci', '@3-6'), DUG(600, 2, 'Döndür: 10', 'yesil', '@2:her', '@3-6'), DUG(1320, 2, 'Döndür: 20 - can', 'yesil', '@2:döndür', '@3-6'),
      ...[[100, 'min(24, 40)', '= 24', '@3:küçüğünü', 'mavi'], [480, 'min(60, 40)', '= 40', '@3:altmış', 'turuncu']].map(([y, k, s, an, r]) => ({t: 'parcali', x: 310, y, w: 1300, punto: 110, gir: an, goster: an, parcalar: [[k, 'iki sayıdan küçüğü', an, r], [' ' + s]]})), B(0, 1920, 330, 'Tavan: en çok 40', 130, 'pembe', '@3', '@3:küçüğünü-4'), B(0, 1920, 860, 'Tavan: en çok 40', 110, 'pembe', '@3:geçemez'),
    ]}},
    {ad: 'yol', gosteri: true, adim: 3, kurulum: E3, ortam: O1, duzen: 'oyun', on: 0.5, art: 1.2, c: [
      ['Bir Koşul ekleyip giriş yapıyorum. İfadesi, can beşten küçük. İkili’yi de işaretliyorum.', null, 0.2],
      ['İlk Döndür on veriyor. Birinci oku ona çekiyorum.', null, 0.2],
      ['İkinci Döndür yine yirmi eksi can. İkinci ok da onun.', null, 0.2],
      ['Çalıştırıyorum. Ağır yaralıya on, ötekine iki!', null, 0.3],
    ], i: [['@0-10', 'panelac', 'functions/elma'], ...DGM('@0:koşul', 'kosul'), ...BAS('@0:giriş', 'giris-yap'), ...BAS('@0:ifadesi', 'cevir/kosul'), YAZ('@0:can', 'alan/kosul', 'can < 5'), ...BAS('@0:ikili', 'alan/ikili'), ...DGM('@1', 'dondur'), YAZ('@1:on', 'alan/deger', '10'), ...OK('@1:birinci', 1, 2),
      ...BAS('@2', 'dugum/1'), ...DGM('@2', 'dondur'), YAZ('@2:yirmi', 'alan/deger', '20 - can'), ...OK('@2:ok', 1, 3), ...CAL('@3'), ['@3:ağır-14', 'panelkapat'], ['@3:ağır', 'fare', 'sohbet'], ['@3:iki', 'kutla', 'oyun']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Seviyesi ondan küçük olana beş altın. Ötekine seviyesinin iki katı, ama en çok kırk.',
      'Yolu Koşul ayırsın. Tavanı Matematik kutusundaki min koysun, çıktısına da bir ad ver.',
    ], i: [['@0:seviyesi', 'fare', 'gorev'], ['@1:koşul', 'fare', 'panel:dugum+']]},
    // ---- 4: üç olay, tek hesap ----
    {ad: 'kopya', bolum: 'Üç olay, tek hesap', gosteri: true, adim: 4, kurulum: E4, ortam: O({kontrol: ['sohbet', 'seviye'], can: 12}), duzen: 'oyun', on: 0.6, art: 0.9, c: [
      'Mutfakta iki nöbet var, sabah ve akşam. Aynı yaralı ikisine de gidiyor.',
      ['Sabah sekiz elma aldı, akşam üç. Aynı yara, iki ayrı cevap!', null, 0.3],
      ['Formül scriptte iki kez yazılmış, biri düzeltilmiş, öteki unutulmuş. Kopya hesabın sonu hep budur.', null, 0.2],
    ], i: [['@0:sabah', 'sohbetyaz', TETIKLE('sabah')], ['@0:akşam', 'sohbetyaz', TETIKLE('aksam')], ['@1', 'fare', 'sohbet'], ['@1:yara', 'isaret', 'sohbet', '@2'], ['@2-10', 'panelac', 'scripts/mutfak'], ['@2:formül', 'fare', '3:20 -'], ['@2:düzeltilmiş', 'isaret', '3:20 -', '@2!'], ['@2:öteki', 'fare', '8:15 -'], ['@2:öteki', 'isaret', '8:15 -', '@2!']]},
    {ad: 'kopru', gosteri: true, adim: 4, kurulum: E4, ortam: O({kontrol: ['sohbet', 'seviye'], can: 12}), duzen: 'tahta', on: 0.4, art: 1, c: [
      'Olayda fonksiyona soran bir düğüm yok, köprü scripttir. Olay scripti çalıştırır, script fonksiyona sorar.',
      'Sorunun iki parçası var. Hangi fonksiyona soruyorsun, içeri ne yolluyorsun. Süslü parantezler tırnağın içinde kalır.',
    ], perde: {gorsel: [
      DUG(960, 0, 'Olay: sabah', 'mavi', 4, '@1-6'), B(0, 1920, 480, 'Fonksiyona soramaz', 100, 'pembe', 10, '@0:köprü-4'), DUG(960, 1, 'Script: sorar', 'mor', '@0:köprü', '@1-6'), DUG(960, 2, 'Fonksiyon: 8 elma', 'yesil', '@0:fonksiyona#2', '@1-6'),
      {t: 'kod', x: 260, y: 100, w: 1400, punto: 78, r: 'mor', an: '@1', satirlar: ['c.executeFunction(...)']},
      {t: 'parcali', x: 160, y: 460, w: 1600, punto: 76, gir: '@1:iki', goster: '@1:iki', parcalar: [['"elma"', 'kime soruyorsun', '@1:hangi', 'yesil'], [', '], ['"{can:" + can + "}"', 'içeri giden bilgi', '@1:içeri', 'sari', 'ust']]}, B(0, 1920, 850, '"{can:" + 12 + "}"  =  {can:12}', 84, 'sari', '@1:süslü'),
    ]}},
    {ad: 'sor', gosteri: true, adim: 4, kurulum: E4, ortam: O({kontrol: ['sohbet', 'seviye'], can: 12}), panel: 'scripts/mutfak', duzen: 'oyun', on: 0.5, art: 1.2, c: [
      ['Soruyu küçük bir yardımcıya koyuyorum. Canını yazıya katıp yolluyor, gelen cevabı geri veriyor.', null, 0.2],
      ['Sabahın formülünü siliyorum, akşamınkini de. İkisi de ona soruyor.', null, 0.2],
      ['Kapatıp ikisini de deniyorum. Sabah sekiz, akşam sekiz!', null, 0.3],
    ], i: [['@0', 'fare', '11:function ver'], ['@0:küçük', 'ekle', 10, 'function kacElma(c)\n{\n    return ' + SORU + ';\n}\n'], ['@0:geri', 'fare', '13:return'], ['@1', 'degistir', 3, '20 - ' + CAN, 'kacElma(c)'], ['@1:akşamınkini', 'degistir', 8, '15 - ' + CAN, 'kacElma(c)'], ['@2-6', 'panelkapat'], ['@2:ikisini', 'sohbetyaz', TETIKLE('sabah')], ['@2:ikisini', 'sohbetyaz', TETIKLE('aksam')], ['@2:sekiz', 'fare', 'sohbet'], ['@2:akşam', 'kutla', 'oyun']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Sandık, görev ve boss, üçü de kendi formülünü kullanıyor. Üçü de odul fonksiyonuna sorsun, boss yine üç katını versin.',
      'Bitince kapat, sohbete /mp event trigger @p sandik yaz. Aynısını gorev ve boss için de yap.',
    ].map((x) => [x, x.replace('/mp event trigger @p sandik', 'em pi, ivent trigır, et pi, sandık')]), i: [['@0:formülünü', 'fare', 'gorev'], ['@0:odul', 'fare', 'editor'], ['@1:sohbete', 'fare', 'sohbetKutusu']]},
    // ---- 5: fonksiyon fonksiyona sorar ----
    {ad: 'zincir', bolum: 'Fonksiyon fonksiyona sorar', gosteri: true, adim: 5, kurulum: E5, ortam: O1, duzen: 'oyun', on: 0.6, art: 1.2, c: [
      ['Fonksiyon da fonksiyona sorabilir. Yola çıkan yaralı, bir de yolluk alsın.', null, 0.2],
      ['Fonksiyon düğümü. Elmaya soracak, gelen cevaba adet diyecek. Çıktı boş kalırsa cevap kaybolur.', null, 0.2],
      ['Altına Döndür, adet artı bir. Canı yeniden yollamıyorum, eldeki değişkenler kendiliğinden geçer.', null, 0.2],
      ['Dokuz! Yarın elma kuralı değişirse, yolluk da değişir.', null, 0.4],
    ], i: [['@0-10', 'panelac', 'functions'], ...BAS('@0:yola', '+'), YAZ('@0:yolluk', 'ad', 'yolluk'), ...BAS('@0:alsın', 'tamam'), ...DGM('@1-14', 'fonksiyon'), ...BAS('@1:düğümü', 'giris-yap'), SEC('@1:elmaya', 'alan/fonksiyon', 'elma'), YAZ('@1:adet', 'alan/cikti', 'adet'), ...DGM('@2:altına', 'dondur'), YAZ('@2:adet', 'alan/deger', 'adet + 1'), ...OK('@2:canı', 1, 2),
      ...CAL('@2!-20'), ['@2!', 'panelkapat'], ['@3', 'fare', 'sohbet'], ['@3:yolluk', 'kutla', 'oyun']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. boss_odulu adında bir fonksiyon kur. odul fonksiyonuna sorsun, cevabın üç katını döndürsün.',
      'İçinde seviyeyle ilgili hiçbir sayı geçmesin. O kural tek yerde kalsın.',
    ], i: [['@0:boss', 'fare', 'panel:+'], ['@1:sayı', 'fare', 'gorev']]},
    // ---- 6: liste ----
    {ad: 'raf', bolum: 'Yazı ve liste', gosteri: true, adim: 6, kurulum: E6, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Cevap hep sayı olmaz. Bugün ne var, diye sor, yemeğin adını söylesin. Bunun için liste var. Numaralı raflar gibi, ilk raf sıfır.',
      'Sıra tam sayı olmalı. Bir buçuğu liste ikiye yuvarlar. floor ise aşağı iner, bir yapar.',
    ], perde: {gorsel: [
      ...[['0', 'Çorba', 'mavi', '@0:yemeğin'], ['1', 'Pilav', 'yesil', '@0:yemeğin+10'], ['2', 'Elma', 'turuncu', '@0:yemeğin+20']].map(([ad, v, r, an], i) => KUTU(190 + i * 560, 170, 420, 'raf ' + ad, r, 4 + i * 6, [[an, v]], '@1-6')), B(0, 1920, 860, 'Bugün ne var?', 120, 'sari', '@0:bugün', '@0:liste-4'), B(0, 1920, 860, 'İlk raf: 0', 120, 'mavi', '@0:liste', '@1-4'),
      B(0, 1920, 90, 'sıra: 1.5', 130, 'sari', '@1', undefined), ...[[90, 'liste', '2', 'pembe', '@1:buçuğu'], [1050, 'floor', '1', 'yesil', '@1:floor']].map(([x, ad, v, r, an]) => KUTU(x + 180, 330, 420, ad, r, an, [[an + '+14', v]])), B(0, 1920, 900, 'floor: hep aşağı yuvarla', 100, 'yesil', '@1:aşağı'),
    ]}},
    {ad: 'yemek', gosteri: true, adim: 6, kurulum: E6, ortam: O1, duzen: 'oyun', on: 0.5, art: 1.2, c: [
      ['Listeyi kuruyorum. Adı yemekler, içinde çorba, pilav, elma.', null, 0.2],
      ['İkinci Liste raftan alıyor, işlemi get. Hangi rafı, gün söylüyor. Döndür de onu veriyor.', null, 0.2],
      ['Çalıştırıyorum. Sıfır geldi! Kutu, yemek adlarını formül diye okumuş.', null, 0.4],
      ['Listeyi kuran düğümde, Değer bir ifade kutusunu kapatıyorum. Pilav!', null, 0.3],
    ], i: [['@0-10', 'panelac', 'functions/yemek'], ...DGM('@0', 'liste'), ...BAS('@0:kuruyorum', 'giris-yap'), YAZ('@0:adı', 'alan/liste', 'yemekler'), YAZ('@0:çorba', 'alan/deger', 'Çorba,Pilav,Elma'),
      ...DGM('@1', 'liste'), SEC('@1:işlemi', 'alan/islem', 'get'), YAZ('@1:hangi', 'alan/liste', 'yemekler'), YAZ('@1:gün', 'alan/deger', 'gun'), YAZ('@1:söylüyor', 'alan/cikti', 'yemek'), ...DGM('@1:döndür', 'dondur'), YAZ('@1:onu', 'alan/deger', 'yemek'), ...OK('@1!', 1, 2), ...OK('@1!', 2, 3), ...CAL('@2'), ['@2:sıfır-14', 'panelkapat'], ['@2:sıfır', 'fare', 'sohbet'],
      ['@3-10', 'panelac', 'functions/yemek'], ...BAS('@3:kuran', 'dugum/1'), ...BAS('@3:kapatıyorum', 'alan/degerIfade'), ...CAL('@3!'), ['@3!', 'panelkapat'], ['@3!', 'fare', 'sohbet'], ['@3!+20', 'kutla', 'oyun']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Oyuncuya unvan ver. Dokuza kadar Çırak, on dokuza kadar Kalfa, yirmi dokuza kadar Usta.',
      'Hangi unvanın geleceğini, seviyenin onda biri söyler. Onu Matematik kutusunda floor ile aşağı yuvarla.',
    ], i: [['@0:unvan', 'fare', 'gorev'], ['@1:matematik', 'fare', 'panel:dugum+']]},
    // ---- 7: soru ----
    {ad: 'soru', soru: 7, bolum: 'Faydası ne?', duzen: 'soru', on: 0.4, c: ['Kısa bir soru. Bu hesabı scriptte üç satırla da yazabilirdin. O zaman panelde kurmanın faydası ne?']},
    // ---- 8: koşula fonksiyon ----
    {ad: 'tanimaz', bolum: 'Zor hali: koşula sokmak', gosteri: true, adim: 8, kurulum: E8, ortam: {...O8, can: 12}, duzen: 'oyun', on: 0.6, art: 1, c: [
      ['Son iş. Revire yalnız en az beş elma gereken girsin. Koşul’a doğrudan fonksiyonu yazmışım.', null, 0.2],
      ['Bana sekiz elma gerek. Tetikliyorum. Sen iyisin, dedi. Oysa girmeliydim!', null, 0.3],
      'Koşul senin fonksiyonunu tanımaz, sonucu sıfır sayar. Oyunda uyarı da çıkmaz, kapı sessizce kapalı kalır.',
    ], i: [['@0-10', 'panelac', 'events/revir'], ...BAS('@0:koşul', 'dugum/2'), ['@0:fonksiyonu', 'fare', 'panel:alan/kosul'], ['@0:fonksiyonu', 'isaret', 'panel:alan/kosul', '@1:tetikliyorum'], ...BAS('@1:tetikliyorum', 'calistir'), ['@1:sen', 'fare', 'sohbet'], ['@2:uyarı', 'isaret', 'sohbet', '@2!']]},
    {ad: 'defter', gosteri: true, adim: 8, kurulum: E8, ortam: {...O8, can: 12}, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Ama Koşul defteri okuyabilir. O yüzden araya bir durak koyarsın.',
      'Tetikleyici fonksiyona sorar, cevabı oyuncunun defterine yazar. Koşul da oradan okur.',
      'Yazan üstte, okuyan altta. Ters olursa Koşul, dünden kalan cevabı okur.',
    ], perde: {gorsel: [
      KUTU(1180, 200, 480, 'defter', 'sari', 6, [['@1:yazar', 'elma: 8'], ['@2:ters', 'dünkü']]), DUG(560, 0, 'Tetikleyici: sor, yaz', 'mor', '@0:durak', undefined), DUG(560, 1, 'Koşul: oku', 'pembe', '@1:koşul', undefined), DUG(560, 2, 'İçeri gel.', 'yesil', '@1:okur', '@2:ters-4'), DUG(560, 2, 'yanlış cevap', 'turuncu', '@2:ters', undefined),
      B(0, 1920, 880, 'Koşul defteri okur', 110, 'pembe', '@0:defteri', '@1-4'), B(0, 1920, 880, 'Önce yaz, sonra oku', 110, 'yesil', '@2:yazan', undefined),
    ]}},
    {ad: 'durak', gosteri: true, adim: 8, kurulum: E8, ortam: {...O8, can: 12}, duzen: 'oyun', on: 0.5, art: 1.2, c: [
      ['Bir Tetikleyici ekleyip giriş yapıyorum. İçinde satır içi script. Tek satır, elmayı sorup deftere yazıyor.', null, 0.2],
      ['Koşul’a bir ok. Koşul artık elma durumuna bakıyor. Sondaki subject, oyuncunun kendi defteri demek.', null, 0.2],
      ['Yeniden tetikliyorum. İçeri gel, dedi! Defterde de sekiz yazıyor.', null, 0.4],
    ], i: [['@0-10', 'panelac', 'events/revir'], ...DGM('@0', 'tetik'), ...BAS('@0:giriş', 'giris-yap'), ...BAS('@0:içinde', 'alan/tetik', 'blok+', 'tur/script', 'alan/satirici'), YAZ('@0:tek', 'alan/kod', YAZE), ...BAS('@0!', 'bitti'), ...OK('@1', 5, 2), YAZ('@1:artık', 'alan/kosul', 'state("elma", subject) >= 5', 14), ['@1:sondaki', 'fare', 'panel:alan/kosul'], ['@1:sondaki', 'isaret', 'panel:alan/kosul', '@1!'], ...BAS('@2:yeniden', 'calistir'), ['@2:içeri', 'fare', 'sohbet'], ['@2:defterde', 'fare', 'defter'], ['@2:sekiz', 'kutla', 'oyun']]},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      'Sıra sende. Kapı, ödülü en az yirmi olana açılsın. Olay önce ödülü odul durumuna yazsın, Koşul onu okusun.',
      'Yazan satır görev kutusunda duruyor. Sonra seviyeyi beş yapıp yeniden dene, bu kez geçmemelisin.',
    ], i: [['@0:kapı', 'fare', 'gorev'], ['@0:olay', 'fare', 'panel:dugum+'], ['@1:yazan', 'fare', 'gorev'], ['@1:seviyeyi', 'fare', 'panel:ayar/seviye']]},
    // ---- 9: kendi oyunun ----
    {ad: 'sira9', bolum: 'Kendi oyununda yap', gorev: 9, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi oyununda, dört kısa iş. Yaptıkça işaretle. Üçüncüye dikkat, fonksiyondaki komutu oyuncu değil, sunucu çalıştırır.',
    ], i: [['@0:kendi', 'fare', 'madde-0'], ['@0:işaretle', 'isaret', 'madde-0'], ['@0:üçüncüye', 'fare', 'madde-2']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 8, kurulum: K8, ortam: O8, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Bilgi içeri adıyla gelir, cevap Döndür ile çıkar.',
      'Döndür’e varılmazsa cevap true olur. Haritada sönük kalan kutuya bak.',
      'Hesabı kopyalama, sor.',
      'Koşul fonksiyonu tanımaz. Cevabı duruma yaz, oradan okusun.',
    ], perde: {gorsel: OZET([['Bilgi adıyla gelir, Döndür ile çıkar', '@0:bilgi'], ['Döndür’e varılmazsa cevap true', '@1'], ['Hesabı kopyalama, sor', '@2'], ['Koşul için cevabı duruma yaz', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık bir kural değişince tek bir kutuyu açman yetiyor. Eline sağlık! Sıradaki derste bir scriptin içinden insanların, eşyaların, blokların kılığını değiştireceğiz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [PANEL, {ad: 'k1-ekle', bitti: {kod: '"odul":\\{'}}, {ad: 'k1-dugum', bitti: {kod: DN}}, {ad: 'k1-deger', bitti: {kod: '"deger":"[^"]'}}, {ad: 'k-giris', bitti: {kod: '"ana":\\d'}}, DENE],
      durum: [
        {neden: 'adında bir fonksiyon yok', kod: '"functions":\\{"', ad: 's1-ad'}, {neden: 'adında bir fonksiyon yok', ad: 's1-yok', iyi: true}, {neden: 'Giriş düğümü', kod: '"dugum":\\[\\]', ad: 's1-bos', iyi: true}, {neden: 'Giriş düğümü', ad: 's1-giris'},
        {neden: 'döndürdü', kod: '"deger":"[^"]+","ifade":false', ad: 's1-ifade'}, {neden: 'fonksiyon true döndürdü', ad: 's1-true'}, {neden: '^seviye 30', ad: 's1-sabit'}, {neden: 'fonksiyon 0 döndürdü', ad: 's1-sifir'}, {neden: 'fonksiyon (16|25) döndürdü', ad: 's1-parantez'}, {neden: '^seviye 5', ad: 's1-formul'}, {neden: NED, ad: 's1-dene', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false,
      kilavuz: [PANEL, {ad: 'k2-dene', bitti: [YAP('^calistir:dene'), {kod: BAG + '\\[1,2\\]'}]}, {ad: 'k2-ok', bitti: {kod: BAG + '\\[1,2\\]'}}, DENE],
      durum: [
        {neden: '^Fonksiyon true', kod: BAG + '\\[2,1\\]', ad: 's2-ters'}, {neden: '^Fonksiyon true', yok: DN, ad: 's2-silindi'}, {neden: '^Fonksiyon true', kod: '"ana":null', ad: 's2-giris'}, {neden: '^Fonksiyon true', ad: 's2-true', iyi: true},
        {neden: 'sayı değil', ad: 's2-yazi'}, {neden: '^5 için', kod: '"ana":2', ad: 's2-atladi'}, {neden: '^5 için', ad: 's2-hesap'}, {neden: NED, ad: 's2-dene', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false,
      kilavuz: [
        PANEL, {ad: 'k3-kosul', bitti: {kod: '"tur":"kosul"'}}, {ad: 'k-giris', bitti: {kod: '"ana":\\d'}}, {ad: 'k3-kip', bitti: {kod: '"kip":"ifade"'}}, {ad: 'k3-ifade', bitti: {kod: '"ifade":"[^"]'}}, {ad: 'k3-ikili', bitti: {kod: '"tur":"kosul".*?"ikili":true'}}, {ad: 'k3-bes', bitti: {kod: '"deger":"5"'}}, {ad: 'k3-birinci', bitti: {kod: KNO + '\\[\\1,\\d'}},
        {ad: 'k3-hesap', bitti: {kod: '"tur":"hesap"'}}, {ad: 'k3-min', bitti: {kod: '"islem":"min"'}}, {ad: 'k3-ab', bitti: {kod: '"islem":"min","a":"[^"]'}}, {ad: 'k3-ab', bitti: {kod: '"islem":"min"[^}]*"b":"[^"]'}}, {ad: 'k3-cikti', bitti: {kod: '"tur":"hesap"[^}]*"cikti":"[^"]'}}, {ad: 'k3-ikinci', bitti: {kod: KNO + '\\[\\1,\\d+\\][^"]*\\[\\1,\\d'}},
        {ad: 'k3-altin', bitti: {kod: DN + '.*' + DN}}, {ad: 'k3-altin', bitti: {kod: DN + '[^}]*"deger":"[^"].*' + DN + '[^}]*"deger":"[^"]'}}, {ad: 'k3-son', bitti: {kod: '"no":(\\d+),"tur":"hesap".*' + BAG + '\\[\\1,\\d'}}, DENE,
      ],
      durum: [
        {neden: '^1\\. seviye', kod: '"dugum":\\[\\]', ad: 's3-bos', iyi: true}, {neden: '^1\\. seviye true', kod: '"ana":null', ad: 's3-giris'}, {neden: '\\. seviye true', kod: '"tur":"kosul"[^}]*\\},"ikili":false', ad: 's3-ikili'}, {neden: '10\\. seviye 5, 12\\. seviye 5 ', kod: '"kip":"kosul","bloklar":\\[\\]', ad: 's3-kip'},
        {neden: '10\\. seviye 5, 12\\. seviye 5 ', kod: '"kip":"ifade","bloklar":\\[\\],"ifade":""', ad: 's3-kip'}, {neden: '^1\\. seviye 2,[\\s\\S]*10\\. seviye 5', ad: 's3-ters'}, {neden: '10\\. seviye 40, 12\\. seviye 40', kod: '"islem":"max"', ad: 's3-max'}, {neden: '10\\. seviye 60', kod: '"islem":"add"', ad: 's3-islem'}, {neden: '^10\\. seviye 5, 12\\. seviye 24', ad: 's3-sinir'},
        {neden: '^20\\. seviye 40, 200\\. seviye 400', ad: 's3-tavan'}, {neden: '^10\\. seviye 0', ad: 's3-sifir'}, {neden: '\\. seviye true', ad: 's3-yol', iyi: true}, {neden: '^1\\. seviye', ad: 's3-kucuk'}, {neden: '^[12]0\\. seviye', ad: 's3-buyuk'}, {neden: NED, ad: 's3-dene', iyi: true},
      ],
    },
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false, kod: {odul_ver: M(C4())},
      kilavuz: [
        {ad: 'k4-ac', bitti: [ACIK, {yok: 'Math\\.min'}]}, {ad: 'k4-kopru', bitti: {kod: 'executeFunction'}}, {ad: 'k4-don', bitti: {kod: 'return c\\.executeFunction|ver\\(c, *c\\.executeFunction|= *c\\.executeFunction'}}, ...['sandik', 'gorev', 'boss'].map((x) => ({ad: 'k4-' + x, bitti: {yok: FONK(x) + 'Math\\.min'}})), {ad: 'k4-uc', bitti: {kod: FONK('boss') + '(\\* *3|3 *\\*)'}}, {ad: 'k-kapat', bitti: {acik: false}},
        ...['sandik', 'gorev', 'boss'].map((x) => ({ad: 'k4-y' + x, bitti: YAP('event trigger \\S+ ' + x)})),
      ],
      durum: [
        {neden: '^"odul_ver" scriptinde', kod: 'executeFunction', yok: 'return c\\.executeFunction', ad: 's4-return'}, {hata: 'oyunda', neden: 'createItem', kod: 'executeFunction', yok: 'return c\\.executeFunction', ad: 's4-return'},
        {neden: '^sandik 0, gorev 0, boss 0 ', kod: `executeFunction\\(${TIR}odul${TIR}\\)`, ad: 's4-verisiz', yazi: 'Yollanan bilgi: ' + SORU4}, {neden: '^sandik 0, gorev 0, boss 0 ', ad: 's4-veri', yazi: SORU4}, {neden: 'boss (24|40) altın verdi', ad: 's4-boss'}, {neden: '^gorev 30', yok: 'executeFunction', ad: 's4-basla', iyi: true, yazi: 'return ' + SORU4 + ';'},
        {neden: '^Fonksiyonu 7', yok: 'executeFunction', ad: 's4-kopya', yazi: 'return ' + SORU4 + ';'}, {neden: '^(gorev 30|Fonksiyonu 7)', ad: 's4-biri', iyi: true}, {kod: 'executeFunction', yok: `executeFunction\\(${TIR}odul${TIR}`, neden: '^sandik', ad: 's4-ad'}, {neden: '^sandik', ad: 's4-sayi'},
        {neden: '^Üç olayı', ad: 's4-dene', iyi: true, yazi: 'Sohbete: /mp event trigger @p sandik'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false,
      kilavuz: [
        PANEL, {ad: 'k5-ekle', bitti: {kod: '"boss_odulu":\\{'}}, {ad: 'k5-dugum', bitti: {kod: '"tur":"fonksiyon"'}}, {ad: 'k-giris', bitti: {kod: '"boss_odulu":\\{"ana":\\d'}}, {ad: 'k5-sec', bitti: {kod: '"fonksiyon":"odul"'}}, {ad: 'k5-cikti', bitti: {kod: '"tur":"fonksiyon"[^}]*"cikti":"[^"]'}},
        ...['', '[^}]*"deger":"[^"]'].map((x) => ({ad: 'k5-dondur', bitti: {kod: '"boss_odulu":.*' + DN + x}})), {ad: 'k5-ok', bitti: {kod: '"boss_odulu":.*"bag":\\[\\['}}, DENE,
      ],
      durum: [
        {neden: 'boss_odulu adında bir fonksiyon yok', kod: '"girdiler".*"girdiler"', ad: 's5-ad'}, {neden: 'boss_odulu adında bir fonksiyon yok', ad: 's5-yok', iyi: true}, {neden: '^12\\. seviye true', kod: '"boss_odulu":\\{"ana":null,"dugum":\\[\\]', ad: 'k5-dugum', iyi: true}, {neden: '^12\\. seviye true', kod: '"boss_odulu":\\{"ana":null', ad: 's5-giris'}, {neden: '^12\\. seviye true', kod: '"tur":"fonksiyon"[^}]*"fonksiyon":""', ad: 's5-secilmedi'}, {neden: '^12\\. seviye true', ad: 's5-ok', iyi: true},
        {neden: '^12\\. seviye 0', kod: '"tur":"fonksiyon"[^}]*"cikti":""', ad: 's5-cikti'}, {neden: '^12\\. seviye 0', ad: 's5-adlar'}, {neden: '^12\\. seviye 24', ad: 's5-uc'}, {neden: '^odul 7', ad: 's5-kopya'}, {neden: '^12\\. seviye', ad: 's5-hesap'}, {neden: NED, ad: 's5-dene', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], goster: 's6-goster', baska: false,
      kilavuz: [
        PANEL, {ad: 'k6-liste', bitti: {kod: '"tur":"liste"'}}, {ad: 'k-giris', bitti: {kod: '"ana":\\d'}}, {ad: 'k6-ad', bitti: {kod: '"tur":"liste"[^}]*"liste":"[^"]'}}, {ad: 'k6-ad', bitti: {kod: '"deger":"Çırak'}}, {ad: 'k6-ifade', bitti: {kod: '"degerIfade":false'}}, {ad: 'k6-hesap', bitti: {kod: '"islem":"floor"'}}, ...['', '[^}]*"cikti":"[^"]'].map((x) => ({ad: 'k6-floor', bitti: {kod: '"islem":"floor","a":"[^"]' + x}})),
        {ad: 'k6-get', bitti: {kod: '"islem":"get"'}}, ...['liste', 'deger', 'cikti'].map((x) => ({ad: 'k6-alan', bitti: {kod: `"islem":"get"[^}]*"${x}":"[^"]`}})), ...['', '[^}]*"deger":"[^"]'].map((x) => ({ad: 'k6-dondur', bitti: {kod: DN + x}})), {ad: 'k6-ok', bitti: {kod: '"bag":\\[\\[\\d+,\\d+\\],\\[\\d+,\\d+\\],\\[\\d'}}, DENE,
      ],
      durum: [
        {neden: '^Fonksiyon true', kod: '"dugum":\\[\\]', ad: 's6-bos', iyi: true}, {neden: '^Fonksiyon true', kod: '"ana":null', ad: 's6-giris'}, {neden: '^Fonksiyon true', ad: 's6-ok', iyi: true}, {neden: '^5\\. seviye için 0', kod: 'Çırak[^}]*"degerIfade":true', ad: 's6-ifade'}, {neden: '^5\\. seviye için 0', ad: 's6-sifir'},
        {neden: '^5\\. seviye için Kalfa', ad: 's6-yuvarla'}, {neden: '^5\\. seviye için', kod: DN + '[^}]*"ifade":false', ad: 's6-dondurifade'}, {neden: '^5\\. seviye için', ad: 's6-sira'}, {neden: '^(10|15|19|25)\\. seviye', ad: 's6-adlar'}, {neden: NED, ad: 's6-dene', iyi: true},
      ],
    },
    7: {soru: ['s7-yavas', 's7-dogru', 's7-donus'], ipucu: ['s7-ipucu']},
    8: {
      dogru: ['s8-dogru'], goster: 's8-goster', baska: false,
      kilavuz: [
        PANEL, {ad: 'k8-tetik', bitti: {kod: '"tur":"tetik"'}}, {ad: 'k8-giris', bitti: {kod: '"kapi":\\{"ana":(\\d+).*"no":\\1,"tur":"tetik"'}}, {ad: 'k8-ac', bitti: [{panel: 'blok+'}, {kod: '"tetik":\\[\\{"tur":"script"'}]}, {ad: 'k8-script', bitti: {kod: '"tetik":\\[\\{"tur":"script"'}}, {ad: 'k8-satirici', bitti: {kod: '"satirici":true'}}, {ad: 'k8-kod', bitti: {kod: 'setNumber'}},
        {ad: 'k8-ok', bitti: {kod: TNO + '\\[\\1,2\\]'}}, {ad: 'k8-ifade', bitti: [{kod: '"no":2,"tur":"kosul"[^}]*"ifade":"[^"]'}, {kod: '"bloklar":\\[\\{'}]}, {ad: 'k8-tetikle', bitti: SON},
      ],
      durum: [
        {neden: 'tanımaz', ad: 's8-tanimaz', yazi: 'Satır içi script: ' + YAZ8}, {neden: '^(5|12)\\.', yok: '"tur":"tetik"', ad: 's8-basla', iyi: true, yazi: 'Satır içi script: ' + YAZ8}, {neden: '^(5|12)\\.', kod: TNO + '\\[[234],\\1\\]', ad: 's8-sonra'}, {neden: '^(5|12)\\.', yok: TNO + '\\[\\1,2\\]', ad: 's8-ok'}, {neden: '^(5|12)\\.', kod: '"kapi":\\{"ana":2', ad: 's8-giris'}, {neden: '^(5|12)\\.', yok: 'setNumber', ad: 's8-bos', yazi: 'Satır içi script: ' + YAZ8},
        {neden: '^5\\.', kod: '"no":2,"tur":"kosul"[^}]*"bloklar":\\[\\],"ifade":""', ad: 's8-ifade', iyi: true, yazi: 'Koşul ifadesi: state("odul", subject) >= 20'}, {neden: '^12\\.', kod: 'state\\(\\\\"odul\\\\"\\)', ad: 's8-sunucu'}, {neden: '^12\\.', kod: '\\\\"subject\\\\"', ad: 's8-tirnak'}, {neden: '^12\\.', ad: 's8-adlar', yazi: 'Koşul ifadesi: state("odul", subject) >= 20'}, {neden: '^(5\\.|Defterde)', ad: 's8-herkes'}, {neden: 'Olayı tetikle', ad: 's8-tetikle', iyi: true},
      ],
    },
    9: {dogru: ['s9-dogru']},
  },
  tepki: {
    // Ortak adımlar
    'k-panel': {c: ['Panel kapalı duruyor. Oyunun altındaki paneli aç düğmesine bas.'], i: IS('@0:düğmesine', 'panelAc')},
    'k-kapat': {c: ['Script hazır. Kapat düğmesine bas, kendisi kaydolur.'], i: IS('@0:kapat', 'kapat')},
    'k-giris': {c: ['Fonksiyon nereden başlayacağını bilmiyor. İlk kutuyu seç, giriş düğümü yap düğmesine bas.'], i: IS('@0:giriş', 'dugum/1', 'giris-yap')},
    'k-dene': {c: ['Kutular hazır görünüyor. Scriptler bölümüne geç, dene scriptini çalıştır.'], i: IS('@0:scriptler', 'bolum/scripts', 'calistir')},
    // ---- 1. İki katı ve üç fazlası ----
    's1-dogru': {c: ['Beş girdi on üç çıktı, otuz girdi altmış üç çıktı. Tartın çalışıyor!'], i: [KUT]},
    's1-yok': {c: ['Script sordu, ama cevap verecek fonksiyon daha yok. Fonksiyonlar bölümünde ekle düğmesine bas, adını odul koy.'], i: IS('@0:ekle', 'bolum/functions', '+')},
    's1-ad': {c: ['Bir fonksiyon var, ama script onu odul adıyla arıyor. Adlandır düğmesiyle adını düzelt.'], i: IS('@0:adlandır', 'bolum/functions', 'adlandir')},
    's1-bos': {c: ['Fonksiyon açıldı, içi boş. Düğüm ekle düğmesine bas, Döndür’ü seç.'], i: IS('@0:düğüm', 'bolum/functions', 'dugum+')},
    's1-giris': {c: ['Döndür hazır, ama fonksiyon nereden başlayacağını bilmiyor. Kutuyu seç ve giriş düğümü yap.'], i: IS('@0:giriş', 'bolum/functions', 'dugum/1', 'giris-yap')},
    's1-ifade': {c: ['Formülün hesaplanmadı, yazı gibi geri geldi. Değeri ifade olarak işle kutusunu yeniden işaretle.'], i: IS('@0:kutusunu', 'bolum/functions', 'dugum/1', 'alan/ifade')},
    's1-true': {c: ['Cevap true geldi, çünkü akış bir Döndür kutusuna varmadı. Girişi Döndür kutusuna ver.'], i: IS('@0:girişi', 'bolum/functions', 'giris-yap')},
    's1-sabit': {c: ['Beşinci seviye tuttu, otuzuncu tutmadı. Formülde beş sayısı kalmış. Onun yerine seviye yaz.'], i: IS('@0:onun', 'bolum/functions', 'dugum/1', 'alan/deger')},
    's1-sifir': {c: ['Cevap sıfır çıktı. Tanınmayan ad sıfır sayılır. Formülde seviye adı, script nasıl yolluyorsa öyle yazılsın.'], i: IS('@0:formülde', 'bolum/functions', 'dugum/1', 'alan/deger')},
    's1-parantez': {c: ['Çarpma ile toplamanın sırası karışmış. İlk iş ikiyle çarpmak, en son üç eklemek.'], i: IS('@0:ilk', 'bolum/functions', 'dugum/1', 'alan/deger')},
    's1-formul': {c: ['Fonksiyon cevap veriyor, sayı tutmuyor. Seviyeyi ikiyle çarp, sonra üç ekle.'], i: IS('@0:seviyeyi', 'bolum/functions', 'dugum/1', 'alan/deger')},
    's1-dene': {c: ['Hesap doğru! Şimdi Scriptler bölümünde dene scriptini çalıştır, cevabı kendi gözünle gör.'], i: IS('@0:scriptler', 'bolum/scripts', 'calistir')},
    'k1-ekle': {c: ['Fonksiyonlar bölümünde ekle düğmesine bas. Adı odul olsun, sonra tamam de.'], i: IS('@0:ekle', 'bolum/functions', '+')},
    'k1-dugum': {c: ['Fonksiyon hazır, içi boş. Düğüm ekle düğmesine bas, Döndür’ü seç.'], i: IS('@0:düğüm', 'dugum+', 'dugumtur/dondur')},
    'k1-deger': {c: ['Döndür kutusunun dönüş değerine formülü yaz. Seviye çarpı iki, artı üç.'], i: [...IS('@0:değerine', 'dugum/1', 'alan/deger'), ['@0:formülü', 'etiket', 'panel:alan/deger', 'seviye * 2 + 3', 'sari', '@0+900']]},
    's1-goster': {gosteri: true, kurulum: K1, ortam: O1, panel: 'functions', duzen: 'oyun', c: [
      ['Yeni fonksiyon, adı odul.', null, 0.2], ['Döndür ekliyorum. Seviye çarpı iki, artı üç. Girişi de ona veriyorum.', null, 0.2], ['Scripti çalıştırıyorum. On üç ve altmış üç!', null, 0.3],
    ], i: [...BAS('@0', '+'), YAZ('@0:adı', 'ad', 'odul'), ...BAS('@0!', 'tamam'), ...DGM('@1', 'dondur'), YAZ('@1:seviye', 'alan/deger', 'seviye * 2 + 3'), ...BAS('@1:girişi', 'giris-yap'), ...CAL('@2'), ['@2:üç-20', 'panelkapat'], ['@2:üç', 'fare', 'sohbet']]},
    // ---- 2. Kopuk ok ----
    's2-dogru': {c: ['true gitti, sayı geldi. Bir daha true görürsen, haritada sönük kalan kutuya bakarsın!'], i: [KUT]},
    's2-true': {c: ['İşte o true. Akış Matematik’te bitti, Döndür’e varamadı. İki kutunun arasında ne eksik?'], i: IS('@0:arasında', 'bolum/functions', 'cikis/1')},
    's2-ters': {c: ['Ok var, ama ters duruyor. Döndür’den bağı kaldır, bu kez Matematik’in yuvarlağından başla.'], i: IS('@0:bağı', 'bolum/functions', 'dugum/2', 'bagsiz')},
    's2-silindi': {c: ['Döndür kutusu silinmiş, cevabı verecek kimse kalmadı. Yenisini ekle ya da baştan kur düğmesine bas.'], i: IS('@0:baştan', 'bastan')},
    's2-giris': {c: ['Giriş işareti kaybolmuş, fonksiyon hiç başlamıyor. Matematik kutusunu seç ve giriş düğümü yap.'], i: IS('@0:giriş#2', 'bolum/functions', 'dugum/1', 'giris-yap')},
    's2-yazi': {c: ['Döndür’e varıldı, ama formül yazı gibi geri geldi. Değeri ifade olarak işle kutusunu yeniden işaretle.'], i: IS('@0:kutusunu', 'bolum/functions', 'dugum/2', 'alan/ifade')},
    's2-atladi': {c: ['Fonksiyon artık Döndür’den başlıyor, çarpma hiç yapılmadı. Girişi Matematik’e geri ver, sonra ikisini okla bağla.'], i: IS('@0:girişi', 'bolum/functions', 'dugum/1', 'giris-yap')},
    's2-hesap': {c: ['Sayı geldi, ama beklenen on üç değil. Kutulardan birinin içi değişmiş. İkiyle çarp, üç ekle.'], i: IS('@0:kutulardan', 'bolum/functions', 'dugum/1')},
    's2-dene': {c: ['Fonksiyon düzeldi. Şimdi dene scriptini çalıştır, true yerine ne geldiğini gör.'], i: IS('@0:dene', 'bolum/scripts', 'calistir')},
    'k2-dene': {c: ['Tahminle başlama. Scriptler bölümünde dene scriptini çalıştır, sonra kapatıp haritaya bak.'], i: IS('@0:scriptler', 'bolum/scripts', 'calistir')},
    'k2-ok': {c: ['Matematik kutusunun altındaki yuvarlağa bas, sonra Döndür kutusuna bas. Ok kurulsun.'], i: [...IS('@0:yuvarlağa', 'bolum/functions', 'cikis/1'), ['@0:döndür', 'fare', 'panel:dugum/2']]},
    's2-goster': {gosteri: true, kurulum: K2, ortam: O1, panel: 'functions/odul', duzen: 'oyun', c: [
      ['Matematik’in yuvarlağı, sonra Döndür. Eksik olan tek şey bu oktu.', null, 0.2], ['Çalıştırıyorum. On üç ve altmış üç, iki kutu da yandı!', null, 0.3],
    ], i: [...OK('@0', 1, 2), ...CAL('@1'), ['@1:on-14', 'panelkapat'], ['@1:on', 'fare', 'sohbet'], ['@1:kutu', 'fare', 'oyun']]},
    // ---- 3. Yol ve tavan ----
    's3-dogru': {c: ['Üç kural, dört kutu. Yeni başlayan beş altınını alıyor, iki yüzüncü seviye de kırkı geçemiyor!'], i: [KUT]},
    's3-bos': {c: ['Fonksiyonun içi boş, bu yüzden cevap true geliyor. Bir Koşul ekle, yolu o ayıracak.'], i: IS('@0:koşul', 'bolum/functions', 'dugum+')},
    's3-giris': {c: ['Kutular var, ama giriş yok. Koşul kutusunu seç ve giriş düğümü yap.'], i: IS('@0:giriş#2', 'bolum/functions', 'dugum/1', 'giris-yap')},
    's3-ikili': {c: ['Koşul tutmayınca yol orada bitiyor. İkili’yi işaretle, hayır yolu da açılsın.'], i: IS('@0:ikili', 'bolum/functions', 'dugum/1', 'alan/ikili')},
    's3-kip': {c: ['Koşul’un içi boş, herkesi aynı yola yolluyor. İfade olarak, seviye ondan küçük, yaz.'], i: [...IS('@0:ifade', 'bolum/functions', 'dugum/1', 'cevir/kosul', 'alan/kosul'), ['@0:seviye', 'etiket', 'panel:alan/kosul', 'seviye < 10', 'sari', '@0+900']]},
    's3-ters': {c: ['İki yol yer değiştirmiş. Birinci ok evet yoludur. Koşul’un bağını kaldır, beş altına giden oku ilk çek.'], i: IS('@0:bağını', 'bolum/functions', 'dugum/1', 'bagsiz')},
    's3-max': {c: ['Bu işlem büyük olanı seçiyor, herkes en az kırk alıyor. Tavan için küçüğünü seçen işlem gerek, min.'], i: IS('@0:min', 'bolum/functions', 'dugum/3', 'alan/islem')},
    's3-islem': {c: ['Matematik kutusu toplama yapıyor, kırkı üstüne ekliyor. İşlemi min yap.'], i: IS('@0:işlemi', 'bolum/functions', 'dugum/3', 'alan/islem')},
    's3-sinir': {c: ['Tam onuncu seviye de beş aldı. Kural ondan küçük diyor, on bunun dışında. Eşittir işaretini kaldır.'], i: IS('@0:eşittir', 'bolum/functions', 'dugum/1', 'alan/kosul')},
    's3-tavan': {c: ['İki yüzüncü seviye dört yüz altın aldı! Tavan eksik. min ile, iki katını kırkla karşılaştır.'], i: IS('@0:min', 'bolum/functions', 'dugum+')},
    's3-sifir': {c: ['Büyük seviyeler sıfır alıyor. Matematik’in çıktı adı ile Döndür’deki ad harfi harfine aynı mı? B kutusu da kırk olmalı.'].map((x) => [x, x.replace('B kutusu', 'be kutusu')]), i: IS('@0:çıktı', 'bolum/functions', 'dugum/3', 'alan/cikti')},
    's3-yol': {c: ['Bir yol daha Döndür’e varmıyor, oradan true dönüyor. Hangi kutunun altı boş? Haritada sönük kalana bak.'], i: IS('@0:kutunun', 'bolum/functions', 'dugum+')},
    's3-kucuk': {c: ['Seviyesi ondan küçük olan hep beş almalı. Koşul’un ifadesine ve birinci yoldaki Döndür’e bak.'], i: IS('@0:koşul', 'bolum/functions', 'dugum/1')},
    's3-buyuk': {c: ['Küçük seviyeler tamam. Ötekiler seviyenin iki katını almalı, en çok kırk. Matematik kutusuna bir bak.'], i: IS('@0:matematik', 'bolum/functions', 'dugum/3')},
    's3-dene': {c: ['Üç kural da doğru! Şimdi dene scriptini çalıştır, beş ve kırk görmelisin.'], i: IS('@0:dene', 'bolum/scripts', 'calistir')},
    'k3-kosul': {c: ['İlk kutu Koşul. Düğüm ekle düğmesine bas ve onu seç.'], i: IS('@0:düğüm', 'dugum+', 'dugumtur/kosul')},
    'k3-kip': {c: ['Koşul kutusunu seç, ifadeye geç düğmesine bas.'], i: IS('@0:ifadeye', 'dugum/1', 'cevir/kosul')},
    'k3-ifade': {c: ['İfadeye, seviye ondan küçük, yaz.'], i: [...IS('@0:ifadeye', 'dugum/1', 'alan/kosul'), ['@0:seviye', 'etiket', 'panel:alan/kosul', 'seviye < 10', 'sari', '@0+900']]},
    'k3-ikili': {c: ['Şimdi İkili kutusunu işaretle. Yol ikiye ayrılsın.'], i: IS('@0:ikili', 'dugum/1', 'alan/ikili')},
    'k3-bes': {c: ['Küçük seviyeler için bir Döndür ekle, değerine beş yaz.'], i: IS('@0:döndür', 'dugum+', 'alan/deger')},
    'k3-birinci': {c: ['Koşul’un yuvarlağına, sonra beş veren Döndür’e bas. İlk çektiğin ok, evet yoludur.'], i: [...IS('@0:yuvarlağına', 'cikis/1'), ['@0:döndür', 'fare', 'panel:dugum/2']]},
    'k3-hesap': {c: ['Sıra öteki yolda. Koşul kutusunu seç, bir Matematik düğümü ekle.'], i: IS('@0:matematik', 'dugum/1', 'dugum+')},
    'k3-min': {c: ['Matematik toplama ile gelir. İşlem listesinden min seç, tavanı o koyar.'], i: IS('@0:işlem', 'dugum/3', 'alan/islem')},
    'k3-ab': {c: [['A kutusuna seviye çarpı iki, B kutusuna kırk yaz. min küçüğünü verecek.', 'a kutusuna seviye çarpı iki, be kutusuna kırk yaz. min küçüğünü verecek.']], i: [['@0:kutusuna', 'fare', 'panel:dugum/3'], ['@0:kutusuna', 'isaret', 'panel:alan/a'], ['@0:kutusuna', 'etiket', 'panel:alan/a', 'seviye * 2', 'sari', '@0+900'], ...IS('@0:kutusuna#2', 'alan/b')]},
    'k3-cikti': {c: ['Çıkan sayının bir adı olsun. Çıktı anahtarına altin yaz, noktasız harf kullanma.'], i: IS('@0:çıktı', 'dugum/3', 'alan/cikti')},
    'k3-ikinci': {c: ['Koşul’un ikinci okunu Matematik kutusuna çek. Bu, hayır yolu.'], i: [...IS('@0:ikinci', 'cikis/1'), ['@0:matematik', 'fare', 'panel:dugum/3']]},
    'k3-altin': {c: ['Matematik hesaplıyor, ama cevap vermiyor. Altına bir Döndür ekle, değerine altin yaz.'], i: IS('@0:döndür', 'dugum+', 'alan/deger')},
    'k3-son': {c: ['Son ok kaldı. Matematik’in yuvarlağına, sonra alttaki Döndür’e bas.'], i: [...IS('@0:yuvarlağına', 'cikis/3'), ['@0:alttaki', 'fare', 'panel:dugum/4']]},
    's3-goster': {gosteri: true, kurulum: K3, ortam: O1, panel: 'functions/odul', duzen: 'oyun', c: [
      ['Koşul, giriş. Seviye ondan küçükse. İkili işaretli.', null, 0.2], ['Birinci ok, beş veren Döndür’e.', null, 0.2], ['İkinci ok Matematik’e. İşlem min, seviyenin iki katı ile kırk. Çıktısı altin.', null, 0.2], ['Onun altında da altin döndüren kutu.', null, 0.2], ['Çalıştırıyorum. Beş ve kırk!', null, 0.3],
    ], i: [...DGM('@0', 'kosul'), ...BAS('@0:giriş', 'giris-yap', 'cevir/kosul'), YAZ('@0:seviye', 'alan/kosul', 'seviye < 10'), ...BAS('@0:ikili', 'alan/ikili'), ...DGM('@1', 'dondur'), YAZ('@1:beş', 'alan/deger', '5'), ...OK('@1!', 1, 2), ...BAS('@2', 'dugum/1'), ...DGM('@2', 'hesap'), SEC('@2:işlem', 'alan/islem', 'min'), YAZ('@2:seviyenin', 'alan/a', 'seviye * 2'), YAZ('@2:kırk', 'alan/b', '40'), YAZ('@2:çıktısı', 'alan/cikti', 'altin'), ...OK('@2!', 1, 3),
      ...DGM('@3', 'dondur'), YAZ('@3:altin', 'alan/deger', 'altin'), ...OK('@3!', 3, 4), ...CAL('@4'), ['@4:beş-14', 'panelkapat'], ['@4:beş', 'fare', 'sohbet']]},
    // ---- 4. Tek hesap ----
    's4-dogru': {c: ['Üç ödül de aynı kapıdan geçiyor. Yarın kural değişirse, tek bir kutu değişecek!'], i: [KUT]},
    's4-basla': {c: ['Scriptte aynı formül üç kez duruyor. Fonksiyona soran küçük bir yardımcı yaz, soru satırı görev kutusunda.'], i: [['@0:formül', 'fare', 'panel:kayit/odul_ver'], ['@0:soru', 'fare', 'gorev']]},
    's4-verisiz': {c: ['Fonksiyona sordun, ama seviyeyi yollamadın. Bilmediği seviyeyle hesap yapamadı, cevap sıfır çıktı. İkinci bilgiyi de ekle.'], i: [['@0:ikinci', 'fare', 'editor']]},
    's4-veri': {c: ['Yolladığın bilgi okunamadı, cevap sıfır çıktı. Seviye adı tırnağın içinde, sayının kendisi dışında kalsın, araya artı koy.'], i: [['@0:seviye', 'fare', 'editor']]},
    's4-boss': {c: ['Üçü de fonksiyona soruyor. Boss yalnız kendi üç katını unutmuş. Gelen cevabı üçle çarp.'], i: [['@0:gelen', 'fare', 'editor']]},
    's4-kopya': {c: ['Otuzu kırk yaptın, bugün sayılar tutuyor. Ama formül hâlâ üç yerde. Yarın kural değişince yine biri unutulur. Üçü de fonksiyona sorsun.'], i: [['@0:üçü', 'fare', 'editor']]},
    's4-biri': {c: ['Yolun yarısı tamam. Bir olay hâlâ kendi formülünü kullanıyor. Scriptte kalan eski satırı bul, o da sorsun.'], i: [['@0:scriptte', 'fare', 'editor']]},
    's4-ad': {c: ['Bu adda bir fonksiyon yok. Hata çıkmadı, cevap true geldi. Tırnağın içine odul yaz.'], i: [['@0:tırnağın', 'fare', 'editor']]},
    's4-return': {c: ['Yardımcı fonksiyon soruyor, ama cevabı geri vermiyor. O satırın başına return ekle.'], i: [['@0:satırın', 'fare', 'editor']]},
    's4-sayi': {c: ['On ikinci seviyede yirmi dört, yirmi dört ve yetmiş iki gelmeliydi. Üç satıra da bir bak.'], i: [['@0:üç', 'fare', 'editor']]},
    's4-dene': {c: ['Script hazır! Şimdi üç olayı da sohbetten çalıştır. sandik, gorev ve boss.'], i: [['@0:sohbetten', 'fare', 'panel:kapat'], ['@0:sohbetten', 'fare', 'sohbetKutusu'], ['@0:sohbetten', 'isaret', 'sohbetKutusu']]},
    'k4-ac': {c: ['Paneli aç. Scriptler bölümünde odul_ver seni bekliyor.'].map((x) => [x, x.replace('odul_ver', 'ödül ver')]), i: IS('@0:paneli', 'panelAc')},
    'k4-kopru': {c: [['Boş bir yere seviyeOdulu adında küçük bir fonksiyon yaz. İçinde tek satır, odul fonksiyonuna sorup cevabı geri versin.', 'Boş bir yere, seviye ödülü adında küçük bir fonksiyon yaz. İçinde tek satır, ödül fonksiyonuna sorup cevabı geri versin.']], i: [['@0:boş', 'fare', 'editor'], ['@0:tek', 'etiket', 'panel:kayit/odul_ver', 'return c.executeFunction("odul", ...);', 'sari', '@0+900']]},
    'k4-don': {c: ['Soru satırının başına return koy. Yoksa cevap içeride kalır, dışarıya bir şey gelmez.'], i: [['@0:başına', 'fare', 'editor']]},
    'k4-sandik': {c: ['Yardımcın hazır. sandik içindeki eski formülü sil, sayıyı yardımcından alsın.'], i: [['@0:eski', 'fare', 'editor'], ['@0:sayıyı', 'etiket', 'panel:kayit/odul_ver', 'ver(c, seviyeOdulu(c));', 'sari', '@0+900']]},
    'k4-gorev': {c: ['Sandık tamam. Aynısını gorev için de yap, otuz orada kalmıştı.'], i: [['@0:gorev', 'fare', 'editor']]},
    'k4-boss': {c: ['Sıra boss içinde. Eski formülü sil, gelen cevabı üçle çarp.'], i: [['@0:eski', 'fare', 'editor'], ['@0:gelen', 'etiket', 'panel:kayit/odul_ver', 'ver(c, seviyeOdulu(c) * 3);', 'sari', '@0+900']]},
    'k4-uc': {c: ['Boss üç kat veriyordu. Cevabı üçle çarpmayı unutma.'], i: [['@0:cevabı', 'fare', 'editor']]},
    ...Object.fromEntries([['sandik', 'Panel kapandı. Sohbet kutusuna olay komutunu yaz, sonuna sandik koy.'], ['gorev', 'Sandık çalıştı. Aynı komutu bu kez gorev için yaz.'], ['boss', 'Son olay boss. Aynı komutu onun için de yaz.']].map(([x, y]) => ['k4-y' + x, {c: [y], i: [['@0', 'fare', 'sohbetKutusu'], ['@0', 'isaret', 'sohbetKutusu'], ['@0:komutu', 'etiket', 'sohbetKutusu', TETIKLE(x), 'sari', '@0+900']]}])),
    's4-goster': {gosteri: true, kurulum: K4, ortam: O4, panel: 'scripts/odul_ver', duzen: 'oyun', c: [
      ['En üste küçük bir yardımcı. Seviyeyi yolluyor, cevabı geri veriyor.', null, 0.2], ['Üç formülü siliyorum. Üçü de ona soruyor, boss üçle çarpıyor.', null, 0.2], ['Kapatıp üç olayı deniyorum. Yirmi dört, yirmi dört, yetmiş iki!', null, 0.3],
    ], i: [['@0', 'fare', '1:function'], ['@0:küçük', 'degistir', 1, 'function sandik(c)', KOPRU().join('\n') + '\n\nfunction sandik(c)'], ['@1', 'kod', C4()], ['@1:soruyor', 'fare', '8:seviyeOdulu'], ['@1:boss', 'fare', '18:* 3'], ['@2-10', 'panelkapat'], ...['sandik', 'gorev', 'boss'].map((x) => ['@2:üç', 'sohbetyaz', TETIKLE(x)]), ['@2:yirmi', 'fare', 'sohbet']]},
    // ---- 5. Boss ödülü ----
    's5-dogru': {c: ['Yetmiş iki! Boss ödülü artık ötekinin üstüne kurulu. Alttaki değişirse, üstteki kendiliğinden uyar.'], i: [KUT]},
    's5-yok': {c: ['Script boss ödülünü soruyor, ama öyle bir fonksiyon yok. Fonksiyonlar bölümünde ekle, adı boss_odulu.'], i: IS('@0:ekle', 'bolum/functions', '+')},
    's5-ad': {c: ['Yeni bir fonksiyon var, ama adı tutmuyor. Script boss_odulu diye soruyor. Adlandır düğmesiyle düzelt.'], i: IS('@0:adlandır', 'bolum/functions', 'adlandir')},
    's5-giris': {c: ['Boss ödülünün girişi yok, o yüzden hiç başlamıyor. Fonksiyon kutusunu seç ve giriş düğümü yap.'], i: IS('@0:giriş', 'bolum/functions', 'kayit/boss_odulu', 'dugum/1', 'giris-yap')},
    's5-secilmedi': {c: ['Fonksiyon kutusu kime soracağını bilmiyor. Listeden odul seç.'], i: IS('@0:listeden', 'bolum/functions', 'dugum/1', 'alan/fonksiyon')},
    's5-ok': {c: ['Cevap true, yani Döndür’e varılmadı. Fonksiyon kutusundan Döndür’e bir ok çek.'], i: IS('@0:ok', 'bolum/functions', 'cikis/1')},
    's5-cikti': {c: ['odul cevap verdi, ama cevabı koyacak bir ad yoktu, kayboldu. Çıktı anahtarına taban yaz.'], i: IS('@0:çıktı', 'bolum/functions', 'dugum/1', 'alan/cikti')},
    's5-adlar': {c: ['Sonuç sıfır. Çıktı anahtarı ile Döndür’deki ad birbirini tutmuyor. İkisine de taban yaz.'], i: IS('@0:döndür', 'bolum/functions', 'dugum/2', 'alan/deger')},
    's5-uc': {c: ['odul cevabı olduğu gibi geçti. Boss üç katını verir, Döndür’de tabanı üçle çarp.'], i: IS('@0:döndür', 'bolum/functions', 'dugum/2', 'alan/deger')},
    's5-kopya': {c: ['Sayı doğru, ama hesabı buraya kopyalamışsın. Yarın kural değişirse burası eski kalır. Fonksiyon düğümüyle odul fonksiyonuna sor.'], i: IS('@0:düğümüyle', 'bolum/functions', 'dugum+')},
    's5-hesap': {c: ['Cevap geliyor, sayı tutmuyor. On ikinci seviye yetmiş iki almalı, yani gelen cevabın tam üç katı.'], i: IS('@0:gelen', 'bolum/functions', 'dugum/2', 'alan/deger')},
    's5-dene': {c: ['Zincir kuruldu! dene scriptini çalıştır, yetmiş iki yazmalı.'], i: IS('@0:dene', 'bolum/scripts', 'calistir')},
    'k5-ekle': {c: ['Fonksiyonlar bölümünde ekle düğmesine bas. Adı boss_odulu olsun.'], i: [...IS('@0:ekle', 'bolum/functions', '+'), ['@0:adı', 'etiket', 'panel:ad', 'boss_odulu', 'sari', '@0+900']]},
    'k5-dugum': {c: ['Düğüm ekle düğmesine bas, Fonksiyon’u seç. Soruyu o soracak.'], i: IS('@0:düğüm', 'kayit/boss_odulu', 'dugum+', 'dugumtur/fonksiyon')},
    'k5-sec': {c: ['Kutuyu seç. Fonksiyon listesinden odul seç, ona soracağız.'], i: IS('@0:listesinden', 'dugum/1', 'alan/fonksiyon')},
    'k5-cikti': {c: ['Gelen cevabın bir adı olsun. Çıktı anahtarına taban yaz.'], i: IS('@0:çıktı', 'dugum/1', 'alan/cikti')},
    'k5-dondur': {c: ['Altına bir Döndür ekle, değeri taban çarpı üç olsun.'], i: [...IS('@0:döndür', 'dugum+', 'alan/deger'), ['@0:taban', 'etiket', 'panel:alan/deger', 'taban * 3', 'sari', '@0+900']]},
    'k5-ok': {c: ['İki kutu bağlı değil. Fonksiyon kutusunun yuvarlağına, sonra Döndür’e bas.'], i: [...IS('@0:yuvarlağına', 'cikis/1'), ['@0:döndür', 'fare', 'panel:dugum/2']]},
    's5-goster': {gosteri: true, kurulum: K5, ortam: O1, panel: 'functions', duzen: 'oyun', c: [
      ['Yeni fonksiyon, boss_odulu.', null, 0.2], ['Fonksiyon düğümü, giriş. odul cevap verecek, adı taban olacak.', null, 0.2], ['Altında Döndür, taban çarpı üç. Çalıştırıyorum. Yetmiş iki!', null, 0.3],
    ], i: [...BAS('@0', '+'), YAZ('@0:boss', 'ad', 'boss_odulu'), ...BAS('@0!', 'tamam'), ...DGM('@1', 'fonksiyon'), ...BAS('@1:giriş', 'giris-yap'), SEC('@1:odul', 'alan/fonksiyon', 'odul'), YAZ('@1:taban', 'alan/cikti', 'taban'), ...DGM('@2', 'dondur'), YAZ('@2:taban', 'alan/deger', 'taban * 3'), ...OK('@2:üç', 1, 2), ...CAL('@2:çalıştırıyorum'), ['@2!-10', 'panelkapat'], ['@2!', 'fare', 'sohbet']]},
    // ---- 6. Unvan ----
    's6-dogru': {c: ['Çırak, Kalfa, Usta. Sayı girdi, yazı çıktı. Uzun bir koşul merdiveni yerine tek bir liste!'], i: [KUT]},
    's6-bos': {c: ['Unvan fonksiyonunun içi boş, cevap true geliyor. Bir Liste düğümü ekleyerek başla.'], i: IS('@0:liste', 'bolum/functions', 'dugum+')},
    's6-giris': {c: ['Giriş işareti yok, hiçbir kutu çalışmıyor. Listeyi kuran kutuyu seç ve giriş düğümü yap.'], i: IS('@0:giriş#2', 'bolum/functions', 'dugum/1', 'giris-yap')},
    's6-ok': {c: ['Cevap true, yani zincir bir yerde kopuk. Haritada sönük kalan kutuya bir üsttekinden ok çek.'], i: IS('@0:ok', 'bolum/functions')},
    's6-ifade': {c: ['Sıfır geldi. Unvanlar formül gibi okunmuş. Listeyi kuran düğümde, Değer bir ifade kutusunun işaretini kaldır.'], i: IS('@0:kutusunun', 'bolum/functions', 'dugum/1', 'alan/degerIfade')},
    's6-sifir': {c: ['Cevap sıfır, demek bir ad tutmuyor. Çıktı anahtarına yazdığın adı, onu kullanan kutuda harfi harfine yaz.'], i: IS('@0:çıktı', 'bolum/functions', 'dugum/3', 'alan/cikti')},
    's6-yuvarla': {c: ['Beşinci seviye hemen Kalfa oldu. Liste yarımı bire yuvarladı. Sırayı floor ile aşağı indirip öyle ver.'], i: IS('@0:sırayı', 'bolum/functions', 'dugum/2')},
    's6-dondurifade': {c: ['Unvan yerine kutunun adı geldi. Döndür’de, değeri ifade olarak işle kutusu açık olmalı.'], i: IS('@0:değeri', 'bolum/functions', 'dugum/4', 'alan/ifade')},
    's6-sira': {c: ['Bir yazı geldi, ama Çırak değil. Listede ilk sırada Çırak dursun, sıra da seviyenin onda biri olsun.'], i: IS('@0:listede', 'bolum/functions', 'dugum/1', 'alan/deger')},
    's6-adlar': {c: ['Çırak doğru, ötekilerden biri tutmuyor. Virgülden sonra boşluk bırakma, Kalfa ve Usta tam böyle yazılsın.'], i: IS('@0:virgülden', 'bolum/functions', 'dugum/1', 'alan/deger')},
    's6-dene': {c: ['Unvanlar doğru! Şimdi dene scriptini çalıştır, üçünü alt alta gör.'], i: IS('@0:dene', 'bolum/scripts', 'calistir')},
    'k6-liste': {c: ['Düğüm ekle düğmesine bas, Liste’yi seç. İşlemi create kalsın, listeyi o kurar.'], i: IS('@0:düğüm', 'dugum+', 'dugumtur/liste')},
    'k6-ad': {c: ['Liste anahtarına unvanlar yaz. Değerine de üç unvanı virgülle, boşluksuz yaz.'], i: [['@0:liste', 'fare', 'panel:dugum/1'], ['@0:anahtarına', 'isaret', 'panel:alan/liste'], ...IS('@0:değerine', 'alan/deger'), ['@0:değerine', 'etiket', 'panel:alan/deger', 'Çırak,Kalfa,Usta', 'sari', '@0+900']]},
    'k6-ifade': {c: ['Unvanlar bir formül değil. Değer bir ifade kutusunun işaretini kaldır.'], i: IS('@0:kutusunun', 'dugum/1', 'alan/degerIfade')},
    'k6-hesap': {c: ['Hangi unvan? Bir Matematik ekle, işlemini floor yap.'], i: IS('@0:matematik', 'dugum+', 'alan/islem')},
    'k6-floor': {c: [['A kutusuna seviye bölü on yaz. Çıktı anahtarına da sira.', 'a kutusuna seviye bölü on yaz. Çıktı anahtarına da, sıra.']], i: [['@0:kutusuna', 'fare', 'panel:dugum/2'], ['@0:kutusuna', 'isaret', 'panel:alan/a'], ['@0:seviye', 'etiket', 'panel:alan/a', 'seviye / 10', 'sari', '@0+900'], ...IS('@0:çıktı', 'alan/cikti')]},
    'k6-get': {c: ['Bir Liste daha ekle. Bu kez işlemi get, yani o sıradakini al.'], i: IS('@0:liste', 'dugum+', 'alan/islem')},
    'k6-alan': {c: ['Bu düğümün üç kutusu var. Liste anahtarı unvanlar, değer sira, çıktı unvan. Burada ifade açık kalsın.'], i: [['@0:liste', 'fare', 'panel:dugum/3'], ['@0:liste', 'isaret', 'panel:alan/liste'], ['@0:değer', 'isaret', 'panel:alan/deger'], ...IS('@0:çıktı', 'alan/cikti')]},
    'k6-dondur': {c: ['En alta bir Döndür ekle, değerine unvan yaz.'], i: IS('@0:döndür', 'dugum+', 'alan/deger')},
    'k6-ok': {c: ['Kutular hazır. Şimdi yukarıdan aşağı üç okla sırayla bağla.'], i: IS('@0:yukarıdan', 'cikis/1')},
    's6-goster': {gosteri: true, kurulum: K6, ortam: O1, panel: 'functions/unvan', duzen: 'oyun', c: [
      ['Liste, adı unvanlar. İçinde üç unvan, ifade kapalı.', null, 0.2], ['Matematik, floor. Seviyenin onda biri, adı sira.', null, 0.2], ['İkinci liste get ile o sıradakini alıyor. Döndür onu veriyor.', null, 0.2], ['Üç okla bağlıyorum.', null, 0.2], ['Çalıştırıyorum. Çırak, Kalfa, Usta!', null, 0.3],
    ], i: [...DGM('@0', 'liste'), ...BAS('@0', 'giris-yap'), YAZ('@0:adı', 'alan/liste', 'unvanlar'), YAZ('@0:üç', 'alan/deger', 'Çırak,Kalfa,Usta'), ...BAS('@0:ifade', 'alan/degerIfade'), ...DGM('@1', 'hesap'), SEC('@1:floor', 'alan/islem', 'floor'), YAZ('@1:seviyenin', 'alan/a', 'seviye / 10'), YAZ('@1:adı', 'alan/cikti', 'sira'),
      ...DGM('@2', 'liste'), SEC('@2:get', 'alan/islem', 'get'), YAZ('@2:get', 'alan/liste', 'unvanlar'), YAZ('@2:sıradakini', 'alan/deger', 'sira'), YAZ('@2:alıyor', 'alan/cikti', 'unvan'), ...DGM('@2:döndür', 'dondur'), YAZ('@2:onu', 'alan/deger', 'unvan'), ...OK('@3', 1, 2), ...OK('@3', 2, 3), ...OK('@3', 3, 4), ...CAL('@4'), ['@4:çırak-14', 'panelkapat'], ['@4:çırak', 'fare', 'sohbet']]},
    // ---- 7. Soru ----
    's7-dogru': {c: ['Evet! Kutu ya da kod, önemli olan tek kopya olması. Kod bilmeyen bir arkadaşın da sayıyı panelden değiştirebilir.']},
    's7-yavas': {c: ['Hız farkını oyuncu hissetmez. Tartıyı düşün. Ayarı bozulunca kaç yerde düzeltiyordun?']},
    's7-donus': {c: ['Script fonksiyonları da cevap döndürür, bunu ilk kendi fonksiyonundan beri yapıyorsun. Asıl fark, kuralın kaç yerde durduğu.']},
    's7-ipucu': {c: ['Az önceki üç olayı düşün. Kural değişince kaç yere dokunman gerekti?']},
    // ---- 8. Kapı ----
    's8-dogru': {c: ['Koşul fonksiyonu tanımıyordu, sen cevabı onun okuyabildiği yere koydun. Artık her koşul bu sayıyı kullanabilir!'], i: [KUT]},
    's8-basla': {c: ['Deftere yazan bir kutu yok, Koşul neye bakacağını bilmiyor. Üstüne bir Tetikleyici ekle. İçine koyacağın satır görev kutusunda.'], i: [...IS('@0:tetikleyici', 'bolum/events', 'dugum+'), ['@0:görev', 'fare', 'gorev']]},
    's8-tanimaz': {c: ['Koşul odul diye bir fonksiyon tanımaz, sıfır sayar. Bir Tetikleyici cevabı deftere yazsın, Koşul defteri okusun.'], i: IS('@0:tetikleyici', 'bolum/events', 'dugum+')},
    's8-sonra': {c: ['Yazan kutu, Koşul’dan sonra çalışıyor. Koşul baktığında defter daha boş. Oku çevir, giriş Tetikleyici olsun.'], i: IS('@0:oku', 'bolum/events', 'dugum/2', 'bagsiz')},
    's8-ok': {c: ['Tetikleyici ile Koşul arasında ok yok, iş yarıda kalıyor. Tetikleyici’nin yuvarlağına, sonra Koşul’a bas.'], i: IS('@0:yuvarlağına', 'bolum/events', 'cikis/5')},
    's8-giris': {c: ['Olay hâlâ Koşul’dan başlıyor, yazan kutu atlanıyor. Tetikleyici’yi seç ve giriş düğümü yap.'], i: IS('@0:giriş', 'bolum/events', 'dugum/5', 'giris-yap')},
    's8-bos': {c: ['Tetikleyici çalıştı, ama deftere bir şey yazmadı. İçine satır içi bir script koy, görev kutusundaki satırı yaz.'], i: IS('@0:içine', 'bolum/events', 'dugum/5', 'alan/tetik')},
    's8-ifade': {c: ['Cevap deftere yazılıyor! Koşul’un içi boş, herkes geçiyor. Şimdi defteri okusun. İfadesine, odul durumu en az yirmi, yaz.'], i: IS('@0:ifadesine', 'bolum/events', 'dugum/2', 'alan/kosul')},
    's8-sunucu': {c: ['Koşul yanlış deftere bakıyor, sunucununkine. Adın yanına virgül koyup subject yaz, oyuncununkini okusun.'], i: IS('@0:adın', 'bolum/events', 'dugum/2', 'alan/kosul')},
    's8-tirnak': {c: ['subject burada bir yazı değil, tırnaksız yazılır. İki yanındaki tırnakları sil.'], i: IS('@0:tırnakları', 'bolum/events', 'dugum/2', 'alan/kosul')},
    's8-adlar': {c: ['Yazan da var, okuyan da, ama buluşamıyorlar. İki yerde de durumun adı odul olsun, sınır da yirmi.'], i: IS('@0:iki', 'bolum/events', 'dugum/2', 'alan/kosul')},
    's8-herkes': {c: ['Beşinci seviyenin ödülü yalnız beş altın, yine de geçti. Cevap her seferinde yeniden yazılıyor mu, sınır yirmi mi?'], i: IS('@0:sınır', 'bolum/events', 'dugum/2', 'alan/kosul')},
    's8-tetikle': {c: ['Kapı doğru çalışıyor. Bir de kendin gör, olayı tetikle düğmesine bas.'], i: IS('@0:tetikle', 'bolum/events', 'calistir')},
    'k8-tetik': {c: ['Düğüm ekle düğmesine bas, Tetikleyici’yi seç. Deftere o yazacak.'], i: IS('@0:düğüm', 'dugum+', 'dugumtur/tetik')},
    'k8-giris': {c: ['Olay artık bu kutudan başlamalı. Tetikleyici’yi seç, giriş düğümü yap düğmesine bas.'], i: IS('@0:giriş', 'dugum/5', 'giris-yap')},
    'k8-ac': {c: ['Tetikleyici kutusunu seç, tetikleyicileri düzenle düğmesine bas.'], i: IS('@0:düzenle', 'dugum/5', 'alan/tetik')},
    'k8-script': {c: ['Ekle düğmesine bas, listeden Script’i seç.'], i: IS('@0:ekle', 'blok+', 'tur/script')},
    'k8-satirici': {c: ['Satır içi kutusunu işaretle, altında bir kod kutusu açılır.'], i: IS('@0:satır', 'alan/tetik', 'blok/0', 'alan/satirici')},
    'k8-kod': {c: ['Kutuya görev kutusundaki satırı yaz. Fonksiyona soruyor, cevabı oyuncunun defterine koyuyor.'], i: [...IS('@0:kutuya', 'alan/tetik', 'blok/0', 'alan/kod'), ['@0:fonksiyona', 'etiket', 'panel:alan/satirici', '...setNumber("odul", c.executeFunction("odul",', 'sari', '@0+900'], ['@0:cevabı', 'etiket', 'panel:alan/kod', '"{seviye:" + c.getSubject().getXpLevel() + "}"));', 'sari', '@0+900']]},
    'k8-ok': {c: ['Bitti’ye bas. Sonra Tetikleyici’nin yuvarlağına, ardından Koşul’a bas.'], i: [['@0:bitti', 'fare', 'panel:bitti'], ...IS('@0:yuvarlağına', 'cikis/5'), ['@0:koşul', 'fare', 'panel:dugum/2']]},
    'k8-ifade': {c: ['Koşul’u seç. İfadesi, odul durumu en az yirmi olsun. Oyuncunun defteri için subject de yaz.'], i: [...IS('@0:ifadesi', 'dugum/2', 'alan/kosul'), ['@0:ifadesi', 'etiket', 'panel:alan/kosul', 'state("odul", subject) >= 20', 'sari', '@0+900']]},
    'k8-tetikle': {c: ['Hepsi yerinde görünüyor. Olayı tetikle düğmesine bas.'], i: IS('@0:tetikle', 'bitti', 'calistir')},
    's8-goster': {gosteri: true, kurulum: K8, ortam: O8, panel: 'events/kapi', duzen: 'oyun', c: [
      ['Bir Tetikleyici ekleyip giriş yapıyorum. İçinde ödülü sorup deftere yazan satır.', null, 0.2], ['Oku Koşul’a çekiyorum. Koşul, odul durumu en az yirmi mi diye bakıyor.', null, 0.2], ['Tetikliyorum. Kapı açık! Seviyeyi beş yapınca, henüz erken.', null, 0.3],
    ], i: [...DGM('@0', 'tetik'), ...BAS('@0:giriş', 'giris-yap'), ...BAS('@0:içinde', 'alan/tetik', 'blok+', 'tur/script', 'alan/satirici'), YAZ('@0:ödülü', 'alan/kod', YAZ8), ...BAS('@0!', 'bitti'), ...OK('@1', 5, 2), YAZ('@1:koşul#2', 'alan/kosul', 'state("odul", subject) >= 20'), ...BAS('@2', 'calistir'), ['@2:kapı', 'fare', 'sohbet'], YAZ('@2:seviyeyi', 'ayar/seviye', '5'), ['@2:seviyeyi', 'sohbetyaz', TETIKLE('kapi')]]},
    's9-dogru': {c: ['Dördü de tamam. Artık kendi dünyanda da tek bir tartın var!'], i: [['@0', 'kutla', 'metin']]},
  },
  dene: {
    1: [
      ['k1-ekle', [IPU]], ['s1-yok', CALIS], ['k-panel', [KAP, IPU]], ['s1-ad', [AC, ...b('bolum/functions'), ...YENI('altin'), KAP]], ['s1-bos', [AC, ...ADI('odul'), KAP]], ['k1-dugum', [AC, IPU]], ['k1-deger', [...ekle('dondur'), IPU]], ['s1-giris', [yaz('alan/deger', 'seviye * 2 + 3'), KAP]], ['k-giris', [AC, ...b('dugum/1'), IPU]],
      ['s1-dene', [BSN, ...YENI('odul'), ...ekle('dondur'), yaz('alan/deger', 'seviye * 2 + 3'), ...b('giris-yap'), KAP]], ['k-dene', [AC, IPU]], ['s1-ifade', [...b('bolum/functions', 'dugum/1', 'alan/ifade'), KAP]], ['s1-sabit', [AC, ...b('dugum/1', 'alan/ifade'), yaz('alan/deger', '5 * 2 + 3'), KAP]],
      ...[['s1-sifir', 'sevye * 2 + 3'], ['s1-parantez', '(seviye + 3) * 2'], ['s1-formul', 'seviye * 2']].map(([a, x]) => [a, [AC, ...b('dugum/1'), yaz('alan/deger', x), KAP]]), ['s1-true', [AC, ...b('dugum/1'), yaz('alan/deger', 'seviye * 2 + 3'), ...ekle('hesap'), ...b('giris-yap'), KAP]], ['s1-dogru', [AC, ...b('dugum/1', 'giris-yap'), ...CALIS]],
    ],
    2: [
      ['k2-dene', [IPU]], ['s2-true', CALIS], ['k2-ok', [IPU]], ['s2-ters', [...FNK('odul'), ...ok(2, 1), KAP]], ['s2-giris', [AC, ...b('dugum/1', 'dugum-sil'), KAP]], ['s2-silindi', [BSN, ...b('dugum/2', 'dugum-sil'), KAP]], ['s2-atladi', [BSN, ...b('dugum/2', 'giris-yap'), KAP]], ['s2-yazi', [BSN, ...ok(1, 2), ...b('alan/ifade'), KAP]],
      ['s2-hesap', [BSN, ...ok(1, 2), yaz('alan/deger', 'carpim + 5'), KAP]], ['k-panel', [IPU]], ['s2-dene', [BSN, ...ok(1, 2), KAP]], ['k-dene', [AC, IPU]], ['s2-dogru', CALIS],
    ],
    3: [
      ['k3-kosul', [IPU]], ['s3-bos', CALIS], ['k-giris', [...FNK('odul'), ...ekle('kosul'), IPU]], ['k3-kip', [...b('giris-yap'), IPU]], ['k3-ifade', [...b('cevir/kosul'), IPU]], ['k3-ikili', [yaz('alan/kosul', 'seviye < 10'), IPU]], ['k3-bes', [...b('alan/ikili'), IPU]], ['k3-birinci', [...ekle('dondur'), yaz('alan/deger', '5'), IPU]], ['k3-hesap', [...ok(1, 2), IPU]], ['s3-yol', [KAP]],
      ['k3-min', [AC, ...b('dugum/1'), ...ekle('hesap'), IPU]], ['k3-ab', [sec('alan/islem', 'min'), IPU]], ['k3-cikti', [yaz('alan/a', 'seviye * 2'), yaz('alan/b', '40'), IPU]], ['k3-ikinci', [yaz('alan/cikti', 'altin'), IPU]], ['k3-altin', [...ok(1, 3), IPU]], ['k3-son', [...ekle('dondur'), yaz('alan/deger', 'altin'), IPU]],
      ['s3-sifir', [...ok(3, 4), yaz('alan/deger', 'altın'), KAP]], ['s3-ikili', [AC, ...b('dugum/4'), yaz('alan/deger', 'altin'), ...b('dugum/1', 'alan/ikili'), KAP]], ['s3-max', [AC, ...b('dugum/1', 'alan/ikili', 'dugum/3'), sec('alan/islem', 'max'), KAP]], ['s3-islem', [AC, ...b('dugum/3'), sec('alan/islem', 'add'), KAP]],
      ['s3-sinir', [AC, ...b('dugum/3'), sec('alan/islem', 'min'), ...b('dugum/1'), yaz('alan/kosul', 'seviye <= 10'), KAP]], ['s3-kip', [AC, ...b('dugum/1'), yaz('alan/kosul', ''), KAP]], ['s3-ters', [AC, ...b('dugum/1'), yaz('alan/kosul', 'seviye < 10'), ...b('bagsiz'), ...ok(1, 3), ...ok(1, 2), KAP]], ['s3-giris', [AC, ...b('dugum/1', 'dugum-sil'), KAP]],
      ['s3-tavan', [BSN, ...ekle('dondur'), yaz('alan/deger', 'seviye < 10 ? 5 : seviye * 2'), ...b('giris-yap'), KAP]], ...[['s3-kucuk', 4, 2], ['s3-buyuk', 5, 3]].map(([a, x, y]) => [a, [AC, ...b('dugum/1'), yaz('alan/deger', `seviye < 10 ? ${x} : min(seviye * ${y}, 40)`), KAP]]), ['k-panel', [IPU]], ['s3-dene', [AC, ...b('dugum/1'), yaz('alan/deger', 'seviye < 10 ? 5 : min(seviye * 2, 40)'), KAP]], ['s3-dogru', [AC, ...CALIS]],
    ],
    4: [
      ['k4-kopru', [IPU]], ['s4-basla', [KAP, ...SOH('sandik')]], ['k4-ac', [IPU]], ...[['s4-kopya', S4.map((x) => x.replace(', 30)', ', 40)'))], ['s4-verisiz', C4({kopru: KOPRU('c.executeFunction("odul")')})], ['s4-veri', C4({kopru: KOPRU(SORU4.replace('seviye', 'level'))})], ['s4-boss', C4({boss: 'ver(c, seviyeOdulu(c));'})], ['s4-ad', C4({kopru: KOPRU(SORU4.replace('odul', 'odull'))})], ['s4-return', C4({kopru: KOPRU(SORU4, '')})],
        ['s4-biri', C4({gorev: FORMUL(30)})], ['s4-sayi', C4({boss: 'ver(c, seviyeOdulu(c) * 2);'})]].map(([a, k]) => [a, [AC, ['kod', k], KAP]]),
      ['k4-don', [AC, ['kod', C4({kopru: KOPRU(SORU4, '')})], IPU]], ...[['k4-sandik', {sandik: FORMUL(40), gorev: FORMUL(30), boss: FORMUL(40, true)}], ['k4-gorev', {gorev: FORMUL(30), boss: FORMUL(40, true)}], ['k4-boss', {boss: FORMUL(40, true)}], ['k4-uc', {boss: 'ver(c, seviyeOdulu(c));'}]].map(([a, o]) => [a, [['kod', C4(o)], IPU]]),
      ['k-kapat', [BSN, ['kod', C4()], IPU]], ['s4-dene', [KAP]], ['k4-ysandik', [IPU]], ['k4-ygorev', [...SOH('sandik'), IPU]], ['k4-yboss', [...SOH('gorev'), IPU]], ['s4-dogru', SOH('boss')],
    ],
    5: [
      ['k5-ekle', [IPU]], ['s5-yok', CALIS], ['s5-ad', [...b('bolum/functions'), ...YENI('boss'), KAP]], ['k5-dugum', [AC, ...ADI('boss_odulu'), IPU]], ['k-giris', [...ekle('fonksiyon'), IPU]], ['s5-giris', [KAP]], ['k5-sec', [AC, ...b('dugum/1', 'giris-yap'), IPU]], ['s5-secilmedi', [KAP]], ['k5-cikti', [AC, ...b('dugum/1'), sec('alan/fonksiyon', 'odul'), IPU]],
      ['k5-dondur', [yaz('alan/cikti', 'taban'), IPU]], ['k5-ok', [...ekle('dondur'), yaz('alan/deger', 'taban * 3'), IPU]], ['s5-ok', [KAP]], ['s5-uc', [AC, ...ok(1, 2), yaz('alan/deger', 'taban'), KAP]], ['s5-adlar', [AC, ...b('dugum/2'), yaz('alan/deger', 'tavan * 3'), KAP]], ['s5-cikti', [AC, ...b('dugum/2'), yaz('alan/deger', 'taban * 3'), ...b('dugum/1'), yaz('alan/cikti', ''), KAP]],
      ['s5-hesap', [AC, ...b('dugum/1'), yaz('alan/cikti', 'taban'), ...b('dugum/2'), yaz('alan/deger', 'taban * 3 + 1'), KAP]], ['s5-kopya', [BSN, ...YENI('boss_odulu'), ...ekle('dondur'), yaz('alan/deger', '(seviye < 10 ? 5 : min(seviye * 2, 40)) * 3'), ...b('giris-yap'), KAP]], ['k-panel', [IPU]],
      ['s5-dene', [BSN, ...YENI('boss_odulu'), ...ekle('fonksiyon'), ...b('giris-yap'), sec('alan/fonksiyon', 'odul'), yaz('alan/cikti', 'taban'), ...ekle('dondur'), yaz('alan/deger', 'taban * 3'), ...ok(1, 2), KAP]], ['k-dene', [AC, IPU]], ['s5-dogru', CALIS],
    ],
    6: [
      ['k6-liste', [IPU]], ['s6-bos', CALIS], ['k-giris', [...FNK('unvan'), ...ekle('liste'), IPU]], ['k6-ad', [...b('giris-yap'), IPU]], ['k6-ifade', [...UNVAN[0], IPU]], ['k6-hesap', [...b('alan/degerIfade'), IPU]], ['k6-floor', [...ekle('hesap'), sec('alan/islem', 'floor'), IPU]], ['k6-get', [...UNVAN[1], IPU]], ['k6-alan', [...ekle('liste'), sec('alan/islem', 'get'), IPU]], ['k6-dondur', [...UNVAN[2], IPU]],
      ['k6-ok', [...ekle('dondur'), yaz('alan/deger', 'unvan'), IPU]], ['s6-ok', [KAP]], ['s6-ifade', [AC, ...ok(1, 2), ...ok(2, 3), ...ok(3, 4), ...b('dugum/1', 'alan/degerIfade'), KAP]], ['s6-sifir', [AC, ...b('dugum/1', 'alan/degerIfade', 'dugum/3'), yaz('alan/cikti', 'sonuc'), KAP]], ['s6-dondurifade', [AC, ...b('dugum/3'), yaz('alan/cikti', 'unvan'), ...b('dugum/4', 'alan/ifade'), KAP]],
      ['s6-yuvarla', [AC, ...b('dugum/4', 'alan/ifade', 'dugum/2'), sec('alan/islem', 'round'), KAP]], ['s6-adlar', [AC, ...b('dugum/2'), sec('alan/islem', 'floor'), ...b('dugum/1'), yaz('alan/deger', 'Çırak, Kalfa, Usta'), KAP]], ['s6-sira', [AC, ...b('dugum/1'), yaz('alan/deger', 'Usta,Kalfa,Çırak'), KAP]], ['s6-giris', [AC, ...b('dugum/1', 'dugum-sil'), KAP]], ['k-panel', [IPU]],
      ['s6-dene', [BSN, ...ekle('liste'), ...b('giris-yap', 'alan/degerIfade'), ...UNVAN[0], ...ekle('hesap'), sec('alan/islem', 'floor'), ...UNVAN[1], ...ekle('liste'), sec('alan/islem', 'get'), ...UNVAN[2], ...ekle('dondur'), yaz('alan/deger', 'unvan'), ...ok(1, 2), ...ok(2, 3), ...ok(3, 4), KAP]], ['k-dene', [AC, IPU]], ['s6-dogru', CALIS],
    ],
    7: [['s7-ipucu', [IPU]], ['s7-yavas', 0], ['s7-donus', 2], ['s7-dogru', 1]],
    8: [
      ['k8-tetik', [IPU]], ['s8-basla', b('calistir')], ['k-panel', [IPU]], ['s8-tanimaz', [AC, ...IFADE('odul(seviye) >= 20'), KAP]], ['k8-giris', [BSN, ...ekle('tetik'), IPU]], ['s8-ok', [...b('giris-yap'), KAP]], ['k8-ac', [AC, ...b('dugum/5'), IPU]], ['k8-script', [...b('alan/tetik'), IPU]], ['k8-satirici', [...b('blok+', 'tur/script'), IPU]], ['k8-kod', [...b('alan/satirici'), IPU]],
      ['k8-ok', [yaz('alan/kod', YAZ8), IPU]], ['k8-ifade', [...b('bitti'), ...ok(5, 2), IPU]], ['s8-ifade', [KAP]], ...[['s8-sunucu', 'state("odul") >= 20'], ['s8-tirnak', 'state("odul", "subject") >= 20'], ['s8-adlar', 'state("ödül", subject) >= 20'], ['s8-herkes', 'state("odul", subject) >= 5']].map(([a, x]) => [a, [AC, ...IFADE(x), KAP]]),
      ['s8-bos', [AC, ...IFADE(DOGRU8), ...b('dugum/5', 'alan/tetik', 'blok/0'), yaz('alan/kod', ''), ...b('bitti'), KAP]], ['s8-giris', [AC, ...b('dugum/5', 'alan/tetik', 'blok/0'), yaz('alan/kod', YAZ8), ...b('bitti', 'dugum/2', 'giris-yap'), KAP]], ['s8-sonra', [AC, ...b('dugum/5', 'bagsiz'), ...ok(2, 5), KAP]],
      ['k8-tetikle', [BSN, ...ekle('tetik'), ...b('giris-yap', 'alan/tetik', 'blok+', 'tur/script', 'alan/satirici'), yaz('alan/kod', YAZ8), ...b('bitti'), ...ok(5, 2), ...IFADE(DOGRU8), IPU]], ['s8-tetikle', [KAP]], ['s8-dogru', [AC, ...b('calistir')]],
    ],
  },
}));
