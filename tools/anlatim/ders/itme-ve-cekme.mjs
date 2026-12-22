// 32. ders: iki yer arasındaki yön, oku boyuna bölmek, eksi güçle çekmek. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const ic = (l, n = 1) => l.map((x) => (x ? '    '.repeat(n) + x : x)), MAIN = (...s) => ['function main(c)', '{', ...ic(s), '}'];
/** Üç adımın ortak ana işi: çevreyi al, kendini ayıkla, her birine yap */
const ANA = (cagri, guc, sart = 'if (!liste[i].isSame(p)) ') => MAIN('var p = c.getSubject(),', `    pos = p.getPosition()${guc ? ',' : ';'}`, ...(guc ? [`    guc = ${guc};`] : []), '', 'var liste = Java.from(c.getWorld().getEntities(pos.x, pos.y, pos.z, 6));', '', 'for (var i = 0; i < liste.length; i++)', '{', `    ${sart}${cagri}`, '}');
const IT = 'it(p, liste[i]);', YER = ['var a = p.getPosition(),', '    b = hedef.getPosition()'], MOT = (x, z, y = '0.4') => `hedef.setMotion(${x}, ${y}, ${z});`;
// 1. adım: yön
const S1 = (dx, dz, mot = MOT('dx * 0.3', 'dz * 0.3'), yer = YER) => ['function it(p, hedef)', '{', ...ic([yer[0], yer[1] + ';', '', `var dx = ${dx},`, `    dz = ${dz};`, '', mot]), '}', '', ...ANA(IT)];
const B1 = S1('a.x - b.x', 'a.z - b.z'), C1 = S1('b.x - a.x', 'b.z - a.z');
// 2. adım: aynı güç
const S2 = (boy, x, z, o = {}) => [`var GUC = ${o.guc ?? 1.2};`, '', 'function it(p, hedef)', '{', ...ic([YER[0], YER[1] + ',', ...(o.once ? [`    boy = ${boy},`] : []), '    dx = b.x - a.x,', `    dz = b.z - a.z${boy && !o.once ? ',' : ';'}`, ...(boy && !o.once ? [`    boy = ${boy};`] : []), '', MOT(x, z, o.y)]), '}', '', ...ANA(IT)];
const KOK = 'Math.sqrt(dx * dx + dz * dz)', BOY = `${KOK} || 1`, BX = 'dx / boy * GUC', BZ = 'dz / boy * GUC', B2 = S2(null, 'dx * GUC', 'dz * GUC'), C2 = S2(BOY, BX, BZ);
// 3. adım: it ya da çek
const S3 = (x, z, guc, cagri = 'savur(p, liste[i], guc);', sart) => ['function savur(p, hedef, guc)', '{', ...ic([YER[0], YER[1] + ',', '    dx = b.x - a.x,', '    dz = b.z - a.z,', `    boy = ${BOY};`, '', MOT(x, z)]), '}', '', ...ANA(cagri, guc, sart)];
const GX = 'dx / boy * guc', GZ = 'dz / boy * guc', SEC = 'p.isSneaking() ? -0.8 : 1.2', B3 = S3('dx / boy * 1.2', 'dz / boy * 1.2', '1.2'), C3 = S3(GX, GZ, SEC);
// Gösterilerin kendi örnekleri: altına uç, okun boyu, bağır ya da fısılda, yükseğe
const ALTIN = MAIN('var p = c.getSubject(),', '    pos = p.getPosition();', '', 'p.setMotion(0, 0.4, 0);'), OLC = MAIN('var dx = 3,', '    dz = 4,', `    boy = ${KOK};`, '', 'c.getSubject().send("Boy: " + boy + ", dx / boy: " + dx / boy);');
const SES = MAIN('var p = c.getSubject(),', '    ses = "HEEEY!";', '', 'p.send(ses);'), YUKSEK = S2(BOY, BX, BZ, {guc: 0.2});
const BEKCI = MAIN('var p = c.getSubject(),', '    pos = p.getPosition(),', '    dx = pos.x - 0.5,', '    dz = pos.z - 3.5,', `    boy = ${BOY};`, '', 'p.setMotion(dx * 0.1, 0.4, dz * 0.1);', 'p.send("Buraya giremezsin!");');
const BAK = (yon, egim, x = 0.5, z = 0.5) => ({x, z, yon, egim}), TOP = {tetik: 'sagtik', elde: 'slime_ball'}, EGIL = {...TOP, kontrol: ['egil']};
const MEYDAN = [3, 4, 5].flatMap((x) => [7, 8, 9].map((z) => ['gold_block', x, 63, z]));
// ---- Tahta: yukarıdan bakılan alan. Kuzey yukarıda, doğu sağda ----
const ALAN = [], BOS = []; for (let x = -7; x <= 7; x++) for (let z = -6; z <= 6; z++) { ALAN.push(['quartz_block', x, 63, z]); for (let y = 64; y < 67; y++) BOS.push(['air', x, y, z]); }
/** x0 sütunundan başlayan ok: yon 1 doğuya, -1 batıya */
const OK = (yon, n, blok = 'gold_block', x0 = 0, z = 0) => { const l = Array.from({length: n}, (_, i) => [blok, x0 + yon * (i + 1), 63, z]); if (n > 1) l.push([blok, x0 + yon * (n - 1), 63, z - 1], [blok, x0 + yon * (n - 1), 63, z + 1]); return l; };
const YERDE = (an, ...oklar) => [an, [...ALAN, ...oklar.flat()]];
const SEN = {tur: 'player', ad: 'Sen', x: 0.5, z: 0.5, yon: 0}, ZOMBI = (x, yon, o = {}) => ({tur: 'zombie', ad: 'Zombi', x, z: 0.5, yon, ...o});
const USTTEN = (canlilar, ek, o = {}) => ({t: 'oyun', x: 80, y: 100, w: 980, h: 720, ad: 'Yukarıdan', bak: [[0, 0.5, 4.4, 180, 62, 7.4]], canlilar: [SEN, ...canlilar], ek: [[0, [...ALAN, ...BOS]], ...ek], ...o});
const KUTU = (x, y, boy, ad, r, deger, o = {}) => ({t: 'kutu', x, y, boy, ad, r, gir: 4, deger, ...o});

export default ders({
  slug: 'itme-ve-cekme', no: 32, seviye: 'orta', baslik: 'İtme ve çekme',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: C3, ortam: {...EGIL, gorus: 1, varliklar: [['zombie', 3, 2.4], ['skeleton', -2.2, 2], ['creeper', 1.7, 4], ['zombie', -0.9, 4.2]]}, duzen: 'oyun', on: 0.9, art: 1.2, c: [
      'Etrafım sarıldı. Ama elimde masum görünen bir balçık topu var.',
      ['Sağ tıklıyorum. Hepsi havada!', null, 0.2],
    ], i: [['@0', 'kamera', BAK(0, 14), 2.4, BAK(-14, 6)], ['@0:elimde', 'fare', 'hotbar'], ['@1:sağ', 'tikla', 'tetik'], ['@1:sağ', 'olay', {tur: 'sagtik'}], ['@1:hepsi', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: C3, ortam: {...EGIL, gorus: 1, varliklar: [['zombie', 4.6, 4], ['skeleton', -3.4, 4], ['creeper', 1.6, 5.9], ['zombie', -1.2, 5.6]]}, duzen: 'oyun', on: 0.4, art: 1.2, c: [
      ['Şimdi eğiliyorum. Aynı top, bu kez kara delik oldu. Hepsi ayağıma geldi!', null, 0.2],
    ], i: [['@0', 'kamera', BAK(0, 14), 0.5, BAK(0, 14)], ['@0:eğiliyorum', 'panelbas', 'ayar/egil'], ['@0:kez', 'tikla', 'tetik'], ['@0:kez', 'olay', {tur: 'sagtik'}], ['@0:ayağıma', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: C1, ortam: TOP, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Şok dalgası, kanca, kara delik. Hepsinin altında tek bir ok var.',
      'Bugün iki yer arasındaki yönü bulacaksın.',
      'Sonra yakına da uzağa da aynı gücü verecek, en sonda itmeyi çekmeye çevireceksin.',
    ], perde: {gorsel: GIRIS(32, 'Orta', 'İtme ve çekme', [['İki yer arasındaki yön', '@1:iki'], ['Herkese aynı güç', '@2:aynı'], ['İtmek ve çekmek', '@2:itmeyi']])}},
    {ad: 'yon', bolum: 'Hangi yöne?', gosteri: true, adim: 1, kod: C1, ortam: TOP, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Daha önce yönü bakıştan almıştık. Bu kez iki yerden çıkacak. Benden ona doğru bir ok.',
      'Kuralı tek. Hedef eksi başlangıç. Zombi dört blok doğudaysa, fark dört olur.',
      'Batıya geçerse eksi dört. Yani işaret yönü söyler.',
    ], perde: {gorsel: [
      USTTEN([ZOMBI(4.5, 90, {yol: [[0, 6.6, 1.8], ['@0:kez', 4.5, 0.5]], bit: '@2:batıya'}), ZOMBI(-3.5, 270, {bas: '@2:batıya'})], [YERDE('@0:benden', OK(1, 3)), YERDE('@2:batıya', OK(-1, 3, 'lapis_block'))]),
      KUTU(1280, 270, 420, 'dx', 'pembe', [['@1:dört#2', '4'], ['@2:eksi', '-4']], {not: 'x farkı'}),
      {t: 'buyuk', x: 80, w: 790, y: 850, yazi: 'p.getLook()', punto: 72, kod: true, an: '@0:bakıştan', son: '@1:hedef-3'}, {t: 'buyuk', x: 80, w: 790, y: 850, yazi: 'hedef.x - ben.x', punto: 72, kod: true, r: 'sari', an: '@1:hedef', alt: 'hedef eksi başlangıç', altAn: '@1:eksi'},
    ]}},
    {ad: 'altin', bolum: 'Altına uç', gosteri: true, adim: 1, kod: ALTIN, ortam: {...TOP, gorus: 1, yaw: -4, pitch: 16, yon: true, bloklar: MEYDAN, varliklar: [['chicken', -2, 7]]}, duzen: 'esit', on: 0.5, art: 1.1, c: [
      ['Bir örnek. Hedef karşıdaki altın meydan, başlangıç ise benim.', null, 0.1],
      ['Farkları yazıyorum. Altının yeri, eksi benim yerim.', null, 0.2],
      ['Sonra küçültüp itişe koyuyorum. Yoksa füze gibi giderim!', null, 0.2],
      ['Çalıştırıyorum. Tam üstüne kondum!', null, 0.2],
    ], i: [['@0:karşıdaki', 'fare', 'oyun'], ['@0:başlangıç', 'fare', '4:pos'], ['@1:farkları', 'ekle', 5, '    var dx = 4.5 - pos.x,\n        dz = 8.5 - pos.z;\n'], ['@2:küçültüp', 'degistir', 9, '(0,', '(dx * 0.13,'], ['@2:itişe', 'degistir', 9, ' 0)', ' dz * 0.13)'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:kondum', 'kutla', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu zombiyi itmek istedik, ama üstüne geliyor.',
      'Ok ters bakıyor. İki farkı da düzelt, benden ona doğru olsun.',
    ], i: [['@0:zombiyi', 'fare', 'oyun'], ['@1:iki', 'fare', '6:var dx'], ['@1:iki', 'isaret', '6:var dx = a.x - b.x,'], ['@1:benden', 'fare', '7:dz']]},
    {ad: 'sorun', bolum: 'Uzaktaki neden uçtu?', gosteri: true, adim: 2, kod: C1, ortam: {...TOP, gorus: 1, varliklar: [['zombie', -0.9, 2.2], ['zombie', 2, 5.6]]}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Yön tamam, ama bir tuhaflık var. Biri dibimde, biri uzakta iki zombi. İkisini de itiyorum.',
      ['Dibimdeki azıcık gitti, uzaktaki fırladı! Çünkü fark uzaklıkla büyüyor, itiş de onunla.', null, 0.5],
    ], i: [['@0', 'kamera', BAK(0, 12), 0.6, BAK(0, 12)], ['@0:dibimde', 'fare', 'oyun'], ['@0:itiyorum', 'tikla', 'calistir'], ['@1:fark', 'fare', '6:var dx'], ['@1:itiş', 'fare', '9:hedef.setMotion']]},
    {ad: 'bol', bolum: 'Oku boyuna böl', gosteri: true, adim: 2, kod: C2, ortam: TOP, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Çözüm, oku kendi boyuna bölmek. Beş bölü beş bir eder. İki bölü iki de bir.',
      'Farklı boyda çubukları aynı boya kesmek gibi. Yönler aynı kaldı, ama iki ok da artık bir blok.',
      'Şimdi gücü sen seçersin. Üçle çarp, ikisi de üç olsun.',
    ], perde: {gorsel: [
      USTTEN([ZOMBI(6.5, 90, {ad: 'Uzak'}), ZOMBI(-2.5, 270, {ad: 'Yakın'})], [[4, [...ALAN, ...OK(1, 5), ...OK(-1, 2, 'lapis_block')]], YERDE('@0:beş#2', OK(1, 1), OK(-1, 2, 'lapis_block')), YERDE('@0:iki#2', OK(1, 1), OK(-1, 1, 'lapis_block')), YERDE('@2:üçle', OK(1, 3), OK(-1, 2, 'lapis_block')), YERDE('@2:ikisi', OK(1, 3), OK(-1, 3, 'lapis_block'))]),
      KUTU(1130, 290, 340, 'yakın', 'mavi', [[8, '2'], ['@0:iki#2', '1'], ['@2:ikisi', '3']]), KUTU(1520, 290, 340, 'uzak', 'sari', [[8, '5'], ['@0:beş#2', '1'], ['@2:üçle', '3']]),
      {t: 'buyuk', x: 80, w: 790, y: 850, yazi: 'ok / boyu', punto: 80, kod: true, an: '@0:bölmek', son: '@2-3', alt: 'boyu 1 olur', altAn: '@1:bir'}, {t: 'buyuk', x: 80, w: 790, y: 850, yazi: 'ok / boyu * 3', punto: 80, kod: true, r: 'yesil', an: '@2', alt: 'gücü sen seçtin', altAn: '@2:üç#2'},
    ]}},
    {ad: 'boy', bolum: 'Okun boyu', gosteri: true, adim: 2, kod: OLC, ortam: {...TOP, varliklar: [['cow', -2, 6], ['chicken', 2.4, 5]]}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Okun boyu karekökten çıkar. Farklar üç ve dört. Boy, beş geldi.', null, 0.1],
      ['Peki zombi tam üstümdeyse? Farklar sıfır, boy da sıfır. Sıfıra böldüm, sayı bile çıkmadı!', null, 0.2],
      ['Sonuna veya bir ekliyorum. Sıfır çıkarsa bir say. Düzeldi.', null, 0.2],
    ], i: [['@0:karekökten', 'fare', '5:boy'], ['@0:dört', 'tikla', 'calistir'], ['@0:beş', 'fare', 'sohbet'], ['@1:peki', 'degistir', 3, '3,', '0,'], ['@1:farklar', 'degistir', 4, '4,', '0,'], ['@1:sıfıra', 'tikla', 'calistir'], ['@1:sayı', 'fare', 'sohbet'], ['@2:sonuna', 'degistir', 5, 'dz);', 'dz) || 1;'], ['@2:say', 'tikla', 'calistir'], ['@2:düzeldi', 'fare', 'sohbet']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Güç artık bir kutuda. Ama itiş, hâlâ uzaklıkla büyüyor.',
      'Okun boyunu bul, iki farkı da ona böl. Boy sıfır çıkarsa bir sayılsın.',
      'Zombiler kaçarsa, oyunun altından dünyayı sıfırla.',
    ], i: [['@0:güç', 'fare', '1:var GUC'], ['@0:itiş', 'fare', '10:hedef.setMotion'], ['@1:boyunu', 'fare', '8:dz'], ['@1:iki', 'isaret', '10:' + MOT('dx * GUC', 'dz * GUC')]]},
    {ad: 'dokun', bolum: 'Küçük bir soru', gosteri: true, adim: 2, kod: C2, ortam: {...TOP, varliklar: [['pig', -2, 6], ['cow', 2.4, 5]]}, duzen: 'kod', c: ['Küçük bir soru. Zombiler daha yükseğe uçsun istesen, hangi satırdaki sayıyı büyütürdün? Üstüne dokun.'], i: [['@0', 'fare', '3:function']],
      dokun: {dogru: ['11:hedef.setMotion', '11:' + MOT(BX, BZ)], yakin: ['1:var GUC = 1.2;'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'yuksek', bolum: 'Yükseğe', gosteri: true, adim: 2, kod: YUKSEK, ortam: {...TOP, varliklar: [['pig', -2, 5], ['cow', 0.4, 5.6], ['sheep', 2.6, 5]]}, duzen: 'esit', on: 0.4, art: 1, c: [
      ['Deneyelim. Sıfır nokta dördü bir yapıyorum. Bak nereye çıktılar!', null, 0.1],
      ['Yalnız, yüksekten düşen hasar alır. Kendi arenanda az ile başla.', null, 0.4],
    ], i: [['@0', 'kamera', BAK(0, -10, 0.5, -1.5), 0.8], ['@0:sıfır', 'degistir', 11, '0.4', '1'], ['@0:bak', 'tikla', 'calistir'], ['@0:nereye', 'fare', 'oyun'], ['@1:az', 'fare', '11:1,']]},
    {ad: 'bekci', bolum: 'Kapıdaki bekçi', gosteri: true, adim: 2, kod: BEKCI, ortam: {...TOP, gorus: 1, bloklar: [-1, 0, 1].flatMap((x) => [2, 3, 4].map((z) => ['gold_block', x, 63, z])), varliklar: [], oyuncular: [{ad: 'Bekçi', x: 0.5, z: 3.5, yaw: 180}]}, duzen: 'esit', on: 0.5, art: 1.1, c: [
      ['Aynı ok bir bekçi de yapar. Bu kez başlangıç bekçi, hedef ise benim.', null, 0.1],
      ['Farkları boya bölüyorum ki, ne kadar yaklaşırsam yaklaşayım aynı güçle itsin.', null, 0.2],
      ['Çalıştırıyorum. Kapıdan döndüm!', null, 0.2],
    ], i: [['@0', 'kamera', BAK(-80, 8, -0.8, 0.3), 0.8, BAK(-80, 8, -0.8, 0.3)], ['@0:bekçi', 'fare', 'oyun'], ['@0:başlangıç', 'fare', '6:3.5'], ['@0:hedef', 'fare', '6:pos.z'], ['@1:farkları', 'degistir', 9, 'dx * 0.1', 'dx / boy * 0.4'], ['@1:ne', 'degistir', 9, 'dz * 0.1', 'dz / boy * 0.4'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:döndüm', 'kutla', 'oyun']]},
    {ad: 'eksi', bolum: 'Ya eksi yazarsam?', gosteri: true, adim: 2, kod: C2, ortam: {...TOP, gorus: 1, varliklar: [['pig', -2.6, 5], ['cow', 0.6, 6], ['sheep', 3.4, 4.8]]}, duzen: 'esit', on: 0.5, art: 1.1, c: [
      ['Merak ettim. Güç kutusuna eksi bir sayı yazarsam ne olur?', null, 0.1],
      ['Çalıştırıyorum. Hepsi üstüme geldi! Ok ters döndü.', null, 0.2],
    ], i: [['@0', 'kamera', BAK(0, 14), 0.6, BAK(0, 14)], ['@0:güç', 'degistir', 1, '1.2', '-0.8'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:hepsi', 'fare', 'oyun'], ['@1:ok', 'fare', '1:-0.8']]},
    {ad: 'cek', bolum: 'Eksi güç çeker', gosteri: true, adim: 3, kod: C3, ortam: EGIL, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Demek aynı ok iki yetenek ediyor. Güç artıysa ok dışarı bakar, iter.',
      'Eksiyse ok içeri döner, kendine çeker.',
      'O yüzden gücü içeri gömme, parantezden bilgi olarak ver. Fonksiyon tek, güç sana kalmış.',
    ], perde: {gorsel: [
      USTTEN([ZOMBI(3.5, 90, {yol: [[0, 2.5, 0.5], ['@0:iter', 2.5, 0.5], ['@0:iter+22', 6.3, 0.5], ['@1:çeker', 6.3, 0.5], ['@1:çeker+26', 1.9, 0.5]]})], [YERDE('@0:dışarı', OK(1, 4)), YERDE('@1:içeri', OK(-1, 4, 'redstone_block', 6))]),
      KUTU(1290, 170, 400, 'guc', 'yesil', [['@0:artıysa', '1.2'], ['@1:eksiyse', '-0.8']]),
      {t: 'buyuk', x: 80, w: 790, y: 860, yazi: 'dışarı: iter', punto: 78, r: 'sari', an: '@0:iter', son: '@1:içeri-3'}, {t: 'buyuk', x: 80, w: 790, y: 860, yazi: 'içeri: çeker', punto: 78, r: 'pembe', an: '@1:içeri'},
      {t: 'kod', x: 1110, y: 740, w: 760, punto: 54, an: '@2:parantezden', satirlar: ['savur(p, hedef, guc)']},
    ]}},
    {ad: 'kisa', bolum: 'Kısa karar', gosteri: true, adim: 3, kod: SES, ortam: {...EGIL, varliklar: [['villager', 0.5, 4.4]]}, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Gücü seçmenin kısa bir yazılışı var. Bir soru, sonra soru işareti, sonra iki cevap.',
      'Evetse ilk cevap alınır. Hayırsa, iki noktadan sonraki.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 130, y: 220, w: 1660, punto: 70, gir: 4, parcalar: [['p.isSneaking()', 'eğiliyor mu?', '@0:soru', 'sari', 'ust'], [' ? '], ['"hey..."', 'evetse', '@1:evetse', 'yesil', 'ust'], [' : '], ['"HEEEY!"', 'hayırsa', '@1:hayırsa', 'pembe', 'ust']]},
      KUTU(520, 480, 360, 'eğiliyor mu?', 'sari', [['@1:evetse', 'evet'], ['@1:hayırsa', 'hayır']]), KUTU(1040, 480, 360, 'ses', 'mavi', [['@1:evetse+8', 'hey...'], ['@1:hayırsa+8', 'HEEEY!']]),
    ]}},
    {ad: 'fisilti', gosteri: true, adim: 3, kod: SES, ortam: {...EGIL, varliklar: [['villager', 0.5, 4.4]]}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Burada oyuncu hep bağırıyor. Eğilince fısıldasın istiyorum.', null, 0.1],
      ['Ayaktayım, bağırdı. Şimdi eğiliyorum. Bir daha, fısıldadı!', null, 0.2],
    ], i: [['@0:bağırıyor', 'fare', '4:ses'], ['@0:eğilince', 'degistir', 4, '= ', '= p.isSneaking() ? "hey..." : '], ['@1:ayaktayım', 'tikla', 'calistir'], ['@1:bağırdı', 'fare', 'sohbet'], ['@1:eğiliyorum', 'panelbas', 'ayar/egil'], ['@1:daha', 'tikla', 'calistir'], ['@1:fısıldadı', 'fare', 'sohbet']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Ayaktayken bir nokta iki ile itsin, eğilince eksi sıfır nokta sekiz ile çeksin.',
      'İki işin var. Fonksiyon gelen gücü kullansın, ana iş de gücü seçsin. Eğilmek için bu kutuya bas.',
    ], i: [['@0:ayaktayken', 'fare', '16:guc'], ['@1:gelen', 'fare', '9:hedef.setMotion'], ['@1:gelen', 'isaret', '9:' + MOT('dx / boy * 1.2', 'dz / boy * 1.2')], ['@1:ana', 'fare', '16:guc'], ['@1:bu', 'fare', 'panel:ayar/egil']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: EGIL, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Yön, hedef eksi başlangıç.',
      'Güç her uzaklıkta aynı kalsın diye, oku kendi boyuna böl.',
      'Eksi güç çeker. Bir fonksiyon, iki yetenek!',
    ], perde: {gorsel: OZET([['Yön: hedef eksi başlangıç.', '@0:yön'], ['Oku boyuna böl, güç hep aynı.', '@1'], ['Eksi güç çeker.', '@2']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık kimse sana izinsiz yaklaşamaz. Eline sağlık! Sıradaki derste, saniyede bir çalışıp kendini yeniden kuran bir döngü yazacağız.'], i: [['@0', 'kamera', BAK(-40, 10, 0.5, -1.4), 1.4], ['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-ayni'},
      durum: [
        {hata: null, kod: '\\b(hedef|ben|p)\\.[xz]\\b', ad: 's1-kutu', yer: '~var dx'}, {kod: 'Math\\.abs', ad: 's1-mutlak', yer: '~Math.abs'}, {kod: 'dx\\s*=\\s*[ab]\\.z|dz\\s*=\\s*[ab]\\.x|setMotion\\(\\s*-?dz', ad: 's1-eksen', yer: '~dx'},
        {kod: 'b\\.x\\s*-\\s*a\\.x[\\s\\S]*setMotion\\(\\s*-', ad: 's1-cift', yer: '~setMotion'}, {kod: 'a\\s*=\\s*hedef[\\s\\S]*b\\.x\\s*-\\s*a\\.x', ad: 's1-cift', yer: '~a = hedef'}, {neden: 'kuzeyinde', kod: 'b\\.x\\s*-\\s*a\\.x', ad: 's1-yarimz', yer: '~dz ='}, {neden: 'doğunda', kod: 'b\\.z\\s*-\\s*a\\.z', ad: 's1-yarimx', yer: '~dx ='},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-ayni'},
      durum: [
        {hata: null, kod: '(^|[^.\\w])(sqrt|hypot|pow)\\(', ad: 'math', yer: '~sqrt'}, {hata: null, kod: 'boy\\s*=[\\s\\S]*\\bdx\\s*=\\s*b\\.x', ad: 's2-sira', yer: '~boy ='}, {kod: 'setMotion\\(\\s*GUC', ad: 's2-yonsuz', yer: '~setMotion'},
        {kod: 'd[xz]\\s*\\*\\s*boy', ad: 's2-carp', yer: '~setMotion'}, {kod: 'boy\\s*/\\s*GUC|/\\s*\\(\\s*boy\\s*\\*\\s*GUC|/\\s*\\(\\s*GUC\\s*\\*\\s*boy', ad: 's2-parantez', yer: '~setMotion'}, {kod: 'sqrt\\(\\s*dx\\s*\\+', ad: 's2-kare', yer: '~sqrt'}, {kod: 'boy\\s*=(?![^\\n]*(sqrt|pow|abs))[^\\n]*\\*', ad: 's2-karekok', yer: '~boy ='},
        {kod: 'boy\\s*=', yok: '/', ad: 's2-bos', yer: '~setMotion'}, {kod: 'dx\\s*/\\s*boy', yok: 'dz\\s*/', ad: 's2-yarim', yer: '~setMotion'}, {kod: 'dz\\s*/\\s*boy', yok: 'dx\\s*/', ad: 's2-yarim', yer: '~setMotion'}, {neden: '1\\.00 güçle', kod: '/\\s*boy', ad: 's2-gucsuz', yer: '~setMotion'}, {neden: 'Çaprazdaki', kod: 'boy\\s*=', ad: 's2-tekfark', yer: '~boy ='}, {hata: null, kod: '/\\s*boy', yok: '\\|\\|', ad: 's2-sifir', yer: '~boy ='},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-ayni'},
      durum: [
        {hata: null, neden: '\\bguc\\b(?! hem)', ad: 's3-ad', yer: '~GUC'}, {hata: null, kod: 'savur\\(\\s*p\\s*,\\s*liste\\[i\\]\\s*\\)', ad: 's3-cagri', yer: '~savur(p, liste'}, {neden: 'kendisini', ad: 's3-kendin', yer: '~savur(p, liste'}, {hata: null, kod: 'isSneaking(?!\\s*\\()', ad: 's3-parantez', yer: '~isSneaking'}, {kod: '1\\.2\\s*\\*\\s*guc|guc\\s*\\*\\s*1\\.2', ad: 's3-iki', yer: '~setMotion'},
        {neden: 'Ayaktayken[^\\n]*-0\\.80', ad: 's3-ters', yer: '~isSneaking'}, {kod: 'isSneaking', neden: 'Eğilirken[^\\n]* 1\\.20,', ad: 's3-icerde', yer: '~setMotion'}, {neden: 'Eğilirken', yok: 'isSneaking|setMotion\\([^\\n]*1\\.2', ad: 's3-karar', yer: '~guc = '}, {neden: 'Eğilirken[^\\n]* 0\\.80,', ad: 's3-arti', yer: '~isSneaking'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Ortadaki sayı yukarı itiş. Öteki ikisi yana iter.'], i: [['@0:ortadaki', 'fare', '11:0.4']]},
    'dokun-yakin': {c: ['O sayı yana itişin gücü. Yukarı itiş başka satırda, onu ara.'], i: [['@0:yukarı', 'fare', '11:hedef']]},
    'dokun-uzak': {c: ['Orası değil. Zombiyi iten emir hangi satırda?'], i: [['@0:iten', 'fare', '11:hedef']]},
    'math': {c: [['Karekök emri Math kutusunun içinde durur. Başına Math ve nokta koy.', 'Karekök emri Met kutusunun içinde durur. Başına Met ve nokta koy.']], i: [['@0', 'isaret', '$yer']]},
    's1-dogru': {c: ['Uzaklaştı! Ok artık senden ona doğru.'], i: [['@0', 'kutla', 'oyun']]},
    's1-ayni': {c: ['Zombi hâlâ üstüne geliyor. Farkı ters çevir, başta hedefin yeri dursun.'], i: [['@0:zombi', 'fare', 'oyun'], ['@0:farkı', 'fare', '6:a.x'], ['@0:farkı', 'isaret', '6:var dx = a.x - b.x,']]},
    's1-kutu': {c: ['Bu kutu varlığın kendisi, yeri değil. Yerler yukarıda hazır, a sensin, b hedef.'], i: [['@0', 'isaret', '$yer'], ['@0:yerler', 'fare', '3:var a']]},
    's1-mutlak': {c: ['Eksiyi sildin, zombi artık hep doğuya gider. Eksi de bir yöndür, bırak kalsın.'], i: [['@0', 'isaret', '$yer']]},
    's1-eksen': {c: [['Harfler karışmış. İlk itiş x farkını, sonuncusu z farkını ister.', 'Harfler karışmış. İlk itiş iks farkını, sonuncusu ze farkını ister.']], i: [['@0', 'isaret', '$yer']]},
    's1-cift': {c: ['İki kere ters çevirdin, ok eski haline döndü. Birini geri al.'], i: [['@0', 'isaret', '$yer']]},
    's1-yarimz': {c: [['Doğu batı tamam. Şimdi z farkını da aynı sırayla yaz.', 'Doğu batı tamam. Şimdi ze farkını da aynı sırayla yaz.']], i: [['@0', 'isaret', '$yer']]},
    's1-yarimx': {c: [['Kuzey güney tamam. Şimdi x farkını da aynı sırayla yaz.', 'Kuzey güney tamam. Şimdi iks farkını da aynı sırayla yaz.']], i: [['@0', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Altın örneğini hatırla. Hedefin yeri, eksi benim yerim. Burada b hedef, a sensin.'], i: [['@0:hedefin', 'fare', '4:b = '], ['@0:benim', 'fare', '3:var a'], ['@0:burada', 'fare', '6:var dx']]},
    's1-ipucu2': {c: ['İki harfin yerini değiştir. Önde b, arkada a. İki satırda da.'], i: [['@0:iki', 'fare', '6:a.x'], ['@0:iki#2', 'fare', '7:a.z']]},
    's1-goster': {gosteri: true, kod: B1, ortam: {...TOP, varliklar: [['zombie', 1.4, 3.6]]}, c: [['Hedefi öne alıyorum. Hedefin yeri eksi benim yerim.', null, 0.2], ['Öteki farkı da aynı sırayla yazıyorum.', null, 0.2], ['Çalıştırıyorum. Zombi uzaklaştı!', null, 0.2]],
      i: [['@0', 'kamera', BAK(0, 8, 0.5, -0.5), 0.8], ['@0:hedefi', 'degistir', 6, 'a.x - b.x', 'b.x - a.x'], ['@1:öteki', 'degistir', 7, 'a.z - b.z', 'b.z - a.z'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:zombi', 'fare', 'oyun']]},
    's2-dogru': {c: ['İkisi de aynı güçle uçtu! Artık gücü tek kutudan ayarlarsın.'], i: [['@0', 'kutla', 'oyun'], ['@0:gücü', 'fare', '1:var GUC']]},
    's2-ayni': {c: ['Uzaktaki hâlâ daha sert itiliyor. Okun boyunu bir kutuya al, iki farkı da ona böl.'], i: [['@0:boyunu', 'fare', '8:dz'], ['@0:iki', 'fare', '10:hedef'], ['@0:iki', 'isaret', '10:' + MOT('dx * GUC', 'dz * GUC')]]},
    's2-sira': {c: ['Boyu, farklar daha ortada yokken hesapladın. O satırı farkların altına taşı.'], i: [['@0', 'isaret', '$yer']]},
    's2-yonsuz': {c: ['Farkları sildin, herkes aynı köşeye uçuyor. Yön farklardan gelir, onları boya böl.'], i: [['@0', 'isaret', '$yer']]},
    's2-carp': {c: ['Çarpınca ok daha da uzadı. Boyuna böl, bir blok kalsın.'], i: [['@0', 'isaret', '$yer']]},
    's2-parantez': {c: ['Gücü de böldün. Boya böl, ama güçle çarp.'], i: [['@0', 'isaret', '$yer']]},
    's2-kare': {c: ['Kareleri unuttun. Her farkı kendisiyle çarp, sonra topla.'], i: [['@0', 'isaret', '$yer']]},
    's2-karekok': {c: ['Bu, boyun karesi oldu. Karekökünü al ki gerçek boy çıksın.'], i: [['@0', 'isaret', '$yer']]},
    's2-bos': {c: ['Boyu buldun, ama itişte kullanmadın. İki farkı da ona böl.'], i: [['@0', 'isaret', '$yer']]},
    's2-yarim': {c: ['Birini böldün, öteki hâlâ uzun. İkisini de boya böl.'], i: [['@0', 'isaret', '$yer']]},
    's2-tekfark': {c: ['Düz giderken doğru, çaprazda fazla. Boy iki farktan birlikte çıkar.'], i: [['@0', 'isaret', '$yer']]},
    's2-gucsuz': {c: ['Artık herkes eşit, ama güç kayboldu. Böldükten sonra güçle çarp.'], i: [['@0', 'isaret', '$yer'], ['@0:güçle', 'fare', '1:var GUC']]},
    's2-sifir': {c: ['Çok yaklaştın! Zombi tam üstündeyse boy sıfır çıkar. Sonuna veya bir ekle.'], i: [['@0', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Farkların altına bir kutu daha aç. Kareleri topla, karekökünü al, sonuna veya bir ekle.'], i: [['@0:altına', 'fare', '8:dz']]},
    's2-ipucu2': {c: ['Şimdi itiş satırı. Fark, bölü boy, çarpı güç. İkisi için de.'], i: [['@0:fark', 'fare', '10:dx'], ['@0:ikisi', 'fare', '10:dz']]},
    's2-goster': {gosteri: true, kod: B2, ortam: {...TOP, gorus: 1, varliklar: [['zombie', -0.9, 2.2], ['zombie', 2, 5.6]]}, c: [['Farkların altına okun boyunu ekliyorum. Sıfırsa bir say.', null, 0.2], ['İki farkı da boya bölüyorum.', null, 0.2], ['Çalıştırıyorum. Yakın da uzak da aynı gitti!', null, 0.2]],
      i: [['@0', 'kamera', BAK(0, 12), 0.6, BAK(0, 12)], ['@0:altına', 'degistir', 8, 'a.z;', `a.z,\n        boy = ${BOY};`], ['@1:iki', 'degistir', 11, 'dx * GUC', BX], ['@1:boya', 'degistir', 11, 'dz * GUC', BZ], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:uzak', 'fare', 'oyun']]},
    's3-dogru': {c: ['Tek fonksiyon, iki yetenek! Dünyayı sıfırla, eğil kutusuna bas, bir de öyle dene.'], i: [['@0', 'kutla', 'oyun'], ['@0:eğil', 'fare', 'panel:ayar/egil']]},
    's3-ayni': {c: ['Eğilsen de hep itiyor. Fonksiyonun içindeki sabit sayıların yerine, gelen gücü koy.'], i: [['@0:içindeki', 'fare', '9:1.2'], ['@0:içindeki', 'isaret', '9:' + MOT('dx / boy * 1.2', 'dz / boy * 1.2')]]},
    's3-cagri': {c: ['Fonksiyon üç bilgi bekliyor, sen iki tane verdin. Gücü de yanına ekle.'], i: [['@0', 'isaret', '$yer']]},
    's3-kendin': {c: ['Bu kez kendin de havalandın. Kendini ayıklayan soruyu geri koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-parantez': {c: ['Eğiliyor mu sorusunun sonuna parantez aç ve kapat. Onlarsız soru sorulmuş olmuyor.'], i: [['@0', 'isaret', '$yer']]},
    's3-ad': {c: ['Bu adda bir kutu yok. Fonksiyona gelen gücün adı, baştan sona küçük harf.'], i: [['@0', 'isaret', '$yer'], ['@0:fonksiyona', 'fare', '1:guc']]},
    's3-iki': {c: ['Sabit sayı hâlâ orada, iki güç birbiriyle çarpıldı. Yalnız gelen güç kalsın.'], i: [['@0', 'isaret', '$yer']]},
    's3-icerde': {c: ['Gücü güzel seçtin, ama fonksiyon ona bakmıyor. İçindeki sabit sayıların yerine gelen gücü yaz.'], i: [['@0:fonksiyon', 'isaret', '$yer']]},
    's3-karar': {c: ['Fonksiyon hazır. Şimdi gücü seç, eğiliyorsa eksi olan, değilse artı olan.'], i: [['@0:gücü', 'isaret', '$yer']]},
    's3-ters': {c: ['Tersi oldu, ayaktayken çekiyor. Soru işaretinden sonraki ilk sayı, evet cevabıdır.'], i: [['@0', 'isaret', '$yer']]},
    's3-arti': {c: ['Eğilince de itiyor. Çekmesi için güç eksi olmalı.'], i: [['@0', 'isaret', '$yer']]},
    's3-ipucu': {c: ['İtiş satırında sabit sayı iki yerde yazıyor. İkisinin yerine de gelen gücün adını koy.'], i: [['@0:sabit', 'fare', '9:1.2'], ['@0:gücün', 'fare', '1:guc']]},
    's3-ipucu2': {c: ['Fısıltı örneği gibi. Eğiliyor mu, soru işareti, eksili sayı, iki nokta, artılı sayı.'], i: [['@0:eğiliyor', 'fare', '16:guc']]},
    's3-goster': {gosteri: true, kod: B3, ortam: {...EGIL, gorus: 1, varliklar: [['zombie', 4.2, 4], ['skeleton', -3.2, 3.8], ['creeper', 1.6, 5.6]]}, c: [['Sabit sayıların yerine gelen gücü koyuyorum.', null, 0.2], ['Gücü de soruyla seçiyorum. Eğiliyorsa eksi, değilse artı.', null, 0.2], ['Eğilip çalıştırıyorum, çekti. Kalkıp çalıştırıyorum, itti!', null, 0.2]],
      i: [['@0', 'kamera', BAK(0, 14), 0.6, BAK(0, 14)], ['@0:sabit', 'degistir', 9, 'dx / boy * 1.2', GX], ['@0:gelen', 'degistir', 9, 'dz / boy * 1.2', GZ], ['@1:soruyla', 'degistir', 16, '1.2;', SEC + ';'], ['@2:eğilip', 'panelbas', 'ayar/egil'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:kalkıp', 'panelbas', 'ayar/egil'], ['@2:çalıştırıyorum#2', 'tikla', 'calistir'], ['@2:itti', 'fare', 'oyun']]},
  },
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-kutu', S1('hedef.x - p.x', 'hedef.z - p.z')], ['s1-mutlak', S1('Math.abs(b.x - a.x)', 'Math.abs(b.z - a.z)')], ['s1-eksen', S1('b.z - a.z', 'b.x - a.x')], ['s1-cift', S1('b.x - a.x', 'b.z - a.z', MOT('-dx * 0.3', '-dz * 0.3'))],
      ['s1-yarimz', S1('b.x - a.x', 'a.z - b.z')], ['s1-yarimx', S1('a.x - b.x', 'b.z - a.z')], ['s1-dogru', S1('a.x - b.x', 'a.z - b.z', MOT('-dx * 0.3', '-dz * 0.3'))],
    ],
    2: [
      ['s2-ayni', B2], ['math', S2('sqrt(dx * dx + dz * dz) || 1', BX, BZ)], ['s2-sira', S2(BOY, BX, BZ, {once: 1})], ['s2-yonsuz', S2(null, 'GUC', 'GUC')], ['s2-carp', S2(BOY, 'dx * boy * GUC', 'dz * boy * GUC')], ['s2-parantez', S2(BOY, 'dx / boy / GUC', 'dz / boy / GUC')],
      ['s2-kare', S2('Math.sqrt(dx + dz) || 1', BX, BZ)], ['s2-karekok', S2('(dx * dx + dz * dz) || 1', BX, BZ)], ['s2-bos', S2(BOY, 'dx * GUC', 'dz * GUC')], ['s2-yarim', S2(BOY, BX, 'dz * GUC')], ['s2-tekfark', S2('Math.abs(dx) || 1', BX, BZ)], ['s2-gucsuz', S2(BOY, 'dx / boy', 'dz / boy')], ['s2-sifir', S2(KOK, BX, BZ)],
      ['s2-dogru', S2(BOY, 'GUC * dx / boy', 'GUC * dz / boy')],
    ],
    3: [
      ['s3-ayni', B3], ['s3-cagri', S3(GX, GZ, SEC, 'savur(p, liste[i]);')], ['s3-kendin', S3(GX, GZ, SEC, undefined, '')], ['s3-parantez', S3(GX, GZ, 'p.isSneaking ? -0.8 : 1.2')], ['s3-iki', S3('dx / boy * 1.2 * guc', 'dz / boy * 1.2 * guc', SEC)], ['s3-icerde', S3('dx / boy * 1.2', 'dz / boy * 1.2', SEC)],
      ['s3-karar', S3(GX, GZ, '1.2')], ['s3-ters', S3(GX, GZ, 'p.isSneaking() ? 1.2 : -0.8')], ['s3-arti', S3(GX, GZ, 'p.isSneaking() ? 0.8 : 1.2')], ['s3-ad', S3(GX.replace('guc', 'GUC'), GZ.replace('guc', 'GUC'), SEC)], ['s3-dogru', C3.map((x) => x.replace(SEC, '1.2')).flatMap((x) => (x.includes('var liste') ? ['    if (p.isSneaking()) guc = -0.8;', '', x] : [x]))],
    ],
  },
});
