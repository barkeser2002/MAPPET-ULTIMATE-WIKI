// 7. ders: iki soruyu tek cümlede sormak (ve, ya da, değil). Biçim: ../OKU.md
import {GIRIS, K, OZET, UCLU, ders} from './sahne/arac.mjs';
const SAAT = 'var saat = c.getWorld().getTime() % 24000;', GECE = 'var gece = saat > 13000 && saat < 23000;', BEKCI = 'if (!p || !p.isPlayer()) return;', IKSIR = 'p.applyPotion(mappet.getPotion("minecraft:invisibility"), 100, 0, false);';
const GOLGE = 'p.send("§8Gölgelere karıştın");', KIRMIZI = 'p.sendActionBar("§cGece olmalı ve eğilmelisin");', GRI = 'p.sendActionBar("§7Gölgelere karıştın");', BURADA = 'p.sendActionBar("§cBurada saklanamazsın");', DIKKAT = 'p.send("§cKendine dikkat et!");';
/** soru satırı ve içindeki blok */
const E = (soru, ...ic) => [`if (${soru})`, '{', ...ic.map((x) => '    ' + x), '}'];
// 1. adım: p satırından hemen sonra boşluk yok
const G1 = (...s) => ['function main(c)', '{', '    var p = c.getSubject();', '    ' + SAAT, '', ...s.map((x) => '    ' + x), '}'], A1 = (soru) => G1(...E(soru, GOLGE));
const A2 = (soru) => K(...E(soru, DIKKAT)), HERKES = 'p.getHp() || p.getHunger() < 5', HOS = 'p.send("§aHoş geldin!");', A4 = (bekci) => K(...(bekci ? [bekci, ''] : []), HOS), TERS = 'if (!p.isPlayer() || !p) return;';
const A5 = (...s) => K(BEKCI, '', SAAT, GECE, ...s), KUTU = 'var gizlenebilir = gece && p.isSneaking();', BAS5 = A5('', IKSIR, KIRMIZI), COZ5 = A5(KUTU, '', ...E('gizlenebilir', IKSIR, GRI), 'else', '{', '    ' + KIRMIZI, '}');
const A6 = (sart) => A5('var yagmur = c.getWorld().isRaining();', 'var mesale = p.getMainItem().getItem().getId() === "minecraft:torch";', `var gizlenebilir = ${sart};`, '', ...E('gizlenebilir', IKSIR, GRI), 'else', '{', '    ' + BURADA, '}'), S6 = 'gece && p.isSneaking()', C6 = '(gece || yagmur) && p.isSneaking() && !mesale';
const YARALI = K(...E('p.getHp() < 10', 'p.send("Yaralı ve saklanıyorsun.");')), YARALI2 = K(...E('p.getHp() < 10 && p.isSneaking()', 'p.send("Yaralı ve saklanıyorsun.");'));
const EG = ['egil', 'gece'], KARANLIK = {egil: true, gece: true, zaman: 18000, kontrol: EG};

export default ders({
  slug: 'sartlari-birlestir', no: 7, seviye: 'kolay', baslik: 'Şartları birleştir: ve, ya da, değil',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kod: COZ5, ortam: KARANLIK, duzen: 'oyun', on: 0.9, art: 0.8, c: [
      'Gece oldu ve sessizce eğiliyorsun. Bu dersin sonunda, tam böyle bir anda görünmez olabileceksin.',
      ['Çalıştırıyorum. İşte, gölgelere karıştın!', null, 0.2],
    ], i: [
      ['@0:sessizce', 'kamera', {x: 0.5, z: 2, yon: 14, egim: 6}, 2.2], ['@0:görünmez', 'duzen', 'esit'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:gölgelere', 'fare', 'hotbar'], ['@1:karıştın', 'kutla', 'oyun'],
    ]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 5, kod: COZ5, ortam: {egil: true, zaman: 6000, kontrol: EG}, duzen: 'esit', art: 0.8, c: [
      ['Aynı kod, ama bu kez gündüz. Görünmezlik yok, altta da nedeni yazıyor.', null, 0.2],
      'Çünkü kod iki soruyu birden soruyor. Bugün bunu öğreneceksin.',
    ], i: [['@0:gündüz', 'tikla', 'calistir'], ['@0:altta', 'fare', 'hotbar'], ['@1:iki', 'odak', [9]], ['@1:iki', 'fare', '9:gizlenebilir'], ['@1:bugün', 'odak', null], ['@1:bugün', 'duzen', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: A1('p.isSneaking()'), duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste kod tek soru sordu. Gerçek kurallar ise çoğu zaman iki parçalı olur.',
      'Bunun için üç küçük kelime yeter. Ve, ya da, bir de değil.',
      'Sonunda uzun bir şarta ad vermeyi de göreceğiz.',
    ], perde: {gorsel: GIRIS(7, 'Kolay', 'Şartları birleştir: ve, ya da, değil', [['İkisi birden doğruysa: ve', '@1:ve'], ['Biri bile yeterse: ya da', '@1:ya'], ['Tam tersi: değil', '@1:değil'], ['Uzun şarta ad vermek', '@2:uzun']])}},
    {ad: 've', bolum: 'İkisi birden: ve', gosteri: true, adim: 1, kod: A1('p.isSneaking()'), duzen: 'tahta', on: 0.6, art: 0.7, c: [
      'Ve, kapıdaki iki kilit gibidir. İkisi de açılmadan içeri girilmez.',
      'Eğiliyorsun, ama hava aydınlık. Bir taraf hayır, demek ki mesaj yok.',
      'Gece oldu, hâlâ eğiliyorsun. İki taraf da evet, mesaj geldi.',
      ['Kodda bu kelimeyi iki işaretle yazarız. Türkçe klavyede Shift ile altıya iki kez bas.', 'Kodda bu kelimeyi iki işaretle yazarız. Türkçe klavyede şift ile altıya iki kez bas.'],
    ], perde: {gorsel: [
      {t: 'kutu', x: 190, y: 230, boy: 380, ad: 'eğiliyor', r: 'mavi', gir: '@0:iki', goster: '@0:iki', deger: [['@1:eğiliyorsun', 'evet']]}, {t: 'kutu', x: 810, y: 230, boy: 380, ad: 'gece', r: 'mavi', gir: '@0:kilit', goster: '@0:kilit', deger: [['@1:hava', 'hayır'], ['@2:gece', 'evet']]},
      {t: 'kutu', x: 1400, y: 230, boy: 380, ad: 'mesaj', r: 'yesil', gir: '@0:içeri', goster: '@0:içeri', deger: [['@1:mesaj', 'yok'], ['@2:mesaj', 'var']]},
      {t: 'buyuk', x: 570, y: 470, w: 240, yazi: 've', punto: 110, an: 6, son: '@3:iki-4', r: 'pembe'}, {t: 'buyuk', x: 570, y: 460, w: 240, yazi: '&&', punto: 130, kod: true, an: '@3:iki', r: 'pembe'},
    ]}},
    {ad: 've-yap', gosteri: true, adim: 1, kod: YARALI, ortam: {can: 6, egil: true, kontrol: ['can', 'egil']}, duzen: 'esit', on: 0.5, art: 0.6, c: [
      'Bu kod canı az olana yazıyor. Ben yalnız saklanana yazsın istiyorum.',
      ['Aynı parantezin içine, ilk sorunun sağına ikinci soruyu ekliyorum.', null, 0.2],
      ['Canım az ve eğiliyorum. Mesaj geldi.', null, 0.2],
    ], i: [['@0:canı', 'fare', '5:p.getHp() < 10'], ['@1:ilk', 'degistir', 5, '10)', '10 && p.isSneaking())'], ['@2:canım', 'tikla', 'calistir'], ['@2:mesaj', 'fare', 'sohbet']]},
    {ad: 've-yap2', gosteri: true, adim: 1, kod: YARALI2, ortam: {can: 6, egil: false, kontrol: ['can', 'egil']}, duzen: 'esit', art: 0.7, c: [
      ['Şimdi ayağa kalktım, yeniden basıyorum. Canım hâlâ az, ama mesaj gelmiyor.', null, 0.2],
    ], i: [['@0:yeniden', 'tikla', 'calistir'], ['@0:canım', 'fare', '5:p.getHp() < 10'], ['@0:mesaj', 'fare', '5:p.isSneaking()']]},
    {ad: 'saat', gosteri: true, adim: 1, kod: A1('p.isSneaking()'), duzen: 'tahta', on: 0.5, art: 0.7, c: [
      'Gece olduğunu dünyanın saatinden anlarız. Gün sıfırda, sabahla başlar.',
      'Kabaca on üç binle yirmi üç bin arası karanlıktır.',
    ], perde: {gorsel: [...UCLU([
      ['Saat 0', 'Sabah', 2, {saat: 0}], ['Saat 6000', 'Öğle', '@0:saatinden', {saat: 6000}], ['Saat 18000', 'Gece', '@1', {saat: 18000}],
    ]), {t: 'buyuk', y: 880, yazi: '13000 ile 23000 arası karanlık', punto: 70, an: '@1:on', r: 'sari'}]}},
    {ad: 'sira1', bolum: 'Gece ve eğilirken', gorev: 1, duzen: 'esit', on: 0.5, c: [
      'Sıra sende. Bu mesaj yalnız gece eğilen oyuncuya gelsin.',
      'İlk sorunun sağına ikincisini ekle. Saat on üç binden büyük mü? Saati tutan kutu yukarıda hazır.',
      'Oyunun altındaki Eğil ve Gece kutularıyla dört durumu da deneyebilirsin.',
    ], i: [['@0:mesaj', 'fare', '8:Gölgelere'], ['@1:ilk', 'fare', '6:p.isSneaking()'], ['@1:ilk', 'isaret', '6:p.isSneaking()'], ['@1:saati', 'fare', '4:var saat'], ['@2:oyunun', 'fare', 'hotbar']]},
    {ad: 'yada', bolum: 'Biri yeter: ya da', gosteri: true, adim: 2, kod: A2(HERKES), duzen: 'tahta', on: 0.6, art: 0.7, c: [
      'Ya da, iki kapılı bir oda gibidir. Biri açıksa girersin.',
      'Canı az olan uyarılır, karnı aç olan da. İkisi de iyiyse uyarı gelmez.',
      ['İşareti iki dik çizgi. Klavyede Alt Gr ile küçüktür tuşuna basınca çıkar.', 'İşareti iki dik çizgi. Klavyede alt ge er ile küçüktür tuşuna basınca çıkar.'],
    ], perde: {gorsel: [
      {t: 'buyuk', y: 380, yazi: 'ya da', punto: 220, an: 4, son: '@1-8', r: 'pembe', alt: 'iki kapı, biri açık olsa yeter', altAn: '@0:biri'},
      ...UCLU([['Canı az', 'Uyarı geldi', '@1', {can: 3, sohbet: [['@1:uyarılır', '§cKendine dikkat et!']]}], ['Karnı aç', 'Uyarı geldi', '@1:karnı', {tok: 4, sohbet: [['@1:olan#2', '§cKendine dikkat et!']]}], ['İkisi de iyi', 'Uyarı yok', '@1:ikisi', {}]]),
      {t: 'buyuk', y: 860, yazi: '||', punto: 130, kod: true, an: '@2:iki', r: 'pembe'},
    ]}},
    {ad: 'yada-yap', gosteri: true, adim: 2, kod: A2(HERKES), ortam: {can: 20, aclik: 20, kontrol: ['can', 'aclik']}, duzen: 'esit', on: 0.5, art: 0.7, c: [
      'Burada bir tuzak var. Canım da karnım da iyi, kodu çalıştırıyorum.',
      ['Uyarı yine geldi! Sola bak, orada soru yok, yalnızca bir sayı var.', null, 0.2],
      'Kod, sıfır dışındaki her sayıyı doğru sayar. O yüzden iki taraf da tam bir soru olmalı.',
    ], i: [
      ['@0:canım', 'fare', 'hotbar'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@1:uyarı', 'fare', 'sohbet'], ['@1:sola', 'fare', '5:p.getHp()'], ['@1:sola', 'etiket', '5:p.getHp()', 'soru değil, sayı', 'pembe', '@son'],
      ['@2:iki', 'fare', '5:p.getHunger() < 5'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Uyarı yalnız canı beşten az ya da açlığı beşten az olana gelsin.',
      'Sol tarafı da sağdaki gibi tam bir soruya çevir.',
    ], i: [['@0:canı', 'fare', '5:p.getHp()'], ['@0:açlığı', 'fare', '5:p.getHunger()'], ['@1:sol', 'fare', '5:p.getHp()'], ['@1:sol', 'isaret', '5:p.getHp()']]},
    {ad: 'degil', bolum: 'Değil ve boş kutular', gosteri: true, adim: 2, kod: A2('!p.isSneaking()'), duzen: 'tahta', on: 0.6, art: 0.7, c: [
      'Ünlem, değil demektir. Cevabı ters çevirir, evet hayır olur.',
      'Kod bazen de yalnızca kutu dolu mu diye bakar. Dört şey boş sayılır.',
      ['Sıfır, içi boş yazı, yok anlamına gelen null, bir de hiç doldurulmamış kutu.', 'Sıfır, içi boş yazı, yok anlamına gelen nal, bir de hiç doldurulmamış kutu.'],
      'Bunların dışındaki her şey doludur.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 410, y: 230, boy: 380, ad: 'eğiliyor', r: 'mavi', gizle: '@1-10', deger: [[6, 'evet']]}, {t: 'buyuk', x: 790, w: 340, y: 430, yazi: '!', punto: 220, kod: true, an: '@0:ünlem', son: '@1-10', r: 'pembe'},
      {t: 'kutu', x: 1130, y: 230, boy: 380, ad: '!eğiliyor', r: 'pembe', gir: '@0:cevabı', goster: '@0:cevabı', gizle: '@1-10', deger: [['@0:hayır', 'hayır']]},
      ...[['puan', '0', '@2:sıfır', 'hiç puanı yok'], ['yazi', '""', '@2:içi', 'boş yazı'], ['biri', 'null', '@2:yok', 'böyle biri yok'], ['kutu', 'undefined', '@2:hiç', 'doldurulmadı']].map(([ad, v, an, not], i) => ({t: 'kutu', x: 140 + i * 440, y: 260, boy: 320, ad, r: 'mavi', gir: '@1', goster: '@1', not, deger: [[an, v]]})),
    ]}},
    {ad: 'soru', bolum: 'Kısa soru', soru: 3, duzen: 'soru', on: 0.5, c: ['Kısa bir soru. Puanı sıfır olan bir oyuncuda bu kod ne yazar?']},
    {ad: 'sol', bolum: 'Önce soldaki soru', gosteri: true, adim: 4, kod: A4(TERS), ortam: {tetik: 'konsol'}, duzen: 'tahta', on: 0.6, art: 0.7, c: [
      'Geçen dersteki kapı bekçisini hatırla. O da iki soruyu birleştiriyor.',
      ['Kod soldan sağa okur. İlk soru, biri yok mu? Yoksa cevap belli, iş burada biter.'],
      'Sağdaki soruya hiç bakılmaz. O yüzden var mı sorusu hep solda durur.',
    ].map((x) => (x.length === 1 ? x[0] : x)), perde: {gorsel: [
      {t: 'parcali', x: 110, y: 330, w: 1700, punto: 80, gir: 4, parcalar: [['if ('], ['!p', 'biri yok mu?', '@1:biri', 'yesil', 'ust'], [' || '], ['!p.isPlayer()', 'buraya hiç bakılmaz', '@2:hiç', 'pembe'], [') '], ['return;', 'işi bitir', '@1:iş', 'mavi', 'ust']]},
      {t: 'buyuk', y: 760, yazi: 'Soldaki yeterse sağa bakılmaz.', punto: 84, an: '@2:hiç', r: 'yesil'},
    ]}},
    {ad: 'sol-yap', gosteri: true, adim: 4, kod: A4(TERS), ortam: {tetik: 'konsol'}, duzen: 'esit', on: 0.5, art: 0.8, c: [
      'Burada ise sıra ters. Bu scripti oyuncu değil, sunucu konsolu çalıştırıyor.',
      ['Bak, beşinci satır kırmızı oldu. Ortada kimse yok, kod ise ona oyuncu musun diye soruyor.', null, 0.2],
    ], i: [['@0:sıra', 'fare', '5:!p.isPlayer()'], ['@0:çalıştırıyor', 'tikla', 'calistir'], ['@1:beşinci', 'fare', 'hata'], ['@1:ortada', 'fare', '5:!p.isPlayer()'], ['@1:ortada', 'isaret', '5:p.isPlayer()', '@son']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: ['Sıra sende. İki soruyu doğru sıraya koy, konsoldan çalışınca hata çıkmasın.'], i: [['@0:iki', 'fare', '5:!p.isPlayer()'], ['@0:iki', 'isaret', '5:!p.isPlayer() || !p'], ['@0:konsoldan', 'fare', 'calistir']]},
    {ad: 'adver', bolum: 'Uzun şarta ad ver', gosteri: true, adim: 5, kod: K(SAAT, '', ...E('saat > 13000 && saat < 23000 && p.isSneaking()', GOLGE)), ortam: KARANLIK, duzen: 'esit', on: 0.6, art: 0.7, c: [
      'Üç soru yan yana gelince satır okunmaz oldu.',
      ['Şimdi iki saat sorusunun cevabını bir kutuya koyuyorum. Adı gece.', null, 0.2],
      ['Aşağıda da o uzun kısmın yerine kutunun adını yazıyorum.', null, 0.2],
      ['Artık cümle gibi okunuyor. Gece ve eğiliyorsa. Üstelik aynı işi yapıyor.', null, 0.2],
    ], i: [
      ['@0:üç', 'fare', '7:saat > 13000'], ['@0:üç', 'odak', [7]], ['@1', 'odak', null], ['@1:bir', 'ekle', 5, '    ' + GECE], ['@2:o', 'degistir', 8, 'saat > 13000 && saat < 23000', 'gece'],
      ['@3:gece', 'fare', '8:gece'], ['@3:eğiliyorsa', 'fare', '8:p.isSneaking()'], ['@3:üstelik', 'tikla', 'calistir'],
    ]},
    {ad: 'iksir', gosteri: true, adim: 5, kod: BAS5, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Görünmezlik bir iksirdir. Onu veren satır dört şey ister.',
      ['Hangi iksir, kaç tick sürsün, gücü ne olsun, parçacıkları görünsün mü?', 'Hangi iksir, kaç tik sürsün, gücü ne olsun, parçacıkları görünsün mü?'],
      ['Yirmi tick bir saniyedir. Yani yüz tick, beş saniye.', 'Yirmi tik bir saniyedir. Yani yüz tik, beş saniye.'],
    ], perde: {gorsel: [
      {t: 'parcali', x: 70, y: 330, w: 1780, punto: 38, gir: 4, parcalar: [['p.applyPotion('], ['mappet.getPotion("minecraft:invisibility")', 'hangi iksir', '@1:hangi', 'yesil'], [', '], ['100', 'kaç tick', '@1:kaç', 'sari'], [', '], ['0', 'gücü', '@1:gücü', 'mavi', 'ust'], [', '], ['false', 'parçacık', '@1:parçacıkları', 'turuncu'], [');']]},
      {t: 'buyuk', y: 720, yazi: '100 tick = 5 saniye', punto: 96, an: '@2:yüz', r: 'sari', alt: '20 tick = 1 saniye', altAn: '@2'},
    ]}},
    {ad: 'sira5', bolum: 'Görünmezlik gücü', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Gizlenebilir adında bir kutu aç, içine gece ve eğilme sorusunu koy.',
      'Cevap doğruysa iksir satırı çalışsın. Değilse yalnız kırmızı yazı görünsün.',
    ], i: [['@0:kutu', 'fare', '9:'], ['@0:gece', 'fare', '8:gece'], ['@1:iksir', 'fare', '10:p.applyPotion'], ['@1:kırmızı', 'fare', '11:Gece olmalı']]},
    {ad: 'grup', bolum: 'Parantezle grupla', gosteri: true, adim: 6, kod: A6(S6), duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Matematikte çarpma toplamadan önce yapılır. Kodda da ve, ya da işaretinden önce okunur.',
      'Parantez koymazsan, gece olan herkes gizlenir. Eğilmese bile.',
      'Parantezle önce havaya bakılır, sonra eğilmeye. Emin değilsen hep parantez koy, zararı olmaz.',
    ], perde: {gorsel: [
      {t: 'buyuk', y: 380, yazi: '2 + 3 × 4', punto: 200, an: 4, son: '@0:kodda-4', r: 'sari'},
      {t: 'kod', x: 260, y: 190, w: 1400, punto: 72, an: '@0:kodda', satirlar: ['gece || yagmur && egilen'], r: 'pembe'}, {t: 'buyuk', y: 370, yazi: 'gece  ya da  (yağmurda eğilen)', punto: 58, an: '@1', r: 'pembe'},
      {t: 'kod', x: 260, y: 590, w: 1400, punto: 72, an: '@2', satirlar: ['(gece || yagmur) && egilen'], r: 'yesil'}, {t: 'buyuk', y: 770, yazi: '(gece ya da yağmur)  ve  eğilen', punto: 58, an: '@2:sonra', r: 'yesil'},
    ]}},
    {ad: 'esya', gosteri: true, adim: 6, kod: K('var yagmur = c.getWorld().isRaining();', 'var mesale = p.getMainItem().getItem().getId() === "minecraft:torch";', '', 'p.send("Yağmur: " + yagmur);', 'p.send("Meşale: " + mesale);'), ortam: {yagmur: true, elde: 'torch', kontrol: ['egil', 'gece', 'yagmur']}, duzen: 'esit', on: 0.5, art: 0.7, c: [
      'İki yeni sorumuz var. Yağmur yağıyor mu, elimdeki eşya meşale mi?',
      ['Çalıştırıyorum. İkisine de true, yani evet dedi.', 'Çalıştırıyorum. İkisine de tru, yani evet dedi.', 0.2],
    ], i: [['@0:yağmur', 'fare', '5:isRaining()'], ['@0:elimdeki', 'fare', '6:getId()'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:ikisine', 'fare', 'sohbet']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Son görev. Gece ya da yağmur varken eğilen gizlensin. Ama elinde meşale varsa hiç gizlenemesin.',
      'Gereken kutular hazır, yalnız on birinci satır değişecek.',
    ], i: [['@0:gece', 'fare', '8:gece'], ['@0:yağmur', 'fare', '9:yagmur'], ['@0:meşale', 'fare', '10:mesale'], ['@1:yalnız', 'fare', '11:gece'], ['@1:yalnız', 'isaret', '11:gece && p.isSneaking()']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kod: A6(C6), duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Ve, ikisini de ister. Ya da işaretine biri yeter.',
      'Her taraf kendi başına tam bir soru olmalı.',
      'Hep önce var mı diye sor, sonra ne yaptığına bak.',
      'Uzun şarta ad ver, karışık şarta parantez koy.',
    ], perde: {gorsel: OZET([['&& ikisi de, || biri yeter, ! tersi.', '@0:ve'], ['Her taraf tam bir soru.', '@1'], ['Var mı sorusu solda durur.', '@2'], ['Uzun şarta ad, karışığa parantez.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık kendi kuralını tek cümlede kurabiliyorsun, eline sağlık! Sıradaki derste kendi emrini yazacaksın.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', baska: false, tani: {degismedi: 's1-ayni', hicsohbet: 'eksik'},
      durum: [
        {hata: true, kod: '\\)\\s+ve\\s', ad: 's1-ve', yer: '~ ve ', yazi: 've yerine && yaz.'}, {hata: null, neden: '"gece" is not defined', ad: 's1-gece', yer: '~gece', yazi: 'gece diye bir kutu yok. Soru: saat > 13000'},
        {hata: true, kod: 'isSneaking\\(\\)\\s*\\)\\s*(&&|\\()', ad: 's1-disari', yer: '~&&', yazi: 'İki soru da aynı parantezin içinde olmalı.'}, {hata: null, neden: '"saat" is not defined', ad: 's1-saat', yer: '~Saat', yazi: 'Kutunun adı: saat'},
        {kod: '\\|\\|', ad: 's1-yada', yer: '~||'}, {kod: '13\\s*[.,]\\s*000', ad: 's1-nokta', yer: '~13', yazi: 'Sayıyı noktasız yaz: 13000'}, {kod: 'saat\\s*<', ad: 's1-ters', yer: '~<'}, {yok: 'isSneaking', ad: 's1-egil'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu'], goster: 's2-goster', baska: false, tani: {degismedi: 's2-ayni', hicsohbet: 'eksik'},
      durum: [
        {kod: '\\(\\s*p\\.getHp\\(\\)\\s*\\|\\|\\s*p\\.getHunger\\(\\)\\s*\\)\\s*<', ad: 's2-grup', yer: '~||'}, {kod: '&&', ad: 's2-ve', yer: '~&&'}, {yok: 'getHp', ad: 's2-can'},
        {kod: 'get(Hp|Hunger)\\(\\)\\s*>', ad: 's2-ters', yer: '~>'}, {kod: 'getHunger\\(\\)\\s*(\\|\\||\\))', ad: 's2-sag', yer: '~p.getHunger()'},
      ],
    },
    3: {soru: ['s3-dogru', 's3-var', 's3-hata'], ipucu: ['s3-ipucu']},
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', baska: false, tani: {hicsohbet: 'eksik'},
      durum: [
        {hata: true, yok: '!\\s*p\\b', ad: 's4-silindi', yazi: 'Bekçi satırı eksik.'}, {hata: null, kod: '\\(\\s*p\\s*\\|\\||\\|\\|\\s*p\\s*\\.\\s*isPlayer', ad: 's4-unlem', yer: '~||', yazi: 'İki soru da ünlemle başlamalı.'},
        {hata: true, kod: '!\\s*p\\s*&&', ad: 's4-ve', yer: '~&&', yazi: 'Bekçide && değil || olmalı.'}, {hata: true, kod: 'isPlayer\\(\\)\\s*\\|\\|\\s*!\\s*p\\s*\\)', ad: 's4-ayni', yer: '~!p.isPlayer()', yazi: 'p boşken p.isPlayer() sorulamaz. !p sola gelsin.'},
        {hata: true, kod: 'if\\s*\\(\\s*!\\s*p\\.isPlayer\\(\\)\\s*\\)', ad: 's4-varmi', yer: '~!p.isPlayer()', yazi: 'Var mı sorusu eksik: !p'}, {yok: 'isPlayer', ad: 's4-inek', yer: '~!p'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', baska: false, tani: {degismedi: 's5-ayni'},
      durum: [
        {kod: 'gizlenebilir\\s*=', yok: 'if\\s*\\(\\s*gizlenebilir', ad: 's5-ifyok', yer: '~gizlenebilir'}, {kod: 'gizlenebilir\\s*=[^\\n]*\\|\\|', ad: 's5-yada', yer: '~gizlenebilir'}, {kod: 'if\\s*\\(\\s*gizlenebilir', yok: 'isSneaking', ad: 's5-egil', yer: '~gizlenebilir'},
        {kod: 'else\\s*\\{?[^}]*applyPotion', ad: 's5-ters', yer: '~else'}, {kod: 'if\\s*\\(\\s*gizlenebilir', yok: '\\belse\\b', ad: 's5-else', yer: '~Gece olmal'},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', baska: false, tani: {degismedi: 's6-ayni'},
      durum: [
        {kod: 'gece\\s*\\|\\|\\s*yagmur\\s*&&|yagmur\\s*\\|\\|\\s*gece\\s*&&', ad: 's6-parantez', yer: '~||'}, {kod: 'gece\\s*&&\\s*yagmur|yagmur\\s*&&\\s*gece', ad: 's6-ikisi', yer: '~var gizlenebilir'}, {kod: '\\|\\|\\s*!\\s*mesale', ad: 's6-mesaleyada', yer: '~!mesale'},
        {kod: 'gizlenebilir\\s*=[^\\n]*(&&|\\()\\s*mesale', ad: 's6-unlem', yer: '~&& mesale'}, {kod: 'gizlenebilir\\s*=[^\\n]*\\|\\|', yok: 'gizlenebilir\\s*=[^\\n]*mesale', ad: 's6-mesale', yer: '~var gizlenebilir'}, {yok: 'gizlenebilir\\s*=[^\\n]*isSneaking', ad: 's6-egil', yer: '~var gizlenebilir'},
      ],
    },
  },
  tepki: {
    's1-dogru': {c: ['Tam olarak bu! İki soru, tek cümle.'], i: [['@0:iki', 'fare', '6:&&'], ['@0', 'kutla', 'editor']]},
    's1-ayni': {c: ['Şimdilik tek soru var, eğilme. Onun sağına ve işaretiyle saati ekle.'], i: [['@0:eğilme', 'fare', '6:p.isSneaking()'], ['@0:onun', 'isaret', '6:p.isSneaking()']]},
    's1-ve': {c: ['Kod Türkçe ve kelimesini bilmez. Yerine yan yana iki işareti yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-gece': {c: ['Gece adında bir kutumuz yok, ama elimizde saat var. On üç binden büyük mü diye sor.'], i: [['@0', 'isaret', '$yer'], ['@0:elimizde', 'fare', '4:var saat']]},
    's1-disari': {c: ['İkinci soru dışarıda kalmış. İkisi de aynı parantezin içinde olmalı.'], i: [['@0', 'isaret', '$yer']]},
    's1-yada': {c: ['Bu işaret ya da demek, biri bile yetiyor. Biz ikisini birden istiyoruz.'], i: [['@0', 'isaret', '$yer']]},
    's1-nokta': {c: ['Kod bu sayıyı on üç sanıyor. Noktayı sil.'], i: [['@0', 'isaret', '$yer']]},
    's1-ters': {c: ['Küçüktür gündüzü seçiyor. Gece için saat on üç binden büyük olmalı.'], i: [['@0', 'isaret', '$yer']]},
    's1-egil': {c: ['Eğilme sorusu gitmiş. İki soru yan yana dursun.'], i: [['@0:iki', 'fare', '6:if']]},
    's1-saat': {c: ['Kutunun adı küçük harfle saat. Burada da harfi harfine öyle yaz.'], i: [['@0', 'fare', '4:var saat'], ['@0:burada', 'isaret', '$yer']]},
    's1-ipucu': {c: ['En sondaki parantezden hemen önce tıkla. Ve işaretini, sonra ikinci soruyu yaz.'], i: [['@0:sondaki', 'fare', '6:p.isSneaking()'], ['@0:sondaki', 'isaret', '6:p.isSneaking()']]},
    's1-ipucu2': {c: ['İkinci soru saat kutusunu okuyor, on üç binden büyük mü?'], i: [['@0:saat', 'fare', '4:saat'], ['@0:saat', 'isaret', '4:saat']]},
    's1-goster': {gosteri: true, kod: A1('p.isSneaking()'), ortam: KARANLIK, c: [['İlk sorunun sağına ikinciyi yazıyorum.', null, 0.2], 'Gece ve eğiliyorum. Çalıştırınca mesaj geldi.'], i: [['@0:ilk', 'degistir', 6, '())', '() && saat > 13000)'], ['@1:çalıştırınca', 'tikla', 'calistir'], ['@1:mesaj', 'fare', 'sohbet']]},
    's2-dogru': {c: ['Güzel! Artık uyarı yalnız ihtiyacı olana gidiyor.'], i: [['@0', 'kutla', 'sohbet']]},
    's2-ayni': {c: ['Sol taraf hâlâ yalnızca bir sayı. Can beşten az mı diye sor.'], i: [['@0:sol', 'fare', '5:p.getHp()'], ['@0:sol', 'isaret', '5:p.getHp()']]},
    's2-grup': {c: ['Konuşurken böyle deriz, ama kod burada açlığa hiç bakmaz. İki tarafa da ayrı ayrı küçüktür beş yaz.'], i: [['@0:kod', 'isaret', '$yer']]},
    's2-ve': {c: ['Böyle yazınca ikisinin de az olması gerekiyor. Biri yetsin istiyoruz.'], i: [['@0', 'isaret', '$yer']]},
    's2-can': {c: ['Can sorusu gitmiş. İki soru da yerinde kalsın.'], i: [['@0:iki', 'fare', '5:if']]},
    's2-ters': {c: ['Büyüktür yazınca uyarı sağlıklı olana gidiyor. İşareti çevir.'], i: [['@0', 'isaret', '$yer']]},
    's2-sag': {c: ['Şimdi de sağ taraf yarım kaldı. Orada da küçüktür beş dursun.'], i: [['@0', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Sağdaki soruyu örnek al. Canın yanına da küçüktür beş yaz.'], i: [['@0:sağdaki', 'fare', '5:p.getHunger()'], ['@0:canın', 'fare', '5:p.getHp()'], ['@0:canın', 'isaret', '5:p.getHp()']]},
    's2-goster': {gosteri: true, kod: A2(HERKES), ortam: {can: 3, aclik: 20, kontrol: ['can', 'aclik']}, c: [['Canın yanına küçüktür beş yazıyorum.', null, 0.2], 'Canım üç. Çalıştırıyorum, uyarı geldi.'], i: [['@0:canın', 'degistir', 5, 'p.getHp()', 'p.getHp() < 5'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:uyarı', 'fare', 'sohbet']]},
    's3-dogru': {c: ['Doğru! Sıfır boş sayılır, ünlem de onu tersine çevirir.']},
    's3-var': {c: ['Kutuda sıfır var, yani boş. Ünlem boşu tersine çevirince ne olur?']},
    's3-hata': {c: ['Hata çıkmaz, kod her kutuya dolu mu diye bakabilir. Peki sıfır dolu mu?']},
    's3-ipucu': {c: ['İki adımda düşün. Sıfır boş muydu? Ünlem cevabı ne yapıyordu?']},
    's4-dogru': {c: ['Harika, hata yok! Biri yoksa ikinci soruya hiç gelinmiyor.'], i: [['@0', 'kutla', 'editor'], ['@0:ikinci', 'fare', '5:p.isPlayer()']]},
    's4-ayni': {c: ['Hata aynı, çünkü ilk soru hâlâ oyuncu musun. Var mı sorusu onun soluna gelsin.'], i: [['@0', 'isaret', '$yer']]},
    's4-silindi': {c: ['Bekçi satırı kaybolmuş. Başa al düğmesiyle geri getir, yalnız sırasını değiştir.'], i: [['@0:başa', 'fare', 'basaal'], ['@0:başa', 'isaret', 'basaal']]},
    's4-unlem': {c: ['Ünlemlerden biri eksik. Yok mu, oyuncu değil mi? İkisi de ünlemle başlar.'], i: [['@0', 'isaret', '$yer']]},
    's4-ve': {c: ['Sıra doğru, ama bu işaret sağa da baktırıyor. Bekçide ya da olmalı.'], i: [['@0', 'isaret', '$yer']]},
    's4-varmi': {c: ['Yalnız ikinci soru kalmış. Soluna, biri yok mu sorusunu ekle.'], i: [['@0', 'isaret', '$yer']]},
    's4-inek': {c: ['Konsol tamam. Ama bir inek de çalıştırabilir, oyuncu değil mi sorusu da kalsın.'], i: [['@0', 'isaret', '$yer']]},
    's4-ipucu': {c: ['Türkçe düşün. Biri var mı, varsa oyuncu mu? Kodda da bu sırayla dursunlar.'], i: [['@0:biri', 'fare', '5:if']]},
    's4-ipucu2': {c: ['Kısa soru sola, uzun soru sağa geçecek. Aradaki işaret aynı kalıyor.'], i: [['@0:uzun', 'fare', '5:!p.isPlayer()'], ['@0:uzun', 'isaret', '5:!p.isPlayer() || !p']]},
    's4-goster': {gosteri: true, kod: A4(TERS), ortam: {tetik: 'konsol'}, c: [['İki sorunun yerini değiştiriyorum.', null, 0.2], ['Konsoldan çalıştırıyorum, hata yok.', null, 0.2], ['Oyuncu çalıştırınca da mesaj geliyor.', null, 0.2]], i: [['@0:iki', 'degistir', 5, '!p.isPlayer() || !p', '!p || !p.isPlayer()'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@2:oyuncu', 'olay', {tur: 'calistir'}], ['@2:mesaj', 'fare', 'sohbet']]},
    's5-dogru': {c: ['Gerçek bir gücün oldu! Kod da cümle gibi okunuyor.'], i: [['@0', 'kutla', 'oyun']]},
    's5-ayni': {c: ['Şu an herkes görünmez oluyor, çünkü soru yok. İşe gizlenebilir kutusuyla başla.'], i: [['@0:gizlenebilir', 'fare', '9:']]},
    's5-ifyok': {c: ['Kutu hazır, ama kimse içine bakmıyor. Altına onu soran satırı ve süslü parantezleri ekle.'], i: [['@0', 'isaret', '$yer']]},
    's5-yada': {c: ['Böyle yazınca biri yetiyor. İkisi birden doğru olmalı.'], i: [['@0', 'isaret', '$yer']]},
    's5-egil': {c: ['Kutuda yalnız gece var. Yanına eğilme sorusunu da koy.'], i: [['@0', 'isaret', '$yer']]},
    's5-ters': {c: ['İki satır yer değiştirmiş. İksir ilk bloğa, kırmızı yazı ikinciye girecek.'], i: [['@0', 'isaret', '$yer']]},
    's5-else': {c: [['Kırmızı uyarı yine geliyor. Onu else bloğunun içine al.', 'Kırmızı uyarı yine geliyor. Onu els bloğunun içine al.']], i: [['@0:kırmızı', 'isaret', '$yer']]},
    's5-ipucu': {c: ['Gece satırının altına yeni bir kutu aç. İçine gece, ve işareti, bir de eğilme sorusu.'], i: [['@0:gece', 'fare', '8:gece'], ['@0:altına', 'fare', '9:']]},
    's5-ipucu2': {c: ['Sonra o kutuyu soru yap, iki blok aç. İksir satırı ilkine, kırmızı yazı ikincisine.'], i: [['@0:iksir', 'fare', '10:p.applyPotion'], ['@0:kırmızı', 'fare', '11:p.sendActionBar']]},
    's5-goster': {gosteri: true, kod: BAS5, ortam: KARANLIK, c: [
      ['Kutuyu açıyorum. Gece ve eğiliyor.', null, 0.2], ['Soruyu yazıyorum, iksir ilk bloğa giriyor.', null, 0.2], ['Değilse kısmına da kırmızı yazı kalıyor.', null, 0.2], ['Çalıştırıyorum. Görünmez oldum!', null, 0.2],
    ], i: [
      ['@0:kutuyu', 'ekle', 8, '    ' + KUTU], ['@1:soruyu', 'ekle', 10, '    if (gizlenebilir)\n    {'], ['@1:ilk', 'arasina', 13, 'p.applyPotion', '    '], ['@1:ilk', 'ekle', 13, '        ' + GRI + '\n    }'],
      ['@2:kısmına', 'ekle', 15, '    else\n    {'], ['@2:kırmızı', 'arasina', 18, 'p.sendActionBar', '    '], ['@2:kalıyor', 'ekle', 18, '    }'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:görünmez', 'fare', 'oyun'],
    ]},
    's6-dogru': {c: ['Üç kural, tek cümle! Parantez olmasaydı başka bir anlama gelirdi.'], i: [['@0', 'kutla', 'oyun'], ['@0:parantez', 'fare', '11:(gece']]},
    's6-ayni': {c: ['Kural hâlâ eski, yağmur da meşale de yok. On birinci satırı değiştir.'], i: [['@0:on', 'fare', '11:gece'], ['@0:on', 'isaret', '11:var gizlenebilir']]},
    's6-parantez': {c: ['Parantez olmayınca gece olan herkes gizleniyor. Gece ya da yağmur kısmını paranteze al.'], i: [['@0', 'isaret', '$yer']]},
    's6-ikisi': {c: ['Böyle yazınca hem gece hem yağmur gerekiyor. Oysa biri yetmeli.'], i: [['@0', 'isaret', '$yer']]},
    's6-mesaleyada': {c: ['Meşale kuralı kesin olmalı. Onu ya da ile değil, ve ile bağla.'], i: [['@0', 'isaret', '$yer']]},
    's6-unlem': {c: ['Bu haliyle yalnız meşalesi olan gizleniyor. Başına bir ünlem koy.'], i: [['@0', 'isaret', '$yer']]},
    's6-mesale': {c: ['Hava kuralı tamam. Geriye meşale kaldı, sona meşale değil diye ekle.'], i: [['@0:meşale', 'fare', '10:mesale']]},
    's6-egil': {c: ['Eğilme sorusu gitmiş, onu geri koy.'], i: [['@0', 'isaret', '$yer']]},
    's6-ipucu': {c: ['Üç parça düşün. Hava uygun mu, eğiliyor mu, meşale yok mu?'], i: [['@0:hava', 'fare', '9:yagmur'], ['@0:eğiliyor', 'fare', '11:p.isSneaking()'], ['@0:meşale', 'fare', '10:mesale']]},
    's6-ipucu2': {c: ['İlk parça parantezin içinde, gece ya da yağmur. Ötekileri sağına ve işaretiyle ekle.'], i: [['@0:ilk', 'fare', '11:gece'], ['@0:ilk', 'isaret', '11:gece']]},
    's6-goster': {gosteri: true, kod: A6(S6), ortam: {egil: true, yagmur: true, zaman: 6000, elde: 'stick', kontrol: ['egil', 'gece', 'yagmur']}, c: [
      ['Gece ile yağmuru bir parantezde topluyorum.', null, 0.2], ['Sona da ünlemle meşaleyi ekliyorum.', null, 0.2], ['Gündüz ama yağmurlu, elimde çubuk var. Gizlendim!', null, 0.2],
    ], i: [['@0:gece', 'degistir', 11, 'gece', '(gece || yagmur)'], ['@1:ünlemle', 'degistir', 11, '();', '() && !mesale;'], ['@2:gündüz', 'tikla', 'calistir'], ['@2:gizlendim', 'fare', 'hotbar']]},
  },
  dene: {
    1: [['s1-ayni', A1('p.isSneaking()')], ['s1-ve', A1('p.isSneaking() ve saat > 13000')], ['s1-gece', A1('p.isSneaking() && gece')], ['s1-disari', G1('if (p.isSneaking()) && saat > 13000', '{', '    ' + GOLGE, '}')], ['s1-yada', A1('p.isSneaking() || saat > 13000')], ['s1-nokta', A1('p.isSneaking() && saat > 13.000')], ['s1-ters', A1('p.isSneaking() && saat < 13000')], ['s1-egil', A1('saat > 13000')], ['s1-saat', A1('p.isSneaking() && Saat > 13000')], ['s1-dogru', A1('p.isSneaking() && saat > 13000')]],
    2: [['s2-ayni', A2(HERKES)], ['s2-grup', A2('(p.getHp() || p.getHunger()) < 5')], ['s2-ve', A2('p.getHp() < 5 && p.getHunger() < 5')], ['s2-can', A2('p.getHunger() < 5')], ['s2-ters', A2('p.getHp() > 5 || p.getHunger() < 5')], ['s2-sag', A2('p.getHp() < 5 || p.getHunger()')], ['s2-dogru', A2('p.getHp() < 5 || p.getHunger() < 5')]],
    3: [['s3-var', 1], ['s3-hata', 2], ['s3-dogru', 0]],
    4: [['s4-ayni', A4(TERS)], ['s4-silindi', A4()], ['s4-unlem', A4('if (!p || p.isPlayer()) return;')], ['s4-ve', A4('if (!p && !p.isPlayer()) return;')], ['s4-varmi', A4('if (!p.isPlayer()) return;')], ['s4-inek', A4('if (!p) return;')], ['s4-dogru', A4(BEKCI)]],
    5: [
      ['s5-ayni', BAS5], ['s5-ifyok', A5(KUTU, '', IKSIR, KIRMIZI)], ['s5-yada', A5('var gizlenebilir = gece || p.isSneaking();', '', ...E('gizlenebilir', IKSIR), 'else', '{', '    ' + KIRMIZI, '}')], ['s5-egil', A5('var gizlenebilir = gece;', '', ...E('gizlenebilir', IKSIR), 'else', '{', '    ' + KIRMIZI, '}')],
      ['s5-ters', A5(KUTU, '', ...E('gizlenebilir', KIRMIZI), 'else', '{', '    ' + IKSIR, '}')], ['s5-else', A5(KUTU, '', ...E('gizlenebilir', IKSIR), KIRMIZI)], ['taninmadi', A5(KUTU, '', ...E('gizlenebilr', IKSIR), 'else', '{', '    ' + KIRMIZI, '}')], ['s5-dogru', COZ5],
    ],
    6: [['s6-ayni', A6(S6)], ['s6-parantez', A6('gece || yagmur && p.isSneaking() && !mesale')], ['s6-ikisi', A6('gece && yagmur && p.isSneaking() && !mesale')], ['s6-mesaleyada', A6('(gece || yagmur) && p.isSneaking() || !mesale')], ['s6-unlem', A6('(gece || yagmur) && p.isSneaking() && mesale')], ['s6-mesale', A6('(gece || yagmur) && p.isSneaking()')], ['s6-egil', A6('(gece || yagmur) && !mesale')], ['s6-dogru', A6(C6)]],
  },
});
