// 74. ders: süreli satırlar. Son kullanma tarihi, kalan süre, yenilemek, durum değişti zili, setExpiry mi saat mi, iksir ve biriken süre. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\bnull\b/g, 'nal'], [/\bmain\b/g, 'meyn'], [/\btick/g, 'tik'], [/\bDate\.now\b/g, 'deyt nav'], [/\bREPL\b/g, 'repıl'], [/\bif\b/g, 'if']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], SC = (o) => Object.fromEntries(Object.entries(o).map(([a, l]) => [a, l.join('\n') + '\n']));
const DEG = (l, a, b) => l.map((x) => x.replace(a, () => b)), P = 'var p = c.getSubject()', D = '    defter = p.getStates()', Y = '    yigin = p.getMainItem()', DUR = (sart, yazi) => [`if (${sart})`, '{', `    p.send("${yazi}");`, '', '    return;', '}', ''];
const XP = 'defter.setNumber("cift_xp", 1);', SURE = (n) => `defter.setExpiry("cift_xp", ${n});`, BASLA = 'p.send("§bÇift deneyim: 10 dakika.");', EKSILT = 'yigin.setCount(yigin.getCount() - 1);';
// 1: tarih koy
const K1 = (...s) => F('main(c)', P + ',', D + ';', '', ...s, '', 'p.send("§bÇift deneyim başladı.");'), B1 = K1(XP, '// 10 dakika sonra bitsin'), C1 = K1(XP, SURE(600));
// 2: kalan süre
const SOR = 'p.getStates().getExpiry("cift_xp")', YOK2 = DUR('kalan <= 0', '§7Etkin çift deneyimin yok.'), SIFIR = '(saniye < 10 ? "0" : "") + saniye', DK = 'Math.floor(kalan / 60)', YAZ2 = (dk = DK, sn = SIFIR) => `p.send("§bKalan süre " + ${dk} + ":" + ${sn});`;
const B2 = F('main(c)', P + ',', `    kalan = ${SOR};`, '', 'p.send("§bKalan süre " + kalan);'), K2 = (yok = YOK2, yaz = YAZ2(), kalan = `Math.ceil(${SOR})`) => F('main(c)', P + ',', `    kalan = ${kalan},`, '    saniye = kalan % 60;', '', ...yok, yaz), C2 = K2();
// 3: her oturuşta baştan
const OTUR = 'p.send("§aDinlendin, beş dakika dinçsin.");', DINC = 'defter.setNumber("dinc", 1);', S3 = (n = '300', ad = 'dinc') => `defter.setExpiry("${ad}", ${n});`, K3 = (...s) => F('main(c)', P + ',', D + ';', '', ...s, OTUR), C3 = K3(DINC, S3());
const ILK3 = (sart) => F('main(c)', P + ',', D + ',', '    ilk = !defter.has("dinc");', '', DINC, '', `if (${sart})`, '{', '    ' + S3(), '}', '', OTUR), B3 = ILK3('ilk');
// 5: bitince haber ver
const OLDU = (ad) => [{tur: 'script', siklik: 1, ad, fonksiyon: '', satirici: false, kod: ''}], BIT = 'p.send("§7Çift deneyimin bitti.");', SART5 = 'if (!p || c.getValue("key") !== "cift_xp" || c.getValue("current") !== null) return;';
const IKSIR5 = F('main(c)', P + ',', D + ';', '', XP, SURE(600), BASLA), B5 = F('main(c)', P + ';', '', BIT), K5B = (...s) => F('main(c)', P + ';', '', ...s, '', BIT), C5 = K5B(SART5), K5 = {scripts: SC({iksir: IKSIR5, bitti: B5}), settings: {}}, O5 = {kontrol: ['f6', 'ileri:540', 'ileri:60'], defterGoster: true};
// 7: iksir
const K7I = (...s) => F('main(c)', P + ',', D + ',', Y + ';', '', ...s), VAR7 = DUR('defter.has("cift_xp")', '§cÇift deneyimin zaten sürüyor.'), IC7 = [EKSILT, XP, SURE(600), BASLA], C7I = K7I(...VAR7, ...IC7), B7I = K7I('// güç sürüyorsa söyle ve dur', '', '// bir iksir eksilt, gücü başlat');
const K7O = (...s) => F('main(c)', P + ',', '    xp = 5;', '', ...s, 'p.addXp(xp);', 'p.send("§a+" + xp + " deneyim");'), IKI = (sart = 'p.getStates().has("cift_xp")') => [`if (${sart})`, '{', '    xp = xp * 2;', '}', ''], B7O = K7O(), C7O = K7O(...IKI());
const K7S = (iksir, odul) => ({scripts: SC({iksir, odul, bitti: C5}), settings: {state_changed: OLDU('bitti')}, items: {0: {id: 'potion', n: 2, ad: '§bÇift Deneyim İksiri', lore: ['§7Sağ tıkla: 10 dakika çift deneyim'], interact_with_air: OLDU('iksir')}}}), K7 = K7S(B7I, B7O), O7 = {kontrol: ['esya', 'f6', 'ileri:540', 'ileri:60'], defterGoster: true};
// 8: süreler birikiyor
const K8 = (kalan, ...s) => ['var SURE = 600,', '    ENCOK = 1800;', '', ...F('main(c)', P + ',', D + ',', Y + (kalan ? ',' : ';'), ...(kalan ? [`    kalan = ${kalan};`] : []), '', ...s)], KALAN8 = 'defter.getExpiry("cift_xp")', B8 = K8('', EKSILT, XP, SURE('SURE'), BASLA);
const SONSUZ8 = (sart = 'defter.has("cift_xp") && kalan === 0') => DUR(sart, '§cÇift deneyimin süresiz, iksire gerek yok.'), COK8 = (sart = 'kalan + SURE > ENCOK') => DUR(sart, '§cEn çok 30 dakika biriktirebilirsin.'), SON8 = 'p.send("§bÇift deneyim: " + Math.ceil((kalan + SURE) / 60) + " dakika.");', IC8 = (n = 'kalan + SURE') => [EKSILT, XP, SURE(n), SON8], C8 = K8(KALAN8, ...SONSUZ8(), ...COK8(), ...IC8());
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 3: [B3, C3], 5: [K5, {bitti: C5}], 7: [K7, {iksir: C7I, odul: C7O}], 8: [B8, C8]};
// ---- Gösterilerin kodları: hepsinde bir kalkan ----
const KAL = 'defter.setNumber("kalkan", 1);', KSUR = (n) => `defter.setExpiry("kalkan", ${n});`, ACIL = 'p.send("§bKalkan açıldı!");', KALKAN = (...s) => F('main(c)', P + ',', D + ';', '', KAL, ...s, ACIL), OKAL = {defterGoster: true, kontrol: ['ileri:30', 'ileri:3600']};
const NEKADAR = F('main(c)', P + ',', '    kalan = p.getStates().getExpiry("kalkan");', '', 'p.send("§bKalkan: " + kalan);'), OKAC = {defterGoster: true, defter: {kalkan: 1}, sureli: {kalkan: 185}};
const YENILE = [...KALKAN(KSUR(60)), '', ...F('yenile(c)', P + ',', D + ';', '', KAL, 'p.send("§bKalkan yenilendi!");')], OYEN = {defterGoster: true, kontrol: ['fonk:yenile:Kalkanı yenile', 'ileri:30']};
const HABER = F('main(c)', P + ';', '', 'p.send("§7Kalkanın bitti.");'), KZIL = (bag) => ({scripts: SC({kalkan: KALKAN(KSUR(30)), haber: HABER}), settings: bag ? {state_changed: OLDU('haber')} : {}}), OZIL = {kontrol: [['komut', '/mp script exec @p kalkan', 'Kalkanı aç'], 'ileri:30'], defterGoster: true};
const TAS = F('main(c)', P + ',', D + ',', Y + ';', '', EKSILT, KAL, KSUR(300), ACIL), KTAS = {scripts: SC({tas: TAS}), settings: {}, items: {0: {id: 'emerald', n: 3, ad: '§bKalkan Taşı', lore: [], interact_with_air: OLDU('tas')}}}, OTAS = {kontrol: ['esya'], defterGoster: true};
const TOPLA = F('main(c)', P + ',', D + ',', '    kalan = defter.getExpiry("kalkan");', '', KAL, KSUR('kalan + 300'), 'p.send("§bKalkan uzadı!");'), OMUR = {defterGoster: true, defter: {kalkan: 1}};
const OSON = {...O7, kontrol: ['esya', ['komut', '/mp script exec @p odul', 'Ödülü al'], 'ileri:600']};
// ---- Tahta ----
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), KUTU = (x, y, boy, ad, r, an, deger, son, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger: deger.map(([z, v]) => [z, /^[\d.]+$/.test(v) ? v : v.padStart(3 + v.length / 2).padEnd(6)]), ...(son ? {gizle: son} : {}), ...o}); // boşluk, kısa yazıyı küçültür: kapağın arkasında kalmasın
const KAGIT = (x, y, w, baslik, isler, an, son, o) => ({t: 'kagit', x, y, w, baslik, gir: an, goster: an, ...(son ? {gizle: son} : {}), isler, ...o}), KIM = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o});
const D3 = (ad, x1, y1, z1, x2, y2, z2, ...ek) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([ad, x, y, z, ...ek]); return l; };
const RAF = [[0, [...D3('air', -8, 64, 0, 8, 70, 12), ...D3('planks', -3, 64, 8, 3, 64, 8), ...D3('wool', -3, 65, 8, 3, 65, 8, 0), ...D3('planks', -3, 66, 8, 3, 66, 8), ...D3('wool', -3, 67, 8, 3, 67, 8, 0), ...D3('planks', -4, 68, 8, 4, 68, 8), ...D3('log', -4, 64, 8, -4, 67, 8), ...D3('log', 4, 64, 8, 4, 67, 8)]]], BAK = [[0, 0.5, 1.8, 0, 2]];
// ---- Kısa yollar ----
const Q = '\\\\"', ICI = (ad) => `"${ad}":"(?:[^"\\\\]|\\\\.)*`, BAGLI = {kod: '"state_changed":\\[\\{[^\\]]*"ad":"bitti"'};
const IS = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], ED = (z) => [[z, 'fare', 'editor']], KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], GOR = (z) => [z, 'fare', 'gorev'], SOH = (z) => [z, 'fare', 'sohbet'], DEFT = (z) => [z, 'isaret', 'defter'], ILER = (z) => [z, 'fare', 'panel:ileri'];
const ACIK = {acik: true}, SON = {kod: '^$'}, b = (...l) => l.map((x) => ['bas', x]), kod = (l) => ['kod', l], IPU = [['ipucu']], KD = ['bas', 'kaydet'], KAPAT = ['bas', 'kapat'], AC = ['bas', 'panelAc'], KAY = (ad) => ['bas', 'kayit/' + ad];

export default ders(oku({
  slug: 'sureli-durumlar', no: 74, seviye: 'zor', baslik: 'Süreli durumlar',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 7, kurulum: K7S(C7I, C7O), ortam: OSON, duzen: 'oyun', on: 0.9, art: 1, c: [
      'Elimde bir çift deneyim iksiri var. İçiyorum, ödülümü alıyorum. Beş yerine on!',
      'Şimdi on dakika geçiriyorum.',
      ['Güç bitti, haberi de geldi. Ödül yine beş. Bu süreyi hiçbir script saymadı.', null, 0.3],
    ], i: [['@0:çift', 'fare', 'hotbar'], ['@0:içiyorum', 'panelbas', 'esyaSag'], ['@0:ödülümü', 'panelbas', 'komut'], ['@0:on', 'fare', 'sohbet'], ['@1:on', 'panelbas', 'ileri'], ['@2', 'fare', 'sohbet'], ['@2:ödül', 'panelbas', 'komut'], ['@2:saymadı', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Kayıtların artık doğru yerde duruyor. Ama hepsi, sen silene kadar duruyor.',
      'Bugün kendiliğinden biten kayıtlar yapacağız. Kalan süreyi yazacak, bitince haber verecek, iki iksiri üst üste bindireceğiz.',
    ], perde: {gorsel: GIRIS(74, 'Zor', 'Süreli durumlar', [['Kendiliğinden biten satır', '@1:kendiliğinden'], ['Kalan süreyi yazmak', '@1:kalan'], ['Bitince haber almak', '@1:bitince'], ['Süreleri biriktirmek', '@1:iki']])}},
    // ---- 1: son kullanma tarihi ----
    {ad: 'sut', kisim: 'anlat', bolum: 'Son kullanma tarihi', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Marketten süt alırsın. Kutusunun üstünde son kullanma tarihi yazar.',
      'Kimse gece gelip dolabını yoklamaz. Günü gelince süt biter, o kadar.',
      'Defter satırına da böyle bir tarih koyabilirsin. Günü gelince satırı Mappet siler, sen değil.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 90, w: 900, h: 660, ad: 'Market', gir: 2, goster: 0, gizle: '@1-4', ek: RAF, bak: BAK, canlilar: [KIM('Ada', 1.9, 5.6, {el: 'milk_bucket', yon: 195, salla: ['@0:süt', '@0:tarihi']})]},
      {t: 'oyun', x: 90, y: 90, w: 900, h: 660, ad: 'Gece', goster: '@1-4', gizle: '@2-4', ek: RAF, bak: BAK, saat: 17000, canlilar: []},
      B(90, 900, 800, 'Süt: 3 gün içinde iç', 92, 'mavi', '@0:kutusunun', '@1-4'), B(90, 900, 800, 'Kimse gelip bakmıyor', 92, 'sari', '@1:kimse', '@2-4'),
      KUTU(1240, 150, 440, 'süt', 'mavi', 6, [['@0:son', '3 gün'], ['@1:gece', '2 gün'], ['@1:günü', '1 gün'], ['@1:biter', 'bitti']], '@2-4'),
      KUTU(240, 150, 470, 'kalkan', 'yesil', '@2', [['@2', '1'], ['@2:siler', 'silindi']]), B(840, 980, 220, 'bitiş: 30 saniye', 100, 'sari', '@2:tarih', undefined, {kod: true}), B(840, 980, 520, 'Silen: Mappet', 120, 'yesil', '@2:siler'),
    ]}},
    {ad: 'kalici', kisim: 'anlat', gosteri: true, adim: 1, kod: KALKAN(), ortam: OKAL, duzen: 'esit', on: 0.4, art: 0.6, c: [
      ['Yarım dakikalık bir kalkan istedim. Satırı yazıyorum, kalkan açıldı.', null, 0.2],
      ['Şimdi tam bir saat geçiriyorum.', null, 0.2],
      ['Hâlâ açık! Onu silecek kimse yok, bu oyuncu artık ölümsüz.', null, 0.3],
    ], i: [['@0:satırı', 'fare', '6:setNumber'], ['@0:yazıyorum', 'tikla', 'calistir'], ['@0!', 'isaret', 'defter'], ['@1:bir', 'panelbas', 'ileri#2'], ['@2', 'isaret', 'defter', '@2!']]},
    {ad: 'kalici2', kisim: 'anlat', gosteri: true, adim: 1, kod: KALKAN(), ortam: OKAL, duzen: 'esit', on: 0.3, art: 0.9, c: [
      ['Altına ikinci bir emir yazıyorum. Hangi satır, kaç saniye.', null, 0.2],
      ['Çalıştırıyorum. Deftere bak, satırın yanında geri sayan bir saat var!', null, 0.2],
      ['Yarım dakika geçiriyorum. Satır kendi kendine gitti.', null, 0.3],
    ], i: [['@0:ikinci', 'ekle', 6, '    ' + KSUR(30)], ['@0:hangi', 'fare', '7:kalkan'], ['@0:kaç', 'fare', '7:30'], ['@1', 'tikla', 'calistir'], ['@1:deftere', 'isaret', 'defter', '@1!'], ['@1:geri', 'etiket', 'defter', 'geri sayıyor', 'yesil', '@1!'], ['@2:yarım', 'panelbas', 'ileri'], ['@2:satır', 'isaret', 'defter'], ['@2:gitti', 'kutla', 'defter']]},
    {ad: 'birim', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Birimlere dikkat. Bu süre saniyeyle yazılır. Geciken iş tick sayar, Date.now ise milisaniye.',
      'Yani aynı yarım dakika, üç ayrı sayı demek.',
      'On dakikaya tick hesabıyla on iki bin yazarsan, güç üç saatten uzun sürer!',
      'Bu saat gerçek saattir. Oyuncu çıksa da, sunucu kapansa da akar.',
    ], perde: {gorsel: [
      B(0, 1920, 50, 'Aynı yarım dakika', 110, 'sari', 4, '@2-4'),
      ...[['setExpiry', '30', 'yesil', '@0:saniyeyle', 'saniye'], ['schedule', '600', 'turuncu', '@0:tick', 'tick'], ['Date.now', '30000', 'mor', '@0:date.now', 'milisaniye']].map(([ad, v, r, an, not], i) => KUTU(200 + i * 560, 250, 400, ad, r, i ? an : 8, [[an, v]], '@2-4', {not})),
      B(0, 1920, 890, 'Üç ayrı sayı', 96, 'mavi', '@1:üç', '@2-4'),
      {t: 'kod', x: 260, y: 190, w: 1400, punto: 70, an: '@2', son: '@3-4', r: 'pembe', satirlar: ['setExpiry("cift_xp", 12000)']}, B(0, 1920, 480, '3 saat 20 dakika', 190, 'pembe', '@2:üç', '@3-4'),
      ...[['Oyuncu çıktı', '9:12', 'mavi', '@3:oyuncu'], ['Sunucu kapandı', '7:40', 'turuncu', '@3:sunucu']].map(([yazi, v, r, an], i) => KUTU(330 + i * 800, 200, 440, 'kalan', r, an, [[an + '+4', v]], undefined, {not: yazi})), B(0, 1920, 60, 'Saat gerçek saat', 110, 'yesil', '@3'),
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Çift deneyim başlıyor, ama hiç bitmiyor.',
      'Not satırının yerine süreyi yaz. On dakika sonra kendiliğinden silinsin.',
    ], i: [['@0:başlıyor', 'fare', '6:cift_xp'], ['@1:not', 'fare', '7:// 10'], ['@1:not', 'isaret', '7:// 10 dakika sonra bitsin'], GOR('@1:on')]},
    // ---- 2: ne kadar kaldı ----
    {ad: 'nekadar', bolum: 'Ne kadar kaldı?', gosteri: true, adim: 2, kod: NEKADAR, ortam: OKAC, duzen: 'esit', on: 0.5, art: 0.6, c: [
      ['Kalan süreyi soran bir emir de var. Kalkanım açık, ne kadar kaldığını yazdırıyorum.', null, 0.2],
      ['Çıplak saniye, bir de küsuratı. Oyuncu bununla ne yapsın?', null, 0.3],
    ], i: [['@0:soran', 'fare', '4:getExpiry'], ['@0:yazdırıyorum', 'tikla', 'calistir'], ['@1', 'fare', 'sohbet']]},
    {ad: 'saat', gosteri: true, adim: 2, kod: NEKADAR, ortam: OKAC, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Saate çevirelim. İlk iş, yukarı yuvarla. Altmışa böl, dakika çıksın. Artan da saniyedir.',
      'İki dakika, beş saniye. Ama saat böyle yazılmaz! Ondan küçükse önüne bir sıfır koy.',
      'Yuvarlamayı sona bırakma. Yoksa bir gün ekranda bir dakika altmış saniye yazar.',
      'Bir şey daha. Süresi olmayan satırda da, hiç olmayan satırda da sıfır gelir.',
    ], perde: {gorsel: [
      ...[['kalan', 'mavi', 6, [[8, '124.6'], ['@0:yuvarla', '125']], '125 saniye'], ['dakika', 'yesil', '@0:altmışa', [['@0:dakika', '2']], '125 / 60'], ['saniye', 'turuncu', '@0:artan', [['@0:saniyedir', '5']], '125 % 60']].map(([ad, r, an, deger, not], i) => KUTU(230 + i * 540, 60, 370, ad, r, an, deger, '@2-4', i ? {not} : {})),
      B(100, 760, 700, '2:5', 230, 'pembe', '@1:beş', '@2-4', {kod: true}), B(1020, 800, 700, '2:05', 230, 'yesil', '@1:sıfır', '@2-4', {kod: true}),
      B(0, 1920, 130, '1:60', 380, 'pembe', '@2:bir#2', '@3-4', {kod: true}), B(0, 1920, 130, 'Yuvarla, sonra böl', 150, 'sari', '@2', '@2:bir#2'), B(0, 1920, 700, 'Yuvarla, sonra böl', 130, 'yesil', '@2:altmış', '@3-4'),
      ...[['süresiz', 'mor', '@3:süresi'], ['yok', 'pembe', '@3:hiç']].map(([ad, r, an], i) => KUTU(400 + i * 700, 170, 430, ad, r, an, [['@3:sıfır', '0']])), B(0, 1920, 830, 'getExpiry: 0', 110, 'sari', '@3:sıfır', undefined, {kod: true}), B(0, 1920, 40, 'Sıfır ne demek?', 100, 'sari', '@3'),
    ]}},
    {ad: 'nekadar2', gosteri: true, adim: 2, kod: NEKADAR, ortam: {...OKAC, sira: 2}, duzen: 'esit', on: 0.3, art: 0.8, c: [
      ['Kalkanda deneyelim. Yukarı yuvarlıyorum, dakikayı ve saniyeyi ayırıyorum.', null, 0.2],
      ['Çalıştırıyorum. İşte, artık herkes okur!', null, 0.3],
    ], i: [['@0:yukarı', 'degistir', 4, 'p.getStates().getExpiry("kalkan")', 'Math.ceil(p.getStates().getExpiry("kalkan"))'], ['@0:dakikayı', 'degistir', 6, '+ kalan', '+ Math.floor(kalan / 60)\n        + " dakika, " + kalan % 60 + " saniye"'], ['@1', 'tikla', 'calistir'], ['@1:işte', 'fare', 'sohbet'], ['@1:herkes', 'kutla', 'sohbet']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Çift deneyimin kalanını saat gibi yaz. Dokuz, iki nokta, sıfır beş.',
      'Güç yoksa saat değil, görevdeki cümle çıksın.',
    ], i: [['@0:kalanını', 'fare', '4:getExpiry'], ['@0:saat', 'fare', '6:kalan'], ['@0:saat', 'isaret', '6:p.send("§bKalan süre " + kalan);'], GOR('@1:görevdeki')]},
    // ---- 3: yenilemek ----
    {ad: 'yenile', bolum: 'Yenilemek uzatmaz', gosteri: true, adim: 3, kod: YENILE, ortam: OYEN, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Bir dakikalık kalkanı açıyorum. Yarım dakika geçiyor.', null, 0.2],
      ['Şimdi yenile düğmesine basıyorum. Yenilendi dedi!', null, 0.2],
      ['Ama deftere bak. Saat baştan başlamadı, kaldığı yerden akıyor.', null, 0.3],
    ], i: [['@0:açıyorum', 'tikla', 'calistir'], ['@0:geçiyor', 'panelbas', 'ileri'], ['@1:basıyorum', 'panelbas', 'fonk/yenile'], ['@1:dedi', 'fare', 'sohbet'], ['@2', 'isaret', 'defter', '@2!']]},
    {ad: 'sutkutusu', gosteri: true, adim: 3, kod: YENILE, ortam: OYEN, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Süt kutusuna taze süt koysan da, üstündeki tarih değişmez.',
      'Değeri yazan emir de, ekleyen emir de tarihe dokunmaz. Onu yalnız süre emri değiştirir.',
      'Süreye sıfır yazarsan tarih silinir, satır hiç bitmez. Satırı silersen, tarihi de onunla gider.',
    ], perde: {gorsel: [
      KUTU(360, 120, 460, 'süt', 'mavi', 4, [[8, 'eski'], ['@0:taze', 'taze']], '@1-4'), B(960, 800, 230, 'Son kullanma:', 100, 'mavi', 10, '@1-4'), B(960, 800, 380, 'yarın', 190, 'sari', 14, '@1-4'), B(960, 800, 680, 'hâlâ yarın!', 110, 'pembe', '@0:değişmez', '@1-4'),
      ...[['setNumber', 'aynı', 'mavi', '@1:değeri'], ['add', 'aynı', 'turuncu', '@1:ekleyen'], ['setExpiry', 'yeni', 'yesil', '@1:süre']].map(([ad, v, r, an], i) => KUTU(190 + i * 570, 210, 400, ad, r, an, [[an + '+6', v]], '@2-4')), B(0, 1920, 50, 'Tarih ne oluyor?', 100, 'sari', '@1', '@2-4'), B(0, 1920, 840, 'Tarihi yalnız setExpiry değiştirir', 90, 'yesil', '@1:yalnız', '@2-4'),
      ...[['setExpiry(..., 0)', 'mor', '@2:süreye', '1', 'Satır hiç bitmez', '@2:hiç'], ['reset(...)', 'pembe', '@2:satırı', 'boş', 'İkisi de gider', '@2:gider']].flatMap(([k, r, an, v, yazi, an2], i) => [B(80 + i * 900, 860, 70, k, 74, r, an, undefined, {kod: true}), KUTU(320 + i * 900, 220, 400, 'dinc', r, an, [[an2, v]]), B(80 + i * 900, 860, 820, yazi, 92, r, an2)]),
    ]}},
    {ad: 'yenile2', gosteri: true, adim: 3, kod: YENILE, ortam: {...OYEN, sira: 2}, duzen: 'esit', on: 0.3, art: 0.9, c: [
      ['Yenileyen fonksiyona süreyi de yazdırıyorum.', null, 0.2],
      ['Kalkanı açıyorum, yarım dakika geçiyor, yeniliyorum.', null, 0.2],
      ['Saat yeniden bir dakikadan başladı!', null, 0.3],
    ], i: [['@0:süreyi', 'ekle', 16, '    ' + KSUR(60)], ['@1:açıyorum', 'tikla', 'calistir'], ['@1:geçiyor', 'panelbas', 'ileri'], ['@1:yeniliyorum', 'panelbas', 'fonk/yenile'], ['@2', 'isaret', 'defter'], ['@2:dakikadan', 'kutla', 'defter']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Kamp ateşine yeniden oturan oyuncular, güçleri yine de bitiyor diye şikâyetçi.',
      'Her oturuşta süre baştan beş dakika olsun.',
    ], i: [['@0:ateşine', 'fare', '7:dinc'], ['@0:bitiyor', 'fare', '9:ilk'], ['@1:her', 'fare', '11:setExpiry'], ['@1:her', 'isaret', '11:defter.setExpiry("dinc", 300);']]},
    // ---- 4: evindeydi ----
    {ad: 'soru', bolum: 'Biterken evindeydi', soru: 4, duzen: 'soru', on: 0.4, c: ['Kısa bir soru. Ece on dakikalık gücünü aldı, üç dakika sonra oyundan çıktı. Ertesi gün döndü. Satır ne zaman silinir?']},
    // ---- 5: bitince haber ver ----
    {ad: 'zil', bolum: 'Bitince haber ver', gosteri: true, adim: 5, kurulum: KZIL(), ortam: OZIL, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Satır sessizce silinir. Oyuncu, gücünün bittiğini dayak yiyince anlar.',
      'Ama defterin bir zili var. Bir satır değişince çalar, silinince de çalar.',
      'Çalarken üç şey söyler. Hangi satır, eskiden neydi, şimdi ne. Silindiyse, şimdisi null gelir.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 460, y: 60, w: 1000, h: 740, ad: 'Oyuncu', gir: 2, goster: 0, gizle: '@1-4', can: 7, bak: BAK, canlilar: [{tur: 'zombie', x: 0.4, z: 4.6, yon: 180, yol: [[0, 1.6, 9], ['@0:oyuncu', 0.4, 4.6]], salla: ['@0:gücünün', '@0:dayak'], unlem: '@0:dayak'}]}, B(0, 1920, 860, 'Kalkan bitmişti, haberi yoktu', 100, 'pembe', '@0:oyuncu', '@1-4'),
      KUTU(260, 160, 460, 'kalkan', 'yesil', '@1', [['@1', '1'], ['@1:silinince', 'silindi']], '@2-4'), B(860, 980, 200, 'Çın!', 220, 'sari', '@1:çalar', '@1:silinince-3'), B(860, 980, 200, 'Çın çın!', 220, 'sari', '@1:silinince', '@2-4'), B(860, 980, 560, 'Mappet: durum değişti', 88, 'mavi', '@1:zili', '@2-4'),
      ...[['key', 'kalkan', 'sari', '@2:hangi', 'hangi satır'], ['previous', '1', 'turuncu', '@2:eskiden', 'eskisi'], ['current', 'null', 'pembe', '@2:şimdi', 'yenisi']].map(([ad, v, r, an, not], i) => KUTU(200 + i * 560, 230, 400, ad, r, an, [[i > 1 ? '@2:null' : an + '+6', v]], undefined, {not})), B(0, 1920, 60, 'c.getValue("...")', 96, 'mavi', '@2', undefined, {kod: true}),
    ]}},
    {ad: 'zil2', gosteri: true, adim: 5, kurulum: KZIL(), ortam: OZIL, duzen: 'esit', on: 0.4, art: 0.7, c: [
      ['Zili bağlıyorum. Sunucu ayarlarında, durum değişti.', null, 0.2],
      ['Bir script ekliyorum, adı haber.', null, 0.2],
      ['Şimdi kalkanı açıyorum.', null, 0.3],
      ['Daha yeni açıldı, bitti diyor! Zil her satırda, her değişiklikte çalıyor çünkü.', null, 0.3],
    ], i: [
      ['@0', 'panelbas', 'panelAc'], ['@0:sunucu', 'panelbas', 'bolum/settings'], ['@0:durum', 'panelbas', 'kayit/state_changed'], ['@0!', 'panelbas', 'tetik/state_changed'], ['@1:script', 'panelbas', 'blok+'], ['@1:ekliyorum', 'panelbas', 'tur/script'], ['@1:haber', 'panelsec', 'alan/ad', 'haber'], ['@1!', 'panelbas', 'bitti'],
      ['@2:kalkanı', 'panelbas', 'komut'], ['@3', 'fare', 'sohbet'], ['@3:zil', 'isaret', 'defter'],
    ]},
    {ad: 'zil3', gosteri: true, adim: 5, kurulum: KZIL(1), panel: 'scripts/haber', ortam: {...OZIL, sira: 2}, duzen: 'esit', on: 0.3, art: 1, c: [
      ['Haber scripti üç soru sorsun. Ortada bir oyuncu var mı? Sunucu defterinin oyuncusu olmaz.', null, 0.2],
      ['Değişen, benim satırım mı? Bir de, gerçekten silindi mi?', null, 0.2],
      ['Kalkanı açıyorum, ses yok.', null, 0.3],
      ['Yarım dakika geçiriyorum. İşte şimdi bitti!', null, 0.3],
    ], i: [
      ['@0:oyuncu', 'ekle', 4, '    if (!p) return;'], ['@1', 'ekle', 5, '    if (c.getValue("key") !== "kalkan") return;'], ['@1:gerçekten', 'ekle', 6, '    if (c.getValue("current") !== null) return;\n'], ['@1!', 'panelbas', 'kaydet'],
      ['@2', 'panelbas', 'komut'], ['@2:ses', 'fare', 'sohbet'], ['@3:yarım', 'panelbas', 'ileri'], ['@3:işte', 'fare', 'sohbet'], ['@3:bitti', 'kutla', 'oyun'],
    ]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Bitti scriptini aynı zile bağla.',
      'Sonra üç soruyu yaz. Mesaj, yalnız çift deneyim satırı silinince gelsin.',
    ], i: [...IS('@0:aynı', 'panelAc'), GOR('@1:mesaj')]},
    // ---- 6: iki yol ----
    {ad: 'ikiyol', bolum: 'Süre mi, saat mi?', gosteri: true, adim: 6, kod: C3, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Süreyi kendin de hesaplayabilirdin. Deftere saati yazar, her soruşta karşılaştırırdın. İki yol da doğru, işleri başka.',
      'Süreli satır kendi biter, haber de verir. Ama saniyeden incesini ölçmez, giderken iz bırakmaz.',
      'Yazdığın saat ise durur. Geçmişi hatırlar, yarım saniyeyi ayırır. Temizliği sana kalır.',
    ], perde: {gorsel: [
      B(0, 1920, 330, 'İki yol da doğru', 170, 'sari', '@0:iki', '@1-4'), KUTU(760, 130, 400, 'bitis', 'mor', 6, [['@0:saati', '18:40']], '@0:iki-4'), B(0, 1920, 760, 'Şimdi saat kaç?', 110, 'mavi', '@0:her', '@0:iki-4'), B(0, 1920, 600, 'işleri başka', 110, 'mavi', '@0:işleri', '@1-4'),
      KAGIT(80, 150, 850, 'setExpiry', [['Kendiliğinden silinir', '@1:kendi'], ['Bitince haber verir', '@1:haber'], ['En ince 1 saniye', '@1:saniyeden'], ['Geçmişi unutur', '@1:iz']], '@1'), KAGIT(990, 150, 850, 'Date.now() yazmak', [['Satır kalır', '@2:durur'], ['Geçmişi hatırlar', '@2:geçmişi'], ['Yarım saniyeyi ayırır', '@2:yarım'], ['Temizlik senin işin', '@2:temizliği']], '@2'),
      B(80, 850, 760, 'Süt kutusu', 110, 'yesil', '@1:süreli'), B(990, 850, 760, 'Takvim', 110, 'mor', '@2:saat'),
    ]}},
    {ad: 'sira6', gorev: 6, duzen: 'soru', c: ['Sıra sende. Altı iş var. Kendisi bitip gitsin mi, yoksa ne zaman olduğu mu lazım? Ona göre taşı.'], i: [['@0:altı', 'fare', 'parca-0'], ['@0:kendisi', 'fare', 'kutu-0'], ['@0:yoksa', 'fare', 'kutu-1']]},
    // ---- 7: iksir ----
    {ad: 'levha', bolum: 'Görev: çift deneyim iksiri', gosteri: true, adim: 7, kurulum: KTAS, ortam: OTAS, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Şimdi parçaları birleştirelim. İksir bir script, ödül başka bir script. Birbirlerini hiç tanımıyorlar.',
      'Aralarında bir levha var. İksir levhayı asar, ödül levhaya bakar.',
      'Süre dolunca levhayı Mappet indirir. Kimse kimseyi çağırmaz, kimse süre saymaz.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 60, y: 110, w: 580, h: 620, ad: 'iksir', gir: 2, goster: 0, bak: BAK, canlilar: [], esyalar: [[0, 'potion', 0]], vur: ['@0:iksir', '@1:asar-6'], sohbet: [['@1:asar', '§bÇift deneyim: 10 dakika.']]},
      {t: 'oyun', x: 1280, y: 110, w: 580, h: 620, ad: 'odul', goster: '@0:ödül', bak: BAK, canlilar: [KIM('Muhtar', 0.4, 5, {el: 'emerald', salla: ['@1:bakar', '@2:indirir+20']})], sohbet: [['@1:bakar', '§a+10 deneyim'], ['@2:indirir+20', '§a+5 deneyim']]},
      KUTU(745, 130, 430, 'cift_xp', 'sari', '@1', [['@1:asar', '1'], ['@2:indirir', 'silindi']]), B(60, 580, 780, 'Levhayı asar', 84, 'yesil', '@1:asar'), B(1280, 580, 780, 'Levhaya bakar', 84, 'mavi', '@1:bakar'), B(660, 600, 780, 'Mappet indirir', 84, 'turuncu', '@2:indirir'),
      B(660, 600, 300, 'Tanışmıyorlar', 84, 'pembe', '@0:birbirlerini', '@1-4'),
    ]}},
    {ad: 'tas', gosteri: true, adim: 7, kurulum: KTAS, ortam: OTAS, duzen: 'oyun', on: 0.4, art: 0.6, c: [
      ['Elimde üç kalkan taşı var. Birini kullanıyorum, kalkan açıldı.', null, 0.2],
      ['Dalgınlıkla bir daha basıyorum.', null, 0.2],
      ['Eyvah! Kalkan zaten açıktı, ikinci taş boşa gitti.', null, 0.3],
    ], i: [['@0:üç', 'fare', 'hotbar'], ['@0:kullanıyorum', 'panelbas', 'esyaSag'], ['@0!', 'fare', 'sohbet'], ['@1:basıyorum', 'panelbas', 'esyaSag'], ['@2', 'fare', 'hotbar'], ['@2', 'isaret', 'hotbar', '@2!']]},
    {ad: 'tas2', gosteri: true, adim: 7, kurulum: KTAS, panel: 'scripts/tas', ortam: {...OTAS, sira: 2}, duzen: 'esit', on: 0.3, art: 1, c: [
      ['Soruyu en başa koyuyorum. Satır varsa söyle ve dur, taşa hiç dokunma.', null, 0.2],
      ['Kullanıyorum, açıldı. Bir daha basıyorum.', null, 0.3],
      ['Zaten açık dedi, taş da elimde kaldı!', null, 0.3],
    ], i: [
      ['@0:soruyu', 'ekle', 6, IC(DUR('defter.has("kalkan")', '§cKalkanın zaten açık.')).join('\n')], ['@0!', 'panelbas', 'kaydet'], ['@0!', 'panelkapat'], ['@1', 'panelbas', 'esyaSag'], ['@1:basıyorum', 'panelbas', 'esyaSag'], ['@2', 'fare', 'sohbet'], ['@2:taş', 'fare', 'hotbar'], ['@2:kaldı', 'kutla', 'oyun'],
    ]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, büyük iş bu. Güç yoksa bir iksir eksilsin, on dakika başlasın. Güç sürüyorsa iksir elde kalsın.',
      'Ödül scripti de levhaya baksın. Güç varken beş yerine on versin.',
    ], i: [['@0:güç', 'fare', '7:// güç'], ['@0:bir', 'fare', '9:// bir'], ['@0:sürüyorsa', 'isaret', '7:// güç sürüyorsa'], ['@1:ödül', 'fare', 'panel:kayit/odul']]},
    // ---- 8: süreler birikiyor ----
    {ad: 'birik', bolum: 'Zor hali: süreler birikiyor', gosteri: true, adim: 8, kod: B8, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Oyuncular iki iksiri peş peşe içmek istiyor. Dört yüz saniye kaldıysa, yenisi üstüne eklenir. Bin saniye.',
      'Bir tavanı da var. Toplam otuz dakikayı geçecekse, iksir harcanmaz.',
      'Sıfıra dikkat. Satır yoksa sıfır gelir, süresiz satırda da sıfır gelir. İkisini ayıran soru, var mı sorusudur.',
    ], perde: {gorsel: [
      ...[['kalan', '400', 'mavi', 6, '@0:dört'], ['iksir', '600', 'mor', '@0:yenisi', '@0:yenisi+4'], ['yeni', '1000', 'yesil', '@0:bin', '@0:bin+4']].map(([ad, v, r, an, d], i) => KUTU(190 + i * 580, 130, 390, ad, r, an, [[d, v]], '@1-4')), ...[['+', 580, '@0:yenisi'], ['=', 1160, '@0:bin']].map(([z, x, an]) => B(x, 190, 340, z, 170, 'sari', an, '@1-4')), B(0, 1920, 780, 'Oku, sonra üstüne ekle', 110, 'sari', '@0:üstüne', '@1-4'),
      ...[['600', 'yesil', '@1'], ['1200', 'yesil', '@1:tavanı'], ['1800', 'sari', '@1:otuz'], ['2400', 'pembe', '@1:geçecekse']].map(([v, r, an], i) => B(100 + i * 430, 430, 330 - i * 60, v, 150, r, an, '@2-4', {kod: true})), B(0, 1920, 640, 'Tavan: 1800 saniye', 120, 'turuncu', '@1:otuz', '@2-4'), B(0, 1920, 820, 'Dördüncü iksir çantada kalır', 90, 'pembe', '@1:harcanmaz', '@2-4'),
      ...[['yok', '0', 'pembe', '@2:satır', 'has: hayır'], ['süreli', '400', 'mavi', '@2:süresiz-10', 'has: evet'], ['süresiz', '0', 'mor', '@2:süresiz', 'has: evet']].flatMap(([ad, v, r, an, h], i) => [KUTU(190 + i * 580, 200, 390, ad, r, an, [[i === 1 ? '@2:süresiz-5' : an + '+5', v]]), B(100 + i * 580, 570, 790, h, 84, r, '@2:var')]), B(0, 1920, 50, 'Sıfırın iki anlamı var', 100, 'sari', '@2'),
    ]}},
    {ad: 'omur', gosteri: true, adim: 8, kod: TOPLA, ortam: OMUR, duzen: 'esit', on: 0.4, art: 0.6, c: [
      ['Bu oyuncuya yönetici, ömürlük bir kalkan vermiş. Satır var, süresi yok.', null, 0.2],
      ['Süreyi üstüne ekleyen kodu çalıştırıyorum.', null, 0.2],
      ['Eyvah! Ömürlük kalkan, beş dakikalık oldu.', null, 0.3],
    ], i: [['@0:satır', 'isaret', 'defter'], ['@1:üstüne', 'fare', '8:kalan + 300'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@2', 'isaret', 'defter', '@2!']]},
    {ad: 'omur2', gosteri: true, adim: 8, kod: TOPLA, ortam: {...OMUR, sira: 2}, duzen: 'esit', on: 0.3, art: 1, c: [
      ['Satır var ve kalan sıfırsa, bu kalkan süresizdir. Hiçbir şeye dokunmadan bitiriyorum.', null, 0.2],
      ['Çalıştırıyorum. Ömürlük kalkan yerinde duruyor!', null, 0.3],
    ], i: [['@0:satır', 'ekle', 6, '    if (defter.has("kalkan") && kalan === 0)\n    {\n        return p.send("§bKalkanın süresiz.");\n    }\n'], ['@0:hiçbir', 'fare', '9:return'], ['@1', 'tikla', 'calistir'], ['@1:ömürlük', 'isaret', 'defter'], ['@1:duruyor', 'kutla', 'defter']]},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      'Sıra sende. İkinci iksirin süresi, kalanın üstüne eklensin.',
      'Toplam tavanı geçecekse ya da güç süresizse, iksir harcanmasın, süre değişmesin.',
    ], i: [['@0:süresi', 'fare', '12:SURE'], ['@0:süresi', 'isaret', '12:defter.setExpiry("cift_xp", SURE);'], ['@1:tavanı', 'fare', '2:ENCOK'], ['@1:iksir', 'fare', '10:setCount']]},
    {ad: 'sira9', bolum: 'Kendi oyununda yap', gorev: 9, duzen: 'soru', on: 0.4, c: ['Şimdi kendi dünyanda dene. On dakikayı bekleme, denerken süreyi yirmi saniye yap. Çalışınca altı yüz yazarsın.'], i: [['@0:kendi', 'fare', 'madde-0'], ['@0:kendi', 'isaret', 'madde-0'], ['@0:çalışınca', 'fare', 'madde-2']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 8, kod: C8, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Satıra son kullanma tarihi koyabilirsin, birimi saniye.',
      'Değeri yeniden yazmak tarihe dokunmaz.',
      'Satır silinince zil çalar, yeni değer null gelir.',
      'Kalan sıfırsa, satır var mı diye de sor.',
    ], perde: {gorsel: OZET([['setExpiry: tarih koyar, birim saniye', '@0:tarihi'], ['Değeri yazmak süreyi uzatmaz', '@1'], ['Silinince: durum değişti, null', '@2'], ['0 iki anlama gelir: has ile ayır', '@3']], 66)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Kayıtların artık kendi kendine de bitebiliyor, eline sağlık! Sıradaki derste, sunucunun saniyede yirmi adımlık zamanını paylaşacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-ayni'},
      durum: [
        {hata: true, kod: 'setExpiry\\(\\s*cift_xp', ad: 's1-tirnak', yer: '~setExpiry', yazi: 'Satırın adı bir yazı, tırnak ister: "cift_xp"'}, {hata: true, kod: '(?:\\bp|\\bc|getSubject\\(\\))\\.setExpiry', ad: 's1-kime', yer: '~setExpiry', yazi: 'Emir defterindir: defter.setExpiry(...)'}, {hata: null, kod: 'setExpiry\\(\\s*[\\d*\\s]+,', ad: 's1-ters', yer: '~setExpiry', yazi: 'Sırası: hangi satır, kaç saniye'}, {hata: null, kod: 'setExpiry\\(\\s*"[^"]*"\\s*\\)', ad: 's1-kac', yer: '~setExpiry', yazi: 'İkinci bilgi eksik: kaç saniye'},
        {neden: '1 olmalı, defterde \\d{9}', ad: 's1-saat', yer: '~setNumber'}, {neden: '1 olmalı, defterde', ad: 's1-deger', yer: '~setNumber'}, {neden: 'Süre hiç', kod: 'scheduleScript', ad: 's1-zamanla', yer: '~scheduleScript'}, {neden: 'Süre hiç', kod: '(?:^|\\n)(?![^\\n]*//)[^\\n]*setExpiry\\([^\\n]*,\\s*0\\s*\\)', ad: 's1-sifir', yer: '~setExpiry'}, {neden: 'Süre hiç', kod: '(?:^|\\n)(?![^\\n]*//)[^\\n]*setExpiry\\(', ad: 's1-ad', yer: '~setExpiry', yazi: 'İki satırda da aynı ad: "cift_xp"'},
        {neden: 'Kalan süre: 9\\d{3}', ad: 's1-ms', yer: '~setExpiry'}, {neden: 'Kalan süre: 190', ad: 's1-tick', yer: '~setExpiry'}, {neden: 'Kalan süre', ad: 's1-uzun', yer: '~setExpiry'}, {neden: '^9 dakika', kod: 'setExpiry\\([^,]*,\\s*10\\s*\\)', ad: 's1-on', yer: '~setExpiry'}, {neden: '^9 dakika', ad: 's1-kisa', yer: '~setExpiry'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-bicim', hicsohbet: 's2-bicim'},
      durum: [
        {hata: null, kod: '\\+\\s*saniye\\s*<\\s*10', ad: 's2-parantez', yer: '~< 10', yazi: '(saniye < 10 ? "0" : "") + saniye'}, {neden: 'Ekranda: [^\\n]*9\\.0', ad: 's2-tam', yer: '~/ 60'}, {neden: 'Ekranda: [^\\n]*10:0?5', ad: 's2-bolme', yer: '~/ 60'}, {neden: 'Ekranda: [^\\n]*\\b0?5:0?9', ad: 's2-ters', yer: '~":"'}, {neden: 'Ekranda: [^\\n]*9:5(?!\\d)', ad: 's2-sifir', yer: '~":"'},
        {neden: '^545[^\\n]*Ekranda: Etkin', ad: 's2-tersif', yer: '~if ('}, {neden: 'eder\\. Ekranda: [^\\n]*:\\d+\\.\\d', ad: 's2-kusurat', yer: '~getExpiry', iyi: true}, {neden: 'eder\\. Ekranda: [^\\n]*2:29', ad: 's2-asagi', yer: '~getExpiry', iyi: true}, {neden: 'Ekranda: [^\\n]*0:00', kod: '\\byok\\b', ad: 's2-return', yer: '~yok', iyi: true}, {neden: 'Ekranda: [^\\n]*0:00', ad: 's2-yok', yer: '~kalan', iyi: true}, {neden: '^Çift deneyim yokken', ad: 's2-cumle', yer: '~.send(', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-birim'},
      durum: [
        {hata: true, kod: 'if\\s*\\(\\s*!?ilk', yok: 'ilk\\s*=', ad: 's3-ilk', yer: '~if ('}, {neden: 'kalan 0', kod: 'setExpiry[\\s\\S]*reset\\(', ad: 's3-reset', yer: '~reset('}, {neden: 'kalan 0', yok: 'setExpiry', ad: 's3-silmis', yer: '~setNumber'}, {neden: 'kalan 0', kod: 'setExpiry\\([^\\n]*,\\s*0\\s*\\)', ad: 's3-sifir', yer: '~setExpiry'}, {neden: 'kalan 0', kod: 'setExpiry\\("(?!dinc")', ad: 's3-ad', yer: '~setExpiry'}, {neden: 'kalan 0', kod: 'if\\s*\\(', ad: 's3-tersif', yer: '~if ('},
        {neden: '^200[^\\n]*, [345]\\d\\d saniye', ad: 's3-ekle', yer: '~setExpiry'}, {neden: '^200', kod: 'if\\s*\\(\\s*ilk', ad: 's3-ayni', yer: '~if ('}, {neden: '^200', kod: 'if\\s*\\(', ad: 's3-if', yer: '~if ('}, {neden: '^İlk', ad: 's3-birim', yer: '~setExpiry'},
      ],
    },
    4: {soru: ['s4-dogru', 's4-saniye', 's4-hic', 's4-akar'], ipucu: ['s4-ipucu']},
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu'], goster: 's5-goster', baska: false, kod: {iksir: IKSIR5.join('\n'), bitti: C5.join('\n')},
      kilavuz: [
        {ad: 'k-panel', bitti: ACIK}, {ad: 'k5-ayar', bitti: [{panel: 'kayit/state_changed'}, {panel: 'blok+'}, {panel: 'alan/ad'}, BAGLI]}, {ad: 'k5-durum', bitti: [{panel: 'tetik/state_changed'}, {panel: 'blok+'}, {panel: 'alan/ad'}, BAGLI]}, {ad: 'k5-tetik', bitti: [{panel: 'blok+'}, {panel: 'tur/script'}, {panel: 'alan/ad'}, BAGLI]},
        {ad: 'k5-blok', bitti: [{panel: 'alan/ad'}, BAGLI]}, {ad: 'k5-ad', bitti: BAGLI}, {ad: 'k5-ac', bitti: [{panel: 'kayit/bitti'}, {kod: 'getValue\\('}]}, {ad: 'k5-key', bitti: {kod: `getValue\\(${Q}key`}}, {ad: 'k5-yeni', bitti: {kod: `getValue\\(${Q}current`}}, {ad: 'k5-ozne', bitti: {kod: '!p\\b|\\bp\\s*(?:&&|!==?|===?)|&& p\\b'}}, {ad: 'k-kaydet', bitti: SON},
      ],
      durum: [
        {kod: '"(?!state_changed)\\w+":\\[\\{"tur":"script"[^\\]]*"ad":"bitti"', ad: 's5-olay'}, {kod: '"state_changed":\\[\\{[^\\]]*"ad":"iksir"', ad: 's5-iksir'}, {neden: 'mesaj gelmedi', kod: 'getValue', yok: '"state_changed":\\[\\{', ad: 's5-bagsiz', iyi: true}, {neden: 'mesaj gelmedi', kod: `current${Q}\\)\\s*[!=]==?\\s*0`, ad: 's5-sifir'}, {neden: 'mesaj gelmedi', kod: `current${Q}\\)\\s*[!=]==?\\s*${Q}`, ad: 's5-tirnak'},
        {neden: 'mesaj gelmedi', kod: `(?:===?\\s*${Q}cift_xp|current${Q}\\)\\s*===?\\s*null)[^{]*return`, ad: 's5-ters'}, {neden: 'mesaj gelmedi', kod: `getValue\\(${Q}key${Q}\\)\\s*!==?\\s*${Q}(?!cift_xp${Q})`, ad: 's5-ad'}, {neden: 'İksir içilince', yok: 'getValue', ad: 's5-herkes', iyi: true}, {neden: 'İksir içilince', kod: `${ICI('bitti')}&&(?:[^"\\\\]|\\\\.)*return;`, ad: 's5-ve'}, {neden: 'İksir içilince', ad: 's5-yazinca', iyi: true}, {neden: 'altin satırı', ad: 's5-altin', iyi: true}, {neden: 'Sunucu defterindeki', ad: 's5-ozne', iyi: true},
      ],
    },
    6: {dogru: ['s6-dogru'], tasi: {0: 's6-vip', 1: 's6-giris', 2: 's6-sandik', 3: 's6-vurus', 4: 's6-bolge', 5: 's6-gunluk'}},
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu'], goster: 's7-goster', baska: false, kod: {iksir: C7I.join('\n'), odul: C7O.join('\n'), bitti: C5.join('\n')},
      kilavuz: [
        {ad: 'k-panel', bitti: ACIK}, {ad: 'k7-var', bitti: {kod: ICI('iksir') + '(?:has|getExpiry|getNumber)\\('}}, {ad: 'k7-dur', bitti: {kod: ICI('iksir') + '(?:return|else)'}}, {ad: 'k7-eksilt', bitti: {kod: ICI('iksir') + 'setCount\\('}}, {ad: 'k7-yaz', bitti: {kod: ICI('iksir') + 'setNumber\\('}}, {ad: 'k7-sure', bitti: {kod: ICI('iksir') + 'setExpiry\\('}},
        {ad: 'k7-odul', bitti: {kod: ICI('odul') + '(?:has|getExpiry|getNumber)\\('}}, {ad: 'k-kaydet', bitti: SON},
      ],
      durum: [
        {neden: 'cift_xp 0, kalan süre 0', kod: ICI('iksir') + '!\\s*(?:defter|p\\.getStates\\(\\))\\.has', ad: 's7-ters'}, {neden: 'cift_xp 0, kalan süre 0', ad: 's7-basla', iyi: true}, {neden: 'İksirden sonra cift_xp 1, kalan süre 0', ad: 's7-suresiz', iyi: true}, {neden: 'İksirden sonra cift_xp 1, kalan süre', ad: 's7-sure'}, {neden: 'İksirden sonra cift_xp', ad: 's7-deger'},
        {neden: 'eksilmeliydi, çantada 2', ad: 's7-eksilmedi', iyi: true}, {neden: 'eksilmeliydi, çantada 0', ad: 's7-hepsi'}, {neden: 'ikinci iksir de gitti', kod: ICI('iksir') + 'setCount(?:[^"\\\\]|\\\\.)*(?:has|getExpiry|getNumber)\\(', ad: 's7-once'}, {neden: 'ikinci iksir de gitti', kod: ICI('iksir') + '(?:has|getExpiry|getNumber)\\(', ad: 's7-dur'}, {neden: 'ikinci iksir de gitti', ad: 's7-soru', iyi: true}, {neden: 'ama süre değişti', ad: 's7-yeniledi'},
        {neden: 'Güç yokken 5', ad: 's7-hep'}, {neden: 'Güç varken 10', kod: ICI('odul') + 'send(?:[^"\\\\]|\\\\.)*has\\(', ad: 's7-gec'}, {neden: 'Güç varken 10', ad: 's7-odul', iyi: true},
      ],
    },
    8: {
      dogru: ['s8-dogru'], ipucu: ['s8-ipucu', 's8-ipucu2'], goster: 's8-goster', tani: {degismedi: 's8-ayni', eksik: 's8-ekle', hicsohbet: 's8-ekle'},
      durum: [
        {yok: 'getExpiry', ad: 's8-ayni', yer: '~setExpiry'}, {neden: '1000 olmalıydı\\. Kalan: 0', ad: 's8-has', yer: '~=== 0', yazi: 'Satır yokken de kalan 0. has da doğru olmalı.'}, {neden: '1000 olmalıydı\\. Kalan: (?:399|400)', kod: 'has\\([^\\n]*kalan\\s*(?:>|!==?)\\s*0', ad: 's8-tersi', yer: '~has('}, {neden: '1000 olmalıydı\\. Kalan: (?:399|400)', kod: 'if\\s*\\(\\s*(?:defter|p\\.getStates\\(\\))\\.\\w+\\([^)]*\\)[^&|\\n]*\\)', ad: 's8-hepsi', yer: '~if ('}, {neden: '1000 olmalıydı\\. Kalan: (?:1[2-9]|2)\\d\\d', ad: 's8-gec', yer: '~getExpiry'}, {neden: '1000 olmalıydı', ad: 's8-ekle', yer: '~setExpiry'},
        {neden: 'eklenmemeliydi\\. Kalan: 1200', ad: 's8-esit', yer: '~ENCOK)'}, {neden: 'eklenmemeliydi', kod: 'if\\s*\\(\\s*kalan\\s*>=?\\s*ENCOK', ad: 's8-toplam', yer: '~ENCOK)'}, {neden: 'eklenmemeliydi', ad: 's8-tavan', yer: '~setExpiry', iyi: true}, {neden: 'harcanmalıydı', kod: 'Math\\.min', ad: 's8-kirp', yer: '~Math.min'}, {neden: 'harcanmalıydı|boşa gitti', ad: 's8-once', yer: '~setCount'}, {neden: '^Süresiz', ad: 's8-suresiz', yer: '~getExpiry', iyi: true},
      ],
    },
    9: {dogru: ['s9-dogru']},
  },
  tepki: {
    'k-panel': {c: ['Panel kapalı. Oyunun altındaki düğmeyle aç, kaldığın yerden sürdürelim.'], i: IS('@0:düğmeyle', 'panelAc')},
    'k-kaydet': {c: ['Parçaların hepsi yazılmış. Kaydet düğmesine bas, bir bakalım.'], i: IS('@0:kaydet', 'kaydet')},
    // ---- 1. Son kullanma tarihi ----
    's1-dogru': {c: ['Satırın artık bir son kullanma tarihi var! Zaman düğmelerine bas, on dakika dolunca nasıl gittiğini gör.'], i: [KUT, DEFT('@0:tarihi'), ILER('@0:zaman')]},
    's1-ayni': {c: ['Güç başlıyor, ama hiç bitmiyor. Defterde, yanında geri sayan saat yok. Not satırının yerine süreyi yaz.'], i: [DEFT('@0:defterde'), ['@0:not', 'fare', '7:']]},
    's1-tick': {c: ['Bu, tick hesabı. Burada birim saniye, yoksa güç üç saati geçer. On dakikada kaç saniye var?'], i: YER('@0')},
    's1-ms': {c: ['Bu, milisaniye hesabı. Bu güç bir hafta sürerdi! Birim saniye, on dakikayı saniyeye çevir.'], i: YER('@0')},
    's1-on': {c: ['On yazdın, güç on saniyede bitti. Birim dakika değil saniye. Onu altmışla çarp.'], i: YER('@0')},
    's1-kisa': {c: ['Süre on dakikadan kısa, güç erken bitti. Bir dakikada altmış saniye var, onu onla çarp.'], i: YER('@0')},
    's1-uzun': {c: ['Süre on dakikadan uzun, satır hâlâ duruyor. Bir dakikada altmış saniye var, onu onla çarp.'], i: [DEFT('@0:satır'), ...YER('@0:bir')]},
    's1-deger': {c: ['Süreyi satırın değerine yazmışsın. Değer bir kalsın. Süreyi, altına yazacağın ikinci emir koyar.'], i: YER('@0')},
    's1-saat': {c: ['Bitiş saatini değere yazmışsın. O da bir yol, ama silmesi sana kalır. Değer bir olsun, süreyi ikinci emir koysun.'], i: YER('@0')},
    's1-zamanla': {c: ['Geciken iş, sunucu kapanınca unutulur, güç de kalıverir. Tarihi satırın üstüne yaz, silmeyi Mappet yapsın.'], i: YER('@0')},
    's1-sifir': {c: ['Sıfır, tarihi siler. O zaman satır hiç bitmez. Oraya on dakikanın saniyesini yaz.'], i: YER('@0')},
    's1-ad': {c: ['Tarih, başka bir adın üstüne yazılmış. İki emirde de satırın adı harfi harfine aynı olmalı.'], i: YER('@0')},
    's1-tirnak': {c: ['Satırın adı bir yazıdır, tırnak ister. Yoksa Mappet onu bir kutu sanıyor.'], i: YER('@0')},
    's1-kime': {c: ['Bu emir oyuncunun değil, defterindir. Başına defter kutusunu yaz.'], i: YER('@0')},
    's1-ters': {c: ['İki bilgi yer değiştirmiş. Satırın adı başta, saniye sonda durur.'], i: YER('@0')},
    's1-kac': {c: ['Hangi satır olduğunu söyledin. Virgül koy, kaç saniye yaşayacağını da söyle.'], i: YER('@0')},
    's1-ipucu': {c: ['İki emir alt alta durur. Biri satırı yazar, öteki ne zaman biteceğini söyler.'], i: [['@0:biri', 'fare', '6:setNumber'], ['@0:öteki', 'fare', '7:']]},
    's1-ipucu2': {c: ['Süre emri iki şey ister, satırın adı ve saniye. On dakika, on kere altmış saniyedir.'], i: [['@0:süre', 'fare', '7:']]},
    's1-goster': {gosteri: true, kod: B1, ortam: {defterGoster: true, kontrol: ['ileri:540', 'ileri:60']}, duzen: 'esit', c: [
      ['Notun yerine süreyi yazıyorum. Aynı ad, altı yüz saniye.', null, 0.2], ['Çalıştırıyorum. Defterde on dakika saymaya başladı!', null, 0.3],
    ], i: [['@0:notun', 'degistir', 7, '// 10 dakika sonra bitsin', SURE(600)], ['@1', 'tikla', 'calistir'], ['@1:defterde', 'isaret', 'defter']]},
    // ---- 2. Kalan süre ----
    's2-dogru': {c: ['Tam bir saat gibi! Oyuncu kalan süresine bakıp planını yapar.'], i: [KUT, SOH('@0:oyuncu')]},
    's2-ayni': {c: ['Ekranda çıplak saniye duruyor. Yukarı yuvarla, altmışa böl, artanı da iki noktadan sonra yaz.'], i: [SOH('@0'), ['@0:yukarı', 'fare', '4:getExpiry']]},
    's2-sifir': {c: ['Dokuz, iki nokta, beş yazdı. Saat böyle durmaz. Saniye ondan küçükse önüne bir sıfır koy.'], i: [SOH('@0'), ...YER('@0:saniye')]},
    's2-yok': {c: ['Saat doğru! Ama güç yokken de sıfırlar yazıyor. Kalan sıfırsa öteki cümleyi söyle ve orada bitir.'], i: YER('@0:kalan')},
    's2-return': {c: ['Yok dedi, ardından saati de yazdı. O cümlenin altına, işi bitiren satırı koy.'], i: YER('@0:cümlenin')},
    's2-asagi': {c: ['Bir saniye eksik yazdı. Küsuratı aşağı değil, yukarı yuvarla.'], i: YER('@0:küsuratı')},
    's2-kusurat': {c: ['Saniyenin kuyruğunda küsurat kaldı. Kalan süreyi, bölmeden evvel yukarı yuvarla.'], i: YER('@0:kalan')},
    's2-bolme': {c: ['Dakika bir fazla çıktı. Dakikayı aşağı yuvarla, artan zaten saniyeye yazılıyor.'], i: [SOH('@0'), ...YER('@0:dakikayı')]},
    's2-tam': {c: ['Dakika virgüllü çıktı. Bölümü aşağı yuvarla ki tam dakika kalsın.'], i: [SOH('@0'), ...YER('@0:bölümü')]},
    's2-ters': {c: ['Dakika ile saniye yer değiştirmiş. Altmışa bölünce dakika çıkar, artan saniyedir.'], i: [SOH('@0'), ...YER('@0:altmışa')]},
    's2-parantez': {c: ['Sıfırı koyan soru, cümlenin geri kalanına karışmış. O soruyu baştan sona paranteze al.'], i: YER('@0')},
    's2-tersif': {c: ['Güç varken yok dedi, sorunun yönü ters. Kalan sıfırsa yok desin.'], i: [SOH('@0'), ...YER('@0:sorunun')]},
    's2-bicim': {c: ['Ekrandaki yazı saate benzemiyor. Dakika, iki nokta, iki haneli saniye. Görevdeki örneğe bak.'], i: [SOH('@0'), GOR('@0:görevdeki')]},
    's2-cumle': {c: ['Saat doğru! Güç yokken ise başka bir şey yazdı. Görevdeki cümleyi harfi harfine koy.'], i: [GOR('@0:görevdeki')]},
    's2-ipucu': {c: ['Üç iş var. Yukarı yuvarla, altmışa böl, artanı al. Yuvarlamak hep en başta.'], i: [['@0:yukarı', 'fare', '4:kalan']]},
    's2-ipucu2': {c: ['Sıfırı bir soru koyar. Saniye ondan küçükse sıfır, değilse boş yazı. Soruyu paranteze al, ardına saniyeyi ekle.'], i: [['@0:soru', 'fare', '6:p.send']]},
    's2-goster': {gosteri: true, kod: B2, ortam: {defterGoster: true, defter: {cift_xp: 1}, sureli: {cift_xp: 545}, kontrol: ['ileri:60', 'ileri:540']}, duzen: 'esit', c: [
      ['Yukarı yuvarlıyorum. Altmışa bölünce artan, saniye kutusuna giriyor.', null, 0.2], ['Kalan sıfırsa söyle ve bitir.', null, 0.2], ['Dakika, iki nokta, gerekirse bir sıfır, sonra saniye.', null, 0.2], ['Çalıştırıyorum. Oldu, saat gibi!', null, 0.3],
    ], i: [['@0', 'degistir', 4, SOR + ';', `Math.ceil(${SOR}),\n        saniye = kalan % 60;`], ['@1', 'ekle', 6, IC(YOK2).join('\n')], ['@2', 'degistir', 14, '+ kalan', `+ ${DK} + ":" + ${SIFIR}`], ['@3', 'tikla', 'calistir'], ['@3:oldu', 'fare', 'sohbet']]},
    // ---- 3. Yenilemek ----
    's3-dogru': {c: ['Ateşe her dönüşte beş dakika baştan başlıyor. Artık kimse şikâyet etmez!'], i: [KUT, DEFT('@0:beş')]},
    's3-ayni': {c: ['İkinci oturuşta saat kaldığı yerden akıyor. Süreyi yazan satır yalnız ilk seferde çalışıyor. Onu sorunun dışına al.'], i: [DEFT('@0:saat'), ['@0:süreyi', 'fare', '11:setExpiry'], ['@0:sorunun', 'fare', '9:if']]},
    's3-if': {c: ['Süreyi yazan satır hâlâ bir sorunun içinde. İkinci oturuşta o kapı açılmıyor. Soruyu kaldır, satır kalsın.'], i: YER('@0:sorunun')},
    's3-ekle': {c: ['Yeni süre eskisinin üstüne bindi. Burada birikmesin, baştan başlasın. Kalanı ekleme, düz üç yüz yaz.'], i: YER('@0:kalanı')},
    's3-reset': {c: ['Tarihi koydun, sonra satırı sildin. Silinince tarih de onunla gider. Silen satırı kaldır, ya da en başa al.'], i: YER('@0:silen')},
    's3-silmis': {c: ['Soruyla birlikte süre satırı da gitmiş, bu güç hiç bitmez. Süreyi, değeri yazan satırın altına geri koy.'], i: YER('@0:değeri')},
    's3-sifir': {c: ['Sıfır, tarihi siler. Güç sonsuza dek kalır. Beş dakikayı saniyeyle yaz.'], i: YER('@0')},
    's3-ad': {c: ['Tarih başka bir adın üstüne yazılmış. Süt kutusuyla etiketi aynı adı taşısın.'], i: YER('@0')},
    's3-tersif': {c: ['Soru yanlış seferi yakalıyor, ilk oturan süresiz kalıyor. Soruyu tamamen kaldır, süre her seferinde yazılsın.'], i: YER('@0:soruyu')},
    's3-ilk': {c: ['Soru duruyor, ama sorduğu kutu silinmiş. İkisi birlikte gitsin, süre satırı kalsın.'], i: YER('@0')},
    's3-birim': {c: ['İlk oturuşta süre beş dakika değil. Birim saniye, beş dakika üç yüz eder.'], i: YER('@0')},
    's3-ipucu': {c: ['Süreyi yazan satır bir sorunun içinde duruyor. O soru, ikinci oturuşta hayır diyor.'], i: [['@0:sorunun', 'fare', '9:if']]},
    's3-ipucu2': {c: ['İki emir alt alta, arada hiç soru yok. Biri değeri, öteki süreyi yazar.'], i: [['@0:iki', 'fare', '7:setNumber']]},
    's3-goster': {gosteri: true, kod: B3, ortam: {defterGoster: true, kontrol: ['ileri:240']}, duzen: 'esit', c: [
      ['İlk mi diye soran satırları siliyorum.', null, 0.2], ['Süre, her oturuşta yazılıyor.', null, 0.2], ['Oturuyorum, dört dakika geçiyor, yeniden oturuyorum. Beş dakika baştan!', null, 0.3],
    ], i: [['@0:siliyorum', 'kod', K3(DINC)], ['@1', 'ekle', 6, '    ' + S3()], ['@2', 'tikla', 'calistir'], ['@2:geçiyor', 'panelbas', 'ileri'], ['@2:yeniden', 'tikla', 'calistir'], ['@2:beş', 'isaret', 'defter']]},
    // ---- 4. Evindeydi ----
    's4-dogru': {c: ['Doğru! Dolabın kapağı kapalıyken kimse bakamaz. Ece dönünce kapak açılır, günü geçmiş satır ilk bakışta gider.']},
    's4-saniye': {c: ['Süre o saniyede doldu, orası doğru. Ama Ece’nin defteri o sırada kapalıydı. Kapalı deftere kim bakacak?']},
    's4-hic': {c: ['Mappet anı değil, tarihi tutar. Bir hafta sonra açtığın sütün tarihi geçmemiş mi olur?']},
    's4-akar': {c: ['Bu saat oyunun değil, duvarın saati. Süt, sen evde yokken de bozulur.']},
    's4-ipucu': {c: ['Ece yokken defteri kapalı bir dolap gibi durur. Peki dolabın kapağı ne zaman açılır?']},
    // ---- 5. Zil ----
    's5-dogru': {c: ['Zil artık yalnız senin satırın gidince çalıyor! İksiri çalıştır, zamanı ileri al, haberi kendin gör.'], i: [KUT, ['@0:zamanı', 'fare', 'panel:ileri']]},
    's5-herkes': {c: ['Bağlandı! Ama iksir içilirken de bitti diyor. Şimdi bitti scriptini aç, üç sorunu yaz.'], i: [SOH('@0'), ...IS('@0:scriptini', 'bolum/scripts')]},
    's5-yazinca': {c: ['Satırın adını soruyorsun, güzel. Ama o satır yazılınca da zil çalar. Yeni değer null değilse dur.'], i: ED('@0:yeni')},
    's5-altin': {c: ['Altın satırı silinince de güç bitti diyor. Değişen satırın adını da sor.'], i: ED('@0:adını')},
    's5-ozne': {c: ['Çok az kaldı! Sunucu defteri değişince ortada oyuncu olmaz, mesaj boşa gider. Sorunun başına, oyuncu yoksa dur diye ekle.'], i: ED('@0:sorunun')},
    's5-bagsiz': {c: ['Script hazır, ama onu çağıran yok. Sunucu ayarlarında, durum değişti olayına bağla.'], i: IS('@0:sunucu', 'bolum/settings')},
    's5-olay': {c: ['Script başka bir olaya bağlandı. Listeden durum değişti satırını bul, onu oraya ekle.'], i: IS('@0:listeden', 'kayit/state_changed')},
    's5-iksir': {c: ['Zile iksiri bağlamışsın. Güç biter bitmez kendini yeniden başlatır, hiç bitmez! Script kutusundan bitti olanı seç.'], i: IS('@0:script', 'tetik/state_changed')},
    's5-sifir': {c: ['Silinen satırın yeni değeri sıfır değil, null gelir. Yoklukla sıfırı karıştırma, null diye karşılaştır.'], i: ED('@0:null')},
    's5-tirnak': {c: ['Tırnak içindeki null bir yazıdır. Yokluğun kendisi tırnaksız yazılır.'], i: ED('@0:tırnaksız')},
    's5-ters': {c: ['Sorular ters, tam senin satırın silinince duruyor. Benim satırım değilse ya da silinmediyse dursun.'], i: ED('@0:benim')},
    's5-ad': {c: ['Zil çalıyor, ama script başka bir satırı bekliyor. İksirin yazdığı adı harfi harfine koy.'], i: ED('@0:iksirin')},
    's5-ve': {c: ['Durmak için üç sebepten biri yeter. Aralarına ve değil, ya da koy.'], i: ED('@0:aralarına')},
    's5-ipucu': {c: ['Üç sebepten biri varsa dur. Oyuncu yok, satır başka, ya da yeni değer null değil. Hiçbiri yoksa mesaj gider.']},
    'k5-ayar': {c: ['Zil, sunucu ayarlarında duruyor. O bölümü aç.'], i: IS('@0:bölümü', 'bolum/settings')},
    'k5-durum': {c: ['Solda olaylar var. Aşağı in, Mappet durum değişti satırını seç.'], i: IS('@0:mappet', 'kayit/state_changed')},
    'k5-tetik': {c: ['Şimdi tetikleyicileri düzenle düğmesine bas.'], i: IS('@0:tetikleyicileri', 'tetik/state_changed')},
    'k5-blok': {c: ['Liste boş. Artıya bas, script tetikleyicisi ekle.'], i: [...IS('@0:artıya', 'blok+'), ['@0:script', 'fare', 'panel:tur/script']]},
    'k5-ad': {c: ['Script kutusundan bitti olanı seç.'], i: IS('@0:kutusundan', 'alan/ad')},
    'k5-ac': {c: ['Zil bağlandı. Şimdi scriptler bölümüne geç ve bitti scriptini aç.'], i: IS('@0:scriptler', 'bolum/scripts')},
    'k5-key': {c: ['Oyuncu kutusunun altına bir soru yaz. Olaydan key değerini iste, çift deneyim değilse dur.'].map((x) => [x, x.replace('key', 'kiy')]), i: [...IS('@0:oyuncu', 'kayit/bitti'), ['@0:soru', 'fare', 'editor']]},
    'k5-yeni': {c: ['Satır sorusu tamam. Yanına ikinci soruyu ekle, current değeri null değilse dur.'].map((x) => [x, x.replace('current', 'kırınt').replace('null', 'nal')]), i: ED('@0:yanına')},
    'k5-ozne': {c: ['Bir soru eksik. Sunucu defteri değişince oyuncu gelmez. Oyuncu yoksa da dursun.'], i: ED('@0:oyuncu#2')},
    's5-goster': {gosteri: true, kurulum: K5, ortam: O5, duzen: 'esit', c: [
      ['Sunucu ayarları, durum değişti. Script ekliyorum, adı bitti.', null, 0.3], ['Bitti scriptine üç soruyu yazıyorum. Oyuncu yoksa, satır başkaysa, silinmediyse dur.', null, 0.3], ['İksiri çalıştırıyorum, ses yok.', null, 0.3], ['On dakika geçiriyorum. Bitti!', null, 0.3],
    ], i: [
      ['@0', 'panelbas', 'panelAc'], ['@0', 'panelbas', 'bolum/settings'], ['@0:durum', 'panelbas', 'kayit/state_changed'], ['@0:değişti', 'panelbas', 'tetik/state_changed'], ['@0:script', 'panelbas', 'blok+'], ['@0:ekliyorum', 'panelbas', 'tur/script'], ['@0:bitti', 'panelsec', 'alan/ad', 'bitti'], ['@0!', 'panelbas', 'bitti'],
      ['@1', 'panelbas', 'bolum/scripts'], ['@1:scriptine', 'panelbas', 'kayit/bitti'], ['@1:üç', 'ekle', 4, '    ' + SART5 + '\n'], ['@2', 'panelbas', 'kayit/iksir'], ['@2:çalıştırıyorum', 'panelbas', 'calistir'], ['@2:ses', 'panelkapat'], ['@3:on', 'panelbas', 'ileri'], ['@3:dakika', 'panelbas', 'ileri#2'], ['@3:bitti', 'fare', 'sohbet'],
    ]},
    // ---- 6. İki yol ----
    's6-dogru': {c: ['Altısı da yerinde! Bitsin gitsin diyorsan süre, ne zaman oldu diyorsan saat.']},
    's6-vip': {c: ['Bir saat dolunca oyuncuya mesaj gitmeli. Bittiğini kendisi haber veren yol hangisi?'].map((x) => [x, x])},
    's6-giris': {c: ['Bu bir geçmiş bilgisi. Satır silinirse, ne zaman girdiğini kimden öğreneceksin?']},
    's6-sandik': {c: ['Altı saat dolunca bekleme bitmeli. Satır varken kapalı, yokken açık. Bunu temizlemekle uğraşmak ister misin?']},
    's6-vurus': {c: ['Yarım saniye çok kısa. Mappet süreli satırlara saniyede bir bakar, bunu kaçırır.']},
    's6-bolge': {c: ['Bölge koşulu hesap yapamaz, yalnız satır var mı diye bakar. Güç bitince satırın gitmesi lazım.']},
    's6-gunluk': {c: ['Burada yirmi dört saat dolmasını değil, takvimin değişmesini bekliyoruz. Gece yarısını hangi yol bilir?']},
    // ---- 7. İksir ----
    's7-dogru': {c: ['İksir levhayı asıyor, ödül ona bakıyor, Mappet indiriyor. Süreyi kimse saymadı! İç, ödülü çalıştır, zamanı ilerlet.'], i: [KUT, ['@0:iç', 'fare', 'panel:esyaSag'], ['@0:zamanı', 'fare', 'panel:ileri']]},
    's7-basla': {c: ['İksir içilince daha bir şey olmuyor. İkinci notun yerine, iksiri eksilten ve gücü başlatan satırları yaz.'], i: ED('@0:ikinci')},
    's7-ters': {c: ['Soru ters. Güç yokken zaten sürüyor deyip duruyor. Başındaki ünlemi kaldır.'], i: ED('@0:başındaki')},
    's7-suresiz': {c: ['Güç başladı, ama hiç bitmeyecek. Altına, on dakikalık süreyi de yaz.'], i: ED('@0:altına')},
    's7-sure': {c: ['Güç başladı, süresi ise on dakika değil. Birim saniye, altı yüz yaz.'], i: ED('@0:altı')},
    's7-deger': {c: ['Çift deneyim satırının değeri bir olmalı. Süre değere değil, ayrı bir emre yazılır.'], i: ED('@0:süre')},
    's7-eksilmedi': {c: ['Güç başladı, ama iksir hiç eksilmedi. Bedava güç olmaz. Yığının sayısını bir azalt.'], i: [['@0:iksir', 'fare', 'hotbar'], ...ED('@0:yığının')]},
    's7-hepsi': {c: ['Bir içişte iki iksir de gitti. Yığının sayısını yalnız bir azalt.'], i: ED('@0:yığının')},
    's7-once': {c: ['İksir, sorudan evvel gidiyor. Güç sürerken içilen boşa gitti. Soruyu en üste al, eksilten satır altta kalsın.'], i: ED('@0:soruyu')},
    's7-dur': {c: ['Güç sürdüğünü anladın, ama kod durmadı, ikinci iksir de gitti. Mesajın altına işi bitiren satırı koy.'], i: ED('@0:mesajın')},
    's7-soru': {c: ['Çalışıyor! Ama güç sürerken içilen iksir boşa gidiyor. İlk notun yerine, satır var mı diye sor.'], i: ED('@0:ilk')},
    's7-yeniledi': {c: ['İkinci iksir elde kaldı, ama süre baştan başladı. Süreyi yazan satır da sorunun altında, en sonda dursun.'], i: ED('@0:süreyi')},
    's7-hep': {c: ['Güç yokken de fazla deneyim verdi. Beş kalsın, yalnız çift deneyim satırı varsa ikiyle çarp.'], i: IS('@0:beş', 'kayit/odul')},
    's7-gec': {c: ['Ödül, mesaj gittikten sonra katlanıyor. O soruyu yukarı, deneyim verilmeden önceye taşı.'], i: IS('@0:soruyu', 'kayit/odul')},
    's7-odul': {c: ['İksir tamam! Şimdi ödül scriptini aç. Çift deneyim satırı varsa, vereceği sayıyı ikiyle çarp.'], i: IS('@0:ödül', 'kayit/odul')},
    's7-ipucu': {c: ['İki script de aynı soruyu sorar. Çift deneyim satırı var mı? İksir varsa durur, ödül varsa katlar.']},
    'k7-var': {c: ['İksir scriptindeki ilk notun yerine soruyu yaz. Defterde çift deneyim satırı var mı?'], i: [...IS('@0:iksir', 'kayit/iksir'), ['@0:notun', 'fare', 'editor']]},
    'k7-dur': {c: ['Satır varsa oyuncuya söyle ve orada bitir. Yoksa kod aşağı akar.'], i: ED('@0:bitir')},
    'k7-eksilt': {c: ['Sıra ikinci notta. Yığının sayısını oku, bir eksiğini geri yaz.'], i: ED('@0:ikinci')},
    'k7-yaz': {c: ['İksir gitti, şimdi levhayı as. Çift deneyim satırına bir yaz.'], i: ED('@0:levhayı')},
    'k7-sure': {c: ['Levha asıldı, tarihi yok. Aynı satıra altı yüz saniye süre koy.'], i: ED('@0:aynı')},
    'k7-odul': {c: ['İksir tamam. Ödül scriptini aç. Satır varsa, vereceği sayıyı ikiyle çarp.'], i: IS('@0:ödül', 'kayit/odul')},
    's7-goster': {gosteri: true, kurulum: K7, panel: 'scripts/iksir', ortam: O7, duzen: 'esit', c: [
      ['İlk notun yerine soruyu yazıyorum. Güç sürüyorsa söyle ve dur.', null, 0.2], ['Sonra iksiri eksilt, satırı yaz, süreyi koy.', null, 0.2], ['Ödül scriptinde, satır varsa ikiyle çarp.', null, 0.3], ['İksiri içiyorum, ödülü çalıştırıyorum. On deneyim!', null, 0.3],
    ], i: [
      ['@0:ilk', 'kod', K7I('', '', '// bir iksir eksilt, gücü başlat')], ['@0:soruyu', 'yaz', 7, IC(VAR7).slice(0, 6).join('\n')], ['@1', 'degistir', 14, '// bir iksir eksilt, gücü başlat', IC7.join('\n    ')], ['@2', 'panelbas', 'kayit/odul'], ['@2:satır', 'ekle', 5, IC(IKI()).join('\n')], ['@2!', 'panelbas', 'kaydet'], ['@2!', 'panelkapat'],
      ['@3', 'panelbas', 'esyaSag'], ['@3:ödülü', 'panelbas', 'f6'], ['@3:on', 'fare', 'sohbet'],
    ]},
    // ---- 8. Biriken süre ----
    's8-dogru': {c: ['Üç iksir yarım saat etti, dördüncüsü çantada kaldı. Ömürlük güce de kimse dokunmadı!'], i: [KUT, ['@0:dördüncüsü', 'fare', 'hotbar']]},
    's8-ayni': {c: ['İkinci iksir kalan süreyi siliyor, baştan on dakika yazıyor. Kalanı bir kutuya oku, yenisini üstüne ekle.'], i: [DEFT('@0'), ['@0:yenisini', 'fare', '12:SURE']]},
    's8-ekle': {c: ['Süre tam üstüne binmedi. Yeni süre, kalan ile altı yüzün toplamıdır.'], i: [DEFT('@0'), ...YER('@0:yeni')]},
    's8-gec': {c: ['Süre iki kat bindi. Kalanı, yeni süreyi yazdıktan sonra okumuşsun. Onu en başta oku.'], i: YER('@0:kalanı')},
    's8-has': {c: ['Artık hiç kimse iksir içemiyor! Gücü olmayanın da kalanı sıfır. Satır var mı diye de sor.'], i: YER('@0:satır')},
    's8-tersi': {c: ['Süresi olan oyuncuyu geri çevirdin. Süresiz olanın kalanı sıfırdır. İşareti düzelt.'], i: YER('@0:işareti')},
    's8-hepsi': {c: ['Güç varken ikinci iksir hiç eklenmiyor. Yalnız süresiz güçte dur, yani satır var ve kalan sıfırsa.'], i: YER('@0:yalnız')},
    's8-tavan': {c: ['Üst üste biniyor! Ama tavan yok, dördüncü iksir de eklendi. Toplam tavanı geçecekse söyle ve dur.'], i: [DEFT('@0:dördüncü'), ['@0:tavanı', 'fare', '2:ENCOK']]},
    's8-toplam': {c: ['Yalnız kalana bakmışsın. Oysa tavanı, kalan ile yeni sürenin toplamı aşar.'], i: YER('@0')},
    's8-esit': {c: ['Üçüncü iksir de geri çevrildi. Tam otuz dakika serbest, yalnız geçerse dur.'], i: YER('@0:yalnız')},
    's8-kirp': {c: ['Süre tavanda kaldı, ama dördüncü iksir boşa gitti. Kırpmak yerine, tavanı geçecekse hiç harcama.'], i: YER('@0:kırpmak')},
    's8-once': {c: ['Güç değişmedi, ama iksir gitti. Eksilten satır, bütün soruların altına insin.'], i: YER('@0:eksilten')},
    's8-suresiz': {c: ['Birikme de tavan da tamam! Ama ömürlük güç on dakikaya düştü. Satır var ve kalan sıfırsa dokunma.'], i: YER('@0:satır')},
    's8-ipucu': {c: ['Kalan süreyi, hiçbir şey yazmadan bir kutuya oku. Bütün sorular o kutuya bakar.'], i: [['@0:kalan', 'fare', '8:yigin']]},
    's8-ipucu2': {c: ['İki soru, ikisi de en üstte. Güç süresiz mi? Toplam tavanı geçiyor mu? Birine evet dersen dur.'], i: [['@0:iki', 'fare', '9:'], ['@0:tavanı', 'fare', '2:ENCOK']]},
    's8-goster': {gosteri: true, kod: B8, ortam: {esyalar: [{id: 'potion', n: 5, ad: '§bÇift Deneyim İksiri'}], defterGoster: true, kontrol: ['ileri:540']}, duzen: 'esit', c: [
      ['En başta kalan süreyi okuyorum.', null, 0.2], ['Satır var ve kalan sıfırsa süresizdir, duruyorum. Toplam tavanı geçiyorsa da duruyorum.', null, 0.2], ['Sonra iksir eksiliyor, süre kalanın üstüne yazılıyor.', null, 0.2], ['İki kez içiyorum. Yirmi dakika!', null, 0.3],
    ], i: [
      ['@0:kalan', 'degistir', 8, 'p.getMainItem();', `p.getMainItem(),\n        kalan = ${KALAN8};`], ['@1:satır', 'ekle', 10, IC(SONSUZ8()).join('\n')], ['@1:toplam', 'ekle', 17, IC(COK8()).join('\n')], ['@2:süre', 'degistir', 27, 'SURE)', 'kalan + SURE)'], ['@2:kalanın', 'degistir', 28, ' 10 dakika."', ' " + Math.ceil((kalan + SURE) / 60) + " dakika."'],
      ['@3', 'tikla', 'calistir'], ['@3:içiyorum', 'tikla', 'calistir'], ['@3:yirmi', 'isaret', 'defter'],
    ]},
    's9-dogru': {c: ['Bir satır yazıyorsun, zamanı gelince arkasını Mappet topluyor. Güzel iş!']},
  },
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-tick', K1(XP, SURE('10 * 60 * 20'))], ['s1-ms', K1(XP, SURE(600000))], ['s1-on', K1(XP, SURE(10))], ['s1-kisa', K1(XP, SURE(500))], ['s1-uzun', K1(XP, SURE(3600))], ['s1-deger', K1('defter.setNumber("cift_xp", 600);')], ['s1-saat', K1('defter.setNumber("cift_xp", Date.now() + 600000);')], ['s1-zamanla', K1(XP, 'c.scheduleScript(12000, function (c2) { defter.reset("cift_xp"); });')],
      ['s1-sifir', K1(XP, SURE(0))], ['s1-ad', K1(XP, 'defter.setExpiry("cift", 600);')], ['s1-tirnak', K1(XP, 'defter.setExpiry(cift_xp, 600);')], ['s1-kime', K1(XP, 'p.setExpiry("cift_xp", 600);')], ['s1-ters', K1(XP, 'defter.setExpiry(600, "cift_xp");')], ['s1-kac', K1(XP, 'defter.setExpiry("cift_xp");')], ['yorumda', K1(XP, '// ' + SURE(600))], ['s1-ipucu', IPU], ['s1-ipucu2', IPU], ['s1-dogru', K1(XP, SURE('10 * 60'))],
    ],
    2: [
      ['s2-ayni', B2], ['s2-sifir', K2(YOK2, YAZ2(DK, 'saniye'))], ['s2-yok', K2([])], ['s2-return', K2(YOK2.filter((x) => !/return|^$/.test(x)))], ['s2-asagi', K2(YOK2, YAZ2(), `Math.floor(${SOR})`)], ['s2-kusurat', K2(YOK2, YAZ2(), SOR)], ['s2-bolme', K2(YOK2, YAZ2('Math.ceil(kalan / 60)'))], ['s2-tam', K2(YOK2, YAZ2('kalan / 60'))], ['s2-ters', K2(YOK2, YAZ2('kalan % 60', DK))],
      ['s2-parantez', K2(YOK2, YAZ2(DK, 'saniye < 10 ? "0" : "" + saniye'))], ['s2-tersif', K2(DEG(YOK2, '<= 0', '> 0'))], ['s2-bicim', K2(YOK2, 'p.send("§bKalan süre " + Math.floor(kalan / 60) + " dakika");')], ['s2-cumle', K2(DEG(YOK2, 'Etkin çift deneyimin yok.', 'Güç etkin değil.'))], ['s2-ipucu', IPU], ['s2-ipucu2', IPU],
      ['s2-dogru', F('main(c)', P + ',', `    kalan = Math.ceil(${SOR});`, '', 'if (!p.getStates().has("cift_xp")) return p.send("§7Etkin çift deneyimin yok.");', '', 'p.send("§bKalan süre " + (kalan - kalan % 60) / 60 + ":" + ("0" + kalan % 60).slice(-2));')],
    ],
    3: [
      ['s3-ayni', B3], ['s3-if', K3('if (defter.getNumber("dinc") !== 1)', '{', '    ' + DINC, '    ' + S3(), '}', '', DINC)], ['s3-ekle', K3(DINC, S3('defter.getExpiry("dinc") + 300'))], ['s3-reset', K3(S3(), 'defter.reset("dinc");', DINC)], ['s3-silmis', K3(DINC)], ['s3-sifir', K3(DINC, S3('0'))], ['s3-ad', K3(DINC, S3('300', 'dinç'))], ['s3-tersif', ILK3('!ilk')], ['s3-ilk', ILK3('ilk').filter((x) => !/ilk =/.test(x)).map((x) => x.replace('getStates(),', 'getStates();'))], ['s3-birim', K3(DINC, S3('6000'))],
      ['s3-ipucu', IPU], ['s3-ipucu2', IPU], ['s3-dogru', K3('defter.reset("dinc");', DINC, S3('5 * 60'))],
    ],
    4: [['s4-saniye', 1], ['s4-hic', 2], ['s4-akar', 3], ['s4-dogru', 0]],
    5: [
      ['k-panel', IPU], ['k5-ayar', [AC, ...b('bolum/scripts'), ...IPU]], ['k5-durum', [...b('bolum/settings'), ...IPU]], ['k5-tetik', [KAY('state_changed'), ...IPU]], ['k5-blok', [...b('tetik/state_changed'), ...IPU]], ['k5-ad', [...b('blok+', 'tur/script'), ...IPU]], ['s5-iksir', [['sec', 'alan/ad', 'iksir'], ...b('bitti', 'bolum/scripts')]], ['s5-herkes', [...b('bolum/settings', 'tetik/state_changed'), ['sec', 'alan/ad', 'bitti'], ...b('bitti', 'bolum/scripts')]],
      ['k5-ac', [...b('bolum/settings'), ...IPU]], ['k5-key', [...b('bolum/scripts'), KAY('bitti'), ...IPU]], ['s5-yazinca', [kod(K5B('if (!p || c.getValue("key") !== "cift_xp") return;')), KD]], ['k5-yeni', IPU], ['s5-ozne', [kod(DEG(C5, '!p || ', '')), KD]], ['k5-ozne', IPU], ['s5-altin', [kod(K5B('if (!p || c.getValue("current") !== null) return;')), KD]], ['s5-sifir', [kod(DEG(C5, '!== null', '!== 0')), KD]], ['s5-tirnak', [kod(DEG(C5, '!== null', '!== "null"')), KD]],
      ['s5-ters', [kod(K5B('if (!p || c.getValue("key") === "cift_xp" && c.getValue("current") === null) return;')), KD]], ['s5-ad', [kod(DEG(C5, '"cift_xp"', '"xp"')), KD]], ['s5-ve', [kod(C5.map((x) => x.replaceAll('||', '&&'))), KD]], ['k-kaydet', IPU], ['s5-ipucu', IPU], ['s5-bagsiz', [...b('bolum/settings', 'kayit/state_changed', 'tetik/state_changed', 'kaldir', 'bitti', 'bolum/scripts'), KAY('bitti'), kod(C5), KD]],
      ['s5-olay', [...b('bolum/settings', 'kayit/player_login', 'tetik/player_login', 'blok+', 'tur/script'), ['sec', 'alan/ad', 'bitti'], ...b('bitti', 'bolum/scripts')]], ['s5-dogru', [...b('bolum/settings', 'tetik/player_login', 'kaldir', 'bitti', 'kayit/state_changed', 'tetik/state_changed', 'blok+', 'tur/script'), ['sec', 'alan/ad', 'bitti'], ...b('bitti', 'kapat')]],
    ],
    6: [['tasi-ipucu', IPU], ['s6-vip', [['tasi', 1, 2]]], ['s6-giris', [['tasi', 2, 1]]], ['s6-sandik', [['tasi', 3, 2]]], ['s6-vurus', [['tasi', 4, 1]]], ['s6-bolge', [['tasi', 5, 2]]], ['s6-gunluk', [['tasi', 6, 1]]], ['s6-dogru', [[1, 1], [2, 2], [3, 1], [4, 2], [5, 1], [6, 2]].map((x) => ['tasi', ...x])]],
    7: [
      ['k7-var', IPU], ['k-panel', [KAPAT, ...IPU]], ['s7-basla', [AC, kod(K7I(...VAR7, '// bir iksir eksilt, gücü başlat')), KD]], ['k7-dur', [kod(K7I(...VAR7.slice(0, 3), '}', '')), ...IPU]], ['k7-eksilt', [kod(K7I(...VAR7, '//')), ...IPU]], ['k7-yaz', [kod(K7I(...VAR7, EKSILT)), ...IPU]], ['k7-sure', [kod(K7I(...VAR7, EKSILT, XP)), ...IPU]],
      ['s7-suresiz', [KD]], ['s7-ters', [kod(DEG(C7I, 'if (defter', 'if (!defter')), KD]], ['s7-sure', [kod(DEG(C7I, '600', '12000')), KD]], ['s7-deger', [kod(DEG(C7I, '"cift_xp", 1)', '"cift_xp", 600)')), KD]], ['s7-eksilmedi', [kod(C7I.filter((x) => !/setCount/.test(x))), KD]], ['s7-hepsi', [kod(DEG(C7I, 'yigin.getCount() - 1', '0')), KD]],
      ['s7-once', [kod(K7I(EKSILT, '', ...VAR7, XP, SURE(600), BASLA)), KD]], ['s7-dur', [kod(K7I(...VAR7.filter((x) => !/return|^$/.test(x)), '', ...IC7)), KD]], ['s7-soru', [kod(K7I(...IC7)), KD]], ['s7-yeniledi', [kod(K7I('var vardi = defter.has("cift_xp");', '', XP, SURE(600), 'if (vardi) return;', EKSILT, BASLA)), KD]],
      ['k7-odul', [kod(C7I), ...IPU]], ['s7-odul', [KD]], ['s7-ipucu', IPU], ['s7-hep', [KAY('odul'), kod(DEG(B7O, 'xp = 5', 'xp = 10')), KD]], ['s7-gec', [kod(F('main(c)', P + ',', '    xp = 5;', '', 'p.addXp(xp);', 'p.send("§a+" + xp + " deneyim");', '', ...IKI().slice(0, 4))), KD]], ['k-kaydet', [kod(K7O(...IKI('p.getStates().getNumber("cift_xp") === 1'))), ...IPU]], ['s7-dogru', [KD]],
    ],
    8: [
      ['s8-ayni', B8], ['s8-tavan', K8(KALAN8, ...SONSUZ8(), ...IC8())], ['s8-toplam', K8(KALAN8, ...SONSUZ8(), ...COK8('kalan > ENCOK'), ...IC8())], ['s8-esit', K8(KALAN8, ...SONSUZ8(), ...COK8('kalan + SURE >= ENCOK'), ...IC8())], ['s8-kirp', K8(KALAN8, ...SONSUZ8(), ...IC8('Math.min(ENCOK, kalan + SURE)'))], ['s8-suresiz', K8(KALAN8, ...COK8(), ...IC8())], ['s8-has', K8(KALAN8, ...SONSUZ8('kalan === 0'), ...COK8(), ...IC8())],
      ['s8-tersi', K8(KALAN8, ...SONSUZ8('defter.has("cift_xp") && kalan > 0'), ...COK8(), ...IC8())], ['s8-hepsi', K8(KALAN8, ...SONSUZ8('defter.has("cift_xp")'), ...COK8(), ...IC8())], ['s8-gec', K8('', EKSILT, XP, SURE('SURE'), '', `var kalan = ${KALAN8};`, '', SURE('kalan + SURE'), SON8)], ['s8-once', K8(KALAN8, EKSILT, '', ...SONSUZ8(), ...COK8(), ...IC8().slice(1))], ['s8-ekle', K8(KALAN8, ...SONSUZ8(), ...COK8(), ...IC8('SURE'))],
      ['s8-ipucu', IPU], ['s8-ipucu2', IPU], ['s8-dogru', K8(KALAN8, ...SONSUZ8('!kalan && defter.getNumber("cift_xp") === 1'), ...COK8('Math.round(kalan) > ENCOK - SURE'), ...IC8())],
    ],
  },
}));
