// 34. ders: üst üste binmeyi önleyen kilit. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
/** Bir fonksiyonun satırları */
const F = (bas, ...ic) => [`function ${bas}`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'], MAIN = (...s) => F('main(c)', ...s);
/** Zamanlanmış iş: dört satırlık kalıp */
const Z = (t, ...s) => [`c.scheduleScript(${t}, function (c2)`, '{', ...s.map((x) => (x ? '    ' + x : x)), '});'];
const BAS = ['var p = c.getSubject(),', '    defter = p.getStates();', ''];
/** Sayan fonksiyon; bit: sayım bitince yapılan ek işler */
const SAY = (...bit) => F('say(c, kalan)', 'var p = c.getSubject();', '', 'if (kalan === 0)', '{', ...[...bit, 'p.send("§aBitti!");', 'return;'].map((x) => '    ' + x), '}', '', 'p.send("§e" + kalan);', '', ...Z(20, 'say(c2, kalan - 1);'));
const SORU = (s, ...ek) => [`if (${s})`, '{', '    p.send("§cZaten sayıyor.");', ...(ek.length ? ek : ['return;']).filter(Boolean).map((x) => '    ' + x), '}'];
// 1. adım: dolu yazısı
const VAR = 'defter.has("ders_sayim")', CEVIR = 'defter.setNumber("ders_sayim", 1);', SIL = 'p.getStates().reset("ders_sayim");', BASLA = 'say(c, 3);';
const C1 = (bit, ...ic) => [...SAY(...bit), '', ...MAIN(...BAS, ...ic)], B1 = C1([], BASLA), COZ1 = C1([SIL], ...SORU(VAR), '', CEVIR, BASLA);
const SAAT = {tetik: 'sagtik', elde: 'clock', defterGoster: true}, SAAT3 = {...SAAT, kontrol: ['ilerlet']};
// 3. adım: süresi dolan kilit
const UST = 'var SURE = 5000;     // milisaniye: sayımdan biraz uzun', KARS = 'Date.now() < defter.getNumber("ders_bitis")', BITIS = 'defter.setNumber("ders_bitis", Date.now() + SURE);';
const C3 = (soru, yaz, ust = UST) => [ust, '', ...SAY('p.getStates().reset("ders_bitis");'), '', ...MAIN(...BAS, ...SORU(soru), '', yaz, BASLA)], HAS3 = 'defter.has("ders_bitis")', BIR3 = 'defter.setNumber("ders_bitis", 1);', B3 = C3(HAS3, BIR3), COZ3 = C3(KARS, BITIS);
// Gösterilerdeki fırın
const FIRIN = MAIN(...BAS, 'p.send("§7Ekmek fırına girdi.");', '', ...Z(60, 'p.send("§aEkmek hazır!");'));
const FIRIN2 = MAIN(...BAS, 'if (defter.has("firin"))', '{', '    p.send("§cFırın dolu.");', '    return;', '}', '', 'defter.setNumber("firin", 1);', 'p.send("§7Ekmek fırına girdi.");', '', ...Z(60, 'defter.reset("firin");', 'p.send("§aEkmek hazır!");'));
const YER = [['@0', 'isaret', '$yer']], YAKIN = {bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3}, TIK = 'tetik/sagtik';
const arti = (z, n, ara, yazi) => Array.from({length: n}, (_, i) => [`${z}+${i * ara}`, yazi]);

export default ders({
  slug: 'ust-uste-binme', no: 34, seviye: 'orta', baslik: 'Üst üste binmeyi önle',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kod: COZ1, ortam: SAAT, duzen: 'oyun', on: 0.9, art: 0.6, c: [
      'Bu dersin sonunda, üst üste basınca bozulmayan bir eşya yapacaksın.',
      ['Saate sağ tıklıyorum, saymaya başladı. Hemen bir daha, bir daha.', null, 0.2],
      'Zaten sayıyor dedi, ikinci sayım başlamadı. Bunu defterdeki küçük bir not sağlıyor.',
    ], i: [
      ['@1:sağ', 'panelbas', TIK], ['@1:hemen', 'panelbas', TIK], ['@1:daha#2', 'panelbas', TIK],
      ['@2:zaten', 'fare', 'sohbet'], ['@2:ikinci', 'kutla', 'sohbet'], ['@2:defterdeki', 'fare', 'defter'],
    ]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: COZ3, ortam: SAAT3, duzen: 'oyun', art: 0.8, c: [
      'Bu da daha sağlamı. Deftere bir bitiş saati yazıyor. Biri onu silmese bile, süresi dolunca kendiliğinden açılıyor.',
    ], i: [['@0:daha', 'panelbas', TIK], ['@0:bitiş', 'fare', 'defter'], ['@0:bitiş', 'isaret', 'defter', '@0:biri'], ['@0:silmese', 'duzen', 'esit'], ['@0:süresi', 'fare', '27:Date.now()'], ['@0:süresi', 'odak', [27]]]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: SAAT, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen ders kendini kuran bir döngü yazdık. Ama sabırsız bir oyuncu onu kolayca bozabilir.',
      'Bugün göreceklerimiz şunlar. Üst üste binen döngüler, dolu yazısı, takılı kalan kilit ve kendiliğinden açılan kilit.',
    ], perde: {gorsel: GIRIS(34, 'Orta', 'Üst üste binmeyi önle', [['Üst üste binen döngüler', '@1:üst'], ['Dolu yazısı', '@1:dolu'], ['Takılı kalan kilit', '@1:takılı'], ['Kendiliğinden açılan kilit', '@1:kendiliğinden']])}},
    {ad: 'sorun', kisim: 'anlat', bolum: 'Beş tık, beş döngü', gosteri: true, adim: 1, kod: B1, ortam: SAAT, duzen: 'esit', on: 0.5, art: 1.6, c: [
      'Bu saat üçten geriye sayıyor. Bir kez basınca her şey yolunda.',
      ['Şimdi sabırsızım. Bir, iki, üç kez basıyorum.', null, 1.6],
      ['Üç sayım birden başladı, sayılar birbirine karıştı.', null, 0.2],
    ], i: [
      ['@0:geriye', 'fare', '24:say(c, 3)'], ['@0:basınca', 'panelbas', TIK], ['@0:yolunda', 'fare', 'sohbet'], ['@1', 'duzen', 'oyun'], ['@1:bir', 'panelbas', TIK], ['@1:iki', 'panelbas', TIK], ['@1:üç', 'panelbas', TIK], ['@2:üç', 'fare', 'sohbet'],
    ]},
    {ad: 'hile', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: SAAT, duzen: 'tahta', art: 1, c: [
      'İyileştiren elmada bu düpedüz hiledir. Bir kez basan, saniyede bir can alır.',
      'Beş kez basan, saniyede beş can. Can açıklarının çoğu böyle doğar.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 110, y: 110, w: 820, h: 640, olcek: 1.2, can: 9, ad: 'Bir kez bastı', ...YAKIN, elde: [[0, 'golden_apple']], vur: ['@0:bir'], sohbet: arti('@0:saniyede', 4, 30, '§a+1 can')},
      {t: 'oyun', x: 990, y: 110, w: 820, h: 640, olcek: 1.2, can: 20, ad: 'Beş kez bastı', goster: '@0:kez', ...YAKIN, elde: [[0, 'golden_apple']], vur: [0, 9, 18, 27, 36].map((n) => `@1+${n}`), sohbet: arti('@1:saniyede', 14, 6, '§a+1 can')},
      {t: 'buyuk', x: 110, w: 790, y: 790, yazi: 'Saniyede 1 can', punto: 84, r: 'yesil', an: '@0:saniyede'}, {t: 'buyuk', x: 990, w: 790, y: 790, yazi: 'Saniyede 5 can', punto: 84, r: 'pembe', an: '@1:saniyede'},
    ]}},
    {ad: 'kilit', kisim: 'anlat', bolum: 'Dolu yazısı', gosteri: true, adim: 1, kod: B1, ortam: SAAT, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Otobüsteki tuvaletin kapısını düşün. Üstünde boş ya da dolu yazar.',
      'Doluysa girmez, dönersin. Boşsa girer, yazıyı doluya çevirirsin.',
      'Çıkarken de yeniden boşa çevirirsin. Yazılımda bunun adı kilittir.',
    ], perde: {gorsel: [
      {t: 'buyuk', x: 60, w: 760, y: 300, yazi: 'BOŞ', punto: 230, r: 'yesil', an: 0, son: '@1:yazıyı', zemin: true}, {t: 'buyuk', x: 60, w: 760, y: 300, yazi: 'DOLU', punto: 230, r: 'pembe', an: '@1:doluya', son: '@2:yeniden', zemin: true}, {t: 'buyuk', x: 60, w: 760, y: 300, yazi: 'BOŞ', punto: 230, r: 'yesil', an: '@2:boşa', zemin: true},
      {t: 'kagit', x: 960, y: 150, w: 840, baslik: 'Kilit', gir: '@0:üstünde', goster: '@0:üstünde', isler: [['Dolu mu? Dön.', '@1:doluysa'], ['Değilse doluya çevir', '@1:yazıyı'], ['İşini yap', '@1:çevirirsin'], ['Bitince boşa çevir', '@2:yeniden']], okuma: [[1, '@1:doluysa'], [2, '@1:yazıyı'], [3, '@1:çevirirsin'], [4, '@2:yeniden']]},
    ]}},
    {ad: 'defter', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: SAAT, duzen: 'tahta', art: 0.9, c: [
      'Bu yazı, script bittikten sonra da durmalı. O yüzden onu oyuncunun defterine yazarız.',
      'Sayfa varsa dolu demektir. Kilitlemek için oraya bir yazarız, açmak için sayfayı sileriz.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 110, y: 90, w: 1180, punto: 56, gir: 4, parcalar: [['defter.'], ['has', 'dolu mu?', '@1:varsa', 'sari'], ['("ders_sayim")']]},
      {t: 'parcali', x: 110, y: 400, w: 1180, punto: 56, gir: '@0:script', goster: '@0:script', parcalar: [['defter.'], ['setNumber', 'kilitle', '@1:kilitlemek', 'pembe'], ['("ders_sayim", 1)']]},
      {t: 'parcali', x: 110, y: 710, w: 1180, punto: 56, gir: '@0:oyuncunun', goster: '@0:oyuncunun', parcalar: [['defter.'], ['reset', 'kilidi aç', '@1:açmak', 'yesil'], ['("ders_sayim")']]},
      {t: 'kutu', x: 1400, y: 270, boy: 380, ad: 'ders_sayim', gir: 4, deger: [['@1:bir', '1'], ['@1:sileriz', ' ']], not: 'defterde bir sayfa'},
    ]}},
    {ad: 'firin', kisim: 'anlat', gosteri: true, adim: 1, kod: FIRIN, ortam: {...SAAT, seviye: 1}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Bir fırında deneyelim. Ekmek giriyor, üç saniyede pişiyor.',
      ['En üste soruyu yazıyorum. Fırın doluysa söyle ve dön.', null, 0.2],
      ['Dolu değilse kilitliyorum. Ekmek pişince de kilidi açıyorum.', null, 0.2],
      ['Saate basıyorum, ekmek girdi. Bir daha basıyorum, fırın dolu.', null, 0.2],
      ['Ve ekmek çıktı, defterdeki sayfa da silindi.', null, 1],
    ], i: [
      ['@0:ekmek', 'fare', '6:Ekmek'], ['@0:üç', 'fare', '8:60'], ['@1:soruyu', 'ekle', 5, '    if (defter.has("firin"))\n    {\n        p.send("§cFırın dolu.");\n        return;\n    }\n'],
      ['@2:kilitliyorum', 'ekle', 11, '    defter.setNumber("firin", 1);'], ['@2:pişince', 'ekle', 16, '        defter.reset("firin");'],
      ['@2:açıyorum', 'duzen', 'oyun'], ['@3:saate', 'panelbas', TIK], ['@3:ekmek', 'fare', 'defter'], ['@3:bir', 'panelbas', TIK], ['@3:fırın', 'fare', 'sohbet'], ['@4:ekmek', 'fare', 'sohbet'], ['@4:defterdeki', 'fare', 'defter'], ['@4:silindi', 'kutla', 'defter'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Sayım sürerken yeniden basılırsa zaten sayıyor desin, ikinci sayım başlamasın.',
      'Sayımı başlatmadan sor ve kilitle, sayım bitince kilidi aç. Sayfanın adı görevde yazıyor.',
    ], i: [['@0:sayım', 'fare', '24:say(c, 3)'], ['@1:başlatmadan', 'fare', '24:say(c, 3)'], ['@1:başlatmadan', 'isaret', '24:say(c, 3);'], ['@1:bitince', 'fare', '7:p.send'], ['@1:bitince', 'isaret', '7:p.send("§aBitti!");'], ['@1:sayfanın', 'fare', 'gorev']]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 1, kod: COZ1, ortam: SAAT, duzen: 'kod', c: ['Küçük bir deneme. Bu kodda kilidi açan satır hangisi? Üstüne dokun.'],
      dokun: {dogru: ['7:p.getStates().reset("ders_sayim");'], yakin: ['31:defter.setNumber("ders_sayim", 1);', '25:if (defter.has("ders_sayim"))'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-kapatan', baska: 'dokun-uzak'}}},
    {ad: 'yarida', bolum: 'Takılı kalan kilit', gosteri: true, adim: 1, kod: COZ1, ortam: SAAT, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Bu kilidin zayıf bir yanı var. Ada saate bastı, sayım başladı, kilit kapandı.',
      'Tam o sırada sunucu yeniden başladı. Bekleyen işler silindi, sayım yarıda kaldı.',
      'Kilidi açan satıra hiç gelinmedi.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 110, y: 110, w: 980, h: 700, olcek: 1.2, ad: 'Oyun', bak: [[0, 0.5, 3.4, 0, 5]], canlilar: [{tur: 'player', ad: 'Ada', x: 0.6, z: 7, yon: 180, el: 'clock', salla: ['@0:bastı'], bit: '@1:sunucu'}, ...KOY3.slice(1)], sohbet: [['@0:sayım', '§e3'], ['@0:sayım+30', '§e2'], ['@1:yeniden', '§cSunucu yeniden başlıyor...']]},
      {t: 'kutu', x: 1300, y: 190, boy: 400, ad: 'ders_sayim', gir: 4, deger: [['@0:kilit', '1']], not: 'defterde duruyor'},
      {t: 'buyuk', y: 850, yazi: 'Kilidi açan satır çalışmadı', punto: 100, r: 'pembe', an: '@2'},
    ]}},
    {ad: 'soru', soru: 2, duzen: 'soru', on: 0.5, c: ['Ada ertesi gün giriyor ve saate basıyor. Sence ne olur? Doğru bulduğuna dokun.']},
    {ad: 'takildi', gosteri: true, adim: 1, kod: COZ1, ortam: SAAT, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Gözümüzle görelim. Sayım başladı, ben de tam ortasında scripti yeniden yüklüyorum.',
      ['Sayım öldü, ama defterdeki bir hâlâ duruyor. Artık ne kadar bassam boş.', null, 0.2],
    ], i: [['@0:sayım', 'panelbas', TIK], ['@0:yeniden', 'tikla', 'calistir'], ['@1:sayım', 'duzen', 'oyun'], ['@1:defterdeki', 'fare', 'defter'], ['@1:defterdeki', 'isaret', 'defter', '@1:artık'], ['@1:ne', 'panelbas', TIK], ['@1:bassam', 'panelbas', TIK], ['@1:boş', 'fare', 'sohbet']]},
    {ad: 'bilet', bolum: 'Süresi dolan kilit', gosteri: true, adim: 3, kod: B3, ortam: SAAT3, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Çözüm, otopark bileti gibi. Üstünde dolu yazmaz, şu saate kadar dolu yazar.',
      'Saat iki, bilet geçerli. İkiyi üç geçiyor, hâlâ geçerli.',
      'İkiyi altı geçe süresi doldu. Kimse gelip yırtmasa da o bilet artık boştur.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 320, y: 230, boy: 330, ad: 'bilet', r: 'mavi', gir: 4, deger: [['@0:şu', '14:05']], not: 'bu saate kadar dolu'},
      {t: 'kutu', x: 1275, y: 230, boy: 330, ad: 'şimdi', r: 'sari', gir: '@0:saate', goster: '@0:saate', deger: [['@1:saat', '14:00'], ['@1:ikiyi', '14:03'], ['@2:ikiyi', '14:06']]},
      {t: 'buyuk', x: 1040, w: 800, y: 680, yazi: 'DOLU', punto: 170, r: 'pembe', an: '@1:geçerli', son: '@2:süresi'}, {t: 'buyuk', x: 1040, w: 800, y: 680, yazi: 'BOŞ', punto: 170, r: 'yesil', an: '@2:doldu'},
    ]}},
    {ad: 'satir', gosteri: true, adim: 3, kod: B3, ortam: SAAT3, duzen: 'tahta', art: 0.9, c: [
      'Kodda da şu anki saat, defterdeki bitiş saatinden küçükse kilit kapalıdır.',
      'Kilitlerken deftere bir değil, şu anın üstüne süreyi ekleyip yazarız.',
      'Sayfa hiç yoksa sıfır gelir. Şu an sıfırdan küçük olamaz, yani kapı açıktır.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 110, y: 150, w: 1700, punto: 60, gir: 4, parcalar: [['Date.now()', 'şu an', '@0:şu', 'sari'], [' < '], ['defter.getNumber("ders_bitis")', 'bitiş saati', '@0:bitiş', 'mavi', 'ust']]},
      {t: 'parcali', x: 110, y: 500, w: 1700, punto: 54, gir: '@1', goster: '@1', parcalar: [['defter.setNumber("ders_bitis", '], ['Date.now()', 'şu an', '@1:şu', 'sari'], [' + '], ['SURE', 'ne kadar sürecek', '@1:süreyi', 'yesil', 'ust'], [')']]},
      {t: 'buyuk', y: 840, yazi: 'Sayfa yoksa 0 gelir, kapı açıktır', punto: 90, r: 'mor', an: '@2:sıfır'},
    ]}},
    {ad: 'sure', gosteri: true, adim: 3, kod: B3, ortam: SAAT3, duzen: 'tahta', art: 0.9, c: [
      'Peki süre ne kadar olmalı? Bizim sayım üç saniye sürüyor. Kilide beş saniye verdik, biraz fazlası.',
      'Sayım düzgün biterse sayfa hemen silinir, kimse beş saniyeyi beklemez.',
      'Süre yalnız bir aksilik olduğunda işe yarar. Emniyet kemeri gibi düşün.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 260, y: 130, boy: 440, ad: 'sayım', r: 'sari', gir: 4, deger: [['@0:üç', '3 sn']], not: 'işin süresi'},
      {t: 'kutu', x: 1220, y: 130, boy: 440, ad: 'SURE', r: 'mavi', gir: '@0:kilide', goster: '@0:kilide', deger: [['@0:beş', '5 sn']], not: '5000 milisaniye'},
      {t: 'buyuk', y: 840, yazi: 'Düzgün bitti: hemen açılır', punto: 100, r: 'yesil', an: '@1:hemen', son: '@2'}, {t: 'buyuk', y: 840, yazi: 'Yarıda kaldı: 5 saniyede açılır', punto: 100, r: 'mor', an: '@2:aksilik'},
    ]}},
    {ad: 'firin2', gosteri: true, adim: 3, kod: FIRIN2, ortam: {...SAAT3, seviye: 1}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Fırını da çevirelim. Soru artık saate bakıyor, deftere de bitiş saati yazılıyor.',
      ['Basıyorum, ekmek girdi. Şimdi bilerek yarıda kesiyorum. Fırın dolu diyor, ekmek de hiç çıkmayacak.', null, 0.2],
      ['Zamanı bir dakika ilerletiyorum. Basıyorum, fırın yeniden çalıştı. Kilidi hiç kimse açmadı, süresi doldu.', null, 0.2],
    ], i: [
      ['@0:soru', 'degistir', 6, 'defter.has("firin")', 'Date.now() < defter.getNumber("firin")'], ['@0:bitiş', 'degistir', 12, '1);', 'Date.now() + 4000);'],
      ['@1:basıyorum', 'panelbas', TIK], ['@1:yarıda', 'tikla', 'calistir'], ['@1:kesiyorum', 'duzen', 'oyun'], ['@1:fırın', 'fare', 'sohbet'], ['@2:zamanı', 'panelbas', 'ilerlet'], ['@2:basıyorum', 'panelbas', TIK], ['@2:fırın', 'fare', 'sohbet'], ['@2:kilidi', 'kutla', 'defter'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Bu kilit hâlâ eski usul, sayfa var mı diye bakıyor.',
      'Soran satır iki saati karşılaştırsın. Yazan satır da bir yerine bitiş saatini yazsın.',
    ], i: [['@0:sayfa', 'fare', '27:defter.has'], ['@1:soran', 'fare', '27:defter.has'], ['@1:soran', 'isaret', '27:defter.has("ders_bitis")'], ['@1:yazan', 'fare', '33:1)'], ['@1:yazan', 'isaret', '33:defter.setNumber("ders_bitis", 1);']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: COZ3, ortam: SAAT3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Sor, doluysa dön, kilitle, iş bitince aç.',
      'Dolu yazma, şu saate kadar dolu yaz.',
      'Süre işten biraz uzun olsun. Kısa olursa iş bitmeden kilit açılır.',
      'Kilit tek kişiyeyse oyuncunun defterine, herkeseyse sunucunun defterine yazılır.',
    ], perde: {gorsel: OZET([['Sor, dön, kilitle, bitince aç.', '@0:sor'], ['“Şu saate kadar dolu” yaz.', '@1'], ['Süre, işten biraz uzun olsun.', '@2'], ['Kişiye özel mi, herkese mi?', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık kimse üst üste basıp eşyalarını bozamaz, eline sağlık! Sıradaki derste parçacıkları yan yana dizip havaya şekiller çizeceğiz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni'},
      durum: [
        {hata: true, kod: '\\(\\s*ders_sayim', ad: 'tirnaksiz', yer: '~(ders_sayim', yazi: 'Sayfanın adı tırnak içinde olmalı: "ders_sayim"'},
        {kod: '!\\s*(defter|p\\.getStates\\(\\))\\s*\\.\\s*has', ad: 's1-ters', yer: '~.has('}, {kod: '\\.\\s*setNumber[\\s\\S]*\\.\\s*has\\s*\\(', ad: 's1-sira', yer: '~setNumber'}, {kod: 'Zaten[^\\n]*\\n\\s*\\}', ad: 's1-return', yer: '~Zaten'},
        {kod: '\\.\\s*has\\s*\\(\\s*"([^"]+)"[\\s\\S]*setNumber\\s*\\(\\s*"(?!\\1")', ad: 's1-ad', yer: '~setNumber'}, {kod: 'reset\\s*\\(\\s*"([^"]+)"[\\s\\S]*setNumber\\s*\\(\\s*"(?!\\1")', ad: 's1-resetad', yer: '~reset'},
        {kod: '\\.\\s*has\\s*\\(', yok: 'setNumber|\\.\\s*add\\s*\\(', ad: 's1-kilitsiz', yer: '~.has('}, {kod: 'setNumber', yok: '\\.\\s*has\\s*\\(|getNumber', ad: 's1-sormadan', yer: '~setNumber'},
        {kod: 'say\\(c, 3\\)\\s*;[\\s\\S]*reset|main[\\s\\S]*reset', ad: 's1-hemen', yer: '~reset'}, {kod: 'reset[^}]*if\\s*\\(\\s*kalan|\\}[^{}]*reset[^{}]*p\\.send\\("§e"|p\\.send\\("§e"[^}]*reset', ad: 's1-hertur', yer: '~reset'},
        {neden: 'reset gerekiyor', yok: 'reset', ad: 's1-acik'}, {neden: 'uyarı gelmedi', kod: '\\.\\s*has\\s*\\([\\s\\S]*setNumber', ad: 's1-yazi', yer: '~setNumber'}, {neden: 'Zamanlanmış işte', ad: 'icerde'},
      ],
    },
    2: {soru: ['s2-bastan', 's2-dogru', 's2-hata'], ipucu: ['s2-ipucu']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni'},
      durum: [
        {hata: null, kod: 'Date\\.now(?!\\s*\\()', ad: 's3-parantez', yer: '~Date.now', yazi: 'Date.now sonuna parantez ister: Date.now()'}, {hata: null, kod: '"\\s*Date\\.now', ad: 's3-tirnak', yer: '~"Date.now'}, {hata: true, kod: '\\(\\s*ders_bitis', ad: 'tirnaksiz', yer: '~(ders_bitis', yazi: 'Sayfanın adı tırnak içinde olmalı: "ders_bitis"'},
        {kod: '(getNumber|has|setNumber)\\s*\\(\\s*"(?!ders_bitis")', ad: 's3-ad', yer: '~defter.'}, {kod: 'SURE\\s*=\\s*\\d{1,3}\\b', ad: 's3-mili', yer: '~SURE ='}, {kod: 'SURE\\s*=\\s*[12]\\d{3}\\b', ad: 's3-kisa', yer: '~SURE ='},
        {kod: 'Date\\.now\\(\\)\\s*>|getNumber\\("ders_bitis"\\)\\s*<', ad: 's3-ters', yer: '~if (Date'}, {kod: 'Date\\.now\\(\\)\\s*-', ad: 's3-eksi', yer: '~Date.now() -'}, {kod: 'setNumber\\([^\\n]*Date\\.now\\(\\)\\s*\\)', ad: 's3-suresiz', yer: '~setNumber'}, {kod: 'setNumber\\(\\s*"ders_bitis"\\s*,\\s*(SURE|\\d{4,})\\s*\\)', ad: 's3-simdi', yer: '~setNumber'},
        {kod: 'defter\\.has[\\s\\S]*Date\\.now\\(\\)\\s*\\+', ad: 's3-sor', yer: '~defter.has', iyi: true}, {kod: 'getNumber[\\s\\S]*setNumber\\(\\s*"ders_bitis"\\s*,\\s*1\\s*\\)', ad: 's3-yaz', yer: '~setNumber', iyi: true}, {yok: 'main[\\s\\S]*setNumber', ad: 's3-silindi'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Sayım bitti, sayfa silindi, kapı yeniden boş.'], i: [['@0:sayfa', 'fare', '7:reset']]},
    'dokun-kapatan': {c: ['Orası kilidi soran ve kapatan yer. Biz açan satırı arıyoruz, sayımın bittiği bloğa bak.'], i: [['@0:sayımın', 'fare', '5:if']]},
    'dokun-uzak': {c: ['Orası değil. Kilit ne zaman açılmalı? Sayımın bittiği bloğa bak.'], i: [['@0:sayımın', 'fare', '5:if']]},
    // Birden çok görevde aynı olan yanlışlar
    'tirnaksiz': {c: ['Sayfanın adı bir yazıdır, tırnak içinde durmalı. Tırnaksız kalınca Mappet onu bir kutu sanıyor.'], i: YER},
    'icerde': {c: ['İlk tur çalıştı, sonra bekleyen iş hata verdi. Kırmızı yazıda hangi satır olduğu yazıyor.'], i: [['@0:kırmızı', 'fare', 'gorev']]},
    's1-dogru': {c: ['Art arda basıldı, yalnız bir kez saydı. Bitince de kapı yeniden açıldı!'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ayni': {c: ['Şu an her basış yeni bir sayım başlatıyor. Sayımı başlatan satırın üstüne kilidi kur.'], i: [['@0:sayımı', 'fare', '24:say(c, 3)'], ['@0:sayımı', 'isaret', '24:say(c, 3);']]},
    's1-ters': {c: ['Soru ters dönmüş, kapı boşken dolu diyor. Baştaki ünlemi sil.'], i: YER},
    's1-sira': {c: ['Yazıyı sormadan doluya çevirmişsin, bu yüzden ilk basış bile dolu görüyor. Soruyu üste al.'], i: YER},
    's1-return': {c: ['Uyarı geldi, ama script orada durmadı ve yeni sayımı da başlattı. Uyarının altına dönüşü yaz.'], i: YER},
    's1-ad': {c: ['Sorduğun sayfa ile yazdığın sayfanın adı farklı. İkisi harfi harfine aynı olmalı.'], i: YER},
    's1-resetad': {c: ['Sildiğin sayfa başka, kilitlediğin sayfa başka. Adları aynı yap.'], i: YER},
    's1-kilitsiz': {c: ['Soruyu sordun, ama yazıyı doluya çeviren yok. Sorudan sonra sayfaya bir yaz.'], i: YER},
    's1-sormadan': {c: ['Kilitliyorsun, ama kimse kapıya bakmıyor. En üste, sayfa var mı diye soran bir blok koy.'], i: YER},
    's1-hemen': {c: ['Kilidi sayım başlar başlamaz açıyorsun. Onu sayımın bittiği yere taşı.'], i: [['@0', 'isaret', '$yer'], ['@0:sayımın', 'fare', '5:if']]},
    's1-hertur': {c: ['Bu satır her sayıda çalışıyor, kilit ilk sayıda açılıyor. Onu yalnız sıfırda girilen bloğun içine al.'], i: YER},
    's1-acik': {c: ['Kilit kapandı, ama bir daha hiç açılmadı. Sayım bitince sayfayı sil.'], i: [['@0:sayım', 'fare', '5:if']]},
    's1-yazi': {c: ['Kilit çalışıyor gibi, yalnız uyarı yazısı farklı. Tırnağın içi görevdekiyle aynı olsun.'], i: [['@0:tırnağın', 'fare', 'gorev']]},
    's1-ipucu': {c: ['Fırının üstündeki soruyu hatırla. Sor, doluysa söyle ve dön, değilse sayfaya bir yaz.'], i: [['@0:sor', 'fare', '24:say(c, 3)'], ['@0:sor', 'isaret', '24:say(c, 3);']]},
    's1-ipucu2': {c: ['Kilidi açan satır sayımın bittiği bloğa gelir. Sayfayı silen emrin adı reset.'], i: [['@0:sayımın', 'fare', '5:if'], ['@0:sayfayı', 'fare', '7:p.send']]},
    's1-goster': {gosteri: true, kod: B1, ortam: SAAT, c: [
      ['Sayımı başlatmadan soruyorum. Sayfa varsa uyar ve dön.', null, 0.2], ['Yoksa kilitliyorum.', null, 0.2], ['Sayımın bittiği yerde de sayfayı siliyorum.', null, 0.2], ['Kod hazır, çalıştırıyorum. Bir kez sayıyor, sonra kapı yeniden açılıyor.', null, 0.2],
    ], i: [['@0:soruyorum', 'ekle', 23, '    if (defter.has("ders_sayim"))\n    {\n        p.send("§cZaten sayıyor.");\n        return;\n    }\n'], ['@1:kilitliyorum', 'ekle', 29, '    ' + CEVIR], ['@2:sayfayı', 'ekle', 6, '        ' + SIL], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:bir', 'fare', 'sohbet'], ['@3:kapı', 'fare', 'defter']]},
    's2-dogru': {c: ['Doğru! Defterdeki bir duruyor ve onu silecek kimse kalmadı. Kilit takıldı.']},
    's2-bastan': {c: ['Script yeniden yüklenir, ama defter silinmez. Defterde ne yazılı kaldı, bir düşün.']},
    's2-hata': {c: ['Keşke hata verse, hemen anlardık. Kod hatasız çalışır, yalnız kapı kapalı kalır. O zaman ne yazar?']},
    's2-ipucu': {c: ['Defterde ne kaldı, onu düşün. Sayfa varsa kodumuz ne yapıyordu?']},
    's3-dogru': {c: ['Artık sunucu çökse de kimse takılı kalmaz. Kilidin kendi son kullanma saati var!'], i: [['@0', 'kutla', 'defter']]},
    's3-ayni': {c: ['Yarıda kalan sayım bu kilidi hâlâ takıyor. Soran satırı da yazan satırı da saate çevir.'], i: [['@0:soran', 'fare', '27:defter.has'], ['@0:soran', 'isaret', '27:defter.has("ders_bitis")'], ['@0:yazan', 'fare', '33:1)']]},
    's3-sor': {c: ['Yazan satır tamam, defterde bitiş saati var. Şimdi soran satır da o saate baksın.'], i: YER},
    's3-yaz': {c: ['Soran satır tamam. Ama defterde hâlâ bir yazıyor, onun yerine bitiş saatini yaz.'], i: YER},
    's3-ters': {c: ['Karşılaştırma ters. Bitiş saatine daha varsa, yani şu an ondan küçükse kapalı olmalı.'], i: YER},
    's3-eksi': {c: ['Eksi yazınca bitiş saati geçmişte kalıyor. Süreyi şu anın üstüne ekle.'], i: YER},
    's3-suresiz': {c: ['Yalnız şu anı yazmışsın, kilit kapandığı an açılıyor. Üstüne süreyi de ekle.'], i: YER},
    's3-simdi': {c: ['Yalnız süreyi yazmışsın, bu bir saat değil. Başına şu anı ekle.'], i: YER},
    's3-parantez': {c: ['Şu anı veren emrin parantezi eksik. Parantez, şimdi söyle demektir.'], i: YER},
    's3-tirnak': {c: ['Tırnak içine alınca hesap değil yazı oldu. Tırnakları sil.'], i: YER},
    's3-ad': {c: ['Sayfanın adı değişmiş. Soran, yazan ve silen satır aynı sayfaya bakmalı.'], i: YER},
    's3-mili': {c: ['Bu süre milisaniye, bir saniye bin eder. Beş saniye için beş bin yaz.'], i: YER},
    's3-kisa': {c: ['Süre sayımdan kısa kalmış, kilit iş bitmeden açılıyor. Onu sayımdan biraz uzun tut.'], i: YER},
    's3-silindi': {c: ['Kilitleyen satır kaybolmuş. Sorudan sonra, deftere bitiş saatini yaz.'], i: [['@0:deftere', 'fare', '33:']]},
    's3-ipucu': {c: ['Soran satırda, sayfa var mı demek yerine, şu an defterdeki sayıdan küçük mü diye sor.'], i: [['@0:sayfa', 'fare', '27:defter.has'], ['@0:sayfa', 'isaret', '27:defter.has("ders_bitis")']]},
    's3-ipucu2': {c: ['Yazan satırda bir yerine, şu an artı süre gelecek. Süre kutusu en üstte hazır.'], i: [['@0:bir', 'fare', '33:1)'], ['@0:süre#2', 'fare', '1:SURE']]},
    's3-goster': {gosteri: true, kod: B3, ortam: SAAT3, c: [
      ['Soru artık iki saati karşılaştırıyor. Şu an, bitişten küçük mü?', null, 0.2], ['Bir yerine de şu an artı süre yazıyorum.', null, 0.2], ['Kod hazır, çalıştırıyorum. Defterde artık bir bitiş saati var.', null, 0.2],
    ], i: [['@0:soru', 'degistir', 27, HAS3, KARS], ['@1:yerine', 'degistir', 33, '1);', 'Date.now() + SURE);'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:defterde', 'fare', 'defter']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['tirnaksiz', C1([SIL], ...SORU('defter.has(ders_sayim)'), '', CEVIR, BASLA)], ['s1-ters', C1([SIL], ...SORU('!' + VAR), '', CEVIR, BASLA)], ['s1-sira', C1([SIL], CEVIR, '', ...SORU(VAR), '', BASLA)], ['s1-return', C1([SIL], ...SORU(VAR, ''), '', CEVIR, BASLA)],
      ['s1-ad', C1([SIL], ...SORU('defter.has("sayim")'), '', CEVIR, BASLA)], ['s1-resetad', C1(['p.getStates().reset("sayim");'], ...SORU(VAR), '', CEVIR, BASLA)], ['s1-kilitsiz', C1([SIL], ...SORU(VAR), '', BASLA)], ['s1-sormadan', C1([SIL], CEVIR, BASLA)], ['s1-hemen', C1([], ...SORU(VAR), '', CEVIR, BASLA, 'defter.reset("ders_sayim");')],
      ['s1-hertur', COZ1.filter((x) => !x.includes('reset')).flatMap((x) => (x.includes('"§e"') ? [x, '    ' + SIL] : [x]))], ['s1-acik', C1([], ...SORU(VAR), '', CEVIR, BASLA)], ['s1-yazi', COZ1.map((x) => x.replace('Zaten sayıyor.', 'Bekle.'))], ['taninmadi', COZ1.map((x) => x.replace('defter.has', 'deftr.has'))],
      ['s1-dogru', COZ1],
    ],
    2: [['s2-bastan', 0], ['s2-hata', 2], ['s2-dogru', 1]],
    3: [
      ['s3-ayni', B3], ['s3-sor', C3(HAS3, BITIS)], ['s3-yaz', C3(KARS, BIR3)], ['s3-ters', C3(KARS.replace('<', '>'), BITIS)], ['s3-eksi', C3(KARS, BITIS.replace('+', '-'))], ['s3-suresiz', C3(KARS, BITIS.replace(' + SURE', ''))], ['s3-simdi', C3(KARS, BITIS.replace('Date.now() + ', ''))],
      ['s3-parantez', C3(KARS.replace('now()', 'now'), BITIS)], ['s3-tirnak', C3(KARS, 'defter.setNumber("ders_bitis", "Date.now() + SURE");')], ['s3-ad', C3(KARS.replace('ders_bitis', 'ders_sayim'), BITIS)], ['s3-mili', C3(KARS, BITIS, 'var SURE = 5;')], ['s3-kisa', C3(KARS, BITIS, 'var SURE = 1000;')],
      ['s3-silindi', B3.filter((x) => !x.includes('setNumber')).map((x) => x.replace(HAS3, KARS))], ['harf', C3(KARS, BITIS).map((x) => x.replace('getNumber', 'getnumber'))], ['s3-dogru', COZ3],
    ],
  },
});
