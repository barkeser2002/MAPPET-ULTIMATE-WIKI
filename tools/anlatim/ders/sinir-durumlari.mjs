// 67. ders: sınır durumları. Boş liste, son eleman, beklerken kaybolan varlık. Sahne: asansör müfettişinin beş sorusu. Biçim: ../OKU.md
import {GIRIS, K, OZET, ders} from './sahne/arac.mjs';
const ic = (l) => l.map((x) => (x ? '    ' + x : x)), NAN = (x) => [x, x.replace(/NaN/g, 'nan')];
// ---- 1. adım: hiç yoksa ----
const BOSSA = 'if (liste.length === 0) return 0;', BOL = 'return toplam / liste.length;', TOPLA = ['var toplam = 0;', '', 'for (var i = 0; i < liste.length; i++) toplam += liste[i];'];
const K1 = (l, liste = '[]') => ['function ortalama(liste)', '{', ...ic(l), '}', '', 'function main(c)', '{', `    c.getSubject().send("Ortalama: " + ortalama(${liste}));`, '}'];
const B1 = K1([...TOPLA, '', BOL]), BAS = (...l) => K1([...l, '', ...TOPLA, '', BOL]), C1 = BAS(BOSSA);
// ---- 2. adım: son eleman ----
const NULLSA = 'if (liste.length === 0) return null;', SECIM = (carp = 'liste.length') => `return liste[Math.floor(Math.random() * ${carp})];`;
const K2 = (...l) => ['var ODULLER = ["apple", "bread", "arrow"];', '', 'function sec(liste)', '{', ...ic(l), '}', '', 'function main(c)', '{', '    c.getSubject().send("Ödül: " + sec(ODULLER));', '}'];
const B2 = K2(SECIM('(liste.length + 1)')), C2 = K2(NULLSA, '', SECIM());
// ---- 3. adım: beklerken kaybolan ----
const SART = 'z.getHp() <= 0 || !c2.getServer().entityExists(z.getUniqueId())', GITTI = 'c2.getSubject().send("§cHedef gitti.");', IYI = ['z.setHp(20);', 'c2.getSubject().send("§aZombi iyileşti.");'];
const K3 = (is, once = []) => ['function enYakin(c, p)', '{', '    var pos = p.getPosition(),', '        l = c.getWorld().getEntities(pos.x, pos.y, pos.z, 10);', '', '    for (var i = 0; i < l.length; i++) if (l[i].getEntityId() === "minecraft:zombie") return l[i];', '', '    return null;', '}', '', 'function main(c)', '{', '    var p = c.getSubject(),', '        z = enYakin(c, p);', '', '    if (!z) { p.send("§7Yakında zombi yok."); return; }', '', '    z.setHp(5);', '    p.send("§eİki saniye sonra iyileşecek...");', '', ...ic(once), '    c.scheduleScript(40, function (c2)', '    {', ...ic(ic(is)), '    });', '}'];
const SOR = (sart = SART, l = [GITTI, 'return;']) => [`if (${sart})`, '{', ...ic(l), '}', ''], B3 = K3(IYI), C3 = K3([...SOR(), ...IYI]), O3 = {varliklar: [['zombie', 2.5, 2.5]]};
// ---- Örnekler: kılıç fiyatı, oylama, yüz çekiliş, odalar, domuz ----
const FIYAT = K('var para = 30;', '', 'if (para > 20) p.send("§aKılıç senin!");', 'else p.send("§cParan yetmiyor.");');
const OY = (evet, oy) => K(`var evet = ${evet},`, `    oy = ${oy};`, '', 'p.send("Evet: yüzde " + evet / oy * 100);'), OYSA = 'if (oy === 0) { p.send("§eHenüz oy yok."); return; }';
const CEK = K('var LISTE = ["kılıç", "yay", "kalkan"],', '    say = [0, 0, 0, 0];', '', 'for (var i = 0; i < 100; i++)', '    say[Math.floor(Math.random() * 4)]++;', '', 'for (var n = 0; n < 4; n++)', '    p.send(LISTE[n] + ": §f" + say[n]);');
const ODA = K('var ODALAR = ["mutfak", "kiler", "ahır"];', '', 'for (var i = 0; i <= ODALAR.length; i++)', '{', '    p.send("Oda: " + ODALAR[i]);', '}');
const DOMUZ = (...l) => K('var d = c.getWorld().spawnEntity("pig", 1.5, 64, 4.5);', '', 'c.scheduleScript(20, function () { d.remove(); });', 'c.scheduleScript(40, function (c2)', '{', ...ic([...l, 'd.setHp(10);', 'p.send("§aDomuz iyileşti.");']), '});');
const YOKSA = ['if (!c2.getServer().entityExists(d.getUniqueId()))', '{', '    p.send("§cDomuz gitmiş.");', '    return;', '}', ''], AGIL = {varliklar: [['villager', 4.4, 8.5], ['sheep', -4.6, 9.6]]};
// ---- Tahta: asansör. Kabin x -1..2, kapı z 6'da ----
const KUTU3 = (blok, [x1, x2], [y1, y2], [z1, z2]) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([...[blok].flat().slice(0, 1), x, y, z, ...[blok].flat().slice(1)]); return l; };
const LAMBA = (blok) => KUTU3(blok, [0, 1], [67, 67], [6, 6]), KANAT = (blok, x) => x.flatMap((i) => KUTU3(blok, [i, i], [64, 66], [6, 6]));
const BINA = [...KUTU3('air', [-8, 9], [64, 72], [1, 12]), ...KUTU3('stonebrick', [-8, 9], [64, 70], [6, 6]), ...KANAT('air', [-1, 0, 1, 2]), ...KUTU3('quartz_block', [-2, 3], [64, 67], [9, 9]), ...KUTU3('quartz_block', [-2, -2], [64, 67], [7, 8]), ...KUTU3('quartz_block', [3, 3], [64, 67], [7, 8]), ...KUTU3('sea_lantern', [-1, 2], [67, 67], [7, 8]), ...KUTU3(['wool', 8], [-1, 2], [63, 63], [6, 8]), ...LAMBA(['wool', 5])];
const YOLCU = (x, z, an, k = 0, ek = {}) => ({tur: 'villager', x, z, yon: 180, bas: `${an}+${k}`, yol: [[`${an}+${k}`, 1 + (x - 1) * 0.6, 4.8], [`${an}+${k + 22}`, x, z]], ...ek});

export default ders({
  slug: 'sinir-durumlari', no: 67, seviye: 'zor', baslik: 'Sınır durumları',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'esit', on: 0.9, art: 1.1, c: [
      'Bu kod yaralı zombiye iki saniye sonra can veriyor. Çalıştırıyorum, bekliyorum.', ['İyileşti, güzel.', null, 0.2],
      ['Şimdi muzırlık yapıyorum. Kod beklerken zombiyi dünyadan sileceğim.', null, 0.2],
      ['Zombi yok oldu! Kod döndü, baktı, hedef gitti dedi. Hiç şaşırmadı.', null, 0.4],
    ], i: [
      ['@0:zombiye', 'fare', 'oyun'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@1:iyileşti', 'fare', 'sohbet'], ['@2:kod', 'ekle', 20, '    c.scheduleScript(20, function () { z.remove(); });'], ['@2:sileceğim', 'tikla', 'calistir'], ['@3:hedef', 'fare', 'sohbet'], ['@3:hiç', 'kutla', 'sohbet'],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste suçluyu kalabalıkta aradın. Bugün en sevdiği yere bakıyoruz, kenarlara.',
      'Boş bir listeye, listenin son elemanına ve ortadan kaybolan bir zombiye bakacağız.',
    ], perde: {gorsel: GIRIS(67, 'Zor', 'Sınır durumları', [['Liste boşsa ne olur?', '@1:boş'], ['Son elemana sıra geliyor mu?', '@1:son'], ['Beklerken kaybolan zombi', '@1:kaybolan']])}},
    {ad: 'asansor', kisim: 'anlat', bolum: 'Beş soru', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Asansör müfettişi asansörü iki kişiyle deneyip gitmez. Ona beş soru sorar.',
      'Hiç yoksa? Kabin bomboş. Bir tane varsa? Tek yolcu bindi.',
      'Tam sınırdaysa? Dört kişilik kabinde tam dört kişi. Çok fazlaysa? İki kişi daha sıkıştı, alarm!',
      'Son soru en sinsisi, kaybolduysa? Kapı kapanırken biri indi. Asansör onu hâlâ taşıdığını sanıyor.',
      'Sen de yazdığın her fonksiyona bu beş soruyu sor.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 50, w: 1740, h: 740, ad: 'Asansör', gir: 2, bak: [[0, 1, 1.4, 0, 0], ['@0:beş', 1, 1.4, 0, 0], ['@1', 1, 2.9, 0, 0]],
        ek: [[0, BINA], ['@2:iki', LAMBA('redstone_block')], ['@3', LAMBA(['wool', 5])], ['@3:kapı', KANAT('iron_block', [-1, 2])], ['@3:biri+14', KANAT('iron_block', [0, 1])]],
        canlilar: [{tur: 'villager', x: 0.4, z: 7.6, yon: 180, bit: '@1-6'}, {tur: 'villager', x: 1.7, z: 7.8, yon: 172, bit: '@1-6'}, YOLCU(0.5, 7.7, '@1:tek'), YOLCU(1.6, 7.9, '@2:dört'), YOLCU(-0.5, 7.9, '@2:dört', 5), YOLCU(2.5, 7.7, '@2:dört', 10, {bit: '@3:kapı'}), YOLCU(0, 6.9, '@2:iki', 0, {bit: '@3-4'}), YOLCU(2.1, 6.9, '@2:iki', 5, {bit: '@3-4'}), {tur: 'villager', x: 4.2, z: 5.2, yon: 165, bas: '@3:kapı', yol: [['@3:kapı', 1.6, 6.9], ['@3:kapı+16', 1.6, 5.3], ['@3:kapı+34', 4.2, 5.2]], unlem: '@3:asansör'}]},
      ...[['İki kişiyle çalışıyor', '@0:iki', '@0:beş', undefined], ['Müfettişin beş sorusu', '@0:beş', '@1', 'yesil'], ['Hiç yoksa?', '@1', '@1:bir', 'mavi'], ['Bir tane varsa?', '@1:bir', '@2', 'mavi'], ['Tam sınırdaysa?', '@2', '@2:çok', 'sari'], ['Çok fazlaysa?', '@2:çok', '@3', 'turuncu'], ['Kaybolduysa?', '@3:kaybolduysa', '@4', 'pembe'], ['Beş soru, her fonksiyona', '@4', undefined, 'yesil']].map(([yazi, an, son, r]) => ({t: 'buyuk', x: 90, w: 1740, y: 830, yazi, punto: 130, r, an, son})),
    ]}},
    {ad: 'fiyat', kisim: 'anlat', bolum: 'Tam sınırda', gosteri: true, adim: 1, kod: FIYAT, ortam: {}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Tam sınırı oyunda görelim. Kılıç yirmi altın, bende otuz var. Aldım.', null, 0.2],
      ['Şimdi tam yirmi altınım olsun. Paran yetmiyor diyor, oysa yetiyor!', null, 0.3],
      ['Suçlu tek işaret. Büyüktür, tam yirmiyi dışarıda bırakıyor. Yanına eşittir koyuyorum. Kılıç benim.', null, 0.2],
    ], i: [
      ['@0:yirmi', 'fare', '7:20'], ['@0:otuz', 'fare', '5:30'], ['@0:var', 'tikla', 'calistir'], ['@0:aldım', 'fare', 'sohbet'], ['@1:tam', 'degistir', 5, '30', '20'], ['@1:olsun', 'tikla', 'calistir'], ['@1:diyor', 'fare', 'sohbet'],
      ['@2:suçlu', 'fare', '7:>'], ['@2:suçlu', 'etiket', '7:para > 20', '20 > 20 olmaz', 'pembe', '@2:yanına'], ['@2:yanına', 'degistir', 7, '>', '>='], ['@2:koyuyorum', 'tikla', 'calistir'], ['@2:benim', 'kutla', 'sohbet'],
    ]},
    {ad: 'oy', kisim: 'anlat', bolum: 'Hiç yoksa', gosteri: true, adim: 1, kod: OY(3, 4), ortam: {}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Sıra boş kabinde. Bu kod oylama yapıyor. Dört oydan üçü evet, yüzde yetmiş beş.', null, 0.2],
      [...NAN('Peki kimse oy vermediyse? Ekrana NaN yazdı. Kırmızı hata da yok, sessizce saçmaladı.'), 0.3],
    ], i: [
      ['@0:dört', 'fare', '6:4'], ['@0:üçü', 'fare', '5:3'], ['@0:evet', 'tikla', 'calistir'], ['@0:yetmiş', 'fare', 'sohbet'], ['@1:peki', 'kod', OY(0, 0)], ['@1:kimse', 'fare', '6:0'], ['@1:vermediyse', 'tikla', 'calistir'], ['@1:yazdı', 'fare', 'sohbet'],
    ]},
    {ad: 'sifir', kisim: 'anlat', gosteri: true, adim: 1, kod: OY(0, 0), ortam: {}, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Sıfır elmayı sıfır çocuğa paylaştır desem, bana gülersin. Bu sorunun cevabı yok.',
      NAN('Kod ise gülmez, NaN der. Sayı değil demektir.'),
      NAN('Üstelik bulaşır. Beş eklersin, yine NaN. Yüzle çarparsın, yine NaN.'),
    ], perde: {gorsel: [
      {t: 'buyuk', y: 90, yazi: '0 elma ÷ 0 çocuk = ?', punto: 130, r: 'mavi', an: 4, son: '@1-4'}, {t: 'buyuk', y: 420, yazi: 'Cevabı yok', punto: 150, r: 'pembe', an: '@0:cevabı', son: '@1-4'},
      {t: 'kod', x: 460, y: 80, w: 1000, punto: 110, r: 'pembe', an: '@1', satirlar: ['0 / 0 = NaN']}, {t: 'buyuk', y: 340, yazi: 'NaN: sayı değil', punto: 120, r: 'sari', an: '@1:sayı'},
      {t: 'kod', x: 460, y: 560, w: 1000, punto: 100, r: 'turuncu', an: '@2:beş', satirlar: ['NaN + 5 = NaN']}, {t: 'kod', x: 460, y: 800, w: 1000, punto: 100, r: 'turuncu', an: '@2:yüzle', satirlar: ['NaN * 100 = NaN']},
    ]}},
    {ad: 'oysa', kisim: 'anlat', gosteri: true, adim: 1, kod: OY(0, 0), ortam: {}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Çaresi, bölmeden önce sormak. Hiç oy yoksa cevabı ben veriyorum ve çıkıyorum. Bölme satırına hiç gelinmiyor.', null, 0.3],
    ], i: [['@0:bölmeden', 'fare', '8:evet / oy'], ['@0:sormak', 'ekle', 7, '    ' + OYSA], ['@0:çıkıyorum', 'tikla', 'calistir'], ['@0:gelinmiyor', 'fare', 'sohbet'], ['@0:gelinmiyor', 'kutla', 'sohbet']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu fonksiyon ortalama puanı buluyor, ama henüz kimse oynamamış.',
      'Liste boşken cevap sıfır olsun. Tek puanda da, çok puanda da doğru çalışmaya devam etsin.',
    ], i: [['@0:ortalama', 'fare', '1:ortalama'], ['@0:henüz', 'fare', '12:[]'], ['@1:boşken', 'fare', '3:var'], ['@1:boşken', 'isaret', '3:var toplam = 0;']]},
    // ---- Son eleman ----
    {ad: 'katlar', kisim: 'anlat', bolum: 'Son eleman', gosteri: true, adim: 2, kod: B2, ortam: {}, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Yine asansördeyiz. Üç katlı binanın düğmeleri sıfır, bir ve iki.',
      ['Üç numaraya basarsan kapı boşluğa açılır. Kod buna undefined der.', 'Üç numaraya basarsan kapı boşluğa açılır. Kod buna andifaynd der.'],
      'Üç eleman var, ama üç numara yok. Son numara hep uzunluğun bir eksiğidir.',
    ], perde: {gorsel: [
      {t: 'kod', x: 310, y: 50, w: 1300, punto: 76, r: 'mavi', an: 4, satirlar: ['["apple", "bread", "arrow"]']},
      ...[['düğme 0 → "apple"', '@0:sıfır', 'yesil'], ['düğme 1 → "bread"', '@0:bir', 'yesil'], ['düğme 2 → "arrow"', '@0:iki', 'yesil'], ['düğme 3 → undefined', '@1:boşluğa', 'pembe']].map(([yazi, an, r], i) => ({t: 'buyuk', x: 310, w: 1300, y: 250 + i * 150, yazi, punto: 104, kod: true, r, an})),
      {t: 'buyuk', x: 310, w: 1300, y: 890, yazi: 'uzunluk 3, son numara 2', punto: 110, r: 'mavi', an: '@2'},
    ]}},
    {ad: 'carp', kisim: 'anlat', gosteri: true, adim: 2, kod: B2, ortam: {}, duzen: 'tahta', on: 0.4, art: 1, c: [
      ['Rastgele düğmeye Math.random basar. Sıfırla bir arasında bir sayı verir, ama bir hiç gelmez.', 'Rastgele düğmeye Met rendım basar. Sıfırla bir arasında bir sayı verir, ama bir hiç gelmez.'],
      'Üçle çarpar, aşağı yuvarlarsan yalnız sıfır, bir ya da iki çıkar.',
      'Dörtle çarparsan arada sırada üç de çıkar. Kapı yine boşluğa!',
    ], perde: {gorsel: [
      {t: 'kod', x: 460, y: 780, w: 1000, punto: 100, r: 'mavi', an: 4, son: '@2-4', satirlar: ['Math.random()']},
      ...[['0,10', '0,30', '0', '@1:sıfır'], ['0,50', '1,50', '1', '@1:bir'], ['0,99', '2,97', '2', '@1:iki']].flatMap(([a, b, kat, an], i) => [[a, `@0:sıfırla+${i * 12}`, `@1:üçle+${i * 6}`, 'mavi'], [`${a} × 3 = ${b}`, `@1:üçle+${i * 6}`, an, undefined], [`${a} × 3 = ${b} → ${kat}`, an, undefined, 'yesil']].map(([yazi, bas, son, r]) => ({t: 'buyuk', x: 130, w: 1660, y: 70 + i * 210, yazi, punto: 120, kod: true, r, an: bas, son}))),
      {t: 'buyuk', x: 130, w: 1660, y: 770, yazi: '0,99 × 4 = 3,96 → 3', punto: 120, kod: true, r: 'pembe', an: '@2:dörtle', alt: '3 numara yok!', altAn: '@2:kapı'},
    ]}},
    {ad: 'cek', kisim: 'anlat', gosteri: true, adim: 2, kod: CEK, ortam: {}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Yüz kez çektirelim. Üç eşya var, kod dörtle çarpıyor. Yüz çekilişin çeyreği boşa gitti!', null, 0.3],
      ['Bir azını, ikiyi deniyorum. Boşa giden yok, ama kalkan sıfırda kaldı. Bu daha sinsi, kimse fark etmez.', null, 0.3],
      ['Üç yazıyorum. Herkese sıra geldi, boşa giden de yok. Eleman kaç taneyse, o kadarla çarp.', null, 0.3],
    ], i: [
      ['@0:üç', 'fare', '5:LISTE'], ['@0:dörtle', 'fare', '9:4'], ['@0:çarpıyor', 'tikla', 'calistir'], ['@0:boşa', 'fare', 'sohbet'], ['@1:ikiyi', 'degistir', 9, '* 4', '* 2'], ['@1:deniyorum', 'tikla', 'calistir'], ['@1:kalkan', 'fare', 'sohbet'],
      ['@2:üç', 'degistir', 9, '* 2', '* 3'], ['@2:yazıyorum', 'tikla', 'calistir'], ['@2:herkese', 'fare', 'sohbet'], ['@2:eleman', 'etiket', '9:* 3', 'eleman sayısı', 'yesil', '@son'], ['@2:eleman', 'fare', '9:3'],
    ]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 2, kod: ODA, ortam: {}, duzen: 'kod', c: [['Küçük bir deneme. Bu kod üç odayı yazıyor, sonra bir de undefined yazıyor. Suçlu hangi satır? Üstüne dokun.', 'Küçük bir deneme. Bu kod üç odayı yazıyor, sonra bir de andifaynd yazıyor. Suçlu hangi satır? Üstüne dokun.']],
      dokun: {dogru: ['7:for (var i = 0; i <= ODALAR.length; i++)'], yakin: ['9:p.send("Oda: " + ODALAR[i]);'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      ['Sıra sende. Bu ödül makinesi dört seferde bir undefined veriyor. Boşluğa açılan düğmeyi kaldır.', 'Sıra sende. Bu ödül makinesi dört seferde bir andifaynd veriyor. Boşluğa açılan düğmeyi kaldır.'],
      ['Boş kabini de unutma. Liste boşsa null dönsün.', 'Boş kabini de unutma. Liste boşsa nal dönsün.'],
    ], i: [['@0:ödül', 'fare', '1:ODULLER'], ['@0:boşluğa', 'fare', '5:Math'], ['@0:boşluğa', 'isaret', '5:'], ['@1:liste', 'fare', '4:{']]},
    // ---- Ortadan kaybolan ----
    {ad: 'iksir', kisim: 'anlat', bolum: 'Kaybolan hedef', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Geriye kapı kapanırken inen yolcu kaldı. Şifacı, iksiriyle iki saniye sonra zombinin yanında olacak.',
      'O yürürken zombi yok oldu. Sen beklerken dünya durmaz.',
      'Kutu bundan habersiz, eski zombiyi tutuyor. Şifacı iksiri boşluğa döküyor!',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 60, w: 1740, h: 740, ad: 'Çayır', gir: 2, bak: [[0, 0.5, 2.6, 0, 3]], ek: [[0, KUTU3('air', [-8, 9], [64, 70], [1, 9])]], canlilar: [{tur: 'zombie', x: -1.8, z: 6.2, yon: 190, bit: '@1:yok'}, {tur: 'villager', x: -0.4, z: 6, yon: -100, yol: [['@0:şifacı', 4.6, 6.2], ['@0:olacak', 3, 6.1], ['@1:durmaz', -0.4, 6]], unlem: '@2:döküyor'}], parcacik: [['@1:yok', 'cloud', -1.8, 65, 6.2, 30, 0.6, 0.1], ['@2:döküyor', 'splash', -1.6, 65.2, 5.9, 60, 0.4, 0.1], ['@2:döküyor+10', 'splash', -1.6, 65.2, 5.9, 60, 0.4, 0.1]]},
      ...[['40 tick sonra iyileştir', '@0:iki', '@1:sen', 'sari'], ['Dünya beklemez', '@1:sen', '@2', 'pembe'], ['z hâlâ eski zombi', '@2', undefined, 'mavi']].map(([yazi, an, son, r]) => ({t: 'buyuk', x: 90, w: 1740, y: 840, yazi, punto: 124, r, an, son})),
    ]}},
    {ad: 'domuz', kisim: 'anlat', gosteri: true, adim: 3, kod: DOMUZ(), ortam: AGIL, duzen: 'esit', on: 0.5, art: 1, c: [
      'Aynısı bir domuzun başına gelsin. İki saniye sonra iyileşecek, ama yarı yolda siliniyor. Çalıştırıyorum, işte domuz.',
      'Domuz gitti, kod ise iyileşti yazdı. Hangi domuz? Ortada domuz yok!',
      ['Uyanan iş, ilk olarak sunucuya sorsun. Bu kimlikte biri hâlâ burada mı? Yoksa haber verip çıksın.', null, 0.3],
      ['Şimdi yeniden çalıştırıyorum. Domuz geldi, gidiyor.', null, 0.2], 'Kod baktı, domuz gitmiş dedi. Artık doğruyu söylüyor.',
    ], i: [
      ['@0:domuzun', 'fare', '5:"pig"'], ['@0:siliniyor', 'fare', '7:remove'], ['@0:iyileşecek', 'fare', '10:setHp'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@1:iyileşti', 'fare', 'sohbet'], ['@1:hangi', 'fare', 'oyun'],
      ['@2', 'duzen', 'kod'], ['@2:uyanan', 'kod', DOMUZ(...YOKSA)], ['@2:sunucuya', 'fare', '10:getServer'], ['@2:kimlikte', 'fare', '10:getUniqueId'], ['@2:hâlâ', 'etiket', '10:entityExists', 'hâlâ var mı?', 'yesil', '@2:haber'], ['@2:haber', 'fare', '12:Domuz'], ['@2:çıksın', 'fare', '13:return'], ['@3', 'duzen', 'esit'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@4:gitmiş', 'fare', 'sohbet'], ['@4:artık', 'kutla', 'sohbet'],
    ]},
    {ad: 'ikiyol', kisim: 'anlat', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.4, art: 1.1, c: [
      'Gitmenin iki yolu var. Silinen zombinin son canı kutuda kalır, ama kendisi dünyada yoktur.',
      'Ölen zombinin canı sıfırdır, ama bir saniye kadar yerde yatar, dünyada görünür.',
      'Tek soru birini kaçırır. İkisini birden sor, biri bile evetse çık.',
    ], perde: {gorsel: [
      {t: 'buyuk', x: 130, w: 1660, y: 380, yazi: 'Zombi iki türlü gider', punto: 130, an: 4, son: '@0:silinen-4'},
      ...[['Silinen zombi', 'canı kutuda hâlâ 5', 'canı 5, dünyada yok', '@0:silinen', '@0:canı', '@0:yoktur'], ['Ölen zombi', 'canı artık 0', 'canı 0, dünyada var', '@1:ölen', '@1:sıfırdır', '@1:görünür']].flatMap(([ad, can, ikisi, a, b, c], i) => [
        {t: 'buyuk', x: 130, w: 1660, y: 50 + i * 370, yazi: ad, punto: 130, r: 'mavi', an: a}, {t: 'buyuk', x: 130, w: 1660, y: 215 + i * 370, yazi: can, punto: 110, r: 'sari', an: b, son: c}, {t: 'buyuk', x: 130, w: 1660, y: 215 + i * 370, yazi: ikisi, punto: 110, r: 'sari', an: c}]),
      {t: 'kod', x: 260, y: 830, w: 1400, punto: 80, r: 'yesil', an: '@2:ikisini', satirlar: ['canı bitti || dünyada yok']},
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Zamanlanan işin en başında iki soruyu birden sor.',
      'Zombi gittiyse oyuncuya hedef gitti yaz ve çık. Yaşıyorsa alttaki iki satır zaten işini yapıyor.',
    ], i: [['@0:zamanlanan', 'fare', '21:scheduleScript'], ['@0:başında', 'isaret', '22:{'], ['@1:hedef', 'fare', 'gorev'], ['@1:alttaki', 'fare', '23:setHp']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Hiç yoksa, bir tane varsa, tam sınırdaysa, çok fazlaysa, kaybolduysa.',
      'Son sıra numarası, uzunluğun bir eksiği.',
      'Bekleyip dönen iş de etrafına bakmadan işe başlamaz.',
    ], perde: {gorsel: OZET([['Hiç yoksa? Bir tane varsa?', '@0:hiç'], ['Tam sınırdaysa? Çok fazlaysa?', '@0:tam'], ['Kaybolduysa?', '@0:kaybolduysa'], ['Son numara = uzunluk - 1', '@1'], ['Beklediysen yeniden sor.', '@2']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Müfettiş raporunu imzaladı, eline sağlık! Bir script yayınlamadan önce bu beş soruyu kâğıda yaz, her birini oyunda bir kez dene.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', baska: false, tani: {degismedi: 's1-ayni', eksik: 's1-izle', hicsohbet: 's1-izle'},
      durum: [
        {hata: null, kod: 'if\\s*\\(\\s*liste\\.length\\s*=\\s*0', ad: 's1-esittir', yer: '~if (liste', yazi: 'Sormak için === yazılır.'}, {hata: null, kod: 'if\\s*\\(\\s*(!\\s*liste\\s*\\)|liste\\s*={2,3})', ad: 's1-liste', yer: '~if (', yazi: 'Uzunluğu soran: liste.length'},
        {hata: null, kod: 'return\\s+toplam[^;]*;\\s*if', ad: 's1-gec', yer: '~if (liste.length', yazi: 'return satırının altı hiç çalışmaz.'}, {kod: 'if\\s*\\([^)]*length[^)]*\\)\\s*\\{?\\s*return\\s*(null|undefined|NaN|"|\'|;)', ad: 's1-deger', yer: '~if (liste.length'}, {yok: 'if|\\?|\\|\\|', kod: 'return\\s*0\\s*;', ad: 's1-hep', yer: '~return 0'},
        {neden: 'ortalama\\(\\[7\\]\\)', kod: 'length\\s*(<=\\s*1|<\\s*2|={2,3}\\s*1)', ad: 's1-tek', yer: '~if (liste.length'}, {kod: 'length\\s*(>|!=)', ad: 's1-ters', yer: '~if (liste.length'}, {kod: 'if\\s*\\([^)]*length[^)]*\\)', yok: 'if\\s*\\([^)]*length[^)]*\\)\\s*\\{?\\s*return|return\\s*0', ad: 's1-don', yer: '~if (liste.length'}, {yok: 'ortalama\\(\\s*\\[\\s*\\]\\s*\\)', ad: 's1-main', yer: '~send("Ortalama'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', baska: false, tani: {degismedi: 's2-ayni', eksik: 's2-izle', hicsohbet: 's2-izle'},
      durum: [
        {hata: null, kod: 'if\\s*\\(\\s*liste\\.length\\s*=\\s*0', ad: 's2-esittir', yer: '~if (liste', yazi: 'Sormak için === yazılır.'}, {kod: 'return\\s*["\']null["\']', ad: 's2-tirnak', yer: '~null', yazi: 'null tırnaksız yazılır.'}, {kod: 'return\\s+liste\\[[^;]*;\\s*if', ad: 's2-gec', yer: '~if (liste', yazi: 'return satırının altı hiç çalışmaz.'},
        {kod: 'Math\\.(round|ceil)', ad: 's2-yuvarla', yer: '~Math.r', yazi: 'Aşağı yuvarlayan: Math.floor'}, {yok: 'floor|parseInt|~~|\\|\\s*0', ad: 's2-kusur', yer: '~return liste['}, {kod: 'random\\(\\)\\s*\\*\\s*liste\\.length\\s*-\\s*1', ad: 's2-eksidis', yer: '~return liste['}, {kod: 'liste\\.length\\s*-\\s*1', ad: 's2-eksi', yer: '~return liste['},
        {kod: 'if\\s*\\([^)]*length[\\s\\S]*liste\\.length\\s*\\+\\s*1', ad: 's2-arti', yer: '~liste.length + 1', iyi: true}, {kod: 'liste\\.length\\s*\\+\\s*1', ad: 's2-ayni', yer: '~liste.length + 1'}, {neden: 'seçim', ad: 's2-izle', yer: '~return liste['}, {neden: 'sec\\(\\[\\]\\)', kod: 'if\\s*\\([^)]*length', ad: 's2-null', yer: '~if ('}, {neden: 'sec\\(\\[\\]\\)', ad: 's2-bos', yer: '~function sec', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni', eksik: 's3-izle', hicsohbet: 's3-izle'},
      durum: [
        {hata: null, kod: 'isDead', ad: 's3-isdead', yer: '~isDead', yazi: 'Can: z.getHp()'}, {hata: null, kod: 'entityExists\\(\\s*z\\s*\\)', ad: 's3-kimlik', yer: '~entityExists', yazi: 'Kimlik: z.getUniqueId()'}, {hata: null, kod: '(entityExists|getHp)[\\s\\S]*scheduleScript', ad: 's3-erken', yer: '~scheduleScript'}, {hata: null, kod: 'Zombi iyileşti[\\s\\S]*(entityExists|getHp)', ad: 's3-gec', yer: '~z.setHp(20)'},
        {hata: null, kod: 'scheduleScript[\\s\\S]*if\\s*\\(\\s*(!\\s*z\\s*[)|&]|z\\s*={2,3}\\s*null)', ad: 's3-null', yer: '~entityExists'}, {kod: 'entityExists', yok: '!\\s*c2?\\.getServer|entityExists[^;{]*(false|!)', ad: 's3-unlem', yer: '~entityExists', yazi: 'Başına ünlem koyunca: yoksa.'}, {neden: 'dünyadan silindi', kod: '&&[^;{]*entityExists|entityExists[^;{]*&&', ad: 's3-ve', yer: '~&&', yazi: 'Biri yeterse: ||'},
        {neden: 'dünyadan silindi', kod: 'getHp', yok: 'entityExists', ad: 's3-yalnizcan', yer: '~getHp', iyi: true}, {kod: 'entityExists', yok: 'hedef gitti', ad: 's3-mesaj', yer: '~entityExists', yazi: 'Mesaj: Hedef gitti.'}, {neden: 'Ölü zombi iyileşti', ad: 's3-cik', yer: '~Hedef gitti', yazi: 'Altına return; gelir.'}, {neden: 'yaşıyordu', kod: 'Hedef gitti', ad: 's3-yasiyor', yer: '~getHp'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Küçük eşit yazınca üç numaraya da gidiyor. Yalnız küçüktür, son odada durur.'], i: [['@0:küçük', 'fare', '7:<=']]},
    'dokun-yakin': {c: ['Bu satır, kendisine verilen numarayı yazıyor. Fazla numarayı üreten hangisi?'], i: [['@0:fazla', 'odak', [7]]]},
    'dokun-uzak': {c: ['Orası değil. Oda numaralarını sayan satıra bak, nerede durduğunu o söylüyor.'], i: [['@0:sayan', 'odak', [7]]]},
    // 1: hiç yoksa
    's1-dogru': {c: ['Boş listenin de artık bir cevabı var, sıfır. Tek puan ve çok puan da doğru çıktı.'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ayni': {c: [NAN('Hâlâ NaN yazıyor, çünkü sıfırı sıfıra bölüyor. Bölmeden önce, en üste, liste boş mu diye soran satırı ekle.')], i: [['@0:hâlâ', 'fare', 'sohbet'], ['@0:üste', 'isaret', '3:']]},
    's1-esittir': {c: ['Tek eşittir sormaz, uzunluğu sıfır yapar. Yani listeyi boşaltır! Sormak için üç eşittir yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-liste': {c: ['Boş da olsa liste yine bir listedir, sıfıra eşit olmaz. Kendisine değil, uzunluğuna bak.'], i: [['@0', 'isaret', '$yer']]},
    's1-gec': {c: ['Satırın doğru, yeri geç kalmış. Bölme yapılıp çıkıldıktan sonra kimse onu okumuyor. En üste taşı.'], i: [['@0:satırın', 'isaret', '$yer'], ['@0:üste', 'fare', '3:']]},
    's1-deger': {c: ['Soru doğru yerde. Yalnız, görev boş listede sıfır istiyor. Dönen değeri tırnaksız sıfır yap.'], i: [['@0:dönen', 'isaret', '$yer']]},
    's1-hep': {c: ['Şimdi herkesin ortalaması sıfır oldu. Sıfırı yalnız liste boşken döndür, başına şartını koy.'], i: [['@0:başına', 'isaret', '$yer']]},
    's1-tek': {c: ['Boş liste tamam. Ama tek kişi oynayınca onun puanı da sıfıra düşüyor. Şart yalnız sıfır eleman için olsun.'], i: [['@0:şart', 'isaret', '$yer']]},
    's1-ters': {c: ['Şart ters kurulmuş, dolu listeye sıfır diyor. Uzunluk sıfıra eşitse diye sor.'], i: [['@0', 'isaret', '$yer']]},
    's1-don': {c: ['Soruyu sordun, ama fonksiyondan çıkmadın. Kod aşağı inip yine bölüyor. Şartın yanına sıfırı döndüren sözü yaz.'], i: [['@0:şartın', 'isaret', '$yer']]},
    's1-main': {c: ['Listeyi doldurunca sorun gizlenir, çözülmez. Bir gün yine boş gelir. Listeyi boş bırak, fonksiyonu düzelt.'], i: [['@0:listeyi', 'isaret', '$yer'], ['@0:fonksiyonu', 'fare', '1:ortalama']]},
    's1-izle': {c: ['Boş listede cevap hâlâ sıfır değil. En üstte uzunluğa bak, sıfırsa hemen sıfır döndür.'], i: [['@0:üstte', 'isaret', '3:']]},
    's1-ipucu': {c: ['Oylamayı hatırla. Hiç oy yoksa bölmeye hiç gelmeden çıkmıştık. Burada da liste boşsa aynısını yap.'], i: [['@0:burada', 'isaret', '3:']]},
    's1-ipucu2': {c: ['En üste tek satır yeter. Listenin uzunluğu sıfıra eşitse, sıfır döndür.'], i: [['@0:tek', 'isaret', '3:']]},
    's1-goster': {gosteri: true, kod: B1, ortam: {}, c: [['En üste geliyorum. Listenin uzunluğu sıfırsa, sıfır dön.', null, 0.3], ['Çalıştırıyorum. Ortalama sıfır, bölme satırına hiç uğramadı.', null, 0.2]],
      i: [['@0:listenin', 'ekle', 2, '    ' + BOSSA + '\n'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:ortalama', 'fare', 'sohbet']]},
    // 2: son eleman
    's2-dogru': {c: ['Üç yüz kez denendi, bir kez bile boşluğa açılmadı. Üç ödüle de sıra geldi.'], i: [['@0', 'kutla', 'sohbet']]},
    's2-ayni': {c: ['Şansın iyiyse doğru görünür, ama arada bir boş geliyor. Çarpana bak, bir fazlası var.'], i: [['@0:çarpana', 'isaret', '5:liste.length + 1']]},
    's2-esittir': {c: ['Tek eşittir listeyi boşaltır, bütün ödüller gider! Sormak için üç eşittir yaz.'], i: [['@0', 'isaret', '$yer']]},
    's2-tirnak': {c: [['Tırnak içinde bir yazı olur. Hiçbir şey demek için null tırnaksız yazılır.', 'Tırnak içinde bir yazı olur. Hiçbir şey demek için nal tırnaksız yazılır.']], i: [['@0', 'isaret', '$yer']]},
    's2-gec': {c: ['Boş liste sorusu seçimden sonra kalmış, kod oraya hiç inmiyor. Onu en üste taşı.'], i: [['@0', 'isaret', '$yer']]},
    's2-yuvarla': {c: ['Bu, yukarı da yuvarlıyor, yine üç numara çıkabiliyor. Aşağı yuvarlayana geri dön.'], i: [['@0', 'isaret', '$yer']]},
    's2-kusur': {c: ['Yuvarlama gitmiş. Bir buçuk numaralı eleman olmaz, hep boş gelir. Aşağı yuvarlamayı geri koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-eksidis': {c: ['Çarptıktan sonra bir çıkarıyorsun, bazen sıfırın altına iniyor. Eksi biri sil, yalnız uzunluk kalsın.'], i: [['@0', 'isaret', '$yer']]},
    's2-eksi': {c: ['Boş gelmiyor artık, ama son ödül olan oka hiç sıra gelmiyor. Eksi biri de sil, yalnız uzunlukla çarp.'], i: [['@0:son', 'fare', '1:"arrow"'], ['@0:eksi', 'isaret', '$yer']]},
    's2-arti': {c: ['Boş liste tamam. Çarpan ise hâlâ bir fazla, üç numara çıkıyor. Artı biri sil.'], i: [['@0:artı', 'isaret', '$yer']]},
    's2-null': {c: [['Boş listeyi soruyorsun, güzel. Yalnız, oradan null dönmesi gerek.', 'Boş listeyi soruyorsun, güzel. Yalnız, oradan nal dönmesi gerek.']], i: [['@0:oradan', 'isaret', '$yer']]},
    's2-bos': {c: [['Çarpan tamam, herkese sıra geliyor! Geriye boş liste kaldı. En üste, boşsa null döndüren satırı ekle.', 'Çarpan tamam, herkese sıra geliyor! Geriye boş liste kaldı. En üste, boşsa nal döndüren satırı ekle.']], i: [['@0:üste', 'isaret', '$yer']]},
    's2-izle': {c: ['Bazı çekilişler listenin dışına düşüyor. Üç elemanda çıkabilecek numaralar yalnız sıfır, bir ve iki olsun.'], i: [['@0:numaralar', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Yüz çekilişi hatırla. Üç eşyada üçle çarpınca herkese sıra gelmişti. Burada üçün yerine ne yazmalı?'], i: [['@0:burada', 'isaret', '5:']]},
    's2-ipucu2': {c: [['Artı biri ve parantezini sil, yalnız uzunluk kalsın. En üste de boş listede null döndüren satırı ekle.', 'Artı biri ve parantezini sil, yalnız uzunluk kalsın. En üste de boş listede nal döndüren satırı ekle.']], i: [['@0:artı', 'isaret', '5:'], ['@0:üste', 'fare', '4:{']]},
    's2-goster': {gosteri: true, kod: B2, ortam: {}, c: [['Çarpandaki fazlayı siliyorum. Üç elemanda çarpım üçe hiç ulaşmaz.', null, 0.2], ['En üste boş liste sorusu. Liste boşsa null dön.', 'En üste boş liste sorusu. Liste boşsa nal dön.', 0.3], ['Çalıştırıyorum. Artık her seferinde bir ödül var.', null, 0.2]],
      i: [['@0:fazlayı', 'degistir', 5, '(liste.length + 1)', 'liste.length'], ['@1:boş', 'ekle', 4, '    ' + NULLSA + '\n'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:ödül', 'fare', 'sohbet']]},
    // 3: beklerken kaybolan
    's3-dogru': {c: ['Zombi yaşıyorsa iyileşiyor, gittiyse kodun bunu anlıyor. Beklerken dünya değişebilir, sen hazırsın.'], i: [['@0', 'kutla', 'oyun']]},
    's3-ayni': {c: ['Zombi buradayken güzel çalışıyor. Ama beklerken giderse, kod yine iyileşti yazıyor. İşin başına soruyu ekle.'], i: [['@0:başına', 'isaret', '22:']]},
    's3-isdead': {c: ['Mappet’te öldü mü diye soran hazır bir emir yok. Canına bak, bir de sunucuya dünyada var mı diye sor.'], i: [['@0', 'isaret', '$yer']]},
    's3-kimlik': {c: ['Sunucu varlığın kendisini değil, kimlik numarasını ister. Parantezin içinde z’nin kimliğini isteyen emri kullan.'].map((x) => [x, x.replace('z’nin', 'zenin')]), i: [['@0', 'isaret', '$yer']]},
    's3-erken': {c: ['Soruyu yola çıkmadan soruyorsun, zombi o an zaten burada. İki saniye sonra sor, zamanlanan işin içinde.'], i: [['@0:zamanlanan', 'isaret', '$yer']]},
    's3-gec': {c: ['Soru en sona kalmış, o zamana kadar iyileşti yazısı çıkıyor. İşin en başına taşı.'], i: [['@0:başına', 'isaret', '$yer']]},
    's3-null': {c: ['Zombi gidince kutu boşalmaz, eskisini tutmaya devam eder. Kutuya değil, sunucuya sor. Dünyada hâlâ var mı?'], i: [['@0:sunucuya', 'fare', 'gorev']]},
    's3-unlem': {c: ['Ters oldu. Zombi dünyadaysa hedef gitti diyor. Sunucuya soran kısmın başına ünlem koy, yoksa demek olsun.'], i: [['@0:başına', 'isaret', '$yer']]},
    's3-ve': {c: ['İki soruya birden evet gerekiyor şimdi. Silinen zombinin canı ise kutuda beş kalır. Biri yetsin, araya veya işareti koy.'], i: [['@0:araya', 'isaret', '$yer']]},
    's3-yalnizcan': {c: ['Ölen zombiyi yakalıyor. Silinen ise canı beşken yok oluyor. Yanına, dünyada yok mu sorusunu da ekle.'], i: [['@0:yanına', 'isaret', '$yer']]},
    's3-mesaj': {c: ['Zombinin gittiğini anlıyorsun, güzel. Oyuncuya da hedef gitti yaz.'], i: [['@0:oyuncuya', 'isaret', '$yer']]},
    's3-cik': {c: ['Hedef gitti yazdı, sonra durmayıp iyileşti de yazdı. Mesajın altında fonksiyondan çık.'], i: [['@0:mesajın', 'isaret', '$yer']]},
    's3-yasiyor': {c: ['Zombi sapasağlamken de hedef gitti diyor. Şartı gözden geçir, canı sıfırsa ya da dünyada yoksa.'], i: [['@0:şartı', 'isaret', '$yer']]},
    's3-izle': {c: ['Zombi beklerken gidince kod bunu fark etmiyor. İşin en başında canını ve dünyada olup olmadığını sor.'], i: [['@0:başında', 'isaret', '21:scheduleScript']]},
    's3-ipucu': {c: ['Domuzu hatırla. Uyanan iş ilk olarak sunucuya sordu, yoksa haber verip çıktı. Buna bir de can sorusunu ekle.'], i: [['@0:uyanan', 'fare', '21:scheduleScript']]},
    's3-ipucu2': {c: ['Şart iki parça. Canı sıfır ya da altındaysa, veya sunucuda bu kimlik yoksa. İçinde mesaj ve çıkış olsun.'], i: [['@0:şart', 'isaret', '21:scheduleScript']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, c: [['Uyanınca ilk iş, iki soru birden. Canı bittiyse ya da dünyada yoksa.', null, 0.3], ['Hedef gitti yazıp çıkıyorum. Alttaki satırlara gelinmiyor.', null, 0.2], ['Çalıştırıyorum. Bu zombi yerinde duruyor, o yüzden iyileşiyor.', null, 0.6]],
      i: [['@0', 'duzen', 'kod'], ['@0:ilk', 'kod', C3], ['@0:canı', 'fare', '23:getHp'], ['@0:dünyada', 'fare', '23:entityExists'], ['@1:hedef', 'fare', '25:Hedef'], ['@1:çıkıyorum', 'fare', '26:return'], ['@2', 'duzen', 'esit'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:iyileşiyor', 'fare', 'sohbet']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-esittir', BAS('if (liste.length = 0) return 0;')], ['s1-liste', BAS('if (liste === 0) return 0;')], ['s1-gec', K1([...TOPLA, '', BOL, BOSSA])], ['s1-deger', BAS('if (liste.length === 0) return null;')], ['s1-hep', BAS('return 0;')], ['s1-tek', BAS('if (liste.length <= 1) return 0;')], ['s1-ters', BAS('if (liste.length > 0) return 0;')],
      ['s1-don', K1([...TOPLA, '', 'if (liste.length === 0) toplam = 0;', '', BOL])], ['s1-main', K1([...TOPLA, '', BOL], '[4]')], ['s1-izle', K1([...TOPLA, '', 'return Math.round(toplam / liste.length);'])], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-esittir', K2('if (liste.length = 0) return null;', '', SECIM())], ['s2-tirnak', K2('if (liste.length === 0) return "null";', '', SECIM())], ['s2-gec', K2(SECIM(), NULLSA)], ['s2-yuvarla', K2(NULLSA, '', 'return liste[Math.round(Math.random() * liste.length)];')], ['s2-kusur', K2(NULLSA, '', 'return liste[Math.random() * liste.length];')],
      ['s2-eksidis', K2(NULLSA, '', SECIM('liste.length - 1'))], ['s2-eksi', K2(NULLSA, '', SECIM('(liste.length - 1)'))], ['s2-arti', K2(NULLSA, '', SECIM('(liste.length + 1)'))], ['s2-null', K2('if (liste.length === 0) return 0;', '', SECIM())], ['s2-bos', K2(SECIM())], ['s2-izle', K2(NULLSA, '', SECIM('5'))], ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', C2],
    ],
    3: [
      ['s3-ayni', B3], ['s3-isdead', K3([...SOR('z.isDead()'), ...IYI])], ['s3-kimlik', K3([...SOR('!c2.getServer().entityExists(z)'), ...IYI])], ['s3-erken', K3(IYI, SOR(SART.replace('c2', 'c'), ['p.send("§cHedef gitti.");', 'return;']))], ['s3-gec', K3([...IYI, '', ...SOR()])], ['s3-null', K3([...SOR('!z'), ...IYI])], ['s3-unlem', K3([...SOR(SART.replace('!', '')), ...IYI])],
      ['s3-ve', K3([...SOR(SART.replace('||', '&&')), ...IYI])], ['s3-yalnizcan', K3([...SOR('z.getHp() <= 0'), ...IYI])], ['s3-mesaj', K3([...SOR(SART, ['c2.getSubject().send("Zombi kaçtı.");', 'return;']), ...IYI])], ['s3-cik', K3([...SOR(SART, [GITTI]), ...IYI])], ['s3-yasiyor', K3([...SOR(SART.replace('<= 0', '<= 5')), ...IYI])], ['s3-izle', K3(['z.setHp(18);', ...IYI.slice(1)])],
      ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
