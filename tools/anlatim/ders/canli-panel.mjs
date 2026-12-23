// 101. ders: canlı panel. Pencere evde asılı bir tabeladır: yazısı yerinde değişir, ötekilere postacıyı sen yollarsın, tek spiker saati okur, aynı kâğıt iki kez gitmez. Gösterilerin örneği baştan sona bir maç penceresi. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/sendToPlayer/g, 'sendtupleyır'], [/\bslide_up\b/g, 'slayd ap'], [/\bnotify\b/g, 'notifay'], [/\banimate\b/g, 'enimeyt'], [/\btransition\b/g, 'trensişın'], [/\bhover\b/g, 'havır'], [/\bclick\b/g, 'klik'], [/\blabel\b/g, 'leybıl'], [/\bHandler\b/g, 'Hendlır'], [/\bhandler\b/g, 'hendlır'], [/\benabled\b/g, 'ineybıld'], [/\bmain\b/g, 'meyn'], [/\bnull\b/g, 'nal'], [/\btrue\b/g, 'tru'], [/\bfalse\b/g, 'fols'], [/\breturn\b/g, 'ritörn'], [/\bcontinue\b/g, 'kontinyu'], [/\belse\b/g, 'els'], [/\bsonSure\b/g, 'son süre'], [/\btick/g, 'tik']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f));
const P = 'var p = c.getSubject();', S = 'var s = c.getServer().getStates();', LISTE = 'var liste = c.getServer().getAllPlayers();', DON = 'for (var i = 0; i < liste.size(); i++)', OTEKI = 'var ctx = liste.get(i).getUIContext();', YOLLA = 'ctx.sendToPlayer();', GERI = 'return;';
const FIYAT = 'ctx.get("fiyat").label("§6" + s.getNumber("fiyat") + " altın");', SAHIP = 'ctx.get("sahip").label("§7" + s.getString("sahip"));', SURE = 'ctx.get("sure").label("Kalan: " + kalan(c));', MIKTAR = 'var miktar = ctx.getData().getInt("miktar");', BUYUK = 'if (miktar > s.getNumber("fiyat"))', YAZ = 's.setNumber("fiyat", miktar);', KIM = 's.setString("sahip", p.getName());', HERKESE = 'herkese(c);';
/** Açık artırma penceresini açan main: açılmadan önceki işler, yazıları, sonrası */
const PENCERE = (ilk, yazilar, {y = '0.25', son = [], ui = '', dugme = ''} = {}) => F('main(c)', P, S, '', ...ilk, '', `var ui = mappet.createUI(c, "handler").background()${ui};`, 'var kutu = ui.column(4);', '', `kutu.getCurrent().rxy(0.5, ${y}).w(150).anchor(0.5, 0);`, 'kutu.label("§lEski kılıç").h(12);', ...yazilar, 'kutu.trackpad(110).id("miktar").integer().h(18);', `kutu.button("Teklif ver").id("ver")${dugme}.h(18);`, '', 'p.openUI(ui);', ...son);
const BOSTA = (...ids) => ids.map((x) => `kutu.label("").id("${x}").h(12);`), KIMLER = [P, 'var ctx = p.getUIContext();', S, ''], KAPI = (ek = '') => BL(`if (ctx.isClosed() || ctx.getLast() !== "ver"${ek})`, GERI);
const TEKLIF = (ek, ...g) => F('handler(c)', ...KIMLER, ...KAPI(ek), '', MIKTAR, '', ...g), KABUL = (...g) => BL(BUYUK, YAZ, ...g), YENI = BL('if (!s.has("fiyat"))', 's.setNumber("fiyat", 100);');
// 1: yazıyı yerinde değiştir
const K1 = (...g) => ALT(F('yazi(c)', 'return "§6" + c.getServer().getStates().getNumber("fiyat") + " altın";'), PENCERE(YENI, ['kutu.label(yazi(c)).id("fiyat").h(12);']), F('handler(c)', 'var ctx = c.getSubject().getUIContext();', S, '', ...KAPI(), '', MIKTAR, '', ...g)), ETIKET = 'ctx.get("fiyat").label(yazi(c));', B1 = K1(...KABUL()), C1 = K1(...KABUL(ETIKET));
// 2: herkese
const YENI2 = BL('if (!s.has("fiyat"))', 's.setNumber("fiyat", 100);', 's.setString("sahip", "Teklif yok");'), KOR = BL('if (!ctx || !ctx.get("fiyat"))', 'continue;');
const K2 = (...g) => ALT(F('herkese(c)', S, ...g), PENCERE(YENI2, ['kutu.label("§6" + s.getNumber("fiyat") + " altın").id("fiyat").h(12);', 'kutu.label("§7" + s.getString("sahip")).id("sahip").h(12);']), TEKLIF('', ...KABUL(KIM, HERKESE))), GEZ2 = (...g) => [LISTE, '', ...BL(DON, OTEKI, '', ...g)], YAZ2 = [FIYAT, SAHIP, YOLLA];
const B2 = K2('var ctx = c.getSubject().getUIContext();', '', FIYAT, SAHIP), C2 = K2(...GEZ2(...KOR, '', ...YAZ2));
// 4: tek saat
const KALAN = F('kalan(c)', 'var ms = c.getServer().getStates().getNumber("bitis") - Date.now();', '', 'return Math.max(0, Math.ceil(ms / 1000));'), UST = 'var donuyor = false;', BASTAN = BL('if (kalan(c) === 0)', 's.setNumber("fiyat", 100);', 's.setString("sahip", "Teklif yok");', 's.setNumber("bitis", Date.now() + 60000);'), KUR = (n = 19) => `c.scheduleScript(${n}, tazele);`;
const HERKES4 = F('herkese(c)', S, LISTE, 'var bakan = 0;', '', ...BL(DON, OTEKI, '', ...KOR, '', 'bakan++;', FIYAT, SAHIP, SURE, YOLLA), '', 'return bakan;'), BASLAT = (n = 19) => ['', ...BL('if (!donuyor)', 'donuyor = true;', KUR(n))], VAR4 = 'donuyor = herkese(c) > 0;', SUR = (n = 19) => BL('if (donuyor)', KUR(n));
const K4 = (tazele, son = [], ust = UST) => ALT([ust], KALAN, HERKES4, F('tazele(c)', ...tazele), PENCERE(BASTAN, BOSTA('fiyat', 'sahip', 'sure'), {y: '0.2', son: [HERKESE, ...son]}), TEKLIF(' || kalan(c) === 0', ...KABUL(KIM, HERKESE))), B4 = K4([HERKESE]), C4 = K4([VAR4, '', ...SUR()], BASLAT());
// 5: yalnız değişen
const BAKANLAR = F('bakanlar(c)', LISTE, 'var sonuc = [];', '', ...BL(DON, OTEKI, '', ...BL('if (ctx && ctx.get("fiyat"))', 'sonuc.push(ctx);')), '', 'return sonuc;'), HERKES5 = (...ek) => F('herkese(c)', S, ...ek, '', 'bakanlar(c).forEach(function (ctx)', '{', ...IC([FIYAT, SAHIP, SURE, YOLLA]), '});');
const VAR5 = 'donuyor = bakanlar(c).length > 0;', SIMDI = 'var simdi = kalan(c);', FARKLI = 'if (simdi !== sonSure)', TUT = 'sonSure = simdi;', DEGISTI = [SIMDI, '', ...BL(FARKLI, TUT, HERKESE)], SUR5 = (n = 3) => ['', VAR5, '', ...SUR(n)];
const K5 = (tazele, {h = HERKES5(), n = 3} = {}) => ALT([UST, 'var sonSure = -1;'], KALAN, BAKANLAR, h, F('tazele(c)', ...tazele), PENCERE(BASTAN, BOSTA('fiyat', 'sahip', 'sure'), {y: '0.2', son: [HERKESE, ...BASLAT(n)]}), TEKLIF(' || kalan(c) === 0', ...KABUL(KIM, HERKESE))), B5 = K5([HERKESE, ...SUR5()]), C5 = K5([...DEGISTI, ...SUR5()]);
// 6: göze çarpsın
const HERO = (...g) => ['', 'bakanlar(c).forEach(function (o)', '{', ...IC(g), '});'], O6A = 'o.get("fiyat").label("§6" + miktar + " altın");', O6B = 'o.sendToPlayer();', BILDIR = 'o.notify(p.getName() + " " + miktar + " altın verdi");', KAYAR = '.transition("slide_up")', KIPIR = '.hover("pulse")';
const K6 = (ui, dugme, ...g) => ALT(BAKANLAR, PENCERE(YENI, ['kutu.label("§6" + s.getNumber("fiyat") + " altın").id("fiyat").h(12);'], {ui, dugme}), TEKLIF('', ...KABUL(...g))), B6 = K6('', '', ...HERO(O6A, O6B)), C6 = K6(KAYAR, KIPIR, ...HERO(O6A, O6B, BILDIR));
// 7: son saniye
const DUGME = 'ctx.get("ver").enabled(sure > 0);', HERKES7 = (...ek) => F('herkese(c)', S, LISTE, 'var sure = kalan(c);', '', ...BL(DON, OTEKI, '', ...KOR, '', FIYAT, 'ctx.get("sahip").label("§7" + (s.getString("sahip") || "Teklif yok"));', 'ctx.get("sure").label((sure <= 10 ? "§c" : "") + "Kalan: " + sure);', ...ek, YOLLA));
const ILAN = [S, 'var sahip = s.getString("sahip");', '', 'c.send(sahip ? "§aKazanan: " + sahip + ", " + s.getNumber("fiyat") + " altın" : "§7Satılmadı");'], UZAT = BL('if (kalan(c) <= 10)', 's.setNumber("bitis", s.getNumber("bitis") + 10000);'), BITIR = BL('else', 'bitir(c);');
const ACILIS7 = BL('if (!donuyor)', 's.setNumber("fiyat", 100);', 's.setString("sahip", "");', 's.setNumber("bitis", Date.now() + 20000);', '', 'donuyor = true;', KUR()), DON7 = [HERKESE, 'donuyor = kalan(c) > 0;', '', ...SUR()];
const K7 = ({ek = [DUGME], ilan = ILAN, tazele = [...DON7, ...BITIR], kabul = ['', ...UZAT, ''], once = []} = {}) => ALT([UST], KALAN, HERKES7(...ek), F('bitir(c)', ...ilan), F('tazele(c)', ...tazele), PENCERE(ACILIS7, BOSTA('fiyat', 'sahip', 'sure'), {y: '0.2', son: [HERKESE]}), TEKLIF(' || kalan(c) === 0', ...once, ...KABUL(KIM, ...kabul, HERKESE))), B7 = K7({ek: [], ilan: [], tazele: DON7, kabul: []}), C7 = K7();
const DEG = (l, ...cift) => l.map((x) => cift.reduce((y, [a, b]) => y.replace(a, () => b), x));
// ---- Gösterilerin örneği: maç penceresi ----
const PEN = (y, ...ic) => ['', `kutu.getCurrent().rxy(0.5, ${y}).w(150).anchor(0.5, 0);`, 'kutu.label("§lKartallar maçı").h(12);', ...ic, '', 'p.openUI(ui);'], UI_ = 'var ui = mappet.createUI(c, "handler").background();', KUTU_ = 'var kutu = ui.column(4);', GOLB = 'kutu.button("Gol!").id("gol").h(18);', SKORY = 'kutu.label("Gol: " + s.getNumber("gol")).id("skor").h(12);', CTX = 'var ctx = c.getSubject().getUIContext();';
const D1 = ALT(F('main(c)', P, S, UI_.replace('.background()', ''), KUTU_, ...DEG(PEN('0.25', SKORY.replace('.h(12)', '.background(0xaa000000).h(12)'), 'kutu.textbox("", 16).id("tahmin").h(18);', GOLB), ['maçı")', 'maçı").background(0xaa000000)'])), F('handler(c)', CTX, S, '', 'if (ctx.isClosed() || ctx.getLast() !== "gol") return;', '', 's.add("gol", 1);'));
const YAZI2 = 'var yazi = "Gol: " + c.getServer().getStates().getNumber("gol");', D2 = (...g) => ALT(F('duyur(c)', YAZI2, ...g), F('main(c)', P, S, UI_, KUTU_, ...PEN('0.25', SKORY, GOLB)), F('handler(c)', CTX, S, '', 'if (ctx.isClosed() || ctx.getLast() !== "gol") return;', '', 's.add("gol", 1);', 'duyur(c);')), D2A = D2(CTX, '', 'ctx.get("skor").label(yazi);'), D2D = D2(LISTE, '', ...BL(DON, OTEKI, '', 'if (!ctx || !ctx.get("skor")) return;', '', 'ctx.get("skor").label(yazi);', YOLLA));
const KALAN_ = F('kalan(c)', 'var ms = c.getServer().getStates().getNumber("duduk") - Date.now();', '', 'return Math.max(0, Math.ceil(ms / 1000));');
const D4 = ALT(['var spiker = false;'], F('anons(c)', 'duyur(c);', 'c.scheduleScript(19, anons);'), F('main(c)', P, S, UI_, KUTU_, '', 'if (!s.has("duduk")) s.setNumber("duduk", Date.now() + 90000);', ...PEN('0.25', 'kutu.label("").id("saat").h(12);', 'kutu.button("Çık").id("cik").h(18);'), '', 'duyur(c);', 'c.scheduleScript(19, anons);'), F('handler(c)', P, '', 'if (p.getUIContext().getLast() === "cik") p.closeUI();'), ['// ---- Hazır parçalar ----'], KALAN_,
  F('duyur(c)', LISTE, 'var bakan = 0;', '', ...BL(DON, OTEKI, '', 'if (!ctx || !ctx.get("saat")) continue;', '', 'bakan++;', 'ctx.get("saat").label("Düdüğe kalan: " + kalan(c));', YOLLA), '', 'return bakan;'));
const D5 = ALT(['var sonIsik = "";'], F('bak(c)', 'duyur(c);', '', 'if (c.getSubject().getUIContext()) c.scheduleScript(3, bak);'), F('main(c)', P, 'var ui = mappet.createUI(c, "handler");', KUTU_, '', 'kutu.getCurrent().rxy(0.5, 0.2).w(150).anchor(0.5, 0);', 'kutu.label("§lStadyum ışıkları").background(0xaa000000).h(12);', 'kutu.label("").id("isik").background(0xaa000000).h(12);', '', 'p.openUI(ui);', 'bak(c);'), F('handler(c)'), ['// ---- Hazır parçalar ----'], F('isik(c)', 'var saat = c.getWorld().getTime() % 24000;', '', 'return saat > 12500 ? "§eIşıklar: açık" : "§7Işıklar: kapalı";'), F('duyur(c)', CTX, '', 'if (!ctx) return;', '', 'ctx.get("isik").label(isik(c));', YOLLA));
const D6 = ALT(F('main(c)', P, S, UI_, KUTU_, ...PEN('0.25', SKORY, GOLB)), F('handler(c)', CTX, S, '', 'if (ctx.isClosed() || ctx.getLast() !== "gol") return;', '', 's.add("gol", 1);', '', 'izleyen(c).forEach(function (o)', '{', '    o.get("skor").label("Gol: " + s.getNumber("gol"));', '    o.sendToPlayer();', '});'), ['// ---- Hazır parça ----'], F('izleyen(c)', LISTE, 'var sonuc = [];', '', ...BL(DON, OTEKI, '', 'if (ctx && ctx.get("skor")) sonuc.push(ctx);'), '', 'return sonuc;'));
const UZA = 's.add("duduk", 2000);', D7 = (uza = [UZA, ''], ic = []) => ALT(F('anons(c)', 'duyur(c);', '', 'if (kalan(c) > 0) c.scheduleScript(19, anons);'), F('handler(c)', CTX, S, '', 'if (ctx.isClosed()) return;', '', ...uza, ...BL('if (ctx.getLast() === "gol")', 's.add("gol", 1);', ...ic), '', 'duyur(c);'), F('main(c)', P, S, UI_, KUTU_, '', 's.setNumber("duduk", Date.now() + 4000);', ...PEN('0.25', 'kutu.label("").id("saat").h(12);', GOLB, 'kutu.button("Kaçtı").id("kacti").h(18);'), '', 'anons(c);'), ['// ---- Hazır parçalar ----'], F('dudukCal(c)', 'c.send("§aDüüüt! Maç bitti, gol: " + c.getServer().getStates().getNumber("gol"));', 'c.getSubject().closeUI();'), KALAN_, F('duyur(c)', CTX, '', 'if (!ctx) return;', '', 'ctx.get("saat").label("Düdüğe kalan: " + kalan(c));', YOLLA));
// ---- Dünyalar: adımların ortam satırlarıyla aynı ----
const EV = ['Ece', 'Kaan'], PK = (n, ek = {}) => ({oyuncular: EV, kontrol: ['paket'], paketler: n, ...ek}), ECE = ['Ece 150 versin', {miktar: 150, ver: 2}, 'ver', 'Ece'], KAAN = ['Kaan 200 versin', {miktar: 200, ver: 2}, 'ver', 'Kaan'], O4 = PK([ECE, KAAN]), O5 = PK([ECE], {oyuncular: ['Ece'], paketSay: true}), O6 = PK([ECE, ['Ece 180 versin', {miktar: 180, ver: 3}, 'ver', 'Ece']], {oyuncular: ['Ece']});
const OM = PK([['Ece gol atsın', {}, 'gol', 'Ece']]), OS = PK(EV.flatMap((a) => [[`${a} baksın`, {}, 'bak', a], [`${a} çıksın`, {}, 'cik', a]]), {paketSay: true}), OI = {paketSay: true, kontrol: ['gece']};
// ---- Kısa yollar. DCAL: kendini yeniden kuran scripti çalıştırır; 'tikla' ileriye bırakılan işi 6 sn bekler, sıradaki düğmeler gecikirdi ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], DEFT = (z) => [z, 'fare', 'defter'], CAL = (z) => [z, 'tikla', 'calistir'], DCAL = (z) => [[z, 'fare', 'calistir'], [z, 'sohbet']], UI = (z, id) => [z, 'panelbas', 'ui/' + id], YZ = (z, id, m, sil) => [z, 'panelyaz', 'ui/' + id, m, sil], UF = (z, id) => [z, 'fare', 'panel:ui/' + id], KAP = (z) => [z, 'panelbas', 'ui-kapat'], PAK = (z, n) => [z, 'panelbas', 'paket/' + n], YAPI = (l) => IC(l).join('\n'), VER = (z, z2) => [YZ(z, 'miktar', '900', 3), UI(z2, 'ver')];
// ---- Tahta: x artı sol, x eksi sağ taraftır ----
const D3 = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; }, BOS = [...D3('air', -14, 64, -4, 14, 74, 24), ...D3('grass', -10, 63, -4, 11, 63, 16)];
const B = (y, yazi, r, an, son, punto = 140) => ({t: 'buyuk', x: 0, w: 1920, y, yazi, punto, r, an, ...(son ? {son} : {})}), ALTA = (y, l, punto) => l.map(([yazi, r, an], i) => B(y, yazi, r, an, l[i + 1]?.[2], punto)), KUTU = (x, y, boy, ad, r, an, deger) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger}), KART = (x, y, w, yazi, r, an, son, punto = 76) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi].flat(), ...(son ? {son} : {})});
const KAGIT = (x, y, w, baslik, isler, an) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, olcek: 0.62, ...o}), TOP = (an, x, y, z, n = 14, d = 0.4, ad = 'happyVillager') => [an, ad, x, y, z, n, d, 0], KISI = (tur, x, z, yon, o) => ({tur, x, z, yon, ...o});
/** Stadyum: iki tribün, ortada kale; top beyaz yün */
const TRIBUN = [...D3('planks', 4, 64, 7, 8, 64, 9), ...D3('planks', 4, 65, 8, 8, 65, 9), ...D3('planks', -7, 64, 7, -3, 64, 9), ...D3('planks', -7, 65, 8, -3, 65, 9)], KALE = [...D3('quartz_block', -1, 64, 9, -1, 66, 9), ...D3('quartz_block', 2, 64, 9, 2, 66, 9), ...D3('quartz_block', 0, 66, 9, 1, 66, 9)], HAVA = (l) => l.map(([, x, y, z]) => ['air', x, y, z]), STAD = [...BOS, ...TRIBUN, ...KALE], TOP_ = (z, eski) => [...(eski ? [['air', 0, 64, eski]] : []), ['wool', 0, 64, z, 0]], ON = [[0, 0.5, -0.6, 0, 4, 2.2]];
const TABELA = (l, x = 800, w = 320) => l.map(([yazi, r, an], i) => KART(x, 106, w, yazi, r, an, l[i + 1]?.[2], 60));
/** Üç ev: arka duvarındaki yün evdeki tabeladır */
const EVI = (x, m) => [...D3('planks', x, 64, 9, x + 3, 68, 9), ...D3('planks', x, 64, 7, x, 66, 9), ...D3('planks', x + 3, 64, 7, x + 3, 66, 9), ...D3('planks', x, 67, 8, x, 67, 8), ...D3('planks', x + 3, 67, 8, x + 3, 67, 8), ...TAB(x, m)], TAB = (x, m) => (m === null ? D3('planks', x + 1, 66, 9, x + 2, 67, 9) : D3('wool', x + 1, 66, 9, x + 2, 67, 9, m)), EVLER = [...BOS, ...EVI(4, 14), ...EVI(-1, 14), ...EVI(-6, 14), ...D3('gravel', -7, 63, 5, 8, 63, 5)];
// ---- Denenecek yanlışların kısa yazılışı ----
const IPU = [['ipucu']];
const E1 = (yeni) => K1(...KABUL(yeni)), G2 = (kosul, ...g) => K2(...GEZ2(...BL(kosul, 'continue;'), '', ...(g.length ? g : YAZ2))), S6 = (...g) => K6(KAYAR, KIPIR, ...HERO(O6A, O6B, ...g)), H4 = (...g) => K4(g, BASLAT());
const DENE = {
  1: [['s1-bos', B1], ['s1-yeniden', E1('main(c);')], ['s1-kimlik', E1('ctx.get("Fiyat").label(yazi(c));')], ['s1-ipucu', IPU], ['s1-disarida', K1(...KABUL(), '', 'ctx.get("fiyat").label("§6" + miktar + " altın");')], ['s1-once', K1(...BL(BUYUK, ETIKET, YAZ))], ['s1-tirnak', E1('ctx.get("fiyat").label("yazi(c)");')], ['s1-parantez', E1('ctx.get("fiyat").label(yazi);')], ['s1-ipucu2', IPU],
    ['s1-verilmedi', E1('ctx.get("fiyat").label(yazi());')], ['s1-metin', E1('ctx.get("fiyat").label(miktar);')], ['s1-ui', E1('kutu.get("fiyat").label(yazi(c));')], ['s1-bulmadi', E1('ctx.label(yazi(c));')], ['s1-kutu', E1('ctx.get("miktar").label(yazi(c));')], ['s1-tirnaksiz', E1('ctx.get(fiyat).label(yazi(c));')], ['s1-dogru', K1(...BL('if (miktar <= s.getNumber("fiyat"))', GERI), '', YAZ, 'ctx.get("fiyat").label("§6" + miktar + " altın");')]],
  2: [['s2-bos', B2], ['s2-yolla', G2('if (!ctx || !ctx.get("fiyat"))', FIYAT, SAHIP)], ['s2-null', K2(...GEZ2(...YAZ2))], ['s2-ipucu', IPU], ['s2-baska', G2('if (!ctx)')], ['s2-sira', G2('if (!ctx.get("fiyat") || !ctx)')], ['s2-ve', G2('if (!ctx && !ctx.get("fiyat"))')], ['s2-return', K2(...GEZ2(...BL('if (!ctx || !ctx.get("fiyat"))', GERI), '', ...YAZ2))], ['s2-ipucu2', IPU],
    ['s2-ayni', DEG(C2, ['liste.get(i).getUIContext()', 'c.getSubject().getUIContext()'])], ['s2-disarida', K2(...GEZ2(...KOR, '', FIYAT, SAHIP), '', YOLLA)], ['s2-sahip', G2('if (!ctx || !ctx.get("fiyat"))', FIYAT, YOLLA)], ['s2-once', G2('if (!ctx || !ctx.get("fiyat"))', YOLLA, FIYAT, SAHIP)], ['s2-tasma', DEG(C2, ['i < liste', 'i <= liste'])], ['s2-ters', G2('if (ctx && ctx.get("fiyat"))')], 
    ['s2-dogru', K2(...GEZ2(...BL('if (ctx && ctx.get("fiyat"))', ...YAZ2)))]],
  3: [['s3-acilir', 0], ['s3-ipucu', IPU], ['s3-zorla', 1], ['s3-kuyruk', 3], ['s3-dogru', 2]],
  4: [['s4-bos', B4], ['s4-durdu', K4([HERKESE], BASLAT())], ['s4-baslamadi', K4([VAR4, '', ...SUR()])], ['s4-ipucu', IPU], ['s4-cok', K4([VAR4, '', ...SUR()], ['', KUR()])], ['s4-bitmez', H4(HERKESE, KUR())], ['s4-false', H4(...BL('if (herkese(c) > 0)', KUR()))], ['s4-true', K4([VAR4, '', ...SUR()], ['', ...BL('if (!donuyor)', KUR())])], ['s4-ipucu2', IPU],
    ['s4-cagirdi', K4([VAR4, '', ...SUR()], ['', ...BL('if (!donuyor)', 'donuyor = true;', 'c.scheduleScript(19, tazele(c));')])], ['s4-ters', K4([VAR4, '', ...SUR()], ['', ...BL('if (donuyor)', 'donuyor = true;', KUR())])], ['s4-tersi', H4('donuyor = herkese(c) === 0;', '', ...SUR())], ['s4-main', H4(VAR4, '', ...BL('if (donuyor)', 'c.scheduleScript(19, main);'))], 
    ['s4-var', K4(['var donuyor = herkese(c) > 0;', '', ...SUR()], BASLAT())], ['s4-dogru', H4(...BL('if (herkese(c) === 0)', 'donuyor = false;', GERI), '', KUR())]],
  5: [['s5-bos', B5], ['s5-yazmadi', K5([SIMDI, '', ...BL(FARKLI, HERKESE), ...SUR5()])], ['s5-ipucu', IPU], ['s5-seyrek', K5([HERKESE, ...SUR5(39)], {n: 39})], ['s5-ters', K5([SIMDI, '', ...BL('if (simdi === sonSure)', TUT, HERKESE), ...SUR5()])], ['s5-icinde', K5([SIMDI, '', ...BL(FARKLI, TUT, HERKESE, VAR5, ...SUR(3))])], ['s5-hic', K5([SIMDI, '', ...BL(FARKLI, TUT), ...SUR5()])], ['s5-ipucu2', IPU], ['s5-once', K5([SIMDI, TUT, '', ...BL(FARKLI, HERKESE), ...SUR5()])],
    ['s5-herkes', K5([HERKESE, ...SUR5()], {h: HERKES5('', SIMDI, ...BL('if (simdi === sonSure)', GERI), TUT)})], ['s5-var', K5([SIMDI, '', ...BL(FARKLI, 'var sonSure = simdi;', HERKESE), ...SUR5()])], ['s5-disarida', K5([SIMDI, '', ...BL(FARKLI, TUT), '', HERKESE, ...SUR5()])], ['s5-dogru', K5([...BL('if (kalan(c) !== sonSure)', HERKESE, 'sonSure = kalan(c);'), ...SUR5()])]],
  6: [['s6-bos', B6], ['s6-dugme', K6(KAYAR, '', ...HERO(O6A, O6B, BILDIR))], ['s6-gecis', K6('', KIPIR, ...HERO(O6A, O6B, BILDIR))], ['s6-ipucu', IPU], ['s6-animate', K6(KAYAR, '.animate("pulse")', ...HERO(O6A, O6B, BILDIR))], ['s6-bildirim', K6(KAYAR, KIPIR, ...HERO(O6A, O6B))], ['s6-yalniz', S6(BILDIR.replace('o.', 'ctx.'))], ['s6-ipucu2', IPU], ['s6-disarida', K6(KAYAR, KIPIR, ...HERO(O6A, O6B), '', BILDIR.replace('o.', 'ctx.'))],
    ['s6-oynat', S6('o.get("fiyat").animate("pulse");')], ['s6-iki', K6(KAYAR, KIPIR, BILDIR.replace('o.', 'ctx.'), ...HERO(O6A, O6B, BILDIR))], ['s6-kisi', S6(BILDIR.replace('o.', 'p.'))], ['s6-sohbet', S6(BILDIR.replace('o.notify', 'p.send'))], ['s6-ad', S6('o.notify(miktar + " altın verdi");')], ['s6-harf', K6('.transition("slideup")', KIPIR, ...HERO(O6A, O6B, BILDIR))], ['s6-kutuda', DEG(K6('', KIPIR, ...HERO(O6A, O6B, BILDIR)), ['anchor(0.5, 0)', 'anchor(0.5, 0).transition("slide_up")'])],
    ['s6-dogru', K6('.transition("slide_up", 400)', KIPIR, ...HERO(O6A, O6B, 'o.notify("§e" + p.getName() + " §f" + miktar + " altın verdi", 0xffaa00, 5000);'))]],
  7: [['s7-bos', B7], ['s7-uzatmadi', K7({kabul: []})], ['s7-hep', K7({kabul: ['s.setNumber("bitis", s.getNumber("bitis") + 10000);']})], ['s7-dusuk', K7({kabul: [], once: [...UZAT, '']})], ['s7-ipucu', IPU], ['s7-birim', K7({kabul: DEG(UZAT, ['10000', '10'])})], ['s7-simdi', K7({kabul: DEG(UZAT, ['s.getNumber("bitis") +', 'Date.now() +'])})], ['s7-on', K7({kabul: DEG(UZAT, ['<= 10', '< 10'])})], ['s7-cagirmadi', K7({tazele: DON7})], ['s7-ipucu2', IPU],
    ['s7-ilanbos', K7({ilan: []})], ['s7-cok', K7({tazele: [...DON7, '', 'bitir(c);']})], ['s7-dugme', K7({ek: []})], ['s7-kapali', K7({ek: ['ctx.get("ver").enabled(false);']})], ['s7-satilmadi', K7({ilan: [S, '', 'c.send("§aKazanan: " + s.getString("sahip") + ", " + s.getNumber("fiyat") + " altın");']})], ['s7-metin', K7({ilan: [S, 'var sahip = s.getString("sahip");', '', 'c.send(sahip ? "Kazanan: " + sahip : "Satılmadı");']})], 
    ['s7-dogru', K7({kabul: ['', ...BL('if (s.getNumber("bitis") - Date.now() <= 10000)', 's.add("bitis", 10000);'), '']})]],
};

export default ders(oku({
  slug: 'canli-panel', no: 101, seviye: 'zor', baslik: 'Canlı panel',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 4, kod: C4, ortam: O4, duzen: 'oyun', on: 1.2, art: 0.9, c: [
      'Bir açık artırma penceresi. Saati kendi kendine iniyor.',
      ['Ece yüz elli veriyor. Kaan iki yüz! Hiçbir şeye basmadım, ama benim ekranım da değişti.', null, 0.3],
    ], i: [...DCAL(8), UF('@0:saati', 'sure'), PAK('@1:yüz', 0), UF('@1:veriyor', 'fiyat'), PAK('@1:iki', 1), UF('@1:hiçbir', 'fiyat'), ['@1:değişti', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 6, kod: C6, ortam: O6, duzen: 'oyun', on: 0.9, art: 1.2, c: [
      'Bu da kayarak geliyor. Teklif gelince köşeden haber veriyor.',
      ['Hepsini bugün sen yazacaksın.', null, 0.3],
    ], i: [CAL(2), PAK('@0:gelince', 0), ['@1:sen', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen ders bir soruyla bitti. Ece bir şey yapınca, senin açık pencerene kim haber verecek?',
      'Bugün pencereyi kapatmadan değiştirecek, herkese aynı anda yollayacaksın. Tek saat hepsine yetecek, boşuna kâğıt gitmeyecek.',
    ], perde: {gorsel: GIRIS(101, 'Zor', 'Canlı panel', [['Kapatmadan değiştir', '@1:pencereyi'], ['Herkes aynı anda görsün', '@1:herkese'], ['Tek saat, bütün pencereler', '@1:tek'], ['Boşuna yollama', '@1:boşuna']])}},
    // ---- 1: yerinde değiştir ----
    {ad: 'stadyum', kisim: 'anlat', bolum: 'Tabeladaki sayı', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Gol oldu, skor değişecek. Stadyumu yıkıp baştan yapar mısın?',
      'Seyirci ayakta kalır, elindeki kurabiye de gider!',
      'Yapmazsın. Tabeladaki sayıyı değiştirirsin, o kadar.',
      'Pencere de öyle bir tabela. Açık kalsın, sen yalnız içindeki yazıyı değiştir.',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 690, 'Stadyum', {bak: ON, canlilar: [KISI('player', 0.5, 4.6, 0, {bit: '@0:stadyumu', yol: [[0, 1.6, 3], [16, 0.5, 4.6]]}), ...[[6.6, 7.5, 'cookie'], [4.8, 7.5], [-3.8, 7.5, 'cookie'], [-5.6, 7.5]].flatMap(([x, z, el], i) => [KISI(i % 2 ? 'villager' : 'player', x, z, 180, {y: 65, el, bit: '@0:yıkıp', salla: ['@0:gol', '@0:oldu']}), KISI(i % 2 ? 'villager' : 'player', x, z, 180, {bas: '@0:yıkıp', bit: '@2', salla: ['@1:ayakta', '@1:gider']}), KISI(i % 2 ? 'villager' : 'player', x, z, 180, {y: 65, el, bas: '@2', salla: ['@2:sayıyı', '@3:açık', '@3:değiştir']})])],
        ek: [[0, [...STAD, ...TOP_(5)]], [16, TOP_(7, 5)], [22, TOP_(8, 7)], ['@0:yıkıp', HAVA([...TRIBUN, ...KALE])], ['@2', [...TRIBUN, ...KALE]]],
        parcacik: [TOP(22, 0.5, 65.4, 7.5, 20, 0.6), TOP('@0:yıkıp', 6, 65, 7, 40, 1.2, 'largesmoke'), TOP('@0:yıkıp', -5, 65, 7, 40, 1.2, 'largesmoke'), TOP('@0:yıkıp+4', 0.5, 65, 8, 30, 1, 'largesmoke'), TOP('@1:gider', 6.6, 66.2, 7, 8, 0.3, 'angryVillager'), TOP('@1:gider', -3.8, 66.2, 7, 8, 0.3, 'angryVillager'), TOP('@2:sayıyı', 0.5, 68, 8, 20, 0.8)]}),
      ...TABELA([['0 - 0', 'sari', 8], ['1 - 0', 'yesil', '@2:sayıyı']]), ...ALTA(800, [['Gol!', 'yesil', 8], ['Stadyumu yıkmak mı?', 'pembe', '@0:stadyumu'], ['Oturduğu yer de gitti', 'pembe', '@1'], ['Yalnız sayı değişir', 'yesil', '@2'], ['Pencere açık kalır', 'mavi', '@3:açık']], 150),
    ]}},
    {ad: 'skor', gosteri: true, adim: 1, kod: D1, ortam: {defterGoster: true}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Maç pencerem. Tahminimi yazıyorum, sonra gol!',
      ['Defterde gol bir, pencerede sıfır. Çünkü pencere deftere bakmaz.', null, 0.3],
      ['Baştan açmayı deneyeyim.', null, 0.2],
      ['Tahmin, gol! Skor düzeldi. Ama yazdığım tahmin uçtu, stadyumu yıktım!', null, 0.2],
      ['Onun yerine get, yazıyı kimliğiyle buluyor. label da değiştiriyor.', null, 0.2],
      ['Tahmin, gol! Sayı döndü, tahminim yerinde.', null, 0.4],
    ], i: [CAL('@0'), YZ('@0:tahminimi', 'tahmin', '3-0'), UI('@0:gol', 'gol'), DEFT('@1:defterde'), UF('@1:sıfır', 'skor'), ['@2:açmayı', 'ekle', 24, '    main(c);'], CAL('@2!-6'), YZ('@3', 'tahmin', '3-0'), UI('@3:gol+16', 'gol'), UF('@3:düzeldi', 'skor'), UF('@3:uçtu', 'tahmin'), ['@4:get', 'degistir', 25, 'main(c);', 'ctx.get("skor").label("Gol: " + s.getNumber("gol"));'], CAL('@5'), YZ('@5:tahmin+16', 'tahmin', '3-0'), UI('@5:gol+30', 'gol'), UF('@5:döndü+20', 'skor'), UF('@5:yerinde+20', 'tahmin')]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Çalıştır, yüz yirmi yazıp teklif ver. Fiyat kıpırdamıyor.',
      'Sonra deftere yazan satırın altında, fiyat yazısını değiştir. En üstteki yazi fonksiyonu yeni metni sana verir.',
    ], i: [['@0:çalıştır', 'fare', 'calistir'], ['@1:deftere', 'isaret', '42:s.setNumber("fiyat", miktar);'], ['@1:üstteki', 'fare', '1:yazi(c)']]},
    // ---- 2: herkese ----
    {ad: 'evler', bolum: 'Başkası teklif verince', gosteri: true, adim: 2, kod: B2, ortam: O4, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Pencere oyuncunun evinde durur, hatırlarsın. Üç evde üç tabela var.',
      'Ece teklif verince, postacı yeni yazıyı yalnız ona götürür. Ötekiler eski fiyata bakar.',
      'Onlara postacıyı sen yollarsın. Ama her kapıyı körlemesine çalma.',
      'Birinin evinde hiç pencere yok. Öteki markette geziyor, onun penceresi başka. İki soru sor, sonra yolla.',
    ], perde: {gorsel: [
      OYUN(310, 40, 1300, 690, 'Üç ev', {bak: [[0, 0.5, 0.2, 0, 6, 2.6]], canlilar: [KISI('player', 6, 7.2, 180, {ad: 'Ece', salla: ['@0:oyuncunun', '@1:ece', '@1:teklif']}), KISI('player', 1, 7.2, 180, {ad: 'Sen', salla: ['@1:ötekiler', '@2:onlara']}), KISI('player', -4, 7.2, 180, {ad: 'Kaan', salla: ['@1:eski', '@3:öteki']}), KISI('villager', 8.6, 4.4, 90, {ad: 'Postacı', el: 'paper', yol: [[0, -1.2, 4.2], ['@1:postacı', -1.2, 4.2], ['@1:ona', 3.3, 4.6], ['@1:ötekiler', 3.3, 4.6], ['@2', -1.2, 4.2], ['@2:her', -1.2, 4.2], ['@3:öteki', -3.9, 4.2]]})],
        ek: [[0, EVLER], ['@1:ona', TAB(4, 5)], ['@2:sen', TAB(-1, 5)], ['@3:birinin', TAB(-1, null)], ['@3:öteki', TAB(-6, 11)]], parcacik: [TOP('@1:ona', 6, 67, 8, 20, 0.6), TOP('@1:eski', 1, 66.4, 8, 8, 0.4, 'angryVillager'), TOP('@1:eski', -4, 66.4, 8, 8, 0.4, 'angryVillager'), TOP('@2:sen', 1, 67, 8, 20, 0.6), TOP('@3:birinin', 1, 66, 8, 14, 0.5, 'cloud'), TOP('@3:öteki', -4, 66.4, 8, 14, 0.5, 'cloud')]}),
      ...ALTA(790, [['Üç evde üç tabela', 'mavi', 8], ['Yalnız basana gider', 'turuncu', '@1:postacı'], ['Ötekiler eskisine bakar', 'pembe', '@1:ötekiler'], ['Onlara sen yolla', 'yesil', '@2'], ['Penceresi var mı?', 'sari', '@3'], ['Bu pencere mi?', 'mor', '@3:öteki']], 140).map((x, i) => (i === 5 ? {...x, son: '@3:iki'} : x)), KART(330, 800, 1260, 'if (!ctx || !ctx.get("fiyat"))', 'yesil', '@3:iki', undefined, 66),
    ]}},
    {ad: 'yayin', gosteri: true, adim: 2, kod: D2A, ortam: OM, duzen: 'esit', on: 0.5, art: 1, c: [
      'Maç açık. Ece gol atıyor, bende hâlâ sıfır!',
      ['Kod yalnız basanın penceresini buluyor. Bütün oyuncuların listesini alıp geziyorum.', null, 0.2],
      ['Her birinin penceresini bul, yazısını değiştir. sendToPlayer da postacıyı ona yollar.', null, 0.2],
      ['Ece yine atıyor, bende değişti! Ben de atayım. Hata! Kaan’ın penceresi yok, boş kutuya soru sordum.', null, 0.3],
      ['İki soru. Pencere var mı, içinde skor var mı? Yoksa continue, sıradakine geç.', null, 0.2],
      ['Ece attı, ben de gördüm. Hata yok!', null, 0.4],
    ], i: [CAL('@0'), PAK('@0:gol', 0), UF('@0:sıfır', 'skor'), ['@1:basanın', 'fare', '4:getSubject'], ['@1:bütün', 'degistir', 4, CTX, LISTE], ['@1:geziyorum', 'ekle', 5, YAPI([DON, '{', '    ' + OTEKI, ''])], ['@2:yazısını', 'degistir', 10, '    ctx.get("skor")', '        ctx.get("skor")'], ['@2:sendToPlayer', 'ekle', 10, YAPI(['    ' + YOLLA, '}'])], CAL('@3'), PAK('@3:atıyor', 0), UF('@3:değişti', 'skor'), UI('@3:atayım', 'gol'), ['@3:hata+12', 'fare', 'hata'], ['@3:boş', 'fare', '10:ctx.get'], ['@4:pencere', 'ekle', 8, '\n        if (!ctx || !ctx.get("skor")) continue;'], CAL('@5'), PAK('@5:attı', 0), UF('@5:gördüm', 'skor'), ['@5:yok', 'kutla', 'oyun']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. herkese fonksiyonu bütün oyuncuları gezsin, uygun olmayanı atlasın. Kalanın fiyat ve sahip yazısını değiştirip yollasın.',
      'Alttaki Ece ve Kaan düğmeleriyle dene. Fiyat takılırsa dünyayı sıfırla, yeniden çalıştır.',
    ], i: [['@0:herkese', 'isaret', '4:var ctx = c.getSubject().getUIContext();', '@1'], ['@1:ece', 'fare', 'panel:paket/0'], ['@1:sıfırla', 'fare', 'panel:sifirla']]},
    {ad: 'dokun', bolum: 'Küçük bir soru', gosteri: true, adim: 2, kod: D2D, ortam: {...OM, sira: 2}, duzen: 'kod', on: 0.4, c: [
      'Küçük bir soru. Ben pencereyi kapattım. Ece ile Kaan maçı izliyor, ama gol olunca ikisinin de ekranı değişmiyor. Suçlu hangi satır? Üstüne dokun.',
    ], i: [['@0:gol', 'fare', '1:duyur'], ['@0:suçlu', 'fare', '6:for']],
      dokun: {dogru: ['10:if (!ctx || !ctx.get("skor")) return;'], yakin: ['8:var ctx', '6:for (var i', '13:ctx.sendToPlayer'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    // ---- 3: kapattı ----
    {ad: 'soru', bolum: 'Pencereyi kapattı', soru: 3, duzen: 'soru', c: ['Bir soru daha. Ece fiyata bakıp Esc’e bastı. Az sonra Kaan teklif verdi, kodun herkesi gezerken Ece’ye geldi. Ne olmalı?']},
    // ---- 4: tek saat ----
    {ad: 'firin', bolum: 'Canlı saat', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Sıra saatte. Fırına kek koydun, altmış saniye. Bir, iki, üç diye sayarken kapı çaldı. Kaçta kalmıştın?',
      'Sayma, hesapla. Kâğıda bitiş anını yaz. Her bakışta, bitişten şimdiyi çıkar. Araya ne girerse girsin doğru.',
    ], perde: {gorsel: [
      OYUN(330, 40, 640, 690, 'Mutfak', {bak: [[0, 0.3, 0, 0, 8, 2]], canlilar: [KISI('villager', -1.2, 5.6, 170, {ad: 'Aşçı', salla: ['@0:bir', '@0:iki', '@0:üç', '@1:yaz', '@1:çıkar']}), KISI('player', -3.6, 5, 90, {ad: 'Postacı', el: 'paper', bas: '@0:kapı', bit: '@1', yol: [['@0:kapı', -4.4, 4.6], ['@0:kapı+16', -2.5, 5]], salla: ['@0:kapı+18']})],
        ek: [[0, [...BOS, ...D3('stone', -6, 63, 3, 6, 63, 9), ...D3('planks', -4, 64, 8, 5, 67, 8), ['furnace', 1, 64, 7], ['furnace', 0, 64, 7], ['crafting_table', 2, 64, 7], ['cake', 2, 65, 7]]], ['@0:kek', [['air', 2, 65, 7], ['lit_furnace', 1, 64, 7], ['lit_furnace', 0, 64, 7]]]], parcacik: [TOP('@0:kek', 1, 65.4, 6.6, 16, 0.4, 'largesmoke'), TOP('@0:kapı', -2, 66.6, 5, 10, 0.4, 'angryVillager'), TOP('@1:doğru', 0.5, 66.4, 5, 20, 0.5)]}),
      KUTU(1000, 190, 280, 'sayan', 'pembe', '@0:altmış', [['@0:altmış', '60'], ['@0:bir', '59'], ['@0:iki', '58'], ['@0:üç', '57'], ['@0:kaçta', '??']]), KUTU(1310, 190, 280, 'çıkaran', 'yesil', '@1', [['@1', '52'], ['@1:kâğıda', '50'], ['@1:bakışta', '46'], ['@1:araya', '42']]),
      ...ALTA(800, [['Fırında kek, 60 saniye', 'mavi', 8], ['Kapı çaldı, şaşırdın', 'pembe', '@0:kapı'], ['Bitiş anını yaz', 'sari', '@1']], 140).map((x, i) => (i === 2 ? {...x, son: '@1:bitişten'} : x)), KART(330, 800, 1260, 'kalan = bitis - Date.now()', 'yesil', '@1:bitişten', undefined, 76),
    ]}},
    {ad: 'spiker', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Kalan süreyi biri okumalı, stadyumun spikeri gibi. Bütün seyirciye tek spiker yeter.',
      'Her gelen yeni bir spiker çağırırsa, üç hoparlör birden bağırır!',
      'Kapıya bir levha as. Spiker iş başında mı? Değilse çağır, levhayı çevir.',
      'Herkes gidince spiker de gider, levhayı geri çevirir. Unutursa, yarın onu kimse çağırmaz.',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 690, 'Stadyum', {bak: ON, canlilar: [KISI('villager', 0.5, 6.6, 180, {ad: 'Spiker', bit: '@3:gider', salla: ['@0:okumalı', '@0:spikeri', '@1:bağırır', '@2:çağır', '@3']}), KISI('villager', 3, 6.6, 180, {ad: 'Spiker', bas: '@1:yeni', bit: '@2', salla: ['@1:hoparlör', '@1:bağırır']}), KISI('villager', -2, 6.6, 180, {ad: 'Spiker', bas: '@1:spiker', bit: '@2', salla: ['@1:birden', '@1:bağırır']}), ...[[6.4, 7.5, 0], [4.8, 7.5, '@1'], [-4.4, 7.5, '@1:yeni']].map(([x, z, bas]) => KISI('player', x, z, 180, {y: 65, bas, bit: '@3:herkes', salla: ['@0:seyirciye', '@1:hoparlör']}))],
        ek: [[0, [...STAD, ['jukebox', 1, 64, 5]]], ['@1:yeni', [['jukebox', 3, 64, 5]]], ['@1:spiker', [['jukebox', -2, 64, 5]]], ['@2', [['air', 3, 64, 5], ['air', -2, 64, 5]]]], parcacik: [TOP('@0:okumalı', 1.5, 65.6, 5, 10, 0.4, 'note'), TOP('@1:bağırır', 1.5, 65.6, 5, 12, 0.5, 'note'), TOP('@1:bağırır', 3.5, 65.6, 5, 12, 0.5, 'note'), TOP('@1:bağırır', -1.5, 65.6, 5, 12, 0.5, 'note'), TOP('@2:çevir', 0.5, 67.6, 7, 16, 0.6), TOP('@3:geri', 0.5, 67.6, 7, 16, 0.6, 'cloud')]}),
      ...TABELA([['iş başında: hayır', 'sari', '@2'], ['iş başında: evet', 'yesil', '@2:çevir'], ['iş başında: hayır', 'sari', '@3:geri']], 590, 740), ...ALTA(800, [['Bir spiker herkese yeter', 'mavi', 8], ['Üç hoparlör birden!', 'pembe', '@1:hoparlör'], ['Levhaya bak, sonra çağır', 'yesil', '@2'], ['Boş stada anons yok', 'mavi', '@3'], ['Levhayı çevirmeyi unutma', 'turuncu', '@3:unutursa']], 135),
    ]}},
    {ad: 'saat', gosteri: true, adim: 4, kod: D4, ortam: OS, duzen: 'esit', on: 0.5, art: 1, c: [
      'Maçın saati iniyor. Köşedeki sayaç, gelen kâğıtları sayıyor. Birer birer.',
      ['Ece geldi. Kaan da geldi. Üçer üçer atlıyor! Her açılış yeni bir döngü başlattı.', null, 0.3],
    ], i: [...DCAL('@0+4'), UF('@0:saati', 'saat'), PAK('@1', 0), PAK('@1:kaan', 2), ['@1:açılış', 'fare', '26:scheduleScript']]},
    {ad: 'saat2', gosteri: true, adim: 4, kod: D4, ortam: {...OS, sira: 2}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Levha, en üstteki spiker kutusu. Pencere açılırken bakıyorum. Hayırsa evet yapıp döngüyü kuruyorum.',
      ['duyur, bakanların sayısını döner. Sıfırdan büyükse levha evet kalır, döngü sürer. Değilse hayır olur, durur.', null, 0.2],
      ['Bir saniye yirmi tick. Döngünün içinden kurulan iş bir tick geç kalır, o yüzden on dokuz.', null, 0.2],
      ['Yine çalıştırıyorum. Ece, Kaan, ikisi de geldi. Bu kez birer birer.', null, 0.2],
      ['Şimdi herkes çıkıyor. Spiker de evine gitti!', null, 0.4],
    ], i: [['@0:levha', 'fare', '1:spiker'], ['@0:bakıyorum', 'degistir', 26, 'c.scheduleScript(19, anons);', ['if (!spiker)', '    {', '        spiker = true;', '        c.scheduleScript(19, anons);', '    }'].join('\n')], ['@1:sıfırdan', 'degistir', 5, 'duyur(c);', 'spiker = duyur(c) > 0;'], ['@1:sürer', 'degistir', 6, 'c.scheduleScript(19, anons);', 'if (spiker) c.scheduleScript(19, anons);\n    else c.send("§7Spiker evine gitti");'], ['@2:dokuz', 'fare', '6:19'], ...DCAL('@3+8'), PAK('@3:ece', 0), PAK('@3:kaan+12', 2), UF('@3:birer', 'saat'), PAK('@4', 1), PAK('@4:herkes', 3), UI('@4:çıkıyor', 'cik'), SOH('@4:evine')]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Pencere açılırken donuyor hayırsa, evet yap ve tazele fonksiyonunu on dokuz tick sonraya kur.',
      'tazele de herkese fonksiyonunun cevabına baksın. Bakan varsa kendini yeniden kursun, yoksa donuyor yine hayır olsun.',
    ], i: [['@0:açılırken', 'isaret', '64:herkese(c);', '@1'], ['@0:donuyor', 'fare', '1:donuyor'], ['@1:tazele', 'isaret', '37:herkese(c);'], ['@1:cevabına', 'fare', '32:return bakan']]},
    // ---- 5: yalnız değişen ----
    {ad: 'kagit', bolum: 'Yalnız değişeni yolla', gosteri: true, adim: 5, kod: B5, ortam: O5, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Sunucu yorulunca, saniyede bir bakan saat bazen bir sayıyı atlar. Kırk iki, kırk!',
      'Saniyede beş kez baksın. Ama postacı da beş kez geldi, dördü aynı kâğıt.',
      'Yollamadan önce, en son ne yolladığına bak. Aynıysa postacı otursun, farklıysa koşsun.',
    ], perde: {gorsel: [
      OYUN(330, 40, 640, 690, 'Senin evin', {bak: [[0, 1.3, 0.2, 0, 7, 2.2]], canlilar: [KISI('player', 3, 7.2, 180, {ad: 'Sen', salla: ['@0:kırk#2', '@1:dördü', '@2:farklıysa']}), KISI('villager', -1.5, 5, 90, {ad: 'Postacı', el: 'paper', yol: [[0, -1.5, 5], ['@1:postacı', -1.5, 5], ['@1:postacı+10', 0.6, 5], ['@1:postacı+20', -1.5, 5], ['@1:beş#2', 0.6, 5], ['@1:geldi', -1.5, 5], ['@1:dördü', 0.6, 5], ['@1:aynı', -1.5, 5], ['@1:kâğıt', 0.6, 5], ['@2', -1.5, 5], ['@2:farklıysa', -1.5, 5], ['@2:koşsun', 0.8, 5]]})],
        ek: [[0, [...BOS, ...EVI(1, 5)]], ['@1:postacı+10', [['carpet', 1, 64, 5, 0]]], ['@1:beş#2', [['carpet', 2, 64, 5, 0]]], ['@1:dördü', [['carpet', 1, 64, 6, 0]]], ['@1:kâğıt', [['carpet', 2, 64, 6, 0], ['carpet', 0, 64, 5, 0]]], ['@2', D3('air', 0, 64, 5, 2, 64, 6)], ['@2:koşsun', TAB(1, 4)]], parcacik: [TOP('@0:atlar', 3, 66.4, 6.8, 8, 0.4, 'angryVillager'), TOP('@1:kâğıt', 1.6, 64.6, 5.4, 16, 0.6, 'cloud'), TOP('@2:koşsun', 3, 67, 8, 20, 0.6)]}),
      KUTU(1000, 190, 280, 'şimdi', 'mavi', 8, [[8, '43'], ['@0:kırk', '42'], ['@0:kırk#2', '40'], ['@1', '42'], ['@2:farklıysa', '41']]), KUTU(1310, 190, 280, 'son giden', 'sari', '@2', [['@2', '42'], ['@2:koşsun', '41']]),
      ...ALTA(800, [['Saniyede bir bakan saat', 'mavi', 8], ['43, 42, 40: biri kayboldu', 'pembe', '@0:atlar'], ['Saniyede beş kez bak', 'mavi', '@1'], ['Beş kâğıt, dördü aynı', 'pembe', '@1:postacı'], ['Aynıysa postacı otursun', 'yesil', '@2'], ['Farklıysa postacı koşsun', 'yesil', '@2:farklıysa']], 135),
    ]}},
    {ad: 'isik', gosteri: true, adim: 5, kod: D5, ortam: OI, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Stadyumun ışıkları. Sayaç uçuyor, oysa ışık hiç değişmedi!',
      ['Şimdiki halini bir kutuya alıyorum. Son yolladığımdan farklı mı? Farklıysa aklımda tutup yolluyorum.', null, 0.2],
      ['Çalıştırıyorum. Sayaç durdu! Hava kararsın. Işıklar açıldı, tek kâğıtla!', null, 0.4],
    ], i: [...DCAL('@0+4'), UF('@0:ışık', 'isik'), ['@1:halini', 'degistir', 5, 'duyur(c);', 'var simdi = isik(c);'], ['@1:farklı', 'ekle', 5, '\n' + YAPI(BL('if (simdi !== sonIsik)', 'sonIsik = simdi;', 'duyur(c);'))], ...DCAL('@2+8'), UF('@2:durdu+10', 'isik'), ['@2:hava', 'panelbas', 'ayar/gece'], UF('@2:açıldı', 'isik'), ['@2:tek', 'kutla', 'oyun'], KAP('@son')]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. tazele yine dört tickte bir baksın. Ama herkese, yalnız kalan saniye değişince çağrılsın.',
      'Son yazılan sayı en üstteki sonSure kutusunda dursun.',
    ], i: [['@0:herkese', 'isaret', '44:herkese(c);'], ['@1:üstteki', 'fare', '2:sonSure']]},
    // ---- 6: göze çarpsın ----
    {ad: 'kayar', bolum: 'Göze çarpsın', gosteri: true, adim: 6, kod: D6, ortam: OM, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Maç penceresi pat diye çıkıyor. transition ekliyorum, yukarıdan kayarak insin.',
      ['Düğmeye de click, basınca kıpırdasın. Üstüne gelince istersen hover.', null, 0.2],
      ['Ece gol attı. Sayı sessizce değişti. Başka yere bakan görmez.', null, 0.3],
      ['animate yazıp büyütsem? Kıpırdamadı! O yalnız pencere açılırken oynar.', null, 0.2],
      ['Sonradan olanı notify duyurur. Döngüdeki her pencereye ayrı ayrı.', null, 0.2],
      ['Ece attı. Köşeye bak!', null, 0.4],
    ], i: [CAL('@0'), ['@0:ekliyorum', 'degistir', 5, 'background();', 'background().transition("slide_down", 600);'], ['@1:click', 'degistir', 11, '.h(18)', '.click("pulse").h(18)'], CAL('@1!-30'), PAK('@2:gol', 0), UF('@2:sessizce', 'skor'), ['@3', 'ekle', 28, '        o.get("skor").animate("zoom");'], CAL('@3:büyütsem'), PAK('@3:büyütsem+26', 0), UF('@3:kıpırdamadı', 'skor'), ['@4:notify', 'degistir', 29, 'o.get("skor").animate("zoom");', 'o.notify("§aGol: " + c.getSubject().getName());'], CAL('@5'), PAK('@5:attı', 0), ['@5:köşeye', 'kutla', 'oyun']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Pencere slide_up ile açılsın, Teklif ver düğmesi üstüne gelince kıpırdasın.',
      'Teklif gelince, pencereye bakan herkese bildirim gitsin. Kim, kaç altın verdi?',
    ], i: [['@0:pencere', 'isaret', '29:.background()', '@1'], ['@0:düğmesi', 'fare', '36:kutu.button'], ['@1:herkese', 'isaret', '61:o.sendToPlayer();'], GOR('@1:kim')]},
    // ---- 7: son saniye ----
    {ad: 'kurnaz', bolum: 'Son saniye kurnazlığı', gosteri: true, adim: 7, kod: B7, ortam: O4, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Satıcı geri sayıyor. Üç, iki! Kurnaz adam köşesinden çıktı, bir altın fazla verip kılıcı kaptı.',
      'Gerçek artırmada çekiç hemen inmez. Son anda gelen teklif, herkese biraz daha süre verir.',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 690, 'Açık artırma', {bak: [[0, 0.5, -0.4, 0, 5, 2.1]], canlilar: [KISI('villager', 0.5, 7.6, 180, {ad: 'Satıcı', el: 'iron_sword', bit: '@0:kaptı', salla: ['@0:satıcı', '@0:üç', '@0:iki']}), KISI('villager', 0.5, 7.6, 180, {ad: 'Satıcı', bas: '@0:kaptı', bit: '@1'}), KISI('villager', 0.5, 7.6, 180, {ad: 'Satıcı', el: 'iron_sword', bas: '@1', salla: ['@1:çekiç', '@1:süre']}), KISI('player', 3.6, 5, 20, {ad: 'Ece', salla: ['@0:geri', '@1:herkese']}), KISI('player', -2.4, 5, 340, {ad: 'Kaan', salla: ['@1:herkese+6']}), KISI('skeleton', -6, 8, 60, {ad: 'Kurnaz', bit: '@0:kaptı', yol: [[0, -6, 8], ['@0:kurnaz', -6, 8], ['@0:altın', -0.8, 6.2]], salla: ['@0:fazla']}), KISI('skeleton', -0.8, 6.2, 180, {ad: 'Kurnaz', el: 'iron_sword', bas: '@0:kaptı', bit: '@1', salla: ['@0:kaptı+10']}), KISI('skeleton', -0.8, 6.2, 180, {ad: 'Kurnaz', bas: '@1', salla: ['@1:gelen']})],
        ek: [[0, [...BOS, ...D3('planks', -2, 64, 7, 3, 64, 7), ...D3('wool', -3, 64, 10, 4, 67, 10, 14), ...D3('hay_block', -7, 64, 6, -5, 65, 6)]]], parcacik: [TOP('@0:kaptı', -0.8, 66.6, 6, 20, 0.5), TOP('@0:kaptı+10', 3.6, 66.4, 4.8, 8, 0.4, 'angryVillager'), TOP('@0:kaptı+10', -2.4, 66.4, 4.8, 8, 0.4, 'angryVillager'), TOP('@1:süre', 0.5, 67, 7, 24, 0.8)]}),
      ...TABELA([['Kalan: 3', 'sari', 8], ['Kalan: 2', 'turuncu', '@0:iki'], ['SATILDI', 'pembe', '@0:kaptı'], ['Kalan: 2', 'turuncu', '@1'], ['Kalan: 12', 'yesil', '@1:süre']], 760, 400), ...ALTA(800, [['Üç, iki...', 'mavi', 8], ['Köşede bekliyordu', 'pembe', '@0:kurnaz'], ['Çekiç hemen inmesin', 'sari', '@1'], ['Son teklif süre kazandırır', 'yesil', '@1:son']], 135),
    ]}},
    {ad: 'uzat', gosteri: true, adim: 7, kod: D7(), ortam: {}, duzen: 'esit', on: 0.5, art: 2.4, c: [
      'Maçın son saniyeleri. Şutum kaçtı, ama süre uzadı! Oysa yalnız gol, iki saniye uzatmalı.',
      ['Topu dışarı ata ata maçı hiç bitirmem! Uzatma, golün sorulduğu yerin üstünde kalmış.', null, 0.3],
      ['Onu içeri, golün yanına alıyorum. Şartı da ben ekliyorum, son beş saniyedeyse.', null, 0.2],
      ['Süre dolunca döngü bir kez durur. Son düdüğün yeri tam orası, else.', null, 0.2],
      ['Çalıştırıyorum. Kaçtı, uzamadı. Gol, uzadı! Süre dolsun, bakalım düdük kaç kez çalacak?', null, 0.2],
      ['Bir kez! Döngü durdu, maç bitti.', null, 0.6],
    ], i: [...DCAL('@0+4'), UI('@0:kaçtı', 'kacti'), UF('@0:uzadı', 'saat'), ['@1:uzatma', 'sec', 15, 15], ['@2:onu', 'kod', D7([])], ['@2:golün', 'ekle', 17, '        if (kalan(c) <= 5) ' + UZA], ['@3:düdüğün', 'ekle', 5, '    else dudukCal(c);'], ...DCAL('@4+8'), UI('@4:kaçtı+10', 'kacti'), UI('@4:gol+12', 'gol'), UF('@4:uzadı+20', 'saat'), SOH('@5:kez')]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. Son on saniyede kabul edilen teklif, bitişi on saniye ileri alsın.',
      'Süre dolunca bitir bir kez çalışsın. Kazananı ilan etsin, teklif yoksa Satılmadı yazsın. Düğmeler de kapansın.',
    ], i: [['@0:kabul', 'isaret', '93:s.setString("sahip", p.getName());', '@1'], ['@1:bitir', 'isaret', '32:function bitir(c)'], ['@1:dolunca', 'fare', '41:if (donuyor)'], ['@1:düğmeler', 'fare', '27:ctx.get("sure")']]},
    // ---- Kendi oyununda ----
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi oyununda, bir arkadaşınla dene. O teklif versin, sen ekranına bak.',
      'Kutuna bir sayı yaz, gönderme. O teklif verince sayın yerinde durmalı. Yaptıkça işaretle.',
    ], i: [['@0:arkadaşınla', 'fare', 'madde-0'], ['@0:ekranına', 'fare', 'madde-1'], ['@1:sayı', 'fare', 'madde-2'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kod: C7, ortam: O4, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Açık pencereyi yeniden açma, içindeki yazıyı değiştir.',
      'Ötekilere sen yolla, ama penceresini sor. Tek döngü herkese yeter. Bakan yoksa dursun, değişen yoksa yollamasın.',
    ], perde: {gorsel: OZET([['Yazıyı yerinde değiştir', '@0:içindeki'], ['Ötekilere sendToPlayer', '@1:ötekilere'], ['Pencere var mı, bu mu? Sor', '@1:penceresini'], ['Tek döngü, bakan yoksa durur', '@1:tek'], ['Değişmediyse yollama', '@1:değişen']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Pencerelerin artık yaşıyor. Eline sağlık! Ama düğmelerin hepsi aynı mavi. Sıradaki derste kendi market kartını çizeceksin.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {kod: 'get\\("miktar"\\)\\.label', ad: 's1-kutu', yer: '~ctx.get("miktar").label'}, {neden: '"fiyat" is not defined', ad: 's1-tirnaksiz', yer: '~ctx.get(fiyat'}, {neden: '\\b(?:kutu|ui)"? is not defined', ad: 's1-ui', yer: '~kutu.get('}, {neden: 'ctx\\.label is not', ad: 's1-bulmadi', yer: '~ctx.label'}, {neden: '"getServer" from undefined', ad: 's1-verilmedi', yer: '~yazi()'}, {neden: 'no such function "label"', ad: 's1-kimlik', yer: '~ctx.get("'}, {neden: 'satırda hata', ad: 'icerde'},
        {neden: '^Kutuda 135', ad: 's1-yeniden', yer: '~    main(c)'}, {neden: 'defterdeki fiyat', ad: 's1-defter', yer: '~if (miktar'}, {neden: 'ekranda "function', ad: 's1-parantez', yer: '~label(yazi)'}, {neden: 'ekranda "yazi', ad: 's1-tirnak', yer: '~label("yazi'}, {neden: '^120', yok: 'ctx\\.get\\("', ad: 's1-bos', yer: '~s.setNumber("fiyat", miktar)'},
        {neden: '^120[^\\n]*"100 altın"', kod: 'ctx\\.get\\("fiyat"\\)\\.label[\\s\\S]*setNumber\\("fiyat", miktar', ad: 's1-once', yer: '~ctx.get("fiyat")', iyi: true}, {neden: '^120', ad: 's1-metin', yer: '~ctx.get("fiyat")', iyi: true}, {neden: '^Fiyat 120', ad: 's1-disarida', yer: '~ctx.get("fiyat")', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {neden: 'IndexOutOf', ad: 's2-tasma', yer: '~<= liste'}, {neden: 'function "sendToPlayer"', ad: 's2-disarida', yer: '~ctx.sendToPlayer', iyi: true}, {neden: 'satırda hata', kod: '! *ctx\\.get\\("\\w+"\\) *\\|\\| *! *ctx\\b(?!\\.)', ad: 's2-sira', yer: '~|| !ctx', iyi: true}, {neden: 'satırda hata', kod: '! *ctx *&&', ad: 's2-ve', yer: '~!ctx &&', iyi: true}, {neden: 'satırda hata', kod: 'if *\\( *ctx *&& *ctx\\.get\\("\\w+"\\) *\\)\\s*\\{?\\s*(?:continue|return)', ad: 's2-ters', yer: '~if (ctx'},
        {neden: 'satırda hata', kod: '! *ctx *\\)|ctx *[!=]==? *null|if *\\( *ctx *\\)', ad: 's2-baska', yer: '~ctx)', iyi: true}, {neden: 'no such function "(?:get|label)"', kod: 'getAllPlayers', ad: 's2-null', yer: '~ctx.get("fiyat")', iyi: true}, {neden: 'satırda hata', ad: 'icerde'},
        {neden: '^Ece 150', yok: 'getAllPlayers', ad: 's2-bos', yer: '~getSubject().getUIContext'}, {neden: '^Ece 150', yok: 'sendToPlayer', ad: 's2-yolla', yer: '~ctx.get("sahip")', iyi: true}, {neden: '^Ece 150', kod: 'sendToPlayer(?! *\\()', ad: 's2-cagir', yer: '~ctx.sendToPlayer', iyi: true}, {neden: '^Ece 150', kod: 'getAllPlayers[\\s\\S]*getSubject\\(\\)\\.getUIContext', ad: 's2-ayni', yer: '~getSubject().getUIContext'}, {neden: '^Ece 150', ad: 's2-once', yer: '~ctx.sendToPlayer', iyi: true},
        {neden: '^Teklifi veren[^\\n]*"100 altın"', ad: 's2-donmedi', yer: '~for ('}, {neden: '^Teklifi veren', ad: 's2-metin', yer: '~ctx.get("fiyat").label'}, {neden: '^Fiyatın', ad: 's2-sahip', yer: '~ctx.get("fiyat").label', iyi: true}, {neden: '^Sen pencereyi', ad: 's2-return', yer: '~return;', iyi: true},
      ],
    },
    3: {soru: ['s3-acilir', 's3-zorla', 's3-dogru', 's3-kuyruk'], ipucu: ['s3-ipucu']},
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {hata: null, neden: 'scheduleScript bir fonksiyon', ad: 's4-cagirdi', yer: '~, tazele(', yazi: 'tazele yaz, sonuna parantez koyma'}, {neden: 'satırda hata', ad: 'icerde'}, {yok: 'scheduleScript', ad: 's4-bos', yer: '~    herkese(c);'}, {kod: 'var donuyor = (?!false;)', ad: 's4-var', yer: '~    var donuyor'}, {kod: 'scheduleScript\\(\\d+, *"?main', ad: 's4-main', yer: ', main'},
        {neden: '^10 saniye', yok: 'function main[\\s\\S]*scheduleScript', ad: 's4-baslamadi', yer: '~p.openUI(ui);', iyi: true}, {neden: '^10 saniye', kod: 'function main[\\s\\S]*if *\\( *donuyor *\\)', ad: 's4-ters', yer: '~donuyor = true'}, {neden: '^10 saniye', yok: 'function tazele\\(c\\)\\s*\\{(?:(?!\\n\\})[\\s\\S])*scheduleScript', ad: 's4-durdu', yer: '~    herkese(c);', iyi: true}, {neden: '^10 saniye', kod: 'herkese\\(c\\) *(?:===?|<=?) *0', ad: 's4-tersi', yer: '~herkese(c) ='}, {neden: '^10 saniye', ad: 's4-yavas', yer: '~scheduleScript('},
        {neden: '^Pencere beş', kod: 'if *\\( *! *donuyor|donuyor *===? *false', ad: 's4-true', yer: '~donuyor)', iyi: true}, {neden: '^Pencere beş', ad: 's4-cok', yer: '~p.openUI(ui);', iyi: true}, {neden: '^Pencere kapandı', ad: 's4-bitmez', yer: '~function tazele', iyi: true}, {neden: '^Pencere yeniden', ad: 's4-false', yer: '~function tazele', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {neden: 'satırda hata', ad: 'icerde'}, {neden: '^Ece 150', ad: 's5-herkes', yer: '~bakanlar(c).forEach', iyi: true}, {neden: 'yalnız 0 paket', yok: 'function tazele\\(c\\)\\s*\\{(?:(?!\\n\\})[\\s\\S])*herkese', ad: 's5-hic', yer: '~    sonSure = '}, {neden: 'yalnız 0 paket', kod: '=== *sonSure|sonSure *===', ad: 's5-ters', yer: '~=== '}, {neden: 'yalnız 0 paket', kod: 'sonSure = (?!-1)[\\s\\S]*[!=]==? *sonSure|sonSure = (?!-1)[\\s\\S]*sonSure *[!=]==?', ad: 's5-once', yer: '~    sonSure = '}, {neden: 'yalnız [0-3] paket', ad: 's5-icinde', yer: '~scheduleScript(3', iyi: true}, {neden: 'yalnız|^Ekrandaki', ad: 's5-seyrek', yer: '~scheduleScript('},
        {neden: '^10 saniyede', kod: 'var sonSure = (?!-1)', ad: 's5-var', yer: '~    var sonSure'}, {neden: '^10 saniyede', yok: '\\bsonSure = (?!-1)', kod: '[!=]==? *sonSure|sonSure *[!=]==?', ad: 's5-yazmadi', yer: '~    herkese(c);', iyi: true}, {neden: '^10 saniyede', kod: '[!=]==? *sonSure|sonSure *[!=]==?', ad: 's5-disarida', yer: '~    herkese(c);', iyi: true}, {neden: '^10 saniyede', ad: 's5-bos', yer: '~    herkese(c);'},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {hata: null, neden: 'transition is not', ad: 's6-kutuda', yer: '~.transition(', yazi: 'transition pencerenin işi: createUI satırına yaz'}, {neden: 'notify is not', ad: 's6-kisi', yer: '~.notify('}, {neden: 'satırda hata', ad: 'icerde'}, {neden: '^Pencerede[^\\n]*yok, "', ad: 's6-harf', yer: '~.transition('}, {neden: '^Pencerede', yok: 'notify|hover', ad: 's6-bos', yer: '~.background()'}, {neden: '^Pencerede', ad: 's6-gecis', yer: '~.background()', iyi: true},
        {neden: '^Teklif ver', kod: 'button\\([^\\n]*animate', ad: 's6-animate', yer: '~.animate('}, {neden: '^Teklif ver', ad: 's6-dugme', yer: '~kutu.button', iyi: true}, {neden: 'Bildirim yalnız', kod: 'function \\(o\\)\\s*\\{(?:(?!\\}\\);)[\\s\\S])*ctx\\.notify', ad: 's6-yalniz', yer: '~ctx.notify', iyi: true}, {neden: 'Bildirim yalnız', ad: 's6-disarida', yer: '~.notify', iyi: true}, {neden: 'çıkmadı', kod: 'animate\\(', ad: 's6-oynat', yer: '~.animate('}, {neden: 'çıkmadı', kod: '\\.send\\(', ad: 's6-sohbet', yer: '~.send('}, {neden: 'çıkmadı', ad: 's6-bildirim', yer: '~o.sendToPlayer', iyi: true},
        {neden: '^Bildirimde', ad: 's6-ad', yer: '~.notify(', iyi: true}, {neden: '^(?:Sana|Teklifi)', ad: 's6-iki', yer: '~.notify('},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {neden: 'satırda hata', ad: 'icerde'}, {kod: 'function bitir\\(c\\)\\s*\\{\\s*\\}', yok: '\\b10000\\b', ad: 's7-bos', yer: '~function bitir'}, {neden: '^Kalan \\d+ saniyeyken Ece', kod: 'enabled\\( *(?:false|sure *(?:===?|<=?) *0)', ad: 's7-kapali', yer: '~.enabled('}, {neden: '^Kalan \\d+ saniyeyken Ece', kod: 'Date\\.now\\(\\) *\\+ *10000', ad: 's7-simdi', yer: '~Date.now() + 10000', iyi: true}, {neden: '^Kalan \\d+ saniyeyken Ece', kod: '(?:\\+|"bitis",) *10\\b', ad: 's7-birim', yer: '~ 10)', iyi: true}, {neden: '^Kalan \\d+ saniyeyken Ece', ad: 's7-uzatmadi', yer: '~s.setString("sahip", p.getName())', iyi: true},
        {neden: '^Kalan \\d+ saniyeyken gelen', ad: 's7-hep', yer: '~10000', iyi: true}, {neden: '^Fiyat 150', ad: 's7-dusuk', yer: '~10000', iyi: true}, {neden: '^Süre doldu, kazanan 0', kod: 'function bitir\\(c\\)\\s*\\{\\s*\\}', ad: 's7-ilanbos', yer: '~function bitir', iyi: true}, {neden: '^Süre doldu, kazanan 0', ad: 's7-cagirmadi', yer: '~if (donuyor)', iyi: true}, {neden: '^Süre doldu', ad: 's7-cok', yer: '~    bitir(c)', iyi: true},
        {neden: '^İlanda', ad: 's7-metin', yer: '~c.send(', iyi: true}, {neden: '^Artırma', ad: 's7-dugme', yer: '~ctx.get("sure")', iyi: true}, {neden: '^Kimse', ad: 's7-satilmadi', yer: '~c.send(', iyi: true}, {neden: '^Kalan tam', ad: 's7-on', yer: '~< 10', iyi: true},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    'icerde': {c: ['Pencere açıldı, ama teklif gelince bir satır hata verdi. Altta satırın numarası yazıyor, oraya bak.'], i: [['@0:altta', 'fare', 'denetim']]},
    'dokun-dogru': {c: ['Tam orası! Listede ilk sırada ben varım, pencerem yok. return bütün geziyi bitirdi, sıra onlara gelmedi. continue olmalıydı.'], i: [['@0:return', 'isaret', '10:return;']]},
    'dokun-yakin': {c: ['Bu satır işini yapıyor. Ama penceresi olmayan birine gelince ne oluyor? Atlanıyor mu, yoksa gezi mi bitiyor?'], i: [['@0:atlanıyor', 'odak', [6, 14]]]},
    'dokun-uzak': {c: ['Orası değil. Oyuncuları gezen döngüye bak. Birini atlaması gereken satır, başka bir şey yapıyor.'], i: [['@0:döngüye', 'odak', [6, 14]]]},
    // ---- 1. Yerinde değiştir ----
    's1-dogru': {c: ['Deneyelim. Dokuz yüz yazıp basıyorum.', ['Fiyat yerinde değişti! Kutudaki sayım da duruyor, pencere hiç kapanmadı.', null, 0.3]], i: [KUT, ...VER('@0:dokuz', '@0:basıyorum+16'), UF('@1:fiyat', 'fiyat'), UF('@1:kutudaki', 'miktar')]},
    's1-bos': {c: ['Pencere açık. Teklif ver, defter değişir, ekran değişmez. Şimdi deftere yazan satırın altına, yazıyı değiştiren satırı ekle.'], i: [UF('@0:teklif', 'ver'), ...YER('@0:deftere')]},
    's1-yeniden': {c: ['Fiyat değişti, ama kutuya yazılan sayı silindi. Pencereyi baştan açmak, stadyumu yıkmak demek. Yalnız fiyat yazısını değiştir.'], i: YER('@0:pencereyi')},
    's1-kimlik': {c: ['Bu kimlikte bir parça yok, boş geldi. Yazının kimliği küçük harflerle fiyat. Aynısını yaz.'], i: [['@0:yazının', 'fare', '21:id("fiyat")'], ...YER('@0:aynısını')]},
    's1-disarida': {c: ['Yüz yirmi çalışıyor! Ama düşük teklif de ekrana yazıldı, defter kabul etmediği halde. Satırı koşulun içine al.'], i: YER('@0:satırı')},
    's1-once': {c: ['Neredeyse! Yazıyı, defter değişmeden tazeliyorsun, eski fiyat çıkıyor. Satırı deftere yazanın altına indir.'], i: YER('@0:satırı')},
    's1-tirnak': {c: ['Tırnağa alınca fonksiyonun cevabı değil, adı yazıldı. Tırnakları kaldır.'], i: YER('@0:tırnakları')},
    's1-parantez': {c: ['Fonksiyonu çağırmadın, kendisini yazdırdın. Adının sonuna parantez koy, içine de c.'].map((x) => [x, x.replace(/c\.$/, 'ce.')]), i: YER('@0:sonuna')},
    's1-verilmedi': {c: ['yazi fonksiyonu deftere bakmak için c kutusunu ister. Parantezin içi boş kalmış, onu ver.'].map((x) => [x, x.replace('c kutusunu', 'ce kutusunu')]), i: YER('@0:parantezin')},
    's1-metin': {c: ['Yazı değişiyor, güzel! Ama biçimi farklı. Sayının yanında altın yazmalı. En üstteki yazi fonksiyonu bunu hazır veriyor.'], i: [['@0:üstteki', 'fare', '1:yazi(c)'], ...YER('@0:bunu')]},
    's1-ui': {c: ['O kutu, pencereyi kuran fonksiyonda kaldı. Burada açık pencere ctx kutusunda. Parçayı ondan iste.'].map((x) => [x, x.replace('ctx', 'ce te iks')]), i: YER('@0:parçayı')},
    's1-bulmadi': {c: ['Hangi yazıyı değiştireceğini söylemedin. Araya get koy, içine yazının kimliğini yaz.'], i: YER('@0:araya')},
    's1-kutu': {c: ['O, sayı kutusunun kimliği. Değişecek olan, fiyat yazısı.'], i: YER('@0:değişecek')},
    's1-tirnaksiz': {c: ['Tırnaksız yazınca Mappet, fiyat adında bir kutu arıyor. Kimlik bir yazıdır, tırnağa al.'], i: YER('@0:tırnağa')},
    's1-defter': {c: ['Bu kez de defter değişmiyor. Deftere yazan satır yerinde kalmalı. Yazıyı değiştiren satır onun altına, yeni satır olarak gelsin.'], i: YER('@0:deftere')},
    's1-ipucu': {c: ['Tek satır yeter. Açık pencereden fiyat kimlikli yazıyı al, label ile yeni metnini ver.'], i: [['@0:satır', 'fare', '42:s.setNumber']]},
    's1-ipucu2': {c: ['Yeni metni en üstteki yazi fonksiyonu hazırlıyor. Çağır, cevabını label parantezine koy.'], i: [['@0:üstteki', 'fare', '1:yazi(c)']]},
    's1-goster': {gosteri: true, kod: B1, ortam: {}, duzen: 'esit', c: [
      ['Defter yazıldı. Hemen altında fiyat yazısını buluyor, yeni metnini veriyorum.', null, 0.2], ['Yüz yirmi veriyorum. Fiyat döndü, kutum yerinde!', null, 0.5],
    ], i: [['@0:hemen', 'ekle', 42, '        ' + ETIKET], CAL('@0!-10'), YZ('@1', 'miktar', '120', 3), UI('@1:veriyorum+20', 'ver'), UF('@1:döndü+20', 'fiyat'), UF('@1:yerinde+20', 'miktar')]},
    // ---- 2. Herkese ----
    's2-dogru': {c: ['Kaan pencereyi açıp iki yüz veriyor. Sen hiçbir şeye basmadın.', ['Ama fiyat da sahibi de önünde değişti! Bakan herkes aynı anda gördü.', null, 0.3]], i: [KUT, PAK('@0:kaan', 1), UF('@1:fiyat', 'fiyat'), UF('@1:sahibi', 'sahip')]},
    's2-bos': {c: ['Ece teklif verdi, senin ekranın değişmedi. Fonksiyon yalnız düğmeye basanın penceresini buluyor. Bütün oyuncuların listesini alıp gez.'], i: YER('@0:fonksiyon')},
    's2-yolla': {c: ['Herkesi geziyorsun, yazıları da değiştiriyorsun. Ama postacı yola çıkmadı. Her turun sonunda sendToPlayer de.'], i: YER('@0:her')},
    's2-cagir': {c: ['Postacının adını yazdın, ama onu çağırmadın. Sonuna parantez aç, kapat.'], i: YER('@0:sonuna')},
    's2-null': {c: ['Döngü çalışıyor! Ama birinin penceresi yok, boş kutuya soru sordun. Yazıları değiştirmeden iki soru sor, uygun değilse atla.'], i: YER('@0:yazıları')},
    's2-baska': {c: ['Penceresi olmayanı atladın! Bir tuzak daha var. Kaan markete bakıyor, onun penceresinde fiyat yok. Bunu da sor.'], i: YER('@0:bunu')},
    's2-sira': {c: ['İki soru da var, sırası ters. Pencere yoksa içine bakılamaz. Pencere sorusu başa gelsin.'], i: YER('@0:pencere#2')},
    's2-ve': {c: ['İkisinden biri bile tutsa atlaman gerek. Buradaki ve işareti ikisini birden arıyor. Veya yaz, iki dik çizgi.'], i: YER('@0:buradaki')},
    's2-ters': {c: ['Koşul ters. Uygun olanları atlıyorsun, olmayanlara yazıyorsun. İki yere de ünlem koy, araya veya.'], i: YER('@0:ünlem')},
    's2-return': {c: ['Çok yaklaştın! Uygun olmayan birine gelince return bütün geziyi bitiriyor, sıra Kaan’a gelmiyor. continue yaz, yalnız onu atlasın.'], i: YER('@0:continue')},
    's2-ayni': {c: ['Döngü dönüyor, ama her turda aynı pencereyi alıyorsun, düğmeye basanınkini. Sıradaki oyuncunun penceresini iste.'], i: YER('@0:sıradaki')},
    's2-disarida': {c: ['Yollama satırı döngünün dışında kalmış, yalnız sonuncuya bakıyor. Süslü parantezin içine al, her tur bir kez yollasın.'], i: YER('@0:süslü')},
    's2-sahip': {c: ['Fiyat herkeste değişti! Altındaki sahip yazısı eski kaldı. Onu da aynı yerde değiştir.'], i: YER('@0:onu')},
    's2-once': {c: ['Postacı erken çıktı, yeni yazı ondan sonra yazıldı. Yolla satırı, iki yazının altına insin.'], i: YER('@0:yolla')},
    's2-tasma': {c: ['Döngü listenin bir fazlasına baktı. Sıra sıfırdan başlar, o yüzden küçüktür yeter. Eşittiri kaldır.'], i: YER('@0:eşittiri')},
    's2-donmedi': {c: ['Döngü hiç dönmedi, Ece’nin ekranı bile değişmedi. Koşula bak. Sıra, liste sayısından küçükken dönmeli.'], i: YER('@0:koşula')},
    's2-metin': {c: ['Yazı değişti, ama biçimi farklı. Sayının yanında altın yazmalı, ilk açılıştaki gibi.'], i: [...YER('@0:yazı'), GOR('@0:altın')]},
    's2-ipucu': {c: ['Maç penceresini hatırla. Oyuncu listesini al, baştan sona gez, her birinin penceresini bir kutuya koy.'], i: [['@0:penceresini#2', 'fare', '4:getUIContext']]},
    's2-ipucu2': {c: ['Penceresi yoksa ya da içinde fiyat yoksa continue. Kalanın iki yazısını değiştir, sonra sendToPlayer.'], i: [['@0:yazısını', 'fare', '6:ctx.get("fiyat")']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O4, duzen: 'esit', c: [
      ['Basanın penceresi yerine, bütün oyuncuların listesi.', null, 0.2], ['Tek tek geziyorum. Sıradakinin penceresini alıyorum.', null, 0.2], ['Penceresi yoksa ya da içinde fiyat yoksa, atla.', null, 0.2], ['Kalanın yazılarını değiştir ve yolla.', null, 0.2], ['Ece veriyor. Benim ekranımda da yüz elli!', null, 0.5],
    ], i: [['@0:bütün', 'degistir', 4, CTX, LISTE], ['@1', 'ekle', 5, YAPI([DON, '{', '    ' + OTEKI, ''])], ['@2', 'ekle', 9, YAPI([...IC(KOR), ''])], ['@3', 'degistir', 15, '    ctx', '        ctx'], ['@3:yazılarını', 'degistir', 16, '    ctx', '        ctx'], ['@3:yolla', 'ekle', 16, YAPI(['    ' + YOLLA, '}'])], CAL('@4'), PAK('@4:veriyor', 0), UF('@4:yüz', 'fiyat')]},
    // ---- 3. Kapattı ----
    's3-dogru': {c: ['Evet, atla. Kapanınca onun penceresi boş döner. Kapanış anında çalışan handler içinde de aynı soruyu, isClosed ile soruyorsun.'].map((x) => [x, x.replace('isClosed', 'iz klozd')])},
    's3-acilir': {c: ['Yeni yazı yollamak pencere açmaz, yalnız açık olanın içini değiştirir. Ortada pencere yoksa ne kalır?']},
    's3-zorla': {c: ['Ece bakmak istemedi, o yüzden kapattı. Yürürken önüne pencere fırlasa ne derdi?']},
    's3-kuyruk': {c: ['Bekleyen bir sıra yok. Ece yeniden açınca, pencere en son fiyatı nereden okur?']},
    's3-ipucu': {c: ['Postacı kapıya geldi, evde tabela yok. Elindeki kâğıdı nereye assın?']},
    // ---- 4. Canlı saat ----
    's4-dogru': {c: ['Saat kendi kendine iniyor. Ece de Kaan da girdi, döngü yine tek!', ['Bu kutuyu deftere taşıma. Sunucu kapanınca döngü ölür, defterdeki evet kalır, saat bir daha başlamaz.', null, 0.3]], i: [KUT, UF('@0:saat', 'sure'), PAK('@0:ece', 0), PAK('@0:kaan', 1), ['@1:kutuyu', 'fare', '1:donuyor']]},
    's4-bos': {c: ['Altmış yazıyor ve orada kalıyor, çünkü tazele fonksiyonunu çağıran yok. Pencere açıldıktan sonra, on dokuz tick sonraya kur.'], i: YER('@0:tazele')},
    's4-baslamadi': {c: ['Döngü kendini sürdürmeyi biliyor. Ama ilk turu kimse başlatmıyor. Pencere açıldıktan sonra, donuyor hayırsa başlat.'], i: YER('@0:pencere')},
    's4-durdu': {c: ['İlk tur geldi, arkası gelmedi. tazele sonunda kendini yeniden kurmalı, ama yalnız bakan varsa.'], i: YER('@0:tazele')},
    's4-cok': {c: ['Saat iniyor! Ama pencere beş kez açıldı, beş döngü başladı. Başlatmadan levhaya bak, donuyor hayırsa başlat.'], i: YER('@0:başlatmadan')},
    's4-true': {c: ['Levhaya bakıyorsun, ama çevirmiyorsun. Döngüyü kurmadan hemen önce donuyor evet olsun, sonraki gelen görsün.'], i: YER('@0:döngüyü')},
    's4-bitmez': {c: ['Saat güzel iniyor! Ama herkes çıktı, döngü hâlâ dönüyor. herkese kaç kişinin baktığını söylüyor. Sıfırsa kendini kurma.'], i: YER('@0:herkese')},
    's4-false': {c: ['Döngü durdu, ama levhada hâlâ iş başında yazıyor. Pencere yeniden açılınca kimse başlatmadı. Dururken donuyor hayır olsun.'], i: YER('@0:dururken')},
    's4-var': {c: ['Buradaki var, aynı adla yeni bir kutu açtı. En üstteki levha hiç değişmedi. var sözcüğünü sil.'], i: YER('@0:buradaki')},
    's4-cagirdi': {c: ['Sonuna parantez koyunca, fonksiyon hemen çalışır, zamanlayıcıya boş cevap kalır. Yalnız adını ver.'], i: YER('@0:yalnız')},
    's4-ters': {c: ['Levha ters okunuyor. Zaten dönüyorsa başlat diyorsun, ilk seferde hiç başlamaz. Başına ünlem koy.'], i: YER('@0:başına')},
    's4-tersi': {c: ['Bakan yokken evet, varken hayır oluyor. Sıfırdan büyükse evet olmalı.'], i: YER('@0:sıfırdan')},
    's4-main': {c: ['Her saniye pencereyi baştan açıyorsun, yazılanlar silinir. Yeniden kurulacak olan tazele.'], i: YER('@0:yeniden')},
    's4-yavas': {c: ['Döngü çok seyrek dönüyor. Bir saniye yirmi tick. İçeriden kurulan iş bir tick geç kalır, on dokuz yaz.'], i: YER('@0:on')},
    's4-ipucu': {c: ['İki yer var. Pencere açıldıktan sonra soru, donuyor hayır mı? İçinde evet yap, tazele fonksiyonunu on dokuz tick sonraya kur.'], i: [['@0:açıldıktan', 'fare', '64:herkese']]},
    's4-ipucu2': {c: ['tazele içinde, herkese cevabının sıfırdan büyük olup olmadığını donuyor kutusuna koy. Evetse kendini yeniden kur.'], i: [['@0:cevabının', 'fare', '37:herkese']]},
    's4-goster': {gosteri: true, kod: B4, ortam: O4, duzen: 'esit', c: [
      ['Pencere açıldı. Dönen yoksa, levhayı çevirip döngüyü kuruyorum.', null, 0.2], ['Her turda bakanları say. Varsa evet, yoksa hayır.', null, 0.2], ['Evetse bir saniye sonra yine gel.', null, 0.2], ['Çalıştırıyorum. Saat iniyor!', null, 0.4],
    ], i: [['@0:dönen', 'ekle', 64, YAPI(BASLAT())], ['@1', 'degistir', 37, 'herkese(c);', VAR4], ['@2', 'ekle', 37, '\n' + YAPI(SUR())], CAL('@3+16'), UF('@3:saat+16', 'sure')]},
    // ---- 5. Yalnız değişen ----
    's5-dogru': {c: ['Sayaca bak. Saniyede beş kez bakıyor, bir kez yolluyor!', ['Teklif gelince ise beklemeden gidiyor, çünkü onu saat değil, handler yolluyor.', null, 0.3]], i: [KUT, UF('@0:bakıyor', 'sure'), PAK('@1:teklif', 0), UF('@1:beklemeden', 'fiyat')]},
    's5-bos': {c: ['On saniyede elli kâğıt gitti, kırkı aynıydı. Yollamadan sor. Kalan saniye, son yolladığından farklı mı?'], i: YER('@0:yollamadan')},
    's5-yazmadi': {c: ['Soru doğru! Ama sonSure hep eksi bir kalıyor, her sayı ona farklı geliyor. Yollarken yeni sayıyı ona yaz.'], i: YER('@0:yollarken')},
    's5-disarida': {c: ['Farkı buluyorsun, ama herkese koşulun dışında kalmış, her turda çalışıyor. İçeri al.'], i: YER('@0:içeri')},
    's5-ters': {c: ['Koşul ters. Aynıysa yolla diyorsun, ilk sayı hiç aynı değil. Eşittir yerine, eşit değildir yaz.'], i: YER('@0:eşittir')},
    's5-once': {c: ['Yeni sayıyı sorudan önce yazdın, ikisi hep aynı çıkıyor. Yazma işini koşulun içine indir.'], i: YER('@0:yazma')},
    's5-hic': {c: ['Yeni sayıyı aklında tutuyorsun, ama yollayan yok. Koşulun içinde herkese fonksiyonunu da çağır.'], i: YER('@0:koşulun')},
    's5-icinde': {c: ['Döngüyü yeniden kuran satırlar da koşulun içine girmiş. Sayı aynı kalınca döngü ölüyor. Onları dışarı al.'], i: YER('@0:onları')},
    's5-seyrek': {c: ['Az kâğıt gitti, ama saat sayı atlıyor. Bakmayı seyrekleştirme, dört tickte bir baksın. Yalnız yollamayı azalt.'], i: YER('@0:bakmayı')},
    's5-var': {c: ['Buradaki var, aynı adla yeni bir kutu açtı, tur bitince unutuluyor. Sözcüğü sil, en üstteki kutu dolsun.'], i: YER('@0:sözcüğü')},
    's5-herkes': {c: ['Saat tam istediğin gibi! Ama teklif de aynı kapıda bekliyor, fiyat geç görünüyor. Soruyu tazele içine taşı.'], i: YER('@0:soruyu')},
    's5-ipucu': {c: ['Kalanı bir kutuya al. sonSure ile farklı mı diye sor. Işıklardaki gibi.'], i: [['@0:kalanı', 'fare', '44:herkese']]},
    's5-ipucu2': {c: ['Farklıysa iki iş. Yeni sayıyı sonSure kutusuna yaz, sonra herkese fonksiyonunu çağır. Döngüyü kuran satırlar dışarıda kalsın.'], i: [['@0:döngüyü', 'fare', '50:scheduleScript']]},
    's5-goster': {gosteri: true, kod: B5, ortam: O5, duzen: 'esit', c: [
      ['Kalan saniyeyi bir kutuya alıyorum.', null, 0.2], ['Son yolladığımdan farklıysa, aklımda tutup yolluyorum.', null, 0.2], ['Çalıştırıyorum. Sayaç artık saniyede bir!', null, 0.4],
    ], i: [['@0:kutuya', 'degistir', 44, 'herkese(c);', SIMDI], ['@1', 'ekle', 44, '\n' + YAPI(BL(FARKLI, TUT, HERKESE))], CAL('@2+16'), UF('@2:saniyede+10', 'sure')]},
    // ---- 6. Göze çarpsın ----
    's6-dogru': {c: ['Pencere kayarak geldi. Dokuz yüz veriyorum.', ['Köşeden haber çıktı! Bakan herkes aynı haberi aldı.', null, 0.3]], i: [KUT, ...VER('@0:dokuz', '@0:veriyorum+16')]},
    's6-bos': {c: ['Pencere hâlâ sessiz. Pencereyi kuran satırdan başla. background ardına bir nokta koy, transition ile slide_up ver.'].map((x) => [x, x.replace('background', 'bekgraund')]), i: YER('@0:pencereyi')},
    's6-gecis': {c: ['Öteki işler tamam! Yalnız pencere pat diye çıkıyor. Onu kuran satıra transition ekle, adı slide_up.'], i: YER('@0:onu')},
    's6-harf': {c: ['Bu adda bir geçiş yok, pencere yine pat diye çıkar. Adı slide_up, arada alt çizgi var.'], i: YER('@0:adı#1')},
    's6-kutuda': {c: ['Kayan parça değil, pencerenin kendisi. transition emrini createUI satırına taşı.'].map((x) => [x, x.replace('createUI', 'kıriyeyt yu ay')]), i: YER('@0:transition')},
    's6-dugme': {c: ['Pencere kayıyor, güzel! Düğme ise fareyi hissetmiyor. Teklif ver satırına hover ekle, içine pulse yaz.'].map((x) => [x, x.replace('pulse', 'pals')]), i: YER('@0:teklif')},
    's6-animate': {c: ['animate düğmeyi yalnız açılışta oynatır. Fare üstüne gelince kıpırdasın diye hover yaz.'], i: YER('@0:hover')},
    's6-bildirim': {c: ['Hareketler tamam! Teklif gelince de bir haber çıksın. Döngünün içinde, yolladıktan sonra o pencereye notify de.'], i: YER('@0:döngünün')},
    's6-yalniz': {c: ['Haberi hep teklif verenin penceresine yolluyorsun. Döngüde sıradaki pencerenin adı o. Haberi ona yolla.'], i: YER('@0:haberi#2')},
    's6-disarida': {c: ['Haber döngünün dışında kalmış, yalnız teklif verene gitti. İçeri al, sıradaki pencereye yolla.'], i: YER('@0:içeri')},
    's6-oynat': {c: ['Bu hareket pencere açılırken oynadı ve bitti, şimdi görünmez. Sonradan olanı notify duyurur.'], i: YER('@0:notify')},
    's6-iki': {c: ['Aynı haber iki kez gitti. Biri döngünün içinde, biri dışında. İçerideki herkese yeter, ötekini sil.'], i: YER('@0:biri#2')},
    's6-kisi': {c: ['Bildirim oyuncuya değil, onun açık penceresine çıkar. Döngüdeki pencereye, yani o kutusuna yolla.'], i: YER('@0:döngüdeki')},
    's6-sohbet': {c: ['Bu yazı sohbete gitti, pencerenin arkasında kaldı. Köşede çıksın diye o pencereye notify de.'], i: YER('@0:köşede')},
    's6-ad': {c: ['Haber geliyor! Ama kim, kaç verdi belli değil. Teklif verenin adını, sonra miktarı yaz.'], i: YER('@0:teklif')},
    's6-ipucu': {c: ['Pencerenin emri, onu kuran satırda durur. Düğmenin emri, düğmenin satırında. Biri transition, öteki hover.'], i: [['@0:kuran', 'fare', '29:.background()'], ['@0:satırında', 'fare', '36:kutu.button']]},
    's6-ipucu2': {c: ['Haber döngünün içinde, yollama satırının altında. o, nokta, notify. İçine ad, boşluk, miktar, altın verdi.'], i: [['@0:yollama', 'fare', '61:o.sendToPlayer']]},
    's6-goster': {gosteri: true, kod: B6, ortam: O6, duzen: 'esit', c: [
      ['Pencere kayarak açılsın.', null, 0.2], ['Düğme, üstüne gelince kıpırdasın.', null, 0.2], ['Döngüde her pencereye haber. Adı, miktarı.', null, 0.2], ['Ece veriyor. Haberi köşede!', null, 0.8],
    ], i: [['@0', 'degistir', 29, 'background();', 'background()' + KAYAR + ';'], ['@1', 'degistir', 36, '.h(18)', KIPIR + '.h(18)'], ['@2', 'ekle', 61, IC(IC(IC([BILDIR]))).join('\n')], CAL('@3'), PAK('@3:veriyor+20', 0), ['@3:köşede', 'kutla', 'oyun']]},
    // ---- 7. Son saniye ----
    's7-dogru': {c: ['Hepsi tuttu! Son saniyelerdeki teklif süreyi uzatıyor, düşük teklif uzatmıyor.', ['Süre dolunca tek bir ilan, sonra düğmeler kapanıyor. Kurnazın işi artık zor!', null, 0.3]], i: [KUT, UF('@0:süreyi', 'sure'), ['@1:tek', 'fare', 'denetim'], UF('@1:düğmeler', 'ver')]},
    's7-bos': {c: ['Süre doluyor, ama kimse kazananı söylemiyor. Oradan başla. bitir fonksiyonunun içi boş, sahibi ve fiyatı sohbete yazsın.'], i: YER('@0:bitir')},
    's7-uzatmadi': {c: ['Bitiş kısmı güzel! Kurnaz ise hâlâ kazanıyor. Teklif kabul edilince, kalan on ya da daha azsa bitişi ileri al.'], i: YER('@0:teklif')},
    's7-hep': {c: ['Süre uzuyor! Ama erken gelen teklif de uzattı, artırma hiç bitmez. Bir koşul koy, kalan on ya da daha azsa.'], i: YER('@0:koşul')},
    's7-dusuk': {c: ['Yüz yirmi veren Kaan bile süreyi uzattı, teklifi kabul edilmediği halde. Uzatmayı, kabul edilen teklifin içine al.'], i: YER('@0:uzatmayı')},
    's7-birim': {c: ['Bitiş milisaniyeyle yazılıyor, bin tanesi bir saniye. On saniye için on bin ekle.'], i: YER('@0:on')},
    's7-simdi': {c: ['Şimdiden on saniye sayıyorsun, kalan süre boşa gidiyor. Bitişin üstüne ekle, bitişi defterden oku.'], i: YER('@0:bitişin')},
    's7-on': {c: ['Tam on kala gelen teklif uzatmadı. On da son saniyelerden, küçük eşittir yaz.'], i: YER('@0:küçük')},
    's7-ilanbos': {c: ['Uzatma çalışıyor! Süre dolunca ses yok, bitir fonksiyonunun içi boş. Kazananı ve fiyatı sohbete yazsın.'], i: YER('@0:bitir')},
    's7-cagirmadi': {c: ['bitir hazır, ama çağıran yok. Döngü yalnız süre dolunca durur. Tam orada, else içinde çağır.'], i: YER('@0:orada')},
    's7-cok': {c: ['Kazanan her saniye yeniden ilan edildi! bitir her turda çalışıyor. Onu else içine al, yalnız döngü durunca çalışsın.'], i: YER('@0:onu')},
    's7-dugme': {c: ['İlan tamam, ama düğme hâlâ açık, basan oldukça kafası karışır. herkese içinde, süre sıfırdan büyükse açık, değilse kapalı olsun.'], i: YER('@0:herkese')},
    's7-kapali': {c: ['Düğme artırma sürerken de kapalı, kimse teklif veremiyor. Süre sıfırdan büyükken açık olsun.'], i: YER('@0:süre')},
    's7-satilmadi': {c: ['Kazanan ilanı güzel! Ama kimse teklif vermezse ne yazacak? Sahip boşsa, Satılmadı desin.'], i: YER('@0:sahip')},
    's7-metin': {c: ['İlan bir kez çıktı, doğru! İçinde kazananın adı ve fiyatı birlikte olsun.'], i: YER('@0:içinde')},
    's7-ipucu': {c: ['Uzatma, teklifin deftere yazıldığı yerde olur. Kalan on ya da azsa, bitişe on bin ekle. Milisaniyeyle on saniye.'], i: [['@0:deftere', 'fare', '93:s.setString']]},
    's7-ipucu2': {c: ['Döngünün durduğu yere else koy, bitir fonksiyonunu çağır. Düğmeyi de herkese içinde, süreye göre aç ya da kapat.'], i: [['@0:döngünün', 'fare', '41:if (donuyor)'], ['@0:düğmeyi', 'fare', '27:ctx.get("sure")']]},
    's7-goster': {gosteri: true, kod: B7, ortam: O4, duzen: 'esit', c: [
      ['Teklif kabul edildi. Kalan on ya da azsa, bitişi on saniye ileri alıyorum.', null, 0.2], ['Döngü duruyorsa süre bitmiştir. bitir burada, bir kez.', null, 0.2], ['İçinde sahibi okuyup ilan ediyorum. Sahip yoksa satılmadı.', null, 0.2], ['Düğme, süre varken açık.', null, 0.2], ['Çalıştırıyorum. Ece verdi, saat işliyor!', null, 2.8],
    ], i: [['@0:kalan', 'ekle', 93, '\n' + IC(IC(UZAT)).join('\n') + '\n'], ['@1:bitir', 'ekle', 44, YAPI(BITIR)], ['@2', 'ekle', 33, YAPI(ILAN)], ['@3', 'ekle', 27, '        ' + DUGME], ...DCAL('@4+8'), PAK('@4:verdi', 0), UF('@4:saat+26', 'sure')]},
    's8-dogru': {c: ['Tamam! Artık senin dünyanda da kimse eski fiyata bakmıyor.']},
  },
  dene: DENE,
}));
