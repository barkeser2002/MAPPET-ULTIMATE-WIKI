// 5. ders: nokta, soran ve yapan yöntemler, imza okuma. Biçim: ../OKU.md
import {B, GIRIS, OZET, ders} from './sahne/arac.mjs';
const POS = 'var pos = p.getPosition();', GEZ = {konum: [2.7, 0.4]}, CANLI = {can: 20, kontrol: ['can']};
const HAVA = B(POS, '', 'p.send("§eYükseklik: " + Math.floor(pos.y));', 'p.setPosition(pos.x, pos.y + 5, pos.z);'), NOKTA = B('var ad = p.getName();', '', 'p.setHp(20);', 'p.send("Canın doldu, " + ad);');
const YER = B(POS, '', 'p.send("Yerin: " + pos.x);'), SELAM = B('', 'p.send("Selam!");'), BOSPOS = B(POS, '');
// Görevlerin başlangıç kodları; içine öğrencinin yazabileceği satırlar konur
const NEREDE = (s = 'Math.floor(pos.x)') => B(POS, '', `p.send("Yerin: " + ${s});`), IYI = (...s) => B('', ...s, 'p.send("§aİyileştin!");'), ISIN = (s = '// buraya setPosition satırını yaz') => B(POS, '', s), XP = (s) => s ? B('', s) : B('');
const X = 'Math.floor(pos.x)', Y = 'Math.floor(pos.y)', Z = 'Math.floor(pos.z)', V = ' + ", " + ';

export default ders({
  slug: 'nokta-ve-api', no: 5, seviye: 'kolay', baslik: 'Nokta ne demek: oyuna emir ver',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: HAVA, duzen: 'esit', on: 0.9, art: 1.6, c: [
      'Şimdiye kadar hep yazı gönderdik. Bu dersin sonunda oyuncuyu havaya ışınlayacaksın.',
      ['Çalıştırıyorum, gözün oyunda olsun. Hop, beş blok yukarı!', null, 0.3],
      ['Bu emri ezberlemedim, bir sayfadan okuyup yazdım. Bugün sen de aynısını yapacaksın.', null, 0.6],
    ], i: [
      ['@0:havaya', 'fare', '7:p.setPosition'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:gözün', 'fare', 'oyun'], ['@1:hop', 'kutla', 'oyun'], ['@2:ezberlemedim', 'fare', '7:setPosition'], ['@2:ezberlemedim', 'odak', [7]],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: NOKTA, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Kodda hep gördüğün o küçük nokta var ya, bugün onun ne dediğini öğreneceksin.',
      'Sonra dört iş yapacağız. Oyuncunun yerini soracak, canını dolduracak, onu havaya ışınlayacağız. Son emri de tek başına sen çözeceksin.',
    ], perde: {gorsel: GIRIS(5, 'Kolay', 'Nokta ne demek: oyuna emir ver', [['Oyuncunun yerini sormak', '@1:yerini'], ['Canını doldurmak', '@1:canını'], ['Havaya ışınlamak', '@1:havaya'], ['Bilmediğin bir emri okumak', '@1:emri']])}},
    {ad: 'nokta', kisim: 'anlat', bolum: 'Nokta ne demek', gosteri: true, adim: 1, kod: NOKTA, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Nokta, onun demektir. Solunda biri durur, sağında onun yapabildiği bir iş.',
      'Yani oyuncunun, adını ver. Parantez de şimdi yap demek.',
      'Bu işlere yöntem denir. Bazıları sorar ve cevap getirir, bazıları da bir şeyi değiştirir.',
      ['Hangisi olduğunu adının başı söyler. Get ver demek, set ayarla. Is ise evet mi, hayır mı diye sorar.', 'Hangisi olduğunu adının başı söyler. Get ver demek, set ayarla. İz ise evet mi, hayır mı diye sorar.'],
    ], perde: {gorsel: [
      {t: 'parcali', x: 260, y: 170, w: 1400, punto: 92, gir: 4, parcalar: [['p', 'oyuncu', '@0:solunda', 'mavi'], ['.', 'onun', 4, 'pembe', 'ust'], ['getName', 'adını ver', '@0:sağında', 'turuncu'], ['()', 'şimdi yap', '@1:parantez', 'mor', 'ust'], [';']]},
      {t: 'kod', x: 100, y: 610, w: 540, punto: 50, an: '@2:bazıları', r: 'mavi', satirlar: ['p.getHp()']}, {t: 'buyuk', x: 100, w: 540, y: 770, yazi: 'get: ver', punto: 66, an: '@3:get', r: 'mavi'},
      {t: 'kod', x: 690, y: 610, w: 540, punto: 50, an: '@2:değiştirir', r: 'turuncu', satirlar: ['p.setHp(20)']}, {t: 'buyuk', x: 690, w: 540, y: 770, yazi: 'set: ayarla', punto: 66, an: '@3:set', r: 'turuncu'},
      {t: 'kod', x: 1280, y: 610, w: 540, punto: 50, an: '@3:is', r: 'yesil', satirlar: ['p.isSneaking()']}, {t: 'buyuk', x: 1280, w: 540, y: 770, yazi: 'is: evet mi?', punto: 66, an: '@3:is', r: 'yesil'},
    ]}},
    {ad: 'soran', gosteri: true, adim: 1, kod: NOKTA, duzen: 'esit', on: 0.5, c: [
      'Gözünü deneyelim. Bu scriptte iki emir bir şey yapıyor, biri ise soru soruyor. Soranı bul, üstüne dokun.',
    ], i: [['@0:bu', 'fare', '5:']], dokun: {dogru: ['4:'], yakin: ['3:'], cevap: {dogru: 'soran-dogru', yakin: 'soran-kutu', baska: 'soran-yapan'}}},
    {ad: 'yer', bolum: 'Neredeyim', gosteri: true, adim: 1, kod: YER, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Oyuncunun yerini sorunca tek bir sayı gelmez. İçinde üç değer olan bir şey gelir.',
      ['x doğu batı, y yükseklik, z ise kuzey güney.', 'İks doğu batı, ye yükseklik, ze ise kuzey güney.'],
      'Onları da noktayla okursun. Ama parantez koymazsın, çünkü bunlar iş değil, içeride duran birer değer.',
    ], perde: {gorsel: [
      {t: 'kod', x: 460, y: 70, w: 1000, punto: 54, an: 4, r: 'mavi', satirlar: [POS]},
      {t: 'kutu', x: 330, y: 270, boy: 250, ad: 'pos.x', deger: [['@0:üç', '12.7']], gir: '@0:içinde', goster: '@0:içinde', r: 'mavi'}, {t: 'kutu', x: 835, y: 270, boy: 250, ad: 'pos.y', deger: [['@0:üç+6', '70']], gir: '@0:içinde+4', goster: '@0:içinde', r: 'yesil'},
      {t: 'kutu', x: 1340, y: 270, boy: 250, ad: 'pos.z', deger: [['@0:üç+12', '-3.2']], gir: '@0:içinde+8', goster: '@0:içinde', r: 'turuncu'},
      {t: 'buyuk', x: 205, w: 500, y: 630, yazi: 'doğu batı', punto: 56, an: '@1', r: 'mavi'}, {t: 'buyuk', x: 710, w: 500, y: 630, yazi: 'yükseklik', punto: 56, an: '@1:yükseklik', r: 'yesil'}, {t: 'buyuk', x: 1215, w: 500, y: 630, yazi: 'kuzey güney', punto: 56, an: '@1:kuzey', r: 'turuncu'},
      {t: 'duzelt', x: 460, y: 760, w: 1000, baslik: 'Değerin parantezi olmaz', yanlis: 'pos.x()', dogru: 'pos.x', an: '@2:parantez', duzelt: '@2:içeride', punto: 52},
    ]}},
    {ad: 'yer2', gosteri: true, adim: 1, kod: YER, ortam: GEZ, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Dördüncü satır yeri soruyor, gelen cevabı bir kutuya koyuyor. Çalıştırıyorum, ilk değer geldi.',
      ['Yanına bir değer daha ekliyorum. Aradaki virgül de bir yazı, o yüzden tırnak içinde.', null, 0.2],
      ['Yeniden çalıştırıyorum. İki değer yan yana, aralarında virgül var.', null, 0.2],
    ], i: [
      ['@0:dördüncü', 'fare', '4:p.getPosition'], ['@0:kutuya', 'fare', '4:pos'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:ilk', 'fare', 'sohbet'],
      ['@1:ekliyorum', 'arasina', 6, ');', ' + ", " + pos.z'], ['@1:virgül', 'fare', '6:, '], ['@2:yeniden', 'tikla', 'calistir'], ['@2:iki', 'fare', 'sohbet'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu script yalnızca ilk değeri söylüyor. Yüksekliği ve kuzey güneyi de sen ekle.',
      'Hazır parçadan iki tane daha gerekiyor. Aralarına virgül koymayı unutma.',
    ], i: [['@0:ilk', 'fare', '6:pos.x'], ['@1:hazır', 'fare', '6:Math'], ['@1:hazır', 'isaret', '6:Math.floor(pos.x)']]},
    {ad: 'can', bolum: 'Canı doldur', gosteri: true, adim: 2, kod: SELAM, ortam: CANLI, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Şimdi canı dolduralım. Can ayarlayan emre yirmi yazmak yeter mi?',
      'Buna yeter. Ama birinin zırhı en çok canını otuza çıkarmış, onun canı dolmadı.',
      'O yüzden sayıyı elle yazmaz, oyuna sorarız. Herkesin kendi sayısı gelir.',
    ], perde: {gorsel: [
      {t: 'kod', x: 610, y: 80, w: 700, punto: 62, an: 4, r: 'turuncu', satirlar: ['p.setHp(20);']},
      {t: 'tepki', x: 170, y: 250, w: 760, h: 400, kim: 'oyuncu', ad: 'En çok canı 20', yazi: 'Canım doldu!', an: '@1', durum: 'dogru', gir: 14}, {t: 'tepki', x: 990, y: 250, w: 760, h: 400, kim: 'oyuncu', ad: 'En çok canı 30', yazi: 'Bende on eksik.', an: '@1:dolmadı', durum: 'yanlis', gir: '@1:birinin'},
      {t: 'parcali', x: 360, y: 715, w: 1200, punto: 84, gir: '@2:oyuna', goster: '@2:oyuna', parcalar: [['p.getMaxHp()', 'en çok canını ver', '@2:sorarız', 'mavi']]},
    ]}},
    {ad: 'can2', gosteri: true, adim: 2, kod: SELAM, ortam: CANLI, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Can ayarlayan emre on yazıyorum, çalıştırıyorum. Kalpler yarıya indi.',
      ['Bir emrin içine soru da konur. Yazının yerine, adını sor diyorum.', null, 0.3],
      ['Çalıştırıyorum. İçerideki soru cevaplandı, gelen ad gönderildi.', null, 0.2],
    ], i: [
      ['@0:ayarlayan', 'ekle', 4, '    p.setHp(10);'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:kalpler', 'fare', 'hotbar'],
      ['@1:yazının', 'degistir', 6, '"Selam!"', 'p.getName()'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:içerideki', 'fare', '6:p.getName'], ['@2:gelen', 'fare', 'sohbet'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Bu script iyileştin diyor, ama kalplere dokunmuyor.',
      ['Boş satıra canı ayarlayan emri yaz. Parantezinin içine de en çok canı soran işi koy, adı getMaxHp.', 'Boş satıra canı ayarlayan emri yaz. Parantezinin içine de en çok canı soran işi koy, adı get maks ha pe.'],
    ], i: [['@0:iyileştin', 'fare', '5:İyileştin'], ['@0:kalplere', 'fare', 'hotbar'], ['@1:boş', 'fare', '4:'], ['@1:boş', 'isaret', '4:']]},
    {ad: 'imza', bolum: 'İmza okumak', gosteri: true, adim: 3, kod: BOSPOS, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Mappet’te yedi yüzden fazla yöntem var. Kimse ezberlemez, herkes sayfasından okur.',
      'Sayfada her birinin böyle bir satırı bulunur. Buna imza denir.',
      'Baştaki kelime cevabı anlatır. Buradaki, cevap vermem, yalnızca yaparım diyor. Sonra adı gelir, harfi harfine yazılır.',
      'Parantezin içi de senden ne istediği. Üç tane ondalıklı sayı, bu sırayla.',
      'Kullanırken tür kelimelerini yazmazsın, yalnızca sayıları verirsin.',
    ], perde: {gorsel: [
      {t: 'buyuk', y: 380, yazi: '700’den fazla yöntem', punto: 130, an: 4, son: '@1-6', r: 'sari', alt: 'Hepsi API sayfalarında yazılı.', altAn: '@0:sayfasından'},
      {t: 'parcali', x: 100, y: 240, w: 1720, punto: 52, gir: '@1', goster: '@1', parcalar: [['void', 'cevap vermez', '@2:cevap', 'mavi'], [' '], ['setPosition', 'adı', '@2:adı', 'turuncu', 'ust'], ['('], ['double x, double y, double z', 'üç sayı ister', '@3:üç', 'yesil'], [')']]},
      {t: 'duzelt', x: 260, y: 640, w: 1400, baslik: 'Türler yalnızca imzada durur', yanlis: 'p.setPosition(double 10, double 64, double 20);', dogru: 'p.setPosition(10, 64, 20);', an: '@4', duzelt: '@4:yalnızca', punto: 43},
    ]}},
    {ad: 'imza2', gosteri: true, adim: 3, kod: BOSPOS, duzen: 'esit', on: 0.5, art: 1, c: [
      'Canlı deneyelim. Işınlama emrini yazıyorum, üç değeri de oyuncunun kendi yerinden alıyorum.',
      ['Böyle kalsa yerinden kıpırdamazdı. İlkine üç ekliyorum, ötekiler aynı kalıyor.', null, 0.2],
      ['Çalıştırıyorum. Bak, bir anda yana kaydı!', null, 0.2],
    ], i: [
      ['@0:ışınlama', 'ekle', 5, '    p.setPosition(pos.x, pos.y, pos.z);'], ['@1:ilkine', 'arasina', 6, ', pos.y', ' + 3'], ['@1:ötekiler', 'fare', '6:pos.y'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:bak', 'fare', 'oyun'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Oyuncu bu kez beş blok yukarı çıksın, yana hiç kaymasın.',
      'Notun yerine ışınlama satırını yaz. Yükseklik kaçıncı sıradaydı, hatırla.',
    ], i: [['@0:oyuncu', 'fare', 'oyun'], ['@1:notun', 'fare', '6:// buraya'], ['@1:notun', 'isaret', '6:// buraya setPosition satırını yaz']]},
    {ad: 'emir', bolum: 'Bilmediğin bir emir', gosteri: true, adim: 4, kod: B(''), duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Bu emri sana anlatmayacağım. Oyuncuya deneyim puanı verir, gerisi imzasında yazıyor.',
      'Bir imza görünce kendine üç şey sor. Cevap veriyor mu? Adı ne? Benden ne istiyor?',
      'Yalnız bir kelime yeni. O da küsuratsız, tam sayı demek.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 260, y: 150, w: 1400, punto: 96, gir: 4, parcalar: [['void addXp('], ['int', 'tam sayı', '@2:kelime', 'mor', 'ust'], [' points)']]},
      {t: 'kagit', x: 460, y: 420, w: 1000, baslik: 'Üç soru', gir: '@1', goster: '@1', isler: [['Cevap veriyor mu?', '@1:cevap'], ['Adı ne?', '@1:adı'], ['Benden ne istiyor?', '@1:benden']]},
    ]}},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Oyuncuya on deneyim puanı ver.',
      'Çalıştırınca eşya çubuğunun üstündeki çizgiye bak, yeşil dolacak.',
    ], i: [['@0:on', 'fare', '4:'], ['@0:on', 'isaret', '4:'], ['@1:eşya', 'fare', 'hotbar'], ['@1:eşya', 'isaret', 'hotbar']]},
    {ad: 'soru', bolum: 'Kısa soru', soru: 5, duzen: 'soru', on: 0.5, c: ['Son bir soru. Bu imzayı da ilk kez görüyorsun. Sence ne işe yarar?']},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 4, kod: NOKTA, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Nokta, onun demektir. Parantez de şimdi yap.',
      'Adının başına bakınca sorduğunu mu yaptığını mı anlarsın.',
      'İmzanın başı cevabı, parantezinin içi senden istediğini söyler.',
      ['Yeni bir emir lazım olursa API sayfalarında ya da sitenin aramasında bulursun.', 'Yeni bir emir lazım olursa a pe i sayfalarında ya da sitenin aramasında bulursun.'],
    ], perde: {gorsel: OZET([['Nokta “onun” demektir.', '@0:nokta'], ['get ve is sorar, set değiştirir.', '@1:adının'], ['İmza: cevabı, adı, istedikleri.', '@2:imzanın'], ['Bilmediğin emir API sayfasında.', '@3:yeni']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Artık oyuna hem soru soruyor hem emir veriyorsun. Eline sağlık! Sıradaki derste scriptin cevaba göre kendi karar verecek.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu'], goster: 's1-goster', tani: {degismedi: 's1-ayni'}, baska: false,
      durum: [
        {hata: true, kod: 'pos\\.[xyz]\\s*\\(', ad: 's1-parantez', yer: '~p.send'}, {hata: true, kod: 'floor\\s*\\(\\s*[xyz]\\s*\\)', ad: 'hangi', yer: '~p.send', yazi: '6. satır: başına pos. ekle, örneğin pos.y'},
        {hata: true, kod: '\\)\\s*\\+?\\s*,\\s*(\\+|Math|pos)', ad: 's1-virgul', yer: '~p.send', yazi: '6. satır: virgülü tırnak içine al: ", "'}, {hata: true, kod: '\\)\\s*"\\s*,|"\\s*Math', ad: 'arti', yer: '~p.send', yazi: '6. satır: parçaların arasına + koy.'},
        {sohbet: 'NaN|undefined', ad: 's1-yok', yer: '~p.send'}, {kod: 'floor\\s*\\(\\s*pos\\.[xyz]\\s*[+,]', ad: 's1-tek', yer: '~p.send'}, {yok: 'pos\\.[xyz]', ad: 's1-elle', yer: '~p.send'},
        {yok: 'pos\\.y', kod: 'pos\\.z', ad: 's1-orta', yer: '~p.send'}, {yok: 'pos\\.z', kod: 'pos\\.y', ad: 's1-iki', yer: '~p.send'},
        {kod: 'pos\\.[xy]\\s*\\)?\\s*\\+\\s*(Math|pos)', ad: 's1-bitisik', yer: '~p.send'}, {kod: '\\+\\s*pos\\.[xyz]', ad: 's1-kusurat', yer: '~+ pos'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu'], goster: 's2-goster', tani: {degismedi: 's2-ayni'}, baska: false,
      durum: [
        {hata: true, kod: '(^|\\n)\\s*setHp|\\(\\s*getMaxHp', ad: 'kime', yer: '~MaxHp', yazi: '5. satır: başına p. ekle.'}, {hata: true, kod: 'getMaxHp\\s*\\)', ad: 's2-sor', yer: '~getMaxHp', yazi: '5. satır: getMaxHp yanına () ekle.'}, {hata: true, kod: 'setHp\\s*\\(\\s*\\)', ad: 's2-bos', yer: '~setHp'},
        {kod: 'setHp\\s*\\(\\s*\\d', ad: 's2-elle', yer: '~setHp'}, {kod: 'setHp\\s*\\(\\s*p\\.getHp', ad: 's2-kendi', yer: '~getHp'}, {hata: null, kod: 'setMaxHp', ad: 's2-max', yer: '~setMaxHp'}, {kod: 'getMaxHp', yok: 'setHp', ad: 's2-yalniz', yer: '~getMaxHp'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-ayni'}, baska: false,
      durum: [
        {kod: '//[^\\n]*setPosition\\s*\\(', ad: 'yorumda', yer: '~//'}, {hata: true, kod: '(^|\\n)\\s*void\\b', ad: 'imza', yer: '~void'}, {hata: true, kod: '\\bdouble\\b', ad: 'tur', yer: '~double'}, {hata: true, kod: '(^|\\n)\\s*setPosition', ad: 'kime', yer: '~setPosition', yazi: '6. satır: başına p. ekle.'},
        {hata: true, kod: '[(,]\\s*[xyz]\\b', ad: 'hangi', yer: '~setPosition', yazi: '6. satır: başlarına pos. ekle, örneğin pos.x'}, {hata: true, kod: 'setPosition\\s*\\(\\s*[^,()]*(,[^,()]*)?\\)', ad: 's3-uc', yer: '~setPosition'},
        {kod: 'setPosition\\s*\\(\\s*pos\\.[yz]|setPosition\\s*\\(\\s*pos\\.x[^,]*,\\s*pos\\.z', ad: 's3-sira', yer: '~setPosition'}, {kod: 'pos\\.[xz]\\s*[+-]\\s*\\d', ad: 's3-yana', yer: '~setPosition'}, {kod: 'pos\\.y\\s*-', ad: 's3-kac', yer: '~setPosition'}, {kod: 'pos\\.y\\s*\\+\\s*(?!5\\b)\\d', ad: 's3-kac', yer: '~setPosition'},
        {kod: 'setPosition\\s*\\(\\s*-?\\d', ad: 's3-elle', yer: '~setPosition'}, {kod: 'pos\\.y\\s*\\+?=', yok: 'p\\.setPosition', ad: 's3-kutu', yer: '~pos.y'}, {kod: 'setPosition\\s*\\(\\s*pos\\.x\\s*,\\s*pos\\.y\\s*,\\s*pos\\.z', ad: 's3-yerinde', yer: '~setPosition'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-ayni', eksik: 's4-ayni'}, baska: false,
      durum: [
        {hata: true, kod: '(^|\\n)\\s*void\\b', ad: 'imza', yer: '~void'}, {hata: true, kod: '\\bint\\b', ad: 'tur', yer: '~int'}, {hata: true, kod: '(^|\\n)\\s*addXp', ad: 'kime', yer: '~addXp', yazi: '4. satır: başına p. ekle.'}, {hata: true, kod: '\\(\\s*points', ad: 's4-points', yer: '~points'},
        {hata: true, kod: 'addXp\\s*\\(\\s*\\)', ad: 's4-bos', yer: '~addXp'}, {hata: null, kod: 'p\\.(?!addXp)\\w*(xp|exp|point|puan|level)\\w*\\s*\\(', ad: 's4-ad', yer: '~p.'}, {kod: 'addXp\\s*\\(', ad: 's4-kac', yer: '~addXp'},
      ],
    },
    5: {soru: ['s5-zorlar', 's5-dogru', 's5-hiz'], ipucu: ['s5-ipucu']},
  },
  tepki: {
    'soran-dogru': {c: ['Evet! Adını soruyor, gelen cevap da kutuya giriyor.'], i: [['@0:adını', 'fare', '4:getName'], ['@0:kutuya', 'fare', '4:ad ']]},
    'soran-kutu': {c: ['Aslında o da soruyor, script kimin için çalıştı diye. Bir alttaki satıra da bak.'], i: [['@0:alttaki', 'fare', '4:p.getName']]},
    'soran-yapan': {c: ['O satır bir şey yapıyor. Soranların adı get ya da is ile başlar.']},
    // Birkaç görevde ortak
    'kime': {c: [['Bu kimin işi, söylemedin. Başına p ve nokta koy.', 'Bu kimin işi, söylemedin. Başına pe ve nokta koy.']], i: [['@0', 'isaret', '$yer']]},
    'hangi': {c: ['Bu harf yer kutusunun içinde. Başına kutunun adını ve noktayı koy.'], i: [['@0', 'isaret', '$yer'], ['@0:kutunun', 'fare', '4:pos']]},
    'imza': {c: [['İmza olduğu gibi yazılmaz, o bir tarif. Satır p ve noktayla başlasın, parantezde yalnızca değer olsun.', 'İmza olduğu gibi yazılmaz, o bir tarif. Satır pe ve noktayla başlasın, parantezde yalnızca değer olsun.']], i: [['@0', 'isaret', '$yer']]},
    'tur': {c: ['Tür kelimesi yalnızca imzada durur. Onu sil, parantezde değer kalsın.'], i: [['@0', 'isaret', '$yer']]},
    'arti': {c: ['İki parça yan yana kalmış. Birleşmeleri için aralarına artı koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-dogru': {c: ['Oldu! Oyuncu nereye giderse gitsin yerini söyler.'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ayni': {c: ['Şimdilik tek değer var. Kapanan parantezden önce artı, tırnak içinde virgül, yine artı ve yükseklik gelsin.'], i: [['@0:tek', 'fare', 'sohbet'], ['@0:kapanan', 'fare', '6:);'], ['@0:kapanan', 'isaret', '6:);']]},
    's1-iki': {c: ['Yükseklik de geldi, güzel. Bir tane daha kaldı, kuzey güney.'], i: [['@0:yükseklik', 'fare', 'sohbet'], ['@0:bir', 'fare', '6:);']]},
    's1-orta': {c: ['Yükseklik atlanmış, o ikisinin arasına girecek.'], i: [['@0', 'fare', '$yer'], ['@0', 'isaret', '$yer']]},
    's1-bitisik': {c: ['Sayılar birbirine yapışmış. Aralarına tırnak içinde bir virgül ve boşluk koy.'], i: [['@0:sayılar', 'fare', 'sohbet'], ['@0:aralarına', 'isaret', '$yer']]},
    's1-tek': {c: ['Yuvarlamaya tek değer girer. Üçünü ayrı ayrı yuvarla, aralarına virgül ekle.'], i: [['@0', 'isaret', '$yer']]},
    's1-kusurat': {c: ['Yeni eklediğin değer yuvarlanmamış. Onu da ilk değerdeki gibi yuvarla.'], i: [['@0', 'isaret', '$yer'], ['@0:ilk', 'fare', '6:Math']]},

    's1-parantez': {c: ['Bunlar iş değil, duran birer değer. Harflerin sonundaki parantezleri sil.'], i: [['@0', 'isaret', '$yer']]},
    's1-virgul': {c: ['Araya koyduğun virgül de bir yazı. Onu tırnak içine al, iki yanına artı koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-yok': {c: ['Öyle bir değer yok, o yüzden sayı gelmedi. Değerin harfini küçük yaz.'], i: [['@0:sayı', 'fare', 'sohbet'], ['@0:harfi', 'isaret', '$yer']]},
    's1-elle': {c: ['Böyle hep aynı yeri yazar. Değerleri yer kutusundan oku, oyuncu yürüyünce değişsin.'], i: [['@0', 'isaret', '$yer'], ['@0:kutusundan', 'fare', '4:pos']]},
    's1-ipucu': {c: ['Yuvarlanan parçayı kopyala, yanına bir daha koy, içindeki harfi değiştir. Araya tırnaklı virgül gelsin.'], i: [['@0', 'fare', '6:Math'], ['@0', 'isaret', '6:Math.floor(pos.x)']]},

    's1-goster': {gosteri: true, kod: NEREDE(), ortam: GEZ, c: ['Satırın sonuna geliyorum. Virgül, sonra yükseklik.', ['Bir virgül daha, sonra kuzey güney.', null, 0.2], ['Çalıştırıyorum. İşte tam yeri.', null, 0.2]], i: [['@0:satırın', 'arasina', 6, ');', V + Y], ['@1', 'arasina', 6, ');', V + Z], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:işte', 'fare', 'sohbet']]},
    's2-dogru': {c: ['Kalpler doldu! Herkeste çalışır, çünkü sayıyı oyuna sordun.'], i: [['@0', 'kutla', 'oyun'], ['@0:kalpler', 'fare', 'hotbar'], ['@0:sordun', 'fare', '5:p.getMaxHp']]},
    's2-ayni': {c: ['İyileştin yazdı, ama kalpler yerinde sayıyor. Canı ayarlayan satırı da ekle.'], i: [['@0:kalpler', 'fare', 'hotbar'], ['@0:canı', 'fare', '4:'], ['@0:canı', 'isaret', '4:']]},
    's2-elle': {c: ['En çok canı farklı olanda bu sayı tutmaz. Yerine en çok canı soran işi koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-sor': {c: ['Adını yazdın, ama şimdi yap demedin. Sonuna açılıp kapanan bir parantez ekle.'], i: [['@0', 'isaret', '$yer']]},
    's2-bos': {c: ['Parantez boş, can kaç olsun belli değil. İçine en çok canı soran işi yaz.'], i: [['@0', 'isaret', '$yer']]},
    's2-kendi': {c: ['Oyuncuya zaten olan canını verdin. Onun yerine en çok canını sor.'], i: [['@0', 'isaret', '$yer']]},
    's2-max': {c: ['Bu emir en çok canla ilgili. Bize canı ayarlayan gerek, adı daha kısa.'], i: [['@0', 'isaret', '$yer']]},
    's2-yalniz': {c: ['Soruyu sordun, ama cevap boşa gitti. Onu canı ayarlayan emrin parantezine koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-ipucu': {c: [['İki emir iç içe girecek. Dışta setHp, içinde getMaxHp. İkisi de p ve noktayla başlar.', 'İki emir iç içe girecek. Dışta set ha pe, içinde get maks ha pe. İkisi de pe ve noktayla başlar.']], i: [['@0', 'fare', '4:'], ['@0', 'isaret', '4:']]},
    's2-goster': {gosteri: true, kod: IYI(), ortam: {can: 6, kontrol: ['can']}, c: ['Canı ayarlayan emri yazıyorum. İçine de en çok canını soran işi koyuyorum.', ['Çalıştırıyorum. Bütün kalpler doldu.', null, 0.2]], i: [['@0:canı', 'ekle', 4, '    p.setHp(p.getMaxHp());'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:bütün', 'fare', 'hotbar']]},
    's3-dogru': {c: ['Uçtu! İmzayı okudun, üç değeri verdin, oyun da yaptı.'], i: [['@0', 'kutla', 'oyun']]},
    's3-ayni': {c: ['Burada yalnızca not duruyor. Onu sil, yerine ışınlama satırını yaz.'], i: [['@0', 'fare', '6:'], ['@0', 'isaret', '6:']]},
    's3-yerinde': {c: ['Sıra doğru, ama oyuncu kendi yerine ışınlandı. Ortadaki değere beş ekle.'], i: [['@0:ortadaki', 'fare', '$yer'], ['@0:ortadaki', 'isaret', '$yer']]},
    's3-yana': {c: ['Oyuncu yana kaydı. Yalnızca ortadaki değere, yani yüksekliğe ekleme yap.'], i: [['@0', 'isaret', '$yer'], ['@0:ortadaki', 'fare', '$yer']]},
    's3-kac': {c: ['Yükseklik değişti, ama tam beş blok yukarı değil. Eklediğin sayıya bak.'], i: [['@0:eklediğin', 'isaret', '$yer']]},
    's3-sira': {c: ['Değerlerin sırası karışmış. İmzadaki sıraya uy, yükseklik ortada.'], i: [['@0', 'isaret', '$yer']]},
    's3-uc': {c: ['Bu emir üç değer ister, burada eksik var. Değişmeyenleri de olduğu gibi yaz.'], i: [['@0', 'isaret', '$yer']]},
    's3-elle': {c: ['Böyle herkes aynı noktaya gider. Değerleri dördüncü satırdaki kutudan al.'], i: [['@0', 'isaret', '$yer'], ['@0:dördüncü', 'fare', '4:pos']]},
    's3-kutu': {c: ['Kutudaki sayı değişti, ama oyuncunun haberi yok. Yeni yeri ışınlama emriyle ver.'], i: [['@0', 'isaret', '$yer']]},
    's3-ipucu': {c: ['Emir üç değer istiyor. Baştaki ile sondaki kalır, yalnızca ortadaki değişir.'], i: [['@0', 'fare', '6:'], ['@0', 'isaret', '6:']]},
    's3-ipucu2': {c: ['Yüksekliği kutudan oku, hemen yanına artı beş yaz.'], i: [['@0:kutudan', 'fare', '4:pos'], ['@0:kutudan', 'isaret', '4:pos']]},
    's3-goster': {gosteri: true, kod: ISIN(), c: ['Notu siliyorum, ışınlama emrini yazıyorum. Ortadaki değere beş ekli.', ['Çalıştırıyorum. Havada!', null, 0.2]], i: [['@0', 'degistir', 6, '// buraya setPosition satırını yaz', 'p.setPosition(pos.x, pos.y + 5, pos.z);'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:havada', 'fare', 'oyun']]},
    's4-dogru': {c: ['İşte bu! Kimse anlatmadı, imzasından kendin çıkardın.'], i: [['@0', 'kutla', 'hotbar']]},
    's4-ayni': {c: [['Satır hâlâ boş. p ve noktayla başla, sonra imzadaki adı yaz.', 'Satır hâlâ boş. Pe ve noktayla başla, sonra imzadaki adı yaz.']], i: [['@0', 'fare', '4:'], ['@0', 'isaret', '4:']]},
    's4-points': {c: ['O kelime ne istediğini anlatıyor. Yerine vereceğin puanı, yani bir sayı yaz.'], i: [['@0', 'isaret', '$yer']]},
    's4-bos': {c: ['Kaç puan vereceğini söylemedin. Parantezin içine sayıyı yaz.'], i: [['@0', 'isaret', '$yer']]},
    's4-kac': {c: ['Emri doğru okumuşsun. Yalnız on puan istemiştik, sayıyı değiştir.'], i: [['@0:sayıyı', 'fare', '$yer'], ['@0:sayıyı', 'isaret', '$yer']]},
    's4-ad': {c: ['Akla yakın bir ad, ama imzada başka yazıyor. Harfi harfine onu kullan.'], i: [['@0', 'isaret', '$yer'], ['@0:imzada', 'fare', 'gorev']]},
    's4-ipucu': {c: ['Cevap vermiyor, yani kutu gerekmez. Tek istediği kaç puan olduğu.'], i: [['@0', 'fare', '4:']]},
    's4-ipucu2': {c: [['p, nokta, imzadaki ad, parantez içinde on. Sonuna da noktalı virgül.', 'Pe, nokta, imzadaki ad, parantez içinde on. Sonuna da noktalı virgül.']], i: [['@0', 'fare', '4:'], ['@0', 'isaret', '4:']]},
    's4-goster': {gosteri: true, kod: XP(), c: ['İmzadaki adı yazıyorum, parantezine de on koyuyorum.', ['Çalıştırıyorum. Yeşil çizgi ilerledi.', null, 0.2]], i: [['@0:imzadaki', 'ekle', 4, '    p.addXp(10);'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:yeşil', 'fare', 'hotbar']]},
    's5-dogru': {c: ['Doğru! Yalnızca soruyor, kimseyi eğdirmiyor.']},
    's5-zorlar': {c: ['Zorlasaydı adı set ile başlardı. Bunun adı neyle başlıyor?']},
    's5-hiz': {c: ['Sayı verseydi başında bir sayı türü yazardı. Buradaki, evet ya da hayır demek.']},
    's5-ipucu': {c: ['İki yere bak. Baştaki kelime cevabın türü, adın başı da sorduğunu mu yaptığını mı söyler.']},
  },
  /** Deneme: görev → [beklenen cevap, kod satırları ya da şık no] */
  dene: {
    1: [
      ['s1-ayni', NEREDE()], ['s1-iki', NEREDE(X + V + Y)], ['s1-orta', NEREDE(X + V + Z)], ['s1-bitisik', NEREDE(X + ' + ' + Y + ' + ' + Z)], ['s1-tek', NEREDE('Math.floor(pos.x + pos.y + pos.z)')], ['s1-kusurat', NEREDE(X + V + 'pos.y' + V + 'pos.z')],
      ['s1-parantez', NEREDE(X + V + 'Math.floor(pos.y())' + V + 'Math.floor(pos.z())')], ['hangi', NEREDE(X + V + 'Math.floor(y)' + V + 'Math.floor(z)')], ['s1-virgul', NEREDE(X + ' + , + ' + Y + ' + , + ' + Z)], ['arti', NEREDE(X + ' ", " ' + Y + ' ", " ' + Z)],
      ['s1-yok', NEREDE(X + V + 'Math.floor(pos.Y)' + V + 'Math.floor(pos.Z)')], ['s1-elle', B(POS, '', 'p.send("Yerin: 0, 64, 0");')], ['harf', NEREDE(X + V + 'math.floor(pos.y)' + V + 'math.floor(pos.z)')], ['parantez', NEREDE(X + V + 'Math.floor(pos.y' + V + Z)], ['tirnak', NEREDE(X + ' + ", + ' + Y + V + Z)],
      ['s1-dogru', NEREDE(X + V + Y + V + Z)],
    ],
    2: [
      ['s2-ayni', IYI()], ['s2-elle', IYI('p.setHp(20);')], ['kime', IYI('p.setHp(getMaxHp());')], ['s2-sor', IYI('p.setHp(p.getMaxHp);')], ['s2-bos', IYI('p.setHp();')], ['s2-kendi', IYI('p.setHp(p.getHp());')], ['s2-max', IYI('p.setMaxHp(20);')], ['s2-yalniz', IYI('p.getMaxHp();')],
      ['harf', IYI('p.sethp(p.getMaxHp());')], ['parantez', IYI('p.setHp(p.getMaxHp();')], ['s2-dogru', IYI('p.setHp(p.getMaxHp());')],
    ],
    3: [
      ['s3-ayni', ISIN()], ['yorumda', ISIN('// p.setPosition(pos.x, pos.y + 5, pos.z);')], ['s3-yerinde', ISIN('p.setPosition(pos.x, pos.y, pos.z);')], ['s3-yana', ISIN('p.setPosition(pos.x + 5, pos.y, pos.z);')], ['s3-kac', ISIN('p.setPosition(pos.x, pos.y + 10, pos.z);')], ['s3-sira', ISIN('p.setPosition(pos.y + 5, pos.x, pos.z);')], ['s3-uc', ISIN('p.setPosition(pos.y + 5);')],
      ['s3-elle', ISIN('p.setPosition(10, 69, 20);')], ['s3-kutu', ISIN('pos.y = pos.y + 5;')], ['hangi', ISIN('p.setPosition(x, y + 5, z);')], ['kime', ISIN('setPosition(pos.x, pos.y + 5, pos.z);')], ['tur', ISIN('p.setPosition(double pos.x, double pos.y + 5, double pos.z);')], ['imza', ISIN('void setPosition(double x, double y + 5, double z)')],
      ['harf', ISIN('p.setposition(pos.x, pos.y + 5, pos.z);')], ['s3-dogru', ISIN('p.setPosition(pos.x, pos.y + 5, pos.z);')],
    ],
    4: [
      ['s4-ayni', XP()], ['kime', XP('addXp(10);')], ['tur', XP('p.addXp(int 10);')], ['imza', XP('void addXp(int points)')], ['s4-points', XP('p.addXp(points);')], ['s4-bos', XP('p.addXp();')], ['s4-kac', XP('p.addXp(5);')], ['s4-ad', XP('p.giveXp(10);')], ['harf', XP('p.addXP(10);')], ['nokta', XP('paddXp(10);')],
      ['s4-dogru', XP('p.addXp(10);')],
    ],
    5: [['s5-zorlar', 0], ['s5-hiz', 2], ['s5-dogru', 1]],
  },
});
