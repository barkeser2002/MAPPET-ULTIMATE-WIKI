// 37. ders: bölge kur. Giriş, çıkış, tik listeleri ve durum yazma. Biçim: ../OKU.md (panel adımları)
import {GIRIS, KOY3, OZET, S, UCLU, ders} from './sahne/arac.mjs';
/** x, y, z aralığındaki bloklar; al verilirse yalnız onun evet dedikleri */
const B = (id, [x0, x1], [y0, y1], [z0, z1], al = () => true) => { const l = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) if (al(x, y, z)) l.push([id, x, y, z]); return l; };
/** İçi boş ev: kapı ortada, iki yanında cam, üstü düz çatı */
const EV = (duvar, cati, x, z, tavan) => {
  const cam = (a, y, b) => b === z && y === 65 && (a === x + 1 || a === x + 3), delik = (a, y, b) => cam(a, y, b) || b === z && a === x + 2 && y < 66;
  return [...B(duvar, [x, x + 4], [64, 66], [z, z + 3], (a, y, b) => (a === x || a === x + 4 || b === z || b === z + 3) && !delik(a, y, b)), ...B('glass', [x, x + 4], [65, 65], [z, z], cam), ...B(cati, [x, x + 4], [tavan, tavan], [z, z + 3])];
};
// Adımların dünyası (ders dosyasındaki ortam satırlarıyla aynı bloklar)
const KAPI = (z) => [...B('stonebrick', [-3, -3], [64, 67], [z, z]), ...B('stonebrick', [3, 3], [64, 67], [z, z]), ...B('stonebrick', [-3, 3], [68, 68], [z, z]), ['glowstone', -3, 69, z], ['glowstone', 3, 69, z], ...B('fence', [-6, 6], [64, 64], [z, z], (x) => Math.abs(x) > 3)];
const KOYU = [...KAPI(6), ...EV('planks', 'planks', -9, 12, 67), ...EV('stonebrick', 'planks', 4, 12, 67), ['red_flower', -3, 64, 8], ['yellow_flower', 3, 64, 8], ['hay_block', 8, 64, 10]];
const HAVUZ = [...B('quartz_block', [-3, 3], [63, 63], [4, 9], (x, y, z) => Math.abs(x) === 3 || z === 4 || z === 9), ...B('stained_glass', [-2, 2], [62, 62], [5, 8]), ...B('packed_ice', [-2, 2], [63, 63], [5, 8]), ...[[-3, 4], [3, 4], [-3, 9], [3, 9]].map(([x, z]) => ['sea_lantern', x, 64, z])];
const VAR = {varliklar: [['villager', 2.6, 11], ['chicken', -2.4, 10], ['sheep', -5.4, 9.4]]};
const O1 = {kip: 1, kontrol: ['yuru', 'blok:0'], yerler: [['Köye gir', 0.5, 10.5], ['Köyden çık', 0.5, 0.5]], bloklar: KOYU, ...VAR}, O6 = {...O1, defterGoster: true};
const O5 = {kip: 1, can: 6, kontrol: ['yuru', 'blok:0', 'can'], yerler: [['Kaplıcaya gir', 0.5, 6.5], ['Kaplıcadan çık', 0.5, 0.5]], bloklar: HAVUZ, varliklar: [['chicken', 5, 8]]};
// Scriptler
const KOYS = {koy: ['function giris(c)', '{', '    var p = c.getSubject();', '', '    p.sendTitleDurations(10, 40, 10);', '    p.sendTitle("§6Çınar Köyü");', '    p.sendSubtitle("§7Hoş geldin " + p.getName());', '}', '', 'function cikis(c)', '{', '    c.getSubject().sendActionBar("§7Yolun açık olsun");', '}']};
const KAPS = {kaplica: ['function main(c)', '{', '    var p = c.getSubject();', '', '    p.setHp(p.getHp() + 1);', '    p.sendActionBar("§b+ yarım kalp");', '}']};
const PAZS = {pazar: ['function acilis(c)', '{', '    c.getSubject().sendTitle("§ePazar Yeri");', '}', '', 'function kapanis(c)', '{', '    c.getSubject().sendActionBar("§7Yine bekleriz");', '}']};
const BUHS = {buhar: ['function main(c)', '{', '    var p = c.getSubject();', '', '    p.send("§b" + Math.floor(p.getStates().add("buhar", 1)) + " §7Fısss...");', '}']};
// Kurulumlar
const SC = (ad, fonksiyon = '') => ({tur: 'script', siklik: 1, ad, fonksiyon, satirici: false, kod: ''}), CAN = {tur: 'sound', siklik: 1, ses: 'block.note.bell', hedef: 'subject'};
const BOL = (sekil, o = {}) => [{id: 'region', ad: 'Köy', x: 0, y: 64, z: 10, gecilir: true, varlik: false, etkin: {kip: 'kosul', bloklar: [], ifade: ''}, gecikme: 0, siklik: 3, giris: [], cikis: [], tik: [], durumYaz: false, durum: '', hedef: 'global', eklemeli: true, birKez: false, sekiller: [{tur: 'box', x: 0, y: 0, z: 0, ...sekil}], ...o}];
const BIR = {bx: 1, by: 1, bz: 1}, TAM = {bx: 5, by: 3, bz: 3}, KAP = [{z: 0.5, bx: 2.5, by: 2, bz: 2}, {ad: 'Kaplıca', z: 6}], G = (s, ...b) => S(s, {blocks: BOL(...b)});
const G1 = G(KOYS, BIR), G2 = G(KOYS, TAM), G3 = G(KOYS, TAM, {giris: [SC('koy', 'giris')]}), G5 = G(KAPS, ...KAP), G6 = G(KOYS, TAM, {giris: [SC('koy', 'giris')], cikis: [SC('koy', 'cikis')]});
const BITTI = G(KOYS, TAM, {giris: [SC('koy', 'giris')], cikis: [SC('koy', 'cikis'), CAN]}), BITTI5 = G(KAPS, KAP[0], {...KAP[1], siklik: 40, tik: [SC('kaplica')]});
const P2 = G(PAZS, TAM, {ad: 'Pazar'}), P3 = G(PAZS, TAM, {ad: 'Pazar', giris: [SC('pazar', 'acilis')], cikis: [SC('pazar', 'kapanis')]}), P5 = G(BUHS, KAP[0], {...KAP[1], tik: [SC('buhar')]});
// Tahtadaki köy kapısı ve pembe yerle gösterilen bölge
const YER = (z0 = 11, z1 = 15, gen = 2) => B('wool', [-gen, gen], [63, 63], [z0, z1]).map((b) => [...b, 6]), TK = KAPI(10), KUP = ['mappet:region', 0, 64, 13];
const ECE = (yol, o = {}) => ({tur: 'player', ad: 'Ece', x: yol[0][1], z: yol[0][2], yol, ...o}), KAPIDAN = [[0, 0.5, 3.4, -3, 5, 2.4]];
/** Ortada oyun penceresi, altında tek yazı: telefonda ikisi birlikte görünür */
const PEN = (ad, o) => ({t: 'oyun', x: 560, y: 130, w: 800, h: 580, ad, ...o}), YAZ = (yazi, r, an, son, alt, altAn, o = {}) => ({t: 'buyuk', x: 560, w: 799, y: 730, yazi, punto: 104, r, an, son, ...(alt ? {alt, altAn} : {}), ...o});
/** Yarım boyut şeridi: ortadan iki yana sayılan bloklar */
const SERIT = [1, 2, 3, 4, 5].flatMap((n) => [-1, 1].map((yon) => { const an = n === 1 ? (yon > 0 ? '@1:sağa' : '@1:sola') : n < 4 ? `@1:altı+${(n - 2) * 8}` : `@1:on+${(n - 4) * 8}`; return {t: 'kutu', x: 960 + (yon > 0 ? (n - 1) * 164 + 14 : -n * 164 + 14 - 28), y: 380, boy: 150, ad: String(n), r: n === 1 ? 'sari' : n < 4 ? 'mavi' : 'yesil', gir: an, goster: an, deger: []}; }));
/** Panel açıkken oyunun üstünde duran yazılı levhalar: [yazı, x, w, y, renk, an, son] */
const LEVHA = (...l) => l.map(([yazi, x, w, y, r, an, son]) => ({t: 'buyuk', yazi, x, w, y, r, an, son, punto: 62, zemin: true})), XYZ = (an, son, ...l) => LEVHA(...l.flatMap(([ad, r, z, a, b], n) => [[`${ad}: ${a}`, 1190 + n * 236, 216, 700, r, `${an}+${n * 4}`, `${z}+10`], [`${ad}: ${b}`, 1190 + n * 236, 216, 700, r, `${z}+14`, son]]));
// Panelde aynı iş dizileri
const AC = (z, liste) => [[z, 'panelbas', 'blok/0'], ...(liste ? [[z, 'panelbas', 'alan/' + liste]] : [])], KAPAT = (z) => [[z, 'panelbas', 'bitti'], [z + '+10', 'panelkapat']];
const KY = (yol) => [['@0:şu', 'fare', 'panel:' + yol], ['@0:şu', 'isaret', 'panel:' + yol]];

export default ders({
  slug: 'bolge-kur', no: 37, seviye: 'orta', baslik: 'Bölge kur',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kurulum: BITTI, ortam: O1, duzen: 'oyun', on: 0.9, art: 1.8, c: [
      'Elimde hiçbir şey yok, hiçbir şeye tıklamayacağım. Yalnızca kapıdan içeri yürüyorum.',
      ['Köyün adı belirdi, hem de beni ismimle karşıladı!', null, 1.4],
      ['Çıkarken de arkamdan veda ediyor.', null, 0.4],
    ], i: [['@0:elimde', 'fare', 'hotbar'], ['@0:içeri', 'panelbas', 'yer/0'], ['@1:belirdi', 'kutla', 'oyun'], ['@2:çıkarken', 'panelbas', 'yer/1'], ['@2:veda', 'fare', 'hotbar']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 5, kurulum: BITTI5, ortam: O5, duzen: 'oyun', art: 2.6, c: [
      'Bir de kaplıcamız var. Canım azalmış, içine giriyorum.',
      ['İçeride durdukça kalplerim doluyor. Çıkınca da duracak.', null, 0.6],
    ], i: [['@0:canım', 'fare', 'hotbar'], ['@0:giriyorum', 'panelbas', 'yer/0'], ['@1:kalplerim', 'fare', 'hotbar']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: G1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Bugün dünyaya görünmez bir alan çizeceksin. Oyuncu sınırı geçince haberin olacak.',
      'Köyüne gireni karşılayacak, çıkanı uğurlayacak, kaplıcadakini iyileştireceksin.',
      'En sonda da bölge, kimin köyde olduğunu deftere kendisi yazacak.',
    ], perde: {gorsel: GIRIS(37, 'Orta', 'Bölge kur', [['Gireni karşılamak', '@1:karşılayacak'], ['Çıkanı uğurlamak', '@1:uğurlayacak'], ['İçeridekine can vermek', '@1:iyileştireceksin'], ['Köyde mi, deftere yazmak', '@2:deftere']])}},
    {ad: 'bolge', kisim: 'anlat', bolum: 'Bölge nedir', gosteri: true, adim: 1, kurulum: G1, ortam: O1, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Bazı dükkânların kapısında küçük bir çan olur. Kapıdan geçersin, çan kendi kendine çalar.',
      'Bölge de öyledir. Dünyada görünmez bir alan, sınırını geçen oyuncuyu fark eder.',
      'Onu dünyaya bir bölge bloğu koyar. Oyuncular bloğu göremez, sen burada pembe bir küp olarak görürsün.',
    ], perde: {gorsel: [
      PEN('Köy kapısı', {bak: [[0, 0.5, 2.6, 0, 5, 2.2], ['@1', 0.5, 2.6, 0, 5, 2.2], ['@1:görünmez', 0.5, 4.6, 0, 16, 3.4], ['@2', 0.5, 4.6, 0, 16, 3.4], ['@2:pembe', 0.5, 7.4, 0, 12, 2.4]],
        canlilar: [ECE([[0, 1.4, 6], ['@0:geçersin', 0.6, 14], ['@0:kendine+30', 0.6, 14], ['@1', 1.2, 6.4], ['@1:geçen', 0.4, 12], ['@2', 0.4, 12], ['@2:oyuncular', -1.8, 14.6]]), {...KOY3[2], x: -6, z: 14, yol: undefined}],
        ek: [[0, TK], ['@1:görünmez', YER()], ['@2:bloğu', [KUP]]], parcacik: [['@0:çalar', 'note', 0.5, 66.6, 10, 10, 0.5, 1], ['@1:fark', 'note', 0.5, 66, 12, 12, 0.6, 1]], baslik: ['@1:fark', '§6Çınar Köyü', '@2-4']}),
      YAZ('Kapıdaki çan', 'sari', 8, '@1-6', 'kendi kendine çalar', '@0:kendi'), YAZ('Bölge', 'pembe', '@1:bölge', '@2-6', 'geçeni fark eder', '@1:fark'), YAZ('Bölge bloğu', 'mor', '@2:bölge', undefined, 'yalnız sen görürsün', '@2:sen'),
    ]}},
    {ad: 'yarim', bolum: 'Yarım boyut', gosteri: true, adim: 1, kurulum: G1, ortam: O1, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Alanın boyunu yarım boyut söyler. Ölçmeye bloğun ortasından başlar ve iki yana birden gider.',
      'Bir yazarsan bir sağa, bir sola, toplam iki blok. Üç yazarsan altı. Beş yazarsan on blok eder.',
      'Kısacası, istediğin genişliğin yarısını yazarsın.',
    ], perde: {gorsel: [
      {t: 'buyuk', y: 130, yazi: 'Yarım boyut', punto: 130, r: 'pembe', an: 4, son: '@1:toplam-6'}, {t: 'kutu', x: 860, y: 380, boy: 200, ad: 'blok', r: 'pembe', goster: '@0:bloğun', gir: '@0:bloğun', gizle: '@1-8', deger: []},
      {t: 'etiket', x: 960, y: 660, yazi: 'ölçü buradan başlar', an: '@0:ortasından', son: '@1-8', r: 'sari', yer: 'alt', uzak: 70, punto: 56}, {t: 'etiket', x: 1080, y: 575, yazi: 'sağa', an: '@0:iki', son: '@1-8', r: 'mavi', yer: 'sag', uzak: 30, punto: 50}, {t: 'etiket', x: 840, y: 575, yazi: 'sola', an: '@0:birden', son: '@1-8', r: 'mavi', yer: 'sol', uzak: 30, punto: 50},
      ...[['1 yaz: 2 blok', 'sari', '@1:toplam', '@1:üç-4'], ['3 yaz: 6 blok', 'mavi', '@1:altı', '@1:beş-4'], ['5 yaz: 10 blok', 'yesil', '@1:on', '@2-6']].map(([yazi, r, an, son]) => ({t: 'buyuk', y: 130, yazi, r, an, son, punto: 130})),
      {t: 'buyuk', y: 130, yazi: 'İstediğin genişliğin yarısı', punto: 120, r: 'yesil', an: '@2:istediğin'}, ...SERIT,
      {t: 'etiket', x: 960, y: 640, yazi: 'orta', an: '@1', r: 'sari', yer: 'alt', uzak: 60, punto: 54},
    ]}},
    {ad: 'canli1', gosteri: true, adim: 1, kurulum: G1, ortam: O1, duzen: 'oyun', on: 0.5, art: 1, c: [
      'Köyün bölgesi hazır, ama çerçevesi daracık. Köy düzenle düğmesiyle panelini açıyorum.',
      ['Boyut kutuları en altta, şekiller kısmında. Paneli oraya kadar kaydırırsın.', null, 0.3],
      [['X sağa sola. İki yazıyorum, çerçeve genişledi.'][0], 'İks sağa sola. İki yazıyorum, çerçeve genişledi.', 0.2],
      ['Y yukarı aşağı, üç. Z ise ileri geri, ona da iki.', 'Ye yukarı aşağı, üç. Ze ise ileri geri, ona da iki.', 0.2],
      ['Kutu olmak zorunda da değil. Küreyi seçince alan yuvarlanıyor.', null, 0.2],
    ], i: [
      ['@0:çerçevesi', 'fare', 'oyun'], ['@0:düğmesiyle', 'panelbas', 'blok/0'], ['@1:boyut', 'fare', 'panel:alan/siklik'], ['@1:paneli', 'fare', 'panel:alan/cikis'], ['@2:iki', 'panelyaz', 'sekil/0/bx', '2', 1], ['@2:çerçeve', 'fare', 'oyun'], ['@3:üç', 'panelyaz', 'sekil/0/by', '3', 1], ['@3:iki', 'panelyaz', 'sekil/0/bz', '2', 1], ['@3:iki+20', 'fare', 'oyun'],
      ['@4:küreyi', 'panelsec', 'sekil/0/tur', 'sphere'], ['@4:yuvarlanıyor', 'fare', 'oyun'],
    ], perde: {gorsel: XYZ('@1:kutuları', undefined, ['X', 'mavi', '@2:iki', 1, 2], ['Y', 'sari', '@3:üç', 1, 3], ['Z', 'yesil', '@3:iki', 1, 2])}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Çerçeve bütün köyü kaplasın, ama kapının dışına taşmasın.',
      'Yarım boyutlar beş, üç ve üç olacak. Yazınca paneli kapat, kendisi kaydolur.',
    ], i: [['@0:çerçeve', 'fare', 'oyun'], ['@1:yarım', 'fare', 'panel:blok/0'], ['@1:yarım', 'isaret', 'panel:blok/0']]},
    // ---- 2: giriş ----
    {ad: 'listeler', bolum: 'Giriş, çıkış, tik', gosteri: true, adim: 2, kurulum: G2, ortam: O1, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Bölgenin üç listesi var. Giriş, sınırı içeri geçince çalışır, bir kez.',
      'Çıkış, dışarı çıkınca çalışır. O da bir kez.',
      'Tik ise içeride kaldığın sürece, tekrar tekrar.',
      'İçlerine ne koyacağını biliyorsun. Komut, ses, eşya, script. Tetikleyici bloğundakilerin aynısı.',
    ], perde: {gorsel: [
      {t: 'buyuk', y: 380, yazi: 'Üç liste', punto: 150, r: 'pembe', an: 4, son: '@0:giriş-6'},
      ...UCLU([
        ['Giriş', 'bir kez', '@0:giriş', {canlilar: [ECE([[0, 0.6, 6], ['@0:sınırı', 0.6, 6], ['@0:kez', 0.6, 12.4]])], sohbet: [['@0:çalışır+8', '§eHoş geldin!']]}],
        ['Çıkış', 'bir kez', '@1:çıkış', {canlilar: [ECE([[0, 0.6, 12.4], ['@1:dışarı', 0.6, 12.4], ['@1:kez', 0.6, 6]])], sohbet: [['@1:çalışır+8', '§eGüle güle!']]}],
        ['Tik', 'tekrar tekrar', '@2:tik', {canlilar: [ECE([[0, 0.6, 12]])], sohbet: ['@2:içeride', '@2:kaldığın', '@2:sürece', '@2:tekrar', '@2:tekrar#2', '@3'].map((z) => [z, '§b+ yarım kalp'])}],
      ].map(([ad, alt, an, o]) => [ad, alt, an, {...o, ek: [[0, [...TK, ...YER()]]], bak: [[0, 0.5, 3, 0, 12, 3]]}]), 90),
      {t: 'buyuk', y: 890, yazi: 'komut, ses, eşya, script', punto: 72, r: 'yesil', an: '@3:komut'},
    ]}},
    {ad: 'pazar', gosteri: true, adim: 2, kurulum: P2, ortam: O1, duzen: 'oyun', on: 0.5, art: 1.6, c: [
      'Başka bir yerde göstereyim. Burası pazar olsun. Paneli açıp giriş düğmesine basıyorum.',
      ['Ekle, script. Listeden pazarı seçiyorum.', null, 0.2],
      ['İçinde iki fonksiyon var, ben açılışı istiyorum. Adını yazıyorum.', null, 0.2],
      ['Bu kutu boş kalırsa main aranır, bu scriptte öyle bir iş yok.', 'Bu kutu boş kalırsa meyn aranır, bu scriptte öyle bir iş yok.', 0.2],
      ['Tamam, kapat, ve kapıdan içeri. Pazar yerine hoş geldin!', null, 0.2],
    ], i: [
      ['@0:paneli', 'panelbas', 'blok/0'], ['@0:giriş', 'panelbas', 'alan/giris'], ['@1:ekle', 'panelbas', 'blok+'], ['@1:script', 'panelbas', 'tur/script'], ['@1:pazarı', 'panelsec', 'alan/ad', 'pazar'], ['@2:adını', 'panelyaz', 'alan/fonksiyon', 'acilis'],
      ['@3:bu', 'isaret', 'panel:alan/fonksiyon', '@3!'], ...KAPAT('@4:tamam'), ['@4:kapıdan', 'panelbas', 'yer/0'], ['@4:hoş', 'fare', 'oyun'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Köye giren, köyün adını ekranda görsün. Bunu yapan fonksiyon hazır, adı giris.',
      'Onu giriş listesine bağla, kapat ve kapıdan yürü.',
    ], i: [['@0:fonksiyon', 'fare', 'metin'], ['@1:onu', 'fare', 'panel:blok/0'], ['@1:onu', 'isaret', 'panel:blok/0'], ['@1:kapıdan', 'fare', 'panel:yer/0']]},
    // ---- 3: çıkış ----
    {ad: 'hedef', bolum: 'Çıkanı uğurla', gosteri: true, adim: 3, kurulum: G3, ortam: O1, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Sıra çıkışta. Oyuncu içerideyken oyundan ayrılırsa, bu da çıkış sayılır.',
      'Çıkana bir çan çalalım. Yalnız dikkat et, ses olayının hedefi genel gelir. Yani bütün sunucu duyar.',
      'Hedefi özne yaparsan yalnız çıkan duyar. Özne, bu işi başlatan oyuncudur.',
    ], perde: {gorsel: [
      PEN('Köyden çıkış', {bak: [[0, -0.8, 0.6, 0, 8, 2.6]], ek: [[0, [...TK, ...YER()]]],
        canlilar: [ECE([[0, 0.6, 12.4], ['@0:çıkışta', 0.6, 12.4], ['@0:ayrılırsa', 0.8, 5.4], ['@1', 0.8, 5.4], ['@1:çıkana', 0.8, 5.2]]), {tur: 'player', ad: 'Ayşe', x: -3.6, z: 7, yon: 200, unlem: '@1:bütün', salla: ['@1:bütün', '@1:duyar']}, {...KOY3[2], x: 5, z: 8, yol: undefined}],
        parcacik: [...['@1:çalalım', '@1:genel', '@1:bütün', '@2:yalnız', '@2:özne#2'].map((z) => [z, 'note', 0.8, 66.4, 5.3, 8, 0.4, 1]), ...['@1:genel', '@1:bütün', '@1:sunucu'].map((z) => [z, 'note', -3.6, 66.4, 6.9, 8, 0.4, 1])], aksiyon: [['@0:sayılır', '§7Yolun açık olsun', '@1:dikkat']]}),
      YAZ('Çıkış', 'pembe', 6, '@1:hedefi-6', 'oyundan ayrılan da', '@0:ayrılırsa'), YAZ('Genel', 'sari', '@1:genel', '@2-6', 'herkes duyar', '@1:bütün'), YAZ('Özne', 'yesil', '@2:özne', undefined, 'yalnız çıkan duyar', '@2:yalnız'),
    ]}},
    {ad: 'pazar2', gosteri: true, adim: 3, kurulum: P3, ortam: O1, duzen: 'oyun', on: 0.5, art: 1.9, c: [
      'Pazarın çıkış listesinde veda yazısı var. Altına bir ses ekliyorum.',
      ['Sesi seçtim. Hedefi de özne yapıyorum.', null, 0.2],
      ['Kapatıp giriyorum. Pazarın adı geldi.', null, 0.2],
      ['Şimdi de çıkıyorum. Yazı ve ses birlikte geldi!', null, 1.2],
    ], i: [
      ...AC('@0:pazarın', 'cikis'), ['@0:altına', 'panelbas', 'blok+'], ['@0:ses', 'panelbas', 'tur/sound'], ['@1:sesi', 'panelsec', 'alan/ses', 'block.note.pling'], ['@1:hedefi', 'panelsec', 'alan/hedef', 'subject'],
      ...KAPAT('@2:kapatıp'), ['@2:giriyorum', 'panelbas', 'yer/0'], ['@3:çıkıyorum', 'panelbas', 'yer/1'], ['@3:yazı', 'fare', 'hotbar'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Çıkış listesine iki iş ekle. Biri veda eden fonksiyon, öteki bir ses.',
      'Sesi yalnız çıkan duysun. Sonra köye gir ve çık.',
    ], i: [['@0:çıkış', 'fare', 'panel:blok/0'], ['@0:çıkış', 'isaret', 'panel:blok/0'], ['@1:gir', 'fare', 'panel:yer/0'], ['@1:çık', 'fare', 'panel:yer/1']]},
    // ---- 4: gecikme ----
    {ad: 'gecikme', bolum: 'Sınırda oynayanlar', gosteri: true, adim: 3, kurulum: BITTI, ortam: O1, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Bir oyuncu sınırda oynuyor. Bir adım içeri, bir adım dışarı. Her seferinde karşılama mı gelsin?',
      'Tetikleme gecikmesi bunun için var. Bölge, girenin o kadar süre içeride kalmasını bekler.',
      ['Süreyi tick ile yazarsın. Yirmi tick, bir saniye eder.', 'Süreyi tik ile yazarsın. Yirmi tik, bir saniye eder.'],
    ], perde: {gorsel: [
      PEN('Sınır', {bak: [[0, 0.5, 3, 0, 12, 3]], ek: [[0, [...TK, ...YER()]]],
        canlilar: [ECE([[0, 0.8, 9], ['@0:sınırda', 0.8, 9], ['@0:adım', 0.8, 12], ['@0:adım#2', 0.8, 9], ['@0:her', 0.8, 12], ['@0:karşılama', 0.8, 9], ['@1:var', 0.8, 9], ['@1:girenin', 0.8, 12.4]])], sohbet: ['@0:adım', '@0:her', '@0:gelsin'].map((z) => [z, '§eHoş geldin!']), baslik: ['@1:bekler', '§6Çınar Köyü', '@2:yirmi']}),
      YAZ('Sınır', 'pembe', 4, '@0:adım-6'), YAZ('Hoş geldin!', 'sari', '@0:adım', '@1-6', 'yine mi?', '@0:her'), YAZ('gecikme: 0', 'pembe', '@1:gecikmesi', '@1:süre-2'), YAZ('gecikme: 20', 'mavi', '@1:süre+4', undefined, '20 tik, 1 saniye', '@2:yirmi'),
    ]}},
    {ad: 'soru', bolum: 'Kısa soru', soru: 4, duzen: 'soru', on: 0.5, c: ['Kısa bir soru. Gecikme kutusunda kırk yazıyor. Oyuncu girdi, bir saniye sonra geri döndü, başlık hiç gelmedi. Neden?']},
    // ---- 5: tik ----
    {ad: 'buhar', bolum: 'İçerideyken', gosteri: true, adim: 5, kurulum: P5, ortam: O5, duzen: 'oyun', on: 0.6, art: 1.8, c: [
      'Sıra tik listesinde. Burada, kaplıcadakine buhar sesi yazan bir script var. Giriyorum.',
      ['Aman, sohbet taştı! Çünkü bölge üç tikte bir bakıyor, saniyede yaklaşık yedi kez.', null, 1],
      ['Güncelleme sıklığını yirmi yapıyorum. Yani saniyede bir.', null, 0.3],
      ['Bak, şimdi tane tane geliyor. Sıklık, kaç tikte bir çalışacağıdır.', null, 0.5],
    ], i: [
      ['@0:giriyorum', 'panelbas', 'yer/0'], ['@1:sohbet', 'fare', 'sohbet'], ['@2:güncelleme', 'panelbas', 'blok/0'], ['@2:sıklığını', 'panelyaz', 'alan/siklik', '20', 1], ['@2:saniyede', 'isaret', 'panel:alan/siklik', '@2!'], ['@2!', 'panelkapat'], ['@3:tane', 'fare', 'sohbet'],
    ]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Bu script her çalıştığında yarım kalp veriyor. Onu tik listesine ekle.',
      'İki saniyede bir çalışsın. Kaç tik ettiğini sen hesapla. Sonra kaplıcaya gir ve kalplerini izle.',
    ], i: [['@0:onu', 'fare', 'panel:blok/0'], ['@0:onu', 'isaret', 'panel:blok/0'], ['@1:kaplıcaya', 'fare', 'panel:yer/0'], ['@1:kalplerini', 'fare', 'hotbar']]},
    // ---- 6: durum yaz ----
    {ad: 'defter', bolum: 'Zor hali: köyde mi?', gosteri: true, adim: 6, kurulum: G6, ortam: O6, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Başka bir script sormak isteyebilir. Bu oyuncu şu an köyde mi? Bölge bunu deftere kendisi yazabilir.',
      'Eklemeli açıksa her girişte bir ekler, çıkınca da silmez. Kaç kez gelindiğini sayar.',
      'Eklemeli kapalıysa girince bir yazar, çıkınca satırı siler. Şu an içeride mi, onu söyler.',
    ], perde: {gorsel: [
      PEN('Köy', {y: 180, h: 580, bak: [[0, 0.5, 3, 0, 12, 3]], ek: [[0, [...TK, ...YER()]]],
        canlilar: [ECE([[0, 0.8, 7], ['@0:köyde', 0.8, 7], ['@0:deftere', 0.8, 12.4], ['@1', 0.8, 7], ['@1:her', 0.8, 7], ['@1:ekler', 0.8, 12.4], ['@1:çıkınca', 0.8, 7], ['@1:kaç', 0.8, 7], ['@1:sayar', 0.8, 12.4], ['@2', 0.8, 7], ['@2:girince', 0.8, 7], ['@2:yazar', 0.8, 12.4], ['@2:siler', 0.8, 7], ['@2:şu', 0.8, 7], ['@2:söyler', 0.8, 12.4]])]}),
      ...[['Köyde mi?', 'pembe', 6, '@1-6'], ['Eklemeli açık', 'sari', '@1', '@2-6'], ['Eklemeli kapalı', 'yesil', '@2']].map(([y, r, an, son]) => YAZ(y, r, an, son, 0, 0, {y: 40, punto: 92})),
      ...[['deftere bakarım', 'sari', '@0:deftere', '@1-6'], ['ziyaret: 1', 'sari', '@1:ekler', '@1:sayar-4'], ['ziyaret: 2', 'sari', '@1:sayar', '@2-6'], ['içeride: 1', 'yesil', '@2:yazar', '@2:siler-4'], ['satır yok', 'pembe', '@2:siler', '@2:söyler-4'], ['içeride: 1', 'yesil', '@2:söyler']].map(([y, r, an, son]) => YAZ(y, r, an, son, 0, 0, {y: 800, punto: 110})),
    ]}},
    {ad: 'ziyaret', gosteri: true, adim: 6, kurulum: G6, ortam: O6, duzen: 'oyun', on: 0.5, art: 1.6, c: [
      'Bir ziyaret sayacı kurayım. Aşağıdaki durum yaz kutusunu işaretliyorum, altında dört ayar açılıyor.',
      ['Satırın adı ziyaret. Hedef genel, yani sunucunun defteri. Eklemeli de açık kalıyor.', null, 0.2],
      ['Giriyorum, deftere bir yazıldı.', null, 0.2],
      ['Çıkıyorum, satır yerinde duruyor.', null, 1.6],
      ['Yeniden giriyorum. İki oldu!', null, 1.6],
    ], i: [
      ['@0:kurayım', 'panelbas', 'blok/0'], ['@0:aşağıdaki', 'fare', 'panel:alan/cikis'], ['@0:işaretliyorum', 'panelbas', 'alan/durumYaz'], ['@0:dört', 'fare', 'oyun'], ['@1:ziyaret', 'panelyaz', 'alan/durum', 'ziyaret'], ['@1:hedef', 'fare', 'oyun'], ['@2', 'panelkapat'], ['@2:giriyorum', 'panelbas', 'yer/0'], ['@2:deftere', 'fare', 'defter'],
      ['@3:çıkıyorum', 'panelbas', 'yer/1'], ['@3:satır', 'fare', 'defter'], ['@4:yeniden', 'panelbas', 'yer/0'], ['@4:iki', 'fare', 'defter'],
    ], perde: {gorsel: LEVHA(['ad: ziyaret', 1290, 560, 420, 'sari', '@1:ziyaret', '@2-4'], ['hedef: genel', 1290, 560, 560, 'mavi', '@1:genel', '@2-4'], ['eklemeli: açık', 1290, 560, 700, 'yesil', '@1:açık', '@2-4'])}},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      ['Sıra sende. Oyuncunun kendi defterinde koyde satırı, yalnızca içerideyken bir olsun. Çıkınca silinsin.', null, 0],
      'Dört ayarı buna göre seç. Sonra köye gir, defteri izle ve çık.',
    ], i: [['@0:defterinde', 'fare', 'defter'], ['@1:dört', 'fare', 'panel:blok/0'], ['@1:dört', 'isaret', 'panel:blok/0'], ['@1:gir', 'fare', 'panel:yer/0'], ['@1:defteri', 'fare', 'defter']]},
    // ---- 7: kendi oyununda ----
    {ad: 'sira7', bolum: 'Kendi oyununda', gorev: 7, duzen: 'soru', c: [
      'Şimdi kendi dünyanda. Bölge bloğu, yaratıcı listenin Mappet sekmesinde.',
      ['Çerçeveyi görmek için F3 tuşuna basarsın. Beş madde var, her birini dene ve işaretle.', 'Çerçeveyi görmek için ef üç tuşuna basarsın. Beş madde var, her birini dene ve işaretle.'],
    ], i: [['@0:bölge', 'fare', 'madde-0'], ['@1:çerçeveyi', 'fare', 'madde-1'], ['@1:beş', 'fare', 'madde-2'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kurulum: G6, ortam: O6, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Bölge ortadan ölçülür. Yarım boyut beş, alan on blok.',
      'Giriş ve çıkış birer kez, tik içerideyken tekrar tekrar.',
      ['Süreler tick ile yazılır, yirmisi bir saniye.', 'Süreler tik ile yazılır, yirmisi bir saniye.'],
      'Eklemeli açıksa sayar. Kapalıysa, şu an içeride mi, onu söyler.',
    ], perde: {gorsel: OZET([['Yarım boyut 5, alan 10 blok.', '@0:yarım'], ['Giriş, çıkış bir kez. Tik sürekli.', '@1'], ['20 tik, 1 saniye.', '@2'], ['Eklemeli: açık sayar, kapalı siler.', '@3']], 70)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Köyün artık gelenin gidenin farkında, eline sağlık! Sıradaki derste kapıya bir şart koyacağız. Kimin gireceğine sen karar vereceksin.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu'], goster: 's1-goster', baska: false,
      kilavuz: [
        {ad: 'k1-ac', bitti: [{panel: 'alan/siklik'}, {kod: '"bx":5,"by":3,"bz":3'}]}, {ad: 'k1-x', bitti: {kod: '"bx":5'}}, {ad: 'k1-y', bitti: {kod: '"by":3'}}, {ad: 'k1-z', bitti: {kod: '"bz":3'}}, {ad: 'k1-kapat', bitti: {acik: false}},
      ],
      durum: [
        {kod: '"gecikme":[1-9]|"gecikme":0,"siklik":(?!3,)', ad: 's1-kutu'}, {kod: '"sekiller":\\[\\{[^}]*\\},\\{', ad: 's1-iki'}, {kod: '"sekiller":\\[\\{"tur":"\\w+","x":(?!0,"y":0,"z":0)', ad: 's1-kaydir'}, {kod: '"bx":10|"bz":6', ad: 's1-tam'},
        {kod: '"bx":1,"by":1,"bz":1', ad: 's1-ayni'}, {neden: 'kapının dışına', ad: 's1-disari'}, {kod: '"bx":[34],"by":\\d+,"bz":5', ad: 's1-ters'}, {neden: 'sağa sola', kod: '"bz":3', ad: 's1-dar'}, {neden: '^Kapıdan yeni geçen', ad: 's1-derin'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu'], goster: 's2-goster', baska: false, tani: {mainyok: 's2-fonk', hata: 's2-fonk'},
      kilavuz: [
        {ad: 'k-ac', bitti: [{panel: 'alan/giris'}, {kod: '"giris":\\[\\{'}]}, {ad: 'k2-liste', bitti: [{panel: 'blok+'}, {kod: '"giris":\\[\\{'}]}, {ad: 'k-script', bitti: {kod: '"giris":\\[[^\\]]*"tur":"script"'}},
        {ad: 'k2-sec', bitti: {kod: '"giris":\\[[^\\]]*"ad":"koy"'}}, {ad: 'k2-fonk', bitti: {kod: '"fonksiyon":"giris"'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k2-yuru', bitti: {yapti: '^bolge:gir:0'}},
      ],
      durum: [
        {kod: '"tik":\\[\\{', ad: 's2-tik'}, {kod: '"cikis":\\[\\{', ad: 's2-cikis'}, {kod: '"giris":\\[\\{"tur":"(?!script)', yok: '"tur":"script"', ad: 's2-tur'}, {kod: '"giris":\\[[^\\]]*"tur":"script"[^}]*"ad":""', ad: 's-secilmedi'},
        {kod: '"fonksiyon":"cikis"', ad: 's2-veda'}, {neden: 'başlık gelmedi', ad: 's2-fonk'}, {neden: 'Giriş listesi boş', ad: 's2-bos'}, {neden: '^Paneli kapat ve', ad: 's2-yuru', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu'], goster: 's3-goster', baska: false, tani: {mainyok: 's3-fonk', hata: 's3-fonk'},
      kilavuz: [
        {ad: 'k-ac', bitti: [{panel: 'alan/cikis'}, {kod: '"cikis":\\[\\{'}]}, {ad: 'k3-liste', bitti: [{panel: 'blok+'}, {kod: '"fonksiyon":"cikis".*"ses":"[^"]'}]}, {ad: 'k-script', bitti: {kod: '"cikis":\\[[^\\]]*"tur":"script"'}}, {ad: 'k2-sec', bitti: {kod: '"cikis":\\[[^\\]]*"ad":"koy"'}},
        {ad: 'k3-fonk', bitti: {kod: '"fonksiyon":"cikis"'}}, {ad: 'k3-ses', bitti: {kod: '"tur":"sound"'}}, {ad: 'k3-hangi', bitti: {kod: '"ses":"[^"]'}}, {ad: 'k3-ozne', bitti: {kod: '"ses":"[^"]*","hedef":"subject"'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k3-yuru', bitti: {yapti: '^bolge:cik:0'}},
      ],
      durum: [
        {kod: '"giris":\\[[^\\]]*"fonksiyon":"cikis"', ad: 's3-giris'}, {kod: '"giris":\\[[^\\]]*"tur":"sound"', ad: 's3-sesyeri'}, {kod: '"tik":\\[\\{', ad: 's3-tik'}, {kod: '"cikis":\\[[^\\]]*"tur":"script"[^}]*"ad":""', ad: 's-secilmedi'}, {kod: '"cikis":\\[[^\\]]*"tur":"script"', neden: 'veda yazısı gelmedi', ad: 's3-fonk'},
        {kod: '"tur":"sound"[^}]*"ses":""', ad: 's3-sessiz'}, {neden: 'Ayşe', ad: 's3-genel'}, {kod: '"tur":"sound"', yok: '"fonksiyon":"cikis"', ad: 's3-yazi'}, {kod: '"fonksiyon":"cikis"', yok: '"tur":"sound"', ad: 's3-ses', iyi: true}, {yok: '"cikis":\\[\\{', ad: 's3-bos'}, {neden: '^Köye gir, sonra', ad: 's3-yuru', iyi: true},
      ],
    },
    4: {soru: ['s4-dogru', 's4-bozuk', 's4-siklik'], ipucu: ['s4-ipucu']},
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu'], goster: 's5-goster', baska: false, tani: {mainyok: 's5-fonk', hata: 's5-fonk'},
      kilavuz: [
        {ad: 'k-ac', bitti: [{panel: 'alan/siklik'}, {kod: '"siklik":40'}]}, {ad: 'k5-siklik', bitti: {kod: '"siklik":40'}}, {ad: 'k5-liste', bitti: [{panel: 'blok+'}, {kod: '"tik":\\[\\{'}]}, {ad: 'k-script', bitti: {kod: '"tik":\\[[^\\]]*"tur":"script"'}},
        {ad: 'k5-sec', bitti: {kod: '"ad":"kaplica"'}}, {ad: 's5-fonk', bitti: {kod: '"fonksiyon":"(main)?"'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k5-gir', bitti: {yapti: '^bolge:gir:0'}},
      ],
      durum: [
        {kod: '"giris":\\[\\{', ad: 's5-giris'}, {kod: '"cikis":\\[\\{', ad: 's5-cikis'}, {kod: '"gecikme":[1-9]', ad: 's5-gecikme'}, {kod: '"tik":\\[[^\\]]*"tur":"script"[^}]*"ad":""', ad: 's-secilmedi'}, {yok: '"tik":\\[\\{', ad: 's5-bos'},
        {kod: '"gecikme":0,"siklik":(?!1,).*"tik":\\[[^\\]]*"siklik":(?!1,)', neden: 'can geldi|hiç artmadı', ad: 's5-carpim'}, {kod: '"gecikme":0,"siklik":3,', neden: 'can geldi', ad: 's5-hizli'}, {neden: 'can geldi|hiç artmadı', ad: 's5-sayi'}, {neden: '^Kaplıcaya gir', ad: 's5-yuru', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu'], goster: 's6-goster', baska: false,
      kilavuz: [
        {ad: 'k-ac', bitti: [{panel: 'alan/siklik'}, {kod: '"durumYaz":true'}]}, {ad: 'k6-yaz', bitti: {kod: '"durumYaz":true'}}, {ad: 'k6-ad', bitti: {kod: '"durum":"koyde"'}}, {ad: 'k6-hedef', bitti: {kod: '"durum":"koyde","hedef":"subject"'}}, {ad: 'k6-ekle', bitti: {kod: '"eklemeli":false'}},
        {ad: 'k6-kapat', bitti: {acik: false}}, {ad: 'k3-yuru', bitti: {yapti: '^bolge:cik:0'}},
      ],
      durum: [
        {kod: '"durumYaz":true,"durum":""', ad: 's6-adsiz'}, {neden: 'sunucunun defterine', ad: 's6-genel'}, {kod: '"durumYaz":false', ad: 's6-kapali'}, {neden: 'defterinde koyde satırı yok', ad: 's6-ad'}, {neden: 'Eklemeli açık|İkinci girişte', ad: 's6-ekle'}, {neden: '^Köye gir, defteri', ad: 's6-yuru', iyi: true},
      ],
    },
    7: {dogru: ['s7-dogru']},
  },
  tepki: {
    // Birkaç görevde aynı olan adımlar
    'k-ac': {c: ['Oyunun altındaki şu düzenle düğmesine bas. Bölgenin paneli oradan açılır.'], i: KY('blok/0')},
    'k-script': {c: ['Şu ekle düğmesine bas ve türlerden scripti seç.'], i: KY('blok+')},
    'k-kapat': {c: ['Liste hazır. Tamam de, sonra paneli kapat, kendisi kaydolur.'], i: [['@0:tamam', 'fare', 'panel:bitti'], ['@0:paneli', 'fare', 'panel:kapat'], ['@0:paneli', 'isaret', 'panel:kapat']]},
    's-secilmedi': {c: ['Listeye bir script eklemişsin, ama hangisi olduğu boş kalmış. Böyle hata da çıkmaz, sessizce hiçbir şey olmaz.'], i: [['@0:listeye', 'fare', 'panel:blok/0'], ['@0:listeye', 'isaret', 'panel:blok/0']]},
    // 1: sınır
    's1-dogru': {c: ['Çerçeve köyü kapladı, kapının tam arkasında da bitti. Artık köyünün bir sınırı var!'], i: [['@0', 'kutla', 'oyun']]},
    'k1-ac': {c: ['Oyunun altındaki şu düzenle düğmesine bas. Bölgenin paneli oradan açılır.'], i: KY('blok/0')},
    'k1-x': {c: [['Paneli en alta kaydır, şekiller kısmına gel. Yarım boyutun ilk kutusu X, oraya beş yaz.', 'Paneli en alta kaydır, şekiller kısmına gel. Yarım boyutun ilk kutusu iks, oraya beş yaz.']], i: [['@0:paneli', 'fare', 'panel:alan/siklik'], ['@0:yarım', 'isaret', 'panel:sekil/0/bx']]},
    'k1-y': {c: [['X tamam. Yanındaki kutu Y, yükseklik için. Oraya üç yaz.', 'İks tamam. Yanındaki kutu ye, yükseklik için. Oraya üç yaz.']], i: [['@0:yanındaki', 'isaret', 'panel:sekil/0/by']]},
    'k1-z': {c: [['Son kutu Z, yani derinlik. Ona da üç yaz.', 'Son kutu ze, yani derinlik. Ona da üç yaz.']], i: [['@0:son', 'isaret', 'panel:sekil/0/bz']]},
    'k1-kapat': {c: ['Üç sayı da yerinde. Paneli kapat, kendisi kaydolur.'], i: [['@0:paneli', 'fare', 'panel:kapat'], ['@0:paneli', 'isaret', 'panel:kapat']]},
    's1-kutu': {c: ['Üstteki o kutular süre içindir, boyut değil. Onları eski sayısına getir, yarım boyut en altta.'], i: [['@0:onları', 'fare', 'panel:blok/0']]},
    's1-iki': {c: ['İkinci bir şekil eklemişsin. Burada bir tane yeter, onu kaldır ve ilkini büyüt.'], i: [['@0:kaldır', 'fare', 'panel:blok/0']]},
    's1-kaydir': {c: ['Alan büyümedi, yerinden kaydı. O kutular kaydırma, sıfır kalsın. Yarım boyut hemen altındaki sıra.'], i: [['@0:alan', 'fare', 'oyun'], ['@0:yarım', 'fare', 'panel:blok/0']]},
    's1-tam': {c: ['Çerçeve çok büyüdü. Bütün boyu değil yarısını yazıyoruz, çünkü ölçü iki yana birden gider. Beş, üç, üç.'], i: [['@0:çerçeve', 'fare', 'oyun'], ['@0:beş', 'fare', 'panel:blok/0']]},
    's1-disari': {c: [['Çerçeve kapının dışına taştı. Oyuncu daha köye gelmeden girmiş sayılır. Z kutusunu üç yap.', 'Çerçeve kapının dışına taştı. Oyuncu daha köye gelmeden girmiş sayılır. Ze kutusunu üç yap.']], i: [['@0:çerçeve', 'fare', 'oyun'], ['@0:kutusunu', 'fare', 'panel:blok/0']]},
    's1-ters': {c: [['Beş ile üç yer değiştirmiş. Soldaki ilk kutu X, geniş olan o.', 'Beş ile üç yer değiştirmiş. Soldaki ilk kutu iks, geniş olan o.']], i: [['@0:soldaki', 'fare', 'panel:blok/0']]},
    's1-dar': {c: [['Derinlik tamam, ama evler yanlarda dışarıda kaldı. X kutusunu beş yap.', 'Derinlik tamam, ama evler yanlarda dışarıda kaldı. İks kutusunu beş yap.']], i: [['@0:evler', 'fare', 'oyun'], ['@0:kutusunu', 'fare', 'panel:blok/0']]},
    's1-derin': {c: [['Çerçeve kapıya kadar gelmiyor, giren hemen fark edilmez. Son kutuyu, Z yönünü üç yap.', 'Çerçeve kapıya kadar gelmiyor, giren hemen fark edilmez. Son kutuyu, ze yönünü üç yap.']], i: [['@0:çerçeve', 'fare', 'oyun'], ['@0:son', 'fare', 'panel:blok/0']]},
    's1-ayni': {c: ['Çerçeve hâlâ ilk hâlinde. Paneli aç, en alta kaydır ve yarım boyutları yaz.'], i: [['@0:çerçeve', 'fare', 'oyun'], ['@0:paneli', 'fare', 'panel:blok/0'], ['@0:paneli', 'isaret', 'panel:blok/0']]},
    's1-ipucu': {c: ['Kutular soldan sağa genişlik, yükseklik ve derinlik. Yazdıkça arkadaki çerçeve büyür, ona bakarak ilerle.'], i: [['@0:çerçeve', 'fare', 'oyun']]},
    's1-goster': {gosteri: true, kurulum: G1, ortam: O1, duzen: 'oyun', c: [
      ['Paneli açıyorum, boyutlar en altta.', null, 0.2], ['X beş, Y üç, Z üç. Çerçeveye bak, büyüyor.', 'İks beş, ye üç, ze üç. Çerçeveye bak, büyüyor.', 0.2], ['Kapatıyorum. Bütün köy artık içeride.', null, 0.2],
    ], i: [['@0:paneli', 'panelbas', 'blok/0'], ['@1:beş', 'panelyaz', 'sekil/0/bx', '5', 1], ['@1:üç', 'panelyaz', 'sekil/0/by', '3', 1], ['@1:üç#2', 'panelyaz', 'sekil/0/bz', '3', 1], ['@1:çerçeveye', 'fare', 'oyun'], ['@2:kapatıyorum', 'panelkapat'], ['@2:bütün', 'fare', 'oyun']],
    perde: {gorsel: XYZ('@0:boyutlar', '@2', ['X', 'mavi', '@1:beş', 1, 5], ['Y', 'sari', '@1:üç', 1, 3], ['Z', 'yesil', '@1:üç#2', 1, 3])}},
    // 2: giriş
    's2-dogru': {c: ['Çınar Köyü! Hiçbir şeye tıklamadın, yalnızca yürüdün.'], i: [['@0', 'kutla', 'oyun']]},
    'k2-liste': {c: ['Üç tetikleyiciden ilki giriş. Şu düğmeyle listesini aç.'], i: KY('alan/giris')},
    'k2-sec': {c: ['Script kutusu boş duruyor. Şu kutudan koy scriptini seç.'], i: KY('alan/ad')},
    'k2-fonk': {c: ['Şu fonksiyon kutusuna giris yaz. Harfleri küçük ve noktalı olsun.'], i: KY('alan/fonksiyon')},
    'k2-yuru': {c: ['Bağlantı hazır. Şu düğmeyle köye gir, ya da kendin yürü.'], i: KY('yer/0')},
    's2-tik': {c: ['Tik listesine eklemişsin. Orada kalırsa başlık durmadan gelir. Oradan kaldır, giriş listesine ekle.'], i: [['@0:oradan', 'fare', 'panel:blok/0']]},
    's2-cikis': {c: ['Karşılama çıkış listesine girmiş, köyden giderken gelir. Onu kaldır, giriş listesine ekle.'], i: [['@0:onu', 'fare', 'panel:blok/0']]},
    's2-tur': {c: ['Giriş listesinde bir iş var, ama script değil. Başlığı script gösterecek, onu ekle.'], i: [['@0:onu', 'fare', 'panel:blok/0']]},
    's2-fonk': {c: ['Bölge çalıştı, ama istediği işi bulamadı. Fonksiyon kutusuna harfi harfine giris yaz.'], i: [['@0:fonksiyon', 'fare', 'panel:blok/0']]},
    's2-veda': {c: ['Bu fonksiyon veda ediyor, daha yeni geldik! Fonksiyon kutusuna giris yaz.'], i: [['@0:fonksiyon', 'fare', 'panel:blok/0']]},
    's2-bos': {c: ['Sınırı geçtin, ama giriş listesi boş. Paneli aç ve ona scripti ekle.'], i: [['@0:sınırı', 'fare', 'oyun'], ['@0:paneli', 'fare', 'panel:blok/0'], ['@0:paneli', 'isaret', 'panel:blok/0']]},
    's2-yuru': {c: ['Giriş listesi tamam. Şimdi kapıdan içeri yürü. İçerideysen dışarı çık, yeniden gir.'], i: [['@0:kapıdan', 'fare', 'panel:yer/0'], ['@0:kapıdan', 'isaret', 'panel:yer/0'], ['@0:dışarı', 'fare', 'panel:yer/1']]},
    's2-ipucu': {c: ['Giriş yalnız sınırı geçerken çalışır. Zaten içerideysen dışarı çık ve yeniden gir.'], i: [['@0:dışarı', 'fare', 'panel:yer/1'], ['@0:yeniden', 'fare', 'panel:yer/0']]},
    's2-goster': {gosteri: true, kurulum: G2, ortam: O1, c: [
      ['Paneli açıp giriş listesine giriyorum.', null, 0.2], ['Script ekliyorum, koy scriptini seçiyorum.', null, 0.2], ['Fonksiyon, giris.', null, 0.2], ['Kapatıp kapıdan yürüyorum. İşte köyümüz!', null, 0.9],
    ], i: [
      ['@0:paneli', 'panelbas', 'blok/0'], ['@0:giriş', 'panelbas', 'alan/giris'], ['@1:script', 'panelbas', 'blok+'], ['@1:ekliyorum', 'panelbas', 'tur/script'], ['@1:koy', 'panelsec', 'alan/ad', 'koy'], ['@2:giris', 'panelyaz', 'alan/fonksiyon', 'giris'],
      ...KAPAT('@3:kapatıp'), ['@3:yürüyorum', 'panelbas', 'yer/0'],
    ]},
    // 3: çıkış
    's3-dogru': {c: ['Yazı da geldi, çan da çaldı. Köyün gelenini karşılıyor, gidenini uğurluyor!'], i: [['@0', 'kutla', 'oyun']]},
    'k3-liste': {c: ['Bu kez ortadaki tetikleyici, çıkış. Şu düğmeyle listesini aç.'], i: KY('alan/cikis')},
    'k3-fonk': {c: ['Şu fonksiyon kutusuna cikis yaz. Veda eden iş bu.'], i: KY('alan/fonksiyon')},
    'k3-ses': {c: ['Veda tamam. Şu ekle düğmesine bir daha bas, bu kez ses olayını seç.'], i: KY('blok+')},
    'k3-hangi': {c: ['Ses olayı eklendi, hangi ses olduğu boş. Şu kutudan birini seç.'], i: KY('alan/ses')},
    'k3-ozne': {c: ['Şu hedef kutusu genel duruyor, herkes duyar. Onu özne yap.'], i: KY('alan/hedef')},
    'k3-yuru': {c: ['Kurulum tamam. Köye gir, sonra köyden çık.'], i: [['@0:gir', 'fare', 'panel:yer/0'], ['@0:gir', 'isaret', 'panel:yer/0'], ['@0:çık', 'fare', 'panel:yer/1']]},
    's3-giris': {c: ['Veda, giriş listesinde. Böyle kalırsa gelene güle güle der! Onu çıkış listesine taşı.'], i: [['@0:onu', 'fare', 'panel:blok/0']]},
    's3-sesyeri': {c: ['Ses, giriş listesine eklenmiş. Çan çıkarken çalsın, onu çıkış listesine ekle.'], i: [['@0:onu', 'fare', 'panel:blok/0']]},
    's3-tik': {c: ['Tik listesine eklemişsin, içerideyken durmadan çalışır. Oradan kaldır, çıkış listesine ekle.'], i: [['@0:oradan', 'fare', 'panel:blok/0']]},
    's3-fonk': {c: ['Çıkış listesindeki script vedayı bulamadı. Fonksiyon kutusuna harfi harfine cikis yaz.'], i: [['@0:fonksiyon', 'fare', 'panel:blok/0']]},
    's3-sessiz': {c: ['Ses olayı var, ama ses kutusu boş kalmış. Listeyi aç ve bir ses seç.'], i: [['@0:listeyi', 'fare', 'panel:blok/0']]},
    's3-genel': {c: ['Çan çaldı, ama uzaktaki Ayşe de duydu. Ses olayının hedefini özne yap.'], i: [['@0:hedefini', 'fare', 'panel:blok/0']]},
    's3-yazi': {c: ['Ses hazır. Veda yazısı da gelsin, aynı listeye koy scriptini ekle, fonksiyonu cikis olsun.'], i: [['@0:aynı', 'fare', 'panel:blok/0']]},
    's3-ses': {c: ['Veda yazısı hazır. Aynı listeye bir de ses olayı ekle.'], i: [['@0:aynı', 'fare', 'panel:blok/0'], ['@0:aynı', 'isaret', 'panel:blok/0']]},
    's3-bos': {c: ['Çıkış listesi hâlâ boş, köyden sessizce gidiliyor. Paneli aç ve listeyi doldur.'], i: [['@0:paneli', 'fare', 'panel:blok/0'], ['@0:paneli', 'isaret', 'panel:blok/0']]},
    's3-yuru': {c: ['Liste tamam. Köye gir, sonra çık ve dinle.'], i: [['@0:gir', 'fare', 'panel:yer/0'], ['@0:gir', 'isaret', 'panel:yer/0'], ['@0:çık', 'fare', 'panel:yer/1']]},
    's3-ipucu': {c: ['Bir listeye birden çok iş konur. Yazıyı script getirir, sesi de ses olayı.'], i: [['@0:listeye', 'fare', 'panel:blok/0']]},
    's3-goster': {gosteri: true, kurulum: G3, ortam: O1, c: [
      ['Çıkış listesini açıyorum. Script, koy, fonksiyonu cikis.', null, 0.2], ['Bir de ses olayı. Çanı seçiyorum, hedefi özne.', null, 0.2], ['Kapatıp giriyorum. Köyün adı göründü.', null, 0.2], ['Çıkıyorum. Yolun açık olsun!', null, 1.4],
    ], i: [
      ...AC('@0:çıkış', 'cikis'), ['@0:script', 'panelbas', 'blok+'], ['@0:script', 'panelbas', 'tur/script'], ['@0:koy', 'panelsec', 'alan/ad', 'koy'], ['@0:fonksiyonu', 'panelyaz', 'alan/fonksiyon', 'cikis'],
      ['@1:bir', 'panelbas', 'blok+'], ['@1:ses', 'panelbas', 'tur/sound'], ['@1:çanı', 'panelsec', 'alan/ses', 'block.note.bell'], ['@1:hedefi', 'panelsec', 'alan/hedef', 'subject'], ...KAPAT('@2:kapatıp'), ['@2:giriyorum', 'panelbas', 'yer/0'], ['@3:çıkıyorum', 'panelbas', 'yer/1'], ['@3:yolun', 'fare', 'hotbar'],
    ]},
    // 4: soru
    's4-dogru': {c: ['Doğru! Kırk tik iki saniyedir, o bir saniye kaldı. Girişi çalışmadığı için çıkışı da çalışmaz.']},
    's4-bozuk': {c: ['Bölge sağlam. İçeride biraz daha dursaydı başlık gelirdi. Kırk tik kaç saniye?']},
    's4-siklik': {c: ['Sıklık üç, saniyede yaklaşık yedi bakış demek. Onu gördü, ama başka bir şeyi bekledi.']},
    's4-ipucu': {c: ['Yirmi tik bir saniye. Kırk tik kaç saniye eder, oyuncu ne kadar kaldı?']},
    // 5: kaplıca
    's5-dogru': {c: ['Kalplerin tane tane doluyor, çıkınca da duracak. Döngü bile yazmadın!'], i: [['@0:kalplerin', 'fare', 'hotbar'], ['@0:çıkınca', 'kutla', 'oyun']]},
    'k5-siklik': {c: ['Şu güncelleme sıklığı kutusu üç duruyor. İki saniye kaç tik ediyorsa onu yaz.'], i: KY('alan/siklik')},
    'k5-liste': {c: ['Sıklık tamam. Biraz aşağıda üç tetikleyici var, sonuncusu tik. Onun listesini aç.'], i: [['@0:aşağıda', 'fare', 'panel:alan/cikis'], ['@0:sonuncusu', 'isaret', 'panel:alan/tik']]},
    'k5-sec': {c: ['Şu script kutusundan kaplica scriptini seç. Fonksiyon boş kalabilir.'], i: KY('alan/ad')},
    'k5-gir': {c: ['Her şey hazır. Şu düğmeyle kaplıcaya gir ve kalplerini izle.'], i: KY('yer/0')},
    's5-giris': {c: ['Giriş listesi bir kez çalışır, yalnız yarım kalp gelir. İçeride durdukça iyileşmek için tik listesine ekle.'], i: [['@0:tik', 'fare', 'panel:blok/0']]},
    's5-cikis': {c: ['Çıkış listesinde kalırsa can ancak giderken gelir. Onu tik listesine taşı.'], i: [['@0:onu', 'fare', 'panel:blok/0']]},
    's5-gecikme': {c: ['Sayıyı tetikleme gecikmesine yazmışsın. Onu sıfır yap, hemen altındaki güncelleme sıklığını doldur.'], i: [['@0:onu', 'fare', 'panel:blok/0']]},
    's5-bos': {c: ['Su güzel, ama iyileştirmiyor. Tik listesi boş, oraya kaplica scriptini ekle.'], i: [['@0:tik', 'fare', 'panel:blok/0'], ['@0:tik', 'isaret', 'panel:blok/0']]},
    's5-fonk': {c: ['Script seçilmiş, ama fonksiyon kutusundaki ad onun içinde yok. O kutuyu boş bırak.'], i: [['@0:o', 'fare', 'panel:blok/0']]},
    's5-carpim': {c: ['İki sıklık birbiriyle çarpılır, can geç gelir. Listedekini bir yap, bölgeninki tek başına kırk olsun.'], i: [['@0:listedekini', 'fare', 'panel:blok/0']]},
    's5-hizli': {c: ['Can sel gibi geliyor! Bölge üç tikte bir çalışıyor. Güncelleme sıklığını iki saniyeye çıkar.'], i: [['@0:can', 'fare', 'hotbar'], ['@0:güncelleme', 'fare', 'panel:blok/0']]},
    's5-sayi': {c: ['İyileştiriyor, ama iki saniyede bir değil. Yirmi tik bir saniye, iki saniye kaç eder?'], i: [['@0:iki', 'fare', 'panel:blok/0']]},
    's5-yuru': {c: ['Kurulum tamam. Kaplıcaya gir ve kalplerini izle.'], i: [['@0:kaplıcaya', 'fare', 'panel:yer/0'], ['@0:kaplıcaya', 'isaret', 'panel:yer/0'], ['@0:kalplerini', 'fare', 'hotbar']]},
    's5-ipucu': {c: ['Ne çalışacağını tik listesi, ne sıklıkta çalışacağını güncelleme sıklığı söyler. İkisi ayrı yer.'], i: [['@0:tik', 'fare', 'panel:blok/0']]},
    's5-goster': {gosteri: true, kurulum: G5, ortam: O5, c: [
      ['İki saniye kırk tik. Sıklığa kırk yazıyorum.', null, 0.2], ['Tik listesine kaplica scriptini ekliyorum.', null, 0.2], ['Kapatıp suya giriyorum. Kalplere bak!', null, 2.4],
    ], i: [
      ['@0:iki', 'panelbas', 'blok/0'], ['@0:sıklığa', 'panelyaz', 'alan/siklik', '40', 1], ['@1:tik', 'panelbas', 'alan/tik'], ['@1:listesine', 'panelbas', 'blok+'], ['@1:listesine', 'panelbas', 'tur/script'], ['@1:kaplica', 'panelsec', 'alan/ad', 'kaplica'],
      ...KAPAT('@2:kapatıp'), ['@2:giriyorum', 'panelbas', 'yer/0'], ['@2:kalplere', 'fare', 'hotbar'],
    ]},
    // 6: köyde mi
    's6-dogru': {c: ['Girince bir, çıkınca hiç yok. Artık her script tek satırla sorabilir, bu oyuncu köyde mi?'], i: [['@0', 'kutla', 'defter']]},
    'k6-yaz': {c: ['Paneli aşağı kaydır. Üç tetikleyicinin altında durum yaz kutusu var, onu işaretle.'], i: [['@0:paneli', 'fare', 'panel:alan/cikis'], ['@0:onu', 'isaret', 'panel:alan/durumYaz']]},
    'k6-ad': {c: ['Yeni ayarlar açıldı, aşağı kaydırınca görürsün. Durum anahtarına koyde yaz.'], i: [['@0:yeni', 'fare', 'panel:alan/cikis'], ['@0:durum', 'isaret', 'panel:alan/durum']]},
    'k6-hedef': {c: ['Şimdi hedef. Bu bilgi sunucunun değil, oyuncunun kendisinin. Özneyi seç.'], i: [['@0:hedef', 'isaret', 'panel:alan/hedef']]},
    'k6-ekle': {c: ['Çıkınca silinmesi için eklemeli kutusunun işaretini kaldır.'], i: [['@0:eklemeli', 'isaret', 'panel:alan/eklemeli']]},
    'k6-kapat': {c: ['Dört ayar da yerinde. Paneli kapat.'], i: [['@0:paneli', 'fare', 'panel:kapat'], ['@0:paneli', 'isaret', 'panel:kapat']]},
    's6-kapali': {c: ['Bölge deftere henüz bir şey yazmıyor. Panelde durum yaz kutusunu işaretle.'], i: [['@0:deftere', 'fare', 'defter'], ['@0:panelde', 'fare', 'panel:blok/0'], ['@0:panelde', 'isaret', 'panel:blok/0']]},
    's6-adsiz': {c: ['Durum yaz açık, ama satırın adı boş. Durum anahtarına koyde yaz.'], i: [['@0:durum#2', 'fare', 'panel:blok/0']]},
    's6-ad': {c: ['Satırın adı görevdekinden farklı. Durum anahtarı harfi harfine koyde olsun, küçük harfle ve noktasız.'], i: [['@0:görevdekinden', 'fare', 'gorev'], ['@0:anahtarı', 'fare', 'panel:blok/0']]},
    's6-genel': {c: ['Satır yazıldı, ama sunucunun defterine. Köyde olan sunucu değil, oyuncu. Hedefi özne yap.'], i: [['@0:sunucunun', 'fare', 'defter'], ['@0:hedefi', 'fare', 'panel:blok/0']]},
    's6-ekle': {c: ['Oyuncu gitti, satır kaldı. Bu bir sayaç oldu. Eklemeli kutusunun işaretini kaldır.'], i: [['@0:satır', 'fare', 'defter'], ['@0:eklemeli', 'fare', 'panel:blok/0']]},
    's6-yuru': {c: ['Ayarlar tamam. Köye gir, defteri izle, sonra çık.'], i: [['@0:gir', 'fare', 'panel:yer/0'], ['@0:gir', 'isaret', 'panel:yer/0'], ['@0:defteri', 'fare', 'defter'], ['@0:çık', 'fare', 'panel:yer/1']]},
    's6-ipucu': {c: ['İki soru sor. Bu bilgi kimin, sunucunun mu, oyuncunun mu? Sayacak mı, yoksa silinecek mi?'], i: [['@0:bilgi', 'fare', 'defter']]},
    's6-goster': {gosteri: true, kurulum: G6, ortam: O6, duzen: 'oyun', c: [
      ['Paneli açıp durum yazı işaretliyorum. Adı koyde.', null, 0.2], ['Hedef özne, eklemeli kapalı.', null, 0.2], ['Kapatıp giriyorum. Defterde bir yazıyor.', null, 0.2], ['Çıkıyorum. Satır silindi!', null, 1.8],
    ], i: [
      ['@0:paneli', 'panelbas', 'blok/0'], ['@0:durum', 'panelbas', 'alan/durumYaz'], ['@0:koyde', 'panelyaz', 'alan/durum', 'koyde'], ['@1:özne', 'panelsec', 'alan/hedef', 'subject'], ['@1:eklemeli', 'panelbas', 'alan/eklemeli'], ['@2:kapatıp', 'panelkapat'], ['@2:giriyorum', 'panelbas', 'yer/0'], ['@2:defterde', 'fare', 'defter'],
      ['@3:çıkıyorum', 'panelbas', 'yer/1'], ['@3:satır', 'fare', 'defter'],
    ], perde: {gorsel: LEVHA(['ad: koyde', 1290, 560, 420, 'sari', '@0:koyde', '@2-4'], ['hedef: özne', 1290, 560, 560, 'mavi', '@1:özne', '@2-4'], ['eklemeli: kapalı', 1290, 560, 700, 'yesil', '@1:eklemeli', '@2-4'])}},
    's7-dogru': {c: ['Kendi dünyanda, kendi sınırın! Arkadaşın köyüne adım attığında ne göreceğini artık sen biliyorsun.']},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['k1-ac', [['ipucu']]], ['k1-x', [['bas', 'blok/0'], ['ipucu']]], ['s1-ayni', [['bas', 'kapat'], ['bas', 'yer/0']]], ['s1-kutu', [['bas', 'blok/0'], ['yaz', 'alan/gecikme', '5'], ['yaz', 'alan/siklik', '3'], ['bas', 'kapat']]],
      ['s1-kaydir', [['bas', 'blok/0'], ['yaz', 'alan/gecikme', '0'], ['yaz', 'sekil/0/x', '5'], ['yaz', 'sekil/0/y', '3'], ['yaz', 'sekil/0/z', '3'], ['bas', 'kapat']]], ['s1-tam', [['bas', 'blok/0'], ['yaz', 'sekil/0/x', '0'], ['yaz', 'sekil/0/y', '0'], ['yaz', 'sekil/0/z', '0'], ['yaz', 'sekil/0/bx', '10'], ['yaz', 'sekil/0/by', '6'], ['yaz', 'sekil/0/bz', '6'], ['bas', 'kapat']]],
      ['s1-disari', [['bas', 'blok/0'], ['yaz', 'sekil/0/bx', '5'], ['yaz', 'sekil/0/bz', '7'], ['bas', 'kapat']]], ['s1-ters', [['bas', 'blok/0'], ['yaz', 'sekil/0/bx', '3'], ['yaz', 'sekil/0/by', '3'], ['yaz', 'sekil/0/bz', '5'], ['bas', 'kapat']]], ['s1-dar', [['bas', 'blok/0'], ['yaz', 'sekil/0/bz', '3'], ['bas', 'kapat']]],
      ['s1-derin', [['bas', 'blok/0'], ['yaz', 'sekil/0/bx', '5'], ['yaz', 'sekil/0/bz', '2'], ['bas', 'kapat']]], ['s1-iki', [['bas', 'blok/0'], ['bas', 'sekil+'], ['bas', 'kapat']]], ['k1-y', [['bas', 'blok/0'], ['bas', 'sekil/1/sil'], ['yaz', 'sekil/0/by', '1'], ['ipucu']]], ['k1-z', [['yaz', 'sekil/0/by', '3'], ['ipucu']]],
      ['k1-kapat', [['yaz', 'sekil/0/bz', '3'], ['ipucu']]], ['s1-dogru', [['bas', 'kapat']]],
    ],
    2: [
      ['k-ac', [['ipucu']]], ['s2-bos', [['bas', 'yer/0']]], ['k2-liste', [['bas', 'blok/0'], ['ipucu']]], ['k-script', [['bas', 'alan/giris'], ['ipucu']]], ['s2-tur', [['bas', 'blok+'], ['bas', 'tur/sound'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s2-tik', [['bas', 'blok/0'], ['bas', 'alan/giris'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'alan/tik'], ['bas', 'blok+'], ['bas', 'tur/script'], ['sec', 'alan/ad', 'koy'], ['yaz', 'alan/fonksiyon', 'giris'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s2-cikis', [['bas', 'blok/0'], ['bas', 'alan/tik'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'alan/cikis'], ['bas', 'blok+'], ['bas', 'tur/script'], ['sec', 'alan/ad', 'koy'], ['yaz', 'alan/fonksiyon', 'giris'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k2-sec', [['bas', 'blok/0'], ['bas', 'alan/cikis'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'alan/giris'], ['bas', 'blok+'], ['bas', 'tur/script'], ['ipucu']]], ['s-secilmedi', [['bas', 'bitti'], ['bas', 'kapat']]], ['k2-fonk', [['bas', 'blok/0'], ['bas', 'alan/giris'], ['sec', 'alan/ad', 'koy'], ['ipucu']]],
      ['s2-veda', [['yaz', 'alan/fonksiyon', 'cikis'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s2-fonk', [['bas', 'blok/0'], ['bas', 'alan/giris'], ['yaz', 'alan/fonksiyon', 'Giris'], ['bas', 'bitti'], ['bas', 'kapat']]], ['k-kapat', [['bas', 'blok/0'], ['bas', 'alan/giris'], ['yaz', 'alan/fonksiyon', 'giris'], ['ipucu']]], ['s2-dogru', [['bas', 'bitti'], ['bas', 'kapat']]],
    ],
    3: [
      ['k-ac', [['ipucu']]], ['s3-bos', [['bas', 'yer/0']]], ['k3-liste', [['bas', 'blok/0'], ['ipucu']]], ['s3-giris', [['bas', 'alan/giris'], ['bas', 'blok+'], ['bas', 'tur/script'], ['sec', 'alan/ad', 'koy'], ['yaz', 'alan/fonksiyon', 'cikis'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s3-sesyeri', [['bas', 'blok/0'], ['bas', 'alan/giris'], ['bas', 'blok/1'], ['bas', 'kaldir'], ['bas', 'blok+'], ['bas', 'tur/sound'], ['bas', 'bitti'], ['bas', 'kapat']]], ['k-script', [['bas', 'blok/0'], ['bas', 'alan/giris'], ['bas', 'blok/1'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'alan/cikis'], ['ipucu']]],
      ['s-secilmedi', [['bas', 'blok+'], ['bas', 'tur/script'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s3-fonk', [['bas', 'blok/0'], ['bas', 'alan/cikis'], ['sec', 'alan/ad', 'koy'], ['bas', 'bitti'], ['bas', 'kapat']]], ['k3-fonk', [['bas', 'blok/0'], ['bas', 'alan/cikis'], ['ipucu']]], ['s3-ses', [['yaz', 'alan/fonksiyon', 'cikis'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k3-ses', [['bas', 'blok/0'], ['bas', 'alan/cikis'], ['ipucu']]], ['k3-hangi', [['bas', 'blok+'], ['bas', 'tur/sound'], ['ipucu']]], ['s3-sessiz', [['bas', 'bitti'], ['bas', 'kapat']]], ['s3-genel', [['bas', 'blok/0'], ['bas', 'alan/cikis'], ['bas', 'blok/1'], ['sec', 'alan/ses', 'block.note.bell'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k3-ozne', [['bas', 'blok/0'], ['bas', 'alan/cikis'], ['bas', 'blok/1'], ['ipucu']]], ['s3-yazi', [['sec', 'alan/hedef', 'subject'], ['bas', 'blok/0'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s3-yuru', [['bas', 'blok/0'], ['bas', 'alan/cikis'], ['bas', 'blok+'], ['bas', 'tur/script'], ['sec', 'alan/ad', 'koy'], ['yaz', 'alan/fonksiyon', 'cikis'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s3-dogru', [['bas', 'yer/1']]],
    ],
    4: [['s4-bozuk', 1], ['s4-siklik', 2], ['s4-dogru', 0]],
    5: [
      ['k-ac', [['ipucu']]], ['s5-bos', [['bas', 'yer/0']]], ['k5-siklik', [['bas', 'blok/0'], ['ipucu']]], ['s5-gecikme', [['yaz', 'alan/gecikme', '40'], ['bas', 'kapat']]], ['s5-hizli', [['bas', 'blok/0'], ['yaz', 'alan/gecikme', '0'], ['bas', 'alan/tik'], ['bas', 'blok+'], ['bas', 'tur/script'], ['sec', 'alan/ad', 'kaplica'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s5-sayi', [['bas', 'blok/0'], ['yaz', 'alan/siklik', '20'], ['bas', 'kapat']]], ['s5-carpim', [['bas', 'blok/0'], ['yaz', 'alan/siklik', '3'], ['bas', 'alan/tik'], ['yaz', 'alan/siklik#2', '40'], ['bas', 'bitti'], ['bas', 'kapat']]], 
      ['s5-giris', [['bas', 'blok/0'], ['yaz', 'alan/siklik', '40'], ['bas', 'alan/tik'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'alan/giris'], ['bas', 'blok+'], ['bas', 'tur/script'], ['sec', 'alan/ad', 'kaplica'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s5-cikis', [['bas', 'blok/0'], ['bas', 'alan/giris'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'alan/cikis'], ['bas', 'blok+'], ['bas', 'tur/script'], ['sec', 'alan/ad', 'kaplica'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k5-liste', [['bas', 'blok/0'], ['bas', 'alan/cikis'], ['bas', 'kaldir'], ['bas', 'bitti'], ['ipucu']]], ['k-script', [['bas', 'alan/tik'], ['ipucu']]], ['k5-sec', [['bas', 'blok+'], ['bas', 'tur/script'], ['ipucu']]], ['s-secilmedi', [['bas', 'bitti'], ['bas', 'kapat']]], ['s5-fonk', [['bas', 'blok/0'], ['bas', 'alan/tik'], ['sec', 'alan/ad', 'kaplica'], ['yaz', 'alan/fonksiyon', 'kaplica'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s5-dogru', [['bas', 'blok/0'], ['bas', 'alan/tik'], ['yaz', 'alan/fonksiyon', ''], ['bas', 'bitti'], ['bas', 'kapat']]],
    ],
    6: [
      ['k-ac', [['ipucu']]], ['s6-kapali', [['bas', 'yer/0']]], ['k6-yaz', [['bas', 'blok/0'], ['ipucu']]], ['k6-ad', [['bas', 'alan/durumYaz'], ['ipucu']]], ['s6-adsiz', [['bas', 'kapat']]], ['s6-ad', [['bas', 'blok/0'], ['yaz', 'alan/durum', 'köyde'], ['bas', 'kapat']]], ['s6-genel', [['bas', 'blok/0'], ['yaz', 'alan/durum', 'koyde'], ['bas', 'kapat']]],
      ['k6-hedef', [['bas', 'blok/0'], ['ipucu']]], ['s6-ekle', [['sec', 'alan/hedef', 'subject'], ['bas', 'kapat']]], ['k6-ekle', [['bas', 'blok/0'], ['ipucu']]], ['k6-kapat', [['bas', 'alan/eklemeli'], ['ipucu']]], ['s6-yuru', [['bas', 'kapat']]], ['s6-dogru', [['bas', 'yer/1']]],
    ],
  },
});
