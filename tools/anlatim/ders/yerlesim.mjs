// 97. ders: yerleşim. Sütun, satır, ızgara, kaydırılan kutu, üç parçalı pencere, soldan seç sağda oku. Gösterilerin örnekleri: ışınlanma menüsü, müzik çubuğu, kahvaltı tepsisi, köy günlüğü, zar. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\bminecraft\b/g, 'maynkraft'], [/Mappet['’]?te/g, 'Mapette'], [/\bKömür['’]ü/g, 'Kömürü'], [/\bhandler\b/g, 'hendlır']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t).replace(/  +/g, ' ').replace(/ ([.,!?])/g, '$1'); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f));
const AC = ['var p = c.getSubject();', 'var ui = mappet.createUI(c, "handler").background();'], GONDER = 'p.openUI(ui);', BOS_H = F('handler(c)'), KAPAT_H = F('handler(c)', 'var p = c.getSubject();', '', ...BL('if (p.getUIContext().getLast() === "kapat")', 'p.closeUI();'));
/** main: pencereyi açan satırlar, ortası, gönderen satır */
const M = (...ic) => F('main(c)', ...AC, ...ic, '', GONDER), KOD = (ust, main, alt = BOS_H) => ALT(...(ust ? [ust] : []), main, ...(alt ? [alt] : []));
// 1: sütun
const URUN1 = [['Kömür', 'komur'], ['Ekmek', 'ekmek'], ['Elma', 'elma'], ['Kılıç', 'kilic'], ['Yay', 'yay']], SUTUN = 'var liste = ui.column(4);', YER1 = 'liste.getCurrent().rxy(0.5, 0.2).w(140).anchor(0.5, 0);', D1S = (n = 'liste', son = '.h(18)') => URUN1.map(([ad, id]) => `${n}.button("${ad}").id("${id}")${son};`);
const ELLE1 = (l, ilk = 40) => l.map(([ad, id], i) => `ui.button("${ad}").id("${id}").xy(20, ${ilk + i * 22}).wh(140, 18);`), K1 = (...g) => KOD(null, M(...g)), B1 = K1('', ...ELLE1(URUN1.slice(1))), S1 = (yer = YER1, dugme = D1S(), ac = SUTUN) => K1(ac, '', yer, '', ...dugme), C1 = S1();
// 3: satır
const SATIR = 'var alt = ui.row(4);', YER3 = 'alt.getCurrent().rx(0.5).ry(1, -28).rw(1, -16).h(20).anchor(0.5, 0);', YAZI3 = 'alt.label("Bakiye: 120 altın").labelAnchor(0, 0.5);', AL3 = 'alt.button("Al").id("al").w(50);', KAPAT3 = 'alt.button("Kapat").id("kapat").w(50);';
const K3 = (...g) => KOD(null, M(...g), KAPAT_H), B3 = K3(SATIR, ''), S3 = (yer = YER3, ic = [YAZI3, AL3, KAPAT3]) => K3(SATIR, '', yer, '', ...ic), C3 = S3();
// 4: ızgara
const T4 = ['var ESYALAR = ["bread", "apple", "carrot", "cookie", "cake", "coal", "iron_ingot", "gold_ingot", "diamond", "emerald",', '    "iron_sword", "iron_pickaxe", "bow", "arrow", "shield", "book", "paper", "compass", "clock", "feather"];'];
const T5 = [T4[0], T4[1].replace('];', ','), '    "bone", "bucket", "map", "melon", "leather", "shears", "redstone", "slime_ball", "potion", "writable_book",', '    "torch", "chest", "hopper", "lever", "anvil", "sign", "iron_helmet", "iron_boots", "gold_nugget", "ender_pearl"];'];
const IZGARA = 'var vitrin = ui.grid(4);', YER4 = 'vitrin.getCurrent().items(5).rxy(0.5, 0.15).w(196).anchor(0.5, 0);', GEZ4 = 'for (var i = 0; i < ESYALAR.length; i++)', ESYA4 = 'vitrin.item(mappet.createItem("minecraft:" + ESYALAR[i])).enabled(false);';
const S4 = (esya = ESYA4, yer = YER4, gez = GEZ4) => KOD(T4, M(IZGARA, '', yer, '', ...BL(gez, esya))), B4 = KOD(T4, M('')), C4 = S4();
// 5: kaydırılan kutu
const KUTU5 = 'var kutu = ui.column(0);', YERK = 'kutu.getCurrent().rxy(0.5, 0.15).wh(200, 130).anchor(0.5, 0).scroll();', IC5 = 'var vitrin = kutu.grid(4);', BES = 'vitrin.getCurrent().items(5);', ESYA5 = ESYA4.replace('(false)', '(false).h(36)'), DON5 = (e = ESYA5) => BL(GEZ4, e);
const K5 = (...g) => KOD(T5, M(...g)), B5 = K5(IZGARA, '', YER4, '', ...DON5(ESYA4)), S5 = (yer = YERK, esya = ESYA5, ic = IC5, bes = BES) => K5(KUTU5, '', yer, '', ic, '', bes, '', ...DON5(esya)), C5 = S5();
// 6: üç parçalı pencere
const T6 = ['var URUNLER = [', '    { id: "ekmek", ad: "Ekmek" }, { id: "elma", ad: "Elma" }, { id: "havuc", ad: "Havuç" },', '    { id: "komur", ad: "Kömür" }, { id: "demir", ad: "Demir" }, { id: "elmas", ad: "Elmas" },', '    { id: "kilic", ad: "Kılıç" }, { id: "kazma", ad: "Kazma" }, { id: "yay", ad: "Yay" },', '    { id: "ok", ad: "Ok" }, { id: "pusula", ad: "Pusula" }, { id: "harita", ad: "Harita" }', '];'];
const CERCEVE = 'var cerceve = ui.layout();', YERC = (g = '0.6') => `cerceve.getCurrent().rxy(0.5, 0.5).rwh(${g}, 0.9).anchor(0.5, 0.5);`, BASLIK = 'cerceve.label("§lPazar").rw(1).h(20).labelAnchor(0.5, 0.5);', LISTE = 'var liste = cerceve.column(2);', GEZU = 'for (var i = 0; i < URUNLER.length; i++)', UDUGME = 'liste.button(URUNLER[i].ad).id(URUNLER[i].id).h(18);';
const YERL = 'liste.getCurrent().y(24).rw(1).rh(1, -48).scroll();', L6 = (yer = YERL, dugme = UDUGME, ac = LISTE) => [ac, '', yer, '', ...BL(GEZU, dugme)], SATIR6 = 'var alt = cerceve.row(4);', YERA = 'alt.getCurrent().ry(1, -20).rw(1).h(20);', A6 = (yer = YERA, ic = [YAZI3, KAPAT3], ac = SATIR6) => [ac, '', yer, ...ic];
const K6 = (...g) => KOD(T6, M(CERCEVE, '', YERC(), BASLIK, ...g), KAPAT_H), B6 = K6('', '').filter((x, i, l) => !(x === '' && l[i + 1] === '' && l[i + 2] === '')), S6 = (l = L6(), a = A6()) => K6('', ...l, ...(a.length ? ['', ...a] : [])), C6 = S6();
// 7: solda liste, sağda ayrıntı
const FY = {ekmek: 4, elma: 6, havuc: 3, komur: 8, demir: 20, elmas: 90, kilic: 60, kazma: 55, yay: 45, ok: 2, pusula: 30, harita: 25}, T7 = T6.map((s) => s.replace(/id: "(\w+)", ad: "([^"]+)"/g, (_, id, ad) => `id: "${id}", ad: "${ad}", fiyat: ${FY[id]}`));
const LYER7 = (g = '0.45') => `liste.getCurrent().y(24).rw(${g}).rh(1, -24).scroll();`, L7 = (g) => ['', LISTE, '', LYER7(g), '', ...BL(GEZU, UDUGME)], SAG7 = 'var bilgi = cerceve.column(6);', YER7 = 'bilgi.getCurrent().rx(0.5).y(24).rw(0.5);', AD7 = 'bilgi.label("Bir ürün seç").id("ad").h(12);', FIYAT7 = 'bilgi.label("").id("fiyat").h(12);', R7 = (yer = YER7, ...l) => ['', SAG7, '', yer, ...(l.length ? l : [AD7, FIYAT7])];
const H7 = (...ic) => F('handler(c)', 'var p = c.getSubject();', 'var ctx = p.getUIContext();', '', ...BL('if (ctx.isClosed())', 'return;'), ...ic), AYNI7 = 'if (URUNLER[i].id === ctx.getLast())', ADYAZ = 'ctx.get("ad").label("§l" + URUNLER[i].ad);', FIYATYAZ = 'ctx.get("fiyat").label("Fiyat: " + URUNLER[i].fiyat + " altın");', D7S = (sart = AYNI7, ...ic) => ['', ...BL(GEZU, ...BL(sart, ...(ic.length ? ic : [ADYAZ, FIYATYAZ])))];
const K7 = (g, h) => KOD(T7, M(CERCEVE, '', YERC('0.8'), BASLIK, ...g), H7(...h)), B7 = K7(L7('1'), ['']), S7 = (h = D7S(), sag = R7(), g) => K7([...L7(g), ...sag], h), C7 = S7();
export const KONTROL = {1: [B1, C1], 3: [B3, C3], 4: [B4, C4], 5: [B5, C5], 6: [B6, C6], 7: [B7, C7]};
// ---- Gösterilerin örnekleri ----
const Y1 = [['Köy', 'koy'], ['Maden', 'maden'], ['İskele', 'iskele']], KALE = 'ui.button("Kale").id("kale").xy(20, 40).wh(120, 18);', D1 = KOD(null, M('', ...Y1.map(([ad, id], i) => `ui.button("${ad}").id("${id}").xy(20, ${40 + i * 22}).wh(120, 18);`)), null);
const DYER = 'liste.getCurrent().rxy(0.5, 0.2).w(120).anchor(0.5, 0);', YB = (o = {}) => [['Kale', 'kale'], ...Y1].map(([ad, id]) => `${o[id]?.[0] ?? 'liste'}.button("${ad}").id("${id}")${o[id]?.[1] ?? '.h(18)'};`), D1R = (o, h = null, son) => KOD(null, M(SUTUN, '', DYER, '', ...YB(o).sort((x, y) => (son ? x.includes(son) - y.includes(son) : 0))), h);
const DOKUN = D1R({maden: ['ui']}), D2 = D1R({koy: ['liste', '']}, F('handler(c)', 'var p = c.getSubject();', '', ...BL('if (p.getUIContext().getLast() === "koy")', 'p.closeUI();', 'p.send("§aKöye gidiyorsun!");')), '"koy"');
const D3 = KOD(null, M('var bar = ui.row(4);', '', 'bar.getCurrent().rx(0.5).ry(1).rw(1).h(20).anchor(0.5, 0);', '', 'bar.label("Çalan: Köy şarkısı").labelAnchor(0, 0.5);', 'bar.button("Dur").id("dur").w(40);', 'bar.button("Geç").id("gec").w(40);'), null);
const SOFRA = ['var SOFRA = ["bread", "apple", "carrot", "cookie", "cake", "melon", "sugar", "cooked_beef", "golden_apple"];'], LOKMA = (x) => `tepsi.item(mappet.createItem("minecraft:" + SOFRA[${x}])).id("goz" + i)`;
const D4 = KOD(SOFRA, M('var tepsi = ui.grid(4);', '', 'tepsi.getCurrent().rxy(0.5, 0.15).w(90).anchor(0.5, 0);', '', ...BL('for (var i = 0; i < SOFRA.length; i++)', LOKMA('i') + ';')), null);
const D5 = KOD(SOFRA, M('var tepsi = ui.grid(4);', '', 'tepsi.getCurrent().items(3).rxy(0.5, 0.15).w(96).anchor(0.5, 0);', '', ...BL('for (var i = 0; i < 30; i++)', LOKMA('i % 9') + '.enabled(false);')), null);
const D6 = KOD(null, M('var defter = ui.layout();', '', 'defter.getCurrent().rxy(0.5, 0.5).rwh(0.7, 0.9).anchor(0.5, 0.5);', 'defter.label("§lKöy günlüğü").rw(1).h(16).labelAnchor(0.5, 0.5);', '', 'var liste = defter.column(2);', '', 'liste.getCurrent().y(20).rw(1);', '', ...BL('for (var i = 1; i <= 20; i++)', 'liste.button(i + ". gün").id("gun" + i).h(16);'), '', 'var alt = defter.row(4);', '', 'alt.getCurrent().ry(1, -16).rw(1).h(16);', 'alt.label("Yirmi gün").labelAnchor(0, 0.5);', 'alt.button("Kapat").id("kapat").w(44);'), null);
const D7 = KOD(null, M('var sol = ui.column(4);', 'var sag = ui.column(4);', '', 'sol.getCurrent().rxy(0.08, 0.3).rw(0.35);', 'sag.getCurrent().rxy(0.55, 0.3).rw(0.4);', '', 'sol.button("Zar at").id("zar").h(20);', 'sag.label("Daha atmadın").h(20);'), F('handler(c)', 'var ctx = c.getSubject().getUIContext();', '', ...BL('if (ctx.getLast() === "zar")', 'ctx.get("sonuc").label("Gelen: §e" + Math.ceil(Math.random() * 6));')));
// ---- Dünyalar ----
const TEK = {varliklar: []}, SOFRALI = {...TEK, kip: 0, elde: 'bread', esyalar: [['bread', 5], ['apple', 8], ['cookie', 12]]};
// ---- Tahta ----
const D_ = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; }, BOS = [...D_('air', -15, 64, -4, 15, 74, 24), ...D_('grass', -15, 63, -3, 15, 63, 16)];
const ZA = (an, k) => { if (typeof an === 'number') return an + k; const [, z, e] = an.match(/^(.*?)([+-]\d+)?$/), t = +(e ?? 0) + k; return t ? `${z}${t > 0 ? '+' : ''}${t}` : z; };
const B = (y, yazi, r, an, son, punto = 130, o = {}) => ({t: 'buyuk', x: 0, w: 1920, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), ALTA = (y, l, punto) => l.map(([yazi, r, an, son], i) => B(y, yazi, r, an, son ?? l[i + 1]?.[2], punto));
const KART = (x, y, w, yazi, r, an, son, punto = 60, o = {}) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi].flat(), ...(son ? {son} : {}), ...o}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o});
const TOP = (an, x, y, z, n = 14, d = 0.4, ad = 'cloud') => [an, ad, x, y, z, n, d, 0], KOYLU = (x, z, ad, o) => ({tur: 'villager', x, z, yon: 180, ad, ...o});
/** Kitap: iki blok boyunda renkli yün */
const KITAP = (x, m) => (m === null ? D_('air', x, 65, 8, x, 66, 8) : D_('wool', x, 65, 8, x, 66, 8, m)), RAFLIK = [...D_('planks', -4, 64, 8, 4, 64, 8, 1), ...D_('planks', -4, 67, 8, 4, 67, 8, 1), ...D_('bookshelf', 4, 65, 8, 4, 66, 8), ...D_('bookshelf', -4, 65, 8, -4, 66, 8), ...D_('planks', -4, 64, 9, 4, 67, 9, 5)];
const SANDVIC = (l) => l.flatMap((m, i) => (m === 'e' ? D_('planks', -1, 64 + i, 7, 2, 64 + i, 9, 0) : D_('wool', -1, 64 + i, 7, 2, 64 + i, 9, m)));
const AGAC = (x, z) => [...D_('log', x, 64, z, x, 66, z), ...D_('leaves', x - 1, 66, z - 1, x + 1, 67, z + 1), ['leaves', x, 68, z]], EV = (x, z, m) => [...D_('wool', x, 64, z, x + 2, 65, z + 1, m), ...D_('planks', x, 66, z, x + 2, 66, z + 1, 5), ['planks', x + 1, 67, z, 5]];
/** Tren: başı x'te, altı blok uzun; geçtiği yeri temizler */
const TREN = (x) => [...D_('air', x + 7, 64, 9, x + 7, 66, 9), ...D_('wool', x, 64, 9, x + 6, 64, 9, 15), ...D_('wool', x, 65, 9, x + 6, 65, 9, 14), ...[1, 3, 5].map((k) => ['glass', x + k, 65, 9]), ...D_('wool', x, 66, 9, x + 6, 66, 9, 0)], GELIS = (an, bas, son, ara = 3) => Array.from({length: bas - son + 1}, (_, i) => [ZA(an, i * ara), TREN(bas - i)]);
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], GOR = (z) => [z, 'fare', 'gorev'], UI = (id) => 'panel:ui/' + id, BAK = (z, id) => [z, 'fare', UI(id)], BAS = (z, id) => [z, 'panelbas', 'ui/' + id], CAL = (z) => [z, 'tikla', 'calistir'], IPU = [['ipucu']], IK = '        ', DUZ = (z, d = 'oyun') => [z, 'duzen', d];

export default ders(oku({
  slug: 'yerlesim', no: 97, seviye: 'zor', baslik: 'Yerleşim: satır, sütun, ızgara',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 7, kod: C7, ortam: TEK, duzen: 'esit', on: 1, art: 1.1, c: [
      'Bu pazar penceresini sen kuracaksın. Ekranı büyütüyorum, pencere de onunla büyüyor.',
      ['Elmasa bastım, sağda fiyatı yazdı.', null, 0.3],
      ['Listeyi aşağı kaydırıyorum. En sondaki harita da burada!', null, 0.3],
    ], i: [CAL(2), DUZ('@0:büyütüyorum'), BAS('@1', 'elmas'), BAK('@1:fiyatı', 'fiyat'), BAK('@2', 'yay'), BAS('@2:sondaki', 'harita'), ['@2:burada', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: TEK, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste üç düğmenin yerini elle yazdın. Pazarda ise kırk ürün var.',
      'Bugün düğmeleri kendisi dizen raflar kuracaksın. Uzun listeyi kaydıracak, pencereyi üç parçaya bölecek, soldan seçip sağda okuyacaksın.',
    ], perde: {gorsel: GIRIS(97, 'Zor', 'Yerleşim', [['Kendisi dizen raflar', '@1:raflar'], ['Kaydırılan liste', '@1:uzun'], ['Üç parçalı pencere', '@1:pencereyi'], ['Soldan seç, sağda oku', '@1:soldan']])}},
    // ---- 1: raf ----
    {ad: 'raf', kisim: 'anlat', bolum: 'Kitaplık rafı', gosteri: true, adim: 1, kod: B1, ortam: TEK, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Bir kitaplık düşün. Kitabın yerini cetvelle ölçmezsin, onu raf tutar.',
      ['Araya yeni bir kitap girer, ötekiler kendiliğinden kayar.', null, 0.2],
      ['Sende üç çeşit raf var. Sütun alt alta dizer, satır yan yana. Izgara soldan sağa gider, dolunca alta geçer.', null, 0.4],
    ], perde: {gorsel: [
      OYUN(310, 40, 1300, 720, 'Kitaplık', {gizle: '@2:sütun-8', bak: [[0, 0.5, 2.6, 0, 3, 2.2]], canlilar: [], ek: [[0, [...BOS, ...RAFLIK, ...[14, 11, 4, 5, 10].flatMap((m, i) => KITAP(3 - i, m))]], ...[[-2, 10], [-1, 5], [0, 4], [1, null]].map(([x, m], i) => [`@1:yeni+${i * 5}`, KITAP(x, m)]), ['@1:girer', KITAP(1, 1)]], parcacik: [TOP('@1:girer', 1.5, 66, 7.4, 20, 0.5), TOP('@1:kendiliğinden', -0.5, 67.6, 7.6, 12, 0.6, 'happyVillager')]}),
      ...ALTA(840, [['Cetvel yok, raf var', 'mavi', '@0:cetvelle', '@1-4'], ['Yenisi girer, ötekiler kayar', 'yesil', '@1', '@2:sütun-8']]),
      ...[['Sütun', 'ui.column(4)', 'mavi', '@2:sütun'], ['Satır', 'ui.row(4)', 'sari', '@2:satır'], ['Izgara', 'ui.grid(4)', 'yesil', '@2:ızgara']].flatMap(([ad, kod, r, an], i) => [B(60, ad, r, an, undefined, 100, {x: 90 + i * 600, w: 540}), KART(90 + i * 600, 860, 540, kod, r, ZA(an, 14), undefined, 58)]),
      ...[0, 1, 2].map((k) => KART(210, 250 + k * 170, 300, ['Köy', 'Maden', 'Kale'][k], 'mavi', ZA('@2:sütun', 6 + k * 7))), ...[0, 1, 2].map((k) => KART(690 + k * 184, 420, 172, ['Dur', 'Geç', 'Sus'][k], 'sari', ZA('@2:satır', 6 + k * 7), undefined, 52)), ...[0, 1, 2, 3, 4, 5].map((k) => KART(1345 + (k % 3) * 150, 330 + Math.floor(k / 3) * 170, 136, `${k + 1}`, 'yesil', k < 3 ? ZA('@2:soldan', k * 6) : ZA('@2:dolunca', (k - 3) * 6))),
    ]}},
    {ad: 'elle', bolum: 'Elle mi, rafla mı?', gosteri: true, adim: 1, kod: D1, ortam: TEK, duzen: 'esit', on: 0.6, art: 1, c: [
      'Bir ışınlanma menüsü. Üç düğmenin de yeri elle yazılmış.',
      ['En başa Kale gelsin. Ama orası doluydu, Köy onu örttü! Kaydırmak için üç satırı da değiştirmem gerekir.', null, 0.2],
      ['Onun yerine sütun açıyorum, araları dört piksel. Yerini ve genişliğini sütunun kendisine yazıyorum.', null, 0.3],
      ['Düğmeyi pencereye değil, listeye koyuyorum. Ona yalnız yükseklik kaldı. Ötekiler de aynı.', null, 0.2],
      ['Dördü de dizildi, tam ortada. Yarın biri daha gelirse, tek satır yazarım!', null, 0.3],
    ], i: [CAL('@0'), ['@0:yeri', 'fare', '6:.xy('], ['@1', 'ekle', 5, '    ' + KALE], CAL('@1:gelsin'), BAK('@1:köy', 'koy'), ['@1:üç', 'odak', [7, 8, 9]], ['@1!', 'odak', null], ['@2:onun', 'ekle', 4, IC([SUTUN, '', DYER]).join('\n')], ['@2:araları', 'fare', '5:4'], ['@2:yerini', 'fare', '7:rxy'], ['@2:kendisine', 'fare', '7:getCurrent'], ['@3', 'degistir', 9, 'ui.button', 'liste.button'], ['@3:yalnız', 'degistir', 9, '.xy(20, 40).wh(120, 18)', '.h(18)'], ['@3:ötekiler', 'kod', D1R()], CAL('@4'), BAK('@4:dizildi+16', 'maden'), ['@4:tek', 'kutla', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      "Sıra sende. Pazarın dört düğmesini rafa al, en başa da Kömür'ü koy.",
      'Rafın ölçüleri görev kutusunda. Eklediğin sıra neyse, dizilişi de odur.',
    ], i: [['@0:dört', 'fare', '6:ui.button'], ['@0:dört', 'isaret', '6:ui.button("Ekmek")', '@1'], GOR('@1:görev')]},
    {ad: 'dokun', bolum: 'Küçük bir soru', gosteri: true, adim: 1, kod: DOKUN, ortam: TEK, duzen: 'kod', c: ['Bu menüde düğmelerden biri rafa girmemiş, sol üst köşede kalmış. Suçlu satır hangisi? Üstüne dokun.'], i: [CAL('@0'), ['@0:suçlu', 'fare', '9:liste']],
      dokun: {dogru: ['11:ui.button("Maden")'], yakin: ['5:var liste', '7:liste.getCurrent()'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    // ---- 2: yükseklik ----
    {ad: 'soru2', bolum: 'Unutulan yükseklik', soru: 2, duzen: 'soru', c: ['Bir tahmin sorusu. Rafa koyduğun düğmeye yükseklik yazmayı unuttun. Oyuncu ekranda ne görür?'], i: [['@0:ekranda', 'fare', 'gorev']]},
    {ad: 'boysuz', gosteri: true, adim: 1, kod: D2, ortam: TEK, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Gözünle gör. Köyün yüksekliğini bilerek yazmadım. Yazısı var, zemini yok.',
      ['Basıyorum, bir daha basıyorum. Hiçbir şey olmuyor, hata da yazmıyor!', null, 0.2],
      ['Yüksekliğini ekliyorum. Zemini geldi, bastım. Yola çıktım!', null, 0.2],
    ], i: [CAL('@0'), ['@0:yüksekliğini', 'fare', '12:.id("koy")'], BAK('@0:yazısı', 'koy#1'), ['@1', 'tikla', UI('koy#1')], ['@1:daha', 'tikla', UI('koy#1')], ['@2', 'degistir', 12, '.id("koy")', '.id("koy").h(18)'], CAL('@2:zemini'), BAS('@2:bastım+6', 'koy'), ['@2:yola+10', 'fare', 'sohbet'], ['@2:çıktım+10', 'kutla', 'oyun']]},
    // ---- 3: satır ----
    {ad: 'kanepe', bolum: 'Yan yana dizmek', gosteri: true, adim: 3, kod: B3, ortam: TEK, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Şimdi yan yana. Bir kanepe düşün. İki çocuk birer minder tutar, baba kalan yere yayılır.',
      ['Kanepe uzarsa çocuklar aynı kalır, baba biraz daha yayılır.', null, 0.2],
      ['Satır da böyle. Genişliğini yazdığın o kadar yer alır, yazmadığın kalanı kaplar.', null, 0.3],
      ['Satırın kendi genişliği iki sayıdır. İlki oran, ikincisi pay. Bütün ekran, eksi altmış piksel.', null, 0.3],
    ], perde: {gorsel: [
      OYUN(310, 30, 1300, 560, 'Kanepe', {gizle: '@2-6', bak: [[0, 0.5, 2.6, 0, 2, 1.9], ['@1:uzarsa', 0.5, 2.6, 0, 2, 1.9], ['@1:aynı', 1, 2, 0, 2, 1.9]], canlilar: [KOYLU(2, 7.1, 'Baba', {salla: ['@0:baba', '@1:baba']}), KOYLU(-0.6, 7.1, 'Çocuk', {salla: ['@0:iki']}), KOYLU(-2.2, 7.1, 'Çocuk', {salla: ['@0:çocuk']})],
        ek: [[0, [...BOS, ...D_('wool', -3, 64, 8, 3, 64, 8, 14), ...D_('wool', -3, 65, 9, 3, 65, 9, 14)]], ['@1:uzarsa', [...D_('wool', 4, 64, 8, 5, 64, 8, 14), ...D_('wool', 4, 65, 9, 5, 65, 9, 14)]]], parcacik: [TOP('@1:uzarsa', 5, 65.4, 7.8, 20, 0.6)]}),
      KART(620, 650, 440, 'baba', 'mavi', '@0:baba', '@1:uzarsa', 60), KART(320, 650, 740, 'baba', 'mavi', '@1:uzarsa', '@2-6', 60), ...[1080, 1340].map((x, i) => KART(x, 650, 240, 'çocuk', 'sari', ZA('@0:çocuk', i * 8), '@2-6', 60)),
      ...ALTA(890, [['Çocuğun yeri belli', 'sari', '@0:iki', '@0:baba-4'], ['Baba kalanı alır', 'mavi', '@0:kalan'], ['Uzarsa baba genişler', 'mavi', '@1', '@2-6']], 120),
      KART(160, 230, 900, 'Çalan: Köy şarkısı', 'mavi', '@2', '@3-4', 74), KART(1090, 230, 320, 'Dur', 'sari', '@2+6', '@3-4', 74), KART(1440, 230, 320, 'Geç', 'sari', '@2+12', '@3-4', 74), B(500, '.w(40)', 'sari', '@2:genişliğini', '@3-4', 110, {x: 1090, w: 670}), B(500, 'genişlik yok', 'mavi', '@2:yazmadığın', '@3-4', 110, {x: 160, w: 900}), B(740, 'Yazmadığın kalanı kaplar', 'yesil', '@2:kaplar', '@3-4', 120),
      {t: 'parcali', x: 210, y: 300, w: 1500, punto: 150, gir: '@3', goster: '@3', parcalar: [['.rw(1,', 'oran: bütün ekran', '@3:oran', 'mavi', 'ust'], [' -60)', 'pay: altmış piksel eksik', '@3:pay', 'sari']]}, B(820, 'Ekran büyürse satır da büyür', 'yesil', '@3:bütün', undefined, 110),
    ]}},
    {ad: 'muzik', gosteri: true, adim: 3, kod: D3, ortam: TEK, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Bir müzik çubuğu kurdum. Çalıştırıyorum. Çubuk nerede?',
      ['Üst kenarını ekranın tam dibine koymuşum, gövdesi aşağıda kaldı. Elli piksel yukarı çekiyorum.', null, 0.3],
      ['Genişliği de bütün ekran, eksi altmış. İki yanda otuzar piksel boşluk kalır.', null, 0.2],
      ['İşte orada! Yazı, düğmelerden kalan yeri aldı.', null, 0.2],
      ['Ekranı büyütüyorum. Çubuk yine dipte, düğmeler yine aynı boyda.', null, 0.3],
    ], i: [CAL('@0:çalıştırıyorum'), ['@0:nerede', 'fare', 'oyun'], ['@1:dibine', 'fare', '7:ry(1)'], ['@1:elli', 'degistir', 7, 'ry(1)', 'ry(1, -50)'], ['@2:genişliği', 'degistir', 7, 'rw(1)', 'rw(1, -60)'], CAL('@3'), BAK('@3:düğmelerden', 'dur'), DUZ('@4:büyütüyorum'), BAK('@4:dipte+10', 'gec'), ['@4:aynı', 'kutla', 'oyun']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Pazarın alt çubuğu. Yazı solda, iki düğme sağda. Yazıya genişlik verme, kalanı o alsın.',
      'Bir tuzak var. Satırın içinde oran geçmez, düğmenin genişliğini piksel olarak yaz.',
    ], i: [['@0:alt', 'fare', '5:var alt'], GOR('@0:solda'), ['@1:satırın', 'fare', '5:ui.row']]},
    // ---- 4: ızgara ----
    {ad: 'sofra', bolum: 'Izgara', gosteri: true, adim: 4, kod: D4, ortam: SOFRALI, duzen: 'esit', on: 0.6, art: 1.1, c: [
      'Bir kahvaltı tepsisi. Döngü, dokuz lokmanın her birine bir göz açıyor.',
      ['İkişer ikişer dizildi, çünkü bir sıraya kaç göz sığacak, söylemedim. Üç olsun.', null, 0.2],
      ['Tepsi aynı genişlikte, gözler küçüldü. Yükseklik vermedim, yine de kare.', null, 0.2],
      ['Elmaya basıyorum. Kendi çantam açıldı! Bu göz, eşya seçtirmek için yapılmış.', null, 0.3],
      ['Tepsi yalnız göstersin. Seçmeyi kapatıyorum. Aynı görünüyor, ama basınca bir şey olmuyor.', null, 0.3],
    ], i: [CAL('@0'), ['@0:döngü', 'fare', '11:for'], ['@1', 'fare', 'oyun'], ['@1:üç', 'degistir', 9, 'getCurrent()', 'getCurrent().items(3)'], CAL('@2'), BAK('@2:kare', 'goz4'), BAS('@3', 'goz1'), ['@3:çantam', 'fare', 'panel:ui-esya/0'], ['@4', 'degistir', 13, '"goz" + i)', '"goz" + i).enabled(false)'], CAL('@4:kapatıyorum+10'), ['@4:basınca', 'tikla', UI('goz1')]]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Yirmi eşya, beş sütun, tıklanmasın. Yükseklik yazma, ızgara gözleri kare yapar.',
      'Tabloda eşyaların kısa adı var. Başına minecraft ve iki nokta ekle.',
    ], i: [['@0:yirmi', 'fare', '1:"bread"'], GOR('@0:beş'), ['@1:kısa', 'isaret', '1:"bread"'], ['@1:kısa', 'fare', '1:"apple"']]},
    // ---- 5: kaydırma ----
    {ad: 'tasma', bolum: 'Sığmayanı kaydır', gosteri: true, adim: 5, kod: D5, ortam: SOFRALI, duzen: 'esit', on: 0.6, art: 0.7, c: [
      'Tepsiye otuz lokma koydum. Alttakiler ekrandan taştı, onlara inemiyorum.',
    ], i: [CAL('@0'), ['@0:otuz', 'fare', '11:30'], ['@0:alttakiler', 'fare', 'oyun']]},
    {ad: 'tren', gosteri: true, adim: 5, kod: D5, ortam: SOFRALI, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Tren camını düşün. Cam küçücük, manzara upuzun. Cam durur, arkasındaki akar.',
      ['Kaydırılan kutu da bir cam. Boyu sabit, sığmayan içinde akar.', null, 0.2],
      ['Izgara ise lastik gibi. İçine ne koyarsan o kadar uzar, hiç taşmaz. Taşmayan da kaymaz.', null, 0.3],
      ['O yüzden camı dışarıya, sütuna takarsın. Izgara onun içinde durur.', null, 0.3],
    ], perde: {gorsel: [
      OYUN(460, 60, 1000, 640, 'Tren camı', {gizle: '@1-6', bak: [[0, 9, 0, 0, 4, 2.2], ['@0:cam#2', 9, 0, 0, 4, 2.2], ['@1-6', -9, 0, 0, 4, 2.2]], canlilar: [{tur: 'pig', x: 4, z: 6.5, yon: 120}, {tur: 'sheep', x: -3, z: 7, yon: 210}, {tur: 'cow', x: -9, z: 6.5, yon: 160}], ek: [[0, [...BOS, ...AGAC(12, 10), ...AGAC(7, 9), ...EV(2, 11, 4), ...AGAC(-1, 9), ...EV(-7, 11, 14), ...AGAC(-10, 9), ...AGAC(-13, 11)]]]}),
      ...ALTA(800, [['Cam küçük, manzara uzun', 'mavi', '@0:cam#2'], ['Cam durur, manzara akar', 'yesil', '@0:durur', '@1-6']]),
      B(70, 'Kaydırılan kutu', 'mavi', '@1', '@2-6', 100), {t: 'kod', x: 560, y: 240, w: 800, punto: 76, r: 'mavi', an: '@1+4', son: '@2-6', satirlar: ['', '', '', '']}, ...[['elma', '@1+10', '@1:sığmayan'], ['ekmek', '@1+14', '@1:sığmayan+12'], ['havuç', '@1+18', '@1:içinde'], ['kurabiye', '@1:sığmayan+6', '@2-6'], ['pasta', '@1:sığmayan+18', '@2-6'], ['karpuz', '@1:içinde+6', '@2-6']].map(([yazi, an, son], i) => B(300 + (i % 3) * 145, yazi, 'sari', an, son, 92)), B(880, 'Boyu sabit, sığmayan akar', 'yesil', '@1:boyu', '@2-6', 110),
      B(50, 'Izgara lastik gibi', 'turuncu', '@2', '@3-6', 100), ...Array.from({length: 15}, (_, k) => KART(560 + (k % 5) * 164, 210 + Math.floor(k / 5) * 190, 148, `${k + 1}`, 'turuncu', ZA(['@2:içine', '@2:o', '@2:hiç'][Math.floor(k / 5)], (k % 5) * 3), '@3-6', 66)), B(850, 'Hiç taşmaz, hiç kaymaz', 'pembe', '@2:taşmaz', '@3-6'),
      KART(210, 230, 1500, ['var kutu = ui.column(0);', 'kutu.getCurrent().scroll();', '', 'var tepsi = kutu.grid(4);'], 'mavi', '@3', undefined, 84), B(850, 'Kaydırma dışta, ızgara içte', 'yesil', '@3:ızgara'),
    ]}},
    {ad: 'uzun', gosteri: true, adim: 5, kod: D5, ortam: SOFRALI, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Dışarıya bir sütun açıyorum. Yer, boyut ve kaydırma onda.',
      ['Izgarayı onun içine koyuyorum. Sırada yine üç göz.', null, 0.2],
      ['Kutunun içindeyken gözün yüksekliğini de yaz. Yoksa kutu, ızgaranın boyunu yanlış ölçer.', null, 0.2],
      ['Çalıştırıyorum. Kutu küçük, lokmalar içinde kayıyor. En sondakine indim!', null, 0.2],
    ], i: [['@0:sütun', 'degistir', 7, 'var tepsi = ui.grid(4)', 'var kutu = ui.column(0)'], ['@0:yer', 'degistir', 9, 'tepsi.getCurrent().items(3)', 'kutu.getCurrent()'], ['@0:boyut', 'degistir', 9, '.w(96).anchor(0.5, 0)', '.wh(96, 80).anchor(0.5, 0).scroll()'], ['@1', 'ekle', 9, '\n    var tepsi = kutu.grid(4);'], ['@1:sırada', 'ekle', 11, '\n    tepsi.getCurrent().items(3);'], ['@2:yüksekliğini', 'degistir', 17, '.enabled(false)', '.enabled(false).h(28)'], CAL('@3'), BAK('@3:kutu', 'goz4'), BAK('@3:içinde', 'goz16'), BAK('@3:sondakine', 'goz29'), ['@3:indim', 'kutla', 'oyun']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Vitrini kaydırılan bir kutuya al. Yer ve boyut kutuya, sıradaki göz sayısı vitrine yazılır.',
      'Her göze yüksekliğini de ver. Sonra en alta kaydırıp bak.',
    ], i: [['@0:vitrini', 'fare', '10:var vitrin'], ['@0:boyut', 'isaret', '12:.rxy(0.5, 0.15).w(196)', '@1'], ['@1:göze', 'fare', '16:.enabled(false)']]},
    // ---- 6: üç parçalı pencere ----
    {ad: 'sandvic', bolum: 'Üç parçalı pencere', gosteri: true, adim: 6, kod: B6, ortam: TEK, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Mağaza pencereleri sandviçe benzer. Altta ekmek, üstte ekmek, arada malzeme.',
      ['Büyük sandviçte dilimler aynı kalır, çoğalan malzemedir.', null, 0.2],
      ['Başlık üst dilim, çubuk alt dilim. Boyları sabit. Kalan yerin hepsi listenin.', null, 0.3],
      ['Kalanı da pencere hesaplar. Bütün boy, eksi iki dilim ve araları.', null, 0.3],
    ], perde: {gorsel: [
      OYUN(410, 30, 1100, 740, 'Sandviç', {gizle: '@2-6', bak: [[0, 0.9, 0.6, 0, 5, 3], ['@1', 0.9, 0.6, 0, 5, 3], ['@1:aynı', 0.9, -3.4, 0, 3, 4.6]], canlilar: [], ek: [[0, [...BOS, ...SANDVIC(['e'])]], ['@0:üstte', SANDVIC(['e', 5, 14, 'e'])], ...[[5, 14, 4, 'e'], [5, 14, 4, 12, 'e'], [5, 14, 4, 12, 5, 'e'], [5, 14, 4, 12, 5, 14, 'e']].map((l, i) => [ZA('@1:büyük', i * 9), SANDVIC(['e', ...l])])], parcacik: [TOP('@0:üstte', 1, 68.4, 8, 16, 0.6), TOP('@1:çoğalan', 1, 71.6, 8, 20, 0.7, 'happyVillager')]}),
      ...ALTA(840, [['Ekmek, malzeme, ekmek', 'sari', 8], ['Çoğalan yalnız malzeme', 'yesil', '@1', '@2-6']]),
      ...[[230, 520, 2, 'Küçük ekran'], [850, 840, 5, 'Büyük ekran']].flatMap(([x, w, n, ad], i) => { const h = 60 * 1.6 * n + 54; return [KART(x, 130, w, 'Başlık', 'sari', ZA('@2', i * 6)), KART(x, 290, w, ['Liste', ...Array(n - 1).fill('')], 'yesil', ZA('@2:kalan', i * 10)), KART(x, 300 + h, w, 'Çubuk', 'sari', ZA('@2:çubuk', i * 6)), B(20, ad, 'mavi', '@2', undefined, 66, {x, w})]; }),
      B(760, 'Dilimler sabit', 'sari', '@2:sabit', undefined, 72, {x: 230, w: 520}), B(880, 'Kalan listenin', 'yesil', '@2:kalan', undefined, 72, {x: 230, w: 520}),
      B(410, '.rh(1, -48)', 'yesil', '@3:bütün', undefined, 72, {x: 230, w: 520, kod: true}), B(520, '.rh(1, -48)', 'yesil', '@3:bütün+8', undefined, 110, {x: 850, w: 840, kod: true}),
    ]}},
    {ad: 'gunluk', gosteri: true, adim: 6, kod: D6, ortam: TEK, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Bir köy günlüğü. Boş bir çerçeve açtım. Başlık, liste ve çubuk onun içinde.',
      ['Yerlerini de ekrandan değil, çerçeveden alıyorlar. Ama günler çubuğun üstüne taştı!', null, 0.2],
      ['Listenin boyunu veriyorum. Çerçevenin bütün boyu, eksi kırk. Sığmayan da kaysın.', null, 0.2],
      ['Herkes yerinde. Ekran büyüdü, yalnız liste uzadı. Son güne iniyorum!', null, 0.2],
    ], i: [CAL('@0'), ['@0:çerçeve', 'fare', '5:ui.layout'], ['@0:başlık', 'fare', '8:defter.label'], ['@0:liste', 'fare', '10:defter.column'], ['@0:çubuk', 'fare', '19:defter.row'], ['@1:çerçeveden', 'fare', '7:rwh'], ['@1:günler', 'fare', 'oyun'], ['@2', 'degistir', 12, '.rw(1)', '.rw(1).rh(1, -40)'], ['@2:sığmayan', 'degistir', 12, '-40)', '-40).scroll()'], CAL('@3'), DUZ('@3:büyüdü'), BAK('@3:son', 'gun12'), BAK('@3:iniyorum', 'gun20'), ['@3!', 'kutla', 'oyun']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Listeyi ve çubuğu ekrandan değil, çerçeveden iste.',
      'Listenin ölçüleri görev kutusunda. Çubuk yirmi piksel yüksek, çerçevenin dibinden yirmi yukarıda.',
      'Kapat düğmesinin kimliğine kapat yaz, aşağıdaki kod onu arıyor.',
    ], i: [['@0:çerçeveden', 'fare', '12:var cerceve'], ['@0:çerçeveden', 'isaret', '12:var cerceve', '@1'], GOR('@1'), ['@2:aşağıdaki', 'fare', '25:"kapat"'], ['@2:aşağıdaki', 'isaret', '25:"kapat"']]},
    // ---- 7: sağda ayrıntı ----
    {ad: 'tabela', bolum: 'Açık pencerede yazı değiştir', gosteri: true, adim: 7, kod: B7, ortam: TEK, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Gardaki tabelayı düşün. Tren gelince söküp yenisini asmazlar, yalnız yazısı değişir.',
      ['Hangi tabela değişecek? Onu adından bulurlar. Penceredeki yazıyı da kimliğinden bulursun.', null, 0.3],
    ], perde: {gorsel: [
      OYUN(260, 30, 1400, 700, 'Gar', {gizle: '@1:penceredeki-6', bak: [[0, 0.5, 0.6, 0, 1, 2.6]], canlilar: [KOYLU(3.6, 6, 'Yolcu', {salla: ['@0:tren']}), KOYLU(-2.8, 6, 'Yolcu', {salla: ['@0:yazısı']})], ek: [[0, [...BOS, ...D_('stone', -15, 63, 8, 15, 63, 10), ...D_('planks', -4, 63, 5, 5, 63, 7, 1)]], ...GELIS('@0:gardaki', 14, -2, 5)], parcacik: [TOP('@0:söküp', -2, 67.4, 8.6, 14, 0.5), TOP('@1', -2, 67.4, 8.6, 14, 0.5)]}),
      B(120, 'Köy treni bekleniyor', 'sari', 10, '@0:yazısı', 76, {x: 560, w: 800, zemin: true}), B(120, 'Köy treni geldi', 'yesil', '@0:yazısı', '@1:penceredeki-6', 76, {x: 560, w: 800, zemin: true}),
      ...ALTA(830, [['Tabela aynı, yazı yeni', 'yesil', '@0:yenisini'], ['Adı: tabela', 'mavi', '@1:adından', '@1:penceredeki-6']]),
      {t: 'parcali', x: 110, y: 330, w: 1700, punto: 84, gir: '@1:penceredeki', goster: '@1:penceredeki', parcalar: [['ctx.get("tabela")', 'kimliğinden bul', '@1:kimliğinden', 'mavi', 'ust'], ['.label("Geldi");', 'yazısını değiştir', '@1:bulursun', 'yesil']]},
    ]}},
    {ad: 'zar', gosteri: true, adim: 7, kod: D7, ortam: TEK, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'İki sütun açtım. Solda düğme, sağda yazı. Zarı atıyorum. Kırmızı hata!',
      ['Kod, kimliği sonuç olan yazıyı arıyor. Ama sağdaki yazının kimliği yok.', null, 0.2],
      ['Hemen veriyorum, iki yerde de aynı ad.', null, 0.2],
      ['Atıyorum. Yazı değişti, pencere kapanmadı! Bir daha atıyorum.', null, 0.2],
    ], i: [CAL('@0'), ['@0:solda', 'fare', '11:sol.button'], ['@0:sağda', 'fare', '12:sag.label'], BAS('@0:zarı', 'zar'), ['@1', 'fare', '23:"sonuc"'], ['@1:sağdaki', 'fare', '12:"Daha'], ['@2', 'degistir', 12, '.h(20)', '.id("sonuc").h(20)'], CAL('@2:ad'), BAS('@3', 'zar'), BAK('@3:değişti', 'sonuc'), BAS('@3:bir', 'zar'), ['@3!', 'kutla', 'oyun']]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. Listeyi daralt, sağına iki yazılı bir sütun aç.',
      'Aşağıda tabloyu gez. Kimliği basılan düğmeyle aynı olan ürünü bul, adını ve fiyatını sağa yaz.',
      'Sonra elmasa bas. Doksan altın yazmalı.',
    ], i: [['@0:listeyi', 'fare', '19:rw(1)'], ['@0:listeyi', 'isaret', '19:rw(1)', '@1'], GOR('@0:sağına'), ['@1:aşağıda', 'fare', '36:return'], ['@1:basılan', 'fare', '32:ctx'], ['@2:elmasa', 'fare', 'oyun']]},
    // ---- Kendi oyununda ----
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi dünyana geç. Pencereyi panelde fareyle kabaca dizer, kodunu kopyalayıp düzeltirsin.',
      'Sonra oyunun penceresini küçült. Bir parça taşarsa, ölçüsü piksel kalmıştır. Yaptıkça işaretle.',
    ], i: [['@0:fareyle', 'fare', 'madde-0'], ['@0:kodunu', 'fare', 'madde-3'], ['@1:küçült', 'fare', 'madde-4'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kod: C7, ortam: TEK, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Yeri ve genişliği raf verir, yüksekliği sen yazarsın.',
      'Ekrana göre ölçü, oran ve paydır. Kaydırma dıştaki sütuna yazılır. Değişecek yazının da bir kimliği olur.',
    ], perde: {gorsel: OZET([['Yer raftan, yükseklik senden', '@0:yeri'], ['Ekrana göre ölçü: oran ve pay', '@1'], ['Kaydırma ızgaraya değil, dıştaki sütuna', '@1:kaydırma'], ['Değişecek yazıya bir kimlik', '@1:değişecek']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Her ekranda düzgün duran bir pazarın var artık, eline sağlık! Sıradaki derste pencerene yazı kutusu, anahtar ve ilerleme çubuğu koyacaksın.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos'},
      durum: [
        {yok: '\\.column\\(|Kömür', ad: 's1-bos', yer: '~ui.button'}, {hata: null, kod: '(\\w+) *= *ui\\.column\\([^)]*\\);[\\s\\S]*?\\b\\1\\.(?:rxy|rx|ry|w|wh|anchor)\\(', ad: 's1-kendisi', yer: '~liste.r', yazi: 'Yer sütunun kendisine: liste.getCurrent().rxy(...)'}, {hata: null, kod: '= *ui\\.column\\([^)]*\\)\\s*\\.', ad: 's1-zincir', yer: '~ui.column', yazi: 'Sütun tek başına açılır: var liste = ui.column(4);'}, {hata: null, neden: 'açık bir pencere yok', ad: 'pencere-yok', yer: '~mappet.createUI'}, {kod: 'ui\\.column\\([\\s\\S]*\\bui\\.button\\(', ad: 's1-disarida', yer: '~ui.button'}, {yok: '\\.column\\(', ad: 's1-elle', yer: '~.xy('},
        {neden: 'genişliği 0', ad: 's1-genis', yer: '~ui.column', iyi: true}, {neden: 'yüksekliği 0', ad: 's1-boy', yer: '~.id("ekmek")', iyi: true}, {neden: 'id\'si "komur"', kod: 'Kömür', ad: 's1-kimlik', yer: '~Kömür'}, {neden: 'id\'si "komur"', ad: 's1-komur', yer: '~"Ekmek"', iyi: true}, {neden: '^Pencerede id', ad: 's1-eksikid', yer: '~liste.button'},
        {neden: 'bir öncekinden -', ad: 's1-sira', yer: '~"Kömür"'}, {neden: 'bir öncekinden', kod: '\\.column\\( *(?!4 *\\))', ad: 's1-aralik', yer: '~ui.column'}, {neden: 'bir öncekinden', ad: 's1-olcu', yer: '~.h('}, {neden: 'ortadan', yok: 'anchor\\( *0?\\.5', ad: 's1-anchor', yer: '~getCurrent', iyi: true}, {neden: 'ortadan', ad: 's1-orta', yer: '~getCurrent'},
      ],
    },
    2: {soru: ['s2-doldurur', 's2-dogru', 's2-hata'], ipucu: ['s2-ipucu']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-bos'},
      durum: [
        {yok: 'getCurrent|label\\(|button\\(', ad: 's3-bos', yer: '~ui.row'}, {hata: null, kod: '\\balt\\.(?:rxy|rx|ry|rw|xy|x|y|wh|w|h|anchor)\\(', ad: 's3-kendisi', yer: '~alt.r', yazi: 'Yer çubuğun kendisine: alt.getCurrent().ry(...)'}, {hata: null, neden: 'açık bir pencere yok', ad: 'pencere-yok', yer: '~mappet.createUI'}, {kod: '\\bui\\.(?:button|label)\\(', ad: 's3-dis', yer: '~ui.button'}, {kod: '\\.r[yw]\\( *1 *, *\\+? *\\d', ad: 's3-arti', yer: '~getCurrent'},
        {neden: '^"Bakiye', kod: 'Bakiye', ad: 's3-yazi', yer: '~Bakiye'}, {neden: '^"Bakiye', ad: 's3-yaziyok', yer: '~getCurrent', iyi: true}, {neden: '"al" olan', kod: 'button\\( *"Al"', ad: 's3-kimlik', yer: '~"Al"'}, {neden: '"kapat" olan', kod: 'button\\( *"Kapat"', ad: 's3-kimlik', yer: '~"Kapat"'}, {neden: '^Pencerede id', yok: 'label\\(', ad: 's3-yaziyok', yer: '~getCurrent', iyi: true}, {neden: '^Pencerede id', ad: 's3-dugme', yer: '~alt.label', iyi: true},
        {yok: 'getCurrent', ad: 's3-yersiz', yer: '~var alt', iyi: true}, {neden: '^Soldan sağa', ad: 's3-sira', yer: '~alt.button'}, {neden: 'piksel geniş', kod: 'button\\([^\\n]*\\.rw\\(', ad: 's3-oran', yer: '~.rw(0'}, {neden: 'piksel geniş', ad: 's3-genislik', yer: '~alt.button'},
        {neden: 'dışarıda kalıyor|altta değil', kod: 'getCurrent\\(\\)[^\\n]*\\.(?:xy|y|wh|w)\\(', ad: 's3-piksel', yer: '~getCurrent'}, {neden: 'dışarıda kalıyor', kod: '\\.ry\\( *1 *\\)', ad: 's3-sark', yer: '~.ry(1)', iyi: true}, {neden: 'dışarıda kalıyor', kod: '\\.rx\\(', yok: '\\.anchor\\(', ad: 's3-anchor', yer: '~getCurrent', iyi: true}, {neden: 'dışarıda kalıyor|altta değil', ad: 's3-yer', yer: '~getCurrent'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos'},
      durum: [
        {yok: '\\.(?:grid|item)\\(', ad: 's4-bos', yer: '~mappet.createUI'}, {hata: null, kod: '(\\w+) *= *ui\\.grid\\([^)]*\\);[\\s\\S]*?\\b\\1\\.(?:items|rxy|rx|ry|w|anchor)\\(', ad: 's4-kendisi', yer: '~vitrin.', yazi: 'Izgaranın ayarı kendisine: vitrin.getCurrent().items(5)'}, {hata: null, neden: 'açık bir pencere yok', ad: 'pencere-yok', yer: '~mappet.createUI'}, {hata: null, kod: '\\.item\\( *(?:ESYALAR|")', ad: 's4-yazi', yer: '~.item(', yazi: 'Yazı değil, eşya ister: mappet.createItem("minecraft:" + ...)'}, {hata: null, kod: '\\+ *ESYALAR *\\)', ad: 's4-tumu', yer: '~ESYALAR)', yazi: 'O sıradaki ad: ESYALAR[i]'}, {kod: '\\bui\\.item\\(', ad: 's4-disarida', yer: '~ui.item'},
        {neden: '^Pencerede 0', ad: 's4-gozyok', yer: '~ui.grid', iyi: true}, {neden: '^Pencerede 1 ', yok: '\\bfor\\b|forEach', ad: 's4-tek', yer: '~.item('}, {neden: 'gözü var; tabloda', ad: 's4-eksik', yer: '~for ('}, {neden: 'göz boş', ad: 's4-ad', yer: '~createItem'}, {neden: '^İlk sırada', yok: 'items\\(', ad: 's4-items', yer: '~getCurrent', iyi: true}, {neden: '^İlk sırada', ad: 's4-bes', yer: '~items('},
        {neden: '^Gözler \\d', kod: '\\.item\\([^\\n]*\\.(?:h|w|wh)\\(', ad: 's4-kare', yer: '~.item('}, {neden: '^Gözler \\d', ad: 's4-genis', yer: '~getCurrent'}, {neden: 'ortadan', ad: 's4-orta', yer: '~getCurrent', iyi: true}, {neden: '^Eşya gözleri', kod: 'getCurrent\\(\\)[^\\n]*enabled\\(', ad: 's4-izgara', yer: '~enabled('}, {neden: '^Eşya gözleri', ad: 's4-tiklanir', yer: '~.item(', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos'},
      durum: [
        {yok: '\\.column\\(|scroll|\\.h\\(', ad: 's5-bos', yer: '~ui.grid'}, {hata: true, kod: '(\\w+)\\.grid\\([\\s\\S]*var +\\1 *=', ad: 's5-sira', yer: '~.grid(', yazi: 'Kutu daha açılmadı. var kutu satırı ızgaranın üstünde olmalı'}, {hata: null, kod: '(\\w+) *= *ui\\.column\\([^)]*\\);[\\s\\S]*?\\b\\1\\.(?:rxy|rx|ry|wh|w|h|anchor|scroll)\\(', ad: 's5-kendisi', yer: '~kutu.', yazi: 'Kutunun kendisine: kutu.getCurrent().rxy(...)'}, {hata: null, neden: 'açık bir pencere yok', ad: 'pencere-yok', yer: '~mappet.createUI'}, {kod: 'ui\\.column\\([\\s\\S]*\\bui\\.grid\\(', ad: 's5-ui', yer: '~ui.grid'}, {kod: '\\bui\\.grid\\([\\s\\S]*ui\\.column\\(', ad: 's5-ui', yer: '~ui.grid'},
        {neden: '^Pencerede', ad: 's5-tablo', yer: '~for ('}, {neden: 'ızgaranın kendisine', ad: 's5-izgara', yer: '~.scroll('}, {neden: 'kaydırma yok', yok: 'scroll\\(', kod: '\\.column\\(', ad: 's5-scrollyok', yer: '~getCurrent', iyi: true}, {neden: 'kaydırma yok', ad: 's5-kutuyok', yer: '~ui.grid'}, {neden: '^Kutu sonuna', yok: '\\.item\\([^\\n]*\\.(?:h|wh)\\(', ad: 's5-boysuz', yer: '~.item(', iyi: true}, {neden: '^Kutu sonuna', ad: 's5-boy', yer: '~getCurrent'},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos'},
      durum: [
        {yok: '\\.(?:column|row)\\(', ad: 's6-bos', yer: '~cerceve.label'}, {hata: null, kod: '(\\w+) *= *\\w+\\.(?:column|row)\\([^)]*\\);[\\s\\S]*?\\b\\1\\.(?:rxy|rx|ry|rwh|rw|rh|wh|w|h|x|y|scroll|anchor)\\(', ad: 's6-kendisi', yer: '~liste.', yazi: 'Rafın kendisine: liste.getCurrent().y(24)...'}, {hata: null, neden: 'açık bir pencere yok', ad: 'pencere-yok', yer: '~mappet.createUI'}, {kod: '\\bui\\.column\\(', ad: 's6-ui', yer: '~ui.column'}, {kod: '\\bui\\.row\\(', ad: 's6-ui', yer: '~ui.row'}, {kod: '\\.r[yh]\\( *1 *, *\\+? *\\d', ad: 's6-arti', yer: '~getCurrent().'},
        {neden: '^Alt çubukta id', kod: 'button\\( *"Kapat"', ad: 's6-kimlik', yer: '~"Kapat"'}, {neden: '^Alt çubukta id', yok: '\\.row\\(', kod: '\\.column\\(', ad: 's6-cubuk', yer: '~cerceve.label', iyi: true}, {neden: '^Alt çubukta', ad: 's6-yazi', yer: '~.row(', iyi: true}, {neden: 'düğmesi listede yok', kod: '\\.button\\( *URUNLER', ad: 's6-id', yer: '~.button(URUNLER'}, {neden: 'düğmesi listede yok', ad: 's6-liste', yer: '~cerceve.label', iyi: true}, {neden: '^Liste kaydırılmıyor', ad: 's6-kaydirma', yer: '~getCurrent().y(', iyi: true}, {neden: 'Kaydırılan bir sütun yok', ad: 's6-kaydirma', yer: '~getCurrent().y('},
        {neden: 'başlığın üstüne', ad: 's6-baslik', yer: '~.scroll('}, {neden: 'alt çubuğun üstüne', yok: '\\.row\\([\\s\\S]*\\.ry\\(', ad: 's6-dip', yer: '~.row('}, {neden: 'alt çubuğun üstüne', kod: 'scroll\\(\\)[^\\n]*\\.h\\( *\\d|\\.h\\( *\\d+ *\\)[^\\n]*\\.scroll', ad: 's6-sabit', yer: '~.scroll('}, {neden: 'alt çubuğun üstüne|^Liste \\d', kod: '\\.rh\\( *1 *\\)', ad: 's6-pay', yer: '~.rh(1)'}, {neden: 'alt çubuğun üstüne', ad: 's6-boy', yer: '~.scroll('}, {neden: 'Kapat düğmesi dışarıda', ad: 's6-sark', yer: '~.ry('},
        {neden: '^Harita', ad: 's6-basilmaz', yer: '~.button(URUNLER', iyi: true}, {neden: '^Liste \\d', ad: 's6-sabit', yer: '~.scroll('},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-bos'},
      durum: [
        {kod: '\\.rw\\( *1 *\\)\\.rh', yok: '\\.column\\([\\s\\S]*\\.column\\(', ad: 's7-bos', yer: '~.rw(1).rh'}, {hata: null, kod: '\\b(?:bilgi|ui|cerceve|liste)\\.get\\(', ad: 's7-ctx', yer: '~.get(', yazi: 'Açık pencereden iste: ctx.get("ad")'}, {hata: null, kod: '\\bbilgi\\.(?:rxy|rx|ry|rwh|rw|rh|y|x|w)\\(', ad: 's7-kendisi', yer: '~bilgi.r', yazi: 'Yer sütunun kendisine: bilgi.getCurrent().rx(0.5)'}, {hata: null, neden: 'açık bir pencere yok', ad: 'pencere-yok', yer: '~mappet.createUI'},
        {neden: 'yazısı "ad"', ad: 's7-ad', yer: '~cerceve.column(2)', iyi: true}, {neden: 'altına \\d+ piksel', kod: '\\.rw\\( *1 *\\)\\.rh', ad: 's7-dar', yer: '~.rw(1).rh', iyi: true}, {neden: 'altına', kod: '\\.column\\([\\s\\S]*\\.column\\(', yok: '\\.rx\\(', ad: 's7-rx', yer: '~cerceve.column(6', iyi: true}, {neden: 'altına', ad: 's7-ustune', yer: '~.rx('}, {hata: null, neden: 'satırda hata|null', yok: '\\.id\\( *"fiyat"', ad: 's7-fiyatid', yer: '~get("fiyat")', iyi: true}, {neden: 'düğmesine basılamadı', ad: 's7-ustune', yer: '~cerceve.column('},
        {neden: 'seçildi ama', kod: 'getLast(?! *\\()', ad: 's7-cagir', yer: '~getLast'}, {neden: 'seçildi ama', kod: '\\]\\.ad *===? *ctx|getLast\\(\\) *===? *\\w+\\[?\\w*\\]?\\.ad\\b', ad: 's7-karsi', yer: '~getLast()'}, {neden: 'seçildi ama', yok: '\\.get\\( *"ad"', ad: 's7-handler', yer: '~function handler', iyi: true}, {neden: 'seçildi ama sağda', yok: 'getLast|filter|find', ad: 's7-hepsi', yer: '~get("ad")'}, {neden: 'seçildi ama "Fiyat', yok: '\\.get\\( *"fiyat"', ad: 's7-fiyat', yer: '~get("ad")', iyi: true}, {neden: 'seçildi ama "Fiyat', ad: 's7-bicim', yer: '~get("fiyat")'}, {neden: '^Harita\'ya', ad: 's7-kaysin', yer: '~.rh(1'}, {neden: 'seçildi ama', ad: 's7-genel', yer: '~get("ad")'},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    'pencere-yok': {c: ['Kod bitti ama ekranda pencere yok. En sonda pencereyi oyuncuya gönderen satır durmalı.'], i: YER('@0:pencere')},
    'dokun-dogru': {c: ['Evet! Maden düğmesi listeye değil, pencerenin kendisine verilmiş. Rafa girmeyen, yerini de bilmez.'], i: [['@0:maden', 'fare', '11:ui.button']]},
    'dokun-yakin': {c: ['O satır rafı kuruyor, işini de doğru yapıyor. Dört düğme satırına bak, hangisi ötekiler gibi başlamıyor?'], i: [['@0:dört', 'odak', [9, 10, 11, 12]]]},
    'dokun-uzak': {c: ['Orası temiz. Dört düğme satırının başına bak. Üçü listeye giriyor, biri başka yere.'], i: [['@0:dört', 'odak', [9, 10, 11, 12]]]},
    // ---- 1. Sütun ----
    's1-dogru': {c: ['Kömür başa geçti, ötekiler kendiliğinden kaydı!', ['Yarın kırkıncı ürün gelirse de tek satır yazarsın.', null, 0.2]], i: [KUT, BAK('@0:ötekiler', 'ekmek')]},
    's1-bos': {c: ['Düğmeler hâlâ elle dizili. İlk iş, pencerede araları dört piksel olan bir sütun açmak.'], i: YER('@0:sütun')},
    's1-kendisi': {c: ['Değişkenin adı rafın içini anlatır, oraya düğme konur. Yer ve genişlik için rafın kendisini iste.'], i: YER('@0:rafın#2')},
    's1-zincir': {c: ['Sütunu açarken satırı uzatmışsın, kutuya rafın içi değil kendisi girdi. Açan satır tek başına kalsın, yerini alt satırda ver.'], i: YER('@0:açan')},
    's1-disarida': {c: ['Raf hazır, ama düğmeler hâlâ pencereye giriyor. Onları listeye koy.'], i: YER('@0:düğmeler')},
    's1-elle': {c: ['Yerleri yine elle yazıyorsun, her yeni ürün hepsini kaydırtır. Bir sütun aç, düğmeleri ona ver.'], i: YER('@0:sütun')},
    's1-genis': {c: ['Düğmeler rafta, ama rafın genişliği yok. Rafın kendisine yerini ve genişliğini yaz.'], i: YER('@0:kendisine')},
    's1-boy': {c: ['Dizildiler, ama düğmelerin yüksekliği sıfır, basılmıyor. Hepsine on sekiz piksel yükseklik ver.'], i: YER('@0:yüksekliği')},
    's1-kimlik': {c: ['Kömür rafta, ama kimliği yok ya da başka yazılmış. Türkçe harf kullanmadan komur yaz.'], i: YER('@0:kimliği')},
    's1-komur': {c: ['Dört düğme rafa yerleşti! Şimdi hepsinin üstüne Kömür satırını ekle.'], i: YER('@0:üstüne')},
    's1-eksikid': {c: ['Bir düğmenin kimliği kaybolmuş. Hangisi olduğu sonucun altında yazıyor, eski kimliğini geri ver.'], i: [['@0:sonucun', 'fare', 'denetim']]},
    's1-sira': {c: ['Hepsi rafta, ama sıra karışık. Raf eklediğin sırayla dizer, Kömür satırını en üste al.'], i: YER('@0:kömür')},
    's1-aralik': {c: ['Sıra doğru, araları farklı. Sütunu açarken parantezin içine dört yaz.'], i: YER('@0:sütunu')},
    's1-olcu': {c: ['Aralar tutmuyor, çünkü düğmelerin boyu farklı. Hepsinin yüksekliği on sekiz olsun.'], i: YER('@0:boyu')},
    's1-anchor': {c: ['Liste sağa kaymış, çünkü ortaya sol kenarı geldi. Tutma noktasını da ver, ortadan tutsun.'], i: YER('@0:tutma')},
    's1-orta': {c: ['Büyük ekranda liste ortadan kayıyor. Yeri piksel değil oran olsun, ekranın yarısı.'], i: YER('@0:yeri')},
    's1-ipucu': {c: ['Üç iş var. Sütunu aç, sütunun kendisine yer ve genişlik ver, düğmeleri içine taşı.'], i: YER('@0:sütunu')},
    's1-ipucu2': {c: ['Düğme satırlarının başı liste olacak. Yer ve genişlik silinecek, yerine yalnız yükseklik gelecek.'], i: YER('@0:düğme')},
    's1-goster': {gosteri: true, kod: B1, ortam: TEK, duzen: 'esit', c: [
      ['Sütunu açıyorum, kendisine yerini ve genişliğini veriyorum.', null, 0.2], ['En üste Kömür. Ötekiler de rafa giriyor, yalnız yükseklikle.', null, 0.2], ['Çalıştırıyorum. Beşi de sırada!', null, 0.3],
    ], i: [['@0:sütunu', 'ekle', 4, IC([SUTUN, '', YER1]).join('\n')], ['@1:kömür', 'ekle', 8, '    ' + D1S()[0]], ['@1:rafa', 'kod', C1], CAL('@2'), BAK('@2:sırada', 'yay')]},
    // ---- 2. Yükseklik ----
    's2-dogru': {c: ['Evet! Yazı çizilir, ama basılacak yer yoktur. Üstelik hata da yazmaz.']},
    's2-doldurur': {c: ['Keşke doldursaydı. Yazmadığın yüksekliği sıfır sayar. Sıfır boyundaki bir düğmenin nesi görünür?']},
    's2-hata': {c: ['Hata yazsaydı bulması kolay olurdu, ama susar. Düğmenin boyu sıfır, yazısı yerinde. Ekranda ne kalır?']},
    's2-ipucu': {c: ['Bir levhayı düşün, tahtasının boyu sıfıra indi. Üstündeki yazı duruyor. Ona basabilir misin?']},
    // ---- 3. Satır ----
    's3-dogru': {c: ['Çubuk her ekranda dipte duruyor!', ['Ekran genişlerse yazının yeri büyür, düğmeler aynı kalır.', null, 0.2]], i: [KUT, BAK('@1:düğmeler', 'al')]},
    's3-bos': {c: ['Satır açık ama yeri yok, içi de boş. Yerini vermekle başla.'], i: YER('@0:yerini')},
    's3-kendisi': {c: ['Bu ad çubuğun içini anlatır, oraya yazı ve düğme konur. Yer için çubuğun kendisini iste.'], i: YER('@0:kendisini')},
    's3-dis': {c: ['Bu parça çubuğa değil, pencereye girdi. Başına çubuğun adını yaz.'], i: YER('@0:başına')},
    's3-arti': {c: ['Bu pay toplanıyor, çubuk ekrandan dışarı büyüyor. İçeride kalması için payın önüne eksi koy.'], i: YER('@0:payın')},
    's3-yazi': {c: ['Bakiye yazısı var, ama görevdekiyle harfi harfine aynı değil. Oradan kopyalayabilirsin.'], i: YER('@0:bakiye')},
    's3-yaziyok': {c: ['Çubuk yerinde! İçine ilk olarak bakiye yazısını koy.'], i: YER('@0:içine')},
    's3-kimlik': {c: ['Düğme orada, ama kimliği yok. Al düğmesine al, Kapat düğmesine kapat yaz.'], i: YER('@0:kimliği')},
    's3-dugme': {c: ['Yazı tamam! Şimdi yanına iki düğmeyi ekle. Sırası Al, sonra Kapat.'], i: YER('@0:yanına')},
    's3-yersiz': {c: ['İçi tamam, ama çubuğun yeri yok, sol üst köşede kaldı. Kendisine yer, genişlik ve yükseklik ver.'], i: YER('@0:kendisine')},
    's3-sira': {c: ['Satır, eklediğin sırayla dizer. İlk satır bakiye, sonra Al, en sonda Kapat olmalı.'], i: YER('@0:satır')},
    's3-oran': {c: ['Satırın içinde oran geçmez, düğme bu sayıyı duymadı bile. Genişliği elli piksel olarak yaz.'], i: YER('@0:düğme')},
    's3-genislik': {c: ['Yazı ve düğmeler yeri paylaşıyor, düğmeler elli piksel değil. İki düğmeye de genişlik ver, yazıya verme.'], i: YER('@0:düğmeler')},
    's3-piksel': {c: ['Senin ekranında güzel duruyor, küçük ekranda dışarı taşıyor. Yeri ve genişliği ekrana göre ver, oran ve payla.'], i: YER('@0:yeri')},
    's3-sark': {c: ['Üst kenarı tam dibe koydun, gövdesi ekranın altında kaldı. İkinci sayı olarak eksi yirmi sekiz ekle.'], i: YER('@0:ikinci')},
    's3-anchor': {c: ['Çubuk ortadan başlayıp sağdan taşıyor. Tutma noktasını da ver, ortasından tutsun.'], i: YER('@0:tutma')},
    's3-yer': {c: ['Çubuk her ekranda dipte durmuyor. Yeri dipten yirmi sekiz yukarıda, genişliği ekrandan on altı dar olmalı.'], i: YER('@0:yeri')},
    's3-ipucu': {c: ['Çubuğun kendisine beş ayar ver. Yatayda orta, dipten eksi yirmi sekiz, genişlikte eksi on altı, yükseklik yirmi, tutma noktası orta.'], i: YER('@0:kendisine')},
    's3-ipucu2': {c: ['İçine üç satır yaz. Yazı, Al, Kapat. Genişlik yalnız düğmelerde olsun, elli piksel.'], i: YER('@0:içine')},
    's3-goster': {gosteri: true, kod: B3, ortam: TEK, duzen: 'esit', c: [
      ['Çubuğun yerini veriyorum. Dipten yirmi sekiz yukarıda, ekrandan on altı dar.', null, 0.2], ['İçine yazı ve iki düğme. Genişlik yalnız düğmelerde.', null, 0.2], ['Çalıştırıyorum. Yazı solda, düğmeler sağda!', null, 0.3],
    ], i: [['@0:çubuğun', 'ekle', 6, '    ' + YER3], ['@1:yazı', 'ekle', 7, '\n' + IC([YAZI3, AL3, KAPAT3]).join('\n')], CAL('@2'), BAK('@2:düğmeler', 'al')]},
    // ---- 4. Izgara ----
    's4-dogru': {c: ['Yirmi eşya, tek döngü! Hiçbirinin yerini hesaplamadın, hepsi kare ve sırada.'], i: [KUT]},
    's4-bos': {c: ['Vitrin hâlâ boş. Pencerede bir ızgara açmakla başla.'], i: YER('@0:ızgara')},
    's4-kendisi': {c: ['Bu ad ızgaranın içini anlatır, oraya eşya konur. Ayarları vermek için ızgaranın kendisini iste.'], i: YER('@0:kendisini')},
    's4-yazi': {c: ['Göze eşyanın adını verdin, o ise eşyanın kendisini ister. Adla bir eşya yarat, onu koy.'], i: YER('@0:adla')},
    's4-tumu': {c: ['Tek göze bütün tabloyu vermişsin. Döngünün o turundaki adı al, köşeli parantezle.'], i: YER('@0:turundaki')},
    's4-disarida': {c: ['Eşyalar ızgaraya değil, pencereye girdi, hepsi köşede üst üste. Başlarına vitrini yaz.'], i: YER('@0:başlarına')},
    's4-gozyok': {c: ['Izgara hazır! Şimdi tabloyu gezen bir döngüyle içine eşyaları koy.'], i: YER('@0:içine')},
    's4-tek': {c: ['İlk eşya vitrinde! Ötekiler için bu satırı, tabloyu gezen bir döngünün içine al.'], i: YER('@0:satırı')},
    's4-eksik': {c: ['Bazı eşyalar eksik ya da fazla. Döngü sıfırdan başlayıp tablonun sonuna kadar gitmeli.'], i: YER('@0:döngü')},
    's4-ad': {c: ['Bir göz boş kaldı, eşyanın adı tanınmadı. Başında minecraft ve iki nokta olsun.'], i: YER('@0:adı')},
    's4-items': {c: ['Dizildiler, ama ikişer ikişer. Izgaraya bir sıraya beş göz koymasını söyle.'], i: YER('@0:ızgaraya')},
    's4-bes': {c: ['Sıradaki göz sayısı tutmuyor. Beş olacak.'], i: YER('@0:beş')},
    's4-kare': {c: ['Gözlere elle ölçü verince kareleri bozuldu. O ölçüyü sil, ızgara kareyi kendisi yapar.'], i: YER('@0:ölçüyü')},
    's4-genis': {c: ['Gözler küçücük kaldı, çünkü ızgaranın genişliği yok. Kendisine yüz doksan altı piksel ver.'], i: YER('@0:genişliği')},
    's4-orta': {c: ['Vitrin ortada değil. Yatayda ekranın yarısını ver, tutma noktası da orta olsun.'], i: YER('@0:yatayda')},
    's4-izgara': {c: ['Izgarayı kapattın, ama her göz kendi başına açık duruyor. Kapatmayı gözün satırına yaz.'], i: YER('@0:kapatmayı')},
    's4-tiklanir': {c: ['Vitrin güzel! Yalnız göze basınca oyuncunun çantası açılıyor. Gözleri tıklanmaz yap.'], i: YER('@0:gözleri')},
    's4-ipucu': {c: ['Tepsiyi hatırla. Izgara aç, kendisine sıradaki göz sayısını, yerini ve genişliğini yaz. Sonra tabloyu gez.'], i: YER('@0:ızgara')},
    's4-ipucu2': {c: ['Döngünün içi tek satır. Kısa adın başına minecraft ve iki nokta ekle, eşyayı yarat, göze koy, gözü kapat.'], i: YER('@0:döngünün')},
    's4-goster': {gosteri: true, kod: B4, ortam: TEK, duzen: 'esit', c: [
      ['Izgarayı açıyorum. Sırada beş göz, genişliği yüz doksan altı, ortada.', null, 0.2], ['Tabloyu geziyorum. Her ada bir eşya, her eşyaya kapalı bir göz.', null, 0.2], ['Çalıştırıyorum. Yirmisi de yerinde!', null, 0.3],
    ], i: [['@0:ızgarayı', 'ekle', 7, '    ' + IZGARA], ['@0:sırada', 'ekle', 9, '    ' + YER4], ['@1:tabloyu', 'ekle', 10, '\n' + IC(BL(GEZ4, ESYA4)).join('\n')], CAL('@2'), ['@2:yirmisi', 'fare', 'oyun']]},
    // ---- 5. Kaydırma ----
    's5-dogru': {c: ['Kırk eşya, küçücük bir kutuda. Tekerlekle ya da parmağınla kaydır, en sonda ender incisi var!'], i: [KUT]},
    's5-bos': {c: ['Eşyalar hâlâ ekrandan taşıyor. Izgaranın üstüne, onu saracak bir sütun aç.'], i: YER('@0:ızgaranın')},
    's5-sira': {c: ['Izgarayı kutunun içine koyuyorsun, ama kutu daha aşağıda açılıyor. Kutuyu yukarı al.'], i: YER('@0:kutu')},
    's5-kendisi': {c: ['Bu ad kutunun içini anlatır. Boyut ve kaydırma kutunun kendisine yazılır, onu iste.'], i: YER('@0:kendisine')},
    's5-ui': {c: ['Kutu var, ama ızgara hâlâ pencerede, kutunun dışında duruyor. Onu kutunun içinde aç.'], i: YER('@0:onu')},
    's5-tablo': {c: ['Gözlerin sayısı kırk değil. Döngü tablonun başından sonuna kadar gitmeli.'], i: YER('@0:döngü')},
    's5-izgara': {c: ['Kaydırmayı ızgaraya yazdın. O lastik gibi uzar, hiç taşmaz, o yüzden kaymaz. Dışına bir sütun aç, kaydırma onda olsun.'], i: YER('@0:kaydırmayı')},
    's5-scrollyok': {c: ['Kutu yerinde, ama taşanı kaydırmıyor. Ayarlarının sonuna kaydırmayı ekle.'], i: YER('@0:sonuna')},
    's5-kutuyok': {c: ['Eşyalar hâlâ taşıyor, çünkü onları tutan bir kutu yok. Bir sütun aç, ızgarayı içine al.'], i: YER('@0:sütun')},
    's5-boysuz': {c: ['Kutu kayıyor! Ama ızgaranın boyu yanlış ölçülüyor. Her göze otuz altı piksel yükseklik ver.'], i: YER('@0:göze')},
    's5-boy': {c: ['Kaydırınca hâlâ görünmeyen eşya var. Kutu iki yüze yüz otuz, gözler otuz altı piksel yüksek olsun.'], i: YER('@0:kutu')},
    's5-ipucu': {c: ['İki kat düşün. Dışta kaydırılan sütun, içinde ızgara. Yer ve boyutu ızgaradan alıp sütuna ver.'], i: YER('@0:dışta')},
    's5-ipucu2': {c: ['Izgarada yalnız beş göz ayarı kalsın. Sütun iki yüze yüz otuz piksel, sonunda kaydırma. Göz satırının sonuna da yükseklik.'], i: YER('@0:ızgarada')},
    's5-goster': {gosteri: true, kod: B5, ortam: TEK, duzen: 'esit', c: [
      ['Dışarıya bir sütun açıyorum. Yer, boyut ve kaydırma ona.', null, 0.2], ['Izgarayı içine alıyorum, her göze de yükseklik.', null, 0.2], ['Çalıştırıyorum. Kırk eşya, tek kutu!', null, 0.3],
    ], i: [['@0:sütun', 'degistir', 10, 'var vitrin = ui.grid(4)', 'var kutu = ui.column(0)'], ['@0:yer', 'degistir', 12, 'vitrin.getCurrent().items(5)', 'kutu.getCurrent()'], ['@0:boyut', 'degistir', 12, '.w(196).anchor(0.5, 0)', '.wh(200, 130).anchor(0.5, 0).scroll()'], ['@1:ızgarayı', 'ekle', 12, '\n' + IC([IC5, '', BES]).join('\n')], ['@1:yükseklik', 'degistir', 20, '.enabled(false)', '.enabled(false).h(36)'], CAL('@2'), ['@2:kutu', 'fare', 'oyun']]},
    // ---- 6. Üç parça ----
    's6-dogru': {c: ['Üç parça da yerinde! Bütün mağaza pencereleri bu kalıpla kurulur.', ['En alttaki haritaya bakıyorum, o da listede.', null, 0.2]], i: [KUT, BAK('@1', 'harita')]},
    's6-bos': {c: ['Çerçeve ve başlık hazır, arası boş. Çerçevenin içinde bir sütun aç, ürünleri ona diz.'], i: YER('@0:sütun')},
    's6-kendisi': {c: ['Bu ad rafın içini anlatır. Yer, boy ve kaydırma için rafın kendisini iste.'], i: YER('@0:kendisini')},
    's6-ui': {c: ['Bu raf ekrana göre yerleşti, çerçevenin dışına çıktı. Onu pencereden değil, çerçeveden iste.'], i: YER('@0:raf')},
    's6-arti': {c: ['Bu pay toplanıyor, raf çerçeveden taşıyor. Önüne eksi koy.'], i: YER('@0:pay')},
    's6-cubuk': {c: ['Liste tamam! Şimdi çerçevenin dibine bir satır aç. İçine bakiye yazısı ve Kapat düğmesi.'], i: YER('@0:dibine')},
    's6-kimlik': {c: ['Kapat düğmesi var, kimliği eksik. Kimliğine kapat yaz, aşağıdaki kod onu arıyor.'], i: YER('@0:kimliğine')},
    's6-yazi': {c: ['Çubuk var, içi eksik. Bakiye yazısını görevdeki gibi yaz, yanına Kapat düğmesini koy.'], i: YER('@0:bakiye')},
    's6-liste': {c: ['Çubuk tamam! Şimdi arasına ürün listesi. Çerçevede bir sütun aç, tabloyu gez.'], i: YER('@0:sütun')},
    's6-id': {c: ['Ürünler listede, ama kimlikleri tutmuyor. Her düğmeye tablodaki kimliğini ver.'], i: YER('@0:düğmeye')},
    's6-kaydirma': {c: ['On iki ürün küçük ekrana sığmaz. Listenin ayarlarına kaydırmayı ekle.'], i: YER('@0:kaydırmayı')},
    's6-baslik': {c: ['Liste en tepeden başlıyor, başlığın üstüne biniyor. Yirmi dört piksel aşağıdan başlasın.'], i: YER('@0:yirmi')},
    's6-sabit': {c: ['Listenin boyu sabit piksel, ekranla büyüyüp küçülmüyor. Çerçevenin bütün boyunu ver, kırk sekiz çıkar.'], i: YER('@0:boyu')},
    's6-pay': {c: ['Liste çerçevenin bütün boyunu almış, çubuğa yer kalmadı. İkinci sayı olarak eksi kırk sekiz ekle.'], i: YER('@0:ikinci')},
    's6-dip': {c: ['Çubuk dibe inmemiş, listeyle aynı yerde duruyor. Dipten yirmi piksel yukarıya koy.'], i: YER('@0:dipten')},
    's6-boy': {c: ['Liste çubuğun üstüne taşıyor. Boyu çerçevenin tamamı, eksi kırk sekiz olsun.'], i: YER('@0:boyu')},
    's6-sark': {c: ['Çubuk çerçeveden dışarı sarkıyor. Üst kenarı dipten yirmi piksel yukarıda olmalı, yani eksi yirmi.'], i: YER('@0:üst')},
    's6-basilmaz': {c: ['Liste kayıyor, ama düğmelere basılmıyor. Yükseklik unutulmuş, on sekiz ver.'], i: YER('@0:yükseklik')},
    's6-ipucu': {c: ['Listeyi de çubuğu da çerçeveden aç. Liste yirmi dört aşağıdan başlar. Boyu çerçevenin tamamı, eksi kırk sekiz.'], i: YER('@0:listeyi')},
    's6-ipucu2': {c: ['Çubuk bir satır. Dipten yirmi yukarıda, yirmi yüksek, çerçeve kadar geniş. İçinde bakiye yazısı ve elli piksellik Kapat.'], i: YER('@0:çubuk')},
    's6-goster': {gosteri: true, kod: B6, ortam: TEK, duzen: 'esit', c: [
      ['Çerçevede bir sütun. Yirmi dört aşağıdan başlıyor, boyu kalan yer kadar, kayıyor.', null, 0.2], ['Tabloyu gezip düğmeleri diziyorum. En alta da çubuk.', null, 0.2], ['Çalıştırıyorum. Başlık üstte, çubuk altta, arası listenin!', null, 0.3],
    ], i: [['@0:sütun', 'ekle', 16, '    ' + LISTE], ['@0:yirmi', 'ekle', 17, '\n    ' + YERL], ['@1:tabloyu', 'ekle', 19, '\n' + IC(BL(GEZU, UDUGME)).join('\n')], ['@1:çubuk', 'ekle', 24, '\n' + IC(A6()).join('\n')], CAL('@2'), BAK('@2:altta', 'kapat')]},
    // ---- 7. Liste ve ayrıntı ----
    's7-dogru': {c: ['Soldan seç, sağda oku! Kılıca basıyorum.', ['Marketinin iskeleti hazır, geriye satmak kaldı.', null, 0.3]], i: [KUT, BAS('@0:kılıca', 'kilic'), BAK('@1', 'fiyat')]},
    's7-bos': {c: ['Liste hâlâ çerçevenin tamamını kaplıyor. Genişliğini yarıdan biraz az yap, sağda yer açılsın.'], i: YER('@0:genişliğini')},
    's7-ctx': {c: ['Bu değişken pencere kurulurken vardı, basılınca yok. Yazıyı açık pencereden, kimliğiyle iste.'], i: YER('@0:açık')},
    's7-kendisi': {c: ['Bu ad sütunun içini anlatır. Yeri ve genişliği için sütunun kendisini iste.'], i: YER('@0:kendisini')},
    's7-ad': {c: ['Sağ taraf eksik. Çerçevenin ortasından başlayan bir sütun aç, içine kimliği ad olan bir yazı koy.'], i: YER('@0:sütun')},
    's7-dar': {c: ['Sağ sütun geldi, ama liste hâlâ onun altına giriyor. Listeyi çerçevenin yarısından biraz dar yap.'], i: YER('@0:listeyi')},
    's7-rx': {c: ['İki sütun aynı yerden başlıyor. Sağdaki çerçevenin ortasından başlasın.'], i: YER('@0:sağdaki')},
    's7-fiyatid': {c: ['Fiyat yazısı aranıyor, bulunamıyor. O yazının kimliği eksik, fiyat yaz.'], i: YER('@0:fiyat')},
    's7-ustune': {c: ['Sağdaki sütun, soldaki düğmelerin önüne geçmiş. Ortadan başlasın, çerçevenin yarısı kadar geniş olsun.'], i: YER('@0:ortadan')},
    's7-handler': {c: ['Pencere ikiye bölündü! Şimdi basılınca ne olacağını yaz. Tabloyu gez, basılan ürünü bul, sağdaki yazıyı değiştir.'], i: YER('@0:basılınca')},
    's7-cagir': {c: ['Son basılanı soran emrin parantezleri eksik, bu yüzden hiçbir ürünle eşleşmiyor. İçi boş bir çift parantez ekle.'], i: YER('@0:emrin')},
    's7-karsi': {c: ['Basılan düğmenin kimliği gelir, görünen adı değil. Tablodaki kimlikle karşılaştır.'], i: YER('@0:kimlikle')},
    's7-hepsi': {c: ['Döngü her ürünü yazıyor, sağda hep sonuncusu kalıyor. Yalnız basılan ürünü seçen bir soru ekle.'], i: YER('@0:döngü')},
    's7-fiyat': {c: ['Adı yazdı! Altındaki fiyat yazısını da aynı yolla değiştir.'], i: YER('@0:fiyat')},
    's7-bicim': {c: ['Fiyat geldi, yazılışı tutmuyor. Fiyat, iki nokta, boşluk, sayı, boşluk, altın.'], i: YER('@0:yazılışı')},
    's7-kaysin': {c: ['Küçük ekranda son ürüne ulaşılamıyor. Listenin boyu ve kaydırması eski hâliyle kalsın.'], i: YER('@0:listenin')},
    's7-genel': {c: ['Düğmeye basılıyor, sağdaki yazı doğru değişmiyor. Kimliği basılanla aynı olan ürünün adını yaz.'], i: YER('@0:kimliği')},
    's7-ipucu': {c: ['Sağ sütun çerçevenin ortasından, listeyle aynı yükseklikten başlar. İçine kimliği ad ve fiyat olan iki yazı koy, ikisi de on iki piksel yüksek.'], i: YER('@0:sağ')},
    's7-ipucu2': {c: ['Zarı hatırla. Döngüde tek soru var, bu ürünün kimliği son basılanla aynı mı? Aynıysa iki yazıyı açık pencereden bulup değiştir.'], i: YER('@0:döngüde')},
    's7-goster': {gosteri: true, kod: B7, ortam: TEK, duzen: 'esit', c: [
      ['Listeyi daraltıyorum. Sağına, ortadan başlayan ikinci bir sütun.', null, 0.2], ['Aşağıda tabloyu geziyorum. Basılan ürünü bulunca adını ve fiyatını yazıyorum.', null, 0.2], ['Çalıştırıp elmasa basıyorum. Doksan altın!', null, 0.3],
    ], i: [['@0:listeyi', 'degistir', 19, 'rw(1)', 'rw(0.45)'], ['@0:sağına', 'ekle', 24, IC(R7()).join('\n')], ['@1:tabloyu', 'ekle', 43, IC(D7S()).join('\n')], CAL('@2'), BAS('@2:elmasa', 'elmas'), BAK('@2:doksan', 'fiyat')]},
    's8-dogru': {c: ['Pencereni gerçek oyunda da kurdun. Artık ekran büyüse de küçülse de için rahat!'], i: [['@0', 'kutla', 'gorev']]},
  },
  dene: {
    1: [
      ['s1-bos', B1], ['s1-elle', K1('', ...ELLE1(URUN1))], ['s1-kendisi', S1(YER1.replace('.getCurrent()', ''))], ['s1-zincir', K1('var liste = ui.column(4).getCurrent().rxy(0.5, 0.2).w(140).anchor(0.5, 0);', '', ...D1S())], ['s1-disarida', S1(YER1, D1S('ui'))], ['s1-genis', K1(SUTUN, '', ...D1S())], ['s1-boy', S1(YER1, D1S('liste', ''))], ['s1-komur', S1(YER1, D1S().slice(1))], ['s1-kimlik', S1(YER1, D1S().map((x) => x.replace('"komur"', '"kömür"')))], ['s1-eksikid', S1(YER1, D1S().map((x) => x.replace('.id("elma")', '')))],
      ['s1-sira', S1(YER1, [...D1S().slice(1), D1S()[0]])], ['s1-aralik', S1(YER1, D1S(), 'var liste = ui.column(10);')], ['s1-olcu', S1(YER1, D1S('liste', '.h(24)'))], ['s1-anchor', S1(YER1.replace('.anchor(0.5, 0)', ''))], ['s1-orta', S1('liste.getCurrent().xy(213, 48).w(140).anchor(0.5, 0);')], ['pencere-yok', C1.filter((x) => !x.includes('openUI'))], ['s1-ipucu', IPU], ['s1-ipucu2', IPU],
      ['s1-dogru', KOD(['var URUNLER = [["komur", "Kömür"], ["ekmek", "Ekmek"], ["elma", "Elma"], ["kilic", "Kılıç"], ["yay", "Yay"]];'], M(SUTUN, '', 'liste.getCurrent().rx(0.5).ry(0.2).w(140).anchor(0.5, 0);', '', ...BL('for (var i = 0; i < URUNLER.length; i++)', 'liste.button(URUNLER[i][1]).id(URUNLER[i][0]).h(18);')))],
    ],
    2: [['s2-doldurur', 0], ['s2-hata', 2], ['s2-ipucu', IPU], ['s2-dogru', 1]],
    3: [
      ['s3-bos', B3], ['s3-kendisi', S3(YER3.replace('.getCurrent()', ''))], ['s3-dis', S3(YER3, [YAZI3, AL3.replace('alt.', 'ui.'), KAPAT3.replace('alt.', 'ui.')])], ['s3-arti', S3(YER3.replace('-28', '28'))], ['s3-yaziyok', S3(YER3, [])], ['s3-yazi', S3(YER3, [YAZI3.replace('120', '100'), AL3, KAPAT3])], ['s3-dugme', S3(YER3, [YAZI3])], ['s3-kimlik', S3(YER3, [YAZI3, AL3.replace('.id("al")', ''), KAPAT3])], ['s3-yersiz', K3(SATIR, '', YAZI3, AL3, KAPAT3)], ['s3-sira', S3(YER3, [AL3, KAPAT3, YAZI3])],
      ['s3-oran', S3(YER3, [YAZI3, AL3.replace('w(50)', 'rw(0.12)'), KAPAT3.replace('w(50)', 'rw(0.12)')])], ['s3-genislik', S3(YER3, [YAZI3, AL3.replace('.w(50)', ''), KAPAT3.replace('.w(50)', '')])], ['s3-piksel', S3('alt.getCurrent().xy(8, 212).wh(411, 20);')], ['s3-sark', S3(YER3.replace('1, -28', '1'))], ['s3-anchor', S3(YER3.replace('.anchor(0.5, 0)', ''))], ['s3-yer', S3(YER3.replace('.ry(1, -28)', '.ry(0.5)'))], ['s3-ipucu', IPU], ['s3-ipucu2', IPU],
      ['s3-dogru', S3('alt.getCurrent().x(8).ry(1, -28).rw(1, -16).h(20);', ['alt.label("Bakiye: 120 altın").h(20).labelAnchor(0, 0.5);', 'alt.button("Al").id("al").wh(50, 20);', 'alt.button("Kapat").id("kapat").wh(50, 20);'])],
    ],
    4: [
      ['s4-bos', B4], ['s4-kendisi', S4(ESYA4, YER4.replace('.getCurrent()', ''))], ['s4-gozyok', KOD(T4, M(IZGARA, '', YER4))], ['s4-tek', KOD(T4, M(IZGARA, '', YER4, '', ESYA4.replace('ESYALAR[i]', 'ESYALAR[0]')))], ['s4-yazi', S4('vitrin.item("minecraft:" + ESYALAR[i]).enabled(false);')], ['s4-tumu', S4(ESYA4.replace('[i]', ''))], ['s4-disarida', S4(ESYA4.replace('vitrin', 'ui'))], ['s4-eksik', S4(ESYA4, YER4, GEZ4.replace('i = 0', 'i = 1'))], ['s4-ad', S4(ESYA4.replace('minecraft:', 'minecraft'))],
      ['s4-items', S4(ESYA4, YER4.replace('.items(5)', ''))], ['s4-bes', S4(ESYA4, YER4.replace('(5)', '(4)'))], ['s4-kare', S4(ESYA4.replace('(false)', '(false).h(18)'))], ['s4-genis', S4(ESYA4, YER4.replace('w(196)', 'w(60)'))], ['s4-orta', S4(ESYA4, YER4.replace('.anchor(0.5, 0)', ''))], ['s4-izgara', S4(ESYA4.replace('.enabled(false)', ''), YER4.replace(';', '.enabled(false);'))], ['s4-tiklanir', S4(ESYA4.replace('.enabled(false)', ''))], ['s4-ipucu', IPU], ['s4-ipucu2', IPU],
      ['s4-dogru', KOD(T4, M(IZGARA, '', 'vitrin.getCurrent().rx(0.5).ry(0.15).w(196).anchor(0.5, 0).items(5);', '', 'ESYALAR.forEach(function (ad) { vitrin.item(mappet.createItem("minecraft:" + ad, 1)).enabled(false); });'))],
    ],
    5: [
      ['s5-bos', B5], ['s5-izgara', K5(IZGARA, '', YER4.replace('w(196)', 'wh(200, 130)').replace(';', '.scroll();'), '', ...DON5())], ['s5-kutuyok', K5(IZGARA, '', YER4, '', ...DON5())], ['s5-ui', S5(YERK, ESYA5, IZGARA)], ['s5-kendisi', S5(YERK.replace('.getCurrent()', ''))], ['s5-sira', K5(IC5, '', BES, '', KUTU5, '', YERK, '', ...DON5())], ['s5-scrollyok', S5(YERK.replace('.scroll()', ''))], ['s5-boysuz', S5(YERK, ESYA4)], ['s5-tablo', K5(KUTU5, '', YERK, '', IC5, '', BES, '', ...BL(GEZ4.replace('i = 0', 'i = 2'), ESYA5))], ['s5-ipucu', IPU], ['s5-ipucu2', IPU],
      ['s5-dogru', K5(KUTU5, IZGARA.replace('ui.', 'kutu.'), '', YERK, BES, '', 'ESYALAR.forEach(function (ad) { vitrin.item(mappet.createItem("minecraft:" + ad)).h(36).enabled(false); });')],
    ],
    6: [
      ['s6-bos', B6], ['s6-ui', S6(L6(YERL, UDUGME, LISTE.replace('cerceve', 'ui')))], ['s6-cubuk', S6(L6(), [])], ['s6-liste', K6('', ...A6())], ['s6-kendisi', S6(L6(YERL.replace('.getCurrent()', '')))], ['s6-arti', S6(L6(YERL.replace('-48', '48')))], ['s6-kimlik', S6(L6(), A6(YERA, [YAZI3, KAPAT3.replace('.id("kapat")', '')]))], ['s6-yazi', S6(L6(), A6(YERA, [KAPAT3]))], ['s6-id', S6(L6(YERL, UDUGME.replace('.id(URUNLER[i].id)', '')))], ['s6-kaydirma', S6(L6('liste.getCurrent().y(24).rw(1).rh(1, -48);'))],
      ['s6-baslik', S6(L6(YERL.replace('.y(24)', '')))], ['s6-sabit', S6(L6(YERL.replace('rh(1, -48)', 'h(168)')))], ['s6-pay', S6(L6(YERL.replace('1, -48', '1')))], ['s6-dip', S6(L6(), A6('alt.getCurrent().rw(1).h(20);'))], ['s6-boy', S6(L6(YERL.replace('-48', '-20')))], ['s6-sark', S6(L6(), A6(YERA.replace('1, -20', '1')))], ['s6-basilmaz', S6(L6(YERL, UDUGME.replace('.h(18)', '')))], ['s6-ipucu', IPU], ['s6-ipucu2', IPU],
      ['s6-dogru', K6('', ...A6(), '', ...L6('liste.getCurrent().rx(0).y(24).rwh(1, 1).rh(1, -48).scroll();'))],
    ],
    7: [
      ['s7-bos', B7], ['s7-ad', K7([...L7()], [''])], ['s7-dar', S7(D7S(), R7(), '1')], ['s7-rx', S7(D7S(), R7(YER7.replace('.rx(0.5)', '')))], ['s7-handler', S7([''])], ['s7-kendisi', S7(D7S(), R7(YER7.replace('.getCurrent()', '')))], ['s7-ctx', S7(D7S(AYNI7, ADYAZ.replace('ctx', 'bilgi'), FIYATYAZ.replace('ctx', 'bilgi')))], ['s7-fiyatid', S7(D7S(), R7(YER7, AD7, FIYAT7.replace('.id("fiyat")', '')))], ['s7-cagir', S7(D7S(AYNI7.replace('getLast()', 'getLast')))], ['s7-karsi', S7(D7S(AYNI7.replace('.id', '.ad')))],
      ['s7-hepsi', S7(['', ...BL(GEZU, ADYAZ, FIYATYAZ)])], ['s7-fiyat', S7(D7S(AYNI7, ADYAZ))], ['s7-bicim', S7(D7S(AYNI7, ADYAZ, 'ctx.get("fiyat").label(URUNLER[i].fiyat + " altın");'))], ['s7-genel', S7(D7S(AYNI7, 'ctx.get("ad").label("Seçildi");', FIYATYAZ))], ['s7-kaysin', S7(D7S(), R7()).map((x) => x.replace('.rh(1, -24).scroll()', ''))], ['s7-ustune', S7(D7S(), ['', SAG7, '', 'bilgi.getCurrent().rx(0.3).y(24).rw(0.5);', AD7, FIYAT7])], ['s7-ipucu', IPU], ['s7-ipucu2', IPU],
      ['s7-dogru', S7(['', 'var secilen = URUNLER.filter(function (u) { return u.id === ctx.getLast(); })[0];', '', ...BL('if (secilen)', 'ctx.get("ad").label(secilen.ad);', 'ctx.get("fiyat").label("Fiyat: " + secilen.fiyat + " altın");')])],
    ],
  },
}));
