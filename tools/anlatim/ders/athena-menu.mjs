// 106. ders: Athena menüsü ve yedeği. Tuvalden gelen haber, açık tuvali yerinde değiştirme, sayıyı sunucuda sınırlama, iki menü tek iş kodu, kayıtlı seçim.
// 105'in radyosu sürer: o derste stüdyo konuştu, ev çizdi; burada ev cevap verir. Evde bir şeye dokunulunca stüdyodaki zil panosu çalar ve üç şey söyler: id (hangi zil), kind (nasıl çaldı), value (kaçta durdu).
// Sunucudaki sınır = stüdyonun kapısındaki görevli, iki menü = lokantanın iki penceresi, ayarla = tek mutfak, has = çaycının defterinde ad var mı. Gösterilerin örnekleri: hava masası ve çay ocağı. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/hasAthenaUI/g, 'hez atena yu ay'], [/getAthenaUI/g, 'get atena yu ay'], [/Athena/g, 'Atena'], [/\bUI\b/g, 'yu ay'], [/(?<!\p{L})id(?!\p{L})/gu, 'aydi'], [/(?<!\p{L})p(?!\p{L})/gu, 'pe'], [/\bkind\b/g, 'kaynd'], [/\bvalue\b/g, 'velyu'], [/\bclose\b/g, 'klouz'], [/\bbutton\b/g, 'batın'], [/\bslider\b/g, 'slaydır'], [/\blink\b/g, 'link'], [/\btext\b/g, 'tekst'], [/\bcolor\b/g, 'kalır'], [/\blabel\b/g, 'leybıl'], [/\bhas\b/g, 'hez'], [/\bmax\b/g, 'meks'], [/\bround\b/g, 'raund'], [/\bsend\b/g, 'send'], [/\breturn\b/g, 'ritörn'], [/\bmain\b/g, 'meyn'], [/\bhandler\b/g, 'hendlır'], [/\bString\b/g, 'sitring'], [/\bEsc\b/g, 'eskeyp'], [/\bred\b/g, 'red'], [/\bgreen\b/g, 'gırin'], [/\bif\b/g, 'if'], [/\bgetNumber\b/g, 'get nambır'],
  [/\byagmur\b/g, 'yağmur'], [/\bcik\b/g, 'çık'], [/\bcal\b/g, 'çal'], [/script/g, 'skript'], [/Script/g, 'Skript']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f)), YAPI = (l) => IC(l).join('\n');
/** Kodda bir metnin yeri: "satır:metin". k: kaçıncı geçişi */
const NO = (l, m, k = 1) => { let i = -1; while (k--) { i = l.findIndex((x, n) => n > i && x.includes(m)); if (i < 0) throw new Error('kodda yok: ' + m); } return i + 1; }, S = (l, m, k) => `${NO(l, m, k)}:${m}`;
const P = 'var p = c.getSubject();', PU = 'var p = c.getSubject(), ui = p.getAthenaUI();', AC = 'p.openAthenaUI(ui);', YOK = [...BL('if (!p.hasAthenaUI())', 'p.send("§cBu menü Athena UI ister.");', 'return;'), ''];
const KIM = 'var id = String(c.getValue("id")), tur = String(c.getValue("kind"));', DEN = (y) => `ui.button("dene", "Sesi dene", 20, ${y}, 95, 20);`, KAP = (y) => `ui.button("kapat", "Kapat", 125, ${y}, 95, 20).primary();`;
const TUR = (tur, id, ...ic) => BL(`if (tur === "${tur}" && id === "${id}")`, ...ic), CAL = 'p.playStaticSound("minecraft:block.note.pling", p.getStates().getNumber("ayar_ses") / 100, 1);';
// 1: zil
const SOYLE = 'p.send("§e" + tur + " §f" + id + " §7" + c.getValue("value"));', KAPA = (id = 'id === "kapat"') => BL(`if (${id})`, 'p.getAthenaUI().close();');
const K1 = (...han) => ALT(F('main(c)', P, '', ...YOK, 'var ui = mappet.createAthenaUI(c, "handler").id("ayar").title("Ayarlar").size(240, 104);', '', 'ui.slider("ses", 20, 14, 170, 0, 100, 50).step(5);', DEN(40), KAP(40), 'ui.link("yardim", "Yardım iste", "Ayarlarda takıldım, biri baksın!", 20, 78);', '', AC), F('handler(c)', P, ...han));
const B1 = K1(), C1 = K1(KIM, '', SOYLE, '', ...KAPA());
// 2: yerinde değiştir
const SINIR = 'Math.max(0, Math.min(100, Math.round(Number(deger) || 0)))', AYARLA = (n = [`var n = ${SINIR};`], son = ['', 'return n;']) => F('ayarla(p, ad, deger)', ...n, '', 'p.getStates().setNumber("ayar_" + ad, n);', ...son), YUZDE = 'var yuzde = ayarla(p, "ses", c.getValue("value"));', YAZ = 'ui.text("sesYazi", "Ses: %" + yuzde);', BOYA = 'ui.color("sesYazi", yuzde === 0 ? "red" : "green");', HAM = 'ayarla(p, "ses", c.getValue("value"));';
const K2 = (ayarla, ses) => ALT(F('main(c)', P, '', ...YOK, 'var ui = mappet.createAthenaUI(c, "handler").id("ayar").title("Ayarlar").size(240, 90);', '', 'ui.label("sesYazi", "Ses: %50", 20, 8).color("green");', 'ui.slider("ses", 20, 22, 170, 0, 100, 50).step(5);', DEN(52), KAP(52), '', AC), ayarla, F('handler(c)', PU, KIM, '', ...TUR('slider', 'ses', ...ses), '', ...TUR('button', 'dene', CAL), '', ...TUR('button', 'kapat', 'ui.close();')));
const B2 = K2(AYARLA(['var n = Number(deger);']), [HAM]), C2 = K2(AYARLA(), [YUZDE, '', YAZ, BOYA]);
// 4: iki menü
const IKISI = (e = 'if (p.hasAthenaUI())') => [...BL(e, 'tuval(c, p);'), ...BL('else', 'yedek(c, p);')], KOPYA = ['// tuvalden kopyalandı', 'p.getStates().setNumber("ses", ctx.getData().getInt("ses"));'], GELEN = 'ctx.getData().getInt("ses")', ETIKET = `ctx.get("sesYazi").label(sesYazisi(ayarla(p, "ses", ${GELEN})));`, DENE4 = BL('if (son === "dene")', 'cal(p);');
const YEDEK = (boy) => ['var ui = mappet.createUI(c, "yedekten").background();', 'var kutu = ui.column(6);', '', `kutu.getCurrent().rxy(0.5, 0.5).wh(160, ${boy}).anchor(0.5);`];
const K4 = (ana, ses, dene = []) => ALT(['// İş: iki menü de bunları çağırır', ...AYARLA()], F('cal(p)', CAL), F('sesYazisi(n)', 'return "Ses: %" + n;'), F('main(c)', P, '', ...ana),
  ['// Athena tuvali', ...F('tuval(c, p)', 'var ui = mappet.createAthenaUI(c, "tuvalden").id("ayar").title("Ayarlar").size(240, 90);', '', 'ui.label("sesYazi", sesYazisi(50), 20, 8);', 'ui.slider("ses", 20, 22, 170, 0, 100, 50).step(5);', DEN(52), KAP(52), '', AC)],
  F('tuvalden(c)', PU, KIM, '', ...TUR('slider', 'ses', 'ui.text("sesYazi", sesYazisi(ayarla(p, "ses", c.getValue("value"))));'), '', ...TUR('button', 'dene', 'cal(p);'), '', ...TUR('button', 'kapat', 'ui.close();')),
  ['// Yedek: Mappet paneli', ...F('yedek(c, p)', ...YEDEK(80), 'kutu.label("§lAyarlar").h(14).labelAnchor(0.5, 0);', 'kutu.label(sesYazisi(50)).id("sesYazi").h(10);', 'kutu.trackpad(50).id("ses").limit(0, 100, true).h(20);', 'kutu.button("Sesi dene").id("dene").h(20);', '', 'p.openUI(ui);')],
  F('yedekten(c)', 'var p = c.getSubject(), ctx = p.getUIContext();', 'var son = String(ctx.getLast());', '', ...BL('if (ctx.isClosed())', 'return;'), '', ...BL('if (son === "ses")', ...ses), ...(dene.length ? ['', ...dene] : [])));
const B4 = K4(['tuval(c, p);'], KOPYA), C4 = K4(IKISI(), [ETIKET], DENE4);
// 5: menü hatırlasın
const DEF5 = 'var defter = p.getStates();', DON5 = 'return defter.has("ayar_" + a.id) ? defter.getNumber("ayar_" + a.id) : a.ilk;', OKU5 = [DEF5, '', DON5], ILK5 = 'var n = a.ilk;', OKUR = 'var n = oku(p, a);';
const TUV5 = (n = OKUR, y = 'yazi(a, n)', k = 'n', r = 'n') => [n, '', `ui.label(a.id + "Yazi", ${y}, 20, 8 + i * 34).color(renk(${r}));`, `ui.slider(a.id, 20, 20 + i * 34, 170, 0, 100, ${k}).step(5);`], YED5 = (n = OKUR, y = 'yazi(a, n)', k = 'n') => [n, '', `kutu.label(${y}).id(a.id + "Yazi").h(10);`, `kutu.trackpad(${k}).id(a.id).limit(0, 100, true).h(20);`];
const K5 = (oku, tuv = TUV5(), yed = YED5()) => ALT(['var AYARLAR = [', '    { id: "ses", ad: "Ses", ilk: 50 },', '    { id: "muzik", ad: "Müzik", ilk: 80 }', '];'], F('bul(id)', 'return AYARLAR.filter(function (a)', '{', '    return a.id === id;', '})[0];'), F('oku(p, a)', ...oku),
  F('ayarla(p, a, deger)', `var n = ${SINIR};`, '', 'p.getStates().setNumber("ayar_" + a.id, n);', '', 'return n;'), F('yazi(a, n)', 'return a.ad + ": %" + n;'), F('renk(n)', 'return n === 0 ? "red" : "green";'), F('main(c)', P, '', ...IKISI()),
  F('tuval(c, p)', 'var ui = mappet.createAthenaUI(c, "tuvalden").id("ayar").title("Ayarlar").size(240, 40 + AYARLAR.length * 34);', '', 'AYARLAR.forEach(function (a, i)', '{', ...IC(tuv), '});', '', 'ui.button("kapat", "Kapat", 70, 12 + AYARLAR.length * 34, 100, 20).primary();', AC),
  F('tuvalden(c)', PU, 'var a = bul(String(c.getValue("id"))), tur = String(c.getValue("kind"));', '', ...BL('if (tur === "slider" && a)', 'var n = ayarla(p, a, c.getValue("value"));', '', 'ui.text(a.id + "Yazi", yazi(a, n));', 'ui.color(a.id + "Yazi", renk(n));'), '', ...BL('if (tur === "button")', 'ui.close();')),
  F('yedek(c, p)', ...YEDEK(100), '', 'AYARLAR.forEach(function (a)', '{', ...IC(yed), '});', '', 'p.openUI(ui);'),
  F('yedekten(c)', 'var p = c.getSubject(), ctx = p.getUIContext();', 'var a = bul(String(ctx.getLast()));', '', ...BL('if (!ctx.isClosed() && a)', 'ctx.get(a.id + "Yazi").label(yazi(a, ayarla(p, a, ctx.getData().getInt(a.id))));')));
const B5 = K5(['return a.ilk;'], TUV5(ILK5), YED5(ILK5)), C5 = K5(OKU5);
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 4: [B4, C4], 5: [B5, C5]};
// ---- Gösterilerin örnekleri: hava masası ve çay ocağı ----
/** Hava masası saydamdır: arkasında gökyüzü, defter ve sohbet görünsün */
const MASA = (boy, han = 'duyan', ad = 'Hava masası') => `var ui = mappet.createAthenaUI(c, "${han}").title("${ad}").size(220, ${boy}).background(false);`, GOK = 'c.getWorld().setTime((n * 1000 + 18000) % 24000);', YALNIZ = 'if (String(c.getValue("kind")) !== "slider") return;', SAATK = 'ui.slider("saat", 30, 56, 130, 0, 24, 12).step(1);', SAATY = 'ui.label("yazi", "Saat: 12", 30, 40);';
const D1 = ALT(F('main(c)', P, MASA(160), '', 'ui.slider("saat", 30, 10, 130, 0, 24, 12).step(1);', 'ui.button("yagmur", "Yağmur", 30, 30, 74, 20);', 'ui.button("cik", "Çık", 116, 30, 74, 20);', 'ui.link("sor", "Hava nasıl?", "Orada hava nasıl?", 30, 60);', AC), F('duyan(c)', P));
const D1Y = ['p.send("§e" + c.getValue("kind")', '    + " §f" + c.getValue("id")', '    + " §7" + c.getValue("value"));'], D1K = 'if (String(c.getValue("id")) === "cik") p.getAthenaUI().close();';
const D2 = (son, n = 'Number(c.getValue("value"))') => ALT(F('main(c)', P, MASA(110), '', SAATY, SAATK, AC), F('duyan(c)', PU, YALNIZ, '', `var n = ${n};`, '', GOK, 'p.getStates().setNumber("saat", n);', ...son));
const D2A = D2(['main(c);']), D2Y = 'ui.text("yazi", "Saat: " + n);', D2R = 'ui.color("yazi", n > 18 ? "amber" : "white");', D2B = D2([D2Y, D2R]);
const DOKUN = ALT(F('main(c)', P, MASA(130), '', SAATY, SAATK, 'ui.button("cik", "Çık", 30, 78, 80, 20);', AC), F('duyan(c)', PU, 'var tur = String(c.getValue("kind"));', '', ...BL('if (tur === "slider")', 'ui.text("yazi", "Saat: " + c.getValue("value"));', 'p.send("§eSaati değiştirdin!");'), '', ...BL('if (tur === "button")', 'p.send("§7Görüşürüz!");', 'ui.close();')));
const ESKI4 = 'c.getWorld().setTime(saat * 100);', YENI4 = 'ctx.get("yazi").label(saatYap(c, saat));';
const D4 = ALT(['// Mutfak', ...F('saatYap(c, n)', GOK, '', 'return "Saat: " + n;')], F('main(c)', P, '', 'if (p.hasAthenaUI()) tuval(c, p);', 'else yedek(c, p);'), F('tuval(c, p)', MASA(110, 'tuvalden'), '', SAATY, SAATK, AC), F('tuvalden(c)', PU, '', 'if (String(c.getValue("kind")) === "slider") ui.text("yazi", saatYap(c, c.getValue("value")));'),
  F('yedek(c, p)', 'var ui = mappet.createUI(c, "yedekten");', 'var kutu = ui.column(6);', '', 'kutu.getCurrent().rxy(0.5, 0.3).w(120).anchor(0.5, 0);', 'kutu.label("Saat: 12").id("yazi").h(10);', 'kutu.trackpad(12).id("saat").limit(0, 24, true).h(20);', 'p.openUI(ui);'), F('yedekten(c)', 'var ctx = c.getSubject().getUIContext();', '', 'if (String(ctx.getLast()) !== "saat") return;', '', 'var saat = ctx.getData().getInt("saat");', '', ESKI4));
const VEYA = 'd.getNumber("seker") || 2', VARMI = 'd.has("seker") ? d.getNumber("seker") : 2';
const D5 = ALT(F('main(c)', P, 'var d = p.getStates();', `var n = ${VEYA};`, MASA(130, 'duyan', 'Çay ocağı'), '', 'ui.label("yazi", "Şeker: " + n, 30, 40);', 'ui.slider("seker", 30, 56, 130, 0, 5, n).step(1);', 'ui.button("unut", "Beni unut", 30, 78, 100, 20);', AC), F('duyan(c)', PU, 'var tur = String(c.getValue("kind"));', 'var n = c.getValue("value");', '', ...BL('if (tur === "slider")', 'p.getStates().setNumber("seker", n);', 'ui.text("yazi", "Şeker: " + n);'), '', ...BL('if (tur === "button")', 'p.getStates().reset("seker");', 'ui.close();')));
// ---- Denenecek yanlışlar (adım adım, cevabın adıyla) ----
const DEG = (l, ...cift) => l.map((x) => cift.reduce((y, [a, b]) => y.replace(a, () => b), x));
/** Yanlışların listesi, cevabın adıyla */
const DE = (Y, ...l) => l.map((ad) => [ad, Y[ad]]), H1 = (...l) => K1(KIM, '', ...l), KP = ['', ...KAPA()], KAY = (n, son) => AYARLA([`var n = ${n};`], son), BOY = ['', YAZ, BOYA], K2C = (...l) => DEG(C2, ...l), K4S = (...ses) => K4(IKISI(), ses, DENE4), ET = (y) => `ctx.get("sesYazi").label(${y});`, AY = `ayarla(p, "ses", ${GELEN})`, K5O = (...l) => K5([DEF5, '', ...l]);
const Y1 = {
  's1-bos': DEG(B1, ['240, 104', '240, 106']), 's1-pencere': DEG(C1, ['c.getValue("id")', 'p.getUIContext().getLast()']), 's1-null': DEG(C1, ['getValue("kind")', 'getValue("type")']), 's1-buyuk': DEG(C1, ['=== "kapat"', '=== "Kapat"']), 's1-sira': H1('p.send(id + " " + tur + " " + c.getValue("value"));', ...KP), 's1-bitisik': H1('p.send(tur + id + c.getValue("value"));', ...KP), 's1-uc': H1('p.send(tur + " " + id);', ...KP), 's1-kapat': H1(SOYLE), 's1-hep': H1(SOYLE, 'p.getAthenaUI().close();'),
  's1-main': B1.flatMap((x) => (x === '    ' + AC ? [x, '    p.send(c.getValue("kind") + " " + c.getValue("id") + " " + c.getValue("value"));'] : [x])), 's1-tirnak': DEG(C1, ['getValue("kind")', 'getValue(kind)']), 's1-suzgec': H1(...BL('if (tur === "button")', SOYLE), ...KP), 's1-esc': H1('if (id) ' + SOYLE, ...KP), 's1-sustu': H1(...KAPA()), 's1-tur': DEG(C1, ['id === "kapat"', 'tur === "kapat"']), 's1-ui': DEG(C1, ['p.getAthenaUI().close', 'ui.close']), 's1-virgul': H1('p.send(tur, id, c.getValue("value"));', ...KP),
};
const Y2 = {
  's2-bos': DEG(B2, ['240, 90', '240, 92']), 's2-bastan': K2(AYARLA(), [HAM, 'main(c);']), 's2-ust': K2(KAY('Math.round(Number(deger) || 0)'), [YUZDE, ...BOY]), 's2-kimlik': K2C(['ui.text("sesYazi"', 'ui.text("ses"']), 's2-kirmizi': K2(AYARLA(), [YUZDE, '', YAZ, ...BL('if (yuzde === 0)', 'ui.color("sesYazi", "red");')]), 's2-yazi': K2(AYARLA(), [HAM]), 's2-renk': K2(AYARLA(), [YUZDE, '', YAZ]), 's2-alt': K2(KAY('Math.min(100, Math.round(Number(deger) || 0))'), [YUZDE, ...BOY]), 's2-yuvarla': K2(KAY('Math.max(0, Math.min(100, Number(deger) || 0))'), [YUZDE, ...BOY]),
  's2-metin': K2C(['"Ses: %" + yuzde', '"Ses: " + yuzde']), 's2-ham': K2(AYARLA(), [YUZDE, '', 'ui.text("sesYazi", "Ses: %" + c.getValue("value"));', BOYA]), 's2-ters': K2C(['Math.max(0, Math.min(100, ', 'Math.min(0, Math.max(100, ']), 's2-donmez': K2(AYARLA(undefined, []), [YUZDE, ...BOY]), 's2-renkters': K2C(['? "red" : "green"', '? "green" : "red"']), 's2-tirnak': K2C(['"red" : "green"', 'red : green']), 's2-sonra': K2(KAY('Number(deger)', ['', 'return Math.max(0, Math.min(100, Math.round(n)));']), [YUZDE, ...BOY]), 's2-label': K2C(['ui.text("sesYazi"', 'ui.label("sesYazi"']), 's2-kutu': K2(AYARLA(), [HAM, ...BOY]),
};
const Y4 = {
  's4-bos': DEG(B4, ['240, 90', '240, 92']), 's4-kopya': K4S(KOPYA[1], ET(`sesYazisi(${GELEN})`)), 's4-sinir': K4S(`p.getStates().setNumber("ayar_ses", ${GELEN});`, ET(`sesYazisi(${GELEN})`)), 's4-ikisi': K4(['tuval(c, p);', 'yedek(c, p);'], [ETIKET], DENE4), 's4-tuvaldili': K4S(`p.getAthenaUI().text("sesYazi", sesYazisi(${AY}));`), 's4-main': K4(['tuval(c, p);'], [ETIKET], DENE4), 's4-ters': K4(IKISI('if (!p.hasAthenaUI())'), [ETIKET], DENE4), 's4-etiket': K4S(AY + ';'), 's4-dene': K4(IKISI(), [ETIKET]), 's4-hamsayi': K4(IKISI(), [AY + ';', ET(`sesYazisi(${GELEN})`)], DENE4), 's4-artik': K4(IKISI(), [KOPYA[1], ETIKET], DENE4), 's4-ercal': K4(IKISI(), [ETIKET, 'cal(p);'], DENE4), 's4-deger': K4S(ET('sesYazisi(ayarla(p, "ses", c.getValue("value")))')),
  's4-ctxtext': K4S(`ctx.text("sesYazi", sesYazisi(${AY}));`), 's4-sayi': K4S(ET('"" + ' + AY)), 's4-kime': K4(IKISI(), [ETIKET], BL('if (son === "dene")', 'cal();')), 's4-ps': K4S(ET(`sesYazisi(ayarla("ses", ${GELEN}))`)), 's4-yalniz': K4(['yedek(c, p);'], [ETIKET], DENE4), 's4-sayikutusu': K4S(`ctx.get("ses").label(sesYazisi(${AY}));`), 's4-kayit': K4S(ET(`sesYazisi(${GELEN})`)), 's4-guc': K4(IKISI(), [ETIKET], BL('if (son === "dene")', 'p.playStaticSound("minecraft:block.note.pling", 1, 1);')),
};
const Y5 = {
  's5-bos': DEG(B5, ['size(240, 40', 'size(240, 42']), 's5-veya': K5O('return defter.getNumber("ayar_" + a.id) || a.ilk;'), 's5-hep': K5O('return defter.getNumber("ayar_" + a.id);'), 's5-kaydirici': K5(OKU5, TUV5(undefined, undefined, 'a.ilk')), 's5-yedek': K5(OKU5, undefined, YED5(undefined, 'yazi(a, a.ilk)', 'a.ilk')), 's5-cagirma': K5(OKU5, TUV5(ILK5), YED5(ILK5)), 's5-tuval': K5(OKU5, TUV5(ILK5)), 's5-yazi': K5(OKU5, TUV5(undefined, 'yazi(a, a.ilk)')), 's5-etiket': K5(OKU5, undefined, YED5(undefined, 'yazi(a, a.ilk)')), 's5-renk': K5(OKU5, TUV5(undefined, undefined, undefined, 'a.ilk')),
  's5-anahtar': K5O('return defter.has(a.id) ? defter.getNumber(a.id) : a.ilk;'), 's5-ters': K5O('return defter.has("ayar_" + a.id) ? a.ilk : defter.getNumber("ayar_" + a.id);'), 's5-donmez': K5O(DON5.slice(7)), 's5-evet': K5O('return defter.has("ayar_" + a.id) || a.ilk;'), 's5-ikisey': K5(OKU5, TUV5('var n = oku(a);')), 's5-kimlik': K5O('return defter.has("ayar_" + id) ? defter.getNumber("ayar_" + id) : a.ilk;'),
};
/** Bir fonksiyonun içinde geçiyor (durum aramaları) */
const ICI = (f, x) => `function ${f}\\([^)]*\\)\\s*\\{(?:(?!\\n\\})[\\s\\S])*?(?:${x})`;
// ---- Dünyalar: adımların ortam satırlarıyla aynı ----
const O1 = {athena: true}, O2 = {athena: true, defterGoster: true, kontrol: [['athenaPaket', 'Hileli: ses 9999', 'slider', 'ses', 9999]]}, O4 = {defterGoster: true, kontrol: ['athena']}, O5 = {athena: true, defter: {ayar_ses: 0}, defterGoster: true, kontrol: ['athena']};
const HAVA2 = {athena: true, defterGoster: true, kontrol: [['athenaPaket', 'Hileli: saat 999', 'slider', 'saat', 999]]}, HAVA4 = {athena: true, defterGoster: true, kontrol: ['athena']}, CAY = {athena: true, defterGoster: true};
// ---- Tahta ----
const ZA = (an, k) => { if (typeof an === 'number') return an + k; const [, z, e] = an.match(/^(.*?)([+-]\d+)?$/), t = +(e ?? 0) + k; return t ? `${z}${t > 0 ? '+' : ''}${t}` : z; };
const B = (y, yazi, r, an, son, punto = 130) => ({t: 'buyuk', x: 0, w: 1920, y, yazi, punto, r, an, ...(son ? {son} : {})}), ALTA = (y, l, punto) => l.map(([yazi, r, an, kes], i) => B(y, yazi, r, an, kes ?? l[i + 1]?.[2], punto));
const KAGIT = (x, y, w, baslik, isler, an, okuma, o) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(okuma ? {okuma} : {}), ...o}), KUTU = (x, y, boy, ad, r, an, deger, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...o}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o}), TOP = (an, x, y, z, n = 14, d = 0.4, ad = 'happyVillager') => [an, ad, x, y, z, n, d, 0], KISI = (tur, x, z, ad, o) => ({tur, x, z, yon: 180, ...(ad ? {ad} : {}), ...o});
const D_ = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const BOS = [...D_('air', -14, 64, -4, 14, 74, 24), ...D_('grass', -13, 63, -4, 13, 63, 16)], NOTA = (l) => l.map(([an, x, y, z]) => TOP(an, x, y, z, 7, 0.35, 'note'));
/** Küçük ev: x..x+5, kapısı ortada */
const EVCIK = (x) => [...D_('planks', x, 64, 9, x + 5, 66, 9), ...D_('log', x, 64, 9, x, 66, 9), ...D_('log', x + 5, 64, 9, x + 5, 66, 9), ...D_('brick_block', x - 1, 67, 8, x + 6, 67, 10), ['glass', x + 1, 65, 9], ['glass', x + 4, 65, 9], ...D_('air', x + 2, 64, 9, x + 3, 65, 9), ['glowstone', x + 2, 66, 8]];
/** Stüdyo: tuğla duvar, üstünde üç lambalı zil panosu. LAMBA(yananlar): 0 soldaki */
const LAMBA = (...l) => [7, 5, 3].map((x, i) => [l.includes(i) ? 'lit_redstone_lamp' : 'redstone_lamp', x, 67, 8]), STUDYO = [...D_('brick_block', 2, 64, 9, 8, 68, 9), ...D_('planks', 2, 63, 5, 8, 63, 8), ...D_('iron_block', 2, 67, 8, 8, 67, 8), ...LAMBA(), ['noteblock', 8, 64, 8], ['noteblock', 2, 64, 8]];
/** Evden stüdyoya tel; TITRE: haber telde soldaki stüdyoya koşar */
const TEL = (x1 = -3, x2 = 2) => D_('carpet', x1, 64, 7, x2, 64, 7, 14), TITRE = (an, x1 = -3, x2 = 2) => { const l = []; for (let x = x1, i = 0; x <= x2; x++, i++) l.push([ZA(an, i * 3), [['carpet', x, 64, 7, 4]]], [ZA(an, i * 3 + 7), [['carpet', x, 64, 7, 14]]]); return l; };
/** Lokanta: iki pencere, ortada açık mutfak */
const LOKANTA = [...BOS, ...D_('stonebrick', -7, 63, 5, 8, 63, 11), ...D_('planks', -7, 64, 8, 8, 67, 8), ...D_('brick_block', -8, 68, 7, 9, 68, 9), ...D_('stonebrick', -7, 64, 11, 8, 67, 11), ...D_('air', 4, 65, 8, 6, 66, 8), ...D_('air', -5, 65, 8, -3, 66, 8), ...D_('air', -1, 65, 8, 2, 66, 8), ...D_('log', 3, 64, 8, 3, 67, 8), ...D_('log', -2, 64, 8, -2, 67, 8), ['lit_furnace', 2, 65, 10], ['lit_furnace', 2, 64, 10], ['cauldron', -1, 65, 10], ['stonebrick', -1, 64, 10], ['glowstone', 0, 67, 10], ['glowstone', 1, 67, 10], ['glowstone', 5, 67, 9], ['glowstone', -4, 67, 9]];
/** Çay ocağı */
const OCAK = [...BOS, ...D_('planks', -5, 63, 1, 6, 63, 9), ...D_('bookshelf', -4, 64, 9, 5, 66, 9), ['glowstone', 3, 67, 9], ['glowstone', -2, 67, 9], ...D_('planks', -2, 64, 6, 3, 64, 6), ['brewing_stand', -2, 65, 6], ['cauldron', -1, 65, 6]];
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], FR = (z, yer) => [z, 'fare', yer], OY_ = (z) => FR(z, 'oyun'), SOH = (z) => FR(z, 'sohbet'), GOR = (z) => FR(z, 'gorev'), DEFT = (z) => FR(z, 'defter'), BS = (z, yol) => [z, 'panelbas', yol], AT = (z, id) => BS(z, 'ath/' + id), AF = (z, id) => FR(z, 'panel:ath/' + id), ESC = (z) => BS(z, 'ath-kapat'), CAL_ = (z) => [z, 'tikla', 'calistir'], IPU = [['ipucu']],
  /** Kaydırıcıyı çeker. panelsec değeri koyup yollar; ardındaki boş yazı, yanındaki sayıyı da yeniler */
  CEK = (z, id, v) => [[z, 'panelsec', 'ath/' + id, String(v)]];

export default ders(oku({
  slug: 'athena-menu', no: 106, seviye: 'zor', baslik: 'Athena menüsü ve yedeği',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kod: C5, ortam: {athena: true, defterGoster: true, kontrol: ['athena']}, duzen: 'oyun', on: 1.2, art: 1, c: [
      'Bu bir ayar menüsü. Sesi sıfıra çekiyorum. Yazısı da rengi de o anda değişti!',
      ['Kapattım. Şimdi bu oyuncunun radyosunu kaldırıyorum, artık tuval göremez. Menüyü yine açıyorum.', null, 0.2],
      ['Bambaşka bir pencere geldi. Ama bıraktığım sayı duruyor!', null, 0.3],
    ], i: [CAL_(2), ...CEK('@0:sıfıra', 'ses', 0), ['@0:değişti', 'kutla', 'oyun'], ESC('@1'), BS('@1:kaldırıyorum', 'athena'), CAL_('@1:açıyorum'), FR('@2:sayı', 'panel:ui/ses')]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 2, kod: C2, ortam: O2, duzen: 'oyun', on: 1.2, art: 1.2, c: [
      'Bir hileci de kaydırıcıya hiç dokunmadan dokuz bin yolluyor.',
      ['Yüzde yüzde takıldı! Dinleyen, hatırlayan, kandırılmayan bir menü. Gel, nasıl yapıldığına bakalım.', null, 0.3],
    ], i: [CAL_(2), BS('@0:dokuz', 'athenaPaket/ses'), OY_('@1'), ['@1:takıldı', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste sunucu anlattı, evdeki radyo çizdi. Bugün ev cevap veriyor.',
      'Gelen haberi okuyacak, yazıyı yerinde değiştirecek, hileyi keseceksin. Sonra iki menüyü tek beyne bağlayacak, seçimi hatırlatacaksın.',
    ], perde: {gorsel: GIRIS(106, 'Zor', 'Athena menüsü ve yedeği', [['Tuvalden gelen haber', '@1'], ['Yazıyı yerinde değiştir', '@1:yazıyı'], ['Hileli sayıyı kes', '@1:hileyi'], ['İki menü, tek beyin', '@1:iki'], ['Menü seni hatırlasın', '@1:seçimi']])}},
    // ---- 1: zil ----
    {ad: 'zil', kisim: 'anlat', bolum: 'Stüdyonun zili', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Sunucunun stüdyosunda bir zil panosu var. Ece evinde bir şeye dokununca tel titrer, zil çalar.',
      'Pano üç şey söyler. Hangi zil çaldı, nasıl çaldı, kaçta durdu. Kodda adları id, kind ve value.',
      'Düğmenin sayısı hep sıfırdır, kaydırıcı ise durduğu yeri yollar. Ece pencereyi kapatınca da zil çalar, kind bu kez close olur.',
    ], perde: {gorsel: [
      OYUN(260, 20, 1400, 640, 'Stüdyo ve ev', {bak: [[0, 0.3, 1.5, 0, 12, 2.6]], ek: [[0, [...BOS, ...STUDYO, ...EVCIK(-8), ...TEL()]], ...TITRE('@0:dokununca'), ['@0:zil#2', LAMBA(0, 1, 2)], ['@1', LAMBA()], ['@1:hangi', LAMBA(0)], ['@1:nasıl', LAMBA(0, 1)], ['@1:kaçta', LAMBA(0, 1, 2)], ['@2', LAMBA()], ...TITRE('@2:düğmenin'), ['@2:sıfırdır', LAMBA(0, 1)], ...TITRE('@2:kaydırıcı'), ['@2:durduğu', LAMBA(0, 1, 2)], ...TITRE('@2:kapatınca'), ['@2:zil', LAMBA(1)]],
        canlilar: [KISI('villager', 5.5, 6.6, 'Sunucu', {salla: ['@0:zil#2', '@1:hangi', '@1:kaçta', '@2:kind']}), KISI('player', -4.6, 6.4, 'Ece', {yon: 200, salla: ['@0:dokununca', '@2:düğmenin', '@2:kaydırıcı', '@2:kapatınca']})],
        parcacik: [...NOTA([['@0:zil#2', 7, 68.4, 7.6], ['@0:zil#2', 5, 68.4, 7.6], ['@0:çalar', 3, 68.4, 7.6], ['@1:hangi', 7, 68.4, 7.6], ['@1:nasıl', 5, 68.4, 7.6], ['@1:kaçta', 3, 68.4, 7.6], ['@2:kapatınca+18', 5, 68.4, 7.6]]), TOP('@2:kapatınca', -4.6, 65.4, 6, 16, 0.5, 'cloud')]}),
      KUTU(450, 690, 260, 'id', 'mavi', 8, [['@1:hangi', 'yagmur'], ['@2:kaydırıcı', 'saat'], ['@2:zil', 'yok']]), KUTU(830, 690, 260, 'kind', 'yesil', 8, [['@1:nasıl', 'button'], ['@2:kaydırıcı', 'slider'], ['@2:close', 'close']]), KUTU(1210, 690, 260, 'value', 'turuncu', 8, [['@1:kaçta', '0'], ['@2:durduğu', '18'], ['@2:zil', '0']]),
    ]}},
    {ad: 'hava', bolum: 'Haberi oku', gosteri: true, adim: 1, kod: D1, ortam: {athena: true, sira: 1}, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Bu benim hava masam. Arkasını saydam yaptım, sohbeti de görelim. Kurarken bir fonksiyon adı verdim, duyan. Zil orada çalıyor, şimdilik içi boş.',
      ['Gelen üç parçayı sohbete yazdırıyorum. Nasıl çaldı, hangisi çaldı, kaçta durdu.', null, 0.2],
      ['Yağmura basıyorum. button, yagmur, sıfır. Saati de on sekize çekiyorum.', null, 0.2],
      ['Bağlantı biraz tuhaf. Yazısı sohbete benim ağzımdan düştü, sanki ben yazdım!', null, 0.3],
      ['Esc ile çıkıyorum. close geldi, kimliği boş. Bir şeye dokunmadım, gittim.', null, 0.3],
      ['Zili duymak yetmez, ne olacağına sen karar verirsin. yagmur gelirse yağmur yağsın, cik gelirse açık tuval kapansın.', null, 0.2],
      ['Yağmur başladı! Çık diyorum, kapandı. Bu kez close gelmedi, çünkü ben kapattım.', null, 0.3],
    ], i: [FR('@0:fonksiyon', S(D1, '"duyan"')), FR('@0:zil', S(D1, 'function duyan')), ['@1:nasıl', 'ekle', 15, '    ' + D1Y[0]], ['@1:hangisi', 'ekle', 16, '    ' + D1Y[1]], ['@1:kaçta', 'ekle', 17, '    ' + D1Y[2]], ['@2-34', 'duzen', 'oyun'], CAL_('@2-12'), AT('@2:basıyorum', 'yagmur'), SOH('@2:button'), ...CEK('@2:sekize', 'saat', 18), AT('@3', 'sor'), SOH('@3:yazısı'), ESC('@4:çıkıyorum'), SOH('@4:close'), ['@5-14', 'duzen', 'esit'], ['@5:yagmur', 'ekle', 18, '\n    var id = String(c.getValue("id"));\n    if (id === "yagmur") c.getWorld().setRaining(true);'], ['@5:cik', 'ekle', 21, '    if (id === "cik") p.getAthenaUI().close();'], ['@6-34', 'duzen', 'oyun'], CAL_('@6-26'), AT('@6', 'yagmur'), AT('@6:çık', 'cik'), SOH('@6:close')]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Ayarlar menüsü hazır, zili duyan taraf boş. Her haberde nasıl, hangisi, kaçta diye sohbete yaz.',
      'Kapat düğmesi de tuvali kapatsın. Çalıştırınca hepsine dokun, en son Esc ile çık.',
    ], i: [['@0:zili', 'isaret', S(B1, 'function handler'), '@1'], GOR('@0:nasıl'), FR('@1', S(B1, 'ui.button("kapat"')), GOR('@1:hepsine')]},
    // ---- 2: yerinde değiştir ----
    {ad: 'kacan', bolum: 'Yerinde değiştir', gosteri: true, adim: 2, kod: D2A, ortam: HAVA2, duzen: 'esit', on: 0.5, art: 1, c: [
      'Masama bir yazı ekledim. Kaydırınca gökyüzü değişiyor. Yazı da yenilensin diye menüyü baştan açıyorum.',
      ['Akşam yirmiye çekiyorum. Hava karardı! Ama kaydırıcı elimden kaçtı, on ikiye döndü.', null, 0.3],
    ], i: [FR('@0:yazı', S(D2A, 'ui.label')), FR('@0:gökyüzü', S(D2A, 'c.getWorld()')), FR('@0:baştan', S(D2A, 'main(c);')), ['@1-34', 'duzen', 'oyun'], CAL_('@1-20'), ['@1:çekiyorum', 'panelsec', 'ath/saat', '20'], AF('@1:kaydırıcı', 'saat')]},
    {ad: 'yerinde', gosteri: true, adim: 2, kod: D2A, ortam: {...HAVA2, sira: 2}, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Tabela değişecek diye dükkân yıkılmaz. Kimliği olan her şey yerinde değişir. text yazıyı, color rengi, value kaydırıcının yerini.',
      ['Baştan açmayı siliyorum, yerine text yazıyorum. Akşamsa sarı olsun, gündüzse beyaz.', null, 0.2],
      ['Bir daha yirmiye. Kaydırıcı elimde kaldı, yazı da peşinden geldi!', null, 0.3],
    ], i: [FR('@0:kimliği', S(D2A, '"yazi"')), ['@0:yerinde', 'isaret', S(D2A, 'main(c);'), '@1'], ['@1:siliyorum', 'degistir', NO(D2A, 'main(c);'), 'main(c);', D2Y], ['@1:akşamsa', 'ekle', NO(D2A, 'main(c);'), '    ' + D2R], ['@2-34', 'duzen', 'oyun'], CAL_('@2-20'), ...CEK('@2:yirmiye', 'saat', 20), ['@2:peşinden', 'kutla', 'oyun']]},
    {ad: 'dokun', bolum: 'Küçük bir soru', gosteri: true, adim: 2, kod: DOKUN, ortam: {...HAVA2, sira: 3}, duzen: 'kod', c: ['Küçük bir soru. Kaydırıcı sürüklenirken haber yağar, saniyede birkaç tane. Bu masada sohbet dolup taşıyor. Suçlu hangi satır? Üstüne dokun.'], i: [FR('@0:kaydırıcı', S(DOKUN, 'ui.slider')), FR('@0:sohbet', S(DOKUN, 'function duyan'))],
      dokun: {dogru: [S(DOKUN, 'p.send("§eSaati')], yakin: [S(DOKUN, 'ui.text("yazi"'), S(DOKUN, 'p.send("§7Gör'), S(DOKUN, 'if (tur === "slider")')], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'hileci', bolum: 'Kapıdaki görevli', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Kaydırıcın yüzde bitiyor, ekran ötesine bırakmıyor. Güzel, ama o sınır Ece’nin evinde.',
      'Hileci eve hiç girmez. Sokaktan tele kendi zilini bağlar, dokuz bin diye çalar. Deftere dokuz bin yazılır!',
      'Stüdyonun kapısına bir görevli koy. Yüzden büyüğünü yüze, sıfırdan küçüğünü sıfıra çeksin. Kim yollarsa yollasın.',
    ], perde: {gorsel: [
      OYUN(330, 40, 880, 690, 'Sokaktaki hileci', {bak: [[0, 0.6, -0.4, 0, 2, 2.5]], ek: [[0, [...BOS, ...STUDYO, ...EVCIK(-8), ...TEL()]], ...TITRE('@0:yüzde'), ['@0:yüzde+14', LAMBA(0, 1, 2)], ['@0:güzel', LAMBA()], ['@1:bağlar', [['noteblock', -1, 64, 6]]], ...TITRE('@1:çalar', -1), ['@1:çalar+9', LAMBA(0, 1, 2)], ['@2', LAMBA()], ['@2:görevli', [['iron_bars', 2, 64, 6], ['iron_bars', 2, 65, 6]]], ...TITRE('@2:yüze', -1), ['@2:yüze+9', LAMBA(0, 1, 2)]],
        canlilar: [KISI('villager', 5.5, 6.6, 'Sunucu', {salla: ['@0:yüzde+14', '@1:deftere'], unlem: '@1:deftere'}), KISI('player', -5.2, 6.4, 'Ece', {salla: ['@0:yüzde', '@0:evinde']}), KISI('zombie', -1.4, 4.6, 'Hileci', {bas: '@1', yol: [['@1', -4.5, 2.4], ['@1:bağlar', -1.4, 4.8]], salla: ['@1:bağlar', '@1:çalar', '@2:yüze', '@2:yollarsa']}), KISI('villager', 2.6, 5.6, 'Görevli', {bas: '@2:görevli', yon: 160, salla: ['@2:görevli', '@2:yüze', '@2:sıfıra']})],
        parcacik: [...NOTA([['@0:yüzde+14', 5, 68.4, 7.6], ['@1:çalar', -0.5, 65.4, 6], ['@1:çalar+9', 5, 68.4, 7.6]]), TOP('@1:deftere', 5.5, 66.6, 6.4, 14, 0.5, 'angryVillager'), TOP('@2:görevli', 2.6, 65, 5.4, 22, 0.6), TOP('@2:yüze', 1.4, 64.8, 6.6, 18, 0.5, 'cloud')]}),
      KUTU(1290, 210, 290, 'defter', 'turuncu', 8, [['@0:yüzde+14', '100'], ['@1:deftere', '9000'], ['@2:yüze+9', '100']]),
      ...ALTA(830, [['Ekrandaki sınır: 100', 'mavi', 8], ['Ama o sınır evde', 'pembe', '@0:güzel'], ['Hileci tele bağlanır', 'pembe', '@1:sokaktan'], ['Sınırı stüdyoya koy', 'yesil', '@2'], ['Kim yollarsa yollasın', 'sari', '@2:kim']]),
    ]}},
    {ad: 'kes', bolum: 'İki kelepçe', gosteri: true, adim: 2, kod: D2B, ortam: {...HAVA2, sira: 4}, duzen: 'oyun', on: 0.5, art: 1.1, c: [
      'Hileli düğmeye basıyorum. Saat dokuz yüz doksan dokuz oldu, deftere de öyle yazıldı.',
      ['round buçuğu yuvarlar. Sonra iki kelepçe takıyorum. min yirmi dörtten büyüğünü keser, max sıfırdan küçüğünü.', null, 0.2],
      ['Bir daha yolla bakalım. Yirmi dört! Ötesine geçemedi.', null, 0.3],
    ], i: [CAL_(2), BS('@0:basıyorum', 'athenaPaket/saat'), DEFT('@0:deftere'), ['@1-14', 'duzen', 'esit'], ['@1', 'degistir', NO(D2B, 'var n = '), 'Number', 'Math.round'], ['@1:min', 'ekle', NO(D2B, 'var n = '), '    n = Math.min(24, n);'], ['@1:max', 'ekle', NO(D2B, 'var n = ') + 1, '    n = Math.max(0, n);'], ['@2-34', 'duzen', 'oyun'], CAL_('@2-26'), BS('@2:yolla', 'athenaPaket/saat'), DEFT('@2:yirmi'), ['@2:ötesine', 'kutla', 'defter']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. ayarla fonksiyonu sayıyı yuvarlasın, sıfırla yüz arasında tutsun.',
      'Kaydırıcı değişince dönen sayıyı al, yazıyı yerinde yenile. Ses sıfırsa kırmızı, değilse yeşil olsun.',
    ], i: [['@0:ayarla', 'isaret', S(B2, 'var n = Number'), '@1'], ['@1', 'isaret', S(B2, 'ayarla(p, "ses"')], GOR('@1:yazıyı')]},
    // ---- 3: soru ----
    {ad: 'sira3', soru: 3, duzen: 'soru', c: ['Bir soru. Kaydırıcın zaten sıfırla yüz arasında, ekranda öteye geçilmiyor. Öyleyse ayarla neden bir daha bakıyor?'], i: [FR('@0:kaydırıcın', 'metin')]},
    // ---- 4: iki pencere, tek mutfak ----
    {ad: 'mutfak', bolum: 'İki pencere, tek mutfak', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Can’ın radyosu yok, tuval göremez. Ona bildiğin Mappet panelini açacaksın. Buna yedek menü denir.',
      'Bir lokanta düşün. Siparişi hangi pencereden verirsen ver, çorba aynı mutfaktan çıkar.',
      'Biri ikinci pencereye küçük bir ocak koymuş, tarifi de kopyalamış. Usta tuzu azalttı, kopya eski kaldı. Aynı çorba, iki ayrı tat!',
      'Ocağı kaldır. Pencere yalnız siparişi alsın, işi hep mutfak yapsın.',
    ], perde: {gorsel: [
      OYUN(330, 40, 900, 690, 'Lokanta', {bak: [[0, 0.6, -1.4, 0, 1, 2.3]], ek: [[0, LOKANTA], ['@2:ocak', [['lit_furnace', -5, 65, 9]]], ['@3', [['air', -5, 65, 9]]]],
        canlilar: [KISI('player', 5, 5.8, 'Ece, tuval', {yon: 0, salla: ['@1:siparişi', '@2:aynı', '@3:siparişi']}), KISI('player', -4, 5.8, 'Can, panel', {yon: 0, salla: ['@0:yok', '@0:mappet', '@1:pencereden', '@3:siparişi+8'], unlem: '@2:iki'}), KISI('villager', 0.6, 9.4, 'Usta', {salla: ['@1:çorba', '@2:usta', '@3:mutfak']}), KISI('villager', -3.6, 9.6, 'Kopyacı', {bas: '@2', bit: '@3', salla: ['@2:küçük', '@2:tarifi']})],
        parcacik: [TOP('@1:çorba', 0.6, 66.6, 8, 18, 0.6), TOP('@1:çıkar', 5, 66, 7.4, 12), TOP('@1:çıkar', -4, 66, 7.4, 12), TOP('@2:ocak', -4.5, 66.4, 8.4, 20, 0.5, 'largesmoke'), TOP('@2:kopya', -4, 66, 7.4, 10, 0.5, 'angryVillager'), TOP('@3', -4, 65.8, 8.4, 30, 0.7, 'cloud'), TOP('@3:mutfak', 0.6, 66.6, 8, 22, 0.8)]}),
      KUTU(1270, 90, 230, 'mutfak', 'yesil', '@1', [['@1:mutfaktan', '3 tuz'], ['@2:azalttı', '1 tuz']]), KUTU(1270, 420, 230, 'kopya', 'pembe', '@2:tarifi', [['@2:kopyalamış', '3 tuz'], ['@3', 'yok']]),
      ...ALTA(830, [['Radyosu olmayana panel', 'mavi', 8], ['İki pencere, tek mutfak', 'yesil', '@1'], ['Kopya tarif eski kalır', 'pembe', '@2'], ['Pencere sipariş alır', 'mavi', '@3'], ['İşi mutfak yapar', 'yesil', '@3:işi']]),
    ]}},
    {ad: 'iki', bolum: 'Kopyayı sök', gosteri: true, adim: 4, kod: D4, ortam: HAVA4, duzen: 'oyun', on: 0.5, art: 1.1, c: [
      'Hava masamın da iki yüzü var. Tuvalde saati on sekize çekiyorum, gün batıyor.',
      ['Radyoyu kaldırıyorum, bu kez panel geldi. Yine on sekiz yazıyorum. Ama sabah oldu!', null, 0.3],
      ['Suçlu burada. Biri hesabı kopyalamış, kopya eski kalmış.', null, 0.2],
      ['Siliyorum, mutfağa sesleniyorum. Dönen yazıyı da panelin etiketine koyuyorum.', null, 0.2],
      ['On sekiz. Gün battı, etiket de değişti! İki pencere, tek mutfak.', null, 0.3],
    ], i: [CAL_(2), ...CEK('@0:sekize', 'saat', 18), BS('@1:kaldırıyorum', 'athena'), CAL_('@1:bu'), ['@1:sekiz', 'panelyaz', 'ui/saat', '18', 2], OY_('@1:sabah'), ['@2-14', 'duzen', 'esit'], ['@2', 'isaret', S(D4, ESKI4), '@3'], ['@3', 'degistir', NO(D4, ESKI4), ESKI4, YENI4], ['@4-34', 'duzen', 'oyun'], CAL_('@4-26'), ['@4', 'panelyaz', 'ui/saat', '18', 2], ['@4:battı', 'kutla', 'oyun']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. main sorsun, radyosu olana tuval, olmayana yedek açılsın.',
      'yedekten içindeki kopyayı sil, ayarla fonksiyonunu çağır, dönen sayıyla etiketi yenile. Sesi dene düğmesi de cal çağırsın.',
      'Alttaki düğmeyle radyoyu tak, çıkar. İki pencere de aynı işi yapsın.',
    ], i: [['@0:main', 'isaret', S(B4, 'function main'), '@1'], ['@1', 'isaret', S(B4, '// tuvalden kop')], GOR('@1:etiketi'), FR('@2', 'panel:athena')]},
    // ---- 5: menü hatırlasın ----
    {ad: 'cay', bolum: 'Sıfır da bir cevap', gosteri: true, adim: 5, kod: B5, ortam: O5, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Çaycı herkesin kaç şeker istediğini deftere yazıyor. İlk kez gelene de iki şeker koyuyor.',
      'Ece şekersiz dedi, deftere sıfır yazıldı. Ertesi gün çaycı baktı. Sıfır, demek ki söylememiş. Yine iki şeker!',
      'Oysa sıfır da bir cevaptır. Sayıya bakma. Defterde adı var mı, onu sor.',
    ], perde: {gorsel: [
      OYUN(330, 40, 760, 700, 'Çay ocağı', {bak: [[0, 0.5, 0.2, 0, 9, 2]], ek: [[0, OCAK], ['@0:şeker#2', [['cake', 1, 65, 6]]], ['@1', [['air', 1, 65, 6]]], ['@1:yine', [['cake', 1, 65, 6]]], ['@2', [['air', 1, 65, 6]]]],
        canlilar: [KISI('villager', 0.5, 7.6, 'Çaycı', {salla: ['@0:yazıyor', '@0:şeker#2', '@1:yazıldı', '@1:baktı', '@1:yine', '@2:defterde']}), KISI('player', 2.2, 4.4, 'Can', {yon: -15, bit: '@1', salla: ['@0:istediğini', '@0:gelene']}), KISI('player', 2.2, 4.4, 'Ece', {yon: -15, bas: '@1', bit: '@1:ertesi', salla: ['@1:şekersiz']}), KISI('player', -1, 4.6, 'Ece', {yon: 15, bas: '@1:ertesi', salla: ['@1:ertesi+6', '@2:cevaptır'], unlem: '@1:yine'})],
        parcacik: [TOP('@0:şeker#2', 1.5, 66, 6, 12), TOP('@1:yine', 1.5, 66, 6, 12, 0.4, 'cloud'), TOP('@1:yine+8', -1, 66.4, 4.8, 8, 0.4, 'angryVillager'), TOP('@2:defterde', 0.5, 66.4, 7.2, 20, 0.6)]}),
      KAGIT(1130, 60, 460, 'Defter', [['Can: 3 şeker', '@0:yazıyor'], ['Ece: 0 şeker', '@1:yazıldı']], 8, [[2, '@2:defterde']]), KUTU(1230, 440, 250, 'şeker', 'turuncu', '@0:koyuyor', [['@0:koyuyor', '2'], ['@1:şekersiz', '0'], ['@1:yine', '2'], ['@2:defterde', '0']]),
      ...ALTA(840, [['Sormadıysa: 2 şeker', 'mavi', 8], ['Ece: 0 şeker', 'yesil', '@1'], ['0, demek ki yok mu?', 'pembe', '@1:sıfır#2'], ['Sıfır da bir cevap', 'yesil', '@2'], ['Defterde adı var mı?', 'sari', '@2:defterde']]),
    ]}},
    {ad: 'seker', bolum: 'Kayıt var mı?', gosteri: true, adim: 5, kod: D5, ortam: CAY, duzen: 'oyun', on: 0.5, art: 1.1, c: [
      'Çay menüm iki şekerle açılıyor. Sıfıra çekiyorum, deftere yazıldı. Kapatıp yeniden açıyorum.',
      ['Yine iki! Bu iki çubuk, soldaki sıfırsa sağdakini al diyor. Bilerek seçtiğim sıfırı da çöpe atıyor.', null, 0.3],
      ['has, böyle bir kayıt var mı diye sorar. Varsa oradaki sayı, yoksa iki.', null, 0.2],
      ['Açıyorum. Sıfır, unutmadı! Beni unut diyorum, kayıt silindi. Yeniden açınca iki. İkisi de doğru.', null, 0.3],
    ], i: [CAL_(2), ...CEK('@0:sıfıra', 'seker', 0), DEFT('@0:deftere'), ESC('@0:kapatıp'), CAL_('@0:açıyorum'), AF('@1:yine', 'seker'), ['@1:yine+20', 'duzen', 'kod'], ['@1:bu+4', 'isaret', S(D5, '|| 2'), '@2'], ['@2', 'degistir', NO(D5, VEYA), VEYA, VARMI], ['@3-30', 'duzen', 'oyun'], CAL_('@3-8'), AF('@3:sıfır', 'seker'), AT('@3:beni', 'unut'), CAL_('@3:yeniden'), ['@3:doğru', 'kutla', 'oyun']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. Ayarlar artık bir tabloda, iki menü de o tabloyu geziyor.',
      'oku fonksiyonu kayıt varsa oradaki sayıyı, yoksa tablodaki ilk sayıyı versin.',
      'Sonra iki menü de açılırken ona sorsun. Yazı, renk, kaydırıcı, sayı kutusu, hepsi o sayıyla açılsın.',
    ], i: [FR('@0:tabloda', S(B5, 'var AYARLAR')), ['@1', 'isaret', S(B5, 'return a.ilk;'), '@2'], ['@2', 'isaret', S(B5, 'var n = a.ilk;'), '@2:kaydırıcı'], ['@2:kaydırıcı', 'isaret', S(B5, 'var n = a.ilk;', 2)]]},
    // ---- Kendi oyununda ----
    {ad: 'sira6', bolum: 'Kendi oyununda yap', gorev: 6, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi oyununa geç. Zor hali scriptini kaydet, kendine çalıştır. Tek oyunculuda yedek panel gelir. Sayıyı değiştirince kapatmadan önce bir an bekle.',
      'Kayıtlı sesi kendi scriptinde kullan, tabloya üçüncü bir ayar ekle. Sunucun varsa iki oyuncuyla da dene. Yaptıkça işaretle.',
    ], i: [FR('@0:zor', 'madde-0'), FR('@0:sayıyı', 'madde-1'), FR('@1', 'madde-2'), FR('@1:tabloya', 'madde-3'), FR('@1:sunucun', 'madde-4'), ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 5, kod: C5, ortam: O5, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Haber üç şey söyler. Hangisi, nasıl, kaçta. Açık tuval yerinde değişir, baştan açılmaz.',
      'Sınırı stüdyoda koy. İki pencere olsa da mutfak tektir. Sıfır da bir cevaptır, kaydın olup olmadığını sor.',
    ], perde: {gorsel: OZET([['Haber: id, kind, value', '@0:üç'], ['Yerinde değiştir: text, color, value', '@0:açık'], ['Sınırı sunucu koyar', '@1:sınırı'], ['İki menü, tek iş kodu', '@1:iki'], ['Kayıt var mı: has', '@1:sıfır']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Artık menülerin dinliyor, hatırlıyor, kandırılmıyor. Eline sağlık! Sıradaki derste tuval seni beklemeyecek, süreli bir balık tutma oyunu yapacaksın.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos', hicsohbet: 's1-uc'},
      durum: [
        {neden: 'getUIContext\\(\\)" boş', ad: 's1-pencere', yer: '~getUIContext'}, {neden: '"(?:id|kind|value)" is not defined', ad: 's1-tirnak', yer: '~String(c.getValue('}, {neden: '\\bui is not defined', ad: 's1-ui', yer: '~ui.close'}, {neden: 'send 1 bilgi ister', ad: 's1-virgul', yer: '~p.send(tur'},
        {neden: 'yazmalıydı', kod: 'openAthenaUI[\\s\\S]*getValue[\\s\\S]*function handler', ad: 's1-main', yer: '~function handler'}, {neden: 'yazmalıydı', yok: 'getValue|getKind|getLast', ad: 's1-bos', yer: '~function handler'}, {neden: 'yazmalıydı, "[^"]*\\b(?:null|undefined)\\b', ad: 's1-null', yer: '~String(c.getValue('}, {neden: '"dene button', ad: 's1-sira', yer: '~p.send(id'}, {neden: '"(?:buttondene|denebutton)', ad: 's1-bitisik', yer: '~p.send(tur'},
        {neden: '^Sesi dene[^\\n]*hiçbir şey', ad: 's1-sustu', yer: '~function handler'}, {neden: '^Sesi dene', ad: 's1-uc', yer: '~function handler'}, {neden: '^Ekranda açık', kod: '\\.close(?:AthenaUI)?\\(', ad: 's1-hep', yer: '~.close'}, {neden: '^(?:Kaydırıcı|Bağlantı)', ad: 's1-suzgec', yer: '~=== "', iyi: true}, {neden: '^Esc', ad: 's1-esc', yer: '~p.send("§e"', iyi: true},
        {neden: '^Kapat', yok: '\\.close(?:AthenaUI)?\\(', ad: 's1-kapat', yer: '~function handler', iyi: true}, {neden: '^Kapat', kod: '(?:tur|kind"\\)\\)?|getKind\\(\\)\\)?) *===? *"kapat"', ad: 's1-tur', yer: '~== "'}, {neden: '^Kapat', ad: 's1-buyuk', yer: '~== "'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-bos', hicsohbet: 'eksik'},
      durum: [
        {neden: '"(?:red|green)" is not defined', ad: 's2-tirnak', yer: '~ui.color('}, {neden: 'ui\\.\\w+ is not a function', ad: 's2-label', yer: '~ui.label("sesYazi", "Ses: %" +'}, {neden: 'is not defined', ad: 's2-kutu', yer: '~function handler'}, {neden: '"Ses: %50"', kod: 'tur === "slider"[\\s\\S]*(?:\\bmain\\(c\\)|openAthenaUI)', ad: 's2-bastan', yer: '~  main(c);'},
        {neden: '"Ses: %50"', yok: '\\.text *\\(|Math|if *\\( *n\\b', ad: 's2-bos', yer: '~var n ='}, {neden: '"Ses: %50"', yok: '\\.text *\\(', ad: 's2-yazi', yer: '~ayarla(p, "ses"', iyi: true}, {neden: 'üstünde "Ses: %50"', ad: 's2-kimlik', yer: '~ui.text('}, {neden: 'undefined', ad: 's2-donmez', yer: '~function ayarla'}, {neden: 'üstünde "Ses: %(?:0|100)"', ad: 's2-ters', yer: '~Math.m'}, {neden: 'üstünde "', ad: 's2-metin', yer: '~ui.text('},
        {neden: '^Ses 0', yok: '\\.color *\\( *"sesYazi"', ad: 's2-renk', yer: '~ui.text(', iyi: true}, {neden: '^Ses 0', ad: 's2-renkters', yer: '~ui.color('}, {neden: '^Ses yeniden', ad: 's2-kirmizi', yer: '~ui.color(', iyi: true},
        {neden: '^9999', kod: 'setNumber[^\\n]*\\s*return[^\\n]*Math', ad: 's2-sonra', yer: '~setNumber'}, {neden: '^9999', ad: 's2-ust', yer: '~var n =', iyi: true}, {neden: '^-50', ad: 's2-alt', yer: '~var n =', iyi: true}, {neden: '39\\.6', kod: '\\.text\\([^\\n]*getValue', ad: 's2-ham', yer: '~ui.text('}, {neden: '39\\.6', ad: 's2-yuvarla', yer: '~var n =', iyi: true},
      ],
    },
    3: {soru: ['s3-aralik', 's3-yol', 's3-dogru', 's3-adim'], ipucu: ['s3-ipucu']},
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos'},
      durum: [
        {neden: 'getAthenaUI\\(\\)" boş', ad: 's4-tuvaldili', yer: '~p.getAthenaUI().'}, {neden: 'ctx\\.(?:text|color|value) is not', ad: 's4-ctxtext', yer: '~ctx.text('}, {neden: 'get\\("ses"\\)\\.label', ad: 's4-sayikutusu', yer: '~ctx.get("ses")'}, {neden: '"p" tanımsız', ad: 's4-kime', yer: '~cal()'}, {neden: 'getStates is not a function', ad: 's4-ps', yer: '~ayarla("ses"'},
        {neden: 'hiçbir pencere', kod: '! *p\\.hasAthenaUI\\(\\)\\)\\s*\\{?\\s*tuval', ad: 's4-ters', yer: '~hasAthenaUI'}, {neden: 'hiçbir pencere', kod: '//[^\\n]*kopya', ad: 's4-bos', yer: '~tuval(c, p);'}, {neden: 'hiçbir pencere', ad: 's4-main', yer: '~tuval(c, p);', iyi: true}, {neden: 'ekranında tuval yok|bir de Mappet', kod: 'tuval\\(c, p\\);\\s*yedek\\(c, p\\);', ad: 's4-ikisi', yer: '~yedek(c, p);'}, {neden: 'ekranında tuval yok', ad: 's4-yalniz', yer: '~yedek(c, p);'},
        {neden: '"ses" adına', ad: 's4-kopya', yer: '~setNumber("ses"', iyi: true}, {neden: '^Yedekte 30', kod: 'function yedekten[\\s\\S]*c\\.getValue', ad: 's4-deger', yer: '~function yedekten'}, {neden: '^Yedekte 30', ad: 's4-kayit', yer: '~if (son === "ses")'}, {neden: 'yazmalıydı, "\\d', ad: 's4-sayi', yer: '~ctx.get("sesYazi")'}, {neden: 'adında kayıt oluştu', ad: 's4-artik', yer: '~setNumber("ses"', iyi: true}, {neden: 'daha düğmeye basılmadı', ad: 's4-ercal', yer: '~cal(p)', iyi: true}, {neden: '^Etikette', ad: 's4-etiket', yer: '~if (son === "ses")', iyi: true}, {neden: 'ses çıkmadı', ad: 's4-dene', yer: '~function yedekten', iyi: true}, {neden: 'güçle', ad: 's4-guc', yer: '~function yedekten'}, {neden: 'deftere 9999', ad: 's4-sinir', yer: '~setNumber("ayar_ses"', iyi: true}, {neden: 'deftere 100 yazıldı ama', ad: 's4-hamsayi', yer: '~ctx.get("sesYazi")', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos'},
      durum: [
        {hata: true, kod: '= *oku\\( *\\w* *\\)', ad: 's5-ikisey', yer: '~= oku('}, {hata: true, kod: '"ayar_" \\+ id\\b', ad: 's5-kimlik', yer: '~"ayar_" + id'}, {hata: true, kod: 'function oku\\(p, a\\)\\s*\\{(?:(?!return|\\n\\})[\\s\\S])*\\n\\}', ad: 's5-donmez', yer: '~function oku'},
        {neden: '^Ses 20', kod: 'function oku\\(p, a\\)\\s*\\{\\s*return a\\.ilk;', ad: 's5-bos', yer: '~return a.ilk;'}, {neden: '^(?:Ses 20|Müzik 35)', kod: 'has\\( *(?:a\\.id|"[^"]*") *\\)', ad: 's5-anahtar', yer: '~.has('}, {neden: '^Ses 20', yok: '[=(,:?] *oku *\\(', ad: 's5-cagirma', yer: '~var n = a.ilk;', iyi: true}, {neden: '^Ses 20', kod: 'has\\([^\\n]*\\? *a\\.ilk', ad: 's5-ters', yer: '~.has('}, {neden: '^Ses 20[^\\n]*kaydırıcı 1 ', ad: 's5-evet', yer: '~.has('},
        {neden: '^Ses 20', kod: 'ui\\.slider\\([^\\n]*a\\.ilk', ad: 's5-kaydirici', yer: '~ui.slider(', iyi: true}, {neden: '^Ses 20', ad: 's5-tuval', yer: '~function tuval(c', iyi: true}, {neden: '^Kaydırıcı 20', ad: 's5-yazi', yer: '~ui.label(', iyi: true}, {neden: 'Oyuncu sesi 0', ad: 's5-veya', yer: '~a.ilk;'}, {neden: '^Müzik 35', ad: 's5-yedek', yer: '~function yedek(c', iyi: true}, {neden: '^Yedekte "', ad: 's5-etiket', yer: '~kutu.label(', iyi: true}, {neden: '^Ses 0', ad: 's5-renk', yer: '~.color(renk(', iyi: true}, {neden: '^Hiç kaydı', ad: 's5-hep', yer: '~.getNumber("ayar_"'},
      ],
    },
    6: {dogru: ['s6-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Buldun! Her küçük harekette sohbete bir satır düşüyor. Kaydırıcıda yalnız hafif iş yap. Yazıyı değiştir, sayıyı sakla, o kadar.'], i: [['@0', 'isaret', S(DOKUN, 'p.send("§eSaati')]]},
    'dokun-yakin': {c: ['Yaklaştın. Bu satır tuvalde bir şey biriktirmiyor. Kaydırıcının içinde sohbete yazan hangisi?'], i: [['@0:kaydırıcının', 'odak', [NO(DOKUN, 'ui.text("yazi"'), NO(DOKUN, 'p.send("§eSaati')]]]},
    'dokun-uzak': {c: ['Orası değil. duyan fonksiyonuna bak. Kaydırıcı her oynadığında hangi satır sohbete yazar?'], i: [['@0:duyan', 'odak', [17, 18, 19, 20, 21]]]},
    // ---- 1. Zil çalınca ----
    's1-dogru': {c: ['Zil panon çalışıyor! Sesi dene diyorum, haber geldi.', ['Kapat diyorum, kapandı. Nasıl, hangisi, kaçta. Üçü de artık sende.', null, 0.2]], i: [KUT, AT('@0:sesi', 'dene'), SOH('@0:haber'), AT('@1', 'kapat')]},
    's1-bos': {c: ['Zil çalıyor ama duyan kimse yok. handler fonksiyonunun içi hâlâ boş. Gelen üç parçayı oku, sohbete yaz.'], i: YER('@0:handler')},
    's1-pencere': {c: ['O, Mappet panelinin bağlamı, tuvalde boş gelir. Tuvalin haberi c içinde. Kimliği getValue ile iste, içine tırnakla id yaz.'].map((x) => [x, x.replace(' c ', ' ce ').replace('getValue', 'get velyu')]), i: YER('@0:kimliği')},
    's1-tirnak': {c: ['Haberin parçaları adıyla istenir, ad da bir yazıdır. Onu çift tırnağın içine al.'], i: YER('@0:onu')},
    's1-ui': {c: ['main içindeki ui kutusu burada görünmez. Açık tuvali oyuncudan iste, getAthenaUI onu verir.'].map((x) => [x, x.replace(' ui ', ' yu ay ')]), i: YER('@0:açık')},
    's1-virgul': {c: ['Gönderme satırı tek bir yazı ister, sen virgülle üç tane verdin. Parçaları artı ile birleştir, aralarına boşluk koy.'], i: YER('@0:artı')},
    's1-main': {c: ['Bu satır main içinde, menü açılırken çalışıyor. O an kimse bir şeye dokunmadı. Onu handler fonksiyonuna taşı.'], i: YER('@0:handler')},
    's1-null': {c: ['Üç parçadan birinin adı tutmuyor, boş geldi. Adları id, kind ve value. Tırnakların içine bak.'], i: YER('@0:tırnakların')},
    's1-sira': {c: ['Üçü de geldi, güzel! Yalnız sırası farklı. Başa kind, ortaya id, sona value.'], i: YER('@0:başa')},
    's1-bitisik': {c: ['Üçü de geldi ama yapışık. Aralarına tırnak içinde birer boşluk ekle.'], i: YER('@0:aralarına')},
    's1-sustu': {c: ['Haberi okudun ama sohbete bir şey yazmadın. Sorudan önce, her haber için tek bir gönderme satırı koy.'], i: YER('@0:sorudan')},
    's1-uc': {c: ['Sohbete üç şey yan yana gelsin. Nasıl, hangisi, kaçta. Sesi dene için button, dene, sıfır.'], i: YER('@0:üç')},
    's1-hep': {c: ['Tuval ilk dokunuşta kapanıyor. Kapatmadan önce sor, çalan zilin kimliği kapat mı?'], i: YER('@0:kapatmadan')},
    's1-suzgec': {c: ['Bazı haberler geliyor, bazıları gelmiyor. Yazan satır bir sorunun içinde kalmış. Onu sorunun dışına al, hepsi için çalışsın.'], i: YER('@0:onu')},
    's1-esc': {c: ['Neredeyse tamam! Kapanışın kimliği boştur, sen de boşsa yazma demişsin. Yazan satır her haberde çalışsın.'], i: YER('@0:yazan')},
    's1-kapat': {c: ['Haberler akıyor, çok güzel! Kapat düğmesi hâlâ bir şey yapmıyor. Kimlik kapat ise açık tuvali kapat.'], i: YER('@0:kimlik')},
    's1-tur': {c: ['Kapat, düğmenin kimliği. Sen onu nasıl çaldığıyla karşılaştırdın. Soruda id olsun.'], i: YER('@0:soruda')},
    's1-buyuk': {c: ['Karşılaştırdığın ad tutmuyor. Düğmenin kimliği düğmedeki yazı değil, küçük harfle kapat.'], i: YER('@0:küçük')},
    's1-ipucu': {c: ['handler içinde üç parçayı getValue ile oku. Sonra tek satırda birleştirip sohbete yaz. Başta kind olsun.'].map((x) => [x, x.replace('getValue', 'get velyu')]), i: [['@0:handler', 'isaret', S(B1, 'function handler')]]},
    's1-ipucu2': {c: ['Kapatmak için sor, id kapat mı? Öyleyse oyuncudan getAthenaUI ile açık tuvali al, ucuna close ekle.'], i: [['@0:kapat', 'fare', S(B1, 'ui.button("kapat"')]]},
    's1-goster': {gosteri: true, kod: B1, ortam: {...O1, sira: 2}, duzen: 'esit', c: [
      ['Haberin iki parçasını kutulara alıyorum.', null, 0.2], ['Üçünü yan yana sohbete yazıyorum.', null, 0.2], ['Kimlik kapat ise açık tuvali kapat.', null, 0.2], ['Deniyorum. Haber geldi. Kapat, kapandı!', null, 0.3],
    ], i: [['@0', 'ekle', NO(B1, P, 2), '    ' + KIM], ['@1', 'ekle', NO(B1, P, 2) + 1, '\n    ' + SOYLE], ['@2', 'ekle', NO(B1, P, 2) + 3, '\n' + YAPI(KAPA())], CAL_('@3-20'), AT('@3', 'dene'), AT('@3:kapat', 'kapat'), ['@3:kapandı', 'kutla', 'oyun']]},
    // ---- 2. Yüzde anında değişsin ----
    's2-dogru': {c: ['Tuval açık kaldı, yalnız yazısı değişti. Şimdi hileciye söz veriyorum.', ['Yüzde yüz! Görevlin işini biliyor.', null, 0.4]], i: [KUT, OY_('@0:yalnız'), BS('@0:hileciye', 'athenaPaket/ses'), DEFT('@1')]},
    's2-bos': {c: ['İki iş de seni bekliyor. İlkinden başla. ayarla içinde sayıya iki kelepçe tak, sıfır ile yüz.'], i: YER('@0:ayarla')},
    's2-tirnak': {c: ['Renk adı bir yazıdır. red ve green sözlerini çift tırnağın içine al.'], i: YER('@0:red')},
    's2-label': {c: ['label tuval kurulurken yazı koyar. Açık tuvalde yazıyı text değiştirir. Kimlik ve yeni yazı yeter.'], i: YER('@0:text')},
    's2-kutu': {c: ['Kullandığın kutu hiç kurulmamış. ayarla fonksiyonunun döndürdüğü sayıyı var ile bir kutuya koy, onu yazdır.'], i: YER('@0:ayarla')},
    's2-bastan': {c: ['Menü baştan açılıyor, oyuncunun elindeki kaydırıcı kaçıyor. Tabelayı değiştir, dükkânı yıkma. Bu satırın yerine text yaz.'], i: YER('@0:satırın')},
    's2-yazi': {c: ['Görevli işini yapıyor, güzel! Ama tuvaldeki yazı aynı kaldı. ayarla bir sayı döndürüyor, onu al, text ile sesYazi üstüne yaz.'].map((x) => [x, x.replace('sesYazi', 'ses yazı')]), i: YER('@0:ayarla')},
    's2-kimlik': {c: ['Yazı değişmedi, çünkü başka bir kimliğe gitti. Yazının kimliği sesYazi, ses ise kaydırıcının.'].map((x) => [x, x.replace('sesYazi', 'ses yazı')]), i: YER('@0:yazının')},
    's2-donmez': {c: ['ayarla sayıyı deftere yazıyor ama geri vermiyor. Sonuna return satırını geri koy.'], i: YER('@0:sonuna')},
    's2-ters': {c: ['Kelepçeler yer değiştirmiş, sayı hep aynı uca yapışıyor. İçteki min yüz ile, dıştaki max sıfır ile olsun.'], i: YER('@0:içteki')},
    's2-metin': {c: ['Yazı değişiyor, güzel! Yalnız biçimi farklı. Ses, iki nokta, boşluk, yüzde işareti, hemen ardından sayı.'], i: YER('@0:biçimi')},
    's2-renk': {c: ['Yazı peşinden geliyor! Rengi hâlâ hep yeşil. text satırının altına color ekle, sıfırsa red, değilse green.'], i: YER('@0:altına')},
    's2-renkters': {c: ['Ses sıfırken yazı kırmızı olmadı. Rengi soran satıra bak, sıfırsa red, değilse green olsun.'], i: YER('@0:rengi')},
    's2-kirmizi': {c: ['Kırmızı geldi ama bir daha gitmedi. Tuval son rengi hatırlar. Sıfır değilse green ver.'], i: YER('@0:sıfır')},
    's2-sonra': {c: ['Sayıyı kestin ama geç kaldın, deftere kesilmemişi yazıldı. Kelepçeyi kayıttan önceki satıra al.'], i: YER('@0:kelepçeyi')},
    's2-ust': {c: ['Dokuz bin deftere girdi. Sayıya bir üst kelepçe tak, min ile yüz. Büyüğü yüze insin.'], i: YER('@0:üst')},
    's2-alt': {c: ['Üstü kestin, güzel! Ama eksi elli içeri girdi. Dışına max ile sıfır koy, küçüğü sıfıra çıksın.'], i: YER('@0:dışına')},
    's2-ham': {c: ['Defter doğru, yazı değil. Yazıya haberdeki ham sayı gitmiş. ayarla ne döndürdüyse onu yaz.'], i: YER('@0:yazıya')},
    's2-yuvarla': {c: ['Sınırlar tamam! Kesirli sayı yuvarlanmadan geçti. Sayıyı round ile sar, buçuk kalmasın.'], i: YER('@0:round')},
    's2-ipucu': {c: ['Hava masasındaki iki kelepçeyi hatırla. İçte min ile yüz, dışta max ile sıfır. En içte de round.'], i: [['@0:iki', 'isaret', S(B2, 'var n = Number')]]},
    's2-ipucu2': {c: ['Kaydırıcı bölümünde ayarla sonucunu bir kutuya koy. Altına iki satır, text yazıyı, color rengi değiştirsin. İkisinin de kimliği sesYazi.'].map((x) => [x, x.replace('sesYazi', 'ses yazı')]), i: [['@0:kaydırıcı', 'isaret', S(B2, HAM)]]},
    's2-goster': {gosteri: true, kod: B2, ortam: {...O2, sira: 5}, duzen: 'esit', c: [
      ['Kapıya görevliyi koyuyorum. Yuvarla, yüzü aşma, sıfırın altına inme. Sayı bile değilse sıfır say.', null, 0.2], ['Dönen sayıyı kutuya alıyorum.', null, 0.2], ['Yazıyı yerinde değiştiriyorum, rengini de.', null, 0.2], ['Kırka çekiyorum. Yazı peşinden geldi!', null, 0.3],
    ], i: [['@0', 'degistir', NO(B2, 'var n = Number'), 'Number(deger)', SINIR], ['@1', 'degistir', NO(B2, HAM), HAM, YUZDE], ['@2', 'ekle', NO(B2, HAM), '\n        ' + YAZ], ['@2:rengini', 'ekle', NO(B2, HAM) + 2, '        ' + BOYA], CAL_('@3-20'), ...CEK('@3:çekiyorum', 'ses', 40), ['@3:peşinden', 'kutla', 'oyun']]},
    // ---- 3. Neden bir daha denetledik ----
    's3-dogru': {c: ['Evet! Hileci kaydırıcıyı hiç görmeden istediği sayıyı yollar. Evden gelen her haberi stüdyoda bir daha tart.']},
    's3-aralik': {c: ['Kaydırıcı dürüsttür, kurduğun aralıktan çıkmaz. Peki haberi kaydırıcı yollamadıysa?']},
    's3-yol': {c: ['Haber ya sağlam gelir ya hiç gelmez, yolda bozulmaz. Onu kimin yolladığını düşün.']},
    's3-adim': {c: ['Adım yalnız ekranda işler, beşer beşer atlatır. Ekranı hiç açmayan birini durdurabilir mi?']},
    's3-ipucu': {c: ['Sokaktaki hileciyi hatırla. Eve girmeden tele ne bağlamıştı?']},
    // ---- 4. Tuvali olmayana aynı menü ----
    's4-dogru': {c: ['İki pencere, tek mutfak! Düğmeyi çevirip öteki oyuncuya bakıyorum.', ['Aynı ayar, başka yüz. Sınırı yarın değiştirirsen tek satır yeter.', null, 0.3]], i: [KUT, BS('@0:çevirip', 'athena'), CAL_('@0:öteki+14'), OY_('@1')]},
    's4-bos': {c: ['Radyosu olmayan hâlâ boş ekrana bakıyor. main ile başla. Radyosu varsa tuval, yoksa yedek açılsın.'], i: YER('@0:main')},
    's4-main': {c: ['Yedek hazır, eline sağlık! Ama onu açan yok. main içinde sor, radyosu varsa tuval, yoksa yedek.'], i: YER('@0:main')},
    's4-ters': {c: ['Soru ters, radyosu olmayana tuval yolluyorsun. Baştaki ünlemi sil ya da iki satırın yerini değiştir.'], i: YER('@0:ünlemi')},
    's4-ikisi': {c: ['İkisi birden açılıyor, ekranda tek pencere kalır. Yedek, değilse sözünün arkasında dursun.'], i: YER('@0:yedek')},
    's4-yalniz': {c: ['Radyosu olan da yedeği görüyor, tuval hiç açılmıyor. Oyuncuya sor, hasAthenaUI evet derse tuval aç.'], i: YER('@0:sor')},
    's4-tuvaldili': {c: ['Bu oyuncunun tuvali yok ki yazısı değişsin. Burada panel açık. Etiketi ctx içinden al, sesYazi kimliğiyle.'].map((x) => [x, x.replace('ctx', 'ce te iks').replace('sesYazi', 'ses yazı')]), i: YER('@0:etiketi')},
    's4-ctxtext': {c: ['text tuvalin dili, panel onu bilmez. Panelde etiketi get ile bul, label ile yenile.'], i: YER('@0:panelde')},
    's4-sayikutusu': {c: ['ses, sayı kutusunun kimliği. Yazıyı taşıyan etiketinki sesYazi.'].map((x) => [x, x.replace('sesYazi', 'ses yazı')]), i: YER('@0:etiketinki')},
    's4-kime': {c: ['cal sesi kime çalacağını bilemedi. Parantezine p yaz.'], i: YER('@0:parantezine')},
    's4-ps': {c: ['ayarla üç şey ister. Oyuncu, ayarın adı, sayı. Başa p koymayı unutmuşsun.'], i: YER('@0:başa')},
    's4-kopya': {c: ['Kopya hâlâ duruyor. Sayıyı ses adına yazıyor, oyunun geri kalanı ayar ses adına bakıyor. Bu satırı sil, ayarla fonksiyonunu çağır.'], i: YER('@0:satırı')},
    's4-deger': {c: ['getValue tuvalin haberini okur, panelde boş gelir. Yedekte sayı, ctx içindeki veriden alınır.'].map((x) => [x, x.replace('getValue', 'get velyu').replace('ctx', 'ce te iks')]), i: YER('@0:yedekte')},
    's4-kayit': {c: ['Yedekte otuz yazıldı, deftere ulaşmadı. son ses olunca ayarla fonksiyonunu çağır. Oyuncu, ses, paneldeki sayı.'], i: YER('@0:son')},
    's4-sayi': {c: ['Etikete yalnız sayı düştü. sesYazisi fonksiyonu önüne Ses ve yüzdeyi ekliyor. Sayıyı ondan geçir.'].map((x) => [x, x.replace('sesYazisi', 'ses yazısı')]), i: YER('@0:sayıyı')},
    's4-etiket': {c: ['Kayıt doğru, güzel! Etikette hâlâ eski sayı var. Dönen sayıyla sesYazi etiketini yenile.'].map((x) => [x, x.replace('sesYazi', 'ses yazı')]), i: YER('@0:dönen')},
    's4-hamsayi': {c: ['Deftere yüz yazıldı, ekranda dokuz bin duruyor. Etikete gelen sayıyı değil, ayarla fonksiyonunun geri verdiğini yaz.'], i: YER('@0:etikete')},
    's4-artik': {c: ['Mutfak işini yapıyor, güzel! Ama eski kopya da duruyor, defterde ikinci bir kayıt açtı. Kopya satırı sil.'], i: YER('@0:kopya#2')},
    's4-ercal': {c: ['Sayı değişince ses hemen çaldı, daha düğmeye basan yok. cal satırını yalnız dene düğmesinin içine koy.'], i: YER('@0:satırını')},
    's4-dene': {c: ['Yedekte ses kaydediliyor, etiket de geliyor! Sesi dene düğmesi sessiz kaldı. son dene olunca cal çağır.'], i: YER('@0:son')},
    's4-guc': {c: ['Ses çıktı ama gücü tutmadı. cal zaten kayıtlı güçle çalıyor. Kendin çalma, onu çağır.'], i: YER('@0:onu')},
    's4-sinir': {c: ['Adı doğru, sınırı yok. Dokuz bin olduğu gibi deftere girdi. Kendin yazma, işi mutfağa bırak, ayarla çağır.'], i: YER('@0:kendin')},
    's4-ipucu': {c: ['Üç yere dokunacaksın. main sorsun. ses gelince ayarla çağrılsın. dene gelince cal çağrılsın.'], i: [['@0:main', 'isaret', S(B4, 'function main')], ['@0:ses', 'isaret', S(B4, 'if (son === "ses")')]]},
    's4-ipucu2': {c: ['ayarla bir sayı döndürür. sesYazisi onu yazıya çevirir. O yazıyı, get ile bulduğun sesYazi etiketine label ile koy.'].map((x) => [x, x.replace('sesYazisi', 'ses yazısı').replace('sesYazi', 'ses yazı')]), i: [['@0:ayarla', 'fare', S(B4, 'function ayarla')], ['@0:sesYazisi', 'fare', S(B4, 'function sesYazisi')], ['@0:o', 'fare', S(B4, 'if (son === "ses")')]]},
    's4-goster': {gosteri: true, kod: B4, ortam: {...O4, sira: 1}, duzen: 'esit', c: [
      ['Soruyorum. Radyon varsa tuval, yoksa yedek.', null, 0.2], ['Kopyayı söküp mutfağa sesleniyorum. Dönen sayı etikete gidiyor.', null, 0.2], ['Sesi dene gelince cal.', null, 0.2], ['Bu oyuncuda radyo yok, panel geldi. Otuz yazıyorum. Etiket de defter de otuz!', null, 0.3],
    ], i: [['@0', 'degistir', NO(B4, '    tuval(c, p);'), 'tuval(c, p);', IKISI().map((x, i) => (i ? '    ' + x : x)).join('\n')], ['@1', 'degistir', NO(B4, KOPYA[0]) + 7, KOPYA[0], ETIKET], ['@1', 'degistir', NO(B4, KOPYA[0]) + 8, '        ' + KOPYA[1], '    }'], ['@1', 'degistir', NO(B4, KOPYA[0]) + 9, '    }', ''], ['@2', 'yaz', NO(B4, KOPYA[0]) + 9, '\n' + YAPI(DENE4)], CAL_('@3-16'), ['@3:otuz', 'panelyaz', 'ui/ses', '30', 2], DEFT('@3:defter')]},
    // ---- 5. Menü seni hatırlasın ----
    's5-dogru': {c: ['Sıfır da hatırlandı! Müziği otuz beşe alıp kapatıyorum.', ['Yeniden açtım, yerli yerinde. Bu menü artık oyuncuyu tanıyor. Dersin en zor parçası bitti!', null, 0.2]], i: [KUT, ...CEK('@0:otuz', 'muzik', 35), ESC('@0:kapatıyorum'), CAL_('@1-16'), AF('@1:yerinde', 'muzik')]},
    's5-bos': {c: ['Menü hâlâ herkese aynı sayıyla açılıyor. oku ile başla. Defterde kayıt varsa oradaki sayı, yoksa ilk sayı.'], i: YER('@0:oku')},
    's5-ikisey': {c: ['oku iki şey ister, oyuncu ve ayar. İkisini de virgülle yaz.'], i: YER('@0:ikisini')},
    's5-kimlik': {c: ['Burada id diye bir kutu yok. Ayar a kutusunda geldi, kimliğini ondan al.'], i: YER('@0:kimliğini')},
    's5-donmez': {c: ['oku sayıyı buluyor ama geri vermiyor. Satırın başına return koy.'], i: YER('@0:başına')},
    's5-anahtar': {c: ['Bu adla bir kayıt hiç yok. ayarla, ayar, alt çizgi ve kimlikle yazıyor. Sorarken de okurken de aynı adı kullan.'], i: YER('@0:sorarken')},
    's5-cagirma': {c: ['oku hazır, güzel! Ama ona soran yok. İki menüde de ilk sayının yerine oku çağır.'], i: YER('@0:iki')},
    's5-ters': {c: ['İki cevap yer değiştirmiş. Kayıt varsa defterdeki sayı, yoksa ilk sayı.'], i: YER('@0:kayıt')},
    's5-evet': {c: ['has yalnız var ya da yok der, sayıyı vermez. Varsa sayıyı getNumber ile al.'], i: YER('@0:varsa')},
    's5-kaydirici': {c: ['oku doğru çalışıyor! Kaydırıcı hâlâ ilk sayıyla kuruluyor. Son değerine okuduğun sayıyı ver.'], i: YER('@0:son')},
    's5-tuval': {c: ['Yedek hatırlıyor, tuval hatırlamıyor. tuval içinde de sayıyı oku ile al.'], i: YER('@0:tuval#2')},
    's5-yazi': {c: ['Kaydırıcı doğru yerde! Üstündeki yazı hâlâ ilk sayıyı söylüyor. Ona da okuduğun sayıyı ver.'], i: YER('@0:ona')},
    's5-veya': {c: ['Sessizliği seçen oyuncu elli buldu. Sıfırı yok saydın. Çaycıyı hatırla, sayıya bakma, has ile kayıt var mı diye sor.'], i: YER('@0:sayıya')},
    's5-yedek': {c: ['Tuval hatırlıyor, güzel! Yedekteki sayı kutusu hâlâ ilk sayıyla açılıyor. Orada da oku çağır, kutuya ver.'], i: YER('@0:orada')},
    's5-etiket': {c: ['Sayı kutusu doğru! Üstündeki etiket eski sayıda kalmış. Ona da okuduğun sayıyı ver.'], i: YER('@0:ona')},
    's5-renk': {c: ['Sayı doğru, rengi değil. Sıfırken kırmızı açılsın. renk fonksiyonuna da okuduğun sayıyı ver.'], i: YER('@0:renk')},
    's5-hep': {c: ['İlk kez gelen oyuncu sıfırla karşılaştı. Kayıt yoksa defter sıfır verir. has ile sor, yoksa ilk sayıyı ver.'], i: YER('@0:has')},
    's5-ipucu': {c: ['Çay ocağındaki satırı hatırla. has ile sor. Varsa getNumber, yoksa ayarın ilk sayısı. Anahtar, ayar, alt çizgi ve kimlik.'], i: [['@0:has', 'isaret', S(B5, 'return a.ilk;')]]},
    's5-ipucu2': {c: ['İki menüde de aynı satır var, n eşittir ilk sayı. Onu oku çağrısına çevir, içine oyuncuyu ve ayarı ver.'].map((x) => [x, x.replace(' n ', ' ne ')]), i: [['@0:aynı', 'isaret', S(B5, 'var n = a.ilk;'), '@0:çevir'], ['@0:çevir', 'isaret', S(B5, 'var n = a.ilk;', 2)]]},
    's5-goster': {gosteri: true, kod: B5, ortam: {...O5, sira: 1}, duzen: 'esit', c: [
      ['Kayıt var mı diye soruyorum. Varsa oradaki sayı, yoksa ilk sayı.', null, 0.2], ['Tuval ona sorsun.', null, 0.2], ['Yedek de.', null, 0.2], ['Bu oyuncu sesi sıfır yapmıştı. Açıyorum. Sıfır ve kırmızı!', null, 0.3],
    ], i: [['@0', 'degistir', NO(B5, 'return a.ilk;'), 'return a.ilk;', DEF5 + '\n\n    ' + DON5], ['@1', 'degistir', NO(B5, ILK5) + 2, ILK5, OKUR], ['@2', 'degistir', NO(B5, ILK5, 2) + 2, ILK5, OKUR], CAL_('@3:yapmıştı'), AF('@3:sıfır#2', 'ses'), ['@3:kırmızı', 'kutla', 'oyun']]},
    // ---- 6. Kendi oyununda ----
    's6-dogru': {c: ['Menün kendi oyununda, üstelik kimseyi unutmuyor. Bir ayar menüsü bundan fazlası değildir!']},
  },
  dene: {
    1: [['s1-bos', Y1['s1-bos']], ['s1-ipucu', IPU], ...DE(Y1, 's1-null', 's1-sira', 's1-kapat'), ['s1-ipucu2', IPU], ...DE(Y1, 's1-buyuk', 's1-pencere', 's1-tirnak', 's1-ui', 's1-virgul', 's1-main', 's1-bitisik', 's1-sustu', 's1-uc', 's1-hep', 's1-suzgec', 's1-esc', 's1-tur'), ['s1-dogru', C1]],
    2: [['s2-bos', Y2['s2-bos']], ['s2-ipucu', IPU], ...DE(Y2, 's2-bastan', 's2-ust', 's2-kimlik', 's2-kirmizi'), ['s2-ipucu2', IPU], ...DE(Y2, 's2-yazi', 's2-renk', 's2-alt', 's2-yuvarla', 's2-metin', 's2-ham', 's2-ters', 's2-donmez', 's2-renkters', 's2-tirnak', 's2-sonra', 's2-label', 's2-kutu'), ['s2-dogru', C2]],
    3: [['s3-aralik', 0], ['s3-ipucu', IPU], ['s3-yol', 1], ['s3-adim', 3], ['s3-dogru', 2]],
    4: [['s4-bos', Y4['s4-bos']], ['s4-ipucu', IPU], ...DE(Y4, 's4-kopya', 's4-sinir', 's4-ikisi'), ['s4-ipucu2', IPU], ...DE(Y4, 's4-tuvaldili', 's4-main', 's4-ters', 's4-etiket', 's4-dene', 's4-hamsayi', 's4-artik', 's4-ercal', 's4-deger', 's4-ctxtext', 's4-sayi', 's4-kime', 's4-ps', 's4-yalniz', 's4-sayikutusu', 's4-kayit', 's4-guc'), ['s4-dogru', C4]],
    5: [['s5-bos', Y5['s5-bos']], ['s5-ipucu', IPU], ...DE(Y5, 's5-veya', 's5-hep', 's5-kaydirici'), ['s5-ipucu2', IPU], ...DE(Y5, 's5-yedek', 's5-cagirma', 's5-tuval', 's5-yazi', 's5-etiket', 's5-renk', 's5-anahtar', 's5-ters', 's5-donmez', 's5-evet', 's5-ikisey', 's5-kimlik'), ['s5-dogru', C5]],
  },
}));
