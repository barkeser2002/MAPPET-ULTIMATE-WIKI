// 58. ders: modül kalıbı. Kiler ve anneanne: kapı, kural, defter. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
const ic = (s) => s.map((x) => (x ? '    ' + x : x));
/** Bir fonksiyonun satırları */
const F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'];
/** Modül: içi gizli, dışarıya return ile verilenler */
const MOD = (ad, ...s) => [`var ${ad} = (function ()`, '{', ...ic(s), '})();'];
const ANA = (...s) => F('main(c)', 'var p = c.getSubject();', '', ...s);
const DEG = (dizi, a, b) => dizi.map((x) => x.replace(a, b));
// ---- Cüzdan ----
const SAYFA = 'var SAYFA = "altin";', NUM = 'p.getStates().getNumber(SAYFA)', DUS = 'p.getStates().add(SAYFA, -n);';
const K_OKU = ['oku: function (p)', '{', `    return ${NUM};`, '}'], K_EKLE = ['ekle: function (p, n)', '{', '    p.getStates().add(SAYFA, n);', '}'];
const VIR = (blok) => [...blok.slice(0, -1), '},'];
// 1. kod: iki kapı
const M1 = ANA('Cuzdan.ekle(p, 25);', 'p.send("§6Bakiye: §f" + Cuzdan.oku(p));');
const K1 = (...nesne) => [...MOD('Cuzdan', SAYFA, '', 'return {', ...ic(nesne), '};'), '', ...M1], B1 = K1(), C1 = K1(...VIR(K_OKU), '', ...K_EKLE);
const IC1 = (...s) => [...MOD('Cuzdan', SAYFA, '', ...s), '', ...M1];
// 2. kod: kural kapıda
const F_OKU = F('oku(p)', `return ${NUM};`), KAPILAR = 'return { oku: oku, harca: harca };', KURAL = 'if (!(n > 0) || oku(p) < n) return false;';
const M2 = ANA('if (Cuzdan.harca(p, 30)) p.send("§aKılıç senin!");', 'else p.send("§cAltının yetmiyor.");', '', 'p.send("§6Kalan: §f" + Cuzdan.oku(p));');
const K2 = (govde, ana = M2, bas = 'harca(p, n)') => [...MOD('Cuzdan', SAYFA, '', ...F_OKU, '', ...F(bas, ...govde), '', KAPILAR), '', ...ana], BIT = [DUS, '', 'return true;'];
const B2 = K2(BIT), S2 = (sart) => K2([sart, '', ...BIT]), C2 = S2(KURAL);
// 3. kod: harcama kaydı
const M3 = ANA('Cuzdan.harca(p, 30, "kilic");', 'Cuzdan.harca(p, 20, "elma");', 'Cuzdan.harca(p, 500, "kale");');
const YAZ = 'mappet.getLogger().info("Cuzdan: " + p.getName() + " " + n + " harcadi (" + neden + "), kalan " + oku(p));';
const K3 = (...govde) => K2(govde, M3, 'harca(p, n, neden)'), B3 = K3(KURAL, '', ...BIT), S3 = (yaz) => K3(KURAL, '', DUS, yaz, '', 'return true;'), C3 = S3(YAZ);
const HILE = K2([KURAL, '', ...BIT], ANA('if (Cuzdan.harca(p, -100)) p.send("§aZengin oldum!");', 'else p.send("§cOlmaz öyle şey!");'));
// ---- Ortamlar ----
const O1 = {defter: {altin: 40}, defterGoster: true}, O3 = {defter: {altin: 100}, defterGoster: true};
// ---- Örnekler: iki script ve kiler ----
const IKI = [...F('gorev(s)', 's.add("altin", 10);'), '', ...F('market(s)', 'return s.getNumber("altin");'), '', ...ANA('var s = p.getStates();', '', 'gorev(s);', 'p.send("§6Kesen: §f" + market(s));')];
const KAVANOZ = 'var kavanoz = 3;', K_KALAN = ['kalan: function ()', '{', '    return kavanoz;', '}'], K_KOY = ['koy: function (kac)', '{', '    kavanoz += kac;', '}'];
const KILER = (nesne, ...ana) => [...MOD('Kiler', KAVANOZ, '', 'return {', ...ic(nesne), '};'), '', ...ANA(...ana)];
const KILER1 = KILER([], 'p.send("Kapıdan: " + Kiler.kalan());', 'p.send("Doğrudan: " + Kiler.kavanoz);'), KILER2 = KILER(K_KALAN, 'Kiler.koy(2);', 'p.send("Kalan: " + Kiler.kalan());');
const AL = (...govde) => MOD('Kiler', KAVANOZ, '', ...F('kalan()', 'return kavanoz;'), '', ...F('al(kac)', ...govde), '', 'return { kalan: kalan, al: al };');
const AZSA = 'if (kavanoz < kac) return false;', EKSI = 'kavanoz -= kac;', KALDI = 'mappet.getLogger().info("kalan " + kavanoz);';
const KILER3 = [...AL(EKSI, '', 'return true;'), '', ...ANA('p.send(Kiler.al(5) ? "§aAfiyet olsun!" : "§cO kadar yok.");', 'p.send("Kalan: " + Kiler.kalan());')];
const KILER4 = (...s) => [...AL(AZSA, '', ...s, '', 'return true;'), '', ...ANA('Kiler.al(2);')];
// ---- Tahta ----
const BAK = [[0, 0.3, 0.8, 0, 5]];

export default ders({
  slug: 'modul-kalibi', no: 58, seviye: 'zor', baslik: 'Modül kalıbı',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'esit', on: 0.9, art: 0.7, c: [
      'Bu dersin sonunda, sunucundaki bütün altınlar tek bir kapıdan geçecek. Çalıştırıyorum.',
      ['Kılıca otuz, elmaya yirmi gitti. İkisi de günlükte, kim ne almış belli.', null, 0.2],
      ['Biri beş yüz altına kale istedi. Parası yetmedi, defterdeki elliye de kimse dokunmadı.', null, 0.2],
    ], i: [['@0:bütün', 'fare', '1:Cuzdan'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@1:kılıca', 'fare', '27:kilic'], ['@1:günlükte', 'fare', 'sohbet'], ['@1:belli', 'kutla', 'sohbet'], ['@2:beş', 'fare', '29:kale'], ['@2:defterdeki', 'fare', 'defter']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 2, kod: HILE, ortam: O1, duzen: 'esit', art: 0.9, c: [
      'Bir hileci de eksi yüz altın harcamayı deniyor. Eksinin eksisi artı olacak, zengin olacak!',
      ['Olmaz öyle şey. Kapı yutmadı, kırk altın yerinde.', null, 0.2],
    ], i: [['@0:eksi', 'fare', '26:-100'], ['@0:eksi', 'isaret', '26:-100', '@1'], ['@1:olmaz', 'tikla', 'calistir'], ['@1:kapı', 'kutla', 'sohbet'], ['@1:kırk', 'fare', 'defter']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste fonksiyonlar, doğdukları yerin kutularını yanlarında taşıyordu. Dışarıdan kimse o kutulara dokunamıyordu.',
      'Bugün o gizli yere bir cüzdan kuracağız. Kapılarını açacağız, kapıya kural koyacağız, çıkan her altını yazacağız.',
    ], perde: {gorsel: GIRIS(58, 'Zor', 'Modül kalıbı', [['İçi gizli, kapıları açık', '@1:kapılarını'], ['Kural kapıda dursun', '@1:kural'], ['Her harcama yazılsın', '@1:çıkan']])}},
    {ad: 'dert', kisim: 'anlat', bolum: 'Herkes deftere dokununca', gosteri: true, adim: 1, kod: IKI, ortam: O1, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Görev on altın veriyor, market kesene bakıyor. Çalıştırıyorum. Elli altın, her şey yolunda.',
      ['Bir gün sayfanın adını para yapmak istedin. Görevde değiştirdin, markette unuttun.', null, 0.3],
      ['Yeniden çalıştırıyorum. Kese yine elli! Verilen on altın başka bir sayfaya gitmiş.', null, 0.3],
      'Burada iki yer var. On script olsa, onunu da tek tek bulacaktın.',
    ], i: [
      ['@0:on', 'fare', '3:add'], ['@0:market', 'fare', '8:getNumber'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:elli', 'fare', 'sohbet'], ['@1:para', 'degistir', 3, 'altin', 'para'], ['@1:markette', 'fare', '8:altin'], ['@1:markette', 'isaret', '8:"altin"', '@2'],
      ['@2:yeniden', 'tikla', 'calistir'], ['@2:kese', 'fare', 'sohbet'], ['@2:başka', 'fare', 'defter'], ['@2:başka', 'etiket', 'defter', 'iki ayrı para', 'pembe', '@3:on'], ['@3:iki', 'odak', [3, 8]],
    ]},
    {ad: 'kiler', kisim: 'anlat', bolum: 'Kiler ve anneanne', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Evdeki kurabiye kavanozunu düşün. Herkes kilere girip alıyor, sonra bir bakıyorsun, boş. Kim bitirdi, belli değil.',
      'Anneanne kavanozu dolduruyor, kilerin anahtarını da cebine koyuyor. Kurabiye isteyen artık kapıda ona söylüyor.',
      'Yarın kavanozun yeri değişse kimse fark etmez, çünkü kapı aynı kapı.',
      'Kodda bunun adı modül. Kavanoz içeride gizli, dışarıda yalnız kapılar var.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 230, y: 130, boy: 470, ad: 'kavanoz', r: 'turuncu', gir: 4, deger: [[8, '12'], ['@0:girip', '8'], ['@0:alıyor', '3'], ['@0:boş', '0'], ['@1:dolduruyor', '12']], kay: [['@2:yeri', -150, 90], ['@2:kimse', 0, 0]]},
      {t: 'kagit', x: 810, y: 150, w: 860, baslik: 'Herkes kilerde', gir: 10, son: '@1', gizle: '@1', isler: [['Ali aldı', '@0:girip'], ['Ece aldı', '@0:alıyor'], ['Kim bitirdi?', '@0:kim']], okuma: [[3, '@0:belli']]},
      {t: 'kagit', x: 810, y: 150, w: 860, baslik: 'Anneannenin kapısı', gir: '@1:anahtarını', goster: '@1:anahtarını', isler: [['Kaç tane kaldı?', '@1:kurabiye'], ['Şu kadar daha koy', '@1:söylüyor']], okuma: [[1, '@2:kapı'], [2, '@2:kapı#2']]},
      {t: 'buyuk', x: 0, y: 850, yazi: 'Modül: içi gizli, kapıları açık', punto: 100, r: 'yesil', an: '@3:adı'},
    ]}},
    {ad: 'kalip', kisim: 'anlat', bolum: 'Kalıbın kendisi', gosteri: true, adim: 1, kod: KILER1, ortam: {can: 20}, duzen: 'kod', on: 0.5, art: 0.9, c: [
      'İşte kilerin kodu. Kavanoz, bir fonksiyonun içinde duruyor.',
      'Fonksiyonun en sonunda bir parantez çifti var. Hemen çalış demek. Yani kiler, script açılır açılmaz kuruluyor.',
      'Geriye bir nesne veriyor. Bu nesnenin içine ne yazarsan, dışarıdan yalnız o görünür. Şimdi bomboş.',
      ['Bir kapı açıyorum. Adı kalan, işi kavanozdaki sayıyı söylemek.', null, 0.2],
      ['Çalıştırıyorum. Kapıdan sorunca üç geldi. Doğrudan kavanoza uzanınca tanımsız dedi, dışarıda öyle bir şey yok!', null, 0.3],
    ], i: [
      ['@0:kavanoz', 'fare', '3:kavanoz'], ['@0:kavanoz', 'odak', [3]], ['@1', 'odak', null], ['@1:parantez', 'fare', '7:()'], ['@1:parantez', 'etiket', '7:()', 'hemen çalış', 'sari', '@2'], ['@1:kiler', 'fare', '1:Kiler'],
      ['@2:nesne', 'fare', '5:return {'], ['@2:nesne', 'isaret', '5:return {', '@3'], ['@3:kapı', 'ekle', 5, ic(ic(K_KALAN)).join('\n')], ['@4', 'duzen', 'esit'], ['@4:çalıştırıyorum', 'tikla', 'calistir'], ['@4:üç', 'fare', 'sohbet'], ['@4:doğrudan', 'fare', '18:kavanoz'], ['@4:tanımsız', 'etiket', '18:Kiler.kavanoz', 'dışarıda yok', 'pembe', '@son'],
    ]},
    {ad: 'ikinci', kisim: 'anlat', gosteri: true, adim: 1, kod: KILER2, ortam: {can: 20}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Bir kapı daha, kurabiye koymak için. Üsttekinin sonuna virgül, altına yeni ad ve yeni iş.', null, 0.2],
      ['Üç kurabiye vardı, iki tane koyuyorum. Beş oldu!', null, 0.3],
    ], i: [['@0:virgül', 'yaz', 9, ','], ['@0:altına', 'ekle', 9, '\n' + ic(ic(K_KOY)).join('\n')], ['@1:iki', 'fare', '22:koy'], ['@1:koyuyorum', 'tikla', 'calistir'], ['@1:beş', 'kutla', 'sohbet']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Cüzdanın içi hazır, kapıları yok. Oku bakiyeyi söylesin, ekle de verdiğin sayı kadar artırsın.',
      'Sayfanın adını yeniden yazma. O ad içeride, sayfa kutusunda duruyor.',
    ], i: [['@0:kapıları', 'fare', '5:return {'], ['@0:kapıları', 'isaret', '5:return {'], ['@0:oku', 'fare', '14:oku'], ['@0:ekle', 'fare', '13:ekle'], ['@1:ad', 'fare', '3:SAYFA']]},
    // ---- Kuralı kapıya koy ----
    {ad: 'eksi', kisim: 'anlat', bolum: 'Kural kapıda', gosteri: true, adim: 2, kod: B2, ortam: O1, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Cüzdana bir kapı daha açıldı, harca. Kırk altınım var, otuza kılıç alıyorum. Kaldı on.',
      ['Bir kılıç daha istiyorum. Verdi! Bakiyem eksi yirmi.', null, 0.3],
      ['Daha beteri var. Eksi yüz altın harcıyorum. Zengin oldum!', null, 0.3],
    ], i: [
      ['@0:harca', 'fare', '10:harca'], ['@0:otuza', 'tikla', 'calistir'], ['@0:kaldı', 'fare', 'sohbet'], ['@1:bir', 'tikla', 'calistir'], ['@1:eksi', 'fare', 'defter'], ['@1:eksi', 'etiket', 'defter', 'eksi bakiye!', 'pembe', '@2'],
      ['@2:eksi', 'degistir', 24, '30', '-100'], ['@2:harcıyorum', 'tikla', 'calistir'], ['@2:zengin', 'kutla', 'defter'],
    ]},
    {ad: 'kural', kisim: 'anlat', gosteri: true, adim: 2, kod: B2, ortam: O1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Anneanne kurabiyeyi vermeden kavanoza bakar. O kadar yoksa vermez, hayır der.',
      'Eksi iki kurabiye istiyorum diyene de güler geçer.',
      'İkisini de geçersen kurabiyeyi alırsın, kapı evet der.',
      'Kuralı isteyen değil, kapı bilir. O yüzden kimse kuralı unutamaz.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 110, y: 130, w: 900, baslik: 'Kapıdaki kural', gir: 4, gizle: '@3', isler: [['O kadar var mı?', '@0:bakar'], ['Sıfırdan büyük mü?', '@1:eksi'], ['Ver ve evet de', '@2:geçersen']]},
      {t: 'kagit', x: 110, y: 130, w: 900, baslik: 'Kapıdaki kural', goster: '@3', isler: [['O kadar var mı?', '@3-20'], ['Sıfırdan büyük mü?', '@3-20'], ['Ver ve evet de', '@3-20']], okuma: [[1, '@3:kuralı'], [2, '@3:kapı']]},
      {t: 'buyuk', x: 1060, w: 760, y: 110, yazi: '5 kurabiye?', punto: 100, an: '@0:kurabiyeyi', r: 'pembe', alt: 'hayır, false', altAn: '@0:hayır', son: '@1-4'}, {t: 'buyuk', x: 1060, w: 760, y: 110, yazi: '-2 kurabiye?', punto: 100, an: '@1:eksi', r: 'pembe', alt: 'hayır, false', altAn: '@1:güler', son: '@2-4'},
      {t: 'buyuk', x: 1060, w: 760, y: 110, yazi: '2 kurabiye?', punto: 100, an: '@2', r: 'yesil', alt: 'evet, true', altAn: '@2:evet'},
      {t: 'kutu', x: 1310, y: 340, boy: 260, ad: 'kavanoz', r: 'turuncu', gir: 8, deger: [[10, '3'], ['@2:alırsın', '1']]}, {t: 'buyuk', x: 0, y: 880, yazi: 'Kural kapıda, unutulmaz', punto: 92, r: 'sari', an: '@3:unutamaz'},
    ]}},
    {ad: 'bekci', kisim: 'anlat', gosteri: true, adim: 2, kod: KILER3, ortam: {can: 20}, duzen: 'esit', on: 0.5, art: 0.8, c: [
      ['Kilerde deneyelim. Üç kurabiye var, beş istiyorum. Verdi, kalan eksi iki!', null, 0.2],
      ['Kapının ilk satırına soruyu yazıyorum. Kavanozdaki istenenden azsa, false deyip çık.', 'Kapının ilk satırına soruyu yazıyorum. Kavanozdaki istenenden azsa, fols deyip çık.', 0.3],
      ['Şimdi o kadar yok dedi, üç kurabiye yerinde.', null, 0.3],
    ], i: [
      ['@0:üç', 'fare', '3:3'], ['@0:beş', 'tikla', 'calistir'], ['@0:kalan', 'fare', 'sohbet'], ['@1:ilk', 'ekle', 11, '        ' + AZSA + '\n'], ['@2:şimdi', 'tikla', 'calistir'], ['@2:üç', 'kutla', 'sohbet'],
    ]},
    {ad: 'buyukmu', kisim: 'anlat', gosteri: true, adim: 2, kod: B2, ortam: O1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Eksi sayının sorusu da şöyle yazılır. Sıfırdan büyük değilse.',
      'Eksi yüz değil. Sıfır değil. Hiç yazılmamış olan da değil. Tek soru, üçünü de çeviriyor.',
      'İki soruyu dik çizgilerle bağlarsın, ya da demek. Biri tutarsa kapı hayır der.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 110, y: 150, w: 1700, punto: 92, gir: 4, parcalar: [['!', 'değilse', '@0:değilse', 'pembe', 'ust'], ['(n > 0)', 'sıfırdan büyük', '@0:sıfırdan', 'mavi'], [' || ', 'ya da', '@2:ya', 'sari', 'ust'], ['oku(p) < n', 'yetmiyorsa', '@2:biri', 'turuncu']]},
      ...[['-100', '@1:eksi'], ['0', '@1:sıfır'], ['undefined', '@1:hiç']].map(([d, an], i) => ({t: 'kutu', x: 300 + i * 500, y: 540, boy: 320, ad: 'hayır', r: 'pembe', gir: `@1+${i * 5}`, goster: `@1+${i * 5}`, deger: [[an, d]]})),
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      ['Sıra sende. Harca fonksiyonunun başına kuralı koy. Para yetmiyorsa ya da adet sıfırdan büyük değilse, false desin.', 'Sıra sende. Harca fonksiyonunun başına kuralı koy. Para yetmiyorsa ya da adet sıfırdan büyük değilse, fols desin.'],
      'Bakiyeyi yandaki oku fonksiyonuna sorabilirsin.',
    ], i: [['@0:harca', 'fare', '10:harca'], ['@0:başına', 'isaret', '12:' + DUS], ['@1:oku', 'fare', '5:oku']]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 2, kod: C2, ortam: O1, duzen: 'kod', c: ['Küçük bir deneme. Yarın altını başka bir sayfada saklamak istersen, tek satırı değiştirmen yeter. Hangisini? Üstüne dokun.'],
      dokun: {dogru: ['3:' + SAYFA], yakin: ['7:return p.getStates().getNumber(SAYFA);', '14:' + DUS], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-okuyan', baska: 'dokun-uzak'}}},
    // ---- Kapıcının defteri ----
    {ad: 'kayip', kisim: 'anlat', bolum: 'Kapının defteri', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Bir oyuncu geldi. Altınım kayboldu diyor. Ona ne cevap vereceksin?',
      'Anneanne bunu da düşünmüş. Kapının yanında bir defter asılı. Kim aldı, kaç tane, ne için.',
      'Herkes aynı kapıdan geçtiği için, tek defter bütün eve yetiyor.',
      'Bizim defterimiz Mappet günlüğü. Oyuncular onu görmez, sen görürsün.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 110, w: 760, h: 800, ad: 'Köy', gir: 4, bak: BAK, canlilar: KOY3, sohbet: [['@0:altınım', '<Ece> §cAltınım kayboldu!'], ['@0:ne', '<Ece> §cKim aldı?'], ['@3:sen', '<Sen> §aKılıç aldın, 30 altın :)']]},
      {t: 'kagit', x: 930, y: 130, w: 880, baslik: 'Kapının defteri', gir: '@1:defter', goster: '@1:defter', isler: [['Ece, 2 tane, okula', '@1:kim'], ['Ali, 1 tane, kediye', '@1:kaç'], ['Ece, 3 tane, misafire', '@1:ne']], okuma: [[1, '@2:herkes'], [2, '@2:geçtiği'], [3, '@2:tek']]},
      {t: 'buyuk', x: 930, w: 880, y: 660, yazi: 'mappet.getLogger()', punto: 74, kod: true, r: 'sari', an: '@3:günlüğü', alt: 'oyuncular görmez', altAn: '@3:oyuncular'},
    ]}},
    {ad: 'gunluk', kisim: 'anlat', gosteri: true, adim: 3, kod: KILER4(EKSI), ortam: {can: 20}, duzen: 'kod', on: 0.5, art: 0.9, c: [
      ['Kilerin kapısına bir günlük satırı ekliyorum. İçeride kaç tane kaldığını yazsın.', null, 0.2],
      ['Çalıştırıyorum. Köşeli parantezli satır, günlükten. Ama iki tane aldım, yine üç kaldı diyor!', null, 0.3],
      ['Çünkü eksiltmeden yazdım. Satırı bir aşağı alıyorum. Şimdi doğru, bir kaldı.', null, 0.3],
    ], i: [
      ['@0:ekliyorum', 'ekle', 13, '        ' + KALDI], ['@1', 'duzen', 'esit'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:köşeli', 'fare', 'sohbet'], ['@1:üç', 'etiket', 'sohbet', 'kalan 3?', 'pembe', '@2'],
      ['@2:eksiltmeden', 'odak', [14, 15]], ['@2:aşağı', 'kod', KILER4(EKSI, KALDI)], ['@2:aşağı', 'fare', '15:info'], ['@2:şimdi', 'odak', null], ['@2:şimdi', 'tikla', 'calistir'], ['@2:bir#2', 'kutla', 'sohbet'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Başarılı her harcamada günlüğe bir satır yaz. Kim, kaç altın, ne için, geriye ne kaldı.',
      'Biçimi görevde yazıyor, aynısı olsun. Ne için olduğu, fonksiyonun üçüncü bilgisi.',
    ], i: [['@0:günlüğe', 'fare', '14:add'], ['@0:geriye', 'fare', '5:oku'], ['@1:biçimi', 'fare', 'gorev'], ['@1:üçüncü', 'fare', '10:neden'], ['@1:üçüncü', 'isaret', '10:neden']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Modül hemen çalışan bir fonksiyondur, geriye yalnız kapılarını verir.',
      'İçerideki kutuya dışarıdan ulaşılmaz.',
      'Kural kapıda durursa kimse unutamaz.',
      'Tek kapı varsa, kayıt tutmak da tek satırdır.',
    ], perde: {gorsel: OZET([['(function () { ... })();', '@0:modül'], ['Kutular içeride gizli.', '@1'], ['Kural kapıda.', '@2'], ['Tek kapı, tek satır kayıt.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık sağlam bir cüzdanın var, eline sağlık! Peki bu cüzdanı on scripte kopyalayacak mısın? Yok, sıradaki derste onu kendi dosyasına taşıyacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-sayi', hicsohbet: 's1-sayi'},
      durum: [
        {hata: null, yok: '(oku|ekle)"?\\s*[:=]|function\\s+(oku|ekle)|\\{\\s*(oku|ekle)\\s*\\(', ad: 's1-ayni', yer: '~return {'}, {hata: null, kod: 'function\\s+(oku|ekle)[\\s\\S]*return\\s*\\{\\s*\\}', ad: 's1-kapisiz', yer: '~return {'}, {hata: true, kod: 'return\\s*\\{\\s*(function\\s+)?(oku|ekle)\\s*\\(', ad: 's1-icinde', yer: '~return {', yazi: 'Biçim: oku: function (p) { ... }'},
        {hata: true, kod: '\\}\\s*\\n\\s*"?(ekle|oku)"?\\s*:', ad: 's1-virgul', yer: '~ekle:', yazi: 'İlk emri kapatan } işaretinden sonra virgül koy.'}, {hata: true, kod: '\\n\\s*(oku|ekle)\\s*=\\s*function', ad: 's1-esittir', yer: '~= function', yazi: 'Nesnenin içinde = değil, iki nokta kullanılır.'}, {hata: null, kod: '(oku|ekle)\\s*:\\s*(p\\.|SAYFA)', ad: 's1-islev', yer: '~: p.', yazi: 'İşi bir fonksiyona koy: function (p) { ... }'},
        {hata: true, kod: '(oku|ekle)\\s*:\\s*function\\s*\\(\\s*n?\\s*\\)', ad: 's1-kim', yer: '~: function (', yazi: 'Parantezin içinde p de olsun.'}, {hata: null, kod: '"SAYFA"', ad: 's1-tirnak', yer: '~"SAYFA"', yazi: 'SAYFA tırnaksız yazılır.'}, {hata: true, yok: 'ekle"?\\s*:', ad: 's1-ekle', yer: '~return {', iyi: true}, {hata: true, yok: 'oku"?\\s*:', ad: 's1-oku', yer: '~return {', iyi: true},
        {sohbet: 'undefined', ad: 's1-donmuyor', yer: '~getNumber('}, {neden: 'altına 25', kod: 'setNumber\\(\\s*SAYFA\\s*,\\s*n\\s*\\)', ad: 's1-ustune', yer: '~setNumber('}, {neden: 'bir kez geçmeli', ad: 's1-ad', yer: '~("altin"', yazi: 'Burada SAYFA kutusunu kullan.'}, {neden: 'altına 25', ad: 's1-sayi', yer: '~ekle:'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-yetmez', hicsohbet: 's2-yetmez'},
      durum: [
        {hata: true, kod: 'oku\\(\\s*\\)', ad: 's2-kim', yer: '~oku()', yazi: 'Kimin bakiyesi? oku(p)'}, {kod: '[(|&!]\\s*oku\\s*[<>=]|[<>=]\\s*oku\\s*[)|&]', ad: 's2-parantez', yer: '~oku <', yazi: 'Sormak için parantez ister: oku(p)'}, {kod: 'add\\(\\s*SAYFA\\s*,\\s*-\\s*n\\s*\\);[\\s\\S]*return\\s+false[\\s\\S]*return \\{', ad: 's2-gec', yer: '~return false'},
        {kod: 'if\\s*\\([^\\n]*(oku\\(p\\)\\s*>=?\\s*n|\\bn\\s*<=?\\s*oku\\()[^\\n]*\\s*\\{?\\s*return\\s+false', ad: 's2-ters', yer: '~return false'}, {kod: 'if\\s*\\([^\\n]*\\)\\s*\\{?\\s*false', ad: 's2-returnsuz', yer: '~false;', yazi: 'return false;'}, {kod: 'if\\s*\\([^\\n]*\\)\\s*\\{?\\s*return\\s*;', ad: 's2-bos', yer: '~return;', yazi: 'return false;'},
        {neden: '12 altınla', kod: 'oku\\(p\\)[^\\n]*&&|&&[^\\n]*oku\\(p\\)', ad: 's2-ve', yer: '~&&', yazi: 'Biri tutsa yeter: ||'}, {neden: '12 altınla', yok: 'if\\s*\\([^\\n]*(oku\\(p\\)|getNumber\\()', kod: 'if\\s*\\([^\\n]*\\bn\\s*(<|>|===)', ad: 's2-yetmez', yer: '~return false', iyi: true}, {neden: '12 altınla', ad: 's2-ayni', yer: '~add('},
        {neden: '40 harcayabilmeli', ad: 's2-esit', yer: '~<=', yazi: 'Tam yeten de geçsin: <'}, {neden: 'harca\\(p, -100\\)', ad: 's2-eksi', yer: '~return false', iyi: true}, {neden: 'sıfır altınlık', ad: 's2-sifir', yer: '~return false', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni', eksik: 's3-bicim'},
      durum: [
        {hata: null, kod: 'mappet\\s*\\.\\s*info|getLogger\\s*\\.', ad: 's3-cagri', yer: '~mappet.', yazi: 'mappet.getLogger().info("...")'}, {hata: null, yok: 'getLogger', kod: '\\.send\\(', ad: 's3-send', yer: '~.send('}, {hata: null, yok: 'getLogger', ad: 's3-ayni', yer: '~add('}, {kod: '\\.(warning|error|debug)\\(', ad: 's3-duzey', yer: '~getLogger', yazi: 'Bu yalnız bir bilgi: info'},
        {neden: 'günlükte 0 kayıt', kod: 'return\\s+true;\\s*mappet', ad: 's3-gec', yer: '~getLogger'}, {neden: 'günlükte 3 kayıt', ad: 's3-erken', yer: '~getLogger'}, {neden: 'günlükte 1 kayıt', ad: 's3-red', yer: '~getLogger'}, {neden: 'günlükte [4-9] kayıt', ad: 's3-cok', yer: '~getLogger'}, {neden: 'sohbete de', ad: 's3-send', yer: '~.send('},
        {neden: 'İlk kayıt: "[^\\n]*(oku\\(p\\)|p\\.getName|\\+ ?n)', ad: 's3-tirnak', yer: '~getLogger', yazi: 'Kutular tırnağın dışında, + ile eklenir.'}, {neden: 'İlk kayıt', yok: 'getName', ad: 's3-ad', yer: '~getLogger', yazi: 'Oyuncunun adı: p.getName()'}, {neden: 'kalan 100', ad: 's3-kalan', yer: '~getLogger'}, {neden: 'İlk kayıt', kod: '\\+\\s*"\\s*harcadi \\(\\w+\\)', ad: 's3-elle', yer: '~getLogger', yazi: 'Ne için olduğu neden kutusunda.'}, {neden: 'İlk kayıt', ad: 's3-bicim', yer: '~getLogger'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Sayfanın adı yalnız burada yazıyor. Onu değiştirirsin, on script de fark etmez.'], i: [['@0:adı', 'fare', '3:altin'], ['@0:on', 'fare', '26:Cuzdan']]},
    'dokun-okuyan': {c: ['Bu satır sayfanın adını yazmıyor, kutudan alıyor. O kutunun doldurulduğu yere bak.'], i: [['@0:kutudan', 'fare', '7:SAYFA']]},
    'dokun-uzak': {c: ['Orası değil. Sayfanın adı tırnak içinde bir kez geçiyor, modülün içinde.'], i: [['@0:modülün', 'fare', '1:Cuzdan']]},
    // 1: iki kapı
    's1-dogru': {c: ['Kapılar açıldı! Kırk, yirmi beş daha, altmış beş. Sayfanın adını da yalnız cüzdan biliyor.'], i: [['@0', 'kutla', 'sohbet'], ['@0:sayfanın', 'fare', '3:SAYFA']]},
    's1-ayni': {c: ['Cüzdanın hiç kapısı yok, o yüzden ekle emrini bulamadı. Nesnenin içine oku kapısını yazarak başla.'], i: [['@0:ekle', 'fare', 'hata'], ['@0:nesnenin', 'isaret', '$yer']]},
    's1-kapisiz': {c: ['Fonksiyonlar içeride hazır, ama dışarı verilmemiş. Geri verdiğin nesneye adlarını yaz.'], i: [['@0:geri', 'isaret', '$yer']]},
    's1-icinde': {c: ['Nesnenin içinde sıra başka. Baştan ad, sonra iki nokta, sonra fonksiyon.'], i: [['@0', 'isaret', '$yer']]},
    's1-virgul': {c: ['İki kapının arasında virgül yok. İlkini kapatan süslü parantezin yanına koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-esittir': {c: ['Nesnenin içinde eşittir olmaz. Adın yanına iki nokta koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-islev': {c: ['Bu satır hemen çalışmak istiyor, ama ortada oyuncu yok. İşi bir fonksiyonun içine koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-kim': {c: ['Kapı kimin cüzdanına bakacağını bilmiyor. Fonksiyonun parantezine oyuncuyu da yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-tirnak': {c: ['Tırnak içinde yazınca defterde gerçekten bu adda bir sayfa açılıyor. Tırnakları sil, kutunun kendisi kalsın.'], i: [['@0:defterde', 'fare', 'defter'], ['@0:tırnakları', 'isaret', '$yer']]},
    's1-ekle': {c: ['Oku kapısı hazır! Yanına virgül koy, altına ekle kapısını yaz.'], i: [['@0:altına', 'isaret', '$yer'], ['@0:ekle', 'fare', 'hata']]},
    's1-oku': {c: ['Ekle kapısı hazır! Şimdi bakiyeyi geri veren oku kapısını yaz, aralarına da virgül.'], i: [['@0:bakiyeyi', 'isaret', '$yer']]},
    's1-donmuyor': {c: ['Oku sayıya bakıyor, ama kimseye söylemiyor. Satırın başına geri veren sözcüğü koy.'], i: [['@0', 'isaret', '$yer'], ['@0:söylemiyor', 'fare', 'sohbet']]},
    's1-ustune': {c: ['Yirmi beş, kırkın üstüne yazılmış. Üstüne yazan değil, ekleyen emri kullan.'], i: [['@0:yirmi', 'fare', 'defter'], ['@0:ekleyen', 'isaret', '$yer']]},
    's1-ad': {c: ['Çalışıyor! Yalnız sayfanın adı birkaç yerde yazılı, dert yine başa döner. Adın yerine sayfa kutusunu yaz.'], i: [['@0:adın', 'isaret', '$yer'], ['@0:sayfa', 'fare', '3:SAYFA']]},
    's1-sayi': {c: ['Kapılar çalışıyor, sonuç altmış beş değil. Ekle verilen sayı kadar artırmalı, oku da onu söylemeli.'], i: [['@0:sonuç', 'fare', 'sohbet'], ['@0:ekle', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Kilerdeki gibi. Ad, iki nokta, fonksiyon. İki kapının arasına da virgül.'], i: [['@0:ad', 'fare', '5:return {'], ['@0:iki#2', 'fare', '6:}']]},
    's1-ipucu2': {c: ['Oku, defterden sayfa kutusundaki sayıyı geri verir. Ekle, aynı sayfaya artıran emri kullanır.'], i: [['@0:defterden', 'fare', 'defter'], ['@0:sayfa', 'fare', '3:SAYFA']]},
    's1-goster': {gosteri: true, kod: B1, ortam: O1, c: [
      ['İlk kapı, oku. Defterdeki sayıyı geri veriyor.', null, 0.2], ['Virgül. Sonra ikinci kapı, verilen sayı kadar artırıyor.', null, 0.2], ['Çalıştırıyorum. Kırk vardı, altmış beş oldu!', null, 0.2],
    ], i: [['@0:kapı', 'ekle', 5, ic(ic(K_OKU)).join('\n')], ['@1:virgül', 'yaz', 9, ','], ['@1:ikinci', 'ekle', 9, '\n' + ic(ic(K_EKLE)).join('\n')], ['@2', 'duzen', 'oyun'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:altmış', 'kutla', 'sohbet']]},
    // 2: kural kapıda
    's2-dogru': {c: ['Kapı kuralı öğrendi! Yetmeyen dönüyor, hileci dönüyor. Bir daha çalıştır, ikinci kılıcı vermeyecek.'], i: [['@0', 'kutla', 'sohbet'], ['@0:çalıştır', 'fare', 'calistir']]},
    's2-ayni': {c: [['Kapı herkese veriyor. On iki altını olan da otuzluk kılıcı alıyor. Düşüren satırın üstüne, bakiye azsa false diyen soruyu koy.', 'Kapı herkese veriyor. On iki altını olan da otuzluk kılıcı alıyor. Düşüren satırın üstüne, bakiye azsa fols diyen soruyu koy.']], i: [['@0:düşüren', 'isaret', '$yer'], ['@0:bakiye', 'fare', '5:oku']]},
    's2-kim': {c: ['Oku, kimin bakiyesine bakacağını bilmiyor. Parantezin içine oyuncuyu yaz.'], i: [['@0', 'isaret', '$yer']]},
    's2-parantez': {c: ['Fonksiyonun yalnız adını yazmışsın, soru sorulmuyor. Parantezi, içine de oyuncuyu koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-gec': {c: ['Kural geç kalıyor, altın çoktan düşmüş. Soruyu düşüren satırın üstüne al.'], i: [['@0:soruyu', 'isaret', '$yer'], ['@0:altın', 'fare', 'defter']]},
    's2-ters': {c: ['Soru ters duruyor, parası yeteni çeviriyor. Bakiye istenenden azsa çevirsin.'], i: [['@0', 'isaret', '$yer']]},
    's2-returnsuz': {c: ['Hayır diyor, ama durmuyor. Başına geri dönen sözcüğü koy ki fonksiyon orada bitsin.'], i: [['@0', 'isaret', '$yer']]},
    's2-bos': {c: [['Çıkıyor, ama hiçbir şey demeden. Çağıran cevap bekliyor, yanına false yaz.', 'Çıkıyor, ama hiçbir şey demeden. Çağıran cevap bekliyor, yanına fols yaz.']], i: [['@0', 'isaret', '$yer']]},
    's2-ve': {c: ['Bu işaret, ikisi birden tutarsa demek. Biri tutsa yeter, araya ya da işaretini koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-yetmez': {c: ['Eksi sayılar artık geçemiyor! Ama parası yetmeyen hâlâ alıyor. Bakiyeyi de sor, istenenden azsa çevir.'], i: [['@0:bakiyeyi', 'isaret', '$yer'], ['@0:sor', 'fare', '5:oku']]},
    's2-esit': {c: ['Kırk altını olan, kırk harcayamıyor. Eşittiri sil, yalnız azsa çevirsin.'], i: [['@0', 'isaret', '$yer']]},
    's2-sifir': {c: ['Az kaldı, sıfır hâlâ geçiyor. Sıfırdan büyük değilse diye sorarsan onu da yakalar.'], i: [['@0', 'isaret', '$yer']]},
    's2-eksi': {c: ['Yetmeyen dönüyor, güzel! Ama eksi yüz harcayan hâlâ para kazanıyor. Adet sıfırdan büyük değilse, onu da çevir.'], i: [['@0:eksi', 'fare', 'denetim'], ['@0:adet', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Kapıda iki soru var. Bakiye istenenden az mı? Adet sıfırdan büyük değil mi? Biri tutarsa hayır de.'], i: [['@0:iki', 'fare', '12:add'], ['@0:bakiye', 'fare', '5:oku']]},
    's2-ipucu2': {c: [['Kilerdeki satır gibi başla. Bakiye için oku fonksiyonunu çağır, küçükse false ver. Öteki soruyu dik çizgilerle ekle.', 'Kilerdeki satır gibi başla. Bakiye için oku fonksiyonunu çağır, küçükse fols ver. Öteki soruyu dik çizgilerle ekle.']], i: [['@0:oku', 'fare', '5:oku'], ['@0:küçükse', 'fare', '12:add']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O1, c: [
      ['Kapının ilk satırı. Bakiye istenenden azsa, hayır.', null, 0.2], ['Önüne ikinci soru. Adet sıfırdan büyük değilse, yine hayır.', null, 0.2], ['Çalıştırıyorum, kılıç geldi. Bir daha, altının yetmiyor dedi. On altın yerinde!', null, 0.2],
    ], i: [['@0:ilk', 'ekle', 11, '        if (oku(p) < n) return false;\n'], ['@1:ikinci', 'arasina', 12, 'oku(p)', '!(n > 0) || '], ['@2', 'duzen', 'oyun'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:kılıç', 'fare', 'sohbet'], ['@2:bir', 'tikla', 'calistir'], ['@2:on', 'fare', 'defter']]},
    // 3: harcama kaydı
    's3-dogru': {c: ['Kapının defteri açıldı! Tek satır yazdın, sunucudaki bütün harcamalar kayda geçiyor.'], i: [['@0', 'kutla', 'sohbet'], ['@0:tek', 'fare', '15:info']]},
    's3-ayni': {c: ['Altınlar düşüyor, ama günlükte hiçbir şey yok. Düşüren satırın altına, günlüğe bilgi yazan satırı ekle.'], i: [['@0:altınlar', 'fare', 'defter'], ['@0:düşüren', 'isaret', '$yer']]},
    's3-cagri': {c: ['Günlüğü eline almadan yazamazsın. Araya günlüğü getiren emri koy, parantezleriyle birlikte.'], i: [['@0', 'isaret', '$yer']]},
    's3-send': {c: ['Bu kayıt oyuncunun sohbetine gidiyor. Onu göndermek yerine günlüğe yaz.'], i: [['@0:sohbetine', 'fare', 'sohbet'], ['@0:onu', 'isaret', '$yer']]},
    's3-duzey': {c: ['Günlüğe yazıldı, ama başka düzeyde. Bu bir uyarı ya da hata değil, düz bir bilgi. Bilgi yazan emri kullan.'], i: [['@0', 'isaret', '$yer']]},
    's3-gec': {c: ['Bu satıra hiç gelinmiyor, fonksiyon bir üstte bitiyor. Kaydı cevabın üstüne taşı.'], i: [['@0', 'isaret', '$yer']]},
    's3-erken': {c: ['Kale de yazılmış, oysa o alışveriş olmadı. Kaydı kuralın altına indir, geçenler yazılsın.'], i: [['@0:kale', 'fare', 'sohbet'], ['@0:kaydı', 'isaret', '$yer']]},
    's3-red': {c: ['Yalnız geri çevrileni yazıyorsun. Kaydı, altını düşüren satırın altına taşı.'], i: [['@0', 'isaret', '$yer']]},
    's3-cok': {c: ['Günlükte fazla satır var. Her harcama için tek bir kayıt kalsın.'], i: [['@0', 'isaret', '$yer'], ['@0:günlükte', 'fare', 'sohbet']]},
    's3-tirnak': {c: ['Tırnağın içindekiler olduğu gibi yazıldı. Değişen bilgileri dışarı çıkar, artıyla ekle.'], i: [['@0', 'isaret', '$yer'], ['@0:olduğu', 'fare', 'sohbet']]},
    's3-ad': {c: ['Kayıtta harcayanın adı yok. Oyuncudan adını iste, sayının önüne koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-kalan': {c: ['Kaldı diye eski bakiye yazılmış. Kaydı düşüren satırın altına al, kilerde de öyle olmuştu.'], i: [['@0', 'isaret', '$yer'], ['@0:eski', 'fare', 'defter']]},
    's3-elle': {c: ['Elmayı da kılıç diye yazacaksın. Ne için olduğunu elle yazma, üçüncü bilgi kutusundan al.'], i: [['@0:ne', 'isaret', '$yer'], ['@0:üçüncü', 'fare', '10:neden']]},
    's3-bicim': {c: ['Kayıt düşüyor, güzel! Yazısı görevdekiyle aynı değil. Boşluklara, paranteze ve virgüle harf harf bak.'], i: [['@0:yazısı', 'fare', 'gorev'], ['@0:boşluklara', 'isaret', '$yer']]},
    's3-ipucu': {c: ['Kayıt iki satırın arasına gelir. Altın düştükten sonra, evet cevabından hemen önce.'], i: [['@0:altın', 'fare', '14:add'], ['@0:evet', 'fare', '16:return true']]},
    's3-ipucu2': {c: ['Yazıyı artılarla kur. Oyuncunun adı, sayı, parantez içinde neden, en sonda oku ile kalan.'], i: [['@0:yazıyı', 'fare', 'gorev'], ['@0:neden', 'fare', '10:neden'], ['@0:oku', 'fare', '5:oku']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, c: [
      ['Altın düştükten sonra günlüğe bilgi yazıyorum. Kim harcadı?', null, 0.2], ['Kaç altın, ne için.', null, 0.2], ['En sonda, oku ile kalan bakiye.', null, 0.2], ['Çalıştırıyorum. Kılıç ve elma yazıldı, kale yok. Çünkü o alışveriş hiç olmadı.', null, 0.2],
    ], i: [['@0:günlüğe', 'ekle', 14, '        mappet.getLogger().info("Cuzdan: " + p.getName());'], ['@1:kaç', 'arasina', 15, ');', ' + " " + n + " harcadi (" + neden'], ['@2:kalan', 'arasina', 15, ');', ' + "), kalan " + oku(p)'], ['@3', 'duzen', 'oyun'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:kılıç', 'fare', 'sohbet'], ['@3:elma', 'kutla', 'sohbet']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-kapisiz', IC1(...F('oku(p)', `return ${NUM};`), '', 'return {', '};')], ['s1-icinde', K1('function oku(p)', ...K_OKU.slice(1))], ['s1-virgul', K1(...K_OKU, '', ...K_EKLE)], ['s1-esittir', K1('oku = function (p)', ...VIR(K_OKU).slice(1), '', ...K_EKLE)], ['s1-islev', K1(`oku: ${NUM},`, '', ...K_EKLE)], ['s1-kim', DEG(C1, 'ekle: function (p, n)', 'ekle: function (n)')],
      ['s1-tirnak', DEG(C1, '(SAYFA', '("SAYFA"')], ['s1-ekle', K1(...K_OKU)], ['s1-oku', K1(...K_EKLE)], ['s1-donmuyor', DEG(C1, 'return p.', 'p.')], ['s1-ustune', DEG(C1, 'add(SAYFA', 'setNumber(SAYFA')], ['s1-ad', DEG(C1, '(SAYFA', '("altin"')], ['s1-sayi', DEG(C1, 'SAYFA, n)', 'SAYFA, 1)')], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-kim', S2('if (oku() < n) return false;')], ['s2-parantez', S2('if (oku < n) return false;')], ['s2-gec', K2([DUS, KURAL, '', 'return true;'])], ['s2-ters', S2('if (oku(p) > n) return false;')], ['s2-returnsuz', S2('if (oku(p) < n) false;')], ['s2-bos', S2('if (oku(p) < n) return;')], ['s2-ve', S2('if (!(n > 0) && oku(p) < n) return false;')],
      ['s2-yetmez', S2('if (!(n > 0)) return false;')], ['s2-esit', S2('if (!(n > 0) || oku(p) <= n) return false;')], ['s2-sifir', S2('if (n < 0 || oku(p) < n) return false;')], ['s2-eksi', S2('if (oku(p) < n) return false;')], ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', C2],
    ],
    3: [
      ['s3-ayni', B3], ['s3-cagri', S3(YAZ.replace('.getLogger()', ''))], ['s3-send', S3(YAZ.replace('mappet.getLogger().info', 'p.send'))], ['s3-duzey', S3(YAZ.replace('info', 'warning'))], ['s3-gec', K3(KURAL, '', ...BIT, YAZ)], ['s3-erken', K3(YAZ, KURAL, '', ...BIT)], ['s3-red', K3('if (!(n > 0) || oku(p) < n)', '{', '    ' + YAZ, '    return false;', '}', '', ...BIT)], ['s3-cok', K3(KURAL, '', DUS, YAZ, YAZ, '', 'return true;')],
      ['s3-tirnak', S3('mappet.getLogger().info("Cuzdan: " + p.getName() + " 30 harcadi (kilic), kalan oku(p)");')], ['s3-ad', S3(YAZ.replace('p.getName()', 'p'))], ['s3-kalan', K3(KURAL, '', YAZ, ...BIT)], ['s3-elle', S3(YAZ.replace('" harcadi (" + neden + "), kalan "', '" harcadi (elma), kalan "'))], ['s3-bicim', S3(YAZ.replace('), kalan', ') kalan'))], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
