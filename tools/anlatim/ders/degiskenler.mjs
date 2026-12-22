// 4. ders: değişkenler, yazıyla birleştirme, hesap. Biçim: ../OKU.md
import {B, GIRIS, OZET, UCLU, ders} from './sahne/arac.mjs';
const GOSTERGE = B('var ad = p.getName();', 'var can = p.getHp();', 'var enCok = p.getMaxHp();', 'var yuzde = Math.floor(can / enCok * 100);', '', 'p.send("§eSelam, " + ad);', 'p.send("§cCanın: %" + yuzde);');
const HOS = B('var ad = p.getName();', '', 'p.send("Hoş geldin, ad");'), PUAN = B('var puan = 10;', '', 'p.send("Puan: " + puan);'), PARA = B('var altin = 10;', 'var gumus = 5;', '', 'p.send("Toplam para: " + altin + gumus);'), UCTE = B('var can = p.getHp();', '', 'p.send("Üçte biri: " + can / 3);');
// Görevlerin başlangıç kodları; içine öğrencinin yazabileceği satırlar konur
const AD = (s = 'p.send("Merhaba, yabancı");') => B('var ad = p.getName();', '', s), VERGI = (s = '// altin kutusundan vergiyi burada düş', m = 'p.send("Kalan altın: " + altin);') => B('var altin = 25;', 'var vergi = 5;', '', s, '', m);
const TOPLAM = (s = 'p.send("Toplam: " + elma + armut);') => B('var elma = 2;', 'var armut = 3;', '', s), YUZDE = (h = '0') => B('var can = p.getHp();', 'var enCok = p.getMaxHp();', `var yuzde = ${h};`, '', 'p.send("Canın: %" + yuzde);');
const CANLI = {can: 13, kontrol: ['can']};
// Yüzeyde adı olmayan parça: panel yolu [data-p="..."] seçicisine dönüştüğü için oyunun altındaki Can kutusu böyle gösterilir ve doldurulur
const CAN = 'panel:ayar/can', CANYOL = CAN.slice(6);

export default ders({
  slug: 'degiskenler', no: 4, seviye: 'kolay', baslik: 'Değişkenler: kutulara değer koy',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 4, kod: GOSTERGE, ortam: CANLI, duzen: 'esit', on: 0.9, art: 1, c: [
      'Bu dersin sonunda scriptin oyuncuyu adıyla tanıyacak, canını da yüzde olarak söyleyecek.',
      ['Çalıştırıyorum. İşte adı, işte canı, yüzde altmış beş.', null, 0.2],
      ['Canı yediye indirip yeniden çalıştırıyorum. Kod aynı, ama sonuç değişti!', null, 0.3],
    ], i: [
      ['@0:adıyla', 'fare', '9:ad)'], ['@0:canını', 'fare', '10:yuzde'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:işte', 'fare', 'sohbet'],
      ['@2:canı', 'panelyaz', CANYOL, '7', 2], ['@2:yeniden', 'tikla', 'calistir'], ['@2:sonuç', 'fare', 'sohbet'], ['@2:değişti', 'kutla', 'sohbet'],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: HOS, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Şimdiye kadar hep aynı yazıyı gönderdik. Artık scriptin bilgi saklayacak ve onu kullanacak.',
      'Dört iş öğreneceksin. Kutuya değer koymak, yazıyla birleştirmek, hesap yaptırmak ve can yüzdesini bulmak.',
    ], perde: {gorsel: GIRIS(4, 'Kolay', 'Değişkenler: kutulara değer koy', [['Kutuya değer koymak', '@1:kutuya'], ['Yazıyla kutuyu birleştirmek', '@1:yazıyla'], ['Hesap yaptırmak', '@1:hesap'], ['Can yüzdesini bulmak', '@1:can']])}},
    {ad: 'kutu', kisim: 'anlat', bolum: 'Kutu aç, içine koy', gosteri: true, adim: 1, kod: HOS, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Değişken, üstünde adı yazan bir kutudur.',
      'Satırın başındaki kelime yeni bir kutu açar, hemen ardından kutunun adı gelir.',
      'Eşittir işareti sağdakini kutuya koyar. İçinde artık yirmi beş var.',
      'Aslında bunu hep yapıyordun. Oyuncuyu da böyle bir kutuya koymuştuk.',
      'Kendi kutuna ad verirken boşluk bırakma, Türkçe harf de kullanma.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 260, y: 160, w: 1400, punto: 88, gir: 4, parcalar: [['var', 'yeni kutu aç', '@1:yeni', 'mavi'], [' '], ['altin', 'kutunun adı', '@1:adı', 'turuncu', 'ust'], [' '], ['=', 'içine koy', '@2:kutuya', 'pembe'], [' '], ['25', 'değer', '@2:yirmi', 'mor', 'ust'], [';']]},
      {t: 'kutu', x: 810, y: 570, boy: 300, ad: 'altin', deger: [['@2:yirmi', '25']], gir: '@0:kutudur', goster: '@0:kutudur'},
      {t: 'kutu', x: 350, y: 570, boy: 300, ad: 'p', deger: [['@3:oyuncuyu', 'oyuncu']], gir: '@3:hep', goster: '@3:hep', r: 'mavi'},
      {t: 'etiket', x: 1110, y: 880, yazi: 'boşluk yok, ı ş ğ yok', an: '@4:boşluk', r: 'yesil', yer: 'sag'},
    ]}},
    {ad: 'ad', bolum: 'Adıyla selamla', gosteri: true, adim: 1, kod: HOS, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Dördüncü satır oyuncunun adını soruyor, gelen cevabı bir kutuya koyuyor.',
      ['Selamın içine kutunun adını yazdım. Çalıştırıyorum. Olmadı, kutunun içi değil adı göründü.', null, 0.2],
      ['Tırnağın içi olduğu gibi yazılır. O yüzden kutuyu dışarı çıkarıyorum, araya da artı koyuyorum.', null, 0.2],
      ['Şimdi oldu! Kim çalıştırırsa kendi adını görür.', null, 0.2],
    ], i: [
      ['@0:dördüncü', 'fare', '4:p.getName'], ['@0:dördüncü', 'odak', [4]], ['@0:kutuya', 'fare', '4:ad '], ['@1', 'odak', null], ['@1:selamın', 'fare', '6:ad"'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:olmadı', 'fare', 'sohbet'],
      ['@2:tırnağın', 'fare', '6:Hoş'], ['@2:dışarı', 'degistir', 6, 'ad")', '" + ad)'], ['@3:şimdi', 'tikla', 'calistir'], ['@3:kim', 'fare', 'sohbet'], ['@3:kendi', 'kutla', 'sohbet'],
    ], perde: {yer: 'yan', gorsel: [{t: 'kutu', x: 290, y: 330, boy: 380, ad: 'ad', deger: [['@0:cevabı', '"Oyuncu"']], gir: '@0:soruyor', goster: '@0:soruyor', gizle: '@1-8'}]}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', on: 0.5, c: [
      'Sıra sende. Bu script herkese yabancı diyor, biraz soğuk oldu.',
      'O kelimenin yerine çalıştıranın adı yazılsın. Adı tutan kutu dördüncü satırda hazır.',
    ], i: [['@0:yabancı', 'fare', '6:yabancı'], ['@0:yabancı', 'isaret', '6:yabancı'], ['@1:dördüncü', 'fare', '4:ad '], ['@1:dördüncü', 'isaret', '4:ad ']]},
    {ad: 'degis', bolum: 'Kutunun içini değiştir', gosteri: true, adim: 2, kod: PUAN, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Kutunun içindeki sonradan değişebilir. Bu kutuda on puan var.',
      'Buradaki işaret matematikteki eşittir değildir. Sağdakini hesapla, sonucu soldaki kutuya koy demektir.',
      'On artı beş, on beş eder. Eski değer çıkar, yenisi girer.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 260, y: 160, w: 1400, punto: 88, gir: 4, parcalar: [['puan', 'sonra buraya koy', '@1:soldaki', 'turuncu'], [' = '], ['puan + 5', 'önce bunu hesapla', '@1:sağdakini', 'mavi', 'ust'], [';']]},
      {t: 'kutu', x: 800, y: 560, boy: 320, ad: 'puan', deger: [['@0:on', '10'], ['@2:eski', '15']], gir: 10},
    ]}},
    {ad: 'degis2', gosteri: true, adim: 2, kod: PUAN, duzen: 'esit', on: 0.5, art: 0.8, c: [
      'Araya o satırı yazıyorum. Kutu zaten açık olduğu için başına yeniden var demiyorum.',
      ['Çalıştırıyorum. On koymuştuk, on beş oldu.', null, 0.2],
      'Çıkarmak için eksi, çarpmak için yıldız, bölmek için eğik çizgi kullanırsın.',
    ], i: [
      ['@0:araya', 'ekle', 4, '    puan = puan + 5;'], ['@0:var', 'fare', '4:var'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:on#2', 'fare', 'sohbet'], ['@2', 'fare', '5:+'],
    ], perde: {yer: 'yan', gorsel: [{t: 'maddeler', x: 200, y: 200, w: 640, punto: 80, simge: 'kup', r: 'mavi', baslik: 'İşaretler', an: '@2', maddeler: [['+  topla', '@2'], ['-  çıkar', '@2:eksi'], ['*  çarp', '@2:yıldız'], ['/  böl', '@2:eğik']]}]}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Oyuncunun yirmi beş altını var, beş altın vergi keseceğiz.',
      'Notun olduğu yere, altından vergiyi düşen satırı yaz. Sonucu sen yazma, kutulara hesaplat.',
    ], i: [['@0:yirmi', 'fare', '4:altin'], ['@0:vergi', 'fare', '5:vergi'], ['@1:notun', 'fare', '7:altin'], ['@1:notun', 'isaret', '7:// altin kutusundan']]},
    {ad: 'arti', bolum: '2 artı 3 kaç eder', gosteri: true, adim: 3, kod: PARA, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Artı işareti iki ayrı iş yapar. Sayıları toplar, yazıları ise uç uca ekler.',
      'Peki yazıyla sayı yan yana gelirse? Soldan başlanır, yazıya eklenen her şey yazı olur.',
      'Yanına iki geldi, sonra üç geldi. Beş beklerken yirmi üç çıktı!',
    ], perde: {gorsel: [
      {t: 'kod', x: 220, y: 80, w: 760, punto: 60, an: 4, r: 'mor', satirlar: ['2 + 3']}, {t: 'buyuk', x: 1060, y: 96, w: 420, yazi: '5', punto: 104, an: '@0:toplar', r: 'mor'},
      {t: 'kod', x: 220, y: 250, w: 760, punto: 60, an: '@0:yazıları', r: 'sari', satirlar: ['"2" + "3"']}, {t: 'buyuk', x: 1060, y: 266, w: 420, yazi: '"23"', punto: 104, an: '@0:uç', r: 'sari'},
      {t: 'kod', x: 220, y: 500, w: 1480, punto: 60, an: '@1', satirlar: ['"Toplam: " + 2 + 3']}, {t: 'kod', x: 220, y: 670, w: 1480, punto: 60, an: '@2:yanına', satirlar: ['"Toplam: 2" + 3']}, {t: 'kod', x: 220, y: 840, w: 1480, punto: 60, an: '@2:sonra', r: 'turuncu', satirlar: ['"Toplam: 23"']},
    ]}},
    {ad: 'parantez', gosteri: true, adim: 3, kod: PARA, duzen: 'esit', on: 0.5, art: 0.8, c: [
      'Burada da çalıştırıyorum. On beş yerine yüz beş yazdı.',
      ['Çözüm matematikten tanıdık. Toplamayı paranteze alıyorum, çünkü parantezin içi önce yapılır.', null, 0.2],
      ['Yeniden çalıştırıyorum. İşte, on beş.', null, 0.2],
    ], i: [
      ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:yüz', 'fare', 'sohbet'], ['@1:toplamayı', 'arasina', 7, 'altin', '('], ['@1:alıyorum', 'arasina', 7, ');', ')'], ['@2:yeniden', 'tikla', 'calistir'], ['@2:işte', 'fare', 'sohbet'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Çalıştır, yanlış sonucu kendin gör. Sonra düzelt, toplam beş çıksın.',
    ], i: [['@0:çalıştır', 'fare', 'calistir'], ['@0:çalıştır', 'isaret', 'calistir'], ['@0:düzelt', 'fare', '7:elma']]},
    {ad: 'can', bolum: 'Can yüzdesi', gosteri: true, adim: 4, kod: UCTE, ortam: CANLI, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Şimdi hepsini birleştirip gerçek bir can göstergesi yapalım.',
      'Canı dolu olan yüzde yüz görsün. On üç canı olan yüzde altmış beş, yedi canı olan da yüzde otuz beş.',
      'Hesabı kolay. Canı en çok cana böl, sonra yüzle çarp.',
    ], perde: {gorsel: [
      ...UCLU([['Canı 20', '%100', '@0:hepsini', {can: 20}], ['Canı 13', '%65', '@1:üç', {can: 13}], ['Canı 7', '%35', '@1:yedi', {can: 7}]], 60),
      {t: 'kod', x: 560, y: 820, w: 800, punto: 60, an: '@2:canı', r: 'yesil', satirlar: ['can / enCok * 100']},
    ]}},
    {ad: 'yuvarla', gosteri: true, adim: 4, kod: UCTE, ortam: CANLI, duzen: 'esit', on: 0.5, art: 0.8, c: [
      'Oyuncunun canını yine oyuna soruyorum. Şu an on üç.',
      ['Üçte birini yazdırıyorum. Bir sürü küsurat çıktı.', null, 0.2],
      ['Math.floor küsuratı atar, aşağıdaki tam sayıya iner. Hesabı onun parantezine alıyorum.', 'Met flor küsuratı atar, aşağıdaki tam sayıya iner. Hesabı onun parantezine alıyorum.', 0.2],
      ['Yeniden çalıştırıyorum. Tertemiz, dört.', null, 0.2],
    ], i: [
      ['@0:canını', 'fare', '4:p.getHp'], ['@0:şu', 'fare', 'hotbar'], ['@1:üçte', 'tikla', 'calistir'], ['@1:küsurat', 'fare', 'sohbet'], ['@2:hesabı', 'arasina', 6, 'can / 3', 'Math.floor('], ['@2:alıyorum', 'arasina', 6, ');', ')'],
      ['@3:yeniden', 'tikla', 'calistir'], ['@3:tertemiz', 'fare', 'sohbet'],
    ]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Altıncı satırdaki sıfırın yerine gerçek hesabı yaz.',
      'Can ve en çok can kutuları hemen üstünde hazır. Çalışınca oyunun altındaki sayıyı değiştir, başka canla da dene.',
    ], i: [['@0:altıncı', 'fare', '6:yuzde'], ['@0:sıfırın', 'isaret', '6:0'], ['@1:can', 'fare', '4:can'], ['@1:en', 'fare', '5:enCok'], ['@1:altındaki', 'fare', CAN], ['@1:altındaki', 'isaret', CAN]]},
    {ad: 'soru', bolum: 'Kısa soru', soru: 5, duzen: 'soru', on: 0.5, c: ['Son bir soru. Şu satırı kafanda çalıştır. Sohbette sence ne yazar?']},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 4, kod: UCTE, ortam: CANLI, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Kutuyu bir kez açarsın, içini istediğin kadar değiştirirsin.',
      'Tırnağın dışına yazdığın ad, kutunun içindekini getirir.',
      'Yazının yanında toplama yapacaksan onu paranteze al.',
      'Oyuncuya göstermeden de küsuratı at.',
    ], perde: {gorsel: OZET([['var kutu açar, = içine koyar.', '@0:kutuyu'], ['"yazı" + kutu birleştirir.', '@1:tırnağın'], ['Önce toplamak için parantez.', '@2:toplama'], ['Math.floor küsuratı atar.', '@3:küsuratı']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Artık scriptin bilgi saklıyor, hesap yapıyor. Eline sağlık! Sıradaki derste oyuna soru sorup emir vereceğiz, hatta oyuncuyu havaya ışınlayacağız.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', baska: false, tani: {degismedi: 's1-ayni'},
      durum: [
        {kod: '"Merhaba, yabancı"\\s*\\)', ad: 's1-ayni'}, {hata: true, kod: '"\\s*,\\s*ad\\b', ad: 'arti', yer: '~ad)', yazi: '6. satır: virgülün yerine + koy.'}, {hata: true, kod: '"\\s*ad\\b', ad: 'arti', yer: '~ad)', yazi: '6. satır: yazıyla kutunun arasına + koy.'},
        {hata: true, kod: '"\\s*\\+\\s*(?!ad\\b)\\p{L}+\\s*\\)', ad: 's1-hangi', yer: '~+', yazi: '6. satır: bu adda bir kutu açılmamış.'},
        {kod: '"[^"\\n]*\\bad\\b[^"\\n]*"', ad: 's1-icinde', yer: '~p.send'}, {kod: 'yabanc[^"]*"\\s*\\+', ad: 's1-yabanci', yer: '~yabanc'}, {kod: '\\+\\s*p\\s*\\)', ad: 's1-kisi', yer: '~+ p'},
        {kod: 'send\\s*\\(\\s*"[^"]*\\p{L}[^"]*"\\s*\\)', ad: 's1-elle', yer: '~p.send'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu'], goster: 's2-goster', baska: false, tani: {degismedi: 's2-ayni', eksik: 's2-ayni'},
      durum: [
        {hata: null, kod: 'altın\\s*[-=]', ad: 'noktasiz', yer: '~altın', yazi: 'Kutunun adı altin, noktalı i ile yazılmış.'}, {kod: '//[^\\n]*altin\\s*-?=', ad: 'yorumda', yer: '~//'},
        {sohbet: 'NaN', ad: 's2-yazidan', yer: '~p.send'}, {kod: 'vergi\\s*-\\s*altin', ad: 's2-ters', yer: '~vergi -'}, {kod: 'altin\\s*-\\s*=?\\s*5', ad: 's2-bes', yer: '~5;'},
        {kod: 'Kalan alt[\\s\\S]*altin\\s*(=\\s*altin\\s*)?-\\s*=?\\s*vergi', ad: 's2-gec', yer: '~vergi;'},
        {kod: 'var\\s+(?!altin\\b)\\w+\\s*=\\s*altin\\s*-\\s*vergi', ad: 's2-yenikutu', yer: '~p.send'}, {kod: '(^|\\n)\\s*altin\\s*-\\s*vergi', ad: 's2-atama', yer: '~altin - vergi'}, {yok: 'altin\\s*-\\s*=?\\s*vergi', kod: '\\b20\\b', ad: 's2-elle', yer: '~20'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni'},
      durum: [
        {hata: true, kod: '"\\s*\\(\\s*(elma|armut)', ad: 'arti', yer: '~(elma', yazi: '7. satır: yazıyla parantezin arasında + olmalı.'}, {kod: '\\(\\s*\\(\\s*"Toplam', ad: 's3-hepsi', yer: '~"Toplam'}, {kod: '"[^"\\n]*\\(\\s*"|"\\s*\\)\\s*"', ad: 's3-icinde', yer: '~p.send'},
        {yok: '(elma\\s*\\+\\s*armut|armut\\s*\\+\\s*elma)', ad: 's3-elle', yer: '~p.send'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', baska: false, tani: {degismedi: 's4-ayni'},
      durum: [
        {hata: true, kod: '[x×]\\s*100|100\\s*[x×]|can\\s*[:÷]\\s*enCok', ad: 's4-isaret', yer: '~yuzde ='}, {kod: 'can\\s*%', ad: 's4-isaret', yer: '~can %'}, {kod: 'enCok\\s*/\\s*can', ad: 's4-ters', yer: '~enCok /'},
        {kod: '(floor|round|ceil)\\s*\\(\\s*can\\s*/\\s*enCok\\s*\\)', ad: 's4-erken', yer: '~Math'}, {kod: '=\\s*65|"\\s*65', ad: 's4-elle', yer: '~65'}, {kod: '/\\s*enCok', yok: '100', ad: 's4-yuz', yer: '~enCok;'},
        {neden: 'ondalıklı', ad: 's4-kusurat', yer: '~yuzde ='}, {kod: '/\\s*20\\b', ad: 's4-yirmi', yer: '~20'},
      ],
    },
    5: {soru: ['s5-onbes', 's5-dogru', 's5-hata'], ipucu: ['s5-ipucu']},
  },
  tepki: {
    's1-dogru': {c: ['Çok daha sıcak! Artık herkese kendi adıyla sesleniyor.'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ayni': {c: ['Hâlâ yabancı yazıyor. O kelimeyi sil, tırnağı kapat, ardından artı ve kutunun adı gelsin.'], i: [['@0:yabancı', 'fare', 'sohbet'], ['@0:kelimeyi', 'fare', '6:yabancı'], ['@0:kelimeyi', 'isaret', '6:yabancı']]},
    's1-icinde': {c: ['Kutunun içi değil, kendi adı yazıldı. Çünkü tırnağın içinde kalmış, onu artıyla birlikte dışarı al.'], i: [['@0:kutunun', 'fare', 'sohbet'], ['@0:tırnağın', 'fare', '$yer'], ['@0:tırnağın', 'isaret', '$yer']]},
    's1-yabanci': {c: ['Ad geldi, süper! Yalnız yabancı kelimesi de hâlâ orada, onu tırnağın içinden sil.'], i: [['@0:yabancı', 'fare', '$yer'], ['@0:yabancı', 'isaret', '$yer']]},
    's1-elle': {c: ['Bu selam herkese aynı adı söyler. Adı elle yazma, dördüncü satırdaki kutudan al.'], i: [['@0:elle', 'isaret', '$yer'], ['@0:dördüncü', 'fare', '4:ad ']]},
    'arti': {c: ['Yazıyla yanındaki şey birleşmemiş. Aralarında artı işareti olmalı.'], i: [['@0', 'isaret', '$yer']]},
    's1-hangi': {c: ['Bu adda bir kutu açmadık. Dördüncü satırda açılan kutunun adını yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:dördüncü', 'fare', '4:var']]},
    's1-kisi': {c: ['O kutuda oyuncunun kendisi var. Adını tutan kutu dördüncü satırda.'], i: [['@0', 'isaret', '$yer'], ['@0:adını', 'fare', '4:var']]},
    's1-ipucu': {c: ['Yabancı kelimesini sil, tırnaklar kalsın. Virgülden sonraki boşluğu da koru, yoksa ad yapışır.'], i: [['@0:yabancı', 'fare', '6:yabancı'], ['@0:yabancı', 'isaret', '6:yabancı']]},
    's1-ipucu2': {c: ['Şimdi kapanan tırnakla parantezin arasına tıkla. Oraya artı, sonra da kutunun adını yaz.'], i: [['@0:kapanan', 'fare', '6:")'], ['@0:kapanan', 'isaret', '6:")']]},
    's1-goster': {gosteri: true, kod: AD(), c: ['Yabancı kelimesini siliyorum, tırnağı kapatıyorum, artı ve kutunun adını yazıyorum.', ['Çalıştırıyorum. Selam artık isimli.', null, 0.2]], i: [['@0:siliyorum', 'degistir', 6, 'yabancı")', '" + ad)'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:selam', 'fare', 'sohbet']]},
    'noktasiz': {c: ['Kutunun adında noktasız harf yok, noktalı yazılmış. Adı dördüncü satırdaki gibi yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:dördüncü', 'fare', '4:altin']]},
    's2-dogru': {c: ['Yirmi! Vergi yarın on olsa bile hesap yine doğru çıkar.'], i: [['@0', 'kutla', 'sohbet'], ['@0:vergi', 'fare', '5:vergi']]},
    's2-ayni': {c: ['Altın kutusu hâlâ aynı. Yedinci satıra, vergiyi düşüp sonucu yine altına koyan bir satır yaz.'], i: [['@0:altın', 'fare', 'sohbet'], ['@0:yedinci', 'fare', '7:'], ['@0:yedinci', 'isaret', '7:']]},
    's2-elle': {c: ['Sayı doğru, ama onu sen yazdın. Vergi değişirse yanlış kalır, hesabı kutulara yaptır.'], i: [['@0', 'isaret', '$yer'], ['@0:vergi', 'fare', '5:vergi']]},
    's2-atama': {c: ['Hesap yapıldı, ama sonuç hiçbir kutuya girmedi. Başına altin ve eşittir ekle.'], i: [['@0:başına', 'fare', '$yer'], ['@0:başına', 'isaret', '$yer']]},
    's2-yenikutu': {c: ['Yeni bir kutu açtın, güzel fikir. Yalnız mesaj hâlâ eskisini okuyor, yenisinin adını yaz.'], i: [['@0:mesaj', 'fare', '$yer'], ['@0:mesaj', 'isaret', '$yer']]},
    's2-gec': {c: ['Satır doğru ama geç kalmış, mesaj çoktan gitti. Onu gönderme satırının üstüne taşı.'], i: [['@0', 'isaret', '$yer'], ['@0:gönderme', 'fare', '7:']]},
    's2-ters': {c: ['Sayılar ters sırada. Altından vergi çıkacak, yani altın önce gelmeli.'], i: [['@0', 'isaret', '$yer']]},
    's2-bes': {c: ['Yirmi çıktı! Yalnız beşi elle yazmışsın, onun yerine vergi kutusunu koy.'], i: [['@0:beşi', 'isaret', '$yer'], ['@0:vergi', 'fare', '5:vergi']]},
    's2-yazidan': {c: ['Garip bir şey yazdı, çünkü yazıdan sayı çıkarılmaz. Çıkarmayı yedinci satırda ayrıca yap.'], i: [['@0:garip', 'fare', 'sohbet'], ['@0:yedinci', 'fare', '7:']]},
    's2-ipucu': {c: ['Şu cümleyi koda çevir. Altın kutusuna, altın eksi vergiyi koy. Yani solda altin ve eşittir, sağda hesap.'], i: [['@0:koda', 'fare', '7:'], ['@0:koda', 'isaret', '7:']]},
    's2-goster': {gosteri: true, kod: VERGI(), c: ['Notun yerine hesabı yazıyorum. Altın eksi vergi, sonucu yine altın kutusuna.', ['Çalıştırıyorum. Kalan yirmi.', null, 0.2]], i: [['@0:hesabı', 'degistir', 7, '// altin kutusundan vergiyi burada düş', 'altin = altin - vergi;'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:kalan', 'fare', 'sohbet']]},
    's3-dogru': {c: ['Beş oldu! Parantezin içi toplandı, sonra yazıya eklendi.'], i: [['@0', 'kutla', 'sohbet'], ['@0:parantezin', 'fare', '7:elma']]},
    's3-ayni': {c: ['Gördün mü, yirmi üç yazdı. Şimdi elma ile armut toplamasını paranteze al.'], i: [['@0:yirmi', 'fare', 'sohbet'], ['@0:elma', 'fare', '7:elma'], ['@0:elma', 'isaret', '7:elma + armut']]},
    's3-hepsi': {c: ['Parantez yazıyı da içine almış, o yüzden yine yapıştı. Yalnızca iki kutuyu içine al.'], i: [['@0', 'isaret', '$yer'], ['@0:yalnızca', 'fare', '7:elma']]},
    's3-icinde': {c: ['Parantez tırnağın içine girmiş, orada yalnızca bir yazı. Tırnakların dışında olsun.'], i: [['@0', 'isaret', '$yer']]},
    's3-elle': {c: ['Sonucu kutulara buldur ki elma değişince yazı da değişsin.'], i: [['@0:kutulara', 'fare', '4:elma']]},
    's3-ipucu': {c: ['Elmadan önce bir parantez aç, armuttan sonra kapat. Sondaki iki parantez yan yana duracak.'], i: [['@0:elmadan', 'fare', '7:elma'], ['@0:elmadan', 'isaret', '7:elma'], ['@0:armuttan', 'isaret', '7:armut'], ['@0:armuttan', 'fare', '7:armut']]},
    's3-goster': {gosteri: true, kod: TOPLAM(), c: ['Elmadan önce açıyorum, armuttan sonra kapatıyorum.', ['Çalıştırıyorum. Toplam beş.', null, 0.2]], i: [['@0:elmadan', 'arasina', 7, 'elma', '('], ['@0:armuttan', 'arasina', 7, ');', ')'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:toplam', 'fare', 'sohbet']]},
    's4-dogru': {c: ['İşte gerçek bir can göstergesi! Alttaki can kutusuna başka bir sayı yazıp yine dene.'], i: [['@0', 'kutla', 'sohbet'], ['@0:kutusuna', 'fare', CAN], ['@0:kutusuna', 'isaret', CAN]]},
    's4-ayni': {c: ['Yüzde sıfır yazdı, çünkü kutuda hâlâ sıfır var. Onun yerine canı en çok cana böl, yüzle çarp.'], i: [['@0:yazdı', 'fare', 'sohbet'], ['@0:kutuda', 'fare', '6:yuzde'], ['@0:kutuda', 'isaret', '6:0']]},
    's4-elle': {c: ['Altmış beş yalnızca on üç canı olana doğru. Hesabı kutulara yaptır, herkes kendi sayısını görsün.'], i: [['@0', 'isaret', '$yer'], ['@0:hesabı', 'fare', '4:can']]},
    's4-kusurat': {c: [['Hesap doğru! Yalnız bazı canlarda küsurat çıkıyor. Hepsini Math.floor parantezine al.', 'Hesap doğru! Yalnız bazı canlarda küsurat çıkıyor. Hepsini met flor parantezine al.']], i: [['@0:hepsini', 'fare', '$yer'], ['@0:hepsini', 'isaret', '$yer']]},
    's4-erken': {c: ['Küsurat erken atıldı, geriye sıfır kaldı. Yüzle çarpmayı da parantezin içine al.'], i: [['@0', 'isaret', '$yer']]},
    's4-ters': {c: ['Yüzde yüzü geçti, bölme ters olmuş. Can önce gelecek, en çok can sonra.'], i: [['@0:bölme', 'isaret', '$yer']]},
    's4-yuz': {c: ['Bölme tamam, ama sonuç birden küçük. Yüzde olması için bir de yüzle çarp.'], i: [['@0', 'isaret', '$yer']]},
    's4-yirmi': {c: ['Herkesin en çok canı yirmi olmayabilir. Yirmi yerine en çok can kutusunu yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:kutusunu', 'fare', '5:enCok']]},
    's4-isaret': {c: ['İşaretlerden biri kodda başka yazılır. Çarpma için yıldız, bölme için eğik çizgi kullan.'], i: [['@0', 'isaret', '$yer']]},
    's4-ipucu': {c: ['Üç adım var. Can kutusunu yaz, eğik çizgiyle en çok can kutusuna böl, yıldızla yüze çarp.'], i: [['@0:can', 'fare', '4:can'], ['@0:en', 'fare', '5:enCok'], ['@0:yıldızla', 'fare', '6:0'], ['@0:yıldızla', 'isaret', '6:0']]},
    's4-ipucu2': {c: [['Şimdi bütün hesabı Math.floor ve parantez içine al. M harfi büyük, kapanan parantezi unutma.', 'Şimdi bütün hesabı met flor ve parantez içine al. Me harfi büyük, kapanan parantezi unutma.']], i: [['@0:hesabı', 'fare', '6:yuzde'], ['@0:hesabı', 'isaret', '6:yuzde']]},
    's4-goster': {gosteri: true, kod: YUZDE(), ortam: CANLI, c: ['Sıfırın yerine hesabı yazıyorum. Can bölü en çok can, çarpı yüz.', ['Küsurat kalmasın diye hepsi yuvarlamanın içinde. Çalıştırıyorum, yüzde altmış beş.', null, 0.2]], i: [['@0:hesabı', 'degistir', 6, '0;', 'Math.floor(can / enCok * 100);'], ['@1:hepsi', 'fare', '6:Math'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:yüzde', 'fare', 'sohbet']]},
    's5-dogru': {c: ['Doğru! Soldan başladı, on yazıya yapıştı, beş de onun yanına.']},
    's5-onbes': {c: ['Toplama parantez içinde olsaydı öyle çıkardı. Burada soldan başlanıyor, on hemen yazıya ekleniyor.']},
    's5-hata': {c: ['Hata çıkmaz, sayı yazıya rahatça eklenir. Soldan başla, on ile beş tek tek eklenince ne olur?']},
    's5-ipucu': {c: ['Elma ile armudu hatırla. Parantez yokken iki ile üç ne olmuştu?']},
  },
  /** Deneme: görev → [beklenen cevap, kod satırları ya da şık no] */
  dene: {
    1: [
      ['s1-ayni', AD()], ['s1-icinde', AD('p.send("Merhaba, ad");')], ['s1-yabanci', AD('p.send("Merhaba, yabancı" + ad);')], ['s1-elle', AD('p.send("Merhaba, Ece");')], ['arti', AD('p.send("Merhaba, ", ad);')],
      ['s1-hangi', AD('p.send("Merhaba, " + isim);')], ['s1-kisi', AD('p.send("Merhaba, " + p);')], ['tirnak', AD('p.send("Merhaba, + ad);')], ['parantez', AD('p.send("Merhaba, " + ad;')], ['s1-dogru', AD('p.send("Merhaba, " + ad);')],
    ],
    2: [
      ['s2-ayni', VERGI()], ['s2-elle', VERGI('altin = 20;')], ['s2-atama', VERGI('altin - vergi;')], ['s2-yenikutu', VERGI('var kalan = altin - vergi;')], ['s2-gec', B('var altin = 25;', 'var vergi = 5;', '', 'p.send("Kalan altın: " + altin);', 'altin = altin - vergi;')], ['s2-ters', VERGI('altin = vergi - altin;')],
      ['s2-bes', VERGI('altin = altin - 5;')], ['s2-yazidan', VERGI('', 'p.send("Kalan altın: " + altin - vergi);')], ['yorumda', VERGI('// altin = altin - vergi;')], ['noktasiz', VERGI('altın = altın - vergi;')], ['harf', VERGI('altin = Altin - vergi;')], ['s2-dogru', VERGI('altin = altin - vergi;')],
    ],
    3: [
      ['s3-ayni', TOPLAM()], ['s3-hepsi', TOPLAM('p.send(("Toplam: " + elma + armut));')], ['s3-icinde', TOPLAM('p.send("Toplam: (" + elma + armut + ")");')], ['s3-elle', TOPLAM('p.send("Toplam: 5");')], ['arti', TOPLAM('p.send("Toplam: " (elma + armut));')], ['parantez', TOPLAM('p.send("Toplam: " + (elma + armut);')],
      ['s3-dogru', TOPLAM('p.send("Toplam: " + (elma + armut));')],
    ],
    4: [
      ['s4-ayni', YUZDE()], ['s4-elle', YUZDE('65')], ['s4-yuz', YUZDE('can / enCok')], ['s4-ters', YUZDE('enCok / can * 100')], ['s4-kusurat', YUZDE('can / enCok * 100')], ['s4-erken', YUZDE('Math.floor(can / enCok) * 100')], ['s4-isaret', YUZDE('can % enCok')], ['s4-yirmi', YUZDE('Math.floor(can / 20 * 100)')],
      ['harf', YUZDE('math.floor(can / enCok * 100)')], ['parantez', YUZDE('Math.floor(can / enCok * 100')], ['s4-dogru', YUZDE('Math.floor(can / enCok * 100)')],
    ],
    5: [['s5-onbes', 0], ['s5-hata', 2], ['s5-dogru', 1]],
  },
});
