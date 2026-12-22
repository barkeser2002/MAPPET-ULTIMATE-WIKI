// 29. ders: eskisini sakla, geri koy, iki kez basılırsa. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
const ic = (l, n = 1) => l.map((x) => (x ? '    '.repeat(n) + x : x)), MAIN = (...s) => ['function main(c)', '{', ...ic(s), '}'];
const DON = 'for (var i = 0; i < KAPI.length; i++)', ESKI = 'for (var i = 0; i < eski.length; i++)';
/** Kapıyı açan fonksiyon: döngünün içi ve sondaki satır değişir */
const AC = (l, son = ['return eski;']) => ['var KAPI = [[0, 64, -2], [0, 65, -2]];', '', 'function kapiyiAc(w)', '{', '    var eski = [];', '', '    ' + DON, '    {', ...ic(l, 2), '    }', '', ...ic(son), '}', ''];
const BIRAK = (l, tik = 60) => [`c.scheduleScript(${tik}, function (c2)`, '{', ...ic(l), '});'], GETIR = 'var eski = kapiyiAc(c.getWorld());';
// 1. adım: silmeden sakla
const SIL = 'w.removeBlock(k[0], k[1], k[2]);', OKU = 'w.getBlock(k[0], k[1], k[2])', KAYDET = `eski.push({ x: k[0], y: k[1], z: k[2], blok: ${OKU} });`, K1 = 'var k = KAPI[i];';
const S1 = (l, son) => [...AC(l, son), ...MAIN(GETIR, '', ESKI, '{', '    c.getSubject().send("Saklandı: " + eski[i].blok.getBlockId());', '}')], T1 = (...l) => S1([K1, '', ...l]), B1 = T1(SIL), C1 = T1(KAYDET, SIL);
// 2. adım: geri koy
const W2 = 'var w = c2.getWorld();', KOY = 'w.setBlock(e.blok, e.x, e.y, e.z);', TUR2 = (...l) => [ESKI, '{', ...ic(l), '}'], E2 = 'var e = eski[i];', D2 = TUR2(E2, '', KOY);
const S2 = (govde) => [...AC([K1, '', KAYDET, SIL]), ...MAIN(GETIR, '', ...govde)], Z2 = (...l) => S2(BIRAK([W2, '', ...l])), B2 = S2(BIRAK([W2, ''])), C2 = Z2(...D2);
// 3. adım: boş yeri atla
const K3 = ['var k = KAPI[i],', `    blok = ${OKU};`, ''], PUSH3 = 'eski.push({ x: k[0], y: k[1], z: k[2], blok: blok });', BOS = 'if (blok.isAir()) continue;', KAPAT3 = BIRAK(TUR2('c2.getWorld().setBlock(eski[i].blok, eski[i].x, eski[i].y, eski[i].z);'));
const S3 = (...l) => [...AC([...K3, ...l]), ...MAIN(GETIR, '', ...KAPAT3)], B3 = S3(PUSH3, SIL), C3 = S3(BOS, '', PUSH3, SIL);
// Gösterilerin kendi örnekleri: tek blok, sonra beş yere bakan döngü
const G_OKU = 'var eski = w.getBlock(0, 65, 4);', G_SIL = 'w.removeBlock(0, 65, 4);', TERS = MAIN('var p = c.getSubject(),', '    w = c.getWorld();', '', G_SIL, G_OKU, '', 'p.send("Sakladım: " + eski.getBlockId());');
const TEK = MAIN('var w = c.getWorld(),', '    eski = w.getBlock(0, 65, 4);', '', G_SIL), BES = MAIN('for (var x = -2; x <= 2; x++)', '{', '    var blok = c.getWorld().getBlock(x, 64, 4);', '', '    c.getSubject().send(x + ": " + blok.getBlockId());', '}');
const SAG = {tetik: 'sagtik', elde: 'lever'}, SUTUN = {...SAG, bloklar: [['stonebrick', 0, 64, 4], ['bookshelf', 0, 65, 4], ['stonebrick', 0, 66, 4]]}, BESLI = {...SAG, pitch: 14, bloklar: [['gold_block', -2, 64, 4], ['bookshelf', 0, 64, 4], ['planks', 2, 64, 4]]};
/** Kapılı duvar: ortası altta kitaplık, üstte tahta */
const DUVAR = (z, gen = 2, boy = 3) => { const l = []; for (let y = 64; y < 64 + boy; y++) for (let x = -gen; x <= gen; x++) l.push([x || y > 65 ? 'stonebrick' : y === 64 ? 'bookshelf' : 'planks', x, y, z]); return l; };
const HAZINE = [['gold_block', 0, 64, -8], ['gold_block', -1, 64, -8], ['diamond_block', 0, 65, -8], ['emerald_block', 1, 64, -8], ['gold_block', 2, 64, -7], ['glowstone', -2, 64, -7], ['glowstone', 3, 64, -7]];
const GIZLI = {...SAG, yaw: 180, bloklar: [...DUVAR(-2, 4, 4), ...HAZINE], varliklar: [['chicken', -2.4, -5.4]]}, DUV = {...SAG, yaw: 180, bloklar: DUVAR(-2), varliklar: [['villager', 2.4, -6.5], ['pig', -3, -6], ['sheep', 4.6, -4.8]]};
const BAK = (yon, egim, x = 0.5, z = 0.5) => ({x, z, yon, egim}), KAPIYA = BAK(180, 8, 0.5, 1.6);
// Tahtadaki duvar (z 6): kapı gözleri
const GOZ = (alt, ust = alt) => [[alt, 0, 64, 6], [ust, 0, 65, 6]], KIT = GOZ('bookshelf', 'planks'), HAVA = GOZ('air'), TAS = GOZ('stonebrick');
const PENCERE = (ek, o = {}) => ({t: 'oyun', x: 80, y: 120, w: 980, h: 780, ad: 'Duvar', bak: [[0, 0.5, 1.4, 0, 6], [200, 0.5, 2, 0, 6]], canlilar: [{tur: 'chicken', x: 0.4, z: 9.5, yon: 180}, KOY3[1]], ek: [[0, [...DUVAR(6, 3, 4), ['gold_block', 0, 64, 12], ['gold_block', 1, 64, 12]]], ...ek], ...o});

export default ders({
  slug: 'gizli-kapi', no: 29, seviye: 'orta', baslik: 'Gizli kapı',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: C3, ortam: GIZLI, duzen: 'oyun', on: 0.9, art: 1.2, c: [
      'Bu duvarın arkasında bir şey saklı. Elimde de bir şalter var, bakalım ne olacak.',
      ['Sağ tıklıyorum. Duvar açıldı, içeri giriyorum. Hazine!', null, 0.2],
      ['Üç saniye geçti, kapı arkamdan kapandı. Hem de hiç iz bırakmadan.', null, 0.5],
    ], i: [
      ['@0', 'kamera', BAK(180, 6, 0.5, 3), 3, BAK(168, 4, 1.6, 4.4)], ['@0:şalter', 'fare', 'hotbar'], ['@1:sağ', 'tikla', 'tetik'], ['@1:sağ', 'olay', {tur: 'sagtik'}],
      ['@1:içeri', 'kamera', BAK(180, 16, 0.5, -4.2), 1.5, BAK(180, 6, 0.5, 3)], ['@1:hazine', 'kutla', 'oyun'], ['@2:üç', 'kamera', BAK(360, 4, 0.5, -5.8), 1.1, BAK(180, 16, 0.5, -4.2)],
    ]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: C3, ortam: DUV, duzen: 'esit', art: 0.9, c: [
      ['Bir de dışarıdan bakalım. Açıldı.', null, 0.2],
      ['Kapandı. Kitaplık yine kitaplık, tahta yine tahta. Burada kapı olduğunu kimse anlamaz.', null, 1.6],
    ], i: [['@0', 'kamera', KAPIYA, 0.9], ['@0:dışarıdan', 'tikla', 'tetik'], ['@0:dışarıdan', 'olay', {tur: 'sagtik'}], ['@1:kitaplık', 'fare', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: C1, ortam: DUV, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste dünyaya blok koydun. Bugün yaptığını geri almayı öğreneceksin.',
      'Bloğu değiştirmeden eskisini saklayacak, sonra aynısını yerine koyacaksın.',
      'En sonda da bir muzip düğmeye iki kez basacak. Kapın ona da dayanacak.',
    ], perde: {gorsel: GIRIS(29, 'Orta', 'Gizli kapı', [['Eskisini saklamak', '@1:eskisini'], ['Aynısını geri koymak', '@1:aynısını'], ['İki kez basılırsa?', '@2:iki']])}},
    {ad: 'foto', bolum: 'Fotoğrafını çek', gosteri: true, adim: 1, kod: C1, ortam: DUV, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Akla gelen ilk yol şu. İki bloğu sil, sonra yerine iki taş koy.',
      'Ama orada taş yoktu ki, kitaplık vardı. Kapı kapandı, duvar bozuldu.',
      'Odanı boyamadan fotoğrafını çekersin, her şeyi yerine koyabilmek için. Burada da öyle.',
      'Silmeden eskisini sakla. Geri koyarken taşı değil, sakladığını kullan.',
    ], perde: {gorsel: [
      PENCERE([['@0:sil', HAVA], ['@0:taş', TAS], ['@2', KIT], ['@3:silmeden+16', HAVA], ['@3:sakladığını', KIT]]),
      {t: 'kagit', x: 1130, y: 150, w: 700, baslik: 'İlk akla gelen', gir: 4, son: '@2-4', isler: [['İki bloğu sil', '@0:sil'], ['İki taş koy', '@0:taş']]},
      {t: 'buyuk', x: 1130, w: 700, y: 640, yazi: 'Duvar bozuldu', punto: 84, r: 'pembe', an: '@1:duvar', son: '@2-4'},
      {t: 'kagit', x: 1130, y: 150, w: 700, baslik: 'Fotoğraf', gir: '@2:fotoğrafını-4', goster: '@2:fotoğrafını-4', isler: [['Altta kitaplık', '@2:fotoğrafını+8'], ['Üstte tahta', '@2:fotoğrafını+18']], okuma: [[1, '@3:sakladığını'], [2, '@3:sakladığını+12']]},
      {t: 'buyuk', x: 1130, w: 700, y: 640, yazi: 'Sakla, sonra sil', punto: 78, r: 'yesil', an: '@3:silmeden'},
    ]}},
    {ad: 'kayit', bolum: 'Bir blok, bir kayıt', gosteri: true, adim: 1, kod: C1, ortam: DUV, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Fotoğrafın koddaki hâli bir kayıttır. Her blok için bir tane.',
      'İçinde iki bilgi durur. Blok neredeydi, ve orada ne vardı.',
      'Bizim kapı iki blok. Demek ki dizide iki kayıt olacak, biri ayak hizası, biri baş hizası.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 130, y: 190, w: 1660, punto: 84, gir: 4, parcalar: [['{ '], ['x, y, z', 'neredeydi', '@1:neredeydi', 'sari', 'ust'], [', '], ['blok', 'orada ne vardı', '@1:orada', 'yesil', 'ust'], [' }']]},
      ...[['64', 'kitaplık', '@2:ayak', 'eski[0]', 'ayak hizası', 'mavi'], ['65', 'tahta', '@2:baş', 'eski[1]', 'baş hizası', 'turuncu']].map(([y, blok, an, ad, not, r], n) => ({t: 'kutu', x: 420 + n * 640, y: 430, boy: 380, ad, not, r, gir: '@2:iki+' + n * 3, goster: '@2:iki+' + n * 3, deger: [[an, blok]]})),
    ]}},
    {ad: 'ters', bolum: 'Sıra önemli', gosteri: true, adim: 1, kod: TERS, ortam: SUTUN, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Yalnız sıraya dikkat. Bu kod bloğu siliyor, sonra okuyor. Bakalım ne saklamış?',
      ['Hava! Çünkü fotoğrafı çektiğinde kitaplık çoktan gitmişti.', null, 0.3],
    ], i: [['@0:siliyor', 'fare', '6:w.removeBlock'], ['@0:okuyor', 'fare', '7:w.getBlock'], ['@0:bakalım', 'tikla', 'calistir'], ['@1:hava', 'fare', 'sohbet'], ['@1:hava', 'etiket', 'sohbet', 'geç kaldı', 'pembe', '@1:kitaplık']]},
    {ad: 'duzgun', gosteri: true, adim: 1, kod: TERS, ortam: {...SUTUN, pitch: 0}, duzen: 'esit', on: 0.4, art: 0.9, c: [
      ['Sırayı değiştiriyorum. Okuyan satır üste, silen satır alta.', null, 0.1],
      ['Bir daha. Bu kez kitaplığı sakladı, sonra sildi.', null, 0.2],
    ], i: [['@0:sırayı', 'degistir', 6, G_SIL, G_OKU], ['@0:silen', 'degistir', 7, G_OKU, G_SIL], ['@1:bir', 'tikla', 'calistir'], ['@1:kitaplığı', 'fare', 'sohbet'], ['@1:sildi', 'fare', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu kod kapıyı açıyor, ama eskisini saklamıyor.',
      'Silmeden hemen önce her blok için bir kayıt ekle. Nerede durduğu, ve ne olduğu.',
    ], i: [['@0', 'kamera', KAPIYA, 1], ['@0:kapıyı', 'fare', '11:w.removeBlock'], ['@1:silmeden', 'isaret', '11:' + SIL], ['@1:kayıt', 'fare', 'metin']]},
    {ad: 'bekler', bolum: 'Dizi seni bekler', gosteri: true, adim: 2, kod: C2, ortam: DUV, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      ['Kapı açık, fotoğraf cebimizde. Kapatma işini altmış tick sonraya, yani üç saniye sonraya bırakacağız.', 'Kapı açık, fotoğraf cebimizde. Kapatma işini altmış tik sonraya, yani üç saniye sonraya bırakacağız.'],
      'Peki dizi kaybolmaz mı? Hayır. Dışarıdaki kutular, ertelenen işin içinden de görünür.',
      'Üç saniye boyunca seni bekler. Zamanı gelince içinden kitaplığı da tahtayı da alırsın.',
    ], perde: {gorsel: [
      PENCERE([[1, HAVA], ['@2:kitaplığı', GOZ('bookshelf', 'air')], ['@2:tahtayı', KIT]]),
      {t: 'kutu', x: 1130, y: 180, boy: 330, ad: 'eski', r: 'yesil', not: 'dizi', gir: 4, deger: [['@0:fotoğraf', '2 kayıt']]},
      {t: 'kutu', x: 1510, y: 180, boy: 330, ad: 'saniye', r: 'sari', not: 'kalan süre', gir: 6, deger: [['@0:üç', '3'], ['@2:saniye', '2'], ['@2:bekler', '1'], ['@2:gelince', '0']]},
      {t: 'buyuk', x: 1130, w: 720, y: 780, yazi: 'Kutu içeriden de görünür', punto: 58, r: 'yesil', an: '@1:içinden'},
    ]}},
    {ad: 'geri', bolum: 'Yerine geri koy', gosteri: true, adim: 2, kod: TEK, ortam: SUTUN, duzen: 'esit', on: 0.5, art: 1, c: [
      'Tek blokla deneyelim. Bu satır sakladı, bu satır sildi.',
      ['Şimdi iki saniye sonrasına bir iş bırakıyorum. Sakladığım bloğu yerine koy.', null, 0.2],
      ['Sağ tıklıyorum. Kitaplık gitti, bekliyoruz.', null, 0.2],
      ['Ve kendi kendine geri geldi!', null, 0.7],
    ], i: [
      ['@0:sakladı', 'fare', '4:w.getBlock'], ['@0:sildi', 'fare', '6:w.removeBlock'], ['@1:iki', 'ekle', 6, '\n    c.scheduleScript(40, function (c2)\n    {'], ['@1:sakladığım', 'ekle', 9, '        c2.getWorld().setBlock(eski, 0, 65, 4);\n    });'],
      ['@2:kitaplık', 'tikla', 'tetik'], ['@2:kitaplık', 'olay', {tur: 'sagtik'}], ['@2:bekliyoruz', 'fare', 'oyun'], ['@3:geri', 'kutla', 'oyun'],
    ]},
    {ad: 'yerine', gosteri: true, adim: 2, kod: C2, ortam: DUV, duzen: 'tahta', on: 0.5, art: 1.1, c: [
      'Kapıda iki blok var, o yüzden bir döngü gerekiyor. Her turda eline bir kayıt gelir.',
      'Kayıttan bloğu al, yanındaki üç sayıyla kendi yerine koy. Sonra sıradaki kayıt.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 130, y: 170, w: 1660, punto: 76, gir: 4, parcalar: [['w.setBlock('], ['e.blok', 'ne', '@1:bloğu', 'yesil', 'ust'], [', '], ['e.x, e.y, e.z', 'nereye', '@1:üç', 'sari', 'ust'], [')']]},
      ...[['e.blok', 'yesil', 'kitaplık', 'tahta'], ['e.x', 'sari', '0', '0'], ['e.y', 'sari', '64', '65'], ['e.z', 'sari', '-2', '-2']].map(([ad, r, a, b], n) => ({t: 'kutu', x: 250 + n * 380, y: 450, boy: 300, ad, r, gir: 6 + n * 2, deger: a === b ? [[`@0:kayıt+${n * 3}`, a]] : [[`@0:kayıt+${n * 3}`, a], [`@1:sıradaki+${n * 3}`, b]]})),
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Duvar açılıyor, ama hiç kapanmıyor.',
      ['Altmış tick sonra çalışacak yer hazır. İçine, her kaydı kendi yerine koyan döngüyü yaz.', 'Altmış tik sonra çalışacak yer hazır. İçine, her kaydı kendi yerine koyan döngüyü yaz.'],
    ], i: [['@0', 'kamera', KAPIYA, 1], ['@0:açılıyor', 'fare', '20:kapiyiAc'], ['@1:altmış', 'fare', '22:c.scheduleScript'], ['@1:içine', 'isaret', '24:' + W2], ['@1:içine', 'fare', '24:var w']]},
    {ad: 'iki', bolum: 'İki kez basılırsa', gosteri: true, adim: 3, kod: B3, ortam: DUV, duzen: 'oyun', on: 0.5, art: 1, c: [
      'Kapı çalışıyor. Şimdi muzip bir oyuncu olalım, kapı açıkken bir daha basalım.',
      ['Bir kez bastım. Bir kez daha bastım. Bekliyoruz.', null, 0.2],
      ['Kapandı. Aa, geri açıldı! Artık ne kadar beklersen bekle, kapanmıyor.', null, 0.6],
    ], i: [['@0', 'kamera', KAPIYA, 1], ['@1:bir', 'tikla', 'tetik'], ['@1:bir', 'olay', {tur: 'sagtik'}], ['@1:daha', 'tikla', 'tetik'], ['@1:daha', 'olay', {tur: 'sagtik'}], ['@2:kapandı', 'fare', 'oyun']]},
    {ad: 'neden', gosteri: true, adim: 3, kod: B3, ortam: DUV, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Ne oldu? İlk basışta kod fotoğrafı çekti ve kapıyı açtı.',
      'İkinci basışta kapı zaten açıktı. Kod yine çekti, ama fotoğrafta yalnız hava vardı.',
      'Süre dolunca kitaplık geri geldi. Hemen arkasından hava da geri geldi, ve duvar açık kaldı.',
    ], perde: {gorsel: [
      PENCERE([['@0:açtı', HAVA], ['@2:kitaplık', KIT], ['@2:hava', HAVA]]),
      {t: 'kutu', x: 1130, y: 200, boy: 330, ad: '1. basış', r: 'yesil', not: 'ne sakladı?', gir: 4, deger: [['@0:fotoğrafı', 'kitaplık']]},
      {t: 'kutu', x: 1510, y: 200, boy: 330, ad: '2. basış', r: 'pembe', not: 'ne sakladı?', gir: 6, deger: [['@1:hava', 'hava']]},
      {t: 'buyuk', x: 1130, w: 720, y: 780, yazi: 'Son gelen hava oldu', punto: 70, r: 'pembe', an: '@2:hava'},
    ]}},
    {ad: 'bosmu', bolum: 'Boşsa atla', gosteri: true, adim: 3, kod: BES, ortam: BESLI, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Çaresi kolay. Boş yerin fotoğrafı çekilmez. Kod sorsun, burası boş mu?',
      'Boşsa o turu atlasın, sıradakine geçsin. Dizide yalnız dolu olanlar kalır.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 130, y: 190, w: 1660, punto: 88, gir: 4, parcalar: [['if ('], ['blok.isAir()', 'burası boş mu?', '@0:burası', 'mavi', 'ust'], [') '], ['continue', 'bu turu atla', '@1:atlasın', 'pembe', 'ust'], [';']]},
      ...[['kitaplık', 'sakla'], ['hava', 'atla'], ['tahta', 'sakla'], ['hava', 'atla']].map(([v, k], n) => ({t: 'kutu', x: 200 + n * 390, y: 470, boy: 320, ad: k === 'sakla' ? 'dolu' : 'boş', not: k, r: k === 'sakla' ? 'yesil' : 'pembe', gir: 6 + n * 2, deger: [[8 + n * 4, v]]})),
    ]}},
    {ad: 'atla', gosteri: true, adim: 3, kod: BES, ortam: BESLI, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Beş yere bakan bir döngü. Aradaki boşluklar da sohbete hava diye yazıldı.', null, 0.1],
      ['Okuduğu satırın altına soruyorum. Boşsa atla.', null, 0.2],
      ['Bir daha çalıştırıyorum. Üç satır geldi, yalnız dolu olanlar.', null, 0.2],
    ], i: [['@0:beş', 'fare', '3:for'], ['@0:bir', 'tikla', 'calistir'], ['@0:sohbete', 'fare', 'sohbet'], ['@1:okuduğu', 'ekle', 5, '\n        if (blok.isAir()) continue;'], ['@2:daha', 'tikla', 'calistir'], ['@2:üç', 'fare', 'sohbet']]},
    {ad: 'dokun', bolum: 'Küçük bir soru', gosteri: true, adim: 3, kod: B3, ortam: DUV, duzen: 'kod', c: ['Küçük bir soru. İkinci basışta havayı diziye ekleyen satır hangisi? Üstüne dokun.'], i: [['@0', 'fare', '1:var KAPI']],
      dokun: {dogru: ['12:' + PUSH3], yakin: [`10:blok = ${OKU};`, '13:' + SIL], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Boş olan yer diziye hiç girmesin.',
      'Denemek için, kapı açıkken bu düğmeye bir daha bas ve bekle. Duvar kapanmalı.',
    ], i: [['@0', 'kamera', KAPIYA, 1], ['@0:diziye', 'fare', '12:eski.push'], ['@0:diziye', 'isaret', '12:' + PUSH3], ['@1:düğmeye', 'fare', 'tetik']]},
    {ad: 'sinir', bolum: 'İki uyarı', gosteri: true, adim: 3, kod: C3, ortam: DUV, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'İki uyarı kaldı. Kapı açıkken sunucu kapanırsa, bekleyen iş kaybolur ve duvar açık kalır.',
      'Bir de sandığı böyle silme. Sandık geri gelir, ama içindekiler gelmez.',
    ], perde: {gorsel: [
      PENCERE([[1, HAVA]], {x: 80, y: 120, w: 840, h: 600, ad: 'Sunucu kapandı'}),
      {t: 'buyuk', x: 80, w: 840, y: 780, yazi: 'Duvar açık kaldı', punto: 78, r: 'pembe', an: '@0:duvar'},
      {t: 'oyun', x: 1000, y: 120, w: 840, h: 600, ad: 'Sandık', bak: [[0, 0.5, 0.6, 0, 8]], canlilar: [KOY3[0], KOY3[2]], ek: [[0, [['stonebrick', 0, 64, 4], ['chest', 0, 65, 4]]], ['@1:silme', [['air', 0, 65, 4]]], ['@1:geri', [['chest', 0, 65, 4]]]]},
      {t: 'buyuk', x: 1000, w: 840, y: 780, yazi: 'İçinde 12 elmas', punto: 78, r: 'mavi', an: 4, son: '@1:silme'}, {t: 'buyuk', x: 1000, w: 840, y: 780, yazi: 'İçi bomboş', punto: 78, r: 'pembe', an: '@1:içindekiler'},
    ]}},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: DUV, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Değiştirmeden eskisini oku ve sakla.',
      'Geri koyarken taşı değil, sakladığını koy.',
      'Ertelenen her işte kendine sor. Bu arada bir daha basılırsa ne olur?',
    ], perde: {gorsel: OZET([['Sakla, sonra değiştir.', '@0:değiştirmeden'], ['Sakladığını geri koy.', '@1'], ['Bir daha basılırsa ne olur?', '@2:bu']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Duvar açıldı, kapandı, kimse bir şey anlamadı. Eline sağlık! Sıradaki derste oyuncunun baktığı yeri okuyup, onu tam oraya fırlatacağız.'], i: [['@0', 'kamera', KAPIYA, 1.2], ['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-ayni'},
      durum: [
        {hata: null, yok: 'return\\s+eski', ad: 's1-donus', yer: '~}'}, {hata: null, yok: 'removeBlock', ad: 's1-silme', yer: '~push'}, {neden: 'dizide 1 kayıt', ad: 's1-disari', yer: '~push'},
        {hata: true, kod: 'getBlock\\([^)]*\\)\\s*\\.\\s*getBlockId', ad: 's1-kimlik', yer: '~push'}, {hata: true, kod: 'push\\(\\s*w\\.', ad: 's1-duz', yer: '~push'}, {hata: true, kod: 'push\\(\\s*\\{', yok: '[{,]\\s*blok\\s*:', ad: 's1-alan', yer: '~push', yazi: 'Bloğun adı: blok'},
        {hata: null, neden: 'air', kod: 'removeBlock[\\s\\S]*push', ad: 's1-ters', yer: '~removeBlock'}, {neden: 'İkinci kayıt', yok: '[{,]\\s*y\\s*:', ad: 's1-yersiz', yer: '~push'}, {neden: 'İkinci kayıt', ad: 's1-sayi', yer: '~push'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-ayni'},
      durum: [
        {hata: null, kod: 'setBlock\\(\\s*(e|eski\\[i\\])\\s*,', ad: 's2-kayit', yer: '~setBlock'}, {hata: null, kod: 'setBlock\\(\\s*(e|eski\\[i\\])\\.x', ad: 's2-sira', yer: '~setBlock'}, {hata: null, kod: 'eski\\.(blok|x)', ad: 's2-dizi', yer: '~eski.'}, {hata: null, kod: '<=\\s*eski\\.length', ad: 's2-tasma', yer: '~<= eski'},
        {hata: null, kod: 'c2[\\s\\S]*getBlock\\(', ad: 's2-yeniden', yer: '~setBlock'}, {neden: '50 tick', kod: 'scheduleScript\\(\\s*[1-4]?\\d\\s*,', ad: 's2-sure', yer: '~c.scheduleScript'}, {neden: '50 tick', kod: 'setBlock', ad: 's2-hemen', yer: '~setBlock'},
        {neden: 'stone', ad: 's2-tas', yer: '~setBlock'}, {neden: 'üstte air', kod: 'setBlock', ad: 's2-tek', yer: '~setBlock'}, {neden: '65 tick', kod: 'setBlock', ad: 's2-yer', yer: '~setBlock'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-ayni'},
      durum: [
        {hata: null, kod: 'isAir\\(\\)\\s*\\)\\s*;', ad: 's3-kopuk', yer: '~isAir'}, {hata: null, kod: 'isAir(?!\\s*\\()', ad: 's3-parantez', yer: '~isAir'}, {hata: null, kod: 'isAir\\(\\)\\s*\\)\\s*\\{?\\s*return', ad: 's3-donus', yer: '~isAir'},
        {hata: null, kod: 'blok\\s*={2,3}\\s*["\'n]', ad: 's3-esit', yer: '~if'}, {kod: 'removeBlock[\\s\\S]*isAir', ad: 's3-gec', yer: '~isAir'}, {kod: 'push[\\s\\S]*isAir\\(\\)\\s*\\)\\s*\\{?\\s*continue', ad: 's3-gec', yer: '~isAir'}, {neden: 'Kapı açılmadı', ad: 's3-ters', yer: '~isAir'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Bu satır bulduğunu diziye koyuyor, hava olsa bile. Sorumuzu ondan önce sormalıyız.'], i: [['@0:bu', 'fare', '12:eski.push'], ['@0:ondan', 'fare', '11:']]},
    'dokun-yakin': {c: ['Yaklaştın. O satır bloğa dokunuyor, ama dizi başka satırda doluyor.'], i: [['@0:dizi', 'fare', '12:eski.push']]},
    'dokun-uzak': {c: ['Orası değil. Dizinin adını ve ekleme emrini ara.'], i: [['@0:dizinin', 'fare', '12:eski.push']]},
    's1-dogru': {c: ['Fotoğraf çekildi! Kitaplık ve tahta, yerleriyle birlikte dizide.'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ayni': {c: ['Kapı açıldı, ama sohbet boş. Dizide hiç kayıt yok. Silen satırın üstüne kayıt satırını yaz.'], i: [['@0:sohbet', 'fare', 'sohbet'], ['@0:silen', 'fare', '11:w.removeBlock'], ['@0:silen', 'isaret', '11:' + SIL]]},
    's1-donus': {c: [['Fonksiyon diziyi geri vermiyor. Sondaki return satırını geri getir.', 'Fonksiyon diziyi geri vermiyor. Sondaki riturn satırını geri getir.']], i: [['@0', 'isaret', '$yer']]},
    's1-silme': {c: ['Bloklar saklandı, ama kapı açılmadı. Silen satır kaybolmuş, onu kaydın altına geri yaz.'], i: [['@0:kapı', 'fare', 'oyun'], ['@0:silen', 'isaret', '$yer']]},
    's1-disari': {c: ['Yalnız bir kayıt var. Kayıt satırı döngünün dışında kalmış, onu silen satırın üstüne taşı.'], i: [['@0', 'isaret', '$yer']]},
    's1-kimlik': {c: ['Bloğun yalnız adını saklamışsın. Geri koymak için bloğun kendisi lazım, sondaki ad isteyen emri sil.'], i: [['@0', 'isaret', '$yer']]},
    's1-duz': {c: ['Bloğu sakladın, ama yeri yazmıyor. Süslü parantez aç, içine üç sayıyı ve bloğu adlarıyla yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-alan': {c: ['Kaydın içinde blok adlı bir bilgi yok. Aşağıdaki satır onu bu adla arıyor.'], i: [['@0', 'isaret', '$yer']]},
    's1-ters': {c: ['Hava saklandı! Blok silindikten sonra okumuşsun. Kayıt satırını silen satırın üstüne al.'], i: [['@0:hava', 'fare', 'sohbet'], ['@0:kayıt', 'isaret', '$yer']]},
    's1-yersiz': {c: ['Ne olduğunu sakladın, nerede durduğunu değil. Kayda üç sayıyı da ekle.'], i: [['@0', 'isaret', '$yer']]},
    's1-sayi': {c: [['Kayıttaki yer tutmadı. Kapının yerini söyleyen üç sayı sırayla x, y ve z.', 'Kayıttaki yer tutmadı. Kapının yerini söyleyen üç sayı sırayla iks, ye ve ze.']], i: [['@0', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Kayıt satırının tamamı derste yazıyor. Onu döngünün içine, silen satırın hemen üstüne koy.'], i: [['@0:kayıt', 'fare', 'metin'], ['@0:silen', 'isaret', '11:' + SIL]]},
    's1-ipucu2': {c: ['Bir kayıtta dört bilgi olacak. Üç sayı ve bir blok. Bloğu okuyan emir, silen emirle aynı üç sayıyı alır.'], i: [['@0:okuyan', 'fare', '11:k[0]']]},
    's1-goster': {gosteri: true, kod: B1, ortam: DUV, c: [['Silen satırın üstüne kayıt satırını yazıyorum. Üç sayı, bir de bloğun kendisi.', null, 0.2], ['Çalıştırıyorum. Kitaplık ve tahta, ikisi de saklandı.', null, 0.2]],
      i: [['@0', 'kamera', KAPIYA, 0.8], ['@0:kayıt', 'ekle', 10, '        ' + KAYDET], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:kitaplık', 'fare', 'sohbet']]},
    's2-dogru': {c: ['Oldu! Duvara bak, üç saniye dolunca kitaplık ve tahta aynen geri geliyor.'], i: [['@0:duvara', 'fare', 'oyun'], ['@0:aynen', 'kutla', 'oyun']]},
    's2-ayni': {c: ['Kapı açık kaldı, çünkü ertelenen işin içi boş. Oraya diziyi gezen bir döngü yaz.'], i: [['@0:kapı', 'fare', 'oyun'], ['@0:içi', 'fare', '24:var w'], ['@0:içi', 'isaret', '24:' + W2]]},
    's2-kayit': {c: ['Koyan emre kaydın tamamını verdin. O yalnız bloğu ister, kaydın içinden bloğu al.'], i: [['@0', 'isaret', '$yer']]},
    's2-sira': {c: ['Sıra ters. Koyan emir ilk bloğu, sonra üç sayıyı ister.'], i: [['@0', 'isaret', '$yer']]},
    's2-dizi': {c: ['Bu bir dizi, içinde iki kayıt var. Hangisi olduğunu köşeli parantezle söyle.'], i: [['@0', 'isaret', '$yer']]},
    's2-tasma': {c: ['Döngü bir tur fazla döndü, üçüncü kayıt yok. Küçüktürün yanındaki eşittiri sil.'], i: [['@0', 'isaret', '$yer']]},
    's2-yeniden': {c: ['Üç saniye sonra yeniden okursan orada hava bulursun. Okuma, dizide sakladığını kullan.'], i: [['@0', 'isaret', '$yer']]},
    's2-sure': {c: [['Kapı erken kapanıyor. Üç saniye altmış tick eder.', 'Kapı erken kapanıyor. Üç saniye altmış tik eder.']], i: [['@0', 'isaret', '$yer']]},
    's2-hemen': {c: ['Kapı açılır açılmaz kapandı. Koyan satırlar ertelenen işin dışında kalmış, süslü parantezin içine taşı.'], i: [['@0', 'isaret', '$yer']]},
    's2-tas': {c: ['Kapı kapanınca kitaplığın yerine taş geliyor. Yeni blok yapma, kayıttaki bloğu koy.'], i: [['@0:kitaplığın', 'fare', 'oyun'], ['@0:kayıttaki', 'isaret', '$yer']]},
    's2-tek': {c: ['Alt blok geri geliyor, üstteki eksik kalıyor. Tek kayıt koymuşsun, döngüyle hepsini gez.'], i: [['@0:üstteki', 'fare', 'oyun'], ['@0:tek', 'isaret', '$yer']]},
    's2-yer': {c: ['Bloklar geri geliyor, ama kendi yerlerine değil. Her kaydın kendi üç sayısını kullan.'], i: [['@0', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Dizi kaç kayıtsa o kadar dönen bir döngü yaz. Yukarıda kapının döngüsü var, ona bak.'], i: [['@0:yukarıda', 'fare', '7:for'], ['@0:yukarıda', 'isaret', '7:' + DON]]},
    's2-ipucu2': {c: ['Döngünün içinde kaydı bir kutuya al. Sonra bloğunu ve üç sayısını koyan emre ver.'], i: [['@0:içinde', 'fare', '24:var w']]},
    's2-goster': {gosteri: true, kod: B2, ortam: DUV, c: [['Ertelenen işin içine, diziyi gezen döngüyü yazıyorum.', null, 0.2], ['Kaydı bir kutuya alıyorum, sonra bloğu kendi yerine koyuyorum.', null, 0.2], ['Sağ tıklıyorum. Kapı açıldı.', null, 0.2], ['Üç saniye, ve kapandı!', null, 0.5]],
      i: [['@0', 'kamera', KAPIYA, 0.8], ['@0:diziyi', 'ekle', 25, `        ${ESKI}\n        {`], ['@1:kaydı', 'ekle', 27, `            ${E2}\n`], ['@1:bloğu', 'ekle', 29, `            ${KOY}\n        }`], ['@2:sağ', 'tikla', 'tetik'], ['@2:sağ', 'olay', {tur: 'sagtik'}], ['@2:açıldı', 'fare', 'oyun']]},
    's3-dogru': {c: ['Tamamdır! İkinci basış boş yeri atlıyor, duvar her seferinde kapanıyor. Muzip oyuncu kaybetti.'], i: [['@0', 'kutla', 'oyun']]},
    's3-ayni': {c: ['İki kez basılınca duvar açık kalıyor. Diziye ekleyen satırın üstünde, burası boş mu diye sor.'], i: [['@0:diziye', 'fare', '12:eski.push'], ['@0:diziye', 'isaret', '12:' + PUSH3]]},
    's3-kopuk': {c: ['Şartın hemen sonunda noktalı virgül var, soru orada bitiyor. Onu sil.'], i: [['@0', 'isaret', '$yer']]},
    's3-parantez': {c: ['Soruyu sormak için emrin sonuna parantez aç ve kapat. Onlarsız cevap hep evet sayılır.'], i: [['@0', 'isaret', '$yer']]},
    's3-donus': {c: ['Bu, fonksiyonu tümden bitiriyor ve dizi geri verilmiyor. Yalnız o turu atlayan emri yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:atlayan', 'fare', 'metin']]},
    's3-esit': {c: ['Blok bir yazı değil, bu karşılaştırma hiç tutmaz. Boş mu diye soran emri kullan.'], i: [['@0', 'isaret', '$yer'], ['@0:boş', 'fare', 'gorev']]},
    's3-gec': {c: ['Soru geç geliyor, hava çoktan diziye girdi. Şartı ekleyen satırın üstüne taşı.'], i: [['@0', 'isaret', '$yer']]},
    's3-ters': {c: ['Kapı hiç açılmadı, çünkü dolu olanı atladın. Şart tersine dönsün.'], i: [['@0:kapı', 'fare', 'oyun'], ['@0:şart', 'isaret', '$yer']]},
    's3-ipucu': {c: ['Blok okundu, kutuda duruyor. Hemen altına tek satırlık bir şart yaz. Boşsa bu turu atla.'], i: [['@0:blok', 'fare', '10:blok'], ['@0:hemen', 'isaret', `10:blok = ${OKU};`]]},
    's3-ipucu2': {c: ['Az önceki beş yere bakan döngüde aynı satırı yazmıştık. Şart, parantez, sonra atlama emri.'], i: [['@0:şart', 'fare', '11:']]},
    's3-goster': {gosteri: true, kod: B3, ortam: DUV, c: [['Bloğu okuduktan hemen sonra soruyorum. Boşsa atla.', null, 0.2], ['Basıyorum. Kapı açıkken bir daha basıyorum.', null, 0.2], ['Ve duvar yine kapandı!', null, 1.4]],
      i: [['@0', 'kamera', KAPIYA, 0.8], ['@0:hemen', 'ekle', 11, `        ${BOS}\n`], ['@1:basıyorum', 'tikla', 'tetik'], ['@1:basıyorum', 'olay', {tur: 'sagtik'}], ['@1:daha', 'tikla', 'tetik'], ['@1:daha', 'olay', {tur: 'sagtik'}], ['@2:duvar', 'fare', 'oyun']]},
  },
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-ters', T1(SIL, KAYDET)], ['s1-duz', T1(`eski.push(${OKU});`, SIL)], ['s1-alan', T1(KAYDET.replace('blok:', 'block:'), SIL)], ['s1-yersiz', T1(`eski.push({ blok: ${OKU} });`, SIL)],
      ['s1-sayi', T1(KAYDET.replace('y: k[1], z: k[2]', 'y: k[2], z: k[1]'), SIL)], ['s1-silme', T1(KAYDET)], ['s1-disari', [...AC([K1, '', SIL], [KAYDET, 'return eski;']), ...C1.slice(17)]], ['s1-donus', S1([K1, '', KAYDET, SIL], [])], ['parantez', T1(KAYDET.replace(' });', ' };'), SIL)], ['s1-dogru', C1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-kayit', Z2(...TUR2(E2, '', 'w.setBlock(e, e.x, e.y, e.z);'))], ['s2-sira', Z2(...TUR2(E2, '', 'w.setBlock(e.x, e.y, e.z, e.blok);'))], ['s2-dizi', Z2('w.setBlock(eski.blok, eski.x, eski.y, eski.z);')], ['s2-tasma', Z2(...D2.map((x) => x.replace('< eski', '<= eski')))],
      ['s2-yeniden', Z2(...TUR2(E2, '', 'w.setBlock(w.getBlock(e.x, e.y, e.z), e.x, e.y, e.z);'))], ['s2-sure', S2(BIRAK([W2, '', ...D2], 30))], ['s2-hemen', S2(['var w = c.getWorld();', '', ...D2])], ['s2-tas', Z2('var tas = mappet.createBlockState("minecraft:stonebrick", 0);', '', ...TUR2(E2, '', 'w.setBlock(tas, e.x, e.y, e.z);'))],
      ['s2-tek', Z2('w.setBlock(eski[0].blok, eski[0].x, eski[0].y, eski[0].z);')], ['s2-yer', Z2(...TUR2(E2, '', 'w.setBlock(e.blok, e.x, e.y + 1, e.z);'))], ['s2-dogru', C2],
    ],
    3: [
      ['s3-ayni', B3], ['s3-kopuk', S3('if (blok.isAir()); continue;', '', PUSH3, SIL)], ['s3-parantez', S3('if (blok.isAir) continue;', '', PUSH3, SIL)], ['s3-donus', S3('if (blok.isAir()) return;', '', PUSH3, SIL)], ['s3-esit', S3('if (blok === "air") continue;', '', PUSH3, SIL)],
      ['s3-gec', S3(PUSH3, BOS, SIL)], ['s3-ters', S3('if (!blok.isAir()) continue;', '', PUSH3, SIL)], ['harf', S3('if (blok.isair()) continue;', '', PUSH3, SIL)], ['s3-dogru', S3('if (!blok.isAir())', '{', '    ' + PUSH3, '    ' + SIL, '}')],
    ],
  },
});
