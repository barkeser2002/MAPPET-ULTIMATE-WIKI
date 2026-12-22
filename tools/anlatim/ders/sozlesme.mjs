// 61. ders: throw, hata mı cevap mı, sınırda karşılama. Islak boya, asansör, yangın alarmı, aşçı ile garson. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const ic = (s) => s.map((x) => (x ? '    ' + x : x));
/** Bir fonksiyonun satırları */
const F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'];
/** if, try, catch: BLOK('if (...)', satırlar) */
const BLOK = (bas, ...s) => [bas, '{', ...ic(s), '}'];
const DEG = (dizi, a, b) => dizi.map((x) => x.replace(a, b));
// ---- 1. kod: para veren fonksiyon ----
const FIRLAT = 'throw new Error("paraVer: miktar pozitif sayı olmalı, gelen: " + n);', YAZ1 = 's.setNumber("altin", s.getNumber("altin") + n);';
const PARA = (govde, ...m) => [...F('paraVer(p, n)', ...govde), '', ...F('main(c)', 'var p = c.getSubject();', '', ...m, 'p.send("§6Altın: §f" + p.getStates().getNumber("altin"));')];
const GOVDE = ['var s = p.getStates();', '', YAZ1], KAPI = (sart, ...s) => [...BLOK(`if (${sart})`, ...s), '', ...GOVDE], K1 = (sart, ...s) => PARA(KAPI(sart, ...s), 'paraVer(p, 20);');
const TAM = '!(n > 0) || typeof n !== "number"', B1 = PARA(GOVDE, 'paraVer(p, 20);'), C1 = K1(TAM, FIRLAT), EKSI = DEG(C1, 'paraVer(p, 20)', 'paraVer(p, -5)');
// ---- 3. kod: bağış ----
const CAGRI = ['if (bagisYap(p, Number(parca[1]))) p.send("§aTeşekkürler!");', 'else p.send("§cAltının yetmiyor.");'], KULLANIM = 'p.send("§cKullanım: !bagis <sayı>");', UYAR = 'mappet.getLogger().warning(e.message);';
const YAP = ['var s = p.getStates();', '', 'if (!(n > 0)) throw new Error("bagisYap: miktar pozitif sayı olmalı, gelen: " + n);', 'if (s.getNumber("altin") < n) return false;', '', 's.add("altin", -n);', '', 'return true;'];
const BAGIS = (yap, ...s) => [...F('bagisYap(p, n)', ...yap), '', ...F('main(c)', 'var p = c.getSubject(),', '    parca = String(c.getValue("message")).trim().split(" ");', '', 'if (parca[0] !== "!bagis") return;', '', 'c.cancel();', '', ...s)];
const K3 = (...y) => BAGIS(YAP, ...BLOK('try', ...CAGRI), ...BLOK('catch (e)', ...y)), B3 = BAGIS(YAP, ...CAGRI), C3 = K3(KULLANIM, UYAR), O3 = {tetik: 'sohbet', mesaj: '!bagis on', defter: {altin: 50}, defterGoster: true};
// ---- Örnekler: NaN ve elma ----
const NAN = ['var ODUL = { altin: 20 };', '', ...F('main(c)', 'var altin = 50;', '', 'altin = altin + ODUL.altn;', 'altin = altin + 100;', '', 'c.send("§6Altın: §f" + altin);')];
const ELMA = (...kapi) => [...F('elmaVer(p, n)', ...kapi, 'p.giveItem(mappet.createItem("apple", n + 1));'), '', ...F('main(c)', 'elmaVer(c.getSubject(), "5");')];
const SORU = BLOK('if (typeof n !== "number")', 'throw new Error("elmaVer: sayı değil: " + n);'), ACIK = ELMA(), KAPALI = ELMA(...SORU, '');

export default ders({
  slug: 'sozlesme', no: 61, seviye: 'zor', baslik: 'Fonksiyonun sözleşmesi',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kod: EKSI, duzen: 'esit', on: 0.9, art: 0.7, c: [
      'Bu dersin sonunda fonksiyonların yanlış bilgiyi kapıda durduracak.',
      ['Eksi beş altın gönderiyorum. Almadı, nedenini de benim cümlemle söyledi!', null, 0.2],
    ], i: [['@0:kapıda', 'fare', '3:if'], ['@0:kapıda', 'isaret', '3:' + `if (${TAM})`, '@1'], ['@1:gönderiyorum', 'tikla', 'calistir'], ['@1:nedenini', 'fare', 'hata'], ['@1:söyledi', 'kutla', 'hata']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'oyun', art: 0.9, c: [
      'Oyuncu bozuk bir komut yazınca ise, kısa ve nazik bir cevap görüyor.',
      ['Ayrıntısı günlükte, sana kaldı.', null, 0.3],
    ], i: [['@0:komut', 'tikla', 'calistir'], ['@0:nazik', 'fare', 'sohbet'], ['@1:günlükte', 'kutla', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste hatayı yakaladın. Bugün işler tersine dönüyor, hatayı bilerek sen fırlatacaksın.',
      'Yanlış bilgi kapıda dursun, mesajı da anlaşılır olsun. Bir de hangi durumda hata, hangisinde cevap, onu ayıracağız.',
    ], perde: {gorsel: GIRIS(61, 'Zor', 'Fonksiyonun sözleşmesi', [['Yanlış bilgiyi kapıda durdur', '@1:yanlış'], ['Anlaşılır bir hata yaz', '@1:mesajı'], ['Hata mı, cevap mı', '@1:hangi']])}},
    {ad: 'nan', kisim: 'anlat', bolum: 'Sessizce bozulan', gosteri: true, adim: 1, kod: NAN, ortam: {can: 20}, duzen: 'esit', on: 0.5, art: 0.7, c: [
      'Elli altının var. Üstüne görev ödülü, onun üstüne de yüz altın ekleniyor.',
      ['Çalıştırıyorum. Altının NaN olmuş! Sayı değil demek. Üstelik hiçbir satır hata vermedi.', 'Çalıştırıyorum. Altının nan olmuş! Sayı değil demek. Üstelik hiçbir satır hata vermedi.', 0.3],
      'Yedinci satırda ödülün adı eksik yazılmış, boş gelmiş. Sonra eklenen yüz altın da onu kurtaramamış.',
    ], i: [
      ['@0:elli', 'fare', '5:50'], ['@0:görev', 'fare', '7:ODUL'], ['@0:yüz', 'fare', '8:100'], ['@1', 'duzen', 'oyun'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:altının', 'fare', 'sohbet'],
      ['@2', 'duzen', 'esit'], ['@2:yedinci', 'odak', [7]], ['@2:adı', 'isaret', '7:altn'], ['@2:yüz', 'odak', [8]], ['@2:yüz', 'fare', '8:100'],
    ]},
    {ad: 'boya', kisim: 'anlat', bolum: 'Islak boya', gosteri: true, adim: 1, kod: NAN, ortam: {can: 20}, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Elinde ıslak boya var, haberin yok. Kapıyı açtın, çantanı aldın, telefona baktın.',
      'Akşam her yer boya içinde. Peki nereden bulaştı? Geriye doğru bulmak çok zor.',
      ['NaN da böyle bulaşır. Neye eklersen ekle, o da NaN olur. Onu ilk dokunduğu yerde durdurmak gerek.', 'Nan da böyle bulaşır. Neye eklersen ekle, o da nan olur. Onu ilk dokunduğu yerde durdurmak gerek.'],
    ], perde: {gorsel: [
      {t: 'buyuk', y: 60, yazi: 'Islak boya', punto: 100, r: 'mor', an: 6, son: '@1:nereden-6'}, {t: 'buyuk', y: 60, yazi: 'Boya nereden bulaştı?', punto: 100, r: 'pembe', an: '@1:nereden', son: '@2-6'}, {t: 'buyuk', y: 60, yazi: 'NaN da bulaşır', punto: 100, r: 'turuncu', an: '@2'},
      ...[['kapı', '@0:kapıyı'], ['çanta', '@0:çantanı'], ['telefon', '@0:telefona']].map(([ad, an], i) => ({t: 'kutu', x: 260 + i * 540, y: 230, boy: 320, ad, r: ['mavi', 'yesil', 'sari'][i], gir: 4 + i * 2, deger: [[8, 'tertemiz'], [an, 'boyalı!']]})),
      {t: 'parcali', x: 210, y: 830, w: 1500, punto: 70, gir: '@2:neye', goster: '@2:neye', parcalar: [['50 + NaN', 'NaN', '@2:ekle', 'mavi', 'ust'], ['   '], ['NaN + 100', 'yine NaN', '@2:olur', 'pembe', 'ust']]},
    ]}},
    {ad: 'asansor', kisim: 'anlat', bolum: 'Sözleşme', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Asansöre bir kişi fazla bindi. Kalkıp yarı yolda kalmaz. Yerinde durur, öter, nedenini de yazar.',
      'Usta bir fonksiyon da böyle sözleşme yapar. Bana artı bir sayı ver. Vermezsen çalışmam, nedenini söylerim.',
      'O cümlede üç şey olsun. Neredeyim, ne bekledim, ne geldi.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 200, y: 170, boy: 330, ad: 'asansör', r: 'turuncu', gir: 4, deger: [[8, '8 kişi'], ['@0:fazla', '9 kişi'], ['@0:durur', 'DURDU!']]},
      {t: 'kagit', x: 820, y: 60, w: 860, baslik: 'Sözleşme', gir: 8, isler: [['En çok sekiz kişi', '@0:bir'], ['Artı bir sayı ver', '@1:artı'], ['Vermezsen çalışmam', '@1:vermezsen'], ['Nedenini söylerim', '@1:nedenini']], okuma: [[4, '@2']]},
      {t: 'parcali', x: 110, y: 745, w: 1700, punto: 46, gir: '@2', goster: '@2', parcalar: [['throw', 'fırlat', '@2:cümlede', 'mor'], [' new Error("'], ['paraVer: ', 'neredeyim', '@2:neredeyim', 'mavi', 'ust'], ['pozitif sayı olmalı, ', 'ne bekledim', '@2:bekledim', 'yesil'], ['gelen: " + n', 'ne geldi', '@2:geldi', 'pembe', 'ust'], [');']]},
    ]}},
    {ad: 'elma', kisim: 'anlat', bolum: 'Kapıya bir soru', gosteri: true, adim: 1, kod: ACIK, ortam: {can: 20}, duzen: 'esit', on: 0.5, art: 0.7, c: [
      'Bu fonksiyon istediğin kadar elma verir, bir tane de kendinden katar. Beş istiyorum, altı gelmeli.',
      ['Çalıştırıyorum. Elli bir elma! Yine hata yok.', null, 0.3],
      'Çünkü beş tırnak içinde, yani yazı. Yazının yanına bir eklenince toplanmaz, yapışır.',
    ], i: [
      ['@0:elma', 'fare', '3:createItem'], ['@0:katar', 'isaret', '3:n + 1'], ['@0:beş', 'fare', '8:"5"'], ['@1', 'duzen', 'oyun'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:elma', 'etiket', 'hotbar', '51 elma', 'pembe', '@2'], ['@1:hata', 'kutla', 'hotbar'],
      ['@2', 'duzen', 'esit'], ['@2:tırnak', 'isaret', '8:"5"'], ['@2:yapışır', 'fare', '3:n + 1'],
    ]},
    {ad: 'kapi', kisim: 'anlat', gosteri: true, adim: 1, kod: ACIK, ortam: {can: 20, aclik: 20}, duzen: 'kod', on: 0.4, art: 0.9, c: [
      ['Kapıya bir soru koyuyorum. Gelen sayı değilse, throw ile kendi hatamı fırlatıyorum.', 'Kapıya bir soru koyuyorum. Gelen sayı değilse, trov ile kendi hatamı fırlatıyorum.', 0.2],
      ['Aynı yazıyı bir daha gönderiyorum. Bu kez elma yok, benim cümlem var!', null, 0.4],
      ['Çünkü throw fonksiyonu orada bitirir. Alttaki satıra hiç inilmedi, yanlış elma çantaya girmedi.', 'Çünkü trov fonksiyonu orada bitirir. Alttaki satıra hiç inilmedi, yanlış elma çantaya girmedi.'],
    ], i: [
      ['@0:soru', 'ekle', 2, '    if (typeof n !== "number")\n    {'], ['@0:throw', 'ekle', 4, '        throw new Error("elmaVer: sayı değil: " + n);\n    }\n'],
      ['@1', 'duzen', 'esit'], ['@1:gönderiyorum', 'tikla', 'calistir'], ['@1:cümlem', 'fare', 'hata'], ['@1:cümlem', 'kutla', 'hata'], ['@2:throw', 'odak', [5]], ['@2:alttaki', 'odak', [8]], ['@2:alttaki', 'fare', '8:giveItem'],
    ]},
    {ad: 'suzgec', kisim: 'anlat', bolum: 'Süzgeç', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      ['Para için artı sayı lazım. Sıfır ya da daha küçük mü diye sorarsan, ikisi durur. Ama NaN geçip gider.', 'Para için artı sayı lazım. Sıfır ya da daha küçük mü diye sorarsan, ikisi durur. Ama nan geçip gider.'],
      ['Çünkü NaN ile her karşılaştırmanın cevabı hayırdır. Tersinden sor. Sıfırdan büyük değilse, durdur.', 'Çünkü nan ile her karşılaştırmanın cevabı hayırdır. Tersinden sor. Sıfırdan büyük değilse, durdur.'],
      'Yazı olan beş, bu süzgeçten de geçer. Onun için elmadaki soruyu da yanına ekle.',
    ], perde: {gorsel: [
      {t: 'kod', x: 260, y: 70, w: 1400, punto: 58, r: 'pembe', satirlar: ['if (n <= 0)'], an: 6, gizle: '@1:tersinden'}, {t: 'kod', x: 260, y: 70, w: 1400, punto: 58, r: 'yesil', satirlar: ['if (!(n > 0))'], an: '@1:tersinden', goster: '@1:tersinden', gizle: '@2:elmadaki'},
      {t: 'kod', x: 260, y: 70, w: 1400, punto: 58, r: 'yesil', satirlar: [`if (${TAM})`], an: '@2:elmadaki', goster: '@2:elmadaki'},
      {t: 'buyuk', y: 900, yazi: 'Sıfırdan büyük değilse, durdur', punto: 88, r: 'yesil', an: '@1:tersinden', gizle: '@2:elmadaki'}, {t: 'buyuk', y: 900, yazi: 'Ya da türü sayı değilse, durdur', punto: 88, r: 'yesil', an: '@2:elmadaki', goster: '@2:elmadaki'},
      ...[['-5', [['@0:ikisi', 'durdu!']]], ['0', [['@0:ikisi+4', 'durdu!']]], ['NaN', [['@0:geçip', 'geçti!'], ['@1:durdur', 'durdu!']]], ['"5"', [['@2:geçer', 'geçti!'], ['@2:ekle', 'durdu!']]]].map(([ad, d], i) => ({t: 'kutu', x: 180 + i * 410, y: 430, boy: 300, ad, r: ['mavi', 'yesil', 'turuncu', 'mor'][i], gir: 4 + i * 2, deger: [[8, '?'], ...d]})),
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Para veren fonksiyonun kapısına bir süzgeç koy. Pozitif sayı gelmezse, hata fırlatsın.',
      'Mesajında fonksiyonun adı ve gelen değer geçsin.',
    ], i: [['@0:kapısına', 'fare', '1:paraVer'], ['@0:kapısına', 'isaret', '1:paraVer(p, n)'], ['@1:mesajında', 'fare', 'gorev']]},
    // ---- Hata mı, cevap mı ----
    {ad: 'soru', bolum: 'Hata mı, cevap mı', soru: 2, duzen: 'soru', c: ['Kısa bir soru. Kılıç otuz altın, oyuncuda on iki altın var. Parayı harcayan fonksiyon burada ne yapmalı?']},
    {ad: 'alarm', kisim: 'anlat', gosteri: true, adim: 1, kod: C1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Evde süt bitti diye yangın alarmına basmazsın. Bitmiş dersin, alışveriş listesine yazarsın.',
      ['Altının yetmemesi de öyle, her gün olur. Ona hayır demek yeter, yani false döndür.', 'Altının yetmemesi de öyle, her gün olur. Ona hayır demek yeter, yani fols döndür.'],
      ['Alarm, mutfak yanınca çalar. Sayı yerine boş bir şey geldiyse kod yanlış yazılmıştır. İşte orada throw.', 'Alarm, mutfak yanınca çalar. Sayı yerine boş bir şey geldiyse kod yanlış yazılmıştır. İşte orada trov.'],
    ], perde: {gorsel: [
      {t: 'kagit', x: 150, y: 90, w: 760, baslik: 'Her gün olur', gir: 4, isler: [['Süt bitti', '@0:süt'], ['Listeye yaz', '@0:listesine'], ['Altın yetmiyor', '@1:altının']], okuma: [[3, '@1:yeter']]}, {t: 'kagit', x: 1010, y: 90, w: 760, baslik: 'Alarm', gir: 8, isler: [['Süt için çalmaz', '@0:basmazsın'], ['Mutfak yanınca çalar', '@2:mutfak'], ['Sayı yerine boş geldi', '@2:sayı']], okuma: [[3, '@2:yanlış']]},
      {t: 'buyuk', x: 150, y: 610, w: 760, yazi: 'return false', punto: 92, r: 'yesil', an: '@1:false'}, {t: 'buyuk', x: 1010, y: 610, w: 760, yazi: 'throw', punto: 92, r: 'pembe', an: '@2+8'},
      {t: 'buyuk', y: 850, yazi: 'Alarm, kod yanlışsa çalar', punto: 100, r: 'turuncu', an: '@2'},
    ]}},
    // ---- Sınır ----
    {ad: 'sinir', kisim: 'anlat', bolum: 'Oyuncu ne görüyor', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'esit', on: 0.5, art: 0.8, c: [
      'Şimdi oyuncunun gözünden bakalım. Bağış yapacak, ama sayıyı rakamla değil, harflerle yazıyor.',
      ['Gönderiyorum. Fonksiyon sözleşmesini korudu, hatayı fırlattı.', null, 0.3],
      'Oyuncu ise sohbette hiçbir cevap görmüyor. Bağış oldu mu, olmadı mı, bilmiyor.',
    ], i: [['@0:bağış', 'fare', '22:bagisYap'], ['@0:sayıyı', 'fare', '16:message'], ['@1:gönderiyorum', 'tikla', 'calistir'], ['@1:hatayı', 'fare', 'hata'], ['@2:sohbette', 'fare', 'sohbet'], ['@2:bağış', 'etiket', 'sohbet', 'cevap yok', 'pembe']]},
    {ad: 'garson', kisim: 'anlat', bolum: 'Aşçı ile garson', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Lokantada aşçı titizdir. Siparişte eksik varsa fişi geri çevirir, nedenini de üstüne yazar.',
      'Garson o fişi masana getirmez. Sana gülümser, siparişi nasıl vereceğini anlatır.',
      ['Fonksiyonun aşçı, main ise garson. Hatayı main içinde yakala. Oyuncuya kısa bir yol göster, nedenini günlüğe yaz.', 'Fonksiyonun aşçı, meyn ise garson. Hatayı meyn içinde yakala. Oyuncuya kısa bir yol göster, nedenini günlüğe yaz.'],
    ], perde: {gorsel: [
      {t: 'kutu', x: 130, y: 190, boy: 360, ad: 'aşçı', r: 'turuncu', gir: 4, deger: [[8, 'çok titiz'], ['@0:geri', 'EKSİK!'], ['@2:aşçı', 'bagisYap']]}, {t: 'kutu', x: 1430, y: 190, boy: 360, ad: 'garson', r: 'yesil', gir: 6, deger: [[10, 'çok nazik'], ['@1:gülümser', 'buyurun'], ['@2:main', 'main(c)']]},
      {t: 'kagit', x: 610, y: 150, w: 700, baslik: 'Fiş', gir: 8, gizle: '@2', isler: [['Bir çorba', '@0:siparişte'], ['Kaç tane? Yazmıyor!', '@0:nedenini']], okuma: [[2, '@0:üstüne']]},
      {t: 'kagit', x: 610, y: 150, w: 700, baslik: 'main yakalayınca', gir: '@2', goster: '@2', isler: [['Oyuncuya kısa yol', '@2:oyuncuya'], ['Günlüğe nedeni', '@2:nedenini']]},
      {t: 'buyuk', y: 820, yazi: 'İçeride sert, dışarıda nazik', punto: 100, r: 'mavi', an: '@1:gülümser', gizle: '@2'}, {t: 'buyuk', y: 820, yazi: 'Aşçı fırlatır, garson karşılar', punto: 96, r: 'sari', an: '@2', goster: '@2'},
    ]}},
    {ad: 'karsila', kisim: 'anlat', gosteri: true, adim: 1, kod: KAPALI, ortam: {can: 20}, duzen: 'kod', on: 0.4, art: 0.9, c: [
      ['Elma örneğinde yapalım. Aşçıya dokunmuyorum, çağrıyı garsonun içinde sarıyorum.', null, 0.2],
      ['Yakalayınca iki satır. Oyuncuya ne yapacağını söylüyorum, günlüğe de hatanın kendi mesajını yazıyorum.', null, 0.3],
      ['Çalıştırıyorum. Oyuncuya yol, bana neden! Uyarı düzeyinde, çünkü kod sağlam, bozuk olan gelen bilgi.', null, 0.4],
    ], i: [
      ['@0:aşçıya', 'fare', '1:elmaVer'], ['@0:çağrıyı', 'ekle', 12, '    try\n    {'], ['@0:garsonun', 'arasina', 15, 'elmaVer', '    '], ['@0:sarıyorum', 'ekle', 15, '    }\n    catch (e)\n    {'], ['@1:oyuncuya', 'ekle', 18, '        c.send("§cElma sayısını rakamla yaz.");'], ['@1:günlüğe', 'ekle', 19, '        ' + UYAR + '\n    }'],
      ['@2', 'duzen', 'oyun'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:yol', 'fare', 'sohbet'], ['@2:neden', 'kutla', 'sohbet'],
    ]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'kod', c: ['Bağış scriptine dönelim. Oyuncunun yazdığı bilgi, hangi satırdan içeri giriyor? Üstüne dokun.'],
      dokun: {dogru: ['16:parca = String(c.getValue("message")).trim().split(" ");'], yakin: ['22:' + CAGRI[0], '18:if (parca[0] !== "!bagis") return;'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Bağış çağrısını sar. Oyuncu bozuk yazınca, komutun nasıl kullanıldığını görsün.',
      'Hatanın mesajını da günlüğe uyarı olarak yaz.',
    ], i: [['@0:bağış', 'fare', '22:bagisYap'], ['@0:bağış', 'isaret', '22:' + CAGRI[0]], ['@0:nasıl', 'fare', 'gorev'], ['@1:uyarı', 'fare', 'gorev']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      ['Toparlayalım. Yanlış bilgiyi kapıda throw durdurur.', 'Toparlayalım. Yanlış bilgiyi kapıda trov durdurur.'],
      'Mesajın nerede olduğunu, ne beklediğini ve ne geldiğini söyler.',
      'Olağan bir olmadı için hata yok, cevap var.',
      ['Hatayı da main içinde karşıla. Oyuncuya kısa, günlüğe ayrıntılı.', 'Hatayı da meyn içinde karşıla. Oyuncuya kısa, günlüğe ayrıntılı.'],
    ], perde: {gorsel: OZET([['Yanlış bilgiyi kapıda throw durdurur.', '@0:yanlış'], ['Nerede, ne bekledim, ne geldi.', '@1'], ['Olağan "olmadı" için return false.', '@2'], ['Hatayı main içinde karşıla.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık fonksiyonların yanlış bilgiyi kapıdan çeviriyor. Eline sağlık! Sıradaki derste bu sarma işini tek bir fonksiyona yaptıracağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-eksi', hicsohbet: 's1-ters'},
      durum: [
        {hata: null, kod: 'isInteger', ad: 's1-yeni', yer: '~isInteger', yazi: 'typeof n !== "number"'}, {hata: true, kod: '\\bthrow\\b', ad: 's1-ters', yer: '~if'}, {yok: '\\bthrow\\b', kod: 'new Error', ad: 's1-atilmadi', yer: '~new Error', yazi: 'throw new Error("...")'}, {yok: '\\b(throw|if|return)\\b', ad: 's1-ayni', yer: '~function paraVer'}, {yok: '\\bthrow\\b', ad: 's1-sessiz', yer: '~if'},
        {neden: 'hata fırlatmadı', kod: '\\bcatch\\b', ad: 's1-yakaladin', yer: '~catch'}, {neden: 'hata fırlatmadı', kod: '\\bthrow\\b', yok: '\\bthrow\\b[\\s\\S]*function\\s+main', ad: 's1-mainde', yer: '~throw'}, {neden: '-5\\) hata fırlatmadı', kod: '\\btypeof\\b', ad: 's1-tur', yer: '~typeof', iyi: true, yazi: '!(n > 0) || ...'},
        {neden: '-5\\) hata fırlatmadı', ad: 's1-eksi', yer: '~if', yazi: '!(n > 0)'}, {neden: '(undefined|NaN)\\) hata fırlatmadı', ad: 's1-nan', yer: '~if', yazi: '!(n > 0)'}, {neden: 'yazısı\\) hata fırlatmadı', kod: 'n\\s*<=?\\s*\\d', yok: 'isNaN|!\\(\\s*n\\s*>', ad: 's1-nan', yer: '~if', yazi: '!(n > 0)'}, {neden: 'yazısı\\) hata fırlatmadı', ad: 's1-yazi', yer: '~if', iyi: true, yazi: '|| typeof n !== "number"'}, {neden: ' 0\\) hata fırlatmadı', ad: 's1-sifir', yer: '~if', iyi: true},
        {neden: 'bakiyeyi değiştirmiş', ad: 's1-gec', yer: '~throw'}, {neden: 'Hata mesajı: "undefined"', ad: 's1-duz', yer: '~throw', yazi: 'throw new Error("...")'}, {neden: 'Hata mesajı', yok: 'Error\\(\\s*["\'][^"\']*paraVer', ad: 's1-adsiz', yer: '~throw', iyi: true}, {neden: 'Hata mesajı', ad: 's1-gelen', yer: '~throw', iyi: true, yazi: '... gelen: " + n'},
      ],
    },
    2: {dogru: ['s2-dogru'], soru: ['s2-firlat', 's2-dogru', 's2-sus']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-yazi', hicsohbet: 's3-yazi'},
      durum: [
        {yok: '\\btry\\b', neden: 'warning olarak', ad: 's3-kontrol', yer: '~bagisYap(p, N'}, {hata: null, yok: '\\btry\\b', ad: 's3-ayni', yer: '~bagisYap(p, N'}, {hata: true, kod: '(try|catch)[^{]*\\{[^}]*\\}\\s*else', ad: 's3-ayrik', yer: '~else'}, {hata: true, yok: '\\b(catch|finally)\\b', ad: 's3-catchsiz', yer: '~try'},
        {hata: null, kod: 'mappet\\s*\\.\\s*(warning|error|info)|getLogger\\s*\\.', ad: 's3-cagri', yer: '~mappet.', yazi: UYAR}, {neden: 'yazınca "[^"]*yetmiyor', ad: 's3-icte', yer: '~catch'}, {neden: 'bagis on', kod: 'catch\\s*\\(\\w+\\)\\s*\\{\\s*\\}', ad: 's3-bos', yer: '~catch'}, {neden: 'bagis on', kod: 'send\\([^;]*\\be\\.message', ad: 's3-ham', yer: '~e.message', yazi: KULLANIM},
        {neden: 'bagis on', ad: 's3-yazi', yer: '~catch', yazi: KULLANIM}, {neden: 'warning olarak', yok: 'getLogger', ad: 's3-gunluksuz', yer: '~catch', iyi: true}, {neden: 'warning olarak', ad: 's3-duzey', yer: '~getLogger', iyi: true, yazi: UYAR}, {neden: 'sonrası altın', ad: 's3-iki', yer: '~bagisYap(p, N'}, {neden: 'yetmemesi', ad: 's3-yetmez', yer: '~else'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Sınır burası. Dışarıdan gelen yazı bu satırdan giriyor, ne yazıldığını kimse bilemez.'], i: [['@0:dışarıdan', 'fare', '16:message']]},
    'dokun-yakin': {c: ['Burada bilgi çoktan içeride, kullanılıyor. Yazının oyuncudan alındığı satırı ara.'], i: [['@0:yazının', 'fare', '15:getSubject']]},
    'dokun-uzak': {c: ['Bu satır oyuncunun ne yazdığını görmüyor. Sohbet mesajını okuyan satır hangisi?'], i: [['@0:sohbet', 'fare', '15:getSubject']]},
    // 1: kapıdaki süzgeç
    's1-dogru': {c: ['Bakiye temiz kaldı, hata da nedenini kendi söylüyor. Günlükte bu cümleyi görünce aramana gerek yok!'], i: [['@0', 'kutla', 'oyun'], ['@0:nedenini', 'fare', '5:Error']]},
    's1-ayni': {c: ['Fonksiyon şimdi ne gelse kabul ediyor, eksi beşi bile. En üstüne bir soru koy.'], i: [['@0:üstüne', 'isaret', '$yer']]},
    's1-yeni': {c: ["Bu emir yeni JavaScript'te var, Mappet'in motorunda yok. Elmadaki tür sorusunu kullan.", 'Bu emir yeni cavaskriptte var, mappetin motorunda yok. Elmadaki tür sorusunu kullan.'], i: [['@0', 'isaret', '$yer']]},
    's1-ters': {c: ['Yirmi doğru bir sayı, onu da geri çevirdin. Soruyu tersine çevir, büyük değilse fırlatsın.'], i: [['@0:soruyu', 'isaret', '$yer']]},
    's1-atilmadi': {c: ['Hatayı hazırlamışsın, ama elinde duruyor. Başına fırlatan sözcüğü yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-sessiz': {c: ['Yanlış sayı durdu, ama çağıran bunu duymadı. Sessizce çıkmak yerine hata fırlat.'], i: [['@0', 'isaret', '$yer']]},
    's1-yakaladin': {c: ['Fırlattığın hatayı aynı yerde kendin yakalamışsın, dışarı çıkmıyor. Burada yalnız fırlat, yakalamak çağıranın işi.'], i: [['@0', 'isaret', '$yer']]},
    's1-mainde': {c: ['Soru yanlış kapıda duruyor. Başka bir script de para verebilir. Soruyu para veren fonksiyonun içine taşı.'], i: [['@0', 'isaret', '$yer'], ['@0:para', 'fare', '1:paraVer']]},
    's1-tur': {c: ['Tür sorusu tamam. Ama eksi beş de bir sayı, o yüzden geçti. Yanına sıfırdan büyük mü sorusunu ekle.'], i: [['@0:yanına', 'isaret', '$yer']]},
    's1-eksi': {c: ['Eksi beş kapıdan geçti, yani para verirken altın azaldı. Sıfırdan büyük değilse fırlatsın.'], i: [['@0:sıfırdan', 'isaret', '$yer']]},
    's1-nan': {c: ['Boş değer ve NaN süzgeçten kaçtı. Soruyu tersinden kur, sıfırdan büyük değilse fırlat.', 'Boş değer ve nan süzgeçten kaçtı. Soruyu tersinden kur, sıfırdan büyük değilse fırlat.'], i: [['@0:soruyu', 'isaret', '$yer']]},
    's1-yazi': {c: ['Çok az kaldı! Yazı olan beş geçti, o da altının yanına yapışır. Tür sorusunu da ekle.'], i: [['@0:tür', 'isaret', '$yer']]},
    's1-sifir': {c: ['Eksiler takılıyor, sıfır geçiyor. Sıfır altın vermek de yanlış bir çağrı. Süzgeç onu da tutsun.'], i: [['@0:süzgeç', 'isaret', '$yer']]},
    's1-gec': {c: ['Hata fırlıyor, ama para çoktan yazılmış. Soruyu yukarı taşı, yazan satırdan önce sorulsun.'], i: [['@0:soruyu', 'isaret', '$yer'], ['@0:yazan', 'fare', '3:var s']]},
    's1-duz': {c: ['Düz bir yazı fırlatmışsın, onun mesaj cebi yok. Yazıyı bir hata nesnesinin içine koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-adsiz': {c: ['Süzgeç sağlam! Mesaj ise hangi fonksiyondan geldiğini söylemiyor. Başına fonksiyonun adını yaz.'], i: [['@0:başına', 'isaret', '$yer']]},
    's1-gelen': {c: ['Süzgeç sağlam! Mesajda ne geldiği yok. Sonuna gelen değeri de ekle.'], i: [['@0:sonuna', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Denetim fonksiyonun ilk satırında olsun. Sayı sıfırdan büyük değilse, hata fırlat.'], i: [['@0:ilk', 'fare', '3:var s']]},
    's1-ipucu2': {c: ['Yazı olan beş de sıfırdan büyük sayılır. Yanına ya da ile, türü sayı değilse diye ekle.'], i: [['@0:türü', 'fare', '1:n)']]},
    's1-goster': {gosteri: true, kod: B1, duzen: 'kod', c: [
      ['Kapıya soruyu koyuyorum. Sıfırdan büyük değilse, ya da sayı değilse.', null, 0.2], ['Hatayı fırlatıyorum. Nerede, ne bekledim, ne geldi.', null, 0.2], ['Yirmiyle deniyorum. Doğru sayı eskisi gibi geçiyor!', null, 0.3],
    ], i: [['@0:soruyu', 'ekle', 2, `    if (${TAM})\n    {`], ['@1:hatayı', 'ekle', 4, '        ' + FIRLAT + '\n    }\n'], ['@2', 'duzen', 'esit'], ['@2:deniyorum', 'tikla', 'calistir'], ['@2:geçiyor', 'fare', 'sohbet'], ['@2:geçiyor', 'kutla', 'sohbet']]},
    // 2: hata mı, cevap mı
    's2-firlat': {c: ['Altının yetmemesi her gün olur. Hata fırlatırsan, çağıran herkes onu yakalamak zorunda kalır.']},
    's2-dogru': {c: ['Evet. Beklenen bir olmadı, cevapla anlatılır. Çağıran da kılıcı vermez.']},
    's2-sus': {c: ['Susarsa, çağıran paranın düştüğünü sanır. Kılıç da bedavaya gider.']},
    // 3: sınırda karşıla
    's3-dogru': {c: ['İçeride sert, dışarıda nazik! Oyuncu yolunu gördü, nedeni de günlükte seni bekliyor.'], i: [['@0', 'kutla', 'sohbet'], ['@0:oyuncu', 'fare', 'sohbet']]},
    's3-ayni': {c: ['Fonksiyon hatayı fırlattı, onu karşılayan yok. Bağış çağrısını bir sigortanın içine al.'], i: [['@0:bağış', 'isaret', '$yer']]},
    's3-kontrol': {c: ['Yazıyı baştan süzmüşsün, oyuncu cevabını alıyor. Ama nedeni günlüğe düşmedi. Çağrıyı sar, hatanın mesajını yaz.'], i: [['@0:çağrıyı', 'isaret', '$yer']]},
    's3-ayrik': {c: ['Eğer ile değilse birbirinden ayrı düşmüş. İkisini birlikte aynı bloğun içine al.'], i: [['@0', 'isaret', '$yer']]},
    's3-catchsiz': {c: ['Sarmışsın, ama hatayı eline alan yok. Altına yakalayan bloğu da yaz.'], i: [['@0', 'isaret', '$yer']]},
    's3-cagri': {c: ['Günlüğü eline almadan yazamazsın. Araya günlüğü getiren emri koy, parantezleriyle.'], i: [['@0', 'isaret', '$yer']]},
    's3-icte': {c: ['Aşçı kendi hatasını yutmuş, garson da altın yetmedi sanıyor. Yakalama işini çağıran tarafa taşı.'], i: [['@0', 'isaret', '$yer'], ['@0:çağıran', 'fare', 'sohbet']]},
    's3-bos': {c: ['Hata yakalandı, ama oyuncu hâlâ sessizliğe bakıyor. Yakalayan bloğun içine kullanım yazısını koy.'], i: [['@0:yakalayan', 'isaret', '$yer'], ['@0:oyuncu', 'fare', 'sohbet']]},
    's3-ham': {c: ['Bu cümle senin için, oyuncu fonksiyon adından bir şey anlamaz. Ona komutun nasıl yazılacağını söyle.'], i: [['@0', 'isaret', '$yer']]},
    's3-yazi': {c: ['Harfle yazınca oyuncu kullanım yazısını görmeli. Yakalayan blokta ona komutun doğru halini gönder.'], i: [['@0:yakalayan', 'isaret', '$yer']]},
    's3-gunluksuz': {c: ['Oyuncu cevabını aldı! Şimdi sıra sende. Hatanın mesajını günlüğe uyarı olarak yaz.'], i: [['@0:hatanın', 'isaret', '$yer']]},
    's3-duzey': {c: ['Oyuncu cevabını aldı! Kod sağlam, yalnız gelen bilgi bozuk. O yüzden günlükte uyarı düzeyi yeter.'], i: [['@0:günlükte', 'isaret', '$yer']]},
    's3-iki': {c: ['Yirmi yazınca altın yanlış düştü. Bağış fonksiyonu bir kez çağrılmalı, sonucu orada sorulmalı.'], i: [['@0:bağış', 'isaret', '$yer']]},
    's3-yetmez': {c: ['Altının yetmemesi olağan iş, süt bitti gibi. Oyuncuya söylemen yeter, günlüğe yazma.'], i: [['@0', 'isaret', '$yer']]},
    's3-ipucu': {c: ['Eğer ve değilse satırlarını birlikte sar. Altına yakalayan blok gelsin.'], i: [['@0:eğer', 'fare', '22:if'], ['@0:değilse', 'fare', '23:else']]},
    's3-ipucu2': {c: ['Yakalayan blokta iki satır var. Oyuncuya kullanım yazısı, günlüğe hatanın mesajı.'], i: [['@0:oyuncuya', 'fare', 'gorev']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, duzen: 'kod', c: [
      ['Çağrının iki satırını birlikte sarıyorum.', null, 0.2], ['Yakalayınca oyuncuya kullanım, günlüğe neden.', null, 0.2], ['Bozuk komutu gönderiyorum. Oyuncu artık cevap alıyor!', null, 0.3],
    ], i: [
      ['@0:çağrının', 'ekle', 21, '    try\n    {'], ['@0:iki', 'arasina', 24, 'if', '    '], ['@0:birlikte', 'arasina', 25, 'else', '    '], ['@1:yakalayınca', 'ekle', 25, '    }\n    catch (e)\n    {'], ['@1:kullanım', 'ekle', 28, '        ' + KULLANIM], ['@1:günlüğe', 'ekle', 29, '        ' + UYAR + '\n    }'],
      ['@2', 'duzen', 'oyun'], ['@2:gönderiyorum', 'tikla', 'calistir'], ['@2:cevap', 'fare', 'sohbet'], ['@2:cevap', 'kutla', 'sohbet'],
    ]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-yeni', K1('!Number.isInteger(n)', FIRLAT)], ['s1-ters', K1('n > 0', FIRLAT)], ['s1-atilmadi', K1(TAM, FIRLAT.replace('throw ', ''))], ['s1-sessiz', K1(TAM, 'p.send("Olmaz");', 'return;')], ['s1-yakaladin', PARA([...BLOK('try', ...BLOK(`if (${TAM})`, FIRLAT)), ...BLOK('catch (e)', 'mappet.getLogger().error(e.message);'), '', ...GOVDE], 'paraVer(p, 20);')],
      ['s1-mainde', PARA(GOVDE, 'var n = 20;', '', ...BLOK(`if (${TAM})`, FIRLAT), '', 'paraVer(p, n);')], ['s1-tur', K1('typeof n !== "number"', FIRLAT)], ['s1-eksi', K1('n === undefined', FIRLAT)], ['s1-nan', K1('n <= 0', FIRLAT)], ['s1-yazi', K1('!(n > 0)', FIRLAT)], ['s1-sifir', K1('!(n >= 0) || typeof n !== "number"', FIRLAT)], ['s1-gec', PARA([...GOVDE, '', ...BLOK(`if (${TAM})`, FIRLAT)], 'paraVer(p, 20);')],
      ['s1-duz', K1(TAM, 'throw "paraVer: gelen " + n;')], ['s1-adsiz', DEG(C1, '"paraVer: miktar', '"Miktar')], ['s1-gelen', DEG(C1, ', gelen: " + n', '"')], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [['s2-firlat', 0], ['s2-sus', 2], ['s2-dogru', 1]],
    3: [
      ['s3-ayni', B3], ['s3-kontrol', BAGIS(YAP, ...BLOK('if (isNaN(parca[1]))', KULLANIM, 'return;'), '', ...CAGRI)], ['s3-ayrik', BAGIS(YAP, ...BLOK('try', CAGRI[0]), CAGRI[1], ...BLOK('catch (e)', KULLANIM, UYAR))], ['s3-catchsiz', BAGIS(YAP, ...BLOK('try', ...CAGRI))], ['s3-cagri', K3(KULLANIM, 'mappet.warning(e.message);')], ['s3-icte', BAGIS([...BLOK('try', ...YAP), ...BLOK('catch (e)', UYAR, 'return false;')], ...CAGRI)],
      ['s3-bos', K3()], ['s3-ham', K3('p.send(e.message);', UYAR)], ['s3-yazi', K3('p.send("Olmadı.");', UYAR)], ['s3-gunluksuz', K3(KULLANIM)], ['s3-duzey', K3(KULLANIM, UYAR.replace('warning', 'error'))], ['s3-iki', BAGIS(YAP, ...BLOK('try', 'bagisYap(p, Number(parca[1]));', '', ...CAGRI), ...BLOK('catch (e)', KULLANIM, UYAR))],
      ['s3-yetmez', DEG(C3, 'else p.send("§cAltının yetmiyor.");', 'else { p.send("§cAltının yetmiyor."); mappet.getLogger().warning("yetmedi"); }')], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
