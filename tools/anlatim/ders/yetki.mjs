// 81. ders: yetki denetimi. Yetki tek fonksiyonda sorulur, soru işin içinde durur, unutulan komut kapalı kalır. Sahne: lokanta mutfağı, perdenin arkasındaki kasa, kendi kilitlenen kapı. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const ic = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'], DEG = (l, a, b) => l.map((x) => x.replace(a, () => b));
/** Blok kutusu: köşeden köşeye */
const DOLU = (blok, [x1, x2], [y1, y2], [z1, z2]) => { const l = [], [id, ...ek] = [blok].flat(); for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([id, x, y, z, ...ek]); return l; };
const SOR = 'YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0', YETKI = `return !!p && p.isPlayer() && ${SOR};`, UYAR = 'p.send("§cBunu yapmaya yetkin yok.");', KAPI = (sart, ...s) => [`if (${sart})`, '{', ...ic(s.length ? s : [UYAR, 'return;']), '}'];
const FN = (...s) => F('yetkiliMi(p)', ...(s.length ? s : [YETKI]));
// ---- 1. adım: tek yetki sorusu ----
const K1 = (fn, ...arada) => ['var YETKILILER = ["oyuncu", "bekci"];', '', ...F('yetkiliMi(p)', ...[fn].flat()), '', ...F('main(c)', 'var p = c.getSubject(),', '    mesaj = String(c.getValue("message"));', '', 'if (mesaj.indexOf("!duyuru ") !== 0) return;', '', 'c.cancel();', '', ...arada, 'c.send("§6[Duyuru] §f" + mesaj.slice(8));')];
const B1 = K1('return true;'), S1 = (fn = YETKI, sart = '!yetkiliMi(p)', ...s) => K1(fn, ...KAPI(sart, ...s), ''), C1 = S1(), O1 = {ad: 'Oyuncu', tetik: 'sohbet', mesaj: '!duyuru Merhaba', oyuncular: ['Ece']};
// ---- 3. adım: varsayılan kapalı ----
const SATIR = (ad, isaret, is) => `"!${ad}":`.padEnd(12) + `{ ${isaret ? isaret + ', ' : ''}is: function (c, p) { ${is} } }`;
const K3 = (is, sart, ...govde) => ['var YETKILILER = ["oyuncu"];', '', 'var KOMUTLAR = {', ...ic([
  SATIR('yardim', is[0], 'p.send("§7Komutlar: !puan");') + ',', SATIR('puan', is[1], 'p.send("§7Puanın: " + p.getStates().getNumber("puan"));') + ',', SATIR('sifirla', is[2], 'p.getStates().setNumber("puan", 0); p.send("§aPuan sıfırlandı.");') + ',',
  SATIR('duyuru', is[3], 'c.send("§6[Duyuru] §fEtkinlik başladı!");') + ',', SATIR('hediye', is[4], 'p.getStates().add("puan", 1000); p.send("§aBin puan!");')]), '};', '', ...FN(), '',
...F('main(c)', 'var p = c.getSubject(),', '    komut = KOMUTLAR[String(c.getValue("message")).split(" ")[0]];', '', 'if (!komut) return;', '', 'c.cancel();', '', ...KAPI(sart, ...govde), '', 'komut.is(c, p);')];
const YON = 'yonetici: true', HERKES = 'herkes: true', ESKI = [, , YON, YON], YENI = [HERKES, HERKES], ESKISART = 'komut.yonetici && !yetkiliMi(p)', SART = '!komut.herkes && !yetkiliMi(p)';
const B3 = K3(ESKI, ESKISART), C3 = K3(YENI, SART), O3 = {ad: 'Oyuncu', tetik: 'sohbet', mesaj: '!sifirla', oyuncular: ['Ece'], defter: {puan: 50}};
// ---- Gösteriler: Ece oyunda karşımda durur, düğmesine basınca yazar ----
const ECE = {ad: 'Ece', x: -0.9, z: 4, yaw: 180}, DER = (yazi, ad) => ['soyle', 'Ece', yazi, ad], BAS = (yazi) => ['panelbas', `soyle/Ece/${yazi}`], KARSI = {x: 0.5, z: 0.5, yon: 12, egim: 4};
const MESAJ = 'var m = String(c.getValue("message"));';
const GECE = F('main(c)', MESAJ, '', 'if (m !== "!gece") return;', '', 'c.getWorld().setTime(14000);', 'c.send("§9Gece oldu. İyi uykular!");');
const KOYUN = ['var HAYVANLAR = ["inek", "koyun"];', '', ...F('main(c)', 'var p = c.getSubject(),', '    ad = "koyun",', '    sira = HAYVANLAR.indexOf(ad);', '', 'p.send(ad + ": §e" + sira);')];
const MENU = ['var YETKILILER = ["kaptan"];', '', ...F('main(c)', MESAJ, '', 'if (m === "!menu") menu(c.getSubject());', 'if (m === "!sifirla") sifirla(c);'), '', ...F('menu(p)', 'p.send("§e!puan §7puanını gör");', 'if (yetkiliMi(p)) p.send("§e!sifirla §7rekoru sil");'), '', ...F('sifirla(c)', 'c.getServer().getStates().setNumber("rekor", 0);', 'c.send("§cRekor silindi!");'), '', ...FN()];
const EFE = {ad: 'Efe', tetik: 'sohbet', mesaj: '!menu', sunucuDefter: {rekor: 900}, defterGoster: true};
// Üç odalı duvar: solda salon, ortada kasa, sağda depo
const ODA = (salon, kasa, sart) => ['var ODALAR = {', `    salon: { ${salon}x: 3 },`, `    kasa:  { ${kasa}x: 0 },`, '    depo:  { x: -3 }', '};', '', ...F('main(c)', 'var p = c.getSubject(),', '    m = String(c.getValue("message")).split(" "),', '    oda = ODALAR[m[1]];', '', 'if (m[0] !== "!ac" || !oda) return;', '', ...KAPI(`${sart} && !yetkiliMi(p)`, 'p.send("§cBu oda kilitli.");', 'return;'), '', 'p.send("§aBuyur, burası " + m[1]);', 'kapiAc(c.getWorld(), oda.x);'), '', ...F('kapiAc(w, x)', 'w.removeBlock(x, 64, 7);', 'w.removeBlock(x, 65, 7);'), '', 'var YETKILILER = ["kaptan"];', '', ...FN()];
const DELIK = [3, 0, -3], DUVAR3 = DOLU('stonebrick', [-6, 6], [64, 67], [7, 7]).filter(([, x, y]) => !(DELIK.includes(x) && y < 66)), KAPAK = (x) => [['planks', x, 64, 7, 5], ['planks', x, 65, 7, 5]];
const ODALAR = [...DUVAR3, ...DELIK.flatMap(KAPAK), ...DOLU('bookshelf', [2, 4], [64, 66], [9, 9]), ...DOLU('gold_block', [-1, 1], [64, 66], [9, 9]), ...DOLU('hay_block', [-4, -2], [64, 66], [9, 9]), ['wool', 3, 66, 7, 5], ['wool', 0, 66, 7, 4], ['wool', -3, 66, 7, 1]];
const OTEL = {ad: 'Efe', tetik: 'sohbet', mesaj: '!ac depo', bloklar: ODALAR, varliklar: []}, KAPIYA = {x: 0.5, z: 1.6, yon: 0, egim: 2}, DEPOYA = {x: -1.2, z: 2.6, yon: 8, egim: 2};
// ---- Küçük deneme ----
const TABLO = ['var KOMUTLAR = {', '    "!saat":    { herkes: true, is: saat },', '    "!firtina": { is: firtina },', '    "!ucur":    { herkes: false, is: ucur }', '};', '', ...F('main(c)', 'var p = c.getSubject(),', '    komut = KOMUTLAR[String(c.getValue("message"))];', '', 'if (!komut) return;', '', ...KAPI(SART), '', 'komut.is(c, p);')];
// ---- Tahta: mutfak, perde, kapılar ----
const MEYDAN = [...DOLU('air', [-13, 13], [64, 72], [0, 20]), ...DOLU('grass_path', [-7, 7], [63, 63], [4, 7])], KAP = (x, z, blok) => DOLU(blok, [x, x], [64, 65], [z, z]), ACK = (x, z) => KAP(x, z, 'air');
const MUTFAK = [...MEYDAN, ...DOLU('quartz_block', [-6, 6], [64, 67], [8, 8]), ...KAP(0, 8, ['planks', 1]), ...DOLU(['wool', 14], [-2, 2], [67, 67], [7, 7]), ...DOLU('glass', [-4, -3], [65, 66], [8, 8]), ...DOLU('glass', [3, 4], [65, 66], [8, 8]), ...DOLU('planks', [-6, 6], [64, 67], [12, 12]), ...DOLU('furnace', [-5, 5], [64, 65], [11, 11]), ['glowstone', 0, 67, 11], ['glowstone', -4, 67, 11], ['glowstone', 4, 67, 11]];
const KASA = [...MEYDAN, ...DOLU('planks', [-4, 4], [64, 67], [11, 11]), ...DOLU('planks', [-4, -4], [64, 67], [7, 10]), ...DOLU('planks', [4, 4], [64, 67], [7, 10]), ...DOLU('gold_block', [-1, 1], [64, 64], [9, 9]), ['gold_block', 0, 65, 9], ['glowstone', -3, 66, 10], ['glowstone', 3, 66, 10]], PERDE = DOLU(['wool', 14], [-3, 3], [64, 66], [7, 7]);
const TAHTAKAPI = ['planks', 2], BINA = [...MEYDAN, ...DOLU('brick_block', [-7, 7], [64, 68], [8, 8]), ['glowstone', 2, 66, 7], ['glowstone', -2, 66, 7], ...DOLU('glass', [0, 0], [65, 66], [8, 8]), ...DOLU('planks', [-7, 7], [64, 67], [13, 13]), ...KAP(2, 8, TAHTAKAPI), ...KAP(-2, 8, TAHTAKAPI)];
const ALT = {x: 210, w: 1500};

export default ders({
  slug: 'yetki', no: 81, seviye: 'zor', baslik: 'Yetki denetimi',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: C3, ortam: {...O3, mesaj: undefined, oyuncular: [ECE], defterGoster: true, kontrol: [DER('!hediye', 'Ece: !hediye')]}, duzen: 'oyun', on: 0.9, art: 1.2, c: [
      ['Ece, yönetici komutuyla kendine bin puan vermeyi deniyor. Olmadı! Yetkin yok, dedi.', null, 0.2],
      ['Aynı komutu ben yazıyorum, ben yöneticiyim. Bin puan geldi! Tek komut, iki ayrı cevap.', null, 0.3],
    ], i: [['@0', 'kamera', KARSI, 0.8], ['@0', 'sohbet'], ['@0:deniyor', ...BAS('!hediye')], ['@1:yazıyorum', 'sohbetyaz', '!hediye'], ['@1:bin', 'fare', 'defter'], ['@1:tek', 'kutla', 'defter']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste oyuncunun yazdığına güvenmemeyi öğrendin. Peki, komutu yazan doğru kişi mi?',
      'Bugün yetkiyi tek fonksiyonda soracaksın, o soruyu doğru yere koyacaksın. Unuttuğun komut bile kendiliğinden kapalı kalacak.',
    ], perde: {gorsel: GIRIS(81, 'Zor', 'Yetki denetimi', [['Yetkiyi tek yerde sor', '@1:yetkiyi'], ['Soruyu doğru yere koy', '@1:soruyu'], ['Unutulan kapalı kalsın', '@1:unuttuğun']])}},
    {ad: 'gece', kisim: 'anlat', bolum: 'Kim yazdı', gosteri: true, adim: 1, kod: GECE, ortam: {ad: 'Efe', tetik: 'sohbet', oyuncular: [ECE], kontrol: [DER('!gece', 'Ece: !gece')]}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Bu komut geceyi getiriyor. Yöneticiler için yazmıştım, ama içinde kimin yazdığını soran bir satır yok.',
      ['Ece yazıyor. Etkinliğin ortasında gece oldu! Üstelik Ece yönetici bile değil.', null, 0.2],
      'Mappet’te bu oyuncu yönetici mi diyen hazır bir emir de yok. O soruyu sen yazacaksın.',
    ], i: [['@0', 'sohbet'], ['@0:geceyi', 'fare', '7:setTime'], ['@0:içinde', 'oku', [3, 5, 7, 8], 0.5], ['@1', 'duzen', 'oyun'], ['@1', 'kamera', KARSI, 0.8], ['@1:yazıyor', ...BAS('!gece')], ['@1:gece', 'fare', 'sohbet'], ['@2', 'duzen', 'esit'], ['@2:soruyu', 'fare', '5:return'], ['@2:soruyu', 'isaret', '5:if (m', '@son']]},
    {ad: 'mutfak', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 1.2, c: [
      'Lokantanın mutfağına herkes giremez. Kapıda duran şef, üç soru sorar.',
      'Karşımda biri var mı? Gerçek bir oyuncu mu? Adı listemde mi?',
      'Kapıya adı bekçi olan biri geldi. Ama bu bir zombi, isim etiketi takmış! İkinci soruda elendi.',
      'Üçüne birden evet diyen girer. Birine hayır diyen, kapıda kalır.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 310, y: 30, w: 1300, h: 640, ad: 'Mutfak kapısı', gir: 2, bak: [[0, 0.5, 1.6, 0, 3]], ek: [[0, MUTFAK], ['@3:girer', ACK(0, 8)]],
        canlilar: [{tur: 'villager', ad: 'Şef', x: 2.3, z: 6.6, yon: 180, unlem: '@2:zombi'}, {tur: 'zombie', ad: 'bekci', x: -6, z: 5, yon: 0, bas: '@2:kapıya', bit: '@3', yol: [['@2:kapıya', -6, 5], ['@2:geldi', -0.4, 5.6], ['@2:elendi', -0.4, 5.6], ['@3', -6.6, 5]]},
          {tur: 'player', ad: 'Bekci', x: -6, z: 5, yon: 0, bas: '@3', yol: [['@3', -6, 5], ['@3:evet', 0.5, 5.8], ['@3:girer', 0.5, 6.8], ['@3:birine', 0.5, 9.8]]}]},
      ...[['Biri var mı?', '!!p', '@1', '@1:gerçek', 'mavi'], ['Oyuncu mu?', 'p.isPlayer()', '@1:gerçek', '@1:adı', 'sari'], ['Listede mi?', 'indexOf(ad) >= 0', '@1:adı', '@2', 'yesil']].map(([yazi, alt, an, son, r]) => ({t: 'buyuk', ...ALT, y: 730, yazi, alt, altAn: `${an}+10`, punto: 120, r, an, son: `${son}-4`})),
      {t: 'buyuk', ...ALT, y: 760, yazi: 'Herkes giremez', punto: 120, an: 6, son: '@0:kapıda-4'}, {t: 'buyuk', ...ALT, y: 760, yazi: 'Şefin üç sorusu', punto: 120, an: '@0:kapıda', son: '@1-4'},
      {t: 'parcali', x: 210, y: 720, w: 1500, punto: 76, goster: '@2', gir: '@2', parcalar: [['!!p', 'biri var', '@2:geldi', 'yesil'], [' && '], ['p.isPlayer()', 'zombi, elendi', '@2:zombi', 'pembe', 'ust'], [' && '], ['listede', 'adı var', '@2:isim', 'yesil']], gizle: '@3-4'},
      {t: 'buyuk', ...ALT, y: 760, yazi: 'Üçü birden: &&', punto: 120, r: 'yesil', an: '@3'},
    ]}},
    {ad: 'liste', kisim: 'anlat', gosteri: true, adim: 1, kod: KOYUN, ortam: {can: 20}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Üçüncü soruyu deneyelim. Koyun listenin bir numarası, saymaya sıfırdan başlıyoruz.', null, 0.2],
      ['Büyük harfle KOYUN yazıyorum. Eksi bir! Yani, listede yok.', 'Büyük harfle koyun yazıyorum. Eksi bir! Yani, listede yok.', 0.3],
      ['Adı küçültüp arıyorum, buldu. Oyuncu adında da böyle yap, listeyi de küçük harfle tut.', null, 0.3],
    ], i: [['@0', 'tikla', 'calistir'], ['@0:bir', 'fare', 'sohbet'], ['@0:sıfırdan', 'fare', '1:"inek"'], ['@1:büyük', 'degistir', 6, '"koyun"', '"KOYUN"'], ['@1:eksi', 'tikla', 'calistir'], ['@1:yani', 'fare', 'sohbet'], ['@2:küçültüp', 'degistir', 7, 'indexOf(ad)', 'indexOf(ad.toLowerCase())'], ['@2:buldu', 'tikla', 'calistir'], ['@2:oyuncu', 'fare', '7:toLowerCase']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Buradaki yetki sorusu, herkese evet diyor. Yerine o üç soruyu yaz.',
      'Sonra ana işte, duyurudan hemen önce sor. Yetkisi yoksa uyarıyı yaz ve çık.',
    ], i: [['@0:evet', 'fare', '5:return true'], ['@0:evet', 'isaret', '5:return true;'], ['@1:duyurudan', 'fare', '17:c.send'], ['@1:uyarıyı', 'fare', 'gorev']]},
    // ---- Gizlemek yeter mi ----
    {ad: 'soru', soru: 2, bolum: 'Gizlemek yeter mi', duzen: 'soru', on: 0.4, c: ['Kısa bir soru. Her şeyi sıfırlayan düğmeyi yalnız yöneticiye gösteriyorsun, ötekiler görmüyor. Bu yeter mi?']},
    {ad: 'perde', kisim: 'anlat', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Kasanın önüne perde çekmek, kasayı kilitlemez. Perdeyi aralayan, altını alır gider.',
      'Kilit, kasanın kendisinde durmalı. O zaman perde açık kalsa da olur.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 310, y: 50, w: 1300, h: 780, ad: 'Kasa', gir: 2, bak: [[0, 0.5, 1.2, 0, 4]], ek: [[0, KASA], ['@0:perde', PERDE], ['@0:aralayan', DOLU('air', [-1, 1], [64, 66], [7, 7])], ['@0:altını', DOLU('air', [-1, 1], [64, 65], [9, 9])], ['@1', [...DOLU('gold_block', [-1, 1], [64, 64], [9, 9]), ['gold_block', 0, 65, 9]]], ['@1:kilit', DOLU('glass', [-3, 3], [64, 66], [8, 8])]],
        canlilar: [{tur: 'player', ad: 'Ece', x: -5.6, z: 5, yon: 0, yol: [['@0:çekmek', -5.6, 5], ['@0:perdeyi', 0.5, 5.4], ['@0:aralayan', 0.5, 5.8], ['@0:altını', 0.5, 7.4], ['@0:altını+10', 0.5, 7.4], ['@1', -5.6, 5], ['@1:kendisinde', -5.6, 5], ['@1:perde', 0.5, 6.6]], unlem: '@1:açık'}]},
      {t: 'buyuk', x: 310, w: 1300, y: 870, yazi: 'Perde, kilit değildir', punto: 110, r: 'pembe', an: '@0:kilitlemez', son: '@1-4'}, {t: 'buyuk', x: 310, w: 1300, y: 870, yazi: 'Kilit, kasanın kendisinde', punto: 110, r: 'yesil', an: '@1'},
    ]}},
    {ad: 'menu', kisim: 'anlat', gosteri: true, adim: 3, kod: MENU, ortam: {...EFE, seviye: 1}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Ben Efe, yönetici değilim. Menüyü açıyorum, silme komutu bende görünmüyor.', null, 0.2],
      ['Ama adını biliyorum, yazıyorum. Rekor silindi! Menü saklamış, işin kendisi kimseye sormamış.', null, 0.3],
    ], i: [['@0:menüyü', 'tikla', 'calistir'], ['@0:silme', 'fare', 'sohbet'], ['@1:biliyorum', 'sohbetyaz', '!sifirla'], ['@1:silindi', 'fare', 'defter'], ['@1:menü', 'fare', '14:yetkiliMi'], ['@1:işin', 'fare', '17:sifirla'], ['@1:işin', 'isaret', '17:function sifirla(c)', '@son']]},
    {ad: 'menu2', kisim: 'anlat', gosteri: true, adim: 3, kod: MENU, ortam: {...EFE, mesaj: '!sifirla', seviye: 2}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Soruyu işin içine koyuyorum. Menüden de gelse, komuttan da gelse, artık soruluyor.', null, 0.2],
      ['Yine yazıyorum. Yetkin yok! Rekor yerinde duruyor.', null, 0.3],
    ], i: [['@0:soruyu', 'ekle', 18, '    if (!yetkiliMi(c.getSubject())) return c.getSubject().send("§cYetkin yok.");\n'], ['@1:yazıyorum', 'tikla', 'calistir'], ['@1:yok', 'fare', 'sohbet'], ['@1:rekor', 'kutla', 'defter']]},
    // ---- Unutulan kapı ----
    {ad: 'acik', kisim: 'anlat', bolum: 'Unutulan komut', gosteri: true, adim: 3, kod: B3, ortam: {...O3, mesaj: undefined, oyuncular: [ECE], kontrol: [DER('!sifirla', 'Ece: !sifirla'), DER('!hediye', 'Ece: !hediye')]}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Beş komutlu bir tablo. Yönetici işareti taşıyanlarda, tek kapıda yetki soruluyor.',
      ['Ece sıfırlamayı deniyor, olmadı. Hediyeyi deniyor. Bin puan! Hediyenin satırına o işareti koymayı unutmuşum.', null, 0.2],
      'Hileci kapalı kapılarla uğraşmaz, hep açık unutulanı arar. Beş kapıdan biri yeter.',
    ], i: [['@0', 'sohbet'], ['@0:yönetici', 'fare', '6:yonetici'], ['@0:taşıyanlarda', 'fare', '7:yonetici'], ['@0:kapıda', 'fare', '25:komut.yonetici'], ['@1', 'duzen', 'oyun'], ['@1', 'kamera', KARSI, 0.8], ['@1:deniyor', ...BAS('!sifirla')], ['@1:deniyor#2', ...BAS('!hediye')], ['@1:hediyenin', 'duzen', 'esit'], ['@1:satırına', 'fare', '8:"!hediye"'], ['@1:satırına', 'isaret', '8:"!hediye"', '@2'], ['@2:açık', 'fare', '8:is'], ['@2:beş', 'oku', [4, 5, 6, 7, 8], 0.35]]},
    {ad: 'yayli', kisim: 'anlat', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.4, art: 1.2, c: [
      'Elle kilitlenen bir kapı düşün. Her çıkan kilitlemeyi hatırlamak zorunda. Bir gün biri unutur, içeri kim girerse girer.',
      'Bir de yaylı kapı var. Arkandan kendisi kapanır, unutsan da kilitlidir. Açık kalsın istersen, altına takoz koyarsın.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 310, y: 50, w: 1300, h: 720, ad: 'İki kapı', gir: 2, bak: [[0, 0.5, 1, 0, 2]], ek: [[0, BINA], ['@0:çıkan', ACK(2, 8)], ['@1:var', ACK(-2, 8)], ['@1:kendisi', KAP(-2, 8, TAHTAKAPI)], ['@1:takoz', [...ACK(-2, 8), ['carpet', -2, 64, 7, 1]]]],
        canlilar: [{tur: 'villager', x: 2.5, z: 10, yon: 180, bas: '@0:çıkan', yol: [['@0:çıkan', 2.5, 9.6], ['@0:hatırlamak', 2.5, 6], ['@0:gün', 8.6, 5]]},
          ...[0, 1, 2].map((i) => ({tur: 'zombie', x: -1.5, z: 5, yon: 0, bas: '@0:biri', bit: '@1', yol: [[`@0:biri+${i * 12}`, -0.6 - i * 1.4, 5], [`@0:içeri+${i * 12}`, 2.5, 6.2], [`@0:girerse+${i * 12}`, 2.5, 11]]})),
          {tur: 'villager', x: -1.5, z: 10, yon: 180, bas: '@1:var', yol: [['@1:var', -1.5, 9.6], ['@1:arkandan', -1.5, 6.4], ['@1:unutsan', -7.6, 5]]}, {tur: 'zombie', x: 1.6, z: 5, yon: 0, bas: '@1:kendisi', bit: '@1:açık', unlem: '@1:kilitlidir', yol: [['@1:kendisi', 2, 5], ['@1:kilitlidir', -1.5, 6.6]]}]},
      ...[['Kilitlemeyi hatırla', '@0', '@0:gün', 'sari'], ['Biri unuttu!', '@0:gün', '@1', 'pembe'], ['Kendisi kilitlenir', '@1', '@1:açık', 'yesil'], ['Açık olanı sen işaretle', '@1:açık', undefined, 'mavi']].map(([yazi, an, son, r]) => ({t: 'buyuk', x: 310, w: 1300, y: 830, yazi, punto: 115, r, an, son: son && `${son}-4`})),
    ]}},
    {ad: 'oda', kisim: 'anlat', gosteri: true, adim: 3, kod: ODA('', 'kilitli: true, ', 'oda.kilitli'), ortam: {...OTEL, seviye: 1}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Odalarda deneyelim. Kasaya kilit işareti koymuşum, depoya koymamışım. Yetkim yokken depoyu istiyorum, açıldı!', null, 0.2],
    ], i: [['@0:kasaya', 'fare', '3:kilitli'], ['@0:depoya', 'fare', '4:depo'], ['@0:yetkim', 'duzen', 'oyun'], ['@0:yetkim', 'kamera', DEPOYA, 0.8], ['@0:istiyorum', 'tikla', 'calistir'], ['@0:açıldı', 'fare', 'oyun']]},
    {ad: 'oda2', kisim: 'anlat', gosteri: true, adim: 3, kod: ODA('', '', 'oda.kilitli'), ortam: {...OTEL, seviye: 2}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Soruyu ters çeviriyorum. Açık işareti yoksa, oda kilitli. O işareti yalnız salona koyuyorum.', null, 0.2],
      ['Depoyu istiyorum. Kilitli! Satırına hiç dokunmadım, kendiliğinden kapandı. Salon ise açık.', null, 0.3],
      'Buna, varsayılan kapalı denir. Sen açık demedikçe her şey kapalıdır.',
    ], i: [['@0:ters', 'degistir', 15, 'oda.kilitli', '!oda.acik'], ['@0:salona', 'degistir', 2, '{ x', '{ acik: true, x'], ['@1', 'duzen', 'oyun'], ['@1', 'kamera', KAPIYA, 0.8], ['@1:istiyorum', 'tikla', 'calistir'], ['@1:kilitli', 'fare', 'sohbet'], ['@1:salon', 'sohbetyaz', '!ac salon'], ['@1:açık', 'kutla', 'oyun'], ['@2', 'duzen', 'esit'], ['@2:açık', 'fare', '2:acik'], ['@2:kapalıdır', 'fare', '4:depo']]},
    {ad: 'dokun', gosteri: true, adim: 3, kod: TABLO, ortam: {ad: 'Efe'}, duzen: 'kod', c: ['Küçük bir deneme. Bu tabloda kapı, herkes işareti yoksa yetki soruyor. Ece yönetici değil. Hangi komutu kullanabilir? Üstüne dokun.'],
      dokun: {dogru: ['2:"!saat":    { herkes: true, is: saat },'], yakin: ['4:"!ucur":    { herkes: false, is: ucur }'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-ucur', baska: 'dokun-uzak'}}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende, kapıyı ters çevir. Herkes işareti olmayan komutta yetki sorulsun.',
      'O işareti yardım ve puan komutlarına koy. Kalan üçü, yalnız yöneticinin.',
    ], i: [['@0:kapıyı', 'fare', '25:komut.yonetici'], ['@0:kapıyı', 'isaret', '25:komut.yonetici'], ['@1:yardım', 'fare', '4:"!yardim"'], ['@1:puan', 'fare', '5:"!puan"']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Yetki sorusu tek fonksiyonda durur, adı küçük harfle arar.',
      'Soru, işin yapıldığı yerdedir. Gizli düğme koruma sayılmaz.',
      'Açık olanı işaretle, unutulan kapalı kalsın.',
      'Bir uyarı. Korsan girişe açık sunucuda herkes senin adınla girebilir. Bu denetim, hesap doğrulaması açıkken güvenlidir.',
    ], perde: {gorsel: OZET([['Tek soru: yetkiliMi(p)', '@0:yetki'], ['Soru, işin içinde', '@1'], ['Varsayılan: kapalı', '@2'], ['Hesap doğrulaması açık olsun', '@3:korsan']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık her kapının başında doğru soru duruyor, eline sağlık! Sıradaki derste, oyuncunun senin komutunu nasıl ele geçirebildiğini göreceğiz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-genel', hicsohbet: 's1-genel'},
      durum: [
        {hata: null, kod: 'return true;\\s*\\}', yok: 'yetkiliMi\\(p\\)[\\s\\S]*yetkiliMi\\(', ad: 's1-ayni'}, {hata: null, kod: '\\.includes\\(', ad: 's1-includes', yer: '~.includes'}, {hata: null, kod: 'indexOf\\(\\s*p\\s*\\)', ad: 's1-kutu', yer: '~indexOf(p', yazi: 'Adını sor: p.getName()'},
        {hata: null, kod: 'return true;\\s*\\}[\\s\\S]*yetkiliMi\\(', neden: 'herkese gitti', ad: 's1-hep', yer: '~return true', iyi: true},
        {hata: null, kod: 'getName\\(\\)\\)?[^;\\n]*={2,3}\\s*"', ad: 's1-elle', yer: '~getName'},
        {hata: null, kod: 'if\\s*\\(\\s*yetkiliMi\\(p\\)\\s*\\)\\s*\\{?\\s*(p|c)\\.send\\("[^"]*yetkin', ad: 's1-ters', yer: '~if (yetkiliMi', yazi: 'Başına ! ister: !yetkiliMi(p)'},
        {hata: null, kod: 'YETKILILER\\.indexOf', yok: 'toLowerCase|toUpperCase', ad: 's1-kucuk', yer: '~YETKILILER.indexOf'}, {hata: null, kod: 'toUpperCase', ad: 's1-buyuk', yer: '~toUpperCase'},
        {hata: null, kod: 'YETKILILER\\.indexOf\\([^;\\n]*>\\s*0', ad: 's1-sifir', yer: '~> 0', yazi: 'İlk sıra sıfırdır: >= 0'}, {hata: null, kod: 'YETKILILER\\.indexOf', yok: 'YETKILILER\\.indexOf\\([^;\\n]*(>|<|!=|==)', ad: 's1-sira', yer: '~YETKILILER.indexOf', yazi: 'Sonuna >= 0 ister'},
        {hata: null, yok: 'yetkiliMi\\(p\\)[\\s\\S]*yetkiliMi\\(', ad: 's1-main', yer: '~c.send(', iyi: true}, {neden: 'herkese gitti', kod: 'yetkin yok[^\\n]*\\n(?!\\s*return)', ad: 's1-durmuyor', yer: '~yetkin yok', yazi: 'Altına return; ister'},
        {neden: 'null\\) false olmal', ad: 's1-null', yer: '~return p'}, {hata: null, neden: 'zombi|İnek|Oyuncu yokken', yok: 'isPlayer\\(\\)', ad: 's1-zombi', yer: '~YETKILILER.indexOf', iyi: true}, {hata: null, kod: 'return\\s+p\\.', ad: 's1-null', yer: '~return p'}, {neden: 'söylenmedi', ad: 's1-mesaj', yer: '~yetkiliMi(p))'},
      ],
    },
    2: {soru: ['s2-gormez', 's2-dogru', 's2-ad'], ipucu: ['s2-ipucu']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-genel', hicsohbet: 's3-genel'},
      durum: [
        {hata: true, kod: 'herkes\\s*=\\s*true', ad: 's3-esit', yer: '~herkes', yazi: 'Tabloda iki nokta: herkes: true'}, {hata: true, kod: 'herkes:\\s*true\\s+is', ad: 's3-virgul', yer: '~herkes', yazi: 'Araya virgül: herkes: true, is'},
        {hata: null, kod: '"!(hediye|sifirla|duyuru)":\\s*\\{[^\\n]*herkes:\\s*true', ad: 's3-hediye', yer: '~herkes: true, is: function (c, p) { p.getStates()'}, {hata: null, kod: 'if\\s*\\(\\s*komut\\.herkes\\s*&&', ad: 's3-ters', yer: '~komut.herkes', yazi: 'Başına ! ister: !komut.herkes'},
        {hata: null, kod: 'komut\\.herkes\\s*\\|\\||\\|\\|\\s*!\\s*yetkiliMi', ad: 's3-veya', yer: '~||', yazi: 'İkisi birden: &&'}, {hata: null, kod: 'komut\\.herkes\\s*={2,3}\\s*false', ad: 's3-false', yer: '~=== false', yazi: 'Yazılmamışsa da kapalı: !komut.herkes'},
        {hata: null, kod: 'if\\s*\\(\\s*!\\s*komut\\.herkes\\s*\\)', ad: 's3-herkese', yer: '~!komut.herkes'}, {hata: null, neden: 'hiçbir işaret', kod: 'yonetici: true, is[\\s\\S]*yonetici: true, is[\\s\\S]*yonetici: true, is', ad: 's3-elle', yer: '~"!hediye"'},
        {hata: null, kod: 'herkes: true', yok: 'komut\\.herkes', ad: 's3-kapi', yer: '~if (komut.', iyi: true}, {hata: null, neden: 'herkese açık kalmal', yok: 'herkes: true', ad: 's3-isaret', yer: '~"!yardim"', iyi: true}, {neden: 'herkese açık kalmal', kod: 'herkes: true', ad: 's3-biri', yer: '~"!puan"', iyi: true},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! İşareti yalnız o taşıyor. Fırtına komutunda hiç işaret yok, o da kapalı.'], i: [['@0:fırtına', 'fare', '3:"!firtina"']]},
    'dokun-ucur': {c: ['Burada işaret var ama karşısında yanlış yazıyor. Kapı ona da yetki sorar. Doğru yazan satırı bul.'], i: [['@0:karşısında', 'fare', '4:false']]},
    'dokun-uzak': {c: ['Bu satırda herkes işareti yok, demek ki kapalı. İşareti taşıyan komutu ara.'], i: [['@0:işareti', 'odak', [2, 3, 4]]]},
    // 1: yetki sorusu
    's1-dogru': {c: ['Duyuru çıktı! Ece yazınca kapıda kalıyor, adı bekçi olan zombi bile geçemiyor.'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ayni': {c: ['Yetki sorusu hâlâ herkese evet diyor, Ece bile duyuru yapıyor. İşe o satırdan başla.'], i: [['@0:satırdan', 'isaret', '5:return true;']]},
    's1-includes': {c: ['Bu emir tarayıcıda var, oyundaki eski sürümde yok. Sırasını soran emri kullan, hayvan listesindeki gibi.'], i: [['@0', 'isaret', '$yer']]},
    's1-kutu': {c: ['Listede adlar duruyor, sen oyuncunun kendisini arıyorsun. Adını sor, küçült, öyle ara.'], i: [['@0:adını', 'isaret', '$yer']]},
    's1-hep': {c: ['Ana iş artık soruyor, güzel. Ama aldığı cevap hep evet. Yukarıdaki fonksiyona üç soruyu yaz.'], i: [['@0:üç', 'isaret', '$yer']]},
    's1-elle': {c: ['Adı tek tek karşılaştırırsan her yeni yönetici yeni bir şart ister. Adı, en üstteki listede ara.'], i: [['@0:adı#2', 'isaret', '$yer'], ['@0:üstteki', 'fare', '1:YETKILILER']]},
    's1-ters': {c: ['Tam tersi oluyor, yetkili olan uyarılıyor. Sorunun başına değil işareti koy.'], i: [['@0:sorunun', 'isaret', '$yer']]},
    's1-kucuk': {c: ['Listede küçük harf var, oyuncunun adında büyük harf. İkisi eşleşmiyor. Ararken adı küçült.'], i: [['@0:ararken', 'isaret', '$yer']]},
    's1-buyuk': {c: ['Adı büyütmüşsün, liste ise küçük harfle yazılı. Sen de küçült.'], i: [['@0:küçült', 'isaret', '$yer']]},
    's1-sifir': {c: ['Listenin ilk adı sıfırıncı sırada, sen onu dışarıda bıraktın. Sıfır da olur, eşittir ekle.'], i: [['@0:sıfır', 'isaret', '$yer']]},
    's1-sira': {c: ['Arama emri evet demez, sıra numarası verir. Sonuna, sıfır ya da büyük mü sorusunu ekle.'], i: [['@0:sonuna', 'isaret', '$yer']]},
    's1-main': {c: ['Fonksiyon hazır, ama ona soran yok. Ana işte, duyurudan önce sor. Yetkisi yoksa uyar ve çık.'], i: [['@0:duyurudan', 'isaret', '$yer']]},
    's1-durmuyor': {c: ['Uyarıyı yazıyor ama durmuyor, duyuru yine gidiyor. Uyarının altına çıkış satırını ekle.'], i: [['@0:uyarının', 'isaret', '$yer']]},
    's1-null': {c: ['Komut konsoldan gelirse ortada oyuncu yoktur, kutu boştur. En başa, iki ünlemle biri var mı sorusunu koy.'], i: [['@0:başa', 'isaret', '$yer']]},
    's1-zombi': {c: ['Ad araması tamam! Ama isim etiketi takan zombi geçiyor. Aramadan önce, oyuncu mu diye sor.'], i: [['@0:aramadan', 'isaret', '$yer']]},
    's1-mesaj': {c: ['Ece durdu, ama neden durduğunu bilmiyor. Görevdeki uyarı cümlesini aynen yaz.'], i: [['@0:görevdeki', 'fare', 'gorev'], ['@0:uyarı', 'isaret', '$yer']]},
    's1-genel': {c: ['Bir soruya yanlış cevap veriliyor. Üç soruyu da sor, sonra ana işte yetkisizi durdur. Kırmızı satır hangisi olduğunu söylüyor.'], i: [['@0:kırmızı', 'fare', 'gorev']]},
    's1-ipucu': {c: ['Mutfağın kapısını hatırla. Biri var mı, oyuncu mu, küçük harfli adı listede mi? Üçünü ve işaretiyle bağla.'], i: [['@0:üçünü', 'isaret', '5:']]},
    's1-ipucu2': {c: ['Listede arayan emir, bulamazsa eksi bir verir. Sıfır ya da büyükse, ad listededir.'], i: [['@0:listede', 'fare', '1:YETKILILER']]},
    's1-goster': {gosteri: true, kod: B1, ortam: O1, c: [
      ['Herkese evet diyen satırı siliyorum. Yerine üç soru, biri var mı, oyuncu mu, listede mi.', null, 0.2], ['Duyurudan önce soruyorum. Yetkisi yoksa uyarı ve çıkış.', null, 0.2], ['Ben listedeyim, duyuru gitti!', null, 0.2],
    ], i: [['@0:yerine', 'degistir', 5, 'return true;', YETKI], ['@1:duyurudan', 'ekle', 16, [...ic(KAPI('!yetkiliMi(p)')), ''].join('\n')], ['@2:ben', 'tikla', 'calistir'], ['@2:duyuru', 'fare', 'sohbet']]},
    // 2: gizlemek
    's2-gormez': {c: ['Düğme, oyuncunun ekranında gizli. Oyununu değiştiren biri, basılmış gibi haber yollayabilir.']},
    's2-dogru': {c: ['Evet! Menü yalnız kolaylık. O işe hangi yoldan gelinirse gelinsin, soruyu işin kendisi sormalı.']},
    's2-ad': {c: ['Gizli ad, bir kişi öğrenene kadar gizlidir. Sonra herkes bilir. Sağlam olan ne?']},
    's2-ipucu': {c: ['Düğmeyi görmeyen biri, işi başka bir yoldan başlatabilir mi? Onu düşün.']},
    // 3: varsayılan kapalı
    's3-dogru': {c: ['Kapı ters döndü! Yarın eklediğin komutta işareti unutursan, o komut yalnız sana açılır.'], i: [['@0', 'kutla', 'sohbet'], ['@0:işareti', 'fare', '8:"!hediye"']]},
    's3-ayni': {c: ['Kapı hâlâ yönetici işaretini arıyor, o yüzden hediye herkese açık. Şartı ters çevir, herkes işaretini arasın.'], i: [['@0:şartı', 'isaret', '25:komut.yonetici']]},
    's3-esit': {c: ['Tablonun içinde eşittir olmaz. İşaretin adından sonra iki nokta koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-virgul': {c: ['İşaret ile yapılacak işin arasında bir virgül eksik.'], i: [['@0', 'isaret', '$yer']]},
    's3-hediye': {c: ['Yönetici komutlarından birini de herkese açmışsın. İşaret yalnız yardım ve puan satırlarında kalsın.'], i: [['@0:işaret', 'isaret', '$yer']]},
    's3-ters': {c: ['Şimdi yardım kapalı, yönetici işleri açık. İşaretin olmadığını sormak için, başına değil işareti koy.'], i: [['@0:başına', 'isaret', '$yer']]},
    's3-veya': {c: ['İki sebepten biri yetiyor, açık komut bile yetki istiyor. İkisi birden doğru olunca durdur.'], i: [['@0:ikisi', 'isaret', '$yer']]},
    's3-false': {c: ['Unutulan satırda yanlış yazmaz, hiçbir şey yazmaz. Yanlışa eşit mi diye değil, yok mu diye sor. Başına değil işareti yeter.'], i: [['@0:yanlışa', 'isaret', '$yer']]},
    's3-herkese': {c: ['Bu şart yöneticiyi de durduruyor. Yanına, yetkisi yoksa sorusunu ekle.'], i: [['@0:yanına', 'isaret', '$yer']]},
    's3-elle': {c: ['Unutulan işareti elle koydun, bu komut kapandı. Yarın birini daha unutursun. Kapıyı ters çevir, açık olanı işaretle.'], i: [['@0:kapıyı', 'isaret', '25:komut.yonetici']]},
    's3-kapi': {c: ['İşaretler yerinde! Ama kapı onlara bakmıyor, hâlâ eski işareti arıyor. Şartı ters çevir.'], i: [['@0:şartı', 'isaret', '$yer']]},
    's3-isaret': {c: ['Kapı ters döndü, şimdi hepsi kapalı! Yardım ve puan satırlarına, herkese açık işaretini koy.'], i: [['@0:yardım', 'isaret', '$yer']]},
    's3-biri': {c: ['Az kaldı. Herkese açık olan iki komut var, ikisine de işaret koy. Yardım ve puan.'], i: [['@0:ikisine', 'isaret', '$yer']]},
    's3-genel': {c: ['Kapıda iki şey sor. Herkese açık değil mi, bir de yetkisi yok mu? İkisi de evetse uyar ve çık.'], i: [['@0:kapıda', 'fare', '25:if']]},
    's3-ipucu': {c: ['Odalardaki kapıyı hatırla. Kilitli mi diye değil, açık işareti yok mu diye sormuştuk.'], i: [['@0:açık', 'isaret', '25:komut.yonetici']]},
    's3-ipucu2': {c: ['Yardım ve puan satırlarında, süslü parantezin hemen içine herkese açık işaretini yaz. Ardına virgül koy.'], i: [['@0:yardım', 'fare', '4:{ is'], ['@0:puan', 'fare', '5:{ is']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, c: [
      ['Kapıyı ters çeviriyorum. Herkes işareti yoksa, yetki sor.', null, 0.2], ['Yardım ve puana işareti koyuyorum. Eski işaretlere gerek kalmadı.', null, 0.2], ['Sıfırlamayı deniyorum. Ben yöneticiyim, çalıştı!', null, 0.2],
    ], i: [['@0:ters', 'degistir', 25, 'komut.yonetici', '!komut.herkes'], ['@1:yardım', 'degistir', 4, '{ is', `{ ${HERKES}, is`], ['@1:puana', 'degistir', 5, '{ is', `{ ${HERKES}, is`], ['@1:eski', 'degistir', 6, `${YON}, `, ''], ['@1:gerek', 'degistir', 7, `${YON}, `, ''], ['@2:sıfırlamayı', 'tikla', 'calistir'], ['@2:çalıştı', 'fare', 'sohbet']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-includes', S1('return !!p && p.isPlayer() && YETKILILER.includes(String(p.getName()).toLowerCase());')], ['s1-kutu', S1('return !!p && p.isPlayer() && YETKILILER.indexOf(p) >= 0;')], ['s1-hep', S1('return true;')], ['s1-elle', S1('return !!p && p.isPlayer() && String(p.getName()) === "Oyuncu";')], ['s1-ters', S1(YETKI, 'yetkiliMi(p)')],
      ['s1-kucuk', S1('return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName())) >= 0;')], ['s1-buyuk', S1(YETKI.replace('toLowerCase', 'toUpperCase'))], ['s1-sifir', S1(YETKI.replace('>= 0', '> 0'))], ['s1-sira', S1(YETKI.replace(' >= 0', ''))], ['s1-main', K1(YETKI)], ['s1-durmuyor', S1(YETKI, '!yetkiliMi(p)', UYAR)],
      ['s1-null', S1(YETKI.replace('!!p && ', ''))], ['s1-zombi', S1(`return !!p && ${SOR};`)], ['s1-mesaj', S1(YETKI, '!yetkiliMi(p)', 'p.send("§cOlmaz.");', 'return;')],
      ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', K1(['if (!p || !p.isPlayer()) return false;', '', 'var ad = String(p.getName()).toLowerCase();', '', 'return YETKILILER.indexOf(ad) !== -1;'], ...KAPI('yetkiliMi(p) === false'), '')],
    ],
    2: [['s2-gormez', 0], ['s2-ipucu', [['ipucu']]], ['s2-ad', 2], ['s2-dogru', 1]],
    3: [
      ['s3-ayni', B3], ['s3-esit', K3(['herkes = true', HERKES], SART)], ['s3-virgul', DEG(C3, 'herkes: true, is', 'herkes: true is')], ['s3-hediye', K3([HERKES, HERKES, , , HERKES], SART)], ['s3-ters', K3(YENI, 'komut.herkes && !yetkiliMi(p)')], ['s3-veya', K3(YENI, '!komut.herkes || !yetkiliMi(p)')], ['s3-false', K3(YENI, 'komut.herkes === false && !yetkiliMi(p)')], ['s3-herkese', K3(YENI, '!komut.herkes')],
      ['s3-elle', K3([, , YON, YON, YON], ESKISART)], ['s3-kapi', K3([HERKES, HERKES, YON, YON], ESKISART)], ['s3-isaret', K3(ESKI, SART)], ['s3-biri', K3([HERKES], SART)],
      ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', K3([HERKES, HERKES, YON, YON], 'komut.herkes !== true && !yetkiliMi(p)')],
    ],
  },
});
