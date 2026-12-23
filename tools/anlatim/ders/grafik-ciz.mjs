// 102. ders: grafik. Boş kâğıda kutu, gölge, resim ve geçişle kart çizmek; üstüne görünmez cam (click) koymak; kartı tek kalıba alıp döngüyle dizmek; kâğıdı boşaltıp yeniden boyamak.
// Lokanta benzetmesi sürer: pencere menü kartı, handler garson, id yemeğin numarası. Yenileri: kolaj (sıra), renkli cam (saydamlık), banyo fayansı (döşeme), kurabiye kalıbı (fonksiyon), ilan panosu (removeAll).
// Gösterilerin örnekleri: trafik lambası, gün batımı tablosu, kapı zili, pul albümü. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/(?<!\p{L})al_ekmek/gu, 'al ekmek'], [/(?<!\p{L})al_/gu, 'al alt çizgi'], [/(?<!\p{L})Al_/gu, 'Al alt çizgi'], [/(?<!\p{L})kart_/gu, 'kart alt çizgi'], [/\bui\.click\b/g, 'yu ay klik'], [/\bmain\b/g, 'meyn'], [/\bid\b/g, 'aydi'], [/(?<!\p{L})acik(?!\p{L})/gu, 'açık'], [/\brect\b/g, 'rekt'], [/\bgraphics\b/g, 'grafiks'], [/\bgradient\b/g, 'gradyınt'], [/\bhoverOnly\b/g, 'havır onli'], [/\bremoveAll\b/g, 'rimuv ol'], [/\banchor\b/g, 'enkır'], [/\bMath\.floor\b/g, 'met flor'], [/\bhandler\b/g, 'hendlır'], [/(?<!\p{L})ff(?!\p{L})/gu, 'ef ef'], [/(?<!\p{L})ui(?!\p{L})/gu, 'yu ay'], [/(?<!\p{L})ctx(?!\p{L})/gu, 'ce te iks'], [/(?<!\p{L})x['’]/gu, 'iks'], [/(?<!\p{L})x(?!\p{L})/gu, 'iks'], [/(?<!\p{L})y(?!\p{L})/gu, 'ye'], [/\bMinecraft\b/g, 'Maynkraft'], [/\bmappet\.texture\b/g, 'mapet teksçır'], [/\btexture\b/g, 'teksçır'], [/(?<!\p{L})s harfi/gu, 'se harfi']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f));
const P = 'var p = c.getSubject();', AC = 'p.openUI(ui);', CTX = 'var ctx = p.getUIContext();', UI1 = 'var ui = mappet.createUI().background();', UIH = 'var ui = mappet.createUI(c, "handler").background();', KG = 'var g = ui.graphics().rxy(0.5, 0.4).wh(90, 60).anchor(0.5);', DOKU = 'mappet.texture("ahsap")';
const M = (ui, ...ic) => F('main(c)', P, ui, KG, '', ...ic, '', AC);
// 1: zemin ve şerit
const Z1 = (r = '0xff2a2b26') => `g.rect(0, 0, 90, 60, ${r});`, T1 = (r = '0xff8fce3a') => `g.rect(0, 0, 90, 3, ${r});`, Y1 = 'g.text("Ekmek", 8, 10, 0xffffff);', K1 = (...g) => M(UI1, ...g), B1 = K1(Z1('0x2a2b26'), T1('0x8fce3a'), Y1), C1 = K1(Z1(), T1(), Y1);
// 3: ahşap çerçeve
const EKMEK = 'g.text("Ekmek", 10, 10, 0xffffff);', ALTIN = 'g.text("4 altın", 10, 42, 0xffcc33);', YAZI3 = [EKMEK, ALTIN, 'g.icon("favorite", 68, 8, 0xffffcc33);'];
const GOL = 'g.shadow(0, 0, 90, 60, 0x88000000, 0x00000000, 8);', RES = `g.image(${DOKU}, 0, 0, 90, 60, 16, 16);`, GEC = 'g.gradient(4, 4, 82, 52, 0xff3a3b34, 0xff20211d);', K3 = (...g) => M(UI1, ...g, '', ...YAZI3), B3 = K3(Z1()), C3 = K3(GOL, RES, GEC);
// 4: parlama ve cam
const PAR = 'g.rect(0, 0, 90, 60, 0x33ffffff).hoverOnly();', CAM = 'ui.click().id("al_ekmek").rxy(0.5, 0.4).wh(90, 60).anchor(0.5);', SEC = 'p.send("Ekmek seçildi");', DUY = (...ic) => BL('if (ctx.getLast() === "al_ekmek")', ...ic);
const K4 = (cizim, cam, gar) => ALT(M(UIH, GOL, RES, GEC, EKMEK, ALTIN, ...cizim, ...cam.flatMap((x) => ['', x])), F('handler(c)', P, CTX, '', ...gar)), B4 = K4([], [], []), C4 = K4([PAR], [CAM], DUY(SEC));
// 5: altı kart
const URUN = ['var URUNLER = [', '    { id: "ekmek", ad: "Ekmek",  fiyat: 4,  esya: "minecraft:bread" },', '    { id: "elma",  ad: "Elma",   fiyat: 3,  esya: "minecraft:apple" },', '    { id: "et",    ad: "Biftek", fiyat: 8,  esya: "minecraft:cooked_beef" },', '    { id: "ok",    ad: "Ok",     fiyat: 2,  esya: "minecraft:arrow" },', '    { id: "kilic", ad: "Kılıç",  fiyat: 40, esya: "minecraft:iron_sword" },', '    { id: "inci",  ad: "İnci",   fiyat: 25, esya: "minecraft:ender_pearl" }', '];'];
const PAR5 = 'g.rect(0, 0, 72, 52, 0x33ffffff).hoverOnly();', AD5 = 'g.text(urun.ad, 7, 7, 0xffffff);', FI5 = 'g.text(urun.fiyat + " altın", 7, 38, 0xffcc33);', ES5 = 'ui.item(mappet.createItem(urun.esya)).xy(x + 47, y + 16).wh(20, 20).enabled(false);', CAM5 = 'ui.click().id("al_" + urun.id).xy(x, y).wh(72, 52);', RES5 = `g.image(${DOKU}, 0, 0, 72, 52, 16, 16);`;
const KART5 = (yazi = [AD5, FI5], alt = [ES5, CAM5]) => F('kart(ui, x, y, urun)', 'var g = ui.graphics().xy(x, y).wh(72, 52);', '', 'g.shadow(0, 0, 72, 52, 0x88000000, 0x00000000, 4);', RES5, 'g.gradient(3, 3, 66, 46, 0xff3a3b34, 0xff20211d);', ...yazi, PAR5, ...(alt.length ? ['', ...alt] : []));
const GEZ = 'for (var i = 0; i < URUNLER.length; i++)', BAS5 = (x = '(i % 3) * 80', y = 'Math.floor(i / 3) * 60', u = 'URUNLER[i]') => `kart(vitrin, ${x}, ${y}, ${u});`, DON5 = (s = BAS5(), gez = GEZ) => BL(gez, s), ILK5 = 'kart(vitrin, 0, 0, URUNLER[0]);';
const VIT = (boy) => [UIH, 'var vitrin = ui.layout();', '', `vitrin.getCurrent().rxy(0.5, 0.5).wh(232, ${boy}).anchor(0.5);`, ''], SON5 = 'var son = p.getUIContext().getLast();', GAR5 = (sart = 'son === "al_" + u.id', yaz = 'p.send(u.ad + " seçildi");') => ['URUNLER.forEach(function (u)', '{', ...IC(BL(`if (${sart})`, yaz)), '});'];
const K5 = (kart, diz, gar) => ALT(URUN, kart, F('main(c)', P, ...VIT(112), ...diz, '', AC), F('handler(c)', P, SON5, '', ...gar)), B5 = K5(KART5(['g.text("Ekmek", 7, 7, 0xffffff);'], []), [ILK5], []), C5 = K5(KART5(), DON5(), GAR5());
// 6: tema
const TEMA = ['var TEMA = {', '    koyu: { ust: 0xff3a3b34, alt: 0xff20211d, yazi: 0xffffffff, fiyat: 0xffffcc33 },', '    acik: { ust: 0xfffff6e0, alt: 0xffe2cfa6, yazi: 0xff6b4a22, fiyat: 0xffb05a00 }', '};'], TMS = 'return p.getStates().getString("tema") === "acik" ? "acik" : "koyu";', SOK = 'g.removeAll();';
const BOYA = (sok = [SOK]) => F('boya(g, urun, renk)', ...sok, RES5, 'g.gradient(3, 3, 66, 46, renk.ust, renk.alt);', 'g.text(urun.ad, 7, 7, renk.yazi);', 'g.text(urun.fiyat + " altın", 7, 38, renk.fiyat);', PAR5), NO = '.id("kart_" + urun.id)', KART6 = (no = NO) => F('kart(ui, x, y, urun, renk)', `var g = ui.graphics()${no}.xy(x, y).wh(72, 52);`, '', 'boya(g, urun, renk);', '', ES5, CAM5);
const YENI = 'temasi(p) === "koyu" ? "acik" : "koyu"', DEF6 = `p.getStates().setString("tema", ${YENI});`, BOY6 = 'boya(ctx.get("kart_" + u.id), u, TEMA[temasi(p)]);', TUR6 = (s = BOY6) => ['URUNLER.forEach(function (u)', '{', '    ' + s, '});'], ISI6 = [DEF6, '', ...TUR6()];
const K6 = (sok, no, isi, tms = F('temasi(p)', TMS)) => ALT(TEMA, URUN, tms, BOYA(sok), KART6(no), F('main(c)', P, ...VIT(136), ...DON5(BAS5(undefined, undefined, 'URUNLER[i], TEMA[temasi(p)]')), '', 'vitrin.button("Tema").id("tema").xy(80, 118).wh(72, 18);', AC), F('handler(c)', P, CTX, '', ...BL('if (ctx.getLast() !== "tema")', 'return;'), '', ...isi)), B6 = K6([], '', []), C6 = K6([SOK], NO, ISI6);
export const KONTROL = {1: [B1, C1], 3: [B3, C3], 4: [B4, C4], 5: [B5, C5], 6: [B6, C6]};
/** Metnin geçtiği satırın numarası */
const SAT = (l, m) => l.findIndex((x) => x.includes(m)) + 1, YAPI = (l) => IC(l).join('\n');
// ---- Gösterilerin örnekleri (karartmasız: sohbet de görünsün) ----
const UID = 'var ui = mappet.createUI();', UIDH = 'var ui = mappet.createUI(c, "handler");', KAG = (w, h, y = '0.5') => `var g = ui.graphics().rxy(0.5, ${y}).wh(${w}, ${h}).anchor(0.5);`;
// Trafik lambası
const GOVDE = (r) => `g.rect(0, 0, 40, 100, ${r});`, LAMBA = ['g.rect(10, 8, 20, 20, 0xffff4040);', 'g.rect(10, 40, 20, 20, 0x30ffcc33);', 'g.rect(10, 72, 20, 20, 0x3040ff60);'], D1 = F('main(c)', P, UID, '', AC), D1B = F('main(c)', P, UID, KAG(40, 100), '', GOVDE('0x202020'), '', AC);
// Gün batımı tablosu
const TABLO = `g.image(${DOKU}, 0, 0, 120, 80);`, GOK = 'g.gradient(6, 6, 108, 68, 0xff1d2b64, 0xffff9a4a);', TGOL = 'g.shadow(0, 0, 120, 80, 0xaa000000, 0x00000000, 8);', D3 = F('main(c)', P, UID, KAG(120, 80), '', TABLO, '', AC);
// Kapı zili
const ZCAM = 'ui.click().id("zil").rxy(0.5, 0.5).wh(80, 80);', ZPAR = 'g.rect(0, 0, 80, 80, 0x44ffffff);', D4 = ALT(F('main(c)', P, UIDH, KAG(80, 80), '', 'g.rect(0, 0, 80, 80, 0xff7a4a20);', 'g.rect(24, 16, 32, 32, 0xffffcc33);', 'g.text("Zil", 33, 60, 0xffffff);', '', AC), F('handler(c)', P, '', ...BL('if (p.getUIContext().getLast() === "zil")', 'p.send("§eDin don!");')));
// Pul albümü
const D5 = ALT(['var PUL = ["apple", "bread", "carrot", "cookie", "cake", "melon", "diamond", "emerald"];'], F('pul(ui, x, y, esya)', 'var g = ui.graphics().xy(x, y).wh(36, 36);', '', 'g.rect(0, 0, 36, 36, 0xfffff6e0);', 'g.rect(4, 4, 28, 28, 0xff6fb7d6);', '', 'ui.item(mappet.createItem("minecraft:" + esya)).wh(20, 20).enabled(false);'),
  F('main(c)', P, UID, 'var sayfa = ui.layout();', '', 'sayfa.getCurrent().rxy(0.5, 0.5).wh(156, 76).anchor(0.5);', '', ...BL('for (var i = 0; i < PUL.length; i++)', 'pul(sayfa, 0, 0, PUL[i]);'), '', AC));
// Düğmeli lamba
const YAK = 'boya(ctx.get("lamba"), "yesil");', D6 = ALT(F('boya(g, yanan)', 'g.rect(10, 8, 20, 20, yanan === "kirmizi" ? 0xffff4040 : 0x30ff4040);', 'g.rect(10, 40, 20, 20, yanan === "yesil" ? 0xff40ff60 : 0x3040ff60);'),
  F('main(c)', P, UIDH, '', 'ui.graphics().rxy(0.5, 0.4).wh(40, 68).anchor(0.5).rect(0, 0, 40, 68, 0xff202020);', '', KAG(40, 68, '0.4'), '', 'boya(g, "kirmizi");', 'ui.button("Değiştir").id("degis").rxy(0.5, 0.7).wh(80, 18).anchor(0.5);', AC), F('handler(c)', P, CTX, '', 'if (ctx.getLast() !== "degis") return;', ''));
const DEF_L = ['var yeni = p.getStates().getString("lamba") === "yesil" ? "kirmizi" : "yesil";', '', 'p.getStates().setString("lamba", yeni);', 'boya(ctx.get("lamba"), yeni);'];
const ESNEK = K3(GOL, RES.replace(', 16, 16', ''), GEC);
// ---- Dünyalar: adımların ortam satırlarıyla aynı ----
const OD = {dokular: ['ahsap']}, O6 = {...OD, oyuncular: ['Ece'], kontrol: ['paket'], paketler: [['Ece temasını değiştirsin', {tema: 2}, 'tema', 'Ece']]}, OL = {...OD, defterGoster: true};
// ---- Tahta ----
const D_ = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; }, BOS = [...D_('air', -16, 64, -8, 16, 76, 24), ...D_('grass', -16, 63, -8, 16, 63, 24)];
const ZA = (an, k) => { if (typeof an === 'number') return an + k; const [, z, e] = an.match(/^(.*?)([+-]\d+)?$/), t = +(e ?? 0) + k; return t ? `${z}${t > 0 ? '+' : ''}${t}` : z; };
const B = (y, yazi, r, an, son, punto = 130, o = {}) => ({t: 'buyuk', x: 0, w: 1920, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), ALTA = (y, l, punto) => l.map(([yazi, r, an, son], i) => B(y, yazi, r, an, son ?? l[i + 1]?.[2], punto));
const KART = (x, y, w, yazi, r, an, son, punto = 76) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi].flat(), ...(son ? {son} : {})}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o}), PARC = (y, punto, an, parcalar) => ({t: 'parcali', x: 160, y, w: 1600, punto, gir: an, goster: an, parcalar});
const TOP = (an, x, y, z, n = 14, d = 0.4, ad = 'cloud') => [an, ad, x, y, z, n, d, 0], KISI = (tur, x, z, yon, o) => ({tur, x, z, yon, ...o});
/** Harflerden duvar resmi: sol üst köşesi x, y; her harf bir yün rengi, nokta boş */
const RESIM = (l, x, y, z, R, ad = 'wool') => l.flatMap((s, j) => [...s].flatMap((h, i) => (h === '.' ? [] : [[ad, x - i, y - j, z, R[h]]])));
/** Rakamları aralıklı yazar */
const SAYI = (r) => [...r].join('\u00a0\u00a0');
/** Kolaj: arkadan öne üç kâğıt. Yandan bakınca araları görünür */
const GRI = (z) => D_('wool', -4, 64, z, 4, 72, z, 7), KALP = (z) => RESIM(['.k.k.', 'kkkkk', 'kkkkk', '.kkk.', '..k..'], 2, 71, z, {k: 14}), SERIT = (z) => D_('wool', -4, 65, z, 4, 65, z, 5), SIL = (z) => D_('air', -4, 64, z, 4, 72, z), ON3 = [0.5, -1.4, 0, 0, 4.4], YAN3 = [10, 1.6, 50, 2, 4.4];
/** Üç pencere: boyasız, renkli cam, yün */
const PENC = (x) => D_('air', x, 64, 8, x + 2, 65, 8), DOLU = (x, ad) => D_(ad, x, 64, 8, x + 2, 65, 8, 3), DUVAR = [...D_('planks', -7, 64, 8, 7, 67, 8), ...PENC(4), ...PENC(-1), ...PENC(-6)];
/** Banyo duvarı 16 x 8: fayans 4 x 4 desen */
const DESEN = ['bwwb', 'wsyw', 'wysw', 'bwwb'], RENK = {b: 11, w: 0, s: 4, y: 1}, FAYANS = (k) => RESIM(DESEN, 8 - (k % 4) * 4, 71 - Math.floor(k / 4) * 4, 10, RENK), GERGIN = Array.from({length: 16}, (_, i) => Array.from({length: 8}, (_, j) => ['wool', 8 - i, 71 - j, 10, RENK[DESEN[j >> 1][i >> 2]]])).flat();
/** Lokantanın duvarındaki kek resmi, çevresinde lambalar */
const KEK = RESIM(['..k..', 'bbbbb', 'ppppp', 'hhhhh'], 3, 68, 8, {k: 14, b: 0, p: 6, h: 12}), KENAR = (ad) => [...D_(ad, -2, 64, 8, 4, 64, 8), ...D_(ad, -2, 69, 8, 4, 69, 8), ...D_(ad, -2, 65, 8, -2, 68, 8), ...D_(ad, 4, 65, 8, 4, 68, 8)], CAMI = D_('stained_glass', -1, 65, 7, 3, 68, 7, 3), LOK = [...BOS, ...D_('planks', -9, 63, -6, 9, 63, 8), ...D_('brick_block', -9, 64, 8, 9, 71, 8), ...KENAR('redstone_lamp'), ...KEK];
/** Tepsideki kurabiye: k. sıra, üçerli */
const KUR = (k, m) => { const x = 4 - (k % 3) * 4, z = 6 - Math.floor(k / 3) * 4; return [...D_('wool', x - 1, 64, z, x + 1, 64, z, m), ...D_('wool', x, 64, z - 1, x, 64, z + 1, m), ...[[-1, -1], [1, 1], [-1, 1], [1, -1]].map(([a, b]) => ['wool', x + a, 64, z + b, m])]; }, CIP = (k) => { const x = 4 - (k % 3) * 4, z = 6 - Math.floor(k / 3) * 4; return [['wool', x - 1, 64, z, 12], ['wool', x + 1, 64, z + 1, 12], ['wool', x, 64, z - 1, 12]]; };
/** İlan panosu: her afiş bir öncekinin önüne */
const PANO = [...D_('planks', -5, 64, 9, 5, 70, 9, 1), ...D_('log', -6, 64, 9, -6, 71, 9), ...D_('log', 6, 64, 9, 6, 71, 9)], AFIS = (k, m, n) => [...D_('wool', -3, 65, 8 - k, 3, 69, 8 - k, m), ...RESIM(['.n.', 'nnn', '.n.'], 1, 68, 8 - k, {n})], SOKUK = (k) => D_('air', -3, 65, 8 - k, 3, 69, 8 - k), AFISLER = [[14, 4], [11, 0], [5, 15], [1, 11], [10, 4]];
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], CAL = (z) => [z, 'tikla', 'calistir'], UI = (z, id) => [z, 'panelbas', 'ui/' + id], UF = (z, id) => [z, 'fare', 'panel:ui/' + id], KAP = (z) => [z, 'panelbas', 'ui-kapat'], PAK = (z, n) => [z, 'panelbas', 'paket/' + n], IPU = [['ipucu']], CER = (z, id, ad, r, son) => [z, 'etiket', 'panel:ui/' + id, ad, r, son];
// ---- Denenecek yanlışların kısa yazılışı ----
const DEG = (l, ...cift) => l.map((x) => cift.reduce((y, [a, b]) => y.replace(a, () => b), x)), CIK = (l, ...at) => l.filter((x) => !at.includes(x.trim()));
/** 6. adımın handler'ında yeni işlerin yazılacağı boş satır (boya bir satır uzadıktan sonra) */
const G6 = B6.length;
export default ders(oku({
  slug: 'grafik-ciz', no: 102, seviye: 'zor', baslik: 'Kendi panelini çiz',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kod: C5, ortam: OD, duzen: 'oyun', on: 1.2, art: 0.9, c: [
      'Bu vitrini hazır parçalarla kurmadım, kendim çizdim! Altı ürün, altı ahşap kart.',
      ['Ama kodda tek bir kart yazıyor. Ötekileri döngü bastı.', null, 0.2],
      ['Elmaya basıyorum. Elma seçildi!', null, 0.3],
    ], i: [CAL(2), UF('@0:altı', 'al_ekmek'), UF('@0:ahşap', 'al_et'), UF('@1:tek', 'al_ekmek'), UF('@1:ötekileri', 'al_inci'), UI('@2:elmaya', 'al_elma'), KAP('@2:elma#2'), SOH('@2:seçildi'), ['@2:seçildi', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 6, kod: C6, ortam: O6, duzen: 'oyun', on: 0.9, art: 1.1, c: [
      'Bir de Tema düğmesi var. Basınca, altısı birden renk değiştiriyor.',
      ['Pencere kapanmadı bile. Bu kartları bugün sen çizeceksin!', null, 0.4],
    ], i: [CAL(2), UI('@0:basınca', 'tema'), UI('@1:kapanmadı', 'tema'), ['@1:sen', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Şimdiye kadar hazır parçalar kullandın. Düğme, yazı, liste. Hepsi de aynı mavi!',
      'Bugün eline boş bir kâğıt veriyorum. Kartını çizecek, dokununca çalıştıracaksın. Altı ürünü tek kalıptan basacak, rengini yerinde değiştireceksin.',
    ], perde: {gorsel: GIRIS(102, 'Zor', 'Kendi panelini çiz', [['Boş kâğıda çiz', '@1:kâğıt'], ['Dokununca çalışsın', '@1:dokununca'], ['Tek kalıp, altı kart', '@1:altı'], ['Yerinde yeniden boya', '@1:rengini']])}},
    // ---- 1: kâğıda ilk kutu ----
    {ad: 'kolaj', kisim: 'anlat', bolum: 'Kâğıda ilk kutu', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Kolaj yaptın mı hiç? Gri kâğıdı koydun, üstüne bir kalp yapıştırdın, bir de yeşil şerit.',
      'Yandan bakalım. Son yapışan hep en önde durur.',
      'Sıra ters olsaydı? Gri kâğıt kalbin üstüne gelirdi. Kalp hâlâ orada, ama göremezsin.',
      'Mappet de böyle çizer. Kodda alttaki satır, ekranda üstte durur.',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 690, 'Kolaj', {bak: [[0, ...ON3], ['@1', ...ON3], ['@1:yandan+14', ...YAN3], ['@2', ...YAN3], ['@2:sıra+12', ...ON3], ['@2:hâlâ', ...ON3], ['@2:orada+8', ...YAN3], ['@3', ...YAN3], ['@3:böyle+12', ...ON3]], canlilar: [],
        ek: [[0, [...BOS, ...GRI(10)]], ['@0:kalp', KALP(9)], ['@0:şerit', SERIT(8)], ['@2:sıra', [...SIL(8), ...SIL(9), ...SIL(10), ...KALP(10)]], ['@2:gri', GRI(9)], ['@3', [...SIL(9), ...SIL(10), ...GRI(10)]], ['@3:alttaki', KALP(9)], ['@3:üstte', SERIT(8)]],
        parcacik: [TOP('@0:kalp', 0.5, 69, 8.6, 20, 0.9), TOP('@0:şerit', 0.5, 65.6, 7.6, 20, 1.2), TOP('@1:önde', 0.5, 65.8, 7.4, 14, 1, 'happyVillager'), TOP('@2:gri', 0.5, 68, 8.6, 26, 1.4), TOP('@2:orada', 0.5, 71, 11.4, 10, 0.5, 'angryVillager'), TOP('@3:üstte', 0.5, 65.6, 7.6, 20, 1.2, 'happyVillager')]}),
      ...ALTA(800, [['Boş bir kâğıt', 'mavi', 8], ['Üstüne kalp', 'pembe', '@0:kalp'], ['Üstüne şerit', 'yesil', '@0:şerit'], ['Son yapışan en önde', 'yesil', '@1:son'], ['Sıra ters olsaydı?', 'sari', '@2'], ['Kalp arkada kaldı', 'pembe', '@2:kalp'], ['Alttaki satır, üstte durur', 'yesil', '@3:alttaki']], 140),
    ]}},
    {ad: 'lamba1', gosteri: true, adim: 1, kod: D1, ortam: {}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Pencerem bomboş. İçine bir trafik lambası çizeceğim. graphics bana bir kâğıt açar.',
      ['Gövdesi bir kutu. Yeri, ölçüsü, bir de rengi. Sıfır sıfır, kâğıdın sol üst köşesidir, ekranın değil.', null, 0.2],
      ['Çalıştırıyorum. Hata yok, ama lamba da yok! Boya nereye gitti?', null, 0.4],
    ], i: [['@0:graphics', 'ekle', 4, '    ' + KAG(40, 100)], ['@1:kutu', 'ekle', 6, '    ' + GOVDE('0x202020') + '\n'], ['@1:sıfır', 'fare', '7:0, 0'], ['@1:sol', 'fare', '5:wh(40'], CAL('@2'), ['@2:lamba', 'fare', 'oyun'], ['@2:boya', 'fare', '7:0x202020']]},
    {ad: 'cam', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Cevap boyada saklı. Üç pencerem var, üçünün de ardında bir domuz.',
      'Birincide boya yok, domuz apaçık. İkincisi renkli cam. Boyayı da görüyorsun, domuzu da. Üçüncüsü tam boyalı, domuz kayboldu!',
      'Renk kodunun en başındaki iki hane bunu söyler. Sıfır sıfır boya yok, seksen yarı saydam, ff tam boya.',
      'Ben o iki haneyi hiç yazmadım. Mappet de sıfır sıfır saydı.',
    ], perde: {gorsel: [
      OYUN(330, 24, 1260, 500, 'Üç pencere', {bak: [[0, 0.5, 2.7, 0, 15, 2.3]], canlilar: [KISI('pig', 6.4, 9.7, 160), KISI('pig', 0.5, 9.7, 200), KISI('pig', -5.4, 9.7, 200)], ek: [[0, [...BOS, ...DUVAR]], ['@1:ikincisi', DOLU(-1, 'stained_glass')], ['@1:üçüncüsü', DOLU(-6, 'wool')]],
        parcacik: [TOP('@1:apaçık', 5.4, 65, 7.4, 8, 0.4, 'happyVillager'), TOP('@1:ikincisi', 0.5, 65, 7.4, 16, 0.6), TOP('@1:üçüncüsü', -4.5, 65, 7.4, 16, 0.6)]}),
      B(530, '00', 'mavi', '@1:birincide', undefined, 96, {x: 530, w: 280}), B(530, '80', 'sari', '@1:ikincisi', undefined, 96, {x: 820, w: 280}), B(530, 'ff', 'pembe', '@1:üçüncüsü', undefined, 96, {x: 1110, w: 280}),
      B(780, 'Boya nereye gitti?', 'sari', 8, '@1', 130), B(780, 'Ne kadar boya?', 'mavi', '@1', '@2-8', 130),
      PARC(660, 100, '@2', [['0x'], ['ff', 'saydamlık', '@2:başındaki', 'pembe'], ['8f', 'kırmızı', '@2:başındaki+10', 'turuncu'], ['ce', 'yeşil', '@2:başındaki+16', 'yesil'], ['3a', 'mavi', '@2:başındaki+22', 'mavi']]),
    ]}},
    {ad: 'lamba2', gosteri: true, adim: 1, kod: D1B, ortam: {}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Gövdenin rengine baştan ff ekliyorum. İşte gövde, simsiyah!',
      ['Şimdi üç lamba. Kırmızı tam boyalı. Ötekilerin başı otuz, çok saydam. Sönük dursunlar.', null, 0.2],
      ['Kırmızı yanıyor, dur!', null, 0.4],
    ], i: [['@0:ff', 'degistir', 7, '0x', '0xff'], CAL('@0:işte'), ['@1:lamba', 'ekle', 7, IC(LAMBA).join('\n')], ['@1:tam', 'fare', '8:0xff'], ['@1:otuz', 'fare', '9:0x30'], CAL('@2'), ['@2:yanıyor', 'kutla', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Çalıştır, kartta yalnız yazı görünecek.',
      'Zemini de üstteki yeşil şeridi de tam boyalı yap. Yazının rengi kalsın, Minecraft yazıyı yine çizer.',
    ], i: [['@0:çalıştır', 'fare', 'calistir'], ['@1:zemini', 'isaret', '7:0x2a2b26', '@1:şeridi'], ['@1:şeridi', 'isaret', '8:0x8fce3a', '@1:yazının'], ['@1:yazının', 'fare', '9:0xffffff']]},
    // ---- 2: yazı nereye gitti ----
    {ad: 'soru', bolum: 'Küçük bir soru', soru: 2, duzen: 'soru', c: ['Bir arkadaşın bu kartı çizdi. Kutu görünüyor, yazı görünmüyor. Hata da yok. Kolajı hatırla, yazı nereye gitti?']},
    // ---- 3: ahşap çerçeve ----
    {ad: 'fayans', bolum: 'Ahşap çerçeve', gosteri: true, adim: 3, kod: B3, ortam: OD, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Banyonun duvarını kaplayacaksın. Elinde küçücük, desenli bir fayans var.',
      'Onu çekiştirip bütün duvara yayarsan ne olur? Kocaman bir leke!',
      'Fayansçı öyle yapmaz. Aynısını yan yana döşer, desen de güzel kalır.',
      'Resim de böyle. Sona on altı, on altı yazarsın. Yani, resmin kendisi on altıya on altı. Mappet de onu döşer.',
    ], perde: {gorsel: [
      OYUN(330, 30, 1260, 660, 'Banyo', {bak: [[0, 0.5, -2.6, 0, 1, 2.8]], canlilar: [KISI('villager', 6.8, 3.4, 215, {ad: 'Fayansçı', bas: '@2', salla: ['@2:aynısını', '@2:döşer', '@3:döşer']})],
        ek: [[0, [...BOS, ...D_('stonebrick', -8, 64, 11, 9, 72, 11), ...D_('planks', -9, 63, 0, 10, 63, 11), ...FAYANS(5)]], ['@1:yayarsan', GERGIN], ['@2', D_('air', -7, 64, 10, 8, 71, 10)], ...Array.from({length: 8}, (_, k) => [`@2:aynısını+${k * 7}`, FAYANS(k)])],
        parcacik: [TOP('@0:fayans', 2.5, 66, 9.4, 14, 0.7, 'happyVillager'), TOP('@1:yayarsan', 0.5, 68, 9.2, 40, 2.4), TOP('@1:leke', 0.5, 68, 9.2, 24, 1.8, 'angryVillager'), TOP('@2:güzel', 0.5, 68, 9.2, 24, 2, 'happyVillager')]}),
      ...ALTA(790, [['Küçücük bir fayans', 'mavi', 8], ['Çekiştirirsen leke olur', 'pembe', '@1:çekiştirip'], ['Yan yana döşe', 'yesil', '@2', '@3-8']], 140), PARC(780, 66, '@3', [['g.image(resim, 0, 0, 90, 60, '], ['16, 16', 'resmin kendi ölçüsü', '@3:sona', 'yesil'], [')']]),
    ]}},
    {ad: 'tablo', gosteri: true, adim: 3, kod: D3, ortam: OD, duzen: 'esit', on: 0.5, art: 1, c: [
      'Gün batımı tablosu yapıyorum. Ahşap resmini bütün kâğıda serdim. Bak, nasıl esnedi!',
      ['Sonuna on altı, on altı. Şimdi tahta tahta oldu.', null, 0.2],
      ['İçine gökyüzü. gradient üstteki renkten alttakine yavaşça geçer. Kenardan altı piksel içeride, o yüzden eni de boyu da on iki eksik.', null, 0.2],
      ['Bir de gölge. Ortasının rengi, silinip gittiği renk, taştığı yer. En başa yazıyorum, çünkü altta kalacak.', null, 0.2],
      ['İşte, tablo duvara asıldı!', null, 0.4],
    ], i: [CAL('@0:ahşap'), ['@0:esnedi', 'fare', 'oyun'], ['@1', 'degistir', 7, '80)', '80, 16, 16)'], CAL('@1:şimdi'), ['@2', 'ekle', 7, '    ' + GOK], ['@2:üstteki', 'fare', '8:0xff1d2b64'], ['@2:alttakine', 'fare', '8:0xffff9a4a'], ['@2:kenardan', 'fare', '8:6, 6'], ['@2:eni', 'fare', '8:108, 68'], ['@3', 'ekle', 6, '    ' + TGOL], ['@3:ortasının', 'fare', '7:0xaa000000'], ['@3:silinip', 'fare', '7:0x00000000'], ['@3:taştığı', 'fare', '7:8)'], CAL('@4'), ['@4:asıldı', 'kutla', 'oyun']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Düz zemini kaldır, yerine sırayla gölge, ahşap resmi ve geçiş çiz.',
      'Geçiş dört kenardan dört piksel içeride olsun, iki rengi görevde yazıyor. Yazılara dokunma, en üstte kalsınlar.',
    ], i: [['@0:zemini', 'isaret', '7:g.rect(', '@1'], GOR('@1:rengi'), ['@1:yazılara', 'fare', '9:g.text']]},
    {ad: 'dokun', gosteri: true, adim: 3, kod: ESNEK, ortam: OD, duzen: 'esit', c: ['Bir arkadaşının çerçevesi bulanık bir leke olmuş. Suçlu satır hangisi? Üstüne dokun.'], i: [CAL('@0'), ['@0:leke', 'fare', 'oyun']],
      dokun: {dogru: ['8:g.image('], yakin: ['9:g.gradient(', '7:g.shadow('], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    // ---- 4: dokununca ----
    {ad: 'cam4', bolum: 'Dokununca çalışsın', gosteri: true, adim: 4, kod: B4, ortam: OD, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Lokantanın duvarına bir kek resmi çizdin. Müşteri resme dokunuyor, garson hiç oralı değil. Resim, yalnız resimdir.',
      'Önüne numaralı, görünmez bir cam koy. Şimdi cama dokununca, garsonun haberi oluyor.',
      'Bir de el yaklaşınca çevresi parlasın. Müşteri anlasın, buna basılır!',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 690, 'Lokanta', {bak: [[0, 0.5, -2, 0, 0, 2.5]], canlilar: [KISI('villager', -5.4, 6, 175, {ad: 'Garson', yol: [[0, -5.4, 6], ['@1:garsonun', -5.4, 6], ['@1:oluyor', -2.6, 4.4]], salla: ['@1:oluyor', '@2:basılır']}), KISI('player', 4.8, 4.4, 20, {ad: 'Müşteri', yol: [[0, 4.8, 4.4], ['@0:müşteri', 4.8, 4.4], ['@0:resme', 3.6, 5.8], ['@1:oluyor', 3.6, 5.8], ['@2', 5.4, 4], ['@2:el', 5.4, 4], ['@2:yaklaşınca', 3.6, 5.8]], salla: ['@0:dokunuyor', '@0:hiç', '@1:dokununca', '@2:basılır']})],
        ek: [[0, LOK], ['@1:cam', CAMI], ['@2:parlasın', KENAR('lit_redstone_lamp')]], parcacik: [TOP('@0:dokunuyor', 2, 66.4, 7, 8, 0.3), TOP('@0:değil', -5.4, 66.4, 5.6, 8, 0.3, 'angryVillager'), TOP('@1:cam', 1, 66.5, 6.6, 26, 1.2), TOP('@1:dokununca', 2, 66.4, 6.4, 14, 0.5, 'happyVillager'), TOP('@1:haberi', -5.4, 66.4, 5.6, 10, 0.4, 'happyVillager'), TOP('@2:parlasın', 1, 66.5, 6.4, 24, 1.6, 'happyVillager')]}),
      ...ALTA(800, [['Resme dokunulmaz', 'pembe', 8], ['Önüne cam: ui.click()', 'mavi', '@1'], ['Garson duydu!', 'yesil', '@1:haberi'], ['El yaklaşınca parla', 'sari', '@2']], 140),
    ]}},
    {ad: 'zil', gosteri: true, adim: 4, kod: D4, ortam: OD, duzen: 'esit', on: 0.5, art: 1, c: [
      'Bir kapı zili çizdim, garson da hazır. Basıyorum. Ses yok, çünkü kâğıt tıklanmaz.',
      ['Üstüne bir cam koyuyorum. Kimliği zil, ölçüsü kâğıtla aynı.', null, 0.2],
      ['Camın yerini göstereyim. Kaymış! Kâğıt ortalı, cam değil. anchor onu da ortalar.', null, 0.2],
      ['Şimdi tam üstünde. Basıyorum. Din don!', null, 0.3],
      ['Bir de parlama. En son, çok saydam beyaz bir kutu. Ama bu hep parlak!', null, 0.3],
      ['Sonuna hoverOnly yazıyorum. Söndü. Artık yalnız fare üstündeyken yanar.', null, 0.4],
    ], i: [CAL('@0'), ['@0:garson', 'fare', '20:p.send'], ['@0:basıyorum', 'tikla', 'oyun'], ['@1', 'ekle', 10, '    ' + ZCAM + '\n'], CAL('@2'), CER('@2:göstereyim', 'zil', 'cam', 'mavi', '@2:anchor'), ['@2:anchor', 'degistir', 11, ');', ').anchor(0.5);'], CAL('@3'), CER('@3:tam', 'zil', 'cam', 'yesil', '@3:don'), UI('@3:basıyorum', 'zil'), SOH('@3:din'), ['@3:don', 'kutla', 'sohbet'], ['@4:son', 'ekle', 9, '    ' + ZPAR], CAL('@4:ama'), ['@4:hep', 'fare', 'oyun'], ['@5', 'degistir', 10, ');', ').hoverOnly();'], CAL('@5:söndü'), UF('@5:fare', 'zil')]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. En son şekil, kartı kaplayan saydam beyaz bir kutu olsun, yalnız fare gelince görünsün. Kartın tam üstüne de camı koy.',
      'Basılınca Ekmek seçildi yazsın. Çalıştırınca fareni karta götür, parlayacak. Telefondaysan, karta dokunman yeter.',
    ], i: [['@0:son', 'isaret', '11:g.text(', '@1'], ['@0:camı', 'fare', '13:p.openUI'], ['@1:basılınca', 'isaret', '19:var ctx']]},
    // ---- 5: altı kart ----
    {ad: 'kalip', bolum: 'Tek kalıp, altı kart', gosteri: true, adim: 5, kod: B5, ortam: OD, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Altı kurabiye yapacaksın. Hepsini elinle mi oyarsın? Bir kalıbın olsun, bas geç!',
      'Fonksiyon da kalıptır. Nereye basacağını söylersin, bir de üstüne ne koyacağını.',
      'Peki nereye? Sıra numarasını üçe böl. Kalan, kaçıncı sütun. Sıfır, bir, iki, yine sıfır, bir, iki.',
      'Bölümün tam kısmı, kaçıncı satır. Math.floor küsuratı atar.',
    ], perde: {gorsel: [
      OYUN(330, 30, 1260, 640, 'Tepsi', {bak: [[0, 0.5, -3, 0, 55, 8.6]], canlilar: [], ek: [[0, [...BOS, ...D_('stone', -6, 63, 0, 6, 63, 9), ...D_('quartz_block', -6, 63, 0, 6, 63, 9)]], ...Array.from({length: 6}, (_, k) => [`@0:kalıbın+${k * 7}`, KUR(k, 4)]), ...Array.from({length: 6}, (_, k) => [`@1:üstüne+${k * 5}`, CIP(k)]),
          ...[0, 1, 2].map((s) => [['@2:sıfır', '@2:bir', '@2:iki'][s], [11, 3, 9].slice(s, s + 1).flatMap((m) => [...KUR(s, m), ...KUR(s + 3, m)])]), ['@3', [0, 1, 2, 3, 4, 5].flatMap((k) => KUR(k, 4))], ['@3:satır', [0, 1, 2].flatMap((k) => KUR(k, 5))], ['@3:satır+16', [3, 4, 5].flatMap((k) => KUR(k, 1))]],
        parcacik: Array.from({length: 6}, (_, k) => TOP(`@0:kalıbın+${k * 7}`, 4.5 - (k % 3) * 4, 65.2, 6.5 - Math.floor(k / 3) * 4, 10, 0.6))}),
      ...ALTA(790, [['Altısını tek tek mi?', 'sari', 8], ['Tek kalıp, bas geç', 'yesil', '@0:kalıbın'], ['Fonksiyon = kalıp', 'mavi', '@1'], ['Kaçıncı kalıp? Üçe böl', 'sari', '@2', '@2:kalan-8']], 140),
      KART(330, 730, 600, 'i % 3', 'mavi', '@2:kalan'), B(745, SAYI('012012'), 'mavi', '@2:kalan', undefined, 92, {x: 960, w: 640}), KART(330, 900, 610, 'Math.floor(i / 3)', 'turuncu', '@3:satır', undefined, 52), B(905, SAYI('000111'), 'turuncu', '@3:satır', undefined, 92, {x: 960, w: 640}),
    ]}},
    {ad: 'pul', gosteri: true, adim: 5, kod: D5, ortam: OD, duzen: 'esit', on: 0.5, art: 1, c: [
      'Pul albümüm. Sekiz pul, dört sütun. Kalıp hazır, döngü sekiz kez basıyor. Ama tek pul var, hepsi üst üste!',
      ['Sütun, kalan çarpı kırk. Satır, bölüm çarpı kırk. Merdiven oldu! Çünkü bir bölü dört, küsuratlı.', null, 0.2],
      ['Küsuratı atıyorum. Satırlar düzeldi.', null, 0.2],
      ['Eşyalar ise ilk pulda yığılmış. Onlar kâğıdın içinde değil, ayrı parçalar. x ile y onlara da lazım.', null, 0.3],
      ['İşte, albüm tamam!', null, 0.4],
    ], i: [CAL('@0:dört'), ['@0:üst', 'fare', '23:0, 0'], ['@1', 'degistir', 23, '0, 0', '(i % 4) * 40, (i / 4) * 40'], CAL('@1:merdiven'), ['@1:bölü', 'fare', '23:(i / 4)'], ['@2', 'degistir', 23, '(i / 4)', 'Math.floor(i / 4)'], CAL('@2:satırlar'), ['@3:eşyalar', 'fare', '10:ui.item'], ['@3:x', 'degistir', 10, '.wh(20, 20)', '.xy(x + 8, y + 8).wh(20, 20)'], CAL('@4'), ['@4:tamam', 'kutla', 'oyun']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Kalıba ürünün adını, fiyatını, eşyasını ve camını koy. Eşyayla cama yer vermeyi unutma.',
      'Altı ürünü döngüyle diz. Üç sütun, arası seksen, satır arası altmış. Basılan ürünün adını da sohbete yaz.',
    ], i: [['@0:kalıba', 'isaret', '17:g.text("Ekmek"', '@1'], ['@1:altı', 'isaret', '29:kart(vitrin', '@1:basılan'], ['@1:basılan', 'isaret', '37:var son']]},
    // ---- 6: tema ----
    {ad: 'afis', bolum: 'Yerinde yeniden boya', gosteri: true, adim: 6, kod: B6, ortam: O6, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'İlan panosuna yeni bir afiş asılıyor. Eskisini sökmemişler. Bir tane daha, bir tane daha.',
      'Önden bakınca sorun yok. Bir de yandan bak, pano ne kadar kalınlaştı!',
      'Eskileri sök, yenisini sonra as. Kâğıtta bunun adı removeAll. Kâğıt bir anda boşalır.',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 690, 'İlan panosu', {bak: [[0, 0.5, -3.4, 0, 1, 3], ['@1:sorun', 0.5, -3.4, 0, 1, 3], ['@1:yandan+12', 10, 3, 72, 2, 3], ['@2:sök+10', 10, 3, 72, 2, 3], ['@2:sonra', 0.5, -3.4, 0, 1, 3]], canlilar: [],
        ek: [[0, [...BOS, ...PANO, ...AFIS(0, ...AFISLER[0])]], ['@0:yeni', AFIS(1, ...AFISLER[1])], ['@0:sökmemişler', AFIS(2, ...AFISLER[2])], ['@0:bir#2', AFIS(3, ...AFISLER[3])], ['@0:bir#3', AFIS(4, ...AFISLER[4])], ['@2:sök', [0, 1, 2, 3, 4].flatMap(SOKUK)], ['@2:as', AFIS(0, 4, 14)], ['@2:boşalır', SOKUK(0)]],
        parcacik: [...['@0:yeni', '@0:sökmemişler', '@0:bir#2', '@0:bir#3'].map((an, i) => TOP(an, 0.5, 67, 6.6 - i, 18, 1)), TOP('@1:kalınlaştı', 0.5, 70.4, 5.5, 14, 1, 'angryVillager'), TOP('@2:sök', 0.5, 67, 5.5, 50, 1.6), TOP('@2:as', 0.5, 67, 7.2, 18, 1, 'happyVillager'), TOP('@2:boşalır', 0.5, 67, 7.4, 26, 1.2)]}),
      ...ALTA(800, [['Yeni afiş, eskisinin üstüne', 'mavi', 8], ['Önden sorun yok', 'yesil', '@1'], ['Yandan kalınlaşmış!', 'pembe', '@1:yandan'], ['Eskiyi sök, sonra as', 'sari', '@2'], ['g.removeAll();', 'yesil', '@2:kâğıtta']], 136),
    ]}},
    {ad: 'lamba6', gosteri: true, adim: 6, kod: D6, ortam: OL, duzen: 'esit', on: 0.5, art: 1, c: [
      'Lamba bu kez düğmeyle yeşile dönecek. Boyama işi bir fonksiyonda. Kâğıdı ve yanacak rengi dışarıdan alıyor.',
      ['Pencere açıkken kâğıdı bulmak için ona bir kimlik lazım. Basılınca o kâğıdı alıp yeşile boyuyorum.', null, 0.2],
      ['İkisi birden yandı! Eski kırmızı kâğıtta kalmış.', null, 0.3],
      ['Boyamadan kâğıdı boşaltıyorum. Şimdi yalnız yeşil.', null, 0.2],
      ['Ama kırmızıya hiç dönmez. O yüzden rengi oyuncunun defterine yazıyorum. Yeşilse kırmızı, değilse yeşil.', null, 0.2],
      ['Yeşil, kırmızı! Defter senin, başkasınınki değişmez.', null, 0.4],
    ], i: [CAL('@0:düğmeyle'), ['@0:fonksiyonda', 'fare', '1:boya(g'], ['@0:yanacak', 'fare', '1:yanan'], ['@1:kimlik', 'degistir', 14, 'ui.graphics()', 'ui.graphics().id("lamba")'], ['@1:alıp', 'ekle', 27, '    ' + YAK], CAL('@2-16'), UI('@2:birden', 'degis'), ['@2:kalmış', 'fare', '3:g.rect'], ['@3:boşaltıyorum', 'ekle', 2, '    ' + SOK], CAL('@3:şimdi'), UI('@3:yeşil', 'degis'), ['@4:defterine', 'degistir', 29, YAK, DEF_L[0]], ['@4:yeşilse', 'ekle', 29, IC(DEF_L.slice(1)).join('\n')], CAL('@5'), UI('@5:yeşil+16', 'degis'), UI('@5:kırmızı+22', 'degis'), [ '@5:defter', 'fare', 'defter']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. Boya, işe kâğıdı boşaltarak başlasın. Her kâğıda da bir kimlik ver. kart_ yaz, sonuna ürünün kimliğini ekle.',
      'Tema düğmesi defterdeki temayı çevirsin, sonra altı kâğıdı yeniden boyasın. Defter oyuncunun olsun, Ece kendi temasında kalsın.',
    ], i: [['@0:boya', 'isaret', '22:g.image(', '@0:her'], ['@0:her', 'isaret', '31:ui.graphics()', '@1'], ['@1:düğmesi', 'isaret', '63:return;'], ['@1:ece', 'fare', 'panel:paket/0']]},
    // ---- Kendi oyununda ----
    {ad: 'sira7', bolum: 'Kendi oyununda yap', gorev: 7, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi dünyana geç. On altıya on altı küçük bir resim çiz, Dokular bölümüne ahsap adıyla yükle, sonra altı kartı çalıştır.',
      'Fareni kartların üstünde gezdir, yalnız altındaki parlasın. Yaptıkça işaretle.',
    ], i: [['@0:resim', 'fare', 'madde-0'], ['@0:çalıştır', 'fare', 'madde-1'], ['@1:fareni', 'fare', 'madde-4'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kod: C6, ortam: O6, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Kutunun rengi ff ile başlar, unutursan görünmez. Sonra çizilen üstte durur.',
      'Çizim tıklanmaz, üstüne cam koyarsın. Kartı bir kere çiz, döngüyle diz. Yeniden boyarken kâğıdı boşalt.',
    ], perde: {gorsel: OZET([['Kutunun rengi ff ile başlar', '@0:kutunun'], ['Sonra çizilen üstte durur', '@0:sonra'], ['Çizimin üstüne cam: click', '@1:çizim'], ['Bir kere çiz, döngüyle diz', '@1:kartı'], ['Boyamadan kâğıdı boşalt', '@1:yeniden']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Artık panelini kendin çiziyorsun, eline sağlık! Yalnız bir kusuru var, pencere açıkken oyuncu yürüyemiyor. Sıradaki derste ekrana, koşarken de duran bir gösterge koyacağız.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {hata: true, kod: '\\bOx', ad: 's1-harfo', yer: '~Ox'}, {hata: true, neden: '"ff[0-9a-f]+" is not defined', ad: 's1-sifirx', yer: '~, ff'}, {hata: true, kod: '["\']#', ad: 's1-kare', yer: '~#'}, {hata: true, kod: '0xff +[0-9a-f]', ad: 's1-bosluk', yer: '~0xff '}, {hata: true, neden: '"g" is not defined', ad: 's1-kagit', yer: '~g.rect'},
        {neden: '^Kartın ortasında', kod: 'rect\\( *0x', ad: 's1-olcu', yer: '~rect(0x'}, {neden: '^Kartın ortasında', kod: '60, *0xff *\\)', ad: 's1-yalnizff', yer: '~0xff)'}, {neden: '^Kartın ortasında', kod: '60, *0x2a2b26 *\\)[\\s\\S]*3, *0xff8fce3a', ad: 's1-zemin', yer: '~0x2a2b26', iyi: true}, {neden: '^Kartın ortasında', ad: 's1-bos', yer: '~g.rect('},
        {neden: 'rengi 0x\\w{6}ff okundu|0x8fce3aff görünüyor', ad: 's1-sonda', yer: '~ff)'}, {neden: 'rengi 0x[0-9a-e]\\w{7} okundu', ad: 's1-yari', yer: '~g.rect('}, {neden: '^Zeminin rengi', ad: 's1-renk', yer: '~g.rect('},
        {neden: '^Kartın üst', kod: '3, *0x8fce3a *\\)', ad: 's1-serit', yer: '~0x8fce3a', iyi: true}, {neden: '^Kartın üst', kod: '90, *3,[\\s\\S]*90, *60, *0x', ad: 's1-seritonce', yer: '~90, 3,'}, {neden: '^Kartın üst', ad: 's1-renk', yer: '~90, 3,'}, {neden: '^Ekmek yazısının', ad: 's1-once', yer: '~g.text('},
      ],
    },
    2: {soru: ['s2-ff', 's2-golge', 's2-dogru', 's2-tasma'], ipucu: ['s2-ipucu']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {hata: true, neden: '"ahsap" is not defined', ad: 's3-tirnak', yer: '~ahsap'}, {hata: true, neden: '"texture" is not defined', ad: 's3-mappet', yer: '~texture('}, {hata: true, neden: 'g\\.shadow 3 ya da', ad: 's3-golgebilgi', yer: '~g.shadow('}, {hata: true, neden: 'g\\.gradient 2 ya da', ad: 's3-gecisbilgi', yer: '~g.gradient('},
        {neden: '^Kartın kenarında[^\\n]*rect', yok: 'g\\.(?:shadow|image|gradient)', ad: 's3-bos', yer: '~g.rect('}, {neden: '^Kartın kenarında[^\\n]*rect', ad: 's3-zemin', yer: '~g.rect('}, {neden: '^Kartın kenarında[^\\n]*gradient', ad: 's3-tam', yer: '~g.gradient('}, {neden: '^Kartın kenarında', kod: 'g\\.image', ad: 's3-golgeson', yer: '~g.shadow('}, {neden: '^Kartın kenarında', ad: 's3-resim', yer: '~g.gradient(', iyi: true},
        {neden: '^Resmin adresi', kod: 'image\\( *["\']', ad: 's3-adres', yer: '~g.image('}, {neden: '^Resmin adresi', ad: 's3-ad', yer: '~texture('}, {neden: '^Resim \\d', kod: 'image\\([^\\n]*0, *0, *90, *60 *\\)', ad: 's3-esner', yer: '~60)'}, {neden: '^Resim \\d', ad: 's3-olcu', yer: '~g.image('},
        {neden: '^Kartın gölgesi', yok: 'g\\.shadow', ad: 's3-golge', yer: '~g.image(', iyi: true}, {neden: '^Kartın gölgesi', ad: 's3-golgesoluk', yer: '~g.shadow('}, {neden: 'Ekmek yazısı görünmüyor', ad: 's3-yazi', yer: '~g.text('}, {neden: '^Gölge \\d', ad: 's3-golgesira', yer: '~g.shadow('},
        {neden: '^Kartın ortasında', yok: 'g\\.gradient', ad: 's3-gecis', yer: '~g.image(', iyi: true}, {neden: '^Kartın ortasında', kod: 'g\\.gradient[\\s\\S]*g\\.image', ad: 's3-sira', yer: '~g.gradient('}, {neden: '^Kartın ortasında', ad: 's3-gecisff', yer: '~g.gradient('}, {neden: '^Geçiş dört', ad: 's3-yer', yer: '~g.gradient('}, {neden: '^Geçişin üst', ad: 's3-renk', yer: '~g.gradient('},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {hata: true, neden: 'hoverOnly is not a function', ad: 's4-hoverui', yer: '~hoverOnly'}, {hata: true, kod: 'if *\\([^=\\n]*[^=!]=[^=]', ad: 's4-esit', yer: '~getLast() ='}, {hata: true, neden: '"al_ekmek" is not defined', ad: 's4-tirnak', yer: '~al_ekmek'}, {neden: 'satırda hata', ad: 'icerde'},
        {neden: '^Fare kartın', yok: 'hoverOnly|\\.click', ad: 's4-bos', yer: '~g.text("4'}, {neden: '^Fare kartın', yok: 'hoverOnly', ad: 's4-parlama', yer: '~g.text("4', iyi: true}, {neden: '^Fare kartın', kod: '0xffffff *\\)\\.hoverOnly', ad: 's4-ffsiz', yer: '~hoverOnly'}, {neden: '^Fare kartın', kod: 'hoverOnly[\\s\\S]*g\\.(?:image|gradient)', ad: 's4-altta', yer: '~hoverOnly'}, {neden: '^Fare kartın', ad: 's4-kucuk', yer: '~hoverOnly'}, {neden: '^Fare kartta', ad: 's4-hep', yer: '~0x33'}, {neden: '^Parlama', ad: 's4-beyaz', yer: '~hoverOnly'},
        {neden: '^Pencerede ui\\.click', yok: '\\.click', ad: 's4-cam', yer: '~hoverOnly', iyi: true}, {neden: '^Pencerede ui\\.click', kod: 'g\\.click', ad: 's4-kagitcam', yer: '~g.click'}, {neden: '^Pencerede ui\\.click', ad: 's4-gec', yer: '~ui.click'}, {neden: '^Kart \\d', ad: 's4-olcu', yer: '~ui.click'}, {neden: '^Tıklama alanı kartın 45 ', ad: 's4-anchor', yer: '~ui.click'}, {neden: '^Tıklama alanı', ad: 's4-yer', yer: '~ui.click'},
        {neden: '^Pencerede id', ad: 's4-kimlik', yer: '~ui.click'}, {neden: '^Pencere açılır', ad: 's4-acilir', yer: '~p.send'}, {neden: '^Karta hiç', ad: 's4-sormadi', yer: '~p.send', iyi: true}, {neden: '^Karta tıklandı', yok: 'p\\.send|c\\.send', ad: 's4-garson', yer: '~var ctx', iyi: true}, {neden: '^Karta tıklandı', ad: 's4-isim', yer: '~getLast()'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {hata: true, kod: '<= *URUNLER', ad: 's5-tasma', yer: '~<= URUNLER'}, {hata: true, kod: 'g\\.item', ad: 's5-item', yer: '~g.item'}, {neden: 'satırda hata', ad: 'icerde'}, {neden: '^Ekranda 1 kart', kod: 'urun\\.ad', ad: 's5-tekkart', yer: '~kart(vitrin', iyi: true}, {neden: '^Ekranda 1 kart', ad: 's5-bos', yer: '~g.text("Ekmek"'}, {neden: '^Ekranda \\d+ kart', ad: 's5-ilk', yer: '~kart(vitrin, 0'},
        {neden: '^2\\. kart[^\\n]* 80 piksel sağında, [1-9]', kod: 'Math\\.floor', ad: 's5-parantez', yer: '~Math.floor'}, {neden: '^2\\. kart[^\\n]* 80 piksel sağında, [1-9]', ad: 's5-merdiven', yer: '~kart(vitrin'}, {neden: '^2\\. kart[^\\n]*kartın 0 piksel sağında, 0 ', ad: 's5-ustuste', yer: '~kart(vitrin'}, {neden: '^2\\. kart[^\\n]*kartın 0 piksel', ad: 's5-ters', yer: '~kart(vitrin'}, {neden: '^3\\. kart[^\\n]*kartın 0 piksel', ad: 's5-uc', yer: '~kart(vitrin'}, {neden: '^\\d\\. kart', ad: 's5-aralik', yer: '~kart(vitrin'},
        {neden: '"Ekmek" yazan', kod: '["\']urun\\.', ad: 's5-tirnak', yer: '~"urun.'}, {neden: '"Ekmek" yazan', ad: 's5-urunler', yer: '~kart(vitrin'}, {neden: '"Elma" yazan', kod: 'g\\.text\\("Ekmek"', ad: 's5-ad', yer: '~g.text("Ekmek"', iyi: true}, {neden: '"Elma" yazan', ad: 's5-ayni', yer: '~kart(vitrin'}, {neden: 'fiyatı yok', yok: 'urun\\.fiyat', ad: 's5-fiyat', yer: '~g.text(urun.ad', iyi: true}, {neden: 'fiyatı yok', ad: 's5-altin', yer: '~urun.fiyat'}, {neden: '^Ekranda \\d+ eşya', ad: 's5-esya', yer: '~hoverOnly', iyi: true}, {neden: 'eşyası kartın dışında', ad: 's5-esyayer', yer: '~ui.item'},
        {neden: '^Ekmek kartına tıklanınca "al_inci"', ad: 's5-camyer', yer: '~ui.click'}, {neden: '^Ekmek kartına tıklanınca "al"', ad: 's5-tekid', yer: '~ui.click'}, {neden: 'alanına basılıyor', ad: 's5-kimlik', yer: '~ui.click'}, {neden: 'hiçbir şey olmuyor', ad: 's5-cam', yer: '~hoverOnly', iyi: true}, {neden: 'sohbette "hiçbir şey"', yok: '\\.send', ad: 's5-garson', yer: '~var son', iyi: true}, {neden: 'sohbette "hiçbir şey"', ad: 's5-sorus', yer: '~son ==='}, {neden: 'sohbette "', ad: 's5-yazi', yer: '~.send('},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {kod: 'hoverOnly\\(\\);\\s*g\\.removeAll', ad: 's6-sonda', yer: '~g.removeAll'}, {neden: 'satırda hata', kod: 'TEMA\\.temasi', ad: 's6-nokta', yer: '~TEMA.temasi'}, {neden: 'satırda hata[^\\n]*null has no', ad: 's6-kimlik', yer: '~ui.graphics()'}, {neden: 'satırda hata[^\\n]*gradient burada', ad: 's6-tablo', yer: '~boya(ctx'}, {neden: 'satırda hata[^\\n]*ui is not defined', ad: 's6-ctx', yer: '~ui.get'}, {neden: 'satırda hata', ad: 'icerde'},
        {neden: '^Tema düğmesine', yok: 'setString|boya\\( *ctx|removeAll|graphics\\(\\)\\.id', ad: 's6-bos', yer: '~g.image('}, {neden: '^Tema düğmesine', yok: 'setString|boya\\( *ctx|graphics\\(\\)\\.id', ad: 's6-idyok', yer: '~ui.graphics()', iyi: true}, {neden: '^Tema düğmesine', yok: 'setString|boya\\( *ctx', ad: 's6-garson', yer: '~!== "tema"', iyi: true}, {neden: '^Tema düğmesine', yok: 'setString', ad: 's6-defter', yer: '~!== "tema"', iyi: true}, {neden: '^Tema düğmesine', yok: 'boya\\( *ctx', ad: 's6-boya', yer: '~setString', iyi: true},
        {neden: '^Tema düğmesine', kod: 'boya\\( *ctx[\\s\\S]*setString', ad: 's6-once', yer: '~setString'}, {neden: '^Tema düğmesine', kod: '\\.id\\("kart"\\)', ad: 's6-tekid', yer: '~.id("kart")'}, {neden: '^Tema düğmesine', kod: 'get\\("kart_\\w+"\\)', ad: 's6-tekkart', yer: '~boya(ctx'}, {neden: '^Tema düğmesine', kod: 'setString\\("(?!tema")', ad: 's6-anahtar', yer: '~setString'}, {neden: '^Tema düğmesine', kod: 'getServer', ad: 's6-sunucu', yer: '~getServer'}, {neden: '^Tema düğmesine', kod: '"açık"', ad: 's6-harf', yer: '~"açık"'}, {neden: '^Tema düğmesine', ad: 's6-ters', yer: '~setString'},
        {neden: '^Açılışta', ad: 's6-kalin', yer: '~g.image(', iyi: true}, {neden: '^İkinci basışta', ad: 's6-tekyon', yer: '~setString'}, {neden: '^Kartların üstünde', ad: 's6-sonda', yer: '~g.removeAll'}, {neden: 'yazan kart yok', ad: 's6-ayni', yer: '~boya(ctx', iyi: true}, {neden: '^Tema düğmesi pencereyi', ad: 's6-bastan', yer: '~function handler', iyi: true}, {neden: '^Ece temasını', ad: 's6-ortak', yer: '~secili ='},
      ],
    },
    7: {dogru: ['s7-dogru']},
  },
  tepki: {
    'icerde': {c: ['Pencere açıldı, ama basınca bir satır hata verdi. Altta satırın numarası yazıyor, oraya bak.'], i: [['@0:altta', 'fare', 'denetim']]},
    'dokun-dogru': {c: ['Evet! Resmin kendi ölçüsü yazılmamış. Sona on altı, on altı gelince ahşap döşenir.'], i: [['@0:sona', 'isaret', '8:g.image(']]},
    'dokun-yakin': {c: ['Bu satır işini doğru yapıyor. Leke olan şey ahşap, yani bir resim. Resmi çizen satırı bul.'], i: [['@0:resmi', 'odak', [7, 9]]]},
    'dokun-uzak': {c: ['Orası değil. Çerçeve ahşap bir resimden. Kâğıda resim koyan satırı ara.'], i: [['@0:kâğıda', 'odak', [7, 9]]]},
    // ---- 1. Kâğıda ilk kutu ----
    's1-dogru': {c: ['Kart ortaya çıktı, yeşil şeridi de yerinde! Boyaya gücünü veren, baştaki o iki hane.'], i: [KUT, ['@0:yeşil', 'fare', 'oyun']]},
    's1-bos': {c: ['Yalnız yazı görünüyor, kutunun boyası yok. Rengin başındaki sıfır x ile sayının arasına ff yaz.'], i: YER('@0:rengin')},
    's1-zemin': {c: ['Şerit geldi! Zemin ise hâlâ boyasız. Onun rengine de ff ekle.'], i: YER('@0:onun')},
    's1-serit': {c: ['Zemin geldi! Şeridin rengi hâlâ boyasız. Ona da ff ekle.'], i: YER('@0:ona')},
    's1-sonda': {c: ['ff sona gitmiş. Baştaki iki hane ne kadar boya olduğunu söyler. Sıfır x yaz, hemen ardından ff gelsin.'], i: YER('@0:sona')},
    's1-sifirx': {c: ['Sayının başındaki sıfır x silinmiş, Mappet bunu bir ad sandı. Başa sıfır x yaz, ardından ff.'], i: YER('@0:başa')},
    's1-harfo': {c: ['Başa o harfi yazmışsın, sıfır rakamı lazım. İkisi çok benziyor. Rakam olanı yaz.'], i: YER('@0:başa')},
    's1-kare': {c: ['Bu yazılış internet sayfaları için. Burada renk bir sayıdır. Tırnaksız, sıfır x ile başlasın, ardından ff gelsin.'], i: YER('@0:burada')},
    's1-bosluk': {c: ['Rengin ortasında boşluk kalmış, bilgisayar iki ayrı şey gördü. Boşluğu sil, hepsi bitişik olsun.'], i: YER('@0:boşluğu')},
    's1-kagit': {c: ['Kâğıdı açan satır silinmiş, çizecek yer yok. Baştan başlat, o satır geri gelir.'], i: YER('@0:çizecek')},
    's1-olcu': {c: ['Rengi verdin, ama kutunun yerini ve ölçüsünü silmişsin. Dört sayı başta dursun, renk en sona.'], i: YER('@0:dört')},
    's1-yalnizff': {c: ['Yalnız ff kalmış, rengin kendisi silinmiş. Eski altı hane geri gelsin, ff onların önünde dursun.'], i: YER('@0:eski')},
    's1-yari': {c: ['Kutu göründü, ama yarı saydam. Tam boyalı olsun. Baştaki iki haneyi ff yap.'], i: YER('@0:baştaki')},
    's1-renk': {c: ['Kutu görünüyor, ama rengi görevdeki renk değil. Sayının son altı hanesi eskisi gibi kalsın, yalnız başına ff gelsin.'], i: YER('@0:sayının')},
    's1-seritonce': {c: ['Renkler tamam! Ama şerit zeminden daha erken çizilmiş, altında kaldı. Şeridin satırını zeminin altına al.'], i: YER('@0:şeridin')},
    's1-once': {c: ['Kutular geldi, bu kez yazı altta kaldı. Yazının satırını en alta al.'], i: YER('@0:yazının')},
    's1-ipucu': {c: ['Lambanın gövdesini hatırla. Renk sıfır x ile başlar. Hemen ardına ff yaz.'], i: [['@0:hemen', 'fare', '7:0x']]},
    's1-ipucu2': {c: ['İki satır var. Biri zemin, biri şerit. İkisinde de sıfır x yazıyor, ardına ff ekle.'], i: [['@0:zemin', 'fare', '7:0x'], ['@0:şerit', 'fare', '8:0x']]},
    's1-goster': {gosteri: true, kod: B1, ortam: {}, duzen: 'esit', c: [
      ['Zeminin rengine ff ekliyorum.', null, 0.2], ['Şeridin rengine de.', null, 0.2], ['İşte kartım. Boya artık tam!', null, 0.5],
    ], i: [['@0:ff', 'degistir', 7, '0x', '0xff'], ['@1:de', 'degistir', 8, '0x', '0xff'], CAL('@2'), ['@2:boya', 'fare', 'oyun']]},
    // ---- 2. Yazı nereye gitti ----
    's2-dogru': {c: ['Evet! Kutu en son çizilmiş, yazının üstüne yapışmış. Sıra şöyle olmalı. Gölge, zemin, resim, yazı, en son parlama.']},
    's2-ff': {c: ['ff kutular ve resimler için. Yazıda unutsan da Minecraft onu çizer. Satırların sırasına bak.']},
    's2-golge': {c: ['Gölge ilk satırda, yani en altta. Üstündekini karartamaz. En son çizilen hangisi?']},
    's2-tasma': {c: ['Yeri kartın içinde. Dışarı taşsaydı da görünürdü, kâğıt kenarından kesmez. En son ne çizilmiş, ona bak.']},
    's2-ipucu': {c: ['Kalp gri kâğıdın arkasında kalmıştı. Hangi satır en altta? O, ekranda en üstte durur.']},
    // ---- 3. Ahşap çerçeve ----
    's3-dogru': {c: ['Gölgesi var, çerçevesi ahşap, içi yumuşacık! Bunu hazır bir düğmeyle yapamazdın.'], i: [KUT, ['@0:çerçevesi', 'fare', 'oyun']]},
    's3-bos': {c: ['Kart hâlâ düz. Bu satırı sil, yerine gölgeyle başla. Biçimi gün batımı tablosundaki gibi.'], i: YER('@0:satırı')},
    's3-zemin': {c: ['Eski düz zemin hâlâ burada, çizdiklerini örtüyor. Bu satırı kaldır.'], i: YER('@0:satırı')},
    's3-resim': {c: ['Güzel gidiyor, ama ahşap yok. Gölgeden sonra, geçişten önce resmi çiz. Bütün kartı kaplasın.'], i: YER('@0:resmi')},
    's3-golgeson': {c: ['Gölge en son çizilmiş, kartın üstünü karartıyor. Satırını en başa al.'], i: YER('@0:satırını')},
    's3-tam': {c: ['Geçiş bütün kartı kaplamış, ahşap altında kaldı. Dört kenardan dört piksel içeride başlasın.'], i: YER('@0:dört')},
    's3-adres': {c: ['Buraya resmin adı değil, adresi lazım. Adresi mappet.texture verir. Adı onun parantezine koy.'], i: YER('@0:adresi')},
    's3-ad': {c: ['Bu adla bir resim yok. Türkçe harf kullanma, ahsap yaz. s harfinin altı boş.'], i: YER('@0:adla')},
    's3-tirnak': {c: ['Resmin adı tırnaksız kalmış, Mappet onu bir kutu sandı. Adı tırnak içine al.'], i: YER('@0:tırnak')},
    's3-mappet': {c: ['texture tek başına bulunmaz, Mappet’in bir parçası. Başına mappet ve nokta koy.'], i: YER('@0:başına')},
    's3-esner': {c: ['Resim esnedi, ahşap değil leke gibi. Sona resmin kendi ölçüsünü ekle. On altı, on altı.'], i: YER('@0:sona')},
    's3-olcu': {c: ['Son iki sayı kartın değil, resmin ölçüsü. Bizim ahşap on altıya on altı.'], i: YER('@0:son')},
    's3-golge': {c: ['Çerçeve ve geçiş tamam! Bir gölgesi eksik. Resimden önce, en başa çiz.'], i: YER('@0:resimden')},
    's3-golgesoluk': {c: ['Gölge satırı var, ama görünmüyor. Ortasının rengi saydam kalmış ya da taşması sıfır. Seksen sekizle başlasın, sekiz piksel taşsın.'], i: YER('@0:ortasının')},
    's3-golgesira': {c: ['Gölgenin altında başka bir şey çizilmiş, onu karartıyor. Gölgeyi en başa al.'], i: YER('@0:gölgeyi')},
    's3-golgebilgi': {c: ['Gölgenin bilgileri eksik. İki rengi var. Ortası, sonra silinip gittiği renk. En sonda da kaç piksel taştığı.'], i: YER('@0:iki')},
    's3-gecisbilgi': {c: ['Geçişe tek renk verdin. Nereden nereye geçecek? Üst rengi, sonra alt rengi yaz.'], i: YER('@0:üst')},
    's3-gecis': {c: ['Ahşap döşendi, güzel! Şimdi ortasını koyulaştır. Resmin altına geçişi çiz.'], i: YER('@0:resmin')},
    's3-sira': {c: ['Resim geçişten sonra çizilmiş, onu örtüyor. Geçişi resmin altındaki satıra al.'], i: YER('@0:geçişi')},
    's3-gecisff': {c: ['Geçiş çizildi, ama saydam. Renklerin başına bak, ff eksik.'], i: YER('@0:renklerin')},
    's3-yer': {c: ['Geçiş tam yerinde değil. Dört sağdan, dört soldan, eni sekiz eksilir. Doksandan sekiz çıkar, altmıştan sekiz çıkar.'], i: YER('@0:eni')},
    's3-renk': {c: ['Geçişin renkleri karışmış. İlki üstteki açık gri, ikincisi alttaki koyu. Görevden aynen al.'], i: [...YER('@0:ilki'), GOR('@0:görevden')]},
    's3-yazi': {c: ['Yazılar altta kaldı. Son çizilen üstte durur, yazıların satırlarını en alta al.'], i: YER('@0:yazıların')},
    's3-ipucu': {c: ['Tablodaki üç satırı hatırla. Sıra gölge, resim, geçiş. Gölgede yer ve ölçüden sonra iki renk, sonra sekiz.'], i: [['@0:sıra', 'fare', '7:g.rect']]},
    's3-ipucu2': {c: ['Resmin adresi mappet.texture, parantezinde ahsap. Sona on altı, on altı. Geçiş dört, dörtten başlar. Eni seksen iki, boyu elli iki.'], i: [['@0:sona', 'fare', '7:g.rect']]},
    's3-goster': {gosteri: true, kod: B3, ortam: OD, duzen: 'esit', c: [
      ['Düz zemini siliyorum, yerine gölge geliyor.', null, 0.2], ['Üstüne ahşap, on altıya on altı döşeniyor.', null, 0.2], ['Onun üstüne de geçiş, dört piksel içeriden.', null, 0.2], ['İşte ahşap çerçeveli kart!', null, 0.5],
    ], i: [['@0:zemini', 'degistir', 7, Z1(), GOL], ['@1:ahşap', 'ekle', 7, '    ' + RES], ['@2:geçiş', 'ekle', 8, '    ' + GEC], CAL('@3'), ['@3:çerçeveli', 'fare', 'oyun']]},
    // ---- 4. Dokununca çalışsın ----
    's4-dogru': {c: ['Resmin artık bir düğme! Basıyorum.', ['Garson duydu. Sen de fareni üstüne götür, parlayışına bak.', null, 0.3]], i: [KUT, UI('@0:basıyorum', 'al_ekmek'), SOH('@1:duydu'), UF('@1:üstüne', 'al_ekmek')]},
    's4-bos': {c: ['Kart güzel, ama hâlâ yalnız bir resim. Parlamayla başla. Bu satırın altına saydam beyaz bir kutu çiz.'], i: YER('@0:bu')},
    's4-parlama': {c: ['Cam yerinde, garson da duyuyor! Ama oyuncu bunun düğme olduğunu anlamaz. Bu satırın altına parlamayı ekle.'], i: YER('@0:bu')},
    's4-ffsiz': {c: ['Parlamanın boyası yok, başındaki iki hane eksik. Otuz üç yaz, çok saydam bir beyaz olsun.'], i: YER('@0:otuz')},
    's4-altta': {c: ['Parlama erken çizilmiş, ahşabın altında kaldı. Satırını yazılardan sonraya al.'], i: YER('@0:satırını')},
    's4-kucuk': {c: ['Parlama bütün kartı kaplamıyor. Sıfırdan başlasın, eni doksan, boyu altmış olsun.'], i: YER('@0:sıfırdan')},
    's4-hep': {c: ['Kart hep parlıyor, fare gelmese de. Bu satırın sonuna hoverOnly ekle.'], i: YER('@0:bu')},
    's4-beyaz': {c: ['Fare gelince kart bembeyaz oluyor, yazılar kayboluyor. Rengin başını ff değil, otuz üç yap.'], i: YER('@0:rengin')},
    's4-cam': {c: ['Parlıyor, güzel! Ama basınca bir şey olmaz, üstünde cam yok. Pencere açılmadan ui.click ile bir cam koy.'], i: YER('@0:pencere')},
    's4-kagitcam': {c: ['Camı kâğıda koymaya çalıştın. Cam kâğıdın içinde değil, pencerede durur. Başındaki harfi ui yap.'], i: YER('@0:başındaki')},
    's4-gec': {c: ['Camı koyduğunda pencere çoktan gitmişti. Satırını pencereyi açan satırın üstüne al.'], i: YER('@0:satırını')},
    's4-hoverui': {c: ['Parlayan cam değil, çizim. Cam zaten görünmez. hoverOnly beyaz kutunun sonuna gelsin.'], i: YER('@0:parlayan')},
    's4-olcu': {c: ['Camın ölçüsü yok, sıfıra sıfır kalmış. Kart kadar olsun. Doksan, altmış.'], i: YER('@0:kart')},
    's4-anchor': {c: ['Zildeki gibi, cam kaymış. Kâğıt ortalanıyor, cam ortalanmıyor. Sonuna anchor ekle, içi yarım olsun.'], i: YER('@0:sonuna')},
    's4-yer': {c: ['Cam kartın üstünde değil. Kâğıdın yeri neyse camınki de o olsun. Yukarıdaki satırdan aynen al.'], i: [...YER('@0:cam'), ['@0:yukarıdaki', 'fare', '5:rxy']]},
    's4-kimlik': {c: ['Cama bastım, ama kimliği al_ekmek değil. Numarasını doğru yaz ki garson tanısın.'], i: YER('@0:numarasını')},
    's4-tirnak': {c: ['Kimlik bir yazıdır, tırnak ister. Tırnaksız kalınca, Mappet onu bir kutu sandı.'], i: YER('@0:tırnak')},
    's4-esit': {c: ['Tek eşittir kutuya koyar, sormaz. Sormak için üç tane yan yana yaz.'], i: YER('@0:sormak')},
    's4-garson': {c: ['Cam yerinde, zil de çaldı! Ama garson ne yapacağını bilmiyor. al_ekmek geldiyse sohbete yaz.'], i: YER('@0:geldiyse')},
    's4-acilir': {c: ['Daha kimse karta basmadan yazı geldi. Bu satır main içinde kalmış. Garsona, handler içine taşı.'], i: YER('@0:bu')},
    's4-sormadi': {c: ['Karta basınca yazıyor, güzel. Ama pencere kapanınca da yazdı. Garson her haberde çalışır, önce gelen al_ekmek mi diye sor.'], i: YER('@0:sor')},
    's4-isim': {c: ['Cama bastım, garson duydu, ama başka bir kimlik bekliyor. Camdaki kimlikle sorudaki aynı olsun.'], i: YER('@0:sorudaki')},
    's4-ipucu': {c: ['Zili hatırla. Bir, saydam beyaz kutu, sonuna hoverOnly. İki, kimlikli cam. Üç, garsona soru.'], i: [['@0:kutu', 'fare', '11:g.text'], ['@0:cam', 'fare', '13:p.openUI'], ['@0:garsona', 'fare', '19:var ctx']]},
    's4-ipucu2': {c: ['Camın yeri kâğıdınkiyle birebir aynı. Kâğıdın satırında graphics yazısından sonrasını kopyala.'], i: [['@0:kâğıdın', 'fare', '5:rxy']]},
    's4-goster': {gosteri: true, kod: B4, ortam: OD, duzen: 'esit', c: [
      ['En son şekil, saydam beyaz bir kutu. Yalnız fare gelince.', null, 0.2], ['Üstüne cam. Yeri kâğıtla birebir aynı.', null, 0.2], ['Garsona soruyorum. Bu kimlik geldiyse yaz.', null, 0.2], ['Basıyorum. Ekmek seçildi!', null, 0.5],
    ], i: [['@0:saydam', 'ekle', 11, '    ' + PAR], ['@1:cam', 'ekle', 13, '    ' + CAM + '\n'], ['@2:soruyorum', 'ekle', 23, IC(DUY(SEC)).join('\n')], CAL('@3-14'), UI('@3:ekmek', 'al_ekmek'), SOH('@3:seçildi')]},
    // ---- 5. Tek kalıp, altı kart ----
    's5-dogru': {c: ['Altı kart, tek kalıp! Kılıca basıyorum.', ['Doğru ürün geldi. Yedinci ürün mü? Tabloya bir satır, o kadar.', null, 0.3]], i: [KUT, UI('@0:kılıca', 'al_kilic'), SOH('@1:doğru')]},
    's5-bos': {c: ['Kalıp her karta Ekmek yazıyor. İlk işin bu. Tırnaklı yazının yerine, gelen ürünün adını koy.'], i: YER('@0:tırnaklı')},
    's5-tekkart': {c: ['Kalıp tamam, güzel! Ama bir kere basıldı. Bu satırı bir döngünün içine al, altı ürünü gez.'], i: YER('@0:bu')},
    's5-ilk': {c: ['Fazladan bir kart var. Döngüden önceki eski satır duruyor, onu sil.'], i: YER('@0:eski')},
    's5-tasma': {c: ['Döngü tablonun bir satır dışına taştı. Sıra sıfırdan başlar, sayıdan küçükken dönsün. Eşittiri kaldır.'], i: YER('@0:eşittiri')},
    's5-item': {c: ['Eşya kâğıda çizilmez, pencereye konur. Başındaki harfi ui yap.'], i: YER('@0:başındaki')},
    's5-merdiven': {c: ['Merdiven oldu! Üçe bölünce küsurat çıkıyor. Bölmeyi Math.floor içine al.'], i: YER('@0:bölmeyi')},
    's5-parantez': {c: ['Küsuratı çarptıktan sonra atıyorsun, geç kaldı. Math.floor yalnız bölmeyi sarsın, altmış dışarıda kalsın.'], i: YER('@0:yalnız')},
    's5-ustuste': {c: ['Altı kart da aynı yerde, üst üste. Sıra numarasından sütunu ve satırı hesapla. Kalan sütun, bölüm satır.'], i: YER('@0:hesapla')},
    's5-ters': {c: ['Kartlar aşağı doğru diziliyor. Sütunla satır yer değiştirmiş. Kalan yana gider, bölüm aşağı.'], i: YER('@0:sütunla')},
    's5-uc': {c: ['Üçüncü kart alt satıra inmiş. Üç sütun istiyoruz, iki hesapta da üçe böl.'], i: YER('@0:iki')},
    's5-aralik': {c: ['Kartların arası tutmuyor. Sütunlar seksen, satırlar altmış piksel aralıklı olsun.'], i: YER('@0:sütunlar')},
    's5-tirnak': {c: ['Tırnak içine alınca, ürünün adını değil bu harfleri yazıyor. Tırnakları kaldır.'], i: YER('@0:tırnakları')},
    's5-urunler': {c: ['Kalıba bütün tabloyu vermişsin. Her turda bir ürün ver. Sonuna köşeli parantezle sıra numarasını yaz.'], i: YER('@0:sonuna')},
    's5-ad': {c: ['Altı kart da dizildi! Ama hepsinde Ekmek yazıyor. Gelen ürünün adını yaz.'], i: YER('@0:gelen')},
    's5-ayni': {c: ['Altı kart da aynı ürün. Köşeli parantezde hep sıfır var. Döngünün sırasını koy.'], i: YER('@0:köşeli')},
    's5-fiyat': {c: ['Adlar tamam! Sırada fiyat var. Bu satırın altına ürünün fiyatını, sonuna da altın kelimesini yaz.'], i: YER('@0:bu')},
    's5-altin': {c: ['Fiyat görünüyor, ama yanında altın yazmıyor. Artıyla bir boşluk ve altın kelimesini ekle.'], i: YER('@0:artıyla')},
    's5-esya': {c: ['Yazılar tamam! Sırada eşyanın resmi var. Parlamadan sonra pencereye ürünün eşyasını koy, yerine x ile y yazmayı unutma.'], i: YER('@0:parlamadan')},
    's5-esyayer': {c: ['Puldaki gibi, eşyalar ilk kartta yığıldı. Yerine kartın yerini de ekle. x artı, y artı.'], i: YER('@0:yerine')},
    's5-cam': {c: ['Kartlar güzel, ama basılmıyor. Kalıbın sonuna cam koy, kimliği al_ ve ürünün kimliği olsun.'], i: YER('@0:kalıbın')},
    's5-camyer': {c: ['Altı cam da aynı yerde, en üstte İnci kalmış. Ekmeğe bastım, İnci geldi! Cama kartın yerini ver.'], i: YER('@0:cama')},
    's5-tekid': {c: ['Bütün camların kimliği aynı, garson hangisi olduğunu bilemez. Sonuna artıyla ürünün kimliğini ekle.'], i: YER('@0:sonuna')},
    's5-kimlik': {c: ['Camın kimliği tutmuyor. al_ yaz, artıyla ürünün kimliğini ekle. Adını değil, id kutusunu.'], i: YER('@0:camın')},
    's5-garson': {c: ['Camlar yerinde! Garson ise susuyor. Ürünleri gez, basılan hangisiyse adını yaz.'], i: YER('@0:ürünleri')},
    's5-sorus': {c: ['Garson soruyor, ama hiçbiri tutmuyor. Gelen kimlik al_ ile başlar. Soruya onu da ekle.'], i: YER('@0:soruya')},
    's5-yazi': {c: ['Garson kartı buldu, ama adı yerine kimliğini yazdı. Oyuncuya ürünün adını göster.'], i: YER('@0:oyuncuya')},
    's5-ipucu': {c: ['Kalıpta dört iş var. Ad, fiyat, eşya, cam. Eşyayla camın yerine x ile y yazmayı unutma.'], i: [['@0:ad', 'fare', '17:g.text'], ['@0:eşya', 'fare', '18:g.rect']]},
    's5-ipucu2': {c: ['Döngünün içi tek satır. Sütun, kalan çarpı seksen. Satır, bölümün tam kısmı çarpı altmış. Son bilgi, sıradaki ürün.'], i: [['@0:döngünün', 'fare', '29:kart(vitrin']]},
    's5-goster': {gosteri: true, kod: B5, ortam: OD, duzen: 'esit', c: [
      ['Kalıba ürünün adını ve fiyatını yazıyorum.', null, 0.2], ['Eşyası ve camı. İkisi de kartın yerinden başlıyor.', null, 0.2], ['Tek kartın yerine döngü. Kalan sütun, bölüm satır.', null, 0.2], ['Garson ürünleri geziyor. Kimlik tutarsa adını yazıyor.', null, 0.2], ['Çalıştırıyorum. Altı kart! Elmaya basıyorum.', null, 0.6],
    ], i: [['@0:adını', 'degistir', 17, '"Ekmek"', 'urun.ad'], ['@0:fiyatını', 'ekle', 17, '    ' + FI5], ['@1', 'ekle', 19, '\n    ' + ES5], ['@1:camı', 'ekle', 21, '    ' + CAM5], ['@2:döngü', 'degistir', 33, ILK5, GEZ], ['@2:kalan', 'ekle', 33, IC(['{', '    ' + BAS5(), '}']).join('\n')], ['@3:geziyor', 'ekle', 45, IC(GAR5()).join('\n')], CAL('@4'), UI('@4:elmaya', 'al_elma'), KAP('@4:basıyorum+10'), SOH('@4:basıyorum+30')]},
    // ---- 6. Yerinde yeniden boya ----
    's6-dogru': {c: ['En zoru da bitti! Temaya basıyorum, altısı birden açıldı.', ['Bir daha, koyuya döndü. Yeni bir tema, tabloda yeni bir satır demek.', null, 0.3]], i: [KUT, UI('@0:temaya', 'tema'), UI('@1:koyuya', 'tema')]},
    's6-bos': {c: ['Düğmeye bastım, kartlar kımıldamadı. İlk adım kolay. Boya fonksiyonunun ilk satırı kâğıdı boşaltsın.'], i: YER('@0:boya')},
    's6-idyok': {c: ['Kâğıt artık boşalıyor. Ama garson onu bulamaz, kimliği yok. Kâğıda kart_ ve ürünün kimliğini ver.'], i: YER('@0:kâğıda')},
    's6-garson': {c: ['Kâğıtların kimliği var, güzel! Şimdi garson çalışsın. Temayı deftere yaz, sonra altı kâğıdı boya.'], i: YER('@0:temayı')},
    's6-defter': {c: ['Kartlar boyanıyor, ama hep aynı renge. Boyamadan önce defterdeki temayı çevir. Koyuysa acik, değilse koyu.'], i: YER('@0:boyamadan')},
    's6-boya': {c: ['Defter değişti, ekran değişmedi. Deftere yazdıktan sonra altı kâğıdı yeniden boya.'], i: YER('@0:yazdıktan')},
    's6-once': {c: ['Eski temayla boyayıp defteri sonra değiştiriyorsun. Deftere yazan satır başta olsun.'], i: YER('@0:deftere')},
    's6-tekid': {c: ['Altı kâğıdın kimliği aynı, yalnız biri bulunuyor. Sonuna artıyla ürünün kimliğini ekle.'], i: YER('@0:sonuna')},
    's6-tekkart': {c: ['Bir kart boyandı, beşi kaldı! Ürünleri gez, her birinin kâğıdını boya.'], i: YER('@0:ürünleri')},
    's6-anahtar': {c: ['Deftere başka bir ada yazıyorsun, temayı okuyan fonksiyon orayı görmez. Satırın adı tema olsun.'], i: YER('@0:satırın')},
    's6-sunucu': {c: ['Temayı sunucunun defterine yazdın, okuyan ise oyuncunun defterine bakıyor. Oyuncununkine yaz.'], i: YER('@0:oyuncununkine')},
    's6-harf': {c: [['Tablodaki ad Türkçe harfsiz yazılı, acik. Seninkiyle tutmuyor. Aynısını yaz.', 'Tablodaki ad Türkçe harfsiz yazılı. Çe harfi çengelsiz, ı harfi noktalı. Seninkiyle tutmuyor. Aynısını yaz.']], i: YER('@0:aynısını')},
    's6-ters': {c: ['Deftere yazıyorsun, ama tema yerinde sayıyor. Koyuysa acik, değilse koyu yazılmalı. Sırasına bak.'], i: YER('@0:koyuysa')},
    's6-kimlik': {c: ['Kâğıt bulunamadı, boş geldi. Kâğıda verdiğin kimlikle garsonun aradığı aynı olsun. İkisi de kart_ ile başlar, sonuna ürünün kimliği gelir.'], i: YER('@0:kâğıda')},
    's6-tablo': {c: ['Boyaya temanın adını verdin, renklerini değil. Renkler tabloda. TEMA yaz, köşeli parantezde adı ver.'], i: YER('@0:renkler')},
    's6-nokta': {c: ['Noktayla olmaz, tabloda temasi adlı bir satır yok. Köşeli parantez aç, içine onu koy.'], i: YER('@0:köşeli')},
    's6-ctx': {c: ['ui main içinde kaldı, burada yok. Açık penceredeki parçayı ctx ile bulursun.'], i: YER('@0:açık')},
    's6-sonda': {c: ['Çizip sonra siliyorsun, kâğıt hep boş kalıyor. Boşaltan satırı fonksiyonun en başına al.'], i: YER('@0:boşaltan')},
    's6-kalin': {c: ['Renkler değişiyor, süper! Ama kâğıt her basışta kalınlaşıyor. Boya, işe kâğıdı boşaltarak başlasın.'], i: YER('@0:boya')},
    's6-tekyon': {c: ['Açığa geçiyor, geri dönmüyor. Hep aynı temayı veriyorsun. Koyuysa acik, değilse koyu olsun.'], i: YER('@0:koyuysa')},
    's6-ayni': {c: ['Renkler doğru, ama adlar karıştı, kartlar birbirinin aynısı oldu. Her kâğıda kendi ürününü çiz. Döngünün o turundaki ürünü ver.'], i: YER('@0:döngünün')},
    's6-bastan': {c: ['Tema değişti, ama pencere kapanıp baştan açıldı. Oyuncunun kaydırdığı yer, yazdığı yazı gider. Açık kâğıtları bul, yerinde boya.'], i: YER('@0:açık')},
    's6-ortak': {c: ['Ece temasını değiştirdi, seninki de değişti! Bu kutu herkesin. Temayı oyuncunun kendi defterine yaz.'], i: YER('@0:temayı')},
    's6-ipucu': {c: ['Lambadaki dört iş. Kâğıdı boşalt, kâğıda kimlik ver, defteri çevir, yeniden boya. Kimlik burada kart_ ile başlar.'], i: [['@0:kâğıdı', 'fare', '22:g.image'], ['@0:kimlik', 'fare', '31:ui.graphics()'], ['@0:defteri', 'fare', '61:getLast']]},
    's6-ipucu2': {c: ['Handler içinde yeni temayı deftere yaz. Sonra ürünleri gez. Boyaya üç şey ver. Kâğıdı, ürünü, temanın renklerini.'], i: [['@0:yeni', 'fare', '61:getLast'], ['@0:boyaya', 'fare', '20:boya(']]},
    's6-goster': {gosteri: true, kod: B6, ortam: O6, duzen: 'esit', c: [
      ['Boya, işe kâğıdı boşaltarak başlıyor.', null, 0.2], ['Kâğıda bir kimlik veriyorum.', null, 0.2], ['Düğmeye basılınca defterdeki temayı çeviriyorum.', null, 0.2], ['Sonra her ürünün kâğıdını bulup yeniden boyuyorum.', null, 0.2], ['Çalıştırıyorum. Tema! Altısı birden değişti.', null, 0.6],
    ], i: [['@0:boşaltarak', 'ekle', 21, '    ' + SOK], ['@1:kimlik', 'degistir', 32, 'ui.graphics()', 'ui.graphics()' + NO], ['@2:defterdeki', 'ekle', G6, '    ' + DEF6], ['@3:kâğıdını', 'ekle', G6 + 1, '\n' + IC(TUR6()).join('\n')], CAL('@4'), UI('@4:tema', 'tema'), UI('@4:değişti+30', 'tema')]},
    's7-dogru': {c: ['Tamam! Artık kendi sunucunda da kimsede olmayan bir panelin var.']},
  },
  dene: {
    1: [['s1-bos', DEG(B1, ['"Ekmek"', '"Taze ekmek"'])], ['s1-zemin', K1(Z1('0x2a2b26'), T1(), Y1)], ['s1-ipucu', IPU], ['s1-serit', K1(Z1(), T1('0x8fce3a'), Y1)], ['s1-sonda', K1(Z1('0x2a2b26ff'), T1('0x8fce3aff'), Y1)], ['s1-ipucu2', IPU], ['s1-sifirx', K1(Z1('ff2a2b26'), T1('ff8fce3a'), Y1)], ['s1-harfo', K1(Z1('Oxff2a2b26'), T1(), Y1)], ['s1-kare', K1(Z1('"#2a2b26"'), T1('"#8fce3a"'), Y1)], ['s1-bosluk', K1(Z1('0xff 2a2b26'), T1('0xff 8fce3a'), Y1)],
      ['s1-yalnizff', K1(Z1('0xff'), T1('0xff'), Y1)], ['s1-yari', K1(Z1('0x802a2b26'), T1('0x808fce3a'), Y1)], ['s1-renk', K1(Z1('0xff8fce3a'), T1('0xff2a2b26'), Y1)], ['s1-olcu', K1('g.rect(0xff2a2b26);', T1(), Y1)], ['s1-seritonce', K1(T1(), Z1(), Y1)], ['s1-once', K1(Y1, Z1(), T1())], ['s1-kagit', CIK(C1, KG)], ['s1-dogru', C1]],
    2: [['s2-ff', 0], ['s2-ipucu', IPU], ['s2-golge', 1], ['s2-tasma', 3], ['s2-dogru', 2]],
    3: [['s3-bos', K3(Z1('0xff3a3b34'))], ['s3-zemin', K3(GOL, RES, GEC, Z1())], ['s3-resim', K3(GOL, GEC)], ['s3-ipucu', IPU], ['s3-golge', K3(RES, GEC)], ['s3-gecis', K3(GOL, RES)], ['s3-esner', ESNEK], ['s3-ipucu2', IPU], ['s3-golgeson', K3(RES, GEC, GOL)], ['s3-tam', K3(GOL, RES, GEC.replace('4, 4, 82, 52', '0, 0, 90, 60'))], ['s3-adres', K3(GOL, RES.replace(DOKU, '"ahsap"'), GEC)], ['s3-ad', K3(GOL, RES.replace('ahsap', 'ahşap'), GEC)], ['s3-tirnak', K3(GOL, RES.replace('"ahsap"', 'ahsap'), GEC)], ['s3-mappet', K3(GOL, RES.replace('mappet.', ''), GEC)],
      ['s3-olcu', K3(GOL, RES.replace('16, 16', '90, 60'), GEC)], ['s3-golgesoluk', K3(GOL.replace('0x88', '0x'), RES, GEC)], ['s3-golgesira', K3(Z1(), GOL, RES, GEC)], ['s3-golgebilgi', K3(GOL.replace(' 0x00000000,', ''), RES, GEC)], ['s3-gecisbilgi', K3(GOL, RES, GEC.replace(', 0xff20211d', ''))], ['s3-sira', K3(GOL, GEC, RES)], ['s3-gecisff', K3(GOL, RES, GEC.replace('0xff3a', '0x3a').replace('0xff20', '0x20'))], ['s3-yer', K3(GOL, RES, GEC.replace('82, 52', '86, 56'))], ['s3-renk', K3(GOL, RES, GEC.replace('0xff3a3b34, 0xff20211d', '0xff20211d, 0xff3a3b34'))], ['s3-yazi', M(UI1, ...YAZI3, '', GOL, RES, GEC)], ['s3-dogru', C3]],
    4: [['s4-bos', K4([], [], [SEC])], ['s4-cam', K4([PAR], [], DUY(SEC))], ['s4-ipucu', IPU], ['s4-parlama', K4([], [CAM], DUY(SEC))], ['s4-hep', K4([PAR.replace('.hoverOnly()', '')], [CAM], DUY(SEC))], ['s4-garson', K4([PAR], [CAM], [])], ['s4-ipucu2', IPU], ['s4-anchor', K4([PAR], [CAM.replace('.anchor(0.5)', '')], DUY(SEC))], ['s4-beyaz', K4([PAR.replace('0x33', '0xff')], [CAM], DUY(SEC))], ['s4-ffsiz', K4([PAR.replace('0x33', '0x')], [CAM], DUY(SEC))], ['s4-altta', CIK(C4, PAR).flatMap((x) => (x.includes('g.shadow') ? ['    ' + PAR, x] : [x]))], ['s4-kucuk', K4([PAR.replace('90, 60', '45, 60')], [CAM], DUY(SEC))],
      ['s4-kagitcam', K4([PAR], [CAM.replace('ui.', 'g.')], DUY(SEC))], ['s4-gec', CIK(C4, CAM).flatMap((x) => (x.includes(AC) ? [x, '    ' + CAM] : [x]))], ['s4-hoverui', K4([PAR.replace('.hoverOnly()', '')], [CAM.replace(';', '.hoverOnly();')], DUY(SEC))], ['s4-olcu', K4([PAR], [CAM.replace('.wh(90, 60)', '')], DUY(SEC))], ['s4-yer', K4([PAR], [CAM.replace('rxy(0.5, 0.4)', 'xy(0, 0)')], DUY(SEC))], ['s4-kimlik', K4([PAR], [CAM.replace('.id("al_ekmek")', '')], DUY(SEC))], ['s4-tirnak', K4([PAR], [CAM.replace('"al_ekmek"', 'al_ekmek')], DUY(SEC))], ['s4-esit', K4([PAR], [CAM], DEG(DUY(SEC), ['===', '=']))], ['s4-acilir', K4([PAR], [CAM, SEC], DUY(SEC))], ['s4-sormadi', K4([PAR], [CAM], [SEC])], ['s4-isim', K4([PAR], [CAM], DEG(DUY(SEC), ['al_ekmek', 'ekmek']))], ['icerde', K4([PAR], [CAM], DUY(SEC.replace('p.', 'oyuncu.')))], ['s4-dogru', C4]],
    5: [['s5-bos', DEG(B5, ['"Ekmek", 7', '"Ekmek", 8'])], ['s5-tekkart', K5(KART5(), [ILK5], [])], ['s5-ipucu', IPU], ['s5-ad', K5(KART5(['g.text("Ekmek", 7, 7, 0xffffff);', FI5]), DON5(), GAR5())], ['s5-merdiven', K5(KART5(), DON5(BAS5(undefined, '(i / 3) * 60')), GAR5())], ['s5-ustuste', K5(KART5(), DON5(BAS5('0', '0')), GAR5())], ['s5-ipucu2', IPU], ['s5-parantez', K5(KART5(), DON5(BAS5('i % 3 * 80', 'Math.floor(i / 3 * 60)')), GAR5())], ['s5-ilk', K5(KART5(), [ILK5, '', ...DON5()], GAR5())], ['s5-tasma', K5(KART5(), DON5(BAS5(), GEZ.replace('<', '<=')), GAR5())], ['s5-item', K5(KART5(undefined, [ES5.replace('ui.', 'g.'), CAM5]), DON5(), GAR5())],
      ['s5-ters', K5(KART5(), DON5(BAS5('Math.floor(i / 3) * 80', '(i % 3) * 60')), GAR5())], ['s5-uc', K5(KART5(), DON5(BAS5('(i % 2) * 80', 'Math.floor(i / 2) * 60')), GAR5())], ['s5-aralik', K5(KART5(), DON5(BAS5('(i % 3) * 72', 'Math.floor(i / 3) * 52')), GAR5())], ['s5-tirnak', K5(KART5(['g.text("urun.ad", 7, 7, 0xffffff);', FI5]), DON5(), GAR5())], ['s5-urunler', K5(KART5(), DON5(BAS5(undefined, undefined, 'URUNLER')), GAR5())], ['s5-ayni', K5(KART5(), DON5(BAS5(undefined, undefined, 'URUNLER[0]')), GAR5())], ['s5-fiyat', K5(KART5([AD5]), DON5(), GAR5())], ['s5-altin', K5(KART5([AD5, FI5.replace(' + " altın"', '')]), DON5(), GAR5())],
      ['s5-esya', K5(KART5(undefined, [CAM5]), DON5(), GAR5())], ['s5-esyayer', K5(KART5(undefined, [ES5.replace('x + 47, y + 16', '47, 16'), CAM5]), DON5(), GAR5())], ['s5-cam', K5(KART5(undefined, [ES5]), DON5(), GAR5())], ['s5-camyer', K5(KART5(undefined, [ES5, CAM5.replace('.xy(x, y)', '')]), DON5(), GAR5())], ['s5-tekid', K5(KART5(undefined, [ES5, CAM5.replace('"al_" + urun.id', '"al"')]), DON5(), GAR5('son === "al"'))], ['s5-kimlik', K5(KART5(undefined, [ES5, CAM5.replace('urun.id', 'urun.ad')]), DON5(), GAR5())], ['s5-garson', K5(KART5(), DON5(), [])], ['s5-sorus', K5(KART5(), DON5(), GAR5('son === u.id'))], ['s5-yazi', K5(KART5(), DON5(), GAR5(undefined, 'p.send(u.id + " seçildi");'))], ['s5-dogru', C5]],
    6: [['s6-bos', K6(['// boşalt'], '', [])], ['s6-idyok', K6([SOK], '', [])], ['s6-ipucu', IPU], ['s6-garson', K6([SOK], NO, [])], ['s6-defter', K6([SOK], NO, TUR6())], ['s6-ipucu2', IPU], ['s6-boya', K6([SOK], NO, [DEF6])], ['s6-kalin', K6([], NO, ISI6)], ['s6-once', K6([SOK], NO, [...TUR6(), '', DEF6])], ['s6-tekid', K6([SOK], '.id("kart")', [DEF6, '', ...TUR6(BOY6.replace('"kart_" + u.id', '"kart"'))])], ['s6-tekkart', K6([SOK], NO, [DEF6, 'boya(ctx.get("kart_ekmek"), URUNLER[0], TEMA[temasi(p)]);'])], ['s6-anahtar', K6([SOK], NO, [DEF6.replace('"tema"', '"renk"'), '', ...TUR6()])], ['s6-sunucu', K6([SOK], NO, [DEF6.replace('p.getStates', 'c.getServer().getStates'), '', ...TUR6()])], ['s6-harf', K6([SOK], NO, [DEF6.replace('"acik"', '"açık"'), '', ...TUR6()])], ['s6-ters', K6([SOK], NO, [DEF6.replace('? "acik" : "koyu"', '? "koyu" : "acik"'), '', ...TUR6()])],
      ['s6-kimlik', K6([SOK], '.id(urun.id)', ISI6)], ['s6-tablo', K6([SOK], NO, [DEF6, '', ...TUR6(BOY6.replace('TEMA[temasi(p)]', 'temasi(p)'))])], ['s6-nokta', K6([SOK], NO, [DEF6, '', ...TUR6(BOY6.replace('TEMA[temasi(p)]', 'TEMA.temasi(p)'))])], ['s6-ctx', K6([SOK], NO, [DEF6, '', ...TUR6(BOY6.replace('ctx.get', 'ui.get'))])], ['s6-sonda', K6([], NO, ISI6).flatMap((x) => (x.includes(PAR5) ? [x, '    ' + SOK] : [x]))], ['s6-tekyon', K6([SOK], NO, [`p.getStates().setString("tema", "acik");`, '', ...TUR6()])], ['s6-ayni', K6([SOK], NO, [DEF6, '', ...TUR6(BOY6.replace(', u, ', ', URUNLER[0], '))])], ['s6-bastan', K6([SOK], NO, [DEF6, 'main(c);'])], ['s6-ortak', K6([SOK], NO, ['secili = secili === "koyu" ? "acik" : "koyu";', '', ...TUR6()], ['var secili = "koyu";', '', ...F('temasi(p)', 'return secili;')])], ['s6-dogru', C6]],
  },
}));
