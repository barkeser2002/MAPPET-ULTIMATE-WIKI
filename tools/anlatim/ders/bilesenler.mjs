// 98. ders: bütün bileşenler. textbox, trackpad, stringList, text, morph, progress, icon, keybind, toggle, sound. Öğrenci karakter kartını kurar, gösteriler Pamuk adlı kurdun kartını. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const TEK = (h) => new RegExp(`(?<![\\p{L}\\p{N}_])${h}(?![\\p{L}\\p{N}_])`, 'gu');
const SOZ = [['textbox', 'tekstboks'], ['trackpad', 'trekped'], ['stringList', 'sıtring list'], ['toggle', 'togıl'], ['progress', 'progres'], ['label', 'leybıl'], ['text', 'tekst'], ['icon', 'aykın'], ['morph', 'morf'], ['getMorph', 'get morf'], ['integer', 'inticır'], ['tooltip', 'tultip'], ['keybind', 'kiybaynd'], ['getLast', 'get last'], ['getHotkey', 'get hatki'], ['handler', 'hendlır'], ['main', 'meyn'], ['position', 'pozişın'], ['distance', 'distıns'], ['play', 'pley'], ['gorunus', 'görünüş'], ['acikMi', 'açık mı'], ['sag', 'sağ'], ['guc', 'güç'], ['sinif', 'sınıf'], ['aciklama', 'açıklama'], ['Q', 'ku'], ['E', 'e'], ['xp', 'iks pi'], ['close', 'kılouz']].map(([a, b]) => [TEK(a), b]);
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f));
const P = 'var p = c.getSubject();', UI = 'var ui = mappet.createUI(c, "handler").background();', AC = 'p.openUI(ui);', CTX = 'var ctx = p.getUIContext();', VERI = 'var veri = ctx.getData();', KAPALI = BL('if (ctx.isClosed())', 'return;'), SON = (id) => `if (ctx.getLast() === "${id}")`;
const BASLIK = 'sag.label("§lKarakter kartı").h(12);', AD = 'sag.textbox("Gezgin", 16).id("ad").h(18);', GUC = 'sag.trackpad(1).id("guc").integer().limit(1, 10).h(18);', KAYDET = 'sag.button("Kaydet").id("kaydet").h(18);';
/** Karakter kartının main'i: g sütunun içi, o ek satırlar */
const KART = (g, {xp = [], kok = [], sol = []} = {}) => F('main(c)', P, ...xp, UI, 'var kart = ui.layout();', '', ...kok, 'kart.getCurrent().rxy(0.5, 0.5).wh(230, 170).anchor(0.5, 0.5);', ...sol, '', 'var sag = kart.column(4);', '', 'sag.getCurrent().x(100).w(130);', BASLIK, ...g, AC);
// 2: ad ve güç
const YOLLA = 'p.send("§a" + veri.getString("ad") + ", güç " + veri.getInt("guc"));', H2 = F('handler(c)', P, CTX, VERI, '', ...KAPALI, '', ...BL(SON('kaydet'), YOLLA));
const K2 = (...g) => ALT(KART([...g, KAYDET, '']), H2), B2 = K2(''), C2 = K2(AD, GUC);
// 3: seçtir
const SOZLER = ['Kalın zırh giyer, önde durur. Yavaştır ama zor devrilir.', 'Uzaktan vurur, yakına sokulunca zorlanır.', 'Az canı vardır, bir büyüsüyle meydanı boşaltır.'], ADLAR = ['Savaşçı', 'Okçu', 'Büyücü'];
const TABLO3 = ['var SINIF = {', ...ADLAR.map((a, i) => `    "${a}": "${SOZLER[i]}"${i < 2 ? ',' : ''}`), '};'], LST = 'sag.stringList(["Savaşçı", "Okçu", "Büyücü"], 0).id("sinif").h(48);', TB3 = 'sag.textbox("Savaşçı").id("sinif").h(18);', LB3 = 'sag.label(SINIF["Savaşçı"]).id("aciklama").h(12);', TX3 = 'sag.text(SINIF["Savaşçı"]).id("aciklama");';
const DEGIS = 'ctx.get("aciklama").label(SINIF[veri.getString("sinif")] || "");', H3 = F('handler(c)', P, CTX, VERI, '', ...KAPALI, '', ...BL(SON('sinif'), DEGIS));
const K3 = (l, t) => ALT(TABLO3, KART([AD, GUC, l, t, '']), H3), B3 = K3(TB3, LB3), C3 = K3(LST, TX3);
// 4: kahraman
const DERI = ['muhafiz', 'haydut', 'muhtar'], TABLO4 = ['var SINIF = {', ...ADLAR.map((a, i) => `    "${a}": { deri: "${DERI[i]}", soz: "${SOZLER[i]}" }${i < 2 ? ',' : ''}`), '};'], GOR4 = F('gorunus(sinif)', `return mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/' + SINIF[sinif].deri + '.png"}');`);
const MRF = 'kart.morph(gorunus("Savaşçı")).id("kahraman").position(0, 1, 0).distance(3).wh(90, 160);', TX4 = 'sag.text(SINIF["Savaşçı"].soz).id("aciklama");', VS = 'var sinif = ctx.getData().getString("sinif");', DA = 'ctx.get("aciklama").label(SINIF[sinif].soz);', DM = 'ctx.get("kahraman").morph(gorunus(sinif));';
const H4 = (dm, once = []) => F('handler(c)', P, CTX, '', ...KAPALI, '', ...once, ...BL(SON('sinif'), VS, '', DA, ...dm)), SAG4 = [AD, GUC, LST, TX4];
const K4 = (sol, dm) => ALT(TABLO4, GOR4, KART([...SAG4, ''], {sol}), H4(dm)), B4 = K4([], []), C4 = K4([MRF], [DM]);
// 5: çubuk, simge, tuş
const XP = 'var xp = p.getStates().getNumber("xp");', CBK = 'sag.progress(xp / 100).id("xp").h(8);', SMG = 'kart.icon("close").id("kapat").rx(1, -16).wh(16, 16).tooltip("Kapat (Q)");', TUS = 'ui.getCurrent().keybind(16, "kapat", "Kapat");', IKISI = 'if (ctx.getLast() === "kapat" || ctx.getHotkey() === "kapat")';
const K5 = (cbk, smg, tus, sor) => ALT(TABLO4, GOR4, KART([...SAG4, ...cbk, '', ...smg], {xp: [XP], kok: tus, sol: [MRF]}), H4([DM], sor ? [...BL(sor, 'p.closeUI();'), ''] : [])), B5 = K5([], [''], [], null), C5 = K5([CBK], [SMG, ''], [TUS], IKISI);
// 6: ayarlar
const AYAR = ['var AYAR = [', '    { id: "muzik", ad: "Müzik" },', '    { id: "efekt", ad: "Efektler" },', '    { id: "ses", ad: "Düğme sesi" }', '];'], ACIK = ['// Hiç kaydedilmemiş ayar açık sayılır.', ...F('acikMi(p, id)', 'var d = p.getStates();', '', 'return !d.has("ayar_" + id) || d.getNumber("ayar_" + id) === 1;')], DON = 'for (var i = 0; i < AYAR.length; i++)';
const ANH = (v = 'acikMi(p, AYAR[i].id)') => `liste.toggle(AYAR[i].ad, ${v}).id(AYAR[i].id).h(14);`, YAZ = 'p.getStates().setNumber("ayar_" + id, ctx.getData().getBoolean(id) ? 1 : 0);', BENIM = 'if (AYAR[i].id === id)', SESACIK = 'if (acikMi(p, "ses"))', CAL_ = 'ctx.get("tik").sound("minecraft:ui.button.click").play();', KAYIT = BL(DON, ...BL(BENIM, YAZ)), OTER = BL(SESACIK, CAL_);
const M6 = (v) => F('main(c)', P, UI, 'var liste = ui.column(6);', '', 'liste.getCurrent().rxy(0.5, 0.3).w(140).anchor(0.5, 0);', 'liste.label("§lAyarlar").h(14).labelAnchor(0.5, 0);', 'ui.sound("").id("tik");', '', ...BL(DON, ANH(v)), '', AC);
const K6 = (v, ...g) => ALT(AYAR, ACIK, M6(v), F('handler(c)', P, CTX, '', ...KAPALI, '', 'var id = ctx.getLast();', '', ...g)), B6 = K6('true', ''), C6 = K6(undefined, ...KAYIT, '', ...OTER);
// ---- Gösteriler: Pamuk'un kartı ----
const FORM = (...g) => F('main(c)', P, UI, 'var form = ui.column(4);', '', 'form.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);', ...g, '', AC), KRT = (en, boy, sol, sag, bas = [], w = 130) => F('main(c)', P, ...bas, UI, 'var kart = ui.layout();', '', `kart.getCurrent().rxy(0.5, 0.5).wh(${en}, ${boy}).anchor(0.5, 0.5);`, ...sol, '', 'var sag = kart.column(4);', '', `sag.getCurrent().x(100).w(${w});`, ...sag, '', AC);
const TURLER = '["Kurt", "Tavuk", "Golem"]', KURT = `mappet.createMorph('{Name:"minecraft:wolf"}')`, OLCU = '.position(0, 0.5, 0).distance(2).wh(90, 110);';
const DV = ALT(KRT(230, 164, [`kart.morph(${KURT}).id("dost")` + OLCU], ['sag.textbox("Pamuk", 10).id("isim").h(18);', 'sag.trackpad(2).id("yas").integer().limit(1, 15).h(18);', `sag.stringList(${TURLER}, 0).id("tur").h(48);`, 'sag.toggle("Tasmalı", true).id("tasma").h(14);', 'sag.label("Tokluk").h(10);', 'sag.progress(0.6).id("tok").h(8);']), F('handler(c)', ''));
const ISIM = 'form.textbox("Pamuk", 10).id("isim").h(18);', YAS = 'form.trackpad(2).id("yas").h(18);', D2 = ALT(FORM('form.label("§lDost kartı").h(12);', 'form.button("Yaz").id("yaz").h(18);'), F('handler(c)', P, 'var ctx = p.getUIContext(),', '    veri = ctx.getData();', '', ...BL(SON('yaz'), 'p.send("§e" + veri.getString("isim") + ", yaş " + veri.getInt("yas"));')));
const TUR3 = ['var TUR = {', '    "Kurt": "Gece nöbet tutar, kemiği görünce nöbeti unutur.",', '    "Tavuk": "Her sabah yumurta bırakır, geceleri erken uyur.",', '    "Golem": "Köyü korur. Ağırdır, suda dibe çöker."', '};'];
const D3 = ALT(TUR3, FORM('form.label("§lDost kartı").h(12);', 'form.textbox("Kurt").id("tur").h(18);', 'form.label(TUR["Kurt"]).id("not").h(12);'), F('handler(c)', 'var ctx = c.getSubject().getUIContext(),', '    tur = ctx.getData().getString("tur");', '', 'if (ctx.getLast() === "tur") ctx.get("not").label(TUR[tur] || "");'));
const TUR4 = ['var TUR = { "Kurt": "wolf", "Tavuk": "chicken", "Golem": "villager_golem" };'], GOR = F('gorunus(tur)', `return mappet.createMorph('{Name:"minecraft:' + TUR[tur] + '"}');`), DM4 = 'ctx.get("dost").morph(gorunus(tur));';
const D4 = ALT(TUR4, GOR, KRT(230, 110, ['kart.morph(p.getMorph()).id("dost")' + OLCU], ['sag.label("§lDost kartı").h(12);', `sag.stringList(${TURLER}, 0).id("tur").h(48);`]), F('handler(c)', 'var ctx = c.getSubject().getUIContext(),', '    tur = ctx.getData().getString("tur");', '', ...BL(SON('tur'), '')));
const SEVILDI = 'p.send("§dPamuk kuyruğunu salladı!");', YILDIZ = 'kart.icon("favorite").id("sev").rx(1, -16).wh(16, 16).tooltip("Sev");';
const D5 = ALT(KRT(190, 110, [`kart.morph(${KURT})` + OLCU], ['sag.label("§lPamuk").h(12);', 'sag.label("Tokluk").h(10);', 'sag.progress(tok).h(8);'], ['var tok = p.getStates().getNumber("tok");'], 90), F('handler(c)', P, CTX, '', ...BL(SON('sev'), SEVILDI)));
const KAPI = 'form.toggle("Kapı açık", true).id("kapi").h(14);', D6 = ALT(FORM('form.label("§lKulübe").h(14);', KAPI, 'ui.sound("").id("ses");'), F('handler(c)', P, CTX, '', ...BL(SON('kapi'), '')));
const KAPIYAZ = 'p.getStates().setNumber("kapi", ctx.getData().getBoolean("kapi") ? 1 : 0);', GICIR = 'ctx.get("ses").sound("minecraft:block.wooden_door.close").play();';
const DOKUN = ALT(FORM('form.label("§lPamuk").h(12);', 'form.button("Sev").id("sev").h(18);', 'ui.getCurrent().keybind(18, "sev", "Sev");'), F('handler(c)', P, CTX, '', ...BL(SON('sev'), SEVILDI)));
// ---- Dünyalar: adımların ortam satırlarıyla aynı ----
const O5 = {defter: {xp: 40}, defterGoster: true}, O6 = {defter: {ayar_efekt: 0}, defterGoster: true}, OP = (sira, o = {}) => ({sira, ...o});
// ---- Tahta ----
const BLOK = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; }, BOS = [...BLOK('air', -14, 64, -4, 14, 74, 24), ...BLOK('grass', -8, 63, -4, 9, 63, 16)];
const B = (y, yazi, r, an, son, punto = 130) => ({t: 'buyuk', x: 0, w: 1920, y, yazi, punto, r, an, ...(son ? {son} : {})}), ALTA = (y, l, punto) => l.map(([yazi, r, an], i) => B(y, yazi, r, an, l[i + 1]?.[2], punto)), KUTU = (x, y, boy, ad, r, an, deger) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger}), KOD = (x, y, w, yazi, r, an, son, punto = 76) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi].flat(), ...(son ? {son} : {})});
const KAGIT = (x, y, w, baslik, isler, an, okuma, son) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(okuma ? {okuma} : {}), ...(son ? {gizle: son} : {})}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o}), HARF = (x, y, boy, yazi, gir, bas) => ({t: 'tus', x, y, boy, yazi, gir, bas}), TOZ = (an, x, y, z, n = 14, d = 0.4, ad = 'cloud') => [an, ad, x, y, z, n, d, 0];
const KIM = (tur, x, z, ad, o) => ({tur, x, z, yon: 180, ...(ad ? {ad} : {}), ...o});
/** On bloklu çubuk: n tanesi dolu */
const CUBUK = (n, m = 5) => Array.from({length: 10}, (_, i) => ['wool', 5 - i, 65, 9, i < n ? m : 7]);
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], CAL = (z) => [z, 'tikla', 'calistir'], BAS = (z, id) => [z, 'panelbas', 'ui/' + id], YZ = (z, id, m, sil) => [z, 'panelyaz', 'ui/' + id, m, sil], FR = (z, yer) => [z, 'fare', yer], UF = (z, id) => [z, 'fare', 'panel:ui/' + id], ET = (z, id, yazi, renk, son) => [z, 'etiket', 'panel:ui/' + id, yazi, renk, son], KAP = (z) => [z, 'panelbas', 'ui-kapat'], IPU = [['ipucu']];
/** Bir kodun satırlarında metin değiştirir */
const DEG = (l, a, b) => l.map((x) => x.replace(a, () => b)), SIL = (l, a) => l.filter((x) => !x.includes(a));

export default ders(oku({
  slug: 'bilesenler', no: 98, seviye: 'zor', baslik: 'Bütün bileşenler',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kod: C5, ortam: O5, duzen: 'oyun', on: 1.4, art: 0.9, c: [
      'Bu benim karakter kartım. Adımı yazıyorum, gücümü artırıyorum.',
      ['Okçu oluyorum. Kahraman da değişti, açıklama da!', null, 0.3],
      ['Bir de büyücü. Altta deneyim çubuğum, köşede kapatma simgem var.', null, 0.3],
    ], i: [[2, 'tikla', 'calistir'], YZ('@0:adımı', 'ad', 'Ayla', 6), BAS('@0:gücümü', 'guc/cok'), BAS('@0:artırıyorum', 'guc/cok'), BAS('@1', 'sinif/1'), ['@1:kahraman', 'kutla', 'panel:ui/kahraman'], BAS('@2', 'sinif/2'), BAS('@2:kapatma', 'kapat')]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 6, kod: C6, ortam: O6, duzen: 'oyun', on: 1.4, art: 1.2, c: [
      'Bu da ayar pencerem. Müziği kapatıyorum, pencereyi de.',
      ['Yeniden açıyorum. Unutmamış! İkisini de bugün sen kuracaksın.', null, 0.3],
    ], i: [[2, 'tikla', 'calistir'], BAS('@0:müziği', 'muzik'), KAP('@0:pencereyi'), CAL('@1'), UF('@1:unutmamış', 'muzik'), ['@1:unutmamış', 'kutla', 'panel:ui/muzik']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 2, kod: B2, ortam: OP(0), duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste pencereyi düzgün dizdin. Ama oyuncu hâlâ yalnız düğmeye basabiliyor.',
      'Bugün oyuncu yazacak, sayı girecek, seçecek. Dönen bir kahraman, bir çubuk, bir de kısayol koyacaksın.',
    ], perde: {gorsel: GIRIS(98, 'Zor', 'Bütün bileşenler', [['Yazı, sayı ve liste', '@1:yazacak'], ['Dönen kahraman', '@1:dönen'], ['Çubuk, simge ve kısayol', '@1:çubuk'], ['Unutmayan ayarlar', '@1:koyacaksın']])}},
    // ---- 1: hangi iş, hangi parça ----
    {ad: 'form', kisim: 'anlat', bolum: 'Her soruya kendi kutusu', gosteri: true, adim: 2, kod: B2, ortam: OP(0), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Kurdun Pamuk’u veterinere götürdün, önüne bir form koydular. Adını yazarsın, yaşını sayıyla girersin, türünü işaretlersin.',
      'Tür için boş çizgi koysalardı, biri kurt yazar, biri köpek, biri de kocaman tüy yumağı.',
      'O yüzden kural şu. Seçenek belliyse yazdırma, seçtir.',
    ], perde: {gorsel: [
      OYUN(130, 40, 900, 720, 'Veteriner', {bak: [[0, 0.5, 1, 0, 8, 1.9]], canlilar: [KIM('villager', 1.9, 5.6, 'Veteriner', {salla: ['@0:form', '@1:biri', '@2:kural']}), KIM('wolf', -0.9, 4.6, 'Pamuk', {unlem: '@1:kocaman'})], ek: [[0, [...BOS, ...BLOK('planks', -4, 63, 3, 5, 63, 8), ...BLOK('wool', -4, 64, 8, 5, 67, 8, 0), ...BLOK('bookshelf', -4, 64, 7, -3, 66, 7), ['glowstone', 3, 67, 7]]]], parcacik: [TOZ('@2:seçtir', -0.9, 65.4, 4.6, 12, 0.5, 'heart')]}),
      KAGIT(1090, 90, 690, 'Kayıt formu', [['Adı: Pamuk', '@0:adını'], ['Yaşı: 2', '@0:yaşını'], ['Türü: ( ) Tavuk', '@0:türünü'], ['           (x) Kurt', '@0:işaretlersin']], 4, [[1, '@0:adını'], [2, '@0:yaşını'], [4, '@0:işaretlersin']]),
      ...ALTA(850, [['Her soruya kendi kutusu', 'mavi', 8], ['Boş çizgi, bin çeşit cevap', 'pembe', '@1'], ['Belliyse yazdırma, seçtir', 'yesil', '@2:seçenek']]),
    ]}},
    {ad: 'vitrin', kisim: 'anlat', gosteri: true, adim: 2, kod: DV, ortam: OP(1), duzen: 'oyun', on: 1.3, art: 1, c: [
      'Pencerede de her sorunun bir parçası var. textbox, oyuncu yazar. trackpad, sayı girer.',
      ['stringList, hazır seçeneklerden birini seçtirir. toggle, açar ya da kapatır.', null, 0.2],
      ['progress dolan bir çubuk, yalnız gösterir. morph ise bir görünüş çizer, tutup çevirebilirsin.', null, 0.2],
    ], i: [[2, 'tikla', 'calistir'], ET('@0:textbox', 'isim', 'textbox', 'mavi', '@0:trackpad-3'), YZ('@0:oyuncu', 'isim', 'lar'), ET('@0:trackpad', 'yas', 'trackpad', 'mor', '@1-4'), BAS('@0:sayı', 'yas/cok'), ET('@1', 'tur', 'stringList', 'yesil', '@1:toggle-3'), BAS('@1:birini', 'tur/1'), ET('@1:toggle', 'tasma', 'toggle', 'turuncu', '@2-4'), BAS('@1:kapatır', 'tasma'), ET('@2:morph', 'dost', 'morph', 'pembe', '@son'), UF('@2:tutup', 'dost')]},
    {ad: 'sira1', gorev: 1, duzen: 'soru', c: ['Sıra sende. Altı iş, altı parça. Kendine sor, oyuncu yazacak mı, seçecek mi, yoksa yalnız bakacak mı?'], i: [FR('@0:altı', 'parca-0'), ['@0:altı', 'isaret', 'parca-0'], FR('@0:yazacak', 'kutu-0'), FR('@0:seçecek', 'kutu-2'), FR('@0:bakacak', 'kutu-4')]},
    // ---- 2: ad ve güç ----
    {ad: 'isim', bolum: 'Yazı ve sayı', gosteri: true, adim: 2, kod: D2, ortam: OP(2), duzen: 'esit', on: 0.5, art: 1, c: [
      'Pamuk’un kartına iki kutu ekliyorum. Adı en çok on harf. Yaşı ikiden başlasın.',
      ['Uzun bir ad deniyorum. Onuncu harfte durdu!', null, 0.3],
      ['Yaşını azaltıyorum. Bir, sıfır, eksi bir! Daha doğmamış.', null, 0.2],
      ['Sayı alanına sınır koymazsan böyle olur. integer kesri yasaklar, limit en azı ve en çoğu koyar.', null, 0.2],
      ['Şimdi basıyorum, basıyorum. Birden aşağı inmiyor!', null, 0.3],
    ], i: [['@0:adı', 'ekle', 8, '    ' + ISIM], ['@0:yaşı', 'ekle', 9, '    ' + YAS], FR('@0:başlasın', '10:trackpad(2)'), CAL('@1-8'), YZ('@1:uzun+8', 'isim', 'Pamukşekeri Bey', 5), UF('@1:onuncu', 'isim'), BAS('@2:bir', 'yas/az'), BAS('@2:sıfır', 'yas/az'), BAS('@2:eksi', 'yas/az'), ['@3:integer', 'arasina', 10, '.h(18)', '.integer()'], ['@3:limit', 'arasina', 10, '.h(18)', '.limit(1, 15)'], CAL('@4-10'), BAS('@4:basıyorum', 'yas/az'), BAS('@4:basıyorum#2', 'yas/az'), BAS('@4:birden', 'yas/az'), ['@4:inmiyor', 'kutla', 'panel:ui/yas']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Başlıkla Kaydet’in arasına iki kutu ekle. Ad en çok on altı harf, güç bir ile on arasında tam sayı.',
      'İkisi de sag sütununun içinde olsun. Yükseklik on sekiz. Yazmazsan görünür ama basılmaz.',
    ], i: [['@0:arasına', 'isaret', '12:sag.label', '@1'], FR('@0:ad', 'gorev'), FR('@1:sag', '9:var sag'), FR('@1:yükseklik', '14:.h(18)')]},
    // ---- 3: seçtir ----
    {ad: 'kurrt', bolum: 'Yazdırma, seçtir', gosteri: true, adim: 3, kod: D3, ortam: OP(3), duzen: 'esit', on: 0.5, art: 1, c: [
      'Burada tür elle yazılıyor, açıklama da tablodan geliyor. Bir harfi fazla yazıyorum.',
      ['Açıklama kayboldu. Tabloda kurrt diye biri yok!', null, 0.5],
      ['Listeye çeviriyorum. Köşeli parantezde üç ad. Sondaki sıfır, baştan seçili olan sıra.', null, 0.2],
      ['Her satır on altı piksel, üç satır kırk sekiz eder.', null, 0.2],
      ['Bir şey daha var. Açıklama kutudan taşıyor. label tek satırdır. text ise satırlara böler, boyunu da kendi bulur.', null, 0.2],
      ['Tavuk, golem. Yanlış yazacak bir şey kalmadı!', null, 0.4],
    ], i: [[2, 'fare', '7:function main'], CAL('@0+12'), FR('@0:tablodan', '2:"Kurt"'), YZ('@0:fazla', 'tur', 'rt', 1), UF('@1:kayboldu', 'tur'), ['@2:listeye', 'degistir', 15, 'textbox("Kurt")', `stringList(${TURLER}, 0)`], FR('@2:sondaki', '15:0)'), ['@3:her', 'degistir', 15, 'h(18)', 'h(48)'], CAL('@3:üç'), FR('@4:taşıyor', '16:form.label'), ['@4:text', 'degistir', 16, 'label(TUR["Kurt"]).id("not").h(12)', 'text(TUR["Kurt"]).id("not")'], CAL('@5-12'), BAS('@5:tavuk', 'tur/1'), BAS('@5:golem', 'tur/2'), ['@5:kalmadı', 'kutla', 'panel:ui/tur']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Sınıf kutusunu listeye çevir, üç ad tablodaki gibi yazılsın, ilki seçili gelsin.',
      'Sonra açıklamayı satırlara bölünen parçaya çevir. Kimlikler aynı kalsın, handler onları arıyor.',
    ], i: [['@0:sınıf', 'isaret', '21:sag.textbox', '@1'], FR('@0:tablodaki', '2:"Savaşçı"'), ['@1:açıklamayı', 'isaret', '22:sag.label'], FR('@1:handler', '40:ctx.get')]},
    // ---- 4: kahraman ----
    {ad: 'foto', bolum: 'Dönen kahraman', gosteri: true, adim: 4, kod: B4, ortam: OP(4), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Morph kutusu bir fotoğrafçıdır. position, neresine baktığı. Ayağına bakarsa yüzü çıkmaz, bir blok yukarı, gövdesine baksın.',
      'distance, kaç adım geride durduğu. Yaklaşırsa kocaman, uzaklaşırsa minik çıkar. Üç blok tam boy.',
      'Bir tuzak var. Morph bir kostümdür, giyince iskelet olursun. Kostümü olmayan oyuncunun morph’u da yoktur. Fotoğraf boş çıkar!',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 760, 'Fotoğrafçı', {bak: [[0, 0.5, 2.2, 0, 38, 1.6], ['@0:gövdesine', 0.5, 2.2, 0, 2, 1.3], ['@1:yaklaşırsa', 0.5, 4.2, 0, 2, 1.4], ['@1:uzaklaşırsa', 0.5, -6, 0, 2, 1.4], ['@1:üç', 0.5, 2, 0, 2, 1.3]],
        canlilar: [KIM('player', 0.5, 5.6, undefined, {bit: '@2:giyince', salla: ['@0:yüzü', '@1:tam']}), KIM('skeleton', 0.5, 5.6, 'Kostüm', {bas: '@2:giyince', bit: '@2:olmayan'}), KIM('player', 0.5, 5.6, 'Kostüm yok', {bas: '@2:olmayan', bit: '@2:fotoğraf'})], ek: [[0, [...BOS, ...BLOK('wool', -3, 64, 9, 4, 68, 9, 3)]]], parcacik: [TOZ('@2:giyince', 0.5, 65, 5.4, 26, 0.5), TOZ('@2:olmayan', 0.5, 65, 5.4, 26, 0.5), TOZ('@2:fotoğraf', 0.5, 65, 5.4, 30, 0.6, 'largesmoke')]}),
      KOD(254, 860, 1412, 'kart.morph(...).position(0, 1, 0)', 'mavi', '@0:position', '@1', 66), KOD(254, 860, 1412, 'kart.morph(...).distance(3)', 'yesil', '@1', '@2', 78), B(860, 'Nereye bakıyor?', 'mavi', 4, '@0:position'), B(850, 'Kostüm yoksa kutu boş', 'pembe', '@2'),
    ]}},
    {ad: 'morf', gosteri: true, adim: 4, kod: D4, ortam: OP(5), duzen: 'esit', on: 0.5, art: 1, c: [
      'Kartın soluna Pamuk’u koyacağım. Bu satır, oyuncunun kendi morph’unu istiyor. Çalıştırıyorum.',
      ['Sol taraf bomboş. Üstümde kostüm yok ki.', null, 0.2],
      ['Tarifi ben vereyim. Hazır gorunus fonksiyonuna kurt diyorum. İşte Pamuk!', null, 0.2],
      ['Ama tavuk seçince değişmiyor. Kartı açan main, bir kez çalışır.', null, 0.3],
      ['Seçimi duyan yer handler. Orada kutuyu kimliğiyle bulup yeni morph veriyorum.', null, 0.2],
      ['Tavuk! Golem! Pencere hiç kapanmadı.', null, 0.3],
    ], i: [FR('@0:satır', '15:p.getMorph()'), CAL('@0:çalıştırıyorum'), UF('@1', 'dost'), ['@2', 'degistir', 15, 'p.getMorph()', 'gorunus("Kurt")'], CAL('@2:kurt'), ['@2:işte', 'kutla', 'panel:ui/dost'], BAS('@3:tavuk', 'tur/1'), UF('@3:değişmiyor', 'dost'), FR('@3:main', '8:main'), ['@4:orada', 'yaz', 33, '        ' + DM4], CAL('@5-12'), BAS('@5', 'tur/1'), BAS('@5:golem', 'tur/2'), ['@5:pencere', 'kutla', 'panel:ui/dost']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende, iki yer var. main içinde kartın soluna kahramanı koy, savaşçı olarak başlasın.',
      'Fotoğraf ayarları bir blok yukarı, üç blok geri. Kutusu doksana yüz altmış.',
      'handler içinde de, sınıf seçilince kahramana yeni görünüşünü ver.',
    ], i: [['@0:soluna', 'isaret', '18:kart.getCurrent()', '@1'], FR('@0:savaşçı', '7:function gorunus'), FR('@1', 'gorev'), ['@2', 'isaret', '46:ctx.get("aciklama")']]},
    // ---- 5: çubuk, simge, tuş ----
    {ad: 'cubuk', bolum: 'Çubuk, simge, kısayol', gosteri: true, adim: 5, kod: B5, ortam: OP(6), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Çubuk, sıfır ile bir arasında bir sayı ister. Sıfır boş, bir dolu. Sıfır virgül dört, yüzde kırkıdır.',
      'Kırk yazarsan? Birden büyük her sayı bir sayılır. Çubuk hep dolu görünür!',
      'Deneyim yüz üzerinden tutuluyorsa, yüze böl.',
    ], perde: {gorsel: [
      OYUN(260, 40, 1400, 700, 'On bloklu çubuk', {bak: [[0, 0.5, 3.6, 0, 2, 1.7]], ek: [[0, [...BOS, ...CUBUK(0)]], ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ['@0:bir#2+' + n * 2, CUBUK(n)]), ['@0:virgül', CUBUK(0)], ...[1, 2, 3, 4].map((n) => ['@0:dört+' + n * 4, CUBUK(n)]), ...[5, 6, 7, 8, 9, 10].map((n) => ['@1:kırk+' + n * 2, CUBUK(n, 14)]), ...[9, 8, 7, 6, 5, 4].map((n, i) => ['@2:yüze+' + i * 3, CUBUK(n)])], canlilar: [KIM('chicken', 3.4, 7, undefined, {bas: '@1:dolu'})], parcacik: [TOZ('@1:dolu', 0.5, 66, 8.4, 24, 2, 'angryVillager'), TOZ('@2:yüze+18', 0.5, 66, 8.4, 24, 2, 'happyVillager')]}),
      ...[['0 boş, 1 dolu', 'mavi', 6, '@0:virgül']].map(([y, r, a, s]) => B(820, y, r, a, s)), KOD(250, 830, 1420, 'sag.progress(0.4).h(8)', 'yesil', '@0:virgül', '@1', 90), KOD(250, 830, 1420, 'sag.progress(40).h(8)', 'pembe', '@1', '@2', 94), KOD(250, 830, 1420, 'sag.progress(xp / 100).h(8)', 'yesil', '@2', undefined, 78),
    ]}},
    {ad: 'tok', gosteri: true, adim: 5, kod: D5, ortam: OP(7, {defter: {tok: 40}, defterGoster: true}), duzen: 'esit', on: 0.5, art: 1, c: [
      'Pamuk’un tokluğu defterde kırk, ama çubuk tıka basa dolu. Yüze bölüyorum.',
      ['Şimdi doğru, kırk. Köşeye bir de yıldız simgesi koyuyorum. Sağ kenardan on altı piksel içeri.', null, 0.3],
      ['Simgenin yazısı yok, ne işe yaradığını tooltip söyler. Fareyi üstünde tutunca çıkar.', null, 0.2],
      ['Basıyorum. Pamuk kuyruğunu salladı!', null, 0.3],
    ], i: [CAL('@0'), FR('@0:defterde', 'defter'), FR('@0:çubuk', '16:sag.progress'), ['@0:yüze', 'degistir', 16, 'progress(tok)', 'progress(tok / 100)'], CAL('@1-14'), ['@1:köşeye', 'ekle', 16, '\n    ' + YILDIZ], CAL('@2+10'), FR('@2:tooltip', '18:tooltip'), UF('@2:fareyi+6', 'sev'), ET('@2:üstünde+4', 'sev', 'Sev', 'mor', '@3-6'), BAS('@3', 'sev'), KAP('@3:pamuk'), ['@3:salladı', 'kutla', 'sohbet']]},
    {ad: 'zarf', gosteri: true, adim: 5, kod: B5, ortam: OP(6), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Aynı işi bir tuşa da bağlayabilirsin. Her tuşun numarası var. E on sekiz, Q on altı.',
      'Simgeye basınca adı getLast kutusunda gelir. Tuşa basınca o kutu boştur, ad getHotkey kutusuna düşer.',
      'handler ikisine de bakmalı. Hangisinde sev yazıyorsa, Pamuk sevilir.',
    ], perde: {gorsel: [
      OYUN(1020, 40, 580, 700, 'Pamuk', {bak: [[0, 0.5, 1.6, 0, 14, 1.7]], canlilar: [KIM('wolf', 0.5, 4.6, 'Pamuk', {yol: [[0, 0.5, 4.6], ['@2:pamuk', 0.5, 4.6], ['@2:sevilir', 0.5, 3.9]]})], ek: [[0, BOS]], sohbet: [['@1:simgeye+16', '§dPamuk kuyruğunu salladı!'], ['@2:pamuk', '§dPamuk kuyruğunu salladı!']], parcacik: [TOZ('@1:simgeye+16', 0.5, 65.2, 4.6, 10, 0.5, 'heart'), TOZ('@2:pamuk', 0.5, 65.2, 4.4, 14, 0.6, 'heart')]}),
      HARF(480, 150, 190, 'E', 4, '@1:tuşa'), HARF(800, 150, 190, 'Q', 8, '@0:q'), KOD(390, 270, 180, '18', 'mavi', '@0:on', undefined, 70), KOD(710, 270, 180, '16', 'mor', '@0:on#2', undefined, 70),
      KUTU(340, 470, 280, 'getLast', 'turuncu', '@1', [['@1:adı', 'sev'], ['@1:tuşa', '""']]), KUTU(660, 470, 280, 'getHotkey', 'yesil', '@1:kutusunda', [['@1:düşer', 'sev']]),
      B(900, 'Her tuşun bir numarası var', 'mavi', 8, '@1', 100), B(900, 'Simge getLast, tuş getHotkey', 'turuncu', '@1', '@2', 90),
      KOD(170, 930, 1580, 'getLast() === "sev" || getHotkey() === "sev"', 'sari', '@2', undefined, 58),
    ]}},
    {ad: 'dokun', bolum: 'Küçük bir soru', gosteri: true, adim: 5, kod: DOKUN, ortam: OP(11), duzen: 'kod', c: ['Küçük bir soru. Bu kartta düğme çalışıyor, ama E tuşuna basınca Pamuk kıpırdamıyor. Tuşu duymayan satır hangisi? Üstüne dokun.'], i: [FR('@0', '1:function main'), FR('@0:düğme', '9:form.button'), FR('@0:tuşuna', '10:ui.getCurrent().keybind')],
      dokun: {dogru: ['20:if (ctx.getLast()'], yakin: ['10:ui.getCurrent().keybind', '18:var ctx', '22:p.send'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende, üç küçük iş. Açıklamanın altına deneyim çubuğu, köşeye kapatma simgesi.',
      'Q tuşunu, yani on altıyı, pencerenin köküne bağla. O da kapat desin.',
      'handler içinde ikisini de dinle, gelince pencereyi kapat.',
    ], i: [['@0:açıklamanın', 'isaret', '29:sag.text', '@1'], FR('@0:köşeye', 'gorev'), ['@1:köküne', 'isaret', '16:var ui', '@2'], FR('@2:ikisini', '40:ctx.isClosed')]},
    // ---- 6: ayarlar ----
    {ad: 'kulube', bolum: 'Zor hali: unutmayan ayar', gosteri: true, adim: 6, kod: D6, ortam: OP(8, {defter: {kapi: 1}, defterGoster: true}), duzen: 'esit', on: 0.5, art: 1, c: [
      'Pamuk’un kulübesinde bir anahtar var. Kapıyı kapatıp pencereden çıkıyorum. Yeniden açıyorum.',
      ['Kapı yine açık! Kimse deftere yazmadı, açılırken de bakmadı.', null, 0.3],
      ['Değişince deftere yazıyorum. Açıksa bir, kapalıysa sıfır.', null, 0.2],
      ['Açılırken de defterden okuyorum. Bir de gıcırtı ekliyorum. play demezsem ses çalmaz.', null, 0.2],
      ['Kapatıyorum, gıcırdadı. Çıkıp yeniden açıyorum. Hâlâ kapalı, hatırladı!', null, 0.3],
    ], i: [CAL('@0'), BAS('@0:kapıyı', 'kapi'), KAP('@0:pencereden'), CAL('@0:yeniden'), UF('@1', 'kapi'), FR('@1:deftere', 'defter'), ['@2:deftere', 'yaz', 22, '        ' + KAPIYAZ], ['@3:defterden', 'degistir', 9, 'true', 'p.getStates().getNumber("kapi") === 1'], ['@3:gıcırtı', 'ekle', 22, '        ' + GICIR], CAL('@4-14'), BAS('@4', 'kapi'), KAP('@4:çıkıp'), CAL('@4:yeniden'), ['@4:hatırladı', 'kutla', 'panel:ui/kapi']]},
    {ad: 'zil', gosteri: true, adim: 6, kod: B6, ortam: OP(9), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Bir tuzak daha. Zilin sesini kapatıyorsun, ama tam o basışta zil bir daha çalıyor!',
      'Çünkü zil eski kayda baktı. Defterde hâlâ bir yazıyordu.',
      'Sırayı çevir. Kaydet, sonra sor. Defter artık sıfır diyor, zil susuyor.',
    ], perde: {gorsel: [
      OYUN(330, 40, 600, 740, 'Zil', {bak: [[0, 0.5, 1.4, 0, 6, 1.9]], canlilar: [KIM('player', 1.7, 5, 'Sen', {yon: 205, salla: ['@0:kapatıyorsun', '@2:kaydet']}), KIM('wolf', -1, 5.2, 'Pamuk', {unlem: '@0:çalıyor', bit: '@2'}), KIM('wolf', -1, 5.2, 'Pamuk', {bas: '@2'})], ek: [[0, [...BOS, ['fence', 0, 64, 7], ['fence', 0, 65, 7], ['gold_block', 0, 66, 7]]]], parcacik: [...['@0:zil', '@0:daha#2'].map((z) => TOZ(z, 0.5, 67.4, 7, 12, 0.6, 'note')), TOZ('@2:susuyor', -1, 65.4, 5, 10, 0.5, 'heart')]}),
      KAGIT(970, 40, 600, 'Yanlış sıra', [['Zil çalsın mı?', 8], ['Kaydet', 14]], 6, [[1, '@0:çalıyor'], [2, '@1:hâlâ']], '@2-4'), KAGIT(970, 40, 600, 'Doğru sıra', [['Kaydet', '@2:kaydet'], ['Zil çalsın mı?', '@2:sor']], '@2', [[1, '@2:kaydet'], [2, '@2:sor']]),
      KUTU(1130, 470, 260, 'ayar_ses', 'sari', 8, [[12, '1'], ['@2:kaydet', '0']]),
      ...ALTA(850, [['Kapatırken bile çaldı!', 'pembe', '@0:ama'], ['Zil eski kayda baktı', 'turuncu', '@1'], ['Kaydet, sonra sor', 'yesil', '@2']]),
    ]}},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Üç anahtar defterdeki haliyle açılsın. acikMi bunu senin için söylüyor.',
      'Değişeni deftere yaz. Sonra düğme sesi açıksa, tik parçasına tıklama sesini verip çal.',
      'Tıklama sesinin adı ekranda. Unutursan ipucunda da yazıyor.',
    ], i: [['@0:üç', 'isaret', '27:liste.toggle', '@1'], FR('@0:acikMi', '8:function acikMi'), ['@1:değişeni', 'isaret', '43:var id'], FR('@1:tik', '23:"tik"'), ['@2', 'etiket', '23:"tik"', 'minecraft:ui.button.click', 'sari', '@son']]},
    // ---- 7: kendi oyununda ----
    {ad: 'evde', gorev: 7, bolum: 'Kendi oyununda yap', duzen: 'soru', c: [
      'Şimdi kendi oyununda dene. Kartı aç, kendi derini yaz, kahramanı fareyle çevir.',
      'Listenin altındaki yazılar yolu gösteriyor. Oyunun yanında değilse, bu adımı geçebilirsin.',
    ], i: [FR('@0:kartı', 'madde-0'), FR('@0:derini', 'madde-1'), FR('@0:kahramanı', 'madde-2')]},
    // ---- Kapanış ----
    {ad: 'ozet', bolum: 'Özet', gosteri: true, adim: 5, kod: C5, ortam: OP(10, O5), duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Seçenek belliyse liste, iki halliyse anahtar, sayıysa sayı alanı. Yazı kutusu en son çare.',
      'label tek satır, text çok satır. Çubuk sıfır ile bir arası ister.',
      'Düğmenin adı getLast ile gelir, kısayolunki getHotkey ile.',
    ], perde: {gorsel: OZET([['Yazdırma, seçtir', '@0'], ['label tek satır, text çok satır', '@1'], ['Çubuk 0 ile 1 arası', '@1:çubuk'], ['Düğme getLast, tuş getHotkey', '@2']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', on: 0.4, art: 0.6, c: [
      'Karakter kartını sıfırdan kurdun, eline sağlık! Peki oyuncunun yazdığı ad, sana tam ne zaman geliyor? Sıradaki derste o yolu izleyeceğiz.',
    ], i: [['@0:kurdun', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {dogru: ['s1-dogru'], ipucu: ['s1-ipucu'], tasi: {0: 's1-ad', 1: 's1-guc', 2: 's1-sinif', 3: 's1-muzik', 4: 's1-deneyim', 5: 's1-kahraman'}},
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-bos', hicsohbet: 's2-genel', eksik: 's2-genel'},
      durum: [
        {hata: null, yok: 'textbox|textarea|trackpad', kod: 'openUI', ad: 's2-bos', yer: '~sag.label'}, {hata: true, kod: 'textbox\\([^\\n]*\\.(?:limit|max|integer)\\(', ad: 's2-karisik', yer: '~textbox(', yazi: 'Harf sınırı parantezin içinde: textbox("Gezgin", 16)'},
        {neden: '^Ekranda açık', ad: 's2-acilmadi', yer: '~openUI'}, {kod: '\\b(?:ui|kart)\\.(?:textbox|trackpad)', ad: 's2-disarida', yer: '~.textbox('}, {neden: '"guc" bileşeninin yüksekliği', ad: 's2-boy', yer: '~trackpad('}, {neden: 'yüksekliği 0', ad: 's2-boy', yer: '~textbox('},
        {neden: '^Pencerede id\'si "ad" olan', kod: 'textbox', ad: 's2-kimlik', yer: '~textbox('}, {neden: '^Pencerede id\'si "ad" olan', ad: 's2-adyok', yer: '~trackpad(', iyi: true}, {neden: 'tanesi sığdı', ad: 's2-onalti', yer: '~textbox('},
        {neden: '"guc" olan', kod: 'trackpad', ad: 's2-kimlik', yer: '~trackpad('}, {neden: '"guc" olan', ad: 's2-gucyok', yer: '~textbox(', iyi: true}, {neden: 'alan undefined', ad: 's2-yazi', yer: '~"guc"'},
        {neden: '^Güce 25', ad: 's2-sinir', yer: '~trackpad(', iyi: true}, {neden: '^Güce -4', ad: 's2-enaz', yer: '~trackpad('}, {neden: '^Güce 4', ad: 's2-tam', yer: '~trackpad(', iyi: true}, {neden: '^Ad Ayla', ad: 's2-handler', yer: '~p.send'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-bos', hicsohbet: 's3-genel', eksik: 's3-genel'},
      durum: [
        {kod: 'textbox\\("Savaşçı"[\\s\\S]*sag\\.label\\(SINIF', ad: 's3-bos', yer: '~sag.textbox("Savaşçı")'}, {hata: true, kod: 'stringList\\( *"', ad: 's3-koseli', yer: '~stringList(', yazi: 'Adlar tek listede dursun: stringList(["...", "...", "..."], 0)'}, {neden: '^Ekranda açık', ad: 's2-acilmadi', yer: '~openUI'},
        {neden: '^"sinif" hâlâ', ad: 's3-hala', yer: '~sag.textbox("Savaşçı")', iyi: true}, {neden: '"sinif" olan', ad: 's3-kimlik', yer: '~stringList('}, {neden: '^Listede', kod: 'stringList\\(\\["[^"]*,', ad: 's3-tektirnak', yer: '~stringList('}, {neden: '^Listede', ad: 's3-adlar', yer: '~stringList('},
        {neden: '^Pencere açılınca', kod: '\\] *, *[1-9]', ad: 's3-sira', yer: '~stringList('}, {neden: '^Pencere açılınca', ad: 's3-sifir', yer: '~stringList(', iyi: true}, {neden: 'yüksekliği 0', ad: 's3-boy', yer: '~stringList('},
        {yok: 'id\\("aciklama"\\)', ad: 's3-kimlik2', yer: '~SINIF["Savaşçı"]'}, {neden: 'açıklamada', ad: 's3-handler', yer: '~ctx.get("aciklama")'}, {neden: '^Açıklama tek', ad: 's3-text', yer: '~sag.label(SINIF', iyi: true},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos', hicsohbet: 's4-genel', eksik: 's4-genel'},
      durum: [
        {hata: null, yok: '\\.morph\\(', kod: 'openUI', ad: 's4-bos', yer: '~kart.getCurrent()'}, {hata: true, kod: 'gorunus\\( *(?:Sava|\\))', ad: 's4-tirnak', yer: '~kart.morph'}, {hata: true, kod: 'gorunus\\("(?!Savaşçı"|Okçu"|Büyücü")', ad: 's4-tablo', yer: '~kart.morph', yazi: 'Ad tablodaki gibi yazılmalı: gorunus("Savaşçı")'}, {neden: '^Ekranda açık', ad: 's2-acilmadi', yer: '~openUI'},
        {neden: '^Kartta morph kutusu yok', ad: 's4-kutu', yer: '~kart.getCurrent()', iyi: true}, {neden: 'ama boş', kod: 'getMorph', ad: 's4-kostum', yer: '~getMorph'}, {neden: 'ama boş', ad: 's4-metin', yer: '~kart.morph'}, {neden: '^Kahraman', ad: 's4-savasci', yer: '~kart.morph'}, {neden: '^Morph kutusu \\d', ad: 's4-boy', yer: '~.morph(gorunus("'},
        {kod: '\\.morph\\(gorunus\\("sinif"\\)', ad: 's4-kutuadi', yer: '~gorunus("sinif")'}, {kod: 'ctx\\.get\\("kahraman"\\)', yok: 'id\\("kahraman"\\)', ad: 's4-kimlik', yer: '~kart.morph'}, {neden: '^Liste seçilemedi|ama kahramanda', kod: 'kart\\.morph\\([^\\n]*\\.wh\\( *(?:1[1-9]\\d|[2-9]\\d\\d)', ad: 's4-ortuyor', yer: '~.morph(gorunus("'},
        {neden: 'ama kahramanda', kod: 'ctx\\.get\\("kahraman"\\)', ad: 's4-sabit', yer: '~ctx.get("kahraman")'}, {neden: 'ama kahramanda', ad: 's4-handler', yer: '~ctx.get("aciklama")', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2', 's5-ipucu3'], goster: 's5-goster', tani: {degismedi: 's5-bos', hicsohbet: 's5-genel', eksik: 's5-genel'},
      durum: [
        {hata: null, yok: 'progress\\(|icon\\(|keybind\\(|getHotkey', kod: 'openUI', ad: 's5-bos', yer: '~sag.text('}, {hata: true, kod: 'ui\\.keybind\\(', ad: 's5-kok', yer: '~ui.keybind', yazi: 'Tuş, pencerenin kendisine bağlanır: ui.getCurrent().keybind(...)'}, {neden: '^Ekranda açık', ad: 's2-acilmadi', yer: '~openUI'},
        {neden: '^Kartta görünen', kod: 'progress\\(', ad: 's5-boy', yer: '~progress('}, {neden: '^Kartta görünen', ad: 's5-cubuk', yer: '~sag.text(', iyi: true}, {neden: '^Deneyim', kod: '(?:progress|value)\\( *(?:xp *\\)|\\d{2})', ad: 's5-dolu', yer: '~progress('}, {neden: '^Deneyim', kod: '(?:progress|value)\\( *0?\\.\\d', ad: 's5-elle', yer: '~progress('}, {neden: '^Deneyim', ad: 's5-yuz', yer: '~progress('},
        {neden: 'bir simge değil', ad: 's5-dugme', yer: '~.id("kapat")'}, {neden: '"kapat" olan', kod: 'icon\\(', ad: 's5-kimlik', yer: '~icon('}, {neden: '"kapat" olan', ad: 's5-simge', yer: '~openUI', iyi: true}, {neden: 'ipucu yok', ad: 's5-ipucuyok', yer: '~icon(', iyi: true}, {neden: '^Simgeye basılamadı', ad: 's5-yer', yer: '~icon('}, {neden: '^Simgeye basıldı', ad: 's5-kapanmadi', yer: '~ctx.isClosed()', iyi: true},
        {neden: '^Q\'ya', yok: 'keybind\\(', ad: 's5-tus', yer: '~var kart = ui.layout()', iyi: true}, {neden: '^Q\'ya', kod: 'keybind\\( *(?!16\\b)', ad: 's5-kod', yer: '~keybind('}, {neden: '^Q\'ya', yok: 'getHotkey', ad: 's5-hotkey', yer: '~ctx.getLast() === "kapat"', iyi: true}, {neden: '^Q\'ya', ad: 's5-ad', yer: '~keybind('},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos', hicsohbet: 's6-genel', eksik: 's6-genel'},
      durum: [
        {hata: null, yok: 'acikMi\\(p, *(?:AYAR|")|setNumber|setString|\\.play\\(', kod: 'openUI', ad: 's6-bos', yer: '~liste.toggle'}, {hata: true, kod: 'acikMi\\( *AYAR', ad: 's6-kim', yer: '~liste.toggle', yazi: 'İki şey ister: acikMi(p, AYAR[i].id)'}, {neden: '^Ekranda açık', ad: 's2-acilmadi', yer: '~openUI'},
        {neden: 'gelmeliydi', ad: 's6-oku', yer: '~liste.toggle', iyi: true}, {neden: '^Müzik kapatıldı', yok: 'setNumber', ad: 's6-yaz', yer: '~var id = ctx.getLast()', iyi: true}, {neden: '^Müzik kapatıldı', kod: '\\? *0 *: *1', ad: 's6-ters', yer: '~setNumber'}, {neden: '^Müzik kapatıldı', kod: 'setNumber\\( *(?!"ayar_" *\\+ *(?:id|AYAR\\[i\\]\\.id))', ad: 's6-ad', yer: '~setNumber'}, {neden: '^Müzik kapatıldı', ad: 's6-ad', yer: '~setNumber'}, {neden: '^Müzik yeniden', ad: 's6-hepsifir', yer: '~setNumber'},
        {neden: '^Düğme sesi açık', kod: '\\.play\\(', yok: '\\.sound\\("[a-z]', ad: 's6-sessiz', yer: '~.play('}, {neden: '^Düğme sesi açık.* [2-9] ses', ad: 's6-iki', yer: '~.play('}, {neden: '^Düğme sesi açık', ad: 's6-ses', yer: '~setNumber', iyi: true}, {neden: '^Düğme sesi kapatıldı', kod: 'acikMi\\(p, *"ses"\\)[\\s\\S]*setNumber', ad: 's6-sira', yer: '~acikMi(p, "ses")'}, {neden: '^Düğme sesi kapatıldı', kod: 'acikMi\\(p, *"ses"\\)', ad: 's6-iki', yer: '~acikMi(p, "ses")'}, {neden: '^Düğme sesi kapatıldı', ad: 's6-sor', yer: '~.play(', iyi: true},
      ],
    },
    7: {dogru: ['s7-dogru']},
  },
  tepki: {
    // ---- 1. Hangi iş, hangi parça ----
    's1-dogru': {c: ['Altısı da yerinde! Oyuncu ne kadar az yazarsa, o kadar az yanlış yapar.']},
    's1-ipucu': {c: ['Üç soru sor. Oyuncu bir şey giriyor mu? Seçenekler belli mi? Kaç tane?']},
    's1-ad': {c: ['Bu adı sen önceden bilebilir misin? Bilemezsin, oyuncu kendisi yazacak.']},
    's1-guc': {c: ['On tane seçeneği tek tek dizmek ister misin? Bu bir sayı. Sayıyı en iyi hangi parça tutar?']},
    's1-sinif': {c: ['Üç sınıf da belli. Yazdırsan herkes başka yazardı. Ne yapmalıydık?']},
    's1-muzik': {c: ['Bunun yalnız iki hali var. Işık düğmesi gibi düşün.']},
    's1-deneyim': {c: ['Oyuncu burada bir şey girmiyor, yalnız bakıyor. Ne kadar dolduğunu görmek istiyor.']},
    's1-kahraman': {c: ['Bir kahramanı yazıyla anlatamazsın. Görünüşünü çizen hangisiydi?']},
    // ---- 2. Ad ve güç ----
    's2-dogru': {c: ['Kartın yazı da alıyor, sayı da!', ['Gücü artırıp kaydediyorum. Sohbete ikisi birden geldi.', null, 0.2]], i: [['@0', 'duzen', 'oyun'], KUT, BAS('@1:gücü', 'guc/cok'), BAS('@1:artırıp', 'guc/cok'), BAS('@1:kaydediyorum', 'kaydet'), KAP('@1:sohbete'), FR('@1:geldi', 'sohbet')]},
    's2-bos': {c: ['Kartta yalnız başlık ve düğme var. İşaretlediğim satırın altına, yazı kutusuyla başla.'], i: YER('@0:işaretlediğim')},
    's2-karisik': {c: ['Harf sınırı ayrı bir emir değil. Yazı kutusunun parantezinde, ilk yazıdan sonra gelen sayı.'], i: YER('@0:parantezinde')},
    's2-acilmadi': {c: ['Pencere hiç açılmadı. Onu oyuncuya yollayan son satır yerinde mi?'], i: YER('@0:son')},
    's2-disarida': {c: ['Bu kutu sütunun dışında kalmış, yeri de genişliği de yok. Satırın başına sag yaz.'], i: YER('@0:satırın')},
    's2-boy': {c: ['Kutu var ama yüksekliği sıfır, içine tıklanmıyor. Satırın sonuna on sekiz yükseklik ekle.'], i: YER('@0:satırın')},
    's2-kimlik': {c: ['Kutu geldi, ama aradığım kimlik onda yok. Görev kutusundaki kimliği harfi harfine ver.'], i: [...YER('@0'), FR('@0:görev', 'gorev')]},
    's2-adyok': {c: ['Güç alanı hazır, güzel. Üstüne bir de ad için yazı kutusu koy.'], i: YER('@0:üstüne')},
    's2-onalti': {c: ['Otuz harf yazdım, on altıdan fazlası sığdı. İlk yazıdan sonra bir virgül koy, harf sınırını yaz.'], i: YER('@0:ilk')},
    's2-gucyok': {c: ['Ad kutusu tam istediğim gibi! Altına, güç için sayı alanını ekle.'], i: YER('@0:altına')},
    's2-yazi': {c: ['Güç de yazı kutusu olmuş, içine harf bile girer. Sayı için trackpad kullan.'], i: YER('@0:sayı')},
    's2-sinir': {c: ['Sayı alanı geldi! Yirmi beş yazdım, kabul etti. limit ile en azı bir, en çoğu on yap.'], i: YER('@0:limit')},
    's2-enaz': {c: ['Eksi dört yazdım, bire dönmedi. limit içinde ilk sayı en az, ikincisi en çoktur.'], i: YER('@0:ilk')},
    's2-tam': {c: ['Sınırlar tamam! Ama dört buçuk da yazılabiliyor. Zincire integer ekle, kesir kalmasın.'], i: YER('@0:zincire')},
    's2-handler': {c: ['Kutular doğru, ama Kaydet ikisini birden söylemedi. handler ilk haliyle doğruydu, değiştirdiğin yeri geri al.'], i: YER('@0:handler')},
    's2-genel': {c: ['Yaklaştın. Kırmızı kalan maddeyi oku, kutunun hangi ayarı eksik onu söylüyor.'], i: [FR('@0:kırmızı', 'gorev')]},
    's2-ipucu': {c: ['İkisi de zincir gibi yazılır. Parça, sonra kimliği, sonra ayarları, en sonda yüksekliği.'], i: [FR('@0:parça', '12:sag.label'), FR('@0:yüksekliği', '12:.h(12)')]},
    's2-ipucu2': {c: ['Yazı kutusunun parantezinde ilk yazı ve on altı durur. Sayı alanında ise bir. Sonra integer ve limit gelir.']},
    's2-goster': {gosteri: true, kod: B2, ortam: OP(12), duzen: 'esit', c: [
      ['Yazı kutusunu ekliyorum, on altı harflik. Altına da sayı alanını.', null, 0.2], ['integer, limit, bir ile on. Şimdi deneyelim.', null, 0.2], ['Adım yazıldı, güç arttı. Kaydediyorum!', null, 0.3],
    ], i: [['@0:yazı', 'yaz', 13, '    ' + AD], ['@0:altına', 'ekle', 13, '    ' + GUC], FR('@1:integer', '14:integer'), ['@1:şimdi-10', 'duzen', 'oyun'], CAL('@1:şimdi'), YZ('@2', 'ad', 'Ayla', 6), BAS('@2:güç', 'guc/cok'), BAS('@2:kaydediyorum', 'kaydet')]},
    // ---- 3. Yazdırma, seçtir ----
    's3-dogru': {c: ['Artık yanlış sınıf yazmak imkânsız. Okçuyu, sonra büyücüyü seçiyorum.', ['Açıklama da kartın içinde kalıyor.', null, 0.2]], i: [['@0', 'duzen', 'oyun'], KUT, BAS('@0:okçuyu', 'sinif/1'), BAS('@0:büyücüyü', 'sinif/2')]},
    's3-bos': {c: ['Sınıf hâlâ elle yazılıyor. O yazı kutusunu, üç adı olan bir listeye çevir.'], i: YER('@0:yazı')},
    's3-koseli': {c: ['Üç ad ayrı ayrı durmaz, tek bir listede durur. Üçünü birden köşeli parantezin içine al.'], i: YER('@0:köşeli')},
    's3-hala': {c: ['Açıklama düzeldi! Ama sınıf hâlâ yazı kutusu. Oyuncu tabloda olmayan bir ad yazabilir, onu listeye çevir.'], i: YER('@0:listeye')},
    's3-kimlik': {c: ['Liste geldi, ama kimliği kaybolmuş. handler onu sinif adıyla dinliyor, kimliğini geri ver.'], i: YER('@0:kimliğini')},
    's3-tektirnak': {c: ['Üç ad tek tırnağın içinde kalmış, liste onları tek satır sanıyor. Her adı kendi tırnağına al.'], i: YER('@0:her')},
    's3-adlar': {c: ['Listedeki adlar tablodakilerle aynı değil. Açıklama o adla aranıyor, harfi harfine aynı yaz.'], i: [...YER('@0'), FR('@0:tablodakilerle', '2:"Savaşçı"')]},
    's3-sira': {c: ['Sıralar sıfırdan başlar. İlk sınıf seçili gelsin diye sondaki sayıyı sıfır yap.'], i: YER('@0:sondaki')},
    's3-sifir': {c: ['Liste tamam! Yalnız açılınca hiçbiri seçili değil. Köşeli parantezden sonra virgül koy, sıfır yaz.'], i: YER('@0:köşeli')},
    's3-boy': {c: ['Listenin yüksekliği yok, satırlarına basılmıyor. Üç satır için kırk sekiz yaz.'], i: YER('@0:üç')},
    's3-kimlik2': {c: ['Açıklamanın kimliği kaybolmuş, handler onu bulamıyor. aciklama kimliğini geri ver.'], i: YER('@0:kimliğini')},
    's3-handler': {c: ['Seçtim, açıklama değişmedi. handler ilk haliyle doğruydu, o satıra bir daha bak.'], i: YER('@0:satıra')},
    's3-text': {c: ['Seçim tamam! Açıklama ise tek satırda karttan taşıyor. label yerine text yaz, yüksekliğini de sil.'], i: YER('@0:label')},
    's3-genel': {c: ['Yaklaştın. Kırmızı kalan maddeyi oku, hangi parçaya bakacağını söylüyor.'], i: [FR('@0:kırmızı', 'gorev')]},
    's3-ipucu': {c: ['Listenin parantezinde iki şey var. Köşeli parantez içinde üç ad, sonra virgül ve sıfır.'], i: [FR('@0:üç', '2:"Savaşçı"')]},
    's3-ipucu2': {c: ['Yazı kutusunun adını stringList yap, yüksekliği kırk sekiz olsun. Alttaki label da text olsun.'], i: [['@0:yazı', 'isaret', '21:sag.'], FR('@0:alttaki', '22:sag.')]},
    's3-goster': {gosteri: true, kod: B3, ortam: OP(13), duzen: 'esit', c: [
      ['Kutuyu listeye çeviriyorum. Üç ad, sonra sıfır. Yükseklik kırk sekiz.', null, 0.2], ['Açıklamayı da text yapıyorum, yüksekliğini siliyorum.', null, 0.2], ['Okçu, büyücü. Açıklama kartın içinde!', null, 0.3],
    ], i: [['@0:listeye', 'degistir', 21, 'textbox("Savaşçı")', 'stringList(["Savaşçı", "Okçu", "Büyücü"], 0)'], ['@0:yükseklik', 'degistir', 21, 'h(18)', 'h(48)'], ['@1:text', 'degistir', 22, 'label', 'text'], ['@1:yüksekliğini', 'degistir', 22, '.h(12)', ''], ['@2-20', 'duzen', 'oyun'], CAL('@2-10'), BAS('@2:okçu', 'sinif/1'), BAS('@2:büyücü', 'sinif/2')]},
    // ---- 4. Dönen kahraman ----
    's4-dogru': {c: ['Kahramanın kartta! Büyücü seçiyorum, o da büyücü oldu.', ['Üstünden sürükle, dönsün.', null, 0.2]], i: [['@0', 'duzen', 'oyun'], KUT, BAS('@0:büyücü', 'sinif/2'), UF('@1', 'kahraman')]},
    's4-bos': {c: ['Kartın sol yanı hâlâ boş. Kartın yerini yazan satırın altına morph kutusunu ekle.'], i: YER('@0:kartın#2')},
    's4-tirnak': {c: ['Hazır fonksiyon, hangi sınıf diye soruyor. Parantezin içine sınıfın adını tırnakla yaz.'], i: YER('@0:parantezin')},
    's4-tablo': {c: ['Tabloda bu adla bir sınıf yok. Adı tablodaki gibi, Türkçe harfleriyle yaz.'], i: [...YER('@0'), FR('@0:tablodaki', '2:"Savaşçı"')]},
    's4-kutu': {c: ['handler hazır, ama değiştireceği kutu daha yok. main içinde kartın soluna morph kutusunu koy.'], i: YER('@0:soluna')},
    's4-kostum': {c: ['Kutu bomboş. Üstünde kostüm yok, o yüzden verecek morph da yok. Tarifi hazır gorunus fonksiyonundan al.'], i: YER('@0:tarifi')},
    's4-metin': {c: ['Kutu geldi ama içi boş. Bir ad değil, bir morph ister. Adı hazır gorunus fonksiyonuna ver, morph’u o yapsın.'], i: YER('@0:adı')},
    's4-savasci': {c: ['Kahraman çıktı, ama yanlış kılıkta. Listede ilk savaşçı seçili, kart da onunla açılsın.'], i: YER('@0:kart')},
    's4-boy': {c: ['Morph kutusunun boyu yok, figür görünmüyor. Eni doksan, boyu yüz altmış olsun.'], i: YER('@0:eni')},
    's4-kutuadi': {c: ['Tırnak içinde kalınca hep aynı sözcük gidiyor. Tırnakları kaldır, kutunun içindeki sınıf gitsin.'], i: YER('@0:tırnakları')},
    's4-kimlik': {c: ['handler kahramanı kimliğiyle arıyor, ama kutunun kimliği yok. main içindeki satıra kahraman kimliğini ver.'], i: YER('@0:satıra')},
    's4-ortuyor': {c: ['Kahramanın kutusu listenin üstüne binmiş, tıklamayı o alıyor. Enini doksana indir.'], i: YER('@0:enini')},
    's4-sabit': {c: ['handler kahramana hep aynı görünüşü veriyor. Seçilen sınıf yukarıdaki kutuda, onu kullan.'], i: YER('@0:seçilen')},
    's4-handler': {c: ['Kahraman güzel duruyor! Ama sınıf değişince o değişmiyor. Açıklamanın altında, ona da yeni görünüşünü ver.'], i: YER('@0:açıklamanın')},
    's4-genel': {c: ['Yaklaştın. Kırmızı kalan maddeyi oku, kahramanın nesi eksik onu söylüyor.'], i: [FR('@0:kırmızı', 'gorev')]},
    's4-ipucu': {c: ['Zincir şöyle. Morph, kimliği, position, distance, en sonda eni ve boyu. Morph’u hazır gorunus fonksiyonu yapıyor.'], i: [FR('@0:gorunus', '7:gorunus')]},
    's4-ipucu2': {c: ['handler içinde açıklama nasıl bulunuyorsa, kahraman da öyle bulunur. Kutuyu kimliğiyle al, morph’unu değiştir.'], i: [['@0:açıklama', 'isaret', '46:ctx.get("aciklama")']]},
    's4-goster': {gosteri: true, kod: B4, ortam: OP(14), duzen: 'esit', c: [
      ['Kartın soluna morph kutusunu koyuyorum. Savaşçı, bir blok yukarı, üç blok geri.', null, 0.2], ['handler içinde de yeni sınıfın görünüşünü veriyorum.', null, 0.2], ['Okçu seçiyorum. Kahraman değişti!', null, 0.3],
    ], i: [['@0:kartın', 'ekle', 18, '    ' + MRF], ['@1:yeni', 'ekle', 47, '        ' + DM], ['@2-20', 'duzen', 'oyun'], CAL('@2-10'), BAS('@2:okçu', 'sinif/1'), ['@2:değişti', 'kutla', 'panel:ui/kahraman']]},
    // ---- 5. Çubuk, simge, kısayol ----
    'dokun-dogru': {c: ['Evet! Tuşun haberi getHotkey kutusunda, bu satır ise yalnız getLast kutusuna bakıyor. Araya veya koyup onu da soruyorum.'], i: [['@0:bu', 'isaret', '20:if (ctx.getLast()', '@0:araya'], ['@0:araya', 'degistir', 20, '"sev")', '"sev" || ctx.getHotkey() === "sev")']]},
    'dokun-yakin': {c: ['Yaklaştın, bu satır işini yapıyor. Tuş adını yolluyor da, o adı kim soruyor?'], i: [['@0:kim', 'odak', [18, 20]]]},
    'dokun-uzak': {c: ['Orası değil. Basılanın adını soran bir satır var, handler içinde onu ara.'], i: [['@0:handler', 'odak', [18, 20]]]},
    's5-dogru': {c: ['Karakter kartın tamam! Çubuk kırkta, simge köşede.', ['Çarpıya basıyorum, kapandı. Bir daha çalıştırıp Q tuşunu da dene.', null, 0.3]], i: [['@0', 'duzen', 'oyun'], KUT, FR('@0:çubuk', 'defter'), BAS('@1:çarpıya', 'kapat')]},
    's5-bos': {c: ['Kart daha değişmedi. Deneyim çubuğuyla başla, açıklamanın hemen altına.'], i: YER('@0:açıklamanın')},
    's5-kok': {c: ['Bu emir pencerenin tarifinde değil, kendisinde. Araya getCurrent koy.'], i: YER('@0:araya')},
    's5-boy': {c: ['Çubuk var ama yüksekliği yok, görünmüyor. Sonuna sekiz yükseklik ekle.'], i: YER('@0:sonuna')},
    's5-cubuk': {c: ['Güzel gidiyorsun. Çubuk ise daha yok, onu sag sütununun sonuna ekle.'], i: YER('@0:onu')},
    's5-dolu': {c: ['Deneyim kırk, ama çubuk ağzına kadar dolu. Çubuk en çok bir sayar. Deneyimi yüze böl.'], i: YER('@0:deneyimi')},
    's5-elle': {c: ['Kırk için doğru, ama deneyim yetmiş beş olunca çubuk yerinde kaldı. Sayıyı elle yazma, deneyimi yüze böl.'], i: YER('@0:sayıyı')},
    's5-yuz': {c: ['Çubuk deneyimle tutmuyor. Kırkın yüzde kırkı göstermesi için, xp kutusunu yüze böl.'], i: YER('@0:xp')},
    's5-kimlik': {c: ['Simge duruyor, ama kimliği kapat değil. Kimliksiz simgeye basılır, haber gelmez.'], i: YER('@0:kimliği')},
    's5-simge': {c: ['Çubuk tam kırkta, güzel! Şimdi köşeye, kapat kimlikli çarpı simgesini koy.'], i: YER('@0:köşeye')},
    's5-dugme': {c: [['Bu bir düğme olmuş, köşeye sığmaz. button yerine icon yaz, içine de close.', 'Bu bir düğme olmuş, köşeye sığmaz. batın yerine aykın yaz, içine de kılouz.']], i: YER('@0:button')},
    's5-ipucuyok': {c: ['Simge geldi! Ama üstünde yazı yok, oyuncu ne işe yaradığını bilmez. Zincirin sonuna tooltip ekle.'], i: YER('@0:zincirin')},
    's5-yer': {c: ['Simgeye basılamıyor. Ya boyu yok ya da ekranın dışında. On altıya on altı olsun, sağ kenardan on altı içeri girsin.'], i: YER('@0:on')},
    's5-kapanmadi': {c: ['Simge yerinde! Ama basınca bir şey olmuyor. handler içinde kapat gelirse pencereyi kapat.'], i: YER('@0:handler')},
    's5-tus': {c: ['Simge çalışıyor! Q ise daha bağlı değil. Pencerenin köküne keybind ekle, numarası on altı.'], i: YER('@0:pencerenin')},
    's5-kod': {c: ['Tuş bağlı, ama numarası başka bir tuşun. Q on altıdır.'], i: YER('@0:numarası')},
    's5-hotkey': {c: ['Tuş bağlandı, haberi de geldi! Ama getLast kutusunda değil. Soruya veya deyip getHotkey ekle.'], i: YER('@0:soruya')},
    's5-ad': {c: ['Tuşun yolladığı adla, sorduğun ad aynı değil. İkisi de kapat olsun, sorunun içinde de veya kullan.'], i: YER('@0:ikisi')},
    's5-genel': {c: ['Yaklaştın. Kırmızı kalan maddeyi oku, üç işten hangisi eksik onu söylüyor.'], i: [FR('@0:kırmızı', 'gorev')]},
    's5-ipucu': {c: ['Çubukla başla. Deneyim xp kutusunda hazır, onu yüze bölüp çubuğa ver. Yüksekliği sekiz.'], i: [FR('@0:xp', '15:var xp')]},
    's5-ipucu2': {c: ['Simge kart içinde durur. icon close, kimliği kapat, yeri, boyu, en sonda tooltip. Tuş için kökte keybind, on altı.'], i: [FR('@0:kart', '17:var kart')]},
    's5-ipucu3': {c: ['handler içinde tek soru yeter. getLast kapat mı, veya getHotkey kapat mı? Öyleyse pencereyi kapat.'], i: [FR('@0:tek', '40:ctx.isClosed')]},
    's5-goster': {gosteri: true, kod: B5, ortam: OP(15, O5), duzen: 'esit', c: [
      ['Deneyimi yüze bölüp çubuğa veriyorum.', null, 0.2], ['Köşeye çarpı, tarifiyle birlikte. Köke de Q tuşu.', null, 0.2], ['handler ikisini de dinliyor, kapatıyor.', null, 0.2], ['İşte kartım! Çubuk kırkta, simge köşede. Şimdi çarpıya basıyorum, kapandı!', null, 0.3],
    ], i: [['@0:deneyimi', 'yaz', 30, '    ' + CBK], ['@1:köşeye', 'ekle', 31, '    ' + SMG + '\n'], ['@1:köke', 'ekle', 18, '    ' + TUS], ['@2:ikisini', 'ekle', 47, '    ' + IKISI + '\n    {\n        p.closeUI();\n    }\n'], ['@3-20', 'duzen', 'oyun'], CAL('@3-10'), BAS('@3:çarpıya', 'kapat')]},
    // ---- 6. Ayarlar ----
    's6-dogru': {c: ['Müziği kapatıyorum. Tık dedi, defter de yazdı!', ['Şimdi düğme sesini kapatıyorum. Çıt yok. Pencere bir dahaki sefere böyle açılacak.', null, 0.3]], i: [KUT, BAS('@0:müziği', 'muzik'), FR('@0:defter', 'defter'), BAS('@1:düğme', 'ses'), UF('@1:pencere', 'ses')]},
    's6-bos': {c: [['Anahtarlar hâlâ hep açık geliyor. true yerine, oyuncunun kaydını soran acikMi yaz.', 'Anahtarlar hâlâ hep açık geliyor. tru yerine, oyuncunun kaydını soran açık mı yaz.']], i: YER('@0:kaydını')},
    's6-kim': {c: ['Bu fonksiyon iki şey ister. Hangi oyuncu ve hangi ayar? Başa oyuncuyu ekle.'], i: YER('@0:başa')},
    's6-oku': {c: ['handler güzel çalışıyor! Ama efektler defterde kapalı, pencerede açık geldi. Anahtarın ikinci bilgisi acikMi olsun.'], i: YER('@0:anahtarın')},
    's6-yaz': {c: ['Anahtarlar doğru açılıyor! Değişince ise defter hiç kıpırdamıyor. handler içinde yeni hali kaydet.'], i: YER('@0:handler')},
    's6-ters': {c: ['Ters yazılmış. Açıksa bir, kapalıysa sıfır olmalı.'], i: YER('@0:açıksa')},
    's6-ad': {c: [['Defterde ayar, alt çizgi, muzik adını arıyorum, bulamadım ya da değeri tutmuyor. Adı ve değeri bir daha oku.', 'Defterde ayar, alt çizgi, müzik adını arıyorum, bulamadım ya da değeri tutmuyor. Adı ve değeri bir daha oku.']], i: [FR('@0:defterde', 'defter'), ...YER('@0:adı#2')]},
    's6-hepsifir': {c: ['Kapatınca sıfır oldu, açınca bire dönmedi. Anahtarın yeni halini oku, açıksa bir yaz.'], i: YER('@0:anahtarın')},
    's6-sessiz': {c: ['Çal dedin, ama ne çalacağını söylemedin. Tik parçasına sesin adını ver, sonra çal.'], i: YER('@0:tik')},
    's6-iki': {c: ['Ses döngünün içinde kalmış, kayıt bitmeden çalıyor. Çalan bölümü döngünün dışına, en sona al.'], i: YER('@0:çalan')},
    's6-ses': {c: ['Kayıt tamam, en zoru bitti! Şimdi düğme sesi açıksa, tik parçasını çaldır.'], i: YER('@0:düğme')},
    's6-sira': {c: ['Ses, eski kayda bakıp çaldı. Zildeki gibi. Kaydeden bölüm üstte, soran bölüm altta olsun.'], i: YER('@0:soran')},
    's6-sor': {c: ['Ses çalıyor! Ama kapatınca da çalıyor. Çalmadan sor, düğme sesi açık mı?'], i: YER('@0:çalmadan')},
    's6-genel': {c: ['Yaklaştın. Kırmızı kalan maddeyi oku, üç işten hangisi eksik onu söylüyor.'], i: [FR('@0:kırmızı', 'gorev')]},
    's6-ipucu': {c: ['Üç iş var. Anahtara acikMi, handler içinde kayıt, en sonda ses. Sıra önemli, kaydet, sonra sor.'], i: [FR('@0:anahtara', '27:liste.toggle')]},
    's6-ipucu2': {c: [['Tik parçasını kimliğiyle bul. sound içine minecraft, iki nokta, ui nokta button nokta click yaz. Sonra play.', 'Tik parçasını kimliğiyle bul. saund içine maynkraft, iki nokta, yu ay nokta batın nokta klik yaz. Sonra pley.']], i: [['@0:minecraft', 'etiket', '23:"tik"', 'minecraft:ui.button.click', 'sari', '@son']]},
    's6-goster': {gosteri: true, kod: B6, ortam: OP(16, O6), duzen: 'esit', c: [
      ['Anahtar, oyuncunun kaydıyla açılsın.', null, 0.2], ['Değişen ayarı tabloda buluyorum, deftere bir ya da sıfır yazıyorum.', null, 0.2], ['Kayıttan sonra soruyorum. Düğme sesi açıksa, tık.', null, 0.2], ['Efektler kapalı geldi. Müziği kapatıyorum, deftere yazıldı!', null, 0.3],
    ], i: [['@0:oyuncunun', 'degistir', 27, 'true', 'acikMi(p, AYAR[i].id)'], FR('@1', '43:var id'), ['@1:değişen+8', 'yaz', 45, IC(KAYIT).join('\n')], FR('@2', '49:p.getStates()'), ['@2:düğme', 'ekle', 51, '\n' + IC(OTER).join('\n')], CAL('@3-12'), UF('@3:efektler', 'efekt'), BAS('@3:müziği', 'muzik'), FR('@3:deftere', 'defter')]},
    's7-dogru': {c: ['Hepsini yaptın! Bu kart artık senin oyununda da duruyor.']},
  },
  dene: {
    1: [['s1-ipucu', [IPU[0]]], ...[['ad', 3], ['guc', 1], ['sinif', 1], ['muzik', 5], ['deneyim', 2], ['kahraman', 5]].map(([a, k], i) => ['s1-' + a, [['tasi', i + 1, k]]]), ['s1-dogru', [1, 2, 3, 4, 5, 6].map((n) => ['tasi', n, n])]],
    2: [
      ['s2-bos', B2], ['s2-karisik', K2(AD.replace(', 16', '').replace('.h(', '.limit(16).h('), GUC)], ['s2-acilmadi', SIL(C2, 'openUI')], ['s2-disarida', K2(AD.replace('sag', 'ui'), GUC.replace('sag', 'ui'))], ['s2-boy', K2(AD.replace('.h(18)', ''), GUC)], ['s2-kimlik', K2(AD.replace('"ad"', '"isim"'), GUC)], ['s2-adyok', K2(GUC)], ['s2-onalti', K2(AD.replace(', 16', ''), GUC)],
      ['s2-gucyok', K2(AD)], ['s2-yazi', K2(AD, 'sag.textbox("1").id("guc").h(18);')], ['s2-sinir', K2(AD, GUC.replace('.integer().limit(1, 10)', ''))], ['s2-enaz', K2(AD, GUC.replace('(1, 10)', '(0, 10)'))], ['s2-tam', K2(AD, GUC.replace('.integer()', ''))], ['s2-handler', DEG(C2, 'getString("ad")', 'getString("isim")')], ['s2-genel', K2(AD.replace('.h(18)', '.h(18).visible(false)'), GUC)], ['s2-ipucu', IPU], ['s2-ipucu2', IPU],
      ['s2-dogru', K2('sag.textbox("").id("ad").maxLength(16).h(18);', 'sag.trackpad(1).id("guc").limit(1, 10, true).h(18);')],
    ],
    3: [
      ['s3-bos', B3], ['s3-koseli', K3(LST.replace(/[[\]]/g, ''), TX3)], ['s3-hala', K3(TB3, TX3)], ['s3-kimlik', K3(LST.replace('.id("sinif")', ''), TX3)], ['s3-tektirnak', K3(LST.replaceAll('", "', ', '), TX3)], ['s3-adlar', K3(LST.replace('Savaşçı', 'Savasci'), TX3)], ['s3-sira', K3(LST.replace('], 0', '], 1'), TX3)], ['s3-sifir', K3(LST.replace(', 0)', ')'), TX3)], ['s3-boy', K3(LST.replace('.h(48)', ''), TX3)],
      ['s3-kimlik2', K3(LST, TX3.replace('.id("aciklama")', ''))], ['s3-handler', DEG(C3, 'veri.getString("sinif")', '"Savaşçı"')], ['s3-text', K3(LST, LB3)], ['s3-genel', K3(LST.replace('.h(48)', '.h(48).visible(false)'), TX3)], ['s3-ipucu', IPU], ['s3-ipucu2', IPU], ['s3-dogru', K3('sag.stringList(Object.keys(SINIF)).id("sinif").selected(0).h(48);', TX3)],
    ],
    4: [
      ['s4-bos', B4], ['s4-tirnak', K4([MRF.replaceAll('"Savaşçı"', 'Savaşçı')], [DM])], ['s4-tablo', K4([MRF.replace('Savaşçı', 'Savasci')], [DM])], ['s4-kutu', K4([], [DM])], ['s4-kostum', K4([MRF.replace('gorunus("Savaşçı")', 'p.getMorph()')], [DM])], ['s4-metin', K4([MRF.replace('gorunus("Savaşçı")', '"muhafiz"')], [DM])], ['s4-savasci', K4([MRF.replace('Savaşçı', 'Okçu')], [DM])], ['s4-boy', K4([MRF.replace('.wh(90, 160)', '')], [DM])],
      ['s4-kutuadi', K4([MRF], [DM.replace('(sinif)', '("sinif")')])], ['s4-kimlik', K4([MRF.replace('.id("kahraman")', '')], [DM])], ['s4-ortuyor', K4([], [DM]).flatMap((x) => (x.includes('sag.text(') ? [x, '    ' + MRF.replace('90, 160', '230, 160')] : x))], ['s4-sabit', K4([MRF], [DM.replace('(sinif)', '("Savaşçı")')])], ['s4-handler', K4([MRF], [])], ['s4-genel', DEG(C4, '.id("sinif")', '.id("sec")')], ['s4-ipucu', IPU], ['s4-ipucu2', IPU], ['s4-dogru', K4([MRF.replace('(3)', '(4)')], [DM])],
    ],
    5: [
      ['s5-bos', B5], ['s5-kok', K5([CBK], [SMG, ''], [TUS.replace('.getCurrent()', '')], IKISI)], ['s5-boy', K5([CBK.replace('.h(8)', '')], [SMG, ''], [TUS], IKISI)], ['s5-cubuk', K5([], [SMG, ''], [TUS], IKISI)], ['s5-dolu', K5([CBK.replace(' / 100', '')], [SMG, ''], [TUS], IKISI)], ['s5-elle', K5([CBK.replace('xp / 100', '0.4')], [SMG, ''], [TUS], IKISI)], ['s5-yuz', K5([CBK.replace('100', '10')], [SMG, ''], [TUS], IKISI)],
      ['s5-kimlik', K5([CBK], [SMG.replace('.id("kapat")', ''), ''], [TUS], IKISI)], ['s5-simge', K5([CBK], [''], [], null)], ['s5-dugme', K5([CBK], [SMG.replace('icon("close")', 'button("X")'), ''], [TUS], IKISI)], ['s5-ipucuyok', K5([CBK], [SMG.replace('.tooltip("Kapat (Q)")', ''), ''], [TUS], IKISI)], ['s5-yer', K5([CBK], [SMG.replace('.wh(16, 16)', ''), ''], [TUS], IKISI)], ['s5-kapanmadi', K5([CBK], [SMG, ''], [TUS], null)],
      ['s5-tus', K5([CBK], [SMG, ''], [], 'if (ctx.getLast() === "kapat")')], ['s5-kod', K5([CBK], [SMG, ''], [TUS.replace('16', '81')], IKISI)], ['s5-hotkey', K5([CBK], [SMG, ''], [TUS], 'if (ctx.getLast() === "kapat")')], ['s5-ad', K5([CBK], [SMG, ''], [TUS.replace('"kapat"', '"q"')], IKISI)], ['s5-ipucu', IPU], ['s5-ipucu2', IPU], ['s5-ipucu3', IPU],
      ['s5-dogru', K5(['sag.progress().id("xp").value(xp / 100).smooth(true).h(8);'], ['kart.icon("close").id("kapat").rx(1).wh(16, 16).anchor(1, 0).tooltip("Kapat (Q)", 3);', ''], [TUS], IKISI)],
    ],
    6: [
      ['s6-bos', B6], ['s6-kim', K6('acikMi(AYAR[i].id)', ...KAYIT, '', ...OTER)], ['s6-oku', K6('true', ...KAYIT, '', ...OTER)], ['s6-yaz', K6(undefined, '')], ['s6-ters', K6(undefined, ...DEG(KAYIT, '? 1 : 0', '? 0 : 1'), '', ...OTER)], ['s6-ad', K6(undefined, ...DEG(KAYIT, '"ayar_" + id', 'id'), '', ...OTER)], ['s6-hepsifir', K6(undefined, ...DEG(KAYIT, 'ctx.getData().getBoolean(id) ? 1 : 0', '0'), '', ...OTER)],
      ['s6-sessiz', K6(undefined, ...KAYIT, '', ...DEG(OTER, '.sound("minecraft:ui.button.click")', ''))], ['s6-iki', K6(undefined, ...BL(DON, ...BL(BENIM, YAZ), '', ...OTER))], ['s6-ses', K6(undefined, ...KAYIT)], ['s6-sira', K6(undefined, ...OTER, '', ...KAYIT)], ['s6-sor', K6(undefined, ...KAYIT, '', CAL_)], ['s6-genel', DEG(C6, '.id(AYAR[i].id)', '')], ['s6-ipucu', IPU], ['s6-ipucu2', IPU],
      ['s6-dogru', K6(undefined, YAZ, '', ...OTER)],
    ],
  },
}));
