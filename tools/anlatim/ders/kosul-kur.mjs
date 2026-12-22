// 38. ders: koşul kutusu. Eşya, değil, ve ile veya, ifade, durum. Biçim: ../OKU.md (panel adımları)
import {GIRIS, K, OZET, S, ders} from './sahne/arac.mjs';
/** x, y, z aralığındaki bloklar; m verilirse renk numarası */
const B = (id, [x0, x1], [y0, y1], [z0, z1], m) => { const l = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) l.push(m === undefined ? [id, x, y, z] : [id, x, y, z, m]); return l; };
// Adımların dünyası: içinden tünel geçen dağ (ders dosyasındaki ortam satırlarıyla aynı bloklar)
const ELMAS = ['0,65,14', '1,64,14'], TAS = (x, y, z) => (ELMAS.includes([x, y, z].join()) ? 'diamond_ore' : (x + 19 * y + 6 * z) % 23 === 0 ? 'coal_ore' : (x + 7 * y + 2 * z) % 11 === 0 ? 'cobblestone' : 'stone');
const DAG = B('', [-7, 7], [64, 68], [6, 14]).filter(([, x, y, z]) => Math.abs(x) <= (y > 64 ? 71 - y : z % 3 ? 7 : 6) && (Math.abs(x) > 1 || y > 66 || z > 13)).map(([, x, y, z]) => [TAS(x, y, z), x, y, z]);
const MADEN = [...DAG, ...B('log', [-2, -2], [64, 66], [5, 5]), ...B('log', [2, 2], [64, 66], [5, 5]), ...B('planks', [-2, 2], [67, 67], [5, 5])];
const O1 = {kip: 1, kontrol: ['yuru', 'blok:0', 'el'], yerler: [['Madene yürü', 0.5, 10.5], ['Geri dön', 0.5, 0.5]], esyalar: [null, 'torch'], bloklar: MADEN, varliklar: []}, O2 = {...O1, esyalar: ['torch', null]};
const O3 = {...O1, kontrol: ['yuru', 'blok:0', 'el', 'gece']}, O6 = {...O1, kontrol: ['yuru', 'blok:0', 'sohbet'], defterGoster: true, defter: {puan: 4}};
// Anlatıcının kendi örneğinde eşya kazma
const KZ = 'iron_pickaxe', KAZ = {esyalar: [null, KZ]}, KAZ0 = {esyalar: [KZ, null]};
// Kurulumlar: maden bölgesi, yalnız etkin koşulu değişir
const IT = (id, o = {}) => ({tur: 'item', degil: false, veya: false, esya: {id, n: 1}, yer: 'held', hedef: 'subject', ...o}), ZA = (zaman, o = {}) => ({tur: 'world_time', degil: false, veya: false, zaman, en: 0, cok: 24000, ...o});
const KO = (...bloklar) => ({kip: 'kosul', bloklar, ifade: ''}), IF = (ifade) => ({kip: 'ifade', bloklar: [], ifade}), PUAN = {tur: 'state', degil: false, veya: false, id: 'puan', kiyas: '>=', deger: 10, metin: '', hedef: 'subject'};
const M = (etkin) => S({maden: K('p.sendTitleDurations(5, 30, 10);', 'p.sendTitle("§8Eski Maden");')}, {blocks: [{id: 'region', ad: 'Maden', x: 0, y: 64, z: 10, gecilir: false, varlik: false, etkin, gecikme: 0, siklik: 1,
  giris: [{tur: 'script', siklik: 1, ad: 'maden', fonksiyon: '', satirici: false, kod: ''}], cikis: [], tik: [], durumYaz: false, durum: '', hedef: 'global', eklemeli: true, birKez: false, sekiller: [{tur: 'box', x: 0, y: 1, z: 0.5, bx: 2, by: 2, bz: 3.5}]}]});
const BOS = M(KO()), MES = M(KO(IT('torch'))), KAZMA = M(KO(IT(KZ))), YAZI = M(IF('')), PUANLI = M(KO(PUAN));
// Tahta: camdan duvar (kırmızı kapalı), oyuncular, pencere ve altındaki yazı
const CAM = (x0, x1, z) => B('stained_glass', [x0, x1], [64, 66], [z, z], 14), YOK = (x0, x1, z) => B('air', [x0, x1], [64, 66], [z, z]);
const ECE = (yol, o = {}) => ({tur: 'player', ad: 'Ece', x: yol[0][1], z: yol[0][2], yol, ...o}), GOREVLI = {tur: 'villager', x: 3.4, z: 3.6, yon: 165};
/** Ortada oyun penceresi, altında tek yazı: telefonda ikisi birlikte görünür */
const PEN = (ad, o) => ({t: 'oyun', x: 560, y: 130, w: 800, h: 580, ad, ...o}), YAZ = (yazi, r, an, son, alt, altAn, o = {}) => ({t: 'buyuk', x: 560, w: 799, y: 730, yazi, punto: 104, r, an, son, ...(alt ? {alt, altAn} : {}), ...o});
/** Panel açıkken oyunun üstünde duran yazılı levhalar: [yazı, y, renk, an, son] */
const LEVHA = (...l) => l.map(([yazi, y, r, an, son]) => ({t: 'buyuk', yazi, x: 800, w: 1080, y, r, an, son, punto: 50, zemin: true}));
// Panelde aynı iş dizileri
const KAPAT = (z) => [[z, 'panelbas', 'bitti'], [z + '+10', 'panelkapat']], ITTI = (z, son) => [[z, 'fare', 'oyun'], [z, 'etiket', 'hotbar', 'geri itildi', 'pembe', son]];
const KY = (yol) => [['@0:şu', 'fare', 'panel:' + yol], ['@0:şu', 'isaret', 'panel:' + yol]], AC = (z) => [[z, 'fare', 'panel:blok/0'], [z, 'isaret', 'panel:blok/0']], YURU = (z) => [[z, 'fare', 'panel:yer/0'], [z, 'isaret', 'panel:yer/0']];
// Veya için yan yana, ve için arka arkaya iki kapı
const LAMBA = B('air', [2, 2], [64, 66], [4, 4]), TM = [...MADEN, ...LAMBA];
const DUV = (z, r, ...bos) => B('stonebrick', [-5, 5], [64, 67], [z, z]).filter(([, x, y]) => y > 66 || !bos.some(([a, b]) => x >= a && x <= b)).concat(bos.flatMap(([a, b], n) => B('wool', [a, b], [67, 67], [z, z], r[n])));
const VEK = [...LAMBA, ...DUV(6, [4], [-1, 1]), ...DUV(11, [3], [-1, 1])].filter(([, x]) => Math.abs(x) < 3), VEYAK = [...LAMBA, ...DUV(8, [3, 4], [-4, -2], [2, 4])];

export default ders({
  slug: 'kosul-kur', no: 38, seviye: 'orta', baslik: 'Koşul kur',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kurulum: MES, ortam: O1, duzen: 'oyun', on: 0.9, art: 1.6, c: [
      'Karşımda eski bir maden var. Kapısı yok, bekçisi yok. Giriyorum.',
      ['Giremedim! Görünmez bir duvar beni durdurdu.', null, 1],
      ['Elime bir meşale alıp yeniden yürüyorum.', null, 0.3],
      ['Bu kez bıraktı. Demek ki maden, kimi alacağını biliyor.', null, 0.8],
    ], i: [['@0:maden', 'fare', 'oyun'], ['@0:giriyorum', 'panelbas', 'yer/0'], ...ITTI('@1:görünmez', '@1!'), ['@2:meşale', 'panelsec', 'el', '1'], ['@2:yürüyorum', 'panelbas', 'yer/0'], ['@3:bıraktı', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 6, kurulum: PUANLI, ortam: O6, duzen: 'oyun', on: 0.4, art: 1.8, c: [
      'Bu da zor hâli. On puanı olmayanı almıyor, benim dört puanım var.',
      ['Puanımı artırıp bir daha yürüyorum.', null, 1.2],
      ['Açıldı! Üstelik bunun için tek satır kod yazmadım.', null, 0.8],
    ], i: [['@0:almıyor', 'panelbas', 'yer/0'], ['@0:dört', 'fare', 'defter'], ['@1:puanımı', 'sohbetyaz', '/mp state add @s puan 10'], ['@1:yürüyorum', 'panelbas', 'yer/0'], ['@2:açıldı', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: BOS, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Kodda eğer demek için if yazıyordun. Bugün aynı işi kod yazmadan yapacaksın.',
      'Eldeki eşyaya, saate ve puana bakan bir kapı kuracağız.',
      'Kullanacağın kutu diyalogda da, görevde de aynı. Bir kez öğren, her yerde işine yarasın.',
    ], perde: {gorsel: GIRIS(38, 'Orta', 'Koşul kur', [['Eldeki eşyaya bakmak', '@1:eşyaya'], ['Gece mi, gündüz mü?', '@1:saate'], ['Puanı yetene açmak', '@1:puana'], ['Her panelde aynı kutu', '@2:aynı']])}},
    {ad: 'gorevli', kisim: 'anlat', bolum: 'Kapıdaki görevli', gosteri: true, adim: 1, kurulum: BOS, ortam: O1, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Konserin kapısında bir görevli durur. Biletin varsa geçersin, yoksa geri dönersin.',
      'Bölgenin görevlisi de etkin koşuludur. Şart tutarsa yol açık. Tutmazsa oyuncu görünmez bir duvara çarpar.',
      'Koşul boşsa görevli yok demektir, herkes girer. Maden şu an öyle.',
    ], perde: {gorsel: [
      PEN('Maden', {bak: [[0, 0.5, -0.6, 0, 7, 2.6]], ek: [[0, TM], ['@1:görünmez', CAM(-1, 1, 6)], ['@2', YOK(-1, 1, 6)]],
        canlilar: [{...GOREVLI, bit: '@2'},
          ECE([[0, 1.6, 2.4], ['@0:biletin', 1.6, 2.4], ['@0:geçersin', 0.8, 5], ['@0:yoksa', 0.6, 9]], {el: 'paper', bit: '@0:dönersin'}), {tur: 'player', ad: 'Ayşe', x: -1.4, z: 1.6, yol: [[0, -1.4, 1.6], ['@0:geçersin', -1.4, 1.6], ['@0:yoksa', 0, 4], ['@0:geri', 0, 4], ['@1-6', -1.4, 1.4]], bit: '@1'},
          ECE([['@1', 1.4, 2], ['@1:şart', 1.4, 2], ['@1:yol', 0.6, 5], ['@1:tutmazsa', 0.6, 9]], {el: 'torch', bas: '@1', bit: '@1:duvara'}), {tur: 'player', ad: 'Ayşe', x: -1.4, z: 2, bas: '@1', bit: '@2', unlem: '@1:duvara', yol: [['@1', -1.4, 2], ['@1:tutmazsa', -1.4, 2], ['@1:görünmez', 0, 4.8]]},
          ...[['Ece', 1.2, 2.2, 0.8], ['Ayşe', -0.6, 1.4, 0.2], ['Can', 0.6, 0.8, 0.6]].map(([ad, x, z, b]) => ({tur: 'player', ad, x, z, bas: '@2', yol: [['@2', x, z], ['@2:herkes', x, z], ['@2:maden', b, z + 5]]}))]}),
      YAZ('Biletin var mı?', 'sari', 8, '@1-6'), YAZ('Etkin koşulu', 'pembe', '@1:etkin', '@1:şart-4'), YAZ('Şart tuttu', 'yesil', '@1:şart', '@1:tutmazsa-4', 'girer', '@1:yol'), YAZ('Şart tutmadı', 'pembe', '@1:tutmazsa', '@2-6', 'geri itilir', '@1:duvara'), YAZ('Koşul boş', 'mavi', '@2', undefined, 'herkes girer', '@2:herkes'),
    ]}},
    {ad: 'kazma', bolum: 'İlk koşulun', gosteri: true, adim: 1, kurulum: BOS, ortam: {...O1, ...KAZ}, duzen: 'oyun', on: 0.5, art: 1.6, c: [
      'Bir örnek kurayım. Madene yalnız kazması olan girsin. Maden düzenle düğmesine basıyorum.',
      ['Geçilebilir kutusu kapalı, yani bölge duvar olabiliyor. Altındaki etkin koşulunu açıyorum.', null, 0.2],
      ['Ekle, eşya. Listeden demir kazmayı seçiyorum. Nerede kutusu, elde kalıyor.', null, 0.2],
      ['Kapattım. Elim boş, yürüyorum.', null, 0.2], ['İşte duvar!', null, 1.4],
      ['Kazmayı elime alıyorum, yeniden yürüyorum. Geçtim!', null, 0.5],
    ], i: [
      ['@0:düğmesine', 'panelbas', 'blok/0'], ['@1:geçilebilir', 'fare', 'panel:alan/gecilir'], ['@1:geçilebilir', 'isaret', 'panel:alan/gecilir', '@1:altındaki'], ['@1:etkin', 'panelbas', 'alan/etkin'], ['@2:ekle', 'panelbas', 'blok+'], ['@2:eşya', 'panelbas', 'tur/item'], ['@2:demir', 'panelsec', 'alan/esya/id', KZ], ['@2:nerede', 'fare', 'panel:alan/yer'], ['@2:nerede', 'isaret', 'panel:alan/yer', '@2!'],
      ...KAPAT('@3:kapattım'), ['@3:elim', 'panelbas', 'yer/0'], ...ITTI('@4', '@5:kazmayı'), ['@5:kazmayı', 'panelsec', 'el', '1'], ['@5:yeniden', 'panelbas', 'yer/0'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu madene yalnız elinde meşale olan girebilsin.',
      'Şartı koy, paneli kapat. Bir kez eli boş, bir kez meşaleyle yürü.',
    ], i: [['@0:madene', 'fare', 'oyun'], ...AC('@1:şartı'), ['@1:eli', 'fare', 'panel:yer/0'], ['@1:meşaleyle', 'fare', 'panel:el']]},
    // ---- 2: değil ----
    {ad: 'degil', bolum: 'Tam tersi: değil', gosteri: true, adim: 2, kurulum: MES, ortam: O2, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Madenin dibinde yarasalar uyuyormuş. Işık görürlerse uyanırlar.',
      'Demek ki bu kez elinde meşale olmayan girmeli. Böyle bir koşul bloğu yok, gerek de yok.',
      'Her bloğun altında bir değil kutusu durur. İşaretlersen cevap ters döner, koddaki ünlem gibi.',
    ], perde: {gorsel: [
      PEN('Madenin dibi', {bak: [[0, 0.5, 7.2, 0, 4, 1.8], ['@0:ışık', 0.5, 7.2, 0, 4, 1.8], ['@0:uyanırlar', 0.5, 8, 0, 0, 1.8], ['@1', 0.5, 8, 0, 0, 1.8], ['@1:olmayan', 0.5, 7.2, 0, 4, 1.8]], elde: [[0, null], ['@0:ışık', 'torch'], ['@1:olmayan', null]], ek: [[0, MADEN], ['@0:ışık', [['torch', 1, 64, 10], ['torch', -1, 64, 11]]], ['@1:olmayan', [['air', 1, 64, 10], ['air', -1, 64, 11]]]],
        canlilar: [[-0.5, 65.3, 12.2, 1.5, -0.6], [0.6, 65.9, 12.5, -0.7, 1.5], [1.4, 65, 12, 0.4, 0.4]].map(([x, y, z, a, b], n) => ({tur: 'bat', ad: n === 1 ? 'yarasa' : undefined, x, y, z, yon: 180, yol: [[0, x, z], [`@0:uyanırlar+${n * 4}`, x, z], ['@0!+6', a, 10.4], ['@1:ki', b, 10.8], ['@1:kez', a, 10.2], ['@1:olmayan', b, 11], ['@1:girmeli', x, z]]}))}),
      YAZ('Şşş, uyuyorlar', 'mor', 6, '@0:uyanırlar-4'), YAZ('Uyandılar!', 'pembe', '@0:uyanırlar', '@1:olmayan-4'), YAZ('meşalesi olmayan', 'sari', '@1:olmayan', '@2-6', 'nasıl sorulur?', '@1:koşul', {punto: 88}), YAZ('Değil', 'yesil', '@2:değil', undefined, 'evet, hayır olur', '@2:ters'),
    ]}},
    {ad: 'kazmasiz', gosteri: true, adim: 2, kurulum: KAZMA, ortam: {...O2, ...KAZ0}, duzen: 'oyun', on: 0.5, art: 1.6, c: [
      'Diyelim ki kazması olan duvarları söküyor. Kazmalılar bu kez dışarıda kalsın.',
      ['Listede kazma bloğu var, silmiyorum. Altındaki değil kutusunu işaretliyorum.', null, 0.2],
      ['Soldaki adı da değişti. Değil, demir kazma tutuyor.', null, 0.2],
      ['Kapatıp kazmayla yürüyorum.', null, 0.2], ['Duvar! Elimi boşaltıp yürüyorum, açık!', null, 1.6],
    ], i: [
      ['@0:kazması', 'fare', 'hotbar'], ['@0:dışarıda', 'panelbas', 'blok/0'], ['@1:listede', 'panelbas', 'alan/etkin'], ['@1:değil', 'panelbas', 'alan/degil'], ['@2:soldaki', 'fare', 'panel:blok/0'], ['@2:soldaki', 'isaret', 'panel:blok/0', '@2!'],
      ...KAPAT('@3'), ['@3:kazmayla', 'panelbas', 'yer/0'], ...ITTI('@4', '@4:elimi'), ['@4:elimi', 'panelsec', 'el', '1'], ['@4:yürüyorum', 'panelbas', 'yer/0'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Meşale bloğu hazır. Onu silmeden şartı ters çevir, yarasalar uyumaya devam etsin.',
      'Sonra bir kez meşaleyle, bir kez eli boş yürü.',
    ], i: [...AC('@0:onu'), ['@1:meşaleyle', 'fare', 'panel:yer/0'], ['@1:eli', 'fare', 'panel:el']]},
    // ---- 3: ve, veya ----
    {ad: 'bag', bolum: 'Ve mi, veya mı?', gosteri: true, adim: 3, kurulum: MES, ortam: O3, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'İki şartın varsa, aralarına bir bağ girer. Ve bağı, arka arkaya iki kapı gibidir. İkisi de açıksa geçersin.',
      'Veya ise yan yana iki kapı. Biri açık olsa yeter, oradan geçersin.',
      'Hangisi lazım, bilmek için şartı Türkçe söyle. İkisi birden mi diyorsun, ya da mı diyorsun?',
    ], perde: {gorsel: [
      PEN('Ve', {gizle: '@1-6', bak: [[0, 8.6, 1.4, 50, 13, 4.4]], ek: [[0, [...VEK, ...CAM(-1, 1, 6), ...CAM(-1, 1, 11)]], ['@0:ikisi', YOK(-1, 1, 6)], ['@0:açıksa', YOK(-1, 1, 11)]],
        canlilar: [ECE([[0, 0.5, 3], ['@0:ikisi', 0.5, 4], ['@0:açıksa', 0.5, 9], ['@0!+12', 0.5, 14]])]}),
      PEN('Veya', {goster: '@1', gizle: '@2-6', bak: [[0, 0.5, -1.4, 0, 12, 4]], ek: [[0, [...VEYAK, ...CAM(-4, -2, 8), ...CAM(2, 4, 8)]], ['@1:biri', YOK(-4, -2, 8)]], canlilar: [ECE([['@1', 0.5, 3], ['@1:biri', 0.5, 3], ['@1:yeter', -2.4, 6], ['@1!', -2.6, 11]])]}),
      PEN('Hangisi?', {goster: '@2', bak: [[0, 0.5, -0.6, 0, 7, 2.6]], ek: [[0, [...TM, ...CAM(-1, 1, 6)]]], canlilar: [{...GOREVLI, unlem: '@2:türkçe'}, ECE([['@2', 0.6, 2.6], ['@2:söyle', 0.6, 3.6]], {el: 'torch'})]}),
      YAZ('Ve', 'sari', '@0:ve', '@1-6', 'ikisi de açık olmalı', '@0:ikisi'), YAZ('Veya', 'mavi', '@1', '@2-6', 'biri açıksa yeter', '@1:biri'), YAZ('ikisi birden: ve', 'sari', '@2:ikisi', '@2:ya-3', 0, 0, {punto: 92}), YAZ('ya da: veya', 'mavi', '@2:ya', undefined, 0, 0, {punto: 92}),
    ]}},
    {ad: 'vardiya', gosteri: true, adim: 3, kurulum: KAZMA, ortam: {...O3, ...KAZ0}, duzen: 'oyun', on: 0.5, art: 1.8, c: [
      'Bir gece vardiyası kurayım. Hem gece olacak, hem elinde kazma olacak.',
      ['Kazma bloğu hazır. Altına dünya zamanı ekliyorum, gece mi.', null, 0.2],
      ['Bağ kutusu hep sonraki blokta durur. Boşsa ve demektir, işaretlersen veya. Bana ve lazım, boş kalıyor.', null, 0.2],
      ['Elimde kazma var, ama gündüz.', null, 0.2], ['Almıyor.', null, 1.4],
      ['Gece yapıp yeniden yürüyorum. İkisi de tamam, girdim!', null, 0.8],
    ], i: [
      ['@0:kurayım', 'panelbas', 'blok/0'], ['@1:kazma', 'panelbas', 'alan/etkin'], ['@1:altına', 'panelbas', 'blok+'], ['@1:zamanı', 'panelbas', 'tur/world_time'], ['@1:gece', 'panelsec', 'alan/zaman', 'night'], ['@2:kutusu', 'fare', 'panel:alan/veya'], ['@2:kutusu', 'isaret', 'panel:alan/veya', '@2!'],
      ...KAPAT('@3:elimde'), ['@3:kazma', 'panelbas', 'yer/0'], ...ITTI('@4', '@5:gece'), ['@5:gece', 'panelbas', 'ayar/gece'], ['@5:yeniden', 'panelbas', 'yer/0'], ['@5:girdim', 'fare', 'oyun'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Yeni kural şu. Gündüz herkes girer, gece yalnız meşalesi olan.',
      'Zaman bloğunu ekle, bağı sen seç. Gece kutusunu açıp kapatarak dene.',
    ], i: [['@0:kural', 'fare', 'gorev'], ...AC('@1:zaman'), ['@1:gece', 'fare', 'panel:ayar/gece']]},
    // ---- 4: ayırma ----
    {ad: 'sira4', bolum: 'Bu kapı ne zaman açık?', gorev: 4, duzen: 'soru', c: [
      'Altı kapı, altı ayrı şart. Kimi hep açık, kimi hiç açılmaz, kimi de bazen.',
      'Birini seç, kendine sesli oku, sonra kutusuna koy.',
    ], i: [['@0:altı', 'fare', 'parca-0'], ['@0:hiç', 'fare', 'kutu-1'], ['@1:birini', 'fare', 'parca-0'], ['@1:birini', 'isaret', 'parca-0']]},
    // ---- 5: ifade ----
    {ad: 'ifade', bolum: 'Tek satırda yaz', gosteri: true, adim: 5, kurulum: YAZI, ortam: O3, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Aynı şartı yazıyla da kurabilirsin. Adı ifade. Tek satırdır, kopyalar başka bir bloğa yapıştırırsın.',
      'Soru sorar gibi okunur. Gündüz mü? Elinde elma var mı?',
      'İki ve işareti ve, iki dik çizgi veya. Ünlem de değil demek.',
      'İki kuralı var. Eşya adı çift tırnakta durur. Ve ile veya karışırsa da parantez koyarsın.',
    ], perde: {gorsel: [
      ...[['Gündüz mü?', 'sari', 6, 90], ['ve', 'mor', 12, 240], ['Elma tutuyor', 'mavi', 18, 390]].map(([yazi, r, an, y]) => ({t: 'buyuk', y, yazi, r, an, son: '@1:gündüz-4', punto: 96, x: 560, w: 800, zemin: true})), {t: 'buyuk', y: 590, yazi: 'İfade', punto: 180, r: 'pembe', an: '@0:adı', son: '@1:gündüz-4', alt: 'aynı şart, tek satır', altAn: '@0:tek'},
      {t: 'buyuk', y: 170, yazi: 'world_is_day()', punto: 104, r: 'sari', an: '@1:gündüz', son: '@2-6', alt: 'gündüz mü?', altAn: '@1:gündüz'}, {t: 'buyuk', y: 560, yazi: 'inv_holds("minecraft:apple")', punto: 104, r: 'mavi', an: '@1:elinde', son: '@2-6', alt: 'elinde elma var mı?', altAn: '@1:elinde'},
      ...[['&&  ve', 'sari', '@2', 110], ['||  veya', 'mavi', '@2:dik', 390], ['!  değil', 'yesil', '@2:ünlem', 670]].map(([yazi, r, an, y]) => ({t: 'buyuk', y, yazi, r, an, son: '@3:eşya-4', punto: 170})),
      {t: 'duzelt', x: 410, y: 150, w: 1100, baslik: 'Çift tırnak', yanlis: "inv_holds('minecraft:apple')", dogru: 'inv_holds("minecraft:apple")', an: '@3:eşya', duzelt: '@3:çift'}, {t: 'buyuk', y: 740, yazi: 'a && (b || c)', punto: 130, r: 'yesil', an: '@3:parantez'},
    ]}},
    {ad: 'yazarak', gosteri: true, adim: 5, kurulum: YAZI, ortam: {...O3, ...KAZ0}, duzen: 'oyun', on: 0.5, art: 1.8, c: [
      'Gece vardiyasını bu kez yazıyorum. Etkin satırı artık bir yazı kutusu.',
      ['Gece mi, ve elinde kazma var mı? Tek tırnak kullandım, bakalım.', null, 1.2],
      ['Altına uyarı çıktı. Okunamayan ifade yanlış sayılır, kapı kapalı kalır. Oyunda bu uyarıyı göremezsin.', null, 0.2],
      ['Çift tırnağa çevirdim, uyarı gitti.', null, 1],
      ['Gece yapıp giriyorum. Aynı kapı, tek satırla!', null, 0.8],
    ], i: [
      ['@0:yazıyorum', 'panelbas', 'blok/0'], ['@0:etkin', 'fare', 'panel:alan/etkin'], ['@0:etkin', 'isaret', 'panel:alan/etkin', '@0!'], ['@1:gece', 'panelyaz', 'alan/etkin', `world_is_night() && inv_holds('minecraft:${KZ}')`], ['@2:uyarı', 'isaret', 'panel:alan/etkin', '@2:oyunda'],
      ['@3:çift', 'panelyaz', 'alan/etkin', `"minecraft:${KZ}")`, 25], ['@4', 'panelkapat'], ['@4:gece', 'panelbas', 'ayar/gece'], ['@4:giriyorum', 'panelbas', 'yer/0'], ['@4:aynı', 'fare', 'oyun'],
    ], perde: {gorsel: LEVHA(['world_is_night()', 300, 'sari', '@1:gece', '@4-4'], ['&&', 400, 'pembe', '@1:ve', '@4-4'], [`inv_holds('minecraft:${KZ}')`, 500, 'mavi', '@1:elinde', '@3:çift'], [`inv_holds("minecraft:${KZ}")`, 500, 'yesil', '@3:çift+2', '@4-4'], ['okunamadı: kapı kapalı', 600, 'pembe', '@2:okunamayan', '@3:uyarı'])}},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Bir önceki kuralı bu kez yazıyla kur. Gündüz herkes girer, gece yalnız meşalesi olan.',
      'Gereken parçalar soldaki tabloda. Doğru işaretle bağla, kapat ve yürü.',
    ], i: [...AC('@0:yazıyla'), ['@1:tabloda', 'fare', 'metin'], ['@1:yürü', 'fare', 'panel:yer/0']]},
    // ---- 6: puan ----
    {ad: 'kimin', bolum: 'Zor hali: puanlı kapı', gosteri: true, adim: 6, kurulum: BOS, ortam: O6, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Durum bloğu deftere bakar. Peki kimin defterine? Genel kalırsa sunucununkine, orada kimsenin puanı yazmaz.',
      'Özne seçersen, kapıya gelen oyuncunun kendi defterine bakar.',
      'Karşılaştırma işareti de ince iş. Beş puanın var, şart beşten büyük. Olmadı! Büyük ya da eşit deseydi olurdu.',
    ], perde: {gorsel: [
      PEN('Puanlı kapı', {bak: [[0, 0.5, -0.6, 0, 7, 2.6]], ek: [[0, [...TM, ...CAM(-1, 1, 6)]], ['@1:kendi', YOK(-1, 1, 6)], ['@2', CAM(-1, 1, 6)], ['@2:eşit', YOK(-1, 1, 6)]],
        canlilar: [GOREVLI, ECE([[0, 1, 2], ['@0:kimin', 1, 2], ['@0:genel', 0.6, 4.6], ['@1', 0.6, 4.6], ['@1:kendi', 0.6, 4.6], ['@1!', 0.6, 9]], {bit: '@2', unlem: '@0:orada'}), ECE([['@2', 1, 2], ['@2:puanın', 1, 2], ['@2:büyük', 0.6, 4.6], ['@2:eşit', 0.6, 4.6], ['@2!', 0.6, 9]], {bas: '@2'})]}),
      YAZ('Kimin defteri?', 'sari', 8, '@0:genel-4'), YAZ('Genel', 'pembe', '@0:genel', '@1-6', 'puan satırı yok', '@0:orada'), YAZ('Özne', 'yesil', '@1:özne', '@2-6', 'Ece, puan: 12', '@1:kendi'), YAZ('puan: 5', 'sari', '@2', '@2:büyük-4'), YAZ('5 > 5', 'pembe', '@2:büyük', '@2:büyük#2-4', 'hayır', '@2:olmadı'), YAZ('5 >= 5', 'yesil', '@2:büyük#2', undefined, 'evet', '@2:olurdu'),
    ]}},
    {ad: 'genel', gosteri: true, adim: 6, kurulum: BOS, ortam: O6, duzen: 'oyun', on: 0.5, art: 1.8, c: [
      'Kolay bir örnek. Üçten fazla puanı olan girsin. Benim dört puanım var, geçmem lazım.',
      ['Durum bloğu ekliyorum. Anahtarı puan, büyüktür, üç.', null, 0.2],
      ['Kapatıp yürüyorum.', null, 0.2], ['Beni almadı!', null, 1.7],
      ['Çünkü hedef genel kalmış, sunucunun defterine bakıyor. Onu özne yapıyorum.', null, 0.2],
      ['Bir daha. Benim defterimi okudu ve açtı!', null, 0.8],
    ], i: [
      ['@0:kolay', 'panelbas', 'blok/0'], ['@0:dört', 'fare', 'defter'], ['@1:durum', 'panelbas', 'alan/etkin'], ['@1:bloğu', 'panelbas', 'blok+'], ['@1:ekliyorum', 'panelbas', 'tur/state'], ['@1:puan', 'panelyaz', 'alan/id', 'puan'], ['@1:büyüktür', 'panelsec', 'alan/kiyas', '>'], ['@1:üç', 'panelyaz', 'alan/deger', '3', 1],
      ...KAPAT('@2:kapatıp'), ['@2:yürüyorum', 'panelbas', 'yer/0'], ...ITTI('@3', '@4:çünkü'), ['@4:çünkü', 'panelbas', 'blok/0'], ['@4:hedef', 'panelbas', 'alan/etkin'], ['@4:genel', 'isaret', 'panel:alan/hedef', '@4:onu'], ['@4:özne', 'panelsec', 'alan/hedef', 'subject'], ...KAPAT('@5'), ['@5:daha', 'panelbas', 'yer/0'], ['@5:defterimi', 'fare', 'defter'],
    ]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Puanı on ya da daha fazla olan girsin. İşareti de, defteri de sen seç.',
      'Dört puanla bir dene. Sonra sohbetten puanını artır ve yeniden yürü.',
    ], i: [...AC('@0:puanı'), ['@1:dört', 'fare', 'panel:yer/0'], ['@1:sohbetten', 'fare', 'sohbetKutusu']]},
    // ---- 7: kendi oyununda ----
    {ad: 'sira7', bolum: 'Kendi oyununda', gorev: 7, duzen: 'soru', c: [
      'Şimdi aynı kapıyı kendi dünyanda kur. Yaratıcı moddayken de itilirsin, seyirciysen itilmezsin.',
      'Dört madde var. Her birini dene ve işaretle.',
    ], i: [['@0:aynı', 'fare', 'madde-0'], ['@1:dört', 'fare', 'madde-1'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kurulum: PUANLI, ortam: O6, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Koşul, kod yazmadan eğer demektir. Her panelde aynı kutudur.',
      'Değil cevabı ters çevirir. Ve ikisini birden ister, veya birine razı olur.',
      'İfadede çift tırnak kullan, karışırsa parantez koy.',
      'Oyuncunun kendi defteri içinse hedefi özne yap.',
    ], perde: {gorsel: OZET([['Koşul: kodsuz "eğer".', '@0:koşul'], ['Değil ters çevirir.', '@1'], ['Ve: ikisi birden. Veya: biri yeter.', '@1:ve'], ['İfadede çift tırnak.', '@2'], ['Oyuncunun defteri: hedef özne.', '@3']], 68)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Madenin artık kimi alacağını biliyor, eline sağlık! Sıradaki derste bir şalter kuracağız. İndirince demir kapı açılacak, lamba yanacak, muhafız kılıcını indirecek.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu'], goster: 's1-goster', baska: false,
      kilavuz: [
        {ad: 'k-ac', bitti: [{panel: 'alan/etkin'}, {kod: '"id":"torch"'}]}, {ad: 'k-kosul', bitti: [{panel: 'blok+'}, {kod: '"tur":"item"'}]}, {ad: 'k1-esya', bitti: {kod: '"tur":"item"'}}, {ad: 'k1-sec', bitti: {kod: '"id":"torch"'}},
        {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k1-bos', bitti: {yapti: '^bolge:itti:0'}}, {ad: 'k1-el', bitti: {yapti: '^bolge:gir:0'}},
      ],
      durum: [
        {kod: '"gecilir":true', ad: 's-gecilir'}, {kod: '"kip":"ifade"', neden: 'oyuncu', ad: 's-ifade'}, {kod: '"etkin":\\{"kip":"kosul","bloklar":\\[\\]', ad: 's1-bos'}, {kod: '"bloklar":\\[\\{"tur":"(?!item)', yok: '"tur":"item"', ad: 's1-tur'}, {kod: '"esya":\\{"id":""', ad: 's-secilmedi'},
        {kod: '"esya":\\{"id":"(?!torch")', ad: 's1-esya'}, {kod: '"degil":true', ad: 's-degil'}, {kod: '"yer":"inventory"', ad: 's1-canta'}, {kod: '"yer":"equipment"', ad: 's1-zirh'}, {kod: '"yer":"held","hedef":"object"', ad: 's1-hedef'},
        {neden: '^Eli boşken madene', ad: 's1-yuru', iyi: true}, {neden: '^Şimdi eline', ad: 's1-mesale', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu'], goster: 's2-goster', baska: false,
      kilavuz: [
        {ad: 'k-ac', bitti: [{panel: 'alan/etkin'}, {kod: '"degil":true'}]}, {ad: 'k-kosul', bitti: [{panel: 'alan/degil'}, {kod: '"degil":true'}]}, {ad: 'k2-degil', bitti: {kod: '"degil":true'}},
        {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k2-mesale', bitti: {yapti: '^bolge:itti:0'}}, {ad: 'k2-bos', bitti: {yapti: '^bolge:gir:0'}},
      ],
      durum: [
        {kod: '"gecilir":true', ad: 's-gecilir'}, {kod: '"kip":"ifade"', neden: 'oyuncu', ad: 's-ifade'}, {kod: '"etkin":\\{"kip":"kosul","bloklar":\\[\\]', ad: 's2-bos'}, {kod: '"degil":false,"veya":true', ad: 's2-veya'}, {kod: '"esya":\\{"id":"(?!torch")', ad: 's2-esya'},
        {kod: '"yer":"equipment"', ad: 's1-zirh'}, {kod: '"degil":false', ad: 's2-ayni'}, {neden: '^Bir kez meşaleyle', ad: 's2-yuru', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false,
      kilavuz: [
        {ad: 'k-ac', bitti: [{panel: 'alan/etkin'}, {kod: '"tur":"world_time"'}]}, {ad: 'k-kosul', bitti: [{panel: 'blok+'}, {kod: '"tur":"world_time"'}]}, {ad: 'k3-zaman', bitti: {kod: '"tur":"world_time"'}}, {ad: 'k3-bag', bitti: {kod: '"veya":true'}},
        {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k3-yuru', bitti: {yapti: '^bolge:gir:0'}},
      ],
      durum: [
        {kod: '"gecilir":true', ad: 's-gecilir'}, {kod: '"kip":"ifade"', neden: 'Bloklar', ad: 's-ifade'}, {kod: '"etkin":\\{"kip":"kosul","bloklar":\\[\\]', ad: 's3-bos'}, {yok: '"tur":"world_time"', neden: 'Bloklar', ad: 's3-tek'}, {yok: '"tur":"item"', neden: 'Bloklar', ad: 's3-mesalesiz'},
        {kod: '"zaman":"range"', neden: 'Bloklar', ad: 's3-aralik'}, {kod: '"degil":false,"veya":\\w+,"zaman":"night"', neden: 'Bloklar', ad: 's3-gece'}, {kod: '"degil":true', neden: 'Bloklar', ad: 's-degil'}, {kod: '"esya":\\{"id":""', ad: 's-secilmedi'}, {kod: '"yer":"inventory"', ad: 's1-canta'},
        {kod: '"bloklar":\\[\\{"tur":"\\w+","degil":false,"veya":true.*\\{"tur":"\\w+","degil":false,"veya":false', ad: 's3-ilk'}, {kod: '"bloklar":\\[\\{.*\\{"tur":"\\w+","degil":false,"veya":false', neden: 'Bloklar', ad: 's3-ve'}, {neden: '^Şimdi kendin dene', ad: 's3-yuru', iyi: true},
      ],
    },
    4: {dogru: ['s4-dogru'], ipucu: ['s4-ipucu'], tasi: {0: 's4-bos', 1: 's4-gunluk', 2: 's4-ikizaman', 3: 's4-kendi', 4: 's4-gece', 5: 's4-degil'}},
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', baska: false,
      kilavuz: [
        {ad: 'k-ac', bitti: [{panel: 'alan/etkin'}, {kod: 'world_is_\\w+\\(\\).*inv_holds'}]}, {ad: 'k5-gun', bitti: [{kod: 'world_is_\\w+\\(\\)'}, {kod: '"tur":"world_time"'}]}, {ad: 'k5-bag', bitti: [{kod: '\\|\\||!.*&&'}, {kod: '"veya":true'}]},
        {ad: 'k5-mesale', bitti: [{kod: 'inv_holds\\(\\\\"minecraft:torch\\\\"\\)'}, {kod: '"tur":"item"'}]}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k5-yuru', bitti: {yapti: '^bolge:gir:0'}},
      ],
      durum: [
        {kod: '"gecilir":true', ad: 's-gecilir'}, {kod: '"kip":"kosul"', neden: 'soldan sağa', ad: 's5-blok'}, {kod: '"ifade":"\\s*"', ad: 's5-bos'}, {kod: '"ifade":"[^"]*\'', ad: 's5-tirnak'}, {kod: 'inv_\\w+\\((?!\\\\")', neden: 'soldan sağa', ad: 's5-tirnaksiz'},
        {kod: 'inv_has\\(', neden: 'soldan sağa', ad: 's5-canta'}, {kod: '"ifade":"[^!]*&&', ad: 's5-ve'}, {kod: '"ifade":"[^|]*\\|[^|]', ad: 's5-tekcizgi'}, {kod: '"ifade":"[^!]*world_is_night\\(\\)', neden: 'soldan sağa', ad: 's5-gece'}, {yok: '\\|\\||&&', neden: 'soldan sağa', ad: 's5-yarim'},
        {neden: 'Gündüz meşaleyle gelen giremedi', ad: 's5-okunmadi'}, {neden: '^Paneli kapat ve', ad: 's5-yuru', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', baska: false,
      kilavuz: [
        {ad: 'k-ac', bitti: [{panel: 'alan/etkin'}, {kod: '"id":"puan"|state\\('}]}, {ad: 'k-kosul', bitti: [{panel: 'blok+'}, {kod: '"tur":"state"|state\\('}]}, {ad: 'k6-durum', bitti: {kod: '"tur":"state"|state\\('}}, {ad: 'k6-ad', bitti: {kod: '"id":"puan"|state\\('}},
        {ad: 'k6-kiyas', bitti: {kod: '"kiyas":">|state\\('}}, {ad: 'k6-deger', bitti: {kod: '"deger":[1-9]|state\\('}}, {ad: 'k6-ozne', bitti: {kod: '"metin":"","hedef":"subject"|state\\('}}, {ad: 'k-kapat', bitti: {acik: false}},
        {ad: 'k6-dene', bitti: {yapti: '^bolge:itti:0'}}, {ad: 'k6-komut', bitti: {yapti: '^komut:/mp state'}}, {ad: 'k6-gir', bitti: {yapti: '^bolge:gir:0'}},
      ],
      durum: [
        {kod: '"gecilir":true', ad: 's-gecilir'}, {kod: 'state\\(\\\\"puan\\\\"\\)', ad: 's6-ifade'}, {kod: '"etkin":\\{"kip":"kosul","bloklar":\\[\\]', ad: 's6-bos'}, {kod: '"tur":"state"[^}]*"id":""', ad: 's6-adsiz'}, {kod: '"tur":"state"[^}]*"hedef":"global"', ad: 's6-genel'}, {kod: '"degil":true', neden: 'puanı olan', ad: 's-degil'},
        {kod: '"kiyas":">"', neden: '^Tam 10', ad: 's6-buyuk'}, {kod: '"kiyas":"=="', neden: '25 puanı', ad: 's6-esit'}, {kod: '"kiyas":"<', ad: 's6-kucuk'}, {neden: '^9 puanı', ad: 's6-az'}, {kod: '"kiyas":">=?","deger":(?!10,)', neden: 'Tam 10', ad: 's6-cok'}, {neden: '25 puanı', ad: 's6-ad'}, {neden: '^Önce 4 puanla', ad: 's6-yuru', iyi: true},
      ],
    },
    7: {dogru: ['s7-dogru']},
  },
  tepki: {
    // Birkaç görevde aynı olan adımlar
    'k-ac': {c: ['Oyunun altındaki şu düzenle düğmesine bas. Madenin bölgesi oradan açılır.'], i: KY('blok/0')},
    'k-kosul': {c: ['Etkin satırındaki şu koşulu düzenle düğmesiyle listeyi aç.'], i: KY('alan/etkin')},
    'k-kapat': {c: ['Şart hazır. Paneli kapat, kendisi kaydolur.'], i: [['@0:paneli', 'fare', 'panel:kapat'], ['@0:paneli', 'isaret', 'panel:kapat']]},
    's-secilmedi': {c: ['Eşya bloğu var, ama hangi eşya olduğu boş kalmış. Listeyi aç ve meşaleyi seç.'], i: [['@0:listeyi', 'fare', 'panel:blok/0'], ['@0:listeyi', 'isaret', 'panel:blok/0']]},
    's-gecilir': {c: ['Geçilebilir kutusunu işaretlemişsin. Böyle olunca bölge kimseyi durduramaz, işaretini kaldır.'], i: [['@0:işaretini', 'fare', 'panel:blok/0']]},
    's-ifade': {c: ['Etkin satırı yazı kutusuna dönmüş. Onu birazdan kullanacağız. Şimdilik bloklara geç düğmesine bas.'], i: [['@0:etkin', 'fare', 'panel:blok/0']]},
    's-degil': {c: ['Değil kutusu işaretli, şart ters çalışıyor. İşaretini kaldırıp bir daha dene.'], i: [['@0:işaretini', 'fare', 'panel:blok/0']]},
    // 1: meşale
    's1-dogru': {c: ['Meşalesi olmayan duvara çarpıyor, olan geçiyor. Ne kapı koydun, ne kod yazdın!'], i: [['@0', 'kutla', 'oyun']]},
    'k1-esya': {c: ['Şu ekle düğmesine bas ve türlerden eşyayı seç.'], i: KY('blok+')},
    'k1-sec': {c: ['Hangi eşya olduğu boş duruyor. Şu kutudan meşaleyi seç.'], i: KY('alan/esya/id')},
    'k1-bos': {c: ['Şimdi dene. Elin boşken şu düğmeyle madene yürü.'], i: KY('yer/0')},
    'k1-el': {c: ['Duvar çalışıyor. Şimdi şu kutudan meşaleyi eline al, sonra yeniden yürü.'], i: KY('el')},
    's1-bos': {c: ['Eli boş gelen de girdi, çünkü koşul listesi boş. Paneli aç ve listeye bir eşya bloğu ekle.'], i: [['@0:eli', 'fare', 'oyun'], ...AC('@0:paneli')]},
    's1-tur': {c: ['Görevli bir şey soruyor, ama eşyayı değil. O bloğu kaldır, yerine eşya bloğu ekle.'], i: [['@0:o', 'fare', 'panel:blok/0']]},
    's1-esya': {c: ['Görevli başka bir eşya istiyor, o yüzden meşaleli de giremiyor. Eşya kutusundan meşaleyi seç.'], i: [['@0:eşya#2', 'fare', 'panel:blok/0']]},
    's1-canta': {c: ['Görevli çantaya da bakıyor, meşaleyi eline almayan bile giriyor. Nerede kutusunu elde yap.'], i: [['@0:nerede', 'fare', 'panel:blok/0']]},
    's1-zirh': {c: ['Görevli meşaleyi zırh yerinde arıyor, orada olmaz ki! Nerede kutusunu elde yap.'], i: [['@0:nerede', 'fare', 'panel:blok/0']]},
    's1-hedef': {c: ['Hedef nesne seçilmiş, burada nesne yok. Kapıya gelen oyuncu öznedir, onu seç.'], i: [['@0:onu', 'fare', 'panel:blok/0']]},
    's1-yuru': {c: ['Şart hazır, şimdi deneyelim. Elin boşken madene yürü.'], i: YURU('@0:madene')},
    's1-mesale': {c: ['Eli boşken çarptın, tam istediğimiz gibi. Şimdi elinde kutusundan meşaleyi seç ve yeniden yürü.'], i: [['@0:kutusundan', 'fare', 'panel:el'], ['@0:kutusundan', 'isaret', 'panel:el'], ['@0:yeniden', 'fare', 'panel:yer/0']]},
    's1-ipucu': {c: ['Koşul listesi boşsa herkes girer. Listede tek bir eşya bloğu olacak, sorusu da şu. Elinde meşale var mı?'], i: [['@0:listede', 'fare', 'panel:blok/0']]},
    's1-goster': {gosteri: true, kurulum: BOS, ortam: O1, c: [
      ['Etkin koşulunu açıp eşya ekliyorum.', null, 0.2], ['Eşya meşale, yeri elde.', null, 0.2], ['Kapatıp eli boş yürüyorum.', null, 0.2], ['Duvar! Meşaleyi alıp yeniden yürüyorum.', null, 1.6], ['Buyur, geç!', null, 0.8],
    ], i: [
      ['@0:etkin', 'panelbas', 'blok/0'], ['@0:koşulunu', 'panelbas', 'alan/etkin'], ['@0:eşya', 'panelbas', 'blok+'], ['@0:ekliyorum', 'panelbas', 'tur/item'], ['@1:meşale', 'panelsec', 'alan/esya/id', 'torch'], ['@1:yeri', 'fare', 'panel:alan/yer'],
      ...KAPAT('@2:kapatıp'), ['@2:eli', 'panelbas', 'yer/0'], ['@3:duvar', 'fare', 'oyun'], ['@3:meşaleyi', 'panelsec', 'el', '1'], ['@3:yeniden', 'panelbas', 'yer/0'],
    ]},
    // 2: değil
    's2-dogru': {c: ['Aynı blok, tek işaret, ve şart ters döndü. Yarasalar mışıl mışıl uyuyor!'], i: [['@0', 'kutla', 'oyun']]},
    'k2-degil': {c: ['Meşale bloğu açık duruyor. Altındaki şu değil kutusunu işaretle.'], i: KY('alan/degil')},
    'k2-mesale': {c: ['Şimdi dene. Elinde meşale varken şu düğmeye bas, bu kez duvar durdurmalı.'], i: KY('yer/0')},
    'k2-bos': {c: ['Işık içeri giremedi. Şimdi şu kutudan elini boşalt ve yeniden yürü.'], i: KY('el')},
    's2-bos': {c: ['Blok silinince görevli de gitti, yarasalar uyandı! Eşya bloğunu yeniden ekle, meşaleyi seç, değil kutusunu işaretle.'], i: [['@0:eşya', 'fare', 'panel:blok/0']]},
    's2-veya': {c: ['İşareti bir alttaki kutuya koymuşsun, o bağ kutusu. Onu boşalt, üstündeki değil kutusunu işaretle.'], i: [['@0:onu', 'fare', 'panel:blok/0']]},
    's2-esya': {c: ['Eşya değişmiş, yarasaları uyandıran şey meşale. Eşya kutusunu yine meşale yap, değil işaretli kalsın.'], i: [['@0:eşya#2', 'fare', 'panel:blok/0']]},
    's2-ayni': {c: ['Şart hâlâ ilk hâlinde, eli boş olan dışarıda kalıyor. Paneli aç ve bloğun altındaki değil kutusunu işaretle.'], i: AC('@0:paneli')},
    's2-yuru': {c: ['Şart ters döndü. Bir kez meşaleyle, bir kez eli boş yürü ki ikisini de gör.'], i: [...YURU('@0:meşaleyle'), ['@0:eli', 'fare', 'panel:el']]},
    's2-ipucu': {c: ['Bloğu silmene gerek yok. Doğru kutuyu işaretleyince listedeki adının başına değil sözü gelir.'], i: [['@0:doğru', 'fare', 'panel:blok/0']]},
    's2-goster': {gosteri: true, kurulum: MES, ortam: O2, c: [
      ['Meşale bloğunu açıyorum, değil kutusunu işaretliyorum.', null, 0.2], ['Kapatıp meşaleyle yürüyorum.', null, 0.2], ['Duvar! Elimi boşaltıp yeniden yürüyorum.', null, 1.6], ['Sessizce geçtim.', null, 0.8],
    ], i: [
      ['@0:meşale', 'panelbas', 'blok/0'], ['@0:açıyorum', 'panelbas', 'alan/etkin'], ['@0:değil', 'panelbas', 'alan/degil'], ...KAPAT('@1:kapatıp'), ['@1:meşaleyle', 'panelbas', 'yer/0'], ['@2:duvar', 'fare', 'oyun'], ['@2:elimi', 'panelsec', 'el', '1'], ['@2:yeniden', 'panelbas', 'yer/0'],
    ]},
    // 3: ve, veya
    's3-dogru': {c: ['Dört durumun dördü de doğru! Şartı Türkçe söyleyince bağ kendini ele veriyor.'], i: [['@0', 'kutla', 'oyun']]},
    'k3-zaman': {c: ['Şu ekle düğmesine bas ve dünya zamanını seç. Gündüz mü diye sorsun.'], i: KY('blok+')},
    'k3-bag': {c: ['İki blok hazır. Şimdi şu bağ kutusuna karar ver. İkisi birden mi gerek, biri yeter mi?'], i: KY('alan/veya')},
    'k3-yuru': {c: ['Kapı hazır. Şu düğmeyle madene yürü, sonra gece kutusunu açıp bir daha dene.'], i: KY('yer/0')},
    's3-bos': {c: ['Liste boş, gece eli boş gelen bile giriyor. Meşale bloğuyla gündüz bloğunu ekle.'], i: [['@0:meşale', 'fare', 'panel:blok/0']]},
    's3-tek': {c: ['Meşale tamam, ama gündüz eli boş gelen dışarıda kaldı. Listeye dünya zamanı bloğunu da ekle.'], i: AC('@0:listeye')},
    's3-mesalesiz': {c: ['Gündüz tamam, ama gece meşaleyle gelen dışarıda kaldı. Listede eşya bloğu da olmalı.'], i: [['@0:listede', 'fare', 'panel:blok/0']]},
    's3-aralik': {c: ['Saat aralığı da olurdu, ama sayıları tam tutturmak zor. Zaman koşulunu gündüz mü yap.'], i: [['@0:zaman', 'fare', 'panel:blok/0']]},
    's3-gece': {c: ['Blok gece mi diye soruyor. Biz gündüz herkesi almak istiyoruz, zaman koşulunu gündüz mü yap.'], i: [['@0:zaman', 'fare', 'panel:blok/0']]},
    's3-ilk': {c: ['Bağı ilk bloğa koymuşsun, onun önünde bağlanacak bir şey yok. İkinci bloğu seç ve kutuyu orada işaretle.'], i: [['@0:ikinci', 'fare', 'panel:blok/0']]},
    's3-ve': {c: ['Şu an bağ ve, yani hem gündüz hem meşale istiyor. İkinci blokta veya kutusunu işaretle.'], i: [['@0:ikinci', 'fare', 'panel:blok/0']]},
    's3-yuru': {c: ['Şart tamam. Şimdi gece kutusunu aç, meşaleyi eline al ve yürü.'], i: [['@0:gece', 'fare', 'panel:ayar/gece'], ['@0:gece', 'isaret', 'panel:ayar/gece'], ['@0:meşaleyi', 'fare', 'panel:el'], ['@0:yürü', 'fare', 'panel:yer/0']]},
    's3-ipucu': {c: ['Kuralı şöyle söyle. Gündüzse, ya da elinde meşale varsa girer. Bağın adı cümlenin içinde.'], i: [['@0:kuralı', 'fare', 'gorev']]},
    's3-ipucu2': {c: ['Bağ kutusu her zaman ikinci blokta işe yarar. Listeden onu seçip altına bak.'], i: [['@0:listeden', 'fare', 'panel:blok/0']]},
    's3-goster': {gosteri: true, kurulum: MES, ortam: O3, c: [
      ['Koşulu açıp dünya zamanı ekliyorum. Gündüz mü diye soruyor.', null, 0.2], ['Gündüz ya da meşale. O zaman bağ, veya.', null, 0.2], ['Kapatıp gündüz vakti eli boş yürüyorum.', null, 0.2], ['Açık! Gündüz herkes geçiyor.', null, 1.6],
    ], i: [
      ['@0:koşulu', 'panelbas', 'blok/0'], ['@0:açıp', 'panelbas', 'alan/etkin'], ['@0:dünya', 'panelbas', 'blok+'], ['@0:ekliyorum', 'panelbas', 'tur/world_time'], ['@0:gündüz', 'fare', 'panel:alan/zaman'], ['@1:bağ', 'panelbas', 'alan/veya'], ...KAPAT('@2:kapatıp'), ['@2:yürüyorum', 'panelbas', 'yer/0'],
    ]},
    // 4: ayırma
    's4-dogru': {c: ['Altısı da yerinde! En sık yapılan hata, ikisinde de açılsın derken ve seçmektir. Sen artık düşmezsin.'], i: [['@0', 'kutla', 'gorev']]},
    's4-ipucu': {c: ['Şartı gündüz, gece, meşaleli ve eli boş gelen için ayrı ayrı düşün. Kaç tanesi geçiyor?']},
    's4-bos': {c: ['Liste boşsa kapıda görevli yok demektir. Görevli yoksa kim durdurulur?']},
    's4-gunluk': {c: ['Bağ veya, birinin tutması yeter. İkisinin de tutmadığı bir saat var mı?']},
    's4-ikizaman': {c: ['Bağ ve, ikisi birden tutmalı. Hem gündüz hem gece olan bir an düşünebiliyor musun?']},
    's4-kendi': {c: ['Meşale elindeyse ikinci şart tutmaz, değilse ilki. İkisi birden ne zaman tutar?']},
    's4-gece': {c: ['Gece meşaleyle gelen ne olur? Gündüz gelen ne olur? İkisini yan yana düşün.']},
    's4-degil': {c: ['Değil gece, yani gündüz. Günün yarısında bir şey, öteki yarısında başka bir şey olur.']},
    // 5: ifade
    's5-dogru': {c: ['İki bloğu tek satıra sığdırdın! Kopyala, istediğin bloğa yapıştır, aynı kapı orada da çalışır.'], i: [['@0', 'kutla', 'oyun']]},
    'k5-gun': {c: ['Şu yazı kutusuna ilk soruyu yaz. Gündüz mü? Yazılışı soldaki tablonun başında.'], i: KY('alan/etkin')},
    'k5-bag': {c: ['İlk soru tamam. Bir boşluk bırak ve veya işaretini koy. İki dik çizgi, bitişik.'], i: [['@0:veya', 'fare', 'panel:alan/etkin'], ['@0:veya', 'isaret', 'panel:alan/etkin']]},
    'k5-mesale': {c: ['Bağ da tamam. Son soru, elinde meşale var mı? Eşyanın adı çift tırnak içinde olsun.'], i: [['@0:elinde', 'fare', 'panel:alan/etkin'], ['@0:elinde', 'isaret', 'panel:alan/etkin']]},
    'k5-yuru': {c: ['İfaden hazır. Şu düğmeyle madene yürü.'], i: KY('yer/0')},
    's5-bos': {c: ['Yazı kutusu hâlâ boş, herkes giriyor. Paneli aç ve etkin satırına ifadeyi yaz.'], i: AC('@0:paneli')},
    's5-tirnak': {c: ['Tek tırnak kullanmışsın, ifade onu tanımıyor. Eşyanın adını çift tırnak içine al.'], i: [['@0:eşyanın', 'fare', 'panel:blok/0']]},
    's5-tirnaksiz': {c: ['Eşyanın adı tırnaksız kalmış, ifade onu okuyamıyor. İki yanına çift tırnak koy.'], i: [['@0:iki', 'fare', 'panel:blok/0']]},
    's5-canta': {c: ['Bu soru çantaya bakıyor, meşaleyi eline almayan da giriyor. Tablodan elinde diye soranı al.'], i: [['@0:tablodan', 'fare', 'metin'], ['@0:elinde', 'fare', 'panel:blok/0']]},
    's5-ve': {c: ['İki soruyu ve ile bağlamışsın, ikisini birden istiyor. Biri yetsin, ortasına veya işaretini koy.'], i: [['@0:ortasına', 'fare', 'panel:blok/0']]},
    's5-tekcizgi': {c: ['Dik çizgi tek kalmış. Veya işareti iki dik çizgidir, aralarında boşluk olmaz.'], i: [['@0:veya', 'fare', 'panel:blok/0']]},
    's5-gece': {c: ['İlk soru gece mi olmuş, gündüz gelen kalıyor. Gündüzü soran parçayı yaz.'], i: [['@0:gündüzü', 'fare', 'metin']]},
    's5-yarim': {c: ['Kuralın yarısı yazılı. Öteki soruyu da ekle, aralarına veya işaretini koy.'], i: [['@0:öteki', 'fare', 'metin'], ['@0:aralarına', 'fare', 'panel:blok/0']]},
    's5-okunmadi': {c: ['Kapı herkese kapandı, demek ki ifade okunamadı. Paneli aç, kutunun altındaki uyarı nedenini söylüyor.'], i: AC('@0:paneli')},
    's5-blok': {c: ['Bloklara dönmüşsün, o da olur, ama şart daha tamam değil. İstersen ifadeye geç düğmesiyle yazıya dön.'], i: [['@0:ifadeye', 'fare', 'panel:blok/0']]},
    's5-yuru': {c: ['İfade doğru okunuyor. Şimdi madene yürü.'], i: YURU('@0:madene')},
    's5-ipucu': {c: ['Dik çizgi, bilgisayarda sağdaki alt tuşuyla küçüktür tuşundadır. Telefonda simge sayfasında durur.'], i: [['@0:dik', 'fare', 'panel:blok/0']]},
    's5-ipucu2': {c: ['Üç parça yan yana gelecek. Gündüz mü, veya işareti, elinde meşale var mı.'], i: [['@0:gündüz', 'fare', 'metin']]},
    's5-goster': {gosteri: true, kurulum: YAZI, ortam: O3, duzen: 'oyun', c: [
      ['Yazı kutusuna giriyorum. Gündüz mü, veya, elinde meşale var mı?', null, 0.2], ['Altında uyarı yok, demek ki okundu.', null, 1.4], ['Kapatıp yürüyorum.', null, 0.2], ['Tek satırla açıldı!', null, 1.6],
    ], i: [['@0:yazı', 'panelbas', 'blok/0'], ['@0:gündüz', 'panelyaz', 'alan/etkin', 'world_is_day() || inv_holds("minecraft:torch")'], ['@1:altında', 'fare', 'panel:alan/etkin'], ['@2:kapatıp', 'panelkapat'], ['@2:yürüyorum', 'panelbas', 'yer/0']],
    perde: {gorsel: LEVHA(['world_is_day()', 340, 'sari', '@0:gündüz', '@2-4'], ['||', 440, 'pembe', '@0:veya', '@2-4'], ['inv_holds("minecraft:torch")', 540, 'mavi', '@0:elinde', '@2-4'])}},
    // 6: puan
    's6-dogru': {c: ['Dörtle çarptın, puanın artınca geçtin. Kapı herkesin kendi defterine bakıyor!'], i: [['@0', 'kutla', 'oyun']]},
    'k6-durum': {c: ['Şu ekle düğmesine bas ve türlerden durumu seç.'], i: KY('blok+')},
    'k6-ad': {c: ['Şu durum anahtarı kutusuna satırın adını yaz, puan.'], i: KY('alan/id')},
    'k6-kiyas': {c: ['Şu karşılaştırma kutusunu ayarla. Tam on puanı olan da girebilsin.'], i: KY('alan/kiyas')},
    'k6-deger': {c: ['Şu değer kutusu sıfır duruyor. Kaç puan istiyorsak onu yaz.'], i: KY('alan/deger')},
    'k6-ozne': {c: ['Şu hedef kutusu genel duruyor, sunucunun defterine bakar. Kapıya gelen oyuncuyu, yani özneyi seç.'], i: KY('alan/hedef')},
    'k6-dene': {c: ['Şart hazır. Dört puanla şu düğmeye bas, bir çarp bakalım.'], i: KY('yer/0')},
    'k6-komut': {c: ['Dört puan yetmedi, tam istediğimiz gibi. Şimdi sohbete soldaki puan komutunu yaz.'], i: [['@0:sohbete', 'fare', 'sohbetKutusu'], ['@0:sohbete', 'isaret', 'sohbetKutusu']]},
    'k6-gir': {c: ['Puanın arttı, defterinde görünüyor. Şu düğmeyle yeniden yürü.'], i: [['@0:defterinde', 'fare', 'defter'], ...KY('yer/0')]},
    's6-bos': {c: ['Koşul listesi boş, puanı yetmeyen de giriyor. Paneli aç ve listeye durum bloğu ekle.'], i: AC('@0:paneli')},
    's6-adsiz': {c: ['Durum bloğu var, ama hangi satıra bakacağı boş. Durum anahtarına puan yaz.'], i: [['@0:durum#2', 'fare', 'panel:blok/0']]},
    's6-genel': {c: ['Hedef genel kalmış, sunucunun defterinde puan yok. Kimsenin puanını göremiyor, hedefi özne yap.'], i: [['@0:puan', 'fare', 'defter'], ['@0:hedefi', 'fare', 'panel:blok/0']]},
    's6-buyuk': {c: ['Tam on puanı olan kapıda kaldı. Büyüktür işareti eşit olanı saymaz, büyük eşiti seç.'], i: [['@0:büyük#2', 'fare', 'panel:blok/0']]},
    's6-esit': {c: ['Şu an yalnız tam on puanı olan giriyor, yirmi beş puanı olan kalıyor. Büyük eşiti seç.'], i: [['@0:büyük', 'fare', 'panel:blok/0']]},
    's6-kucuk': {c: ['İşaret ters duruyor, puanı az olanı alıyor. Ağzı sola bakan büyük eşiti seç.'], i: [['@0:ağzı', 'fare', 'panel:blok/0']]},
    's6-az': {c: ['Dokuz puanı olan da girdi, kapı fazla cömert. Değer kutusundaki sayıyı on yap.'], i: [['@0:değer', 'fare', 'panel:blok/0']]},
    's6-cok': {c: ['Tam on puanı olan giremedi, kapı daha fazlasını istiyor. Değer kutusunu on yap.'], i: [['@0:değer', 'fare', 'panel:blok/0']]},
    's6-ad': {c: ['Puanı bol olan bile giremiyor, kapı satırı bulamıyor. Anahtar harfi harfine puan olsun, küçük harfle.'], i: [['@0:anahtar', 'fare', 'panel:blok/0'], ['@0:puan#2', 'fare', 'defter']]},
    's6-ifade': {c: ['İfadede ikinci kutu eksik, o olmayınca sunucunun defterine bakılır. Puanın yanına virgül koy, oyuncunun işaretini ekle.'], i: [['@0:puanın', 'fare', 'panel:blok/0']]},
    's6-yuru': {c: ['Şart hazır. Dört puanla bir çarp, sonra sohbetten puanını artırıp yeniden yürü.'], i: [...YURU('@0:dört'), ['@0:sohbetten', 'fare', 'sohbetKutusu']]},
    's6-ipucu': {c: ['İki şeyi kontrol et. Tam on puan sayılıyor mu? Bakılan defter kimin?'], i: [['@0:defter', 'fare', 'defter']]},
    's6-ipucu2': {c: ['Kapıya gelen oyuncu, koşulun öznesidir. Puan satırı da onun defterinde.'], i: [['@0:puan', 'fare', 'defter']]},
    's6-goster': {gosteri: true, kurulum: BOS, ortam: O6, c: [
      ['Durum bloğu ekliyorum, anahtarı puan.', null, 0.2], ['Büyük eşit, on. Hedef özne.', null, 0.2], ['Kapatıp dört puanla yürüyorum.', null, 0.2], ['Duvar! Puanımı artırıyorum, on dört oldu.', null, 1.3], ['Yeniden yürüyorum. Kapı açıldı!', null, 0.8],
    ], i: [
      ['@0:durum', 'panelbas', 'blok/0'], ['@0:durum', 'panelbas', 'alan/etkin'], ['@0:bloğu', 'panelbas', 'blok+'], ['@0:ekliyorum', 'panelbas', 'tur/state'], ['@0:puan', 'panelyaz', 'alan/id', 'puan'], ['@1:büyük', 'panelsec', 'alan/kiyas', '>='], ['@1:on', 'panelyaz', 'alan/deger', '10', 1], ['@1:özne', 'panelsec', 'alan/hedef', 'subject'],
      ...KAPAT('@2:kapatıp'), ['@2:yürüyorum', 'panelbas', 'yer/0'], ['@3:duvar', 'fare', 'oyun'], ['@3:puanımı', 'sohbetyaz', '/mp state add @s puan 10'], ['@3:oldu', 'fare', 'defter'], ['@4:yeniden', 'panelbas', 'yer/0'],
    ]},
    's7-dogru': {c: ['Kendi kapın, kendi kuralın! Aynı kutuyu görevde, diyalogda, üretim masasında da göreceksin.']},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['k-ac', [['ipucu']]], ['k-kosul', [['bas', 'blok/0'], ['ipucu']]], ['s-ifade', [['bas', 'cevir/etkin'], ['bas', 'kapat']]], ['s-gecilir', [['bas', 'blok/0'], ['bas', 'cevir/etkin'], ['bas', 'alan/gecilir'], ['bas', 'kapat']]], ['k1-esya', [['bas', 'blok/0'], ['bas', 'alan/gecilir'], ['bas', 'alan/etkin'], ['ipucu']]],
      ['s1-tur', [['bas', 'blok+'], ['bas', 'tur/world_time'], ['bas', 'bitti'], ['bas', 'kapat']]], ['k1-sec', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['bas', 'kaldir'], ['bas', 'blok+'], ['bas', 'tur/item'], ['ipucu']]], ['s-secilmedi', [['bas', 'bitti'], ['bas', 'kapat']]],
      ['s1-esya', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['sec', 'alan/esya/id', 'apple'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s1-canta', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['sec', 'alan/esya/id', 'torch'], ['sec', 'alan/yer', 'inventory'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s1-zirh', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['sec', 'alan/yer', 'equipment'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s-degil', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['sec', 'alan/yer', 'held'], ['bas', 'alan/degil'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s1-hedef', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['bas', 'alan/degil'], ['sec', 'alan/hedef', 'object'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k-kapat', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['sec', 'alan/hedef', 'subject'], ['ipucu']]], ['s1-yuru', [['bas', 'bitti'], ['bas', 'kapat']]], ['k1-bos', [['ipucu']]], ['s1-mesale', [['bas', 'yer/0']]], ['k1-el', [['ipucu']]], ['s1-bos', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'kapat'], ['bas', 'yer/0']]],
      ['s1-dogru', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['bas', 'blok+'], ['bas', 'tur/item'], ['sec', 'alan/esya/id', 'torch'], ['bas', 'bitti'], ['bas', 'kapat']]],
    ],
    2: [
      ['k-ac', [['ipucu']]], ['s2-ayni', [['bas', 'blok/0'], ['yaz', 'alan/siklik', '2'], ['bas', 'kapat']]], ['k-kosul', [['bas', 'blok/0'], ['ipucu']]], ['s-ifade', [['bas', 'cevir/etkin'], ['bas', 'kapat']]], ['s-gecilir', [['bas', 'blok/0'], ['bas', 'cevir/etkin'], ['bas', 'alan/gecilir'], ['bas', 'kapat']]],
      ['k2-degil', [['bas', 'blok/0'], ['bas', 'alan/gecilir'], ['bas', 'alan/etkin'], ['ipucu']]], ['s2-veya', [['bas', 'alan/veya'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s2-esya', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['bas', 'alan/veya'], ['bas', 'alan/degil'], ['sec', 'alan/esya/id', 'apple'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s1-zirh', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['sec', 'alan/esya/id', 'torch'], ['sec', 'alan/yer', 'equipment'], ['bas', 'bitti'], ['bas', 'kapat']]], 
      ['k-kapat', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['sec', 'alan/yer', 'held'], ['ipucu']]], ['s2-yuru', [['bas', 'bitti'], ['bas', 'kapat']]], ['k2-mesale', [['ipucu']]],
      ['s2-bos', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'kapat'], ['bas', 'yer/0']]], ['s2-dogru', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['bas', 'blok+'], ['bas', 'tur/item'], ['sec', 'alan/esya/id', 'torch'], ['bas', 'alan/degil'], ['bas', 'bitti'], ['bas', 'kapat']]],
    ],
    3: [
      ['k-ac', [['ipucu']]], ['s3-tek', [['bas', 'blok/0'], ['yaz', 'alan/siklik', '2'], ['bas', 'kapat']]], ['k-kosul', [['bas', 'blok/0'], ['ipucu']]], ['k3-zaman', [['bas', 'alan/etkin'], ['ipucu']]], ['k3-bag', [['bas', 'blok+'], ['bas', 'tur/world_time'], ['ipucu']]], ['s3-ve', [['bas', 'bitti'], ['bas', 'kapat']]],
      ['s3-ilk', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['bas', 'blok/0'], ['bas', 'alan/veya'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s3-gece', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['bas', 'blok/0'], ['bas', 'alan/veya'], ['bas', 'blok/1'], ['bas', 'alan/veya'], ['sec', 'alan/zaman', 'night'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s3-aralik', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['bas', 'blok/1'], ['sec', 'alan/zaman', 'range'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s-degil', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['bas', 'blok/1'], ['sec', 'alan/zaman', 'day'], ['bas', 'alan/degil'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s1-canta', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['bas', 'blok/1'], ['bas', 'alan/degil'], ['bas', 'blok/0'], ['sec', 'alan/yer', 'inventory'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s3-mesalesiz', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['bas', 'blok/0'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s3-bos', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s-secilmedi', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['bas', 'blok+'], ['bas', 'tur/world_time'], ['bas', 'blok+'], ['bas', 'tur/item'], ['bas', 'alan/veya'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s3-yuru', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['bas', 'blok/1'], ['sec', 'alan/esya/id', 'torch'], ['bas', 'bitti'], ['bas', 'kapat']]], ['k3-yuru', [['ipucu']]], ['s3-dogru', [['bas', 'yer/0']]],
    ],
    5: [
      ['k-ac', [['ipucu']]], ['s5-bos', [['bas', 'blok/0'], ['yaz', 'alan/siklik', '2'], ['bas', 'kapat']]], ['k5-gun', [['bas', 'blok/0'], ['ipucu']]], ['s5-yarim', [['yaz', 'alan/etkin', 'world_is_day()'], ['bas', 'kapat']]], ['k5-bag', [['bas', 'blok/0'], ['ipucu']]], ['s5-tekcizgi', [['yaz', 'alan/etkin', 'world_is_day() | inv_holds("minecraft:torch")'], ['bas', 'kapat']]],
      ['k5-mesale', [['bas', 'blok/0'], ['yaz', 'alan/etkin', 'world_is_day() || '], ['ipucu']]], ['s5-tirnak', [['yaz', 'alan/etkin', "world_is_day() || inv_holds('minecraft:torch')"], ['bas', 'kapat']]], ['s5-tirnaksiz', [['bas', 'blok/0'], ['yaz', 'alan/etkin', 'world_is_day() || inv_holds(minecraft:torch)'], ['bas', 'kapat']]],
      ['s5-canta', [['bas', 'blok/0'], ['yaz', 'alan/etkin', 'world_is_day() || inv_has("minecraft:torch")'], ['bas', 'kapat']]], ['s5-ve', [['bas', 'blok/0'], ['yaz', 'alan/etkin', 'world_is_day() && inv_holds("minecraft:torch")'], ['bas', 'kapat']]], ['s5-gece', [['bas', 'blok/0'], ['yaz', 'alan/etkin', 'world_is_night() || inv_holds("minecraft:torch")'], ['bas', 'kapat']]],
      ['s5-okunmadi', [['bas', 'blok/0'], ['yaz', 'alan/etkin', 'world_is_day( || inv_holds("minecraft:torch")'], ['bas', 'kapat']]], ['s5-blok', [['bas', 'blok/0'], ['bas', 'cevir/etkin'], ['bas', 'alan/etkin'], ['bas', 'blok+'], ['bas', 'tur/world_time'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k-kapat', [['bas', 'blok/0'], ['bas', 'cevir/etkin'], ['yaz', 'alan/etkin', 'world_is_day() || inv_holds("minecraft:torch")'], ['ipucu']]], ['s5-yuru', [['bas', 'kapat']]], ['k5-yuru', [['ipucu']]], ['s5-dogru', [['bas', 'yer/0']]],
    ],
    6: [
      ['k-ac', [['ipucu']]], ['s6-bos', [['bas', 'blok/0'], ['yaz', 'alan/siklik', '2'], ['bas', 'kapat']]], ['k-kosul', [['bas', 'blok/0'], ['ipucu']]], ['k6-durum', [['bas', 'alan/etkin'], ['ipucu']]], ['k6-ad', [['bas', 'blok+'], ['bas', 'tur/state'], ['ipucu']]], ['s6-adsiz', [['bas', 'bitti'], ['bas', 'kapat']]],
      ['k6-kiyas', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['yaz', 'alan/id', 'puan'], ['ipucu']]], ['k6-deger', [['sec', 'alan/kiyas', '>='], ['ipucu']]], ['k6-ozne', [['yaz', 'alan/deger', '10'], ['ipucu']]], ['s6-genel', [['bas', 'bitti'], ['bas', 'kapat']]],
      ['s6-buyuk', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['sec', 'alan/hedef', 'subject'], ['sec', 'alan/kiyas', '>'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s6-esit', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['sec', 'alan/kiyas', '=='], ['bas', 'bitti'], ['bas', 'kapat']]], ['s6-kucuk', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['sec', 'alan/kiyas', '<='], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s-degil', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['sec', 'alan/kiyas', '>='], ['bas', 'alan/degil'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s6-az', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['bas', 'alan/degil'], ['yaz', 'alan/deger', '4'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s6-cok', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['yaz', 'alan/deger', '15'], ['bas', 'bitti'], ['bas', 'kapat'], ['bas', 'yer/0']]], ['s6-ad', [['bas', 'blok/0'], ['bas', 'alan/etkin'], ['yaz', 'alan/deger', '10'], ['yaz', 'alan/id', 'Puan'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s6-ifade', [['bas', 'blok/0'], ['bas', 'cevir/etkin'], ['yaz', 'alan/etkin', 'state("puan") >= 10'], ['bas', 'kapat']]], ['k-kapat', [['bas', 'blok/0'], ['yaz', 'alan/etkin', 'state("puan", "@p") >= 10'], ['ipucu']]], ['s6-yuru', [['bas', 'kapat']]], ['k6-komut', [['ipucu']]], ['s6-dogru', [['sohbet', '/mp state add @s puan 10'], ['bas', 'yer/0']]],
    ],
  },
});
