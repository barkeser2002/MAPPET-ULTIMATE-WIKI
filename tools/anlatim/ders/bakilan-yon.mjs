// 30. ders: bakış oku, ileri atılma, alt sınır, beş blok ötesi. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const ic = (l, n = 1) => l.map((x) => (x ? '    '.repeat(n) + x : x)), MAIN = (...s) => ['function main(c)', '{', ...ic(s), '}'];
// 1. ve 2. adım: baktığı yöne it
const HIZ = (...s) => ['var HIZ = 1.5;', '', ...MAIN(...s)], P = 'var p = c.getSubject();', PY = ['var p = c.getSubject(),', '    yon = p.getLook();'], IT = (x, y, z) => `p.setMotion(${x}, ${y}, ${z});`;
const S1 = (x, z, y = '0.3') => HIZ(...PY, '', IT(x, y, z)), B1 = HIZ(P, '', IT('0', '0.3', 'HIZ')), C1 = S1('yon.x * HIZ', 'yon.z * HIZ');
const S2 = (y) => S1('yon.x * HIZ', 'yon.z * HIZ', y), MAKS = 'Math.max(0.1, yon.y * HIZ)', S2Y = (deger, kul = 'yukari') => HIZ(PY[0], PY[1].replace(';', ','), `    yukari = ${deger};`, '', IT('yon.x * HIZ', kul, 'yon.z * HIZ')), C2 = S2Y(MAKS);
// 3. adım: beş blok ötedeki alev
const PPY = ['var p = c.getSubject(),', '    pos = p.getPosition(),', '    yon = p.getLook();', ''], ALEV = 'c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, x, y, z, 10, 0.05, 0.05, 0.05, 0.01);', GOZ = 'pos.y + p.getEyeHeight()';
const S3 = (x, y, z) => ['var UZAK = 5;', '', ...MAIN(...PPY, `var x = ${x},`, `    y = ${y},`, `    z = ${z};`, '', ALEV)], EK = (a) => ` + yon.${a} * UZAK`, B3 = S3('pos.x', GOZ, 'pos.z'), C3 = S3('pos.x' + EK('x'), GOZ + EK('y'), 'pos.z' + EK('z'));
// Gösterilerin kendi örnekleri: oku yazdır, alt sınır, ışınlan
const PARLAK = C3.map((x) => x.replace('10, 0.05, 0.05, 0.05, 0.01', '60, 0.2, 0.2, 0.2, 0.02'));
const YAZDIR = 'p.send("x: " + yon.x.toFixed(1) + ", z: " + yon.z.toFixed(1));', OKU = MAIN(P, ''), YEMEK = MAIN('var p = c.getSubject(),', '    kalan = p.getHunger() - 10;', '', 'p.send("Kalan yemek: " + kalan);'), ISIN = MAIN(...PPY, 'p.setPosition(pos.x, pos.y, pos.z);');
const TUY = {tetik: 'sagtik', elde: 'feather', yon: true}, YAW = {...TUY, yaw: 0, kontrol: ['yaw']}, IKI = {...TUY, yaw: 0, pitch: -12, kontrol: ['yaw', 'pitch']}, DOGU = {yaw: -90, yon: true, kontrol: ['yaw']};
/** Uçulacak yönleri gösteren kuleler: güneyde altın, onun batısında zümrüt */
const KULE = (blok, x, z, a, b) => [-2, -1, 0, 1, 2].flatMap((i) => [64, 65, 66, 67, 68, 69].map((y) => [blok, x + i * a, y, z + i * b])), KULELER = [...KULE('gold_block', 0, 11, 1, 0), ...KULE('emerald_block', -11, 10, 0, 1)];
const BAK = (yon, egim, x = 0.5, z = 0.5) => ({x, z, yon, egim});
// ---- Tahta: yukarıdan bakılan alan. Kuzey yukarıda, doğu sağda; oyuncunun önünde altından ok ----
const ALAN = [], BOS = []; for (let x = -7; x <= 7; x++) for (let z = -6; z <= 6; z++) { ALAN.push(['quartz_block', x, 63, z]); for (let y = 64; y < 67; y++) BOS.push(['air', x, y, z]); }
const YON = {0: [0, 1], 90: [-1, 0], 180: [0, -1], 270: [1, 0], 45: [-1, 1], 315: [1, 1]};
const OK = (yon, n = 3, blok = 'gold_block') => { const [a, b] = YON[yon], l = Array.from({length: n}, (_, i) => [blok, a * (i + 1), 63, b * (i + 1)]), u = n - 1; if (n > 1) l.push(...(a && b ? [[blok, a * n, 63, b * u], [blok, a * u, 63, b * n]] : [[blok, a * u + b, 63, b * u + a], [blok, a * u - b, 63, b * u - a]])); return l; };
const YERDE = (an, ...oklar) => [an, [...ALAN, ...oklar.flat()]];
/** Yerinde dönen oyuncu: [an, yön] */
const DONER = (l, o = {}) => l.flatMap(([an, yon], i) => { const once = i ? l[i - 1][1] : yon, n = i ? 7 : 1, t = (k) => (typeof an === 'number' ? an + k : k ? `${an}+${k}` : an); return Array.from({length: n}, (_, k) => ({tur: 'player', x: 0.5, z: 0.5, yon: once + (yon - once) * (k + 1) / n, bas: t(k), ...(k < n - 1 ? {bit: t(k + 1)} : l[i + 1] ? {bit: l[i + 1][0]} : {}), ...o})); });
const USTTEN = (ek, donus, o = {}) => ({t: 'oyun', x: 80, y: 110, w: 980, h: 800, ad: 'Yukarıdan', bak: [[0, 0.5, 3.9, 180, 66, 7.6]], canlilar: DONER(donus), ek: [[0, [...ALAN, ...BOS]], ...ek], ...o});
// ---- Tahta: yandan bakılan oyuncu, taş kulenin üstünde; ok havada ----
const AYAK = [], HAVA = []; for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) for (let y = 64; y < 67; y++) AYAK.push(['stonebrick', x, y, z]);
for (let z = -1; z <= 7; z++) for (let y = 64; y < 76; y++) if (y > 66 || z > 1) HAVA.push(['air', 0, y, z]);
const EGIM = {duz: [[68, 2], [68, 3], [68, 4], [69, 3], [67, 3]], capraz: [[69, 2], [70, 3], [71, 4], [71, 3], [70, 4]], yukari: [[70, 0], [71, 0], [72, 0], [71, 1], [71, -1]], asagi: [[67, 2], [66, 3], [65, 4], [65, 3], [66, 4]]};
const HAVADA = (an, ad, blok = 'gold_block') => [an, [...HAVA, ...(EGIM[ad] ?? []).map(([y, z]) => [blok, 0, y, z])]];
const YANDAN = (ek, o = {}) => ({t: 'oyun', x: 80, y: 110, w: 980, h: 800, ad: 'Yandan', bak: [[0, -7.4, 2.2, -90, 0, 5.2]], canlilar: [{tur: 'player', x: 0.5, z: 0.5, y: 67, yon: 0}], ek: [[0, [...BOS, ...AYAK]], ...ek], ...o});
const KUTU = (n, ad, r, deger, o = {}) => ({t: 'kutu', x: 1120 + n * 256, y: 220, boy: 220, ad, r, gir: 4 + n * 2, deger, ...o});

export default ders({
  slug: 'bakilan-yon', no: 30, seviye: 'orta', baslik: 'Bakılan yöne atıl',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 2, kod: C2, ortam: {...IKI, gorus: 1, bloklar: KULELER, varliklar: []}, duzen: 'oyun', on: 0.9, art: 1.1, c: [
      'Elimde sıradan bir tüy var, karşımda da altından bir kule.',
      ['Sağ tıklıyorum. Kuleye doğru uçtum!', null, 0.2],
      ['Şimdi batıya dönüyorum, zümrüt kuleye. Nereye bakarsam oraya!', null, 0.3],
    ], i: [
      ['@0:tüy', 'fare', 'hotbar'], ['@0:altından', 'fare', 'oyun'], ['@1:sağ', 'tikla', 'tetik'], ['@1:sağ', 'olay', {tur: 'sagtik'}], ['@1:uçtum', 'kutla', 'oyun'],
      ['@2:batıya', 'panelyaz', 'ayar/yaw', '90', 1], ['@2:nereye', 'tikla', 'tetik'], ['@2:nereye', 'olay', {tur: 'sagtik'}],
    ]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: PARLAK, ortam: {...DOGU, yaw: 0, zaman: 12250, varliklar: []}, duzen: 'esit', art: 1, c: [
      ['Bu da bir nişan. Alev, tam baktığım yerde, beş blok ötede yandı.', null, 0.2],
      ['Dönüyorum, bir daha. Yine tam karşımda.', null, 0.3],
    ], i: [['@0:nişan', 'tikla', 'calistir'], ['@0:alev', 'fare', 'oyun'], ['@1:dönüyorum', 'panelyaz', 'ayar/yaw', '90', 1], ['@1:daha', 'tikla', 'calistir'], ['@1:karşımda', 'fare', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: C1, ortam: YAW, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Birini yukarı fırlatmak kolaydı. Bugün ileri fırlatacağız, yani baktığı yere.',
      'Bunun için oyuncunun nereye baktığını okuyacak, onu bir itişe çevireceksin.',
      'Sonra aynı bilgiyle, tam karşısındaki noktayı bulacaksın.',
    ], perde: {gorsel: GIRIS(30, 'Orta', 'Bakılan yöne atıl', [['Nereye bakıyor?', '@1:nereye'], ['Baktığı yöne itmek', '@1:itişe'], ['Karşısındaki noktayı bulmak', '@2:karşısındaki']])}},
    {ad: 'aci', bolum: 'İki açı', gosteri: true, adim: 1, kod: C1, ortam: YAW, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Oyun, başının dönüşünü bir sayıyla tutar. Buna yön diyelim.',
      'Güney sıfır, batı doksan, kuzey yüz seksen. Doğu da eksi doksan.',
    ], perde: {gorsel: [
      USTTEN([[4, [...ALAN, ...OK(0)]], YERDE('@1:batı', OK(90)), YERDE('@1:kuzey', OK(180)), YERDE('@1:doğu', OK(270))], [[0, 0], ['@1:batı', 90], ['@1:kuzey', 180], ['@1:doğu', 270]]),
      {t: 'maddeler', x: 1140, y: 150, w: 700, baslik: 'Yön (yaw)', simge: 'kup', punto: 72, an: 4, maddeler: [['Güney: 0', '@1:güney'], ['Batı: 90', '@1:batı'], ['Kuzey: 180', '@1:kuzey'], ['Doğu: -90', '@1:doğu']]},
    ]}},
    {ad: 'egim', gosteri: true, adim: 1, kod: C1, ortam: YAW, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'İkinci sayı da eğim, yani yukarı aşağı bakmak. Dümdüz bakınca sıfır.',
      'Tam yukarısı eksi doksan, tam aşağısı doksan. Ters gibi, ama oyunda böyle.',
    ], perde: {gorsel: [
      YANDAN([HAVADA(4, 'duz'), HAVADA('@1:yukarısı', 'yukari'), HAVADA('@1:aşağısı', 'asagi')]),
      {t: 'maddeler', x: 1140, y: 150, w: 700, baslik: 'Eğim (pitch)', simge: 'kup', punto: 72, an: 4, maddeler: [['Düz: 0', '@0:dümdüz'], ['Yukarı: -90', '@1:yukarısı'], ['Aşağı: 90', '@1:aşağısı']]},
    ]}},
    {ad: 'ok', bolum: 'Bakış oku', gosteri: true, adim: 1, kod: C1, ortam: YAW, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Bu açılarla sen uğraşmayacaksın. Mappet onları senin için küçük bir oka çevirir.',
      ['Ok üç sayıdır, boyu da hep bir blok. Güneye bakınca z bir, ötekiler sıfır.', 'Ok üç sayıdır, boyu da hep bir blok. Güneye bakınca ze bir, ötekiler sıfır.'],
      ['Doğuya dönünce bu kez x bir oluyor. Çapraz bakınca ikisi paylaşıyor.', 'Doğuya dönünce bu kez iks bir oluyor. Çapraz bakınca ikisi paylaşıyor.'],
    ], perde: {gorsel: [
      USTTEN([['@0:oka', [...ALAN, ...OK(0, 1)]], YERDE('@2:doğuya', OK(270, 1)), YERDE('@2:çapraz', OK(315, 1))], [[0, 360], ['@2:doğuya', 270], ['@2:çapraz', 315]]),
      KUTU(0, 'x', 'pembe', [['@1:üç', '0'], ['@2:doğuya', '1'], ['@2:çapraz', '0.7']]), KUTU(1, 'y', 'yesil', [['@1:üç+5', '0']]), KUTU(2, 'z', 'mavi', [['@1:üç+10', '1'], ['@2:doğuya', '0'], ['@2:çapraz', '0.7']]),
      {t: 'kod', x: 1120, y: 600, w: 740, punto: 58, an: '@0:oka', satirlar: ['var yon = p.getLook();']},
      {t: 'buyuk', x: 1120, w: 740, y: 780, yazi: 'Boyu hep 1 blok', punto: 80, r: 'sari', an: '@1:boyu'},
    ]}},
    {ad: 'oku', bolum: 'Oku yazdır', gosteri: true, adim: 1, kod: OKU, ortam: YAW, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Kodda tek satır yetiyor. Bana bakış okunu ver.', null, 0.1],
      ['İki sayısını sohbete yazdırıyorum. Güneye bakıyorum, z bir.', 'İki sayısını sohbete yazdırıyorum. Güneye bakıyorum, ze bir.', 0.2],
      ['Şimdi batıya dönüyorum. Bu kez x eksi bir oldu, çünkü batı eksi tarafta.', 'Şimdi batıya dönüyorum. Bu kez iks eksi bir oldu, çünkü batı eksi tarafta.', 0.2],
    ], i: [['@0:tek', 'ekle', 4, '    var yon = p.getLook();\n'], ['@1:iki', 'ekle', 6, '    ' + YAZDIR], ['@1:güneye', 'tikla', 'calistir'], ['@1:bir', 'fare', 'sohbet'], ['@2', 'fare', '5:var yon'], ['@2:batıya', 'panelyaz', 'ayar/yaw', '90', 1], ['@2:kez', 'tikla', 'calistir'], ['@2:eksi', 'fare', 'sohbet']]},
    {ad: 'carp', bolum: 'Oku uzat', gosteri: true, adim: 1, kod: C1, ortam: YAW, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Bir blokluk ok, minicik bir itiş demek. Daha hızlısı için onu bir sayıyla çarp.',
      'İki ile çarpınca iki kat, dört ile çarpınca dört kat iter. Yönü değişmez, yalnız boyu uzar.',
    ], perde: {gorsel: [
      USTTEN([[4, [...ALAN, ...OK(270, 1)]], YERDE('@1:iki', OK(270, 2)), YERDE('@1:dört', OK(270, 4))], [[0, 270]], {x: 570, y: 80, w: 780, h: 640}),
      {t: 'buyuk', x: 570, w: 780, y: 745, yazi: 'yon.x * 1', punto: 104, kod: true, an: '@0:minicik', son: '@1-3'}, {t: 'buyuk', x: 570, w: 780, y: 745, yazi: 'yon.x * 2', punto: 104, kod: true, r: 'mavi', an: '@1', son: '@1:dört-3'}, {t: 'buyuk', x: 570, w: 780, y: 745, yazi: 'yon.x * 4', punto: 104, kod: true, r: 'yesil', an: '@1:dört'},
      {t: 'buyuk', x: 570, w: 780, y: 890, yazi: 'Yönü aynı, boyu uzadı', punto: 64, r: 'sari', an: '@1:yönü'},
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu kod herkesi hep güneye itiyor, nereye bakarsa baksın.',
      'Bakış okunu al, iki yana itişi oktan çıkar. Yönü bu kutudan değiştirip deneyebilirsin.',
    ], i: [['@0:güneye', 'fare', '7:HIZ'], ['@1:okunu', 'fare', '5:var p'], ['@1:itişi', 'isaret', '7:' + IT('0', '0.3', 'HIZ')], ['@1:bu', 'fare', 'panel:ayar/yaw']]},
    {ad: 'dokun', bolum: 'Küçük bir soru', gosteri: true, adim: 1, kod: C1, ortam: YAW, duzen: 'kod', c: ['Küçük bir soru. Oyuncu iki kat hızlı gitsin istesen, hangi satırdaki sayıyı değiştirirdin? Üstüne dokun.'], i: [['@0', 'fare', '3:function']],
      dokun: {dogru: ['1:var HIZ = 1.5;'], yakin: ['8:' + IT('yon.x * HIZ', '0.3', 'yon.z * HIZ')], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'yukari', bolum: 'Yukarı bakınca yukarı', gosteri: true, adim: 2, kod: C2, ortam: IKI, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      ['Ortadaki itişe hiç dokunmadık. Oysa okun bir de y değeri var, yukarı bakınca artı oluyor.', 'Ortadaki itişe hiç dokunmadık. Oysa okun bir de ye değeri var, yukarı bakınca artı oluyor.'],
      'Onu da kullanırsan oyuncu tam baktığı yere uçar.',
      'Ama aşağı bakınca eksiye düşer. Oyuncu uçacağına yere çakılır.',
    ], perde: {gorsel: [
      YANDAN([HAVADA(4, 'duz'), HAVADA('@0:yukarı', 'capraz'), HAVADA('@2:aşağı', 'asagi', 'redstone_block')], {canlilar: [{tur: 'player', x: 0.5, z: 0.5, y: 67, yon: 0, bit: '@1:uçar'}, {tur: 'player', x: 0.5, z: 0.5, y: 67, yon: 0, bas: '@2'}, ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((k) => ({tur: 'player', x: 0.5, z: 0.5 + k * 0.24, y: 67 + k * 0.24, yon: 0, bas: `@1:uçar+${k}`, bit: k < 16 ? `@1:uçar+${k + 1}` : '@2'}))]}),
      {t: 'kutu', x: 1290, y: 240, boy: 380, ad: 'yon.y', r: 'yesil', not: 'yukarı itiş', gir: 4, deger: [[8, '0'], ['@0:artı', '0.7'], ['@2:eksiye', '-0.7']]},
      {t: 'buyuk', x: 1120, w: 740, y: 790, yazi: 'Yere çakılır', punto: 88, r: 'pembe', an: '@2:çakılır'},
    ]}},
    {ad: 'sinir', bolum: 'Alt sınır koy', gosteri: true, adim: 2, kod: C2, ortam: IKI, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Bir alt sınır lazım. Lunaparktaki boy çizgisi gibi, bundan aşağısı olmaz.',
      'Bu emir iki sayı alır ve büyük olanı verir. Biri sınırın, öteki hesabın.',
      'Hesap eksiye düşerse sınır kazanır. Hesap büyükse, o kazanır.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 130, y: 180, w: 1660, punto: 84, gir: 4, parcalar: [['Math.max', 'büyüğünü ver', '@1:büyük', 'mavi', 'ust'], ['('], ['0.1', 'sınır', '@1:sınırın', 'sari', 'ust'], [', '], ['yon.y * HIZ', 'hesap', '@1:hesabın', 'pembe', 'ust'], [')']]},
      ...[['sınır', 'sari', [['@0:çizgisi', '0.1']]], ['hesap', 'pembe', [['@1:hesabın', '-1.1'], ['@2:hesap#2', '1.1']]], ['itiş', 'yesil', [['@2:sınır', '0.1'], ['@2:o', '1.1']]]].map(([ad, r, deger], n) => ({t: 'kutu', x: 290 + n * 480, y: 450, boy: 380, ad, r, gir: 6 + n * 3, deger})),
    ]}},
    {ad: 'yemek', gosteri: true, adim: 2, kod: YEMEK, ortam: {tetik: 'sagtik', elde: 'feather', aclik: 6, varliklar: [['villager', 2.4, 6]]}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Bir örnek. Bu büyü on yemek harcıyor, ama oyuncuda yalnız altı var. Eksi dört çıktı!', null, 0.1],
      ['Hesabın etrafına alt sınırı sarıyorum. En az sıfır olsun.', null, 0.2],
      ['Bir daha. Eksi dört yerine sıfır geldi.', null, 0.2],
    ], i: [['@0:on', 'fare', '4:- 10'], ['@0:oyuncuda', 'fare', 'oyun'], ['@0:altı', 'tikla', 'calistir'], ['@0:dört', 'fare', 'sohbet'], ['@1:hesabın', 'degistir', 4, 'p.getHunger() - 10', 'Math.max(0, p.getHunger() - 10)'], ['@2:bir', 'tikla', 'calistir'], ['@2:sıfır', 'fare', 'sohbet']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Yukarı itiş hep aynı, göğe de baksan yere de baksan.',
      ['Onu okun y değerinden çıkar, ama sıfır virgül birin altına inmesin.', 'Onu okun ye değerinden çıkar, ama sıfır virgül birin altına inmesin.'],
    ], i: [['@0:yukarı', 'fare', '8:0.3'], ['@0:yukarı', 'isaret', '8:0.3'], ['@0:yere', 'fare', 'panel:ayar/pitch'], ['@1:altına', 'fare', 'metin']]},
    {ad: 'nokta', bolum: 'Beş blok ötesi', gosteri: true, adim: 3, kod: C3, ortam: DOGU, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Buraya kadar oku itmek için kullandık. Aynı ok, yer bulmaya da yarar.',
      'Yol tarifi gibi düşün. Olduğun yerden çık, okun gösterdiği yöne beş adım git.',
      'Kodda da aynısı. Kendi yerin, artı yön çarpı uzaklık.',
    ], perde: {gorsel: [
      USTTEN([[4, [...ALAN, ...OK(270, 1)]], ...[1, 2, 3, 4, 5].map((n) => [n === 1 ? '@1:beş' : `@1:beş+${(n - 1) * 6}`, [['gold_block', n, 63, 0]]])], [[0, 270]], {h: 560, w: 860, y: 90, x: 530, bak: [[0, 2.6, 3.4, 180, 58, 5.4]], parcacik: Array.from({length: 9}, (_, k) => [`@1:beş+${30 + k * 20}`, 'flame', 5.5, 64.6, 0.5, 60, 0.3, 0.02])}),
      {t: 'parcali', x: 130, y: 760, w: 1660, punto: 84, gir: '@0:yer', goster: '@0:yer', parcalar: [['pos.x', 'kendi yerin', '@2:kendi', 'mavi', 'ust'], [' + '], ['yon.x', 'yön', '@2:yön', 'sari', 'ust'], [' * '], ['5', 'uzaklık', '@2:uzaklık', 'yesil', 'ust']]},
    ]}},
    {ad: 'isinla', gosteri: true, adim: 3, kod: ISIN, ortam: {...DOGU, gorus: 1, pitch: 16, varliklar: [['cow', 12, 3], ['sheep', 3, 9]]}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Bununla ışınlanalım. Şu an oyuncu olduğu yere ışınlanıyor, yani hiçbir şey olmuyor.', null, 0.1],
      ['Kendi yerime, ok yönünde altı blok ekliyorum. Öteki sayıya da aynısını.', null, 0.2],
      ['Çalıştırıyorum. Bir anda ilerideyim!', null, 0.2],
      ['Dönüp bir daha basıyorum. Yine dosdoğru önüme.', null, 0.2],
    ], i: [['@0:olduğu', 'fare', '7:p.setPosition'], ['@1:ok', 'degistir', 7, 'pos.x,', 'pos.x + yon.x * 6,'], ['@1:öteki', 'degistir', 7, 'pos.z)', 'pos.z + yon.z * 6)'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:ilerideyim', 'fare', 'oyun'], ['@3:dönüp', 'panelyaz', 'ayar/yaw', '0', 3], ['@3:basıyorum', 'tikla', 'calistir'], ['@3:önüme', 'fare', 'oyun']]},
    {ad: 'goz', bolum: 'Bakış gözden çıkar', gosteri: true, adim: 3, kod: C3, ortam: DOGU, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Son bir ayrıntı. Oyuncunun yeri ayağıdır, ama bakış gözden çıkar.',
      'Göz, ayaktan bir buçuk bloktan biraz yukarıda. Bu yüksekliği de Mappet söyler, sen yalnız eklersin.',
    ], perde: {gorsel: [
      YANDAN([['@0:gözden', [2, 3, 4].map((z) => ['gold_block', 0, 68, z])]], {x: 470, bak: [[0, -4.6, 3, -90, 0, 4.2]], parcacik: Array.from({length: 11}, (_, k) => [`@0:gözden+${8 + k * 20}`, 'flame', 0.5, 68.5, 5.6, 50, 0.25, 0.02])}),
{t: 'etiket', x: 700, y: 452, yer: 'ust', uzak: 70, yazi: 'Göz: ayak + 1.62', r: 'yesil', punto: 56, an: '@0:gözden'}, {t: 'etiket', x: 668, y: 632, yer: 'sol', uzak: 60, yazi: 'Ayak: pos.y', r: 'mavi', punto: 56, an: '@0:ayağıdır'},
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Alev şimdi tam gözünün içinde yanıyor.',
      'Onu baktığın yönde beş blok ileri taşı. Aynı parçayı üç sayının üçüne de ekle.',
    ], i: [['@0:alev', 'fare', '13:c.getWorld'], ['@1:onu', 'fare', '9:pos.x'], ['@1:üç', 'isaret', '9:var x = pos.x,'], ['@1:üçüne', 'fare', '11:pos.z']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: DOGU, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Bakış oku üç sayıdır, boyu da birdir.',
      'İtmek için oku hızla çarp.',
      'Yer bulmak için kendi yerine, yön çarpı uzaklık ekle.',
      'Alt sınır için de, iki sayıdan büyüğünü al.',
    ], perde: {gorsel: OZET([['Bakış oku: p.getLook()', '@0:bakış'], ['İtmek: yon.x * HIZ', '@1'], ['Yer bulmak: pos.x + yon.x * UZAK', '@2'], ['Alt sınır: Math.max', '@3']], 66)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık nereye bakarsan oraya uçuyorsun. Eline sağlık! Sıradaki derste çevrendekileri bulacak, içlerinden en yakınını seçeceğiz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-ayni'},
      durum: [
        {hata: null, kod: 'getLook(?!\\s*\\()', ad: 's1-parantez', yer: '~getLook'}, {hata: true, kod: '\\byon\\.', yok: 'getLook', ad: 's1-oksuz', yer: '~yon.'}, {hata: true, kod: 'yon\\.[xyz]\\s*\\(', ad: 's1-sayi', yer: '~yon.'}, {hata: null, kod: '\\byon\\s*\\*|\\*\\s*yon\\s*[,)]', ad: 's1-butun', yer: '~setMotion'},
        {kod: 'setMotion\\(\\s*yon\\.z', ad: 's1-takas', yer: '~setMotion'}, {kod: 'yon\\.[xz]\\s*\\+', ad: 's1-topla', yer: '~setMotion'}, {kod: 'yon\\.x[\\s\\S]*yon\\.z', yok: '\\*', ad: 's1-hizsiz', yer: '~setMotion'}, {kod: 'yon\\.[xz]', neden: 'yaw', ad: 's1-yarim', yer: '~setMotion'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-ayni'},
      durum: [
        {hata: true, kod: '[^.\\w]max\\s*\\(', ad: 'math', yer: '~max', yazi: 'Emrin tam adı: Math.max(...)'}, {kod: 'Math\\.min', ad: 's2-min', yer: '~Math.min'}, {kod: 'max\\(\\s*0\\s*,\\s*1\\s*,', ad: 's2-virgul', yer: '~max('}, {kod: 'Math\\.max[\\s\\S]*setMotion\\([^;]*,\\s*0\\.3\\s*,', ad: 's2-kullanma', yer: '~setMotion'},
        {kod: '-\\s*yon\\.y|\\*\\s*-', ad: 's2-eksi', yer: '~yon.y'}, {kod: 'Math\\.max\\([^)]*\\)\\s*\\*', ad: 's2-disari', yer: '~Math.max'}, {kod: 'Math\\.max', yok: 'yon\\.y\\s*\\*|HIZ\\s*\\*\\s*yon\\.y', ad: 's2-hizsiz', yer: '~Math.max'}, {kod: 'yon\\.y', yok: 'Math|if', ad: 's2-cakildi', yer: '~yon.y'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-ayni'},
      durum: [
        {kod: '\\(\\s*pos\\.x\\s*\\+\\s*yon\\.x\\s*\\)\\s*\\*', ad: 's3-parantez', yer: '~(pos.x'}, {kod: 'pos\\.[xz]\\s*\\*', ad: 's3-carp', yer: '~pos.x'}, {kod: '-\\s*yon\\.', ad: 's3-ters', yer: '~- yon'}, {kod: '\\bx\\s*=\\s*yon\\.x', ad: 's3-yersiz', yer: '~yon.x'}, {kod: 'pos\\.x\\s*\\+\\s*yon\\.[yz]|pos\\.z\\s*\\+\\s*yon\\.[xy]', ad: 's3-eksen', yer: '~pos.x'},
        {kod: 'yon\\.x', yok: '\\*', ad: 's3-uzak', yer: '~yon.x'}, {neden: 'Dimdik', kod: 'yon\\.y', yok: 'getEyeHeight', ad: 's3-goz', yer: '~yon.y'}, {neden: 'Dimdik', yok: 'yon\\.y', kod: 'yon\\.x', ad: 's3-yuksek', yer: '~getEyeHeight'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Hız tek yerde duruyor, orayı değiştirince bütün itiş değişir.'], i: [['@0:tek', 'fare', '1:var HIZ'], ['@0:bütün', 'fare', '8:p.setMotion']]},
    'dokun-yakin': {c: ['İtiş orada, ama sayının kendisi değil. Hız kutusu nerede dolduruluyor?'], i: [['@0:hız', 'fare', '1:var HIZ']]},
    'dokun-uzak': {c: ['Orası değil. Hız kutusunun doldurulduğu satırı ara, en üstlere bak.'], i: [['@0:hız', 'fare', '1:var HIZ']]},
    'math': {c: [['Bu emir Math kutusunun içinde durur. Başına Math ve nokta koy.', 'Bu emir Met kutusunun içinde durur. Başına Met ve nokta koy.']], i: [['@0', 'isaret', '$yer']]},
    's1-dogru': {c: ['Uçtu! Artık her yöne çalışıyor. Yönü değiştirip bir daha dene istersen.'], i: [['@0', 'kutla', 'oyun'], ['@0:yönü', 'fare', 'panel:ayar/yaw']]},
    's1-ayni': {c: ['Hep güneye gidiyor, çünkü itiş oyuncunun yönüne hiç bakmıyor. Bakış okunu bir kutuya al, itişte onu kullan.'], i: [['@0:itiş', 'fare', '7:p.setMotion'], ['@0:bakış', 'fare', '5:var p']]},
    's1-parantez': {c: ['Oku isteyen emrin sonunda parantez yok. Aç ve kapat ki ok gelsin.'], i: [['@0', 'isaret', '$yer']]},
    's1-oksuz': {c: ['Oku kullandın, ama hiç almadın. Yukarıda bir kutu aç ve oyuncudan bakış okunu iste.'], i: [['@0', 'isaret', '$yer'], ['@0:yukarıda', 'fare', '5:var p']]},
    's1-sayi': {c: ['Okun içindekiler emir değil, sayı. Yanlarındaki parantezleri sil.'], i: [['@0', 'isaret', '$yer']]},
    's1-butun': {c: ['Okun tamamı çarpılmaz, o üç ayrı sayı. İçinden sayıları tek tek al, her birini hızla çarp.'], i: [['@0', 'isaret', '$yer']]},
    's1-takas': {c: [['İki sayı yer değiştirmiş. İlk itiş x, sonuncusu z ister.', 'İki sayı yer değiştirmiş. İlk itiş iks, sonuncusu ze ister.']], i: [['@0', 'isaret', '$yer']]},
    's1-topla': {c: ['Toplayınca oyuncu her yöne birden itiliyor. Ok uzasın istiyorsan hızla çarp.'], i: [['@0', 'isaret', '$yer']]},
    's1-hizsiz': {c: ['Yön doğru, itiş zayıf. Okun boyu bir bloktu, iki sayıyı da hızla çarp.'], i: [['@0', 'isaret', '$yer']]},
    's1-yarim': {c: ['Birini düzelttin, öteki hâlâ yöne bakmıyor. İlk ve son itişin ikisi de oktan gelsin.'], i: [['@0', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Oyuncuyu kutuya aldığın satırın altına bir kutu daha aç. İçine bakış okunu koy.'], i: [['@0', 'fare', '5:var p'], ['@0:bakış', 'fare', 'metin']]},
    's1-ipucu2': {c: [['İlk itiş, okun x değeri çarpı hız. Sonuncusu da z değeri çarpı hız.', 'İlk itiş, okun iks değeri çarpı hız. Sonuncusu da ze değeri çarpı hız.']], i: [['@0:ilk', 'fare', '7:0'], ['@0:sonuncusu', 'fare', '7:HIZ']]},
    's1-goster': {gosteri: true, kod: B1, ortam: {...YAW, yaw: 0, varliklar: []}, c: [['Oyuncunun yanına bakış okunu da alıyorum.', null, 0.2], ['İlk itişi ve son itişi oktan çıkarıyorum, ikisini de hızla çarpıyorum.', null, 0.2], ['Batıya dönüp çalıştırıyorum. Batıya uçtu!', null, 0.2]],
      i: [['@0:bakış', 'degistir', 5, 'getSubject();', 'getSubject(),\n        yon = p.getLook();'], ['@1:ilk', 'degistir', 8, '(0,', '(yon.x * HIZ,'], ['@1:son', 'degistir', 8, ' HIZ)', ' yon.z * HIZ)'], ['@2:batıya', 'panelyaz', 'ayar/yaw', '90', 1], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:uçtu', 'fare', 'oyun']]},
    's2-dogru': {c: ['Göğe bakınca yükseliyor, yere bakınca çakılmıyor. Eğimi değiştirip uçmayı dene!'], i: [['@0', 'kutla', 'oyun'], ['@0:eğimi', 'fare', 'panel:ayar/pitch']]},
    's2-ayni': {c: ['Yukarı itiş hâlâ sabit. Onun yerine büyüğünü veren emri yaz, bir yanında sınır, öbür yanında hesap.'], i: [['@0:yukarı', 'fare', '8:0.3'], ['@0:yukarı', 'isaret', '8:0.3']]},
    's2-cakildi': {c: ['Yukarı bakınca uçuyor, ama yere bakınca çakılıyor. Hesabın etrafına alt sınırı sar.'], i: [['@0', 'isaret', '$yer'], ['@0:alt', 'fare', 'metin']]},
    's2-min': {c: ['Bu emir küçüğünü verir, yani üst sınır koyar. Bize büyüğünü veren lazım.'], i: [['@0', 'isaret', '$yer']]},
    's2-virgul': {c: ['Kodda küsurat virgülle değil noktayla yazılır. Virgül koyunca bir sayı iki sayı oldu.'], i: [['@0', 'isaret', '$yer']]},
    's2-kullanma': {c: ['Hesabı yaptın, ama itişte kullanmadın. Ortadaki sabit sayının yerine onu koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-eksi': {c: [['Okun y değeri yukarı bakınca zaten artı olur. Eksiyi sil, ters çevirme.', 'Okun ye değeri yukarı bakınca zaten artı olur. Eksiyi sil, ters çevirme.']], i: [['@0', 'isaret', '$yer']]},
    's2-disari': {c: ['Sınırı koydun, sonra onu da hızla çarptın. Çarpmayı parantezin içine, okun yanına al.'], i: [['@0', 'isaret', '$yer']]},
    's2-hizsiz': {c: ['Sınır tamam, ama itiş zayıf kaldı. Okun değerini burada da hızla çarp.'], i: [['@0', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Az önceki yemek örneği gibi. İki sayı ver, sınır ve hesap. Büyük olan itiş olsun.'], i: [['@0:sınır', 'fare', '8:0.3']]},
    's2-ipucu2': {c: [['Hesap, okun y değeri çarpı hız. Sınır da sıfır nokta bir.', 'Hesap, okun ye değeri çarpı hız. Sınır da sıfır nokta bir.']], i: [['@0:hesap', 'fare', 'metin'], ['@0:sınır', 'fare', '8:0.3']]},
    's2-goster': {gosteri: true, kod: C1, ortam: {...IKI, pitch: -45, yaw: -45, varliklar: []}, c: [['Yukarı itişi ayrı bir kutuda hesaplıyorum. Ya sınır, ya hesap, hangisi büyükse.', null, 0.2], ['Sabit sayının yerine o kutuyu koyuyorum.', null, 0.2], ['Çalıştırıyorum. Göğe doğru!', null, 0.2]],
      i: [['@0:yukarı', 'degistir', 6, 'getLook();', `getLook(),\n        yukari = ${MAKS};`], ['@1:sabit', 'degistir', 9, '0.3', 'yukari'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:göğe', 'fare', 'oyun']]},
    's3-dogru': {c: ['Alev tam karşında! Her mermi, her ışınlanma bu hesapla yapılır.'], i: [['@0', 'kutla', 'oyun']]},
    's3-ayni': {c: ['Alev hâlâ gözünün içinde. Üç sayının yanına, yön çarpı uzaklık ekle.'], i: [['@0:üç', 'fare', '9:pos.x'], ['@0:üç', 'isaret', '9:var x = pos.x,']]},
    's3-parantez': {c: ['Parantez yüzünden kendi yerini de çarptın. Yalnız yönü uzaklıkla çarp, sonra ekle.'], i: [['@0', 'isaret', '$yer']]},
    's3-carp': {c: ['Kendi yerini çarpma, alev bambaşka bir yere gider. Kendi yerine ekle, artı koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-ters': {c: ['Eksi koyunca alev arkanda çıktı. Öne gitmek için artı.'], i: [['@0', 'isaret', '$yer']]},
    's3-yersiz': {c: ['Nereden çıkacağını unuttun, alev dünyanın ortasından sayıyor. Başına oyuncunun yerini ekle.'], i: [['@0', 'isaret', '$yer']]},
    's3-eksen': {c: ['Harfler karışmış. Her sayı, okun kendi harfli değerini alsın.'], i: [['@0', 'isaret', '$yer']]},
    's3-uzak': {c: ['Yön doğru, ama alev yalnız bir blok ötede. Oku uzaklıkla çarp.'], i: [['@0', 'isaret', '$yer']]},
    's3-goz': {c: ['Göz yüksekliği kaybolmuş, bakış ayaktan çıkıyor. Onu geri ekle.'], i: [['@0', 'isaret', '$yer']]},
    's3-yuksek': {c: ['İleri tamam, ama yukarı bakınca alev yükselmiyor. Ortadaki satıra da okun payını ekle.'], i: [['@0:ortadaki', 'isaret', '$yer']]},
    's3-ipucu': {c: ['Bir satırın sonuna artı yön çarpı uzaklık yaz. Sonra ötekilere de aynısını, kendi harfiyle.'], i: [['@0', 'fare', '9:pos.x'], ['@0:ötekilere', 'fare', '10:y = '], ['@0:harfiyle', 'fare', '11:z = ']]},
    's3-ipucu2': {c: ['Işınlanma örneğindeki parçanın aynısı. Altının yerine bu kez uzaklık kutusu var.'], i: [['@0:uzaklık', 'fare', '1:var UZAK']]},
    's3-goster': {gosteri: true, kod: B3, ortam: {...DOGU, varliklar: []}, c: [['İlk sayıya yön çarpı uzaklık ekliyorum.', null, 0.2], ['Yüksekliğe de ekliyorum, sonuncusuna da.', null, 0.2], ['Çalıştırıyorum. Alev beş blok ötede!', null, 0.2]],
      i: [['@0:ilk', 'degistir', 9, 'pos.x,', `pos.x${EK('x')},`], ['@1:yüksekliğe', 'degistir', 10, 'getEyeHeight(),', `getEyeHeight()${EK('y')},`], ['@1:sonuncusuna', 'degistir', 11, 'pos.z;', `pos.z${EK('z')};`], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:alev', 'fare', 'oyun']]},
  },
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-parantez', C1.map((x) => x.replace('getLook()', 'getLook'))], ['s1-oksuz', HIZ(P, '', IT('yon.x * HIZ', '0.3', 'yon.z * HIZ'))], ['s1-sayi', S1('yon.x() * HIZ', 'yon.z() * HIZ')], ['s1-butun', S1('yon * HIZ', 'yon * HIZ')], ['s1-takas', S1('yon.z * HIZ', 'yon.x * HIZ')],
      ['s1-topla', S1('yon.x + HIZ', 'yon.z + HIZ')], ['s1-hizsiz', S1('yon.x', 'yon.z')], ['s1-yarim', S1('yon.x * HIZ', 'HIZ')], ['harf', C1.map((x) => x.replace('getLook', 'getlook'))], ['s1-dogru', HIZ(P, '', 'var bakis = p.getLook();', IT('HIZ * bakis.x', '0.3', 'HIZ * bakis.z'))],
    ],
    2: [
      ['s2-ayni', C1], ['s2-cakildi', S2('yon.y * HIZ')], ['math', S2('max(0.1, yon.y * HIZ)')], ['s2-min', S2('Math.min(0.1, yon.y * HIZ)')], ['s2-virgul', S2('Math.max(0,1, yon.y * HIZ)')], ['s2-kullanma', S2Y(MAKS, '0.3')], ['s2-eksi', S2('Math.max(0.1, -yon.y * HIZ)')],
      ['s2-disari', S2('Math.max(0.1, yon.y) * HIZ')], ['s2-hizsiz', S2('Math.max(0.1, yon.y)')], ['s2-dogru', S2(MAKS)],
    ],
    3: [
      ['s3-ayni', B3], ['s3-parantez', S3('(pos.x + yon.x) * UZAK', GOZ + EK('y'), '(pos.z + yon.z) * UZAK')], ['s3-carp', S3('pos.x * yon.x * UZAK', GOZ + EK('y'), 'pos.z * yon.z * UZAK')], ['s3-ters', S3('pos.x - yon.x * UZAK', `${GOZ} - yon.y * UZAK`, 'pos.z - yon.z * UZAK')], ['s3-yersiz', S3('yon.x * UZAK', GOZ + EK('y'), 'yon.z * UZAK')],
      ['s3-eksen', S3('pos.x' + EK('z'), GOZ + EK('y'), 'pos.z' + EK('x'))], ['s3-uzak', S3('pos.x + yon.x', `${GOZ} + yon.y`, 'pos.z + yon.z')], ['s3-goz', S3('pos.x' + EK('x'), 'pos.y' + EK('y'), 'pos.z' + EK('z'))], ['s3-yuksek', S3('pos.x' + EK('x'), GOZ, 'pos.z' + EK('z'))], ['s3-dogru', C3],
    ],
  },
});
