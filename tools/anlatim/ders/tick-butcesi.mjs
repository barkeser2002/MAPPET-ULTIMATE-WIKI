// 75. ders: tick bütçesi. Maliyeti saymak, seyrek çalışmak, pahalı işi döngünün dışına almak. Sahneler: elli milisaniyelik valiz, bakkal yolu. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const ic = (l) => l.map((x) => (x ? '    ' + x : x)), DEG = (dizi, a, b) => dizi.map((x) => x.replace(a, b));
const F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'], BLOK = (bas, ...s) => [bas, '{', ...ic(s), '}'];
/** tick "tik" diye okunur */
const T = (x, ...ek) => [x, x.replace(/tick/g, 'tik').replace(/Tick/g, 'Tik'), ...ek];
// ---- 2. adım: seyrek çalış ----
const ALAN = 'getEntities(pos.x, pos.y, pos.z, 10)', BUL = [`    l = c.getWorld().${ALAN},`, '    n = 0;', ''], SAY2 = [...BLOK('for (var i = 0; i < l.length; i++)', 'if (l[i].getEntityId() === "minecraft:zombie") n++;'), ''];
const KUR = (n) => `c.scheduleScript(${n}, radar);`, YAZ2 = 'p.sendActionBar("§cZombi: §f" + n);', BAS2 = ['var p = c.getSubject(),', '    pos = p.getPosition(),'], MAIN2 = ['', ...F('main(c)', 'radar(c);')];
const K2 = (...son) => [...F('radar(c)', ...BAS2, ...BUL, ...SAY2, YAZ2, ...son), ...MAIN2], B2 = K2(KUR(0)), C2 = K2(KUR(9)), O2 = {varliklar: [['zombie', 3, 3], ['zombie', -2, 4], ['cow', 4, -2]]};
// ---- 3. adım: bir kez sor ----
const CEVRE = `c.getWorld().${ALAN}`, TUR3 = 'var TURLER = ["minecraft:zombie", "minecraft:cow", "minecraft:pig"];', DON3 = (...l) => BLOK('for (var i = 0; i < TURLER.length; i++)', ...l), SOYLE = (ne) => `p.send(TURLER[i] + ": " + say(${ne}, TURLER[i]));`;
const SAYAN = (liste) => ['', ...BLOK(`for (var i = 0; i < ${liste}.length; i++)`, `if (${liste}[i].getEntityId() === tur) n++;`), '', 'return n;'];
const K3 = (say, main) => [TUR3, '', ...say, '', ...F('main(c)', ...main)], POS = ['var pos = c.getSubject().getPosition(),', '    n = 0;'];
const HAZIR3 = F('say(c, tur)', ...POS, ...SAYAN(CEVRE)), LISTELI = F('say(liste, tur)', 'var n = 0;', ...SAYAN('liste')), ARA = ['var p = c.getSubject(),', '    pos = p.getPosition(),', `    yakin = ${CEVRE};`, ''];
const B3 = K3(HAZIR3, ['var p = c.getSubject();', '', ...DON3(SOYLE('c'))]), C3 = K3(LISTELI, [...ARA, ...DON3(SOYLE('yakin'))]), O3 = {varliklar: [['zombie', 3, 3], ['zombie', -2, 4], ['cow', 4, -2], ['cow', 2, 5]]};
// ---- Örnekler: sayaçlı radarlar, her canlıya kalp, yedi günlük döngü ----
const SAYAC = (n) => ['var arama = 0;', '', ...F('radar(c)', ...BAS2, ...BUL, 'arama++;', '', ...SAY2, 'p.sendActionBar("§cZombi: §f" + n + "   §eArama: §f" + arama);', KUR(n)), ...MAIN2];
const HER = (n) => ['var arama = 0;', '', ...F('radar(c)', 'var p = c.getSubject(),', '    pos = p.getPosition();', '', `c.getWorld().${ALAN};`, 'arama++;', '', 'p.sendActionBar("§eArama: §f" + arama);', KUR(n)), ...MAIN2];
const KALP = ['var arama = 0;', '', ...F('ara(c)', 'arama++;', 'return c.getWorld().getEntities(0, 64, 0, 14);'), '', ...F('main(c)', ...BLOK('for (var i = 0; i < ara(c).length; i++)', 'kalp(c, ara(c)[i]);'), '', 'c.getSubject().send("§eArama: §f" + arama);'), '', ...F('kalp(c, v)', 'var y = v.getPosition();', '', 'c.getWorld().spawnParticles(mappet.getParticleType("heart"), true, y.x, y.y + 1.5, y.z, 8, 0.4, 0.4, 0.4, 0.01);')];
const HAFTA = F('main(c)', 'var p = c.getSubject();', '', ...BLOK('for (var gun = 1; gun <= 7; gun++)', 'var yakin = c.getWorld().getEntities(0, 64, 0, 14);', '', 'p.send("Gün " + gun + ": §f" + yakin.length);'));
const OLC = [...F('main(c)', 'say(c);'), '', ...F('say(c)', 'var l = c.getWorld().getEntities(0, 64, 0, 14);', '', 'c.send("§eÇevrede §f" + l.length + " §ecanlı var.");')];
// ---- Tahta: valiz (on sıra yün, x 5..-4) ----
const KUTU3 = (blok, [x1, x2], [y1, y2], [z1, z2]) => { const l = [], [id, ...ek] = [blok].flat(); for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([id, x, y, z, ...ek]); return l; };
const YUN = (renk, x1, x2, y1 = 65, y2 = 66) => KUTU3(['wool', renk], [x1, x2], [y1, y2], [8, 8]), KAPAK = (blok) => KUTU3(blok, [-5, 6], [67, 67], [8, 8]);
const VALIZ = [...KUTU3('air', [-14, 14], [64, 73], [0, 20]), ...KUTU3('planks', [-5, 6], [64, 64], [8, 8]), ...KUTU3('planks', [-5, -5], [65, 66], [8, 8]), ...KUTU3('planks', [6, 6], [65, 66], [8, 8]), ...KUTU3('quartz_block', [-4, 5], [65, 66], [9, 9])];
const KOSAN = (tur, z, x1, x2) => ({tur, z, x: x1, yol: [[0, x1, z], ['@1', x1 + (x2 - x1) * 0.3, z], ['@2', x1 + (x2 - x1) * 0.8, z], ['@2:uzar', x2, z]], yon: 180, unlem: '@2:uzar+10'});
const KALABALIK = [['cow', -3.4, 6.2], ['chicken', 2.6, 5], ['villager', 4.6, 7], ['sheep', -5.6, 8.4], ['pig', 1.4, 7.8], ['chicken', -1.6, 7.4], ['cow', 6.8, 9.6], ['villager', -2.2, 10], ['pig', 7.4, 6.4], ['sheep', 3.4, 10.4], ['chicken', -7.4, 6.4], ['cow', -7.8, 10.6], ['zombie', 0.6, 11.4]].map(([tur, x, z], i) => ({tur, x, z, yon: 180 + (i % 5) * 9 - 18, unlem: `@0:herkesin+${i * 7}`}));
// ---- Tahta: ev ile bakkal arası. Yolcu parça parça: [zaman, x, elindeki] ----
const SOKAK = [...KUTU3('air', [-13, 13], [64, 73], [0, 20]), ...KUTU3('grass_path', [-9, 10], [63, 63], [5, 7]), ...KUTU3('planks', [6, 10], [64, 67], [9, 9]), ...KUTU3('brick_block', [5, 11], [68, 68], [8, 9]), ...KUTU3('glass', [9, 9], [65, 66], [9, 9]), ...KUTU3('air', [7, 7], [64, 65], [9, 9]), ...KUTU3('log', [7, 7], [64, 65], [10, 10]),
  ...KUTU3('quartz_block', [-9, -5], [64, 67], [9, 9]), ...KUTU3('bookshelf', [-9, -8], [65, 66], [9, 9]), ...KUTU3('glowstone', [-7, -7], [67, 67], [9, 9]), ...[-9, -8, -7, -6, -5].map((x) => ['wool', x, 68, 8, x % 2 ? 14 : 0]), ...KUTU3('hay_block', [-9, -9], [64, 64], [8, 8]), ['chest', -8, 64, 8], ['melon_block', -5, 64, 8]];
const YOL = (l) => l.slice(0, -1).map(([an, x, el], i) => ({tur: 'villager', z: 6.2, x, yon: 180, bas: an, bit: l[i + 1][0], el, yol: [[an, x, 6.2], [l[i + 1][0], l[i + 1][1], 6.2]]})), EV = 6, DUKKAN = -4.5;

/** Döngüyü sessizce durdurur: yoksa sayfanın 7 sn sonra yolladığı "Oyunu izle" sonucu öğrencinin görevini kendiliğinden geçirir */
const DURDUR = (an, kod) => [[an, 'kod', F('main(c)', '')], [an, 'sohbet'], [an, 'kod', kod]];

export default ders({
  slug: 'tick-butcesi', no: 75, seviye: 'zor', baslik: 'Tick bütçesi',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 2, kod: SAYAC(9), ortam: O2, duzen: 'esit', on: 0.9, art: 1, c: [
      'Çalıştırıyorum. Bu radar çevredeki zombileri sayıyor, ekranın altındaki yazıya bak.',
      ['Saniyede yalnız iki kez arıyor. Eskiden yirmi kez arıyordu, oyuncu farkı görmedi bile!', null, 0.3],
    ], i: [['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:zombileri', 'fare', 'oyun'], ['@0:altındaki', 'fare', 'hotbar'], ['@1:iki', 'fare', 'hotbar'], ['@1:farkı', 'kutla', 'hotbar']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'esit', on: 0.3, art: 0.9, c: [
      ['Bu da üç ayrı hayvanı sayıyor. Eskiden çevreyi otuz üç kez tarıyordu, şimdi bir kez. Cevap aynı cevap!', null, 0.2],
    ], i: [['@0:üç', 'fare', '1:TURLER'], ['@0:otuz', 'tikla', 'calistir'], ['@0:bir', 'fare', '19:yakin'], ['@0:cevap', 'kutla', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Kayıtların artık güvende. Bugün yeni bir bölüm açılıyor, performans.',
      T('Sunucunun bir tickte ne kadar vakti var, scriptin ondan ne kadar yiyor, sayacaksın. Sonra onu yirmide birine indireceksin.'),
    ], perde: {gorsel: GIRIS(75, 'Zor', 'Tick bütçesi', [['Bir tick kaç milisaniye?', '@1:tickte'], ['Scriptin maliyetini say', '@1:scriptin'], ['Yirmide birine indir', '@1:yirmide']])}},
    {ad: 'valiz', kisim: 'anlat', bolum: 'Elli milisaniyelik valiz', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      T('Sunucu saniyede yirmi tick atar. Yani her tickin yalnız elli milisaniyesi var.'),
      'O süreyi küçük bir valiz gibi düşün. Canavarlar girer, su girer, oyuncular girer, bütün scriptler de girer.',
      T('Biri çok yer kaplarsa valiz kapanmaz. Tick uzar, sunucudaki herkes olduğu yerde takılır!'),
      'Bunu bilirsin. Kırdığın blok geri gelir, zombi bir an donar, sonra yanında bitiverir.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 40, w: 1740, h: 740, ad: 'Bir tick', gir: 2, bak: [[0, 0.5, 0.2, 0, 4, 3]], canlilar: [KOSAN('pig', 5.6, 9, 4.6), KOSAN('sheep', 5.2, -9, -2.4), KOSAN('villager', 5.9, 11.5, 7.4), {tur: 'zombie', x: -7.6, z: 5.4, yon: 180, bas: '@3:zombi', bit: '@3:yanında'}, {tur: 'zombie', x: 0.6, z: 4.2, yon: 180, bas: '@3:yanında', unlem: '@3:yanında+4'}],
        ek: [[0, VALIZ], ['@1:canavarlar', YUN(5, 3, 5)], ['@1:su', YUN(11, 2, 2)], ['@1:oyuncular', YUN(4, 0, 1)], ['@1:bütün', YUN(6, -2, -1)], ['@1:bütün+26', KAPAK('planks')], ['@2:biri', [...KAPAK('air'), ...YUN(14, -4, -3), ...YUN(14, -3, -1, 67, 68)]], ['@2:kaplarsa', [...YUN(14, -4, 1, 67, 68), ...YUN(14, -3, 0, 69, 69)]]],
        parcacik: [['@1:bütün+26', 'happyVillager', 0.5, 68, 7.6, 30, 2, 0.1], ['@2:kapanmaz', 'angryVillager', -1, 70.4, 7.6, 12, 1.2, 0.1], ['@2:kapanmaz', 'smoke', -1, 70, 7.6, 40, 1.4, 0.1]]},
      ...[['Bir tick = 50 milisaniye', 6, '@1:canavarlar', 'mavi'], ['Canavarlar', '@1:canavarlar', '@1:su', 'yesil'], ['Su, kızıltaş', '@1:su', '@1:oyuncular', 'mavi'], ['Oyuncular', '@1:oyuncular', '@1:bütün', 'sari'], ['Bütün scriptler', '@1:bütün', '@2', 'pembe'], ['Sığmadı!', '@2:biri', '@2:tick', 'pembe'], ['Tick uzadı, herkes takıldı', '@2:tick', '@3', 'pembe'], ['Kırdığın blok geri gelir', '@3:kırdığın', '@3:zombi', 'sari'], ['Zombi ışınlanır', '@3:zombi', undefined, 'sari']].map(([yazi, an, son, r]) => ({t: 'buyuk', x: 90, w: 1740, y: 830, yazi, punto: 124, r, an, son})),
    ]}},
    {ad: 'hesap', kisim: 'anlat', bolum: 'Maliyet hesabı', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Senin scriptin tek başına minicik olabilir. Ama o, her oyuncu için yeniden çalışır.',
      'Kapladığı yeri kendin hesaplarsın. Kaç arama, saniyede kaç kez, kaç oyuncuda. Üçünü çarp.',
      T('Her tick bir arama yapan bir radar, kırk oyuncuda saniyede sekiz yüz arama eder!'),
      'Saniyede ikiye indirirsen seksen.',
    ], perde: {gorsel: [
      ...[['arama', 'mavi', [['@0:minicik', '1'], ['@1:kaç', '?'], ['@2:bir', '1']]], ['saniyede', 'turuncu', [['@1:saniyede', '?'], ['@2:her', '20'], ['@3:ikiye', '2']]], ['oyuncu', 'yesil', [['@1:kaç#3', '?'], ['@2:kırk', '40']]]].map(([ad, r, deger], i) => ({t: 'kutu', x: 210 + i * 570, y: 130, boy: 380, ad, r, gir: 4 + i * 4, deger})),
      ...[640, 1210].map((x) => ({t: 'buyuk', x, w: 90, y: 400, yazi: '×', punto: 120, an: 14})),
      {t: 'buyuk', y: 780, yazi: 'Üçünü çarp', punto: 130, an: '@1:üçünü', son: '@2:sekiz'}, {t: 'buyuk', y: 780, yazi: 'Tek başına minicik', punto: 130, r: 'mavi', an: 6, son: '@0:her'}, {t: 'buyuk', y: 780, yazi: 'Her oyuncu için yeniden', punto: 130, r: 'mavi', an: '@0:her', son: '@1:üçünü'}, {t: 'buyuk', y: 780, yazi: '= saniyede 800 arama', punto: 130, r: 'pembe', an: '@2:sekiz', son: '@3:ikiye'}, {t: 'buyuk', y: 780, yazi: '= saniyede 80 arama', punto: 130, r: 'yesil', an: '@3:ikiye'},
    ]}},
    {ad: 'soru', soru: 1, duzen: 'soru', bolum: 'Hangisi pahalı?', c: ['Peki en çok yeri hangi iş kaplar? Bu üç emirden hangisi tek seferde sunucuya en çok iş çıkarır?']},
    {ad: 'kapilar', kisim: 'anlat', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Defterden okumak tek kapıyı çalmak gibi. Arama ise yarıçaptaki herkesin kapısını çalar. İnek, tavuk, yerdeki ekmek, hepsinin.',
      'Kalabalık bir köyde tek arama, yüzlerce kapı demek.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 40, w: 1740, h: 740, ad: 'Köy', gir: 2, bak: [[0, 0.5, 1.2, 0, 14, 3.4]], ek: [[0, [...KUTU3('air', [-12, 12], [64, 66], [1, 12]), ['chest', 0, 64, 4]]]], canlilar: KALABALIK, parcacik: [['@0:tek', 'happyVillager', 0.5, 65.2, 4.4, 24, 0.4, 0.1]]},
      ...[['Defter: 1 kapı', 6, '@0:arama', 'yesil'], ['Arama: herkesin kapısı', '@0:arama', '@1:yüzlerce', 'pembe'], ['Tek arama, yüzlerce kapı', '@1:yüzlerce', undefined, 'pembe']].map(([yazi, an, son, r]) => ({t: 'buyuk', x: 90, w: 1740, y: 830, yazi, punto: 124, r, an, son})),
    ]}},
    // ---- Seyrek çalış ----
    {ad: 'ucus', kisim: 'anlat', bolum: 'Seyrek çalış', gosteri: true, adim: 2, kod: HER(0), ortam: {}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      [...T('Çalıştırıyorum. Bu kod her tick çevreyi arıyor, kaç kez aradığını da sayıyor.'), 0.2],
      ['Sayı uçuyor! Beş saniyede yüz arama. Oysa çevredeki dört hayvan yerinden bile kıpırdamadı.', null, 0.4],
    ], i: [['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:arıyor', 'fare', '8:getEntities'], ['@0:sayıyor', 'fare', '9:arama'], ['@1:uçuyor', 'fare', 'hotbar'], ['@1:uçuyor', 'etiket', 'hotbar', 'saniyede 20', 'pembe', '@1:oysa'], ['@1:oysa', 'fare', 'oyun']]},
    {ad: 'saniye', kisim: 'anlat', gosteri: true, adim: 2, kod: HER(0), ortam: {}, duzen: 'esit', on: 0.4, art: 1, c: [
      'Saniyede bir bakması yeter. Kararı bu satır veriyor.',
      [...T('Yirmi tickte bir istiyorum, on dokuz yazıyorum. Hatırla, çalışan işin içinden kurulan süre bir tick geç sayılır.'), 0.3],
      ['Yeniden çalıştırıyorum. Bir, iki, üç. Sakin sakin sayıyor.', null, 0.3],
      ['Eski kod bir dakikada bin iki yüz kez arardı. Bu altmış kez arıyor, yirmi kat ucuz!', null, 0.3],
    ], i: [
      ['@0:bu', 'fare', '12:scheduleScript'], ['@0:bu', 'isaret', '12:' + KUR(0), '@1'], ['@1:on', 'degistir', 12, '0', '19'], ['@1:hatırla', 'etiket', '12:19', '19 + 1 = 20 tick', 'yesil', '@2:bir'], ['@2:yeniden', 'tikla', 'calistir'], ['@2:bir', 'fare', 'hotbar'], ['@3', 'etiket', 'hotbar', 'dakikada 1200', 'pembe', '@3:bu-3'], ['@3:altmış', 'etiket', 'hotbar', 'dakikada 60', 'yesil'], ['@3:yirmi', 'kutla', 'hotbar'], ...DURDUR('@3!', HER(19)),
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      T('Sıra sende. Bu zombi radarı da her tick arıyor. Onu saniyede iki kez arayacak hale getir, yani on tickte bir.'),
      'Değişecek tek bir sayı var.',
    ], i: [['@0:arıyor', 'fare', '5:getEntities'], ['@0:saniyede', 'fare', 'gorev'], ['@1:tek', 'fare', '14:scheduleScript']]},
    // ---- Bir kez sor ----
    {ad: 'bakkal', kisim: 'anlat', bolum: 'Bir kez sor', gosteri: true, adim: 3, kod: KALP, ortam: {}, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Şimdi tek bir çalışmanın içine bakalım. Evde ekmek bitmiş, süt bitmiş, yumurta bitmiş.',
      'Ekmek için bakkala gittin, döndün. Süt için bir daha gittin, döndün. Yumurta için bir daha!',
      'Oysa cebine bir liste koyardın. Bir kez gider, üçünü birden alırdın.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 40, w: 1740, h: 740, ad: 'Ev ile bakkal', gir: 2, bak: [[0, 0.6, -0.6, 0, 3, 2.6]], ek: [[0, SOKAK]],
        canlilar: YOL([[0, EV], ['@1', EV], ['@1:gittin', DUKKAN, 'bread'], ['@1:süt', EV], ['@1:gittin#2', DUKKAN, 'milk_bucket'], ['@1:yumurta', EV], ['@1:yumurta+40', DUKKAN, 'egg'], ['@2-2', EV], ['@2:bir', EV, 'paper'], ['@2:gider', DUKKAN, 'bread'], ['@2!', EV], ['@son+900', EV]]),
        parcacik: [['@1:gittin', 'happyVillager', DUKKAN, 65.6, 6.6, 10, 0.4, 0.1], ['@1:gittin#2', 'happyVillager', DUKKAN, 65.6, 6.6, 10, 0.4, 0.1], ['@1:yumurta+40', 'happyVillager', DUKKAN, 65.6, 6.6, 10, 0.4, 0.1], ['@2:gider', 'heart', DUKKAN, 65.8, 6.6, 12, 0.5, 0.1]]},
      ...[['Tek çalışmanın içi', 6, '@0:evde', 'yesil'], ['Ekmek, süt, yumurta', '@0:evde', '@1', 'mavi'], ['1. yol: ekmek', '@1', '@1:süt', 'sari'], ['2. yol: süt', '@1:süt', '@1:yumurta', 'turuncu'], ['3. yol: yumurta', '@1:yumurta', '@2:bir', 'pembe'], ['Tek yol, üçü birden', '@2:bir', undefined, 'yesil']].map(([yazi, an, son, r]) => ({t: 'buyuk', x: 90, w: 1740, y: 830, yazi, punto: 124, r, an, son})),
    ]}},
    {ad: 'kalp', kisim: 'anlat', gosteri: true, adim: 3, kod: KALP, ortam: {}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bu kod çevredeki herkese kalp çıkarıyor. Bakkala gitmek burada arama yapmak. Döngü onu her turda yeniden çağırıyor.',
      ['Çalıştırıyorum. Kalpler çıktı! Ama arama sayısı on bir. Beş canlı için on bir kez bakkala gittik.', null, 0.3],
    ], i: [['@0:kalp', 'fare', '13:kalp'], ['@0:arama', 'fare', '3:ara'], ['@0:döngü', 'isaret', '11:ara(c)', '@1'], ['@0:yeniden', 'isaret', '13:ara(c)', '@1'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:kalpler', 'fare', 'oyun'], ['@1:on', 'fare', 'sohbet']]},
    {ad: 'liste', kisim: 'anlat', gosteri: true, adim: 3, kod: KALP, ortam: {}, duzen: 'esit', on: 0.4, art: 1, c: [
      ['Aramayı döngüden önceye alıyorum, sonucu liste kutusuna koyuyorum.', null, 0.3],
      ['Döngü artık bakkala gitmiyor, kutuya bakıyor.', null, 0.3],
      ['Çalıştırıyorum. Kalpler aynı kalpler, arama bir!', null, 0.3],
      T('Liste bu çalışmanın listesidir. Bir sonraki çalışmada bir kez daha sorarsın, o kadar.'),
    ], i: [['@0:önceye', 'ekle', 10, '    var liste = ara(c);\n'], ['@1:döngü', 'degistir', 13, 'ara(c)', 'liste'], ['@1:kutuya', 'degistir', 15, 'ara(c)', 'liste'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:kalpler', 'fare', 'oyun'], ['@2:arama', 'fare', 'sohbet'], ['@2:bir', 'kutla', 'sohbet'], ['@3:liste', 'fare', '11:liste'], ['@3:liste', 'etiket', '11:var liste', 'her çalışmada bir kez', 'yesil', '@son']]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 3, kod: HAFTA, ortam: {}, duzen: 'kod', c: ['Küçük bir deneme. Bu döngü yedi kez dönüyor, çevredekiler ise hiç değişmiyor. Hangi satır döngünün dışına çıkmalı? Üstüne dokun.'],
      dokun: {dogru: ['7:var yakin = c.getWorld().getEntities(0, 64, 0, 14);'], yakin: ['9:p.send("Gün " + gun + ": §f" + yakin.length);'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Bu kod üç tür için aynı çevreyi tam otuz üç kez tarıyor.',
      'Aramayı main içinde bir kez yap, sonucu bir kutuya koy. Sayan fonksiyona da o kutuyu ver, içine baksın.'].map((x) => (x.includes('main') ? [x, x.replace('main', 'meyn')] : x)), i: [['@0:üç', 'fare', '1:TURLER'], ['@0:tarıyor', 'fare', '8:getEntities'], ['@0:tarıyor', 'isaret', '10:' + CEVRE], ['@1:main', 'fare', '18:getSubject'], ['@1:sayan', 'fare', '3:say']]},
    {ad: 'olc', kisim: 'anlat', bolum: 'Önce ölç', gosteri: true, adim: 3, kod: OLC, ortam: {}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Son bir alışkanlık daha. Bir kodu hızlandırmadan ölç. İşe başlarken saate bakıyorum, bitince bir daha bakıyorum.', null, 0.3],
      ['Çalıştırıyorum. Sıfır milisaniye! Bu iş zaten bedava, buraya ter dökmeye değmez.', null, 0.3],
      'Bir milisaniyenin altındaysa dokunma. Asıl yavaş olan başka yerdedir.',
    ], i: [['@0:başlarken', 'ekle', 2, '    var t = Date.now();\n'], ['@0:bitince', 'ekle', 5, '\n    c.send("Süre: " + (Date.now() - t) + " ms");'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:sıfır', 'fare', 'sohbet'], ['@1:bedava', 'etiket', '5:say(c);', 'zaten ucuz', 'yesil', '@son'], ['@2:asıl', 'fare', '1:function']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      T('Toparlayalım. Bir tick elli milisaniye, herkes aynı valizi kullanır.'),
      'Maliyet, bir çalışma çarpı saniyede kaç kez çarpı kaç oyuncu.',
      'İlk iş seyrelt, sonra pahalı işi döngünün dışına al.',
      'Bir de, ölçmeden hızlandırma.',
    ], perde: {gorsel: OZET([['Bir tick 50 milisaniye.', '@0:bir'], ['Bir iş × saniyede × oyuncu', '@1'], ['Seyrelt, sonra döngüden çıkar.', '@2'], ['Hızlandırmadan önce ölç.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Valizde yer açtın, bütün sunucu rahat nefes aldı. Eline sağlık! Sıradaki derste en ucuz işi göreceksin, hiç yapılmayan işi.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {dogru: ['s1-dogru'], soru: ['s1-defter', 's1-el', 's1-dogru']},
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', baska: false, tani: {degismedi: 's2-ayni', eksik: 's2-sik', hicsohbet: 's2-sik'},
      durum: [
        {hata: null, kod: 'scheduleScript\\([^,;]*,\\s*radar\\s*\\(', ad: 's2-parantez', yer: '~scheduleScript', yazi: 'İşin adı yeter: radar'}, {hata: null, yok: 'scheduleScript', ad: 's2-silinmis', yer: '~sendActionBar'}, {hata: null, kod: 'function main[\\s\\S]*scheduleScript', ad: 's2-main', yer: '~function radar'}, {hata: null, kod: 'scheduleScript\\(\\s*(500|1000)\\s*,', ad: 's2-ms', yer: '~scheduleScript', yazi: '1 saniye = 20 tick'},
        {hata: null, kod: 'scheduleScript\\(\\s*0[.,]\\d', ad: 's2-kesir', yer: '~scheduleScript', yazi: '1 saniye = 20 tick'}, {hata: null, kod: 'getEntities\\(pos\\.x, pos\\.y, pos\\.z,\\s*(?!\\s|10\\s*\\))', ad: 's2-yaricap', yer: '~getEntities', yazi: 'Yarıçap 10 kalsın.'}, {hata: null, kod: 'scheduleScript\\(\\s*0\\s*,', ad: 's2-ayni', yer: '~scheduleScript'}, {neden: 'en çok 10', kod: 'scheduleScript\\(\\s*2\\s*,', ad: 's2-iki', yer: '~scheduleScript', yazi: '20 / 2 = 10 tickte bir'},
        {neden: 'yalnız', ad: 's2-seyrek', yer: '~scheduleScript', yazi: '20 / 2 = 10 tickte bir'}, {neden: 'en çok 10', ad: 's2-sik', yer: '~scheduleScript', yazi: '20 / 2 = 10 tickte bir'}, {neden: 'çubukta', ad: 's2-yazi', yer: '~sendActionBar'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni', eksik: 's3-cok', hicsohbet: 's3-cok'},
      durum: [
        {hata: true, kod: '^(var [^\\n]*\\n\\s*)*var \\w+ = c\\.', ad: 's3-tepede', yer: '~= c.', yazi: 'c, main çalışınca gelir.'}, {hata: true, kod: 'function say\\(\\s*c\\s*,[\\s\\S]*c\\.getWorld[\\s\\S]*say\\(\\s*(?!c\\s*,)\\w+\\s*,\\s*TURLER', ad: 's3-eskisi', yer: '~function say'}, {hata: null, kod: 'function say\\(\\s*(?!c\\s*,)\\w+\\s*,[\\s\\S]*say\\(\\s*c\\s*,', ad: 's3-verilmedi', yer: '~say(c,'}, {hata: null, kod: 'say\\(\\s*yakin\\.length', ad: 's3-uzunluk', yer: '~say(yakin.length'},
        {neden: 'Sohbette şunlar', kod: '\\.length\\s*-', ad: 's3-kacan', yer: '~for (var i'}, {neden: 'getEntities 3 kez', kod: 'function say[\\s\\S]*getEntities[\\s\\S]*function main', ad: 's3-uc', yer: '~getEntities', iyi: true}, {neden: 'getEntities 3 kez', ad: 's3-dongu', yer: '~getEntities', iyi: true}, {neden: 'getEntities \\d+ kez', kod: 'getEntities\\([^)]*\\)\\s*\\[', yok: 'getEntities\\([^)]*\\)\\s*\\.length', ad: 's3-yarim', yer: '~)[i]', iyi: true}, {neden: 'getEntities \\d+ kez', kod: 'getEntities\\([^)]*\\)\\s*\\.length', yok: 'getEntities\\([^)]*\\)\\s*\\[', ad: 's3-yarim', yer: '~).length', iyi: true},
        {hata: null, kod: 'getEntities\\([^)]*\\)\\s*\\.length', ad: 's3-ayni', yer: '~).length'}, {neden: 'Sohbette şunlar', ad: 's3-sayi', yer: '~n++'}, {neden: 'getEntities \\d+ kez', ad: 's3-cok', yer: '~getEntities'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Yedi aramadan altısı boşuna. Cevap değişmiyorsa bir kez sor, sonucu kutuda tut.'], i: [['@0:kutuda', 'fare', '7:yakin']]},
    'dokun-yakin': {c: ['Bu satır her gün başka bir sayı yazıyor, içeride kalmalı. Her turda aynı cevabı alan hangisi?'], i: [['@0:aynı', 'odak', [7]]]},
    'dokun-uzak': {c: ['Orası değil. Döngünün içindeki iki satırdan pahalı olanı ara.'], i: [['@0:pahalı', 'odak', [7, 9]]]},
    // 1: hangisi pahalı
    's1-defter': {c: ['Bu, defterden tek satır okumak gibi. Neredeyse bedava. Daha çok gezen bir emir var.']},
    's1-el': {c: ['Eline bakmak ne kadar sürer? Hiç aramadan görürsün. Çok gezen emir başka.']},
    's1-dogru': {c: ['Evet. Ötekiler eline bakmak gibi, bu ise bütün mahalleyi kapı kapı dolaşmak. Yarıçap büyüdükçe kapı sayısı da artar.']},
    // 2: seyrek çalış
    's2-dogru': {c: ['Radar aynı radar, iş onda bir! Oyuncu hiçbir şey fark etmedi, sunucu ise rahatladı.'], i: [['@0', 'kutla', 'hotbar'], ['@0:sunucu', 'fare', 'hotbar']]},
    's2-ayni': {c: [T('Radar hâlâ her tick arıyor, saniyede yirmi kez. Süreyi söyleyen sayıyı büyüt.')], i: [['@0:süreyi', 'isaret', '$yer']]},
    's2-iki': {c: [T('Bu sayı saniyede kaç kez değil, kaç tick sonra demek. Saniyede yirmi tick var. Yarısı kaç eder?')], i: [['@0', 'isaret', '$yer']]},
    's2-sik': {c: [T('Seyreldi ama hâlâ sık. On tickte bir çalışsın, bir ticki kendiliğinden ekleniyor.')], i: [['@0:on', 'isaret', '$yer']]},
    's2-seyrek': {c: [T('Şimdi de fazla seyrek, radar geç kalıyor. Saniyede iki kez istiyoruz, yani on tickte bir.')], i: [['@0:saniyede', 'isaret', '$yer']]},
    's2-ms': {c: [T('Bu milisaniye hesabı. Burada süre tick ile sayılıyor, bir saniye yirmi tick.')], i: [['@0:süre', 'isaret', '$yer']]},
    's2-kesir': {c: [T('Yarım saniye doğru düşünce! Ama burada süre tick ile sayılıyor, bir saniye yirmi tick.')], i: [['@0:süre', 'isaret', '$yer']]},
    's2-parantez': {c: ['İşin adından sonra parantez koyunca onu hemen çalıştırıyorsun, hiç beklemiyor. Yalnız adını yaz.'], i: [['@0:yalnız', 'isaret', '$yer']]},
    's2-silinmis': {c: ['Kendini yeniden kuran satır gitmiş, radar bir kez bakıp susuyor. Onu geri koy, süresini değiştir.'], i: [['@0:onu', 'isaret', '$yer']]},
    's2-main': {c: [['Süreyi main içinde kurmuşsun. O bir kez çalışır. Döngüyü döndüren satır radar fonksiyonunun içinde.', 'Süreyi meyn içinde kurmuşsun. O bir kez çalışır. Döngüyü döndüren satır radar fonksiyonunun içinde.']], i: [['@0:radar', 'isaret', '$yer']]},
    's2-yaricap': {c: ['Yarıçapla oynamak radarın gördüğü yeri değiştirir. O on kalsın. Aramayı küçültmek yerine seyrelteceğiz.'], i: [['@0', 'isaret', '$yer']]},
    's2-yazi': {c: ['Arama sayısı tamam, ama yazı bozulmuş. Çubukta zombilerin sayısı yazmaya devam etsin.'], i: [['@0:çubukta', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Radar kendini en alttaki satırda yeniden kuruyor. Bekleme süresi onun içinde.'], i: [['@0:alttaki', 'isaret', '14:' + KUR(0)]]},
    's2-ipucu2': {c: [T('On tickte bir istiyoruz, bir ticki kendiliğinden ekleniyor. Geriye kaç kalır?')], i: [['@0:geriye', 'fare', '14:0']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, duzen: 'esit', c: [
      [...T('On tickte bir istiyorum, bir tick zaten ekleniyor. Dokuz yazıyorum.'), 0.2], ['Çalıştırıyorum. İki zombi, saniyede yalnız iki arama!', null, 0.2],
    ], i: [['@0:dokuz', 'degistir', 14, '0', '9'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:zombi', 'fare', 'hotbar'], ['@1:saniyede', 'kutla', 'hotbar'], ...DURDUR('@1!', C2)]},
    // 3: bir kez sor
    's3-dogru': {c: ['Otuz üç aramadan bire indin, sayılar ise aynı! Döngüler artık kutuya bakıyor.'], i: [['@0', 'kutla', 'sohbet'], ['@0:sayılar', 'fare', 'sohbet']]},
    's3-ayni': {c: ['Sayılar doğru, ama döngü her turda çevreyi baştan tarıyor. Aramayı döngünün dışına al, sonucu kutuda tut.'], i: [['@0:sayılar', 'fare', 'sohbet'], ['@0:aramayı', 'isaret', '$yer']]},
    's3-uc': {c: [['Otuz üçten üçe indin, çok iyi! Ama sayan fonksiyon üç kez çağrılıyor. Aramayı main içine al, listeyi ona ver.', 'Otuz üçten üçe indin, çok iyi! Ama sayan fonksiyon üç kez çağrılıyor. Aramayı meyn içine al, listeyi ona ver.']], i: [['@0:aramayı', 'isaret', '$yer']]},
    's3-dongu': {c: ['Üç arama kaldı, az kaldı! Arama hâlâ türlerin döngüsünde. Onu döngüden önceye taşı.'], i: [['@0:onu', 'isaret', '$yer']]},
    's3-yarim': {c: ['Birini kutudan okuyorsun, güzel. Ama öteki hâlâ her turda bakkala gidiyor. O da kutuya baksın.'], i: [['@0:öteki', 'isaret', '$yer']]},
    's3-eskisi': {c: ['Fonksiyona listeyi verdin, ama içi hâlâ eski işi yapmaya çalışıyor. Parametrenin adını değiştir, döngüde onu kullan.'], i: [['@0:parametrenin', 'isaret', '$yer']]},
    's3-verilmedi': {c: ['Fonksiyon artık liste bekliyor, sen ona hâlâ c veriyorsun. Bulduğun listeyi ver.'].map((x) => [x, x.replace(' c ', ' ce ')]), i: [['@0:bulduğun', 'isaret', '$yer']]},
    's3-uzunluk': {c: ['Fonksiyona yalnız kaç kişi olduğunu söylemişsin. İçine bakabilmesi için listenin kendisini ver.'], i: [['@0:listenin', 'isaret', '$yer']]},
    's3-tepede': {c: [['En tepede dünya daha ortada yok, arayamazsın. Aramayı main içinde, döngüden önce yap.', 'En tepede dünya daha ortada yok, arayamazsın. Aramayı meyn içinde, döngüden önce yap.']], i: [['@0:arayamazsın', 'isaret', '$yer']]},
    's3-kacan': {c: ['Tek arama, güzel! Ama sayan döngü sonuncuyu atlıyor. Küçüktür zaten onu kapsıyor, bir eksiltme.'], i: [['@0:sonuncuyu', 'isaret', '$yer']]},
    's3-sayi': {c: ['Sayılar değişti. İki zombi, iki inek, sıfır domuz olmalı. Sayan satıra bir bak.'], i: [['@0', 'fare', 'sohbet'], ['@0:sayan', 'isaret', '$yer']]},
    's3-cok': {c: ['Arama hâlâ birden çok kez çalışıyor. Kodda tek bir arama satırı kalsın, o da döngülerin dışında.'], i: [['@0:tek', 'isaret', '$yer']]},
    's3-ipucu': {c: [['main içinde, döngüden önce bir kez ara. Sonucu bir kutuya koy.', 'Meyn içinde, döngüden önce bir kez ara. Sonucu bir kutuya koy.']], i: [['@0:döngüden', 'fare', '18:var p']]},
    's3-ipucu2': {c: ['Sayan fonksiyon dünya yerine liste alsın. Döngüsü o listenin uzunluğu kadar dönsün, sıradakine baksın.'], i: [['@0:liste', 'fare', '3:say(c'], ['@0:uzunluğu', 'fare', '8:length'], ['@0:sıradakine', 'fare', '10:[i]']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, duzen: 'esit', c: [
      [...['Aramayı main içinde bir kez yapıyorum, sonuç yakın kutusunda.'].flatMap((x) => [x, x.replace('main', 'meyn')]), 0.3], ['Sayan fonksiyona dünyayı değil, bu listeyi veriyorum.', null, 0.3], ['Fonksiyon da listeyi alıyor, döngüsü ona bakıyor.', null, 0.3], ['Çalıştırıyorum. İki, iki, sıfır. Hepsi tek aramayla!', null, 0.2],
    ], i: [
      ['@0:bir', 'degistir', 18, 'getSubject();', 'getSubject(),'], ['@0:yapıyorum', 'ekle', 18, `        pos = p.getPosition(),\n        yakin = ${CEVRE};`], ['@1:listeyi', 'degistir', 24, 'say(c', 'say(yakin'],
      ['@2:fonksiyon', 'degistir', 3, 'c,', 'liste,'], ['@2:alıyor', 'degistir', 5, 'pos = c.getSubject().getPosition(),', 'n = 0;'], ['@2:alıyor', 'degistir', 6, '        n = 0;', ''], ['@2:döngüsü', 'degistir', 8, CEVRE, 'liste'], ['@2:bakıyor', 'degistir', 10, CEVRE, 'liste'],
      ['@3', 'kod', C3], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:iki', 'fare', 'sohbet'], ['@3:tek', 'kutla', 'sohbet'],
    ]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [['s1-defter', 0], ['s1-el', 1], ['s1-dogru', 2]],
    2: [
      ['s2-ayni', B2], ['s2-iki', K2(KUR(2))], ['s2-sik', K2(KUR(4))], ['s2-seyrek', K2(KUR(19))], ['s2-ms', K2(KUR(500))], ['s2-kesir', K2(KUR(0.5))], ['s2-parantez', K2('c.scheduleScript(9, radar(c));')], ['s2-silinmis', K2()], ['s2-main', [...F('radar(c)', ...BAS2, ...BUL, ...SAY2, YAZ2), '', ...F('main(c)', KUR(9))]],
      ['s2-yaricap', DEG(B2, 'pos.z, 10', 'pos.z, 3')], ['s2-yazi', DEG(C2, '"§cZombi: §f" + n', '"§cZombi var"')], ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', C2],
    ],
    3: [
      ['s3-ayni', B3], ['s3-uc', K3(F('say(c, tur)', 'var pos = c.getSubject().getPosition(),', `    yakin = ${CEVRE},`, '    n = 0;', ...SAYAN('yakin')), ['var p = c.getSubject();', '', ...DON3(SOYLE('c'))])], ['s3-dongu', K3(LISTELI, ['var p = c.getSubject(),', '    pos = p.getPosition();', '', ...DON3(`var yakin = ${CEVRE};`, '', SOYLE('yakin'))])],
      ['s3-yarim', DEG(DEG(B3, '    n = 0;', `    yakin = ${CEVRE}, n = 0;`), `${CEVRE}.length`, 'yakin.length')], ['s3-eskisi', K3(HAZIR3, [...ARA, ...DON3(SOYLE('yakin'))])], ['s3-verilmedi', K3(LISTELI, [...ARA, ...DON3(SOYLE('c'))])], ['s3-uzunluk', K3(LISTELI, [...ARA, ...DON3(SOYLE('yakin.length'))])],
      ['s3-tepede', [TUR3, 'var yakin = c.getWorld().getEntities(0, 64, 0, 10);', '', ...LISTELI, '', ...F('main(c)', 'var p = c.getSubject();', '', ...DON3(SOYLE('yakin')))]], ['s3-kacan', DEG(C3, 'liste.length', 'liste.length - 1')], ['s3-sayi', DEG(C3, '=== tur', '!== tur')], ['s3-cok', K3(LISTELI, [...ARA, CEVRE + ';', '', ...DON3(SOYLE('yakin'))])],
      ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
