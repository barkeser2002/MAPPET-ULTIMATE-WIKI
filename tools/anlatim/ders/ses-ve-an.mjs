// 36. ders: yükselen notalar, başlığın süresi, hepsinin birden geldiği an. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, UCLU, ders} from './sahne/arac.mjs';
/** Bir fonksiyonun satırları */
const F = (bas, ...ic) => [`function ${bas}`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'], MAIN = (...s) => F('main(c)', ...s), IC = (l) => l.map((x) => (x ? '    ' + x : x));
const P = 'var p = c.getSubject();', FOR = (n, ...ic) => [`for (var i = 0; i < ${n}; i++)`, '{', ...IC(ic), '}'];
/** Bir notayı ileriye kuran fonksiyon (derste hazır) */
const NOTA = F('nota(c, tick, perde)', 'c.scheduleScript(tick, function (c2)', '{', '    c2.getSubject().playStaticSound("minecraft:block.note.pling", 1, perde);', '});');
// 1. adım: yükselen notalar
const C1 = (zaman, perde, n = 4) => [...NOTA, '', ...MAIN(...FOR(n, `nota(c, ${zaman}, ${perde});`))], B1 = C1('0', '1'), Z1 = 'i * 4', P1 = '1 + i * 0.25', COZ1 = C1(Z1, P1);
// 2. adım: başlığın süresi
const BASLIK = 'p.sendTitle("§6§lBüyük ödül");', SURE = 'p.sendTitleDurations(5, 30, 10);', ALT = 'p.sendSubtitle("§b5 elmas");';
const C2 = (...s) => MAIN(P, '', ...s), B2 = C2(BASLIK, SURE), COZ2 = C2(SURE, ALT, BASLIK);
// 3. adım: hepsi aynı anda
const ELMAS = 'p.giveItem(mappet.createItem("minecraft:diamond", 5));', SEVIYE = 'p.playStaticSound("minecraft:entity.player.levelup", 1, 1);', TOTEM = 'c.getWorld().spawnParticles(mappet.getParticleType("totem"), true, pos.x, pos.y + 1, pos.z, 30, 0.5, 0.5, 0.5, 0.2);';
const KUR = 'c.scheduleScript(18, patlat);', C3 = (kur, ...ek) => [...F('patlat(c)', 'var p = c.getSubject(),', '    pos = p.getPosition();', '', SURE, BASLIK, ...ek), '', ...MAIN(...FOR(3, 'nota(c, i * 5, 1 + i * 0.25);'), '', ...[kur].flat()), '', ...NOTA];
const B3 = C3('patlat(c);'), COZ3 = C3(KUR, ELMAS, SEVIYE, TOTEM);
// Gösterilerin kendi örnekleri: tek ses, kaybettin ezgisi, dikkat yazısı, titreyen sandık
const PLING = ['var SES = "minecraft:block.note.pling";', ''], DUY = [...PLING, ...MAIN(P, '', 'p.playStaticSound(SES, 1, 0.5);')];
const KAYIP = [...PLING, ...F('nota(c, tick, perde)', 'c.scheduleScript(tick, function (c2)', '{', '    var p = c2.getSubject();', '    p.playStaticSound(SES, 1, perde);', '});'), '', ...MAIN(...FOR(3, 'nota(c, 0, 1);'))];
const DIKKAT = MAIN(P, '', 'p.sendTitle("§cDikkat!");');
const SANDIK = ['var SES = "minecraft:block.chest.open";', '', ...F('ac(c)', P, '', 'p.sendTitle("§6Sandık açıldı!");'), '', ...MAIN('c.getSubject().send("§7Sandık titriyor...");', 'ac(c);')];
const ALTIN = {tetik: 'sagtik', elde: 'gold_ingot'}, TIK = 'tetik/sagtik', YER = [['@0', 'isaret', '$yer']];
// ---- Tahta ----
const YAKIN = {bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3}, ODUL = '§6§lBüyük ödül';
const NOTALAR = (an, ara = 9) => [0, 1, 2].map((i) => [i ? `${an}+${i * ara}` : an, 'note', 1.6 - i, 65 + i * 0.5, 6.2, 5, 0.12, 0]);
const PATLA = (an) => [[an, 'totem', 0.6, 65.4, 6, 60, 0.6, 0.25], [`${an}+3`, 'fireworksSpark', 0.6, 65.8, 6, 40, 0.8, 0.2]];
/** Nota taşlarından merdiven: y'ler soldan sağa */
const TASLAR = (an, ad, ys, o) => ({t: 'oyun', y: 110, w: 820, h: 640, ad, bak: [[0, 0.5, 1.6, 0, -2]], canlilar: [], ek: [[0, [['air', 2, 64, 4], ['air', 2, 65, 4], ['air', 2, 66, 4], ...ys.map((y, i) => ['noteblock', 2 - i, y, 7])]]], parcacik: [0, 1, 2, 3, 4].flatMap((t) => ys.map((y, i) => [`${an}+${t * 48 + i * 9}`, 'note', 2.5 - i, y + 1, 6.7, 7, 0.16, 0])), ...o});
const KUTU = (n, ad, r, deger, not) => ({t: 'kutu', x: 250 + n * 510, y: 330, boy: 380, ad, r, gir: 4 + n * 3, deger, not});

export default ders({
  slug: 'ses-ve-an', no: 36, seviye: 'orta', baslik: 'Ses ve an',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: COZ3, ortam: {...ALTIN, gorus: 1}, duzen: 'oyun', on: 1, art: 1.2, c: [
      'Kulağını aç. Elimdeki altına sağ tıklıyorum.',
      ['Üç nota yükseldi, bir an sustu, sonra her şey birden patladı!', null, 0.5],
      'Bir daha dinle. Elmas, yazı, ses ve ışıltı, hepsi aynı anda.',
    ], i: [['@0:sağ', 'panelbas', TIK], ['@1:patladı', 'kutla', 'oyun'], ['@2:bir', 'panelbas', TIK], ['@2:elmas', 'fare', 'hotbar'], ['@2:yazı', 'fare', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: ALTIN, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen ders havaya alevden şekiller çizdik. Bugün ona sesi ve yazıyı katıyoruz.',
      'Bugün göreceklerimiz şunlar. Yükselen notalar, başlığın süresi ve hepsinin birden geldiği an.',
    ], perde: {gorsel: GIRIS(36, 'Orta', 'Ses ve an', [['Yükselen notalar', '@1:yükselen'], ['Başlığın süresi', '@1:başlığın'], ['Hepsinin birden geldiği an', '@1:hepsinin']])}},
    {ad: 'ikihal', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: ALTIN, duzen: 'tahta', on: 0.5, art: 1, c: [
      'İki script düşün, ikisi de beş elmas veriyor. Biri sohbete yazıp geçiyor.',
      'Öteki üç nota çalıyor, altın bir yazı çıkarıyor, çevrende yıldızlar patlatıyor.',
      'Ödül aynı, his bambaşka. İşin sırrı çok olmasında değil, zamanlamada.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 110, y: 110, w: 820, h: 640, olcek: 1.1, ad: 'Birinci script', ...YAKIN, sohbet: [['@0:sohbete', '§e5 elmas aldın']], esyalar: [[0, 'gold_ingot', 0], [1, 'diamond', '@0:sohbete', 5]]},
      {t: 'oyun', x: 990, y: 110, w: 820, h: 640, olcek: 1.1, ad: 'İkinci script', goster: '@1', ...YAKIN, baslik: ['@1:altın', ODUL], esyalar: [[0, 'gold_ingot', 0], [1, 'diamond', '@1:altın', 5]], parcacik: [...NOTALAR('@1:üç'), ...PATLA('@1:yıldızlar'), ...PATLA('@2:his')]},
      {t: 'buyuk', x: 110, w: 790, y: 790, yazi: 'Sıradan', punto: 90, r: 'sari', an: '@0:geçiyor'}, {t: 'buyuk', x: 990, w: 790, y: 790, yazi: 'Unutulmaz', punto: 90, r: 'yesil', an: '@2:his'},
    ]}},
    {ad: 'emir', kisim: 'anlat', bolum: 'Yükselen notalar', gosteri: true, adim: 1, kod: B1, ortam: ALTIN, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Ses çalan emir üç şey ister. Hangi ses, ne kadar yüksek ve hangi perdeden.',
      'Perde, sesin inceliğidir. Yarım kalın, bir normal, iki ince.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 60, y: 150, w: 1800, punto: 48, gir: 4, parcalar: [['p.playStaticSound('], ['"minecraft:block.note.pling"', 'hangi ses?', '@0:hangi', 'sari'], [', '], ['1', 'ne kadar yüksek?', '@0:yüksek', 'mavi', 'ust'], [', '], ['1.5', 'perde', '@0:perdeden', 'yesil'], [');']]},
      ...[['0.5', 'kalın', '@1:yarım', 'mor'], ['1', 'normal', '@1:bir', 'sari'], ['2', 'ince', '@1:iki', 'yesil']].map(([yazi, alt, an, r], i) => ({t: 'buyuk', x: 60 + i * 600, w: 600, y: 560, yazi, alt, altAn: an, punto: [210, 170, 130][i], r, an})),
    ]}},
    {ad: 'duy', kisim: 'anlat', gosteri: true, adim: 1, kod: DUY, ortam: {...ALTIN, seviye: 1}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Kulağınla duy. Bu perde yarım, kalın bir ses.', null, 0.6],
      ['Perdeyi iki yapıyorum.', null, 0.2],
      ['Aynı ses, ama incecik oldu.', null, 0.6],
    ], i: [['@0:duy', 'fare', '7:0.5'], ['@0:kalın', 'tikla', 'calistir'], ['@1:iki', 'degistir', 7, '0.5', '2'], ['@2:aynı', 'tikla', 'calistir'], ['@2:oldu', 'panelbas', TIK]]},
    {ad: 'merdiven', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: ALTIN, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Perdeyi merdiven gibi çıkarırsan, oyuncu bir şey geliyor diye bekler.',
      'Merdivenden indirirsen, bu kez olmadı dediğini duyar.',
    ], perde: {gorsel: [
      TASLAR('@0', 'Yükselen', [64, 65, 66, 67], {x: 110}), TASLAR('@1', 'Alçalan', [67, 66, 65, 64], {x: 990, goster: '@1'}),
      {t: 'buyuk', x: 110, w: 790, y: 790, yazi: 'Bir şey geliyor!', punto: 84, r: 'yesil', an: '@0:geliyor'}, {t: 'buyuk', x: 990, w: 790, y: 790, yazi: 'Olmadı...', punto: 84, r: 'pembe', an: '@1:olmadı'},
    ]}},
    {ad: 'hesap', gosteri: true, adim: 1, kod: B1, ortam: ALTIN, duzen: 'tahta', art: 1, c: [
      ['Bir kaybettin ezgisi kuralım. Sayaç sıfır, bir, iki diye gider. Zaman onunla altışar altışar büyür.', null, 0.2],
      'Perde birden başlar, her notada onda iki düşer. Yani iki sayı da sayaca bağlı.',
    ], perde: {gorsel: [
      KUTU(0, 'i', 'yesil', [['@0:sıfır', '0'], ['@0:bir#2', '1'], ['@0:iki', '2'], ['@1:birden', '0'], ['@1:onda', '1'], ['@1:düşer', '2']], 'kaçıncı nota'),
      KUTU(1, 'tick', 'mavi', [['@0:zaman', '0'], ['@0:altışar', '6'], ['@0:altışar#2', '12'], ['@1:birden', '0'], ['@1:onda', '6'], ['@1:düşer', '12']], 'i * 6'),
      KUTU(2, 'perde', 'mor', [['@1:birden', '1'], ['@1:onda', '0.8'], ['@1:düşer', '0.6']], '1 - i * 0.2'),
    ]}},
    {ad: 'kayip', gosteri: true, adim: 1, kod: KAYIP, ortam: {...ALTIN, seviye: 2}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Kod hazır, dinle. Üç nota aynı anda, aynı perdeden çaldı. Ezgi yok.', null, 0.3],
      ['Zamana sayacın altı katını yazıyorum. Perdeden de her seferinde biraz eksiltiyorum.', null, 0.3],
      ['Şimdi bir daha dinle. Olmadı der gibi, değil mi?', null, 0.4],
    ], i: [['@0:dinle', 'tikla', 'calistir'], ['@0:üç', 'fare', '16:nota'], ['@1:zamana', 'degistir', 16, '0,', 'i * 6,'], ['@1:perdeden', 'degistir', 16, '1);', '1 - i * 0.2);'], ['@2:dinle', 'tikla', 'calistir'], ['@2:olmadı', 'fare', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      ['Sıra sende, bu kez müjde veren bir ezgi. Dört nota, her biri öncekinden dört tick sonra.', 'Sıra sende, bu kez müjde veren bir ezgi. Dört nota, her biri öncekinden dört tik sonra.'],
      'Perde de her notada çeyrek artsın. Sayılar görevde yazıyor.',
    ], i: [['@0:dört', 'fare', '13:nota'], ['@0:dört', 'isaret', '13:nota(c, 0, 1);'], ['@0:tick', 'fare', '13:0,'], ['@1:perde', 'fare', '13:1)'], ['@1:sayılar', 'fare', 'gorev']]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 1, kod: COZ1, ortam: ALTIN, duzen: 'kod', c: ['Küçük bir deneme. Notalar daha yavaş, daha aralıklı çalsın istiyorum. Hangi sayıyı büyütmeliyim? Üstüne dokun.'],
      dokun: {dogru: ['13:i * 4'], yakin: ['13:1 + i * 0.25', '11:i < 4'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'baslik', bolum: 'Başlığın süresi', gosteri: true, adim: 2, kod: B2, ortam: {}, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Ekrandaki büyük yazının üç zamanı var. Belirir, durur, kaybolur.',
      'Sen söylemezsen beş saniye sürer. Kısacık bir ödül için çok uzun.',
      'Bu satır üçünü birden ayarlar. Çabuk gelsin, biraz dursun, yumuşakça gitsin.',
    ], perde: {gorsel: [
      ...[[0, '@0:belirir', '@0:kaybolur+8'], ['@1', '@1:beş', '@1!'], ['@2', '@2:çabuk', '@2:gitsin']].map(([goster, bas, son]) => ({t: 'oyun', x: 560, y: 60, w: 800, h: 460, olcek: 1, ad: 'Oyun', ...YAKIN, ...(goster ? {goster} : {}), baslik: [bas, ODUL, son]})),
      ...[['belirir', '@0:belirir', '@0:durur', 'sari'], ['durur', '@0:durur', '@0:kaybolur', 'yesil'], ['kaybolur', '@0:kaybolur', '@1', 'pembe'], ['5 saniye: uzun!', '@1:beş', '@2', 'pembe']].map(([yazi, an, son, r]) => ({t: 'buyuk', x: 560, w: 799, y: 560, yazi, punto: 100, r, an, son})),
      {t: 'parcali', x: 210, y: 720, w: 1500, punto: 62, gir: '@2', goster: '@2', parcalar: [['p.sendTitleDurations('], ['5', 'belirme', '@2:çabuk', 'sari'], [', '], ['30', 'durma', '@2:dursun', 'yesil', 'ust'], [', '], ['10', 'kaybolma', '@2:gitsin', 'pembe'], [');']]},
    ]}},
    {ad: 'zarf', gosteri: true, adim: 2, kod: B2, ortam: {}, duzen: 'tahta', art: 0.9, c: [
      'Bu ayar, kendisinden sonraki başlığa işler. Zarfı postaya attıktan sonra üstüne acele yazamazsın.',
      'Yani süre üstte, başlık altta. Ayar oyuncuda kalır, onun için her başlıktan önce yeniden söyle.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 130, y: 190, w: 780, baslik: 'Geç kaldı', isler: [['Başlığı gönder', '@0:başlığa'], ['Süreyi söyle', '@0:attıktan']], okuma: [[1, '@0:zarfı'], [2, '@0:acele']]},
      {t: 'kagit', x: 1010, y: 190, w: 780, baslik: 'Yetişti', gir: '@1', goster: '@1', isler: [['Süreyi söyle', '@1:süre'], ['Başlığı gönder', '@1:başlık']], okuma: [[1, '@1:ayar'], [2, '@1:başlıktan']]},
      {t: 'buyuk', x: 130, w: 780, y: 730, yazi: 'Uzun uzun durur', punto: 80, r: 'pembe', an: '@0:yazamazsın'}, {t: 'buyuk', x: 1010, w: 780, y: 730, yazi: 'Tam süresinde gider', punto: 74, r: 'yesil', an: '@1:altta'},
    ]}},
    {ad: 'dikkat', gosteri: true, adim: 2, kod: DIKKAT, ortam: {seviye: 1}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      ['Bir uyarı yazısı deneyelim. Çalıştırıyorum, ekranda uzun uzun duruyor.', null, 1.2],
      ['Başlığın üstüne süreyi ekliyorum. Hemen gelsin, yarım saniye dursun, hemen gitsin.', null, 0.3],
      ['Bak şimdi. Göz kırpar gibi geçti!', null, 0.4],
    ], i: [['@0:uyarı', 'duzen', 'oyun'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:ekranda', 'fare', 'oyun'], ['@1', 'duzen', 'esit'], ['@1:üstüne', 'ekle', 4, '    p.sendTitleDurations(2, 10, 5);'], ['@1:gitsin', 'duzen', 'oyun'], ['@2:şimdi', 'tikla', 'calistir'], ['@2:geçti', 'fare', 'oyun']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Burada süre başlıktan sonra yazılmış, geç kalmış. Onu başlığın üstüne al.',
      'Bir de altına küçük bir yazı ekle, beş elmas desin. Alt başlığı gönderen emrin adı görevde.',
    ], i: [['@0:süre', 'fare', '6:p.sendTitleDurations'], ['@0:süre', 'isaret', '6:p.sendTitleDurations(5, 30, 10);'], ['@0:üstüne', 'fare', '5:p.sendTitle'], ['@1:görevde', 'fare', 'gorev']]},
    {ad: 'an', bolum: 'Hepsi aynı anda', gosteri: true, adim: 3, kod: B3, ortam: ALTIN, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Şimdi birleştirelim. Güçlü bir an üç adımdır. Yükseliş, sessizlik, patlama.',
      ['Notalar sıfır, beş ve onuncu tickte. Sonra kısacık bir sessizlik, on sekizde de patlama.', 'Notalar sıfır, beş ve onuncu tikte. Sonra kısacık bir sessizlik, on sekizde de patlama.'],
    ], perde: {gorsel: [
      ...UCLU([['Tick 0, 5, 10', 'Yükseliş', '@0:yükseliş', {parcacik: [...NOTALAR('@0:yükseliş'), ...NOTALAR('@1:sıfır', 14)]}], ['Tick 11 - 17', 'Sessizlik', '@0:sessizlik', {}], ['Tick 18', 'Patlama', '@0:patlama', {olcek: 0.8, baslik: ['@0:patlama', ODUL], esyalar: [[0, 'gold_ingot', 0], [1, 'diamond', '@0:patlama', 5]], parcacik: [...PATLA('@0:patlama'), ...PATLA('@1:patlama')]}]]),
      {t: 'buyuk', y: 120, yazi: 'Bir ödül anı', punto: 130, r: 'sari', an: 4, son: '@0:yükseliş'},
    ]}},
    {ad: 'tek', gosteri: true, adim: 3, kod: B3, ortam: ALTIN, duzen: 'tahta', art: 0.9, c: [
      ['Elmas, yazı, ses ve parçacık aynı tickte gelsin. Elmas erken düşerse sürpriz bozulur.', 'Elmas, yazı, ses ve parçacık aynı tikte gelsin. Elmas erken düşerse sürpriz bozulur.'],
      'O yüzden hepsi tek bir fonksiyonda. Zamanlayıcıya onun adını veriyoruz, parantezsiz.',
    ], perde: {gorsel: [
      {t: 'maddeler', x: 130, y: 120, w: 700, baslik: 'Tick 18', simge: 'onay', r: 'yesil', punto: 80, an: 2, maddeler: [['5 elmas', '@0:elmas'], ['Büyük yazı', '@0:yazı'], ['Güçlü ses', '@0:ses'], ['Parçacıklar', '@0:parçacık']]},
      {t: 'parcali', x: 900, y: 330, w: 960, punto: 54, gir: '@1', goster: '@1', parcalar: [['c.scheduleScript('], ['18', 'bu kadar bekle', '@1:zamanlayıcıya', 'mavi', 'ust'], [', '], ['patlat', 'adı, parantezsiz', '@1:adını', 'yesil'], [');']]},
    ]}},
    {ad: 'sandik', gosteri: true, adim: 3, kod: SANDIK, ortam: {...ALTIN, seviye: 1}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Bir sandıkla deneyelim. Titriyor dediği an açılıyor, heyecan yok.', null, 0.8],
      ['Açan fonksiyonu bir buçuk saniye sonraya kuruyorum. Sesini de aynı fonksiyona koyuyorum.', null, 0.3],
      ['Kod hazır, çalıştırıyorum. Titriyor, titriyor ve açıldı!', null, 0.6],
    ], i: [['@0:sandıkla', 'duzen', 'oyun'], ['@0:titriyor', 'tikla', 'calistir'], ['@0:açılıyor', 'fare', 'oyun'], ['@1', 'duzen', 'esit'], ['@1:açan', 'degistir', 13, 'ac(c);', 'c.scheduleScript(30, ac);'], ['@1:sesini', 'ekle', 7, '    p.playStaticSound(SES, 1, 1);'], ['@2', 'duzen', 'oyun'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:titriyor', 'fare', 'sohbet'], ['@2:açıldı', 'kutla', 'oyun']]},
    {ad: 'satirlar', gosteri: true, adim: 3, kod: B3, ortam: ALTIN, duzen: 'tahta', art: 0.9, c: [
      'İçine koyacağın üç satırı da tanıyorsun. Eşya vermek, ses çalmak ve parçacık çıkarmak.',
      'Yalnız bu kez saçılma ile hız sıfır değil. Çünkü şekil değil, patlama istiyoruz.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 60, y: 110, w: 1800, punto: 48, gir: 4, parcalar: [['p.giveItem(mappet.createItem('], ['"minecraft:diamond"', 'eşya', '@0:eşya', 'mavi'], [', '], ['5', 'kaç tane', '@0:vermek', 'sari', 'ust'], ['));']]},
      {t: 'parcali', x: 60, y: 420, w: 1800, punto: 48, gir: 8, parcalar: [['p.playStaticSound('], ['"minecraft:entity.player.levelup"', 'seviye atlama sesi', '@0:ses', 'yesil'], [', 1, 1);']]},
      {t: 'parcali', x: 60, y: 730, w: 1800, punto: 46, gir: 12, parcalar: [['w.spawnParticles('], ['totem', 'parçacık', '@0:parçacık', 'sari'], [', true, x, y, z, 30, '], ['0.5, 0.5, 0.5', 'saçılma', '@1:saçılma', 'mor'], [', '], ['0.2', 'hız', '@1:hız', 'turuncu', 'ust'], [');']]},
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      ['Sıra sende, büyük final! Patlatan fonksiyon şu an hemen çalışıyor. Onu on sekizinci ticke kur.', 'Sıra sende, büyük final! Patlatan fonksiyon şu an hemen çalışıyor. Onu on sekizinci tike kur.'],
      'İçine üç şey daha koy. Beş elmas, seviye atlama sesi ve totem parçacığı. Adları görevde yazıyor.',
    ], i: [['@0:patlatan', 'fare', '17:patlat'], ['@0:patlatan', 'isaret', '17:patlat(c);'], ['@1:içine', 'fare', '7:p.sendTitle'], ['@1:içine', 'isaret', '7:p.sendTitle("§6§lBüyük ödül");'], ['@1:adları', 'fare', 'gorev']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: COZ3, ortam: ALTIN, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Yükselen perde, bir şey geliyor der.',
      'Süre her zaman başlıktan önce yazılır.',
      ['Güçlü bir an için kısa bir sessizlik, sonra her şey aynı tickte.', 'Güçlü bir an için kısa bir sessizlik, sonra her şey aynı tikte.'],
      'Bunu her işe yapma. Her şey özel olursa hiçbiri özel olmaz.',
    ], perde: {gorsel: OZET([['Yükselen perde: bir şey geliyor', '@0:yükselen'], ['Süre, başlıktan önce', '@1'], ['Sessizlik, sonra hepsi birden', '@2'], ['Her işe değil, özel ana', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık ödülün bir mesaj değil, bir an. Eline sağlık! Sıradaki derste oyuncu bir alana girince kendiliğinden çalışan bölgeler kuracağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni'},
      durum: [
        {neden: 'nota çaldı', ad: 's1-sayi', yer: '~for (var'}, {kod: 'nota\\(\\s*c\\s*,[^;]*0?\\.25[^;]*,[^;]*\\*\\s*4', ad: 's1-yer', yer: '~nota(c, '}, {kod: '\\(\\s*(?:1\\s*\\+\\s*i|i\\s*\\+\\s*1)\\s*\\)\\s*\\*', ad: 's1-oncelik', yer: '~0.25'},
        {kod: 'nota\\([^;]*,\\s*(?:i\\s*\\*\\s*)?0?\\.25(?:\\s*\\*\\s*i)?\\s*\\)', ad: 's1-bir', yer: '~0.25'}, {kod: '1\\s*\\+\\s*i\\s*\\)\\s*;', ad: 's1-buyuk', yer: '~1 + i'}, {kod: ',\\s*1\\s*-\\s*i', ad: 's1-alcalan', yer: '~1 - i'},
        {kod: 'nota\\(\\s*c\\s*,\\s*[^,]*i[^,]*,\\s*1\\s*\\)', ad: 's1-perde', yer: '~nota(c, i', iyi: true}, {kod: 'nota\\(\\s*c\\s*,\\s*0\\s*,\\s*1\\s*\\+\\s*i\\s*\\*\\s*0?\\.25', ad: 's1-zaman', yer: '~nota(c, 0', iyi: true},
        {neden: 'Perdeler:', kod: 'nota\\([^;]*\\bi\\b', ad: 's1-dizi', yer: '~nota(c, i'}, {neden: 'çalındığı tickler', kod: 'nota\\([^;]*\\bi\\b', ad: 's1-ara', yer: '~nota(c, i'}, {neden: 'Zamanlanmış işte', ad: 'icerde'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni'},
      durum: [
        {kod: 'sendTitle\\(\\s*"[^"]*5 elmas', ad: 's2-ikititle', yer: '~5 elmas'}, {kod: 'p\\.send\\(\\s*"[^"]*5 elmas', ad: 's2-sohbet', yer: '~5 elmas'}, {neden: 'Başlık çıkmadı', ad: 's2-baslik'}, {yok: 'sendTitleDurations', ad: 's2-silindi', yer: '~sendTitle('},
        {kod: 'sendTitle\\([\\s\\S]*sendTitleDurations[\\s\\S]*sendSubtitle|sendSubtitle[\\s\\S]*sendTitle\\([\\s\\S]*sendTitleDurations|sendTitle\\([\\s\\S]*sendSubtitle[\\s\\S]*sendTitleDurations', ad: 's2-sure', yer: '~sendTitleDurations', iyi: true},
        {neden: 'süreleriyle gönderildi', kod: 'sendTitleDurations[\\s\\S]*sendTitle\\(', ad: 's2-sayi', yer: '~sendTitleDurations'}, {neden: 'Alt başlıkta', kod: 'sendSubtitle', ad: 's2-yazi', yer: '~sendSubtitle'}, {neden: 'Alt başlıkta', kod: 'sendTitleDurations[\\s\\S]*sendTitle\\(', ad: 's2-alt', yer: '~sendTitle(', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni'},
      durum: [
        {hata: null, kod: 'scheduleScript\\(\\s*\\d+\\s*,\\s*patlat\\s*\\(', ad: 's3-parantez', yer: '~patlat(c)', yazi: 'Adını ver, parantezsiz: c.scheduleScript(18, patlat);'}, {kod: 'spawnParticles\\(\\s*"', ad: 's3-tur', yer: '~spawnParticles("'}, {neden: 'nota çaldı', ad: 's3-nota', yer: '~nota(c, i'},
        {kod: 'function main[\\s\\S]*(?:giveItem|levelup|spawnParticles)[\\s\\S]*function nota', ad: 's3-disarida'}, {neden: 'gelmeden başlık', kod: 'scheduleScript\\(\\s*\\d+\\s*,\\s*patlat', ad: 's3-erken', yer: '~, patlat'},
        {kod: '(?:giveItem|levelup|spawnParticles)[\\s\\S]*\\n\\s*patlat\\(c\\);', ad: 's3-hemen', yer: '~    patlat(c);', iyi: true}, {neden: 'Zamanlanmış işte', ad: 'icerde'},
        {neden: '5 elmas gelmedi', kod: 'giveItem|diamond', ad: 's3-adet', yer: '~diamond'}, {neden: '5 elmas gelmedi', kod: 'scheduleScript\\(\\s*\\d+\\s*,\\s*patlat', ad: 's3-elmas', yer: '~p.sendTitle(', iyi: true}, {neden: 'levelup sesi', ad: 's3-ses', yer: '~giveItem', iyi: true}, {neden: 'totem parçacığı', ad: 's3-parca', yer: '~levelup', iyi: true},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Orası zaman. Dört yerine altı yazsan, notalar daha aralıklı çalar.'], i: [['@0:zaman', 'fare', '13:i * 4']]},
    'dokun-yakin': {c: [['Yaklaştın, ama orası zaman değil. Notanın kaçıncı tickte çalacağını söyleyen sayıyı ara.', 'Yaklaştın, ama orası zaman değil. Notanın kaçıncı tikte çalacağını söyleyen sayıyı ara.']], i: [['@0:notanın', 'fare', '13:nota']]},
    'dokun-uzak': {c: ['Orası değil. Aşağıda, notayı çağıran satıra bak. İki sayıdan biri zaman, öteki perde.'], i: [['@0:notayı', 'fare', '13:nota']]},
    'icerde': {c: ['Script çalıştı, ama bekleyen iş hata verdi. Kırmızı yazıda hangi satır olduğu yazıyor.'], i: [['@0:kırmızı', 'fare', 'gorev']]},
    's1-dogru': {c: ['Duydun mu? Basamak basamak yükseldi, müjde geliyor dedi!'], i: [['@0', 'kutla', 'oyun']]},
    's1-ayni': {c: ['Şu an dört nota üst üste çalıyor, tek ses gibi. Sıfırı da biri de sayaca bağla.'], i: [['@0:sıfırı', 'fare', '13:0,'], ['@0:sıfırı', 'isaret', '13:nota(c, 0, 1);']]},
    's1-perde': {c: ['Notalar sıraya girdi, ama hepsi aynı ses. Perdeye de sayacın çeyreğini ekle.'], i: YER},
    's1-zaman': {c: ['Perdeler tamam, ama hepsi aynı anda çalıyor. Zamana sayacın dört katını yaz.'], i: YER},
    's1-bir': {c: ['Perde sıfırdan başlıyor, ilk notalar çok kalın kaldı. Başına bir ekle.'], i: YER},
    's1-oncelik': {c: ['Parantez yüzünden bir de çeyreğe bölünüyor. Yalnız sayacı çarp, sonra bire ekle.'], i: YER},
    's1-buyuk': {c: ['Perde birer birer sıçradı, ikinin üstünü kulak ayırt edemez. Sayacın çeyreği kadar artsın.'], i: YER},
    's1-alcalan': {c: ['Bu kez sesler alçalıyor, olmadı der gibi. Eksiyi artı yap.'], i: YER},
    's1-yer': {c: ['İki sayı yer değiştirmiş. İlki zaman, ikincisi perde.'], i: YER},
    's1-dizi': {c: ['Perdeler görevdekinden farklı. Birden başlayıp her notada çeyrek artmalı.'], i: YER},
    's1-ara': {c: [['Perdeler güzel, yalnız araları farklı. Her nota öncekinden dört tick sonra gelsin.', 'Perdeler güzel, yalnız araları farklı. Her nota öncekinden dört tik sonra gelsin.']], i: YER},
    's1-sayi': {c: ['Nota sayısı değişmiş. Döngü dört kez dönmeli.'], i: YER},
    's1-ipucu': {c: ['Kaybettin ezgisini hatırla. Zaman sayaçla çarpılıyordu, perde de öyle. Bu kez perde artıyor.'], i: [['@0:zaman', 'fare', '13:0,'], ['@0:perde', 'fare', '13:1)']]},
    's1-ipucu2': {c: ['Zaman için, sayaç çarpı dört. Perde için, bir artı sayaç çarpı sıfır nokta yirmi beş.'], i: [['@0:zaman', 'fare', '13:0,'], ['@0:perde', 'fare', '13:1)']]},
    's1-goster': {gosteri: true, kod: B1, ortam: {...ALTIN, seviye: 3}, c: [
      ['Zaman, sayacın dört katı.', null, 0.2], ['Perde birden başlıyor, her notada çeyrek artıyor.', null, 0.2], ['Kod hazır, dinle. Yükseliyor!', null, 0.5],
    ], i: [['@0:sayacın', 'degistir', 13, '0,', Z1 + ','], ['@1:birden', 'degistir', 13, '1);', P1 + ');'], ['@2:dinle', 'tikla', 'calistir']]},
    's2-dogru': {c: ['Çabuk geldi, yumuşakça gitti, altında da ödülü yazıyor. Tam yerinde!'], i: [['@0', 'kutla', 'oyun']]},
    's2-ayni': {c: ['Süre hâlâ başlıktan sonra geliyor, geç kalıyor. O satırı başlığın üstüne taşı.'], i: [['@0:satırı', 'fare', '6:p.sendTitleDurations'], ['@0:satırı', 'isaret', '6:p.sendTitleDurations(5, 30, 10);']]},
    's2-alt': {c: ['Süre artık yetişiyor. Şimdi alt başlığı ekle, beş elmas yazsın.'], i: YER},
    's2-sure': {c: ['Alt başlık geldi. Ama süre hâlâ başlıktan sonra, onu en üste al.'], i: YER},
    's2-silindi': {c: ['Süre satırı gitmiş, yazı yine uzun uzun duruyor. Onu başlığın üstüne yaz.'], i: YER},
    's2-sayi': {c: ['Süre yetişti, ama sayılar farklı. Beş, otuz ve on olacak.'], i: YER},
    's2-yazi': {c: ['Alt başlık çıktı, yalnız yazısı farklı. İçinde beş elmas yazmalı, beşi rakamla.'], i: YER},
    's2-baslik': {c: ['Büyük yazı kaybolmuş. Alt başlık tek başına görünmez, başlık satırını geri koy.'], i: [['@0:başlık', 'fare', '5:']]},
    's2-ikititle': {c: ['İkinci büyük yazı ilkini sildi. Alttaki küçük yazının kendi emri var, adı görevde.'], i: YER},
    's2-sohbet': {c: ['Bu yazı sohbete gitti. Başlığın altına yazan emrin adı görevde.'], i: YER},
    's2-ipucu': {c: ['Zarfı hatırla. Süreyi yazan satır, başlığı gönderen satırdan yukarıda olmalı.'], i: [['@0:süreyi', 'fare', '6:p.sendTitleDurations'], ['@0:başlığı', 'fare', '5:p.sendTitle']]},
    's2-ipucu2': {c: ['İki satırın yerini değiştir. Araya da alt başlık satırını yaz, içinde beş elmas dursun.'], i: [['@0:iki', 'fare', '5:p.sendTitle'], ['@0:araya', 'fare', '6:p.sendTitleDurations']]},
    's2-goster': {gosteri: true, kod: B2, ortam: {seviye: 2}, c: [
      ['İki satırın yerini değiştiriyorum. Süre üste, başlık alta.', null, 0.2], ['Araya alt başlığı yazıyorum.', null, 0.2], ['Çalıştırıyorum. İkisi birlikte geldi!', null, 0.6],
    ], i: [['@0:yerini', 'degistir', 5, BASLIK, SURE], ['@0:başlık', 'degistir', 6, SURE, BASLIK], ['@1:alt', 'ekle', 5, '    ' + ALT], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:ikisi', 'fare', 'oyun']]},
    's3-dogru': {c: ['İşte bu! Yükseldi, sustu, patladı. Kimse bu ödülü unutmaz.'], i: [['@0', 'kutla', 'oyun']]},
    's3-ayni': {c: [['Başlık notaları beklemeden geldi. Patlatan satırı on sekiz tick sonraya kur.', 'Başlık notaları beklemeden geldi. Patlatan satırı on sekiz tik sonraya kur.']], i: [['@0:patlatan', 'fare', '17:patlat'], ['@0:patlatan', 'isaret', '17:patlat(c);']]},
    's3-parantez': {c: ['Parantez koyunca fonksiyon hemen çalışıyor. Zamanlayıcıya yalnız adını ver.'], i: YER},
    's3-hemen': {c: [['İçi tamamlanıyor, ama ödül hâlâ notaları beklemiyor. Bu satırı on sekiz tick sonraya kur.', 'İçi tamamlanıyor, ama ödül hâlâ notaları beklemiyor. Bu satırı on sekiz tik sonraya kur.']], i: YER},
    's3-erken': {c: ['Ödül biraz erken geldi, notaların üstüne bindi. Gecikmeyi on sekiz yap.'], i: YER},
    's3-elmas': {c: ['Beklemesi tamam! Şimdi fonksiyonun içine beş elması koy.'], i: YER},
    's3-adet': {c: ['Elmas sayısı tutmadı. Eşyayı oluştururken adından sonra beş yaz.'], i: YER},
    's3-ses': {c: ['Elmaslar tam zamanında geldi. Sıra seviye atlama sesinde, adı görevde yazıyor.'], i: YER},
    's3-parca': {c: ['Ses de geldi! Son olarak totem parçacığını ekle, geçen dersteki emir.'], i: YER},
    's3-tur': {c: ['Parçacık emri düz yazı istemez. Türünü geçen dersteki emirle al.'], i: YER},
    's3-disarida': {c: ['Bu satırlar patlatan fonksiyonun dışında kalmış, notalarla birlikte çalışıyor. Onları içeri taşı.'], i: [['@0:içeri', 'fare', '7:p.sendTitle']]},
    's3-nota': {c: ['Notalardan biri eksik ya da fazla. O döngüye dokunma, üç nota çalsın.'], i: YER},
    's3-ipucu': {c: ['Sandığı hatırla. Fonksiyonun adını zamanlayıcıya ver, parantezsiz. Gecikme on sekiz.'], i: [['@0:fonksiyonun', 'fare', '17:patlat'], ['@0:fonksiyonun', 'isaret', '17:patlat(c);']]},
    's3-ipucu2': {c: ['Başlığın altına üç satır gelecek. Eşya ver, ses çal, parçacık çıkar. Hepsini daha önce yazdın.'], i: [['@0:altına', 'fare', '7:p.sendTitle']]},
    's3-goster': {gosteri: true, kod: B3, ortam: {...ALTIN, seviye: 2}, c: [
      ['Hemen çalıştırmak yerine, on sekiz tick sonraya kuruyorum.', 'Hemen çalıştırmak yerine, on sekiz tik sonraya kuruyorum.', 0.2], ['Fonksiyonun içine elması, sesi ve parçacığı yazıyorum.', null, 0.3], ['Kod hazır, dinle. Yükseldi, sustu ve patladı!', null, 0.6],
    ], i: [['@0:yerine', 'degistir', 17, 'patlat(c);', KUR], ['@1:içine', 'ekle', 7, '    ' + ELMAS], ['@1:sesi', 'ekle', 8, '    ' + SEVIYE], ['@1:parçacığı', 'ekle', 9, '    ' + TOTEM], ['@2', 'duzen', 'oyun'], ['@2:dinle', 'tikla', 'calistir'], ['@2:patladı', 'kutla', 'oyun']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-perde', C1(Z1, '1')], ['s1-zaman', C1('0', P1)], ['s1-bir', C1(Z1, 'i * 0.25')], ['s1-oncelik', C1(Z1, '(1 + i) * 0.25')], ['s1-buyuk', C1(Z1, '1 + i')], ['s1-alcalan', C1(Z1, '1 - i * 0.25')], ['s1-yer', C1(P1, Z1)],
      ['s1-dizi', C1(Z1, '1 + i * 0.5')], ['s1-ara', C1('i * 5', P1)], ['s1-sayi', C1(Z1, P1, 3)], ['icerde', COZ1.map((x) => x.replace('c2.getSubject', 'c3.getSubject'))], ['taninmadi', COZ1.map((x) => x.replace('nota(c, i', 'ezgi(c, i'))], ['s1-dogru', COZ1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-alt', C2(SURE, BASLIK)], ['s2-sure', C2(ALT, BASLIK, SURE)], ['s2-silindi', C2(ALT, BASLIK)], ['s2-sayi', C2(SURE.replace('30', '60'), ALT, BASLIK)], ['s2-yazi', C2(SURE, ALT.replace('5 elmas', 'elmaslar'), BASLIK)], ['s2-baslik', C2(SURE, ALT)],
      ['s2-ikititle', C2(SURE, BASLIK, 'p.sendTitle("§b5 elmas");')], ['s2-sohbet', C2(SURE, BASLIK, 'p.send("§b5 elmas");')], ['harf', C2(SURE, ALT.replace('sendSubtitle', 'sendSubTitle'), BASLIK)], ['s2-dogru', COZ2],
    ],
    3: [
      ['s3-ayni', B3], ['s3-parantez', C3('c.scheduleScript(18, patlat(c));', ELMAS, SEVIYE, TOTEM)], ['s3-hemen', C3('patlat(c);', ELMAS, SEVIYE, TOTEM)], ['s3-erken', C3('c.scheduleScript(8, patlat);', ELMAS, SEVIYE, TOTEM)], ['s3-elmas', C3(KUR)], ['s3-adet', C3(KUR, ELMAS.replace(', 5', ''), SEVIYE, TOTEM)],
      ['s3-ses', C3(KUR, ELMAS)], ['s3-parca', C3(KUR, ELMAS, SEVIYE)], ['s3-tur', C3(KUR, ELMAS, SEVIYE, TOTEM.replace('mappet.getParticleType("totem")', '"totem"'))], ['s3-disarida', C3([KUR, 'c.getSubject().giveItem(mappet.createItem("minecraft:diamond", 5));'], SEVIYE, TOTEM)],
      ['s3-nota', COZ3.map((x) => x.replace('i < 3', 'i < 2'))], ['icerde', C3(KUR, ELMAS.replace('mappet', 'mapet'), SEVIYE, TOTEM)], ['s3-dogru', COZ3],
    ],
  },
});
