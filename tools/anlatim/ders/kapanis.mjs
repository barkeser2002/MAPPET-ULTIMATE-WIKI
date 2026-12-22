// 57. ders: doğduğu yerin kutularını taşıyan fonksiyon; sayaç, döngüdeki tuzak, seyrelt(ms, is). Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const ic = (s) => s.map((x) => (x ? '    ' + x : x)), DEG = (l, a, b) => l.map((x) => x.replace(a, b));
/** Bir fonksiyonun satırları */
const F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'], ANA = (...s) => F('main(c)', ...s);
/** Fonksiyon veren satırlar: VEREN('p', ...satırlar) */
const VEREN = (kutu, ...s) => [`return function (${kutu})`, '{', ...ic(s), '};'];
/** Cümle ve okunuşu */
const O = (t, w) => [t, t.replace(/\btick\b/g, 'tik'), ...(w ? [w] : [])];
// ---- 1. adım: kendi sayacı olan fonksiyon ----
const N0 = 'var n = 0;', ANA1 = ANA('var p = c.getSubject(),', '    vurus = sayacYap(),', '    olum = sayacYap();', '', 'vurus();', 'vurus();', 'p.send("Vuruş: " + vurus());', 'p.send("Ölüm: " + olum());');
const K1 = (...s) => [...F('sayacYap()', ...s), '', ...ANA1], B1 = K1(N0, '', 'return n;'), ART = VEREN('', 'n++;', '', 'return n;'), C1 = K1(N0, '', ...ART);
// ---- 2. adım: döngüdeki tuzak ----
const KUR = (sure, yazi) => [`c.scheduleScript(${sure}, function (c2)`, '{', `    c2.getSubject().sendTitle(${yazi});`, '});'], YAZI = '"§e" + (3 - i)', SURE = '1 + i * 20';
const D2 = (...s) => ANA('for (var i = 0; i < 3; i++)', '{', ...ic(s), '}'), B2 = D2(...KUR(SURE, YAZI)), SY = (...s) => F('sonraYaz(c, tick, yazi)', ...s), CAGRI = `sonraYaz(c, ${SURE}, ${YAZI});`;
const K2 = (cagri = [CAGRI], ici = KUR('tick', 'yazi')) => [...SY(...ici), '', ...D2(...cagri)], C2 = K2();
// ---- 3. adım: seyrelt ----
const SORU = 'if (Date.now() - son < ms) return;', YAZ = 'son = Date.now();', SEY = (...s) => F('seyrelt(ms, is)', 'var son = 0;', '', ...VEREN('p', ...s)), ANA3 = ANA('patlat(c.getSubject());');
const K3 = (s, ms = 3000, is = ['p.send("§cGüm!");']) => [...s, '', `var patlat = seyrelt(${ms}, function (p)`, '{', ...ic(is), '});', '', ...ANA3], B3 = K3(SEY('is(p);')), TAM = SEY(SORU, '', YAZ, 'is(p);'), C3 = K3(TAM);
// ---- Gösteriler ----
const DEGNEK = K3(TAM, 10000, ['p.send("§cGüm!");', 'p.setMotion(0, 0.45, 0);']);
const HATIR = ANA('var ad = c.getSubject().getName();', '', 'c.scheduleScript(60, function (c2)', '{', '    c2.send("§e" + ad + " buradaydı!");', '});', '', 'c.send("§7Ana fonksiyon bitti.");');
const TOP = 'var toplam = 0;', KVER = VEREN('para', 'toplam += para;', 'return toplam;'), KANA = ANA('var p = c.getSubject(),', '    ece = kumbaraYap(),', '    kaan = kumbaraYap();', '', 'ece(20);', 'p.send("§eEce: " + ece(10));', 'p.send("§bKaan: " + kaan(5));');
const KUM1 = [TOP, '', ...F('kumbaraYap()', ...KVER), '', ...KANA], KUM2 = [...F('kumbaraYap()', TOP, '', ...KVER), '', ...KANA];
const ADLAR = 'var ad = ["Ece", "Kaan", "Deniz"];', GUN = (sure, kim) => [`c.scheduleScript(${sure}, function (c2)`, '{', `    c2.send("§aGünaydın " + ${kim} + "!");`, '});'], GF = F('gunaydin(c, tick, kim)', ...GUN('tick', 'kim'));
const GANA = (...s) => ANA(ADLAR, '', 'for (var i = 0; i < 3; i++)', '{', ...ic(s), '}'), TUZAK = GANA(...GUN('20 + i * 20', 'ad[i]')), NOTLU = [...GF, '', ...GANA('gunaydin(c, 20 + i * 20, ad[i]);')];
const KURAB = [...F('kurabiye(p)', 'p.giveItem(mappet.createItem("minecraft:cookie", 8));'), '', ...ANA('kurabiye(c.getSubject());')];
const BIRKEZ = F('birKez(is)', 'var oldu = false;', '', ...VEREN('p', 'if (oldu) return;', '', 'oldu = true;', 'is(p);'));
const SADE = {can: 20}, KUMO = {can: 20, seviye: 1}, O3 = {tetik: 'sagtik', elde: 'blaze_rod', kontrol: ['ilerlet']}, TIK = 'tetik/sagtik', YER = [['@0', 'isaret', '$yer']];

export default ders({
  slug: 'kapanis', no: 57, seviye: 'zor', baslik: 'Kapanış: hatırlayan fonksiyon',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: DEGNEK, ortam: O3, duzen: 'esit', on: 0.9, art: 1.2, c: [
      ['Bu değnek patlatıyor. Basıyorum, güm! Bir daha basıyorum, bir daha. Hiçbir şey olmuyor, dinleniyor.', null, 0.2],
      ['Zamanı ilerletiyorum. Basıyorum, yine güm! Defter yok, kilit yok. Hatırlayan, fonksiyonun kendisi.', null, 0.3],
    ], i: [['@0:değnek', 'fare', 'hotbar'], ['@0:basıyorum', 'tikla', 'calistir'], ['@0:bir', 'panelbas', TIK], ['@0:bir#2', 'panelbas', TIK], ['@0:hiçbir', 'fare', 'sohbet'], ['@1:zamanı', 'panelbas', 'ilerlet'], ['@1:basıyorum', 'panelbas', TIK], ['@1:yine', 'kutla', 'oyun'], ['@1:hatırlayan', 'fare', '3:son'], ['@1:hatırlayan', 'isaret', '3:var son = 0;']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: SADE, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste fonksiyona iş verdik. Bugün fonksiyonun bir de hafızası olduğunu göreceğiz.',
      'Ona kendi sayacını verecek, döngüdeki ünlü tuzağı çözecek, sonra her işin önüne bekleme koyacağız.',
    ], perde: {gorsel: GIRIS(57, 'Zor', 'Kapanış: hatırlayan fonksiyon', [['Kendi sayacı olan fonksiyon', '@1:kendi'], ['Döngüdeki tuzak', '@1:döngüdeki'], ['İşin önüne bekleme koymak', '@1:her']])}},
    {ad: 'hatir', kisim: 'anlat', bolum: 'Fonksiyon hatırlar', gosteri: true, adim: 1, kod: HATIR, ortam: SADE, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bunu çok yaptın, belki hiç fark etmedin. Adım bir kutuda, iş de üç saniye sonrasına kurulu.',
      ['Çalıştırıyorum. Ana fonksiyon bitti, kutusu da gitmiş olmalı. Ama bak, adımı hatırladı!', null, 0.2],
    ], i: [['@0:adım', 'fare', '3:ad'], ['@0:üç', 'fare', '5:60'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:bitti', 'fare', 'sohbet'], ['@1:kutusu', 'fare', '3:ad'], ['@1:ama', 'fare', 'sohbet'], ['@1:adımı', 'isaret', '7:ad'], ['@1:hatırladı', 'kutla', 'oyun']]},
    {ad: 'canta', kisim: 'anlat', gosteri: true, adim: 1, kod: HATIR, ortam: SADE, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Fonksiyon, doğduğu evden sırt çantasıyla çıkar. Çantasında o evin kutuları vardır.',
      'Ev kapansa bile çanta sırtında kalır. Üç saniye sonra açar, adı oradan okur.',
      'Buna kapanış denir. Fonksiyon, doğduğu yerin kutularını yanında taşır.',
    ], perde: {gorsel: [
      {t: 'buyuk', x: 390, w: 1140, y: 110, yazi: 'main', punto: 120, kod: true, r: 'mavi', an: 4, alt: 'doğduğu ev', altAn: '@0:evden', son: '@1:ev-4'}, {t: 'buyuk', x: 390, w: 1140, y: 110, yazi: 'main', punto: 120, kod: true, r: 'pembe', an: '@1:ev', alt: 'kapandı', altAn: '@1:kapansa', son: '@2-4'},
      {t: 'kutu', x: 750, y: 250, boy: 400, ad: 'ad', r: 'turuncu', gir: '@0:çantasıyla', goster: '@0:çantasıyla', deger: [['@0:kutuları', 'Oyuncu']]},
      {t: 'buyuk', x: 390, w: 1140, y: 850, yazi: 'Çanta sırtında', punto: 104, r: 'turuncu', an: '@1:çanta', son: '@2-4'}, {t: 'buyuk', x: 390, w: 1140, y: 120, yazi: 'Kapanış', punto: 140, r: 'yesil', an: '@2:kapanış'}, {t: 'buyuk', x: 390, w: 1140, y: 850, yazi: 'Kutuları yanında', punto: 104, r: 'yesil', an: '@2:kutularını'},
    ]}},
    {ad: 'karisik', kisim: 'anlat', bolum: 'Her birine ayrı kutu', gosteri: true, adim: 1, kod: KUM1, ortam: KUMO, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Kumbara yapan bir fonksiyon yazdım. Verdiği şey de bir fonksiyon, içine para atınca toplamı söylüyor.',
      ['Çalıştırıyorum. Ece otuz altın biriktirmiş. Kaan yalnız beş attı, otuz beşi oldu!', null, 0.2],
    ], i: [['@0:kumbara', 'fare', '3:kumbaraYap'], ['@0:verdiği', 'fare', '5:function'], ['@0:verdiği', 'isaret', '5:function (para)', '@0:toplamı'], ['@0:toplamı', 'fare', '8:toplam'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:ece', 'fare', 'sohbet'], ['@1:beş', 'fare', '20:kaan(5)'], ['@1:oldu', 'fare', 'sohbet']]},
    {ad: 'kutular', kisim: 'anlat', gosteri: true, adim: 1, kod: KUM1, ortam: KUMO, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Kutu dışarıda durursa tek kutudur. İki kumbara da parayı oraya atar.',
      'Kutu içeride doğarsa, her çağrı yeni bir kutu açar. Biri Ece’nin olur, biri Kaan’ın.',
      'O kutuyu yalnız kendi fonksiyonu görür. Dışarıdan kimse bozamaz.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 740, y: 160, boy: 440, ad: 'toplam', r: 'pembe', gir: 4, gizle: '@1-4', deger: [['@0:tek', '20'], ['@0:iki', '30'], ['@0:oraya', '35']]}, {t: 'buyuk', x: 390, w: 1140, y: 770, yazi: 'Ortak kutu', punto: 120, r: 'pembe', an: '@0:iki', son: '@1-4'},
      ...[['Ece’nin', '30', '@1:yeni', '@1:ece'], ['Kaan’ın', '5', '@1:yeni+12', '@1:kaan']].flatMap(([ad, v, g, an], i) => [{t: 'kutu', x: 500 + i * 520, y: 160, boy: 400, ad: 'toplam', r: 'yesil', gir: g, goster: g, deger: [[an, v]]}, {t: 'buyuk', x: 460 + i * 520, w: 480, y: 690, yazi: ad, punto: 80, r: 'sari', an}]),
      {t: 'buyuk', x: 390, w: 1140, y: 850, yazi: 'Kimse bozamaz', punto: 110, r: 'yesil', an: '@2:dışarıdan'},
    ]}},
    {ad: 'iceri', kisim: 'anlat', gosteri: true, adim: 1, kod: KUM1, ortam: KUMO, duzen: 'esit', on: 0.5, art: 1.2, c: [
      ['Kutuyu içeri taşıyorum. Artık her kumbara kendi kutusuyla doğacak.', null, 0.2],
      ['Çalıştırıyorum. Ece otuz, Kaan beş. Kimsenin parası karışmadı!', null, 0.2],
    ], i: [['@0:kutuyu', 'degistir', 1, TOP, '// Kumbaralar'], ['@0:taşıyorum', 'ekle', 4, `    ${TOP}\n`], ['@0:kendi', 'fare', '5:toplam'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:ece', 'fare', 'sohbet'], ['@1:kimsenin', 'kutla', 'sohbet']]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 1, kod: KUM2, ortam: KUMO, duzen: 'kod', c: ['Küçük bir deneme. Kaan’a yepyeni bir kumbara açan satır hangisi? Üstüne dokun.'],
      dokun: {dogru: ['16:kaan = kumbaraYap();'], yakin: ['20:p.send("§bKaan: " + kaan(5));'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-atan', baska: 'dokun-uzak'}}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Sayaç yapan fonksiyon şimdi yalnız bir sayı veriyor. Onun yerine bir fonksiyon versin.',
      'Verdiği fonksiyon her çağrıda kutuyu bir artırsın, sonra sayıyı söylesin.',
    ], i: [['@0:sayaç', 'fare', '1:sayacYap'], ['@0:sayı', 'fare', '5:n'], ['@0:onun', 'isaret', '5:return n;'], ['@1:kutuyu', 'fare', '3:n']]},
    // ---- Döngüdeki tuzak ----
    {ad: 'tuzak', kisim: 'anlat', bolum: 'Döngüdeki tuzak', gosteri: true, adim: 2, kod: TUZAK, ortam: SADE, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Üç arkadaşım var. Birer saniye arayla her birine günaydın diyeceğim.',
      ['Çalıştırıyorum. Günaydın tanımsız! Yine tanımsız, yine tanımsız. Kimseyi tanımadı!', null, 0.2],
    ], i: [['@0:arkadaşım', 'fare', '3:ad'], ['@0:birer', 'fare', '7:20'], ['@0:günaydın', 'fare', '9:Günaydın'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:günaydın', 'fare', 'sohbet'], ['@1:kimseyi', 'fare', '9:ad[i]'], ['@1:kimseyi', 'isaret', '9:ad[i]']]},
    {ad: 'tekkutu', kisim: 'anlat', gosteri: true, adim: 2, kod: TUZAK, ortam: SADE, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Döngünün sayacı tek bir yazı tahtası gibidir. Döngü koşup geçti, sıfır, bir, iki yazdı, sonunda üç kaldı.',
      'Bir saniye sonra işler uyanıp tahtaya bakıyor. Hepsi üç görüyor, üç numaralı arkadaş da yok.',
      'Çözüm, her birinin eline kendi notunu vermek. Fonksiyonun bilgi kutusu her çağrıda yeniden doğar.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 740, y: 160, boy: 440, ad: 'i', r: 'pembe', gir: 4, gizle: '@2-4', deger: [['@0:sıfır', '0'], ['@0:bir#2', '1'], ['@0:iki', '2'], ['@0:üç', '3']]},
      {t: 'buyuk', x: 390, w: 1140, y: 770, yazi: 'Tek tahta', punto: 120, r: 'sari', an: '@0:tek', son: '@1:hepsi-4'}, {t: 'buyuk', x: 390, w: 1140, y: 770, yazi: 'Hepsi 3 görüyor', punto: 112, r: 'pembe', an: '@1:hepsi', son: '@2-4'},
      ...['Ece', 'Kaan', 'Deniz'].map((v, i) => ({t: 'kutu', x: 400 + i * 390, y: 200, boy: 340, ad: 'kim', r: 'yesil', gir: `@2+${i * 6}`, goster: `@2+${i * 6}`, deger: [[`@2:notunu+${i * 8}`, v]]})), {t: 'buyuk', x: 390, w: 1140, y: 770, yazi: 'Her çağrıda yeni kutu', punto: 96, r: 'yesil', an: '@2:bilgi'},
    ]}},
    {ad: 'notver', kisim: 'anlat', gosteri: true, adim: 2, kod: TUZAK, ortam: SADE, duzen: 'esit', on: 0.5, art: 1.2, c: [
      ['Zamanlamayı ayrı bir fonksiyona yazıyorum. Kime diyeceğini bilgi olarak alıyor, kendi kutusunda saklıyor.', null, 0.2],
      ['Döngü artık yalnız onu çağırıyor, adı da o anda eline veriyor.', null, 0.3],
      ['Çalıştırıyorum. Günaydın Ece! Günaydın Kaan! Günaydın Deniz! Herkes kendi adını duydu.', null, 0.2],
    ], i: [['@0:zamanlamayı', 'degistir', 1, 'function main(c)', [...GF, '', 'function main(c)'].join('\n')], ['@0:kime', 'fare', '1:kim'], ['@0:saklıyor', 'fare', '5:kim'], ['@1:döngü', 'kod', NOTLU], ['@1:çağırıyor', 'fare', '15:gunaydin'], ['@1:adı', 'isaret', '15:ad[i]', '@2'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:günaydın', 'fare', 'sohbet'], ['@2:herkes', 'kutla', 'sohbet']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Bu geri sayım üç, iki, bir desin istiyoruz, hep sıfır diyor.',
      'Zamanlamayı kendi fonksiyonuna taşı. Yazı ona hazır gelsin, içinde döngünün sayacı hiç geçmesin.',
    ], i: [['@0:geri', 'fare', '7:sendTitle'], ['@0:sıfır', 'isaret', '7:3 - i'], ['@1:zamanlamayı', 'fare', '5:c.scheduleScript'], ['@1:kendi', 'fare', '1:function main']]},
    // ---- Kapıcı: sarmalayıcı ----
    {ad: 'kurabiye', kisim: 'anlat', bolum: 'İşin önünde kapıcı', gosteri: true, adim: 3, kod: KURAB, ortam: O3, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Hoş geldin hediyesi, sekiz kurabiye. Yalnız bir kez verilsin istiyorum.',
      ['Basıyorum, geldi. Bir daha, bir daha! Fırıncı iflas etti.', null, 0.2],
    ], i: [['@0:sekiz', 'fare', '3:giveItem'], ['@0:bir', 'fare', '8:kurabiye'], ['@1:basıyorum', 'tikla', 'calistir'], ['@1:bir', 'panelbas', TIK], ['@1:bir#2', 'panelbas', TIK], ['@1:iflas', 'fare', 'hotbar']]},
    {ad: 'kapici', kisim: 'anlat', gosteri: true, adim: 3, kod: KURAB, ortam: O3, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'İşin kendisine dokunma, önüne bir kapıcı koy. Artık herkes işe değil, kapıcıya gelir.',
      'Kapıcı cebindeki nota bakar. Daha önce verdiyse kapıyı açmaz.',
      'Vermediyse notunu yazar, sonra işi çalıştırır. O not, çantasındaki kutudur.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 110, y: 150, w: 800, baslik: 'Kapıcı', gir: 4, isler: [['Notta var mı?', '@0:kapıcı'], ['Varsa dur', '@0:artık'], ['Yoksa yaz', '@0:herkes'], ['İşi çalıştır', '@0:gelir']], okuma: [[1, '@1:cebindeki'], [2, '@1:açmaz'], [3, '@2:notunu'], [4, '@2:işi']]},
      {t: 'kutu', x: 1190, y: 110, boy: 420, ad: 'oldu', r: 'sari', gir: '@1', goster: '@1', deger: [['@1:nota', 'false'], ['@2:yazar', 'true']]},
      {t: 'buyuk', x: 940, w: 920, y: 770, yazi: 'Cepteki not', punto: 110, r: 'sari', an: '@1:cebindeki', son: '@2:çantasındaki-4'}, {t: 'buyuk', x: 940, w: 920, y: 770, yazi: 'Kapanıştaki kutu', punto: 104, r: 'yesil', an: '@2:çantasındaki'},
    ]}},
    {ad: 'birkez', kisim: 'anlat', gosteri: true, adim: 3, kod: KURAB, ortam: {...O3, seviye: 1}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Kapıcıyı yazıyorum. İşi alıyor, yerine yeni bir fonksiyon veriyor.', null, 0.2],
      'Kapı daha önce açıldıysa geri dönüyor. Açılmadıysa not alıp işi çalıştırıyor.',
      ['Kurabiyeyi ona teslim ediyorum. Ana fonksiyon da artık kapıcıyı çağırıyor.', null, 0.3],
      ['Basıyorum, kurabiyeler geldi. Bir daha, bir daha. Kapı kapalı, sekiz tane kaldı!', null, 0.2],
    ], i: [
      ['@0:kapıcıyı', 'degistir', 1, 'function kurabiye(p)', [...BIRKEZ, '', 'function kurabiye(p)'].join('\n')], ['@0:işi', 'fare', '1:is'], ['@1:kapı', 'fare', '7:if'], ['@1:kapı', 'isaret', '7:if (oldu) return;', '@1:açılmadıysa'], ['@1:not', 'fare', '9:oldu'], ['@1:işi', 'fare', '10:is(p)'], ['@2:kurabiyeyi', 'ekle', 18, 'var ver = birKez(kurabiye);\n'], ['@2:çağırıyor', 'degistir', 23, 'kurabiye', 'ver'],
      ['@3:basıyorum', 'tikla', 'calistir'], ['@3:kurabiyeler', 'fare', 'hotbar'], ['@3:bir', 'panelbas', TIK], ['@3:bir#2', 'panelbas', TIK], ['@3:sekiz', 'kutla', 'hotbar'],
    ]},
    {ad: 'sure', kisim: 'anlat', bolum: 'Biraz bekle diyen kapıcı', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Sıradaki kapıcı bir daha gelme demiyor, biraz bekle diyor. Cebinde en son hangi saatte açtığı yazıyor.',
      'Şu andan son açılışı çıkar, geçen süreyi bulursun. Geçen süre istenenden küçükse kapı kapalı.',
      'Yetecek kadar geçtiyse saati yeniler, işi çalıştırır.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 750, y: 130, boy: 420, ad: 'son', r: 'sari', gir: 4, gizle: '@1-4', deger: [['@0:saatte', '12:00']]}, {t: 'buyuk', x: 390, w: 1140, y: 740, yazi: 'Biraz bekle', punto: 130, r: 'turuncu', an: '@0:biraz', son: '@1-4'},
      {t: 'parcali', x: 390, y: 170, w: 1140, punto: 66, gir: '@1', goster: '@1', parcalar: [['Date.now()', 'şu an', '@1:şu', 'mavi'], [' - '], ['son', 'son açılış', '@1:son', 'sari', 'ust'], [' < '], ['ms', 'istenen süre', '@1:istenenden', 'turuncu']]},
      {t: 'buyuk', x: 390, w: 1140, y: 580, yazi: 'Az geçti: kapalı', punto: 100, r: 'pembe', an: '@1:küçükse'}, {t: 'buyuk', x: 390, w: 1140, y: 780, yazi: 'Yeter: saati yaz, işi yap', punto: 88, r: 'yesil', an: '@2:yetecek'},
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Bu değnek her basışta patlıyor. Önüne saate bakan kapıcıyı sen yaz.',
      'İstenen süre geçmediyse dur. Geçtiyse saati kutuya yaz, sonra işi çalıştır.',
    ], i: [['@0:değnek', 'fare', '13:Güm'], ['@0:önüne', 'fare', '7:is(p)'], ['@0:önüne', 'isaret', '7:is(p);'], ['@1:süre', 'fare', '1:ms'], ['@1:kutuya', 'fare', '3:son']]},
    {ad: 'unutkan', kisim: 'anlat', bolum: 'Neyi unutur', gosteri: true, adim: 3, kod: DEGNEK, ortam: O3, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Dikkat, bu hafıza çabuk silinir. Basıyorum, güm. Bir daha basıyorum, bekletiyor.', null, 0.2],
      ['Şimdi kodu yeniden yüklüyorum. Hemen güm! Kapıcı her şeyi unuttu.', null, 0.3],
      'Üstelik cebinde tek not var. Ece basarsa Kaan da bekler. Oyuncuya özel, kalıcı bekleme için yine deftere yaz.',
    ], i: [['@0:hafıza', 'fare', '3:son'], ['@0:basıyorum', 'tikla', 'calistir'], ['@0:bir', 'panelbas', TIK], ['@0:bekletiyor', 'fare', 'sohbet'], ['@1:yüklüyorum', 'tikla', 'calistir'], ['@1:hemen', 'fare', 'sohbet'], ['@2:tek', 'fare', '3:son'], ['@2:tek', 'etiket', '3:son', 'herkes için tek kutu', 'turuncu', '@son']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Fonksiyon, doğduğu yerin kutularını yanında taşır.',
      'Döngüde sayaç tek kutudur. Her tura ayrı kutu istiyorsan, fonksiyona ver.',
      'Bir işin önüne kural koyacaksan, işi alıp yenisini veren bir kapıcı yaz.',
    ], perde: {gorsel: OZET([['Fonksiyon, doğduğu yeri hatırlar.', '@0:fonksiyon'], ['Döngüde var tek kutu. Fonksiyona ver.', '@1'], ['Kapıcı yaz: seyrelt(ms, is)', '@2']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Fonksiyonların artık hatırlıyor, eline sağlık! Sıradaki derste gizli kutuları olan bir cüzdan yapacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-genel', hicsohbet: 's1-genel'},
      durum: [
        {hata: null, kod: 'sayacYap\\(\\)\\s*\\{\\s*var n = 0;\\s*return\\s+n\\s*;?\\s*\\}', ad: 's1-ayni', yer: '~return n'}, {hata: null, neden: 'fonksiyon değil', kod: '\\}\\s*\\)?\\s*\\(\\s*\\)\\s*;|return\\s+(?!sayacYap)\\w+\\(\\s*\\)', ad: 's1-cagrili', yer: '~return', yazi: 'Sondaki () fonksiyonu hemen çalıştırır.'},
        {hata: null, neden: 'fonksiyon değil, undefined', kod: 'sayacYap[^{]*\\{[\\s\\S]*function[\\s\\S]*function main', ad: 's1-vermiyor', yer: '~function ('}, {hata: null, neden: 'fonksiyon değil', ad: 's1-sayi', yer: '~return'},
        {hata: null, kod: 'return\\s+n\\s*\\+\\+', ad: 's1-sonra', yer: '~return n', yazi: 'n++ artırmadan önceki sayıyı verir.'}, {hata: null, kod: 'return\\s+function[^{]*\\{\\s*var\\s+n\\b', ad: 's1-icerde', yer: '~var n', yazi: 'Kutu her çağrıda yeniden sıfırlanıyor.'}, {hata: null, neden: '1, 2, 3', yok: 'n\\s*\\+\\+|\\+\\+\\s*n|n\\s*\\+=|=\\s*n\\s*\\+', ad: 's1-artmiyor', yer: '~return n'},
        {hata: null, neden: '1, 2, 3', yok: 'return\\s+(?!function)', ad: 's1-cevapsiz', yer: '~n++'}, {hata: null, neden: 'Ölüm: 4', ad: 's1-disari', yer: '~var n', yazi: 'Kutu dışarıda: iki sayaç da buna bakıyor.'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-genel', hicsohbet: 's2-genel'},
      durum: [
        {hata: null, kod: '\\blet\\s+\\w', ad: 's2-let', yer: '~let ', yazi: 'Mappet let sözcüğünü tanımaz, var kullan.'}, {hata: null, yok: 'sonraYaz', kod: 'for[\\s\\S]*var\\s+(?!i\\b)\\w+\\s*=[^;\\n]*\\bi\\b', ad: 's2-varli', yer: '~var ', yazi: 'Döngünün içindeki var da tek kutudur.'}, {hata: null, yok: 'sonraYaz', ad: 's2-ayni', yer: '~c.scheduleScript'},
        {hata: null, yok: '[\\n{;]\\s*sonraYaz\\(', ad: 's2-cagrisiz', yer: '~for ('}, {hata: null, yok: 'scheduleScript', ad: 's2-hemen', yer: '~function sonraYaz'}, {hata: null, kod: 'function sonraYaz[^{]*\\{(?:(?!\\n\\})[\\s\\S])*\\(\\s*3\\s*-\\s*i\\s*\\)', ad: 's2-sayacli', yer: '~(3 - i)', yazi: 'Burada i yok. Hazır gelen kutuyu yaz: yazi'},
        {hata: null, kod: '[\\n{;]\\s*sonraYaz\\(\\s*[\\di"]', ad: 's2-csiz', yer: '~ sonraYaz(', yazi: 'Sıra: sonraYaz(c, tick, yazi)'}, {hata: null, kod: '[\\n{;]\\s*sonraYaz\\(\\s*c\\s*,\\s*"', ad: 's2-ters', yer: '~ sonraYaz(', yazi: 'Sıra: sonraYaz(c, tick, yazi)'}, {hata: null, kod: 'scheduleScript\\(\\s*\\d+\\s*,', ad: 's2-tickelle', yer: '~scheduleScript('}, {hata: null, kod: '[\\n{;]\\s*sonraYaz\\(\\s*c\\s*,\\s*\\d+\\s*,', ad: 's2-birden', yer: '~ sonraYaz('},
        {neden: 'başlıklar: (0, )?1, 2', ad: 's2-artan', yer: '~ sonraYaz('},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-genel', hicsohbet: 's3-ters'},
      durum: [
        {hata: null, kod: 'Date\\.now(?!\\s*\\()', ad: 's3-parantez', yer: '~Date.now', yazi: 'Saati sormak için parantez ister: Date.now()'}, {hata: null, kod: 'return\\s+function[^{]*\\{\\s*var\\s+son\\b', ad: 's3-icerde', yer: '~var son'}, {hata: null, yok: '[\\n{;)]\\s*is\\(', ad: 's3-isyok', yer: '~return function'}, {yok: '\\bif\\b|Date', ad: 's3-ayni', yer: '~is(p)'}, {yok: '\\bif\\b', ad: 's3-sorusuz', yer: '~son = Date', iyi: true},
        {neden: 'basınca 3 kez', yok: '[^r\\s]\\s+son\\s*=\\s*Date', ad: 's3-yazmiyor', yer: '~if ('}, {neden: '0 kez', kod: 'son\\s*=\\s*Date\\.now\\(\\)\\s*;?\\s*if', ad: 's3-erken', yer: '~son = Date'}, {neden: '0 kez', kod: 'son\\s*-\\s*Date', ad: 's3-eksi', yer: '~son - Date', yazi: 'Şu an daha büyük: Date.now() - son'}, {neden: '0 kez', ad: 's3-ters', yer: '~if ('}, {neden: '500 ms', kod: '[<>]=?\\s*\\d', ad: 's3-elle', yer: '~if ('},
      ],
    },
  },
  tepki: {
    // 1: kendi sayacı
    'dokun-dogru': {c: ['Evet! Bu çağrıda yeni bir kutu doğdu. O kutu artık yalnız Kaan’ın.'], i: [['@0:yeni', 'fare', '3:toplam'], ['@0:kaan', 'fare', '16:kaan']]},
    'dokun-atan': {c: ['Bu satır var olan kumbaraya para atıyor. Kumbarayı açan satır daha yukarıda.'], i: [['@0:bu', 'fare', '20:kaan(5)'], ['@0:kumbarayı', 'odak', [14, 15, 16]]]},
    'dokun-uzak': {c: ['Orası değil. Kumbara yapan fonksiyonu, Kaan için çağıran yeri ara.'], i: [['@0:kumbara', 'fare', '1:kumbaraYap']]},
    's1-dogru': {c: ['Vuruş üç, ölüm bir. İki sayaç, iki ayrı çanta!'], i: [['@0', 'kutla', 'sohbet'], ['@0:iki', 'fare', '3:n']]},
    's1-ayni': {c: ['Bu fonksiyon bir sayı veriyor, ana fonksiyon ise çağrılacak bir şey bekliyor. Sayının yerine bir fonksiyon döndür.'], i: [['@0:sayı', 'isaret', '$yer']]},
    's1-cagrili': {c: ['Fonksiyonu yazmışsın ama sondaki parantez onu hemen çalıştırıyor. Parantezi sil, kendisini ver.'], i: YER},
    's1-vermiyor': {c: ['İçeride güzel bir fonksiyon var ama dışarı çıkmıyor. Başına döndürme sözcüğünü koy.'], i: YER},
    's1-sayi': {c: ['Kutuyu artırdın ama dışarı yine bir sayı verdin. Artırmayı içine alan bir fonksiyon döndür.'], i: YER},
    's1-sonra': {c: ['Artılar sonda durunca eski sayı gider, ilk cevap sıfır olur. Artırmayı bir üst satıra al.'], i: YER},
    's1-icerde': {c: ['Kutu her çağrıda sıfırdan doğuyor, sayaç hep bir diyor. Onu bir üst fonksiyona taşı.'], i: YER},
    's1-artmiyor': {c: ['Fonksiyon çalışıyor ama sayı hiç büyümüyor. Söylemeden önce kutuyu bir artır.'], i: YER},
    's1-cevapsiz': {c: ['Sayaç artıyor ama kimseye söylemiyor. İçerideki fonksiyonun sonunda sayıyı döndür.'], i: YER},
    's1-disari': {c: ['Ölüm dört çıktı, çünkü iki sayaç tek kutuya bakıyor. Kutuyu sayaç yapan fonksiyonun içine taşı.'], i: [['@0:ölüm', 'fare', 'sohbet'], ['@0:kutuyu', 'isaret', '$yer']]},
    's1-genel': {c: ['Her çağrıda bir, iki, üç diye gitmeli. İçerideki fonksiyon artırsın, sonra sayıyı döndürsün.'], i: [['@0:içerideki', 'fare', '3:n']]},
    's1-ipucu': {c: ['Kumbarayı hatırla. Kutu yukarıda kalıyor, altında bir fonksiyon dışarı veriliyor.'], i: [['@0:kutu', 'fare', '3:n'], ['@0:altında', 'isaret', '5:return']]},
    's1-ipucu2': {c: ['Son satırda, sayının yerine bir fonksiyon başlat. İçinde kutuyu bir artır, sonra sayıyı döndür.'], i: [['@0:son', 'fare', '5:return']]},
    's1-goster': {gosteri: true, kod: B1, ortam: SADE, c: [
      ['Sayının yerine bir fonksiyon veriyorum. İçinde kutuyu artırıyor, sonra sayıyı söylüyor.', null, 0.2], ['Çalıştırıyorum. Vuruş üç, ölüm bir. Kutular ayrı.', null, 0.2],
    ], i: [['@0:sayının', 'degistir', 5, 'return n;', ic(ART).join('\n').trim()], ['@0:artırıyor', 'fare', '7:n++'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:vuruş', 'fare', 'sohbet']]},
    // 2: döngüdeki tuzak
    's2-dogru': {c: ['Üç, iki, bir! Her çağrı kendi kutusunu doğurdu, döngünün sayacı kimseyi şaşırtmadı.'], i: [['@0', 'kutla', 'oyun'], ['@0:her', 'fare', '1:yazi']]},
    's2-ayni': {c: ['Üç iş de hâlâ aynı sayaca bakıyor. Zamanlamayı yukarıda yeni bir fonksiyona yaz, yazıyı ona ver.'], i: [['@0:üç', 'isaret', '$yer'], ['@0:yukarıda', 'fare', '1:function main']]},
    's2-let': {c: ['Bu sözcük yeni tarayıcılarda çalışır, Mappet onu tanımaz. Yeni kutuyu bir fonksiyonla doğurmalısın.'], i: YER},
    's2-varli': {c: ['İyi düşündün, ama döngünün içindeki kutu da tek kutudur, her tur üstüne yazılır. Araya bir fonksiyon koy.'], i: YER},
    's2-cagrisiz': {c: ['Yeni fonksiyon hazır, ama döngü onu çağırmıyor. Döngünün içinde onu çağır.'], i: [['@0:yeni', 'fare', '1:function'], ['@0:döngünün', 'isaret', '$yer']]},
    's2-hemen': {c: ['Yazılar beklemeden, üst üste çıkıyor. Bu fonksiyonun içinde zamanlayıcıyı kur.'], i: YER},
    's2-sayacli': {c: ['Bu fonksiyon döngünün sayacını tanımıyor. Yazı zaten hazır geldi, bilgi kutusunu kullan.'], i: YER},
    's2-csiz': {c: ['Fonksiyon üç bilgi bekliyor, ilki olayın kendisi. Onu en başa ekle.'], i: YER},
    's2-ters': {c: ['Süre ile yazı yer değiştirmiş. İkinci sırada süre, üçüncüde yazı olsun.'], i: YER},
    's2-tickelle': {c: [O('Zamanlayıcıya sabit bir sayı yazmışsın, üç yazı birden çıkıyor. Yerine tick kutusunu koy.')], i: YER},
    's2-birden': {c: ['Üç yazı aynı anda çıkıyor, çünkü süre her turda aynı. Süreye, sıranın yirmi katını ekle.'], i: YER},
    's2-artan': {c: ['Sayılar büyüyerek geldi. Geri saymak için yazıyı, üç eksi sıra diye hazırla.'], i: YER},
    's2-genel': {c: ['Başlıklar henüz üç, iki, bir değil, ya da araları bir saniye değil. Çağrıdaki süreye ve yazıya bak.'], i: [['@0:başlıklar', 'fare', 'oyun']]},
    's2-ipucu': {c: ['En üste yeni bir fonksiyon aç, üç bilgi alsın. Zamanlayıcı onun içinde dursun.'], i: [['@0:en', 'isaret', '1:function main']]},
    's2-ipucu2': {c: ['Döngüde yalnız çağrı kalsın. Ona olayı, süreyi ve hazır yazıyı ver. Süre ve yazı eski satırlarında duruyor.'], i: [['@0:döngüde', 'fare', '3:for']]},
    's2-goster': {gosteri: true, kod: B2, ortam: SADE, c: [
      ['Zamanlayıcıyı yeni bir fonksiyona yazıyorum. Yazı ona hazır geliyor.', null, 0.2], ['Döngü yalnız çağırıyor. Sayaç burada, tam zamanında okunuyor.', null, 0.3], ['Çalıştırıyorum. Üç, iki, bir.', null, 0.2],
    ], i: [['@0:zamanlayıcıyı', 'degistir', 1, 'function main(c)', [...SY(...KUR('tick', 'yazi')), '', 'function main(c)'].join('\n')], ['@0:yazı', 'fare', '1:yazi'], ['@1:döngü', 'kod', C2], ['@1:sayaç', 'fare', '13:3 - i'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:üç', 'fare', 'oyun']]},
    // 3: seyrelt
    's3-dogru': {c: ['Üç basış, tek patlama! Bu kapıcıyı artık istediğin işin önüne koyabilirsin.'], i: [['@0', 'kutla', 'oyun'], ['@0:kapıcıyı', 'fare', '1:seyrelt']]},
    's3-ayni': {c: ['Kapıda kimse yok, her basış içeri giriyor. İşten önce geçen süreyi soran bir satır yaz.'], i: [['@0:işten', 'isaret', '$yer']]},
    's3-parantez': {c: ['Saatin adını yazmışsın, saati sormamışsın. Yanına aç kapa parantez koy.'], i: YER},
    's3-icerde': {c: ['Kapıcının notu her basışta yeniden sıfırlanıyor. Kutuyu bir üst fonksiyonda bırak.'], i: YER},
    's3-isyok': {c: ['Kapı var ama arkasında iş yok. En sona, verilen işi çağıran satırı koy.'], i: YER},
    's3-sorusuz': {c: ['Saati yazıyorsun, güzel. Ama kimse ona bakmıyor. Üstüne, geçen süreyi soran satırı ekle.'], i: YER},
    's3-yazmiyor': {c: ['Soru yerinde, ama kapıcı açtığı saati yazmıyor. Sorudan sonra, kutuya şu anı yaz.'], i: [['@0:soru', 'isaret', '$yer'], ['@0:kutuya', 'fare', '3:son']]},
    's3-erken': {c: ['Saati sormadan yazmışsın, geçen süre hep sıfır çıkıyor. O satırı sorunun altına indir.'], i: YER},
    's3-eksi': {c: ['Çıkarma ters duruyor, sonuç hep eksi çıkıyor. Şu andan, son çalışmayı çıkar.'], i: YER},
    's3-ters': {c: ['Değnek hiç patlamadı. Süre dolunca durduruyor olmalısın. İşareti çevir, geçen süre küçükse dur.'], i: YER},
    's3-elle': {c: ['Üç saniyede doğru, başka sürede yanlış. Elle yazdığın sayının yerine, bilgi olarak gelen süreyi koy.'], i: [...YER, ['@0:bilgi', 'fare', '1:ms']]},
    's3-genel': {c: ['Kapı doğru zamanda açılmıyor. Sor, saati yaz, işi çalıştır. Satırların bu sırada olsun.'], i: [['@0:satırların', 'fare', '1:seyrelt']]},
    's3-ipucu': {c: ['Üç satır yetiyor. Geçen süre kısaysa dur, saati kutuya yaz, işi çalıştır.'], i: [['@0:saati', 'fare', '3:son'], ['@0:işi', 'fare', '7:is(p)']]},
    's3-ipucu2': {c: ['Geçen süre, şu an eksi son çalışma. Bu, istenen süreden küçükse geri dön.'], i: [['@0:son', 'fare', '3:son'], ['@0:istenen', 'fare', '1:ms']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, c: [
      ['Geçen süre kısaysa dur. Değilse saati yaz, altındaki satır da işi çalıştırsın.', null, 0.2], ['Basıyorum, güm. Hemen bir daha basıyorum, kapı kapalı.', null, 0.2],
    ], i: [['@0:geçen', 'ekle', 6, `        ${SORU}\n\n        ${YAZ}`], ['@0:altındaki', 'fare', '10:is(p)'], ['@1:basıyorum', 'tikla', 'calistir'], ['@1:hemen', 'panelbas', TIK], ['@1:kapı', 'fare', 'sohbet']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-sayi', K1(N0, '', 'n++;', '', 'return n;')], ['s1-cagrili', K1(N0, '', ...DEG(ART, /^\};$/, '}();'))], ['s1-vermiyor', K1(N0, '', ...DEG(ART, 'return function ()', 'function artir()'))], ['s1-sonra', K1(N0, '', ...VEREN('', 'return n++;'))], ['s1-icerde', K1(...VEREN('', N0, '', 'n++;', '', 'return n;'))], ['s1-artmiyor', K1(N0, '', ...VEREN('', 'return n;'))],
      ['s1-cevapsiz', K1(N0, '', ...VEREN('', 'n++;'))], ['s1-disari', [N0, '', ...K1(...ART)]], ['s1-genel', K1(N0, '', ...DEG(ART, 'n++', 'n += 2'))], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-let', DEG(B2, 'var i', 'let i')], ['s2-varli', D2('var n = 3 - i;', '', ...KUR(SURE, '"§e" + n'))], ['s2-cagrisiz', [...SY(...KUR('tick', 'yazi')), '', ...B2]], ['s2-hemen', K2([CAGRI], ['c.getSubject().sendTitle(yazi);'])], ['s2-sayacli', K2([CAGRI], KUR('tick', YAZI))], ['s2-csiz', K2([`sonraYaz(${SURE}, ${YAZI});`])], ['s2-ters', K2([`sonraYaz(c, ${YAZI}, ${SURE});`])],
      ['s2-tickelle', K2([CAGRI], KUR('20', 'yazi'))], ['s2-birden', K2([`sonraYaz(c, 20, ${YAZI});`])], ['s2-artan', K2([`sonraYaz(c, ${SURE}, "§e" + (i + 1));`])], ['s2-genel', K2([`sonraYaz(c, 1 + i * 10, ${YAZI});`])], ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', C2],
    ],
    3: [
      ['s3-ayni', B3], ['s3-parantez', K3(SEY(SORU.replace('now()', 'now'), '', YAZ, 'is(p);'))], ['s3-icerde', K3(F('seyrelt(ms, is)', ...VEREN('p', 'var son = 0;', '', SORU, '', YAZ, 'is(p);')))], ['s3-isyok', K3(SEY(SORU, '', YAZ))], ['s3-sorusuz', K3(SEY(YAZ, 'is(p);'))], ['s3-yazmiyor', K3(SEY(SORU, '', 'is(p);'))], ['s3-erken', K3(SEY(YAZ, '', SORU, '', 'is(p);'))],
      ['s3-eksi', K3(SEY('if (son - Date.now() < ms) return;', '', YAZ, 'is(p);'))], ['s3-ters', K3(SEY(SORU.replace('<', '>'), '', YAZ, 'is(p);'))], ['s3-elle', K3(SEY(SORU.replace('ms', '3000'), '', YAZ, 'is(p);'))], ['s3-genel', K3(SEY(SORU.replace('ms', 'ms * 2'), '', YAZ, 'is(p);'))], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
