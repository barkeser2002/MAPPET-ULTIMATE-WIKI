// 41. ders: NPC davranışı. Devriye, öncelik, dövüş, ölüm, kaçan haydut. Biçim: ../OKU.md (panel adımları)
import {GIRIS, OZET} from './sahne/arac.mjs';
// ---- Köy meydanı: tools/site/bootcamp/dunyalar.py içindeki meydan() ile aynı bloklar (kendi NPC'si olan gösteriler için) ----
const D = (ad, x1, y1, z1, x2, y2, z2) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([ad, x, y, z]); return l; };
const EV = (x, z, duvar, cati) => [
  ...D('log', 0, 64, 0, 4, 66, 3).filter(([, a, , b]) => a % 4 === 0 || b % 3 === 0).map(([, a, y, b]) => [b === 0 && a % 4 && (a === 2 ? y < 66 : y === 65) ? (a === 2 ? '' : 'glass') : a % 4 === 0 && b % 3 === 0 ? 'log' : duvar, x + a, y, z + b]).filter((k) => k[0]),
  ...D(cati, x, 67, z, x + 4, 67, z + 3), ...D(cati, x + 1, 68, z + 1, x + 3, 68, z + 2)];
const MEYDAN = [
  ...D('grass_path', -7, 63, 2, 7, 63, 3), ...D('grass_path', -7, 63, 11, 7, 63, 12), ...D('grass_path', -7, 63, 4, -6, 63, 10), ...D('grass_path', 6, 63, 4, 7, 63, 10),
  ...D('cobblestone', -1, 64, 6, 1, 64, 8).filter((k) => k[1] || k[3] !== 7), ['water', 0, 63, 7], ...D('fence', -1, 65, 7, -1, 66, 7), ...D('fence', 1, 65, 7, 1, 66, 7), ...D('planks', -1, 67, 6, 1, 67, 8),
  ['hay_block', 9, 64, 5], ['hay_block', 9, 64, 6], ['hay_block', 9, 65, 5], ['torch', -4, 64, 7], ['torch', 4, 64, 7], ['yellow_flower', -3, 64, 5], ['red_flower', 3, 64, 9], ['tallgrass', -4, 64, 9], ['tallgrass', 3, 64, 5],
  ...EV(-13, 15, 'planks', 'brick_block'), ...EV(-2, 16, 'stonebrick', 'planks'), ...EV(9, 14, 'planks', 'hay_block')];
// ---- Adımların başı ve bitmiş hâlleri (kendi dünyaları adımdan gelir, ortam yazılmaz) ----
const kopya = (x) => JSON.parse(JSON.stringify(x));
const FRED = (ad) => `{Name:"blockbuster.fred",Skin:"b.a:fred/skins/${ad}.png"}`, HAYVAN = (ad) => `{Name:"minecraft:${ad}"}`;
const NPC = (ad, hal, ek = {}) => kopya({npcs: {[ad]: {durumlar: {default: hal}}}, ...ek});
const KOSE = [[-6, 64, 2, []], [6, 64, 2, []], [6, 64, 11, []], [-6, 64, 11, []]], DUR = (npc, x, z) => ({canlilar: [{npc, x, z}]});
const MUH = {morph: FRED('muhafiz'), hiz: 1}, HAY = {morph: FRED('haydut'), hiz: 1.2}, KAMP = {hasar: 4, hasarGecikme: 20, nobet: true, nobetYeri: [4, 64, 9], yedek: 8};
const G1 = NPC('muhafiz', {...MUH, devriye: KOSE.slice(0, 2)}), G1B = NPC('muhafiz', {...MUH, devriye: KOSE, dongu: true}, DUR('muhafiz', -5.5, 2.5));
const G2 = NPC('muhafiz', {...MUH, devriye: KOSE, dongu: true, nobet: true, nobetYeri: [-6, 64, 2]}, DUR('muhafiz', -5.5, 2.5));
const G3 = NPC('haydut', HAY), G4 = NPC('haydut', {...HAY, enCokCan: 14, ...KAMP});
const YARA = 'function main(c)\n{\n    var npc = c.getSubject();\n    // Canı yarıdan çoksa: return\n\n\n}', KOSUL = '    if (npc.getHp() > npc.getMaxHp() / 2) return;', KACTI = '    if (npc.getNpcState() === "kacis") return;', GEC = '    npc.setNpcState("kacis");';
const YARA2 = ['function main(c)', '{', '    var npc = c.getSubject();', KACTI, KOSUL, '', GEC, '}'].join('\n');
const YARALI = {...HAY, enCokCan: 30, ...KAMP, hasarAldi: [{tur: 'script', ad: 'haydut_yara', fonksiyon: ''}]}, KACAN = {...YARALI, hiz: 1.8, nobetYeri: [-12, 64, 4], yedek: 3};
const G7 = NPC('haydut', YARALI, {scripts: {haydut_yara: YARA}}), G7B = {...NPC('haydut', YARALI, {scripts: {haydut_yara: YARA2}, ...DUR('haydut', 4.5, 9.5)})}; G7B.npcs.haydut.durumlar.kacis = kopya(KACAN);
// ---- Anlatıcının kendi hayvanları: köpek ve tavuk ----
const K1 = NPC('kopek', {morph: HAYVAN('wolf'), hiz: 1, devriye: [[-6, 64, 2, []]]}, DUR('kopek', -5.5, 2.5)), K2 = NPC('kopek', {morph: HAYVAN('wolf'), hiz: 1, devriye: [[-6, 64, 2, []], [6, 64, 2, []]], takip: '@p'}, DUR('kopek', -2.5, 3.5));
const OK = {kip: 1, bloklar: MEYDAN, koy: [-5.5, 2.5], kontrol: ['cagir:kopek', 'yuru'], yerler: [['Samanların yanına yürü', 6.5, 2.5], ['Kuyuya dön', 0.5, 1.5]]};
const TAVUK = {morph: HAYVAN('chicken'), hiz: 1.2, nobet: true, nobetYeri: [4, 64, 9]}, OT = {kip: 0, bloklar: MEYDAN, koy: [4.5, 9.5], konum: [4.5, 4.5], kontrol: ['cagir:tavuk', 'npcVur']};
const T3 = NPC('tavuk', {...TAVUK, enCokCan: 30}), OT3 = {...OT, kontrol: [...OT.kontrol, 'yuru'], yerler: [['Kaç!', 0.5, -9.5], ['Meydana dön', 0.5, 1.5]]}, T4 = NPC('tavuk', {...TAVUK, enCokCan: 7}), OT4 = {...OT, defterGoster: true};
const T5 = NPC('tavuk', {...TAVUK, enCokCan: 30, yedek: 8, hasarAldi: [{tur: 'script', ad: 'tavuk_yara', fonksiyon: ''}]}, {scripts: {tavuk_yara: 'function main(c)\n{\n    var npc = c.getSubject();\n\n}'}});
// ---- Canlandırma parçaları ----
const ASKER = (o) => ({tur: 'player', el: 'iron_sword', ...o}), HAYDUT = (o) => ({tur: 'vindication_illager', ...o}), KOPEK = (o) => ({tur: 'wolf', ...o});
/** Köşeden köşeye tur: her durakta bir an bekler. l: [x, z] durakları */
const TUR = (an, l, adim = 44) => l.flatMap(([x, z], i) => [[`${an}+${8 + i * adim}`, x, z], [`${an}+${14 + i * adim}`, x, z]]);
/** Yan yana üç pencere; alt yazı zamanla değişebilir: [ad, zaman, [[yazı, an, son, renk]...], oyun ayarları] */
const PEN = (l, y = 90) => l.flatMap(([ad, an, alt, o], i) => [{t: 'oyun', x: 90 + i * 590, y, w: 560, h: 600, olcek: 0.94, ad, bak: [[0, 0.3, 2, -4, 6]], goster: an, ...o}, ...alt.map(([yazi, a, son, r]) => ({t: 'buyuk', x: 90 + i * 590, w: 560, y: y + 620, yazi, punto: 60, an: a, ...(son ? {son} : {}), ...(r ? {r} : {})}))]);
const KUS = {bak: [[0, 0, -2.4, 0, 44, 8.6]]}, NO = (dx, an) => [[616, 592, '1', 'sag'], [174, 592, '2', 'sol'], [248, 392, '3', 'sol'], [542, 392, '4', 'sag']].map(([x, y, yazi, yer]) => ({t: 'etiket', x: dx + x, y, yazi, yer, an, r: 'sari', punto: 54, uzak: 30}));
const A = [-4.5, 3.5], B = [4.5, 3.5], C = [4.5, 11], E = [-4.5, 11];
/** Haydutun ipi: kampın çevresinde yün halka */
const HALKA = (blok, renk) => { const l = []; for (let x = -6; x <= 6; x++) for (let z = -6; z <= 6; z++) if (Math.abs(Math.hypot(x, z) - 5) < 0.5) l.push([blok, x, 63, z + 6, ...(renk === undefined ? [] : [renk])]); return l; };

// Kurulumdaki bir devriye noktası; denemede kullanılan kısa yollar
// TURLA: muhafız iki köşesine de varana kadar oyalanır (varınca adım yeniden denetlenir)
const TURLA = Array.from({length: 28}, () => ['bas', 'yer/0']);
const N = '\\[[^\\[\\]]*\\[[^\\]]*\\]\\]', AC = ['bas', 'panelAc'], NK = (i, x, z) => [['yaz', `nokta/${i}/x`, String(x)], ['yaz', `nokta/${i}/z`, String(z)]], YK = (l) => ['function main(c)', '{', '    var npc = c.getSubject();', ...l, '}'], SC = (l) => [['bas', 'bolum/scripts'], ['bas', 'kayit/haydut_yara'], ['kod', YK(l)]];

export default {
  slug: 'npc-davranisi', no: 41, seviye: 'orta', baslik: 'NPC davranışı',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kurulum: G1B, duzen: 'oyun', on: 0.8, art: 1.6, c: [
      'Bu dersin sonunda meydanda bir muhafız gezecek.',
      ['Dört köşeyi sırayla dolaşıyor. Kimse ona yürü demiyor.', null, 0.3],
    ], i: [['@0', 'kamera', {x: 3, z: -3.5, yon: 12, egim: 9}, 6, {x: 5, z: -4.5, yon: 24, egim: 10}]]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 7, kurulum: G7B, duzen: 'oyun', on: 0.4, art: 1.6, c: [
      ['Bu da bir haydut. Vurdum, karşılık verdi.', null, 0.2],
      ['Bir daha, bir daha. Canı yarının altına indi ve kaçıyor!', null, 0.9],
    ], i: [['@0:vurdum', 'panelbas', 'vur/haydut'], ['@1:bir', 'panelbas', 'vur/haydut'], ['@1:bir#2', 'panelbas', 'vur/haydut'], ['@1:canı', 'kamera', {x: 3.5, z: 0.5, yon: 72, egim: 7}, 0.9, {x: 4.5, z: 4, yon: 40, egim: 5}], ['@1:kaçıyor', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: G1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Köyde Ayla yerinde duruyordu. Bugün iki karakter daha geliyor, bir muhafız ve bir haydut.',
      'Yürüyecekler, dövüşecekler, ölüp geri gelecekler. Hepsi panelde hazır, kod neredeyse yok.',
    ], perde: {gorsel: GIRIS(41, 'Orta', 'NPC davranışı', [['Dört köşede devriye', '@1:yürüyecekler'], ['Hangi emir önce gelir', '@1:yürüyecekler+16'], ['Vurana karşılık veren haydut', '@1:dövüşecekler'], ['Ödül ve yeniden doğma', '@1:ölüp'], ['Yaralanınca kaçma', '@1:hepsi']])}},
    {ad: 'devriye', kisim: 'anlat', bolum: 'Dört köşede devriye', gosteri: true, adim: 1, kurulum: G1, duzen: 'tahta', on: 0.6, art: 1.6, c: [
      'Devriye, uğranacak yerlerin listesidir. Gece bekçisinin turu gibi, sırayla hepsine gider.',
      'Listenin sonunda iki yol var. Döngü kapalıysa geldiği yoldan geri döner.',
      'Döngü açıksa son köşeden doğruca ilkine geçer.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 1040, y: 170, w: 730, baslik: 'Bekçinin listesi', gir: 4, goster: 4, gizle: '@2-12', isler: [['1. köşe', '@0:yerlerin'], ['2. köşe', '@0:yerlerin+9'], ['3. köşe', '@0:yerlerin+18'], ['4. köşe', '@0:yerlerin+27']]},
      {t: 'oyun', x: 120, y: 90, w: 790, h: 740, ad: 'Döngü kapalı', goster: '@0:gece-6', ...KUS, canlilar: [ASKER({x: -4.5, z: 3.5, yol: [...TUR('@0:gece', [A, B, C, E], 38), ...TUR('@1:kapalıysa', [E, C, B, A], 36)]})]}, ...NO(120, '@0:gece-4'),
      {t: 'buyuk', x: 120, w: 790, y: 850, yazi: '1 2 3 4', punto: 96, r: 'sari', an: '@0:sırayla', son: '@1:geldiği'}, {t: 'buyuk', x: 120, w: 790, y: 850, yazi: '1 2 3 4 3 2 1', punto: 96, r: 'sari', an: '@1:geldiği'},
      {t: 'oyun', x: 1010, y: 90, w: 790, h: 740, ad: 'Döngü açık', goster: '@2-6', ...KUS, canlilar: [ASKER({x: -4.5, z: 3.5, yol: TUR('@2', [A, B, C, E, A, B], 26)})]}, ...NO(1010, '@2-6'),
      {t: 'buyuk', x: 1010, w: 790, y: 850, yazi: '1 2 3 4 1 2', punto: 96, r: 'yesil', an: '@2:doğruca'},
    ]}},
    {ad: 'canli1', gosteri: true, adim: 1, kurulum: K1, ortam: OK, duzen: 'oyun', on: 0.5, art: 2, c: [
      ['Köpeğin tek noktası var, bu yüzden duruyor. İkincisi için samanlara doğru yürüyorum.', null, 0.2],
      ['Vardım. Hareket sekmesinde nokta ekle diyorum, durduğum yer listeye giriyor.', null, 1.2],
      ['Dünyadaki köpek eski kalıptan çıkmıştı. Kapatıp yeniden koyuyorum.', null, 0.4],
      ['Artık iki nokta arasında gidip geliyor!', null, 0.3],
    ], i: [
      ['@0:yürüyorum', 'panelbas', 'yer/0'], ['@1', 'panelac', 'npcs/kopek'], ['@1:nokta', 'panelbas', 'sekme/4'], ['@1:diyorum', 'panelbas', 'nokta+'], ['@1:durduğum', 'fare', 'panel:nokta/1/x'],
      ['@2:kapatıp', 'panelkapat'], ['@2:yeniden', 'panelbas', 'cagir/kopek'], ['@2!', 'kamera', {x: 0.5, z: -5, yon: 0, egim: 9}, 0.1, {x: 0.5, z: -5, yon: 0, egim: 9}], ['@3:gidip', 'kutla', 'oyun'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Muhafızın iki köşesi hazır, üçüncü ve dördüncüyü sen ekle.',
      'Devriyeyi döngüsel yap, sonra muhafızı yeniden koyup turunu izle.',
    ], i: [['@0:üçüncü', 'fare', 'panel:yer/2'], ['@0:dördüncüyü', 'fare', 'panel:yer/3'], ['@1:yeniden', 'fare', 'panel:cagir/muhafiz']]},
    // ---- 2: öncelik ----
    {ad: 'oncelik', kisim: 'anlat', bolum: 'Hangi emir önce gelir', gosteri: true, adim: 2, kurulum: G2, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Bir çalışana aynı anda üç emir verirsen en üsttekini yapar. Karakterler de öyle.',
      'En üstte takip var, birinin peşinden gitmek. Sonra nöbet, yani yerinde beklemek. En altta devriye.',
      'Üstteki doluysa alttakiler susar. Silinmezler, sıralarını beklerler.',
      'Dövüş hepsinin önündedir. Biter bitmez karakter kendi işine döner.',
    ], perde: {gorsel: [
      {t: 'buyuk', y: 330, yazi: 'Üç emir, tek iş', punto: 150, r: 'sari', an: 6, son: '@1-8', alt: 'En üstteki dolu emir yapılır', altAn: '@0:üsttekini'},
      ...PEN([
        ['1. Hedefi takip et', '@1-2', [['peşinden gider', '@1:peşinden', null, 'yesil']], {bak: [[0, 0.3, 0, 0, 8]], canlilar: [{tur: 'player', x: 2, z: 6, yol: [['@1', 3.6, 5], ['@1+70', -2.8, 6.4], ['@1+150', 2.8, 8], ['@1+240', -2.4, 6], ['@1+330', 2.6, 6.6]]}, KOPEK({x: 4, z: 6, yol: [['@1+14', 5, 5], ['@1+84', -1.4, 6.2], ['@1+164', 1.6, 7.6], ['@1+254', -1, 6.2], ['@1+344', 1.4, 6.4]]})]}],
        ['2. Nöbet noktası', '@1:nöbet-4', [['yerinde durur', '@1:beklemek', '@2:susar-4', 'mavi'], ['susar', '@2:susar', null, 'pembe']], {canlilar: [ASKER({x: 0.2, z: 5.6, yon: 175, salla: ['@1:beklemek', '@3:dövüş']})]}],
        ['3. Devriye', '@1:devriye-4', [['dolaşır', '@1:devriye+8', '@2:susar-4', 'mavi'], ['susar', '@2:susar', null, 'pembe']], {bak: [[0, 0.3, 0, 0, 8]], canlilar: [ASKER({x: 3, z: 7, yol: [['@1:devriye', 3, 7], ['@1:devriye+50', -2.6, 7], ['@2:doluysa', -2.6, 7], ['@2:susar', -1, 7]]})]}],
      ]),
      {t: 'buyuk', y: 860, yazi: 'Dövüş hepsinden önce', punto: 104, r: 'sari', an: '@3'},
    ]}},
    {ad: 'canli2', gosteri: true, adim: 2, kurulum: K2, ortam: OK, duzen: 'oyun', on: 0.5, art: 2, c: [
      ['Köpeğin iki devriye noktası dolu. Ama bak, ben yürüyünce hep peşimden geliyor.', null, 0.2],
      ['Hareket sekmesine bakıyorum. Hedefi takip et kutusu dolu, en üstteki emir bu.', null, 0.8],
      ['Kutuyu boşaltıyorum, kapatıp köpeği yeniden koyuyorum.', null, 0.2],
      ['Devriyesi hiç silinmemişti. Sıra şimdi ona geldi.', null, 0.4],
    ], i: [
      ['@0:ama', 'panelbas', 'yer/0'], ['@1-10', 'panelac', 'npcs/kopek'], ['@1:bakıyorum', 'panelbas', 'sekme/4'], ['@1:hedefi', 'fare', 'panel:alan/takip'], ['@1:hedefi', 'isaret', 'panel:alan/takip', '@2'],
      ['@2:boşaltıyorum', 'panelyaz', 'alan/takip', '', 2], ['@2:kapatıp', 'panelkapat'], ['@2:yeniden', 'panelbas', 'cagir/kopek'], ['@2!', 'kamera', {x: 0.5, z: -5, yon: 0, egim: 9}, 0.1, {x: 0.5, z: -5, yon: 0, egim: 9}],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Muhafızın dört noktası duruyor ama kendisi kıpırdamıyor.',
      'Onu susturan ayarı bul ve kaldır. Devriye noktalarına dokunma.',
    ], i: [['@0:kendisi', 'fare', 'oyun'], ['@1:onu', 'fare', 'panel:panelAc']]},
    // ---- 3: dövüş ----
    {ad: 'sayilar', kisim: 'anlat', bolum: 'Vurana karşılık', gosteri: true, adim: 3, kurulum: G3, duzen: 'tahta', on: 0.6, art: 1.4, c: [
      'Haydutu dört sayı tanımlar. Kaç canı var ve vurunca ne kadar acıtıyor.',
      'Hasar gecikmesi iki vuruşun arasıdır. Yirmi tik, bir saniye.',
      'Sonuncusu yedek mesafe. Kampına bağlı bir ip gibi, sekiz blokta gerilir ve haydutu geri çeker.',
      'İpin ucu nöbet noktasına bağlıdır. Nöbet yoksa ip de yoktur, peşini hiç bırakmaz.',
    ], perde: {gorsel: [
      {t: 'maddeler', x: 110, y: 170, w: 800, baslik: 'Haydut', r: 'turuncu', punto: 66, an: 4, maddeler: [['Maks. HP: 30', '@0:canı'], ['Hasar: 4', '@0:acıtıyor'], ['Hasar gecikmesi: 20', '@1'], ['Yedek mesafe: 8', '@2']]},
      {t: 'oyun', x: 990, y: 110, w: 740, h: 640, ad: 'Haydut vuruyor', goster: '@1-4', gizle: '@2-6', bak: [[0, 0.3, 2, -4, 6]], canlilar: [HAYDUT({x: 0.4, z: 4.8, yon: 178, salla: ['@1:gecikmesi', '@1:gecikmesi+30', '@1:gecikmesi+60', '@1:gecikmesi+90', '@1:gecikmesi+120']})]}, {t: 'buyuk', x: 990, w: 740, y: 780, yazi: '20 tik = 1 saniye', punto: 76, r: 'sari', an: '@1:yirmi', son: '@2-6'},
      {t: 'oyun', x: 990, y: 110, w: 830, h: 780, ad: 'Kuş bakışı', goster: '@2-4', bak: [[0, 0, -2.8, 0, 46, 9.2]], ek: [[0, HALKA('wool', 14)], ['@3:yoksa', HALKA('grass')]],
        canlilar: [{tur: 'player', x: 0, z: 3, yol: [['@2', 1, 3.6], ['@2:gerilir', -7, 8.5], ['@3', -8, 8.5], ['@3:yoksa', -7, 6], ['@3:peşini', 2, 2.6], ['@3!', 7, 6]]}, HAYDUT({x: 0, z: 6, yol: [['@2:ip', 0, 6], ['@2:gerilir', -4.2, 7.4], ['@2:geri', -4.2, 7.4], ['@2!', 0, 6], ['@3:yoksa', 0, 6], ['@3:peşini', -1.6, 4], ['@3!', 5, 4.8]]})]},
    ]}},
    {ad: 'tuzak', kisim: 'anlat', gosteri: true, adim: 3, kurulum: G3, duzen: 'tahta', art: 1.2, c: [
      'İki tuzak var. Yaratıcı moddaki oyuncuya hiç saldırmaz, o yüzden hayatta kalma modunda denersin.',
      'Bir de sen vurmadan sana dokunmaz. Kendiliğinden saldıran düşmanı ileride kuracağız.',
    ], perde: {gorsel: PEN([
      ['Yaratıcı mod', 4, [['saldırmaz', '@0:saldırmaz', null, 'mavi']], {vur: ['@0:oyuncuya', '@0:hiç+10'], esyalar: [[0, 'iron_sword', 0]], elde: [[0, 'iron_sword']], canlilar: [HAYDUT({x: 0.4, z: 6, yon: 178})]}],
      ['Vurmadın', '@1-2', [['saldırmaz', '@1:dokunmaz', null, 'mavi']], {bak: [[0, 0.3, 2, -4, 6], ['@1', 0.3, 2, -4, 6], ['@1+60', 0.3, 3, -4, 6]], canlilar: [HAYDUT({x: 0.4, z: 7, yon: 178})]}],
      ['Vurdun', '@1:kendiliğinden-8', [['kovalar', '@1:kendiliğinden+20', null, 'pembe']], {vur: ['@1:kendiliğinden'], can: 16, elde: [[0, 'iron_sword']], esyalar: [[0, 'iron_sword', 0]], canlilar: [HAYDUT({x: 0.4, z: 7, yol: [['@1:kendiliğinden+6', 0.6, 7.6], ['@1:kendiliğinden+34', 0.4, 4.6]], yon: 178, salla: ['@1:kendiliğinden+36', '@1:kendiliğinden+60', '@1!']})]}],
    ])}},
    {ad: 'canli3', gosteri: true, adim: 3, kurulum: T3, ortam: OT3, duzen: 'oyun', on: 0.5, art: 1.8, c: [
      ['Bunu sinirli bir tavukla gösteriyorum. Hasarı üç, yedek mesafesi altı olsun.', null, 0.2],
      ['Nöbet noktası zaten açık. Kapatıp koyuyorum ve vuruyorum.', null, 0.3],
      ['Kovalıyor! Kaçıyorum. İpi gerildi, pes edip yerine döndü.', null, 0.9],
    ], i: [
      ['@0:bunu', 'panelac', 'npcs/tavuk'], ['@0:hasarı', 'panelbas', 'sekme/3'], ['@0:üç', 'panelyaz', 'alan/hasar', '3', 1], ['@0:altı', 'panelyaz', 'alan/yedek', '6', 2],
      ['@1:kapatıp', 'panelkapat'], ['@1:koyuyorum', 'panelbas', 'cagir/tavuk'], ['@1:vuruyorum', 'panelbas', 'vur/tavuk'],
      ['@2:kaçıyorum', 'panelbas', 'yer/0'], ['@2:ipi', 'kamera', {x: 3, z: 1, yon: -6, egim: 12}, 0.1, {x: 3, z: 1, yon: -6, egim: 12}],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Haydutun sayıları görevde yazıyor, üç sekmeye dağılmış. Can, hasar ve hareket.',
      'Kampını nöbet noktası yap. Sonra yeniden koy, vur ve kaç.',
    ], i: [['@0:görevde', 'fare', 'gorev'], ['@1:yeniden', 'fare', 'panel:cagir/haydut'], ['@1:vur', 'fare', 'panel:vur/haydut'], ['@1:kaç', 'fare', 'panel:yer/0']]},
    // ---- 4: ölüm ----
    {ad: 'olum', kisim: 'anlat', bolum: 'Ölsün, ödül versin, dönsün', gosteri: true, adim: 4, kurulum: G4, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Haydut yenilince üç ayar devreye girer.',
      'Düşenler, yere bıraktığı eşyalardır. Şansı bir olan her zaman düşer.',
      'Yeniden doğma, kaç tik sonra döneceğidir. Saniyeyi yirmiyle çarparsın.',
      'Yalnız sıfırda bırakma. Yoksa öldüğü anda dirilir.',
      'Ölüm tetikleyicisi de o an çalışacak işlerdir. Avı saymak gibi.',
    ], perde: {gorsel: [
      {t: 'buyuk', y: 380, yazi: 'Haydut öldü. Ya sonra?', punto: 140, r: 'sari', an: 6, son: '@1-8'},
      ...PEN([
        ['NPC’den düşenler', '@1-2', [['şans 1: hep düşer', '@1:şansı', null, 'yesil']], {vur: ['@1:düşenler+2'], elde: [[0, 'iron_sword']], canlilar: [HAYDUT({x: 0.4, z: 5.4, yon: 178, bit: '@1:yere'}), {tur: 'item', el: 'gold_ingot', x: 0.2, z: 5, bas: '@1:yere'}], parcacik: [['@1:yere', 'smoke', 0.4, 65, 5.4, 14, 0.4, 1]]}],
        ['Yeniden doğma', '@2-2', [['30 x 20 = 600', '@2:çarparsın', '@3:sıfırda-4', 'mavi'], ['0: hemen dirilir', '@3:sıfırda', null, 'pembe']], {canlilar: [HAYDUT({x: 0.4, z: 5.4, yon: 178, bit: '@2:doğma'}), HAYDUT({x: 0.4, z: 5.4, yon: 178, bas: '@2:çarparsın', bit: '@3:anda'}), HAYDUT({x: 0.4, z: 5.4, yon: 178, bas: '@3:anda+3'})], parcacik: [['@2:doğma', 'smoke', 0.4, 65, 5.4, 14, 0.4, 1], ['@3:anda', 'smoke', 0.4, 65, 5.4, 14, 0.4, 1]], vur: ['@2:doğma-4', '@3:anda-4']}],
        ['Ölüm tetikleyicisi', '@4-2', [['o an iş yapar', '@4:çalışacak', null, 'yesil']], {vur: ['@4:o-4'], elde: [[0, 'iron_sword']], canlilar: [HAYDUT({x: 0.4, z: 5.4, yon: 178, bit: '@4:o'})], parcacik: [['@4:o', 'smoke', 0.4, 65, 5.4, 14, 0.4, 1]], sohbet: [['@4:avı', '§ehaydut_avi: 1']]}],
      ]),
    ]}},
    {ad: 'nesne', kisim: 'anlat', gosteri: true, adim: 4, kurulum: G4, duzen: 'tahta', art: 1, c: [
      'O an iki kişi vardır. Özne ölen hayduttur, nesne onu öldüren oyuncu.',
      'Avı özneye yazarsan not, haydutla birlikte gider. Oyuncunun defteri için nesneyi seç.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 130, w: 800, h: 760, ad: 'O an', bak: [[0, 0.2, 0.6, 0, 7]], canlilar: [{tur: 'player', x: 2, z: 5.6, yon: -110, el: 'iron_sword', salla: ['@0:öldüren', '@1:nesneyi']}, HAYDUT({x: -1.4, z: 5.6, yon: 100, salla: ['@0:ölen'], bit: '@1:gider'})], parcacik: [['@1:gider', 'smoke', -1.4, 65, 5.6, 16, 0.4, 1]]},
      {t: 'kutu', x: 1010, y: 330, boy: 350, ad: 'Özne', r: 'pembe', gir: '@0:özne-4', goster: '@0:özne-4', deger: [['@0:ölen', 'haydut'], ['@1:not', 'av: 1'], ['@1:gider', 'gitti']], not: 'ölen'},
      {t: 'kutu', x: 1460, y: 330, boy: 350, ad: 'Nesne', r: 'yesil', gir: '@0:özne+14', goster: '@0:özne+14', deger: [['@0:öldüren', 'oyuncu'], ['@1:defteri', 'av: 1']], not: 'öldüren'},
    ]}},
    {ad: 'canli4', gosteri: true, adim: 4, kurulum: T4, ortam: OT4, duzen: 'oyun', on: 0.5, art: 1.8, c: [
      ['Tavuğa bir ödül koyalım. Genel sekmesinde eşya ekliyorum, tüy düşürsün.', null, 0.2],
      ['Davranış sekmesinde ölüm tetikleyicisine bir durum bloğu ekliyorum.', null, 0.2],
      ['İşlem ekle, anahtar tavuk avı, değer bir, hedef de nesne.', null, 0.2],
      ['Kapatıp koyuyorum ve vuruyorum. Tüy yerde, av defterimde!', null, 0.3],
    ], i: [
      ['@0:tavuğa', 'panelac', 'npcs/tavuk'], ['@0:genel', 'panelbas', 'sekme/0'], ['@0:eşya', 'panelbas', 'dusen+'], ['@0:tüy', 'panelsec', 'dusen/0/id', 'feather'],
      ['@1:davranış', 'panelbas', 'sekme/5'], ['@1:ölüm', 'panelbas', 'alan/oldu'], ['@1:durum', 'panelbas', 'blok+'], ['@1:ekliyorum', 'panelbas', 'tur/state'],
      ['@2:işlem', 'panelsec', 'alan/mod', 'ekle'], ['@2:anahtar', 'panelyaz', 'alan/anahtar', 'tavuk_avi'], ['@2:değer', 'panelyaz', 'alan/deger', '1', 1], ['@2:hedef', 'panelsec', 'alan/hedef', 'object'],
      ['@3:kapatıp', 'panelbas', 'bitti'], ['@3:kapatıp+10', 'panelkapat'], ['@3:koyuyorum', 'panelbas', 'cagir/tavuk'], ['@3:vuruyorum', 'panelbas', 'vur/tavuk'], ['@3:defterimde', 'fare', 'defter'],
    ]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Haydut ölünce bir altın külçe düşsün, öldürenin av sayısı bir artsın.',
      'Otuz saniye sonra kampında yeniden doğsun. Kaç tik eder, hesabı sende.',
    ], i: [['@0:altın', 'fare', 'gorev'], ['@1:otuz', 'fare', 'panel:panelAc']]},
    {ad: 'sira5', bolum: 'Hangi ayar', gorev: 5, duzen: 'soru', c: [
      'Şimdi hızlı bir oyun. Köyden dört istek geldi, her birini çözecek ayarın kutusuna taşı.',
    ], i: [['@0:dört', 'fare', 'parca-0'], ['@0:kutusuna', 'fare', 'kutu-0']]},
    {ad: 'soru', bolum: 'Kısa soru', soru: 6, duzen: 'soru', c: ['Kısa bir soru. Ölen haydut yarım dakika sonra geri geldi. Sence gelen, aynı haydut mu?']},
    // ---- 7: durum ----
    {ad: 'durum', kisim: 'anlat', bolum: 'Zor hali: kaçan haydut', gosteri: true, adim: 7, kurulum: G7, duzen: 'tahta', on: 0.6, art: 1.4, c: [
      'Son iş, kaçan haydut. Kaçma diye bir ayar yok, ama bir karakterin birden çok durumu olabilir.',
      'Durum, ruh hâli gibidir. Her birinin kendi hızı, kendi yeri, kendi ipi vardır.',
      'Kaçış durumunun yeri saklandığı köşe, ipi de kısacık. Sen uzakta kalırsın, o da seni bırakıp oraya koşar.',
      'Geçişi küçük bir script yapar. Can yarıdan çoksa biter, değilse durumu değiştirir.',
    ], perde: {gorsel: [
      {t: 'buyuk', y: 380, yazi: 'Kaçma ayarı: yok', punto: 140, r: 'sari', an: 6, son: '@0:karakterin-4'},
      {t: 'kagit', x: 130, y: 80, w: 780, baslik: 'default', gir: '@0:karakterin+4', goster: '@0:karakterin+4', isler: [['Hız: 1.2', '@1:hızı'], ['Yeri: kampı', '@1:yeri'], ['İpi: 8 blok', '@1:ipi']]},
      {t: 'kagit', x: 1010, y: 80, w: 780, baslik: 'kacis', gir: '@2-6', goster: '@2-6', isler: [['Hız: 1.8', '@2:kaçış'], ['Yeri: saklandığı köşe', '@2:yeri'], ['İpi: 3 blok', '@2:ipi']]},
      {t: 'oyun', x: 510, y: 570, w: 900, h: 460, ad: 'Oyun', goster: '@2:ipi-4', gizle: '@3-6', bak: [[0, 0.3, -0.5, 0, 9]], canlilar: [{tur: 'player', x: 3.4, z: 5, yon: 100, el: 'iron_sword', salla: ['@2:ipi+6']}, HAYDUT({x: 1, z: 5.4, yon: -100, yol: [['@2:ipi+10', 1.2, 5.4], ['@2:bırakıp', 0.6, 5.6], ['@2!', -9, 12]]})]},
      {t: 'kod', x: 440, y: 600, w: 1090, punto: 48, an: '@3', r: 'yesil', satirlar: ['if (npc.getHp() > npc.getMaxHp() / 2)', '    return;', '', 'npc.setNpcState("kacis");']},
    ]}},
    {ad: 'canli5', gosteri: true, adim: 7, kurulum: T5, ortam: OT, duzen: 'oyun', on: 0.5, art: 2, c: [
      ['Tavuğun durumunu kopyalıyorum, adı kurt. Bu durumda görünümünü de kurt yapıyorum.', null, 0.2],
      ['Scripte tek satır ekliyorum. Vurulunca kurt durumuna geç.', null, 0.2],
      ['Kapatıp koyuyorum ve vuruyorum. Tavuk kurda dönüştü!', null, 0.3],
    ], i: [
      ['@0-12', 'panelac', 'npcs/tavuk'], ['@0:durumunu+8', 'panelbas', 'durumlar'], ['@0:kopyalıyorum+8', 'panelbas', 'durum/kopyala'], ['@0:adı', 'panelyaz', 'ad', 'kurt'], ['@0:kurt', 'panelbas', 'tamam'], ['@0:görünümünü', 'panelsec', 'alan/morph', HAYVAN('wolf')],
      ['@1:scripte', 'panelbas', 'bolum/scripts'], ['@1:tek', 'panelbas', 'kayit/tavuk_yara'], ['@1:satır', 'ekle', 3, '    npc.setNpcState("kurt");'],
      ['@2:kapatıp', 'panelkapat'], ['@2:koyuyorum', 'panelbas', 'cagir/tavuk'], ['@2:vuruyorum', 'panelbas', 'vur/tavuk'], ['@2:dönüştü', 'kutla', 'oyun'],
    ]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Haydut, canı yarının altına inince saklandığı yere kaçsın.',
      'Scripti yaz, sonra durumunu kopyalayıp kaçış durumunu kur. Takılırsan ipucu düğmesi sıradaki işi söyler.',
    ], i: [['@0:canı', 'fare', '4://'], ['@0:canı', 'isaret', '4:// Canı yarıdan çoksa: return'], ['@1:kopyalayıp', 'fare', 'gorev']]},
    {ad: 'sira8', bolum: 'Kendi oyununda', gorev: 8, duzen: 'soru', c: [
      'Şimdi kendi dünyanda, dört madde var. Dene ve tutanı işaretle. Oyunun yanında değilse geç, sonra dönersin.',
    ], i: [['@0:dört', 'fare', 'madde-0'], ['@0:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kurulum: G7, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Devriye bir listedir, döngü açıksa hiç bitmez.',
      'Üstteki emir doluysa alttaki susar. Takip, nöbet, devriye.',
      'Yedek mesafe, nöbete bağlı bir iptir.',
      'Ölümde özne ölen, nesne öldürendir.',
      'Her durum ayrı bir ruh hâlidir, geçişi script yapar.',
    ], perde: {gorsel: OZET([['Devriye bir listedir.', '@0:devriye'], ['Takip, nöbet, devriye: üstteki kazanır.', '@1'], ['Yedek mesafe nöbete bağlı ip.', '@2'], ['Özne ölen, nesne öldüren.', '@3'], ['Durum bir ruh hâli, geçişi script yapar.', '@4']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Muhafız turunda, haydut kampında, eline sağlık! Sıradaki derste karakterlerin konuşmaya başlıyor.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [
        {ad: 'k1-uc', bitti: {kod: `"devriye":\\[${N},${N},${N}`}}, {ad: 'k1-dort', bitti: {kod: `"devriye":\\[${N},${N},${N},${N}`}}, {ad: 'k1-dongu', bitti: {kod: '"npcs":.*"dongu":true'}},
        {ad: 'k1-kapat', bitti: {acik: false}}, {ad: 'k1-koy', bitti: {kod: `"canlilar":.*"devriye":\\[${N},${N},${N},${N}`}},
      ],
      durum: [
        {neden: 'Devriyede ([5-9]|\\d\\d) nokta', ad: 's1-cok'}, {neden: 'Devriyede [01] nokta', ad: 's1-silindi'}, {kod: `"devriye":\\[${N},${N},\\[-[4-8],64,(9|1[0-3]),\\[\\]\\],\\[[4-8],64,(9|1[0-3]),`, ad: 's1-ters'},
        {kod: `"devriye":\\[${N},${N},\\[(?![4-8],6\\d,(9|1[0-3]),)`, ad: 's1-ucyer'}, {kod: `"devriye":\\[${N},${N},${N},\\[(?!-[4-8],6\\d,(9|1[0-3]),)`, ad: 's1-dortyer'}, {neden: '3\\. nokta x', ad: 's1-ucyer'}, {neden: '4\\. nokta x', ad: 's1-dortyer'},
        {neden: 'Devriyede 3 nokta', ad: 's1-uc', iyi: true}, {kod: '"canlilar":\\[\\{', neden: 'Devriyede 2 nokta', ad: 's1-iki'}, {neden: 'Döngüsel devriye kapalı', ad: 's1-dongu'}, {neden: 'tamamlayamadı', ad: 's1-hiz'}, {neden: 'eski kalıptan', ad: 's1-eski', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false,
      kilavuz: [{ad: 'k2-sekme', bitti: [{panel: 'alan/nobet'}, {kod: '"npcs":.*"nobet":false'}]}, {ad: 'k2-nobet', bitti: {kod: '"npcs":.*"nobet":false'}}, {ad: 'k2-kapat', bitti: {acik: false}}, {ad: 'k2-koy', bitti: {kod: '"canlilar":.*"nobet":false'}}],
      durum: [
        {neden: 'noktaları silinmiş', ad: 's2-silindi'}, {neden: 'hâlâ yerinde', kod: '"takip":"[^"]', ad: 's2-takip'}, {neden: 'hâlâ yerinde', yok: '"npcs":.*"nobet":true.*"canlilar"', ad: 's2-hiz'}, {neden: 'hâlâ yerinde', kod: '^[^\\[]*"hiz":(?!1,)', ad: 's2-hiz'},
        {neden: 'hâlâ yerinde', ad: 's2-hala'}, {neden: 'Kayıt düzeldi', ad: 's2-eski', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false,
      kilavuz: [
        {ad: 'k3-can', bitti: {kod: '"enCokCan":30\\b'}}, {ad: 'k3-hasar', bitti: {kod: '"hasar":4\\b'}}, {ad: 'k3-gecikme', bitti: {kod: '"hasarGecikme":20\\b'}}, {ad: 'k3-yedek', bitti: {kod: '"yedek":8\\b'}},
        {ad: 'k3-nobet', bitti: {kod: '"nobet":true'}}, {ad: 'k3-yer', bitti: {kod: '"nobetYeri":\\[4,64,9\\]'}}, {ad: 'k3-kapat', bitti: {acik: false}}, {ad: 'k3-koy', bitti: {kod: '"canlilar":.*"enCokCan":30\\b'}},
      ],
      durum: [
        {neden: 'Maks\\. HP', kod: '"can":(?!20\\b)\\d', ad: 's3-can'}, {neden: 'Maks\\. HP (?!20,)', ad: 's3-sayi'}, {neden: 'Hasar (?!2,)\\d', ad: 's3-hasar'}, {neden: 'Hasar gecikmesi (?!10,)', ad: 's3-gecikme'},
        {neden: 'Nöbet yeri kampta değil', ad: 's3-yer'}, {neden: 'karşılık vermedi', ad: 's3-vurmadi'}, {neden: 'Yedek mesafe (?!15,)', ad: 's3-yedek'}, {neden: 'kampına dönmedi', ad: 's3-donmedi'},
        {neden: 'Maks\\. HP|Hasar|Yedek mesafe', kod: '"canlilar":\\[\\{', ad: 's3-eksik'}, {neden: 'Nöbet noktası kapalı', kod: '"enCokCan":30', ad: 's3-nobetsiz'}, {neden: 'eski kalıptan', ad: 's3-eski', iyi: true},
      ],
    },
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false,
      kilavuz: [
        {ad: 'k4-dusen', bitti: {kod: '"dusen":\\[\\{.*gold_ingot'}}, {ad: 'k4-oldu', bitti: {kod: '"oldu":\\[\\{[^\\]]*"tur":"state"'}}, {ad: 'k4-satir', bitti: {kod: '"mod":"ekle","deger":"1"|"haydut_avi","mod":"ekle","deger":"1"'}}, {ad: 'k4-hedef', bitti: {kod: '"hedef":"(object|player)"'}},
        {ad: 'k4-dogar', bitti: {kod: '"dogar":true'}}, {ad: 'k4-gecikme', bitti: {kod: '"dogGecikme":600\\b'}}, {ad: 'k4-yer', bitti: {kod: '"dogKoordinat":true,"dogYeri":\\[4,64,9\\]'}}, {ad: 'k3-kapat', bitti: {acik: false}}, {ad: 'k4-koy', bitti: {yapti: '^cagir:haydut'}}, {ad: 'k4-vur', bitti: {yapti: '^npc:oldu:haydut$'}},
      ],
      durum: [
        {neden: 'öldüğü anda dirildi', ad: 's4-sifir'}, {neden: 'Yere altın düşmedi', kod: '"dusen":\\[\\{', ad: 's4-altin'}, {neden: 'sunucunun defterine', ad: 's4-sunucu'}, {neden: 'haydut_avi yok', kod: '"hedef":"(subject|npc)"', ad: 's4-ozne'},
        {neden: 'haydut_avi yok', kod: '"oldu":\\[\\{', yok: '"anahtar":"haydut_avi"', ad: 's4-anahtar'}, {neden: 'haydut_avi [\\d.]+ oldu', ad: 's4-ayarla'}, {neden: 'Gecikme (30|0\\.5)\\.', ad: 's4-otuz'}, {neden: 'Gecikme \\d', ad: 's4-gecikme'},
        {neden: 'öldüğü yerde doğuyor', ad: 's4-yer'}, {neden: 'Yere altın düşmedi', kod: '"canlilar":\\[\\{', ad: 's4-odulsuz'}, {neden: 'haydut_avi yok', kod: '"canlilar":\\[\\{', ad: 's4-avsiz'}, {neden: 'işaretli değil', kod: '"canlilar":\\[\\{', ad: 's4-dogmaz'}, {neden: 'canı bitene kadar', kod: '"canlilar":\\[\\{', ad: 's4-avla', iyi: true},
      ],
    },
    5: {dogru: ['s5-dogru'], ipucu: ['s5-ipucu'], tasi: {0: 's5-bekci', 1: 's5-kule', 2: 's5-kopek', 3: 's5-ejder'}},
    6: {soru: ['s6-dogru', 's6-sifir', 's6-uuid'], ipucu: ['s6-ipucu']},
    7: {
      dogru: ['s7-dogru'], goster: 's7-goster', baska: false, kod: {haydut_yara: YARA2},
      kilavuz: [
        {ad: 'k7-kosul', bitti: {kod: 'getMaxHp'}}, {ad: 'k7-gec', bitti: {kod: 'setNpcState'}}, {ad: 'k7-durum', bitti: {kod: '"kacis":\\{'}}, {ad: 'k7-yer', bitti: {kod: '"kacis":.*"nobetYeri":\\[-12,64,4\\]'}}, {ad: 'k7-hiz', bitti: {kod: '"kacis":.*"hiz":1\\.8'}}, {ad: 'k7-yedek', bitti: {kod: '"kacis":.*"yedek":3\\b'}}, {ad: 'k3-kapat', bitti: {acik: false}}, {ad: 'k3-koy', bitti: {yapti: '^cagir:haydut'}},
      ],
      durum: [
        {kod: 'setNpcState\\(\\s*kacis', ad: 's7-tirnak'}, {kod: 'setNpcState\\(\\s*\\\\"(?!kacis\\\\")', ad: 's7-ad'}, {kod: 'getHp\\(\\)\\s*<=?\\s*npc\\.getMaxHp\\(\\)\\s*/\\s*2\\s*\\)\\s*\\{?\\s*return', ad: 's7-ters'}, {neden: 'yarıdan çok, ama kaçtı', ad: 's7-erken'},
        {kod: '"default":\\{.*\\},"(?!kacis|default)[^"{}\\[\\]]+":\\{"morph"', yok: '"kacis":\\{', ad: 's7-durumad'}, {neden: 'görünümü boş', ad: 's7-bos'}, {neden: 'nöbet yeri', ad: 's7-yer'}, {neden: 'yedek mesafesi', ad: 's7-yedek'},
        {neden: 'hâlâ default', kod: '"kacis":\\{', yok: 'setNpcState', ad: 's7-scriptsiz'}, {neden: 'hâlâ default', kod: '"kacis":\\{', ad: 's7-hala'}, {neden: 'durumu yok|"kacis"', kod: 'setNpcState', ad: 's7-durumsuz', iyi: true}, {neden: 'varmadı', ad: 's7-hiz'},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    // 1: devriye
    's1-dogru': {c: ['Dört köşe, hiç bitmeyen bir tur. Muhafızın görevde!'], i: [['@0', 'kutla', 'oyun']]},
    'k1-uc': {c: ['Üçüncü köşeye yürü. Varınca paneli aç, hareket sekmesinde nokta ekle düğmesine bas.'], i: [['@0:üçüncü', 'fare', 'panel:yer/2'], ['@0:üçüncü', 'isaret', 'panel:yer/2'], ['@0:hareket', 'fare', 'panel:sekme/4'], ['@0:nokta', 'fare', 'panel:nokta+']]},
    'k1-dort': {c: ['Üçüncüsü tamam. Dördüncü köşeye yürü ve orada da nokta ekle.'], i: [['@0:dördüncü', 'fare', 'panel:yer/3'], ['@0:dördüncü', 'isaret', 'panel:yer/3']]},
    'k1-dongu': {c: ['Dört nokta hazır. Listenin altındaki döngüsel devriye kutusunu işaretle.'], i: [['@0:döngüsel', 'fare', 'panel:alan/dongu'], ['@0:döngüsel', 'isaret', 'panel:alan/dongu']]},
    'k1-kapat': {c: ['Liste de döngü de tamam. Paneli kapat, kendisi kaydolur.'], i: [['@0:kapat', 'fare', 'panel:kapat'], ['@0:kapat', 'isaret', 'panel:kapat']]},
    'k1-koy': {c: ['Kayıt hazır. Şimdi muhafızı yeniden koy.'], i: [['@0:muhafızı', 'fare', 'panel:cagir/muhafiz'], ['@0:muhafızı', 'isaret', 'panel:cagir/muhafiz']]},
    's1-iki': {c: ['Muhafız iki köşe arasında gidip geliyor. Üçüncü köşeye yürü ve nokta ekle.'], i: [['@0:muhafız', 'fare', 'oyun'], ['@0:üçüncü', 'fare', 'panel:yer/2']]},
    's1-uc': {c: ['Üçüncü köşe listede. Bir tane daha, dördüncü köşeye yürü.'], i: [['@0:dördüncü', 'fare', 'panel:yer/3']]},
    's1-ucyer': {c: [['Üçüncü nokta başka bir yere düşmüş. Kutularına x 6, z 11 yaz.', 'Üçüncü nokta başka bir yere düşmüş. Kutularına iks altı, ze on bir yaz.']], i: [['@0:üçüncü', 'fare', 'panel:panelAc'], ['@0:kutularına', 'fare', 'panel:nokta/2/x']]},
    's1-dortyer': {c: [['Dördüncü nokta köşede değil. Kutularına x eksi 6, z 11 yaz.', 'Dördüncü nokta köşede değil. Kutularına iks eksi altı, ze on bir yaz.']], i: [['@0:dördüncü', 'fare', 'panel:panelAc'], ['@0:kutularına', 'fare', 'panel:nokta/3/x']]},
    's1-ters': {c: ['Üçüncü ile dördüncü yer değiştirmiş, muhafız meydanı çapraz keser. İkisini düzelt.'], i: [['@0:ikisini', 'fare', 'panel:panelAc']]},
    's1-cok': {c: ['Listede dörtten çok nokta var. Fazla olanı kaldır düğmesiyle çıkar.'], i: [['@0:fazla', 'fare', 'panel:panelAc']]},
    's1-silindi': {c: ['Hazır köşeler de gitmiş. Sorun değil, dört köşeyi sırayla yürüyüp yeniden ekle.'], i: [['@0:dört', 'fare', 'panel:yer/0']]},
    's1-dongu': {c: ['Dört nokta var ama muhafız son köşeden geri dönüyor. Döngüsel devriye kutusunu işaretle.'], i: [['@0:döngüsel', 'fare', 'panel:panelAc'], ['@0:döngüsel', 'fare', 'panel:alan/dongu']]},
    's1-hiz': {c: ['Noktalar doğru ama tur bitmiyor. Hareket sekmesinde hızı yeniden bir yap.'], i: [['@0:hareket', 'fare', 'panel:panelAc']]},
    's1-eski': {c: ['Kayıt doğru. Yalnız dünyadaki muhafız eski kalıptan çıkmış, onu yeniden koy.'], i: [['@0:onu', 'fare', 'panel:cagir/muhafiz'], ['@0:onu', 'isaret', 'panel:cagir/muhafiz']]},
    's1-goster': {gosteri: true, kurulum: G1, c: [
      ['Üçüncü köşeye yürüyorum, varmasını bekliyorum.', null, 0.2], ['Paneli açıp nokta ekliyorum.', null, 4], ['Dördüncüye yürümeden de olur. Bir nokta daha ekleyip yerini elle yazıyorum.', null, 0.4], ['Döngüyü açıyorum.', null, 0.3], ['Kapatıp muhafızı yeniden koyuyorum. İşte turu!', null, 0.3],
    ], i: [
      ['@0:üçüncü', 'panelbas', 'yer/2'], ['@1', 'panelac', 'npcs/muhafiz'], ['@1:nokta', 'panelbas', 'sekme/4'], ['@1:ekliyorum', 'panelbas', 'nokta+'], ['@2:nokta', 'panelbas', 'nokta+'], ['@2:yerini', 'panelyaz', 'nokta/3/x', '-6', 1],
      ['@3:döngüyü', 'panelbas', 'alan/dongu'], ['@4:kapatıp', 'panelkapat'], ['@4:yeniden', 'panelbas', 'cagir/muhafiz'], ['@4:turu', 'fare', 'oyun'],
    ]},
    // 2: öncelik
    's2-dogru': {c: ['Nöbet kalktı, sıra devriyeye geldi. Yürüyor!'], i: [['@0', 'kutla', 'oyun']]},
    'k2-sekme': {c: ['Yürüyüşle ilgili her şey hareket sekmesinde. Oraya geç ve devriyenin üstünde dolu ne var, bak.'], i: [['@0:hareket', 'fare', 'panel:panelAc'], ['@0:hareket', 'fare', 'panel:sekme/4'], ['@0:hareket', 'isaret', 'panel:sekme/4']]},
    'k2-nobet': {c: ['Nöbet noktası işaretli duruyor, devriyeyi susturan o. İşaretini kaldır.'], i: [['@0:nöbet', 'fare', 'panel:alan/nobet'], ['@0:nöbet', 'isaret', 'panel:alan/nobet']]},
    'k2-kapat': {c: ['Nöbet kalktı. Paneli kapat ki kaydolsun.'], i: [['@0:kapat', 'fare', 'panel:kapat'], ['@0:kapat', 'isaret', 'panel:kapat']]},
    'k2-koy': {c: ['Son bir iş kaldı. Muhafızı yeniden koy, yeni kalıptan çıksın.'], i: [['@0:muhafızı', 'fare', 'panel:cagir/muhafiz'], ['@0:muhafızı', 'isaret', 'panel:cagir/muhafiz']]},
    's2-hala': {c: ['Yerinden kıpırdamadı, çünkü nöbet hâlâ açık. Hareket sekmesinde onun işaretini kaldır.'], i: [['@0', 'fare', 'oyun'], ['@0:hareket', 'fare', 'panel:panelAc'], ['@0:hareket', 'isaret', 'panel:panelAc']]},
    's2-silindi': {c: ['Devriye noktası silinmiş, sorun onlarda değildi. Köşeyi geri ekle ya da baştan kur düğmesine bas.'], i: [['@0:köşeyi', 'fare', 'panel:panelAc'], ['@0:baştan', 'fare', 'panel:bastan']]},
    's2-takip': {c: ['Şimdi de takip kutusu dolu, o en üstteki emirdir. Kutuyu boşalt, nöbeti de kaldır.'], i: [['@0:kutuyu', 'fare', 'panel:panelAc']]},
    's2-hiz': {c: ['Hıza dokunmuşsun ama sorun hızda değil. Onu bir yap, sonra nöbetin işaretini kaldır.'], i: [['@0:nöbetin', 'fare', 'panel:panelAc']]},
    's2-eski': {c: ['Kayıt düzeldi! Dünyadaki muhafız hâlâ eski kalıptan, yeniden koy.'], i: [['@0:yeniden', 'fare', 'panel:cagir/muhafiz'], ['@0:yeniden', 'isaret', 'panel:cagir/muhafiz']]},
    's2-goster': {gosteri: true, kurulum: G2, panel: 'npcs/muhafiz', c: [
      ['Hareket sekmesinde nöbet noktasının işaretini kaldırıyorum.', null, 0.2], ['Kapatıp muhafızı yeniden koyuyorum. Yürüyor!', null, 0.3],
    ], i: [['@0:hareket', 'panelbas', 'sekme/4'], ['@0:işaretini', 'panelbas', 'alan/nobet'], ['@1:kapatıp', 'panelkapat'], ['@1:yeniden', 'panelbas', 'cagir/muhafiz'], ['@1:yürüyor', 'fare', 'oyun']]},
    // 3: dövüş
    's3-dogru': {c: ['Haydut hazır! Şimdi vur, birkaç darbe ye, sonra kaç düğmesine bas ve dönüşünü izle.'], i: [['@0', 'kutla', 'oyun'], ['@0:vur', 'fare', 'panel:vur/haydut'], ['@0:kaç', 'fare', 'panel:yer/0']]},
    'k3-can': {c: ['Can sekmesinden başla. Maksimum can kutusuna otuz yaz.'], i: [['@0:can', 'fare', 'panel:panelAc'], ['@0:can', 'fare', 'panel:sekme/2'], ['@0:maksimum', 'fare', 'panel:alan/enCokCan'], ['@0:maksimum', 'isaret', 'panel:alan/enCokCan']]},
    'k3-hasar': {c: ['Can tamam. Hasar sekmesine geç, hasarı dört yap.'], i: [['@0:hasar', 'fare', 'panel:sekme/3'], ['@0:hasarı', 'fare', 'panel:alan/hasar'], ['@0:hasarı', 'isaret', 'panel:alan/hasar']]},
    'k3-gecikme': {c: ['Şimdi hasar gecikmesi. Vuruşların arası bir saniye, yani yirmi tik olsun.'], i: [['@0:hasar', 'fare', 'panel:alan/hasarGecikme'], ['@0:hasar', 'isaret', 'panel:alan/hasarGecikme']]},
    'k3-yedek': {c: ['Aynı sekmede yedek mesafe var, ipin boyu. Sekiz yaz.'], i: [['@0:yedek', 'fare', 'panel:alan/yedek'], ['@0:yedek', 'isaret', 'panel:alan/yedek']]},
    'k3-nobet': {c: ['İpin bağlanacağı yer eksik. Hareket sekmesinde nöbet noktasını işaretle.'], i: [['@0:hareket', 'fare', 'panel:sekme/4'], ['@0:nöbet', 'fare', 'panel:alan/nobet'], ['@0:nöbet', 'isaret', 'panel:alan/nobet']]},
    'k3-yer': {c: ['Nöbetin yeri haydutun kampı olsun. Üç kutuya sırayla dört, altmış dört ve dokuz yaz.'], i: [['@0:üç', 'fare', 'panel:alan/nobetYeri/x'], ['@0:üç', 'isaret', 'panel:alan/nobetYeri/x'], ['@0:dokuz', 'fare', 'panel:alan/nobetYeri/z']]},
    'k3-kapat': {c: ['Panelde işin bitti. Kapat, kendisi kaydolur.'], i: [['@0:kapat', 'fare', 'panel:kapat'], ['@0:kapat', 'isaret', 'panel:kapat']]},
    'k3-koy': {c: ['Kayıt hazır. Haydutu yeniden koy.'], i: [['@0:haydutu', 'fare', 'panel:cagir/haydut'], ['@0:haydutu', 'isaret', 'panel:cagir/haydut']]},
    's3-can': {c: ['Sayıyı başlangıç canına yazmışsın, bu sürüm ona bakmıyor. Bir üstteki maksimum can kutusuna yaz.'], i: [['@0:bir', 'fare', 'panel:panelAc']]},
    's3-sayi': {c: ['Canı değişti ama otuz değil. Can sekmesinde maksimumu otuz yap.'], i: [['@0:can', 'fare', 'panel:panelAc']]},
    's3-hasar': {c: ['Hasar başka bir sayı olmuş. Görev dört istiyor, yani iki kalp.'], i: [['@0:görev', 'fare', 'gorev']]},
    's3-gecikme': {c: ['Vuruş aralığı tik ile yazılır. Bir saniye için yirmi yaz.'], i: [['@0:yirmi', 'fare', 'panel:panelAc']]},
    's3-yedek': {c: ['İpin boyu farklı. Hasar sekmesinde yedek mesafeyi sekiz yap.'], i: [['@0:yedek', 'fare', 'panel:panelAc']]},
    's3-yer': {c: ['Nöbet açık ama yeri kamp değil. Kutularına sırayla dört, altmış dört ve dokuz yaz.'], i: [['@0:kutularına', 'fare', 'panel:panelAc']]},
    's3-nobetsiz': {c: ['Sayılar tamam ama nöbet noktası kapalı, ip de boşta. Hareket sekmesinde onu aç.'], i: [['@0:hareket', 'fare', 'panel:panelAc']]},
    's3-vurmadi': {c: ['Vurdum, karşılık vermedi. Yenilmez kutusu işaretli ya da hızı çok düşük olabilir, onu geri al.'], i: [['@0:yenilmez', 'fare', 'panel:panelAc']]},
    's3-donmedi': {c: ['Kovalamayı bıraktı ama kampına dönmedi. Hareket sekmesinde nöbet yarıçapını yeniden bir yap.'], i: [['@0:hareket', 'fare', 'panel:panelAc']]},
    's3-eksik': {c: ['Haydut dünyada, ama görevdeki sayıların hepsi yazılmamış. Paneli aç, can ve hasar sekmelerine bak.'], i: [['@0:görevdeki', 'fare', 'gorev'], ['@0:paneli', 'fare', 'panel:panelAc']]},
    's3-eski': {c: ['Kaydın tamam! Dünyadaki haydut eski kalıptan, onu yeniden koy.'], i: [['@0:onu', 'fare', 'panel:cagir/haydut'], ['@0:onu', 'isaret', 'panel:cagir/haydut']]},
    's3-goster': {gosteri: true, kurulum: G3, panel: 'npcs/haydut', c: [
      ['Can sekmesinde maksimumu otuz yapıyorum.', null, 0.2], ['Hasar dört, gecikmesi yirmi, yedek mesafe sekiz.', null, 0.2], ['Hareket sekmesinde nöbeti açıp kampın yerini yazıyorum.', null, 0.3], ['Kapatıp haydutu koyuyorum ve vuruyorum. Karşılık geldi!', null, 0.3],
    ], i: [
      ['@0:can', 'panelbas', 'sekme/2'], ['@0:otuz', 'panelyaz', 'alan/enCokCan', '30', 2], ['@1', 'panelbas', 'sekme/3'], ['@1:dört', 'panelyaz', 'alan/hasar', '4', 1], ['@1:yirmi', 'panelyaz', 'alan/hasarGecikme', '20', 2], ['@1:sekiz', 'panelyaz', 'alan/yedek', '8', 2],
      ['@2:hareket', 'panelbas', 'sekme/4'], ['@2:nöbeti', 'panelbas', 'alan/nobet'], ['@2:kampın', 'panelyaz', 'alan/nobetYeri/x', '4', 1], ['@2:yazıyorum', 'panelyaz', 'alan/nobetYeri/z', '9', 1], ['@3:kapatıp', 'panelkapat'], ['@3:koyuyorum', 'panelbas', 'cagir/haydut'], ['@3:vuruyorum', 'panelbas', 'vur/haydut'], ['@3:karşılık', 'fare', 'oyun'],
    ]},
    // 4: ölüm
    's4-dogru': {c: ['Altın yerde, av defterinde! Yarım dakika bekle, haydut kampında yeniden doğacak.'], i: [['@0', 'kutla', 'oyun'], ['@0:defterinde', 'fare', 'defter']]},
    'k4-dusen': {c: ['Ödülle başla. Genel sekmesinde eşya ekle ve listeden altın külçeyi seç.'], i: [['@0:ödülle', 'fare', 'panel:panelAc'], ['@0:genel', 'fare', 'panel:sekme/0'], ['@0:eşya', 'fare', 'panel:dusen+'], ['@0:eşya', 'isaret', 'panel:dusen+'], ['@0:listeden', 'fare', 'panel:dusen/0/id']]},
    'k4-oldu': {c: ['Ödül tamam. Davranış sekmesinde ölüm tetikleyicisini aç ve bir durum bloğu ekle.'], i: [['@0:davranış', 'fare', 'panel:sekme/5'], ['@0:ölüm', 'fare', 'panel:alan/oldu'], ['@0:ölüm', 'isaret', 'panel:alan/oldu'], ['@0:durum', 'fare', 'panel:blok+']]},
    'k4-satir': {c: ['Bloğun işlemi ekle olsun, anahtarı görevdeki av satırı, değeri de bir.'], i: [['@0:işlemi', 'fare', 'panel:alan/mod'], ['@0:anahtarı', 'fare', 'panel:alan/anahtar'], ['@0:değeri', 'fare', 'panel:alan/deger']]},
    'k4-hedef': {c: ['Satır kimin defterine yazılsın? Hedefi nesne yap, yani öldüren.'], i: [['@0:hedefi', 'fare', 'panel:alan/hedef'], ['@0:hedefi', 'isaret', 'panel:alan/hedef']]},
    'k4-dogar': {c: ['Av sayılıyor. Son sekmeye geç ve yeniden doğmayı işaretle.'], i: [['@0:son', 'fare', 'panel:bitti'], ['@0:son', 'fare', 'panel:sekme/6'], ['@0:yeniden', 'fare', 'panel:alan/dogar'], ['@0:yeniden', 'isaret', 'panel:alan/dogar']]},
    'k4-gecikme': {c: ['Gecikme tik ister. Otuz çarpı yirmi kaç eder, onu yaz.'], i: [['@0:gecikme', 'fare', 'panel:alan/dogGecikme'], ['@0:gecikme', 'isaret', 'panel:alan/dogGecikme']]},
    'k4-yer': {c: ['Koordinatlarda yeniden doğmayı aç. Yeri dört, altmış dört, dokuz.'], i: [['@0:koordinatlarda', 'fare', 'panel:alan/dogKoordinat'], ['@0:koordinatlarda', 'isaret', 'panel:alan/dogKoordinat'], ['@0:dokuz', 'fare', 'panel:alan/dogYeri/z']]},
    'k4-koy': {c: ['Panel tamam, haydutu yeniden koy.'], i: [['@0:haydutu', 'fare', 'panel:cagir/haydut'], ['@0:haydutu', 'isaret', 'panel:cagir/haydut']]},
    'k4-vur': {c: ['Haydut kampında. Canı bitene kadar vur, iki vuruş yeter.'], i: [['@0:vur', 'fare', 'panel:vur/haydut'], ['@0:vur', 'isaret', 'panel:vur/haydut']]},
    's4-sifir': {c: ['Öldüğü anda dirildi, çünkü gecikme sıfır. Otuz saniyeyi tike çevir ve gecikmeye yaz.'], i: [['@0:gecikmeye', 'fare', 'panel:panelAc']]},
    's4-altin': {c: ['Eşya eklemişsin ama yere altın düşmedi. Listeden altın külçeyi seç, şansı da bir olsun.'], i: [['@0:listeden', 'fare', 'panel:panelAc']]},
    's4-odulsuz': {c: ['Haydut hâlâ ödülsüz. Genel sekmesinde eşya ekle ve altın külçeyi seç.'], i: [['@0:genel', 'fare', 'panel:panelAc'], ['@0:genel', 'isaret', 'panel:panelAc']]},
    's4-sunucu': {c: ['Av sayıldı, ama herkesin ortak defterine. Bloğun hedefini nesne yap, öldürene yazsın.'], i: [['@0:hedefini', 'fare', 'panel:panelAc']]},
    's4-ozne': {c: ['Özne burada ölen haydut. Sayı onun defterine yazıldı ve onunla gitti, hedefi nesne yap.'], i: [['@0:hedefi', 'fare', 'panel:panelAc']]},
    's4-anahtar': {c: ['Blok hazır ama yazdığı satır başka. Anahtarı görevdeki gibi yaz, alt çizgisiyle.'], i: [['@0:anahtarı', 'fare', 'gorev']]},
    's4-avsiz': {c: ['Av hiçbir deftere yazılmıyor. Davranış sekmesindeki ölüm tetikleyicisine durum bloğu ekle.'], i: [['@0:davranış', 'fare', 'panel:panelAc']]},
    's4-ayarla': {c: ['İki av yapıldı, sayı iki olmadı. İşlem ekle, değer bir olmalı.'], i: [['@0:işlem', 'fare', 'panel:panelAc']]},
    's4-otuz': {c: ['Gecikme saniye değil, tik ister. Otuz tik bir buçuk saniye eder, yirmiyle çarp.'], i: [['@0:yirmiyle', 'fare', 'panel:panelAc']]},
    's4-gecikme': {c: ['Süre tutmadı. Otuz saniye çarpı yirmi tik, sonucu gecikmeye yaz.'], i: [['@0:gecikmeye', 'fare', 'panel:panelAc']]},
    's4-dogmaz': {c: ['Bu haydut ölünce bir daha gelmez. Son sekmede yeniden doğmayı işaretle.'], i: [['@0:son', 'fare', 'panel:panelAc']]},
    's4-yer': {c: ['Haydut geri geliyor ama kampında değil. Koordinatlarda yeniden doğmayı aç ve kampın yerini yaz.'], i: [['@0:koordinatlarda', 'fare', 'panel:panelAc']]},
    's4-avla': {c: ['Ayarların hepsi doğru! Geriye denemek kaldı, haydutu canı bitene kadar vur.'], i: [['@0:haydutu', 'fare', 'panel:vur/haydut'], ['@0:haydutu', 'isaret', 'panel:vur/haydut']]},
    's4-goster': {gosteri: true, kurulum: G4, panel: 'npcs/haydut', c: [
      ['Genel sekmesine altın külçe ekliyorum.', null, 0.2], ['Ölüm tetikleyicisine durum bloğu.', null, 0.6], ['İşlem ekle, anahtar haydut avı, değer bir, hedef nesne.', null, 0.3], ['Son sekmede yeniden doğma açık, gecikme altı yüz.', null, 0.6], ['Yerini de kampı yapıyorum.', null, 0.3], ['Kapatıp koyuyorum. İki vuruş, altın yerde!', null, 0.6],
    ], i: [
      ['@0:genel', 'panelbas', 'sekme/0'], ['@0:altın', 'panelbas', 'dusen+'], ['@0:ekliyorum', 'panelsec', 'dusen/0/id', 'gold_ingot'], ['@1:ölüm', 'panelbas', 'sekme/5'], ['@1:tetikleyicisine', 'panelbas', 'alan/oldu'], ['@1:durum', 'panelbas', 'blok+'], ['@1:bloğu', 'panelbas', 'tur/state'],
      ['@2:işlem', 'panelsec', 'alan/mod', 'ekle'], ['@2:anahtar', 'panelyaz', 'alan/anahtar', 'haydut_avi'], ['@2:değer', 'panelyaz', 'alan/deger', '1', 1], ['@2:hedef', 'panelsec', 'alan/hedef', 'object'], ['@2!', 'panelbas', 'bitti'],
      ['@3:son', 'panelbas', 'sekme/6'], ['@3:yeniden', 'panelbas', 'alan/dogar'], ['@3:altı', 'panelyaz', 'alan/dogGecikme', '600', 1], ['@4:yerini', 'panelbas', 'alan/dogKoordinat'], ['@4:kampı', 'panelyaz', 'alan/dogYeri/x', '4', 1], ['@4!', 'panelyaz', 'alan/dogYeri/z', '9', 1],
      ['@5:kapatıp', 'panelkapat'], ['@5:koyuyorum', 'panelbas', 'cagir/haydut'], ['@5:iki', 'panelbas', 'vur/haydut'], ['@5:vuruş', 'panelbas', 'vur/haydut'], ['@5:altın', 'fare', 'oyun'],
    ]},
    // 5: taşıma, 6: soru
    's5-dogru': {c: ['Dördü de yerinde! Artık istek gelince hangi sekmeyi açacağını biliyorsun.']},
    's5-ipucu': {c: ['Her istekte kendine sor. Yerinde mi duracak, dolaşacak mı, birinin peşinden mi gidecek?']},
    's5-bekci': {c: ['Bekçi hep aynı yere dönmek istiyor. Eve dönen karakterin hangi ayarı doludur?']},
    's5-kule': {c: ['Birden çok yere sırayla gidiyor. Yerlerin listesini tutan ayar hangisiydi?']},
    's5-kopek': {c: ['Köpeğin gideceği yer belli değil, sahibi nereye giderse orası. Demin benim köpeğim de öyle yapmıştı.']},
    's5-ejder': {c: ['Bu yürümekle ilgili değil. Haber, ejderhanın öldüğü an çıkacak.']},
    's6-dogru': {c: ['Doğru! Adı ve defteri aynı, kimlik numarası yeni. Onu kimlikle arayan bir script bulamaz, bunu unutma.']},
    's6-sifir': {c: ['Her şey sıfırlansa kızgınlığını da unuturdu. Mappet defterini ve adını geri veriyor, peki ne değişiyor?']},
    's6-uuid': {c: ['Tam tersi. Defter yerinde kalıyor, yenilenen başka bir şey var.']},
    's6-ipucu': {c: ['Taşınan birini düşün. Adı ve anıları aynı, ama yeni bir kimlik kartı almış.']},
    // 7: kaçış
    's7-dogru': {c: ['Tek script, iki ruh hâli! Büyük boss dövüşleri de tam böyle kurulur. Vur ve kaçışını izle.'], i: [['@0', 'kutla', 'oyun'], ['@0:vur', 'fare', 'panel:vur/haydut']]},
    'k7-kosul': {c: ['Scriptle başla. Not satırının yerine şartı yaz. Canı, en çok canının yarısından fazlaysa bitsin.'], i: [['@0:not', 'fare', '4://'], ['@0:not', 'isaret', '4://']]},
    'k7-gec': {c: ['Şart tamam. Altına, durumu kaçışa geçiren satırı yaz.'], i: [['@0:altına', 'fare', '6:'], ['@0:satırı', 'fare', 'metin']]},
    'k7-durum': {c: ['Script hazır. Haydutun kaydında durum düğmesine bas ve bu durumu kopyala. Adını görevden al.'], i: [['@0:haydutun', 'fare', 'panel:bolum/npcs'], ['@0:durum', 'fare', 'panel:durumlar'], ['@0:durum', 'isaret', 'panel:durumlar'], ['@0:kopyala', 'fare', 'panel:durum/kopyala'], ['@0:adını', 'fare', 'gorev']]},
    'k7-yer': {c: ['Kaçış durumunun hareket sekmesinde nöbetin yerini değiştir. Eksi on iki, altmış dört, dört.'], i: [['@0:hareket', 'fare', 'panel:sekme/4'], ['@0:nöbetin', 'fare', 'panel:alan/nobetYeri/x'], ['@0:nöbetin', 'isaret', 'panel:alan/nobetYeri/x']]},
    'k7-hiz': {c: ['Yeri tamam. Aynı sekmede hızını bir nokta sekiz yap.'], i: [['@0:hızını', 'fare', 'panel:alan/hiz'], ['@0:hızını', 'isaret', 'panel:alan/hiz']]},
    'k7-yedek': {c: ['Son sayı hasar sekmesinde. Yedek mesafesi üç olsun, ip kısalsın.'], i: [['@0:hasar', 'fare', 'panel:sekme/3'], ['@0:yedek', 'fare', 'panel:alan/yedek'], ['@0:yedek', 'isaret', 'panel:alan/yedek']]},
    's7-tirnak': {c: ['Durumun adı bir yazıdır. Onu tırnak içine al.'], i: [['@0:onu', 'fare', 'panel:panelAc']]},
    's7-ad': {c: ['Script başka bir durum adı söylüyor. Paneldeki adla harfi harfine aynı olsun.'], i: [['@0:paneldeki', 'fare', 'panel:panelAc']]},
    's7-ters': {c: ['Şartın ters dönmüş, canı azken bitiyor. Küçüktür yerine büyüktür yaz.'], i: [['@0:küçüktür', 'fare', 'panel:panelAc']]},
    's7-erken': {c: ['Canı çokken kaçtı. Durumu değiştiren satırın üstüne, canı yarıdan çoksa bitiren şartı koy.'], i: [['@0:üstüne', 'fare', 'panel:panelAc']]},
    's7-durumad': {c: ['Yeni durum var ama adı tutmuyor. Türkçe harf kullanmadan, görevdeki gibi yeniden adlandır.'], i: [['@0:görevdeki', 'fare', 'gorev'], ['@0:yeniden', 'fare', 'panel:panelAc']]},
    's7-bos': {c: ['Bu durum bomboş açılmış, haydut kaçarken görünmez olurdu. Onu kaldır, ilk durumu kopyalayarak yeniden kur.'], i: [['@0:kopyalayarak', 'fare', 'panel:panelAc']]},
    's7-yer': {c: ['Kaçış durumunun yeri hâlâ saklandığı köşe değil. Hareket sekmesinde eksi on iki, altmış dört, dört yaz.'], i: [['@0:hareket', 'fare', 'panel:panelAc']]},
    's7-yedek': {c: ['Yeri doğru, ipi fazla uzun. Kaçış durumunda yedek mesafeyi üç yap, yoksa seni bırakmaz.'], i: [['@0:yedek', 'fare', 'panel:panelAc']]},
    's7-scriptsiz': {c: ['Durum hazır ama ona geçiren kimse yok. Scripte, durumu değiştiren satırı yaz.'], i: [['@0:scripte', 'fare', 'panel:panelAc']]},
    's7-hala': {c: ['Canı azaldı ama ilk durumunda kaldı. Şarta bak, canı yarıdan çoksa bitmeli, azsa devam etmeli.'], i: [['@0:şarta', 'fare', 'panel:panelAc']]},
    's7-durumsuz': {c: ['Script tamam! Gideceği durum henüz yok. Haydutun kaydında durumunu kopyala.'], i: [['@0:haydutun', 'fare', 'panel:panelAc'], ['@0:haydutun', 'isaret', 'panel:panelAc']]},
    's7-hiz': {c: ['Durum değişti ama köşesine varamadı. Kaçış durumunda hızı bir nokta sekiz yap.'], i: [['@0:hızı', 'fare', 'panel:panelAc']]},
    's7-goster': {gosteri: true, kurulum: G7, panel: 'scripts/haydut_yara', c: [
      ['Notun yerine iki şart. Zaten kaçıyorsa ya da canı çoksa bitsin.', null, 0.2], ['Sonra kaçış durumuna geçsin.', null, 0.5], ['Haydutun durumunu kopyalıyorum, adı kaçış.', 'Haydutun durumunu kopyalıyorum, adı kaçış.', 0.6], ['Hızı bir nokta sekiz, yeri saklandığı köşe.', null, 0.6], ['Hasar sekmesinde ip üç blok. Kapatıp koyuyorum.', null, 0.6], ['Üç vuruş. Ve kaçıyor!', null, 0.4],
    ], i: [
      ['@0:notun', 'degistir', 4, '// Canı yarıdan çoksa: return', KACTI.trim()], ['@0:canı', 'ekle', 4, KOSUL], ['@1:kaçış', 'yaz', 7, GEC], ['@2', 'panelbas', 'bolum/npcs'], ['@2:haydutun', 'panelbas', 'kayit/haydut'], ['@2:durumunu', 'panelbas', 'durumlar'], ['@2:kopyalıyorum', 'panelbas', 'durum/kopyala'], ['@2:adı', 'panelyaz', 'ad', 'kacis'], ['@2!', 'panelbas', 'tamam'],
      ['@3', 'panelbas', 'sekme/4'], ['@3:hızı', 'panelyaz', 'alan/hiz', '1.8', 3], ['@3:yeri', 'panelyaz', 'alan/nobetYeri/x', '-12', 1], ['@3:köşe', 'panelyaz', 'alan/nobetYeri/z', '4', 1], ['@4:hasar', 'panelbas', 'sekme/3'], ['@4:üç', 'panelyaz', 'alan/yedek', '3', 1], ['@4:kapatıp', 'panelkapat'], ['@4:koyuyorum', 'panelbas', 'cagir/haydut'],
      ['@5:üç', 'panelbas', 'vur/haydut'], ['@5:vuruş', 'panelbas', 'vur/haydut'], ['@5:ve', 'panelbas', 'vur/haydut'], ['@5:kaçıyor', 'fare', 'oyun'],
    ]},
    's8-dogru': {c: ['Dördü de tamam! Kendi dünyanda da çalışıyor.']},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['k1-uc', [['ipucu']]], ['s1-iki', [['bas', 'kapat'], ['bas', 'cagir/muhafiz'], ...TURLA]], ['s1-ucyer', [AC, ['bas', 'sekme/4'], ['bas', 'nokta+'], ['bas', 'kapat']]], ['k1-dort', [AC, ...NK(2, 6, 11), ['ipucu']]], ['s1-uc', [['bas', 'kapat']]],
      ['s1-dortyer', [AC, ['bas', 'nokta+'], ['bas', 'kapat']]], ['s1-ters', [AC, ...NK(2, -6, 11), ...NK(3, 6, 11), ['bas', 'kapat']]], ['s1-cok', [AC, ...NK(2, 6, 11), ...NK(3, -6, 11), ['bas', 'nokta+'], ['bas', 'kapat']]],
      ['s1-silindi', [AC, ...[4, 3, 2, 1].map((x) => ['bas', `nokta/${x}/sil`]), ['bas', 'kapat']]], ['k1-dongu', [AC, ['bas', 'nokta+'], ['bas', 'nokta+'], ['bas', 'nokta+'], ...NK(1, 6, 2), ...NK(2, 6, 11), ...NK(3, -6, 11), ['ipucu']]], ['s1-dongu', [['bas', 'kapat']]],
      ['s1-hiz', [AC, ['bas', 'alan/dongu'], ['yaz', 'alan/hiz', '0.3'], ['bas', 'kapat']]], ['k1-kapat', [AC, ['yaz', 'alan/hiz', '1'], ['ipucu']]], ['s1-eski', [['bas', 'kapat']]], ['k1-koy', [['ipucu']]], ['s1-dogru', [['bas', 'cagir/muhafiz']]],
    ],
    2: [
      ['k2-sekme', [['ipucu']]], ['s2-hala', [['bas', 'kapat'], ['bas', 'cagir/muhafiz']]], ['s2-silindi', [AC, ['bas', 'sekme/4'], ['bas', 'nokta/3/sil'], ['bas', 'kapat']]], ['s2-hiz', [AC, ['bas', 'nokta+'], ...NK(3, -6, 11), ['yaz', 'alan/hiz', '3'], ['bas', 'kapat']]],
      ['s2-takip', [AC, ['yaz', 'alan/hiz', '1'], ['yaz', 'alan/takip', '@p'], ['bas', 'kapat']]], ['k2-nobet', [AC, ['yaz', 'alan/takip', ''], ['ipucu']]], ['k2-kapat', [['bas', 'alan/nobet'], ['ipucu']]], ['s2-eski', [['bas', 'kapat']]], ['k2-koy', [['ipucu']]], ['s2-dogru', [['bas', 'cagir/muhafiz']]],
    ],
    3: [
      ['k3-can', [['ipucu']]], ['s3-eksik', [['bas', 'kapat'], ['bas', 'cagir/haydut']]], ['s3-can', [AC, ['bas', 'sekme/2'], ['yaz', 'alan/can', '30'], ['bas', 'kapat']]], ['s3-sayi', [AC, ['yaz', 'alan/can', '20'], ['yaz', 'alan/enCokCan', '40'], ['bas', 'kapat']]], ['k3-hasar', [AC, ['yaz', 'alan/enCokCan', '30'], ['ipucu']]],
      ['s3-hasar', [['bas', 'sekme/3'], ['yaz', 'alan/hasar', '3'], ['bas', 'kapat']]], ['k3-gecikme', [AC, ['yaz', 'alan/hasar', '4'], ['ipucu']]], ['s3-gecikme', [['yaz', 'alan/hasarGecikme', '1'], ['bas', 'kapat']]], ['k3-yedek', [AC, ['yaz', 'alan/hasarGecikme', '20'], ['ipucu']]], ['k3-nobet', [['yaz', 'alan/yedek', '8'], ['ipucu']]], ['s3-nobetsiz', [['bas', 'kapat']]],
      ['k3-yer', [AC, ['bas', 'sekme/4'], ['bas', 'alan/nobet'], ['ipucu']]], ['s3-yer', [['bas', 'kapat']]], ['s3-yedek', [AC, ['yaz', 'alan/nobetYeri/x', '4'], ['yaz', 'alan/nobetYeri/z', '9'], ['bas', 'sekme/3'], ['yaz', 'alan/yedek', '5'], ['bas', 'kapat']]], ['s3-vurmadi', [AC, ['yaz', 'alan/yedek', '8'], ['bas', 'alan/yenilmez'], ['bas', 'kapat']]],
      ['s3-donmedi', [AC, ['bas', 'alan/yenilmez'], ['bas', 'sekme/4'], ['yaz', 'alan/nobetYaricap', '30'], ['bas', 'kapat']]], ['k3-kapat', [AC, ['yaz', 'alan/nobetYaricap', '1'], ['ipucu']]], ['s3-eski', [['bas', 'kapat']]], ['k3-koy', [['ipucu']]], ['s3-dogru', [['bas', 'cagir/haydut']]],
    ],
    4: [
      ['k4-dusen', [['ipucu']]], ['s4-odulsuz', [['bas', 'kapat'], ['bas', 'cagir/haydut']]], ['s4-altin', [AC, ['bas', 'sekme/0'], ['bas', 'dusen+'], ['sec', 'dusen/0/id', 'iron_ingot'], ['bas', 'kapat']]], ['k4-oldu', [AC, ['sec', 'dusen/0/id', 'gold_ingot'], ['ipucu']]], ['s4-avsiz', [['bas', 'kapat']]],
      ['s4-anahtar', [AC, ['bas', 'sekme/5'], ['bas', 'alan/oldu'], ['bas', 'blok+'], ['bas', 'tur/state'], ['yaz', 'alan/anahtar', 'haydut avi'], ['sec', 'alan/hedef', 'object'], ['bas', 'bitti'], ['bas', 'kapat']]], ['k4-satir', [AC, ['bas', 'alan/oldu'], ['yaz', 'alan/anahtar', 'haydut_avi'], ['ipucu']]], ['s4-ayarla', [['yaz', 'alan/deger', '1'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s4-sunucu', [AC, ['bas', 'alan/oldu'], ['sec', 'alan/mod', 'ekle'], ['sec', 'alan/hedef', 'global'], ['bas', 'bitti'], ['bas', 'kapat']]], ['k4-hedef', [AC, ['bas', 'alan/oldu'], ['ipucu']]], ['s4-ozne', [['sec', 'alan/hedef', 'subject'], ['bas', 'bitti'], ['bas', 'kapat']]], ['k4-dogar', [AC, ['bas', 'alan/oldu'], ['sec', 'alan/hedef', 'object'], ['bas', 'bitti'], ['ipucu']]], ['s4-dogmaz', [['bas', 'kapat']]],
      ['s4-sifir', [AC, ['bas', 'sekme/6'], ['bas', 'alan/dogar'], ['bas', 'kapat']]], ['k4-gecikme', [AC, ['ipucu']]], ['s4-otuz', [['yaz', 'alan/dogGecikme', '30'], ['bas', 'kapat']]], ['s4-gecikme', [AC, ['yaz', 'alan/dogGecikme', '300'], ['bas', 'kapat']]], ['s4-yer', [AC, ['yaz', 'alan/dogGecikme', '600'], ['bas', 'kapat']]], ['k4-yer', [AC, ['ipucu']]],
      ['s4-avla', [['bas', 'alan/dogKoordinat'], ['yaz', 'alan/dogYeri/x', '4'], ['yaz', 'alan/dogYeri/z', '9'], ['bas', 'kapat']]], ['k4-vur', [['bas', 'cagir/haydut'], ['ipucu']]], ['s4-dogru', [['bas', 'vur/haydut'], ['bas', 'vur/haydut']]],
    ],
    6: [['s6-sifir', 1], ['s6-uuid', 2], ['s6-dogru', 0]],
    7: [
      ['k7-kosul', [['ipucu']]], ['k7-gec', [['kod', YK([KOSUL])], ['ipucu']]], ['s7-tirnak', [['kod', YK([KOSUL, '    npc.setNpcState(kacis);'])], ['bas', 'kapat']]], ['s7-ad', [AC, ['kod', YK([KOSUL, '    npc.setNpcState("kaçış");'])], ['bas', 'kapat']]], ['s7-durumsuz', [AC, ['kod', YK([KOSUL, GEC])], ['bas', 'kapat']]], ['k7-durum', [AC, ['ipucu']]],
      ['s7-durumad', [['bas', 'bolum/npcs'], ['bas', 'kayit/haydut'], ['bas', 'durumlar'], ['bas', 'durum/kopyala'], ['yaz', 'ad', 'kaçış'], ['bas', 'tamam'], ['bas', 'kapat']]], ['s7-bos', [AC, ['bas', 'durumlar'], ['bas', 'durum/kaldir'], ['bas', 'durum/ekle'], ['yaz', 'ad', 'kacis'], ['bas', 'tamam'], ['bas', 'kapat']]],
      ['s7-yer', [AC, ['bas', 'durumlar'], ['bas', 'durum/kaldir'], ['bas', 'durum/kopyala'], ['yaz', 'ad', 'kacis'], ['bas', 'tamam'], ['bas', 'kapat']]], ['k7-yer', [AC, ['ipucu']]], ['k7-hiz', [['bas', 'sekme/4'], ['yaz', 'alan/nobetYeri/x', '-12'], ['yaz', 'alan/nobetYeri/z', '4'], ['ipucu']]], ['k7-yedek', [['yaz', 'alan/hiz', '0.3'], ['yaz', 'alan/hiz', '1.8'], ['ipucu']]], ['s7-yedek', [['bas', 'kapat']]],
      ['s7-hiz', [AC, ['yaz', 'alan/hiz', '0.3'], ['bas', 'sekme/3'], ['yaz', 'alan/yedek', '3'], ['bas', 'kapat']]], ['s7-ters', [AC, ...SC([KOSUL.replace('>', '<'), GEC]), ['bas', 'kapat']]], ['s7-erken', [AC, ['kod', YK([GEC])], ['bas', 'kapat']]], ['s7-scriptsiz', [AC, ['kod', YK([KOSUL])], ['bas', 'kapat']]],
      ['s7-hala', [AC, ['kod', YK(['    if (npc.getHp() > npc.getMaxHp() / 4) return;', GEC])], ['bas', 'bolum/npcs'], ['bas', 'kayit/haydut'], ['bas', 'sekme/4'], ['yaz', 'alan/hiz', '1.8'], ['bas', 'kapat']]], ['s7-dogru', [AC, ...SC([KACTI, KOSUL, '', GEC]), ['bas', 'kapat']]],
    ],
  },
};
