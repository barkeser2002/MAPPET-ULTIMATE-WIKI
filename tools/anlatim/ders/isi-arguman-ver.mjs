// 56. ders: fonksiyonu bir bilgi gibi vermek; herkese(c, is) ve tekrarla(c, kez, ara, is). Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const ic = (s) => s.map((x) => (x ? '    ' + x : x)), DEG = (l, a, b) => l.map((x) => x.replace(a, b));
/** Bir fonksiyonun satırları */
const F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'], ANA = (...s) => F('main(c)', ...s), P = 'var p = c.getSubject();';
/** Bir işi başka fonksiyona verme: VER('herkese(c, ', 'p', ...satırlar) */
const VER = (bas, kutu, ...s) => [`${bas}function (${kutu})`, '{', ...ic(s), '});'];
/** Cümle ve okunuşu */
const O = (t, w) => [t, [[/\btick\b/g, 'tik'], [/\bsize\b/g, 'sayz'], [/\bfor\b/g, 'for']].reduce((s, [a, b]) => s.replaceAll(a, b), t), ...(w ? [w] : [])];
// ---- 1. adım: parantez farkı (soru) ----
const PATLAT = F('patlat(p)', 'p.send("§cGüm!");', 'p.setMotion(0, 1, 0);'), HEMEN = 'patlat(p)', SONRA = 'function (c2) { patlat(p); }', BOMBA = (is = HEMEN) => [...PATLAT, '', ...ANA(P, '', 'p.send("§7Fitil yandı, kaç!");', `c.scheduleScript(40, ${is});`)];
// ---- 2. adım: herkese yap ----
const LISTE = 'var liste = c.getServer().getAllPlayers();', DONGU = (...s) => ['for (var i = 0; i < liste.size(); i++)', '{', ...ic(s), '}'], ISI = 'is(liste.get(i));';
const ANA2 = ANA(...VER('herkese(c, ', 'p', 'p.send("§eEtkinlik başladı!");'), '', ...VER('herkese(c, ', 'p', 'p.giveItem(mappet.createItem("minecraft:apple", 2));')), K2 = (...s) => [...F('herkese(c, is)', LISTE, '', ...s), '', ...ANA2], B2 = K2(), C2 = K2(...DONGU(ISI));
// ---- 3. adım: kaç kez, ne arayla ----
const N1 = '// 1. işi çalıştır: is(c, sira)', N2 = '// 2. sıradaki tur kaldıysa kur: ilk turda ara, sonra ara - 1 tick', YAP = 'is(c, sira);', SURE = 'sira === 0 ? ara : ara - 1', KALDI = 'sira + 1 < kez';
const KUR = (sure = SURE, cagri = 'adim(c2, sira + 1);') => [`c.scheduleScript(${sure}, function (c2)`, '{', '    ' + cagri, '});'], EGER = (sart, ...s) => [`if (${sart})`, '{', ...ic(s), '}'];
const K3 = (ici, main = VER('tekrarla(c, 3, 10, ', 'c, sira', 'c.getSubject().send("§eTur " + (sira + 1));')) => [...F('tekrarla(c, kez, ara, is)', ...F('adim(c, sira)', ...ici), '', 'adim(c, 0);'), '', ...ANA(...main)], TUR = (...kur) => K3([YAP, '', ...kur]), B3 = K3([N1, '', N2]), C3 = TUR(...EGER(KALDI, ...KUR()));
// ---- Gösteriler ----
const SAY = 'c.getSubject().sendTitle("§6" + (5 - sira));', ZIPLAT = 'c.getSubject().setMotion(0, 0.42, 0);', BES = K3([YAP, '', ...EGER(KALDI, ...KUR())], VER('tekrarla(c, 5, 12, ', 'c, sira', SAY));
const SOYLE = 'p.send("§eSepette: §f" + ad);', KOY = 'p.giveItem(mappet.createItem("minecraft:" + ad, 1));', SEPET = (is = SOYLE, ...d) => [...F('sepettekiler(is)', 'var liste = ["apple", "bread", "cookie"];', '', ...d), '', ...ANA(P, '', ...VER('sepettekiler(', 'ad', is))], SDONGU = ['for (var i = 0; i < liste.length; i++)', '{', '    is(liste[i]);', '}'];
const ZIPLA = [...F('zipla(c, sira)', 'c.getSubject().setMotion(0, 0.5, 0);', '', ...EGER('sira + 1 < 4', 'c.scheduleScript(15, function (c2) { zipla(c2, sira + 1); });')), '', ...ANA('zipla(c, 0);')];
const HEDIYE = ANA(LISTE, '', ...DONGU('liste.get(i).send("§eHediye zamanı!");'), '', 'for (var k = 1; k < liste.size(); k++)', '{', '    liste.get(k).giveItem(mappet.createItem("minecraft:cookie", 4));', '}');
const ADLI = (son = '// buraya') => [...F('herkese(c, is)', LISTE, '', ...DONGU(ISI)), '', ...F('selamla(p)', 'p.send("§aSelam, " + p.getName() + "!");', 'p.setMotion(0, 0.5, 0);'), '', ...ANA(son)];
const DANS = [...F('herkese(c, is)', LISTE, '', ...DONGU(ISI)), '', ...K3([YAP, '', ...EGER(KALDI, ...KUR())], VER('tekrarla(c, 4, 15, ', 'c, sira', ...VER('herkese(c, ', 'p', 'p.setMotion(0, 0.5, 0);', 'p.send("§dLa la la " + (sira + 1));')))];
const O2 = {oyuncular: ['Ece', 'Kaan', 'Deniz']}, SADE = {can: 20}, YER = [['@0', 'isaret', '$yer']];

export default ders({
  slug: 'isi-arguman-ver', no: 56, seviye: 'zor', baslik: 'İşi argüman olarak ver',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: BES, ortam: SADE, duzen: 'esit', on: 0.9, art: 1.6, c: [
      ['Bu araca bir iş veriyorsun, onu beş kez yapıyor. Geri saymayı verdim. Beşten başladı!', null, 0.2],
      ['Şimdi yalnız işi değiştiriyorum. Zıpla! Döngüye hiç dokunmadım.', null, 1.2],
    ], i: [['@0:araca', 'fare', '1:tekrarla'], ['@0:geri', 'fare', '23:sendTitle'], ['@0:verdim', 'tikla', 'calistir'], ['@0:başladı', 'fare', 'oyun'], ['@1:işi', 'degistir', 23, SAY, ZIPLAT], ['@1:zıpla', 'tikla', 'calistir'], ['@1:hiç', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste fonksiyona yazı ve sayı verdik. Bugün ona yapacağı işi vereceğiz.',
      'Parantezin farkını göreceğiz, sonra iki araç yazacağız. Biri herkese yapacak, öteki tekrar tekrar yapacak.',
    ], perde: {gorsel: GIRIS(56, 'Zor', 'İşi argüman olarak ver', [['Parantez ne değiştirir', '@1:parantezin'], ['Herkese yapan araç', '@1:herkese'], ['Tekrar tekrar yapan araç', '@1:tekrar']])}},
    {ad: 'bomba', kisim: 'anlat', bolum: 'Vermek mi, çalıştırmak mı', gosteri: true, adim: 2, kod: BOMBA(), ortam: SADE, duzen: 'esit', on: 0.5, art: 0.8, c: [
      'Şakacı bir bomba yazdım. Fitil yanacak, iki saniye sonra patlayacak.',
      ['Çalıştırıyorum. Kaçamadan patladı! Üstelik bir de hata verdi.', null, 0.2],
    ], i: [['@0:fitil', 'fare', '11:Fitil'], ['@0:iki', 'fare', '12:40'], ['@0:patlayacak', 'fare', '12:patlat'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:patladı', 'fare', 'sohbet'], ['@1:hata', 'fare', 'hata']]},
    {ad: 'tarif', kisim: 'anlat', gosteri: true, adim: 2, kod: BOMBA(), ortam: SADE, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Fonksiyonun adı bir tarif kâğıdıdır. Onu birine verebilirsin, zamanı gelince pişirir.',
      'Yanına parantez koyarsan yemek hemen pişer. Elinde de boş bir tabak kalır.',
      'Zamanlayıcı kâğıt bekliyordu, biz ona boş tabağı uzattık.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 110, y: 150, w: 780, baslik: 'patlat', gir: 4, gizle: '@1:elinde-6', isler: [['Güm de', 8], ['Yukarı fırlat', 14]], okuma: [[1, '@1:yemek'], [2, '@1:hemen']]},
      {t: 'kutu', x: 290, y: 130, boy: 400, ad: 'tabak', r: 'pembe', gir: '@1:elinde', goster: '@1:elinde', deger: [['@1:boş', 'undefined']]},
      {t: 'buyuk', x: 970, w: 840, y: 150, yazi: 'patlat', punto: 116, kod: true, r: 'yesil', an: '@0:kâğıdıdır', alt: 'kâğıdın kendisi', altAn: '@0:birine'},
      {t: 'buyuk', x: 970, w: 840, y: 430, yazi: 'patlat(p)', punto: 116, kod: true, r: 'pembe', an: '@1:parantez', alt: 'şimdi pişir', altAn: '@1:hemen'},
      {t: 'buyuk', x: 210, w: 1500, y: 800, yazi: 'Zamanlayıcıya kâğıdı ver', punto: 104, r: 'sari', an: '@2:kâğıt'},
    ]}},
    {ad: 'soru', bolum: 'Kısa soru', soru: 1, duzen: 'soru', on: 0.5, c: ['Kısa bir soru. İyileştir fonksiyonu iki saniye sonra çalışsın istiyorsun. Hangisini yazarsın?']},
    {ad: 'fitil', kisim: 'anlat', gosteri: true, adim: 2, kod: BOMBA(), ortam: SADE, duzen: 'esit', on: 0.5, art: 1.4, c: [
      ['Bombayı da öyle düzeltiyorum. Zamanlayıcıya bir fonksiyon verdim, içindeki parantez sonra işleyecek.', null, 0.2],
      ['Çalıştırıyorum. Fitil yandı, kaç, kaç! Ve güm.', null, 0.2],
      ['Aslında zamanlayıcıya hep iş veriyordun, listeyi süzerken de öyle. Bugün o araçların içini sen yazacaksın.', null, 0.6],
    ], i: [['@0:düzeltiyorum', 'degistir', 12, HEMEN, SONRA], ['@0:içindeki', 'fare', '12:patlat(p)'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:fitil', 'fare', 'sohbet'], ['@1:güm', 'kutla', 'oyun'], ['@2:zamanlayıcıya', 'fare', '12:c.scheduleScript'], ['@2:iş', 'isaret', '12:' + SONRA]]},
    // ---- Herkese yap ----
    {ad: 'hediye', kisim: 'anlat', bolum: 'Yol aynı, iş değişir', gosteri: true, adim: 2, kod: HEDIYE, ortam: O2, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Herkese mesaj, herkese kurabiye. İki iş var diye iki döngü yazmışım.',
      ['Çalıştırıyorum. Mesaj geldi, ama kurabiyem yok! İkinci döngüyü yanlışlıkla birden başlatmışım, ilk oyuncu ben atlandım.', null, 0.2],
      'Aynı döngüyü her iş için yeniden yazarsan, birinde mutlaka böyle bir şey çıkar.',
    ], i: [['@0:mesaj', 'fare', '7:send'], ['@0:kurabiye', 'fare', '12:giveItem'], ['@0:iki#2', 'odak', [5, 10]], ['@1', 'odak', null], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:mesaj', 'fare', 'sohbet'], ['@1:kurabiyem', 'fare', 'hotbar'], ['@1:ikinci', 'fare', '10:k = 1'], ['@1:birden', 'isaret', '10:k = 1', '@2'], ['@2:aynı', 'odak', [5, 10]]]},
    {ad: 'postaci', kisim: 'anlat', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Postacı her sabah aynı yoldan gider. Ece, Kaan, Deniz.',
      'Çantasında mektup varsa herkese mektup, elma varsa herkese elma bırakır. Yol aynı, çantadaki değişir.',
      'Döngü de o yoldur. Onu bir kez yaz, ne yapacağını dışarıdan al.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 110, y: 150, w: 800, baslik: 'Postacının yolu', gir: 4, isler: [['Ece', '@0:ece'], ['Kaan', '@0:kaan'], ['Deniz', '@0:deniz']], okuma: [[1, '@1:mektup'], [2, '@1:mektup+9'], [3, '@1:mektup+18'], [1, '@1:elma'], [2, '@1:elma+9'], [3, '@1:elma+18'], [1, '@2:döngü'], [2, '@2:döngü+10'], [3, '@2:döngü+20']]},
      {t: 'kutu', x: 1190, y: 110, boy: 420, ad: 'çanta', r: 'turuncu', gir: '@1', goster: '@1', gizle: '@2:ne-6', deger: [['@1:mektup', 'mektup'], ['@1:elma', 'elma']]}, {t: 'kutu', x: 1190, y: 110, boy: 420, ad: 'is', r: 'yesil', gir: '@2:ne', goster: '@2:ne', deger: [['@2:dışarıdan', 'fonksiyon']]},
      {t: 'buyuk', x: 940, w: 920, y: 770, yazi: 'Yol: döngü', punto: 96, r: 'sari', an: '@2:yoldur', son: '@2:ne-8'}, {t: 'buyuk', x: 940, w: 920, y: 770, yazi: 'Çantadaki: iş', punto: 96, r: 'yesil', an: '@2:ne'},
    ]}},
    {ad: 'sepet', kisim: 'anlat', gosteri: true, adim: 2, kod: SEPET(), ortam: SADE, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bu fonksiyona bir iş veriyorum, iş diye bir kutuya düşüyor. Kutunun yanına parantez koyunca çalışır.',
      ['Döngüyü yazıyorum. Ortasında tek satır var, işi sıradakiyle çalıştır.', null, 0.2],
      ['Verdiğim iş, adını söylemek. Üçünü de söyledi.', null, 0.2],
      ['Şimdi başka bir iş veriyorum. Çantama koy. Üçü de çantada, döngü aynı döngü!', null, 0.3],
    ].map((x, i) => (i ? x : ['Bu fonksiyona bir iş veriyorum, is adlı kutuya düşüyor. Kutunun yanına parantez koyunca çalışır.', x])), i: [
      ['@0:iş', 'fare', '11:function (ad)'], ['@0:kutuya', 'fare', '1:is'], ['@0:kutuya', 'etiket', '1:is', 'iş bu kutuda', 'yesil', '@1'], ['@1:döngüyü', 'ekle', 4, ic(SDONGU).join('\n')], ['@1:tek', 'fare', '7:is(liste'], ['@1:işi', 'isaret', '7:is(liste[i]);', '@2:söyledi'],
      ['@2:adını', 'fare', '17:p.send'], ['@2:söylemek', 'tikla', 'calistir'], ['@2:üçünü', 'fare', 'sohbet'], ['@3:başka', 'degistir', 17, SOYLE, KOY], ['@3:koy', 'tikla', 'calistir'], ['@3:üçü', 'fare', 'hotbar'], ['@3:aynı', 'kutla', 'hotbar'],
    ]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 2, kod: SEPET(SOYLE, ...SDONGU), ortam: SADE, duzen: 'kod', c: ['Küçük bir deneme. İşi veren satır ile işi çalıştıran satır farklı. Burada işi çalıştıran satır hangisi? Üstüne dokun.'],
      dokun: {dogru: ['7:is(liste[i]);'], yakin: ['15:sepettekiler(function (ad)'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-veren', baska: 'dokun-uzak'}}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Bu araç sunucudaki herkesi dolaşacak. Oyuncu listesi hazır, döngüyü sen yaz.',
      O('Ortasında tek satır olsun, verilen işi sıradaki oyuncuyla çalıştır. Bu listede sayıyı size, sıradakini get verir.'),
    ], i: [['@0:araç', 'fare', '1:herkese'], ['@0:liste', 'fare', '3:liste'], ['@0:döngüyü', 'isaret', '3:var liste'], ['@1:işi', 'fare', '1:is'], ['@1:bu', 'fare', '3:getAllPlayers']]},
    {ad: 'adli', kisim: 'anlat', gosteri: true, adim: 2, kod: ADLI(), ortam: O2, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['İşin kendi adı varsa, yalnız adını vermen yeter. Herkese, selamla. Parantezsiz, çünkü kâğıdı veriyoruz.', null, 0.2],
      ['Çalıştırıyorum. Herkes kendi adıyla selam aldı.', null, 0.2],
    ], i: [['@0:adı', 'fare', '11:selamla'], ['@0:herkese', 'degistir', 19, '// buraya', 'herkese(c, selamla);'], ['@0:parantezsiz', 'etiket', '19:selamla', 'parantez yok', 'turuncu', '@1:herkes'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:kendi', 'fare', 'sohbet'], ['@1:selam', 'kutla', 'oyun']]},
    // ---- Kaç kez, ne arayla ----
    {ad: 'gomulu', kisim: 'anlat', bolum: 'Kaç kez, ne arayla', gosteri: true, adim: 3, kod: ZIPLA, ortam: SADE, duzen: 'esit', on: 0.5, art: 0.9, c: [
      O('Kendini kuran döngüyü biliyorsun. Bu, on beş tick arayla dört kez zıplatıyor.', 0.2),
      ['Ama işi de sayıları da içine gömülü. Yarın dört kez dans etmek istesen, hepsini baştan yazarsın.', null, 1.2],
    ], i: [['@0:kuran', 'fare', '7:zipla'], ['@0:bu', 'tikla', 'calistir'], ['@0:zıplatıyor', 'fare', 'oyun'], ['@1:işi', 'fare', '3:setMotion'], ['@1:işi', 'etiket', '3:setMotion', 'iş', 'yesil', '@son'], ['@1:sayıları', 'etiket', '5:4', 'kez', 'turuncu', '@son'], ['@1:içine', 'etiket', '7:15', 'ara', 'mavi', '@son'], ['@1:hepsini', 'odak', [3, 5, 7]]]},
    {ad: 'genel', kisim: 'anlat', gosteri: true, adim: 3, kod: B3, ortam: SADE, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Gömülü olanları parantezden alalım. Kaç kez, ne arayla, hangi iş.',
      'Her tur aynı şeyi yapar. İşi çalıştır, tur kaldıysa kendini yeniden kur.',
      'Sıra sıfırdan başlar. Üç tur istersen sıfır, bir, iki. Sıranın bir fazlası üçten küçükse tur kalmıştır.',
      O('On dokuz kuralını hatırla, içeriden kurulan bir tick geç gelir. O yüzden ilk turda ara, sonrakilerde bir eksiği.'),
    ], perde: {gorsel: [
      {t: 'parcali', x: 390, y: 160, w: 1140, punto: 66, gir: 4, parcalar: [['tekrarla(c, '], ['kez', 'kaç kez', '@0:kaç', 'turuncu'], [', '], ['ara', 'ne arayla', '@0:ne', 'mavi', 'ust'], [', '], ['is', 'hangi iş', '@0:hangi', 'yesil'], [')']]},
      {t: 'kagit', x: 390, y: 480, w: 640, baslik: 'Bir tur', gir: '@1', goster: '@1', gizle: '@3-6', isler: [['İşi çalıştır', '@1:işi'], ['Tur kaldı mı?', '@1:tur#2'], ['Yeniden kur', '@1:yeniden']], okuma: [[1, '@2:sıfırdan'], [2, '@2:sıranın'], [3, '@2:kalmıştır']]},
      {t: 'kutu', x: 1180, y: 490, boy: 330, ad: 'sira', r: 'sari', gir: '@1', goster: '@1', gizle: '@3-6', deger: [['@1:aynı', '0'], ['@2:bir', '1'], ['@2:iki', '2']]},
      {t: 'parcali', x: 390, y: 560, w: 1140, punto: 62, gir: '@3', goster: '@3', parcalar: [['sira === 0', 'ilk tur mu?', '@3:ilk', 'sari'], [' ? '], ['ara', 'evetse', '@3:ara', 'yesil', 'ust'], [' : '], ['ara - 1', 'hayırsa', '@3:sonrakilerde', 'pembe']]},
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. İçerideki adım fonksiyonunda iki boşluk var. İlkine, verilen işi çalıştıran satırı yaz.',
      'İkincisi, tur kaldıysa adımı yeniden kursun. Sonraki tura sırayı bir fazlasıyla ver.',
    ], i: [['@0:adım', 'fare', '3:adim'], ['@0:ilkine', 'fare', '5:// 1.'], ['@0:ilkine', 'isaret', '5:// 1. işi çalıştır: is(c, sira)'], ['@1:ikincisi', 'fare', '7:// 2.'], ['@1:sonraki', 'fare', '3:sira']]},
    {ad: 'dans', kisim: 'anlat', bolum: 'İki araç birlikte', gosteri: true, adim: 3, kod: DANS, ortam: O2, duzen: 'esit', on: 0.5, art: 1.6, c: [
      'İki aracı birleştirdim. Dört kez, herkese, zıpla ve şarkı söyle. Dıştaki turları sayıyor, içteki oyuncuları dolaşıyor.',
      ['Çalıştırıyorum. Bütün sunucu dans ediyor! Yeni döngü yazmadım, yalnız işi söyledim.', null, 0.2],
    ], i: [['@0:dört', 'fare', '31:tekrarla'], ['@0:herkese', 'fare', '33:herkese'], ['@0:zıpla', 'fare', '35:setMotion'], ['@0:şarkı', 'fare', '36:La la'], ['@0:dıştaki', 'odak', [31]], ['@0:içteki', 'odak', [33]], ['@1', 'odak', null], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:bütün', 'fare', 'oyun'], ['@1:dans', 'kutla', 'oyun'], ['@1:yalnız', 'odak', [35, 36]]]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: SADE, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Fonksiyonu parantezsiz verirsin, parantezle çalıştırırsın.',
      'Döngüyü araca koy, işi dışarıdan al.',
      'Zamana yayılan her tekrar için artık hazır bir aracın var.',
    ], perde: {gorsel: OZET([['is: ver. is(p): çalıştır.', '@0:fonksiyonu'], ['herkese(c, is)', '@1'], ['tekrarla(c, kez, ara, is)', '@2']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Bundan sonra döngü yazmayacaksın, yalnız işi söyleyeceksin. Eline sağlık! Sıradaki derste, kendi sayacını yanında taşıyan fonksiyonlar yapacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {soru: ['s1-hemen', 's1-dogru', 's1-yazi'], ipucu: ['s1-ipucu']},
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-gomulu', hicsohbet: 's2-ayni'},
      durum: [
        {kod: 'getAllPlayers\\(\\);\\s*\\}', ad: 's2-ayni', yer: '~var liste'}, {hata: null, kod: 'liste\\.size(?!\\s*\\()', ad: 's2-size', yer: '~liste.size', yazi: 'Emrin sonunda parantez olur: liste.size()'},
        {hata: null, kod: '<=\\s*liste\\.size', ad: 's2-fazla', yer: '~<='}, {hata: null, kod: '[\\n{]\\s*is\\s*;', ad: 's2-parantez', yer: '~is;', yazi: 'Çalıştırmak için parantez ister.'}, {hata: null, kod: '\\bis\\(\\s*\\)', ad: 's2-kim', yer: '~is()'}, {hata: null, kod: '\\bis\\(\\s*(liste|i|c)\\s*\\)', ad: 's2-yanlis', yer: '~is('}, {hata: true, kod: 'function herkese[^}]*\\bis\\(\\s*p\\s*\\)', ad: 's2-pyok', yer: '~is(p)', yazi: 'Burada p kutusu yok: liste.get(i)'},
        {hata: null, kod: 'function herkese[^}]*\\.(send|giveItem)\\(', ad: 's2-gomulu', yer: '~liste.get('}, {hata: null, yok: '\\bis\\(', ad: 's2-isyok', yer: '~liste.get('}, {neden: 'kez eşya|Üç oyuncunun|oyuncu için', kod: '\\bis\\(\\s*liste\\.get\\(\\s*\\d', ad: 's2-hepilk', yer: '~liste.get('},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-elle', hicsohbet: 's3-is'},
      durum: [
        {yok: '[\\n{;]\\s*is\\s*[(;]|scheduleScript', ad: 's3-ayni', yer: '~// 1.'}, {hata: null, kod: '[\\n{;]\\s*is\\(\\s*(sira)?\\s*\\)', ad: 's3-bilgi', yer: '~ is(', yazi: 'İş iki bilgi bekliyor: is(c, sira)'}, {hata: null, yok: '[\\n{;]\\s*is\\(', ad: 's3-is', yer: '~function adim'}, {yok: 'scheduleScript', ad: 's3-kur', yer: '~// 2.', iyi: true},
        {hata: null, kod: 'scheduleScript\\([^\\n]*,\\s*adim\\(', ad: 's3-hemen', yer: '~scheduleScript', yazi: 'Zamanlayıcıya fonksiyon ver: function (c2) { ... }'}, {hata: null, kod: 'scheduleScript\\([^\\n]*,\\s*(adim|is)\\s*\\)', ad: 's3-sirasiz', yer: '~scheduleScript'}, {hata: null, kod: '[\\n{]\\s*adim\\(\\s*c2?\\s*,\\s*sira\\s*(\\+\\+)?\\s*\\)', ad: 's3-ayitur', yer: '~adim(c2'},
        {neden: 'Gelen:.*Tur 5', ad: 's3-durmuyor', yer: '~scheduleScript'}, {neden: 'Gelen:.*Tur 4', ad: 's3-fazla', yer: '~if ('},
        {neden: 'tickleri', yok: 'ara\\s*-\\s*1|--', ad: 's3-gec', yer: '~scheduleScript', iyi: true}, {neden: 'tickleri', kod: '\\?\\s*ara\\s*-\\s*1|!==?\\s*0', ad: 's3-ters', yer: '~scheduleScript'}, {neden: 'tickleri', yok: '\\?|\\bif\\s*\\([^)]*sira\\s*[=!]', ad: 's3-erken', yer: '~scheduleScript', iyi: true}, {neden: 'kez istenince', ad: 's3-elle', yer: '~scheduleScript'},
      ],
    },
  },
  tepki: {
    // 1: parantez farkı
    's1-dogru': {c: ['Doğru! Zamanlayıcıya bir fonksiyon verdin. İçindeki parantez, ancak o çalışınca işler.']},
    's1-hemen': {c: ['Sondaki paranteze dikkat et. Yemek hemen pişer, zamanlayıcıya boş tabak kalır.']},
    's1-yazi': {c: ['Tırnakla verirsen Mappet o adda bir fonksiyon arar. Parantezli bir ad bulamaz. Tırnaksız olana bak.']},
    's1-ipucu': {c: ['Zamanlayıcının eline kâğıt ver, pişmiş yemek değil. Hangisi şimdi çalışmadan duruyor?']},
    // 2: herkese yap
    'dokun-dogru': {c: ['Evet! Kutunun yanında parantez var, iş tam burada yapılıyor. Her turda bir kez.'], i: [['@0:kutunun', 'fare', '7:is'], ['@0:her', 'fare', '5:for']]},
    'dokun-veren': {c: ['Bu satır işi yalnız veriyor. Onu alan yere, yukarıdaki döngüye bak.'], i: [['@0:bu', 'fare', '15:function (ad)'], ['@0:yukarıdaki', 'odak', [5, 6, 7, 8]]]},
    'dokun-uzak': {c: ['Orası değil. İşin durduğu kutunun yanında parantez olan yeri ara.'], i: [['@0:işin', 'fare', '1:is']]},
    's2-dogru': {c: ['Üç oyuncu, iki iş, tek döngü! Üçüncü bir iş istersen artık döngü yazmayacaksın.'], i: [['@0', 'kutla', 'sohbet'], ['@0:tek', 'odak', [5, 6, 7, 8]]]},
    's2-ayni': {c: ['Araç işi alıyor ama kimseye yapmıyor. Listenin altına, baştan sona dönen bir döngü yaz.'], i: [['@0:araç', 'fare', '1:is'], ['@0:listenin', 'isaret', '$yer']]},
    's2-size': {c: ['Emrin adı var, parantezi yok. Sonuna aç kapa parantez koy.'], i: YER},
    's2-fazla': {c: ['Döngü bir tur fazla dönüyor, son turda kimse yok. Küçüktürün yanındaki eşittiri sil.'], i: YER},
    's2-parantez': {c: ['İşin kutusunu göstermişsin, çalıştırmamışsın. Yanına parantez, içine sıradaki oyuncuyu koy.'], i: YER},
    's2-kim': {c: ['İş çalışıyor ama kiminle, bilmiyor. Parantezin içine listeden sıradaki oyuncuyu koy.'], i: YER},
    's2-yanlis': {c: ['İşe yanlış şeyi veriyorsun. O tek bir oyuncu bekliyor, listeden sıradakini ver.'], i: [...YER, ['@0:listeden', 'fare', '3:liste']]},
    's2-pyok': {c: ['Bu fonksiyonun içinde öyle bir oyuncu kutusu yok. Sıradaki oyuncu, listenin içinden alınır.'], i: YER},
    's2-gomulu': {c: ['İşi aracın içine yazmışsın, o zaman her seferinde aynı işi yapar. Onun yerine, verilen işi çağır.'], i: [...YER, ['@0:verilen', 'fare', '1:is']]},
    's2-isyok': {c: ['Döngü dönüyor ama verilen işi çağıran yok. Ortasına iş kutusunu parantezle yaz.'], i: [['@0:ortasına', 'isaret', '$yer'], ['@0:iş', 'fare', '1:is']]},
    's2-hepilk': {c: ['Her turda aynı oyuncuyu veriyorsun, ötekilere sıra gelmiyor. Sayının yerine döngünün sayacını koy.'], i: YER},
    's2-ipucu': {c: ['Döngü sıfırdan başlar, listenin sayısına kadar gider. Ortasında tek satır durur.'], i: [['@0:listenin', 'fare', '3:liste']]},
    's2-ipucu2': {c: ['O tek satır, iş kutusu, parantez, içinde de listeden sıradaki oyuncu.'], i: [['@0:iş', 'fare', '1:is'], ['@0:listeden', 'fare', '3:liste']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, c: [
      ['Listeyi baştan sona dönen döngüyü yazıyorum. Ortasında, işi sıradaki oyuncuyla çalıştırıyorum.', null, 0.2], ['Çalıştırıyorum. Mesaj geldi, elmalar da geldi. Ötekilere de gitti.', null, 0.2],
    ], i: [['@0:baştan', 'ekle', 4, ic(DONGU(ISI)).join('\n')], ['@0:işi', 'fare', '7:is(liste'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:mesaj', 'fare', 'sohbet'], ['@1:elmalar', 'fare', 'hotbar'], ['@1:ötekilere', 'fare', 'oyun']]},
    // 3: kaç kez, ne arayla
    's3-dogru': {c: ['Üç tur, eşit aralar, sonra sessizlik. Bu aracı zor seviye boyunca kullanacaksın!'], i: [['@0', 'kutla', 'sohbet'], ['@0:aracı', 'fare', '1:tekrarla']]},
    's3-ayni': {c: ['Adım boş dönüyor, hiçbir şey olmuyor. Birinci notun yerine, verilen işi çağıran satırı yaz.'], i: [['@0:birinci', 'isaret', '$yer']]},
    's3-bilgi': {c: ['İş, iki bilgi bekliyor. Biri olayın kendisi, öteki sıra. İkisini de sırayla ver.'], i: YER},
    's3-is': {c: ['Turlar kuruluyor ama işi yapan yok. Adımın en başında, verilen işi çağır.'], i: YER},
    's3-kur': {c: ['İlk tur çalıştı! Şimdi ikinci boşluk. Tur kaldıysa adımı ileri bir zamana kur.'], i: [['@0:ilk', 'fare', 'sohbet'], ['@0:ikinci', 'isaret', '$yer']]},
    's3-hemen': {c: ['Bombadaki parantez burada da var, adım hemen çalışıyor. Onu küçük bir fonksiyonun içine al.'], i: YER},
    's3-sirasiz': {c: ['Adım kurulmuş ama kaçıncı tur olduğunu bilmiyor. Küçük bir fonksiyon aç, içinde sırayı da vererek çağır.'], i: YER},
    's3-ayitur': {c: ['Sonraki tura aynı sırayı veriyorsun, sayı hiç ilerlemiyor. Sırayı bir fazlasıyla ver.'], i: YER},
    's3-durmuyor': {c: ['Turlar durmadan geliyor. Kurmadan önce sor, yapılacak tur kaldı mı?'], i: [['@0:turlar', 'fare', 'sohbet'], ['@0:kurmadan', 'isaret', '$yer']]},
    's3-fazla': {c: ['Bir tur fazla geldi. Sıra sıfırdan başlıyor, o yüzden bir fazlası istenen sayıdan küçükse kur.'], i: YER},
    's3-gec': {c: [O('Üç tur tamam! Ama son ara bir tick uzun. İlk turdan sonrakilerde aranın bir eksiğini kullan.')], i: [['@0:ilk', 'isaret', '$yer']]},
    's3-ters': {c: ['İki süre yer değiştirmiş. İlk turda aranın kendisi, sonrakilerde bir eksiği olsun.'], i: YER},
    's3-erken': {c: [O('Az kaldı. İlk ara bir tick kısa, çünkü ilk kuruş dışarıdan. Sıra sıfırsa aranın kendisini kullan.')], i: [['@0:ilk', 'isaret', '$yer']]},
    's3-elle': {c: ['Bu sayılarla çalışıyor, başka sayılarla çalışmıyor. Elle yazdığın sayının yerine kez ve ara kutularını kullan.'], i: [...YER, ['@0:kez', 'fare', '1:kez']]},
    's3-ipucu': {c: ['İlk boşluk tek satır, iş kutusu parantezle. İkincisinde sor, sıranın bir fazlası istenen sayıdan küçük mü?'], i: [['@0:ilk', 'fare', '5:// 1.'], ['@0:ikincisinde', 'fare', '7:// 2.']]},
    's3-ipucu2': {c: ['Zamanlayıcıya önce süreyi, sonra küçük bir fonksiyonu ver. O da adımı, bir fazla sırayla çağırsın.'], i: [['@0:zamanlayıcıya', 'isaret', '7:// 2.'], ['@0:adımı', 'fare', '3:adim']]},
    's3-goster': {gosteri: true, kod: B3, ortam: SADE, c: [
      ['İlk boşluğa, verilen işi çağıran satır.', null, 0.2], ['İkincisine soru. Tur kaldıysa kur, ilk turda ara, sonra bir eksiği.', null, 0.2], ['Çalıştırıyorum. Tur bir, tur iki, tur üç.', null, 0.2],
    ], i: [['@0:verilen', 'degistir', 5, N1, YAP], ['@1:soru', 'degistir', 7, N2, ic(ic(EGER(KALDI, ...KUR()))).join('\n').trim()], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:tur', 'fare', 'sohbet']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [['s1-hemen', 0], ['s1-yazi', 2], ['s1-dogru', 1]],
    2: [
      ['s2-ayni', B2], ['s2-size', DEG(C2, 'liste.size()', 'liste.size')], ['s2-fazla', DEG(C2, 'i < liste', 'i <= liste')], ['s2-parantez', K2(...DONGU('is;'))], ['s2-kim', K2(...DONGU('is();'))], ['s2-yanlis', K2(...DONGU('is(liste);'))], ['s2-pyok', K2(...DONGU('is(p);'))],
      ['s2-gomulu', K2(...DONGU('liste.get(i).send("§eEtkinlik başladı!");'))], ['s2-isyok', K2(...DONGU('var p = liste.get(i);'))], ['s2-hepilk', K2(...DONGU('is(liste.get(0));'))], ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', C2],
    ],
    3: [
      ['s3-ayni', B3], ['s3-bilgi', K3(['is(sira);', '', ...EGER(KALDI, ...KUR())])], ['s3-is', K3(EGER(KALDI, ...KUR()))], ['s3-kur', K3([YAP, '', N2])], ['s3-hemen', TUR(...EGER(KALDI, 'c.scheduleScript(ara, adim(c, sira + 1));'))], ['s3-sirasiz', TUR(...EGER(KALDI, 'c.scheduleScript(ara, adim);'))], ['s3-ayitur', TUR(...EGER(KALDI, ...KUR(SURE, 'adim(c2, sira);')))], ['s3-durmuyor', TUR(...KUR())], ['s3-fazla', TUR(...EGER('sira < kez', ...KUR()))],
      ['s3-gec', TUR(...EGER(KALDI, ...KUR('ara')))], ['s3-ters', TUR(...EGER(KALDI, ...KUR('sira === 0 ? ara - 1 : ara')))], ['s3-erken', TUR(...EGER(KALDI, ...KUR('ara - 1')))], ['s3-elle', TUR(...EGER('sira + 1 < 3', ...KUR()))], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
