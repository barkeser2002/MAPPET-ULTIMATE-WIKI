// Anlatım metni ve sahneler. Zamanlar "@cümle:sözcük+kare" ile anlatıma bağlanır; bkz. src/zamanlama.ts
// Cümle: 'metin' ya da ['altyazı', 'okunuş' | null, cümleden sonra bekleme (sn)]
const TAM = {x: 0, y: 0, w: 1920, h: 1080, cerceve: false};
const KOD = ['function main(c)', '{', '    var p = c.getSubject();', '', '    p.send("Merhaba!");', '}'];
const ISKELET = ['function main(c)', '{', '    // Code...', '    var s = c.getSubject();', '}'];
const IKILI = ['function main(c)', '{', '    var p = c.getSubject();', '', '    p.send("Bir");', '    p.send("İki");', '}'];
const BENIM = [...KOD.slice(0, 4), '    p.send("Bu benim ilk scriptim");', '}'];
const BENIM2 = [...BENIM.slice(0, 5), '    p.send("Bu da ikinci satır");', '}'];
const SOL = {t: 'editor', x: 80, y: 70, w: 1180, h: 820, punto: 60};
const G1 = KOD.map((x) => x.replace('Merhaba!', 'Ben yazdım!')), G2 = [...G1.slice(0, 5), '    p.send("Bu da ikinci!");', '}'];
const GENIS = {t: 'editor', x: 890, y: 50, w: 970, h: 640, punto: 47}, DUGME = {t: 'dugme', x: 1530, y: 716};
// Köy: köylü yolun solunda, hayvanlar çayırda
const KOY = [
  {tur: 'villager', x: 2.3, z: 8.6, yon: 165, salla: ['@2', '@2+14', '@2+28']},
  {tur: 'pig', x: -4, z: 7, yol: [[-60, -5, 7.5], [330, -3.4, 6.2], [700, -6, 5]]},
  {tur: 'sheep', x: 6, z: 9, yol: [[0, 8, 9.5], [260, 5.4, 10.5]], yon: 140},
  {tur: 'chicken', x: 1, z: 13, yol: [[40, -1.6, 12], [300, 1.2, 13.5]], yon: 200},
];
const K1 = ['function main(c)'], K2 = ['function main(c)', '{', '', '}'], K3 = [...KOD.slice(0, 3), '}'];
const SAG = {x: 1300, y: 70, w: 540, h: 820};

const SAKIN = KOY.map((k) => ({...k, salla: undefined}));

export default {
  slug: 'panel-ve-ilk-calistirma', no: 1, seviye: 'kolay', baslik: 'İlk scriptini çalıştır',
  sahneler: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', on: 0.9, art: 0.5, cumleler: [
      'Merhaba, ben Barış. Bu dersin sonunda ne yapmış olacağını hemen göstereyim.',
      ['Şu altı satır benim scriptim. Çalıştır düğmesine basıyorum.', null, 0.5],
      ['Ve işte, oyun benimle konuştu! Bu yazıyı oyuna ben koydum.', null, 0.4],
    ], gorsel: [
      {t: 'oyun', ...TAM, canlilar: KOY, bak: [[0, 0.3, -7, 26, 3], ['@0:göstereyim', 0.2, 2.2, 0, 5], ['@2', 0.2, 2.6, 0, 6], ['@son+40', 0.3, 3.4, -10, 5]], vur: ['@1:basıyorum+6'], sohbet: [['@2', 'Merhaba!']]},
      {...GENIS, kod: KOD, okuma: [[1, '@1!+2'], [3, '@1!+7'], [5, '@1!+12']], okumaSon: '@2', kay: [[-99, 1100, 0], ['@1-10', 0, 0], ['@2+6', 1100, 0]]},
      {...DUGME, bas: ['@1:basıyorum+6'], kay: [[-99, 1100, 0], ['@1-4', 0, 0], ['@2+6', 1100, 0]]},
      {t: 'fare', duraklar: [['@1-4', 1080, 900], ['@1:şu', '3:getSubject'], ['@1:altı', '5:Merhaba'], ['@1:basıyorum+6', 1690, 770, true]], son: '@2+4'},
      {t: 'kutlama', x: 330, y: 880, an: '@2'},
    ], kamera: [['@2+4', 566, 760, 1.7], ['@2:yazıyı', 960, 540, 1]]},
    {ad: 'sonuc2', gecis: 'kes', art: 1.3, cumleler: [
      ['Yazıyı değiştirebilirim.', null, 1.9],
      ['Altına bir satır daha ekleyebilirim.', null, 1.6],
      ['Yeniden basıyorum. İki emir, iki mesaj!', null, 0.3],
      'Birkaç dakika sonra bunu sen yapacaksın.',
    ], gorsel: [
      {t: 'oyun', ...TAM, canlilar: KOY.map((k) => ({...k, yol: k.yol && k.tur === 'pig' ? [[-60, -3.4, 6.2], [300, -6, 5]] : undefined, ...(k.tur === 'sheep' ? {x: 5.4, z: 10.5} : k.tur === 'chicken' ? {x: 1.2, z: 13.5} : {}), salla: ['@2:iki', '@2:iki#2', '@3:sen']})), bak: [[-6, 0.3, 3.4, -10, 5], [50, 0.3, 3.4, 0, 6], ['@3', 0.3, 3.4, 0, 6], ['@son+20', 0.5, 6.4, -24, 3]], vur: ['@2:basıyorum'], sohbet: [[-20, 'Merhaba!'], ['@2:iki', 'Ben yazdım!'], ['@2:iki#2', 'Bu da ikinci!']]},
      {...GENIS, kod: KOD, degis: [['@0:değiştirebilirim', G1, 1.5], ['@1:ekleyebilirim', G2, 1.5]], kay: [[-99, 1100, 0], [2, 0, 0], ['@2:iki-8', 1100, 0]]},
      {...DUGME, bas: ['@2:basıyorum'], kay: [[-99, 1100, 0], [8, 0, 0], ['@2:iki-8', 1100, 0]]},
      {t: 'fare', duraklar: [['@0', 1080, 900], ['@0:değiştirebilirim-2', '5:Merhaba!', true], ['@1:ekleyebilirim-2', '5:");', true], ['@2:basıyorum', 1690, 770, true]], son: '@2:iki-8'},
      {t: 'kutlama', x: 330, y: 860, an: '@2:iki#2+2'},
    ], kamera: [['@2:iki-2', 566, 760, 1.7], ['@3', 960, 540, 1]]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', kisim: 'anlat', bolum: 'Başlarken', on: 0.7, art: 0.6, cumleler: [
      'Şimdi baştan alalım, adım adım birlikte yapalım. Hayatında hiç kod yazmamış olman sorun değil.',
      'Bu dersin sonunda üç şeyi biliyor olacaksın. Script nedir, nereye yazılır ve nasıl çalıştırılır.',
    ], gorsel: [
      {t: 'oyun', ...TAM, canlilar: SAKIN, sohbet: [[-20, 'Merhaba!']], kay: [[4, 1000, 230, 0.44]]},
      {t: 'ders', y: 270, seviye: 'Kolay', no: 1, baslik: 'İlk scriptini çalıştır', an: 6, son: '@1-4'},
      {t: 'maddeler', x: 110, y: 230, w: 860, baslik: 'Üç şey öğreneceksin', an: '@1', maddeler: [['Script nedir?', '@1:script'], ['Nereye yazılır?', '@1:nereye'], ['Nasıl çalıştırılır?', '@1:nasıl']], punto: 66},
    ]},
    {ad: 'nedir', bolum: 'Script nedir?', on: 0.6, cumleler: [
      'Şu kelimeyle başlayalım, script ne demek?',
      'Script, sunucuya verdiğin bir iş listesidir.',
      'Evden çıkarken arkadaşına bıraktığın bir not gibi düşün. Kapıyı kilitle, ışığı kapat, kediye mama ver.',
      'Arkadaşın listeyi yukarıdan aşağı okur ve sırayla yapar. Mappet de tam olarak bunu yapar.',
    ], gorsel: [
      {t: 'buyuk', y: 330, yazi: 'script', an: '@0:script', son: '@2-6', punto: 230, alt: 'sunucuya verdiğin iş listesi', altAn: '@1:sunucuya'},
      {t: 'kagit', x: 170, y: 190, w: 740, baslik: 'Çıkarken yapılacaklar', gir: '@2-2', isler: [['Kapıyı kilitle', '@2:kapıyı'], ['Işığı kapat', '@2:ışığı'], ['Kediye mama ver', '@2:kediye']], okuma: [[1, '@3:yukarıdan'], [2, '@3:okur'], [3, '@3:yapar']]},
      {t: 'kagit', x: 1010, y: 190, w: 740, baslik: 'Mappet’in listesi', gir: '@3:mappet-10', isler: [['Oyuncuyu bul', '@3:mappet'], ['Ona yazı gönder', '@3:mappet+5'], ['Sandığı aç', '@3:mappet+10']], okuma: [[1, '@3:tam'], [2, '@3:bunu'], [3, '@3:yapar#2']]},
    ]},
    {ad: 'fark', cumleler: [
      'Ama arada önemli bir fark var.',
      'Arkadaşın yanlış yazdığın bir kelimeyi tahmin eder, Mappet ise tahmin etmez.',
      'Bir harf eksikse durur ve sana nerede durduğunu söyler. Bu kötü bir şey değil, hatayı bulmanı kolaylaştırır.',
    ], gorsel: [
      {t: 'kagit', x: 130, y: 220, w: 740, baslik: 'Çıkarken yapılacaklar', isler: [['Kapıyı kilitle', -20], ['Işığı kapat', -20], ['Kediye mma ver', -20]], okuma: [[3, '@1:yanlış']]},
      {t: 'etiket', x: 500, y: 640, yazi: 'Bir harf eksik', an: '@1:yanlış', yer: 'alt', uzak: 80, punto: 54},
      {t: 'tepki', x: 960, y: 60, w: 830, h: 400, kim: 'oyuncu', ad: 'Arkadaşın', gir: '@1-4', an: '@1:tahmin', durum: 'dogru', yazi: '“Mama” demek istemiş.'},
      {t: 'tepki', x: 960, y: 500, w: 830, h: 400, kim: 'mappet', ad: 'Mappet', gir: '@1:mappet-6', an: '@1:etmez', durum: 'yanlis', yazi: '3. satırda durdum. “mma” ne demek?'},
    ]},
    {ad: 'ornek', cumleler: [
      'Peki scriptlerle neler yapılır?',
      'Sunucuya giren oyuncuyu selamlayabilirsin, bir köylüyle konuşunca görev başlatabilirsin, bir düğmeyle gizli bir kapı açabilirsin.',
      'Hepsi aynı yerden başlar, küçük bir iş listesinden.',
    ], gorsel: [
      {t: 'oyun', x: 90, y: 120, w: 560, h: 560, olcek: 0.94, ad: 'Karşılama', bak: [[0, 0, 0, 0, 5]], canlilar: [{tur: 'player', ad: 'Ada', x: 0, z: 5, yol: [['@1', 0.6, 14], ['@1:selamlayabilirsin', -0.4, 4.2]], yon: 180, salla: ['@1:selamlayabilirsin+6', '@1:selamlayabilirsin+16']}], sohbet: [['@1:selamlayabilirsin', '§aHoş geldin, Ada!']], goster: '@1-4', oyuncuX: 120},
      {t: 'oyun', x: 680, y: 120, w: 560, h: 560, olcek: 0.94, ad: 'Görev', varlik: [{tur: 'koylu', x: 150, unlem: '@1:görev'}], bak: [[0, 0.4, 4.4, 4, 8], ['@1:köylüyle', 0.4, 4.4, 4, 8], ['@1:görev', 0.4, 5.6, 0, 6]], vur: ['@1:konuşunca'], canlilar: [{tur: 'villager', x: 0.4, z: 9, yon: 180, unlem: '@1:görev'}], oyuncuX: 100, sohbet: [['@1:başlatabilirsin', '§e5 elma getir']], goster: '@1:köylüyle-8'},
      {t: 'oyun', x: 1270, y: 120, w: 560, h: 560, olcek: 0.94, ad: 'Gizli kapı', varlik: [{tur: 'kapi', x: 150, ac: '@1:açabilirsin'}], yer: 'kale', vur: ['@1:düğmeyle+6'], bak: [[0, 0, 3, 0, 4], ['@1:açabilirsin', 0, 3, 0, 4], ['@son', 0, 6.6, 0, 6]], ek: [0, 1, 2].map((i) => [`@1:açabilirsin+${i * 5}`, [-1, 0, 1].map((x) => ['air', x, 66 - i, 9])]), parcacik: [0, 1, 2].map((i) => [`@1:açabilirsin+${i * 5}`, 'cloud', 0, 66.5 - i, 9.5, 10, 1.2, 0.05]), oyuncuX: 95, goster: '@1:düğmeyle-8'},
      {t: 'buyuk', x: 90, w: 560, y: 706, yazi: 'Selamla', punto: 66, an: '@1:selamlayabilirsin'},
      {t: 'buyuk', x: 680, w: 560, y: 706, yazi: 'Görev ver', punto: 66, an: '@1:görev'},
      {t: 'buyuk', x: 1270, w: 560, y: 706, yazi: 'Kapı aç', punto: 66, an: '@1:açabilirsin'},
      {t: 'buyuk', y: 806, yazi: 'Hepsi küçük bir iş listesi', punto: 76, r: 'yesil', an: '@2:küçük'},
    ]},
    {ad: 'panel', bolum: 'Mappet panelini aç', on: 0.6, cumleler: [
      'Şimdi yazacağımız yeri açalım.',
      'Denemelerini kendi açtığın tek oyunculu bir dünyada yap, orada kimsenin oyununu bozmazsın.',
      'Oyundayken eşittir tuşuna bas.',
      'Açılan bu pencerenin adı Mappet paneli, bütün işimiz burada geçecek.',
    ], gorsel: [
      {t: 'oyun', ...TAM, canlilar: SAKIN},
      {t: 'buyuk', x: 260, w: 1400, y: 90, zemin: true, yazi: 'Tek oyunculu dünya', punto: 110, alt: 'Kendi dünyanda dene, kimsenin oyunu bozulmaz.', an: '@1:tek', altAn: '@1:orada', son: '@2-6'},
      {t: 'tus', x: 960, y: 420, boy: 300, yazi: '=', gir: '@2', bas: '@2:bas', gizle: '@3-12'},
      {t: 'panel', ac: '@3-12'},
      {t: 'etiket', x: 960, y: 420, yazi: 'Mappet paneli', an: '@3:mappet', yer: 'ust', punto: 72},
    ]},
    {ad: 'ekle', gecis: 'kes', cumleler: [
      'Panelin bölümleri arasından scriptleri seç.',
      'Listenin üstündeki artı düğmesine bas. Senden bir ad isteyecek, ilk yaz ve onayla.',
      ['Listede ilk.js göründü. Sondaki bu ek, dosyanın bir script olduğunu söyler ve Mappet onu kendisi ekler.',
        'Listede yeni dosyan göründü. Sondaki bu ek, dosyanın bir script olduğunu söyler ve Mappet onu kendisi ekler.'],
    ], gorsel: [
      {t: 'oyun', ...TAM, canlilar: SAKIN},
      {t: 'panel', script: '@0:seç', arti: '@1:bas', ekle: ['@1:bas+14', '@1:ilk', '@1:onayla+8']},
      {t: 'fare', duraklar: [['@0', 900, 640], ['@0:seç', 192, 366, true], ['@1:bas', 1738, 98, true], ['@1:bas+34', 1230, 760]], son: '@2-10'},
      {t: 'etiket', x: 196, y: 352, yazi: 'Scriptler', an: '@0:seç+6', son: '@1-4', yer: 'sag', uzak: 90, punto: 60},
      {t: 'etiket', x: 1530, y: 232, yazi: '.js, bu bir script demek', an: '@2:ek', yer: 'alt', uzak: 90, punto: 48},
    ]},
    {ad: 'yaz', bolum: 'Kodu yaz', on: 0.6, cumleler: [
      'Karşına hazır bir iskelet gelir. Hepsini sil, çünkü sıfırdan biz yazacağız.',
      'Satır satır yazalım, her satırda ne dediğimizi konuşalım.',
    ], gorsel: [
      {t: 'editor', x: 210, y: 70, w: 1500, h: 820, punto: 60, kod: ISKELET, degis: [['@0:sil', []]]},
      {t: 'fare', duraklar: [['@0', 1500, 700], ['@0:iskelet', '3:Code'], ['@0:sil-14', '1:function', true]], son: '@1'},
      {t: 'buyuk', y: 380, yazi: 'Boş sayfa. Başlıyoruz.', punto: 110, an: '@1', son: '@son-6'},
    ]},
    {ad: 'main', bolum: 'Satır satır yaz', on: 0.6, cumleler: [
      ['En üstten başlayalım. function, bir iş tanımlıyorum demek.', 'En üstten başlayalım. Fankşın, bir iş tanımlıyorum demek.'],
      ['main ise o işin adı.', 'Meyn ise o işin adı.'],
      'Mappet scripti açınca içinde bu adı arar. Başka bir ad yazarsan aradığını bulamaz ve hiçbir satır çalışmaz.',
      ['Parantezin içindeki c harfine şimdilik takılma, Mappet’in sana uzattığı bir bilgi paketi olarak düşün.',
        'Parantezin içindeki ce harfine şimdilik takılma, Mappet’in sana uzattığı bir bilgi paketi olarak düşün.'],
    ], gorsel: [
      {...SOL, kod: [], degis: [['@0:function-8', ['function'], 2.4], ['@1', K1, 2.4]], isaret: [
        {metin: 'function', satir: 1, bas: '@0:iş', son: '@1', etiket: 'bir iş tanımla', renk: 'mavi'},
        {metin: 'main', satir: 1, bas: '@1:o', son: '@3', etiket: 'işin adı', renk: 'yesil'},
        {metin: 'c', kacinci: 2, satir: 1, bas: '@3:c', etiket: 'bilgi paketi', renk: 'turuncu'}]},
      {t: 'kagit', x: 1310, y: 170, w: 530, baslik: 'main', gir: '@1:adı', goster: '@1:adı', gizle: '@2-4', isler: [['Oyuncuyu bul', '@1:adı'], ['Yazı gönder', '@1:adı+6']]},
      {t: 'duzelt', x: 1300, y: 260, w: 560, punto: 37, baslik: 'Mappet hangi adı arar?', yanlis: 'function basla(c)', dogru: 'function main(c)', an: '@2:mappet', duzelt: '@2:mappet+20', gizle: '@3-4'},
      {t: 'kutu', x: 1400, y: 230, boy: 340, ad: 'c', deger: [], gir: '@3:mappet', goster: '@3:mappet'},
      {t: 'fare', duraklar: [['@0', 1100, 700], ['@0:iş', '1:function'], ['@1:o', '1:main'], ['@2:aradığını', 1560, 430], ['@3:c', '1:(c)'], ['@3:bilgi', 1570, 520]]},
    ]},
    {ad: 'parantez', gecis: 'kes', cumleler: [
      'Bu süslü parantez işin başladığı yer, en alttaki de bittiği yer.',
      'Aradaki her satır bu işe ait. Açtığın her parantezi mutlaka kapat.',
    ], gorsel: [
      {...SOL, kod: K1, degis: [['@0', [...K1, '{'], 3], ['@0:alttaki-14', K2, 3]], blok: [[3, 3, '@1', '@1:açtığın', 'turuncu']], isaret: [
        {metin: '{', satir: 2, bas: '@0:parantez', etiket: 'iş burada başlar', renk: 'yesil', yer: 'sag'},
        {metin: '}', satir: 4, bas: '@0:alttaki', etiket: 'burada biter', renk: 'pembe', yer: 'sag'}]},
      {t: 'buyuk', x: 1300, w: 540, y: 250, yazi: '{ }', kod: true, punto: 200, an: '@1:açtığın', alt: 'Her açılan kapanır.', altAn: '@1:kapat'},
      {t: 'fare', duraklar: [['@0', 1100, 700], ['@0:parantez', '2:{'], ['@0:alttaki+6', '4:}'], ['@1:satır', 700, 330], ['@1:kapat', '4:}', true]]},
    ]},
    {ad: 'kutu', gecis: 'kes', cumleler: [
      'Üçüncü satır aslında bir soru soruyor. Bu scripti kim çalıştırdı?',
      'Cevap sensin, çünkü düğmeye sen basacaksın.',
      ['Mappet seni buluyor ve p adlı bir kutuya koyuyor.', 'Mappet seni buluyor ve pe adlı bir kutuya koyuyor.'],
      ['Yani artık p dediğimizde seni kastediyoruz.', 'Yani artık pe dediğimizde seni kastediyoruz.'],
    ], gorsel: [
      {...SOL, kod: K2, degis: [['@0', K3, 2]], odak: [[[3], '@0:kim']], isaret: [
        {metin: 'c.getSubject()', satir: 3, bas: '@0:kim', son: '@2', etiket: 'kim çalıştırdı?', renk: 'mavi'},
        {metin: 'var p', satir: 3, bas: '@2:p', etiket: 'p adlı kutu', renk: 'turuncu'}]},
      {t: 'kutu', x: 1400, y: 170, boy: 340, ad: 'p', gir: '@2:mappet', goster: '@2:mappet', deger: [['@2:kutuya', 'oyuncu']]},
      {t: 'buyuk', x: 1300, w: 540, y: 690, yazi: 'p = sen', punto: 96, r: 'turuncu', an: '@3:p'},
      {t: 'buyuk', x: 1300, w: 540, y: 330, yazi: 'Sen!', punto: 170, r: 'mavi', an: '@1:sensin', son: '@2-6'},
      {t: 'fare', duraklar: [['@0', 1100, 700], ['@0:kim', '3:getSubject'], ['@1:sensin', 1570, 470], ['@2:p', '3:var p'], ['@2:kutuya', 1570, 560, true], ['@3:p', 1570, 780]]},
    ]},
    {ad: 'gonder', gecis: 'kes', cumleler: [
      'Beşinci satır asıl işi yapıyor. Kutudaki oyuncuya, yani sana, bir yazı gönderiyor.',
      'Gönderilecek yazı tırnakların arasında durur. Tırnağın içi oyuncuya olduğu gibi gider, dışında kalanlar ise Mappet’e verilen emirdir.',
      'Satırın sonundaki noktalı virgül de cümlenin noktası gibidir, emir bitti demek.',
    ], gorsel: [
      {...SOL, kod: K3, degis: [['@0', KOD, 2]], odak: [[[5], '@0:kutudaki']], isaret: [
        {metin: 'p', satir: 5, bas: '@0:kutudaki', son: '@0:gönderiyor', etiket: 'kime?', renk: 'turuncu'},
        {metin: 'send', satir: 5, bas: '@0:gönderiyor', son: '@1', etiket: 'gönder', renk: 'yesil'},
        {metin: '"Merhaba!"', satir: 5, bas: '@1:tırnakların', son: '@2', etiket: 'oyuncuya giden yazı', renk: 'sari'},
        {metin: ';', satir: 5, bas: '@2:noktalı', etiket: 'emir bitti', renk: 'pembe'}]},
      {t: 'oyun', ...SAG, olcek: 0.94, bak: [[0, 0.3, 3, -8, 5]], canlilar: SAKIN, sohbet: [['@0:gönderiyor+10', 'Merhaba!']], oyuncuX: 120},
      {t: 'fare', duraklar: [['@0', 1100, 700], ['@0:kutudaki', '5:p.'], ['@0:gönderiyor', '5:send'], ['@1:tırnakların', '5:Merhaba'], ['@1:oyuncuya', 1480, 640], ['@1:dışında', '5:p.send'], ['@2:noktalı', '5:;', true]]},
    ]},
    {ad: 'calistir', bolum: 'Çalıştır', on: 0.6, art: 1.6, dur: {adim: 1}, cumleler: [
      'Hazırsan çalıştıralım. Üçgen düğmeye bas.',
      ['Mappet kodu kaydeder ve yukarıdan aşağı okumaya başlar.', null, 0.6],
      'Şimdi paneli kapat ve sohbete bak.',
      'Merhaba! Bunu oyuna sen yazdırdın.',
    ], gorsel: [
      {t: 'oyun', ...TAM, canlilar: KOY.map((k) => ({...k, salla: ['@3', '@3+14']})), bak: [[0, 0.3, 2, 0, 5], ['@2:kapat', 0.3, 2, 0, 5], ['@son', 0.3, 4.6, -14, 4]], vur: ['@3'], sohbet: [['@2:bak+4', 'Merhaba!']]},
      {t: 'panel', script: -99, ekle: [-99, -99, -90], calistirGor: true, calistir: '@0:bas', kapa: '@2:kapat'},
      {t: 'editor', x: 250, y: 170, w: 1090, h: 726, kod: KOD, okuma: [[1, '@1:yukarıdan'], [2, '@1:yukarıdan+9'], [3, '@1:yukarıdan+18'], [5, '@1:yukarıdan+34'], [6, '@1:yukarıdan+48']], gizle: '@2:kapat'},
      {t: 'fare', duraklar: [['@0', 900, 640], ['@0:bas', 1302, 112, true]], son: '@1:yukarıdan'},
      {t: 'kutlama', x: 480, y: 820, an: '@3'},
      {t: 'etiket', x: 250, y: 862, yazi: 'Bunu sen yazdırdın!', an: '@3:bunu', yer: 'sag', uzak: 90, punto: 64, r: 'yesil'},
    ]},
    {ad: 'komut', on: 0.6, art: 1.4, gecis: 'perde', cumleler: [
      'Aynı scripti panele hiç girmeden de çalıştırabilirsin. Sohbeti aç ve bu komutu yaz.',
      'Baştaki kısım scripti çalıştır demek, ortadaki işaret beni, sondaki de scriptin adını söyler.',
    ], gorsel: [
      {t: 'oyun', ...TAM, canlilar: SAKIN, yazilan: ['@0:bu', '/mp script exec @s ilk', '@son-26'], sohbet: [['@son-20', 'Merhaba!']]},
      {t: 'parcali', x: 210, y: 170, w: 1500, punto: 96, gir: '@1-14', goster: '@1-14', parcalar: [['/mp script exec', 'scripti çalıştır', '@1:baştaki', 'mavi'], [' '], ['@s', 'beni', '@1:ortadaki', 'yesil'], [' '], ['ilk', 'scriptin adı', '@1:sondaki', 'pembe']]},
    ]},
    {ad: 'hata', bolum: 'Çalışmadıysa', on: 0.6, cumleler: [
      'Olmadıysa hiç merak etme, genelde üç sebepten biridir.',
      'Birincisi, bir tırnak ya da parantez eksik kalmıştır.',
      'İkincisi, büyük ve küçük harf karışmıştır. Buradaki es harfi büyüktür, küçük yazarsan Mappet bu kelimeyi tanımaz.',
      'Üçüncüsü, komuttaki ad yanlıştır. Bu durumda Mappet uyarı bile vermez, yalnızca hiçbir şey olmaz.',
    ], gorsel: [
      {t: 'buyuk', y: 330, yazi: 'Çalışmadı mı?', punto: 170, alt: 'Üç yere bak.', altAn: '@0:üç', son: '@1-6'},
      {t: 'duzelt', x: 210, y: 24, w: 1500, baslik: '1. Tırnak ya da parantez eksik', yanlis: 'p.send("Merhaba!);', dogru: 'p.send("Merhaba!");', an: '@1', duzelt: '@1:eksik', punto: 54},
      {t: 'duzelt', x: 210, y: 326, w: 1500, baslik: '2. Büyük ve küçük harf karışmış', yanlis: 'var p = c.getsubject();', dogru: 'var p = c.getSubject();', an: '@2', duzelt: '@2:büyüktür', punto: 54},
      {t: 'duzelt', x: 210, y: 628, w: 1500, baslik: '3. Komuttaki ad yanlış', yanlis: '/mp script exec @s ilkk', dogru: '/mp script exec @s ilk', an: '@3', duzelt: '@3:yanlıştır', punto: 54},
    ]},
    {ad: 'soru', bolum: 'Kendini dene', on: 0.6, art: 5, cumleler: [
      'Şimdi küçük bir soru. Bu kodu çalıştırırsan sohbette ne görürsün?',
    ], gorsel: [
      {t: 'editor', x: 80, y: 70, w: 960, h: 820, kod: IKILI},
      {t: 'soru', x: 1090, y: 76, w: 750, baslik: 'Sohbette ne görünür?', dogru: 1, an: ['@0:sohbette', '@0:sohbette+6', '@0:sohbette+12'], secenekler: [['Bir İki'], ['Bir', 'İki'], ['İki']]},
    ]},
    {ad: 'cevap', gecis: 'kes', on: 0.5, cumleler: [
      'Doğru cevap, alt alta iki satır.',
      'Mappet yukarıdan aşağı okur ve her gönder emri sohbete yeni bir satır yazar.',
    ], gorsel: [
      {t: 'editor', x: 80, y: 70, w: 960, h: 820, kod: IKILI, okuma: [[1, '@1:yukarıdan'], [3, '@1:aşağı'], [5, '@1:her'], [6, '@1:yeni']]},
      {t: 'soru', x: 1090, y: 76, w: 750, baslik: 'Sohbette ne görünür?', dogru: 1, ac: 4, an: [-20, -20, -20], secenekler: [['Bir İki'], ['Bir', 'İki'], ['İki']], gizle: '@1-4'},
      {t: 'oyun', x: 1090, y: 70, w: 750, h: 820, olcek: 1.2, goster: '@1', oyuncuX: 120, sohbet: [['@1:her+8', 'Bir'], ['@1:yeni+8', 'İki']]},
    ]},
    {ad: 'ozet', bolum: 'Sıra sende', on: 0.6, cumleler: [
      'Toparlayalım. Script bir iş listesidir, Mappet onu yukarıdan aşağı okur, yazılar da tırnak içinde durur.',
    ], gorsel: [
      {t: 'maddeler', x: 260, y: 200, w: 1450, baslik: 'Aklında kalsın', simge: 'onay', r: 'yesil', punto: 76, maddeler: [['Script bir iş listesidir.', '@0:script'], ['Mappet yukarıdan aşağı okur.', '@0:mappet'], ['Yazılar tırnak içinde durur.', '@0:yazılar']]},
    ]},
    {ad: 'sira', art: 1.4, dur: {adim: 2}, cumleler: [
      'Şimdi sıra sende. Sayfadaki editörde merhaba yazısını sil ve kendi cümleni yaz.',
    ], gorsel: [
      {...SOL, punto: 50, kod: KOD, degis: [['@0:sil', BENIM, 1.6]], isaret: [{metin: '"Merhaba!"', satir: 5, bas: '@0:merhaba', son: '@0:sil-4', renk: 'sari'}]},
      {t: 'oyun', ...SAG, olcek: 0.8, oyuncuX: 120, sohbet: [['@son-22', 'Bu benim ilk scriptim']]},
      {t: 'fare', duraklar: [['@0', 1100, 700], ['@0:merhaba', '5:Merhaba!', true]]},
    ]},
    {ad: 'sira2', art: 1.8, dur: {adim: 3}, cumleler: [
      'Sonra altına ikinci bir gönderme satırı ekle ve yeniden çalıştır.',
    ], gorsel: [
      {...SOL, punto: 50, kod: BENIM, degis: [['@0:ikinci', BENIM2, 1.5]]},
      {t: 'oyun', ...SAG, olcek: 0.8, oyuncuX: 120, sohbet: [['@son-34', 'Bu benim ilk scriptim'], ['@son-28', 'Bu da ikinci satır']]},
      {t: 'fare', duraklar: [['@0', 1100, 700], ['@0:ikinci-4', '5:");', true]]},
    ]},
    {ad: 'kapanis', art: 1.6, cumleler: [
      'Kod yazmak tam olarak böyle öğrenilir. Küçük bir şey değiştir, çalıştır ve sonucu gör.',
    ], gorsel: [
      {t: 'maddeler', x: 420, y: 210, w: 1100, baslik: 'Hep aynı üç adım', punto: 92, maddeler: [['Değiştir', '@0:değiştir'], ['Çalıştır', '@0:çalıştır'], ['Sonucu gör', '@0:sonucu']]},
    ]},
  ],
};
