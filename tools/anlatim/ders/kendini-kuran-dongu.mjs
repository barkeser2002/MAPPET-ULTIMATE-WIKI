// 33. ders: kendini ileriye kuran döngü ve durdurmak. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, UCLU, ders} from './sahne/arac.mjs';
/** Bir fonksiyonun satırları */
const F = (bas, ...ic) => [`function ${bas}`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'], MAIN = (...s) => F('main(c)', ...s);
/** Zamanlanmış iş: Z(20, 'say(c2, 1);') dört satırlık kalıbı verir */
const Z = (t, ...s) => [`c.scheduleScript(${t}, function (c2)`, '{', ...s.map((x) => (x ? '    ' + x : x)), '});'];
// 1. adım: geri sayım
const P = 'var p = c.getSubject();', KAPI = ['if (kalan === 0)', '{', '    p.sendTitle("§aBaşla!");', '    return;', '}'], YAZ = 'p.sendTitle("§e" + kalan);', SAY = 'say(c2, kalan - 1);';
const C1 = (...son) => [...F('say(c, kalan)', P, '', ...KAPI, '', YAZ, ...(son.length ? ['', ...son] : [])), '', ...MAIN('say(c, 3);')], B1 = C1(), COZ1 = C1(...Z(20, SAY));
// Gösteriler: susmayan bip ve inen köprü
const BIP = [...F('bip(c)', 'c.getSubject().send("§eBip!");'), '', ...MAIN('bip(c);')];
const KOPRU = [...F('indir(c, yuzde)', 'if (yuzde > 100) return;', '', 'c.getSubject().sendTitle("§eKöprü %" + yuzde);'), '', ...MAIN('indir(c, 0);')];
// 2. adım: 19 kuralı
const C2 = (dis, ic, sinir = 100) => [...F('say(c, saniye)', 'c.getSubject().sendActionBar("§e" + saniye + " saniye");', '', `if (saniye === ${sinir}) return;`, '', ...Z(ic, 'say(c2, saniye + 1);')), '', ...MAIN(...Z(dis, 'say(c2, 1);'))], B2 = C2(20, 20), COZ2 = C2(20, 19);
const OLC = [...F('olc(c, once, kac)', 'var simdi = c.getWorld().getTotalTime(),', '    fark = simdi - once;', '', 'c.getSubject().send("§e" + fark + " tick");', '', 'if (kac === 1) return;', '', ...Z(20, 'olc(c2, simdi, kac - 1);')), '', ...MAIN('var simdi = c.getWorld().getTotalTime();', '', ...Z(20, 'olc(c2, simdi, 3);'))];
// 3. adım: iyileşme
const BUL = 'var p = c.getServer().getPlayer(ad);', ARTIR = 'p.setHp(p.getHp() + 1);', YOK = 'if (!p) return;', DOLU = 'if (p.getHp() >= p.getMaxHp()) return;', N1 = '// oyuncu yoksa bitir', N2 = '// canı doluysa bitir';
const I3 = (...ic) => [...F('iyilestir(c, ad, kalan)', 'if (kalan <= 0) return;', '', ...ic, '', ...Z(19, 'iyilestir(c2, ad, kalan - 1);')), '', ...MAIN('var ad = String(c.getSubject().getName());', '', ...Z(20, 'iyilestir(c2, ad, 10);'))];
const C3 = (...ic) => I3(BUL, '', ...ic, '', ARTIR), B3 = C3(N1, N2), COZ3 = C3(YOK, DOLU), CAN = {can: 6, tetik: 'sagtik', elde: 'golden_apple', kontrol: ['can']};
const LOKMA = [...F('doyur(c, ad, kalan)', 'if (kalan <= 0) return;', '', BUL, '', 'p.setHunger(p.getHunger() + 2);', 'p.send("§7Bir lokma.");', '', ...Z(19, 'doyur(c2, ad, kalan - 1);')), '', ...MAIN('doyur(c, String(c.getSubject().getName()), 10);')], ACLIK = (n) => ({aclik: n, tetik: 'sagtik', elde: 'bread', kontrol: ['aclik']});
const YER = [['@0', 'isaret', '$yer']], YAKIN = {bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3};

export default ders({
  slug: 'kendini-kuran-dongu', no: 33, seviye: 'orta', baslik: 'Kendini kuran döngü',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kod: COZ1, duzen: 'oyun', on: 0.9, art: 0.5, c: [
      'Bu dersin sonunda, zamana yayılan bir iş kurabileceksin.',
      ['Çalıştır düğmesine basıyorum. Bak, sayılar birer saniye arayla geliyor, sonunda da başla yazıyor!', null, 0.2],
      'Bunu tek bir fonksiyon yapıyor. İşini bitirince kendini yeniden kuruyor.',
    ], i: [
      ['@0:zamana', 'duzen', 'esit'], ['@1:çalıştır', 'tikla', 'calistir'], ['@1:sayılar', 'fare', 'oyun'], ['@1:başla', 'kutla', 'oyun'],
      ['@2:tek', 'odak', [1]], ['@2:tek', 'fare', '1:say'], ['@2:kendini', 'odak', [13, 14, 15, 16]], ['@2:kendini', 'fare', '13:c.scheduleScript'],
    ]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: COZ3, ortam: CAN, duzen: 'oyun', art: 0.8, c: [
      'Bu da onun işe yarayan hali. Altın elmaya sağ tıklıyorum, kalplere bak. Saniyede bir doluyor, süre bitince de kendisi duruyor.',
    ], i: [['@0:işe', 'duzen', 'esit'], ['@0:sağ', 'tikla', 'calistir'], ['@0:kalplere', 'fare', 'hotbar'], ['@0:doluyor', 'kutla', 'hotbar']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Bildiğin döngü göz açıp kapayana kadar biter. Bugünkü döngünün her turu bir saniye sürecek.',
      'Dört şey göreceğiz. İşi zamana yaymak, döngüyü durdurmak, on dokuz kuralı ve sağlam bir iyileşme.',
    ], perde: {gorsel: GIRIS(33, 'Orta', 'Kendini kuran döngü', [['İşi zamana yaymak', '@1:işi'], ['Döngüyü durdurmak', '@1:döngüyü'], ['19 kuralı', '@1:on'], ['Sağlam bir iyileşme', '@1:sağlam']])}},
    {ad: 'fark', kisim: 'anlat', bolum: 'Zamana yayılan tekrar', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.5, art: 1.2, c: [
      'İkisi de beşten geriye sayıyor. Soldaki bildiğin for döngüsü, beş sayıyı aynı anda döküyor.',
      'Sağdaki her saniye yalnız bir sayı söylüyor. Bizim istediğimiz bu.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 110, y: 110, w: 820, h: 640, ad: 'for döngüsü', olcek: 1.4, ...YAKIN, sohbet: [5, 4, 3, 2, 1].map((n) => ['@0:beş', `§e${n}`])},
      {t: 'oyun', x: 990, y: 110, w: 820, h: 640, ad: 'Kendini kuran döngü', goster: '@0:geriye', olcek: 1.4, ...YAKIN, sohbet: [5, 4, 3, 2, 1].map((n, i) => [`@1+${i * 30}`, `§a${n}`])},
      {t: 'buyuk', x: 110, w: 820, y: 790, yazi: 'Hepsi aynı anda', punto: 84, r: 'pembe', an: '@0:aynı'}, {t: 'buyuk', x: 990, w: 820, y: 790, yazi: 'Saniyede bir tane', punto: 84, r: 'yesil', an: '@1:yalnız'},
    ]}},
    {ad: 'saat', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', art: 0.8, c: [
      'Bir çalar saat düşün. Sabah çalar, sonra kendini yarın sabaha kurar.',
      'Fonksiyonumuz da aynısını yapacak. İşini yapar, sonra kendini bir saniye sonrasına kurar.',
      'Zamanı gelince sunucu onu yeniden çağırır, o da işini yapıp kendini yine kurar.',
    ], perde: {gorsel: [
      {t: 'buyuk', x: 60, w: 860, y: 230, yazi: '07:00', punto: 250, r: 'sari', an: 0, alt: 'Sıradaki: yarın 07:00', altAn: '@0:kendini'},
      {t: 'kagit', x: 1010, y: 190, w: 800, baslik: 'adim', gir: '@1', goster: '@1', isler: [['İşini yap', '@1:işini'], ['Kendini sonraya kur', '@1:kendini']], okuma: [[1, '@2:zamanı'], [2, '@2:çağırır'], [1, '@2:işini'], [2, '@2:yine']]},
      {t: 'buyuk', x: 1010, w: 800, y: 660, yazi: '1 saniye sonra yine', punto: 76, r: 'yesil', an: '@2:zamanı'},
    ]}},
    {ad: 'bip', kisim: 'anlat', bolum: 'Kendini kur', gosteri: true, adim: 1, kod: BIP, duzen: 'esit', on: 0.5, art: 1.4, c: [
      'Burada küçük bir iş var. Çalıştırıyorum, bir kez bip deyip susuyor.',
      ['Altına tek satır ekliyorum. Yirmi tick sonra, yine ben.', 'Altına tek satır ekliyorum. Yirmi tik sonra, yine ben.', 0.2],
      ['Adının sonuna parantez koymadım. Çünkü şimdi çağırmıyorum, zamanlayıcıya veriyorum.', null, 0.2],
      ['Kod hazır, çalıştırıyorum. Bir bip, bir bip daha. Güzel, ama bunu kim susturacak?', null, 0.2],
    ], i: [
      ['@0:küçük', 'fare', '1:bip'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:bip', 'fare', 'sohbet'], ['@1:tek', 'ekle', 3, '\n    c.scheduleScript(20, bip);'],
      ['@2:adının', 'fare', '5:bip'], ['@2:adının', 'etiket', '5:bip', 'parantez yok', 'turuncu', '@3'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:bir', 'fare', 'sohbet'],
    ]},
    {ad: 'dur', kisim: 'anlat', bolum: 'Durduran kapı', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Nerede duracağını söylemezsen sonsuza kadar döner. O yüzden en üste bir çıkış kapısı koyarız.',
      'Her tur bu soruyla başlar. Bitmediyse işini yapar ve kendini bir eksiğiyle kurar.',
      'İki, bir, sıfır. Sıfıra gelince kapıdan çıkar ve kendini bir daha kurmaz.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 130, y: 170, w: 800, baslik: 'say', gir: 4, isler: [['Kalan 0 mı? Dur.', '@0:sonsuza'], ['Sayıyı göster', '@1:işini'], ['Bir eksiğiyle kur', '@1:kendini']], okuma: [[1, '@1'], [2, '@1:işini'], [3, '@1:kendini'], [1, '@2:sıfıra']]},
      {t: 'kutu', x: 1230, y: 130, boy: 400, ad: 'kalan', gir: 4, deger: [[-20, '3'], ['@2:iki', '2'], ['@2:bir', '1'], ['@2:sıfır', '0']]},
      {t: 'buyuk', x: 100, w: 1720, y: 790, yazi: 'Kapı hep en üstte', punto: 120, r: 'yesil', an: '@2:kapıdan'},
    ]}},
    {ad: 'kopru', kisim: 'anlat', bolum: 'Bilgiyi taşı', gosteri: true, adim: 1, kod: KOPRU, ortam: {seviye: 1}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Bir köprü indirelim. Yüzde kaç indiği parantezde geliyor, yüzü geçince de iş bitiyor.',
      ['Sonraki tura yeni sayıyı da vermem gerek. Bu yüzden küçük bir fonksiyon açıyorum, o bizimkini yirmi beş fazlasıyla çağırıyor.', null, 0.2],
      ['Kod hazır, çalıştırıyorum. Yirmi beş, elli, yetmiş beş, yüz. Köprü indi ve döngü sustu.', null, 0.2],
    ], i: [
      ['@0:yüzde', 'fare', '1:yuzde'], ['@0:yüzde', 'etiket', '1:yuzde', 'kaç indi?', 'mavi', '@0:yüzü'], ['@0:yüzü', 'odak', [3]], ['@0:yüzü', 'fare', '3:yuzde > 100'], ['@1', 'odak', null], ['@1:küçük', 'ekle', 5, '\n    c.scheduleScript(20, function (c2)\n    {\n        indir(c2, yuzde + 25);\n    });'],
      ['@1:yirmi', 'fare', '9:yuzde + 25'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:yirmi', 'fare', 'oyun'], ['@2:indi', 'kutla', 'oyun'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu geri sayım yalnız üç diyor. İki, bir ve başla da gelsin.',
      'Çıkış kapısı hazır. Sen sayıyı gösteren satırın altında, fonksiyonu bir eksiğiyle yeniden kur.',
    ], i: [['@0:geri', 'fare', '1:say'], ['@1:çıkış', 'fare', '5:if'], ['@1:sayıyı', 'fare', '11:p.sendTitle'], ['@1:sayıyı', 'isaret', '11:p.sendTitle("§e" + kalan);']]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 1, kod: COZ1, duzen: 'kod', c: ['Küçük bir deneme. Bu döngüyü hangi satır durduruyor? Üstüne dokun.'],
      dokun: {dogru: ['8:return;', '5:if (kalan === 0)'], yakin: ['13:c.scheduleScript(20, function (c2)', '15:say(c2, kalan - 1);'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-kuran', baska: 'dokun-uzak'}}},
    {ad: 'gec', bolum: 'On dokuz kuralı', gosteri: true, adim: 2, kod: B2, duzen: 'tahta', on: 0.6, art: 1, c: [
      ['Mappet’in az bilinen bir huyu var. Bekleyen bir işin içinden yeni bir iş kurarsan, bir tick geç gelir.', 'Mappet’in az bilinen bir huyu var. Bekleyen bir işin içinden yeni bir iş kurarsan, bir tik geç gelir.'],
      'Sen yirmi yazarsın, o yirmi bir bekler.',
      'Kısa sayımda fark etmezsin. Ama yüz saniyede sayacın beş saniye geri kalır.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 210, y: 130, w: 1500, punto: 72, gir: 4, gizle: '@2-8', parcalar: [['c2.'], ['scheduleScript', 'içeriden kurunca', '@0:içinden', 'mavi'], ['('], ['20', '1 tick geç', '@0:geç', 'pembe', 'ust'], [', adim);']]},
      {t: 'kutu', x: 420, y: 440, boy: 340, ad: 'yazdığın', gir: '@1', goster: '@1', gizle: '@2-8', deger: [['@1:yirmi', '20']]}, {t: 'buyuk', x: 760, w: 400, y: 570, yazi: '+1', punto: 170, r: 'pembe', an: '@1:yirmi#2', son: '@2-8'},
      {t: 'kutu', x: 1160, y: 440, boy: 340, ad: 'bekleyen', r: 'pembe', gir: '@1:o', goster: '@1:o', gizle: '@2-8', deger: [['@1:bir', '21']]},
      {t: 'oyun', x: 110, y: 130, w: 820, h: 640, ad: 'Gerçek süre', goster: '@2', ...YAKIN, sohbet: [['@2:kısa', '§e3 saniye']], baslik: ['@2:yüz', '§a100 saniye']},
      {t: 'oyun', x: 990, y: 130, w: 820, h: 640, ad: 'Senin sayacın', goster: '@2', ...YAKIN, sohbet: [['@2:kısa', '§e3 saniye']], baslik: ['@2:sayacın', '§e95 saniye']},
      {t: 'buyuk', y: 810, yazi: '5 saniye geride', punto: 110, r: 'pembe', an: '@2:beş'},
    ]}},
    {ad: 'olc', gosteri: true, adim: 2, kod: OLC, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Bana inanma, ölçelim. Bu kod, iki tur arasında kaç tick geçtiğini yazıyor.', 'Bana inanma, ölçelim. Bu kod, iki tur arasında kaç tik geçtiğini yazıyor.'],
      ['Şimdi bunu çalıştırıyorum. İlkini dışarıdan kurduk, yirmi. Sonrakiler içeriden kuruldu, yirmi bir.', null, 0.2],
      ['İçeridekini on dokuz yapıp yeniden deniyorum.', null, 0.3],
      ['Şimdi hepsi yirmi. Kural bu, dışarıdan yirmi, içeriden on dokuz.', null, 0.2],
    ], i: [
      ['@0:kaç', 'fare', '4:simdi - once'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:dışarıdan', 'fare', '20:c.scheduleScript'], ['@1:yirmi', 'fare', 'sohbet'], ['@1:içeriden', 'fare', '10:c.scheduleScript'],
      ['@2:on', 'degistir', 10, '20', '19'], ['@2:yeniden', 'tikla', 'calistir'], ['@3:hepsi', 'fare', 'sohbet'], ['@3:dışarıdan', 'etiket', '20:20', 'dışarıdan 20', 'mavi', '@son'], ['@3:içeriden', 'etiket', '10:19', 'içeriden 19', 'yesil', '@son'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Bu sayaç yüz saniyede beş saniye geri kalıyor, onu düzelt.',
      'İki yerde yirmi yazıyor. Hangisi içeriden kuruluyor, iyi bak.',
    ], i: [['@0:sayaç', 'fare', '1:say'], ['@1:iki', 'fare', '15:20'], ['@1:hangisi', 'fare', '7:20']]},
    {ad: 'uc', bolum: 'Üç çıkış kapısı', gosteri: true, adim: 3, kod: B3, ortam: CAN, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Döngüyü başlatmak kolay, durdurmak ustalık ister. Her döngüde kendine üç soru sor.',
      'İş bitti mi? Artık gereksiz mi? Yoksa oyuncu çoktan gitti mi?',
      'Biri bile evetse, kendini bir daha kurmasın.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 90, w: 560, h: 560, olcek: 0.94, ad: 'Süre', ...YAKIN, sohbet: [[0, '§e3 saniye kaldı'], ['@0:durdurmak', '§e2 saniye kaldı'], ['@0:üç', '§e1 saniye kaldı']], baslik: ['@1:bitti', '§aSüre doldu']},
      {t: 'oyun', x: 680, y: 90, w: 560, h: 560, olcek: 0.94, ad: 'Can', goster: '@0:kolay', ...YAKIN, sohbet: [['@1:artık', '§a+1 can'], ['@1:gereksiz', '§a+1 can'], ['@1:gereksiz+12', '§a+1 can']]},
      {t: 'oyun', x: 1270, y: 90, w: 560, h: 560, olcek: 0.94, ad: 'Oyuncu', goster: '@0:durdurmak', bak: [[0, 0.5, 3.4, 0, 5]], canlilar: [{tur: 'player', ad: 'Ada', x: 0.6, z: 7, yon: 180, bit: '@1:gitti', salla: ['@1:oyuncu']}, ...KOY3.slice(1)], sohbet: [['@1:gitti', '§eAda oyundan ayrıldı']]},
      {t: 'buyuk', x: 90, w: 560, y: 680, yazi: 'Bitti mi?', punto: 68, an: '@1:iş'}, {t: 'buyuk', x: 680, w: 560, y: 680, yazi: 'Gereksiz mi?', punto: 68, an: '@1:artık'}, {t: 'buyuk', x: 1270, w: 560, y: 680, yazi: 'Gitti mi?', punto: 68, an: '@1:yoksa'},
      {t: 'buyuk', y: 830, yazi: 'Biri evetse dur', punto: 130, r: 'yesil', an: '@2'},
    ]}},
    {ad: 'lokma', gosteri: true, adim: 3, kod: LOKMA, ortam: ACLIK(14), duzen: 'esit', on: 0.5, art: 1.6, c: [
      'Bu döngü oyuncuyu saniyede bir lokma doyuruyor. Elimdeki ekmeğe sağ tıklıyorum.',
      ['Karnım üçüncü lokmada doldu. Ama lokmalar hâlâ geliyor, döngü boşuna dönüyor.', null, 0.3],
    ], i: [['@0:lokma', 'fare', '8:Bir lokma'], ['@0:sağ', 'tikla', 'calistir'], ['@1:karnım', 'fare', 'hotbar'], ['@1:ama', 'fare', 'sohbet']]},
    {ad: 'lokma2', gosteri: true, adim: 3, kod: LOKMA, ortam: ACLIK(16), duzen: 'esit', art: 0.8, c: [
      'Oyuncuyu bulduğumuz satırın altına bir kapı koyuyorum. Karnı doluysa, bitir.',
      ['Yeniden acıktım, sağ tıklıyorum. İki lokma, karnım doldu ve döngü sustu.', null, 0.2],
    ], i: [['@0:bulduğumuz', 'fare', '5:var p'], ['@0:kapı', 'ekle', 5, '    if (p.getHunger() >= 20) return;'], ['@1:sağ', 'tikla', 'calistir'], ['@1:karnım', 'fare', 'hotbar'], ['@1:döngü', 'kutla', 'sohbet']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Bu döngü on saniye boyunca saniyede bir can veriyor. Süre kapısı hazır, iki kapı eksik.',
      'Oyuncu yoksa bitsin, canı doluysa bitsin. Sıraları da önemli, olmayan oyuncunun canına bakılmaz.',
    ], i: [['@0:can', 'fare', '10:p.setHp'], ['@0:süre', 'fare', '3:if'], ['@1:oyuncu', 'fare', '7:// oyuncu'], ['@1:oyuncu', 'isaret', '7:// oyuncu yoksa bitir'], ['@1:canı', 'fare', '8:// canı'], ['@1:canı', 'isaret', '8:// canı doluysa bitir']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: COZ3, ortam: CAN, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. İşini yap, sonra kendini kur.',
      'Çıkış kapısı hep en üstte durur.',
      'Dışarıdan yirmi, içeriden on dokuz.',
      'Bitti mi, gereksiz mi, oyuncu gitti mi? Üçünü de sor.',
    ], perde: {gorsel: OZET([['İşini yap, sonra kendini kur.', '@0:işini'], ['Çıkış kapısı en üstte.', '@1'], ['1 saniye: dışarıdan 20, içeriden 19.', '@2'], ['Bitti mi? Gereksiz mi? Gitti mi?', '@3:bitti']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık zamana yayılan işler kurabiliyorsun, eline sağlık! Peki biri o elmaya art arda beş kez basarsa? Sıradaki derste buna karşı bir kilit yapacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni'},
      durum: [
        {hata: true, kod: 'scheduleScript\\s*\\(\\s*\\w+\\s*,\\s*say\\s*\\(', ad: 's1-parantez', yer: '~scheduleScript', yazi: 'say(...) hemen çalışır. Onu function (c2) { ... } içine al.'}, {hata: true, kod: 'scheduleScript', yok: '\\}\\s*\\)', ad: 'kapanis', yer: '~scheduleScript', yazi: 'Kurduğun işin sonu şöyle kapanır: });'}, {hata: true, kod: 'scheduleScript\\s*\\(\\s*\\w+\\s+function', ad: 'virgul', yer: '~scheduleScript'},
        {kod: 'kalan\\s*={2,3}\\s*0\\s*\\)\\s*\\{[^}]*scheduleScript', ad: 's1-iceride', yer: '~scheduleScript'}, {yok: 'scheduleScript', kod: 'say\\s*\\(\\s*c\\s*,\\s*(--\\s*)?kalan[\\s\\S]*say\\s*\\(\\s*c\\s*,\\s*(--\\s*)?kalan', ad: 's1-birden', yer: '~say(c, kalan -'},
        {kod: 'scheduleScript\\s*\\(\\s*\\w+\\s*,\\s*say\\s*\\)', ad: 's1-bilgisiz', yer: '~scheduleScript'}, {kod: 'function\\s*\\(\\s*\\)[\\s\\S]*c2', ad: 's1-c2', yer: '~function ()'},
        {kod: 'say\\s*\\(\\s*c2?\\s*,\\s*kalan\\s*(--)?\\s*\\)\\s*;', ad: 's1-eksi', yer: '~say(c2'}, {kod: 'kalan\\s*\\+\\s*1', ad: 's1-arti', yer: '~kalan +'}, {neden: 'toplam 4 olmalı', kod: 'scheduleScript', yok: 'kalan\\s*(={2,3}|<=?)\\s*[01]', ad: 's1-kapisiz'},
        {kod: 'scheduleScript\\s*\\(\\s*\\d{4,}\\s*,', ad: 'mili', yer: '~scheduleScript'}, {kod: 'scheduleScript\\s*\\(\\s*\\d+\\s*,', neden: 'başlık çık', ad: 's1-sayi', yer: '~scheduleScript'}, {neden: 'Zamanlanmış işte', ad: 'icerde'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', baska: false, tani: {degismedi: 's2-ayni'},
      durum: [
        {yok: 'say\\s*\\(\\s*c2\\s*,\\s*saniye', ad: 's2-silindi'}, {kod: 'saniye\\s*={2,3}\\s*(?!100\\b)\\d+', ad: 's2-sinir', yer: '~saniye ==='},
        {kod: 'say\\(c, saniye\\)[\\s\\S]*scheduleScript\\s*\\(\\s*20\\s*,[\\s\\S]*main[\\s\\S]*scheduleScript\\s*\\(\\s*(?!20\\b)\\d+', ad: 's2-dis'}, {kod: 'say\\(c, saniye\\)[\\s\\S]*scheduleScript\\s*\\(\\s*(2[1-9]|[3-9]\\d|\\d{3,})\\s*,[\\s\\S]*main', ad: 's2-arti', yer: '~scheduleScript'},
        {neden: 'İlk saniye erken|ilk saniye yazmadı', ad: 's2-ikisi'}, {kod: 'c2\\s*,\\s*saniye\\s*\\+(?!\\s*1\\s*\\))', ad: 's2-adim', yer: '~saniye +'}, {neden: 'Zamanlanmış işte', ad: 'icerde'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni'},
      durum: [
        {yok: 'setHp', ad: 's3-silindi'}, {kod: 'if\\s*\\(\\s*!\\s*p\\s*\\)[\\s\\S]*var\\s+p\\b', ad: 's3-erken', yer: '~if (!p'}, {kod: 'setHp[\\s\\S]*if\\s*\\(\\s*!\\s*p\\s*\\)', ad: 's3-gec', yer: '~if (!p'}, {kod: 'if\\s*\\(\\s*p\\s*\\)\\s*\\{?\\s*return', ad: 's3-ters', yer: '~if (p'},
        {kod: 'getHp\\(\\)\\s*>=?[^\\n]*\\n[\\s\\S]*if\\s*\\(\\s*!\\s*p\\s*\\)', ad: 's3-sira', yer: '~getMaxHp'}, {kod: 'getMaxHp(?!\\s*\\()', ad: 's3-parantez', yer: '~getMaxHp'}, {kod: 'getHp\\(\\)\\s*<=?\\s*p\\s*\\.\\s*getMaxHp', yok: 'getHp\\(\\)\\s*<=?\\s*p\\s*\\.\\s*getMaxHp\\(\\)\\s*\\)\\s*\\{?\\s*(p|c)\\b', ad: 's3-kucuk', yer: '~getMaxHp'},
        {kod: 'getHp\\(\\)\\s*>\\s*p\\s*\\.\\s*getMaxHp', ad: 's3-buyuk', yer: '~getMaxHp'}, {kod: 'if\\s*\\(\\s*!\\s*p\\s*\\)\\s*(;|\\{\\s*\\})|getMaxHp\\(\\)\\s*\\)\\s*(;|\\{\\s*\\})', ad: 's3-durmuyor', yer: '~if (!p'}, {neden: 'saniye sonra', kod: 'getHp\\(\\)\\s*>=?\\s*\\d+', ad: 's3-on', yer: '~getHp() >'},
        {kod: 'if\\s*\\(\\s*!\\s*p\\s*\\)', yok: 'getHp\\(\\)\\s*[<>=]', neden: 'Can 20 olduğu', ad: 's3-can', iyi: true}, {kod: 'getHp\\(\\)\\s*[<>=]', yok: '!\\s*p\\s*\\)|null', ad: 's3-oyuncu', iyi: true}, {neden: 'Zamanlanmış işte', kod: 'getPlayer\\(ad\\)[\\s\\S]*\\bif\\b', ad: 'icerde'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Sıfıra gelince burada çıkıyor ve kendini kuran satıra hiç inmiyor.'], i: [['@0:kendini', 'fare', '13:c.scheduleScript']]},
    'dokun-kuran': {c: ['Orası tam tersi, döngüyü sürdüren yer. Biz çıkış kapısını arıyoruz, yukarı bak.'], i: [['@0:yukarı', 'fare', '5:if']]},
    'dokun-uzak': {c: ['Orası değil. Yukarıda, kalan sayıyı soran bloğa bak.'], i: [['@0:kalan', 'fare', '5:if']]},
    // Birden çok görevde aynı olan yanlışlar
    'kapanis': {c: ['Kurduğun iş açılmış ama kapanmamış. Süslü parantezin yanına normal parantezi ve noktalı virgülü koy.'], i: YER},
    'virgul': {c: ['Sayı ile yapılacak iş arasında bir virgül eksik.'], i: YER},
    'mili': {c: [['Bu sayı milisaniye olurdu. Burada tick sayıyoruz, bir saniye yirmi tick eder.', 'Bu sayı milisaniye olurdu. Burada tik sayıyoruz, bir saniye yirmi tik eder.']], i: YER},
    'icerde': {c: ['İlk tur çalıştı, sonra kurduğun iş hata verdi. Kırmızı yazıda hangi satır olduğu yazıyor.'], i: [['@0:kırmızı', 'fare', 'gorev']]},
    's1-dogru': {c: ['Üç, iki, bir, başla! Tek fonksiyon kendini dört kez çağırdı ve doğru yerde durdu.'], i: [['@0', 'kutla', 'oyun']]},
    's1-ayni': {c: ['Hâlâ yalnız üç çıkıyor, çünkü sonrasını kuran yok. Sayıyı gösteren satırın altına kendini kuran işi yaz.'], i: [['@0:sayıyı', 'fare', '11:p.sendTitle'], ['@0:sayıyı', 'isaret', '11:p.sendTitle("§e" + kalan);']]},
    's1-parantez': {c: ['Fonksiyonu orada hemen çağırmışsın, zamanlayıcıya verecek bir şey kalmamış. Çağrıyı küçük bir fonksiyonun içine al.'], i: YER},
    's1-iceride': {c: ['Kurma satırı çıkış kapısının içinde kalmış, oraya yalnız sıfırda girilir. Onu bloğun dışına, en alta taşı.'], i: YER},
    's1-birden': {c: ['Sayılar geldi, ama hepsi aynı anda. Çağrıyı bir saniye sonraya bırakman gerek.'], i: YER},
    's1-bilgisiz': {c: ['Kendini kurdu, ama kaç kaldığını söylemedi. Küçük bir fonksiyon aç, içinde bir eksiğiyle çağır.'], i: YER},
    's1-c2': {c: [['Küçük fonksiyonun parantezi boş kalmış, c2 tanınmıyor. Adını o parantezin içine yaz.', 'Küçük fonksiyonun parantezi boş kalmış, ce iki tanınmıyor. Adını o parantezin içine yaz.']], i: YER},
    's1-eksi': {c: ['Hep aynı sayıyı veriyorsun, üçten aşağı inmiyor. Kalanın bir eksiğini ver.'], i: YER},
    's1-arti': {c: ['Sayı büyüyor, sıfıra hiç varamaz. Artı yerine eksi yaz.'], i: YER},
    's1-kapisiz': {c: ['Sayım sıfırın altına iniyor, çünkü çıkış kapısı silinmiş. Başa al düğmesi onu geri getirir.'], i: [['@0:başa', 'fare', 'basaal']]},
    's1-sayi': {c: [['Döngü kuruldu, yalnız süresi tutmadı. Bir saniye kaç tick eder?', 'Döngü kuruldu, yalnız süresi tutmadı. Bir saniye kaç tik eder?']], i: YER},
    's1-ipucu': {c: ['Köprüyü indiren kalıbın aynısı. Sayıyı gösterdikten sonra, fonksiyonun en altına gelecek.'], i: [['@0:sayıyı', 'fare', '11:p.sendTitle'], ['@0:en', 'fare', '12:}']]},
    's1-ipucu2': {c: ['Kurduğun işin içinde fonksiyonu yeniden çağır, ama kalanın bir eksiğiyle.'], i: [['@0:fonksiyonu', 'fare', '1:say'], ['@0:kalanın', 'fare', '1:kalan']]},
    's1-goster': {gosteri: true, kod: B1, c: [
      ['Sayıyı gösteren satırın altına, bir saniye sonrası için bir iş kuruyorum.', null, 0.2], ['İçinde aynı fonksiyonu, kalanın bir eksiğiyle çağırıyorum. Sonra kapatıyorum.', null, 0.2], ['Kod hazır, çalıştırıyorum. Üç, iki, bir ve başla.', null, 0.2],
    ], i: [['@0:sayıyı', 'fare', '11:p.sendTitle'], ['@0:iş', 'ekle', 11, '\n    c.scheduleScript(20, function (c2)\n    {'], ['@1:aynı', 'ekle', 14, '        ' + SAY], ['@1:kapatıyorum', 'ekle', 15, '    });'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:üç', 'fare', 'oyun']]},
    's2-dogru': {c: ['Tek rakam değişti, sayaç artık yüz saniyede tam yüz diyor.'], i: [['@0', 'kutla', 'hotbar']]},
    's2-ayni': {c: ['Sayaç hâlâ geri kalıyor. Sayan fonksiyonun içindeki yirmiyi değiştir.'], i: [['@0:sayan', 'fare', '1:say'], ['@0:içindeki', 'fare', '7:20'], ['@0:içindeki', 'isaret', '7:20']]},
    's2-dis': {c: ['Bu yirmi dışarıdaydı, o doğruydu. Onu geri yaz, sayan fonksiyonun içindekini değiştir.'], i: [['@0:dışarıdaydı', 'fare', '15:'], ['@0:sayan', 'fare', '7:20'], ['@0:sayan', 'isaret', '7:20']]},
    's2-arti': {c: ['Ters yöne gittin, sayaç daha da yavaşladı. Gecikme bir fazla, öyleyse bir eksik yaz.'], i: YER},
    's2-ikisi': {c: ['İçerisi tamam. Dışarıdaki ilk kuruluş gecikmez, o yirmi olarak kalsın.'], i: [['@0:dışarıdaki', 'fare', '15:'], ['@0:dışarıdaki', 'isaret', '15:c.scheduleScript']]},
    's2-sinir': {c: ['Yüz, sayacın durduğu yer. Onu eski haline getir, sorun sürede.'], i: [['@0', 'isaret', '$yer'], ['@0:sürede', 'fare', '7:20']]},
    's2-silindi': {c: ['Kendini yeniden kuran satırlar kaybolmuş. Başa al düğmesine bas, yalnız sayıyı değiştir.'], i: [['@0:başa', 'fare', 'basaal']]},
    's2-adim': {c: ['Saniyeler birer birer artsın, orayı eski haline getir. Değişecek olan, aradaki süre.'], i: [['@0', 'isaret', '$yer'], ['@0:aradaki', 'fare', '7:20']]},
    's2-ipucu': {c: ['Sayan fonksiyon, bekleyen bir işin içinden çalışıyor. Yani onun kurduğu iş bir geç gelir.'], i: [['@0:sayan', 'fare', '1:say'], ['@0:kurduğu', 'fare', '7:c.scheduleScript'], ['@0:kurduğu', 'isaret', '7:c.scheduleScript(20, function (c2)']]},
    's2-ipucu2': {c: ['Bir geç geleceğini biliyorsan, bir eksik yaz. Yirminin bir eksiği.'], i: [['@0:yirminin', 'fare', '7:20'], ['@0:yirminin', 'isaret', '7:20']]},
    's2-goster': {gosteri: true, kod: B2, c: [
      ['Aşağıdaki yirmi dışarıdan kuruluyor, ona dokunmuyorum.', null, 0.1], ['İçeridekini on dokuz yapıyorum.', null, 0.2], ['Kod hazır, çalıştırıyorum. Artık her saniye tam bir saniye.', null, 0.2],
    ], i: [['@0:aşağıdaki', 'fare', '15:20'], ['@1:on', 'degistir', 7, '20', '19'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:artık', 'fare', 'hotbar']]},
    's3-dogru': {c: ['Üç kapı da yerinde! Süre bitti, can doldu ya da oyuncu gitti, döngü her durumda susuyor.'], i: [['@0', 'kutla', 'hotbar']]},
    's3-ayni': {c: ['Canın doluyor, ama döngü durmayı bilmiyor. İki notun yerine birer kapı yaz.'], i: [['@0:canın', 'fare', 'hotbar'], ['@0:iki', 'fare', '7:// oyuncu'], ['@0:iki', 'isaret', '7:// oyuncu yoksa bitir']]},
    's3-can': {c: ['Oyuncu kapısı tamam. Sırada can kapısı var, can en yüksek değerine geldiyse bitir.'], i: [['@0:sırada', 'fare', '8:']]},
    's3-oyuncu': {c: ['Can kapısı tamam. Şimdi onun üstüne oyuncu kapısını koy, kutu boşsa bitir.'], i: [['@0:üstüne', 'fare', '7:']]},
    's3-sira': {c: ['İki kapı da var, sıraları ters. Oyuncu yoksa canına bakılamaz, onu üste al.'], i: YER},
    's3-erken': {c: ['Kapı, oyuncuyu aramadan bakıyor. Kutu hep boş olduğu için hemen çıkıyor. Onu arama satırının altına al.'], i: YER},
    's3-gec': {c: ['Kapı geç kalmış, can ondan yukarıda veriliyor. Onu can veren satırın üstüne taşı.'], i: YER},
    's3-ters': {c: ['Bu kapı ters çalışıyor, oyuncu buradayken çıkıyor. Kutunun adının önüne ünlem koy.'], i: YER},
    's3-kucuk': {c: ['Bu kapı can azken kapanıyor, tam ihtiyaç varken. İşareti ters çevir.'], i: YER},
    's3-buyuk': {c: ['Can en yüksek değerini hiç geçemez, o yüzden bu kapı açılmıyor. Eşitliği de ekle.'], i: YER},
    's3-parantez': {c: ['En yüksek canı soran emrin parantezi eksik. Onsuz cevap gelmiyor.'], i: YER},
    's3-durmuyor': {c: ['Soruyu sormuşsun, ama ardından bitirmemişsin. Evetse orada çıksın.'], i: YER},
    's3-on': {c: ['Döngü erken durdu. Sayıyı elle yazma, oyuncunun en yüksek canını kendisine sor.'], i: YER},
    's3-silindi': {c: ['Can veren satır kaybolmuş. Başa al düğmesi onu geri getirir, kapıları üstüne yaz.'], i: [['@0:başa', 'fare', 'basaal']]},
    's3-ipucu': {c: ['Oyuncu bulunamazsa kutu boş kalır. İlk kapı, kutu boşsa bitir desin.'], i: [['@0:kutu', 'fare', '5:var p'], ['@0:ilk', 'fare', '7:// oyuncu'], ['@0:ilk', 'isaret', '7:// oyuncu yoksa bitir']]},
    's3-ipucu2': {c: ['İkinci kapıda oyuncunun canını, en yüksek canıyla karşılaştır. Eşit ya da büyükse bitir.'], i: [['@0:ikinci', 'fare', '8:// canı'], ['@0:ikinci', 'isaret', '8:// canı doluysa bitir']]},
    's3-goster': {gosteri: true, kod: B3, ortam: CAN, c: [
      ['İlk notun yerine oyuncu kapısını yazıyorum. Yoksa, bitir.', null, 0.2], ['Altına can kapısı. Canı en yüksek değerindeyse, bitir.', null, 0.2], ['Kod hazır, çalıştırıyorum. Kalpler saniyede bir doluyor, gerekince de kendisi duracak.', null, 0.2],
    ], i: [['@0:ilk', 'degistir', 7, N1, YOK], ['@1:altına', 'degistir', 8, N2, DOLU], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:kalpler', 'fare', 'hotbar']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-parantez', C1('c.scheduleScript(20, say(c, kalan - 1));')], ['kapanis', C1('c.scheduleScript(20, function (c2)', '{', '    ' + SAY, '}')], ['virgul', C1(...Z(20, SAY)).map((x) => x.replace('20,', '20'))],
      ['s1-iceride', [...F('say(c, kalan)', P, '', ...KAPI.slice(0, 3), ...Z(20, SAY).map((x) => '    ' + x), ...KAPI.slice(3), '', YAZ), '', ...MAIN('say(c, 3);')]], ['s1-birden', C1('say(c, kalan - 1);')], ['s1-bilgisiz', C1('c.scheduleScript(20, say);')], ['s1-c2', COZ1.map((x) => x.replace('(c2)', '()'))],
      ['s1-eksi', C1(...Z(20, 'say(c2, kalan);'))], ['s1-arti', C1(...Z(20, 'say(c2, kalan + 1);'))], ['s1-kapisiz', [...F('say(c, kalan)', P, '', YAZ, '', ...Z(20, SAY)), '', ...MAIN('say(c, 3);')]], ['mili', C1(...Z(1000, SAY))], ['s1-sayi', C1(...Z(1, SAY))], ['icerde', C1(...Z(20, 'sy(c2, kalan - 1);'))],
      ['harf', C1(...Z(20, SAY)).map((x) => x.replace('scheduleScript', 'schedulescript'))], ['s1-dogru', COZ1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-dis', C2(19, 20)], ['s2-arti', C2(20, 21)], ['s2-ikisi', C2(1, 19)], ['s2-sinir', C2(20, 20, 105)], ['s2-silindi', [...B2.slice(0, 5), '}', ...B2.slice(11)]], ['s2-adim', B2.map((x) => x.replace('saniye + 1', 'saniye + 2'))],
      ['tirnak', COZ2.map((x) => x.replace('" saniye")', '" saniye)'))], ['s2-dogru', [['kod', COZ2], ['calistir'], ...Array.from({length: 14}, () => ['kod', COZ2])]],
    ],
    3: [
      ['s3-ayni', B3], ['s3-can', C3(YOK)], ['s3-oyuncu', C3(DOLU)], ['s3-sira', C3(DOLU, YOK)], ['s3-erken', I3(YOK, BUL, '', DOLU, '', ARTIR)], ['s3-gec', I3(BUL, '', ARTIR, '', YOK, DOLU)], ['s3-ters', C3('if (p) return;', DOLU)], ['s3-kucuk', C3(YOK, DOLU.replace('>=', '<'))],
      ['s3-buyuk', C3(YOK, DOLU.replace('>=', '>'))], ['s3-parantez', C3(YOK, 'if (p.getHp() >= p.getMaxHp) return;')], ['s3-durmuyor', C3('if (!p) { }', DOLU)], ['s3-on', C3(YOK, 'if (p.getHp() >= 10) return;')], ['s3-silindi', I3(BUL, '', YOK, DOLU)], ['icerde', C3(YOK, DOLU.replace('getMaxHp', 'getMaxHP'))],
      ['s3-dogru', [['kod', COZ3], ['calistir'], ...Array.from({length: 14}, () => ['kod', COZ3])]],
    ],
  },
});
