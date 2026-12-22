// 78. ders: işi ticklere yay. Dilim dilim blok koyma, kaldığın yeri bilen sayaç, tek işçili kuyruk. Sahne: gökkuşağı duvar, donan köy, tek aşçılı mutfak. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const ic = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'], DEG = (l, a, b) => l.map((x) => x.replace(a, () => b)), BLOK = (sart, ...s) => [sart, '{', ...ic(s), '}'];
/** Okunuş: tick "tik" */
const O = (t, w) => [t, t.replace(/\btick/g, 'tik'), ...(w ? [w] : [])];
// ---- 1. adım: dilim dilim ----
const HAZIR = 'c.getSubject().send("§aZemin hazır!");', TAS = 'mappet.createBlockState("minecraft:stone", 0)', DONGU = (son) => BLOK(`for (; i < ${son}; i++)`, 'w.setBlock(tas, x + i % EN, 63, z + Math.floor(i / EN));'), SONRA = 'c.scheduleScript(0, function (c2) { doldur(c2, x, z, i); });', SON = 'Math.min(i + DILIM, EN * EN)';
const K1 = (son, dongu, ...alt) => ['var EN = 12,', '    DILIM = 24;', '', ...F('doldur(c, x, z, i)', 'var w = c.getWorld(),', ...(son ? [`    tas = ${TAS},`, `    son = ${son};`] : [`    tas = ${TAS};`]), '', ...DONGU(dongu), '', ...alt), '', ...F('main(c)', 'doldur(c, -6, -6, 0);')];
const KALDI = (...s) => [...BLOK('if (i < EN * EN)', ...s), ''], B1 = K1(null, 'EN * EN', HAZIR), Y1 = (...s) => K1(SON, 'son', ...s), C1 = Y1(...KALDI(SONRA, 'return;'), HAZIR);
// ---- 3. adım: tek kuyruk ----
const AL = ['var b = kuyruk.shift();', '', 'w.setBlock(cam, b[0], b[1], b[2]);'], BITTI = 'calisiyor = false;', KUR = 'c.scheduleScript(0, isle);', SINIR = 'for (var i = 0; i < DILIM && kuyruk.length; i++)';
const K3 = (dongu, ...alt) => ['var DILIM = 10,', '    kuyruk = [],', '    calisiyor = false;', '', ...F('isle(c)', 'var w = c.getWorld(),', '    cam = mappet.createBlockState("minecraft:glass", 0);', '', ...BLOK(dongu, ...AL), '', ...alt), '',
  ...F('ekle(c, x, z)', 'for (var i = 0; i < 30; i++) kuyruk.push([x + i % 6, 64, z + Math.floor(i / 6)]);', '', 'if (calisiyor) return;', '', 'calisiyor = true;', 'isle(c);'), '', ...F('main(c)', 'ekle(c, -7, 2);', 'ekle(c, 2, 2);')];
const B3 = K3('while (kuyruk.length)', BITTI), C3 = K3(SINIR, `if (kuyruk.length) ${KUR}`, `else ${BITTI}`);
// ---- Gösteri: gökkuşağı duvar, 12 sütun 8 kat ----
const YUN = ['', ...F('koy(w, i)', 'var x = 6 - i % 12, y = 64 + Math.floor(i / 12),', '    yun = mappet.createBlockState("minecraft:wool", RENK[y - 64]);', '', 'w.setBlock(yun, x, y, 10);')], DUVAR_HAZIR = 'c.getSubject().send("§dDuvar hazır!");';
const DUVAR = (bas, son, ...alt) => ['var RENK = [14, 1, 4, 5, 9, 3, 11, 10];', '', ...F('duvarOr(c, i)', bas, '', `for (; i < ${son}; i++) koy(w, i);`, '', ...alt, DUVAR_HAZIR), '', ...F('main(c)', 'duvarOr(c, 0);'), ...YUN];
const DUVAR0 = DUVAR('var w = c.getWorld();', '96'), DEVAM = (...s) => [...BLOK('if (i < 96)', 'c.scheduleScript(0, function (c2)', '{', '    duvarOr(c2, i);', '});', ...s), ''];
// ---- Gösteri: kuleler. Kuyruksuz ve kuyruklu ----
const KULE_KOY = ['', ...F('koy(c, x, y, renk)', 'var yun = mappet.createBlockState("minecraft:wool", renk);', '', 'c.getWorld().setBlock(yun, x, y, 8);')], RENKLER = 'var RENK = [14, 4, 5, 3, 10], sira = 0;';
const KULE0 = [RENKLER, '', ...F('kule(c, x, y, renk)', 'if (y > 70) return;', '', 'koy(c, x, y, renk);', 'c.scheduleScript(5, function (c2)', '{', '    kule(c2, x, y + 1, renk);', '});'), '', ...F('main(c)', 'kule(c, 3 - sira * 2, 64, RENK[sira]);', 'sira++;'), ...KULE_KOY];
const KULE = [RENKLER, 'var kuyruk = [], calisiyor = false;', '', ...F('isle(c)', 'var b = kuyruk.shift();', '', 'koy(c, b.x, b.y, b.renk);', '', 'if (kuyruk.length) c.scheduleScript(4, isle);', 'else calisiyor = false;'), '',
  ...F('main(c)', 'var x = 3 - sira * 2, renk = RENK[sira++];', '', 'for (var y = 64; y < 71; y++)', '    kuyruk.push({ x: x, y: y, renk: renk });', '', 'if (calisiyor) return;', '', 'calisiyor = true;', 'isle(c);'), ...KULE_KOY];
const O1 = {}, OK = {tetik: 'sagtik', elde: 'stick', varliklar: [['villager', 5.6, 6.5], ['chicken', -5, 6]]}, AGIL = {varliklar: [['villager', 7.4, 7.5], ['sheep', -7.4, 7.6]]}, BAS = ['panelbas', 'tetik/sagtik'], GENIS = {x: 0.5, z: -2.5, yon: 0, egim: -5}, KULEYE = {x: 1.2, z: -2, yon: 0, egim: -7};
// ---- Tahta: duvarın ilk n bloğu ----
const RENK = [14, 1, 4, 5, 9, 3, 11, 10], TUGLA = (a, b) => Array.from({length: b - a}, (_, k) => ['wool', 6 - (a + k) % 12, 64 + Math.floor((a + k) / 12), 11, RENK[Math.floor((a + k) / 12)]]), BOS = Array.from({length: 45}, (_, i) => ['air', i % 15 - 7, 64, 9 + Math.floor(i / 15)]);
const YER = [['@0', 'isaret', '$yer']];
/** Donma sahnesi: herkes yürür, @1:sıra ile @2 arasında kıpırdamaz, sonra bir anda ileri atlar */
const DONAN = (tur, a, b, c, d) => ({tur, x: a[0], z: a[1], yon: 180, yol: [['@0', ...a], ['@1:on', ...b], ['@2', ...b], ['@2+4', ...c], ['@2:zıplar+50', ...d]]});

export default ders({
  slug: 'isi-ticklere-yay', no: 78, seviye: 'zor', baslik: 'İşi ticklere yay',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: KULE, ortam: OK, duzen: 'oyun', on: 0.9, art: 1.4, c: [
      ['Üç kez basıyorum, üç kule istedim. Bak, hepsi birden gelmiyor.', null, 0.2],
      ['Kırmızı bitti, sarı başladı, sonra yeşil. Her istek sırasını bekledi, sunucu hiç terlemedi.', null, 0.3],
    ], i: [['@0', 'kamera', KULEYE, 1], ['@0:üç', 'tikla', 'calistir'], ['@0:basıyorum', ...BAS], ['@0:üç#2', ...BAS], ['@0:bak', 'fare', 'oyun'], ['@1:sunucu', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derslerde işi azalttın. Bugünkü iş azalmıyor. On bin blok konacaksa, on bin blok konacak.',
      'Onu dilimlere böleceğiz, dilim boyunu seçeceğiz, aynı anda gelen istekleri de tek sıraya sokacağız.',
    ], perde: {gorsel: GIRIS(78, 'Zor', 'İşi ticklere yay', [['İşi dilimlere böl', '@1:dilimlere'], ['Dilim boyunu seç', '@1:boyunu'], ['Herkesi tek sıraya sok', '@1:tek']])}},
    {ad: 'donma', kisim: 'anlat', bolum: 'Sunucu neden donar', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 1.2, c: [
      O('Sunucunun her tick için elli milisaniyesi var. Herkesi bu sürede yürütür.'),
      O('Aynı tickte on bin blok koymaya kalkarsan, sıra kimseye gelmez. Köylü donar, koyun donar, sohbet susar.'),
      ['İş bitince herkes birden ileri zıplar. Oyuncular buna lag der.', 'İş bitince herkes birden ileri zıplar. Oyuncular buna leg der.'],
    ], perde: {gorsel: [
      {t: 'oyun', x: 310, y: 50, w: 1300, h: 780, ad: 'Köy', gir: 2, bak: [[0, 0.5, 0.6, 0, 4]], ek: [[0, [64, 65, 66].map((y) => ['air', 2, y, 4])]], sohbet: [['@0:herkesi', '§f<Ece> Pazara gidiyorum'], ['@2+4', "§7[Sunucu] Can't keep up!"], ['@2:oyuncular', '§f<Can> Lag var!']],
        canlilar: [DONAN('villager', [5.4, 7.5], [2.6, 7], [-1.6, 6.6], [-4.4, 6.4]), DONAN('sheep', [-5.4, 9.5], [-3, 8.6], [1.6, 8], [4.4, 7.6]), DONAN('chicken', [-0.6, 5.2], [0.6, 6], [2.4, 5], [1, 4.6])]},
      ...[['1 tick = 50 milisaniye', '@0:elli', '@1:on', 'yesil'], ['10.000 blok, tek tick', '@1:on', '@2', 'pembe'], ['Herkes birden zıpladı', '@2', undefined, 'sari']].map(([yazi, an, son, r]) => ({t: 'buyuk', x: 310, w: 1300, y: 870, yazi, punto: 110, r, an, son})),
    ]}},
    {ad: 'koli', kisim: 'anlat', bolum: 'Dilim ve ayraç', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Ev taşırken bütün evi sırtlamazsın. Her seferde birkaç koli taşırsın, akşama ev boşalır.',
      'Kitabı da bir gecede bitirmezsin. Araya ayraç koyarsın, yoksa her gece birinci sayfadan başlarsın.',
      O('Kodda o ayraç tek bir sayıdır. Kaçıncı blokta kaldım? Bir sonraki tick oradan sürer.'),
    ], perde: {gorsel: [
      {t: 'kagit', x: 510, y: 110, w: 900, baslik: 'Taşınma', gir: 4, gizle: '@1-4', isler: [['1. sefer: mutfak', '@0:her'], ['2. sefer: kitaplar', '@0:koli'], ['3. sefer: yatak', '@0:akşama']], okuma: [[1, '@0:her'], [2, '@0:koli'], [3, '@0:akşama']]},
      {t: 'kutu', x: 760, y: 90, boy: 400, ad: 'ayraç', r: 'sari', gir: '@1', goster: '@1', gizle: '@2-4', deger: [['@1:araya', '20'], ['@1:gece#2', '40']]}, {t: 'kutu', x: 760, y: 90, boy: 400, ad: 'i', r: 'yesil', gir: '@2', goster: '@2', deger: [['@2:sayıdır', '24'], ['@2:kaldım', '48'], ['@2:sürer', '72']]},
      {t: 'buyuk', x: 410, w: 1100, y: 780, yazi: 'Biraz iş, biraz ara', punto: 112, r: 'mavi', an: '@0:birkaç', son: '@1:araya-4'}, {t: 'buyuk', x: 410, w: 1100, y: 780, yazi: 'Nerede kaldım?', punto: 130, r: 'yesil', an: '@1:araya'},
    ]}},
    {ad: 'pat', kisim: 'anlat', bolum: 'Duvarı ör', gosteri: true, adim: 1, kod: DUVAR0, ortam: {...AGIL, seviye: 1}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bu kod yünden bir duvar örüyor. On iki sütun, sekiz kat, doksan altı blok.',
      O('Çalıştırıyorum. Pat! Hepsi aynı tickte geldi. Duvar küçük, sunucu fark etmedi. Kale yapsaydık herkes donardı.', 0.2),
    ], i: [['@0:kod', 'fare', '3:duvarOr'], ['@0:doksan', 'fare', '7:96'], ['@1', 'duzen', 'oyun'], ['@1', 'kamera', GENIS, 0.8], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:hepsi', 'fare', 'oyun']]},
    {ad: 'sayac', kisim: 'anlat', gosteri: true, adim: 1, kod: DUVAR0, ortam: AGIL, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Yer bulmak için tek sayaç yeter. Otuz numaralı blok nereye gidecek?',
      'Otuzu on ikiye böl. İki tam sıra dolmuş, altı da artmış. İki, kat numarası. Artan altı, sütun numarası.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 50, w: 1040, h: 900, ad: 'Duvar', gir: 2, bak: [[0, 0.8, 3.4, 0, -4]], ek: [[0, [...BOS, ...TUGLA(0, 24)]], ['@0:otuz', TUGLA(24, 30)], ['@1:artan', [['gold_block', 0, 66, 11]]]]},
      {t: 'buyuk', x: 1150, w: 720, y: 170, yazi: 'i = 30', punto: 130, kod: true, r: 'sari', an: '@0:otuz'},
      {t: 'buyuk', x: 1150, w: 720, y: 420, yazi: '30 / 12 = 2', punto: 92, kod: true, r: 'mavi', an: '@1:iki', alt: '2 numaralı kat', altAn: '@1:kat'}, {t: 'buyuk', x: 1150, w: 720, y: 680, yazi: '30 % 12 = 6', punto: 92, kod: true, r: 'yesil', an: '@1:altı', alt: '6 numaralı sütun', altAn: '@1:sütun'},
    ]}},
    {ad: 'dilimle', kisim: 'anlat', gosteri: true, adim: 1, kod: DUVAR0, ortam: {...AGIL, seviye: 2}, duzen: 'kod', on: 0.5, art: 0.9, c: [
      O('Döngü artık sona kadar değil, iki blok sonrasına kadar gidiyor.', 0.2),
      O('Duvar bitmediyse kalanı bir sonraki ticke kuruyorum, ayracı da eline veriyorum.', 0.3),
      ['Çalıştırıyorum. Gökkuşağı sıra sıra yükseliyor! Ama sohbete bak. Daha ilk dilimde hazır dedi, üstelik defalarca.', null, 0.2],
    ], i: [['@0:döngü', 'degistir', 5, 'c.getWorld();', 'c.getWorld(), son = i + 2;'], ['@0:iki', 'degistir', 7, 'i < 96', 'i < son'], ['@1:duvar', 'ekle', 8, ic(DEVAM()).join('\n')], ['@1:ayracı', 'fare', '13:i);'], ['@2', 'duzen', 'oyun'], ['@2', 'kamera', GENIS, 0.8], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:sohbete', 'fare', 'sohbet']]},
    {ad: 'dur', kisim: 'anlat', gosteri: true, adim: 1, kod: DUVAR('var w = c.getWorld(), son = i + 2;', 'son', ...DEVAM()), ortam: {...AGIL, seviye: 3}, duzen: 'kod', on: 0.5, art: 1.3, c: [
      ['İş bitmediyse fonksiyon orada dursun. Kurduktan sonra çıkıyor, haber satırına inmiyor.', null, 0.2],
      ['Bir daha. Duvar örülüyor, sohbet sessiz. Son blok kondu, haber geldi. Bir kez!', null, 0.2],
    ], i: [['@0:dursun', 'ekle', 14, '        return;'], ['@0:haber', 'fare', '18:Duvar'], ['@1', 'duzen', 'oyun'], ['@1', 'kamera', GENIS, 0.8], ['@1:bir', 'tikla', 'calistir'], ['@1:sohbet', 'fare', 'sohbet'], ['@1:kez', 'kutla', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      O('Sıra sende. Bu kod yüz kırk dört taşlık zemini tek tickte döşüyor. Bir tickte en çok yirmi dört blok koysun.'),
      O('Bitmediyse kaldığı yerden sonraki tickte sürsün. Hazır haberi yalnız en sonda gelsin.'),
    ], i: [['@0:yüz', 'fare', '9:EN * EN'], ['@0:yüz', 'isaret', '9:i < EN * EN'], ['@0:yirmi', 'fare', '2:DILIM'], ['@1:kaldığı', 'fare', '4:i)'], ['@1:haberi', 'fare', '14:send']]},
    // ---- Dilim boyu ----
    {ad: 'boy', kisim: 'anlat', bolum: 'Dilim ne kadar olsun', gosteri: true, adim: 1, kod: C1, ortam: O1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Dilim küçükse iş uzar. Dilim büyükse sunucu yine tökezler. İkisinin arasını bulacaksın.',
      O('On bin blokluk bir arena, yirmi dörder blokla dört yüz on yedi tick eder. Yani yirmi bir saniye.'),
    ], perde: {gorsel: [
      {t: 'buyuk', y: 160, yazi: 'Küçük dilim: uzun sürer', punto: 120, r: 'mavi', an: 4, son: '@1-4'}, {t: 'buyuk', y: 420, yazi: 'Büyük dilim: takılır', punto: 120, r: 'pembe', an: '@0:büyükse', son: '@1-4'}, {t: 'buyuk', y: 680, yazi: 'Arasını bul', punto: 140, r: 'yesil', an: '@0:arasını', son: '@1-4'},
      {t: 'buyuk', y: 130, yazi: '10.000 blok', punto: 150, r: 'sari', an: '@1'}, {t: 'buyuk', y: 410, yazi: '10.000 / 24 = 417 tick', punto: 110, kod: true, an: '@1:dörder'}, {t: 'buyuk', y: 660, yazi: '417 / 20 = 21 saniye', punto: 110, kod: true, r: 'turuncu', an: '@1:yirmi#2'},
    ]}},
    {ad: 'soru', soru: 2, duzen: 'soru', on: 0.4, c: ['Oyuncular aynı arenayı beş saniyede istiyor. Sen ne yaparsın?']},
    // ---- Tek kuyruk ----
    {ad: 'ucisci', kisim: 'anlat', bolum: 'Herkes birden basarsa', gosteri: true, adim: 3, kod: KULE0, ortam: {...OK, seviye: 1}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Şimdi başka bir dert. Bu kod da dilim dilim çalışıyor, her basışta bir kule örüyor.',
      ['Üç kişi arka arkaya basıyor. Üç kule birden yükseliyor! Dilim küçük, ama üç işçi var. Yük üç kat.', null, 0.2],
    ], i: [['@0:kod', 'fare', '3:kule'], ['@0:dilim', 'fare', '8:scheduleScript'], ['@1', 'duzen', 'oyun'], ['@1', 'kamera', KULEYE, 0.8], ['@1:üç', 'tikla', 'calistir'], ['@1:arka', ...BAS], ['@1:basıyor', ...BAS], ['@1:birden', 'fare', 'oyun']]},
    {ad: 'mutfak', kisim: 'anlat', bolum: 'Tek işçi, tek sıra', gosteri: true, adim: 3, kod: KULE, ortam: OK, duzen: 'tahta', on: 0.4, art: 1.1, c: [
      'Lokantada her müşteri kendi aşçısını getirmez. Siparişler fişe yazılır, sıraya asılır.',
      'Tek aşçı baştaki fişi alır, pişirir, sıradakini alır. Yeni gelen fiş en sona asılır.',
      'Fiş kalmayınca aşçı oturur. Yeni fiş gelince bakarsın, aşçı çalışıyorsa dokunmazsın. Oturuyorsa uyandırırsın.',
    ], perde: {gorsel: [
      ...[['çorba', 0, '@0:siparişler', '@1:baştaki'], ['pilav', 1, '@0:siparişler+8', '@1:baştaki+4'], ['kebap', 2, '@0:siparişler+16', '@1:baştaki+4'], ['pilav', 0, '@1:baştaki+4', '@1:sıradakini', 1], ['kebap', 1, '@1:baştaki+4', '@1:sıradakini+4', 1], ['kebap', 0, '@1:sıradakini+4', '@2', 1], ['tatlı', 1, '@1:yeni', '@2+10']].map(([ad, yer, an, git, kay]) => ({t: 'kutu', x: 370 + yer * 430, y: 90, boy: 340, ad, r: {çorba: 'pembe', pilav: 'sari', kebap: 'yesil', tatlı: 'mavi'}[ad], ...(kay ? {kay: [[-40, 430, 0], [an, 0, 0]]} : {gir: an}), goster: an, gizle: git, deger: []})),
      {t: 'kutu', x: 770, y: 150, boy: 380, ad: 'fiş', r: 'sari', gir: '@2:yeni', goster: '@2:yeni', deger: [['@2:yeni+8', 'yeni']]},
      ...[['Fişler sırada', '@0:siparişler', '@1', 'mavi'], ['Aşçı çalışıyor', '@1', '@2', 'turuncu'], ['Aşçı oturdu', '@2', '@2:çalışıyorsa', 'sari'], ['Çalışıyorsa dokunma', '@2:çalışıyorsa', '@2:oturuyorsa', 'pembe'], ['Oturuyorsa uyandır', '@2:oturuyorsa', undefined, 'yesil']].map(([yazi, an, son, r]) => ({t: 'buyuk', x: 210, w: 1500, y: 740, yazi, punto: 130, r, an, son})),
      {t: 'buyuk', x: 210, w: 1500, y: 300, yazi: 'Lokanta', punto: 200, an: 4, son: '@0:siparişler-6', alt: 'müşteri çok, aşçı bir', altAn: '@0:aşçısını'},
    ]}},
    {ad: 'kuyruk', kisim: 'anlat', gosteri: true, adim: 3, kod: KULE, ortam: {...OK, seviye: 2}, duzen: 'kod', on: 0.5, art: 1.3, c: [
      'Kuleleri de böyle yazdım. Basınca duvar örülmüyor, blokları kuyruğa ekleniyor.',
      'İşçi çalışıyorsa orada bitiyor. Çalışmıyorsa işareti kaldırıp işçiyi başlatıyor.',
      'İşçi baştaki bloğu alıp koyuyor. Kuyrukta iş kaldıysa yine gelecek, kalmadıysa işareti indiriyor.',
      ['Üç kez basıyorum. Kırmızı, sarı, yeşil. Kaç kişi basarsa bassın, yük aynı!', null, 0.2],
    ], i: [['@0:basınca', 'fare', '14:main'], ['@0:blokları', 'isaret', '19:kuyruk.push', '@1'], ['@1:çalışıyorsa', 'fare', '21:calisiyor'], ['@1:çalışıyorsa', 'odak', [21]], ['@1:işareti', 'odak', [23, 24]], ['@2:baştaki', 'fare', '6:shift'], ['@2:baştaki', 'odak', [6, 7, 8]], ['@2:kaldıysa', 'odak', [10]], ['@2:kaldıysa', 'fare', '10:scheduleScript'], ['@2:kalmadıysa', 'odak', [11]], ['@2:kalmadıysa', 'fare', '11:calisiyor'], ['@3', 'odak', null], ['@3', 'duzen', 'oyun'], ['@3', 'kamera', KULEYE, 0.8], ['@3:üç', 'tikla', 'calistir'], ['@3:basıyorum', ...BAS], ['@3:kırmızı', ...BAS], ['@3:kaç', 'fare', 'oyun'], ['@3:aynı', 'kutla', 'oyun']]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 3, kod: KULE, ortam: OK, duzen: 'kod', c: ['Küçük bir deneme. Bir satırı silersen işçi bir kez çalışır, sonra onu kimse uyandıramaz. Hangi satır o? Üstüne dokun.'],
      dokun: {dogru: ['11:else calisiyor = false;'], yakin: ['23:calisiyor = true;', '21:if (calisiyor) return;'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira2', gorev: 3, duzen: 'esit', c: [
      O('Sıra sende. İki cam zemin istenmiş, altmış camın hepsi aynı tickte konuyor. İşçi her tickte en çok on cam alsın.'),
      O('Kuyrukta cam kaldıysa sonraki ticke kendini kursun. Kalmadıysa işareti indirsin.'),
    ], i: [['@0:iki', 'fare', '32:ekle'], ['@0:hepsi', 'fare', '10:while'], ['@0:hepsi', 'isaret', '10:while (kuyruk.length)'], ['@0:on', 'fare', '1:DILIM'], ['@1:kaldıysa', 'fare', '17:calisiyor'], ['@1:kaldıysa', 'isaret', '17:calisiyor = false;']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: O1, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Büyük iş, küçük dilim ve nerede kaldığını bilen bir sayaçtır.',
      'Dilim boyunu kendi sunucunda ölçerek seç.',
      'Aynı anda gelen istekler tek kuyruğa, tek işçiye gitsin.',
      'İş uzunsa araya dünya girer, sunucu kapanabilir. Yarım kalması zararsa, dilimin numarasını deftere yaz.',
    ], perde: {gorsel: OZET([['Küçük dilim + kaldığın yer', '@0:büyük'], ['Dilim boyunu ölçerek seç', '@1'], ['Tek kuyruk, tek işçi', '@2'], ['Uzun işte numarayı deftere yaz', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık kale de yapsan kimsenin ekranı donmuyor, eline sağlık! Sıradaki derste yavaş scripti tahminle değil, ölçerek bulacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-genel', hicsohbet: 's1-genel'},
      durum: [
        {hata: null, kod: 'i\\s*<\\s*i\\s*\\+', ad: 's1-kayan', yer: '~i < i', yazi: 'Sınır da i ile kaçıyor. Döngüden önce bir kutuya al.'}, {hata: null, kod: 'scheduleScript\\(\\s*\\d+\\s*,\\s*doldur\\s*\\(', ad: 's1-hemen', yer: '~scheduleScript', yazi: 'Fonksiyonun içine al: function (c2) { doldur(...); }'}, {hata: null, kod: 'scheduleScript[\\s\\S]*?doldur\\(\\s*c2?\\s*,\\s*x\\s*,\\s*z\\s*,\\s*0\\s*\\)', ad: 's1-bastan', yer: '~scheduleScript'}, {hata: null, kod: 'scheduleScript[\\s\\S]*?doldur\\(\\s*c2?\\s*,\\s*x\\s*,\\s*z\\s*,\\s*(i\\s*\\+|i\\s*\\+=|son\\s*\\+)', ad: 's1-atliyor', yer: '~scheduleScript'},
        {kod: 'i\\s*<\\s*DILIM', ad: 's1-sabit', yer: '~i < DILIM', yazi: 'Bu dilimin sonu: i + DILIM'}, {neden: 'taş olmadı', yok: 'scheduleScript', ad: 's1-devamsiz', yer: '~Zemin hazır', iyi: true}, {neden: 'Bir tickte 1[04]\\d', yok: 'scheduleScript', ad: 's1-ayni', yer: '~for ('}, {neden: 'bir kez, iş bitince|ilk tickte', kod: 'scheduleScript', yok: 'return\\s*;|else', ad: 's1-cokhaber', yer: '~Zemin hazır', iyi: true},
        {neden: 'ilk tickte', ad: 's1-erken', yer: '~Zemin hazır'}, {kod: 'scheduleScript\\(\\s*([3-9]|[1-9]\\d)', neden: 'taş olmadı|Sohbette 0', ad: 's1-yavas', yer: '~scheduleScript'}, {neden: 'Sohbette 0', ad: 's1-habersiz', yer: '~Zemin hazır'},
      ],
    },
    2: {soru: ['s2-donma', 's2-dogru', 's2-bes'], ipucu: ['s2-ipucu']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-genel', hicsohbet: 's3-genel'},
      durum: [
        {hata: null, kod: 'DILIM\\s*=\\s*(?!10\\b)\\d', ad: 's3-dilim', yer: '~var DILIM'}, {hata: null, kod: 'if\\s*\\(\\s*!\\s*kuyruk\\.length\\s*\\)\\s*\\{?\\s*c\\.schedule', ad: 's3-ters', yer: '~!kuyruk.length'}, {kod: 'scheduleScript\\(\\s*([3-9]|[1-9]\\d)', neden: 'Toplam 60|hâlâ', ad: 's1-yavas', yer: '~scheduleScript'},
        {hata: null, kod: 'scheduleScript\\(\\s*\\d+\\s*,\\s*isle\\s*\\(', ad: 's3-hemen', yer: '~scheduleScript', yazi: 'Parantezsiz yaz: scheduleScript(0, isle)'}, {hata: null, kod: 'DILIM\\s*\\|\\|', ad: 's3-veya', yer: '~DILIM ||', yazi: 'İkisi birden sürsün: &&'}, {neden: 'Bir tickte 60', yok: 'scheduleScript', ad: 's3-ayni', yer: '~while ('}, {neden: 'Toplam 60', yok: 'scheduleScript', ad: 's3-devamsiz', yer: '~calisiyor = false;', iyi: true},
        {neden: 'Bir tickte 60', kod: 'while\\s*\\(\\s*kuyruk\\.length\\s*\\)', ad: 's3-hepsi', yer: '~while ('}, {neden: 'Bir tickte (1[1-9]|[2-5]\\d)', kod: 'scheduleScript', ad: 's3-bayrak', yer: '~calisiyor = false;', yazi: 'Bu satır yalnız kuyruk boşalınca çalışsın: else'}, {neden: 'hâlâ true', yok: 'function isle(?:(?!function ekle)[\\s\\S])*calisiyor\\s*=\\s*false', ad: 's3-kilit', yer: '~scheduleScript'},
        {neden: 'DILIM 7|satırda hata', yok: '&&', ad: 's3-bos', yer: '~i < DILIM', yazi: 'Son turda kuyruk daha erken boşalır: && kuyruk.length'}, {neden: 'Toplam 60', ad: 's3-devamsiz2', yer: '~scheduleScript'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! İşaret inmezse herkes işçiyi çalışıyor sanır, kuyruk dolar durur.'], i: [['@0:işçiyi', 'fare', '21:calisiyor']]},
    'dokun-yakin': {c: ['Bu satır işçiyi başlatırken iş görüyor. İş bittiğinde işareti indiren satırı ara.'], i: [['@0:bittiğinde', 'odak', [10, 11]]]},
    'dokun-uzak': {c: ['Orası blok işi. Çalışıyor işaretine dokunan satırlardan birini seç.'], i: [['@0:çalışıyor', 'fare', '2:calisiyor']]},
    // 1: dilim dilim
    's1-dogru': {c: [O('Zemin sıra sıra yayıldı! Altı tick, altı dilim, tek haber.')], i: [['@0', 'kutla', 'oyun'], ['@0:tek', 'fare', 'sohbet']]},
    's1-ayni': {c: [O('Yüz kırk dört taş yine aynı tickte kondu. Döngü bütün zeminin değil, bu dilimin sonunda dursun.')], i: [['@0:döngü', 'isaret', '$yer']]},
    's1-kayan': {c: ['Sayaç büyüdükçe sınır da kaçıyor, döngü hiç bitmiyor. Dilimin sonunu döngüden önce bir kutuya yaz.'], i: YER},
    's1-hemen': {c: [O('Bu yazım işi sonraya bırakmıyor, hemen çalıştırıyor. Çağrıyı bir fonksiyonun içine sar.')], i: YER},
    's1-bastan': {c: ['Her dilim yine sıfırdan başlıyor, aynı taşlar tekrar konuyor. Eline kaldığın sayıyı ver.'], i: YER},
    's1-atliyor': {c: ['Sayaç zaten dilimin sonunda duruyor. Bir daha eklersen aradaki taşlar atlanır. Olduğu gibi ver.'], i: YER},
    's1-sabit': {c: ['İlk dilim oldu, ikincisi hiç başlamadı. Sınır hep yirmi dört, sayaç ise orada. Sınıra kaldığın yeri de ekle.'], i: YER},
    's1-devamsiz': {c: [O('İlk dilim tamam, yirmi dört taş kondu! Ama gerisi gelmedi. Zemin bitmediyse bir sonraki ticke iş kur.')], i: [['@0:zemin', 'isaret', '$yer']]},
    's1-cokhaber': {c: ['Zemin dilim dilim geliyor, güzel! Yalnız hazır haberi her dilimde yazıyor. İş kurduktan sonra fonksiyondan çık.'], i: [['@0:hazır', 'isaret', '$yer']]},
    's1-erken': {c: ['Zemin bitmeden hazır dedi. Haber satırı yalnız son dilimden sonra çalışsın.'], i: YER},
    's1-yavas': {c: [O('Dilimlerin arası çok uzun. Bir sonraki tick yeter, bekleme sayısını sıfır yap.')], i: YER},
    's1-habersiz': {c: ['Zemin yayılıyor ama hazır haberi hiç gelmedi. Bitmediyse sorusunun dışında, en sonda dursun.'], i: [['@0:haberi', 'fare', 'sohbet']]},
    's1-genel': {c: ['Henüz tamam değil. Dilimin sonunda dur, bitmediyse kaldığın sayıyla yeniden kur, bittiyse haber ver.'], i: [['@0:dilimin', 'fare', '2:DILIM']]},
    's1-ipucu': {c: ['Yukarıda bir kutu aç. Dilimin sonu, şu anki sayı artı dilim boyudur. Döngü orada dursun.'], i: [['@0:dilim', 'fare', '2:DILIM'], ['@0:döngü', 'fare', '9:EN * EN']]},
    's1-ipucu2': {c: [O('Döngüden sonra sor, zemin bitti mi? Bitmediyse sıfır tick sonrasına aynı fonksiyonu kur ve çık.')], i: [['@0:döngüden', 'fare', '12:}'], ['@0:sor', 'isaret', '14:c.getSubject().send(']]},
    's1-goster': {gosteri: true, kod: B1, ortam: O1, c: [
      ['Dilimin sonunu bir kutuya yazıyorum, döngü orada duruyor.', null, 0.2], ['Zemin bitmediyse kaldığım sayıyla yeniden kuruyorum ve çıkıyorum.', null, 0.2], ['Çalıştırıyorum. Zemin yayılıyor, haber en sonda!', null, 0.2],
    ], i: [['@0:dilimin', 'degistir', 7, '0);', `0),\n        son = ${SON};`], ['@0:döngü', 'degistir', 10, 'EN * EN', 'son'], ['@1:zemin', 'ekle', 14, ic(KALDI(SONRA, 'return;')).join('\n')], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:haber', 'fare', 'sohbet']]},
    // 2: dilim boyu
    's2-donma': {c: ['Yirmi bir saniye yerine kocaman bir donma. Herkesin ekranı durur. Arada bir yol daha var.']},
    's2-dogru': {c: [O('Doğru! On bin bölü yüz, yüz tick eder, tam beş saniye. Takılma başlarsa biraz küçültürsün.')]},
    's2-bes': {c: [O('Beş döngü, tick başına yine yüz yirmi blok demek. Sunucu kaç döngü olduğuna değil, toplama bakar.')]},
    's2-ipucu': {c: [O('Beş saniye, yüz ticktir. On bin bloğu yüze böl, tick başına kaç blok düşüyor?')]},
    // 3: tek kuyruk
    's3-dogru': {c: [O('Altmış cam, altı tick, tek işçi! Kaç kişi basarsa bassın yük aynı kalır.')], i: [['@0', 'kutla', 'oyun'], ['@0:tek', 'fare', '3:calisiyor']]},
    's3-ayni': {c: [O('İşçi kuyruğu tek tickte bitirdi. Döngüye ikinci bir şart koy, dilim dolunca da dursun.')], i: [['@0:döngüye', 'isaret', '$yer']]},
    's3-hepsi': {c: [O('Döngü hâlâ kuyruk bitene kadar dönüyor. Aldığı camları saysın, dilim dolunca dursun.')], i: YER},
    's3-dilim': {c: ['Dilim boyu on kalsın. Değiştireceğin yer, işçinin kuyruktan cam aldığı döngü.'], i: [['@0:dilim', 'isaret', '$yer'], ['@0:döngü', 'fare', '10:while']]},
    's3-ters': {c: ['Şart ters. Kuyruk boşken yeniden kuruyor, doluyken bırakıyor. Baştaki ünlemi sil.'], i: YER},
    's3-hemen': {c: [O('Sondaki parantez işçiyi hemen çalıştırıyor, sonraki ticke bir şey kalmıyor. Yalnız adını yaz.')], i: YER},
    's3-veya': {c: ['Böyle yazınca biri bitse de öteki sürdürüyor. İki şart da tutsun, ve işaretini kullan.'], i: YER},
    's3-devamsiz': {c: [O('İlk on cam kondu, güzel! Kalanlar kuyrukta bekliyor. Kuyruk boşalmadıysa işçiyi sonraki ticke kur.')], i: YER},
    's3-devamsiz2': {c: ['Camların bir kısmı kuyrukta kaldı. Her dilimin sonunda, kuyrukta iş var mı diye sor.'], i: YER},
    's3-bayrak': {c: ['İş sürerken işareti indirmişsin, ikinci istek ikinci bir işçi çağırdı. İşaret yalnız kuyruk boşalınca insin.'], i: YER},
    's3-kilit': {c: ['Camlar tamam! Ama işaret hiç inmedi, bir daha kimse işçiyi uyandıramaz. Kuyruk boşsa indir.'], i: YER},
    's3-bos': {c: ['Dilim yedi olsa son turda yalnız dört cam kalır, işçi boş kuyruktan cam almaya çalışır. Kuyruk boşalınca da dursun.'], i: YER},
    's3-genel': {c: [O('Henüz tamam değil. Dilim kadar al, iş kaldıysa sonraki ticke kur, kalmadıysa işareti indir.')], i: [['@0:dilim', 'fare', '1:DILIM']]},
    's3-ipucu': {c: ['Döngüyü sayaçla yaz. Hem dilim dolmamış olsun, hem kuyrukta iş kalmış olsun.'], i: [['@0:döngüyü', 'isaret', '10:while (kuyruk.length)']]},
    's3-ipucu2': {c: [O('Sonda iki yol var. Kuyrukta iş varsa kendini sıfır tick sonrasına kur, yoksa işareti indir.')], i: [['@0:sonda', 'isaret', '17:calisiyor = false;']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O1, c: [
      ['Döngü artık iki şartla dönüyor. Dilim dolmasın, kuyruk da boşalmasın.', null, 0.2], ['İş kaldıysa kendini yeniden kuruyor, kalmadıysa işareti indiriyor.', null, 0.2], ['Çalıştırıyorum. Camlar onar onar geliyor!', null, 0.2],
    ], i: [['@0:döngü', 'degistir', 10, 'while (kuyruk.length)', SINIR], ['@1:iş', 'degistir', 17, BITTI, `if (kuyruk.length) ${KUR}\n    else ${BITTI}`], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:camlar', 'fare', 'oyun']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-kayan', K1(null, 'i + DILIM', ...KALDI(SONRA, 'return;'), HAZIR)], ['s1-hemen', Y1(...KALDI('c.scheduleScript(0, doldur(c, x, z, i));', 'return;'), HAZIR)], ['s1-bastan', Y1(...KALDI(SONRA.replace('z, i', 'z, 0'), 'return;'), HAZIR)], ['s1-atliyor', Y1(...KALDI(SONRA.replace('z, i', 'z, i + DILIM'), 'return;'), HAZIR)], ['s1-sabit', K1(null, 'DILIM', ...KALDI(SONRA, 'return;'), HAZIR)], ['s1-devamsiz', Y1(HAZIR)],
      ['s1-cokhaber', Y1(...KALDI(SONRA), HAZIR)], ['s1-erken', Y1(HAZIR, '', ...KALDI(SONRA, 'return;'))], ['s1-yavas', DEG(C1, 'scheduleScript(0', 'scheduleScript(20')], ['s1-habersiz', Y1(...KALDI(SONRA, 'return;', HAZIR))], ['s1-genel', DEG(C1, 'i + DILIM', 'i + DILIM * 2')], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [['s2-donma', 0], ['s2-ipucu', [['ipucu']]], ['s2-bes', 2], ['s2-dogru', 1]],
    3: [
      ['s3-ayni', B3], ['s3-hepsi', K3('while (kuyruk.length)', `if (kuyruk.length) ${KUR}`, `else ${BITTI}`)], ['s3-hemen', DEG(C3, 'isle);', 'isle(c));')], ['s3-veya', DEG(C3, '&&', '||')], ['s3-devamsiz', K3(SINIR, BITTI)], ['s3-bayrak', K3(SINIR, `if (kuyruk.length) ${KUR}`, BITTI)], ['s3-kilit', K3(SINIR, `if (kuyruk.length) ${KUR}`)], ['s3-bos', DEG(C3, ' && kuyruk.length', '')],
      ['s3-devamsiz2', K3(SINIR, `if (kuyruk.length > DILIM) ${KUR}`, `else ${BITTI}`)], ['s3-dilim', DEG(B3, 'DILIM = 10', 'DILIM = 60')], ['s3-ters', DEG(C3, 'if (kuyruk.length)', 'if (!kuyruk.length)')], ['s1-yavas', DEG(C3, 'scheduleScript(0', 'scheduleScript(20')], ['s3-genel', DEG(C3, 'else calisiyor', 'else if (kuyruk.length === 1) calisiyor')], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
