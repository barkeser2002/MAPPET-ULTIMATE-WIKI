// 105. ders: Athena tuvali. Kim çizer, sormadan açınca ne olur, kareli kâğıtta yer, 200 öğe sınırı, hangi iş hangi pencereye, yazılı menü.
// Athena konusunun benzetmesi burada kurulur, 106 ve 107 sürdürür: radyo. Sunucu spikerdir, tuvali tarif eder; oyuncunun bilgisayarı evdeki radyodur, duyduğunu kendi kareli kâğıdına çizer.
// Athena UI = radyo, createAthenaUI = tarif, openAthenaUI = yayın, hasAthenaUI = "radyon var mı?", yazılı menü = radyosu olmayan evin kapısına bırakılan kâğıt.
// Üç ekran: Mappet paneli form, Athena tuvali afiş, HUD kol saati. Gösterilerin örnekleri: hava durumu, creeper yüzü, yemek listesi. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/hasAthenaUI/g, 'hez atena yu ay'], [/openAthenaUI/g, 'opın atena yu ay'], [/createAthenaUI/g, 'kriyeyt atena yu ay'], [/Athena/g, 'Atena'], [/\bUI\b/g, 'yu ay'], [/HUD/g, 'hud'], [/(?<!\p{L})id(?!\p{L})/gu, 'aydi'], [/(?<!\p{L})p['’]/gu, 'pe'], [/(?<!\p{L})p(?!\p{L})/gu, 'pe'], [/(?<!\p{L})x(?!\p{L})/gu, 'iks'],
  [/\blabel\b/g, 'leybıl'], [/\bbutton\b/g, 'batın'], [/\balign\b/g, 'ılayn'], [/\bcenter\b/g, 'sentır'], [/\bamber\b/g, 'embır'], [/\brect\b/g, 'rekt'], [/\bcolor\b/g, 'kalır'], [/\bcancel\b/g, 'kensıl'], [/\breturn\b/g, 'ritörn'], [/\banchor\b/g, 'enkır'], [/\brx\b/g, 're iks'], [/\bCreeper\b/g, 'Kriper'], [/\bbaslik\b/g, 'başlık'], [/\bkoy\b/g, 'köy'], [/\byazili\b/g, 'yazılı'], [/\bif\b/g, 'if'], [/\btrue\b/g, 'tru'], [/\bfalse\b/g, 'fols'], [/script/g, 'skript'], [/Script/g, 'Skript']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f)), YAPI = (l) => IC(l).join('\n');
/** Kodda bir metnin yeri: "satır:metin". k: kaçıncı geçişi */
const NO = (l, m, k = 1) => { let i = -1; while (k--) { i = l.findIndex((x, n) => n > i && x.includes(m)); if (i < 0) throw new Error('kodda yok: ' + m); } return i + 1; }, S = (l, m, k) => `${NO(l, m, k)}:${m}`;
const P = 'var p = c.getSubject();', AC = 'p.openAthenaUI(ui);', SOR = 'if (!p.hasAthenaUI())', KAPAT = 'c.getSubject().closeAthenaUI();', YOK = (yazi = 'Bu menü Athena UI ister.') => BL(SOR, `p.send("§c${yazi}");`, 'return;');
// 1: önce sor
const TUV1 = ['var ui = mappet.createAthenaUI().title("Merhaba").size(220, 80);', '', 'ui.text("Bu ekranı senin istemcin çizdi.", 110, 30).align("center");', AC];
const K1 = (...once) => F('main(c)', P, '', ...(once.length ? [...once, ''] : []), ...TUV1), B1 = K1(), C1 = K1(...YOK());
// 3: iki yol
const UI3 = 'var ui = mappet.createAthenaUI(c, "tuvalden").id("yolculuk").title("Yolculuk").size(240, 120);', NOT3 = '// Başlık ve iki düğme';
const ON3 = ALT(['var YERLER = {', '    koy: { x: 8.5, z: 6.5 },', '    maden: { x: -9.5, z: 4.5 }', '};'], F('git(p, id)', ...BL('if (YERLER.hasOwnProperty(id))', 'p.setPosition(YERLER[id].x, 64, YERLER[id].z);')),
  ['// 1. yol: Mappet paneli', ...F('panel(c)', 'var ui = mappet.createUI(c, "panelden").background();', '', 'ui.label("Nereye?").rxy(0.5, 0.35).wh(160, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);', 'ui.button("Köy").id("koy").rxy(0.5, 0.48).wh(140, 20).anchor(0.5, 0.5);', 'ui.button("Maden").id("maden").rxy(0.5, 0.6).wh(140, 20).anchor(0.5, 0.5);', '', 'c.getSubject().openUI(ui);')],
  F('panelden(c)', P, '', 'git(p, String(p.getUIContext().getLast()));', 'p.closeUI();'));
const TUVALDEN = F('tuvalden(c)', P, '', 'git(p, String(c.getValue("id")));', 'p.closeAthenaUI();');
const K3 = (ic, son = []) => ALT(ON3, ['// 2. yol: Athena tuvali', ...F('main(c)', P, '', ...YOK(), '', UI3, '', ...ic, '', AC, ...son)], TUVALDEN);
const LB3 = 'ui.label("baslik", "Nereye?", 120, 14).align("center").scale(1.5).color("amber");', CIZGI = 'ui.rect(50, 34, 140, 1).color("dim");', KOY3 = 'ui.button("koy", "Köy", 50, 46, 140, 20).primary();', MADEN3 = 'ui.button("maden", "Maden", 50, 74, 140, 20);';
const B3 = K3([NOT3]), C3 = K3([LB3, CIZGI, KOY3, MADEN3]);
// 4: harita
const HARITA = ['....................', '..^^^........~~~....', '.^^^^^......~~~~~...', '..^^^^......~~~~....', '...^^........~~.....', '.............~~.....', '....###......~~.....', '....###.....~~......', '............~~......', '...........~~..###..', '...........~~..###..', '..........~~........', '..........~~....^^..', '.........~~....^^^^.', '.........~~....^^^..'];
const DIZI = (ad, l) => [`var ${ad} = [`, ...l.map((x, i) => `    "${x}"${i < l.length - 1 ? ',' : ''}`), '];'], KARE = 'ui.rect(10 + sutun * KARE, 6 + satir * KARE, KARE, KARE).color(RENK[harf]);', KUTU4 = 'ui.rect(10, 6, 200, 150).color("green");', DUG4 = 'ui.button("kapat", "Kapat", 70, 164, 80, 18).primary();';
const DON4 = (...ic) => BL('for (var satir = 0; satir < HARITA.length; satir++)', ...BL('for (var sutun = 0; sutun < HARITA[satir].length; sutun++)', 'var harf = HARITA[satir].charAt(sutun);', '', ...ic)), CIZ4 = BL('if (harf !== ".")', KARE);
const K4 = (once, ic, sonra = [DUG4]) => ALT([...DIZI('HARITA', HARITA), 'var RENK = { ".": "green", "~": "accent", "^": "dim", "#": "amber" };', 'var KARE = 10;'], F('main(c)', P, '', ...YOK('Bu harita Athena UI ister.'), '', 'var ui = mappet.createAthenaUI(c, "handler").id("harita").title("Köyün haritası").size(220, 190);', '', ...(once.length ? [...once, ''] : []), ...DON4(...ic), '', ...sonra, AC), F('handler(c)', KAPAT));
const B4 = K4([], [KARE]), C4 = K4([KUTU4], CIZ4);
// 6: yazılı menü
const ESKI6 = 'p.send("§cBu menü Athena UI ister.");', NOT6 = '// Menüsü açık olan oyuncunun yazdığı numara', DAMGA = 'mappet.set("yol." + p.getName(), Date.now());', SIL6 = 'mappet.set("yol." + p.getName(), 0);', SATIR6 = 'p.send("§e" + (i + 1) + ". §f" + yer.ad);', IPTAL = 'c.cancel();', HATA6 = 'p.send("§c1 ile " + YERLER.length + " arası bir sayı yaz.");', OKU6 = 'var acildi = Number(mappet.get("yol." + p.getName()) || 0);', SART6 = 'if (Date.now() - acildi > SURE || !/^[0-9]+$/.test(mesaj))';
const LIS6 = (s = SATIR6) => ['p.send("§e§lNereye gidelim?");', '', 'YERLER.forEach(function (yer, i)', '{', '    ' + s, '});'], YAZ6 = [...LIS6(), '', 'p.send("§7Numarasını sohbete yaz.");', DAMGA], KAR6 = (g = 'Number(mesaj) - 1') => [...BL(`if (git(p, ${g}))`, SIL6), ...BL('else', HATA6)], NUM6 = [OKU6, '', ...BL(SART6, 'return;'), '', IPTAL, '', ...KAR6()];
const K6 = (yaz, num) => ALT(['var YERLER = [', '    { ad: "Köy", x: 8.5, z: 6.5 },', '    { ad: "Maden", x: -9.5, z: 4.5 },', '    { ad: "Tepe", x: 0.5, z: 9.5 }', '];', 'var SURE = 20 * 1000;'],
  F('git(p, no)', 'var yer = YERLER[no];', '', ...BL('if (!yer)', 'return false;'), '', 'p.setPosition(yer.x, 64, yer.z);', 'p.sendActionBar("§a" + yer.ad);', '', 'return true;'),
  F('main(c)', P, 'var mesaj = String(c.getValue("message") || "").trim();', '', ...BL('if (mesaj !== "!yol")', 'numara(c, p, mesaj);', 'return;'), '', IPTAL, '', ...BL('if (p.hasAthenaUI())', 'tuval(c, p);'), ...BL('else', 'yazili(p);')),
  F('yazili(p)', ...yaz), F('numara(c, p, mesaj)', ...num),
  F('tuval(c, p)', 'var ui = mappet.createAthenaUI(c, "handler").id("yol").title("Yolculuk").size(220, 40 + YERLER.length * 26);', '', 'ui.text("Nereye gidelim?", 110, 8).align("center").color("amber");', '', 'YERLER.forEach(function (yer, i)', '{', '    ui.button("yer_" + i, yer.ad, 40, 26 + i * 26, 140, 20);', '});', '', AC),
  F('handler(c)', P, '', ...BL('if (String(c.getValue("kind")) === "button")', 'git(p, Number(String(c.getValue("id")).slice(4)));', 'p.closeAthenaUI();')));
const B6 = K6([ESKI6], [NOT6]), C6 = K6(YAZ6, NUM6);
export const KONTROL = {1: [B1, C1], 3: [B3, C3], 4: [B4, C4], 6: [B6, C6]};
// ---- Gösterilerin örnekleri ----
const D1 = F('main(c)', P, '', 'var ui = mappet.createAthenaUI().title("Hava durumu").size(200, 70);', '', 'ui.text("Bugün güneş var.", 100, 26).align("center");', AC);
const D3 = ALT(F('main(c)', P, 'var ui = mappet.createAthenaUI(c, "handler").title("Hava durumu").size(200, 90);', '', AC), F('handler(c)', 'c.getWorld().setRaining(String(c.getValue("id")) === "yagmur");', KAPAT));
const YUZ8 = ['........', '........', '.##..##.', '.##..##.', '...##...', '..####..', '..####..', '..#..#..'], YUZ = YUZ8.flatMap((r) => { const s = [...r].map((h) => h + h).join(''); return [s, s]; });
const D4 = ALT(DIZI('YUZ', YUZ), F('main(c)', P, 'var ui = mappet.createAthenaUI(c, "handler").title("Kim bu?").size(180, 192);', '', ...BL('for (var y = 0; y < 16; y++)', ...BL('for (var x = 0; x < 16; x++)', 'var harf = YUZ[y].charAt(x);', '', 'ui.rect(10 + x * 10, 6 + y * 10, 10, 10).color(harf === "#" ? "black" : "green");')), '', 'ui.button("tis", "Tısss!", 50, 170, 80, 16);', AC), F('handler(c)', KAPAT, 'c.getWorld().spawnEntity("minecraft:creeper", 0.5, 64, 4.5);'));
const DOKUN = ALT(F('main(c)', P, 'var ui = mappet.createAthenaUI(c, "handler").size(200, 90);', '', 'ui.rect(20, 10, 160, 4).color("amber");', 'ui.text("Sandığı aç", 100, 20).align("center");', 'ui.button("ac", "Aç", 60, 44, 80, 20);', 'ui.rect(0, 0, 200, 90).color("green");', '', AC), F('handler(c)', KAPAT));
const D6 = ALT(['var YEMEK = [', '    { ad: "Elma", esya: "apple" },', '    { ad: "Ekmek", esya: "bread" },', '    { ad: "Kek", esya: "cake" }', '];'], F('main(c)', P, 'var mesaj = String(c.getValue("message"));', '', 'if (mesaj === "!yemek") liste(p);', 'else siparis(c, p, mesaj);'), F('liste(p)', 'for (var i = 0; i < YEMEK.length; i++) p.send("§e" + (i + 1) + ". §f" + YEMEK[i].ad);'),
  F('siparis(c, p, mesaj)', 'var yemek = YEMEK[Number(mesaj) - 1];', '', ...BL('if (yemek)', 'p.giveItem(mappet.createItem("minecraft:" + yemek.esya));')));
export const DEMO = {D1, D3, D4, DOKUN, D6};
/** Bir fonksiyonun içinde geçiyor (durum aramaları) */
const ICI = (f, x) => `function ${f}\\([^)]*\\)\\s*\\{(?:(?!\\n\\})[\\s\\S])*?(?:${x})`, T3 = (x) => `yol: Athena tuvali[\\s\\S]*(?:${x})`;
const DEG = (l, ...cift) => l.map((x) => cift.reduce((y, [a, b]) => y.replace(a, () => b), x));
// ---- Dünyalar: adımların ortam satırlarıyla aynı, gösteride arkaya ev ve ocak ağzı eklenir ----
const D_ = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const YERLER = [...D_('planks', 8, 63, 6, 9, 63, 7), ...D_('stone', -10, 63, 4, -9, 63, 5), ['coal_ore', -10, 63, 5]];
const EVLER = [...D_('planks', 5, 64, 12, 12, 66, 12), ...D_('log', 5, 64, 12, 5, 66, 12), ...D_('log', 12, 64, 12, 12, 66, 12), ['glass', 6, 65, 12], ['glass', 11, 65, 12], ...D_('air', 8, 64, 12, 9, 65, 12), ...D_('brick_block', 4, 67, 11, 13, 67, 13), ...D_('brick_block', 5, 68, 12, 12, 68, 12), ['glowstone', 7, 66, 11], ['glowstone', 10, 66, 11], ['hay_block', 13, 64, 10], ['hay_block', 13, 64, 11], ['red_flower', 5, 64, 10], ['yellow_flower', 6, 64, 10], ['red_flower', 11, 64, 10]];
const OCAK = [...D_('stone', -14, 64, 9, -5, 68, 11), ...D_('coal_block', -10, 64, 10, -9, 65, 11), ...D_('air', -10, 64, 9, -9, 65, 9), ...D_('log', -11, 64, 8, -11, 65, 8), ...D_('log', -8, 64, 8, -8, 65, 8), ...D_('planks', -11, 66, 8, -8, 66, 8), ['coal_ore', -13, 65, 9], ['coal_ore', -12, 67, 9], ['iron_ore', -6, 65, 9], ['iron_ore', -7, 67, 9], ['gold_ore', -13, 67, 9], ['torch', -12, 64, 8], ['torch', -7, 64, 8], ['chest', -13, 64, 7]];
const MANZARA = [...YERLER, ...EVLER, ...OCAK], O1 = {kontrol: ['athena']}, O3 = {athena: true, kontrol: [['fonk', 'panel', 'Mappet paneli'], ['fonk', 'main', 'Athena tuvali'], 'athena'], bloklar: MANZARA}, O4 = {athena: true}, O6 = {kontrol: ['athena'], tetik: 'sohbet', mesaj: '!yol', bloklar: MANZARA};
// ---- Tahta ----
const ZA = (an, k) => { if (typeof an === 'number') return an + k; const [, z, e] = an.match(/^(.*?)([+-]\d+)?$/), t = +(e ?? 0) + k; return t ? `${z}${t > 0 ? '+' : ''}${t}` : z; };
const B = (y, yazi, r, an, son, punto = 130) => ({t: 'buyuk', x: 0, w: 1920, y, yazi, punto, r, an, ...(son ? {son} : {})}), ALTA = (y, l, punto) => l.map(([yazi, r, an, kes], i) => B(y, yazi, r, an, kes ?? l[i + 1]?.[2], punto)), KART = (x, y, w, yazi, r, an, son, punto = 76) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi].flat(), ...(son ? {son} : {})});
const KAGIT = (x, y, w, baslik, isler, an, okuma, o) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(okuma ? {okuma} : {}), ...o}), KUTU = (x, y, boy, ad, r, an, deger, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...o}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o}), TOP = (an, x, y, z, n = 14, d = 0.4, ad = 'happyVillager') => [an, ad, x, y, z, n, d, 0], KISI = (tur, x, z, ad, o) => ({tur, x, z, yon: 180, ...(ad ? {ad} : {}), ...o});
const BOS = [...D_('air', -14, 64, -4, 14, 74, 24), ...D_('grass', -12, 63, -4, 13, 63, 16)], NOTA = (l) => l.map(([an, x, y, z]) => TOP(an, x, y, z, 7, 0.35, 'note'));
/** İstasyon: küçük tuğla oda, üstünde anten */
const ISTASYON = [...D_('brick_block', 4, 64, 10, 8, 66, 10), ...D_('planks', 4, 63, 6, 8, 63, 9), ['noteblock', 5, 64, 8], ...D_('iron_bars', 6, 67, 10, 6, 69, 10), ['redstone_lamp', 6, 70, 10]], ANTEN = (acik) => [[acik ? 'lit_redstone_lamp' : 'redstone_lamp', 6, 70, 10]];
/** Evdeki kâğıt: 5 x 4 beyaz duvar */
const PANO = (x) => D_('wool', x, 64, 10, x + 4, 67, 10, 0), CIZILEN = (x) => [...D_('wool', x + 1, 67, 10, x + 3, 67, 10, 4), ...D_('wool', x + 1, 65, 10, x + 3, 65, 10, 11)];
/** Küçük ev: x..x+5, kapısı ortada */
const EVCIK = (x) => [...D_('planks', x, 64, 9, x + 5, 66, 9), ...D_('log', x, 64, 9, x, 66, 9), ...D_('log', x + 5, 64, 9, x + 5, 66, 9), ...D_('brick_block', x - 1, 67, 8, x + 6, 67, 10), ['glass', x + 1, 65, 9], ['glass', x + 4, 65, 9], ...D_('air', x + 2, 64, 9, x + 3, 65, 9), ['glowstone', x + 2, 66, 8]];
const EV6 = [...EVCIK(-3), ['red_flower', 4, 64, 8], ['yellow_flower', -4, 64, 7], ['hay_block', 4, 64, 9], ...D_('grass_path', 0, 63, -2, 1, 63, 8)];
/** Kareli kâğıt: 12 x 6, sütun 0 solda, satır 0 üstte */
const KARE_ = (s, r, renk) => ['wool', 6 - s, 69 - r, 9, renk], ALAN = (s1, r1, s2, r2, f) => { const l = []; for (let s = s1; s <= s2; s++) for (let r = r1; r <= r2; r++) l.push(KARE_(s, r, typeof f === 'function' ? f(s, r) : f)); return l; }, BEYAZ = (s, r) => ((s + r) % 2 ? 8 : 0), KKAGIT = ALAN(0, 0, 11, 5, BEYAZ);
/** Köyün haritası karo karo: satır 0 üstte */
const KARO = {'.': 5, '~': 11, '^': 8, '#': 4}, SIRA = (r, f) => [...HARITA[r]].flatMap((h, s) => (f(h) ? [['wool', 10 - s, 78 - r, 11, KARO[h]]] : [])), YALNIZ = (h) => HARITA.flatMap((_, r) => SIRA(r, (x) => x === h)), TUGLA = [...D_('stonebrick', -9, 64, 11, 10, 78, 11)], DUVAR = [...D_('air', -14, 64, -4, 14, 82, 14), ...D_('grass', -13, 63, -4, 14, 63, 14), ...TUGLA], YESIL = D_('wool', -9, 64, 11, 10, 78, 11, 5);
/** Creeper afişi: 8 x 8 */
const AFIS = YUZ8.flatMap((s, r) => [...s].map((h, i) => ['wool', 4 - i, 72 - r, 10, h === '#' ? 15 : 5]));
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], FR = (z, yer) => [z, 'fare', yer], OY_ = (z) => FR(z, 'oyun'), SOH = (z) => FR(z, 'sohbet'), GOR = (z) => FR(z, 'gorev'), BS = (z, yol) => [z, 'panelbas', yol], AT = (z, id) => BS(z, 'ath/' + id), AF = (z, id) => FR(z, 'panel:ath/' + id), CAL = (z) => [z, 'tikla', 'calistir'], DE = (z, m) => [z, 'sohbetyaz', m],
  /** Tuvale basınca sayfa 5 saniye cevap bekler, işçi ise yollamaz: "Sunucu dondu" çıkar. Boş bir olay o bekçiyi kapatır (dünyada NPC yok, hiçbir şey çalışmaz) */
  SUS = (z) => [z, 'olay', {tur: 'npc'}], IPU = [['ipucu']];

export default ders(oku({
  slug: 'athena-kavramlar', no: 105, seviye: 'zor', baslik: 'Athena tuvali nedir',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 6, kod: C6, ortam: {...O6, athena: true}, duzen: 'oyun', on: 1.2, art: 1, c: [
      'Bu pencereyi Mappet çizmedi, oyuncunun kendi bilgisayarı çizdi. Adı tuval. Madene basıyorum.',
      ['Madendeyim! Peki bilgisayarında bu mod olmayan oyuncu? Onu da kapıda bırakmıyorum.', null, 0.4],
      ['Ona yazılı bir liste geliyor. Bir yazıyor, köyde!', null, 0.2],
    ], i: [CAL(2), OY_('@0:kendi'), AT('@0:basıyorum+10', 'yer_1'), SUS('@0:basıyorum+18'), ['@1', 'kutla', 'oyun'], BS('@1:olmayan', 'athena'), CAL('@1:kapıda'), SOH('@2:liste'), DE('@2:bir#2', '1'), ['@2:köyde', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 4, kod: C4, ortam: O4, duzen: 'oyun', on: 1.2, art: 1.2, c: [
      'Bu da köyün haritası. Dağ, nehir, evler. Üç yüz karelik bir resim.',
      ['Ama yalnız yetmiş parçayla çizildi. Nedenini ve nasılını bugün öğreneceksin.', null, 0.2],
    ], i: [CAL(2), OY_('@0:dağ'), AT('@1:nasılını', 'kapat'), SUS('@1:nasılını+8')]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Şimdiye kadar bütün pencereleri Mappet çizdi. Bugün kalemi oyuncunun bilgisayarına veriyorsun.',
      'Sen uzaktan tarif edeceksin, o çizecek. Kareli kâğıtta yer bulacak, az parçayla çok şey anlatacak, çizemeyeni de unutmayacaksın.',
    ], perde: {gorsel: GIRIS(105, 'Zor', 'Athena tuvali nedir', [['Tuvali kim çizer?', '@1:tarif'], ['Kareli kâğıtta yer bulmak', '@1:kareli'], ['Az parçayla büyük resim', '@1:az'], ['Tuvali olmayana yazılı menü', '@1:çizemeyeni']])}},
    // ---- 1: radyo ----
    {ad: 'radyo', kisim: 'anlat', bolum: 'Radyodan resim', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Bir radyo istasyonu düşün. Sunucu spikerdir, mikrofonda bir resmi tarif eder. Üste sarı bir çizgi, alta mavi bir düğme.',
      'Ece’nin evinde radyo var. Duyuyor, duyduğunu kendi kâğıdına çiziyor. Bu radyonun adı Athena UI. Oyuncunun bilgisayarına kurulan ayrı bir mod.',
      'Can’ın evinde ise radyo yok. Kâğıdı boş kalır. Yayın bozulmaz, kimse de dönüp sana haber vermez.',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 700, 'Radyo', {bak: [[0, 0.8, -0.6, 0, 1, 2.6]], ek: [[0, [...BOS, ...ISTASYON, ...PANO(-2), ...PANO(-9), ['jukebox', 3, 64, 8]]], ['@0:mikrofonda', ANTEN(1)], ['@0:mavi+14', ANTEN(0)], ['@1:duyuyor', ANTEN(1)], ['@1:çiziyor', CIZILEN(-2)], ['@2', ANTEN(0)], ['@2:yayın', ANTEN(1)]],
        canlilar: [KISI('villager', 6.8, 7.4, 'Sunucu', {salla: ['@0:mikrofonda', '@0:üste', '@0:alta', '@2:yayın']}), KISI('player', 0.6, 7.2, 'Ece', {salla: ['@1:duyuyor', '@1:çiziyor', '@1:kendi']}), KISI('player', -6.4, 7.2, 'Can', {yon: 180, salla: ['@2:kâğıdı', '@2:haber'], unlem: '@2:boş'})],
        parcacik: [...NOTA([['@0:mikrofonda', 6.5, 68, 9.5], ['@0:üste', 5, 68, 9], ['@0:alta', 3.6, 67.4, 8.6], ['@1:duyuyor', 3.5, 65.6, 8], ['@1:çiziyor', 3.5, 65.6, 8], ['@2:yayın', 5, 68, 9], ['@2:bozulmaz', 3.5, 65.6, 8]]), TOP('@1:çiziyor', 0.5, 66, 9.4, 18, 0.9), TOP('@2:boş', -6.5, 66, 9.4, 14, 0.9, 'cloud')]}),
      ...ALTA(830, [['Sunucu yalnız tarif eder', 'mavi', 8], ['Radyosu olan çizer', 'yesil', '@1'], ['Radyo = Athena UI', 'sari', '@1:radyonun'], ['Radyosu olmayan görmez', 'pembe', '@2'], ['Hata yok, haber de yok', 'pembe', '@2:yayın']]),
    ]}},
    {ad: 'sessiz', bolum: 'Radyon var mı?', gosteri: true, adim: 1, kod: D1, ortam: {...O1, sira: 1}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Hava durumunu tarif ediyorum. Bir kâğıt aç, ortasına şu yazıyı koy. Son satır yayına veriyor.',
      ['Çalıştırıyorum. Hiçbir şey yok. Kırmızı hata da yok!', null, 0.2],
      ['Çünkü bu oyuncuda Athena yok. Oyunun altındaki düğmeyle kuruyorum.', null, 0.2],
      ['Aynı kod, bir daha. İşte hava durumu! Kod değişmedi, oyuncu değişti.', null, 0.3],
      ['hasAthenaUI oyuncuya sorar, radyon var mı? Baştaki ünlem, yoksa demek. Yoksa söylesin ve çıksın.', null, 0.2],
      ['Şimdi modu kaldırıyorum. Bu kez neden göremediğini okuyor!', null, 0.3],
    ], i: [FR('@0:kâğıt', S(D1, 'mappet.createAthenaUI')), FR('@0:ortasına', S(D1, 'ui.text')), FR('@0:son', S(D1, 'p.openAthenaUI')), CAL('@1'), OY_('@1:hiçbir'), FR('@2', 'panel:athena'), ['@2', 'isaret', 'panel:athena', '@2:kuruyorum'], BS('@2:kuruyorum', 'athena'), CAL('@3:bir'), ['@3:hava', 'kutla', 'oyun'], ['@4', 'ekle', 4, '    if (!p.hasAthenaUI()) return p.send("§cRadyon yok, duyamazsın.");\n'], FR('@4:ünlem', '5:!p.has'), FR('@4:söylesin', '5:p.send'), BS('@5:kaldırıyorum', 'athena'), CAL('@5:bu'), SOH('@5:neden')]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Tuvali kurmadan önce sor. Athena yoksa sohbete görevdeki cümleyi yaz, sonra çık. Alttaki düğmeyle iki oyuncuyu da dene.',
    ], i: [['@0:kurmadan', 'isaret', S(B1, 'var ui'), '@0:athena'], GOR('@0:görevdeki'), FR('@0:alttaki', 'panel:athena')]},
    // ---- 2: hat ----
    {ad: 'hat', bolum: 'Özel hat', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Sunucu, radyon olduğunu nereden biliyor? Oyuna girince Athena özel bir hattan seslenir. Buradayım!',
      'Mappet bu hattı yalnız adanmış sunucuda çeker. Yani kendi başına çalışan sunucu programında.',
      'Kendi bilgisayarında tek başına oynarken ise hat hiç çekilmez.',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 700, 'Hat', {bak: [[0, 0.8, -0.6, 0, 3, 2.4]], ek: [[0, [...BOS, ...D_('iron_block', 5, 64, 9, 7, 67, 9), ['redstone_lamp', 5, 66, 8], ['redstone_lamp', 7, 66, 8], ...EVCIK(-7), ...D_('carpet', -3, 64, 7, 4, 64, 7, 14)]], ['@0:buradayım', [['lit_redstone_lamp', 5, 66, 8], ['lit_redstone_lamp', 7, 66, 8]]], ['@2', [...D_('air', 5, 64, 8, 7, 67, 9), ...D_('air', -3, 64, 7, 4, 64, 7)]]],
        canlilar: [KISI('player', -4.4, 6.4, 'Sen', {yon: 210, salla: ['@0:seslenir', '@0:buradayım', '@2:oynarken'], unlem: '@2:hiç'}), KISI('villager', 6.4, 6.4, 'Sunucu', {bit: '@2', salla: ['@0:nereden', '@0:buradayım', '@1:adanmış']})],
        parcacik: [...NOTA([['@0:seslenir', -3, 65, 7], ['@0:seslenir+8', -0.5, 65, 7], ['@0:seslenir+16', 2, 65, 7], ['@0:buradayım', 4.5, 65.4, 7]]), TOP('@0:buradayım+6', 6, 67, 7.6, 18, 0.9), TOP('@1:adanmış', 6, 66, 7.6, 14, 0.9), TOP('@2', 6, 65.5, 8.5, 34, 1.1, 'cloud'), TOP('@2', 0.5, 64.6, 7, 26, 2, 'cloud')]}),
      ...ALTA(830, [['Radyon var mı?', 'mavi', 8], ['Buradayım!', 'yesil', '@0:buradayım'], ['Hat, adanmış sunucuda var', 'sari', '@1'], ['Tek başına oynarken yok', 'pembe', '@2']]),
    ]}},
    {ad: 'sira2', soru: 2, duzen: 'soru', c: ['Bir soru. Athena bilgisayarında kurulu, tek oyunculu dünyandasın. hasAthenaUI diye sordun. Sence ne cevap gelir?'], i: [FR('@0:tek', 'metin')]},
    // ---- 3: kareli kâğıt ----
    {ad: 'iki', bolum: 'Kareli kâğıt', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'oyun', on: 0.6, art: 0.7, c: [
      'Bu, bildiğin yolculuk menüsü. Mappet paneli çizdi, düğmelerin ikisi de çalışıyor.',
      ['Bu da aynı menünün Athena tuvali. Bomboş! İçini sen çizeceksin.', null, 0.3],
    ], i: [BS('@0', 'fonk/panel'), FR('@0:düğmelerin', 'panel:ui/koy'), BS('@1-12', 'ui-kapat'), BS('@1:athena', 'fonk/main'), OY_('@1:bomboş')]},
    {ad: 'kareli', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Tuval kareli bir kâğıttır. Sol üst köşesi sıfır, sıfır. Sağa ve aşağı kare sayarsın, amiral battı gibi.',
      'Bu kâğıdın eni on iki kare, düğmenin eni altı. Ortaya koyacağım. On ikinin yarısı altı, altıncı kareden başlatıyorum.',
      'Olmadı, sağa yaslandı! Çünkü verdiğin yer düğmenin ortası değil, sol kenarıdır.',
      'Boşta kalan altı kareyi ikiye böl. Üç kare sola, üç kare sağa. Üçten başlayınca tam ortada!',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 640, 'Kareli kâğıt', {bak: [[0, 1, 2.9, 0, 0, 3]], ek: [[0, [...BOS, ...KKAGIT]], ['@0:köşesi', [KARE_(0, 0, 14)]], ...[1, 2, 3, 4].map((s) => ['@0:sağa+' + s * 5, [KARE_(s - 1, 0, BEYAZ(s - 1, 0)), KARE_(s, 0, 4)]]), ...[1, 2, 3].map((r) => ['@0:aşağı+' + r * 6, [KARE_(4, r - 1, BEYAZ(4, r - 1)), KARE_(4, r, 4)]]), ['@0:amiral', [KARE_(4, 3, 14)]], ['@1', KKAGIT], ['@1:altıncı', ALAN(6, 2, 11, 3, 11)], ['@2:sol', ALAN(6, 2, 6, 3, 14)], ['@3', [...ALAN(6, 2, 11, 3, 11), ...ALAN(0, 2, 5, 3, 4)]], ['@3:üç', [...ALAN(0, 2, 11, 3, BEYAZ), ...ALAN(0, 2, 2, 3, 4), ...ALAN(9, 2, 11, 3, 4)]], ['@3:üçten', [...ALAN(0, 2, 11, 3, BEYAZ), ...ALAN(3, 2, 8, 3, 11)]]],
        parcacik: [TOP('@0:amiral', 2.5, 66.5, 8.6, 20, 0.5, 'lava'), TOP('@1:altıncı', -2, 67, 8.6, 16, 1, 'cloud'), TOP('@2', -2, 67, 8.6, 10, 1, 'angryVillager'), TOP('@3:üçten', 1, 67, 8.6, 22, 1.4)]}),
      ...ALTA(760, [['Sol üst köşe: 0, 0', 'mavi', 8], ['Sağa 4, aşağı 3', 'sari', '@0:sağa'], ['Kâğıt 12, düğme 6', 'mavi', '@1', '@1:yarısı'], ['Yer, sol kenarıdır', 'pembe', '@2', '@3']]), KART(410, 780, 1100, 'x = 12 / 2 = 6', 'pembe', '@1:yarısı', '@2', 100), KART(410, 780, 1100, 'x = (12 - 6) / 2 = 3', 'yesil', '@3', undefined, 78),
    ]}},
    {ad: 'hava', bolum: 'Tuvale çiz', gosteri: true, adim: 3, kod: D3, ortam: {athena: true, sira: 1}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Hava durumu menüme bir başlık koyuyorum. label sırayla dört şey ister. Kimlik, yazı, sağa kaç kare, aşağı kaç kare.',
      ['Yüz, kâğıdın tam yarısı. Ama yazı yüzden başladı, sağa kaydı.', null, 0.2],
      ['align, yazının ortasını o kareye getirir. Rengi de adıyla söylüyorum, tonunu oyuncunun teması seçer.', null, 0.2],
      ['Şimdi düğme. Sonuna eni ve boyu da gelir. İki yüzden yüz yirmiyi çıkar, ikiye böl. Kırktan başlasın.', null, 0.2],
      ['Başlık da düğme de tam ortada! Basıyorum. Yağmur başladı!', null, 0.4],
    ], i: [['@0:başlık', 'ekle', 5, '    ui.label("hava", "Hava nasıl olsun?", 100, 12);'], FR('@0:kimlik', '6:"hava"'), FR('@0:yazı', '6:"Hava nas'), FR('@0:sağa', '6:100, 12'), CAL('@1-10'), OY_('@1:yazı'), ['@2', 'arasina', 6, ';', '.align("center")'], ['@2:rengi', 'arasina', 6, ';', '.color("amber")'], ['@3', 'ekle', 6, '    ui.button("yagmur", "Yağmur yağsın", 40, 40, 120, 20);'], FR('@3:eni', '7:120, 20'), FR('@3:kırktan', '7:40, 40'), CAL('@4-12'), AT('@4:basıyorum', 'yagmur'), SUS('@4:basıyorum+8'), ['@4:yağmur', 'kutla', 'oyun']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Nereye yazan başlığın kimliği baslik. Ortada dursun, rengi amber olsun.',
      'Altına iki düğme, Köy ve Maden. Kâğıdın eni iki yüz kırk, düğmelerin eni yüz kırk. Nereden başlayacaklarını sen hesapla. İkincisi birincinin üstüne binmesin.',
    ], i: [['@0:nereye', 'isaret', S(B3, NOT3), '@1:kâğıdın'], GOR('@0:ortada'), GOR('@1:köy'), FR('@1:kâğıdın', S(B3, 'var ui = mappet.createAthenaUI'))]},
    // ---- 4: iki yüz parça ----
    {ad: 'kayip', bolum: 'Kayıp düğme', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bu kod köyün haritasını harf harf çiziyor. Nokta çimen, şapka dağ. Her harf için küçük bir rect, yani dolu bir kutu.',
      ['Çalıştırıyorum. Haritanın altı yok! Kapat düğmesi de kayıp. Oysa kodda duruyor.', null, 0.3],
    ], i: [FR('@0:nokta', '2:"....'), FR('@0:şapka', '3:"..^^^'), FR('@0:rect', S(B4, 'ui.rect(10 + sutun')), CAL('@1'), OY_('@1:haritanın'), FR('@1:kodda', S(B4, 'ui.button("kapat"'))]},
    {ad: 'duvar', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Bir duvara karoyla resim yapıyorsun. Yirmiye on beş, üç yüz karo. Tek tek yapıştırıyorsun, yukarıdan aşağı.',
      'İki yüzüncüde kutu bitti! Bir tuvale en çok iki yüz parça sığar. Fazlası sessizce düşer, kaybolan hep sona kalandır.',
      'Usta böyle yapmaz. Rulosunu alır, bütün duvarı bir kerede yeşile boyar. Bu, tek parçadır.',
      'Üstüne yalnız nehri, dağları, evleri koyar. Yetmiş parça yetti. Sonra gelen hep üstte durur, o yüzden yeşil en başta.',
    ], perde: {gorsel: [
      OYUN(400, 30, 800, 730, 'Duvar', {bak: [[0, 1, -1.3, 0, 0, 7.5]], ek: [[0, DUVAR], ...Array.from({length: 10}, (_, r) => ['@0:tek+' + r * 7, SIRA(r, () => true)]), ['@2', TUGLA], ['@2:kerede', YESIL], ['@3:nehri', YALNIZ('~')], ['@3:dağları', YALNIZ('^')], ['@3:evleri', YALNIZ('#')]],
        canlilar: [], parcacik: [TOP('@1', 1, 66.6, 10.6, 26, 4, 'angryVillager'), TOP('@1:düşer', 1, 66.6, 10.6, 40, 4, 'cloud'), TOP('@2:kerede', 1, 71, 10.4, 60, 5), TOP('@3:evleri', 1, 71, 10.4, 20, 5)]}),
      KUTU(1225, 190, 280, 'parça', 'turuncu', 8, [['@0:tek', '20'], ['@0:tek+21', '80'], ['@0:tek+42', '140'], ['@0:tek+63', '200'], ['@2', '0'], ['@2:kerede', '1'], ['@3:nehri', '31'], ['@3:evleri', '70']]),
      ...ALTA(840, [['20 x 15 = 300 karo', 'mavi', 8], ['En çok 200 parça', 'pembe', '@1'], ['Sona kalan düşer', 'pembe', '@1:fazlası'], ['Bütün duvar: 1 parça', 'yesil', '@2'], ['Üstüne yalnız gerekenler', 'yesil', '@3'], ['Sonra gelen üstte durur', 'sari', '@3:sonra']]),
    ]}},
    {ad: 'yuz', bolum: 'Az parça, büyük resim', gosteri: true, adim: 4, kod: D4, ortam: {athena: true, sira: 1}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Ben de bir yüz çiziyorum. On altıya on altı kare. Kim bu, tanıdın mı?',
      ['Ağzı yarım kaldı, düğmesi de düştü. İki yüz elli altı kare çizmeye kalktım.', null, 0.3],
      ['Döngüden önce tek bir yeşil kutu seriyorum. rect, soldan, üstten, eni, boyu.', null, 0.2],
      ['Döngü de noktaya gelince atlasın. Yalnız siyahları koysun.', null, 0.2],
      ['Çalıştırıyorum. Creeper! Düğmesi de geldi. Basmasam mı acaba?', null, 0.3],
      ['Tıss!', null, 0.6],
    ], i: [CAL('@0:on'), OY_('@0:kim'), FR('@1:düğmesi', S(D4, 'ui.button("tis"')), ['@2:tek', 'ekle', NO(D4, 'var ui = '), '\n    ui.rect(10, 6, 160, 160).color("green");'], ['@3:noktaya', 'ekle', NO(D4, 'var harf') + 2, '\n            if (harf === ".") continue;'], CAL('@4'), ['@4:creeper', 'kutla', 'oyun'], AF('@4:basmasam', 'tis'), AT('@5', 'tis'), SUS('@5+8')]},
    {ad: 'dokun', bolum: 'Küçük bir soru', gosteri: true, adim: 4, kod: DOKUN, ortam: {athena: true, sira: 2}, duzen: 'kod', c: ['Küçük bir soru. Bu tuval açılınca yalnız yeşil bir kutu görünüyor. Yazı da düğme de kayıp. Suçlu hangi satır? Üstüne dokun.'], i: [FR('@0', S(DOKUN, 'var ui')), FR('@0:yazı', S(DOKUN, 'ui.text')), FR('@0:düğme', S(DOKUN, 'ui.button'))],
      dokun: {dogru: [S(DOKUN, 'ui.rect(0, 0')], yakin: [S(DOKUN, 'ui.button("ac"'), S(DOKUN, 'ui.text("San'), S(DOKUN, 'ui.rect(20')], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Döngüden önce haritanın tamamına tek bir yeşil kutu ser. Köşesi on ve altı, eni iki yüz, boyu yüz elli.',
      'Sonra döngüye söyle, çimenin harfini görünce çizmesin. Ötekileri çizmeye devam etsin.',
    ], i: [['@0:döngüden', 'isaret', S(B4, 'for (var satir'), '@1'], GOR('@0:eni'), ['@1', 'isaret', S(B4, 'ui.rect(10 + sutun')]]},
    // ---- 5: üç ekran ----
    {ad: 'ucyol', bolum: 'Üç ekran, üç iş', gosteri: true, adim: 4, kod: C4, ortam: {...O4, sira: 3}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Artık üç ekranın var. Mappet paneli bir formdur. Oturursun, yazarsın, listeden ve çantadan seçersin. Herkeste çalışır.',
      'Athena tuvali bir afiştir. Resmi güzel, düğmesi ve kaydırıcısı var. Ama yazı kutusu yok, bir de radyo ister.',
      'İkisi de açıkken oyuncu durur. Koşarken bakılacak bilgi için HUD var, kol saati gibi.',
    ], perde: {gorsel: [
      OYUN(330, 40, 740, 700, 'Mappet paneli', {gizle: '@1', bak: [[0, 0.5, 0.2, 0, 9, 2]], ek: [[0, [...BOS, ...D_('planks', -5, 63, 1, 6, 63, 9), ...D_('bookshelf', -4, 64, 9, 5, 66, 9), ['glowstone', 3, 67, 9], ['glowstone', -2, 67, 9], ...D_('planks', -1, 64, 6, 2, 64, 6), ['carpet', 0, 65, 6, 0]]]], canlilar: [KISI('villager', 0.5, 7.6, 'Memur', {salla: ['@0:form', '@0:herkeste']}), KISI('player', 1.6, 4.6, 'Sen', {yon: -20, salla: ['@0:yazarsın', '@0:listeden', '@0:çantadan']})], parcacik: [TOP('@0:herkeste', 0.5, 66.4, 7.4, 14)]}),
      KAGIT(1110, 60, 480, 'Kayıt formu', [['Ad: Kurtlar', '@0:yazarsın'], ['Sınıf: Okçu', '@0:listeden'], ['Eşya: Elma', '@0:çantadan']], 8, undefined, {gizle: '@1'}),
      OYUN(410, 40, 1100, 700, 'Athena tuvali', {goster: '@1', gizle: '@2', bak: [['@1', 0.8, 0.4, 0, -6, 2.6]], ek: [[0, [...BOS, ...D_('stonebrick', -6, 64, 11, 7, 74, 11), ...AFIS]]], canlilar: [KISI('player', 4.9, 7, 'Sen', {yon: 30, salla: ['@1:düğmesi', '@1:kutusu']})], parcacik: [TOP('@1:güzel', 1, 69, 9.4, 26, 2.4), ...NOTA([['@1:radyo', 4, 66.8, 7], ['@1:ister', 4, 66.8, 7]])]}),
      OYUN(410, 40, 1100, 700, 'HUD', {goster: '@2', bak: [['@2', 0.5, -7, 0, 4], ['@2:koşarken', 0.5, -7, 0, 4], ['@2!+10', 0.5, 7, 0, 4]], can: 13, tok: 15, esyalar: [[0, 'iron_sword', 0]], aksiyon: [['@2', '§bEnerji 10', '@2:koşarken'], ['@2:koşarken', '§bEnerji 8', '@2:bilgi'], ['@2:bilgi', '§eEnerji 5', '@2:saati'], ['@2:saati', '§cEnerji 3']], canlilar: [KISI('zombie', 2.4, 16, undefined, {yol: [['@2', 2.4, 17], ['@2!', 1.4, 11]]}), KISI('zombie', -1.4, 18, undefined, {yol: [['@2', -1.8, 19], ['@2!', -0.6, 12]]})]}),
      ...ALTA(830, [['Panel: form doldur', 'mavi', 8], ['Tuval: düğmeli afiş', 'yesil', '@1'], ['Yazı kutusu yok', 'pembe', '@1:ama'], ['HUD: koşarken bak', 'sari', '@2']]),
    ]}},
    {ad: 'sira5', gorev: 5, duzen: 'soru', c: ['Sıra sende. Yedi iş, üç ekran. Her işte kendine sor. Oyuncu bir şey yazacak mı, yalnız basacak mı, yoksa o sırada koşuyor mu?'], i: [FR('@0:yedi', 'parca-0'), ['@0:yedi', 'isaret', 'parca-0', '@0:oyuncu'], FR('@0:yazacak', 'kutu-0'), FR('@0:basacak', 'kutu-1'), FR('@0:koşuyor', 'kutu-2')]},
    // ---- 6: yazılı menü ----
    {ad: 'kapi', bolum: 'Kapıya bırakılan kâğıt', gosteri: true, adim: 6, kod: B6, ortam: O6, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Radyosu olmayan evi de unutma. Kapısına bir kâğıt bırak. Numaralı liste yaz, cevabı da numarayla gelsin. İki dedi, ekmek geldi.',
      'Ama insanlar kâğıt yokken de sayı söyler. Kaç kişisiniz? İki! Hop, yine ekmek. İstemedi ki!',
      'Kâğıdın bir de ömrü olsun. Yirmi saniye geçtiyse, o iki artık başka bir ikidir.',
    ], perde: {gorsel: [
      OYUN(330, 40, 760, 700, 'Can’ın evi', {bak: [[0, 0.8, -0.8, 0, 6, 2.1]], ek: [[0, [...BOS, ...EV6]], ['@0:bırak', [['carpet', 1, 64, 5, 0]]], ['@1', [['air', 1, 64, 5]]], ['@2', [['carpet', 1, 64, 5, 0]]], ['@2:geçtiyse', [['air', 1, 64, 5]]]],
        canlilar: [KISI('player', -0.6, 6, 'Can', {bit: '@0:ekmek', salla: ['@0:iki']}), KISI('player', -0.6, 6, 'Can', {bas: '@0:ekmek', bit: '@1', el: 'bread', salla: ['@0:ekmek+2']}), KISI('player', -0.6, 6, 'Can', {bas: '@1', bit: '@1:hop', yon: 240, salla: ['@1:iki']}), KISI('player', -0.6, 6, 'Can', {bas: '@1:hop', bit: '@2', el: 'bread', unlem: '@1:istemedi'}), KISI('player', -0.6, 6, 'Can', {bas: '@2', salla: ['@2:iki']}),
          KISI('villager', 3.4, 4, 'Sen', {yol: [[0, 5.4, 3], ['@0:unutma', 5.4, 3], ['@0:bırak', 2.4, 4.6]], yon: 150, salla: ['@0:bırak', '@0:ekmek', '@1:hop'], bit: '@2'}), KISI('villager', 2.4, 4.6, 'Sen', {bas: '@2', yon: 150, salla: ['@2:ömrü']}), KISI('player', -2.6, 4.2, 'Ece', {bas: '@1', bit: '@2', yon: -40, salla: ['@1:kaç']})],
        parcacik: [TOP('@0:bırak', 1.5, 64.5, 5.4, 12), TOP('@0:ekmek', -0.6, 65.6, 5.6, 14), TOP('@1:hop', -0.6, 65.6, 5.6, 14, 0.4, 'cloud'), TOP('@1:istemedi', -0.6, 66.4, 5.6, 8, 0.3, 'angryVillager'), TOP('@2:geçtiyse', 1.5, 64.5, 5.4, 26, 0.6, 'largesmoke')]}),
      KAGIT(1130, 60, 460, 'Yemekler', [['Elma', '@0:numaralı'], ['Ekmek', '@0:numaralı+8'], ['Kek', '@0:numaralı+16']], '@0:kâğıt', [[2, '@0:iki']], {gizle: '@1'}), KAGIT(1130, 60, 460, 'Yemekler', [['Elma', '@2'], ['Ekmek', '@2'], ['Kek', '@2']], '@2', undefined, {gizle: '@2:geçtiyse'}), KUTU(1230, 480, 230, 'saniye', 'turuncu', '@2', [['@2', '0'], ['@2:ömrü', '10'], ['@2:yirmi', '20'], ['@2:geçtiyse', '21']]),
      ...ALTA(840, [['Kapıya kâğıt bırak', 'mavi', 8], ['2 dedi, ekmek geldi', 'yesil', '@0:iki'], ['Kâğıt yok, sayı var!', 'pembe', '@1'], ['Kâğıdın ömrü 20 saniye', 'sari', '@2']]),
    ]}},
    {ad: 'yemek', bolum: 'Numarayı dinle', gosteri: true, adim: 6, kod: D6, ortam: {tetik: 'sohbet', mesaj: '!yemek', sira: 1}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Yemekçim sohbetteki her sayıyı dinliyor. Arkadaşım kaç kişisiniz diye sordu, iki yazıyorum.',
      ['Ekmek geldi! Liste bile istememiştim.', null, 0.3],
      ['Listeyi yollarken saati not ediyorum. Kâğıt şu an bırakıldı.', null, 0.2],
      ['Sayı gelince o saate bakıyorum. Yirmi saniye geçtiyse, ya da hiç bırakmadıysam, karışmadan çıkıyorum.', null, 0.2],
      ['Kâğıt varsa sayı benimdir. cancel, onu sohbete düşürmez. Yemeği verince de kâğıdı yırtıyorum, saati sıfırlıyorum.', null, 0.2],
      ['Listeyi istiyorum, şimdi iki. Ekmek! Bir daha iki. Bu kez yalnız sohbet.', null, 0.4],
    ], i: [DE('@0:iki', '2'), FR('@1', 'hotbar'), ['@2:saati', 'ekle', NO(D6, 'for (var i'), '    mappet.set("yemek." + p.getName(), Date.now());'], ['@3', 'ekle', NO(D6, 'function siparis') + 2, '    var saat = Number(mappet.get("yemek." + p.getName()) || 0);\n    if (Date.now() - saat > 20 * 1000) return;\n'], ['@4:cancel', 'ekle', NO(D6, 'if (yemek)') + 5, '        c.cancel();'], ['@4:sıfırlıyorum', 'ekle', NO(D6, 'if (yemek)') + 7, '        mappet.set("yemek." + p.getName(), 0);'], CAL('@5-10'), DE('@5:iki', '2'), FR('@5:ekmek', 'hotbar'), DE('@5:iki#2', '2'), SOH('@5:yalnız')]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. yazili fonksiyonu yerleri numarayla sohbete yazsın, açılış anını saklasın.',
      'numara fonksiyonu üç şeye baksın. Menü açık mı, süresi doldu mu, mesaj gerçekten bir sayı mı? Uygunsa sohbete düşürmesin, götürsün, menüyü kapatsın.',
      'Olmayan bir numara gelirse söylesin, ama menü açık kalsın.',
    ], i: [['@0:yazili', 'isaret', S(B6, 'p.send("§cBu menü'), '@1'], FR('@0:yerleri', S(B6, 'var YERLER')), ['@1:numara', 'isaret', S(B6, NOT6)], FR('@1:götürsün', S(B6, 'function git')), GOR('@2:söylesin')]},
    // ---- Kendi oyununda ----
    {ad: 'sira7', bolum: 'Kendi oyununda yap', gorev: 7, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi oyununa geç. Tek oyunculu dünyanda ilk scripti çalıştır, kırmızı yazıyı gör. Sonra yazılı menüyü sohbete bağla, yerleri kendi haritana göre yaz.',
      'Tuvali görmek için küçük bir adanmış sunucu gerekir. Girince birkaç saniye bekle, radyo selam versin. Yaptıkça işaretle.',
    ], i: [FR('@0:tek', 'madde-0'), FR('@0:sohbete', 'madde-1'), FR('@0:yerleri', 'madde-2'), FR('@1:girince', 'madde-3'), ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kod: C6, ortam: O6, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Sen tarif edersin, oyuncunun bilgisayarı çizer. Radyosu var mı diye baştan sor.',
      'Verdiğin yer sol kenardır. İki yüz parçadan sonrası düşer. Radyosu olmayana da bir kâğıt bırak.',
    ], perde: {gorsel: OZET([['Tuvali oyuncunun bilgisayarı çizer', '@0:oyuncunun'], ['Baştan sor: hasAthenaUI()', '@0:radyosu'], ['Köşe 0, 0. Yer, sol kenardır', '@1:verdiğin'], ['En çok 200 parça, sonrası düşer', '@1:iki'], ['Radyosu olmayana yazılı menü', '@1:radyosu']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Artık oyuncunun bilgisayarına resim çizdirebiliyorsun. Eline sağlık! Sıradaki derste tuvalden gelen haberleri dinleyecek, iki menüyü tek beyinle çalıştıracaksın.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos', hicsohbet: 'eksik'},
      durum: [
        {hata: true, kod: 'p\\. *!', ad: 's1-unlem', yazi: 'Ünlem en başa: !p.hasAthenaUI()'}, {hata: true, kod: '(?:mappet|\\bc|\\bui)\\.hasAthenaUI|(?:^|[^.\\w])hasAthenaUI', ad: 's1-kime', yer: '~hasAthenaUI', yazi: 'Oyuncuya sorulur: p.hasAthenaUI()'}, {kod: 'hasAthenaUI\\b(?! *\\()', ad: 's1-parantez', yer: '~hasAthenaUI'},
        {neden: 'açılmadı|oyuncuya da', kod: 'if *\\( *p\\.hasAthenaUI\\(', ad: 's1-ters', yer: '~hasAthenaUI'}, {neden: 'açılmadı', ad: 's1-disarida', yer: '~return'}, {neden: 'oyuncuya da', ad: 's1-herkese', yer: '~.send('}, {neden: 'hiçbir şey', yok: 'hasAthenaUI', ad: 's1-bos', yer: '~var ui'},
        {neden: 'hiçbir şey', kod: 'return;\\s*p\\.send', ad: 's1-sira', yer: '~return'}, {neden: 'hiçbir şey', ad: 's1-sessiz', yer: '~hasAthenaUI', iyi: true}, {neden: 'yazmalıydı, "', ad: 's1-metin', yer: '~.send(', iyi: true},
      ],
    },
    2: {soru: ['s2-kurulu', 's2-dogru', 's2-sonra', 's2-hata'], ipucu: ['s2-ipucu']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-bos'},
      durum: [
        {hata: true, kod: T3('\\.(?:rx|ry|rxy|xy|anchor|labelAnchor) *\\('), ad: 's3-rx'}, {hata: true, kod: T3('\\bui\\.(?:color|align|scale|primary) *\\('), ad: 's3-ui'}, {hata: true, kod: 'color\\( *[a-z]', ad: 's3-tirnak', yazi: 'Renk adı tırnak ister: .color("amber")'}, {hata: true, kod: T3('ui\\.button\\((?:[^,()]*,){0,4}[^,()]*\\)'), ad: 's3-alti', yazi: 'Altı şey: kimlik, yazı, x, y, en, boy'}, {hata: true, kod: T3('ui\\.label\\((?:[^,()]*,){0,2}[^,()]*\\)'), ad: 's3-dort', yazi: 'Dört şey: kimlik, yazı, x, y'},
        {kod: 'openAthenaUI\\(ui\\);\\s*(?://[^\\n]*\\s*)*ui\\.', ad: 's3-sonra', yer: '~p.openAthenaUI'}, {neden: '^baslik kimlikli[^\\n]*"baslik" diyor', ad: 's3-tersid', yer: '~, "baslik"'}, {neden: '^baslik kimlikli', ad: 's3-yazi', yer: '~"baslik"', iyi: true}, {neden: '^Tuvalde[^\\n]*"baslik"', kod: T3('ui\\.text\\('), ad: 's3-idsiz', yer: '~ui.text('}, {neden: '^Tuvalde[^\\n]*"baslik"', kod: T3('ui\\.label\\('), ad: 's3-idad', yer: '~"Nereye?",'}, {neden: '^Tuvalde[^\\n]*"baslik"', kod: T3('ui\\.button\\('), ad: 's3-baslik', yer: '~ui.button("koy"', iyi: true}, {neden: '^Tuvalde[^\\n]*"baslik"', ad: 's3-bos', yer: '~size(240'},
        {neden: '^Başlığın ortası', yok: '\\.align\\(', ad: 's3-hizala', yer: '~"baslik"', iyi: true}, {neden: '^Başlığın ortası', ad: 's3-orta', yer: '~"baslik"'}, {neden: '^Başlığın rengi', ad: 's3-renk', yer: '~"baslik"', iyi: true}, {neden: '^Tuvalde[^\\n]*"koy"', ad: 's3-dugme', yer: '~"baslik"', iyi: true}, {neden: '^Tuvalde[^\\n]*"maden"', ad: 's3-maden', yer: '~ui.button("koy"', iyi: true}, {neden: 'düğmesi [\\d.]+ x', ad: 's3-boy', yer: '~ui.button("koy", "K'}, {neden: 'düğmesi x = 120', ad: 's3-sol', yer: '~120, '}, {neden: 'düğmesi x =', ad: 's3-x', yer: '~ui.button("koy", "K'},
        {neden: 'dışına taşıyor', ad: 's3-tasan', yer: '~"maden", "'}, {neden: 'Üst üste', ad: 's3-binen', yer: '~"maden", "', iyi: true}, {neden: 'basıldı, x =', ad: 's3-kimlik', yer: '~, "Köy"'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos'},
      durum: [
        {hata: null, kod: 'harf *===? *["\']\\.', yok: 'continue|else', ad: 's4-ters', yer: '~harf ='}, {neden: 'satır', kod: '"kapat"[\\s\\S]*for *\\(', ad: 's4-uste', yer: '~ui.button("kapat"'}, {neden: 'Kapat düğmesi yok', kod: 'rect\\( *\\d+ *,[^\\n]*color\\( *["\']green', ad: 's4-atla', yer: '~ui.rect(10 + sutun', iyi: true}, {neden: 'Kapat düğmesi yok', ad: 's4-bos', yer: '~for (var satir'},
        {neden: 'çimen olmalıydı[^\\n]*orası boş', yok: 'rect\\( *\\d+ *,', ad: 's4-zemin', yer: '~for (var satir', iyi: true}, {neden: 'çimen olmalıydı[^\\n]*orası boş', ad: 's4-boy', yer: '~"green")'}, {neden: 'çimen olmalıydı[^\\n]*"', ad: 's4-renk', yer: '~200, 150'}, {neden: '(?:su|dağ|ev) olmalıydı[^\\n]*"green"', ad: 's4-sonra', yer: '~200, 150'},
      ],
    },
    5: {dogru: ['s5-dogru'], ipucu: ['s5-ipucu'], tasi: {0: 's5-klan', 1: 's5-tek', 2: 's5-canta', 3: 's5-tus', 4: 's5-tema', 5: 's5-can', 6: 's5-enerji'}},
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos', hicsohbet: 's6-liste', bostirnak: 'eksik'},
      durum: [
        {hata: null, neden: '\\bc is not defined', ad: 's6-cyok', yer: '~c.cancel', yazi: 'cancel, numara fonksiyonuna yazılır'}, {kod: 'ister\\."\\);\\s*\\}\\s*function numara\\(c, p, mesaj\\)\\s*\\{\\s*(?://[^\\n]*\\s*)?\\}', ad: 's6-bos', yer: '~p.send("§cBu menü'}, {neden: 'Sohbette "2', kod: ICI('yazili', '\\+ *i *\\+ *1'), ad: 's6-onbir', yer: '~+ i + 1'}, {neden: 'Sohbette "', kod: ICI('yazili', '[+(] *i *\\+ *["\']'), ad: 's6-sifir', yer: '~i + "'}, {neden: 'Sohbette "', ad: 's6-liste', yer: '~function yazili'},
        {neden: 'Menüde 2', kod: 'function numara\\(c, p, mesaj\\)\\s*\\{\\s*(?://[^\\n]*\\s*)?\\}', ad: 's6-numara', yer: '~function numara', iyi: true}, {neden: 'Menüde 2', kod: 'git\\(p, *(?:(?:Number|parseInt)\\( *)?mesaj *\\)(?! *[-+])', ad: 's6-bir', yer: '~git(p, Number(mesaj'}, {neden: 'Menüde 2', kod: 'function yazili\\(p\\)\\s*\\{(?:(?!\\n\\}|\\.set)[\\s\\S])*\\n\\}', ad: 's6-damga', yer: '~function yazili', iyi: true}, {neden: 'Menüde 2', kod: 'acildi *<=? *SURE[^\\n]*\\n\\s*\\{?\\s*return', ad: 's6-ters', yer: '~SURE ||'}, {neden: 'Menüde 2', kod: 'mappet\\.set\\( *("[^"]*")[\\s\\S]*mappet\\.get\\( *(?!\\1)"', ad: 's6-anahtar', yer: '~mappet.get'}, {neden: 'Menüde 2|Menü açıkken 1', ad: 's6-gitmedi', yer: '~function numara'},
        {neden: 'sohbete de düştü', ad: 's6-cancel', yer: '~if (git', iyi: true}, {neden: 'Menü hiç', yok: 'mappet\\.get', ad: 's6-acikmi', yer: '~function numara'}, {neden: 'sohbete yazamadı', ad: 's6-erken', yer: '~function numara'}, {neden: '\'e uçtu', ad: 's6-acikmi', yer: '~function numara'}, {neden: 'yeniden götürdü', ad: 's6-kapat', yer: '~git(p, Number(mesaj', iyi: true}, {neden: 'Menü 30 saniye', ad: 's6-sure', yer: '~mappet.get', iyi: true}, {neden: '^(?:Menü açıkken sohbete|"[^"]*" yazan oyuncu)', ad: 's6-sohbet', yer: '~function numara', iyi: true}, {neden: '^7 numara', ad: 's6-yedi', yer: '~git(p, Number(mesaj', iyi: true}, {neden: 'Yanlış numaradan', ad: 's6-kalsin', yer: '~yol." + p.getName(), 0'},
      ],
    },
    7: {dogru: ['s7-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Buldun! En son gelen kutu bütün kâğıdı kapladı, yazı da düğme de altında kaldı. En üste taşırsan sorun biter.'], i: [['@0', 'isaret', S(DOKUN, 'ui.rect(0, 0')]]},
    'dokun-yakin': {c: ['Bu satır doğru çiziyor, ama üstü örtülüyor. Sonra gelen hep üstte dururdu. En sonda ne çiziliyor?'], i: [['@0:sonda', 'odak', [NO(DOKUN, 'ui.button'), NO(DOKUN, 'ui.rect(0, 0')]]]},
    'dokun-uzak': {c: ['Orası değil. Çizen dört satırı yukarıdan aşağı oku. Hangisi ötekilerin üstüne biniyor?'], i: [['@0:dört', 'odak', [6, 7, 8, 9]]]},
    // ---- 1. Hiçbir şey olmadı ----
    's1-dogru': {c: ['İki oyuncu da ne olduğunu biliyor artık. Düğmeyi çevirip öteki oyuncuya bakıyorum.', ['Aynı kod, iki dürüst cevap!', null, 0.3]], i: [KUT, BS('@0:çevirip', 'athena'), CAL('@0:öteki+14'), OY_('@1')]},
    's1-bos': {c: ['Tuval hâlâ sormadan yollanıyor. Onu kurmadan önce oyuncuya sor, sende Athena var mı?'], i: YER('@0:kurmadan')},
    's1-parantez': {c: ['Parantez olmayınca soru sorulmaz, yalnız adı okunur. hasAthenaUI sonuna aç kapa parantez koy.'], i: YER('@0:sonuna')},
    's1-ters': {c: ['Soru ters dönmüş, Athena’sı olan oyuncu kapıda kalıyor. Başına bir ünlem koy, yoksa anlamına gelsin.'], i: YER('@0:başına')},
    's1-unlem': {c: ['Ünlem araya girmiş. Onu en başa, p harfinin önüne al.'], i: YER('@0:başa')},
    's1-kime': {c: ['Bunu yalnız oyuncu bilir. Sorunun başında p olsun.'], i: YER('@0:başında')},
    's1-disarida': {c: ['Çıkış satırı sorunun dışında kalmış, herkes orada çıkıyor. return satırını süslü parantezin içine al.'], i: YER('@0:return')},
    's1-herkese': {c: ['Athena’sı olan da bu yazıyı görüyor. Yazıyı sorunun süslü parantezinin içine al.'], i: YER('@0:yazıyı#2')},
    's1-sira': {c: ['return çıkış kapısıdır, altındaki satır hiç çalışmaz. Yazıyı onun üstüne al.'], i: YER('@0:üstüne')},
    's1-sessiz': {c: ['Tuval boşuna yollanmıyor, güzel! Ama oyuncu nedenini hâlâ bilmiyor. Çıkmadan önce ona sohbetten yaz.'], i: YER('@0:çıkmadan')},
    's1-metin': {c: ['Yazı geldi, işin çoğu bitti! Yalnız görevdekinden farklı. Görevdeki cümleyi harfi harfine yaz.'], i: [GOR('@0:görevdeki')]},
    's1-ipucu': {c: ['Soruyu, tuvali kuran satırın üstüne koy. Başında ünlem olsun. İçinde iki iş var, yaz ve çık.'], i: [['@0:tuvali', 'isaret', S(B1, 'var ui')]]},
    's1-ipucu2': {c: ['if ile başla. Parantezin içine ünlem, p, nokta, sonra hasAthenaUI ve kendi parantezi. Süslü parantezin içine gönderme satırını ve return yaz.'], i: [['@0:gönderme', 'fare', S(B1, 'var ui')]]},
    's1-goster': {gosteri: true, kod: B1, ortam: {...O1, sira: 2}, duzen: 'esit', c: [
      ['Tuvalden önce soruyorum. Athena yoksa.', null, 0.2], ['Söyle ve çık.', null, 0.2], ['Çalıştırıyorum. Bu oyuncuda yok, nedenini okuyor!', null, 0.3],
    ], i: [['@0', 'ekle', 4, '    ' + SOR + '\n    {\n    }\n'], ['@1', 'ekle', 6, '        p.send("§cBu menü Athena UI ister.");\n        return;'], CAL('@2'), SOH('@2:nedenini')]},
    // ---- 2. Tek başına ----
    's2-dogru': {c: ['Evet, hep hayır. Hat yalnız adanmış sunucuda var. Orada da oyuncu girince selam birkaç saniye gecikir, unutma.']},
    's2-kurulu': {c: ['Kurulu olması yetmiyor. Radyonun bir hattan seslenmesi gerekirdi. Tek başınayken o hat var mı?']},
    's2-sonra': {c: ['Bu, adanmış sunucuda olur. Selam birkaç saniye sonra gelir. Peki hat hiç yoksa, selam nereden gelsin?']},
    's2-hata': {c: ['Radyosu olmayan evi hatırla. Orada hata çıktı mı, yoksa yalnız sessizlik mi vardı?']},
    's2-ipucu': {c: ['Son sahneyi hatırla. Tek başına oynarken hatta ne oldu? Seslenen vardı, duyan var mıydı?']},
    // ---- 3. Aynı menü iki yolla ----
    's3-dogru': {c: ['Tam ortada, üstelik yerini sen hesapladın! Madene basıyorum.', ['Vardım. İki pencere, tek git fonksiyonu.', null, 0.4]], i: [KUT, BS('@0', 'fonk/main'), AT('@0:basıyorum+10', 'maden'), SUS('@0:basıyorum+18'), OY_('@1')]},
    's3-bos': {c: ['Kâğıt hâlâ boş. İlk iş başlık. label ile yaz, kimliği baslik olsun.'], i: YER('@0:ilk')},
    's3-rx': {c: ['Bu, Mappet panelinin dili. Tuvalde rx ve anchor yok, yalnız kare sayısı var. Yeri parantezin içine sayıyla yaz.'], i: YER('@0:yeri')},
    's3-ui': {c: ['Renk ve ortalama kâğıdın değil, yazının ayarı. Onu yazıyı koyan satırın ucuna noktayla ekle.'], i: YER('@0:ucuna')},
    's3-tirnak': {c: ['Renk adı bir yazıdır. amber sözünü çift tırnağın içine al.'], i: YER('@0:amber')},
    's3-alti': {c: ['Düğme altı şey ister. Kimlik, yazı, sağa kaç kare, aşağı kaç kare, eni, boyu. Biri eksik kalmış.'], i: YER('@0:biri')},
    's3-dort': {c: ['label dört şey ister. Kimlik, yazı, sağa kaç kare, aşağı kaç kare. Biri eksik kalmış.'], i: YER('@0:biri')},
    's3-sonra': {c: ['Yayın bitti, tarif arkasından geldi. Çizen satırları, tuvali açan satırın üstüne taşı.'], i: YER('@0:üstüne')},
    's3-tersid': {c: ['Kimlik ile yazı yer değiştirmiş, başlıkta baslik yazıyor. label ilk kimliği ister, sonra yazıyı.'], i: YER('@0:label')},
    's3-yazi': {c: ['Başlık yerinde! Yalnız yazısı farklı. Görevdeki gibi, sonunda soru işaretiyle Nereye olsun.'], i: YER('@0:yazısı')},
    's3-idsiz': {c: ['Yazı var, kimliği yok. text yerine label kullan, ilk sıraya baslik kimliğini koy.'].map((x) => [x, x.replace('text', 'tekst')]), i: YER('@0:label')},
    's3-idad': {c: ['Başlığın kimliği tutmuyor. Türkçe harf olmadan, düz baslik yaz.'], i: YER('@0:türkçe')},
    's3-baslik': {c: ['Düğmeleri koymuşsun, güzel! Başlık daha yok. Üstlerine label ile Nereye yaz, kimliği baslik olsun.'], i: YER('@0:üstlerine')},
    's3-hizala': {c: ['Başlık yüz yirmiden başlıyor, o yüzden sağa kaydı. Ucuna align ekle, ortası o kareye gelsin.'], i: YER('@0:ucuna')},
    's3-orta': {c: ['Başlık ortada değil. Kâğıdın eni iki yüz kırk, yarısı yüz yirmi. Oraya koy, align içine de center yaz.'], i: YER('@0:oraya')},
    's3-renk': {c: ['Başlık tam ortada! Geriye rengi kaldı. Satırın ucuna color ekle, içine tırnakla amber yaz.'], i: YER('@0:ucuna')},
    's3-dugme': {c: ['Başlık hazır, süper! Sıra düğmelerde. Altına button ile Köy düğmesini koy, kimliği küçük harfle koy olsun.'], i: YER('@0:altına')},
    's3-maden': {c: ['Köy düğmesi yerinde! Şimdi aynısını Maden için yap, biraz aşağıya koy.'], i: YER('@0:aşağıya')},
    's3-boy': {c: ['Düğmenin ölçüsü farklı. Son iki sayı eni ve boyu, yüz kırk ve yirmi olsun.'], i: YER('@0:son')},
    's3-sol': {c: ['Kâğıdın ortasından başlattın, düğme sağa taştı. Verdiğin yer sol kenarıydı. Boşta kalan yüz kareyi ikiye böl.'], i: YER('@0:boşta')},
    's3-x': {c: ['Düğme tam ortada değil. İki yüz kırktan yüz kırkı çıkar, ikiye böl. Oradan başlasın.'], i: YER('@0:oradan')},
    's3-tasan': {c: ['Biri kâğıttan taşıyor. Kâğıdın boyu yüz yirmi, düğmenin boyu yirmi. Onu biraz yukarı al.'], i: YER('@0:yukarı')},
    's3-binen': {c: ['Yerleri ortada, ama üst üste biniyorlar. İkincisi en az yirmi kare aşağıdan başlasın, biraz da boşluk bırak.'], i: YER('@0:ikincisi')},
    's3-kimlik': {c: ['Düğme güzel duruyor, ama basınca götürmüyor. git fonksiyonu koy ve maden kimliklerini arıyor. Kimlik ilk sırada olmalı.'], i: YER('@0:kimlik')},
    's3-ipucu': {c: ['Üç satır yazacaksın. İlki label, sonraki ikisi button. Hepsi kimlikle başlar, arkasından yazı ve yer gelir.'], i: [['@0:üç', 'isaret', S(B3, NOT3)]]},
    's3-ipucu2': {c: ['Başlık yüz yirminci karede, align ve color ile. Düğmelerin yeri elli. Biri kırk altıdan, öteki yetmiş dörtten başlasa rahat durur.'], i: [GOR('@0:düğmelerin')]},
    's3-goster': {gosteri: true, kod: B3, ortam: {...O3, sira: 2}, duzen: 'esit', c: [
      ['Başlığı yüz yirminci kareye koyuyorum, ortalı ve amber.', null, 0.2], ['Altına ince bir çizgi. O da bir kutu, boyu tek kare.', null, 0.2], ['Köy düğmesi elliden başlıyor.', null, 0.2], ['Maden, yirmi sekiz kare aşağıda.', null, 0.2], ['Çalıştırıyorum. İşte yolculuk menüsü!', null, 0.3],
    ], i: [['@0', 'degistir', NO(B3, NOT3), NOT3, LB3], ['@1', 'ekle', NO(B3, NOT3), '    ' + CIZGI], ['@2', 'ekle', NO(B3, NOT3) + 1, '    ' + KOY3], ['@3', 'ekle', NO(B3, NOT3) + 2, '    ' + MADEN3], CAL('@4'), ['@4:işte', 'kutla', 'oyun']]},
    // ---- 4. Kapat düğmesi nerede ----
    's4-dogru': {c: ['Harita tamam, düğme de geri geldi! Çimen tek parça, üstünde yalnız gerekenler.', ['Kapat diyorum, kapandı.', null, 0.3]], i: [KUT, OY_('@0:çimen'), AT('@1', 'kapat'), SUS('@1+8')]},
    's4-bos': {c: ['Hâlâ üç yüz kare çiziliyor, düğme sınırın dışında kalıyor. İlk iş, döngünün üstüne tek bir yeşil kutu ser.'], i: YER('@0:döngünün')},
    's4-atla': {c: ['Yeşil kutu yerinde! Ama döngü çimeni hâlâ kare kare çiziyor, sınır doluyor. Harf nokta değilse çiz diye sor.'], i: YER('@0:harf')},
    's4-uste': {c: ['Kapat kurtuldu, ama bu kez haritanın altı düştü. Yer değiştirmek yetmez. Parça sayısını azalt, çimeni tek kutuyla çiz.'], i: YER('@0:parça')},
    's4-zemin': {c: ['Döngü çimeni atlıyor, düğme de geldi! Ama altı boş kaldı. Döngüden önce, hepsinin altına yeşil bir kutu ser.'], i: YER('@0:döngüden')},
    's4-boy': {c: ['Yeşil kutu haritanın tamamını örtmüyor. Köşesi on ve altı, eni iki yüz, boyu yüz elli olsun.'], i: YER('@0:köşesi')},
    's4-renk': {c: ['Büyük kutu çimen renginde değil. Ucuna color ekle, içine tırnakla green yaz.'].map((x) => [x, x.replace('green', 'grin').replace('color', 'kalır')]), i: YER('@0:ucuna')},
    's4-sonra': {c: ['Yeşil kutu üstte kaldı, dağı ve nehri örttü. Sonra gelen üstte durur. Onu döngünün üstüne, dışarı al.'], i: YER('@0:onu')},
    's4-ters': {c: ['Soru ters. Yalnız çimeni çiziyorsun, dağ ve nehir atlanıyor. Eşit değilse diye sor.'], i: YER('@0:eşit')},
    's4-ipucu': {c: ['İki satır yeter. Döngünün üstünde bir rect, içinde bir soru. Çimenin harfi nokta.'], i: [['@0:üstünde', 'isaret', S(B4, 'for (var satir')], ['@0:nokta', 'fare', '2:"....']]},
    's4-ipucu2': {c: ['Kutu on, altı, iki yüz, yüz elli ve yeşil. Kareyi çizen satırı da, harf noktadan farklıysa sorusunun içine al.'], i: [['@0:kareyi', 'isaret', S(B4, 'ui.rect(10 + sutun')]]},
    's4-goster': {gosteri: true, kod: B4, ortam: {...O4, sira: 4}, duzen: 'esit', c: [
      ['Döngüden önce, bütün haritaya tek bir yeşil kutu.', null, 0.2], ['Harf nokta değilse çiz diyorum.', null, 0.2], ['Çalıştırıyorum. Harita da düğme de tamam!', null, 0.3],
    ], i: [['@0', 'ekle', NO(B4, 'var ui =') + 1, '    ' + KUTU4 + '\n'], ['@1', 'ekle', NO(B4, KARE) + 1, '            if (harf !== ".")\n            {'], ['@1', 'degistir', NO(B4, KARE) + 4, 'ui.rect(10 + sutun', '    ui.rect(10 + sutun'], ['@1', 'ekle', NO(B4, KARE) + 4, '            }'], CAL('@2'), ['@2:harita', 'kutla', 'oyun']]},
    // ---- 5. Hangi iş hangi pencereye ----
    's5-dogru': {c: ['Yedisi de yerinde! Soru hep aynı. Oyuncu ne yapacak, bu sırada ne yapıyor olacak?']},
    's5-ipucu': {c: ['Üç soru sor. Yazı ya da eşya mı girecek? O sırada koşuyor mu? İkisi de değilse, herkesin radyosu var mı?']},
    's5-klan': {c: ['Bu adı oyuncu kendisi yazacak. Yazı kutusu hangisinde vardı?']},
    's5-tek': {c: ['Tek oyunculuda o özel hat yoktu. Hat olmadan da herkeste çalışan ekran hangisiydi?']},
    's5-canta': {c: ['Burada oyuncu çantasından eşya koyacak. Form gibi düşün, eşya gözü kimde var?']},
    's5-tus': {c: ['Bu bir resim işi. Tuş kapağını hazır çizen, afiş gibi ekran hangisiydi?']},
    's5-tema': {c: ['Herkesin radyosu var, renkleri de oyuncunun kendi teması boyayacak. Bunu kim çiziyordu?']},
    's5-can': {c: ['Dövüşen oyuncu durup pencere okuyamaz. Göz ucuyla bakılan hangisiydi?']},
    's5-enerji': {c: ['Koşarken açılan her pencere oyuncuyu durdurur. Kol saatini hatırla.']},
    // ---- 6. Yazılı menü ----
    's6-dogru': {c: ['Kimse kapıda kalmadı! Tuvali olan basıyor, olmayan numarasını yazıyor. İkisi de aynı yere varıyor.', ['Dersin en zor parçasını bitirdin.', null, 0.3]], i: [KUT, CAL('@0:tuvali'), OY_('@0:ikisi')]},
    's6-bos': {c: ['Oyuncu hâlâ kapıda kalıyor. yazili içinde bu satırın yerine, yerleri numarayla yazan bir döngü koy.'], i: YER('@0:satırın')},
    's6-liste': {c: ['Sohbette numaralı liste yok. Her yer için bir satır yaz. Numara, nokta, boşluk, sonra yerin adı.'], i: YER('@0:her')},
    's6-sifir': {c: ['Liste sıfırdan başlıyor. Oyuncu birden sayar. Sıraya bir ekle, toplamayı da parantezin içine al.'], i: YER('@0:sıraya')},
    's6-onbir': {c: ['Önündeki yazı yüzünden artı, sayıları toplamadı, yan yana yapıştırdı. i artı biri parantezin içine al.'], i: YER('@0:parantezin')},
    's6-cyok': {c: ['yazili fonksiyonu c bilmiyor. Bu iş oranın değil. Seçilen sayıyı saklayan satırı numara fonksiyonuna yaz.'].map((x) => [x, x.replace(' c ', ' ce ').replace('yazili', 'yazılı')]), i: YER('@0:oranın')},
    's6-numara': {c: ['Liste gelmiş, çok güzel! Ama iki yazınca kimse duymuyor. numara fonksiyonunu doldur, menü açıksa oraya götür.'], i: YER('@0:numara')},
    's6-bir': {c: ['İki yazdı, Tepeye gitti. Oyuncu birden sayar, tablo sıfırdan. Sayıdan bir çıkar.'], i: YER('@0:sayıdan')},
    's6-damga': {c: ['Kâğıt bırakıldı, saati yazılmadı. numara da menüyü kapalı sanıyor. yazili fonksiyonunun sonunda açılış anını sakla.'], i: YER('@0:yazili')},
    's6-ters': {c: ['Karşılaştırma ters. Süre dolmamışken çıkıyorsun. Geçen süre sınırdan büyükse çık.'], i: YER('@0:geçen')},
    's6-anahtar': {c: ['Saati bir adla saklıyor, başka bir adla arıyorsun. İki satırda da aynı anahtar yazsın.'], i: YER('@0:aynı')},
    's6-gitmedi': {c: ['Menü açıkken iki yazıldı, oyuncu Madene varmadı. Sayıdan bir çıkar, git fonksiyonuna ver.'], i: YER('@0:sayıdan')},
    's6-cancel': {c: ['Doğru yere gitti! Ama iki yazısı sohbete de düştü. Götürmeden önce cancel ile onu tut.'], i: YER('@0:götürmeden')},
    's6-erken': {c: ['Menü kapalıyken bile sayıyı yutuyorsun, kimse sohbete sayı yazamaz. cancel satırını kontrolün altına indir.'], i: YER('@0:cancel')},
    's6-acikmi': {c: ['Menü istemeyen oyuncu da uçtu! Sayıyı dinlemeden önce, menü açılalı ne kadar olmuş diye bak.'], i: YER('@0:sayıyı')},
    's6-kapat': {c: ['Gitti, ama kâğıt hâlâ kapıda. Sonraki sayı onu yeniden götürüyor. Götürünce saati sıfırla.'], i: YER('@0:götürünce')},
    's6-sure': {c: ['Menü çalışıyor, ama hiç eskimiyor. Otuz saniye önceki kâğıdı dinledi. Geçen süreyi SURE ile karşılaştır.'].map((x) => [x, x.replace('SURE', 'süre')]), i: YER('@0:geçen')},
    's6-sohbet': {c: ['Numaralar çalışıyor! Ama menü açıkken merhaba yazan da yakalandı. En başta sor, mesaj yalnız sayı mı? Değilse hiç karışma.'], i: YER('@0:başta')},
    's6-yedi': {c: ['Yedi numaralı yer yok, ama oyuncu bunu öğrenemedi. git hayır dönerse, görevdeki cümleyi yaz.'], i: [...YER('@0:git'), GOR('@0:görevdeki')]},
    's6-kalsin': {c: ['Yanlış numara menüyü de kapattı, oyuncu bir daha deneyemiyor. Saati yalnız gerçekten götürünce sıfırla.'], i: YER('@0:yalnız')},
    's6-ipucu': {c: ['Yemek listesini hatırla. yazili fonksiyonunda döngüyle yaz, sonunda saati not et. numara fonksiyonunda ilk iş, o saate bakmak.'], i: [['@0:yazili', 'fare', S(B6, 'function yazili')], ['@0:numara', 'fare', S(B6, 'function numara')]]},
    's6-ipucu2': {c: ['numara içinde süre geçtiyse ya da mesaj sayı değilse çık. Sonra cancel. git evet derse saati sıfırla, hayır derse uyar.'], i: [['@0:git', 'fare', S(B6, 'function git')]]},
    's6-goster': {gosteri: true, kod: B6, ortam: {...O6, sira: 1}, duzen: 'esit', c: [
      ['Yerleri birden başlayan numarayla yazıyorum.', null, 0.2], ['Altına not, bir de açılış anı.', null, 0.2], ['Sayı gelince o ana bakıyorum. Süresi geçtiyse ya da mesaj sayı değilse çık.', null, 0.2], ['Sayı menünün, sohbete düşmesin. Götürdüyse menü kapansın.', null, 0.2], ['Öyle bir yer yoksa söyle, menü açık kalsın.', null, 0.2], ['Çalıştırıyorum, iki yazıyorum. Madendeyim!', null, 0.4],
    ], i: [['@0', 'degistir', NO(B6, ESKI6), ESKI6, LIS6().map((x, i) => (i && x ? '    ' + x : x)).join('\n')], ['@1', 'ekle', NO(B6, ESKI6) + 5, '\n' + YAPI(YAZ6.slice(7))], ['@2+26', 'degistir', NO(B6, NOT6) + 8, NOT6, [OKU6, '', ...IC(BL(SART6, 'return;'))].join('\n')], ['@3', 'ekle', NO(B6, NOT6) + 13, '\n' + YAPI([IPTAL, '', ...BL('if (git(p, Number(mesaj) - 1))', SIL6)])], ['@4', 'ekle', NO(B6, NOT6) + 20, YAPI(BL('else', HATA6))], CAL('@5'), DE('@5:iki', '2'), ['@5:madendeyim', 'kutla', 'oyun']]},
    // ---- 7. Kendi oyununda ----
    's7-dogru': {c: ['Hem tuvalin hem kâğıdın kendi oyununda. Artık kimse karanlıkta kalmıyor!']},
  },
  dene: {
    1: [['s1-bos', DEG(B1, ['220, 80', '240, 90'])], ['s1-ipucu', IPU], ['s1-parantez', K1(...DEG(YOK(), ['UI()', 'UI']))], ['s1-ters', K1(...DEG(YOK(), ['!p', 'p']))], ['s1-ipucu2', IPU], ['s1-sessiz', K1(...BL(SOR, 'return;'))], ['s1-metin', K1(...YOK('Athena kurman gerek'))], ['s1-unlem', K1(...DEG(YOK(), ['!p.has', 'p.!has']))], ['s1-kime', K1(...DEG(YOK(), ['!p.has', '!mappet.has']))], ['s1-disarida', K1(...BL(SOR, 'p.send("§cBu menü Athena UI ister.");'), 'return;')], ['s1-herkese', K1('p.send("§cBu menü Athena UI ister.");', '', ...BL(SOR, 'return;'))], ['s1-sira', K1(...BL(SOR, 'return;', 'p.send("§cBu menü Athena UI ister.");'))], ['s1-dogru', C1]],
    2: [['s2-kurulu', 0], ['s2-ipucu', IPU], ['s2-sonra', 2], ['s2-hata', 3], ['s2-dogru', 1]],
    3: [['s3-bos', DEG(B3, [NOT3, '// başlık'])], ['s3-ipucu', IPU], ['s3-tersid', K3([LB3.replace('"baslik", "Nereye?"', '"Nereye?", "baslik"'), KOY3, MADEN3])], ['s3-hizala', K3([LB3.replace('.align("center")', ''), KOY3, MADEN3])], ['s3-ipucu2', IPU], ['s3-renk', K3([LB3.replace('.color("amber")', ''), KOY3, MADEN3])], ['s3-dugme', K3([LB3])], ['s3-maden', K3([LB3, KOY3])], ['s3-sol', K3([LB3, KOY3.replace('50, 46', '120, 46'), MADEN3.replace('50, 74', '120, 74')])], ['s3-binen', K3([LB3, KOY3, MADEN3.replace('74', '60')])], ['s3-rx', K3([LB3, KOY3.replace('.primary()', '.rx(0.5).primary()'), MADEN3])], ['s3-ui', K3(['ui.label("baslik", "Nereye?", 120, 14).align("center");', 'ui.color("amber");', KOY3, MADEN3])],
      ['s3-tirnak', K3([LB3.replace('"amber"', 'amber'), KOY3, MADEN3])], ['s3-alti', K3([LB3, 'ui.button("koy", "Köy", 50, 46);', MADEN3])], ['s3-dort', K3(['ui.label("Nereye?", 120, 14).align("center").color("amber");', KOY3, MADEN3])], ['s3-sonra', K3([NOT3], [LB3, KOY3, MADEN3])], ['s3-yazi', K3([LB3.replace('Nereye?', 'Yolculuk'), KOY3, MADEN3])], ['s3-idsiz', K3(['ui.text("Nereye?", 120, 14).align("center").color("amber");', KOY3, MADEN3])], ['s3-idad', K3([LB3.replace('"baslik"', '"başlık"'), KOY3, MADEN3])], ['s3-baslik', K3([KOY3, MADEN3])], ['s3-orta', K3([LB3.replace('120, 14', '100, 14'), KOY3, MADEN3])],
      ['s3-boy', K3([LB3, KOY3.replace('140, 20', '100, 20'), MADEN3])], ['s3-x', K3([LB3, KOY3.replace('50, 46', '60, 46'), MADEN3])], ['s3-tasan', K3([LB3, KOY3, MADEN3.replace('74', '110')])], ['s3-kimlik', K3([LB3, KOY3.replace('"koy", "Köy"', '"Köy", "koy"'), MADEN3])], ['s3-dogru', C3]],
    4: [['s4-bos', DEG(B4, ['70, 164', '70, 166'])], ['s4-ipucu', IPU], ['s4-atla', K4([KUTU4], [KARE])], ['s4-uste', K4([DUG4], [KARE], [])], ['s4-ipucu2', IPU], ['s4-zemin', K4([], CIZ4)], ['s4-sonra', K4([], CIZ4, [KUTU4, DUG4])], ['s4-ters', K4([KUTU4], DEG(CIZ4, ['!==', '===']))], ['s4-boy', K4(['ui.rect(0, 0, 200, 150).color("green");'], CIZ4)], ['s4-renk', K4(['ui.rect(10, 6, 200, 150);'], CIZ4)], ['s4-dogru', C4]],
    5: [['s5-ipucu', [IPU[0]]], ...[['klan', 2], ['tek', 2], ['canta', 2], ['tus', 1], ['tema', 1], ['can', 2], ['enerji', 1]].map(([a, k], i) => ['s5-' + a, [['tasi', i + 1, k]]]), ['s5-dogru', [1, 1, 1, 2, 2, 3, 3].map((k, i) => ['tasi', i + 1, k])]],
    6: [['s6-bos', DEG(B6, [NOT6, '// numara'])], ['s6-liste', K6(['p.send("§eKöy, Maden, Tepe");', DAMGA], NUM6)], ['s6-ipucu', IPU], ['s6-numara', K6(YAZ6, [NOT6])], ['s6-sifir', K6([...LIS6('p.send("§e" + i + ". §f" + yer.ad);'), DAMGA], NUM6)], ['s6-onbir', K6([...LIS6('p.send("§e" + i + 1 + ". §f" + yer.ad);'), DAMGA], NUM6)], ['s6-ipucu2', IPU], ['s6-bir', K6(YAZ6, [...NUM6.slice(0, 9), ...KAR6('Number(mesaj)')])], ['s6-damga', K6(LIS6(), NUM6)], ['s6-cancel', K6(YAZ6, NUM6.filter((x) => x !== IPTAL))], ['s6-kapat', K6(YAZ6, [...NUM6.slice(0, 9), ...BL('if (!git(p, Number(mesaj) - 1))', HATA6)])],
      ['s6-acikmi', K6(YAZ6, [...BL('if (!/^[0-9]+$/.test(mesaj))', 'return;'), '', IPTAL, '', ...KAR6()])], ['s6-erken', K6(YAZ6, [IPTAL, '', ...NUM6.filter((x) => x !== IPTAL)])], ['s6-sure', K6(YAZ6, DEG(NUM6, ['Date.now() - acildi > SURE', '!acildi']))], ['s6-sohbet', K6(YAZ6, [...NUM6.slice(0, 2), ...BL('if (!acildi || Date.now() - acildi > SURE)', 'return;'), '', IPTAL, '', ...KAR6()])], ['s6-yedi', K6(YAZ6, [...NUM6.slice(0, 9), ...BL('if (git(p, Number(mesaj) - 1))', SIL6)])], ['s6-kalsin', K6(YAZ6, [...NUM6.slice(0, 9), ...BL('if (!git(p, Number(mesaj) - 1))', HATA6), '', SIL6])], ['s6-ters', K6(YAZ6, DEG(NUM6, ['acildi > SURE', 'acildi < SURE']))], ['s6-anahtar', K6(YAZ6, DEG(NUM6, ['get("yol."', 'get("menu."']))], ['s6-cyok', K6([...LIS6(), IPTAL, DAMGA], NUM6)], ['s6-gitmedi', K6(YAZ6, [...NUM6.slice(0, 9), ...KAR6('Number(mesaj) + 1')])], ['s6-dogru', C6]],
  },
}));
