// 83. ders: çift ödeme. Soru ile işaret yan yana durur, yarım kalan ödül girişte tamamlanır, para yollarken fark eklenir. Sahne: tek masalı lokanta, pişen ekmek, iki cep. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const ic = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'], KAPI = (sart, ...s) => [`if (${sart})`, '{', ...ic(s), '}'];
/** Blok kutusu: köşeden köşeye */
const DOLU = (blok, [x1, x2], [y1, y2], [z1, z2]) => { const l = [], [id, ...ek] = [blok].flat(); for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([id, x, y, z, ...ek]); return l; };
// ---- 1. adım: işaret sorunun dibinde ----
const KILIC = 'p.giveItem(mappet.createItem("minecraft:diamond_sword", 1));', ISARET = 's.setNumber("sandik_alindi", 1);', AL = 'p.send("§aKılıcını al!");', ACILIYOR = 'p.send("§eSandık açılıyor...");', ZATEN = 'p.send("§cBu sandığı zaten açtın.");', SORU1 = 's.has("sandik_alindi")';
const ZAMAN = (...s) => ['c.scheduleScript(40, function (c2)', '{', ...ic(s), '});'];
const K1 = ({once = [], govde = [ZATEN, 'return;'], ara = [], is = [KILIC, AL]} = {}) => F('main(c)', 'var p = c.getSubject(),', '    s = p.getStates();', '', ...once, ...KAPI(SORU1, ...govde), '', ...ara, ACILIYOR, '', ...ZAMAN(...is));
const B1 = K1({is: [KILIC, ISARET, AL]}), C1 = K1({ara: [ISARET]}), O1 = {ad: 'Oyuncu', defterGoster: true};
// ---- 3. adım: kendine para yollama ----
const TANIM = ['if (!hedef) { p.send("§cBöyle bir oyuncu yok."); return; }'], KENDI = 'if (hedef.isSame(p)) { p.send("§cKendine yollayamazsın."); return; }', TAM = 'if (!(n >= 1) || n % 1 !== 0) { p.send("§cMiktar tam sayı olmalı."); return; }', YETMEZ = '{ p.send("§cAltının yetmiyor."); return; }';
const OKU = ['', 'var benim = p.getStates().getNumber("altin"),', '    onun = hedef.getStates().getNumber("altin");', '', `if (benim < n) ${YETMEZ}`], YAZ = ['p.getStates().setNumber("altin", benim - n);', 'hedef.getStates().setNumber("altin", onun + n);'], TAZE = [`if (p.getStates().getNumber("altin") < n) ${YETMEZ}`], EKLE = ['p.getStates().add("altin", -n);', 'hedef.getStates().add("altin", n);'];
const K3 = ({kendi = [KENDI], tam = [TAM], oku = TAZE, yaz = EKLE} = {}) => F('main(c)', 'var p = c.getSubject(),', '    parca = String(c.getValue("message")).split(" ");', '', 'if (parca[0] !== "!gonder") return;', '', 'c.cancel();', '', 'var hedef = c.getServer().getPlayer(parca[1] || ""),', '    n = Number(parca[2]);', '', ...TANIM, ...kendi, ...tam, ...oku, '', ...yaz, 'p.send("§aGitti! Kalan: §f" + p.getStates().getNumber("altin"));');
const B3 = K3({kendi: [], oku: OKU, yaz: YAZ}), C3 = K3(), O3 = {ad: 'Oyuncu', tetik: 'sohbet', mesaj: '!gonder Oyuncu 30', oyuncular: ['Ece'], defter: {altin: 100}, defterGoster: true};
// ---- Gösteriler: düğmeyle basılan fırın, kapı ve sandık. Kod '@0' işinde yüklenir, düğme main'i çalıştırır ----
const BAS = (fn = 'main') => ['panelbas', `fonk/${fn}`], ONUMDE = {x: 0.5, z: 0.5, yon: 0, egim: 8};
const FIRINLAR = [...DOLU('brick_block', [-2, 2], [64, 66], [5, 5]), ['furnace', 0, 64, 4, 2], ['lit_furnace', 0, 65, 4, 2], ['hay_block', 2, 64, 4], ['planks', -2, 64, 4]];
const PIS = 'p.giveItem(mappet.createItem("minecraft:bread", 1));', EKMEKISARET = 's.setNumber("ekmek", 1);', PISIYOR = 'p.send("§eEkmek pişiyor...");', ALMIS = 'if (s.has("ekmek")) return p.send("§cEkmeğini aldın.");';
const FIRIN = (ara, son) => F('main(c)', 'var p = c.getSubject(),', '    s = p.getStates();', '', ALMIS, ...ara, '', PISIYOR, '', 'c.scheduleScript(60, function ()', '{', ...ic([PIS, ...son]), '});');
const OFIRIN = {ad: 'Efe', tetik: 'sohbet', bloklar: FIRINLAR, varliklar: [], defterGoster: true, kontrol: [['fonk', 'main', 'Fırına dokun']]};
const YARIM = (ver, giris) => [...F('main(c)', 'var p = c.getSubject(),', '    s = p.getStates();', '', ALMIS, '', EKMEKISARET, 'c.scheduleScript(60, function () { ver(p); });'), '', ...F('ver(p)', PIS, ...ver), '', ...F('girdi(c)', 'var p = c.getSubject(),', '    hal = p.getStates().getNumber("ekmek");', '', ...giris)];
const HOS = 'p.send("§7Hoş geldin!");', TAMAMLA = 'if (hal === 1) ver(p);', VERILDI = 'p.getStates().setNumber("ekmek", 2);';
const OYARIM = {...OFIRIN, olaylar: {player_login: 'girdi'}, kontrol: [['fonk', 'main', 'Fırına dokun'], ['kapat', 5, 'Sunucuyu yeniden aç']]};
const ECE = {ad: 'Ece', x: -0.9, z: 4, yaw: 180}, KARSI = {x: 0.5, z: 0.5, yon: 12, egim: 4};
const KALP = F('main(c)', 'var p = c.getSubject(),', '    m = String(c.getValue("message")).split(" "),', '    hedef = c.getServer().getPlayer(m[1] || "");', '', 'if (m[0] !== "!kalp" || !hedef) return;', '', 'c.cancel();', 'c.send("§d" + p.getName() + " kalp yolladı: " + hedef.getName());');
const SEKER = (yaz) => [...F('main(c)', 'var s = c.getSubject().getStates(),', '    eski = s.getNumber("seker");', '', 'c.scheduleScript(40, function ()', '{', `    ${yaz}`, '});'), '', ...F('odul(c)', 'c.getSubject().getStates().add("seker", 50);')], ESKIYAZ = 's.setNumber("seker", eski - 10);', FARK = 's.add("seker", -10);';
const TAKAS = F('main(c)', 'var s = c.getSubject().getStates(),', '    odun = s.getNumber("odun"),', '    elma = s.getNumber("elma");', '', 'if (odun < 5) return;', '', 's.add("odun", -5);', 's.setNumber("elma", elma + 1);', 's.setNumber("son_takas", Date.now());');
const DUVAR = [...DOLU('stonebrick', [-3, 3], [64, 67], [5, 5]).filter(([, x, y]) => !(x === 0 && y < 66)), ['planks', 0, 64, 5, 5], ['planks', 0, 65, 5, 5], ['glowstone', -1, 66, 4], ['glowstone', 1, 66, 4]];
const OSEKER = {ad: 'Efe', tetik: 'sohbet', bloklar: DUVAR, varliklar: [], defter: {seker: 20}, defterGoster: true, kontrol: [['fonk', 'main', 'Kapıya dokun'], ['fonk', 'odul', 'Görev ödülü: +50']]};
// ---- Tahta: lokanta ----
const LOKANTA = [...DOLU('air', [-13, 13], [64, 72], [0, 20]), ...DOLU('planks', [-7, 7], [63, 63], [2, 9]), ...DOLU('quartz_block', [-7, 7], [64, 68], [9, 9]), ...DOLU(['wool', 14], [-7, 7], [68, 68], [8, 8]), ...DOLU('bookshelf', [-6, -5], [64, 65], [8, 8]), ...DOLU(['furnace', 2], [5, 6], [64, 65], [8, 8]), ['glowstone', -3, 67, 8], ['glowstone', 3, 67, 8]];
const MASA = (renk) => [0, 1].flatMap((x) => [['planks', x, 64, 6, 5], ['carpet', x, 65, 6, renk]]), LEVHA = [...MASA(14), ['standing_sign', 0, 65, 6, 8]];
const ALT = {x: 210, w: 1500};

export default ders({
  slug: 'cift-odeme', no: 83, seviye: 'zor', baslik: 'Çift ödeme',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kod: C1, ortam: {...O1, tetik: 'sohbet', bloklar: [['chest', 0, 64, 4], ...DOLU('stonebrick', [-1, 1], [64, 65], [5, 5]), ['glowstone', -1, 64, 4], ['glowstone', 1, 64, 4]], varliklar: [], kontrol: [['fonk', 'main', 'Sandığa dokun']]}, duzen: 'oyun', on: 0.9, art: 1.6, c: [
      ['Sandığa üst üste dört kez dokunuyorum. Biraz bekle.', null, 0.2], ['Yalnız bir kılıç çıktı!', null, 1],
    ], i: [['@0', 'kamera', ONUMDE, 0.8], ...['@0:üst', '@0:dört', '@0:dokunuyorum', '@0:dokunuyorum+8'].map((z) => [z, ...BAS()]), ['@1:kılıç', 'kutla', 'hotbar']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: C3, ortam: {...O3, mesaj: undefined, oyuncular: [ECE]}, duzen: 'oyun', on: 0.5, art: 1.2, c: [
      ['Şimdi kendime otuz altın yolluyorum. Kendine yollayamazsın, dedi. Param ne azaldı, ne çoğaldı.', null, 0.2],
    ], i: [['@0', 'kamera', KARSI, 0.8], ['@0', 'sohbet'], ['@0:otuz', 'sohbetyaz', '!gonder Oyuncu 30'], ['@0:kendine', 'fare', 'sohbet'], ['@0:param', 'fare', 'defter'], ['@0:çoğaldı', 'kutla', 'defter']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Sunucularda para çoğaltanların çoğu, hile programı kullanmaz. Düğmeye iki kez basar.',
      'Bugün iki basışa tek ödül vereceksin. Yarım kalan ödülü kurtaracak, kendine para yollayanı durduracaksın.',
    ], perde: {gorsel: GIRIS(83, 'Zor', 'Çift ödeme', [['İki basış, tek ödül', '@1:iki'], ['Yarım kalan ödül', '@1:yarım'], ['Kendine para yollayan', '@1:kendine']])}},
    {ad: 'lokanta', kisim: 'anlat', bolum: 'Tek masa, iki müşteri', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 1.2, c: [
      'Lokantada tek masa kalmış. Garson bakıyor, masa boş. Müşteriyi çağırmaya gidiyor.',
      'O yoldayken öteki garson da bakıyor. Masa hâlâ boş görünüyor! İkisi de müşterisiyle geldi. Tek masa, iki müşteri.',
      'Garson, boş olduğunu gördüğü anda rezerve levhasını koymalıydı. Müşteri sonra gelsin, masa artık kapalı.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 310, y: 30, w: 1300, h: 740, ad: 'Lokanta', gir: 2, bak: [[0, 1, 1.1, 0, 7]], ek: [[0, [...LOKANTA, ...MASA(0)]], ['@2:levhasını', LEVHA]],
        canlilar: [
          {tur: 'villager', ad: '1. garson', x: -4, z: 5.6, yon: 0, bit: '@2', yol: [['@0:garson', -4, 5.6], ['@0:bakıyor', -1.2, 5.4], ['@0:müşteriyi', -1.2, 5.4], ['@0:gidiyor+10', -7, 5], ['@1:ikisi', -7, 5], ['@1:geldi', -2.6, 5.8]]},
          {tur: 'player', ad: 'Ece', x: -8, z: 5, yon: 0, bas: '@1:ikisi', bit: '@2', unlem: '@1:tek', yol: [['@1:ikisi', -7.4, 4.8], ['@1:geldi', -1, 5]]},
          {tur: 'villager', ad: '2. garson', x: 7.4, z: 5, yon: 0, bas: '@0:gidiyor', bit: '@2', yol: [['@1', 7.4, 5], ['@1:bakıyor', 3.2, 5.4], ['@1:görünüyor', 3.2, 5.4], ['@1:görünüyor+18', 7.6, 5], ['@1:ikisi+6', 7.6, 5], ['@1:geldi+6', 4.4, 5.8]]},
          {tur: 'player', ad: 'Can', x: 8.4, z: 5, yon: 0, bas: '@1:ikisi', bit: '@2', unlem: '@1:tek', yol: [['@1:ikisi+6', 8.4, 4.8], ['@1:geldi+6', 2.9, 5]]},
          {tur: 'villager', ad: '1. garson', x: -4, z: 5.6, yon: 0, bas: '@2', yol: [['@2', -4, 5.6], ['@2:gördüğü', -1.2, 5.4], ['@2:koymalıydı', -1.2, 5.4], ['@2:müşteri', -7, 5], ['@2:sonra', -7, 5], ['@2:artık', -2.6, 5.8]]},
          {tur: 'villager', ad: '2. garson', x: 7.4, z: 5, yon: 0, bas: '@2:levhasını', yol: [['@2:levhasını', 7.4, 5], ['@2:koymalıydı', 3.2, 5.4], ['@2:gelsin', 3.2, 5.4], ['@2:kapalı', 7.4, 5]]},
          {tur: 'player', ad: 'Ece', x: -8, z: 5, yon: 0, bas: '@2:sonra', yol: [['@2:sonra', -7.4, 4.8], ['@2:artık', -1, 5]]},
        ]},
      ...[['Masa boş mu? Boş', '@0:masa', '@1:hâlâ', 'yesil'], ['Hâlâ boş görünüyor', '@1:hâlâ', '@1:tek', 'sari'], ['Tek masa, iki müşteri', '@1:tek', '@2', 'pembe'], ['Masa boş mu? Boş', '@2', '@2:levhasını', 'yesil'], ['Rezerve!', '@2:levhasını', undefined, 'yesil']].map(([yazi, an, son, r]) => ({t: 'buyuk', ...ALT, y: 825, yazi, punto: 115, r, an, son: son && `${son}-4`})),
    ]}},
    {ad: 'firin', kisim: 'anlat', gosteri: true, adim: 1, kod: FIRIN([], [EKMEKISARET]), ortam: {...OFIRIN, seviye: 1}, duzen: 'esit', on: 0.5, art: 1.4, c: [
      'Bu fırın, kişi başı bir ekmek veriyor. Ekmek üç saniyede pişiyor, aldı işareti de o zaman konuyor.',
      ['Üst üste üç kez dokunuyorum. Pişiyor, pişiyor, pişiyor. Bekle bakalım.', null, 0.3], ['Üç ekmek birden geldi!', null, 0.9],
    ], i: [['@0:ekmek', 'fare', '12:giveItem'], ['@0:işareti', 'fare', '13:setNumber'], ['@0:işareti', 'isaret', '13:s.setNumber', '@1'], ['@1', 'duzen', 'oyun'], ['@1', 'kamera', ONUMDE, 0.6], ['@1:üst', ...BAS()], ['@1:üç', ...BAS()], ['@1:dokunuyorum', ...BAS()], ['@2:üç', 'fare', 'hotbar']]},
    {ad: 'iki', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 1.2, c: [
      'İki basışı yan yana koyalım. Birinci basış soruyor. Aldı mı? Hayır. Beklemeye başlıyor.',
      'İşaret daha konmadı. İkinci basış soruyor, cevap yine hayır. Boşluk, soru ile işaretin arasında.',
      'İşareti sorunun hemen altına çek. İkinci basış geldiğinde cevap artık evet, kapıda kalıyor.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 270, y: 130, w: 660, baslik: '1. basış', gir: 4, gizle: '@2-4', isler: [['Aldı mı? Hayır', '@0:aldı'], ['3 saniye bekle', '@0:beklemeye'], ['Ekmeği ver', '@0:başlıyor'], ['İşaretle', '@0:başlıyor+8']], okuma: [[1, '@0:aldı'], [2, '@0:beklemeye'], [4, '@1:işaret']]},
      {t: 'kagit', x: 990, y: 130, w: 660, baslik: '2. basış', gir: '@1', goster: '@1', gizle: '@2-4', isler: [['Aldı mı? Hayır', '@1:soruyor'], ['3 saniye bekle', '@1:hayır'], ['Bir ekmek daha!', '@1:hayır+10']], okuma: [[1, '@1:soruyor'], [3, '@1:boşluk']]},
      {t: 'kagit', x: 270, y: 130, w: 660, baslik: '1. basış', gir: '@2', goster: '@2', isler: [['Aldı mı? Hayır', '@2'], ['İşaretle', '@2:işareti'], ['3 saniye bekle', '@2:altına'], ['Ekmeği ver', '@2:altına+8']], okuma: [[1, '@2'], [2, '@2:altına']]},
      {t: 'kagit', x: 990, y: 130, w: 660, baslik: '2. basış', gir: '@2:ikinci', goster: '@2:ikinci', isler: [['Aldı mı? Evet', '@2:evet'], ['Geri dön', '@2:kapıda']], okuma: [[1, '@2:evet'], [2, '@2:kapıda']]},
      {t: 'buyuk', y: 800, yazi: 'Aradaki boşluk: 3 saniye', punto: 115, r: 'pembe', an: '@1:boşluk', son: '@2-4'}, {t: 'buyuk', y: 800, yazi: 'Boşluk kapandı', punto: 115, r: 'yesil', an: '@2:artık'},
    ]}},
    {ad: 'firin2', kisim: 'anlat', gosteri: true, adim: 1, kod: FIRIN([], [EKMEKISARET]), ortam: {...OFIRIN, seviye: 2}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      ['İşareti beklemenin içinden alıp, sorunun altına taşıyorum.', null, 0.2],
      ['Yine üç kez dokunuyorum. İlki geçti, ötekiler kapıda kaldı.', null, 0.3], ['Üç dokunuş, tek ekmek!', null, 0.9],
    ], i: [['@0:içinden', 'kod', FIRIN([], [])], ['@0:altına', 'ekle', 6, `    ${EKMEKISARET}`], ['@1', 'duzen', 'oyun'], ['@1', 'kamera', ONUMDE, 0.6], ['@1:üç', ...BAS()], ['@1:dokunuyorum', ...BAS()], ['@1:ilki', ...BAS()], ['@1:ötekiler', 'fare', 'sohbet'], ['@2:tek', 'kutla', 'hotbar']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu sandık iki saniyede açılıyor, işareti yine en sonda.',
      'İşaret satırını oradan al, sorunun hemen altına koy. Sonra çalıştıra üst üste bas.',
    ], i: [['@0:işareti', 'fare', '17:setNumber'], ['@0:işareti', 'isaret', '17:s.setNumber'], ['@1:sorunun', 'fare', '10:}'], ['@1:çalıştıra', 'fare', 'calistir']]},
    // ---- Yarım kalan ödül ----
    {ad: 'yarim', kisim: 'anlat', bolum: 'Yarım kalan ödül', gosteri: true, adim: 1, kod: YARIM([], [HOS]), ortam: {...OYARIM, seviye: 3}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      ['Fırın artık sağlam. Ama ekmek pişerken sunucu kapanırsa ne olur? Dokunuyorum, hemen kapatıyorum.', null, 0.2],
      ['Geri döndüm. İşaret yerinde, ekmek yok. Yeniden dokunuyorum. Ekmeğini aldın, diyor!', null, 0.3],
    ], i: [['@0:fırın', 'fare', '8:setNumber'], ['@0:kapanırsa', 'duzen', 'oyun'], ['@0:kapanırsa', 'kamera', ONUMDE, 0.6], ['@0:dokunuyorum', ...BAS()], ['@0:hemen', 'panelbas', 'kapat/5'], ['@1:işaret', 'fare', 'defter'], ['@1:ekmek', 'fare', 'hotbar'], ['@1:dokunuyorum', ...BAS()], ['@1:ekmeğini', 'fare', 'sohbet']]},
    {ad: 'soru', soru: 2, duzen: 'soru', on: 0.4, c: ['İşareti öne aldın, bu kez ödül yolda kaldı. Hangi yol daha doğru?']},
    {ad: 'yarim2', kisim: 'anlat', gosteri: true, adim: 3, kod: YARIM([], [HOS]), ortam: {...OYARIM, seviye: 4}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'İşaretin iki hali olsun. Bir, hazırlanıyor. İki, verildi.',
      ['Ekmeği verince iki yazıyorum. Oyuncu girince de, birde kalmışsa ekmeğini tamamlıyorum.', null, 0.2],
      ['Dokunuyorum, sunucuyu kapatıyorum. Döndüm, ekmek geldi! Defterde de iki yazıyor.', null, 0.3],
    ], i: [['@0:bir', 'fare', '8:1'], ['@0:hazırlanıyor', 'isaret', '8:s.setNumber("ekmek", 1)', '@1'], ['@1:verince', 'ekle', 14, `    ${VERILDI}`], ['@1:girince', 'degistir', 23, HOS, TAMAMLA], ['@2', 'duzen', 'oyun'], ['@2', 'kamera', ONUMDE, 0.6], ['@2:dokunuyorum', ...BAS()], ['@2:sunucuyu', 'panelbas', 'kapat/5'], ['@2:ekmek', 'fare', 'hotbar'], ['@2:defterde', 'kutla', 'defter']]},
    // ---- Kendine para yollama ----
    {ad: 'cep', kisim: 'anlat', bolum: 'Kendine para yollama', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.4, art: 1.2, c: [
      'Sağ cebindeki otuz lirayı sol cebine koy. Zengin oldun mu? Olmadın, para yine senin.',
      'Para yollayan kod ise iki tarafı ayrı ayrı okuyor. Benim yüz, onun da yüz. Oysa kendine yollarken ikisi aynı defter!',
      'Deftere yetmiş yazıyor, sonra üstüne yüz otuz. Son yazan kalır. Otuz altın yoktan geldi!',
    ], perde: {gorsel: [
      ...[['Sağ cep', 460, [[4, '100'], ['@0:koy', '70']], 'mavi'], ['Sol cep', 1060, [[4, '0'], ['@0:koy+12', '30']], 'yesil']].map(([ad, x, deger, r]) => ({t: 'kutu', x, y: 200, boy: 400, ad, r, gir: 4, gizle: '@1-4', deger})), {t: 'buyuk', y: 850, yazi: 'Toplam yine 100', punto: 120, r: 'yesil', an: '@0:olmadın', son: '@1-4'},
      ...[['benim', 450, [['@1:yüz', '100']], 'mavi', '@1:iki'], ['onun', 810, [['@1:yüz#2', '100']], 'yesil', '@1:iki+6'], ['defter', 1170, [['@1', '100'], ['@2:yetmiş', '70'], ['@2:yüz', '130']], 'turuncu', '@1']].map(([ad, x, deger, r, gir]) => ({t: 'kutu', x, y: 240, boy: 300, ad, r, gir, goster: gir, deger})),
      {t: 'buyuk', y: 830, yazi: 'İkisi aynı defter', punto: 115, r: 'sari', an: '@1:oysa', son: '@2-4'}, {t: 'buyuk', y: 830, yazi: '100 - 30 = 70', kod: true, punto: 105, r: 'mavi', an: '@2:yetmiş', son: '@2:yüz-4'}, {t: 'buyuk', y: 830, yazi: '100 + 30 = 130', kod: true, punto: 105, r: 'pembe', an: '@2:yüz', alt: 'son yazan kalır', altAn: '@2:son'},
    ]}},
    {ad: 'kalp', kisim: 'anlat', gosteri: true, adim: 3, kod: KALP, ortam: {ad: 'Efe', tetik: 'sohbet', oyuncular: [ECE], varliklar: []}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Bu komut kalp yolluyor. Ece’ye yolluyorum, güzel. Kendime yolluyorum, o da gidiyor!', null, 0.2],
      ['Hedef benimle aynı kişi mi diye soruyorum. Bunu eşittirle sorma, sunucu aynı oyuncuyu her seferinde yeni bir kutuda verebilir.', null, 0.2],
      ['Yine kendime yolluyorum. Kendine olmaz, diyor.', null, 0.3],
    ], i: [['@0', 'sohbet'], ['@0', 'kamera', KARSI, 0.6], ['@0:yolluyorum', 'sohbetyaz', '!kalp Ece'], ['@0:kendime', 'sohbetyaz', '!kalp Efe'], ['@0:gidiyor', 'fare', 'sohbet'], ['@1:aynı', 'ekle', 9, ic(KAPI('hedef.isSame(p)', 'p.send("§cKendine olmaz.");', 'return;')).join('\n')], ['@1:eşittirle', 'fare', '10:isSame'], ['@1:eşittirle', 'isaret', '10:hedef.isSame(p)', '@2'], ['@2:kendime', 'sohbetyaz', '!kalp Efe'], ['@2:kendine', 'kutla', 'sohbet']]},
    {ad: 'eski', kisim: 'anlat', gosteri: true, adim: 3, kod: SEKER(ESKIYAZ), ortam: {...OSEKER, seviye: 1}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Bir tuzak daha var. Bu kapı on şeker alıyor. Şekeri baştan okuyor, iki saniye sonra eskisinin üstüne yazıyor.',
      ['Kapıya dokunuyorum. Beklerken görevden elli şeker geldi, yetmiş oldu.', null, 0.3], ['On kaldı! Ödülüm silindi.', null, 1],
    ], i: [['@0:baştan', 'fare', '4:eski'], ['@0:üstüne', 'fare', '8:setNumber'], ['@0:üstüne', 'isaret', '8:s.setNumber("seker", eski - 10)', '@1'], ['@1', 'duzen', 'oyun'], ['@1', 'kamera', ONUMDE, 0.6], ['@1:dokunuyorum', ...BAS()], ['@1:beklerken', ...BAS('odul')], ['@1:yetmiş', 'fare', 'defter'], ['@2:on', 'isaret', 'defter', '@son']]},
    {ad: 'eski2', kisim: 'anlat', gosteri: true, adim: 3, kod: SEKER(ESKIYAZ), ortam: {...OSEKER, seviye: 2}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      ['Kumbaranın üstündeki sayıyı silip yeniden yazma. İçinden para al. Kodda da öyle, yalnız farkı ekliyorum. Eksi on.', null, 0.2],
      ['Yine dokunuyorum, yine ödül geldi. Biraz bekle.', null, 0.3], ['Altmış! İkisi de sayıldı.', null, 1.1],
    ], i: [['@0:yalnız', 'degistir', 8, ESKIYAZ, FARK], ['@1', 'duzen', 'oyun'], ['@1', 'kamera', ONUMDE, 0.6], ['@1:dokunuyorum', ...BAS()], ['@1:ödül', ...BAS('odul')], ['@1:geldi', 'fare', 'defter'], ['@2:altmış', 'kutla', 'defter']]},
    {ad: 'dokun', gosteri: true, adim: 3, kod: TAKAS, ortam: {ad: 'Efe'}, duzen: 'kod', c: ['Küçük bir deneme. Bu takas, beş odun alıp bir elma veriyor. Bir satır, önceden okuduğu eski sayıyı geri yazıyor. Hangisi? Üstüne dokun.'],
      dokun: {dogru: ['10:s.setNumber("elma", elma + 1);'], yakin: ['11:s.setNumber("son_takas", Date.now());'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yeni', baska: 'dokun-uzak'}}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Bu kod iki sayıyı baştan okuyor, sonra eskilerinin üstüne yazıyor.',
      'Hedef oyuncunun kendisiyse söyle ve çık. Parayı da geri yazma. Birinden eksilt, ötekine ekle.',
    ], i: [['@0:baştan', 'fare', '16:benim'], ['@0:üstüne', 'fare', '21:setNumber'], ['@1:hedef', 'fare', '13:if (!hedef)'], ['@1:söyle', 'fare', 'gorev'], ['@1:geri', 'isaret', '21:setNumber'], ['@1:ekle', 'fare', '22:setNumber']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Soru ile işaret yan yana dursun, arada boşluk kalmasın.',
      'Yarım kalan ödül, girişte tamamlansın.',
      'Eski sayıyı geri yazma, farkı ekle. Bir de her zaman sor, ya ikisi aynı kişiyse?',
      'Para yer değiştirir, ama toplam değişmez. Önceki ve sonraki toplamı karşılaştırırsan, bugünkü bütün hataları yakalarsın.',
    ], perde: {gorsel: OZET([['Sor, hemen işaretle', '@0:soru'], ['Yarım kalanı girişte tamamla', '@1'], ['Eski sayıyı yazma, farkı ekle', '@2'], ['Ya ikisi aynı kişiyse?', '@2:ya'], ['Toplam hiç değişmez', '@3:toplam']], 68)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık kaç kez basılırsa basılsın, kasan şaşmıyor. Eline sağlık! Sıradaki derste, yardımcılarına hangi anahtarları vereceğini güvenlik panelinde seçeceksin.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-genel'},
      durum: [
        {kod: 'giveItem[^\\n]*\\n\\s*s\\.setNumber\\("sandik_alindi", 1\\);\\n\\s*p\\.send', ad: 's1-ayni'}, {hata: null, yok: 'giveItem', ad: 's1-kilicsiz', yer: '~c.scheduleScript', yazi: 'Kılıcı veren satır burada olmalı'}, {hata: null, yok: 'setNumber\\(', ad: 's1-silindi', yer: '~sandik_alindi'}, {hata: null, kod: 'setNumber\\("(?!sandik_alindi")', ad: 's1-ad', yer: '~setNumber', yazi: 'Aynı ad: "sandik_alindi"'},
        {hata: null, kod: 'setNumber\\([\\s\\S]*s\\.has\\(', ad: 's1-once', yer: '~s.setNumber'}, {hata: null, kod: 's\\.has\\([^)]*\\)\\)\\s*\\{[^}]*setNumber', ad: 's1-icinde', yer: '~s.setNumber'}, {hata: null, kod: 'scheduleScript\\([\\s\\S]*setNumber', ad: 's1-bekleyen', yer: '~s.setNumber'}, {hata: null, yok: 's\\.has\\(', ad: 's1-sorusuz', yer: '~s.setNumber'}, {neden: 'söylenmedi', ad: 's1-mesaj', yer: '~p.send'},
      ],
    },
    2: {soru: ['s2-sonra', 's2-dogru', 's2-yonetici'], ipucu: ['s2-ipucu']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-genel', hicsohbet: 's3-genel'},
      durum: [
        {hata: null, neden: '"benim" is not defined', ad: 's3-benim', yer: '~benim', yazi: 'p.getStates().getNumber("altin")'}, {hata: null, neden: '"onun" is not defined', ad: 's3-benim', yer: '~onun'}, {hata: null, kod: 'add\\("altin",\\s*(benim|onun)', ad: 's3-eskiadd', yer: '~add("altin", ', yazi: 'Yalnız fark: -n ya da n'},
        {hata: null, kod: 'if\\s*\\(\\s*(hedef\\s*=\\s*p|p\\s*=\\s*hedef)\\s*\\)', ad: 's3-esittir', yer: '~if (hedef = p', yazi: 'hedef.isSame(p)'}, {hata: null, kod: '!\\s*(hedef\\.isSame\\(p|p\\.isSame\\(hedef)', ad: 's3-ters', yer: '~isSame', yazi: 'Baştaki ! kalksın'}, {hata: null, kod: 'kendine yollayamazsın[^\\n]*(\\n(?!\\s*return)|;\\s*\\}\\s*$)', yok: 'kendine yollayamazsın[^\\n]*return|return\\s+p\\.send\\("[^"]*kendine', ad: 's3-durmuyor', yer: '~yollayamazsın', yazi: 'Ardına return; ister'},
        {neden: 'eksi miktarla', ad: 's3-eksi', yer: '~n = Number'}, {hata: null, kod: 'add\\("altin"', neden: 'sende ', ad: 's3-isaret', yer: '~add("altin"', yazi: 'p: -n, hedef: n'}, {hata: null, kod: 'setNumber\\("altin"', yok: 'isSame|hedef\\s*={2,3}\\s*p|getName\\(\\)[^\\n]*={2,3}', ad: 's3-ayni'},
        {neden: 'yerine add kullan', ad: 's3-add', yer: '~setNumber', yazi: 'add("altin", -n)', iyi: true}, {neden: 'söylenmedi', kod: 'isSame|hedef\\s*={2,3}\\s*p', ad: 's3-mesaj', yer: '~isSame'}, {neden: 'söylenmedi', ad: 's3-sor', yer: '~if (!hedef)', yazi: 'Altına: hedef.isSame(p)', iyi: true},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! O elma sayısı baştan okunmuştu. Araya bir ödül girerse silinir. Burada da farkı ekle, artı bir.'], i: [['@0:baştan', 'fare', '5:elma'], ['@0:farkı', 'fare', '10:setNumber']]},
    'dokun-yeni': {c: ['Bu satır yeni bir sayı yazıyor, eski sayıya bağlı değil. Eski kutuyu kullanan yazma satırını bul.'], i: [['@0:yeni', 'fare', '11:Date.now']]},
    'dokun-uzak': {c: ['Yazma işini yapan satırlar aşağıda. Hangisi, yukarıda okunan kutuyu kullanıyor?'], i: [['@0:aşağıda', 'odak', [9, 10, 11]]]},
    // 1: işaret sorunun dibinde
    's1-dogru': {c: ['İşaret artık sorunun dibinde, beş kez de bassan bir kılıç! Zaten açtın diyorsa, işaret eski denemenden kaldı. Dünyayı sıfırla, yeniden bas.'], i: [['@0', 'kutla', 'hotbar'], ['@0:işaret#2', 'fare', 'defter']]},
    's1-ayni': {c: ['İşaret hâlâ iki saniyelik beklemenin içinde. O satırı al, sorunun hemen altına taşı.'], i: [['@0:satırı', 'isaret', '17:s.setNumber']]},
    's1-kilicsiz': {c: ['Kılıcı veren satır da gitmiş. O, beklemenin içinde kalsın. Yalnız işaret satırı taşınacak.'], i: [['@0', 'isaret', '$yer']]},
    's1-silindi': {c: ['İşaret satırı silinmiş, sandık kimseyi hatırlamıyor. Onu sorunun hemen altına yaz.'], i: [['@0:sorunun', 'isaret', '$yer']]},
    's1-ad': {c: ['Soru bir sayfaya bakıyor, işaret başka bir sayfaya konuyor. İkisinin adı aynı olsun.'], i: [['@0:işaret', 'isaret', '$yer']]},
    's1-once': {c: ['İşareti sorudan önceye koymuşsun. İlk gelen bile, zaten açtın cevabını alıyor. Sorunun altına indir.'], i: [['@0:altına', 'isaret', '$yer']]},
    's1-icinde': {c: ['İşaret, zaten açanları çeviren parçanın içinde kalmış. Kapanan süslü parantezin altına indir.'], i: [['@0', 'isaret', '$yer']]},
    's1-bekleyen': {c: ['İşaret hâlâ beklemenin içinde, iki saniye geç konuyor. İkinci basış o arada geçiyor. Beklemeden önceye taşı.'], i: [['@0', 'isaret', '$yer']]},
    's1-sorusuz': {c: ['İşaret konuyor ama ona bakan soru gitmiş. Deftere, bu sandık alındı mı diye soran şartı geri koy.'], i: [['@0:işaret', 'isaret', '$yer']]},
    's1-mesaj': {c: ['Kılıç bir tane, güzel! Ama geri dönen oyuncu nedenini öğrenmiyor. Zaten açtın yazısını geri koy.'], i: [['@0:zaten', 'isaret', '$yer']]},
    's1-genel': {c: ['Kılıç sayısı tutmuyor. Sıra şöyle olsun. Sor, işaretle, bekle, kılıcı ver.'], i: [['@0:sıra', 'fare', 'gorev']]},
    's1-ipucu': {c: ['Garsonu hatırla. Masanın boş olduğunu gördüğü anda levhayı koymalıydı. Senin levhan, işaret satırı.'], i: [['@0:işaret', 'isaret', '17:']]},
    's1-ipucu2': {c: ['İşaret satırını kes. Zaten açtın diyen parçanın kapanan süslü parantezinden sonra, yeni bir satıra yapıştır.'], i: [['@0:kapanan', 'fare', '10:']]},
    's1-goster': {gosteri: true, kod: B1, ortam: O1, c: [
      ['İşaret satırını beklemenin içinden alıyorum. Sorunun hemen altına koyuyorum.', null, 0.2], ['Çalıştırıyorum. İşaret anında deftere geldi. Kılıç iki saniye sonra çıkıyor.', null, 0.2],
    ], i: [['@0:işaret', 'fare', '17:setNumber'], ['@0:alıyorum', 'kod', K1()], ['@0:hemen', 'ekle', 11, `    ${ISARET}`], ['@1', 'sohbet'], ['@1:işaret', 'fare', 'defter'], ['@1:kılıç', 'fare', 'hotbar']]},
    // 2: yarım kalan
    's2-sonra': {c: ['O zaman boşluk geri gelir, iki kez basan yine iki ödül alır. İşaret önde kalsın, ama yarım kaldığı da belli olsun.']},
    's2-dogru': {c: ['Evet! Bir, hazırlanıyor. İki, verildi. Birde kalan ödül hem görünür, hem de bir kez tamamlanır.']},
    's2-yonetici': {c: ['Yönetici, ödülün verilip verilmediğini nereden bilecek? Bunu deftere yazan bir yol ara.']},
    's2-ipucu': {c: ['İşaret yalnız var ya da yok olmak zorunda değil. Ödülün hangi durumda kaldığını da söyleyebilir.']},
    // 3: kendine para yollama
    's3-dogru': {c: ['Kendine yollayan artık para basamıyor! Ece’ye yollayınca da birinden çıkan, ötekine giriyor. Toplam hep aynı.'], i: [['@0', 'kutla', 'defter']]},
    's3-ayni': {c: ['Yüz altınla kendine otuz yolladın, yüz otuz oldu! Hedefi bulduktan sonra, kendisi mi diye sor.'], i: [['@0', 'fare', 'defter'], ['@0:hedefi', 'isaret', '13:if (!hedef)']]},
    's3-benim': {c: ['Bu kutuyu sildin, ama bir satır hâlâ ona bakıyor. Oraya, defterden o an okuyan emri yaz.'], i: [['@0:satır', 'isaret', '$yer']]},
    's3-eskiadd': {c: ['Ekleme emrine bütün parayı vermişsin, eskisinin üstüne biniyor. Yalnız farkı ver. Birine eksi, ötekine artı.'], i: [['@0:farkı', 'isaret', '$yer']]},
    's3-esittir': {c: ['Tek eşittir sormaz, kutunun içini değiştirir. Onun yerine, aynı kişi mi emrini kullan.'], i: [['@0', 'isaret', '$yer']]},
    's3-ters': {c: ['Tam tersi oluyor, Ece’ye yollayamıyorsun. Aynı kişi mi sorusunun başındaki değil işaretini kaldır.'], i: [['@0:sorusunun', 'isaret', '$yer']]},
    's3-durmuyor': {c: ['Uyarıyı yazıyor ama durmuyor, para yine gidiyor. Uyarının ardına çıkışı ekle.'], i: [['@0:uyarının', 'isaret', '$yer']]},
    's3-eksi': {c: ['Eksi elli yollayan, karşıdakinden para çekiyor! Miktar en az bir ve tam sayı olsun diyen satırı geri koy.'], i: [['@0:miktar', 'isaret', '$yer']]},
    's3-isaret': {c: ['Para doğru tarafa gitmiyor. Yollayana eksi, alana artı ekle. İki satırın işaretine bak.'], i: [['@0:yollayana', 'isaret', '$yer']]},
    's3-add': {c: ['Kendine yollama durdu! Geriye yazma işi kaldı. Eski sayının üstüne yazmak yerine, yalnız farkı ekle.'], i: [['@0:eski', 'isaret', '$yer']]},
    's3-mesaj': {c: ['Para durdu, ama oyuncu nedenini bilmiyor. Görevdeki cümleyi aynen yaz.'], i: [['@0:görevdeki', 'fare', 'gorev'], ['@0:cümleyi', 'isaret', '$yer']]},
    's3-sor': {c: ['Fark eklemek işe yaradı, para artık çoğalmıyor! Şimdi, hedef oyuncunun kendisiyse bunu söyle ve çık.'], i: [['@0:hedef', 'isaret', '$yer']]},
    's3-genel': {c: ['Kendisi mi diye sor, sonra birinden eksilt, ötekine ekle. Kırmızı satır hangisinin eksik olduğunu söylüyor.'], i: [['@0:kırmızı', 'fare', 'gorev']]},
    's3-ipucu': {c: ['Kalp yollayan komutu hatırla. Hedefi bulduktan hemen sonra, benimle aynı kişi mi diye sormuştuk.'], i: [['@0:hedefi', 'isaret', '13:']]},
    's3-ipucu2': {c: ['Baştan okunan iki kutuya gerek kalmıyor. Yollayana eksi miktarı, alana miktarı ekle. Yetiyor mu sorusu, defteri o an okusun.'], i: [['@0:baştan', 'fare', '16:'], ['@0:yollayana', 'fare', '21:'], ['@0:yetiyor', 'fare', '19:']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, c: [
      ['Hedefi bulduktan sonra soruyorum. Kendisiyse, söyle ve çık.', null, 0.2], ['Baştan okunan iki kutuyu kaldırıyorum. Yetiyor mu sorusu defteri o an okuyor.', null, 0.2], ['Birinden eksiltiyor, ötekine ekliyorum.', null, 0.2], ['Kendime yolluyorum. Olmuyor, param yerinde!', null, 0.2],
    ], i: [['@0:sonra', 'ekle', 13, `    ${KENDI}`], ['@1:baştan', 'fare', '17:benim'], ['@1:kaldırıyorum', 'kod', K3({oku: ['if (benim < n) ' + YETMEZ], yaz: YAZ})], ['@1:sorusu', 'degistir', 16, 'benim', 'p.getStates().getNumber("altin")'], ['@2:eksiltiyor', 'degistir', 18, 'setNumber("altin", benim - n)', 'add("altin", -n)'], ['@2:ötekine', 'degistir', 19, 'setNumber("altin", onun + n)', 'add("altin", n)'], ['@3', 'tikla', 'calistir'], ['@3:param', 'fare', 'defter']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-kilicsiz', K1({ara: [ISARET], is: [AL]})], ['s1-silindi', K1()], ['s1-ad', K1({ara: ['s.setNumber("sandik", 1);']})], ['s1-once', K1({once: [ISARET, '']})], ['s1-icinde', K1({govde: [ISARET, ZATEN, 'return;']})], ['s1-bekleyen', K1({is: [ISARET, KILIC, AL]})],
      ['s1-sorusuz', F('main(c)', 'var p = c.getSubject(),', '    s = p.getStates();', '', ISARET, ACILIYOR, '', ...ZAMAN(KILIC, AL))], ['s1-mesaj', K1({govde: ['return;'], ara: [ISARET]})],
      ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', F('main(c)', 'var p = c.getSubject(),', '    s = p.getStates();', '', `if (${SORU1}) return ${ZATEN}`, '', ACILIYOR, ISARET, '', ...ZAMAN(KILIC, AL))],
    ],
    2: [['s2-sonra', 0], ['s2-ipucu', [['ipucu']]], ['s2-yonetici', 2], ['s2-dogru', 1]],
    3: [
      ['s3-ayni', B3], ['s3-benim', K3({oku: [`if (benim < n) ${YETMEZ}`]})], ['s3-eskiadd', K3({oku: OKU, yaz: ['p.getStates().add("altin", benim - n);', 'hedef.getStates().add("altin", onun + n);']})], ['s3-esittir', K3({kendi: ['if (hedef = p) { p.send("§cKendine yollayamazsın."); return; }']})], ['s3-ters', K3({kendi: [KENDI.replace('hedef.', '!hedef.')]})], ['s3-durmuyor', K3({kendi: [KENDI.replace(' return;', '')], oku: OKU, yaz: YAZ})],
      ['s3-eksi', K3({tam: []})], ['s3-isaret', K3({yaz: ['p.getStates().add("altin", n);', 'hedef.getStates().add("altin", n);']})], ['s3-add', K3({oku: OKU, yaz: YAZ})], ['s3-mesaj', K3({kendi: ['if (hedef.isSame(p)) { p.send("§cOlmaz."); return; }']})], ['s3-sor', K3({kendi: []})],
      ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', K3({kendi: KAPI('p.isSame(hedef)', 'p.send("§cKendine yollayamazsın.");', 'return;'), oku: ['', `if (p.getStates().getNumber("altin") < n) ${YETMEZ}`]})],
    ],
  },
});
