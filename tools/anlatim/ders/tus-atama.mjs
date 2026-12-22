// 93. ders: tuş atama. Tuşa script bağlamak, etkin koşulu, basma ve bırakma, tuş bypass, dolu tuşu ezmeden kurmak, kısa bas ve uzun tut. Gösterilerin örnekleri: B tuşuna havai fişek, fitil, E ile çanta, müzik tuşu. Biçim: ../OKU.md
import {GIRIS, OZET, S, UCLU, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\bsetHotkeyOverride\b/g, 'set hatki ovırayd'], [/\bisHotkeyOverride\b/g, 'iz hatki ovırayd'], [/\bgetHotkeyScript\b/g, 'get hatki skript'], [/\bsetHotkey\b/g, 'set hatki'], [/\bbypass\b/g, 'baypas'], [/\bBypass\b/g, 'Baypas'], [/\bmain\b/g, 'meyn'], [/\bdown\b/g, 'davn'], [/\btick\b/g, 'tik'], [/\bguc\b/g, 'güç'], [/\batil\b/g, 'atıl'], [/\byukle\b/g, 'yükle'], [/\btrue\b/g, 'tru'],
  [/\bQ\b/g, 'ku'], [/\bR\b/g, 're'], [/\bG\b/g, 'ge'], [/\bK\b/g, 'ka'], [/\bH\b/g, 'he'], [/\bE\b/g, 'e'], [/\bB\b/g, 'be'], [/\bN\b/g, 'ne'], [/\bM\b/g, 'me']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f)), HZ = ['// ---- Hazır parçalar ----'];
const BEN = 'var p = c.getSubject();', BEN2 = 'var p = c.getSubject(),', YON = '    yon = p.getLook();', SM = 'p.setMotion(yon.x * 1.2, 0.35, yon.z * 1.2);';
const TOZ = F('toz(c, p)', 'var k = p.getPosition();', '', 'c.getWorld().spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.3, k.z, 15, 0.3, 0.1, 0.3, 0.05);', 'c.getWorld().playSound("minecraft:entity.enderdragon.flap", k.x, k.y, k.z, 0.6, 1.4);');
const G1 = ALT(F('atil(c)', BEN2, YON, '', SM, 'toz(c, p);'), TOZ), G2 = ALT(F('atil(c)', BEN2, '    yon = p.getLook(),', '    kalan = p.getStates().add("guc", -1);', '', SM, 'p.sendActionBar("§eKalan güç: " + kalan);', 'toz(c, p);'), TOZ);
// 3: basma ve bırakma
const YUKLE = (...son) => F('yukle(c)', BEN2, '    d = p.getStates();', '', ...BL('if (c.getValue("down") === 1)', 'd.setNumber("yukle_bas", Date.now());', 'p.sendActionBar("§eGüç toplanıyor...");', 'return;'), '', ...son);
const FIRLA = 'p.setMotion(yon.x * sure, 0.25 + sure * 0.2, yon.z * sure);', SN = (hesap = 'Math.min(2, (Date.now() - d.getNumber("yukle_bas")) / 1000)', it = FIRLA) => [`var sure = ${hesap},`, YON, '', it, 'p.sendActionBar("§a" + sure.toFixed(1) + " saniyelik güç");', 'toz(c, p);'];
const G3 = (...son) => ALT(YUKLE(...son), TOZ), G3B = G3('// buraya bırakınca olacaklar'), G3C = G3(...SN());
// 4: tuş bypass
const HAZ4 = [F('main(c)', 'kip(c);'), HZ, YUKLE(...SN()), TOZ], K4 = (kip, girdi = ['']) => ALT(F('kip(c)', ...kip), F('girdi(c)', ...girdi), ...HAZ4);
const ACIK = '    acik = !p.isHotkeyOverride();', KUR4 = 'p.setHotkeyOverride(acik);', YAZ4 = 'p.getStates().setNumber("yetenek_kipi", acik ? 1 : 0);', DE4 = 'p.sendActionBar(acik ? "§aYetenek kipi açık" : "§7Yetenek kipi kapalı");', GERI = 'p.setHotkeyOverride(p.getStates().getNumber("yetenek_kipi") === 1);';
const KIP = [BEN2, ACIK, '', KUR4, YAZ4, DE4], GIR = [BEN, '', GERI], B4 = K4([BEN, '', 'p.setHotkeyOverride(true);', 'p.sendActionBar("§aYetenek kipi açık");']), C4 = K4(KIP, GIR);
// 6: tuş takımı
const TABLO = (n = 37, ad = 'K') => ['var TUSLAR = [', '    { kod: 19, ad: "R", fonksiyon: "atil", birak: false },', `    { kod: ${n}, ad: "${ad}", fonksiyon: "kalkan", birak: false },`, '    { kod: 35, ad: "H", fonksiyon: "sifa", birak: false }', '];'];
const SAHIP = 'var sahip = sunucu.getHotkeyScript(t.kod);', DOLU = 'if (sahip && sahip !== ben) return c.send("§c" + t.ad + " tuşu dolu: §f" + sahip);', KUR6 = 'sunucu.setHotkey(t.kod, ben, t.fonksiyon, t.birak);', DE6 = 'c.send("§a" + t.ad + " §7kuruldu: §f" + t.fonksiyon);';
const KURF = (...g) => ['var sunucu = c.getServer(),', '    ben = c.getScript();', '', 'TUSLAR.forEach(function (t)', '{', ...IC(g), '});'], KURI = KURF(SAHIP, '', DOLU, '', KUR6, DE6);
const KALAN = '    kalan = saniye - (Date.now() - d.getNumber("son_" + ad)) / 1000;', SAAT = 'd.setNumber("son_" + ad, Date.now());', BEKLE = BL('if (kalan > 0)', 'p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");', '', 'return false;'), HAZ = (kalan = KALAN, son = [SAAT, '', 'return true;']) => ['var d = p.getStates(),', kalan, '', ...BEKLE, '', ...son];
const HAZ6 = [F('main(c)', 'kur(c);'), HZ, F('atil(c)', BEN2, YON, '', 'if (!hazir(p, "atil", 3)) return;', '', SM, 'toz(c, p);'), F('kalkan(c)', BEN, '', 'if (!hazir(p, "kalkan", 10)) return;', '', 'p.getStates().setNumber("kalkan", 3);', 'p.sendActionBar("§bKalkan: 3");'), F('sifa(c)', BEN, '', 'if (!hazir(p, "sifa", 5)) return;', '', 'p.setHp(Math.min(p.getMaxHp(), p.getHp() + 6));', 'p.sendActionBar("§aŞifa: +6");'), TOZ];
const K6 = (kur, hazir = HAZ(), tablo = TABLO()) => ALT(tablo, F('kur(c)', ...kur), F('hazir(p, ad, saniye)', ...hazir), ...HAZ6), B6 = K6([''], ['return true;'], TABLO(34, 'G')), C6 = K6(KURI);
// 7: kısa bas, uzun tut
const HAZ7 = [HZ, F('hafif(c, p)', 'var yon = p.getLook();', '', 'p.setMotion(yon.x * 0.5, 0.2, yon.z * 0.5);', 'c.send("§fHafif adım");'), F('agir(c, p)', 'var yon = p.getLook();', '', 'p.setMotion(yon.x * 1.6, 0.45, yon.z * 1.6);', 'toz(c, p);', 'c.send("§6Ağır atılış");'), F('main(c)', 'c.send("§7R tuşuna kısa bas, sonra basılı tut.");'), TOZ];
const K7 = (bas, tut) => ALT(['var ESIK = 8;'], F('bas(c)', ...bas), F('tut(c, ad, no)', ...tut), ...HAZ7), D7B = [BEN2, '    d = p.getStates(),', '    ad = p.getName();', ''];
const NO = 'var no = d.add("bas_no", 1);', NOYAZ = 'd.setNumber("basili", no);', IS7 = 'c.scheduleScript(ESIK, function (c2) { tut(c2, ad, no); });', VAR7 = 'if (!d.has("basili")) return;', SIL = 'd.reset("basili");', HAF = 'hafif(c, p);', PL = 'var p = c.getServer().getPlayer(ad);', TUTMA = 'if (!p || p.getStates().getNumber("basili") !== no) return;', SIL2 = 'p.getStates().reset("basili");', AGIR = 'agir(c, p);';
const BASI = [NO, '', NOYAZ, IS7, 'return;'], BASF = (ic = BASI, son = [VAR7, '', SIL, HAF]) => [...D7B, ...BL('if (c.getValue("down") === 1)', ...ic), '', ...son], TUTF = [PL, '', TUTMA, '', SIL2, AGIR], B7 = K7([BEN, '', 'if (c.getValue("down") === 1) hafif(c, p);'], ['']), C7 = K7(BASF(), TUTF);
// ---- Kurulumlar (panel adımları) ----
const TU = (tus, fonksiyon, {birak = false, ad = 'guc', bloklar = []} = {}) => ({tur: 'tus', tus, birak, tetik: [{tur: 'script', siklik: 1, ad, fonksiyon, satirici: false, kod: ''}], kosul: {kip: 'kosul', bloklar, ifade: ''}}), KU = (scriptler, ...hotkeys) => S(scriptler, {settings: {}, hotkeys});
const K1 = KU({guc: G1}), K2 = KU({guc: G2}, TU(19, 'atil')), K3 = KU({guc: G3B});
export const KONTROL = {1: [K1], 2: [K2], 3: [K3, G3C], 4: [B4, C4], 6: [B6, C6], 7: [B7, C7]};
// ---- Gösterilerin örnekleri: B tuşuna havai fişek ----
const PATLAT = F('patlat(c, k, n)', 'c.getWorld().spawnParticles(mappet.getParticleType("fireworksSpark"), true, k.x, k.y + 3, k.z + 4, n, 0.9, 0.7, 0.9, 0.05);', 'c.getWorld().playSound("minecraft:entity.firework.blast", k.x, k.y, k.z, 1, 1);'), AT = F('at(c)', BEN, '', 'patlat(c, p.getPosition(), 60);', 'p.sendActionBar("§dHavai fişek!");');
const F1 = KU({fisek: ALT(AT, PATLAT)}), F2 = KU({fisek: ALT(F('at(c)', BEN2, '    kalan = p.getStates().add("fisek", -1);', '', 'patlat(c, p.getPosition(), 60);', 'p.sendActionBar("§dKalan fişek: " + kalan);'), PATLAT)}, TU(48, 'at', {ad: 'fisek'}));
const D3 = ALT(F('fitil(c)', BEN2, '    d = p.getStates();', '', ...BL('if (c.getValue("down") === 1)', 'd.setNumber("fitil_bas", Date.now());', 'p.sendActionBar("§eFitil yanıyor...");', 'return;'), '', 'patlat(c, p.getPosition(), 6);'), F('main(c)', 'c.send("§7B tuşunu basılı tut.");'), PATLAT);
const D4 = ALT(F('kip(c)', BEN, '', 'p.setHotkeyOverride(true);', 'c.send("§7Bypass: " + (p.isHotkeyOverride() ? "§aaçık" : "§ckapalı"));'), AT, PATLAT);
const D6 = ALT(F('main(c)', 'var sunucu = c.getServer(),', '    kod = 48,', '    sahip = sunucu.getHotkeyScript(kod);', '', 'c.send("§7Sahibi: §f" + (sahip || "yok"));', '', 'sunucu.setHotkey(kod, c.getScript(), "at", false);', 'c.send("§aFişek kuruldu");'), AT, PATLAT);
const D7 = ALT(['var ESIK = 100;'], F('bas(c)', ...D7B, 'if (c.getValue("down") !== 1) return d.reset("fitil");', '', 'd.setNumber("fitil", 1);', 'c.scheduleScript(ESIK, function (c2) { bak(c2, ad); });'), F('bak(c, ad)', PL, '', 'if (!p || p.getStates().getNumber("fitil") !== 1) return;', '', 'patlat(c, p.getPosition(), 150);', 'c.send("§dBüyük fişek patladı!");'), PATLAT);
// ---- Dünyalar: adımların ortam satırlarıyla aynı ----
const NB = (tuslar, kontrol, o = {}) => ({dunya: 'nobet', kip: 0, gorus: 1, varliklar: [], tuslar, kontrol, ...o}), KILIC = {esyalar: ['diamond_sword']};
const O1 = NB([], [['tus', 'R', 'Atıl']]), O2 = {...O1, defterGoster: true, defter: {guc: 2}}, O3 = NB([], [['tus', 'Q', 'Basılı tut']], KILIC);
const O4 = (birak = true, o = {}) => NB([{tus: 'Q', fonksiyon: 'yukle', birak}], [['tus', 'Q', 'Basılı tut'], ['fonk', 'main', 'Kipi aç kapat'], ['kapat', 5, 'Kapat aç'], ['tusDurum']], {...KILIC, olaylar: {player_login: 'girdi'}, ...o});
const O6 = NB([{tus: 'G', script: 'harita', fonksiyon: 'ac'}], [['tus', 'R', 'Atıl'], ['tus', 'G', '?'], ['tus', 'K', '?'], ['tus', 'H', 'Şifa'], ['tusDurum']], {can: 8}), O7 = (birak = true, o = {}) => NB([{tus: 'R', fonksiyon: 'bas', birak}], [['tus', 'R', 'Kısa bas ya da tut']], o);
const OB = NB([], [['tus', 'B', 'Fişek']]), OB2 = {...OB, defterGoster: true, defter: {fisek: 1}}, OB3 = NB([{tus: 'B', fonksiyon: 'fitil', birak: false}], [['tus', 'B', 'Fitil']]), OE = NB([{tus: 'E', fonksiyon: 'at'}], [['tus', 'E', 'Fişek'], ['fonk', 'kip', 'Bypass'], ['kapat', 5, 'Kapat aç'], ['tusDurum']]);
const OM = NB([{tus: 'B', script: 'muzik', fonksiyon: 'cal'}, {tus: 'N', script: 'telsiz', fonksiyon: 'ac'}], [['tus', 'B', '?'], ['tus', 'N', '?'], ['tus', 'M', '?'], ['tusDurum']]), OB7 = NB([{tus: 'B', fonksiyon: 'bas', birak: false}], [['tus', 'B', 'Büyük fişek'], ['sonra', 60, '3 saniye geç']]), OSON = NB([{tus: 'Q', fonksiyon: 'yukle', birak: false}], [['tus', 'Q', 'Basılı tut']]);
// ---- Tahta ----
const KP = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const B = (yazi, r, an, son, o) => ({t: 'buyuk', x: 0, w: 1920, y: 800, yazi, punto: 150, r, an, ...(son ? {son} : {}), ...o}), KAGIT = (x, y, w, baslik, isler, an, son) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(son ? {gizle: son} : {})}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o});
const ZA = (an, k) => { if (typeof an === 'number') return an + k; const [z, e = 0] = an.split('+'), t = +e + k; return t ? `${z}${t > 0 ? '+' : ''}${t}` : z; }, YV = (n) => Math.round(n * 100) / 100, TOP = (an, x, y, z, n = 14, d = 0.3, ad = 'cloud') => [an, ad, YV(x), YV(y), YV(z), n, d, 0];
/** Klavye tuşu: verilen her zamanda bir kez basılır */
const TUS = (x, y, boy, yazi, ...an) => (an.length ? an : [-99]).map((z, i) => ({t: 'tus', x, y, boy, yazi, bas: z, gir: i ? ZA(z, -22) : 6 + (x % 7), ...(i ? {goster: ZA(z, -13)} : {})}));
const BOS = [...KP('air', -14, 64, -4, 14, 74, 24), ...KP('grass', -7, 63, -3, 8, 63, 14)], ON = [[0, 0.5, 1.4, 0, 3, 1.7]], YAN = [[0, -5.6, 5, -90, 16, 2.8]], ARABA = (r) => [...KP('wool', 0, 64, 5, 1, 64, 7, r), ...KP('stained_glass', 0, 65, 6, 1, 65, 6, 0)], KIR = 'angryVillager';
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], OY_ = (z) => [z, 'fare', 'oyun'], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], BAS = (z, yol) => [z, 'panelbas', yol], CAL = (z) => [z, 'tikla', 'calistir'], IPU = [['ipucu']], IK = '        ', FN = (z, fonksiyon) => [z, 'olay', {tur: 'fonk', fonksiyon}];
/** Anlatıcının basılı tutması: basınca yalnız basma haberi gider (gösterinin tuşu birak: false), bırakınca fonksiyon değersiz çalışır */
const TUT = (bas, birak, tus, fonk) => [BAS(bas, 'tus/' + tus), [bas, 'etiket', 'panel:tus/' + tus, 'basılı tutuyorum', 'sari', birak], FN(birak, fonk)];
const KAPAT = (z) => [[z, 'panelbas', 'bitti'], [ZA(z, 14), 'panelbas', 'bitti'], [ZA(z, 28), 'panelkapat']], KY = (yol, z = '@0:şu') => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]];
/** dene kısaltmaları: tuş kaydını aç, koşulunu aç, tek ve iki kaplamayı kapatıp paneli kapat, scripti değiştirip kapat */
const AC = [['bas', 'panelAc'], ['bas', 'kisayol']], ACK = [...AC, ['bas', 'alan/kosul']], KPT = [['bas', 'bitti'], ['bas', 'kapat']], KPT2 = [['bas', 'bitti'], ...KPT], GK = (kod) => [['bas', 'panelAc'], ['bas', 'bolum/scripts'], ['kod', kod], ['bas', 'kapat']];

export default ders(oku({
  slug: 'tus-atama', no: 93, seviye: 'zor', baslik: 'Tuş atama',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 4, kod: C4, ortam: OSON, duzen: 'oyun', on: 0.9, art: 1, c: [
      'Elimde ne asa var ne kılıç. Yalnız Q tuşunu basılı tutuyorum, güç toplanıyor.',
      ['Ve bırakıyorum. Uçtum!', null, 0.4],
    ], i: [FN('@0', 'girdi'), ...TUT('@0:basılı', '@1:bırakıyorum', 'Q', 'yukle'), ['@1:uçtum', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 6, kod: C6, ortam: O6, duzen: 'oyun', on: 0.5, art: 1, c: [
      'Kod bir kez çalışıyor, üç tuşum birden kuruluyor.',
      ['R ile atılıyorum, H ile canım doluyor. Hepsini bugün sen kuracaksın.', null, 0.3],
    ], i: [FN('@0:çalışıyor', 'main'), SOH('@0:üç'), BAS('@1:r', 'tus/R'), BAS('@1:h', 'tus/H'), ['@1:doluyor', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: K1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Kalkanın da var artık. Ama bütün güçlerin eline bir eşya istiyor.',
      'Bugün onları tuşlara bağlıyorsun. Basmayla bırakmayı ayıracak, Q tuşunun eski huyunu susturacak, tek tuşa iki yetenek sığdıracaksın.',
    ], perde: {gorsel: GIRIS(93, 'Zor', 'Tuş atama', [['Tuşa yetenek bağla', '@1:tuşlara'], ['Bas, tut, bırak', '@1:basmayla'], ['Q eşya atmasın', '@1:q'], ['Tek tuş, iki yetenek', '@1:tek']])}},
    // ---- 1: tuşa bağla ----
    {ad: 'piyano', kisim: 'anlat', bolum: 'Boş tuşa bir iş', gosteri: true, adim: 1, kurulum: K1, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Piyanoda her tuşun bir sesi vardır. Klavyende de her tuşun bir işi. Q eşya atar, E çantanı açar.',
      'R ise boş duruyor, basınca hiçbir şey olmaz. Ona kendi sesini sen vereceksin.',
      'Bunun için bir kayıt açarsın. Kayıtta üç şey yazar. Hangi tuş, hangi iş, ne zaman.',
    ], perde: {gorsel: [
      OYUN(560, 30, 800, 560, 'Oyun', {gizle: '@2-6', bak: ON, canlilar: [{tur: 'player', ad: 'Sen', x: 0.5, z: 5, yon: 180, el: 'iron_sword', bit: '@0:atar'}, {tur: 'player', ad: 'Sen', x: 0.5, z: 5, yon: 180, bas: '@0:atar', salla: ['@0:çantanı', '@1:kendi']}, {tur: 'item', el: 'iron_sword', x: -0.9, z: 4.2, yon: 0, bas: '@0:atar'}], ek: [[0, BOS]], parcacik: [TOP('@1:kendi', 0.5, 65, 4.6, 24, 0.5), TOP('@1:sesini', 0.5, 65, 4.6, 24, 0.5, 'note')]}),
      ...TUS(560, 740, 210, 'Q', 14, '@0:q'), ...TUS(960, 740, 210, 'E', 24, '@0:çantanı'), ...TUS(1360, 740, 210, 'R', 34, '@1:r', '@1:basınca', '@1:kendi'),
      ...[[360, 'eşya atar', 'sari', '@0:eşya'], [760, 'çanta açar', 'mavi', '@0:çantanı']].map(([x, yazi, r, an]) => B(yazi, r, an, undefined, {x, w: 400, y: 880, punto: 66})), B('boş', 'pembe', '@1:boş', '@1:kendi', {x: 1160, w: 400, y: 880, punto: 66}), B('atıl!', 'yesil', '@1:kendi', undefined, {x: 1160, w: 400, y: 880, punto: 66}),
      KAGIT(610, 70, 700, 'Tuş kaydı', [['Hangi tuş: R', '@2:hangi'], ['Hangi iş: atıl', '@2:hangi#2'], ['Ne zaman: gücüm varsa', '@2:ne']], '@2'),
    ]}},
    {ad: 'fisek', gosteri: true, adim: 1, kurulum: F1, panel: 'settings', ortam: OB, duzen: 'oyun', on: 0.5, art: 1.2, c: [
      'Boş bir tuşa havai fişek bağlayalım. Tuş listesi, sunucu ayarlarının en üstündedir.',
      ['Bir kayıt ekliyorum. Tuşu listeden seçiyorum, B olsun. İstersen kutuya basıp klavyeden de verirsin.', null, 0.2],
      ['Tetikleyicisi bir script. Adı fişek, çalışacak fonksiyonu at.', null, 0.2],
      'Fonksiyonu boş bırakırsan main aranır. Bu scriptte main yok, tuş sessiz kalırdı.',
      ['Kapatıp B tuşuna basıyorum. İşte bu!', null, 0.2],
    ], i: [['@0:tuş', 'isaret', 'panel:kisayol', '@0:en'], BAS('@0:en', 'kisayol'), BAS('@1:kayıt', 'blok+'), ['@1:tuşu', 'panelsec', 'alan/tus/liste', '48'], ['@1:kutuya', 'fare', 'panel:alan/tus/bas'], BAS('@2:tetikleyicisi', 'alan/tetik'), BAS('@2:tetikleyicisi+24', 'blok+'), BAS('@2:script', 'tur/script'), ['@2:adı', 'panelsec', 'alan/ad', 'fisek'], ['@2:fonksiyonu', 'panelyaz', 'alan/fonksiyon', 'at'], ['@3:boş', 'isaret', 'panel:alan/fonksiyon', '@3!'], ...KAPAT('@4:kapatıp'), BAS('@4:basıyorum', 'tus/B'), ['@4:işte', 'kutla', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. R tuşuna güç scriptinin atıl fonksiyonunu bağla.',
      'Sonra paneli kapat ve R tuşuna bas.',
    ], i: [...KY('kisayol', '@0:r'), GOR('@0:fonksiyonunu'), ['@1:paneli', 'fare', 'panel:kapat'], ['@1:r', 'fare', 'panel:tus/R']]},
    // ---- 2: etkin koşulu ----
    {ad: 'bedava', bolum: 'Jetonun varsa çalışır', gosteri: true, adim: 2, kurulum: K2, ortam: O2, duzen: 'oyun', on: 0.5, art: 0.8, c: [
      'Atılmak bedava olmasın. Artık her basış defterden bir güç yiyor, bende iki tane var.',
      ['Bir kez, iki kez, bir kez daha!', null, 0.2],
      ['Güç eksi bire düştü, tuş yine de çalıştı. Kimse gücün var mı diye sormuyor.', null, 0.6],
    ], i: [['@0:defterden', 'fare', 'defter'], ['@0:defterden', 'isaret', 'defter', '@0!'], BAS('@1', 'tus/R'), BAS('@1:iki', 'tus/R'), BAS('@1:daha', 'tus/R'), ['@2:eksi', 'fare', 'defter'], ['@2:eksi', 'isaret', 'defter', '@2!']]},
    {ad: 'otomat', gosteri: true, adim: 2, kurulum: K2, ortam: O2, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'İçecek otomatını düşün. Jeton atmadan düğmeye basarsan hiçbir şey düşmez. Düğme bozuk değil, jetonun yok.',
      'Tuşun da bir jeton yuvası var, adı etkin koşulu. Koşul tutarsa script çalışır, tutmazsa tuş susar.',
    ], perde: {gorsel: [
      OYUN(290, 40, 820, 690, 'Otomat', {bak: [[0, 0.8, 1.2, 0, 6, 2.2]], canlilar: [{tur: 'player', ad: 'Sen', x: 2.7, z: 5.6, yon: -40, salla: ['@0:basarsan', '@1:tutarsa', '@1:tutmazsa+8']}, {tur: 'item', el: 'potion', x: 0.9, z: 5.9, yon: 0, bas: '@1:çalışır'}], ek: [[0, [...BOS, ...KP('wool', -1, 64, 7, 2, 67, 7, 14), ...KP('glass', 0, 66, 7, 1, 66, 7), ...KP('wool', 0, 64, 7, 1, 64, 7, 15), ['stone_button', 2, 65, 6, 3]]]], parcacik: [TOP('@0:hiçbir', 0.9, 65.2, 6, 8, 0.4, KIR), TOP('@1:çalışır', 0.9, 64.6, 5.9, 20, 0.4), TOP('@1:susar', 0.9, 65.2, 6, 8, 0.4, KIR)]}),
      {t: 'kutu', x: 1200, y: 190, boy: 400, ad: 'jeton', r: 'sari', gir: 8, goster: 8, deger: [[12, '0'], ['@1:jeton', '1'], ['@1:tutmazsa', '0']]},
      B('Bas bakalım', 'mavi', 8, '@0:hiçbir'), B('Jeton yok, düşmez', 'pembe', '@0:hiçbir', '@1'), B('Etkin koşulu', 'sari', '@1:adı', '@1:koşul'), B('Tutarsa çalışır', 'yesil', '@1:koşul', '@1:tutmazsa'), B('Tutmazsa susar', 'pembe', '@1:tutmazsa'),
    ]}},
    {ad: 'sonfisek', gosteri: true, adim: 2, kurulum: F2, panel: 'settings', ortam: OB2, duzen: 'oyun', on: 0.5, art: 1.2, c: [
      'Bir tek fişeğim kaldı. Tuşun kaydını açıp etkin koşuluna giriyorum.',
      ['Durum ekliyorum. Anahtarı fişek, en az bir olsun.', null, 0.2],
      ['Hedefi de özne yapıyorum. Genel kalırsa sunucunun defterine bakar, tuş hiç çalışmaz.', null, 0.2],
      ['Kapattım, bir fişek! Bir daha basıyorum. Tuş sustu, defter sıfırda kaldı.', null, 0.2],
    ], i: [['@0:tek', 'fare', 'defter'], BAS('@0:kaydını', 'kisayol'), BAS('@0:etkin', 'alan/kosul'), BAS('@1:durum', 'blok+'), BAS('@1:ekliyorum', 'tur/state'), ['@1:anahtarı', 'panelyaz', 'alan/id', 'fisek'], ['@1:en', 'panelsec', 'alan/kiyas', '>='], ['@1:bir', 'panelyaz', 'alan/deger', '1', 1], ['@2:hedefi', 'panelsec', 'alan/hedef', 'subject'], ['@2:genel', 'isaret', 'panel:alan/hedef', '@2!'], ...KAPAT('@3'), BAS('@3:fişek', 'tus/B'), BAS('@3:basıyorum', 'tus/B'), ['@3:defter', 'fare', 'defter'], ['@3:defter', 'isaret', 'defter', '@3!']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. R tuşunun etkin koşuluna yaz. Oyuncunun güç durumu sıfırdan büyükse çalışsın.',
      'Sonra paneli kapat, üç kez bas. Üçüncüde kımıldamamalısın.',
    ], i: [...KY('kisayol', '@0:r'), GOR('@0:oyuncunun'), ['@1:üç', 'fare', 'panel:tus/R']]},
    // ---- 3: basma ve bırakma ----
    {ad: 'yay', bolum: 'Bas, tut, bırak', gosteri: true, adim: 3, kurulum: K3, ortam: O3, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Yayı düşün. Gerersin, beklersin, bırakırsın. Ok, sen bırakınca uçar.',
      'Tuşun da iki anı var. Basınca bir haber gelir, bırakınca bir haber daha. Arada kimse bir şey söylemez.',
      'O yüzden basınca saati yazarsın. Bırakınca saate bir daha bakar, farkı bulursun.',
      'İkinci haber için, tuş kaydında aç kapat modu işaretli olmalı.',
    ], perde: {gorsel: [
      OYUN(270, 40, 820, 690, 'Yay', {bak: YAN, canlilar: [{tur: 'player', ad: 'Sen', x: 0.5, z: 1.6, yon: 0, el: 'bow', salla: ['@0:bırakınca', '@2:bırakınca']}, ...['@0:bırakınca', '@2:bırakınca'].map((z) => ({tur: 'arrow', x: 0.5, y: 65.3, z: 2.4, yon: 0, bas: z, yol: [[z, 0.5, 2.4], [ZA(z, 12), 0.5, 8.6]]}))], ek: [[0, [...BOS, ...KP('wool', -1, 64, 9, 1, 66, 9, 0), ['wool', 0, 65, 9, 14]]]], parcacik: ['@0:bırakınca', '@2:bırakınca'].map((z) => TOP(ZA(z, 12), 0.5, 65.4, 8.6, 14, 0.2, 'crit'))}),
      ...TUS(1420, 210, 250, 'Q', -99, '@0:gerersin', '@0:bırakırsın', '@1:basınca', '@1:bırakınca'),
      KAGIT(1150, 370, 540, 'Defter', [['Bastım: 10,0', '@2:saati'], ['Bıraktım: 11,5', '@2:saate'], ['Fark: 1,5 saniye', '@2:farkı']], '@2', '@3-4'), KAGIT(1150, 370, 540, 'Tuş kaydı', [['Tuş: Q', '@3'], ['Aç/kapat: açık', '@3:aç']], '@3'),
      ...[['Bırakınca uçar', 'sari', '@0:bırakırsın', '@1'], ['Bastın: down 1', 'mavi', '@1:basınca', '@1:bırakınca'], ['Bıraktın: down 0', 'yesil', '@1:bırakınca', '@2'], ['Farkı bul', 'sari', '@2', '@3'], ['İkinci haber gelsin', 'pembe', '@3']].map((b) => B(b[0], b[1], b[2], b[3], {y: 850})),
    ]}},
    {ad: 'fitil', gosteri: true, adim: 4, kod: D3, ortam: OB3, duzen: 'esit', on: 0.5, art: 1, c: [
      'Fişeğe bir fitil taktım. Basınca saati yazıyor, bırakınca patlıyor. Uzun tutuyorum.',
      ['Pıt! Ne kadar tuttuğum hiç fark etmedi.', null, 0.3],
      ['Şimdiki saatten yazdığım saati çıkarıyorum. Bine bölünce saniye olur. Fişek de o kadar büyüsün.', null, 0.2],
      ['Bir daha uzun tutuyorum.', null, 0.2],
      ['Gökyüzü doldu!', null, 1.4],
    ], i: [FN('@0', 'main'), ['@0:saati', 'isaret', '8:d.setNumber("fitil_bas", Date.now());', '@0:bırakınca'], ['@0:bırakınca', 'isaret', '13:patlat(c, p.getPosition(), 6);', '@0:uzun'], ...TUT('@0:uzun', '@1', 'B', 'fitil'), OY_('@1:ne'), ['@2:şimdiki', 'ekle', 12, '    var sure = (Date.now() - d.getNumber("fitil_bas")) / 1000;\n'], ['@2:fişek', 'degistir', 15, '6)', 'sure * 80)'], ...TUT('@3:uzun', '@4', 'B', 'fitil'), ['@4:doldu', 'kutla', 'oyun']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Bırakınca olacakları yaz. Geçen saniyeyi bul, en çok iki say, baktığın yöne o hızla fırlat.',
      'Yukarıya da biraz it. Sıfır virgül yirmi beş, artı sürenin beşte biri.',
      'Sonra Q tuşunu yükle fonksiyonuna bağla. Aç kapat modunu işaretlemeyi unutma!',
    ], i: [['@0:bırakınca', 'isaret', '13:// buraya', '@1'], GOR('@0:geçen'), GOR('@1:yukarıya'), ...KY('bolum/settings', '@2:q')]},
    // ---- 4: tuş bypass ----
    {ad: 'dustu', bolum: 'Tuşun eski huyu', gosteri: true, adim: 4, kod: B4, ortam: O4(false), duzen: 'oyun', on: 0.5, art: 0.9, c: [
      'Bu kez elimde kılıcım var. Q tuşunu basılı tutuyorum.',
      ['Uçtum! Ama kılıcım nerede?', null, 0.3],
      ['Daha basarken yere düştü. Q eşya atar, o eski iş hâlâ duruyor.', null, 0.4],
    ], i: [FN('@0', 'girdi'), ['@0:kılıcım', 'fare', 'hotbar'], ...TUT('@0:basılı', '@1', 'Q', 'yukle'), ['@1:kılıcım', 'fare', 'hotbar'], ['@1:kılıcım', 'isaret', 'hotbar', '@2'], SOH('@2:q'), ['@2:q', 'isaret', 'sohbet', '@2!']]},
    {ad: 'sinema', gosteri: true, adim: 4, kod: B4, ortam: O4(), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Sinemaya girince telefonunu sessize alırsın. Tuşta bunu setHotkeyOverride yapar, adı da tuş bypass.',
      'Ama filmden sonra sesi açmayı unutursan kimse sana ulaşamaz. Oyuncu da bir daha eşya atamaz.',
      'Bir de, oyuncu çıkınca bu ayar silinir. Kalsın istiyorsan deftere yazar, girişte geri açarsın.',
    ], perde: {gorsel: UCLU([
      ['Bypass açık', 'Q eşya atmaz', 6, {bak: ON, canlilar: [{tur: 'player', x: 0.5, z: 4.6, yon: 180, el: 'iron_sword', salla: ['@0:tuşta', '@0:tuş']}], ek: [[0, BOS]], parcacik: [TOP('@0:setHotkeyOverride', 0.5, 65, 4.2, 20, 0.5)]}],
      ['Hep açık kalırsa', 'Hiç atamaz', '@1', {bak: ON, canlilar: [{tur: 'player', x: 0.5, z: 4.6, yon: 180, el: 'iron_sword', salla: ['@1:oyuncu', '@1:eşya'], unlem: '@1:oyuncu'}], ek: [[0, BOS]], parcacik: [TOP('@1:eşya', 0.5, 65.6, 4.2, 8, 0.5, KIR)]}],
      ['Çıkıp girdi', 'Ayar silinmiş', '@2', {bak: ON, canlilar: [{tur: 'player', x: 0.5, z: 4.6, yon: 180, el: 'iron_sword', bit: '@2:çıkınca'}, {tur: 'player', x: 0.5, z: 4.6, yon: 180, bas: '@2:silinir'}, {tur: 'item', el: 'iron_sword', x: -0.5, z: 3.9, yon: 0, bas: '@2:silinir+10'}], ek: [[0, BOS]], parcacik: [TOP('@2:çıkınca', 0.5, 65, 4.6, 24, 0.4), TOP('@2:silinir', 0.5, 65, 4.6, 24, 0.4)]}],
    ], 150)}},
    {ad: 'canta', gosteri: true, adim: 4, kod: D4, ortam: OE, duzen: 'esit', on: 0.5, art: 1, c: [
      'Fişeği E tuşuna bağladım. Çanta açılmasın diye bypass açıyorum.',
      ['Güzel, yalnız fişek patlıyor. Peki aynı düğme kapatır mı?', null, 0.2],
      ['Kapatmadı, hep açık yazıyor. Şimdiki hâlini sorup tersini alıyorum.', null, 0.2],
      ['Kapandı. Bir daha basıyorum, açıldı.', null, 0.2],
      ['Son deneme. Sunucuyu kapatıp açıyorum ve E tuşuna basıyorum. Çanta yine açıldı, bypass uçup gitmiş!', null, 0.2],
    ], i: [BAS('@0:çanta', 'fonk/kip'), BAS('@1', 'tus/E'), BAS('@1:aynı', 'fonk/kip'), SOH('@2:hep'), ['@2:şimdiki', 'degistir', 5, 'true', '!p.isHotkeyOverride()'], BAS('@3', 'fonk/kip'), BAS('@3:basıyorum', 'fonk/kip'), BAS('@4:sunucuyu', 'kapat/5'), BAS('@4:e', 'tus/E'), SOH('@4:çanta'), ['@4:çanta', 'isaret', 'sohbet', '@4!']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Kip fonksiyonu her çalıştığında bypass tersine dönsün. Deftere de bir ya da sıfır yaz.',
      'Girdi fonksiyonu, oyuncu girince çalışır. Defterdeki satıra baksın, bir yazıyorsa kipi geri açsın.',
      'Sonra düğmelerle dene. Q tuşuna bas, sunucuyu kapatıp aç.',
    ], i: [['@0:kip', 'isaret', '5:p.setHotkeyOverride(true);', '@1'], GOR('@0:deftere'), ['@1:girdi', 'isaret', '9:function girdi(c)', '@2'], ['@2:q', 'fare', 'panel:tus/Q'], ['@2:sunucuyu', 'fare', 'panel:kapat/5']]},
    {ad: 'soru', soru: 5, duzen: 'soru', c: ['Şimdi düşün. Oyuncu sohbete merhaba yazıyor, içinde R harfi de var. R tuşuna da atılma bağlı. Ne olur?']},
    // ---- 6: dolu tuş ----
    {ad: 'otopark', bolum: 'Dolu tuşu ezme', gosteri: true, adim: 6, kod: B6, ortam: O6, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Otoparkta dolu yere girersen, oradaki arabayı ezersin. Tuşu koddan kuran setHotkey de böyledir. Sormadan girer.',
      'O yüzden yerin sahibini sor. Boşsa gir. Kendi arabansa yine gir. Başkasınınsa dokunma, haber ver.',
    ], perde: {gorsel: [...UCLU([
      ['G tuşu', '', 4, {bak: ON, canlilar: [{tur: 'villager', x: -1.7, z: 5.2, yon: 160, unlem: '@0:ezersin'}], ek: [[0, [...BOS, ...ARABA(11)]], ['@0:ezersin', ARABA(14)], ['@1-4', ARABA(11)]], parcacik: [TOP('@0:ezersin', 1, 65, 5.4, 30, 0.7, 'largesmoke'), TOP('@0:ezersin', 1, 65.4, 5, 24, 0.6), TOP('@0:sormadan', 1, 65.4, 5, 24, 0.6)]}],
      ['R tuşu', '', '@1:boşsa', {bak: ON, canlilar: [{tur: 'player', x: -1.7, z: 5.2, yon: 160, salla: ['@1:gir']}], ek: [[0, [...BOS, ...KP('wool', 0, 63, 5, 1, 63, 7, 0)]], ['@1:gir', ARABA(14)]], parcacik: [TOP('@1:gir', 1, 65, 5.4, 20, 0.6)]}],
      ['H tuşu', '', '@1:kendi', {bak: ON, canlilar: [{tur: 'player', x: -1.7, z: 5.2, yon: 160, salla: ['@1:yine']}], ek: [[0, [...BOS, ...ARABA(14)]]], parcacik: [TOP('@1:yine', 1, 65, 5.4, 20, 0.6)]}],
    ], 150), OYUN(90, 150, 560, 560, 'G tuşu', {bak: ON, canlilar: [{tur: 'villager', x: -1.7, z: 5.2, yon: 160, unlem: '@1:başkasınınsa'}], ek: [[0, [...BOS, ...ARABA(11)]]], olcek: 0.94, gir: undefined, goster: '@1:başkasınınsa-14'}), ...[[0, 'Ezdin!', 'pembe', '@0:ezersin', '@1-4'], [0, 'Dolu: dokunma', 'pembe', '@1:başkasınınsa'], [1, 'Boş: gir', 'yesil', '@1:boşsa'], [2, 'Senin: gir', 'yesil', '@1:kendi']].map(([i, yazi, r, an, son]) => B(yazi, r, an, son, {x: 90 + i * 590, w: 560, y: 736, punto: 76}))]}},
    {ad: 'muzik', gosteri: true, adim: 6, kod: D6, ortam: OM, duzen: 'esit', on: 0.5, art: 1, c: [
      'Sunucuda B tuşu müzik scriptinin, N tuşu telsizin. Fişeği B tuşuna kuruyorum.',
      ['Kuruldu, ama müziğin tuşu gitti! Bu kayıt kalıcı, sunucu kapansa da böyle kalır.', null, 0.2],
      ['Şu satırı ekliyorum. Tuşun sahibi varsa ve o ben değilsem, dolu yaz ve çık.', null, 0.2],
      ['N tuşunu deniyorum. Dolu dedi, telsize dokunmadı.', null, 0.2],
      ['M ise boş. Kuruldu, basıyorum. Bir kez kurman yeter.', null, 0.2],
    ], i: [CAL('@0:fişeği'), SOH('@1'), ['@1:müziğin', 'isaret', 'sohbet', '@1!'], ['@2:şu', 'ekle', 8, '    if (sahip && sahip !== c.getScript()) return c.send("§cTuş dolu: §f" + sahip);\n'], ['@3', 'degistir', 4, '48', '49'], CAL('@3:deniyorum'), SOH('@3:telsize'), ['@4', 'degistir', 4, '49', '50'], CAL('@4:boş'), BAS('@4:basıyorum', 'tus/M'), OY_('@4:bir')]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Kur fonksiyonu tabloyu gezsin, her tuşun sahibini sorsun. Başkasınınsa dolu yazsın, değilse kursun.',
      'G dolu çıkacak. Kalkanı K tuşuna taşı, numarası otuz yedi.',
      'Hazır fonksiyonu da bekleme süresi. Süre dolmadıysa kalanı göster, hayır de. Dolduysa saati yaz, evet de.',
    ], i: [['@0:kur', 'isaret', '7:function kur(c)', '@1'], ['@1:g', 'isaret', '3:kod: 34, ad: "G"', '@2'], ['@2:hazır', 'isaret', '12:function hazir(p, ad, saniye)'], GOR('@2:kalanı')]},
    // ---- 7: kısa bas, uzun tut ----
    {ad: 'iki', bolum: 'Kısa bas, uzun tut', gosteri: true, adim: 7, kod: B7, ortam: O7(), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Tek tuşa iki yetenek sığar. Kısa basarsan hafif adım, basılı tutarsan ağır atılış.',
      'Ama bastığın an, hangisi olacağını kimse bilemez. O yüzden ileriye bir iş bırakırsın. Sekiz tick sonra bakar, tuş hâlâ basılı mı?',
    ], perde: {gorsel: [...UCLU([
      ['Kısa bas', 'Hafif adım', 6, {bak: [[0, 0.5, -1.6, 0, 12, 3.4]], canlilar: [{tur: 'player', x: 0.5, z: 2.4, yon: 0, yol: [[0, 0.5, 2.4], ['@0:hafif', 0.5, 2.4], ['@0:hafif+10', 0.5, 3.6]]}], ek: [[0, BOS]]}],
      ['Basılı tut', 'Ağır atılış', '@0:basılı', {bak: [[0, 0.5, -1.6, 0, 12, 3.4]], canlilar: [{tur: 'player', x: 0.5, z: 2.4, yon: 0, yol: [[0, 0.5, 2.4], ['@0:ağır', 0.5, 2.4], ['@0:ağır+12', 0.5, 10]]}], ek: [[0, BOS]], parcacik: [TOP('@0:ağır', 0.5, 64.4, 2.4, 30, 0.6)]}],
      ['Sekiz tick sonra', 'Hâlâ basılı mı?', '@1:ileriye', {bak: ON, canlilar: [{tur: 'villager', x: 0.5, z: 4.4, yon: 180, el: 'clock', salla: ['@1:bakar'], unlem: '@1:hâlâ'}], ek: [[0, BOS]]}],
    ], 230), ...[...TUS(370, 110, 170, 'R', '@0:kısa', '@0:hafif', '@1:bastığın'), ...TUS(960, 110, 170, 'R', '@0:basılı', '@1:bastığın')].map((k) => k.goster && k.bas[1] === '0' ? {...k, gir: 0} : k)]}},
    {ad: 'numara', gosteri: true, adim: 7, kod: D7, ortam: OB7, duzen: 'esit', on: 0.5, art: 1.4, c: [
      'Beş saniye basılı tutarsam büyük fişek patlasın. Basınca ileriye bir iş bırakıyor.',
      ['Bastım, hemen bıraktım. Üç saniye geçiyor, bir daha basıp tutuyorum.', null, 0.3],
      ['Üç saniye daha geçti.', null, 0.6],
      ['Patladı, ama beş saniye dolmadı! Birinci basışın işi ikinciyi basılı gördü, kendi basışı sandı.', null, 0.5],
      ['Fırındaki sıra numarası gibi, her basışa bir numara veriyorum. Defterdekiyle tutmayan iş sessizce gidiyor.', null, 0.2],
      ['Aynı iki basış, aynı saniyeler.', null, 0.3],
      ['Bu kez patlamadı!', null, 1.2],
    ], i: [FN('@0', 'bas'), ['@0:ileriye', 'isaret', '12:c.scheduleScript(ESIK', '@0!'], BAS('@1:bastım', 'tus/B'), FN('@1:hemen', 'bas'), BAS('@1:üç', 'sonra/60'), BAS('@1:basıp', 'tus/B'), BAS('@2:üç', 'sonra/60'), FN('@3', 'bas'), OY_('@3'), ['@3:kendi', 'fare', '19:p.getStates()'],
      ['@4:her', 'ekle', 10, '    var no = d.add("fitil_no", 1);\n'], ['@4:numara#2', 'degistir', 13, '1)', 'no)'], ['@4:veriyorum', 'degistir', 14, 'ad)', 'ad, no)'], ['@4:defterdekiyle', 'degistir', 17, 'ad)', 'ad, no)'], ['@4:tutmayan', 'degistir', 21, '1)', 'no)'],
      FN('@5-20', 'bas'), BAS('@5:aynı', 'tus/B'), FN('@5:iki', 'bas'), BAS('@5:basış', 'sonra/60'), BAS('@5:aynı#2', 'tus/B'), BAS('@5:saniyeler', 'sonra/60'), FN('@6', 'bas'), SOH('@6:patlamadı')]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. Basınca numara al, deftere yaz, eşik dolunca tut fonksiyonunu çağıracak işi bırak.',
      'Tut fonksiyonu baksın. Numara hâlâ aynıysa satırı silsin, ağır atılışı başlatsın.',
      'Bırakınca satır duruyorsa sil, hafif adımı at. Durmuyorsa ağır olan çoktan gitti, hiçbir şey yapma.',
    ], i: [['@0:basınca', 'isaret', '7:if (c.getValue("down") === 1)', '@1'], ['@1:tut', 'isaret', '10:function tut(c, ad, no)', '@2'], GOR('@2:hafif'), ['@2:durmuyorsa', 'fare', 'panel:tus/R']]},
    // ---- Kendi oyununda ----
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi dünyana geç. Tuşlar sunucudaki herkese açılır, o yüzden boş bir deneme dünyasında kur.',
      'Kipi açtığın hâlde Q eşya atıyorsa, Mappet ayarlarındaki izne bak. Yaptıkça işaretle.',
    ], i: [['@0:tuşlar', 'fare', 'madde-0'], ['@1:kipi', 'fare', 'madde-2'], ['@1:yaptıkça', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kod: C6, ortam: O6, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Tuş kaydında tuş, iş ve etkin koşulu durur. Aç kapat modu bırakmayı da haber verir.',
      'Koddan kurarken tuşun sahibini sor. Bypass açarsan, kapatma yolunu da bırak.',
    ], perde: {gorsel: OZET([['Kayıt: tuş, iş, etkin koşulu', '@0:tuş'], ['Bas: down 1, bırak: down 0', '@0:aç'], ['Kurmadan sahibini sor', '@1:koddan'], ['Bypass: kapatma yolu bırak', '@1:bypass']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Yeteneklerin artık parmağının ucunda, eline sağlık! Ama hâlâ çıplak duruyorlar. Sıradaki derste vuruştan önce kolunu gerecek, sonra toparlanacaksın.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu'], goster: 's1-goster', baska: false,
      kilavuz: [
        {ad: 'k-ayar', bitti: [{panel: 'kisayol'}, {panel: 'bitti'}, {kod: '"fonksiyon":"atil"'}]}, {ad: 'k-liste', bitti: [{panel: 'bitti'}, {kod: '"fonksiyon":"atil"'}]}, {ad: 'k-ekle', bitti: {kod: '"tur":"tus"'}}, {ad: 'k1-tus', bitti: {kod: '"tus":19,'}}, {ad: 'k-tetik', bitti: {kod: '"tur":"script"'}},
        {ad: 'k-script', bitti: {kod: '"ad":"guc"'}}, {ad: 'k1-fonk', bitti: {kod: '"fonksiyon":"atil"'}}, {ad: 'k-kapat', bitti: {acik: false}},
      ],
      durum: [
        {kod: '"hotkeys":\\[\\]', ad: 's1-bos'}, {kod: '"tur":"tus","tus":0,', ad: 's-tussuz', iyi: true}, {kod: '"tetik":\\[\\]', ad: 's-tetiksiz', iyi: true}, {kod: '"tetik":\\[\\{"tur":"(?!script)', ad: 's-tur'}, {kod: '"tur":"script"[^}]*"ad":""', ad: 's-adsiz'}, {kod: '"ad":"guc","fonksiyon":""', ad: 's1-fonksiz', iyi: true}, {kod: '"ad":"guc","fonksiyon":"(?!atil")', ad: 's1-fonkad'},
        {yok: '"tus":19,', ad: 's1-tus'}, {kod: '"bloklar":\\[\\{', ad: 's1-kosul'}, {kod: '"kip":"ifade"', ad: 's1-kosul'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu'], goster: 's2-goster', baska: false,
      kilavuz: [
        {ad: 'k-ayar', bitti: [{panel: 'kisayol'}, {panel: 'bitti'}, {kod: '"hedef":"subject"'}]}, {ad: 'k-liste', bitti: [{panel: 'bitti'}, {kod: '"hedef":"subject"'}]}, {ad: 'k2-kosul', bitti: {kod: '"tur":"state"'}}, {ad: 'k2-ad', bitti: {kod: '"id":"guc"'}}, {ad: 'k2-kiyas', bitti: {kod: '"kiyas":">'}}, {ad: 'k2-ozne', bitti: {kod: '"hedef":"subject"'}}, {ad: 'k-kapat', bitti: {acik: false}},
      ],
      durum: [
        {kod: '"kip":"ifade"', ad: 's2-ifade'}, {kod: '"kosul":\\{"kip":"kosul","bloklar":\\[\\]', ad: 's2-bos'}, {kod: '"bloklar":\\[\\{"tur":"(?!state)', ad: 's2-tur'}, {kod: '"tur":"state"[^}]*"id":""', ad: 's2-adsiz'}, {kod: '"tur":"state"[^}]*"hedef":"(?!subject)', ad: 's2-genel'}, {kod: '"degil":true', ad: 's2-degil'}, {kod: '"kiyas":"=="', ad: 's2-esit'}, {kod: '"kiyas":"<', ad: 's2-kucuk'},
        {kod: '"kiyas":">=","deger":0', ad: 's2-sifir'}, {kod: '"kiyas":">=?","deger":[1-9]', ad: 's2-cok'}, {kod: '"kiyas":">=?","deger":-', ad: 's2-sifir'}, {neden: '^Gücün 2 ama', ad: 's2-ad'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, kod: G3C.join('\n'),
      kilavuz: [
        {ad: 'k3-sure', bitti: {kod: 'getNumber\\(\\\\"yukle_bas'}}, {ad: 'k3-firlat', bitti: {kod: '(?:setMotion|addMotion)\\('}}, {ad: 'k3-ayar', bitti: [{panel: 'kisayol'}, {panel: 'bitti'}, {kod: '"fonksiyon":"yukle"'}]}, {ad: 'k-liste', bitti: [{panel: 'bitti'}, {kod: '"fonksiyon":"yukle"'}]}, {ad: 'k-ekle', bitti: {kod: '"tur":"tus"'}},
        {ad: 'k3-tus', bitti: {kod: '"tus":16,'}}, {ad: 'k3-mod', bitti: {kod: '"birak":true'}}, {ad: 'k-tetik', bitti: {kod: '"tur":"script"'}}, {ad: 'k-script', bitti: {kod: '"ad":"guc"'}}, {ad: 'k3-fonk', bitti: {kod: '"fonksiyon":"yukle"'}}, {ad: 'k-kapat', bitti: {acik: false}},
      ],
      durum: [
        {kod: 'return;\\\\n    \\}\\\\n(?:\\\\n| |//[^\\\\]*)*\\}[\\s\\S]*"hotkeys":\\[\\]', ad: 's3-bos'}, {kod: 'return;\\\\n    \\}\\\\n(?:\\\\n| |//[^\\\\]*)*\\}', ad: 's3-kodbos', iyi: true}, {neden: '^Q tuşuna', kod: '"hotkeys":\\[\\]', ad: 's3-tussuz', iyi: true}, {neden: '^Q tuşuna', ad: 's3-tus'}, {kod: '"tetik":\\[\\]|"fonksiyon":"(?!yukle")', ad: 's3-tetik', iyi: true},
        {neden: '^Q bir saniye', kod: '"birak":false', ad: 's3-birak'}, {neden: '^Q bir saniye', kod: 'getNumber\\(\\\\"yukle_bas\\\\"\\) *- *Date', ad: 's3-ters'}, {neden: '^Kısa basışta', ad: 's3-sabit', iyi: true}, {neden: '^Tuşu daha', ad: 's3-erken'}, {neden: '^Q bir saniye', yok: '(?:setMotion|addMotion)\\(', ad: 's3-itmedi', iyi: true}, {neden: '^Q bir saniye', ad: 's3-zayif'},
        {neden: '^Tuşa azıcık', ad: 's3-bin'}, {neden: '^İki saniye tutan', ad: 's3-sinir', iyi: true},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos'},
      durum: [
        {kod: 'isHotkeyOverride(?!\\s*\\()', ad: 's4-parantez', yer: '~isHotkeyOverride'}, {neden: '^Kip açık olmalıydı', kod: '(?:=|\\() *p\\.isHotkeyOverride\\(\\)', ad: 's4-unlem', yer: '~p.isHotkeyOverride'}, {neden: '^Kip açık olmalıydı', ad: 's4-acilmadi', yer: '~setHotkeyOverride'},
        {neden: '^İkinci', kod: 'function girdi\\(c\\)\\s*\\{\\s*\\}', ad: 's4-bos', yer: '~setHotkeyOverride'}, {neden: '^İkinci', ad: 's4-hepacik', yer: '~setHotkeyOverride'}, {neden: '^Kip kapalı ama', ad: 's4-hepacik', yer: '~setHotkeyOverride'}, {neden: '^Kip açıkken sunucu', yok: 'set(?:Number|String)\\( *"(?!yukle_bas")', ad: 's4-defter', yer: '~setHotkeyOverride', iyi: true},
        {neden: '^Kip açıkken sunucu', kod: 'function girdi\\(c\\)\\s*\\{\\s*\\}', ad: 's4-girdibos', yer: '~function girdi', iyi: true}, {neden: '^Kip açıkken sunucu', ad: 's4-okumadi', yer: '~getNumber'}, {neden: '^Kipi hiç', ad: 's4-herkes', yer: '~function girdi', iyi: true},
      ],
    },
    5: {soru: ['s5-atilir', 's5-dogru', 's5-sira'], ipucu: ['s5-ipucu']},
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos'},
      durum: [
        {kod: 'function kur\\(c\\)\\s*\\{\\s*\\}', ad: 's6-bos', yer: '~function kur'}, {hata: null, kod: '(?:set|getHotkeyScript|setHotkey)\\w*\\( *t\\.ad\\b', ad: 's6-harf', yer: '~(t.ad', yazi: 'Tuş sayıyla sorulur: t.kod'}, {hata: null, kod: 'getHotkeyScript\\( *(?:t *)?\\)', ad: 's6-harf', yer: '~getHotkeyScript', yazi: 'Hangi tuş? getHotkeyScript(t.kod)'},
        {neden: '^kalkan hiçbir', kod: 'kod: *34\\b', ad: 's6-kalkan', yer: '~34', iyi: true}, {neden: ' hiçbir tuşa', yok: 'setHotkey\\(', ad: 's6-kurmadi', yer: '~getHotkeyScript', iyi: true}, {neden: ' hiçbir tuşa', ad: 's6-ters', yer: '~if (sahip'}, {neden: ' hiçbir tuşa', ad: 's6-ters', yer: '~setHotkey('},
        {neden: '^R ve G', yok: 'getHotkeyScript', ad: 's6-ezdi', yer: '~setHotkey('}, {neden: '^R ve G', ad: 's6-ezdi2', yer: '~setHotkey('}, {neden: '^Dolu tuş ezilmedi', ad: 's6-haber', yer: '~getHotkeyScript', iyi: true}, {neden: '^İkinci kurulumda', ad: 's6-kendi', yer: '~if (sahip', iyi: true},
        {neden: '^Şifa', kod: 'saniye\\)\\s*\\{\\s*return true;', ad: 's6-hazir', yer: '~function hazir', iyi: true}, {neden: '^Şifa tuşuna', yok: 'return true', ad: 's6-evet', yer: '~function hazir'}, {neden: '^Şifa tuşuna', ad: 's6-hicsifa', yer: '~Date.now'}, {neden: '^Şifaya', yok: 'setNumber\\([^\\n]*Date', ad: 's6-saat', yer: '~return true', iyi: true}, {neden: '^Şifaya', yok: 'return false', ad: 's6-hayir', yer: '~if (kalan'}, {neden: '^Şifaya', yok: '1000|1e3', ad: 's6-bin', yer: '~Date.now'}, {neden: '^Şifaya', ad: 's6-bekle', yer: '~function hazir'}, {neden: '^5 saniye', ad: 's6-uzun', yer: '~Date.now'},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-bos'},
      durum: [
        {hata: null, kod: 'scheduleScript\\( *(?:ESIK|\\d+) *, *(?:tut|agir)\\(', ad: 's7-hemen', yer: '~scheduleScript', yazi: 'Çağrıyı bir fonksiyonun içine koy: function (c2) { tut(c2, ad, no); }'}, {hata: null, kod: 'getPlayer\\( *\\)|getPlayer\\( *p *\\)', ad: 's7-kimi', yer: '~getPlayer', yazi: 'Oyuncuyu adıyla bul: getPlayer(ad)'}, {hata: null, neden: 'Zamanlanmış işte', ad: 'icerde'},
        {neden: '^Tuş 12', yok: 'scheduleScript', ad: 's7-bos', yer: '~getValue'}, {neden: '^Tuş 12', kod: 'function tut\\(c, ad, no\\)\\s*\\{\\s*\\}', ad: 's7-tutbos', yer: '~function tut', iyi: true}, {neden: '^Tuş 12', ad: 's7-baslamadi', yer: '~function tut'}, {neden: '^Kısa basışta hafif 2', ad: 's7-cift', yer: '~hafif(c, p)'}, {neden: '^Kısa basışta hafif 0, ağır 0', ad: 's7-hafifyok', yer: '~function bas', iyi: true}, {neden: '^Kısa basışta', ad: 's7-kisa', yer: '~function bas'},
        {neden: '^Uzun basışın', kod: '! *d\\.has\\(|if *\\( *d\\.has\\(', ad: 's7-silmedi', yer: '~function tut', iyi: true}, {neden: '^Uzun basışın', ad: 's7-ikisi', yer: '~hafif(c, p)', iyi: true}, {neden: '^İkinci basış', ad: 's7-numara', yer: '~function tut', iyi: true}, {neden: '^İki kısa', ad: 's7-ikikisa', yer: '~function bas'},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    'icerde': {c: ['Bıraktığın iş çalışırken bir satır hata verdi. Kırmızı yazıda hangi satır olduğu yazıyor, oraya bak.'], i: [GOR('@0:kırmızı')]},
    // ---- Tuş kaydı: üç panel adımının ortak cevapları ----
    'k-ayar': {c: ['Paneli aç ve şu sunucu ayarları bölümüne geç.'], i: [['@0:paneli', 'fare', 'panel:panelAc'], ...KY('bolum/settings')]},
    'k-liste': {c: ['En üstteki şu düğmeye bas, tuş listesi oradan açılır.'], i: KY('kisayol')},
    'k-ekle': {c: ['Liste boş. Şu ekle düğmesiyle yeni bir kayıt aç.'], i: KY('blok+')},
    'k-tetik': {c: ['Kaydın işi yok. Şu tetikleyici düğmesine bas, ekle deyip türü script seç.'], i: KY('alan/tetik')},
    'k-script': {c: ['Hangi script olduğu boş duruyor. Şu kutudan güç scriptini seç.'], i: KY('alan/ad')},
    'k-kapat': {c: ['Kayıt hazır. Paneli kapat, kendisi kaydolur.'], i: [['@0:paneli', 'fare', 'panel:kapat'], ['@0:paneli', 'isaret', 'panel:kapat']]},
    's-tussuz': {c: ['Kayıt açılmış, ama tuşu yok. Listede R harfini seç.'], i: [GOR('@0:r')]},
    's-tetiksiz': {c: ['Tuş hazır, ama yapacağı bir iş yok. Kaydı yeniden aç, tetikleyicisine bir script ekle.'], i: [['@0:kaydı', 'fare', 'panel:panelAc']]},
    's-tur': {c: ['Bu tür, bir fonksiyon çalıştırmaz. O bloğu kaldır, yerine script ekle.'], i: [['@0:o', 'fare', 'panel:panelAc']]},
    's-adsiz': {c: ['Script bloğu var, ama hangi script olduğu seçilmemiş. Listeden güç scriptini seç.'], i: [['@0:listeden', 'fare', 'panel:panelAc']]},
    // ---- 1. R'ye bas, atıl ----
    's1-dogru': {c: ['Kayıt tamam! R tuşu artık senin, her bastığında atılırsın.'], i: [['@0', 'kutla', 'oyun'], ['@0:r', 'fare', 'panel:tus/R'], ['@0:r', 'isaret', 'panel:tus/R']]},
    's1-bos': {c: ['R tuşu daha boş, basınca hiçbir şey olmadı. Paneli aç, sunucu ayarlarındaki tuş listesine bir kayıt ekle.'], i: [['@0:paneli', 'fare', 'panel:panelAc']]},
    's1-fonksiz': {c: ['Script doğru, fonksiyon kutusu boş. Boşken main aranır, burada main yok. Kutuya atıl fonksiyonunun adını yaz.'], i: [GOR('@0:kutuya')]},
    's1-fonkad': {c: ['Yazdığın adda bir fonksiyon yok, tuş sessiz kaldı. Adı koddaki gibi, noktalı i ile yaz.'], i: [GOR('@0:adı')]},
    's1-tus': {c: ['İş doğru, ama başka bir tuşa bağlanmış. Kaydı aç, tuşu R yap.'], i: [GOR('@0:kaydı')]},
    's1-kosul': {c: ['Bağlantı doğru, ama etkin koşulu tuşu susturuyor. Koşulu şimdilik boşalt, boş koşul hep çalışır.'], i: [['@0:koşulu#2', 'fare', 'panel:panelAc']]},
    's1-ipucu': {c: ['Kayıtta üç yer dolacak. Tuş R, tetikleyicide güç scripti, fonksiyonda atıl.'], i: [GOR('@0:tuş')]},
    'k1-tus': {c: ['Şu kutuya bas, sonra klavyende R tuşuna. Yanındaki listeden de seçebilirsin.'], i: KY('alan/tus/bas')},
    'k1-fonk': {c: ['Şu fonksiyon kutusuna atıl fonksiyonunun koddaki adını yaz. İçindeki i harfi noktalı.'], i: KY('alan/fonksiyon')},
    's1-goster': {gosteri: true, kurulum: K1, panel: 'settings', ortam: O1, duzen: 'oyun', c: [
      'Tuş listesini açıp bir kayıt ekliyorum. Tuşu R.', ['Tetikleyicisi script. Adı güç, fonksiyonu atıl.', null, 0.2], ['Kapatıp R tuşuna basıyorum. Uçtum!', null, 0.2],
    ], i: [BAS('@0:listesini', 'kisayol'), BAS('@0:kayıt', 'blok+'), ['@0:tuşu', 'panelsec', 'alan/tus/liste', '19'], BAS('@1:tetikleyicisi', 'alan/tetik'), BAS('@1:tetikleyicisi+24', 'blok+'), BAS('@1:script', 'tur/script'), ['@1:güç', 'panelsec', 'alan/ad', 'guc'], ['@1:fonksiyonu', 'panelyaz', 'alan/fonksiyon', 'atil'], ...KAPAT('@2:kapatıp'), BAS('@2:basıyorum', 'tus/R'), ['@2:uçtum', 'kutla', 'oyun']]},
    // ---- 2. Gücü varsa çalışsın ----
    's2-dogru': {c: ['İki güç, iki atılış. Üçüncüde tuş susar! Kural scriptte değil, tuşun koşulunda.'], i: [['@0', 'kutla', 'oyun'], ['@0:güç', 'fare', 'defter'], ['@0:üçüncüde', 'fare', 'panel:tus/R']]},
    's2-bos': {c: ['Koşul boş, tuş hep çalışıyor. Kaydı aç, etkin koşuluna bir durum bloğu ekle.'], i: [['@0:kaydı', 'fare', 'panel:panelAc']]},
    's2-ifade': {c: ['Bu yazı oyuncunun gücünü okumadı. İstersen bloklara geç, durum bloğunda hedefi özne seç.'], i: [GOR('@0:durum')]},
    's2-tur': {c: ['Bu blok güce bakmıyor. Onu kaldır, yerine durum bloğu koy. Deftere bakan odur.'], i: [['@0:deftere', 'fare', 'defter']]},
    's2-adsiz': {c: ['Durum bloğu hangi satıra bakacağını bilmiyor. Anahtarına güç satırının adını yaz.'], i: [['@0:anahtarına', 'fare', 'defter']]},
    's2-genel': {c: ['Tuş hiç çalışmadı, çünkü koşul sunucunun defterine bakıyor. Gücün senin defterinde. Hedefi özne yap.'], i: [['@0:senin', 'fare', 'defter']]},
    's2-degil': {c: ['Değil kutusu işaretli, cevap ters dönüyor. İşareti kaldır.'], i: [GOR('@0:işareti')]},
    's2-esit': {c: ['Güç tam o sayıya eşitse çalışıyor, sende ise iki var. Karşılaştırmayı büyüktür yap.'], i: [GOR('@0:karşılaştırmayı')]},
    's2-kucuk': {c: ['İşaret ters, gücü bitene izin veriyor. Karşılaştırmayı büyüktür yap.'], i: [GOR('@0:karşılaştırmayı')]},
    's2-sifir': {c: ['Güç sıfırken de çalıştı, eksi bire düştü. Sıfıra eşit olan geçmesin, yalnız büyük olan geçsin.'], i: [['@0:eksi', 'fare', 'defter']]},
    's2-cok': {c: ['Güç bitmeden tuş sustu, istenen sınır daha aşağıda. Değeri sıfır yap, sıfırdan büyükse yeter.'], i: [GOR('@0:değeri')]},
    's2-ad': {c: ['Koşul bu adda bir satır bulamadı. Anahtarı defterde yazdığı gibi yaz, Türkçe harf olmadan.'], i: [['@0:defterde', 'fare', 'defter'], ['@0:defterde', 'isaret', 'defter']]},
    's2-ipucu': {c: ['Dört kutu dolacak. Anahtar güç, karşılaştırma büyüktür, değer sıfır, hedef özne.'], i: [GOR('@0:anahtar')]},
    'k2-kosul': {c: ['Etkin satırındaki şu düğmeye bas. Ekle deyip türü durum seç.'], i: KY('alan/kosul')},
    'k2-ad': {c: ['Şu anahtar kutusuna güç satırının defterdeki adını yaz.'], i: [...KY('alan/id'), ['@0:defterdeki', 'fare', 'defter']]},
    'k2-kiyas': {c: ['Şu karşılaştırma kutusunu büyüktür yap. Değer sıfır kalsın.'], i: KY('alan/kiyas')},
    'k2-ozne': {c: ['Şu hedef kutusunu özne yap. Güç, tuşa basan oyuncunun defterinde.'], i: KY('alan/hedef')},
    's2-goster': {gosteri: true, kurulum: K2, panel: 'settings', ortam: O2, duzen: 'oyun', c: [
      'Kaydın etkin koşulunu açıp durum ekliyorum.', ['Anahtarı güç, büyüktür sıfır, hedefi özne.', null, 0.2], ['Kapatıp üç kez basıyorum.', null, 0.2], ['Üçüncüde yerimden kımıldamadım!', null, 1.6],
    ], i: [BAS('@0', 'kisayol'), BAS('@0:etkin', 'alan/kosul'), BAS('@0:durum', 'blok+'), BAS('@0:ekliyorum', 'tur/state'), ['@1:anahtarı', 'panelyaz', 'alan/id', 'guc'], ['@1:büyüktür', 'panelsec', 'alan/kiyas', '>'], ['@1:özne', 'panelsec', 'alan/hedef', 'subject'], ...KAPAT('@2:kapatıp'), BAS('@2:üç', 'tus/R'), BAS('@2:basıyorum', 'tus/R'), BAS('@3-20', 'tus/R'), ['@3:üçüncüde', 'fare', 'defter']]},
    // ---- 3. Basılı tut, bırakınca fırla ----
    's3-dogru': {c: ['Tek tuş, iki an! Basınca güç toplanıyor, bırakınca fırlıyorsun.'], i: [['@0', 'kutla', 'oyun'], ['@0:basınca', 'fare', 'panel:tus/Q'], ['@0:basınca', 'isaret', 'panel:tus/Q']]},
    's3-bos': {c: ['Tuş daha boş, kod da yarım. Paneli aç, güç scriptinde bırakınca olacakları yazarak başla.'], i: [['@0:paneli', 'fare', 'panel:panelAc']]},
    's3-kodbos': {c: ['Tuş bağlandı, güç toplanıyor. Ama bırakınca olacaklar yazılmamış. Kodda o satıra süreyi ve fırlatmayı yaz.'], i: [GOR('@0:süreyi')]},
    's3-tussuz': {c: ['Bırakma kodu yerinde, güzel. Şimdi sıra tuşta. Sunucu ayarlarında Q için bir kayıt aç.'], i: [['@0:sunucu', 'fare', 'panel:panelAc']]},
    's3-tus': {c: ['Bir kayıt var, ama tuşu Q değil. Listeden Q seç.'], i: [GOR('@0:listeden')]},
    's3-tetik': {c: ['Q kaydı var, ama yükle fonksiyonuna bağlı değil. Tetikleyicisinde güç scriptini ve yükle fonksiyonunu seç.'], i: [GOR('@0:tetikleyicisinde')]},
    's3-birak': {c: ['Güç toplanıyor yazıyor, sonra sessizlik. Bırakma haberi hiç gelmiyor. Kayıtta aç kapat modunu işaretle.'], i: [GOR('@0:kayıtta')]},
    's3-ters': {c: ['Süre eksi çıkıyor, geriye gittin. Şimdiki saatten, basınca yazdığın saati çıkar.'], i: [GOR('@0:şimdiki')]},
    's3-sabit': {c: ['Fırladın, güzel! Ama kısa da tutsan uzun da tutsan aynı. Yönü bulduğun süreyle çarp.'], i: [GOR('@0:yönü')]},
    's3-erken': {c: ['Tuşa basar basmaz fırladın. Fırlatmayı koşulun içinden çıkar, en alta yaz.'], i: [GOR('@0:fırlatmayı')]},
    's3-itmedi': {c: ['Süreyi buldun, ama oyuncu kımıldamıyor. Baktığı yönü al, süreyle çarpıp hareket olarak ver.'], i: [GOR('@0:baktığı')]},
    's3-zayif': {c: ['Bıraktın, ama yerinden zor kımıldadın. Hareketin iki yönü de süreyle çarpılsın, başka sayıyla küçültme.'], i: [GOR('@0:hareketin')]},
    's3-bin': {c: ['Tuşa azıcık dokunsan bile uzağa uçuyorsun. Süre milisaniye çıkıyor, saniyeye çevirmek için bine böl.'], i: [GOR('@0:bine')]},
    's3-sinir': {c: ['Çok güzel! Ama ne kadar beklersen o kadar uçuyorsun. Süre ikiyi geçmesin, küçük olanı seç.'], i: [GOR('@0:ikiyi')]},
    's3-ipucu': {c: ['Fitildeki satırı hatırla. Şimdiki saat eksi yazdığın saat, bölü bin. En çok iki olsun diye küçüğünü seç.'], i: [GOR('@0:şimdiki')]},
    's3-ipucu2': {c: ['Fırlatma, birinci adımdaki satırla aynı. Bu kez sabit sayı yerine süreyle çarp.'], i: [GOR('@0:süreyle')]},
    'k3-sure': {c: ['Kodda işaretli yere geç. Şimdiki saatten yazdığın saati çıkar, bine böl, süre kutusuna koy.'], i: [['@0:işaretli', 'fare', '13:// buraya'], ['@0:işaretli', 'isaret', '13:// buraya']]},
    'k3-firlat': {c: ['Süre hazır. Altına yönü al ve oyuncuyu o yöne, süre kadar hızla fırlat.'], i: [GOR('@0:yönü')]},
    'k3-ayar': {c: ['Kod tamam. Şimdi tuşu bağla. Şu sunucu ayarları bölümüne geç.'], i: KY('bolum/settings')},
    'k3-tus': {c: ['Şu kutuya bas, sonra klavyende Q tuşuna. Yanındaki listeden de seçebilirsin.'], i: KY('alan/tus/bas')},
    'k3-mod': {c: ['Şu aç kapat modunu işaretle. Yoksa tuşu bıraktığını kimse haber vermez.'], i: KY('alan/birak')},
    'k3-fonk': {c: ['Şu fonksiyon kutusuna yükle fonksiyonunun koddaki adını yaz.'], i: KY('alan/fonksiyon')},
    's3-goster': {gosteri: true, kurulum: K3, panel: 'scripts/guc', ortam: O3, duzen: 'oyun', c: [
      'Geçen süreyi buluyorum, en çok iki saniye. Baktığım yönü de alıyorum.', ['O yöne, süre kadar hızla fırlatıyorum.', null, 0.2], ['Şimdi tuş. Bir kayıt, tuşu Q, aç kapat modu işaretli.', null, 0.2], ['Tetikleyicisi güç scriptinin yükle fonksiyonu.', null, 0.2], ['Ben kısacık basıyorum, küçük bir sıçrama. Sen uzun tut!', null, 0.2],
    ], i: [['@0:geçen', 'degistir', 13, '// buraya bırakınca olacaklar', SN()[0]], ['@0:baktığım', 'ekle', 13, '    ' + YON], ['@1:o', 'ekle', 14, '\n    ' + FIRLA], ['@1:hızla', 'ekle', 16, IC(SN().slice(4)).join('\n')], BAS('@2', 'bolum/settings'), BAS('@2:tuş', 'kisayol'), BAS('@2:kayıt', 'blok+'), ['@2:tuşu', 'panelsec', 'alan/tus/liste', '16'], BAS('@2:aç', 'alan/birak'),
      BAS('@3', 'alan/tetik'), BAS('@3+24', 'blok+'), BAS('@3:güç', 'tur/script'), ['@3:scriptinin', 'panelsec', 'alan/ad', 'guc'], ['@3:yükle', 'panelyaz', 'alan/fonksiyon', 'yukle'], ...KAPAT('@4'), BAS('@4:basıyorum', 'tus/Q'), OY_('@4:küçük')]},
    // ---- 4. Q eşya atmasın ----
    's4-dogru': {c: ['Kip artık açılıp kapanıyor. Sunucuyu kapatıp açtım, kaldığı yerden sürüyor!'], i: [KUT, BAS('@0:sunucuyu', 'kapat/5')]},
    's4-bos': {c: ['Bypass açılıyor, ama bir daha kapanmıyor. Şimdiki hâlini sor ve tersini ver.'], i: YER('@0:şimdiki')},
    's4-hepacik': {c: ['İkinci basışta da açık kaldı, oyuncu bir daha eşya atamaz. Sabit değer yerine şimdiki hâlin tersini ver.'], i: YER('@0:sabit')},
    's4-parantez': {c: ['Hâlini sormadın, sorunun kendisini aldın. Sonuna parantezini koy.'], i: YER('@0:sonuna')},
    's4-unlem': {c: ['Şimdiki hâl kapalı, sen de yine kapalı verdin. Sorunun başına ünlem koy, tersi olsun.'], i: YER('@0:sorunun')},
    's4-acilmadi': {c: ['Çalıştırdım, ama bypass açılmadı, kılıç yere düştü. Tersini bulduğun değeri bypass satırına ver.'], i: YER('@0:tersini')},
    's4-defter': {c: ['Aç kapat çalışıyor, güzel! Ama deftere hiçbir şey yazmıyorsun. Kip açıksa bir, değilse sıfır yaz.'], i: YER('@0:kip')},
    's4-girdibos': {c: ['Deftere yazıyorsun, ama girişte ona bakan yok. Girdi fonksiyonunda satırı oku, bir ise kipi aç.'], i: YER('@0:girdi')},
    's4-okumadi': {c: ['Sunucu açılınca kip kapalı geldi. Okuduğun satırın adı, yazdığınla aynı mı? Bir sayısıyla karşılaştır.'], i: YER('@0:okuduğun')},
    's4-herkes': {c: ['Çok yaklaştın! Ama giren herkesin tuşu susuyor, kipi hiç açmayanın bile. Yalnız defterde bir yazıyorsa aç.'], i: YER('@0:yalnız')},
    's4-ipucu': {c: ['Bypass açık mı diye soran emir isHotkeyOverride. Başına ünlem koyunca tersi olur.'], i: [['@0:tersi', 'fare', '5:p.setHotkeyOverride']]},
    's4-ipucu2': {c: ['Girişte düz evet yazma. Defterdeki yetenek kipi satırı bire eşitse aç.'], i: [['@0:girişte', 'fare', '1:function kip']]},
    's4-goster': {gosteri: true, kod: B4, ortam: O4(), duzen: 'esit', c: [
      ['Şimdiki hâlin tersini bulup onu veriyorum.', null, 0.2], ['Deftere bir ya da sıfır yazıyorum, yazı da ona uysun.', null, 0.2], ['Girişte aynı satırı okuyorum. Bir ise açık.', null, 0.2], ['Çalıştırıp sunucuyu kapatıyorum. Döndüm, hâlâ açık!', null, 0.3],
    ], i: [['@0:şimdiki', 'degistir', 3, 'c.getSubject();', 'c.getSubject(),\n    ' + ACIK], ['@0:onu', 'degistir', 6, 'true', 'acik'], ['@1:deftere', 'ekle', 6, '    ' + YAZ4], ['@1:yazı', 'degistir', 8, '"§aYetenek kipi açık"', 'acik ? "§aYetenek kipi açık" : "§7Yetenek kipi kapalı"'], ['@2:girişte', 'yaz', 13, '    ' + BEN], ['@2:satırı', 'ekle', 13, '\n    ' + GERI], CAL('@3'), BAS('@3:kapatıyorum', 'kapat/5'), ['@3:hâlâ', 'kutla', 'oyun']]},
    // ---- 5. Sohbet açıkken? ----
    's5-dogru': {c: ['Evet, yalnız harf yazılır. Sohbet, çanta ya da panel açıkken tuşlar senin scriptine gelmez.']},
    's5-atilir': {c: ['Öyle olsaydı kimse konuşamazdı, her kelimede bir yere uçardın. Ekran açıkken tuşa kim bakıyor?']},
    's5-sira': {c: ['Ekran açıkken basılan tuş bir yerde beklemez, kaybolur. Geriye ne kalıyor?']},
    's5-ipucu': {c: ['Sohbete W yazınca ileri yürüyor musun? Atanmış tuşlar da öyle davranır.'].map((x) => [x, x.replace('W', 'çift ve')])},
    // ---- 6. Üç yetenekli tuş takımı ----
    's6-dogru': {c: ['Üç tuş, üç yetenek, harita da yerinde duruyor! Şifaya basıyorum. Bir daha basınca bekle diyor.'], i: [KUT, BAS('@0:basıyorum', 'tus/H'), BAS('@0:daha', 'tus/H')]},
    's6-bos': {c: ['Hiçbir tuş kurulmadı, kur fonksiyonu boş. Tabloyu gez, her satırda önce tuşun sahibini sor.'], i: YER('@0:kur')},
    's6-harf': {c: ['Mappet tuşu harfiyle değil, numarasıyla tanır. Tablodaki kod değerini ver.'], i: YER('@0:tablodaki')},
    's6-kalkan': {c: ['G dolu çıktı, haritaya dokunmadın. Harika! Şimdi kalkanı K tuşuna taşı, numarası otuz yedi.'], i: [SOH('@0'), ...YER('@0:kalkanı')]},
    's6-kurmadi': {c: ['Sahibini soruyorsun, ama tuşu kuran yok. Tuş boşsa ya da seninse, kaydı yaz.'], i: YER('@0:kaydı')},
    's6-ters': {c: ['Boş tuşlar da kurulmadı. Koşula bak. Yalnız sahibi varsa ve o sen değilsen geçilecek.'], i: YER('@0:koşula')},
    's6-ezdi': {c: ['Üç tuş kuruldu, ama başkasının tuşu olsa onu da ezerdin. Kurmadan, getHotkeyScript ile sahibini sor.'], i: YER('@0:kurmadan')},
    's6-ezdi2': {c: ['Sahibini soruyorsun, ama cevaba bakmadan kuruyorsun. Başkasınınsa kurma satırına hiç gelme.'], i: YER('@0:başkasınınsa')},
    's6-haber': {c: ['Dolu tuşa dokunmadın, güzel. Ama kimsenin haberi yok. Geçmeden sohbete dolu yaz.'], i: [...YER('@0:geçmeden'), SOH('@0:sohbete')]},
    's6-kendi': {c: ['İkinci çalıştırmada kendi tuşlarına da dolu dedin. Sahibi bu scriptse, dolu sayma.'], i: YER('@0:sahibi')},
    's6-hazir': {c: ['Tuşlar tamam! Kaldı bekleme süresi, art arda basınca hep çalışıyor. Hazır fonksiyonunu doldur.'], i: YER('@0:hazır')},
    's6-evet': {c: ['Süre dolunca hazır fonksiyonu evet demiyor, yetenek hiç çalışmıyor. En sona evet cevabını koy.'], i: YER('@0:en')},
    's6-hicsifa': {c: ['Şifa ilk basışta bile çalışmadı, kalan süre hep çok büyük çıkıyor. Şimdiki saatten son saati çıkar, saniyeden de o farkı.'], i: YER('@0:şimdiki')},
    's6-saat': {c: ['Kalanı hesaplıyorsun, ama son kullanımı yazan yok. Evet demeden, deftere şimdiki saati yaz.'], i: YER('@0:deftere')},
    's6-hayir': {c: ['Kalan süreyi gösterdin, sonra yine de izin verdin. Süre dolmadıysa hayır de ve çık.'], i: YER('@0:süre')},
    's6-bin': {c: ['Saat binde bir saniyeyle sayar, süre bir anda doluyor. Farkı bine böl.'], i: YER('@0:farkı')},
    's6-bekle': {c: ['Şifa art arda çalıştı, bekleme tutmadı. Yazdığın satırla okuduğun satırın adı aynı mı, kalan sıfırdan büyükse mi duruyorsun?'], i: YER('@0:kalan')},
    's6-uzun': {c: ['Beş saniye geçti, şifa hâlâ bekliyor. Sabit sayı yerine, fonksiyona gelen saniyeyi kullan.'], i: YER('@0:fonksiyona')},
    's6-ipucu': {c: ['Müzik tuşundaki satırı hatırla. Bu kez tablonun her satırı için aynısı yapılacak.'], i: [['@0:tablonun', 'fare', '1:TUSLAR']]},
    's6-ipucu2': {c: ['Kalan, saniye eksi geçen süre. Son kullanım saatini, yanında yeteneğin adıyla deftere yaz ki hepsi ayrı beklesin.'], i: [GOR('@0:kalan')]},
    's6-goster': {gosteri: true, kod: B6, ortam: O6, duzen: 'esit', c: [
      ['Kalkanı K tuşuna taşıyorum.', null, 0.2], ['Tabloyu geziyorum. Başkasınınsa haber ver ve geç, değilse kur.', null, 0.2], ['Kalan süre sıfırdan büyükse göster, hayır de. Dolduysa saati yaz.', null, 0.3], ['Çalıştırıyorum. Üçü de kuruldu, şifa geldi!', null, 0.3],
    ], i: [['@0:kalkanı', 'degistir', 3, 'kod: 34, ad: "G"', 'kod: 37, ad: "K"'], ['@1:tabloyu', 'yaz', 9, '    ' + KURI[0]], ['@1:tabloyu', 'ekle', 9, IC(KURI.slice(1, 7)).join('\n')], ['@1:haber', 'ekle', 15, IC(KURI.slice(7, 9)).join('\n')], ['@1:kur', 'ekle', 17, IC(KURI.slice(9)).join('\n')], ['@2:kalan', 'ekle', 24, IC(HAZ().slice(0, 3)).join('\n')], ['@2:göster', 'ekle', 27, IC(HAZ().slice(3, 10)).join('\n')], ['@2:saati', 'ekle', 34, IC(HAZ().slice(10, 12)).join('\n')], CAL('@3'), SOH('@3:üçü'), BAS('@3:şifa', 'tus/H')]},
    // ---- 7. Kısa bas, uzun tut ----
    's7-dogru': {c: ['Kısa bastım, hafif adım! Bir tuş, iki yetenek. İki hızlı basış da ağır sayılmıyor.'], i: [BAS('@0', 'tus/R'), ['@0:hafif', 'kutla', 'oyun']]},
    's7-bos': {c: ['Basar basmaz hafif adım çıkıyor, tutsan da ağırı yok. Basınca adım atma. Numara al ve ileriye bir iş bırak.'], i: YER('@0:numara')},
    's7-hemen': {c: ['Fonksiyonu hemen çağırdın, eşiği beklemedi. Çağrıyı bir fonksiyonun içine sar.'], i: YER('@0:çağrıyı')},
    's7-kimi': {c: ['İş geldiğinde oyuncuyu yeniden bulman gerek. Adını iş ile birlikte yolladın, onu ver.'], i: YER('@0:adını')},
    's7-tutbos': {c: ['İş eşik dolunca geliyor, ama tut fonksiyonu boş. Oyuncuyu adıyla bul, numara aynıysa ağır atılışı başlat.'], i: YER('@0:tut')},
    's7-baslamadi': {c: ['Tuş basılı duruyor, ama ağır atılış başlamadı. Deftere yazdığın numarayla, işin getirdiği numara karşılaştırılıyor mu?'], i: YER('@0:deftere')},
    's7-cift': {c: ['Bir basışta iki hafif adım çıktı. Biri basınca, öteki bırakınca. Basarken adım atma.'], i: YER('@0:basarken')},
    's7-hafifyok': {c: ['Uzun basış hazır! Ama kısa basınca hiçbir şey olmuyor. Bırakınca satır duruyorsa, sil ve hafif adımı at.'], i: YER('@0:bırakınca')},
    's7-kisa': {c: ['Kısa bastım, ardından ağır atılış da geldi. Bıraktığını iş bilmiyor. Bırakınca basılı satırını sil.'], i: YER('@0:bırakınca')},
    's7-ikisi': {c: ['Ağır atılış tam zamanında! Ama bırakınca bir de hafif adım çıkıyor. Satır artık yoksa, hiçbir şey yapmadan dön.'], i: YER('@0:satır')},
    's7-silmedi': {c: ['Ağır atılış tam zamanında! Ama basılı satırı defterde kaldı, bırakınca hafif adım da çıktı. Ağırı başlatırken satırı sil.'], i: YER('@0:ağırı')},
    's7-numara': {c: ['Çok az kaldı! İki hızlı basışta ilk iş, ikinci basışı kendinin sandı. Her basışa numara ver, tut içinde aynı mı diye bak.'], i: YER('@0:her')},
    's7-ikikisa': {c: ['Tek kısa basış doğru, ikincisi eksik ya da fazla. Bırakınca satırı her seferinde sil.'], i: YER('@0:bırakınca')},
    's7-ipucu': {c: ['Büyük fişekteki numarayı hatırla. Sayacı bir artır, deftere yaz, aynı sayıyı işe de ver.'], i: [['@0:sayacı', 'fare', '3:function bas']]},
    's7-ipucu2': {c: ['Bırakınca iki yol var. Satır duruyorsa kısa basıştır, sil ve hafif adımı at. Satır yoksa ağır çoktan gitmiştir.'], i: [['@0:bırakınca', 'fare', '3:function bas']]},
    's7-goster': {gosteri: true, kod: B7, ortam: O7(false), duzen: 'esit', c: [
      ['Basınca numara alıyorum, deftere yazıp işi bırakıyorum.', null, 0.2], ['Bırakınca satır duruyorsa, siliyorum ve hafif adım.', null, 0.3], ['İş gelince numara aynıysa, ağır atılış.', null, 0.3], ['Basılı tutuyorum. Sekiz tick, ve uçtum!', null, 0.4],
    ], i: [['@0:basınca', 'degistir', 5, ';', ',\n        d = p.getStates(),\n        ad = p.getName();'], ['@0:numara', 'degistir', 9, ' hafif(c, p);', '\n    {\n        ' + NO + '\n    }'], ['@0:deftere', 'ekle', 11, '\n' + IK + NOYAZ], ['@0:işi', 'ekle', 13, IK + IS7 + '\n' + IK + 'return;'], ['@1:bırakınca', 'ekle', 16, '\n    ' + VAR7], ['@1:siliyorum', 'ekle', 18, '\n    ' + SIL + '\n    ' + HAF], ['@2:iş', 'yaz', 26, '    ' + PL], ['@2:numara', 'ekle', 26, '\n    ' + TUTMA], ['@2:ağır', 'ekle', 28, '\n    ' + SIL2 + '\n    ' + AGIR],
      FN('@3-20', 'main'), BAS('@3:basılı', 'tus/R'), ['@3:basılı', 'etiket', 'panel:tus/R', 'basılı tutuyorum', 'sari', '@3:uçtum'], ['@3:uçtum', 'kutla', 'oyun'], FN('@3!+10', 'bas')]},
    's8-dogru': {c: ['Tuşların artık senin dünyanda da konuşuyor. Harikasın!'], i: [['@0', 'kutla', 'gorev']]},
  },
  dene: {
    1: [
      ['k-liste', IPU], ['s1-bos', [['bas', 'kapat'], ['bas', 'tus/R']]], ['k-ayar', [['bas', 'panelAc'], ['bas', 'bolum/scripts'], ['ipucu']]], ['k-ekle', [['bas', 'bolum/settings'], ['bas', 'kisayol'], ['ipucu']]], ['k1-tus', [['bas', 'blok+'], ['ipucu']]], ['s-tussuz', KPT], ['s-tetiksiz', [...AC, ['sec', 'alan/tus/liste', '19'], ...KPT]], ['k-tetik', [...AC, ['ipucu']]],
      ['s-tur', [['bas', 'alan/tetik'], ['bas', 'blok+'], ['bas', 'tur/command'], ...KPT2]], ['s-adsiz', [...AC, ['bas', 'alan/tetik'], ['bas', 'kaldir'], ['bas', 'blok+'], ['bas', 'tur/script'], ...KPT2]], ['k-script', [...AC, ['bas', 'alan/tetik'], ['ipucu']]], ['k1-fonk', [['sec', 'alan/ad', 'guc'], ['ipucu']]], ['s1-fonksiz', KPT2], ['s1-fonkad', [...AC, ['bas', 'alan/tetik'], ['yaz', 'alan/fonksiyon', 'atıl'], ...KPT2]],
      ['s1-tus', [...AC, ['sec', 'alan/tus/liste', '18'], ['bas', 'alan/tetik'], ['yaz', 'alan/fonksiyon', 'atil'], ...KPT2]], ['s1-kosul', [...AC, ['sec', 'alan/tus/liste', '19'], ['bas', 'alan/kosul'], ['bas', 'blok+'], ['bas', 'tur/state'], ['sec', 'alan/kiyas', '>'], ...KPT2]], ['k-kapat', [...AC, ['bas', 'alan/kosul'], ['bas', 'kaldir'], ['ipucu']]],
      ['s1-dogru', KPT2.slice(0, 2)],
    ],
    2: [
      ['k-liste', IPU], ['s2-bos', [['bas', 'kapat'], ['bas', 'tus/R']]], ['k-ayar', [['bas', 'panelAc'], ['bas', 'bolum/scripts'], ['ipucu']]], ['k2-kosul', [['bas', 'bolum/settings'], ['bas', 'kisayol'], ['ipucu']]], ['s2-tur', [['bas', 'alan/kosul'], ['bas', 'blok+'], ['bas', 'tur/world_time'], ...KPT2]], ['s2-adsiz', [...ACK, ['bas', 'kaldir'], ['bas', 'blok+'], ['bas', 'tur/state'], ...KPT2]],
      ['k2-ad', [...ACK, ['ipucu']]], ['k2-kiyas', [['yaz', 'alan/id', 'guc'], ['ipucu']]], ['k2-ozne', [['sec', 'alan/kiyas', '>'], ['ipucu']]], ['s2-genel', KPT2], ['s2-degil', [...ACK, ['sec', 'alan/hedef', 'subject'], ['bas', 'alan/degil'], ...KPT2]], ['s2-esit', [...ACK, ['bas', 'alan/degil'], ['sec', 'alan/kiyas', '=='], ...KPT2]], ['s2-kucuk', [...ACK, ['sec', 'alan/kiyas', '<='], ...KPT2]], ['s2-sifir', [...ACK, ['sec', 'alan/kiyas', '>='], ...KPT2]],
      ['s2-cok', [...ACK, ['sec', 'alan/kiyas', '>'], ['yaz', 'alan/deger', '1'], ...KPT2]], ['s2-ad', [...ACK, ['yaz', 'alan/deger', '0'], ['yaz', 'alan/id', 'güç'], ...KPT2]], ['s2-ifade', [...AC, ['bas', 'cevir/kosul'], ['yaz', 'alan/kosul', 'state("guc") > 0'], ...KPT]], ['k-kapat', [...AC, ['bas', 'cevir/kosul'], ['bas', 'alan/kosul'], ['yaz', 'alan/id', 'guc'], ['ipucu']]],
      ['s2-dogru', KPT2.slice(0, 2)],
    ],
    3: [
      ['k3-sure', IPU], ['s3-bos', [['bas', 'kapat'], ['bas', 'tus/Q']]], ['k3-firlat', [['bas', 'panelAc'], ['kod', G3(SN()[0].replace(/,$/, ';'))], ['ipucu']]], ['k3-ayar', [['kod', G3(...SN('1', FIRLA).concat('// ' + SN()[0]))], ['ipucu']]], ['s3-tussuz', [['bas', 'kapat']]], ['k-liste', [['bas', 'panelAc'], ['bas', 'bolum/settings'], ['ipucu']]], ['k-ekle', [['bas', 'kisayol'], ['ipucu']]], ['k3-tus', [['bas', 'blok+'], ['ipucu']]], ['s3-tus', KPT],
      ['k3-mod', [...AC, ['sec', 'alan/tus/liste', '16'], ['ipucu']]], ['k-tetik', [['bas', 'alan/birak'], ['ipucu']]], ['s3-tetik', KPT], ['k-script', [...AC, ['bas', 'alan/tetik'], ['bas', 'blok+'], ['bas', 'tur/script'], ['ipucu']]], ['k3-fonk', [['sec', 'alan/ad', 'guc'], ['ipucu']]], ['s3-birak', [['yaz', 'alan/fonksiyon', 'yukle'], ['bas', 'bitti'], ['bas', 'alan/birak'], ...KPT]], ['s3-sabit', [...AC, ['bas', 'alan/birak'], ...KPT]],
      ['s3-ters', GK(G3(...SN('Math.min(2, (d.getNumber("yukle_bas") - Date.now()) / 1000)')))], ['s3-erken', GK(G3C.map((x) => (/d\.setNumber\("yukle_bas"/.test(x) ? x + ' p.setMotion(p.getLook().x, 0.3, p.getLook().z);' : x)))], ['s3-itmedi', GK(G3(SN()[0].replace(/,$/, ';'), '', 'p.sendActionBar("§a" + sure.toFixed(1) + " saniyelik güç");'))], ['s3-zayif', GK(G3(...SN(undefined, FIRLA.replace('yon.z * sure', 'yon.z * sure * 0.1'))))], ['s3-bin', GK(G3(...SN('Math.min(2, Date.now() - d.getNumber("yukle_bas"))')))], ['s3-sinir', GK(G3(...SN('(Date.now() - d.getNumber("yukle_bas")) / 1000')))], ['s3-kodbos', GK(G3B)],
      ['k-kapat', [['bas', 'panelAc'], ['kod', G3C], ['ipucu']]],
      ['s3-dogru', [['bas', 'kapat']]],
    ],
    4: [
      ['s4-bos', B4], ['s4-hepacik', K4([BEN2, '    acik = true;', '', KUR4, YAZ4, DE4], GIR)], ['s4-parantez', K4([BEN2, ACIK.replace('()', ''), '', KUR4, YAZ4, DE4], GIR)], ['s4-unlem', K4([BEN2, ACIK.replace('!', ''), '', KUR4, YAZ4, DE4], GIR)], ['s4-acilmadi', K4([BEN2, ACIK, '', YAZ4, DE4], GIR)], ['s4-defter', K4([BEN2, ACIK, '', KUR4, DE4])], ['s4-girdibos', K4(KIP)],
      ['s4-okumadi', K4(KIP, [BEN, '', GERI.replace('yetenek_kipi', 'kip')])], ['s4-herkes', K4(KIP, [BEN, '', 'p.setHotkeyOverride(true);'])], ['s4-ipucu', IPU], ['s4-ipucu2', IPU],
      ['s4-dogru', K4([BEN, '', 'if (p.isHotkeyOverride())', '{', '    p.setHotkeyOverride(false);', '    p.getStates().setNumber("yetenek_kipi", 0);', '}', 'else', '{', '    p.setHotkeyOverride(true);', '    p.getStates().setNumber("yetenek_kipi", 1);', '}'], [BEN, '', 'if (p.getStates().getNumber("yetenek_kipi") > 0) p.setHotkeyOverride(true);'])],
    ],
    5: [['s5-atilir', 0], ['s5-sira', 2], ['s5-ipucu', IPU], ['s5-dogru', 1]],
    6: [
      ['s6-bos', B6], ['s6-harf', K6(KURF(SAHIP.replace('t.kod', 't.ad'), '', DOLU, '', KUR6, DE6))], ['s6-kalkan', K6(KURI, HAZ(), TABLO(34, 'G'))], ['s6-kurmadi', K6(KURF(SAHIP, '', DOLU))], ['s6-ters', K6(KURF(SAHIP, '', DOLU.replace('sahip && sahip !== ben', '!sahip'), '', KUR6, DE6))], ['s6-ezdi', K6(KURF(KUR6, DE6))], ['s6-ezdi2', K6(KURF(SAHIP, '', KUR6, DE6))], ['s6-haber', K6(KURF(SAHIP, '', 'if (sahip && sahip !== ben) return;', '', KUR6, DE6))], ['s6-kendi', K6(KURF(SAHIP, '', DOLU.replace(' && sahip !== ben', ''), '', KUR6, DE6))],
      ['s6-hazir', K6(KURI, ['return true;'])], ['s6-evet', K6(KURI, HAZ(KALAN, [SAAT]))], ['s6-hicsifa', K6(KURI, HAZ('    kalan = saniye - (d.getNumber("son_" + ad) - Date.now()) / 1000;'))], ['s6-saat', K6(KURI, HAZ(KALAN, ['return true;']))], ['s6-hayir', K6(KURI, ['var d = p.getStates(),', KALAN, '', 'if (kalan > 0) p.sendActionBar("§c" + ad + ": " + Math.ceil(kalan) + " sn");', '', SAAT, '', 'return true;'])], ['s6-bin', K6(KURI, HAZ(KALAN.replace(' / 1000', '')))], ['s6-bekle', K6(KURI, HAZ(KALAN, [SAAT.replace('son_', 'sonra_'), '', 'return true;']))], ['s6-uzun', K6(KURI, HAZ(KALAN.replace('saniye', '10')))], ['s6-ipucu', IPU], ['s6-ipucu2', IPU],
      ['s6-dogru', K6(['for (var i = 0; i < TUSLAR.length; i++)', '{', '    var t = TUSLAR[i],', '        sahip = c.getServer().getHotkeyScript(t.kod);', '', '    if (!sahip || sahip === c.getScript()) c.getServer().setHotkey(t.kod, c.getScript(), t.fonksiyon, t.birak);', '    else c.send(t.ad + " tuşu dolu: " + sahip);', '}'], HAZ(), TABLO(50, 'M'))],
    ],
    7: [
      ['s7-bos', B7], ['s7-hemen', K7(BASF([NO, '', NOYAZ, 'c.scheduleScript(ESIK, tut(c, ad, no));', 'return;']), TUTF)], ['icerde', K7(BASF(), [TUTMA, '', SIL2, AGIR])], ['s7-kimi', K7(BASF(), [PL.replace('(ad)', '()'), '', TUTMA, '', SIL2, AGIR])], ['s7-tutbos', K7(BASF(), [''])], ['s7-baslamadi', K7(BASF(), [PL, '', TUTMA.replace('"basili"', '"basis"'), '', SIL2, AGIR])], ['s7-cift', K7(BASF([NO, '', NOYAZ, IS7, HAF, 'return;']), TUTF)], ['s7-hafifyok', K7(BASF(BASI, [SIL]), TUTF)], ['s7-kisa', K7(BASF(BASI, [HAF]), TUTF)],
      ['s7-ikisi', K7(BASF(BASI, [SIL, HAF]), TUTF)], ['s7-silmedi', K7(BASF(), [PL, '', TUTMA, '', AGIR])], ['s7-numara', K7(BASF(['d.setNumber("basili", 1);', 'c.scheduleScript(ESIK, function (c2) { tut(c2, ad, 1); });', 'return;']), TUTF)], ['s7-ikikisa', K7(BASF([NO, '', 'if (no > 1) return;', NOYAZ, IS7, 'return;']), TUTF)], ['s7-ipucu', IPU], ['s7-ipucu2', IPU],
      ['s7-dogru', K7(BASF(['var no = d.add("bas_no", 1);', '', NOYAZ, 'c.scheduleScript(ESIK, function (c2) { tut(c2, ad, no); });'], []).slice(0, -1).concat(BL('else if (d.has("basili"))', SIL, HAF)), TUTF)],
    ],
  },
}));
