// 9. ders: işi tekrarlatmak, listeyi gezmek, rastgele seçmek. Biçim: ../OKU.md
import {GIRIS, K, KOY3, OZET, UCLU, ders} from './sahne/arac.mjs';
/** Döngü satırı ve içindeki blok */
const D = (uc, ...ic) => [`for (${uc})`, '{', ...ic.map((x) => '    ' + x), '}'];
const YAZ = 'p.send("" + i);', S1 = (uc, ...ic) => K(...D(uc, ...(ic.length ? ic : [YAZ]))), S2 = (uc, ...son) => K(...D(uc, YAZ), ...(son.length ? ['', ...son] : [])), BASLA = 'p.send("Başla!");', TUR = K(...D('var i = 1; i <= 3; i++', 'p.send("Tur " + i);'));
const ODUL = 'var ODULLER = ["elma", "ekmek", "kurabiye", "elmas"];', S3 = (...s) => [ODUL, '', ...K(...s)], GEZ = 'var i = 0; i < ODULLER.length; i++', NOLU = 'p.send((i + 1) + ". " + ODULLER[i]);', B3 = S3('p.send("1. " + ODULLER[0]);'), C3 = S3(...D(GEZ, NOLU));
const MEYVE = 'var MEYVELER = ["elma", "armut", "kiraz"];', M = (...s) => [MEYVE, '', ...K(...s)];
const S4 = (sira) => ['var ODULLER = ["minecraft:apple", "minecraft:bread", "minecraft:cookie", "minecraft:diamond"];', '', 'function main(c)', '{', '    var p = c.getSubject();', `    var sira = ${sira};`, '', '    p.giveItem(mappet.createItem(ODULLER[sira], 1));', '}'], SANS = 'Math.floor(Math.random() * ODULLER.length)';
const S5 = (...s) => ['function main(c)', '{', '    var hepsi = c.getServer().getAllPlayers();', '', ...s.map((x) => '    ' + x), '}'], HER = 'var i = 0; i < hepsi.size(); i++', O = 'var o = hepsi.get(i);', SELAM = 'o.send("Selam " + o.getName());', C5 = S5(...D(HER, O, '', SELAM).map((x) => (x.trim() ? x : ''))).map((x) => x.trimEnd());
const EK = {oyuncular: ['Ece', 'Kaan']};

export default ders({
  slug: 'tekrar-ve-diziler', no: 9, seviye: 'kolay', baslik: 'Tekrar: for döngüsü ve diziler',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 2, kod: S2('var i = 10; i >= 1; i--', BASLA), duzen: 'oyun', on: 0.9, art: 0.6, c: [
      'On mesajlık bir geri sayım düşün. On satır mı yazardın?',
      ['Bak, burada tek bir gönderme satırı var. Çalıştırıyorum, ondan bire kadar saydı.', null, 0.2],
    ], i: [['@0:geri', 'duzen', 'esit'], ['@1:tek', 'fare', '7:p.send'], ['@1:tek', 'odak', [7]], ['@1:çalıştırıyorum', 'odak', null], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:ondan', 'fare', 'sohbet'], ['@1:saydı', 'kutla', 'sohbet']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 4, kod: S4(SANS), duzen: 'esit', art: 0.9, c: [
      ['Bu da bir şans kutusu. Her basışta listeden rastgele bir ödül düşüyor.', null, 0.2],
      ['Bir daha, bir daha! İkisini de bugün sen yazacaksın.', null, 0.2],
    ], i: [['@0:basışta', 'tikla', 'calistir'], ['@0:ödül', 'fare', 'hotbar'], ['@1:bir', 'tikla', 'calistir'], ['@1:daha#2', 'tikla', 'calistir'], ['@1:ikisini', 'fare', 'hotbar']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: TUR, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Bilgisayarın en iyi yaptığı şey, sıkılmadan tekrarlamaktır.',
      'Bugün iki araç var. İşi tekrarlayan döngü ve çok şeyi tek kutuda tutan dizi.',
      'Sonunda rastgele ödül verecek, sunucudaki herkese tek seferde sesleneceksin.',
    ], perde: {gorsel: GIRIS(9, 'Kolay', 'Tekrar: for döngüsü ve diziler', [['İşi tekrarlatan döngü', '@1:işi'], ['Çok şeyi tutan dizi', '@1:çok'], ['Rastgele ödül', '@2:rastgele'], ['Sunucudaki herkese selam', '@2:sunucudaki']])}},
    {ad: 'for', bolum: 'Döngünün üç bölümü', gosteri: true, adim: 1, kod: TUR, duzen: 'tahta', on: 0.6, art: 0.7, c: [
      ['Merdiven çıkmak gibi düşün. Hangi basamaktan başlayacaksın, nereye kadar, her adımda kaç basamak?'],
      ['Döngü satırında da bu üç cevap yazar. Sayıyı tutan kutunun adı i.', 'Döngü satırında da bu üç cevap yazar. Sayıyı tutan kutunun adı, i.'],
      'Birden başla. Üçten küçük ya da eşit oldukça sür. Her turdan sonra bir artır.',
    ].map((x) => (x.length === 1 ? x[0] : x)), perde: {gorsel: [
      ...[0, 1, 2, 3].map((n) => ({t: 'kutu', x: 1130 + n * 150, y: 690 - n * 150, boy: 150, ad: String(n + 1), deger: [], r: 'sari', gir: 2 + n * 4, goster: 2 + n * 4, gizle: '@1-6'})),
      {t: 'maddeler', x: 130, y: 260, w: 950, punto: 76, an: 2, son: '@1-6', r: 'mavi', maddeler: [['Hangi basamaktan?', '@0:hangi'], ['Nereye kadar?', '@0:nereye'], ['Her adımda kaç?', '@0:her']]},
      {t: 'parcali', x: 110, y: 330, w: 1700, punto: 90, gir: '@1', goster: '@1', parcalar: [['for ('], ['var i = 1', 'buradan başla', '@2', 'yesil'], ['; '], ['i <= 3', 'bu doğru oldukça sür', '@2:üçten', 'sari', 'ust'], ['; '], ['i++', 'her turdan sonra bir artır', '@2:her', 'mavi'], [')']]},
    ]}},
    {ad: 'tur', gosteri: true, adim: 1, kod: TUR, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Kutuda bir var. Üçten küçük mü? Evet, mesaj gider.',
      'İki oldu, yine evet. Üç oldu, ona da evet.',
      'Dört olunca cevap hayır. Döngü biter, kod aşağıya geçer.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 200, y: 200, boy: 400, ad: 'i', gir: 2, deger: [['@0:bir', '1'], ['@1:iki', '2'], ['@1:üç', '3'], ['@2:dört', '4']]},
      {t: 'buyuk', x: 640, w: 420, y: 330, yazi: 'i <= 3', punto: 84, kod: true, an: 8}, {t: 'buyuk', x: 640, w: 420, y: 480, yazi: 'evet', punto: 100, r: 'yesil', an: '@0:evet', son: '@2:cevap-6'}, {t: 'buyuk', x: 640, w: 420, y: 480, yazi: 'hayır', punto: 100, r: 'pembe', an: '@2:hayır'},
      {t: 'oyun', x: 1100, y: 150, w: 720, h: 700, ad: 'Oyun', bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3, olcek: 1.1, sohbet: [['@0:mesaj', 'Tur 1'], ['@1:evet', 'Tur 2'], ['@1:evet#2', 'Tur 3']]},
    ]}},
    {ad: 'for-yap', gosteri: true, adim: 1, kod: TUR, duzen: 'kod', on: 0.4, art: 0.5, c: ['İşte aynısı kodda. Çalıştırıyorum, tek satırdan üç mesaj çıktı.'], i: [['@0', 'duzen', 'esit'], ['@0:aynısı', 'fare', '5:for'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:üç', 'fare', 'sohbet']]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 1, kod: TUR, duzen: 'kod', c: ['Küçük bir deneme. Döngünün nerede duracağını hangi bölüm söylüyor? Üstüne dokun.'],
      dokun: {dogru: ['5:i <= 3'], yakin: ['5:var i = 1', '5:i++'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: ['Sıra sende. Bu döngü ikide duruyor, beşe kadar saysın. Yeni satır eklemene gerek yok.'], i: [['@0:döngü', 'fare', '5:for'], ['@0:beşe', 'isaret', '5:i <= 2'], ['@0:beşe', 'fare', '5:i <= 2']]},
    {ad: 'geri', bolum: 'Geri sayım', gosteri: true, adim: 2, kod: S2('var i = 3; i >= 1; i--'), duzen: 'esit', on: 0.6, art: 0.9, c: [
      ['Döngü geriye de gider. Üçten başlar, bire inene kadar her turda bir azalır.', null, 0.1],
      ['Şimdi bilerek bozuyorum. Azaltmak yerine artırırsam, soru hiç yanlış olmaz.', null, 0.2],
      ['Döngü durmadan döndü, burada beni bir koruma durdurdu. Gerçek oyunda o koruma yok, bütün sunucu donar.', null, 0.2],
    ], i: [
      ['@0:üçten', 'fare', '5:var i = 3'], ['@0:bire', 'fare', '5:i >= 1'], ['@0:azalır', 'tikla', 'calistir'], ['@1:azaltmak', 'degistir', 5, 'i--', 'i++'], ['@1:soru', 'fare', '5:i >= 1'], ['@2', 'tikla', 'calistir'], ['@2:koruma', 'fare', 'hata'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: ['Sıra sende. Ondan bire kadar geri say.', 'Sayma bitince, yalnız bir kez Başla yazsın.'], i: [['@0:ondan', 'fare', '5:for'], ['@0:ondan', 'isaret', '5:var i = 10; i <= 10; i++'], ['@1:sayma', 'fare', '8:}']]},
    {ad: 'dizi', bolum: 'Dizi: numaralı raflar', gosteri: true, adim: 3, kod: M('p.send(MEYVELER[0]);'), duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Dizi, numaralı rafları olan bir dolap gibidir. Tek bir adı var, içinde çok şey durur.',
      'Yalnız dikkat, raflar sıfırdan sayılır. Elma sıfırda, armut birde, kiraz ikide.',
      ['Üç meyve var, son rafın numarası ise iki. Kaç tane olduğunu length söyler.', 'Üç meyve var, son rafın numarası ise iki. Kaç tane olduğunu lengt söyler.'],
    ], perde: {gorsel: [
      {t: 'kod', x: 200, y: 110, w: 1520, punto: 58, an: 4, r: 'mavi', satirlar: [MEYVE]},
      ...['elma', 'armut', 'kiraz'].map((ad, i) => ({t: 'kutu', x: 290 + i * 500, y: 290, boy: 340, ad: String(i), gir: '@0:numaralı', goster: '@0:numaralı', deger: [[`@1:${ad}`, ad]]})),
      {t: 'kod', x: 460, y: 850, w: 1000, punto: 58, an: '@2:kaç', r: 'yesil', satirlar: ['MEYVELER.length    // 3']},
    ]}},
    {ad: 'dizi-yap', gosteri: true, adim: 3, kod: M('p.send(MEYVELER[0]);'), duzen: 'esit', on: 0.5, art: 0.5, c: [
      ['Köşeli parantezde rafın numarası var. Sıfır dedim, elma geldi.', null, 0.1],
      ['İki dersem, kiraz.', null, 0.2],
    ], i: [['@0:köşeli', 'fare', '7:[0]'], ['@0:sıfır', 'tikla', 'calistir'], ['@0:elma', 'fare', 'sohbet'], ['@1:iki', 'degistir', 7, '0', '2'], ['@1:kiraz', 'tikla', 'calistir']]},
    {ad: 'dizi-yap2', gosteri: true, adim: 3, kod: M('p.send(MEYVELER[2]);'), duzen: 'esit', art: 0.8, c: [
      ['Peki numarayı döngüye söyletsem? Sıfırdan başlasın, kaç meyve varsa o kadar dönsün.', null, 0.2],
      ['Rafın numarası yerine döngünün kutusu geçiyor.', null, 0.2],
      ['Hepsi sırayla geldi. Listeye muz eklesem döngüye hiç dokunmam.', null, 0.2],
    ], i: [
      ['@0:sıfırdan', 'ekle', 6, '    for (var i = 0; i < MEYVELER.length; i++)\n    {'], ['@1:rafın', 'arasina', 9, 'p.send', '    '], ['@1:yerine', 'degistir', 9, '2', 'i'], ['@1:geçiyor', 'ekle', 9, '    }'], ['@2:hepsi', 'tikla', 'calistir'], ['@2:sırayla', 'fare', 'sohbet'],
      ['@2:listeye', 'degistir', 1, '"kiraz"', '"kiraz", "muz"'], ['@2:dokunmam', 'tikla', 'calistir'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Bütün ödülleri numarasıyla yaz. Şu an yalnız ilki geliyor.',
      'Raflar sıfırdan başlar, ama oyuncu birden başlayan numaralar görsün.',
    ], i: [['@0:bütün', 'fare', '1:ODULLER'], ['@0:ilki', 'fare', '7:p.send'], ['@1:oyuncu', 'fare', '7:1. ']]},
    {ad: 'rastgele', bolum: 'Rastgele seçmek', gosteri: true, adim: 4, kod: M('var sira = 0;', '', 'p.send(MEYVELER[sira]);'), duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Zar atar gibi bir sayı istiyoruz. Bu emir her seferinde sıfırla bir arasında başka bir sayı verir.',
      'Dört ödül varsa dörtle çarparız, sonra aşağı yuvarlarız. Geriye bir raf numarası kalır.',
      'Başka bir sayı gelirse, başka bir raf çıkar.',
    ], perde: {gorsel: [
      {t: 'kod', x: 160, y: 110, w: 1600, punto: 58, an: 4, r: 'mavi', satirlar: ['Math.floor(Math.random() * ODULLER.length)']},
      {t: 'kutu', x: 260, y: 330, boy: 360, ad: 'random', gir: '@0:bu', goster: '@0:bu', deger: [['@0:sayı#2', '0.27'], ['@2:sayı', '0.91']]}, {t: 'kutu', x: 780, y: 330, boy: 360, ad: 'x 4', r: 'mavi', gir: '@1', goster: '@1', deger: [['@1:çarparız', '1.08'], ['@2:gelirse', '3.64']]},
      {t: 'kutu', x: 1300, y: 330, boy: 360, ad: 'sira', r: 'yesil', gir: '@1:sonra', goster: '@1:sonra', deger: [['@1:yuvarlarız', '1'], ['@2:raf', '3']]},
    ]}},
    {ad: 'rastgele-yap', gosteri: true, adim: 4, kod: M('var sira = 0;', '', 'p.send(MEYVELER[sira]);'), duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Sıra kutusunda sıfır var, o yüzden hep elma gelir.',
      ['Sıfırın yerine o kalıbı yazıyorum, içine de kendi listemin adını.', null, 0.2],
      ['Basıyorum, bir daha, bir daha. Artık hangisi geleceğini ben de bilmiyorum.', null, 0.2],
    ], i: [['@0:sıra', 'fare', '7:sira = 0'], ['@1:sıfırın', 'degistir', 7, '0', 'Math.floor(Math.random() * MEYVELER.length)'], ['@2:basıyorum', 'tikla', 'calistir'], ['@2:bir', 'tikla', 'calistir'], ['@2:bir#2', 'tikla', 'calistir'], ['@2:hangisi', 'fare', 'sohbet']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Bu kod hep elma veriyor, sen rastgele yap.',
      'Yalnız sıra satırı değişecek. Eşyayı yaratıp veren satır hazır.',
    ], i: [['@0:kod', 'fare', '6:sira'], ['@1:yalnız', 'isaret', '6:sira = 0'], ['@1:eşyayı', 'fare', '8:createItem'], ['@1:veren', 'fare', '8:p.giveItem']]},
    {ad: 'herkes', bolum: 'Sunucudaki herkes', gosteri: true, adim: 5, kod: S5(), ortam: EK, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Şimdi sunucudaki herkese, kendi adıyla selam göndereceğiz.',
      'Oyuncuların listesini oyun verir. Döngü aynı döngü, ama bu liste iki yerde farklı yazılır.',
      ['Uzunluğunu size, elemanını get verir.', 'Uzunluğunu sayz, elemanını get verir.'],
    ], perde: {gorsel: [
      ...UCLU([['Senin ekranın', 'Sen', 3, {sohbet: [['@0:selam', 'Selam Oyuncu']]}], ['Ece’nin ekranı', 'Ece', 9, {sohbet: [['@0:selam+6', 'Selam Ece']]}], ['Kaan’ın ekranı', 'Kaan', 15, {sohbet: [['@0:selam+12', 'Selam Kaan']]}]]).map((x) => ({...x, gizle: '@1-8'})),
      {t: 'buyuk', x: 90, w: 840, y: 150, yazi: 'Senin dizin', punto: 72, an: '@1:döngü'}, {t: 'buyuk', x: 990, w: 840, y: 150, yazi: 'Oyunun listesi', punto: 72, an: '@1:bu', r: 'yesil'},
      {t: 'kod', x: 330, y: 830, w: 1260, punto: 62, an: '@1', r: 'yesil', satirlar: ['c.getServer().getAllPlayers()']},
      {t: 'kod', x: 90, y: 330, w: 840, punto: 66, an: '@1:döngü', r: 'mavi', satirlar: ['ODULLER.length']}, {t: 'kod', x: 90, y: 540, w: 840, punto: 66, an: '@1:döngü', r: 'mavi', satirlar: ['ODULLER[i]']},
      {t: 'kod', x: 990, y: 330, w: 840, punto: 66, an: '@2:size', r: 'yesil', satirlar: ['hepsi.size()']}, {t: 'kod', x: 990, y: 540, w: 840, punto: 66, an: '@2:get', r: 'yesil', satirlar: ['hepsi.get(i)']},
    ]}},
    {ad: 'herkes-yap', gosteri: true, adim: 5, kod: K('var hepsi = c.getServer().getAllPlayers();', '', 'p.send("Kaç kişi: " + hepsi.size());', 'p.send("İlki: " + hepsi.get(0).getName());'), ortam: EK, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Soralım bakalım. Üç kişiyiz, listenin ilk sırasında da ben varım.', null, 0.1],
    ], i: [['@0:soralım', 'tikla', 'calistir'], ['@0:üç', 'fare', '7:hepsi.size()'], ['@0:listenin', 'fare', '8:hepsi.get(0)']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Son görev. Listeyi baştan sona gez, herkes kendi adıyla selam alsın.',
      'Döngünün içinde sıradaki oyuncuyu bir kutuya koy, mesajı ona gönder.',
    ], i: [['@0:listeyi', 'fare', '3:hepsi'], ['@0:herkes', 'fare', 'oyun'], ['@1:döngünün', 'fare', '5:// hepsi'], ['@1:döngünün', 'isaret', '5:// hepsi listesini gez']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 5, kod: C5, ortam: EK, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Döngünün üç bölümü var. Başla, doğru oldukça sür, her turdan sonra değiştir.',
      'Dizinin rafları sıfırdan sayılır.',
      'Rastgele sayıyı uzunlukla çarp, aşağı yuvarla.',
      'Oyunun verdiği listelerin yazımı biraz farklı.',
    ], perde: {gorsel: OZET([['Başla, sür, değiştir.', '@0:başla'], ['Raflar 0’dan sayılır.', '@1'], ['Rastgele: çarp, aşağı yuvarla.', '@2'], ['Oyunun listesi: size() ve get(i).', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Kodun dilini bitirdin, eline sağlık! Sıradaki derste Mappet’i kendi bilgisayarına kuracağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', baska: false, tani: {degismedi: 's1-ayni', eksik: 's1-sayi', hicsohbet: 's1-sayi'},
      durum: [
        {hata: true, kod: 'for\\s*\\([^)\\n]*,', ad: 's1-virgul', yer: '~for', yazi: 'Üç bölüm noktalı virgülle ayrılır.'}, {kod: 'for\\s*\\([^\\n]*\\)\\s*;', ad: 's1-kopuk', yer: '~for'}, {kod: 'p\\s*\\.\\s*send[\\s\\S]*p\\s*\\.\\s*send', ad: 's1-tektek', yer: '~p.send'},
        {kod: 'send\\(\\s*"i"', ad: 's1-tirnak', yer: '~"i"'}, {kod: 'i\\s*<\\s*5', ad: 's1-kucuk', yer: '~<'}, {kod: 'i\\s*=\\s*0', ad: 's1-sifir', yer: '~i = 0'}, {kod: 'i\\s*=\\s*[2-9]\\s*;', ad: 's1-bas', yer: '~var i'}, {kod: 'i\\s*>', ad: 's1-buyuk', yer: '~>'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', baska: false, tani: {degismedi: 's2-ayni', sonsuz: 's2-sonsuz'},
      durum: [
        {kod: 'i\\s*=\\s*1\\s*;', ad: 's2-ileri', yer: '~var i'}, {kod: 'i\\s*<=?\\s*1\\s*;', ad: 's2-yon', yer: '~<'}, {kod: 'i\\s*>\\s*1\\s*;', ad: 's2-iki', yer: '~>'}, {kod: 'i\\s*>=\\s*0', ad: 's2-sifir', yer: '~>='},
        {neden: 'Başla!" \\d+ kez', ad: 's2-icerde', yer: '~Başla'}, {neden: 'en sonda', ad: 's2-once', yer: '~Başla'}, {kod: 'i\\s*>=\\s*1', neden: 'Başla!" yazmadı', ad: 's2-baslayok', yer: '~for'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni'},
      durum: [
        {hata: null, kod: 'lenght|lengh\\b|lengt\\b|lenth', ad: 's3-lenght', yer: '~ODULLER.len', yazi: 'Doğrusu: length'}, {sohbet: 'undefined', ad: 's3-fazla', yer: '~<='}, {kod: 'i\\s*=\\s*1\\s*;', ad: 's3-bir', yer: '~i = 1'}, {kod: 'for[\\s\\S]*ODULLER\\[\\s*0\\s*\\]', ad: 's3-hep', yer: '~ODULLER[0]'},
        {kod: 'send\\(\\s*ODULLER\\[\\s*i\\s*\\]\\s*\\)', ad: 's3-numarasiz', yer: '~ODULLER[i]'}, {sohbet: '^0', ad: 's3-sifir', yer: '~". "'}, {kod: 'i\\s*<=?\\s*[34]', ad: 's3-dort', yer: '~i <'}, {kod: 'ODULLER\\[\\s*1', yok: '\\bfor\\b', ad: 's3-elle', yer: '~ODULLER[1'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu'], goster: 's4-goster', baska: false, tani: {degismedi: 's4-ayni'},
      durum: [
        {hata: true, kod: 'LISTE', ad: 's4-liste', yer: '~LISTE', yazi: 'LISTE yerine ODULLER yaz.'}, {hata: null, kod: 'floor\\(\\s*Math\\.random\\(\\)\\s*\\)', ad: 's4-parantez', yer: '~Math.floor'}, {hata: null, kod: 'Math\\.(round|ceil)', ad: 's4-yuvarla', yer: '~sira ='},
        {hata: null, kod: 'random\\s*(?!\\s*\\()\\W', ad: 's4-cagir', yer: '~random'}, {hata: null, kod: 'random', yok: 'floor', ad: 's4-yarim', yer: '~Math.random'}, {kod: 'length\\s*-\\s*1', ad: 's4-eksi', yer: '~length'}, {kod: 'sira\\s*=\\s*[1-9]', ad: 's4-sabit', yer: '~sira ='},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', baska: false, tani: {degismedi: 's5-ayni', hicsohbet: 'eksik'},
      durum: [
        {hata: true, kod: 'hepsi\\s*\\.\\s*send', ad: 's5-liste', yer: '~hepsi.send', yazi: 'Mesaj listeye değil, tek oyuncuya gönderilir.'}, {hata: null, kod: '<=\\s*hepsi', ad: 's5-fazla', yer: '~<=', yazi: 'Son sıra, size() - 1. O yüzden < yaz.'},
        {hata: true, kod: '\\bp\\s*\\.\\s*send', yok: 'getSubject', ad: 's5-p', yer: '~p.send', yazi: 'Bu kodda p kutusu yok.'}, {kod: 'size\\s*[;)]', ad: 's5-parantez', yer: '~size'}, {kod: 'p\\s*\\.\\s*send', ad: 's5-sana', yer: '~p.send'}, {kod: 'hepsi\\.get', yok: '\\bfor\\b', ad: 's5-tek', yer: '~hepsi.get'},
        {kod: 'for[\\s\\S]*get\\(\\s*0', ad: 's5-hep', yer: '~get(0'}, {kod: 'send\\(\\s*"[^"]*(Ece|Kaan)', ad: 's5-elle', yer: '~send("'}, {kod: 'send', yok: 'getName', ad: 's5-adsiz', yer: '~.send('},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Bu soru doğru oldukça döner, yanlış olduğu an durur.'], i: []},
    'dokun-yakin': {c: ['Bu bölüm başlangıcı ya da adımı söyler. Biz soru soran kısmı arıyoruz.'], i: [['@0:soru', 'fare', '5:i <= 3']]},
    'dokun-uzak': {c: ['Orası değil. Döngü satırına bak, ortadaki bölüm bir soru soruyor.'], i: [['@0:ortadaki', 'fare', '5:i <= 3']]},
    's1-dogru': {c: ['Tek sayı değiştirdin, beş mesaj geldi! Yüz yazsan yüz mesaj gelirdi.'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ayni': {c: ['Döngü hâlâ ikide duruyor. Ortadaki bölümde duran sayıyı değiştir.'], i: [['@0:ortadaki', 'fare', '5:i <= 2'], ['@0:ortadaki', 'isaret', '5:i <= 2']]},
    's1-virgul': {c: ['Bölümlerin arasına virgül girmiş. Oraya noktalı virgül koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-kopuk': {c: ['Döngü satırının sonundaki noktalı virgül, bloğu ondan koparmış. Onu sil.'], i: [['@0', 'isaret', '$yer']]},
    's1-tektek': {c: ['Mesajları tek tek yazmana gerek yok. Tek satır kalsın, döngü onu beş kez çalıştırsın.'], i: [['@0:tek#3', 'isaret', '$yer'], ['@0:döngü', 'fare', '5:for']]},
    's1-tirnak': {c: ['Tırnak içine alınca kutunun içi değil, adı yazılır. Başlangıçtaki yazımı geri koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-kucuk': {c: ['Dörtte durdu, çünkü beş beşten küçük değil. Küçük ya da eşit işaretini kullan.'], i: [['@0', 'isaret', '$yer']]},
    's1-sifir': {c: ['Saymaya sıfırdan başladı. Biz birden başlasın istiyoruz.'], i: [['@0', 'isaret', '$yer']]},
    's1-bas': {c: ['Bu, başlangıç sayısı. O bir kalsın, ortadaki bitiş sayısını değiştir.'], i: [['@0', 'isaret', '$yer'], ['@0:ortadaki', 'fare', '5:<=']]},
    's1-buyuk': {c: ['Büyüktür yazınca soru baştan yanlış, döngü hiç dönmüyor. İşareti çevir.'], i: [['@0', 'isaret', '$yer']]},
    's1-sayi': {c: ['Döngü çalıştı, ama sayılar istediğimiz gibi değil. Birden başlayıp beşte bitmeli.'], i: [['@0:sayılar', 'fare', 'sohbet'], ['@0:beşte', 'fare', '5:for']]},
    's1-ipucu': {c: ['Üç bölümden ortadaki, ne zamana kadar sorusudur. Yalnız oradaki sayı değişecek.'], i: [['@0:ortadaki', 'fare', '5:i <= 2'], ['@0:ortadaki', 'isaret', '5:i <= 2']]},
    's1-ipucu2': {c: ['Orada iki yazıyor. Kaça kadar saymak istiyorsan onu yaz.'], i: [['@0:orada', 'fare', '5:<= 2']]},
    's1-goster': {gosteri: true, kod: S1('var i = 1; i <= 2; i++'), c: [['Ortadaki ikiyi beş yapıyorum.', null, 0.2], ['Çalıştırıyorum, birden beşe kadar geldi.', null, 0.2]], i: [['@0:ortadaki', 'degistir', 5, '2', '5'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:beşe', 'fare', 'sohbet']]},
    's2-dogru': {c: ['Geri sayım tamam! Yarış başlayabilir.'], i: [['@0', 'kutla', 'oyun']]},
    's2-ayni': {c: ['Yalnız on yazdı, çünkü on bire çıkınca döngü bitti. Üçüncü bölümle azaltmayı dene.'], i: [['@0:yalnız', 'fare', 'sohbet'], ['@0:üçüncü', 'fare', '5:i++'], ['@0:üçüncü', 'isaret', '5:i++']]},
    's2-sonsuz': {c: ['Döngü durmadı, ben durdurdum. Bir bozulma yok. Sayı küçülüyor mu, soru bir yerde yanlış oluyor mu, ona bak.'], i: [['@0:sayı', 'fare', '5:for']]},
    's2-ileri': {c: ['Güzel sayıyor, ama ileriye doğru. Ondan başlasın, her turda azalsın.'], i: [['@0', 'isaret', '$yer']]},
    's2-yon': {c: ['On, birden küçük değil, soru baştan yanlış. İşareti çevir, büyük ya da eşit olsun.'], i: [['@0', 'isaret', '$yer']]},
    's2-iki': {c: ['İkide durdu, çünkü bir birden büyük değil. Yanına eşittir de koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-sifir': {c: ['Bir adım fazla, sıfırı da yazdı. Bire gelince dursun.'], i: [['@0', 'isaret', '$yer']]},
    's2-icerde': {c: ['Başla her turda yazıldı, çünkü döngünün içinde. Onu kapanan süslü parantezin altına al.'], i: [['@0', 'isaret', '$yer']]},
    's2-once': {c: ['Başla en önde geldi. Kod yukarıdan aşağı okunur, satırı döngünün altına taşı.'], i: [['@0', 'isaret', '$yer']]},
    's2-baslayok': {c: ['Sayma tamam! Geriye Başla kaldı, onu döngünün altına ekle.'], i: [['@0:sayma', 'fare', 'sohbet'], ['@0:döngünün', 'fare', '8:}']]},
    's2-ipucu': {c: ['Üç bölümü tek tek düşün. Ondan başla, bir olana kadar sür, her turda bir azalt.'], i: [['@0:ondan', 'fare', '5:var i = 10'], ['@0:bir', 'fare', '5:<= 10'], ['@0:azalt', 'fare', '5:i++']]},
    's2-ipucu2': {c: ['Başla satırı bloğun dışında durmalı. Kapanan süslü parantezden sonraki satıra yaz.'], i: [['@0:kapanan', 'fare', '8:}'], ['@0:kapanan', 'isaret', '8:}']]},
    's2-goster': {gosteri: true, kod: S2('var i = 10; i <= 10; i++'), c: [['Bire kadar sürsün, her turda bir azalsın.', null, 0.2], ['Başla satırını da döngünün altına koyuyorum.', null, 0.2], ['Ondan geriye saydı, sonra Başla.', null, 0.2]], i: [['@0:bire', 'degistir', 5, 'i <= 10', 'i >= 1'], ['@0:azalsın', 'degistir', 5, 'i++', 'i--'], ['@1:başla', 'ekle', 8, '\n    ' + BASLA], ['@2:ondan', 'tikla', 'calistir'], ['@2:sonra', 'fare', 'sohbet']]},
    's3-dogru': {c: ['Dört ödül, tek döngü! Listeye beşincisini eklesen kendiliğinden yazılır.'], i: [['@0', 'kutla', 'sohbet']]},
    's3-ayni': {c: ['Şimdilik yalnız ilk raf okunuyor. Bu satırı bir döngünün içine al.'], i: [['@0:ilk', 'fare', '7:ODULLER[0]'], ['@0:satırı', 'isaret', '7:p.send']]},
    's3-lenght': {c: ['Uzunluğu soran kelimede harfler karışmış, herkesin başına gelir. Son iki harf, te ve he.'].map((x) => ['Uzunluğu soran kelimede harfler karışmış, herkesin başına gelir. Son iki harf t ve h.', x]), i: [['@0', 'isaret', '$yer']]},
    's3-fazla': {c: ['Bir tur fazla döndü, olmayan rafı da okudu. Sorudaki eşittir işaretini sil.'], i: [['@0:olmayan', 'fare', 'sohbet'], ['@0:sorudaki', 'isaret', '$yer']]},
    's3-bir': {c: ['Elma atlandı, çünkü o sıfırıncı rafta. Döngü sıfırdan başlasın.'], i: [['@0', 'isaret', '$yer']]},
    's3-hep': {c: ['Döngü dönüyor, ama hep aynı rafa bakıyor. Sıfırın yerine döngünün kutusunu yaz.'], i: [['@0', 'isaret', '$yer']]},
    's3-numarasiz': {c: ['Ödüller geldi! Şimdi başlarına numara, bir nokta ve boşluk ekle.'], i: [['@0:ödüller', 'fare', 'sohbet'], ['@0:başlarına', 'isaret', '$yer']]},
    's3-sifir': {c: ['Numara sıfırdan başladı. Oyuncuya gösterirken kutuya bir ekle, parantez içinde.'], i: [['@0:numara', 'fare', 'sohbet'], ['@0:oyuncuya', 'isaret', '$yer']]},
    's3-dort': {c: ['Bugün dört ödül var, yarın beş olabilir. Sayı yerine listenin uzunluğunu sor.'], i: [['@0', 'isaret', '$yer']]},
    's3-elle': {c: ['Hepsi geldi, ama tek tek yazdın. Yüz ödül olsa? Bunu döngüye yaptır.'], i: [['@0', 'isaret', '$yer']]},
    's3-ipucu': {c: ['Döngü sıfırdan başlasın, sıra listenin uzunluğundan küçük oldukça sürsün.'], i: [['@0:listenin', 'fare', '1:ODULLER']]},
    's3-ipucu2': {c: [['Raf numarası i olsun. Oyuncunun gördüğü numara ise onun bir fazlası.', 'Raf numarası, i olsun. Oyuncunun gördüğü numara ise onun bir fazlası.']], i: [['@0:raf', 'fare', '7:[0]'], ['@0:oyuncunun', 'fare', '7:1. ']]},
    's3-goster': {gosteri: true, kod: B3, c: [['Satırın üstüne döngüyü yazıyorum.', null, 0.2], ['Raf numarası döngünün kutusu, görünen numara onun bir fazlası.', null, 0.2], ['Dördü de numarasıyla geldi.', null, 0.2]], i: [
      ['@0:satırın', 'ekle', 6, `    for (${GEZ})\n    {`], ['@1:raf', 'degistir', 9, '0', 'i'], ['@1:görünen', 'degistir', 9, '"1. "', '(i + 1) + ". "'], ['@1:fazlası', 'arasina', 9, 'p.send', '    '], ['@1:fazlası', 'ekle', 9, '    }'], ['@2:dördü', 'tikla', 'calistir'], ['@2:numarasıyla', 'fare', 'sohbet']]},
    's4-dogru': {c: ['Şans kutusunun kalbi bu satır! Birkaç kez daha bas, envanterin dolsun.'], i: [['@0', 'kutla', 'hotbar'], ['@0:bas', 'fare', 'calistir']]},
    's4-ayni': {c: ['Yine elma geldi, çünkü sıra hep sıfır. Oraya rastgele kalıbını yaz.'], i: [['@0:yine', 'fare', 'hotbar'], ['@0:sıra', 'isaret', '6:sira = 0']]},
    's4-liste': {c: ['Kalıptaki liste adı bir örnekti. Yerine kendi listenin adını yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:kendi', 'fare', '1:ODULLER']]},
    's4-parantez': {c: ['Çarpmadan önce yuvarlamışsın, sonuç hep sıfır. Çarpma da parantezin içinde olmalı.'], i: [['@0', 'isaret', '$yer']]},
    's4-yuvarla': {c: ['Bu emir bazen yukarı yuvarlar, dördüncü raf çıkar, o da boş. Aşağı yuvarlayanı kullan.'], i: [['@0', 'isaret', '$yer']]},
    's4-cagir': {c: ['Rastgele sayı veren emrin parantezi eksik. Parantez, şimdi yap demektir.'], i: [['@0', 'isaret', '$yer']]},
    's4-yarim': {c: ['Yarım raf olmaz, sayı küsuratlı kaldı. Hepsini aşağı yuvarlayan emrin içine al.'], i: [['@0', 'isaret', '$yer']]},
    's4-eksi': {c: ['Bir çıkarınca elmas hiç çıkmaz. Aşağı yuvarlamak zaten yetiyor, eksi biri sil.'], i: [['@0', 'isaret', '$yer']]},
    's4-sabit': {c: ['Başka bir ödül geldi, ama hep aynısı gelecek. Sayıyı şansa bırak.'], i: [['@0', 'isaret', '$yer']]},
    's4-ipucu': {c: ['Az önceki kalıbın aynısı. Rastgele sayı, çarpı listenin uzunluğu, hepsi aşağı yuvarlanmış.'], i: [['@0:rastgele', 'fare', '6:sira'], ['@0:listenin', 'fare', '1:ODULLER']]},
    's4-goster': {gosteri: true, kod: S4('0'), c: [['Sıfırın yerine kalıbı yazıyorum, listenin adı da burada.', null, 0.2], ['Üst üste basıyorum, envanter doluyor.', null, 0.2]], i: [['@0:sıfırın', 'degistir', 6, '0', SANS], ['@1:üst', 'tikla', 'calistir'], ['@1:basıyorum', 'tikla', 'calistir'], ['@1:envanter', 'tikla', 'calistir'], ['@1:doluyor', 'fare', 'hotbar']]},
    's5-dogru': {c: ['Herkes kendi adını gördü! Duyuru, toplu ödül, etkinlik, hepsi bu döngüyle yapılır.'], i: [['@0', 'kutla', 'oyun']]},
    's5-ayni': {c: ['Liste hazır, ama gezen yok. Notun yerine bir döngü yaz.'], i: [['@0:notun', 'fare', '5://'], ['@0:notun', 'isaret', '5:// hepsi listesini gez']]},
    's5-liste': {c: ['Listeye mesaj gönderilmez, içindeki oyuncuya gönderilir. Sıradakini bir kutuya koy.'], i: [['@0', 'isaret', '$yer']]},
    's5-fazla': {c: ['Bir tur fazla döndü, listede o sıra yok. Sorudaki eşittir işaretini sil.'], i: [['@0', 'isaret', '$yer']]},
    's5-p': {c: [['Bu kodda p kutusu yok. Mesajı, listeden aldığın oyuncuya gönder.', 'Bu kodda pe kutusu yok. Mesajı, listeden aldığın oyuncuya gönder.']], i: [['@0', 'isaret', '$yer']]},
    's5-parantez': {c: ['Kaç kişi olduğunu soran emrin parantezi eksik.'], i: [['@0', 'isaret', '$yer']]},
    's5-sana': {c: ['Bütün selamlar sana geldi. Her turda sıradaki oyuncuyu al, ona gönder.'], i: [['@0:bütün', 'fare', 'sohbet'], ['@0:sıradaki', 'isaret', '$yer']]},
    's5-tek': {c: ['Yalnız bir kişi selam aldı. Hepsine ulaşmak için bu satırları döngüye al.'], i: [['@0:satırları', 'isaret', '$yer']]},
    's5-hep': {c: ['Her turda aynı kişiyi alıyorsun. Sıfırın yerine döngünün kutusunu yaz.'], i: [['@0', 'isaret', '$yer']]},
    's5-elle': {c: ['Adı elle yazınca herkes aynı adı görür. Oyuncunun adını kendisine sor.'], i: [['@0', 'isaret', '$yer']]},
    's5-adsiz': {c: ['Selam gitti, ama içinde ad yok. Sonuna artıyla oyuncunun adını ekle.'], i: [['@0', 'isaret', '$yer']]},
    's5-ipucu': {c: ['Dizideki döngünün aynısını kur. Uzunluğu ve elemanı alırken oyunun yazımını kullan.'], i: [['@0:dizideki', 'fare', '5:']]},
    's5-ipucu2': {c: ['Döngünün ilk işi, sıradaki oyuncuyu bir kutuya koymak. İkinci işi, o kutuya selam göndermek.'], i: [['@0:sıradaki', 'fare', '3:hepsi']]},
    's5-goster': {gosteri: true, kod: S5('// hepsi listesini gez'), ortam: EK, c: [['Notun yerine döngüyü yazıyorum.', null, 0.2], ['Sıradaki oyuncu bir kutuya, selam da ona.', null, 0.2], ['Herkes kendi selamını aldı.', null, 0.2]], i: [['@0:notun', 'degistir', 5, '// hepsi listesini gez', `for (${HER})`], ['@0:döngüyü', 'ekle', 5, '    {'], ['@1:sıradaki', 'ekle', 6, `        ${O}\n\n        ${SELAM}\n    }`], ['@2:herkes', 'tikla', 'calistir'], ['@2:selamını', 'fare', 'sohbet']]},
  },
  dene: {
    1: [
      ['s1-ayni', S1('var i = 1; i <= 2; i++')], ['s1-virgul', S1('var i = 1, i <= 5, i++')], ['s1-kopuk', K('for (var i = 1; i <= 5; i++);', '{', '    ' + YAZ, '}')], ['s1-tektek', K(...[1, 2, 3, 4, 5].map((n) => `p.send("${n}");`))], ['s1-tirnak', S1('var i = 1; i <= 5; i++', 'p.send("i");')],
      ['s1-kucuk', S1('var i = 1; i < 5; i++')], ['s1-sifir', S1('var i = 0; i <= 5; i++')], ['s1-bas', S1('var i = 5; i <= 2; i++')], ['s1-buyuk', S1('var i = 1; i >= 5; i++')], ['s1-sayi', S1('var i = 1; i <= 6; i++')], ['s1-dogru', S1('var i = 1; i <= 5; i++')],
    ],
    2: [
      ['s2-ayni', S2('var i = 10; i <= 10; i++')], ['s2-sonsuz', S2('var i = 10; i >= 1; i++', BASLA)], ['s2-ileri', S2('var i = 1; i <= 10; i++', BASLA)], ['s2-yon', S2('var i = 10; i <= 1; i--', BASLA)], ['s2-iki', S2('var i = 10; i > 1; i--', BASLA)], ['s2-sifir', S2('var i = 10; i >= 0; i--', BASLA)],
      ['s2-icerde', K(...D('var i = 10; i >= 1; i--', YAZ, BASLA))], ['s2-once', K(BASLA, '', ...D('var i = 10; i >= 1; i--', YAZ))], ['s2-baslayok', S2('var i = 10; i >= 1; i--')], ['s2-dogru', S2('var i = 10; i >= 1; i--', BASLA)],
    ],
    3: [
      ['s3-ayni', B3], ['s3-lenght', S3(...D('var i = 0; i < ODULLER.lenght; i++', NOLU))], ['s3-fazla', S3(...D('var i = 0; i <= ODULLER.length; i++', NOLU))], ['s3-bir', S3(...D('var i = 1; i < ODULLER.length; i++', NOLU))], ['s3-hep', S3(...D(GEZ, 'p.send((i + 1) + ". " + ODULLER[0]);'))],
      ['s3-numarasiz', S3(...D(GEZ, 'p.send(ODULLER[i]);'))], ['s3-sifir', S3(...D(GEZ, 'p.send(i + ". " + ODULLER[i]);'))], ['s3-dort', S3(...D('var i = 0; i < 4; i++', NOLU))], ['s3-elle', S3(...[0, 1, 2, 3].map((n) => `p.send("${n + 1}. " + ODULLER[${n}]);`))], ['s3-dogru', C3],
    ],
    4: [
      ['s4-ayni', S4('0')], ['s4-liste', S4('Math.floor(Math.random() * LISTE.length)')], ['s4-parantez', S4('Math.floor(Math.random()) * ODULLER.length')], ['s4-yuvarla', S4('Math.round(Math.random() * ODULLER.length)')], ['s4-cagir', S4('Math.floor(Math.random * ODULLER.length)')],
      ['s4-yarim', S4('Math.random() * ODULLER.length')], ['s4-eksi', S4('Math.floor(Math.random() * (ODULLER.length - 1))')], ['s4-sabit', S4('2')], ['s4-dogru', S4(SANS)],
    ],
    5: [
      ['s5-ayni', S5('// hepsi listesini gez')], ['s5-liste', S5(...D(HER, 'hepsi.send("Selam");'))], ['s5-fazla', S5(...D('var i = 0; i <= hepsi.size(); i++', O, SELAM))], ['s5-p', S5(...D(HER, 'p.send("Selam");'))], ['s5-parantez', S5(...D('var i = 0; i < hepsi.size; i++', O, SELAM))],
      ['s5-sana', S5('var p = c.getSubject();', ...D(HER, 'p.send("Selam " + p.getName());'))], ['s5-tek', S5('var o = hepsi.get(0);', SELAM)], ['s5-hep', S5(...D(HER, 'var o = hepsi.get(0);', SELAM))], ['s5-elle', S5(...D(HER, O, 'o.send("Selam Ece");'))], ['s5-adsiz', S5(...D(HER, O, 'o.send("Selam");'))], ['s5-dogru', C5],
    ],
  },
});
