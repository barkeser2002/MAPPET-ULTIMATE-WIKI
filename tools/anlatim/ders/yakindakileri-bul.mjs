// 31. ders: çevredeki varlıklar, süzmek, en yakını bulmak. Biçim: ../OKU.md
import {GIRIS, OZET, UCLU, ders} from './sahne/arac.mjs';
const ic = (l, n = 1) => l.map((x) => (x ? '    '.repeat(n) + x : x)), MAIN = (...s) => ['function main(c)', '{', ...ic(s), '}'];
const DON = 'for (var i = 0; i < liste.length; i++)', AD = `${DON} p.send("- " + liste[i].getName());`;
/** Süzgeçli dört satır: sonunda süzgeç olan ilk satır, sonra gövde */
const SUZ = (bas, ...l) => [`${bas}.filter(function (v)`, '{', ...ic(l), '});'];
// 1. adım: kendini ayıkla
const AL1 = 'return Java.from(w.getEntities(pos.x, pos.y, pos.z, r))', S1 = (...l) => ['function cevre(w, p, r)', '{', '    var pos = p.getPosition();', '', ...ic(l), '}', '', ...MAIN('var p = c.getSubject(),', '    liste = cevre(c.getWorld(), p, 5);', '', 'p.send("§eÇevrende " + liste.length + " varlık var.");', '', AD)];
const B1 = S1(AL1 + ';'), F1 = (...l) => S1(...SUZ(AL1, ...l)), C1 = F1('return !v.isSame(p);');
// 2. adım: yalnız oyuncular
const HEPSI = (r = 5) => ['var p = c.getSubject(),', '    pos = p.getPosition(),', `    liste = Java.from(c.getWorld().getEntities(pos.x, pos.y, pos.z, ${r}));`], CAN = 'v.setHp(v.getHp() + 6);', YAZ = 'v.send("§aİyileştin!");', DONGU = (...l) => [DON, '{', '    var v = liste[i];', '', ...ic(l), '}'];
const S2 = (...l) => MAIN(...HEPSI(), '', ...DONGU(...l)), B2 = S2(CAN, YAZ), ATLA = 'if (!v.isPlayer()) continue;', C2 = S2(ATLA, '', CAN, YAZ);
// 3. adım: en yakın
const S3 = (govde, az = 'enAz = 0;', son = 'return secilen;') => ['function uzaklik(a, b)', '{', '    var dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;', '', '    return dx * dx + dy * dy + dz * dz;', '}', '',
  'function enYakin(liste, pos)', '{', '    var secilen = null,', '        ' + az, '', '    ' + DON, '    {', '        var u = uzaklik(pos, liste[i].getPosition());', '', ...ic(govde, 2), '    }', '', '    ' + son, '}', '',
  ...MAIN('var p = c.getSubject(),', '    pos = p.getPosition();', '', ...SUZ('var zombiler = Java.from(c.getWorld().getEntities(pos.x, pos.y, pos.z, 10))', 'return v.getEntityId() === "minecraft:zombie";'), '', 'var hedef = enYakin(zombiler, pos);', '', 'if (!hedef)', '{', '    p.send("§7Yakında zombi yok.");', '    return;', '}', '', 'hedef.setBurning(5);')];
const SEC = 'secilen = liste[i];', AZ = 'enAz = u;', EGER = (s, ...l) => [`if (${s})`, '{', ...ic(l.length ? l : [SEC, AZ]), '}'], SART = 'secilen === null || u < enAz', B3 = S3([SEC]), C3 = S3(EGER(SART));
// Gösterilerin kendi örnekleri: kim var, yalnız inekler, zıplat, en ucuz
const KIM = MAIN(...HEPSI(), '', AD), ZIPLA = MAIN(...HEPSI(), '', ...DONGU('v.setMotion(0, 0.6, 0);')), UCUZ = MAIN('var fiyatlar = [8, 5, 6, 3, 7],', '    enAz = null;', '', 'for (var i = 0; i < fiyatlar.length; i++)', '{', '    enAz = fiyatlar[i];', '}', '', 'c.getSubject().send("En ucuz: " + enAz);');
const BAK = (yon, egim, x = 0.5, z = 0.5) => ({x, z, yon, egim}), CEVRE = {varliklar: [['zombie', 2.4, 4.4], ['cow', -1.6, 4], ['sheep', 0.6, 10]]};
const TAKIM = {oyuncular: [{ad: 'Ece', can: 5, x: 2, z: 4.3, yaw: 170}, {ad: 'Kaan', can: 12, x: -1.3, z: 4.3, yaw: -170}], varliklar: [['zombie', 0.4, 5.2]]};
const DEGNEK = {tetik: 'sagtik', elde: 'blaze_rod'}, ELMA = {tetik: 'sagtik', elde: 'golden_apple', kontrol: ['can']};
// ---- Tahta: yukarıdan bakılan çember. Kuzey yukarıda ----
const TEMIZ = [], CEMBER = []; for (let x = -9; x <= 9; x++) for (let z = -8; z <= 8; z++) { for (let y = 64; y < 67; y++) TEMIZ.push(['air', x, y, z]); if (Math.abs(Math.hypot(x, z) - 5) < 0.5) CEMBER.push(['wool', x, 63, z, 14]); }
CEMBER.sort((a, b) => Math.atan2(a[1], a[3]) - Math.atan2(b[1], b[3]));
const PARCA = (an, n = 8) => Array.from({length: n}, (_, i) => [`${an}+${i * 3}`, CEMBER.filter((_, k) => Math.floor(k * n / CEMBER.length) === i)]);
const SEN = {tur: 'player', ad: 'Sen', x: 0.5, z: 0.5, yon: 0}, USTTEN = (canlilar, ek, o = {}) => ({t: 'oyun', x: 80, y: 100, w: 790, h: 720, ad: 'Yukarıdan', bak: [[0, 0.5, 6.2, 180, 60, 8.6]], canlilar: [SEN, ...canlilar], ek: [[0, TEMIZ], ...ek], ...o});
const ECE = {tur: 'player', ad: 'Ece', x: 1.7, z: 6.6, yon: 170}, KAAN = {tur: 'player', ad: 'Kaan', x: -1.3, z: 6.4, yon: 190}, ZOMBI = {tur: 'zombie', x: 0.3, z: 8, yon: 180}, ON = [[0, 0.3, 2.4, 0, 6]];
const KUTU = (x, y, boy, ad, r, deger, o = {}) => ({t: 'kutu', x, y, boy, ad, r, gir: 4, deger, ...o});

export default ders({
  slug: 'yakindakileri-bul', no: 31, seviye: 'orta', baslik: 'Yakındakileri bul',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: C3, ortam: {...DEGNEK, varliklar: [['zombie', 4, 7.5], ['cow', -1.4, 4], ['zombie', 1.6, 5], ['zombie', -4, 8]]}, duzen: 'oyun', on: 0.9, art: 1, c: [
      'Karşımda üç zombi, bir de zavallı bir inek var. Elimdeki değnek kime gideceğini kendisi bulacak.',
      ['Sağ tıklıyorum. En yakın zombi alev aldı! İneğe dokunmadı bile.', null, 0.2],
    ], i: [['@0', 'kamera', BAK(0, 6, 0.5, -1.4), 3, BAK(10, 6, 1.6, -0.6)], ['@0:değnek', 'fare', 'hotbar'], ['@1:sağ', 'tikla', 'tetik'], ['@1:sağ', 'olay', {tur: 'sagtik'}], ['@1:alev', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 2, kod: C2, ortam: {...ELMA, can: 9, ...TAKIM}, duzen: 'esit', art: 1, c: [
      ['Bu da grup şifası. Yanımdaki oyuncular ve ben iyileştik, zombi avucunu yaladı.', null, 0.2],
    ], i: [['@0', 'kamera', BAK(0, 8, 0.4, -0.6), 0.8], ['@0:grup', 'tikla', 'calistir'], ['@0:ben', 'fare', 'sohbet'], ['@0:zombi', 'fare', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: KIM, ortam: CEVRE, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Alan hasarı, grup şifası, hedefe kilitlenme. Hepsi aynı soruyla başlar. Çevremde kim var?',
      'Bugün çevrendekileri listeleyecek, içinden kendini ayıklayacaksın.',
      'Sonra yalnız istediklerini seçecek, en sonda da en yakını bulacaksın.',
    ], perde: {gorsel: GIRIS(31, 'Orta', 'Yakındakileri bul', [['Çevremde kim var?', '@1:çevrendekileri'], ['Kendini ayıklamak', '@1:kendini'], ['İstediklerini seçmek', '@2:istediklerini'], ['En yakını bulmak', '@2:yakını']])}},
    {ad: 'cember', bolum: 'Çevremde kim var?', gosteri: true, adim: 1, kod: KIM, ortam: CEVRE, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Bir emir var, çevrene görünmez bir çember çizer. Ona ortasını ve yarıçapını söylersin.',
      'Çemberin içinde ne varsa listeye girer. Zombi, inek, yerdeki eşyalar. Bir de sen!',
      'Dışarıda kalan domuz ise listede yok.',
    ], perde: {gorsel: [
      USTTEN([{tur: 'zombie', ad: 'Zombi', x: 3.2, z: 1.8, yon: 90}, {tur: 'cow', ad: 'İnek', x: -2.2, z: 2.6, yon: 30}, {tur: 'pig', ad: 'Domuz', x: -6.4, z: 0, yol: [[0, -6.6, -2], [300, -6.1, 1], [600, -6.6, -2]]}], PARCA('@0:çember')),
      {t: 'kagit', x: 1010, y: 170, w: 780, baslik: 'Liste', gir: 4, isler: [['Zombi', '@1:zombi'], ['İnek', '@1:inek'], ['Yerdeki eşyalar', '@1:yerdeki'], ['Sen', '@1:sen']]},
      {t: 'buyuk', x: 80, w: 790, y: 850, yazi: 'yarıçap 5 blok', punto: 76, r: 'pembe', an: '@0:yarıçapını'},
    ]}},
    {ad: 'kim', bolum: 'Listeyi yazdır', gosteri: true, adim: 1, kod: KIM, ortam: CEVRE, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bu satır çemberi çizip listeyi alıyor. Sondaki sayı yarıçap, yani beş blok.',
      ['Çalıştırıyorum. Üç isim geldi. Biri de benim!', null, 0.2],
      ['Yarıçapı büyütüyorum. Bak, arkadaki koyun da listeye girdi.', null, 0.2],
    ], i: [['@0:çemberi', 'fare', '5:getEntities'], ['@0:sondaki', 'fare', '5:5)'], ['@0:sondaki', 'etiket', '5:5)', 'yarıçap', 'pembe', '@1'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:isim', 'fare', 'sohbet'], ['@2:yarıçapı', 'degistir', 5, '5)', '12)'], ['@2:büyütüyorum', 'tikla', 'calistir'], ['@2:arkadaki', 'fare', 'oyun'], ['@2:listeye', 'fare', 'sohbet']]},
    {ad: 'aynimi', bolum: 'Bu ben miyim?', gosteri: true, adim: 1, kod: C1, ortam: CEVRE, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Listeden kendini çıkarmak için her birine soracağız. Bu ben miyim?',
      'Burada üç eşittir işe yaramaz. Mappet aynı kişiyi her seferinde yeni bir kutuya koyar, kutular eşit çıkmaz.',
      'O yüzden kutulara değil, içindeki kişiye bakan emri kullanıyoruz. Başındaki ünlem de değil demek.',
    ], perde: {gorsel: [
      KUTU(300, 170, 330, 'p', 'mavi', [[8, 'oyuncu']], {not: 'sen'}), KUTU(790, 170, 330, 'v', 'turuncu', [['@0:her', 'oyuncu']], {not: 'listeden gelen'}),
      {t: 'buyuk', x: 1180, w: 660, y: 250, yazi: 'v === p', punto: 96, kod: true, r: 'pembe', an: '@1:üç', son: '@2', alt: 'kutular farklı', altAn: '@1:kutular'},
      {t: 'buyuk', x: 1180, w: 660, y: 250, yazi: 'v.isSame(p)', punto: 90, kod: true, r: 'yesil', an: '@2:içindeki', alt: 'kişi aynı', altAn: '@2:kişiye'},
      {t: 'parcali', x: 330, y: 830, w: 1260, punto: 76, gir: '@2:ünlem-6', goster: '@2:ünlem-6', parcalar: [['!', 'değil', '@2:ünlem', 'pembe', 'ust'], ['v.isSame(p)', 'bu ben miyim?', '@2:ünlem+12', 'yesil', 'ust']]},
    ]}},
    {ad: 'inek', bolum: 'Süzgeç tak', gosteri: true, adim: 1, kod: KIM, ortam: {varliklar: [['zombie', 2.4, 4.4], ['cow', -1.6, 4], ['cow', 0.6, 5]]}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Süzgeci biliyorsun. Listenin sonuna takıyorum, her varlık için bir soru soracak.', null, 0.1],
      ['Bu bir inek mi? Evet diyenler kalır, ötekiler düşer.', null, 0.2],
      ['Çalıştırıyorum. Listede yalnız inekler var.', null, 0.2],
    ], i: [['@0:sonuna', 'degistir', 5, '5));', '5)).filter(function (v)\n    {'], ['@1:bu', 'ekle', 6, '        return v.getEntityId() === "minecraft:cow";\n    });'], ['@1:düşer', 'fare', '1:function'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:listede', 'fare', 'sohbet']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu fonksiyon çevrendekileri veriyor, ama seni de sayıyor.',
      'Listenin sonuna bir süzgeç tak. Ben değilsem kalsın.',
    ], i: [['@0', 'kamera', BAK(180, 10, 0.5, 5.2), 1.2], ['@0:seni', 'fare', '5:getEntities'], ['@1:sonuna', 'fare', '5:return'], ['@1:sonuna', 'isaret', '5:' + AL1 + ';'], ['@1:ben', 'fare', 'metin']]},
    {ad: 'kalip', bolum: 'Al, süz, yap', gosteri: true, adim: 2, kod: C2, ortam: ELMA, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Kalıp hep aynı. Al, süz, her birine yap. İşe göre yalnız ortadaki soru değişir.',
      'Alan hasarında kendini çıkarırsın, yoksa kendini de vurursun!',
      'Şifada ise kendini istersin, zombiyi istemezsin. O zaman soru şu olur, bu bir oyuncu mu?',
    ], perde: {gorsel: [
      ...UCLU([['Al', '1. Al', '@0:al', {bak: ON, canlilar: [ECE, KAAN, ZOMBI]}], ['Süz', '2. Süz', '@0:süz', {bak: ON, canlilar: [ECE, KAAN, {...ZOMBI, bit: '@2:istemezsin'}]}], ['Her birine yap', '3. Yap', '@0:her', {bak: ON, canlilar: [ECE, KAAN], parcacik: Array.from({length: 10}, (_, k) => ['@2:şifada+' + k * 24, 'heart', k % 2 ? 1.7 : -1.3, 65.8, 6.4, 5, 0.35, 0.02])}]]),
      {t: 'buyuk', x: 680, w: 560, y: 810, yazi: 'soru burada', r: 'sari', punto: 56, an: '@0:ortadaki'},
    ]}},
    {ad: 'zipla', gosteri: true, adim: 2, kod: ZIPLA, ortam: {...ELMA, gorus: 1, pitch: 10, varliklar: [['cow', -2, 4.4], ['pig', 1.4, 6.5], ['chicken', 2.8, 4]]}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Bir örnek. Bu döngü çevredeki herkesi zıplatıyor. Hop, ben de zıpladım!', null, 0.1],
      ['Ben yerde kalayım. Oyuncuysa atla diyorum, tek satır.', null, 0.2],
      ['Bir daha. Bu kez yalnız hayvanlar!', null, 0.2],
    ], i: [['@0', 'kamera', BAK(0, 10), 0.6], ['@0:zıplatıyor', 'fare', '11:v.setMotion'], ['@0:herkesi', 'tikla', 'calistir'], ['@0:ben', 'fare', 'oyun'], ['@1:oyuncuysa', 'ekle', 10, '        if (v.isPlayer()) continue;\n'], ['@2:bir', 'tikla', 'calistir'], ['@2:yalnız', 'kutla', 'oyun']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Yakındaki bütün oyuncular altı can kazansın, sen de dahil.',
      'Şu an zombi de iyileşiyor. Üstelik ona mesaj atılamadığı için hata çıkıyor. Döngüde onu atla.',
    ], i: [['@0:altı', 'fare', '11:v.setHp'], ['@1:zombi', 'fare', 'oyun'], ['@1:mesaj', 'fare', '12:v.send'], ['@1:döngüde', 'fare', '9:var v'], ['@1:döngüde', 'isaret', '9:var v = liste[i];']]},
    {ad: 'dokun', bolum: 'Küçük bir soru', gosteri: true, adim: 2, kod: C2, ortam: ELMA, duzen: 'kod', c: ['Küçük bir soru. Şifa daha uzağa yetişsin istesen, hangi satırdaki sayıyı büyütürdün? Üstüne dokun.'], i: [['@0', 'fare', '1:function']],
      dokun: {dogru: ['5:liste = Java.from', '5:liste = Java.from(c.getWorld().getEntities(pos.x, pos.y, pos.z, 5));'], yakin: ['4:pos = p.getPosition(),', '13:' + CAN], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'pazar', bolum: 'En küçüğü bulmak', gosteri: true, adim: 3, kod: UCUZ, ortam: {...DEGNEK, ...CEVRE}, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'En yakını nasıl buluruz? Pazarda en ucuz domatesi arar gibi.',
      'İlk tezgâh sekiz lira. Aklında tut. İkincisi beş, daha ucuz, aklındakini değiştir.',
      'Üçüncüsü altı, pahalı, boş ver. Dördüncüsü üç, yine değiştir. Sonunda aklında kalan en ucuzudur.',
    ], perde: {gorsel: [
      ...[['8', '@1:ilk', '1. tezgâh'], ['5', '@1:ikincisi', '2. tezgâh'], ['6', '@2:üçüncüsü', '3. tezgâh'], ['3', '@2:dördüncüsü', '4. tezgâh']].map(([v, an, ad], n) => KUTU(130 + n * 430, 130, 340, ad, 'turuncu', [[an, v]], {gir: 4 + n * 3})),
      KUTU(770, 560, 380, 'aklında', 'yesil', [['@1:tut', '8'], ['@1:değiştir', '5'], ['@2:değiştir', '3']], {gir: 14}),
      {t: 'etiket', x: 390, y: 760, yer: 'sol', uzak: 10, yazi: 'pahalı, boş ver', r: 'pembe', punto: 54, an: '@2:pahalı', son: '@2:dördüncüsü'}, {t: 'buyuk', x: 1230, w: 620, y: 660, yazi: 'En ucuzu bu!', punto: 84, r: 'yesil', an: '@2:kalan'},
    ]}},
    {ad: 'ucuz', gosteri: true, adim: 3, kod: UCUZ, ortam: {...DEGNEK, ...CEVRE}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Aynısını kodla yapalım. Beş fiyat var, en ucuzu üç. Ama bu döngü yedi diyor!', null, 0.1],
      ['Çünkü hiç sormadan değiştiriyor, sonuncusu kalıyor. Şimdi soruyorum. Aklımda bir şey yoksa ya da bu daha ucuzsa.', null, 0.2],
      ['Bir daha. Üç!', null, 0.2],
    ], i: [['@0:beş', 'fare', '3:[8'], ['@0:en', 'tikla', 'calistir'], ['@0:yedi', 'fare', 'sohbet'], ['@1:hiç', 'fare', '8:enAz'], ['@1:şimdi', 'arasina', 8, 'enAz = ', 'if (enAz === null || fiyatlar[i] < enAz) '], ['@2', 'fare', '1:function'], ['@2:bir', 'tikla', 'calistir'], ['@2:üç', 'kutla', 'sohbet']]},
    {ad: 'uzaklik', bolum: 'Uzaklığı ölçmek', gosteri: true, adim: 3, kod: C3, ortam: {...DEGNEK, ...CEVRE}, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Zombilerde fiyatın yerine uzaklık var. Onu ölçen fonksiyon hazır, üç farkın karelerini topluyor.',
      'Gerçek uzaklık için karekök gerekirdi. Ama biz sıralamaya bakıyoruz, o hiç değişmez. Hangisi küçükse o yakın.',
    ], perde: {gorsel: [
      USTTEN([{tur: 'zombie', ad: 'A', x: 4.5, z: 0.5, yon: 90}, {tur: 'zombie', ad: 'B', x: -1.5, z: 0.5, yon: 270}, {tur: 'zombie', ad: 'C', x: 0.5, z: -4.5, yon: 0}], [['@0:uzaklık', [...[1, 2, 3].map((x) => ['gold_block', x, 63, 0]), ['emerald_block', -1, 63, 0], ...[1, 2, 3, 4].map((z) => ['lapis_block', 0, 63, -z])]]]),
      ...[['A', '4', '16', 'sari'], ['B', '2', '4', 'yesil'], ['C', '5', '25', 'mavi']].map(([ad, u, k, r], n) => KUTU(980 + n * 300, 260, 250, ad, r, [['@0:ölçen+' + n * 5, k]], {gir: 4 + n * 3, not: `gerçeği ${u}`})),
      {t: 'buyuk', x: 80, w: 790, y: 850, yazi: 'En yakını: B', punto: 84, r: 'yesil', an: '@1:hangisi'}, {t: 'buyuk', x: 950, w: 900, y: 700, yazi: 'Sıralama aynı', punto: 84, r: 'sari', an: '@1:sıralamaya'},
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Bu döngü hep sonuncu zombiyi seçiyor, uzaktaki yanıyor.',
      'Henüz kimse seçilmediyse, ya da bu daha yakınsa seç. O zaman iki kutu birden değişsin, seçilen ve en az.',
    ], i: [['@0:sonuncu', 'fare', '17:secilen'], ['@0:sonuncu', 'isaret', '17:' + SEC], ['@0:yanıyor', 'fare', 'oyun'], ['@1:henüz', 'fare', '10:secilen'], ['@1:en', 'fare', '11:enAz']]},
    {ad: 'uyari', bolum: 'Sunucuyu yorma', gosteri: true, adim: 3, kod: C3, ortam: {...DEGNEK, ...CEVRE}, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Bir uyarı. Bu emir her çağrıldığında çevreyi baştan tarar.',
      ['Tıklayınca bir kez sorarsan sorun olmaz. Ama her tick, on oyuncu için sorarsan saniyede iki yüz tarama eder.', 'Tıklayınca bir kez sorarsan sorun olmaz. Ama her tik, on oyuncu için sorarsan saniyede iki yüz tarama eder.'],
      'Yarıçapı da küçük tut. Elliyi geçerse liste zaten boş gelir.',
    ], perde: {gorsel: [
      USTTEN([{tur: 'zombie', x: 3.2, z: 1.8, yon: 90}, {tur: 'cow', x: -2.2, z: 2.6, yon: 30}], PARCA('@0:çevreyi')),
      KUTU(1160, 190, 420, 'tarama', 'yesil', [['@0:baştan', '1'], ['@1:iki', '200']], {not: 'saniyede'}),
      {t: 'buyuk', x: 80, w: 790, y: 850, yazi: 'Yarıçap en çok 50', punto: 84, r: 'pembe', an: '@2:elliyi'},
    ]}},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: {...DEGNEK, ...CEVRE}, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Kalıp üç adım. Al, süz, her birine yap.',
      'Kendini ayıklarken üç eşittir değil, aynı kişi mi diye soran emir.',
      'En yakını bulmak için de en iyiyi aklında tut, daha iyisini görünce değiştir.',
    ], perde: {gorsel: OZET([['Al, süz, her birine yap.', '@0:al'], ['Kendini ayıkla: !v.isSame(p)', '@1'], ['En iyiyi aklında tut.', '@2:en#2']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık çevrende kim varsa bulabiliyorsun. Eline sağlık! Sıradaki derste, çevrendeki herkesi senden uzağa savuran bir şok dalgası yazacağız.'], i: [['@0', 'kamera', BAK(-60, 8, -1.6, -1.2), 1.4], ['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-ayni'},
      durum: [
        {kod: '\\bv\\s*!==?\\s*p\\b|\\bp\\s*!==?\\s*v\\b', ad: 's1-esit', yer: '~!='}, {hata: null, kod: 'isSame\\(\\s*\\)', ad: 's1-kimle', yer: '~isSame'}, {kod: '[;{]\\s*\\w+\\.filter\\(', ad: 's1-bosa', yer: '~.filter'}, {neden: 'Yandaki oyuncu', kod: 'isPlayer', ad: 's1-oyuncu', yer: '~isPlayer'},
        {kod: 'return\\s+v\\.isSame', ad: 's1-ters', yer: '~v.isSame'}, {kod: '\\.filter\\([\\s\\S]*isSame', yok: 'return\\s*\\(?\\s*!', ad: 's1-donus', yer: '~isSame'}, {neden: 'listede 0 varlık', kod: 'filter', ad: 's1-donus', yer: '~filter'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-ayni'},
      durum: [
        {hata: null, kod: 'isPlayer(?!\\s*\\()', ad: 's2-parantez', yer: '~isPlayer'}, {hata: null, kod: 'isSame', ad: 's2-kendin', yer: '~isSame'}, {hata: null, kod: 'isLivingBase', ad: 's2-canli', yer: '~isLivingBase'}, {hata: null, kod: 'if\\s*\\(\\s*v\\.isPlayer\\(\\)\\s*\\)\\s*\\{?\\s*continue', ad: 's2-ters', yer: '~isPlayer'},
        {hata: null, kod: 'setHp\\(\\s*6\\s*\\)', ad: 's2-sabit', yer: '~setHp'}, {hata: null, kod: '\\bp\\.setHp', ad: 's2-yalniz', yer: '~p.setHp'}, {neden: '30 blok', ad: 's2-uzak', yer: '~getEntities'}, {hata: null, neden: 'Zombinin canı', kod: 'isPlayer', ad: 's2-yarim', yer: '~setHp'}, {hata: true, neden: 'send', yok: 'isPlayer', ad: 's2-ayni', yer: '~v.send'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-ayni'},
      durum: [
        {hata: null, kod: 'secilen\\s*=\\s*null\\s*(\\|\\||\\))', ad: 's3-esittir', yer: '~if', yazi: 'Karşılaştırma üç eşittirle: secilen === null'}, {hata: null, kod: 'return\\s+enAz', ad: 's3-donus', yer: '~return enAz'}, {hata: null, kod: 'enAz\\s*=\\s*liste', ad: 's3-karisik', yer: '~enAz = liste'}, {kod: 'null\\s*&&', ad: 's3-ve', yer: '~&&'},
        {kod: 'u\\s*>=?\\s*enAz|enAz\\s*<=?\\s*u', ad: 's3-ters', yer: '~if'}, {kod: 'if\\s*\\([^\\n]*enAz', yok: 'enAz\\s*=\\s*u', ad: 's3-guncelle', yer: '~secilen = liste'}, {neden: 'hiçbiri', kod: 'u\\s*<=?\\s*enAz', ad: 's3-hic', yer: '~if'}, {neden: 'Boş listede', ad: 's3-bos', yer: '~var secilen'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Bu satır çemberi çiziyor, sondaki sayı da yarıçapı.'], i: [['@0:sondaki', 'fare', '5:5)']]},
    'dokun-yakin': {c: ['Yakın, ama o satır uzaklığı bilmiyor. Çemberi çizen satırı ara.'], i: [['@0:çemberi', 'fare', '5:liste']]},
    'dokun-uzak': {c: ['Orası değil. Yarıçap hangi emre veriliyordu?'], i: [['@0:yarıçap', 'fare', '5:liste']]},
    's1-dogru': {c: ['Artık listede sen yoksun! Yandaki başka bir oyuncu ise hâlâ sayılır.'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ayni': {c: ['Listede hâlâ sen de varsın. Sonuna bir süzgeç tak, her varlığa ben miyim diye sorsun.'], i: [['@0:listede', 'fare', 'sohbet'], ['@0:sonuna', 'fare', '5:return'], ['@0:sonuna', 'isaret', '5:' + AL1 + ';']]},
    's1-esit': {c: ['Bu karşılaştırma hep farklı çıkar, çünkü kutular farklı. Aynı kişi mi diye soran emri kullan.'], i: [['@0', 'isaret', '$yer'], ['@0:aynı', 'fare', 'metin']]},
    's1-kimle': {c: ['Kiminle karşılaştıracağını yazmamışsın. Parantezin içine oyuncunun kutusunu koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-bosa': {c: ['Süzgeç eski listeyi değiştirmez, yeni bir liste verir. Geri verdiğin o yeni liste olsun.'], i: [['@0', 'isaret', '$yer']]},
    's1-oyuncu': {c: ['Bütün oyuncuları çıkardın, yanındaki arkadaşın da gitti. Yalnız kendini sor.'], i: [['@0', 'isaret', '$yer']]},
    's1-ters': {c: ['Şu an yalnız sen kaldın. Tersini istiyoruz, başına bir ünlem koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-donus': {c: ['Süzgecin sorusu cevap vermiyor, o yüzden kimse kalmadı. Cevabı geri veren sözcüğü başına yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-ipucu': {c: ['İnek örneğindeki süzgecin aynısı. Bu kez soru, ben değil miyim olacak.'], i: [['@0:süzgecin', 'fare', '5:return'], ['@0:soru', 'fare', 'metin']]},
    's1-ipucu2': {c: ['Ünlem, varlık, nokta, aynı mı emri. Parantezin içinde de oyuncunun kutusu.'], i: [['@0:ünlem', 'fare', 'metin']]},
    's1-goster': {gosteri: true, kod: B1, ortam: {varliklar: [['zombie', 2.4, 4.4], ['cow', -1.6, 4], ['zombie', 0.8, 4.8]]}, c: [['Listenin sonuna bir süzgeç takıyorum.', null, 0.2], ['Ben değilsem kalsın.', null, 0.2], ['Çalıştırıyorum. Üç yaratık var, ben yokum.', null, 0.3]],
      i: [['@0:sonuna', 'degistir', 5, 'r));', 'r)).filter(function (v)\n    {'], ['@1:ben', 'ekle', 6, '        return !v.isSame(p);\n    });'], ['@1:kalsın', 'fare', '1:function'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:üç', 'fare', 'sohbet']]},
    's2-dogru': {c: ['Bütün oyuncular iyileşti, zombi avucunu yaladı! Hata da kayboldu.'], i: [['@0', 'kutla', 'oyun']]},
    's2-ayni': {c: ['Zombiye mesaj atılamaz, hata oradan geliyor. Döngüde, oyuncu değilse bu turu atla.'], i: [['@0:hata', 'fare', 'hata'], ['@0:döngüde', 'fare', '9:var v']]},
    's2-parantez': {c: ['Soruyu sormak için sonuna parantez aç ve kapat. Onlarsız soru sorulmuş olmuyor.'], i: [['@0', 'isaret', '$yer']]},
    's2-kendin': {c: ['Burada kendini ayıklama, sen de iyileşeceksin. Soru, bu bir oyuncu mu olsun.'], i: [['@0', 'isaret', '$yer']]},
    's2-canli': {c: ['Zombinin de canı var, o yüzden bu soru onu elemez. Oyuncu mu diye sor.'], i: [['@0', 'isaret', '$yer']]},
    's2-ters': {c: ['Tersi oldu, oyuncuları atladın. Başına ünlem koy, oyuncu değilse atlasın.'], i: [['@0', 'isaret', '$yer']]},
    's2-sabit': {c: ['Canı altı yaptın, altı eklemedin. Eski canını al, üstüne altı ekle.'], i: [['@0', 'isaret', '$yer']]},
    's2-yalniz': {c: ['Yalnız sen iyileştin. Döngüdeki her oyuncuya ver, listeden gelen kutuyu kullan.'], i: [['@0', 'isaret', '$yer']]},
    's2-uzak': {c: ['Çok uzaktaki oyuncu da iyileşti. Yarıçap beş blok kalsın.'], i: [['@0', 'isaret', '$yer']]},
    's2-yarim': {c: ['Mesaj yalnız oyunculara gidiyor, ama can zombiye de. Şart, can veren satırı da korusun.'], i: [['@0:mesaj', 'fare', 'oyun'], ['@0:şart', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Zıplatma örneğinde oyuncuları atlamıştık. Burada tersi lazım, oyuncu olmayanı atla.'], i: [['@0:oyuncu', 'fare', '9:var v'], ['@0:oyuncu', 'isaret', '9:var v = liste[i];']]},
    's2-ipucu2': {c: ['Varlığı kutuya aldığın satırın altına tek satır. Şart, ünlem, oyuncu mu sorusu, sonra atlama emri.'], i: [['@0:altına', 'fare', '10:']]},
    's2-goster': {gosteri: true, kod: B2, ortam: {...ELMA, can: 9, ...TAKIM}, c: [['Can vermeden önce soruyorum. Oyuncu değilse bu turu atla.', null, 0.2], ['Çalıştırıyorum. Canım doldu, zombi aynı kaldı.', null, 0.2]],
      i: [['@0', 'kamera', BAK(0, 8, 0.4, -0.6), 0.8], ['@0:vermeden', 'ekle', 10, `        ${ATLA}\n`], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:canım', 'fare', 'oyun']]},
    's3-dogru': {c: ['En yakındaki yandı! Hedefe kilitlenen her yetenek bu döngüyle çalışır.'], i: [['@0', 'kutla', 'oyun']]},
    's3-ayni': {c: ['Hâlâ sonuncu seçiliyor, çünkü döngü sormadan değiştiriyor. Seçen satırı bir şartın içine al.'], i: [['@0:seçen', 'fare', '17:secilen'], ['@0:seçen', 'isaret', '17:' + SEC]]},
    's3-esittir': {c: ['Tek eşittir kutuya bir şey koyar. Boş mu diye sormak için üç eşittir yaz.'], i: [['@0', 'isaret', '$yer']]},
    's3-donus': {c: ['Uzaklığı geri verdin. Bize zombinin kendisi lazım, seçileni ver.'], i: [['@0', 'isaret', '$yer']]},
    's3-karisik': {c: ['İki kutu karıştı. En az kutusuna varlık değil, uzaklık girer.'], i: [['@0', 'isaret', '$yer']]},
    's3-ve': {c: ['İkisi birden tutmuyor, o yüzden kimse seçilmedi. Birinin tutması yeter.'], i: [['@0', 'isaret', '$yer']]},
    's3-ters': {c: ['En uzaktakini seçtin. İşaret ters, daha küçük olan daha yakındır.'], i: [['@0', 'isaret', '$yer']]},
    's3-guncelle': {c: ['Seçilen değişiyor, ama en az kutusu hep sıfır. Yeni birini seçince onun uzaklığını da yaz.'], i: [['@0:yeni', 'isaret', '$yer']]},
    's3-hic': {c: ['Kimse seçilmedi. Kutu sıfırdan başlıyor, hiçbir uzaklık sıfırdan küçük değil. Henüz kimse yoksa da seç.'], i: [['@0', 'isaret', '$yer'], ['@0:kutu', 'fare', '11:enAz']]},
    's3-bos': {c: ['Seçim doğru, ama liste boşken cevap boş kalmalı. Seçilen kutusu başta boş dursun.'], i: [['@0', 'isaret', '$yer']]},
    's3-ipucu': {c: ['Pazardaki gibi. Aklında kimse yoksa, ya da bu daha yakınsa değiştir.'], i: [['@0:aklında', 'fare', '10:secilen'], ['@0:değiştir', 'fare', '17:secilen']]},
    's3-ipucu2': {c: ['Şartın içinde iki satır olacak. Seçilen bu varlık, en az da bu uzaklık.'], i: [['@0:seçilen', 'fare', '17:secilen'], ['@0:en', 'fare', '15:var u']]},
    's3-goster': {gosteri: true, kod: B3, ortam: {...DEGNEK, varliklar: [['zombie', 4, 7], ['cow', -1.4, 4], ['zombie', 1.6, 4.6], ['zombie', -4, 8]]}, c: [['Seçen satırın üstüne soruyu yazıyorum. Kimse yoksa ya da bu daha yakınsa.', null, 0.2], ['İçeride iki kutu birden değişiyor. Seçilen, ve onun uzaklığı.', null, 0.2], ['Çalıştırıyorum. En yakındaki yandı!', null, 0.2]],
      i: [['@0:soruyu', 'ekle', 16, `        if (${SART})\n        {`], ['@1:içeride', 'arasina', 19, 'secilen', '    '], ['@1:onun', 'ekle', 19, `            ${AZ}\n        }`], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:yakındaki', 'fare', 'oyun']]},
  },
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-esit', F1('return v !== p;')], ['s1-kimle', F1('return !v.isSame();')], ['s1-bosa', S1('var l = Java.from(w.getEntities(pos.x, pos.y, pos.z, r));', '', 'l.filter(function (v) { return !v.isSame(p); });', '', 'return l;')], ['s1-oyuncu', F1('return !v.isPlayer();')], ['s1-ters', F1('return v.isSame(p);')],
      ['s1-donus', F1('!v.isSame(p);')], ['harf', F1('return !v.issame(p);')], ['s1-dogru', C1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-parantez', S2('if (!v.isPlayer) continue;', '', CAN, YAZ)], ['s2-kendin', S2('if (!v.isSame(p)) continue;', '', CAN, YAZ)], ['s2-canli', S2('if (!v.isLivingBase()) continue;', '', CAN, YAZ)], ['s2-ters', S2('if (v.isPlayer()) continue;', '', CAN, YAZ)],
      ['s2-sabit', S2(ATLA, '', 'v.setHp(6);', YAZ)], ['s2-yalniz', S2(ATLA, '', 'p.setHp(p.getHp() + 6);', YAZ)], ['s2-uzak', C2.map((x) => x.replace(', 5));', ', 45));'))], ['s2-yarim', S2(CAN, 'if (v.isPlayer()) ' + YAZ)], ['s2-dogru', S2('if (v.isPlayer())', '{', '    ' + CAN, '    ' + YAZ, '}')],
    ],
    3: [
      ['s3-ayni', B3], ['s3-esittir', S3(EGER('secilen = null || u < enAz'))], ['s3-karisik', S3(EGER(SART, SEC, 'enAz = liste[i];'))], ['s3-ve', S3(EGER('secilen === null && u < enAz'))], ['s3-ters', S3(EGER('secilen === null || u > enAz'))],
      ['s3-guncelle', S3(EGER(SART, SEC))], ['s3-hic', S3(EGER('u < enAz'))], ['s3-bos', S3(EGER('u < enAz'), 'enAz = 99999;').map((x) => x.replace('secilen = null', 'secilen = liste[0]'))], ['s3-dogru', S3(EGER('u < enAz'), 'enAz = 99999;')],
    ],
  },
});
