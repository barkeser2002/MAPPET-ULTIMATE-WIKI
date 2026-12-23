// 108. ders: olay düğümleri. Giriş, sıra, ikili koşul, durum, block_interact, iptal ve zamanlayıcı, düğümden script. Sahne: metro hattı ve köyün fırını. Biçim: ../OKU.md (panel adımları)
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const TEK = (h) => new RegExp(`(?<![\\p{L}\\p{N}_@])${h}(?![\\p{L}\\p{N}_])`, 'gu');
const SOZ = [[/gold_ingot/g, 'gold ingıt'], [/odul_ver/g, 'ödül ver'], [/Odul_ver/g, 'Ödül ver'], [/@s(?![\p{L}])/gu, 'et es'], ...[['tellraw', 'tel ro'], ['bread', 'bıred'], ['odul', 'ödül'], ['sandik', 'sandık'], ['Sandik', 'Sandık'], ['x', 'iks'], ['y', 'ye'], ['z', 'ze'], ['if', 'if'], ['return', 'ritörn'], ['cancel', 'kensıl'], ['setNumber', 'set nambır'], ['scheduleScript', 'skecıl skript'], ['giveItem', 'giv aytım'], ['has', 'hez']].map(([a, b]) => [TEK(a), b]), [/script/g, 'skript'], [/Script/g, 'Skript']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Düğümler ve kurulumlar (öğrencinin adımları dersle birebir) ----
const TEL = (m) => `tellraw @s ${JSON.stringify({text: m})}`, KM = (no, x, y, komut) => ({no, tur: 'komut', x, y, komut}), TT = (no, x, y, blok) => ({no, tur: 'tetik', x, y, tetik: [blok], ozel: '', iptal: false, ikili: false});
const SORU = (no, x, y, id) => ({no, tur: 'kosul', x, y, ikili: true, kosul: {kip: 'kosul', ifade: '', bloklar: [{tur: 'state', degil: false, veya: false, id, kiyas: '>=', deger: 1, metin: '', hedef: 'subject'}]}}), TURNIKE = (no, x, y, ifade) => ({no, tur: 'kosul', x, y, ikili: false, kosul: {kip: 'ifade', bloklar: [], ifade}});
const DURUM = (anahtar) => ({tur: 'state', siklik: 1, mod: 'ayarla', anahtar, deger: '1', hedef: 'subject'}), SCR = (ad) => ({tur: 'script', siklik: 1, ad, fonksiyon: '', satirici: false, kod: ''}), FIS = (ad) => ({block_interact: [{tur: 'event', siklik: 1, ad, ozel: ''}]}), EV = (ad, ana, dugum, bag) => ({[ad]: {ana, dugum, bag}});
const ALTIN = 'give @s gold_ingot 5', BOS = TEL('Sandık boş.'), YER = 'x == 0 && z == 4', SAAT = (no, x, y, tik) => ({no, tur: 'zaman', x, y, tik}), IPTAL = (no, x, y) => ({no, tur: 'iptal', x, y});
const M = (...l) => l.join('\n') + '\n', ODUL_VER = M('function main(c)', '{', '    var p = c.getSubject(),', '        n = 3 + Math.floor(Math.random() * 6);', '', '    p.giveItem(mappet.createItem("minecraft:gold_ingot", n));', '    p.send("§6" + n + " altın buldun!");', '}');
const BASI = ['function main(c)', '{', '    if (c.getValue("x") !== 0 || c.getValue("z") !== 4) return;', ''], SON9 = [...BASI, '    // Buradan sonrası senin', '}'];
const K9A = ['    c.cancel();'], K9B = ['', '    var p = c.getSubject(),', '        s = p.getStates();', '', '    if (s.has("sandik"))', '    {', '        p.send("Sandık boş.");', '        return;', '    }'], K9C = ['', '    s.setNumber("sandik", 1);'];
const K9D = ['', '    c.scheduleScript(20, function (c)', '    {', '        var n = 3 + Math.floor(Math.random() * 6);', '', '        p.giveItem(mappet.createItem("minecraft:gold_ingot", n));', '        p.send("§6" + n + " altın buldun!");', '    });'], COZ9 = [...BASI, ...K9A, ...K9B, ...K9C, ...K9D, '}'];
const G5 = [SORU(1, 90, 110, 'sandik'), KM(3, 10, 210, BOS), TT(4, 170, 210, DURUM('sandik')), KM(2, 170, 310, ALTIN)], G6 = [TURNIKE(5, 170, 10, YER), ...G5], G7 = (iki) => [...G6.slice(0, 4), SAAT(6, 170, 310, 20), IPTAL(7, 330, 110), iki], B7 = [[5, 1], [5, 7], [1, 3], [1, 4], [4, 6], [6, 2]];
const K1 = {events: {}}, K2 = {events: EV('odul', 1, [KM(1, 180, 20, ALTIN)], [])}, K3 = {events: EV('odul', null, [KM(3, 10, 130, BOS), KM(2, 170, 130, ALTIN)], [])}, K4 = {events: EV('odul', 1, [SORU(1, 90, 20, 'sandik'), KM(3, 10, 130, BOS), KM(2, 170, 130, ALTIN)], [[1, 3], [1, 2]])};
const K5 = {events: EV('odul', 1, G5, [[1, 3], [1, 4], [4, 2]]), settings: {}}, K6 = {events: EV('odul', 5, G6, [[5, 1], [1, 3], [1, 4], [4, 2]]), settings: FIS('odul')}, K7 = {events: EV('odul', 5, G7(KM(2, 170, 410, ALTIN)), B7), settings: FIS('odul'), scripts: {odul_ver: ODUL_VER}};
const K9 = {events: EV('odul', 5, G7(TT(2, 170, 410, SCR('odul_ver'))), B7), settings: FIS('odul'), scripts: {sandik: M(...SON9)}};
export const KURULUM = {1: K1, 2: K2, 3: K3, 4: K4, 5: K5, 6: K6, 7: K7, 9: K9}, COZUM9 = M(...COZ9);
const O1 = {kip: 0, konum: [0.5, 1.5], kaplar: [], kontrol: ['sohbet']}, O4 = {...O1, defterGoster: true};
const KAP = (id, x, ad) => ({kip: 0, konum: [0.5, 1.5], kaplar: [{id, yer: [x, 64, 4], meta: 2}], kontrol: [`tikla:${x},64,4:${ad} sağ tıkla`, 'tikla:2,63,3:Yere sağ tıkla', 'sohbet'], defterGoster: true}), O5 = KAP('chest', 0, 'Sandığa');
// ---- Gösteriler: köyün fırını, (1, 64, 4) ----
const OF = KAP('furnace', 1, 'Fırına'), EKMEK = 'give @s bread 2', FBOS = TEL('Fırın boş.'), FYER = 'x == 1 && z == 4', TIK = 'tikla/1,64,4', YERE = 'tikla/2,63,3';
const F2 = {events: EV('firin', 1, [KM(1, 90, 10, 'give @s ekmek 2'), KM(2, 10, 110, TEL('Afiyet olsun!'))], [[1, 2]])}, F3 = {events: EV('firin', null, [KM(3, 10, 110, FBOS), KM(2, 170, 110, EKMEK)], [])}, F4 = {events: EV('firin', 1, [SORU(1, 90, 10, 'ekmek'), KM(3, 10, 105, FBOS), KM(2, 170, 105, EKMEK)], [[1, 3], [1, 2]])};
const F5D = (y) => [SORU(1, 90, y, 'ekmek'), KM(3, 10, y + 82, FBOS), TT(4, 170, y + 82, DURUM('ekmek')), KM(2, 170, y + 164, EKMEK)], F5B = [[1, 3], [1, 4], [4, 2]], F5 = {events: EV('firin', 1, F5D(100), F5B), settings: {}}, F5B2 = {events: EV('firin', 1, F5D(100), F5B), settings: FIS('firin')};
const F6 = {events: EV('firin', 5, [TURNIKE(5, 90, 10, FYER), ...F5D(92)], [[5, 1], ...F5B]), settings: FIS('firin')}, FTAM = (z, son, bag) => EV('firin', 5, [TURNIKE(5, 90, 10, FYER), SORU(1, 90, 92, 'ekmek'), KM(3, 10, 174, FBOS), IPTAL(7, 260, 92), ...son], [[5, 1], [5, 7], [1, 3], ...bag]);
const F6Y = {events: FTAM(0, [SAAT(6, 170, 174, 60), TT(4, 170, 256, DURUM('ekmek')), KM(2, 170, 338, EKMEK)], [[1, 6], [6, 4], [4, 2]]), settings: FIS('firin')}, FD = FTAM(0, [TT(4, 170, 174, DURUM('ekmek')), SAAT(6, 170, 256, 20), KM(2, 170, 338, EKMEK)], [[1, 4], [4, 6], [6, 2]]);
const SOZLER = M('var SOZLER = ["Kedi yedi.", "Un bitti.", "Yarın gel."];', '', 'function main(c)', '{', '    var i = Math.floor(Math.random() * SOZLER.length);', '', '    c.getSubject().send("§e" + SOZLER[i]);', '}'), F7 = {events: FD, settings: FIS('firin'), scripts: {sozler: SOZLER}};
const FKOD = M('function main(c)', '{', '    if (c.getValue("x") !== 1 || c.getValue("z") !== 4) return;', '', '    c.cancel();', '', '    var p = c.getSubject(),', '        s = p.getStates();', '', '    if (s.has("ekmek"))', '    {', '        p.send("Fırın boş.");', '        return;', '    }', '', '    s.setNumber("ekmek", 1);', '    c.scheduleScript(20, function (c)', '    {', '        p.giveItem(mappet.createItem("minecraft:bread", 2));', '    });', '}');
const F9 = {events: FD, settings: FIS('firin'), scripts: {firin_kod: FKOD}};
// ---- Tahta: metro hattı. Kuş bakışı; x artı ekranın solu ----
const KUP = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 4, bak: [[0, 0.5, 1.2, 0, 34, 5.4]], ...o}), YZ = (y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x: 0, w: 1920, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o});
const KUTU = (x, y, boy, ad, r, an, deger, son, not) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...(son ? {gizle: son} : {}), ...(not ? {not} : {})});
/** Düğüm levhası; kat: 0, 1, 2 üstündeki kutudan inen çizgiyle */
const DUG = (x, kat, yazi, r, an, son) => ({t: 'etiket', x, y: kat ? 80 + kat * 200 : 190, yer: 'alt', uzak: kat ? 110 : 0, punto: 60, yazi, r, an, ...(son ? {son} : {})});
const LAMBA = (acik, ...l) => l.map(([x, z]) => [acik ? 'lit_redstone_lamp' : 'redstone_lamp', x, 65, z]), DURAK = (...l) => l.flatMap(([x, z]) => KUP('stonebrick', x - 1, 64, z, x + 1, 64, z)), HAT = (r, x1, z1, x2, z2) => KUP('wool', x1, 63, z1, x2, 63, z2, r), LEVHA = (ad, x, z, o) => ({tur: 'chicken', ad, x: x + 0.5, y: 64, z: z + 0.5, yon: 180, ...o});
const TEMIZ = KUP('air', -11, 64, 1, 11, 67, 13);
const ART = (an, k) => (typeof an === 'number' ? an + k : `${an}${k < 0 ? '-' : '+'}${Math.abs(k)}`);
/** İki vagonlu tren: yol boyunca her adimda bir blok ilerler. Dönen: ek satırları; bas: ilk kare */
const TREN = (an, yol, adim = 3, bas = 0) => yol.map((n, i) => [ART(an, bas + i * adim), [['concrete', n[0], 64, n[1], 14], ...(i > 1 ? [['air', yol[i - 2][0], 64, yol[i - 2][1]]] : [])]]), DUZ = (x1, x2, z) => Array.from({length: Math.abs(x1 - x2) + 1}, (_, i) => [x1 + (x2 > x1 ? i : -i), z]), ILERI = (x, z1, z2) => Array.from({length: z2 - z1 + 1}, (_, i) => [x, z1 + i]);
const VAGON = (...l) => l.map(([x, z]) => ['concrete', x, 64, z, 14]), YOK = (...l) => l.map(([x, z]) => ['air', x, 64, z]);
const UC = [[6, 7], [0, 7], [-6, 7]], HAT3 = [...TEMIZ, ...HAT(4, -9, 6, 9, 6), ...DURAK(...UC)];
/** Üç durağın tabelası (pencere 210, 40, 1500, 810 ve yukarıdaki kamera): n 0, 1, 2 */
const TBL = (n, yazi, r, an, son) => ({t: 'etiket', x: [503, 960, 1417][n], y: 405, yer: 'ust', uzak: 26, punto: 54, yazi, r, an, ...(son ? {son} : {})});
/** Üstteki kutudan yandaki kutuya giden yatay kol */
const KOL = (x, r, an, son) => ({t: 'etiket', x, y: 283, yer: x < 960 ? 'sag' : 'sol', uzak: Math.abs(960 - x), punto: 1, yazi: '', r, an, ...(son ? {son} : {})});
// ---- Kurulumun JSON yazısındaki yerler. BAG: bağlar listesi, IC: aynı düğümün içi ----
const BAG = '"bag":\\[[^"]*', IC = '(?:(?!"no":).)*', Q = '\\\\"', YAZI = 'tellraw @\\w+ \\{' + Q + 'text' + Q + ': ?' + Q + '[^"\\\\]*' + Q, ETK = '"block_interact":\\[[^\\]]*', NO = (tur) => `"no":(\\d+),"tur":"${tur}".*`, B2 = (x) => BAG + '\\[' + x + '\\]';
// ---- Kısa yollar ----
const IS = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], BAS = (z, ...l) => l.map((x) => [z, 'panelbas', x]), PF = (z, yol) => [[z, 'fare', 'panel:panelAc'], [z, 'fare', 'panel:' + yol]], KUT = ['@0', 'kutla', 'oyun'], YAP = (r) => ({yapti: r}), CAL = YAP('^komut:/?mp event trigger \\S+ odul'), TIKLA = YAP('^tikla:0,64,4$');
const b = (...l) => l.map((x) => ['bas', x]), O = (a, c) => b(`cikis/${a}`, `dugum/${c}`), E = (ust, tur) => b(`dugum/${ust}`, 'dugum+', `dugumtur/${tur}`), yaz = (p, m) => ['yaz', p, m], sec = (p, m) => ['sec', p, m], AC = ['bas', 'panelAc'], KP = ['bas', 'kapat'], IPU = ['ipucu'], BSN = ['bas', 'bastan'], TET = ['bas', 'calistir'], BIT = ['bas', 'bitti'], TKL = ['bas', 'tikla/0,64,4'], SOH = ['sohbet', '/mp event trigger @p odul'];
const KOM = (no, m) => [...b(`dugum/${no}`), yaz('alan/komut', m)], BLK = (no, ...l) => b(`dugum/${no}`, 'alan/tetik', ...l), KSL = (no, ...l) => b(`dugum/${no}`, 'alan/kosul', ...l), SAT = b('bolum/settings', 'kayit/block_interact', 'tetik/block_interact'), ODL = b('bolum/events', 'kayit/odul'), SCP = b('bolum/scripts', 'kayit/sandik'), KD = (...l) => ['kod', [...BASI, ...l.flat(), '}']];

export default ders(oku({
  slug: 'olay-dugumleri', no: 108, seviye: 'zor', baslik: 'Olay düğümleri',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 6, kurulum: {events: EV('odul', 5, [TURNIKE(5, 170, 10, YER), SORU(1, 90, 110, 'sandik'), KM(3, 10, 210, BOS), TT(4, 170, 210, DURUM('sandik')), SAAT(6, 170, 310, 20), IPTAL(7, 330, 110), KM(2, 170, 410, ALTIN)], B7), settings: FIS('odul')}, ortam: O5, duzen: 'oyun', on: 0.8, art: 1.2, c: [
      ['Sandığa basıyorum. Pencere açılmadı, bir saniye bekledi. Altınlar geldi!', null, 0.2],
      ['Bir daha basıyorum. Sandık boş. Köşede yanan kutuları birazdan sen kuracaksın, tek satır kod yazmadan.', null, 0.3],
    ], i: [...BAS('@0:basıyorum', 'tikla/0,64,4'), ['@0:altınlar', 'fare', 'hotbar'], ...BAS('@1:daha', 'tikla/0,64,4'), ['@1:boş', 'fare', 'sohbet'], ['@1:tek', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: K1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Diyalog kurarken kutuları oklarla bağlamıştın. Bugün aynı kutular iş yapacak.',
      'Tek duraktan başlayıp koşul, hafıza ve bekleme ekliyoruz. Sonunda kutu mu, kod mu, sen seçeceksin.',
    ], perde: {gorsel: GIRIS(108, 'Zor', 'Olay düğümleri', [['Tek duraklı ilk olay', '@1:tek'], ['Koşulda ayrılan yol', '@1:koşul'], ['Hatırlayan sandık', '@1:hafıza'], ['Bekleten durak', '@1:bekleme'], ['Kutu mu, kod mu?', '@1:kutu']])}},
    // ---- 1: tek durak ----
    {ad: 'metro', kisim: 'anlat', bolum: 'Tek duraklı hat', gosteri: true, adim: 1, kurulum: K1, ortam: O1, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Bir olay, metro hattı gibidir. Tren giriş durağından kalkar, her durakta bir iş yapar.',
      'Bu duraklara düğüm diyoruz. Komut düğümü, sohbete yazdığın bir komutu çalıştırır.',
      'Komutu oyuncu değil, Mappet yazar. Yetkisi olmayan oyuncuya bile eşya verir.',
      'Giriş işareti yoksa tren kalkamaz. Olay hiç başlamaz.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 810, 'Metro', {ek: [[0, [...HAT3, ...LAMBA(0, ...UC), ...VAGON([9, 6], [8, 6])]], ['@0:giriş', LAMBA(1, UC[0])], ['@0:kalkar', YOK([9, 6])], ...TREN('@0:kalkar', DUZ(8, -9, 6), 3), ['@0:durakta', LAMBA(1, UC[1])], ['@0:yapar', LAMBA(1, UC[2])],
        ['@1:komut', [...LAMBA(0, UC[0], UC[2]), ...YOK([-8, 6], [-9, 6]), ...VAGON([0, 6], [1, 6])]], ['@3', [...LAMBA(0, ...UC), ...YOK([0, 6], [1, 6]), ...VAGON([9, 6], [8, 6]), ...KUP('air', 5, 64, 7, 7, 65, 7)]]],
      canlilar: [{tur: 'villager', ad: 'Ece', x: 2.6, z: 4.4, yon: 150, bas: '@1:komut', bit: '@2:eşya'}, {tur: 'villager', ad: 'Ece', x: 2.6, z: 4.4, yon: 150, el: 'bread', bas: '@2:eşya', salla: ['@2:verir']}],
      sohbet: [['@1:çalıştırır', '§7/give @s bread 2']], parcacik: [['@1:çalıştırır', 'happyVillager', 0.5, 66, 6.5, 14, 0.8, 1], ['@2:eşya', 'happyVillager', 2.6, 65.4, 4.4, 14, 0.5, 1], ['@3:kalkamaz', 'smoke', 8.5, 65.4, 6.5, 16, 0.5, 1]]}),
      TBL(0, 'Giriş', 'yesil', 6, '@3'), TBL(1, 'Komut', 'mavi', 10), TBL(2, 'Ses', 'mor', 14), YZ(890, 'Olay = metro hattı', 110, 'sari', '@0:metro', '@1-4'), YZ(890, 'Durak = düğüm', 110, 'mavi', '@1:düğüm', '@2-4'), YZ(890, 'Komutu Mappet yazar', 110, 'yesil', '@2:mappet', '@3-4'), YZ(890, 'Girişi yok, tren kalkmaz', 110, 'pembe', '@3:yoksa'),
    ]}},
    {ad: 'canli1', gosteri: true, adim: 1, kurulum: K1, ortam: O1, duzen: 'oyun', on: 0.5, art: 1.6, c: [
      ['Köyün fırını ekmek dağıtsın. Olaylar bölümünde ekle düğmesi, adı fırın.', null, 0.2],
      ['Düğüm ekle, komut. İki ekmek veren komutu yazıyorum.', null, 0.2],
      ['Girişi bilerek işaretlemedim. Tetikliyorum. Bak, sohbet olay boş diyor.', null, 0.2],
      ['Kutuyu giriş düğümü yapıp yeniden tetikliyorum. Ekmekler geldi!', null, 0.4],
    ], i: [
      ['@0-10', 'panelac', 'events'], ...BAS('@0:ekle', '+'), ['@0:adı', 'panelyaz', 'ad', 'firin'], ...BAS('@0!', 'tamam'), ...BAS('@1:düğüm', 'dugum+'), ...BAS('@1:komut', 'dugumtur/komut'), ['@1:veren', 'panelyaz', 'alan/komut', EKMEK],
      ...BAS('@2:tetikliyorum', 'calistir'), ['@2:sohbet', 'fare', 'sohbet'], ['@2:sohbet', 'isaret', 'sohbet', '@2!'], ['@3-14', 'panelac', 'events/firin'], ...BAS('@3:kutuyu', 'dugum/1'), ...BAS('@3:giriş', 'giris-yap'), ...BAS('@3:tetikliyorum', 'calistir'), ['@3:ekmekler', 'fare', 'hotbar'], ['@3:geldi', 'kutla', 'oyun'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Adı odul olan bir olay kur, tek kutusu beş altın külçesi versin.',
      'Komutun kalıbı fırındakiyle aynı. Altın külçesinin oyundaki adı gold_ingot.',
    ], i: [['@0:olay', 'fare', 'panel:+'], ['@0:altın', 'fare', 'gorev']]},
    // ---- 2: sıra ----
    {ad: 'kural', kisim: 'anlat', bolum: 'Durakların sırası', gosteri: true, adim: 2, kurulum: K2, ortam: O1, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Hat yukarıdan aşağı iner. Altında iki kutu varsa ikisi de çalışır, bağladığın sırayla.',
      'Bir durakta arıza çıkarsa tren orada kalır. Yanlış yazılmış bir eşya adı, altındaki her şeyi susturur.',
      'Yazı göstermenin komutu da var, tellraw. Yazı, süslü parantezin içinde tırnakla durur.',
    ], perde: {gorsel: [
      DUG(960, 0, 'Komut', 'mavi', 4, '@1-6'), KOL(560, 'yesil', '@0:altında', '@1-6'), DUG(560, 1, '1. ekmek', 'yesil', '@0:altında', '@1-6'), KOL(1360, 'mor', '@0:iki', '@1-6'), DUG(1360, 1, '2. ses', 'mor', '@0:iki', '@1-6'), YZ(640, 'bağladığın sırayla', 120, 'sari', '@0:bağladığın', '@1-6'),
      OYUN(210, 40, 1500, 810, 'Metro', {gir: '@1-2', goster: '@1-2', gizle: '@2-6', ek: [[0, [...HAT3, ...LAMBA(0, ...UC)]], ['@1-2', LAMBA(1, UC[0])], ...TREN('@1', DUZ(7, 0, 6), 4)], parcacik: ['@1:arıza', '@1:tren', '@1:yanlış', '@1:altındaki'].map((z) => [z, 'smoke', 0.5, 66, 6.5, 18, 0.5, 1])}),
      TBL(0, 'Yazı', 'yesil', '@1', '@2-6'), TBL(1, 'Eşya: arızalı', 'pembe', '@1:arıza', '@2-6'), TBL(2, 'Ses', 'mor', '@1', '@2-6'), YZ(890, 'Arızalı durak, hattın sonu', 110, 'pembe', '@1:kalır', '@2-6'),
      {t: 'parcali', x: 160, y: 300, w: 1600, punto: 58, goster: '@2-2', parcalar: [['tellraw ', 'yaz', '@2:tellraw', 'mor'], ['@s ', 'kime', '@2:yazı#2', 'mavi'], ['{"text":"Afiyet olsun!"}', 'ne yazılacak', '@2:süslü', 'sari']]},
    ]}},
    {ad: 'canli2', gosteri: true, adim: 2, kurulum: F2, ortam: O1, panel: 'events/firin', duzen: 'oyun', on: 0.5, art: 1.8, c: [
      ['Ekmeğin altına bir afiyet olsun ekledim. Tetikliyorum. Haritaya bak, ilk durakta kaldı.', null, 0.2],
      ['Eşyanın adını Türkçe yazmışım. Bread yapıp yeniden deniyorum. Şimdi ikisi de geldi.', null, 0.5],
      ['Bir de ses olsun. Tetikleyici kutusu, içinde ses olayı, sesi de çan.', null, 0.4],
      ['İlk kutudan ona da bir ok. Ucundaki bir ve iki, çalışma sırasıdır.', null, 0.2],
    ], i: [
      ...BAS('@0:tetikliyorum', 'calistir'), ['@0:haritaya', 'fare', 'oyun'], ['@1-14', 'panelac', 'events/firin'], ...BAS('@1', 'dugum/1'), ['@1:bread', 'panelyaz', 'alan/komut', 'bread 2', 7], ...BAS('@1:deniyorum', 'calistir'),
      ['@2-14', 'panelac', 'events/firin'], ...BAS('@2', 'dugum/1', 'dugum+'), ...BAS('@2:tetikleyici', 'dugumtur/tetik'), ...BAS('@2:içinde', 'alan/tetik', 'blok+', 'tur/sound'), ['@2:çan', 'panelsec', 'alan/ses', 'block.note.bell'], ...BAS('@3', 'bitti', 'cikis/1', 'dugum/3'), ['@3:ucundaki', 'fare', 'panel:dugum/2'], ['@3:iki', 'fare', 'panel:dugum/3'], ...BAS('@3!', 'calistir'),
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Olay konuşarak başlasın, sonra altını versin, en son sandık sesi çalsın.',
      'Yazan kutu en üstte olacak. Yani giriş işareti ona geçiyor.',
    ], i: [['@0:konuşarak', 'fare', 'panel:dugum+'], ['@0:altını', 'fare', 'panel:dugum/1'], ['@1:giriş', 'fare', 'panel:giris-yap']]},
    // ---- 3: yol ayrımı ----
    {ad: 'makas', kisim: 'anlat', bolum: 'Yol ayrımı', gosteri: true, adim: 3, kurulum: K3, ortam: O1, duzen: 'tahta', on: 0.4, art: 1.1, c: [
      'Koşul, soru soran bir turnikedir. Cevap hayırsa kapı açılmaz, hat orada biter.',
      'İkili kutusunu işaretlersen turnike makasa döner. Evet diyen bir yola gider, hayır diyen öbürüne.',
      'İlk bağladığın kutu, evet yoludur. Ters bağlarsan sandık ilk gelene boş der, sonra altın yağdırır.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 810, 'Metro', {gizle: '@2-4', bak: [[0, 0.5, 0, 0, 34, 6.6]], ek: [
        [0, [...TEMIZ, ...HAT(4, 0, 2, 0, 12), ...DURAK([-3, 6], [-3, 10]), ...LAMBA(0, [-3, 6], [-3, 10]), ...KUP('iron_bars', -1, 64, 8, 1, 65, 8), ...KUP('stonebrick', -2, 64, 8, -2, 65, 8), ...KUP('stonebrick', 2, 64, 8, 2, 65, 8)]], ...TREN(6, ILERI(0, 2, 7), 5), ['@0:soru', LAMBA(1, [-3, 6])],
        ['@1:makasa', [...TEMIZ, ...HAT(4, 0, 2, 0, 7), ...KUP('grass', 0, 63, 8, 0, 63, 12), ...HAT(5, 0, 7, 7, 7), ...HAT(14, -7, 7, -1, 7), ...DURAK([6, 9], [-6, 9]), ...LAMBA(0, [6, 9], [-6, 9])]],
        ...TREN('@1:evet', [...ILERI(0, 3, 7), ...DUZ(1, 6, 7)], 2, -8), ['@1:gider', LAMBA(1, [6, 9])], ['@1:hayır', YOK([6, 7], [5, 7])], ...TREN('@1:hayır', [...ILERI(0, 3, 7), ...DUZ(-1, -6, 7)], 2), ['@1:öbürüne', LAMBA(1, [-6, 9])]],
      }),
      {t: 'etiket', x: 1164, y: 470, yer: 'ust', uzak: 30, punto: 54, yazi: 'Koşul', r: 'pembe', an: '@0:koşul', son: '@1:makasa-4'}, {t: 'etiket', x: 960, y: 405, yer: 'ust', uzak: 60, punto: 54, yazi: 'kapalı', r: 'turuncu', an: '@0:kapı', son: '@1:makasa-4'}, {t: 'etiket', x: 649, y: 385, yer: 'ust', uzak: 30, punto: 54, yazi: '1. Evet', r: 'yesil', an: '@1:evet', son: '@2-4'}, {t: 'etiket', x: 1271, y: 385, yer: 'ust', uzak: 30, punto: 54, yazi: '2. Hayır', r: 'pembe', an: '@1:hayır', son: '@2-4'},
      YZ(890, 'Koşul = turnike', 110, 'pembe', '@0:turnike', '@1-4'), YZ(890, 'İkili = makas', 110, 'yesil', '@1:ikili', '@2-4'),
      DUG(960, 0, 'Sandığı açtı mı?', 'pembe', '@2-2', '@2:ters-6'), KOL(560, 'sari', '@2:ilk', '@2:ters-6'), DUG(560, 1, '1. Evet: Sandık boş', 'sari', '@2:ilk', '@2:ters-6'), KOL(1360, 'yesil', '@2:yoludur', '@2:ters-6'), DUG(1360, 1, '2. Hayır: altın', 'yesil', '@2:yoludur', '@2:ters-6'),
      {t: 'tepki', x: 200, y: 330, w: 720, h: 420, kim: 'oyuncu', ad: 'İlk gelen', yazi: 'Sandık boş.', an: '@2:ilk#2', durum: 'yanlis', gir: '@2:ters', goster: '@2:ters'}, {t: 'tepki', x: 1000, y: 330, w: 720, h: 420, kim: 'oyuncu', ad: 'Her gelişte', yazi: '+5 altın', an: '@2:altın', durum: 'yanlis', gir: '@2:sonra', goster: '@2:sonra'}, YZ(110, 'Ters bağlı', 120, 'pembe', '@2:ters'),
    ]}},
    {ad: 'canli3', gosteri: true, adim: 3, kurulum: F3, ortam: O4, panel: 'events/firin', duzen: 'oyun', on: 0.5, art: 1.8, c: [
      ['Fırına bir koşul ekleyip girişi ona veriyorum. İçine durum bloğu. Adı ekmek, en az bir, hedefi özne.', null, 0.2],
      ['Birinci ok boş yazısına, ikincisi ekmeğe. Tetikliyorum. Hiçbir şey olmadı!', null, 0.2],
      ['Çünkü bu hâlâ turnike. İkili kutusunu işaretleyip deniyorum. Ekmek geldi.', null, 0.4],
      ['Şimdi defterime ekmek bir yazıp tekrar tetikliyorum. Fırın boş dedi.', null, 0.4],
    ], i: [
      ...BAS('@0:koşul', 'dugum+', 'dugumtur/kosul'), ...BAS('@0:girişi', 'giris-yap'), ...BAS('@0:içine', 'alan/kosul', 'blok+', 'tur/state'), ['@0:adı', 'panelyaz', 'alan/id', 'ekmek'], ['@0:en', 'panelsec', 'alan/kiyas', '>='], ['@0:bir#2', 'panelyaz', 'alan/deger', '1'], ['@0:hedefi', 'panelsec', 'alan/hedef', 'subject'], ...BAS('@0!', 'bitti'),
      ...BAS('@1:birinci', 'cikis/4', 'dugum/3'), ...BAS('@1:ikincisi', 'cikis/4', 'dugum/2'), ...BAS('@1:tetikliyorum', 'calistir'), ['@2-14', 'panelac', 'events/firin'], ...BAS('@2:turnike', 'dugum/4'), ...BAS('@2:ikili', 'alan/ikili'), ...BAS('@2:deniyorum', 'calistir'),
      ['@3', 'sohbetyaz', '/mp state set @s ekmek 1'], ['@3:defterime', 'fare', 'defter'], ['@3:tekrar', 'sohbetyaz', '/mp event trigger @p firin'], ['@3:dedi', 'fare', 'sohbet'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Oyuncunun sandik durumu bir ya da büyükse Sandık boş yazsın, değilse altın gelsin.',
      'Durumun hedefi özne olmalı. Bağlarken sıraya dikkat, ilk ok evet yoludur.',
    ], i: [['@0:durumu', 'fare', 'panel:dugum+'], ['@0:boş', 'fare', 'panel:dugum/3'], ['@0:altın', 'fare', 'panel:dugum/2']]},
    // ---- 4: hafıza ----
    {ad: 'canli4', bolum: 'Hatırlasın', gosteri: true, adim: 4, kurulum: F4, ortam: O4, panel: 'events/firin', duzen: 'oyun', on: 0.5, art: 1.6, c: [
      ['Fırın soruyor ama cevabı kimse yazmıyor. Ekmeğin altına bir tetikleyici bağlıyorum.', null, 0.2],
      ['İçinde durum bloğu, ekmek bir olsun. Hedefine dokunmuyorum, genel kalıyor.', null, 0.2],
      ['İki kez tetikliyorum. Yine ekmek! Hâlbuki defterde bir yazı var.', null, 0.2],
    ], i: [
      ...BAS('@0:ekmeğin', 'dugum/2'), ...BAS('@0:tetikleyici', 'dugum+', 'dugumtur/tetik', 'cikis/2', 'dugum/4'), ...BAS('@1', 'alan/tetik', 'blok+', 'tur/state'), ['@1:ekmek', 'panelyaz', 'alan/anahtar', 'ekmek'], ['@1:bir', 'panelyaz', 'alan/deger', '1', 1], ['@1:hedefine', 'fare', 'panel:alan/hedef'], ['@1:genel', 'isaret', 'panel:alan/hedef', '@1!'], ...BAS('@1!', 'bitti'),
      ...BAS('@2', 'calistir'), ['@2:tetikliyorum', 'sohbetyaz', '/mp event trigger @p firin'], ['@2:defterde', 'fare', 'defter'], ['@2:defterde', 'isaret', 'defter', '@2!'],
    ]},
    {ad: 'defter', kisim: 'anlat', gosteri: true, adim: 4, kurulum: F4, ortam: O4, duzen: 'tahta', on: 0.4, art: 1, c: [
      'İki ayrı defter var. Genel, sunucunun ortak defteri. Özne, basan oyuncunun kendi defteri.',
      'Fırın ortak deftere yazdı, koşul oyuncununkine baktı. Birbirlerini görmediler.',
      'Hedefi özne yap, ikisi aynı sayfada buluşsun. Herkesin kendi hakkı olur.',
    ], perde: {gorsel: [
      KUTU(330, 190, 400, 'Genel', 'turuncu', 4, [['@1:yazdı', 'ekmek 1'], ['@2:yap', '']], null, 'sunucunun defteri'), KUTU(1190, 190, 400, 'Özne', 'yesil', '@0:özne', [['@1:baktı', 'boş'], ['@2:aynı', 'ekmek 1']], null, 'oyuncunun defteri'),
      YZ(900, 'Yazan bir yerde, bakan başka yerde', 96, 'pembe', '@1:koşul', '@2-4'), YZ(900, 'İkisi de aynı sayfada', 110, 'yesil', '@2:aynı'),
    ]}},
    {ad: 'canli4b', gosteri: true, adim: 4, kurulum: {events: EV('firin', 1, [SORU(1, 90, 10, 'ekmek'), KM(3, 10, 105, FBOS), KM(2, 170, 105, EKMEK), TT(4, 170, 200, {...DURUM('ekmek'), hedef: 'global'})], [[1, 3], [1, 2], [2, 4]])}, ortam: {...O4, sira: 2}, panel: 'events/firin', duzen: 'oyun', on: 0.5, art: 1.8, c: [
      ['Hedefi özne yapıyorum. Tetikliyorum, ekmek. Bir daha, fırın boş. Artık hatırlıyor!', null, 0.2],
    ], i: [...BAS('@0-8', 'dugum/4', 'alan/tetik', 'blok/0'), ['@0:özne', 'panelsec', 'alan/hedef', 'subject'], ...BAS('@0:yapıyorum', 'bitti'), ...BAS('@0:tetikliyorum', 'calistir'), ['@0:bir', 'sohbetyaz', '/mp event trigger @p firin'], ['@0:hatırlıyor', 'kutla', 'oyun']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Altın alan oyuncunun sandik durumu bir olsun.',
      'Yeni kutuyu altının altına bağla, hedefine dikkat. Sonra iki kez tetikle.',
    ], i: [['@0:altın', 'fare', 'panel:dugum/2'], ['@1:kutuyu', 'fare', 'panel:dugum+']]},
    // ---- 5: sandığa bağla ----
    {ad: 'canli5', bolum: 'Fişi tak', gosteri: true, adim: 5, kurulum: F5, ortam: OF, duzen: 'oyun', on: 0.5, art: 1.5, c: [
      ['Oyuncular komut yazmaz, fırına tıklar. Sunucu ayarlarında, blok, oyuncu etkileşime girdi satırını açıyorum.', null, 0.2],
      ['İçine bir olay bloğu koyuyorum, listeden de fırını seçiyorum. Fişi taktım.', null, 0.2],
      ['Deneyelim. Ama fırına değil, yere basıyorum. Çimen bana ekmek verdi!', null, 0.2],
    ], i: [
      ['@0-10', 'panelac', 'settings'], ...BAS('@0:blok', 'kayit/block_interact'), ...BAS('@0:açıyorum', 'tetik/block_interact'), ...BAS('@1:olay', 'blok+', 'tur/event'), ['@1:listeden', 'panelsec', 'alan/ad', 'firin'], ...BAS('@1!', 'bitti'),
      ['@2', 'panelkapat'], ...BAS('@2:yere', YERE), ['@2:çimen', 'fare', 'hotbar'], ['@2:verdi', 'kutla', 'oyun'],
    ]},
    {ad: 'turnike', kisim: 'anlat', gosteri: true, adim: 5, kurulum: F5B2, ortam: OF, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Bu satır dünyadaki her bloğa basınca çalışır. Çimen, kapı, duvar, hepsi.',
      'Hattın en başına bir turnike koyarız. Burası fırın mı diye sorar, değilse tren kalkmaz.',
      'Tıklanan yer x, y ve z adıyla gelir. Koşulun ifade kipinde bunları doğrudan yazarsın.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 810, 'Köy', {gizle: '@2-4', bak: [[0, 0.5, 0.2, 0, 12]], ek: [[0, [...KUP('air', -7, 64, 1, 7, 68, 9), ['furnace', 1, 64, 6, 2], ['wooden_door', -2, 64, 6], ['wooden_door', -2, 65, 6], ...KUP('stonebrick', 4, 64, 6, 6, 66, 6)]]], vur: ['@0:çimen', '@0:kapı', '@0:duvar'],
        parcacik: [['@0:çimen', 0.5, 64.3, 4.5], ['@0:kapı', -1.5, 65.4, 5.8], ['@0:duvar', 5.5, 65.6, 5.8]].map(([z, x, y, k]) => [z, 'happyVillager', x, y, k, 16, 0.6, 1])}),
      ...[[960, 540, '@0:çimen'], [1137, 330, '@0:kapı'], [560, 330, '@0:duvar']].map(([x, y, an]) => ({t: 'etiket', x, y, yer: 'ust', uzak: 40, punto: 54, yazi: '+2 ekmek', r: 'pembe', an, son: '@1:burası-6'})), {t: 'etiket', x: 874, y: 400, yer: 'ust', uzak: 70, punto: 64, yazi: 'Burası fırın mı?', r: 'yesil', an: '@1:burası', son: '@2-4'},
      YZ(890, 'Her blok ekmek veriyor', 110, 'pembe', '@0:her', '@1-4'), YZ(890, 'En başa bir turnike', 110, 'yesil', '@1:turnike', '@2-4'),
      {t: 'parcali', x: 210, y: 330, w: 1500, punto: 92, goster: '@2-2', parcalar: [['x == 1', 'sağı solu', '@2:x', 'yesil'], [' && ', 've', '@2:ve', 'sari'], ['z == 4', 'uzaklığı', '@2:z', 'mavi']]},
    ]}},
    {ad: 'canli5b', gosteri: true, adim: 5, kurulum: F5B2, ortam: {...OF, sira: 2}, panel: 'events/firin', duzen: 'oyun', on: 0.5, art: 1.6, c: [
      ['Yeni bir koşul, giriş artık o. İfadeye geçip fırının yerini yazıyorum.', null, 0.2],
      ['Altına eski soruyu bağlıyorum. Biri turnike, öbürü makas.', null, 0.2],
      ['Yere basıyorum, sessiz. Fırına basıyorum, ekmek geldi!', null, 0.2],
    ], i: [
      ...BAS('@0', 'dugum/1'), ...BAS('@0:koşul', 'dugum+', 'dugumtur/kosul'), ...BAS('@0:giriş', 'giris-yap'), ...BAS('@0:ifadeye', 'cevir/kosul'), ['@0:fırının', 'panelyaz', 'alan/kosul', FYER], ...BAS('@1:eski', 'cikis/5', 'dugum/1'), ['@1:biri', 'fare', 'panel:dugum/5'], ['@1:öbürü', 'fare', 'panel:dugum/1'],
      ['@2-6', 'panelkapat'], ...BAS('@2:basıyorum', YERE), ...BAS('@2:basıyorum#2', TIK), ['@2:geldi', 'kutla', 'oyun'],
    ]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Turnikeni kur, sonra sunucu ayarlarında olayın fişini aynı satıra tak.',
      'Bitince bir sandığa bas, bir de yere.',
    ], i: [['@0:turnikeni', 'fare', 'panel:dugum+'], ['@0:sunucu', 'fare', 'panel:bolum/settings'], ['@1:sandığa', 'fare', 'panel:tikla/0,64,4']]},
    // ---- 6: iptal ve zamanlayıcı ----
    {ad: 'canli6', bolum: 'Tut ve beklet', gosteri: true, adim: 6, kurulum: F6, ortam: OF, duzen: 'oyun', on: 0.5, art: 1.4, c: [
      ['Fırına basınca bir de boş pencere açılıyor. Bunu Minecraft yapıyor.', null, 0.2],
      ['İptal kutusu, kapağı tutan eldir. Onu en üstteki turnikeye bağlıyorum.', null, 0.3],
      ['Tekrar basıyorum. Pencere yok!', null, 0.2],
    ], i: [...BAS('@0', TIK), ['@0:minecraft', 'fare', 'oyun'], ...BAS('@0!', 'kap/kapat'), ['@1', 'panelac', 'events/firin'], ...BAS('@1:iptal+12', 'dugum/5', 'dugum+', 'dugumtur/iptal'), ...BAS('@1:üstteki', 'cikis/5', 'dugum/6'), ['@2-6', 'panelkapat'], ...BAS('@2:basıyorum', TIK), ['@2:yok', 'kutla', 'oyun']]},
    {ad: 'canli6b', gosteri: true, adim: 6, kurulum: F6Y, ortam: {...OF, sira: 2}, panel: 'events/firin', duzen: 'oyun', on: 0.4, art: 1.6, c: [
      ['Zamanlayıcı da altındaki kolu bekletir. Yirmi tik bir saniyedir, bu fırında altmış.', null, 0.2],
      ['Ama onu deftere yazan kutunun üstüne koymuşum. Art arda üç kez basıyorum.', null, 0.2],
      ['Altı ekmek geldi!', null, 2.4],
    ], i: [...BAS('@0', 'dugum/6'), ['@0:yirmi', 'fare', 'panel:alan/tik'], ['@1:deftere', 'fare', 'panel:dugum/4'], ['@1:koymuşum', 'panelkapat'], ...BAS('@1:üç', TIK, TIK, TIK), ['@2:altı', 'fare', 'hotbar']]},
    {ad: 'sirala', kisim: 'anlat', gosteri: true, adim: 6, kurulum: F6Y, ortam: OF, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Tren beklerken defter boştu. Fırın her basışta ilk kez geliyorsun sandı.',
      'Doğru sıra şu. İşaretle, beklet, ver.',
      'İptal de beklemez. Zamanlayıcının altında kalırsa pencere çoktan açılmış olur.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 810, 'Metro', {gizle: '@2-4', ek: [[0, [...HAT3, ...LAMBA(0, ...UC), ...LAMBA(1, UC[0]), ...VAGON([6, 6], [7, 6])]], ['@1:doğru', LAMBA(0, UC[0])], ['@1:doğru', YOK([6, 6], [7, 6])], ...TREN('@1:doğru', DUZ(9, 6, 6), 3, 1), ['@1:işaretle', LAMBA(1, UC[0])], ...TREN('@1:işaretle', DUZ(5, 0, 6), 3, 4).map((x, i) => (i > 1 ? x : [x[0], [...x[1], ...YOK([7 - i, 6])]])), ['@1:beklet', LAMBA(1, UC[1])], ...TREN('@1:ver', DUZ(-1, -6, 6), 2).map((x, i) => (i > 1 ? x : [x[0], [...x[1], ...YOK([1 - i, 6])]])), ['@1:ver+12', LAMBA(1, UC[2])]],
        canlilar: [{tur: 'villager', ad: 'Efe', x: 3.6, z: 4.6, yon: 160, salla: ['@0:her', '@0:ilk', '@0:sandı'], bit: '@1:doğru'}]}),
      TBL(0, 'Beklet', 'turuncu', 6, '@1-4'), TBL(1, 'İşaretle', 'mavi', 10, '@1-4'), TBL(2, 'Ver', 'sari', 14, '@1-4'), TBL(0, 'İşaretle', 'mavi', '@1:doğru', '@2-4'), TBL(1, 'Beklet', 'turuncu', '@1:doğru+4', '@2-4'), TBL(2, 'Ver', 'sari', '@1:doğru+8', '@2-4'),
      YZ(890, 'Defter boş, hep ilk kez', 110, 'pembe', '@0:defter', '@1-4'), YZ(890, 'İşaretle, beklet, ver', 120, 'yesil', '@1:işaretle', '@2-4'),
      DUG(480, 0, 'Turnike', 'pembe', '@2-2'), DUG(480, 1, 'İptal', 'yesil', '@2:iptal'), DUG(480, 2, 'pencere kapalı', 'yesil', '@2:beklemez'), DUG(1400, 0, 'Zamanlayıcı', 'turuncu', '@2:zamanlayıcının'), DUG(1400, 1, 'İptal', 'pembe', '@2:altında'), DUG(1400, 2, 'pencere açıldı bile', 'pembe', '@2:pencere'),
    ]}},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Pencere açılmasın, durum hemen yazılsın, altın yirmi tik sonra gelsin.',
      'Durum kutusundan altına giden eski bağ kalkmalı. Kutuyu seç, bağı kaldır düğmesine bas.',
    ], i: [['@0:pencere', 'fare', 'panel:dugum/5'], ['@0:yirmi', 'fare', 'gorev'], ['@1:durum', 'fare', 'panel:dugum/4'], ['@1:bağı', 'fare', 'panel:bagsiz']]},
    // ---- 7: script çağır ----
    {ad: 'hesap', kisim: 'anlat', bolum: 'Hesabı scripte bırak', gosteri: true, adim: 7, kurulum: K7, ortam: O5, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Ödül hep beş altın. Üç ile sekiz arası, rastgele olsun.',
      'Kutuların arasında zar yok. Hesap scriptin işidir, kutu yalnız onu çağırır.',
    ], perde: {gorsel: [
      KUTU(730, 90, 460, 'altın', 'sari', 4, [[10, '5'], ['@0:hep', '5 '], ['@0:üç', '3'], ['@0:sekiz', '8'], ['@0:arası', '6'], ['@0:rastgele', '4']], '@1-6', 'her açan için bir zar'),
      DUG(960, 0, 'Zamanlayıcı', 'turuncu', '@1-2'), DUG(960, 1, 'Tetikleyici: script', 'mor', '@1:kutuların'), DUG(960, 2, 'odul_ver zarı atar', 'yesil', '@1:hesap'), YZ(850, 'Akış kutuda, hesap scriptte', 110, 'sari', '@1:çağırır'),
    ]}},
    {ad: 'canli7', gosteri: true, adim: 7, kurulum: F7, ortam: OF, panel: 'scripts/sozler', duzen: 'oyun', on: 0.5, art: 1.8, c: [
      ['Fırın boşsa teselli de etsin. Bu script üç cümleden birini seçiyor.', null, 0.2],
      ['Boş yazısının altına bir tetikleyici bağlıyorum. İçine script bloğu, listeden sözler.', null, 0.2],
      ['Deneyelim. İlk basış ekmek, ikincisi boş. Bak, bir de ne diyor!', null, 0.2],
    ], i: [
      ['@0:üç', 'isaret', '1:var SOZLER', '@0!'], ['@1-10', 'panelac', 'events/firin'], ...BAS('@1:boş', 'dugum/3'), ...BAS('@1:tetikleyici', 'dugum+', 'dugumtur/tetik', 'cikis/3', 'dugum/8'), ...BAS('@1:içine', 'alan/tetik', 'blok+', 'tur/script'), ['@1:listeden', 'panelsec', 'alan/ad', 'sozler'], ...BAS('@1!', 'bitti'),
      ['@2', 'panelkapat'], ...BAS('@2:ilk', TIK), ...BAS('@2:ikincisi', TIK), ['@2:bak', 'fare', 'sohbet'], ['@2:diyor', 'kutla', 'oyun'],
    ]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Beş altın veren komutu kaldır, yerine odul_ver scriptini çalıştıran bir tetikleyici koy.',
      'Kutu gidince bağı da gider. Yenisini zamanlayıcıya sen bağlayacaksın.',
    ], i: [['@0:komutu', 'fare', 'panel:dugum/2'], ['@0:yerine', 'fare', 'panel:dugum+'], ['@1:zamanlayıcıya', 'fare', 'panel:dugum/6']]},
    {ad: 'soru', soru: 8, bolum: 'Kutu mu, kod mu?', duzen: 'soru', on: 0.4, c: ['Kısa bir soru. On iki çeşit eşya var, hepsinin şansı seviyeye göre hesaplanacak. Hangisiyle yaparsın?']},
    // ---- 9: aynısı kodla ----
    {ad: 'ceviri', kisim: 'anlat', bolum: 'Zor hali: aynısı kodla', gosteri: true, adim: 9, kurulum: K9, ortam: O5, duzen: 'tahta', on: 0.4, art: 1.1, c: [
      'Aynı sandığı bir de kodla yazacaksın. Her kutu, tanıdığın bir satır. İptal kutusu, tek bir emir.',
      'İkili koşul, bir soru ve return. Durum kutusu, deftere yazan satır.',
      'Zamanlayıcı da zamanlanmış fonksiyon. Zar onun içinde atılır.',
    ], perde: {gorsel: [
      ['İptal', 'mor', '@0:iptal', ['c.cancel();'], 110], ['İkili koşul', 'pembe', '@1:ikili', ['if (s.has("ekmek"))', '{ ... return; }'], 270], ['Durum', 'yesil', '@1:durum', ['s.setNumber("ekmek", 1);'], 520], ['Zamanlayıcı', 'turuncu', '@2:zamanlayıcı', ['c.scheduleScript(20, function (c)', '{ ... });'], 680],
    ].flatMap(([ad, r, an, satirlar, y]) => [{t: 'buyuk', x: 110, w: 560, y: y + 14, yazi: ad, punto: 74, r, an}, {t: 'kod', x: 720, y, w: 1090, punto: 50, r, an, satirlar}]).concat([{t: 'buyuk', x: 110, w: 560, y: 80, yazi: 'Kutu', punto: 90, r: 'sari', an: 4, son: '@0:iptal-6'}, {t: 'buyuk', x: 720, w: 1090, y: 80, yazi: 'Kod', punto: 90, r: 'sari', an: '@0:kodla', son: '@0:iptal-6'}, {t: 'kod', x: 110, y: 930, w: 1700, punto: 54, r: 'sari', an: '@2:zar', satirlar: ['var n = 3 + Math.floor(Math.random() * 6);']}])}},
    {ad: 'canli9', gosteri: true, adim: 9, kurulum: F9, ortam: OF, panel: 'settings/block_interact', duzen: 'oyun', on: 0.5, art: 1.6, c: [
      ['Fırının kodlu hâli hazır. Ayarlara script bloğunu ekliyorum, olayı takılı unutuyorum.', null, 0.2],
      ['Basıyorum. Hem boş dedi, hem ekmek verdi! İkisi birden çalıştı.', null, 0.2],
      ['Olay bloğunu kaldırıyorum. Artık tek ses çıkıyor.', null, 0.4],
    ], i: [
      ...BAS('@0:ayarlara', 'tetik/block_interact'), ...BAS('@0:script', 'blok+', 'tur/script'), ['@0:ekliyorum', 'panelsec', 'alan/ad', 'firin_kod'], ['@0:olayı', 'fare', 'panel:blok/0'], ...BAS('@0!', 'bitti'), ['@1-6', 'panelkapat'], ...BAS('@1:basıyorum', TIK), ['@1:boş', 'fare', 'sohbet'], ['@1:ekmek', 'fare', 'hotbar'],
      ['@2-14', 'panelac', 'settings/block_interact'], ...BAS('@2', 'tetik/block_interact', 'blok/0', 'kaldir', 'bitti'), ['@2:artık', 'panelkapat'], ...BAS('@2:tek', TIK),
    ]},
    {ad: 'sira9', gorev: 9, duzen: 'esit', c: [
      'Son büyük iş senin. Sandik scriptini tamamla, düğümlü sandıkla aynı davransın. Fişi de olaydan scripte geçir.',
      'Olaylar bölümü açık, bakarak çevir. Sıra aynı. İşaretle, beklet, ver.',
    ], i: [['@0:scriptini', 'fare', '5:// Buradan'], ['@0:fişi', 'fare', 'panel:bolum/settings'], ['@1:olaylar', 'fare', 'panel:bolum/events']]},
    {ad: 'sira10', bolum: 'Kendi oyununda', gorev: 10, duzen: 'soru', c: [
      'Şimdi kendi dünyanda, beş madde var. Dene ve tutanı işaretle. Oyunun yanında değilse geç, sonra dönersin.',
    ], i: [['@0:beş', 'fare', 'madde-0'], ['@0:işaretle', 'isaret', 'madde-0']]},
    {ad: 'pano', bolum: 'Toparlayalım', kisim: 'anlat', gosteri: true, adim: 9, kurulum: K9, ortam: O5, duzen: 'tahta', on: 0.4, art: 0.8, c: [
      'Olay, scriptin rakibi değil, elektrik panosudur. Neyin neyi çalıştırdığı bir bakışta görünür.',
      'Kutular çoğalınca ya da hesap başlayınca işi scripte ver.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 810, 'Elektrik panosu', {bak: [[0, 0.5, 1.4, 0, -6]], ek: [[0, [...KUP('air', -8, 64, 1, 8, 70, 7), ...KUP('stonebrick', -5, 64, 8, 5, 68, 8), ...[-4, -2, 0, 2, 4].flatMap((x) => [['redstone_lamp', x, 67, 7], ['wool', x, 66, 7, 14], ['lever', x, 64, 7]])]], ...['elektrik', 'neyin', 'neyi', 'bir', 'görünür'].map((s, i) => [`@0:${s}`, [['lit_redstone_lamp', 4 - i * 2, 67, 7], ['wool', 4 - i * 2, 66, 7, 5]]])]}),
      YZ(890, 'Olay = elektrik panosu', 110, 'sari', '@0:elektrik', '@1-4'), YZ(890, 'Hesap başlayınca: script', 110, 'yesil', '@1:hesap'),
    ]}},
    {ad: 'ozet', gosteri: true, adim: 9, kurulum: K9, ortam: O5, duzen: 'tahta', on: 0.5, art: 1.1, c: [
      'Toparlayalım. Girişi olmayan olay başlamaz.',
      'Birinci ok evet, ikinci ok hayır.',
      'Durumun hedefi özne, yoksa herkes aynı deftere yazar.',
      'Bloğa tıklama her yerde çalışır, başına turnike koy.',
      'İşaretle, beklet, ver.',
    ], perde: {gorsel: OZET([['Girişi olmayan olay başlamaz.', '@0:girişi'], ['Birinci ok evet, ikinci ok hayır.', '@1'], ['Durumun hedefi Özne.', '@2'], ['En başa turnike: burası mı?', '@3'], ['İşaretle, beklet, ver.', '@4']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Kutularla da kodla da aynı sandığı kurdun, eline sağlık! Şimdi bir sandığını seç ve sor. Bu iş kutuda mı kalmalı, kodda mı?'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [
        {ad: 'k1-ekle', bitti: {kod: '"odul":\\{'}}, {ad: 'k1-dugum', bitti: {kod: '"tur":"komut"'}}, {ad: 'k1-komut', bitti: {kod: '"komut":"/?give @\\w+ (minecraft:)?gold_ingot 5'}}, {ad: 'k1-giris', bitti: {kod: '"ana":\\d'}}, {ad: 'k-tetikle', bitti: CAL},
      ],
      durum: [
        {neden: 'odul adında bir olay yok', kod: '"events":\\{"', ad: 's1-ad'}, {neden: 'odul adında bir olay yok', ad: 's1-yok'}, {neden: 'Olay boş', ad: 's1-bos', iyi: true}, {kod: '"dugum":\\[\\{', yok: '"tur":"komut"', ad: 's1-tur'}, {neden: 'Giriş düğümü işaretlenmemiş', ad: 's1-giris', iyi: true},
        {neden: 'altın geldi', kod: '"komut":""', ad: 's1-komutsuz', iyi: true}, {neden: 'altın geldi', kod: '"komut":"/?give (?!@)', ad: 's1-kime'}, {neden: 'altın geldi', kod: '"komut":"/?give @\\w+ (minecraft:)?gold_ingot', ad: 's1-sayi'}, {neden: 'altın geldi', kod: '"komut":"/?give', ad: 's1-esya'}, {neden: 'altın geldi', ad: 's1-komut'},
        {neden: 'Olayı tetikle düğmesine', ad: 'k-tetikle', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false,
      kilavuz: [
        {ad: 'k2-komut', bitti: {kod: '"tur":"komut".*"tur":"komut"'}}, {ad: 'k2-yazi', bitti: {kod: YAZI}}, {ad: 'k2-giris', bitti: {kod: '"ana":[2-9]'}}, {ad: 'k2-altin', bitti: {kod: B2('\\d,1')}}, {ad: 'k2-tetik', bitti: {kod: '"tur":"tetik"'}}, {ad: 'k2-ses', bitti: {kod: '"tur":"sound"'}}, {ad: 'k2-hangi', bitti: {kod: '"ses":"[^"]'}},
        {ad: 'k2-sesbag', bitti: {kod: NO('tetik') + B2('\\d,\\1')}}, {ad: 'k-tetikle', bitti: CAL},
      ],
      durum: [
        {neden: 'açılıyor\\.\\.\\. yazmadı', yok: '"tur":"komut".*"tur":"komut"', ad: 's2-yazisiz'}, {neden: 'açılıyor\\.\\.\\. yazmadı', yok: 'tellraw', ad: 's2-komut'}, {neden: 'açılıyor\\.\\.\\. yazmadı', yok: YAZI, ad: 's2-tirnak'}, {neden: 'açılıyor\\.\\.\\. yazmadı', kod: '"ana":(1|null)', ad: 's2-giris', iyi: true}, {neden: 'açılıyor\\.\\.\\. yazmadı', ad: 's2-metin'},
        {neden: 'Olaydan 0 altın', ad: 's2-altin', iyi: true}, {neden: 'Olaydan \\d+ altın', ad: 's2-ikialtin'}, {neden: 'Altın yazıdan önce', ad: 's2-ters'},
        {neden: 'Ses çalmadı', yok: '"tur":"tetik"', ad: 's2-sessiz', iyi: true}, {neden: 'Ses çalmadı', kod: '"tetik":\\[\\]', ad: 's2-bostetik', iyi: true}, {neden: 'Ses çalmadı', kod: '"tur":"sound"', yok: '"ses":"[^"]', ad: 's2-hangi', iyi: true}, {neden: 'Ses çalmadı', kod: '"tur":"sound"', ad: 's2-sesbag', iyi: true}, {neden: 'Ses çalmadı', ad: 's2-tetiktur'},
        {neden: 'Ses altından önce', ad: 's2-sesonce'}, {neden: 'Olayı tetikle düğmesine', ad: 'k-tetikle', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false,
      kilavuz: [
        {ad: 'k3-kosul', bitti: {kod: '"tur":"kosul"'}}, {ad: 'k3-giris', bitti: {kod: '"ana":[4-9]'}}, {ad: 'k3-blok', bitti: [{kod: '"tur":"state","degil"'}, {kod: '"ifade":"[^"]'}]}, {ad: 'k3-ad', bitti: [{kod: '"id":"sandik"'}, {kod: '"ifade":"[^"]'}]}, {ad: 'k3-deger', bitti: [{kod: '"kiyas":"(>=|==)","deger":1'}, {kod: '"ifade":"[^"]'}]}, {ad: 'k3-hedef', bitti: [{kod: '"degil":[^}]*"hedef":"(subject|player|object)"'}, {kod: '"ifade":"[^"]'}]},
        {ad: 'k3-ikili', bitti: {kod: '"ikili":true'}}, {ad: 'k3-bir', bitti: {kod: B2('[4-9],\\d')}}, {ad: 'k3-iki', bitti: {kod: BAG + '\\[[4-9],\\d\\],\\[[4-9],\\d\\]'}}, {ad: 'k-tetikle', bitti: CAL},
      ],
      durum: [
        {yok: '"tur":"kosul"', ad: 's3-kosulsuz'}, {neden: 'işaretlenmemiş|yazıldı|geldi|yazmadı', kod: '"ana":(null|[1-3]\\b)', ad: 's3-giris', iyi: true}, {neden: 'yazıldı|geldi|yazmadı', kod: '"bloklar":\\[\\],?[^}]*\\}' + IC, yok: '"ifade":"[^"]', ad: 's3-boskosul', iyi: true}, {neden: 'yazıldı|geldi|yazmadı', kod: '"tur":"state"[^}]*"id":"(?!sandik")', ad: 's3-ad'},
        {neden: 'yazıldı|geldi|yazmadı', kod: '"tur":"state"[^}]*"kiyas":"[^"]*","deger":0', ad: 's3-deger'}, {neden: 'yazıldı|geldi|yazmadı', kod: '"tur":"state"[^}]*"hedef":"global"', ad: 's3-hedef'}, {neden: 'yazıldı|geldi|yazmadı', yok: B2('[4-9],\\d'), ad: 's3-bagsiz', iyi: true},
        {neden: 'yazıldı|geldi|yazmadı', kod: '"tur":"kosul"' + IC + '"ikili":false', ad: 's3-ikili'}, {neden: 'yazıldı|geldi|yazmadı', yok: BAG + '\\[([4-9]),\\d\\][^"]*\\[\\1,\\d\\]', ad: 's3-tekbag', iyi: true}, {neden: 'yazıldı|geldi|yazmadı', kod: BAG + '\\[([4-9]),2\\][^"]*\\[\\1,3\\]', ad: 's3-ters'}, {neden: 'yazıldı|geldi|yazmadı', ad: 's3-tutmuyor'},
        {neden: 'Olayı tetikle düğmesine', ad: 'k-tetikle', iyi: true},
      ],
    },
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false,
      kilavuz: [
        {ad: 'k4-tetik', bitti: [{kod: '"tur":"tetik"'}, {kod: 'state set'}]}, {ad: 'k4-bag', bitti: {kod: B2('2,[4-9]')}}, {ad: 'k4-blok', bitti: [{kod: '"tur":"state","siklik"'}, {kod: 'state set'}]}, {ad: 'k4-ad', bitti: [{kod: '"anahtar":"sandik"'}, {kod: 'state set'}]}, {ad: 'k4-deger', bitti: [{kod: '"mod":"[^"]*",("anahtar":"[^"]*",)?"deger":"1"'}, {kod: 'state set'}]},
        {ad: 'k4-hedef', bitti: [{kod: '"mod":[^}]*"hedef":"(subject|player|object)"'}, {kod: 'state set'}]}, {ad: 'k4-iki', bitti: {yok: '"ana"'}},
      ],
      durum: [
        {neden: 'Üç kez', yok: '"no":[4-9]', ad: 's4-unutkan'}, {neden: 'Üç kez', kod: '"tetik":\\[\\]', ad: 's4-bos', iyi: true}, {neden: 'Üç kez', yok: BAG + '\\[\\d,[4-9]\\]', ad: 's4-bagsiz', iyi: true}, {neden: 'Üç kez', kod: B2('[13],[4-9]'), ad: 's4-dal'},
        {neden: 'sunucunun defterine yazılmış', ad: 's4-genel'}, {neden: 'Üç kez', kod: '"tur":"tetik"', yok: '"tur":"state","siklik"', ad: 's4-tur'}, {neden: 'Üç kez', kod: '"anahtar":"(?!sandik")', ad: 's4-ad'}, {neden: 'sandik durumu', kod: '"tur":"tetik"', ad: 's4-deger'}, {neden: 'Üç kez|sandik durumu|Ece', ad: 's4-olmadi'},
        {neden: 'iki kez bas', ad: 's4-iki', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false,
      kilavuz: [
        {ad: 'k5-kosul', bitti: {kod: '"no":[5-9],"tur":"kosul"'}}, {ad: 'k5-giris', bitti: {kod: '"ana":[5-9]'}}, {ad: 'k5-ifade', bitti: {kod: '"kip":"ifade"'}}, {ad: 'k5-yer', bitti: {kod: '"ifade":"[^"]*==[^"]*=='}}, {ad: 'k5-bag', bitti: {kod: B2('[5-9],1')}}, {ad: 'k5-ayar', bitti: [{panel: 'tetik/block_interact'}, {panel: 'blok+'}, {kod: ETK + '"tur":"event"'}]},
        {ad: 'k5-ac', bitti: [{panel: 'blok+'}, {kod: ETK + '"tur":"event"'}]}, {ad: 'k5-blok', bitti: {kod: ETK + '"tur":"event"'}}, {ad: 'k5-sec', bitti: {kod: ETK + '"tur":"event"[^}]*"ad":"odul"'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k-tikla', bitti: TIKLA},
      ],
      durum: [
        {neden: 'Olay bloğu yok', kod: ETK + '"tur":"event"', ad: 's5-secilmedi', iyi: true}, {neden: 'Olay bloğu yok', kod: ETK + '"tur":', ad: 's5-blok'}, {neden: 'Olay bloğu yok', kod: '"tur":"event"', ad: 's5-satir'}, {neden: 'Olay bloğu yok', kod: '"ana":[5-9]', ad: 's5-fis', iyi: true}, {neden: 'Olay bloğu yok', ad: 's5-yok'},
        {neden: 'Yere sağ tıklayınca', yok: '"no":[5-9]', ad: 's5-heryer', iyi: true}, {neden: 'Yere sağ tıklayınca', kod: '"ana":1\\b', ad: 's5-giris', iyi: true}, {neden: 'Yere sağ tıklayınca', kod: '"no":[5-9],"tur":"kosul"' + IC + '"kip":"kosul"', ad: 's5-kip', iyi: true}, {neden: 'Yere sağ tıklayınca', ad: 's5-genis'},
        {neden: 'Üç tıklamada', kod: BAG + '\\[[5-9],[24]\\]', ad: 's5-atladi'}, {neden: 'Sandığa sağ tıklayınca', yok: BAG + '\\[[5-9],\\d', ad: 's5-bag', iyi: true}, {neden: 'Sandığa sağ tıklayınca', kod: '"ifade":"[^"]*[^=!<>"]=[^=]', ad: 's5-esit'}, {neden: 'Sandığa sağ tıklayınca|Üç tıklamada|İkinci tıklamada', ad: 's5-yer'},
        {neden: 'düğmesine bas', ad: 'k-tikla', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], goster: 's6-goster', baska: false,
      kilavuz: [
        {ad: 'k6-iptal', bitti: {kod: '"tur":"iptal"'}}, {ad: 'k6-iptalbag', bitti: {kod: NO('iptal') + B2('5,\\1')}}, {ad: 'k6-sok', bitti: {yok: B2('4,2')}}, {ad: 'k6-zaman', bitti: {kod: '"tur":"zaman"'}}, {ad: 'k6-tik', bitti: {kod: '"tik":20\\b'}}, {ad: 'k6-zamanbag', bitti: {kod: NO('zaman') + B2('4,\\1')}}, {ad: 'k6-altin', bitti: {kod: NO('zaman') + B2('\\1,2')}},
        {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k-tikla', bitti: TIKLA},
      ],
      durum: [
        {neden: 'penceresi açıldı', yok: '"tur":"iptal"', kod: '"tur":"zaman"', ad: 's6-iptalsiz', iyi: true}, {neden: 'penceresi açıldı', yok: '"tur":"iptal"', ad: 's6-pencere'}, {neden: 'penceresi açıldı', kod: '(?:' + NO('zaman') + '"no":(\\d+),"tur":"iptal".*' + B2('\\1,\\2') + '|' + NO('iptal') + '"no":(\\d+),"tur":"zaman".*' + B2('\\4,\\3') + ')', ad: 's6-gec'}, {neden: 'penceresi açıldı', ad: 's6-iptalbag', iyi: true},
        {neden: 'gelmişti bile', yok: '"tur":"zaman"', ad: 's6-hemen', iyi: true}, {neden: 'gelmişti bile', kod: B2('4,2'), ad: 's6-ikiyol'}, {neden: 'gelmişti bile', ad: 's6-tik'}, {neden: 'üç kez basınca (?!0 )', ad: 's6-sira'}, {neden: '25 tik sonra 0', yok: '"tur":"zaman"', ad: 'k6-zaman', iyi: true}, {neden: '25 tik sonra 0', kod: NO('zaman') + B2('\\1,2'), yok: NO('zaman') + B2('4,\\1'), ad: 's6-zamanbag', iyi: true},
        {neden: '25 tik sonra 0', kod: NO('zaman') + B2('\\1,2'), ad: 's6-tik'}, {neden: '25 tik sonra', ad: 's6-altin', iyi: true}, {neden: 'düğmesine bas', ad: 'k-tikla', iyi: true},
      ],
    },
    7: {
      dogru: ['s7-dogru'], goster: 's7-goster', baska: false,
      kilavuz: [
        {ad: 'k7-kaldir', bitti: {yok: '"komut":"/?give'}}, {ad: 'k7-tetik', bitti: {kod: '"tur":"tetik".*"tur":"tetik"'}}, {ad: 'k7-blok', bitti: {kod: '"tur":"script"'}}, {ad: 'k7-sec', bitti: {kod: '"tur":"script"[^}]*"ad":"odul_ver"'}}, {ad: 'k7-bag', bitti: {kod: B2('6,[2-9]')}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k-tikla', bitti: TIKLA},
      ],
      durum: [
        {neden: 'Eski Komut düğümü', ad: 's7-ikisi'}, {neden: 'hâlâ Komut düğümü veriyor', kod: '"tur":"tetik".*"tur":"tetik"', ad: 's7-eskisi', iyi: true}, {neden: 'hâlâ Komut düğümü veriyor', ad: 's7-degismedi'}, {neden: 'En kötü şansla 0', yok: '"tur":"tetik".*"tur":"tetik"', ad: 's7-bosluk', iyi: true}, {neden: 'En kötü şansla 0', kod: '"tetik":\\[\\]', ad: 's7-bos', iyi: true},
        {neden: 'En kötü şansla 0', kod: '"tur":"script"[^}]*"ad":""', ad: 's7-secilmedi', iyi: true}, {neden: 'En kötü şansla 0', yok: '"tur":"script"', ad: 's7-tur'}, {neden: 'En kötü şansla 0', ad: 's7-bagsiz', iyi: true}, {neden: 'En kötü|En iyi', ad: 's7-script'}, {neden: 'İkinci tıklamada', ad: 's7-tekrar'}, {neden: 'düğmesine bas', ad: 'k-tikla', iyi: true},
      ],
    },
    8: {soru: ['s8-dugum', 's8-dogru', 's8-fark'], ipucu: ['s8-ipucu']},
    9: {
      dogru: ['s9-dogru'], goster: 's9-goster', baska: false, kod: {sandik: COZUM9},
      kilavuz: [
        {ad: 'k9-iptal', bitti: {kod: 'cancel\\(\\)'}}, {ad: 'k9-sor', bitti: [{kod: 'has\\(' + Q + 'sandik'}, {kod: 'getNumber\\(' + Q + 'sandik'}]}, {ad: 'k9-bos', bitti: {kod: 'send\\(' + Q + '[^"]*Sandık boş'}}, {ad: 'k9-yaz', bitti: {kod: 'set(Number)?\\(' + Q + 'sandik'}}, {ad: 'k9-zaman', bitti: {kod: 'scheduleScript\\(20'}}, {ad: 'k9-ver', bitti: {kod: 'giveItem\\('}},
        {ad: 'k9-fis', bitti: {kod: ETK + '"tur":"script"[^}]*"ad":"sandik"'}}, {ad: 'k9-sok', bitti: {yok: ETK + '"tur":"event"'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k-tikla', bitti: TIKLA},
      ],
      durum: [
        {neden: 'sandik scripti yok', kod: ETK + '"tur":"script"', ad: 's9-secilmedi', iyi: true}, {neden: 'sandik scripti yok', kod: ETK + '"tur":"event"', yok: 'giveItem', ad: 's9-basla', iyi: true}, {neden: 'sandik scripti yok', ad: 's9-fis', iyi: true}, {neden: 'hâlâ listede', ad: 's9-ikisi', iyi: true},
        {neden: 'penceresi açıldı', kod: 'cancel\\(\\)', ad: 's9-cancelyer'}, {neden: 'penceresi açıldı', ad: 's9-cancel', iyi: true}, {neden: 'beklemeden geldi', ad: 's9-bekle'}, {neden: 'En kötü şansla 0', yok: 'giveItem', ad: 's9-vermiyor', iyi: true}, {neden: 'Üç hızlı basışta (16|24)', kod: 'setNumber', ad: 's9-gec'}, {neden: 'Üç hızlı basışta (16|24)', ad: 's9-yazmiyor'},
        {neden: 'En kötü|Üç hızlı', kod: 'giveItem', ad: 's9-sayi'}, {neden: 'Sandık boş\\. yazmadı', ad: 's9-bosyazi', iyi: true}, {neden: 'Sandık olmayan bloğa', ad: 's9-yer'}, {neden: '^Paneli kapat ve sandığa', ad: 's9-tikla', iyi: true},
      ],
    },
    10: {dogru: ['s10-dogru']},
  },
  tepki: {
    // Ortak adımlar
    'k-kapat': {c: ['Panel tarafı tamam. Kapat düğmesine bas, kendisi kaydolur.'], i: IS('@0:kapat', 'kapat')},
    'k-tetikle': {c: ['Olay hazır. Şimdi olayı tetikle düğmesine bas ve köşedeki haritayı izle.'], i: [['@0:olayı', 'fare', 'panel:panelAc'], ...IS('@0:olayı', 'calistir')]},
    'k-tikla': {c: ['Hepsi yerinde. Panel kapalıyken sandığa sağ tıkla düğmesine bas.'], i: IS('@0:sandığa', 'tikla/0,64,4')},
    // 1
    's1-dogru': {c: ['Altın geldi! Kodsuz ilk olayın çalışıyor.'], i: [KUT]},
    'k1-ekle': {c: ['Olaylar bölümünde ekle düğmesine bas. Adı odul olsun, küçük harfle.'], i: [['@0:olaylar', 'fare', 'panel:panelAc'], ...IS('@0:ekle', '+')]},
    'k1-dugum': {c: ['Olay açıldı ama içi boş. Düğüm ekle düğmesine bas, komutu seç.'], i: [['@0:düğüm', 'fare', 'panel:panelAc'], ...IS('@0:düğüm', 'dugum+')]},
    'k1-komut': {c: [['Komut kutusuna şunu yaz: give @s gold_ingot 5', 'Komut kutusuna şunu yaz. Giv, et es, gold ingıt, beş.']], i: [['@0:komut', 'fare', 'panel:dugum/1'], ...IS('@0:kutusuna', 'alan/komut')]},
    'k1-giris': {c: ['Komut hazır. Kutu seçiliyken giriş düğümü yap düğmesine bas.'], i: [['@0:kutu', 'fare', 'panel:dugum/1'], ...IS('@0:giriş', 'giris-yap')]},
    's1-ad': {c: ['Bir olay var ama adı farklı. Adlandır düğmesiyle odul yap.'], i: PF('@0:adlandır', 'adlandir')},
    's1-yok': {c: ['Listede daha olay yok. Paneli açıp ekle düğmesine bas, adını odul koy.'], i: PF('@0:ekle', '+')},
    's1-bos': {c: ['Olayın adı doğru, içinde durak yok. Bir komut düğümü ekle.'], i: PF('@0:komut', 'dugum+')},
    's1-tur': {c: ['Bu kutu eşya vermez. Onu kaldırıp yerine komut düğümü koy.'], i: PF('@0:kaldırıp', 'dugum-sil')},
    's1-giris': {c: ['Durak hazır ama tren kalkmıyor. Kutuyu seç ve giriş düğümü yap.'], i: [...PF('@0:kutuyu', 'dugum/1'), ['@0:giriş', 'fare', 'panel:giris-yap']]},
    's1-komutsuz': {c: [['Olay çalıştı, komut kutusu boş. Kutuyu seçip yaz: give @s gold_ingot 5', 'Olay çalıştı, komut kutusu boş. Kutuyu seçip yaz. Giv, et es, gold ingıt, beş.']], i: PF('@0:kutuyu', 'dugum/1')},
    's1-kime': {c: ['Komut kime vereceğini bilmiyor. Give sözcüğünden sonra @s yaz, olayı başlatan kişi demektir.'], i: PF('@0:give', 'dugum/1')},
    's1-sayi': {c: ['Altın geldi, sayısı farklı. Komutun sonundaki sayıyı beş yap.'], i: PF('@0:sonundaki', 'dugum/1')},
    's1-esya': {c: ['Mappet bu eşyayı tanımadı, komut sessizce durdu. Altın külçesinin adı gold_ingot.'], i: PF('@0:altın', 'dugum/1')},
    's1-komut': {c: ['Bu komut altın vermiyor. Eşya veren komutun adı give, fırında da onu kullandık.'], i: PF('@0:give', 'dugum/1')},
    's1-goster': {gosteri: true, kurulum: K1, ortam: O1, panel: 'events', duzen: 'oyun', c: [
      ['Ekle düğmesi, adı odul, tamam.', null, 0.2], ['Düğüm ekle, komut. Beş altın veren satırı yazıyorum.', null, 0.2], ['Giriş düğümü yapıp tetikliyorum. Beş altın geldi!', null, 0.2],
    ], i: [...BAS('@0', '+'), ['@0:adı', 'panelyaz', 'ad', 'odul'], ...BAS('@0:tamam', 'tamam'), ...BAS('@1', 'dugum+', 'dugumtur/komut'), ['@1:beş', 'panelyaz', 'alan/komut', ALTIN], ...BAS('@2:giriş', 'giris-yap'), ...BAS('@2:tetikliyorum', 'calistir'), ['@2:geldi', 'fare', 'hotbar']]},
    // 2
    's2-dogru': {c: ['Söz, altın, ses. Haritada da aynı sırayla yandılar!'], i: [KUT]},
    'k2-komut': {c: ['Yazıyı da bir komut gösterir. Düğüm ekle, komut.'], i: [['@0:düğüm', 'fare', 'panel:panelAc'], ...IS('@0:düğüm', 'dugum+')]},
    'k2-yazi': {c: [['Yeni kutuya yaz: tellraw @s {"text":"Sandık açılıyor..."}', 'Yeni kutuya tel ro komutunu yaz. Süslü parantezin içinde, önce tırnaklı tekst, iki nokta, sonra tırnaklı yazı.']], i: [['@0:kutuya', 'fare', 'panel:dugum/2'], ...IS('@0:tellraw', 'alan/komut')]},
    'k2-giris': {c: ['Olay bu yazıyla başlayacak. Yazan kutuyu seçip giriş düğümü yap.'], i: [['@0:yazan', 'fare', 'panel:dugum/2'], ...IS('@0:giriş', 'giris-yap')]},
    'k2-altin': {c: ['Yazan kutunun altındaki yuvarlağa bas, sonra altın kutusuna bas. Ok kurulur.'], i: [...IS('@0:yuvarlağa', 'cikis/2'), ['@0:altın', 'fare', 'panel:dugum/1']]},
    'k2-tetik': {c: ['Sıra seste. Düğüm ekle, tetikleyici.'], i: IS('@0:düğüm', 'dugum+')},
    'k2-ses': {c: ['Tetikleyiciyi aç, ekle düğmesine bas, ses olayını seç.'], i: [['@0:tetikleyiciyi', 'fare', 'panel:dugum/3'], ...IS('@0:tetikleyiciyi', 'alan/tetik'), ['@0:ekle', 'fare', 'panel:blok+']]},
    'k2-hangi': {c: [['Ses olayı geldi, hangi ses olduğu boş. Kutudan block.chest.open seç, sandığın açılma sesi.', 'Ses olayı geldi, hangi ses olduğu boş. Kutudan blok, çest, opın seç, sandığın açılma sesi.']], i: [['@0:ses', 'fare', 'panel:dugum/3'], ['@0:hangi', 'fare', 'panel:alan/tetik'], ...IS('@0:kutudan', 'alan/ses')]},
    'k2-sesbag': {c: ['Ses kutusu boşta. Yazan kutunun yuvarlağından ona da bir ok çek.'], i: [...IS('@0:yuvarlağından', 'cikis/2'), ['@0:ona', 'fare', 'panel:dugum/3']]},
    's2-yazisiz': {c: ['Altın geldi, ama kimse bir şey söylemedi. Yazıyı gösterecek ikinci bir komut kutusu ekle.'], i: PF('@0:ikinci', 'dugum+')},
    's2-komut': {c: ['Yeni kutu yazı göstermiyor. Onun komutu tellraw ile başlamalı.'], i: PF('@0:komutu', 'dugum/2')},
    's2-tirnak': {c: [['tellraw yazıyı okuyamadı. Tırnakları say: iki tane text için, iki tane yazı için.', 'Tel ro yazıyı okuyamadı. Tırnakları say. İki tane tekst için, iki tane yazı için.']], i: PF('@0:tırnakları', 'dugum/2')},
    's2-giris': {c: ['Yazı hazır ama tren hâlâ altından kalkıyor. Yazan kutuyu seç, giriş düğümü yap.'], i: [...PF('@0:yazan', 'dugum/2'), ['@0:giriş', 'fare', 'panel:giris-yap']]},
    's2-metin': {c: ['Sohbete bir şey yazıldı, ama görevdeki cümle değil. Kutudaki yazıyı Sandık açılıyor yap.'], i: PF('@0:kutudaki', 'dugum/2')},
    's2-altin': {c: ['Yazı çıktı, altın gelmedi. Altın kutusuna giden ok yok, yazan kutudan ona bağla.'], i: PF('@0:yazan', 'cikis/2')},
    's2-ikialtin': {c: ['Altın kutusu birden çok kez çalıştı. Fazla oku bağı kaldır ile temizle, tek ok kalsın.'], i: PF('@0:bağı', 'bagsiz')},
    's2-ters': {c: ['Altın sözden önce geldi. Yazan kutu en üstte olsun, giriş işaretini ona ver.'], i: [...PF('@0:yazan', 'dugum/2'), ['@0:giriş', 'fare', 'panel:giris-yap']]},
    's2-sessiz': {c: ['Söz ve altın tamam. Kalan iş ses, bir tetikleyici düğümü ekle.'], i: PF('@0:tetikleyici', 'dugum+')},
    's2-bostetik': {c: ['Tetikleyici kutusu duruyor, içi boş. Onu açıp ses olayı ekle.'], i: PF('@0:açıp', 'dugum/3')},
    's2-hangi': {c: [['Ses olayı var ama sesi seçilmedi. Bloğu aç, kutudan block.chest.open seç.', 'Ses olayı var ama sesi seçilmedi. Bloğu aç, kutudan blok, çest, opın seç.']], i: [...PF('@0:ses', 'dugum/3'), ['@0:bloğu', 'fare', 'panel:alan/tetik'], ['@0:kutudan', 'fare', 'panel:alan/ses']]},
    's2-sesbag': {c: ['Ses kutusu hazır ama hiçbir ok ona gitmiyor. Yazan kutunun yuvarlağından ona bağla.'], i: PF('@0:yuvarlağından', 'cikis/2')},
    's2-tetiktur': {c: ['Tetikleyicinin içindeki blok ses çalmıyor. Onu kaldırıp ses olayını ekle.'], i: PF('@0:kaldırıp', 'dugum/3')},
    's2-sesonce': {c: ['Ses altından önce çaldı, çünkü onu önce bağladın. Yazan kutunun bağını kaldır, altından başlayarak yeniden bağla.'], i: [...PF('@0:yazan', 'dugum/2'), ['@0:kaldır', 'fare', 'panel:bagsiz']]},
    's2-goster': {gosteri: true, kurulum: K2, ortam: O1, panel: 'events/odul', duzen: 'oyun', c: [
      ['Bir komut kutusu ekleyip yazıyı giriyorum.', null, 0.2], ['Giriş işareti ona geçiyor. Yuvarlaktan altına bağlıyorum.', null, 0.2], ['Tetikleyici ekliyorum, içine ses olayı, sesi sandık. Onu da yazıya bağlıyorum.', null, 0.2], ['Tetikliyorum. Söz, altın, ses!', null, 0.2],
    ], i: [...BAS('@0', 'dugum+', 'dugumtur/komut'), ['@0:yazıyı', 'panelyaz', 'alan/komut', TEL('Sandık açılıyor...')], ...BAS('@1:giriş', 'giris-yap'), ...BAS('@1:yuvarlaktan', 'cikis/2', 'dugum/1'), ...BAS('@2', 'dugum+', 'dugumtur/tetik'), ...BAS('@2:içine', 'alan/tetik', 'blok+', 'tur/sound'), ['@2:sandık', 'panelsec', 'alan/ses', 'block.chest.open'], ...BAS('@2:onu', 'bitti'), ...BAS('@2:yazıya', 'cikis/2', 'dugum/3'), ...BAS('@3', 'calistir')]},
    // 3
    's3-dogru': {c: ['İlk gelene altın, daha önce açana boş yazısı. Makas doğru çalışıyor!'], i: [KUT]},
    'k3-kosul': {c: ['Bu olayın bir soruya ihtiyacı var. Düğüm ekle, koşul.'], i: [['@0:düğüm', 'fare', 'panel:panelAc'], ...IS('@0:düğüm', 'dugum+')]},
    'k3-giris': {c: ['Tren sorudan kalkacak. Koşul kutusunu giriş düğümü yap.'], i: [['@0:koşul', 'fare', 'panel:dugum/4'], ...IS('@0:giriş', 'giris-yap')]},
    'k3-blok': {c: ['Koşul alanına bas, ekle ve durum bloğunu seç.'], i: [['@0:koşul', 'fare', 'panel:dugum/4'], ...IS('@0:alanına', 'alan/kosul'), ['@0:ekle', 'fare', 'panel:blok+']]},
    'k3-ad': {c: ['Hangi duruma bakacak? Anahtar kutusuna sandik yaz.'], i: [['@0:anahtar', 'fare', 'panel:alan/kosul'], ['@0:anahtar', 'fare', 'panel:blok/0'], ...IS('@0:anahtar', 'alan/id')]},
    'k3-deger': {c: ['Karşılaştırmayı büyük ya da eşit yap, değeri de bir.'], i: [['@0:karşılaştırmayı', 'fare', 'panel:alan/kosul'], ...IS('@0:karşılaştırmayı', 'alan/kiyas'), ['@0:değeri', 'fare', 'panel:alan/deger']]},
    'k3-hedef': {c: ['Hedef hâlâ genel, yani sunucunun defteri. Onu özne yap.'], i: [['@0:hedef', 'fare', 'panel:alan/kosul'], ...IS('@0:özne', 'alan/hedef')]},
    'k3-ikili': {c: ['Bloktan çık. Koşul kutusunda ikiliyi işaretle, turnike makasa dönsün.'], i: [['@0:çık', 'fare', 'panel:bitti'], ['@0:koşul', 'fare', 'panel:dugum/4'], ...IS('@0:ikiliyi', 'alan/ikili')]},
    'k3-bir': {c: ['Koşulun yuvarlağına bas, sonra Sandık boş yazan kutuya. Bu, evet yolu.'], i: [...IS('@0:yuvarlağına', 'cikis/4'), ['@0:kutuya', 'fare', 'panel:dugum/3']]},
    'k3-iki': {c: ['Evet yolu tamam. Aynı yuvarlaktan bu kez altın kutusuna bağla.'], i: [...IS('@0:yuvarlaktan', 'cikis/4'), ['@0:altın', 'fare', 'panel:dugum/2']]},
    's3-kosulsuz': {c: ['Olay hiçbir şey sormuyor, herkese aynısını yapıyor. En üste bir koşul düğümü ekle.'], i: PF('@0:koşul', 'dugum+')},
    's3-giris': {c: ['Koşul duruyor ama tren oradan kalkmıyor. Koşulu seç, giriş düğümü yap.'], i: [...PF('@0:koşulu', 'dugum/4'), ['@0:giriş', 'fare', 'panel:giris-yap']]},
    's3-boskosul': {c: ['Koşulun içi boş. Boş soruya cevap hep evettir. İçine bir durum bloğu ekle.'], i: PF('@0:içine', 'dugum/4')},
    's3-ad': {c: ['Koşul başka bir duruma bakıyor. Anahtarın yerine sandik yaz, küçük harfle.'], i: PF('@0:anahtarın', 'dugum/4')},
    's3-deger': {c: ['Sıfırla karşılaştırınca yeni gelen de evet oluyor. Büyük ya da eşit, değeri bir olsun.'], i: PF('@0:büyük', 'dugum/4')},
    's3-hedef': {c: ['Koşul sunucunun defterine bakıyor, oyuncununkine değil. Hedefini özne yap.'], i: PF('@0:hedefini', 'dugum/4')},
    's3-bagsiz': {c: ['Soru soruluyor, iki yol da boşta. Koşulun yuvarlağından boş yazısına, sonra altına bağla.'], i: PF('@0:yuvarlağından', 'cikis/4')},
    's3-ikili': {c: ['Koşul hâlâ turnike. Hayır diyen hiçbir yere gidemiyor. İkili kutusunu işaretle.'], i: [...PF('@0:ikili', 'dugum/4'), ['@0:ikili', 'fare', 'panel:alan/ikili']]},
    's3-tekbag': {c: ['Yollardan biri bağlı, öbürü boşta. Aynı yuvarlaktan ikinci oku da çek.'], i: PF('@0:yuvarlaktan', 'cikis/4')},
    's3-ters': {c: ['Yollar ters. Sandık ilk gelene boş diyor. Bağı kaldır, önce boş yazısını, sonra altını bağla.'], i: [...PF('@0:bağı', 'dugum/4'), ['@0:kaldır', 'fare', 'panel:bagsiz']]},
    's3-tutmuyor': {c: ['Soru doğru cevabı vermiyor. Durum sandik, büyük ya da eşit bir, hedef özne olmalı.'], i: PF('@0:durum', 'dugum/4')},
    's3-goster': {gosteri: true, kurulum: K3, ortam: O1, panel: 'events/odul', duzen: 'oyun', c: [
      ['Koşul ekleyip giriş yapıyorum.', null, 0.2], ['Durum bloğu. Adı sandik, en az bir, hedefi özne. İkiliyi de işaretliyorum.', null, 0.2], ['Birinci ok boş yazısına, ikinci ok altına. Tetikliyorum, altın geldi!', null, 0.2],
    ], i: [...BAS('@0', 'dugum+', 'dugumtur/kosul', 'giris-yap'), ...BAS('@1', 'alan/kosul', 'blok+', 'tur/state'), ['@1:adı', 'panelyaz', 'alan/id', 'sandik'], ['@1:en', 'panelsec', 'alan/kiyas', '>='], ['@1:bir', 'panelyaz', 'alan/deger', '1'], ['@1:özne', 'panelsec', 'alan/hedef', 'subject'], ...BAS('@1:ikiliyi', 'bitti', 'alan/ikili'),
      ...BAS('@2:birinci', 'cikis/4', 'dugum/3'), ...BAS('@2:ikinci', 'cikis/4', 'dugum/2'), ...BAS('@2:tetikliyorum', 'calistir')]},
    // 4
    's4-dogru': {c: ['Bir kez verdi, sonra boş dedi. Üstelik her oyuncunun kendi hakkı var!'], i: [KUT]},
    'k4-tetik': {c: ['Altın kutusunu seç, düğüm ekle, tetikleyici.'], i: [['@0:altın', 'fare', 'panel:panelAc'], ['@0:altın', 'fare', 'panel:dugum/2'], ...IS('@0:düğüm', 'dugum+')]},
    'k4-bag': {c: ['Durum altın alınınca yazılacak. Altın kutusunun yuvarlağından yeni kutuya bağla.'], i: [...IS('@0:yuvarlağından', 'cikis/2'), ['@0:yeni', 'fare', 'panel:dugum/4']]},
    'k4-blok': {c: ['Yeni kutunun tetikleyicilerini aç, durum bloğu ekle.'], i: [['@0:yeni', 'fare', 'panel:dugum/4'], ...IS('@0:tetikleyicilerini', 'alan/tetik'), ['@0:durum', 'fare', 'panel:blok+']]},
    'k4-ad': {c: ['Koşulun baktığı adı yaz, sandik.'], i: [['@0:adı', 'fare', 'panel:alan/tetik'], ['@0:adı', 'fare', 'panel:blok/0'], ...IS('@0:adı', 'alan/anahtar')]},
    'k4-deger': {c: ['Değeri bir yap. Koşul en az bir arıyor.'], i: [['@0:değeri', 'fare', 'panel:alan/tetik'], ...IS('@0:değeri', 'alan/deger')]},
    'k4-hedef': {c: ['Hedef genel kalmış. Özne yap, oyuncunun kendi defterine yazılsın.'], i: [['@0:hedef', 'fare', 'panel:alan/tetik'], ...IS('@0:özne', 'alan/hedef')]},
    'k4-iki': {c: ['Her şey bağlı. Olayı iki kez tetikle, ikincide Sandık boş yazmalı.'], i: [['@0:olayı', 'fare', 'panel:panelAc'], ...IS('@0:olayı', 'calistir')]},
    's4-iki': {c: ['Bağlantılar doğru. Olayı toplam iki kez tetikle, ikincide Sandık boş demeli.'], i: [['@0:tetikle', 'fare', 'panel:panelAc'], ['@0:tetikle', 'fare', 'panel:calistir']]},
    's4-unutkan': {c: ['Her basışta altın geliyor, çünkü kimse not almıyor. Altının altına bir tetikleyici düğümü ekle.'], i: PF('@0:tetikleyici', 'dugum+')},
    's4-bos': {c: ['Tetikleyici kutusu var, içi boş. Açıp bir durum bloğu ekle.'], i: PF('@0:açıp', 'dugum/4')},
    's4-bagsiz': {c: ['Durum yazan kutu boşta duruyor. Altın kutusunun yuvarlağından ona bir ok çek.'], i: PF('@0:yuvarlağından', 'cikis/2')},
    's4-dal': {c: ['Bu kutu altın yolunda değil, o yüzden zamanında yazmıyor. Bağını kaldır, altın kutusunun altına bağla.'], i: PF('@0:altın', 'cikis/2')},
    's4-genel': {c: ['Durum sunucunun defterine yazıldı, koşul oyuncununkine bakıyor. Bloğun hedefini özne yap.'], i: [...PF('@0:bloğun', 'dugum/4'), ['@0:hedefini', 'fare', 'panel:alan/tetik']]},
    's4-tur': {c: ['Tetikleyicinin içindeki blok durum yazmıyor. Onu kaldırıp durum bloğunu ekle.'], i: PF('@0:kaldırıp', 'dugum/4')},
    's4-ad': {c: ['Başka bir ada yazıldı. Koşul sandik adına bakıyor, blokta da aynısı olsun.'], i: PF('@0:blokta', 'dugum/4')},
    's4-deger': {c: ['Durum yazıldı ama değeri bir değil. İşlem ayarla, değer bir olsun.'], i: PF('@0:değer#2', 'dugum/4')},
    's4-olmadi': {c: ['Sandık hâlâ unutuyor. Altının altındaki kutu, oyuncunun sandik durumunu bir yapmalı.'], i: PF('@0:altındaki', 'dugum/2')},
    's4-goster': {gosteri: true, kurulum: K4, ortam: O4, panel: 'events/odul', duzen: 'oyun', c: [
      ['Altının altına bir tetikleyici ekleyip bağlıyorum.', null, 0.2], ['Durum bloğu. Adı sandik, değeri bir, hedefi özne.', null, 0.2], ['Tetikliyorum, altın. Bir daha, sandık boş!', null, 0.2],
    ], i: [...BAS('@0', 'dugum/2', 'dugum+', 'dugumtur/tetik', 'cikis/2', 'dugum/4'), ...BAS('@1', 'alan/tetik', 'blok+', 'tur/state'), ['@1:adı', 'panelyaz', 'alan/anahtar', 'sandik'], ['@1:değeri', 'panelyaz', 'alan/deger', '1', 1], ['@1:hedefi', 'panelsec', 'alan/hedef', 'subject'], ...BAS('@1!', 'bitti'), ...BAS('@2', 'calistir'), ['@2:bir', 'sohbetyaz', '/mp event trigger @p odul']]},
    // 5
    's5-dogru': {c: ['Sandığa basan alıyor, yere basan almıyor. Artık komut yazan da yok!'], i: [KUT]},
    'k5-kosul': {c: ['En başa bir turnike gerek. Eski koşulu seç, düğüm ekle, koşul.'], i: [['@0:eski', 'fare', 'panel:panelAc'], ['@0:eski', 'fare', 'panel:kayit/odul'], ['@0:koşulu', 'fare', 'panel:dugum/1'], ...IS('@0:düğüm', 'dugum+')]},
    'k5-giris': {c: ['Yeni koşulu giriş düğümü yap. Tren artık turnikeden kalkıyor.'], i: [['@0:yeni', 'fare', 'panel:dugum/5'], ...IS('@0:giriş', 'giris-yap')]},
    'k5-ifade': {c: ['Koşul alanında ifadeye geç düğmesine bas. Yer adları orada yazılır.'], i: [['@0:koşul', 'fare', 'panel:dugum/5'], ...IS('@0:ifadeye', 'cevir/kosul')]},
    'k5-yer': {c: [['Görevdeki soruyu yaz: x == 0 && z == 4', 'Görevdeki soruyu yaz. İks eşit sıfır, ve, ze eşit dört. Eşittirler çift olsun.']], i: [['@0:soruyu', 'fare', 'panel:dugum/5'], ...IS('@0:soruyu', 'alan/kosul')]},
    'k5-bag': {c: ['Turnikeden eski soruya bir ok çek. Yeni kutunun yuvarlağı, sonra ikili koşul.'], i: [...IS('@0:yuvarlağı', 'cikis/5'), ['@0:ikili', 'fare', 'panel:dugum/1']]},
    'k5-ayar': {c: ['Olay hazır, fişi takılacak. Sunucu ayarlarında, blok, oyuncu etkileşime girdi satırını seç.'], i: [['@0:sunucu', 'fare', 'panel:panelAc'], ...IS('@0:sunucu', 'bolum/settings'), ['@0:blok', 'fare', 'panel:kayit/block_interact']]},
    'k5-ac': {c: ['Bu satırın tetikleyicilerini aç.'], i: IS('@0:tetikleyicilerini', 'tetik/block_interact')},
    'k5-blok': {c: ['Ekle düğmesine bas, olay bloğunu seç.'], i: [['@0:ekle', 'fare', 'panel:tetik/block_interact'], ...IS('@0:ekle', 'blok+'), ['@0:olay', 'fare', 'panel:tur/event']]},
    'k5-sec': {c: ['Blok hazır. Listeden odul olayını seç.'], i: [['@0:listeden', 'fare', 'panel:tetik/block_interact'], ...IS('@0:listeden', 'alan/ad')]},
    's5-secilmedi': {c: ['Olay bloğu takılı ama hangi olay olduğu boş. Listeden odul olayını seç.'], i: PF('@0:listeden', 'tetik/block_interact')},
    's5-blok': {c: ['Bu satırda başka bir blok var. Hazır olayı çağıran bloğun adı da olay, onu ekle.'], i: PF('@0:olay', 'tetik/block_interact')},
    's5-satir': {c: ['Olay bloğu başka bir satıra takılmış. Doğrusu blok, oyuncu etkileşime girdi.'], i: PF('@0:blok', 'bolum/settings')},
    's5-fis': {c: ['Turnike yerinde. Şimdi fişi tak. Sunucu ayarlarında, blok, oyuncu etkileşime girdi satırına olay bloğu ekle.'], i: PF('@0:sunucu', 'bolum/settings')},
    's5-yok': {c: ['Sandığa bastın ama ona bağlı bir şey yok. Sunucu ayarlarında, blok, oyuncu etkileşime girdi satırına bir olay bloğu ekle.'], i: PF('@0:sunucu', 'bolum/settings')},
    's5-heryer': {c: ['Fiş tamam, ama yere basan da altın alıyor. Olayın en başına yer soran bir koşul koy.'], i: [...PF('@0:olayın', 'bolum/events'), ['@0:koşul', 'fare', 'panel:kayit/odul']]},
    's5-giris': {c: ['Turnike hazır ama tren onun arkasından kalkıyor. Yeni koşulu giriş düğümü yap.'], i: PF('@0:yeni', 'dugum/5')},
    's5-kip': {c: ['Turnike herkesi geçiriyor, içinde soru yok. İfadeye geç düğmesine basıp görevdeki yeri yaz.'], i: PF('@0:ifadeye', 'dugum/5')},
    's5-genis': {c: ['Turnike sandıktan başka yerleri de geçiriyor. İki sayı da tutmalı, aralarına iki ve işareti koy.'], i: PF('@0:iki', 'dugum/5')},
    's5-atladi': {c: ['Turnikeden altına kestirme yol açılmış, eski soru atlanıyor. Bağını kaldır, ikili koşula bağla.'], i: PF('@0:bağını', 'dugum/5')},
    's5-bag': {c: ['Turnike açıldı, arkasında hat yok. Yeni koşulun yuvarlağından eski soruya bağla.'], i: PF('@0:yuvarlağından', 'cikis/5')},
    's5-esit': {c: ['Tek eşittir soru sormaz, Mappet bunu okuyamadı. İkisini de çift eşittir yap.'], i: PF('@0:çift', 'dugum/5')},
    's5-yer': {c: ['Sandığa basınca tren turnikede kaldı. Yeri kontrol et, x sıfır, z dört.'], i: PF('@0:yeri', 'dugum/5')},
    's5-goster': {gosteri: true, kurulum: K5, ortam: O5, panel: 'events/odul', duzen: 'oyun', c: [
      ['Yeni bir koşul, giriş o. İfadeye geçip sandığın yerini yazıyorum.', null, 0.2], ['Altına eski soruyu bağlıyorum.', null, 0.2], ['Sunucu ayarlarında blok satırına olay bloğu. Listeden odul.', null, 0.2], ['Kapatıp sandığa basıyorum. Altın geldi! Yere basıyorum, sessiz.', null, 0.2],
    ], i: [...BAS('@0', 'dugum/1', 'dugum+', 'dugumtur/kosul', 'giris-yap'), ...BAS('@0:ifadeye', 'cevir/kosul'), ['@0:yerini', 'panelyaz', 'alan/kosul', YER], ...BAS('@1:eski', 'cikis/5', 'dugum/1'), ...BAS('@2', 'bolum/settings', 'kayit/block_interact', 'tetik/block_interact'), ...BAS('@2:olay', 'blok+', 'tur/event'), ['@2:odul', 'panelsec', 'alan/ad', 'odul'], ...BAS('@2!', 'bitti'),
      ['@3', 'panelkapat'], ...BAS('@3:sandığa', 'tikla/0,64,4'), ['@3:altın', 'fare', 'hotbar'], ...BAS('@3:yere', 'kap/kapat', YERE)]},
    // 6
    's6-dogru': {c: ['Pencere açılmadı, altın bir saniye sonra geldi. Hızlı basan da kandıramıyor!'], i: [KUT]},
    'k6-iptal': {c: ['En üstteki koşulu seç, düğüm ekle, iptal.'], i: [['@0:üstteki', 'fare', 'panel:panelAc'], ['@0:koşulu', 'fare', 'panel:dugum/5'], ...IS('@0:düğüm', 'dugum+')]},
    'k6-iptalbag': {c: ['İptal boşta. En üstteki koşulun yuvarlağından ona bağla.'], i: IS('@0:yuvarlağından', 'cikis/5')},
    'k6-sok': {c: ['Durum kutusunu seç, bağı kaldır düğmesine bas. Altına giden eski ok gitsin.'], i: [['@0:durum', 'fare', 'panel:dugum/4'], ...IS('@0:bağı', 'bagsiz')]},
    'k6-zaman': {c: ['Şimdi bekleme. Düğüm ekle, zamanlayıcı.'], i: [['@0:bekleme', 'fare', 'panel:dugum/4'], ...IS('@0:düğüm', 'dugum+')]},
    'k6-tik': {c: ['Zamanlayıcının kutusuna yirmi yaz, bir saniye eder.'], i: IS('@0:kutusuna', 'alan/tik')},
    'k6-zamanbag': {c: ['Durum kutusunun yuvarlağından zamanlayıcıya bağla.'], i: IS('@0:yuvarlağından', 'cikis/4')},
    'k6-altin': {c: ['Son ok kaldı, zamanlayıcıdan altın kutusuna.'], i: IS('@0:altın', 'dugum/2')},
    's6-iptalsiz': {c: ['Bekleme güzel! Geriye pencere kaldı. İptal düğümü ekleyip en üstteki koşula bağla.'], i: PF('@0:iptal', 'dugum/5')},
    's6-pencere': {c: ['Sandığın penceresi yine açıldı. Onu durduran kutu iptal, en üstteki koşulun altına koy.'], i: PF('@0:iptal', 'dugum/5')},
    's6-gec': {c: ['İptal zamanlayıcının altında, geç kalıyor. Bağını kaldır, en üstteki koşula bağla.'], i: PF('@0:üstteki', 'cikis/5')},
    's6-iptalbag': {c: ['İptal kutusu var, tren ona uğramıyor. En üstteki koşulun yuvarlağından bağla.'], i: PF('@0:yuvarlağından', 'cikis/5')},
    's6-hemen': {c: ['Pencere kapalı kaldı, altın hâlâ anında geliyor. Durumla altının arasına bir zamanlayıcı koy.'], i: PF('@0:durumla', 'dugum/4')},
    's6-ikiyol': {c: ['Altın iki yoldan geliyor, biri beklemiyor. Durum kutusunun bağını kaldır, yalnız zamanlayıcıya bağla.'], i: [...PF('@0:durum', 'dugum/4'), ['@0:kaldır', 'fare', 'panel:bagsiz']]},
    's6-tik': {c: ['Bekleme süresi tutmuyor. Zamanlayıcıyı seçip yirmi yaz.'], i: PF('@0:zamanlayıcıyı', 'dugum/4')},
    's6-sira': {c: ['Hızlı basan birkaç kez aldı, defter geç yazılıyor. Durum kutusu zamanlayıcıdan önce gelsin.'], i: PF('@0:durum', 'dugum/4')},
    's6-zamanbag': {c: ['Zamanlayıcıya giden ok yok, altın da onu bekliyor. Durum kutusundan zamanlayıcıya bağla.'], i: PF('@0:durum', 'cikis/4')},
    's6-altin': {c: ['Bir saniye geçti, altın gelmedi. Zamanlayıcının yuvarlağından altın kutusuna bağla.'], i: PF('@0:altın#2', 'dugum/2')},
    's6-goster': {gosteri: true, kurulum: K6, ortam: O5, panel: 'events/odul', duzen: 'oyun', art: 1.6, c: [
      ['İptal ekleyip en üstteki koşula bağlıyorum.', null, 0.2], ['Durum kutusunun eski bağını kaldırıyorum. Altına zamanlayıcı, yirmi tik.', null, 0.2], ['Durumdan zamanlayıcıya, ondan altına. Kapatıp basıyorum. Bir saniye, ve altın!', null, 0.2],
    ], i: [...BAS('@0', 'dugum/5', 'dugum+', 'dugumtur/iptal', 'cikis/5', 'dugum/6'), ...BAS('@1', 'dugum/4', 'bagsiz'), ...BAS('@1:zamanlayıcı', 'dugum+', 'dugumtur/zaman'), ['@1:yirmi', 'panelyaz', 'alan/tik', '20'], ...BAS('@2', 'cikis/4', 'dugum/7', 'cikis/7', 'dugum/2'), ['@2:kapatıp', 'panelkapat'], ...BAS('@2:basıyorum', 'tikla/0,64,4'), ['@2:altın', 'fare', 'hotbar']]},
    // 7
    's7-dogru': {c: ['Her açan başka sayıda altın buluyor. Akış kutularda, hesap scriptte!'], i: [KUT]},
    'k7-kaldir': {c: ['Altın veren komut kutusunu seç, kaldır düğmesine bas.'], i: [['@0:altın', 'fare', 'panel:panelAc'], ['@0:komut', 'fare', 'panel:dugum/2'], ...IS('@0:kaldır', 'dugum-sil')]},
    'k7-tetik': {c: ['Zamanlayıcıyı seç, düğüm ekle, tetikleyici.'], i: [['@0:zamanlayıcıyı', 'fare', 'panel:dugum/6'], ...IS('@0:düğüm', 'dugum+')]},
    'k7-blok': {c: ['Yeni kutunun tetikleyicilerini aç, script bloğu ekle.'], i: [['@0:yeni', 'fare', 'panel:dugum/8'], ...IS('@0:tetikleyicilerini', 'alan/tetik'), ['@0:script', 'fare', 'panel:blok+']]},
    'k7-sec': {c: ['Listeden odul_ver scriptini seç.'], i: [['@0:listeden', 'fare', 'panel:alan/tetik'], ...IS('@0:listeden', 'alan/ad')]},
    'k7-bag': {c: ['Kutu hazır, hatta bağlı değil. Zamanlayıcının yuvarlağından ona bağla.'], i: [...IS('@0:yuvarlağından', 'cikis/6'), ['@0:ona', 'fare', 'panel:dugum/8']]},
    's7-ikisi': {c: ['Script de verdi, eski komut da. Beş altın veren kutuyu seçip kaldır.'], i: PF('@0:beş', 'dugum/2')},
    's7-eskisi': {c: ['Yeni kutu duruyor, ama altını hâlâ eski komut veriyor. Komut kutusunu kaldır, yenisini zamanlayıcıya bağla.'], i: PF('@0:komut', 'dugum/2')},
    's7-degismedi': {c: ['Yine beş altın geldi. Komut kutusunu kaldırıp yerine bir tetikleyici koy.'], i: PF('@0:komut', 'dugum/2')},
    's7-bosluk': {c: ['Eski komut gitti, yeri boş kaldı. Zamanlayıcının altına bir tetikleyici ekle.'], i: PF('@0:zamanlayıcının', 'dugum/6')},
    's7-bos': {c: ['Tetikleyici kutusunun içi boş. Açıp bir script bloğu ekle.'], i: PF('@0:açıp', 'dugum/8')},
    's7-secilmedi': {c: ['Script bloğu var, hangi script olduğu boş. Listeden odul_ver seç.'], i: PF('@0:listeden', 'dugum/8')},
    's7-tur': {c: ['Bu blok ödülü vermiyor. Onu kaldırıp script bloğu ekle, odul_ver seç.'], i: PF('@0:kaldırıp', 'dugum/8')},
    's7-bagsiz': {c: ['Script kutusu hazır ama tren uğramıyor. Zamanlayıcının yuvarlağından ona bağla.'], i: PF('@0:yuvarlağından', 'cikis/6')},
    's7-tekrar': {c: ['Script her basışta çalışıyor, hatta çok yukarıda. Onu yalnız zamanlayıcının altına bağla.'], i: PF('@0:zamanlayıcının', 'dugum/6')},
    's7-script': {c: ['Altın sayısı üç ile sekiz arasında değil. Odul_ver scriptini değiştirdiysen baştan kur düğmesine bas.'], i: PF('@0:baştan', 'bastan')},
    's7-goster': {gosteri: true, kurulum: K7, ortam: O5, panel: 'events/odul', duzen: 'oyun', art: 1.6, c: [
      ['Beş altın veren kutuyu kaldırıyorum.', null, 0.2], ['Yerine bir tetikleyici. İçinde script bloğu, listeden odul_ver.', null, 0.2], ['Zamanlayıcıya bağlayıp kapatıyorum. Basıyorum, bakalım kaç altın çıkacak!', null, 0.2],
    ], i: [...BAS('@0', 'dugum/2', 'dugum-sil'), ...BAS('@1', 'dugum/6', 'dugum+', 'dugumtur/tetik'), ...BAS('@1:içinde', 'alan/tetik', 'blok+', 'tur/script'), ['@1:listeden', 'panelsec', 'alan/ad', 'odul_ver'], ...BAS('@1!', 'bitti'), ...BAS('@2', 'cikis/6', 'dugum/8'), ['@2:kapatıyorum', 'panelkapat'], ...BAS('@2:basıyorum', 'tikla/0,64,4'), ['@2:altın', 'fare', 'hotbar']]},
    // 8
    's8-dogru': {c: ['Evet. Düğüm, bir bakışta okunan kısa akış içindir. Hesap ve döngü başlayınca script kısa kalır.']},
    's8-dugum': {c: ['Üç dört kutuda kolaydır. On iki eşya ve bir hesap ise otuz kutu eder.']},
    's8-fark': {c: ['Sonuç aynı olabilir, bakımı değil. Bir ay sonra otuz kutuyu mu okumak istersin, yirmi satırı mı?']},
    's8-ipucu': {c: ['Şansı değiştirmek istediğini düşün. Hangisinde tek bir sayıya dokunman yeter?'], i: [['@0:hangisinde', 'fare', 'metin']]},
    // 9
    's9-dogru': {c: ['Yedi kutunun işini bir ekran kod yapıyor. Artık ikisi arasında seçim yapabilirsin!'], i: [KUT]},
    'k9-iptal': {c: [['İlk iş pencere. if satırının altına c.cancel(); yaz.', 'İlk iş pencere. İf satırının altına, ce nokta kensıl satırını yaz.']], i: [['@0:pencere', 'fare', 'panel:panelAc'], ['@0:pencere', 'fare', 'panel:bolum/scripts'], ['@0:if', 'isaret', '3:if (c.getValue']]},
    'k9-sor': {c: [['Oyuncunun state defterini al, içinde sandik var mı diye sor. Emri has.', 'Oyuncunun steyt defterini al, içinde sandık var mı diye sor. Emri hez.']], i: [['@0:oyuncunun', 'fare', 'panel:panelAc'], ['@0:oyuncunun', 'fare', 'panel:bolum/scripts'], ['@0:sor', 'fare', 'editor']]},
    'k9-bos': {c: ['Varsa Sandık boş yazsın ve return ile çıksın.'], i: [['@0:varsa', 'fare', 'panel:panelAc'], ['@0:sandık', 'fare', 'editor']]},
    'k9-yaz': {c: ['Sorudan hemen sonra işareti koy. setNumber ile sandik bir olsun.'], i: [['@0:işareti', 'fare', 'panel:panelAc'], ['@0:setnumber', 'fare', 'editor']]},
    'k9-zaman': {c: ['Sıra beklemede. scheduleScript ile yirmi tik sonrasına bir fonksiyon kur.'], i: [['@0:sıra', 'fare', 'panel:panelAc'], ['@0:schedulescript', 'fare', 'editor']]},
    'k9-ver': {c: ['O fonksiyonun içinde zarı at, altını ver. Zar üçten başlar, üstüne en çok beş gelir.'], i: [['@0:fonksiyonun', 'fare', 'panel:panelAc'], ['@0:zarı', 'fare', 'editor']]},
    'k9-fis': {c: ['Kod tamam. Sunucu ayarlarında, blok, oyuncu etkileşime girdi satırına script bloğu ekle, sandik seç.'], i: [['@0:sunucu', 'fare', 'panel:panelAc'], ...IS('@0:sunucu', 'bolum/settings'), ['@0:blok', 'fare', 'panel:tetik/block_interact']]},
    'k9-sok': {c: ['Şimdi eski fişi çek. Aynı listeden olay bloğunu seç, kaldır.'], i: [['@0:eski', 'fare', 'panel:tetik/block_interact'], ...IS('@0:olay', 'blok/0'), ['@0:kaldır', 'fare', 'panel:kaldir']]},
    's9-basla': {c: ['Sandık hâlâ olayla çalışıyor. Scriptin içini doldur, sonra fişi ona geçir.'], i: PF('@0:scriptin', 'bolum/scripts')},
    's9-fis': {c: ['Kodun hazır görünüyor, ama sandık onu çağırmıyor. Sunucu ayarlarındaki blok satırına script bloğu ekle.'], i: PF('@0:sunucu', 'bolum/settings')},
    's9-secilmedi': {c: ['Script bloğu takılı ama içinde sandik seçili değil. Listeden seç.'], i: PF('@0:listeden', 'tetik/block_interact')},
    's9-ikisi': {c: ['Script de takılı, olay da. İkisi birden çalışır. Listeden olay bloğunu kaldır.'], i: PF('@0:listeden', 'tetik/block_interact')},
    's9-cancelyer': {c: ['Pencereyi kapatan satır var ama tıklama anında çalışmıyor. Onu en üste, if satırının hemen altına al.'], i: PF('@0:onu', 'bolum/scripts')},
    's9-cancel': {c: [['Sandığın penceresi açıldı. if satırının altına c.cancel(); ekle.', 'Sandığın penceresi açıldı. İf satırının altına, ce nokta kensıl satırını ekle.']], i: PF('@0:altına', 'bolum/scripts')},
    's9-bekle': {c: ['Altın beklemeden geldi. Veren satırları scheduleScript içine al, yirmi tik beklesin.'], i: PF('@0:veren', 'bolum/scripts')},
    's9-vermiyor': {c: ['Pencere kapalı, sıra ödülde. Durumu yaz, sonra yirmi tik sonrasına altın veren bir fonksiyon kur.'], i: PF('@0:sıra', 'bolum/scripts')},
    's9-gec': {c: ['Hızlı basan üç ödül aldı, defter geç yazılıyor. setNumber satırını scheduleScript satırının üstüne al.'], i: PF('@0:setnumber', 'bolum/scripts')},
    's9-yazmiyor': {c: ['Hızlı basan üç ödül aldı, kimse not almıyor. Beklemeden önce setNumber ile sandik bir olsun.'], i: PF('@0:setnumber', 'bolum/scripts')},
    's9-sayi': {c: [['Altın geldi ama üç ile sekiz arasında değil. Zar şöyle: 3 + Math.floor(Math.random() * 6)', 'Altın geldi ama üç ile sekiz arasında değil. Zar şöyle. Üç artı, aşağı yuvarlanmış, random çarpı altı.']], i: PF('@0:zar', 'bolum/scripts')},
    's9-bosyazi': {c: ['Ödül tamam! Bir de ikinci basışta Sandık boş yazsın. Defterde sandik varsa yaz ve çık.'], i: PF('@0:defterde', 'bolum/scripts')},
    's9-tikla': {c: ['Scriptin hazır, fişi de takılı! Bir de kendin gör, paneli kapat ve sandığa sağ tıkla.'], i: IS('@0:sandığa', 'tikla/0,64,4')},
    's9-yer': {c: ['Başka bir bloğa basınca da çalıştı. İlk satırdaki yer sorusu yerinde kalsın.'], i: PF('@0:ilk', 'bolum/scripts')},
    's9-goster': {gosteri: true, kurulum: K9, ortam: O5, panel: 'scripts/sandik', duzen: 'esit', art: 1.6, c: [
      ['Yer sorusunun altına iptal. Pencere açılmasın.', null, 0.2], ['Sonra defter. İçinde sandik varsa boş yazıp çıkıyorum.', null, 0.2], ['Yoksa hemen işareti koyuyorum. Bekletip zarı atıyor, altını veriyorum.', null, 0.2],
      ['Ayarlarda olay bloğunu kaldırıp script bloğunu takıyorum.', null, 0.2], ['Sandığa iki kez basıyorum. Boş dedi, altın da geldi!', null, 0.2],
    ], i: [['@0:iptal', 'kod', [...BASI, ...K9A, '}']], ['@0:iptal+4', 'odak', [5]], ['@1:sonra', 'kod', [...BASI, ...K9A, ...K9B, '}']], ['@1:içinde', 'odak', [10, 11, 12, 13, 14]], ['@2:hemen', 'kod', [...BASI, ...K9A, ...K9B, ...K9C, '}']], ['@2:hemen+4', 'odak', [16]], ['@2:bekletip', 'kod', COZ9], ['@2:bekletip+4', 'odak', [18, 19, 20, 21, 22, 23, 24]], ['@3-6', 'odak', null],
      ...BAS('@3', 'bolum/settings', 'kayit/block_interact', 'tetik/block_interact', 'blok/0', 'kaldir'), ...BAS('@3:script', 'blok+', 'tur/script'), ['@3:takıyorum', 'panelsec', 'alan/ad', 'sandik'], ...BAS('@3!', 'bitti'), ['@4', 'panelkapat'], ...BAS('@4:iki', 'tikla/0,64,4', 'tikla/0,64,4'), ['@4:boş', 'fare', 'sohbet'], ['@4:altın', 'fare', 'hotbar']]},
    's10-dogru': {c: ['Kendi dünyanda da bir olay çalışıyor. Harika iş!'], i: [['@0', 'kutla', 'metin']]},
  },
  dene: {
    1: [
      ['k1-ekle', [IPU]], ['s1-yok', [KP, SOH]], ['s1-ad', [BSN, ...b('+'), yaz('ad', 'hediye'), ...b('tamam'), KP]], ['s1-bos', [AC, ...b('adlandir'), yaz('ad', 'odul'), ...b('tamam'), KP]], ['k1-dugum', [AC, IPU]], ['s1-tur', [...b('dugum+', 'dugumtur/zaman'), KP]], ['k1-komut', [AC, ...b('dugum/1', 'dugum-sil', 'dugum+', 'dugumtur/komut'), IPU]],
      ['s1-giris', [KP]], ['s1-komutsuz', [AC, ...b('dugum/1', 'giris-yap'), KP]], ['s1-kime', [AC, ...KOM(1, 'give gold_ingot 5'), KP]], ['s1-sayi', [AC, ...KOM(1, 'give @s gold_ingot 1'), KP]], ['s1-esya', [AC, ...KOM(1, 'give @s altin 5'), KP]], ['s1-komut', [AC, ...KOM(1, 'time set day'), KP]],
      ['k1-giris', [AC, ...b('dugum/1', 'dugum-sil', 'dugum+', 'dugumtur/komut'), yaz('alan/komut', ALTIN), IPU]], ['k-tetikle', [...b('giris-yap'), KP]], ['s1-dogru', [AC, TET]],
    ],
    2: [
      ['k2-komut', [IPU]], ['s2-yazisiz', [TET]], ['k2-yazi', [AC, ...E(1, 'komut'), IPU]], ['s2-komut', [yaz('alan/komut', 'give @s apple 1'), ...b('giris-yap'), KP]], ['s2-tirnak', [AC, ...KOM(2, 'tellraw @s {text:Sandık açılıyor...}'), KP]], ['s2-metin', [AC, ...KOM(2, TEL('Merhaba')), KP]],
      ['s2-giris', [AC, ...KOM(2, TEL('Sandık açılıyor...')), ...b('dugum/1', 'giris-yap'), KP]], ['k2-giris', [AC, IPU]], ['s2-altin', [...b('dugum/2', 'giris-yap'), KP]], ['k2-altin', [AC, IPU]], ['s2-sessiz', [...O(2, 1), KP]],
      ['k2-tetik', [AC, IPU]], ['s2-bostetik', [...E(2, 'tetik'), KP]], ['k2-ses', [AC, IPU]], ['s2-tetiktur', [...BLK(3, 'blok+', 'tur/state'), BIT, ...O(2, 3), KP]], ['k2-hangi', [AC, ...BLK(3, 'blok/0', 'kaldir', 'blok+', 'tur/sound'), IPU]], ['s2-hangi', [BIT, KP]], ['s2-sesbag', [AC, ...b('dugum/2', 'bagsiz'), ...O(2, 1), ...BLK(3, 'blok/0'), sec('alan/ses', 'block.chest.open'), BIT, KP]], ['k2-sesbag', [AC, IPU]],
      ['s2-ikialtin', [...O(2, 3), ...O(3, 1), KP]], ['s2-ters', [AC, ...b('dugum/2', 'bagsiz', 'dugum/3', 'bagsiz', 'dugum/1', 'giris-yap'), ...O(1, 2), ...O(2, 3), KP]], ['s2-sesonce', [AC, ...b('dugum/1', 'bagsiz', 'dugum/2', 'bagsiz', 'giris-yap'), ...O(2, 3), ...O(2, 1), KP]], ['k-tetikle', [BSN, ...E(1, 'komut'), yaz('alan/komut', TEL('Sandık açılıyor...')), ...b('giris-yap'), ...O(2, 1), ...E(2, 'tetik'), ...b('alan/tetik', 'blok+', 'tur/sound'), sec('alan/ses', 'block.chest.open'), BIT, ...O(2, 3), KP]], ['s2-dogru', [AC, TET]],
    ],
    3: [
      ['k3-kosul', [IPU]], ['s3-kosulsuz', [...b('dugum/2', 'giris-yap'), KP]], ['s3-giris', [AC, ...b('dugum+', 'dugumtur/kosul'), KP]], ['k3-giris', [AC, IPU]], ['s3-boskosul', [...b('dugum/4', 'giris-yap'), KP]], ['k3-blok', [AC, IPU]], ['k3-ad', [...KSL(4, 'blok+', 'tur/state'), IPU]], ['s3-ad', [yaz('alan/id', 'sandık'), BIT, KP]],
      ['k3-deger', [AC, ...KSL(4, 'blok/0'), yaz('alan/id', 'sandik'), IPU]], ['s3-deger', [sec('alan/kiyas', '>='), BIT, KP]], ['s3-hedef', [AC, ...KSL(4, 'blok/0'), yaz('alan/deger', '1'), BIT, KP]], ['k3-hedef', [AC, ...KSL(4, 'blok/0'), IPU]], ['s3-bagsiz', [sec('alan/hedef', 'subject'), BIT, KP]], ['k3-ikili', [AC, IPU]],
      ['s3-ikili', [...O(4, 3), ...O(4, 2), KP]], ['s3-ters', [AC, ...b('dugum/4', 'alan/ikili', 'bagsiz'), ...O(4, 2), ...O(4, 3), KP]], ['k3-bir', [AC, ...b('dugum/4', 'bagsiz'), IPU]], ['k3-iki', [...O(4, 3), IPU]], ['s3-tekbag', [KP]],
      ['s3-tutmuyor', [AC, ...O(4, 2), ...KSL(4, 'blok/0'), yaz('alan/deger', '2'), BIT, KP]], ['k-tetikle', [AC, ...KSL(4, 'blok/0'), yaz('alan/deger', '1'), BIT, KP]], ['s3-dogru', [AC, TET]],
    ],
    4: [
      ['k4-tetik', [IPU]], ['s4-unutkan', [TET]], ['k4-bag', [AC, ...E(2, 'tetik'), IPU]], ['s4-bos', [KP]], ['s4-bagsiz', [AC, ...BLK(4, 'blok+', 'tur/state'), yaz('alan/anahtar', 'sandik'), yaz('alan/deger', '1'), sec('alan/hedef', 'subject'), BIT, KP]], ['s4-dal', [AC, ...O(3, 4), KP]],
      ['k4-blok', [AC, ...b('dugum/3', 'bagsiz'), ...O(2, 4), ...BLK(4, 'blok/0', 'kaldir'), IPU]], ['s4-tur', [...b('blok+', 'tur/sound'), BIT, KP]], ['k4-ad', [AC, ...BLK(4, 'blok/0', 'kaldir', 'blok+', 'tur/state'), IPU]], ['s4-ad', [yaz('alan/anahtar', 'para'), yaz('alan/deger', '1'), sec('alan/hedef', 'subject'), BIT, KP]],
      ['k4-deger', [AC, ...BLK(4, 'blok/0'), yaz('alan/anahtar', 'sandik'), yaz('alan/deger', '0'), IPU]], ['s4-deger', [BIT, KP]], ['k4-hedef', [AC, ...BLK(4, 'blok/0'), yaz('alan/deger', '1'), sec('alan/hedef', 'global'), IPU]], ['s4-genel', [BIT, KP]], ['k4-iki', [AC, ...BLK(4, 'blok/0'), sec('alan/hedef', 'subject'), BIT, IPU]],
      ['s4-olmadi', [...b('dugum/4', 'dugum-sil'), ...E(2, 'komut'), yaz('alan/komut', 'mp state set @s para 1'), ...O(2, 4), KP]], ['s4-iki', [AC, ...KOM(4, 'mp state set @s sandik 1'), KP]], ['s4-dogru', [AC, TET, AC, TET]],
    ],
    5: [
      ['k5-kosul', [IPU]], ['s5-yok', [KP, TKL]], ['k5-giris', [BSN, ...E(1, 'kosul'), IPU]], ['k5-ifade', [...b('giris-yap'), IPU]], ['k5-yer', [...b('cevir/kosul'), IPU]], ['k5-bag', [yaz('alan/kosul', YER), IPU]], ['k5-ayar', [...O(5, 1), IPU]], ['s5-fis', [KP]], ['k5-ac', [AC, ...b('bolum/settings', 'kayit/block_interact'), IPU]],
      ['s5-satir', [...b('kayit/block_break', 'tetik/block_break', 'blok+', 'tur/event'), sec('alan/ad', 'odul'), BIT, KP]], ['k5-blok', [BSN, ...E(1, 'kosul'), ...b('giris-yap', 'cevir/kosul'), yaz('alan/kosul', YER), ...O(5, 1), ...SAT, IPU]], ['s5-blok', [...b('blok+', 'tur/command'), BIT, KP]],
      ['s5-secilmedi', [AC, ...b('tetik/block_interact', 'blok/0', 'kaldir', 'blok+', 'tur/event'), BIT, KP]], ['k5-sec', [AC, ...b('tetik/block_interact', 'blok/0'), IPU]], ['s5-heryer', [BSN, ...SAT, ...b('blok+', 'tur/event'), sec('alan/ad', 'odul'), BIT, KP]],
      ['s5-giris', [AC, ...ODL, ...E(1, 'kosul'), ...b('cevir/kosul'), yaz('alan/kosul', YER), ...O(5, 1), KP]], ['s5-kip', [AC, ...b('dugum/5', 'giris-yap', 'cevir/kosul'), KP]], ['s5-genis', [AC, ...b('dugum/5', 'cevir/kosul'), yaz('alan/kosul', 'x == 0 || z == 4'), KP]], ['s5-esit', [AC, ...b('dugum/5'), yaz('alan/kosul', 'x = 0 && z = 4'), KP]],
      ['s5-yer', [AC, ...b('dugum/5'), yaz('alan/kosul', 'x == 4 && z == 0'), KP]], ['s5-bag', [AC, ...b('dugum/5'), yaz('alan/kosul', YER), ...b('bagsiz'), KP]], ['s5-atladi', [AC, ...O(5, 4), KP]], ['k-kapat', [AC, ...b('dugum/5', 'bagsiz'), ...O(5, 1), IPU]], ['k-tikla', [KP]], ['s5-dogru', [TKL]],
    ],
    6: [
      ['k6-iptal', [IPU]], ['s6-pencere', [KP, TKL]], ['k6-iptalbag', [BSN, ...E(5, 'iptal'), IPU]], ['s6-iptalbag', [KP]], ['s6-hemen', [AC, ...O(5, 6), KP]], ['k6-sok', [AC, IPU]], ['k6-zaman', [...b('dugum/4', 'bagsiz'), IPU]], ['k6-tik', [...E(4, 'zaman'), IPU]], ['s6-altin', [yaz('alan/tik', '20'), ...O(4, 7), KP]],
      ['k6-zamanbag', [AC, ...b('dugum/4', 'bagsiz'), IPU]], ['s6-zamanbag', [...O(7, 2), KP]], ['s6-ikiyol', [AC, ...O(4, 7), ...O(4, 2), KP]], ['s6-tik', [AC, ...b('dugum/4', 'bagsiz'), ...O(4, 7), ...b('dugum/7'), yaz('alan/tik', '5'), KP]],
      ['s6-sira', [AC, ...b('dugum/7'), yaz('alan/tik', '20'), ...b('bagsiz', 'dugum/4', 'bagsiz', 'dugum/1', 'bagsiz'), ...O(1, 3), ...O(1, 7), ...O(7, 4), ...O(4, 2), KP]], ['s6-gec', [AC, ...b('dugum/1', 'bagsiz', 'dugum/7', 'bagsiz', 'dugum/4', 'bagsiz', 'dugum/5', 'bagsiz'), ...O(1, 3), ...O(1, 4), ...O(4, 7), ...O(7, 2), ...O(5, 1), ...O(7, 6), KP]],
      ['s6-iptalsiz', [AC, ...b('dugum/6', 'dugum-sil'), KP]], ['k6-altin', [AC, ...E(5, 'iptal'), ...O(5, 8), ...b('dugum/7', 'bagsiz'), IPU]], ['k-tikla', [...O(7, 2), KP]], ['k-kapat', [AC, IPU]], ['s6-dogru', [KP, TKL]],
    ],
    7: [
      ['k7-kaldir', [IPU]], ['s7-degismedi', [KP, TKL]], ['s7-ikisi', [BSN, ...E(2, 'tetik'), ...b('alan/tetik', 'blok+', 'tur/script'), sec('alan/ad', 'odul_ver'), BIT, ...O(2, 8), KP]], ['s7-eskisi', [AC, ...b('dugum/2', 'bagsiz'), KP]], ['k7-tetik', [BSN, ...b('dugum/2', 'dugum-sil'), IPU]], ['s7-bosluk', [KP]], ['k7-blok', [AC, ...E(6, 'tetik'), IPU]], ['s7-bos', [KP]],
      ['s7-secilmedi', [AC, ...BLK(8, 'blok+', 'tur/script'), BIT, KP]], ['k7-sec', [AC, ...BLK(8, 'blok/0'), IPU]], ['k7-bag', [sec('alan/ad', 'odul_ver'), BIT, IPU]], ['s7-bagsiz', [KP]], ['s7-tur', [AC, ...BLK(8, 'blok/0', 'kaldir', 'blok+', 'tur/sound'), BIT, ...O(6, 8), KP]],
      ['s7-tekrar', [BSN, ...b('dugum/2', 'dugum-sil'), ...E(5, 'tetik'), ...b('alan/tetik', 'blok+', 'tur/script'), sec('alan/ad', 'odul_ver'), BIT, ...O(5, 8), KP]], ['s7-script', [AC, ...b('dugum/5', 'bagsiz'), ...O(5, 1), ...O(5, 7), ...O(6, 8), ...b('bolum/scripts', 'kayit/odul_ver'), ['kod', ODUL_VER.replace('3 + ', '4 + ').split('\n')], KP]],
      ['k-tikla', [AC, ['kod', ODUL_VER.split('\n')], KP]], ['k-kapat', [AC, IPU]], ['s7-dogru', [KP, TKL]],
    ],
    8: [['s8-ipucu', [IPU]], ['s8-dugum', 0], ['s8-fark', 2], ['s8-dogru', 1]],
    9: [
      ['k9-iptal', [IPU]], ['s9-basla', [KP, TKL]], ['k9-sor', [BSN, KD(K9A), IPU]], ['k9-bos', [KD(K9A, ['', '    var s = c.getSubject().getStates();', '', '    if (s.has("sandik")) return;']), IPU]], ['k9-yaz', [KD(K9A, K9B), IPU]], ['k9-zaman', [KD(K9A, K9B, K9C), IPU]], ['k9-ver', [KD(K9A, K9B, K9C, ['    c.scheduleScript(20, function (c) { });']), IPU]],
      ['k9-fis', [KD(K9A, K9B, K9C, K9D), IPU]], ['s9-fis', [KP]], ['s9-secilmedi', [AC, ...SAT, ...b('blok+', 'tur/script'), BIT, KP]], ['s9-ikisi', [AC, ...b('tetik/block_interact', 'blok/1'), sec('alan/ad', 'sandik'), BIT, KP]], ['k9-sok', [AC, IPU]],
      ['s9-cancel', [...b('bolum/scripts', 'kayit/sandik'), KD(K9B, K9C, K9D), ...SAT, ...b('blok/0', 'kaldir'), BIT, KP]], ['s9-cancelyer', [AC, ...SCP, KD(K9B, K9C, K9D.slice(0, 3), K9A, K9D.slice(3)), KP]], ['s9-bekle', [AC, ...SCP, KD(K9A, K9B, K9C, [...K9D.slice(3, 4), K9D[5]]), KP]], ['s9-vermiyor', [AC, ...SCP, KD(K9A, K9B, K9C), KP]],
      ['s9-gec', [AC, ...SCP, KD(K9A, K9B, K9D.slice(0, 3), K9C, K9D.slice(3)), KP]], ['s9-yazmiyor', [AC, ...SCP, KD(K9A, K9B, K9D), KP]], ['s9-sayi', [AC, ...SCP, KD(K9A, K9B, K9C, K9D.map((x) => x.replace('3 + ', '1 + '))), KP]], ['s9-bosyazi', [AC, ...SCP, KD(K9A, K9B.map((x) => (/p\.send/.test(x) ? '' : x)), K9C, K9D), KP]],
      ['s9-yer', [AC, ...SCP, ['kod', ['function main(c)', '{', ...K9A, ...K9B, ...K9C, ...K9D, '}']], KP]], ['k-kapat', [AC, ...SCP, KD(K9A, K9B, K9C, K9D), IPU]], ['s9-tikla', [KP]], ['s9-dogru', [TKL]],
    ],
  },
}));
