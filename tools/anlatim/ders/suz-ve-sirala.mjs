// 21. ders: süz, sırala, kes. Biçim: ../OKU.md
import {GIRIS, K, OZET, ders} from './sahne/arac.mjs';
const ic = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...l) => [`function ${bas}`, '{', ...ic(l), '}'];
// ---- 1. adım: parası 100 ve üstü olanlar ----
const LISTE = ['var OYUNCULAR = [', '    { ad: "Ece", para: 340 },', '    { ad: "Kaan", para: 45 },', '    { ad: "Mert", para: 100 },', '    { ad: "Naz", para: 12 }', '];', ''];
const ANA1 = F('main(c)', 'var p = c.getSubject(),', '    kalan = zenginler(OYUNCULAR);', '', 'p.send("§6Parası 100 ve üstü olan: §f" + kalan.length + " kişi");', '', 'for (var i = 0; i < kalan.length; i++)', '{', '    p.send(kalan[i].ad + ": " + kalan[i].para);', '}');
const Z = (...govde) => [...LISTE, ...F('zenginler(liste)', ...govde), '', ...ANA1], K1 = (s) => Z('return liste.filter(function (kisi)', '{', '    ' + s, '});'), BAS1 = K1('return true;'), COZ1 = K1('return kisi.para >= 100;');
// ---- 2. adım: büyükten küçüğe ----
const S2 = (...govde) => [...F('sirala(liste)', ...govde), '', ...K('var sirali = sirala([', '    { ad: "Kaan", para: 45 },', '    { ad: "Ece", para: 340 },', '    { ad: "Naz", para: 9 },', '    { ad: "Mert", para: 100 }', ']);', '', 'for (var i = 0; i < sirali.length; i++)', '{', '    p.send((i + 1) + ". " + sirali[i].ad + " §e" + sirali[i].para);', '}')];
const K2 = (s, bas = 'return liste.sort(function (a, b)') => S2(bas, '{', '    ' + s, '});'), BAS2 = S2('return liste.sort();'), COZ2 = K2('return b.para - a.para;');
// ---- 3. adım: lider tablosu ----
const DON = ['for (var i = 0; i < liste.length; i++)', '{', '    p.send((i + 1) + ". " + liste[i].getName() + " §e" + liste[i].getXpLevel());', '}'], NOT3 = ['// 1. seviyesi 0 olanları at', '// 2. seviyeye göre büyükten küçüğe diz', '// 3. ilk üçü al'];
const HAM = 'c.getServer().getAllPlayers()', CEV = `Java.from(${HAM})`, SUZ = '    .filter(function (o) { return o.getXpLevel() > 0; })', DIZ = '    .sort(function (a, b) { return b.getXpLevel() - a.getXpLevel(); })', KES = '    .slice(0, 3)';
const K3 = (...l) => K(...l, '', ...DON), Z3 = (...l) => K3(`var liste = ${CEV}`, ...l.slice(0, -1), l.at(-1) + ';'), BAS3 = K3(`var liste = ${HAM};`, '', ...NOT3), COZ3 = Z3(SUZ, DIZ, KES), DIZSIZ = K3(`var liste = ${HAM}.sort();`, '', ...NOT3);
const DUNYA3 = {oyuncular: [{ad: 'Ece', seviye: 12}, {ad: 'Kaan', seviye: 0}, {ad: 'Mert', seviye: 30}, {ad: 'Naz', seviye: 7}], seviye: 9, kontrol: ['seviye']};
// ---- Anlatım kodları: düz sayılar ----
const SAYI = K('var sayilar = [3, 12, 7, 20];', '', 'var kalan = sayilar.filter(function (sayi)', '{', '    return true;', '});', '', 'p.send("Kalan: " + kalan.join(", "));'), SIRA = K('var sayilar = [45, 340, 9, 100];', '', 'sayilar.sort();', '', 'p.send("Sıra: " + sayilar.join(", "));');
const KARISIK = K('var sayilar = [3, 12, 7, 20, 15];', '', 'var ilkUc = sayilar', '    .filter(function (s) { return s > 5; })', '    .slice(0, 3)', '    .sort(function (a, b) { return b - a; });', '', 'p.send("En büyük üç: " + ilkUc.join(", "));');
// Yan yana duran kutular; kay ile yer değiştirir ya da aşağı düşer
const SIRADA = (l, y, boy, ara, x0) => l.map(([ad, d, r, kay], i) => ({t: 'kutu', x: x0 + i * ara, y, boy, ad, r, gir: 4 + i * 2, deger: [[8 + i * 4, d]], ...(kay && {kay})}));

export default ders({
  slug: 'suz-ve-sirala', no: 21, seviye: 'orta', baslik: 'Süz ve sırala',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: COZ3, ortam: DUNYA3, duzen: 'esit', on: 0.9, art: 0.8, c: [
      'Bu dersin sonunda, sunucunun en yüksek seviyeli üç oyuncusunu böyle sıralayacaksın.',
      ['Şimdi üçü dört yapıp yeniden çalıştırıyorum. Naz da tabloya girdi!', null, 0.3],
    ], i: [
      ['@0:sunucunun', 'tikla', 'calistir'], ['@0:üç', 'fare', 'sohbet'], ['@0:sıralayacaksın', 'kutla', 'sohbet'], ['@1:üçü', 'degistir', 8, '3', '4'], ['@1:yeniden', 'tikla', 'calistir'], ['@1:naz', 'fare', 'sohbet'],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: BAS1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste tablonun tamamını yazdırdık. Ama çoğu zaman listenin hepsini istemezsin.',
      'Bugün bir listeyi üç adımda lider tablosuna çevireceğiz. İstemediklerimizi süzeceğiz, kalanları dizeceğiz, ilk üçü kesip alacağız.',
    ], perde: {gorsel: GIRIS(21, 'Orta', 'Süz ve sırala', [['Süz: istemediklerini at', '@1:istemediklerimizi'], ['Sırala: büyükten küçüğe diz', '@1:kalanları'], ['Kes: ilk üçü al', '@1:ilk']])}},
    {ad: 'suzgec', kisim: 'anlat', bolum: 'Süzmek', gosteri: true, adim: 1, kod: BAS1, duzen: 'tahta', on: 0.7, art: 0.9, c: [
      'Elinde dört kişilik bir liste var. Parası yüzden az olanları istemiyorsun.',
      'Kapıya bir görevli koyduğunu düşün. Sıradaki herkese aynı soruyu soruyor.',
      'Evet diyen kalıyor, hayır diyen gidiyor.',
      'Elinde yeni bir liste oldu, iki kişilik. Asıl listeye ise hiç dokunulmadı.',
    ], perde: {gorsel: [
      ...SIRADA([['Ece', '340', 'yesil'], ['Kaan', '45', 'turuncu', [['@2:gidiyor', 0, 2200]]], ['Mert', '100', 'yesil'], ['Naz', '12', 'turuncu', [['@2:gidiyor+5', 0, 2200]]]], 70, 300, 440, 150),
      ...[['evet', 'yesil', '@2:evet'], ['hayır', 'pembe', '@2:hayır'], ['evet', 'yesil', '@2:evet+6'], ['hayır', 'pembe', '@2:hayır+6']].map(([yazi, r, an], i) => ({t: 'etiket', x: 300 + i * 440, y: 490, yazi, r, an, yer: 'alt', uzak: 30, punto: 54, son: r === 'pembe' ? '@2:gidiyor' : '@3-6'})),
      {t: 'buyuk', y: 640, yazi: '100’den az mı? Gitsin.', punto: 100, r: 'turuncu', an: '@0:parası', son: '@1:aynı-6'}, {t: 'buyuk', y: 700, yazi: 'Paran 100 ya da üstü mü?', punto: 100, r: 'sari', an: '@1:aynı', son: '@3-6'}, {t: 'buyuk', y: 590, yazi: 'Yeni liste: 2 kişi', punto: 96, r: 'yesil', an: '@3:yeni'}, {t: 'buyuk', y: 760, yazi: 'Asıl liste: yine 4 kişi', punto: 96, r: 'mavi', an: '@3:asıl'},
    ]}},
    {ad: 'emir', gosteri: true, adim: 1, kod: BAS1, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Bu görevlinin hazır emri var. Zamanlayıcıya yaptığın gibi, ona da bir fonksiyon veriyorsun.',
      'Elemanları sırayla bu fonksiyona uzatıyor ve cevabı bekliyor. Üç, beşten büyük mü? Hayır, atıldı.',
      'On iki büyük, kaldı. Yedi de kaldı, yirmi de.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 60, y: 150, w: 1800, punto: 54, gir: 4, goster: 4, parcalar: [['sayilar', 'eldeki liste', '@0:bu', 'mavi'], ['.filter', 'görevli', '@0:hazır', 'pembe', 'ust'], ['('], ['function (sayi)', 'sıradaki eleman', '@1:elemanları', 'turuncu'], [' { return '], ['sayi > 5', 'kalsın mı?', '@1:cevabı', 'sari', 'ust'], ['; })']]},
      {t: 'kutu', x: 180, y: 530, boy: 360, ad: 'sayi', gir: '@0:fonksiyon', goster: '@0:fonksiyon', deger: [['@1:üç', '3'], ['@2:on', '12'], ['@2:yedi', '7'], ['@2:yirmi', '20']]},
      {t: 'kutu', x: 1380, y: 530, boy: 360, ad: 'kalan', r: 'yesil', gir: '@0:fonksiyon', goster: '@0:fonksiyon', deger: [['@2:kaldı', '12'], ['@2:kaldı#2', '12, 7'], ['@2:yirmi+10', '12, 7, 20']]},
      {t: 'kod', x: 620, w: 680, y: 690, punto: 80, an: '@1:hayır', son: '@2-4', r: 'pembe', satirlar: ['false: at']}, {t: 'kod', x: 620, w: 680, y: 690, punto: 80, an: '@2:büyük', r: 'yesil', satirlar: ['true: kalır']},
    ]}},
    {ad: 'canli', gosteri: true, adim: 1, kod: SAYI, duzen: 'esit', on: 0.5, art: 0.8, c: [
      ['Sayılarla deneyelim. Görevli şimdilik herkese evet diyor, dördü de kaldı.', null, 0.2],
      ['O cevabın yerine soruyu yazıyorum. Çalıştırıyorum, üç gitti!', null, 0.3],
      ['Bir de cevabı geri veren sözcüğü sileyim. Bak, cevap alamayınca herkesi attı.', null, 0.3],
    ], i: [
      ['@0:deneyelim', 'tikla', 'calistir'], ['@0:evet', 'fare', '9:true'], ['@0:dördü', 'fare', 'sohbet'], ['@1:yerine', 'degistir', 9, 'true', 'sayi > 5'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:üç', 'fare', 'sohbet'],
      ['@2:sileyim', 'degistir', 9, 'return sayi > 5;', 'sayi > 5;'], ['@2:bak', 'tikla', 'calistir'], ['@2:herkesi', 'fare', 'sohbet'], ['@2:herkesi', 'etiket', 'sohbet', 'kimse kalmadı', 'pembe', '@son'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Buradaki görevli de herkese evet diyor.',
      'Onun yerine soruyu yaz. Bu kişinin parası yüz ya da daha çok mu?',
    ], i: [['@0:herkese', 'fare', '12:true'], ['@0:herkese', 'isaret', '12:true'], ['@1:kişinin', 'fare', '10:kisi']]},
    {ad: 'yazigibi', bolum: 'Sıralamak', gosteri: true, adim: 2, kod: BAS2, duzen: 'tahta', on: 0.7, art: 0.8, c: [
      'Şimdi dizelim. Bunun da hazır emri var, ama yardım etmezsen sayılara yazı gibi bakar.',
      'Sözlükte kelimenin ilk harfine bakarsın ya, o da ilk rakama bakıyor. Bir, üç, dört, dokuz.',
      'Dokuz, yüzün arkasında kaldı! Demek ki neyi karşılaştıracağını biz söylemeliyiz.',
    ], perde: {gorsel: [
      ...SIRADA([['Kaan', '45', 'mavi', [['@1:rakama', 880, 0]]], ['Ece', '340', 'mavi'], ['Naz', '9', 'mavi', [['@1:rakama', 440, 0]]], ['Mert', '100', 'mavi', [['@1:rakama', -1320, 0]]]], 70, 300, 440, 150),
      ...[['ilk rakam 1', '@1:bir'], ['3', '@1:üç'], ['4', '@1:dört'], ['9', '@1:dokuz']].map(([yazi, an], i) => ({t: 'etiket', x: 300 + i * 440, y: 490, yazi, r: 'turuncu', an, yer: 'alt', uzak: 30, punto: 54})),
      {t: 'buyuk', y: 700, yazi: 'liste.sort()', punto: 110, kod: true, an: '@0:hazır', son: '@2-6'}, {t: 'buyuk', y: 690, yazi: '9, 100’den büyük mü?', punto: 110, r: 'pembe', an: '@2', alt: 'Yazı olarak bakınca öyle görünüyor.', altAn: '@2:arkasında'},
    ]}},
    {ad: 'kiyas', gosteri: true, adim: 2, kod: BAS2, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      ['Boy sırası yaparken iki kişiyi yan yana getirirsin. Bu emir de sana iki kişi uzatır, a ve b.', 'Boy sırası yaparken iki kişiyi yan yana getirirsin. Bu emir de sana iki kişi uzatır, a ve be.'],
      'Sen ona farkı verirsin. Ece üç yüz kırk, Kaan kırk beş, çıkarınca artı bir sayı kaldı.',
      'Artı çıkınca ikincisi öne geçer. Eksi çıksaydı herkes yerinde kalırdı.',
      ['Kısası şu. b eksi a, büyükten küçüğe dizer. Tersi, küçükten büyüğe.', 'Kısası şu. Be eksi a, büyükten küçüğe dizer. Tersi, küçükten büyüğe.'],
    ], perde: {gorsel: [
      {t: 'kutu', x: 330, y: 40, boy: 340, ad: 'Kaan', r: 'mavi', gir: 4, deger: [[8, '45']], kay: [['@2:öne', 920, 0]]}, {t: 'kutu', x: 1250, y: 40, boy: 340, ad: 'Ece', r: 'yesil', gir: 8, deger: [[12, '340']], kay: [['@2:öne', -920, 0]]},
      {t: 'etiket', x: 500, y: 510, yazi: 'a', r: 'mavi', an: '@0:a', son: '@2:öne-4', yer: 'alt', uzak: 30, punto: 60}, {t: 'etiket', x: 1420, y: 510, yazi: 'b', r: 'yesil', an: '@0:b#3', son: '@2:öne-4', yer: 'alt', uzak: 30, punto: 60}, {t: 'etiket', x: 500, y: 510, yazi: 'öne geçti', r: 'yesil', an: '@2:geçer', yer: 'alt', uzak: 30, punto: 60},
      {t: 'buyuk', y: 740, yazi: 'Kim öne geçsin?', punto: 110, r: 'sari', an: '@0:kişiyi', son: '@1:farkı-6'}, {t: 'buyuk', x: 680, w: 560, y: 150, yazi: '+295', punto: 150, kod: true, r: 'sari', an: '@1:artı', son: '@3-6'}, {t: 'parcali', x: 460, y: 740, w: 1000, punto: 100, goster: '@1:farkı', gizle: '@3-6', gir: '@1:farkı', parcalar: [['b.para', '340', '@1:üç', 'yesil'], [' - '], ['a.para', '45', '@1:kırk#2', 'mavi', 'ust']]},
      {t: 'buyuk', x: 260, w: 1400, y: 690, yazi: 'b - a: büyükten küçüğe', punto: 92, kod: true, r: 'yesil', an: '@3:b'}, {t: 'buyuk', x: 260, w: 1400, y: 850, yazi: 'a - b: küçükten büyüğe', punto: 92, kod: true, r: 'mavi', an: '@3:tersi'},
    ]}},
    {ad: 'canli2', gosteri: true, adim: 2, kod: SIRA, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Sayılarla görelim. Olduğu gibi çalıştırıyorum, dokuz en sona düştü.', null, 0.2],
      ['Parantezin içine karşılaştırmayı yazıyorum. Çalıştırıyorum, küçükten büyüğe dizildi.', null, 0.3],
      ['İki harfin yerini değiştiriyorum. İşte büyükten küçüğe!', null, 0.3],
    ], i: [
      ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:dokuz', 'fare', 'sohbet'], ['@1:karşılaştırmayı', 'degistir', 7, 'sort()', 'sort(function (a, b) { return a - b; })'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:küçükten', 'fare', 'sohbet'],
      ['@2:yerini', 'degistir', 7, 'a - b', 'b - a'], ['@2:işte', 'tikla', 'calistir'], ['@2:büyükten', 'kutla', 'sohbet'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Bu listede sayılar değil, kişiler var. O yüzden paralarını karşılaştıracaksın.',
      'En zengin en üste gelsin.',
    ], i: [['@0:kişiler', 'fare', '11:para'], ['@0:paralarını', 'fare', '3:sort()'], ['@0:paralarını', 'isaret', '3:sort()']]},
    {ad: 'java', bolum: 'Gerçek oyuncular', gosteri: true, adim: 3, kod: BAS3, ortam: DUNYA3, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Artık gerçek oyunculara geçelim. Listeyi sunucudan isteyen satır hazır. Çalıştırıyorum, beş kişi geldi.', null, 0.2],
      ['Şimdi bu listeyi dizmeyi deneyeyim. Kırmızı bir hata! Böyle bir emir yok diyor.', null, 0.3],
    ], i: [
      ['@0:listeyi', 'fare', '5:getAllPlayers'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:beş', 'fare', 'sohbet'], ['@1:dizmeyi', 'degistir', 5, 'getAllPlayers()', 'getAllPlayers().sort()'], ['@1:kırmızı', 'tikla', 'calistir'], ['@1:böyle', 'fare', 'hata'],
    ]},
    {ad: 'cevir', gosteri: true, adim: 3, kod: BAS3, ortam: DUNYA3, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Yurt dışından gelen fiş bizim prize uymaz, araya bir çevirici takarsın.',
      ['Oyundan gelen liste de öyle, Java dilinin listesi. Süzmeyi ve sıralamayı bilmiyor.', 'Oyundan gelen liste de öyle, Cava dilinin listesi. Süzmeyi ve sıralamayı bilmiyor.'],
      'Çeviricisi tek bir emir. Listeyi içine koyuyorsun, bildiğin dizi çıkıyor.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 160, y: 250, boy: 400, ad: 'fiş', r: 'turuncu', gir: 4, deger: [], gizle: '@1-6', kay: [['@0:takarsın', 180, 0]]}, {t: 'kutu', x: 760, y: 250, boy: 400, ad: 'çevirici', r: 'pembe', gir: '@0:araya', goster: '@0:araya', deger: [], gizle: '@1-6'}, {t: 'kutu', x: 1360, y: 250, boy: 400, ad: 'priz', r: 'yesil', gir: 10, deger: [], gizle: '@1-6', kay: [['@0:takarsın', -180, 0]]},
      {t: 'maddeler', x: 200, y: 90, w: 760, baslik: 'Java listesi', r: 'turuncu', simge: 'kup', an: '@1', punto: 70, maddeler: [['size()', '@1:liste'], ['get(i)', '@1:java']]},
      {t: 'maddeler', x: 1080, y: 90, w: 760, baslik: 'Dizi', r: 'yesil', simge: 'onay', an: '@2:bildiğin', punto: 70, maddeler: [['filter ve sort', '@2:bildiğin'], ['slice', '@2:dizi']]},
      {t: 'buyuk', x: 1080, w: 700, y: 210, yazi: 'filter? sort?', punto: 92, kod: true, r: 'pembe', an: '@1:süzmeyi', alt: 'tanımıyor', altAn: '@1:bilmiyor', son: '@2:bildiğin-6'},
      {t: 'parcali', x: 360, y: 720, w: 1200, punto: 96, goster: '@2', gir: '@2', parcalar: [['Java.from(', 'çevirici', '@2:emir', 'pembe', 'ust'], ['liste', 'oyundan gelen', '@2:listeyi', 'turuncu'], [')']]},
    ]}},
    {ad: 'canli3', gosteri: true, adim: 3, kod: DIZSIZ, ortam: DUNYA3, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Listeyi çeviricinin içine alıyorum ve yeniden çalıştırıyorum. Hata gitti!', null, 0.3],
      'Ama seviyeler hâlâ karışık, üstelik Kaan sıfır seviyede. Üç iş, notlarda yazıyor.',
    ], i: [['@0:çeviricinin', 'degistir', 5, HAM, CEV], ['@0:yeniden', 'tikla', 'calistir'], ['@0:hata', 'fare', 'sohbet'], ['@1:üç', 'oku', [7, 8, 9], 0.6], ['@1:üç', 'fare', '7:seviyesi 0']]},
    {ad: 'bant', bolum: 'Üç işi zincirle', gosteri: true, adim: 3, kod: BAS3, ortam: DUNYA3, duzen: 'tahta', on: 0.7, art: 0.9, c: [
      'Üç iş, fabrikadaki bir bant gibi art arda dizilir. Birinden çıkan ötekine girer.',
      'Süzgeç Kaan’ı attı. Sıralama büyükten küçüğe dizdi. Son emir ilk üçü kesip aldı.',
      'Kesmek için iki sayı verirsin. Sıfırdan başla, üçe gelince dur.',
    ], perde: {gorsel: [
      ...SIRADA([['Sen', '9', 'sari', [['@1:sıralama', 720, 0]]], ['Ece', '12', 'yesil'], ['Kaan', '0', 'pembe', [['@1:attı', 0, 2200]]], ['Mert', '30', 'mavi', [['@1:sıralama', -1080, 0]]], ['Naz', '7', 'turuncu', [['@1:sıralama', -360, 0], ['@1:kesip', -360, 2200]]]], 60, 260, 360, 110),
      {t: 'kod', x: 460, y: 520, w: 1000, punto: 60, an: '@0:üç', r: 'pembe', satirlar: ['.filter(...)   // süz'], son: '@2-6'}, {t: 'kod', x: 460, y: 690, w: 1000, punto: 60, an: '@0:fabrikadaki', r: 'mavi', satirlar: ['.sort(...)     // diz'], son: '@2-6'}, {t: 'kod', x: 460, y: 860, w: 1000, punto: 60, an: '@0:art', r: 'yesil', satirlar: ['.slice(...)    // kes'], son: '@2-6'},
      {t: 'parcali', x: 460, y: 640, w: 1000, punto: 110, goster: '@2', gir: '@2', parcalar: [['.slice('], ['0', 'buradan başla', '@2:sıfırdan', 'sari'], [', '], ['3', 'burada dur', '@2:üçe', 'pembe', 'ust'], [')']]},
    ]}},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 3, kod: KARISIK, ortam: {can: 20}, duzen: 'kod', c: ['Küçük bir deneme. Bu kod en büyük üç sayıyı istiyor, ama işlerin sırası karışmış. Erken davranan satıra dokun.'],
      dokun: {dogru: ['9:.slice(0, 3)'], yakin: ['10:.sort(function (a, b) { return b - a; });'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-gec', baska: 'dokun-uzak'}}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Listeyi diziye çevir, sıfırları süz, büyükten küçüğe diz, ilk üçü kes.',
      'Seviye burada bir emirle okunuyor. On üçüncü satırda örneği var.',
    ], i: [['@0:listeyi', 'fare', '5:c.getServer'], ['@0:listeyi', 'isaret', '5:' + HAM], ['@0:sıfırları', 'oku', [7, 8, 9], 0.8], ['@1:emirle', 'fare', '13:getXpLevel()']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: COZ3, ortam: DUNYA3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Süzgeç, evet cevabı alanları tutar ve sana yeni bir liste verir.',
      ['Sıralama farkın işaretine bakar. b eksi a, büyükten küçüğe.', 'Sıralama farkın işaretine bakar. Be eksi a, büyükten küçüğe.'],
      'Dikkat et, sıralama elindeki listenin kendisini değiştirir.',
      'Kesmek ilk üçü alır. Oyundan gelen listeyi de en başta diziye çevirirsin.',
    ], perde: {gorsel: OZET([['filter: evet denenler kalır', '@0:süzgeç'], ['sort: b - a büyükten küçüğe', '@1'], ['sort listenin kendisini değiştirir', '@2'], ['slice(0, 3): ilk üç', '@3'], ['Oyundan gelen: Java.from(...)', '@3:oyundan']], 68)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Para, seviye, puan, artık hepsinin lider tablosunu yazarsın. Eline sağlık! Sıradaki derste, sohbete yazılan bir komutu kelimelerine ayıracağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni'},
      durum: [
        {neden: 'silinmiş', ad: 's1-silme', yer: '~splice'}, {hata: true, kod: '[( ]para\\s*[<>=]', ad: 's1-kisisiz', yer: '~para >', yazi: 'para tek başına bir kutu değil: kisi.para'},
        {kod: 'kisi\\s*\\.\\s*para\\s*=\\s*\\d', ad: 's1-tek', yer: '~para ='}, {kod: 'kisi\\s*\\.\\s*para\\s*={2,3}', ad: 's1-esit', yer: '~para =='}, {kod: 'liste\\s*\\.\\s*para', ad: 's1-liste', yer: '~liste.para'}, {kod: '\\bkisi\\s*[<>=]', ad: 's1-kutu', yer: '~kisi >'},
        {kod: 'para\\s*[<>][^;}]*', yok: 'return\\s*\\(?\\s*(kisi|!|\\d|true)', ad: 's1-return', yer: '~para >'}, {kod: 'para\\s*<', ad: 's1-ters', yer: '~para <'}, {kod: 'para\\s*>\\s*100', ad: 's1-buyuk', yer: '~> 100'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni'},
      durum: [
        {hata: true, kod: 'sort\\s*\\(\\s*[ab]\\b', ad: 's2-fonksiyonsuz', yer: '~sort(', yazi: 'sort bir fonksiyon ister: function (a, b) { return ...; }'}, {hata: true, kod: 'sort\\s*\\(', yok: 'return\\s+liste', ad: 's2-donus', yer: '~liste.sort', yazi: 'sirala listeyi geri vermiyor.'},
        {neden: 'sonuç: 9, 45, 100', ad: 's2-ters', yer: '~sort('}, {kod: 'reverse', ad: 's2-reverse', yer: '~reverse'}, {kod: '\\b[ab]\\s*-|-\\s*[ab]\\s*[;})]', ad: 's2-nesne', yer: '~ - '}, {kod: 'para\\s*[<>]', ad: 's2-soru', yer: '~.para'}, {kod: 'para\\s*-', yok: 'return\\s*\\(?\\s*[ab]\\b', ad: 's2-return', yer: '~.para -'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni'},
      durum: [
        {kod: '=\\s*c\\.getServer\\(\\)\\.getAllPlayers\\(\\);\\s*//[^\\n]*\\s*//[^\\n]*\\s*//[^\\n]*\\s*for', ad: 's3-ayni'}, {hata: true, kod: '(;|;\\s*//[^\\n]*)\\n(\\s*//[^\\n]*\\n|\\s*\\n)*\\s*\\.\\s*(filter|sort|slice)', ad: 's3-kesik', yer: '~getAllPlayers()', yazi: 'Zincir bitmeden noktalı virgül konmuş. O yalnız en sonda olur.'}, {hata: true, kod: '\\.\\s*(filter|sort|slice)\\b', yok: 'Java\\s*\\.\\s*from', ad: 's3-java', yer: '~getAllPlayers()', yazi: 'Diziye çevir: Java.from(c.getServer().getAllPlayers())'},
        {kod: '\\n\\s*liste\\s*\\.\\s*(filter|slice)\\s*\\(', ad: 's3-bosa', yer: '~  liste.'}, {hata: null, kod: 'getXpLevel(?!\\s*\\()', ad: 's3-parantez', yer: '~getXpLevel'}, {kod: '\\.\\s*(seviye|level|xpLevel|xp)\\b', ad: 's3-seviye', yer: '~function ('}, {kod: 'return\\s+[ab]\\s*-\\s*[ab]\\b', ad: 's3-nesne', yer: '~sort('},
        {neden: '1\\. satır "1\\. Naz 7"', ad: 's3-ters', yer: '~sort('}, {kod: 'Java\\s*\\.\\s*from', yok: '\\.\\s*(filter|sort|slice)\\b', ad: 's3-cevirdi', iyi: true}, {kod: '\\.\\s*filter\\s*\\(', yok: '\\.\\s*sort\\s*\\(', ad: 's3-sirasiz', yer: '~getAllPlayers()'}, {neden: 'Tabloda 4 satır', ad: 's3-kes'}, {kod: 'slice\\s*\\(', neden: 'Tabloda [012] satır', ad: 's3-dilim', yer: '~slice('}, {neden: 'Biri 5, biri 0|Tabloda 5 satır', ad: 's3-sifir', yer: '~getAllPlayers()'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Dizmeden kesince ilk gelen üçü alır, en büyük üçü değil.'], i: [['@0:dizmeden', 'fare', '9:.slice']]},
    'dokun-gec': {c: ['Bu satırın işi doğru, yalnız geç kalmış. Hemen üstünde ne yapılmış, ona bak.'], i: [['@0:üstünde', 'fare', '9:.slice']]},
    'dokun-uzak': {c: ['O satır yerinde duruyor. İlk üçü alan satırı ara.'], i: [['@0:satırı', 'odak', [8, 9, 10]]]},
    's1-dogru': {c: ['Ece ile Mert kaldı! Döngü yok, boş dizi yok, tek bir soru yetti.'], i: [['@0', 'kutla', 'sohbet'], ['@0:tek', 'fare', '12:kisi.para']]},
    's1-ayni': {c: ['Dört kişi de kaldı, çünkü cevap hep evet. O kelimenin yerine parayı soran bir karşılaştırma yaz.'], i: [['@0:dört', 'fare', 'sohbet'], ['@0:kelimenin', 'fare', '12:true'], ['@0:kelimenin', 'isaret', '12:true']]},
    's1-silme': {c: ['Bu yol asıl listeden eleman siliyor, sonra başka yerde lazım olur. Süzgeç yeni liste verir, işi ona bırak.'], i: [['@0', 'isaret', '$yer'], ['@0:süzgeç', 'fare', 'basaal']]},
    's1-kisisiz': {c: ['Para tek başına duran bir kutu değil, kişinin içinde. Başına kişiyi ve bir nokta koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-tek': {c: ['Tek eşittir soru sormaz, herkesin parasını yüz yapar. Büyük eşit işaretini kullan.'], i: [['@0', 'isaret', '$yer']]},
    's1-esit': {c: ['Böyle yalnız parası tam yüz olanlar kalıyor. Daha çok parası olan da kalsın.'], i: [['@0', 'isaret', '$yer']]},
    's1-liste': {c: ['Listenin parası olmaz, kişinin olur. Görevlinin uzattığı kutunun adını kullan.'], i: [['@0', 'isaret', '$yer'], ['@0:görevlinin', 'fare', '10:kisi']]},
    's1-kutu': {c: ['Kişinin kendisini sayıyla karşılaştırdın. Bir nokta koyup parasını al.'], i: [['@0', 'isaret', '$yer']]},
    's1-return': {c: [['Soru doğru, ama cevabı geri vermiyor. O yüzden herkes atıldı. Başına return yaz.', 'Soru doğru, ama cevabı geri vermiyor. O yüzden herkes atıldı. Başına riturn yaz.']], i: [['@0', 'isaret', '$yer']]},
    's1-ters': {c: ['Tam tersi oldu, parası az olanlar kaldı. İşareti çevir.'], i: [['@0:tersi', 'fare', 'sohbet'], ['@0:işareti', 'isaret', '$yer']]},
    's1-buyuk': {c: ['Çok yakın! Mert’in parası tam yüz, o dışarıda kaldı. Yüzün kendisini de say.'], i: [['@0', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Eldeki kutu kişi, parası da noktayla alınıyor. O parayı yüzle karşılaştır.'], i: [['@0:kutu', 'fare', '10:kisi'], ['@0:parası', 'fare', '2:para'], ['@0:karşılaştır', 'isaret', '12:true']]},
    's1-ipucu2': {c: ['Yüzün kendisi de sayılsın. Bunun işareti, büyüktür ve hemen ardından eşittir.'], i: [['@0:işareti', 'fare', '12:true']]},
    's1-goster': {gosteri: true, kod: BAS1, c: [
      ['Hazır cevabı silip soruyu yazıyorum. Bu kişinin parası, yüz ya da daha çok mu?', null, 0.2], ['Çalıştırıyorum. Ece ile Mert kaldı.', null, 0.2],
    ], i: [['@0:silip', 'degistir', 12, 'true', 'kisi.para >= 100'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:ece', 'fare', 'sohbet']]},
    's2-dogru': {c: ['Ece en üstte, Naz en altta. Sıralama tam istediğin gibi!'], i: [['@0', 'kutla', 'sohbet']]},
    's2-ayni': {c: ['Sıra hiç değişmedi, emir kişileri nasıl karşılaştıracağını bilmiyor. Parantezin içine iki kişilik bir fonksiyon ver.'], i: [['@0:sıra', 'fare', 'sohbet'], ['@0:parantezin', 'fare', '3:sort()'], ['@0:parantezin', 'isaret', '3:sort()']]},
    's2-fonksiyonsuz': {c: ['Farkı doğrudan paranteze yazdın, ama iki kişiyi kimse uzatmadı. Onu bir fonksiyonun içine koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-donus': {c: [['Liste dizildi, ama fonksiyon onu geri vermiyor. Listenin başına return yaz.', 'Liste dizildi, ama fonksiyon onu geri vermiyor. Listenin başına riturn yaz.']], i: [['@0', 'isaret', '$yer']]},
    's2-ters': {c: ['Dizildi, ama en fakir en üstte. Çıkarmadaki iki kişinin yerini değiştir.'], i: [['@0:fakir', 'fare', 'sohbet'], ['@0:çıkarmadaki', 'isaret', '$yer']]},
    's2-reverse': {c: ['Ters çevirmek, zaten dizilmiş listede işe yarar. Bu liste daha dizilmedi, paraları karşılaştırmalısın.'], i: [['@0', 'isaret', '$yer']]},
    's2-nesne': {c: ['Kişiden kişi çıkmaz, sonuç anlamsız kalıyor. İkisinin de yanına nokta koyup parasını yaz.'], i: [['@0', 'isaret', '$yer']]},
    's2-soru': {c: ['Burada evet ya da hayır yetmez, emir bir fark bekliyor. Karşılaştırmayı çıkarmaya çevir.'], i: [['@0', 'isaret', '$yer']]},
    's2-return': {c: [['Farkı buldun, ama geri vermedin. Başına return yaz.', 'Farkı buldun, ama geri vermedin. Başına riturn yaz.']], i: [['@0', 'isaret', '$yer']]},
    's2-ipucu': {c: [['Sıralama parantezinin içine bir fonksiyon gelecek. İki kutusu olsun, a ve b.', 'Sıralama parantezinin içine bir fonksiyon gelecek. İki kutusu olsun, a ve be.']], i: [['@0:parantezinin', 'fare', '3:sort()'], ['@0:parantezinin', 'isaret', '3:sort()']]},
    's2-ipucu2': {c: [['Büyükten küçüğe istiyoruz. b kişisinin parasından, a kişisinin parasını çıkar ve geri ver.', 'Büyükten küçüğe istiyoruz. Be kişisinin parasından, a kişisinin parasını çıkar ve geri ver.']], i: [['@0:parasından', 'fare', '11:para']]},
    's2-goster': {gosteri: true, kod: BAS2, c: [
      ['Sıralamaya iki kişilik bir fonksiyon veriyorum.', null, 0.2], ['İkincinin parasından birincininkini çıkarıyorum.', null, 0.2], ['Çalıştırıyorum. En zengin en üstte.', null, 0.2],
    ], i: [['@0:sıralamaya', 'degistir', 3, 'sort();', 'sort(function (a, b)'], ['@0:fonksiyon', 'ekle', 3, '    {\n    });'], ['@1:ikincinin', 'ekle', 4, '        return b.para - a.para;'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:zengin', 'fare', 'sohbet']]},
    's3-dogru': {c: ['Lider tablosu hazır! Süz, diz, kes. Kesmek hep en sonda.'], i: [['@0', 'kutla', 'sohbet']]},
    's3-ayni': {c: ['Beş kişi de geldi, ama süzülmedi ve dizilmedi. İlk iş, listeyi çeviricinin içine koymak.'], i: [['@0:beş', 'fare', 'sohbet'], ['@0:ilk', 'fare', '5:c.getServer'], ['@0:ilk', 'isaret', '5:' + HAM]]},
    's3-kesik': {c: ['Noktalı virgül zinciri ortadan kesmiş. Onu sil, yalnız en sonda kalsın.'], i: [['@0', 'isaret', '$yer']]},
    's3-java': {c: ['Oyunun listesi bu emri tanımıyor. Listeyi çeviriciye koy, sonra zinciri ona ekle.'], i: [['@0', 'isaret', '$yer']]},
    's3-bosa': {c: ['Bu emir yeni bir liste veriyor, ama onu kimse almıyor. Sonucu yine liste kutusuna koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-parantez': {c: ['Seviyeyi okuyan bir emir, emrin sonunda parantez olur. Aç kapa parantezini ekle.'], i: [['@0', 'isaret', '$yer']]},
    's3-seviye': {c: ['Oyuncunun seviyesi böyle okunmuyor, boş geliyor. Mesaj satırındaki emrin aynısını kullan.'], i: [['@0', 'isaret', '$yer']]},
    's3-nesne': {c: ['Oyuncudan oyuncu çıkmaz. İkisinin de seviyesini okuyup onları çıkar.'], i: [['@0', 'isaret', '$yer']]},
    's3-ters': {c: ['Tablo var, ama en düşük seviye birinci olmuş. Çıkarmadaki ikisinin yerini değiştir.'], i: [['@0:düşük', 'fare', 'sohbet'], ['@0:çıkarmadaki', 'isaret', '$yer']]},
    's3-cevirdi': {c: ['Beş oyuncu da geldi, çevirme tamam! Şimdi ardına süzgeci ekle, sıfırlar gitsin.'], i: [['@0:beş', 'fare', 'sohbet'], ['@0:ardına', 'fare', '5:getAllPlayers']]},
    's3-sirasiz': {c: ['Süzme tamam, ama sıra karışık. Araya, seviyeleri çıkaran sıralama emrini koy.'], i: [['@0:sıra', 'fare', 'sohbet'], ['@0:araya', 'isaret', '$yer']]},
    's3-kes': {c: ['Süzdün ve dizdin, geriye son iş kaldı. Sonuna ilk üçü kesen emri ekle.'], i: [['@0:süzdün', 'fare', 'sohbet']]},
    's3-sifir': {c: ['Tablo güzel görünüyor, ama sunucu boşken seviyesi sıfır olan da girer. Sıralamadan önce onları süz.'], i: [['@0:süz', 'isaret', '$yer']]},
    's3-dilim': {c: ['Tabloda eksik kişi var. Kesmek sıfırdan başlasın, üçe gelince dursun.'], i: [['@0:eksik', 'fare', 'sohbet'], ['@0:kesmek', 'isaret', '$yer']]},
    's3-ipucu': {c: ['Çeviricinin içine oyunun listesi girecek. Sonundaki noktalı virgülü sil ki zincir devam etsin.'], i: [['@0:oyunun', 'fare', '5:c.getServer'], ['@0:oyunun', 'isaret', '5:' + HAM]]},
    's3-ipucu2': {c: ['Süzerken seviye sıfırdan büyük mü diye sor. Dizerken iki seviyenin farkını ver. Son iş, ilk üçü kes.'], i: [['@0:süzerken', 'fare', '7:seviyesi'], ['@0:dizerken', 'fare', '8:seviyeye'], ['@0:son', 'fare', '9:ilk']]},
    's3-goster': {gosteri: true, kod: BAS3, ortam: DUNYA3, c: [
      ['Listeyi diziye çeviriyorum, notları siliyorum.', null, 0.2], ['Seviyesi sıfırdan büyük olanlar kalsın.', null, 0.2], ['Büyükten küçüğe dizilsinler, sonra ilk üçü alayım.', null, 0.2], ['Çalıştırıyorum. İşte ilk üç!', null, 0.2],
    ], i: [['@0:diziye', 'degistir', 5, HAM + ';', CEV], ['@0:notları', 'sec', 6, 9], ['@0:siliyorum', 'kod', K(`var liste = ${CEV}`, '', ...DON)], ['@1:seviyesi', 'ekle', 5, '    ' + SUZ], ['@2:büyükten', 'ekle', 6, '    ' + DIZ], ['@2:ilk', 'ekle', 7, '    ' + KES + ';'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:ilk', 'fare', 'sohbet']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', BAS1], ['s1-silme', Z('for (var i = liste.length - 1; i >= 0; i--)', '{', '    if (liste[i].para < 100) liste.splice(i, 1);', '}', '', 'return liste;')], ['s1-kisisiz', K1('return para >= 100;')], ['s1-tek', K1('return kisi.para = 100;')], ['s1-esit', K1('return kisi.para == 100;')], ['s1-liste', K1('return liste.para >= 100;')], ['s1-kutu', K1('return kisi >= 100;')],
      ['s1-return', K1('kisi.para >= 100;')], ['s1-ters', K1('return kisi.para <= 100;')], ['s1-buyuk', K1('return kisi.para > 100;')], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', COZ1],
    ],
    // s2-donus burada denenemiyor: sirala boş dönünce dersin denetimi .map'te durur ("Denetim çalışamadı") ve sayfa anlatıma sonuç vermez
    2: [
      ['s2-ayni', BAS2], ['s2-fonksiyonsuz', S2('return liste.sort(b.para - a.para);')], ['s2-ters', K2('return a.para - b.para;')], ['s2-reverse', S2('return liste.sort().reverse();')], ['s2-nesne', K2('return b - a;')], ['s2-soru', K2('return b.para > a.para;')], ['s2-return', K2('b.para - a.para;')],
      ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', COZ2],
    ],
    3: [
      ['s3-ayni', BAS3], ['s3-kesik', K3(`var liste = ${CEV};`, SUZ + ';')], ['s3-java', K3(`var liste = ${HAM}`, SUZ, DIZ, KES + ';')], ['s3-bosa', K3(`var liste = ${CEV};`, '', 'liste.filter(function (o) { return o.getXpLevel() > 0; });', 'liste.sort(function (a, b) { return b.getXpLevel() - a.getXpLevel(); });', 'liste.slice(0, 3);')],
      ['s3-parantez', Z3('    .filter(function (o) { return o.getXpLevel > 0; })', DIZ, KES)], ['s3-seviye', Z3('    .filter(function (o) { return o.seviye > 0; })', DIZ, KES)], ['s3-nesne', Z3(SUZ, '    .sort(function (a, b) { return b - a; })', KES)], ['s3-ters', Z3(SUZ, '    .sort(function (a, b) { return a.getXpLevel() - b.getXpLevel(); })', KES)],
      ['s3-cevirdi', K3(`var liste = ${CEV};`)], ['s3-sirasiz', Z3(SUZ)], ['s3-kes', Z3(SUZ, DIZ)], ['s3-sifir', Z3(DIZ, KES)], ['s3-dilim', Z3(SUZ, DIZ, '    .slice(1, 3)')], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', COZ3],
    ],
  },
});
