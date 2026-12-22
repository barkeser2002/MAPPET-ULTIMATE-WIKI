// 42. ders: Diyalog kur. Tepki, yanıt, giriş, tetikleyici, okundu, koşul, gizli yanıt. Biçim: ../OKU.md (panel adımları)
import {GIRIS, OZET} from './sahne/arac.mjs';
// ---- Demirhane: tools/site/bootcamp/dunyalar.py içindeki demirci() ile aynı bloklar (tahtada ve kendi eşyası olan gösterilerde) ----
const D = (ad, x1, y1, z1, x2, y2, z2) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([ad, x, y, z]); return l; };
const EV = (x, z, duvar, cati) => [
  ...D('log', 0, 64, 0, 4, 66, 3).filter(([, a, , b]) => a % 4 === 0 || b % 3 === 0).map(([, a, y, b]) => [b === 0 && a % 4 && (a === 2 ? y < 66 : y === 65) ? (a === 2 ? '' : 'glass') : a % 4 === 0 && b % 3 === 0 ? 'log' : duvar, x + a, y, z + b]).filter((k) => k[0]),
  ...D(cati, x, 67, z, x + 4, 67, z + 3), ...D(cati, x + 1, 68, z + 1, x + 3, 68, z + 2)];
const DEMIRHANE = [
  ...D('gravel', -1, 63, 1, 1, 63, 5), ...D('cobblestone', -4, 63, 6, 4, 63, 10), ...[-4, 4].flatMap((x) => [...D('log', x, 64, 6, x, 66, 6), ...D('log', x, 64, 10, x, 66, 10)]),
  ...D('stonebrick', -3, 64, 10, 3, 66, 10).filter(([, x, y]) => !(y === 64 && Math.abs(x) < 2 || y === 65 && x === 0)), ...D('brick_block', -4, 67, 6, 4, 67, 10), ...D('brick_block', -3, 68, 7, 3, 68, 9),
  ['lit_furnace', -1, 64, 10], ['lit_furnace', 1, 64, 10], ['lava', 0, 64, 10], ['iron_block', 0, 65, 10], ['anvil', -3, 64, 7], ['chest', 3, 64, 9], ['crafting_table', 3, 64, 8], ['coal_block', -3, 64, 9],
  ['hay_block', 6, 64, 8], ['hay_block', 6, 65, 8], ['hay_block', 7, 64, 8], ...D('fence', -8, 64, 6, -6, 64, 6), ['torch', -6, 65, 6], ['yellow_flower', -2, 64, 3], ['red_flower', 3, 64, 2], ['tallgrass', 4, 64, 3], ['tallgrass', -5, 64, 3], ['glowstone', 0, 67, 6]];
const KOY42 = [...DEMIRHANE, ...EV(8, 12, 'planks', 'hay_block'), ...EV(-14, 11, 'stonebrick', 'brick_block')];
// ---- Kayıtlar: Ayla adımların başındaki hâliyle, Pamuk anlatıcının tavuğu ----
const kopya = (x) => JSON.parse(JSON.stringify(x));
const ADI = (ad) => [{tur: 'script', satirici: true, kod: `c.getSubject().setName("${ad}");`}], AC1 = (ad) => [{tur: 'dialogue', ad}];
const AYLA = (dialogues, etkilesim = AC1('demirci')) => kopya({npcs: {ayla: {durumlar: {default: {morph: '{Name:"blockbuster.fred",Skin:"b.a:fred/skins/demirci.png"}', yenilmez: true, bak: true, baslatma: ADI('§6Demirci Ayla'), etkilesim}}}}, canlilar: [{npc: 'ayla', x: 0.5, z: 5.5}], dialogues});
const PAMUK = (dialogues, etkilesim = AC1('pamuk')) => kopya({npcs: {pamuk: {durumlar: {default: {morph: '{Name:"minecraft:chicken"}', yenilmez: true, bak: true, baslatma: ADI('§ePamuk'), etkilesim}}}}, canlilar: [{npc: 'pamuk', x: 0.5, z: 4.6}], dialogues});
const T = (no, metin, x, y, ek) => ({no, tur: 'tepki', x, y, metin, ...ek}), Y = (no, metin, x, y) => ({no, tur: 'yanit', x, y, metin}), AG = (ana, dugum, bag) => ({ana, dugum, bag});
const HOS = 'Hoş geldin ${player_name}. Kılıcın körelmiş.', YOKKI = 'Kılıcım yok ki.', SONRA = 'Sonra gelirim.', PARA = 'Al, bununla başla. Parasını sonra getirirsin.', YINE = 'Yine mi sen? Kılıca iyi bak.';
const KILIC = {tur: 'item', mod: 'ver', esya: {id: 'iron_sword', n: 1}, hedef: 'player'}, OKUDU = (id) => ({kip: 'kosul', ifade: '', bloklar: [{tur: 'dialogue', degil: false, veya: false, id, isaret: '', hedef: 'player'}]});
const G1 = AYLA({}, []), G2 = AYLA({demirci: AG(1, [T(1, HOS, 190, 10)], [])}, []), G3 = AYLA({demirci: AG(1, [T(1, HOS, 190, 10)], [])});
const G4 = AYLA({demirci: AG(1, [T(1, HOS, 190, 10), Y(2, YOKKI, 20, 110), Y(3, SONRA, 360, 110), T(4, PARA, 20, 210)], [[1, 2], [1, 3], [2, 4]])});
const D5 = (okundu) => [T(1, HOS, 190, 120, okundu ? {okundu} : {}), Y(2, YOKKI, 20, 220), Y(3, SONRA, 360, 220), T(4, PARA, 20, 320), {no: 5, tur: 'tetik', x: 190, y: 320, tetik: [KILIC]}, T(6, YINE, 20, 120)], B5 = [[1, 2], [1, 3], [2, 5], [2, 4]];
const G5 = AYLA({demirci: AG(1, D5(), B5)}), SON = AYLA({demirci: AG(7, [...D5(true), {no: 7, tur: 'kosul', x: 190, y: 10, ikili: true, kosul: OKUDU('demirci')}], [...B5, [7, 6], [7, 1]])});
const G8 = AYLA({demirci: AG(1, [T(1, 'Bodrumdan sesler geliyor.', 190, 10), Y(3, SONRA, 20, 110)], [[1, 3]])});
// Pamuk'un konuşması: her gösteri bir önceki gösterinin bittiği yerden başlar
const GIT = 'Gıt ${player_name}! Karnım aç.', EKMEK = 'Al sana ekmek.', YOK = 'Ekmeğim yok.', LEZIZ = 'Gıt! Çok lezzetli.';
const P1 = PAMUK({}, []), P2 = PAMUK({pamuk: AG(1, [T(1, GIT, 190, 10)], [])}, []), P3 = PAMUK({pamuk: AG(1, [T(1, GIT, 190, 10)], [])});
const P4 = PAMUK({pamuk: AG(1, [T(1, GIT, 190, 10), Y(2, EKMEK, 20, 110), Y(3, YOK, 360, 110), T(4, LEZIZ, 20, 210)], [[1, 2], [1, 3], [2, 4]])});
const P5 = PAMUK({pamuk: AG(1, [T(1, 'Gıt! Sen kimsin?', 190, 120), T(2, 'Yine sen mi? Gıt!', 20, 120)], [])}), P8 = PAMUK({pamuk: AG(1, [T(1, GIT, 190, 10), Y(2, YOK, 20, 110)], [[1, 2]])});
const O2 = {kip: 1, bloklar: KOY42, konum: [0.5, 2.5], koy: [0.5, 4.6], kontrol: ['cagir:pamuk', 'npc']}, O8 = {kip: 0, bloklar: KOY42, konum: [0.5, 2.5], kontrol: ['npc', 'el'], esyalar: ['', {id: 'bread', n: 1}]};
// Pamuk küçük: konuşurken kamera ona eğilir
const GOZ = {x: 0.5, z: 2.5, yon: 0, egim: 0}, TAVUK = {x: 0.5, z: 2.7, yon: 0, egim: 24};
// ---- Tahta ----
const DEM = (ek = {}) => ({ek: [[0, [...[64, 65, 66].map((y) => ['air', 2, y, 4]), ...DEMIRHANE]]], bak: [[0, 0.5, 2, 0, 4]], canlilar: [{tur: 'player', x: 0.5, z: 5.8, yon: 180, ad: 'Ayla'}], ...ek});
/** Demirhane penceresi; konuşma satırları alt yarıda: [yazı, zaman, son, renk] */
const PEN = (x, ad, an, l, ek = {}, son) => [{t: 'oyun', x, y: 110, w: 780, h: 700, ad, goster: an, ...(son ? {gizle: son} : {}), ...DEM(ek)}, ...l.map(([yazi, a, s, r], i) => ({t: 'buyuk', x, w: 780, y: 500 + i * 92, yazi, punto: 42, zemin: true, an: a, ...(s ?? son ? {son: s ?? son} : {}), ...(r ? {r} : {})}))];
/** Düğüm: üstündeki kutudan inen ok ve renkli levha. mavi tepki, yeşil yanıt, pembe koşul, mor tetikleyici */
const DUG = (x, kat, yazi, r, an, son) => ({t: 'etiket', x, y: kat ? 80 + kat * 200 : 190, yer: 'alt', uzak: kat ? 110 : 0, punto: 56, yazi, r, an, ...(son ? {son} : {})});
const ALTI = (x, w, y, yazi, an, r, son) => ({t: 'buyuk', x, w, y, yazi, punto: 64, r, an, ...(son ? {son} : {})});
// ---- Kurulumun JSON yazısındaki yerler. BAG: bağlar listesi, IC: aynı düğümün içi, KNO / GNO: koşulun ve gizli yanıtın numarası (\\1) ----
const BAG = '"bag":\\[[^"]*', IC = '(?:(?!"no":).)*', ZIL = '"npcs":.*"etkilesim":\\[\\{', KNO = '"no":(\\d+),"tur":"kosul".*' + BAG, GNO = '"no":(\\d+),"tur":"yanit"[^}]*"metin":"[Bb]odrumu.*' + BAG;
const ISARET = (yer, an) => [[an, 'fare', yer], [an, 'isaret', yer]];
// Denemede kullanılan kısa yollar: E düğüm ekler, O ok çeker, KK koşulu, TT tetikleyiciyi açar
const AC = ['bas', 'panelAc'], KAP = ['bas', 'kapat'], BIT = ['bas', 'bitti'], IPU = ['ipucu'], BAS = ['bas', 'bastan'], KOMUT = ['sohbet', '/mp dialogue open @p demirci'], B = (...l) => l.map((x) => ['bas', x]);
const E = (ust, tur, metin) => [...B(`dugum/${ust}`, 'dugum+', `dugumtur/${tur}`), ...(metin ? [['yaz', 'alan/metin', metin]] : [])], O = (a, b) => B(`cikis/${a}`, `dugum/${b}`), KK = (no, ...l) => B(`dugum/${no}`, 'alan/kosul', ...l), TT = (...l) => B('dugum/5', 'alan/tetik', ...l), YAZ = (no, metin) => [['bas', `dugum/${no}`], ['yaz', 'alan/metin', metin]];
const ANAHTAR = 'tripwire_hook|§6Bodrum Anahtarı';

export default {
  slug: 'diyalog-kur', no: 42, seviye: 'orta', baslik: 'Diyalog kur',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kurulum: SON, duzen: 'oyun', on: 0.8, art: 1.2, c: [
      ['Bu dersin sonunda Ayla seninle böyle konuşacak.', null, 0.2],
      ['Soruyor, ben yanıt seçiyorum. Kılıcım yok ki. Ve kılıç elimde!', null, 1.4],
    ], i: [['@0:böyle', 'panelbas', 'npc/ayla'], ['@1:kılıcım', 'panelbas', 'yanit/0'], ['@1:elimde', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 5, kurulum: SON, duzen: 'oyun', on: 0.3, art: 1.6, c: [
      ['Selamlaşıp ayrılıyorum. Şimdi bir daha geliyorum.', null, 0.2],
      ['Yine mi sen, dedi. Beni hatırlıyor!', null, 1.2],
    ], i: [['@0:selamlaşıp', 'panelbas', 'npc/ayla'], ['@0:ayrılıyorum', 'panelbas', 'konusma/kapat'], ['@0!', 'panelbas', 'npc/ayla'], ['@1:hatırlıyor', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: G1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Şimdiye kadar karakterler tek cümle söylüyordu. Bugün karşılıklı konuşacaklar.',
      'Söz, yanıt, armağan, hafıza. Hepsi kutular ve oklar, tek satır kod yok.',
    ], perde: {gorsel: GIRIS(42, 'Orta', 'Diyalog kur', [['İlk söz ve giriş kapısı', '@1:söz'], ['Oyuncunun yanıtları', '@1:yanıt'], ['Yanıta karşılık armağan', '@1:armağan'], ['Seni hatırlayan karakter', '@1:hafıza'], ['Gizli yanıt', '@1:hepsi']])}},
    {ad: 'soz', kisim: 'anlat', bolum: 'İlk söz', gosteri: true, adim: 1, kurulum: G1, duzen: 'tahta', on: 0.6, art: 1.4, c: [
      'Bir konuşma, oklarla bağlı kutulardan oluşur. Bu kutulara düğüm denir.',
      'Karakterin ağzından çıkan söz, tepki düğümüdür.',
      'Konuşmanın hangi kutudan başlayacağını Mappet bilemez. Birini giriş diye işaretlersin, binanın kapısı gibi.',
      'Kapı yoksa kimse giremez. Diyalog açılmaz, üstelik oyun sana hiçbir şey söylemez.',
    ], perde: {gorsel: [
      DUG(960, 0, 'Hoş geldin. Kılıcın körelmiş.', 'mavi', 4, '@1-6'), DUG(600, 1, 'Kılıcım yok ki.', 'yesil', '@0:bağlı', '@1-6'), DUG(1320, 1, 'Sonra gelirim.', 'yesil', '@0:bağlı+8', '@1-6'), DUG(600, 2, 'Al, bununla başla.', 'mavi', '@0:bu', '@1-6'),
      ...PEN(100, 'Demirhane', '@1-4', [['Hoş geldin. Kılıcın körelmiş.', '@1:söz']], {}, '@2-6'), {t: 'buyuk', x: 960, w: 860, y: 330, yazi: 'Tepki', punto: 150, r: 'mavi', an: '@1:söz', son: '@2-6', alt: 'karakterin sözü', altAn: '@1:düğümüdür'},
      {t: 'buyuk', x: 960, w: 860, y: 350, yazi: 'Hangisinden başlasın?', punto: 76, r: 'sari', an: '@2:hangi', son: '@2:birini-4'}, {t: 'buyuk', x: 960, w: 860, y: 330, yazi: 'Giriş', punto: 150, r: 'yesil', an: '@2:birini', son: '@3-6', alt: 'konuşmanın kapısı', altAn: '@2:binanın'},
      ...PEN(100, 'Girişi var', '@2-2', [['Hoş geldin. Kılıcın körelmiş.', '@2:giriş']]), ALTI(100, 780, 840, 'konuşma açılır', '@2:kapısı', 'yesil'),
      ...PEN(1040, 'Girişi yok', '@3-4', [], {vur: ['@3:açılmaz-10', '@3:üstelik', '@3:hiçbir']}), ALTI(1040, 780, 840, 'hiçbir şey olmaz', '@3:açılmaz', 'pembe'),
    ]}},
    {ad: 'kalip', kisim: 'anlat', gosteri: true, adim: 1, kurulum: G1, duzen: 'tahta', art: 1, c: [
      'Sözün içine şu kalıbı koyarsan, yerine oyuncunun adı yazılır.',
      'Boşluk doldurmaca gibi. Gelen herkes kendi adını görür.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 210, y: 190, w: 1500, punto: 74, goster: 4, parcalar: [['Hoş geldin '], ['${player_name}', 'oyuncunun adı', '@0:oyuncunun', 'sari'], ['.']]},
      {t: 'tepki', x: 210, y: 560, w: 720, h: 400, kim: 'oyuncu', ad: 'Efe tıkladı', yazi: 'Hoş geldin Efe.', an: '@1:gelen', durum: 'dogru', gir: '@1-4', goster: '@1-4'}, {t: 'tepki', x: 990, y: 560, w: 720, h: 400, kim: 'oyuncu', ad: 'Zeynep tıkladı', yazi: 'Hoş geldin Zeynep.', an: '@1:kendi', durum: 'dogru', gir: '@1:gelen', goster: '@1:gelen'},
    ]}},
    {ad: 'canli1', gosteri: true, adim: 1, kurulum: P1, duzen: 'oyun', on: 0.5, art: 1.8, c: [
      ['Bizim tavuk Pamuk konuşmayı öğrensin. Ekle düğmesine basıp adını yazıyorum.', null, 0.2],
      ['Düğüm ekle, tepki. İçine sözünü yazıyorum.', null, 0.2],
      ['Girişi bilerek işaretlemedim. Kapatıp diyaloğu komutla açıyorum.', null, 0.2],
      ['Bak, açılmadı. Sarı notu bu sayfa yazıyor, gerçek oyun susar.', null, 0.3],
      ['Düğümü seçip giriş yapıyorum. Aynı komut bir daha.', null, 0.6],
      ['Pamuk konuştu! Üstelik adımı da biliyor.', null, 0.6],
    ], i: [
      ['@0-10', 'panelac', 'dialogues'], ['@0:ekle', 'panelbas', '+'], ['@0:adını', 'panelyaz', 'ad', 'pamuk'], ['@0:yazıyorum', 'panelbas', 'tamam'],
      ['@1:düğüm', 'panelbas', 'dugum+'], ['@1:tepki', 'panelbas', 'dugumtur/tepki'], ['@1:sözünü', 'panelyaz', 'alan/metin', GIT],
      ['@2:kapatıp', 'panelkapat'], ['@2:komutla', 'sohbetyaz', '/mp dialogue open @p pamuk'], ['@2:komutla', 'kamera', TAVUK, 0.8, GOZ], ['@3:sarı', 'fare', 'sohbet'],
      ['@4-12', 'panelac', 'dialogues/pamuk'], ['@4:seçip', 'panelbas', 'dugum/1'], ['@4:giriş', 'panelbas', 'giris-yap'], ['@4:aynı', 'panelkapat'], ['@4:komut', 'sohbetyaz', '/mp dialogue open @p pamuk'], ['@5', 'kutla', 'oyun'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Demirci adında bir diyalog oluştur, içine oyuncuyu adıyla karşılayan bir tepki koy.',
      'Onu giriş düğümü yap, sonra sohbete komutu yazıp aç.',
    ], i: [['@0:diyalog', 'fare', 'panel:+'], ['@0:adıyla', 'fare', 'gorev'], ['@1:sohbete', 'fare', 'sohbetKutusu']]},
    // ---- 2: karaktere bağla ----
    {ad: 'zil', kisim: 'anlat', bolum: 'Karaktere bağla', gosteri: true, adim: 2, kurulum: G2, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Oyuncular komut yazmaz, gidip karaktere tıklar.',
      'Etkileşim tetikleyicisini hatırla, karakterin kapı ziliydi. Zile bu kez script değil, diyalog bağlıyoruz.',
      'Kaydı değiştirince onu yeniden koymayı unutma. Köydeki, eski kalıptan çıktı.',
    ], perde: {gorsel: [
      ...PEN(100, 'Demirhane', 4, [['Hoş geldin. Kılıcın körelmiş.', '@1:diyalog', '@2-6']], {vur: ['@0:tıklar', '@1:diyalog-8', '@2!'], canlilar: [{tur: 'player', x: 0.5, z: 5.8, yon: 180, ad: 'Ayla', bit: '@2:yeniden'}, {tur: 'player', x: 0.5, z: 5.8, yon: 180, ad: 'Ayla', bas: '@2:yeniden+10'}], parcacik: [['@2:yeniden', 'smoke', 0.5, 65, 5.8, 16, 0.4, 1]]}),
      ALTI(100, 780, 840, 'sağ tık', '@0:tıklar', 'sari', '@2-6'), ALTI(100, 780, 840, 'yeniden konur', '@2:yeniden', 'yesil'),
      {t: 'kutu', x: 1170, y: 200, boy: 420, ad: 'zil', r: 'turuncu', gir: '@1-4', goster: '@1-4', deger: [['@1:hatırla', 'script'], ['@1:diyalog', 'diyalog']], not: 'etkileşim tetikleyicisi'},
    ]}},
    {ad: 'canli2', gosteri: true, adim: 2, kurulum: P2, ortam: O2, duzen: 'oyun', on: 0.5, art: 1.8, c: [
      ["Pamuk'un davranış sekmesinde etkileşim tetikleyicisini açıyorum.", null, 0.2],
      ['Diyalog bloğu ekliyorum, listeden de Pamuk diyaloğunu seçiyorum.', null, 0.2],
      ['Kapatıp yeniden koyuyorum. Sağ tık, konuşuyor!', null, 0.3],
    ], i: [
      ['@0-10', 'panelac', 'npcs/pamuk'], ['@0:davranış', 'panelbas', 'sekme/5'], ['@0:etkileşim', 'panelbas', 'alan/etkilesim'], ['@1:diyalog', 'panelbas', 'blok+'], ['@1:bloğu', 'panelbas', 'tur/dialogue'], ['@1:listeden', 'panelsec', 'alan/ad', 'pamuk'], ['@1!', 'panelbas', 'bitti'],
      ['@2:kapatıp', 'panelkapat'], ['@2:koyuyorum', 'panelbas', 'cagir/pamuk'], ['@2:koyuyorum', 'kamera', TAVUK, 0.8, GOZ], ['@2:sağ', 'panelbas', 'npc/pamuk'], ['@2:konuşuyor', 'kutla', 'oyun'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      "Sıra sende. Ayla'ya sağ tıklanınca demirci diyaloğu açılsın.",
      'Bağlayınca onu yeniden koy ve konuş.',
    ], i: [['@0:sağ', 'fare', 'panel:sekme/5'], ['@1:yeniden', 'fare', 'panel:cagir/ayla'], ['@1:konuş', 'fare', 'panel:npc/ayla']]},
    // ---- 3: yanıtlar ----
    {ad: 'dallar', kisim: 'anlat', bolum: 'İki yanıt', gosteri: true, adim: 3, kurulum: G3, duzen: 'tahta', on: 0.6, art: 1.4, c: [
      'Şimdi söz sırası oyuncuda. Onun seçebileceği cümle, yanıt düğümüdür.',
      'Yol ayrımı gibi düşün. Sözün altına kaç yanıt bağlarsan, ekranda o kadar satır çıkar.',
      'Seçilen yanıtın altında yeni bir söz varsa konuşma sürer.',
      'Altı boşsa konuşma kapanır. Vedalaşma satırı budur.',
      'Ok yukarıdan aşağı iner. Üstteki kutunun yuvarlağına, sonra alttaki kutuya basarsın.',
    ], perde: {gorsel: [
      DUG(960, 0, 'Hoş geldin. Kılıcın körelmiş.', 'mavi', 4), DUG(600, 1, 'Kılıcım yok ki.', 'yesil', '@0:cümle'), DUG(1320, 1, 'Sonra gelirim.', 'yesil', '@1:kaç'),
      DUG(600, 2, 'Al, bununla başla.', 'mavi', '@2:söz'), ALTI(300, 600, 760, 'sürer', '@2:sürer', 'yesil', '@4-6'), DUG(1320, 2, 'konuşma biter', 'pembe', '@3:kapanır'),
      {t: 'etiket', x: 600, y: 335, yer: 'sag', uzak: 40, punto: 44, yazi: '1. yuvarlağa', r: 'sari', an: '@4:yuvarlağına'}, {t: 'etiket', x: 336, y: 435, yer: 'sol', uzak: 34, punto: 44, yazi: '2. kutuya', r: 'sari', an: '@4:alttaki'},
    ]}},
    {ad: 'canli3', gosteri: true, adim: 3, kurulum: P3, duzen: 'oyun', on: 0.5, art: 1.8, c: [
      ["Pamuk'un sözünü seçip bir yanıt ekliyorum. Al sana ekmek.", null, 0.2],
      ['Sözün altındaki yuvarlağa, sonra yanıta basıyorum. Ok kuruldu.', null, 0.2],
      ['İkinci yanıt, ekmeğim yok. Bunu da bağlıyorum, altı boş kalıyor.', null, 0.2],
      ["Ekmek yanıtının altına da Pamuk'un yeni sözü geliyor.", null, 0.2],
      ['Kapatıp konuşuyorum. İki satır çıktı! Ekmeği verdim, konuşma sürüyor.', null, 0.3],
    ], i: [
      ['@0-12', 'panelac', 'dialogues/pamuk'], ['@0:sözünü', 'panelbas', 'dugum/1'], ['@0:yanıt', 'panelbas', 'dugum+'], ['@0:ekliyorum', 'panelbas', 'dugumtur/yanit'], ['@0:sana', 'panelyaz', 'alan/metin', EKMEK],
      ['@1:yuvarlağa', 'panelbas', 'cikis/1'], ['@1:basıyorum', 'panelbas', 'dugum/2'],
      ['@2:ikinci', 'panelbas', 'dugum/1'], ['@2:yanıt', 'panelbas', 'dugum+'], ['@2:yanıt+8', 'panelbas', 'dugumtur/yanit'], ['@2:ekmeğim', 'panelyaz', 'alan/metin', YOK], ['@2:bağlıyorum', 'panelbas', 'cikis/1'], ['@2:altı', 'panelbas', 'dugum/3'],
      ['@3:ekmek', 'panelbas', 'dugum/2'], ['@3:altına', 'panelbas', 'dugum+'], ['@3:altına+8', 'panelbas', 'dugumtur/tepki'], ['@3:yeni', 'panelyaz', 'alan/metin', LEZIZ], ['@3!', 'panelbas', 'cikis/2'], ['@3!', 'panelbas', 'dugum/4'],
      ['@4:kapatıp', 'panelkapat'], ['@4:kapatıp', 'kamera', TAVUK, 0.8, GOZ], ['@4:konuşuyorum', 'panelbas', 'npc/pamuk'], ['@4:ekmeği', 'panelbas', 'yanit/0'], ['@4:sürüyor', 'kutla', 'oyun'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      "Sıra sende. Oyuncu kılıcım yok ki diyebilsin, bu yanıt Ayla'nın yeni bir sözüne gitsin.",
      'Öbür yanıtın altı boş kalsın, konuşmayı kapatsın.',
    ], i: [['@0:yanıt', 'fare', 'panel:dugum+'], ['@0:ayla', 'fare', 'gorev'], ['@1:kapatsın', 'fare', 'panel:npc/ayla']]},
    // ---- 4: tetikleyici düğümü ----
    {ad: 'is', kisim: 'anlat', bolum: 'Söz değil, iş', gosteri: true, adim: 4, kurulum: G4, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Ayla, al bununla başla diyor ama elin boş. Söz, kendi başına bir şey vermez.',
      'İşi tetikleyici düğümü yapar. İçinde bildiğin bloklar var, eşya, durum, ses, komut.',
      'Yanıtın altına onu da bağlarsın. İki kutu sırayla çalışır, hem söz gelir hem kılıç.',
      'Bir tuzak var. Bu konuşmayı Ayla açtı, o yüzden özne o. Sen değilsin.',
      "Hedef özne kalırsa kılıç Ayla'ya gitmeye çalışır ve kaybolur. Hedefi oyuncu yap.",
    ], perde: {gorsel: [
      ...PEN(100, 'Demirhane', 4, [['Al, bununla başla.', '@0:bununla', '@1-6', 'sari']], {}, '@1-6'), {t: 'buyuk', x: 960, w: 860, y: 350, yazi: 'elin boş', punto: 140, r: 'pembe', an: '@0:elin', son: '@1-6'},
      {t: 'kagit', x: 560, y: 120, w: 800, baslik: 'Tetikleyici düğümü', gir: '@1-2', goster: '@1-2', gizle: '@2-8', isler: [['Eşya', '@1:eşya'], ['Durum', '@1:durum'], ['Ses', '@1:ses'], ['Komut', '@1:komut']]},
      DUG(960, 0, 'Oyuncu: Kılıcım yok ki.', 'yesil', '@2-2', '@3-6'), DUG(660, 1, 'demir kılıç ver', 'mor', '@2:onu', '@3-6'), DUG(1260, 1, 'Al, bununla başla.', 'mavi', '@2:sırayla', '@3-6'),
      {t: 'kutu', x: 330, y: 250, boy: 430, ad: 'Özne', r: 'pembe', gir: '@3-2', goster: '@3-2', deger: [['@3:özne', 'Ayla'], ['@4:kılıç', 'kılıç'], ['@4:kaybolur', 'yok oldu']], not: 'konuşmayı açan'},
      {t: 'kutu', x: 1160, y: 250, boy: 430, ad: 'Oyuncu', r: 'yesil', gir: '@3:sen-4', goster: '@3:sen-4', deger: [['@3:sen', 'sen'], ['@4:oyuncu', 'kılıç']], not: 'yanıtı seçen'},
    ]}},
    {ad: 'canli4', gosteri: true, adim: 4, kurulum: P4, duzen: 'oyun', on: 0.5, art: 1.8, c: [
      ['Pamuk da teşekkür etsin, ekmeğe karşılık bir tüy versin.', null, 0.2],
      ['Ekmek yanıtını seçip altına tetikleyici ekliyorum ve bağlıyorum.', null, 0.2],
      ['İçine bir eşya bloğu. İşlem ver, eşya tüy, hedef oyuncu.', null, 0.2],
      ['Kapatıp konuşuyorum. Ekmeği verdim, söz de geldi tüy de!', null, 0.3],
    ], i: [
      ['@0-10', 'panelac', 'dialogues/pamuk'], ['@1:ekmek', 'panelbas', 'dugum/2'], ['@1:seçip', 'panelbas', 'dugum+'], ['@1:tetikleyici', 'panelbas', 'dugumtur/tetik'], ['@1:ve', 'panelbas', 'cikis/2'], ['@1:bağlıyorum', 'panelbas', 'dugum/5'],
      ['@2:içine', 'panelbas', 'alan/tetik'], ['@2:eşya', 'panelbas', 'blok+'], ['@2:bloğu', 'panelbas', 'tur/item'], ['@2:işlem', 'panelsec', 'alan/mod', 'ver'], ['@2:tüy', 'panelsec', 'alan/esya/id', 'feather'], ['@2:hedef', 'panelsec', 'alan/hedef', 'player'], ['@2!', 'panelbas', 'bitti'],
      ['@3:kapatıp', 'panelkapat'], ['@3:kapatıp', 'kamera', TAVUK, 0.8, GOZ], ['@3:konuşuyorum', 'panelbas', 'npc/pamuk'], ['@3:ekmeği', 'panelbas', 'yanit/0'], ['@3:söz', 'fare', 'hotbar'], ['@3!', 'kutla', 'oyun'],
    ]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      "Sıra sende. Kılıcım yok ki diyene bir demir kılıç verilsin, Ayla'nın sözü de yerinde kalsın.",
      'Yeni eşya bloğu al işlemi ve özne hedefiyle gelir. İkisini de değiştir.',
    ], i: [['@0:kılıcım', 'fare', 'panel:dugum/2'], ['@0:kılıç', 'fare', 'gorev']]},
    // ---- 5: okundu ve koşul ----
    {ad: 'hafiza', kisim: 'anlat', bolum: 'Seni hatırlasın', gosteri: true, adim: 5, kurulum: G5, duzen: 'tahta', on: 0.6, art: 1.4, c: [
      'Bir sorun var. Aynı oyuncu yüz kere gelse yüz kılıç alır, çünkü Ayla hiçbir şey hatırlamıyor.',
      'Sözün okundu kutusunu işaretlersen, söz göründüğü an oyuncunun defterine bir satır yazılır.',
      'Sonra en başa bir koşul düğümü koyarsın. Kapıdaki görevli gibi deftere bakar, bu oyuncu daha önce okudu mu?',
      'İkili işaretliyse yol ikiye ayrılır. Tutarsa birinci oktan gider, tutmazsa ikinciden.',
      'İlk bağladığın ok, birinci olur. Giriş işareti de artık koşulun üstüne geçer.',
    ], perde: {gorsel: [
      ...PEN(100, 'Demirhane', 4, [['Hoş geldin. Kılıcın körelmiş.', '@0:kere']], {}, '@2-6'), {t: 'kutu', x: 1170, y: 200, boy: 420, ad: 'kılıç', r: 'pembe', gir: 8, goster: 8, gizle: '@1-6', deger: [['@0:oyuncu', '1'], ['@0:kere', '2'], ['@0:yüz#2', '100']]},
      {t: 'kutu', x: 1170, y: 200, boy: 420, ad: 'defter', r: 'yesil', gir: '@1:okundu', goster: '@1:okundu', gizle: '@2-6', deger: [['@1:satır', 'demirci: 1']], not: 'oyuncunun defteri'},
      DUG(960, 0, 'Bu oyuncu daha önce okudu mu?', 'pembe', '@2-2'), {t: 'kutu', x: 750, y: 430, boy: 420, ad: 'defter', r: 'yesil', gir: '@2:kapıdaki', goster: '@2:kapıdaki', gizle: '@3-6', deger: [['@2:bakar', 'demirci: 1']]}, DUG(600, 1, '1. okudu', 'sari', '@3:yol'), DUG(1320, 1, '2. okumadı', 'sari', '@3:yol+10'), DUG(600, 2, 'Yine mi sen?', 'mavi', '@3:birinci'), DUG(1320, 2, 'Hoş geldin.', 'mavi', '@3:ikinciden'),
      {t: 'etiket', x: 960, y: 190, yer: 'ust', uzak: 40, punto: 50, yazi: 'giriş', r: 'yesil', an: '@4:giriş'},
    ]}},
    {ad: 'canli5', gosteri: true, adim: 5, kurulum: P5, duzen: 'oyun', on: 0.5, art: 1.8, c: [
      ["Pamuk'un iki sözü hazır. İlkinde okundu kutusunu işaretliyorum.", null, 0.2],
      ['Bir koşul ekleyip ikili yapıyorum. İçine diyalog bloğu, kimliği Pamuk, hedefi oyuncu.', null, 0.2],
      ['İlk ok tanıdık söze, ikincisi ilk karşılamaya. Girişi de koşula veriyorum.', null, 0.2],
      ['Kapatıp konuşuyorum. Sen kimsin, dedi. Defterime de bir satır düştü.', null, 0.3],
      ['Konuşmayı bitirip bir daha tıklıyorum. Tanıdı beni!', null, 0.3],
    ], i: [
      ['@0-10', 'panelac', 'dialogues/pamuk'], ['@0:ilkinde', 'panelbas', 'dugum/1'], ['@0:okundu', 'panelbas', 'alan/okundu'],
      ['@1:koşul', 'panelbas', 'dugum+'], ['@1:ekleyip', 'panelbas', 'dugumtur/kosul'], ['@1:ikili', 'panelbas', 'alan/ikili'], ['@1:içine', 'panelbas', 'alan/kosul'], ['@1:diyalog', 'panelbas', 'blok+'], ['@1:bloğu', 'panelbas', 'tur/dialogue'], ['@1:kimliği', 'panelsec', 'alan/id', 'pamuk'], ['@1:hedefi', 'panelsec', 'alan/hedef', 'player'], ['@1!', 'panelbas', 'bitti'],
      ['@2:ok', 'panelbas', 'cikis/3'], ['@2:tanıdık', 'panelbas', 'dugum/2'], ['@2:ikincisi', 'panelbas', 'cikis/3'], ['@2:karşılamaya', 'panelbas', 'dugum/1'], ['@2:girişi', 'panelbas', 'dugum/3'], ['@2:koşula', 'panelbas', 'giris-yap'],
      ['@3:kapatıp', 'panelkapat'], ['@3:kapatıp', 'kamera', TAVUK, 0.8, GOZ], ['@3:konuşuyorum', 'panelbas', 'npc/pamuk'], ['@3:defterime', 'fare', 'defter'], ['@4:bitirip', 'panelbas', 'konusma/kapat'], ['@4:tıklıyorum', 'panelbas', 'npc/pamuk'], ['@4:tanıdı', 'kutla', 'oyun'],
    ]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende, bu biraz uzun. Karşılamayı okundu yap, en başa da ikili bir koşul koy.',
      'Daha önce okuyan yine mi sen sözünü görsün, ilk kez gelen eski karşılamayı. Takılırsan ipucu düğmesi sıradaki işi söyler.',
    ], i: [['@0:karşılamayı', 'fare', 'panel:dugum/1'], ['@0:koşul', 'fare', 'panel:dugum+'], ['@1:yine', 'fare', 'panel:dugum/6'], ['@1:karşılamayı', 'fare', 'panel:dugum/1']]},
    {ad: 'soru', bolum: 'Kısa soru', soru: 6, duzen: 'soru', c: ['Kısa bir soru. Bir arkadaşının karakteri susuyor, hata da yok. İlk neye bakarsın?']},
    {ad: 'sira7', bolum: 'Hangi düğüm', gorev: 7, duzen: 'soru', c: [
      "Şimdi hızlı bir oyun. Ayla'nın konuşması büyüyor, dört isteği doğru düğüme taşı.",
    ], i: [['@0:dört', 'fare', 'parca-0'], ['@0:düğüme', 'fare', 'kutu-0']]},
    // ---- 8: gizli yanıt ----
    {ad: 'kapi', kisim: 'anlat', bolum: 'Zor hali: gizli yanıt', gosteri: true, adim: 8, kurulum: G8, duzen: 'tahta', on: 0.6, art: 1.4, c: [
      'Son iş, gizli bir yanıt. Anahtarı olan fazladan bir satır görecek, olmayanın haberi bile olmayacak.',
      'İkili kapalıyken koşul, tek bir kapıdır. Tutarsa altındakiler geçer, tutmazsa kapı kapalı kalır.',
      'O yüzden yanıtı sözün altına değil, bu kapının altına koyarsın.',
      'Eşya bloğunda yer olarak envanteri seç. Elde seçersen çantadaki anahtar sayılmaz.',
    ], perde: {gorsel: [
      ...PEN(100, 'Anahtarı var', 4, [['Bodrumdan sesler geliyor.', 10], ['1  Sonra gelirim.', 16, null, 'yesil'], ['2  Bodrumu aç.', '@0:fazladan', null, 'sari']], {elde: [[0, 'tripwire_hook']]}, '@1-6'),
      ...PEN(1040, 'Anahtarı yok', '@0:olmayanın-6', [['Bodrumdan sesler geliyor.', '@0:olmayanın'], ['1  Sonra gelirim.', '@0:olmayanın+6', null, 'yesil']], {}, '@1-6'),
      DUG(960, 0, 'Bodrumdan sesler geliyor.', 'mavi', '@1-2', '@3-6'), DUG(620, 1, 'Sonra gelirim.', 'yesil', '@1-2', '@3-6'), DUG(1300, 1, 'Anahtarı var mı?', 'pembe', '@1:koşul', '@3-6'), DUG(1300, 2, 'geçer', 'yesil', '@1:geçer', '@1:tutmazsa-4'), DUG(1300, 2, 'kapalı', 'turuncu', '@1:tutmazsa+4', '@2:kapının-8'), DUG(1300, 2, 'Bodrumu aç.', 'yesil', '@2:kapının', '@3-6'),
      ALTI(1000, 600, 760, 'yalnız tutarsa görünür', '@2:altına#2', 'sari', '@3-6'),
      {t: 'kutu', x: 330, y: 280, boy: 430, ad: 'çanta', r: 'yesil', gir: '@3-2', goster: '@3-2', deger: [['@3:envanteri', 'anahtar']], not: 'Envanter'}, {t: 'kutu', x: 1160, y: 280, boy: 430, ad: 'el', r: 'pembe', gir: '@3:envanteri+20', goster: '@3:envanteri+20', deger: [['@3:elde', 'boş']], not: 'Elde'},
    ]}},
    {ad: 'canli8', gosteri: true, adim: 8, kurulum: P8, ortam: O8, duzen: 'oyun', on: 0.5, art: 1.8, c: [
      ["Pamuk'un da gizli yanıtı olsun. Sözün altına bir koşul koyup bağlıyorum, ikili kapalı kalıyor.", null, 0.2],
      ['İçinde eşya bloğu. Ekmek, yer envanter, hedef oyuncu.', null, 0.2],
      ['Yanıt da koşulun altına geliyor. Al sana ekmek.', null, 0.2],
      ['Çantamda bir ekmek var. Konuşuyorum, gizli satır çıktı!', null, 0.3],
    ], i: [
      ['@0-12', 'panelac', 'dialogues/pamuk'], ['@0:sözün', 'panelbas', 'dugum/1'], ['@0:altına', 'panelbas', 'dugum+'], ['@0:koşul', 'panelbas', 'dugumtur/kosul'], ['@0:koyup', 'panelbas', 'cikis/1'], ['@0:bağlıyorum', 'panelbas', 'dugum/3'], ['@0:ikili', 'fare', 'panel:alan/ikili'],
      ['@1:içinde', 'panelbas', 'alan/kosul'], ['@1:eşya', 'panelbas', 'blok+'], ['@1:bloğu', 'panelbas', 'tur/item'], ['@1:ekmek', 'panelsec', 'alan/esya/id', 'bread'], ['@1:envanter', 'panelsec', 'alan/yer', 'inventory'], ['@1:hedef', 'panelsec', 'alan/hedef', 'player'], ['@1!', 'panelbas', 'bitti'],
      ['@2:yanıt', 'panelbas', 'dugum+'], ['@2:koşulun', 'panelbas', 'dugumtur/yanit'], ['@2:al', 'panelyaz', 'alan/metin', EKMEK], ['@2!', 'panelbas', 'cikis/3'], ['@2!', 'panelbas', 'dugum/4'],
      ['@3', 'panelkapat'], ['@3', 'kamera', TAVUK, 0.8, GOZ], ['@3:ekmek', 'fare', 'hotbar'], ['@3:konuşuyorum', 'panelbas', 'npc/pamuk'], ['@3:çıktı', 'kutla', 'oyun'],
    ]},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      "Sıra sende. Bodrumu aç yanıtını yalnız envanterinde anahtar olan görsün, seçince de Ayla bir şey desin.",
      'Sonra gelirim satırı herkese açık kalsın. Anahtar şu an çantanda.',
    ], i: [['@0:bodrumu', 'fare', 'gorev'], ['@1:sonra', 'fare', 'panel:dugum/3'], ['@1:anahtar', 'fare', 'hotbar']]},
    {ad: 'sira9', bolum: 'Kendi oyununda', gorev: 9, duzen: 'soru', c: [
      'Şimdi kendi dünyanda, dört madde var. Dene ve tutanı işaretle. Oyunun yanında değilse geç, sonra dönersin.',
    ], i: [['@0:dört', 'fare', 'madde-0'], ['@0:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 8, kurulum: G8, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Tepki karakterin sözü, yanıt oyuncunun cümlesidir.',
      'Girişi olmayan diyalog açılmaz, kimse de söylemez.',
      'Tetikleyici iş yapar, hedefi oyuncu.',
      'Okundu deftere yazar, koşul deftere bakar.',
      'Gizli yanıt, koşulun altında durur.',
    ], perde: {gorsel: OZET([['Tepki karakterin, yanıt oyuncunun.', '@0:tepki'], ['Girişi yoksa açılmaz.', '@1'], ['Tetikleyici iş yapar, hedefi Oyuncu.', '@2'], ['Okundu yazar, koşul bakar.', '@3'], ['Gizli yanıt koşulun altında.', '@4']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Ayla konuşuyor, veriyor, hatırlıyor. Eline sağlık! Sıradaki derste düdüğü çalınca koşup gelen bir yol arkadaşı yapıyoruz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [
        {ad: 'k1-ekle', bitti: {kod: '"demirci":\\{'}}, {ad: 'k1-dugum', bitti: {kod: '"tur":"tepki"'}}, {ad: 'k1-metin', bitti: {kod: '"tur":"tepki"[^}]*"metin":"[^"]'}}, {ad: 'k1-kalip', bitti: {kod: '\\$\\{player_name\\}'}},
        {ad: 'k1-giris', bitti: {kod: '"ana":\\d'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k1-komut', bitti: {yapti: '^komut:/?mp dialogue open .*demirci'}},
      ],
      durum: [
        {neden: 'demirci adında bir diyalog yok', kod: '"dialogues":\\{"', ad: 's1-ad'}, {neden: 'demirci adında bir diyalog yok', ad: 's1-yok'}, {kod: '"tur":"yanit"', yok: '"tur":"tepki"', ad: 's1-yanit'}, {kod: '"dugum":\\[\\{', yok: '"tur":"tepki"', ad: 's1-baskatur'},
        {neden: 'sözü yazılmış', kod: '"tur":"tepki"', ad: 's1-sozsuz'}, {neden: 'sözü yazılmış', ad: 's1-bos'}, {neden: 'Giriş düğümü işaretlenmemiş', ad: 's1-girissiz'}, {neden: 'Giriş düğümü bir Tepki olmalı', ad: 's1-giristur'},
        {neden: 'Oyuncunun adı yok', kod: 'player.?name', ad: 's1-kalip'}, {neden: 'Oyuncunun adı yok', ad: 's1-adsiz'}, {neden: 'Sohbete /mp dialogue open', ad: 's1-komut', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false,
      kilavuz: [
        {ad: 'k2-sekme', bitti: [{panel: 'alan/etkilesim'}, {panel: 'blok+'}, {kod: ZIL + '"tur":"dialogue"'}]}, {ad: 'k2-ac', bitti: [{panel: 'blok+'}, {kod: ZIL + '"tur":"dialogue"'}]}, {ad: 'k2-blok', bitti: {kod: ZIL + '"tur":"dialogue"'}}, {ad: 'k2-sec', bitti: {kod: ZIL + '"tur":"dialogue"[^}]*"ad":"demirci"'}},
        {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k2-koy', bitti: {yapti: '^cagir:ayla'}}, {ad: 'k2-konus', bitti: {yapti: '^npc:konus:ayla$'}},
      ],
      durum: [
        {kod: '"demirci":\\{"ana":null', ad: 's2-giris'}, {neden: "Tetikleyicide demirci'yi açan", kod: ZIL + '"tur":"dialogue"', ad: 's2-secilmedi'}, {neden: "Tetikleyicide demirci'yi açan", kod: ZIL + '"tur":"command"', ad: 's2-komut'}, {neden: "Tetikleyicide demirci'yi açan", ad: 's2-tur'},
        {neden: 'Etkileşim tetikleyicisi boş', kod: '"tur":"dialogue"', ad: 's2-yer'}, {neden: 'Etkileşim tetikleyicisi boş', ad: 's2-bos'}, {neden: 'Dünyadaki Ayla konuşmayı açmadı', ad: 's2-eski', iyi: true}, {neden: "Ayla'ya sağ tıkla", ad: 's2-konus', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false,
      kilavuz: [
        {ad: 'k3-yanit', bitti: {kod: '"tur":"yanit"'}}, {ad: 'k3-metin', bitti: {kod: '[Kk]ılıcım yok'}}, {ad: 'k3-bag', bitti: {kod: BAG + '\\[1,\\d'}}, {ad: 'k3-iki', bitti: {kod: '"tur":"yanit".*"tur":"yanit"'}}, {ad: 'k3-ikimetin', bitti: {kod: '"tur":"yanit"[^}]*"metin":"[^"].*"tur":"yanit"[^}]*"metin":"[^"]'}},
        {ad: 'k3-ikibag', bitti: {kod: BAG + '\\[1,\\d[^"]*\\[1,\\d'}}, {ad: 'k3-soz', bitti: {kod: '"tur":"tepki".*"tur":"tepki"[^}]*"metin":"[^"]'}}, {ad: 'k3-sozbag', bitti: {kod: BAG + '\\[[2-9],\\d'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k-konus', bitti: {yapti: '^npc:konus:ayla$'}}, {ad: 'k3-sec', bitti: {yapti: '^yanit:demirci:'}},
      ],
      durum: [
        {neden: 'Diyalog açılmadı', ad: 's3-giris'}, {neden: 'Ekranda yanıt yok|tek yanıt var', kod: BAG + '\\[[2-9],1\\]', ad: 's3-ters'}, {neden: 'Ekranda yanıt yok', kod: '"tur":"tepki".*"tur":"tepki"', yok: '"tur":"yanit"', ad: 's3-tepki'}, {neden: 'Ekranda yanıt yok', kod: '"tur":"yanit"', ad: 's3-bagsiz'}, {neden: 'Ekranda yanıt yok', ad: 's3-yanitsiz'},
        {neden: 'Yanıtlar arasında', kod: '"tur":"yanit"[^}]*"metin":""', ad: 's3-bosyazi'}, {neden: 'Yanıtlar arasında', ad: 's3-yazi'}, {neden: 'tek yanıt var', kod: '"tur":"yanit".*"tur":"yanit"', ad: 's3-tekbag'}, {neden: 'tek yanıt var', ad: 's3-tek', iyi: true},
        {neden: 'konuşmayı kapatıyor|aynı söze', kod: '"no":([2-9]),"tur":"tepki".*' + BAG + '\\[1,\\1\\]', ad: 's3-yanlisok'}, {neden: 'aynı söze dönüyor', ad: 's3-donuyor'}, {neden: 'Bu yanıt konuşmayı kapatıyor', kod: '"tur":"tepki".*"tur":"tepki"', ad: 's3-sozbag'}, {neden: 'Bu yanıt konuşmayı kapatıyor', ad: 's3-sozsuz', iyi: true},
        {neden: 'Hiçbir yanıt konuşmayı kapatmıyor', ad: 's3-kapanmaz'}, {neden: 'bir yanıt seç', ad: 's3-sec', iyi: true},
      ],
    },
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false,
      kilavuz: [
        {ad: 'k4-ekle', bitti: {kod: '"tur":"tetik"'}}, {ad: 'k4-bag', bitti: {kod: BAG + '\\[\\d,5\\]'}}, {ad: 'k4-blok', bitti: {kod: '"tetik":\\[\\{"tur":"item"'}}, {ad: 'k4-ver', bitti: {kod: '"mod":"ver"'}}, {ad: 'k4-esya', bitti: {kod: 'iron_sword'}}, {ad: 'k4-hedef', bitti: {kod: '"hedef":"(player|object)"'}},
        {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k-konus', bitti: {yapti: '^npc:konus:ayla$'}}, {ad: 'k4-sec', bitti: {yapti: '^yanit:demirci:2$'}},
      ],
      durum: [
        {neden: 'Diyalog açılmadı', ad: 's3-giris'}, {neden: 'Sonra gelirim diyen de', kod: BAG + '\\[1,5\\]', ad: 's4-ilksoz'}, {neden: 'Sonra gelirim diyen de', ad: 's4-obur'}, {neden: 'kılıç gelmedi', kod: '"tur":"tetik"', yok: BAG + '\\[\\d,5\\]', ad: 's4-bagsiz'}, {neden: 'kılıç gelmedi', kod: '"tetik":\\[\\]', ad: 's4-bos'},
        {neden: 'kılıç gelmedi', kod: '"tur":"item"[^}]*"mod":"al"', ad: 's4-al'}, {neden: 'kılıç gelmedi', kod: '"mod":"ver"[^\\]]*"hedef":"subject"', ad: 's4-ozne'}, {neden: 'kılıç gelmedi', kod: '"mod":"ver"', ad: 's4-esya'}, {neden: 'kılıç gelmedi', kod: '"tetik":\\[\\{', ad: 's4-tur'}, {neden: 'kılıç geldi, bir olmalı', ad: 's4-cok'},
        {neden: 'Ayla bir şey demiyor', ad: 's4-soz'}, {neden: 'kılıç gelmedi', ad: 's4-yok'}, {neden: 'yanıtını seç', ad: 's4-dene', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false,
      kilavuz: [
        {ad: 'k5-okundu', bitti: {kod: '"no":1,"tur":"tepki"' + IC + '"okundu":true'}}, {ad: 'k5-kosul', bitti: {kod: '"tur":"kosul"'}}, {ad: 'k5-ikili', bitti: {kod: '"ikili":true'}}, {ad: 'k5-blok', bitti: [{kod: '"tur":"dialogue","degil"'}, {kod: 'dialogue_read'}]}, {ad: 'k5-id', bitti: [{kod: '"degil":[^}]*"id":"demirci"'}, {kod: 'dialogue_read'}]},
        {ad: 'k5-hedef', bitti: [{kod: '"degil":[^}]*"hedef":"(player|object)"'}, {kod: 'dialogue_read'}]}, {ad: 'k5-bir', bitti: {kod: BAG + '\\[7,6\\]'}}, {ad: 'k5-iki', bitti: {kod: BAG + '\\[7,6\\],\\[7,1\\]'}}, {ad: 'k5-giris', bitti: {kod: '"ana":7'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k-konus', bitti: {yapti: '^npc:konus:ayla$'}}, {ad: 'k5-bitir', bitti: {yapti: '^konusma:kapandi:demirci$'}},
      ],
      durum: [
        {neden: 'İlk kez gelen oyuncu', kod: '"bloklar":\\[\\]', ad: 's5-boskosul'}, {neden: 'İlk kez gelen oyuncu', kod: BAG + '\\[7,1\\],\\[7,6\\]', ad: 's5-ters'}, {neden: 'İlk kez gelen oyuncu', ad: 's5-yanlissoz'}, {neden: 'Diyalog açılmadı', kod: '"tur":"kosul"' + IC + '"ikili":false', ad: 's5-ikilisiz'},
        {neden: 'Diyalog açılmadı', kod: '"ana":7', ad: 's5-tekok'}, {neden: 'Diyalog açılmadı', ad: 's5-girisyok'}, {neden: 'defterde dialogue\\.demirci yok', kod: '"okundu":true,"isaret":"[^"]', ad: 's5-isaret'}, {neden: 'defterde dialogue\\.demirci yok', ad: 's5-okunmadi'},
        {neden: 'İkinci gelişte de', kod: '"ana":7.*"tur":"dialogue","degil":[^}]*"id":""', ad: 's5-secilmedi'}, {neden: 'İkinci gelişte de', kod: '"ana":7.*"degil":[^}]*"hedef":"subject"', ad: 's5-ozne'}, {neden: 'İkinci gelişte de', kod: '"tur":"kosul"', yok: '"ana":7', ad: 's5-giris'},
        {neden: 'İkinci gelişte de', kod: '"tur":"kosul"', ad: 's5-tutmuyor'}, {neden: 'İkinci gelişte de', ad: 's5-kosulsuz', iyi: true}, {neden: 'konuşmayı bitir', ad: 's5-konus', iyi: true},
      ],
    },
    6: {soru: ['s6-dogru', 's6-numara', 's6-yaratici'], ipucu: ['s6-ipucu']},
    7: {dogru: ['s7-dogru'], ipucu: ['s7-ipucu'], tasi: {0: 's7-hava', 1: 's7-is', 2: 's7-para', 3: 's7-defter'}},
    8: {
      dogru: ['s8-dogru'], goster: 's8-goster', baska: false,
      kilavuz: [
        {ad: 'k8-kosul', bitti: {kod: '"tur":"kosul"'}}, {ad: 'k8-bag', bitti: {kod: KNO + '\\[1,\\1\\]'}}, {ad: 'k8-blok', bitti: {kod: '"tur":"item"'}}, {ad: 'k8-esya', bitti: {kod: '"esya":\\{"id":"tripwire_hook"'}}, {ad: 'k8-yer', bitti: {kod: '"yer":"inventory"'}}, {ad: 'k8-hedef', bitti: {kod: '"hedef":"(player|object)"'}},
        {ad: 'k8-yanit', bitti: {kod: '[Bb]odrumu aç'}}, {ad: 'k8-yanitbag', bitti: {kod: KNO + '\\[\\1,\\d'}}, {ad: 'k8-soz', bitti: {kod: '"tur":"tepki".*"tur":"tepki"[^}]*"metin":"[^"]'}}, {ad: 'k8-sozbag', bitti: {kod: GNO + '\\[\\1,\\d'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k-konus', bitti: {yapti: '^npc:konus:ayla$'}}, {ad: 'k8-sec', bitti: {yapti: '^yanit:demirci:[^3]'}},
      ],
      durum: [
        {neden: 'Diyalog açılmadı', ad: 's3-giris'}, {neden: 'Anahtarı olmayan da', kod: GNO + '\\[1,\\1\\]', ad: 's8-herkes'}, {neden: 'Anahtarı olmayan da', kod: '"bloklar":\\[\\]', ad: 's8-boskosul'}, {neden: 'Anahtarı olmayan da', ad: 's8-ters'},
        {neden: 'hiç yanıtı kalmadı', ad: 's8-kimse'}, {neden: 'seçilince konuşma kapanıyor', ad: 's8-kapandi', iyi: true}, {neden: 'satırını görmüyor', kod: '"tur":"kosul"', yok: KNO + '\\[1,\\1\\]', ad: 's8-kosulbag'}, {neden: 'satırını görmüyor', kod: '"tur":"item"[^}]*"esya":\\{"id":""', ad: 's8-esya'},
        {neden: 'satırını görmüyor', kod: '"tur":"item".*"hedef":"subject"', ad: 's8-ozne'}, {neden: 'satırını görmüyor', kod: '"yer":"equipment"', ad: 's8-ekipman'}, {neden: 'satırını görmüyor', kod: 'Bodrumu aç', ad: 's8-yanitbag'}, {neden: 'satırını görmüyor', kod: '"tur":"yanit".*"tur":"yanit"', ad: 's8-yazi'}, {neden: 'satırını görmüyor', kod: '"tur":"kosul"', ad: 's8-yanitsiz', iyi: true}, {neden: 'satırını görmüyor', ad: 's8-yok'},
        {neden: 'satırını seç', kod: '"yer":"held"', ad: 's8-elde'}, {neden: 'satırını seç', ad: 's8-konus', iyi: true},
      ],
    },
    9: {dogru: ['s9-dogru']},
  },
  tepki: {
    // Ortak adımlar
    'k-kapat': {c: ['Panel tarafı tamam. Kapat düğmesine bas, kendisi kaydolur.'], i: ISARET('panel:kapat', '@0:kapat')},
    'k-konus': {c: ["Diyalog hazır. Şimdi Ayla'ya sağ tıkla."], i: ISARET('panel:npc/ayla', '@0:ayla')},
    's3-giris': {c: ['Konuşma hiç açılmadı, giriş işareti başka bir kutuya geçmiş. İlk sözü seç ve giriş düğümü yap.'], i: [['@0:ilk', 'fare', 'panel:panelAc'], ['@0:ilk', 'fare', 'panel:dugum/1'], ['@0:giriş#2', 'fare', 'panel:giris-yap']]},
    // 1: ilk söz
    's1-dogru': {c: ['Ekran karardı ve Ayla konuştu. İlk diyaloğun çalışıyor!'], i: [['@0', 'kutla', 'oyun']]},
    'k1-ekle': {c: ['Diyaloglar bölümünde ekle düğmesine bas. Adı demirci olsun.'], i: [['@0:diyaloglar', 'fare', 'panel:panelAc'], ...ISARET('panel:+', '@0:ekle')]},
    'k1-dugum': {c: ['Diyalog açıldı ama içi boş. Düğüm ekle düğmesine bas, tepkiyi seç.'], i: [['@0:düğüm', 'fare', 'panel:panelAc'], ...ISARET('panel:dugum+', '@0:düğüm')]},
    'k1-metin': {c: ["Tepki kutusu hazır. İçerik alanına Ayla'nın sözünü yaz."], i: [['@0:tepki', 'fare', 'panel:dugum/1'], ...ISARET('panel:alan/metin', '@0:içerik')]},
    'k1-kalip': {c: [['Söz hazır. Oyuncunun adı çıkacak yere ${player_name} yaz.', 'Söz hazır. Oyuncunun adı çıkacak yere görevdeki kalıbı yaz. Dolar işaretiyle başlıyor.']], i: [['@0:söz', 'fare', 'panel:dugum/1'], ...ISARET('panel:alan/metin', '@0:adı')]},
    'k1-giris': {c: ['Sözü güzel oldu. Şimdi kutu seçiliyken giriş düğümü yap düğmesine bas.'], i: [['@0:kutu', 'fare', 'panel:dugum/1'], ...ISARET('panel:giris-yap', '@0:giriş')]},
    'k1-komut': {c: [['Diyalog hazır. Sohbete /mp dialogue open @p demirci yaz.', 'Diyalog hazır. Sohbet kutusuna görevde yazan komutu yaz.']], i: ISARET('sohbetKutusu', '@0:sohbet')},
    's1-ad': {c: ['Bir diyalog var ama adı farklı. Komut onu demirci diye arıyor, adlandır düğmesiyle düzelt.'], i: [['@0:adlandır', 'fare', 'panel:panelAc'], ['@0:adlandır', 'fare', 'panel:adlandir']]},
    's1-yok': {c: ['Listede daha diyalog yok. Paneli açıp ekle düğmesine bas, adını demirci koy.'], i: [['@0:paneli', 'fare', 'panel:panelAc'], ['@0:ekle', 'fare', 'panel:+']]},
    's1-yanit': {c: ["Yanıt oyuncunun cümlesidir. Burada Ayla konuşuyor, kutuyu kaldırıp bir tepki ekle."], i: [['@0:kutuyu', 'fare', 'panel:panelAc'], ['@0:kutuyu', 'fare', 'panel:dugum-sil']]},
    's1-baskatur': {c: ['Bu kutu söz söylemez, başka bir iş yapar. Karakterin sözü için bir tepki ekle.'], i: [['@0:tepki', 'fare', 'panel:panelAc'], ['@0:tepki', 'fare', 'panel:dugum+']]},
    's1-sozsuz': {c: ['Tepki kutusu duruyor ama içi boş. Kutuyu seçip içerik alanına bir söz yaz.'], i: [['@0:kutuyu', 'fare', 'panel:panelAc'], ['@0:kutuyu', 'fare', 'panel:dugum/1']]},
    's1-bos': {c: ['Diyalog var, konuşacak kutusu yok. Düğüm ekle, tepki.'], i: [['@0:düğüm', 'fare', 'panel:panelAc'], ['@0:düğüm', 'fare', 'panel:dugum+']]},
    's1-girissiz': {c: ['Söz hazır ama kapısı yok, bu yüzden açılmaz. Kutuyu seç ve giriş düğümü yap.'], i: [['@0:kutuyu', 'fare', 'panel:panelAc'], ['@0:kutuyu', 'fare', 'panel:dugum/1'], ['@0:giriş', 'fare', 'panel:giris-yap']]},
    's1-giristur': {c: ['Giriş işareti söz söylemeyen bir kutuda. İşareti tepki kutusuna taşı.'], i: [['@0:tepki', 'fare', 'panel:panelAc'], ['@0:tepki', 'fare', 'panel:dugum/1']]},
    's1-kalip': {c: [['Kalıbın bir işareti eksik, o yüzden yazı gibi göründü. Tam hali ${player_name}.', 'Kalıbın bir işareti eksik, o yüzden yazı gibi göründü. Dolar, süslü parantez, ad, yine süslü parantez.']], i: [['@0:tam', 'fare', 'panel:panelAc'], ['@0:tam', 'fare', 'panel:dugum/1']]},
    's1-adsiz': {c: [['Güzel bir selam, ama herkese aynı. Sözün içine ${player_name} ekle.', 'Güzel bir selam, ama herkese aynı. Sözün içine görevdeki ad kalıbını ekle.']], i: [['@0:sözün', 'fare', 'panel:panelAc'], ['@0:sözün', 'fare', 'panel:dugum/1']]},
    's1-komut': {c: [['Diyalog hazır! Sohbete /mp dialogue open @p demirci yaz.', 'Diyalog hazır! Sohbet kutusuna görevde yazan komutu yaz.']], i: ISARET('sohbetKutusu', '@0:sohbet')},
    's1-goster': {gosteri: true, kurulum: G1, panel: 'dialogues', c: [
      ['Ekle düğmesi, ad demirci, tamam.', null, 0.2], ['Düğüm ekle, tepki. Sözünü yazıyorum.', null, 0.2], ['Kutu seçili, giriş düğümü yapıyorum.', null, 0.2], ['Kapatıp komutla açıyorum. Ayla konuştu!', null, 0.2],
    ], i: [
      ['@0', 'panelbas', '+'], ['@0:demirci', 'panelyaz', 'ad', 'demirci'], ['@0:tamam', 'panelbas', 'tamam'], ['@1:düğüm', 'panelbas', 'dugum+'], ['@1:tepki', 'panelbas', 'dugumtur/tepki'], ['@1:yazıyorum', 'panelyaz', 'alan/metin', HOS], ['@2:giriş', 'panelbas', 'giris-yap'],
      ['@3:kapatıp', 'panelkapat'], ['@3:komutla', 'sohbetyaz', '/mp dialogue open @p demirci'],
    ]},
    // 2: karaktere bağla
    's2-dogru': {c: ["Komut yok, kod yok. Ayla'ya kim tıklarsa bu konuşmayı görecek!"], i: [['@0', 'kutla', 'oyun']]},
    'k2-sekme': {c: ["Sağ tık bir davranıştır. Ayla'nın davranış sekmesine geç."], i: [['@0:davranış', 'fare', 'panel:panelAc'], ...ISARET('panel:sekme/5', '@0:davranış#2')]},
    'k2-ac': {c: ['Şimdi etkileşim tetikleyicisini aç.'], i: ISARET('panel:alan/etkilesim', '@0:etkileşim')},
    'k2-blok': {c: ['Ekle düğmesine bas ve diyalog bloğunu seç.'], i: [['@0:ekle', 'fare', 'panel:panelAc'], ['@0:ekle', 'fare', 'panel:alan/etkilesim'], ['@0:ekle', 'fare', 'panel:blok+'], ['@0:diyalog', 'fare', 'panel:tur/dialogue']]},
    'k2-sec': {c: ['Blok hazır. Hangi diyalog olduğunu listeden seç, demirci.'], i: [['@0:hangi', 'fare', 'panel:alan/etkilesim'], ...ISARET('panel:alan/ad', '@0:listeden')]},
    'k2-koy': {c: ["Kayıt tamam. Şimdi Ayla'yı yeniden koy."], i: ISARET('panel:cagir/ayla', '@0:ayla')},
    'k2-konus': {c: ["Ayla yeni kalıptan çıktı. Ona sağ tıkla."], i: ISARET('panel:npc/ayla', '@0:sağ')},
    's2-giris': {c: ['Diyaloğun giriş işareti kalkmış, böyle açılmaz. Diyaloglar bölümünde ilk sözü yeniden giriş yap.'], i: [['@0:diyaloglar', 'fare', 'panel:panelAc'], ['@0:diyaloglar', 'fare', 'panel:bolum/dialogues']]},
    's2-secilmedi': {c: ['Diyalog bloğu var ama hangisini açacağı seçilmemiş. Bloğu açıp listeden demirciyi seç.'], i: [['@0:bloğu', 'fare', 'panel:panelAc'], ['@0:bloğu', 'fare', 'panel:alan/etkilesim']]},
    's2-komut': {c: ['Komut da işe yarar ama hazır bir blok varken yazmaya gerek yok. Onu kaldırıp diyalog bloğu ekle.'], i: [['@0:kaldırıp', 'fare', 'panel:panelAc'], ['@0:kaldırıp', 'fare', 'panel:alan/etkilesim']]},
    's2-tur': {c: ['Zilde başka bir blok var, o diyalog açmaz. Onu kaldırıp diyalog bloğunu ekle.'], i: [['@0:kaldırıp', 'fare', 'panel:panelAc'], ['@0:kaldırıp', 'fare', 'panel:alan/etkilesim']]},
    's2-yer': {c: ['Diyalog bloğu başka bir tetikleyiciye girmiş. Sağ tıkta çalışan, etkileşim tetikleyicisidir.'], i: [['@0:sağ', 'fare', 'panel:panelAc'], ['@0:etkileşim', 'fare', 'panel:alan/etkilesim']]},
    's2-bos': {c: ['Ayla susuyor, çünkü zilinde hiçbir şey yok. Davranış sekmesinde etkileşim tetikleyicisine diyalog bloğu ekle.'], i: [['@0:davranış', 'fare', 'panel:panelAc'], ['@0:davranış', 'fare', 'panel:sekme/5'], ['@0:etkileşim', 'fare', 'panel:alan/etkilesim']]},
    's2-eski': {c: ['Kayıt doğru! Köydeki Ayla eski kalıptan çıkmıştı, onu yeniden koy.'], i: ISARET('panel:cagir/ayla', '@0:yeniden')},
    's2-konus': {c: ['Hepsi yerinde. Şimdi ona sağ tıkla ve dinle.'], i: ISARET('panel:npc/ayla', '@0:sağ')},
    's2-goster': {gosteri: true, kurulum: G2, panel: 'npcs/ayla', c: [
      ['Davranış sekmesi, etkileşim tetikleyicisi.', null, 0.2], ['Diyalog bloğu ekleyip demirciyi seçiyorum.', null, 0.2], ["Kapatıp Ayla'yı yeniden koyuyorum. Sağ tık, konuşuyor!", null, 0.2],
    ], i: [
      ['@0', 'panelbas', 'sekme/5'], ['@0:etkileşim', 'panelbas', 'alan/etkilesim'], ['@1', 'panelbas', 'blok+'], ['@1:bloğu', 'panelbas', 'tur/dialogue'], ['@1:demirciyi', 'panelsec', 'alan/ad', 'demirci'], ['@1!', 'panelbas', 'bitti'],
      ['@2:kapatıp', 'panelkapat'], ['@2:koyuyorum', 'panelbas', 'cagir/ayla'], ['@2:sağ', 'panelbas', 'npc/ayla'],
    ]},
    // 3: iki yanıt
    's3-dogru': {c: ['İlk dalın hazır! En uzun konuşmalar bile bunun büyüğüdür.'], i: [['@0', 'kutla', 'oyun']]},
    'k3-yanit': {c: ["Ayla'nın sözünü seç, düğüm ekle ve yanıtı seç."], i: [['@0:sözünü', 'fare', 'panel:panelAc'], ['@0:sözünü', 'fare', 'panel:dugum/1'], ...ISARET('panel:dugum+', '@0:düğüm')]},
    'k3-metin': {c: ['Yanıt kutusu geldi. İçeriğine kılıcım yok ki yaz.'], i: [['@0:yanıt', 'fare', 'panel:dugum/2'], ...ISARET('panel:alan/metin', '@0:içeriğine')]},
    'k3-bag': {c: ["Kutu daha boşta duruyor. Ayla'nın sözünün altındaki yuvarlağa bas, sonra yanıta bas."], i: [...ISARET('panel:cikis/1', '@0:yuvarlağa'), ['@0:yanıta', 'fare', 'panel:dugum/2']]},
    'k3-iki': {c: ['İlk yanıt bağlandı. Aynı yolla ikinci bir yanıt ekle.'], i: [['@0:aynı', 'fare', 'panel:dugum/1'], ...ISARET('panel:dugum+', '@0:ikinci')]},
    'k3-ikimetin': {c: ['İkinci yanıtın içi boş. Bir vedalaşma yaz, sonra gelirim gibi.'], i: [['@0:ikinci', 'fare', 'panel:dugum/3'], ['@0:vedalaşma', 'fare', 'panel:alan/metin']]},
    'k3-ikibag': {c: ["İkinci yanıtı da ilk söze bağla. Yuvarlak yine Ayla'nın kutusunun altında."], i: [...ISARET('panel:cikis/1', '@0:yuvarlak'), ['@0:kutusunun', 'fare', 'panel:dugum/3']]},
    'k3-soz': {c: ["Kılıcım yok ki yanıtını seç ve bir tepki ekle. Ayla'nın yeni sözünü içine yaz."], i: [['@0:kılıcım', 'fare', 'panel:dugum/2'], ...ISARET('panel:dugum+', '@0:tepki')]},
    'k3-sozbag': {c: ['Yeni söz hazır. Kılıcım yok ki yanıtının yuvarlağından ona bir ok çek.'], i: [...ISARET('panel:cikis/2', '@0:yuvarlağından'), ['@0:ona', 'fare', 'panel:dugum/4']]},
    'k3-sec': {c: ['Konuşma açık. Şimdi bir yanıt seç.'], i: [['@0:yanıt', 'fare', 'panel:yanit/0'], ['@0:yanıt', 'isaret', 'panel:yanit/0']]},
    's3-ters': {c: ["Ok ters duruyor, yanıttan söze gidiyor. Bağı kaldır, sonra Ayla'nın yuvarlağından başla."], i: [['@0:bağı', 'fare', 'panel:panelAc'], ['@0:bağı', 'fare', 'panel:bagsiz'], ['@0:ayla', 'fare', 'panel:cikis/1']]},
    's3-tepki': {c: ["Eklediğin kutu tepki, o da Ayla'nın sözü olur. Oyuncunun cümlesi için yanıt ekle."], i: [['@0:oyuncunun', 'fare', 'panel:panelAc'], ['@0:oyuncunun', 'fare', 'panel:dugum+']]},
    's3-bagsiz': {c: ["Yanıt kutusu var ama boşta, ekrana çıkmıyor. Ayla'nın sözünden ona bir ok çek."], i: [['@0:sözünden', 'fare', 'panel:panelAc'], ['@0:sözünden', 'fare', 'panel:cikis/1']]},
    's3-yanitsiz': {c: ['Ayla konuştu ama sana cevap hakkı vermedi. Paneli aç, sözünün altına bir yanıt ekle.'], i: [['@0:paneli', 'fare', 'panel:panelAc'], ['@0:yanıt', 'fare', 'panel:dugum+']]},
    's3-bosyazi': {c: ['Satır ekranda ama içi boş. Yanıt kutusunu seçip yazısını yaz.'], i: [['@0:yanıt', 'fare', 'panel:panelAc'], ['@0:yanıt', 'fare', 'panel:dugum/2']]},
    's3-yazi': {c: ['Yanıtlar çıkıyor, yalnız biri kılıcım yok ki olmalı. Birinin yazısını düzelt.'], i: [['@0:birinin', 'fare', 'panel:panelAc'], ['@0:birinin', 'fare', 'panel:dugum/2']]},
    's3-tekbag': {c: ['Bir satır çıkıyor, öbür yanıt boşta kalmış. Onu da ilk sözün altına bağla.'], i: [['@0:onu', 'fare', 'panel:panelAc'], ['@0:onu', 'fare', 'panel:cikis/1']]},
    's3-tek': {c: ['İlk yanıt ekranda! Oyuncuya bir seçenek daha ver, ikinci bir yanıt ekle.'], i: [['@0:ikinci', 'fare', 'panel:panelAc'], ['@0:ikinci', 'fare', 'panel:dugum+']]},
    's3-yanlisok': {c: ["Ayla'nın yeni sözü yanıtın değil, ilk sözün altında. O oku kaldır, yanıtın yuvarlağından bağla."], i: [['@0:oku', 'fare', 'panel:panelAc'], ['@0:yanıtın#2', 'fare', 'panel:cikis/2']]},
    's3-donuyor': {c: ['Yanıtı seçince aynı söz bir daha geliyor, konuşma dönüp duruyor. Oku yeni bir tepkiye çevir.'], i: [['@0:oku', 'fare', 'panel:panelAc'], ['@0:yeni', 'fare', 'panel:dugum+']]},
    's3-sozbag': {c: ["Ayla'nın yeni sözü hazır ama kılıcım yok ki yanıtına bağlı değil. Oradan bir ok çek."], i: [['@0:oradan', 'fare', 'panel:panelAc'], ['@0:oradan', 'fare', 'panel:cikis/2']]},
    's3-sozsuz': {c: ['Yanıtlar çıkıyor. Kılıcım yok ki deyince konuşma bitiyor, altına yeni bir tepki ekle.'], i: [['@0:altına', 'fare', 'panel:panelAc'], ['@0:altına', 'fare', 'panel:dugum/2']]},
    's3-kapanmaz': {c: ['İki yanıtın da altı dolu, vedalaşma satırı kalmamış. Birinin altını boş bırak.'], i: [['@0:birinin', 'fare', 'panel:panelAc'], ['@0:birinin', 'fare', 'panel:bagsiz']]},
    's3-sec': {c: ['Dallar hazır! Ayla ile konuş ve bir yanıt seç.'], i: [...ISARET('panel:npc/ayla', '@0:ayla'), ['@0:yanıt', 'fare', 'panel:yanit/0']]},
    's3-goster': {gosteri: true, duzen: 'oyun', kurulum: G3, panel: 'dialogues/demirci', c: [
      ['İlk sözü seçip yanıt ekliyorum. Kılıcım yok ki.', null, 0.2], ['Yuvarlak, sonra yanıt. Bağlandı.', null, 0.2], ['İkinci yanıt da aynı yolla. Sonra gelirim.', null, 0.2], ["İlk yanıtın altına Ayla'nın yeni sözü.", null, 0.2], ['Kapatıp konuşuyorum. İki satır, biri yeni söze gidiyor.', null, 0.2],
    ], i: [
      ['@0:sözü', 'panelbas', 'dugum/1'], ['@0:seçip', 'panelbas', 'dugum+'], ['@0:yanıt', 'panelbas', 'dugumtur/yanit'], ['@0:kılıcım', 'panelyaz', 'alan/metin', YOKKI], ['@1:yuvarlak', 'panelbas', 'cikis/1'], ['@1:yanıt', 'panelbas', 'dugum/2'],
      ['@2', 'panelbas', 'dugum/1'], ['@2:yanıt', 'panelbas', 'dugum+'], ['@2:aynı', 'panelbas', 'dugumtur/yanit'], ['@2:sonra', 'panelyaz', 'alan/metin', SONRA], ['@2!', 'panelbas', 'cikis/1'], ['@2!', 'panelbas', 'dugum/3'],
      ['@3', 'panelbas', 'dugum/2'], ['@3:yanıtın', 'panelbas', 'dugum+'], ['@3:altına', 'panelbas', 'dugumtur/tepki'], ['@3:yeni', 'panelyaz', 'alan/metin', 'Al, bununla başla.'], ['@3!', 'panelbas', 'cikis/2'], ['@3!', 'panelbas', 'dugum/4'],
      ['@4:kapatıp', 'panelkapat'], ['@4:konuşuyorum', 'panelbas', 'npc/ayla'], ['@4:biri', 'panelbas', 'yanit/0'],
    ]},
    // 4: tetikleyici düğümü
    's4-dogru': {c: ['Yanıtı seçtin, kılıç eline geldi. Konuşma artık oyunda bir şeyi değiştiriyor!'], i: [['@0', 'kutla', 'oyun'], ['@0:eline', 'fare', 'hotbar']]},
    'k4-ekle': {c: ['Kılıcım yok ki kutusunu seç, düğüm ekle ve tetikleyiciyi seç.'], i: [['@0:kılıcım', 'fare', 'panel:panelAc'], ['@0:kılıcım', 'fare', 'panel:dugum/2'], ...ISARET('panel:dugum+', '@0:düğüm')]},
    'k4-bag': {c: ['Tetikleyici kutusu geldi ama boşta. Yanıtın yuvarlağına, sonra ona bas.'], i: [...ISARET('panel:cikis/2', '@0:yuvarlağına'), ['@0:ona', 'fare', 'panel:dugum/5']]},
    'k4-blok': {c: ['Ok tamam. Tetikleyiciyi seç, tetikleyicileri düzenle düğmesine bas ve bir eşya bloğu ekle.'], i: [['@0:tetikleyiciyi', 'fare', 'panel:dugum/5'], ['@0:düzenle', 'fare', 'panel:alan/tetik'], ['@0:eşya', 'fare', 'panel:blok+'], ['@0:eşya', 'fare', 'panel:tur/item']]},
    'k4-ver': {c: ['Blok al ile gelir, bu senden eşya alır. İşlemi ver yap.'], i: [['@0:blok', 'fare', 'panel:alan/tetik'], ...ISARET('panel:alan/mod', '@0:işlemi')]},
    'k4-esya': {c: ['Verilecek eşya boş duruyor. Listeden demir kılıcı seç.'], i: [['@0:verilecek', 'fare', 'panel:alan/tetik'], ...ISARET('panel:alan/esya/id', '@0:listeden')]},
    'k4-hedef': {c: ["Hedef hâlâ özne, yani Ayla. Onu oyuncu yap."], i: [['@0:hedef', 'fare', 'panel:alan/tetik'], ...ISARET('panel:alan/hedef', '@0:onu')]},
    'k4-sec': {c: ['Konuşma açık. Kılıcım yok ki yanıtını seç.'], i: [['@0:kılıcım', 'fare', 'panel:npc/ayla'], ...ISARET('panel:yanit/0', '@0:yanıtını')]},
    's4-ilksoz': {c: ['Kılıç ilk sözde dağıtılıyor, her gelen alıyor. Tetikleyiciyi kılıcım yok ki yanıtının altına bağla.'], i: [['@0:tetikleyiciyi', 'fare', 'panel:panelAc'], ['@0:yanıtının', 'fare', 'panel:cikis/2']]},
    's4-obur': {c: ['Kılıç yanlış kapıda, sonra gelirim diyene veriliyor. Tetikleyiciyi öbür yanıta bağla.'], i: [['@0:tetikleyiciyi', 'fare', 'panel:panelAc'], ['@0:öbür', 'fare', 'panel:cikis/2']]},
    's4-bagsiz': {c: ['Tetikleyici hazır bekliyor ama ona giden ok yok. Kılıcım yok ki yanıtından bağla.'], i: [['@0:ona', 'fare', 'panel:panelAc'], ['@0:yanıtından', 'fare', 'panel:cikis/2']]},
    's4-bos': {c: ['Tetikleyici çalıştı, yalnız içinde yapılacak iş yok. Kutuyu seçip bir eşya bloğu ekle.'], i: [['@0:kutuyu', 'fare', 'panel:panelAc'], ['@0:kutuyu', 'fare', 'panel:dugum/5'], ['@0:eşya', 'fare', 'panel:alan/tetik']]},
    's4-al': {c: ['Blok kılıç vermiyor, senden almaya çalışıyor. İşlemi al yerine ver yap.'], i: [['@0:işlemi', 'fare', 'panel:panelAc'], ['@0:işlemi', 'fare', 'panel:dugum/5'], ['@0:ver', 'fare', 'panel:alan/tetik']]},
    's4-ozne': {c: ["Kılıç Ayla'ya gitmeye çalıştı ve kayboldu, çünkü burada özne o. Hedefi oyuncu yap."], i: [['@0:hedefi', 'fare', 'panel:panelAc'], ['@0:hedefi', 'fare', 'panel:dugum/5'], ['@0:oyuncu', 'fare', 'panel:alan/tetik']]},
    's4-esya': {c: ['Blok çalışıyor ama verdiği şey demir kılıç değil. Eşya listesinden demir kılıcı seç.'], i: [['@0:eşya', 'fare', 'panel:panelAc'], ['@0:eşya', 'fare', 'panel:dugum/5'], ['@0:listesinden', 'fare', 'panel:alan/tetik']]},
    's4-tur': {c: ['Düğümün içinde başka bir blok var, o eşya vermez. Bir eşya bloğu ekle.'], i: [['@0:eşya#2', 'fare', 'panel:panelAc'], ['@0:eşya#2', 'fare', 'panel:dugum/5'], ['@0:eşya#2', 'fare', 'panel:alan/tetik']]},
    's4-cok': {c: ['Ayla cömert davrandı, birden çok kılıç geldi. Adedi bir yap.'], i: [['@0:adedi', 'fare', 'panel:panelAc'], ['@0:adedi', 'fare', 'panel:dugum/5'], ['@0:adedi', 'fare', 'panel:alan/tetik']]},
    's4-soz': {c: ["Kılıç geldi ama Ayla sustu, sözünün oku kopmuş. Yanıtı onun sözüne de bağla."], i: [['@0:yanıtı', 'fare', 'panel:panelAc'], ['@0:yanıtı', 'fare', 'panel:cikis/2'], ['@0:sözüne', 'fare', 'panel:dugum/4']]},
    's4-yok': {c: ['Ayla al diyor ama elin hâlâ boş. Yanıtın altına bir tetikleyici düğümü ekle.'], i: [['@0:elin', 'fare', 'hotbar'], ['@0:yanıtın', 'fare', 'panel:panelAc'], ['@0:tetikleyici', 'fare', 'panel:dugum+']]},
    's4-dene': {c: ['Hepsi bağlı. Ayla ile konuş, kılıcım yok ki yanıtını seç ve eline bak.'], i: [...ISARET('panel:npc/ayla', '@0:ayla'), ['@0:yanıtını', 'fare', 'panel:yanit/0'], ['@0:eline', 'fare', 'hotbar']]},
    's4-goster': {gosteri: true, duzen: 'oyun', kurulum: G4, panel: 'dialogues/demirci', c: [
      ['Kılıcım yok ki kutusunu seçip tetikleyici ekliyorum.', null, 0.2], ['Yanıttan ona bağlıyorum.', null, 0.2], ['Eşya bloğu. İşlem ver, eşya demir kılıç, hedef oyuncu.', null, 0.2], ['Kapatıp konuşuyorum. Söz de geldi, kılıç da!', null, 0.2],
    ], i: [
      ['@0:kutusunu', 'panelbas', 'dugum/2'], ['@0:seçip', 'panelbas', 'dugum+'], ['@0:tetikleyici', 'panelbas', 'dugumtur/tetik'], ['@1', 'panelbas', 'cikis/2'], ['@1:bağlıyorum', 'panelbas', 'dugum/5'],
      ['@2', 'panelbas', 'alan/tetik'], ['@2:eşya', 'panelbas', 'blok+'], ['@2:bloğu', 'panelbas', 'tur/item'], ['@2:ver', 'panelsec', 'alan/mod', 'ver'], ['@2:demir', 'panelsec', 'alan/esya/id', 'iron_sword'], ['@2:hedef', 'panelsec', 'alan/hedef', 'player'], ['@2!', 'panelbas', 'bitti'],
      ['@3:kapatıp', 'panelkapat'], ['@3:konuşuyorum', 'panelbas', 'npc/ayla'], ['@3:söz', 'panelbas', 'yanit/0'], ['@3!', 'fare', 'hotbar'],
    ]},
    // 5: okundu ve koşul
    's5-dogru': {c: ['Seni defterine yazdı! Bir daha tıkla, bu kez başka karşılayacak.'], i: [['@0', 'kutla', 'oyun'], ['@0:defterine', 'fare', 'defter'], ['@0:tıkla', 'fare', 'panel:npc/ayla']]},
    'k5-okundu': {c: ['İlk karşılamayı seç, okundu olarak işaretle kutusunu doldur.'], i: [['@0:karşılamayı', 'fare', 'panel:panelAc'], ['@0:karşılamayı', 'fare', 'panel:dugum/1'], ...ISARET('panel:alan/okundu', '@0:okundu')]},
    'k5-kosul': {c: ['Karşılama artık deftere yazılıyor. Şimdi düğüm ekle, koşulu seç.'], i: [['@0:düğüm', 'fare', 'panel:panelAc'], ...ISARET('panel:dugum+', '@0:düğüm')]},
    'k5-ikili': {c: ['Koşul geldi. Yol ikiye ayrılsın diye ikili kutusunu işaretle.'], i: [['@0:koşul', 'fare', 'panel:dugum/7'], ...ISARET('panel:alan/ikili', '@0:ikili')]},
    'k5-blok': {c: ['Koşula ne soracağını söyle. Koşulu düzenle düğmesine bas, diyalog bloğu ekle.'], i: [['@0', 'fare', 'panel:dugum/7'], ['@0:düzenle', 'fare', 'panel:alan/kosul'], ['@0:diyalog', 'fare', 'panel:blok+'], ['@0:diyalog', 'fare', 'panel:tur/dialogue']]},
    'k5-id': {c: ['Blok var, hangi diyaloğa bakacağı boş. Diyalog kimliğini demirci seç.'], i: [['@0:hangi', 'fare', 'panel:alan/kosul'], ...ISARET('panel:alan/id', '@0:kimliğini')]},
    'k5-hedef': {c: ["Hedef özne duruyor, yani Ayla'nın defterine bakıyor. Onu oyuncu yap."], i: [['@0:hedef', 'fare', 'panel:alan/kosul'], ...ISARET('panel:alan/hedef', '@0:onu')]},
    'k5-bir': {c: ['Koşulun içi tamam. Yuvarlağından ilk oku yine mi sen kutusuna çek.'], i: [...ISARET('panel:cikis/7', '@0:yuvarlağından'), ['@0:yine', 'fare', 'panel:dugum/6']]},
    'k5-iki': {c: ['Birinci yol hazır. İkinci oku hoş geldin kutusuna çek.'], i: [...ISARET('panel:cikis/7', '@0:ikinci'), ['@0:hoş', 'fare', 'panel:dugum/1']]},
    'k5-giris': {c: ['Yollar hazır, ama kapı hâlâ eski yerinde. Koşulu seçip giriş düğümü yap.'], i: [['@0:koşulu', 'fare', 'panel:dugum/7'], ...ISARET('panel:giris-yap', '@0:giriş')]},
    'k5-bitir': {c: ['Konuşma açık. Kapat düğmesiyle bitir, sonra bir daha tıkla.'], i: [...ISARET('panel:konusma/kapat', '@0:kapat'), ['@0:tıkla', 'fare', 'panel:npc/ayla']]},
    's5-boskosul': {c: ['Koşulun içi boş, boş koşul herkese evet der. İçine diyalog bloğu ekle.'], i: [['@0:içine', 'fare', 'panel:panelAc'], ['@0:içine', 'fare', 'panel:dugum/7'], ['@0:diyalog', 'fare', 'panel:alan/kosul']]},
    's5-ters': {c: ['İlk kez gelene yine mi sen dedi, oklar ters. Koşulu seç, bağı kaldır, doğru sırayla bağla.'], i: [['@0:koşulu', 'fare', 'panel:panelAc'], ['@0:koşulu', 'fare', 'panel:dugum/7'], ['@0:bağı', 'fare', 'panel:bagsiz']]},
    's5-yanlissoz': {c: ['İlk kez gelen, tanıdık sözünü gördü. Oraya yalnız koşulun birinci oku gitmeli, giriş de koşulda olmalı.'], i: [['@0:koşulun', 'fare', 'panel:panelAc'], ['@0:koşulun', 'fare', 'panel:dugum/7']]},
    's5-ikilisiz': {c: ['İkili kapalı kalmış, o yüzden ilk kez gelene yol çıkmadı. Koşulda ikili kutusunu işaretle.'], i: [['@0:koşulda', 'fare', 'panel:panelAc'], ['@0:koşulda', 'fare', 'panel:dugum/7'], ['@0:ikili#2', 'fare', 'panel:alan/ikili']]},
    's5-tekok': {c: ['Koşuldan iki ok çıkmalı, biri eksik. Birinci ok yine mi sen kutusuna, ikincisi hoş geldine.'], i: [['@0:koşuldan', 'fare', 'panel:panelAc'], ['@0:birinci', 'fare', 'panel:cikis/7']]},
    's5-girisyok': {c: ['Konuşma açılmadı, giriş işareti ortada yok. Koşulu seçip giriş düğümü yap.'], i: [['@0:koşulu', 'fare', 'panel:panelAc'], ['@0:koşulu', 'fare', 'panel:dugum/7'], ['@0:giriş#2', 'fare', 'panel:giris-yap']]},
    's5-isaret': {c: ['İşaretçi kutusu dolu, not deftere başka bir adla yazılıyor. O kutuyu boş bırak.'], i: [['@0:kutuyu', 'fare', 'panel:panelAc'], ['@0:kutuyu', 'fare', 'panel:dugum/1']]},
    's5-okunmadi': {c: ['Ayla konuştu ama deftere not düşmedi. İlk karşılamada okundu kutusunu işaretle.'], i: [['@0:deftere', 'fare', 'defter'], ['@0:ilk', 'fare', 'panel:panelAc'], ['@0:ilk', 'fare', 'panel:dugum/1']]},
    's5-secilmedi': {c: ['Koşul bir diyalog arıyor ama hangisi, seçilmemiş. Kimliğini demirci yap.'], i: [['@0:kimliğini', 'fare', 'panel:panelAc'], ['@0:kimliğini', 'fare', 'panel:dugum/7'], ['@0:kimliğini', 'fare', 'panel:alan/kosul']]},
    's5-ozne': {c: ["Koşul Ayla'nın defterine bakıyor, orada not yok. Blokta hedefi oyuncu yap."], i: [['@0:blokta', 'fare', 'panel:panelAc'], ['@0:blokta', 'fare', 'panel:dugum/7'], ['@0:hedefi', 'fare', 'panel:alan/kosul']]},
    's5-giris': {c: ['Koşul hazır ama kimse ona uğramıyor, kapı hâlâ ilk sözde. Koşulu giriş düğümü yap.'], i: [['@0:koşulu', 'fare', 'panel:panelAc'], ['@0:koşulu', 'fare', 'panel:dugum/7'], ['@0:giriş', 'fare', 'panel:giris-yap']]},
    's5-tutmuyor': {c: ['Defterde not var ama koşul onu bulamadı. İçinde diyalog bloğu, demirci ve oyuncu seçili mi, bak.'], i: [['@0:içinde', 'fare', 'panel:panelAc'], ['@0:içinde', 'fare', 'panel:dugum/7'], ['@0:içinde', 'fare', 'panel:alan/kosul']]},
    's5-kosulsuz': {c: ['Not deftere düşüyor. Şimdi ona bakan biri lazım, bir koşul düğümü ekle.'], i: [['@0:not', 'fare', 'defter'], ['@0:koşul', 'fare', 'panel:panelAc'], ['@0:koşul', 'fare', 'panel:dugum+']]},
    's5-konus': {c: ['Hepsi hazır. Ayla ile konuş, konuşmayı kapat, sonra bir daha konuş.'], i: [...ISARET('panel:npc/ayla', '@0:ayla'), ['@0:kapat', 'fare', 'panel:konusma/kapat']]},
    's5-goster': {gosteri: true, duzen: 'oyun', kurulum: G5, panel: 'dialogues/demirci', c: [
      ['İlk karşılamada okundu kutusunu işaretliyorum.', null, 0.2], ['Koşul ekliyorum, ikili. İçinde diyalog bloğu, demirci, hedef oyuncu.', null, 0.2], ['Birinci ok yine mi sen kutusuna, ikincisi hoş geldine.', null, 0.2], ['Girişi koşula veriyorum.', null, 0.2], ['Kapatıp konuşuyorum, bitiriyorum. İkinci gelişte tanıdı!', null, 0.2],
    ], i: [
      ['@0:karşılamada', 'panelbas', 'dugum/1'], ['@0:okundu', 'panelbas', 'alan/okundu'], ['@1', 'panelbas', 'dugum+'], ['@1:ekliyorum', 'panelbas', 'dugumtur/kosul'], ['@1:ikili', 'panelbas', 'alan/ikili'], ['@1:içinde', 'panelbas', 'alan/kosul'], ['@1:diyalog', 'panelbas', 'blok+'], ['@1:bloğu', 'panelbas', 'tur/dialogue'],
      ['@1:demirci', 'panelsec', 'alan/id', 'demirci'], ['@1:hedef', 'panelsec', 'alan/hedef', 'player'], ['@1!', 'panelbas', 'bitti'], ['@2', 'panelbas', 'cikis/7'], ['@2:yine', 'panelbas', 'dugum/6'], ['@2:ikincisi', 'panelbas', 'cikis/7'], ['@2:hoş', 'panelbas', 'dugum/1'],
      ['@3', 'panelbas', 'dugum/7'], ['@3:veriyorum', 'panelbas', 'giris-yap'], ['@4:kapatıp', 'panelkapat'], ['@4:konuşuyorum', 'panelbas', 'npc/ayla'], ['@4:bitiriyorum', 'panelbas', 'konusma/kapat'], ['@4:ikinci', 'panelbas', 'npc/ayla'],
    ]},
    // 6: soru
    's6-dogru': {c: ['Evet, ilk bakılacak yer kapı. Panel bunu yazar, oyun ise sessiz kalır.']},
    's6-numara': {c: ['Numaraları Mappet kendisi verir, onlar şaşmaz. Hangi eksik, konuşmayı hiç başlatmaz?']},
    's6-yaratici': {c: ['O kural dövüş içindi, konuşma her modda açılır. Konuşmanın başladığı yeri düşün.']},
    's6-ipucu': {c: ["Pamuk'un ilk denemesini hatırla. Komutu yazdık ve hiçbir şey olmadı."]},
    // 7: taşıma
    's7-dogru': {c: ['Dördü de yerinde. Artık her isteğin hangi kutu olduğunu biliyorsun!'], i: [['@0', 'kutla', 'kutu-0']]},
    's7-ipucu': {c: ['Cümleyi kim söylüyor, diye sor. Kimse söylemiyorsa ya yol ayrılıyordur ya da bir iş yapılıyordur.']},
    's7-hava': {c: ["Bu cümle Ayla'nın ağzından çıkıyor. Karakterin sözü hangi düğümdü?"]},
    's7-is': {c: ['Bunu oyuncu söylüyor, ekranda seçeceği bir satır.']},
    's7-para': {c: ['Burada kimse konuşmuyor, yol ikiye ayrılıyor. Kim hangi yoldan gider, ona kim bakardı?']},
    's7-defter': {c: ['Defteri değiştirmek bir iştir. Kılıcı hangi düğümle vermiştik?']},
    // 8: gizli yanıt
    's8-dogru': {c: ['Kapı sende açıldı. Anahtarı olmayan, bu satırın varlığını bile bilmeyecek!'], i: [['@0', 'kutla', 'oyun']]},
    'k8-kosul': {c: ["Ayla'nın sözünü seç, düğüm ekle ve koşulu seç. İkili kapalı kalsın."], i: [['@0:sözünü', 'fare', 'panel:panelAc'], ['@0:sözünü', 'fare', 'panel:dugum/1'], ...ISARET('panel:dugum+', '@0:düğüm')]},
    'k8-bag': {c: ["Koşul geldi. Ayla'nın sözünden ona bir ok çek."], i: [...ISARET('panel:cikis/1', '@0:sözünden'), ['@0:ona', 'fare', 'panel:dugum/4']]},
    'k8-blok': {c: ['Kapının sorusu eksik. Koşulu düzenle düğmesine bas ve eşya bloğu ekle.'], i: [['@0:kapının', 'fare', 'panel:dugum/4'], ['@0:düzenle', 'fare', 'panel:alan/kosul'], ['@0:eşya', 'fare', 'panel:blok+'], ['@0:eşya', 'fare', 'panel:tur/item']]},
    'k8-esya': {c: ['Hangi eşyaya bakacak? Listeden bodrum anahtarını seç.'], i: [['@0:hangi', 'fare', 'panel:alan/kosul'], ...ISARET('panel:alan/esya/id', '@0:listeden')]},
    'k8-yer': {c: ['Yalnız ele bakıyor. Nerede kutusunu envanter yap ki çanta da sayılsın.'], i: [['@0:yalnız', 'fare', 'panel:alan/kosul'], ...ISARET('panel:alan/yer', '@0:nerede')]},
    'k8-hedef': {c: ["Hedef hâlâ özne, yani Ayla'nın çantası. Onu oyuncu yap."], i: [['@0:hedef', 'fare', 'panel:alan/kosul'], ...ISARET('panel:alan/hedef', '@0:onu')]},
    'k8-yanit': {c: ['Kapı hazır. Koşulu seç, altına bir yanıt ekle ve bodrumu aç yaz.'], i: [['@0:koşulu', 'fare', 'panel:dugum/4'], ...ISARET('panel:dugum+', '@0:yanıt')]},
    'k8-yanitbag': {c: ['Yanıt hazır. Koşulun yuvarlağından ona bir ok çek.'], i: [...ISARET('panel:cikis/4', '@0:yuvarlağından'), ['@0:ona', 'fare', 'panel:dugum/5']]},
    'k8-soz': {c: ["Sıra Ayla'nın karşılığında. Bodrumu aç kutusunu seç, bir tepki ekle ve sözünü yaz."], i: [['@0:bodrumu', 'fare', 'panel:dugum/5'], ...ISARET('panel:dugum+', '@0:tepki')]},
    'k8-sozbag': {c: ['Son ok kaldı. Bodrumu aç yanıtından yeni söze bağla.'], i: [...ISARET('panel:cikis/5', '@0:yanıtından'), ['@0:yeni', 'fare', 'panel:dugum/6']]},
    'k8-sec': {c: ['Gizli satır ekranda. Bodrumu aç yanıtını seç.'], i: [['@0:gizli', 'fare', 'panel:npc/ayla'], ...ISARET('panel:yanit/1', '@0:bodrumu')]},
    's8-herkes': {c: ['Satır herkese görünüyor, çünkü ok doğruca sözden iniyor. O oku kaldır, yanıtı koşula bağla.'], i: [['@0:oku', 'fare', 'panel:panelAc'], ['@0:koşula', 'fare', 'panel:cikis/4']]},
    's8-boskosul': {c: ['Kapı var ama kilidi yok, boş koşul herkesi geçirir. İçine bir eşya bloğu ekle.'], i: [['@0:içine', 'fare', 'panel:panelAc'], ['@0:içine', 'fare', 'panel:dugum/4'], ['@0:eşya', 'fare', 'panel:alan/kosul']]},
    's8-ters': {c: ['Kapı ters çalışıyor, anahtarı olmayan geçiyor. Koşulun bloğunda değil kutusunu ve seçili eşyayı gözden geçir.'], i: [['@0:koşulun', 'fare', 'panel:panelAc'], ['@0:koşulun', 'fare', 'panel:dugum/4'], ['@0:bloğunda', 'fare', 'panel:alan/kosul']]},
    's8-kimse': {c: ['Anahtarı olmayanın hiç yanıtı kalmadı. Sonra gelirim yanıtını yine ilk söze bağla.'], i: [['@0:sonra', 'fare', 'panel:panelAc'], ['@0:sonra', 'fare', 'panel:dugum/3'], ['@0:ilk', 'fare', 'panel:cikis/1']]},
    's8-kapandi': {c: ["Gizli satır çalışıyor! Seçince Ayla susuyor, altına bir tepki ekleyip bağla."], i: [['@0:altına', 'fare', 'panel:panelAc'], ['@0:altına', 'fare', 'panel:dugum/5']]},
    's8-kosulbag': {c: ["Koşul boşta duruyor, konuşma ona hiç uğramıyor. Ayla'nın sözünden ona bir ok çek."], i: [['@0:sözünden', 'fare', 'panel:panelAc'], ['@0:sözünden', 'fare', 'panel:cikis/1']]},
    's8-esya': {c: ['Kapı bir eşya soruyor ama hangisi, seçilmemiş. Listeden bodrum anahtarını seç.'], i: [['@0:listeden', 'fare', 'panel:panelAc'], ['@0:listeden', 'fare', 'panel:dugum/4'], ['@0:listeden', 'fare', 'panel:alan/kosul']]},
    's8-ozne': {c: ["Kapı senin değil, Ayla'nın çantasına bakıyor. Blokta hedefi oyuncu yap."], i: [['@0:blokta', 'fare', 'panel:panelAc'], ['@0:blokta', 'fare', 'panel:dugum/4'], ['@0:hedefi', 'fare', 'panel:alan/kosul']]},
    's8-ekipman': {c: ['Ekipman, giydiğin zırh demektir. Anahtar giyilmez, yeri envanter yap.'], i: [['@0:yeri', 'fare', 'panel:panelAc'], ['@0:yeri', 'fare', 'panel:dugum/4'], ['@0:envanter', 'fare', 'panel:alan/kosul']]},
    's8-yanitbag': {c: ['Bodrumu aç kutusu duruyor ama kapıya bağlı değil. Koşulun yuvarlağından ona ok çek.'], i: [['@0:koşulun', 'fare', 'panel:panelAc'], ['@0:koşulun', 'fare', 'panel:cikis/4']]},
    's8-yazi': {c: ['İkinci yanıt var ama yazısı farklı. Bodrumu aç olarak düzelt.'], i: [['@0:bodrumu', 'fare', 'panel:panelAc'], ['@0:bodrumu', 'fare', 'panel:dugum/5']]},
    's8-yanitsiz': {c: ['Kapı kuruldu, arkasında kimse yok. Koşulun altına bodrumu aç yanıtını ekle.'], i: [['@0:koşulun', 'fare', 'panel:panelAc'], ['@0:koşulun', 'fare', 'panel:dugum/4']]},
    's8-yok': {c: ["Ayla konuşuyor ama gizli satır daha yok. Sözünün altına bir koşul ekleyerek başla."], i: [['@0:koşul', 'fare', 'panel:panelAc'], ['@0:koşul', 'fare', 'panel:dugum+']]},
    's8-elde': {c: ['Kapı yalnız eline bakıyor, anahtar ise çantanda. Nerede kutusunu envanter yap.'], i: [['@0:anahtar', 'fare', 'hotbar'], ['@0:nerede', 'fare', 'panel:panelAc'], ['@0:nerede', 'fare', 'panel:dugum/4']]},
    's8-konus': {c: ['Kapı hazır, anahtar çantanda. Ayla ile konuş ve bodrumu aç satırını seç.'], i: [...ISARET('panel:npc/ayla', '@0:ayla'), ['@0:bodrumu', 'fare', 'panel:yanit/1']]},
    's8-goster': {gosteri: true, duzen: 'oyun', kurulum: G8, panel: 'dialogues/demirci', c: [
      ['Sözün altına bir koşul ekleyip bağlıyorum.', null, 0.2], ['Eşya bloğu. Bodrum anahtarı, yer envanter, hedef oyuncu.', null, 0.2], ['Koşulun altına yanıt. Bodrumu aç.', null, 0.2], ["Onun altına da Ayla'nın sözü.", null, 0.2], ['Kapatıp konuşuyorum. Gizli satır burada!', null, 0.2],
    ], i: [
      ['@0:sözün', 'panelbas', 'dugum/1'], ['@0:altına', 'panelbas', 'dugum+'], ['@0:koşul', 'panelbas', 'dugumtur/kosul'], ['@0:ekleyip', 'panelbas', 'cikis/1'], ['@0:bağlıyorum', 'panelbas', 'dugum/4'],
      ['@1', 'panelbas', 'alan/kosul'], ['@1:eşya', 'panelbas', 'blok+'], ['@1:bloğu', 'panelbas', 'tur/item'], ['@1:bodrum', 'panelsec', 'alan/esya/id', 'tripwire_hook|§6Bodrum Anahtarı'], ['@1:envanter', 'panelsec', 'alan/yer', 'inventory'], ['@1:hedef', 'panelsec', 'alan/hedef', 'player'], ['@1!', 'panelbas', 'bitti'],
      ['@2', 'panelbas', 'dugum+'], ['@2:yanıt', 'panelbas', 'dugumtur/yanit'], ['@2:bodrumu', 'panelyaz', 'alan/metin', 'Bodrumu aç.'], ['@2!', 'panelbas', 'cikis/4'], ['@2!', 'panelbas', 'dugum/5'],
      ['@3', 'panelbas', 'dugum+'], ['@3:altına', 'panelbas', 'dugumtur/tepki'], ['@3:sözü', 'panelyaz', 'alan/metin', 'Sen önden git.'], ['@3!', 'panelbas', 'cikis/5'], ['@3!', 'panelbas', 'dugum/6'],
      ['@4:kapatıp', 'panelkapat'], ['@4:konuşuyorum', 'panelbas', 'npc/ayla'], ['@4:gizli', 'panelbas', 'yanit/1'],
    ]},
    's9-dogru': {c: ['Kendi oyununda konuşan bir karakterin var artık. Ellerine sağlık!']},
  },
  dene: {
    1: [
      ['k1-ekle', [IPU]], ['s1-yok', [KAP, KOMUT]], ['s1-ad', [BAS, ...B('+'), ['yaz', 'ad', 'ayla'], ...B('tamam'), KAP]], ['s1-bos', [AC, ...B('adlandir'), ['yaz', 'ad', 'demirci'], ...B('tamam'), KAP]], ['k1-dugum', [AC, IPU]],
      ['s1-yanit', [...B('dugum+', 'dugumtur/yanit'), KAP]], ['s1-baskatur', [AC, ...B('dugum/1', 'dugum-sil', 'dugum+', 'dugumtur/komut'), KAP]], ['k1-metin', [AC, ...B('dugum/1', 'dugum-sil', 'dugum+', 'dugumtur/tepki'), IPU]], ['s1-sozsuz', [KAP]],
      ['k1-kalip', [AC, ...YAZ(1, 'Hoş geldin.'), IPU]], ['s1-girissiz', [KAP]], ['s1-adsiz', [AC, ...B('dugum/1', 'giris-yap'), KAP]], ['s1-kalip', [AC, ...YAZ(1, 'Hoş geldin {player_name}.'), KAP]],
      ['k1-giris', [AC, ...B('dugum/1', 'dugum-sil', 'dugum+', 'dugumtur/tepki'), ['yaz', 'alan/metin', HOS], IPU]], ['s1-giristur', [...E(1, 'komut'), ...B('giris-yap'), KAP]], ['k-kapat', [AC, ...B('dugum/2', 'dugum-sil', 'dugum/1', 'giris-yap'), IPU]],
      ['s1-komut', [KAP]], ['k1-komut', [IPU]], ['s1-dogru', [KOMUT]],
    ],
    2: [
      ['k2-sekme', [IPU]], ['s2-bos', [KAP, ...B('npc/ayla')]], ['k2-ac', [BAS, ...B('sekme/5'), IPU]], ['s2-yer', [...B('alan/oldu', 'blok+', 'tur/dialogue'), ['sec', 'alan/ad', 'demirci'], BIT, KAP]], ['k2-blok', [AC, ...B('alan/etkilesim'), IPU]], ['s2-komut', [...B('blok+', 'tur/command'), BIT, KAP]],
      ['s2-tur', [AC, ...B('alan/etkilesim', 'blok/0', 'kaldir', 'blok+', 'tur/sound'), BIT, KAP]], ['s2-secilmedi', [AC, ...B('alan/etkilesim', 'blok/0', 'kaldir', 'blok+', 'tur/dialogue'), BIT, KAP]], ['k2-sec', [AC, ...B('alan/etkilesim', 'blok/0'), IPU]], ['k-kapat', [['sec', 'alan/ad', 'demirci'], BIT, IPU]],
      ['s2-giris', [...B('bolum/dialogues', 'kayit/demirci', 'dugum/1', 'dugum-sil'), KAP]], ['s2-eski', [AC, ...B('dugum+', 'dugumtur/tepki'), ['yaz', 'alan/metin', HOS], ...B('giris-yap'), KAP]], ['k2-koy', [IPU]], ['s2-konus', B('cagir/ayla')], ['k2-konus', [IPU]], ['s2-dogru', B('npc/ayla')],
    ],
    3: [
      ['k3-yanit', [IPU]], ['s3-yanitsiz', [KAP, ...B('npc/ayla')]], ['s3-tepki', [BAS, ...E(1, 'tepki', 'Selam.'), KAP]], ['k3-metin', [AC, ...B('dugum/2', 'dugum-sil'), ...E(1, 'yanit'), IPU]], ['s3-bagsiz', [['yaz', 'alan/metin', YOKKI], KAP]], ['k3-bag', [AC, IPU]], ['s3-ters', [...O(2, 1), KAP]],
      ['s3-tek', [AC, ...B('dugum/2', 'bagsiz'), ...O(1, 2), KAP]], ['k3-iki', [AC, IPU]], ['k3-ikimetin', [...E(1, 'yanit'), IPU]], ['s3-tekbag', [['yaz', 'alan/metin', SONRA], KAP]], ['k3-ikibag', [AC, IPU]], ['s3-sozsuz', [...O(1, 3), KAP]], ['k3-soz', [AC, IPU]],
      ['s3-bosyazi', [...YAZ(2, ''), KAP]], ['s3-yazi', [AC, ...YAZ(2, 'Bana kılıç ver.'), KAP]], ['s3-donuyor', [AC, ...YAZ(2, YOKKI), ...O(2, 1), KAP]], ['k3-sozbag', [AC, ...B('dugum/2', 'bagsiz'), ...E(2, 'tepki', 'Al, bununla başla.'), IPU]], ['s3-sozbag', [KAP]], ['s3-yanlisok', [AC, ...O(1, 4), KAP]],
      ['s3-kapanmaz', [AC, ...B('dugum/1', 'bagsiz'), ...O(1, 2), ...O(1, 3), ...O(2, 4), ...O(3, 4), KAP]], ['s3-giris', [AC, ...B('dugum/2', 'giris-yap'), KAP]], ['k-kapat', [AC, ...B('dugum/1', 'giris-yap', 'dugum/3', 'bagsiz'), IPU]], ['s3-sec', [KAP]], ['k-konus', [IPU]], ['k3-sec', [...B('npc/ayla'), IPU]], ['s3-dogru', B('yanit/0')],
    ],
    4: [
      ['k4-ekle', [IPU]], ['s4-yok', [KAP, ...B('npc/ayla')]], ['k4-bag', [BAS, ...E(2, 'tetik'), IPU]], ['s4-bagsiz', [KAP]], ['k4-blok', [AC, ...O(2, 5), IPU]], ['s4-bos', [KAP]], ['s4-tur', [AC, ...TT('blok+', 'tur/sound'), BIT, KAP]], ['k4-ver', [AC, ...TT('blok/0', 'kaldir', 'blok+', 'tur/item'), IPU]], ['s4-al', [BIT, KAP]],
      ['k4-esya', [AC, ...TT('blok/0'), ['sec', 'alan/mod', 'ver'], IPU]], ['s4-ozne', [BIT, KAP]], ['k4-hedef', [AC, ...TT('blok/0'), ['sec', 'alan/esya/id', 'iron_sword'], IPU]], ['s4-esya', [['sec', 'alan/hedef', 'player'], ['sec', 'alan/esya/id', 'diamond_sword'], BIT, KAP]],
      ['s4-cok', [AC, ...TT('blok/0'), ['sec', 'alan/esya/id', 'iron_sword'], ['yaz', 'alan/esya/n', '3'], BIT, KAP]], ['s4-soz', [AC, ...TT('blok/0'), ['yaz', 'alan/esya/n', '1'], BIT, ...B('dugum/2', 'bagsiz'), ...O(2, 5), KAP]], ['s4-obur', [AC, ...B('dugum/2', 'bagsiz'), ...O(2, 4), ...O(3, 5), KAP]],
      ['s4-ilksoz', [AC, ...B('dugum/3', 'bagsiz'), ...O(1, 5), KAP]], ['s3-giris', [AC, ...B('dugum/2', 'giris-yap'), KAP]], ['k-kapat', [AC, ...B('dugum/1', 'giris-yap', 'bagsiz'), ...O(1, 2), ...O(1, 3), ...O(2, 5), IPU]], ['s4-dene', [KAP]], ['k-konus', [IPU]], ['k4-sec', [...B('npc/ayla'), IPU]], ['s4-dogru', B('yanit/0')],
    ],
    5: [
      ['k5-okundu', [IPU]], ['s5-okunmadi', [KAP, ...B('npc/ayla')]], ['s5-isaret', [BAS, ...B('dugum/1', 'alan/okundu'), ['yaz', 'alan/isaret', 'selam'], KAP]], ['s5-kosulsuz', [AC, ...B('dugum/1'), ['yaz', 'alan/isaret', ''], KAP]], ['k5-kosul', [AC, IPU]], ['k5-ikili', [...E(1, 'kosul'), IPU]], ['s5-giris', [KAP]],
      ['k5-blok', [AC, ...B('dugum/7', 'alan/ikili'), IPU]], ['s5-tekok', [...B('giris-yap'), KAP]], ['s5-boskosul', [AC, ...O(7, 6), ...O(7, 1), KAP]], ['k5-id', [AC, ...KK(7, 'blok+', 'tur/dialogue'), IPU]], ['s5-secilmedi', [BIT, KAP]], ['k5-hedef', [AC, ...KK(7, 'blok/0'), ['sec', 'alan/id', 'demirci'], IPU]], ['s5-ozne', [BIT, KAP]],
      ['s5-ikilisiz', [AC, ...KK(7, 'blok/0'), ['sec', 'alan/hedef', 'player'], BIT, ...B('alan/ikili'), KAP]], ['s5-ters', [AC, ...B('dugum/7', 'alan/ikili', 'bagsiz'), ...O(7, 1), ...O(7, 6), KAP]], ['k5-bir', [AC, ...B('dugum/7', 'bagsiz'), IPU]], ['k5-iki', [...O(7, 6), IPU]], ['s5-yanlissoz', [...O(7, 1), ...O(1, 6), KAP]],
      ['k5-giris', [AC, ...B('dugum/1', 'giris-yap', 'bagsiz'), ...O(1, 2), ...O(1, 3), IPU]], ['s5-girisyok', [...B('dugum/2', 'giris-yap'), KAP]], ['s5-tutmuyor', [AC, ...B('dugum/7', 'giris-yap'), ...KK(7, 'blok/0', 'kaldir', 'blok+', 'tur/item'), BIT, KAP]],
      ['k-kapat', [AC, ...KK(7, 'blok/0', 'kaldir', 'blok+', 'tur/dialogue'), ['sec', 'alan/id', 'demirci'], ['sec', 'alan/hedef', 'player'], BIT, IPU]], ['s5-konus', [KAP]], ['k-konus', [IPU]], ['k5-bitir', [...B('npc/ayla'), IPU]], ['s5-dogru', B('konusma/kapat')],
    ],
    6: [['s6-numara', 1], ['s6-yaratici', 2], ['s6-dogru', 0]],
    8: [
      ['k8-kosul', [IPU]], ['s8-yok', [KAP, ...B('npc/ayla')]], ['k8-bag', [BAS, ...E(1, 'kosul'), IPU]], ['s8-kosulbag', [KAP]], ['k8-blok', [AC, ...O(1, 4), IPU]], ['s8-yanitsiz', [KAP]], ['s8-boskosul', [AC, ...E(4, 'yanit', 'Bodrumu aç.'), ...O(4, 5), KAP]], ['k8-esya', [AC, ...KK(4, 'blok+', 'tur/item'), IPU]], ['s8-esya', [BIT, KAP]],
      ['k8-yer', [AC, ...KK(4, 'blok/0'), ['sec', 'alan/esya/id', ANAHTAR], IPU]], ['s8-ozne', [BIT, KAP]], ['k8-hedef', [AC, ...KK(4, 'blok/0'), ['sec', 'alan/yer', 'inventory'], IPU]], ['s8-ekipman', [['sec', 'alan/hedef', 'player'], ['sec', 'alan/yer', 'equipment'], BIT, KAP]], ['k8-soz', [AC, ...KK(4, 'blok/0'), ['sec', 'alan/yer', 'inventory'], BIT, IPU]], ['s8-kapandi', [KAP]],
      ['k8-sozbag', [AC, ...E(5, 'tepki', 'Sen önden git.'), IPU]], ['s8-elde', [...O(5, 6), ...KK(4, 'blok/0'), ['sec', 'alan/yer', 'held'], BIT, KAP]], ['s8-ters', [AC, ...KK(4, 'blok/0'), ['sec', 'alan/yer', 'inventory'], ...B('alan/degil'), BIT, KAP]], ['s8-yanitbag', [AC, ...KK(4, 'blok/0', 'alan/degil'), BIT, ...B('dugum/4', 'bagsiz'), KAP]], ['k8-yanitbag', [AC, IPU]],
      ['s8-yazi', [...YAZ(5, 'Kapıyı aç.'), KAP]], ['s8-herkes', [AC, ...YAZ(5, 'Bodrumu aç.'), ...O(1, 5), KAP]], ['s8-kimse', [AC, ...B('dugum/1', 'bagsiz'), ...O(1, 4), ...O(4, 5), ...O(4, 3), KAP]], ['k8-yanit', [AC, ...YAZ(5, ''), IPU]],
      ['k-kapat', [...YAZ(5, 'Bodrumu aç.'), ...B('dugum/4', 'bagsiz'), ...O(4, 5), ...B('dugum/1', 'bagsiz'), ...O(1, 3), ...O(1, 4), IPU]], ['s8-konus', [KAP]], ['k-konus', [IPU]], ['k8-sec', [...B('npc/ayla'), IPU]], ['s8-dogru', B('yanit/1')],
    ],
  },
};
