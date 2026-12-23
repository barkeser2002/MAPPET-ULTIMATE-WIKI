// 123. ders: boss ve aşamaları. Aşama seçimi, bir kez olan geçiş, kırmızı çember haberi, sırayla saldırı, kişi sayısına göre can, üç aşamalı savaş. Gösterilerin örnekleri: mevsimlik dolap, atlama rekoru, roket, dans eden koyun, dev koyun, kar halkası. Biçim: ../OKU.md
// Arenanın kodu uzun ve yedi adımda da var: kurulumlar ders metninden okunur, burada yalnız gösterilerin değişiklikleri durur.
import {readFileSync, readdirSync} from 'node:fs';
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\breturn\b/g, 'ritörn'], [/\bconcat\b/g, 'konket'], [/\bfalse\b/g, 'fols'], [/\btrue\b/g, 'tru'], [/\bforEach\b/g, 'for iiç']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Dersin kendi kurulumları, ortamları ve çözümleri ----
const DK = new URL('../../site/bootcamp/dersler/', import.meta.url), MD = readFileSync(new URL(readdirSync(DK).find((f) => f.endsWith('-boss-asamalari.md')), DK), 'utf8').replace(/\r/g, ''), BOL = MD.split(/^## /m).slice(1);
const BLK = (n, ad, i = 0) => [...BOL[n - 1].matchAll(new RegExp('```' + ad + '\\n([\\s\\S]*?)\\n```', 'g'))].map((m) => m[1])[i], ORT = (n) => JSON.parse(/^ortam: (.*)$/m.exec(BOL[n - 1])[1]);
const KUR = (n) => JSON.parse(BLK(n, 'kurulum')), COZ = (n, ad = 'cozum', i = 0) => { const k = KUR(n); new Function('k', 'yap', BLK(n, ad, i))(k, () => {}); return k; };
const AB = 'arena/boss', AS = 'arena/saldiri', AY = 'arena/ayar', BAS_K = {}, SON_K = {}; for (const n of [1, 2, 4, 5, 6, 7, 8]) { BAS_K[n] = KUR(n); SON_K[n] = COZ(n); }
export const KONTROL = SON_K;
const L = (k, ad) => k.scripts[ad].split('\n');
/** Scriptte parça değiştirir; bulamazsa durur */
const DEG = (k, ad, ...d) => { let s = k.scripts[ad]; for (const [a, b] of d) { if (!s.includes(a)) throw new Error(`DEG: ${ad} içinde yok: ${a}`); s = s.replace(a, () => b); } return {...k, scripts: {...k.scripts, [ad]: s}}; };
const HIZ = (k, ...d) => DEG(k, AY, ['bekliyor: 5', 'bekliyor: 1'], ...d);
/** Adımın çözümünde yeni gelen satırlar: [eski parça, yeni parça], cozum bloğundaki replace çağrılarından */
const NO = (l, m) => { const n = l.findIndex((x) => x.includes(m)) + 1; if (!n) throw new Error('NO: yok ' + m); return n; };
// ---- Kod parçaları ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f)), KU = (ad, l, ek = {}) => ({scripts: {[ad]: l.join('\n') + '\n'}, settings: {}, ...ek});
// ---- Gösterilerin örnekleri ----
const DOLAP = ALT(['var DOLAP =', '[', '    {derece: 99, ad: "tişört"},', '    {derece: 20, ad: "hırka"},', '    {derece: 10, ad: "mont"}', '];'], F('giy(hava)', 'var ne = "";', '', ...BL('for (var i = 0; i < DOLAP.length; i++)', 'if (hava <= DOLAP[i].derece) return DOLAP[i].ad;'), '', 'return ne;'), F('main(c)', 'c.send("5 derece: §b" + giy(5));'));
const REKOR = ALT(['var ATLAYIS = [3, 3, 5, 4, 5];'], F('bak(c, no)', 'var yeni = ATLAYIS[no],', '    defter = c.getServer().getStates();', '', 'if (!yeni) return;', '', 'sutun(c, no, yeni);', 'c.scheduleScript(12, function (c2) { bak(c2, no + 1); });', '', 'fisek(c, no, yeni);'), F('main(c)', 'c.getServer().getStates().setNumber("rekor", 0);', 'bak(c, 0);'), ['// ---- Hazır parçalar ----'],
  F('sutun(c, no, n)', 'for (var i = 0; i < n; i++) c.getWorld().setBlock(mappet.createBlockState("minecraft:wool", 3), 4 - no * 2, 64 + i, 9);'),
  F('fisek(c, no, n)', 'c.send("§6Fişek! §f" + n);', 'c.getWorld().setBlock(mappet.createBlockState("minecraft:gold_block", 0), 4 - no * 2, 64 + n, 9);', 'c.getWorld().spawnParticles(mappet.getParticleType("fireworksSpark"), true, 4.5 - no * 2, 65.5 + n, 8.5, 40, 0.3, 0.3, 0.3, 0.1);', 'c.getWorld().playSound("minecraft:entity.firework.launch", 0, 64, 6, 1, 1);'));
const RAUNT = F('main(c)', 'var bekci = c.getWorld().spawnNpc("bekci", 0.5, 64, 3.4);', '', 'bekci.setInvincible(true);');
const ROKET = ALT(F('geriSay(c, o, sonra)', 'if (o.tur <= 0) return sonra(c, o);', '', 'c.send("§e" + o.tur);', 'c.scheduleScript(10, function (c2) { geriSay(c2, o, sonra); });'), F('main(c)', 'geriSay(c, {tur: 3}, kalk);'), ['// ---- Hazır parçalar ----'], F('kalk(c)', 'c.send("§6Roket kalktı!");', 'c.getWorld().playSound("minecraft:entity.firework.launch", 0, 64, 7, 1, 0.6);', 'uc(c, 64);'),
  F('uc(c, y)', 'var w = c.getWorld();', '', 'if (y > 84) return;', '', 'w.setBlock(mappet.createBlockState("minecraft:air", 0), 0, y, 8);', 'w.setBlock(mappet.createBlockState("minecraft:quartz_block", 0), 0, y + 3, 8);', 'w.setBlock(mappet.createBlockState("minecraft:wool", 14), 0, y + 4, 8);', 'w.spawnParticles(mappet.getParticleType("flame"), true, 0.5, y + 0.5, 8.5, 30, 0.2, 0.3, 0.2, 0.02);', 'c.scheduleScript(1, function (c2) { uc(c2, y + 1); });'));
const DANS = (dizi, is) => ALT([`var DANS = [${dizi}];`], F('adim(c, koyun, sira)', 'if (sira > 8) return;', '', is, 'c.scheduleScript(14, function (c2) { adim(c2, koyun, sira + 1); });'), F('main(c)', 'adim(c, c.getWorld().getEntities(0.5, 64, 5, 2).get(0), 1);'), ['// ---- Hazır hareketler ----'],
  ['var D = {', ...IC([...BL('zipla: function (c, k)', 'k.setMotion(0, 0.5, 0);', 'c.send("§ezıpla");').slice(0, -1), '},', ...BL('don: function (c, k)', 'k.setRotations(0, k.getYaw() + 180, k.getYaw() + 180);', 'c.send("§bdön");').slice(0, -1), '},', ...BL('mele: function (c, k)', 'c.getWorld().playSound("minecraft:entity.sheep.ambient", 0, 64, 5, 1, 1);', 'c.getWorld().spawnParticles(mappet.getParticleType("note"), true, 0.5, 66, 5, 8, 0.5, 0.3, 0.5, 1);', 'c.send("§dmele");')]), '};']);
const D1 = 'D[DANS[0]](c, koyun);', D2 = 'D[DANS[(sira - 1) % DANS.length]](c, koyun);', D3K = ['[].concat(DANS[(sira - 1) % DANS.length]).forEach(function (ad)', '    {', '        D[ad](c, koyun);', '    });'].join('\n');
const DEV = F('main(c)', 'var koyun = c.getWorld().getEntities(0.5, 64, 5, 2).get(0);', '', 'koyun.setHp(40);', 'koyun.setMaxHp(40);', 'c.send("§dDev koyun: §f" + koyun.getHp() + " / " + koyun.getMaxHp());');
const KAR = ['haber(c, yer(c, boss, boss.getPosition(), 4, 8), function (c2, o)', '{', '    vur(c2, o, 4);', '    toz(c2, "snowballpoof", o, 90, 2);', '    ses(c2, o, "block.glass.break", 0.6);', '});'];
// Gösterilerin arenaları
/** Yerinden kımıldamayan boss: çember uzaktan bütün görünür */
const DURAN = (k) => { for (const d of Object.values(k.npcs.gardiyan.durumlar)) Object.assign(d, {hiz: 0, hasar: 0}); return k; };
const KS1 = HIZ(SON_K[8], ['can: 80, kisiBasi: 40', 'can: 55, kisiBasi: 0'], ['bekliyor: 1', 'bekliyor: 3']), KS2 = DURAN(HIZ(SON_K[8], ['durum: "default", bekle: 60, saldiri: ["vurus"]', 'durum: "default", bekle: 90, saldiri: ["vurus"]'], ['{can: 0.3, durum: "kudurma", bekle: 45', '{can: 1.0, durum: "kudurma", bekle: 90']));
const KKUK = HIZ(BAS_K[2]), KPAT = HIZ(BAS_K[4]), SARS = '    // Bütün ortayı sarsar', KKAR = DURAN(HIZ(DEG(BAS_K[7], AS, [SARS, '    // Kar halkası\n    kar: function (c, boss)\n    {\n\n    },\n\n' + SARS]), ['saldiri: ["vurus"]', 'saldiri: ["kar"]']));
/** Kar halkası: boş işin yerine yalnız kabuk ya da bütün satırlar */
const KARN = NO(L(KKAR, AS), '    kar: function'), KARK = (tam) => { const k = L(KKAR, AS); k.splice(KARN + 1, 1, ...(tam ? KAR : [KAR[0], KAR[1], KAR[5]]).map((x) => '        ' + x)); return k; };
const BEKCI = {npcs: {bekci: {durumlar: {default: {...BAS_K[1].npcs.gardiyan.durumlar.default, enCokCan: 60, hiz: 0, hasar: 0}}}}};
// ---- Dünyalar ----
const O = Object.fromEntries([1, 2, 4, 5, 6, 7, 8].map((n) => [n, ORT(n)])), BOSD = {varliklar: [], taze: true, kontrol: ['f6']}, OKOYUN = {...BOSD, varliklar: [['sheep', 0.5, 5, {yaw: 90}]]};
const ORAUNT = {...BOSD, gercekHasar: true, hasarSayisi: true, elde: 'diamond_sword', kontrol: ['f6', ['dovus', 'bekci', 'Bekçiye vur']]}, OROKET = {...BOSD, bloklar: [['quartz_block', 0, 64, 8], ['quartz_block', 0, 65, 8], ['quartz_block', 0, 66, 8], ['wool', 0, 67, 8, 14]]};
const HEP = ['gardiyan', 'yardimci'], KAPI = 'blok/0', ECE = 'kapi/Ece/0', KAAN = 'kapi/Kaan/0', VB = 'dovus/gardiyan', VH = 'dovus/gardiyan,yardimci';
// ---- Tahta ----
const D3 = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), KUTU = (x, y, boy, ad, r, an, deger, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...o}), KART = (x, y, w, yazi, r, an, son, punto = 60) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi].flat(), ...(son ? {son} : {})});
const KAGIT = (x, y, w, baslik, isler, an, okuma) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(okuma ? {okuma} : {})}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o});
const ZA = (an, k) => { if (typeof an === 'number') return an + k; const [z, e = 0] = an.split('+'), t = +e + k; return t ? `${z}+${t}` : z; }, TOP = (an, x, y, z, n = 14, d = 0.1, ad = 'flame') => [an, ad, x, y, z, n, d, 0];
const ALTI = (l, y = 800, punto = 118) => l.map(([yazi, r, an, son]) => B(0, 1920, y, yazi, punto, r, an, son));
const BOS = [...D3('air', -14, 64, -4, 14, 74, 24), ...D3('grass', -11, 63, -3, 11, 63, 18)];
/** Yerde halka: ortası (cx, cz), yarıçapı r */
const HALKA = (cx, cz, r, ad = 'wool', m = 14) => { const l = []; for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) for (let z = Math.floor(cz - r - 1); z <= cz + r + 1; z++) if (Math.abs(Math.hypot(x + 0.5 - cx, z + 0.5 - cz) - r) < 0.52) l.push(ad === 'wool' ? [ad, x, 63, z, m] : [ad, x, 63, z]); return l; };
const KIM = (ad, x, z, o) => ({tur: 'player', ad, x, z, yon: 180, ...o}), GOLEM = (x, z, o) => ({tur: 'villager_golem', ad: 'Gardiyan', x, z, yon: 180, ...o});
// Lunapark treni: yol soldan sağa, tepeye tırmanır, iner
const TEPE = (x) => (x > 4 ? 64 : x > 0 ? 69 - x : x > -2 ? 69 : x > -5 ? 69 + (x + 1) * 2 : 64), RAY = [...BOS]; for (let x = -11; x <= 11; x++) { for (let y = 64; y < Math.max(64, TEPE(x)); y++) RAY.push(['planks', x, y, 9]); RAY.push(['stone_slab', x, Math.max(64, TEPE(x)), 9]); }
const VAGON = (an, x1, x2, adim) => { const l = []; for (let x = x1, i = 0; x >= x2; x--, i++) l.push([ZA(an, i * adim), [['wool', x, Math.max(64, TEPE(x)) + 1, 9, 14], ['wool', x + 1, Math.max(64, TEPE(x + 1)) + 1, 9, 4], ['air', x + 2, Math.max(64, TEPE(Math.min(11, x + 2))) + 1, 9]]]); return l; };
// Ağaç: ayakta ve yerde
const AGAC = [...D3('log', 0, 64, 9, 0, 69, 9), ...D3('leaves', -1, 68, 8, 1, 70, 10).filter(([, x, y, z]) => x || z !== 9 || y === 70)], YERDE = [...D3('air', -1, 64, 8, 1, 71, 10), ['log', 0, 64, 9], ...D3('log', -6, 64, 9, -2, 64, 9), ...D3('leaves', -9, 64, 8, -7, 66, 10)];
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], OY = (z) => [z, 'fare', 'oyun'], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], DEFT = (z) => [z, 'fare', 'defter'], PB = (z, ...yol) => yol.map((y) => [z, 'panelbas', y]), KOS = (z) => [[z, 'panelkapat'], [ZA(z, 26), 'panelbas', 'f6']];
const IS = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], ED = (z) => [[z, 'fare', 'editor']], YAZ = (z, metin) => [z, 'etiket', 'gorev', metin, 'sari', '@0+900'], KY = (ad) => 'kayit/' + ad;
const G = '(?:[^"\\\\]|\\\\.)*', Q = '\\\\"', IN = (ad, x) => `"${ad}":"${G}${x}`, ACIK = {acik: true}, SON = {kod: '^$'};
const AC = ['bas', 'panelAc'], KAPAT = ['bas', 'kapat'], KD = ['bas', 'kaydet'], BAS = ['bas', 'bastan'], IPU = ['ipucu'], kod = (l) => ['kod', Array.isArray(l) ? l : l.split('\n')], KAY = (ad) => ['bas', 'kayit/' + ad];

const AKIS = [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 8, kurulum: KS1, ortam: O[8], duzen: 'oyun', on: 0.9, art: 0.8, c: [
      ['Kapı taşına tıklıyorum. Ece ile Kaan da yanımda.', null, 3.4],
      ['Heykel gözlerini açtı! Turuncu oldu, demek ki kızdı.', null, 1.8],
      ['Şimdi de kıpkırmızı. Bu boss’u sen yapacaksın.', null, 0.6],
    ], i: [...PB('@0:taşına', KAPI), ...PB('@0:ece-8', ECE), ...PB('@0:kaan', KAAN), ...PB('@0!+8', VH), ...PB('@1:heykel', VH), ...PB('@1:gözlerini+10', VH), ...PB('@1:turuncu+6', VH), ...PB('@1:kızdı', VH), ...PB('@2:şimdi', VH), ['@2:sen', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 8, kurulum: KS2, ortam: {...O[8], varliklar: [], can: 40, enCok: 40}, duzen: 'oyun', on: 0.4, art: 0.9, c: [
      ['Bu da son aşama. Yer sarsılacak, üstüne bir ateş topu düşecek.', null, 0],
      ['Kırmızı çember, dışarı! Kurtuldum, çünkü vurmadan önce haber verdi.', null, 0.6],
    ], i: [...PB('@0:sarsılacak+9', KAPI), ...PB('@1+2', 'kac'), OY('@1:kurtuldum')]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: BAS_K[1], ortam: O[1], duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste arenanın ortasında canı sıkılan bir heykel vardı.',
      'Bugün ona üç aşama vereceksin. Vurmadan önce haber verecek, sırayla saldıracak, kişi sayısına göre güçlenecek.',
    ], perde: {gorsel: GIRIS(123, 'Zor', 'Boss ve aşamaları', [['Üç aşama, bir kez geçiş', '@1:üç'], ['Vurmadan önce haber', '@1:haber'], ['Sırayla gelen saldırılar', '@1:sırayla'], ['Kişi sayısına göre can', '@1:kişi']])}},
    {ad: 'tren', kisim: 'anlat', bolum: 'Zor ama haksız değil', gosteri: true, adim: 1, kurulum: BAS_K[1], ortam: O[1], duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'İyi bir lunapark treni korkutur, ama kimseyi raydan atmaz.',
      'Dik yokuşa gelmeden zinciri takırdatır, sen de sıkıca tutunursun.',
      'İyi boss da böyledir. Ne yapacağını belli eder, kaçman için vakit verir.',
    ], perde: {gorsel: [
      OYUN(310, 40, 1300, 730, 'Lunapark treni', {bak: [[0, 0.5, -0.6, 0, 0, 3.6]], ek: [[0, RAY], ...VAGON(6, 10, 5, 12), ...VAGON('@1', 4, 0, 16), ...VAGON('@2', -1, -10, 6)], canlilar: [KIM('Ece', 3.5, 5, {yon: 0}), KIM('Kaan', -2.5, 5, {yon: 0, salla: ['@2']})], parcacik: ['@1:zinciri', '@1:takırdatır', '@1:sıkıca'].map((z) => TOP(z, 2.5, 67.5, 8.6, 16, 0.3, 'crit'))}),
      ...ALTI([['Korkutur ama raydan atmaz', 'sari', 8, '@1'], ['Yokuştan önce takırdar', 'mavi', '@1', '@2'], ['Zor olabilir, haksız olamaz', 'yesil', '@2']], 830),
    ]}},
    // ---- 1: hangi aşama ----
    {ad: 'dolap', kisim: 'anlat', bolum: 'Hangi aşamadayız?', gosteri: true, adim: 1, kurulum: BAS_K[1], ortam: O[1], duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Dolabın kapağında bir liste var. Her havada tişört. Yirmi ve altında hırka. On ve altında mont.',
      'Dışarısı beş derece. Üç satır da uyuyor! Sen en son uyanı, montu giyersin.',
      'Boss’un aşamaları da böyle. Canı hangi sınıra indiyse, uyan son satır geçerli.',
    ], perde: {gorsel: [
      {...KAGIT(160, 90, 1000, 'Dolap', [['Her hava: tişört', '@0:her'], ['20 ve altı: hırka', '@0:yirmi'], ['10 ve altı: mont', '@0:on']], 4, [[1, '@1:üç'], [2, '@1:satır'], [3, '@1:son']]), gizle: '@2-6'}, {...KUTU(1290, 170, 400, 'derece', 'mavi', 10, [[14, '?'], ['@1:beş', '5']]), gizle: '@2-6'},
      KAGIT(160, 90, 1000, 'Boss', [['1.0: ilk hâli', '@2'], ['0.6 ve altı: ofke', '@2:böyle'], ['0.3 ve altı: kudurma', '@2:canı']], '@2', [[1, '@2:sınıra'], [2, '@2:uyan']]), KUTU(1290, 170, 400, 'oran', 'pembe', '@2', [['@2', '0.45']]),
      ...ALTI([['Hepsi uyuyor, hangisi?', 'sari', '@1:üç', '@1:son'], ['Geçerli olan, uyan son satır', 'yesil', '@1:son', '@2'], ['Oran sınıra indi mi? Son uyan.', 'pembe', '@2']], 850, 108),
    ]}},
    {ad: 'dolap2', kisim: 'anlat', gosteri: true, adim: 1, kurulum: KU('dolap', DOLAP), panel: 'scripts/dolap', ortam: BOSD, duzen: 'esit', on: 0.4, art: 0.9, c: [
      ['Aynı listeyi koda yazdım, uyan ilk satırda dönüyorum. Beş derece diyelim.', null, 0.3],
      ['Tişört dedi, dondum! Beş, doksan dokuzdan da küçük.', null, 0.2],
      ['Dönmek yerine kutuya yazıyorum. Her uyan satır öncekini ezer, sonuncusu kalır.', null, 0.3],
      ['Şimdi mont dedi. Oh, ısındım!', null, 0.3],
    ], i: [['@0:uyan', 'fare', '14:return'], ...KOS('@0!'), SOH('@1:tişört'), ...PB('@2-20', 'panelAc'), ['@2:kutuya', 'degistir', 14, 'return DOLAP', 'ne = DOLAP'], ['@2:ezer', 'isaret', '14:ne = DOLAP[i].ad'], ...KOS('@2!'), SOH('@3:mont'), ['@3:oh', 'kutla', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Aşama tablosunu gez, orana uyan son satırın sırasını döndür. Sınırları tablodan oku.',
      'Kaydedince kapı taşına tıkla ve bossa vur. Defterde aşama ikiye kadar ilerlesin.',
    ], i: [['@0:aşama', 'sec', NO(L(BAS_K[1], AB), 'Tabloyu gez') - 4, NO(L(BAS_K[1], AB), 'Tabloyu gez') + 2], GOR('@0:sınırları'), ...IS('@1:kaydedince', 'kaydet')]},
    // ---- 2: geçiş bir kez ----
    {ad: 'kukre', bolum: 'Geçiş bir kez olur', gosteri: true, adim: 2, kurulum: KKUK, ortam: O[2], duzen: 'oyun', on: 0.4, art: 0.9, c: [
      ['Aşamalar tamam, içeri giriyorum. Boss doğdu ve kükredi.', null, 1],
      ['Bir daha. Bir daha! Canına dokunmadım bile!', null, 0.4],
      'Döngü hep aşamayı soruyor, her cevapta geçişi yeniden yapıyor.',
    ], i: [...PB('@0', KAPI), OY('@0:boss'), OY('@1:canına')]},
    {ad: 'rekor', gosteri: true, adim: 2, kurulum: BAS_K[2], ortam: O[2], duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Rekortmen olmak bir hâldir, sürer gider. Rekoru kırmak ise bir andır.',
      'Fişek yalnız o an atılır. Her saniye atarsan kimse uyuyamaz!',
      'Bunun için son rekoru duvara yazarsın. Yenisi ondan büyük değilse sessiz kalırsın.',
    ], perde: {gorsel: [
      OYUN(180, 40, 1100, 730, 'Atlama yarışı', {bak: [[0, 0.5, 0.4, 0, 0, 2.6]], ek: [[0, [...BOS, ...D3('stonebrick', -7, 63, 9, 7, 63, 9)]], [14, D3('wool', 4, 64, 9, 4, 66, 9, 3)], ['@0:rekoru', [['gold_block', 4, 67, 9]]], ['@2:yeni', D3('wool', 0, 64, 9, 0, 65, 9, 3)], ['@2:değilse+20', D3('wool', -4, 64, 9, -4, 68, 9, 3)], ['@2:değilse+34', [['gold_block', -4, 69, 9]]]],
        canlilar: [KIM('Ece', 2.4, 6.5, {salla: ['@0:rekoru', '@1:atılır']}), KIM('Kaan', -2.2, 6.5, {salla: ['@2:sessiz']})], parcacik: [TOP('@0:rekoru', 4.5, 68.6, 8.6, 60, 0.6, 'fireworksSpark'), ...['@1:her', '@1:saniye', '@1:atarsan', '@1:kimse', '@1:uyuyamaz'].map((z) => TOP(z, 4.5, 68.6, 8.6, 60, 0.6, 'fireworksSpark')), TOP('@2:değilse+34', -3.5, 70.4, 8.6, 60, 0.6, 'fireworksSpark')]}),
      KUTU(1370, 200, 360, 'rekor', 'sari', '@0:rekoru', [['@0:rekoru', '3'], ['@2:değilse+34', '5']]),
      ...ALTI([['Hâl sürer, an bir kez olur', 'sari', 8, '@1'], ['Her bakışta fişek atılmaz', 'pembe', '@1', '@2'], ['Yalnız eskisinden büyükse', 'yesil', '@2']], 830),
    ]}},
    {ad: 'rekor2', gosteri: true, adim: 2, kurulum: KU('rekor', REKOR), panel: 'scripts/rekor', ortam: BOSD, duzen: 'esit', on: 0.4, art: 0.9, c: [
      ['Beş atlayış geliyor. Tepesi altınsa fişek atılmış. Beşinde de var!', null, 1.6],
      ['Son rekoru deftere yazıyorum. Yenisi aynıysa çık.', null, 1.8],
      ['Ama dört gelince rekor düştü, beş yeniden kutlandı!', null, 0.3],
      ['Boss’un canı da dolup azalabilir. Düzeltiyorum, yenisi büyük değilse çık.', null, 1.8],
      ['Beş atlayış, iki rekor, iki fişek!', null, 0.3],
    ], i: [...KOS('@0'), OY('@0:tepesi'), ...PB('@1-20', 'panelAc'), ['@1:son', 'ekle', 11, '\n    if (yeni === defter.getNumber("rekor")) return;\n\n    defter.setNumber("rekor", yeni);'], ...KOS('@1!'), OY('@2:dört'), ...PB('@3-10', 'panelAc'), ['@3:düzeltiyorum', 'degistir', 13, '===', '<='], ...KOS('@3!'), OY('@4:iki'), ['@4:fişek', 'kutla', 'oyun']]},
    {ad: 'raunt', gosteri: true, adim: 2, kurulum: KU('raunt', RAUNT, BEKCI), panel: 'scripts/raunt', ortam: ORAUNT, duzen: 'esit', on: 0.4, art: 0.9, c: [
      ['Geçişte iki saniye nefes payı da var. Bekçi dokunulmaz oldu. Vuruyorum, sıfır.', null, 0.3],
      ['İki saniye geçti, hâlâ sıfır! Açtığımı kapatmadım, bu savaş bitmez.', null, 0.2],
      ['Kırk tik sonrasına, onu kapatan bir iş kuruyorum.', null, 0.2],
      ['Vuruyorum, sıfır. İki saniye doldu. Yedi!', null, 0.3],
    ], i: [...KOS('@0:geçişte'), ...PB('@0:vuruyorum', 'dovus/bekci'), ...PB('@1:hâlâ', 'dovus/bekci'), ...PB('@1:bitmez', 'dovus/bekci'), ...PB('@2-10', 'panelAc'), ['@2:tik', 'ekle', 5, '    c.scheduleScript(40, function (c2) { bekci.setInvincible(false); });'], ...KOS('@2!'), ...PB('@3:sıfır', 'dovus/bekci'), ...PB('@3:yedi', 'dovus/bekci'), ['@3:yedi+20', 'kutla', 'oyun']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Aşamaya bakan fonksiyon yalnız ileri geçişte devam etsin.',
      'Geçişi yapan, yeni aşamayı deftere yazsın ve boss’u iki saniye dokunulmaz yapsın. Süre dolunca onu yeniden bul, belki ölmüştür.',
    ], i: [['@0:aşamaya', 'fare', `${NO(L(BAS_K[2], AB), '// Yalnız ileri')}:// Yalnız`], ['@1:geçişi', 'fare', `${NO(L(BAS_K[2], AB), '// Aşamayı deftere')}:// Aşamayı`], GOR('@1:deftere')]},
    {ad: 'soru3', soru: 3, duzen: 'soru', c: ['Kendi cümlenle kur. Aşama geçişi neden yalnız bir kez çalışmalı?']},
    // ---- 4: haber ----
    {ad: 'pat', bolum: 'Vurmadan önce haber ver', gosteri: true, adim: 4, kurulum: KPAT, ortam: O[4], duzen: 'oyun', on: 0.4, art: 1, c: [
      ['Boss artık vuruyor. Yanına sokuluyorum.', null, 0.8],
      ['Pat! Nereden geldi, hiç bilmiyorum. Bu zorluk değil, ceza.', null, 0.6],
    ], i: [...PB('@0', KAPI), ...PB('@0:yanına', VB), OY('@1:nereden')]},
    {ad: 'oduncu', gosteri: true, adim: 4, kurulum: BAS_K[4], ortam: O[4], duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Oduncu son darbeden önce bağırır. Ağaç geliyor! Herkes kenara koşar.',
      'Ağaç ondan sonra devrilir, kimsenin burnu kanamaz.',
      'Bizim bağırışımız kırmızı çember. Bir saniyeden uzun durur, sonra vuruş gelir.',
    ], perde: {gorsel: [
      OYUN(310, 40, 1300, 730, 'Orman', {bak: [[0, 0.5, -2.2, 0, 3, 3.4]], ek: [[0, [...BOS, ...AGAC]], ['@0:ağaç', D3('wool', -9, 63, 8, -2, 63, 10, 14)], ['@1:devrilir', YERDE], ['@2', [...D3('air', -9, 64, 8, 1, 71, 10), ...D3('grass', -9, 63, 8, -2, 63, 10)]], ['@2:kırmızı', HALKA(0.5, 9.5, 3.2)], ['@2:vuruş', HALKA(0.5, 9.5, 3.2, 'grass')]],
        canlilar: [KIM('Oduncu', 1.9, 7.6, {yon: 100, el: 'iron_axe', salla: ['@0', '@0:son', '@0:bağırır', '@1:ağaç'], unlem: '@0:ağaç', bit: '@2'}), KIM('Ece', -4.5, 9, {bit: '@2', yol: [['@0:ağaç', -4.5, 9], ['@0:koşar+20', -5, 4.6]]}), KIM('Kaan', -7, 9.6, {bit: '@2', yol: [['@0:ağaç+8', -7, 9.6], ['@0:koşar+24', -8, 5]]}),
          GOLEM(0.5, 9.5, {bas: '@2', salla: ['@2:vuruş', '@2:vuruş+9']}), KIM('Sen', -1.5, 8.2, {bas: '@2', yol: [['@2:kırmızı+10', -1.5, 8.2], ['@2:uzun', -4.6, 5.6]]})],
        parcacik: [TOP('@1:devrilir', -5, 64.6, 9, 60, 1.4, 'cloud'), TOP('@1:devrilir+4', -7.5, 64.8, 9, 40, 1, 'cloud'), TOP('@2:vuruş', 0.5, 64.6, 9, 70, 1.6, 'cloud'), TOP('@2:vuruş+4', 0.5, 65, 8.5, 40, 1.2, 'lava')]}),
      ...ALTI([['Bağırır, herkes kenara koşar', 'sari', 8, '@1'], ['Ağaç ancak sonra devrilir', 'yesil', '@1', '@2'], ['Çember, kaçış, sonra vuruş', 'pembe', '@2']], 830),
    ]}},
    {ad: 'roket', gosteri: true, adim: 4, kurulum: KU('roket', ROKET), panel: 'scripts/roket', ortam: OROKET, duzen: 'esit', on: 0.4, art: 0.9, c: [
      ['Bir geri sayım. Tur bitince işi yapıyor, bitmediyse kendini yeniden çağırıyor.', null, 0.2],
      ['Üç, üç, üç, üç. Roket kalkmıyor, çünkü turu azaltan yok!', null, 0.3],
      ['Her seferinde bir azaltıyorum.', null, 0.3],
      ['Üç, iki, bir. Kalktı!', null, 1],
    ], i: [['@0:tur', 'fare', '3:return sonra'], ['@0:bitmediyse', 'fare', '6:scheduleScript'], ...KOS('@0!'), SOH('@1:üç'), ...PB('@2-16', 'panelAc'), ['@2:azaltıyorum', 'ekle', 5, '    o.tur--;'], ...KOS('@2!'), SOH('@3:üç'), OY('@3:kalktı'), ['@3:kalktı', 'kutla', 'oyun']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Haber fonksiyonu çemberi çizsin, turu azaltsın, dört tik sonra kendini yeniden çağırsın. Tur bitince vuruş gelsin.',
      'Savaş bitmişse ya da oturum değişmişse hiçbir şey yapmasın. Süreye üç yaz, iç içe iş bir tik geç çalışır.',
    ], i: [['@0:haber', 'sec', NO(L(BAS_K[4], AS), 'function haber'), NO(L(BAS_K[4], AS), 'function haber') + 4], GOR('@1:oturum')]},
    // ---- 5: sıra ve hedef ----
    {ad: 'nobet', bolum: 'Sıradaki saldırı', gosteri: true, adim: 5, kurulum: BAS_K[5], ortam: O[5], duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Evde bulaşık sırası var. Ece, Kaan, sonra sen. Liste bitince başa döner.',
      'Kırkıncı gün kim yıkar? Bir çıkar, kişi sayısına böl. Kalan, listeden hiç taşmaz.',
      'Saldırılar da sırayla gelsin. Oyuncu kalıbı ezberler.',
    ], perde: {gorsel: [
      OYUN(180, 40, 1040, 730, 'Bulaşık sırası', {bak: [[0, 0.5, 0.8, 0, 5, 2.1]], ek: [[0, [...BOS, ...D3('cauldron', -3, 64, 7, 3, 64, 7).filter(([, x]) => x % 3 === 0), ...D3('planks', -4, 63, 6, 4, 63, 9)]]],
        canlilar: [KIM('Ece', 3.5, 6, {yon: 0, salla: ['@0:ece', '@0:başa', '@1:kalan']}), KIM('Kaan', 0.5, 6, {yon: 0, salla: ['@0:kaan']}), KIM('Sen', -2.5, 6, {yon: 0, salla: ['@0:sen']})], parcacik: [['@0:ece', 3.5], ['@0:kaan', 0.5], ['@0:sen', -2.5], ['@0:başa', 3.5], ['@1:kalan', 3.5]].map(([z, x]) => TOP(z, x, 65.4, 7.2, 40, 0.3, 'splash'))}),
      KUTU(1330, 60, 270, 'gün', 'mavi', '@0:ece', [['@0:ece', '1'], ['@0:kaan', '2'], ['@0:sen', '3'], ['@0:başa', '4'], ['@1:kırkıncı', '40']]), KUTU(1330, 400, 270, 'kalan', 'sari', '@1:kalan', [['@1:kalan', '0']]),
      ...ALTI([['Ece, Kaan, sen, yine Ece', 'mavi', 8, '@1'], ['(gün - 1) % 3 hep 0, 1, 2', 'sari', '@1', '@2'], ['Kalıbı öğrenen iyi oynar', 'yesil', '@2']], 830),
    ]}},
    {ad: 'dans', gosteri: true, adim: 5, kurulum: KU('dans', DANS('"zipla", "don"', D1)), panel: 'scripts/dans', ortam: OKOYUN, duzen: 'esit', on: 0.4, art: 0.9, c: [
      ['Koyuna iki hareket öğrettim, ama kod hep listenin ilkini yapıyor. Zıpla, zıpla.', null, 0.6],
      ['Sıradan bir çıkarıp listenin boyuna bölüyor, kalanı alıyorum.', null, 0.4],
      ['Zıpla, dön, zıpla, dön! Listeye üçüncüsünü ekliyorum, koda dokunmuyorum.', null, 0.4],
      ['Zıpla, dön, mele! Sıra kendiliğinden uzadı.', null, 1],
    ], i: [...KOS('@0:koyuna'), SOH('@0:zıpla'), ...PB('@1-16', 'panelAc'), ['@1+22', 'degistir', 7, '[0]', '[(sira - 1) % DANS.length]'], ...KOS('@1!'), SOH('@2:zıpla'), ...PB('@2:listeye', 'panelAc'), ['@2:üçüncü', 'arasina', 1, '];', ', "mele"'], ...KOS('@2!'), SOH('@3:zıpla'), ['@3:mele', 'kutla', 'oyun']]},
    {ad: 'yakin', gosteri: true, adim: 5, kurulum: BAS_K[5], ortam: O[5], duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Kime vuracak? Şimdilik listedeki ilk oyuncuya. Ece dibinde rahat rahat vuruyor!',
      'Oyuncuları boss’a uzaklığına göre sırala, ilkini al. Dibine giren risk alır.',
    ], perde: {gorsel: [
      OYUN(310, 40, 1300, 730, 'Kime vuracak?', {bak: [[0, 0.5, 0.4, 0, 9, 3.4]], ek: [[0, BOS], ['@0:ilk', D3('wool', 3, 63, 9, 6, 63, 9, 14)], ['@1:sırala', [...D3('grass', 3, 63, 9, 6, 63, 9), ...D3('wool', -1, 63, 9, -1, 63, 9, 14)]]],
        canlilar: [GOLEM(1.2, 9.5, {salla: ['@0:ilk', '@1:ilkini', '@1:ilkini+9']}), KIM('Sen', 7.4, 9.2, {yon: -90, unlem: '@0:ilk'}), KIM('Ece', -1.5, 9.2, {yon: 90, el: 'stone_sword', salla: ['@0:ece', '@0:rahat', '@0:rahat#2', '@0:vuruyor']}), KIM('Kaan', -5.5, 8, {yon: 90})], parcacik: [TOP('@1:ilkini', -1.4, 65.2, 8.8, 40, 0.4, 'crit')]}),
      ...ALTI([['Şimdilik hep listedeki ilk', 'pembe', 8, '@1'], ['Sırala, en yakını al', 'yesil', '@1']], 830),
    ]}},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende, iki yer var. Hedef seçen fonksiyon en yakın oyuncuyu döndürsün.',
      'Saldıran fonksiyon aşama satırını alsın, sayacı artırsın, sıradaki saldırıyı yapsın. Satırdaki bekleme kadar sonra yeniden gelsin.',
    ], i: [['@0:hedef', 'fare', `${NO(L(BAS_K[5], AB), '// Şimdilik listedeki')}:// Şimdilik`], ['@1:saldıran', 'fare', `${NO(L(BAS_K[5], AB), '// Aşama satırını al')}:// Aşama`], GOR('@1:sonra')]},
    // ---- 6: kişi sayısı ----
    {ad: 'pilav', bolum: 'Kaç kişi, kaç can?', gosteri: true, adim: 6, kurulum: BAS_K[6], ortam: O[6], duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Tek başınaysan tencereye bir bardak pirinç koyarsın. Her misafir için yarım bardak daha.',
      'Misafir sayısı, evdekilerden bir eksiktir. Kendini sayarsan pilav artar!',
      'Boss’a seksen can, her ek oyuncu için kırk daha. Üç kişide yüz altmış.',
    ], perde: {gorsel: [
      OYUN(180, 40, 1040, 730, 'Pilav günü', {bak: [[0, 0.5, 0.2, 0, 5, 2.2]], ek: [[0, [...BOS, ['lit_furnace', 0, 64, 8, 2], ['cauldron', 0, 65, 8], ...D3('planks', -4, 63, 5, 4, 63, 9)]], ['@0:bir', [['hay_block', 2, 64, 8]]], ['@0:her', [['hay_block', 3, 64, 8]]], ['@2:her', [['hay_block', 2, 65, 8]]], ['@2:üç', [['hay_block', 3, 65, 8]]]],
        canlilar: [KIM('Sen', 0.5, 6.6, {salla: ['@0:koyarsın', '@1:kendini']}), KIM('Ece', -2.6, 6.8, {yol: [['@0:her', -9, 6], ['@0!', -2.6, 6.8]], bas: '@0:her', salla: ['@2:her']}), KIM('Kaan', -4.6, 7.4, {yol: [['@0:yarım', -11, 6], ['@0!', -4.6, 7.4]], bas: '@0:yarım', salla: ['@2:üç']})]}),
      KUTU(1330, 60, 270, 'misafir', 'mavi', '@0:her', [['@0:her', '1'], ['@0:yarım', '2']]), KUTU(1330, 400, 270, 'can', 'pembe', '@2:seksen', [['@2:seksen', '80'], ['@2:kırk', '120'], ['@2:yüz', '160']]),
      ...ALTI([['Bir bardak, sonra yarımşar', 'sari', 8, '@1'], ['Misafir: üç kişi eksi bir', 'mavi', '@1', '@2'], ['Tek kişi 80, her ek kişi 40', 'pembe', '@2']], 830),
    ]}},
    {ad: 'dev', gosteri: true, adim: 6, kurulum: KU('dev', DEV), panel: 'scripts/dev', ortam: {...OKOYUN, hasarSayisi: true}, duzen: 'esit', on: 0.4, art: 0.9, c: [
      ['Koyunu dev yapıyorum. Canı kırk, tavanı da kırk olsun.', null, 0.3],
      ['Sekiz çıktı! Küçük bardağa sürahiyle su döksen, bardak kadarı kalır.', null, 0.2],
      ['Satırların yerini değiştiriyorum. Bardağı büyüt, suyu sonra dök.', null, 0.3],
      ['Kırkta kırk. İşte dev koyun!', null, 0.3],
    ], i: [...KOS('@0!'), SOH('@1:sekiz'), ...PB('@1!', 'panelAc'), ['@2:yerini', 'kod', DEV.map((x, i) => (i === 4 ? '    koyun.setMaxHp(40);' : i === 5 ? '    koyun.setHp(40);' : x))], ['@2:bardağı', 'fare', '5:koyun.setMaxHp'], ['@2:suyu', 'fare', '6:koyun.setHp'], ...KOS('@2!'), SOH('@3:kırkta'), ['@3:dev', 'kutla', 'oyun']]},
    {ad: 'silgi', gosteri: true, adim: 6, kurulum: BAS_K[6], ortam: O[6], duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Yeni derste tahtada eski yazı duruyorsa herkes şaşırır.',
      'Defterde aşama iki kaldıysa yeni boss’un canı düşer, ama aşama başlamaz. Yeni savaşta onu sıfırla.',
    ], perde: {gorsel: [
      OYUN(180, 40, 1040, 730, 'Yeni savaş', {bak: [[0, 0.5, 0.6, 0, 4, 2.2]], ek: [[0, [...BOS, ...D3('concrete', -3, 64, 9, 3, 66, 9, 13), ...D3('quartz_block', -2, 65, 9, 1, 65, 9)]], ['@1:sıfırla', D3('concrete', -2, 65, 9, 1, 65, 9, 13)]],
        canlilar: [KIM('Ece', 3, 6, {yon: 0, unlem: '@0:şaşırır', bit: '@1'}), KIM('Kaan', -2.2, 6, {yon: 0, bit: '@1'}), GOLEM(0.5, 7, {bas: '@1', salla: ['@1:başlamaz']})], parcacik: [TOP('@1:canı', 0.5, 65.4, 6.4, 20, 0.4, 'lava'), TOP('@1:düşer', 0.5, 65.4, 6.4, 20, 0.4, 'lava'), TOP('@1:sıfırla', 0, 65.6, 8.6, 60, 1.2, 'cloud')]}),
      KUTU(1310, 200, 360, 'aşama', 'turuncu', 6, [[8, '2'], ['@1:sıfırla', '0']]),
      ...ALTI([['Tahtada eski yazı kalmış', 'turuncu', 8, '@1'], ['Eski aşama: geçiş başlamaz', 'pembe', '@1', '@1:yeni#2'], ['Yeni savaş, temiz defter', 'yesil', '@1:yeni#2']], 830),
    ]}},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Boss’un doğduğu yerde üç yorum var. Canı hesapla, doğru sırayla ver, aşamayı sıfırla.',
      'Bir tek başına gir, bir de Ece ve Kaan ile.',
    ], i: [['@0:üç', 'fare', `${NO(L(BAS_K[6], AB), '// 1. Canı')}:// 1.`], ['@0:sırayla', 'fare', `${NO(L(BAS_K[6], AB), '// 2. Boss')}:// 2.`], ['@0:aşamayı', 'fare', `${NO(L(BAS_K[6], AB), '// 3. Aşama')}:// 3.`], ['@1:ece', 'fare', 'panel:' + ECE]]},
    // ---- 7: üç aşama ----
    {ad: 'tablo', bolum: 'Görev: üç aşama', gosteri: true, adim: 7, kurulum: BAS_K[7], ortam: O[7], duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Birinci aşama, can yüzde altmışta. Bekleme elli, saldırılar vuruş ile ateş topu.',
      'İkinci aşama yüzde otuzda, bekleme kırk beş. Yer sarsılır, ateş topu düşer, yardımcı çağrılır.',
      'Durum adını noktasız yaz, ofke. Yanlış ada hata gelmez, boss ilk hâline döner.',
    ], perde: {gorsel: [
      KART(120, 70, 1680, ['{can: 0.6, durum: "ofke", bekle: 50,', ' saldiri: ["vurus", "atesTopu"]}'], 'turuncu', '@0', null, 57), KART(120, 400, 1680, ['{can: 0.3, durum: "kudurma", bekle: 45,', ' saldiri: ["yerSars", "atesTopu", "cagir"]}'], 'pembe', '@1', null, 57),
      ...ALTI([['Üç satır, üç aşama', 'sari', 8, '@1'], ['Sonuncusu en ağırı', 'pembe', '@1', '@2'], ['"ofke" doğru, "öfke" değil', 'yesil', '@2']], 830),
    ]}},
    {ad: 'kar', gosteri: true, adim: 7, kurulum: KKAR, panel: 'scripts/arena/saldiri', ortam: O[7], duzen: 'esit', on: 0.4, art: 0.9, c: [
      ['Yeni saldırının kalıbı hep aynı. Ben kar halkası yapayım.', null, 0.2],
      ['Haber ver, yarıçap dört, sekiz tur. Bitince vur, kar savur, bir de ses.', null, 0.3],
      ['İçeri giriyorum, boss kükrüyor.', null, 0.9],
      ['Çember, bekle, bekle. Kar patladı!', null, 0.6],
      'Vuruş ağırsa haberi de uzun olsun.',
    ], i: [['@0:kar', 'sec', NO(L(KKAR, AS), '// Kar halkası'), NO(L(KKAR, AS), '// Kar halkası') + 4], ['@0!', 'kod', KARK(false)], ['@1:yarıçap', 'sec', KARN + 2, KARN + 4], ['@1:bitince', 'kod', KARK(true)], ['@1:vur', 'sec', KARN + 4, KARN + 6], ['@2', 'panelkapat'], ...PB('@2:içeri+24', KAPI), OY('@2:boss+20'), OY('@3:çember'), ['@3:patladı', 'kutla', 'oyun'], OY('@4')]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, iki dosyan var. Ayar tablosuna iki satırı ekle.',
      'Sonra yer sarsıntısını yaz. Yarıçapı beş buçuk, dokuz tur haber, dokuz hasar. Bitince üçünüz birden boss’u yenin!',
    ], i: [['@0:tablosuna', 'fare', `${NO(L(BAS_K[7], AY), '// İki satır')}:// İki`], ...IS('@1:yer', KY(AS)), GOR('@1:yarıçapı')]},
    // ---- 8: ikisi birden ----
    {ad: 'torba', bolum: 'Zor hali: ikisi birden', gosteri: true, adim: 8, kurulum: BAS_K[8], ortam: O[8], duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Markette kasaya bazen tek elma gelir, bazen dolu bir torba.',
      'Kasiyer tek elmayı da torbaya koyar. Artık işi hep aynı.',
      'Tek ad gelirse torbaya koy, torba gelirse olduğu gibi al.',
    ], perde: {gorsel: [
      KART(160, 80, 740, '"elma"', 'pembe', 6, null, 72), KART(160, 330, 740, '["süt", "çay"]', 'mavi', '@0:dolu', null, 72), B(910, 200, 90, '→', 130, 'sari', '@1'), B(910, 200, 340, '→', 130, 'sari', '@1:artık'),
      KART(1120, 80, 700, '["elma"]', 'yesil', '@1:torbaya', null, 72), KART(1120, 330, 700, '["süt", "çay"]', 'yesil', '@1:artık', null, 72),
      ...ALTI([['Tek elma mı, torba mı?', 'pembe', 12, '@1'], ['İkisi de artık torba', 'yesil', '@1', '@2']], 640), KART(370, 640, 1180, '[].concat(ne gelirse)', 'sari', '@2', null, 84), B(0, 1920, 880, 'Sonuç hep düz bir liste', 118, 'yesil', '@2:torbaya'),
    ]}},
    {ad: 'dans2', gosteri: true, adim: 8, kurulum: KU('dans', DANS('"zipla", ["don", "mele"]', D2)), panel: 'scripts/dans', ortam: OKOYUN, duzen: 'esit', on: 0.4, art: 0.9, c: [
      ['Koyun dönerken melesin. İkisini iç listeye koydum, çalıştırıyorum.', null, 0.6],
      ['Zıpladı, sonra hata! İki adı birleştirip tek hareket sandı.', null, 0.2],
      ['Sıradakini torbaya koyuyorum, içindekileri gezip hepsini yapıyorum.', null, 0.3],
      ['Zıpla. Dönerken mele! İkisi de çalışıyor.', null, 0.6],
    ], i: [['@0:iç', 'fare', '1:["don"'], ...KOS('@0:çalıştırıyorum'), SOH('@1:hata'), ...PB('@1!', 'panelAc'), ['@2+22', 'degistir', 7, D2, D3K], ...KOS('@2!'), SOH('@3:zıpla'), ['@3:mele', 'kutla', 'oyun']]},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      'Sıra sende. Saldıran fonksiyon tek adı da listeyi de anlasın.',
      'Sonra ayar tablosunun son satırında yer sarsıntısı ile ateş topunu iç listeye al. Yardımcı çağırma sırada kalsın.',
    ], i: [['@0:saldıran', 'fare', `${NO(L(BAS_K[8], AB), 'S[a.saldiri')}:S[a.saldiri`], ...IS('@1:ayar', KY(AY)), GOR('@1:iç')]},
    // ---- 9, özet, son ----
    {ad: 'sira9', bolum: 'Kendi oyununda yap', gorev: 9, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi arenanda yedi madde var. Boss’u bir arkadaşına oynat ve hiçbir şey anlatma.',
    ], i: [['@0:yedi', 'fare', 'madde-0'], ['@0:arkadaşına', 'isaret', 'madde-5']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 8, kurulum: SON_K[8], ortam: O[8], duzen: 'tahta', on: 0.6, art: 1, c: [
      'Toparlayalım. Aşama hep okunur, geçiş bir kez yapılır.',
      'Vurmadan önce haber ver.',
      'Saldırı sırası tabloda dursun.',
      'Canın tavanını ver, canı sonra doldur. Yeni savaş temiz defterle başlasın.',
    ], perde: {gorsel: OZET([['Hâl okunur, geçiş bir kez olur.', '@0:aşama'], ['Ağır vuruş, uzun haber.', '@1'], ['Sıra tabloda durur.', '@2'], ['Önce tavan, sonra can.', '@3'], ['Yeni savaş, temiz defter.', '@3:yeni']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Heykel artık gerçek bir boss, eline sağlık! Peki altın kimin? Sıradaki derste herkes vurduğu kadar pay alacak.'], i: [['@0:eline', 'kutla', 'oyun']]},
];
// ---- Öğrencinin görevleri ----
const PAN = {ad: 'k-panel', bitti: [ACIK]}, KAYD = {ad: 'k-kaydet', bitti: SON}, YOKB = {neden: 'arenada boss yok', ad: 's-bossyok'}, SCR = (n) => ({...SON_K[n].scripts}), FN = '(?:(?!\\\\nfunction )(?:[^"\\\\]|\\\\.))*', HB = 'function haber\\(' + FN, SF = 'function saldir\\(' + FN, AF = 'function asamaBak\\(' + FN,
  /** Hem oyunda patlayan hem denetimde yakalanan script hatası */
  IKI = (o) => [{hata: 'oyunda', ...o}, {...o, neden: 'satırda hata' + (o.neden ? '[^\\n]*(?:' + o.neden + ')' : '')}], HATA = (n) => ({neden: 'satırda hata', ad: `s${n}-hata`}), DG = 'function dogur\\(' + G;
const GOREVLER = {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false, kod: SCR(1), tani: {hata: 's1-hata', mainyok: 's1-hata'},
      kilavuz: [PAN, {ad: 'k1-gez', bitti: {kod: IN(AB, 's\\.asama\\.(?:forEach|length)')}}, {ad: 'k1-sart', bitti: {kod: IN(AB, '(?:oran *<=? *\\S*\\.can|\\.can *>=? *oran)')}}, {ad: 'k1-no', bitti: {kod: IN(AB, '(?:no *= *i|return i)\\b')}}, KAYD],
      durum: [
        ...IKI({kod: 'no *= *(?:a|s\\.asama\\[i\\]);', ad: 's1-satir'}), HATA(1), YOKB, {neden: 'iken aşama', kod: '\\.can *<=? *oran|oran *>=? *\\S*\\.can', ad: 's1-ters'}, {neden: 'iken aşama', kod: 'forEach\\(' + G + 'return i\\b', ad: 's1-foreach'}, {neden: 'iken aşama', kod: 'i = 0;' + G + 'return i\\b', ad: 's1-erken'},
        {neden: 'iken aşama', kod: 'no *={2,3} *i\\b', ad: 's1-atama'}, {neden: 'iken aşama', kod: 'no *= *(?:a|s\\.asama\\[i\\])(?:\\.\\w+)?;', ad: 's1-satir'}, {neden: 'iken aşama', kod: 'oran *< *\\S*\\.can|\\.can *> *oran', ad: 's1-esit'}, {neden: 'iken aşama', kod: '// Tabloyu gez', yok: 's\\.asama\\.(?:forEach|length)', ad: 's1-basla', iyi: true}, {neden: 'iken aşama|Tek vuruşla', ad: 's1-tablo'}, {neden: 'Sınırı koda yazma', ad: 's1-sayi'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false, kod: SCR(2), tani: {hata: 's2-hata', mainyok: 's2-hata'},
      kilavuz: [PAN, {ad: 'k2-kosul', bitti: {kod: IN(AB, AF + '\\bif\\b')}}, {ad: 'k2-yaz', bitti: {kod: IN(AB, 'arena_asama' + Q + ', *no\\)')}}, {ad: 'k2-zirh', bitti: {kod: IN(AB, 'setInvincible\\(true')}}, {ad: 'k2-is', bitti: {kod: IN(AB, 'scheduleScript\\(')}}, {ad: 'k2-bul', bitti: {kod: IN(AB, 'setInvincible\\(false')}}, KAYD],
      durum: [
        ...IKI({neden: 'yeni', kod: 'arena_asama' + Q + ', *yeni', ad: 's2-yeni'}), HATA(2), YOKB, {neden: 'kükreme|kükredi', kod: 'yeni *>=? *defter' + G + '\\) *return', ad: 's2-ters'}, {neden: 'Canı tam', kod: 'yeni *< *defter', ad: 's2-esit'}, {neden: 'Canı tam', yok: AF + '\\bif\\b', ad: 's2-basla', iyi: true}, {neden: 'Canı tam', ad: 's2-kosul'},
        {neden: 'Yalnız ileri|Aynı sınır', kod: 'yeni *={2,3} *defter|yeni *!={1,2} *defter', ad: 's2-ayni'}, {neden: 'kükreme', yok: 'setNumber\\(' + Q + 'arena_asama' + Q + ', *no\\)', kod: 'function asamaGec' + G + 'setNumber\\(' + Q + 'arena_asama' + Q + ', *\\d' + G + 'function asamaBak', ad: 's2-no'}, {neden: 'kükreme', yok: 'arena_asama' + Q + ', *no\\)', ad: 's2-yazma'},
        {neden: 'boss dokunulmaz değil|can kaybetti', ad: 's2-zirh'}, {neden: 'hâlâ dokunulmaz', ad: 's2-ac'}, {neden: 'durumu|tavanı', ad: 's-hazir'},
      ],
    },
    3: {soru: ['s3-ses', 's3-dogru', 's3-durum', 's3-renk'], ipucu: ['s3-ipucu']},
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false, kod: SCR(4), tani: {hata: 's4-hata', mainyok: 's4-hata'},
      kilavuz: [PAN, {ad: 'k4-savas', bitti: {kod: IN(AS, HB + 'H\\.hal\\(')}}, {ad: 'k4-bitti', bitti: {kod: IN(AS, HB + '(?:o\\.tur *[<>=!]|!o\\.tur)')}}, {ad: 'k4-ciz', bitti: {kod: IN(AS, HB + 'cember\\(c')}}, {ad: 'k4-azalt', bitti: {kod: IN(AS, '(?:o\\.tur *--|--o\\.tur|o\\.tur *-= *1|o\\.tur *= *o\\.tur *- *1)')}}, {ad: 'k4-kur', bitti: {kod: IN(AS, HB + 'haber\\(c2')}}, {ad: 'k4-sil', bitti: {yok: 'Şimdilik haber vermeden' + G + '\\\\n    sonra\\(c, o\\);'}}, KAYD],
      durum: [
        ...IKI({neden: 'sonra', kod: 'haber\\(c2, *o\\)', ad: 's4-tasi'}), HATA(4), YOKB, {neden: 'çember', yok: HB + 'cember\\(', kod: 'Şimdilik haber vermeden', ad: 's4-basla', iyi: true}, {neden: 'hiç yara|hiç çember', kod: HB + 'hal\\(c\\) *={2,3} *' + Q + 'savas' + Q + FN + '\\) *return', ad: 's4-ters'},
        {neden: 'haber durmadı', kod: HB + 'o\\.tur *<=? *\\d\\)(?:\\\\n| |\\{)*sonra\\(', ad: 's4-dur'}, {neden: 'yerde çember yoktu|dışarı çıktı|Çember ile vuruş|yalnız \\d+ kez', kod: HB + 'haber\\(c2?, *o', yok: HB + 'scheduleScript', ad: 's4-bekle'}, {neden: 'yerde çember yoktu|dışarı çıktı|Çember ile vuruş|bir saldırıda [2-9]', kod: HB + '(?:cember\\(c, *o\\);(?:\\\\n| )*sonra\\(|(?<!return )sonra\\(c, *o\\);(?:\\\\n| )*cember)', ad: 's4-hemen'},
        {neden: 'yerde çember yoktu|hiç çember', yok: HB + 'cember\\(', ad: 's4-ciz'}, {neden: 'hiç yara', yok: HB + 'haber\\(c2?, *o', ad: 's4-kur'}, {neden: 'hiç yara', yok: 'o\\.tur *--|--o\\.tur|o\\.tur *-= *1|o\\.tur *= *o\\.tur *- *1', ad: 's4-tur'}, {neden: 'hiç yara', ad: 's4-sonra'},
        {neden: 'yerde çember yoktu|hiç çember', ad: 's4-ciz'}, {neden: 'yalnız \\d+ kez', ad: 's4-tekrar'}, {neden: 'Çember ile vuruş|bir saldırıda [2-9]', ad: 's4-hemen'}, {neden: 'Boss öldü', ad: 's4-savas'}, {neden: 'dışarı çıktı|bir saldırıda', ad: 's-hazir'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false, kod: SCR(5), tani: {hata: 's5-hata', mainyok: 's5-hata'},
      kilavuz: [PAN, {ad: 'k5-hedef', bitti: {yok: 'return U\\.liste\\(c\\)\\[0\\]'}}, {ad: 'k5-satir', bitti: {kod: IN(AB, SF + '\\ba = satir')}}, {ad: 'k5-sayac', bitti: {kod: IN(AB, SF + 'arena_sira')}}, {ad: 'k5-saldir', bitti: {kod: IN(AB, SF + '\\bS\\[')}}, {ad: 'k5-kur', bitti: {kod: IN(AB, SF + 'saldir\\(c2')}}, KAYD],
      durum: [
        ...IKI({neden: 'undefined|is not a function', kod: 'a\\.saldiri\\[ *(?:sira|\\(sira - 1\\)|sira - 1) *\\]', ad: 's5-disari'}), HATA(5), YOKB, {neden: 'saldırı oldu', yok: SF + '\\bS(?:\\[|\\.)', kod: SF + '\\ba = satir', ad: 's5-saldiri'}, {neden: 'saldırı oldu', yok: SF + '\\bS(?:\\[|\\.)', ad: 's5-basla', iyi: true}, {neden: 'saldırı oldu', yok: SF + 'saldir\\(c2?', ad: 's5-kur'}, {neden: 'üst üste', ad: 's5-ara'},
        {neden: 'Sıra şöyle|Ateş topu hiç', kod: 'a\\.saldiri\\[\\d\\]', ad: 's5-hep'}, {neden: 'Sıra şöyle|Ateş topu hiç', yok: 'add\\(' + Q + 'arena_sira|setNumber\\(' + Q + 'arena_sira', ad: 's5-artir'}, {neden: 'Sıra şöyle|Ateş topu hiç', ad: 's5-hep'}, {neden: 'saldırı oldu|İki saldırı arasında', ad: 's5-bekle'},
        {neden: 'çember sana çizildi', kod: 'uzak\\(b, *k\\) *- *U\\.uzak\\(a', ad: 's5-uzak'}, {neden: 'çember sana çizildi', ad: 's5-yakin'},
      ],
    },
    6: {
      dogru: ['s6-dogru'], goster: 's6-goster', baska: false, kod: SCR(6), tani: {hata: 's6-hata', mainyok: 's6-hata'},
      kilavuz: [PAN, {ad: 'k6-can', bitti: {kod: IN(AB, DG + 'kisiBasi \\*|' + '"' + AB + '":"' + G + '\\* *s\\.kisiBasi')}}, {ad: 'k6-tavan', bitti: {kod: IN(AB, DG + 'setMaxHp')}}, {ad: 'k6-hp', bitti: {kod: IN(AB, DG + 'setHp')}}, {ad: 'k6-asama', bitti: {kod: IN(AB, DG + 'arena_asama')}}, KAYD],
      durum: [
        HATA(6), YOKB, {neden: '1 kişi girdi, canın tavanı 119|canın tavanı 199', ad: 's6-parantez'}, {neden: '1 kişi girdi, canın tavanı 120', ad: 's6-fazla'}, {neden: '3 kişi girdi, canın tavanı 240', ad: 's6-carp'}, {neden: 'canın tavanı', kod: 'can = s\\.can;', ad: 's6-basla', iyi: true}, {neden: 'canın tavanı', yok: DG + 'setMaxHp', ad: 's6-tavan'}, {neden: 'canın tavanı', ad: 's6-hesap'},
        {neden: 'canla doğdu', yok: DG + 'setHp', ad: 's6-doldur'}, {neden: 'canla doğdu', ad: 's6-sira'}, {neden: 'aşama hâlâ|İkinci savaşta', ad: 's6-sifirla', iyi: true}, {neden: 'boss hâlâ orada', ad: 's-hazir'},
      ],
    },
    7: {
      dogru: ['s7-dogru'], goster: 's7-goster', baska: false, kod: SCR(7), tani: {hata: 's7-hata', mainyok: 's7-hata'},
      kilavuz: [PAN, {ad: 'k7-ofke', bitti: {kod: IN(AY, 'can: *0?\\.6')}}, {ad: 'k7-kudurma', bitti: {kod: IN(AY, 'can: *0?\\.3')}}, {ad: 'k7-haber', bitti: {kod: IN(AS, 'yerSars: function' + G + 'haber\\(' + G + '// En çok üç')}}, {ad: 'k7-vur', bitti: {kod: IN(AS, 'yerSars: function' + G + 'vur\\(' + G + '// En çok üç')}}, KAYD],
      durum: [
        ...IKI({kod: '\\]\\}(?:\\\\n| )*(?://[^"]*?\\\\n *)?\\{can', ad: 's7-virgul'}), HATA(7), YOKB, {neden: 'durumlar şöyle', kod: '[öÖ]fke|ku[rd]+uma' + Q + '(?<!kudurma' + Q + ')', ad: 's7-harf'}, {neden: 'durumlar şöyle', kod: 'can: *0?\\.3' + G + 'can: *0?\\.6', ad: 's7-ters'}, {neden: 'durumlar şöyle', yok: 'can: *0?\\.[36]', ad: 's7-basla', iyi: true}, {neden: 'durumlar şöyle', ad: 's7-durum'},
        {neden: 'hiç görünmedi', yok: IN(AY, Q + 'yerSars' + Q), ad: 's7-ad'}, {neden: 'hiç görünmedi', kod: 'yerSars: function' + G + 'haber\\(' + G + '// En çok üç', ad: 's7-yaricap'}, {neden: 'hiç görünmedi', kod: 'yerSars: function' + G + 'vur\\(' + G + '// En çok üç', ad: 's7-habersiz'}, {neden: 'hiç görünmedi', ad: 's7-sars', iyi: true}, {neden: 'önce vurdu', ad: 's7-habersiz'}, {neden: 'ağır bir vuruş', ad: 's7-vur'}, {neden: 'Çember ile sarsıntı', ad: 's7-tur'}, {neden: 'dışında duran', ad: 's7-disari'}, {neden: 'Boss öldü ama', ad: 's-hazir'},
      ],
    },
    8: {
      dogru: ['s8-dogru'], goster: 's8-goster', baska: false, kod: SCR(8), tani: {hata: 's8-hata', mainyok: 's8-hata'},
      kilavuz: [PAN, {ad: 'k8-torba', bitti: {kod: IN(AB, SF + '(?:concat|isArray)')}}, {ad: 'k8-gez', bitti: {kod: IN(AB, SF + '(?:forEach|for *\\()')}}, {ad: 'k8-tablo', bitti: {kod: IN(AY, '\\[\\[')}}, KAYD],
      durum: [
        ...IKI({kod: SF + 'length\\]\\.forEach', ad: 's8-concat'}), ...IKI({kod: IN(AY, '\\[\\['), yok: SF + '(?:forEach|concat|isArray)', ad: 's8-kod'}), HATA(8), YOKB, {neden: 'İkinci aşamada iki|ilk aşamada|İkisi de gelmeli|ayrı ayrı', kod: 'a\\.saldiri\\.forEach|concat\\(a\\.saldiri\\)', ad: 's8-hepsi'}, {neden: 'İlk aşamada', ad: 's8-ilk'}, {neden: 'hiç yardımcı', ad: 's8-cagir'},
        {neden: 'ayrı ayrı|İkisi de gelmeli', kod: SF + '(?:concat|isArray)', yok: IN(AY, '\\[\\['), ad: 's8-tablo', iyi: true}, {neden: 'ayrı ayrı|İkisi de gelmeli', yok: IN(AY, '\\[\\['), ad: 's8-basla', iyi: true}, {neden: 'ayrı ayrı|İkisi de gelmeli', ad: 's8-ikisi'}, {neden: 'İkinci aşamada iki', ad: 's8-ilk'},
      ],
    },
    9: {dogru: ['s9-dogru']},
};
const YERI = [['@0', 'isaret', '$yer']], HT = (s) => ({c: [s], i: [['@0', 'isaret', '$yer']]});
const S1 = NO(L(BAS_K[1], AB), 'Tabloyu gez'), S2 = NO(L(BAS_K[2], AB), 'Aşamayı deftere yaz'), S2B = NO(L(BAS_K[2], AB), 'Yalnız ileri'), S4 = NO(L(BAS_K[4], AS), 'Şimdilik haber'), S5 = NO(L(BAS_K[5], AB), '// Aşama satırını al'), S5H = NO(L(BAS_K[5], AB), 'Şimdilik listedeki'), S6 = NO(L(BAS_K[6], AB), '// 1. Canı'), S7 = NO(L(BAS_K[7], AY), '// İki satır'), S7S = NO(L(BAS_K[7], AS), '// r: 5.5'), S8 = NO(L(BAS_K[8], AB), 'S[a.saldiri'), S8A = NO(L(BAS_K[8], AY), 'kudurma');
/** Çözümdeki satırlar, a. satırdan b. satıra kadar (ikisi de içinde) */
const SAT = (n, ad, bas, son) => { const l = L(SON_K[n], ad), a = l.findIndex((x) => x.includes(bas)), b = l.findIndex((x, i) => i >= a && x.includes(son)); if (a < 0 || b < 0) throw new Error(`SAT: ${bas}`); return l.slice(a, b + 1).join('\n'); };
/** Boş satırı ve üstündeki yorumu, yazılacak ilk parçayla değiştirir */
const R1 = '{can: 0.6, durum: "ofke", bekle: 50, saldiri: ["vurus", "atesTopu"]},', R2 = '{can: 0.3, durum: "kudurma", bekle: 45, saldiri: ["yerSars", "atesTopu", "cagir"]}';
/** Gösterinin arenası: geri sayım kısa, ilk iki adımda üç vuruş bir aşama eder */
const GOSK = {1: ['can: 40', 'can: 32'], 2: ['can: 40', 'can: 32'], 5: ['bekliyor: 1', 'bekliyor: 2'], 6: ['bekliyor: 1', 'bekliyor: 3']};
const GOS = (n, panel, o = {}) => ({gosteri: true, kurulum: n === 7 || n === 8 ? BAS_K[n] : HIZ(BAS_K[n], ...(GOSK[n] ? [GOSK[n]] : [])), panel: 'scripts/' + panel, ortam: O[n], ...o});
const TEPKI = {
    'k-panel': {c: ['Paneli aç, script orada seni bekliyor.'], i: IS('@0:paneli', 'panelAc')},
    'k-kaydet': {c: ['Kod hazır görünüyor. Kaydet düğmesine bas, denetleyelim.'], i: IS('@0:kaydet', 'kaydet')},
    's-bossyok': {c: ['Geri sayım bitti ama boss doğmadı. Hazır satırlardan biri bozulmuş olabilir. Baştan başlat düğmesi ilk hâlini getirir.'], i: IS('@0:baştan', 'bastan')},
    's-hazir': {c: ['Bu kez hazır satırlardan biri değişmiş. Baştan başlat, yalnız yorumun olduğu yere yaz.'], i: IS('@0:baştan', 'bastan')},
    // ---- 1. Hangi aşamadayız ----
    's1-dogru': {c: ['Üç sınır da yerinde! Dördüncü aşama istersen, tabloya bir satır yeter.'], i: [KUT]},
    's1-basla': {c: ['Tablo daha gezilmiyor, aşama hep sıfır çıkıyor. Yorumun yerine tabloyu gezen döngüyü yaz.'], i: ED('@0:yorumun')},
    's1-ters': {c: ['Karşılaştırma ters dönmüş. Oran, satırın sınırından küçük ya da ona eşitse satır uyar.'], i: ED('@0:oran')},
    's1-erken': {c: ['İlk uyan satırda dönüyorsun, o da hep sıfırıncı satır. Sırayı kutuya yaz, döngü sonuna kadar gitsin.'], i: ED('@0:kutuya')},
    's1-foreach': {c: ['Döngünün içindeki return yalnız o turdan çıkar, cevabı dışarı taşımaz. Sırayı kutuya yaz.'], i: ED('@0:kutuya')},
    's1-sayi': {c: ['Üç aşama da geldi, ama sınırları koda yazmışsın. Tablodaki sayı değişince kod duymaz. Sınırı satırdan oku.'], i: ED('@0:sınırı')},
    's1-esit': {c: ['Tam sınırda takılıyor. Can yüzde altmışa inince de uymalı, küçük ya da eşit yaz.'], i: ED('@0:eşit')},
    's1-atama': {c: ['Birden çok eşittir soru sorar. Kutuya sırayı koymak için tek eşittir yaz.'], i: ED('@0:tek')},
    's1-satir': {c: ['Kutuya satırın kendisi girmiş. Bize onun sırası gerek, döngünün verdiği ikinci bilgi.'], i: ED('@0:sırası')},
    's1-tablo': {c: ['Aşama daha doğru çıkmıyor. Her satırda oranı o satırın sınırıyla karşılaştır, uyuyorsa sırasını kutuya yaz.'], i: ED('@0:karşılaştır')},
    's1-hata': HT('Kod bir yerde takıldı. Alttaki notta satırın numarası yazıyor, oradaki adları ve parantezleri kontrol et.'),
    'k1-gez': {c: ['Yorumun yerine, aşama tablosunu gezen bir döngü yaz. Her satır için bir kez dönsün.'], i: [...ED('@0:yorumun'), YAZ('@0:döngü', 's.asama.forEach(function (a, i) { ... });')]},
    'k1-sart': {c: ['Döngünün içinde sor. Oran bu satırın sınırına indi mi?'], i: [...ED('@0:içinde'), YAZ('@0:oran', 'if (oran <= a.can)')]},
    'k1-no': {c: ['Uyuyorsa satırın sırasını kutuya yaz.'], i: [...ED('@0:kutuya'), YAZ('@0:sırasını', 'no = i;')]},
    's1-goster': GOS(1, AB, {c: [
      ['Yorumu siliyorum, yerine tabloyu gezen döngüyü yazıyorum. Uyan her satır öncekinin üstüne yazıyor.', null, 0.3], ['Kaydedip içeri giriyorum.', null, 2], ['Vuruyorum.', null, 1.4], ['Turuncu oldu, aşama bir!', null, 0.8],
    ], i: [['@0:yerine', 'degistir', S1, L(BAS_K[1], AB)[S1 - 1], SAT(1, AB, 's.asama.forEach', '});')], ['@1', 'panelkapat'], ...PB('@1:içeri', KAPI), ...PB('@1!+6', VB), ...PB('@2+4', VB), ...PB('@2+22', VB), ...PB('@2+40', VB), DEFT('@3:aşama')]}),
    // ---- 2. Geçiş ----
    's2-dogru': {c: ['Bir kükreme, bir renk, iki saniye zırh. Boss artık susmayan bir alarm değil!'], i: [KUT]},
    's2-basla': {c: ['Boss hâlâ durmadan kükrüyor. Aşamaya bakan fonksiyonda, ilerlemediyse çıkan satırı yaz.'], i: ED('@0:aşamaya')},
    's2-kosul': {c: ['Geçiş daha canı tamken oluyor. Yeni aşama defterdekinden büyük değilse fonksiyondan çık.'], i: ED('@0:büyük')},
    's2-ters': {c: ['Soru ters olmuş, tam ilerlerken çıkıyorsun. Küçük ya da eşitse çık.'], i: ED('@0:küçük')},
    's2-esit': {c: ['Yalnız küçükse çıkıyorsun, aynı aşamada geçiş yeniden oluyor. Küçük ya da eşit olsun.'], i: ED('@0:eşit')},
    's2-ayni': {c: ['Aynıysa çıkmak yetmiyor. Canı biraz dolan boss geri gidip bir daha kükrüyor. Küçükse de çık.'], i: ED('@0:küçükse')},
    's2-yazma': {c: ['Yeni aşama deftere yazılmamış. Yazılmayan şey hatırlanmaz, geçiş her turda yeniden olur.'], i: ED('@0:deftere')},
    's2-no': {c: ['Deftere hep aynı sayı yazılıyor, ikinci sınırda işe yaramaz. Geçilen aşamanın sırasını yaz.'], i: ED('@0:sırasını')},
    's2-yeni': {c: ['Yeni kutusu öteki fonksiyonda kaldı, burada tanınmaz. Bu fonksiyona gelen sıranın adı no.'], i: ED('@0:sıranın')},
    's2-zirh': {c: ['Aşama değişti ama boss hemen yara aldı. Geçişin sonunda dokunulmazlığı aç.'], i: ED('@0:dokunulmazlığı')},
    's2-ac': {c: ['Zırh hiç çıkmıyor, bu savaş bitmez! Kırk tik sonra dokunulmazlığı kapatan bir iş kur.'], i: ED('@0:kırk')},
    's2-hata': HT('Kod takıldı. Notta yazan satıra bak, süslü parantezler ve adlar yerinde mi?'),
    'k2-kosul': {c: ['Aşamaya bakan fonksiyondan başla. Yeni aşama defterdekinden büyük değilse çıksın.'], i: [...ED('@0:aşamaya'), YAZ('@0:büyük', 'if (yeni <= defter(c).getNumber("arena_asama")) return;')]},
    'k2-yaz': {c: ['Geçişi yapan fonksiyonun sonuna gel. Girilen aşamayı deftere yaz.'], i: [...ED('@0:sonuna'), YAZ('@0:deftere', 'defter(c).setNumber("arena_asama", no);')]},
    'k2-zirh': {c: ['Hemen altına, boss’u dokunulmaz yapan satırı ekle.'], i: [...ED('@0:altına'), YAZ('@0:dokunulmaz', 'boss.setInvincible(true);')]},
    'k2-is': {c: ['Zırhı geri almak için kırk tik sonrasına bir iş kur.'], i: [...ED('@0:kırk'), YAZ('@0:iş', 'c.scheduleScript(40, function (c2) { ... });')]},
    'k2-bul': {c: ['O işin içinde boss’u yeniden bul. Hâlâ oradaysa dokunulmazlığı kapat.'], i: [...ED('@0:içinde'), YAZ('@0:yeniden', 'var b = bul(c2);  if (b) b.setInvincible(false);')]},
    's2-goster': GOS(2, AB, {c: [
      ['Yeni aşama defterdekinden büyük değilse çıkıyorum.', null, 0.2], ['Geçişin sonunda aşamayı deftere yazıyor, zırhı takıyorum. Kırk tik sonra boss’u yeniden bulup zırhı çıkarıyorum.', null, 0.3], ['Giriyorum. Kükredi ve sustu!', null, 2], ['Vuruyorum.', null, 0.5], ['Turuncu! Vuruyorum, sıfır, sıfır. Zırhı işliyor!', null, 0.8],
    ], i: [['@0:büyük', 'degistir', S2B, L(BAS_K[2], AB)[S2B - 1], '    if (yeni <= defter(c).getNumber("arena_asama")) return;'], ['@1:aşamayı', 'kod', [...L(SON_K[2], AB)]], ['@1:deftere', 'sec', S2, S2 + 7], ['@2-10', 'panelkapat'], ...PB('@2:giriyorum', KAPI), ...PB('@2!+6', VB), ...PB('@3+4', VB), ...PB('@3+22', VB), ...PB('@4:vuruyorum', VB), ...PB('@4:sıfır', VB)]}),
    // ---- 3. Soru ----
    's3-dogru': {c: ['Doğru! Can sınırın altında kaldıkça koşul hep doğrudur. Hatırlamazsan boss yeniden zırh giyer ve hiç yara almaz.']},
    's3-ses': {c: ['Ses arka arkaya da çalınır, üst üste bile biner. Az önce kulağımızı tırmalayan oydu!']},
    's3-durum': {c: ['Durum istediğin kadar değiştirilebilir. Asıl soru, neden durmadan değişmek istesin?']},
    's3-renk': {c: ['Aynı renge yeniden boyamak zaten görünmez. Zararı zırhta ara, her turda baştan başlarsa ne olur?']},
    's3-ipucu': {c: ['Can yüzde ellideyken yarım saniyede bir bakıyoruz. Koşul kaç kez doğru çıkar?']},
    // ---- 4. Haber ----
    's4-dogru': {c: ['Çemberde kalan yandı, çıkan kurtuldu. Artık kimse haksızlık diyemez!'], i: [KUT]},
    's4-basla': {c: ['Boss hâlâ haber vermeden vuruyor. Haber fonksiyonundaki satırı sil, yerine geri sayımı kur.'], i: ED('@0:haber#2')},
    's4-hemen': {c: ['Çember çizilir çizilmez vuruş geliyor, kaçacak vakit yok. Vuruşu yalnız tur bitince çağır.'], i: ED('@0:vuruşu')},
    's4-tur': {c: ['Çember durmadan çiziliyor, vuruş hiç gelmiyor. Her çizimden sonra turu bir azalt.'], i: ED('@0:turu')},
    's4-sonra': {c: ['Sayım bitiyor ama vuruş gelmiyor. Tur sıfıra inince elindeki sonra işini çağır.'], i: ED('@0:sıfıra')},
    's4-kur': {c: ['Çember bir kez çizildi, gerisi gelmedi. Fonksiyon her turda kendini yeniden kurmalı.'], i: ED('@0:yeniden')},
    's4-ters': {c: ['Soru ters, savaş sürerken çıkıyorsun. Hâl savaş değilse çıksın.'], i: ED('@0:değilse')},
    's4-ciz': {c: ['Bekliyor ama yerde bir şey görünmüyor. Her turda çemberi de çiz.'], i: ED('@0:çemberi')},
    's4-tekrar': {c: ['Çember arada kayboluyor. Kırmızı toz çabuk söner, onu turun her adımında yeniden çiz.'], i: ED('@0:yeniden')},
    's4-savas': {c: ['Boss öldü ama yerde hâlâ çember çiziliyor. En başta savaş sürüyor mu diye bak, sürmüyorsa çık.'], i: ED('@0:başta')},
    's4-bekle': {c: ['Kendini hemen çağırıyorsun, bütün turlar aynı anda bitiyor. Araya üç tiklik bir bekleme koy.'], i: ED('@0:araya')},
    's4-tasi': {c: ['İkinci turda vuruş işi elden düşmüş. Kendini çağırırken sonra bilgisini de ver.'], i: ED('@0:kendini')},
    's4-dur': {c: ['Vuruş geldi, ama aynı saldırı durmadan sürüyor. Vuruşu çağırınca fonksiyondan çık, başına return koy.'], i: [...ED('@0:vuruşu'), YAZ('@0:return', 'return sonra(c, o);')]},
    's4-hata': HT('Kod takıldı. Notta yazan satırın tırnaklarına, adlarına ve parantezlerine bak.'),
    'k4-sil': {c: ['Eski vuruş satırı hâlâ yerinde, haber beklemeden vuruyor. Yorumla birlikte onu sil.'], i: ED('@0:sil')},
    'k4-savas': {c: ['Haber fonksiyonunun ilk satırı bir soru. Oturum değiştiyse ya da savaş bittiyse çık.'], i: [...ED('@0:ilk'), YAZ('@0:oturum', 'if (U.no(c) !== o.no || H.hal(c) !== "savas") return;')]},
    'k4-bitti': {c: ['Şimdi vakti sor. Tur sıfıra indiyse vuruşu çağır ve çık.'], i: [...ED('@0:vakti'), YAZ('@0:tur', 'if (o.tur <= 0) return sonra(c, o);')]},
    'k4-ciz': {c: ['Tur bitmediyse çemberi bir kez çiz.'], i: [...ED('@0:çemberi'), YAZ('@0:çiz', 'cember(c, o);')]},
    'k4-azalt': {c: ['Çizdikten sonra turu bir azalt, yoksa sayım hiç bitmez.'], i: [...ED('@0:turu'), YAZ('@0:azalt', 'o.tur--;')]},
    'k4-kur': {c: ['Üç tik sonrasına bir iş kur, haber kendini yeniden çağırsın.'], i: [...ED('@0:iş'), YAZ('@0:kendini', 'c.scheduleScript(3, function (c2) { haber(c2, o, sonra); });')]},
    's4-goster': GOS(4, AS, {c: [
      ['Eski satırı siliyorum. Savaş bittiyse çık, tur bittiyse vur.', null, 0.2], ['Bitmediyse çemberi çiziyor, turu azaltıyor, üç tik sonra yeniden geliyorum.', null, 0.3], ['Kaydedip giriyorum, boss’un yanına koşuyorum.', null, 0.9], ['Çember! Dışarı. Kurtuldum.', null, 1],
    ], i: [['@0:siliyorum', 'kod', L(BAS_K[4], AS).filter((_, i) => i !== S4)], ['@0:savaş', 'degistir', S4, L(BAS_K[4], AS)[S4 - 1], SAT(4, AS, 'if (U.no(c) !== o.no ||', 'return sonra')], ['@1', 'ekle', S4 + 1, '\n' + SAT(4, AS, 'cember(c, o);', 'haber(c2, o, sonra)')], ['@2-10', 'panelkapat'], ...PB('@2:giriyorum+12', KAPI), ...PB('@2:yanına+16', VB), ...PB('@3:dışarı', 'kac'), OY('@3:kurtuldum')]}),
    // ---- 5. Sıra ----
    's5-dogru': {c: ['Vuruş, ateş topu, vuruş, ateş topu! Dikkatli oyuncu sırayı ezberler ve boss’u okumaya başlar.'], i: [KUT]},
    's5-basla': {c: ['Boss daha hiç saldırmıyor. Saldıran fonksiyondaki yorumun yerine satırları yazmaya başla.'], i: ED('@0:yorumun')},
    's5-kur': {c: ['Boss bir kez saldırdı, sonra sustu. Her saldırı, sonunda bir sonrakini kurmalı.'], i: ED('@0:sonunda')},
    's5-saldiri': {c: ['Aşama satırı elinde, ama saldırıyı çağıran yok. Sıradaki adı saldırılardan bul ve çalıştır.'], i: ED('@0:sıradaki')},
    's5-hep': {c: ['Sıra dönmüyor, hep aynı saldırı geliyor. Sayaçtan bir çıkar, listenin boyuna böl, kalanı kullan.'], i: ED('@0:sayaçtan')},
    's5-artir': {c: ['Sayaç hiç ilerlemiyor, o yüzden aynı saldırı geliyor. Her turda onu bir artır.'], i: ED('@0:artır')},
    's5-disari': {c: ['Sayaç büyüdü ve listenin dışına taştı, orada saldırı yok. Listenin boyuna böl, kalanı kullan.'], i: ED('@0:kalanı')},
    's5-ara': {c: ['Saldırılar üst üste biniyor, kaçacak an kalmıyor. Araya tablodaki bekleme süresini koy.'], i: ED('@0:araya')},
    's5-bekle': {c: ['Aradaki süre tablodakini tutmuyor. Sayıyı koda yazma, satırın bekle alanını kullan.'], i: ED('@0:satırın')},
    's5-yakin': {c: ['Saldırılar sırada! Ama Ece dibindeyken çember yine sana çizildi. Hedef seçen fonksiyonda en yakını bul.'], i: ED('@0:hedef')},
    's5-uzak': {c: ['Sıralama ters, en uzaktaki başa geçti. Çıkarmada iki uzaklığın yerini değiştir.'], i: ED('@0:yerini')},
    's5-hata': HT('Kod takıldı. Notta yazan satırda köşeli ve düz parantezler birbirine karışmış olabilir.'),
    'k5-hedef': {c: ['Hedef seçen fonksiyondan başla. Oyuncuları boss’a uzaklığına göre sırala, ilkini döndür.'], i: [...ED('@0:hedef'), YAZ('@0:sırala', '.sort(function (a, b) { return U.uzak(a, k) - U.uzak(b, k); })[0]')]},
    'k5-satir': {c: ['Saldıran fonksiyona geç. Şu anki aşamanın satırını al.'], i: [...ED('@0:saldıran'), YAZ('@0:satırını', 'a = satir(c).asama[defter(c).getNumber("arena_asama")];')]},
    'k5-sayac': {c: ['Sırayı tutan sayacı bir artır. Defter sana yeni sayıyı geri verir.'], i: [...ED('@0:sayacı'), YAZ('@0:artır', 'sira = defter(c).add("arena_sira", 1);')]},
    'k5-saldir': {c: ['Sıradaki adı kalanla bul ve o saldırıyı çağır.'], i: [...ED('@0:kalanla'), YAZ('@0:kalanla', 'S[a.saldiri[(sira - 1) % a.saldiri.length]](c, boss, hedef);')]},
    'k5-kur': {c: ['Son satır sıradakini kurar. Tablodaki bekleme kadar sonra yeniden gel.'], i: [...ED('@0:son'), YAZ('@0:bekleme', 'c.scheduleScript(a.bekle, function (c2) { saldir(c2, no); });')]},
    's5-goster': GOS(5, AB, {c: [
      ['Oyuncuları uzaklığa göre sıralayıp ilkini alıyorum.', null, 0.2], ['Saldıranda aşama satırını alıyor, sayacı artırıyor, sıradaki saldırıyı yapıyorum. Sonra beklemesi kadar bekliyorum.', null, 0.3], ['Ece ile giriyorum.', null, 2.9], ['İlk çember vuruş.', null, 1.7], ['Ardından ateş topu. Sıra işliyor!', null, 0.8],
    ], i: [['@0:sıralayıp', 'kod', L(BAS_K[5], AB).filter((_, i) => i !== S5H - 1)], ['@0:sıralayıp+6', 'degistir', S5H, 'U.liste(c)[0]', 'U.liste(c).sort(function (a, b) { return U.uzak(a, k) - U.uzak(b, k); })[0]'], ['@1:aşama', 'kod', L(SON_K[5], AB)], ['@1:aşama', 'sec', NO(L(SON_K[5], AB), 'a = satir(c)'), NO(L(SON_K[5], AB), 'saldir(c2, no); });')], ['@1:sonra', 'fare', NO(L(SON_K[5], AB), 'saldir(c2, no); });') + ':c.scheduleScript'], ['@2-10', 'panelkapat'], ...PB('@2', KAPI), ...PB('@2:giriyorum+8', ECE), OY('@3:çember'), OY('@4:ateş')]}),
    // ---- 6. Kişi sayısı ----
    's6-dogru': {c: ['Tek gelen de üç gelen de aynı uzunlukta savaşıyor. Yeni savaş da tertemiz başlıyor!'], i: [KUT]},
    's6-basla': {c: ['Üç kişi girdi, boss yine seksen canla doğdu. Birinci yorumun altındaki satıra ek oyuncuları kat.'], i: ED('@0:birinci')},
    's6-fazla': {c: ['Tek kişiye yüz yirmi can çıktı. Kendini misafir saydın, oyuncu sayısından bir çıkar.'], i: ED('@0:sayısından')},
    's6-parantez': {c: ['Çarpma, çıkarmadan önce yapıldı. Oyuncu sayısı eksi biri parantezin içine al.'], i: ED('@0:parantezin')},
    's6-carp': {c: ['Bütün canı kişiyle çarpmışsın. Tablodaki can bir kez, kişi başı can ise her ek oyuncu için.'], i: ED('@0:kişi#1')},
    's6-hesap': {c: ['Canın tavanı tutmuyor. Tablodaki can, artı kişi başı can çarpı ek oyuncu sayısı olmalı.'], i: ED('@0:tablodaki')},
    's6-tavan': {c: ['Canı hesapladın ama boss’a vermedin. Tavanını ayarla, altında canını doldur.'], i: ED('@0:tavanını')},
    's6-sira': {c: ['Tavan büyüdü ama can küçük kaldı. Tavan satırını üste, can satırını alta al.'], i: ED('@0:üste')},
    's6-doldur': {c: ['Tavan büyüdü ama içi dolmadı. Hemen altına canı da ver.'], i: ED('@0:altına')},
    's6-sifirla': {c: ['Can tamam! Ama yeni savaşta defter hâlâ eski aşamayı söylüyor. Doğarken onu sıfırla.'], i: ED('@0:sıfırla')},
    's6-hata': HT('Kod takıldı. Notta yazan satırın parantezlerine ve noktalarına bak.'),
    'k6-can': {c: ['Birinci yorumun altındaki satırı büyüt. Listenin boyundan bir çıkar, kişi başı canla çarp, tablodaki cana ekle.'], i: [...ED('@0:birinci'), YAZ('@0:listenin', 'can = s.can + s.kisiBasi * (U.liste(c).length - 1);')]},
    'k6-tavan': {c: ['İkinci yorumun yerine boss’un tavanını ver.'], i: [...ED('@0:ikinci'), YAZ('@0:tavanını', 'boss.setMaxHp(can);')]},
    'k6-hp': {c: ['Tavanın hemen altında canı doldur.'], i: [...ED('@0:altında'), YAZ('@0:doldur', 'boss.setHp(can);')]},
    'k6-asama': {c: ['Üçüncü yorumun yerine, defterdeki aşamayı sıfırla.'], i: [...ED('@0:üçüncü'), YAZ('@0:aşamayı', 'defter(c).setNumber("arena_asama", 0);')]},
    's6-goster': GOS(6, AB, {c: [
      ['Canı hesaplıyorum. Tablodaki can, artı her ek oyuncu için kişi başı.', null, 0.2], ['Tavanı veriyorum, sonra canı. Üçüncü yorumun yerine de aşamayı sıfırlıyorum.', null, 0.3], ['Üçümüz giriyoruz.', null, 2.7], ['Defterde yüz altmış yazıyor!', null, 0.8],
    ], i: [['@0:hesaplıyorum', 'kod', L(BAS_K[6], AB).filter((_, i) => i !== S6 - 1)], ['@0:tablodaki', 'degistir', S6, 'can = s.can;', 'can = s.can + s.kisiBasi * (U.liste(c).length - 1);'], ['@1+22', 'degistir', S6 + 3, '    // 2. Boss\'un canını ayarla', '    boss.setMaxHp(can);\n    boss.setHp(can);'], ['@1:üçüncü', 'kod', L(SON_K[6], AB)], ['@1:sıfırlıyorum', 'fare', `${NO(L(SON_K[6], AB), 'setNumber("arena_asama", 0)')}:defter(c)`], ['@2-10', 'panelkapat'], ...PB('@2:üçümüz', KAPI), ...PB('@2:giriyoruz+8', ECE), ...PB('@2:giriyoruz+34', KAAN), DEFT('@3:defterde')]}),
    // ---- 7. Üç aşama ----
    's7-dogru': {c: ['Turuncu, kıpkırmızı, sonra yer sarsılıyor! Artık elinde anlatmaya değer bir savaş var.'], i: [KUT]},
    's7-basla': {c: ['Tabloda daha tek satır var. Yorumun yerine birinci ve ikinci aşamayı ekle.'], i: ED('@0:yorumun')},
    's7-harf': {c: ['Durum adı kayıttakiyle tutmadı, boss sessizce ilk hâline döndü. Adı ofke, noktasız o ile yaz.'], i: [...ED('@0:adı'), YAZ('@0:ofke', 'ofke, kudurma')]},
    's7-ters': {c: ['Satırların sırası ters. Uyan son satır geçerli olduğu için büyük sınır üstte, küçük sınır altta dursun.'], i: ED('@0:üstte')},
    's7-durum': {c: ['Can azalınca durumlar beklendiği gibi değişmedi. Yeni iki satırın sınırına ve durum adına bir bak.'], i: [...ED('@0:satırın'), YAZ('@0:sınırına', 'can: 0.6, durum: "ofke"   can: 0.3, durum: "kudurma"')]},
    's7-sars': {c: ['Tablo hazır! Geriye yer sarsıntısı kaldı. Saldırılar dosyasında içi bomboş duruyor.'], i: IS('@0:saldırılar', KY(AS))},
    's7-ad': {c: ['Son aşamanın listesinde yer sarsıntısı yok. Adını saldırılar dosyasındaki gibi yaz.'], i: [...IS('@0:son', KY(AY)), YAZ('@0:adını', '"yerSars"')]},
    's7-habersiz': {c: ['Sarsıntı haber vermeden geliyor. Vuruşu, haberin bitince çalıştıracağı işin içine koy.'], i: [...ED('@0:vuruşu')]},
    's7-yaricap': {c: ['Çember geliyor ama boyu tutmuyor. Yarıçapı beş buçuk olsun.'], i: [...ED('@0:yarıçapı'), YAZ('@0:beş', '5.5')]},
    's7-vur': {c: ['Koca çember geldi, ama içinde kalan ağır yara almadı. Haber bitince dokuz hasarla vur.'], i: [...ED('@0:haber'), YAZ('@0:dokuz', 'vur(c2, o, 9);')]},
    's7-tur': {c: ['Sarsıntı çok çabuk geldi. Ağır vuruşa uzun haber, tur sayısını dokuz yap.'], i: ED('@0:tur')},
    's7-disari': {c: ['Çemberin dışındaki de yandı. Hasarı hazır vur fonksiyonuna verdir, uzaklığa o bakar.'], i: ED('@0:hasarı')},
    's7-virgul': {c: ['Tablo okunamadı, iki satırın arasında virgül eksik. İlk satırın sonuna bir virgül koy.'], i: IS('@0:tablo', KY(AY))},
    's7-hata': HT('Kod takıldı. Notta yazan satırda parantezler, virgüller ve tırnaklar tamam mı, bir bak.'),
    'k7-ofke': {c: ['Ayar tablosunda ilk satırın sonuna virgül koy. Altına birinci aşamayı yaz.'], i: [...IS('@0:ayar', KY(AY)), YAZ('@0:birinci', R1)]},
    'k7-kudurma': {c: ['Birinci aşama tamam. Sonuna virgül, altına ikinci aşama.'], i: [...ED('@0:sonuna'), YAZ('@0:ikinci', R2)]},
    'k7-haber': {c: ['Şimdi saldırılar dosyasını aç. Yer sarsıntısının içine haberi kur, yarıçap beş buçuk, dokuz tur.'], i: [...IS('@0:saldırılar', KY(AS)), YAZ('@0:haberi', 'haber(c, yer(c, boss, boss.getPosition(), 5.5, 9), function (c2, o) { ... });')]},
    'k7-vur': {c: ['Haber bitince çalışacak işin içine vuruşu yaz, dokuz hasar. İstersen bir de toz ve ses.'], i: [...ED('@0:içine'), YAZ('@0:vuruşu', 'vur(c2, o, 9);')]},
    's7-goster': GOS(7, AY, {c: [
      ['İlk satırın sonuna virgül koyup iki aşamayı ekliyorum.', null, 0.3], ['Saldırılar dosyasında sarsıntıya haberi kuruyorum. Bitince dokuz hasar, duman ve gürültü.', null, 0.3], ['Kaydedip üçümüz giriyoruz. Beş saniye sayacak.', null, 5.5], ['Uyandı! Gerisi sizin kılıçlarınızda.', null, 1],
    ], i: [['@0:virgül', 'arasina', S7 - 1, '', ','], ['@0:ekliyorum', 'degistir', S7, '// İki satır daha', R1 + '\n' + ' '.repeat(16) + R2], ['@0!', 'kod', L(SON_K[7], AY)], ...PB('@1', KY(AS)), ['@1:kuruyorum', 'sec', S7S - 1, S7S + 1], ['@1:bitince', 'kod', L(SON_K[7], AS)], ['@1:dokuz', 'fare', `${NO(L(SON_K[7], AS), 'vur(c2, o, 9)')}:vur(c2`], ['@2-10', 'panelkapat'], ...PB('@2:üçümüz', KAPI), ...PB('@2:giriyoruz+8', ECE), ...PB('@2:giriyoruz+34', KAAN), OY('@3')]}),
    // ---- 8. İkisi birden ----
    's8-dogru': {c: ['Büyüğünden kaçarken küçüğüne basmak yok! Son aşama artık gerçekten son aşama.'], i: [KUT]},
    's8-basla': {c: ['İki saldırı hâlâ ayrı ayrı geliyor. İşe saldıran fonksiyondan başla, sıradaki öğeyi torbaya koy.'], i: ED('@0:saldıran')},
    's8-tablo': {c: ['Fonksiyon artık torbayı da anlıyor. Ayar tablosunun son satırında iki adı iç listeye al.'], i: IS('@0:ayar', KY(AY))},
    's8-kod': {c: ['Tablo hazır, ama saldıran fonksiyon iç listeyi tek bir ad sandı. Öğeyi torbaya koy ve içindekileri gez.'], i: IS('@0:saldıran', KY(AB))},
    's8-hepsi': {c: ['Satırdaki bütün saldırıları birden yapıyorsun, sıra diye bir şey kalmadı. Yalnız sıradaki öğeyi gez.'], i: ED('@0:sıradaki')},
    's8-concat': {c: ['Tek ad gelince kod takıldı, bir adın içi gezilmez. Öğeyi boş listeye ekle, sonra onu gez.'], i: [...ED('@0:öğeyi'), YAZ('@0:boş', '[].concat(ÖĞE).forEach(...)')]},
    's8-cagir': {c: ['Yardımcılar hiç gelmedi. Çağırma, iç listenin dışında, sırada ikinci dursun.'], i: [...IS('@0:çağırma', KY(AY)), YAZ('@0:iç', '[["yerSars", "atesTopu"], "cagir"]')]},
    's8-ilk': {c: ['İlk iki aşamanın saldırıları bozulmuş. Onlar tek tek gelsin, yalnız son satırı birleştir.'], i: IS('@0:son', KY(AY))},
    's8-ikisi': {c: ['Yer sarsıntısı ile ateş topu daha aynı anda gelmiyor. İkisini aynı iç listeye koy.'], i: [...IS('@0:ikisini', KY(AY)), YAZ('@0:iç', '[["yerSars", "atesTopu"], "cagir"]')]},
    's8-hata': HT('Kod takıldı. Notta yazan satırda açılan her parantez kapanmış mı, tek tek say.'),
    'k8-torba': {c: ['Saldıran fonksiyondaki saldırı satırını bul. Köşeli parantezin içindeki öğeyi torbaya koy.'], i: [...ED('@0:saldırı'), YAZ('@0:torbaya', '[].concat(a.saldiri[(sira - 1) % a.saldiri.length])')]},
    'k8-gez': {c: ['Torbadakileri gez, her ad için saldırıyı çağır.'], i: [...ED('@0:gez'), YAZ('@0:her', '.forEach(function (ad) { S[ad](c, boss, hedef); });')]},
    'k8-tablo': {c: ['Kod hazır. Ayar tablosunun son satırında yer sarsıntısı ile ateş topunu iç listeye al.'], i: [...IS('@0:ayar', KY(AY)), YAZ('@0:iç', 'saldiri: [["yerSars", "atesTopu"], "cagir"]')]},
    's8-goster': GOS(8, AB, {c: [
      ['Sıradaki öğeyi torbaya koyuyorum, içindekilerin hepsini çağırıyorum.', null, 0.3], ['Ayar tablosunun son satırında iki adı iç listeye alıyorum.', null, 0.3], ['Kaydedip üçümüz giriyoruz. Beş saniye sayacak.', null, 5.5], ['Uyandı! Son aşamada iki çember birden gelecek.', null, 1],
    ], i: [['@0:torbaya', 'degistir', S8, L(BAS_K[8], AB)[S8 - 1].trim(), SAT(8, AB, '[].concat(a.saldiri', '});').slice(4)], ...PB('@1', KY(AY)), ['@1:son', 'degistir', S8A, '"yerSars", "atesTopu"', '["yerSars", "atesTopu"]'], ['@2-10', 'panelkapat'], ...PB('@2:üçümüz', KAPI), ...PB('@2:giriyoruz+8', ECE), ...PB('@2:giriyoruz+34', KAAN), OY('@3')]}),
    's9-dogru': {c: ['Arkadaşın kırmızı çemberden sana sormadan kaçtıysa, haberin iyi demektir.']},
};
// ---- Denemeler ----
const TB = '    // Tabloyu gez: oran bu satırın sınırında ya da altındaysa no o satır olsun\n\n', T1 = (...l) => L(BAS_K[1], AB).join('\n').replace(TB, () => IC(l).join('\n') + '\n\n'), FE = (ic) => ['s.asama.forEach(function (a, i)', '{', '    ' + ic, '});'];
/** Çözümdeki scriptin değiştirilmiş hâli */
const C_ = (n, ad, ...d) => DEG(SON_K[n], ad, ...d).scripts[ad], Y_ = (n, i, ad = AB) => COZ(n, 'yanlis', i).scripts[ad], KS = (k) => [kod(k), KD];
const A2 = '    defter(c).setNumber("arena_asama", no);\n', H4 = '    if (o.tur <= 0) return sonra(c, o);\n', H1 = '    if (U.no(c) !== o.no || H.hal(c) !== "savas") return;\n', K4 = '    c.scheduleScript(3, function (c2) { haber(c2, o, sonra); });\n', S5S = '    S[a.saldiri[(sira - 1) % a.saldiri.length]](c, boss, hedef);\n', K5 = '    c.scheduleScript(a.bekle, function (c2) { saldir(c2, no); });\n', H6 = 's.can + s.kisiBasi * (U.liste(c).length - 1)', M6 = '    boss.setMaxHp(can);\n    boss.setHp(can);\n', V7 = '            vur(c2, o, 9);\n', Y7 = 'haber(c, yer(c, boss, boss.getPosition(), 5.5, 9), function (c2, o)';
const DOK = (n, ad) => [AC, kod(BAS_K[n].scripts[ad] + '\n// deneme'), KD];
const DENE = {
    1: [
      ['k1-gez', [IPU]], ['k-panel', [KAPAT, IPU]], ['s1-basla', DOK(1, AB)], ['k1-sart', [kod(T1(...FE(''))), IPU]], ['k1-no', [kod(T1(...FE('if (oran <= a.can) {}'))), IPU]], ['s1-ters', KS(Y_(1, 0))], ['s1-erken', KS(Y_(1, 1))], ['s1-sayi', KS(Y_(1, 2))], ['s1-foreach', KS(T1(...FE('if (oran <= a.can) return i;')))],
      ['s1-esit', KS(T1(...FE('if (oran < a.can) no = i;')))], ['s1-atama', KS(T1(...FE('if (oran <= a.can) no == i;')))], ['s1-satir', KS(T1(...FE('if (oran <= a.can) no = a;')))], ['s1-tablo', KS(T1(...FE('no = i;')))], ['parantez', KS(T1(...FE('if (oran <= a.can no = i;')))], ['s1-hata', KS(T1(...FE('if (oran <= b.can) no = i;')))],
      ['s-bossyok', KS(C_(1, AB, ['spawnNpc(s.npc', 'spawnNpc("yok"']))], ['k-kaydet', [kod(SON_K[1].scripts[AB]), IPU]], ['s1-dogru', [KD]],
    ],
    2: [
      ['k2-kosul', [IPU]], ['k-panel', [KAPAT, IPU]], ['s2-basla', DOK(2, AB)], ['k2-yaz', [kod(DEG(BAS_K[2], AB, ['    // Yalnız ileri giderken devam et\n', '    if (yeni <= defter(c).getNumber("arena_asama")) return;\n']).scripts[AB]), IPU]], ['k2-zirh', [kod(C_(2, AB, ['    boss.setInvincible(true);\n', ''], ['    c.scheduleScript(40, function (c2)\n    {\n        var b = bul(c2);\n\n        if (b) b.setInvincible(false);\n    });\n', ''])), IPU]],
      ['s2-ac', KS(Y_(2, 2))], ['k2-is', [IPU]], ['k2-bul', [kod(C_(2, AB, ['        if (b) b.setInvincible(false);\n', ''])), IPU]], ['s2-kosul', KS(C_(2, AB, ['if (yeni <= defter(c).getNumber("arena_asama")) return;', 'if (yeni < 0) return;']))], ['s2-ayni', KS(Y_(2, 1))], ['s2-yazma', KS(Y_(2, 3))], ['s2-ters', KS(C_(2, AB, ['yeni <= defter', 'yeni > defter']))], ['s2-esit', KS(C_(2, AB, ['yeni <= defter', 'yeni < defter']))],
      ['s2-no', KS(C_(2, AB, ['"arena_asama", no)', '"arena_asama", 1)']))], ['s2-yeni', KS(C_(2, AB, ['"arena_asama", no)', '"arena_asama", yeni)']))], ['s2-zirh', KS(C_(2, AB, ['    boss.setInvincible(true);\n', '']))], ['s-hazir', KS(C_(2, AB, ['    boss.setNpcState(a.durum);\n', '']))], ['s2-hata', KS(C_(2, AB, ['var b = bul(c2);', 'var b = ara(c2);']))], ['k-kaydet', [kod(SON_K[2].scripts[AB]), IPU]], ['s2-dogru', [KD]],
    ],
    3: [['s3-ipucu', [IPU]], ['s3-ses', 0], ['s3-durum', 2], ['s3-renk', 3], ['s3-dogru', 1]],
    4: [
      ['k4-savas', [IPU]], ['k-panel', [KAPAT, IPU]], ['s4-basla', DOK(4, AS)], ['k4-bitti', [kod(C_(4, AS, [H4, ''], ['    cember(c, o);\n    o.tur--;\n' + K4, ''])), IPU]], ['k4-ciz', [kod(C_(4, AS, ['\n    cember(c, o);\n    o.tur--;\n' + K4, ''])), IPU]], ['k4-azalt', [kod(C_(4, AS, ['    o.tur--;\n' + K4, ''])), IPU]], ['k4-kur', [kod(C_(4, AS, [K4, ''])), IPU]], ['s4-kur', [KD]],
      ['s4-hemen', KS(Y_(4, 0, AS))], ['s4-tur', KS(Y_(4, 1, AS))], ['s4-savas', KS(Y_(4, 2, AS))], ['s4-sonra', KS(C_(4, AS, ['if (o.tur <= 0) return sonra(c, o);', 'if (o.tur <= 0) return;']))], ['s4-dur', KS(C_(4, AS, ['return sonra(c, o);', 'sonra(c, o);']))], ['s4-ters', KS(C_(4, AS, ['H.hal(c) !== "savas") return', 'H.hal(c) === "savas") return']))], ['s4-ciz', KS(C_(4, AS, ['\n    cember(c, o);\n', '\n']))],
      ['s4-bekle', KS(C_(4, AS, [K4, '    haber(c, o, sonra);\n']))], ['s4-tasi', KS(C_(4, AS, ['haber(c2, o, sonra)', 'haber(c2, o)']))], ['s4-tekrar', KS(C_(4, AS, ['    cember(c, o);\n', '    if (o.tur > 5) cember(c, o);\n']))], ['s4-hata', KS(C_(4, AS, ['    cember(c, o);\n', '    cember(c, a);\n']))], ['k4-sil', [kod(C_(4, AS, ['    o.tur--;\n' + K4, '    o.tur--;\n' + K4 + '    // Şimdilik haber vermeden vuruyor. Bu satırı sil, yerine beş satırını yaz.\n    sonra(c, o);\n'])), IPU]], ['k-kaydet', [kod(SON_K[4].scripts[AS]), IPU]], ['s4-dogru', [KD]],
    ],
    5: [
      ['k5-hedef', [IPU]], ['k-panel', [KAPAT, IPU]], ['s5-basla', DOK(5, AB)], ['k5-satir', [kod(DEG(BAS_K[5], AB, ['    // Şimdilik listedeki ilk oyuncu. En yakını seç.\n    return U.liste(c)[0];', '    return U.liste(c).sort(function (a, b) { return U.uzak(a, k) - U.uzak(b, k); })[0];']).scripts[AB]), IPU]], ['k5-sayac', [kod(C_(5, AB, ['    sira = defter(c).add("arena_sira", 1);\n    boss.setTarget(hedef);\n' + S5S + K5, ''])), IPU]], ['s5-saldiri', KS(C_(5, AB, [S5S, '']))], ['k5-saldir', [IPU]], ['s5-kur', KS(Y_(5, 1))], ['k5-kur', [IPU]],
      ['s5-hep', KS(Y_(5, 0))], ['s5-ara', KS(Y_(5, 2))], ['s5-yakin', KS(Y_(5, 3))], ['s5-uzak', KS(C_(5, AB, ['U.uzak(a, k) - U.uzak(b, k)', 'U.uzak(b, k) - U.uzak(a, k)']))], ['s5-artir', KS(C_(5, AB, ['sira = defter(c).add("arena_sira", 1);', 'sira = 1;']))], ['s5-disari', KS(C_(5, AB, ['(sira - 1) % a.saldiri.length', 'sira - 1']))], ['s5-bekle', KS(C_(5, AB, ['c.scheduleScript(a.bekle,', 'c.scheduleScript(80,']))],
      ['s5-hata', KS(C_(5, AB, ['boss.setTarget(hedef);', 'boss.setTarget(kim);']))], ['k-kaydet', [kod(SON_K[5].scripts[AB]), IPU]], ['s5-dogru', [KD]],
    ],
    6: [
      ['k6-can', [IPU]], ['k-panel', [KAPAT, IPU]], ['s6-basla', DOK(6, AB)], ['k6-tavan', [kod(C_(6, AB, [M6, ''])), IPU]], ['s6-tavan', [KD]], ['k6-hp', [kod(C_(6, AB, ['    boss.setHp(can);\n', ''])), IPU]], ['s6-doldur', [KD]], ['s6-fazla', KS(Y_(6, 0))], ['s6-sira', KS(Y_(6, 1))], ['s6-sifirla', KS(Y_(6, 2))], ['k6-asama', [IPU]],
      ['s6-parantez', KS(C_(6, AB, [H6, 's.can + s.kisiBasi * U.liste(c).length - 1']))], ['s6-carp', KS(C_(6, AB, [H6, 's.can * U.liste(c).length']))], ['s6-hesap', KS(C_(6, AB, [H6, 's.can + 10 * (U.liste(c).length - 1)']))], ['s6-hata', KS(C_(6, AB, [H6, 's.can + s.kisiBasi * (uye.liste(c).length - 1)']))], ['k-kaydet', [kod(SON_K[6].scripts[AB]), IPU]], ['s6-dogru', [KD]],
    ],
    7: [
      ['k7-ofke', [IPU]], ['k-panel', [KAPAT, IPU]], ['s7-basla', DOK(7, AY)], ['s7-virgul', KS(C_(7, AY, ['["vurus"]},', '["vurus"]}']))], ['k7-kudurma', [kod(C_(7, AY, [',\n                ' + R2, ''])), IPU]], ['s7-harf', KS(C_(7, AY, ['"ofke"', '"öfke"']))], ['s7-ters', KS(C_(7, AY, [R1 + '\n                ' + R2, R2 + ',\n                ' + R1.slice(0, -1)]))], ['s7-durum', KS(C_(7, AY, ['can: 0.6', 'can: 0.4']))],
      ['s7-sars', KS(SON_K[7].scripts[AY])], ['k7-haber', [IPU]], ['k7-vur', [KAY(AS), kod(C_(7, AS, [V7, ''])), IPU]], ['s7-vur', [KD]], ['s7-habersiz', KS(C_(7, AS, [Y7 + '\n        {\n' + V7, 'vur(c, yer(c, boss, boss.getPosition(), 5.5, 9), 9);\n        haber(c, yer(c, boss, boss.getPosition(), 0.1, 9), function (c2, o)\n        {\n']).replace(/        haber\(c, yer\(c, boss, boss\.getPosition\(\), 0\.1, 9\)[\s\S]*?\}\);\n/, () => ''))], ['s7-yaricap', KS(C_(7, AS, ['5.5, 9)', '3, 9)']))], ['s7-tur', KS(C_(7, AS, ['5.5, 9)', '5.5, 4)']))],
      ['s7-disari', KS(C_(7, AS, [V7, '            U.liste(c2).forEach(function (p) { p.damageAs(c2.getServer().getEntity(o.boss), 25); });\n']))], ['s7-ad', [KAY(AY), kod(C_(7, AY, ['["yerSars", "atesTopu", "cagir"]', '["atesTopu", "cagir"]'])), KAY(AS), kod(SON_K[7].scripts[AS]), KD]], ['s7-hata', [KAY(AY), ...KS(C_(7, AY, ['{can: 0.3, durum: "kudurma"', '{can: 0.3, durum: kudurma']))]], ['k-kaydet', [kod(SON_K[7].scripts[AY]), IPU]], ['s7-dogru', [KD]],
    ],
    8: [
      ['k8-torba', [IPU]], ['k-panel', [KAPAT, IPU]], ['s8-basla', DOK(8, AB)], ['s8-hepsi', KS(Y_(8, 1))], ['k8-gez', [kod(C_(8, AB, ['[].concat(a.saldiri[(sira - 1) % a.saldiri.length]).forEach(function (ad)\n    {\n        S[ad](c, boss, hedef);\n    });', 'var l = [].concat(a.saldiri[(sira - 1) % a.saldiri.length]);'])), IPU]], ['s8-concat', KS(C_(8, AB, ['[].concat(a.saldiri[(sira - 1) % a.saldiri.length])', 'a.saldiri[(sira - 1) % a.saldiri.length]']))], ['s8-tablo', KS(SON_K[8].scripts[AB])], ['k8-tablo', [IPU]],
      ['s8-cagir', [KAY(AY), kod(C_(8, AY, ['[["yerSars", "atesTopu"], "cagir"]', '[["yerSars", "atesTopu"]]'])), KD]], ['s8-ilk', KS(C_(8, AY, ['["vurus", "atesTopu"]', '[["vurus", "atesTopu"]]']))], ['s8-ikisi', KS(C_(8, AY, ['[["yerSars", "atesTopu"], "cagir"]', '[["yerSars"], "atesTopu", "cagir"]']))], ['s8-kod', [KAY(AB), kod(BAS_K[8].scripts[AB]), KAY(AY), kod(SON_K[8].scripts[AY]), KD]], ['s8-hata', [KAY(AB), ...KS(C_(8, AB, ['S[ad](c, boss, hedef)', 'S[adi](c, boss, hedef)']))]],
      ['k-kaydet', [kod(SON_K[8].scripts[AB]), IPU]], ['s8-dogru', [KD]],
    ],
};
export default ders(oku({slug: 'boss-asamalari', no: 123, seviye: 'zor', baslik: 'Boss ve aşamaları', akis: AKIS, gorevler: GOREVLER, tepki: TEPKI, dene: DENE}));
