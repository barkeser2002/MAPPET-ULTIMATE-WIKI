// 17. ders: ilk proje, şans kutusu. Biçim: ../OKU.md
import {GIRIS, K, KOY3, OZET, UCLU, ders} from './sahne/arac.mjs';
// ---- Kod beş adımda büyür; her adım öncekinin üstüne eklenir ----
const ic = (l) => l.map((x) => (x ? '    ' + x : x)), is = (ad, ...l) => [`function ${ad}`, '{', ...ic(l), '}'];
const LISTE = ['var ODULLER = [', '    { id: "minecraft:bread",      adet: 5, ad: "Ekmek" },', '    { id: "minecraft:iron_ingot", adet: 3, ad: "Demir külçe" },', '    { id: "minecraft:gold_ingot", adet: 2, ad: "Altın külçe" },', '    { id: "minecraft:diamond",    adet: 1, ad: "Elmas" }', '];', ''];
const BEKCI = ['var p = c.getSubject();', '', 'if (!p || !p.isPlayer()) return;', ''];
const SEC = 'var odul = ODULLER[Math.floor(Math.random() * ODULLER.length)];', VER = 'p.giveItem(mappet.createItem(odul.id, odul.adet));', YAZ = 'p.send("§7Kutudan çıkan: §f" + odul.ad);';
const K1 = (...l) => [...LISTE, ...is('main(c)', ...BEKCI, ...l)], BAS1 = K1('var odul = ODULLER[0];', '', 'p.giveItem(mappet.createItem(odul.id, 1));', 'p.send("§7Kutudan çıkan: §f?");'), SON1 = K1(SEC, '', VER, YAZ);
const BUL = ['var p = c.getServer().getPlayer(ad);', '', 'if (!p) return;', ''], AC = 'ac(c, String(p.getName()));', SAY = 'var kacinci = Math.floor(p.getStates().add("kutu_sayi", 1));', BASLIK = 'p.sendTitle("§6" + odul.ad);', KACINCI = 'p.send("§7Bu " + kacinci + ". kutun.");';
const K2 = (ac, main = [AC]) => [...LISTE, ...is('ac(c, ad)', ...BUL, ...ac), '', ...is('main(c)', ...BEKCI, ...main)], BAS2 = K2([SEC, '', VER]), ACIK = [SEC, SAY, '', VER, BASLIK, KACINCI], SON2 = K2(ACIK);
const GECEN = ['var defter = p.getStates();', 'var gecen = (Date.now() - defter.getNumber("kutu_son")) / 1000;', ''], KALAN = 'p.sendActionBar("§cYeni kutuya " + Math.ceil(BEKLEME - gecen) + " saniye var.");', EGER = ['if (gecen < BEKLEME)', '{', '    ' + KALAN, '    return;', '}'], ZAMAN = 'defter.setNumber("kutu_son", Date.now());';
const K3 = (main, ac = ACIK) => ['var BEKLEME = 60;', '', ...K2(ac, [...GECEN, ...main])], BIR = "// 1. gecen, BEKLEME'den küçükse kalan süreyi yaz ve bitir", IKI = '// 2. şimdiki zamanı kutu_son sayfasına yaz', BAS3 = K3([BIR, '', IKI, '', AC]), SON3 = K3([...EGER, '', ZAMAN, '', AC]);
const AD = 'var ad = String(p.getName());', ACILIYOR = 'p.sendActionBar("§7Kutu açılıyor...");', NOT = 'c.scheduleScript(30, function (c2) { ac(c2, ad); });', K4 = (...l) => K3([...EGER, '', ZAMAN, '', ...l]), SON4 = K4(AD, '', ACILIYOR, NOT);
const K5 = (...ac) => K3([...EGER, '', ZAMAN, '', AD, '', ACILIYOR, NOT], ac), GARANTI = ['if (kacinci % 10 === 0)', '{', '    odul = ODULLER[3];', '}'], SON5 = K5(SEC, SAY, '', ...GARANTI, '', VER, BASLIK, KACINCI);
// Kutunun adı tırnağın içinde mi: satırda tırnaklar çift çift atlanır, açık kalanın içine bakılır
const TIRNAK = (ad) => `\\n[^"\\n]*(?:"[^"\\n]*"[^"\\n]*)*"[^"\\n]*(?:${ad})`;
// ---- Anlatım kodları ve dünya ----
const KILIC = K('var kilic = { ad: "Buz Kılıcı", guc: 7 };', '', 'p.send("§b" + kilic.ad + ", gücü " + kilic.guc);');
const SELAM = K('p.sendTitle("§eMerhaba!");'), O = {tetik: 'sagtik', elde: 'ender_chest'}, OD = {...O, defterGoster: true}, OI = {...OD, kontrol: ['ilerlet']};
const EL = {elde: [[0, 'ender_chest']], esyalar: [[0, 'ender_chest', -20]], bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3};
const YAN = (l) => l.map(([ad, r, z], i) => ({t: 'kutu', x: 130 + i * 430, y: 90, boy: 340, ad: String(i), deger: [[z, ad]], gir: 4 + i * 4, r}));

export default ders({
  slug: 'sans-kutusu', no: 17, seviye: 'kolay', baslik: 'İlk projen: şans kutusu',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kod: SON5, ortam: {...OI, defter: {kutu_sayi: 8}}, duzen: 'oyun', on: 0.9, art: 0.9, c: [
      'Bu dersin sonunda elindeki kutu, senin yazdığın bir şans kutusu olacak.',
      ['Sağ tıklıyorum. Kutu açılıyor, bakalım ne çıkacak.', null, 0.2],
      'İşte ödülüm! Kaçıncı kutum olduğunu da biliyor.',
      ['Hemen bir daha basıyorum. Olmaz, biraz beklemem gerekiyor.', null, 0.2],
    ], i: [
      ['@0:elindeki', 'fare', 'hotbar'], ['@1:tıklıyorum', 'tikla', 'calistir'], ['@1:bakalım', 'fare', 'oyun'], ['@2:ödülüm', 'kutla', 'oyun'], ['@2:kaçıncı', 'fare', 'sohbet'], ['@3:basıyorum', 'tikla', 'calistir'], ['@3:olmaz', 'fare', 'hotbar'],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: BAS1, ortam: O, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Büyük scriptler bir oturuşta yazılmaz. En küçük parçayı yazar, dener, sonra üstüne eklersin.',
      'Biz de beş parçada kuracağız. Rastgele ödül, başlık ve sayaç, bekleme süresi, yavaş açılış ve elmas garantisi.',
    ], perde: {gorsel: GIRIS(17, 'Kolay', 'İlk projen: şans kutusu', [['Rastgele ödül', '@1:rastgele'], ['Başlık ve sayaç', '@1:başlık'], ['Bekleme süresi', '@1:bekleme'], ['Yavaş açılış', '@1:yavaş'], ['Elmas garantisi', '@1:elmas']], '@1', 'Beş parça')}},
    {ad: 'paket', kisim: 'anlat', bolum: 'Ödül tablosu', gosteri: true, adim: 1, kod: BAS1, ortam: O, duzen: 'tahta', on: 0.5, art: 0.7, c: [
      'Bir ödülün üç bilgisi var. Hangi eşya olduğu, kaç tane verileceği ve ekranda görünecek adı.',
      'Birbirine ait bilgileri süslü parantezle tek pakette toplarız. Bu pakete nesne denir.',
      'İçindekini de noktayla okuruz. Ödülün adedi beş, adı ekmek.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 90, y: 230, w: 1740, punto: 56, gir: 4, parcalar: [['{ '], ['id: "minecraft:bread"', 'hangi eşya', '@0:hangi', 'mavi'], [', '], ['adet: 5', 'kaç tane', '@0:kaç', 'sari', 'ust'], [', '], ['ad: "Ekmek"', 'görünecek adı', '@0:ekranda', 'yesil'], [' }']]},
      {t: 'buyuk', y: 560, yazi: 'Üç bilgi, tek paket', punto: 120, r: 'turuncu', an: '@1:tek', son: '@2-6'},
      {t: 'kutu', x: 420, y: 480, boy: 400, ad: 'odul.adet', deger: [['@2:beş', '5']], gir: '@2:içindekini', goster: '@2:içindekini', r: 'sari'}, {t: 'kutu', x: 1100, y: 480, boy: 400, ad: 'odul.ad', deger: [['@2:ekmek', 'Ekmek']], gir: '@2:okuruz', goster: '@2:okuruz', r: 'yesil'},
    ]}},
    {ad: 'nesne', kisim: 'anlat', gosteri: true, adim: 1, kod: KILIC, duzen: 'esit', art: 0.7, c: [
      'Canlı bakalım. Burada bir kılıcın adı ve gücü aynı pakette.',
      ['Kutunun adını, noktayı ve istediğim bilginin adını yazıyorum. Çalıştırınca ikisi de geliyor.', null, 0.2],
    ], i: [
      ['@0:kılıcın', 'odak', [5]], ['@0:kılıcın', 'fare', '5:kilic'], ['@0:adı', 'fare', '5:ad:'], ['@0:gücü', 'fare', '5:guc'], ['@1', 'odak', null],
      ['@1:kutunun', 'etiket', '7:kilic.ad', 'paketin içinden oku', 'yesil', '@1:çalıştırınca'], ['@1:kutunun', 'fare', '7:kilic.ad'], ['@1:çalıştırınca', 'tikla', 'calistir'], ['@1:ikisi', 'fare', 'sohbet'],
    ]},
    {ad: 'liste', kisim: 'anlat', gosteri: true, adim: 1, kod: BAS1, ortam: O, duzen: 'tahta', art: 0.8, c: [
      'Ödül tablosu, böyle dört paketi olan bir dizi. Hatırla, sıralar sıfırdan başlar.',
      'Rastgele bir sıra seçeriz. O sıradaki paket ne ise, ödül odur.',
      'Rastgele sıra kalıbını dizileri öğrenirken yazmıştın, burada aynısı işe yarayacak.',
    ], perde: {gorsel: [
      ...YAN([['Ekmek', 'sari', '@0:dört'], ['Demir', 'mavi', '@0:paketi'], ['Altın', 'turuncu', '@0:olan'], ['Elmas', 'yesil', '@0:bir']]),
      {t: 'etiket', x: 300, y: 620, yazi: 'İlk sıra 0', an: '@0:sıfırdan', son: '@1-6', yer: 'alt', uzak: 50, r: 'pembe', punto: 52},
      {t: 'etiket', x: 730, y: 620, yazi: 'Bu mu?', an: '@1:rastgele', son: '@1:sıra', yer: 'alt', uzak: 50, r: 'pembe', punto: 52}, {t: 'etiket', x: 1590, y: 620, yazi: 'Bu mu?', an: '@1:sıra', son: '@1:seçeriz', yer: 'alt', uzak: 50, r: 'pembe', punto: 52}, {t: 'etiket', x: 1160, y: 620, yazi: 'Ödül bu!', an: '@1:seçeriz', yer: 'alt', uzak: 50, r: 'yesil', punto: 52},
      {t: 'parcali', x: 260, y: 850, w: 1400, punto: 64, gir: '@2', goster: '@2', parcalar: [['ODULLER[ '], ['rastgele sıra', '', '@2:kalıbını', 'yesil'], [' ]']]},
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Şu an hep ilk ödül çıkıyor, hem de bir tane.',
      'Ödülü rastgele seç, kendi adedi kadar ver ve adını sohbete yaz.',
    ], i: [['@0:ilk', 'fare', '14:[0]'], ['@0:bir', 'fare', '16:1)'], ['@1:rastgele', 'isaret', '14:ODULLER[0]'], ['@1:rastgele', 'fare', '14:0]'], ['@1:adedi', 'fare', '16:1)'], ['@1:adını', 'fare', '17:?']]},
    {ad: 'fonk', bolum: 'Başlık ve sayaç', gosteri: true, adim: 2, kod: BAS2, ortam: OD, duzen: 'tahta', on: 0.6, art: 0.7, c: [
      'İkinci parça. Kutuyu açma işini ayrı bir fonksiyona taşıdık.',
      'Ona oyuncuyu değil, adını veriyoruz. Çünkü birazdan kutu geç açılacak ve oyuncuyu yeniden bulmamız gerekecek.',
      'Eksik iki şey var. Ekranın ortasında bir başlık ve kaçıncı kutu olduğunu bilen bir sayaç.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 120, y: 130, w: 720, baslik: 'main', gir: 4, isler: [['Kim tıkladı?', '@0:ikinci'], ['Kutuyu ona aç', '@0:kutuyu']], okuma: [[2, '@0:ayrı']]},
      {t: 'etiket', x: 480, y: 480, yazi: 'Oyuncunun adını verir', an: '@1:adını', son: '@2-6', yer: 'alt', uzak: 80, r: 'mavi', punto: 50},
      {t: 'kagit', x: 1020, y: 130, w: 780, baslik: 'ac', gir: '@0:ayrı', goster: '@0:ayrı', isler: [['Oyuncuyu adıyla bul', '@0:ayrı'], ['Rastgele ödül seç', '@0:fonksiyona'], ['Ödülü ver', '@0:taşıdık'], ['Başlık göster', '@2:başlık'], ['Say ve sohbete yaz', '@2:sayaç']], okuma: [[1, '@1:yeniden'], [4, '@2:başlık'], [5, '@2:sayaç']]},
    ]}},
    {ad: 'sayac', gosteri: true, adim: 2, kod: SELAM, ortam: {defterGoster: true}, duzen: 'kod', art: 0.7, c: [
      ['İkisini küçük bir örnekte göreyim. Defterdeki sayıyı bir artırıp yeni halini kutuya koyuyorum.', null, 0.2],
      ['Mesajı üç parça yazıyorum. Yazı, sayı, yazı.', null, 0.2],
      ['İki kez çalıştırıyorum. Sayaç arttı ve defterde kaldı.', null, 0.2],
    ], i: [
      ['@0:defterdeki', 'ekle', 4, '    var kac = Math.floor(p.getStates().add("selam", 1));\n'], ['@1:mesajı', 'ekle', 7, '    p.send("§7Bu " + kac + ". selamın.");'],
      ['@1:yazı#2', 'duzen', 'esit'], ['@2:iki', 'tikla', 'calistir'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:arttı', 'fare', 'sohbet'], ['@2:defterde', 'fare', 'defter'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Ödülün adı ekranın ortasında başlık olarak çıksın.',
      ['Bir de kutuları say. Defterde kutu_sayi bir artsın, sohbete kaçıncı kutu olduğu yazılsın.', 'Bir de kutuları say. Defterde kutu sayı bir artsın, sohbete kaçıncı kutu olduğu yazılsın.'],
    ], i: [['@0:ödülün', 'fare', '16:p.giveItem'], ['@0:ödülün', 'isaret', '16:p.giveItem(mappet.createItem(odul.id, odul.adet));'], ['@1:kutuları', 'fare', '14:var odul'], ['@1:sohbete', 'fare', '17:}']]},
    {ad: 'sure', bolum: 'Bekleme süresi', gosteri: true, adim: 3, kod: BAS3, ortam: OI, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Şu anda oyuncu tıkladıkça ödül alıyor. Araya bir dakika koyalım.',
      'Kutu açılınca zamanı deftere yazarız. Yeni tıklamada, o andan beri kaç saniye geçti diye bakarız.',
      'Süre dolduysa kutu yine açılır.',
    ], perde: {gorsel: UCLU([
      ['İlk tık', 'Açıldı, zamanı yaz', 4, {...EL, vur: ['@1:kutu'], esyalar: [[0, 'ender_chest', -20], [1, 'bread', '@1:açılınca', 5]], baslik: ['@1:açılınca', '§6Ekmek']}],
      ['10 saniye sonra', '50 saniye daha var', '@1:yeni', {...EL, vur: ['@1:tıklamada'], esyalar: [[0, 'ender_chest', -20], [1, 'bread', -20, 5]], aksiyon: [['@1:geçti', '§c50 saniye var.']]}],
      ['1 dakika sonra', 'Yeniden açıldı', '@2:süre', {...EL, vur: ['@2:dolduysa'], esyalar: [[0, 'ender_chest', -20], [1, 'bread', -20, 5], [2, 'gold_ingot', '@2:açılır', 2]], baslik: ['@2:açılır', '§6Altın külçe']}],
    ])}},
    {ad: 'gecen', gosteri: true, adim: 3, kod: BAS3, ortam: OI, duzen: 'esit', art: 0.7, c: [
      ['Geçen süreyi bulan satır hazır. Şimdiden son açılışı çıkarır, saniyeye çevirir.', null, 0.2],
      'Hiç kutu açmamış oyuncuda son açılış sıfırdır. Geçen süre kocaman çıkar, ilk kutu hemen açılır.',
      'Altında iki boş yer var ve sıraları önemli. Zamanı kontrolden erken yazarsan, her acele tık süreyi baştan başlatır.',
    ], i: [
      ['@0:geçen', 'fare', '31:var gecen'], ['@0:geçen', 'odak', [31]], ['@0:şimdiden', 'fare', '31:Date.now()'], ['@0:son', 'fare', '31:"kutu_son"'], ['@0:saniyeye', 'fare', '31:1000'],
      ['@1:hiç', 'fare', '31:defter.getNumber'], ['@2:altında', 'odak', [33, 35]], ['@2:iki', 'fare', '33:// 1'], ['@2:zamanı', 'fare', '35:// 2'], ['@2:her', 'odak', null],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Birinci yere, süre dolmadıysa kalan saniyeyi aksiyon çubuğuna yazıp duran bir kontrol koy.',
      'İkinci yere de şimdiki zamanı deftere yazan satırı.',
    ], i: [['@0:birinci', 'fare', '33:// 1'], ['@0:birinci', 'isaret', '33:// 1.'], ['@0:aksiyon', 'fare', 'hotbar'], ['@1:ikinci', 'fare', '35:// 2'], ['@1:ikinci', 'isaret', '35:// 2.']]},
    {ad: 'heyecan', bolum: 'Heyecanı uzat', gosteri: true, adim: 4, kod: SON3, ortam: OI, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Ödül anında çıkınca heyecan kalmıyor. Kutu bir buçuk saniyede açılsın.',
      'Açma işini zaten ayrı bir fonksiyona koymuştuk. Geriye onu hemen değil, sonra çağırmak kaldı.',
      'Notun içinde o fonksiyonu, sakladığın adla çağırırsın.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 460, y: 60, w: 1000, h: 580, ad: 'Oyun', ...EL, vur: ['@0:anında'], aksiyon: [['@0:kutu', '§7Kutu açılıyor...', '@1:açma']], baslik: ['@1:açma', '§6Elmas'], esyalar: [[0, 'ender_chest', -20], [1, 'diamond', '@1:açma']]},
      {t: 'parcali', x: 110, y: 780, w: 1700, punto: 52, gir: '@1:geriye', goster: '@1:geriye', parcalar: [['c.scheduleScript('], ['?', 'kaç tick', '@1:sonra', 'sari', 'ust'], [', '], ['function (c2)', 'zamanı gelince', '@2:notun', 'mavi'], [' { '], ['ac(c2, ad);', 'kutuyu aç', '@2:fonksiyonu', 'yesil', 'ust'], [' });']]},
    ]}},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Bütün iş son satırda. Adı sakla, kutu açılıyor yaz, sonra bir not bırak.',
      'Ödül bir buçuk saniye sonra çıksın.',
    ], i: [['@0:son', 'fare', '41:ac(c'], ['@0:son', 'isaret', '41:ac(c, String(p.getName()));'], ['@0:kutu', 'fare', 'hotbar']]},
    {ad: 'kalan', bolum: 'Elmas garantisi', gosteri: true, adim: 5, kod: SON4, ortam: {...OI, defter: {kutu_sayi: 8}}, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Son parça. Şansı kötü giden oyuncu üzülmesin diye, her onuncu kutudan elmas çıkacak.',
      'Yüzde işareti bölümden kalanı verir. On yediyi ona bölersen yedi kalır. Yirmiyi bölersen hiç kalmaz.',
      'Demek ki kalan sıfırsa, sıra elmasta.',
    ], perde: {gorsel: [
      {t: 'buyuk', y: 330, yazi: '10, 20, 30...', punto: 170, r: 'yesil', an: 4, son: '@1-6', alt: 'Bu kutulardan hep elmas', altAn: '@0:elmas'},
      {t: 'parcali', x: 130, y: 170, w: 760, punto: 96, gir: '@1', goster: '@1', parcalar: [['17 '], ['%', 'kalan', '@1:kalanı', 'pembe', 'ust'], [' 10']]}, {t: 'buyuk', x: 130, w: 760, y: 400, yazi: '7 kalır', punto: 130, r: 'turuncu', an: '@1:yedi#2'},
      {t: 'parcali', x: 1030, y: 170, w: 760, punto: 96, gir: '@1:yirmiyi', goster: '@1:yirmiyi', parcalar: [['20 '], ['%', 'kalan', '@1:yirmiyi+10', 'pembe', 'ust'], [' 10']]}, {t: 'buyuk', x: 1030, w: 760, y: 400, yazi: '0 kalır', punto: 130, r: 'yesil', an: '@1:hiç'},
      {t: 'buyuk', y: 740, yazi: 'Kalan 0 ise elmas', punto: 130, r: 'yesil', an: '@2:sıfırsa'},
    ]}},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Bu adım tamamen senin. Onuncu, yirminci, otuzuncu kutudan elmas çıksın, ötekiler rastgele kalsın.',
      'Kaçıncı kutu olduğunu zaten biliyorsun. Ödül verilmeden bak, gerekiyorsa ödül kutusunun içini değiştir.',
    ], i: [['@1:kaçıncı', 'fare', '17:kacinci'], ['@1:kaçıncı', 'isaret', '17:kacinci'], ['@1:verilmeden', 'fare', '19:p.giveItem'], ['@1:gerekiyorsa', 'fare', '16:odul']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 5, kod: SON5, ortam: OI, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Küçük bir parça yaz, dene, sonra üstüne ekle.',
      'Birbirine ait bilgileri bir pakette topla, noktayla oku.',
      'Bekleme süresinde kontrol yukarıda, zamanı yazmak aşağıda.',
      'Yüzde işareti kalanı verir, her onuncuyu onunla bulursun.',
    ], perde: {gorsel: OZET([['Küçük parça yaz, dene, ekle.', '@0:küçük'], ['Paket: { adet: 5 }, okuması: odul.adet', '@1:birbirine'], ['Süreye bak, sonra zamanı yaz.', '@2:kontrol'], ['kacinci % 10 === 0: her onuncu.', '@3:yüzde']], 66)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Hiç kod bilmeden başladın, şimdi kendi sistemin var. Eline sağlık! Sıradaki derste bu kutuyu gerçek oyuna koyacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', baska: false,
      durum: [
        {hata: null, kod: 'ODULLER\\s*\\[\\s*Math\\s*\\.\\s*random', ad: 's1-kusurat', yer: '~Math.random'}, {hata: null, kod: 'var\\s+odul\\s*=\\s*Math', ad: 's1-paket', yer: '~var odul'}, {kod: 'random\\s*\\(\\s*\\)\\s*\\*\\s*[0-35-9]', ad: 's1-uzunluk', yer: '~Math.random'},
        {kod: 'ODULLER\\s*\\[\\s*\\d\\s*\\]', ad: 's1-sifir', yer: '~var odul'}, {kod: 'odul\\s*\\.\\s*id\\s*,\\s*\\d', ad: 's1-adet', yer: '~giveItem'}, {kod: TIRNAK('odul\\s*\\.\\s*ad'), ad: 'tirnakici', yer: '~p.send('}, {kod: '\\+\\s*odul\\s*\\)', ad: 'hepsi', yer: '~p.send('}, {kod: '§f\\s*\\?', ad: 's1-soru', yer: '~?'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', baska: false, tani: {eksik: 's2-metin', hicsohbet: 's2-yaz'},
      durum: [
        {hata: null, kod: 'main[\\s\\S]*(sendTitle|\\.\\s*add\\s*\\()', ad: 's2-main', yer: '~function ac'}, {hata: null, kod: 'kacinci[\\s\\S]*var\\s+kacinci', ad: 's2-erken', yer: '~kacinci'},
        {kod: TIRNAK('odul\\s*\\.\\s*ad|kacinci'), ad: 'tirnakici'}, {kod: '\\+\\s*odul\\s*\\)', ad: 'hepsi', yer: '~sendTitle'}, {kod: 'sendTitle\\s*\\(\\s*"[^"]*"\\s*\\)', ad: 's2-sabit', yer: '~sendTitle'}, {yok: 'sendTitle', ad: 's2-baslik'}, {yok: '\\.\\s*add\\s*\\(', ad: 's2-say'},
        {kod: '\\.\\s*add\\s*\\(\\s*"(?!kutu_sayi")', ad: 's2-anahtar', yer: '~.add('}, {yok: 'kutun', ad: 's2-yaz'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2', 's3-ipucu3'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni'},
      durum: [
        {kod: TIRNAK('BEKLEME|gecen'), ad: 'tirnakici'}, {kod: 'setNumber[\\s\\S]*if\\s*\\(\\s*gecen', ad: 's3-sira', yer: '~setNumber'}, {kod: 'if\\s*\\(\\s*gecen\\s*>[^}]*return', ad: 's3-ters', yer: '~if (gecen'}, {kod: 'if\\s*\\(\\s*gecen[^{;]*\\{[^}]*setNumber', ad: 's3-icerde', yer: '~setNumber'},
        {kod: 'setNumber', yok: 'if\\s*\\(\\s*(gecen|BEKLEME)', ad: 's3-kontrol'}, {kod: 'if\\s*\\(\\s*(gecen|BEKLEME)', yok: 'if\\s*\\(\\s*(gecen|BEKLEME)[^}]*return', ad: 's3-durmuyor', yer: '~if (gecen'}, {kod: 'if\\s*\\(\\s*(gecen|BEKLEME)', yok: 'setNumber', ad: 's3-zaman'}, {kod: 'setNumber\\s*\\(\\s*"(?!kutu_son")', ad: 's3-anahtar', yer: '~setNumber'}, {kod: 'setNumber\\s*\\(\\s*"kutu_son"\\s*,\\s*(?!\\s*Date)', ad: 's3-deger', yer: '~setNumber'},
        {kod: 'if\\s*\\(\\s*(gecen|BEKLEME)', yok: 'sendActionBar', ad: 's3-sessiz', yer: '~if (gecen'}, {kod: 'sendActionBar', yok: 'BEKLEME\\s*-\\s*gecen', ad: 's3-kalan', yer: '~sendActionBar'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', baska: false, tani: {degismedi: 's4-ayni'},
      durum: [
        {hata: null, kod: 'scheduleScript\\s*\\(\\s*[\\d.]+\\s*,\\s*ac\\s*\\(', ad: 's4-parantez', yer: '~scheduleScript'}, {hata: true, kod: 'scheduleScript', yok: '\\}\\s*\\)', ad: 's4-kapanis', yer: '~scheduleScript', yazi: 'Notun sonu şöyle kapanır: });'}, {hata: null, kod: 'scheduleScript', yok: 'var\\s+ad\\s*=', ad: 's4-ad', yer: '~scheduleScript'},
        {kod: '\\n\\s*ac\\s*\\(\\s*c\\s*,[\\s\\S]*scheduleScript|scheduleScript[^\\n]*\\n\\s*ac\\s*\\(\\s*c\\s*,', ad: 's4-eski', yer: '~    ac(c'}, {kod: 'a[çc][ıi]l[ıi]yor', yok: 'scheduleScript', ad: 's4-hemen'}, {kod: 'scheduleScript', yok: 'a[çc][ıi]l[ıi]yor', ad: 's4-yazi'}, {kod: 'scheduleScript\\s*\\(\\s*1500\\b', ad: 's4-mili', yer: '~scheduleScript'}, {kod: 'scheduleScript\\s*\\(\\s*(?!30\\b)[\\d.]', ad: 's4-sayi', yer: '~scheduleScript'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', baska: false, tani: {degismedi: 's5-ayni'},
      durum: [
        {hata: null, kod: '%\\s*10\\s*=\\s*0', ad: 's5-esittir', yer: '~%'}, {hata: null, kod: 'main[\\s\\S]*kacinci', ad: 's5-main'}, {hata: null, kod: 'if\\s*\\(\\s*kacinci[\\s\\S]*var\\s+kacinci', ad: 's5-erken', yer: '~if (kacinci'}, {hata: null, kod: 'ODULLER\\s*\\[\\s*4\\s*\\]', ad: 's5-dort', yer: '~ODULLER[4'},
        {kod: 'giveItem[\\s\\S]*giveItem', ad: 's5-iki'}, {kod: 'giveItem[\\s\\S]*%', ad: 's5-gec', yer: '~%'}, {kod: 'kacinci\\s*={2,3}\\s*\\d', ad: 's5-on', yer: '~if (kacinci'}, {kod: 'kacinci\\s*%\\s*10\\s*\\)', ad: 's5-ters', yer: '~%'}, {kod: 'odul\\s*=\\s*ODULLER\\s*\\[\\s*[0-2]\\s*\\]', ad: 's5-baska', yer: '~  odul = '},
      ],
    },
  },
  tepki: {
    // Birden çok görevde aynı olan yanlışlar
    'tirnakici': {c: ['Kutunun adı tırnağın içinde kalmış, o yüzden kelime olarak yazılıyor. Tırnağı kapat ve onu artıyla ekle.']},
    'hepsi': {c: ['Paketin tamamını yazdırmışsın. Yalnız adını istiyoruz, noktayla içinden al.'], i: [['@0', 'isaret', '$yer']]},
    's1-dogru': {c: ['Ödül artık rastgele, üstelik adedi de tam! İlk parça çalışıyor.'], i: [['@0', 'kutla', 'hotbar']]},
    's1-kusurat': {c: ['Rastgele sayı küsuratlı çıkar, listede öyle bir sıra yok. Onu uzunlukla çarp ve aşağı yuvarla.'], i: [['@0', 'isaret', '$yer']]},
    's1-paket': {c: ['Sırayı buldun ama paketi almadın. Bu kalıbı, listenin adının yanındaki köşeli paranteze koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-uzunluk': {c: ['Elle yazdığın sayı bütün ödüllere yetişmiyor. Sayı yerine listenin uzunluğunu kullan.'], i: [['@0', 'isaret', '$yer']]},
    's1-sifir': {c: ['Köşeli parantezde sabit bir sayı duruyor, o yüzden hep aynı ödül çıkar. Oraya rastgele sıra kalıbını yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-adet': {c: ['Seçim rastgele, güzel! Ama hep bir tane veriyor. Adedi paketin içinden oku.'], i: [['@0', 'isaret', '$yer']]},
    's1-soru': {c: ['Ödül doğru geliyor. Mesajda ise hâlâ soru işareti var, onun yerine ödülün adını ekle.'], i: [['@0', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Üç yer değişecek. İlki köşeli parantezin içi, orada rastgele sıra kalıbı olmalı.'], i: [['@0:köşeli', 'fare', '14:[0]'], ['@0:köşeli', 'isaret', '14:ODULLER[0]']]},
    's1-ipucu2': {c: ['Adet yerine paketteki adedi, soru işareti yerine paketteki adı yaz. İkisi de noktayla okunur.'], i: [['@0:adet', 'fare', '16:1)'], ['@0:soru', 'fare', '17:?']]},
    's1-goster': {gosteri: true, kod: BAS1, ortam: O, c: [
      ['Sıfırın yerine rastgele sıra kalıbını yazıyorum.', null, 0.2], ['Bir yerine paketteki adet, soru işareti yerine paketteki ad.', null, 0.2], ['Sağ tıklıyorum. Ödül de geldi, adı da yazıldı.', null, 0.2],
    ], i: [['@0:rastgele', 'degistir', 14, '[0]', '[Math.floor(Math.random() * ODULLER.length)]'], ['@1:adet', 'degistir', 16, '1)', 'odul.adet)'], ['@1:soru', 'degistir', 17, '?"', '" + odul.ad'], ['@2:tıklıyorum', 'tikla', 'calistir'], ['@2:adı', 'fare', 'sohbet']]},
    's2-dogru': {c: ['Şimdi hem gösterişli hem hafızalı! Kutun kaçıncı olduğunu unutmuyor.'], i: [['@0', 'kutla', 'oyun']]},
    's2-main': {c: ['Bu satırlar aşağıdaki işe girmiş, ödül kutusu orada yok. Onları kutuyu açan fonksiyonun içine taşı.'], i: [['@0:kutuyu', 'fare', '8:function ac']]},
    's2-erken': {c: ['Sayıyı, onu hesaplayan satırdan önce kullanmışsın. Sayacı yukarı al.'], i: [['@0', 'isaret', '$yer']]},
    's2-baslik': {c: ['Ekranın ortası hâlâ boş. Ödülün adını bir de başlık olarak gönder.'], i: [['@0:ortası', 'fare', 'oyun']]},
    's2-sabit': {c: ['Başlık çıkıyor ama hep aynı kelime. Yazının yanına paketteki adı artıyla ekle.'], i: [['@0', 'isaret', '$yer']]},
    's2-say': {c: ['Başlık tamam! Şimdi sayaç. Defterdeki sayıyı bir artır ve yeni halini bir kutuya koy.'], i: [['@0:defterdeki', 'fare', 'defter']]},
    's2-anahtar': {c: ['Sayaç çalışıyor ama defterde başka bir satıra yazıyor. Görevdeki satır adını harfi harfine kullan.'], i: [['@0', 'isaret', '$yer'], ['@0:görevdeki', 'fare', 'gorev']]},
    's2-yaz': {c: ['Sayıyor ama oyuncuya söylemiyor. Kaçıncı kutu olduğunu sohbete yaz.'], i: [['@0:sohbete', 'fare', 'sohbet']]},
    's2-metin': {c: ['Az kaldı, mesaj tam tutmadı. Bu, sayı, nokta ve kutun diye okunmalı.'], i: [['@0:mesaj', 'fare', 'sohbet'], ['@0:sayı', 'fare', 'gorev']]},
    's2-ipucu': {c: ['Fonksiyona üç satır eklenecek. Biri sayar, biri başlık gösterir, biri sohbete yazar.'], i: [['@0:sayar', 'fare', '14:var odul'], ['@0:başlık', 'fare', '16:p.giveItem']]},
    's2-ipucu2': {c: ['Saymak için defterin tek satırlık yolunu kullan, bir ekle ve yeni sayıyı geri ver.'], i: [['@0:saymak', 'fare', '15:']]},
    's2-goster': {gosteri: true, kod: BAS2, ortam: OD, c: [
      ['Ödülü seçtikten sonra sayacı bir artırıyorum.', null, 0.2], ['Ödülün altına başlığı ve mesajı ekliyorum.', null, 0.2], ['Sağ tıklıyorum. Başlık çıktı, bu da ilk kutum.', null, 0.2],
    ], i: [['@0:sayacı', 'ekle', 14, '    ' + SAY], ['@1:başlığı', 'ekle', 17, '    ' + BASLIK], ['@1:mesajı', 'ekle', 18, '    ' + KACINCI], ['@2:tıklıyorum', 'tikla', 'calistir'], ['@2:ilk', 'fare', 'sohbet']]},
    's3-dogru': {c: ['Oyunlarda gördüğün bütün bekleme yazılarının altında işte bu birkaç satır var!'], i: [['@0', 'kutla', 'hotbar']]},
    's3-ayni': {c: ['Peş peşe iki tık hâlâ iki ödül veriyor. İlk boş yere süre kontrolünü yaz.'], i: [['@0:ilk', 'fare', '33:// 1'], ['@0:ilk', 'isaret', '33:// 1.']]},
    's3-sira': {c: ['Zamanı kontrolden erken yazmışsın. Geçen süre bu yüzden baştan başlıyor, o satırı kontrolün altına indir.'], i: [['@0', 'isaret', '$yer']]},
    's3-ters': {c: ['Küçüktür işareti ters dönmüş. Bekleyen geçemiyor, acele eden alıyor.'], i: [['@0', 'isaret', '$yer']]},
    's3-icerde': {c: ['Zamanı yazan satır süslü parantezin içinde kalmış. Kutu açılacaksa yazılmalı, onu kapanan parantezin altına al.'], i: [['@0', 'isaret', '$yer']]},
    's3-kontrol': {c: ['Zamanı yazıyorsun ama süreye bakan yok. Geçen süre, beklemeden küçük mü diye sor.'], i: [['@0:geçen', 'fare', '31:gecen']]},
    's3-durmuyor': {c: ['Süreye bakıyor ama durmuyor, kutu yine açılıyor. Kontrolün içinde işi bitir.'], i: [['@0', 'isaret', '$yer']]},
    's3-zaman': {c: ['Kontrol hazır, ama defterde son açılış hep sıfır. Kutu açılırken şimdiki zamanı yaz.'], i: [['@0:defterde', 'fare', 'defter']]},
    's3-anahtar': {c: ['Zamanı başka bir satıra yazıyorsun. Okurken hangi adı kullanıyorsak, yazarken de o ad olmalı.'], i: [['@0', 'isaret', '$yer'], ['@0:okurken', 'fare', '31:"kutu_son"']]},
    's3-deger': {c: ['Deftere geçen süreyi değil, şimdiki zamanı yazmalısın. Yukarıda hazır bir örneği var.'], i: [['@0', 'isaret', '$yer'], ['@0:yukarıda', 'fare', '31:Date.now()']]},
    's3-sessiz': {c: ['Duruyor, güzel. Ama oyuncu neden açılmadığını bilmiyor, kalan saniyeyi aksiyon çubuğuna yaz.'], i: [['@0:aksiyon', 'fare', 'hotbar']]},
    's3-kalan': {c: ['Mesaj çıkıyor ama kalan süreyi söylemiyor. Beklemeden geçen süreyi çıkar ve sayıyı mesaja ekle.'], i: [['@0', 'isaret', '$yer']]},
    's3-ipucu': {c: ['Birinci iş bir kontrol. Geçen süre beklemeden küçükse, mesaj yaz ve dur.'], i: [['@0:birinci', 'fare', '33:// 1'], ['@0:birinci', 'isaret', '33:// 1.']]},
    's3-ipucu2': {c: ['Kalan süre, beklemeden geçenin çıkarılmışıdır. Küsurat görünmesin diye yukarı yuvarla.'], i: [['@0:kalan', 'fare', '31:gecen']]},
    's3-ipucu3': {c: ['İkinci iş tek satır. Defterdeki son açılışa şimdiki zamanı yaz.'], i: [['@0:ikinci', 'fare', '35:// 2'], ['@0:ikinci', 'isaret', '35:// 2.']]},
    's3-goster': {gosteri: true, kod: BAS3, ortam: OI, c: [
      ['Yorumların yerini dolduruyorum. Süre dolmadıysa kalanı yaz ve dur.', null, 0.2], ['Dolduysa şimdiki zamanı deftere yaz.', null, 0.2], ['Tıklıyorum, açıldı. Bir daha tıklıyorum, beklememi söylüyor.', null, 0.3],
    ], i: [
      ['@0:yorumların', 'degistir', 33, BIR, EGER[0]], ['@0:süre', 'ekle', 33, ic(EGER.slice(1)).join('\n')], ['@1:şimdiki', 'degistir', 39, IKI, ZAMAN], ['@2:tıklıyorum', 'tikla', 'calistir'], ['@2:tıklıyorum#2', 'tikla', 'calistir'], ['@2:beklememi', 'fare', 'hotbar'],
    ]},
    's4-dogru': {c: ['İşte şimdi heyecanlı oldu! Bu haliyle sunucuna bile koyabilirsin.'], i: [['@0', 'kutla', 'oyun']]},
    's4-ayni': {c: ['Ödül hâlâ anında çıkıyor. Son satırdaki çağrıyı sonraya bırakacaksın.'], i: [['@0:son', 'fare', '41:ac(c'], ['@0:son', 'isaret', '41:ac(c, String(p.getName()));']]},
    's4-parantez': {c: ['Burada fonksiyonu hemen çalıştırıyorsun. Onu adı olmayan bir fonksiyonun süslü parantezine koy.'], i: [['@0', 'isaret', '$yer']]},
    's4-kapanis': {c: ['Not açılmış ama kapanmamış. Sonunda süslü parantez, normal parantez ve noktalı virgül olmalı.'], i: [['@0', 'isaret', '$yer']]},
    's4-ad': {c: ['Notun içinde oyuncunun adı bilinmiyor. Onu notun üstünde bir kutuya sakla.'], i: [['@0', 'isaret', '$yer']]},
    's4-eski': {c: ['Eski çağrı hâlâ duruyor, biri hemen biri sonra iki ödül çıkıyor. Eskisini sil.'], i: [['@0', 'isaret', '$yer']]},
    's4-hemen': {c: ['Yazı çıkıyor ama kutu beklemiyor. Açma işini bir buçuk saniyelik bir nota al.']},
    's4-yazi': {c: ['Bekliyor, güzel. O arada aksiyon çubuğunda kutunun açıldığını yaz ki oyuncu meraklansın.'], i: [['@0:aksiyon', 'fare', 'hotbar']]},
    's4-mili': {c: [['Bu sayı milisaniye olurdu. Burada tick sayıyoruz, yirmisi bir saniye.', 'Bu sayı milisaniye olurdu. Burada tik sayıyoruz, yirmisi bir saniye.']], i: [['@0', 'isaret', '$yer']]},
    's4-sayi': {c: [['Not doğru, sayı tutmadı. Bir saniye yirmi tick ise, bir buçuk saniye kaç eder?', 'Not doğru, sayı tutmadı. Bir saniye yirmi tik ise, bir buçuk saniye kaç eder?']], i: [['@0', 'isaret', '$yer']]},
    's4-ipucu': {c: ['Bir buçuk saniye, yirmi artı on tick eder.'].map((x) => [x, x.replace('tick', 'tik')]), i: [['@0', 'fare', '41:ac(c']]},
    's4-ipucu2': {c: ['Son satırı üçe ayır. Adı bir kutuya koy, açılıyor yaz, sonra notun içinde kutuyu aç.'], i: [['@0:son', 'fare', '41:ac(c'], ['@0:açılıyor', 'fare', 'hotbar']]},
    's4-goster': {gosteri: true, kod: SON3, ortam: OI, c: [
      ['Son satırı değiştiriyorum. Adı bir kutuya saklıyorum.', null, 0.2], ['Kutu açılıyor yazıyorum ve otuz ticklik bir not bırakıyorum.', 'Kutu açılıyor yazıyorum ve otuz tiklik bir not bırakıyorum.', 0.2], ['Sağ tıklıyorum, bekliyorum.', null, 0.2], 'Ve kutu açıldı!',
    ], i: [['@0:adı', 'degistir', 41, AC, AD], ['@1:kutu', 'ekle', 41, '\n    ' + ACILIYOR], ['@1:otuz', 'ekle', 43, '    ' + NOT], ['@2:tıklıyorum', 'tikla', 'calistir'], ['@2:bekliyorum', 'fare', 'hotbar'], ['@3', 'kutla', 'oyun']]},
    's5-dogru': {c: ['Kendi oyun kuralını koydun! Bu adımı kimse sana satır satır göstermedi.'], i: [['@0', 'kutla', 'oyun']]},
    's5-ayni': {c: ['Onuncu kutudan hâlâ rastgele ödül çıkıyor. Ödül verilmeden yukarıya bir kontrol ekle.'], i: [['@0:ödül', 'fare', '19:p.giveItem'], ['@0:ödül', 'isaret', '19:p.giveItem']]},
    's5-esittir': {c: ['Tek eşittir kutuya koyar, sormaz. Sormak için üç eşittir yaz.'], i: [['@0', 'isaret', '$yer']]},
    's5-main': {c: ['Kontrol aşağıdaki işte kalmış, kaçıncı kutu olduğu orada bilinmiyor. Kutuyu açan fonksiyonun içine taşı.'], i: [['@0:kutuyu', 'fare', '10:function ac']]},
    's5-erken': {c: ['Sayı daha hesaplanmadan soruyorsun. Kontrolü, sayacı artıran satırın altına al.'], i: [['@0', 'isaret', '$yer']]},
    's5-dort': {c: ['Listede dört ödül var ama sıralar sıfırdan başlar. Son ödülün sırası üç olur.'], i: [['@0', 'isaret', '$yer']]},
    's5-iki': {c: ['Elmasın yanında rastgele ödül de çıkıyor. İkinci kez vermek yerine, ödül kutusunun içini değiştir.']},
    's5-gec': {c: ['Kontrol geç kalmış, ödül çoktan verilmiş. Onu ödül satırının üstüne taşı.'], i: [['@0', 'isaret', '$yer']]},
    's5-on': {c: ['Bu yalnız bir kutuda tutar, yirminci ve otuzuncu kaçar. Yüzde işaretiyle kalanına bak.'], i: [['@0', 'isaret', '$yer']]},
    's5-ters': {c: ['Böyle sorunca kalanı olan her kutu elmas veriyor. Kalan sıfıra eşit mi diye sor.'], i: [['@0', 'isaret', '$yer']]},
    's5-baska': {c: ['Kontrol çalışıyor ama başka bir ödül çıkıyor. Elmas listenin son sırasında, sıfırdan say.'], i: [['@0', 'isaret', '$yer'], ['@0:elmas', 'fare', '7:diamond']]},
    's5-ipucu': {c: ['Kaçıncı kutu olduğunu bilen kutu hazır. Onun onla bölümünden kalan sıfır mı diye sor.'], i: [['@0:kaçıncı', 'fare', '17:kacinci'], ['@0:kaçıncı', 'isaret', '17:kacinci']]},
    's5-ipucu2': {c: ['Cevap evetse ödül kutusuna listenin son paketini koy. Sırası üç.'], i: [['@0:ödül', 'fare', '16:odul'], ['@0:son', 'fare', '7:diamond']]},
    's5-goster': {gosteri: true, kod: SON4, ortam: {...OI, defter: {kutu_sayi: 9}}, c: [
      ['Sayacın altına kontrolü koyuyorum. Kalan sıfırsa, ödül elmas olsun.', null, 0.2], ['Defterde dokuz yazıyor, bu onuncu kutu. Tıklıyorum.', null, 0.2], 'Elmas! Hem de garantili.',
    ], i: [['@0:kontrolü', 'ekle', 17, '\n' + ic(GARANTI).join('\n')], ['@1:defterde', 'fare', 'defter'], ['@1:tıklıyorum', 'tikla', 'calistir'], ['@2:elmas', 'kutla', 'oyun']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-sifir', BAS1], ['s1-kusurat', K1('var odul = ODULLER[Math.random()];', '', VER, YAZ)], ['s1-paket', K1('var odul = Math.floor(Math.random() * ODULLER.length);', '', VER, YAZ)], ['s1-uzunluk', K1(SEC.replace('ODULLER.length', '3'), '', VER, YAZ)],
      ['s1-adet', K1(SEC, '', VER.replace('odul.adet', '1'), YAZ)], ['tirnakici', K1(SEC, '', VER, 'p.send("§7Kutudan çıkan: §f odul.ad");')], ['hepsi', K1(SEC, '', VER, YAZ.replace('odul.ad', 'odul'))], ['s1-soru', K1(SEC, '', VER, 'p.send("§7Kutudan çıkan: §f?");')], ['harf', SON1.map((x) => x.replace('Math.floor', 'math.floor'))], ['s1-dogru', SON1],
    ],
    2: [
      ['s2-baslik', BAS2], ['s2-main', K2([SEC, '', VER], [AC, BASLIK])], ['s2-erken', K2([SEC, '', VER, BASLIK, KACINCI, SAY])], ['tirnakici', K2([SEC, SAY, '', VER, BASLIK, 'p.send("§7Bu kacinci. kutun.");'])], ['hepsi', K2([SEC, SAY, '', VER, 'p.sendTitle("§6" + odul);', KACINCI])], ['s2-sabit', K2([SEC, SAY, '', VER, 'p.sendTitle("§6Elmas");', KACINCI])],
      ['s2-say', K2([SEC, '', VER, BASLIK])], ['s2-anahtar', K2([SEC, SAY.replace('kutu_sayi', 'sayi'), '', VER, BASLIK, KACINCI])], ['s2-yaz', K2([SEC, SAY, '', VER, BASLIK])], ['s2-metin', K2([SEC, SAY, '', VER, BASLIK, 'p.send("§7" + kacinci + " kutun var.");'])], ['s2-dogru', SON2],
    ],
    3: [
      ['s3-ayni', BAS3], ['tirnakici', K3([EGER[0], '{', '    p.sendActionBar("Kalan: BEKLEME - gecen");', '    return;', '}', '', ZAMAN, '', AC])], ['s3-sira', K3([ZAMAN, '', ...EGER, '', AC])], ['s3-ters', K3([...EGER, '', ZAMAN, '', AC].map((x) => x.replace('gecen <', 'gecen >')))], ['s3-icerde', K3([...EGER.slice(0, 2), '    ' + ZAMAN, ...EGER.slice(2), '', AC])],
      ['s3-kontrol', K3([ZAMAN, '', AC])], ['s3-durmuyor', K3([...EGER.filter((x) => !/return/.test(x)), '', ZAMAN, '', AC])], ['s3-zaman', K3([...EGER, '', AC])], ['s3-anahtar', K3([...EGER, '', ZAMAN.replace('kutu_son', 'son'), '', AC])], ['s3-deger', K3([...EGER, '', ZAMAN.replace('Date.now()', 'gecen'), '', AC])],
      ['s3-sessiz', K3(['if (gecen < BEKLEME) return;', '', ZAMAN, '', AC])], ['s3-kalan', K3([EGER[0], '{', '    p.sendActionBar("§cBiraz bekle.");', '    return;', '}', '', ZAMAN, '', AC])], ['s3-dogru', SON3],
    ],
    4: [
      ['s4-ayni', SON3], ['s4-parantez', K4(AD, '', ACILIYOR, 'c.scheduleScript(30, ac(c, ad));')], ['s4-kapanis', K4(AD, '', ACILIYOR, 'c.scheduleScript(30, function (c2) { ac(c2, ad); }')], ['s4-ad', K4(ACILIYOR, NOT)], ['s4-eski', K4(AD, '', AC, ACILIYOR, NOT)], ['s4-hemen', K4(ACILIYOR, AC)], ['s4-yazi', K4(AD, '', NOT)],
      ['s4-mili', K4(AD, '', ACILIYOR, NOT.replace('30', '1500'))], ['s4-sayi', K4(AD, '', ACILIYOR, NOT.replace('30', '15'))], ['s4-dogru', SON4],
    ],
    5: [
      ['s5-ayni', SON4], ['s5-esittir', SON5.map((x) => x.replace('=== 0', '= 0'))], ['s5-main', K3([...EGER, '', ZAMAN, '', ...GARANTI, '', AD, '', ACILIYOR, NOT])], ['s5-erken', K5(SEC, ...GARANTI, SAY, '', VER, BASLIK, KACINCI)], ['s5-dort', SON5.map((x) => x.replace('ODULLER[3]', 'ODULLER[4]'))],
      ['s5-iki', K5(SEC, SAY, '', GARANTI[0], '{', '    p.giveItem(mappet.createItem("minecraft:diamond", 1));', '}', '', VER, BASLIK, KACINCI)], ['s5-gec', K5(SEC, SAY, '', VER, ...GARANTI, BASLIK, KACINCI)], ['s5-on', SON5.map((x) => x.replace('kacinci % 10 === 0', 'kacinci === 10'))], ['s5-ters', SON5.map((x) => x.replace('% 10 === 0', '% 10'))], ['s5-baska', SON5.map((x) => x.replace('ODULLER[3]', 'ODULLER[2]'))], ['s5-dogru', SON5],
    ],
  },
});
