// 53. ders: günlük görev 3, ödül ve yenilenme. İşaretle sonra ver, takvim günü, parçaları bağla. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
const ic = (s) => s.map((x) => (x ? '    ' + x : x));
/** Bir fonksiyonun satırları */
const F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'];
/** Şart ve altındaki blok */
const IF = (sart, ...s) => [`if (${sart})`, '{', ...ic(s), '}'];
// ---- Parçalar ----
const TABLO = 'var GOREV = { ad: "Zombi", adet: 5, odul: "minecraft:diamond", odulAdet: 3 };', AL = 'var defter = p.getStates();';
const BUGUN = F('bugun()', 'var t = new Date();', '', 'return t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate();');
const ALDI = IF('defter.getNumber("gunluk_odul") === 1', 'p.send("§cÖdülünü zaten aldın.");', 'return;'), AZ = IF('defter.getNumber("gunluk_sayi") < GOREV.adet', 'p.send("§cGörev bitmedi.");', 'return;');
const ISARET = 'defter.setNumber("gunluk_odul", 1);', VER = 'p.giveItem(mappet.createItem(GOREV.odul, GOREV.odulAdet));', VERDI = 'p.send("§aÖdülün verildi!");';
// 1. kod: önce işaretle, sonra ver
const K1 = (...s) => [TABLO, '', ...F('odulVer(p)', AL, '', ...s), '', ...F('main(c)', 'odulVer(c.getSubject());')], B1 = K1(VER, VERDI), C1 = K1(...ALDI, '', ...AZ, '', ISARET, VER, VERDI);
const DEG = (dizi, a, b) => dizi.map((x) => x.replace(a, b)), KES = (blok) => blok.filter((x) => !/^ {4}return/.test(x));
// 2. kod: gün değişti mi
const AYNI = 'if (defter.getString("gunluk_gun") === bugun()) return false;', GUN = 'defter.setString("gunluk_gun", bugun());', SAYI0 = 'defter.setNumber("gunluk_sayi", 0);', ODUL0 = 'defter.setNumber("gunluk_odul", 0);', EVET = 'return true;', HAYIR = 'return false;';
const YENILE = [AL, '', AYNI, '', GUN, SAYI0, ODUL0, '', EVET];
const K2 = (...s) => [...BUGUN, '', ...F('yenile(p)', AL, '', ...s), '', ...F('main(c)', 'var p = c.getSubject();', '', 'p.send(yenile(p) ? "§6Yeni gün, yeni görev!" : "§7Bugünkü görevin sürüyor.");')], B2 = K2(HAYIR), C2 = K2(...YENILE.slice(2));
// 3. kod: sistemin tamamı
const Y1 = '// 1. yenilendiyse "Yeni görev: 5 Zombi öldür" yaz ve bitir', Y2 = '// 2. sayı dolduysa ödülü ver ve bitir', Y3 = '// 3. ilerlemeyi yaz: "Zombi: 3 / 5"';
const T1 = IF('yenile(p)', 'p.send("§6Yeni görev: §f" + GOREV.adet + " " + GOREV.ad + " öldür");', 'return;'), T2 = IF('sayi >= GOREV.adet', 'odulVer(p);', 'return;'), T3 = ['p.send("§e" + GOREV.ad + ": §f" + sayi + " / " + GOREV.adet);'];
const K3 = (a, b, c) => [TABLO, '', ...BUGUN, '', ...F('yenile(p)', ...YENILE), '', ...F('odulVer(p)', AL, '', ...ALDI, '', ISARET, VER, VERDI), '', ...F('main(c)', 'var p = c.getSubject();', '', 'if (String(c.getValue("message") || "").trim() !== "!gorev") return;', '', 'c.cancel();', '', ...a, '', 'var sayi = p.getStates().getNumber("gunluk_sayi");', '', ...b, '', ...c)];
const B3 = K3([Y1], [Y2], [Y3]), C3 = K3(T1, T2, T3), C3D = [...C3, '', ...F('doldur(c)', 'c.getSubject().getStates().setNumber("gunluk_sayi", 5);')];
// ---- Ortamlar ----
const DEF = (sayi, odul) => ({gunluk_gun: '2026-1-1', gunluk_sayi: sayi, gunluk_odul: odul}), O1 = {defter: DEF(5, 0), defterGoster: true}, O2 = {defter: DEF(5, 1), defterGoster: true, kontrol: ['gun']}, O3 = {...O2, tetik: 'sohbet', mesaj: '!gorev'}, O3D = {...O3, kontrol: ['fonk:doldur:5 zombi say', 'gun']};
// ---- Örnekler: ekmek ve günaydın ----
const EKMEK = (...s) => F('main(c)', 'var p = c.getSubject(),', '    defter = p.getStates();', '', 'if (defter.getNumber("ekmek_aldi") === 1) return;', '', ...s);
const E1 = 'p.giveItem(mappet.createItem("minecraft:bread", 5));', E2 = 'p.sned("§aAfiyet olsun!");', E3 = 'defter.setNumber("ekmek_aldi", 1);';
const SELAM = [...BUGUN, '', ...F('main(c)', 'var p = c.getSubject(),', '    defter = p.getStates();', '', 'if (defter.getString("selam_gun") === bugun()) return;', '', 'defter.setString("selam_gun", bugun());', 'p.send("§eGünaydın! §fBugünkü ilk selamım sana.");')];
// ---- Tahta ----
const BAK = [[0, 0.3, 0.8, 0, 5]];

export default ders({
  slug: 'gorev-odulu', no: 53, seviye: 'orta', baslik: 'Günlük görev 3: ödül ve yenilenme',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: C3D, ortam: O3D, duzen: 'oyun', on: 0.9, art: 0.6, c: [
      ['Projenin son günü. Komutu yazıyorum, yeni görev geldi.', null, 0.2],
      ['Beş zombiyi bu düğmeyle sayılmış yapıyorum. Aynı komut, üç elmas!', null, 0.3],
      ['Bir daha yazıyorum. Ödülünü zaten aldın diyor.', null, 0.2],
    ], i: [['@0:komutu', 'sohbetyaz', '!gorev'], ['@0:geldi', 'fare', 'sohbet'], ['@1:bu', 'panelbas', 'fonk/doldur'], ['@1:aynı', 'sohbetyaz', '!gorev'], ['@1:elmas', 'kutla', 'hotbar'], ['@2:bir', 'sohbetyaz', '!gorev'], ['@2:zaten', 'fare', 'sohbet']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: C3D, ortam: O3D, duzen: 'oyun', art: 0.9, c: [
      ['Ertesi güne geçiyorum. Defter temizlendi, görev baştan başladı!', null, 0.2],
    ], i: [['@0:ertesi', 'panelbas', 'gun'], ['@0:geçiyorum', 'sohbetyaz', '!gorev'], ['@0:defter', 'fare', 'defter'], ['@0:baştan', 'kutla', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste beşinci zombide görev tamam dedik, ama ortada ödül yoktu.',
      'Bugün ödülü tam bir kez vereceğiz, görevi her gün yenileyeceğiz, sonra bütün parçaları bağlayacağız.',
    ], perde: {gorsel: GIRIS(53, 'Orta', 'Günlük görev 3: ödül ve yenilenme', [['Ödül, tam bir kez', '@1:ödülü'], ['Her gün yeni görev', '@1:görevi'], ['Parçaları bağla', '@1:bütün']])}},
    {ad: 'bilet', kisim: 'anlat', bolum: 'İşaretle, sonra ver', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 0.8, c: [
      'Sinemanın kapısındaki görevli biletini yırtar, sonra seni içeri alır.',
      'Tersini yapsaydı, çıkıp aynı biletle bir daha girerdin.',
      'Ödülde de iki iş var. Deftere aldı diye işaret koymak, bir de elmasları vermek. İşaret hep önde.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 110, y: 170, w: 820, baslik: 'Sinema kapısı', gir: 4, isler: [['Bileti yırt', '@0:biletini'], ['İçeri al', '@0:içeri']], okuma: [[2, '@1:tersini'], [1, '@1:aynı']]},
      {t: 'kagit', x: 990, y: 170, w: 820, baslik: 'Ödül kapısı', gir: '@2', goster: '@2', isler: [['İşaretle: aldı', '@2:işaret'], ['3 elması ver', '@2:elmasları']], okuma: [[1, '@2:işaret#2']]},
      {t: 'buyuk', x: 110, w: 820, y: 660, yazi: 'Bedava film!', punto: 110, r: 'pembe', an: '@1:bir', son: '@2-4'}, {t: 'buyuk', y: 700, yazi: 'İşaret, sonra ödül', punto: 130, r: 'yesil', an: '@2:işaret#2'},
    ]}},
    {ad: 'ekmek', kisim: 'anlat', gosteri: true, adim: 1, kod: EKMEK(E1, E2, E3), ortam: {defterGoster: true}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bir kerelik ekmek veren bir script. İşareti en sona koymuş, ortadaki satırda da bir yazım hatası var.',
      ['Çalıştırıyorum. Ekmek geldi, hata çıktı, script orada durdu. İşaret yazılmadı!', null, 0.3],
      ['Bir daha, bir daha. Hata var ama ekmek bitmiyor. Bunu bulan oyuncu kimseye söylemez!', null, 0.3],
      ['İşareti ekmeğin üstüne alıyorum.', null, 0.2],
      ['Şimdi bir kez geldi, ikincide hiçbir şey olmadı. Hata duruyor, ama açık kapandı.', null, 0.2],
    ], i: [
      ['@0:ekmek', 'fare', '8:giveItem'], ['@0:işareti', 'fare', '10:setNumber'], ['@0:yazım', 'isaret', '9:sned', '@1'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:ekmek', 'fare', 'hotbar'], ['@1:işaret', 'fare', 'defter'], ['@2:bir', 'tikla', 'calistir'], ['@2:bir#2', 'tikla', 'calistir'], ['@2:bitmiyor', 'fare', 'hotbar'],
      ['@3:işareti', 'kod', EKMEK(E3, E1, E2)], ['@3:üstüne', 'fare', '8:setNumber'], ['@3:üstüne', 'odak', [8]], ['@4', 'odak', null], ['@4:bir', 'tikla', 'calistir'], ['@4:ikincide', 'tikla', 'calistir'], ['@4:açık', 'fare', 'defter'], ['@4:kapandı', 'kutla', 'defter'],
    ]},
    {ad: 'kapi', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 0.8, c: [
      'Bizim ödül kapımızda iki bekçi var. Ödülünü aldıysan dön, görevin bitmediyse dön.',
      'İkisini de geçtiysen deftere işaret konur, eline üç elmas verilir.',
      'Dönenlere sebebini de söyleriz. Sessiz duran kapıyı herkes bozuk sanır.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 110, y: 130, w: 900, baslik: 'Ödül kapısı', gir: 4, isler: [['Zaten aldı mı? Dön', '@0:ödülünü'], ['Görev bitmedi mi? Dön', '@0:görevin'], ['İşaretle', '@1:işaret'], ['3 elması ver', '@1:elmas']], okuma: [[1, '@2'], [2, '@2:sebebini']]},
      {t: 'oyun', x: 1090, y: 90, w: 740, h: 860, ad: 'Köy', gir: '@1', goster: '@1', bak: BAK, canlilar: KOY3, esyalar: [[1, 'diamond', '@1:elmas', 3]], sohbet: [['@1:elmas', '§aÖdülün verildi!'], ['@2:dönenlere', '§cÖdülünü zaten aldın.'], ['@2:sebebini', '§cGörev bitmedi.']]},
      {t: 'buyuk', x: 110, w: 900, y: 790, yazi: 'Dönene sebebini söyle', punto: 76, r: 'yesil', an: '@2:sebebini'},
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu fonksiyon ödülü herkese, her seferinde veriyor. Başına iki bekçi koy.',
      'Biri, ödülünü alanı çevirsin. Öteki, görevi bitirmeyeni. Sonra işaret, en son ödül.',
    ], i: [['@0:fonksiyon', 'fare', '3:odulVer'], ['@0:veriyor', 'fare', '7:giveItem'], ['@1:biri', 'fare', '5:defter'], ['@1:sonra', 'fare', '7:giveItem']]},
    // ---- Gün değişti mi ----
    {ad: 'saat', kisim: 'anlat', bolum: 'Saat mi, takvim mi', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Şimdi yenileme. Akla ilk gelen soru, yirmi dört saat geçti mi?',
      'Dün akşam dokuzda aldıysan, bugün de dokuzu beklersin. Onda geldin, yarın onu beklersin. Görev her gün biraz daha geçe kayar.',
      'Biz saate değil, takvim yaprağına bakacağız. Yaprak değiştiyse yeni gün başlamıştır, herkes için aynı anda.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 280, y: 140, boy: 440, ad: 'saat', r: 'pembe', gir: 4, deger: [['@1:dokuzda', '21:00'], ['@1:onda', '22:00'], ['@1:geçe', '23:00']]}, {t: 'buyuk', x: 100, w: 800, y: 830, yazi: 'hep daha geç', punto: 90, r: 'pembe', an: '@1:geçe'},
      {t: 'kutu', x: 1200, y: 140, boy: 440, ad: 'takvim', r: 'yesil', gir: '@2', goster: '@2', deger: [['@2:takvim', '"2026-5-13"'], ['@2:değiştiyse', '"2026-5-14"']]}, {t: 'buyuk', x: 1020, w: 800, y: 830, yazi: 'gece yarısı', punto: 90, r: 'yesil', an: '@2:yeni'},
    ]}},
    {ad: 'ay', kisim: 'anlat', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Hazır duran bugün fonksiyonu, takvim yaprağını yazıya çevirir. Yıl, ay ve gün.',
      'Aydaki artı bir dikkatini çekti mi? Bilgisayar ayları sıfırdan sayar. Ocak sıfır, aralık on birdir.',
      'Bir eklemezsek mayıs, dört diye yazılır.',
    ], perde: {gorsel: [
      ...[['t.getFullYear()', '2026', '@0:yıl', 'turuncu'], ['t.getMonth() + 1', '5', '@0:ay', 'pembe'], ['t.getDate()', '14', '@0:gün', 'mavi']].flatMap(([kod, deger, an, r], i) => [
        {t: 'kod', x: 140, y: 110 + i * 200, w: 900, punto: 72, an: i ? an : 4, r, satirlar: [kod]}, {t: 'buyuk', x: 1120, w: 560, y: 100 + i * 200, yazi: deger, punto: 120, r, an},
      ]),
      {t: 'buyuk', x: 140, w: 1640, y: 760, yazi: 'Ocak 0, Aralık 11', punto: 120, r: 'sari', an: '@1:ocak', alt: 'o yüzden + 1', altAn: '@2'},
    ]}},
    {ad: 'gunaydin', kisim: 'anlat', bolum: 'Günde bir kez', gosteri: true, adim: 2, kod: SELAM, ortam: {defterGoster: true, kontrol: ['gun']}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bu script günde yalnız bir kez günaydın diyor. Defterdeki gün bugünse susuyor.',
      ['Çalıştırıyorum, günaydın. Bir daha çalıştırıyorum, ses yok.', null, 0.3],
      ['Ertesi güne geçip çalıştırıyorum. Yine günaydın! Çünkü yaprak değişti.', null, 0.3],
    ], i: [
      ['@0:günaydın', 'fare', '16:Günaydın'], ['@0:defterdeki', 'fare', '13:selam_gun'], ['@0:susuyor', 'isaret', '13:return', '@1'], ['@1', 'duzen', 'oyun'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:günaydın', 'fare', 'sohbet'], ['@1:bir', 'tikla', 'calistir'], ['@1:ses', 'fare', 'defter'],
      ['@2:ertesi', 'panelbas', 'gun'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:yine', 'fare', 'sohbet'], ['@2:yaprak', 'kutla', 'sohbet'],
    ]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 2, kod: SELAM, ortam: {defterGoster: true}, duzen: 'kod', c: ['Küçük bir deneme. Bu satırlardan biri silinse, script her çalıştığında günaydın derdi, çünkü günü hiç not etmemiş olurdu. Hangisi? Üstüne dokun.'],
      dokun: {dogru: ['15:defter.setString("selam_gun", bugun());'], yakin: ['13:if (defter.getString("selam_gun") === bugun()) return;'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-soran', baska: 'dokun-uzak'}}},
    {ad: 'cevap', kisim: 'anlat', bolum: 'Cevap veren fonksiyon', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Kardeşini mutfağa yolladın. Süt eskiyse yenisini koyacak, sonra gelip tek kelime söyleyecek.',
      ['Yeniledim, yani true. Ya da gerek yoktu, yani false.', 'Yeniledim, yani tru. Ya da gerek yoktu, yani fols.'],
      'Yenile fonksiyonu da böyle. İşini yapar, sonra ne olduğunu söyler.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 110, y: 170, w: 820, baslik: 'Mutfak işi', gir: 4, isler: [['Süt eski mi, bak', '@0:süt'], ['Eskiyse yenile', '@0:yenisini'], ['Gel, tek kelime söyle', '@0:gelip']], okuma: [[2, '@2:işini'], [3, '@2:söyler']]},
      {t: 'buyuk', x: 990, w: 820, y: 170, yazi: 'yeniledim', punto: 100, r: 'yesil', an: '@1', alt: 'true', altAn: '@1:true'}, {t: 'buyuk', x: 990, w: 820, y: 470, yazi: 'gerek yoktu', punto: 100, r: 'pembe', an: '@1:gerek', alt: 'false', altAn: '@1:false'},
      {t: 'buyuk', y: 800, yazi: 'yenile(p)', punto: 120, kod: true, r: 'sari', an: '@2'},
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      ['Sıra sende. Yenile fonksiyonu bir de cevap veriyor. Gün bugünse hiçbir şeye dokunmadan false desin.', 'Sıra sende. Yenile fonksiyonu bir de cevap veriyor. Gün bugünse hiçbir şeye dokunmadan fols desin.'],
      ['Gün değiştiyse üç sayfayı yenilesin. Gün bugün olsun, sayı ve ödül sıfır. En sonda da true desin.', 'Gün değiştiyse üç sayfayı yenilesin. Gün bugün olsun, sayı ve ödül sıfır. En sonda da tru desin.'],
    ], i: [['@0:yenile', 'fare', '8:yenile'], ['@0:gün', 'fare', '1:bugun'], ['@0:false', 'fare', '12:false'], ['@1:üç', 'fare', 'defter'], ['@1:sonda', 'fare', '12:return']]},
    // ---- Parçaları bağla ----
    {ad: 'dolap', kisim: 'anlat', bolum: 'Parçaları bağla', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Elimizde iki script var. Biri zombileri sayıyor, öteki sohbetteki komutu dinliyor.',
      'Buzdolabına not bırakan iki ev arkadaşı gibi. Birbirlerini görmezler, biri yazar, öteki okur.',
      'Bizim buzdolabımız oyuncunun defteri. Büyük sistemler hep böyle küçük parçalardan kurulur.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 90, w: 520, h: 560, olcek: 0.9, ad: 'Zombi sayacı', gir: 4, bak: BAK, elde: [[0, 'iron_sword']], vur: ['@0:zombileri', '@1:yazar'], canlilar: [...KOY3.slice(2), {tur: 'zombie', x: 0.3, z: 4.6, yon: 180, bit: '@0:zombileri+3'}, {tur: 'zombie', x: 0.3, z: 4.8, yon: 180, bas: '@1', bit: '@1:yazar+3'}], parcacik: [['@0:zombileri+3', 'cloud', 0.3, 64.9, 4.6, 16, 0.4, 0.2], ['@1:yazar+3', 'cloud', 0.3, 64.9, 4.8, 16, 0.4, 0.2]], aksiyon: [['@0:zombileri+3', '§eZombi: §f2 / 5'], ['@1:yazar+3', '§eZombi: §f3 / 5']]},
      {t: 'oyun', x: 1310, y: 90, w: 520, h: 560, olcek: 0.9, ad: '!gorev', gir: '@0:öteki', goster: '@0:öteki', bak: BAK, canlilar: KOY3, sohbet: [['@0:komutu', '§eZombi: §f2 / 5'], ['@1:okur', '§eZombi: §f3 / 5']]},
      {t: 'kutu', x: 770, y: 180, boy: 380, ad: 'gunluk_sayi', r: 'mavi', gir: '@1', goster: '@1', deger: [['@1:not', '2'], ['@1:yazar', '3']]},
      {t: 'buyuk', y: 800, yazi: 'Oyuncunun defteri', punto: 130, r: 'yesil', an: '@2:defteri'},
    ]}},
    {ad: 'uc', kisim: 'anlat', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Komut üç şeyi sırayla sorar. Yeni gün mü, sayı doldu mu, ikisi de değilse kaçta kaldın.',
      'Tutan ilk adım işini yapar ve biter. Öteki adımlara sıra gelmez.',
      ['Yenile fonksiyonu true ya da false dediği için, onu doğrudan şartın içine yazabilirsin.', 'Yenile fonksiyonu tru ya da fols dediği için, onu doğrudan şartın içine yazabilirsin.'],
    ], perde: {gorsel: [
      {t: 'kagit', x: 460, y: 100, w: 1000, baslik: '!gorev yazılınca', gir: 4, isler: [['Yeni gün mü? Görevi duyur', '@0:yeni'], ['Sayı doldu mu? Ödülü ver', '@0:sayı'], ['İlerlemeyi yaz', '@0:kaçta']], okuma: [[1, '@1']]},
      {t: 'parcali', x: 460, y: 720, w: 1000, punto: 84, gir: '@2', goster: '@2', parcalar: [['if ('], ['yenile(p)', 'yeniledi mi?', '@2:doğrudan', 'turuncu'], [')']]},
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende, bu projenin son parçası. Bütün fonksiyonlar yazılı, sen yalnız doğru sırayla çağıracaksın.',
      'Üç yorum satırı yerleri gösteriyor. İlk ikisi işini yapınca bitsin, üçüncüsü ilerlemeyi yazsın.',
    ], i: [['@0:fonksiyonlar', 'fare', '10:yenile'], ['@0:sen', 'fare', '46:1.'], ['@1:üç', 'oku', [46, 50, 52], 0.5], ['@1:üçüncüsü', 'fare', '52:3.']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Ödül verirken işareti koy, sonra ver.',
      'Saat sayma, takvimdeki güne bak.',
      'Cevap veren fonksiyon, şartın içine doğrudan yazılır.',
      'Scriptler birbirini tanımaz, aynı defteri okuyup yazar.',
    ], perde: {gorsel: OZET([['İşaretle, sonra ver.', '@0:ödül'], ['Saate değil, takvime bak.', '@1'], ['if (yenile(p)) diye sorulur.', '@2'], ['Parçalar aynı defterde buluşur.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Üç günlük proje bitti, eline sağlık! Görev alınıyor, sayılıyor, ödüyor, yenileniyor. Sıradaki derste seviyenin projesi var, yaşayan bir köy kuracaksın.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', baska: false, tani: {degismedi: 's1-ayni', eksik: 's1-mesaj', hicsohbet: 's1-mesaj'},
      durum: [
        {yok: 'gunluk_', ad: 's1-ayni', yer: '~defter = p'}, {hata: null, kod: 'gunluk_odul"\\s*\\)\\s*=\\s*1', ad: 's1-esittir', yer: '~getNumber("gunluk_odul")', yazi: 'Eşit mi diye sormak için ==='}, {hata: null, kod: '[<>]=?\\s*adet\\b', ad: 's1-tablosuz', yer: '~adet)', yazi: 'Başına tablonun adını yaz: GOREV.adet'},
        {kod: 'has\\(\\s*"gunluk_odul"', ad: 's1-has', yer: '~has('}, {kod: 'setNumber\\(\\s*"gunluk_odul"[\\s\\S]*getNumber\\(\\s*"gunluk_odul"', ad: 's1-isaretust', yer: '~setNumber("gunluk_odul"'}, {neden: 'İlk çalıştırmada', kod: '"gunluk_odul"\\s*\\)\\s*(!==?|===?\\s*0)', ad: 's1-ters', yer: '~getNumber("gunluk_odul")'},
        {neden: 'İlk çalıştırmada', kod: '"gunluk_sayi"\\s*\\)\\s*<=', ad: 's1-kucuk', yer: '~getNumber("gunluk_sayi")', yazi: 'Tam beş yetsin: <'}, {neden: 'İlk çalıştırmada', kod: '"gunluk_sayi"\\s*\\)\\s*[>=]', ad: 's1-sayiters', yer: '~getNumber("gunluk_sayi")'}, {kod: 'giveItem[\\s\\S]*setNumber\\(\\s*"gunluk_odul"', ad: 's1-gec', yer: '~setNumber("gunluk_odul"'},
        {yok: 'setNumber\\(\\s*"gunluk_odul"', ad: 's1-isaretyok', yer: '~giveItem('}, {neden: 'İkinci çalıştırmada', kod: 'getNumber\\(\\s*"gunluk_odul"', ad: 's1-returnsuz', yer: '~zaten', yazi: 'Mesajdan sonra return; gelir.'}, {neden: 'İkinci çalıştırmada', ad: 's1-bekci', yer: '~defter = p', iyi: true}, {neden: 'uyarı gelmedi', ad: 's1-sessiz', yer: '~getNumber("gunluk_odul")'},
        {neden: '4 zombiyle', kod: 'getNumber\\(\\s*"gunluk_sayi"', ad: 's1-sayireturn', yer: '~bitmedi', yazi: 'Mesajdan sonra return; gelir.'}, {neden: '4 zombiyle', ad: 's1-sayi', yer: '~setNumber("gunluk_odul"', iyi: true}, {neden: 'Mesaj:', ad: 's1-mesaj', yer: '~getNumber("gunluk_sayi")'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', baska: false, tani: {degismedi: 's2-ayni', eksik: 's2-hayir', hicsohbet: 's2-hayir'},
      durum: [
        {yok: 'gunluk_', ad: 's2-ayni', yer: '~defter = p'}, {hata: null, kod: '(==|,)\\s*bugun\\s*\\)', ad: 's2-parantez', yer: '~bugun)', yazi: 'Fonksiyonun adından sonra () gelir: bugun()'}, {hata: null, kod: '"bugun\\(\\)"', ad: 's2-tirnak', yer: '~"bugun()"', yazi: 'bugun() tırnaksız yazılır.'}, {hata: null, kod: '[gs]etNumber\\(\\s*"gunluk_gun"', ad: 's2-gunsayi', yer: '~Number("gunluk_gun"', yazi: 'Gün bir yazı: getString, setString'}, {kod: '"gunluk_gun"\\s*,\\s*"', ad: 's2-elle', yer: '~setString('},
        {hata: null, kod: '"\\)\\s*=\\s*bugun', ad: 's2-esittir', yer: '~getString(', yazi: 'Eşit mi diye sormak için ==='}, {kod: '!==?\\s*bugun\\(\\)\\s*\\)\\s*\\{?\\s*return\\s+false', ad: 's2-ters', yer: '~!== bugun()'}, {kod: 'return\\s+true[\\s\\S]*set(String|Number)\\(', ad: 's2-erken', yer: '~return true'}, {neden: 'Eski günde', yok: 'return\\s+true', kod: 'set(String|Number)\\([\\s\\S]*return\\s+false', ad: 's2-hayir', yer: '~return false'}, {neden: 'cevap undefined', kod: 'set(String|Number)\\(', ad: 's2-cevapsiz', yer: '~defter.set'},
        {neden: 'Eski günde', ad: 's2-yazmadi', yer: '~defter = p', iyi: true}, {neden: 'Üç sayfanın', yok: 'setString\\(\\s*"gunluk_gun"', ad: 's2-gun', yer: '~defter.set'}, {neden: 'Üç sayfanın', yok: 'setNumber\\(\\s*"gunluk_sayi"', ad: 's2-sayi', yer: '~defter.set', iyi: true}, {neden: 'Üç sayfanın', yok: 'setNumber\\(\\s*"gunluk_odul"', ad: 's2-odul', yer: '~defter.set', iyi: true}, {neden: 'Üç sayfanın', ad: 's2-sifir', yer: '~defter.setNumber('}, {neden: 'Aynı gün', ad: 's2-bekci', yer: '~defter = p', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni', hicsohbet: 's3-yenile', eksik: 's3-bicim'},
      durum: [
        {yok: '\\n\\s*(odulVer|yenile)\\(|if\\s*\\(\\s*!?\\s*yenile|GOREV\\.ade?t?\\b', ad: 's3-ayni', yer: '~// 1.'}, {hata: null, kod: 'if\\s*\\(\\s*!?\\s*yenile\\s*\\)', ad: 's3-parantez', yer: '~(yenile)', yazi: 'Çağırmak için parantez ister: yenile(p)'}, {hata: null, kod: '\\n\\s*odulVer\\(\\s*\\)|(\\(|!)\\s*yenile\\(\\s*\\)', ad: 's3-kim', yer: '~()', yazi: 'Kimin için? Parantezin içine p yaz.'}, {hata: null, kod: '\\n\\s*odulVer\\s*;', ad: 's3-cagir', yer: '~odulVer;', yazi: 'Çağırmak için parantez ister: odulVer(p);'}, {hata: null, kod: '([<>=]=|[<>+])\\s*(adet|ad)\\b', ad: 's3-tablosuz', yazi: 'Başına tablonun adını yaz: GOREV.adet'},
        {kod: 'if\\s*\\(\\s*!\\s*yenile', ad: 's3-ters', yer: '~!yenile'}, {kod: '\\n\\s*yenile\\(p\\)\\s*;', ad: 's3-sorusuz', yer: '~yenile(p);'}, {neden: 'İlk !gorev', yok: 'if\\s*\\(\\s*yenile', ad: 's3-yenile', yer: '~// 1.'}, {neden: 'İlk !gorev', ad: 's3-duyuru', yer: '~if (yenile'}, {neden: 'Ödül gelmedi', kod: 'sayi\\s*>\\s*(GOREV|5)', ad: 's3-buyuk', yer: '~if (sayi', yazi: 'Tam beşte de versin: >='}, {kod: 'if\\s*\\(\\s*sayi\\s*<', ad: 's3-kucuk', yer: '~if (sayi'},
        {neden: 'Ödül gelmedi', ad: 's3-odulyok', yer: '~// 2.', iyi: true}, {neden: '3 zombiyle', yok: 'if\\s*\\(\\s*sayi', kod: '\\n\\s*odulVer\\(p\\)', ad: 's3-hepodul', yer: '~odulVer(p);'}, {neden: '3 zombiyle', yok: '\\+\\s*sayi', ad: 's3-ilerleme', yer: '~// 3.', iyi: true}, {neden: '3 zombiyle', ad: 's3-bicim', yer: '~ sayi +'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Günü deftere yazan satır bu. O olmasa bekçi her seferinde boş sayfaya bakardı.'], i: [['@0:yazan', 'fare', '15:setString'], ['@0:bekçi', 'fare', '13:getString']]},
    'dokun-soran': {c: ['O satır soruyor, not etmiyor. Not eden, yani deftere yazan satırı ara.'], i: [['@0:o', 'fare', '13:getString']]},
    'dokun-uzak': {c: ['Orası değil. Deftere yazı koyan emri ara, ana fonksiyonun içinde.'], i: [['@0:ana', 'fare', '8:main']]},
    // 1: önce işaretle, sonra ver
    's1-dogru': {c: ['Tam bir kez! Bir daha çalıştır, zaten aldın diyecek. Araya hata girse bile elmas çoğalmaz.'], i: [['@0', 'kutla', 'hotbar'], ['@0:çalıştır', 'fare', 'calistir']]},
    's1-ayni': {c: ['Elmaslar her çalıştırmada geliyor. İlk bekçiyle başla, ödül sayfası bir ise zaten aldın de ve bitir.'], i: [['@0:elmaslar', 'fare', 'hotbar'], ['@0:ilk', 'isaret', '$yer']]},
    's1-esittir': {c: ['Tek eşittir kutuya koymak demek. Aynı mı diye sormak için üç tane yan yana yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-tablosuz': {c: ['Adet tablonun içinde, tek başına bilinmiyor. Başına tablonun adını ve noktayı koy.'], i: [['@0', 'isaret', '$yer'], ['@0:tablonun', 'fare', '1:GOREV']]},
    's1-has': {c: ['Bu sayfa görev başlarken sıfırla açılıyor, yani hep var. Var mı diye değil, içinde bir mi yazıyor diye sor.'], i: [['@0:sayfa', 'fare', 'defter'], ['@0:var', 'isaret', '$yer']]},
    's1-isaretust': {c: ['İşareti bekçiden bile önce koymuşsun. Bekçi hemen aldı sanıyor, kimse ödül alamıyor. İşareti bekçilerin altına indir.'], i: [['@0', 'isaret', '$yer']]},
    's1-ters': {c: ['İlk bekçi ters. Ödülünü almamış olanı çeviriyor. İşaret bire eşitse çevirsin.'], i: [['@0', 'isaret', '$yer']]},
    's1-kucuk': {c: ['Tam beş zombi öldürene de bitmedi diyor. Eşittiri sil, yalnız beşten azı çevirsin.'], i: [['@0', 'isaret', '$yer']]},
    's1-sayiters': {c: ['İkinci bekçi ters, görevi bitireni çeviriyor. Sayı istenenden küçükse çevirsin.'], i: [['@0', 'isaret', '$yer']]},
    's1-gec': {c: ['Çalışıyor, ama ekmek örneğindeki açık burada da var. İşareti, elması veren satırın üstüne taşı.'], i: [['@0:işareti', 'isaret', '$yer'], ['@0:veren', 'fare', 'hotbar']]},
    's1-isaretyok': {c: ['Ödül veriliyor ama deftere hiç işaret konmuyor. Elması veren satırın üstünde ödül sayfasını bir yap.'], i: [['@0:deftere', 'fare', 'defter'], ['@0:elması', 'isaret', '$yer']]},
    's1-returnsuz': {c: ['Zaten aldın diyor, sonra yine de veriyor! Mesajın altında scripti bitirmeyi unuttun.'], i: [['@0:mesajın', 'isaret', '$yer']]},
    's1-bekci': {c: ['İşaret yerinde! Ama ona bakan yok, ödül yine geliyor. En üste, ödül sayfası bir ise çeviren bekçiyi koy.'], i: [['@0:işaret', 'fare', 'defter'], ['@0:üste', 'isaret', '$yer']]},
    's1-sessiz': {c: ['Ödül bir kez geliyor, güzel. Yalnız oyuncu nedenini bilmiyor. Çevirirken ödülünü zaten aldın diye yaz.'], i: [['@0:çevirirken', 'isaret', '$yer']]},
    's1-sayireturn': {c: ['Görev bitmedi diyor, ama yine de elması veriyor. Mesajın altında scripti bitir.'], i: [['@0:mesajın', 'isaret', '$yer']]},
    's1-sayi': {c: ['İkinci kez alan yok artık! Ama dört zombiyle gelen de alıyor. İkinci bekçi sayıya baksın, azsa çevirsin.'], i: [['@0:ikinci#2', 'isaret', '$yer']]},
    's1-mesaj': {c: ['Bekçiler doğru, mesajlardan biri başka. Görevdeki yazıyla harfi harfine karşılaştır.'], i: [['@0:mesajlardan', 'isaret', '$yer'], ['@0:görevdeki', 'fare', 'gorev']]},
    's1-ipucu': {c: ['Sıra şöyle. İki bekçi, sonra işaret, sonra ödül. İşaret, ödül sayfasına bir yazmak demek.'], i: [['@0:iki', 'fare', '6:'], ['@0:ödül', 'fare', '7:giveItem']]},
    's1-ipucu2': {c: ['Bekçiler ödül sayfası bir mi, sayı istenenden küçük mü diye sorar. Tutarsa mesaj yazar ve biter.'], i: [['@0:ödül', 'fare', 'defter'], ['@0:istenenden', 'fare', '1:adet']]},
    's1-goster': {gosteri: true, kod: B1, ortam: O1, c: [
      ['İlk bekçi, ödülünü alana. Mesaj ve çıkış.', null, 0.2], ['İkincisi, görevi bitirmeyene.', null, 0.2], ['Sonra işaret. Ödülü veren satırın hemen üstüne.', null, 0.2], ['Çalıştırıyorum, üç elmas. Bir daha, zaten aldın diyor.', null, 0.2],
    ], i: [['@0:bekçi', 'ekle', 6, [...ic(ALDI), ''].join('\n')], ['@1:görevi', 'ekle', 12, [...ic(AZ), ''].join('\n')], ['@2:işaret', 'ekle', 18, '    ' + ISARET], ['@3', 'duzen', 'oyun'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:elmas', 'fare', 'hotbar'], ['@3:bir', 'tikla', 'calistir'], ['@3:zaten', 'fare', 'sohbet']]},
    // 2: gün değişti mi
    's2-dogru': {c: ['Takvim yaprağı işliyor! Bir daha çalıştır, dokunmaz. Ertesi güne geç, yine yeniler.'], i: [['@0', 'kutla', 'defter'], ['@0:çalıştır', 'fare', 'calistir'], ['@0:ertesi', 'fare', 'panel:gun']]},
    's2-ayni': {c: ['Fonksiyon şimdilik hep hayır diyor. En üste bekçiyi koy, defterdeki gün bugünse dokunmadan çıksın.'], i: [['@0:fonksiyon', 'fare', '8:yenile'], ['@0:en', 'isaret', '$yer']]},
    's2-parantez': {c: ['Bugün fonksiyonunu göstermişsin, çağırmamışsın. Sonuna aç kapa parantez koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-tirnak': {c: ['Tırnağın içinde kalınca tarih değil, fonksiyonun adı oluyor. Tırnakları sil.'], i: [['@0', 'isaret', '$yer']]},
    's2-gunsayi': {c: ['Gün bir sayı değil, yazı. Onu okurken de yazarken de yazı emrini kullan.'], i: [['@0', 'isaret', '$yer']]},
    's2-elle': {c: ['Elle yazılan tarih yarın eskir. Onun yerine bugün fonksiyonunu çağır.'], i: [['@0', 'isaret', '$yer'], ['@0:bugün', 'fare', '1:bugun']]},
    's2-esittir': {c: ['Tek eşittir soru sormaz. Aynı mı demek için üç tane yan yana yaz.'], i: [['@0', 'isaret', '$yer']]},
    's2-ters': {c: ['Bekçi ters. Eski günde çıkıyor, aynı günde siliyor. Baştaki ünlemi eşittire çevir.'], i: [['@0', 'isaret', '$yer']]},
    's2-erken': {c: ['Cevabı verince fonksiyon orada biter, altındakiler hiç çalışmaz. O satırı en sona taşı.'], i: [['@0', 'isaret', '$yer']]},
    's2-hayir': {c: [['Yeniledin ama hâlâ hayır diyorsun. En alttaki cevap true olmalı.', 'Yeniledin ama hâlâ hayır diyorsun. En alttaki cevap tru olmalı.']], i: [['@0:en', 'isaret', '$yer']]},
    's2-cevapsiz': {c: [['Sayfalar yenileniyor ama fonksiyon cevap vermiyor. En sona true diyen satırı ekle.', 'Sayfalar yenileniyor ama fonksiyon cevap vermiyor. En sona tru diyen satırı ekle.']], i: [['@0:en', 'isaret', '$yer']]},
    's2-yazmadi': {c: ['Bekçi tamam! Onu geçen, yeni günde demektir. Altına üç sayfayı yenileyen satırları yaz.'], i: [['@0:bekçi', 'isaret', '$yer'], ['@0:üç', 'fare', 'defter']]},
    's2-gun': {c: ['Sayılar sıfırlandı ama defterde hâlâ eski gün duruyor. Böyle kalırsa her komutta yeniden sıfırlar. Günü de bugüne çevir.'], i: [['@0:defterde', 'fare', 'defter'], ['@0:günü', 'isaret', '$yer']]},
    's2-sayi': {c: ['Gün yenilendi. Ama dünkü sayı duruyor, onu da sıfır yap.'], i: [['@0:dünkü', 'fare', 'defter'], ['@0:sıfır', 'isaret', '$yer']]},
    's2-odul': {c: ['Az kaldı. Ödül işareti dünden kalmış, bugün ödül alamaz. Onu da sıfırla.'], i: [['@0:ödül', 'fare', 'defter'], ['@0:sıfırla', 'isaret', '$yer']]},
    's2-sifir': {c: ['Üç sayfaya da yazıyorsun, biri beklenen gibi değil. Gün bugün, sayı ve ödül sıfır olmalı.'], i: [['@0:biri', 'fare', 'defter'], ['@0:sayı', 'isaret', '$yer']]},
    's2-bekci': {c: [['Yenileme çalışıyor! Ama aynı gün ikinci kez de siliyor. En üste bekçi koy, gün bugünse false deyip çıksın.', 'Yenileme çalışıyor! Ama aynı gün ikinci kez de siliyor. En üste bekçi koy, gün bugünse fols deyip çıksın.']], i: [['@0:en', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Günaydın örneğini hatırla. Defterdeki gün bugünse çık, değilse bugünü yaz ve devam et.'], i: [['@0:defterdeki', 'fare', '10:defter'], ['@0:bugünü', 'fare', '1:bugun']]},
    's2-ipucu2': {c: [['Bekçinin altına üç satır gelir. Gün için yazı koyan emir, sayı ve ödül için sayı koyan emir. Son satır da true.', 'Bekçinin altına üç satır gelir. Gün için yazı koyan emir, sayı ve ödül için sayı koyan emir. Son satır da tru.']], i: [['@0:üç', 'fare', 'defter'], ['@0:son', 'fare', '12:return']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, c: [
      ['Bu cevabın önüne soruyu koyuyorum. Gün bugünse dokunmadan çık.', null, 0.2], ['Altına üç sayfa. Gün, sayı ve ödül.', null, 0.2], ['En sonda da cevap, true.', 'En sonda da cevap, tru.', 0.2], ['Çalıştırıyorum, yeni gün. Bir daha, görevin sürüyor diyor.', null, 0.2],
    ], i: [['@0:soruyu', 'arasina', 12, 'return', AYNI.replace(HAYIR, '')], ['@1:gün', 'ekle', 12, '\n    ' + GUN], ['@1:sayı', 'ekle', 14, '    ' + SAYI0], ['@1:ödül', 'ekle', 15, '    ' + ODUL0], ['@2:cevap', 'ekle', 16, '\n    ' + EVET], ['@3', 'duzen', 'oyun'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:yeni', 'fare', 'sohbet'], ['@3:bir', 'tikla', 'calistir'], ['@3:sürüyor', 'fare', 'sohbet']]},
    // 3: sistemin tamamı
    's3-dogru': {c: ['Sistem ayakta! Komutu yaz, ertesi güne geç, bir daha yaz. Üç günde kurduğun şey artık kendi kendine dönüyor.'], i: [['@0', 'kutla', 'oyun'], ['@0:komutu', 'fare', 'sohbetKutusu'], ['@0:ertesi', 'fare', 'panel:gun']]},
    's3-ayni': {c: ['Komut şimdilik sessiz. Birinci yorumun yerine, yenilendiyse görevi duyuran şartı yaz.'], i: [['@0:birinci', 'isaret', '$yer'], ['@0:yenilendiyse', 'fare', '10:yenile']]},
    's3-parantez': {c: ['Fonksiyonu çağırmamışsın, yalnız adını yazmışsın. O zaman şart hep tutar. Parantezi, içine de oyuncuyu koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-kim': {c: ['Fonksiyon kimin defterine bakacağını bilmiyor. Parantezin içine oyuncu kutusunu yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:oyuncu', 'fare', '40:p']]},
    's3-cagir': {c: ['Fonksiyonun adı var, çağrısı yok. Sonuna parantez, içine de oyuncuyu koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-tablosuz': {c: ['Bu bilgi tablonun içinde. Başına tablonun adını ve noktayı koy.'], i: [['@0', 'isaret', '$yer'], ['@0:tablonun', 'fare', '1:GOREV']]},
    's3-ters': {c: ['Şart ters, gün değişmeyince duyuruyor. Baştaki ünlemi sil.'], i: [['@0', 'isaret', '$yer']]},
    's3-sorusuz': {c: ['Fonksiyon çalışıyor, ama verdiği cevabı kimse dinlemiyor. Onu bir şartın içine yaz.'], i: [['@0', 'isaret', '$yer']]},
    's3-yenile': {c: ['Birinci adım eksik. Yeni oyuncu komutu yazınca görevi duymalı. Yenile fonksiyonunu bir şartın içinde sor.'], i: [['@0:birinci', 'isaret', '$yer'], ['@0:yenile', 'fare', '10:yenile']]},
    's3-duyuru': {c: ['Şart doğru, duyuru farklı. Yeni görev, iki nokta, sonra tablodan adet ve ad, en sonda öldür.'], i: [['@0:duyuru', 'isaret', '$yer'], ['@0:tablodan', 'fare', '1:adet']]},
    's3-buyuk': {c: ['Tam beş zombide ödül gelmiyor. Büyüktürün yanına bir eşittir koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-kucuk': {c: ['Şart ters, görevi bitirmeyene ödül veriyor. Sayı istenene eşit ya da ondan büyükse versin.'], i: [['@0', 'isaret', '$yer']]},
    's3-odulyok': {c: ['Yeni görev geliyor! Sıra ikinci yorumda. Sayı istenen adede ulaştıysa ödül fonksiyonunu çağır ve bitir.'], i: [['@0:ikinci', 'isaret', '$yer'], ['@0:ödül', 'fare', '23:odulVer']]},
    's3-hepodul': {c: ['Ödül herkese gidiyor, üç zombiyle bile. Çağrıyı bir şartın içine al, sayı doldu mu?'], i: [['@0', 'isaret', '$yer']]},
    's3-ilerleme': {c: ['İki adım tamam! Son yorum kaldı. Görevi sürene, kaç zombide olduğunu yaz.'], i: [['@0:son', 'isaret', '$yer']]},
    's3-bicim': {c: ['Az kaldı. İlerleme satırında ad, iki nokta, sayı, eğik çizgi ve adet olsun, aralarında birer boşluk.'], i: [['@0:ilerleme', 'isaret', '$yer'], ['@0:ad', 'fare', 'sohbet']]},
    's3-ipucu': {c: ['Birinci adım tek soru, yenilendi mi? Cevap evetse geçen derslerdeki duyuruyu yaz ve bitir.'], i: [['@0:birinci', 'fare', '46:1.'], ['@0:yenilendi', 'fare', '10:yenile']]},
    's3-ipucu2': {c: ['İkinci adımda sayıyı istenen adetle karşılaştır, dolduysa ödül fonksiyonunu çağır. Üçüncüsü yalnız bir mesaj.'], i: [['@0:sayıyı', 'fare', '48:sayi'], ['@0:ödül', 'fare', '23:odulVer']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, c: [
      ['Birinci yorumun yerine, yenilendi mi sorusu. Evetse duyur ve bitir.', null, 0.2], ['İkincisine sayı doldu mu. Dolduysa ödülü ver ve bitir.', null, 0.2], ['Üçüncüsüne ilerleme.', null, 0.2], ['Komutu yazıyorum, yeni görev. Bir daha, sıfır bölü beş.', null, 0.2],
    ], i: [['@0:yenilendi', 'degistir', 46, Y1, ic(T1).join('\n').trim()], ['@1:sayı', 'degistir', 54, Y2, ic(T2).join('\n').trim()], ['@2:ilerleme', 'degistir', 60, Y3, T3[0]], ['@3', 'duzen', 'oyun'], ['@3:komutu', 'sohbetyaz', '!gorev'], ['@3:yeni', 'fare', 'sohbet'], ['@3:bir', 'sohbetyaz', '!gorev'], ['@3:sıfır', 'fare', 'sohbet']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-esittir', DEG(C1, '=== 1', '= 1')], ['s1-tablosuz', DEG(C1, '< GOREV.adet', '< adet')], ['s1-has', DEG(C1, 'getNumber("gunluk_odul") === 1', 'has("gunluk_odul")')], ['s1-isaretust', K1(ISARET, '', ...ALDI, '', ...AZ, '', VER, VERDI)], ['s1-ters', DEG(C1, '=== 1', '!== 1')], ['s1-kucuk', DEG(C1, '< GOREV', '<= GOREV')], ['s1-sayiters', DEG(C1, '< GOREV', '>= GOREV')],
      ['s1-gec', K1(...ALDI, '', ...AZ, '', VER, ISARET, VERDI)], ['s1-isaretyok', K1(...ALDI, '', ...AZ, '', VER, VERDI)], ['s1-returnsuz', K1(...KES(ALDI), '', ...AZ, '', ISARET, VER, VERDI)], ['s1-bekci', K1(ISARET, VER, VERDI)], ['s1-sessiz', K1('if (defter.getNumber("gunluk_odul") === 1) return;', '', ...AZ, '', ISARET, VER, VERDI)],
      ['s1-sayireturn', K1(...ALDI, '', ...KES(AZ), '', ISARET, VER, VERDI)], ['s1-sayi', K1(...ALDI, '', ISARET, VER, VERDI)], ['s1-mesaj', DEG(C1, 'Görev bitmedi.', 'Daha var.')], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-parantez', DEG(C2, '=== bugun()', '=== bugun')], ['s2-tirnak', DEG(C2, '"gunluk_gun", bugun()', '"gunluk_gun", "bugun()"')], ['s2-gunsayi', DEG(C2, 'setString("gunluk_gun"', 'setNumber("gunluk_gun"')], ['s2-elle', DEG(C2, '"gunluk_gun", bugun()', '"gunluk_gun", "2026-5-14"')], ['s2-esittir', DEG(C2, '=== bugun()', '= bugun()')], ['s2-ters', DEG(C2, '=== bugun()', '!== bugun()')], ['s2-erken', K2(AYNI, '', EVET, '', GUN, SAYI0, ODUL0)],
      ['s2-hayir', K2(AYNI, '', GUN, SAYI0, ODUL0, '', HAYIR)], ['s2-cevapsiz', K2(AYNI, '', GUN, SAYI0, ODUL0)], ['s2-yazmadi', K2(AYNI)], ['s2-gun', K2(AYNI, '', SAYI0, ODUL0, '', EVET)], ['s2-sayi', K2(AYNI, '', GUN, ODUL0, '', EVET)], ['s2-odul', K2(AYNI, '', GUN, SAYI0, '', EVET)], ['s2-sifir', DEG(C2, '"gunluk_odul", 0', '"gunluk_odul", 1')], ['s2-bekci', K2(GUN, SAYI0, ODUL0, '', EVET)], ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', C2],
    ],
    3: [
      ['s3-ayni', B3], ['s3-parantez', K3(DEG(T1, 'yenile(p)', 'yenile'), T2, T3)], ['s3-kim', K3(T1, DEG(T2, 'odulVer(p)', 'odulVer()'), T3)], ['s3-cagir', K3(T1, DEG(T2, 'odulVer(p)', 'odulVer'), T3)], ['s3-tablosuz', K3(T1, DEG(T2, 'GOREV.', ''), T3)], ['s3-ters', K3(DEG(T1, 'yenile', '!yenile'), T2, T3)], ['s3-sorusuz', K3(['yenile(p);'], T2, T3)], ['s3-yenile', K3([Y1], T2, T3)], ['s3-duyuru', K3(DEG(T1, ' öldür', ''), T2, T3)],
      ['s3-buyuk', K3(T1, DEG(T2, '>=', '>'), T3)], ['s3-kucuk', K3(T1, DEG(T2, '>=', '<='), T3)], ['s3-odulyok', K3(T1, [Y2], [Y3])], ['s3-hepodul', K3(T1, ['odulVer(p);', 'return;'], T3)], ['s3-ilerleme', K3(T1, T2, [Y3])], ['s3-bicim', K3(T1, T2, ['p.send("§e" + GOREV.ad + " " + sayi);'])], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
