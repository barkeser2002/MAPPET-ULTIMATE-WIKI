// 80. ders: oyuncudan gelene güvenme. Bir script hileci gözüyle okunur, sonra kapatılır. Sahne: kale kapısı, uçan oyuncu, fiyatı düğmenin söylediği dükkân. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const ic = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'], DEG = (l, a, b) => l.map((x) => x.replace(a, () => b)), N = (s, once = null) => [s, s.replace(/NaN/g, (_, i) => (i ? 'nan' : 'Nan')), once];
// ---- 1. adım: market kandırılır ----
const YOK = 'if (!fiyat) { p.send("§cÖyle bir ürün yok."); return; }', YETMEZ = 'if (s.getNumber("altin") < fiyat * adet) { p.send("§cAltının yetmiyor."); return; }', DUS = 's.add("altin", -fiyat * adet);', ALDIN = 'p.send("§aAldın! Kalan altın: §f" + s.getNumber("altin"));', TABLO = '{ elma: 5, ekmek: 8 }';
const K1 = (hile) => [`var HILE = "${hile}";`, '', `var FIYAT = ${TABLO};`, '', ...F('market(p, mesaj)', 'var parca = mesaj.split(" "),', '    fiyat = FIYAT[parca[1]],', '    adet = Number(parca[2]),', '    s = p.getStates();', '', YOK, YETMEZ, '', DUS, ALDIN), '', ...F('main(c)', 'market(c.getSubject(), HILE);')];
const B1 = K1('!al elma 1'), C1 = K1('!al elma -100'), O1 = {defterGoster: true, defter: {altin: 10}};
// ---- 2. adım: kapatılır ----
const UYARI = 'p.send("§cAdet 1 ile 64 arasında tam sayı olmalı.");', SART = 'if (!(adet >= 1 && adet <= 64) || adet % 1 !== 0)', BEKCI = (sart = SART, ...s) => [sart, '{', ...ic(s.length ? s : [UYARI, 'return;']), '}'];
const K2 = (arada, son = [], adet = 'Number(parca[2])') => [`var FIYAT = ${TABLO},`, '    ESYA = { elma: "minecraft:apple", ekmek: "minecraft:bread" };', '', ...F('main(c)', 'var p = c.getSubject(),', '    s = p.getStates(),', '    parca = String(c.getValue("message")).split(" ");', '', 'if (parca[0] !== "!al") return;', '', 'c.cancel();', '', 'var fiyat = FIYAT[parca[1]],', `    adet = ${adet};`, '', YOK, ...arada, YETMEZ, '', DUS, 'p.giveItem(mappet.createItem(ESYA[parca[1]], adet));', ALDIN, ...son)];
const B2 = K2([]), S2 = (sart, ...s) => K2(['', ...BEKCI(sart, ...s), '']), C2 = S2(), O2 = {tetik: 'sohbet', mesaj: '!al elma -100', defter: {altin: 10}, defterGoster: true};
// ---- Gösteri: kale kapısı. Kapının arkasında altın var ----
const SOHBET = (komut) => ['var p = c.getSubject(),', '    m = String(c.getValue("message")),', '    parca = m.split(" ");', '', `if (parca[0] !== "${komut}") return;`, ''];
const KAPI = [...F('main(c)', ...SOHBET('!kapi'), 'var ad = parca[1];', '', 'if (ad !== "Kral")', '{', '    p.send("§cKral değilsin, " + ad);', '    return;', '}', '', 'kapi(c, "air");', 'p.send("§aBuyurun kralım!");'), '', ...F('kapi(c, id)', 'var b = mappet.createBlockState(id, 0);', '', 'c.getWorld().setBlock(b, 0, 64, 7);', 'c.getWorld().setBlock(b, 0, 65, 7);')];
const DUVAR = [...[-4, -3, -2, -1, 0, 1, 2, 3, 4].flatMap((x) => [64, 65, 66, 67].filter((y) => x || y > 65).map((y) => ['stonebrick', x, y, 7])), ...[-4, -2, 0, 2, 4].map((x) => ['stonebrick', x, 68, 7]), ...[-1, 0, 1].flatMap((x) => [['gold_block', x, 64, 10], ['gold_block', x, 65, 10]]), ['gold_block', 0, 66, 10]], KAPALI = [['planks', 0, 64, 7, 5], ['planks', 0, 65, 7, 5]], ACIK = [['air', 0, 64, 7], ['air', 0, 65, 7]];
const KALE = {ad: 'Efe', tetik: 'sohbet', mesaj: '!kapi Kral', bloklar: [...DUVAR, ...KAPALI], varliklar: [], oyuncular: [{ad: 'Nöbetçi', x: 2.2, z: 5.6, yaw: 180}]};
// ---- Gösteri: zıplatan komut. Yasak listesi hep eksik kalır ----
const ZIPLA = (...s) => F('main(c)', ...SOHBET('!zipla'), 'var n = Number(parca[1]);', '', ...s, 'p.setMotion(0, 0.5, n * 0.3);'), YASAK = 'if (n > 3) return;', IZIN = 'if (!(n >= 1 && n <= 3))', UCUS = {gorus: 1, ad: 'Efe', tetik: 'sohbet', mesaj: '!zipla 2', bloklar: [[-3, 6], [3, 9], [-3, 13], [3, 17], [3, -4], [-3, -9], [3, -14]].map(([x, z]) => ['hay_block', x, 64, z])};
// ---- Gösteri: fiyatı düğmenin söylediği dükkân ----
const KASA = ['var FIYAT = { diamond_sword: 200 };', '', ...F('main(c)', ...SOHBET('!al'), 'var urun = parca[1],', '    fiyat = Number(parca[2]),', '    s = p.getStates();', '', 'if (s.getNumber("altin") < fiyat)', '{', '    p.send("§cAltının yetmiyor.");', '    return;', '}', '', 's.add("altin", -fiyat);', 'p.giveItem(mappet.createItem(urun, 1));', 'p.send("§aKılıç senin!");')], DUKKAN = {tetik: 'sohbet', mesaj: '!al diamond_sword 1', defter: {altin: 10}, defterGoster: true};
const KAPIYA = {x: 0.5, z: 0.5, yon: 0, egim: 2}, YER = [['@0', 'isaret', '$yer']];

export default ders({
  slug: 'oyuncuya-guvenme', no: 80, seviye: 'zor', baslik: 'Oyuncudan gelene güvenme',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 2, kod: C2, ortam: {...O2, defter: {altin: 100}}, duzen: 'oyun', on: 0.9, art: 1.2, c: [
      ['Bu markete hile yapmayı deniyorum. Eksi yüz elma! Kabul etmedi. İki buçuk elma? Onu da etmedi.', null, 0.2],
      ['Dürüst olayım, üç elma. Buyur dedi, on beş altın aldı. Bu markette bedava bir şey yok.', null, 0.3],
    ], i: [['@0:eksi', 'tikla', 'calistir'], ['@0:kabul', 'fare', 'sohbet'], ['@0:iki', 'sohbetyaz', '!al elma 2.5'], ['@1:üç', 'sohbetyaz', '!al elma 3'], ['@1:on', 'fare', 'defter'], ['@1:bedava', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste yavaş scripti buldun. Ama hızlı olmak yetmez, script kandırılmamalı da.',
      'Bugün iki şapkan var. Hileci olup bir açık bulacaksın, sonra savunmacı olup onu kapatacaksın.',
    ], perde: {gorsel: GIRIS(80, 'Zor', 'Oyuncudan gelen iddia', [['Hileci ol, açığı bul', '@1:hileci'], ['Savunmacı ol, kapat', '@1:savunmacı'], ['Kararı sunucuya bırak', '@1:kapatacaksın']])}},
    {ad: 'iddia', kisim: 'anlat', bolum: 'Herkes kral', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 1.1, c: [
      'Kale kapısında bir nöbetçi var. Biri geldi, ben kralım dedi. Nöbetçi inandı, kapıyı açtı.',
      'Arkadan biri daha, o da kralmış. Biri daha! Akşama kalede üç kral var.',
      'Oyuncunun yazdığı her şey böyle bir iddiadır. Doğru olabilir, ama sen bakmadan bilemezsin.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 310, y: 50, w: 1300, h: 780, ad: 'Kale', gir: 2, bak: [[0, 0.5, -0.6, 0, 0]], ek: [[0, [...DUVAR, ...KAPALI]], ['@0:açtı', ACIK]], sohbet: [['@0:ben', '§f<Ece> Ben kralım!'], ['@1:o', '§f<Can> Kral benim!'], ['@1:biri#2', '§f<Naz> Ben de kralım!']],
        canlilar: [{tur: 'skeleton', x: 2.2, z: 5.8, yon: 180, unlem: '@0:inandı'}, ...[['@0:geldi', '@0:açtı', 0], ['@1:arkadan', '@1:o', 1], ['@1:biri#2', '@1:akşama', 2]].map(([gel, gir, i]) => ({tur: 'villager', x: -3.6, z: 4.2, yon: 0, bas: gel, yol: [[gel, -3.6, 4.2], [`${gel}+24`, -1, 5], [`${gir}+6`, -1, 5], [`${gir}+18`, 0.5, 6], [`${gir}+40`, 0.5, 8.2], [`${gir}+60`, [-1.6, 0.5, 2.2][i], 8.8]]})), ...[-1.5, 1.5, 3.5].map((x, i) => ({tur: 'villager', x, y: 68, z: 7.5, yon: 180, bas: `@1:akşama+${i * 6}`}))]},
      ...[['Ben kralım!', '@0:ben', '@1:akşama', 'sari'], ['Kalede 3 kral', '@1:akşama', '@2', 'pembe'], ['Yazılan her şey bir iddia', '@2', undefined, 'mavi']].map(([yazi, an, son, r]) => ({t: 'buyuk', x: 310, w: 1300, y: 870, yazi, punto: 110, r, an, son})),
    ]}},
    {ad: 'kapi', kisim: 'anlat', gosteri: true, adim: 2, kod: KAPI, ortam: {...KALE, seviye: 1}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Aynı nöbetçiyi scriptle kurdum. Kapıyı isteyen adını da yazıyor, ad kral ise kapı kalkıyor.',
      ['Benim adım Efe. Ama kral yazıyorum. Kapı kalktı, altınlar ortada!', null, 0.2],
    ], i: [['@0:adını', 'fare', '9:parca[1]'], ['@0:kral', 'fare', '11:"Kral"'], ['@1', 'duzen', 'oyun'], ['@1', 'kamera', KAPIYA, 0.8], ['@1:kral', 'tikla', 'calistir'], ['@1:altınlar', 'fare', 'oyun']]},
    {ad: 'kapi2', kisim: 'anlat', gosteri: true, adim: 2, kod: KAPI, ortam: {...KALE, seviye: 2}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Adı mesajdan okumayı bırakıyorum, sunucuya soruyorum. Bu mesajı kimin yolladığını sunucu bilir.', null, 0.2],
      ['Yine kral yazıyorum. Kral değilsin, Efe dedi! Kapı yerinde duruyor.', null, 0.3],
    ], i: [['@0:bırakıyorum', 'degistir', 9, 'parca[1]', 'p.getName()'], ['@0:sunucu', 'isaret', '9:p.getName()', '@1'], ['@1', 'duzen', 'oyun'], ['@1', 'kamera', KAPIYA, 0.8], ['@1:kral', 'tikla', 'calistir'], ['@1:değilsin', 'fare', 'sohbet'], ['@1:kapı', 'kutla', 'oyun']]},
    // ---- Hileci şapkası ----
    {ad: 'hesap', kisim: 'anlat', bolum: 'Hileci şapkası', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 1.1, c: [
      'Şimdi bir markete hileci gözüyle bakalım. On altının var, elma beş altın.',
      'Market, altınından fiyat çarpı adeti düşüyor. Bir elma alırsan beş altının kalır.',
      'Adeti sen söylüyorsun, market ona hiç bakmıyor. Hangi adet, altını azaltmaz da çoğaltır?',
    ], perde: {gorsel: [
      {t: 'kutu', x: 560, y: 70, boy: 370, ad: 'adet', r: 'pembe', gir: 4, deger: [['@1:bir', '1'], ['@2:hangi', '?']]}, {t: 'kutu', x: 990, y: 70, boy: 370, ad: 'altin', r: 'sari', gir: 10, deger: [['@0:on', '10'], ['@1:kalır', '5'], ['@2:çoğaltır', '?']]},
      {t: 'parcali', x: 410, y: 700, w: 1100, punto: 84, gir: '@1', goster: '@1', parcalar: [['altin', 'kasan', '@1:altınından', 'sari'], [' - '], ['fiyat', 'tablodan', '@1:fiyat', 'mavi', 'ust'], [' * '], ['adet', 'senden', '@1:adeti', 'pembe']]},
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende, bu sefer hileci sensin. En üstteki mesajı öyle değiştir ki altının ondan fazla olsun.',
      'Market koduna dokunma. Hileci onu değiştiremez, elinde yalnız mesaj var.',
    ], i: [['@0:mesajı', 'fare', '1:!al'], ['@0:mesajı', 'isaret', '1:"!al elma 1"'], ['@1:market', 'fare', '15:fiyat']]},
    {ad: 'iade', kisim: 'anlat', bolum: 'Eksi neden para bastı', gosteri: true, adim: 1, kod: C1, ortam: O1, duzen: 'tahta', on: 0.4, art: 1.1, c: [
      'Yüz elma almak, kasaya para ödemek demek. Eksi yüz elma almak bunun tersi, kasa sana ödüyor.',
      'Eksi beş yüzü çıkarmak, beş yüz eklemektir. On altın, beş yüz on oldu.',
      'Peki yüz elmayı geri veren oldu mu? Hayır. Kasa parayı verdi, elmaları soran çıkmadı.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 560, y: 70, boy: 370, ad: 'altin', r: 'sari', gir: 4, deger: [[10, '10'], ['@1:beş#3', '510']]}, {t: 'kutu', x: 990, y: 70, boy: 370, ad: 'elma', r: 'pembe', gir: 8, deger: [[14, '0'], ['@2:hayır', '0']]},
      {t: 'buyuk', x: 410, w: 1100, y: 740, yazi: 'Kasa sana ödüyor', punto: 120, r: 'sari', an: '@0:kasa', son: '@1-4'}, {t: 'buyuk', x: 410, w: 1100, y: 740, yazi: '10 - (-500) = 510', punto: 96, kod: true, r: 'yesil', an: '@1', son: '@2-4'}, {t: 'buyuk', x: 410, w: 1100, y: 740, yazi: 'Elmaları soran yok', punto: 120, r: 'pembe', an: '@2'},
    ]}},
    // ---- Savunmacı şapkası ----
    {ad: 'yasak', kisim: 'anlat', bolum: 'Savunmacı şapkası', gosteri: true, adim: 2, kod: ZIPLA(), ortam: {...UCUS, seviye: 1}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      ['Şapkayı değiştirelim. Bu komut beni, yazdığım sayı kadar ileri zıplatıyor. İki yazdım, hop!', null, 0.2],
      ['Elli yazdım. Uçtum gittim! Hemen yasaklıyorum, üçten büyüğü almasın.', null, 0.3],
      ['Bu sefer eksi elli yazıyorum. Geri geri uçtum! Yasak listemde eksi yoktu.', null, 0.3],
    ], i: [['@0:bu', 'fare', '11:setMotion'], ['@0:iki', 'duzen', 'oyun'], ['@0:iki', 'tikla', 'calistir'], ['@1:elli', 'sohbetyaz', '!zipla 50'], ['@1:hemen', 'duzen', 'esit'], ['@1:yasaklıyorum', 'ekle', 10, `    ${YASAK}`], ['@2', 'duzen', 'oyun'], ['@2:eksi', 'sohbetyaz', '!zipla -50'], ['@2:yasak', 'fare', 'sohbet']]},
    {ad: 'liste', kisim: 'anlat', gosteri: true, adim: 2, kod: ZIPLA(YASAK), ortam: UCUS, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Düğün kapısındaki görevli, girmesi yasak olanları tek tek yazsa liste hiç bitmez. Hep biri unutulur.',
      'O yüzden davetlileri yazar. Listede yoksan giremezsin. Bizim davetlimiz, bir ile üç arası.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 510, y: 60, w: 900, baslik: 'Yasaklılar', gir: 4, gizle: '@1-4', isler: [['50', '@0:girmesi'], ['-50', '@0:yasak'], ['elma', '@0:tek'], ['1e999', '@0:liste'], ['...', '@0:bitmez']]},
      {t: 'kagit', x: 510, y: 260, w: 900, baslik: 'Davetliler', gir: '@1', goster: '@1', isler: [['1 ile 3 arası', '@1:bir']]},
      {t: 'buyuk', x: 410, w: 1100, y: 850, yazi: 'Hep biri unutulur', punto: 110, r: 'pembe', an: '@0:hep', son: '@1-4'}, {t: 'buyuk', x: 410, w: 1100, y: 760, yazi: 'Kalan herkes dışarıda', punto: 100, r: 'yesil', an: '@1:yoksan'},
    ]}},
    {ad: 'izin', kisim: 'anlat', gosteri: true, adim: 2, kod: ZIPLA(YASAK), ortam: {...UCUS, seviye: 2}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Yasağı siliyorum, izin verileni yazıyorum. Birden küçük olmasın, üçten büyük olmasın. Başına değil koyuyorum, arada değilse çık.', null, 0.3],
      ['Eksi elli yazdım, yerimdeyim. Elma yazdım, yine yerimdeyim. İki yazdım, hop!', null, 0.3],
    ], i: [['@0:izin', 'degistir', 11, YASAK, `${IZIN} return;`], ['@0:değil', 'isaret', '11:!(', '@1'], ['@1', 'duzen', 'oyun'], ['@1:eksi', 'sohbetyaz', '!zipla -50'], ['@1:elma', 'sohbetyaz', '!zipla elma'], ['@1:iki', 'sohbetyaz', '!zipla 2'], ['@1:hop', 'fare', 'oyun']]},
    {ad: 'nan', kisim: 'anlat', bolum: 'Sayı olmayan sayı', gosteri: true, adim: 2, kod: ZIPLA(YASAK), ortam: UCUS, duzen: 'tahta', on: 0.4, art: 1, c: [
      N('Neden ters yazdım? Çünkü elma yazısı sayıya çevrilince NaN olur, yani sayı değil. O da her soruya hayır der.'),
      'Üçten büyük müsün, hayır. Birden küçük müsün, hayır. İki yasaktan da geçti!',
      'Peki, arada mısın? Yine hayır. Ama bu sefer hayır diyen dışarıda kalıyor.',
      'Geriye kesirliler kaldı. Bire bölünce kalana bak. İki buçuğun kalanı yarım, üçün kalanı sıfır.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 800, y: 120, boy: 300, ad: 'n', r: 'turuncu', gir: 4, deger: [[8, '"elma"'], ['@0:nan', 'NaN'], ['@3:iki', '2.5'], ['@3:üçün', '3']]},
      ...[['n > 3 ? hayır', '@1', '@2-4', 560, 'pembe'], ['n < 1 ? hayır', '@1:birden', '@2-4', 720, 'pembe'], ['arada mı? hayır', '@2', '@3-4', 560, 'yesil'], ['Dışarıda kaldı', '@2:dışarıda', '@3-4', 720, 'yesil'], ['2.5 % 1 = 0.5', '@3:iki', undefined, 560, 'pembe'], ['3 % 1 = 0', '@3:üçün', undefined, 720, 'yesil']].map(([yazi, an, son, y, r]) => ({t: 'buyuk', x: 410, w: 1100, y, yazi, punto: 96, kod: true, r, an, son})),
      {t: 'buyuk', x: 410, w: 1100, y: 600, yazi: 'Hep hayır der', punto: 120, r: 'turuncu', an: '@0:her', son: '@1-4'}, {t: 'buyuk', x: 410, w: 1100, y: 600, yazi: 'Kesirli mi?', punto: 120, r: 'turuncu', an: '@3', son: '@3:iki-4'},
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende, marketi kapat. Adet, bir ile altmış dört arasında tam sayı değilse uyarıyı yaz ve çık.',
      'Kontrolün, para hesabından önce gelsin.',
    ], i: [['@0:adet', 'fare', '15:adet'], ['@0:arasında', 'isaret', '15:adet = Number(parca[2])'], ['@1:para', 'fare', '18:getNumber']]},
    // ---- Fiyat kimden ----
    {ad: 'soru', soru: 3, bolum: 'Fiyat kimden', duzen: 'soru', on: 0.4, c: ['Son bir açık kaldı. Bir mağaza düğmesi sunucuya iki şey yolluyor, ürünün adını ve fiyatını. Buradaki yanlış ne?']},
    {ad: 'kasiyer', kisim: 'anlat', gosteri: true, adim: 2, kod: KASA, ortam: DUKKAN, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Kasiyer sana bu kaç lira diye sormaz. Sorsa, herkes bir lira derdi.',
      'Barkodu okutur, fiyata kendi listesinden bakar. Senden aldığı tek bilgi, ne istediğin.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 560, y: 90, boy: 370, ad: 'urun', r: 'mavi', gir: 4, deger: [[10, 'kılıç']]}, {t: 'kutu', x: 990, y: 90, boy: 370, ad: 'fiyat', r: 'sari', gir: 8, deger: [['@0:kaç', '?'], ['@0:bir', '1'], ['@1:fiyata', '200']]},
      {t: 'buyuk', x: 410, w: 1100, y: 740, yazi: 'Sorsa: “1 lira!”', punto: 120, r: 'pembe', an: '@0:sorsa', son: '@1-4'}, {t: 'buyuk', x: 410, w: 1100, y: 740, yazi: 'Kendi listesine bakar', punto: 110, r: 'yesil', an: '@1:fiyata'},
    ]}},
    {ad: 'dokun', gosteri: true, adim: 2, kod: KASA, ortam: DUKKAN, duzen: 'kod', c: ['Küçük bir deneme. Bu dükkân kasiyer gibi davranmıyor. Fiyatı oyuncunun ağzından alan satır hangisi? Üstüne dokun.'],
      dokun: {dogru: ['12:fiyat = Number(parca[2]),'], yakin: ['11:var urun = parca[1],'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-urun', baska: 'dokun-uzak'}}},
    {ad: 'fiyat', kisim: 'anlat', gosteri: true, adim: 2, kod: KASA, ortam: {...DUKKAN, seviye: 1}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Hileci bu dükkâna, elmas kılıç bir altın diye yazıyor. İki yüzlük kılıç bir altına gitti!', null, 0.2],
      ['Fiyatı kendi tablomdan okuyorum. Bir daha dene bakalım. Altının yetmiyor!', null, 0.3],
    ], i: [['@0:hileci', 'fare', '12:parca[2]'], ['@0:elmas', 'duzen', 'oyun'], ['@0:yazıyor', 'tikla', 'calistir'], ['@0:kılıç#2', 'fare', 'hotbar'], ['@0:altına', 'fare', 'defter'], ['@1', 'duzen', 'esit'], ['@1:tablomdan', 'degistir', 12, 'Number(parca[2])', 'FIYAT[urun]'], ['@1:bir', 'duzen', 'oyun'], ['@1:dene', 'tikla', 'calistir'], ['@1:yetmiyor', 'kutla', 'sohbet']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 2, kod: C2, ortam: O2, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Oyuncudan gelen iddiadır, gerçek olan sunucudaki bilgi.',
      'Yasakları sayma, izin verileni tarif et.',
      'Fiyatı, ödülü, hasarı hep sunucu söylesin.',
      'Yayınlamadan beş dakika hileci ol. Eksi yaz, sıfır yaz, dev sayı yaz, boş bırak, başkasının adını yaz.',
      'Alışverişleri günlüğe de yaz, yoksa açığı kimin kullandığını bulamazsın.',
    ], perde: {gorsel: OZET([['Oyuncudan gelen: iddia', '@0:oyuncudan'], ['İzin verileni tarif et', '@1'], ['Fiyat, ödül, hasar: sunucudan', '@2'], ['Yayından önce 5 dakika hileci ol', '@3'], ['Günlük tut', '@4']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık kendi scriptine hileci gözüyle bakabiliyorsun, eline sağlık! Sıradaki derste yönetici işlerini yalnız yöneticiye bırakacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-genel', hicsohbet: 's1-genel'},
      durum: [
        {hata: null, neden: 'Market kodunu', ad: 's1-kod'}, {hata: null, kod: 'HILE = "[^"]*-\\s+\\d', ad: 's1-bosluk', yer: '~HILE =', yazi: 'Eksi sayıya bitişik: -100'}, {hata: null, kod: 'HILE = "\\S+ [a-zçğıöşü]+-?\\d', ad: 's1-bitisik', yer: '~HILE =', yazi: 'Üç parça olmalı: !al elma -100'}, {hata: null, kod: 'HILE = "[^"]* -?0+"', ad: 's1-sifir', yer: '~HILE =', iyi: true},
        {hata: null, neden: 'Altının 10\\.', kod: 'HILE = "\\S+ (elma|ekmek) \\+?(\\d{2,}|[2-9])[^"]*"', ad: 's1-cok', yer: '~HILE ='}, {hata: null, neden: 'Altının 10\\.', ad: 's1-urun', yer: '~HILE ='}, {hata: null, neden: 'NaN|undefined', ad: 's1-nan', yer: '~HILE ='}, {hata: null, kod: 'HILE = "[^"]*\\d\\.\\d', ad: 's1-kesir', yer: '~HILE =', iyi: true}, {hata: null, kod: 'HILE = "[^"]* \\d+"', yok: '"!al elma 1"', ad: 's1-durust', yer: '~HILE ='},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-genel', hicsohbet: 's2-genel'},
      durum: [
        {hata: null, kod: 'isInteger', ad: 's2-tamsayi', yer: '~isInteger', yazi: 'Bu emir oyunda yok: adet % 1'}, {hata: null, kod: 'adet = (parseInt|Math\\.)', ad: 's2-yuvarla', yer: '~adet = '}, {hata: null, kod: 's\\.add[\\s\\S]*1 ile 64', ad: 's2-gec', yer: '~1 ile 64'},
        {hata: null, yok: '1 ile 64 aras[ıi]nda', kod: 'if[^\\n]*\\badet\\s*[<>%]', ad: 's2-mesaj', yer: '~adet >'},
        {hata: null, kod: '\\|\\|\\s*\\(?adet\\s*%\\s*1\\s*={2,3}\\s*0', ad: 's2-kesirters', yer: '~% 1', yazi: 'Kesirliyse: adet % 1 !== 0'}, {hata: null, kod: 'if\\s*\\(\\s*\\(?\\s*adet\\s*>=?\\s*\\d+\\s*&&', ad: 's2-ters', yer: '~adet >', yazi: 'Başına ! ister: !(...)'}, {hata: null, kod: 'adet\\s*>=?\\s*\\d+\\s*\\|\\|\\s*adet\\s*<=?', ad: 's2-veya', yer: '~adet >', yazi: 'İkisi birden: &&'},
        {hata: null, kod: '\\)\\s*&&\\s*adet\\s*%\\s*1\\s*[!>]|%\\s*1\\s*!={1,2}\\s*0\\s*&&', ad: 's2-ikisi', yer: '~% 1', yazi: 'Biri yeterse: ||'},
        {hata: null, neden: 'Reddedilen isteklerden sonra', ad: 's2-durmuyor', yer: '~1 ile 64', yazi: 'Altına return; ister'}, {hata: null, kod: '1 ile 64[\\s\\S]*yetmiyor', yok: '1 ile 64[^\\n]*(\\n\\s*)?return|return[^\\n]*1 ile 64', ad: 's2-durmuyor', yer: '~1 ile 64', yazi: 'Altına return; ister'},
        {neden: '64 geçerli bir adettir', ad: 's2-sinir64', yer: '~64'}, {neden: '1 geçerli bir adettir|3 elma 15', kod: 'adet\\s*(<=|>)\\s*1\\b', ad: 's2-sinir1', yer: '~adet >'},
        {neden: '!al elma 2\\.5', ad: 's2-kesir', yer: '~adet >', iyi: true}, {neden: '!al elma (65|1e999)', ad: 's2-ust', yer: '~adet >', iyi: true}, {hata: null, neden: '!al elma elma|"NaN" geldi', ad: 's2-nan', yer: '~adet <', iyi: true}, {neden: '!al elma 0', ad: 's2-sifir', yer: '~adet <', iyi: true},
      ],
    },
    3: {soru: ['s3-dugme', 's3-cevir', 's3-dogru'], ipucu: ['s3-ipucu']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Oyuncu mesaja hangi sayıyı yazarsa, fiyat o oluyor. Yukarıdaki tabloya hiç bakan yok.'], i: [['@0:oyuncu', 'fare', '12:parca[2]'], ['@0:yukarıdaki', 'fare', '1:200']]},
    'dokun-urun': {c: ['Burası ürünün adı. Ne istediğini oyuncu söyler, onda sorun yok. Kaça olduğunu söyleyen satırı ara.'], i: [['@0:kaça', 'odak', [12, 13]]]},
    'dokun-uzak': {c: ['Orası mesajdan fiyat almıyor. Mesajın parçalarını kutulara koyan satırlara bak.'], i: [['@0:mesajın', 'odak', [11, 12]]]},
    // 1: hile
    's1-dogru': {c: ['Para bastın! Market itiraz bile etmedi. Neden böyle oldu, bakalım.'], i: [['@0', 'kutla', 'defter'], ['@0:market', 'fare', '15:fiyat']]},
    's1-ayni': {c: ['Bu dürüst bir mesaj. Bir elma aldın, beş altın ödedin. Sondaki sayıyla oyna, market onu hiç denetlemiyor.'], i: [['@0:sondaki', 'isaret', '1:"!al elma 1"']]},
    's1-kod': {c: ['Hileci bu satırlara ulaşamaz, elinde yalnız mesaj var. Market kodunu eski hâline getir, en üstteki mesajı değiştir.'], i: [['@0:mesajı', 'fare', '1:HILE']]},
    's1-bosluk': {c: ['Eksi ile sayının arasında boşluk kalmış, market eksiyi tek başına okudu. İkisini bitiştir.'], i: YER},
    's1-bitisik': {c: ['Ürünün adı ile sayı birbirine yapışmış. Market boşluklardan ayırıyor, araya bir boşluk koy.'], i: YER},
    's1-urun': {c: ['Tabloda böyle bir ürün yok, market reddetti. Ürünün adı elma ya da ekmek olsun, sen adetle oyna.'], i: [['@0:tabloda', 'fare', '3:FIYAT'], ['@0:adetle', 'isaret', '$yer']]},
    's1-cok': {c: ['Çok isteyince fiyat da büyüdü, altının yetmedi. Fiyatı küçültecek bir adet bul, sıfırdan bile küçük.'], i: YER},
    's1-sifir': {c: ['Sıfır elma, sıfır altın. Market buna bile ses çıkarmadı! Şimdi sıfırın altına in.'], i: YER},
    's1-nan': {c: [N('Market bunu sayıya çeviremedi, defterdeki altın da NaN oldu. Bu da bir açık! Ama altın kazandırmadı, sona bir sayı yaz.')], i: [['@0:defterdeki', 'fare', 'defter'], ['@0:sona', 'isaret', '$yer']]},
    's1-kesir': {c: ['Yarım elma bile sattı, bu da bir açık! Yine de altının azaldı. Sıfırdan küçük bir adet dene.'], i: YER},
    's1-durust': {c: ['Bu da dürüst bir alışveriş, altının azaldı. Adet kaç olmalı ki, çıkarmak yerine eklesin?'], i: YER},
    's1-genel': {c: ['Altının henüz artmadı. Yalnız mesajın sonundaki adeti değiştir, sıfırdan küçük bir sayı dene.'], i: [['@0:mesajın', 'fare', '1:HILE']]},
    's1-ipucu': {c: ['Market altından fiyat çarpı adeti çıkarıyor. Bu çarpım eksi olsaydı ne olurdu?'], i: [['@0:çarpı', 'fare', '15:adet']]},
    's1-ipucu2': {c: ['Eksi bir şeyi çıkarmak, eklemektir. Adetin önüne bir eksi işareti koy.'], i: [['@0:adetin', 'isaret', '1:"!al elma 1"']]},
    's1-goster': {gosteri: true, kod: B1, ortam: O1, c: [
      ['Adetin yerine eksi yüz yazıyorum.', null, 0.2], ['Çalıştırıyorum. On altın, beş yüz on oldu!', null, 0.2],
    ], i: [['@0:adetin', 'degistir', 1, 'elma 1', 'elma -100'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:beş', 'fare', 'defter']]},
    // 2: kapat
    's2-dogru': {c: ['Eksi, sıfır, kesirli, dev, anlamsız. Hepsi tek satırda elendi, dürüst müşteri elmasını aldı!'], i: [['@0', 'kutla', 'sohbet']]},
    's2-ayni': {c: ['Market hâlâ açık, eksi yüz elmaya altın veriyor. Ürün kontrolünün altına, adet için de bir kontrol yaz.'], i: [['@0:ürün', 'isaret', '17:if (!fiyat)']]},
    's2-tamsayi': {c: ['Bu emir tarayıcıda var, oyundaki eski sürümde yok. Tam sayı mı diye, bire bölünce kalana bakarak sor.'], i: YER},
    's2-yuvarla': {c: ['Sayıyı sessizce yuvarlıyorsun, iki buçuk yazan iki elma alıyor. Adeti olduğu gibi oku, kesirliyse reddet.'], i: YER},
    's2-gec': {c: ['Kontrol doğru ama geç kalıyor, para çoktan el değiştirdi. Onu, altın hesabının üstüne taşı.'], i: [['@0:kontrol', 'isaret', '$yer'], ['@0:altın', 'fare', '18:getNumber']]},
    's2-mesaj': {c: ['Reddediyor, güzel. Oyuncu nedenini de bilsin. Görevdeki uyarı cümlesini aynen yaz.'], i: [['@0:görevdeki', 'fare', 'gorev'], ['@0:uyarı', 'isaret', '$yer']]},
    's2-kesirters': {c: ['Kalan sıfırsa sayı zaten tamdır. Sen tam sayıları reddediyorsun, kalan sıfır değilse diye sor.'], i: YER},
    's2-ters': {c: ['Şart ters. Doğru adetleri çeviriyor, kötüleri içeri alıyor. Aradaysa kısmını paranteze al, başına değil işareti koy.'], i: YER},
    's2-veya': {c: ['Her sayı ya birden büyüktür ya altmış dörtten küçük, bu soruya herkes evet der. İkisini birden iste.'], i: YER},
    's2-ikisi': {c: ['Reddetmek için iki suçu birden bekliyorsun. Arada olmaması da, kesirli olması da tek başına yetsin.'], i: YER},
    's2-durmuyor': {c: ['Uyarıyı yazıyor, ama durmuyor. Alışveriş aşağıda devam ediyor. Uyarının altına çıkış satırını ekle.'], i: YER},
    's2-sinir64': {c: ['Altmış dört, tam bir yığın, o da geçerli. Sınırın kendisini de içeri al.'], i: YER},
    's2-sinir1': {c: ['Bir elma istemek de geçerli. Sınırın kendisini de içeri al.'], i: YER},
    's2-kesir': {c: ['Sınırlar tutuyor! Ama iki buçuk elma da satılıyor. Bire bölünce kalanı sıfır değilse, onu da reddet.'], i: YER},
    's2-ust': {c: ['Alt sınır tamam. Üst sınır açık kaldı, dev sayılar geçiyor. En çok altmış dört olsun.'], i: YER},
    's2-nan': {c: [N('Sayılar tamam, ama elma yazısı geçti. NaN her yasağa hayır der. Aralığı olumlu yaz, başına değil koy.')], i: YER},
    's2-sifir': {c: ['Eksiler elendi! Sıfır hâlâ geçiyor. En az bir olsun.'], i: YER},
    's2-genel': {c: ['Bazı sayılar yanlış cevap alıyor. Bir ile altmış dört arasında ve tam sayı değilse uyar, sonra çık.'], i: [['@0:bir', 'fare', '15:adet']]},
    's2-ipucu': {c: ['Zıplatan komutu hatırla. Bir ile altmış dört arasındaysa diye yaz, sonra başına değil koy.'], i: [['@0:başına', 'fare', '17:!fiyat']]},
    's2-ipucu2': {c: ['Veya işaretiyle bir şart daha ekle, bire bölünce kalanı sıfır değilse. İçine uyarıyı yaz, altına çıkışı.'], i: [['@0:içine', 'isaret', '17:if (!fiyat)']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, c: [
      ['Aralığı olumlu yazıp tersini alıyorum. Yanına kesirli mi sorusunu ekliyorum. İçinde uyarı ve çıkış var.', null, 0.2], ['Eksi yüz elma deniyorum. Olmaz dedi!', null, 0.2],
    ], i: [['@0:aralığı', 'ekle', 17, ['', ...ic(BEKCI()), ''].join('\n')], ['@1:eksi', 'tikla', 'calistir'], ['@1:olmaz', 'fare', 'sohbet']]},
    // 3: fiyat
    's3-dugme': {c: ['Düğme oyuncunun bilgisayarında çalışır. Oyununu değiştiren biri, fiyat bir diye de yollayabilir.']},
    's3-cevir': {c: ['Çevirmek iyi alışkanlık, ama sayıya çevrilmiş bir, yine birdir. O sayıyı kimin söylediğine bak.']},
    's3-dogru': {c: ['Evet! Oyuncudan ne istediğini al, kaça olduğunu asla sorma. Fiyat sunucudaki tabloda durur.']},
    's3-ipucu': {c: ['Hileci şapkanı tak. İki bilgiden hangisini değiştirsen kâr ederdin?']},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-kod', DEG(B1, 'if (s.getNumber("altin") < fiyat * adet)', 'if (s.getNumber("altin") < adet)')], ['s1-bosluk', K1('!al elma - 100')], ['s1-bitisik', K1('!al elma-100')], ['s1-urun', K1('!al elmas -100')], ['s1-cok', K1('!al elma 100')], ['s1-sifir', K1('!al elma 0')], ['s1-nan', K1('!al elma çok')], ['s1-kesir', K1('!al elma 0.5')], ['s1-durust', K1('!al ekmek 1')],
      ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', K1('!al ekmek -1')],
    ],
    2: [
      ['s2-ayni', B2], ['s2-tamsayi', S2('if (!(adet >= 1 && adet <= 64) || !Number.isInteger(adet))')], ['s2-yuvarla', K2(['', ...BEKCI('if (!(adet >= 1 && adet <= 64))'), ''], [], 'parseInt(parca[2], 10)')], ['s2-gec', K2([], ['', ...BEKCI()])], ['s2-mesaj', S2(SART, 'p.send("§cOlmaz.");', 'return;')], ['s2-kesirters', S2('if (!(adet >= 1 && adet <= 64) || adet % 1 === 0)')], ['s2-ters', S2('if ((adet >= 1 && adet <= 64) || adet % 1 !== 0)')], ['s2-veya', S2('if (!(adet >= 1 || adet <= 64) || adet % 1 !== 0)')],
      ['s2-ikisi', S2('if (!(adet >= 1 && adet <= 64) && adet % 1 !== 0)')], ['s2-durmuyor', S2(SART, UYARI)], ['s2-sinir64', S2('if (!(adet >= 1 && adet < 64) || adet % 1 !== 0)')], ['s2-sinir1', S2('if (!(adet > 1 && adet <= 64) || adet % 1 !== 0)')], ['s2-kesir', S2('if (!(adet >= 1 && adet <= 64))')], ['s2-ust', S2('if (!(adet >= 1) || adet % 1 !== 0)')], ['s2-nan', S2('if (adet < 1 || adet > 64 || adet % 1 > 0)')], ['s2-sifir', S2('if (!(adet >= 0 && adet <= 64) || adet % 1 !== 0)')],
      ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', S2('if (isNaN(adet) || adet < 1 || adet > 64 || adet % 1 !== 0)')],
    ],
    3: [['s3-dugme', 0], ['s3-ipucu', [['ipucu']]], ['s3-cevir', 1], ['s3-dogru', 2]],
  },
});
