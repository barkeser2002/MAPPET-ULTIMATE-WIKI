// 124. ders: katkı ve ödül. Hasar olayından katkı, karşılaştırarak sıralama, önce hak sonra ödeme, dolu çanta, sıraya göre pay, haftalık etiket. Gösterilerin örnekleri: talim kuklası, balkabağı yarışması, fırıncının borç defteri. Biçim: ../OKU.md (panel adımları)
// Arenanın kodu uzun ve altı adımda da var: kurulumlar ders metninden okunur, burada yalnız gösterilerin değişiklikleri durur.
import {readFileSync, readdirSync} from 'node:fs';
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\breturn\b/g, 'ritörn'], [/\bsort\b/g, 'sort'], [/\bfalse\b/g, 'fols'], [/\btrue\b/g, 'tru'], [/Math\.min/g, 'Met min'], [/\breset\b/g, 'riset'], [/\bfilter\b/g, 'filtır'], [/\bforEach\b/g, 'for iiç']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Dersin kendi kurulumları, ortamları ve çözümleri ----
const DK = new URL('../../site/bootcamp/dersler/', import.meta.url), MD = readFileSync(new URL(readdirSync(DK).find((f) => f.endsWith('-katki-ve-odul.md')), DK), 'utf8').replace(/\r/g, ''), BOL = MD.split(/^## /m).slice(1);
const BLK = (n, ad) => new RegExp('```' + ad + '\\n([\\s\\S]*?)\\n```').exec(BOL[n - 1])[1], KUR = (n) => JSON.parse(BLK(n, 'kurulum')), ORT = (n) => JSON.parse(/^ortam: (.*)$/m.exec(BOL[n - 1])[1]);
const AR = 'arena', OD = 'arena/odul', AY = 'arena/ayar', PANEL = [1, 2, 4, 5, 6, 7], BASK = {}, SONK = {}, O = {}, FARK = {};
for (const n of PANEL) {
  BASK[n] = KUR(n); O[n] = ORT(n); FARK[n] = {}; const k = KUR(n), kayit = {...k, scripts: {}};
  // Çözümün her parçası: [eski, yeni]
  for (const ad of Object.keys(k.scripts)) { const v = k.scripts[ad]; Object.defineProperty(kayit.scripts, ad, {get: () => ({replace: (a, f) => { (FARK[n][ad] ??= []).push([a, f()]); return v; }}), set() {}}); }
  new Function('k', 'yap', BLK(n, 'cozum'))(kayit, () => {}); new Function('k', 'yap', BLK(n, 'cozum'))(k, () => {}); SONK[n] = k;
}
const DEG = (s, ...d) => { for (const [a, b] of d) { if (!s.includes(a)) throw new Error('DEG: yok: ' + a); s = s.replace(a, () => b); } return s; }, KDEG = (k, ad, ...d) => ({...k, scripts: {...k.scripts, [ad]: DEG(k.scripts[ad], ...d)}});
const L = (s) => s.replace(/\n$/, '').split('\n'), NO = (s, m) => { const n = L(s).findIndex((x) => x.includes(m)) + 1; if (!n) throw new Error('NO: yok ' + m); return n; };
/** Adımın bir scripti, değişecek yerler yerine başka satırlarla: Y(1, AR, [...]) (sırayla, verilmeyen çözümdeki gibi) */
const Y = (n, ad, ...yeni) => L(FARK[n][ad].reduce((s, [a, b], i) => DEG(s, [a, yeni[i] === undefined ? b : [yeni[i]].flat().map((x) => x + '\n').join('')]), BASK[n].scripts[ad]));
// "Ben göstereyim": yorumlar tek satıra iner, o satırın üstüne çözüm canlı yazılır
const HAZ = (n, ad) => L(FARK[n][ad].reduce((s, [a, b], i) => DEG(s, [a, `    // ${i + 1}\n`]), BASK[n].scripts[ad]));
const CANLI = (n, ad, zlar) => { let l = HAZ(n, ad); const i = [[zlar[0], 'kod', l]]; FARK[n][ad].forEach(([, b], j) => { const no = l.indexOf(`    // ${j + 1}`) + 1, yeni = b.replace(/\n$/, '').replace(/^ {4}/, ''); i.push([zlar[j + 1] ?? zlar[zlar.length - 1], 'degistir', no, `// ${j + 1}`, yeni]); l = l.join('\n').replace(`    // ${j + 1}\n`, () => b).split('\n'); }); return i; };
// ---- Gösterilerin örnekleri ----
const KADI = (o) => ({scripts: Object.fromEntries(Object.entries(o).map(([ad, l]) => [ad, l.join('\n') + '\n']))}), T = (ad, fonksiyon) => [{tur: 'script', siklik: 1, ad, fonksiyon}], M = (l) => l.join('\n') + '\n';
const YAZ1 = 'd.setNumber("hasar", c.getValue("damage"));', EKLE1 = 'd.add("hasar", c.getValue("damage"));', MIN1 = 'd.add("hasar", Math.min(c.getValue("damage"), c.getSubject().getHp()));';
const KUKLA = (is) => ({araclar: ['ayar'], scripts: {talim: M(['// Varlık: hasar aldı', 'function vuruldu(c)', '{', '    var d = c.getServer().getStates();', '', '    ' + is, '    c.getObject().send("§eVuruş yazıldı");', '}'])}, settings: {entity_damaged: T('talim', 'vuruldu')}, npcs: {kukla: {durumlar: {default: {...BASK[1].npcs.gardiyan.durumlar.default, morph: '{Name:"blockbuster.fred",Skin:"b.a:fred/skins/koylu.png"}', enCokCan: 20}}}}, canlilar: [{npc: 'kukla', x: 0.5, z: 11.6}]});
const KABAK = (...ic) => ({scripts: {yarisma: M(['var KILO = [9, 80, 11, 2];', '', 'function main(c)', '{', '    var liste = KILO.slice();', '', ...ic, '', '    c.getSubject().send("§6Kilolar: §f" + liste.join(", "));', '}'])}}), KSIRA = 'liste.sort(function (a, b) { return b - a; });';
const FIRIN = (...ic) => ({araclar: ['ayar'], betik: {'lib/canta': {benzersiz: false}}, scripts: {firin: M(['var canta = require("lib/canta");', '', 'function yazdir(c)', '{', '    c.getServer().getStates().add("ekmek_borcu", 3);', '}', '', '// Oyuncu: giriş yaptı', 'function girdi(c)', '{', '    var p = c.getSubject(),', '        d = c.getServer().getStates(),', '        n = d.getNumber("ekmek_borcu");', '', ...ic, '    p.giveItem(mappet.createItem("minecraft:bread", n));', '    p.send("§6Fırıncı: §f" + n + " ekmek borcum vardı, buyur.");', '}']), 'lib/canta': M(['function yerVar(p)', '{', '    var env = p.getInventory(), i = 0;', '', '    while (i < 36 && !env.getStack(i).isEmpty()) i++;', '', '    return i < 36;', '}', '', 'module.exports = {yerVar: yerVar};'])}, settings: {player_login: T('firin', 'girdi')}, blocks: [{id: 'trigger', x: 2, y: 64, z: 3, ad: 'Fırın', sagYazi: 'Üç ekmek yazdır', sag: T('firin', 'yazdir')}]});
const SIL4 = '    d.reset("ekmek_borcu");', YOK4 = '    if (n <= 0) return;', DOLU5 = '    if (!canta.yerVar(p)) return p.send("§6Fırıncı: §eÇantan dolu, ekmeğin bende dursun.");';
const F0 = FIRIN(), F1 = FIRIN(SIL4), F2 = FIRIN(YOK4, '', SIL4);
const YARIS = KADI({yaris: ['var PAY = [5, 3, 2],', '    KOSAN = ["Ece", "Kaan", "Mert", "Naz"];', '', 'function main(c)', '{', '    KOSAN.forEach(function (ad, i)', '    {', '        c.send("§e" + ad + ": §f" + PAY[i] + " altın");', '    });', '}']});
const BUHAFTA = '    if (h.bas !== haftaBasi()) return c.send("§7Bu haftanın listesi daha boş.");';
const DOLAP = {araclar: ['ayar'], ...KADI({dolap: ['// Listeye bak', 'function bak(c)', '{', '    var h = JSON.parse(defter(c).getString("liste"));', '', '    c.send("§eBu hafta: §f" + h.yemek);', '}', '', '// Listeyi as', 'function yaz(c)', '{', '    var h = {bas: haftaBasi(), yemek: "mantı"};', '', '    defter(c).setString("liste", JSON.stringify(h));', '}', '', '// ---- Hazır parçalar ----', '', 'function defter(c)', '{', '    return c.getServer().getStates();', '}', '', 'function haftaBasi()', '{', '    var t = new Date();', '', '    t.setDate(t.getDate() - (t.getDay() + 6) % 7);', '', '    return t.getDate() + "." + (t.getMonth() + 1);', '}']}), blocks: [{id: 'trigger', x: 2, y: 64, z: 3, ad: 'Liste', sagYazi: 'Listeyi yaz', sag: T('dolap', 'yaz')}, {id: 'trigger', x: -2, y: 64, z: 3, ad: 'Dolap', sagYazi: 'Listeye bak', sag: T('dolap', 'bak')}]};
// Sonuç: bütün ders bitmiş, savaş kısa
const KSONUC = KDEG(KDEG({...SONK[6], scripts: {...SONK[6].scripts, [AY]: SONK[4].scripts[AY]}}, AY, ['odul: 8', 'odul: 40'], ['can: 60', 'can: 72']), 'arena/boss', ['c.scheduleScript(40, function (c2) { saldir(c2, no); });', 'c.scheduleScript(170, function (c2) { saldir(c2, no); });']);
// ---- Dünyalar ----
const OTALIM = {dunya: 'arena', bloklar: [['wool', 0, 64, 12, 14], ['wool', 0, 65, 12, 14], ['wool', 0, 66, 12, 14]], varliklar: [], taze: true, gercekHasar: true, hasarSayisi: true, elde: 'diamond_sword', konum: [0.5, 9], kontrol: [['dovus', 'kukla', 'Kuklaya vur'], ['acit', 'fall', 3, 'Yüksekten düş']], defterGoster: true};
const OSONUC = {...O[6], can: 40, enCok: 40, kontrol: [...O[6].kontrol, ['sonra', 80, '4 saniye geç'], ['sonra', 160, '8 saniye geç']], oyuncular: [...O[6].oyuncular].reverse().map((x, i) => ({...x, elde: 'iron_sword', savasci: {...x.savasci, ara: i ? 20 : 40}}))}; // Atlama düğmeleri: savaşın süresi oynatma hızına bağlı kalmasın
const OKABAK = {kontrol: ['f6', 'sohbet'], varliklar: []}, OFIRIN = {taze: true, varliklar: [['villager', -0.4, 4.4, {yaw: 170}]], kontrol: ['blok:0', 'giris', ['doldur', 'Çantanı doldur'], ['bosalt', 'Bir göz boşalt']], defterGoster: true}, ODOLAP = {taze: true, bloklar: [['quartz_block', 0, 64, 5], ['quartz_block', 0, 65, 5], ['quartz_block', 0, 66, 5]], varliklar: [], kontrol: ['blok:0', 'blok:1', ['hafta', 'Gelecek hafta']], defterGoster: true};
// ---- Tahta ----
const D3 = (ad, x1, y1, z1, x2, y2, z2) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([ad, x, y, z]); return l; };
const LAMBA = [['air', 2, 65, 4], ['air', 2, 66, 4]], DIREK = [['air', 2, 64, 4], ...LAMBA]; // Çayır yolunun kenarındaki lamba kişileri kapatmasın
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), KUTU = (x, y, boy, ad, r, an, deger, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...o});
const KAGIT = (x, y, w, baslik, isler, an, son) => ({t: 'kagit', x, y, w, baslik, gir: an, goster: an, ...(son ? {gizle: son} : {}), isler}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, bak: [[0, 0.5, 1.2, 0, 6]], ...o});
const KIM = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o}), OYNAYAN = (ad, x, z, o) => ({tur: 'player', ad, x, z, yon: 180, ...o}), ESYA = (el, x, y, z, o) => ({tur: 'item', el, x, y, z, ...o});
// ---- Kurulumun JSON yazısındaki yerler ----
const Q = '\\\\"', NL = '(?:\\\\n|\\s)*', G = '(?:[^"\\\\]|\\\\.)*', IN = (ad, x) => `"${ad}":"${G}${x}`;
// ---- Kısa yollar ----
const ZA = (z, k) => { const m = /^(.*?)([+-]\d+)?$/.exec(z), t = +(m[2] ?? 0) + k; return m[1] + (t ? (t > 0 ? '+' : '') + t : ''); }, ARD = (z, ara, ...yol) => yol.map((y, i) => [ZA(z, i * ara), 'panelbas', y]);
const IS = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], KUT = ['@0', 'kutla', 'oyun'], ED = (z) => [[z, 'fare', 'editor']], SOH = (z) => [z, 'fare', 'sohbet'], DEFT = (z) => [z, 'fare', 'defter'], OY = (z) => [z, 'fare', 'oyun'], KAR = (z) => [z, 'panelbas', 'kaydet'], KOS = (z) => [[z, 'panelkapat'], [ZA(z, 26), 'panelbas', 'f6']];
const VUR = 'dovus/kukla', VURB = 'dovus/gardiyan,yardimci', YAZDIR = 'blok/0', GIR = 'giris', KA = 'kayit/arena', KO = 'kayit/arena/odul', ACIK = {acik: true}, SON = {kod: '^$'};

// ---- Gerçek sayfada denenecek yanlışlar ----
const YZ = (yol, l) => [['bas', yol], ['kod', l], ['bas', 'kaydet']], K_ = (l) => [['kod', l], ['bas', 'kaydet']], IPU = [['ipucu']];
const EL1 = '    if (!p || !p.isPlayer() || !B.benim(c, boss) || !U.icinde(c, p)) return;', YOL1 = '    O.yaz(c, p, Math.min(c.getValue("damage"), boss.getHp()));', SAT1 = '    if (!tablo[kimlik]) tablo[kimlik] = {ad: p.getName(), hasar: 0};', EK1 = '    tablo[kimlik].hasar += hasar;', KOY1 = '    defter(c).setString("arena_katki", JSON.stringify(tablo));';
const SR2 = '    liste.sort(function (a, b) { return b.hasar - a.hasar; });', SZ2 = '    return liste.filter(function (s) { return s.hasar >= toplam * AYAR.odul.enAz; });', S2 = (sort, suz = SZ2) => K_(Y(2, OD, [sort, ''], suz));
const VER4 = '    p.giveItem(mappet.createItem(AYAR.odul.esya, n));', MSJ4 = '    p.send("§6+" + n + " altın külçe");', RES4 = '    defter(c).reset(ad);', NYOK = '    if (n <= 0) return;';
const GEZ5 = (son, ic = 'if (env.getStack(i).isEmpty()) return true;', sinir = 36) => [`    for (i = 0; i < ${sinir}; i++)`, '    {', '        ' + ic, '    }', '', '    return ' + son + ';'], SOR5 = (sart, ...ic) => [`    if (${sart})`, '    {', ...ic.map((x) => '        ' + x), '    }', ''], HAB5 = 'p.send("§eÖdülün saklandı. Çantanda yer aç, kapı taşına tıkla.");', CAN5 = 'p.getHp() <= 0 || !bosYer(p)', S5 = (gez, sor) => K_(Y(5, OD, gez, sor));
const D6 = (pay, liste = 'sirala(c)') => ['    var liste = ' + liste + ',', '        o = AYAR.odul;', '', '    liste.forEach(function (s, i)', '    {', `        defter(c).add("odul_" + s.kimlik, ${pay});`, '    });', ''], S6 = (...l) => YZ(KO, Y(6, OD, ...l)), A6 = (...l) => YZ(KA, Y(6, AR, l));
const H7 = '    if (!h || h.bas !== pazartesi()) return {bas: pazartesi(), tablo: {}};', H70 = '    return h || {bas: pazartesi(), tablo: {}};', T7 = (...ic) => ['    liste.forEach(function (s)', '    {', ...ic.map((x) => '        ' + x), '    });', ''], AC7 = 'if (!h.tablo[s.kimlik]) h.tablo[s.kimlik] = {ad: s.ad, hasar: 0};', EK7 = 'h.tablo[s.kimlik].hasar += s.hasar;', S7 = (h, t) => YZ(KO, Y(7, OD, h, t));
const DENE = {
  1: [
    ['k1-eleme', IPU], ['s1-yolla', K_(Y(1, AR, [EL1, '']))], ['k1-yolla', IPU], ['s1-geri', YZ(KA, Y(1, AR, [EL1, '', '    O.yaz(c, p, c.getValue("damage"));']))], ['k1-min', IPU],
    ['s1-kimlik', YZ(KO, Y(1, OD, ['    kimlik = p.getName();', SAT1, EK1, KOY1]))], ['s1-ustune', K_(Y(1, OD, [SAT1, '    tablo[kimlik].hasar = hasar;', KOY1]))], ['s1-sifir', K_(Y(1, OD, ['    if (!tablo[kimlik]) tablo[kimlik] = {ad: p.getName()};', EK1, KOY1]))], ['s1-yoksa', K_(Y(1, OD, [EK1, KOY1]))], ['s1-min', K_(Y(1, OD))],
    ['s1-iceride', YZ(KA, Y(1, AR, ['    if (!p || !p.isPlayer() || !B.benim(c, boss)) return;', '', YOL1]))], ['s1-boss', K_(Y(1, AR, ['    if (!p || !p.isPlayer() || !U.icinde(c, p)) return;', '', YOL1]))], ['s1-null', K_(Y(1, AR, ['    if (!B.benim(c, boss) || !U.icinde(c, p)) return;', '', YOL1]))], ['s1-kapali', K_(Y(1, AR, ['    if (!p || !p.isPlayer() || B.benim(c, boss) || !U.icinde(c, p)) return;', '', YOL1]))], ['s1-dogru', K_(Y(1, AR))],
  ],
  2: [
    ['k2-diz', IPU], ['s2-diz', K_(Y(2, OD, ''))], ['s2-yazi', S2('    liste.sort();')], ['k2-nasil', IPU], ['s2-ters', S2('    liste.sort(function (a, b) { return a.hasar - b.hasar; });')], ['s2-alan', S2('    liste.sort(function (a, b) { return b - a; });')], ['s2-buyuk', S2('    liste.sort(function (a, b) { return b.hasar > a.hasar; });')], ['s2-donus', S2('    liste.sort(function (a, b) { b.hasar - a.hasar; });')],
    ['s2-suz', S2(SR2, '    return liste;')], ['k2-suz', IPU], ['s2-atama', S2(SR2, ['    liste.filter(function (s) { return s.hasar >= toplam * AYAR.odul.enAz; });', '', '    return liste;'])], ['s2-oran', S2(SR2, '    return liste.filter(function (s) { return s.hasar >= AYAR.odul.enAz; });')], ['s2-isaret', S2(SR2, '    return liste.filter(function (s) { return s.hasar < toplam * AYAR.odul.enAz; });')], ['s2-tablo', S2(SR2, '    return liste.filter(function (s) { return s.hasar >= toplam * 0.05; });')], ['parantez', S2(SR2, '    return liste.filter(function (s) { return s.hasar >= toplam * AYAR.odul.enAz; };')], ['s2-dogru', S2(SR2)],
  ],
  3: [['s3-tick', 0], ['s3-gorunur', 1], ['s3-iki', 3], ['s3-ipucu', IPU], ['s3-dogru', 2]],
  4: [
    ['k4-yok', IPU], ['s4-ver', K_(Y(4, OD, [NYOK, '']))], ['s4-ters', K_(Y(4, OD, ['    if (n > 0) return;', RES4, VER4, MSJ4]))], ['s4-erken', K_(Y(4, OD, [NYOK, RES4, '    n = defter(c).getNumber(ad);', VER4, MSJ4]))], ['s4-hic', K_(Y(4, OD, [NYOK, RES4, '    p.giveItem(mappet.createItem("gold", n));', MSJ4]))], ['s4-sil', K_(Y(4, OD, [NYOK, VER4, MSJ4]))], ['k4-sil', IPU],
    ['s4-girdi', K_(Y(4, OD, [RES4, VER4, MSJ4]))], ['s4-kisi', YZ(KA, Y(4, AR, ['    O.ode(c);']))], ['s4-yok', K_(Y(4, AR))], ['s4-dogru', YZ(KO, Y(4, OD))],
  ],
  5: [
    ['k5-gez', IPU], ['s5-gez', S5(['', '    return true;'])], ['s5-sor', S5(GEZ5('false'), [''])], ['k5-sor', IPU], ['s5-eski', S5(GEZ5('true'), SOR5(CAN5, HAB5, 'return;'))], ['s5-iceride', S5(['    for (i = 0; i < 36; i++)', '    {', '        if (env.getStack(i).isEmpty()) return true;', '', '        return false;', '    }'], SOR5(CAN5, HAB5, 'return;'))], ['s5-unlem', S5(GEZ5('false'), SOR5('bosYer(p)', HAB5, 'return;'))], ['s5-cik', S5(GEZ5('false'), SOR5(CAN5, HAB5))],
    ['s5-sira', K_(L(DEG(BASK[5].scripts[OD], [FARK[5][OD][0][0], FARK[5][OD][0][1]], ['    // Çanta doluysa haber ver ve çık. Satır defterde kalsın.\n\n    defter(c).reset(ad);\n', '    defter(c).reset(ad);\n\n    if (!bosYer(p)) return p.send("§eÇantan dolu.");\n'])))], ['s5-dokuz', S5(GEZ5('false', undefined, 9), SOR5(CAN5, 'return;'))], ['s5-sessiz', S5(GEZ5('false'), SOR5(CAN5, 'return;'))], ['k5-haber', IPU], ['s5-olu', S5(GEZ5('false'), SOR5('!bosYer(p)', HAB5, 'return;'))], ['s5-reset', K_(Y(5, OD).filter((x) => x !== RES4))], ['s5-dogru', K_(Y(5, OD))],
  ],
  6: [
    ['k6-liste', IPU], ['s6-yaz', S6(['    var liste = sirala(c);', ''])], ['k6-yaz', IPU], ['s6-cagir', S6(D6('o.sira[i]'))], ['k6-herkes', IPU], ['s6-ode', A6('    O.dagit(c);')], ['s6-once', A6('    O.odeHerkese(c);', '    O.dagit(c);')], ['s6-herkes', A6('    O.dagit(c);', '    O.odeHerkese(c);')],
    ['s6-birinci', S6(['    var liste = sirala(c);', '', '    if (liste.length) defter(c).add("odul_" + liste[0].kimlik, 5);', ''])], ['s6-ayni', S6(D6('o.herkes'))], ['s6-kayma', S6(D6('o.sira[i + 1] || o.herkes'))], ['s6-sirala', S6(D6('o.sira[i] || o.herkes', 'diz(katki(c))'))], ['s6-hic', S6(D6('o.sira[i] || o.herkes').map((x) => x.replace('"odul_"', '"hak_"')))], ['s6-dogru', S6()],
  ],
  7: [
    ['k7-hafta', IPU], ['s7-doldur', S7([H7, '', '    return h;'], [''])], ['k7-satir', IPU], ['s7-cagir', S7(H70, T7('h.tablo[s.kimlik] = {ad: s.ad, hasar: s.hasar};'))], ['s7-ekle', YZ(KA, Y(7, AR))], ['s7-sifir', S7(H70, T7('if (!h.tablo[s.kimlik]) h.tablo[s.kimlik] = {ad: s.ad};', EK7))], ['s7-yoksa', S7([H7, '', '    return h;'], T7(EK7))], ['s7-eski', S7(H70, T7(AC7, EK7))], ['s7-ters', S7([H7.replace('!==', '==='), '', '    return h;'], T7(AC7, EK7))], ['s7-donus', S7([H7], T7(AC7, EK7))], ['s7-dogru', S7()],
  ],
};

export default ders(oku({
  slug: 'katki-ve-odul', no: 124, seviye: 'zor', baslik: 'Katkı ve ödül',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 6, kurulum: KSONUC, ortam: OSONUC, duzen: 'oyun', on: 1.6, art: 0.8, c: [
      ['Arenaya üç kişi giriyoruz. Ben, Ece ve Kaan.', null, 1.2],
      ['Herkes boss’a vuruyor. Derken Kaan oyundan çıktı!', null, 4.8],
      ['Boss düştü! Kim ne kadar vurduysa listede yazıyor.', null, 0.6],
      ['Kaan’ın payı kaybolmadı, defterde bekliyor.', null, 0.4],
      ['Geri geldi ve altınını aldı! Bu derste kimsenin emeği boşa gitmeyecek.', null, 0.2],
    ], i: [['@0:arenaya', 'panelbas', YAZDIR], ['@0:ece', 'kamera', {x: 0.5, z: 6.9, yon: 0, egim: 4}, 0.05, {x: 0.5, z: 6.9, yon: 0, egim: 4}], ['@0:ece', 'panelbas', 'kapi/Ece/0'], ['@0:kaan', 'panelbas', 'kapi/Kaan/0'], ['@0!+12', 'panelbas', 'sonra/80'], ['@1-6', 'kamera', {x: 0.5, z: 10.4, yon: 0, egim: 4}, 1, {x: 0.5, z: 6.9, yon: 0, egim: 4}], ...ARD('@1+4', 34, VURB, VURB, VURB), ['@1!+14', 'panelbas', 'cik/Kaan'], ...ARD('@1!+36', 32, VURB, VURB, VURB), ['@1!+130', 'panelbas', 'sonra/160'], ['@3', 'panelbas', 'ui-kapat'], DEFT('@3:defterde'), ['@3:defterde', 'isaret', 'defter', '@3!'], ['@4', 'panelbas', 'gir/Kaan'], ['@4:altınını', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: F0, duzen: 'tahta', on: 0.7, art: 0.4, c: [
      'Boss üç aşamasıyla dövüşüyor. Ama yenince kimsenin eline bir şey geçmiyor.',
      'Bugün emeği sayacak, sıralayacak ve altını kaybolmadan sahibine ulaştıracağız.',
    ], perde: {gorsel: GIRIS(124, 'Zor', 'Katkı ve ödül', [['Kim ne kadar vurdu?', '@1:emeği'], ['Kim önde?', '@1:sıralayacak'], ['Hakkı yaz, sonra öde', '@1:altını'], ['Çanta doluysa beklet', '@1:ulaştıracağız']])}},
    {ad: 'pasta', kisim: 'anlat', bolum: 'Son çileği koyan', gosteri: true, adim: 1, kurulum: F0, duzen: 'tahta', on: 0.5, art: 0.7, c: [
      'Dört arkadaş pasta yaptınız. Biri unu taşıdı, biri çırptı, biri pişirdi, biri de son çileği koydu.',
      'Pasta yalnız çileği koyana verilse, ertesi gün kimse un taşımaz.',
      'Boss’ta da böyle. Ödül son vuranınsa herkes uzakta bekler, takım oyunu biter.',
    ], perde: {gorsel: [
      OYUN(100, 50, 1720, 760, 'Mutfak', {gizle: '@2-4', ek: [[0, [...D3('planks', -2, 64, 4, 2, 64, 4), ...LAMBA]]], bak: [[0, 0.5, 2, 0, 12, 2.2]], canlilar: [
        KIM('Un', 4, 6, {bas: '@0:unu', bit: '@1:ertesi+4', salla: ['@0:taşıdı']}), KIM('Çırpma', 1.8, 6.2, {bas: '@0:çırptı', bit: '@1:gün+4', salla: ['@0:çırptı+8']}), KIM('Fırın', -0.8, 6.2, {bas: '@0:pişirdi', bit: '@1:kimse+4', salla: ['@0:pişirdi+8']}), KIM('Çilek', -3, 6, {bas: '@0:son', salla: ['@0:çileği', '@1:çileği'], unlem: '@1:verilse'}),
        ESYA('cake', 0.5, 65.1, 4.5, {bas: '@0:pasta'})]}),
      B(0, 1920, 850, 'Dört kişinin de emeği var', 110, 'yesil', '@0:pasta', '@1-4'), B(0, 1920, 850, 'Ertesi gün kimse gelmez', 110, 'pembe', '@1:ertesi', '@2-4'),
      OYUN(100, 50, 1720, 760, 'Arena', {gir: '@2', goster: '@2', ek: [[0, DIREK]], bak: [[0, 0.5, 1.4, 0, 8, 2.2]], canlilar: [{tur: 'villager_golem', ad: 'Gardiyan', x: 0.5, z: 8, yon: 180}, OYNAYAN('Ece', 4.8, 6.2, {yon: 100, el: 'iron_sword', unlem: '@2:bekler'}), OYNAYAN('Kaan', -3.8, 6.2, {yon: -100, el: 'stone_sword', unlem: '@2:bekler+6'}), OYNAYAN('Mert', -1.9, 8.4, {yon: -80, el: 'iron_sword'})]}),
      B(0, 1920, 850, 'Herkesin emeği sayılsın', 110, 'yesil', '@2:takım'),
    ]}},
    // ---- 1: katkı ----
    {ad: 'kukla', bolum: 'Kim ne kadar vurdu?', gosteri: true, adim: 1, kurulum: KUKLA(YAZ1), ortam: OTALIM, duzen: 'oyun', on: 0.4, art: 0.5, c: [
      'Talim kuklasına vuruyorum. Hasar olayı her vuruşu deftere yazıyor.',
      ['Üç vuruş yaptım, defterde hâlâ yedi var. Yeni gelen eskisinin üstüne yazıyor.', null, 0.2],
    ], i: [['@0:vuruyorum', 'panelbas', VUR], DEFT('@0:deftere'), ['@0!', 'panelbas', VUR], ['@0!+24', 'panelbas', VUR], DEFT('@1:defterde')]},
    {ad: 'kukla2', gosteri: true, adim: 1, kurulum: KUKLA(YAZ1), panel: 'scripts/talim', ortam: {...OTALIM, sira: 2}, duzen: 'esit', on: 0.3, art: 0.5, c: [
      ['Yazmak yerine ekletiyorum ve kaydediyorum.', null, 0.2],
      'Şimdi büyüyor. Yedi, on dört, yirmi bir!',
      ['Ama kuklanın yalnız yirmi canı vardı. Olmayan cana vurulmaz.', null, 0.2],
    ], i: [['@0:ekletiyorum', 'degistir', 6, 'setNumber', 'add'], KAR('@0:kaydediyorum'), ...ARD('@1:yedi', 26, VUR, VUR, VUR), DEFT('@2')]},
    {ad: 'kukla3', gosteri: true, adim: 1, kurulum: KUKLA(EKLE1), panel: 'scripts/talim', ortam: {...OTALIM, sira: 3}, duzen: 'esit', on: 0.3, art: 0.5, c: [
      ['Vuruşla kalan candan küçük olanı alıyorum. Olay can düşmeden geldiği için, kalan can hâlâ okunur.', null, 0.2],
      'Üç kez daha vuruyorum.',
      ['Bu kez tam yirmi. Peki beni kimse vurmadan canım yanarsa?', null, 0.2],
      ['Düştüm ve script durdu. Çünkü vuran yok, eline boş geldi!', null, 0.3],
    ], i: [['@0:küçük', 'degistir', 6, 'c.getValue("damage")', 'Math.min(c.getValue("damage"), c.getSubject().getHp())'], KAR('@0!'), ...ARD('@1', 26, VUR, VUR, VUR), DEFT('@2:tam'), ['@2!', 'panelbas', 'acit/fall/3'], SOH('@3:script')]},
    {ad: 'eleme', gosteri: true, adim: 1, kurulum: F0, duzen: 'tahta', on: 0.4, art: 0.7, c: [
      'Bu olay dünyadaki her hasarda çalışır. Kapıya dört soru koyarız. Vuran var mı, oyuncu mu, vurulan bizim boss mu, vuran bu savaşta mı?',
      'Sırası da önemli. Kimse yokken, ona oyuncu musun diye sorulmaz.',
      'Geçenin hasarı, kimlik numarasının satırına eklenir. Oyuncunun adı değişebilir, kimliği değişmez.',
    ], perde: {gorsel: [
      KAGIT(360, 60, 1200, 'Kapıdaki dört soru', [['Vuran var mı?', '@0:var'], ['Oyuncu mu?', '@0:oyuncu'], ['Vurulan bizim boss mu?', '@0:bizim'], ['Vuran bu savaşta mı?', '@0:savaşta']], '@0:kapıya', '@2-4'), B(0, 1920, 90, 'Her hasar', 170, 'pembe', 4, '@0:kapıya-4', {alt: 'koyun, zombi, düşme, ateş, boss', altAn: 14}),
      B(0, 1920, 680, 'İlk soru hep: biri var mı?', 100, 'sari', '@1:kimse', '@2-4'),
      KAGIT(260, 60, 1400, 'Katkı tablosu', [['a91f-07c2    Ece, 12 hasar', '@2:kimlik'], ['5e30-b1d8    Kaan, 7 hasar', '@2:satırına']], '@2'), B(0, 1920, 520, 'Anahtar kimliktir, ad değil', 110, 'yesil', '@2:kimliği'),
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Ana scriptte dört elemeyi yap, geçenin hasarını ödül scriptine yolla.',
      'Sonra ödül scriptinde satır yoksa aç, hasarı ekle ve tabloyu deftere geri yaz.',
    ], i: [['@0:elemeyi', 'fare', 'editor'], ...IS('@1:ödül', KO)]},
    // ---- 2: sıralama ----
    {ad: 'kabak', bolum: 'Kim önde?', gosteri: true, adim: 2, kurulum: KABAK('    liste.sort();'), panel: 'scripts/yarisma', ortam: OKABAK, duzen: 'esit', on: 0.5, art: 0.4, c: [
      'Balkabağı yarışmasında kiloları sıralatıyorum.',
      ['On bir, iki, seksen, dokuz! Çünkü sort tek başına sayıyı yazı sanır ve ilk rakama bakar.', null, 0.3],
      ['Nasıl karşılaştıracağını söylüyorum. Çıkarma artı verirse ikincisi öne geçer.', null, 0.2],
      ['Şimdi en ağır kabak başta!', null, 0.3],
    ], i: [['@0:sıralatıyorum', 'fare', '7:sort()'], ...KOS('@0!'), SOH('@1:seksen'), ['@2', 'panelac', 'scripts/yarisma'], ['@2:karşılaştıracağını', 'degistir', 7, 'sort()', 'sort(function (a, b) { return b - a; })'], ...KOS('@2!'), SOH('@3:ağır')]},
    {ad: 'kabak2', gosteri: true, adim: 2, kurulum: KABAK('    ' + KSIRA), panel: 'scripts/yarisma', ortam: OKABAK, duzen: 'esit', on: 0.3, art: 0.5, c: [
      ['İki kiloluk kabak yarışmaya sayılmasın. Sınırı sabit bir sayı değil, toplamın yüzde beşi yapıyorum.', null, 0.2],
      ['Seksen, on bir, dokuz. Küçük kabak listeden çıktı.', null, 0.3],
    ], i: [['@0', 'fare', '7:liste'], ['@0:sınırı', 'ekle', 7, '    liste = liste.filter(function (k) { return k >= 102 * 0.05; });'], ...KOS('@0!'), SOH('@1:seksen')]},
    {ad: 'oran', gosteri: true, adim: 2, kurulum: KABAK('    ' + KSIRA), duzen: 'tahta', on: 0.4, art: 0.6, c: [
      'Neden oran? Yüz altmış canlı boss’ta yirmi hasar güzel bir paydır. Dört yüz canlı boss’ta ise aynı yirmi, ancak sınırdadır.',
    ], perde: {gorsel: [
      OYUN(100, 50, 1720, 560, 'Aynı yirmi hasar', {gir: 2, ek: [[0, DIREK]], bak: [[0, 0.5, 2.6, 0, 8, 2]], canlilar: [{tur: 'villager_golem', ad: '160 can', x: 3.2, z: 7, yon: 180, bas: '@0:yüz'}, {tur: 'villager_golem', ad: '400 can', x: -2.2, z: 7, yon: 180, bas: '@0:dört'}, OYNAYAN('Kaan', 0.5, 6, {yon: 0, el: 'stone_sword', salla: ['@0:hasar', '@0:aynı']})]}),
      B(0, 1920, 650, '160 candan 20: yüzde 12', 110, 'yesil', '@0:yirmi'), B(0, 1920, 830, '400 candan 20: yüzde 5', 110, 'pembe', '@0:yirmi#2'),
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Listeyi çok vurandan az vurana diz. Payı sınırın altında kalanı çıkar, sınırı da ayar tablosundan oku.',
    ], i: [['@0:diz', 'fare', `${NO(BASK[2].scripts[OD], '// 1. Çok')}:// 1. Çok`], ['@0:payı', 'fare', `${NO(BASK[2].scripts[OD], '// 2. Payı')}:// 2. Payı`], ['@0:ayar', 'fare', 'gorev']]},
    // ---- 3: hak ----
    {ad: 'borc', bolum: 'Borç defteri', gosteri: true, adim: 3, kurulum: F0, duzen: 'tahta', on: 0.5, art: 0.7, c: [
      'Fırında ekmek kalmamış. Fırıncı deftere yazdı: Ece’ye üç ekmek borcum var.',
      'Dükkân kapandı, açıldı, Ece ertesi gün geldi. Satır hâlâ oradaydı. Fırıncı üstünü çizdi ve ekmeği verdi.',
      'Altını da böyle veriyoruz. Deftere yazılan borcun adı hak olsun.',
    ], perde: {gorsel: [
      OYUN(100, 50, 1000, 780, 'Fırın', {ek: [[0, [...D3('planks', -1, 64, 5, 2, 64, 5), ...D3('stonebrick', -4, 64, 8, 5, 67, 8), ...D3('furnace', -1, 64, 7, 0, 65, 7)]]], bak: [[0, 0.5, 0.6, 0, 8, 2.2]], canlilar: [KIM('Fırıncı', 0.6, 6.4, {el: 'writable_book', salla: ['@0:yazdı', '@1:çizdi']}), OYNAYAN('Ece', -2.6, 5, {yon: -100, bas: '@1:ece', unlem: '@1:satır', salla: ['@1:verdi']}), ESYA('bread', 0, 65.1, 5.4, {bas: '@1:ekmeği'})]}),
      KAGIT(1140, 90, 680, 'Borç defteri', [['Ece: 3 ekmek', '@0:üç']], '@0:deftere', '@1:üstünü'), KAGIT(1140, 90, 680, 'Borç defteri', [], '@1:üstünü', '@2-4'), KAGIT(1140, 90, 680, 'Haklar', [['Ece: 3 altın', '@2:deftere'], ['Kaan: 2 altın', '@2:borcun']], '@2'),
      B(0, 1920, 880, 'Dükkân kapansa da satır durur', 96, 'sari', '@1:satır', '@2-4'), B(0, 1920, 880, 'Hak: deftere yazılan borç', 100, 'yesil', '@2:hak'),
    ]}},
    {ad: 'soru', soru: 3, duzen: 'soru', c: ['Kısa bir soru. Hakkı neden önce yazıyor, altını sonra veriyoruz?']},
    // ---- 4: ödemek ----
    {ad: 'firin', bolum: 'Çıkıp gidenin altını', gosteri: true, adim: 4, kurulum: F0, ortam: OFIRIN, duzen: 'oyun', on: 0.4, art: 0.5, c: [
      'Şimdi o fırını kuralım. Üç ekmek yazdırdım. Çıkıp girince fırıncı borcunu ödedi.',
      ['Bir daha giriyorum. Üç ekmek daha! Satırı kimse silmemiş, her girişte yeniden ödüyor.', null, 0.2],
    ], i: [['@0:üç', 'panelbas', YAZDIR], DEFT('@0:yazdırdım'), ['@0:girince', 'panelbas', GIR], SOH('@0:borcunu'), ['@1:giriyorum', 'panelbas', GIR], ['@1:ekmek', 'fare', 'hotbar'], DEFT('@1:satırı')]},
    {ad: 'firin2', gosteri: true, adim: 4, kurulum: F0, panel: 'scripts/firin', ortam: {...OFIRIN, sira: 2}, duzen: 'esit', on: 0.3, art: 0.5, c: [
      ['Satırı siliyorum, hem de ekmekten önce. Arada bir hata çıkarsa borç iki kez ödenmesin.', null, 0.2],
      'Kaydedip yazdırıyorum ve iki kez giriyorum.',
      ['İkincisinde sıfır ekmek veriyor. Borç yoksa hiç konuşmasın.', null, 0.3],
    ], i: [['@0', 'fare', '15:p.giveItem'], ['@0:siliyorum', 'ekle', 14, SIL4], KAR('@0!'), ['@1', 'panelkapat'], ['@1:yazdırıyorum', 'panelbas', YAZDIR], ['@1:iki', 'panelbas', GIR], ['@1:iki+36', 'panelbas', GIR], SOH('@2:sıfır'), ['@2:borç', 'panelac', 'scripts/firin'], ['@2!-6', 'ekle', 14, YOK4], KAR('@2!+4')]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Öde fonksiyonunda hak yoksa çık. Varsa satırı sil, sonra altını ver.',
      'Ana scriptte de, giren oyuncuya bekleyen hakkını ödet.',
    ], i: [['@0:öde', 'fare', `${NO(BASK[4].scripts[OD], '// Hak yoksa')}:// Hak yoksa`], ...IS('@1:ana', KA)]},
    // ---- 5: çanta dolu ----
    {ad: 'dolu', bolum: 'Çanta dolu', gosteri: true, adim: 5, kurulum: F2, ortam: {...OFIRIN, sira: 3}, duzen: 'oyun', on: 0.4, art: 0.5, c: [
      'Çantamı ağzına kadar taş dolduruyorum. Üç ekmek yazdırıp giriyorum.',
      ['Ekmekler yere düştü! Kalabalıkta onu, yakında duran biri kapar.', null, 0.3],
    ], i: [['@0:ağzına', 'panelbas', 'doldur'], ['@0:üç', 'panelbas', YAZDIR], ['@0:giriyorum', 'panelbas', GIR], ['@0!', 'kamera', {x: 0.5, z: -1.6, egim: 36}, 0.8], OY('@1:yere')]},
    {ad: 'dolu2', gosteri: true, adim: 5, kurulum: F2, panel: 'scripts/firin', ortam: {...OFIRIN, sira: 4}, duzen: 'esit', on: 0.3, art: 0.6, c: [
      ['Satırı silmeden önce çantaya bakıyorum. Yer yoksa haber ver ve çık, satır dursun.', null, 0.2],
      'Aynısını yapıyorum. Taş, borç, giriş.',
      ['Borç defterde kaldı. Bir göz boşaltıp yeniden giriyorum, ekmekler geldi!', null, 0.3],
    ], i: [['@0', 'fare', '15:if (n'], ['@0:çantaya', 'ekle', 15, DOLU5], KAR('@0!'), ['@1', 'panelkapat'], ['@1:taş', 'panelbas', 'doldur'], ['@1:borç', 'panelbas', YAZDIR], ['@1!', 'panelbas', GIR], DEFT('@2'), ['@2:boşaltıp', 'panelbas', 'bosalt'], ['@2:giriyorum', 'panelbas', GIR], ['@2:geldi', 'kutla', 'oyun']]},
    {ad: 'gozler', gosteri: true, adim: 5, kurulum: F2, duzen: 'tahta', on: 0.4, art: 0.7, c: [
      'Çantanda otuz altı göz var. Dokuzu elindeki çubukta, gerisi yukarıda.',
      'Boş bir göz gördüğün an evet dersin. Hayır demek için ise sonuncuya kadar bakman gerekir.',
    ], perde: {gorsel: [
      {t: 'kod', x: 400, y: 50, w: 1120, punto: 92, r: 'mavi', an: 4, satirlar: ['■ ■ ■ ■ ■ ■ ■ ■ ■', '■ ■ ■ ■ ■ ■ ■ ■ ■', '■ ■ □ ■ ■ ■ ■ ■ ■']}, {t: 'kod', x: 400, y: 590, w: 1120, punto: 92, r: 'sari', an: '@0:dokuzu', satirlar: ['■ ■ ■ ■ ■ ■ ■ ■ ■']},
      B(0, 1920, 850, 'Çubuk 0-8, çanta 9-35', 110, 'sari', '@0:gerisi', '@1-4'), B(0, 1920, 850, 'Boş göz var: hemen evet', 110, 'yesil', '@1:boş', '@1:hayır-4'), B(0, 1920, 850, 'Hayır: hepsine baktın', 110, 'pembe', '@1:hayır'),
    ]}},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Çantanın bütün gözlerine bak. Yer yoksa ya da oyuncunun canı sıfırsa haber ver, çık, satırı silme.',
    ], i: [['@0:gözlerine', 'fare', `${NO(BASK[5].scripts[OD], "// 0'dan")}:// 0`], ['@0:haber', 'fare', `${NO(BASK[5].scripts[OD], '// Çanta doluysa')}:// Çanta`]]},
    // ---- 6: paylar ----
    {ad: 'yaris', bolum: 'Görev: herkes payını alsın', gosteri: true, adim: 6, kurulum: YARIS, panel: 'scripts/yaris', ortam: OKABAK, duzen: 'esit', on: 0.5, art: 0.5, c: [
      'Koşuda dört kişi var, ödül tablosunda ise üç sayı.',
      ['Naz’a boş bir şey düştü! Tabloda dördüncü sayı yok.', null, 0.3],
      ['Yanına iki dik çizgi ve bir yazıyorum. Soldaki yoksa sağdaki kullanılır.', null, 0.2],
      ['Artık Naz da bir altın alıyor.', null, 0.3],
    ], i: [['@0:tablosunda', 'fare', '1:[5, 3, 2]'], ...KOS('@0!'), SOH('@1'), ['@2', 'panelac', 'scripts/yaris'], ['@2:yanına', 'degistir', 8, 'PAY[i]', '(PAY[i] || 1)'], ...KOS('@2!'), SOH('@3')]},
    {ad: 'kursu', gosteri: true, adim: 6, kurulum: F2, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Şimdi paylar gerçek oluyor. Birinciye beş, ikinciye üç, üçüncüye iki altın.',
      'Dördüncünün sayısı yok, boş gelir. O zaman herkes sayısı kullanılır, o da bir.',
      'Ana scriptte de sıra önemli. Hakları yaz, sonra öde. Ters olursa boş defterden ödersin.',
    ], perde: {gorsel: [
      KUTU(130, 70, 340, 'birinci', 'sari', 4, [['@0:beş', '5']]), KUTU(560, 70, 340, 'ikinci', 'mavi', 8, [['@0:üç', '3']]), KUTU(990, 70, 340, 'üçüncü', 'turuncu', 12, [['@0:iki', '2']]), KUTU(1420, 70, 340, 'dördüncü', 'pembe', '@1', [['@1:boş', 'yok'], ['@1:bir', '1']]),
      {t: 'parcali', x: 260, y: 620, w: 1400, punto: 84, gir: '@1:boş', goster: '@1:boş', gizle: '@2-4', parcalar: [['o.sira[i]', 'sıradaki pay', '@1:zaman', 'mavi'], [' || '], ['o.herkes', 'yoksa bu', '@1:herkes', 'yesil']]},
      {t: 'kod', x: 360, y: 580, w: 1200, punto: 70, r: 'yesil', an: '@2:hakları', satirlar: ['O.dagit(c);', 'O.odeHerkese(c);']}, B(0, 1920, 900, 'Hakları yaz, sonra öde', 90, 'yesil', '@2:sonra'),
    ]}},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Dağıt fonksiyonu, listedeki herkesin hakkını sırasına göre deftere yazsın.',
      'Ana scriptte ödül haline girince dağıt, ardından oyunda olanlara öde.',
    ], i: [['@0:dağıt', 'fare', `${NO(BASK[6].scripts[OD], '// sirala(c)')}:// sirala`], ...IS('@1:ana', KA)]},
    // ---- 7: hafta ----
    {ad: 'dolap', bolum: 'Zor hali: haftanın en iyileri', gosteri: true, adim: 7, kurulum: DOLAP, ortam: ODOLAP, duzen: 'oyun', on: 0.5, art: 0.5, c: [
      'Mutfaktaki listeye bu haftanın yemeğini yazdım. Bakıyorum, mantı.',
      ['Bir hafta geçti. Listede hâlâ mantı var, onu kimse silmemiş!', null, 0.2],
    ], i: [['@0:listeye', 'panelbas', 'blok/0'], ['@0:bakıyorum', 'panelbas', 'blok/1'], ['@1:hafta', 'panelbas', 'hafta'], ['@1:listede', 'panelbas', 'blok/1'], SOH('@1:kimse')]},
    {ad: 'hafta', gosteri: true, adim: 7, kurulum: F2, duzen: 'tahta', on: 0.4, art: 0.7, c: [
      'Buzdolabındaki listenin üstünde pazartesinin tarihi yazar. Bakan kişi eskidiğini oradan anlar ve boş kâğıtla başlar.',
      'Pano da böyle. Kayda haftasını yazar, okurken karşılaştırırsın. Zamanlayıcı kurman gerekmez.',
    ], perde: {gorsel: [
      OYUN(100, 50, 900, 780, 'Mutfak', {ek: [[0, [...D3('planks', -4, 64, 8, 5, 67, 8), ...D3('quartz_block', 1, 64, 7, 2, 66, 7)]]], bak: [[0, 0.5, 0.8, 0, 6, 2]], canlilar: [KIM('Aşçı', -1.2, 6, {yon: 200, salla: ['@0:tarihi', '@0:başlar'], unlem: '@0:eskidiğini'}), ESYA('paper', 1.4, 65.4, 6.8, {bas: 6})]}),
      KAGIT(1040, 90, 780, '7 Aralık haftası', [['Pazartesi: mantı', 12], ['Salı: balık', 18], ['Çarşamba: pilav', 24]], 6, '@0:boş'), KAGIT(1040, 90, 780, '14 Aralık haftası', [], '@0:boş', '@1-4'),
      KAGIT(1040, 90, 780, '14 Aralık haftası', [['Ece, 115 hasar', '@1:kayda+8'], ['Kaan, 85 hasar', '@1:kayda+16']], '@1'), B(0, 1920, 880, 'Etiket eskiyse boş tablo', 100, 'yesil', '@1:karşılaştırırsın'),
    ]}},
    {ad: 'dolap2', gosteri: true, adim: 7, kurulum: DOLAP, panel: 'scripts/dolap', ortam: {...ODOLAP, sira: 2}, duzen: 'esit', on: 0.3, art: 0.6, c: [
      ['Kaydın üstünde haftası zaten var. Bakarken onu bu haftanınkiyle karşılaştırıyorum.', null, 0.2],
      'Yazdım, bir hafta geçti, bakıyorum.',
      ['Bu haftanın listesi boş, yenisi yazılabilir!', null, 0.3],
    ], i: [['@0:haftası', 'fare', '12:bas'], ['@0:bakarken', 'ekle', 5, BUHAFTA], KAR('@0!'), ['@0!+20', 'panelkapat'], ['@1', 'panelbas', 'blok/0'], ['@1:hafta', 'panelbas', 'hafta'], ['@1:bakıyorum', 'panelbas', 'blok/1'], SOH('@2:boş')]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Eski haftanın kaydı boş tablo versin. Savaşın hasarları haftanın satırlarına eklensin.',
      'Ana script de her savaşın sonunda bu işi çağırsın.',
    ], i: [['@0:eski', 'fare', `${NO(BASK[7].scripts[OD], '// Kayıt yoksa')}:// Kayıt`], ['@0:hasarları', 'fare', `${NO(BASK[7].scripts[OD], '// Listedeki')}:// Listedeki`], ...IS('@1:ana', KA)]},
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi oyununda yedi madde var. Bir arkadaşını ya da ikinci hesabını da çağır.',
    ], i: [['@0:yedi', 'fare', 'madde-0'], ['@0:arkadaşını', 'isaret', 'madde-2']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kurulum: F2, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Toparlayalım. Emeği hasar olayından topla, kimlikle sakla.',
      'Nasıl sıralanacağını sen söyle, sınırı oranla ver.',
      'Hakkı yaz, sonra öde. Öderken satırı eşyadan önce sil.',
      'Çanta doluysa beklet, haftalık kayda etiket koy.',
    ], perde: {gorsel: OZET([['Katkı: hasar olayı ve kimlik.', '@0:emeği'], ['Sırayı sen söyle, sınır oran.', '@1'], ['Hakkı yaz, satırı sil, ver.', '@2'], ['Çanta dolu: satır dursun.', '@3'], ['Haftaya etiket yeter.', '@3:haftalık']], 68)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık kimsenin emeği boşa gitmiyor, eline sağlık! Sıradaki derste kendi arenanı bilerek bozacaksın. Bakalım nelere dayanıyor.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false, kod: SONK[1].scripts, tani: {hata: 's1-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK, {kod: IN(OD, 'setString')}]}, {ad: 'k1-eleme', bitti: {kod: IN(AR, 'U\\.icinde\\(')}}, {ad: 'k1-yolla', bitti: {kod: IN(AR, 'O\\.yaz\\(')}}, {ad: 'k1-min', bitti: {kod: IN(AR, '(?:Math\\.min\\(|getHp\\(\\))')}},
        {ad: 'k1-satir', bitti: {kod: IN(OD, 'getName\\(\\)')}}, {ad: 'k1-ekle', bitti: {kod: IN(OD, '(?:\\+= *hasar|\\+ *hasar)')}}, {ad: 'k1-geri', bitti: {kod: IN(OD, 'setString')}}, {ad: 'k-kaydet', bitti: SON},
      ],
      durum: [
        {neden: 'null has no such|of null', ad: 's1-null'}, {hata: 'oyunda', neden: 'null has no such|of null', ad: 's1-null'}, {neden: 'hasar.{0,12} (?:from|of) undefined|undefined.{0,30}hasar', ad: 's1-yoksa'},
        {neden: 'defterde arena_katki satırı yok', yok: IN(AR, 'O\\.yaz\\('), ad: 's1-yolla', iyi: true}, {neden: 'defterde arena_katki satırı yok', yok: IN(OD, 'setString'), ad: 's1-geri', iyi: true}, {neden: 'defterde arena_katki satırı yok', ad: 's1-kapali'},
        {neden: 'kimliğiyle açılmış', ad: 's1-kimlik'}, {neden: 'satırında (?:null|NaN|undefined) yazıyor', ad: 's1-sifir'}, {neden: '12 ve 8 vurdun', ad: 's1-ustune'}, {neden: 'dışarıdan vurdu', ad: 's1-iceride'}, {neden: '3 canı kalmıştı', ad: 's1-min'}, {neden: "Ece'ye 4 vurdun", ad: 's1-boss'}, {neden: 'satırda hata', ad: 's1-hata'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false, kod: SONK[2].scripts, tani: {hata: 's2-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK, {kod: IN(OD, 'sort\\(')}]}, {ad: 'k2-diz', bitti: {kod: IN(OD, 'sort\\(')}}, {ad: 'k2-nasil', bitti: {kod: IN(OD, '\\.hasar *- *\\w+\\.hasar')}}, {ad: 'k2-suz', bitti: {kod: IN(OD, '(?:\\.filter\\(|\\.push\\()')}}, {ad: 'k2-oran', bitti: {kod: IN(OD, '(?:toplam *\\*|/ *toplam|enAz *\\* *toplam)')}}, {ad: 'k-kaydet', bitti: SON},
      ],
      durum: [
        {kod: IN(OD, '(?:sort|filter)\\(function *\\([^)]*\\)' + NL + '\\{' + NL + '[abs]\\.hasar'), ad: 's2-donus'}, {neden: 'Penceredeki sıra: \\.', ad: 's2-isaret'}, {neden: 'Penceredeki sıra: Kaan\\. Beklenen: sen', ad: 's2-isaret'},
        {neden: 'Sen 9, Ece 80', yok: IN(OD, 'sort\\('), ad: 's2-diz', iyi: true}, {neden: 'Sen 9, Ece 80', kod: IN(OD, 'sort\\( *\\)'), ad: 's2-yazi'}, {neden: 'sıra: sen, Kaan, Ece', ad: 's2-ters'}, {neden: 'Sen 9, Ece 80', kod: IN(OD, 'return +\\(?[ab] *[-<>] *[ab]\\b'), ad: 's2-alan'}, {neden: 'Sen 9, Ece 80', kod: IN(OD, '[ab]\\.hasar *[<>]'), ad: 's2-buyuk'}, {neden: 'Sen 9, Ece 80', ad: 's2-sira'},
        {neden: 'Kaan 200 hasarın', kod: IN(OD, 'filter\\('), yok: IN(OD, '(?:return|=) *liste\\.filter'), ad: 's2-atama'}, {neden: 'Kaan 200 hasarın', kod: IN(OD, '(?:filter|push)\\('), ad: 's2-oran'}, {neden: 'Kaan 200 hasarın', ad: 's2-suz', iyi: true}, {neden: 'enAz 0.5 yapıldı', ad: 's2-tablo'}, {neden: 'satırda hata', ad: 's2-hata'},
      ],
    },
    3: {soru: ['s3-tick', 's3-gorunur', 's3-dogru', 's3-iki'], ipucu: ['s3-ipucu']},
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false, kod: SONK[4].scripts, tani: {hata: 's4-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK, {kod: IN(OD, 'giveItem')}]}, {ad: 'k4-yok', bitti: {kod: IN(OD, '(?:\\bn *(?:<= *0|> *0|=== *0|== *0|< *1)|!n\\b)')}}, {ad: 'k4-sil', bitti: {kod: IN(OD, '(?:reset|setNumber)\\(ad\\b')}}, {ad: 'k4-ver', bitti: {kod: IN(OD, 'giveItem')}}, {ad: 'k4-girdi', bitti: {kod: IN(AR, 'O\\.ode\\(')}}, {ad: 'k-kaydet', bitti: SON},
      ],
      durum: [
        {neden: 'undefined', kod: 'O\\.ode\\( *c *\\)', ad: 's4-kisi'}, {hata: 'oyunda', neden: 'undefined', kod: 'O\\.ode\\( *c *\\)', ad: 's4-kisi'}, {neden: 'çantanda 0 altın', yok: IN(OD, 'giveItem'), ad: 's4-ver', iyi: true}, {neden: 'çantanda 0 altın', kod: IN(OD, '\\bn *>=? *0 *\\)' + NL + 'return'), ad: 's4-ters'}, {neden: 'çantanda 0 altın', kod: IN(OD, '(?:reset|setNumber)\\(ad' + G + 'getNumber\\(ad\\)'), ad: 's4-erken'}, {neden: 'çantanda 0 altın', ad: 's4-hic'},
        {neden: 'hak satırı hâlâ duruyor', ad: 's4-sil'}, {neden: 'Kaan savaşın ortasında çıktı', yok: IN(AR, 'O\\.ode\\('), ad: 's4-girdi', iyi: true}, {neden: 'Kaan savaşın ortasında çıktı', ad: 's4-yanlis'}, {neden: 'ikinci kez girince', ad: 's4-sil'}, {neden: 'hiç dövüşmeden', ad: 's4-yok'}, {neden: 'satırda hata', ad: 's4-hata'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false, kod: SONK[5].scripts, tani: {hata: 's5-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK, {kod: IN(OD, 'isEmpty')}]}, {ad: 'k5-gez', bitti: {kod: IN(OD, 'isEmpty')}}, {ad: 'k5-false', bitti: {kod: IN(OD, '(?:return false|return \\w+ *>)')}}, {ad: 'k5-sor', bitti: {kod: IN(OD, '(?:!|[=(] *)bosYer\\(p\\)')}}, {ad: 'k5-haber', bitti: {kod: IN(OD, 'p\\.send' + G + 'p\\.send')}}, {ad: 'k-kaydet', bitti: SON},
      ],
      durum: [
        {neden: 'defterde hak satırı da kalmadı', ad: 's5-sira'}, {neden: 'altın yere düştü', yok: IN(OD, 'isEmpty'), ad: 's5-gez', iyi: true}, {neden: 'altın yere düştü', yok: IN(OD, '(?:!|[=(] *)bosYer\\(p\\)'), ad: 's5-sor', iyi: true}, {neden: 'altın yere düştü', yok: IN(OD, 'return false'), ad: 's5-eski'}, {neden: 'savaş bitince 0 altın', kod: IN(OD, '[^!]bosYer\\(p\\)\\)'), ad: 's5-unlem'}, {neden: 'savaş bitince 0 altın', ad: 's5-iceride'}, {neden: 'altın yere düştü', ad: 's5-cik'},
        {neden: '20\\. gözü boş', ad: 's5-dokuz'}, {neden: 'hak satırı defterde kaldı', ad: 's5-reset'}, {neden: 'satırda hata', ad: 's5-hata'}, {neden: '^Canı 0 olan', ad: 's5-olu', iyi: true}, {neden: 'hiçbir şey söylenmedi', ad: 's5-sessiz', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], goster: 's6-goster', baska: false, kod: SONK[6].scripts, tani: {hata: 's6-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK, {kod: IN(OD, 'odul_' + Q + ' *\\+ *\\w+\\.kimlik')}]}, {ad: 'k6-liste', bitti: {kod: IN(OD, '(?:= *|    )sirala\\(c\\)')}}, {ad: 'k6-yaz', bitti: {kod: IN(OD, 'odul_' + Q + ' *\\+ *\\w+\\.kimlik')}}, {ad: 'k6-herkes', bitti: {kod: IN(OD, 'odul\\.herkes|o\\.herkes')}}, {ad: 'k6-dagit', bitti: {kod: IN(AR, 'O\\.dagit\\(')}}, {ad: 'k6-ode', bitti: {kod: IN(AR, 'O\\.odeHerkese\\(')}}, {ad: 'k-kaydet', bitti: SON},
      ],
      durum: [
        {neden: 'sırayla 0, 0, 0|undefined', kod: IN(AR, 'O\\.odeHerkese\\(c\\);' + NL + 'O\\.dagit'), ad: 's6-once'}, {neden: 'sırayla 0, 0, 0|undefined', yok: IN(OD, '\\.(?:add|setNumber)\\('), ad: 's6-yaz', iyi: true}, {neden: 'sırayla 0, 0, 0|undefined', yok: IN(AR, 'O\\.dagit\\('), ad: 's6-cagir', iyi: true}, {neden: 'sırayla 0, 0, 0|undefined', yok: IN(AR, 'O\\.odeHerkese\\('), ad: 's6-ode', iyi: true},
        {neden: 'undefined', ad: 's6-herkes'}, {neden: 'sırayla 5, 3, 2, (?:0|NaN)', ad: 's6-herkes'}, {neden: 'sırayla 5, 0, 0, 0', ad: 's6-birinci'}, {neden: 'sırayla ([1-9]), \\1, \\1, \\1', ad: 's6-ayni'}, {neden: 'sırayla 3, 2, 1, 1', ad: 's6-kayma'}, {neden: 'sırayla 0, 0, 0, 0', ad: 's6-hic'}, {neden: "Ada 4 vurdu", ad: 's6-sirala'}, {neden: 'Pencerede iki satır', ad: 's6-pencere'}, {neden: 'Beş|sırayla|İkincisin|birinciydi', ad: 's6-sayi'}, {neden: 'satırda hata', ad: 's6-hata'},
      ],
    },
    7: {
      dogru: ['s7-dogru'], goster: 's7-goster', baska: false, kod: SONK[7].scripts, tani: {hata: 's7-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK, {kod: IN(OD, 'h\\.tablo\\[')}]}, {ad: 'k7-hafta', bitti: {kod: IN(OD, 'h\\.bas\\b')}}, {ad: 'k7-satir', bitti: {kod: IN(OD, 'h\\.tablo\\[')}}, {ad: 'k7-ekle', bitti: {kod: IN(OD, '(?:\\+= *\\w+\\.hasar|\\w+\\.hasar *\\+)')}}, {ad: 'k7-cagir', bitti: {kod: IN(AR, 'O\\.haftayaYaz\\(')}}, {ad: 'k-kaydet', bitti: SON},
      ],
      durum: [
        {neden: 'undefined', yok: IN(OD, 'return h\\b|\\? *h *:'), ad: 's7-donus'}, {neden: 'undefined', ad: 's7-yoksa'}, {neden: 'panoda 0 satır', yok: IN(OD, 'h\\.tablo\\['), ad: 's7-doldur', iyi: true}, {neden: 'panoda 0 satır', yok: IN(AR, 'O\\.haftayaYaz\\('), ad: 's7-cagir', iyi: true}, {neden: 'panoda \\d satır', kod: IN(OD, 'h\\.bas *===? *pazartesi\\(\\) *\\)' + NL + 'return *\\{'), ad: 's7-ters'},
        {neden: 'NaN', ad: 's7-sifir'}, {neden: 'toplam 115', kod: IN(OD, '= *\\{ *ad: *s\\.ad *\\}'), ad: 's7-sifir'}, {neden: 'toplam 115', ad: 's7-ekle'}, {neden: 'eski satır var|Yeni haftada', ad: 's7-eski', iyi: true}, {neden: '60 ve 25 vurdun|panoda \\d satır', ad: 's7-ekle'}, {neden: 'satırda hata', ad: 's7-hata'},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    // ---- Ortak yönlendirmeler ----
    'k-panel': {c: ['Panel kapalı. Oyunun altındaki düğmeyle aç, kaldığın yerden sürdürelim.'], i: IS('@0:düğmeyle', 'panelAc')},
    'k-kaydet': {c: ['Her şey yerinde görünüyor. Kaydet düğmesine bas, bir bakalım.'], i: IS('@0:kaydet', 'kaydet')},
    // ---- 1. Katkı ----
    's1-dogru': {c: ['Her vuruş sahibinin satırına yazılıyor. Düşen, yanan ya da dışarıdan vuran sayılmıyor!'], i: [KUT]},
    's1-hata': {c: ['Script bir satırda durdu. İşaretlediğim satırı, görevdeki adımla harf harf karşılaştır.'], i: [['@0:satırı', 'isaret', '$yer'], ['@0:görevdeki', 'fare', 'gorev']]},
    's1-null': {c: ['Boss’u kimse vurmadan canı yandı ve script boş kutuya soru sordu. İlk soru, vuran var mı olsun.'], i: IS('@0:ilk', KA)},
    's1-yoksa': {c: ['Satırı olmayana hasar eklenemez. Üstüne bir satır koy, satır yoksa ad ve sıfır hasarla açılsın.'], i: IS('@0:üstüne', KO)},
    's1-yolla': {c: ['Vuruş geldi, ama kimseye haber verilmedi. Ana scriptte elemeleri yap ve hasarı yaz işine yolla.'], i: IS('@0:ana', KA)},
    's1-geri': {c: ['Hasar ödül scriptine ulaştı, sıra orada. Tabloyu güncelle, sonra yazıya çevirip deftere koy.'], i: IS('@0:ödül', KO)},
    's1-kapali': {c: ['İki script de yazılmış, ama defter boş. Elemeler herkesi kapıda bırakıyor olabilir. Ünlemlere bir bak.'], i: IS('@0:elemeler', KA)},
    's1-kimlik': {c: ['Satır var, ama anahtarı kimlik değil. Köşeli parantezin içine yukarıda hazır duran kimlik değişkenini yaz.'], i: IS('@0:köşeli', KO)},
    's1-sifir': {c: ['Sayı olmayan bir şeyle toplama yapılıyor. Yeni açılan satırda hasar sıfırdan başlasın.'], i: IS('@0:yeni', KO)},
    's1-ustune': {c: ['İki kez vurdun, yalnız sonuncusu kaldı. Eşittirin önüne artı koy ki üstüne eklensin.'], i: IS('@0:eşittirin', KO)},
    's1-min': {c: ['Üç canı kalan boss’a elli yazıldı. Vuruşla kalan candan küçük olanı yolla. Bunu Math.min bulur.'], i: IS('@0:küçük', KA)},
    's1-iceride': {c: ['Kaan arenada değildi, ama dışarıdan vurup tabloya girdi. Elemeye, bu savaşın içinde mi sorusunu ekle.'], i: IS('@0:elemeye', KA)},
    's1-boss': {c: ['Ece’ye vurduğun da katkı sayıldı. Elemeye, vurulan bizim boss mu sorusunu ekle.'], i: IS('@0:elemeye', KA)},
    'k1-eleme': {c: ['Ana scripti aç, vuruldu fonksiyonunu bul. Vuran yoksa, oyuncu değilse, vurulan bizim boss değilse ya da vuran içeride değilse çık.'], i: IS('@0:ana', KA)},
    'k1-yolla': {c: ['Elemeler tamam. Altına, katkıyı ödül modülünün yaz işine yollayan satırı ekle.'], i: ED('@0:altına')},
    'k1-min': {c: ['Yolladığın sayı kalan candan büyük olabilir. İkisinden küçüğünü yolla.'], i: IS('@0:küçüğünü', KA)},
    'k1-satir': {c: ['Ana script hazır, kaydet. Sonra ödül scriptini aç. Oyuncunun satırı yoksa adı ve sıfır hasarla aç.'], i: IS('@0:ödül', KO)},
    'k1-ekle': {c: ['Satır açılıyor. Altında hasarı eskisinin üstüne ekle.'], i: IS('@0:hasarı', KO)},
    'k1-geri': {c: ['Tablo şimdilik yalnız kodun elinde. Yazıya çevir ve arena katkı satırına geri koy.'], i: IS('@0:yazıya', KO)},
    's1-goster': {gosteri: true, kurulum: BASK[1], panel: 'scripts/arena', ortam: O[1], c: [
      ['Ana scriptte dört elemeyi yazıyorum. Geçenin hasarını, kalan canı aşmadan yolluyorum.', null, 0.2],
      ['Ödül scriptinde satırı açıyorum, hasarı ekliyorum, tabloyu geri yazıyorum.', null, 0.2],
      'Kaydet, oldu. Ece ile girince iki satırın büyüdüğünü görürsün.',
    ], i: [['@0', 'fare', 'editor'], ...CANLI(1, AR, ['@0:dört', '@0:dört+6']), KAR('@0!'), ['@1', 'panelbas', KO], ...CANLI(1, OD, ['@1:satırı', '@1:satırı+6']), KAR('@2')]},
    // ---- 2. Sıralama ----
    's2-dogru': {c: ['En çok vuran üstte, bir kez dokunup kaçan listede yok!'], i: [KUT]},
    's2-hata': {c: ['Script bir satırda durdu. Parantezleri ve noktalı virgülü say, sonra görevdeki satırla karşılaştır.'], i: [['@0:satırda', 'isaret', '$yer'], ['@0:görevdeki', 'fare', 'gorev']]},
    's2-donus': {c: ['Fonksiyon hesabı yapıyor, ama sonucu söylemiyor. Süslü parantezin hemen içine return yaz.'], i: ED('@0:süslü')},
    's2-isaret': {c: ['Yanlış taraf kaldı, çok vuranlar listeden çıktı. Kalan, payı sınırdan büyük ya da ona eşit olandır.'], i: ED('@0:büyük')},
    's2-diz': {c: ['Liste hâlâ karışık. Önce onu diz. Karşılaştıran fonksiyonu sort’a ver.'].map((x) => x.replace('Önce onu', 'İlk iş, onu')), i: ED('@0:diz')},
    's2-yazi': {c: ['Tek başına sort, satırları yazı sanıyor. Parantezin içine, ikisini karşılaştıran bir fonksiyon koy.'], i: ED('@0:parantezin')},
    's2-ters': {c: ['Sıralama çalıştı, ama en az vuran üstte çıktı. Çıkarmanın iki yanını değiştir.'], i: ED('@0:çıkarmanın')},
    's2-alan': {c: ['İki satırı birbirinden çıkaramazsın, onlar sayı değil. Her birinin hasarını al, sonra çıkar.'], i: ED('@0:hasarını')},
    's2-buyuk': {c: ['Büyüktür işareti yalnız evet ya da hayır der. Sort bir sayı bekler, iki hasarı birbirinden çıkar.'], i: ED('@0:çıkar')},
    's2-sira': {c: ['Sıra henüz tutmuyor. İkincinin hasarından birincininkini çıkar, sonucu geri ver.'], i: ED('@0:ikincinin')},
    's2-suz': {c: ['Sıralama tamam! Şimdi Kaan kaldı. Payı yüzde üç, yine de listede. Alttaki fonksiyonda sınırı uygula.'], i: ED('@0:alttaki')},
    's2-atama': {c: ['Süzdün, ama süzülen liste havada kaldı. Onu geri ver, return ile aynı satıra yaz.'], i: ED('@0:geri')},
    's2-oran': {c: ['Altı hasar hâlâ sınırı geçiyor, çünkü sınır bir oran. Onu toplam hasarla çarp.'], i: ED('@0:çarp')},
    's2-tablo': {c: ['Tabloda sınırı değiştirdim, kodun duymadı. Sayıyı koda yazma, ayar tablosundaki enAz değerini kullan.'].map((x) => [x, x.replace('enAz', 'en az')]), i: ED('@0:sayıyı')},
    'k2-diz': {c: ['Tabloyu listeye çeviren fonksiyonda, birinci yorumun yerine listeyi sıralayan satırı yaz.'], i: ED('@0:birinci')},
    'k2-nasil': {c: ['Sıralama satırı var. İçindeki fonksiyon, ikincinin hasarından birincininkini çıkarıp geri versin.'], i: ED('@0:içindeki')},
    'k2-suz': {c: ['Sırada ikinci yorum var. Listeyi süz, yalnız payı yeten satırlar geri dönsün.'], i: ED('@0:ikinci')},
    'k2-oran': {c: ['Süzgecin sınırı, toplamın ayar tablosundaki oranı kadar olsun. İkisini çarp.'], i: ED('@0:çarp')},
    's2-goster': {gosteri: true, kurulum: BASK[2], panel: 'scripts/arena/odul', ortam: O[2], c: [
      ['Çok vuran öne geçsin diye, ikincinin hasarından birincininkini çıkarıyorum.', null, 0.2],
      ['Sonra listeyi süzüyorum. Kalmak için toplamın yüzde beşi gerek, o sayı da tablodan geliyor.', null, 0.2],
      'Kaydet, sıralama hazır.',
    ], i: [...CANLI(2, OD, ['@0', '@0:öne', '@1:süzüyorum']), KAR('@2')]},
    // ---- 3. Soru ----
    's3-dogru': {c: ['Doğru! Satır durdukça borç da durur. Girişte, kapıda, yarın, ne zaman uygunsa o zaman ödenir.']},
    's3-tick': {c: ['Eşya veren emir hemen çalışır. Beklenen emir değil, oyuncunun kendisi. Belki o an oyunda bile değil.']},
    's3-gorunur': {c: ['Bu satırı oyuncu hiç görmez. O satır sana lazım, unutmamak için.']},
    's3-iki': {c: ['Tam tersi olur. Öderken satırı silersin, ikinci istek boş satır bulur. Fırıncının defterini düşün.']},
    's3-ipucu': {c: ['Fırıncının dükkânı kapandığında ne olmuştu? Ece borcunu yine de alabildi mi?']},
    // ---- 4. Ödemek ----
    's4-dogru': {c: ['Kaan ertesi gün gelse bile altını onu bekliyor. İkinci girişinde ise borç kapanmış!'], i: [KUT]},
    's4-hata': {c: ['Script bir satırda durdu. İşaretlediğim satırı, görevdeki adımla karşılaştır.'], i: [['@0:satırı', 'isaret', '$yer'], ['@0:görevdeki', 'fare', 'gorev']]},
    's4-ver': {c: ['Savaş bitti, hak yazıldı, ama veren yok. Öde fonksiyonunda satırı sil, sonra o kadar altın ver.'], i: IS('@0:öde', KO)},
    's4-ters': {c: ['Hakkı olan çıkıyor, olmayan devam ediyor. İşareti çevir, sayı sıfır ya da küçükse çık.'], i: IS('@0:işareti', KO)},
    's4-erken': {c: ['Satır silindikten sonra okunuyor, o yüzden sayı sıfır. Sayıyı en başta oku, sonra sil.'], i: IS('@0:başta', KO)},
    's4-hic': {c: ['Altın çantaya ulaşmadı. Verdiğin adet, defterden okuduğun n sayısı mı, bir bak.'].map((x) => [x, x.replace(' n ', ' ne ')]), i: IS('@0:adet', KO)},
    's4-sil': {c: ['Altın verildi, ama satır hâlâ defterde. Her girişte yeniden öder. Vermeden önce satırı sil.'], i: IS('@0:sil', KO)},
    's4-girdi': {c: ['Oyunda olan altınını aldı. Kaan ise dönüyor ve eli boş kalıyor. Ana scriptteki girdi, ona hakkını ödesin.'], i: IS('@0:ana', KA)},
    's4-kisi': {c: ['Öde fonksiyonu kime ödeyeceğini bilmiyor. Parantezin içine, giren oyuncuyu da ekle.'], i: IS('@0:parantezin', KA)},
    's4-yanlis': {c: ['Girişte ödeme çağrılıyor, ama Kaan altını alamıyor. Yolladığın kişi olayın sahibi olmalı, yani giren oyuncu.'], i: IS('@0:yolladığın', KA)},
    's4-yok': {c: ['Kaan hiç dövüşmedi, yine de mesaj gördü. En başa, hak yoksa çık satırını koy.'], i: IS('@0:başa', KO)},
    'k4-yok': {c: ['Öde fonksiyonundaki yorumun yerine başla. Hak sıfır ya da daha azsa hemen çık.'], i: ED('@0:yorumun')},
    'k4-sil': {c: ['Şimdi defterdeki satırı sil. Adı, ad değişkeninde hazır duruyor.'], i: ED('@0:sil')},
    'k4-ver': {c: ['Satır silindi, sayı hâlâ elinde. O kadar altını oyuncuya ver ve bir mesaj yolla.'], i: ED('@0:altını')},
    'k4-girdi': {c: ['Ödeme hazır, kaydet. Sonra ana scripti aç. En alttaki girdi fonksiyonu, giren oyuncuya ödesin.'], i: IS('@0:ana', KA)},
    's4-goster': {gosteri: true, kurulum: BASK[4], panel: 'scripts/arena/odul', ortam: O[4], c: [
      ['Hak yoksa çıkıyorum. Varsa satırı siliyor, sonra altını verip haber ediyorum.', null, 0.2],
      ['Ana scriptte de giren oyuncuya hakkını ödetiyorum.', null, 0.2],
      'Kaydet. Artık Kaan çıksa da altını onu bekler.',
    ], i: [...CANLI(4, OD, ['@0', '@0:çıkıyorum']), KAR('@0!'), ['@1', 'panelbas', KA], ...CANLI(4, AR, ['@1:giren', '@1:giren+6']), KAR('@2')]},
    // ---- 5. Çanta dolu ----
    's5-dogru': {c: ['Yere tek bir altın düşmüyor. Çantasında yer açan, kapı taşına tıklayıp hakkını alıyor!'], i: [KUT]},
    's5-hata': {c: ['Script bir satırda durdu. Süslü parantezleri say, açılan her biri kapanıyor mu?'], i: [['@0:satırda', 'isaret', '$yer']]},
    's5-gez': {c: ['Altın yere düştü, çünkü boş yer soran fonksiyon hep evet diyor. Bütün gözleri gezdir.'], i: ED('@0:gezdir')},
    's5-sor': {c: ['Çantaya bakan fonksiyon hazır, ama ona soran yok. Öde fonksiyonunda, satırı silmeden önce sor.'], i: ED('@0:silmeden')},
    's5-eski': {c: ['Döngü boş göz bulamadı, yine de evet dedi. En alttaki eski return true satırını false yap.'], i: ED('@0:alttaki')},
    's5-iceride': {c: ['Çanta neredeyse boş, ama yer yok diyor. Return false döngünün dışında, en sonda dursun.'].map((x) => [x, x.replace('Return false', 'Ritörn fols')]), i: ED('@0:döngünün')},
    's5-unlem': {c: ['Tam ters çalışıyor. Yeri olanı geri çeviriyor. Boş yer sorusunun başına ünlem koy.'], i: ED('@0:ünlem')},
    's5-cik': {c: ['Yer olmadığını anladın, ama kod altını vermeye devam etti. Haber verdikten sonra return ile çık.'], i: ED('@0:sonra')},
    's5-sira': {c: ['Altın yere düşmedi, ama deftere de kalmadı. Satır çantaya bakmadan silinmiş. Soruyu silmenin üstüne taşı.'], i: ED('@0:soruyu')},
    's5-dokuz': {c: ['Yirminci göz boştu, onu görmedin. Yalnız çubuğa değil, sıfırdan otuz beşe bütün gözlere bak.'], i: ED('@0:sıfırdan')},
    's5-reset': {c: ['Altın verildi, ama satır defterde kaldı. Vermeden hemen önce onu sil.'], i: ED('@0:sil')},
    's5-olu': {c: ['Ölüm ekranındaki oyuncuya altın verdin. Yeniden doğunca çantası boşalacak, altın uçup gidecek. Canı sıfırsa da çık.'], i: ED('@0:canı')},
    's5-sessiz': {c: ['Altın defterde güvende, ama oyuncu bunu bilmiyor. Çıkmadan önce ona haber ver.'], i: ED('@0:çıkmadan')},
    'k5-gez': {c: ['Boş yer soran fonksiyonda bir döngü kur. Sıfırdan otuz beşe kadar gez, boş göz görünce true dön.'], i: ED('@0:döngü')},
    'k5-false': {c: ['Döngü bitti ve boş göz çıkmadıysa cevap hayırdır. Döngünün altına return false yaz.'], i: ED('@0:altına')},
    'k5-sor': {c: ['Öde fonksiyonunda, satırı silmeden önce sor. Oyuncunun canı sıfırsa ya da boş yer yoksa çık.'], i: ED('@0:öde')},
    'k5-haber': {c: ['Çıkmadan önce oyuncuya haber ver. Ödülün saklandı, yer aç ve kapı taşına tıkla.'], i: ED('@0:haber')},
    's5-goster': {gosteri: true, kurulum: BASK[5], panel: 'scripts/arena/odul', ortam: O[5], c: [
      ['Otuz altı gözü geziyorum. Boş göz görünce evet, hiçbiri yoksa en sonda hayır.', null, 0.2],
      ['Öde fonksiyonunda, silmeden önce soruyorum. Yer yoksa haber verip çıkıyorum, satır duruyor.', null, 0.2],
      'Kaydet, altınlar artık güvende.',
    ], i: [...CANLI(5, OD, ['@0', '@0:geziyorum', '@1:silmeden']), KAR('@2')]},
    // ---- 6. Paylar ----
    's6-dogru': {c: ['Beş, üç, iki ve herkese bir. En çok vuran en çok alıyor, son vuruş artık kimseyi zengin etmiyor!'], i: [KUT]},
    's6-hata': {c: ['Script bir satırda durdu. Parantezler ve süslü parantezler sırayla kapanıyor mu, bir bak.'], i: [['@0:satırda', 'isaret', '$yer']]},
    's6-yaz': {c: ['Savaş bitti, deftere kimsenin hakkı yazılmadı. Dağıt fonksiyonunda listeyi gez, herkese bir hak satırı aç.'], i: IS('@0:dağıt', KO)},
    's6-cagir': {c: ['Dağıtan fonksiyon var, ama onu çağıran yok. Ana scriptte ödül haline girince çağır.'], i: IS('@0:ana', KA)},
    's6-ode': {c: ['Haklar yazıldı, ödeyen yok. Dağıtmanın altına, oyunda olanların hepsine ödeyen satırı ekle.'], i: IS('@0:altına', KA)},
    's6-once': {c: ['Ödeme önce geldi, defter o an boştu. İki satırın yerini değiştir. Hakları yaz, sonra öde.'], i: IS('@0:yerini', KA)},
    's6-hic': {c: ['İki script de yazılmış, ama kimse altın almadı. Hak satırının adı ödül, alt çizgi ve kimlik olmalı.'], i: IS('@0:hak', KO)},
    's6-herkes': {c: ['Dördüncüde tablo bitti, boş geldi. Sıradaki payın yanına iki dik çizgi ve herkes sayısını koy.'], i: IS('@0:yanına', KO)},
    's6-birinci': {c: ['Yalnız birinci altın aldı. Ötekiler bir daha gelmez. Listenin tamamını gez.'], i: IS('@0:listenin', KO)},
    's6-ayni': {c: ['Herkes aynı sayıyı aldı. Payı sıraya göre seç, fonksiyonun ikinci bilgisi sıra numarasıdır.'], i: IS('@0:payı', KO)},
    's6-kayma': {c: ['Birinciye ikincinin payı gitti. Sıra numarası sıfırdan başlar, ona bir ekleme.'], i: IS('@0:sıfırdan', KO)},
    's6-sirala': {c: ['Ada’nın payı sınırın altında, yine de altın aldı. Listeyi sırala fonksiyonundan al, o az vuranı çıkarıyor.'], i: IS('@0:listeyi', KO)},
    's6-pencere': {c: ['Altınlar doğru, ama pencere değişti. Listeyi alan ilk satır, dağıtmadan önce kalsın.'], i: IS('@0:listeyi', KA)},
    's6-sayi': {c: ['Altınlar dağılıyor, ama sayılar tutmuyor. Beş, üç, iki tablodan gelsin, ötekilere herkes sayısı düşsün.'], i: IS('@0:tablodan', KO)},
    'k6-liste': {c: ['Dağıt fonksiyonunda, ödül alacakların listesini iste. Sırala fonksiyonu onu veriyor.'], i: IS('@0:dağıt', KO)},
    'k6-yaz': {c: ['Listeyi gez. Her satır için deftere, ödül alt çizgi ve kimlikten oluşan bir hak yaz.'], i: ED('@0:gez')},
    'k6-herkes': {c: ['Payı sıra numarasıyla tablodan al. Tabloda yoksa herkes sayısı kullanılsın.'], i: ED('@0:tablodan')},
    'k6-dagit': {c: ['Bu script hazır, kaydet. Ana scriptte ödül haline giren bölümü bul ve hakları dağıttır.'], i: IS('@0:ana', KA)},
    'k6-ode': {c: ['Dağıttın. Hemen altında, oyunda olan herkese ödet.'], i: ED('@0:altında')},
    's6-goster': {gosteri: true, kurulum: BASK[6], panel: 'scripts/arena/odul', ortam: O[6], c: [
      ['Listeyi alıp geziyorum. Herkesin hakkı, sırasındaki pay. Tabloda yoksa bir.', null, 0.2],
      ['Ana scriptte hakları dağıtıyorum, hemen altında ödüyorum.', null, 0.2],
      'Kaydet, paylar hazır.',
    ], i: [...CANLI(6, OD, ['@0', '@0:geziyorum']), KAR('@0!'), ['@1', 'panelbas', KA], ...CANLI(6, AR, ['@1:hakları', '@1:hakları+6']), KAR('@2')]},
    // ---- 7. Hafta ----
    's7-dogru': {c: ['Savaşlar panoda toplanıyor. Pazartesi olunca pano bomboş, herkes yeniden başlıyor!'], i: [KUT]},
    's7-hata': {c: ['Script bir satırda durdu. İşaretlediğim satırı, görevdeki adımla karşılaştır.'], i: [['@0:satırı', 'isaret', '$yer'], ['@0:görevdeki', 'fare', 'gorev']]},
    's7-doldur': {c: ['Pano açılıyor, ama içinde kimse yok. Haftaya yazan fonksiyonda listeyi gez, herkese bir satır aç.'], i: IS('@0:haftaya', KO)},
    's7-cagir': {c: ['Yazan fonksiyon hazır, ama onu çağıran yok. Ana scriptte, ödül haline girince listeyi ona yolla.'], i: IS('@0:ana', KA)},
    's7-ters': {c: ['Bu haftanın kaydını atıyor, eskisini saklıyorsun. Eşittirin başına ünlem koy, tarih farklıysa boş tablo ver.'], i: IS('@0:ünlem', KO)},
    's7-donus': {c: ['Kayıt bu haftadan, ama fonksiyon onu geri vermiyor. En alta, kaydı döndüren satırı ekle.'], i: IS('@0:alta', KO)},
    's7-yoksa': {c: ['Panoda satırı olmayana hasar eklenemez. Üstüne bir satır koy, yoksa ad ve sıfır hasarla açsın.'], i: IS('@0:üstüne', KO)},
    's7-sifir': {c: ['Panoda sayı yerine anlamsız bir yazı var. Yeni açılan satırda hasar sıfırdan başlasın.'], i: IS('@0:yeni', KO)},
    's7-ekle': {c: ['İki savaş yapıldı, panoda yalnız biri var. Yeni hasarı eskisinin üstüne ekle.'], i: IS('@0:üstüne', KO)},
    's7-eski': {c: ['Toplama doğru! Bir hafta geçti, eski satırlar hâlâ duruyor. Okurken kaydın tarihini bu pazartesiyle karşılaştır.'], i: IS('@0:okurken', KO)},
    'k7-hafta': {c: ['Hafta fonksiyonuna bak. Kayıt yoksa ya da tarihi bu pazartesi değilse boş tablo dönsün. Altında kaydı geri ver.'], i: IS('@0:hafta', KO)},
    'k7-satir': {c: ['Haftaya yazan fonksiyonda listeyi gez. Oyuncunun haftalık satırı yoksa aç.'], i: ED('@0:gez')},
    'k7-ekle': {c: ['Satır açılıyor. Savaşın hasarını onun üstüne ekle.'], i: ED('@0:üstüne')},
    'k7-cagir': {c: ['Bu script hazır, kaydet. Ana scriptte ödül halindeki yorumun yerine, listeyi haftaya yollayan satırı koy.'], i: IS('@0:ana', KA)},
    's7-goster': {gosteri: true, kurulum: BASK[7], panel: 'scripts/arena/odul', ortam: O[7], c: [
      ['Etiket bu pazartesi değilse boş tablo veriyorum. Aynı haftadaysa kaydı olduğu gibi döndürüyorum.', null, 0.2],
      ['Listedeki herkese satır açıp savaşın hasarını ekliyorum.', null, 0.2],
      ['Ana script de her savaşın sonunda bunu çağırıyor.', null, 0.2],
      'Kaydet, pano hazır.',
    ], i: [...CANLI(7, OD, ['@0', '@0:etiket+6', '@1:herkese']), KAR('@1!'), ['@2', 'panelbas', KA], ...CANLI(7, AR, ['@2:savaşın', '@2:savaşın+6']), KAR('@3')]},
    's8-dogru': {c: ['Çıkan, dönen, çantası dolan, hepsi hakkını aldı. Arenan artık adil!']},
  },
  dene: DENE,
}));
