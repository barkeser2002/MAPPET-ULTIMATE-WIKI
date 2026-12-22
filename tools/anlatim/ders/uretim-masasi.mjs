// 47. ders: Üretim masası. Tarif, kategori, üretim tetikleyicisi, görünür koşulu, NBT, diyalogdan açılan masa. Biçim: ../OKU.md (panel adımları)
import {GIRIS, OZET} from './sahne/arac.mjs';
// ---- Demirhane: tools/site/bootcamp/dunyalar.py içindeki demirci() ile aynı bloklar (yalnız tahta için) ----
const D = (ad, x1, y1, z1, x2, y2, z2) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([ad, x, y, z]); return l; };
const DEMIRHANE = [
  ...D('gravel', -1, 63, 1, 1, 63, 5), ...D('cobblestone', -4, 63, 6, 4, 63, 10), ...[-4, 4].flatMap((x) => [...D('log', x, 64, 6, x, 66, 6), ...D('log', x, 64, 10, x, 66, 10)]),
  ...D('stonebrick', -3, 64, 10, 3, 66, 10).filter(([, x, y]) => !(y === 64 && Math.abs(x) < 2 || y === 65 && x === 0)), ...D('brick_block', -4, 67, 6, 4, 67, 10), ...D('brick_block', -3, 68, 7, 3, 68, 9),
  ['lit_furnace', -1, 64, 10], ['lit_furnace', 1, 64, 10], ['lava', 0, 64, 10], ['iron_block', 0, 65, 10], ['anvil', -3, 64, 7], ['chest', 3, 64, 9], ['crafting_table', 3, 64, 8], ['coal_block', -3, 64, 9],
  ['hay_block', 6, 64, 8], ['hay_block', 6, 65, 8], ['hay_block', 7, 64, 8], ...D('fence', -8, 64, 6, -6, 64, 6), ['torch', -6, 65, 6], ['yellow_flower', -2, 64, 3], ['red_flower', 3, 64, 2], ['tallgrass', 4, 64, 3], ['tallgrass', -5, 64, 3], ['glowstone', 0, 67, 6]];
// ---- Kayıtlar ----
const kopya = (x) => JSON.parse(JSON.stringify(x));
/** Çanta: [eşya, adet, özel ad] */
const CANTA = (...l) => Object.fromEntries(l.map(([id, n, ad = ''], i) => [i, {id, n, ad, lore: []}]));
const ESYA = (l) => l.map(([id, n, ad]) => ({id, n, ...(ad ? {ad} : {})}));
/** Tarif: başlık, kategori, malzemeler, sonuçlar */
const TARIF = (baslik, kategori, girdi, cikti, ek = {}) => ({baslik, kategori, girdi: ESYA(girdi), cikti: ESYA(cikti), ...ek});
const MASA = (ad, baslik, ...tarif) => ({[ad]: {baslik, eylem: '', tarif}});
const KISI = (morph, ad, dialogue) => ({durumlar: {default: {morph, yenilmez: true, bak: true, baslatma: [{tur: 'script', satirici: true, kod: `c.getSubject().setName("${ad}");`}], etkilesim: [{tur: 'dialogue', ad: dialogue}]}}});
const AYLA = {npcs: {ayla: KISI('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/demirci.png"}', '§6Demirci Ayla', 'demirci')}, canlilar: [{npc: 'ayla', x: 0.5, z: 5.5}]};
const PAMUK = {npcs: {pamuk: KISI('{Name:"minecraft:chicken"}', '§ePamuk', 'pamuk')}, canlilar: [{npc: 'pamuk', x: 0.5, z: 4.6}]};
/** Selam, iki yanıt ve istenirse ilk yanıtın altında masa */
const SOHBET = (selam, soru, masa) => ({ana: 1, dugum: [{no: 1, tur: 'tepki', x: 190, y: 10, metin: selam}, {no: 2, tur: 'yanit', x: 20, y: 110, metin: soru}, {no: 3, tur: 'yanit', x: 360, y: 110, metin: 'Sonra gelirim.'}, ...(masa ? [{no: 4, tur: 'masa', x: 20, y: 220, masa}] : [])], bag: [[1, 2], [1, 3], ...(masa ? [[2, 4]] : [])]});
const SES = (hedef = 'subject') => ({tur: 'sound', siklik: 1, ses: 'block.anvil.land', hedef}), ARTIR = (anahtar, hedef = 'subject') => ({tur: 'state', siklik: 1, mod: 'ekle', anahtar, deger: '1', hedef});
const KAPI = (id, deger) => ({kip: 'kosul', ifade: '', bloklar: [{tur: 'state', degil: false, veya: false, id, kiyas: '>=', deger, metin: '', hedef: 'subject'}]});
// Adımların başındaki hâller
const TEZ = '§6Demirci Tezgâhı', KIL = [['iron_ingot', 2], ['stick', 1]], KILIC = (kategori = 'Silah', ek) => TARIF('Demir Kılıç', kategori, KIL, [['iron_sword', 1]], ek), MIGFER = TARIF('Demir Miğfer', 'Zırh', [['iron_ingot', 5]], [['iron_helmet', 1]]);
const USTA = (ek) => TARIF('Usta Kılıcı', 'Silah', [['iron_sword', 1], ['diamond', 2]], [['diamond_sword', 1]], ek), YILDIZ = TARIF('Yıldız Kılıcı', 'Silah', [['iron_ingot', 1, '§bYıldız Demiri'], ['stick', 1]], [['diamond_sword', 1, '§bYıldız Kılıcı']]);
const KALKAN = TARIF('Koruyucu Kalkanı', 'Zırh', [['shield', 1], ['gold_ingot', 2]], [['shield', 1, '§6Koruyucu Kalkanı']], {yoksay: false});
const G1 = {items: CANTA(['iron_ingot', 6], ['stick', 3]), crafting: {}}, G2 = {items: CANTA(['iron_ingot', 9], ['stick', 3]), crafting: MASA('demirci', TEZ, KILIC(''))}, G3 = {items: CANTA(['iron_ingot', 6], ['stick', 3], ['diamond', 2]), crafting: MASA('demirci', TEZ, KILIC(), MIGFER, USTA())};
const G4 = {items: CANTA(['iron_ingot', 3], ['iron_ingot', 1, '§bYıldız Demiri'], ['stick', 3]), crafting: MASA('demirci', TEZ, KILIC(), MIGFER, YILDIZ)};
const G5 = kopya({items: CANTA(['iron_ingot', 7], ['stick', 3]), ...AYLA, dialogues: {demirci: SOHBET('Hoş geldin ${player_name}. Ocak sıcak.', 'Tezgâhı kullanabilir miyim?')}, crafting: MASA('demirci', TEZ, KILIC(), MIGFER)});
const G7 = {items: CANTA(['shield', 1], ['gold_ingot', 2], ['iron_ingot', 7], ['stick', 1]), quests: {koruyucu: {baslik: '§6Köyün Koruyucusu', oyku: 'Üç zombiyi durdur.', hedefler: [{tur: 'oldur', varlik: 'minecraft:zombie', n: 3}], oduller: [], aninda: true}}, crafting: MASA('demirci', TEZ, KILIC(), MIGFER, KALKAN)};
// Dersin sonundaki hâl. Masa diyalogdan açılınca üretimin öznesi Ayla olur, o yüzden puan "Oyuncu" hedefine yazılır
const SON = kopya({items: CANTA(['iron_ingot', 6], ['stick', 3], ['diamond', 2]), ...AYLA, dialogues: {demirci: SOHBET('Hoş geldin ${player_name}. Ocak sıcak.', 'Tezgâhı kullanabilir miyim?', 'demirci')}, crafting: MASA('demirci', TEZ, KILIC('Silah', {tetik: [SES('player'), ARTIR('ustalik', 'player')]}), MIGFER, USTA({gorunur: KAPI('ustalik', 2)}))});
// Anlatıcının masası: tavuk Pamuk'un ok tezgâhı. Her gösteri bir öncekinin bittiği yerden başlar
const OT = 'Pamuk Ok Tezgâhı', OK = (kategori = '', ek) => TARIF('Tüylü Ok', kategori, [['feather', 1], ['stick', 1]], [['arrow', 4]], ek), YAY = (ad, kategori, ek) => TARIF(ad, kategori, [['stick', 3]], [['bow', 1]], ek);
const P1 = {items: CANTA(['feather', 4], ['stick', 8]), crafting: {}}, P2 = {items: P1.items, crafting: MASA('okcu', OT, OK())}, P3 = {items: P1.items, crafting: MASA('okcu', OT, OK('Oklar'), YAY('Usta Yayı', 'Yaylar'))};
const P4 = {items: CANTA(['feather', 2], ['feather', 1, '§cAnka Tüyü'], ['stick', 4]), crafting: MASA('okcu', OT, OK('Oklar'), TARIF('Alev Oku', 'Oklar', [['feather', 1, '§cAnka Tüyü'], ['stick', 1]], [['arrow', 1, '§cAlev Oku']]))};
const P5 = kopya({items: P1.items, ...PAMUK, dialogues: {pamuk: SOHBET('Gıt ${player_name}! Tüyün var mı?', 'Ok yapabilir miyim?')}, crafting: MASA('okcu', OT, OK('Oklar'), YAY('Yay', 'Yaylar'))});
const OSON = {dunya: 'demirci', kip: 0, kontrol: ['npc', 'sohbet'], defterGoster: true, konum: [0.5, 2.5]};
// Pamuk küçük: konuşurken kamera ona eğilir
const GOZ = {x: 0.5, z: 2.5, yon: 0, egim: 0}, TAVUK = {x: 0.5, z: 2.7, yon: 0, egim: 24};
// ---- Tahta ----
/** Demirhane penceresi */
const PEN = (x, ad, an, son, ek = {}) => ({t: 'oyun', x, y: 110, w: 780, h: 700, ad, goster: an, ...(son ? {gizle: son} : {}), ek: [[0, [...[64, 65, 66].map((y) => ['air', 2, y, 4]), ...DEMIRHANE]]], bak: [[0, 0.5, 2, 0, 4]], canlilar: [{tur: 'player', x: 0.5, z: 5.8, yon: 180, ad: 'Ayla'}], ...ek});
/** Düğüm: üstündeki kutudan inen ok ve renkli levha. mavi tepki, yeşil yanıt, sarı masa */
const DUG = (x, kat, yazi, r, an, son) => ({t: 'etiket', x, y: kat ? 80 + kat * 200 : 190, yer: 'alt', uzak: kat ? 110 : 0, punto: 56, yazi, r, an, ...(son ? {son} : {})});
const YAZI = (x, w, y, yazi, punto, r, an, son, ek = {}) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...ek});
const KUTU = (x, y, boy, ad, r, an, deger, son, not) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...(son ? {gizle: son} : {}), ...(not ? {not} : {})});
const KAGIT = (x, w, baslik, an, isler, son) => ({t: 'kagit', x, y: 130, w, baslik, gir: an, goster: an, isler, ...(son ? {gizle: son} : {})});
// ---- Kurulumun JSON yazısındaki yerler. IC: aynı tarifin içi, T(ad): o tarif ----
const IC = '(?:(?!"baslik":).)*', T = (ad) => `"baslik":"${ad}"${IC}`, BAG = '"bag":\\[[^"]*', GIR = '"girdi":\\[[^\\]]*', IKINCI = '"yoksay":.*"yoksay":';
const TKIL = T('Demir Kılıç'), TUSTA = T('Usta Kılıcı'), TYIL = T('Yıldız Kılıcı'), TKAL = T('Koruyucu Kalkanı'), IFADE = {kod: '"ifade":"[^"]'};
const ISARET = (yer, an) => [[an, 'fare', yer], [an, 'isaret', yer]], F = (an, ...l) => l.map((x) => [an, 'fare', `panel:${x}`]), G = (an, yol) => ISARET(`panel:${yol}`, an);
// Denemede kullanılan kısa yollar: K tarifi seçer, TT / GG onun tetikleyicisini / koşulunu açar
const AC = ['bas', 'panelAc'], KAP = ['bas', 'kapat'], BIT = ['bas', 'bitti'], IPU = ['ipucu'], BAS = ['bas', 'bastan'], KOMUT = ['sohbet', '/mp crafting open @p demirci'], B = (...l) => l.map((x) => ['bas', x]), yaz = (yol, m) => ['yaz', yol, m], sec = (yol, d) => ['sec', yol, d];
const TT = (no, ...l) => B(`tarif/${no}`, 'alan/tetik', ...l), GG = (no, ...l) => B(`tarif/${no}`, 'alan/gorunur', ...l), O = (a, b) => B(`cikis/${a}`, `dugum/${b}`), BAS_ = 'tarif/alan/baslik', KAT = 'tarif/alan/kategori';
const YD = 'iron_ingot|§bYıldız Demiri', ANKA = 'feather|§cAnka Tüyü';

export default {
  slug: 'uretim-masasi', no: 47, seviye: 'orta', baslik: 'Üretim masası',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kurulum: SON, ortam: OSON, duzen: 'oyun', on: 0.8, art: 1.4, c: [
      ["Bu dersin sonunda Ayla'nın böyle bir tezgâhı olacak.", null, 0.2],
      ['Soruyorum, masası açılıyor. Külçeler gidiyor, kılıç geliyor. Bir tane daha!', null, 0.8],
      ['Masayı kapatıp yeniden açıyorum. Listede yeni bir tarif var! Usta Kılıcı.', null, 0.5],
    ], i: [
      ['@0:ayla', 'panelbas', 'npc/ayla'], ['@1:soruyorum', 'panelbas', 'yanit/0'], ['@1:külçeler', 'panelbas', 'uret'], ['@1:bir', 'panelbas', 'uret'], ['@1:bir', 'fare', 'defter'],
      ['@2:kapatıp', 'panelbas', 'konusma/kapat'], ['@2:yeniden', 'panelbas', 'npc/ayla'], ['@2:açıyorum', 'panelbas', 'yanit/0'], ['@2:usta', 'panelbas', 'uretsec/2'], ['@2!', 'panelbas', 'uret'], ['@2!', 'kutla', 'oyun'],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: G1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Demirci artık bedava kılıç vermiyor. Malzemeyi sen getiriyorsun.',
      "Tarif yazacağız, sekmelere ayıracağız. Ustaya özel tarif saklayacak, sahte demiri geri çevireceğiz. Sonunda masa Ayla'nın olacak.",
    ], perde: {gorsel: GIRIS(47, 'Orta', 'Üretim masası', [['Kendi tarifin', '@1:tarif'], ['Sekmeler', '@1:sekmelere'], ['Ustaya özel tarif', '@1:ustaya'], ['Sahte demiri geri çevirmek', '@1:sahte'], ["Ayla'nın tezgâhı", '@1:sonunda']])}},
    {ad: 'takas', kisim: 'anlat', bolum: 'İlk tarif', gosteri: true, adim: 1, kurulum: G1, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Tarif bir takastır. Şunları al, şunu ver.',
      'Üretim masası ise köyde duran bir blok değil, bir ekrandır. Sen açınca gelir.',
      'En kısa yolu bir komut. Paneldeki düğme de aynı komutu senin yerine gönderir.',
    ], perde: {gorsel: [
      KUTU(170, 270, 380, 'Demir külçe', 'sari', 4, [['@0:şunları', '2']], '@1-4', 'masa alır'), KUTU(630, 270, 380, 'Çubuk', 'sari', 8, [['@0:şunları+6', '1']], '@1-4', 'masa alır'), YAZI(1070, 260, 350, '=', 190, 'mavi', '@0:şunu', '@1-4'), KUTU(1370, 270, 380, 'Demir kılıç', 'yesil', '@0:şunu', [['@0:ver', '1']], '@1-4', 'masa verir'),
      PEN(100, 'Demirhane', '@1-2', '@2-4', {vur: ['@1:açınca']}), YAZI(960, 860, 250, 'Blok değil', 110, 'pembe', '@1:değil', '@2-4'), YAZI(960, 860, 520, 'ekran', 170, 'yesil', '@1:ekrandır', '@2-4', {alt: 'sen açınca gelir', altAn: '@1:açınca'}),
      YAZI(160, 1600, 230, '/mp crafting open @p demirci', 90, 'sari', '@2-2', null, {alt: 'sohbete yazılan komut', altAn: '@2:komut'}), YAZI(160, 1600, 620, '▶ Üretim masasını aç', 90, 'yesil', '@2:düğme', null, {alt: 'paneldeki düğme, aynı iş', altAn: '@2:aynı'}),
    ]}},
    {ad: 'canli1', gosteri: true, adim: 1, kurulum: P1, panel: 'crafting', duzen: 'oyun', on: 0.5, art: 1.6, c: [
      ["Tavuğumuz Pamuk'a bir ok tezgâhı kuruyorum. Ekle, adı okcu. Masanın başlığını da yazıyorum.", "Tavuğumuz Pamuk'a bir ok tezgâhı kuruyorum. Ekle, adı okçu. Masanın başlığını da yazıyorum.", 0.2],
      ['Bir tarif ekliyorum. Tüylü Ok.', null, 0.2],
      ['Malzemesi bir tüy ve bir çubuk. Sonucu dört ok.', null, 0.2],
      ['Masayı aç düğmesine basıyorum. Üret! Tüy gitti, dört ok geldi.', null, 0.3],
    ], i: [
      ['@0:ekle', 'panelbas', '+'], ['@0:adı', 'panelyaz', 'ad', 'okcu'], ['@0:masanın', 'panelbas', 'tamam'], ['@0:başlığını', 'panelyaz', 'alan/baslik', OT],
      ['@1:tarif', 'panelbas', 'tarif+'], ['@1:tüylü', 'panelyaz', BAS_, 'Tüylü Ok'],
      ['@2:malzemesi', 'panelbas', 'girdi+'], ['@2:tüy', 'panelsec', 'girdi/0/id', 'feather'], ['@2:ve', 'panelbas', 'girdi+'], ['@2:çubuk', 'panelsec', 'girdi/1/id', 'stick'], ['@2:sonucu', 'panelbas', 'cikti+'], ['@2:dört', 'panelsec', 'cikti/0/id', 'arrow'], ['@2:ok', 'panelyaz', 'cikti/0/n', '4', 1],
      ['@3:aç', 'panelbas', 'calistir'], ['@3:üret', 'panelbas', 'uret'], ['@3:tüy', 'panelbas', 'konusma/kapat'], ['@3:dört', 'fare', 'hotbar'], ['@3:dört', 'isaret', 'hotbar'], ['@3:geldi', 'kutla', 'oyun'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Demirci adında bir masa kur, içine Demir Kılıç tarifini yaz.',
      'İki demir külçe ve bir çubuk girsin, bir demir kılıç çıksın. Masayı açıp bir tane üret.',
    ], i: [['@0:demirci', 'fare', 'panel:+'], ['@0:demirci', 'isaret', 'panel:+'], ['@1:külçe', 'fare', 'gorev'], ['@1:masayı', 'fare', 'metin']]},
    // ---- 2: sekmeler ----
    {ad: 'sekme', kisim: 'anlat', bolum: 'Sekmeler', gosteri: true, adim: 2, kurulum: G2, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Tarifler çoğalınca liste uzar gider. Kategori, çekmeceye yapıştırdığın etikettir.',
      'Aynı kategoriyi yazanlar aynı sekmede toplanır. Sekmeyi sen çizmezsin, kendi çıkar.',
      'Harfler tıpatıp aynı olsun. Büyük harfle Zırh ayrı, küçük harfle zırh ayrı sekmedir.',
    ], perde: {gorsel: [
      KAGIT(560, 800, 'Demirci Tezgâhı', 4, [['Demir Kılıç', 6], ['Demir Miğfer', '@0:tarifler'], ['Demir Balta', '@0:çoğalınca'], ['Demir Göğüslük', '@0:liste'], ['Usta Kılıcı', '@0:uzar']], '@1-6'),
      KAGIT(130, 800, 'Silah', '@1-3', [['Demir Kılıç', '@1:aynı'], ['Demir Balta', '@1:aynı+6'], ['Usta Kılıcı', '@1:aynı+12']], '@2-4'), KAGIT(990, 800, 'Zırh', '@1:sekmede', [['Demir Miğfer', '@1:toplanır'], ['Demir Göğüslük', '@1:toplanır+6']], '@2-4'),
      YAZI(160, 1600, 60, 'Harfi harfine aynı mı?', 96, 'sari', '@2-2', '@2:büyük-2'), YAZI(160, 1600, 230, 'Zırh', 130, 'yesil', '@2:büyük', null, {alt: 'bir sekme', altAn: '@2:ayrı'}), YAZI(160, 1600, 480, 'zırh', 130, 'pembe', '@2:küçük', null, {alt: 'bambaşka bir sekme', altAn: '@2:ayrı#2'}),
    ]}},
    {ad: 'canli2', gosteri: true, adim: 2, kurulum: P2, panel: 'crafting/okcu', duzen: 'oyun', on: 0.5, art: 1.6, c: [
      ["Tüylü Ok'un kategorisine Oklar yazıyorum.", null, 0.2],
      ['Yeni bir tarif ekliyorum. Alttaki kutular hep seçili tarifindir, şimdi yenisi seçili.', null, 0.2],
      ['Adı Yay, kategorisi Yaylar. Üç çubuk girer, bir yay çıkar.', null, 0.2],
      ['Masayı açıyorum. İki sekme de kendi kendine geldi!', null, 0.3],
    ], i: [
      ['@0', 'fare', 'panel:tarif/0'], ['@0:kategorisine', 'panelyaz', KAT, 'Oklar'], ['@1:tarif', 'panelbas', 'tarif+'], ['@1:şimdi', 'fare', 'panel:tarif/1'], ['@1:şimdi', 'isaret', 'panel:tarif/1', '@2:adı'],
      ['@2:adı', 'panelyaz', BAS_, 'Yay'], ['@2:kategorisi', 'panelyaz', KAT, 'Yaylar'], ['@2:üç', 'panelbas', 'girdi+'], ['@2:çubuk', 'panelsec', 'girdi/0/id', 'stick'], ['@2:girer', 'panelyaz', 'girdi/0/n', '3', 1], ['@2:bir', 'panelbas', 'cikti+'], ['@2:yay#3', 'panelsec', 'cikti/0/id', 'bow'],
      ['@3:masayı', 'panelbas', 'calistir'], ['@3:sekme', 'panelbas', 'masasekme/Oklar'], ['@3:kendi', 'panelbas', 'masasekme/Yaylar'], ['@3:geldi', 'kutla', 'oyun'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Kılıcın kategorisi Silah olsun.',
      'Beş demir külçeden bir Demir Miğfer çıkaran ikinci bir tarif ekle, kategorisi Zırh. Masayı açıp miğferi üret.',
    ], i: [['@0:kategorisi', 'fare', 'panel:' + KAT], ['@0:kategorisi', 'isaret', 'panel:' + KAT], ['@1:ikinci', 'fare', 'panel:tarif+'], ['@1:masayı', 'fare', 'gorev']]},
    // ---- 3: tetikleyici ve koşul ----
    {ad: 'kapi', kisim: 'anlat', bolum: 'Ustaya özel tarif', gosteri: true, adim: 3, kurulum: G3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Tarifin altında iki kapı var. İlki üretim tetikleyicisi. Her üretimde çalışır, ses çalar, sayı artırır.',
      'İkincisi görünür koşulu. Tutmuyorsa tarif listede hiç yoktur.',
      'İkisi birleşince ustalık olur. Her kılıçta bir artar, ikide usta tarifi açılır.',
      'Bir tuzak var. Masa koşula yalnız açılırken bakar. Yeni tarif için kapatıp yeniden açarsın.',
      'Hedefi de özne yap. Genel kalırsa biri döver, bütün köy usta olur.',
    ], perde: {gorsel: [
      PEN(100, 'Demirhane', 4, '@1-4', {vur: ['@0:her', '@0:ses', '@0:artırır'], parcacik: [['@0:her', 'crit', 0.5, 65.4, 5.4, 16, 0.4, 0.4], ['@0:artırır', 'crit', 0.5, 65.4, 5.4, 16, 0.4, 0.4]]}),
      {t: 'maddeler', x: 960, y: 130, w: 860, baslik: 'Her üretimde', simge: 'onay', r: 'mor', punto: 76, an: '@0:ilki', son: '@1-4', maddeler: [['Ses çalar', '@0:ses'], ['Sayı artar', '@0:sayı']]},
      KAGIT(130, 800, 'Çırağın listesi', '@1-2', [['Demir Kılıç', '@1'], ['Demir Miğfer', '@1+6']], '@2-4'), KAGIT(990, 800, 'Ustanın listesi', '@1:tutmuyorsa', [['Demir Kılıç', '@1:tutmuyorsa+4'], ['Demir Miğfer', '@1:tutmuyorsa+8'], ['Usta Kılıcı', '@1:hiç']], '@2-4'),
      KUTU(290, 270, 380, 'ustalık', 'yesil', '@2-2', [['@2:ikisi', '0'], ['@2:kılıçta', '1'], ['@2:ikide', '2']], '@3-4', 'her kılıçta bir artar'), YAZI(960, 860, 330, 'Usta Kılıcı', 140, 'sari', '@2:usta#2', '@3-4', {alt: 'ikide görünür', altAn: '@2:açılır'}),
      KUTU(290, 270, 380, 'masa', 'turuncu', '@3-2', [['@3:bir', 'açık'], ['@3:kapatıp', 'kapalı'], ['@3:yeniden', 'açık']], '@4-4', 'koşula açılırken bakar'), YAZI(960, 860, 330, 'Kapat, yeniden aç', 100, 'sari', '@3:kapatıp', '@4-4', {alt: 'yeni tarif o zaman gelir', altAn: '@3:açarsın'}),
      KUTU(290, 270, 380, 'Özne', 'yesil', '@4-2', [['@4:özne', 'yalnız sen']], null, 'senin defterin'), KUTU(1240, 270, 380, 'Genel', 'pembe', '@4:genel-4', [['@4:genel', 'herkes']], null, 'bütün köyün defteri'),
    ]}},
    {ad: 'canli3', gosteri: true, adim: 3, kurulum: P3, panel: 'crafting/okcu', duzen: 'oyun', on: 0.5, art: 2.4, c: [
      ["Tüylü Ok'un üretim tetikleyicisini açıp bir ses ekliyorum. Bu bir çıngırak, hedefi özne.", null, 0.2],
      ['Bir de durum bloğu. İşlem ekle, anahtar nisan, değer bir, hedef yine özne.', 'Bir de durum bloğu. İşlem ekle, anahtar nişan, değer bir, hedef yine özne.', 0.2],
      ["Usta Yayı'nın görünür koşuluna aynı anahtarı yazıyorum. Büyük eşit bir, özne.", null, 0.2],
      ['Masada Usta Yayı yok. Bir ok üretiyorum, defterime nişan düştü.', null, 0.3],
      ['Liste hâlâ aynı. Kapatıp yeniden açıyorum. İşte Usta Yayı!', null, 0.3],
    ], i: [
      ['@0-10', 'panelbas', 'tarif/0'], ['@0:üretim', 'panelbas', 'alan/tetik'], ['@0:bir', 'panelbas', 'blok+'], ['@0:ses', 'panelbas', 'tur/sound'], ['@0:çıngırak', 'panelsec', 'alan/ses', 'block.note.pling'], ['@0:özne', 'panelsec', 'alan/hedef', 'subject'],
      ['@1:durum', 'panelbas', 'blok+'], ['@1:bloğu', 'panelbas', 'tur/state'], ['@1:işlem', 'panelsec', 'alan/mod', 'ekle'], ['@1:anahtar', 'panelyaz', 'alan/anahtar', 'nisan'], ['@1:değer', 'panelyaz', 'alan/deger', '1', 1], ['@1:hedef', 'panelsec', 'alan/hedef', 'subject'], ['@1!', 'panelbas', 'bitti'],
      ['@2:usta', 'panelbas', 'tarif/1'], ['@2:görünür', 'panelbas', 'alan/gorunur'], ['@2:koşuluna', 'panelbas', 'blok+'], ['@2:aynı', 'panelbas', 'tur/state'], ['@2:yazıyorum', 'panelyaz', 'alan/id', 'nisan'], ['@2:büyük', 'panelsec', 'alan/kiyas', '>='], ['@2:bir', 'panelyaz', 'alan/deger', '1', 1], ['@2!', 'panelsec', 'alan/hedef', 'subject'], ['@2!', 'panelbas', 'bitti'],
      ['@3-14', 'panelbas', 'calistir'], ['@3:üretiyorum', 'panelbas', 'uret'], ['@3:defterime', 'fare', 'defter'], ['@3:defterime', 'isaret', 'defter', '@4:kapatıp'],
      ['@4:kapatıp', 'panelbas', 'konusma/kapat'], ['@4:yeniden', 'sohbetyaz', '/mp crafting open @p okcu'], ['@4:işte', 'panelbas', 'uretsec/1'], ['@4!', 'kutla', 'oyun'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende, bu biraz uzun. Demir Kılıç üretilince bir ses çalsın, ustalık bir artsın.',
      'Usta Kılıcı yalnız ustalığı iki ve üstü olana görünsün. Takılırsan ipucu düğmesi sıradaki işi söyler.',
    ], i: [['@0:demir', 'fare', 'panel:tarif/0'], ['@0:ses', 'fare', 'gorev'], ['@1:usta', 'fare', 'panel:tarif/2'], ['@1:usta', 'isaret', 'panel:tarif/2']]},
    // ---- 4: NBT ----
    {ad: 'etiket', kisim: 'anlat', bolum: 'Sahte malzeme', gosteri: true, adim: 4, kurulum: G4, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Bir hazineden Yıldız Demiri çıkıyor. Örste adı değişmiş bir demir külçe.',
      ['Eşyanın adı, üstündeki görünmez bir etikette yazar. Ona NBT denir.', 'Eşyanın adı, üstündeki görünmez bir etikette yazar. Ona en be te denir.'],
      ["NBT'yi yoksay işaretliyken masa etikete bakmaz. Külçe mi, külçe. Sıradan demir de geçer.", "En be teyi yoksay işaretliyken masa etikete bakmaz. Külçe mi, külçe. Sıradan demir de geçer."],
      'İşareti kaldırınca etiketi okur. Adı da rengi de tıpatıp tutmalı.',
      'Yeni tarifte kutu işaretli gelir, her tarifin kutusu da ayrıdır.',
    ], perde: {gorsel: [
      KUTU(290, 270, 380, 'Demir külçe', 'turuncu', 4, [[8, 'adsız']], '@2-4', 'sıradan'), KUTU(1240, 270, 380, 'Demir külçe', 'mavi', '@0:yıldız', [['@0:adı', 'Yıldız Demiri']], '@2-4', 'aynı tür, başka etiket'), {t: 'etiket', x: 1430, y: 210, yer: 'ust', uzak: 40, punto: 56, yazi: 'NBT', r: 'sari', an: '@1:etikette', son: '@2-4'},
      {t: 'tepki', x: 360, y: 220, w: 1200, h: 400, kim: 'oyuncu', ad: 'Sıradan demir', yazi: 'Külçe mi? Külçe. Geç.', an: '@2:sıradan', durum: 'dogru', gir: '@2-2', goster: '@2-2', gizle: '@3-4'}, {t: 'tepki', x: 360, y: 645, w: 1200, h: 400, kim: 'oyuncu', ad: 'Yıldız Demiri', yazi: 'Külçe. Geç.', an: '@2:külçe#2', durum: 'dogru', gir: '@2+4', goster: '@2-2', gizle: '@3-4'},
      YAZI(130, 1660, 70, "NBT'yi yoksay: işaretli", 84, 'sari', '@2:işaretliyken', '@3-4'), YAZI(130, 1660, 70, "NBT'yi yoksay: boş", 84, 'yesil', '@3:işareti', '@4-4'),
      {t: 'tepki', x: 360, y: 220, w: 1200, h: 400, kim: 'oyuncu', ad: 'Sıradan demir', yazi: 'Etiketi farklı. Olmaz.', an: '@3:okur', durum: 'yanlis', gir: '@3-2', goster: '@3-2', gizle: '@4-4'}, {t: 'tepki', x: 360, y: 645, w: 1200, h: 400, kim: 'oyuncu', ad: 'Yıldız Demiri', yazi: 'Tıpatıp aynı. Geç!', an: '@3:tıpatıp', durum: 'dogru', gir: '@3+4', goster: '@3-2', gizle: '@4-4'},
      {t: 'maddeler', x: 260, y: 170, w: 1400, baslik: "NBT'yi yoksay", simge: 'numara', r: 'sari', punto: 76, an: '@4-2', maddeler: [['Yeni tarifte işaretli gelir', '@4:yeni'], ['Her tarifin kutusu ayrıdır', '@4:her']]},
    ]}},
    {ad: 'canli4', gosteri: true, adim: 4, kurulum: P4, panel: 'crafting/okcu', duzen: 'oyun', on: 0.5, art: 1.6, c: [
      ["Alev Oku, adı kırmızı yazılı Anka Tüyü istiyor. Üretiyorum. Eyvah, sıradan tüyle de oldu!", null, 0.2],
      ["Paneli açıp tarifi seçiyorum. NBT'yi yoksay işaretini kaldırıyorum.", 'Paneli açıp tarifi seçiyorum. En be teyi yoksay işaretini kaldırıyorum.', 0.5],
      ['Bir daha. Bu kez gerçek Anka Tüyü gitti. Sıradan tüy duruyor ama düğme söndü.', null, 0.7],
    ], i: [
      ['@0:anka', 'panelbas', 'calistir'], ['@0:üretiyorum', 'panelbas', 'uretsec/1'], ['@0:üretiyorum', 'panelbas', 'uret'], ['@0:eyvah', 'panelbas', 'konusma/kapat'], ['@0:sıradan', 'fare', 'hotbar'], ['@0:sıradan', 'isaret', 'hotbar', '@1-2'],
      ['@1:paneli', 'panelac', 'crafting/okcu'], ['@1:seçiyorum', 'panelbas', 'tarif/1'], ['@1:işaretini', 'panelbas', 'alan/yoksay'], ['@1:kaldırıyorum', 'etiket', 'panel:kayit/okcu', 'Alev Oku: işaret kalktı', 'sari', '@2-2'], ['@2-2', 'panelbas', 'calistir'],
      ['@2:bir', 'panelbas', 'uretsec/1'], ['@2:gerçek', 'panelbas', 'uret'], ['@2:düğme', 'fare', 'panel:uret'], ['@2:söndü', 'etiket', 'panel:uret', 'Anka Tüyü kalmadı', 'sari'],
    ]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Yıldız Kılıcı yalnız Yıldız Demiri ile yapılabilsin.',
      'Demir Kılıç ise her demir külçeyi kabul etmeye devam etsin.',
    ], i: [['@0:yıldız', 'fare', 'panel:tarif/2'], ['@0:yıldız', 'isaret', 'panel:tarif/2'], ['@1:demir', 'fare', 'panel:tarif/0']]},
    // ---- 5: diyalogdan açılan masa ----
    {ad: 'dugum', kisim: 'anlat', bolum: "Tezgâh Ayla'da", gosteri: true, adim: 5, kurulum: G5, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Oyuncular komut yazamaz. Masayı onlara Ayla açsın.',
      'Diyaloglarda bir üretim masası düğümü var. Onu yanıtın altına bağlarsın.',
      'Sözün altına bağlarsan, daha kimse sormadan masa açılır.',
    ], perde: {gorsel: [
      PEN(100, 'Demirhane', 4, '@1-4', {vur: ['@0:ayla']}), YAZI(960, 860, 330, 'Komut yok', 120, 'pembe', '@0:yazamaz', '@1-4', {alt: "Ayla'ya sormak var", altAn: '@0:ayla'}),
      DUG(960, 0, 'Hoş geldin. Ocak sıcak.', 'mavi', '@1-2'), DUG(600, 1, 'Tezgâhı kullanabilir miyim?', 'yesil', '@1-2', '@2-2'), DUG(1360, 1, 'Sonra gelirim.', 'yesil', '@1-2', '@2-2'), DUG(600, 2, 'Üretim masası', 'sari', '@1:yanıtın', '@2-2'),
      DUG(960, 1, 'Üretim masası', 'pembe', '@2:sözün'), YAZI(560, 800, 640, 'Kimse sormadı!', 90, 'pembe', '@2:sormadan'),
    ]}},
    {ad: 'canli5', gosteri: true, adim: 5, kurulum: P5, panel: 'dialogues/pamuk', duzen: 'oyun', on: 0.5, art: 1.6, c: [
      ["Pamuk'la konuşmada, ok yapabilir miyim yanıtını seçiyorum. Düğüm ekle, üretim masası, listeden okcu.", "Pamuk'la konuşmada, ok yapabilir miyim yanıtını seçiyorum. Düğüm ekle, üretim masası, listeden okçu.", 0.2],
      ['Yanıtın altındaki yuvarlak, sonra yeni kutu. Bağlandı.', null, 0.2],
      ["Kapatıp Pamuk'a soruyorum. Tezgâh açıldı! Komut yok, yalnız konuşma.", null, 0.3],
    ], i: [
      ['@0:yanıtını', 'panelbas', 'dugum/2'], ['@0:düğüm', 'panelbas', 'dugum+'], ['@0:üretim', 'panelbas', 'dugumtur/masa'], ['@0:listeden', 'panelsec', 'alan/masa', 'okcu'], ['@1:yuvarlak', 'panelbas', 'cikis/2'], ['@1:yeni', 'panelbas', 'dugum/4'],
      ['@2:kapatıp', 'panelkapat'], ['@2:kapatıp', 'kamera', TAVUK, 0.8, GOZ], ['@2:pamuk', 'panelbas', 'npc/pamuk'], ['@2:soruyorum', 'panelbas', 'yanit/0'], ['@2:tezgâh', 'panelbas', 'uret'], ['@2:komut', 'kutla', 'oyun'],
    ]},
    {ad: 'sira5', gorev: 5, duzen: 'oyun', c: [
      'Sıra sende. Tezgâhı kullanabilir miyim yanıtından sonra demirci masası açılsın.',
      'Sonra Ayla ile konuş ve bir şey üret.',
    ], i: [['@0:tezgâhı', 'fare', 'gorev'], ...G('@0:demirci', 'dugum+'), ['@1:ayla', 'fare', 'panel:npc/ayla']]},
    {ad: 'sira6', bolum: 'Hangi yol', gorev: 6, duzen: 'soru', c: [
      'Şimdi hızlı bir oyun. Masanın üç kapısı var, dört isteği en uygun olana taşı.',
    ], i: [['@0:üç', 'fare', 'kutu-0'], ['@0:dört', 'fare', 'parca-0'], ['@0:taşı', 'fare', 'kutu-0']]},
    // ---- 7: zor hali ----
    {ad: 'uchal', kisim: 'anlat', bolum: 'Zor hali: koruyucunun kalkanı', gosteri: true, adim: 7, kurulum: G7, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Son iş bir ödül. Kalkanın tarifini yalnız koruyucu görevini bitiren görecek.',
      'Bir görev üç halden birindedir. Yok, mevcut, tamamlandı.',
      'Mevcut, şu an elinde demek. Teslim edince elinden çıkar. Senin aradığın, tamamlandı.',
    ], perde: {gorsel: [
      KAGIT(130, 800, 'Zırh sekmesi', 4, [['Demir Miğfer', 6], ['Koruyucu Kalkanı', '@0:bitiren']], '@1-4'), YAZI(990, 800, 330, 'Görevi bitirene', 100, 'sari', '@0:yalnız', '@1-4', {alt: 'ötekiler görmez', altAn: '@0:görecek'}),
      YAZI(260, 1400, 40, 'Bir görevin üç hali', 76, 'sari', '@1-2'), YAZI(260, 1400, 200, 'Yok', 96, 'mavi', '@1:yok', null, {alt: 'hiç almadı', altAn: '@1:yok+8'}), YAZI(260, 1400, 430, 'Mevcut', 96, 'turuncu', '@1:mevcut', null, {alt: 'şu an elinde', altAn: '@2:elinde'}), YAZI(260, 1400, 660, 'Tamamlandı', 96, 'yesil', '@1:tamamlandı', null, {alt: 'bitirdi, aradığın bu', altAn: '@2:aradığın'}),
    ]}},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Kalkanın görünür koşulunu kur, masaya bak, kalkan listede yok.',
      'Sonra görevdeki iki komutu sırayla yaz, masayı yeniden aç ve kalkanı üret.',
    ], i: [['@0:kalkanın', 'fare', 'panel:tarif/2'], ['@0:kalkanın', 'isaret', 'panel:tarif/2'], ['@1:komutu', 'fare', 'metin'], ['@1:masayı', 'fare', 'gorev']]},
    {ad: 'sira8', bolum: 'Kendi oyununda', gorev: 8, duzen: 'soru', c: [
      'Şimdi kendi dünyanda, beş madde var. Tutanı işaretle. Oyunun yanında değilse geç, sonra dönersin.',
    ], i: [['@0:beş', 'fare', 'madde-0'], ['@0:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kurulum: G7, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Toparlayalım. Tarif bir takastır, kategorisi sekme olur.',
      'Tetikleyici her üretimde çalışır.',
      'Görünür koşuluna masa açılırken bakılır.',
      ["NBT'yi yoksay işaretliyse sahte de geçer.", 'En be teyi yoksay işaretliyse sahte de geçer.'],
      'Oyuncular masaya bir karakterle konuşarak gelir.',
    ], perde: {gorsel: OZET([['Kategori, sekme olur.', '@0:kategorisi'], ['Tetikleyici her üretimde çalışır.', '@1'], ['Koşula açılırken bakılır.', '@2'], ['İşaretliyse sahte de geçer.', '@3'], ['Masa, yanıtın altında açılır.', '@4']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Köyün bir tezgâhı, tezgâhın da bir ustası var. Eline sağlık! Sırada bir iksir içip kurda dönüşmek var.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [
        {ad: 'k1-ekle', bitti: {kod: '"demirci":\\{'}}, {ad: 'k1-tarif', bitti: {kod: '"tarif":\\[\\{'}}, {ad: 'k1-ad', bitti: {kod: '"tarif":\\[\\{"baslik":"[^"]'}}, {ad: 'k1-kulce', bitti: {kod: GIR + '"iron_ingot"'}}, {ad: 'k1-iki', bitti: {kod: GIR + '"iron_ingot","n":2'}},
        {ad: 'k1-cubuk', bitti: {kod: GIR + '"stick"'}}, {ad: 'k1-sonuc', bitti: {kod: '"cikti":\\[\\{"id":"iron_sword"'}}, {ad: 'k-ac', bitti: {panel: 'uret'}}, {ad: 'k-uret', bitti: {yapti: '^uretildi:demirci'}},
      ],
      durum: [
        {neden: 'demirci adında bir üretim masası yok', kod: '"crafting":\\{"', ad: 's1-ad'}, {neden: 'demirci adında bir üretim masası yok', ad: 's1-yok'}, {neden: 'Masada tarif yok', ad: 's1-tarifsiz'}, {neden: 'Tarifin başlığı boş', ad: 's1-baslik'},
        {neden: 'tarif üretmiyor', kod: GIR + '"iron_sword"', ad: 's1-ters'}, {neden: 'tarif üretmiyor', kod: GIR + '("iron_ingot","n":(?![12]\\b)|"stick","n":(?!1\\b))', ad: 's1-fazla'}, {neden: 'tarif üretmiyor', ad: 's1-malzeme'},
        {neden: 'demir kılıç var, 1 olmalı', kod: '"cikti":\\[\\]', ad: 's1-sonucsuz'}, {neden: ' 0 demir kılıç var, 1 olmalı', ad: 's1-sonuc'}, {neden: 'demir kılıç var, 1 olmalı', ad: 's1-cok'},
        {neden: 'külçe gitti, 2 olmalı', ad: 's1-kulce'}, {neden: 'çubuk gitti, 1 olmalı', ad: 's1-cubuksuz'}, {neden: 'Üret düğmesine bas', ad: 's1-uret', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false,
      kilavuz: [
        {ad: 'k2-silah', bitti: {kod: '"kategori":"Silah"'}}, {ad: 'k2-tarif', bitti: {kod: IKINCI}}, {ad: 'k2-ad', bitti: {kod: '\\},\\{"baslik":"[^"]'}}, {ad: 'k2-zirh', bitti: {kod: '"kategori":"Zırh"'}}, {ad: 'k2-malzeme', bitti: {kod: '\\},\\{"baslik":"[^"]*"' + IC + GIR + '"iron_ingot"'}},
        {ad: 'k2-sayi', bitti: {kod: GIR + '"iron_ingot","n":5'}}, {ad: 'k2-cikti', bitti: {kod: '"iron_helmet"'}}, {ad: 'k-ac', bitti: {panel: 'uret'}}, {ad: 'k2-uret', bitti: {yapti: '^uretildi:demirci'}},
      ],
      durum: [
        {neden: 'Masada tek tarif var', kod: '"iron_sword"', ad: 's2-tek'}, {neden: 'Masada tek tarif var', ad: 's2-ustune'}, {neden: 'Silah kategorisinde tarif yok\\. Yazılan kategoriler: s[iıİ]lah(?! sek)', ad: 's2-silahharf'}, {neden: 'Silah kategorisinde tarif yok', ad: 's2-silahbos'},
        {neden: 'Zırh kategorisinde tarif yok\\. Yazılan kategoriler: [^,]*, z[ıi]rh(?! kat)', ad: 's2-zirhharf'}, {neden: 'Zırh kategorisinde tarif yok', ad: 's2-zirhbos'}, {neden: 'miğfer üretilemedi', ad: 's2-malzeme'}, {neden: 'Sonuç demir miğfer değil', kod: '"cikti":\\[\\]', ad: 's2-sonucsuz'}, {neden: 'Sonuç demir miğfer değil', ad: 's2-sonuc'},
        {neden: 'külçe gitti, 5 olmalı', ad: 's2-sayi'}, {neden: 'Silah sekmesindeki tarif kılıç vermiyor', ad: 's2-kilic'}, {neden: 'miğferi üret', ad: 's2-uret', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false,
      kilavuz: [
        {ad: 'k3-ses', bitti: {kod: TKIL + '"tetik":.*"tur":"sound"'}}, {ad: 'k3-seshangi', bitti: {kod: '"tur":"sound"[^}]*"ses":"[^"]'}}, {ad: 'k3-durum', bitti: {kod: '"tur":"state","siklik"'}}, {ad: 'k3-ekle', bitti: {kod: '"siklik":1,[^}]*"mod":"ekle"'}}, {ad: 'k3-anahtar', bitti: {kod: '"anahtar":"ustalik"'}},
        {ad: 'k3-deger', bitti: {kod: '"siklik":1,"anahtar"[^}]*"deger":"?1"?[,}]'}}, {ad: 'k3-hedef', bitti: {kod: '"siklik":1,"anahtar"[^}]*"hedef":"(subject|player)"'}},
        {ad: 'k3-kosul', bitti: [{kod: TUSTA + '"bloklar":\\[\\{'}, IFADE]}, {ad: 'k3-id', bitti: [{kod: '"degil"[^}]*"id":"ustalik"'}, IFADE]}, {ad: 'k3-kiyas', bitti: [{kod: '"kiyas":">=","deger":"?2"?[,}]'}, {kod: '"kiyas":">","deger":"?1"?[,}]'}, IFADE]}, {ad: 'k3-khedef', bitti: [{kod: '"degil"[^}]*"hedef":"(subject|player)"'}, IFADE]}, {ad: 'k-kapat', bitti: {acik: false}},
      ],
      durum: [
        {neden: 'Demir Kılıç tarifi görünmüyor', ad: 's3-yerkosul'}, {neden: 'sunucunun defterine yazıldı', ad: 's3-genel'}, {neden: 'Bir kılıçtan sonra', kod: TKIL + '"tetik":\\[\\].*"tetik":\\[\\{', ad: 's3-yertetik'}, {neden: 'Ses olayı yok', kod: '"tur":"sound"', ad: 's3-sessiz'},
        {neden: 'Bir kılıçtan sonra', kod: TKIL + '"tetik":\\[[^\\]]*"tur":"state"[^}]*"anahtar":"(?!ustalik")', ad: 's3-anahtar'}, {neden: 'Bir kılıçtan sonra', kod: TKIL + '"tetik":\\[[^\\]]*"tur":"state"', ad: 's3-sayi'}, {neden: 'Bir kılıçtan sonra', kod: TKIL + '"tetik":\\[\\{', ad: 's3-sayisiz', iyi: true}, {neden: 'Bir kılıçtan sonra', ad: 's3-bos'},
        {neden: 'İki kılıçtan sonra', ad: 's3-ayarla'}, {neden: 'Ses olayı yok', ad: 's3-sesyok'}, {neden: 'Ustalığı 1 olan', kod: TUSTA + '"bloklar":\\[\\]', ad: 's3-kosulsuz', iyi: true}, {neden: 'Ustalığı [12] olan', kod: '"tur":"state","degil"[^}]*"id":"(?!ustalik")', ad: 's3-kosulad'}, {neden: 'Ustalığı 1 olan', ad: 's3-erken'},
        {neden: 'Ustalığı 2 olan', kod: '"tur":"state","degil"[^}]*"hedef":"global"', ad: 's3-kosulgenel'}, {neden: 'Ustalığı 2 olan', ad: 's3-gec'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false,
      kilavuz: [{ad: 'k4-isaret', bitti: {kod: TYIL + '"yoksay":false'}}, {ad: 'k4-geri', bitti: {kod: TKIL + '"yoksay":true'}}, {ad: 'k-kapat', bitti: {acik: false}}],
      durum: [
        {neden: 'Yıldız Kılıcı tarifi yok', ad: 's4-yok'}, {neden: 'Yıldız Demiri ile üretilemedi', ad: 's4-ad'}, {neden: 'Sıradan demir külçeyle[^]*Demir Kılıç artık', ad: 's4-yanliskutu'}, {neden: 'Sıradan demir külçeyle', kod: T('Demir Miğfer') + '"yoksay":false', ad: 's4-migfer'},
        {neden: 'Sıradan demir külçeyle', ad: 's4-isaret'}, {neden: 'Demir Kılıç artık', ad: 's4-ikisi'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false,
      kilavuz: [
        {ad: 'k5-dugum', bitti: {kod: '"tur":"masa"'}}, {ad: 'k5-sec', bitti: {kod: '"masa":"demirci"'}}, {ad: 'k5-bag', bitti: {kod: '"no":(\\d+),"tur":"masa".*' + BAG + '\\[2,\\1\\]'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k5-konus', bitti: [{panel: 'yanit/0'}, {panel: 'uret'}]}, {ad: 'k5-sor', bitti: {panel: 'uret'}}, {ad: 'k-uret', bitti: {yapti: '^uretildi:demirci'}},
      ],
      durum: [
        {neden: 'soru sorulmadan açılıyor', kod: BAG + '\\[1,(?![23]\\])', ad: 's5-soz'}, {neden: 'soru sorulmadan açılıyor', ad: 's5-giris'}, {neden: 'yanıta bağlı değil', kod: '"tur":"masa"[^}]*"masa":""', ad: 's5-secilmedi'}, {neden: 'yanıta bağlı değil', kod: BAG + '\\[3,\\d+\\]', ad: 's5-obur'}, {neden: 'yanıta bağlı değil', kod: BAG + '\\[[4-9],2\\]', ad: 's5-ters'}, {neden: 'yanıta bağlı değil', ad: 's5-bagsiz'},
        {neden: 'Yanıttan sonra masa açılmadı', kod: '"tur":"(tetik|komut|gorev)"', ad: 's5-tur'}, {neden: 'Yanıttan sonra masa açılmadı', ad: 's5-yok'}, {neden: 'kılıç üretilemedi|Kılıç gelmedi', ad: 's5-tarif'}, {neden: 'soruyu seç, bir şey üret', ad: 's5-konus', iyi: true},
      ],
    },
    6: {dogru: ['s6-dogru'], ipucu: ['s6-ipucu'], tasi: {0: 's6-demirci', 1: 's6-ors', 2: 's6-panel', 3: 's6-tuccar'}},
    7: {
      dogru: ['s7-dogru'], goster: 's7-goster', baska: false,
      kilavuz: [
        {ad: 'k7-kosul', bitti: [{kod: TKAL + '"bloklar":\\[\\{'}, IFADE]}, {ad: 'k7-id', bitti: [{kod: '"degil"[^}]*"id":"(quests\\.)?koruyucu"'}, IFADE]}, {ad: 'k7-durum', bitti: [{kod: '"durum":"completed"'}, {kod: '"degil"[^}]*"kiyas"'}, IFADE]}, {ad: 'k7-hedef', bitti: [{kod: '"degil"[^}]*"hedef":"(subject|player)"'}, IFADE]}, {ad: 'k-kapat', bitti: {acik: false}},
        {ad: 'k7-kabul', bitti: {yapti: '^komut:/?mp quest accept .*koruyucu'}}, {ad: 'k7-bitir', bitti: {yapti: '^komut:/?mp quest complete .*koruyucu'}}, {ad: 'k7-ac', bitti: {panel: 'uretsec/2'}}, {ad: 'k7-uret', bitti: {yapti: '^uretildi:demirci:.*Koruyucu'}},
      ],
      durum: [
        {neden: 'Görevi hiç almamış', kod: TKAL + '"bloklar":\\[\\{[^}]*"degil":true', ad: 's7-degil'}, {neden: 'Görevi hiç almamış', kod: TKAL + '"bloklar":\\[\\{[^}]*"durum":"absent"', ad: 's7-almamis'}, {neden: 'Görevi hiç almamış', kod: TKAL + '"bloklar":\\[\\{', ad: 's7-acik'}, {neden: 'Görevi hiç almamış', kod: '"bloklar":\\[\\{', ad: 's7-yer'}, {neden: 'Görevi hiç almamış', ad: 's7-kosulsuz'},
        {neden: 'Görevi süren', ad: 's7-mevcut'}, {neden: 'Görevi bitiren', kod: '"tur":"quest","degil"[^}]*"id":""', ad: 's7-secilmedi'}, {neden: 'Görevi bitiren', kod: '"tur":"state","degil"[^}]*"id":"(?!quests\\.koruyucu")', ad: 's7-onek'}, {neden: 'Görevi bitiren', ad: 's7-gorunmez'},
        {neden: 'görünüyor ama üretmiyor', ad: 's7-malzeme'}, {neden: 'Görevi komutla bitir', ad: 's7-dene', iyi: true},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    // Ortak adımlar
    'k-kapat': {c: ['Panel tarafı tamam. Kapat düğmesine bas, kendisi kaydolur.'], i: G('@0:kapat', 'kapat')},
    'k-ac': {c: ['Tarif hazır. Üretim masasını aç düğmesine bas, panel kapanır ve masa gelir.'], i: [...F('@0:tarif', 'panelAc'), ...G('@0:aç', 'calistir')]},
    'k-uret': {c: ['Masa açık. Demir Kılıç seçiliyken üret düğmesine bas.'], i: [...F('@0:demir', 'uretsec/0'), ...G('@0:üret', 'uret')]},
    // 1: ilk tarif
    's1-dogru': {c: ['Külçeler gitti, kılıç geldi. Kendi masan çalışıyor!'], i: [['@0', 'kutla', 'oyun']]},
    'k1-ekle': {c: ['Üretim masaları bölümünde ekle düğmesine bas. Adı demirci olsun, küçük harfle.'], i: [...F('@0:üretim', 'panelAc'), ...G('@0:ekle', '+')]},
    'k1-tarif': {c: ['Masa kuruldu ama boş. Üretim tarifi ekle düğmesine bas.'], i: [...F('@0:masa', 'panelAc'), ...G('@0:üretim', 'tarif+')]},
    'k1-ad': {c: ['Yeni tarif geldi. Tarifin başlığına Demir Kılıç yaz.'], i: [...F('@0:yeni', 'tarif/0'), ...G('@0:başlığına', BAS_)]},
    'k1-kulce': {c: ['Sıra malzemede. Malzeme ekle düğmesine bas, demir külçeyi seç.'], i: [...G('@0:ekle', 'girdi+'), ...F('@0:külçeyi', 'girdi/0/id')]},
    'k1-iki': {c: ['Demir külçe seçili. Yanındaki sayıyı iki yap.'], i: G('@0:sayıyı', 'girdi/0/n')},
    'k1-cubuk': {c: ['Külçeler tamam. İkinci malzeme bir çubuk.'], i: [...G('@0:ikinci', 'girdi+'), ...F('@0:çubuk', 'girdi/1/id')]},
    'k1-sonuc': {c: ['Alınacaklar tamam, verilecek boş. Sonuç ekle düğmesine bas, demir kılıcı seç.'], i: [...G('@0:sonuç', 'cikti+'), ...F('@0:kılıcı', 'cikti/0/id')]},
    's1-ad': {c: ['Masan var ama adı farklı. Komut onu demirci diye arıyor, adlandır düğmesiyle düzelt.'], i: F('@0:adlandır', 'panelAc', 'adlandir')},
    's1-yok': {c: ['Demirci adında bir masa daha yok. Paneli açıp ekle düğmesine bas.'], i: [...F('@0:paneli', 'panelAc'), ...F('@0:ekle', '+')]},
    's1-tarifsiz': {c: ['Masa kuruldu, üstü boş. İçine bir üretim tarifi ekle.'], i: F('@0:üretim', 'panelAc', 'tarif+')},
    's1-baslik': {c: ['Tarifin adı yok, oyuncu listede boş bir satır görür. Başlığına Demir Kılıç yaz.'], i: F('@0:başlığına', 'panelAc', BAS_)},
    's1-ters': {c: ['Tarif senden kılıç istiyor, ters durmuş. Kılıcı malzemelerden kaldır, sonuca koy.'], i: [...F('@0:malzemelerden', 'panelAc', 'girdi/0/id'), ...F('@0:sonuca', 'cikti+')]},
    's1-fazla': {c: ['Tarif senden fazlasını istiyor, düğme bu yüzden sönük. İki külçe ve bir çubuk yeter.'], i: F('@0:iki', 'panelAc', 'girdi/0/n')},
    's1-malzeme': {c: ['Malzeme listesinde başka bir eşya var. Orada yalnız demir külçe ve çubuk olsun.'], i: F('@0:orada', 'panelAc', 'girdi/0/id')},
    's1-sonucsuz': {c: ['Bu tarif alıyor ama hiçbir şey vermiyor! Sonuca bir demir kılıç ekle.'], i: F('@0:sonuca', 'panelAc', 'cikti+')},
    's1-sonuc': {c: ['Tarif çalışıyor ama verdiği şey demir kılıç değil. Sonuçtaki eşyayı değiştir.'], i: F('@0:sonuçtaki', 'panelAc', 'cikti/0/id')},
    's1-cok': {c: ['Demirci cömertmiş, birden fazla kılıç çıktı. Sonucun sayısını bir yap.'], i: F('@0:sayısını', 'panelAc', 'cikti/0/n')},
    's1-kulce': {c: ['Kılıç çıkıyor ama harcanan külçe iki değil. Demir külçenin sayısını iki yap.'], i: F('@0:sayısını', 'panelAc', 'girdi/0/n')},
    's1-cubuksuz': {c: ['Külçeler tamam, kılıcın sapı yok. Malzemelere bir çubuk ekle.'], i: F('@0:malzemelere', 'panelAc', 'girdi+')},
    's1-uret': {c: ['Tarif tam istendiği gibi! Masayı aç ve üret düğmesine bas.'], i: [...F('@0:masayı', 'panelAc', 'calistir'), ...F('@0:üret', 'uret')]},
    's1-goster': {gosteri: true, duzen: 'oyun', art: 1.6, kurulum: G1, panel: 'crafting', c: [
      ['Ekle, adı demirci. Başlığını da yazıyorum.', null, 0.2], ['Üretim tarifi ekle. Adı Demir Kılıç.', null, 0.2], ['İki demir külçe, bir çubuk.', null, 0.2], ['Sonuç, bir demir kılıç.', null, 0.2], ['Masayı açıp üretiyorum. Oldu!', null, 0.2],
    ], i: [
      ['@0', 'panelbas', '+'], ['@0:demirci', 'panelyaz', 'ad', 'demirci'], ['@0:başlığını', 'panelbas', 'tamam'], ['@0:yazıyorum', 'panelyaz', 'alan/baslik', TEZ], ['@1', 'panelbas', 'tarif+'], ['@1:adı', 'panelyaz', BAS_, 'Demir Kılıç'],
      ['@2', 'panelbas', 'girdi+'], ['@2:demir', 'panelsec', 'girdi/0/id', 'iron_ingot'], ['@2:külçe', 'panelyaz', 'girdi/0/n', '2', 1], ['@2:bir', 'panelbas', 'girdi+'], ['@2:çubuk', 'panelsec', 'girdi/1/id', 'stick'], ['@3', 'panelbas', 'cikti+'], ['@3:demir', 'panelsec', 'cikti/0/id', 'iron_sword'],
      ['@4:masayı', 'panelbas', 'calistir'], ['@4:üretiyorum', 'panelbas', 'uret'], ['@4:oldu', 'panelbas', 'konusma/kapat'], ['@4!', 'fare', 'hotbar'],
    ]},
    // 2: sekmeler
    's2-dogru': {c: ['Miğfer hazır! Sekmeleri sen çizmedin, kategori yazınca kendileri çıktı.'], i: [['@0', 'kutla', 'oyun'], ['@0:sekmeleri', 'fare', 'panel:masasekme/Zırh']]},
    'k2-silah': {c: ['Demir Kılıç seçiliyken kategori kutusuna Silah yaz, baş harfi büyük.'], i: [...F('@0:demir', 'panelAc', 'tarif/0'), ...G('@0:kategori', KAT)]},
    'k2-tarif': {c: ['Kılıç yerini buldu. Şimdi üretim tarifi ekle düğmesine bas.'], i: [...F('@0:kılıç', 'panelAc'), ...G('@0:üretim', 'tarif+')]},
    'k2-ad': {c: ['Yeni tarif seçili ve bomboş. Başlığına Demir Miğfer yaz.'], i: [...F('@0:yeni', 'tarif/1'), ...G('@0:başlığına', BAS_)]},
    'k2-zirh': {c: ['Miğferin kategorisine Zırh yaz, ı harfi noktasız.'], i: [...F('@0:miğferin', 'tarif/1'), ...G('@0:kategorisine', KAT)]},
    'k2-malzeme': {c: ['Miğferin malzemesi eksik. Malzeme ekle, demir külçeyi seç.'], i: [...F('@0:miğferin', 'tarif/1'), ...G('@0:ekle', 'girdi+'), ...F('@0:külçeyi', 'girdi/0/id')]},
    'k2-sayi': {c: ['Demir külçe seçili. Sayısını beş yap.'], i: [...F('@0:demir', 'tarif/1'), ...G('@0:sayısını', 'girdi/0/n')]},
    'k2-cikti': {c: ['Beş külçe tamam. Sonuca bir demir miğfer ekle.'], i: [...F('@0:beş', 'tarif/1'), ...G('@0:sonuca', 'cikti+'), ...F('@0:miğfer', 'cikti/0/id')]},
    'k2-uret': {c: ['Masa açık. Zırh sekmesinden miğferi seçip üret düğmesine bas.'], i: [...F('@0:zırh', 'masasekme/Zırh'), ...F('@0:miğferi', 'uretsec/1'), ...G('@0:üret', 'uret')]},
    's2-tek': {c: ['Masada daha tek tarif var. Paneli aç, üretim tarifi ekle düğmesiyle ikinciyi kur.'], i: F('@0:paneli', 'panelAc', 'tarif+')},
    's2-ustune': {c: ['Miğferi kılıcın üstüne yazmışsın, kılıç kayboldu. Yeni bir tarif ekleyip ikisini de yerine koy.'], i: F('@0:yeni', 'panelAc', 'tarif+')},
    's2-silahharf': {c: ['Kategori var ama harfleri farklı. Silah, baş harfi büyük olacak.'], i: F('@0:silah', 'panelAc', 'tarif/0', KAT)},
    's2-silahbos': {c: ['Kılıç, Silah sekmesinde değil. Demir Kılıç tarifini seçip kategorisine Silah yaz.'], i: F('@0:demir', 'panelAc', 'tarif/0', KAT)},
    's2-zirhharf': {c: ['Sekme çıktı ama küçük harfle. Baş harfi büyük yaz, Zırh.'], i: F('@0:baş', 'panelAc', 'tarif/1', KAT)},
    's2-zirhbos': {c: ['İkinci tarif geldi, Zırh sekmesi yok. Miğferi seçip kategorisine Zırh yaz.'], i: F('@0:miğferi', 'panelAc', 'tarif/1', KAT)},
    's2-malzeme': {c: ['Çantanda dokuz külçe var, miğfer yine çıkmıyor. Malzemesi yalnız beş demir külçe olsun.'], i: F('@0:malzemesi', 'panelAc', 'tarif/1', 'girdi/0/id')},
    's2-sonucsuz': {c: ['Miğfer tarifi alıyor ama bir şey vermiyor. Sonuca demir miğfer ekle.'], i: F('@0:sonuca', 'panelAc', 'tarif/1', 'cikti+')},
    's2-sonuc': {c: ['Zırh sekmesinden çıkan şey demir miğfer değil. Sonucunu değiştir.'], i: F('@0:sonucunu', 'panelAc', 'tarif/1', 'cikti/0/id')},
    's2-sayi': {c: ['Miğfer çıkıyor, harcanan külçe beş değil. Sayıyı beş yap.'], i: F('@0:sayıyı', 'panelAc', 'tarif/1', 'girdi/0/n')},
    's2-kilic': {c: ['Silah sekmesinden artık kılıç çıkmıyor, ilk tarif değişmiş. Sonucu yine bir demir kılıç olsun.'], i: F('@0:sonucu', 'panelAc', 'tarif/0', 'cikti/0/id')},
    's2-uret': {c: ['İki sekme de hazır! Masayı aç, Zırh sekmesine geç ve miğferi üret.'], i: [...F('@0:masayı', 'panelAc', 'calistir'), ...F('@0:zırh', 'masasekme/Zırh')]},
    's2-goster': {gosteri: true, duzen: 'oyun', art: 1.6, kurulum: G2, panel: 'crafting/demirci', c: [
      ['Kılıcın kategorisi, Silah.', null, 0.2], ['Yeni tarif. Demir Miğfer, kategorisi Zırh.', null, 0.2], ['Beş demir külçe girer, bir demir miğfer çıkar.', null, 0.2], ['Masayı açıyorum. Zırh sekmesi, miğfer, üret!', null, 0.2],
    ], i: [
      ['@0', 'panelbas', 'tarif/0'], ['@0:kategorisi', 'panelyaz', KAT, 'Silah'], ['@1', 'panelbas', 'tarif+'], ['@1:demir', 'panelyaz', BAS_, 'Demir Miğfer'], ['@1:zırh', 'panelyaz', KAT, 'Zırh'], ['@2', 'panelbas', 'girdi+'], ['@2:demir', 'panelsec', 'girdi/0/id', 'iron_ingot'], ['@2:külçe', 'panelyaz', 'girdi/0/n', '5', 1], ['@2:bir', 'panelbas', 'cikti+'], ['@2:miğfer', 'panelsec', 'cikti/0/id', 'iron_helmet'],
      ['@3:masayı', 'panelbas', 'calistir'], ['@3:zırh', 'panelbas', 'masasekme/Zırh'], ['@3:üret', 'panelbas', 'uret'],
    ]},
    // 3: ustalık
    's3-dogru': {c: ['İki kapı da kuruldu! Usta Kılıcı artık çıraktan saklanıyor.', 'Masayı aç, iki kılıç döv ve defterini izle.', ['Sonra masayı kapatıp yeniden aç, bak listeye ne gelecek.', null, 6]], i: [['@0', 'kutla', 'oyun'], ...F('@1:masayı', 'panelAc', 'calistir'), ['@1:defterini', 'fare', 'defter']]},
    'k3-ses': {c: ['Demir Kılıç tarifini seç, üretim tetikleyicisini aç. Ekle deyip ses olayını seç.'], i: [...F('@0:demir', 'panelAc', 'tarif/0'), ...G('@0:üretim', 'alan/tetik'), ...F('@0:ekle', 'blok+')]},
    'k3-seshangi': {c: ['Ses bloğu hazır, sesi seçilmemiş. Listeden örs sesini seç, hedefi özne yap.'], i: [...F('@0:ses', 'panelAc', 'tarif/0', 'alan/tetik', 'blok/0'), ...G('@0:listeden', 'alan/ses'), ...F('@0:hedefi', 'alan/hedef')]},
    'k3-durum': {c: ['Ses tamam. Aynı tetikleyiciye bir de durum bloğu ekle.'], i: [...F('@0:aynı', 'panelAc', 'tarif/0', 'alan/tetik'), ...G('@0:durum', 'blok+'), ...F('@0:ekle', 'tur/state')]},
    'k3-ekle': {c: ['Durum bloğu ayarla diye gelir. İşlemi ekle yap, her kılıçta üstüne koysun.'], i: [...F('@0:durum', 'alan/tetik', 'blok/1'), ...G('@0:işlemi', 'alan/mod')]},
    'k3-anahtar': {c: [['Sayının bir adı olmalı. Anahtara ustalik yaz, sonu noktalı i ile.', 'Sayının bir adı olmalı. Anahtara ustalık yaz, sonu noktalı i ile.']], i: [...F('@0:sayının', 'alan/tetik', 'blok/1'), ...G('@0:anahtara', 'alan/anahtar')]},
    'k3-deger': {c: ['Her kılıç bir ustalık getirecek. Değeri bir yap.'], i: [...F('@0:her', 'alan/tetik', 'blok/1'), ...G('@0:değeri', 'alan/deger')]},
    'k3-hedef': {c: ['Hedef genel duruyor, herkes birden usta olur. Onu özne yap.'], i: [...F('@0:hedef', 'alan/tetik', 'blok/1'), ...G('@0:onu', 'alan/hedef')]},
    'k3-kosul': {c: ['Tetikleyici tamam. Usta Kılıcı tarifini seç, görünür koşuluna bir durum bloğu ekle.'], i: [...F('@0:tetikleyici', 'panelAc', 'bitti'), ...G('@0:usta', 'tarif/2'), ...F('@0:görünür', 'alan/gorunur'), ...F('@0:ekle', 'blok+')]},
    'k3-id': {c: [['Koşul geldi. Bakacağı anahtar da aynı olmalı, ustalik.', 'Koşul geldi. Bakacağı anahtar da aynı olmalı, ustalık.']], i: [...F('@0:koşul', 'alan/gorunur', 'blok/0'), ...G('@0:anahtar', 'alan/id')]},
    'k3-kiyas': {c: ['Usta sayılmak için iki kılıç gerek. Karşılaştırmayı büyük eşit, değeri iki yap.'], i: [...F('@0:usta', 'alan/gorunur', 'blok/0'), ...G('@0:karşılaştırmayı', 'alan/kiyas'), ...F('@0:değeri', 'alan/deger')]},
    'k3-khedef': {c: ['Koşul genel deftere bakıyor. Hedefini özne yap.'], i: [...F('@0:koşul', 'alan/gorunur', 'blok/0'), ...G('@0:hedefini', 'alan/hedef')]},
    's3-yerkosul': {c: ['Demir Kılıç listeden kayboldu, koşul ona konmuş. Oradan kaldır, Usta Kılıcı tarifine koy.'], i: [...F('@0:oradan', 'panelAc', 'tarif/0', 'alan/gorunur'), ...F('@0:usta', 'tarif/2')]},
    's3-genel': {c: ['Ustalık bütün köyün defterine yazıldı. Durum bloğunun hedefini özne yap.'], i: [['@0:ustalık', 'fare', 'defter'], ...F('@0:durum', 'panelAc', 'tarif/0', 'alan/tetik')]},
    's3-yertetik': {c: ['Tetikleyici başka bir tarife girmiş. Kılıç dövünce çalışması için Demir Kılıç tarifine koy.'], i: F('@0:demir', 'panelAc', 'tarif/0', 'alan/tetik')},
    's3-sessiz': {c: ['Ses bloğu var ama hangi ses olduğu boş. Bloğu açıp listeden birini seç.'], i: F('@0:bloğu', 'panelAc', 'tarif/0', 'alan/tetik')},
    's3-anahtar': {c: [['Sayı artıyor ama başka bir adla. Anahtar ustalik olmalı, sonu noktalı i.', 'Sayı artıyor ama başka bir adla. Anahtar ustalık olmalı, sonu noktalı i.']], i: F('@0:anahtar', 'panelAc', 'tarif/0', 'alan/tetik')},
    's3-sayi': {c: ['Bir kılıç dövünce ustalık tam bir artmıyor. Durum bloğunda işlem ekle, değer bir olsun.'], i: F('@0:durum', 'panelAc', 'tarif/0', 'alan/tetik')},
    's3-sayisiz': {c: ['Örs sesi hazır! Aynı tetikleyiciye ustalığı artıran bir durum bloğu da ekle.'], i: F('@0:aynı', 'panelAc', 'tarif/0', 'alan/tetik')},
    's3-bos': {c: ['Kılıç dövülüyor ama kimse saymıyor. Demir Kılıç tarifinin üretim tetikleyicisini açarak başla.'], i: F('@0:demir', 'panelAc', 'tarif/0', 'alan/tetik')},
    's3-ayarla': {c: ['İki kılıçta da ustalık bir kaldı. Ayarla hep aynı sayıyı yazar, işlemi ekle yap.'], i: F('@0:işlemi', 'panelAc', 'tarif/0', 'alan/tetik')},
    's3-sesyok': {c: ['Ustalık güzel sayılıyor. Demir Kılıç tarifine bir de ses olayı ekle.'], i: F('@0:demir', 'panelAc', 'tarif/0', 'alan/tetik')},
    's3-kosulsuz': {c: ['Ses ve sayı tamam! Usta Kılıcı ise hâlâ herkese açık, görünür koşulunu kur.'], i: F('@0:usta', 'panelAc', 'tarif/2', 'alan/gorunur')},
    's3-kosulad': {c: [['Koşul başka bir ada bakıyor. Kılıcın yazdığı ad neyse o olmalı, ustalik.', 'Koşul başka bir ada bakıyor. Kılıcın yazdığı ad neyse o olmalı, ustalık.']], i: F('@0:kılıcın', 'panelAc', 'tarif/2', 'alan/gorunur')},
    's3-erken': {c: ['Tek kılıç döven de usta sayılıyor. Koşulu büyük eşit iki yap.'], i: F('@0:koşulu', 'panelAc', 'tarif/2', 'alan/gorunur')},
    's3-kosulgenel': {c: ['İki kılıç döven bile tarifi göremiyor, koşul genel deftere bakıyor. Hedefini özne yap.'], i: F('@0:hedefini', 'panelAc', 'tarif/2', 'alan/gorunur')},
    's3-gec': {c: ['Ustalığı iki olan tarifi daha göremiyor. Büyük eşit iki, ikiyi de sayar.'], i: F('@0:büyük', 'panelAc', 'tarif/2', 'alan/gorunur')},
    's3-goster': {gosteri: true, duzen: 'oyun', art: 1.6, kurulum: G3, panel: 'crafting/demirci', c: [
      ['Demir Kılıç, üretim tetikleyicisi. Örs sesi, hedef özne.', null, 0.2], ['Durum bloğu. Ekle, ustalık, bir, özne.', null, 0.2], ["Usta Kılıcı'nın görünür koşulu. Ustalık büyük eşit iki, özne.", null, 0.2], ['Masayı açıp iki kılıç dövüyorum. Ustalık iki oldu.', null, 0.2], ['Kapatıp yeniden açıyorum. Usta tarifi geldi!', null, 0.2],
    ], i: [
      ['@0', 'panelbas', 'tarif/0'], ['@0:üretim', 'panelbas', 'alan/tetik'], ['@0:tetikleyicisi', 'panelbas', 'blok+'], ['@0:tetikleyicisi+8', 'panelbas', 'tur/sound'], ['@0:örs', 'panelsec', 'alan/ses', 'block.anvil.land'], ['@0:hedef', 'panelsec', 'alan/hedef', 'subject'],
      ['@1', 'panelbas', 'blok+'], ['@1:bloğu', 'panelbas', 'tur/state'], ['@1:ekle', 'panelsec', 'alan/mod', 'ekle'], ['@1:ustalık', 'panelyaz', 'alan/anahtar', 'ustalik'], ['@1:bir', 'panelyaz', 'alan/deger', '1', 1], ['@1:özne', 'panelsec', 'alan/hedef', 'subject'], ['@1!', 'panelbas', 'bitti'],
      ['@2', 'panelbas', 'tarif/2'], ['@2:görünür', 'panelbas', 'alan/gorunur'], ['@2:koşulu', 'panelbas', 'blok+'], ['@2:ustalık-4', 'panelbas', 'tur/state'], ['@2:ustalık', 'panelyaz', 'alan/id', 'ustalik'], ['@2:büyük', 'panelsec', 'alan/kiyas', '>='], ['@2:iki', 'panelyaz', 'alan/deger', '2', 1], ['@2:özne', 'panelsec', 'alan/hedef', 'subject'], ['@2!', 'panelbas', 'bitti'],
      ['@3:masayı', 'panelbas', 'calistir'], ['@3:iki', 'panelbas', 'uret'], ['@3:kılıç', 'panelbas', 'uret'], ['@3:ustalık', 'fare', 'defter'], ['@4:kapatıp', 'panelbas', 'konusma/kapat'], ['@4:yeniden', 'sohbetyaz', '/mp crafting open @p demirci'], ['@4:usta', 'panelbas', 'uretsec/2'],
    ]},
    // 4: sahte malzeme
    's4-dogru': {c: ['Sıradan demir artık geri çevriliyor. Yıldız Demiri gerçekten değerli oldu!', ['Masayı aç ve Yıldız Kılıcı üret. Hangi külçe gidecek, çantanı izle.', null, 6]], i: [['@0', 'kutla', 'oyun'], ...F('@1:masayı', 'panelAc', 'calistir'), ['@1:çantanı', 'fare', 'hotbar']]},
    'k4-isaret': {c: [["Yıldız Kılıcı tarifini seç. Eşyaların arasındaki NBT'yi yoksay kutusunun işaretini kaldır.", 'Yıldız Kılıcı tarifini seç. Eşyaların arasındaki en be teyi yoksay kutusunun işaretini kaldır.']], i: [...F('@0:yıldız', 'panelAc'), ...G('@0:kılıcı', 'tarif/2'), ...F('@0:kutusunun', 'alan/yoksay')]},
    'k4-geri': {c: ["Yıldız Kılıcı tamam. Demir Kılıç tarifinin kutusu ise işaretli kalmalı, onu geri işaretle."], i: [...F('@0:demir', 'panelAc', 'tarif/0'), ...G('@0:işaretli', 'alan/yoksay')]},
    's4-yok': {c: ['Masada Yıldız Kılıcı adında bir tarif kalmamış. Başlığını geri yaz ya da adımı baştan al.'], i: F('@0:başlığını', 'panelAc', 'tarif/2', BAS_)},
    's4-ad': {c: ['Yıldız Demiri getiren de geri çevriliyor, tarif başka bir eşya istiyor. Malzeme listesinden özel yazan Yıldız Demirini seç.'], i: F('@0:malzeme', 'panelAc', 'tarif/2', 'girdi/0/id')},
    's4-yanliskutu': {c: ['Kaldırdığın işaret Demir Kılıç tarifininmiş. Onu geri koy, Yıldız Kılıcı seçiliyken kaldır.'], i: [...F('@0:onu', 'panelAc', 'tarif/0'), ...F('@0:yıldız', 'tarif/2')]},
    's4-migfer': {c: ['Kaldırdığın işaret miğferin kutusuymuş. Yıldız Kılıcı tarifini seçip onunkini kaldır.'], i: F('@0:yıldız', 'panelAc', 'tarif/2', 'alan/yoksay')},
    's4-isaret': {c: ['Sıradan külçe hâlâ geçiyor, masa etikete bakmıyor. Yıldız Kılıcı tarifinde yoksay işaretini kaldır.'], i: F('@0:yıldız', 'panelAc', 'tarif/2', 'alan/yoksay')},
    's4-ikisi': {c: ['Yıldız Kılıcı tam istediğin gibi. Demir Kılıç da titizleşmiş, onun kutusunu yeniden işaretle.'], i: F('@0:demir', 'panelAc', 'tarif/0', 'alan/yoksay')},
    's4-goster': {gosteri: true, duzen: 'oyun', art: 1.6, kurulum: G4, panel: 'crafting/demirci', c: [
      ['Yıldız Kılıcı tarifini seçiyorum.', null, 0.2], ["NBT'yi yoksay, işareti kaldırdım. Ötekilere dokunmuyorum.", 'En be teyi yoksay, işareti kaldırdım. Ötekilere dokunmuyorum.', 0.2], ['Masayı açıp üretiyorum. Yıldız Demiri gitti, sıradan külçeler duruyor!', null, 0.2],
    ], i: [['@0:yıldız', 'panelbas', 'tarif/2'], ['@1:işareti', 'panelbas', 'alan/yoksay'], ['@1:ötekilere', 'etiket', 'panel:kayit/demirci', 'Yıldız Kılıcı: işaret kalktı', 'sari', '@2:masayı'], ['@2:masayı', 'panelbas', 'calistir'], ['@2:açıp', 'panelbas', 'uretsec/2'], ['@2:üretiyorum', 'panelbas', 'uret'], ['@2:yıldız', 'panelbas', 'konusma/kapat'], ['@2:sıradan', 'fare', 'hotbar']]},
    // 5: diyalogdan açılan masa
    's5-dogru': {c: ['Konuştun, sordun, ürettin. Masa artık köyün bir parçası!'], i: [['@0', 'kutla', 'oyun']]},
    'k5-dugum': {c: ['Tezgâhı kullanabilir miyim kutusunu seç, düğüm ekle ve üretim masasını seç.'], i: [...F('@0:tezgâhı', 'panelAc'), ...F('@0:kutusunu', 'dugum/2'), ...G('@0:düğüm', 'dugum+')]},
    'k5-sec': {c: ['Yeni kutu geldi, içi boş. Listeden demirci masasını seç.'], i: [...F('@0:yeni', 'panelAc', 'dugum/4'), ...G('@0:listeden', 'alan/masa')]},
    'k5-bag': {c: ['Kutu daha boşta. Sorunun altındaki yuvarlağa bas, sonra yeni kutuya bas.'], i: [...F('@0:kutu', 'panelAc'), ...G('@0:yuvarlağa', 'cikis/2'), ...F('@0:yeni', 'dugum/4')]},
    'k5-konus': {c: ['Bağ kuruldu. Ayla ile konuş, sağ tık yeter.'], i: G('@0:ayla', 'npc/ayla')},
    'k5-sor': {c: ['Ayla seni dinliyor. Tezgâhı kullanabilir miyim satırını seç.'], i: G('@0:tezgâhı', 'yanit/0')},
    's5-soz': {c: ['Masa, sen sormadan açılıyor. Düğüm sözün altında kalmış, bağı kaldırıp yanıtın altına bağla.'], i: [...F('@0:düğüm', 'panelAc', 'dugum/1'), ...F('@0:yanıtın', 'cikis/2')]},
    's5-giris': {c: ["Konuşma Ayla'nın sözüyle başlamıyor. Hoş geldin kutusunu seçip giriş düğümü yap."], i: [...F('@0:hoş', 'panelAc', 'dugum/1'), ...F('@0:giriş', 'giris-yap')]},
    's5-secilmedi': {c: ['Üretim masası düğümü var ama hangi masa olduğu boş. Kutuyu seçip listeden demirciyi seç.'], i: [...F('@0:kutuyu', 'panelAc', 'dugum/4'), ...F('@0:listeden', 'alan/masa')]},
    's5-obur': {c: ['Masa öbür yanıta bağlanmış, vedalaşınca açılıyor. Bağı kaldır, tezgâh sorusuna bağla.'], i: [...F('@0:bağı', 'panelAc', 'dugum/3'), ...F('@0:tezgâh', 'cikis/2')]},
    's5-ters': {c: ['Ok ters duruyor, masadan yanıta gidiyor. Bağı kaldır, yanıtın yuvarlağından başla.'], i: [...F('@0:bağı', 'panelAc', 'dugum/4'), ...F('@0:yanıtın', 'cikis/2')]},
    's5-bagsiz': {c: ['Düğüm hazır ama hiçbir yere bağlı değil. Tezgâh sorusunun yuvarlağından ona bir ok çek.'], i: [...F('@0:tezgâh', 'panelAc', 'cikis/2'), ...F('@0:ona', 'dugum/4')]},
    's5-tur': {c: ['Eklediğin düğüm masa ekranını konuşmanın içinde açmaz. Üretim masası düğümünü kullan.'], i: F('@0:üretim', 'panelAc', 'dugum+')},
    's5-yok': {c: ['Soru soruldu, Ayla tezgâhı açmadı. O yanıtın altına bir üretim masası düğümü ekle.'], i: F('@0:yanıtın', 'panelAc', 'dugum/2')},
    's5-tarif': {c: ['Masa açılıyor ama Demir Kılıç tarifi eskisi gibi değil. Üretim masaları bölümünde sonucuna bak.'], i: F('@0:üretim', 'panelAc', 'bolum/crafting')},
    's5-konus': {c: ['Bağ tamam! Ayla ile konuş, tezgâhı sor ve bir şey üret.'], i: [...G('@0:ayla', 'npc/ayla'), ...F('@0:tezgâhı', 'yanit/0')]},
    's5-goster': {gosteri: true, duzen: 'oyun', art: 1.6, kurulum: G5, panel: 'dialogues/demirci', c: [
      ['Soruyu seçip altına üretim masası ekliyorum. Demirci.', null, 0.2], ['Yuvarlak, sonra yeni kutu.', null, 0.2], ["Kapatıp Ayla'ya soruyorum. Masa açıldı, bir de kılıç!", null, 0.2],
    ], i: [
      ['@0', 'panelbas', 'dugum/2'], ['@0:altına', 'panelbas', 'dugum+'], ['@0:üretim', 'panelbas', 'dugumtur/masa'], ['@0:demirci', 'panelsec', 'alan/masa', 'demirci'], ['@1', 'panelbas', 'cikis/2'], ['@1:yeni', 'panelbas', 'dugum/4'],
      ['@2:kapatıp', 'panelkapat'], ['@2:ayla', 'panelbas', 'npc/ayla'], ['@2:soruyorum', 'panelbas', 'yanit/0'], ['@2:bir', 'panelbas', 'uret'],
    ]},
    // 6: hangi yol
    's6-dogru': {c: ['Dördü de yerinde. Masa tek, ona giden yol üç!'], i: [['@0', 'kutla', 'kutu-0']]},
    's6-ipucu': {c: ['Şunu sor. Masayı kim açıyor? Bir karakter mi, bir blok mu, yoksa deneme yapan sen mi?']},
    's6-demirci': {c: ['Demirciyle konuşuluyor. Konuşmanın içinde açılan yol hangisiydi?']},
    's6-ors': {c: ['Örs konuşmaz, ona yalnız sağ tıklanır. Bloktaki tetikleyici sohbete yazdığını senin yerine gönderebilir.']},
    's6-panel': {c: ['Burada oyuncu yok, sen deniyorsun. Panelden çıkmadan basılan düğmeyi hatırla.']},
    's6-tuccar': {c: ['Tüccar da bir karakter, dükkânı da bir üretim masası. Onunla nasıl alışveriş edilir?']},
    // 7: koruyucunun kalkanı
    's7-dogru': {c: ['Kalkan artık köyün koruyucusunda! Görev, koşul ve üretim aynı işin içinde.'], i: [['@0', 'kutla', 'oyun']]},
    'k7-kosul': {c: ['Koruyucu Kalkanı tarifini seç. Görünür koşulunu aç, ekle deyip görev bloğunu seç.'], i: [...F('@0:koruyucu', 'panelAc'), ...G('@0:kalkanı', 'tarif/2'), ...F('@0:görünür', 'alan/gorunur'), ...F('@0:ekle', 'blok+')]},
    'k7-id': {c: ['Blok hazır, hangi göreve bakacağını bilmiyor. Koruyucu görevini seç.'], i: [...F('@0:blok', 'alan/gorunur', 'blok/0'), ...G('@0:koruyucu', 'alan/id')]},
    'k7-durum': {c: ['Görev seçili. Durumunu tamamlandı yap.'], i: [...F('@0:görev', 'panelAc', 'tarif/2', 'alan/gorunur', 'blok/0'), ...G('@0:durumunu', 'alan/durum')]},
    'k7-hedef': {c: ['Koşul görevi alan oyuncuya bakmıyor. Hedefini özne yap.'], i: [...F('@0:koşul', 'panelAc', 'tarif/2', 'alan/gorunur', 'blok/0'), ...G('@0:hedefini', 'alan/hedef')]},
    'k7-kabul': {c: ['Koşul tamam. Sohbete görevdeki ilk komutu yaz, görevi kabul etmiş ol.'], i: ISARET('sohbetKutusu', '@0:sohbete')},
    'k7-bitir': {c: [['Görev artık elinde. İkinci komutu yaz, içinde complete geçiyor.', 'Görev artık elinde. İkinci komutu yaz, içinde komplit geçiyor.']], i: ISARET('sohbetKutusu', '@0:ikinci')},
    'k7-ac': {c: ['Görev bitti. Masayı yeniden aç, kalkan listeye gelsin.'], i: [...F('@0:masayı', 'panelAc', 'calistir'), ['@0:kalkan', 'fare', 'sohbetKutusu']]},
    'k7-uret': {c: ['Kalkan listede! Onu seç ve üret.'], i: [...F('@0:onu', 'uretsec/2'), ...G('@0:üret', 'uret')]},
    's7-degil': {c: ['Değil kutusu işaretli, koşul tersine dönmüş. Görevi bitirmeyen görüyor, işareti kaldır.'], i: F('@0:işareti', 'panelAc', 'tarif/2', 'alan/gorunur')},
    's7-almamis': {c: ['Yok demek, görevi hiç almamış demek. Kalkan ödül olacaksa durum tamamlandı olmalı.'], i: F('@0:kalkan', 'panelAc', 'tarif/2', 'alan/gorunur')},
    's7-acik': {c: ['Koşul var ama görevi hiç almamış oyuncuyu da geçiriyor. En kolayı görev bloğu, koruyucu, tamamlandı.'], i: F('@0:görev#2', 'panelAc', 'tarif/2', 'alan/gorunur')},
    's7-yer': {c: ['Koşul başka bir tarife konmuş, kalkan hâlâ herkese açık. Koruyucu Kalkanı tarifine taşı.'], i: F('@0:koruyucu', 'panelAc', 'tarif/2', 'alan/gorunur')},
    's7-kosulsuz': {c: ['Kalkanı şimdilik herkes görüyor. Tarifini seç, görünür koşulunu aç.'], i: F('@0:tarifini', 'panelAc', 'tarif/2', 'alan/gorunur')},
    's7-mevcut': {c: ['Daha zombi kovalayan oyuncu da kalkanı görüyor. Mevcut, şu an elinde demek. Durumu tamamlandı yap.'], i: F('@0:durumu', 'panelAc', 'tarif/2', 'alan/gorunur')},
    's7-secilmedi': {c: ['Görev bloğu var ama hangi görev olduğu boş. Listeden koruyucuyu seç.'], i: F('@0:listeden', 'panelAc', 'tarif/2', 'alan/gorunur')},
    's7-onek': {c: [['Durum bloğu da olur! Yalnız görevin defterdeki adı quests.koruyucu diye geçer.', 'Durum bloğu da olur! Yalnız görevin defterdeki adı kuests nokta koruyucu diye geçer.']], i: F('@0:görevin', 'panelAc', 'tarif/2', 'alan/gorunur')},
    's7-gorunmez': {c: ['Görevi bitiren bile kalkanı göremiyor. Koşulda koruyucu, tamamlandı ve özne yazmalı.'], i: F('@0:koşulda', 'panelAc', 'tarif/2', 'alan/gorunur')},
    's7-malzeme': {c: ['Koşul doğru, tarif ise üretmiyor. Malzemesi bir kalkan ve iki altın külçe olmalı.'], i: F('@0:malzemesi', 'panelAc', 'tarif/2', 'girdi/0/id')},
    's7-dene': {c: ['Koşul hazır, kalkan gizlendi! Şimdi iki komutla görevi bitir, sonra masayı yeniden aç.'], i: [['@0:iki', 'fare', 'sohbetKutusu'], ...F('@0:masayı', 'panelAc')]},
    's7-goster': {gosteri: true, duzen: 'oyun', art: 1.6, kurulum: G7, panel: 'crafting/demirci', c: [
      ['Koruyucu Kalkanı, görünür koşulu. Görev bloğu, koruyucu.', null, 0.2], ['Tamamlandı ve özne hazır geldi. Masayı açıyorum, kalkan yok.', null, 0.2], ['Görevi alıp bitiriyorum.', null, 0.2], ['Masa yeniden, kalkan burada. Üret!', null, 0.4],
    ], i: [
      ['@0', 'panelbas', 'tarif/2'], ['@0:görünür', 'panelbas', 'alan/gorunur'], ['@0:koşulu', 'panelbas', 'blok+'], ['@0:görev', 'panelbas', 'tur/quest'], ['@0:koruyucu#2', 'panelsec', 'alan/id', 'koruyucu'], ['@1:tamamlandı', 'fare', 'panel:alan/durum'], ['@1:özne', 'fare', 'panel:alan/hedef'], ['@1:hazır', 'panelbas', 'bitti'], ['@1:masayı', 'panelbas', 'calistir'], ['@1:yok', 'fare', 'oyun'], ['@1!', 'panelbas', 'konusma/kapat'],
      ['@2:görevi', 'sohbetyaz', '/mp quest accept @p koruyucu'], ['@2:bitiriyorum', 'sohbetyaz', '/mp quest complete @p koruyucu'], ['@3', 'sohbetyaz', '/mp crafting open @p demirci'], ['@3:kalkan', 'panelbas', 'uretsec/2'], ['@3:üret', 'panelbas', 'uret'],
    ]},
    's8-dogru': {c: ['Kendi dünyanda da bir tezgâhın var artık. Ellerine sağlık!']},
  },
  dene: {
    1: [
      ['k1-ekle', [IPU]], ['s1-yok', [KAP, KOMUT]], ['s1-ad', [BAS, ...B('+'), yaz('ad', 'tezgah'), ...B('tamam'), KAP]], ['s1-tarifsiz', [AC, ...B('adlandir'), yaz('ad', 'demirci'), ...B('tamam'), KAP]], ['k1-tarif', [AC, IPU]], ['k1-ad', [...B('tarif+'), IPU]], ['s1-baslik', [KAP]],
      ['k1-kulce', [AC, yaz(BAS_, 'Demir Kılıç'), IPU]], ['s1-sonucsuz', [KAP]], ['k1-iki', [AC, ...B('girdi+'), sec('girdi/0/id', 'iron_ingot'), IPU]], ['k1-cubuk', [yaz('girdi/0/n', '2'), IPU]], ['k1-sonuc', [...B('girdi+'), sec('girdi/1/id', 'stick'), IPU]],
      ['s1-ters', [sec('girdi/0/id', 'iron_sword'), KAP]], ['s1-malzeme', [AC, sec('girdi/0/id', 'gold_ingot'), KAP]], ['s1-fazla', [AC, sec('girdi/0/id', 'iron_ingot'), yaz('girdi/0/n', '3'), KAP]], ['s1-sonuc', [AC, yaz('girdi/0/n', '2'), ...B('cikti+'), sec('cikti/0/id', 'diamond_sword'), KAP]],
      ['s1-cok', [AC, sec('cikti/0/id', 'iron_sword'), yaz('cikti/0/n', '2'), KAP]], ['s1-kulce', [AC, yaz('cikti/0/n', '1'), yaz('girdi/0/n', '1'), KAP]], ['s1-cubuksuz', [AC, yaz('girdi/0/n', '2'), ...B('girdi/1/sil'), KAP]],
      ['k-ac', [AC, ...B('girdi+'), sec('girdi/1/id', 'stick'), IPU]], ['s1-uret', B('calistir')], ['k-uret', [IPU]], ['s1-dogru', B('uretsec/0', 'uret')],
    ],
    2: [
      ['k2-silah', [IPU]], ['s2-tek', [KAP, KOMUT]], ['k2-tarif', [AC, yaz(KAT, 'Silah'), IPU]], ['s2-ustune', [yaz(KAT, 'Zırh'), yaz(BAS_, 'Demir Miğfer'), sec('cikti/0/id', 'iron_helmet'), KAP]], ['k2-ad', [BAS, yaz(KAT, 'Silah'), ...B('tarif+'), IPU]], ['k2-zirh', [yaz(BAS_, 'Demir Miğfer'), IPU]], ['s2-zirhbos', [KAP]],
      ['s2-zirhharf', [AC, ...B('tarif/1'), yaz(KAT, 'zırh'), KAP]], ['k2-malzeme', [AC, ...B('tarif/1'), yaz(KAT, 'Zırh'), IPU]], ['s2-sonucsuz', [KAP]], ['s2-malzeme', [AC, ...B('tarif/1', 'girdi+'), sec('girdi/0/id', 'gold_ingot'), KAP]], ['k2-sayi', [AC, ...B('tarif/1'), sec('girdi/0/id', 'iron_ingot'), IPU]], ['k2-cikti', [yaz('girdi/0/n', '5'), IPU]],
      ['s2-sonuc', [...B('cikti+'), sec('cikti/0/id', 'iron_sword'), KAP]], ['s2-sayi', [AC, ...B('tarif/1'), sec('cikti/0/id', 'iron_helmet'), yaz('girdi/0/n', '4'), KAP]], ['s2-silahbos', [AC, ...B('tarif/1'), yaz('girdi/0/n', '5'), ...B('tarif/0'), yaz(KAT, ''), KAP]], ['s2-silahharf', [AC, ...B('tarif/0'), yaz(KAT, 'silah'), KAP]],
      ['s2-kilic', [AC, ...B('tarif/0'), yaz(KAT, 'Silah'), sec('cikti/0/id', 'diamond_sword'), KAP]], ['k-ac', [AC, ...B('tarif/0'), sec('cikti/0/id', 'iron_sword'), IPU]], ['s2-uret', B('calistir')], ['k2-uret', [IPU]], ['s2-dogru', B('masasekme/Zırh', 'uretsec/1', 'uret')],
    ],
    3: [
      ['k3-ses', [IPU]], ['s3-bos', [KAP, KOMUT]], ['k3-seshangi', [AC, ...TT(0, 'blok+', 'tur/sound'), IPU]], ['s3-sessiz', [BIT, KAP]], ['s3-sayisiz', [AC, ...TT(0, 'blok/0'), sec('alan/ses', 'block.anvil.land'), BIT, KAP]], ['k3-durum', [AC, IPU]], ['k3-ekle', [...TT(0, 'blok+', 'tur/state'), IPU]],
      ['k3-anahtar', [sec('alan/mod', 'ekle'), IPU]], ['s3-anahtar', [yaz('alan/anahtar', 'usta'), yaz('alan/deger', '1'), sec('alan/hedef', 'subject'), BIT, KAP]], ['k3-deger', [AC, ...TT(0, 'blok/1'), yaz('alan/anahtar', 'ustalik'), yaz('alan/deger', '0'), IPU]], ['k3-hedef', [yaz('alan/deger', '1'), sec('alan/hedef', 'global'), IPU]], ['s3-genel', [BIT, KAP]],
      ['s3-ayarla', [AC, ...TT(0, 'blok/1'), sec('alan/hedef', 'subject'), sec('alan/mod', 'ayarla'), BIT, KAP]], ['s3-sayi', [AC, ...TT(0, 'blok/1'), sec('alan/mod', 'ekle'), yaz('alan/deger', '2'), BIT, KAP]], ['s3-kosulsuz', [AC, ...TT(0, 'blok/1'), yaz('alan/deger', '1'), BIT, KAP]], ['k3-kosul', [AC, IPU]],
      ['k3-id', [...GG(2, 'blok+', 'tur/state'), IPU]], ['s3-kosulad', [BIT, KAP]], ['k3-kiyas', [AC, ...GG(2, 'blok/0'), yaz('alan/id', 'ustalik'), IPU]], ['s3-erken', [sec('alan/kiyas', '>='), yaz('alan/deger', '1'), sec('alan/hedef', 'subject'), BIT, KAP]], ['s3-gec', [AC, ...GG(2, 'blok/0'), yaz('alan/deger', '3'), BIT, KAP]],
      ['k3-khedef', [AC, ...GG(2, 'blok/0'), yaz('alan/deger', '2'), sec('alan/hedef', 'global'), IPU]], ['s3-kosulgenel', [BIT, KAP]], ['s3-sesyok', [AC, ...GG(2, 'blok/0'), sec('alan/hedef', 'subject'), BIT, ...TT(0, 'blok/0', 'kaldir'), BIT, KAP]],
      ['s3-yerkosul', [AC, ...TT(0, 'blok+', 'tur/sound'), sec('alan/ses', 'block.anvil.land'), BIT, ...GG(0, 'blok+', 'tur/state'), yaz('alan/id', 'ustalik'), sec('alan/kiyas', '>='), yaz('alan/deger', '2'), sec('alan/hedef', 'subject'), BIT, KAP]],
      ['s3-yertetik', [AC, ...GG(0, 'blok/0', 'kaldir'), BIT, ...TT(0, 'blok/0', 'kaldir', 'blok/0', 'kaldir'), BIT, ...TT(2, 'blok+', 'tur/sound'), sec('alan/ses', 'block.anvil.land'), BIT, KAP]],
      ['k-kapat', [AC, ...TT(2, 'blok/0', 'kaldir'), BIT, ...TT(0, 'blok+', 'tur/sound'), sec('alan/ses', 'block.anvil.land'), ...B('blok+', 'tur/state'), sec('alan/mod', 'ekle'), yaz('alan/anahtar', 'ustalik'), yaz('alan/deger', '1'), sec('alan/hedef', 'subject'), BIT, IPU]], ['s3-dogru', [KAP]],
    ],
    4: [
      ['k4-isaret', [IPU]], ['s4-isaret', [KAP, KOMUT]], ['s4-migfer', [AC, ...B('tarif/1', 'alan/yoksay'), KAP]], ['s4-yanliskutu', [AC, ...B('tarif/1', 'alan/yoksay', 'tarif/0', 'alan/yoksay'), KAP]], ['s4-ikisi', [AC, ...B('tarif/2', 'alan/yoksay'), KAP]], ['k4-geri', [AC, IPU]],
      ['s4-ad', [...B('tarif/0', 'alan/yoksay', 'tarif/2'), sec('girdi/0/id', 'gold_ingot'), KAP]], ['s4-yok', [AC, ...B('tarif/2'), sec('girdi/0/id', YD), yaz(BAS_, 'Yıldız'), KAP]], ['k-kapat', [AC, ...B('tarif/2'), yaz(BAS_, 'Yıldız Kılıcı'), IPU]], ['s4-dogru', [KAP]],
    ],
    5: [
      ['k5-dugum', [IPU]], ['s5-yok', [KAP, ...B('npc/ayla', 'yanit/0')]], ['s5-tur', [BAS, ...B('dugum/2', 'dugum+', 'dugumtur/komut'), ...O(2, 4), KAP]], ['k5-sec', [BAS, ...B('dugum/2', 'dugum+', 'dugumtur/masa'), IPU]], ['s5-secilmedi', [KAP]], ['k5-bag', [AC, ...B('dugum/4'), sec('alan/masa', 'demirci'), IPU]], ['s5-bagsiz', [KAP]],
      ['s5-soz', [AC, ...O(1, 4), KAP]], ['s5-ters', [AC, ...B('dugum/1', 'bagsiz'), ...O(1, 2), ...O(1, 3), ...O(4, 2), KAP]], ['s5-obur', [AC, ...B('dugum/4', 'bagsiz'), ...O(3, 4), KAP]], ['s5-giris', [AC, ...B('dugum/2', 'giris-yap'), KAP]],
      ['s5-tarif', [AC, ...B('dugum/1', 'giris-yap', 'dugum/3', 'bagsiz'), ...O(2, 4), ...B('bolum/crafting', 'kayit/demirci', 'tarif/0'), sec('cikti/0/id', 'stick'), KAP]], ['k-kapat', [AC, ...B('bolum/crafting', 'kayit/demirci', 'tarif/0'), sec('cikti/0/id', 'iron_sword'), IPU]], ['s5-konus', [KAP]], ['k5-konus', [IPU]], ['k5-sor', [...B('npc/ayla'), IPU]], ['k-uret', [...B('yanit/0'), IPU]], ['s5-dogru', B('uretsec/0', 'uret')],
    ],
    6: [['s6-ipucu', [IPU]], ['s6-demirci', [['tasi', 1, 2]]], ['s6-ors', [['tasi', 2, 1]]], ['s6-panel', [['tasi', 3, 1]]], ['s6-tuccar', [['tasi', 4, 3]]], ['s6-dogru', [['tasi', 3, 3], ['tasi', 2, 2], ['tasi', 1, 1], ['tasi', 4, 1]]]],
    7: [
      ['k7-kosul', [IPU]], ['s7-kosulsuz', [KAP, KOMUT]], ['s7-yer', [AC, ...GG(1, 'blok+', 'tur/quest'), sec('alan/id', 'koruyucu'), BIT, KAP]], ['k7-id', [AC, ...GG(1, 'blok/0', 'kaldir'), BIT, ...GG(2, 'blok+', 'tur/quest'), IPU]], ['s7-secilmedi', [BIT, KAP]], ['s7-mevcut', [AC, ...GG(2, 'blok/0'), sec('alan/id', 'koruyucu'), sec('alan/durum', 'present'), BIT, KAP]],
      ['k7-durum', [AC, ...GG(2, 'blok/0'), sec('alan/durum', 'absent'), IPU]], ['s7-almamis', [BIT, KAP]], ['k7-hedef', [AC, ...GG(2, 'blok/0'), sec('alan/durum', 'completed'), sec('alan/hedef', 'object'), IPU]], ['s7-gorunmez', [BIT, KAP]], ['s7-degil', [AC, ...GG(2, 'blok/0'), sec('alan/hedef', 'subject'), ...B('alan/degil'), BIT, KAP]],
      ['s7-onek', [AC, ...GG(2, 'blok/0', 'kaldir', 'blok+', 'tur/state'), yaz('alan/id', 'koruyucu'), sec('alan/kiyas', '>='), yaz('alan/deger', '1'), sec('alan/hedef', 'subject'), BIT, KAP]], ['s7-acik', [AC, ...GG(2, 'blok/0'), yaz('alan/id', 'quests.koruyucu'), yaz('alan/deger', '0'), BIT, KAP]],
      ['s7-malzeme', [AC, ...GG(2, 'blok/0'), yaz('alan/deger', '1'), BIT, ...B('tarif/2'), yaz('girdi/1/n', '5'), KAP]], ['k-kapat', [AC, ...B('tarif/2'), yaz('girdi/1/n', '2'), IPU]], ['s7-dene', [KAP]], ['k7-kabul', [IPU]], ['k7-bitir', [['sohbet', '/mp quest accept @p koruyucu'], IPU]], ['k7-ac', [['sohbet', '/mp quest complete @p koruyucu'], IPU]], ['k7-uret', [KOMUT, IPU]], ['s7-dogru', B('uretsec/2', 'uret')],
    ],
  },
};
