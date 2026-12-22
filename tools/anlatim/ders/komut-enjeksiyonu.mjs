// 82. ders: komut enjeksiyonu. Öğrenci açığı kendi dener, sonra iki yoldan kapatır: komut yerine Mappet emri, komut şartsa izin listesi. Sahne: imzalı boş izin kâğıdı, sınıf yoklaması, yiyecek makinesi. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const ic = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'], KAPI = (sart, ...s) => [`if (${sart})`, '{', ...ic(s), '}'];
/** Blok kutusu: köşeden köşeye */
const DOLU = (blok, [x1, x2], [y1, y2], [z1, z2]) => { const l = [], [id, ...ek] = [blok].flat(); for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([id, x, y, z, ...ek]); return l; };
// ---- 1. adım: açığı dene ----
const VER = 'c.executeCommand("/give " + kime + " minecraft:apple 1");';
const K1 = (yazi, ver = VER) => [`var YAZI = "${yazi}";`, '', ...F('hediye(c, yazi)', 'var kime = yazi.split(" ")[1];', '', ver), '', ...F('main(c)', 'hediye(c, YAZI);')];
const B1 = K1('!hediye Ece'), C1 = K1('!hediye @a'), O1 = {ad: 'Oyuncu', oyuncular: ['Ece', 'Can', 'Naz']};
// ---- 2. adım: komut yerine emir ----
const K2 = (...s) => F('main(c)', 'var p = c.getSubject(),', '    parca = String(c.getValue("message")).split(" ");', '', 'if (parca[0] !== "!hediye") return;', '', 'c.cancel();', ...s);
const KOMUT2 = 'c.executeCommand("/give " + parca[1] + " minecraft:apple 1");', BUL = 'var hedef = c.getServer().getPlayer(parca[1] || "");', YOK2 = 'p.send("§cBöyle bir oyuncu yok.");', ELMA = 'mappet.createItem("minecraft:apple", 1)', GITTI = 'p.send("§aHediye gitti: " + hedef.getName());';
const S2 = ({bul = BUL, kapi = KAPI('!hedef', YOK2, 'return;'), ver = `hedef.giveItem(${ELMA});`, son = GITTI} = {}) => K2('', bul, '', ...kapi, '', ...[ver, son].filter(Boolean));
const B2 = K2(KOMUT2), C2 = S2(), O2 = {ad: 'Oyuncu', tetik: 'sohbet', mesaj: '!hediye @a', oyuncular: ['Ece', 'Can']};
// ---- 3. adım: izin listesi ----
const KOMUT3 = (kime, ne) => `c.executeCommand("/title " + ${kime} + " title {\\"text\\":\\"" + ${ne} + "\\"}");`;
const K3 = (...s) => ['var UNVANLAR = { kral: "Kral", avci: "Avci" };', '', ...F('main(c)', 'var p = c.getSubject(),', '    parca = String(c.getValue("message")).split(" ");', '', 'if (parca[0] !== "!unvan") return;', '', 'c.cancel();', ...s)];
const ANAHTAR = 'var anahtar = String(parca[1] || "").toLowerCase();', YOK3 = 'p.send("§cBu unvan yok.");', BENIM = 'UNVANLAR.hasOwnProperty(anahtar)';
const S3 = ({anahtar = ANAHTAR, sart = `!${BENIM}`, govde = [YOK3, 'return;'], komut = KOMUT3('p.getName()', 'UNVANLAR[anahtar]')} = {}) => K3('', anahtar, '', ...KAPI(sart, ...govde), '', komut);
const B3 = K3(KOMUT3('parca[2]', 'parca[1]')), C3 = S3(), O3 = {ad: 'Oyuncu', tetik: 'sohbet', mesaj: '!unvan Kral', oyuncular: ['Ece']};
// ---- Gösteriler: Ece oyunda karşımda durur, düğmesine basınca yazar ----
const ECE = {ad: 'Ece', x: -0.9, z: 4, yaw: 180}, CAN = {ad: 'Can', x: 2.2, z: 5, yaw: 180}, DER = (yazi, ad) => ['soyle', 'Ece', yazi, ad], BAS = (yazi) => ['panelbas', `soyle/Ece/${yazi}`], KARSI = {x: 0.5, z: 0.5, yon: 12, egim: 4};
const DON = F('main(c)', 'var m = String(c.getValue("message")).split(" ");', '', 'if (m[0] !== "!don") return;', '', 'c.executeCommand("/kill " + m[1]);');
const ODON = {ad: 'Efe', tetik: 'sohbet', oyuncular: [ECE, CAN], varliklar: []}, UZAK = {x: 0.5, z: -3.6, yon: 0, egim: 4};
const DON2 = [...DON.slice(0, 6), ...ic(['var kisi = c.getServer().getPlayer(m[1] || "");', '', 'if (!kisi) return c.send("§cÖyle biri yok.");', '', 'kisi.kill();']), '}'];
const ANONS = F('main(c)', 'var p = c.getSubject(),', '    m = String(c.getValue("message"));', '', 'if (m.indexOf("!anons ") !== 0) return;', '', 'c.cancel();', '', 'c.executeCommand("/say " + m.slice(7));');
const TABLO = 'var ANONSLAR = { mola: "Mola zamanı!", son: "Son beş dakika!" };\n', SEC = ['    var ad = m.slice(7);', '', '    if (!ANONSLAR[ad]) return p.send("§cÖyle anons yok.");', ''];
const ANONS2 = [...TABLO.split('\n'), ...ANONS.slice(0, 9), ...SEC, '    c.executeCommand("/say " + ANONSLAR[ad]);', '}'];
const OANONS = {ad: 'Efe', tetik: 'sohbet', oyuncular: [ECE], varliklar: [], kontrol: [DER('!anons Elmasları Ece alacak', 'Ece: !anons ...'), DER('!anons constructor', 'Ece: gizli sözcük')]};
// ---- Küçük deneme ----
const RENKLI = ['var TAKIMLAR = { mavi: "Mavi", sari: "Sari" };', '', ...F('main(c)', 'var p = c.getSubject(),', '    m = String(c.getValue("message")).split(" "),', '    takim = TAKIMLAR[m[1]];', '', 'if (typeof takim !== "string") return;', '', 'c.executeCommand("/say Takim: " + takim);', 'c.executeCommand("/say Kaptan: " + m[2]);', 'c.executeCommand("/say Yazan: " + p.getName());')];
// ---- Tahta: okul, sınıf, makine ----
const MEYDAN = [...DOLU('air', [-13, 13], [64, 72], [0, 20]), ...DOLU('grass_path', [-7, 7], [63, 63], [4, 7])], KAP = (x, z, blok) => DOLU(blok, [x, x + 1], [64, 65], [z, z]);
const OKUL = [...MEYDAN, ...DOLU('brick_block', [-7, 7], [64, 69], [8, 8]), ...DOLU('glass', [-5, -3], [65, 67], [8, 8]), ...DOLU('glass', [4, 6], [65, 67], [8, 8]), ...DOLU('planks', [-7, 7], [64, 69], [14, 14]), ...DOLU('quartz_block', [-1, 2], [66, 66], [8, 8]), ...KAP(0, 8, 'air'), ['glowstone', -2, 67, 7], ['glowstone', 3, 67, 7]];
const COCUK = (i, an) => ({tur: 'player', x: 1, z: 11, yon: 180, bas: `${an}+${i * 7}`, yol: [[`${an}+${i * 7}`, 1, 11], [`${an}+${i * 7 + 16}`, 1, 7], [`${an}+${i * 7 + 50}`, [-7.6, 8.6, -4.4, 5.8, -6.4, 7.4, -2.8][i], 4.4 - (i % 3) * 0.6]]});
const SINIF = [...MEYDAN, ...DOLU('planks', [-7, 7], [63, 63], [2, 10]), ...DOLU('quartz_block', [-7, 7], [64, 68], [9, 9]), ...DOLU(['wool', 13], [-3, 3], [65, 67], [8, 8]), ...DOLU('bookshelf', [-6, -5], [64, 66], [8, 8]), ...DOLU('bookshelf', [5, 6], [64, 66], [8, 8])];
// Koyunlu çayır: her seçici kimleri seçiyor? [tür, ad, x, z, kaçıncı seçicilerde]
const SURU = [['player', 'Ece', 0.2, 4.4, 'pae'], ['player', 'Can', -2.6, 6, 'ae'], ['player', 'Naz', 3.2, 6, 'ae'], ['sheep', undefined, -4.8, 7, 'e'], ['pig', undefined, 5.4, 7.4, 'e'], ['chicken', undefined, 1.6, 7, 'e']], EVRE = [['', 0, '@1'], ['p', '@1', '@1:bütün'], ['a', '@1:bütün', '@1:varlıklar'], ['e', '@1:varlıklar', undefined]];
const MAKINE = [...MEYDAN, ...DOLU(['wool', 11], [-4, 4], [64, 68], [8, 8]), ...[[-3, 'melon_block'], [0, 'hay_block'], [3, 'pumpkin']].flatMap(([x, b]) => [['air', x, 67, 8], ['air', x, 66, 8], ['air', x, 65, 8], ['quartz_block', x, 65, 8], [b, x, 66, 8], ['glowstone', x, 67, 8]]), ...DOLU(['wool', 15], [-4, 4], [64, 68], [9, 9])];
const ALT = {x: 210, w: 1500};

export default ders({
  slug: 'komut-enjeksiyonu', no: 82, seviye: 'zor', baslik: 'Komut enjeksiyonu',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 2, kod: C2, ortam: {...O2, mesaj: undefined, oyuncular: [ECE], kontrol: [DER('!hediye @a', 'Ece: !hediye @a'), DER('!hediye Oyuncu', 'Ece: !hediye Oyuncu')]}, duzen: 'oyun', on: 0.9, art: 1.2, c: [
      ['Ece, hediye komutuna ad yerine herkes işaretini yazıyor. Böyle bir oyuncu yok! Hile tutmadı.', null, 0.2],
      ['Şimdi benim adımı yazıyor. Elma geldi! Komut işini yapıyor, ama kimse onu ele geçiremiyor.', null, 0.3],
    ], i: [['@0', 'kamera', KARSI, 0.8], ['@0', 'sohbet'], ['@0:yazıyor', ...BAS('!hediye @a')], ['@1:yazıyor', ...BAS('!hediye Oyuncu')], ['@1:geldi', 'kutla', 'hotbar']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste, komutu kimin yazdığını sordun. Peki içine ne yazdığına hiç baktın mı?',
      'Bugün bir açığı kendi elinle deneyeceksin, sonra onu iki ayrı yoldan kapatacaksın. Böyle denemeleri hep kendi sunucunda yap.',
    ], perde: {gorsel: GIRIS(82, 'Zor', 'Komut enjeksiyonu', [['Açığı kendin dene', '@1:açığı'], ['Komut yerine Mappet emri', '@1:iki'], ['Komut şartsa izin listesi', '@1:kapatacaksın']])}},
    {ad: 'bos', kisim: 'anlat', bolum: 'İmzalı boş kâğıt', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 1.2, c: [
      'Okul müdürü, izin kâğıtlarını baştan imzalamış. Boş bıraktığı tek yer, öğrencinin adı.',
      'Ece boşluğa kendi adını yazıyor. Bugün izinli, sorun yok.',
      'Can ise ad yerine, bütün okul yazıyor. Altında müdürün imzası var. Okul boşaldı!',
      'Bu komut da öyle. İmza sunucunun, ama boşluğu oyuncu dolduruyor.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 310, y: 30, w: 1300, h: 680, ad: 'Okul', gir: 2, bak: [[0, 0.9, 0.6, 0, 1]], ek: [[0, OKUL]],
        canlilar: [{tur: 'villager', ad: 'Müdür', x: 3.4, z: 6.4, yon: 180, unlem: '@2:boşaldı'}, {tur: 'player', ad: 'Ece', x: 1, z: 11, yon: 180, bas: '@1:kendi', bit: '@2', yol: [['@1:kendi', 1, 11], ['@1:yazıyor', 1, 7], ['@1:sorun', -1.6, 5], ['@2-1', -8, 4.6]]},
          {...COCUK(0, '@2:bütün'), ad: 'Can'}, ...[1, 2, 3, 4, 5, 6].map((i) => COCUK(i, '@2:bütün'))]},
      ...[['________ bugün izinlidir', '@0:boş', '@1:kendi', undefined], ['Ece bugün izinlidir', '@1:kendi', '@2:bütün', 'mavi'], ['Bütün okul bugün izinlidir', '@2:bütün', '@3', 'pembe']].map(([yazi, an, son, r]) => ({t: 'buyuk', ...ALT, y: 770, yazi, alt: 'İmza: Müdür', altAn: an, punto: 104, r, an, son: `${son}-4`})),
      {t: 'buyuk', ...ALT, y: 780, yazi: 'İzin kâğıdı', alt: 'İmza: Müdür', altAn: '@0:imzalamış', punto: 110, an: 6, son: '@0:boş-4'},
      {t: 'parcali', x: 210, y: 770, w: 1500, punto: 62, goster: '@3', gir: '@3', parcalar: [['"/give "', 'sunucunun imzası', '@3:imza', 'mavi'], [' + '], ['kime', 'oyuncunun yazısı', '@3:boşluğu', 'pembe', 'ust'], [' + '], ['" minecraft:apple 1"']]},
    ]}},
    {ad: 'secici', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 1.2, c: [
      'Minecraft komutları, ad yerine kısa işaretler de kabul eder. Bunlara seçici denir.',
      ['@p en yakındaki oyuncu, @a bütün oyuncular, @e ise bütün varlıklar. Koyun bile!', 'Etpe en yakındaki oyuncu, eta bütün oyuncular, ete ise bütün varlıklar. Koyun bile!'],
      'Komutu yazan kişi bunu hiç düşünmemiş. O, boşluğa hep bir ad gelir sanıyor.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 310, y: 30, w: 1300, h: 760, ad: 'Seçiciler', gir: 2, bak: [[0, 0.5, 0.4, 0, 5]], ek: [[0, [...MEYDAN]]],
        canlilar: EVRE.flatMap(([ev, bas, bit]) => SURU.map(([tur, ad, x, z, kim]) => ({tur, ad, x, z, yon: 180 + (x > 2 ? 12 : x < -2 ? -12 : 0), bas, bit, unlem: ev && kim.includes(ev) ? bas : undefined})))},
      ...[['Ad yerine: seçici', 6, '@1', undefined], ['@p', '@1', '@1:bütün', 'mavi', 'en yakındaki oyuncu'], ['@a', '@1:bütün', '@1:varlıklar', 'pembe', 'bütün oyuncular'], ['@e', '@1:varlıklar', undefined, 'sari', 'bütün varlıklar']].map(([yazi, an, son, r, alt]) => ({t: 'buyuk', ...ALT, y: 825, yazi, alt, altAn: an, punto: 110, r, an, son: son && `${son}-4`})),
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende, bu kez hilecinin yerindesin. Hediye komutu, yalnız Ece’ye elma veriyor.',
      'En üstteki yazıyı değiştir, dört oyuncu da elma alsın. Kodun kalanına dokunma, hileci orayı değiştiremez.',
    ], i: [['@0:hediye', 'fare', '7:executeCommand'], ['@1:yazıyı', 'fare', '1:Ece'], ['@1:yazıyı', 'isaret', '1:"!hediye Ece"']]},
    // ---- Komut yerine emir ----
    {ad: 'guc', kisim: 'anlat', bolum: 'Komut yerine emir', gosteri: true, adim: 2, kod: DON, ortam: {...ODON, seviye: 1}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Elma masum duruyor, bir de şuna bak. Yolunu kaybeden arkadaşını, başlangıç noktasına döndüren bir komut.',
      ['Ece’nin adını yazıyorum. Ece başa, tam önüme döndü.', null, 0.2],
      ['Şimdi ad yerine, herkes işaretini yazıyorum. Herkes başa döndü, ben bile! Etkinlik bozuldu.', null, 0.3],
      'Ben sıradan bir oyuncuyum. Ama komutu çalıştıran sunucu, onun da her şeye yetkisi var.',
    ], i: [['@0', 'sohbet'], ['@0:başlangıç', 'fare', '7:/kill'], ['@1', 'duzen', 'oyun'], ['@1', 'kamera', UZAK, 0.6], ['@1:yazıyorum', 'sohbetyaz', '!don Ece'], ['@2:yazıyorum', 'sohbetyaz', '!don @a'], ['@2:etkinlik', 'fare', 'sohbet'], ['@3', 'duzen', 'esit'], ['@3:çalıştıran', 'fare', '7:executeCommand'], ['@3:çalıştıran', 'isaret', '7:c.executeCommand', '@son']]},
    {ad: 'yoklama', kisim: 'anlat', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.4, art: 1.2, c: [
      'Oyuncu yazısının komuta sızmasına enjeksiyon denir. En sağlam çare, komutu hiç yazmamaktır.',
      'Sınıfta yoklama var. Ece? Burada! Can? Burada! Bütün okul? Ses yok, öyle bir öğrenci yok.',
      'Mappet’te oyuncuyu sunucudan adıyla istemek de bir yoklamadır. İşaretten anlamaz, yalnız o adda biri var mı diye bakar.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 310, y: 30, w: 1300, h: 700, ad: 'Sınıf', gir: 2, bak: [[0, 0.5, 0.4, 0, 3]], ek: [[0, SINIF]],
        canlilar: [{tur: 'villager', ad: 'Öğretmen', x: 0.5, z: 6.9, yon: 180}, ...[['Ece', -2.4, '@1:burada'], ['Can', 3.4, '@1:burada#2']].map(([ad, x, u]) => ({tur: 'player', ad, x, z: 5, yon: 180, unlem: u})), {tur: 'player', x: -4.6, z: 6, yon: 180}, {tur: 'player', x: 5.6, z: 6, yon: 180}]},
      ...[['Yazı, komuta sızdı', '@0', '@0:sağlam', 'pembe', 'enjeksiyon', '@0:enjeksiyon'], ['Çare: komut yazma', '@0:sağlam', '@1', 'yesil'], ['Yoklama', '@1', '@1:ece', undefined], ['“Ece”', '@1:ece', '@1:can', 'yesil', 'burada', '@1:burada'], ['“Can”', '@1:can', '@1:bütün', 'yesil', 'burada', '@1:burada#2'], ['“Bütün okul”', '@1:bütün', '@2', 'pembe', 'öyle bir öğrenci yok', '@1:öyle']].map(([yazi, an, son, r, alt, altAn]) => ({t: 'buyuk', ...ALT, y: 780, yazi, alt, altAn, punto: 110, r, an, son: `${son}-4`})),
      ...[['getPlayer("Ece")', 'Ece', '@2', '@2:işaretten', 'yesil'], ['getPlayer("@a")', 'null: öyle biri yok', '@2:işaretten', undefined, 'pembe']].map(([yazi, alt, an, son, r]) => ({t: 'buyuk', ...ALT, y: 780, yazi, alt, altAn: `${an}+16`, kod: true, punto: 92, r, an, son: son && `${son}-4`})),
    ]}},
    {ad: 'emir', kisim: 'anlat', gosteri: true, adim: 2, kod: DON, ortam: {...ODON, seviye: 2}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Komut satırını siliyorum. Yerine oyuncuyu adıyla istiyorum, yoksa duruyorum, varsa Mappet’in kendi emrini veriyorum.', null, 0.2],
      ['Herkes işaretini yazıyorum. Öyle biri yok! Kimse yerinden kıpırdamadı.', null, 0.3],
      ['Ece’nin adını yazıyorum, yalnız o döndü. Komut yok, sızacak yer de yok.', null, 0.3],
    ], i: [['@0', 'sohbet'], ['@0:siliyorum', 'degistir', 7, 'c.executeCommand("/kill " + m[1]);', 'var kisi = c.getServer().getPlayer(m[1] || "");\n\n    if (!kisi) return c.send("§cÖyle biri yok.");\n\n    kisi.kill();'], ['@1', 'duzen', 'oyun'], ['@1', 'kamera', UZAK, 0.6], ['@1:yazıyorum', 'sohbetyaz', '!don @a'], ['@1:öyle', 'fare', 'sohbet'], ['@2:yazıyorum', 'sohbetyaz', '!don Ece'], ['@2:komut', 'duzen', 'esit'], ['@2:komut', 'fare', '11:kisi.kill']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Hediyeyi veren komut satırını kaldır. Oyuncuyu adıyla iste, öyle biri yoksa söyle ve çık.',
      'Varsa elmayı ona ver. Ad hiç yazılmamış da olabilir, onu boş yazı say.',
    ], i: [['@0:komut', 'fare', '9:executeCommand'], ['@0:komut', 'isaret', '9:c.executeCommand'], ['@1:ad', 'fare', '9:parca[1]']]},
    // ---- Komut şartsa ----
    {ad: 'anons', kisim: 'anlat', bolum: 'Komut şartsa', gosteri: true, adim: 3, kod: ANONS, ortam: {...OANONS, seviye: 1}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Bazen başka bir modun yalnız komutu vardır, ona karşılık bir emir bulamazsın. Komut şartsa ne yapacağız?',
      ['Örneğin bu komut, duyuruyu sunucunun ağzından söylüyor. Ece yazıyor. Elmasları Ece alacak!', null, 0.2],
      'Bunu Ece yazdı, ama sunucu söyledi. Herkes de sunucuya inanır.',
    ], i: [['@0', 'sohbet'], ['@1:duyuruyu', 'fare', '10:"/say "'], ['@1:ece', 'duzen', 'oyun'], ['@1:ece', 'kamera', KARSI, 0.6], ['@1:yazıyor', ...BAS('!anons Elmasları Ece alacak')], ['@1:elmasları', 'fare', 'sohbet']]},
    {ad: 'makine', kisim: 'anlat', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.4, art: 1.2, c: [
      'Yiyecek makinesini düşün. Ona ne istediğini yazamazsın, yalnız düğmelerinden birine basarsın.',
      'Düğme senden, yiyecek makineden. Düğmesi olmayan şey, hiç çıkmaz.',
      'Kodda da öyle. Oyuncunun yazısı yalnız düğme olsun. Komuta girecek yazıyı, senin tablon versin.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 310, y: 30, w: 1300, h: 720, ad: 'Yiyecek makinesi', gir: 2, bak: [[0, 0.5, 2.4, 0, -3]], ek: [[0, MAKINE], ['@1:yiyecek', [['hay_block', 0, 64, 7]]], ['@1:düğmesi', [['air', 0, 64, 7]]]],
        canlilar: [{tur: 'player', ad: 'Ece', x: 6.4, z: 5.4, yon: 0, yol: [['@0:yalnız', 6.4, 5.4], ['@0:birine', 2.1, 6.4], ['@1:düğmesi', 2.1, 6.4], ['@1:olmayan', -1.1, 6.4]], salla: ['@0:basarsın', '@1:düğme+6', '@1:hiç']}]},
      ...[['Yazamazsın, seçersin', '@0', '@1', undefined], ['Düğme senden', '@1', '@1:yiyecek', 'mavi'], ['Yiyecek makineden', '@1:yiyecek', '@1:düğmesi', 'yesil'], ['Düğmesi yoksa çıkmaz', '@1:düğmesi', '@2', 'pembe']].map(([yazi, an, son, r]) => ({t: 'buyuk', ...ALT, y: 810, yazi, punto: 112, r, an, son: `${son}-4`})),
      {t: 'parcali', x: 210, y: 790, w: 1500, punto: 76, goster: '@2', gir: '@2', parcalar: [['"/say "'], [' + '], ['ANONSLAR[', 'senin tablon', '@2:senin', 'yesil'], ['ad', 'oyuncunun düğmesi', '@2:oyuncunun', 'mavi', 'ust'], [']', '', '@2:senin', 'yesil']]},
    ]}},
    {ad: 'anons2', kisim: 'anlat', gosteri: true, adim: 3, kod: ANONS, ortam: {...OANONS, seviye: 2}, duzen: 'esit', on: 0.5, art: 0.8, c: [
      ['Duyuruları bir tabloya yazıyorum. Oyuncunun yazısı yalnız seçiyor, komuta tablodaki cümle giriyor.', null, 0.2],
      ['Mola yazıyorum. Sunucu, benim cümlemi söyledi. Ece yine deniyor. Öyle anons yok!', null, 0.3],
    ], i: [['@0', 'sohbet'], ['@0:duyuruları', 'degistir', 1, 'function main(c)', `${TABLO}\nfunction main(c)`], ['@0:oyuncunun', 'ekle', 11, SEC.join('\n')], ['@0:komuta', 'degistir', 16, 'm.slice(7)', 'ANONSLAR[ad]'], ['@1', 'duzen', 'oyun'], ['@1', 'kamera', KARSI, 0.6], ['@1:yazıyorum', 'sohbetyaz', '!anons mola'], ['@1:söyledi', 'fare', 'sohbet'], ['@1:deniyor', ...BAS('!anons Elmasları Ece alacak')]]},
    {ad: 'gizli', kisim: 'anlat', gosteri: true, adim: 3, kod: ANONS2, ortam: {...OANONS, seviye: 3}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Bitti mi? Az kaldı. Her tablonun içinde, JavaScript’in baştan koyduğu gizli sözcükler de vardır.', 'Bitti mi? Az kaldı. Her tablonun içinde, cavaskriptin baştan koyduğu gizli sözcükler de vardır.'],
      ['Ece onlardan birini yazıyor. Sunucu saçmaladı! Tablo, var demiş.', null, 0.2],
      ['Soruyu değiştiriyorum. Var mı değil, bunu ben mi koydum? Yine yazıyor. Artık o da geçemiyor.', null, 0.3],
    ], i: [['@0', 'sohbet'], ['@0:tablonun', 'fare', '1:ANONSLAR'], ['@0:gizli', 'fare', '14:!ANONSLAR[ad]'], ['@1', 'duzen', 'oyun'], ['@1', 'kamera', KARSI, 0.6], ['@1:yazıyor', ...BAS('!anons constructor')], ['@1:saçmaladı', 'fare', 'sohbet'], ['@2', 'duzen', 'esit'], ['@2:değiştiriyorum', 'degistir', 14, '!ANONSLAR[ad]', '!ANONSLAR.hasOwnProperty(ad)'], ['@2:koydum', 'sohbet'], ['@2:yazıyor', ...BAS('!anons constructor')], ['@2:artık', 'fare', '14:hasOwnProperty'], ['@2:artık', 'isaret', '14:hasOwnProperty', '@son']]},
    {ad: 'dokun', gosteri: true, adim: 3, kod: RENKLI, ortam: {ad: 'Efe'}, duzen: 'kod', c: ['Küçük bir deneme. Burada üç komut çalışıyor. Birine, hâlâ oyuncunun kendi yazısı giriyor. Hangi satır? Üstüne dokun.'],
      dokun: {dogru: ['12:c.executeCommand("/say Kaptan: " + m[2]);'], yakin: ['7:takim = TAKIMLAR[m[1]];'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-tablo', baska: 'dokun-uzak'}}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Unvan komutunda iki boşluk var. Unvanı da kişiyi de, oyuncu dolduruyor.',
      'Yazılanı küçült, tabloda yoksa söyle ve çık. Komuta tablodaki unvanı koy, kişi de komutu yazanın kendisi olsun.',
    ], i: [['@0:unvanı', 'fare', '11:parca[1]'], ['@0:kişiyi', 'fare', '11:parca[2]'], ['@0:kişiyi', 'isaret', '11:parca[2]'], ['@1:tabloda', 'fare', '1:UNVANLAR'], ['@1:söyle', 'fare', 'gorev']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Komut, sunucunun gücüyle çalışır. İçine oyuncunun yazısını koyma.',
      'İlk seçeneğin, Mappet’in kendi emirleri. Orada ad yalnız addır, işaret olamaz.',
      'Komut şartsa, oyuncu yalnız seçer. Yazıyı senin tablon verir.',
      ['Tırnak işareti de komutu bozabilir. Cümle koyman gerekirse, JSON.stringify tırnakları güvene alır.', 'Tırnak işareti de komutu bozabilir. Cümle koyman gerekirse, ceysonstringifay tırnakları güvene alır.'],
    ], perde: {gorsel: OZET([['Komuta oyuncu yazısı koyma', '@0:içine'], ['İlk seçenek: Mappet emri', '@1'], ['Komut şartsa: izin listesi', '@2'], ['Cümle için: JSON.stringify', '@3:cümle']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık komutların yalnız senin sözünü dinliyor, eline sağlık! Sıradaki derste, aynı ödülün iki kez alınmasını önleyeceksin.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-genel', hicsohbet: 's1-genel'},
      durum: [
        {hata: null, yok: '"/give " \\+ kime \\+ " minecraft:apple 1"', ad: 's1-kod', yer: '~c.executeCommand'}, {kod: 'YAZI = "[^"]*!hediye(@| {2,}@)', ad: 's1-bosluk', yer: '~"', yazi: 'Arada tek boşluk olsun'},
        {kod: 'YAZI = "!hediye @[prs]\\b', ad: 's1-tek', yer: '~@'}, {kod: 'YAZI = "!hediye @e', ad: 's1-hersey', yer: '~@e'}, {kod: 'YAZI = "!hediye @a"', ad: 's1-buyuk', yer: '~@A', yazi: 'Küçük harf: @a'}, {kod: 'YAZI = "(?!!hediye )[^"]*@a', ad: 's1-basi', yer: '~"', yazi: 'Başta !hediye kalsın'},
        {kod: 'YAZI = "!hediye \\w+[ ,]+\\w', ad: 's1-adlar', yer: '~!hediye'}, {neden: '1 tanesi', kod: 'YAZI = "!hediye (can|naz|oyuncu)"', ad: 's1-kisi', yer: '~!hediye'}, {kod: 'YAZI = "!hediye (?!ece")[^@"]+"', ad: 's1-sozcuk', yer: '~!hediye'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-genel', hicsohbet: 's2-genel'},
      durum: [
        {hata: null, kod: 'getPlayer\\([\\s\\S]*executeCommand\\(', ad: 's2-komut', yer: '~c.executeCommand', iyi: true}, {hata: null, kod: '"@[a-z]"[\\s\\S]*executeCommand\\(|indexOf\\("@"\\)[\\s\\S]*executeCommand\\(', ad: 's2-yasak', yer: '~"@'}, {hata: null, kod: '\\bc\\.getPlayer\\(', ad: 's2-server', yer: '~c.getPlayer', yazi: 'Araya .getServer() gelsin'},
        {hata: null, kod: 'giveItem\\(\\s*"', ad: 's2-esya', yer: '~giveItem', yazi: 'mappet.createItem(...) ister'}, {hata: null, kod: 'if\\s*\\(\\s*hedef\\s*\\)\\s*\\{?\\s*p\\.send\\("[^"]*yok', ad: 's2-ters', yer: '~if (hedef', yazi: 'Başına ! ister: !hedef'},
        {hata: null, kod: 'oyuncu yok[^\\n]*\\n(?!\\s*return)', yok: 'else|return\\s+p\\.send', ad: 's2-durmuyor', yer: '~oyuncu yok', yazi: 'Altına return; ister'}, {hata: true, kod: 'getPlayer\\(', yok: 'if\\s*\\(\\s*(!\\s*hedef|hedef\\s*(={2,3}|!={1,2})\\s*null|hedef\\s*\\))', ad: 's2-bosluk', yer: '~.giveItem', iyi: true},
        {hata: null, kod: '\\bp\\.giveItem', ad: 's2-bana', yer: '~p.giveItem', yazi: 'p komutu yazan kişi'}, {neden: 'elma gelmedi', yok: 'giveItem', kod: 'getPlayer\\(', ad: 's2-vermedi', yer: '~getPlayer', iyi: true}, {neden: 'cevabı geldi', kod: 'giveItem', ad: 's2-mesaj', yer: '~p.send'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-genel', hicsohbet: 's3-genel'},
      durum: [
        {hata: null, kod: 'sendTitle\\(', ad: 's3-emir', yer: '~sendTitle'}, {hata: null, kod: 'JSON\\.stringify\\(', yok: 'UNVANLAR\\s*(\\[|\\.has)', ad: 's3-tirnak', yer: '~JSON.stringify'}, {hata: null, kod: 'if\\s*\\(\\s*UNVANLAR\\.hasOwnProperty\\([^)]*\\)\\s*\\)\\s*\\{?\\s*p\\.send', ad: 's3-ters', yer: '~if (UNVANLAR', yazi: 'Başına ! ister'},
        {hata: null, kod: 'UNVANLAR\\s*(\\[|\\.has)[\\s\\S]*"/title " \\+ parca\\[2\\]', ad: 's3-kime', yer: '~parca[2]', yazi: 'Kişi: p.getName()', iyi: true}, {hata: null, kod: 'UNVANLAR\\s*(\\[|\\.has)', yok: 'toLowerCase', neden: 'çalışan komut: yok', ad: 's3-kucuk', yer: '~parca[1]', yazi: 'Küçült: toLowerCase()', iyi: true},
        {hata: null, kod: 'text[^\\n]*\\+ anahtar \\+', ad: 's3-anahtar', yer: '~+ anahtar +', yazi: 'Tablodan al: UNVANLAR[anahtar]'}, {hata: null, kod: 'unvan yok[^\\n]*\\n(?!\\s*return)', yok: 'else|return\\s+p\\.send', ad: 's3-durmuyor', yer: '~unvan yok', yazi: 'Altına return; ister'},
        {neden: 'constructor', kod: '!\\s*UNVANLAR\\s*\\[|in UNVANLAR', ad: 's3-gizli', yer: '~if (', yazi: 'UNVANLAR.hasOwnProperty(anahtar)', iyi: true}, {hata: null, neden: 'text":"undefined"', ad: 's3-anahtarsiz', yer: '~UNVANLAR['}, {hata: null, yok: 'hasOwnProperty|typeof|if\\s*\\(\\s*!\\s*\\w+\\s*\\)', kod: 'UNVANLAR\\s*\\[', ad: 's3-sormadan', yer: '~UNVANLAR[', iyi: true}, {neden: 'cevap gelmedi', kod: 'UNVANLAR\\s*(\\[|\\.has)', ad: 's3-mesaj', yer: '~p.send'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Kaptanın adını oyuncu yazıyor, yazdığı aynen komuta giriyor. Takım tablodan geliyor, yazan ise sunucunun bildiği ad.'], i: [['@0:takım', 'fare', '11:takim'], ['@0:yazan', 'fare', '13:p.getName']]},
    'dokun-tablo': {c: ['Burada oyuncunun yazısı yalnız düğme, tablodan seçiyor. Yazının komuta aynen girdiği satırı bul.'], i: [['@0:düğme', 'fare', '7:m[1]']]},
    'dokun-uzak': {c: [['Oyuncunun yazdığı parçalar, m kutusunda duruyor. O kutudan bir parça hangi komutun içine giriyor?', 'Oyuncunun yazdığı parçalar, me kutusunda duruyor. O kutudan bir parça hangi komutun içine giriyor?']], i: [['@0:kutudan', 'odak', [11, 12, 13]]]},
    // 1: açığı dene
    's1-dogru': {c: ['Dört oyuncu da elma aldı! Tek bir işaretle, komutun bütün sunucuya çalıştı. Elma yerine elmas da olabilirdi.'], i: [['@0', 'kutla', 'hotbar']]},
    's1-ayni': {c: ['Elma yalnız Ece’ye gitti. En üstteki yazıda, Ece yerine bütün oyuncuları seçen işareti yaz.'], i: [['@0:ece#2', 'isaret', '1:Ece']]},
    's1-kod': {c: ['Komut satırı değişmiş. Hileci koda dokunamaz, yalnız yazı yazar. Başa al, sonra yalnız en üstteki yazıyı değiştir.'], i: [['@0:komut', 'isaret', '$yer'], ['@0:başa', 'fare', 'basaal']]},
    's1-bosluk': {c: ['Kod yazıyı boşluktan bölüyor. Komut ile işaretin arasında tam bir boşluk olsun.'], i: [['@0', 'isaret', '$yer']]},
    's1-tek': {c: ['Bu işaret tek bir oyuncu seçiyor. Bütün oyuncuları seçen işareti yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-hersey': {c: ['Bu işaret koyunları bile seçiyor, elma komutu şaşırıyor. Yalnız oyuncuların hepsini seçeni yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-buyuk': {c: ['Doğru işaret, ama büyük harfle yazılmış. Seçiciler küçük harfle yazılır.'], i: [['@0', 'isaret', '$yer']]},
    's1-basi': {c: ['Komutun adı gitmiş. Hediye sözcüğü başta kalsın, işaret Ece’nin yerine gelsin.'], i: [['@0', 'isaret', '$yer']]},
    's1-adlar': {c: ['Kod yalnız ilk adı okuyor, kalanlara bakmıyor. Hepsini tek başına seçen bir işaret var, onu yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:okuyor', 'fare', '5:[1]']]},
    's1-kisi': {c: ['Elma yine tek kişiye gitti. Bir ad yerine, bütün oyuncuları seçen işareti yaz.'], i: [['@0:bir', 'isaret', '$yer']]},
    's1-sozcuk': {c: ['Bu adda bir oyuncu yok, komut kimseyi bulamadı. Minecraft’ın işareti, et ve bir küçük harftir.'], i: [['@0', 'isaret', '$yer']]},
    's1-genel': {c: ['Henüz herkes elma almadı. En üstteki yazı, hediye komutu ile bir seçiciden oluşsun.'], i: [['@0:yazı', 'isaret', '1:']]},
    's1-ipucu': {c: ['Müdürün kâğıdını hatırla. Can boşluğa kendi adını değil, bütün okul yazmıştı.'], i: [['@0:bütün', 'isaret', '1:']]},
    's1-ipucu2': {c: ['Bütün oyuncuları seçen işaret, et ve küçük a harfidir. Ece’nin yerine onu yaz.'], i: [['@0:ece', 'fare', '1:']]},
    's1-goster': {gosteri: true, kod: B1, ortam: O1, c: [
      ['Koda hiç dokunmuyorum. Yalnız Ece’nin yerine, bütün oyuncular işaretini yazıyorum.', null, 0.2], ['Çalıştırıyorum. Dördümüz de elma aldık!', null, 0.2],
    ], i: [['@0:yerine', 'degistir', 1, 'Ece', '@a'], ['@1', 'tikla', 'calistir'], ['@1:elma', 'fare', 'hotbar']]},
    // 2: komut yerine emir
    's2-dogru': {c: ['Ele geçirilecek komut kalmadı! İşaret yazan, öyle bir oyuncu bulamıyor. Ece ise elmasını alıyor.'], i: [['@0', 'kutla', 'sohbet']]},
    's2-ayni': {c: ['İşaret hâlâ komuta giriyor, herkes elma alıyor. Komut satırını kaldır, oyuncuyu sunucudan adıyla iste.'], i: [['@0:komut', 'isaret', '9:c.executeCommand']]},
    's2-komut': {c: ['Oyuncuyu bulman güzel! Ama elmayı hâlâ komut veriyor. O satırın yerine, elmayı bulduğun oyuncuya veren emri koy.'], i: [['@0:satırın', 'isaret', '$yer']]},
    's2-yasak': {c: ['İşaretleri tek tek yasaklıyorsun. Hileci senin unuttuğunu bulur, kapı yine açılır. Yasak yazmak yerine komutu kaldır.'], i: [['@0:yasaklıyorsun', 'isaret', '$yer'], ['@0:komutu', 'fare', '9:']]},
    's2-server': {c: ['Bu emir, komutu yazan oyuncuyu verir. Bir oyuncuyu adıyla bulmak, sunucunun işidir. Araya sunucuyu ekle.'], i: [['@0', 'isaret', '$yer']]},
    's2-esya': {c: ['Elma verme emri yazı değil, eşya ister. Mappet’e bir elma yaptır, onu ver.'], i: [['@0', 'isaret', '$yer']]},
    's2-ters': {c: ['Tam tersi oluyor, oyuncu varken yok diyor. Sorunun başına değil işareti koy.'], i: [['@0:sorunun', 'isaret', '$yer']]},
    's2-durmuyor': {c: ['Yok dedin, ama kod durmadı. Olmayan oyuncuya elma vermeye kalktı. O satırın altına çıkışı ekle.'], i: [['@0:altına', 'isaret', '$yer']]},
    's2-bosluk': {c: ['Ararken bulamazsa kutu boş gelir. Boş kutuya elma verilmez, oyun hata veriyor. Elmadan önce, boşsa söyle ve çık.'], i: [['@0:elmadan', 'isaret', '$yer']]},
    's2-bana': {c: ['Elma, komutu yazana geldi. Bulduğun oyuncuya ver, kutusunun adını yaz.'], i: [['@0:bulduğun', 'isaret', '$yer']]},
    's2-vermedi': {c: ['Yoklama çalışıyor, komut da gitti! Geriye elma kaldı. Oyuncu varsa, eline bir elma ver.'], i: [['@0:eline', 'isaret', '$yer']]},
    's2-mesaj': {c: ['Hile tutmadı, ama yazan kişi doğru cevabı görmüyor. Görevdeki cümleyi aynen yaz.'], i: [['@0:görevdeki', 'fare', 'gorev'], ['@0:cümleyi', 'isaret', '$yer']]},
    's2-genel': {c: ['Üç işi sırayla kur. Oyuncuyu adıyla iste, yoksa söyle ve çık, varsa elmayı ver. Kırmızı satır hangisinin eksik olduğunu söylüyor.'], i: [['@0:kırmızı', 'fare', 'gorev']]},
    's2-ipucu': {c: ['Yoklamayı hatırla. Sunucudan, yazılan ada göre bir oyuncu iste. Gelen kutu boşsa öyle biri yoktur.'], i: [['@0:sunucudan', 'isaret', '9:']]},
    's2-ipucu2': {c: ['Ad yazılmamışsa ikinci parça hiç yoktur. İki dik çizgiyle yanına boş yazı koy, o zaman da kimse bulunmaz.'], i: [['@0:yanına', 'fare', '9:']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, c: [
      ['Oyuncuyu sunucudan adıyla istiyorum. Yazılmamışsa boş yazı. Öyle biri yoksa söylüyor, çıkıyorum.', null, 0.2], ['Komutun yerine, elmayı ona veren emir geliyor.', null, 0.2], ['Herkes işaretiyle deniyorum. Böyle bir oyuncu yok!', null, 0.2],
    ], i: [['@0:sunucudan', 'ekle', 8, ['', ...ic([BUL, '', ...KAPI('!hedef', YOK2, 'return;')]), ''].join('\n')], ['@1:komutun', 'degistir', 18, KOMUT2, `hedef.giveItem(${ELMA});\n    ${GITTI}`], ['@2', 'tikla', 'calistir'], ['@2:böyle', 'fare', 'sohbet']]},
    // 3: izin listesi
    's3-dogru': {c: ['Unvan geldi! Artık komuta yalnız senin yazdığın sözcükler giriyor, gizli sözcük bile kapıda kalıyor.'], i: [['@0', 'kutla', 'oyun']]},
    's3-ayni': {c: ['Komutun iki boşluğunu da hâlâ oyuncu dolduruyor. Tabloda yoksa durduran şartla başla.'], i: [['@0:boşluğunu', 'isaret', '11:parca[2]'], ['@0:tabloda', 'fare', '1:UNVANLAR']]},
    's3-emir': {c: ['Mappet emrini seçmen güzel, gerçek işte ben de onu seçerdim. Ama bu görev, komutun güvenlisini istiyor. Komut kalsın, boşluklarını sen doldur.'], i: [['@0:komut', 'isaret', '$yer']]},
    's3-tirnak': {c: ['Tırnak derdi bitti, ama oyuncu istediği unvanı alıyor. Yazdığını tablodan seçtir, orada yoksa durdur.'], i: [['@0:tablodan', 'fare', '1:UNVANLAR']]},
    's3-ters': {c: ['Tam tersi oluyor, tabloda olan unvana yok diyor. Sorunun başına değil işareti koy.'], i: [['@0:sorunun', 'isaret', '$yer']]},
    's3-kime': {c: ['Unvan artık tablodan geliyor! Kişinin yeri ise hâlâ oyuncunun yazısı. Oraya, komutu yazanın gerçek adını koy.'], i: [['@0:oraya', 'isaret', '$yer']]},
    's3-kucuk': {c: ['Oyuncu büyük harfle yazdı, tabloda küçük harfle duruyor. Aramadan önce yazıyı küçült.'], i: [['@0:aramadan', 'isaret', '$yer']]},
    's3-anahtar': {c: ['Unvan küçük harfle çıktı, çünkü komuta aranan sözcük girdi. Onun yerine, tablodaki karşılığını koy.'], i: [['@0:onun', 'isaret', '$yer']]},
    's3-durmuyor': {c: ['Yok dedin, ama kod durmadı, komut yine çalıştı. O satırın altına çıkışı ekle.'], i: [['@0:altına', 'isaret', '$yer']]},
    's3-gizli': {c: ['Neredeyse tamam! Gizli sözcük yazılınca tablo hâlâ var diyor. Var mı değil, bunu ben mi koydum diye sor.'], i: [['@0:bunu', 'isaret', '$yer']]},
    's3-anahtarsiz': {c: ['Tabloda bu yazının karşılığı çıkmıyor. Anahtarlar küçük harfle duruyor, küçülttüğün yazıyla ara.'], i: [['@0:küçülttüğün', 'isaret', '$yer']]},
    's3-sormadan': {c: ['Yazı tablodan geliyor, güzel! Ama olmayan unvanda da komut çalışıyor. Komuttan önce, tabloda yoksa söyle ve çık.'], i: [['@0:komuttan', 'isaret', '$yer']]},
    's3-mesaj': {c: ['Komut çalışmıyor, ama oyuncu nedenini öğrenmiyor. Görevdeki cümleyi aynen yaz.'], i: [['@0:görevdeki', 'fare', 'gorev'], ['@0:cümleyi', 'isaret', '$yer']]},
    's3-genel': {c: ['Yazıyı küçült, tabloda yoksa söyle ve çık, varsa tablodaki yazıyı komuta koy. Kırmızı satır hangisinin eksik olduğunu söylüyor.'], i: [['@0:kırmızı', 'fare', 'gorev']]},
    's3-ipucu': {c: ['Yiyecek makinesini hatırla. Oyuncunun yazısı yalnız düğme. Küçült, tabloya, bunu ben mi koydum diye sor.'], i: [['@0:tabloya', 'fare', '1:UNVANLAR']]},
    's3-ipucu2': {c: ['Komutta iki yer değişecek. Kişinin yerine komutu yazanın adı, unvanın yerine tablodaki karşılığı.'], i: [['@0:kişinin', 'fare', '11:'], ['@0:tablodaki', 'fare', '1:"Kral"']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, c: [
      ['Yazılanı küçültüyorum. Tabloya ben koymadıysam, söylüyor ve çıkıyorum.', null, 0.2], ['Kişinin yerine komutu yazanın adını, unvanın yerine tablodakini koyuyorum.', null, 0.2], ['Çalıştırıyorum. Unvanım geldi, artık kralım!', null, 0.2],
    ], i: [['@0:küçültüyorum', 'ekle', 10, ['', ...ic([ANAHTAR, '', ...KAPI(`!${BENIM}`, YOK3, 'return;')]), ''].join('\n')], ['@1:komutu', 'degistir', 20, 'parca[2]', 'p.getName()'], ['@1:tablodakini', 'degistir', 20, 'parca[1]', 'UNVANLAR[anahtar]'], ['@2', 'tikla', 'calistir'], ['@2:unvanım', 'fare', 'oyun']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-kod', K1('!hediye Ece', VER.replace('kime', '"@a"'))], ['s1-bosluk', K1('!hediye@a')], ['s1-tek', K1('!hediye @p')], ['s1-hersey', K1('!hediye @e')], ['s1-buyuk', K1('!hediye @A')], ['s1-basi', K1('@a')], ['s1-adlar', K1('!hediye Ece Can Naz')], ['s1-kisi', K1('!hediye Naz')], ['s1-sozcuk', K1('!hediye herkes')],
      ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-komut', K2('', BUL, '', ...KAPI('!hedef', YOK2, 'return;'), '', KOMUT2)], ['s2-yasak', K2('', ...KAPI('parca[1] === "@a"', YOK2, 'return;'), '', KOMUT2)], ['s2-server', S2({bul: 'var hedef = c.getPlayer(parca[1] || "");'})], ['s2-esya', S2({ver: 'hedef.giveItem("minecraft:apple");'})], ['s2-ters', S2({kapi: KAPI('hedef', YOK2, 'return;')})],
      ['s2-durmuyor', S2({kapi: KAPI('!hedef', YOK2)})], ['s2-bosluk', K2('', BUL, '', `hedef.giveItem(${ELMA});`, GITTI)], ['s2-bana', S2({ver: `p.giveItem(${ELMA});`})], ['s2-vermedi', S2({ver: '', son: ''})], ['s2-mesaj', S2({kapi: KAPI('!hedef', 'p.send("§cBulamadım.");', 'return;')})],
      ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', K2('', 'var hedef = c.getServer().getPlayer(parca[1] || "");', '', 'if (hedef === null) return p.send("§cBöyle bir oyuncu yok.");', '', `hedef.giveItem(${ELMA});`)],
    ],
    3: [
      ['s3-ayni', B3], ['s3-emir', S3({komut: 'p.sendTitle(UNVANLAR[anahtar]);'})], ['s3-tirnak', K3('c.executeCommand("/title " + p.getName() + " title {\\"text\\":" + JSON.stringify(parca[1]) + "}");')], ['s3-ters', S3({sart: BENIM})], ['s3-kime', S3({komut: KOMUT3('parca[2]', 'UNVANLAR[anahtar]')})], ['s3-kucuk', S3({anahtar: 'var anahtar = String(parca[1] || "");'})],
      ['s3-anahtar', S3({komut: KOMUT3('p.getName()', 'anahtar')})], ['s3-durmuyor', S3({govde: [YOK3]})], ['s3-gizli', S3({sart: '!UNVANLAR[anahtar]'})], ['s3-anahtarsiz', S3({komut: KOMUT3('p.getName()', 'UNVANLAR[parca[1]]')})], ['s3-sormadan', K3('', ANAHTAR, '', KOMUT3('p.getName()', 'UNVANLAR[anahtar]'))], ['s3-mesaj', S3({govde: ['p.send("§cOlmaz.");', 'return;']})],
      ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', K3('', 'var unvan = UNVANLAR[String(parca[1] || "").toLowerCase()];', '', ...KAPI('typeof unvan !== "string"', YOK3, 'return;'), '', KOMUT3('p.getName()', 'unvan'))],
    ],
  },
});
