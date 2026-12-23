// 100. ders: form denetimi. Denetim nedenini döner, uyarı alanın altında durur, düğme yazarken açılıp kapanır, kararı sunucu verir, aynı adı ilk basan alır, kurallar tabloda. Gösterilerin örnekleri: köpek adı, tabela sayacı, dondurmacı, sinema koltuğu, roket listesi. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\breturn\b/g, 'ritörn'], [/\bnull\b/g, 'nal'], [/\blabel\b/g, 'leybıl'], [/\bHandler\b/g, 'Hendlır'], [/\bhandler\b/g, 'hendlır'], [/\benabled\b/g, 'ineybıld'], [/\bundefined\b/g, 'andifaynd'], [/\bilkHata\b/g, 'ilk hata'], [/\blength\b/g, 'lengt']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f));
const RX = '/^[A-Za-z0-9_]+$/', EN3 = '"En az 3 harf"', EN16 = '"En çok 16 harf"', YAL = '"Yalnız harf, rakam ve _"';
const KIM = ['var p = c.getSubject();', 'var ctx = p.getUIContext();', ''], ADI = 'var ad = String(ctx.getData().getString("ad")).trim();', KURDU = 'p.send("§aKlan kuruldu: " + ad);', CIKIS = BL('if (ctx.isClosed())', 'return;');
/** Klan formunu açan main: en çok harf, yukarıdan yeri, düğmenin sonu, listesi */
const FORM = (harf, son = '', liste = [], y = '0.25') => F('main(c)', 'var p = c.getSubject();', 'var ui = mappet.createUI(c, "handler").background();', 'var form = ui.column(4);', '', `form.getCurrent().rxy(0.5, ${y}).w(160).anchor(0.5, 0);`, 'form.label("§lKlan kur").h(12);', `form.textbox("", ${harf}).id("ad").h(18);`, 'form.label("").id("uyari").h(12);', ...liste, `form.button("Kur").id("kur").h(18)${son};`, '', 'p.openUI(ui);');
const KAPALI = '.enabled(false)', UYAR = 'ctx.get("uyari").label("§c" + hata);', SIL = 'ctx.get("uyari").label("");', GOSTER = 'ctx.get("uyari").label(hata ? "§c" + hata : "§aUygun");', DUGME = 'ctx.get("kur").enabled(!hata);';
// 1: neden yanlış
const D1A = BL('if (ad.length < 3)', `return ${EN3};`), D1B = BL('if (ad.length > 16)', `return ${EN16};`), D1C = BL(`if (!${RX}.test(ad))`, `return ${YAL};`), DEN1 = [...D1A, '', ...D1B, '', ...D1C, '', 'return null;'];
const KUR1 = 'if (ctx.isClosed() || ctx.getLast() !== "kur")', SOR = 'var hata = denetle(ad);', DUR = BL('if (hata)', UYAR, 'return;'), SON1 = [SOR, '', ...DUR, '', SIL, KURDU];
const K1 = (den, son, ad = ADI) => ALT(F('denetle(ad)', ...den), FORM(32), F('handler(c)', ...KIM, ...BL(KUR1, 'return;'), '', ad, ...son)), B1 = K1(['return null;'], ['', KURDU]), C1 = K1(DEN1, SON1);
// 2: yazarken
const S3 = `if (ad.length < 3) return ${EN3};`, S16 = `if (ad.length > 16) return ${EN16};`, SRX = `if (!${RX}.test(ad)) return ${YAL};`, DEN2 = [S3, S16, SRX, '', 'return null;'];
const K2 = (dugme, govde) => ALT(F('denetle(ad)', ...DEN2), FORM(32, dugme), F('handler(c)', ...KIM, ...govde)), KURSA = BL('if (ctx.getLast() === "kur" && !hata)', KURDU), GOV2 = (g = [GOSTER, DUGME], son = KURSA) => [...CIKIS, '', ADI, SOR, '', ...g, '', ...son];
const B2 = K2('', [...BL(KUR1, 'return;'), '', ADI, ...SON1]), C2 = K2(KAPALI, GOV2());
// 4: hileli mektup
const RENKLER = ['var RENK = ["Kırmızı", "Mavi", "Yeşil"];', 'var KOD = ["§c", "§9", "§a"];'], LISTE = ['form.stringList(RENK, 0).id("renk").h(48);'], SIRA = 'var renk = ctx.getData().getInt("renk.index");', RENKSOR = BL('if (!hata && !KOD[renk])', 'hata = "Geçersiz renk";'), KURDU4 = 'p.send("Klan kuruldu: " + KOD[renk] + ad);';
const K4 = (...g) => ALT(RENKLER, F('denetle(ad)', ...DEN2), FORM(16, KAPALI, LISTE, '0.12'), F('handler(c)', ...KIM, ...CIKIS, '', ADI, SIRA, SOR, '', ...g)), KURSA4 = (k = 'ctx.getLast() === "kur" && !hata') => BL(`if (${k})`, KURDU4);
const B4 = K4(GOSTER, DUGME, '', '// Düğme kapalıyken nasılsa basılamaz.', ...KURSA4('ctx.getLast() === "kur"')), C4 = K4(...RENKSOR, '', GOSTER, DUGME, '', ...KURSA4());
// 5: aynı ad
const DEFTER = 'c.getServer().getStates()', ALINDI = `if (${DEFTER}.has(anahtar(ad))) return "Bu ad alındı";`, YAZ = `${DEFTER}.setString(anahtar(ad), p.getName());`, KAPA = 'p.closeUI();', DUYUR = 'c.send("§a" + p.getName() + ", " + ad + " klanını kurdu");', SOR5 = 'var hata = denetle(c, ad);';
const K5 = (sor, yaz, {an = 'return "klan_" + ad.toLowerCase();', ara = [], once = []} = {}) => ALT(F('anahtar(ad)', an), F('denetle(c, ad)', S3, S16, SRX, ...sor, '', 'return null;'), FORM(16, KAPALI), F('handler(c)', ...KIM, ...CIKIS, '', ADI, SOR5, '', ...ara, GOSTER, DUGME, ...once, '', ...BL('if (ctx.getLast() === "kur" && !hata)', ...yaz, KAPA, DUYUR))), B5 = K5([], []), C5 = K5([ALINDI], [YAZ]);
// 6: tablo
const KURAL = ['var KURAL = {', '    ad: [', '        ["En az 3 harf", function (v) { return v.length >= 3; }],', '        ["En çok 16 harf", function (v) { return v.length <= 16; }],', `        ["Yalnız harf, rakam ve _", function (v) { return ${RX}.test(v); }]`, '    ],', '    slogan: [', '        ["Slogan boş olamaz", function (v) { return v.length > 0; }],', '        ["En çok 24 harf", function (v) { return v.length <= 24; }]', '    ]', '};'];
const FORM6 = F('main(c)', 'var p = c.getSubject();', 'var ui = mappet.createUI(c, "handler").background();', 'var form = ui.column(4);', '', 'form.getCurrent().rxy(0.5, 0.15).w(160).anchor(0.5, 0);', 'form.label("§lKlan kur").h(12);', '', ...BL('for (var alan in KURAL)', 'form.textbox("", 64).id(alan).h(18).tooltip(alan);', 'form.label("").id("uyari_" + alan).h(12);'), '', 'form.button("Kur").id("kur").h(18).enabled(false);', '', 'p.openUI(ui);');
const DON6 = 'for (var i = 0; i < KURAL[alan].length; i++)', TUT = 'if (!KURAL[alan][i][1](deger))', DONDUR = 'return KURAL[alan][i][0];', ILK = [...BL(DON6, ...BL(TUT, DONDUR)), '', 'return null;'], GEZ = 'for (var alan in KURAL)', SOR6 = 'var hata = ilkHata(alan, String(veri.getString(alan)).trim());', YAZ6 = 'ctx.get("uyari_" + alan).label(hata ? "§c" + hata : "");', KIRLI = BL('if (hata)', 'temiz = false;'), TUR = [SOR6, '', YAZ6, '', ...KIRLI];
const K6 = (ilk, tur) => ALT(KURAL, F('ilkHata(alan, deger)', ...ilk), FORM6, F('handler(c)', ...KIM, ...CIKIS, '', 'var veri = ctx.getData();', 'var temiz = true;', '', ...(tur.length ? [...BL(GEZ, ...tur), ''] : []), 'ctx.get("kur").enabled(temiz);', '', ...BL('if (temiz && ctx.getLast() === "kur")', 'p.send("§aKlan kuruldu: " + veri.getString("ad"));'))), B6 = K6(['return null;'], []), C6 = K6(ILK, TUR);
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 4: [B4, C4], 5: [B5, C5], 6: [B6, C6]};
// ---- Gösterilerin örnekleri: kendi formları ----
const PENCERE = (y, baslik, ...parca) => F('main(c)', 'var p = c.getSubject();', 'var ui = mappet.createUI(c, "handler").background();', 'var form = ui.column(4);', '', `form.getCurrent().rxy(0.5, ${y}).w(160).anchor(0.5, 0);`, `form.label("§l${baslik}").h(12);`, ...parca, '', 'p.openUI(ui);'), NOT = 'form.label("").id("not").h(12);', YALNIZ = (id) => `if (ctx.isClosed() || ctx.getLast() !== "${id}") return;`;
const D1 = ALT(F('sorun(ad)', 'return null;'), PENCERE('0.25', 'Gemine ad ver', 'form.textbox("", 32).id("ad").h(18);', NOT, 'form.button("Tamam").id("tamam").h(18);'), F('handler(c)', ...KIM, YALNIZ('tamam'), '', 'var ad = String(ctx.getData().getString("ad"));', '', 'p.send("§aGeminin adı: " + ad);'));
const D2 = ALT(PENCERE('0.25', 'Tabela yaz', 'form.textbox("", 32).id("yazi").h(18);', 'form.label("Kalan: 10").id("kalan").h(12);', 'form.button("As").id("as").h(18);'), F('handler(c)', ...KIM, YALNIZ('as'), '', 'var kalan = 10 - String(ctx.getData().getString("yazi")).length;', '', 'ctx.get("kalan").label("Kalan: " + kalan);', 'p.send("§aTabela asıldı!");'));
const D4 = ALT(['var TAT = ["Çilek", "Limon"];', 'var FIYAT = [5, 3];'], PENCERE('0.2', 'Dondurmacı', 'form.stringList(TAT, 0).id("tat").h(32);', NOT, 'form.button("Al").id("al").h(18);'), F('handler(c)', ...KIM, YALNIZ('al'), '', 'var tat = ctx.getData().getInt("tat.index");', '', 'ctx.get("not").label("§a" + TAT[tat] + ": " + FIYAT[tat] + " altın");'));
const D5 = ALT(PENCERE('0.25', 'Koltuğunu seç', 'form.trackpad(14).id("no").integer().limit(1, 20).h(18);', 'form.button("Al").id("al").h(18);'), F('handler(c)', ...KIM, YALNIZ('al'), '', 'var yer = "koltuk_" + ctx.getData().getInt("no");', 'var defter = c.getServer().getStates();', '', 'p.closeUI();', 'c.send("§a" + p.getName() + ": " + yer);'));
const D6 = ALT(['var LISTE = [', '    ["Yakıtı az", function (r) { return r.yakit >= 50; }],', '    ["Kapısı açık", function (r) { return r.kapi === "kapalı"; }]', '];'], ['var ROKET = {', '    Kartal: { yakit: 20, kapi: "kapalı", x: 0, renk: 14 },', '    Atmaca: { yakit: 90, kapi: "kapalı", x: -4, renk: 11 }', '};'], F('ilkSorun(r)', ...BL('for (var i = 0; i < LISTE.length; i++)', 'if (!LISTE[i][1](r)) return LISTE[i][0];'), '', 'return null;'),
  F('main(c)', 'var hazir = true;', '', ...BL('for (var ad in ROKET)', 'var sorun = ilkSorun(ROKET[ad]);', '', 'c.send(ad + ": " + (sorun || "temiz"));', 'hazir = !sorun;'), '', 'c.send(hazir ? "§aKalkış!" : "§cBeklemede");', 'firlat(c, hazir);'),
  ['// ---- Hazır parçalar ----'], F('firlat(c, hazir)', ...BL('for (var ad in ROKET)', 'koy(c, "air", ROKET[ad].x - 1, 64, 0);', 'ciz(c, ROKET[ad], 64);', 'if (hazir) ucur(c, ROKET[ad], 64);')), F('koy(c, blok, x, y, renk)', 'c.getWorld().setBlock(mappet.createBlockState("minecraft:" + blok, renk), x, y, 10);'), F('ciz(c, r, y)', 'for (var k = 0; k < 4; k++) koy(c, "wool", r.x, y + k, k < 3 ? r.renk : 0);'),
  F('ucur(c, r, y)', 'var w = c.getWorld(),', '    tam = r.yakit >= 50;', '', 'w.spawnParticles(mappet.getParticleType(tam ? "cloud" : "largesmoke"), true, r.x + 0.5, y, 10.5, 30, 0.5, 0.3, 0.5, 0.02);', 'if (!tam) return c.scheduleScript(40, function (c2) { patla(c2, r); });', '', 'if (y === 64) w.playSound("minecraft:entity.firework.launch", r.x, 65, 10, 1, 1);', 'koy(c, "air", r.x, y, 0);', 'if (y < 69) ciz(c, r, y + 1);', 'else for (var k = 1; k < 4; k++) koy(c, "air", r.x, y + k, 0);', 'if (y < 69) c.scheduleScript(3, function (c2) { ucur(c2, r, y + 1); });'),
  F('patla(c, r)', 'var w = c.getWorld();', '', 'w.spawnParticles(mappet.getParticleType("lava"), true, r.x + 0.5, 66, 10.5, 50, 0.6, 0.8, 0.6, 0.02);', 'w.spawnParticles(mappet.getParticleType("largesmoke"), true, r.x + 0.5, 66, 10.5, 40, 0.8, 0.8, 0.8, 0.05);', 'w.playSound("minecraft:entity.generic.explode", r.x, 65, 10, 1, 1);', 'koy(c, "air", r.x, 67, 0);', 'koy(c, "wool", r.x - 1, 64, 0);'));
/** Bir fonksiyon boş bırakılmış / soruluyor mu (durum aramaları) */
const DENBOS = 'function denetle\\(ad\\)\\s*\\{\\s*return null;\\s*\\}', SORAR = '[=(!] *denetle\\(', ILKBOS = 'function ilkHata\\(alan, deger\\)\\s*\\{\\s*(?://[^\\n]*\\s*)?return null;\\s*\\}';
// ---- Denenecek yanlışların kısa yazılışı ----
const DEG = (l, ...cift) => l.map((x) => cift.reduce((y, [a, b]) => y.replace(a, () => b), x)), CIK = (l, ...at) => l.filter((x) => !at.includes(x.trim()));
// ---- Dünyalar: adımların ortam satırlarıyla aynı ----
const O4 = {kontrol: ['paket'], paketler: [['Hileli: ad "x", Kur', {ad: 'x', renk: 'Kırmızı', 'renk.index': 0, kur: 2}, 'kur'], ['Hileli: 99. renk', {ad: 'Kurtlar', renk: 'Altın', 'renk.index': 99, kur: 2}, 'kur']]}, O5 = {oyuncular: ['Ece'], kontrol: ['paket'], paketler: [['Ece de Kurtlar adını alsın', {ad: 'Kurtlar', kur: 2}, 'kur', 'Ece']]};
const OD = {kontrol: ['paket'], paketler: [['Hileli: 7. tat', {tat: 'Bedava', 'tat.index': 7, al: 1}, 'al']]}, OB = {oyuncular: ['Ece'], defterGoster: true, kontrol: ['paket'], paketler: [['Ece 14. koltuğu istiyor', {no: 14, al: 1}, 'al', 'Ece']]};
// ---- Tahta ----
const D3 = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; }, BOS = [...D3('air', -14, 64, -4, 14, 74, 24), ...D3('grass', -8, 63, -4, 9, 63, 16)];
const B = (y, yazi, r, an, son, punto = 140) => ({t: 'buyuk', x: 0, w: 1920, y, yazi, punto, r, an, ...(son ? {son} : {})}), ALTA = (y, l, punto) => l.map(([yazi, r, an], i) => B(y, yazi, r, an, l[i + 1]?.[2], punto)), KUTU = (x, y, boy, ad, r, an, deger) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger}), KART = (x, y, w, yazi, r, an, son, punto = 76) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi].flat(), ...(son ? {son} : {})});
const KAGIT = (x, y, w, baslik, isler, an, okuma) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(okuma ? {okuma} : {})}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o}), TOP = (an, x, y, z, n = 14, d = 0.4, ad = 'cloud') => [an, ad, x, y, z, n, d, 0], KISI = (tur, x, z, yon, o) => ({tur, x, z, yon, ...o});
const ZA = (an, k) => { if (typeof an === 'number') return an + k; const [, z, e] = an.match(/^(.*?)([+-]\d+)?$/), t = +(e ?? 0) + k; return t ? `${z}${t > 0 ? '+' : ''}${t}` : z; };
/** Demir kapılı duvar, kapının üstünde tabela */
const KAPI = (acik) => [['iron_door', 0, 64, 7, acik ? 4 : 0], ['iron_door', 0, 65, 7, acik ? 4 : 0]], DUVAR = [...D3('planks', -5, 64, 7, 6, 67, 7).filter(([, x, y]) => x || y > 65), ...KAPI(0)], TABELA = (yazi, r) => KART(812, 106, 296, yazi, r, 8, undefined, 52), ON = [[0, 0.5, -0.4, 0, 3, 1.9]];
/** Yandan görünen araba: arka tamponu z + 2 */
const ARABA = (z) => [...D3('air', 0, 64, 0, 1, 65, 10), ...D3('wool', 0, 64, z, 1, 64, z + 2, 14), ...D3('glass', 0, 65, z + 1, 1, 65, z + 1)], ISIK = (m) => D3('wool', 0, 67, 11, 1, 67, 11, m), GIT = (an, z1, z2, ara) => Array.from({length: z2 - z1 + 1}, (_, i) => [ZA(an, i * ara), ARABA(z1 + i)]);
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], OY_ = (z) => [z, 'fare', 'oyun'], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], DEFT = (z) => [z, 'fare', 'defter'], CAL = (z) => [z, 'tikla', 'calistir'], UI = (z, id) => [z, 'panelbas', 'ui/' + id], YZ = (z, id, m, sil) => [z, 'panelyaz', 'ui/' + id, m, sil], UF = (z, id) => [z, 'fare', 'panel:ui/' + id], KAP = (z) => [z, 'panelbas', 'ui-kapat'], PAK = (z, n) => [z, 'panelbas', 'paket/' + n], IPU = [['ipucu']], YAPI = (l) => IC(l).join('\n');
const ROKETLER = [[0, 14], [-4, 11]].flatMap(([x, m]) => [...D3('wool', x, 64, 10, x, 66, 10, m), ['wool', x, 67, 10, 0]]);

export default ders(oku({
  slug: 'form-denetimi', no: 100, seviye: 'zor', baslik: 'Form denetimi',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 2, kod: C2, ortam: {}, duzen: 'oyun', on: 1.2, art: 0.9, c: [
      'Klan formum artık konuşuyor. İki harf yazıyorum.',
      ['En az üç harf diyor. Düğme de uyuyor, basılmıyor.', null, 0.2],
      ['Adı tamamlıyorum. Uygun! Düğme uyandı.', null, 0.2],
      ['Basıyorum. Klan kuruldu!', null, 0.4],
    ], i: [CAL(2), YZ('@0:iki', 'ad', 'Ku'), UF('@1:harf', 'uyari'), UF('@1:düğme', 'kur'), YZ('@2', 'ad', 'rtlar'), UF('@2:uygun', 'uyari'), UI('@3', 'kur'), KAP('@3:klan'), ['@3:kuruldu', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 4, kod: C4, ortam: O4, duzen: 'oyun', on: 0.9, art: 1.2, c: [
      'Şimdi düğme kapalı. Ama bir hileci, düğmeye hiç basmadan aynı mektubu yolluyor.',
      ['Kapıda kaldı! Listede olmayan bir rengi istedi, onu da alamadı.', null, 0.3],
      'Bu bekçiyi bugün sen yazacaksın.',
    ], i: [CAL(2), UF('@0:kapalı', 'kur'), PAK('@0:mektubu', 0), UF('@1:kaldı', 'uyari'), PAK('@1:rengi', 1), UF('@1:alamadı', 'uyari'), ['@2:sen', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Yüzüncü derstesin, kutlu olsun! Geçen derste formu okudun. Ama formun, ne yazılsa kabul ediyor.',
      'Bugün kapıya bir bekçi koyacaksın. Nedenini söyleyecek, yazarken uyaracak, hileciyi çevirecek, aynı adı iki kişiye vermeyecek.',
    ], perde: {gorsel: GIRIS(100, 'Zor', 'Form denetimi', [['Neden yanlış, söyle', '@1:nedenini'], ['Yazarken göster', '@1:yazarken'], ['Hileli mektubu çevir', '@1:hileciyi'], ['Aynı ad bir kişiye', '@1:aynı']])}},
    // ---- 1: neden yanlış ----
    {ad: 'bekci', kisim: 'anlat', bolum: 'Nedenini söyleyen bekçi', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Bir kulübün kapısındasın. Bekçi sana bakıyor, giremezsin diyor. Neden? Söylemiyor.',
      'Şapkanı değiştirdin, olmadı. Bir daha değiştirdin, yine olmadı. Elinde yalnız tahmin var.',
      'İyi bekçi ne der? Davetiyen yok! Kâğıdını gösterirsin, kapı açılır.',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 690, 'Kulüp', {bak: ON, canlilar: [KISI('villager', -0.9, 5.7, 180, {ad: 'Bekçi', salla: ['@0:giremezsin', '@1:olmadı', '@1:yine', '@2:davetiyen']}), KISI('player', 1.5, 4.5, 0, {ad: 'Sen', bit: '@2:kâğıdını', salla: ['@0:neden']}), KISI('player', 1.5, 4.5, 40, {ad: 'Sen', el: 'paper', bas: '@2:kâğıdını', bit: '@2:kapı', salla: ['@2:kâğıdını+4']}), KISI('player', 1.5, 4.5, 0, {ad: 'Sen', el: 'paper', bas: '@2:kapı', yol: [['@2:kapı', 1.5, 4.5], ['@2:kapı+14', 0.5, 5.2], ['@2:kapı+44', 0.5, 9]]})],
        ek: [[0, [...BOS, ...DUVAR]], ['@1:şapkanı', [['wool', 1, 66, 4, 14]]], ['@1:bir', [['wool', 1, 66, 4, 11]]], ['@2', [['air', 1, 66, 4]]], ['@2:kapı', KAPI(1)]],
        parcacik: [TOP('@0:giremezsin', -0.9, 66.3, 5.5, 8, 0.3, 'angryVillager'), TOP('@1:şapkanı', 1.5, 66.5, 4.5), TOP('@1:olmadı', -0.9, 66.3, 5.5, 8, 0.3, 'angryVillager'), TOP('@1:bir', 1.5, 66.5, 4.5), TOP('@1:yine', -0.9, 66.3, 5.5, 8, 0.3, 'angryVillager'), TOP('@2:kapı', 0.5, 65.3, 6.6, 16, 0.5, 'happyVillager')]}),
      TABELA('KULÜP', 'sari'), ...ALTA(800, [['Bekçi kapıda', 'mavi', 8], ['Giremezsin! Neden?', 'pembe', '@0:giremezsin'], ['Şapkadan mı?', 'sari', '@1'], ['Tahmin et dur', 'pembe', '@1:elinde'], ['Davetiyen yok!', 'yesil', '@2:davetiyen'], ['Nedeni bildin, girdin', 'yesil', '@2:kapı']], 150),
    ]}},
    {ad: 'gemi', gosteri: true, adim: 1, kod: D1, ortam: {}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Bir gemiye ad veriyorum. Yedi yazıp basıyorum.',
      ['Kabul etti! Adında rakam olan gemi istemiyorum.', null, 0.2],
      ['Bekçi fonksiyonum hep boş dönüyor. Rakam görürse, nedenini yazı olarak versin.', null, 0.2],
      ['Düğmeye basılınca bekçiye soruyorum. Bir neden geldiyse yaz ve dur.', null, 0.2],
      ['Bir daha. Gemi suya inmedi, ama neden nerede? Pencerenin arkasında, karanlıkta!', null, 0.3],
      ['Nedeni kutunun altındaki boş yazıya yolluyorum. label o yazıyı değiştirir.', null, 0.2],
      ['Yedi, tamam. İşte, tam kutunun altında!', null, 0.4],
    ], i: [CAL('@0'), YZ('@0:yedi', 'ad', '7'), UI('@0:basıyorum', 'tamam'), KAP('@1'), SOH('@1:adında'), ['@2', 'fare', '3:return null'], ['@2:rakam', 'ekle', 2, '    if (/[0-9]/.test(ad)) return "Adda rakam olmaz";\n'], ['@3:bekçiye', 'ekle', 30, YAPI(['var neden = sorun(ad);', '', ...BL('if (neden)', 'p.send("§c" + neden);', 'return;')])], CAL('@4'), YZ('@4:bir+20', 'ad', '7'), UI('@4:gemi', 'tamam'), SOH('@4:arkasında'), KAP('@5'), ['@5:kutunun', 'degistir', 35, 'p.send(', 'ctx.get("not").label('], CAL('@6'), YZ('@6:yedi', 'ad', '7'), UI('@6:tamam', 'tamam'), UF('@6:altında', 'not')]},
    {ad: 'kalip', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Üçüncü kuralın için hazır bir kalıp var. Soldan sağa okuyalım.',
      'Şapka, baştan başla demek. Köşeli parantezin içinde izinliler durur. Harf, rakam ve alt çizgi.',
      'Artı, bir ya da daha çok. Dolar, sona kadar. Yani adın tamamı izinlilerden olmalı.',
      'Boşluk izinli değil, kara kartal geçemez. Başına ünlem koyarsan, uymuyorsa diye sorarsın.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 160, y: 200, w: 1600, punto: 112, gir: 4, goster: 4, parcalar: [['/'], ['^', 'baştan', '@1:şapka', 'mavi', 'ust'], ['[A-Za-z0-9_]', 'izinliler', '@1:köşeli', 'yesil'], ['+', 'bir ya da çok', '@2:artı', 'sari', 'ust'], ['$', 'sona kadar', '@2:dolar', 'turuncu'], ['/']]},
      ...ALTA(760, [['Soldan sağa oku', 'mavi', '@0:soldan'], ['A-Z  a-z  0-9  _', 'yesil', '@1:harf'], ['Adın tamamı uymalı', 'sari', '@2:yani'], ['kara kartal: boşluk var!', 'pembe', '@3']], 150).map((x, i) => (i === 3 ? {...x, son: '@3:başına'} : x)), KART(180, 770, 1560, 'if (!/^[A-Za-z0-9_]+$/.test(ad))', 'yesil', '@3:başına', undefined, 72),
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. denetle fonksiyonu üç kurala baksın. Üç harften kısa, on altı harften uzun, bir de kalıba uymayan. Her biri nedenini dönsün.',
      'Kur basılınca adı denetle. Hata varsa kutunun altındaki yazıya kırmızı koy ve dur.',
    ], i: [['@0:denetle', 'isaret', '3:return null;', '@1'], GOR('@0:kalıba'), ['@1:hata', 'fare', '33:p.send'], ['@1:hata', 'isaret', '33:p.send(']]},
    // ---- 2: yazarken ----
    {ad: 'park', bolum: 'Yazarken göster', gosteri: true, adim: 2, kod: B2, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Araba geri geri park ediyor. Duvarı çarpınca öğrendi. Güm!',
      'O yüzden arabalarda sensör var. Yaklaştıkça ışık değişir. Sarı, kırmızı, dur!',
      'Form da böyle olsun. Düğmeye basınca değil, sen yazarken söylesin.',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 690, 'Park yeri', {bak: [[0, -6.4, 6, -90, 14, 2.6]], canlilar: [], ek: [[0, [...BOS, ...D3('stone', -2, 63, 0, 3, 63, 13), ...D3('stonebrick', -1, 64, 11, 2, 66, 11), ...ARABA(1)]], ...GIT('@0:araba', 2, 5, 13), ...GIT('@0:çarpınca', 6, 8, 7), ['@1', [...ARABA(1), ...ISIK(5)]], ...GIT('@1:sensör', 2, 4, 12), ['@1:sarı', [...ARABA(5), ...ISIK(4)]], ['@1:kırmızı', [...ARABA(6), ...ISIK(14)]], ['@1:dur', ARABA(7)], ['@2', [...ARABA(7), ...ISIK(5)]]],
        parcacik: [TOP('@0:güm', 0.5, 65, 10.8, 30, 0.6, 'largesmoke'), TOP('@0:güm', 0.5, 65, 10.8, 24, 0.5, 'lava'), TOP('@1:sarı', 0.5, 68.2, 11, 8, 0.4), TOP('@1:kırmızı', 0.5, 68.2, 11, 8, 0.4), TOP('@1:dur', 0.5, 66.4, 8.5, 14, 0.6, 'happyVillager')]}),
      ...ALTA(800, [['Duvar nerede?', 'mavi', 8], ['Güm! Geç öğrendi', 'pembe', '@0:güm'], ['Sensör yolda uyarır', 'yesil', '@1'], ['Sarı, kırmızı, dur!', 'sari', '@1:sarı'], ['Form da yazarken söylesin', 'mavi', '@2']], 150),
    ]}},
    {ad: 'tabela', gosteri: true, adim: 2, kod: D2, ortam: {}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Tabelaya en çok on harf sığıyor. Yazıyorum, sayaç kımıldamıyor.',
      ['Basınca dört dedi. Geç öğrendim!', null, 0.2],
      ['Suçlu bu satır. Düğmeden gelmediyse hemen çık diyor. O soruyu siliyorum.', null, 0.2],
      ['Ama şimdi de her harfte tabela asılır. Asmadan önce, düğme mi diye soruyorum.', null, 0.2],
      ['Son satır düğmeye. enabled evet alırsa açar, hayır alırsa kapatır. Kalan sıfırın altına inmediyse, evet.', null, 0.2],
      ['Yazıyorum, sayaç iniyor. Taştı, düğme söndü! Siliyorum, yine yandı.', null, 0.4],
    ], i: [CAL('@0'), YZ('@0:yazıyorum', 'yazi', 'Market'), UF('@0:sayaç', 'kalan'), UI('@1', 'as'), UF('@1:dört', 'kalan'), KAP('@2'), ['@2:satır', 'fare', '21:ctx.getLast'], ['@2:soruyu', 'degistir', 21, ' || ctx.getLast() !== "as"', ''], ['@3:asmadan', 'degistir', 26, 'p.send(', 'if (ctx.getLast() === "as") p.send('], ['@4:satır', 'ekle', 25, '    ctx.get("as").enabled(kalan >= 0);'], CAL('@5'), YZ('@5:yazıyorum', 'yazi', 'Köy '), YZ('@5:iniyor', 'yazi', 'Bakkalı'), UF('@5:söndü', 'as'), YZ('@5:siliyorum', 'yazi', '', 2), UF('@5:yandı', 'as')]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Düğme kapalı doğsun. Handler her harfte uyarıyı ve düğmeyi güncellesin.',
      'Ad uygunsa altında yeşil bir uygun yazsın. Klanı ise yine yalnız Kur düğmesi kursun.',
    ], i: [['@0:kapalı', 'isaret', '20:form.button("Kur")', '@0:handler'], ['@0:handler', 'isaret', '30:ctx.getLast()', '@1'], ['@1:altında', 'fare', '44:ctx.get("uyari")'], ['@1:klanı', 'fare', '45:p.send']]},
    // ---- 3: hangisi korur ----
    {ad: 'soru', bolum: 'Küçük bir soru', soru: 3, duzen: 'soru', c: ['Şimdi aynı soru iki yerde duruyor. Biri düğmeyi kapatıyor, öteki düğmeye basılınca yeniden soruyor. Birini silmen gerekse, hangisi kalmalı?']},
    {ad: 'dokun', gosteri: true, adim: 2, kod: C2, ortam: {}, duzen: 'kod', c: ['O satırı kodda bul. Hilecinin de geçemeyeceği kapı hangisi? Üstüne dokun.'], i: [['@0', 'fare', '25:handler']],
      dokun: {dogru: ['41:if (ctx.getLast() === "kur" && !hata)'], yakin: ['39:ctx.get("kur").enabled(!hata);', '20:form.button("Kur")', '36:var hata = denetle(ad);'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    // ---- 4: hileli mektup ----
    {ad: 'kapali', bolum: 'Hileli mektup', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Bir dükkânın kapısında kapalı yazıyor. Dürüst müşteri okur, döner gider.',
      'Ama kapı kilitli değil. Hileci tabelaya bakmaz, kolu çevirir. İçeride!',
      'Kapalı düğme de bir tabeladır, oyuncunun ekranında asılı durur. Kilit ise sende, sunucuda.',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 690, 'Dükkân', {bak: ON, canlilar: [KISI('player', 3.4, 3, 0, {ad: 'Müşteri', yol: [[0, 4.6, 2.4], ['@0:kapısında', 1, 5], ['@0:okur', 1, 5], ['@0:gider', 6, 4]], bit: '@1'}), KISI('skeleton', -3.4, 3, 0, {ad: 'Hileci', bas: '@1', yol: [['@1', -4, 3], ['@1:tabelaya', 0.5, 5], ['@1:çevirir+8', 0.5, 5], ['@1:içeride+14', 0.5, 9.5]], bit: '@2'}), KISI('skeleton', -1.2, 4.8, 20, {ad: 'Hileci', bas: '@2:kilit', salla: ['@2:sende', '@2:sunucuda']})],
        ek: [[0, [...BOS, ...DUVAR]], ['@1:çevirir', KAPI(1)], ['@2', KAPI(0)], ['@2:kilit', [...D3('iron_block', 0, 64, 7, 0, 65, 7)]]], parcacik: [TOP('@1:çevirir', 0.5, 65.2, 6.7, 14, 0.4), TOP('@2:kilit', 0.5, 65.2, 6.6, 20, 0.5), TOP('@2:sunucuda', -1.2, 66.6, 4.6, 8, 0.3, 'angryVillager')]}),
      TABELA('KAPALI', 'pembe'), ...ALTA(800, [['Dürüst müşteri döner', 'mavi', 8], ['Tabela kilit değildir', 'pembe', '@1'], ['Hileci içeride!', 'pembe', '@1:içeride'], ['Kapalı düğme = tabela', 'sari', '@2'], ['Sunucudaki soru = kilit', 'yesil', '@2:kilit']], 150),
    ]}},
    {ad: 'dondurma', gosteri: true, adim: 4, kod: D4, ortam: OD, duzen: 'esit', on: 0.5, art: 1, c: [
      'Dondurmacıda iki tat var. Limon alıyorum, üç altın. Güzel.',
      ['Hileci ise listede olmayan yedinci tadı istiyor.', null, 0.3],
      ['undefined! Ne tadı belli, ne fiyatı, yine de sattı. Listeden gelen sıraya da güvenilmez.', null, 0.2],
      ['Tabloda fiyatı yoksa, öyle bir tat yok. Söyle ve dur.', null, 0.2],
      ['Yine deniyor. Yok dedik! Limon hâlâ üç altın.', null, 0.4],
    ], i: [CAL('@0'), UI('@0:limon', 'tat/1'), UI('@0:alıyorum+16', 'al'), UF('@0:altın', 'not'), PAK('@1:yedinci', 0), UF('@2', 'not'), KAP('@2:listeden'), ['@3', 'fare', '2:FIYAT'], ['@3:öyle', 'ekle', 26, '\n' + YAPI(BL('if (!FIYAT[tat])', 'ctx.get("not").label("§cÖyle tat yok");', 'return;'))], CAL('@4'), PAK('@4:deniyor', 0), UF('@4:yok', 'not'), UI('@4:limon', 'tat/1'), UI('@4:hâlâ+16', 'al')]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Çalıştır, sonra alttaki iki hileli düğmeye bas. Bak, ikisi de klan kuruyor!',
      'Sunucuda iki şey sor. Ad temiz mi, renk tabloda var mı? Renk yoksa hata kutusuna geçersiz renk koy, uyarı onu göstersin.',
    ], i: [['@0:çalıştır', 'fare', 'calistir'], ['@0:hileli', 'fare', 'panel:paket/0'], ['@1:sunucuda', 'isaret', '47:if (ctx.getLast() === "kur")'], ['@1:renk', 'fare', '40:var renk'], ['@1:hata', 'fare', '41:var hata']]},
    // ---- 5: aynı ad ----
    {ad: 'koltuk', bolum: 'Önce basan alır', gosteri: true, adim: 5, kod: B5, ortam: O5, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Sinemada iki gişe var. Birinde sen, ötekinde Ece. İkinizin ekranında da on dört numara boş görünüyor.',
      'Sen düşünürken Ece parayı verdi. Senin ekranın hâlâ boş diyor. Peki gişe ne yapar?',
      'Para verildiği anda deftere bir daha bakar. Defter de tektir, iki gişe aynı deftere yazar.',
    ], perde: {gorsel: [
      OYUN(370, 20, 740, 480, 'Sinema', {bak: [[0, 0.5, -0.6, 0, 6, 2]], canlilar: [KISI('villager', 2.5, 6.6, 180, {salla: ['@2:para']}), KISI('villager', -1.5, 6.6, 180, {salla: ['@1:parayı', '@2:yazar']}), KISI('player', 2.5, 3.8, 0, {ad: 'Sen', salla: ['@0:sen', '@2:para']}), KISI('player', -1.5, 3.8, 0, {ad: 'Ece', salla: ['@0:ece', '@1:parayı']})],
        ek: [[0, [...BOS, ...D3('planks', 1, 64, 5, 4, 64, 5), ...D3('planks', -3, 64, 5, 0, 64, 5), ...D3('wool', -4, 64, 9, 5, 67, 9, 14), ...D3('wool', -2, 65, 9, 3, 66, 9, 0)]]], parcacik: [TOP('@1:parayı', -1.5, 65.4, 5.4, 14, 0.4, 'happyVillager'), TOP('@2:bakar', 2.5, 65.4, 5.4, 8, 0.4, 'angryVillager')]}),
      KAGIT(1150, 50, 420, 'Tek defter', [['14: Ece', '@1:parayı']], '@0:on', [[1, '@2:deftere'], [1, '@2:defter']]),
      KUTU(620, 510, 290, 'senin ekranın', 'mavi', '@0:ikinizin', [['@0:boş', 'boş'], ['@2:bakar', 'dolu']]), KUTU(1010, 510, 290, 'Ece’nin ekranı', 'mor', '@0:ikinizin', [['@0:boş', 'boş'], ['@1:parayı', 'aldı']]),
      ...ALTA(925, [['İki ekran da boş diyor', 'mavi', '@0:ikinizin'], ['Önce Ece bastı', 'turuncu', '@1'], ['Ekranın geride kaldı', 'pembe', '@1:senin'], ['Basıldığı an sor', 'yesil', '@2'], ['Defter tek', 'yesil', '@2:defter']], 112),
    ]}},
    {ad: 'bilet', gosteri: true, adim: 5, kod: D5, ortam: OB, duzen: 'esit', on: 0.5, art: 1, c: [
      'On dördüncü koltuğu alıyorum. Şimdi Ece de aynısını istiyor.',
      ['İkimize de sattı! Kucak kucağa mı oturacağız?', null, 0.3],
      ['Satınca ortak deftere yazıyorum. Satırın adı koltuk, değeri de alanın adı.', null, 0.2],
      ['Satmadan önce de deftere soruyorum. Orada varsa dolu de, kimin aldığını söyle ve dur.', null, 0.2],
      ['Yine ben aldım. Ece istiyor. Dolu! Defterde benim adım var.', null, 0.4],
    ], i: [CAL('@0'), UI('@0:alıyorum', 'al'), PAK('@0:ece', 0), SOH('@1'), ['@2:deftere', 'ekle', 23, '\n    defter.setString(yer, p.getName());'], ['@2:satırın', 'fare', '25:yer'], ['@2:değeri', 'fare', '25:p.getName'], ['@3:deftere', 'ekle', 23, '\n' + YAPI(BL('if (defter.has(yer))', 'c.send("§cDolu: " + defter.getString(yer));', 'return;'))], CAL('@4'), UI('@4:ben', 'al'), PAK('@4:ece', 0), SOH('@4:dolu'), DEFT('@4:defterde')]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Denetime dördüncü kuralı ekle. Bu ad ortak defterde varsa, alındı desin.',
      'Klan kurulunca da adı deftere yaz, değeri kuranın adı olsun. anahtar fonksiyonu hazır, büyük küçük harfi eşitliyor.',
    ], i: [['@0:denetime', 'isaret', '12:return null;', '@1'], ['@1:klan', 'isaret', '48:p.closeUI();'], ['@1:anahtar', 'fare', '3:return "klan_"']]},
    // ---- 6: kurallar tabloda ----
    {ad: 'havuz', bolum: 'Kurallar tabloda', gosteri: true, adim: 6, kod: B6, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Havuzun girişinde bir tabela var. Görevli yukarıdan aşağı okur. Bone tamam, duş yok! İlk uymadığını söyler.',
      'Yeni bir kural mı geldi? Görevliye yeni bir şey öğretmezsin, tabelaya bir satır eklersin.',
      'Kodda her satır iki parça. Söylenecek yazı, bir de uygun mu diye bakan küçük bir fonksiyon.',
    ], perde: {gorsel: [
      OYUN(330, 40, 740, 640, 'Havuz', {bak: [[0, 0.5, -1.2, 0, 9, 2.1]], canlilar: [KISI('villager', -1.3, 4.6, 180, {ad: 'Görevli', salla: ['@0:okur', '@0:duş', '@1:öğretmezsin']}), KISI('player', 1.9, 4.6, 40, {ad: 'Can', salla: ['@0:bone']})],
        ek: [[0, [...BOS, ...D3('stone', -6, 63, 6, 7, 63, 13), ...D3('water', -4, 63, 7, 5, 63, 12)]], ['@0:bone', [['wool', 1, 66, 4, 11]]]], parcacik: [TOP('@0:duş', -1.3, 66.3, 4.4, 8, 0.3, 'angryVillager'), TOP('@1:satır', -1.3, 66.3, 4.4, 10, 0.4, 'happyVillager')]}),
      KAGIT(1110, 60, 500, 'Kurallar', [['Bone tak', 8], ['Duş al', 14], ['Koşma', 20], ['Top yok', '@1:satır']], 8, [[1, '@0:bone'], [2, '@0:duş'], [4, '@1:satır+10']]),
      ...ALTA(800, [['Yukarıdan aşağı oku', 'mavi', 8], ['İlk uymayanı söyle', 'pembe', '@0:ilk'], ['Yeni kural, yeni satır', 'yesil', '@1']], 140).map((x, i) => (i === 2 ? {...x, son: '@2'} : x)),
      {t: 'parcali', x: 160, y: 760, w: 1600, punto: 84, gir: '@2', goster: '@2', parcalar: [['['], ['"Bone tak"', 'söylenecek yazı', '@2:söylenecek', 'sari', 'ust'], [', '], ['function (v) { … }', 'uygun mu?', '@2:uygun', 'yesil'], [']']]},
    ]}},
    {ad: 'roket', gosteri: true, adim: 6, kod: D6, ortam: {bloklar: ROKETLER}, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Kalkıştan önce her roket iki kuraldan geçiyor. Köşeli birdeki fonksiyon soruyor, sıfırdaki yazı nedenini söylüyor.',
      ['Kartal’ın yakıtı az, ama kalkış dedi. Güm! Kartal yerde kaldı.', null, 0.3],
      'Çünkü bu kutuya her turda yeniden yazdım. Sona kalan Atmaca temizdi, Kartal’ın sorununu sildi.',
      ['Oysa baştan evet diyorum. Tek bir sorun onu hayır yapsın, bir daha evet yapan olmasın.', null, 0.2],
      ['Bu kez bekledi. Kartal’a yakıt koyuyorum.', null, 0.2],
      ['İkisi de temiz, kalkış!', null, 1],
    ], i: [['@0:birdeki', 'fare', '15:[1](r)'], ['@0:sıfırdaki', 'fare', '15:[0]'], CAL('@1:yakıtı'), SOH('@1:kalkış'), OY_('@1:güm'), ['@2:kutuya', 'fare', '30:hazir = '], ['@2:atmaca', 'fare', '8:Atmaca'], ['@3:baştan', 'fare', '23:var hazir'], ['@3:sorun', 'degistir', 30, 'hazir = !sorun;', 'if (sorun) hazir = false;'], CAL('@4'), SOH('@4:bekledi'), ['@4:yakıt', 'degistir', 7, '20', '80'], CAL('@5'), ['@5:kalkış', 'kutla', 'oyun']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. ilkHata, alanın kurallarını sırayla sorsun. İlk tutmayanın yazısını dönsün, hepsi tutuyorsa null.',
      'handler içinde de bütün alanları gez. Hatayı o alanın altına yaz. Hata varsa temiz kutusunu hayır yap.',
    ], i: [['@0:sırayla', 'isaret', '15:return null;', '@1'], ['@0:kurallarını', 'fare', '1:var KURAL'], ['@1:gez', 'isaret', '49:var temiz = true;'], ['@1:altına', 'fare', '30:"uyari_" + alan']]},
    // ---- Kendi oyununda ----
    {ad: 'sira7', bolum: 'Kendi oyununda yap', gorev: 7, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi dünyana geç. Boş, kısa ve boşluklu ad dene. Sonra kapalı düğmeye bas.',
      'Bir arkadaşın varsa, aynı adı aynı anda isteyin. Yalnız biriniz almalı. Yaptıkça işaretle.',
    ], i: [['@0:boş', 'fare', 'madde-0'], ['@0:düğmeye', 'fare', 'madde-1'], ['@1:aynı', 'fare', 'madde-2'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kod: C6, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Hatanın nedenini söyle, hem de yazarken, kutunun altında.',
      'Düğme yalnız yol gösterir, kararı sunucu verir. Ortak bilgi ortak defterde durur. Kurallar da tabloda.',
    ], perde: {gorsel: OZET([['Nedenini kutunun altında söyle', '@0:nedenini'], ['Düğme yol gösterir', '@1:düğme'], ['Kararı sunucu verir', '@1:kararı'], ['Alınan ad ortak defterde', '@1:ortak'], ['Kurallar tabloda, satır satır', '@1:kurallar']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Formunun artık nazik ama sıkı bir bekçisi var. Eline sağlık! Peki Ece bir adı alınca, senin açık pencerene kim haber verecek? Sıradaki derste pencereyi canlandırıyoruz.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {kod: DENBOS, yok: SORAR, ad: 's1-bos', yer: '~return null'}, {kod: DENBOS, ad: 's1-kuralsiz', yer: '~return null', iyi: true}, {kod: '\\.(?:lenght|lengt|legnth|lenth|lengh)\\b(?!h)', yok: '\\.length\\b[\\s\\S]*\\.length\\b', ad: 's1-harfler', yer: '~ad.len'}, {kod: '\\.length *\\(', ad: 's1-parantez', yer: '~length('}, {kod: '[=(!] *denetle\\( *\\)', ad: 's1-verilmedi', yer: '~= denetle()'}, {kod: 'denetle\\( *["\']', ad: 's1-tirnakli', yer: '~denetle("'}, {neden: '\\bp is not defined', ad: 's1-gonderdi', yer: '~p.send'}, {neden: '"hata" is not defined', ad: 's1-kutuyok', yer: '~+ hata'}, {neden: 'no such function "label"', ad: 's1-kimlik', yer: '~ctx.get('}, {neden: 'satırda hata', ad: 'icerde'},
        {neden: '^"ab" adıyla', yok: SORAR, ad: 's1-sormadi', yer: '~p.send("§aKlan', iyi: true}, {neden: '^"ab" adıyla', kod: '\\n\\s*"En az 3 harf"', ad: 's1-donmedi', yer: '~"En az 3 harf"'}, {neden: '^"ab" adıyla', kod: 'if *\\( *(?:! *hata|hata *===? *null)', ad: 's1-ters', yer: '~hata)'}, {neden: '^"ab" adıyla', kod: 'function denetle\\(ad\\)(?:(?!\\n\\})[\\s\\S])*return *(?:false|""|;)', ad: 's1-bosdondu', yer: '~return '}, {neden: '^"ab" adıyla', yok: 'if *\\( *(?:hata|denetle)', ad: 's1-bakmadi', yer: '~denetle(ad);'}, {neden: '^"ab" adıyla', kod: 'if *\\( *hata[^{]*\\{?[^}]*return', ad: 's1-ucharf', yer: '~length'}, {neden: '^"ab" adıyla', ad: 's1-devam', yer: '~if (hata'},
        {neden: '^"abc[^\\n]*adıyla', ad: 's1-uzun', yer: '~return null', iyi: true}, {neden: '^"kara kartal"', yok: '\\.test\\(', ad: 's1-bosluk', yer: '~return null', iyi: true}, {neden: '^"kara kartal"', kod: 'if *\\( */', ad: 's1-kalip', yer: '~.test('}, {neden: '^"kara kartal"', ad: 's1-kacis', yer: '~.test('},
        {neden: '^"" yazılınca', ad: 's1-sira', yer: '~.test('}, {neden: '"En az 3 harf" çıkmalıydı, "boş"', kod: 'p\\.send\\([^\\n]*hata', ad: 's1-sohbet', yer: '~+ hata', iyi: true}, {neden: 'çıkmalıydı, "boş"', kod: 'get\\("(?:ad|kur)"\\)\\.label', ad: 's1-kutuya', yer: '~"ad").label'}, {neden: 'çıkmalıydı, "boş"', ad: 's1-gostermedi', yer: '~if (hata', iyi: true}, {neden: 'çıkmalıydı, "', ad: 's1-metin', yer: '~return "'},
        {neden: 'edilmedi: true', ad: 's1-true', yer: '~return true'}, {neden: '^"abc" \\(3', ad: 's1-sinir', yer: '~length'}, {neden: '^"abc[^\\n]*\\(16', ad: 's1-onalti', yer: '~16'}, {neden: 'ama kırmızı değil', ad: 's1-kirmizi', yer: '~"uyari").label', iyi: true}, {neden: 'altta hâlâ', ad: 's1-uygun', yer: '~p.send("§aKlan', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {neden: 'satırda hata', ad: 'icerde'}, {kod: 'id\\("ad"\\)[^\\n]*enabled\\(false\\)', ad: 's2-kutu', yer: '~enabled(false)'}, {neden: '^Ad daha boşken[\\s\\S]*Kutuya "ab"', ad: 's2-bos', yer: '~form.button('}, {neden: '^Ad daha boşken', ad: 's2-acilis', yer: '~form.button(', iyi: true}, {neden: '^Kutuya "ab"', kod: 'getLast\\(\\) *!==? *"kur"', ad: 's2-kapida', yer: '~getLast()', iyi: true},
        {neden: '^Kutuya "ab"[^\\n]*"boş"', ad: 's2-uyarisiz', yer: '~var hata', iyi: true}, {neden: '^Kutu', kod: 'get\\("(?:uyari|ad)"\\)\\.enabled', ad: 's2-label', yer: '~.enabled(!'}, {neden: 'düğmesi açık', kod: 'enabled\\( *(?:!!|hata)', ad: 's2-ters', yer: '~").enabled('}, {neden: '"Kurtlar" varken[^\\n]*kapalı', yok: 'ctx\\.get\\("kur"\\)', ad: 's2-acmadi', yer: '~ctx.get("uyari")', iyi: true}, {neden: '"Kurtlar" varken[^\\n]*kapalı', ad: 's2-acilmaz', yer: '~get("kur")'}, {neden: '"Kurt lar" varken', ad: 's2-kapanmaz', yer: '~get("kur")'}, {neden: '^Kutuda "ab" varken', ad: 's2-kapanmaz', yer: '~get("kur")'},
        {neden: 'yazısı yeşil değil', yok: '"[^"]*[Uu]ygun', ad: 's2-uygun', yer: '~get("uyari")', iyi: true}, {neden: 'yazısı (?:kırmızı|yeşil) değil', ad: 's2-renk', yer: '~get("uyari")', iyi: true}, {neden: '^Daha Kur', ad: 's2-erken', yer: '~p.send('}, {neden: '"Uygun" beklenirken "boş"', ad: 's2-uygun', yer: '~get("uyari")', iyi: true}, {neden: 'beklenirken', ad: 's2-metin', yer: '~get("uyari")'}, {neden: 'kurulmadı', ad: 's2-kurmadi', yer: '~p.send('},
      ],
    },
    3: {soru: ['s3-dugme', 's3-dogru', 's3-farketmez'], ipucu: ['s3-ipucu']},
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {neden: 'satırda hata', ad: 'icerde'}, {kod: 'indexOf', ad: 's4-indeks', yer: '~indexOf'}, {neden: '^Hileli istemci', kod: 'if *\\( *!KOD\\[renk\\]|enabled\\([^\\n]*KOD\\[renk\\]', yok: 'hata = "|"kur" && !hata|!hata && ctx', ad: 's4-dur', yer: '~KOD[renk])'}, {neden: '^Hileli istemci', kod: 'KOD\\[renk\\](?! *\\+)', ad: 's4-ad', yer: '~getLast() === "kur"', iyi: true}, {neden: '^Hileli istemci', ad: 's4-bos', yer: '~getLast() === "kur"'},
        {neden: '^99\\. renk', kod: '! *renk\\b', ad: 's4-sifir', yer: '~!renk'}, {neden: '^99\\. renk', kod: '&& *KOD\\[renk\\]|\\( *KOD\\[renk\\] *\\)', ad: 's4-ters', yer: '~KOD[renk])'}, {neden: '^99\\. renk', kod: '! *KOD\\[renk\\]', ad: 's4-devam', yer: '~KOD[renk])'}, {neden: '^99\\. renk', ad: 's4-renk', yer: '~var hata', iyi: true}, {neden: '^-1\\. renk', ad: 's4-eksi', yer: '~if (!hata && '},
        {neden: 'uyarıda "Uygun"', kod: 'enabled\\(!hata[\\s\\S]*hata = ', ad: 's4-sonra', yer: '~hata = '}, {neden: 'uyarıda "Uygun"', ad: 's4-uyari', yer: '~getLast() === "kur"', iyi: true}, {neden: 'uyarıda "', ad: 's4-metin', yer: '~hata = '}, {neden: 'basılamadı', ad: 's4-ters', yer: '~KOD[renk])'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {neden: '\\bp is not defined', ad: 's5-oyuncu', yer: '~p.getStates'}, {neden: 'getStates is not a function', ad: 's5-sunucu', yer: '~c.getStates'}, {neden: 'setString[^\\n]*2 bilgi', ad: 's5-deger', yer: '~setString'}, {neden: 'satırda hata', ad: 'icerde'},
        {kod: '(?:p|getSubject\\(\\))\\.getStates\\(\\)', ad: 's5-kendi', yer: '~.getStates()'}, {neden: '^Kurtlar alındıktan', yok: '\\.has\\(|getString\\(anahtar', kod: 'setString|setNumber', ad: 's5-sormadi', yer: '~return null', iyi: true}, {neden: '^Kurtlar alındıktan', kod: '\\.has\\(|getString\\(anahtar', yok: 'setString|setNumber', ad: 's5-yazmadi', yer: '~p.closeUI', iyi: true}, {neden: '^Kurtlar alındıktan', yok: 'setString|setNumber', ad: 's5-bos', yer: '~return null'}, {neden: '"Bu ad|Ad artık alınmış', kod: '\\.has\\(', yok: '"Bu ad alındı"', ad: 's5-metin', yer: '~.has('},
        {neden: 'sunucu defterinde Kurtlar için', kod: '! *c\\.getServer\\(\\)\\.getStates\\(\\)\\.has', ad: 's5-ters', yer: '~.has('}, {neden: '^Kurtlar alındıktan|sunucu defterinde Kurtlar için', ad: 's5-anahtar', yer: '~setString('}, {neden: '^Kutuya Kurtlar', ad: 's5-herharf', yer: '~setString('}, {neden: '^Klanı [^\\n]*kurdu ama', ad: 's5-sahip', yer: '~setString(', iyi: true}, {neden: '^Boştaki Kurtlar', ad: 's5-ters', yer: '~.has('}, {neden: '^Kurtlar alınmışken', ad: 's5-harf', yer: '~"klan_"', iyi: true}, {neden: '^Ece Kurtlar', ad: 's5-yazarken', yer: '~.has('}, {neden: 'basılamadı', kod: 'setString[\\s\\S]*\\.has\\(', ad: 's5-once', yer: '~setString'}, {neden: 'basılamadı', ad: 's5-ters', yer: '~.has('},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {kod: ILKBOS, yok: '= *ilkHata\\(', ad: 's6-bos', yer: '~return null'}, {kod: ILKBOS, ad: 's6-ilk', yer: '~return null', iyi: true}, {neden: '^Ad "kara', yok: '= *ilkHata\\(', ad: 's6-handler', yer: '~var temiz', iyi: true}, {kod: 'KURAL\\.alan', ad: 's6-nokta', yer: '~KURAL.alan'}, {neden: 'no such function "label"', ad: 's6-tirnak', yer: '~get("uyari'}, {neden: '\\[0\\] is not a function', ad: 's6-soru', yer: '~[0]('}, {kod: '\\[1\\]\\( *\\)', ad: 's6-degersiz', yer: '~[1]('}, {kod: 'ilkHata\\( *["\']', ad: 's6-deger', yer: '~ilkHata("'}, {neden: 'satırda hata', kod: '<= *KURAL', ad: 's6-tasma', yer: '~<= KURAL'}, {neden: 'satırda hata', ad: 'icerde'},
        {neden: 'function \\(v\\)', ad: 's6-parca', yer: '~return KURAL[alan]'}, {kod: 'getString\\("', yok: 'getString\\(alan\\)', ad: 's6-deger', yer: '~ilkHata(alan, '}, {neden: '^Ad "kara', kod: 'KURAL\\[(?:i|0)\\]|KURAL\\[alan\\]\\[0\\]|KURAL\\.length', ad: 's6-ilksira', yer: '~KURAL['}, {neden: '^Ad "kara', kod: '\\[1\\](?! *\\()', ad: 's6-cagir', yer: '~[1]'}, {neden: '^Ad "kara', yok: '"uyari_" *\\+ *alan\\)\\.label', ad: 's6-gostermedi', yer: '~var hata', iyi: true}, {neden: '^Ad "kara[^\\n]*"En az', kod: 'if *\\( *KURAL', ad: 's6-ters', yer: '~if (KURAL'}, {neden: '^Ad "kara', ad: 's6-erken', yer: '~return null'},
        {neden: '^Ad iki harf', kod: 'temiz = *!hata|var hata[\\s\\S]*temiz = *true', ad: 's6-son', yer: '~temiz = !hata'}, {neden: '^Ad iki harf', ad: 's6-temiz', yer: '~var hata', iyi: true}, {neden: '^Slogan', ad: 's6-donus', yer: '~if (hata)'},
      ],
    },
    7: {dogru: ['s7-dogru']},
  },
  tepki: {
    'icerde': {c: ['Pencere açıldı, ama deneyince bir satır hata verdi. Altta satırın numarası yazıyor, oraya bak.'], i: [['@0:altta', 'fare', 'denetim']]},
    'dokun-dogru': {c: ['Evet! Bu satır sunucuda çalışır. Mektup nereden gelirse gelsin, hata varsa klan kurulmaz.'], i: [['@0:bu', 'isaret', '41:if (ctx.getLast() === "kur" && !hata)']]},
    'dokun-yakin': {c: ['Bu satır da işe yarar, ama tek başına kimseyi durduramaz. Klanı kuran satırın hemen üstünde ne soruluyor?'], i: [['@0:klanı', 'odak', [41, 44]]]},
    'dokun-uzak': {c: ['Orası değil. Klanın kurulduğu satırı bul, sonra bir üstündeki soruya bak.'], i: [['@0:klanın', 'odak', [38, 44]]]},
    // ---- 1. Neden yanlış ----
    's1-dogru': {c: ['Üç kural da çalışıyor! Deneyelim. İki harf yazıp basıyorum.', ['Nedeni tam yerinde. Oyuncu artık tahmin etmiyor.', null, 0.3]], i: [KUT, YZ('@0:iki', 'ad', 'ab'), UI('@0:basıyorum', 'kur'), UF('@1:yerinde', 'uyari')]},
    's1-bos': {c: ['Bekçin hâlâ herkese boş dönüyor, iki harfli ad da geçti. Üç kuralı buraya yaz, her biri nedenini dönsün.'], i: YER('@0:buraya')},
    's1-kuralsiz': {c: ['Soruyorsun, güzel. Ama bekçinin hiç kuralı yok, hep boş dönüyor. Üç kuralı buraya yaz.'], i: YER('@0:buraya')},
    's1-harfler': {c: ['length yazarken harfler karışmış. l, e, n, g, t, h. Yanlış yazınca bilgisayar susar, kural da hiç tutmaz.'].map((x) => [x, x.replace('l, e, n, g, t, h', 'le, e, ne, ge, te, he')]), i: YER('@0:harfler')},
    's1-parantez': {c: ['Uzunluk bir emir değil, yazının bir bilgisi. Sonundaki parantezleri kaldır.'], i: YER('@0:sonundaki')},
    's1-gonderdi': {c: ['Bekçi fonksiyonu oyuncuyu tanımıyor, ona mesaj atamaz. İşi yalnız nedeni dönmek. Gösterme işi aşağıda.'], i: YER('@0:nedeni')},
    's1-kutuyok': {c: ['Hata adında bir kutu yok. Denetle fonksiyonunun cevabını o adla bir kutuya koy, sonra ona bak.'], i: YER('@0:hata')},
    's1-kimlik': {c: ['Bu kimlikte bir parça yok, boş geldi. Formdaki yazının kimliğini harfi harfine kullan. Türkçe harf de yok.'], i: YER('@0:harfi')},
    's1-sormadi': {c: ['Bekçinin kuralları hazır, ama kimse ona sormuyor. Klanı kurmadan, adı denetle.'], i: YER('@0:klanı')},
    's1-donmedi': {c: ['Neden yazılmış, ama dönülmemiş. Başına return koymazsan, yazı orada kalır, geri gelmez.'], i: YER('@0:başına')},
    's1-ters': {c: ['Koşul ters dönmüş, hata yokken duruyorsun. Hata varsa dur.'], i: YER('@0:hata#2')},
    's1-verilmedi': {c: ['Bekçiye soruyorsun, ama kimi denetleyeceğini söylemiyorsun. Parantezin içine adı ver.'], i: YER('@0:parantezin')},
    's1-tirnakli': {c: ['Tırnak içine alınca, oyuncunun yazdığını değil, ad kelimesini denetliyorsun. Tırnakları kaldır.'], i: YER('@0:tırnakları')},
    's1-bosdondu': {c: ['Kural tuttu, ama boş bir cevap döndü. Boş cevap, sorun yok demek. Nedeni yazı olarak dön.'], i: YER('@0:nedeni')},
    's1-bakmadi': {c: ['Cevabı kutuya aldın, ama içine bakmadın. Doluysa uyarıyı yaz ve dur.'], i: YER('@0:doluysa')},
    's1-ucharf': {c: ['Bekçiye soruyorsun ve duruyorsun, güzel. Ama iki harfli ad geçti. İlk kuralda uzunluk üçten küçük mü diye sor.'], i: YER('@0:ilk')},
    's1-devam': {c: ['Uyarıyı yazdın, ama klan yine kuruldu. Uyarıdan sonra durman gerek. return ekle.'], i: YER('@0:uyarıdan')},
    's1-uzun': {c: ['Kısa adı durdurdun! Ama on yedi harfli ad geçti. On altıdan uzunsa diye ikinci kuralı ekle.'], i: YER('@0:ikinci')},
    's1-bosluk': {c: ['Kısa da uzun da geçemiyor. Ama kara kartal geçti, içinde boşluk var. Hazır kalıbı üçüncü kural yap.'], i: YER('@0:hazır')},
    's1-kalip': {c: ['Kalıba uyanı çeviriyor, uymayanı alıyorsun. Tersi lazım. Başına ünlem koy.'], i: YER('@0:başına')},
    's1-kacis': {c: ['Kalıp yarım kalmış, adın bir parçasına bakıp geçiyor. Şapkası, artısı ve doları yerinde mi?'], i: YER('@0:şapkası')},
    's1-sira': {c: ['Boş ad gelince kalıp daha hızlı davrandı, yanlış neden söyledi. İlk soru uzunluk olsun, kalıp en sona kalsın.'], i: YER('@0:kalıp#2')},
    's1-sohbet': {c: ['Klan kurulmadı, güzel! Ama neden sohbete gitti, pencerenin arkasında kaldı. Kutunun altındaki yazıya koy.'], i: YER('@0:kutunun')},
    's1-kutuya': {c: ['Nedeni ad kutusuna yazmaya çalıştın, orada görünmez. Onun altında, bunun için boş bir yazı bekliyor.'], i: [...YER('@0:nedeni'), UF('@0:altında', 'uyari')]},
    's1-gostermedi': {c: ['Klan kurulmadı, bu doğru. Ama oyuncu nedenini göremiyor. Durmadan önce kutunun altındaki yazıya hatayı koy.'], i: YER('@0:durmadan')},
    's1-metin': {c: ['Çalışıyor, ama yazı görevdekinden farklı. Görevdeki üç cümleyi harfi harfine kullan.'], i: [GOR('@0:görevdeki')]},
    's1-true': {c: ['Sorun yoksa bile dolu bir cevap dönüyorsun. Dolu her cevap hata sayılır. En sonda null dönsün.'], i: YER('@0:sonda')},
    's1-sinir': {c: ['Tam üç harfli ad geri çevrildi. Kural, üç harften kısaysa diyor. Üçün kendisi serbest.'], i: YER('@0:kısaysa')},
    's1-onalti': {c: ['Tam on altı harfli ad geri çevrildi. On altı serbest, on yedi yasak. Eşittir işaretini kaldır.'], i: YER('@0:eşittir')},
    's1-kirmizi': {c: ['Kurallar tamam, neden de yerinde! Bir tek rengi eksik. Hatanın önüne kırmızının kodunu ekle.'], i: YER('@0:önüne')},
    's1-uygun': {c: ['Klan kuruldu, ama altta eski yazı duruyor. Kurarken o yazıyı boşalt.'], i: YER('@0:kurarken')},
    's1-ipucu': {c: ['Gemideki rakam sorusunu hatırla. Üç soru, üç neden. Uzunluk için adın sonuna nokta ve length yazılır.'], i: [['@0:üç', 'fare', '3:return null']]},
    's1-ipucu2': {c: ['Düğmeye basılınca bekçinin cevabını bir kutuya al. Kutu doluysa kırmızı yaz ve dur.'], i: [['@0:cevabını', 'fare', '31:var ad']]},
    's1-goster': {gosteri: true, kod: B1, ortam: {}, duzen: 'esit', c: [
      ['Kısa mı? Üç harften azsa, nedenini dön.', null, 0.2], ['Uzun mu? On altıdan çoksa, bu da bir neden.', null, 0.2], ['Kalıba uymuyorsa üçüncü neden.', null, 0.2], ['Düğmeye basılınca bekçiye soruyorum.', null, 0.2], ['Neden varsa kırmızı yaz ve dur.', null, 0.2], ['Çalıştırıyorum. Kara kartal yazıyorum, basıyorum. Boşluğu yakaladı!', null, 0.5],
    ], i: [['@0', 'ekle', 2, YAPI([...D1A, ''])], ['@1', 'ekle', 7, YAPI([...D1B, ''])], ['@2', 'ekle', 12, YAPI([...D1C, ''])], ['@3:bekçiye', 'ekle', 46, YAPI([SOR])], ['@4', 'ekle', 48, YAPI([...DUR, '', SIL])], CAL('@5'), YZ('@5:kara', 'ad', 'kara kartal'), UI('@5:basıyorum', 'kur'), UF('@5:boşluğu', 'uyari')]},
    // ---- 2. Yazarken göster ----
    's2-dogru': {c: ['Düğme kapalı doğdu. Yazıyorum. İki harf, olmaz.', ['İki harf daha. Uygun, düğme açıldı!', null, 0.3]], i: [KUT, UF('@0:düğme', 'kur'), YZ('@0:yazıyorum', 'ad', 'Ku'), UF('@0:olmaz', 'uyari'), YZ('@1', 'ad', 'rt'), UF('@1:düğme', 'kur')]},
    's2-bos': {c: ['Düğme açık doğuyor, yazarken de bir şey değişmiyor. İlk iş, düğmeyi kurarken kapat.'], i: YER('@0:düğmeyi')},
    's2-kutu': {c: ['Ad kutusunu kapatmışsın, oyuncu yazamaz! Kapalı başlayacak olan, Kur düğmesi.'], i: YER('@0:ad')},
    's2-acilis': {c: ['Yazarken her şey güzel! Yalnız form açılınca düğme hâlâ açık. Ad boşken basılmasın, onu kapalı kur.'], i: YER('@0:onu')},
    's2-kapida': {c: ['Düğme kapalı doğdu, güzel. Ama yazınca kimse uyanmıyor. Bu satır, düğmeden gelmeyen her şeyi geri çeviriyor.'], i: YER('@0:bu')},
    's2-uyarisiz': {c: ['Yazarken uyarı hiç değişmiyor. Her harfte, kutunun altındaki yazıyı da güncelle.'], i: YER('@0:her')},
    's2-label': {c: ['Açıp kapattığın şey düğme değil. Kimliğe bak, sana Kur düğmesinin kimliği gerek.'], i: YER('@0:kimliğe')},
    's2-ters': {c: ['Düğme ters çalışıyor, hata varken açılıyor. Hata yoksa açık olmalı. Başına tek bir ünlem yeter.'], i: YER('@0:başına')},
    's2-acmadi': {c: ['Uyarı her harfte değişiyor, süper! Ama düğme hep kapalı kaldı. Hata yoksa onu aç.'], i: [...YER('@0:hata'), UF('@0:düğme', 'kur')]},
    's2-acilmaz': {c: ['Ad düzeldi, ama düğme bir daha açılmadı. Tek satır iki işi de görsün. Hata varsa kapatsın, yoksa açsın.'], i: YER('@0:tek')},
    's2-kapanmaz': {c: ['Ad önce uygundu, sonra bozuldu. Düğme ise açık kaldı. Açan satır, hata varken de çalışıp kapatmalı.'], i: YER('@0:açan')},
    's2-erken': {c: ['Daha düğmeye basılmadan klan kuruldu! Handler artık her harfte çalışıyor. Kurmadan önce, gelen düğme mi diye sor.'], i: YER('@0:kurmadan')},
    's2-uygun': {c: ['Düğme tam istediğin gibi. Bir şey eksik. Ad uygun olunca, yeşil bir uygun yazısı görünsün.'], i: YER('@0:ad')},
    's2-renk': {c: ['Yazı da düğme de doğru! Yalnız renk karışmış. Hata kırmızı görünsün, uygun yazısı yeşil.'], i: YER('@0:renk')},
    's2-metin': {c: ['Uyarı değişiyor, ama yazısı görevdekinden farklı. Harfi harfine bak.'], i: [GOR('@0:görevdekinden'), ...YER('@0:harfi')]},
    's2-kurmadi': {c: ['Ad uygun, düğmeye de basıldı, ama klan kurulmadı. Koşula bak. Gelen Kur mu, hata yok mu?'], i: YER('@0:koşula')},
    's2-ipucu': {c: ['Tabeladaki üç işi hatırla. Kapıdaki düğme sorusunu kaldır, klanı kuran satırı o sorunun içine al.'], i: [['@0:kapıdaki', 'fare', '30:ctx.getLast'], ['@0:klanı', 'fare', '45:p.send']]},
    's2-ipucu2': {c: ['Hata varsa kırmızı neden, yoksa yeşil uygun. Bunun için soru işaretli kısa yazılış var. Düğmeye de hatanın tersini ver.'], i: [['@0:kırmızı', 'fare', '40:label']]},
    's2-goster': {gosteri: true, kod: B2, ortam: {}, duzen: 'esit', c: [
      ['Düğme kapalı doğsun.', null, 0.2], ['Kapıdaki düğme sorusunu siliyorum, artık her harf içeri giriyor.', null, 0.2], ['Alttaki eski satırları kaldırıyorum.', null, 0.2], ['Hata varsa kırmızı neden, yoksa yeşil uygun.', null, 0.2], ['Düğme de hatanın tersine baksın.', null, 0.2], ['Klanı yalnız Kur kursun, o da hata yoksa.', null, 0.2], ['Çalıştırıyorum. Yazıyorum, uygun! Düğme de açık.', null, 0.5],
    ], i: [['@0', 'degistir', 20, 'h(18);', 'h(18).enabled(false);'], ['@1:siliyorum', 'degistir', 30, ' || ctx.getLast() !== "kur"', ''], ['@2', 'sec', 38, 45], ['@2:kaldırıyorum', 'kod', K2(KAPALI, [...CIKIS, '', ADI, SOR, ''])], ['@3', 'ekle', 37, YAPI([GOSTER])], ['@4', 'ekle', 38, YAPI([DUGME])], ['@5', 'ekle', 39, '\n' + YAPI(KURSA)], CAL('@6'), YZ('@6:yazıyorum', 'ad', 'Kurtlar'), UF('@6:uygun', 'uyari'), UF('@6:açık', 'kur')]},
    // ---- 3. Hangisi korur ----
    's3-dogru': {c: ['Evet! Sunucudaki soru herkesi durdurur, düğmeye basmayanı bile. Kapalı düğme yalnız yol gösterir.']},
    's3-dugme': {c: ['Düğme oyuncunun bilgisayarında kapalı. Peki biri, düğmeye hiç basmadan aynı mektubu yollarsa?']},
    's3-farketmez': {c: ['Dürüst oyuncuda aynı görünürler. Şimdi bir hileci düşün. Hangisi onun elinin altında, hangisi sende?']},
    's3-ipucu': {c: ['Kendine şunu sor. Bu satırların hangisi oyuncunun ekranını değiştiriyor, hangisi sunucuda karar veriyor?']},
    // ---- 4. Hileli mektup ----
    's4-dogru': {c: ['Kapı kilitlendi! Kısa adlı mektubu yolluyorum. Olmadı.', ['Doksan dokuzuncu renk? O da olmadı!', null, 0.3]], i: [KUT, PAK('@0:mektubu', 0), UF('@0:olmadı', 'uyari'), PAK('@1:renk', 1), UF('@1:olmadı', 'uyari')]},
    's4-bos': {c: ['Hileli mektup hâlâ klan kuruyor. Kur geldiğinde yalnız düğmeye bakıyorsun. Hata yok mu diye de sor.'], i: YER('@0:hata')},
    's4-dur': {c: ['Rengi sordun, ama mektup yine geçiyor. Sorduğun yerde durmuyorsun, kısa ada da bakmıyorsun. Hatayı hata kutusunda topla, klanı ona göre kur.'], i: YER('@0:sorduğun')},
    's4-ad': {c: ['Renge bakıyorsun, güzel. Ama klanı kurarken hata kutusunu sormuyorsun, mektup o kapıdan giriyor.'], i: YER('@0:klanı')},
    's4-renk': {c: ['Kısa ad kapıda kaldı! Şimdi renk. Tabloda karşılığı yoksa, hata kutusuna geçersiz renk koy.'], i: YER('@0:tabloda')},
    's4-sifir': {c: ['Bu soru yalnız sıfırıncı rengi yakalar. O da kırmızı, yani serbest. Sayıya değil, tablodaki karşılığına bak.'], i: YER('@0:sayıya')},
    's4-ters': {c: ['Koşul ters, tabloda olan rengi çeviriyorsun. Karşılığı yoksa hata olsun, başına ünlem koy.'], i: YER('@0:başına')},
    's4-devam': {c: ['Rengi sordun, ama sonuç klanı durdurmadı. Geçersiz rengi hata kutusuna koy, kuran satır zaten ona bakıyor.'], i: YER('@0:geçersiz')},
    's4-eksi': {c: ['Büyük sayıyı yakaladın, eksi biri kaçırdın! Sınır saymak yerine, tabloda karşılığı var mı diye sor.'], i: YER('@0:tabloda')},
    's4-indeks': {c: ['Kutudaki şey rengin adı değil, sırası. Adların içinde sıra aramak boşa gider. O sırada tabloda ne var, ona bak.'], i: YER('@0:sırası')},
    's4-sonra': {c: ['Rengi soruyorsun, ama uyarı çoktan yazılmış. Bu soru, uyarıyı gösteren satırın üstüne gelsin.'], i: YER('@0:bu')},
    's4-uyari': {c: ['Mektup geçemiyor, bu doğru. Ama uyarıda uygun yazıyor. Rengin yanlışını da hata kutusuna koy, uyarı onu göstersin.'], i: [UF('@0:uyarıda', 'uyari'), ...YER('@0:rengin')]},
    's4-metin': {c: ['Kapı sağlam! Yalnız uyarının yazısı görevdekinden farklı. Geçersiz renk yaz.'], i: YER('@0:geçersiz')},
    's4-ipucu': {c: ['Yorum satırı yalan söylüyor, kapalı düğmeye güvenmiş. Kur geldiğinde hata var mı diye de sor.'], i: [['@0:yorum', 'fare', '46://'], ['@0:kur', 'fare', '47:ctx.getLast']]},
    's4-ipucu2': {c: ['Dondurmacıdaki gibi, tabloda karşılığı yoksa öyle bir renk yok. Bunu uyarı yazılmadan sor, cevabı hata kutusuna koy.'], i: [['@0:tabloda', 'fare', '2:KOD'], ['@0:uyarı', 'fare', '43:ctx.get']]},
    's4-goster': {gosteri: true, kod: B4, ortam: O4, duzen: 'esit', c: [
      ['Rengi tabloya soruyorum. Karşılığı yoksa bu da bir hata.', null, 0.2], ['Yanlış yorumu siliyorum. Klan yalnız hata yoksa kurulsun.', null, 0.2], ['Çalıştırıyorum. Hileli bir, hileli iki. İkisi de kapıda!', null, 0.5],
    ], i: [['@0:tabloya', 'ekle', 42, YAPI([...RENKSOR, ''])], ['@1', 'sec', 51, 51], ['@1:siliyorum', 'kod', K4(...RENKSOR, '', GOSTER, DUGME, '', ...KURSA4('ctx.getLast() === "kur"'))], ['@1:yalnız', 'degistir', 51, '"kur"', '"kur" && !hata'], CAL('@2'), PAK('@2:hileli', 0), PAK('@2:iki', 1), UF('@2:kapıda', 'uyari')]},
    // ---- 5. Aynı ad ----
    's5-dogru': {c: ['Deneyelim. Kurtlar yazıp basıyorum, klan benim.', ['Ece de aynı adı yolluyor. Yeni klan yok, ad alınmış!', null, 0.4]], i: [KUT, YZ('@0:kurtlar', 'ad', 'Kurtlar'), UI('@0:basıyorum', 'kur'), PAK('@1:aynı', 0), SOH('@1:yeni')]},
    's5-bos': {c: ['Kurtlar adını hem sen aldın hem Ece. Alınan adları yazan da soran da yok. Dördüncü kuralı buraya ekle.'], i: YER('@0:dördüncü')},
    's5-yazmadi': {c: ['Deftere soruyorsun, güzel. Ama içi hep boş, kimse yazmıyor. Klan kurulunca adın anahtarını deftere yaz.'], i: YER('@0:klan')},
    's5-sormadi': {c: ['Ad deftere yazılıyor, güzel. Ama kimse deftere bakmıyor. Denetime dördüncü kuralı ekle.'], i: YER('@0:denetime')},
    's5-kendi': {c: ['Bu, oyuncunun kendi defteri. Ece oraya bakamaz. Herkesin gördüğü defter sunucuda.'], i: YER('@0:kendi')},
    's5-harf': {c: ['Kurtlar gitti, ama Ece büyük harflerle yazıp aldı. İki satırda da hazır anahtar fonksiyonunu kullan, o hepsini küçültür.'], i: YER('@0:hazır')},
    's5-anahtar': {c: ['Yazdığın yer ile sorduğun yer aynı adı kullanmıyor. İkisinde de anahtar fonksiyonunun cevabını kullan.'], i: YER('@0:ikisinde')},
    's5-yazarken': {c: ['Yalnız yazarken soruyorsun. Ece arada aldı, sen yine bastın! Soruyu denetle fonksiyonunun içine koy, her gelişte sorulsun.'], i: YER('@0:soruyu')},
    's5-ters': {c: ['Koşul ters, boştaki ada alındı diyorsun. Defterde varsa alınmıştır, ünlemi kaldır.'], i: YER('@0:ünlemi')},
    's5-once': {c: ['Adı deftere hemen yazıyorsun, sonra kendi yazdığına takılıyorsun. Yazma işi, klanın kurulduğu yerde olsun.'], i: YER('@0:yazma')},
    's5-herharf': {c: ['Daha düğmeye basılmadan ad deftere geçti. Yazarken geçilen her ad alınmış sayılır. Bu satırı klanın kurulduğu yere taşı.'], i: YER('@0:satırı')},
    's5-sahip': {c: ['Ad deftere yazıldı, güzel! Ama karşısında kuranın adı yok. İleride bu klan kimin diye soracağız. Değer, oyuncunun adı olsun.'], i: YER('@0:değer')},
    's5-metin': {c: ['İkinci klan kurulmuyor, güzel! Yalnız uyarının yazısı farklı. Bu ad alındı yaz.'], i: YER('@0:uyarının')},
    's5-oyuncu': {c: ['Denetle fonksiyonu oyuncuyu tanımıyor, zaten onun defteri de gerekmiyor. Ortak defteri sunucudan iste.'], i: YER('@0:ortak')},
    's5-sunucu': {c: ['Olayın kendi defteri yok. Araya bir adım koy, sunucuyu al, defteri ondan iste.'], i: YER('@0:araya')},
    's5-deger': {c: ['Deftere yazmak iki şey ister. Satırın adı, sonra değeri. Değer, klanı kuran oyuncunun adı olsun.'], i: YER('@0:değer')},
    's5-ipucu': {c: ['Koltuğu hatırla. Defterde bu anahtar varsa, alındı dön. Bu soru, ötekilerin altına bir satır.'], i: [['@0:defterde', 'fare', '10:if'], ['@0:satır', 'fare', '10:if']]},
    's5-ipucu2': {c: ['İkinci satır klanın kurulduğu yerde. Aynı anahtarla, ortak deftere oyuncunun adını yaz.'], i: [['@0:klanın', 'fare', '48:p.closeUI']]},
    's5-goster': {gosteri: true, kod: B5, ortam: O5, duzen: 'esit', c: [
      ['Dördüncü kural. Ortak defterde bu anahtar varsa, ad alınmış.', null, 0.2], ['Klan kurulurken de anahtarı yazıyorum, değeri kuranın adı.', null, 0.2], ['Ben alıyorum. Şimdi Ece istiyor. Sohbette tek klan var!', null, 0.5],
    ], i: [['@0:ortak', 'ekle', 10, YAPI([ALINDI])], ['@1:anahtarı', 'ekle', 48, '        ' + YAZ], CAL('@2'), YZ('@2:ben', 'ad', 'Kurtlar'), UI('@2:alıyorum+20', 'kur'), PAK('@2:ece', 0), SOH('@2:sohbette')]},
    // ---- 6. Kurallar tabloda ----
    's6-dogru': {c: ['İki alan, iki uyarı, tek döngü. Ad yazıyorum, onun uyarısı gitti. Slogan hâlâ boş.', ['Sloganı da yazıyorum. Düğme açıldı! Yeni kural artık tek satır.', null, 0.3]], i: [KUT, YZ('@0:ad', 'ad', 'Kurtlar'), UF('@0:slogan', 'uyari_slogan'), YZ('@1:sloganı', 'slogan', 'Auu!'), UF('@1:düğme', 'kur')]},
    's6-bos': {c: ['Tablo hazır, ama okuyan yok. İlk işin ilkHata. O alanın kurallarını bir döngüyle sırayla sor.'], i: YER('@0:ilk')},
    's6-ilk': {c: ['Alanları geziyorsun, güzel. Ama ilkHata hâlâ hep boş dönüyor. Kuralları orada sırayla sor.'], i: YER('@0:kuralları')},
    's6-handler': {c: ['ilkHata hazır, ama çağıran yok. handler içinde bütün alanları gez, her birini ona sor.'], i: YER('@0:handler')},
    's6-nokta': {c: ['Bu yazılış, tabloda alan adlı bir satır arar. Oysa alan bir kutu, içinde ad ya da slogan var. Köşeli parantez kullan.'], i: YER('@0:köşeli')},
    's6-tirnak': {c: ['Bu kimlikte bir yazı yok. Her alanın kendi yazısı var. Tırnağın içi sabit kalsın, sonuna artıyla alanı ekle.'], i: YER('@0:tırnağın')},
    's6-tasma': {c: ['Döngü tablonun bir satır dışına taştı. Sıra sıfırdan başlar, o yüzden sayıdan küçükken dönsün.'], i: YER('@0:sayıdan')},
    's6-parca': {c: ['Kuralın yazısını değil, fonksiyonunu dönmüşsün. Yazı sıfırıncı parçada durur.'], i: YER('@0:yazı')},
    's6-deger': {c: ['Her turda aynı kutuyu okuyorsun. Hangi alandaysan onun değerini iste, tırnaksız.'], i: YER('@0:hangi')},
    's6-soru': {c: ['Sıfırıncı parça bir yazı, yazıya soru sorulmaz. Soran fonksiyon birinci parçada.'], i: YER('@0:soran')},
    's6-degersiz': {c: ['Fonksiyonu çağırdın, ama neye bakacağını vermedin. Parantezin içine değeri koy.'], i: YER('@0:parantezin')},
    's6-ilksira': {c: ['Tablodan yanlış satırı alıyorsun. Bir köşeli parantezde alan, ikincisinde kuralın sırası olmalı.'], i: YER('@0:bir')},
    's6-cagir': {c: ['Fonksiyona yalnız bakıyorsun, çalıştırmıyorsun. Fonksiyonun kendisi hep evet sayılır. Sonuna parantez aç, değeri ver.'], i: YER('@0:sonuna')},
    's6-gostermedi': {c: ['Hatayı buluyorsun, düğme de kapanıyor. Ama oyuncu nedenini göremiyor. Alanın altındaki yazıya koy.'], i: YER('@0:alanın')},
    's6-ters': {c: ['Koşul ters, tutan kuralın yazısını dönüyorsun. Tutmayanı ara, başına ünlem koy.'], i: YER('@0:başına')},
    's6-erken': {c: ['Yalnız ilk kural soruluyor. Boş dönüş döngünün içinde kalmış, erkenden çıkıyor. Onu döngünün altına al.'], i: YER('@0:onu')},
    's6-son': {c: ['Ad iki harfti, klan yine kuruldu! Slogan temiz çıkınca adın hatasını sildi. Kutuya yalnız hata varken dokun.'], i: YER('@0:kutuya')},
    's6-temiz': {c: ['Uyarılar yerinde, süper! Ama düğme hatadan habersiz. Hata varsa temiz kutusunu hayır yap.'], i: YER('@0:hata')},
    's6-donus': {c: ['İlk hatada handler bitiyor, sloganın sırası hiç gelmiyor. Çıkmak yerine temiz kutusunu hayır yap, gezmeye devam et.'], i: YER('@0:çıkmak')},
    's6-ipucu': {c: ['Rokettekiyle aynı döngü. Tek farkı, listeyi tablodan alanın adıyla alırsın. Birde soru, sıfırda yazı.'], i: [['@0:tablodan', 'fare', '1:var KURAL']]},
    's6-ipucu2': {c: ['Handler içinde her alan için üç iş var. Hatayı sor, alanın altına yaz, hata varsa temiz kutusunu hayır yap.'], i: [['@0:üç', 'fare', '49:var temiz']]},
    's6-goster': {gosteri: true, kod: B6, ortam: {}, duzen: 'esit', c: [
      ['Alanın kurallarını sırayla geziyorum.', null, 0.2], ['İlk tutmayanın yazısını dönüyorum.', null, 0.2], ['Şimdi bütün alanlar. Her birinin hatasını soruyorum.', null, 0.2], ['Hatayı kendi altına yazıyorum.', null, 0.2], ['Hata varsa temiz değil.', null, 0.2], ['Çalıştırıyorum. Adı yazıyorum. Slogan hâlâ boş, düğme de kapalı.', null, 0.3], ['Sloganı da yazınca açıldı!', null, 0.5],
    ], i: [['@0', 'ekle', 14, YAPI([DON6, '{', '}', ''])], ['@1', 'ekle', 16, YAPI(IC(BL(TUT, DONDUR)))], ['@2', 'ekle', 58, YAPI([...BL(GEZ, SOR6), ''])], ['@3', 'ekle', 61, '\n' + YAPI(IC([YAZ6]))], ['@4', 'ekle', 63, '\n' + YAPI(IC(KIRLI))], CAL('@5'), YZ('@5:adı', 'ad', 'Kurtlar'), UF('@5:slogan', 'uyari_slogan'), UF('@5:düğme', 'kur'), YZ('@6', 'slogan', 'Auu!'), UF('@6:açıldı', 'kur')]},
    's7-dogru': {c: ['Tamam! Formun artık kendi dünyanda da kimseye boşuna tahmin ettirmiyor.']},
  },
  dene: {
    1: [['s1-bos', DEG(B1, ['32', '40'])], ['s1-kuralsiz', K1(['return null;'], SON1)], ['s1-ipucu', IPU], ['s1-sormadi', K1(DEN1, ['', KURDU])], ['s1-bakmadi', K1(DEN1, [SOR, '', KURDU])], ['s1-devam', K1(DEN1, [SOR, '', ...BL('if (hata)', UYAR), '', KURDU])], ['s1-sohbet', K1(DEN1, [SOR, '', ...BL('if (hata)', 'p.send("§c" + hata);', 'return;'), '', KURDU])], ['s1-gostermedi', K1(DEN1, [SOR, '', 'if (hata) return;', '', KURDU])], ['s1-ucharf', K1(DEG(DEN1, ['< 3', '< 2']), SON1)], ['s1-ipucu2', IPU],
      ['s1-sinir', K1(DEG(DEN1, ['< 3', '<= 3']), SON1)], ['s1-onalti', K1(DEG(DEN1, ['> 16', '>= 16']), SON1)], ['s1-uzun', K1([...D1A, '', 'return null;'], SON1)], ['s1-bosluk', K1([...D1A, '', ...D1B, '', 'return null;'], SON1)], ['s1-kalip', K1(DEG(DEN1, ['!/^', '/^']), SON1)], ['s1-kacis', K1(DEG(DEN1, ['_]+$/', '_]+/']), SON1)], ['s1-sira', K1([...D1C, '', ...D1A, '', ...D1B, '', 'return null;'], SON1)], ['s1-metin', K1(DEG(DEN1, ['En az 3 harf', 'En az üç harf']), SON1)],
      ['s1-harfler', K1(DEG(DEN1, ['length', 'lenght']), SON1)], ['s1-parantez', K1(DEG(DEN1, ['length', 'length()']), SON1)], ['s1-donmedi', K1(DEG(DEN1, ['return "', '"']), SON1)], ['s1-gonderdi', K1(DEG(DEN1, ['return "En az 3 harf"', 'p.send("En az 3 harf")']), SON1)], ['s1-kutuyok', K1(DEN1, ['', ...BL('if (denetle(ad))', UYAR, 'return;'), '', KURDU])], ['s1-kirmizi', K1(DEN1, DEG(SON1, ['"§c" + hata', 'hata']))], ['s1-uygun', K1(DEN1, DEG(SON1, ['label("")', 'label("§aUygun")']))], ['s1-ters', K1(DEN1, DEG(SON1, ['if (hata)', 'if (!hata)']))],
      ['s1-kimlik', K1(DEN1, DEG(SON1, ['"uyari"', '"uyarı"']))], ['s1-kutuya', K1(DEN1, DEG(SON1, ['"uyari"', '"ad"']))], ['s1-true', K1(DEG(DEN1, ['return null;', 'return true;']), SON1)], ['icerde', K1(DEN1, DEG(SON1, ['label("")', 'yaz("")']))], ['s1-verilmedi', K1(DEN1, DEG(SON1, ['denetle(ad)', 'denetle()']))], ['s1-tirnakli', K1(DEN1, DEG(SON1, ['denetle(ad)', 'denetle("ad")']))], ['s1-bosdondu', K1(DEG(DEN1, [`return ${EN3}`, 'return false']), SON1)], ['s1-dogru', C1]],
    2: [['s2-bos', DEG(B2, ['"Kur").id', '"Klanı kur").id'])], ['s2-kapida', K2(KAPALI, [...BL(KUR1, 'return;'), '', ADI, SOR, '', GOSTER, DUGME, '', ...KURSA])], ['s2-ipucu', IPU], ['s2-acilis', K2('', GOV2())], ['s2-ters', K2(KAPALI, GOV2([GOSTER, 'ctx.get("kur").enabled(!!hata);']))], ['s2-acilmaz', K2(KAPALI, GOV2([GOSTER, '', ...BL('if (hata)', 'ctx.get("kur").enabled(false);')]))], ['s2-ipucu2', IPU], ['s2-acmadi', K2(KAPALI, GOV2([GOSTER]))], ['s2-kapanmaz', K2(KAPALI, GOV2([GOSTER, '', ...BL('if (!hata)', 'ctx.get("kur").enabled(true);')]))],
      ['s2-erken', K2(KAPALI, GOV2(undefined, BL('if (!hata)', KURDU)))], ['s2-uygun', K2(KAPALI, GOV2(['ctx.get("uyari").label(hata ? "§c" + hata : "");', DUGME]))], ['s2-kutu', DEG(K2('', GOV2()), ['.id("ad").h(18)', '.id("ad").h(18).enabled(false)'])], ['s2-kurmadi', K2(KAPALI, GOV2(undefined, BL('if (ctx.getLast() === "kur" && hata)', KURDU)))], ['s2-metin', K2(KAPALI, GOV2([DEG([GOSTER], ['Uygun', 'Güzel'])[0], DUGME]))], ['s2-renk', K2(KAPALI, GOV2([DEG([GOSTER], ['§a', ''])[0], DUGME]))], ['s2-label', K2(KAPALI, GOV2([GOSTER, 'ctx.get("uyari").enabled(!hata);']))], ['s2-uyarisiz', K2(KAPALI, GOV2([DUGME]))], ['s2-dogru', C2]],
    3: [['s3-dugme', 0], ['s3-ipucu', IPU], ['s3-farketmez', 2], ['s3-dogru', 1]],
    4: [['s4-bos', CIK(B4, '// Düğme kapalıyken nasılsa basılamaz.')], ['s4-ipucu', IPU], ['s4-renk', K4(GOSTER, DUGME, '', ...KURSA4())], ['s4-ad', K4(...RENKSOR, '', GOSTER, DUGME, '', ...KURSA4('ctx.getLast() === "kur"'))], ['s4-ipucu2', IPU], ['s4-uyari', K4(GOSTER, DUGME, '', ...KURSA4('ctx.getLast() === "kur" && !hata && KOD[renk]'))], ['s4-sonra', K4(GOSTER, DUGME, '', ...RENKSOR, '', ...KURSA4())], ['s4-eksi', K4(...DEG(RENKSOR, ['!KOD[renk]', 'renk > 2']), '', GOSTER, DUGME, '', ...KURSA4())], ['s4-sifir', K4(...DEG(RENKSOR, ['!KOD[renk]', '!renk']), '', GOSTER, DUGME, '', ...KURSA4())],
      ['s4-ters', K4(...DEG(RENKSOR, ['!KOD[renk]', 'KOD[renk]']), '', GOSTER, DUGME, '', ...KURSA4())], ['s4-metin', K4(...DEG(RENKSOR, ['Geçersiz renk', 'Böyle renk yok']), '', GOSTER, DUGME, '', ...KURSA4())], ['s4-indeks', K4(...DEG(RENKSOR, ['!KOD[renk]', 'RENK.indexOf(renk) < 0']), '', GOSTER, DUGME, '', ...KURSA4())], ['s4-dur', K4(GOSTER, DUGME, '', ...BL('if (ctx.getLast() === "kur")', ...BL('if (!KOD[renk])', 'ctx.get("uyari").label("§cGeçersiz renk");'), '', KURDU4))], ['s4-devam', K4(GOSTER, DUGME, '', ...BL('if (ctx.getLast() === "kur" && !hata)', ...BL('if (!KOD[renk])', 'ctx.get("uyari").label("§cGeçersiz renk");'), '', KURDU4))], ['s4-dogru', C4]],
    5: [['s5-bos', K5(['// dördüncü kural'], [])], ['s5-ipucu', IPU], ['s5-yazmadi', K5([ALINDI], [])], ['s5-sormadi', K5([], [YAZ])], ['s5-ipucu2', IPU], ['s5-kendi', K5([ALINDI], [DEG([YAZ], ['c.getServer()', 'p'])[0]])], ['s5-harf', K5([DEG([ALINDI], ['anahtar(ad)', '"klan_" + ad'])[0]], [DEG([YAZ], ['anahtar(ad)', '"klan_" + ad'])[0]])], ['s5-anahtar', K5([ALINDI], [DEG([YAZ], ['anahtar(ad)', 'ad'])[0]])], ['s5-yazarken', K5([], [YAZ], {ara: [...BL(`if (!hata && ctx.getLast() === "ad" && ${DEFTER}.has(anahtar(ad)))`, 'hata = "Bu ad alındı";'), '']})],
      ['s5-ters', K5([DEG([ALINDI], ['if (c', 'if (!c'])[0]], [YAZ])], ['s5-herharf', K5([ALINDI], [], {ara: [...BL('if (!hata)', YAZ), '']})], ['s5-sahip', K5([ALINDI], [DEG([YAZ], ['p.getName()', '"dolu"'])[0]])], ['s5-metin', K5([DEG([ALINDI], ['alındı', 'dolu'])[0]], [YAZ])], ['s5-oyuncu', K5([DEG([ALINDI], ['c.getServer()', 'p'])[0]], [YAZ])], ['s5-sunucu', K5([DEG([ALINDI], ['c.getServer()', 'c'])[0]], [YAZ])], ['s5-deger', K5([ALINDI], [DEG([YAZ], ['anahtar(ad), p.getName()', 'anahtar(ad)'])[0]])], ['s5-once', K5([YAZ.replace('p.getName()', 'ad'), ALINDI], [])], ['s5-dogru', C5]],
    6: [['s6-bos', K6(['// kurallar', 'return null;'], [])], ['s6-handler', K6(ILK, [])], ['s6-ipucu', IPU], ['s6-ilk', K6(['return null;'], TUR)], ['s6-erken', K6(BL(DON6, ...BL(TUT, DONDUR), '', 'return null;'), TUR)], ['s6-son', K6(ILK, [SOR6, '', YAZ6, '', 'temiz = !hata;'])], ['s6-ipucu2', IPU], ['s6-temiz', K6(ILK, [SOR6, '', YAZ6])], ['s6-ters', K6(DEG(ILK, ['if (!', 'if (']), TUR)], ['s6-parca', K6(DEG(ILK, [DONDUR, 'return KURAL[alan][i][1];']), TUR)], ['s6-nokta', K6(DEG(ILK, [/KURAL\[alan\]/g, 'KURAL.alan']), TUR)],
      ['s6-cagir', K6(DEG(ILK, ['(deger)', '']), TUR)], ['s6-tirnak', K6(ILK, DEG(TUR, ['"uyari_" + alan', '"uyari_alan"']))], ['s6-deger', K6(ILK, DEG(TUR, ['getString(alan)', 'getString("ad")']))], ['s6-ilksira', K6(DEG(ILK, [/KURAL\[alan\]\[i\]/g, 'KURAL[alan][0]']), TUR)], ['s6-tasma', K6(DEG(ILK, ['i < K', 'i <= K']), TUR)], ['s6-donus', K6(ILK, [SOR6, '', YAZ6, '', ...BL('if (hata)', 'return;')])], ['s6-gostermedi', K6(ILK, [SOR6, '', ...KIRLI])], ['s6-soru', K6(DEG(ILK, ['[1](deger)', '[0](deger)']), TUR)], ['s6-degersiz', K6(DEG(ILK, ['(deger)', '()']), TUR)], ['s6-dogru', C6]],
  },
}));
