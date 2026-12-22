// 24. ders: envanterin gözlerini oku, gez, say, eksikleri söyle. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const F = (bas, ...ic) => [`function ${bas}`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'];
const DON = (uc, ...ic) => [`for (${uc})`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'];
// 1. adım
const ANA1 = (...s) => F('main(c)', 'var p = c.getSubject(),', '    env = p.getInventory();', '', ...s), KIMLIK = 'yigin.getItem().getId() + " x" + yigin.getCount()', G0 = 'yaz(p, env.getStack(0));', G1 = 'yaz(p, env.getStack(1));';
const K1 = (yazi, ...s) => [...F('yaz(p, yigin)', `p.send(${yazi});`), '', ...ANA1(...(s.length ? s : [G0, G1]))], B1 = K1('"eşya"', G0), C1 = K1(KIMLIK);
// 2. adım
const SART = 'if (yigin.getItem().getId() === id) toplam += yigin.getCount();', NOT = '// kimliği id ise adedini toplama ekle';
const SAY = (...ic) => F('esyaSay(p, id)', 'var env = p.getInventory(),', '    toplam = 0;', '', ...DON('var i = 0; i < env.size(); i++', 'var yigin = env.getStack(i);', '', ...ic), '', 'return toplam;');
const K2 = (...ic) => [...SAY(...ic), '', ...F('main(c)', 'var p = c.getSubject();', '', 'p.send("§bElmas: §f" + esyaSay(p, "minecraft:diamond"));', 'p.send("§6Ekmek: §f" + esyaSay(p, "minecraft:bread"));')], B2 = K2(NOT), C2 = K2(SART);
// 3. adım
const ISTEK = ['var ISTEK = [', '    { ad: "Elmas", id: "minecraft:diamond", adet: 5 },', '    { ad: "Çubuk", id: "minecraft:stick", adet: 1 }', '];'], ELDE = '    eldeki = esyaSay(p, m.id);', SATIR = 'p.send(m.ad + ": " + eldeki + " / " + m.adet);', EKSIK = 'if (eldeki < m.adet) tamam = false;';
const K3 = (...ic) => [...ISTEK, '', ...SAY(SART), '', ...F('main(c)', 'var p = c.getSubject(),', '    tamam = true;', '', ...DON('var i = 0; i < ISTEK.length; i++', ...ic), '', 'p.send(tamam ? "§aHazırsın!" : "§cEksiğin var.");')], B3 = K3('var m = ISTEK[i];'), Y3 = (...s) => K3('var m = ISTEK[i],', ELDE, '', ...s), C3 = Y3(SATIR, '', EKSIK);
// Gösterilerin kodları
const GOZ = F('main(c)', 'var p = c.getSubject(),', '    env = p.getInventory(),', '    yigin = env.getStack(2);', ''), GOZ2 = F('main(c)', 'var p = c.getSubject(),', '    env = p.getInventory(),', '    yigin = env.getStack(2);', '', 'p.send(yigin.getItem().getId());', 'p.send("Adet: " + yigin.getCount());');
const DOLU = F('main(c)', 'var p = c.getSubject(),', '    env = p.getInventory(),', '    dolu = 0;', '', ...DON('var i = 0; i < env.size(); i++', 'var yigin = env.getStack(i);', ''), '', 'p.send("Dolu göz: " + dolu);');
const NOTLAR = ['var NOTLAR = [80, 40, 90];', '', ...F('main(c)', 'var p = c.getSubject(),', '    gecti = true;', '', ...DON('var i = 0; i < NOTLAR.length; i++', 'p.send("Not: " + NOTLAR[i]);'), '', 'p.send(gecti ? "§aHepsi geçti." : "§cKalan var.");')];
const E1 = {esyalar: [['diamond', 5], ['bread', 12]]}, E2 = {esyalar: [['diamond', 5], ['bread', 12], null, ['diamond', 3]]}, E3 = {esyalar: [['diamond', 3], ['bread', 1]]}, EG = {esyalar: [['apple', 7], ['stick', 2], ['emerald', 4]]}, TAM = {esyalar: [['diamond', 5], ['stick', 1]]};
// Büyük eşya çubuğu: gözler 318'den başlar, 142.6 geniş
const CUBUK = (o) => ({t: 'oyun', x: 160, y: 70, w: 1600, h: 520, olcek: 2.3, karart: 0.45, elde: [[0, null]], bak: [[0, 0.3, 3, -8, 2]], ...o}), GX = (i) => 318 + i * 142.6, NUM = (i, an, o) => ({t: 'buyuk', x: GX(i), w: 142.6, y: 606, yazi: String(i), punto: 64, an, ...o});

export default ders({
  slug: 'envanteri-oku', no: 24, seviye: 'orta', baslik: 'Envanteri oku',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: C3, ortam: E3, duzen: 'oyun', on: 0.9, art: 0.7, c: [
      'Bu dersin sonunda, oyuncunun çantasına bakıp neyin eksik olduğunu söyleyen bir demircin olacak.',
      ['Çalıştırıyorum. Elmas üç tane, beş lazım. Çubuk ise hiç yok.', null, 0.2],
    ], i: [['@0:çantasına', 'fare', 'hotbar'], ['@0:söyleyen', 'duzen', 'esit'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:elmas', 'fare', 'sohbet']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: C3, ortam: TAM, duzen: 'esit', art: 0.9, c: [
      ['Şimdi aynı kod, dolu bir çantayla. Hazırsın dedi! Bunu birazdan sen yazacaksın.', null, 0.2],
    ], i: [['@0:dolu', 'fare', 'hotbar'], ['@0:çantayla', 'tikla', 'calistir'], ['@0:hazırsın', 'kutla', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: E1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Şimdiye kadar hep eşya verdik. Görev de market de, oyuncuda ne olduğunu sayabilmeyi ister.',
      'Bir gözü okuyacağız, bütün gözleri gezip sayacağız, sonra eksikleri tek tek söyleyeceğiz.',
      'Kaç elması var diyen hazır bir emir yok. Onu bugün sen yazıyorsun.',
    ], perde: {gorsel: GIRIS(24, 'Orta', 'Envanteri oku', [['Bir gözü okumak', '@1:bir'], ['Hepsini gezip saymak', '@1:bütün'], ['Eksikleri tek tek söylemek', '@1:sonra']])}},
    {ad: 'gozler', bolum: 'Numaralı gözler', gosteri: true, adim: 1, kod: B1, ortam: E1, duzen: 'tahta', on: 0.6, art: 0.7, c: [
      'Envanteri spor salonundaki dolaplar gibi düşün. Her gözün bir numarası var ve sayma sıfırdan başlıyor.',
      'Altta gördüğün dokuz göz, sıfırdan sekize kadar. Otuz beşe kadar olanlar çanta. En sonda da zırh ve ikinci el var.',
    ], perde: {gorsel: [
      CUBUK({ad: 'Eşya çubuğu', esyalar: [[0, 'diamond', 4, 5], [1, 'bread', 10, 12], [3, 'diamond', 16, 3]]}),
      ...Array.from({length: 9}, (_, i) => NUM(i, `@0:numarası+${i * 6}`, {r: 'sari'})),
      ...[['0 ile 8', 'ekranın altı', '@1:altta', 'sari'], ['9 ile 35', 'çanta', '@1:otuz', 'mavi'], ['36 ile 40', 'zırh ve ikinci el', '@1:zırh', 'turuncu']].map(([yazi, alt, an, r], i) => ({t: 'buyuk', x: 120 + i * 570, w: 540, y: 770, yazi, punto: 96, alt, altAn: an, an, r})),
    ]}},
    {ad: 'yigin', gosteri: true, adim: 1, kod: GOZ, ortam: EG, duzen: 'tahta', on: 0.5, art: 0.7, c: [
      'Her gözde bir yığın durur. Ona iki şey sorabilirsin.',
      'İçindeki eşya ne? Bunun cevabı eşyanın kimliği. Bir de, kaç tane? O da yığının adedi.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 190, y: 250, boy: 430, ad: 'yigin', gir: 4, r: 'mavi', deger: [['@0:yığın', '5 elmas']]},
      {t: 'kod', x: 800, y: 210, w: 960, punto: 58, an: '@1', r: 'yesil', satirlar: ['yigin.getItem().getId()']}, {t: 'buyuk', x: 800, w: 960, y: 385, yazi: '"minecraft:diamond"', punto: 70, kod: true, r: 'sari', an: '@1:cevabı'},
      {t: 'kod', x: 800, y: 590, w: 960, punto: 58, an: '@1:kaç', r: 'turuncu', satirlar: ['yigin.getCount()']}, {t: 'buyuk', x: 800, w: 960, y: 760, yazi: '5', punto: 130, kod: true, r: 'mor', an: '@1:yığının'},
    ]}},
    {ad: 'goz-yap', bolum: 'Bir gözü oku', gosteri: true, adim: 1, kod: GOZ, ortam: EG, duzen: 'esit', on: 0.5, art: 0.6, c: [
      'Üstümde elma, çubuk ve zümrüt var. Üçüncü gözü aldım, numarası iki.',
      ['Kimlik iki adımda geliyor. Yığından eşyayı, eşyadan kimliği istiyorum.', null, 0.2],
      ['Adedi ise yığının kendisi söylüyor.', null, 0.2],
      ['Bak, kimlik minecraft ile başlıyor. Baştaki kısmı yazmadan karşılaştırırsan hiçbir zaman tutmaz.', 'Bak, kimlik maynkraft ile başlıyor. Baştaki kısmı yazmadan karşılaştırırsan hiçbir zaman tutmaz.', 0.2],
    ], i: [
      ['@0:elma', 'fare', 'hotbar'], ['@0:üçüncü', 'fare', '5:getStack(2)'], ['@0:numarası', 'etiket', '5:2', 'üçüncü göz', 'turuncu', '@1'], ['@1:yığından', 'ekle', 6, '    p.send(yigin.getItem().getId());'], ['@2:adedi', 'ekle', 7, '    p.send("Adet: " + yigin.getCount());'],
      ['@3', 'tikla', 'calistir'], ['@3:kimlik', 'fare', 'sohbet'], ['@3:baştaki', 'fare', '7:getId()'],
    ]},
    {ad: 'bos', gosteri: true, adim: 1, kod: GOZ2, ortam: EG, duzen: 'esit', on: 0.3, art: 0.7, c: [
      ['Peki boş bir göze bakarsam? Yine bir yığın geliyor, ama içi hava, adedi sıfır.', null, 0.2],
    ], i: [['@0:boş', 'degistir', 5, '2', '7'], ['@0:yine', 'tikla', 'calistir'], ['@0:hava', 'fare', 'sohbet']]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 1, kod: GOZ2, ortam: EG, duzen: 'kod', c: ['Küçük bir deneme. Kaç tane olduğunu hangi emir söylüyor? Üstüne dokun.'],
      dokun: {dogru: ['8:yigin.getCount()'], yakin: ['7:yigin.getItem().getId()'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-kimlik', baska: 'dokun-uzak'}}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      ['Sıra sende. İlk iki gözü yaz. Kimliği, bir boşluk, sonra x ve hemen yanında adedi.', 'Sıra sende. İlk iki gözü yaz. Kimliği, bir boşluk, sonra iks ve hemen yanında adedi.'],
      'Üstteki fonksiyonun içini düzelt, altta da onu ikinci göz için bir daha çağır.',
    ], i: [['@0:ilk', 'fare', 'hotbar'], ['@0:kimliği', 'fare', 'gorev'], ['@1:üstteki', 'fare', '3:"eşya"'], ['@1:üstteki', 'isaret', '3:"eşya"'], ['@1:altta', 'fare', '11:yaz']]},
    {ad: 'cep', bolum: 'Gez ve topla', gosteri: true, adim: 2, kod: B2, ortam: E2, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Elmasların hepsi tek gözde durmayabilir. Ceplerindeki bozuk parayı sayar gibi, her göze tek tek bakacağız.',
      'Sayaç sıfırdan başlıyor. İlk gözde beş elmas var, ekle. Ekmek aradığımız değil, geç. Boş gözü de geç. Üç elmas daha, etti sekiz.',
      'Cevabı da en sonda ver, bütün gözler bitince.',
    ], perde: {gorsel: [
      CUBUK({ad: 'Aranan: elmas', esyalar: [[0, 'diamond', 4, 5], [1, 'bread', 10, 12], [3, 'diamond', 16, 3]]}),
      ...[[0, '+5', '@1:beş', 'yesil'], [1, 'geç', '@1:ekmek', 'pembe'], [2, 'geç', '@1:boş', 'pembe'], [3, '+3', '@1:üç', 'yesil']].map(([i, yazi, an, r]) => NUM(i, an, {yazi, r, punto: 66})),
      {t: 'kutu', x: 1180, y: 650, boy: 300, ad: 'toplam', gir: '@0:ceplerindeki', goster: '@0:ceplerindeki', deger: [['@1:sıfırdan', '0'], ['@1:ekle', '5'], ['@1:etti', '8']]},
      {t: 'kod', x: 300, y: 790, w: 760, punto: 66, an: '@2', r: 'yesil', satirlar: ['return toplam;']},
    ]}},
    {ad: 'say-yap', gosteri: true, adim: 2, kod: DOLU, ortam: E2, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['İskeleti görelim. Kaç göz olduğunu size emri söylüyor, döngü hepsine uğruyor.', 'İskeleti görelim. Kaç göz olduğunu sayz emri söylüyor, döngü hepsine uğruyor.'],
      ['Göz boş değilse, sayacı bir artırıyorum.', null, 0.2],
      ['Üç dolu göz buldu, doğru. Ama dikkat, bu gözleri saydı, eşyaları değil.', null, 0.2],
      'Eşya sayarken bir eklemek yetmez. Yığının adedini eklemen gerekir.',
    ], i: [
      ['@0:kaç', 'fare', '7:env.size()'], ['@0:döngü', 'odak', [7, 8, 9, 10, 11]], ['@0:uğruyor', 'fare', '9:getStack(i)'], ['@1', 'odak', null], ['@1:göz', 'ekle', 9, '\n        if (!yigin.isEmpty()) dolu++;'], ['@2:üç', 'tikla', 'calistir'], ['@2:doğru', 'fare', 'sohbet'], ['@2:gözleri', 'fare', 'hotbar'],
      ['@3:bir', 'fare', '11:dolu++'], ['@3:bir', 'isaret', '11:dolu++', '@son'],
    ]},
    {ad: 'sira2', bolum: 'Elmasları say', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Bu fonksiyon, verilen eşyadan toplam kaç tane olduğunu bulsun.',
      'Döngü hazır, içine tek bir soru gerekiyor. Kimliği aradığım mı? Öyleyse adedini toplama ekle.',
    ], i: [['@0:fonksiyon', 'fare', '1:esyaSay'], ['@0:verilen', 'fare', '1:id'], ['@1:içine', 'fare', '10:// kimliği'], ['@1:içine', 'isaret', '10:// kimliği id ise adedini toplama ekle']]},
    {ad: 'istek', bolum: 'Yetiyor mu', gosteri: true, adim: 3, kod: B3, ortam: E3, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Şimdi demirci olalım. Kılıç için beş elmas ve bir çubuk istiyoruz.',
      'Bavul hazırlarken yaptığın gibi, başta hazırım de. Listede bir eksik görünce bu işareti düşür.',
      'Çubuk tamam çıksa bile işaret geri kalkmaz. Bir eksik, bütün listeyi eksik yapar.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 150, y: 190, w: 860, baslik: 'Kılıç için', gir: 4, isler: [['Elmas: 5 lazım', '@0:beş'], ['Çubuk: 1 lazım', '@0:bir']], okuma: [[1, '@1:listede'], [2, '@2:çubuk']]},
      {t: 'buyuk', x: 130, w: 430, y: 650, yazi: '3 / 5', punto: 104, kod: true, an: '@1:bir', r: 'pembe', alt: 'eksik', altAn: '@1:eksik'}, {t: 'buyuk', x: 610, w: 430, y: 650, yazi: '1 / 1', punto: 104, kod: true, an: '@2:tamam', r: 'yesil', alt: 'tamam', altAn: '@2:tamam'},
      {t: 'kutu', x: 1220, y: 230, boy: 440, ad: 'tamam', gir: '@0:kılıç', goster: '@0:kılıç', r: 'sari', deger: [['@1:hazırım', 'true'], ['@1:işareti', 'false']]},
    ]}},
    {ad: 'istek-yap', gosteri: true, adim: 3, kod: NOTLAR, ortam: E3, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Aynı işareti sınav notlarında deneyelim. İşareti her notta yeniden yazarsam ne olur?', null, 0.1],
      ['Kırk alan biri var, ama hepsi geçti diyor! Son not doksandı, önceki eksiği sildi.', null, 0.2],
      ['Düzeltiyorum. Yalnız kalanı görünce düşür, başka zaman ona dokunma.', null, 0.2],
      ['Şimdi doğruyu söylüyor.', null, 0.2],
    ], i: [
      ['@0:notlarında', 'fare', '1:40'], ['@0:işareti#2', 'ekle', 10, '        gecti = NOTLAR[i] >= 50;'], ['@1', 'tikla', 'calistir'], ['@1:hepsi', 'fare', 'sohbet'], ['@1:son', 'fare', '1:90'],
      ['@2:düzeltiyorum', 'degistir', 11, 'gecti = NOTLAR[i] >= 50;', 'if (NOTLAR[i] < 50) gecti = false;'], ['@3', 'tikla', 'calistir'], ['@3:doğruyu', 'fare', 'sohbet'],
    ]},
    {ad: 'sira3', bolum: 'Demirciyi bitir', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Her malzeme için elindekini ve isteneni yaz, aralarında eğik çizgi olsun.',
      'Bir eksik varsa işareti düşür. En alttaki satır işarete bakar, gerisini kendisi söyler.',
    ], i: [['@0:her', 'fare', '28:ISTEK[i]'], ['@0:elindekini', 'fare', 'gorev'], ['@1:işareti', 'fare', '24:tamam'], ['@1:en', 'fare', '31:tamam ?']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: E3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Envanter numaralı gözlerdir, ilk gözün numarası sıfır.',
      'Kimliği eşyaya, adedi yığına sorarsın.',
      'Aynı eşya birkaç gözde olabilir, o yüzden hep hepsini gez.',
      'Bir eksik gören işaret, bir daha kalkmaz.',
    ], perde: {gorsel: OZET([['Gözler 0’dan sayılır.', '@0:envanter'], ['Kimlik eşyada, adet yığında.', '@1'], ['Hep bütün gözleri gez.', '@2'], ['Bir eksik, hepsi eksik.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık bir çantanın içini okuyabiliyorsun, eline sağlık! Saymayı öğrendin, sıradaki derste eksiltmeyi öğreneceğiz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', baska: false, tani: {degismedi: 's1-ayni', eksik: 's1-bicim', bostirnak: 's1-bicim', hicsohbet: 's1-ayni'},
      durum: [
        {hata: true, kod: '(yigin|\\))\\s*\\.\\s*getId', yok: 'getItem\\s*\\(', ad: 's1-id', yer: '~getId', yazi: 'Kimlik eşyada: yigin.getItem().getId()'}, {hata: true, kod: 'getItem\\(\\)\\s*\\.\\s*getCount', ad: 's1-adetyer', yer: '~getCount', yazi: 'Adet yığında: yigin.getCount()'},
        {hata: null, kod: '(getItem|getId|getCount)(?!\\s*\\()', ad: 's1-parantez', yer: '~yigin.'}, {kod: '"[^"\\n]*(diamond|bread)', ad: 's1-elle', yer: '~"'}, {kod: 'send\\(\\s*"eşya"', ad: 's1-ayni'},
        {kod: 'send\\([^\\n]*getItem\\(\\)', yok: 'getId', ad: 's1-nesne', yer: '~getItem()'}, {yok: 'getCount', ad: 's1-adet', yer: '~getId()'}, {kod: 'getStack\\(\\s*0\\s*\\)[\\s\\S]*getStack\\(\\s*0\\s*\\)', ad: 's1-aynigoz', yer: '~getStack(0)'},
        {kod: 'getStack\\(\\s*2\\s*\\)', yok: 'getStack\\(\\s*1\\s*\\)', ad: 's1-iki', yer: '~getStack(2)'}, {neden: 'İkinci göz yazmadı', yok: 'getStack\\(\\s*[1-9]', ad: 's1-ikinci', yer: '~getStack(0)', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', baska: false, tani: {degismedi: 's2-ayni'},
      durum: [
        {hata: true, kod: 'yigin\\s*\\.\\s*getId', ad: 's1-id', yer: '~getId', yazi: 'Kimlik eşyada: yigin.getItem().getId()'}, {hata: true, kod: 'getId\\(\\)\\s*=(?!=)', ad: 's2-atama', yer: '~getId()', yazi: 'Eşit mi diye sormak için ==='},
        {kod: '===?\\s*"(diamond|bread|elmas|ekmek)"', ad: 's2-onek', yer: '~==='}, {kod: '===?\\s*"minecraft:', ad: 's2-sabit', yer: '~"minecraft:'}, {kod: '===?\\s*"id"', ad: 's2-tirnak', yer: '~"id"'}, {kod: 'getItem\\(\\)\\s*===?', ad: 's2-esya', yer: '~getItem()'},
        {kod: 'toplam\\s*(\\+\\+|\\+=\\s*1\\b)|\\+\\+\\s*toplam', ad: 's2-gozsay', yer: '~toplam+'}, {kod: 'getId\\(\\)\\s*!==?', ad: 's2-ters', yer: '~!='}, {kod: '\\)\\s*\\{?\\s*return\\s', ad: 's2-erken', yer: '~return'},
        {kod: 'toplam\\s*=\\s*yigin', ad: 's2-ustune', yer: '~toplam = '}, {neden: 'cevap 20', ad: 's2-sorusuz', yer: '~toplam +='},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni', eksik: 's3-bicim', bostirnak: 's3-bicim'},
      durum: [
        {hata: true, kod: 'esyaSay\\(\\s*(m|ISTEK)', ad: 's3-p', yer: '~esyaSay(m', yazi: 'Sıra: oyuncu, sonra kimlik. esyaSay(p, m.id)'}, {kod: 'esyaSay\\(\\s*p\\s*,\\s*(m|ISTEK\\[i\\])(\\.ad)?\\s*\\)', ad: 's3-ad', yer: '~esyaSay(p, m'}, {sohbet: '5 / 3', ad: 's3-yer', yer: '~/'},
        {neden: '3 / 5" satırı yok', kod: 'eldeki|tamam\\s*=\\s*false', yok: 'send\\([^\\n]*\\.ad\\b', ad: 's3-satir', yer: '~esyaSay(p, m'}, {kod: 'tamam\\s*=\\s*[^;\\n]*(>|<)', ad: 's3-ezer', yer: '~tamam = '}, {kod: 'else\\s*\\{?\\s*tamam\\s*=\\s*true', ad: 's3-geri', yer: '~else'},
        {kod: '(eldeki|\\))\\s*>=?\\s*(m|ISTEK\\[i\\])\\.adet\\s*\\)\\s*\\{?\\s*tamam\\s*=\\s*false', ad: 's3-ters', yer: '~tamam = false'}, {kod: '<=\\s*(m|ISTEK\\[i\\])\\.adet', ad: 's3-esit', yer: '~<='}, {neden: 'Elmas eksik', kod: '\\.ad\\b', yok: 'tamam\\s*=\\s*false', ad: 's3-isaret', yer: '~m.adet', iyi: true},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Adedi, yığının kendisine soruyoruz.'], i: [['@0:adedi', 'fare', '8:getCount()']]},
    'dokun-kimlik': {c: ['O, eşyanın ne olduğunu söylüyor. Kaç tane olduğu bir alt satırda.'], i: [['@0:kaç', 'fare', '8:getCount()']]},
    'dokun-uzak': {c: ['Orası değil. Adet yazan satırdaki emre bak.'], i: [['@0:adet', 'fare', '8:getCount()']]},
    's1-dogru': {c: ['İki göz, iki satır! Envanterle ilgili her iş bu iki bilgiyle başlar.'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ayni': {c: ['Şimdilik yalnız eşya yazıyor. Tırnaklı yazının yerine, yığının kimliğini ve adedini koy.'], i: [['@0:yalnız', 'fare', 'sohbet'], ['@0:tırnaklı', 'fare', '3:"eşya"'], ['@0:tırnaklı', 'isaret', '3:"eşya"']]},
    's1-ikinci': {c: ['İlk göz tamam! Aynı fonksiyonu bir daha çağır, bu kez ikinci göz için.'], i: [['@0:ilk', 'fare', 'sohbet'], ['@0:aynı', 'isaret', '$yer'], ['@0:aynı', 'fare', '11:yaz']]},
    's1-iki': {c: ['İki numara aslında üçüncü göz. Sayma sıfırdan başladığı için, ikincinin numarası bir.'], i: [['@0', 'isaret', '$yer'], ['@0:üçüncü', 'fare', 'hotbar']]},
    's1-aynigoz': {c: ['Aynı gözü iki kez yazdın. İkinci çağrıda gözün numarası bir olmalı.'], i: [['@0:aynı', 'fare', 'sohbet'], ['@0:ikinci', 'fare', '12:']]},
    's1-id': {c: ['Kimlik yığında değil, içindeki eşyada durur. Araya eşyayı isteyen emri ekle.'], i: [['@0', 'isaret', '$yer']]},
    's1-adetyer': {c: ['Adedi eşya bilmez, yığın bilir. Onu doğrudan yığına sor.'], i: [['@0', 'isaret', '$yer']]},
    's1-nesne': {c: ['Eşyayı aldın, ama kimliğini daha sormadın. Arkasına bir nokta koyup kimliği iste.'], i: [['@0', 'isaret', '$yer']]},
    's1-adet': {c: [['Kimlik geldi! Yanına x ve yığının adedini de ekle.', 'Kimlik geldi! Yanına iks ve yığının adedini de ekle.']], i: [['@0:kimlik', 'fare', 'sohbet'], ['@0:yanına', 'isaret', '$yer']]},
    's1-parantez': {c: ['Emirlerden birinin sonunda parantez yok. Parantez, şimdi yap demektir.'], i: [['@0', 'isaret', '$yer']]},
    's1-elle': {c: ['Elle yazarsan her göz aynı şeyi söyler. Kimliği ve adedi yığına sor.'], i: [['@0', 'isaret', '$yer'], ['@0:yığına', 'fare', '1:yigin']]},
    's1-bicim': {c: [['Bilgiler geldi, yazılışı biraz farklı. Kimlik, bir boşluk, x ve hemen ardından adet.', 'Bilgiler geldi, yazılışı biraz farklı. Kimlik, bir boşluk, iks ve hemen ardından adet.']], i: [['@0:bilgiler', 'fare', 'sohbet'], ['@0:kimlik', 'fare', 'gorev']]},
    's1-ipucu': {c: ['Kimlik iki adımda gelir. Yığından eşyayı al, sonra eşyadan kimliği. Adet ise doğrudan yığında.'], i: [['@0:yığından', 'fare', '3:p.send'], ['@0:adet', 'fare', '1:yigin']]},
    's1-ipucu2': {c: ['En alttaki satırın aynısını altına yaz. Yalnız gözün numarasını bir yap.'], i: [['@0:en', 'fare', '11:yaz'], ['@0:en', 'isaret', '11:yaz(p, env.getStack(0));']]},
    's1-goster': {gosteri: true, kod: B1, ortam: E1, c: [['Tırnaklı yazının yerine kimliği ve adedi koyuyorum.', null, 0.2], ['Altta da ikinci göz için bir daha çağırıyorum.', null, 0.2], ['Çalıştırıyorum. Beş elmas, on iki ekmek.', null, 0.2]],
      i: [['@0:tırnaklı', 'degistir', 3, '"eşya"', KIMLIK], ['@1:ikinci', 'ekle', 11, '    ' + G1], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:beş', 'fare', 'sohbet']]},
    's2-dogru': {c: ['Sekiz elmas, iki ayrı gözden! Bu fonksiyonu sakla, görevde de markette de işine yarayacak.'], i: [['@0', 'kutla', 'sohbet']]},
    's2-ayni': {c: ['Sayaç hâlâ sıfır, çünkü ona ekleyen yok. Notun yerine sorunu yaz.'], i: [['@0:sayaç', 'fare', 'sohbet'], ['@0:notun', 'fare', '10://'], ['@0:notun', 'isaret', '10:// kimliği id ise adedini toplama ekle']]},
    's2-gozsay': {c: ['İki çıktı, çünkü gözleri saydın. Bir artırmak yerine yığının adedini ekle.'], i: [['@0:iki', 'fare', 'sohbet'], ['@0:bir', 'isaret', '$yer']]},
    's2-onek': {c: ['Kimlik bu kadar kısa değil, başında oyunun adı da var. Hem fonksiyona aranan kimlik zaten veriliyor, onu kullan.'], i: [['@0', 'isaret', '$yer'], ['@0:aranan', 'fare', '1:id']]},
    's2-sabit': {c: ['Böyle yalnız tek bir eşyayı sayar. Yerine, parantezde gelen kimlik kutusunu yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:parantezde', 'fare', '1:id']]},
    's2-tirnak': {c: ['Tırnağa alınca kutunun adı düz yazı oldu. Tırnakları sil, içindeki kimlik gelsin.'], i: [['@0', 'isaret', '$yer']]},
    's2-esya': {c: ['Burada eşyanın kendisini kimlikle karşılaştırdın. Eşyadan kimliğini de iste.'], i: [['@0', 'isaret', '$yer']]},
    's2-atama': {c: ['Tek eşittir, kutuya koymak demek. Aynı mı diye sormak için üç tane yan yana yaz.'], i: [['@0', 'isaret', '$yer']]},
    's2-ters': {c: ['Bu soru tersini soruyor, aranmayanları topluyor. Aynıysa ekle.'], i: [['@0', 'isaret', '$yer']]},
    's2-erken': {c: ['İlk elmasta cevap verip çıktın, öteki göze sıra gelmedi. Cevap vermek yerine toplama ekle.'], i: [['@0', 'isaret', '$yer'], ['@0:öteki', 'fare', 'hotbar']]},
    's2-ustune': {c: ['Yeni adet eskisinin yerine geçti. Üstüne yazma, artı eşittir ile ekle.'], i: [['@0', 'isaret', '$yer']]},
    's2-sorusuz': {c: ['Ekmeği de elmasa kattın. Eklemeden bir soru sor, kimliği aradığım mı?'], i: [['@0:ekmeği', 'fare', 'hotbar'], ['@0:eklemeden', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Sorun şu olacak. Yığındaki eşyanın kimliği, fonksiyona verilen kimlikle aynı mı?'], i: [['@0:yığındaki', 'fare', '8:yigin'], ['@0:fonksiyona', 'fare', '1:id']]},
    's2-ipucu2': {c: ['Aynıysa toplama yığının adedini ekle. Artı eşittir, üstüne ekle demek.'], i: [['@0:toplama', 'fare', '4:toplam'], ['@0:artı', 'fare', '10:']]},
    's2-goster': {gosteri: true, kod: B2, ortam: E2, c: [['Notun yerine soruyu yazıyorum. Kimliği aradığım mı? Öyleyse adedini ekle.', null, 0.3], ['Çalıştırıyorum. Sekiz elmas, on iki ekmek.', null, 0.2]], i: [['@0:notun', 'degistir', 10, NOT, SART], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:sekiz', 'fare', 'sohbet']]},
    's3-dogru': {c: ['Demircin hazır! Oyuncu artık neyin eksik olduğunu da biliyor.'], i: [['@0', 'kutla', 'sohbet']]},
    's3-ayni': {c: ['Çantada eksik var, ama hazırsın diyor. Döngünün içinde her malzemeyi say ve satırını yaz.'], i: [['@0:hazırsın', 'fare', 'sohbet'], ['@0:döngünün', 'fare', '28:ISTEK[i]'], ['@0:döngünün', 'isaret', '28:var m = ISTEK[i];']]},
    's3-p': {c: ['Sayan fonksiyon iki bilgi ister. İlki oyuncu, ikincisi kimlik.'], i: [['@0', 'isaret', '$yer'], ['@0:iki', 'fare', '6:(p, id)']]},
    's3-ad': {c: ['Fonksiyon kimlik istiyor, sen başka bir bilgi verdin. Malzemenin kimlik alanını yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:kimlik#2', 'fare', '2:id']]},
    's3-yer': {c: ['İki sayı yer değiştirmiş. İlk sırada eldeki, çizgiden sonra istenen olsun.'], i: [['@0:iki', 'fare', 'sohbet'], ['@0:ilk', 'isaret', '$yer']]},
    's3-satir': {c: ['Saydın, ama oyuncuya söylemedin. Malzemenin adını, eldekini ve isteneni bir satırda yaz.'], i: [['@0:saydın', 'isaret', '$yer'], ['@0:malzemenin', 'fare', 'gorev']]},
    's3-bicim': {c: ['Az kaldı, yazılışı biraz farklı. Ad, iki nokta, eldeki, eğik çizgi, istenen. Boşluklara da dikkat.'], i: [['@0:az', 'fare', 'sohbet'], ['@0:ad', 'fare', 'gorev']]},
    's3-ezer': {c: ['İşaret her malzemede yeniden yazılıyor, son malzeme öncekini siliyor. Yalnız eksik görünce düşür.'], i: [['@0', 'isaret', '$yer']]},
    's3-geri': {c: ['Tamam olan malzeme işareti geri kaldırıyor. O kısmı sil, bir kez düşen öyle kalsın.'], i: [['@0', 'isaret', '$yer']]},
    's3-ters': {c: ['Bu soru tersini soruyor. İşaret, eldeki istenenden küçükse düşmeli.'], i: [['@0', 'isaret', '$yer']]},
    's3-esit': {c: ['Tam beş elması olan da eksik sayılıyor. Eşitse yetiyor, yalnız küçükse eksik.'], i: [['@0:tam', 'isaret', '$yer']]},
    's3-isaret': {c: ['Satırlar geldi! Geriye işaret kaldı. Eldeki istenenden azsa, onu yanlış yap.'], i: [['@0:satırlar', 'fare', 'sohbet'], ['@0:işaret', 'fare', '24:tamam']]},
    's3-ipucu': {c: ['Malzemeyi hazır fonksiyonla say, bir kutuya koy. Sonra adını, eldekini ve isteneni yaz.'], i: [['@0:hazır', 'fare', '6:esyaSay'], ['@0:adını', 'fare', '2:ad'], ['@0:isteneni', 'fare', '2:adet']]},
    's3-ipucu2': {c: ['İşaret baştan doğru. Tek bir eksik görürsen yanlış yap, bir daha dokunma.'], i: [['@0:işaret', 'fare', '24:tamam'], ['@0:işaret', 'isaret', '24:tamam = true']]},
    's3-goster': {gosteri: true, kod: B3, ortam: E3, c: [
      ['Malzemeyi sayıyorum, eldeki kutusuna koyuyorum.', null, 0.2], ['Adını, eldekini ve isteneni yazıyorum.', null, 0.2], ['Azsa işareti düşürüyorum.', null, 0.2], ['İkisi de eksikmiş, demirci söyledi.', null, 0.2],
    ], i: [['@0:sayıyorum', 'degistir', 28, 'ISTEK[i];', 'ISTEK[i],\n            eldeki = esyaSay(p, m.id);'], ['@1:adını', 'ekle', 29, '\n        ' + SATIR], ['@2:azsa', 'ekle', 31, '\n        ' + EKSIK], ['@3', 'tikla', 'calistir'], ['@3:demirci', 'fare', 'sohbet']]},
  },
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-id', K1('yigin.getId() + " x" + yigin.getCount()')], ['s1-adetyer', K1('yigin.getItem().getId() + " x" + yigin.getItem().getCount()')], ['s1-parantez', K1('yigin.getItem().getId() + " x" + yigin.getCount')], ['s1-elle', K1('"minecraft:diamond x5"')], ['s1-nesne', K1('yigin.getItem() + " x" + yigin.getCount()')],
      ['s1-adet', K1('yigin.getItem().getId()')], ['s1-aynigoz', K1(KIMLIK, G0, G0)], ['s1-iki', K1(KIMLIK, G0, 'yaz(p, env.getStack(2));')], ['s1-ikinci', K1(KIMLIK, G0)], ['s1-bicim', K1('yigin.getItem().getId() + " " + yigin.getCount()')], ['s1-dogru', C1],
    ],
    2: [
      ['s2-ayni', B2], ['s1-id', K2('if (yigin.getId() === id) toplam += yigin.getCount();')], ['s2-atama', K2('if (yigin.getItem().getId() = id) toplam += yigin.getCount();')], ['s2-onek', K2('if (yigin.getItem().getId() === "diamond") toplam += yigin.getCount();')], ['s2-sabit', K2('if (yigin.getItem().getId() === "minecraft:diamond") toplam += yigin.getCount();')],
      ['s2-tirnak', K2('if (yigin.getItem().getId() === "id") toplam += yigin.getCount();')], ['s2-esya', K2('if (yigin.getItem() === id) toplam += yigin.getCount();')], ['s2-gozsay', K2('if (yigin.getItem().getId() === id) toplam++;')], ['s2-ters', K2('if (yigin.getItem().getId() !== id) toplam += yigin.getCount();')],
      ['s2-erken', K2('if (yigin.getItem().getId() === id) return yigin.getCount();')], ['s2-ustune', K2('if (yigin.getItem().getId() === id) toplam = yigin.getCount();')], ['s2-sorusuz', K2('toplam += yigin.getCount();')], ['s2-dogru', C2],
    ],
    3: [
      ['s3-ayni', B3], ['s3-p', K3('var m = ISTEK[i],', '    eldeki = esyaSay(m.id);', '', SATIR, EKSIK)], ['s3-ad', K3('var m = ISTEK[i],', '    eldeki = esyaSay(p, m.ad);', '', SATIR, EKSIK)], ['s3-yer', Y3('p.send(m.ad + ": " + m.adet + " / " + eldeki);', EKSIK)], ['s3-satir', Y3(EKSIK)],
      ['s3-ezer', Y3(SATIR, 'tamam = eldeki >= m.adet;')], ['s3-geri', Y3(SATIR, EKSIK, 'else tamam = true;')], ['s3-ters', Y3(SATIR, 'if (eldeki > m.adet) tamam = false;')], ['s3-esit', Y3(SATIR, 'if (eldeki <= m.adet) tamam = false;')], ['s3-isaret', Y3(SATIR)], ['s3-bicim', Y3('p.send(m.ad + " " + eldeki + "/" + m.adet);', EKSIK)], ['s3-dogru', C3],
    ],
  },
});
