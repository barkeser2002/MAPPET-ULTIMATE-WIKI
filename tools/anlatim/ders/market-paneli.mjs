// 104. ders: konu projesi, market. Raf tablodan dolar, seçim defterde durur, tek ciz çizer, kasa denetler, öder, verir, günceller, fiyat tek fonksiyondadır. Benzetme: vitrin ile kasa. Gösterilerin dükkânı: kırtasiye. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\breturn\b/g, 'ritörn'], [/\bnull\b/g, 'nal'], [/\bvisible\b/g, 'vizıbıl'], [/\bslice\b/g, 'slays'], [/\bhandler\b/g, 'hendlır'], [/\bhasOwnProperty\b/g, 'hez on propırti'], [/\btoString\b/g, 'tu string'], [/\bNaN\b/g, 'nan'], [/\bparse\b/g, 'pars'], [/\bstringify\b/g, 'stringifay'], [/\bgiveItem\b/g, 'giv aytım'], [/\bcreateItem\b/g, 'kıriyeyt aytım'], [/\bfloor\b/g, 'flor'], [/\bkeys\b/g, 'kiyz'], [/\blength\b/g, 'lengt'], [/\blabel\b/g, 'leybıl'], [/\bindexOf\b/g, 'indeks of'], [/\badd\b/g, 'ed']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f)), YAPI = (l) => IC(l).join('\n');
const URUN = ['var URUNLER = {', '    ekmek:  { ad: "Ekmek",  tur: "yemek", fiyat: 4,  esya: "minecraft:bread" },', '    elma:   { ad: "Elma",   tur: "yemek", fiyat: 3,  esya: "minecraft:apple" },', '    et:     { ad: "Biftek", tur: "yemek", fiyat: 8,  esya: "minecraft:cooked_beef" },', '    kilic:  { ad: "Kılıç",  tur: "silah", fiyat: 40, esya: "minecraft:iron_sword" },', '    ok:     { ad: "Ok",     tur: "silah", fiyat: 2,  esya: "minecraft:arrow" },', '    kalkan: { ad: "Kalkan", tur: "silah", fiyat: 25, esya: "minecraft:shield" }', '};'];
const CIZGI = ['var cizgi = ui.graphics().id("sec_" + id).rwh(1, 1).visible(false);', 'cizgi.rect(0xff8fce3a).rw(1).h(3);', ''];
const KART = ({arg = 'ui, id', fiyat = 'u.fiyat', renk = '0xffcc33', cizgi = CIZGI, id = '"kart_" + id'} = {}) => F(`kart(${arg})`, 'var u = URUNLER[id];', 'var g = ui.graphics().rwh(1, 1);', '', 'g.rect(0xff3a3b34).rwh(1, 1);', 'g.text(u.ad, 5, 6, 0xffffff);', `g.text(${fiyat} + " altın", 5, 38, ${renk});`, 'g.rect(0x33ffffff).rwh(1, 1).hoverOnly();', '', ...cizgi, 'ui.item(mappet.createItem(u.esya)).rx(1, -24).y(16).wh(20, 20).enabled(false);', `ui.click().id(${id}).rwh(1, 1);`);
const HUCRE = (kart = 'kart(hucre, id);') => ['var hucre = izgara.layout();', '', 'hucre.getCurrent().h(52);', kart], GEZ = 'Object.keys(URUNLER).forEach(function (id)', RAFLA = (l) => [GEZ, '{', ...IC(l), '});'], TURU = 'if (URUNLER[id].tur === tur)', DOLU = (kart) => RAFLA(BL(TURU, ...HUCRE(kart)));
/** Pencereyi kuran ac: rafı dolduran satırlar, üst düğmelere ek, raftan sonrası */
const AC = (raf, {boy = 140, ust = [], alt = [], son = ['p.openUI(ui, true);']} = {}) => F('ac(c, p, tur)', 'var ui = mappet.createUI(c, "handler").background();', 'var kutu = ui.layout();', `kutu.getCurrent().rxy(0.5, 0.5).wh(232, ${boy}).anchor(0.5);`, '', 'var ust = kutu.row(4);', 'ust.getCurrent().rw(1).h(18);', 'ust.button("Yemek").id("tur_yemek");', 'ust.button("Silah").id("tur_silah");', ...ust, '', 'var raf = kutu.column(0);', 'raf.getCurrent().y(24).rw(1).h(56).scroll();', 'var izgara = raf.grid(4);', 'izgara.getCurrent().items(3);', '', ...raf, '', ...alt, ...son);
const MAIN = (...on) => F('main(c)', ...on, 'ac(c, c.getSubject(), "yemek");'), KIM = ['var p = c.getSubject();', 'var ctx = p.getUIContext();', 'var son = String(ctx.getLast());', ''], CIKIS = BL('if (ctx.isClosed())', 'return;');
const SEKME = (ic = 'ac(c, p, son.slice(4));', ...ek) => BL('if (son.indexOf("tur_") === 0)', ic, ...ek), SEKME2 = SEKME(undefined, 'return;');
// 1: vitrin
const K1 = (raf, sekme) => ALT(URUN, KART({cizgi: []}), AC(raf), MAIN(), F('handler(c)', ...KIM, ...CIKIS, '', ...sekme)), B1 = K1(['// Rafı tablodan doldur'], ['// Sekme düğmeleri']), C1 = K1(DOLU(), SEKME());
// 2: seçim
const SECIM = 'kutu.label("").id("secim").y(86).rw(1).h(12);', ADET = 'kutu.trackpad(1).id("adet").limit(1, 64, true).y(102).wh(70, 18);', SIFIR = 'p.getStates().setString("market_urun", "");', AC2 = 'p.openUI(ui, true);';
const U = 'var u = URUNLER[secili];', YAK = RAFLA(['var cizgi = ctx.get("sec_" + id);', '', ...BL('if (cizgi)', 'cizgi.visible(id === secili);')]), YAZI = (birim = 'u.fiyat') => `ctx.get("secim").label(u ? u.ad + " x" + adet + " = " + ${birim} * adet + " altın" : "Bir ürün seç");`;
const CIZ = (govde, {arg = 'p', u = U} = {}) => F(`ciz(${arg})`, 'var ctx = p.getUIContext();', 'var secili = p.getStates().getString("market_urun");', 'var adet = ctx.getData().getInt("adet");', u, '', ...govde, 'ctx.sendToPlayer();');
const SEC = (d = 'p.getStates()') => BL('if (son.indexOf("kart_") === 0)', `${d}.setString("market_urun", son.slice(5));`);
const K2 = (ciz, sec, son = ['ciz(p);']) => ALT(URUN, KART(), AC(DOLU(), {alt: [SECIM, ADET, '', SIFIR], son: [AC2, 'ciz(p);']}), CIZ(ciz), MAIN(), F('handler(c)', ...KIM, ...CIKIS, '', ...SEKME2, '', ...(sec.length ? [...sec, ''] : []), ...son)), B2 = K2(['ctx.get("secim").label("Bir ürün seç");'], []), C2 = K2([...YAK, '', YAZI()], SEC());
// 4: kasa
const DD = ['var u = URUNLER[id];', 'var d = p.getStates();', ''], KASA = (...l) => F('satinAl(p, id, adet)', ...DD, ...l), URUNYOK = 'if (!u) return "Önce bir ürün seç";', YETER = (f = 'u.fiyat') => `if (d.getNumber("altin") < ${f} * adet) return "Altının yetmiyor";`, ODE = (f = 'u.fiyat') => `d.add("altin", -${f} * adet);`, VER = 'p.giveItem(mappet.createItem(u.esya, adet));', SES = (n = 1.2) => `p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, ${n});`, SON = ['', 'return null;'];
const BAKIYE = 'ctx.get("bakiye").label(p.getStates().getNumber("altin") + " altın");', UYARI = 'ctx.get("uyari").label(uyari);', AC4 = (o = {}) => AC(DOLU(o.kart), {boy: o.boy, ust: [...(o.ust ?? []), 'ust.label("").id("bakiye").color(0xffcc33).labelAnchor(1, 0.5);'], alt: [SECIM, ADET, `kutu.button(${o.al ?? '"Al"'}).id("al").xy(76, 102).wh(60, 18);`, 'kutu.label("").id("uyari").y(126).rw(1).h(12);', '', ...(o.alt ?? []), ...(o.tur ? ['p.getStates().setString("market_tur", tur);'] : []), SIFIR], son: [AC2, 'ciz(p, "");']});
const ALINCA = BL('if (son === "al")', 'var hata = satinAl(p, d.getString("market_urun"), ctx.getData().getInt("adet"));', '', 'uyari = hata ? "§c" + hata : "§aAfiyetle kullan";');
const HAN4 = ({sec = SEC('d'), al = ALINCA, kip = [], ek = []} = {}) => F('handler(c)', ...KIM, ...CIKIS, '', 'var d = p.getStates();', 'var uyari = "";', '', ...SEKME2, '', ...kip, ...sec, '', ...al, '', ...ek, 'ciz(p, uyari);');
const CIZ4 = (l = [BAKIYE], u = U, birim) => CIZ([...YAK, '', YAZI(birim), ...l, UYARI], {arg: 'p, uyari', u}), DORT = [URUNYOK, YETER(), '', ODE(), VER, SES(), ...SON];
const K4 = (kasa, ciz) => ALT(URUN, KART(), KASA(...kasa), AC4(), CIZ4(ciz), MAIN(), HAN4()), B4 = K4(['return "Kasa henüz kapalı";'], []), C4 = K4(DORT);
// 5: hile
const KID = '"kart_" + id + "_" + u.fiyat', DEFFIYAT = 'var fiyat = d.getNumber("market_fiyat");', SEC5 = BL('if (son.indexOf("kart_") === 0)', 'var parca = son.split("_");', '', 'd.setString("market_urun", parca[1]);', 'd.setNumber("market_fiyat", Number(parca[2] || 0));');
const SECSIZ = 'if (!id) return "Önce bir ürün seç";', GECERSIZ = (k = '!URUNLER.hasOwnProperty(id) || !(adet >= 1 && adet <= 64)') => `if (${k}) return "Geçersiz istek";`, U5 = 'var u = URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null;', KASA5 = (f, k) => [SECSIZ, GECERSIZ(k), YETER(f), '', ODE(f), VER, SES(), ...SON];
const K5 = (kasa, {id, sec = SEC('d'), u = U5} = {}) => ALT(URUN, KART({id}), KASA(...kasa), AC4(), CIZ4(undefined, u), MAIN(), HAN4({sec})), ESKI5 = [DEFFIYAT, '', URUNYOK, YETER('fiyat'), '', ODE('fiyat'), VER, SES(), ...SON], B5 = K5(ESKI5, {id: KID, sec: SEC5, u: U}), C5 = K5(KASA5());
// 6: yönetici
const ELDE = 'var elde = p.getMainItem();', ESYA = 'var esya = String(elde.getItem().getId());', KAYIT = ['    ad: String(elde.getDisplayName()),', '    tur: p.getStates().getString("market_tur"),', '    fiyat: fiyat,', '    esya: esya', '};'];
const YETKI = 'if (!yetkiliMi(p)) return "Yetkin yok";', BOSEL = 'if (elde.isEmpty()) return "Eline bir eşya al";', FIYAT = (k = '!(fiyat >= 1 && fiyat <= 9999)') => `if (${k}) return "Geçersiz fiyat";`, ESKI = 'var ek = ekler(c);', KOY = ['ek[esya.split(":").pop()] = {', ...KAYIT], DEFTER = 'c.getServer().getStates().setString("market_ek", JSON.stringify(ek));', YUKLE = 'yukle(c);';
const HAZIR6 = [['var YETKILILER = ["oyuncu"];'], F('yetkiliMi(p)', 'return YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;'), F('ekler(c)', 'return JSON.parse(c.getServer().getStates().getString("market_ek") || "{}");'), F('yukle(c)', ESKI, '', 'Object.keys(ek).forEach(function (id) { URUNLER[id] = ek[id]; });')];
const K6 = (...ekle) => ALT(URUN, ...HAZIR6, F('ekle(c, p, fiyat)', ELDE, ...ekle), KART(), KASA(...KASA5()), AC4({boy: 160, tur: 1, alt: [...BL('if (yetkiliMi(p))', 'kutu.trackpad(10).id("yeni_fiyat").limit(1, 9999, true).y(142).wh(70, 18);', 'kutu.button("Elindekini ekle").id("ekle").xy(76, 142).wh(110, 18);'), '']}), CIZ4(undefined, U5), MAIN('yukle(c);'),
  HAN4({ek: [...BL('if (son === "ekle")', 'var sorun = ekle(c, p, ctx.getData().getInt("yeni_fiyat"));', '', ...BL('if (!sorun)', 'ac(c, p, d.getString("market_tur"));', 'p.getUIContext().notify("Ürün rafa eklendi, aşağı kaydır");', 'return;'), '', 'uyari = "§c" + sorun;'), '']}));
const ILK6 = [ESYA, 'var id = esya.split(":").pop();', 'var urun = {', ...KAYIT, ''], SORU6 = ['', YETKI, BOSEL, FIYAT(), ''], B6 = K6(...ILK6, 'return "Ekleme henüz yazılmadı";'), KAYDET = [ESYA, ESKI, '', ...KOY, DEFTER, YUKLE, ...SON], C6 = K6(...SORU6, ...KAYDET);
// 7: tek fiyat, satış
const BIRIM = (...l) => F('birim(p, id)', ...l), FF = 'var fiyat = URUNLER[id].fiyat;', YARI = 'if (satiyor(p)) return Math.floor(fiyat / 2);', INDIR = 'return id === gunUrunu() ? Math.max(1, Math.floor(fiyat * 0.75)) : fiyat;', BIR = 'birim(p, id)', TAM = [FF, '', YARI, '', INDIR];
const SAYI = F('sayisi(p, esya)', 'var kap = p.getInventory();', 'var n = 0;', '', ...BL('for (var i = 0; i < kap.size(); i++)', 'var e = kap.getStack(i);', '', 'if (!e.isEmpty() && e.getItem().getId() === esya) n += e.getCount();'), '', 'return n;'), EKSILT = F('eksilt(p, esya, adet)', 'var kap = p.getInventory();', '', ...BL('for (var i = 0; i < kap.size() && adet > 0; i++)', 'var e = kap.getStack(i);', '', 'if (e.isEmpty() || e.getItem().getId() !== esya) continue;', '', 'var al = Math.min(adet, e.getCount());', '', 'e.setCount(e.getCount() - al);', 'kap.setStack(i, e);', 'adet -= al;'));
const SESYA = 'var esya = URUNLER[id].esya;', YOKKI = (k = 'sayisi(p, esya) < adet') => `if (${k}) return "Üstünde o kadar yok";`, DUS = 'eksilt(p, esya, adet);', KAZAN = (f = BIR) => `p.getStates().add("altin", ${f} * adet);`, SATIS = [SECSIZ, GECERSIZ(), '', SESYA, '', YOKKI(), '', DUS, KAZAN(), SES(0.8), ...SON];
const K7 = (birim, sat, {kasa = BIR, ciz = 'birim(p, secili)'} = {}) => ALT(URUN, F('gunUrunu()', 'var idler = Object.keys(URUNLER);', '', 'return idler[Math.floor(Date.now() / 86400000) % idler.length];'), F('satiyor(p)', 'return p.getStates().getString("market_kip") === "sat";'), BIRIM(...birim), KART({arg: 'ui, id, p', fiyat: BIR, renk: 'id === gunUrunu() && !satiyor(p) ? 0x8fce3a : 0xffcc33'}), KASA(...KASA5(kasa)), SAYI, EKSILT, F('sat(p, id, adet)', ...sat), AC4({kart: 'kart(hucre, id, p);', tur: 1, al: 'satiyor(p) ? "Sat" : "Al"', ust: ['ust.button(satiyor(p) ? "Alışa geç" : "Satışa geç").id("kip");']}), CIZ4(undefined, U5, ciz), MAIN(),
  HAN4({kip: [...BL('if (son === "kip")', 'd.setString("market_kip", satiyor(p) ? "al" : "sat");', 'ac(c, p, d.getString("market_tur"));', 'return;'), ''], al: BL('if (son === "al")', 'var islem = satiyor(p) ? sat : satinAl;', 'var hata = islem(p, d.getString("market_urun"), ctx.getData().getInt("adet"));', '', 'uyari = hata ? "§c" + hata : "§aTamamdır";')}));
const ESKI7 = {kasa: 'u.fiyat', ciz: 'u.fiyat'}, B7 = K7(['return URUNLER[id].fiyat;'], ['return "Satış henüz yazılmadı";'], ESKI7), C7 = K7(TAM, SATIS);
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 4: [B4, C4], 5: [B5, C5], 6: [B6, C6], 7: [B7, C7]};
// ---- Gösterilerin dükkânı: kırtasiye ----
const H = '// ---- Hazır parçalar ----', GIRDI = ['var p = c.getSubject();', 'var ctx = p.getUIContext();', '', 'if (ctx.isClosed()) return;', ''], FORM = (y, ...parca) => F('main(c)', 'var p = c.getSubject();', 'var ui = mappet.createUI(c, "handler").background();', 'var form = ui.column(4);', '', `form.getCurrent().rxy(0.5, ${y}).w(160).anchor(0.5, 0);`, ...parca), KESE = 'form.label("").id("kese").h(12);', NOT = 'form.label("").id("not").h(12);', KAC = 'form.trackpad(1).id("adet").limit(1, 64, true).h(18);', AC_ = ['', 'p.openUI(ui, true);'];
const D1 = ALT(['var MAL = {', '    kitap:  { ad: "Kitap",  tur: "kagit", esya: "book" },', '    harita: { ad: "Harita", tur: "kagit", esya: "map" },', '    saat:   { ad: "Saat",   tur: "alet",  esya: "clock" },', '    makas:  { ad: "Makas",  tur: "alet",  esya: "shears" }', '};'],
  F('ac(c, p, tur)', 'var ui = mappet.createUI(c, "handler");', 'var kutu = ui.layout();', '', 'kutu.getCurrent().rxy(0.5, 0.2).wh(200, 80).anchor(0.5, 0);', 'kutu.button("Kâğıt").id("tur_kagit").wh(98, 18);', 'kutu.button("Alet").id("tur_alet").xy(102, 0).wh(98, 18);', '', 'var raf = kutu.grid(4);', 'raf.getCurrent().y(26).rw(1).items(4);', '', 'p.openUI(ui, true);'),
  F('main(c)', 'ac(c, c.getSubject(), "kagit");'), F('handler(c)', 'var p = c.getSubject();', 'var ctx = p.getUIContext();', 'var son = String(ctx.getLast());', '', 'if (ctx.isClosed()) return;'), [H], F('kart(ui, id)', 'var u = MAL[id];', '', 'ui.graphics().rwh(1, 1).rect(0xff3a3b34).rwh(1, 1);', 'ui.item(mappet.createItem("minecraft:" + u.esya)).rx(0.5, -11).y(3).wh(22, 22).enabled(false);', 'ui.label(u.ad).y(28).rw(1).h(10).labelAnchor(0.5, 0.5);'));
const D1R = BL('for (var id in MAL)', 'var goz = raf.layout();', '', 'goz.getCurrent().h(42);', 'kart(goz, id);');
const D2 = ALT(['var KAPAK = { kirmizi: 0xffe2362f, mavi: 0xff4b7df0, yesil: 0xff58cc5c };'], F('main(c)', 'var p = c.getSubject();', 'var ui = mappet.createUI(c, "handler");', 'var sira = ui.row(8);', '', 'sira.getCurrent().rxy(0.5, 0.25).wh(190, 54).anchor(0.5, 0);', '', ...BL('for (var id in KAPAK)', 'var goz = sira.layout();', '', 'goz.graphics().rwh(1, 1).rect(KAPAK[id]).rwh(1, 1);', 'goz.graphics().id("isik_" + id).rwh(1, 1).visible(false).rect(0xffffffff).rw(1).h(8);', 'goz.click().id("kapak_" + id).rwh(1, 1);'), ...AC_),
  F('handler(c)', ...GIRDI, 'var secilen = String(ctx.getLast()).slice(6);', '', 'ctx.get("isik_" + secilen).visible(true);'));
const D2C = F('ciz(p)', 'var ctx = p.getUIContext();', 'var secili = p.getStates().getString("kapak");', '', ...BL('for (var id in KAPAK)', 'ctx.get("isik_" + id).visible(id === secili);'));
const CIZD = (...l) => F('ciz(p, uyari)', 'var ctx = p.getUIContext();', '', ...l, 'ctx.get("not").label(uyari);', 'ctx.sendToPlayer();'), KESEYE = 'ctx.get("kese").label(p.getStates().getNumber("altin") + " altın");', SESD = 'p.playStaticSound("minecraft:entity.experience_orb.pickup", 1, 1.2);';
const D4 = ALT(['var KITAP = { fiyat: 10, esya: "minecraft:book" };'], F('satinAl(p, adet)', 'var d = p.getStates();', '', 'if (d.getNumber("altin") < KITAP.fiyat) return "Paran yetmiyor";', '', 'd.add("altin", -KITAP.fiyat * adet);', 'p.giveItem(mappet.createItem(KITAP.esya, adet));', SESD, '', 'return null;'), CIZD(), FORM('0.12', 'form.label("Kitap: 10 altın").h(12);', KAC, 'form.button("Al").id("al").h(18);', NOT, KESE, ...AC_, 'ciz(p, "");'),
  F('handler(c)', ...GIRDI, 'var hata = "";', '', 'if (ctx.getLast() === "al") hata = satinAl(p, ctx.getData().getInt("adet"));', '', 'ciz(p, hata ? "§c" + hata : "");'));
const D5 = ALT(['var MAL = {', '    kitap: { ad: "Kitap", fiyat: 10, esya: "minecraft:book" },', '    saat:  { ad: "Saat",  fiyat: 20, esya: "minecraft:clock" }', '};'], F('satinAl(p, id, adet)', 'var m = MAL[id];', 'var d = p.getStates();', '', 'if (!m) return "Böyle mal yok";', 'if (d.getNumber("altin") < m.fiyat * adet) return "Paran yetmiyor";', '', 'd.add("altin", -m.fiyat * adet);', 'p.giveItem(mappet.createItem(m.esya, adet));', '', 'return "";'), CIZD(KESEYE),
  FORM('0.1', KESE, KAC, 'for (var id in MAL) form.button(MAL[id].ad + ": " + MAL[id].fiyat).id("al_" + id).h(18);', NOT, ...AC_, 'ciz(p, "");'), F('handler(c)', ...GIRDI, 'var son = String(ctx.getLast());', 'var hata = "";', '', 'if (son.indexOf("al_") === 0) hata = satinAl(p, son.slice(3), ctx.getData().getInt("adet"));', '', 'ciz(p, "§c" + hata);'));
const D6 = ALT(F('ekle(c, ad)', 'var defter = c.getServer().getStates();', 'var liste = [];', '', 'liste.push(ad);', 'defter.setString("eksik", JSON.stringify(liste));'), FORM('0.15', 'form.label("§lBiten mallar").h(12);', 'form.label("").id("liste").h(12);', 'form.button("Saat").id("Saat").h(18);', 'form.button("Makas").id("Makas").h(18);', ...AC_, 'ciz(c, p);'), F('ciz(c, p)', 'var ctx = p.getUIContext();', 'var yazi = c.getServer().getStates().getString("eksik");', '', 'ctx.get("liste").label(JSON.parse(yazi || "[]").join(", "));', 'ctx.sendToPlayer();'), F('handler(c)', ...GIRDI, 'ekle(c, String(ctx.getLast()));', 'ciz(c, p);'));
const D7 = ALT(['var KITAP = { fiyat: 10, esya: "minecraft:book" };'], F('al(p)', 'p.getStates().add("altin", -KITAP.fiyat);', 'p.giveItem(mappet.createItem(KITAP.esya, 1));', '', 'return "";'), F('sat(p, adet)', 'eksilt(p, adet);', 'p.getStates().add("altin", 5 * adet);', '', 'return "";'), FORM('0.12', 'form.label("Kitap: " + Math.floor(KITAP.fiyat * 0.7) + " altın").h(12);', 'form.button("Bir tane al").id("al").h(18);', 'form.button("Beş tane sat").id("sat").h(18);', KESE, NOT, ...AC_, 'ciz(p, "");'), F('handler(c)', ...GIRDI, 'var son = ctx.getLast();', 'var hata = "";', '', 'if (son === "al") hata = al(p);', 'if (son === "sat") hata = sat(p, 5);', '', 'ciz(p, "§c" + hata);'), [H], CIZD(KESEYE),
  F('sayisi(p)', 'var kap = p.getInventory(), n = 0;', '', ...BL('for (var i = 0; i < kap.size(); i++)', 'if (kap.getStack(i).getItem().getId() === KITAP.esya) n += kap.getStack(i).getCount();'), '', 'return n;'), F('eksilt(p, adet)', 'var kap = p.getInventory();', '', ...BL('for (var i = 0; i < kap.size() && adet > 0; i++)', 'var e = kap.getStack(i), al = Math.min(adet, e.getCount());', '', 'if (e.getItem().getId() !== KITAP.esya) continue;', '', 'e.setCount(e.getCount() - al);', 'kap.setStack(i, e);', 'adet -= al;')));
const DOKUN = ALT(['var MAL = {', '    kitap: { fiyat: 10, esya: "minecraft:book" },', '    saat:  { fiyat: 20, esya: "minecraft:clock" }', '};'], F('handler(c)', 'var p = c.getSubject();', 'var ctx = p.getUIContext();', 'var veri = ctx.getData();', 'var d = p.getStates();', '', 'if (ctx.getLast() !== "al") return;', '', 'var urun = veri.getString("urun");', 'var fiyat = veri.getInt("fiyat");', 'var adet = veri.getInt("adet");', '', 'if (!MAL.hasOwnProperty(urun)) return;', 'if (!(adet >= 1 && adet <= 64)) return;', 'if (d.getNumber("altin") < fiyat * adet) return;', '', 'd.add("altin", -fiyat * adet);', 'p.giveItem(mappet.createItem(MAL[urun].esya, adet));'));
// Defter kutusu parlak kalsın: karartma yerine yalnız pencerenin arkasına koyu zemin
const ZEMIN = (k, boy) => k.flatMap((x) => x.includes('"handler").background();') ? [x.replace('.background()', ''), `    ui.graphics().rxy(0.38, 0.1).wh(172, ${boy}).anchor(0.5, 0).rect(0xe0202020).rwh(1, 1);`] : [x.replace(/form(.*)rxy\(0\.5, /, 'form$1rxy(0.38, ')]);
// ---- Durum aramaları ve yanlışların kısa yazılışı ----
const DEG = (l, ...cift) => l.map((x) => cift.reduce((y, [a, b]) => y.replace(a, () => b), x)), CIK = (l, ...at) => l.filter((x) => !at.includes(x.trim()));
const RAFSIZ = '^Yemek rafında[^\\n]*"hiç kart', SILAH = '^Silah sekmesinde', YAKMAZ = '^Ekmek seçildi[^\\n]*hiçbiri', SECER = 'setString\\([^\\n]*son', YANAR = '\\.visible\\((?!false)', KASASI = '^3 ekmek[^\\n]*çantada 0', CEBE = 'defterde 38[^\\n]*, ', IKIKILIC = '^50 altınla 80', EKSI = '^Adet -10', KIMLIK = '"kart_" \\+ id \\+ "_"', EKYOK = 'yeni kart yok. Uyarı: ', OK20 = '^Ok 2 altın', SATTI = '^20 oktan', GUN = '^(?:Bugünün|Kart )', KESTI = '^(?:Vitrinde|Tanesi|Paranın)', YARISI = 'fiyat *(?:/ *2|\\* *0\\.5)\\b', TUTARI = 'u\\.fiyat \\* adet \\+ ';
// ---- Dünyalar: adımların ortam satırlarıyla aynı; kırtasiyeninkiler kendi ----
const O2 = {defter: {altin: 50}}, O5 = {defter: {altin: 50}, kontrol: ['paket'], paketler: [['Hileli: kılıç 1 altına', {}, 'kart_kilic_1'], ['Hileli: adet -10', {adet: -10}, 'adet'], ['Hileli: "toString" ürünü', {}, 'kart_toString'], ['Al', {al: 2}, 'al']]};
const O6 = {ad: 'Oyuncu', defter: {altin: 50}, esyalar: [['cookie', 5]], oyuncular: ['Ece'], kontrol: ['paket'], paketler: [['Ece, yetkisiz, ürün eklemeyi denesin', {yeni_fiyat: 1, ekle: 2}, 'ekle', 'Ece']]}, O7 = {defter: {altin: 50}, esyalar: [['arrow', 20], ['bread', 3]]};
const KASAD = {defter: {altin: 30}, defterGoster: true, taze: 'kod'}, HILED = {defter: {altin: 30}, taze: 'kod', kontrol: ['paket'], paketler: [['Hileli: eksi 5 kitap', {adet: -5, al_kitap: 1}, 'al_kitap'], ['Hileli: "toString" malı', {adet: 1}, 'al_toString']]};
// ---- Tahta ----
const D3 = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; }, BOS = [...D3('air', -14, 64, -4, 14, 74, 24), ...D3('grass', -8, 63, -4, 9, 63, 16)];
const B = (y, yazi, r, an, son, punto = 140) => ({t: 'buyuk', x: 0, w: 1920, y, yazi, punto, r, an, ...(son ? {son} : {})}), ALTA = (y, l, punto) => l.map(([yazi, r, an], i) => B(y, yazi, r, an, l[i + 1]?.[2], punto)), KUTU = (x, y, boy, ad, r, an, deger) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger}), KART_ = (x, y, w, yazi, r, an, son, punto = 76) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi].flat(), ...(son ? {son} : {})});
const KAGIT = (x, y, w, baslik, isler, an, okuma) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(okuma ? {okuma} : {})}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o}), TOP = (an, x, y, z, n = 14, d = 0.4, ad = 'cloud') => [an, ad, x, y, z, n, d, 0], KISI = (tur, x, z, yon, o) => ({tur, x, z, yon, ...o});
/** Dükkânın içi: arkada raf, önde tezgâh, tezgâhın ucunda kasa sandığı */
const TEZGAH = D3('planks', -3, 64, 5, 4, 64, 5), DUKKAN = [...BOS, ...D3('planks', -5, 63, 1, 6, 63, 9), ...D3('stonebrick', -5, 64, 9, 6, 68, 9), ...D3('planks', -3, 65, 8, 4, 65, 8), ...D3('planks', -3, 64, 8, 4, 64, 8), ...TEZGAH], KASA_ = ['chest', 4, 65, 5], RAFTA = (id, x) => [id, x, 66, 8], ICERI = [[0, 0.5, -0.9, 0, 4, 2]];
/** Vitrindeki üç göz ve üstlerindeki lambalar */
const GOZ = [...BOS, ...D3('planks', -5, 63, 3, 6, 63, 8), ...D3('stonebrick', -5, 64, 8, 6, 69, 8), ...[-3, 0, 3].flatMap((x) => [['planks', x, 64, 6], ['stonebrick', x, 67, 6]]), ['melon_block', -3, 65, 6], ['pumpkin', 0, 65, 6], ['cake', 3, 65, 6]], LAMBA = (...l) => [-3, 0, 3].map((x) => [l.includes(x) ? 'glowstone' : 'stonebrick', x, 67, 6]);
/** Kara tahta ve personel kapısı */
const TAHTA_ = (...ak) => [...D3('coal_block', -2, 65, 7, 3, 67, 7), ...ak.map(([x, y]) => ['wool', x, y, 7, 0])], KAPI = (acik, perde) => [...D3('stonebrick', -5, 64, 7, 6, 68, 7).filter(([, x, y]) => x || y > 65), ['iron_door', 0, 64, 7, acik ? 4 : 0], ['iron_door', 0, 65, 7, acik ? 4 : 0], ...D3(perde ? 'wool' : 'air', 0, 64, 6, 0, 65, 6, perde ? 14 : 0)];
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], GOR = (z) => [z, 'fare', 'gorev'], DEFT = (z) => [z, 'fare', 'defter'], CAL = (z) => [z, 'tikla', 'calistir'], UI = (z, id) => [z, 'panelbas', 'ui/' + id], YZ = (z, id, m, sil = 1) => [z, 'panelyaz', 'ui/' + id, m, sil], UF = (z, id) => [z, 'fare', 'panel:ui/' + id], KAP = (z) => [z, 'panelbas', 'ui-kapat'], PAK = (z, n) => [z, 'panelbas', 'paket/' + n], IPU = [['ipucu']];

export default ders(oku({
  slug: 'market-paneli', no: 104, seviye: 'zor', baslik: 'Konu projesi: market',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kod: C5, ortam: O5, duzen: 'oyun', on: 1.2, art: 0.9, c: [
      'Bu market bugün senin olacak. Ekmeği seçiyorum, üç tane.',
      ['Alıyorum. Kesem ellide idi, otuz sekize indi.', null, 0.2],
      ['Şimdi bir hileci eksi on ekmek istiyor. Kasa yemedi!', null, 0.3],
    ], i: [CAL(2), UI('@0:ekmeği', 'kart_ekmek'), YZ('@0:üç', 'adet', '3'), UI('@1', 'al'), UF('@1:otuz', 'bakiye'), PAK('@2:eksi', 1), PAK('@2:istiyor', 3), UF('@2:kasa', 'uyari'), ['@2:yemedi', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Çizimi, formu ve canlı yazıyı tek tek öğrendin. Bugün hepsi aynı pencerede buluşuyor.',
      'Rafı tablodan dolduracak, seçileni göstereceksin. Arkasına da kandırılamayan bir kasa koyacaksın.',
    ], perde: {gorsel: GIRIS(104, 'Zor', 'Konu projesi: market', [['Rafı tablo doldursun', '@1:rafı'], ['Seçileni göster', '@1:seçileni'], ['Kandırılamayan kasa', '@1:kandırılamayan']])}},
    // ---- 1: vitrin ----
    {ad: 'dukkan', kisim: 'anlat', bolum: 'Vitrini tablo kursun', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Bir dükkânın iki yüzü var. Önde vitrin, müşteri ona bakar. Tezgâhta kasa, para orada sayılır.',
      'Vitrini elle dizmek yorar. Bir liste tut, listeye pasta yaz, rafa pasta çıksın.',
      'Senin vitrinin oyuncunun ekranı, kasan ise sunucun. Vitrinle başlayalım.',
    ], perde: {gorsel: [
      OYUN(300, 40, 780, 660, 'Dükkân', {bak: ICERI, canlilar: [KISI('villager', 2.6, 6.6, 180, {ad: 'Satıcı', salla: ['@0:kasa', '@1:yaz', '@2:kasan']}), KISI('player', -1.6, 3.2, 10, {ad: 'Müşteri', salla: ['@0:müşteri', '@2:vitrinin']})],
        ek: [[0, [...DUKKAN, KASA_, RAFTA('melon_block', -3), RAFTA('pumpkin', -1)]], ['@1:pasta#2', [RAFTA('cake', 1)]]], parcacik: [TOP('@0:vitrin', -1, 66.6, 7.6, 18, 1.2, 'happyVillager'), TOP('@0:kasa', 4.5, 66, 4.8, 14, 0.4, 'happyVillager'), TOP('@1:pasta#2', 1.5, 66.7, 7.8, 18, 0.4), TOP('@2:vitrinin', -1, 66.6, 7.6, 14, 1.2, 'happyVillager'), TOP('@2:kasan', 4.5, 66, 4.8, 14, 0.4, 'happyVillager')]}),
      KAGIT(1130, 90, 480, 'Mal listesi', [['Karpuz', 8], ['Balkabağı', 14], ['Pasta', '@1:pasta']], 8),
      ...ALTA(790, [['Önde vitrin, arkada kasa', 'mavi', 8], ['Listeye yaz, rafa çıksın', 'yesil', '@1'], ['Vitrin: oyuncunun ekranı', 'sari', '@2'], ['Kasa: senin sunucun', 'yesil', '@2:kasan']], 130),
    ]}},
    {ad: 'kirtasiye', gosteri: true, adim: 1, kod: D1, ortam: {}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Benim dükkânım kırtasiye. Tabloda dört mal var, ama raf bomboş.',
      ['Tabloyu geziyorum. Her mal için rafta bir göz açıyor, kartını içine çiziyorum.', null, 0.2],
      ['Dördü de çıktı! Ama burası kâğıt rafı, saatin işi ne?', null, 0.2],
      ['Türü bu raf değilse, geçiyorum.', null, 0.2],
      ['Sekmeden gelen kimlik, tur alt çizgiyle başlıyor. Baştan dört harf kesince geriye tür kalıyor. O rafı açıyorum.', null, 0.2],
      ['Alete basıyorum. Saat ve makas geldi!', null, 0.4],
    ], i: [CAL('@0'), ['@0:dört', 'fare', '2:kitap'], ['@1', 'fare', '18:raf'], ['@1:her', 'ekle', 18, '\n' + YAPI(D1R)], CAL('@2'), UF('@2:kâğıt', 'tur_kagit'), ['@3', 'ekle', 21, '        if (MAL[id].tur !== tur) continue;\n'], ['@4:başlıyor', 'ekle', 44, '\n    if (son.indexOf("tur_") === 0) ac(c, p, son.slice(4));'], ['@4:kesince', 'fare', '46:slice(4)'], CAL('@5'), UI('@5:basıyorum', 'tur_alet')]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Tablo da kart çizimi de hazır. Türü tutan her ürüne ızgarada kendi hücresini aç, yüksekliği elli iki olsun, kartı içine çiz.',
      'Aşağıda da iki sekmeyi çalıştır.',
    ], i: [['@0:tablo', 'fare', '1:var URUNLER'], ['@0:kart', 'fare', '10:function kart'], ['@0:ızgarada', 'fare', '40:// Rafı tablodan doldur'], ['@1:sekmeyi', 'fare', '61:// Sekme düğmeleri'], ['@1:çalıştır+16', 'isaret', '40:// Rafı tablodan doldur']]},
    // ---- 2: seçim ----
    {ad: 'cirak', bolum: 'Düğme yazar, ciz çizer', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Vitrinde bir çırak var. Biri, karpuzu aydınlat diyor. Öteki, pastayı aydınlat diyor.',
      'İkisi de yandı! Söndürmeyi kimse söylemedi. Hangisi seçili, belli değil.',
      'Araya bir defter koy. Seçilen orada tek satır dursun. Çırak yalnız deftere baksın, vitrini baştan düzenlesin.',
    ], perde: {gorsel: [
      OYUN(300, 40, 780, 660, 'Vitrin', {bak: [[0, 0.5, -1.6, 0, 1, 2.6]], canlilar: [KISI('villager', 1.9, 5, 180, {ad: 'Çırak', salla: ['@0:aydınlat', '@0:aydınlat#2', '@2:baksın', '@2:düzenlesin']}), KISI('player', -2.2, 3, 20, {ad: 'Can', salla: ['@0:karpuzu']}), KISI('player', 3.6, 3, -20, {ad: 'Ece', salla: ['@0:pastayı']})],
        ek: [[0, GOZ], ['@0:aydınlat', LAMBA(-3)], ['@0:aydınlat#2', LAMBA(-3, 3)], ['@2', LAMBA()], ['@2:tek', LAMBA(-3)], ['@2:baştan', LAMBA(3)]], parcacik: [TOP('@0:aydınlat', -2.5, 67, 5.6, 12, 0.4, 'happyVillager'), TOP('@0:aydınlat#2', 3.5, 67, 5.6, 12, 0.4, 'happyVillager'), TOP('@1:hangisi', 1.9, 66.4, 4.8, 8, 0.3, 'angryVillager'), TOP('@2:baştan', 3.5, 67, 5.6, 14, 0.4, 'happyVillager')]}),
      KUTU(1170, 150, 380, 'defter', 'mavi', '@2:defter', [['@2:tek', 'karpuz'], ['@2:yalnız', 'pasta']]),
      ...ALTA(790, [['Karpuzu yak! Pastayı yak!', 'mavi', 8], ['İki ışık birden yandı', 'pembe', '@1'], ['Seçilen, defterde tek satır', 'sari', '@2'], ['Çırak deftere bakıp dizer', 'yesil', '@2:çırak']], 125),
    ]}},
    {ad: 'kapak', gosteri: true, adim: 2, kod: D2, ortam: {}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Defterime bir kapak seçiyorum. Maviye bastım, ışığı yandı. Yok, yeşil olsun.',
      ['İki ışık birden! Çünkü düğme yalnız yakmayı biliyor.', null, 0.2],
      ['Artık düğme yalnız deftere yazsın, sonra çizen fonksiyonu çağırsın.', null, 0.2],
      ['O da her ışığa tek tek soruyor. Seçilen sen misin? Evetse yan, hayırsa sön.', null, 0.2],
      ['Mavi. Yeşil. Hep tek ışık!', null, 0.4],
    ], i: [CAL('@0'), UI('@0:maviye', 'kapak_mavi'), UI('@0:yeşil', 'kapak_yesil'), ['@1:düğme', 'fare', '32:visible(true)'], ['@2:deftere', 'degistir', 32, 'ctx.get("isik_" + secilen).visible(true);', 'p.getStates().setString("kapak", secilen);'], ['@2:çizen', 'ekle', 32, '    ciz(p);'], ['@3', 'ekle', 34, '\n' + D2C.join('\n')], ['@3:seçilen', 'fare', '43:id === secili'], CAL('@4'), UI('@4:mavi', 'kapak_mavi'), UI('@4:yeşil', 'kapak_yesil')]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Karta basılınca ürünün kimliğini deftere yaz.',
      'Çizen fonksiyon her çizgiye sorsun. Ama öteki rafın çizgileri ekranda yok. Sormadan önce, var mı diye bak.',
      'Yazıda da ad, adet ve tutar dursun. Seçim yoksa, bir ürün seç.',
    ], i: [['@0:karta', 'fare', '95:ciz(p);'], ['@1:çizen', 'fare', '67:var u'], ['@2:ad', 'fare', '69:ctx.get("secim")'], ['@2:ürün+18', 'isaret', '95:ciz(p);']]},
    // ---- 3: iki hızlı tık ----
    {ad: 'soru', bolum: 'Küçük bir soru', soru: 3, duzen: 'soru', c: ['Kasaya geçmeden bir soru. Kesende elli altın var, kılıç kırk. Al düğmesine bir saniyede iki kez bastın. Ne olur?']},
    // ---- 4: kasa ----
    {ad: 'kasa', bolum: 'Denetle, öde, ver, güncelle', gosteri: true, adim: 4, kod: ZEMIN(D4, 100), ortam: KASAD, duzen: 'esit', on: 0.5, art: 1, c: [
      'Kitap on altın, kesemde otuz var. Beş tane istiyorum.',
      ['Verdi! Altınım eksi yirmi. Kasa beş kitap verirken, bir kitabın parasına bakmış.', null, 0.2],
      ['Fiyatı adetle çarpıyorum. Yine beş tane. Bu kez yetmiyor dedi, hiçbir şeye dokunmadı.', null, 0.2],
      ['Peki kaç altınım var? Pencere söylemiyor. Bunu da her seferinde çizen fonksiyon yazsın.', null, 0.2],
      ['İşte otuz. Bir tane alıyorum, yirmi kaldı!', null, 0.4],
    ], i: [CAL('@0'), YZ('@0:beş', 'adet', '5'), UI('@0:istiyorum', 'al'), DEFT('@1:altınım'), ['@1:bir', 'fare', '7:KITAP.fiyat'], ['@2', 'degistir', 7, 'KITAP.fiyat)', 'KITAP.fiyat * adet)'], CAL('@2:yine'), YZ('@2:beş', 'adet', '5'), UI('@2:tane', 'al'), UF('@2:yetmiyor', 'not'), ['@3:bunu', 'ekle', 20, '    ' + KESEYE], CAL('@4'), UF('@4:otuz', 'kese'), UI('@4:alıyorum', 'al'), UF('@4:yirmi', 'kese')]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Dört iş, bu sırayla. Denetle, öde, ver, güncelle.',
      'Bir sorun varsa nedenini dön ve dur, yoksa null. Fiyatı ekrandan değil, tablodan oku.',
      'Eşyayı verince ses de çalsın, adı burada. Bakiyeyi de çizen fonksiyon yazsın.',
    ], i: [['@0:denetle', 'fare', '32:return "Kasa'], ['@1:fiyatı', 'fare', '29:URUNLER[id]'], ['@2', 'etiket', '29:var u', 'minecraft:entity.experience_orb.pickup', 'sari', '@2:bakiyeyi'], ['@2:bakiyeyi', 'fare', '91:ctx.get("uyari")'], ['@2:yazsın+14', 'isaret', '32:return "Kasa']]},
    // ---- 5: hile ----
    {ad: 'etiket', bolum: 'Hileci dükkânda', gosteri: true, adim: 5, kod: B5, ortam: O5, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Hileci kılıcın etiketini söktü. Kırk yazıyordu, bir yazdı, kasaya getirdi.',
      'Etikete bakan kasiyer, kılıcı bir altına verir!',
      'Kendi defterine bakan kasiyer ise güler. Kılıç kırk altın.',
      'Pencereden gelen her şey, müşterinin elindeki o etikettir. Ondan yalnız isteği al. Ne istiyor, kaç tane?',
    ], perde: {gorsel: [
      OYUN(300, 40, 780, 660, 'Dükkân', {bak: ICERI, canlilar: [KISI('villager', 0.9, 6.6, 180, {ad: 'Kasiyer', salla: ['@1:verir', '@2:güler', '@3:ondan']}), KISI('skeleton', -2.6, 2.6, 0, {ad: 'Hileci', el: 'iron_sword', yol: [[0, -3.4, 2.4], ['@0:kasaya', -3.4, 2.4], ['@0:kasaya+36', 0.4, 3.9], ['@2:kılıç', 0.4, 3.9], ['@2:kılıç+30', -2.6, 3]], salla: ['@0:söktü', '@0:bir', '@1']})],
        ek: [[0, [...DUKKAN, KASA_, RAFTA('melon_block', -3), RAFTA('pumpkin', -1), RAFTA('cake', 1)]]], parcacik: [TOP('@0:bir', -3.4, 65.6, 2.2, 14, 0.4), TOP('@1:verir', 0.9, 66.2, 6.2, 14, 0.4, 'angryVillager'), TOP('@2:güler', 0.9, 66.2, 6.2, 18, 0.4, 'happyVillager')]}),
      KUTU(1150, 60, 290, 'etiket', 'pembe', 8, [[12, '40'], ['@0:bir', '1']]), KUTU(1150, 390, 290, 'defter', 'yesil', '@2', [['@2+6', '40']]),
      ...ALTA(790, [['Kırk altınlık kılıç', 'mavi', 8], ['Etiketi kendi yazdı!', 'pembe', '@0:bir'], ['Kılıç bir altına gitti', 'pembe', '@1'], ['Fiyat, kendi defterinden', 'yesil', '@2'], ['Yalnız istek al: ne, kaç?', 'sari', '@3']], 130),
    ]}},
    {ad: 'hile', gosteri: true, adim: 5, kod: D5, ortam: HILED, duzen: 'esit', on: 0.5, art: 1, c: [
      'Şimdi hileci benim. Kutuya eksi yazılmıyor, ama mektup yollarım. Eksi beş kitap!',
      ['Otuz altınım seksen oldu! Eksi elliyi düşmek, elli eklemektir.', null, 0.3],
      ['Adet bir ile altmış dört arasında değilse, geçersiz diyorum.', null, 0.2],
      ['Bir hile daha. toString adlı bir mal istiyorum, tabloda yok. Altınım bozuldu! NaN, sayı değil demek.', null, 0.2],
      ['Her nesnenin doğuştan gizli bir toString’i vardır. hasOwnProperty şunu sorar. Bunu tabloya ben mi yazdım?', null, 0.3],
      ['İki mektup da yola çıktı. İkisi de kapıda kaldı!', null, 0.4],
    ], i: [CAL('@0'), UF('@0:kutuya', 'adet'), PAK('@0:eksi#2', 0), UF('@1', 'kese'), ['@1:eksi', 'fare', '14:-m.fiyat'], ['@2', 'ekle', 11, '    if (!(adet >= 1 && adet <= 64)) return "Geçersiz istek";'], CAL('@3'), PAK('@3:istiyorum', 1), UF('@3:altınım', 'kese'), ['@4:gizli', 'fare', '8:MAL[id]'], ['@4:sorar', 'degistir', 11, '!m', '!MAL.hasOwnProperty(id)'], CAL('@5'), PAK('@5:mektup', 0), PAK('@5:ikisi', 1), UF('@5:kapıda', 'not')]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Çalıştır, alttaki hileli düğmelerden birine bas, ardından Al de. Kesene bak!',
      'Sonra kapıları kapat. Kart kimliğinden fiyatı at, kasa fiyatı tablodan okusun. Ürün ile adet denetlensin, çizen fonksiyon da olmayan ürünü seçim saymasın.',
    ], i: [['@0:çalıştır', 'fare', 'calistir'], ['@0:hileli', 'fare', 'panel:paket/0'], ['@0:al', 'fare', 'panel:paket/3'], ['@1:kart', 'fare', '24:u.fiyat'], ['@1:kasa', 'fare', '32:market_fiyat'], ['@1:çizen', 'fare', '87:URUNLER[secili]'], ['@1:saymasın+14', 'isaret', '24:u.fiyat']]},
    {ad: 'dokun', gosteri: true, adim: 5, kod: DOKUN, ortam: {defter: {altin: 30}}, duzen: 'kod', c: ['Küçük bir soru. Bu kasa pencereden üç şey okuyor. İkisi müşterinin isteği, biri ise müşteriye hiç sorulmamalı. Hangi satır? Üstüne dokun.'], i: [['@0:üç', 'fare', '10:var veri']],
      dokun: {dogru: ['16:var fiyat = veri.getInt("fiyat");'], yakin: ['15:var urun = veri.getString("urun");', '17:var adet = veri.getInt("adet");'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    // ---- 6: yönetici ----
    {ad: 'tahta', bolum: 'Yönetici ürün eklesin', gosteri: true, adim: 6, kod: B6, ortam: O6, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Dükkâna yeni mal geldi, adını kapıdaki kara tahtaya yazdın. Gece yağmur yağdı, tahta bomboş.',
      'Koddaki değişken de o tahtadır, sunucu kapanınca silinir. Kalacak olanı deftere yaz.',
      'Bir de personel kapısı var. Önüne perde asmak yetmez, yerini bilen girer. İçeride kimlik soracaksın.',
    ], perde: {gorsel: [
      OYUN(300, 40, 780, 660, 'Dükkânın önü', {bak: [[0, 0.5, -0.6, 0, 1, 2.2]], canlilar: [KISI('player', 2.4, 4.6, 20, {ad: 'Sen', bit: '@2', salla: ['@0:yazdın', '@1:yaz']}), KISI('skeleton', -3, 3, 0, {ad: 'Hileci', bas: '@2', yol: [['@2', -3.6, 3], ['@2:yetmez', -3, 3.4], ['@2:bilen+10', 0.5, 5], ['@2:girer+16', 0.5, 6]]}), KISI('villager', 2.6, 5, 150, {ad: 'Bekçi', bas: '@2:içeride', salla: ['@2:kimlik', '@2:soracaksın']})],
        ek: [[0, [...BOS, ...D3('planks', -5, 64, 7, 6, 68, 7), ...TAHTA_()]], ['@0:yazdın', TAHTA_([-1, 66], [0, 66], [2, 66])], ['@0:bomboş', TAHTA_()], ['@2', KAPI(0, 1)], ['@2:girer', KAPI(1, 0)], ['@2:içeride', KAPI(0, 0)]],
        parcacik: [TOP('@0:yağmur', 0.5, 67.6, 6.6, 60, 1.6, 'splash'), TOP('@0:yağdı', 0.5, 67, 6.6, 60, 1.6, 'splash'), TOP('@2:girer', 0.5, 65.4, 6, 14, 0.4), TOP('@2:kimlik', 2.6, 66.4, 4.8, 8, 0.3, 'angryVillager')]}),
      KUTU(1150, 60, 290, 'değişken', 'pembe', '@1', [['@1+6', 'pasta'], ['@1:silinir', 'boş']]), KUTU(1150, 390, 290, 'defter', 'yesil', '@1:kalacak', [['@1:deftere', 'pasta']]),
      ...ALTA(790, [['Yeni mal: pasta', 'mavi', 8], ['Tahta silindi!', 'pembe', '@0:bomboş'], ['Değişken de silinir', 'pembe', '@1'], ['Kalacak olan deftere', 'yesil', '@1:kalacak'], ['Perde, kilit değildir', 'sari', '@2'], ['İçeride kimlik sor', 'yesil', '@2:içeride']], 130),
    ]}},
    {ad: 'eksik', gosteri: true, adim: 6, kod: ZEMIN(D6, 88), ortam: {defterGoster: true, taze: 'kod'}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Kırtasiyede biten malları yazıyorum. Saat bitmiş. Makas da bitmiş.',
      ['Makası yazınca saat kayboldu! Çünkü her seferinde bomboş bir liste açıyorum.', null, 0.2],
      ['İlk iş, defterdeki eski listeyi almak. Defterde yazı durur, parse onu yeniden listeye çevirir.', null, 0.2],
      ['Saat. Makas. İkisi de duruyor!', null, 0.4],
    ], i: [CAL('@0'), UI('@0:saat', 'Saat'), UI('@0:makas', 'Makas'), UF('@1:saat', 'liste'), ['@1:bomboş', 'fare', '4:[]'], ['@2:defterdeki', 'degistir', 4, '[]', 'JSON.parse(defter.getString("eksik") || "[]")'], CAL('@3'), UI('@3:saat', 'Saat'), UI('@3:makas', 'Makas'), DEFT('@3:ikisi')]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Yönetici eline bir eşya alacak, fiyatını yazacak, ürün rafa çıkacak.',
      'Üç şeyi sırayla sor. Yetkisi var mı, eli dolu mu, fiyat uygun mu?',
      'Sonra eski ekleri oku, yenisini üstüne koy, deftere yaz. Tabloyu tazele ve null dön.',
    ], i: [['@0:yönetici', 'fare', 'oyun'], ['@1:üç', 'fare', '31:var elde'], ['@1:yetkisi', 'fare', '12:yetkiliMi'], ['@2:eski', 'fare', '17:ekler'], ['@2:deftere', 'fare', '41:return "Ekleme'], ['@2:tazele', 'fare', '22:yukle'], ['@2:dön+14', 'isaret', '31:var elde']]},
    // ---- 7: tek fiyat, satış ----
    {ad: 'saatler', bolum: 'Fiyatı tek yer söylesin', gosteri: true, adim: 7, kod: B7, ortam: O7, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Evde üç saat var, üçü de başka vakti gösteriyor. Hangisine inanacaksın?',
      'Fiyatı da kartta, tutarda ve kasada ayrı ayrı hesaplarsan, bir gün biri geride kalır. Hepsi tek yere sorsun!',
    ], perde: {gorsel: [
      KART_(200, 330, 460, ['Salon', '14:00'], 'mavi', 4, '@1-6', 110), KART_(730, 330, 460, ['Hol', '14:20'], 'sari', 4, '@1-6', 110), KART_(1260, 330, 460, ['Oda', '13:45'], 'pembe', 4, '@1-6', 110),
      KUTU(210, 190, 400, 'kart', 'mavi', '@1', [['@1:kartta', '30']]), KUTU(760, 190, 400, 'tutar', 'sari', '@1', [['@1:tutarda', '40'], ['@1:hepsi', '30']]), KUTU(1310, 190, 400, 'kasa', 'pembe', '@1', [['@1:kasada', '40'], ['@1:hepsi+8', '30']]),
      ...ALTA(790, [['Hangisi doğru?', 'pembe', '@0:hangisine'], ['Üç yerde üç hesap', 'pembe', '@1'], ['Tek yer: birim', 'yesil', '@1:hepsi']], 150),
    ]}},
    {ad: 'indirim', gosteri: true, adim: 7, kod: D7, ortam: {defter: {altin: 30}, taze: 'kod'}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Kitabı bugün yediye indirdim, etikette de yedi yazıyor. Alıyorum.',
      ['Kasa on kesti! Etiketi değiştirdim, kasayı unuttum.', null, 0.2],
      ['Hesabı tek fonksiyona koyuyorum. Kasa da etiket de artık ona soruyor.', null, 0.2],
      ['Yedi yazdı, yedi kesti.', null, 0.2],
      ['Şimdi satış. Üstümde tek kitap var, beş tane satıyorum. Parası geldi!', null, 0.3],
      ['Alırken kesene bakarsın, satarken çantana. O kadar yoksa, söyle ve dur.', null, 0.2],
      ['Bir daha deniyorum. Satamadım!', null, 0.4],
    ], i: [CAL('@0'), UI('@0:alıyorum', 'al'), UF('@1', 'kese'), ['@1:kasayı', 'fare', '5:KITAP.fiyat'], ['@2', 'ekle', 1, '\n' + F('birim()', 'return Math.floor(KITAP.fiyat * 0.7);').join('\n')], ['@2:kasa', 'degistir', 10, 'KITAP.fiyat', 'birim()'], ['@2:etiket', 'degistir', 31, 'Math.floor(KITAP.fiyat * 0.7)', 'birim()'], CAL('@3'), UI('@3:yedi#2', 'al'), UF('@3:kesti', 'kese'), UI('@4:satıyorum', 'sat'), UF('@4:parası', 'kese'), ['@5:satarken', 'ekle', 17, '    if (sayisi(p) < adet) return "O kadar yok";\n'], CAL('@6'), UI('@6:deniyorum', 'sat'), UF('@6:satamadım', 'not')]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. birim tek fiyatı söylesin. Satarken yarısı, günün ürününü alırken dörtte üçü ama en az bir altın. İkisini de aşağı yuvarla.',
      'Çizen fonksiyon ile kasa da fiyatı ona sorsun.',
      'Sonra satışı yaz. Satın almanın aynısı, ama tersten.',
    ], i: [['@0:birim', 'fare', '24:return URUNLER'], ['@1:çizen', 'fare', '155:u.fiyat * adet'], ['@1:kasa', 'fare', '51:u.fiyat'], ['@2:satışı', 'fare', '95:return "Satış'], ['@2:tersten+14', 'isaret', '24:return URUNLER']]},
    // ---- Kendi oyununda ----
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi sunucuna geç. Marketi kur, yönetici listesine kendi adını küçük harflerle yaz.',
      'Sonra ona bir müşteri, bir de hileci gözüyle bak. Yaptıkça işaretle.',
    ], i: [['@0:yönetici', 'fare', 'madde-0'], ['@1:müşteri', 'fare', 'madde-1'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kod: C7, ortam: O7, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Rafı tablo doldurur. Düğme deftere yazar, ekranı tek fonksiyon çizer.',
      'Kasa denetler, öder, verir, günceller. Pencereden yalnız istek gelir. Aynı hesap iki yerdeyse, fonksiyona al.',
    ], perde: {gorsel: OZET([['Rafı tablo doldurur', '@0:rafı'], ['Düğme yazar, ciz çizer', '@0:düğme'], ['Denetle, öde, ver, güncelle', '@1:kasa'], ['Pencereden yalnız istek gelir', '@1:pencereden'], ['Aynı hesap, tek fonksiyon', '@1:aynı']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Artık hilecinin bile dürüst alışveriş yaptığı bir marketin var. Eline sağlık! Sırada, her şeyi kendi elinle çizdiğin bir tuval bekliyor.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {hata: null, kod: 'URUNLER\\.id\\b', ad: 's1-nokta', yer: '~URUNLER.id'}, {hata: null, neden: 'graphics is not a function', ad: 's1-nereye', yer: '~ kart(id'}, {hata: null, neden: 'forEach is not a function', ad: 's1-gezilmez', yer: '~URUNLER.forEach'}, {neden: 'satırda hata', ad: 'icerde'}, {kod: '\\.tur = (?:tur|")', ad: 's1-atama', yer: '~.tur = '}, {kod: 'URUNLER\\.length', ad: 's1-uzunluk', yer: '~URUNLER.length'},
        {neden: RAFSIZ, yok: 'Object\\.keys|for *\\(|forEach', kod: 'son\\.slice|=== *"tur_', ad: 's1-rafbos', yer: '~// Raf', iyi: true}, {neden: RAFSIZ, yok: 'Object\\.keys|for *\\(|forEach', ad: 's1-bos', yer: '~// Raf'}, {neden: RAFSIZ, kod: '=== *"tur"', ad: 's1-tirnak', yer: '~"tur"'}, {neden: RAFSIZ, yok: ' kart\\((?!ui, id\\))', ad: 's1-kartsiz', yer: '~izgara.layout()', iyi: true}, {neden: '^Yemek rafında[^\\n]*"ekmek, elma, et, k', ad: 's1-hepsi', yer: '~forEach', iyi: true}, {neden: '^Yemek rafında[^\\n]*"kalkan', ad: 's1-ters', yer: '~.tur !='},
        {neden: SILAH, kod: 'ac\\(c, p, son\\)', ad: 's1-tamkimlik', yer: '~ac(c, p, son)'}, {neden: SILAH + '[^\\n]*"hiç kart', ad: 's1-kesim', yer: '~slice('}, {neden: SILAH, kod: '=== *"(?:yemek|silah)"\\)', ad: 's1-sabit', yer: '~.tur === "'}, {neden: SILAH, yok: 'son(?:\\.\\w| *===?|\\))', ad: 's1-sekme', yer: '~// Sekme', iyi: true}, {neden: SILAH, kod: 'indexOf\\("tur_"\\) *\\)', ad: 's1-sifir', yer: '~indexOf("tur_")'}, {neden: SILAH, ad: 's1-duymadi', yer: '~"tur_"'},
        {neden: '^Yemek sekmesine', ad: 's1-donus', yer: '~tur_silah")', iyi: true}, {neden: '^Tabloya kurabiye', ad: 's1-elle', yer: '~["ekmek"'}, {neden: 'ayrı gözlere', ad: 's1-dagildi', yer: '~forEach'}, {neden: 'görünen yere', ad: 's1-boysuz', yer: '~izgara.layout()', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {hata: null, neden: 'function "visible"', ad: 's2-null', yer: '~.visible(id'}, {hata: null, neden: 'read property "(?:ad|fiyat)"', ad: 's2-secimsiz', yer: '~u.ad'}, {neden: 'satırda hata', ad: 'icerde'},
        {neden: YAKMAZ, yok: SECER + '|' + YANAR, ad: 's2-bos', yer: '~ciz(p);'}, {neden: YAKMAZ, yok: SECER, ad: 's2-yazmadi', yer: '~son.slice(4)', iyi: true}, {neden: YAKMAZ, kod: 'setString\\([^\\n]*, *son\\)', ad: 's2-kesmedi', yer: '~", son)'}, {neden: YAKMAZ, kod: 'setString\\((?!"market_urun")[^\\n]*son', ad: 's2-satir', yer: '~", son'}, {neden: YAKMAZ, kod: 'setString\\([^\\n]*slice\\((?!5\\))', ad: 's2-kesim', yer: '~", son.slice('}, {neden: YAKMAZ, yok: YANAR, ad: 's2-cizgisiz', yer: '~ctx.get("secim")', iyi: true}, {neden: YAKMAZ, kod: '"sec_ *id', ad: 's2-tirnak', yer: '~"sec_id'},
        {neden: '^Ekmek seçildi', ad: 's2-ters', yer: '~.visible(id'}, {neden: '^Sonra Biftek', ad: 's2-iki', yer: '~.visible(true', iyi: true}, {neden: 'x1 = 4 altın" yazmalıydı, "Bir ürün', ad: 's2-yazisiz', yer: '~ctx.get("secim")', iyi: true}, {neden: '^Adet 3[^\\n]*"Ekmek x3 = 4 ', ad: 's2-carpma', yer: '~u.fiyat +'}, {neden: '^Adet 3[^\\n]*"Ekmek x1 = 4 ', ad: 's2-adet', yer: '~ciz(p);'}, {neden: '^(?:Ekmek|Açılışta|Adet|Silah|Kılıç)', ad: 's2-metin', yer: '~ctx.get("secim")'},
      ],
    },
    3: {soru: ['s3-eksi', 's3-dogru', 's3-iptal', 's3-kapat'], ipucu: ['s3-ipucu']},
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {hata: null, neden: 'read property "(?:fiyat|esya)"', ad: 's4-urunsuz', yer: '~u.fiyat * adet) return'}, {hata: null, neden: '"altin" is not defined', ad: 's4-kese', yer: '~(altin'}, {hata: null, neden: 'method giveItem', ad: 's4-esya', yer: '~giveItem('}, {neden: 'satırda hata', ad: 'icerde'},
        {neden: KASASI, kod: 'getNumber\\("altin"\\) *>', ad: 's4-ters', yer: '~getNumber("altin") >'}, {neden: KASASI, yok: 'giveItem|d\\.add|d\\.setN', kod: 'get\\("bakiye"\\)', ad: 's4-kasasiz', yer: '~Kasa henüz', iyi: true}, {neden: KASASI, yok: 'giveItem|d\\.add|d\\.setN', ad: 's4-bos', yer: '~return "'}, {neden: KASASI, ad: 's4-vermedi', yer: '~"altin", -', iyi: true}, {neden: '^3 ekmek[^\\n]*çantada 1', ad: 's4-tane', yer: '~createItem(u.esya)'},
        {neden: CEBE + '50 var', ad: 's4-odemedi', yer: '~giveItem', iyi: true}, {neden: CEBE + '62 var', ad: 's4-arti', yer: '~"altin", '}, {neden: CEBE + '46 var', ad: 's4-tekode', yer: '~"altin", -'}, {neden: CEBE + '12 var', ad: 's4-ustune', yer: '~setNumber('}, {neden: '^Satın alınca ses', kod: 'return null;\\s*p\\.play', ad: 's4-gecses', yer: '~playS'}, {neden: '^Satın alınca ses', ad: 's4-sessiz', yer: '~giveItem', iyi: true},
        {neden: '^Açılışta sağ üstte[^\\n]*, "" var', ad: 's4-bakiye', yer: '~ctx.get("uyari")', iyi: true}, {neden: '^Açılışta sağ üstte', ad: 's4-bakiyemetin', yer: '~get("bakiye")'}, {neden: '^Biftek alındı', ad: 's4-donuk', yer: '~get("bakiye")'},
        {neden: IKIKILIC, yok: 'getNumber\\("altin"\\)[^\\n]*(?:<|>|-)', ad: 's4-denetimsiz', yer: '~"altin", -', iyi: true}, {neden: IKIKILIC, kod: 'giveItem[\\s\\S]*return "Alt', ad: 's4-once', yer: '~giveItem'}, {neden: IKIKILIC, kod: '< *u\\.fiyat *\\)', ad: 's4-tekfiyat', yer: '~< u.fiyat)'}, {neden: IKIKILIC, ad: 's4-durmadi', yer: '~getNumber("altin") <'},
        {neden: '^Pencerede "Alt[^\\n]*Afiyetle', ad: 's4-nedensiz', yer: '~getNumber("altin") <'}, {neden: '^(?:Pencerede "Alt|Hiç ürün)', ad: 's4-metin', yer: '~return "'}, {neden: '^12 altınla', ad: 's4-tam', yer: '~getNumber("altin") <='},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {kod: 'if \\( *URUNLER\\.hasOwn[^\\n]*Geçersiz', ad: 's5-ters', yer: '~if (URUNLER.has'}, {neden: 'satırda hata|' + EKSI, kod: 'hasOwnProperty\\(id\\) *&& *!', ad: 's5-ve', yer: '~&& !'}, {neden: 'satırda hata', ad: 'icerde'}, {neden: '^Hileli istemci[^\\n]* 1 alt', kod: '(?:<|-) *u\\.fiyat \\* adet', ad: 's5-yarim', yer: '~market_fiyat', iyi: true}, {neden: '^Hileli istemci', yok: KIMLIK, ad: 's5-kasa', yer: '~getNumber("market_fiyat")', iyi: true}, {neden: '^Hileli istemci', ad: 's5-bos', yer: '~getNumber("market_fiyat")'},
        {neden: EKSI, kod: '>= *1 *\\|\\|', ad: 's5-veya', yer: '~>= 1 ||'}, {neden: EKSI, kod: '\\|\\| *\\(adet', ad: 's5-adetters', yer: '~|| (adet'}, {neden: EKSI, ad: 's5-adet', yer: '~getNumber("altin") <', iyi: true}, {neden: '^Adet 0', ad: 's5-sifir', yer: '~Geçersiz'}, {neden: '^Adet (?:65|1000)', ad: 's5-cok', yer: '~Geçersiz', iyi: true},
        {neden: '^"kart_\\w+" istendi', ad: 's5-gizli', yer: '~Geçersiz', iyi: true}, {neden: 'istenince pencerede', ad: 's5-ciz', yer: '~URUNLER[secili]', iyi: true}, {neden: '^Dürüst', kod: KIMLIK, ad: 's5-kimlik', yer: '~"kart_" + id'}, {neden: '^Dürüst', kod: 'hasOwnProperty\\(["\']', ad: 's5-tirnak', yer: '~hasOwnProperty('}, {neden: '^Dürüst', ad: 's5-durust', yer: '~Geçersiz'},
        {neden: '^Ürün seçmeden', ad: 's5-secsiz', yer: '~Geçersiz', iyi: true}, {neden: '^(?:Tabloda olmayan|50 altınla)', ad: 's5-metin', yer: '~hasOwnProperty(id)'}, {neden: '^256', ad: 's5-altmis', yer: '~64'}, {neden: '^4 altınla', ad: 's5-bir', yer: '~adet > 1'},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {hata: null, neden: 'Invalid JSON', ad: 's6-yazi', yer: '~"market_ek", ek)'}, {hata: null, neden: '\\bek is not defined', ad: 's6-okumadi', yer: '~ek['}, {neden: 'satırda hata', ad: 'icerde'}, {neden: EKYOK + '"Ekleme', kod: 'setString\\("market_ek"[\\s\\S]*return "Ekleme', ad: 's6-donus', yer: '~return "Ekleme'}, {neden: EKYOK + '"Ekleme', yok: 'return "(?:Yetkin yok|Eline|Geçersiz fiyat)', ad: 's6-bos', yer: '~return "Ekleme'}, {neden: EKYOK + '"Ekleme', ad: 's6-kayitsiz', yer: '~return "Ekleme', iyi: true},
        {neden: EKYOK + '"Yetkin', ad: 's6-yetkiters', yer: '~if (yetkiliMi'}, {neden: EKYOK + '"Eline', ad: 's6-elters', yer: '~if (!elde'}, {neden: EKYOK, kod: '\\bp\\.getStates\\(\\)\\.setString\\("market_ek"', ad: 's6-kendi', yer: '~p.getStates().setString("market_ek"'}, {neden: EKYOK, kod: 'ek\\.id\\b', ad: 's6-nokta', yer: '~ek.id'}, {neden: EKYOK, yok: 'setString\\(\\s*"(?!market_(?:urun|tur))', ad: 's6-deftersiz', yer: '~ek[', iyi: true}, {neden: EKYOK, kod: 'setString\\("(?!market_)', ad: 's6-satir', yer: '~getServer().getStates().setString('}, {neden: EKYOK, ad: 's6-yukle', yer: '~setString("market_ek"', iyi: true},
        {neden: '^Ece düğmeyi', kod: 'yetkiliMi\\)', ad: 's6-parantez', yer: '~yetkiliMi)'}, {neden: '^Ece düğmeyi', ad: 's6-yetkisiz', yer: '~getMainItem', iyi: true}, {neden: '^Sunucu kapanıp', ad: 's6-kalici', yer: '~URUNLER[esya', iyi: true}, {neden: '^İki ürün', ad: 's6-eskiler', yer: '~var ek = {}', iyi: true}, {neden: '^Fiyat [^\\n]*rafa çıktı', yok: 'Geçersiz fiyat', ad: 's6-fiyatsiz', yer: '~getMainItem', iyi: true}, {neden: '^Fiyat [^\\n]*rafa çıktı', ad: 's6-sinir', yer: '~Geçersiz fiyat'},
        {neden: '^Fiyat ', ad: 's6-metin', yer: '~if (!(fiyat'}, {neden: '^El boşken', ad: 's6-bosel', yer: '~getMainItem', iyi: true}, {neden: 'geçerli bir fiyat', ad: 's6-uclar', yer: '~Geçersiz fiyat'},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {hata: null, neden: '\\bid is not defined', ad: 's7-secili', yer: '~birim(p, id) * adet + "'}, {hata: null, neden: 'read property "getStates"', ad: 's7-kim', yer: '~satiyor()'}, {hata: null, neden: 'read property "fiyat"', ad: 's7-iki', yer: '~birim(secili)'}, {neden: 'satırda hata', ad: 'icerde'},
        {neden: OK20, kod: YARISI, yok: TUTARI, ad: 's7-karisti', yer: '~gunUrunu()) '}, {neden: OK20, kod: YARISI, ad: 's7-ciz', yer: '~u.fiyat * adet + "', iyi: true}, {neden: OK20, kod: 'fiyat *\\* *(?:0\\.75|3)', ad: 's7-yari', yer: '~var fiyat', iyi: true}, {neden: OK20, yok: 'return "Satış henüz', ad: 's7-birim', yer: '~return URUNLER[id].fiyat', iyi: true}, {neden: OK20, ad: 's7-bos', yer: '~return URUNLER[id].fiyat'},
        {neden: SATTI, kod: 'return "Satış henüz', ad: 's7-sat', yer: '~return "Satış henüz', iyi: true}, {neden: SATTI, kod: '\\((?:p, )id, adet\\);|sayisi\\(p, id\\)', ad: 's7-esya', yer: '~sayisi(p, id)'}, {neden: SATTI + '[^\\n]*20 ok kaldı', ad: 's7-eksiltmedi', yer: '~getStates().add("altin"'}, {neden: SATTI + '[^\\n]*iken 50 ', ad: 's7-parasiz', yer: '~eksilt(p, esya, adet);', iyi: true}, {neden: SATTI + '[^\\n]*iken 70 ', ad: 's7-tamfiyat', yer: '~getStates().add("altin"'}, {neden: SATTI + '[^\\n]*iken 40 ', ad: 's7-eksi', yer: '~getStates().add("altin"'}, {neden: SATTI, ad: 's7-adetsiz', yer: '~getStates().add("altin"'},
        {neden: '^Üstünde 2', ad: 's7-yokken', yer: '~eksilt(p, esya, adet);', iyi: true}, {neden: '^Pencerede "Üstünde', ad: 's7-metin', yer: '~sayisi(p, esya) <'}, {neden: '^Kart ', kod: TUTARI, ad: 's7-ciz', yer: '~u.fiyat * adet + "', iyi: true}, {neden: GUN, kod: '\\b(?:satiyor|gunUrunu)\\b(?! *\\()', ad: 's7-parantez', yer: '~var fiyat'}, {neden: GUN, yok: '\\* *0\\.75|\\* *3\\b|\\* *0?\\.25|/ *4', ad: 's7-indirim', yer: '~return fiyat;', iyi: true}, {neden: GUN, ad: 's7-oran', yer: '~gunUrunu() ?'},
        {neden: KESTI, kod: '(?:<|-) *u\\.fiyat', ad: 's7-kasa', yer: '~getNumber("altin") < u.fiyat', iyi: true}, {neden: '^Satışta', ad: 's7-karisti', yer: '~gunUrunu()) '}, {neden: KESTI, ad: 's7-oran', yer: '~gunUrunu() ?'}, {neden: '^O gün indirim', ad: 's7-herkese', yer: '~0.75', iyi: true}, {neden: '^1 altınlık', ad: 's7-bedava', yer: '~0.75', iyi: true}, {neden: '^Günün ürünü [^\\n]*, fiyatı', ad: 's7-oran', yer: '~gunUrunu() ?'}, {neden: '^Üstündeki', yok: YARISI, ad: 's7-yari', yer: '~var fiyat', iyi: true}, {neden: '^Üstündeki', ad: 's7-hepsi', yer: '~sayisi(p, esya) <='},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    'icerde': {c: ['Pencere açıldı, ama deneyince bir satır hata verdi. Altta satırın numarası yazıyor, oraya bak.'], i: [['@0:altta', 'fare', 'denetim']]},
    'dokun-dogru': {c: ['Evet! Fiyatı müşteriye sormuş. Bir hileci oraya sıfır yazar, her şeyi bedava alır. Onu yalnız tablo bilir.'], i: [['@0:fiyatı', 'isaret', '16:var fiyat']]},
    'dokun-yakin': {c: ['Bu, müşterinin isteği. Ondan gelebilir, aşağıda da denetleniyor. Bir de ötekilere bak, hangisi hiç sorulmamalı?'], i: [['@0:aşağıda', 'odak', [19, 20]], ['@0:ötekilere', 'odak', [15, 17]]]},
    'dokun-uzak': {c: ['Orası değil. Pencereden gelen üç bilgi, bu üç satırda okunuyor. Hangisini müşteri belirlememeli?'], i: [['@0:bu', 'odak', [15, 17]]]},
    // ---- 1. Vitrin ----
    's1-dogru': {c: ['Raf doldu! Silah sekmesine basıyorum. Kılıç, ok, kalkan!', ['Yarın tabloya kurabiye yaz, o da kendiliğinden rafa çıkar.', null, 0.3]], i: [['@0', 'duzen', 'oyun'], KUT, UI('@0:silah', 'tur_silah'), UF('@0:kılıç', 'kart_kilic')]},
    's1-bos': {c: ['Raf hâlâ bomboş. Tabloyu gezen döngüyü buraya yaz, türü tutan her ürüne bir hücre aç.'], i: YER('@0:buraya')},
    's1-rafbos': {c: ['Sekmeler hazır, ama rafa ürün koyan yok. Tabloyu gezen döngüyü buraya yaz.'], i: YER('@0:buraya')},
    's1-nokta': {c: ['Noktayla yazınca, adı gerçekten id olan bir ürün aranıyor. Kutunun içindekini istiyorsan köşeli parantez kullan.'], i: YER('@0:köşeli')},
    's1-nereye': {c: ['Kart çizimi iki şey ister. İlki nereye çizeceği, yani yeni hücren. İkincisi ürünün kimliği.'], i: YER('@0:ilki')},
    's1-gezilmez': {c: ['Tablo bir liste değil, doğrudan gezilmez. Tablonun anahtarlarını iste, onları gez.'], i: YER('@0:anahtarlarını')},
    's1-uzunluk': {c: ['Tablonun uzunluğu yok, satırları sırayla değil adla durur. Anahtarlarını gez.'], i: YER('@0:anahtarlarını')},
    's1-atama': {c: ['Tek eşittir sormaz, yazar. Her ürünün türünü değiştirdin! Soru için üç eşittir koy.'], i: YER('@0:soru')},
    's1-tirnak': {c: ['Tırnak içinde yazınca, türü tur olan ürün aranıyor. İstenen raf tur kutusunda, tırnağı kaldır.'], i: YER('@0:tırnağı')},
    's1-kartsiz': {c: ['Hücreler açılıyor, ama içleri boş. Her hücreye o ürünün kartını çiz.'], i: YER('@0:kartını')},
    's1-hepsi': {c: ['Altı ürün de çıktı, güzel! Ama yemek rafında kılıç var. Döngünün içinde, türü tutuyor mu diye sor.'], i: YER('@0:döngünün')},
    's1-ters': {c: ['Koşul ters olmuş, türü tutmayanları koyuyorsun. Yemek rafına silah geldi.'], i: YER('@0:koşul')},
    's1-sabit': {c: ['Rafın türünü elle yazmışsın, hep aynı raf geliyor. Hangi rafın istendiği tur kutusunda.'], i: YER('@0:elle')},
    's1-sekme': {c: ['Yemek rafı tamam! Şimdi sekmeler. Gelen kimlik tur alt çizgiyle başlıyorsa, kalanıyla rafı yeniden aç.'], i: YER('@0:gelen')},
    's1-tamkimlik': {c: ['Rafa kimliğin tamamını yolladın, öyle bir tür yok. Baştaki dört harfi kes, geriye silah kalsın.'], i: YER('@0:baştaki')},
    's1-kesim': {c: ['Kestiğin yer tutmuyor, geriye tam silah kalmıyor. tur ve alt çizgi, dört harf eder.'], i: YER('@0:kestiğin')},
    's1-sifir': {c: ['indexOf, bulduğu yerin sırasını söyler. Tam başta bulursa sıfır der, sıfır da hayır sayılır. Sonuna, üç eşittir sıfır ekle.'], i: YER('@0:sonuna')},
    's1-duymadi': {c: ['Silah sekmesine basıldı, raf değişmedi. Koşul bu kimliği tutmuyor. Kimliğin başına mı bakıyorsun, tamamına mı?'], i: YER('@0:koşul')},
    's1-donus': {c: ['Silaha geçtik, ama geri dönüş yok. Yemek düğmesini de dinle.'], i: YER('@0:yemek')},
    's1-elle': {c: ['Raf doğru görünüyor, ama adları elle yazmışsın. Tabloya kurabiye geldi, rafa çıkmadı. Tabloyu gez.'], i: YER('@0:elle')},
    's1-dagildi': {c: ['Kartın kâğıdı bir göze, eşyası başka göze düştü. Önce her ürüne bir hücre aç, kartı o hücrenin içine çiz.'], i: YER('@0:hücre')},
    's1-boysuz': {c: ['Kartlar geldi! Ama hücrenin yüksekliği yazılmamış, alt sıraya inilemiyor. Hücreye elli iki yükseklik ver.'], i: YER('@0:hücreye')},
    's1-ipucu': {c: ['Kırtasiyedeki döngünün aynısı. Tablonun her anahtarı için, türü tur kutusuyla aynı mı diye sor. Aynıysa hücreyi aç.'], i: [['@0:tablonun', 'fare', '40:']]},
    's1-ipucu2': {c: ['Hücre, ızgaradan istenen yeni bir düzendir. Yüksekliğini ver, kartı ona çiz. Sekmede de kimliğin ilk dört harfini kes.'], i: [['@0:hücre', 'fare', '37:izgara'], ['@0:sekmede', 'fare', '54:var son']]},
    's1-goster': {gosteri: true, kod: B1, ortam: {}, duzen: 'esit', c: [
      ['Tablonun bütün anahtarlarını geziyorum.', null, 0.2], ['Türü bu rafla aynıysa giriyorum.', null, 0.2], ['Izgarada bir hücre açıyor, boyunu veriyor, kartı içine çiziyorum.', null, 0.2], ['Sekmede, kimlik tur alt çizgiyle başlıyorsa, kalanı o rafın adı.', null, 0.2], ['Çalıştırıyorum. Silah sekmesi de açıldı!', null, 0.5],
    ], i: [['@0', 'degistir', 40, '// Rafı tablodan doldur', GEZ], ['@0:geziyorum', 'ekle', 40, '    {\n    });'], ['@1', 'ekle', 41, IC(IC([TURU, '{', '}'])).join('\n')], ['@2', 'ekle', 43, IC(IC(IC(HUCRE()))).join('\n')], ['@3', 'degistir', 70, '// Sekme düğmeleri', 'if (son.indexOf("tur_") === 0)'], ['@3:kalanı', 'ekle', 70, YAPI(['{', '    ac(c, p, son.slice(4));', '}'])], CAL('@4'), UI('@4:silah', 'tur_silah')]},
    // ---- 2. Seçim ----
    's2-dogru': {c: ['Ekmeği seçiyorum, üç tane. On iki altın.', ['Vazgeçtim, biftek. Çizgi de tutar da onunla gitti!', null, 0.3]], i: [['@0', 'duzen', 'oyun'], KUT, UI('@0:ekmeği', 'kart_ekmek'), YZ('@0:üç', 'adet', '3'), UF('@0:on', 'secim'), UI('@1:biftek', 'kart_et'), UF('@1:tutar', 'secim')]},
    's2-bos': {c: ['Karta basınca bir şey olmuyor. İlk iş, basılan kartın kimliğini deftere yazmak. Bu satırın hemen üstüne.'], i: YER('@0:hemen')},
    's2-yazmadi': {c: ['Çizen fonksiyonun hazır, ama defter hep boş. Karta basılınca ürünün kimliğini deftere yaz.'], i: YER('@0:karta')},
    's2-kesmedi': {c: ['Deftere kartın kimliğini yazdın, kart alt çizgi ekmek. Tabloda öyle ürün yok. Baştaki beş harfi kes.'], i: YER('@0:baştaki')},
    's2-kesim': {c: ['Kestiğin yer tutmuyor. kart ve alt çizgi, beş harf eder.'], i: YER('@0:kestiğin')},
    's2-satir': {c: ['Bir satıra yazıyorsun, çizen fonksiyon başka satırı okuyor. İkisi de market alt çizgi urun olsun.'], i: YER('@0:ikisi')},
    's2-cizgisiz': {c: ['Seçim deftere yazılıyor, güzel. Ama çizgiler hep gizli. Çizen fonksiyonda bütün çizgileri gez, seçilenin çizgisini göster.'], i: YER('@0:çizen')},
    's2-tirnak': {c: ['Tırnağın içinde id yazınca, kimliği gerçekten öyle olan çizgi aranıyor. Tırnak alt çizgide bitsin, id artıyla eklensin.'], i: YER('@0:kimliği')},
    's2-null': {c: ['Silah rafının çizgisi bu pencerede yok, o yüzden boş geldi. Sormadan önce, çizgi var mı diye bak.'], i: YER('@0:sormadan')},
    's2-ters': {c: ['Seçilen sönüyor, ötekiler yanıyor. Soruyu ters sormuşsun.'], i: YER('@0:soruyu')},
    's2-iki': {c: ['Seçilen yanıyor, ama eskisi sönmüyor. Yalnız yakma. Her çizgiye, seçilen sen misin sorusunun cevabını ver.'], i: YER('@0:yalnız')},
    's2-yazisiz': {c: ['Çizgi tam yerinde! Alttaki yazı ise hep, bir ürün seç diyor. Seçim varsa ad, adet ve tutar yaz.'], i: YER('@0:alttaki')},
    's2-secimsiz': {c: ['Açılışta daha ürün seçilmedi, adı da yok. Seçim varsa ürünü yaz, yoksa bir ürün seç.'], i: YER('@0:seçim')},
    's2-carpma': {c: ['Üç ekmek, hâlâ dört altın. Fiyatı adetle çarp.'], i: YER('@0:fiyatı')},
    's2-adet': {c: ['Seçince doğru yazıyor, ama adet değişince kımıldamıyor. Çizen fonksiyon, gelen ne olursa olsun, en sonda çağrılsın.'], i: YER('@0:en')},
    's2-metin': {c: ['Yazı geliyor, ama görevdekinden farklı. Harfi harfine bak. Ekmek, boşluk, x üç, eşittir, on iki altın.'].map((x) => [x, x.replace('x üç', 'iks üç')]), i: [...YER('@0:yazı'), GOR('@0:harfi')]},
    's2-ipucu': {c: ['Defter kapağını hatırla. Düğme yalnız deftere yazar. Kimlik kart alt çizgiyle başlıyorsa, kalanı ürünün kimliği.'], i: [['@0:düğme', 'fare', '95:ciz(p)']]},
    's2-ipucu2': {c: ['Çizen fonksiyonda bütün ürünleri gez, çizgisini kimliğiyle bul. Varsa, visible parantezine şu soruyu koy. Bu ürün, seçilen mi?'], i: [['@0:gez', 'fare', '68:'], ['@0:seçilen', 'fare', '65:secili']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, duzen: 'esit', c: [
      ['Bütün ürünleri geziyor, her birinin çizgisini arıyorum.', null, 0.2], ['Çizgi ekrandaysa soruyorum. Seçilen sen misin?', null, 0.2], ['Seçim varsa ad, adet ve tutar. Yoksa, bir ürün seç.', null, 0.2], ['Karta basılınca kimliğini deftere yazıyorum.', null, 0.2], ['Çalıştırıyorum. Ekmek. Biftek. Tek çizgi!', null, 0.5],
    ], i: [['@0', 'ekle', 68, YAPI([YAK[0], YAK[1], YAK[2], YAK.at(-1), ''])], ['@1', 'ekle', 71, YAPI(YAK.slice(3, -1))], ['@2', 'degistir', 79, '"Bir ürün seç"', 'u ? u.ad + " x" + adet + " = " + u.fiyat * adet + " altın" : "Bir ürün seç"'], ['@3-4', 'fare', '99:if (son'], ['@3', 'ekle', 104, YAPI([...SEC(), ''])], CAL('@4'), UI('@4:ekmek', 'kart_ekmek'), UI('@4:biftek', 'kart_et')]},
    // ---- 3. İki hızlı tık ----
    's3-dogru': {c: ['Evet! Sunucu istekleri sırayla işler. İkincisi gelince kesende on altın vardır, kasa yeniden bakar ve vermez.']},
    's3-eksi': {c: ['Bu, kasa parayı saymadan mal verirse olur. Sen her istekte baştan sayarsan, ikinci istek ne görür?']},
    's3-iptal': {c: ['İlk istek ikincisinden habersizdir. Onun sırasında elli altının var, kılıç kırk. Yeter mi?']},
    's3-kapat': {c: ['Düğmeyi kapatmak yalnız görünüştür, onu geçen seferki hileci de aşmıştı. Koruma nerede olmalı?']},
    's3-ipucu': {c: ['İstekleri sıraya dizilmiş iki müşteri gibi düşün. Birincisi ödedi ve çıktı. İkincisi gelince defterde kaç altın yazıyor?']},
    // ---- 4. Kasa ----
    's4-dogru': {c: ['Kasa açıldı! Kılıca iki kez, hızlıca basıyorum.', ['Tek kılıç geldi, kesemde on altın kaldı. İkincisinde kasa yeniden baktı ve vermedi!', null, 0.3]], i: [['@0', 'duzen', 'oyun'], KUT, UI('@0:kasa', 'tur_silah'), UI('@0:kılıca', 'kart_kilic'), UI('@0:hızlıca', 'al'), UI('@0:basıyorum+14', 'al'), UF('@1:kesemde', 'bakiye'), UF('@1:vermedi', 'uyari')]},
    's4-bos': {c: ['Kasa hâlâ kapalı, hep aynı cevabı dönüyor. İki soruyu, ödemeyi ve vermeyi buraya yaz.'], i: YER('@0:buraya')},
    's4-kasasiz': {c: ['Bakiye ekranda, süper! Kasa ise hâlâ kapalı. İki soruyu, ödemeyi ve vermeyi buraya yaz.'], i: YER('@0:buraya')},
    's4-ters': {c: ['Koşul ters, parası çok olanı geri çeviriyorsun. Altın tutardan azsa yetmiyordur.'], i: YER('@0:azsa')},
    's4-vermedi': {c: ['Parayı aldın, ekmek gelmedi! Ödemeden hemen sonra eşyayı ver.'], i: YER('@0:ödemeden')},
    's4-tane': {c: ['Üç ekmeğin parası gitti, tek ekmek geldi. Eşyayı kurarken adedi de söyle.'], i: YER('@0:eşyayı')},
    's4-esya': {c: ['giveItem hazır bir eşya ister, yalnız adı yetmez. Eşyayı createItem ile kur, onu ver.'], i: YER('@0:eşyayı')},
    's4-kese': {c: ['Altın adında bir kutu yok. O, oyuncunun defterinde bir satır. Defteri d kutusunda bulursun.'], i: YER('@0:defteri')},
    's4-odemedi': {c: ['Ekmekler bedava gitti! Vermeden önce tutarı defterden düş.'], i: YER('@0:tutarı')},
    's4-arti': {c: ['Alışveriş yaptı, kesesi şişti! Tutarın başına eksi koy.'], i: YER('@0:tutarın')},
    's4-tekode': {c: ['Üç ekmek aldı, birinin parasını ödedi. Düşerken de fiyatı adetle çarp.'], i: YER('@0:düşerken')},
    's4-ustune': {c: ['Kesede yalnız tutar kaldı, eski altının üstüne yazdın. Üstüne yazma, farkı ekle. Fark burada eksi.'], i: YER('@0:farkı')},
    's4-sessiz': {c: ['Alışveriş tamam! Yalnız sessiz oldu. Eşyayı verince ses de çal, adı aşağıdaki sarı yazıda.'], i: [...YER('@0:eşyayı'), ['@0:sarı', 'etiket', '29:var u', 'minecraft:entity.experience_orb.pickup', 'sari', '@son']]},
    's4-gecses': {c: ['Ses, dönüş satırından sonra kalmış. return işi bitirir, altındaki satıra sıra gelmez. Sesi onun üstüne al.'], i: YER('@0:sesi')},
    's4-bakiye': {c: ['Kasa çalışıyor! Eksik olan dördüncü iş, güncelle. Çizen fonksiyon bakiyeyi de ekrana yazsın.'], i: YER('@0:çizen')},
    's4-bakiyemetin': {c: ['Bakiye geldi, ama yazısı görevdeki gibi değil. Sayının ardına boşluk bırakıp altın yaz.'], i: YER('@0:sayının')},
    's4-donuk': {c: ['Bakiye ekranda donmuş, alışverişten sonra değişmiyor. Sayıyı elle yazma, her çizişte defterden oku.'], i: YER('@0:defterden')},
    's4-denetimsiz': {c: ['Ödeme de tamam, eşya da. Ama kimse paraya bakmıyor, iki kılıç eksi altınla gitti. En başa yeter mi sorusunu koy.'], i: YER('@0:en')},
    's4-once': {c: ['Malı verdin, sonra parayı saydın! Yetmeyince geri alamazsın. Vermeyi, sorudan ve ödemeden sonraya al.'], i: YER('@0:vermeyi')},
    's4-tekfiyat': {c: ['İki kılıç istedi, sen bir kılıcın parasına baktın. Kitaplardaki gibi, fiyatı adetle çarp.'], i: YER('@0:fiyatı')},
    's4-durmadi': {c: ['Yetmediğini anladın, ama durmadın. Nedeni return ile dön, kasa orada kapansın.'], i: YER('@0:nedeni')},
    's4-nedensiz': {c: ['Mal vermedin, bu doğru. Ama nedeni dönmediğin için pencere afiyet olsun diyor. Yazıyı return ile dön.'], i: YER('@0:yazıyı')},
    's4-metin': {c: ['Kasa doğru çalışıyor, yalnız yazısı farklı. Görevdeki iki cümleyi harfi harfine kullan.'], i: [...YER('@0:yazısı'), GOR('@0:görevdeki')]},
    's4-tam': {c: ['Tam parası olanı geri çevirdin. On iki altını var, tutar on iki. Eşitse yeter, eşittiri kaldır.'], i: YER('@0:eşittiri')},
    's4-urunsuz': {c: ['Ürün seçmeden basınca fiyatı olmayan bir şeye baktın. İlk soru, böyle bir ürün var mı olsun.'], i: YER('@0:ilk')},
    's4-ipucu': {c: ['Kitap satan kasayı hatırla. İki soru, iki dönüş. Ürün yok mu? Altın, fiyat çarpı adetten az mı?'], i: [['@0:iki', 'fare', '32:return']]},
    's4-ipucu2': {c: ['Sorular geçtiyse altını düş, eşyayı adediyle ver, sesi çal, en sonda null dön. Bakiye satırı ise çizen fonksiyonda.'], i: [['@0:altını', 'fare', '32:return'], ['@0:bakiye', 'fare', '91:ctx.get("uyari")']]},
    's4-goster': {gosteri: true, kod: B4, ortam: O2, duzen: 'esit', c: [
      ['İki soru. Ürün var mı, altın yetiyor mu?', null, 0.2], ['Altını düşüyorum.', null, 0.2], ['Eşyayı veriyorum, sesi çalıyorum.', null, 0.2], ['Sorun yok, yani null.', null, 0.2], ['Çizen fonksiyon bakiyeyi de yazsın.', null, 0.2], ['Çalıştırıyorum. Biftek alıyorum. Kırk iki altın kaldı!', null, 0.5],
    ], i: [['@0', 'ekle', 31, YAPI([URUNYOK, YETER(), ''])], ['@1', 'degistir', 35, 'return "Kasa henüz kapalı";', ODE()], ['@2', 'ekle', 35, YAPI([VER, SES()])], ['@3', 'ekle', 37, YAPI(SON)], ['@4-4', 'fare', '97:ctx.get("secim")'], ['@4', 'ekle', 97, YAPI([BAKIYE])], CAL('@5'), UI('@5:biftek', 'kart_et'), UI('@5:alıyorum', 'al'), UF('@5:kırk', 'bakiye')]},
    // ---- 5. Hile ----
    's5-dogru': {c: ['Kılıcı bir altına istiyorum. Olmadı!', ['Eksi on ekmek istiyorum. O da olmadı. Kesem hâlâ elli!', null, 0.3]], i: [['@0', 'duzen', 'oyun'], KUT, PAK('@0:kılıcı', 0), PAK('@0:istiyorum', 3), UF('@0:olmadı', 'uyari'), UI('@1', 'kart_ekmek'), PAK('@1:ekmek', 1), PAK('@1:istiyorum', 3), UF('@1:kesem', 'bakiye')]},
    's5-bos': {c: ['Hileci kılıcı bir altına aldı. Çünkü kasa fiyatı, müşterinin yolladığı satırdan okuyor. Bu satırı at, fiyatı tablodan al.'], i: YER('@0:satırı')},
    's5-yarim': {c: ['Bir satır artık tabloya bakıyor, öteki hâlâ müşterinin yazdığı fiyata. Soru da ödeme de tablodan okusun.'], i: YER('@0:öteki')},
    's5-kasa': {c: ['Kart kimliği temiz, güzel. Ama kasa hâlâ müşterinin yazdığı fiyata bakıyor. Bu satırı at, tablodaki fiyatı kullan.'], i: YER('@0:satırı')},
    's5-adet': {c: ['Fiyat artık sağlam! Şimdi eksi adet. Eksi on ekmek istedi, kesesi doldu. Adet bir ile altmış dört arasında mı diye sor.'], i: YER('@0:adet#2')},
    's5-sifir': {c: ['Sıfır tane de geçerli bir istek değil. En az bir olsun.'], i: YER('@0:en')},
    's5-cok': {c: ['Eksiyi durdurdun! Büyük sayı hâlâ geçiyor, altmış beş gibi. Üst sınırı da ekle.'], i: YER('@0:üst')},
    's5-veya': {c: ['Burada ikisinden biri yetiyor. Eksi on da altmış dörtten küçük, geçti gitti. Araya ve işareti koy.'], i: YER('@0:araya')},
    's5-adetters': {c: ['Koşul ters, geçerli adedi geri çeviriyorsun. Parantezin başına ünlem koy.'], i: YER('@0:parantezin')},
    's5-ve': {c: ['İki soru ve ile bağlanmış, ikisi birden bozuksa duruyor. Biri bile bozuksa dursun. Araya veya işareti koy.'], i: YER('@0:araya')},
    's5-gizli': {c: ['toString istendi, tabloda yok ama boş da gelmedi. Kutunun dolu olmasına bakma. hasOwnProperty ile sor, tabloda gerçekten yazıyor mu?'], i: YER('@0:hasOwnProperty')},
    's5-ters': {c: ['Koşul ters, tabloda olanı geri çeviriyorsun. Yoksa geçersiz olsun, başına ünlem koy.'], i: YER('@0:başına')},
    's5-tirnak': {c: ['Tırnak içinde yazınca, id adlı ürün aranıyor, hiçbir şey satılmıyor. Tırnakları kaldır.'], i: YER('@0:tırnakları')},
    's5-ciz': {c: ['Kasa sağlam! Ama pencerede saçma bir yazı var. Çizen fonksiyon da tabloya sorsun. Orada yoksa, seçim yok say.'], i: YER('@0:çizen')},
    's5-kimlik': {c: ['Hile bitti, ama dürüst müşteri de alamıyor. Kartın kimliğinde hâlâ fiyat duruyor, onu at.'], i: YER('@0:fiyat')},
    's5-durust': {c: ['Hile bitti, ama dürüst müşteri üç ekmek alamadı. Koşulun geçerli isteği de geri çeviriyor.'], i: YER('@0:koşulun')},
    's5-secsiz': {c: ['Güvenlik tamam! Bir nezaket eksik. Ürün seçilmeden basılınca, önce bir ürün seç desin. Bu soru en üstte olsun.'], i: YER('@0:üstte')},
    's5-metin': {c: ['Kapı doğru yerde kapanıyor, yalnız yazısı farklı. Geçersiz istek yaz.'], i: YER('@0:geçersiz')},
    's5-altmis': {c: ['Tam altmış dört tane geri çevrildi. Altmış dört serbest, küçük işaretinin yanına eşittir ekle.'], i: YER('@0:küçük')},
    's5-bir': {c: ['Tek ekmek isteyen eli boş döndü. Bir de geçerli bir adet, büyük işaretinin yanına eşittir ekle.'], i: YER('@0:büyük')},
    's5-ipucu': {c: ['Etiketi at. Kart kimliği yalnız ürünü söylesin, basılınca da deftere yalnız ürün yazılsın. Kasada her yerde tablonun fiyatı dursun.'], i: [['@0:kart', 'fare', '24:u.fiyat'], ['@0:deftere', 'fare', '132:parca'], ['@0:kasada', 'fare', '32:fiyat']]},
    's5-ipucu2': {c: ['Kasanın üç sorusu olsun. Seçim boş mu? Ürün tabloda mı ve adet sınırda mı? Altın yetiyor mu? Aynı tablo sorusunu çizen fonksiyona da koy.'], i: [['@0:kasanın', 'fare', '34:if'], ['@0:aynı', 'fare', '87:URUNLER[secili]']]},
    's5-goster': {gosteri: true, kod: B5, ortam: O5, duzen: 'esit', c: [
      ['Kartın kimliğinden fiyatı siliyorum.', null, 0.2], ['Basılınca deftere yalnız ürün yazılsın.', null, 0.2], ['Kasadaki müşteri fiyatını da kaldırıyorum.', null, 0.2], ['Seçim boş mu? Ürün tabloda mı, adet sınırda mı?', null, 0.2], ['Fiyat hep tablodan.', null, 0.2], ['Çizen fonksiyon da tabloya soruyor.', null, 0.2], ['Çalıştırıyorum. Kılıç bir altına? Olmaz!', null, 0.5],
    ], i: [['@0', 'degistir', 24, ' + "_" + u.fiyat', ''], ['@1', 'sec', 132, 135], ['@1:yalnız', 'kod', K5(ESKI5, {u: U})], ['@2', 'sec', 32, 33], ['@2:kaldırıyorum', 'kod', K5(ESKI5.slice(2), {u: U})], ['@3', 'degistir', 32, URUNYOK, SECSIZ], ['@3:ürün', 'ekle', 32, YAPI([GECERSIZ()])], ['@4', 'degistir', 34, ' fiyat * adet', ' u.fiyat * adet'], ['@4:hep', 'degistir', 36, '-fiyat', '-u.fiyat'], ['@5', 'degistir', 86, 'URUNLER[secili]', 'URUNLER.hasOwnProperty(secili) ? URUNLER[secili] : null'], CAL('@6'), PAK('@6:kılıç', 0), PAK('@6:bir', 3), UF('@6:olmaz', 'uyari')]},
    // ---- 6. Yönetici ----
    's6-dogru': {c: ['Elimde kurabiye var. Ekliyorum.', ['Rafta! Koda hiç dokunmadım. Sunucu kapansa da yerinde.', null, 0.3]], i: [['@0', 'duzen', 'oyun'], KUT, UI('@0:ekliyorum', 'ekle'), UF('@1', 'kart_cookie')]},
    's6-bos': {c: ['Düğmeye basıldı, ama ekleyen fonksiyon henüz boş. Üç soruyu, sonra kaydı buraya yaz.'], i: YER('@0:buraya')},
    's6-kayitsiz': {c: ['Soruların yerinde. Şimdi asıl iş. Eski ekleri oku, yenisini ekle, deftere yaz, tabloyu tazele ve null dön.'], i: YER('@0:asıl')},
    's6-donus': {c: ['Kayıt yapılıyor, ama en sonda hâlâ, henüz yazılmadı diye dönüyorsun. Pencere bunu hata sanıyor. null dön.'], i: YER('@0:en')},
    's6-yetkiters': {c: ['Yöneticiye yetkin yok dedin! Koşulun başına ünlem koy, yetkisi olmayan dönsün.'], i: YER('@0:başına')},
    's6-elters': {c: ['Elinde kurabiye var, yine de eline bir eşya al diyor. Koşul ters, el boşsa dönmeli.'], i: YER('@0:koşul')},
    's6-parantez': {c: ['Fonksiyonun adını yazdın, ama sormadın. Adı tek başına hep evet sayılır. Parantez aç, oyuncuyu ver.'], i: YER('@0:parantez')},
    's6-yetkisiz': {c: ['Ekleme çalışıyor! Ama Ece, düğmeyi görmeden paketi yolladı ve elması bir altına koydu. İlk soru, yetkisi var mı olsun.'], i: YER('@0:ilk')},
    's6-kendi': {c: ['Bu, oyuncunun kendi defteri. Hazır fonksiyonlar sunucunun defterine bakıyor. Oraya yaz.'], i: YER('@0:kendi')},
    's6-satir': {c: ['Yazdığın satırı kimse okumuyor. Hazır fonksiyon market alt çizgi ek satırına bakıyor, aynı adı kullan.'], i: YER('@0:yazdığın')},
    's6-nokta': {c: ['Noktayla yazınca ürünün adı hep id oluyor. Kutunun içindekini istiyorsan köşeli parantez kullan.'], i: YER('@0:köşeli')},
    's6-deftersiz': {c: ['Ürünü ekler kutusuna koydun, ama kutu fonksiyon bitince kaybolur. Onu yazıya çevirip sunucu defterine yaz.'], i: YER('@0:yazıya')},
    's6-yukle': {c: ['Deftere yazıldı, güzel! Ama tablo eski hâlinde, raf görmüyor. Yazdıktan sonra tabloyu tazeleyen hazır fonksiyonu çağır.'], i: YER('@0:yazdıktan')},
    's6-kalici': {c: ['Ürün rafa çıktı, ama yalnız değişkende. Sunucu kapandı, kara tahta silindi! Onu deftere de yaz.'], i: YER('@0:deftere')},
    's6-eskiler': {c: ['İkinci ürün birincisini sildi, saat ile makas gibi. Boş kutuyla başlama. Eski ekleri defterden oku.'], i: YER('@0:boş')},
    's6-okumadi': {c: ['Ekler kutusu daha yok. Hazır fonksiyondan eski ekleri iste, o adla bir kutuya koy.'], i: YER('@0:ekler')},
    's6-yazi': {c: ['Defter yalnız yazı tutar, sen tablonun kendisini verdin. stringify ile yazıya çevir, öyle yaz.'], i: YER('@0:yazıya')},
    's6-fiyatsiz': {c: ['Fiyat sıfır geldi, ürün bedava rafa çıktı. Kutudaki sınır hileciyi durdurmaz. Bir ile dokuz bin dokuz yüz doksan dokuz arasında mı, sor.'], i: YER('@0:arasında')},
    's6-sinir': {c: ['Fiyatı soruyorsun, ama sınırın bir ucu açık kalmış. En az bir, en çok dokuz bin dokuz yüz doksan dokuz.'], i: YER('@0:sınırın')},
    's6-uclar': {c: ['Tam sınırdaki fiyat geri döndü. İki uç da serbest, eşittirleri unutma.'], i: YER('@0:eşittirleri')},
    's6-bosel': {c: ['El boşken de basılabilir. Boş eli rafa koyma, eline bir eşya al de.'], i: YER('@0:boş')},
    's6-metin': {c: ['Fiyat kapıda kaldı, doğru. Yalnız yazısı farklı, geçersiz fiyat yaz.'], i: YER('@0:geçersiz')},
    's6-ipucu': {c: ['Üç soru, üç dönüş. Yetki için hazır bir fonksiyon var. Eldeki eşyaya, boş musun diye sorulur. Fiyatın da iki sınırı.'], i: [['@0:yetki', 'fare', '12:yetkiliMi'], ['@0:eldeki', 'fare', '31:elde']]},
    's6-ipucu2': {c: ['Eski ekleri hazır fonksiyondan al. Yeni ürünü kimliğiyle içine koy, stringify ile yazıya çevirip sunucu defterine yaz. Sonra yukle, sonra null.'], i: [['@0:eski', 'fare', '17:ekler'], ['@0:yeni', 'fare', '34:urun'], ['@0:sonra', 'fare', '22:yukle']]},
    's6-goster': {gosteri: true, kod: B6, ortam: O6, duzen: 'esit', c: [
      ['Üç soru. Yetki, el, fiyat.', null, 0.2], ['Eski ekleri okuyorum.', null, 0.2], ['Yeni ürün, kendi kimliğiyle onların yanına.', null, 0.2], ['Yazıya çevirip deftere koyuyor, tabloyu tazeliyorum.', null, 0.2], ['Sorun yok, null.', null, 0.2], ['Çalıştırıyorum. Ekliyorum. Kurabiye rafta!', null, 0.5],
    ], i: [['@0', 'ekle', 31, YAPI(['', YETKI, BOSEL, FIYAT(), ''])], ['@1', 'degistir', 38, 'var id = esya.split(":").pop();', ESKI], ['@2', 'ekle', 38, ''], ['@2:kendi', 'degistir', 40, 'var urun = {', 'ek[esya.split(":").pop()] = {'], ['@3', 'ekle', 45, YAPI([DEFTER, YUKLE])], ['@4', 'degistir', 49, 'return "Ekleme henüz yazılmadı";', 'return null;'], CAL('@5'), UI('@5:ekliyorum', 'ekle'), UF('@5:kurabiye', 'kart_cookie')]},
    // ---- 7. Tek fiyat, satış ----
    's7-dogru': {c: ['Satışa geçiyorum. Silahlardan ok, on tane.', ['Sattım, on altın geldi! Kart, tutar ve kasa artık aynı ağızdan konuşuyor.', null, 0.3]], i: [['@0', 'duzen', 'oyun'], KUT, UI('@0:satışa', 'kip'), UI('@0:silahlardan', 'tur_silah'), UI('@0:ok', 'kart_ok'), YZ('@0:on', 'adet', '10'), UI('@1:sattım', 'al'), UF('@1:altın', 'bakiye')]},
    's7-bos': {c: ['Fiyat satarken de tam, satış da yazılmamış. İlk iş bu fonksiyon. Satarken yarısı, günün ürününde dörtte üçü.'], i: YER('@0:bu')},
    's7-birim': {c: ['Satış yazılmış, güzel. Ama birim hep tablodaki fiyatı söylüyor. Satarken yarısı, günün ürününde dörtte üçü.'], i: YER('@0:birim')},
    's7-yari': {c: ['İndirim tamam. Ama satarken fiyat hâlâ tam. Oyuncu satıyorsa yarısını dön, bunu indirimden önce sor.'], i: YER('@0:oyuncu')},
    's7-ciz': {c: ['birim doğru söylüyor, kart da ona soruyor. Tutar ise hâlâ tablodaki fiyata bakıyor. O da birim ile konuşsun.'], i: YER('@0:tutar')},
    's7-sat': {c: ['Fiyatlar tamam! Satış ise yazılmamış. Satın almanın iki kapı sorusunu al, çantaya bak, eşyayı eksilt, altını ekle.'], i: YER('@0:satış')},
    's7-secili': {c: ['Bu fonksiyonda id adında bir kutu yok. Seçilen ürünün kimliği secili kutusunda.'], i: YER('@0:seçilen')},
    's7-kim': {c: ['Kimin sattığını söylemedin. Parantezin içine oyuncuyu ver.'], i: YER('@0:parantezin')},
    's7-iki': {c: ['birim iki şey ister. İlki oyuncu, ikincisi ürünün kimliği.'], i: YER('@0:ilki')},
    's7-parantez': {c: ['Hazır fonksiyonun adını yazdın, ama sormadın. Adı tek başına hep evet sayılır. Sonuna parantez aç.'], i: YER('@0:sonuna')},
    's7-esya': {c: ['Çantada ok diye bir şey yok, orada eşyanın tam adı durur. Onu tablodan al, sayana da eksiltene de onu ver.'], i: YER('@0:tablodan')},
    's7-eksiltmedi': {c: ['Parayı aldın, oklar hâlâ çantada! Aynı oku bir daha satarsın. Altını eklemeden önce eşyayı eksilt.'], i: YER('@0:eşyayı')},
    's7-parasiz': {c: ['Oklar gitti, para gelmedi! Tutarı altına ekle.'], i: YER('@0:tutarı')},
    's7-tamfiyat': {c: ['Tam fiyata geri aldın, dükkân kâr etmez. Satışta da fiyatı birim söylesin.'], i: YER('@0:satışta')},
    's7-eksi': {c: ['Sattı, parası azaldı! Satarken altın artar. Eksiyi kaldır.'], i: YER('@0:eksiyi')},
    's7-adetsiz': {c: ['On ok gitti, gelen para tutmuyor. Fiyatı adetle çarp, onu ekle.'], i: YER('@0:fiyatı')},
    's7-yokken': {c: ['İki ekmeği vardı, beşinin parasını aldı! Eksiltmeden önce, üstünde o kadar var mı diye say.'], i: YER('@0:eksiltmeden')},
    's7-metin': {c: ['Satışı durdurdun, doğru. Yalnız yazısı farklı. Üstünde o kadar yok yaz.'], i: YER('@0:üstünde')},
    's7-indirim': {c: ['Satış tamam! Günün ürünü ise hâlâ tam fiyat. Günün ürünü buysa dörtte üçünü dön, en az bir altın.'], i: YER('@0:dörtte')},
    's7-oran': {c: ['Günün ürünü değişti, ama tutar yanlış. Dörtte bir ucuzsa dörtte üçü kalır. Sıfır nokta yetmiş beşle çarp, aşağı yuvarla.'], i: YER('@0:dörtte#2')},
    's7-herkese': {c: ['İndirim herkese gitti! Bugün yalnız bir ürün ucuz. Gelen kimlik günün ürünü mü diye sor, değilse tam fiyatı dön.'], i: YER('@0:gelen')},
    's7-bedava': {c: ['Bir altınlık ürünün dörtte üçü aşağı yuvarlanınca sıfır oldu, bedava! En az bir olsun. Math.max ile bir altına sabitle.'], i: YER('@0:en')},
    's7-kasa': {c: ['Vitrin indirimli, kasa tam fiyat kesti. Kitabı hatırla! Kasa da birim ile konuşsun, hem soruda hem ödemede.'], i: YER('@0:kasa#2')},
    's7-karisti': {c: ['Satarken indirim de karıştı. Satış kendi yolundan gitsin. Satıyorsa yarısını dön ve çık, indirime hiç bakma.'], i: YER('@0:satıyorsa')},
    's7-hepsi': {c: ['Dokuz oku vardı, dokuzunu da satamadı. Tam yetiyorsa satılsın, eşittiri kaldır.'], i: YER('@0:eşittiri')},
    's7-ipucu': {c: ['birim üç cevap verir. Satıyorsa yarısı. Günün ürünüyse dörtte üçü, en az bir. Değilse kendi fiyatı. Çizen de kasa da onu çağırsın.'], i: [['@0:üç', 'fare', '24:return'], ['@0:çizen', 'fare', '155:u.fiyat'], ['@0:kasa', 'fare', '51:u.fiyat']]},
    's7-ipucu2': {c: ['Satışta iki kapı sorusu aynı kalır. Üçüncüsü çanta. Eşyayı say, adetten azsa dön. Sonra eksilt, altını ekle, null dön.'], i: [['@0:iki', 'fare', '49:if'], ['@0:say', 'fare', '60:sayisi'], ['@0:sonra', 'fare', '95:return']]},
    's7-goster': {gosteri: true, kod: B7, ortam: O7, duzen: 'esit', c: [
      ['Satıyorsa yarısı.', null, 0.2], ['Günün ürünüyse dörtte üçü, en az bir. Değilse kendi fiyatı.', null, 0.2], ['Kasa artık ona soruyor. Hem soruda, hem ödemede.', null, 0.2], ['Satışta kapı soruları aynı.', null, 0.2], ['Çantada o kadar yoksa dur.', null, 0.2], ['Eşyayı eksilt, altını ekle.', null, 0.2], ['Tutar da birim ile konuşsun.', null, 0.2], ['Çalıştırıyorum. Satışa geçtim. Üç ekmek sattım, altı altın geldi!', null, 0.5],
    ], i: [['@0', 'degistir', 24, 'return URUNLER[id].fiyat;', FF], ['@0:yarısı', 'ekle', 24, YAPI(['', YARI])], ['@1', 'ekle', 26, YAPI(['', INDIR])], ['@2', 'degistir', 55, 'u.fiyat', BIR], ['@2:ödemede', 'degistir', 57, 'u.fiyat', BIR], ['@3', 'degistir', 99, 'return "Satış henüz yazılmadı";', SECSIZ], ['@3:aynı', 'ekle', 99, YAPI([GECERSIZ()])], ['@4', 'ekle', 100, YAPI(['', SESYA, '', YOKKI()])], ['@5', 'ekle', 104, YAPI(['', DUS, KAZAN(), SES(0.8), ...SON])], ['@6', 'degistir', 170, 'u.fiyat * adet', 'birim(p, secili) * adet'], CAL('@7'), UI('@7:satışa', 'kip'), UI('@7:ekmek-4', 'kart_ekmek'), YZ('@7:ekmek+14', 'adet', '3'), UI('@7:sattım', 'al'), UF('@7:altın', 'bakiye')]},
    's8-dogru': {c: ['Tamam! Marketin kendi sunucunda, kasası da sağlam.']},
  },
  dene: {
    1: [['s1-bos', K1(['// Rafı tablodan doldur', '// ...'], ['// Sekme düğmeleri'])], ['s1-rafbos', K1(['// Rafı tablodan doldur'], SEKME())], ['s1-ipucu', IPU], ['s1-hepsi', K1(RAFLA(HUCRE()), SEKME())], ['s1-sekme', K1(DOLU(), ['// Sekme düğmeleri'])], ['s1-ters', DEG(C1, ['tur === tur', 'tur !== tur'])], ['s1-atama', DEG(C1, ['tur === tur', 'tur = tur'])], ['s1-ipucu2', IPU], ['s1-sabit', DEG(C1, ['=== tur)', '=== "yemek")'])], ['s1-tamkimlik', DEG(C1, ['son.slice(4)', 'son'])], ['s1-kesim', DEG(C1, ['slice(4)', 'slice(3)'])],
      ['s1-nokta', DEG(C1, ['URUNLER[id].tur', 'URUNLER.id.tur'])], ['s1-kartsiz', CIK(C1, 'kart(hucre, id);')], ['s1-dagildi', K1(RAFLA(BL(TURU, 'kart(izgara, id);')), SEKME())], ['s1-boysuz', CIK(C1, 'hucre.getCurrent().h(52);')], ['s1-nereye', DEG(C1, ['kart(hucre, id)', 'kart(id)'])], ['s1-tirnak', DEG(C1, ['=== tur)', '=== "tur")'])], ['s1-sifir', DEG(C1, ['son.indexOf("tur_") === 0', 'son.indexOf("tur_")'])], ['s1-duymadi', DEG(C1, ['son.indexOf("tur_") === 0', 'son === "tur_"'])], ['s1-donus', K1(DOLU(), BL('if (son === "tur_silah")', 'ac(c, p, "silah");'))], ['s1-uzunluk', K1(BL('for (var i = 0; i < URUNLER.length; i++)', ...HUCRE()), SEKME())], ['s1-gezilmez', DEG(C1, ['Object.keys(URUNLER).forEach', 'URUNLER.forEach'])],
      ['s1-elle', K1(['var idler = tur === "yemek" ? ["ekmek", "elma", "et"] : ["kilic", "ok", "kalkan"];', '', 'idler.forEach(function (id)', '{', ...IC(HUCRE()), '});'], SEKME())], ['icerde', DEG(C1, ['son.slice(4)', 'son.kes(4)'])], ['s1-dogru', C1]],
    2: [['s2-bos', K2(['ctx.get("secim").label("Bir ürün seç");'], ['// kart'])], ['s2-yazmadi', K2([...YAK, '', YAZI()], [])], ['s2-ipucu', IPU], ['s2-cizgisiz', K2([YAZI()], SEC())], ['s2-yazisiz', K2([...YAK, '', 'ctx.get("secim").label("Bir ürün seç");'], SEC())], ['s2-null', DEG(C2, ['if (cizgi)', 'if (true)'])], ['s2-ipucu2', IPU], ['s2-iki', DEG(C2, ['if (cizgi)', 'if (cizgi && id === secili)'], ['visible(id === secili)', 'visible(true)'])], ['s2-kesmedi', DEG(C2, ['son.slice(5)', 'son'])], ['s2-kesim', DEG(C2, ['slice(5)', 'slice(4)'])],
      ['s2-satir', DEG(C2, ['setString("market_urun", son', 'setString("urun", son'])], ['s2-tirnak', DEG(C2, ['ctx.get("sec_" + id)', 'ctx.get("sec_id")'])], ['s2-ters', DEG(C2, ['visible(id === secili)', 'visible(id !== secili)'])], ['s2-adet', K2([...YAK, '', YAZI()], BL('if (son.indexOf("kart_") === 0)', 'p.getStates().setString("market_urun", son.slice(5));', 'ciz(p);'), ['// bitti'])], ['s2-carpma', DEG(C2, ['u.fiyat * adet', 'u.fiyat'])], ['s2-metin', DEG(C2, ['" x" + adet', '" " + adet'])], ['s2-secimsiz', K2([...YAK, '', 'ctx.get("secim").label(u.ad + " x" + adet + " = " + u.fiyat * adet + " altın");'], SEC())], ['s2-dogru', C2]],
    3: [['s3-eksi', 0], ['s3-ipucu', IPU], ['s3-iptal', 2], ['s3-kapat', 3], ['s3-dogru', 1]],
    4: [['s4-bos', K4(['return "Kasa kapalı";'], [])], ['s4-kasasiz', K4(['return "Kasa henüz kapalı";'])], ['s4-ipucu', IPU], ['s4-bakiye', K4(DORT, [])], ['s4-vermedi', K4(CIK(DORT, VER))], ['s4-tane', K4(DEG(DORT, ['(u.esya, adet)', '(u.esya)']))], ['s4-ipucu2', IPU], ['s4-odemedi', K4(CIK(DORT, ODE()))], ['s4-arti', K4(DEG(DORT, ['"altin", -', '"altin", ']))], ['s4-tekode', K4(DEG(DORT, [ODE(), 'd.add("altin", -u.fiyat);']))], ['s4-ustune', K4(DEG(DORT, [ODE(), 'd.setNumber("altin", u.fiyat * adet);']))], ['s4-sessiz', K4(CIK(DORT, SES()))], ['s4-gecses', K4([...DORT.slice(0, 5), ...SON, SES()])],
      ['s4-denetimsiz', K4(CIK(DORT, YETER()))], ['s4-once', K4([URUNYOK, VER, YETER(), '', ODE(), SES(), ...SON])], ['s4-tekfiyat', K4(DEG(DORT, [YETER(), 'if (d.getNumber("altin") < u.fiyat) return "Altının yetmiyor";']))], ['s4-tam', K4(DEG(DORT, ['") < u', '") <= u']))], ['s4-ters', K4(DEG(DORT, ['") < u', '") > u']))], ['s4-urunsuz', K4(CIK(DORT, URUNYOK))], ['s4-durmadi', K4(DEG(DORT, ['return "Alt', 'u.uyari = "Alt']))], ['s4-nedensiz', K4(DEG(DORT, ['return "Altının yetmiyor"', 'return']))], ['s4-metin', K4(DEG(DORT, ['Altının yetmiyor', 'Para yok']))], ['s4-donuk', K4(DORT, ['ctx.get("bakiye").label("50 altın");'])], ['s4-bakiyemetin', K4(DORT, ['ctx.get("bakiye").label(p.getStates().getNumber("altin"));'])],
      ['s4-kese', K4(DEG(DORT, ['d.getNumber("altin")', 'altin']))], ['s4-esya', K4(DEG(DORT, ['mappet.createItem(u.esya, adet)', 'u.esya, adet']))], ['icerde', K4(DEG(DORT, ['p.playStaticSound', 'p.sesCal']))], ['s4-dogru', C4]],
    5: [['s5-bos', K5([...ESKI5, '// kasa'], {id: KID, sec: SEC5, u: U})], ['s5-kasa', K5(ESKI5, {sec: SEC5, u: U})], ['s5-ipucu', IPU], ['s5-yarim', K5(DEG(KASA5(), [ODE(), 'd.add("altin", -d.getNumber("market_fiyat") * adet);']), {id: KID, sec: SEC5})], ['s5-adet', K5([URUNYOK, YETER(), '', ODE(), VER, SES(), ...SON], {u: U})], ['s5-cok', K5(KASA5('u.fiyat', '!URUNLER.hasOwnProperty(id) || adet < 1'))], ['s5-ipucu2', IPU], ['s5-veya', K5(KASA5('u.fiyat', '!URUNLER.hasOwnProperty(id) || !(adet >= 1 || adet <= 64)'))], ['s5-ve', K5(KASA5('u.fiyat', '!URUNLER.hasOwnProperty(id) && !(adet >= 1 && adet <= 64)'))], ['s5-adetters', K5(KASA5('u.fiyat', '!URUNLER.hasOwnProperty(id) || (adet >= 1 && adet <= 64)'))],
      ['s5-gizli', K5(KASA5('u.fiyat', '!u || !(adet >= 1 && adet <= 64)'))], ['s5-ciz', K5(KASA5(), {u: U})], ['s5-ters', K5(DEG(KASA5(), ['!URUNLER', 'URUNLER']))], ['s5-kimlik', K5(KASA5(), {id: KID})], ['s5-tirnak', K5(DEG(KASA5(), ['hasOwnProperty(id)', 'hasOwnProperty("id")']))], ['s5-durust', K5(KASA5('u.fiyat', '!URUNLER.hasOwnProperty(id) || adet !== 1'))], ['s5-secsiz', K5(CIK(KASA5(), SECSIZ))], ['s5-metin', K5(DEG(KASA5(), ['Geçersiz istek', 'Olmaz']))], ['s5-altmis', K5(DEG(KASA5(), ['<= 64', '< 64']))], ['s5-bir', K5(DEG(KASA5(), ['>= 1', '> 1']))], ['s5-dogru', C5]],
    6: [['s6-bos', K6(...ILK6, 'return "Ekleme yazılmadı";')], ['s6-kayitsiz', K6(...SORU6, ...ILK6, 'return "Ekleme henüz yazılmadı";')], ['s6-ipucu', IPU], ['s6-donus', K6(...SORU6, ...ILK6, ESKI, 'ek[id] = urun;', DEFTER, YUKLE, '', 'return "Ekleme henüz yazılmadı";')], ['s6-yetkisiz', K6('', BOSEL, FIYAT(), '', ...KAYDET)], ['s6-kalici', K6(...SORU6, ESYA, '', 'URUNLER[esya.split(":").pop()] = {', ...KAYIT, ...SON)], ['s6-eskiler', K6(...SORU6, ...DEG(KAYDET, [ESKI, 'var ek = {};']))], ['s6-ipucu2', IPU], ['s6-yazi', K6(...SORU6, ...DEG(KAYDET, ['JSON.stringify(ek)', 'ek']))], ['s6-kendi', K6(...SORU6, ...DEG(KAYDET, ['c.getServer()', 'p']))], ['s6-yukle', K6(...SORU6, ...CIK(KAYDET, YUKLE))], ['s6-deftersiz', K6(...SORU6, ...CIK(KAYDET, DEFTER))],
      ['s6-satir', K6(...SORU6, ...DEG(KAYDET, ['"market_ek"', '"ek"']))], ['s6-nokta', K6(...SORU6, ...ILK6, ESKI, 'ek.id = urun;', DEFTER, YUKLE, ...SON)], ['s6-okumadi', K6(...SORU6, ...ILK6, 'ek[id] = urun;', DEFTER, YUKLE, ...SON)], ['s6-fiyatsiz', K6('', YETKI, BOSEL, '', ...KAYDET)], ['s6-sinir', K6('', YETKI, BOSEL, FIYAT('fiyat < 0 || fiyat > 9999'), '', ...KAYDET)], ['s6-uclar', K6('', YETKI, BOSEL, FIYAT('!(fiyat > 1 && fiyat < 9999)'), '', ...KAYDET)], ['s6-bosel', K6('', YETKI, FIYAT(), '', ...KAYDET)], ['s6-yetkiters', K6('', DEG([YETKI], ['!', ''])[0], BOSEL, FIYAT(), '', ...KAYDET)], ['s6-elters', K6('', YETKI, DEG([BOSEL], ['elde', '!elde'])[0], FIYAT(), '', ...KAYDET)],
      ['s6-parantez', K6('', DEG([YETKI], ['(p)', ''])[0], BOSEL, FIYAT(), '', ...KAYDET)], ['s6-metin', K6('', YETKI, BOSEL, DEG([FIYAT()], ['Geçersiz fiyat', 'Fiyat olmaz'])[0], '', ...KAYDET)], ['s6-dogru', C6]],
    7: [['s7-bos', K7(['return URUNLER[id].fiyat;'], ['return "Satış henüz yazılmadı";', '// satış'], ESKI7)], ['s7-birim', K7(['return URUNLER[id].fiyat;'], SATIS)], ['s7-ipucu', IPU], ['s7-ciz', K7(TAM, ['return "Satış henüz yazılmadı";'], ESKI7)], ['s7-sat', K7(TAM, ['return "Satış henüz yazılmadı";'], {kasa: 'u.fiyat'})], ['s7-kasa', K7(TAM, SATIS, {kasa: 'u.fiyat'})], ['s7-yari', K7([FF, '', INDIR], SATIS)], ['s7-ipucu2', IPU], ['s7-indirim', K7([FF, '', YARI, '', 'return fiyat;'], SATIS)], ['s7-oran', K7(DEG(TAM, ['0.75', '0.25']), SATIS)], ['s7-herkese', K7([FF, '', YARI, '', 'return Math.max(1, Math.floor(fiyat * 0.75));'], SATIS)], ['s7-bedava', K7(DEG(TAM, ['Math.max(1, Math.floor(fiyat * 0.75))', 'Math.floor(fiyat * 0.75)']), SATIS)], ['s7-parantez', K7(DEG(TAM, ['satiyor(p)', 'satiyor']), SATIS)], ['s7-karisti', K7([FF, '', 'if (id === gunUrunu()) fiyat = Math.max(1, Math.floor(fiyat * 0.75));', 'if (satiyor(p)) fiyat = Math.floor(fiyat / 2);', 'return fiyat;'], SATIS)],
      ['s7-parasiz', K7(TAM, CIK(SATIS, KAZAN()))], ['s7-eksiltmedi', K7(TAM, CIK(SATIS, DUS))], ['s7-yokken', K7(TAM, CIK(SATIS, YOKKI()))], ['s7-hepsi', K7(TAM, DEG(SATIS, [') < adet', ') <= adet']))], ['s7-tamfiyat', K7(TAM, DEG(SATIS, [BIR, 'URUNLER[id].fiyat']))], ['s7-eksi', K7(TAM, DEG(SATIS, ['"altin", b', '"altin", -b']))], ['s7-adetsiz', K7(TAM, DEG(SATIS, [BIR + ' * adet', BIR]))], ['s7-metin', K7(TAM, DEG(SATIS, ['Üstünde o kadar yok', 'Yok']))], ['s7-esya', K7(TAM, DEG(SATIS, ['p, esya)', 'p, id)'], ['p, esya, ', 'p, id, ']))], ['s7-secili', K7(TAM, SATIS, {ciz: BIR})], ['s7-kim', K7(DEG(TAM, ['satiyor(p)', 'satiyor()']), SATIS)], ['s7-iki', K7(TAM, SATIS, {ciz: 'birim(secili)'})], ['s7-dogru', C7]],
  },
}));
