// 35. ders: parçacıklarla çizgi, halka ve sarmal. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Bir fonksiyonun satırları */
const F = (bas, ...ic) => [`function ${bas}`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'], MAIN = (...s) => F('main(c)', ...s), IC = (l) => l.map((x) => (x ? '    ' + x : x));
/** Zamanlanmış iş: dört satırlık kalıp */
const Z = (t, ...s) => [`c.scheduleScript(${t}, function (c2)`, '{', ...IC(s), '});'];
const ALEV = 'var alev = mappet.getParticleType("flame");', FOR = (bas, ...ic) => [`for (${bas})`, '{', ...IC(ic), '}'];
// 1. adım: çizgi
const ORAN = (e) => `a.${e} + (b.${e} - a.${e}) * t`;
const C1 = (x, y, z, adim = 20) => [`var ADIM = ${adim};`, '', ...F('cizgi(w, a, b)', ALEV, '', ...FOR('var i = 0; i <= ADIM; i++', 'var t = i / ADIM;', '', `w.spawnParticles(alev, true, ${x}, ${y}, ${z}, 1, 0, 0, 0, 0);`)), '', ...MAIN('var pos = c.getSubject().getPosition();', '', 'cizgi(c.getWorld(), { x: pos.x - 3, y: pos.y + 1, z: pos.z + 2 }, { x: pos.x + 3, y: pos.y + 3, z: pos.z + 2 });')];
const UC1 = (f) => C1(...['x', 'y', 'z'].map(f)), B1 = UC1((e) => `a.${e}`), COZ1 = UC1(ORAN);
// 2. adım: halka
const TUR = 'Math.PI * 2 * i / NOKTA', COS = 'merkez.x + Math.cos(aci) * YARICAP', SIN = 'merkez.z + Math.sin(aci) * YARICAP';
const C2 = (aci, x, z, nokta = 36) => ['var YARICAP = 2,', `    NOKTA = ${nokta};`, '', ...F('halka(w, merkez)', ALEV, '', ...FOR('var i = 0; i < NOKTA; i++', `var aci = ${aci};`, '', `var x = ${x},`, `    z = ${z};`, '', 'w.spawnParticles(alev, true, x, merkez.y + 0.1, z, 1, 0, 0, 0, 0);')), '', ...MAIN('halka(c.getWorld(), c.getSubject().getPosition());')];
const B2 = C2('i', 'merkez.x', 'merkez.z'), COZ2 = C2(TUR, COS, SIN);
// 3. adım: yükselen sarmal
const KUR = (t = '0', cagri = 'sarmal(c2, merkez, i + 1);') => ['', ...Z(t, cagri)];
const C3 = (aci, y, son = [], sinir = 30) => [...F('sarmal(c, merkez, i)', `if (i >= ${sinir}) return;`, '', `var aci = ${aci},`, '    x = merkez.x + Math.cos(aci) * 1.2,', `    y = ${y},`, '    z = merkez.z + Math.sin(aci) * 1.2;', '', 'c.getWorld().spawnParticles(mappet.getParticleType("flame"), true, x, y, z, 2, 0, 0, 0, 0);', ...son), '', ...MAIN('sarmal(c, c.getSubject().getPosition(), 0);')];
const B3 = C3('0', 'merkez.y'), Y3 = 'merkez.y + i * 0.1', COZ3 = C3('i * 0.4', Y3, KUR());
// Gösterilerin kendi örnekleri: alev sütunu, taç, kıvılcım
const BAS = ['var w = c.getWorld(),', '    p = c.getSubject().getPosition(),', '    alev = mappet.getParticleType("flame");', ''], KOY = (...yer) => ['w.spawnParticles(alev, true,', `    ${yer.join(', ')}, 1, 0, 0, 0, 0);`];
const SUTUN = MAIN(...BAS, 'var alt = p.y, ust = p.y + 4;', '', ...FOR('var i = 0; i <= 20; i++', 'var t = i / 20,', '    y = alt;', '', ...KOY('p.x', 'y', 'p.z + 3')));
const TAC = MAIN(...BAS, ...FOR('var i = 0; i < 12; i++', 'var aci = Math.PI * 2 * i / 12,', '    x = p.x,', '    z = p.z;', '', ...KOY('x', 'p.y + 2.2', 'z')));
const KIVILCIM = [...F('ucur(c, yer, i)', 'if (i >= 25) return;', '', 'var y = yer.y,', '    alev = mappet.getParticleType("flame");', '', 'c.getWorld().spawnParticles(alev, true,', '    yer.x, y, yer.z + 3, 2, 0, 0, 0, 0);'), '', ...MAIN('ucur(c, c.getSubject().getPosition(), 0);')];
const AKSAM = {zaman: 12200, varliklar: [], gorus: 1}, CUBUK = {...AKSAM, tetik: 'sagtik', elde: 'blaze_rod'}, TIK = 'tetik/sagtik', YER = [['@0', 'isaret', '$yer']];
const KAM = (an, z, egim, yon = 0, sn = 1.4) => [an, 'kamera', {x: 0.5, z, yon, egim}, sn], TIKLAR = (z, n, ara = 24) => Array.from({length: n}, (_, i) => [`${z}+${i * ara}`, 'panelbas', TIK]);
// ---- Tahta: akşam, köy yolu, alevler. Bir alev bir saniyede söner, o yüzden yeniden yakılır ----
const ZA = (an, k) => (typeof an === 'number' ? an + k : k ? `${an}+${k}` : an), YUV = (n) => Math.round(n * 100) / 100;
/** l: [x, y, z] noktaları, kac: kaç kez yakılacağı, gec: noktalar arasındaki kare */
const YAK = (an, kac, l, gec = 0, n = 1, d = 0) => Array.from({length: kac}, (_, t) => l.map(([x, y, z], i) => [ZA(an, t * 20 + Math.round(i * gec)), 'flame', YUV(x), YUV(y), YUV(z), n, d, 0])).flat();
const AC = [64, 65, 66].map((y) => ['air', 2, y, 4]).concat([-3, 3].flatMap((x) => [6, 7].map((z) => ['air', x, 64, z])));
const SAHNE = (o) => ({t: 'oyun', y: 110, h: 800, saat: 12200, olcek: 0.85, ...o, ek: [[0, [...AC, ...(o.blok ?? [])]], ...(o.ek ?? [])]});
const USTTEN = (o) => SAHNE({x: 80, w: 980, ad: 'Yukarıdan', bak: [[0, 0.5, 2.7, 180, 66, 5]], canlilar: [{tur: 'player', x: 0.5, z: 0.5, yon: 0}], ...o});
/** Yukarıdan bakışta çember noktaları */
const CEMBER = (n, r = 2, y = () => 64.1, m = n) => Array.from({length: n}, (_, i) => { const a = Math.PI * 2 * i / m; return [0.5 + Math.cos(a) * r, y(i), 0.5 + Math.sin(a) * r]; });
const DUZ = (n, y = 65.2) => Array.from({length: n}, (_, i) => [3 - 5 * i / (n - 1), y, 6]);
const KARSI = {bak: [[0, 0.5, 1.6, 0, 6]], canlilar: []}, KUTU = (x, ad, r, deger, o = {}) => ({t: 'kutu', x, y: 220, boy: 300, ad, r, gir: 4, deger, ...o});

export default ders({
  slug: 'parcacikla-ciz', no: 35, seviye: 'orta', baslik: 'Parçacıkla çiz',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: COZ3, ortam: CUBUK, duzen: 'oyun', on: 1, art: 0.8, c: [
      'Elimde bir alev çubuğu var. Sağ tıklıyorum.',
      'Alevden bir yılan çevremde döne döne tırmandı! Bir daha.',
    ], i: [KAM(0, -1, 14), ['@0:sağ', 'panelbas', TIK], ['@1:bir#2', 'panelbas', TIK], ['@1:daha', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 2, kod: COZ2, ortam: CUBUK, duzen: 'oyun', on: 0.6, art: 0.9, c: [
      'Bu da ayağımın çevresinde bir halka. İkisini de birkaç satır hesapla çizdik.',
    ], i: [KAM(0, -1.5, 24), ...TIKLAR('@0', 5, 26)]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: AKSAM, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Çizmek için resim bilmen gerekmez. Şekil dediğin şey, noktaların yeridir.',
      'Bugün göreceklerimiz şunlar. Nokta koyan emir, çizgi, halka ve yükselen sarmal.',
    ], perde: {gorsel: GIRIS(35, 'Orta', 'Parçacıkla çiz', [['Nokta koyan emir', '@1:nokta'], ['Çizgi', '@1:çizgi'], ['Halka', '@1:halka'], ['Yükselen sarmal', '@1:yükselen']])}},
    {ad: 'emir', kisim: 'anlat', bolum: 'Nokta koyan emir', gosteri: true, adim: 1, kod: B1, ortam: AKSAM, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Havaya bir parçacık koyan emir uzun görünür, ama hep aynıdır.',
      'Ne çıkacak, uzaktan da görünsün mü, nerede ve kaç tane.',
      'Sondaki sıfırlar da saçılma ile hız. Şekil çizerken hepsi sıfır kalır.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 60, y: 130, w: 1800, punto: 52, gir: 4, parcalar: [['w.spawnParticles('], ['alev', 'ne?', '@1:ne', 'sari'], [', '], ['true', 'uzaktan da', '@1:uzaktan', 'mavi', 'ust'], [', '], ['x, y, z', 'nerede?', '@1:nerede', 'yesil'], [', '], ['1', 'kaç tane?', '@1:kaç', 'pembe', 'ust'], [', '], ['0, 0, 0', 'saçılma', '@2:saçılma', 'mor'], [', '], ['0', 'hız', '@2:hız', 'turuncu', 'ust'], [');']]},
      SAHNE({x: 560, y: 480, w: 800, h: 410, ad: 'Oyun', bak: [[0, 0.5, 1.6, 0, 2]], canlilar: [], parcacik: YAK(10, 26, [[0.5, 65.4, 4]], 0, 2)}),
      {t: 'buyuk', x: 560, w: 799, y: 900, yazi: 'Tek bir nokta', punto: 80, r: 'sari', an: '@0:koyan', son: '@2:şekil'}, {t: 'buyuk', x: 560, w: 799, y: 900, yazi: 'Saçılma 0, hız 0', punto: 80, r: 'yesil', an: '@2:şekil'},
    ]}},
    {ad: 'sacilma', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: AKSAM, duzen: 'tahta', art: 0.9, c: [
      'Saçılma sıfırken her alev yerinde durur, dizdiğin çizgi çizgi olarak görünür.',
      'Bir yazarsan hepsi sağa sola dağılır. Kalabalık olur, şekil kaybolur.',
    ], perde: {gorsel: [
      SAHNE({x: 110, w: 820, h: 640, ...KARSI, ad: 'Saçılma 0', parcacik: YAK(6, 22, DUZ(13), 1)}), SAHNE({x: 990, w: 820, h: 640, ...KARSI, ad: 'Saçılma 1', goster: '@1', parcacik: YAK('@1', 11, DUZ(13), 1, 2, 1)}),
      {t: 'buyuk', x: 110, w: 790, y: 790, yazi: 'Çizgi', punto: 90, r: 'yesil', an: '@0:çizgi'}, {t: 'buyuk', x: 990, w: 790, y: 790, yazi: 'Dağıldı', punto: 90, r: 'pembe', an: '@1:dağılır'},
    ]}},
    {ad: 'yol', kisim: 'anlat', bolum: 'Çizgi', gosteri: true, adim: 1, kod: B1, ortam: AKSAM, duzen: 'tahta', on: 0.5, art: 1.1, c: [
      'Çizgi çekmek tek bir soruya bakar. Yolun ne kadarındayım?',
      ['Baştayken sıfır, tam ortada yarım, sonda bir. Bu sayıya t diyelim.', 'Baştayken sıfır, tam ortada yarım, sonda bir. Bu sayıya te diyelim.'],
    ], perde: {gorsel: [
      SAHNE({x: 560, w: 800, y: 80, h: 620, ad: 'Yol', bak: [[0, 0.5, 1.2, 0, 12]], blok: [['gold_block', 3, 63, 6], ['diamond_block', -3, 63, 6]], canlilar: [{tur: 'player', x: 3.5, z: 6.5, yon: 90, yol: [['@1:baştayken', 3.5, 6.5], ['@1:ortada', 0.5, 6.5], ['@1:yarım+10', 0.5, 6.5], ['@1:sonda+14', -2.5, 6.5]]}],
        parcacik: [...YAK(6, 16, [[3.5, 64.3, 6.5]]), ...YAK('@1:yarım', 7, DUZ(13, 64.4).slice(0, 7).map(([x, y]) => [x + 0.5, y, 6.5]), 2), ...YAK('@1:bir', 6, Array.from({length: 13}, (_, i) => [3.5 - i / 2, 64.4, 6.5]), 1)]}),
      ...[['Yolun ne kadarı?', '@0:yolun', '@1:sıfır', 90], ['t = 0', '@1:sıfır', '@1:yarım', 170], ['t = 0.5', '@1:yarım', '@1:bir', 170], ['t = 1', '@1:bir', undefined, 170]].map(([yazi, an, son, punto]) => ({t: 'buyuk', x: 560, w: 799, y: 740, yazi, punto, r: 'yesil', an, ...(son ? {son} : {})})),
    ]}},
    {ad: 'formul', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: AKSAM, duzen: 'tahta', on: 0.4, art: 1, c: [
      ['Hesap da aynen bunu söyler. Baştan başla, aradaki farkı bul, farkın t kadarını ekle.', 'Hesap da aynen bunu söyler. Baştan başla, aradaki farkı bul, farkın te kadarını ekle.'],
      'Baş iki, son on olsun. Fark sekiz, yarısı dört. İkiye dört ekle, altı eder. Yani tam orta!',
    ], perde: {gorsel: [
      {t: 'parcali', x: 210, y: 170, w: 1500, punto: 74, gir: 4, parcalar: [['a.x', 'baştan başla', '@0:baştan', 'sari'], [' + ('], ['b.x - a.x', 'aradaki fark', '@0:aradaki', 'mavi', 'ust'], [') * '], ['t', 'bu kadarı', '@0:kadarını', 'yesil']]},
      {t: 'parcali', x: 210, y: 680, w: 1500, punto: 74, gir: '@1', goster: '@1', parcalar: [['2', 'baş', '@1:iki', 'sari'], [' + ('], ['10 - 2', 'fark 8', '@1:sekiz', 'mavi', 'ust'], [') * '], ['0.5', 'yarısı 4', '@1:dört', 'yesil'], [' = '], ['6', 'tam orta', '@1:altı', 'pembe', 'ust']]},
    ]}},
    {ad: 'sutun', kisim: 'anlat', gosteri: true, adim: 1, kod: SUTUN, ortam: {...AKSAM, seviye: 1}, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Yerden göğe bir alev sütunu dikelim. Yirmi bir alev var, ama hepsi aynı noktada yanıyor.',
      ['Yükseklik alttan başlıyordu. Üstüne, farkın t kadarını ekliyorum.', 'Yükseklik alttan başlıyordu. Üstüne, farkın te kadarını ekliyorum.', 0.3],
      ['Çalıştırıyorum. Alevler yukarı dizildi, sütun oldu!', null, 0.4],
    ], i: [KAM(0, 0.5, 4, 35), ['@0:yirmi', 'tikla', 'calistir'], ['@0:hepsi', 'tikla', 'calistir'], ['@1:yükseklik', 'fare', '12:alt'], ['@1:üstüne', 'degistir', 12, 'alt;', 'alt + (ust - alt) * t;'], ['@1:ekliyorum', 'duzen', 'oyun'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:alevler', 'fare', 'oyun'], ['@2:sütun', 'tikla', 'calistir'], ['@2:oldu', 'kutla', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      ['Sıra sende. Bütün alevler a noktasında yanıyor, onları b noktasına kadar diz.', 'Sıra sende. Bütün alevler a noktasında yanıyor, onları be noktasına kadar diz.'],
      ['Kalıbı üç kez yazacaksın. x için, y için, z için. Oyundaki Görüş düğmesi çizgiyi geriden gösterir.', 'Kalıbı üç kez yazacaksın. iks için, ye için, ze için. Oyundaki Görüş düğmesi çizgiyi geriden gösterir.'],
    ], i: [['@0:bütün', 'fare', '11:a.x'], ['@1:x', 'isaret', '11:a.x'], ['@1:y', 'isaret', '11:a.y'], ['@1:z', 'isaret', '11:a.z'], ['@1:görüş', 'fare', 'oyun']]},
    {ad: 'saat', bolum: 'Halka', gosteri: true, adim: 2, kod: B2, ortam: CUBUK, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Halka için duvardaki saati düşün. Akrep döndükçe, ucu bir çember çizer.',
      'Biz de öyle yapacağız. Her küçük dönüşte, akrebin ucuna bir alev koyacağız.',
    ], perde: {gorsel: [
      USTTEN({x: 380, w: 1160, parcacik: [...YAK(6, 3, [CEMBER(4)[0]], 0, 4, 0.05), ...YAK('@0:akrep', 1, CEMBER(28), 3, 4, 0.05), ...YAK('@1', 1, CEMBER(28), 3, 4, 0.05), ...YAK('@1:akrebin', 7, CEMBER(28), 0.5, 3, 0.04)]}),
    ]}},
    {ad: 'cossin', gosteri: true, adim: 2, kod: B2, ortam: CUBUK, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Ucun yerini iki hazır hesap söyler. Kosinüs sağa sola ne kadar, sinüs öne arkaya ne kadar.',
      'Başta kosinüs bir, sinüs sıfır. Çeyrek turda yer değiştirirler. Yarım turda kosinüs eksi bir olur.',
    ], perde: {gorsel: [
      USTTEN({parcacik: [...YAK(6, 40, CEMBER(4), 0).filter((p, i) => i % 4 === 0 && p[0] < 300), ...YAK('@1:başta', 6, [CEMBER(4)[0]], 0, 6, 0.08), ...YAK('@1:çeyrek', 5, [CEMBER(4)[1]], 0, 6, 0.08), ...YAK('@1:yarım', 7, [CEMBER(4)[2]], 0, 6, 0.08)], ek: [['@1:başta', [['gold_block', 2, 63, 0]]], ['@1:çeyrek', [['grass', 2, 63, 0], ['gold_block', 0, 63, 2]]], ['@1:yarım', [['grass_path', 0, 63, 2], ['gold_block', -2, 63, 0]]]]}),
      KUTU(1130, 'cos', 'sari', [['@1:bir', '1'], ['@1:yer', '0'], ['@1:eksi', '-1']], {boy: 310, y: 330, not: 'sağa sola'}), KUTU(1510, 'sin', 'mavi', [['@1:sıfır', '0'], ['@1:yer', '1'], ['@1:eksi', '0']], {boy: 310, y: 330, not: 'öne arkaya'}),
    ]}},
    {ad: 'yer', gosteri: true, adim: 2, kod: B2, ortam: CUBUK, duzen: 'tahta', art: 0.9, c: [
      'Satırı da şöyle okursun. Ortadan başla, yönü al, yarıçap kadar uzaklaş.',
      ['x için kosinüs, z için sinüs. Başka farkları yok.', 'iks için kosinüs, ze için sinüs. Başka farkları yok.'],
    ], perde: {gorsel: [
      {t: 'parcali', x: 160, y: 230, w: 1600, punto: 64, gir: 4, parcalar: [['x = '], ['merkez.x', 'ortadan başla', '@0:ortadan', 'sari'], [' + '], ['Math.cos(aci)', 'yönü al', '@0:yönü', 'yesil', 'ust'], [' * '], ['YARICAP', 'bu kadar uzaklaş', '@0:yarıçap', 'pembe']]},
      {t: 'parcali', x: 160, y: 610, w: 1600, punto: 64, gir: '@1', goster: '@1', parcalar: [['z = '], ['merkez.z + '], ['Math.sin(aci)', 'z için sinüs', '@1:sinüs', 'mavi'], [' * YARICAP']]},
    ]}},
    {ad: 'tur', gosteri: true, adim: 2, kod: B2, ortam: CUBUK, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Açı burada derece değil. Tam tur üç yüz altmış değil, iki pi, yani altıdan biraz fazla.',
      'Otuz altı nokta için pastayı otuz altıya böl. Her nokta bir dilim daha döner, son dilimde halka kapanır.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 960, y: 370, w: 900, punto: 58, gir: 4, parcalar: [['Math.PI * 2', 'tam tur: 6.28', '@0:iki', 'sari'], [' * '], ['i', 'kaçıncı?', '@1:her', 'yesil', 'ust'], [' / '], ['NOKTA', 'kaç dilim?', '@1:otuz', 'mavi']]},
      {t: 'buyuk', x: 60, w: 799, y: 800, yazi: '360 değil', punto: 130, r: 'pembe', an: '@0:üç', son: '@1'}, {t: 'buyuk', x: 60, w: 799, y: 800, yazi: '36 dilim', punto: 130, r: 'yesil', an: '@1:pastayı'},
      USTTEN({x: 60, w: 800, h: 660, parcacik: [...YAK(6, 14, [CEMBER(4)[0]], 0, 4, 0.05), ...YAK('@1:her', 6, CEMBER(36), 3, 3, 0.04)]}),
    ]}},
    {ad: 'tac', gosteri: true, adim: 2, kod: TAC, ortam: {...CUBUK, seviye: 1}, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Başımın üstüne alevden bir taç yapalım. On iki nokta, açısı hazır.',
      ['Şimdilik yalnız kosinüsü yazıyorum. Çalıştırınca noktalar tek bir çizgiye dizildi.', null, 0.3],
      ['Sinüsü de ekliyorum.', null, 0.3],
      ['Çizgi açıldı, taç oldu!', null, 0.5],
    ], i: [KAM(0, 1.4, 20), ['@0:on', 'fare', '9:aci'], ['@1:kosinüsü', 'degistir', 10, 'p.x,', 'p.x + Math.cos(aci) * 0.6,'], ['@1:yazıyorum', 'duzen', 'oyun'], ['@1:çalıştırınca', 'tikla', 'calistir'], ['@1:tek', 'panelbas', TIK], ['@1:dizildi', 'fare', 'oyun'], ['@2', 'duzen', 'esit'], ['@2:sinüsü', 'degistir', 11, 'p.z;', 'p.z + Math.sin(aci) * 0.6;'], ['@2:ekliyorum', 'duzen', 'oyun'], ['@3:çizgi', 'tikla', 'calistir'], ['@3:taç', 'tikla', 'calistir'], ['@3:oldu', 'kutla', 'oyun'], ['@son', 'tikla', 'calistir']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Ayağının çevresine otuz altı noktalı, iki blok yarıçaplı bir halka çiz.',
      ['Tam turu noktalara böl, sonra x ile z yerlerini hesapla. Halka ayağında olacak, Görüş düğmesiyle dışarıdan bak.', 'Tam turu noktalara böl, sonra iks ile ze yerlerini hesapla. Halka ayağında olacak, Görüş düğmesiyle dışarıdan bak.'],
    ], i: [['@0:otuz', 'fare', '2:36'], ['@0:iki', 'fare', '1:2'], ['@1:tam', 'fare', '10:i;'], ['@1:tam', 'isaret', '10:var aci = i;'], ['@1:x', 'fare', '12:merkez.x'], ['@1:x', 'isaret', '12:var x = merkez.x,'], ['@1:z', 'isaret', '13:z = merkez.z;'], ['@1:görüş', 'fare', 'oyun']]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 2, kod: COZ2, ortam: CUBUK, duzen: 'kod', c: ['Küçük bir deneme. Halka daha geniş olsun istiyorum. Hangi satırdaki sayıyı büyütmeliyim? Üstüne dokun.'],
      dokun: {dogru: ['1:var YARICAP = 2,'], yakin: ['2:NOKTA = 36;', '12:YARICAP', '13:YARICAP'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'merdiven', bolum: 'Yükselen sarmal', gosteri: true, adim: 3, kod: B3, ortam: CUBUK, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Sarmal, dönerken yükselen bir halkadır. Döner merdiven gibi düşün.',
      'Hesap aynı hesap. Yalnız her adımda, yükseklik de biraz artıyor.',
    ], perde: {gorsel: [
      SAHNE({x: 110, w: 820, h: 640, ad: 'Halka', bak: [[0, 0.5, -3.2, 0, 14, 2.5]], canlilar: [{tur: 'player', x: 0.5, z: 0.5, yon: 180}], parcacik: YAK(6, 18, CEMBER(20, 1.4), 1)}),
      SAHNE({x: 990, w: 820, h: 640, ad: 'Sarmal', goster: '@0:yükselen', bak: [[0, 0.5, -3.2, 0, 14, 2.5]], canlilar: [{tur: 'player', x: 0.5, z: 0.5, yon: 180}], parcacik: YAK('@0:yükselen', 15, CEMBER(34, 1.4, (i) => 64.1 + i * 0.075, 17), 1)}),
      {t: 'buyuk', x: 110, w: 820, y: 790, yazi: 'Hep aynı yükseklik', punto: 74, r: 'sari', an: '@1:hesap'}, {t: 'buyuk', x: 990, w: 820, y: 790, yazi: 'Adım adım yukarı', punto: 74, r: 'yesil', an: '@1:yükseklik'},
    ]}},
    {ad: 'zaman', gosteri: true, adim: 3, kod: B3, ortam: CUBUK, duzen: 'tahta', art: 0.9, c: [
      ['Bir de zamana yayalım. Hepsi aynı anda çıkarsa bir an parlar, söner. Her tick bir tane çıkarsa canlı gibi tırmanır.', 'Bir de zamana yayalım. Hepsi aynı anda çıkarsa bir an parlar, söner. Her tik bir tane çıkarsa canlı gibi tırmanır.'],
      ['Kendini kuran döngüyü biliyorsun. Bu kez gecikme sıfır, yani hemen bir sonraki tick.', 'Kendini kuran döngüyü biliyorsun. Bu kez gecikme sıfır, yani hemen bir sonraki tik.'],
      'İçeri giren sayaç hem açıyı büyütür hem yüksekliği.',
    ], perde: {gorsel: [
      SAHNE({x: 80, w: 760, h: 660, ad: 'Her tick bir nokta', bak: [[0, 0.5, -3.6, 0, 8, 2.4]], canlilar: [{tur: 'player', x: 0.5, z: 0.5, yon: 180}], parcacik: [...YAK('@0:hepsi', 1, CEMBER(30, 1.2, (i) => 64 + i * 0.1, 15.7), 0, 2), ...['@0:her', '@1', '@1:bu', '@2', '@2:açıyı'].flatMap((z) => YAK(z, 1, CEMBER(30, 1.2, (i) => 64 + i * 0.1, 15.7), 1.5))]}),
      {t: 'buyuk', x: 80, w: 760, y: 800, yazi: 'Hepsi birden: söner', punto: 74, r: 'pembe', an: '@0:hepsi', son: '@0:her'}, {t: 'buyuk', x: 80, w: 760, y: 800, yazi: 'Sırayla: tırmanır', punto: 74, r: 'yesil', an: '@0:her'},
      {t: 'parcali', x: 900, y: 200, w: 960, punto: 50, gir: '@1', goster: '@1', parcalar: [['c.scheduleScript('], ['0', 'bir sonraki tick', '@1:sıfır', 'sari'], [', ...)']]},
      {t: 'parcali', x: 900, y: 470, w: 960, punto: 50, gir: '@1:yani', goster: '@1:yani', parcalar: [['sarmal(c2, merkez, '], ['i + 1', 'sayaç', '@2:sayaç', 'yesil'], [')']]},
      {t: 'buyuk', x: 900, w: 960, y: 740, yazi: 'i büyür: açı ve y büyür', punto: 76, r: 'mor', an: '@2:açıyı'},
    ]}},
    {ad: 'kivilcim', gosteri: true, adim: 3, kod: KIVILCIM, ortam: {...CUBUK, seviye: 1}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Dümdüz yükselen bir kıvılcımla deneyelim. Şimdi basınca yerde tek bir alev yanıyor.',
      ['Yüksekliğe sayacı katıyorum, sonuna da döngüyü kuruyorum.', null, 0.3],
      ['Kod hazır, çalıştırıyorum. Kıvılcım göğe çıktı!', null, 0.5],
    ], i: [KAM(0, 0.5, 4, 35), ['@0:şimdi', 'tikla', 'calistir'], ['@0:tek', 'panelbas', TIK], ['@1:yüksekliğe', 'degistir', 5, 'yer.y,', 'yer.y + i * 0.15,'], ['@1:sonuna', 'ekle', 9, '\n    c.scheduleScript(0, function (c2)\n    {\n        ucur(c2, yer, i + 1);\n    });'], ['@2', 'duzen', 'oyun'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:göğe', 'fare', 'oyun'], ['@2:çıktı', 'kutla', 'oyun']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Açı da yükseklik de sayaçla büyüsün, sayılar görevde yazıyor.',
      'Sonra en alta kendini kuran döngüyü ekle. Otuzuncu adımda durduran satır hazır.',
    ], i: [['@0:açı', 'fare', '5:0'], ['@0:açı', 'isaret', '5:var aci = 0,'], ['@0:yükseklik', 'fare', '7:merkez.y'], ['@0:yükseklik', 'isaret', '7:y = merkez.y,'], ['@0:sayılar', 'fare', 'gorev'], ['@1:alta', 'fare', '10:);'], ['@1:otuzuncu', 'fare', '3:if']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: COZ3, ortam: CUBUK, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      ['Toparlayalım. Çizgi, baştan başlayıp farkın t kadarını eklemektir.', 'Toparlayalım. Çizgi, baştan başlayıp farkın te kadarını eklemektir.'],
      'Halkada kosinüs ile sinüs yeri verir, tam tur iki pi eder.',
      'Sarmal, halkaya yükseklik eklemektir.',
      'Her parçacık yakındaki herkese gönderilir. Bir efekt için yüz nokta bol bol yeter.',
    ], perde: {gorsel: OZET([['Çizgi: baş + fark * t', '@0:çizgi'], ['Halka: cos x’e, sin z’ye', '@1'], ['Sarmal: halka + yükseklik', '@2'], ['100 nokta bol bol yeter.', '@3:yüz']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık alevden şekiller çiziyorsun, eline sağlık! Sıradaki derste sesi, başlığı ve parçacığı tek bir ana toplayacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni'},
      durum: [
        {kod: 'a\\.(?:y|z)\\s*\\+\\s*\\(\\s*b\\.x|a\\.(?:x|z)\\s*\\+\\s*\\(\\s*b\\.y|a\\.(?:x|y)\\s*\\+\\s*\\(\\s*b\\.z', ad: 's1-kopya', yer: '~w.spawn'}, {kod: '\\(\\s*a\\.\\w\\s*-\\s*b\\.\\w\\s*\\)', ad: 's1-ters', yer: '~w.spawn'}, {kod: '\\)\\s*\\*\\s*i\\b', ad: 's1-i', yer: '~w.spawn'},
        {kod: 'a\\.(\\w)\\s*\\+\\s*b\\.\\1\\s*-\\s*a\\.\\1\\s*\\*', ad: 's1-parantez', yer: '~w.spawn'}, {kod: 'true,\\s*\\(b\\.x|,\\s*\\(b\\.y\\s*-\\s*a\\.y\\)\\s*\\*\\s*t', ad: 's1-bassiz', yer: '~w.spawn'}, {kod: '\\(b\\.\\w\\s*-\\s*a\\.\\w\\)(?!\\s*\\*)', ad: 's1-tsiz', yer: '~w.spawn'},
        {neden: 'Son parçacık', kod: '\\*\\s*t\\b[\\s\\S]*,\\s*a\\.[yz]\\s*,|,\\s*a\\.[xyz]\\s*,[\\s\\S]*\\*\\s*t\\b', ad: 's1-eksik', yer: '~w.spawn', iyi: true}, {neden: 'parçacık çıktı', ad: 's1-az', yer: '~ADIM ='}, {kod: 'spawnParticles\\([^;]*\\bb\\.x,', ad: 's1-hepb', yer: '~w.spawn'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni'},
      durum: [
        {hata: true, kod: '[^.\\w](?:cos|sin)\\s*\\(', ad: 's2-math', yer: '~s(aci', yazi: 'Hesabın başına Math. gelir: Math.cos(aci)'}, {neden: 'NaN blok', kod: 'Math\\.PI', ad: 's2-pi', yer: '~Math.PI'},
        {neden: 'parçacık çıktı', ad: 's2-nokta', yer: '~NOKTA ='}, {kod: '(?:var x = |\\n\\s*z = )\\s*Math\\.', ad: 's2-merkez', yer: '~= Math.cos'}, {kod: 'Math\\.(cos|sin)\\([\\s\\S]*Math\\.\\1\\(', ad: 's2-ayniiki', yer: '~z ='}, {kod: 'Math\\.(?:cos|sin)\\(aci\\)(?!\\s*\\*)', ad: 's2-yaricap', yer: '~Math.cos'},
        {kod: 'Math\\.(?:cos|sin)\\(', yok: 'Math\\.cos\\([\\s\\S]*Math\\.sin\\(|Math\\.sin\\([\\s\\S]*Math\\.cos\\(', ad: 's2-tek', yer: '~Math.', iyi: true}, {kod: 'aci = i\\s*;[\\s\\S]*Math\\.cos', ad: 's2-tamtur', yer: '~aci = ', iyi: true}, {kod: 'aci = [^;]*(?:360|i \\* 10|10 \\* i)', ad: 's2-derece', yer: '~aci = '},
        {kod: 'aci = [^;]*Math\\.PI(?![^;]*2)[\\s\\S]*Math\\.cos', ad: 's2-yarim', yer: '~aci = ', iyi: true}, {kod: 'aci = [^;]*Math\\.PI', yok: 'Math\\.cos|Math\\.sin', ad: 's2-aci', yer: '~x = merkez', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni'},
      durum: [
        {kod: 'scheduleScript[\\s\\S]*sarmal\\s*\\(\\s*c2?\\s*,\\s*merkez\\s*,\\s*i\\s*\\)', ad: 's3-i', yer: '~merkez, i)'}, {kod: 'scheduleScript[\\s\\S]*\\bmain\\s*\\(\\s*c2?\\s*\\)\\s*;', ad: 's3-main', yer: '~main(c2'}, {kod: 'i >= (?!30\\b)', ad: 's3-sinir', yer: '~i >='},
        {kod: 'y = i \\*', ad: 's3-merkez', yer: '~y = i'}, {kod: 'y = merkez\\.y \\+ 0\\.1\\s*,', ad: 's3-sabit', yer: '~y = merkez'},
        {kod: 'aci = 0\\s*,[\\s\\S]*y = merkez\\.y\\s*,[\\s\\S]*scheduleScript', ad: 's3-yalniz', yer: '~aci = 0', iyi: true}, {kod: 'aci = 0\\s*,[\\s\\S]*scheduleScript', ad: 's3-aci', yer: '~aci = 0', iyi: true}, {kod: 'y = merkez\\.y\\s*,[\\s\\S]*scheduleScript', ad: 's3-y', yer: '~y = merkez', iyi: true},
        {kod: 'aci = 0\\s*,[\\s\\S]*y = merkez\\.y \\+|aci = (?!0\\s*,)[\\s\\S]*y = merkez\\.y\\s*,', yok: 'scheduleScript', ad: 's3-parca', yer: '~y = merkez', iyi: true},
        {neden: 'Son nokta y', ad: 's3-sayi', yer: '~y = '}, {kod: 'scheduleScript\\s*\\(\\s*\\d{2,}', ad: 's3-yavas', yer: '~scheduleScript'}, {yok: 'scheduleScript', neden: '5 tickte (?:[2-9]\\d|1[2-9])', ad: 's3-birden'}, {yok: 'scheduleScript', kod: 'aci = (?!0\\s*,)', ad: 's3-dongu', yer: '~spawnParticles', iyi: true}, {neden: 'Zamanlanmış işte', ad: 'icerde'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Yarıçap, ortadan uca olan uzaklık. Onu büyütünce halka da genişler.'], i: [['@0:yarıçap', 'fare', '1:YARICAP']]},
    'dokun-yakin': {c: ['Yaklaştın. Oradaki sayı değil, uca olan uzaklığı tutan kutu lazım. En üst satıra bak.'], i: [['@0:üst', 'fare', '1:var']]},
    'dokun-uzak': {c: ['Orası değil. Ortadan uca olan uzaklığı tutan kutuyu arıyoruz, kodun en üstünde.'], i: [['@0:üstünde', 'fare', '1:var']]},
    'icerde': {c: ['İlk nokta yandı, sonra bekleyen iş hata verdi. Kırmızı yazıda hangi satır olduğu yazıyor.'], i: [['@0:kırmızı', 'fare', 'gorev']]},
    's1-dogru': {c: ['Alevler baştan sona dizildi! Lazer de, ışın da, ip de hep böyle çizilir.'], i: [['@0', 'kutla', 'oyun']]},
    's1-ayni': {c: [['Şu an yirmi bir alev üst üste yanıyor. Üç yerin üçüne de farkı ekle, x ile başla.', 'Şu an yirmi bir alev üst üste yanıyor. Üç yerin üçüne de farkı ekle, iks ile başla.']], i: [['@0:üç', 'fare', '11:a.x'], ['@0:üç', 'isaret', '11:a.x']]},
    's1-eksik': {c: ['Çizgi yola çıktı, ama her yönde ilerlemiyor. Aynı kalıbı kalan yerlere de yaz.'], i: YER},
    's1-bassiz': {c: ['Fark tamam, ama baştan başlamadın. Hesabın önüne a noktasını ekle.'], i: YER},
    's1-tsiz': {c: [['Farkın hepsini birden ekledin, alevler sona yığıldı. Farkı t ile çarp.', 'Farkın hepsini birden ekledin, alevler sona yığıldı. Farkı te ile çarp.']], i: YER},
    's1-hepb': {c: ['Bu kez hepsi bitiş noktasında yanıyor. Baştan başla, aradaki farkı azar azar ekle.'], i: YER},
    's1-ters': {c: ['Çizgi ters yöne gitti. Fark, sondan başı çıkarınca bulunur.'], i: YER},
    's1-parantez': {c: ['Çarpma, çıkarmadan daha önce yapılır. Farkı paranteze al, sonra çarp.'], i: YER},
    's1-i': {c: [['Sayaçla çarpınca nokta çok uzağa kaçıyor. Yolun ne kadarı olduğunu t söyler, onunla çarp.', 'Sayaçla çarpınca nokta çok uzağa kaçıyor. Yolun ne kadarı olduğunu te söyler, onunla çarp.']], i: YER},
    's1-kopya': {c: ['Kopyalarken bir harf eskisi gibi kalmış. Her yerin üç harfi de aynı olmalı.'], i: YER},
    's1-az': {c: ['Şekil doğru, yalnız nokta sayısı değişmiş. En üstteki adım sayısını yirmi yap.'], i: YER},
    's1-ipucu': {c: ['Sütunda yüksekliğe ne yazdığımızı hatırla. Baştan başla, farkın bir kısmını ekle.'], i: [['@0:baştan', 'fare', '11:a.x'], ['@0:baştan', 'isaret', '11:a.x']]},
    's1-ipucu2': {c: [['x için şöyle. a nokta x artı, parantez içinde b nokta x eksi a nokta x, çarpı t. y ile z de aynı.', 'iks için şöyle. a nokta iks artı, parantez içinde be nokta iks eksi a nokta iks, çarpı te. ye ile ze de aynı.']], i: [['@0:x', 'fare', '11:a.x'], ['@0:y', 'fare', '11:a.y'], ['@0:z', 'fare', '11:a.z']]},
    's1-goster': {gosteri: true, kod: B1, ortam: {...AKSAM, seviye: 2}, duzen: 'esit', c: [
      ['x ten başlıyorum. Baş, artı farkın t kadarı.', 'iksten başlıyorum. Baş, artı farkın te kadarı.', 0.2], ['Aynısını y için yazıyorum.', 'Aynısını ye için yazıyorum.', 0.2], ['Sonra da z için.', 'Sonra da ze için.', 0.2], ['Çalıştırıyorum. Baştan sona dizildiler!', null, 0.4],
    ], i: [KAM(0, 0, 0), ['@0:başlıyorum', 'degistir', 11, 'a.x', ORAN('x')], ['@1:y', 'degistir', 11, 'a.y', ORAN('y')], ['@2:z', 'degistir', 11, 'a.z', ORAN('z')], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:sona', 'tikla', 'calistir']]},
    's2-dogru': {c: ['Halka tam kapandı! Kosinüs ile sinüs, noktayı çemberde yürüttü.'], i: [['@0', 'kutla', 'oyun']]},
    's2-ayni': {c: ['Şu an otuz altı alev tam ortada yanıyor. Açıyı tam tura böl, sonra yerlerini hesapla.'], i: [['@0:açıyı', 'fare', '10:i;'], ['@0:yerlerini', 'fare', '12:merkez.x']]},
    's2-aci': {c: ['Açı tamam, sıra yerlerde. Ortaya, kosinüs ile yarıçapın çarpımını ekle.'], i: YER},
    's2-tamtur': {c: ['Alevler doğru uzaklıkta, ama rastgele duruyor. Açıyı tam turun otuz altıda biri kadar büyüt.'], i: YER},
    's2-derece': {c: ['Bu sayı derece için. Burada tam tur, iki pi eder.'], i: YER},
    's2-yarim': {c: ['Yarım halka çıktı! Tam tur bir pi değil, iki pi. İkiyle çarp.'], i: YER},
    's2-tek': {c: ['Bir yön tamam, noktalar çizgi gibi dizildi. Öteki yere de sinüsünü ya da kosinüsünü ekle.'], i: YER},
    's2-ayniiki': {c: ['İki yerde de aynı hesap var, halka yassı bir çizgi oldu. Biri kosinüs, öteki sinüs olacak.'], i: YER},
    's2-yaricap': {c: ['Halka çizildi, ama küçük kaldı. Hesabı yarıçapla çarp.'], i: YER},
    's2-merkez': {c: ['Halka senin çevrende değil, dünyanın ortasında dönüyor. Hesabın önüne merkezi ekle.'], i: YER},
    's2-nokta': {c: ['Nokta sayısı değişmiş. Görev otuz altı nokta istiyor.'], i: YER},
    's2-math': {c: ['Kosinüs ile sinüs, hazır matematik kutusunun içinde durur. Başlarına kutunun adını yaz.'], i: YER},
    's2-pi': {c: ['Pi iki büyük harfle yazılır. Küçük yazınca kutu boş çıkıyor.'], i: YER},
    's2-ipucu': {c: ['Açı için tam turu nokta sayısına böl, kaçıncı noktadaysan onunla çarp. Taçta da öyle yaptık.'], i: [['@0:açı', 'fare', '10:i;'], ['@0:açı', 'isaret', '10:var aci = i;']]},
    's2-ipucu2': {c: [['x yerine kosinüs çarpı yarıçap eklenir, z yerine sinüs çarpı yarıçap.', 'iks yerine kosinüs çarpı yarıçap eklenir, ze yerine sinüs çarpı yarıçap.']], i: [['@0:x', 'fare', '12:merkez.x'], ['@0:z', 'fare', '13:merkez.z']]},
    's2-goster': {gosteri: true, kod: B2, ortam: {...CUBUK, seviye: 2}, duzen: 'esit', c: [
      ['Tam turu otuz altıya bölüp sayaçla çarpıyorum.', null, 0.2], ['Sağa sola kosinüs, yarıçap kadar.', null, 0.2], ['Öne arkaya da sinüs.', null, 0.2], ['Çalıştırıyorum. Halka kapandı!', null, 0.4],
    ], i: [KAM(0, -1.5, 24), ['@0:turu', 'degistir', 10, 'i;', TUR + ';'], ['@1:kosinüs', 'degistir', 12, 'merkez.x', COS], ['@2:sinüs', 'degistir', 13, 'merkez.z', SIN], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:kapandı', 'tikla', 'calistir']]},
    's3-dogru': {c: ['Alevler döne döne tırmandı! Halkaya yükseklik ve zaman kattın.'], i: [['@0', 'kutla', 'oyun']]},
    's3-ayni': {c: ['Şu an tek bir alev yanıyor. Açıyla yüksekliği sayaca bağla, en alta da döngüyü kur.'], i: [['@0:açıyla', 'fare', '5:0'], ['@0:yüksekliği', 'fare', '7:merkez.y'], ['@0:alta', 'fare', '10:);']]},
    's3-dongu': {c: ['Hesaplar tamam, ama yalnız ilk nokta çizildi. En alta kendini kuran döngüyü ekle.'], i: YER},
    's3-yalniz': {c: ['Döngü çalışıyor, ama bütün alevler aynı yerde yanıyor. Açıyı da yüksekliği de sayaçla büyüt.'], i: YER},
    's3-parca': {c: ['Bir parçası tamam. Açı da yükseklik de sayaca bağlansın, sonra en alta döngü gelsin.'], i: YER},
    's3-aci': {c: ['Alevler yükseliyor, ama hiç dönmüyor. Açı hep sıfır kalmış, onu sayaçla çarp.'], i: YER},
    's3-y': {c: ['Alevler dönüyor, ama yerden kalkmıyor. Yüksekliğe de sayacın onda birini ekle.'], i: YER},
    's3-sabit': {c: ['Herkes aynı kadar yükseldi. Artışı sayaçla çarp ki her adımda büyüsün.'], i: YER},
    's3-merkez': {c: ['Yükseklik sıfırdan başlıyor, alevler yerin altında kaldı. Önüne merkezin yüksekliğini ekle.'], i: YER},
    's3-sayi': {c: ['Yükseklik başka bir sayıyla artıyor. Her adımda onda bir blok yükselsin.'], i: YER},
    's3-i': {c: ['Döngü döndü, ama sayaç hiç artmadı. Çağrıda sayaca bir ekle.'], i: YER},
    's3-main': {c: ['Baştaki fonksiyonu çağırınca her tur yeniden başlıyor. Sarmalı çağır, sayaca da bir ekle.'], i: YER},
    's3-yavas': {c: [['Alevler çok yavaş geliyor. Gecikmeyi sıfır yap, her tick bir nokta çıksın.', 'Alevler çok yavaş geliyor. Gecikmeyi sıfır yap, her tik bir nokta çıksın.']], i: YER},
    's3-birden': {c: [['Bütün noktalar aynı anda çıktı. Bir sonrakini zamanlayıcıyla kur, her tick bir tane olsun.', 'Bütün noktalar aynı anda çıktı. Bir sonrakini zamanlayıcıyla kur, her tik bir tane olsun.']], i: [['@0:sonrakini', 'fare', '1:sarmal']]},
    's3-sinir': {c: ['Duracağı adım değişmiş. Görev otuz adım istiyor.'], i: YER},
    's3-ipucu': {c: ['Kıvılcımda yükseklik sayaçla büyüyordu. Burada açı da büyüyor. İkisini de sayaçla çarp.'], i: [['@0:yükseklik', 'fare', '7:merkez.y'], ['@0:açı', 'fare', '5:0']]},
    's3-ipucu2': {c: ['En alta zamanlayıcıyı kur, gecikmesi sıfır olsun. İçinden sarmalı, sayacın bir fazlasıyla çağır.'], i: [['@0:alta', 'fare', '10:);']]},
    's3-goster': {gosteri: true, kod: B3, ortam: {...CUBUK, seviye: 2}, duzen: 'esit', c: [
      ['Açı sayaçla büyüyor.', null, 0.2], ['Yükseklik de öyle, her adımda onda bir blok.', null, 0.2], ['En alta döngüyü kuruyorum, sayaç bir artıyor.', null, 0.2], ['Kod hazır, çalıştırıyorum. İşte tırmanıyor!', null, 0.3],
    ], i: [KAM(0, -1, 14), ['@0:sayaçla', 'degistir', 5, '0,', 'i * 0.4,'], ['@1:yükseklik', 'degistir', 7, 'merkez.y,', Y3 + ','], ['@2:döngüyü', 'ekle', 10, '\n    c.scheduleScript(0, function (c2)\n    {\n        sarmal(c2, merkez, i + 1);\n    });'], ['@3:çalıştırıyorum', 'tikla', 'calistir']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-eksik', C1(ORAN('x'), 'a.y', 'a.z')], ['s1-bassiz', UC1((e) => `(b.${e} - a.${e}) * t`)], ['s1-tsiz', UC1((e) => `a.${e} + (b.${e} - a.${e})`)], ['s1-hepb', UC1((e) => `b.${e}`)], ['s1-ters', UC1((e) => `a.${e} + (a.${e} - b.${e}) * t`)],
      ['s1-parantez', UC1((e) => `a.${e} + b.${e} - a.${e} * t`)], ['s1-i', UC1((e) => `a.${e} + (b.${e} - a.${e}) * i`)], ['s1-kopya', C1(ORAN('x'), 'a.y + (b.x - a.x) * t', 'a.z + (b.x - a.x) * t')], ['s1-az', C1(ORAN('x'), ORAN('y'), ORAN('z'), 5)], ['harf', COZ1.map((x) => x.replace('* t,', '* T,'))], ['s1-dogru', COZ1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-aci', C2(TUR, 'merkez.x', 'merkez.z')], ['s2-tamtur', C2('i', COS, SIN)], ['s2-derece', C2('360 * i / NOKTA', COS, SIN)], ['s2-yarim', C2('Math.PI * i / NOKTA', COS, SIN)], ['s2-tek', C2(TUR, COS, 'merkez.z')], ['s2-ayniiki', C2(TUR, COS, SIN.replace('sin', 'cos'))],
      ['s2-yaricap', C2(TUR, COS.replace(' * YARICAP', ''), SIN.replace(' * YARICAP', ''))], ['s2-merkez', C2(TUR, COS.replace('merkez.x + ', ''), SIN.replace('merkez.z + ', ''))], ['s2-nokta', C2(TUR, COS, SIN, 12)], ['s2-math', C2(TUR, COS.replace('Math.', ''), SIN.replace('Math.', ''))], ['s2-pi', C2(TUR.replace('PI', 'pi'), COS, SIN)], ['s2-dogru', COZ2],
    ],
    3: [
      ['s3-ayni', B3], ['s3-dongu', C3('i * 0.4', Y3)], ['s3-yalniz', C3('0', 'merkez.y', KUR())], ['s3-parca', C3('i * 0.4', 'merkez.y')], ['s3-aci', C3('0', Y3, KUR())], ['s3-y', C3('i * 0.4', 'merkez.y', KUR())], ['s3-sabit', C3('i * 0.4', 'merkez.y + 0.1', KUR())], ['s3-merkez', C3('i * 0.4', 'i * 0.1', KUR())], ['s3-sayi', C3('i * 0.4', 'merkez.y + i * 0.4', KUR())],
      ['s3-i', C3('i * 0.4', Y3, KUR('0', 'sarmal(c2, merkez, i);'))], ['s3-main', C3('i * 0.4', Y3, KUR('0', 'main(c2);'))], ['s3-yavas', C3('i * 0.4', Y3, KUR('20'))], ['s3-birden', C3('i * 0.4', Y3, ['', 'sarmal(c, merkez, i + 1);'])], ['s3-sinir', C3('i * 0.4', Y3, KUR(), 10)], ['icerde', C3('i * 0.4', Y3, KUR('0', 'sarmal(c2, merkz, i + 1);'))], ['s3-dogru', COZ3],
    ],
  },
});
