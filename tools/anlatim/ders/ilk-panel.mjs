// 96. ders: ilk pencere. main pencereyi tarif edip yollar, handler basılanı duyar.
// Panel konusunun benzetmesi burada kurulur, 97 ile 104 sürdürür: lokanta. Pencere menü kartı, main menüyü yazıp masaya bırakan aşçı, handler garson, id yemeğin numarası,
// oyuncunun ekranı masa, sunucu mutfak. anchor için: duvara asılan tablo. Gösterilerin örneği Lokanta menüsüdür, öğrenci Işınlanma penceresini kurar. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/labelAnchor/g, 'leybıl enkır'], [/anchor/g, 'enkır'], [/Anchor/g, 'Enkır'], [/createUI/g, 'kriyeyt yu ay'], [/openUI/g, 'opın yu ay'], [/closeUI/g, 'klouz yu ay'], [/isClosed/g, 'iz klozd'], [/getLast/g, 'get last'], [/(?<!\p{L})id['’]/gu, 'aydi'], [/(?<!\p{L})id(?!\p{L})/gu, 'aydi'], [/\bEsc\b/g, 'eskeyp'],
  [/\bhandler\b/g, 'hendlır'], [/\bmain\b/g, 'meyn'], [/\bMain\b/g, 'Meyn'], [/\bacikMi\b/g, 'açık mı'], [/\breturn\b/g, 'ritörn'], [/\bbackground\b/g, 'bekgraund'], [/\blabel\b/g, 'leybıl'], [/\bctx\b/g, 'ce te iks'], [/\btrue\b/g, 'tru'], [/\bbutton\b/g, 'batın'], [/\bui\b/g, 'yu ay'], [/\belse\b/g, 'els'], [/(?<!\p{L})p['’]/gu, 'pe'], [/(?<!\p{L})p(?!\p{L})/gu, 'pe'], [/\brxy\b/g, 're iks ye'], [/getUIContext/g, 'get yu ay kontekst'], [/getStates/g, 'get steyts'], [/script/g, 'skript'], [/Script/g, 'Skript']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f));
const P = 'var p = c.getSubject();', UI = 'var ui = mappet.createUI(c, "handler").background();', AC = 'p.openUI(ui);', CTX = 'var ctx = p.getUIContext();', KAPA = 'p.closeUI();';
const MAIN = (...ic) => F('main(c)', P, UI, ...ic), GARSON = (...ic) => F('handler(c)', ...ic), K = (ana, gar = []) => ALT(MAIN(...ana), GARSON(...gar));
const ORTA = '.anchor(0.5, 0.5)', YAZI_ORTA = '.labelAnchor(0.5, 0.5)', LB = 'ui.label("§lIşınlanma")', B_ = (ad, id, y) => `ui.button("${ad}").id("${id}").rxy(0.5, ${y}).wh(160, 20)${ORTA};`;
const BAS1 = LB + '.xy(20, 20).wh(160, 20);', BAS2 = LB + '.rxy(0.5, 0.3).wh(160, 20);', BAS = BAS2.replace(';', ORTA + YAZI_ORTA + ';'), KOY = B_('Köy', 'koy', '0.45'), MADEN = B_('Maden', 'maden', '0.57');
const B1 = K(['', '']), C1 = K(['', BAS1, '', AC]), K2 = (b) => K(['', b, '', AC]), B2 = K2(BAS2), C2 = K2(BAS);
const YAZDIR = 'p.send("Basılan: " + ctx.getLast());', K3 = (ek, ...gar) => K(['', BAS, ...ek, '', AC], [P, ...gar]), B3 = K3([], ''), GAR3 = [CTX, '', YAZDIR], C3 = K3([KOY], ...GAR3);
// 5: Esc
const SON0 = 'var son = p.getUIContext().getLast();', SON = 'var son = ctx.getLast();', GIT = (x, z) => `p.setPosition(${x}, 64, ${z});`, KOYE = [KAPA, GIT('8.5', '6.5')], MADENE = [KAPA, GIT('-9.5', '4.5')], EGER = 'if (son === "koy")', YOKSA = 'else if (son === "maden")', KAPANDI = BL('if (ctx.isClosed())', 'return;');
const K5 = (...gar) => K(['', BAS, KOY, MADEN, '', AC], [P, ...gar]), B5 = K5(SON0, '', ...BL(EGER, ...KOYE), ...BL('else', ...MADENE)), IKI = [...BL(EGER, ...KOYE), ...BL(YOKSA, ...MADENE)], C5 = K5(CTX, '', ...KAPANDI, '', SON, '', ...IKI);
// 6: tablo
const YER_ = ['var YER = [', '    { id: "koy", ad: "Köy", x: 8.5, z: 6.5 },', '    { id: "maden", ad: "Maden", x: -9.5, z: 4.5 },', '    { id: "iskele", ad: "İskele", x: 2.5, z: -8.5 }', '];'], DON = 'for (var i = 0; i < YER.length; i++)', DUG = (n = 'i') => `ui.button(YER[i].ad).id(YER[i].id).rx(0.5).ry(0.42, ${n} * 24).wh(160, 20)${ORTA};`;
const GOTUR = 'p.setPosition(YER[i].x, 64, YER[i].z);', SELAM = 'p.send("§a" + YER[i].ad + ": hoş geldin");', AYNI = 'if (YER[i].id === ctx.getLast())', BUL = (...ic) => BL(DON, ...BL(AYNI, ...ic)), G6 = [P, CTX, '', ...KAPANDI, ''];
const K6 = (dug, gar) => ALT(YER_, MAIN('', BAS, '', ...(dug.length ? [...dug, ''] : []), AC), GARSON(...G6, ...gar)), DIZ = (d = DUG()) => BL(DON, d), B6 = K6([], []), C6 = K6(DIZ(), BUL(KAPA, GOTUR, SELAM));
// 7: yalnız açık yerler
const ACIK = 'return p.getStates().has("acik_" + yer.id);', KAPALI = 'if (!acikMi(p, YER[i]))', RET = 'p.send("§cOrayı henüz bulmadın");', ATLA = BL('if (YER[i].id !== ctx.getLast())', 'continue;'), RED = BL(KAPALI, RET, 'return;'), DIZ7 = (d = DUG('sira'), ...son) => BL(DON, ...BL('if (acikMi(p, YER[i]))', d, 'sira++;', ...son));
const K7 = (acik, ana, gar) => ALT(YER_, F('acikMi(p, yer)', acik), MAIN(...ana, '', AC), GARSON(...G6, ...gar)), ANA7 = (...d) => ['var sira = 0;', '', BAS, '', ...d], GAR7 = BL(DON, ...ATLA, '', ...RED, '', KAPA, GOTUR), G70 = BUL(KAPA, GOTUR);
const B7 = K7('return true;', ['', BAS, '', ...DIZ()], G70), C7 = K7(ACIK, ANA7(...DIZ7()), GAR7);
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 3: [B3, C3], 5: [B5, C5], 6: [B6, C6], 7: [B7, C7]};
// ---- Gösterilerin örneği: lokanta menüsü ----
const LOK = `ui.label("§6Lokanta").rxy(0.5, 0.3).wh(160, 20)${ORTA}${YAZI_ORTA};`, LOK1 = 'ui.label("§6Lokanta").xy(20, 20).wh(160, 20);', AFIYET = 'ui.label("§eAfiyet olsun").rxy(1, 1).wh(160, 20);', VER = (e) => `p.giveItem(mappet.createItem(${e}));`;
const D2 = K(['', AFIYET, '', AC]), BIF = `ui.button("Biftek").rxy(0.5, 0.6).wh(160, 20)${ORTA};`, D3 = K(['', LOK.replace('0.3', '0.45'), BIF, '', AC], [P, '']);
const DOKUN = K(['', B_('Biftek', 'et', '0.3'), B_('Ekmek', 'x', '0.42').replace('.id("x")', ''), B_('Kek', 'kek', '0.54'), '', AC], [P, CTX, '', 'p.send("Sipariş: " + ctx.getLast());']);
const D5 = ALT(MAIN('', LOK, B_('Biftek', 'et', '0.45'), B_('Ekmek', 'ekmek', '0.57'), '', AC), GARSON(P, CTX, '', 'if (ctx.getLast() === "et") getir(p, "cooked_beef");', 'else getir(p, "bread");'), F('getir(p, esya)', KAPA, VER('esya')));
const YM = (l) => ['var YEMEK = [', ...l.map((x, i) => `    { ${x} }${i < l.length - 1 ? ',' : ''}`), '];'], YDON = 'for (var i = 0; i < YEMEK.length; i++)', YDUG = 'ui.button(YEMEK[i].ad).id(YEMEK[i].id)', YSOR = 'if (YEMEK[i].id === ctx.getLast())', YVER = VER('YEMEK[i].esya'), TEKCIK = 'if (ctx.isClosed()) return;';
const D6 = ALT(YM(['id: "et", ad: "Biftek", esya: "cooked_beef"', 'id: "ekmek", ad: "Ekmek", esya: "bread"', 'id: "kek", ad: "Kek", esya: "cake"']), MAIN('', ...BL(YDON, YDUG + `.rxy(0.5, 0.42).wh(160, 20)${ORTA};`), '', AC), GARSON(P, CTX, '', TEKCIK, '', ...BL(YDON, ...BL(YSOR, KAPA, YVER))));
const D7 = ALT(YM(['id: "et", ad: "Biftek", esya: "cooked_beef", kalan: 4', 'id: "kek", ad: "Kek", esya: "cake", kalan: 0', 'id: "ekmek", ad: "Ekmek", esya: "bread", kalan: 9']), F('varMi(yemek)', 'return yemek.kalan > 0;'), MAIN('', ...BL(YDON, ...BL('if (varMi(YEMEK[i]))', YDUG + `.rx(0.5).ry(0.42, i * 24).wh(160, 20)${ORTA};`)), '', AC), GARSON(P, CTX, '', TEKCIK, '', ...BL(YDON, ...BL(YSOR, YVER))));
export const DEMO = {B1, C1, D2, D3, DOKUN, B5, D5, B6, C6, D6, B7, C7, D7};
/** Bir fonksiyonun içinde geçiyor */
const ICI = (f, x) => `function ${f}\\([^)]*\\)\\s*\\{(?:(?!\\n\\})[\\s\\S])*?(?:${x})`;
// ---- Dünyalar: adımların ortam satırlarıyla aynı, gösteride arkaya ev, ocak ağzı ve iskele eklenir ----
const D_ = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const YERLER = [...D_('planks', 8, 63, 6, 9, 63, 7), ...D_('stone', -10, 63, 4, -9, 63, 5), ['coal_ore', -10, 63, 5], ...D_('water', 2, 63, -10, 3, 63, -10), ...D_('sand', 2, 63, -9, 3, 63, -9)];
const EVLER = [...D_('planks', 5, 64, 12, 12, 66, 12), ...D_('log', 5, 64, 12, 5, 66, 12), ...D_('log', 12, 64, 12, 12, 66, 12), ...D_('glass', 6, 65, 12, 6, 65, 12), ...D_('glass', 11, 65, 12, 11, 65, 12), ...D_('air', 8, 64, 12, 9, 65, 12), ...D_('brick_block', 4, 67, 11, 13, 67, 13), ...D_('brick_block', 5, 68, 12, 12, 68, 12), ['glowstone', 7, 66, 11], ['glowstone', 10, 66, 11], ['hay_block', 13, 64, 10], ['hay_block', 13, 64, 11], ['hay_block', 13, 65, 11], ['red_flower', 5, 64, 10], ['yellow_flower', 6, 64, 10], ['red_flower', 11, 64, 10]];
const OCAK = [...D_('stone', -14, 64, 9, -5, 68, 11), ...D_('coal_block', -10, 64, 10, -9, 65, 11), ...D_('air', -10, 64, 9, -9, 65, 9), ...D_('log', -11, 64, 8, -11, 65, 8), ...D_('log', -8, 64, 8, -8, 65, 8), ...D_('planks', -11, 66, 8, -8, 66, 8), ['coal_ore', -13, 65, 9], ['coal_ore', -12, 67, 9], ['iron_ore', -6, 65, 9], ['iron_ore', -7, 67, 9], ['gold_ore', -13, 67, 9], ['coal_ore', -6, 66, 9], ['torch', -12, 64, 8], ['torch', -7, 64, 8], ['chest', -13, 64, 7]];
const SU = [...D_('water', -3, 63, -5, 8, 63, -1), ...D_('planks', 2, 63, -8, 3, 63, -3), ...['fence'].flatMap((f) => [[f, 1, 64, -6], [f, 4, 64, -6], [f, 1, 64, -3], [f, 4, 64, -3]]), ['torch', 1, 65, -3], ['torch', 4, 65, -3]];
const MANZARA = [...YERLER, ...EVLER, ...OCAK, ...SU], HILE = (ad, id) => ({kontrol: ['paket'], paketler: [['Hileli: ' + ad, {[id]: 2}, id]]});
const O5 = {bloklar: MANZARA}, O6 = {bloklar: YERLER}, O6S = {bloklar: MANZARA}, DEF7 = {defter: {acik_koy: 1, acik_iskele: 1}, defterGoster: true}, O7 = {...DEF7, bloklar: YERLER}, O7S = {...DEF7, bloklar: MANZARA, ...HILE('maden', 'maden')}, OL7 = {...HILE('kek', 'kek')};
// ---- Tahta ----
const ZA = (an, k) => { if (typeof an === 'number') return an + k; const [, z, e] = an.match(/^(.*?)([+-]\d+)?$/), t = +(e ?? 0) + k; return t ? `${z}${t > 0 ? '+' : ''}${t}` : z; };
const B = (y, yazi, r, an, son, punto = 130, o) => ({t: 'buyuk', x: 0, w: 1920, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), ALTA = (y, l, punto) => l.map(([yazi, r, an], i) => B(y, yazi, r, an, l[i + 1]?.[2], punto));
const KART = (x, y, w, yazi, r, an, son, punto = 76) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi].flat(), ...(son ? {son} : {})}), KAGIT = (x, y, w, baslik, isler, an, okuma, o) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(okuma ? {okuma} : {}), ...o});
const OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o}), TOP = (an, x, y, z, n = 14, d = 0.4, ad = 'happyVillager') => [an, ad, x, y, z, n, d, 0], KISI = (x, z, yon, o) => ({tur: 'player', x, z, yon, ad: 'Müşteri', ...o}), GAR = (x, z, yon, o) => ({tur: 'villager', x, z, yon, ad: 'handler', ...o});
/** Lokantanın içi: tuğla duvar, ocak, tezgâh, ortada masa. Sol taraf +x. */
const LOKANTA = [...D_('air', -9, 64, -4, 9, 74, 20), ...D_('planks', -7, 63, -3, 8, 63, 10), ...D_('brick_block', -7, 64, 10, 8, 67, 10), ...D_('planks', -7, 68, 10, 8, 68, 10), ...D_('log', 4, 64, 10, 4, 67, 10), ...D_('log', -4, 64, 10, -4, 67, 10), ['glowstone', 2, 67, 9], ['glowstone', -2, 67, 9], ['lit_furnace', 6, 64, 9], ['lit_furnace', 7, 64, 9], ['crafting_table', 5, 64, 9], ['cake', 5, 65, 9], ['bookshelf', -6, 64, 9], ['bookshelf', -6, 65, 9], ['chest', -5, 64, 9], ['planks', 0, 64, 5]], MENU = ['carpet', 0, 65, 5, 0], YOKM = ['air', 0, 65, 5];
const DUVAR = [...D_('air', -12, 64, -4, 12, 74, 20), ...D_('planks', -11, 63, -3, 12, 63, 5), ...D_('planks', -11, 64, 6, 12, 71, 6)];
/** Ekranın üstünde duran yazı levhası */
const LEVHA = (x, y, w, punto, an, kay, o) => ({t: 'buyuk', x, w, y, yazi: 'Lokanta', punto, r: 'turuncu', zemin: true, an, ...(kay ? {kay} : {}), ...o});
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], OY_ = (z) => [z, 'fare', 'oyun'], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], DEFT = (z) => [z, 'fare', 'defter'], BS = (z, yol) => [z, 'panelbas', yol], KP = (z) => BS(z, 'ui-kapat'), CAL = (z) => [z, 'tikla', 'calistir'], IPU = [['ipucu']];

export default ders(oku({
  slug: 'ilk-panel', no: 96, seviye: 'zor', baslik: 'İlk panelin',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 6, kod: C6, ortam: O6S, duzen: 'oyun', on: 1.2, art: 1.5, c: [
      'Bu dersin sonunda ekrana kendi pencereni açacaksın. Üç düğme, üç yer. Köye basıyorum.',
      ['Köydeyim! Bir daha açıyorum, bu kez maden.', null, 0.4],
    ], i: [CAL('@0:ekrana'), OY_('@0:üç'), BS('@0:basıyorum+10', 'ui/koy'), ['@1', 'kutla', 'oyun'], CAL('@1:bir'), BS('@1:maden+10', 'ui/maden')]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 7, kod: C7, ortam: O7S, duzen: 'oyun', on: 0.8, art: 1.2, c: [
      'Üstelik pencere beni tanıyor. Madeni daha bulmadım, düğmesi de yok.',
      ['Hileyle istesem bile götürmüyor. Bunların hepsini sen yazacaksın.', null, 0.3],
    ], i: [CAL('@0:pencere'), OY_('@0:düğmesi'), BS('@1:hileyle+8', 'paket/0'), KP('@1:götürmüyor'), SOH('@1:götürmüyor+28')]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Şimdiye kadar oyuncu seninle sohbetten konuştu. Tek harf yanlışsa hiçbir şey olmadı.',
      'Bugün önüne bir pencere koyacaksın. Her ekranda ortada duracak. Düğmesine basılınca sunucu duyacak, vazgeçen yerinde kalacak.',
    ], perde: {gorsel: GIRIS(96, 'Zor', 'İlk panelin', [['Ekranda bir pencere', '@1:pencere'], ['Her ekranda ortada', '@1:ekranda'], ['Basılan düğmeyi duyan sunucu', '@1:düğmesine'], ['Vazgeçen yerinde kalır', '@1:vazgeçen']])}},
    // ---- 1: pencere ----
    {ad: 'lokanta', kisim: 'anlat', bolum: 'Lokanta gibi', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Bir lokanta düşün. main menüyü yazar, masana bırakır ve gider.',
      'Garsonun adı handler. Sen parmağını bir yemeğe koyana kadar bekler. Koyunca siparişi duyar, işini yapar.',
      'Bir şeyi unutma. Masaya bırakılmayan menüyü kimse göremez, bırakılana da sonradan yemek eklenmez.',
    ], perde: {gorsel: [
      OYUN(330, 40, 760, 700, 'Lokanta', {bak: [[0, 0.6, 0.9, 0, 9, 1.9]], ek: [[0, LOKANTA], ['@0:bırakır', [MENU]], ['@2', [YOKM]], ['@2:bırakılana', [MENU]]],
        canlilar: [KISI(2.4, 5.2, -90, {salla: ['@1:parmağını', '@1:koyunca', '@2:kimse']}), {tur: 'villager', x: 0.5, z: 8.4, yon: 180, ad: 'main', salla: ['@0:yazar', '@0:bırakır', '@2:bırakılana'], yol: [[0, 0.5, 8.6], ['@0:yazar+10', 0.5, 8.6], ['@0:bırakır', 0.5, 6.5], ['@0:gider-8', 0.5, 6.5], ['@0:gider+24', 0.5, 8.8]]}, GAR(-1.4, 5.6, 150, {salla: ['@1:handler', '@1:duyar', '@1:işini'], unlem: '@1:koyunca'})],
        parcacik: [TOP('@0:bırakır', 0.5, 65.5, 5, 14), TOP('@1:işini', -1.4, 66.2, 5.4, 14), TOP('@2', 0.5, 65.5, 5, 12, 0.3, 'cloud')]}),
      KAGIT(1130, 40, 460, 'Menü', [['Biftek', '@0:yazar'], ['Ekmek', '@0:yazar+10'], ['Kek', '@0:yazar+20']], '@0:menüyü', [[1, '@1:yemeğe']]),
      ...ALTA(830, [['main menüyü bırakır', 'mavi', 8], ['handler siparişi alır', 'sari', '@1'], ['Bırakılmayan görünmez', 'pembe', '@2'], ['Yaz, en sonda bırak', 'yesil', '@2:bırakılana']]),
    ]}},
    {ad: 'canli1', bolum: 'İlk pencere', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'esit', on: 0.5, art: 1, c: [
      'createUI boş bir menü kartı hazırlar. Tırnaktaki, garsonun adı. background arkadaki oyunu karartır.',
      ['Karta lokantanın adını yazıyorum. Yeri, soldan ve üstten yirmi piksel. Eni yüz altmış, boyu yirmi.', null, 0.2],
      ['Çalıştırıyorum. Hiçbir şey yok, hata da yok! Kart hazır, ama masaya bırakan olmadı.', null, 0.2],
      ['openUI menüyü oyuncunun masasına, yani ekranına bırakır.', null, 0.2],
      ['İşte ilk pencere! Kapatmak için Esc tuşu ya da şu düğme.', null, 0.5],
    ], i: [['@0', 'fare', '4:mappet.createUI'], ['@0:tırnaktaki', 'fare', '4:"handler"'], ['@0:tırnaktaki', 'isaret', '4:"handler"', '@0:background'], ['@0:background', 'fare', '4:.background'], ['@1:karta', 'yaz', 6, '    ' + LOK1], ['@1:yeri', 'fare', '6:.xy('], ['@1:eni', 'fare', '6:.wh('], CAL('@2'), OY_('@2:hiçbir'), ['@3', 'ekle', 6, '\n    p.openUI(ui);'], CAL('@3!-12'), ['@4:ilk', 'kutla', 'oyun'], KP('@4:şu')]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: ['Sıra sende. Senin pencerenin adı Işınlanma. Başlığı koy, en sonda oyuncunun ekranına bırak. Çalıştırınca gör, sonra kapat.'], i: [GOR('@0:adı'), ['@0:başlığı', 'isaret', '4:var ui', '@0:sonra']]},
    // ---- 2: ortaya oturt ----
    {ad: 'tablo', bolum: 'Her ekranda ortada', gosteri: true, adim: 2, kod: B2, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Yirmi piksel küçük ekranda iyi durur, büyük ekranda köşeye sinmiş gibi görünür.',
      'O yüzden yeri oranla söyle. Enin yarısı, boyun onda üçü. İkisinde de aynı yer.',
      'Ama bir tuzak var. Tabloyu sol üst köşesinden çakarsan, çivi ortada kalır, tablo sağa taşar.',
      'Ortasından çak! Tutulan yeri anchor söyler. Sıfır baş, bir son, yarım orta.',
    ], perde: {gorsel: [
      OYUN(400, 130, 400, 300, 'Küçük ekran', {bak: [[0, 0.5, -3, 0, 5]], gizle: '@2'}), OYUN(840, 130, 680, 500, 'Büyük ekran', {bak: [[0, 0.5, -3, 0, 5]], gizle: '@2'}),
      LEVHA(416, 198, 150, 30, 12, [['@1:oranla', 184, 61]], {gizle: '@2'}), LEVHA(856, 198, 150, 30, 12, [['@1:oranla', 324, 121]], {gizle: '@2'}),
      OYUN(460, 130, 1000, 570, 'Duvar', {bak: [[0, 0.5, 0, 0, 0]], ek: [[0, DUVAR]], goster: '@2'}), LEVHA(960, 400, 440, 96, '@2:tabloyu', [['@3:çak', -220, -93]]), {t: 'etiket', x: 960, y: 400, yazi: 'çivi', an: '@2:tuzak', yer: 'ust', uzak: 90, r: 'pembe', punto: 60},
      ...ALTA(745, [['20 piksel', 'mavi', 8], ['Oranla: 0.5 ve 0.3', 'sari', '@1:oranla'], ['Köşesinden çakılmış', 'pembe', '@2'], ['Ortasından!', 'yesil', '@3']], 120).map((x, i) => (i === 3 ? {...x, son: '@3:tutulan'} : x)), KART(610, 755, 700, '.anchor(0.5, 0.5)', 'yesil', '@3:tutulan', undefined, 60),
    ]}},
    {ad: 'canli2', gosteri: true, adim: 2, kod: D2, ortam: {}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Sağ alt köşeye bir afiyet olsun yazayım. Enin sonu bir, boyun sonu bir.',
      ['Yazı yok! Sol üst köşesi ekranın son noktasında, kendisi dışarıda kaldı.', null, 0.2],
      ['Bu kez sonundan tutuyorum. anchor, bir, bir.', null, 0.2],
      ['Kutu yerinde, ama yazı kutunun başından başlıyor. Onu da labelAnchor kaydırır. Bir, sıfır nokta beş.', null, 0.2],
      ['Tam köşeye yaslandı!', null, 0.4],
    ], i: [['@0:enin', 'fare', '6:.rxy('], CAL('@0!-14'), OY_('@1:sol'), KP('@1!-8'), ['@2:sonundan', 'arasina', 6, ';', '.anchor(1, 1)'], CAL('@2!-8'), ['@3:onu', 'arasina', 6, ';', '.labelAnchor(1, 0.5)'], CAL('@3!-8'), ['@4', 'kutla', 'oyun'], OY_('@4')]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: ['Sıra sende. Başlık sağa taşmış. Kutusunu ortasından tut, yazıyı da kutusunun içinde ortala. Ondalık sayıyı noktayla yaz, virgül iki sayıyı ayırır.'], i: [['@0:başlık', 'isaret', '6:ui.label', '@0:ondalık'], GOR('@0:ondalık')]},
    // ---- 3: düğme ve adı ----
    {ad: 'numara', bolum: 'Yemeğin numarası', gosteri: true, adim: 3, kod: B3, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Menüde her yemeğin numarası olur. Adını yarın anne köftesi yaparsın, numarası aynı kalır, garson şaşırmaz.',
      'Düğmede bu numaranın adı id. Garson yazıyı değil, onu okur. Numarası olmayan yemeği de hiç duymaz.',
    ], perde: {gorsel: [
      OYUN(330, 40, 660, 620, 'Lokanta', {bak: [[0, 0.6, 1.2, 0, 9, 1.9]], ek: [[0, [...LOKANTA, MENU]]], canlilar: [KISI(2.3, 5.3, -90, {salla: ['@0:yemeğin', '@1:yazıyı', '@1:duymaz']}), GAR(-1.4, 6, 150, {salla: ['@0:garson', '@1:garson'], unlem: '@1:okur'})], parcacik: [TOP('@0:aynı', -1.4, 66.2, 5.8, 14)]}),
      KAGIT(1030, 40, 560, 'Menü', [['12   Köfte', 10], ['15   Ekmek', 16], ['18   Kek', 22]], 8, [[1, '@0:numarası']], {gizle: '@0:adını+8'}), KAGIT(1030, 40, 560, 'Menü', [['12   Anne köftesi', '@0:adını+10'], ['15   Ekmek', '@0:adını+10'], ['18   Kek', '@0:adını+10']], '@0:adını+8', [[1, '@0:adını+10']]),
      B(810, 'Adı değişir, numarası kalır', 'sari', 8, '@1', 110), {t: 'parcali', x: 480, y: 760, w: 960, punto: 50, goster: '@1', gir: '@1', parcalar: [['ui.button("Köfte")', 'oyuncunun gördüğü', '@1:yazıyı', 'mavi'], ['.id("kofte")', 'garsonun okuduğu', '@1:onu', 'sari']]},
    ]}},
    {ad: 'canli3', bolum: 'Düğme ve adı', gosteri: true, adim: 3, kod: D3, ortam: {}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Menümde bir biftek var. Garson, pencerenin bilgisini alsın, son basılanın numarasını bana yazsın.',
      ['Bifteğe basıyorum. Düğme oynadı, ama garson duymadı. Hata da yok!', null, 0.3],
      ['Çünkü numarası yok. Panelde en sık düşülen tuzak bu. Et olsun.', null, 0.2],
      ['Bir daha basıp pencereyi kapatıyorum. Sipariş, et. Bu kez duydu!', null, 0.3],
      ['Altındaki boş satır pencere kapanınca geldi. Ona birazdan döneceğiz.', null, 0.2],
    ], i: [['@0:biftek', 'fare', '7:"Biftek"'], ['@0:pencerenin', 'yaz', 15, '    ' + CTX], ['@0:son', 'ekle', 15, '\n    p.send("Sipariş: " + ctx.getLast());'], CAL('@0!-8'), ['@1:basıyorum', 'tikla', 'oyun'], ['@1:oynadı+6', 'tikla', 'oyun'], ['@2:numarası', 'arasina', 7, '.rxy', '.id("et")'], CAL('@2!-8'), BS('@3:basıp+6', 'ui/et'), KP('@3:kapatıyorum+8'), SOH('@3:sipariş+10'), ['@3:duydu', 'kutla', 'sohbet'], ['@4', 'isaret', 'sohbet', '@son']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Üstünde Köy yazan, id’si koy olan bir düğme koy. Yerini ve boyunu görev söylüyor.',
      'Garsona da iki satır. Pencerenin bilgisini al, basılanı oyuncuya yolla. Basılan, iki nokta, boşluk, sonra numara.',
    ], i: [['@0', 'fare', '1:function main'], GOR('@0:yerini'), ['@1:iki', 'isaret', '13:var p', '@1:basılan']]},
    {ad: 'dokun', bolum: 'Küçük bir soru', gosteri: true, adim: 3, kod: DOKUN, ortam: {}, duzen: 'kod', c: ['Küçük bir soru. Bu menüde üç yemek var, ama birine basınca garson hiç gelmiyor. Suçlu hangi satır? Üstüne dokun.'], i: [['@0', 'fare', '4:var ui']],
      dokun: {dogru: ['7:ui.button("Ekmek")'], yakin: ['6:ui.button("Biftek")', '8:ui.button("Kek")'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    // ---- 4: nerede çalışır ----
    {ad: 'sira4', bolum: 'Kod nerede çalışır', soru: 4, duzen: 'soru', c: ['Bir soru daha. Oyuncu Ankara’da, sunucun Almanya’da. Oyuncu düğmeye bastı. Garson, yani handler, hangi bilgisayarda çalışır?'], i: [['@0:garson', 'fare', 'metin']]},
    // ---- 5: Esc ----
    {ad: 'bozuk5', bolum: 'Esc de haber verir', gosteri: true, adim: 5, kod: B5, ortam: O5, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'İki düğmeli pencere hazır. Ben vazgeçtim, Esc tuşuna basıp çıkıyorum.',
      ['Kendimi madende buldum! Oysa hiçbir düğmeye basmadım.', null, 0.5],
    ], i: [CAL('@0'), KP('@0:basıp+8'), OY_('@1:madende')]},
    {ad: 'kalkti', gosteri: true, adim: 5, kod: B5, ortam: O5, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Lokantada müşteri vazgeçip kalktı. Garson bunu da duyar, ama elindeki sipariş boştur.',
      'Biftek değilse ekmektir diyen garson, ekmeği kapıp adamın peşinden koşar!',
      'Garsonun ilk sorusu hep bu olsun. Masadan kalktı mı? Kalktıysa hiçbir şey yapma.',
    ], perde: {gorsel: [
      OYUN(420, 60, 740, 640, 'Lokanta', {bak: [[0, 0.5, -0.5, 0, 10, 2]], ek: [[0, [...LOKANTA, MENU]]], canlilar: [
        KISI(2.3, 5.3, -90, {bit: '@2', yol: [[0, 2.3, 5.3], ['@0:vazgeçip', 2.3, 5.3], ['@0:boştur', 2.2, 2.9], ['@1:ekmeği', 2.2, 2.9], ['@1!+8', -2.6, 2.6]]}), GAR(-1.4, 6, 150, {bit: '@1', unlem: '@0:duyar', salla: ['@0:duyar']}), GAR(-1.4, 6, 150, {bas: '@1', bit: '@2', el: 'bread', yol: [[0, -1.4, 6], ['@1:diyen', -1.4, 6], ['@1:adamın', 2, 4.2], ['@1!+8', -0.8, 3.4]]}), GAR(-1.4, 6, 150, {bas: '@2', salla: ['@2:sorusu', '@2:yapma']})],
        parcacik: [TOP('@1:ekmeği', -1.4, 66, 5.6, 12, 0.3, 'angryVillager'), TOP('@2:yapma', -1.4, 66.2, 5.8, 16)]}),
      {t: 'kutu', x: 1210, y: 190, boy: 290, ad: 'sipariş', r: 'turuncu', gir: 8, deger: [['@0:boştur', '""']]},
      ...ALTA(830, [['Vazgeçti, kalktı', 'mavi', 8], ['Elindeki sipariş boş', 'sari', '@0:elindeki'], ['Ekmekle peşinden!', 'pembe', '@1'], ['İlk soru: kalktı mı?', 'yesil', '@2']], 120),
    ]}},
    {ad: 'canli5', gosteri: true, adim: 5, kod: D5, ortam: {}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Benim garsonum da öyle. Bir biftek istiyorum.',
      ['Yanında ekmek de geldi! Çünkü pencereyi kod kapatınca da garsona haber gider. Sipariş boş, demek ki ekmek.', null, 0.4],
      ['isClosed, müşteri kalktı mı diye sorar. En üste koyuyorum. Kalktıysa çık.', null, 0.2],
      ['Bir daha biftek. Biftek iki oldu, ekmek arttı mı? Hayır!', null, 0.3],
    ], i: [CAL('@0'), BS('@0:istiyorum', 'ui/et'), ['@1', 'fare', 'hotbar'], ['@1:kapatınca', 'fare', '24:p.closeUI'], ['@1:demek', 'fare', '19:else'], ['@2:üste', 'ekle', 16, '\n    if (ctx.isClosed())\n    {\n        return;\n    }'], CAL('@3'), BS('@3:biftek', 'ui/et'), ['@3:iki', 'fare', 'hotbar'], ['@3:hayır', 'kutla', 'hotbar']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Garsonun ilk işi, pencere kapandı mı diye sormak olsun. Kapandıysa çıksın.',
      'Sonra değilse madendir demeyi bırak, madeni de adıyla sor.',
    ], i: [['@0', 'fare', '13:function handler'], ['@0:ilk', 'isaret', '16:var son', '@1'], ['@1:değilse', 'fare', '23:else']]},
    // ---- 6: tablo ----
    {ad: 'canli6', bolum: 'Tablodan düğmeler', gosteri: true, adim: 6, kod: D6, ortam: {}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Üç yemek için üç satır yazılır, elli yemek için yazılmaz. Menüyü tabloya koydum, düğmeleri döngü ekliyor.',
      ['Ama yalnız kek var! Üçü de aynı yere kondu, üstte sonuncusu kaldı.', null, 0.3],
      ['Boyun oranının yanına ek piksel yazıyorum. Sıra çarpı yirmi dört. Her düğme bir öncekinin altına iner.', null, 0.2],
      ['İşte menü! Ekmek istiyorum. Garson numarayı aynı tabloda arıyor, bulduğunu getiriyor.', null, 0.3],
    ], i: [['@0', 'fare', '1:var YEMEK'], ['@0:döngü', 'fare', '12:for'], CAL('@0!-14'), OY_('@1:kek'), KP('@1!-6'), ['@2:oranının', 'degistir', 14, '.rxy(0.5, 0.42)', '.rx(0.5).ry(0.42, i * 24)'], CAL('@2!-8'), BS('@3:ekmek', 'ui/ekmek'), ['@3:numarayı', 'fare', '29:YEMEK[i].id'], ['@3:getiriyor', 'fare', 'hotbar']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Üç yerin düğmesini döngüyle koy, her biri yirmi dört piksel aşağı insin.',
      'Garson da basılanı tabloda arasın. Bulunca pencereyi kapatsın, oyuncuyu götürsün, yerin adıyla hoş geldin desin.',
    ], i: [['@0', 'fare', '1:var YER'], ['@0:döngüyle', 'isaret', '12:ui.label', '@1'], ['@0:yerin', 'fare', '2:id'], GOR('@1:hoş')]},
    // ---- 7: gizli düğme ----
    {ad: 'gizli', bolum: 'Görünmeyen düğme', gosteri: true, adim: 7, kod: B7, ortam: O7S, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Kek bitti, menüden sildin. Ama bu müşteri numarasını ezbere biliyor, garsona fısıldıyor.',
      'Değiştirilmiş bir oyun da böyle yapar. Ekranda olmayan düğmenin id’sini yollar.',
      'Menüden silmek yalnız kolaylık. Asıl kilit, garsonun sorusu. Kek kaldı mı? Kalmadıysa vermez.',
    ], perde: {gorsel: [
      OYUN(330, 40, 700, 700, 'Lokanta', {bak: [[0, 0.8, 0.8, 0, 9, 1.9]], ek: [[0, [...LOKANTA, MENU]], ['@0:bitti', [['air', 5, 65, 9]]]], canlilar: [KISI(2.3, 5.3, -90, {bit: '@0:fısıldıyor'}), KISI(-0.1, 6.6, -60, {bas: '@0:fısıldıyor', salla: ['@0:fısıldıyor', '@1:yollar', '@2:kek']}), GAR(-1.7, 6.2, 150, {unlem: '@1:yollar', bit: '@2:asıl'}), GAR(-1.7, 6.2, 150, {bas: '@2:asıl', salla: ['@2:sorusu', '@2:vermez']})], parcacik: [TOP('@0:bitti', 5.5, 65.4, 8.6, 14, 0.4, 'cloud'), TOP('@1:yollar', -0.8, 66.4, 6, 10, 0.3, 'angryVillager'), TOP('@2:vermez', -1.7, 66.4, 6, 16)]}),
      KAGIT(1070, 40, 520, 'Menü', [['Biftek', 8], ['Kek', 8], ['Ekmek', 8]], 8, undefined, {gizle: '@0:sildin'}), KAGIT(1070, 40, 520, 'Menü', [['Biftek', '@0:sildin'], ['Ekmek', '@0:sildin']], '@0:sildin'), KART(1070, 520, 520, '"kek"', 'pembe', '@0:fısıldıyor', '@2:asıl', 90), KART(1070, 520, 520, 'Kek kaldı mı?', 'yesil', '@2:asıl', undefined, 54),
      ...ALTA(830, [['Menüde yok', 'mavi', 8], ['Ama isteyebilir', 'pembe', '@0:ama'], ['Hileli oyun da ister', 'pembe', '@1'], ['Kilit, garsonun sorusu', 'yesil', '@2:asıl']]),
    ]}},
    {ad: 'canli7', gosteri: true, adim: 7, kod: D7, ortam: OL7, duzen: 'esit', on: 0.5, art: 1, c: [
      'Kekten sıfır tane kaldı, o yüzden menüye girmiyor. Ama yeri boş duruyor.',
      ['Sıra numarası keki de saydı. Ayrı bir sayaç kuruyorum, yalnız düğme konunca artıyor.', null, 0.2],
      ['Boşluk gitti. Şimdi hileli istek yolluyorum. Garson keki verdi!', null, 0.3],
      ['Ona da aynı soruyu veriyorum. Var mı? Yoksa yaz ve çık.', null, 0.2],
      ['Bir daha hile. Olmadı! Kararı sunucu verdi.', null, 0.3],
    ], i: [['@0', 'fare', '3:id: "kek"'], CAL('@0:yüzden'), OY_('@0:yeri'), KP('@0!'), ['@1:ayrı', 'ekle', 15, '    var sira = 0;'], ['@1:ayrı+4', 'degistir', 22, 'i * 24', 'sira * 24'], ['@1:artıyor', 'ekle', 22, '            sira++;'], CAL('@1!-6'), OY_('@2'), BS('@2:yolluyorum', 'paket/0'), KP('@2:keki+4'), ['@2:verdi+16', 'fare', 'hotbar'], ['@3:soruyu', 'ekle', 40, '            if (!varMi(YEMEK[i])) return p.send("§cKek bitti");'], CAL('@3!-6'), BS('@4:hile', 'paket/0'), KP('@4:olmadı+4'), ['@4:kararı', 'kutla', 'oyun']]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. Oyuncunun açtığı yer defterinde durur. Satırın adı acik, alt çizgi, yerin id’si.',
      'Satır varsa acikMi evet desin. Pencere yalnız açık yerleri koysun, arada boşluk kalmasın.',
      'Garson da aynı soruyu sorsun. Yer kapalıysa götürmesin, orayı henüz bulmadın yazsın.',
    ], i: [['@0', 'fare', '7:function acikMi'], DEFT('@0:defterinde'), ['@1:acikmi', 'fare', '9:return true'], ['@1:acikmi', 'isaret', '9:return true;', '@1:pencere'], ['@1:pencere', 'fare', '19:for'], ['@2:garson', 'fare', '39:if']]},
    // ---- Kendi oyununda ----
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi dünyana geç. Tabloya üç yer yaz, yüksekliklerini de ekle. Her düğmeye bir kez bas, bir kez de Esc ile çık.',
      'Pencereyi küçült, başlık yine ortada mı bak. En sonda onu bir pusulaya bağla. Yaptıkça işaretle.',
    ], i: [['@0:tabloya', 'fare', 'madde-0'], ['@0:her', 'fare', 'madde-2'], ['@1:küçült', 'fare', 'madde-3'], ['@1:pusulaya', 'fare', 'madde-4'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kod: C7, ortam: O7S, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Menüyü yaz, en sonda masaya bırak. Yeri oranla söyle, ortasından tut.',
      'Numarası olmayan düğme duyulmaz. Garsonun ilk sorusu, kapandı mı. Düğmeyi gizlesen de garson yeniden sorar.',
    ], perde: {gorsel: OZET([['Yaz, en sonda openUI ile bırak', '@0:menüyü'], ['Yeri oranla söyle, ortasından tut', '@0:yeri'], ['id’si olmayan düğme duyulmaz', '@1:numarası'], ['İlk soru: pencere kapandı mı?', '@1:garsonun'], ['Gizlesen de garson yeniden sorar', '@1:gizlesen']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Artık kendi pencereni açabiliyorsun. Eline sağlık! Düğmelerin yerini bu kez sen hesapladın. Sıradaki derste kendi kendine dizilen raflar kuracaksın.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos'},
      durum: [
        {hata: true, kod: 'label\\( *[^"\'\\s)]', ad: 's1-tirnak', yer: '~label(', yazi: 'Yazı tırnak içinde: ui.label("§lIşınlanma")'}, {hata: true, kod: 'openUI\\( *\\)|openUI\\( *"', ad: 's1-neyi', yer: '~openUI(', yazi: 'Parantezin içine pencerenin adı: p.openUI(ui)'}, {hata: true, kod: '\\bp\\.label|mappet\\.label', ad: 's1-pencere', yer: '~.label(', yazi: 'Yazı pencereye konur: ui.label(...)'},
        {hata: true, kod: '(?:^|[^.\\w]|\\b(?:c|ui|mappet)\\.)openUI', ad: 's1-kime', yer: '~openUI', yazi: 'Pencere oyuncuya gider: p.openUI(ui)'}, {neden: 'pencere açılmadı', yok: 'ui\\.label', ad: 's1-bos', yer: '~createUI'}, {neden: 'pencere açılmadı', ad: 's1-acmadi', yer: '~ui.label', iyi: true},
        {neden: 'içi boş', kod: 'openUI[\\s\\S]*ui\\.label', ad: 's1-sira', yer: '~ui.label'}, {neden: 'içi boş', ad: 's1-baslik', yer: '~p.openUI', iyi: true}, {neden: '^Başlıkta', ad: 's1-yazi', yer: '~ui.label'}, {neden: 'kalkmış|kapanmıyor', ad: 's1-zemin', yer: '~createUI'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-bos'},
      durum: [
        {hata: null, kod: 'nchor\\(\\s*0,5|\\(0,[35]', ad: 's2-virgul', yer: '~(0,', yazi: 'Ondalık noktayla yazılır: 0.5'}, {hata: true, kod: '\\bui\\.(?:anchor|labelAnchor)', ad: 's2-kime', yer: '~ui.anchor', yazi: 'Başlık satırının ucuna: .anchor(0.5, 0.5)'}, {yok: 'nchor\\(', neden: '^Başlığın kutusu', ad: 's2-bos', yer: '~ui.label'}, {kod: 'nchor\\((?:[^)]*[ ,(])?\\d\\d', ad: 's2-oran', yer: '~nchor('},
        {neden: '^Daha büyük', kod: '\\.xy?\\(', ad: 's2-piksel', yer: '~.xy('}, {neden: '^Daha büyük', ad: 's2-goz', yer: '~.rx'}, {neden: '^Başlığın kutusu', kod: '\\.xy?\\(', ad: 's2-piksel', yer: '~.xy('}, {neden: '^Başlığın kutusu', kod: '\\.anchor\\(', ad: 's2-bir', yer: '~.anchor('}, {neden: '^Başlığın kutusu', ad: 's2-kutu', yer: '~.labelAnchor', iyi: true},
        {neden: '^Kutu ortada', kod: 'labelAnchor', ad: 's2-yasla', yer: '~.labelAnchor'}, {neden: '^Kutu ortada', ad: 's2-yazi', yer: '~.anchor(', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-bos', hicsohbet: 's3-haber'},
      durum: [
        {hata: true, kod: '\\.id\\( *[^"\'\\s)]', ad: 's3-tirnak', yer: '~.id(', yazi: 'id bir yazıdır, tırnak ister: .id("koy")'}, {hata: null, neden: '"ctx" is not defined', ad: 's3-ctxyok', yer: '~ctx.getLast', yazi: 'Bir üst satıra: var ctx = p.getUIContext();'}, {hata: null, kod: '\\bp\\.getLast', ad: 's3-oyuncu', yer: '~p.getLast', yazi: 'Son basılanı pencerenin bilgisi bilir: ctx.getLast()'},
        {hata: null, kod: ICI('main', 'getUIContext'), ad: 's3-main', yer: '~getUIContext'}, {yok: 'ui\\.button', kod: 'ui\\.label\\("[^"]*K[oö]y', ad: 's3-etiket', yer: '~"Köy'}, {yok: 'ui\\.button', kod: 'getLast', ad: 's3-dugme', yer: '~ui.label', iyi: true}, {yok: 'ui\\.button', ad: 's3-bos', yer: '~ui.label'}, {kod: 'openUI[\\s\\S]*ui\\.button', ad: 's3-sira', yer: '~ui.button'},
        {neden: "^Basılan düğmenin id'si", ad: 's3-elle', yer: '~.send(', iyi: true}, {neden: '^Pencerede', ad: 's3-yazi', yer: '~ui.button'}, {neden: '^Köy düğmesi var', yok: '\\.id\\(', ad: 's3-id', yer: '~ui.button'}, {neden: '^Köy düğmesi var', ad: 's3-idad', yer: '~.id('}, {neden: '^Düğmeye basılamadı', ad: 's3-boy', yer: '~ui.button'}, {neden: 'basınca "[^"]*getLast[^"]*" yazdı', ad: 's3-icinde', yer: '~getLast'}, {kod: 'getLast\\b(?! *\\()', ad: 's3-parantez', yer: '~getLast'},
        {neden: '^Köy\'e basınca "Basılan:\\S', kod: 'Basılan:"', ad: 's3-bosluk', yer: '~Basılan', iyi: true}, {neden: '^Köy\'e basınca', kod: '\\+ *ctx *\\)', ad: 's3-kutu', yer: '~ctx)'}, {neden: 'satırda hata', ad: 's3-garson', yer: '~function handler'}, {neden: '^Köy', yok: '\\.send\\(', ad: 's3-haber', yer: '~function handler', iyi: true}, {neden: '^Köy', ad: 's3-bicim', yer: '~.send('},
      ],
    },
    4: {soru: ['s4-oyuncu', 's4-dogru', 's4-ikisi'], ipucu: ['s4-ipucu']},
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos'},
      durum: [
        {hata: null, kod: '\\bp\\.isClosed', ad: 's5-kime', yer: '~p.isClosed', yazi: 'Bunu pencerenin bilgisi bilir: ctx.isClosed()'}, {hata: null, neden: '"ctx" is not defined|undefined[^\\n]*isClosed|isClosed[^\\n]*undefined', ad: 's5-ctxyok', yer: '~ctx.isClosed', yazi: 'Sorudan önce: var ctx = p.getUIContext();'}, {kod: 'isClosed\\b(?! *\\()', ad: 's5-parantez', yer: '~isClosed'}, {kod: '! *(?:ctx|p\\.getUIContext\\(\\))\\.isClosed[^{]*\\{?\\s*return', ad: 's5-ters', yer: '~isClosed'},
        {kod: 'notClosable', ad: 's5-kilit', yer: '~notClosable'}, {neden: '^Handler ctx', ad: 's5-sormuyor', yer: '~getUIContext', iyi: true}, {neden: '^Esc', yok: 'isClosed', ad: 's5-bos', yer: '~getUIContext'}, {neden: '^Esc', kod: 'setPosition[\\s\\S]*isClosed', ad: 's5-gec', yer: '~isClosed'}, {neden: '^Esc', ad: 's5-cikis', yer: '~isClosed'}, {neden: 'açık kaldı', ad: 's5-acik', yer: '~setPosition'}, {neden: 'satırda hata', ad: 's5-garson', yer: '~function handler'},
        {neden: '^Maden[^\\n]*x 0\\.5', ad: 's5-tutmadi', yer: '~aden")'}, {neden: '^Köy|^Maden', ad: 's5-yer', yer: '~setPosition'},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos', hicsohbet: 's6-handler'},
      durum: [
        {hata: null, kod: '\\bYER\\.(?:ad|id|x)\\b', ad: 's6-satir', yer: '~YER.', yazi: 'Sıradaki satır: YER[i].ad'}, {hata: null, kod: '<= *YER\\.length', ad: 's6-tasma', yer: '~<=', yazi: 'Sıra sıfırdan başlar: i < YER.length'}, {hata: null, kod: 'setPosition\\( *YER\\[i\\] *\\)|setPosition\\([^,)]*,[^,)]*\\)', ad: 's6-uc', yer: '~setPosition', yazi: 'Üç sayı ister: YER[i].x, 64, YER[i].z'}, {kod: '"YER\\[i\\]', ad: 's6-tirnak', yer: '~"YER['}, {kod: 'YER\\[i\\]\\.id *= *ctx', ad: 's6-tekesit', yer: '~.id = '},
        {kod: '\\.ad *===? *(?:ctx|p\\.get)|getLast\\(\\) *===? *YER\\[i\\]\\.ad', ad: 's6-ad', yer: '~.ad =='}, {neden: '^Pencerede 0', kod: 'openUI[\\s\\S]*ui\\.button', ad: 's6-sonra', yer: '~ui.button'}, {neden: '^Pencerede 0', ad: 's6-bos', yer: '~ui.label'}, {neden: 'yüksekliği 0|genişliği 0', ad: 's6-boy', yer: '~ui.button'}, {neden: 'üstünde başka', kod: '\\.ry\\([^),]*\\+ *i', ad: 's6-ekran', yer: '~+ i'}, {neden: 'üstünde başka', ad: 's6-ustuste', yer: '~ui.button'},
        {neden: 'düğmesi oyuncuyu|basıldı ama', yok: '\\.id\\(', ad: 's6-idyok', yer: '~ui.button'}, {neden: 'satırda hata', ad: 's6-garson', yer: '~function handler'}, {neden: 'düğmesi oyuncuyu', yok: 'setPosition', kod: 'getLast', ad: 's6-gotur', yer: '~getLast()', iyi: true}, {neden: 'düğmesi oyuncuyu', yok: 'setPosition', ad: 's6-handler', yer: '~function handler', iyi: true}, {neden: 'düğmesi oyuncuyu', ad: 's6-ilk', yer: '~setPosition'},
        {neden: 'hoş geldin" yazmalıydı, hiçbir', ad: 's6-selam', yer: '~setPosition', iyi: true}, {neden: 'hoş geldin" yazmalıydı', ad: 's6-selamad', yer: '~.send(', iyi: true}, {neden: '^Tabloya|^Kule', ad: 's6-elle', yer: '~ui.button'}, {neden: 'hâlâ açık', ad: 's6-kapat', yer: '~setPosition', iyi: true},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-bos', hicsohbet: 's7-genel'},
      durum: [
        {hata: null, kod: '\\bp\\.has', ad: 's7-defter', yer: '~p.has', yazi: 'Önce oyuncunun defteri: p.getStates().has(...)'}, {hata: null, kod: 'acikMi\\( *YER\\[i\\] *\\)', ad: 's7-kim', yer: '~acikMi(YER', yazi: 'İki şey ister: acikMi(p, YER[i])'}, {hata: null, kod: '(?:mappet|c)\\.getStates|getServer\\(\\)\\.getStates', ad: 's7-sunucu', yer: '~getStates'}, {kod: 'acikMi\\(p, yer\\)\\s*\\{\\s*return true;', ad: 's7-bos', yer: '~return true;'},
        {neden: 'hiçbiri', kod: ICI('acikMi', 'return'), ad: 's7-anahtar', yer: '~"acik'}, {neden: 'hiçbiri', ad: 's7-dondur', yer: '~function acikMi'}, {neden: '^Defterinde', ad: 's7-main', yer: '~ui.button', iyi: true}, {neden: 'arasında 0', ad: 's7-sifir', yer: '~* 24'}, {neden: '^Köy ile İskele', kod: '\\b(?!i\\b)[a-z]\\w* *(?:\\+\\+|\\+= *1)', ad: 's7-sayac', yer: '~++;'}, {neden: '^Köy ile İskele', ad: 's7-bosluk', yer: '~* 24'},
        {neden: 'oraya gitmedi', ad: 's7-ters', yer: '~getLast()'}, {neden: '^Ekranda', yok: 'function handler[\\s\\S]*acikMi', ad: 's7-hile', yer: '~setPosition', iyi: true}, {neden: '^Ekranda', kod: 'function handler[\\s\\S]*setPosition[\\s\\S]*acikMi', ad: 's7-gec', yer: '~setPosition'}, {neden: '^Ekranda', ad: 's7-cikis', yer: '~setPosition'}, {neden: 'bulmadın" yazmalıydı', ad: 's7-sessiz', yer: '~setPosition', iyi: true}, {neden: 'satırda hata', ad: 's7-garson', yer: '~function handler'},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Buldun! Ekmeğin id’si yok. Düğme oynar, garson duymaz. Bir id yazınca düzelir.'], i: [['@0', 'isaret', '7:ui.button("Ekmek")'], ['@0:garson', 'fare', '7:ui.button("Ekmek")']]},
    'dokun-yakin': {c: ['Yaklaştın, suçlu bu üç düğmeden biri. Bunun id’si var. Hangisinin yok?'], i: [['@0:üç', 'odak', [6, 7, 8]]]},
    'dokun-uzak': {c: ['Orası değil. Garsonun duyması için düğmede ne olmalıydı? Üç düğmeyi karşılaştır.'], i: [['@0:üç', 'odak', [6, 7, 8]]]},
    // ---- 1. Ekranı aç ----
    's1-dogru': {c: ['İlk pencereni açtın! main yazdı, openUI bıraktı. Şimdi kapatıyorum, oyun geri geliyor.'], i: [KUT, KP('@0:kapatıyorum')]},
    's1-bos': {c: ['Kart hâlâ boş, masada da değil. Başlığı, pencereyi hazırlayan satırın altına yaz.'], i: YER('@0:başlığı')},
    's1-acmadi': {c: ['Başlık yerinde, güzel! Ama menüyü masaya bırakan olmadı. En sona, pencereyi oyuncuya yollayan satırı ekle.'], i: YER('@0:en')},
    's1-baslik': {c: ['Pencere açıldı, işin yarısı bitti! İçi boş yalnız. Başlığı, yollayan satırın üstüne yaz.'], i: YER('@0:üstüne')},
    's1-sira': {c: ['Menü masaya gitti, başlık arkasından yazıldı. Başlık satırını yukarı al, yollayan satır en sonda kalsın.'], i: YER('@0:başlık#2')},
    's1-kime': {c: ['Pencere oyuncunun ekranına gider. Bu satırın başında oyuncu, yani p olmalı.'], i: YER('@0:başında')},
    's1-neyi': {c: ['Hangi pencereyi yollayacağını bilmiyor. Parantezin içine, tırnaksız ui yaz.'], i: YER('@0:parantezin')},
    's1-pencere': {c: ['Yazı oyuncuya değil, pencereye konur. Satırın başı ui olsun.'], i: YER('@0:satırın')},
    's1-tirnak': {c: ['Yazılar tırnak ister. Işınlanma sözünü çift tırnağın içine al.'], i: YER('@0:ışınlanma')},
    's1-yazi': {c: ['Pencere çalışıyor. Yalnız başlıkta Işınlanma yazmalı, onu düzelt.'], i: YER('@0:düzelt')},
    's1-zemin': {c: ['Arkadaki karartma gitmiş. Pencereyi hazırlayan satırın sonuna background parçasını geri koy.'], i: YER('@0:pencereyi')},
    's1-ipucu': {c: ['İki satır eksik. Başlık, sonra oyuncuya yollama. İkisi de pencereyi hazırlayan satırın altına gelir.'], i: [['@0:pencereyi', 'isaret', '4:var ui']]},
    's1-ipucu2': {c: ['Başlık ui ile başlar, yeri ve boyu arkasına noktayla eklenir. Yollama p ile başlar ve en sonda durur.'], i: [GOR('@0:başlık')]},
    's1-goster': {gosteri: true, kod: B1, ortam: {}, duzen: 'esit', c: [
      ['Başlığı yazıyorum, yeri ve boyuyla.', null, 0.2], ['Altına, oyuncuya yollayan satır.', null, 0.2], ['Çalıştırıyorum. Açıldı!', null, 0.2],
    ], i: [['@0', 'yaz', 6, '    ' + BAS1], ['@1', 'ekle', 6, '\n    ' + AC], CAL('@2'), ['@2:açıldı+8', 'kutla', 'oyun']]},
    // ---- 2. Ortaya oturt ----
    's2-dogru': {c: ['Tam ortada! Artık hangi ekranda açılırsa açılsın, yeri değişmez.'], i: [KUT, OY_('@0:hangi')]},
    's2-bos': {c: ['Başlığın köşesi ortada, kendisi sağda. Satırın ucuna, ortasından tutan anchor parçasını ekle.'], i: YER('@0:satırın')},
    's2-yazi': {c: ['Kutu tam ortada, çivi doğru yerde! Yazı kutunun başında kaldı. Onu da labelAnchor ortalar.'], i: YER('@0:yazı')},
    's2-kutu': {c: ['Yazı kutusunun içinde ortalandı, ama kutu hâlâ sağda. Kutuyu ortasından tutan anchor eksik.'], i: YER('@0:kutuyu')},
    's2-piksel': {c: ['Bu yer piksel, yalnız bir ekranda ortaya denk gelir. Yeri rxy ile, oran olarak ver.'], i: YER('@0:yeri')},
    's2-oran': {c: ['Burada yüzde yok. Sıfır baş, bir son demek. Ortası sıfır nokta beş.'], i: YER('@0:ortası')},
    's2-virgul': {c: ['Virgül iki sayıyı ayırır, o yüzden dört sayı görünüyor. Sıfır nokta beşi noktayla yaz.'], i: YER('@0:noktayla')},
    's2-bir': {c: ['Çivi var, ama ortada değil. İki sayı da sıfır nokta beş olsun.'], i: YER('@0:iki')},
    's2-yasla': {c: ['Kutu ortada, yazı bir kenarına yaslanmış. labelAnchor içindeki iki sayıyı da sıfır nokta beş yap.'], i: YER('@0:içindeki')},
    's2-kime': {c: ['Tutuş yeri pencerenin değil, başlığın ayarı. Onu başlık satırının ucuna, noktalı virgülden hemen önce ekle.'], i: YER('@0:ucuna')},
    's2-goz': {c: ['Bu ekranda ortada görünüyor, büyük ekranda kayıyor. Yeri yarım bırak, kutuyu anchor ile ortasından tut.'], i: YER('@0:yeri')},
    's2-ipucu': {c: ['İki ayrı ortalama var. Biri kutuyu ekrana göre, öteki yazıyı kutuya göre ortalar.'], i: [['@0:kutuyu', 'isaret', '6:ui.label']]},
    's2-ipucu2': {c: ['Satırın ucuna noktayla anchor, sonra labelAnchor ekle. İkisine de iki kez sıfır nokta beş yaz.'], i: [['@0:ucuna', 'isaret', '6:.wh(160, 20)']]},
    's2-goster': {gosteri: true, kod: B2, ortam: {}, duzen: 'esit', c: [
      ['Kutuyu ortasından tutuyorum.', null, 0.2], ['Yazıyı da kutunun ortasına alıyorum.', null, 0.2], ['Çalıştırıyorum. Tam ortada!', null, 0.2],
    ], i: [['@0', 'arasina', 6, ';', ORTA], ['@1', 'arasina', 6, ';', YAZI_ORTA], CAL('@2'), OY_('@2:tam')]},
    // ---- 3. Düğme ve adı ----
    's3-dogru': {c: ['Garson duydu! Düğmene basıp pencereyi kapatıyorum.', ['Basılan, koy. Düğmenin yazısını yarın değiştirsen de bu aynı kalır!', null, 0.4]], i: [KUT, CAL('@0:garson'), BS('@0:basıp+6', 'ui/koy'), KP('@0:kapatıyorum+8'), SOH('@1:basılan')]},
    's3-bos': {c: ['Pencerede henüz düğme yok. İlk iş, başlığın altına Köy düğmesini koymak.'], i: YER('@0:başlığın')},
    's3-dugme': {c: ['Garsonun işi hazır, güzel! Ama basılacak bir şey yok. Başlığın altına Köy düğmesini koy.'], i: YER('@0:başlığın')},
    's3-etiket': {c: ['Bu bir yazı, basılmaz. Basılan şeyin adı button. Satırın başındakini onunla değiştir.'], i: YER('@0:satırın')},
    's3-yazi': {c: ['Düğme var, ama üstünde Köy yazmıyor. İlk tırnağın içini düzelt.'], i: YER('@0:ilk')},
    's3-sira': {c: ['Düğme, pencere yollandıktan sonra eklenmiş. Onu yollayan satırın üstüne taşı.'], i: YER('@0:taşı')},
    's3-id': {c: ['Düğme duruyor, ama numarası yok. Garson onu duymaz. Araya, koy yazan bir id ekle.'], i: YER('@0:araya')},
    's3-idad': {c: ['Numarası var, ama başka yazılmış. id küçük harfle ve noktasız, düz koy olsun.'], i: YER('@0:küçük')},
    's3-tirnak': {c: ['id de bir yazıdır. Parantezin içindeki koy sözünü tırnağa al.'], i: YER('@0:parantezin')},
    's3-boy': {c: ['Düğmenin boyu sıfır, basılacak yeri yok. Ucuna boyunu ekle, yüz altmışa yirmi.'], i: YER('@0:ucuna')},
    's3-haber': {c: ['Düğme hazır, basılınca garson da geliyor! Yalnız hiçbir şey söylemiyor. handler içinde, basılanı oyuncuya yolla.'], i: YER('@0:handler')},
    's3-icinde': {c: ['Tırnağın içinde kalan emir çalışmaz, yazı olarak gider. Tırnağı kapat, artı koy, sonra getLast gelsin.'], i: YER('@0:tırnağı')},
    's3-bosluk': {c: ['Çok yakın! İki noktadan sonra bir boşluk eksik.'], i: YER('@0:boşluk')},
    's3-parantez': {c: ['Emrin sonunda parantez yok, o yüzden çalışmadı. getLast sonuna aç kapa parantez koy.'], i: YER('@0:sonuna')},
    's3-elle': {c: ['Yazı doğru çıktı, ama koy sözünü elle yazmışsın. Yarın ikinci düğme gelince de koy der. Basılanı getLast ile sor.'], i: YER('@0:basılanı')},
    's3-kutu': {c: ['Bütün bilgiyi yolladın. Bize yalnız son basılan lazım. Onu getLast ile iste.'], i: YER('@0:onu')},
    's3-bicim': {c: ['Garson konuştu, ama başka bir şey söyledi. Basılan, iki nokta, boşluk, sonra düğmenin id’si gelsin.'], i: YER('@0:basılan')},
    's3-oyuncu': {c: ['Neye basıldığını oyuncu değil, pencerenin bilgisi bilir. Onu getUIContext ile al, sonra sor.'], i: YER('@0:onu')},
    's3-main': {c: ['Bu satırlar menüyü yazarken çalışıyor, o anda daha basan yok. Onları garsona, handler içine taşı.'], i: YER('@0:onları')},
    's3-ctxyok': {c: ['Garson ctx diye bir şey tanımıyor. Bir üst satırda, pencerenin bilgisini o adla sakla.'], i: YER('@0:bir#2')},
    's3-garson': {c: ['Düğme çalışıyor, garson siparişi alırken takıldı. handler içindeki emrin yazılışını görevdekiyle karşılaştır.'], i: YER('@0:handler')},
    's3-ipucu': {c: ['Düğme satırı başlıktakine benzer. button ile başla, yazıdan hemen sonra id ver. Yeri yarım ve sıfır nokta kırk beş.'], i: [['@0:satırı', 'isaret', '6:ui.label']]},
    's3-ipucu2': {c: ['Garsonda bilgiyi ctx adıyla sakla. Sonra Basılan yazısını getLast ile topla, oyuncuya yolla.'], i: [['@0:garsonda', 'fare', 'metin']]},
    's3-goster': {gosteri: true, kod: B3, ortam: {}, duzen: 'esit', c: [
      ['Köy düğmesi, yanında numarası.', null, 0.2], ['Garson pencerenin bilgisini alıyor, basılanı yolluyor.', null, 0.2], ['Çalıştırıp basıyorum. Duydu!', null, 0.2],
    ], i: [['@0', 'ekle', 6, '    ' + KOY], ['@1:garson', 'yaz', 15, '    ' + CTX], ['@1:basılanı', 'ekle', 15, '\n    ' + YAZDIR], CAL('@2'), BS('@2:basıyorum+8', 'ui/koy')]},
    // ---- 4. Kod nerede çalışır ----
    's4-dogru': {c: ['Evet! Menü masada, mutfak sende. Ekran yalnız neye basıldığını söyler, kararı sunucun verir.']},
    's4-oyuncu': {c: ['Pencere orada çizilir, ama kodun oraya hiç gitmez. Garson kimin çalışanı? Bir daha bak.']},
    's4-ikisi': {c: ['Garson tek kişi, iki yerde birden olamaz. Para ve izin kararını kimin vermesini istersin?']},
    's4-ipucu': {c: ['Lokantayı hatırla. Müşterinin önünde yalnız menü durur. Yemeği kim hazırlar?']},
    // ---- 5. Esc ----
    's5-dogru': {c: ['Şimdi vazgeçip Esc tuşuna basıyorum.', ['Yerimde kaldım! Boş haber artık kimseyi ışınlamıyor.', null, 0.3]], i: [CAL('@0'), KP('@0:basıyorum+6'), ['@1', 'kutla', 'oyun']]},
    's5-bos': {c: ['Esc hâlâ madene götürüyor. İlk iş, garsonun en başına pencere kapandı mı sorusunu koymak.'], i: YER('@0:garsonun')},
    's5-gec': {c: ['Soru doğru, yeri geç. Garson koştuktan sonra soruyor. Onu ışınlayan satırların üstüne al.'], i: YER('@0:üstüne')},
    's5-cikis': {c: ['Kapandığını anladı, ama durmadı. Sorunun içine return yaz, aşağıya inmesin.'], i: YER('@0:sorunun')},
    's5-sormuyor': {c: ['Esc artık götürmüyor, güzel! Ama kapanışı soran yok, bu şimdilik şans. En başta pencere kapandı mı diye sor, kapandıysa dur.'], i: YER('@0:başta')},
    's5-parantez': {c: ['Emrin sonunda parantez yok, o yüzden cevap hep evet. isClosed sonuna aç kapa parantez koy.'], i: YER('@0:sonuna')},
    's5-ters': {c: ['Soru ters. Pencere açıkken çıkıyor, basılanı hiç duymuyor. Baştaki ünlemi kaldır.'], i: YER('@0:ünlemi')},
    's5-ctxyok': {c: ['ctx daha yok, ama ona soru soruyorsun. Bir üst satırda pencerenin bilgisini o adla sakla.'], i: YER('@0:bir')},
    's5-kime': {c: ['Kapandığını oyuncu değil, pencerenin bilgisi bilir. Soruyu ctx üzerinden sor.'], i: YER('@0:soruyu')},
    's5-acik': {c: ['Doğru yere gitti, ama pencere önünde açık kaldı. Işınlayan satırın üstüne closeUI satırını geri koy.'], i: YER('@0:ışınlayan')},
    's5-kilit': {c: ['Bu, Esc tuşunu kapatıyor. Oyuncu vazgeçebilmeli. O parçayı sil, kapanışı garson karşılasın.'], i: YER('@0:sil')},
    's5-tutmadi': {c: ['Madene basan yerinde kaldı. Sorduğun ad, düğmenin id’siyle harfi harfine aynı olmalı.'], i: YER('@0:harfi')},
    's5-yer': {c: ['Oyuncu yanlış yere indi. Işınlayan satırdaki üç sayıyı ilk koddakiyle karşılaştır.'], i: YER('@0:üç')},
    's5-garson': {c: ['Garson yarı yolda takıldı. handler içinde yazdığın emrin harflerine bir daha bak.'], i: YER('@0:harflerine')},
    's5-ipucu': {c: ['Garsonun ilk iki satırı hazırlık. Pencerenin bilgisini ctx adıyla sakla, hemen altında kapandı mı diye sor.'], i: [['@0:garsonun', 'isaret', '16:var son']]},
    's5-ipucu2': {c: ['Kapandıysa return ile çık. Aşağıda da else yanına bir soru ekle. Son, maden mi?'], i: [['@0:else', 'fare', '23:else']]},
    's5-goster': {gosteri: true, kod: B5, ortam: O5, duzen: 'esit', c: [
      ['İlk soru en üste. Kapandıysa çık.', null, 0.2], ['Madeni de adıyla soruyorum.', null, 0.2], ['Çalıştırıp Esc tuşuna basıyorum. Yerimdeyim!', null, 0.2],
    ], i: [['@0', 'degistir', 16, SON0, [CTX, '', ...KAPANDI, '', SON].map((x, i) => (i && x ? '    ' + x : x)).join('\n')], ['@1', 'degistir', 30, 'else', YOKSA], CAL('@2'), KP('@2:basıyorum+10'), OY_('@2:yerimdeyim')]},
    // ---- 6. Tablo ----
    's6-dogru': {c: ['Üç satır tablo, bir döngü! İskeleye gidiyorum.', ['Vardım! Dördüncü yer için tabloya tek satır yeter.', null, 0.4]], i: [KUT, CAL('@0:üç'), BS('@0:gidiyorum+6', 'ui/iskele'), ['@1:tabloya', 'fare', '4:id']]},
    's6-bos': {c: ['Pencerede yalnız başlık var. Altına, tabloyu gezip düğme koyan döngüyü yaz.'], i: YER('@0:altına')},
    's6-elle': {c: ['Üçü de çalışıyor, ama elle yazılmış. Tabloya dördüncü yer girince düğmesi çıkmaz. Düğmeyi döngüye koydur.'], i: YER('@0:düğmeyi')},
    's6-ustuste': {c: ['Üç düğme aynı yerde, üst üste duruyor. Yukarıdan yerine sıra çarpı yirmi dört piksel ekle.'], i: YER('@0:yukarıdan')},
    's6-ekran': {c: ['Artı, oranı büyütür. Bir tam ekran aşağısı görünmez. Oranla pikseli virgülle ayır.'], i: YER('@0:oranla')},
    's6-tirnak': {c: ['Tırnağın içinde tabloya bakılmaz, düz yazı olur. Yerin id’sini tırnaksız yaz.'], i: YER('@0:tırnaksız')},
    's6-idyok': {c: ['Düğmeler hazır, numaraları yok. Garson duymaz. Yazıdan sonra, tablodaki id’yi de ver.'], i: YER('@0:yazıdan')},
    's6-boy': {c: ['Düğmelerin boyu sıfır kalmış. Satıra boyunu ekle, yüz altmışa yirmi.'], i: YER('@0:satıra')},
    's6-tasma': {c: ['Döngü bir tur fazla dönüyor, tabloda olmayan satırı istiyor. Küçük eşittir yerine yalnız küçüktür yaz.'], i: YER('@0:küçük')},
    's6-satir': {c: ['Tablonun tamamına soruyorsun. Sıradaki satır için YER sonuna köşeli parantezle i koy.'], i: YER('@0:köşeli')},
    's6-sonra': {c: ['Düğmeler, menü masaya gittikten sonra eklenmiş. Döngüyü yollayan satırın üstüne al.'], i: YER('@0:döngüyü')},
    's6-handler': {c: ['Üç düğme de yerinde! Garson henüz bir şey yapmıyor. handler içinde de tabloyu gez, basılanı bul.'], i: YER('@0:handler')},
    's6-ad': {c: ['Garson yazıyı değil, numarayı duyar. Tablodaki adı değil, id’yi karşılaştır.'], i: YER('@0:tablodaki')},
    's6-tekesit': {c: ['Tek eşittir sormaz, tablonun içine yazar. Aynı mı diye sormak için üç eşittir koy.'], i: YER('@0:üç')},
    's6-uc': {c: ['Işınlama üç sayı ister. Tablodaki iki sayının arasına yüksekliği, altmış dördü yaz.'], i: YER('@0:arasına')},
    's6-gotur': {c: ['Garson yeri buldu, ama götürmedi. O satırın yerlerini kullanıp oyuncuyu ışınla.'], i: YER('@0:oyuncuyu')},
    's6-ilk': {c: ['Garson yanlış yere götürüyor. Tabloda, id’si basılanla aynı olan satırı bul, onun yerlerini kullan.'], i: YER('@0:tabloda')},
    's6-selam': {c: ['Götürdü, süper! Geriye karşılama kaldı. Yerin adı, iki nokta, sonra hoş geldin.'], i: YER('@0:yerin')},
    's6-selamad': {c: ['Karşıladı, ama yazı görevdekinden farklı. Tablodaki ad, iki nokta, boşluk, sonra hoş geldin.'], i: YER('@0:tablodaki')},
    's6-kapat': {c: ['Her şey tamam, yalnız pencere önünde açık kaldı. Işınlamadan bir satır yukarıda kapat.'], i: YER('@0:ışınlamadan')},
    's6-garson': {c: ['Düğmeler iyi, garson bir satırda takıldı. handler içindeki emirlerin yazılışına bak.'], i: YER('@0:handler')},
    's6-ipucu': {c: ['Düğme döngüsü başlığın altına. Yazı ad, numara id. Yukarıdan yeri sıfır nokta kırk iki, virgül, sıra çarpı yirmi dört.'], i: [['@0:başlığın', 'isaret', '12:ui.label']]},
    's6-ipucu2': {c: ['Garsonda aynı döngüyü kur. id son basılanla aynıysa kapat, götür, karşıla.'], i: [['@0:garsonda', 'fare', '17:function handler']]},
    's6-goster': {gosteri: true, kod: B6, ortam: O6S, duzen: 'esit', c: [
      ['Tabloyu gezip her yere bir düğme koyuyorum.', null, 0.2], ['Garson aynı tabloda basılanı arıyor. Bulunca kapat, götür, karşıla.', null, 0.2], ['İskeleye basıyorum. Vardım!', null, 0.3],
    ], i: [['@0', 'ekle', 13, IC(DIZ()).join('\n') + '\n'], ['@1:aynı', 'ekle', 31, IC(BUL(KAPA, GOTUR, SELAM)).join('\n')], CAL('@1!-10'), BS('@2:basıyorum+6', 'ui/iskele')]},
    // ---- 7. Yalnız açık yerler ----
    's7-dogru': {c: ['Köy ile iskele art arda, maden hiç görünmüyor.', ['Biri hileyle madeni istese bile garson bırakmaz. Dersin en zor parçası artık senin!', null, 0.3]], i: [KUT, CAL('@0'), OY_('@0:art'), KP('@1:garson')]},
    's7-bos': {c: ['acikMi herkese evet diyor. İlk iş, oyuncunun defterinde o satır var mı diye baktırmak.'], i: YER('@0:ilk')},
    's7-defter': {c: ['Satır oyuncunun üstünde değil, defterinde. Araya defteri isteyen getStates parçasını koy.'], i: [DEFT('@0:defterinde'), ...YER('@0:araya')]},
    's7-sunucu': {c: ['Bu, sunucunun ortak defteri. Her oyuncu kendi yerini açar. Defteri oyuncudan, yani p’den iste.'], i: YER('@0:defteri')},
    's7-anahtar': {c: ['Hiçbir yer açık çıkmadı, satırın adı tutmuyor. acik, alt çizgi, sonra yerin id’si.'], i: [DEFT('@0:satırın'), ...YER('@0:alt')]},
    's7-dondur': {c: ['Deftere baktı, ama cevabı geri vermedi. Satırın başına return koy.'], i: YER('@0:satırın')},
    's7-kim': {c: ['acikMi iki şey ister. Hangi oyuncu, hangi yer? Başa p ekle.'], i: YER('@0:başa')},
    's7-main': {c: ['acikMi doğru cevap veriyor! Şimdi menü de sorsun. Düğmeyi, yer açıksa koyan bir soru içine al.'], i: YER('@0:düğmeyi')},
    's7-bosluk': {c: ['Kapalı yerin düğmesi gitti, boşluğu kaldı. i onu da sayıyor. Yalnız düğme konunca artan bir sayaçla çarp.'], i: YER('@0:yalnız')},
    's7-sayac': {c: ['Sayaç var, ama her turda artıyor. Artıran satırı, düğmeyi koyan süslü parantezin içine al.'], i: YER('@0:artıran')},
    's7-sifir': {c: ['Düğmeler üst üste bindi, sayaç hiç artmıyor. Düğmenin altında onu bir artır.'], i: YER('@0:onu')},
    's7-hile': {c: ['Pencere tamam! Ama hileli istek madene götürdü. Garson da götürmeden acikMi diye sorsun.'], i: YER('@0:garson')},
    's7-cikis': {c: ['Garson hayır dedi, yine de götürdü. Yazıdan sonra return koy, orada bitsin.'], i: YER('@0:yazıdan')},
    's7-gec': {c: ['Garson götürdü, sonra sordu. Soruyu, ışınlayan satırın üstüne taşı.'], i: YER('@0:soruyu')},
    's7-ters': {c: ['Açık olan yere götürmüyor. Soru ters mi? Kapalıysa çıkmak için başına ünlem gelir.'], i: YER('@0:başına')},
    's7-sessiz': {c: ['Kapı kilitli, güzel! Oyuncu nedenini bilsin. Çıkmadan orayı henüz bulmadın yaz.'], i: YER('@0:çıkmadan')},
    's7-garson': {c: ['Garson bir satırda takıldı. handler içindeki emirlerin yazılışına bak.'], i: YER('@0:handler')},
    's7-genel': {c: ['Bir iş daha kaldı. Aşağıdaki listede ilk çarpıya bak, ne beklediğini orada yazıyor.'], i: [['@0:listede', 'fare', 'denetim']]},
    's7-ipucu': {c: ['Üç yer değişecek. Defterdeki satır, main içindeki döngü, handler içindeki döngü. acikMi ile başla.'], i: [['@0:acikmi', 'isaret', '9:return true;']]},
    's7-ipucu2': {c: ['Sayaç döngüden önce sıfırdan başlar, yalnız düğme konunca artar. Garsonda, kapalıysa yaz ve çık.'], i: [['@0:sayaç', 'fare', '19:for'], ['@0:garsonda', 'fare', '39:if']]},
    's7-goster': {gosteri: true, kod: B7, ortam: O7S, duzen: 'esit', c: [
      ['Defterde satır varsa, yer açık.', null, 0.2], ['Sayaç sıfırdan başlıyor. Açıksa düğmeyi koyuyor, sonra artıyor.', null, 0.2], ['Garson, basılan değilse geçiyor. Kapalıysa yazıp çıkıyor.', null, 0.2], ['Çalıştırıyorum. Köy ile iskele, arada boşluk yok!', null, 0.2],
    ], i: [['@0', 'degistir', 9, 'return true;', ACIK], ['@1', 'ekle', 15, '    var sira = 0;'], ['@1:açıksa', 'ekle', 21, '        if (acikMi(p, YER[i]))\n        {'], ['@1:düğmeyi', 'arasina', 24, 'ui.button', '    '], ['@1:düğmeyi+4', 'degistir', 24, 'i * 24', 'sira * 24'], ['@1:sonra', 'ekle', 24, '            sira++;\n        }'], ['@2:basılan', 'kod', C7], ['@2:basılan+4', 'isaret', '44:if (YER[i].id !==', '@2:kapalıysa'], ['@2:kapalıysa', 'isaret', '49:if (!acikMi', '@3'], CAL('@3'), OY_('@3:köy')]},
    's8-dogru': {c: ['Artık oyuncuların sohbete yazmadan seninle konuşabilir. Pusulayı eline alan yola çıkar!'], i: [['@0', 'kutla', 'gorev']]},
  },
  dene: {
    1: [
      ['s1-bos', B1], ['s1-acmadi', K(['', BAS1])], ['s1-baslik', K(['', AC])], ['s1-sira', K(['', AC, '', BAS1])], ['s1-kime', K(['', BAS1, '', 'c.openUI(ui);'])], ['s1-neyi', K(['', BAS1, '', 'p.openUI();'])], ['s1-pencere', K(['', BAS1.replace('ui.', 'p.'), '', AC])], ['s1-tirnak', K(['', BAS1.replace(/"/g, ''), '', AC])],
      ['s1-yazi', K(['', BAS1.replace('Işınlanma', 'Lokanta'), '', AC])], ['s1-zemin', C1.map((x) => x.replace('.background()', ''))], ['s1-ipucu', IPU], ['s1-ipucu2', IPU], ['s1-dogru', K(['', 'ui.label("Işınlanma").x(20).y(20).w(160).h(20);', AC])],
    ],
    2: [
      ['s2-bos', B2], ['s2-yazi', K2(BAS2.replace(';', ORTA + ';'))], ['s2-kutu', K2(BAS2.replace(';', YAZI_ORTA + ';'))], ['s2-piksel', K2(LB + '.xy(133, 62).wh(160, 20)' + YAZI_ORTA + ';')], ['s2-oran', K2(BAS2.replace(';', '.anchor(50, 50).labelAnchor(50, 50);'))], ['s2-virgul', K2(BAS2.replace(';', '.anchor(0,5, 0,5).labelAnchor(0,5, 0,5);'))],
      ['s2-bir', K2(BAS2.replace(';', '.anchor(1, 1)' + YAZI_ORTA + ';'))], ['s2-yasla', K2(BAS2.replace(';', ORTA + '.labelAnchor(1, 0.5);'))], ['s2-kime', K(['', BAS2, 'ui.anchor(0.5, 0.5);', '', AC])], ['s2-goz', K2(BAS2.replace('0.5, 0.3', '0.31, 0.3').replace(';', YAZI_ORTA + ';'))], ['s2-ipucu', IPU], ['s2-ipucu2', IPU], ['s2-dogru', K2(LB + '.rx(0.5).ry(0.3).w(200).h(12).anchor(0.5).labelAnchor(0.5);')],
    ],
    3: [
      ['s3-bos', B3], ['s3-dugme', K3([], ...GAR3)], ['s3-etiket', K3([KOY.replace('button', 'label')], ...GAR3)], ['s3-sira', K(['', BAS, '', AC, KOY], [P, ...GAR3])], ['s3-id', K3([KOY.replace('.id("koy")', '')], ...GAR3)], ['s3-idad', K3([KOY.replace('"koy"', '"Köy"')], ...GAR3)], ['s3-tirnak', K3([KOY.replace('"koy"', 'koy')], ...GAR3)], ['s3-boy', K3([KOY.replace('.wh(160, 20)', '')], ...GAR3)],
      ['s3-haber', K3([KOY], '')], ['s3-icinde', K3([KOY], CTX, '', 'p.send("Basılan: ctx.getLast()");')], ['s3-bosluk', K3([KOY], CTX, '', 'p.send("Basılan:" + ctx.getLast());')], ['s3-parantez', K3([KOY], CTX, '', 'p.send("Basılan: " + ctx.getLast);')], ['s3-kutu', K3([KOY], CTX, '', 'p.send("Basılan: " + ctx);')], ['s3-oyuncu', K3([KOY], 'p.send("Basılan: " + p.getLast());')], ['s3-main', K(['', BAS, KOY, '', AC, ...GAR3], [P])],
      ['s3-yazi', K3([KOY.replace('"Köy"', '"Pazar"')], ...GAR3)], ['s3-garson', K3([KOY], CTX, '', 'p.send("Basılan: " + ctx.getLastt());')], ['s3-elle', K3([KOY], 'p.send("Basılan: koy");')], ['s3-bicim', K3([KOY], CTX, '', 'p.send(ctx.getLast());')], ['s3-ctxyok', K3([KOY], YAZDIR)], ['s3-ipucu', IPU], ['s3-ipucu2', IPU], ['s3-dogru', K3([KOY], 'p.send("Basılan: " + p.getUIContext().getLast());')],
    ],
    4: [['s4-oyuncu', 0], ['s4-ikisi', 2], ['s4-ipucu', IPU], ['s4-dogru', 1]],
    5: [
      ['s5-bos', B5], ['s5-gec', K5(CTX, SON, '', ...BL(EGER, ...KOYE), ...BL('else', ...MADENE), '', ...KAPANDI)], ['s5-cikis', K5(CTX, '', ...BL('if (ctx.isClosed())', 'p.send("Kapandı");'), '', SON, '', ...BL(EGER, ...KOYE), ...BL('else', ...MADENE))], ['s5-parantez', K5(CTX, '', ...BL('if (ctx.isClosed)', 'return;'), '', SON, '', ...IKI)], ['s5-ters', K5(CTX, '', ...BL('if (!ctx.isClosed())', 'return;'), '', SON, '', ...IKI)],
      ['s5-ctxyok', K5(...KAPANDI, '', SON0, '', ...IKI)], ['s5-kime', K5(...BL('if (p.isClosed())', 'return;'), '', SON0, '', ...IKI)], ['s5-acik', K5(CTX, '', ...KAPANDI, '', SON, '', ...IKI.filter((x) => !x.includes(KAPA)))], ['s5-kilit', C5.map((x) => x.replace('.background()', '.background().notClosable()'))], ['s5-yer', C5.map((x) => x.replace('-9.5, 64, 4.5', '9.5, 64, 4.5'))],
      ['s5-tutmadi', K5(CTX, '', ...KAPANDI, '', SON, '', ...IKI.map((x) => x.replace('"maden"', '"Maden"')))], ['s5-sormuyor', K5(CTX, '', SON, '', ...IKI)], ['s5-garson', K5(CTX, '', ...KAPANDI, '', SON, '', ...IKI.map((x) => x.replace('closeUI', 'closeUi')))], ['s5-ipucu', IPU], ['s5-ipucu2', IPU], ['s5-dogru', K5(CTX, '', 'if (ctx.isClosed()) return;', '', 'if (ctx.getLast() === "koy") p.setPosition(8.5, 64, 6.5);', 'if (ctx.getLast() === "maden") p.setPosition(-9.5, 64, 4.5);', '', KAPA)],
    ],
    6: [
      ['s6-bos', B6], ['s6-elle', K6(['Köy koy 0.42', 'Maden maden 0.52', 'İskele iskele 0.62'].map((x) => B_(...x.split(' '))), BUL(KAPA, GOTUR, SELAM))], ['s6-ustuste', K6(DIZ(DUG().replace('.rx(0.5).ry(0.42, i * 24)', '.rxy(0.5, 0.42)')), BUL(KAPA, GOTUR, SELAM))], ['s6-ekran', K6(DIZ(DUG().replace('0.42, i', '0.42 + i')), BUL(KAPA, GOTUR, SELAM))],
      ['s6-tirnak', K6(DIZ(DUG().replace('YER[i].id', '"YER[i].id"')), BUL(KAPA, GOTUR, SELAM))], ['s6-idyok', K6(DIZ(DUG().replace('.id(YER[i].id)', '')), BUL(KAPA, GOTUR, SELAM))], ['s6-tasma', K6(BL(DON.replace('<', '<='), DUG()), BUL(KAPA, GOTUR, SELAM))], ['s6-satir', K6(DIZ(DUG().replaceAll('YER[i]', 'YER')), BUL(KAPA, GOTUR, SELAM))], ['s6-handler', K6(DIZ(), [])],
      ['s6-ad', K6(DIZ(), BL(DON, ...BL(AYNI.replace('.id', '.ad'), KAPA, GOTUR, SELAM)))], ['s6-tekesit', K6(DIZ(), BL(DON, ...BL(AYNI.replace('===', '='), KAPA, GOTUR, SELAM)))], ['s6-uc', K6(DIZ(), BUL(KAPA, 'p.setPosition(YER[i].x, YER[i].z);', SELAM))], ['s6-gotur', K6(DIZ(), BUL(KAPA, SELAM))], ['s6-selam', K6(DIZ(), BUL(KAPA, GOTUR))], ['s6-selamad', K6(DIZ(), BUL(KAPA, GOTUR, 'p.send("Hoş geldin");'))], ['s6-kapat', K6(DIZ(), BUL(GOTUR, SELAM))],
      ['s6-ilk', K6(DIZ(), [KAPA, 'p.setPosition(YER[0].x, 64, YER[0].z);', 'p.send(YER[0].ad + ": hoş geldin");'])], ['s6-sonra', ALT(YER_, MAIN('', BAS, '', AC, '', ...DIZ()), GARSON(...G6, ...BUL(KAPA, GOTUR, SELAM)))], ['s6-boy', K6(DIZ(DUG().replace('.wh(160, 20)', '')), BUL(KAPA, GOTUR, SELAM))], ['s6-garson', K6(DIZ(), BUL(KAPA.replace('UI', 'Ui'), GOTUR, SELAM))], ['s6-ipucu', IPU], ['s6-ipucu2', IPU],
      ['s6-dogru', K6(['YER.forEach(function (y, i)', '{', '    ui.button(y.ad).id(y.id).rx(0.5).ry(0.42, i * 24).wh(160, 20).anchor(0.5, 0.5);', '});'], ['YER.forEach(function (y)', '{', '    if (y.id !== ctx.getLast()) return;', '', '    p.closeUI();', '    p.setPosition(y.x, 64, y.z);', '    p.send(y.ad + ": hoş geldin");', '});'])],
    ],
    7: [
      ['s7-bos', B7], ['s7-main', K7(ACIK, ['', BAS, '', ...DIZ()], GAR7)], ['s7-anahtar', K7(ACIK.replace('acik_', 'acik'), ANA7(...DIZ7()), GAR7)], ['s7-dondur', K7(ACIK.replace('return ', ''), ANA7(...DIZ7()), GAR7)], ['s7-defter', K7(ACIK.replace('.getStates()', ''), ANA7(...DIZ7()), GAR7)], ['s7-sunucu', K7('return mappet.getStates().has("acik_" + yer.id);', ANA7(...DIZ7()), GAR7)],
      ['s7-bosluk', K7(ACIK, ['', BAS, '', ...BL(DON, ...BL('if (acikMi(p, YER[i]))', DUG()))], GAR7)], ['s7-sayac', K7(ACIK, ANA7(...BL(DON, ...BL('if (acikMi(p, YER[i]))', DUG('sira')), 'sira++;')), GAR7)], ['s7-sifir', K7(ACIK, ANA7(...BL(DON, ...BL('if (acikMi(p, YER[i]))', DUG('sira')))), GAR7)], ['s7-kim', K7(ACIK, ANA7(...DIZ7().map((x) => x.replace('p, ', ''))), GAR7)],
      ['s7-hile', K7(ACIK, ANA7(...DIZ7()), G70)], ['s7-cikis', K7(ACIK, ANA7(...DIZ7()), BUL(...BL(KAPALI, RET), KAPA, GOTUR))], ['s7-gec', K7(ACIK, ANA7(...DIZ7()), BUL(KAPA, GOTUR, ...RED))], ['s7-sessiz', K7(ACIK, ANA7(...DIZ7()), BUL(...BL(KAPALI, 'return;'), KAPA, GOTUR))], ['s7-ters', K7(ACIK, ANA7(...DIZ7()), BUL(...BL(KAPALI.replace('!', ''), RET, 'return;'), KAPA, GOTUR))],
      ['s7-garson', K7(ACIK, ANA7(...DIZ7()), GAR7.map((x) => x.replace('closeUI', 'closeUi')))],
      ['s7-ipucu', IPU], ['s7-ipucu2', IPU],
      ['s7-dogru', K7('return p.getStates().getNumber("acik_" + yer.id) > 0;', ['', BAS, '', 'YER.filter(function (y) { return acikMi(p, y); }).forEach(function (y, i)', '{', '    ui.button(y.ad).id(y.id).rx(0.5).ry(0.42, i * 24).wh(160, 20).anchor(0.5, 0.5);', '});'], BUL('if (!acikMi(p, YER[i])) return p.send("§cOrayı henüz bulmadın");', '', KAPA, GOTUR))],
    ],
  },
}));
