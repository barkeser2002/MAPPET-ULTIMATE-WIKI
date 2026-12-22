// 27. ders: sandığın içini oku, boş gözlerine ganimet koy, her oyuncuya günde bir kez aç. Biçim: ../OKU.md
import {GIRIS, OZET, UCLU, ders} from './sahne/arac.mjs';
const F = (bas, ...ic) => [`function ${bas}`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'], G = (...l) => ['{', ...l.map((x) => '    ' + x), '}'];
const KAPAL = 'c.getWorld().getInventory(c.getValue("x"), c.getValue("y"), c.getValue("z"))', XYZ = ['    x = c.getValue("x"),', '    y = c.getValue("y"),', '    z = c.getValue("z")'];
const GANIMET = 'var GANIMET = ["minecraft:bread", "minecraft:iron_ingot", "minecraft:emerald"]', DON = 'for (var i = 0; i < GANIMET.length; i++)', KAPVAR = 'var kap = dunya.getInventory(x, y, z);';
// 1. adım
const YOK = 'p.send("Burada kap yok.");', K1 = (...ic) => F('main(c)', 'var p = c.getSubject(),', '    dunya = c.getWorld(),', XYZ[0], XYZ[1], XYZ[2] + ';', '', ...ic), GOZ = 'p.send("Bu kapta " + kap.size() + " göz var.");';
const S1 = (sart, ...ic) => K1(`if (${sart})`, ...G(...ic), '', KAPVAR, '', GOZ), B1 = K1(KAPVAR, '', GOZ), C1 = S1('!dunya.hasInventory(x, y, z)', YOK, 'return;');
// 3. adım
const K3 = (koy) => [GANIMET + ';', '', ...F('main(c)', 'var dunya = c.getWorld(),', XYZ[0], XYZ[1], XYZ[2] + ';', '', 'if (!dunya.hasInventory(x, y, z)) return;', '', KAPVAR, '', DON, ...G(koy))], KOY = (g) => `kap.setStack(${g}, mappet.createItem(GANIMET[i], 1));`, B3 = K3(KOY('0')), C3 = K3(KOY('i'));
// 4. adım
const BOSLAR = F('bosGozler(kap)', 'var bos = [];', '', 'for (var i = 0; i < kap.size(); i++)', ...G('if (kap.getStack(i).isEmpty()) bos.push(i);'), '', 'return bos;'), HEPSI = DON + ' ganimetKoy(kap, GANIMET[i]);';
const K4 = (...ic) => [GANIMET + ';', '', ...BOSLAR, '', ...F('ganimetKoy(kap, id)', ...ic), '', ...F('main(c)', `var kap = ${KAPAL};`, '', 'if (!kap) return;', '', HEPSI)];
const KON = 'kap.setStack(goz, mappet.createItem(id, 1));', ZAR = 'Math.floor(Math.random() * kap.size())', LISTE = 'var bos = bosGozler(kap);', BITTI = 'if (bos.length === 0) return;', SEC = 'bos[Math.floor(Math.random() * bos.length)]';
const B4 = K4(`var goz = ${ZAR};`, '', KON), S4 = (goz) => K4(LISTE, '', BITTI, '', `var goz = ${goz};`, '', KON), C4 = S4(SEC);
// 5. adım
const KOYAN = F('ganimetKoy(kap, id)', LISTE, '', BITTI, '', `kap.setStack(${SEC}, mappet.createItem(id, 1));`), NOT5 = '// Burası eksik: bugün açtı mı?', SAYFA = '"sandik_" + x + "_" + y + "_" + z';
const K5 = (...ic) => [GANIMET + ';', '', ...BOSLAR, '', ...KOYAN, '', ...F('main(c)', 'var p = c.getSubject(),', '    defter = p.getStates(),', ...XYZ.slice(0, 2), XYZ[2] + ',', '    kap = c.getWorld().getInventory(x, y, z);', '', 'if (!kap) return;', '', ...ic, '', HEPSI)];
const ACTI = 'p.send("§cBu sandığı bugün açtın.");', IPTAL = 'c.cancel();', YAZ = 'defter.setNumber(sayfa, 1);', SURE = 'defter.setExpiry(sayfa, 86400);', SIL = 'kap.clear();';
const S5 = ({ad = SAYFA, sart = 'defter.has(sayfa)', ic = [ACTI, IPTAL, 'return;'], yaz = [YAZ, SURE], sil = ['', SIL]} = {}) => K5(`var sayfa = ${ad};`, '', `if (${sart})`, ...G(...ic), '', ...yaz, ...sil), B5 = K5(NOT5), C5 = S5();
// 6. adım
const K6 = (...ic) => [GANIMET + ';', '', ...F('main(c)', 'var dunya = c.getWorld(),', ...XYZ.slice(0, 2), XYZ[2] + ',', '    kap = dunya.getInventory(x, y, z);', '', 'if (!kap) return;', ...ic, '', DON, ...G('kap.setStack(10 + i * 3, mappet.createItem(GANIMET[i], 1));'))];
const NOTU = 'dunya.getTileEntity(x, y, z).getTileData()', ISARET = `if (!${NOTU}.getBoolean("ganimet")) return;`, B6 = K6('', SIL), C6 = K6(ISARET, '', SIL);
// 7. adım
const K7 = (...ic) => [GANIMET + ',', '    NADIR = "minecraft:nether_star";', '', ...BOSLAR, '', ...KOYAN, '', ...F('main(c)', 'var p = c.getSubject(),', '    dunya = c.getWorld(),', '    defter = p.getStates(),', ...XYZ.slice(0, 2), XYZ[2] + ',', '    kap = dunya.getInventory(x, y, z),', `    sayfa = ${SAYFA};`, '', 'if (!kap) return;', ISARET, '',
  'if (defter.has(sayfa))', ...G(ACTI, IPTAL, 'return;'), '', YAZ, SURE, SIL, '', HEPSI, ...ic)];
const NADIR = 'ganimetKoy(kap, NADIR);', DUYUR = 'p.send("§dNadir eşya!");', S7 = (sart, ...ic) => K7('', `if (${sart})`, ...G(...(ic.length ? ic : [NADIR, DUYUR]))), B7 = K7(), C7 = S7('Math.random() < 0.05');
// Gösterilerin kodları
const YERI = ['var p = c.getSubject(),', '    dunya = c.getWorld(),', XYZ[0], XYZ[1], XYZ[2] + ';', ''];
const SORAN = F('main(c)', ...YERI, 'p.send("Kaydı var mı: " + dunya.hasTileEntity(x, y, z));', 'p.send("Gözü var mı: " + dunya.hasInventory(x, y, z));');
const MEYVE = F('main(c)', `var kap = ${KAPAL};`, '', 'kap.setStack(13, mappet.createItem("minecraft:apple", 5));', 'kap.setStack(13, mappet.createItem("minecraft:golden_apple", 1));');
const KOLTUK = ['var BOS = [2, 5, 7];', '', ...F('main(c)', 'var sira = Math.floor(Math.random() * BOS.length);', '', 'c.getSubject().send("Zar: " + sira + ", koltuk: " + sira);')];
const KILIT = (...ek) => F('main(c)', 'c.getSubject().send("§cBu sandık kilitli.");', ...ek, 'return;');
const HEDIYE = F('main(c)', 'var p = c.getSubject(),', '    defter = p.getStates();', '', 'if (defter.has("hediye")) return p.send("§cYarın yine gel.");', '', 'defter.setNumber("hediye", 1);', '', 'p.giveItem(mappet.createItem("minecraft:cake", 1));');
const NOTOKU = F('main(c)', ...YERI, 'var not = dunya.getTileEntity(x, y, z).getTileData();', '', 'p.send("Ganimet mi: " + not.getBoolean("ganimet"));');
// Dünyalar
const SANDIK = {id: 'chest', yer: [0, 64, 4], meta: 2}, SAG = ['Sandığa sağ tıkla', 0, 64, 4], BLOK = (tik, kaplar, ek) => ({tetik: 'blok', tik, kaplar, ...ek});
const O1 = BLOK([SAG, ['Levhaya sağ tıkla', 2, 64, 4], ['Taşa sağ tıkla', -2, 64, 4]], [{...SANDIK, ic: {4: ['bread', 3], 11: 'iron_sword'}}, {id: 'standing_sign', yer: [2, 64, 4], yazi: ['Depo', 'Kapıyı kapat']}], {bloklar: [['stone', -2, 64, 4]]});
const O3 = BLOK([SAG], [SANDIK]), GUN = {kontrol: ['gun'], defterGoster: true}, O5 = BLOK([SAG, ['Öteki sandığa sağ tıkla', 3, 64, 4]], [SANDIK, {...SANDIK, yer: [3, 64, 4]}], GUN), O7 = BLOK([SAG], [{...SANDIK, veri: {ganimet: true}}], GUN);
const O6 = BLOK([['Ganimet sandığına sağ tıkla', 0, 64, 4], ['Oyuncunun sandığına sağ tıkla', 3, 64, 4]], [{...SANDIK, ad: 'Ganimet', veri: {ganimet: true}}, {...SANDIK, yer: [3, 64, 4], ic: {0: 'diamond', 1: ['gold_ingot', 12], 9: 'diamond_sword'}}]);
const TIK = 'tetik/blok', KAPAT = 'kap/kapat';
// Tahta parçaları
const CIM = [-1, 0, 1].flatMap((x) => [5, 6, 7, 8, 9].map((z) => ['grass', x, 63, z])), KON3 = (...b) => ({bak: [[0, 0.5, 4.7, 0, 27]], elde: [[0, null]], canlilar: [], ek: [[-20, [...CIM, ...b]]]});
/** Sandığın 27 gözü. renkli: [[göz numarası, yazı, zaman, renk]] */
const GOZLER = (y, an, renkli = [], boy = 98) => [
  {t: 'kod', x: 380, y: y - 22, w: 1160, punto: Math.round(boy * 1.5), an, r: 'turuncu', satirlar: [' ']},
  ...Array.from({length: 27}, (_, i) => ({t: 'buyuk', x: 420 + (i % 9) * 120, w: 120, y: y + Math.floor(i / 9) * boy, yazi: String(i), punto: 54, kod: true, an: an + Math.floor(i / 3), son: renkli.find((r) => r[0] === i)?.[2], r: 'sari'})),
  ...renkli.map(([i, yazi, z, r]) => ({t: 'buyuk', x: 420 + (i % 9) * 120, w: 120, y: y + Math.floor(i / 9) * boy, yazi, punto: 54, kod: true, an: z, r})),
];

export default ders({
  slug: 'sandiga-dokun', no: 27, seviye: 'orta', baslik: 'Sandığa dokun',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 7, kod: C7, ortam: O7, duzen: 'oyun', on: 0.9, art: 1.2, c: [
      'Zindanın sonunda bir sandık duruyor. Sağ tıklıyorum, içi ganimet dolu!',
      ['Kapatıp bir daha deniyorum. Olmaz, bugün açtın diyor!', null, 0.9],
      ['Ertesi güne geçiyorum. Sandık yeniden dolmuş. Bunu birlikte kuracağız.', null, 0.3],
    ], i: [
      ['@0:sonunda', 'kamera', {x: 0.5, z: 1.6, yon: 0, egim: 14}, 2], ['@0:duruyor', 'duzen', 'esit'], ['@0:sağ', 'panelbas', TIK], ['@0:dolu', 'kutla', 'oyun'],
      ['@1:kapatıp', 'panelbas', KAPAT], ['@1:daha', 'panelbas', TIK], ['@1:bugün', 'fare', 'sohbet'], ['@2:ertesi', 'panelbas', 'gun'], ['@2:sandık', 'panelbas', TIK],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Bugün kodun, dünyadaki bir sandığın içine uzanacak. Uzun bir ders, ama her adımı küçük.',
      'Kabı tanıyacağız, gözlerine eşya koyacağız, sandığı günde bir kez açtıracağız. En sonda da nadir eşya var.',
    ], perde: {gorsel: GIRIS(27, 'Orta', 'Sandığa dokun', [['Bu bir kap mı?', '@1:kabı'], ['Gözlere eşya koymak', '@1:gözlerine'], ['Günde bir kez', '@1:günde'], ['Nadir eşya', '@1:nadir']])}},
    {ad: 'kayit', bolum: 'Bu bir kap mı?', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Posta kutusunu düşün. Kutu başka, içindeki mektuplar başka. Oyunda da kutu bloktur, mektuplar ayrı bir kayıttır.',
      'Taşın kaydı yok. Levhanın kaydı var, yazısı orada durur, ama eşya gözü yok. Sandığın ise yirmi yedi gözü var.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 160, y: 110, w: 880, h: 720, ad: 'Blok', olcek: 1.2, son: '@1-6', gizle: '@1-4', ...KON3(['chest', 0, 64, 7, 2])},
      {t: 'kagit', x: 1120, y: 200, w: 640, baslik: 'Kaydı', gir: '@0:mektuplar', gizle: '@1-4', isler: [['3 ekmek', '@0:mektuplar+8'], ['1 kılıç', '@0:mektuplar+16']], okuma: [[1, '@0:ayrı'], [2, '@0:kayıttır']]},
      ...UCLU([['Taş', 'kayıt yok', '@1', KON3(['stone', 0, 64, 7])], ['Levha', 'kayıt var, göz yok', '@1:levhanın', KON3(['standing_sign', 0, 64, 7, 8])], ['Sandık', '27 göz', '@1:sandığın', KON3(['chest', 0, 64, 7, 2])]]),
    ]}},
    {ad: 'kap-yap', gosteri: true, adim: 1, kod: SORAN, ortam: O1, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Bloğa sağ tıklanınca bu script çalışıyor. Tıklanan yer, olayın içinden geliyor.', null],
      ['Dünyaya iki soru soruyorum. Taşta ikisi de hayır.', null, 0.2],
      ['Levhada kayıt var, göz yok. Sandıkta ikisine de evet!', null, 0.2],
    ], i: [
      ['@0:tıklanan', 'fare', '5:x = c'], ['@0:tıklanan', 'oku', [5, 6, 7], 2], ['@1:iki', 'fare', '9:hasTileEntity'], ['@1:soruyorum', 'fare', '10:hasInventory'], ['@1:taşta', 'panelbas', TIK + '#3'], ['@1:ikisi', 'fare', 'sohbet'],
      ['@2:levhada', 'panelbas', TIK + '#2'], ['@2:göz', 'fare', 'sohbet'], ['@2:sandıkta', 'panelbas', TIK], ['@2:evet', 'panelbas', KAPAT],
    ]},
    {ad: 'sira1', bolum: 'Kap yoksa söyle', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu kod sandıkta çalışıyor, levhada ve taşta hata veriyor. Düğmelere basıp dene.',
      'Kap olmayan yerde, burada kap yok yazsın ve dursun.',
    ], i: [['@0:sandıkta', 'fare', 'panel:tetik/blok'], ['@0:levhada', 'fare', 'panel:tetik/blok#2'], ['@0:taşta', 'fare', 'panel:tetik/blok#3'], ['@1:kap', 'fare', '9:getInventory'], ['@1:kap', 'isaret', '9:' + KAPVAR]]},
    {ad: 'soru', bolum: 'Kısa soru', soru: 2, duzen: 'soru', on: 0.5, c: ['Kısa bir soru. Sandığı biri kırdı, orada artık hava var. Kod yine de o yerdeki kabı isterse ne gelir?']},
    {ad: 'goz', bolum: 'Gözlere eşya koy', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Sandığın gözleri bunlar. Saymaya sıfırdan başlarız, son göz yirmi altı.',
      'Bir göze eşya koymak, park yerine araba çekmek gibidir. Tek fark, eskisi kenara çekilmez, yok olur.',
      'On üçe elma koydum. Yine on üçe kılıç koyarsam, elma gider.',
    ], perde: {gorsel: [
      ...GOZLER(130, 4, [[0, '0', '@0:sıfırdan', 'pembe'], [26, '26', '@0:yirmi', 'pembe']]),
      {t: 'kutu', x: 420, y: 520, boy: 330, ad: 'göz 13', r: 'yesil', gir: '@1:göze', goster: '@1:göze', deger: [['@2:elma', 'elma'], ['@2:kılıç', 'kılıç']]},
      {t: 'buyuk', x: 850, w: 900, y: 620, yazi: 'eklemez, değiştirir', punto: 88, an: '@1:eskisi', r: 'pembe'},
    ]}},
    {ad: 'goz-yap', gosteri: true, adim: 3, kod: MEYVE, ortam: O3, duzen: 'esit', on: 0.5, art: 1, c: [
      ['İki meyve koyuyorum, ikisi de on üçe. Sandığı açınca yalnız altın elma var.', null, 0.1],
      ['İkincisini on dörde alıyorum.', null, 0.2],
      ['Şimdi ikisi de yerinde!', null, 0.2],
    ], i: [
      ['@0:ikisi', 'fare', '6:13'], ['@0:açınca', 'tikla', 'calistir'], ['@0:altın', 'fare', 'panel:kap/al/13'], ['@1:ikincisini', 'panelbas', KAPAT], ['@1:dörde', 'degistir', 6, '13', '14'], ['@2', 'tikla', 'calistir'], ['@2:yerinde', 'fare', 'panel:kap/al/14'],
    ]},
    {ad: 'sira3', bolum: 'Üç eşya, üç göz', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Döngü üç eşya koyuyor, ama hepsi aynı göze gidiyor. Sandıkta yalnız sonuncusu kalıyor.',
      'Her eşya kendi gözüne gitsin.',
    ], i: [['@0:döngü', 'fare', '14:for'], ['@0:aynı', 'fare', '16:0'], ['@1:kendi', 'isaret', '16:setStack(0']]},
    {ad: 'bosgoz', bolum: 'Boş koltuk seç', gosteri: true, adim: 4, kod: B4, ortam: O3, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Gerçek ganimet dağınık durur, o yüzden gözü zarla seçelim. Ama zar iki kez aynı gelirse, ikinci eşya birinciyi siler.',
      'Sinemada bilet satan kişi, sana yalnız boş koltukları gösterir. Biz de boş gözlerin listesini çıkarıp oradan seçeceğiz.',
      'Dikkat et, zar sana listedeki sırayı söyler. Göz numarası, o sırada yazan sayıdır.',
    ], perde: {gorsel: [
      ...GOZLER(90, 4, [[4, 'dolu', '@1:yalnız', 'pembe'], [11, 'dolu', '@1:yalnız', 'pembe'], [20, 'dolu', '@1:yalnız', 'pembe']]),
      {t: 'buyuk', y: 540, yazi: 'aynı göz, iki eşya: biri gider', punto: 80, an: '@0:aynı', son: '@1-6', r: 'pembe'},
      {t: 'parcali', x: 160, y: 560, w: 1600, punto: 72, gir: '@1:listesini', parcalar: [['bos = ['], ['2', 'sıra 0', '@2:zar', 'sari', 'ust'], [',    '], ['5', 'sıra 1', '@2:zar+5', 'sari', 'ust'], [',    '], ['7', 'sıra 2', '@2:zar+10', 'yesil', 'ust'], [']']]},
      {t: 'buyuk', y: 790, yazi: 'bos[2] = göz 7', punto: 90, kod: true, an: '@2:göz', r: 'yesil'},
    ]}},
    {ad: 'bos-yap', gosteri: true, adim: 4, kod: KOLTUK, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Üç boş koltuk var. Zar atıyorum, ama sıranın kendisini koltuk sanıyorum. Yanlış yere oturduk.', null, 0.1],
      ['Listeden, o sıradaki koltuğu istiyorum.', null, 0.2],
      ['Şimdi gerçekten boş olan bir koltuk çıktı.', null, 0.2],
    ], i: [
      ['@0:üç', 'fare', '1:[2, 5, 7]'], ['@0:atıyorum', 'tikla', 'calistir'], ['@0:koltuk#2', 'fare', '7:sira);'], ['@0:yanlış', 'fare', 'sohbet'], ['@1:listeden', 'degistir', 7, 'koltuk: " + sira', 'koltuk: " + BOS[sira]'], ['@2', 'tikla', 'calistir'], ['@2:koltuk', 'fare', 'sohbet'],
    ]},
    {ad: 'sira4', bolum: 'Hiçbir eşya kaybolmasın', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Boş gözleri bulan fonksiyon hazır. Gözü bütün sandıktan değil, onun verdiği listeden seç.',
      'Liste boşsa hiçbir şeye dokunma.',
    ], i: [['@0:boş', 'fare', '3:bosGozler'], ['@0:gözü', 'fare', '17:var goz'], ['@0:gözü', 'isaret', `17:var goz = ${ZAR};`]]},
    {ad: 'gunluk', bolum: 'Günde bir kez', gosteri: true, adim: 5, kod: B5, ortam: O5, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Kim ne zaman açtı, bunu oyuncunun defterine yazarız. Satırın adında sandığın yeri de olsun ki, iki sandık karışmasın.',
      ['Satıra bir ömür verebilirsin. Bir gün, seksen altı bin dört yüz saniyedir. Süre bitince satır kendi silinir.', null],
      'Bir de, sandığın içi ortaktır. Senden kalanı sıradaki oyuncu görür. Yenisini koymadan içini boşalt.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 130, y: 150, w: 800, baslik: 'Oyuncunun defteri', gir: 4, isler: [['sandik_0_64_4', '@0:satırın'], ['sandik_3_64_4', '@0:iki']], okuma: [[1, '@0:satırın'], [2, '@0:iki'], [1, '@1:satıra']]},
      {t: 'kod', x: 1000, y: 180, w: 800, punto: 37, an: '@1:satıra', r: 'sari', satirlar: ['defter.setExpiry(sayfa, 86400);']}, {t: 'buyuk', x: 1000, w: 800, y: 330, yazi: '24 x 60 x 60 saniye', punto: 66, an: '@1:gün', r: 'sari'},
      {t: 'kod', x: 1000, y: 540, w: 800, punto: 37, an: '@2:boşalt', r: 'yesil', satirlar: ['kap.clear();']}, {t: 'buyuk', x: 1000, w: 800, y: 690, yazi: 'artık kalmaz', punto: 66, an: '@2:boşalt+6', r: 'yesil'},
      {t: 'oyun', x: 130, y: 550, w: 800, h: 320, ad: 'Sandık ortak', olcek: 0.85, goster: '@2:sandığın', ...KON3(['chest', 0, 64, 7, 2])},
    ]}},
    {ad: 'gun-yap', gosteri: true, adim: 5, kod: HEDIYE, ortam: GUN, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Günlük hediye yapıyorum. Satır yazılıyor, ömrü yok. Ömrünü ekliyorum, bir gün.', null, 0.1],
      ['Pastayı aldım. İkinci seferde yarın gel diyor.', null, 0.2],
      ['Ertesi güne geçiyorum. Satır silindi, pasta yine geldi!', null, 0.2],
    ], i: [
      ['@0:satır', 'fare', '8:setNumber'], ['@0:ömrünü', 'ekle', 8, '    defter.setExpiry("hediye", 86400);'], ['@1', 'tikla', 'calistir'], ['@1:ikinci', 'tikla', 'calistir'], ['@1:yarın', 'fare', 'sohbet'],
      ['@2:ertesi', 'panelbas', 'gun'], ['@2:satır', 'fare', 'defter'], ['@2:pasta', 'tikla', 'calistir'], ['@2:geldi', 'fare', 'hotbar'],
    ]},
    {ad: 'kilit-yap', gosteri: true, adim: 5, kod: KILIT(), ortam: O3, duzen: 'esit', on: 0.4, art: 0.9, c: [
      ['Şimdi sandığı kapalı tutalım. Kilitli yazıp duruyorum, ama sandık yine açılıyor!', null, 0.1],
      ['Çünkü yalnız kod durdu, tıklama sürüyor. Tıklamayı da iptal ediyorum.', null, 0.2],
      ['İşte bu kez açılmadı.', null, 0.2],
    ], i: [['@0:kilitli', 'fare', '3:kilitli'], ['@0:yazıp', 'tikla', 'calistir'], ['@1:çünkü', 'panelbas', KAPAT], ['@1:kod', 'fare', '4:return'], ['@1:iptal', 'ekle', 3, '    c.cancel();'], ['@2', 'tikla', 'calistir'], ['@2:açılmadı', 'fare', 'sohbet']]},
    {ad: 'sira5', bolum: 'Günlük sandık', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Bugün açmış oyuncuya söyle, tıklamayı iptal et ve dur.',
      'Açmamışsa bir günlük satırını yaz, sandığın içini boşalt. Dolduran döngü altta hazır.',
    ], i: [['@0:bugün', 'fare', '35://'], ['@0:bugün', 'isaret', '35:' + NOT5], ['@1:dolduran', 'fare', '37:for']]},
    {ad: 'isaret', bolum: 'Yalnız işaretli sandık', gosteri: true, adim: 6, kod: B6, ortam: O6, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Bir tehlike var. Bu script dünyadaki bütün sandıklarda çalışır. Ayşe evindeki sandığı açar, elmasları silinir!',
      'O yüzden ganimet sandığına bir işaret koyarız. Her sandığın, senin yazabileceğin bir not kâğıdı vardır.',
      'İşaret varsa doldur. Yoksa hiç dokunma.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 130, y: 100, w: 780, h: 520, ad: 'Zindandaki sandık', olcek: 1.05, goster: '@0:bütün', yer: 'kale', ...KON3(['chest', 0, 64, 7, 2]), bak: [[0, 0.5, 3.4, 0, 20]]},
      {t: 'oyun', x: 1010, y: 100, w: 780, h: 520, ad: "Ayşe'nin sandığı", olcek: 1.05, ...KON3(['chest', 0, 64, 7, 2]), parcacik: [['@0:elmasları', 'smoke', 0.5, 65, 7.2, 14, 0.4, 1]], sohbet: [['@0:silinir', '§cElmaslarım nerede?']]},
      {t: 'buyuk', x: 130, w: 780, y: 660, yazi: 'ganimet: true', punto: 78, kod: true, an: '@1:işaret', r: 'yesil'}, {t: 'buyuk', x: 1010, w: 780, y: 660, yazi: 'işaret yok', punto: 78, an: '@1:her', r: 'pembe'},
      {t: 'buyuk', x: 130, w: 780, y: 780, yazi: 'doldur', punto: 72, an: '@2:doldur', r: 'yesil'}, {t: 'buyuk', x: 1010, w: 780, y: 780, yazi: 'dokunma', punto: 72, an: '@2:dokunma', r: 'pembe'},
    ]}},
    {ad: 'isaret-yap', gosteri: true, adim: 6, kod: NOTOKU, ortam: O6, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Not kâğıdını alıp, ganimet yazıyor mu diye bakıyorum.', null, 0.1],
      ['Zindandaki sandıkta true.', 'Zindandaki sandıkta tru.', 0.2],
      ['Ayşe’nin sandığında false, çünkü oraya hiç yazılmadı.', 'Ayşenin sandığında fols, çünkü oraya hiç yazılmadı.', 0.2],
    ], i: [['@0:not', 'fare', '9:getTileData'], ['@0:ganimet', 'fare', '11:getBoolean'], ['@1', 'panelbas', TIK], ['@2', 'panelbas', KAPAT], ['@2:sandığında', 'panelbas', TIK + '#2'], ['@2:hiç', 'panelbas', KAPAT], ['@2:yazılmadı', 'fare', 'sohbet']]},
    {ad: 'sira6', bolum: 'Elmasları kurtar', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. İkinci düğme oyuncunun sandığı. Oraya basarsan elmasları gider.',
      'İşareti olmayan sandıkta kod hemen dursun, hiçbir şeyi silmesin.',
    ], i: [['@0:ikinci', 'fare', 'panel:tetik/blok#2'], ['@1:işareti', 'fare', '11:if'], ['@1:silmesin', 'isaret', '13:' + SIL]]},
    {ad: 'nadir', bolum: 'Yüzde beş şans', gosteri: true, adim: 7, kod: B7, ortam: O7, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Geriye heyecan kaldı. Bazen, çok az, sandıktan nadir bir eşya çıksın.',
      'Zar sıfır ile bir arasında bir sayı verir. O arayı yirmi parçaya böl. İlk küçücük parça, yüzde beş.',
      'Sayı oraya düşerse şans tuttu. Düşmezse bir şey olmaz.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 560, y: 80, w: 800, h: 400, ad: 'Yirmi günde bir', olcek: 1.1, ...KON3(['chest', 0, 64, 7, 2]), esyalar: [[4, 'nether_star', '@0:nadir']], secili: 4, baslik: ['@0:nadir', '§dNadir eşya!']},
      ...Array.from({length: 20}, (_, i) => ({t: 'buyuk', x: 160 + i * 80, w: 80, y: 570, yazi: '■', punto: 84, an: `@1:arayı+${Math.floor(i / 2)}`, r: i ? 'mavi' : 'yesil'})),
      {t: 'buyuk', x: 100, w: 200, y: 520, yazi: '0', punto: 48, kod: true, an: '@1:sıfır', r: 'sari'}, {t: 'buyuk', x: 1620, w: 200, y: 520, yazi: '1', punto: 48, kod: true, an: '@1:sıfır', r: 'sari'}, {t: 'buyuk', x: 100, w: 280, y: 675, yazi: 'yüzde 5', punto: 54, an: '@1:küçücük', r: 'yesil'},
      {t: 'buyuk', x: 160, w: 760, y: 770, yazi: '0.03 tuttu!', punto: 84, kod: true, an: '@2:tuttu', r: 'yesil'}, {t: 'buyuk', x: 1000, w: 760, y: 770, yazi: '0.60 tutmadı', punto: 84, kod: true, an: '@2:düşmezse', r: 'mavi'},
    ]}},
    {ad: 'sira7', bolum: 'Nadir eşyayı ekle', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Bütün parçalar hazır, yalnız şans eksik.',
      'Döngüden sonra şansı sor. Tutarsa nadir eşyayı boş bir göze koy ve oyuncuya haber ver.',
    ], i: [['@0:bütün', 'fare', '25:main'], ['@1:döngüden', 'fare', '50:for'], ['@1:döngüden', 'isaret', '50:for'], ['@1:haber', 'fare', 'gorev']]},
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.5, c: [
      'Şimdi aynı sandığı kendi dünyana kur. Listeyi sırayla yap, yaptığını işaretle.',
      'Sandığın üstüne çıkıp komutu yazınca, not kâğıdına işaret konur.',
    ], i: [['@0:listeyi', 'fare', 'madde-0'], ['@0:işaretle', 'isaret', 'madde-0'], ['@1:sandığın', 'fare', 'madde-1']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kod: C7, ortam: O7, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Karşında kap var mı, bunu hep sor.',
      'Göze koymak eklemez, değiştirir. Boş gözlerin listesinden seç.',
      'Defterdeki satırda sandığın yeri ve bir ömür olsun.',
      'İşareti olmayan sandığa hiç dokunma.',
    ], perde: {gorsel: OZET([['hasInventory: kap var mı?', '@0:kap'], ['setStack değiştirir.', '@1'], ['Satır: yer ve ömür.', '@2'], ['İşaret yoksa dokunma.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Kendi ganimet sandığını kurdun, eline sağlık! Sıradaki derste blokların kendisini okuyup değiştireceğiz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-ayni', hicsohbet: 's1-ters'},
      durum: [
        {hata: null, kod: 'if\\s*\\(\\s*!\\s*hasInventory', ad: 's1-kime', yer: '~hasInventory'}, {hata: null, kod: '!\\s*dunya\\.hasTileEntity', ad: 's1-kayit', yer: '~hasTileEntity'}, {hata: null, kod: 'if\\s*\\(\\s*dunya\\.hasInventory\\([^\\n]*\\)\\)\\s*\\{?\\s*p\\.send\\("Burada', ad: 's1-ters', yer: '~hasInventory'}, {kod: '"minecraft:chest"', ad: 's1-adi', yer: '~minecraft:chest'},
        {kod: 'size\\(\\)[\\s\\S]*hasInventory', ad: 's1-gec', yer: '~hasInventory'}, {kod: 'hasInventory[\\s\\S]*(kap|yok)', yok: 'return|else', ad: 's1-durma', yer: '~hasInventory'}, {neden: 'yazmadı', kod: 'hasInventory[\\s\\S]*return', ad: 's1-yazi', yer: '~hasInventory'}, {neden: 'Hunide', ad: 's1-huni', yer: '~göz var'},
      ],
    },
    2: {soru: ['s2-yeni', 's2-bos', 's2-dogru', 's2-canta'], ipucu: ['s2-ipucu']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-ayni', hicsohbet: 's3-ayni'},
      durum: [
        {hata: null, kod: 'setStack\\(\\s*GANIMET', ad: 's3-numara', yer: '~setStack'}, {kod: 'giveItem', ad: 's3-oyuncu', yer: '~giveItem'}, {kod: 'setStack\\([^\\n]*random', ad: 's3-zar', yer: '~setStack'}, {kod: 'setStack\\(\\s*(\\d{2,}\\s*\\+\\s*i|i\\s*\\+\\s*\\d{2,})', ad: 's3-disari', yer: '~setStack'}, {kod: 'setStack\\(\\s*(kap\\.size|GANIMET\\.length)', ad: 's3-disari', yer: '~setStack'},
        {kod: 'GANIMET\\[\\s*\\d\\s*\\]', ad: 's3-ayni-esya', yer: '~GANIMET['}, {kod: 'setStack\\(\\s*[1-9]\\d*\\s*,', ad: 's3-sabit', yer: '~setStack'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-ayni', eksik: 's4-ayni', hicsohbet: 's4-ayni'},
      durum: [
        {hata: null, kod: 'ganimetKoy[\\s\\S]*bosGozler\\(\\s*\\)', ad: 's4-kap', yer: '~bosGozler()'}, {hata: null, kod: 'ganimetKoy[\\s\\S]*bosGozler\\s*;', ad: 's4-parantez', yer: '~bosGozler;'}, {hata: null, kod: 'ganimetKoy[\\s\\S]*bos\\[\\s*Math\\.random', ad: 's4-kusurat', yer: '~bos[Math'}, {hata: null, kod: 'ganimetKoy[\\s\\S]*random\\(\\)\\s*\\*\\s*kap\\.size[\\s\\S]*isEmpty', ad: 's4-atla', yer: '~isEmpty())'},
        {hata: null, kod: 'bos\\[[^\\n]*kap\\.size', ad: 's4-boyu', yer: '~kap.size())]'}, {hata: null, kod: 'ganimetKoy[\\s\\S]*random\\(\\)\\s*\\*\\s*bos\\.length', yok: 'bos\\[', ad: 's4-sira', yer: '~bos.length)'}, {hata: null, kod: 'bos\\[\\s*Math\\.floor', yok: 'bos\\.length\\s*(===?|<|>)|!bos\\.length', ad: 's4-dolu', yer: '~bos[Math'}, {hata: null, kod: 'ganimetKoy[\\s\\S]*bosGozler\\(kap\\);[\\s\\S]*random\\(\\)\\s*\\*\\s*kap\\.size', ad: 's4-kullan', yer: '~kap.size())'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-ayni', eksik: 's5-ayni', hicsohbet: 's5-ayni'},
      durum: [
        {hata: null, kod: '!\\s*defter\\.has', ad: 's5-ters', yer: '~defter.has'}, {hata: null, kod: 'has\\(sayfa[\\s\\S]*', yok: 'setNumber|setString|defter\\.set\\(|defter\\.add', ad: 's5-yazmadi', yer: '~defter.has'}, {neden: 'İlk tıklamada', kod: 'cancel', ad: 's5-hep', yer: '~cancel'}, {neden: 'bugün açtın', kod: 'defter\\.has[\\s\\S]*set', ad: 's5-mesaj', yer: '~defter.has'},
        {neden: 'ikinci kez ganimet', kod: 'defter\\.has', ad: 's5-durma', yer: '~defter.has'}, {neden: 'return yalnız', ad: 's5-iptal', yer: '~return;', iyi: true}, {neden: 'Birinci sandık', ad: 's5-yer', yer: '~defter.has'}, {neden: 'Bir gün geçti', kod: 'setExpiry', ad: 's5-uzun', yer: '~setExpiry'}, {neden: 'Bir gün geçti', kod: 'defter\\.has', ad: 's5-omur', yer: '~setNumber', iyi: true}, {neden: 'Sen almadan', kod: 'defter\\.has', ad: 's5-artik', yer: '~setNumber', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-ayni', eksik: 's6-ayni', hicsohbet: 's6-ayni'},
      durum: [
        {hata: null, kod: 'getTileEntity\\([^)]*\\)\\s*\\.\\s*getBoolean', ad: 's6-kagit', yer: '~getBoolean'}, {hata: null, kod: '\\.getData\\(\\)', ad: 's6-kopya', yer: '~getData()'}, {hata: null, kod: 'setBoolean', ad: 's6-yazma', yer: '~setBoolean'}, {hata: null, kod: 'clear\\(\\)[\\s\\S]*getTileData', ad: 's6-gec', yer: '~kap.clear'}, {hata: null, kod: 'if\\s*\\(\\s*dunya\\.getTileEntity[^\\n]*getBoolean[^\\n]*return', ad: 's6-ters', yer: '~getBoolean'},
        {hata: null, kod: 'cancel', ad: 's6-iptal', yer: '~cancel'}, {neden: 'İşaretli sandıkta', kod: 'getTileData', ad: 's6-ad', yer: '~getTileData'}, {neden: 'Çimene', kod: 'getTileData', ad: 's6-kap', yer: '~getTileData'},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-ayni', eksik: 's7-ayni', hicsohbet: 's7-ayni'},
      durum: [
        {hata: null, kod: 'random\\(\\)\\s*<=?\\s*[1-9]', ad: 's7-bes', yer: '~Math.random() <'}, {hata: null, kod: 'random\\(\\)\\s*<=?\\s*0?\\.[1-9]', ad: 's7-yarim', yer: '~Math.random() <'}, {hata: null, kod: 'random\\(\\)\\s*>', ad: 's7-ters', yer: '~Math.random() >'}, {hata: null, kod: 'main[\\s\\S]*setStack\\(\\s*\\d+\\s*,[^\\n]*NADIR', ad: 's7-elle', yer: '~setStack(0'}, {hata: null, kod: 'giveItem', ad: 's7-oyuncu', yer: '~giveItem'}, {hata: null, kod: 'ganimetKoy\\(kap,\\s*"NADIR"', ad: 's7-tirnak', yer: '~"NADIR"'},
        {kod: '<\\s*0?\\.05', yok: 'main[\\s\\S]*ganimetKoy\\(kap, NADIR', ad: 's7-konmadi', yer: '~0.05'}, {neden: 'Nadir eşya!', ad: 's7-haber', yer: '~NADIR);', iyi: true}, {neden: 'tutmayınca', kod: '<\\s*0?\\.05', ad: 's7-disarida', yer: '~Nadir eşya!'}, {kod: 'main[\\s\\S]*ganimetKoy\\(kap, NADIR', yok: 'main[\\s\\S]*random', ad: 's7-hep', yer: '~NADIR);'},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    's1-dogru': {c: ['Sandık, levha, taş, huni. Artık hepsinin cevabı doğru!'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ayni': {c: ['Levhada göz olmadığı için kap boş geliyor, kod da orada duruyor. Kabı istemeden kap var mı diye sor.'], i: [['@0:kap', 'isaret', '9:'], ['@0:sor', 'fare', '9:']]},
    's1-kime': {c: ['Bu soru dünyaya sorulur. Başına dünya ve nokta koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-kayit': {c: ['Bu soru kayıt var mı diye sorar, levha da evet der. Bize eşya gözü soran lazım.'], i: [['@0', 'isaret', '$yer']]},
    's1-ters': {c: ['Tam tersi olmuş, sandığa kap yok diyor. Başına ünlem koy, değilse demek.'], i: [['@0', 'isaret', '$yer']]},
    's1-adi': {c: ['Bununla yalnız sandık geçer, huni ve fırın dışarıda kalır. Bloğun adına değil, gözü var mı diye bak.'], i: [['@0', 'isaret', '$yer']]},
    's1-gec': {c: ['Soru geç kalmış, kap boşken üstteki satır çoktan hata verdi. Onu yukarı taşı.'], i: [['@0', 'isaret', '$yer']]},
    's1-durma': {c: ['Mesajı yazıyor, ama durmuyor, aşağıda yine hata veriyor. Mesajın altında işi bitir.'], i: [['@0:mesajın', 'isaret', '$yer']]},
    's1-yazi': {c: ['Duruyor, güzel. Oyuncu da nedenini görsün, burada kap yok yazsın.'], i: [['@0:oyuncu', 'isaret', '$yer']]},
    's1-huni': {c: ['Hunide beş göz var, kod başka bir sayı söyledi. Sayıyı elle yazma, kaba sor.'], i: [['@0', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Kabı alan satırın üstüne bir soru yaz. Dünyada, bu yerde eşya gözü yok mu?'], i: [['@0:kabı', 'isaret', '9:']]},
    's1-ipucu2': {c: ['Ünlem, değilse demek. Göz yoksa mesajı yaz ve dur.'], i: [['@0:göz', 'fare', '9:']]},
    's1-goster': {gosteri: true, kod: B1, ortam: O1, c: [['Kabı istemeden, göz var mı diye soruyorum. Yoksa söyleyip duruyorum.', null, 0.2], ['Levhaya basıyorum. Hata yok, kap yok diyor.', null, 0.2]],
      i: [['@0:kabı', 'ekle', 8, '    if (!dunya.hasInventory(x, y, z))\n    {\n        ' + YOK + '\n        return;\n    }\n'], ['@1:levhaya', 'panelbas', TIK + '#2'], ['@1:hata', 'fare', 'sohbet']]},
    's2-dogru': {c: [['Doğru! null, yani hiçbir şey gelir. Ona dokunan ilk satır hata verir, o yüzden hep soruyoruz.', 'Doğru! nal, yani hiçbir şey gelir. Ona dokunan ilk satır hata verir, o yüzden hep soruyoruz.']]},
    's2-yeni': {c: ['Bu emir yalnız bakar, dünyaya bir şey koymaz.']},
    's2-bos': {c: ['Boş gözler ancak yerinde duran bir sandıkta olur. Burada sandık yok.']},
    's2-canta': {c: ['Oyuncunun envanteri ayrı bir emirle gelir. Burada dünyaya soruyoruz.']},
    's2-ipucu': {c: ['Az evvel levhaya basınca ne olmuştu, onu düşün.']},
    's3-dogru': {c: ['Ekmek, demir, zümrüt. Üçü de kendi gözünde!'], i: [['@0', 'kutla', 'oyun']]},
    's3-ayni': {c: ['Üçü de sıfırıncı göze gitti, her gelen öncekini sildi. Göz numarası her turda değişsin.'], i: [['@0:göz', 'isaret', '16:']]},
    's3-numara': {c: ['Göz yerine eşyanın adı yazılmış. İlk değer bir sayı olmalı, kaçıncı göz.'], i: [['@0', 'isaret', '$yer']]},
    's3-oyuncu': {c: ['Eşyalar oyuncunun eline gitti, sandık boş kaldı. Kabın gözüne koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-zar': {c: ['Zar güzel fikir, ama aynı sayı iki kez gelirse eşya kaybolur. Şimdilik sırayla koy, zarı birazdan ekleyeceğiz.'], i: [['@0', 'isaret', '$yer']]},
    's3-disari': {c: ['Bu göz sandıkta yok, son göz yirmi altı. Saymaya sıfırdan başla.'], i: [['@0', 'isaret', '$yer']]},
    's3-ayni-esya': {c: ['Gözler ayrı, ama hep aynı eşya geliyor. Eşyayı da turun numarasıyla seç.'], i: [['@0', 'isaret', '$yer']]},
    's3-sabit': {c: ['Numara değişti, ama üçü yine aynı gözde. Her turda değişen bir sayı lazım, döngüde hazır duruyor.'], i: [['@0', 'isaret', '$yer'], ['@0:döngüde', 'fare', '14:i++']]},
    's3-ipucu': {c: ['Döngü sıfır, bir, iki diye sayıyor. O sayının kutusunu göz numarası yap.'], i: [['@0:döngü', 'fare', '14:i++'], ['@0:göz', 'isaret', '16:']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, c: [['Göz numarasını, döngünün sayısı yapıyorum.', null, 0.2], ['Çalıştırıyorum. Üçü de sandıkta.', null, 0.2]], i: [['@0:göz', 'degistir', 16, 'setStack(0,', 'setStack(i,'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:üçü', 'fare', 'panel:kap/al/2']]},
    's4-dogru': {c: ['Zar kaç gelirse gelsin, hiçbir eşya kaybolmuyor!'], i: [['@0', 'kutla', 'oyun']]},
    's4-ayni': {c: ['Zar iki kez aynı gelince bir eşya kayboluyor. Boş gözlerin listesini al, gözü oradan seç.'], i: [['@0:gözü', 'isaret', '17:'], ['@0:boş', 'fare', '3:']]},
    's4-kap': {c: ['Fonksiyon hangi kaba bakacağını bilmiyor. Parantezin içine kabı ver.'], i: [['@0', 'isaret', '$yer']]},
    's4-parantez': {c: ['Fonksiyonun adını yazmışsın, ama çalıştırmamışsın. Yanına parantez aç, içine kabı koy.'], i: [['@0', 'isaret', '$yer']]},
    's4-kusurat': {c: ['Zar küsuratlı çıkar, listede öyle bir sıra yok. Aşağı yuvarla.'], i: [['@0', 'isaret', '$yer']]},
    's4-atla': {c: ['Doluysa geçiyor, eskisini silmiyor. Ama o turun eşyası da hiç konmuyor. Baştan boşların listesinden seç.'], i: [['@0:doluysa', 'isaret', '$yer']]},
    's4-boyu': {c: ['Liste doğru, zar yanlış boyda. Sandık kadar değil, liste kadar olsun.'], i: [['@0', 'isaret', '$yer']]},
    's4-sira': {c: ['Bu, listedeki sıra, göz numarası değil. Köşeli parantezle, listenin o sırasındaki sayıyı al.'], i: [['@0', 'isaret', '$yer']]},
    's4-dolu': {c: ['Seçim doğru! Sandık doluysa liste boş kalır, seçecek bir şey olmaz. O zaman baştan dur.'], i: [['@0:sandık', 'isaret', '$yer']]},
    's4-kullan': {c: ['Listeyi çıkardın, ama göz hâlâ bütün sandıktan seçiliyor. Listeden seç.'], i: [['@0:göz', 'isaret', '$yer']]},
    's4-ipucu': {c: ['İlk iş, hazır fonksiyondan boş gözleri iste ve bir kutuya koy. Kutu boşsa dur.'], i: [['@0:hazır', 'fare', '3:'], ['@0:kutuya', 'isaret', '17:']]},
    's4-ipucu2': {c: ['Zarı listenin boyuna göre at. Çıkan sıradaki sayıyı, köşeli parantezle al.'], i: [['@0:zarı', 'isaret', '17:']]},
    's4-goster': {gosteri: true, kod: B4, ortam: O3, c: [['Boş gözleri istiyorum. Hiç yoksa duruyorum.', null, 0.2], ['Zarı listeye göre atıp, o sıradaki gözü alıyorum.', null, 0.2], ['Çalıştırıyorum. Dağınık, ama üçü de burada.', null, 0.2]],
      i: [['@0:boş', 'ekle', 16, `    ${LISTE}\n\n    ${BITTI}\n`], ['@1:zarı', 'degistir', 21, ZAR + ';', SEC + ';'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:üçü', 'fare', 'oyun']]},
    's5-dogru': {c: ['Herkese günde bir kez, her sandık ayrı! Ertesi güne geçip yeniden dene.'], i: [['@0', 'kutla', 'oyun'], ['@0:ertesi', 'fare', 'panel:gun']]},
    's5-ayni': {c: ['Sandık her tıklamada doluyor. Satırın adını kur, defterde varsa durdur, yoksa yaz.'], i: [['@0:satırın', 'isaret', '35:']]},
    's5-ters': {c: ['Tersine olmuş, ilk kez geleni çeviriyor. Satır defterde varsa durmalı, ünlemi kaldır.'], i: [['@0', 'isaret', '$yer']]},
    's5-yazmadi': {c: ['Deftere bakıyorsun, ama hiçbir şey yazmıyorsun. Durmayan oyuncu için satırı yaz.'], i: [['@0:durmayan', 'isaret', '$yer']]},
    's5-hep': {c: ['Şimdi sandık hiç açılmıyor. İptal yalnız bugün açmış oyuncu için, süslü parantezin içinde olsun.'], i: [['@0', 'isaret', '$yer']]},
    's5-mesaj': {c: ['Durduruyor, ama nedenini söylemiyor. Bu sandığı bugün açtın yaz.'], i: [['@0:bu', 'isaret', '$yer']]},
    's5-durma': {c: ['Söylüyor, ama durmuyor, ganimeti yine veriyor. Mesajdan sonra işi bitir.'], i: [['@0:mesajdan', 'isaret', '$yer']]},
    's5-iptal': {c: ['Mesaj tamam! Ama sandık yine açılıyor. Durmadan evvel tıklamayı da iptal et.'], i: [['@0:durmadan', 'isaret', '$yer']]},
    's5-yer': {c: ['Birini açınca öteki sandık da kapandı, ikisi aynı satırı kullanıyor. Satırın adına sandığın yerini kat.'], i: [['@0:satırın', 'isaret', '$yer']]},
    's5-uzun': {c: ['Bir gün geçti, satır hâlâ duruyor. Süre saniyeyle yazılır, bir gün seksen altı bin dört yüz.'], i: [['@0:süre', 'isaret', '$yer']]},
    's5-omur': {c: ['Bugün için doğru, ama ertesi gün de açılmıyor. Satıra bir günlük ömür ver.'], i: [['@0:satıra', 'isaret', '$yer'], ['@0:ertesi', 'fare', 'panel:gun']]},
    's5-artik': {c: ['Az kaldı! Senden kalan eşyalar sıradaki oyuncuya geçiyor. Doldurmadan evvel içini boşalt.'], i: [['@0:doldurmadan', 'isaret', '$yer']]},
    's5-ipucu': {c: ['Satırın adını sandığın yerinden kur. Defterde varsa mesaj, iptal ve dur.'], i: [['@0:satırın', 'isaret', '35:'], ['@0:yerinden', 'fare', '28:x']]},
    's5-ipucu2': {c: ['Durmayan için üç satır yeter. Satırı yaz, bir gün ömür ver, sandığı boşalt.'], i: [['@0:durmayan', 'fare', '37:']]},
    's5-goster': {gosteri: true, kod: B5, ortam: O5, c: [
      ['Satırın adını, sandığın yerinden kuruyorum.', null, 0.2], ['Defterde varsa söylüyorum, tıklamayı iptal edip duruyorum.', null, 0.2], ['Yoksa bir günlük satırı yazıyorum ve sandığı boşaltıyorum.', null, 0.2], ['Sandık açıldı. Bir daha basıyorum, bu kez açılmıyor.', null, 0.2],
    ], i: [
      ['@0:satırın', 'degistir', 35, NOT5, `var sayfa = ${SAYFA};`], ['@1:defterde', 'ekle', 35, `\n    if (defter.has(sayfa))\n    {\n        ${ACTI}\n        ${IPTAL}\n        return;\n    }`], ['@2:yoksa', 'ekle', 42, `\n    ${YAZ}\n    ${SURE}\n\n    ${SIL}`],
      ['@3', 'tikla', 'calistir'], ['@3:bir', 'panelbas', KAPAT], ['@3:basıyorum', 'panelbas', TIK], ['@3:açılmıyor', 'fare', 'sohbet'],
    ]},
    's6-dogru': {c: ['Ayşe’nin elmasları kurtuldu! Kod artık yalnız senin sandığına dokunuyor.'], i: [['@0', 'kutla', 'oyun']]},
    's6-ayni': {c: ['Kod hâlâ her sandığı siliyor, oyuncununkini de. Silmeden evvel sandığın notuna bak.'], i: [['@0:silmeden', 'isaret', '13:'], ['@0:oyuncununkini', 'fare', 'panel:tetik/blok#2']]},
    's6-kagit': {c: ['İşaret sandığın kendisinde değil, not kâğıdında. Araya kâğıdı isteyen emri ekle.'], i: [['@0', 'isaret', '$yer']]},
    's6-kopya': {c: ['Bu, oyunun kendi kaydının kopyası. İşaretin durduğu yer, sana ayrılan not kâğıdı.'], i: [['@0', 'isaret', '$yer']]},
    's6-yazma': {c: ['Bu, işareti koyar. Her sandığı ganimet yaparsın. Bize okuyan emir lazım.'], i: [['@0', 'isaret', '$yer']]},
    's6-gec': {c: ['Bakış geç kalmış, elmaslar çoktan silindi. İşarete bakan satırı silen satırın üstüne al.'], i: [['@0', 'isaret', '$yer']]},
    's6-ters': {c: ['Tersine olmuş, işaretli sandıkta duruyor. Başına ünlem koy, işaret yoksa dursun.'], i: [['@0', 'isaret', '$yer']]},
    's6-iptal': {c: ['İptal edersen oyuncu kendi sandığını açamaz. Burada yalnız dur, yeter.'], i: [['@0', 'isaret', '$yer']]},
    's6-ad': {c: ['İşaretli sandık da dolmadı. Notun adı ganimet, hepsi küçük harf.'], i: [['@0:notun', 'isaret', '$yer']]},
    's6-kap': {c: ['Çimene tıklayınca hata veriyor, onun notu yok. Kap var mı sorusu en üstte kalsın.'], i: [['@0', 'isaret', '$yer']]},
    's6-ipucu': {c: ['Silen satırın üstüne bir satır ekle. Sandığın kaydından notu al, ganimet yazıyor mu diye bak.'], i: [['@0:silen', 'isaret', '13:']]},
    's6-ipucu2': {c: ['Ünlem yine değilse demek. Ganimet yazmıyorsa dur.'], i: [['@0:dur', 'fare', '11:']]},
    's6-goster': {gosteri: true, kod: B6, ortam: O6, c: [['Silmeden evvel nota bakıyorum. Ganimet yazmıyorsa duruyorum.', null, 0.2], ['Oyuncunun sandığına basıyorum. Elmaslar yerinde!', null, 0.2]], i: [['@0:nota', 'ekle', 11, '    ' + ISARET], ['@1:oyuncunun', 'panelbas', TIK + '#2'], ['@1:elmaslar', 'fare', 'panel:kap/al/0']]},
    's7-dogru': {c: ['Ganimet sandığın tamam! Yirmi günde bir, birinin yüzü çok gülecek.'], i: [['@0', 'kutla', 'oyun']]},
    's7-ayni': {c: ['Sandık doluyor, ama nadir eşya hiç çıkmıyor. Dolduran döngünün altına şans sorusunu yaz.'], i: [['@0:dolduran', 'isaret', '50:']]},
    's7-bes': {c: ['Zar bire bile varmaz, yani bu hep tutar. Yüzde beş, sıfır nokta sıfır beştir.'], i: [['@0', 'isaret', '$yer']]},
    's7-yarim': {c: ['Bu çok sık tutar. Yüzde beş, sıfır nokta sıfır beştir, bir sıfır daha koy.'], i: [['@0', 'isaret', '$yer']]},
    's7-ters': {c: ['Bu işaretle neredeyse her gün çıkar. Zar küçükse şans tutsun.'], i: [['@0', 'isaret', '$yer']]},
    's7-elle': {c: ['Elle seçtiğin göz dolu olabilir, o zaman bir ganimet silinir. Boş gözü bulan fonksiyonun hazır.'], i: [['@0', 'isaret', '$yer'], ['@0:boş', 'fare', '16:ganimetKoy']]},
    's7-oyuncu': {c: ['Eşya oyuncunun eline gitti. Sandığa koy, içinden çıksın.'], i: [['@0', 'isaret', '$yer']]},
    's7-tirnak': {c: ['Tırnak içinde bu, düz bir yazı oldu. Kutunun içindekini istiyorsan tırnakları kaldır.'], i: [['@0', 'isaret', '$yer']]},
    's7-konmadi': {c: ['Şansı doğru sordun, ama sandığa bir şey konmuyor. Süslü parantezin içinde nadir eşyayı koy.'], i: [['@0:süslü', 'isaret', '$yer'], ['@0:koy', 'fare', '16:ganimetKoy']]},
    's7-haber': {c: ['Eşya sandıkta! Oyuncu da bilsin, nadir eşya yazısını gönder.'], i: [['@0:oyuncu', 'isaret', '$yer']]},
    's7-disarida': {c: ['Şans tutmasa da çalışan bir satır var. İkisi de süslü parantezin içinde olsun.'], i: [['@0', 'isaret', '$yer']]},
    's7-hep': {c: ['Şimdi her gün çıkıyor, nadir olmadı. Üstüne şans sorusunu koy.'], i: [['@0', 'isaret', '$yer']]},
    's7-ipucu': {c: ['Yüzde beş, yüz üzerinden beş. Zar sıfır nokta sıfır beşten küçükse şans tuttu.'], i: [['@0:zar', 'isaret', '50:']]},
    's7-ipucu2': {c: ['Tutunca hazır fonksiyonu nadir eşyayla çağır. Boş gözü o bulur, sen haber ver.'], i: [['@0:hazır', 'fare', '16:ganimetKoy'], ['@0:nadir', 'fare', '2:NADIR']]},
    's7-goster': {gosteri: true, kod: B7, ortam: O7, c: [['Döngüden sonra şansı soruyorum. Tutarsa nadir eşyayı koyup haber veriyorum.', null, 0.2], ['Çalıştırıyorum. Bugün çıkmadıysa üzülme, yirmi günde bir çıkar.', null, 0.2]],
      i: [['@0:döngüden', 'ekle', 50, `\n    if (Math.random() < 0.05)\n    {\n        ${NADIR}\n        ${DUYUR}\n    }`], ['@1:çalıştırıyorum', 'tikla', 'calistir']]},
    's8-dogru': {c: ['Sandığın gerçek oyunda da çalışıyor! Arkadaşların yarın yine gelecek.']},
  },
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-kime', S1('!hasInventory(x, y, z)', YOK, 'return;')], ['s1-kayit', S1('!dunya.hasTileEntity(x, y, z)', YOK, 'return;')], ['s1-ters', S1('dunya.hasInventory(x, y, z)', YOK, 'return;')], ['s1-adi', S1('c.getValue("block") !== "minecraft:chest"', YOK, 'return;')],
      ['s1-gec', K1(KAPVAR, '', GOZ, '', 'if (!dunya.hasInventory(x, y, z)) p.send("Burada kap yok.");')], ['s1-durma', S1('!dunya.hasInventory(x, y, z)', YOK)], ['s1-yazi', S1('!dunya.hasInventory(x, y, z)', 'return;')], ['s1-huni', C1.map((x) => x.replace('" + kap.size() + "', '27'))], ['s1-dogru', C1],
    ],
    2: [['s2-yeni', 0], ['s2-bos', 1], ['s2-canta', 3], ['s2-dogru', 2]],
    3: [
      ['s3-ayni', B3], ['s3-numara', K3('kap.setStack(GANIMET[i], mappet.createItem(GANIMET[i], 1));')], ['s3-oyuncu', K3('c.getSubject().giveItem(mappet.createItem(GANIMET[i], 1));')], ['s3-disari', K3(KOY('27 + i'))], ['s3-ayni-esya', K3('kap.setStack(i, mappet.createItem(GANIMET[0], 1));')], ['s3-sabit', K3(KOY('5'))], ['s3-dogru', C3],
    ],
    4: [
      ['s4-ayni', B4], ['s4-kap', K4('var bos = bosGozler();', '', BITTI, '', `var goz = ${SEC};`, '', KON)], ['s4-parantez', K4('var bos = bosGozler;', '', BITTI, '', `var goz = ${SEC};`, '', KON)], ['s4-kusurat', S4('bos[Math.random() * bos.length]')], ['s4-atla', K4(`var goz = ${ZAR};`, '', 'if (!kap.getStack(goz).isEmpty()) return;', '', KON)],
      // s4-boyu burada denenmez: adımın denetimi o kodu geçiriyor, hata yalnız zar listenin dışına düşünce çıkıyor
      ['s4-sira', S4('Math.floor(Math.random() * bos.length)')], ['s4-dolu', K4(LISTE, '', `var goz = ${SEC};`, '', KON)], ['s4-kullan', S4(ZAR)], ['s4-dogru', C4],
    ],
    5: [
      ['s5-ayni', B5], ['s5-ters', S5({sart: '!defter.has(sayfa)'})], ['s5-yazmadi', S5({yaz: [], sil: [SIL]})], ['s5-hep', S5({ic: [ACTI, 'return;'], sil: ['', SIL, IPTAL]})], ['s5-mesaj', S5({ic: [IPTAL, 'return;']})], ['s5-durma', S5({ic: [ACTI]})], ['s5-iptal', S5({ic: [ACTI, 'return;']})], ['s5-yer', S5({ad: '"sandik"'})],
      ['s5-uzun', S5({yaz: [YAZ, 'defter.setExpiry(sayfa, 86400000);']})], ['s5-omur', S5({yaz: [YAZ]})], ['s5-artik', S5({sil: []})], ['s5-dogru', C5],
    ],
    6: [
      ['s6-ayni', B6], ['s6-kagit', K6('if (!dunya.getTileEntity(x, y, z).getBoolean("ganimet")) return;', '', SIL)], ['s6-kopya', K6(ISARET.replace('getTileData', 'getData'), '', SIL)], ['s6-yazma', K6(`${NOTU}.setBoolean("ganimet", true);`, '', SIL)], ['s6-gec', K6('', SIL, ISARET)], ['s6-ters', K6(ISARET.replace('!', ''), '', SIL)],
      ['s6-iptal', K6(ISARET.replace('return;', 'return c.cancel();'), '', SIL)], ['s6-ad', K6(ISARET.replace('"ganimet"', '"sandik"'), '', SIL)], ['s6-dogru', C6],
    ],
    7: [
      ['s7-ayni', B7], ['s7-bes', S7('Math.random() < 5')], ['s7-yarim', S7('Math.random() < 0.5')], ['s7-ters', S7('Math.random() > 0.05')], ['s7-elle', S7('Math.random() < 0.05', 'kap.setStack(0, mappet.createItem(NADIR, 1));', DUYUR)], ['s7-oyuncu', S7('Math.random() < 0.05', 'p.giveItem(mappet.createItem(NADIR, 1));', DUYUR)], ['s7-tirnak', S7('Math.random() < 0.05', 'ganimetKoy(kap, "NADIR");', DUYUR)],
      ['s7-konmadi', S7('Math.random() < 0.05', DUYUR)], ['s7-haber', S7('Math.random() < 0.05', NADIR)], ['s7-disarida', K7('', 'if (Math.random() < 0.05)', ...G(NADIR), DUYUR)], ['s7-hep', K7('', NADIR, DUYUR)], ['s7-dogru', C7],
    ],
  },
});
