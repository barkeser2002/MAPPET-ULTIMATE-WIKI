// 94. ders: yetenek animasyonu. Hazırlık, vuruş, toparlanma; iş çizelgesi, poz geçiş süresi, vuruş anında etki, sıfır toplamlı sarsıntı, kilit, iptal jetonu. Gösterilerin örnekleri: havai fişek programı, el sallama, alkış, "hayır" sallaması, iksir, geri sayım. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\bticks?\b/gi, 'tik'], [/\bpozVer\b/g, 'poz ver']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], KAP = (bas, ...ic) => [bas, '{', ...IC(ic), '});'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f));
const HZ = ['// ---- Buradan aşağısı hazır ----'], SAT = (t, is) => `{ t: ${t}, is: "${is}" }`, TAB = (l, ad = 'CIZELGE') => [`var ${ad} = [`, ...l.map((x, i) => `    ${x}${i < l.length - 1 ? ',' : ''}`), '];'];
/** İş kutusu: {ad: [satırlar]} */
const ISL = (o, ad = 'ISLER') => [`var ${ad} = {`, ...Object.entries(o).flatMap(([k, ic], i, L) => [`    ${k}: function (c, p)`, '    {', ...IC(IC(ic)), i < L.length - 1 ? '    },' : '    }']), '};'];
const UC = [SAT(0, 'hazirlan'), SAT(12, 'vur'), SAT(30, 'toparlan')], DORT = [...UC.slice(0, 2), SAT(15, 'degdi'), UC[2]], BAR = (y) => `p.sendActionBar("${y}");`, POZ = (ad, n) => `pozVer(p, POZ.${ad}, ${n});`;
const ANA = F('main(c)', 'oynat(c, c.getSubject());'), OYUNCU = 'var o = c2.getServer().getPlayer(ad);', IS_ = 'ISLER[satir.is](c2, o);', EGER = 'if (o) ' + IS_, HERSATIR = 'CIZELGE.forEach(function (satir)', ZAMANLA = (t = 'satir.t') => `c.scheduleScript(${t}, function (c2)`;
const OYN = (ic = [OYUNCU, '', EGER], t = 'satir.t', par = 'c, p') => F(`oynat(${par})`, 'var ad = p.getName();', '', ...KAP(HERSATIR, ...KAP(ZAMANLA(t), ...ic))), OYNAT = OYN();
const etki = 'etki(c, p);', SARS_ = 'sarsinti(c, p.getName());', EK = '"generic.movementSpeed"', YAVAS = `p.setModifier(${EK}, -0.07);`, HIZLAN = `p.removeModifier(${EK});`, SIL = 'p.getStates().reset("yetenek");';
const ETKI = F('etki(c, p)', 'var k = p.getPosition();', 'var dunya = c.getWorld();', 'var yakin = dunya.getEntities(k.x, k.y, k.z, 4);', '', ...BL('for (var i = 0; i < yakin.size(); i++)', 'if (!yakin.get(i).isSame(p)) yakin.get(i).damageAs(p, 6);'), '', 'dunya.playSound("minecraft:entity.generic.explode", k.x, k.y, k.z, 1, 0.8);', 'dunya.spawnParticles(mappet.getParticleType("cloud"), true, k.x, k.y + 0.2, k.z + 1.2, 60, 1.6, 0.1, 1.6, 0.05);');
const SALLA = F('sarsinti(c, ad)', ...KAP('SARSINTI.forEach(function (sapma, i)', ...KAP('c.scheduleScript(i + 1, function (c2)', OYUNCU, '', 'if (!o) return;', '', 'var y = o.getRotations();', '', 'o.setRotations(y.x + sapma, y.y, y.z);'))), SARS = (l, fn = SALLA) => ALT([`var SARSINTI = [${l}];`], fn);
// Poz araçları: POZ tablosu adıma, geri kalanı bütün adımlara aynı
const PV = ALT(['var YER = {', '    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],', '    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]', '};'],
  F('f3(l)', 'return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";'), F('pozNbt(acilar)', 'var parca = [];', '', ...BL('for (var uzuv in YER)', 'parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(acilar[uzuv] || [0, 0, 0]) + (acilar[uzuv] ? ",F:1b" : "") + "}");'), '', 'return "{Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";'),
  F('pozVer(v, acilar, sure)', 'var veri = mappet.toNBT(v.getMorph());', '', 'veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));', 'veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:" + sure + ",Interp:3}"));', 'v.setMorph(mappet.createMorph(veri));'));
const POZLAR = ALT(['var POZ = {', '    hazir: { right_arm: [-165, 0, -8], left_arm: [-165, 0, 8], anchor: [-8, 0, 0], right_leg: [8, 0, 0], left_leg: [8, 0, 0] },', '    inik: { right_arm: [-40, 0, -8], left_arm: [-40, 0, 8], anchor: [24, 0, 0], head: [10, 0, 0], right_leg: [-50, 0, 0], left_leg: [6, 0, 0] },', '    duz: {}', '};'], PV);
// 2: çizelge
const K2 = (oyn) => ALT(TAB(UC), ISL({hazirlan: [BAR('§eHazırlık')], vur: [BAR('§cVuruş')], toparlan: [BAR('§7Toparlanma')]}), oyn, ANA), B2 = K2(F('oynat(c, p)', ...KAP(HERSATIR, 'ISLER[satir.is](c, p);'))), C2 = K2(OYNAT);
// 3: ağırlık
const K3 = (h, v, t, tab = UC) => ALT(TAB(tab), ISL({hazirlan: h, vur: v, toparlan: t}), ANA, HZ, OYNAT, POZLAR), H3 = [POZ('hazir', 10)], V3 = [POZ('inik', 3)], T3 = [POZ('duz', 12)], B3 = K3([], [], []), C3 = K3(H3, V3, T3);
// 4: etki kılıç değince
const K4 = (tab, isler) => ALT(TAB(tab), ISL(isler), ANA, HZ, ETKI, OYNAT, POZLAR), B4 = K4(UC, {hazirlan: [...H3, etki], vur: V3, toparlan: T3}), D4I = {hazirlan: H3, vur: V3, degdi: [etki], toparlan: T3}, C4 = K4(DORT, D4I);
// 6: sarsıntı
const K6 = (l, fn) => ALT(SARS(l, fn), F('main(c)', 'sarsinti(c, c.getSubject().getName());')), B6 = K6('4, 4, 4, 4, 4'), C6 = K6('3, -5, 4, -3, 1');
// 7: yer sarsma
const ANA7 = F('main(c)', 'var p = c.getSubject();', 'var st = p.getStates();', '', 'if (st.has("yetenek")) return;', '', 'st.setNumber("yetenek", 1);', 'oynat(c, p);');
const I7 = {hazirlan: [YAVAS, ...H3], vur: V3, degdi: [etki, SARS_], toparlan: [...T3, HIZLAN, SIL]}, K7 = (isler = {}, ana = ANA7) => ALT(TAB(DORT), ISL({...I7, ...isler}), ana, HZ, ETKI, SARS('3, -5, 4, -3, 1'), OYNAT, POZLAR), B7 = K7({hazirlan: [], vur: [], degdi: [], toparlan: []}), C7 = K7();
// 8: iptal jetonu
const BIRAK = F('birak(p)', ...I7.toparlan), SOR = 'if (!o || o.getStates().getNumber("jeton") !== jeton) return;', IKI = 'p.getStates().setNumber("yetenek", 2);', ST = ['var p = c.getSubject();', 'var st = p.getStates();'], HAZIRLIKTA = 'if (st.getNumber("yetenek") !== 1) return;', ARTIR = 'st.add("jeton", 1);', BIR = 'birak(p);';
const ANA8 = F('main(c)', ...ST, '', 'if (st.has("yetenek")) return;', '', 'st.setNumber("yetenek", 1);', ARTIR, 'oynat(c, p, st.getNumber("jeton"));');
const K8 = (oyn = [OYUNCU, '', SOR, '', IS_], vur = [IKI, ...V3], vuruldu = ['', HAZIRLIKTA, '', ARTIR, BIR], ana = ANA8, tab = DORT) => ALT(TAB(tab), ISL({...I7, vur, toparlan: [BIR]}), BIRAK, OYN(oyn, 'satir.t', 'c, p, jeton'), F('vuruldu(c)', ...ST, ...vuruldu), ana, HZ, ETKI, SARS('3, -5, 4, -3, 1'), POZLAR), B8 = K8([OYUNCU, '', EGER], V3, []), C8 = K8();
export const KONTROL = {2: [B2, C2], 3: [B3, C3], 4: [B4, C4], 6: [B6, C6], 7: [B7, C7], 8: [B8, C8]};
// ---- Gösterilerin örnekleri ----
const HZ2 = ['// ---- Hazır parçalar ----'], TABLO = (ad, ...l) => TAB(l.map((x) => (Array.isArray(x) ? SAT(...x) : x)), ad);
// Havai fişek programı
const FIS = 'FISEK[satir.is]', PROG = (...ic) => ALT(TABLO('PROGRAM', [0, 'kirmizi'], [30, 'yesil'], [60, 'altin']), F('basla(c, p)', ...ic), F('main(c)', 'basla(c, c.getServer().getPlayer("Ece"));'), HZ2,
  ISL({kirmizi: ['patlat(c, p, "lava", 2.5);'], yesil: ['patlat(c, p, "happyVillager", 0);'], altin: ['patlat(c, p, "totem", -2.5);']}, 'FISEK'),
  F('patlat(c, p, renk, x)', 'var k = p.getPosition();', '', 'c.getWorld().spawnParticles(mappet.getParticleType(renk), true, k.x + x, k.y + 3.2, k.z + 2, 90, 0.7, 0.7, 0.7, 0.15);', 'c.getWorld().playSound("minecraft:entity.firework.blast", k.x, k.y, k.z, 1, 1);')), D2 = PROG(...KAP('PROGRAM.forEach(function (satir)', FIS + '(c, p);'));
// El sallama: aynı poz, başka süre
const POZT = (o) => ['var POZ = {', ...Object.entries(o).map(([k, v], i, L) => `    ${k}: ${v}${i < L.length - 1 ? ',' : ''}`), '};'], D3 = ALT(F('main(c)', 'pozVer(c.getSubject(), POZ.selam, 30);'), HZ, POZT({selam: '{ right_arm: [-170, 0, 14], head: [-8, 0, 0] }'}), PV);
// Alkış
const D4 = ALT(TABLO('CIZELGE', [0, 'ac'], [20, 'kapat'], [50, 'indir']), ISL({ac: [POZ('acik', 15)], kapat: [POZ('kapali', 12), 'sak(c, p);'], indir: [POZ('duz', 10)]}), ANA, HZ,
  F('sak(c, p)', 'var k = p.getPosition();', '', 'c.getWorld().playSound("minecraft:block.wood_button.click_on", k.x, k.y, k.z, 1, 1);', 'c.getWorld().spawnParticles(mappet.getParticleType("crit"), true, k.x, k.y + 1.4, k.z + 0.8, 30, 0.15, 0.15, 0.15, 0.3);', 'p.sendActionBar("§e§lŞAK!");'), OYNAT, POZT({acik: '{ right_arm: [-90, 60, 0], left_arm: [-90, -60, 0] }', kapali: '{ right_arm: [-90, -22, 0], left_arm: [-90, 22, 0] }', duz: '{}'}), PV);
/** Alkışın düzelmişi: ses kendi satırında */
const D4B = (() => { const l = [...D4]; l.splice(3, 0, '    ' + SAT(32, 'bulus') + ','); l.splice(17, 0, '    bulus: function (c, p)', '    {', '        sak(c, p);', '    },'); l.splice(15, 1); return l; })();
// Başını iki yana sallama
const D6 = ALT(['var HAYIR = [20, 20, 20, 20];'], F('salla(c, ad)', ...KAP('HAYIR.forEach(function (sapma, i)', ...KAP('c.scheduleScript(i * 5, function (c2)', OYUNCU, '', 'if (!o) return;', '', 'var y = o.getRotations();', '', 'o.setRotations(y.x, y.y + sapma, y.z);'))), F('main(c)', 'salla(c, c.getSubject().getName());'));
// İksir: kilit ve yavaşlatma
const D7 = ALT(TABLO('CIZELGE', [0, 'ic'], [24, 'bitir']), ISL({ic: [`p.setModifier(${EK}, -0.06);`, POZ('agiz', 8)], bitir: [POZ('duz', 8), 'c.send("§dMis gibi!");']}), F('main(c)', ...ST, '', 'if (st.has("icim")) return;', '', 'st.setNumber("icim", 1);', 'oynat(c, p);'), HZ, OYNAT, POZT({agiz: '{ right_arm: [-115, -30, 0], head: [-20, 0, 0] }', duz: '{}'}), PV);
// Roket: iptal edilen geri sayım
const SAYI = (t, y) => `{ t: ${t}, yazi: "${y}" }`, D8 = (par, sor, bas, ip) => ALT(TABLO('SAYIM', SAYI(0, '3'), SAYI(20, '2'), SAYI(40, '1'), SAYI(60, '§6Fırla!')), F(`say(c, p${par})`, 'var ad = p.getName();', '', ...KAP('SAYIM.forEach(function (satir)', ...KAP(ZAMANLA(), OYUNCU, '', ...sor))), F('main(c)', ...bas), F('iptal(c)', ...ip));
const D8A = D8('', ['if (o) o.send(satir.yazi);'], ['say(c, c.getSubject());'], ['c.send("§cİptal!");']), D8B = D8(', jeton', ['if (!o) return;', '', 'var simdiki = o.getStates().getNumber("jeton");', '', 'if (simdiki !== jeton) return;', '', 'o.send(satir.yazi);'], [...ST, '', ARTIR, 'say(c, p, st.getNumber("jeton"));'], ['c.getSubject().getStates().add("jeton", 1);', 'c.send("§cİptal!");']);
// ---- Dünyalar: adımların ortam satırlarıyla aynı ----
const FRED = '{Name:"blockbuster.fred",Skin:"b.a:fred/skins/muhafiz.png"}', M = (o = {}) => ({dunya: 'meydan', elde: 'iron_sword', ...o}), YAN_ = {gorus: 1, yandan: true, taze: true, morph: FRED}, ZOMBI = {hasarSayisi: true, varliklar: [['zombie', 0.5, 3.4, {yaw: 180}], ['zombie', 2.4, 2.6, {yaw: 140}], ['zombie', -1.5, 2.8, {yaw: 220}]]};
const O2 = M(), O3 = M(YAN_), O4 = M({...YAN_, ...ZOMBI}), O6 = M({taze: true}), O7 = O4, O8 = {...O4, kontrol: ['hasarAl']};
const OF = M({taze: true, zaman: 12350, oyuncular: [{ad: 'Ece', x: 0.5, z: 5, yaw: 180}], kontrol: [['cik', 'Ece', 'Ece oyundan çıksın']]}), OI = M({...YAN_, taze: false, elde: {id: 'potion', ad: '§dÇilekli iksir'}, defterGoster: true, kontrol: [['fonk', 'main', 'İksiri iç']]}), OR = M({defterGoster: true, kontrol: [['fonk', 'main', 'Roketi ateşle'], ['fonk', 'iptal', 'İptal']]});
/** Aynı yetenek, ağır çekim: hazırlıkta zombi vursun diye */
const AGIR = K8(undefined, undefined, undefined, undefined, [SAT(0, 'hazirlan'), SAT(70, 'vur'), SAT(73, 'degdi'), SAT(100, 'toparlan')]).map((x) => x.replace('POZ.hazir, 10', 'POZ.hazir, 30'));
// ---- Tahta: yandan bakış, soldan sağa z artar ----
const KUP = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), /** Kısa başlık kesilmez boşlukla genişler: telefon kamerası başlığa göre daralır, üstündeki parçalar kesilmesin */
  GENIS = (s) => { const b = '\u00a0'.repeat(Math.max(0, Math.round((1180 - s.length * 56) / 72))); return b + s + b; }, ALTA = (l, y = 790, punto = 146) => l.map(([yazi, r, an, son]) => B(0, 1920, y, GENIS(yazi), punto, r, an, son)), KUTU = (x, y, boy, ad, r, an, deger, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...o});
const KAGIT = (x, y, w, baslik, isler, an, okuma, son) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(okuma ? {okuma} : {}), ...(son ? {gizle: son} : {})}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o});
const ZA = (an, k) => { if (typeof an === 'number') return an + k; const [z, e = 0] = an.split('+'), t = +e + k; return t ? `${z}+${t}` : z; }, YV = (n) => Math.round(n * 100) / 100, TOP = (an, x, y, z, n = 14, d = 0.1, ad = 'flame') => [an, ad, YV(x), YV(y), YV(z), n, d, 0], BUM = (an, z, y = 65.2) => [TOP(an, 0.5, y, z, 24, 0.35, 'lava'), TOP(an, 0.5, y, z, 18, 0.5, 'cloud')];
const BOS = [...KUP('air', -14, 64, -4, 14, 76, 24), ...KUP('grass', -5, 63, -4, 8, 63, 16)];
/** Bloklardan balyoz: adamın elinden a derecelik açıyla uzanan sap, ucunda demir */
const SAP = (a) => { const t = a * Math.PI / 180, C = Math.cos(t), S = Math.sin(t), m = new Map(), koy = (ad, r, s) => { const z = Math.floor(1.7 + r * C - s * S), y = Math.floor(66.4 + r * S + s * C); if (z !== 1 || y > 66) m.set(`${y},${z}`, [ad, 0, y, z]); }; for (let r = 0.4; r < 4; r += 0.35) koy('planks', r, 0); for (const r of [4.2, 4.9]) for (const s of [-1, -0.4, 0.4, 1]) koy('iron_block', r, s); return m; };
const BALYOZ = (kare) => { let o = new Map(); return kare.map(([an, a]) => { const y = SAP(a), l = [...[...o].filter(([k]) => !y.has(k)).map(([, [, x, b, z]]) => ['air', x, b, z]), ...y.values()]; o = y; return [an, l]; }); };
const KALK = (an, ara = 9, l = [36, 57, 77, 96]) => l.map((a, i) => [ZA(an, i * ara), a]), INDIR = (an) => [[an, 52], [ZA(an, 3), 0]], DOGRUL = (an, ara = 11) => [14, 28, 42].map((a, i) => [ZA(an, i * ara), a]);
const USTA = {tur: 'player', x: 0.5, y: 65, z: 1.2, yon: 0}, KAZIK = [...BOS, ['planks', 0, 64, 1], ['log', 0, 64, 6], ['log', 0, 65, 6]], YAN = [[0, -8.6, 4.6, -90, 1, 3.6]], ON = [[0, 0.5, 0.2, 0, 3, 1.9]];
const ATOLYE = (kare, o = {}, ad = 'Bahçe') => OYUN(335, 40, 800, 680, ad, {bak: YAN, ek: [[0, KAZIK], ...BALYOZ([[0, 14], ...kare])], ...o, canlilar: [USTA, ...(o.canlilar ?? [])]});
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], OY_ = (z) => [z, 'fare', 'oyun'], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], BAS = (z, yol) => [z, 'panelbas', yol], CAL = (z) => [z, 'tikla', 'calistir'], IK = '        ', IK3 = '            ';
/** Çalıştırır, cümle beklemez: uzun süren gösteriler için */
const OYNA = (z) => [[z, 'fare', 'calistir'], [ZA(z, 16), 'sohbet']];

// ---- Denenecek yanlışlar ----
const IPU = [['ipucu']];
const OY2 = (is) => [OYUNCU, '', is], PZ = (a, n, v = 'p') => `pozVer(${v}, ${a}, ${n});`, D4X = (tab, o) => K4(tab, {...D4I, ...o}), YOK4 = {hazirlan: H3, vur: V3, toparlan: T3};
const GERI = (l) => ALT([`var SARSINTI = [${l}];`], F('main(c)', 'var p = c.getSubject();', 'var y = p.getRotations();', '', ...KAP('SARSINTI.forEach(function (sapma, i)', ...KAP('c.scheduleScript(i + 1, function (c2)', 'p.setRotations(y.x + sapma, y.y, y.z);'))));
const DENE = {
  1: [['s1-ipucu', IPU], ...[2, 3, 1, 1, 2, 2].map((k, i) => ['s1-' + ['kalkar', 'yavas', 'hasar', 'ses', 'dogrul', 'hiz'][i], [['tasi', i + 1, k]]]), ['s1-dogru', [1, 1, 2, 2, 3, 3].map((k, i) => ['tasi', i + 1, k])]],
  2: [
    ['s2-bos', B2], ['s2-hemen', K2(F('oynat(c, p)', ...KAP(HERSATIR, 'c.scheduleScript(satir.t, ISLER[satir.is](c, p));')))], ['s2-saniye', K2(OYN(undefined, 'satir.t * 20'))], ['s2-sabit', K2(OYN(undefined, '12'))], ['s2-tablo', K2(OYN(undefined, 'CIZELGE.t'))], ['s2-tirnakli', K2(OYN([OYUNCU.replace('(ad)', '("ad")'), '', EGER]))], ['s2-nesne', K2(OYN([OYUNCU.replace('(ad)', '(p)'), '', EGER]))],
    ['s2-nokta', K2(OYN(OY2('if (o) satir.is(c2, o);')))], ['s2-dongu', K2(F('oynat(c, p)', 'var ad = p.getName();', '', ...BL('for (var i = 0; i < CIZELGE.length; i++)', ...KAP('c.scheduleScript(CIZELGE[i].t, function (c2)', OYUNCU, '', 'if (o) ISLER[CIZELGE[i].is](c2, o);'))))], ['s2-ifsiz', K2(OYN(OY2(IS_)))], ['s2-cik', K2(OYN(['ISLER[satir.is](c2, p);']))], ['s2-ipucu', IPU], ['s2-ipucu2', IPU],
    ['s2-dogru', K2(OYN([OYUNCU, '', 'if (!o) return;', '', IS_]))],
  ],
  3: [
    ['s3-bos', B3], ['s3-tirnak', K3([PZ('"hazir"', 10)], [PZ('"inik"', 3)], [PZ('"duz"', 12)])], ['s3-poz', K3([PZ('hazir', 10)], V3, T3)], ['s3-kime', K3([PZ('POZ.hazir', 10, 'c')], V3, T3)], ['s3-suresiz', K3(['pozVer(p, POZ.hazir);'], ['pozVer(p, POZ.inik);'], ['pozVer(p, POZ.duz);'])], ['s3-ters', K3(V3, H3, T3)], ['s3-hazyok', K3([], V3, T3)], ['s3-uzun', K3([POZ('hazir', 20)], [POZ('inik', 20)], [POZ('duz', 20)])],
    ['s3-vuryok', K3(H3, [], [])], ['s3-vuryavas', K3(H3, [POZ('inik', 12)], T3)], ['s3-sifir', K3(H3, [POZ('inik', 0)], T3)], ['s3-topyok', K3(H3, V3, [])], ['s3-topuzun', K3(H3, V3, [POZ('duz', 25)])], ['s3-ipucu', IPU], ['s3-ipucu2', IPU],
    ['s3-dogru', K3([POZ('hazir', 8)], V3, [POZ('duz', 14)])],
  ],
  4: [
    ['s4-bos', B4], ['s4-virgul', C4.map((x) => (x === '    { t: 15, is: "degdi" },' ? x.slice(0, -1) : x))], ['s4-virgul2', C4.map((x, i) => (x === '    },' && /etki/.test(C4[i - 1]) ? '    }' : x))], ['s4-tirnak', D4X([SAT(0, 'hazirlan'), SAT(12, 'vur'), '{ t: 15, is: degdi }', SAT(30, 'toparlan')], {})], ['s4-isyok', K4(DORT, YOK4)], ['s4-ad', K4([...DORT.slice(0, 2), SAT(15, 'değdi'), DORT[3]], D4I)], ['s4-iki', D4X(DORT, {hazirlan: [...H3, etki]})], ['s4-vurda', K4(UC, {...YOK4, vur: [...V3, etki]})], ['s4-oniki', D4X([...DORT.slice(0, 2), SAT(12, 'degdi'), DORT[3]], {})],
    ['s4-parantez', D4X(DORT, {degdi: ['etki();']})], ['s4-satiryok', K4(UC, D4I)], ['s4-etkiyok', K4(UC, YOK4)], ['s4-isbos', D4X(DORT, {degdi: ['']})], ['s4-gec', D4X([...DORT.slice(0, 2), SAT(20, 'degdi'), DORT[3]], {})], ['s4-ipucu', IPU], ['s4-ipucu2', IPU],
    ['s4-dogru', D4X([...DORT.slice(0, 2), DORT[3], DORT[2]], {})],
  ],
  5: [['s5-hesap', 1], ['s5-kisa', 2], ['s5-ipucu', IPU], ['s5-dogru', 0]],
  6: [
    ['s6-bos', B6], ['s6-virgul', K6('3 -5, 4 -3, 1')], ['s6-tekyan', K6('4, -4, 4, -4')], ['s6-artieksi', K6('3, 4, 2, 5')], ['s6-buyuk', K6('10, -20, 15, -5')], ['s6-az', K6('0.4, -0.6, 0.4, -0.2')], ['s6-toplam', K6('3, -5, 4, -3, 2')], ['s6-geri', GERI('3, -2, 2, -1, 0')], ['s6-kac', K6('3, -5, 2')], ['s6-ipucu', IPU], ['s6-ipucu2', IPU],
    ['s6-dogru', K6('2, -4, 4, -4, 3, -1')],
  ],
  7: [
    ['s7-bos', B7], ['s7-ad', K7({hazirlan: [YAVAS.replace('generic.', ''), ...H3]})], ['s7-deger', K7({hazirlan: [YAVAS.replace('-0.07', '0.03'), ...H3]})], ['s7-yavasyok', K7({hazirlan: H3})], ['s7-st', K7({toparlan: [...T3, HIZLAN, 'st.reset("yetenek");']})], ['s7-erken', K7({degdi: [etki, SARS_, HIZLAN], toparlan: [...T3, SIL]})], ['s7-hizkaldi', K7({toparlan: [...T3, SIL]})], ['s7-erkenetki', K7({vur: [...V3, etki, SARS_], degdi: []})],
    ['s7-etkiyok', K7({degdi: [SARS_]})], ['s7-sarskim', K7({degdi: [etki, 'sarsinti(c, p);']})], ['s7-sarsyok', K7({degdi: [etki]})], ['s7-pozyok', K7({hazirlan: [YAVAS]})], ['s7-inmedi', K7({vur: []})], ['s7-duzyok', K7({toparlan: [HIZLAN, SIL]})], ['s7-sifir', K7({toparlan: [...T3, HIZLAN, 'p.getStates().setNumber("yetenek", 0);']})], ['s7-kilit', K7({toparlan: [...T3, HIZLAN]})], ['s7-kilitsiz', K7({}, ANA)], ['s7-ipucu', IPU], ['s7-ipucu2', IPU],
    ['s7-dogru', K7({toparlan: [SIL, HIZLAN, ...T3]})],
  ],
  8: [
    ['s8-bos', B8], ['s8-kim', K8(undefined, undefined, ['', HAZIRLIKTA, '', ARTIR, 'birak(c);'])], ['s8-sormuyor', K8([OYUNCU, '', EGER])], ['s8-disarda', ALT(C8.slice(0, C8.indexOf('function oynat(c, p, jeton)') - 1), F('oynat(c, p, jeton)', 'var ad = p.getName();', '', ...KAP(HERSATIR, 'if (p.getStates().getNumber("jeton") !== jeton) return;', '', ...KAP(ZAMANLA(), ...OY2(EGER)))), C8.slice(C8.indexOf('function vuruldu(c)')))], ['s8-ters', K8(OY2('if (o && o.getStates().getNumber("jeton") !== jeton) ' + IS_))], ['s8-has', K8([OYUNCU, '', 'if (!o || !o.getStates().has("yetenek")) return;', '', IS_])],
    ['s8-iptalyok', K8(undefined, undefined, [])], ['s8-artmadi', K8(undefined, undefined, ['', HAZIRLIKTA, '', BIR])], ['s8-birakyok', K8(undefined, undefined, ['', HAZIRLIKTA, '', ARTIR])], ['s8-bolum', K8(undefined, undefined, ['', ARTIR, BIR])], ['s8-iki', K8(undefined, V3)], ['s8-esit', K8(undefined, undefined, ['', HAZIRLIKTA.replace('!==', '==='), '', ARTIR, BIR])], ['s8-ipucu', IPU], ['s8-ipucu2', IPU],
    ['s8-dogru', K8([OYUNCU, '', ...BL('if (o && o.getStates().getNumber("jeton") === jeton)', IS_)], undefined, ['', ...BL('if (st.getNumber("yetenek") === 1)', ARTIR, BIR)])],
  ],
};

export default ders(oku({
  slug: 'yetenek-animasyonu', no: 94, seviye: 'zor', baslik: 'Yeteneğe animasyon ver',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 7, kod: C7, ortam: O7, duzen: 'oyun', on: 0.9, art: 0.9, c: [
      'Karşımda üç zombi var, elimde de bugün yazacağın yetenek. Kılıcımı iki elimle kaldırıyorum.',
      ['Bum! Ses, toz ve sarsıntı, tam kılıç yere değince geldi.', null, 0.2],
      ['Bir daha bak. Ağır kalkıyor, bir anda iniyor, yavaşça doğruluyor.', null, 0.3],
    ], i: [OY_('@0:zombi'), CAL('@0:kaldırıyorum'), ['@1', 'kutla', 'oyun'], CAL('@2:bak')]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 8, kod: AGIR, ortam: {...O8, sira: 2}, duzen: 'oyun', on: 0.5, art: 1, c: [
      'Üstelik bozulabiliyor. Ağır çekimde göstereyim. Kılıcım havada, bir zombi bana vuruyor.',
      ['Yetenek söndü! Kolum da hızım da hemen geri geldi. Hepsini sen yazacaksın.', null, 0.3],
    ], i: [...OYNA('@0:ağır'), BAS('@0:vuruyor', 'hasarAl'), OY_('@1:kolum')]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste yeteneklerini tuşlara bağladın. Çalışıyorlar, ama her şey bir anda olup bitiyor.',
      'Bugün yeteneği üç bölüme ayıracak, işleri çizelgeye dizecek, kılıca ağırlık verecek, sonunda da yeri sarsacaksın.',
    ], perde: {gorsel: GIRIS(94, 'Zor', 'Yeteneğe animasyon ver', [['Üç bölüm', '@1:üç'], ['İş çizelgesi', '@1:işleri'], ['Ağır kalkan kılıç', '@1:kılıca'], ['Sarsılan yer', '@1:yeri']])}},
    // ---- 1: üç bölüm ----
    {ad: 'balyoz', kisim: 'anlat', bolum: 'Kaldır, indir, doğrul', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Balyozla kazık çakan birini izle. Balyozu ağır ağır kaldırır. Bir anda indirir, sonra yavaşça doğrulur.',
      'Kaldırmadan vursa, kimse o vuruşa inanmaz. Üstelik balyozun kalktığını gören, kaçacak vakit bulur.',
      'Yetenekler de böyle üç bölümdür. Hazırlık, vuruş, toparlanma. Toparlanırken savunmasız kalırsın, bu da yeteneğin bedelidir.',
    ], perde: {gorsel: [
      ATOLYE([...KALK('@0:ağır', 11), ...INDIR('@0:indirir'), ...DOGRUL('@0:yavaşça'), ['@1', 14], ['@1:vursa', 0], ['@1:kimse', 14], ...KALK('@1:üstelik', 11), ...INDIR('@1:bulur+8'), ['@2', 14], ...KALK('@2:hazırlık', 6), ...INDIR('@2:vuruş+4'), ...DOGRUL('@2:toparlanma', 12)],
        {canlilar: [{tur: 'chicken', x: 0.5, z: 8.6, yon: 180, yol: [[0, 0.5, 8.6], ['@1:gören', 0.5, 8.6], ['@1:bulur+10', 0.5, 14]], unlem: '@1:kalktığını', bit: '@2'}, {tur: 'zombie', x: 0.5, z: 8.4, yon: 180, bas: '@2'}], parcacik: [...BUM('@0:indirir+4', 6.4, 66), ...BUM('@1:bulur+12', 6.4, 65.5), ...BUM('@2:vuruş+8', 6.4, 65.5)]}),
      KAGIT(1165, 90, 420, 'Balyoz', [['Kaldır', '@0:ağır'], ['İndir', '@0:indirir'], ['Doğrul', '@0:yavaşça']], 8, [[1, '@0:ağır'], [2, '@0:indirir'], [3, '@0:yavaşça'], [1, '@1:üstelik']], '@2-3'), KAGIT(1165, 90, 420, 'Yetenek', [['Hazırlık', '@2:hazırlık'], ['Vuruş', '@2:vuruş'], ['Toparlanma', '@2:toparlanma']], '@2', [[1, '@2:hazırlık'], [2, '@2:vuruş'], [3, '@2:toparlanma']]),
      ...ALTA([['Yere kazık çakıyor', 'mavi', 8, '@0:ağır'], ['Ağır ağır kalkar', 'sari', '@0:ağır', '@0:indirir'], ['Bir anda iner', 'pembe', '@0:indirir', '@0:yavaşça'], ['Yavaşça doğrulur', 'mavi', '@0:yavaşça', '@1'], ['Tık. İnandın mı?', 'pembe', '@1', '@1:üstelik'], ['Gören kaçar', 'yesil', '@1:üstelik', '@2'], ['Üç bölüm', 'turuncu', '@2', '@2:toparlanırken'], ['Bedeli: savunmasızsın', 'pembe', '@2:toparlanırken']]),
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'soru', c: ['Sıra sende. Altı iş var, her birini ait olduğu bölüme taşı. Takılırsan kendine sor, kılıç o anda nerede?'], i: [['@0:altı', 'fare', 'parca-0'], ['@0:altı', 'isaret', 'parca-0'], ['@0:bölüme', 'fare', 'kutu-0']]},
    // ---- 2: çizelge ----
    {ad: 'program', bolum: 'İş çizelgesi', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Havai fişek gösterisinin bir programı olur. Ne zaman, hangi fişek? Fişekler rafta durur, programda yalnız adları yazar.',
      'Görevli programı okur, her fitili kendi saatinde yakar. Süreyi değiştirmek istersen tek bir sayıya dokunursun.',
    ], perde: {gorsel: [
      OYUN(275, 30, 860, 590, 'Gösteri alanı', {saat: 12050, bak: [[0, 0.5, 0, 0, -12, 1.7]], canlilar: [{tur: 'villager', x: 3.2, z: 5, yon: 200, ad: 'Görevli', salla: ['@1:okur', '@1:fitili', '@1:saatinde']}], ek: [[0, [...BOS, ['wool', 1, 64, 7, 14], ['wool', 0, 64, 7, 5], ['wool', -1, 64, 7, 4]]]],
        parcacik: [...[['@1:okur', 'lava', 2.8], ['@1:fitili', 'happyVillager', 0.5], ['@1:saatinde', 'totem', -1.8]].flatMap(([z, ad, x], i) => [0, 6, 12].map((k) => TOP(ZA(z, 2 + k), x, 69.6 - (i === 1 ? 0 : 0.5), 8, 80, 0.7 + k * 0.06, ad)))]}),
      KAGIT(1180, 60, 465, 'Program', [['0: kırmızı', '@0:programı'], ['30: yeşil', '@0:zaman'], ['60: altın', '@0:fişek#2']], 8, [[1, '@1:okur'], [2, '@1:fitili'], [3, '@1:saatinde']]),
      {t: 'parcali', x: 300, y: 680, w: 1320, punto: 78, gir: '@0:ne', goster: '@0:ne', parcalar: [['{ '], ['t: 30', 'ne zaman', '@0:zaman', 'sari'], [', '], ['is: "yesil"', 'hangi iş', '@0:hangi', 'yesil'], [' }']]},
    ]}},
    {ad: 'havai', gosteri: true, adim: 2, kod: D2, ortam: OF, duzen: 'esit', on: 0.5, art: 1, c: [
      'Bu gösteri Ece için. Program tamam, ama başlatıyorum ve üçü birden patlıyor.',
      ['Her satırı zamanlayıcıya veriyorum. Kendi sayısı kadar beklesin.', null, 0.2],
      ['Kırmızı. Yeşil. Altın. Sırayla!', null, 0.7],
      ['Peki Ece yarıda çıkarsa? Fişekler boş alanda patlamaya devam ediyor.', null, 0.3],
      ['Ece’yi değil, adını saklıyorum. Zamanı gelince adıyla arıyorum. Oyunda değilse, iş de yok.', null, 0.2],
      ['Bir daha. Ece çıkıyor, gösteri de duruyor.', null, 0.2],
    ], i: [CAL('@0:başlatıyorum'), OY_('@0:üçü'), ['@1:zamanlayıcıya', 'degistir', 11, 'FISEK[satir.is](c, p);', ZAMANLA() + '\n' + IK + '{\n' + IK3 + 'FISEK[satir.is](c2, p);\n' + IK + '});'], ['@1:sayısı', 'fare', '11:satir.t'], ...OYNA('@2'), OY_('@2:yeşil'), ...OYNA('@3'), BAS('@3:çıkarsa+10', 'cik/Ece'), OY_('@3:boş'),
      ['@4:adını', 'ekle', 8, '    var ad = p.getName();\n'], ['@4:adıyla', 'ekle', 14, IK3 + OYUNCU + '\n'], ['@4:oyunda', 'degistir', 17, 'FISEK[satir.is](c2, p)', 'if (o) FISEK[satir.is](c2, o)'], ...OYNA('@5'), BAS('@5:çıkıyor', 'cik/Ece'), OY_('@5:gösteri')]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Yeteneğin üç işi de şu an aynı anda çalışıyor. Her satır kendi tickini beklesin.',
      'Tablodaki sayılar zaten tick, çevirmen gerekmez. Zamanı gelince oyuncuyu adıyla bul, çıkmışsa hiçbir şey yapma.',
    ], i: [['@0:her', 'fare', '26:ISLER'], ['@0:her', 'isaret', '26:ISLER[satir.is](c, p);'], ['@1:sayılar', 'fare', '3:12'], GOR('@1:adıyla')]},
    // ---- 3: ağırlık ----
    {ad: 'selam', bolum: 'Ağırlık ver', gosteri: true, adim: 3, kod: D3, ortam: {...O3, elde: null}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Şimdi beden konuşsun. Bir poz, kolun nereye döneceğini söyler. Üçüncü sayı da yolun kaç tick süreceğini.',
      ['Selam veriyorum, otuz tick. Kolum sanki kurşundan!', null, 0.2],
      ['Otuzu beş yapıyorum. Aynı selam, ama tüy gibi.', null, 0.2],
      ['Sıfır yazsam? Yol hiç görünmez, kol ışınlanır.', null, 0.2],
    ], i: [['@0:poz', 'fare', '3:POZ.selam'], ['@0:üçüncü', 'fare', '3:30'], ['@0:üçüncü', 'isaret', '3:30', '@0!'], CAL('@1:selam'), OY_('@1:kolum'), ['@2:otuzu', 'degistir', 3, '30', '5'], CAL('@2:aynı'), OY_('@2:tüy'), ['@3:sıfır', 'degistir', 3, '5', '0'], CAL('@3:yol'), OY_('@3:ışınlanır')]},
    {ad: 'kesik', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Bir tuzak var. Vuruş on ikinci tickte gelir. Kaldırma yirmi tick sürerse, balyoz yarı yoldan geri döner.',
      'On tick sürerse tepeye varır, bir an bekler. İşte o bekleyiş, vuruştan önceki nefestir.',
    ], perde: {gorsel: [
      ATOLYE([...KALK('@0:kaldırma', 22, [32, 48, 60]), ['@0:yarı', 34], ['@0:yarı+3', 0], ['@1', 14], ...KALK('@1:sürerse', 8), ...INDIR('@1:nefestir+4')], {parcacik: [TOP('@0:yarı+4', 0.5, 66, 6.4, 8, 0.3, 'smoke'), ...BUM('@1:nefestir+8', 6.4, 65.5)]}),
      KUTU(1205, 140, 350, 'kaldırma', 'sari', '@0:kaldırma', [['@0:yirmi', '20'], ['@1', '10']]),
      ...ALTA([['Vuruş: 12. tick', 'mavi', 8, '@0:kaldırma'], ['20 tick: yetişmez', 'pembe', '@0:kaldırma', '@1'], ['10 tick: tepeye vardı', 'yesil', '@1', '@1:işte'], ['Vuruştan önceki nefes', 'sari', '@1:işte']]),
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Kılıcı on tickte kaldır, üç tickte indir, on iki tickte doğrult.',
      'Poz verme işi aşağıda hazır. Senden, her işin içine tek bir satır.',
    ], i: [GOR('@0:kılıcı'), ['@0:kaldır', 'isaret', '8:hazirlan: function (c, p)', '@0:üç'], ['@0:indir', 'isaret', '11:vur: function (c, p)', '@0:on#2'], ['@0:doğrult', 'isaret', '14:toparlan: function (c, p)', '@1'], ['@1:aşağıda', 'fare', '24:hazır'], ['@1:tek', 'fare', '9:{']]},
    // ---- 4: etki tam değince ----
    {ad: 'bozuk4', bolum: 'Etki kılıç değince', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'oyun', on: 0.5, art: 0.7, c: [
      'Sıra zombilerde. Ama gözün kılıçta olsun, çalıştırıyorum.',
      ['Kılıç daha kalkmadan yara aldılar! Karşımda oyuncu olsa, bana ne vurdu derdi.', null, 0.2],
    ], i: [OY_('@0:zombilerde'), CAL('@0:çalıştırıyorum'), OY_('@1'), CAL('@1:karşımda')]},
    {ad: 'dokun', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'kod', c: ['Küçük bir soru. Zombileri erkenden vuran satır hangisi? Üstüne dokun.'], i: [['@0', 'fare', '1:var']],
      dokun: {dogru: ['11:etki(c, p);'], yakin: ['2:{ t: 0', '15:pozVer'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'film', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Sesi kaymış bir film gibi. Balyoz daha havadayken, güm! İnandırıcı mı?',
      'Vuruşla aynı tickte vermek de erken. O anda balyoz inmeye yeni başlar, kazığa üç tick sonra değer.',
      'O yüzden değme anı, çizelgede kendi satırını alır.',
    ], perde: {gorsel: [
      ATOLYE([...KALK('@0', 7), ...DOGRUL('@1', 1), ...KALK('@1:aynı', 6), ['@1:inmeye', 78], ['@1:yeni', 58], ['@1:kazığa', 30], ['@1:sonra', 0], ['@2', 14], ...KALK('@2+6', 6), ...INDIR('@2:kendi')], {canlilar: [{tur: 'zombie', x: 0.5, z: 8.8, yon: 180, unlem: '@0:güm'}], parcacik: [...BUM('@0:güm', 6.4, 66.2), ...BUM('@1:sonra+2', 6.4, 65.5), ...BUM('@2:kendi+4', 6.4, 65.5)]}, 'Film'),
      KAGIT(1165, 90, 420, 'Çizelge', [['12: vur', 8], ['30: toparlan', 8]], 8, [[1, '@1:aynı']], '@2-3'), KAGIT(1165, 90, 420, 'Çizelge', [['12: vur', '@2'], ['15: değdi', '@2:değme'], ['30: toparlan', '@2']], '@2', [[1, '@2+8'], [2, '@2:kendi']]),
      ...ALTA([['Güm! Ama daha havada', 'pembe', '@0', '@1'], ['12: inmeye başlar', 'sari', '@1', '@1:kazığa'], ['15: kazığa değer', 'yesil', '@1:kazığa', '@2'], ['Değme anına bir satır', 'yesil', '@2']]),
    ]}},
    {ad: 'alkis', gosteri: true, adim: 4, kod: D4, ortam: {...O3, elde: null}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Bir alkış yapalım. Kollarım açılıyor, kapanıyor, şak!',
      ['Olmadı. Eller daha ayrıyken ses geldi. Çünkü kapanma yirmide başlıyor, on iki tick sürüyor.', null, 0.2],
      'Demek ki eller otuz ikide buluşacak. Çizelgeye o anın satırını ekliyorum.',
      ['İş kutusuna da aynı adla bir iş. Sesi oraya taşıyorum.', null, 0.2],
      ['Bir daha. Açıl, kapan, şak! Tam zamanında.', null, 0.2],
    ], i: [CAL('@0:kollarım'), OY_('@0:açılıyor'), ['@1:yirmide', 'fare', '3:20'], ['@1:on', 'fare', '14:12'], ['@2:çizelgeye', 'ekle', 3, '    ' + SAT(32, 'bulus') + ','], ['@3:iş', 'ekle', 17, '    bulus: function (c, p)\n    {\n        sak(c, p);\n    },'], ['@3:sesi', 'kod', D4B], CAL('@4:açıl'), OY_('@4:kapan'), ['@4:tam', 'kutla', 'oyun']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Etkiyi hazırlıktan çıkar. Çizelgeye on beşinci tick için yeni bir satır ekle.',
      'İş kutusuna da aynı adla yeni bir iş koy, etki orada çağrılsın. Aralardaki virgülleri unutma.',
    ], i: [['@0:etkiyi', 'fare', '11:etki'], ['@0:etkiyi', 'isaret', '11:etki(c, p);', '@0:çizelgeye'], ['@0:çizelgeye', 'fare', '3:12'], GOR('@0:yeni'), ['@1:kutusuna', 'fare', '16:}'], ['@1:virgülleri', 'fare', '16:,']]},
    // ---- 5: hazırlık neden var ----
    {ad: 'soru', bolum: 'Hazırlık neden var?', soru: 5, duzen: 'soru', c: ['Şimdi düşün. Biri sana, hazırlığı kaldıralım, tuşa basınca hemen vursun diyor. Neden kabul etmezsin?']},
    // ---- 6: sarsıntı ----
    {ad: 'tavuk', bolum: 'Ekranı sars', gosteri: true, adim: 6, kod: B6, ortam: O6, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Vuruşun gücünü en ucuza anlatan şey sarsıntıdır. Bakışı birkaç tick, azıcık oynatırsın.',
      'Bunu tavukla göstereyim. Üç ileri, beş geri, dört ileri, üç geri, bir ileri. Yine evinde! Çünkü toplam sıfır.',
      'Hep ileri itseydik? Dört, sekiz, on iki. Tavuk bahçeden çıktı gitti.',
    ], perde: {gorsel: [
      OYUN(320, 40, 870, 680, 'Bahçe', {bak: [[0, -4.2, 6.6, -90, 17, 2.5]], ek: [[0, [...BOS, ...KUP('gravel', 0, 63, -3, 0, 63, 16), ['gold_block', 0, 63, 6]]]],
        canlilar: [{tur: 'chicken', x: 0.5, z: 6.5, yon: 0, yol: [[0, 0.5, 6.5], ['@0:birkaç', 0.5, 6.5], ['@0:birkaç+5', 0.5, 7.2], ['@0:birkaç+12', 0.5, 5.9], ['@0:birkaç+18', 0.5, 6.5], ['@1:üç', 0.5, 6.5], ['@1:ileri+4', 0.5, 9.5], ['@1:beş', 0.5, 9.5], ['@1:geri+4', 0.5, 4.5], ['@1:dört', 0.5, 4.5], ['@1:ileri#2+4', 0.5, 8.5], ['@1:üç#2', 0.5, 8.5], ['@1:geri#2+4', 0.5, 5.5], ['@1:bir', 0.5, 5.5], ['@1:ileri#3+4', 0.5, 6.5], ['@2:dört', 0.5, 6.5], ['@2:dört+12', 0.5, 9.5], ['@2:sekiz', 0.5, 9.5], ['@2:sekiz+12', 0.5, 12.5], ['@2:on', 0.5, 12.5], ['@2:on+20', 0.5, 19]]}], parcacik: [TOP('@1:evinde', 0.5, 65, 6.5, 8, 0.4, 'heart')]}),
      KUTU(1240, 190, 340, 'toplam', 'sari', 8, [[8, '0'], ['@1:ileri', '3'], ['@1:geri', '-2'], ['@1:ileri#2', '2'], ['@1:geri#2', '-1'], ['@1:ileri#3', '0'], ['@2:dört', '4'], ['@2:sekiz', '8'], ['@2:on', '12']]),
      ...ALTA([['Bakış azıcık oynar', 'mavi', 8, '@1'], ['Bir ileri, bir geri', 'sari', '@1', '@1:yine'], ['Toplam 0: yine evinde', 'yesil', '@1:yine', '@2'], ['Hep ileri: gitti!', 'pembe', '@2']]),
    ]}},
    {ad: 'hayir', gosteri: true, adim: 6, kod: D6, ortam: O6, duzen: 'esit', on: 0.5, art: 1, c: [
      'Ben başımı iki yana sallayıp hayır diyeceğim. Her seferinde o anki bakışıma bir sapma ekliyorum.',
      ['Hayır demedim, arkamı döndüm!', null, 0.3],
      ['Sağa yirmi, sola kırk, sağa kırk, sola yirmi. Toplamı sıfır. Şimdi oldu, hayır, hayır!', null, 0.2],
      'Baştaki bakışı saklayıp sonunda geri yazma. Oyuncu o arada başka yere döndüyse, başını zorla geri çekersin.',
    ], i: [['@0:anki', 'fare', '13:getRotations'], ['@0:sapma', 'fare', '15:sapma'], CAL('@0:ekliyorum'), OY_('@1'), ['@2:sağa', 'degistir', 1, '20, 20, 20, 20', '20, -40, 40, -20'], CAL('@2:şimdi'), OY_('@2:hayır'), ['@3:baştaki', 'fare', '13:getRotations'], ['@3:baştaki', 'isaret', '13:var y = o.getRotations();']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Bu liste bakışı hep aşağı itiyor. En az dört sapma yaz, bir aşağı, bir yukarı. Toplamı sıfır olsun.',
      'Hiçbiri beşi geçmesin. İkincisi ilkinden büyük olsun ki, bakış öbür yana da geçsin.',
    ], i: [['@0:liste', 'fare', '1:4'], ['@0:liste', 'isaret', '1:var SARSINTI = [4, 4, 4, 4, 4];'], GOR('@0:toplamı'), ['@1:ikincisi', 'fare', '1:4, 4, 4, 4]']]},
    // ---- 7: yer sarsma ----
    {ad: 'kabin', bolum: 'Al, sonra geri ver', gosteri: true, adim: 7, kod: B7, ortam: O7, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Parçalar hazır, birleştireceğiz. İki yeni iş var. İlki kilit. Soyunma kabinine girince sürgüyü çekersin, sıradaki bekler.',
      'Ama çıkarken açmayı unutursan? Kabin boş, kimse giremiyor.',
      'İkincisi yavaşlamak. Güçlü vuruş seni ağırlaştırır, bitince hızını geri alırsın. Aldığın her şeyi geri ver.',
    ], perde: {gorsel: [
      OYUN(320, 40, 870, 680, 'Kabin', {bak: ON, ek: [[0, [...BOS, ...KUP('planks', 0, 64, 5, 0, 66, 7), ...KUP('planks', 2, 64, 5, 2, 66, 7), ...KUP('planks', 1, 64, 7, 1, 66, 7), ['planks', 1, 66, 5]]], ['@0:sürgüyü', [['wool', 1, 64, 5, 14], ['wool', 1, 65, 5, 14]]], ['@2', [['air', 1, 64, 5], ['air', 1, 65, 5]]]],
        canlilar: [{tur: 'villager', ad: 'Ece', x: 1.5, z: 3.4, yon: 0, yol: [[0, 1.5, 3.4], ['@0:soyunma', 1.5, 3.4], ['@0:girince+6', 1.5, 6.4]], bit: '@1'}, {tur: 'villager', ad: 'Ece', x: 4, z: 6.6, yon: -100, bas: '@1', bit: '@2', yol: [['@1', 3.4, 6.6], ['@1:boş', 9, 6.6]]}, {tur: 'villager', ad: 'Kaan', x: -1.4, z: 4.4, yon: 210, bit: '@2', yol: [[0, -4, 4], ['@0:kabinine', -4, 4], ['@0:sıradaki', -1.4, 4.4]], unlem: '@1:kimse'},
          {tur: 'player', ad: 'Sen', x: -2.6, z: 4.6, yon: -90, bas: '@2', yol: [['@2', -3.4, 4.6], ['@2:güçlü', -2.8, 4.6], ['@2:bitince', -1.9, 4.6], ['@2:alırsın', 3.2, 4.6]]}]}),
      KUTU(1240, 190, 340, 'sürgü', 'pembe', 8, [[8, 'açık'], ['@0:sürgüyü', 'kapalı']], {gizle: '@2-3'}), KUTU(1240, 190, 340, 'hız', 'mavi', '@2', [['@2', '0.1'], ['@2:güçlü', '0.03'], ['@2:geri', '0.1']]),
      ...ALTA([['Birinci iş: kilit', 'mavi', 8, '@0:sıradaki'], ['Sıradaki bekler', 'sari', '@0:sıradaki', '@1'], ['Boş, ama kapalı!', 'pembe', '@1', '@2'], ['İkinci iş: yavaşlamak', 'mavi', '@2', '@2:bitince'], ['Aldığını geri ver', 'yesil', '@2:bitince']]),
    ]}},
    {ad: 'iksir', gosteri: true, adim: 7, kod: D7, ortam: OI, duzen: 'esit', on: 0.5, art: 1, c: [
      'İksir içmek de öyle. İçerken yavaşlıyorum, bir de kilidi var. Defterde içim yazıyorsa, yeniden başlamıyor.',
      ['Mis gibi! Bir daha istiyorum. Basıyorum, hiçbir şey olmuyor.', null, 0.3],
      ['Bitirirken kilidi açmamışım, yürüyüşüm de hâlâ ağır. İkisini de geri veriyorum.', null, 0.2],
      ['Şimdi içiyorum. Glu, glu, glu. Bitti, kilit silindi. Bir daha!', null, 0.2],
    ], i: [BAS('@0:içerken', 'fonk/main'), ['@0:kilidi', 'fare', '24:st.has'], ['@0:defterde', 'fare', 'defter'], SOH('@1:mis'), BAS('@1:basıyorum', 'fonk/main'), OY_('@1:hiçbir'), ['@2:kilidi', 'fare', 'defter'], ['@2:hâlâ', 'duzen', 'kod'], ['@2:ikisini', 'ekle', 14, IK + HIZLAN + '\n' + IK + 'p.getStates().reset("icim");'], ['@3', 'duzen', 'esit'], BAS('@3:içiyorum', 'fonk/main'), ['@3:bitti', 'fare', 'defter'], BAS('@3:daha', 'fonk/main')]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, dört iş de boş. Hazırlık yavaşlatır ve kılıcı kaldırır. Vuruş indirir.',
      'Değdiği an etki ile sarsıntı gelir. Sarsıntı, oyuncunun kendisini değil, adını ister.',
      'Toparlanma doğrultur, hızı geri verir, kilidi açar. Sayılar ve adlar görev kutusunda.',
    ], i: [['@0:hazırlık', 'isaret', '9:hazirlan: function (c, p)', '@0:vuruş'], ['@0:vuruş', 'isaret', '12:vur: function (c, p)', '@1'], ['@1:değdiği', 'isaret', '15:degdi: function (c, p)', '@2'], ['@2:toparlanma', 'isaret', '18:toparlan: function (c, p)', '@2:sayılar'], ['@2:kilidi', 'fare', '30:yetenek'], GOR('@2:sayılar')]},
    // ---- 8: iptal jetonu ----
    {ad: 'pideci', bolum: 'Zor hali: eski sipariş', gosteri: true, adim: 8, kod: B8, ortam: O8, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Rakip seni hazırlıkta vurursa, yetenek bozulsun. Ama satırlar çoktan sıraya girdi, oradan silinmez.',
      'Pidecide de öyle. Yedi numaralı siparişini iptal ettin, yenisini verdin. Artık numaran sekiz. Mutfakta ise eski fiş hâlâ sırada.',
      'Pişen her pidenin fişine bakılır. Yedi, sekize eşit mi? Değil, çöpe. İşte o numaraya jeton diyoruz.',
    ], perde: {gorsel: [
      OYUN(335, 40, 800, 680, 'Pideci', {bak: ON, ek: [[0, [...BOS, ...KUP('planks', -2, 64, 4, 3, 64, 4), ...KUP('stonebrick', -3, 64, 8, 4, 67, 8), ...KUP('planks', -2, 64, 7, 3, 64, 7), ['furnace', 2, 65, 7], ['furnace', -1, 65, 7], ['furnace', 3, 65, 7], ['furnace', -2, 65, 7]]]], canlilar: [{tur: 'villager', ad: 'Pideci', x: 0.5, z: 5.6, yon: 180, el: 'bread', salla: ['@1:yenisini', '@2:bakılır', '@2:çöpe']}], parcacik: [...['@1:pidecide', '@1:mutfakta', '@2:pişen'].flatMap((z) => [TOP(z, 2.5, 66.2, 6.9, 10, 0.25, 'cloud'), TOP(z, -0.5, 66.2, 6.9, 10, 0.25, 'cloud')]), TOP('@2:çöpe', 0.5, 65.6, 4.6, 16, 0.3, 'largesmoke')]}),
      KUTU(1210, 150, 330, 'jeton', 'sari', '@1', [['@1', '?'], ['@1:yedi', '7'], ['@1:sekiz', '8']]),
      KAGIT(1165, 60, 420, 'Sırada', [['12: vur', '@0:satırlar'], ['15: değdi', '@0:çoktan'], ['30: toparlan', '@0:sıraya']], 8, undefined, '@1-3'),
      ...ALTA([['Sıraya giren silinmez', 'pembe', 8, '@1'], ['7 numara iptal', 'mavi', '@1', '@1:artık'], ['Yeni numaran: 8', 'yesil', '@1:artık', '@1:mutfakta'], ['Eski fiş hâlâ sırada', 'pembe', '@1:mutfakta', '@2'], ['Fiş 7, sen 8: çöpe', 'turuncu', '@2', '@2:işte'], ['Numaranın adı: jeton', 'sari', '@2:işte']]),
    ]}},
    {ad: 'roket', gosteri: true, adim: 8, kod: D8A, ortam: OR, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Roketi ateşliyorum. Üç, iki, dur, iptal! Şimdi baştan alıyorum.',
      ['Sayılar birbirine girdi, roket iki kez fırladı! Eski satırlar susmamış.', null, 0.9],
      ['Her atış jetonu bir artırıp yanında götürüyor. İptal de jetonu artırıyor.', null, 0.2],
      'Satır, çalışmadan önce soruyor. Defterdeki jeton hâlâ benimki mi? Değilse susuyor.',
      ['Ateşliyorum. Üç, iptal. Baştan alıyorum.', null, 0.2],
      ['Bir tek sayım, bir tek roket!', null, 0.9],
    ], i: [BAS('@0:ateşliyorum', 'fonk/main'), BAS('@0:iptal', 'fonk/iptal'), BAS('@0:baştan', 'fonk/main'), SOH('@1:sayılar'), ['@2', 'kod', D8B], ['@2:jetonu', 'isaret', '34:st.add("jeton", 1);', '@2:iptal'], ['@2:yanında', 'fare', '35:st.getNumber'], ['@2:iptal', 'isaret', '40:c.getSubject().getStates()', '@3'], ['@3', 'duzen', 'kod'], ['@3:defterdeki', 'fare', '20:getNumber'], ['@3:defterdeki', 'isaret', '20:var simdiki', '@3:değilse'], ['@3:benimki', 'fare', '22:!== jeton'], ['@3:değilse', 'isaret', '22:if (simdiki !== jeton) return;', '@3!'], ['@4', 'duzen', 'esit'], BAS('@4:ateşliyorum', 'fonk/main'), BAS('@4:iptal', 'fonk/iptal'), BAS('@4:baştan', 'fonk/main'), SOH('@5:tek'), ['@5!+8', 'kutla', 'oyun']]},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. Bir, çizelgenin her satırı çalışmadan önce jetonuna baksın.',
      'İki, vuruş başlayınca yetenek kaydı iki olsun. Artık geri dönüş yok.',
      'Üç, yara alınca kayda bak. Birse hazırlıktasın. Jetonu bir artır ve bırak. Değilse dokunma.',
    ], i: [['@0:satırı', 'fare', '46:if (o)'], ['@0:satırı', 'isaret', '46:if (o) ISLER', '@1'], ['@1:vuruş', 'fare', '16:pozVer'], ['@1:vuruş', 'isaret', '14:vur: function (c, p)', '@2'], ['@2:yara', 'fare', '54:st'], ['@2:yara', 'isaret', '51:function vuruldu(c)'], ['@2:bırak', 'fare', '29:birak']]},
    // ---- Kendi oyununda ----
    {ad: 'sira9', bolum: 'Kendi oyununda yap', gorev: 9, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi dünyana geç. Yeteneği bir tuşa bağla, yaralanma işini de hasar tetikleyicisine.',
      'Yarıda çıkan oyuncunun hızı kaydında ağır kalır. Girişte onu da bırak. Yaptıkça işaretle.',
    ], i: [['@0:tuşa', 'fare', 'madde-1'], ['@0:yaralanma', 'fare', 'madde-2'], ['@1:girişte', 'fare', 'madde-3'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 8, kod: C8, ortam: O8, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Yetenek üç bölümdür, işler çizelgede durur. Ağırlığı, pozun süresi verir.',
      'Etki, kılıç değince gelir. Sarsıntının toplamı sıfırdır. Aldığını geri ver, eskiyi de jetonla sustur.',
    ], perde: {gorsel: OZET([['Üç bölüm, tek çizelge', '@0:yetenek'], ['Ağırlık, pozun süresinden', '@0:ağırlığı'], ['Etki tam değince, sarsıntı 0', '@1:etki'], ['Aldığını geri ver, eskiyi sustur', '@1:aldığını']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Artık yeteneğinin bir ağırlığı, bir anı, bir bedeli var. Eline sağlık! Sıradaki derste bütün yeteneklerini tek bir kapıdan geçireceksin.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {dogru: ['s1-dogru'], ipucu: ['s1-ipucu'], tasi: {0: 's1-kalkar', 1: 's1-yavas', 2: 's1-hasar', 3: 's1-ses', 4: 's1-dogrul', 5: 's1-hiz'}},
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-bos'},
      durum: [
        {hata: null, kod: 'scheduleScript\\([^\\n]*ISLER\\[[^\\n]*\\]\\(', ad: 's2-hemen', yer: '~scheduleScript', yazi: 'Zamanı gelince çalışacak iş bir fonksiyondur: function (c2) { ... }'}, {hata: null, kod: 'scheduleScript\\( *CIZELGE\\.t', ad: 's2-tablo', yer: '~CIZELGE.t', yazi: 'Sıradaki satırın sayısı: satir.t'}, {hata: null, kod: 'satir\\.is\\(', ad: 's2-nokta', yer: '~satir.is(', yazi: 'Ad işi kutuda bulur: ISLER[satir.is](c2, o)'},
        {hata: null, kod: 'for *\\(var (\\w+)[\\s\\S]*scheduleScript[\\s\\S]*CIZELGE\\[\\1\\]\\.is', ad: 's2-dongu', yer: '~].is', yazi: 'Bekleyen iş çalışırken sayaç sona varmış olur. forEach her satırı ayrı tutar.'}, {kod: 'getPlayer\\( *"ad" *\\)', ad: 's2-tirnakli', yer: '~getPlayer'}, {kod: 'getPlayer\\( *p *\\)', ad: 's2-nesne', yer: '~getPlayer'}, {kod: 'scheduleScript\\([^,\\n]*\\*', ad: 's2-saniye', yer: '~scheduleScript'}, {kod: 'scheduleScript\\( *\\d+ *,', ad: 's2-sabit', yer: '~scheduleScript'},
        {hata: null, neden: 'null has no such', ad: 's2-ifsiz', yer: '~ISLER[', yazi: 'Oyuncu çıkmışsa kutu boştur. Başına koşul: if (o)', iyi: true}, {neden: '^Oyuncu 5\\. tickte', ad: 's2-cik', yer: '~ISLER[', iyi: true}, {neden: '^Sekizinci tickte 3', ad: 's2-bos', yer: '~ISLER['},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-bos'},
      durum: [
        {hata: null, kod: 'pozVer\\( *p *, *"', ad: 's3-tirnak', yer: '~pozVer(p, "'}, {hata: null, kod: 'pozVer\\( *\\w+ *, *(?:hazir|inik|duz)\\b', ad: 's3-poz', yer: '~pozVer(', yazi: 'Pozlar POZ kutusunun içinde: POZ.hazir'}, {hata: null, kod: 'pozVer\\( *c *,', ad: 's3-kime', yer: '~pozVer(c', yazi: 'Pozu oyuncu alır: pozVer(p, ...)'}, {hata: null, kod: 'pozVer\\( *p *, *POZ\\.\\w+ *\\)', ad: 's3-suresiz', yer: '~pozVer(p'},
        {yok: 'pozVer\\( *p *,', ad: 's3-bos', yer: '~hazirlan'},
        {kod: 'hazirlan: function \\(c, p\\)\\s*\\{[^}]*POZ\\.inik|vur: function \\(c, p\\)\\s*\\{[^}]*POZ\\.hazir', ad: 's3-ters', yer: '~hazirlan'}, {neden: '^On birinci tickte kol 0', kod: 'hazirlan: function \\(c, p\\)\\s*\\{\\s*\\}', ad: 's3-hazyok', yer: '~hazirlan'}, {neden: '^On birinci', ad: 's3-uzun', yer: '~POZ.hazir'}, {neden: '^On yedinci', yok: 'POZ\\.inik', ad: 's3-vuryok', yer: '~vur: function', iyi: true}, {neden: '^On yedinci', ad: 's3-vuryavas', yer: '~POZ.inik'},
        {neden: '^Kol bir tickte', ad: 's3-sifir', yer: '~pozVer(p'}, {neden: '^46', yok: 'POZ\\.duz', ad: 's3-topyok', yer: '~toparlan: function', iyi: true}, {neden: '^46', ad: 's3-topuzun', yer: '~POZ.duz'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos'},
      durum: [
        {hata: true, kod: '\\}\\s*\\n\\s*\\{ *t:', ad: 's4-virgul', yer: '~{ t: 12', yazi: 'Satırların arasına virgül: { t: 12, is: "vur" },'}, {hata: true, kod: '\\}\\s*\\n\\s*\\w+: *function', ad: 's4-virgul2', yer: '~degdi: function', yazi: 'Kutudaki iki işin arasında virgül olur: },'}, {hata: true, kod: 'is: *[^" ]', ad: 's4-tirnak', yer: '~t: 15', yazi: 'İşin adı bir yazıdır: is: "degdi"'}, {hata: null, neden: 'is not a function', kod: '^\\s*(?:"?[\\wğüşıöç]+"?): *(?:function|etki)', ad: 's4-ad', yer: '~t: 15'},
        {hata: null, neden: 'ISLER\\.[^ ]+ is not a function', kod: 'ISLER = \\{(?=[\\s\\S]*\\n    (?!hazirlan|vur|toparlan)[\\wğüşıöç"]+: *function)', ad: 's4-ad', yer: '~t: 15', yazi: 'Çizelgedeki ad ile kutudaki ad harfi harfine aynı olmalı.'}, {hata: null, neden: 'ISLER\\.[^ ]+ is not a function', ad: 's4-isyok', yer: '~t: 15', yazi: 'Bu adla bir iş, ISLER kutusunda da olmalı.', iyi: true}, {hata: null, kod: ' etki\\( *\\)', ad: 's4-parantez', yer: '~etki()', yazi: 'Etki iki şey ister: etki(c, p);'},
        {neden: 'hasar aldı, kılıç', kod: 'hazirlan: function \\(c, p\\)\\s*\\{[^}]*etki\\([^}]*\\}[\\s\\S]*\\betki\\(c, p\\);[\\s\\S]*function main', ad: 's4-iki', yer: '~etki(c, p);', iyi: true}, {neden: 'hasar aldı, kılıç', kod: 'vur: function \\(c, p\\)\\s*\\{[^}]*etki\\(', ad: 's4-vurda', yer: '~vur: function'}, {neden: '^(?:1[0-4]|[2-9])\\. tickte', ad: 's4-oniki', yer: '~degdi'}, {neden: 'hasar aldı, kılıç', ad: 's4-bos', yer: '~etki(c, p);'},
        {neden: '^Kılıç yere değdi', kod: 't: *(?:1[6-9]|[2-9]\\d), is: "(?!toparlan)', ad: 's4-gec', yer: '~degdi'}, {neden: '^Kılıç yere değdi', kod: 'degdi"', ad: 's4-isbos', yer: '~degdi: '}, {neden: '^Kılıç yere değdi', kod: 'degdi: *(?:function|etki)', ad: 's4-satiryok', yer: '~t: 12', iyi: true}, {neden: '^Kılıç yere değdi', ad: 's4-etkiyok', yer: '~t: 12', iyi: true},
      ],
    },
    5: {soru: ['s5-dogru', 's5-hesap', 's5-kisa'], ipucu: ['s5-ipucu']},
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos'},
      durum: [
        {hata: null, kod: 'SARSINTI = \\[[^\\]]*\\d +-', ad: 's6-virgul', yer: '~var SARSINTI', yazi: 'Her sapmanın arasında virgül: 3, -5, 4'}, {kod: 'SARSINTI = \\[4, 4, 4, 4, 4\\]', ad: 's6-bos', yer: '~var SARSINTI'}, {neden: '^Bakış hep aynı', kod: 'SARSINTI = \\[[^\\]-]*\\]', ad: 's6-artieksi', yer: '~var SARSINTI'}, {neden: '^Bakış hep aynı', ad: 's6-tekyan', yer: '~var SARSINTI', iyi: true}, {neden: 'mide', ad: 's6-buyuk', yer: '~var SARSINTI'}, {neden: '^Bakış en çok', ad: 's6-az', yer: '~var SARSINTI'}, {neden: '^Sarsıntı bitti', ad: 's6-toplam', yer: '~var SARSINTI', iyi: true}, {neden: '^Oyuncu sarsıntı', ad: 's6-geri', yer: '~getRotations'},
        {neden: '^Bakış yalnız', ad: 's6-kac', yer: '~var SARSINTI', iyi: true},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-bos'},
      durum: [
        {hata: null, neden: 'st is not defined', ad: 's7-st', yer: '~    st.reset', yazi: 'Bu işin içinde st kutusu yok: p.getStates().reset("yetenek");'}, {kod: 'setModifier\\( *["\'](?!generic\\.movementSpeed["\'])', ad: 's7-ad', yer: '~setModifier'}, {neden: '^Hazırlıkta yürüyüş', kod: 'setModifier\\([^\\n]*, *0', ad: 's7-deger', yer: '~setModifier'}, {neden: '^Hazırlıkta yürüyüş[\\s\\S]*Hazırlıkta kılıç', yok: 'setModifier|pozVer\\(p', ad: 's7-bos', yer: '~hazirlan: function'}, {neden: '^Hazırlıkta yürüyüş', ad: 's7-yavasyok', yer: '~hazirlan: function', iyi: true},
        {neden: '^Vuruştan hemen sonra', ad: 's7-erken', yer: '~removeModifier'}, {neden: '^Yetenek bitti, hız', ad: 's7-hizkaldi', yer: '~toparlan: function', iyi: true}, {neden: '^Kılıç yere değmeden', ad: 's7-erkenetki', yer: '~vur: function'}, {neden: '^Vuruş oldu', ad: 's7-etkiyok', yer: '~degdi: function', iyi: true}, {neden: '^Vuruşta ekran', kod: 'sarsinti\\( *c *, *p *\\)', ad: 's7-sarskim', yer: '~sarsinti(c, p)', yazi: 'Sarsıntı bir ad ister: p.getName()'}, {neden: '^Vuruşta ekran', ad: 's7-sarsyok', yer: '~degdi: function', iyi: true},
        {neden: '^Hazırlıkta kılıç', ad: 's7-pozyok', yer: '~hazirlan: function', iyi: true}, {neden: '^Vuruşta kılıç', ad: 's7-inmedi', yer: '~vur: function', iyi: true}, {neden: '^Sonunda kol', ad: 's7-duzyok', yer: '~toparlan: function', iyi: true}, {neden: '^Yetenek bitti, yeniden', kod: 'setNumber\\( *"yetenek" *, *0', ad: 's7-sifir', yer: '~setNumber("yetenek", 0'}, {neden: '^Yetenek bitti, yeniden', ad: 's7-kilit', yer: '~toparlan: function', iyi: true}, {neden: '^Üç kez basıldı', ad: 's7-kilitsiz', yer: '~function main'},
      ],
    },
    8: {
      dogru: ['s8-dogru'], ipucu: ['s8-ipucu', 's8-ipucu2'], goster: 's8-goster', tani: {degismedi: 's8-bos'},
      durum: [
        {hata: null, kod: 'birak\\( *c *\\)', ad: 's8-kim', yer: '~birak(c)', yazi: 'Bırakılan oyuncudur: birak(p);'}, {kod: 'forEach\\(function \\(satir\\)\\s*\\{[^{}]*jeton[\\s\\S]*c\\.scheduleScript\\(satir', ad: 's8-disarda', yer: '~!== jeton'}, {kod: '!==? *jeton *\\) *\\{?\\s*ISLER|(?<!!)={2,3} *jeton *\\) *return', ad: 's8-ters', yer: '~jeton)'}, {neden: '^Bozulan yeteneğin', yok: 'getNumber\\("jeton"\\) *[=!]==? *jeton|jeton *[=!]==? *\\w+\\.getStates', ad: 's8-has', yer: '~has("yetenek"))', iyi: true},
        {kod: '"yetenek"\\) *=== *1\\) *return', ad: 's8-esit', yer: '~=== 1'}, {neden: '^Oyuncu hazırlıkta', yok: 'add\\("jeton"[\\s\\S]*add\\("jeton"|\\bbirak\\(p\\);[\\s\\S]*\\bbirak\\(p\\);', kod: 'getNumber\\("jeton"\\) *[=!]==? *jeton', ad: 's8-iptalyok', yer: '~function vuruldu', iyi: true}, {neden: '^Oyuncu hazırlıkta', kod: 'getNumber\\("jeton"\\) *[=!]==? *jeton', ad: 's8-artmadi', yer: '~function vuruldu', iyi: true}, {neden: '^Oyuncu hazırlıkta', kod: 'vuruldu\\(c\\)[\\s\\S]*add\\("jeton"[\\s\\S]*function main', ad: 's8-sormuyor', yer: '~ISLER[satir.is]', iyi: true},
        {neden: '^Oyuncu hazırlıkta', ad: 's8-bos', yer: '~ISLER[satir.is]'}, {neden: '^Yetenek bozuldu', ad: 's8-birakyok', yer: '~function vuruldu', iyi: true}, {neden: '^Kılıç inmeye', yok: 'setNumber\\("yetenek", *2', ad: 's8-iki', yer: '~vur: function', iyi: true}, {neden: '^Kılıç inmeye', ad: 's8-bolum', yer: '~function vuruldu', iyi: true},
      ],
    },
    9: {dogru: ['s9-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Hazırlık sıfırıncı tickte başlıyor. Etki de onun içinde, kılıç daha yerdeyken vuruyor.'], i: [['@0:etki', 'isaret', '11:etki(c, p);']]},
    'dokun-yakin': {c: ['Yaklaştın, bu satır yalnız zamanı ya da pozu söylüyor. Canı götüren işin adı ne?'], i: [['@0:canı', 'odak', [8, 9, 10, 11, 12]]]},
    'dokun-uzak': {c: ['Orası değil. İş kutusuna bak, ilk işin içinde bir şey erken duruyor.'], i: [['@0:iş', 'odak', [8, 9, 10, 11, 12]]]},
    // ---- 1. Üç bölüm ----
    's1-dogru': {c: ['Tam yerleri! Baştan bir şey alırsın, sonda geri verirsin. Aradaki an çok kısadır.']},
    's1-kalkar': {c: ['Kılıç yukarı giderken kimseye bir şey olmadı. Rakip bunu görüp ne yapar?']},
    's1-yavas': {c: ['Yavaşlık baştan başlar ki, bütün yetenek boyunca sürsün. İlk bölüm hangisi?']},
    's1-hasar': {c: ['Balyoz havadayken kazık yerinden oynamaz. Can ne zaman gider?']},
    's1-ses': {c: ['Güm sesi, kazığa değdiği anda gelir. O an hangi bölümde?']},
    's1-dogrul': {c: ['Vuruş çoktan oldu, karakter ayağa kalkıyor. Bu hangi bölümün işi?']},
    's1-hiz': {c: ['Hız, her şey bitince geri verilir. En sona bak.']},
    's1-ipucu': {c: ['İşaretlediğim işi oku. Kılıç kalkıyor mu, değiyor mu, yoksa iş bitti mi?']},
    // ---- 2. Çizelge ----
    's2-dogru': {c: ['Hazırlık, vuruş, toparlanma. Üçü de kendi vaktinde! Süreyi değiştirmek artık tek bir sayı.'], i: [KUT, ['@0:süreyi', 'fare', '3:12']]},
    's2-bos': {c: ['Üç iş yine aynı anda çalıştı. İşi doğrudan çağırma, zamanlayıcıya ver, satırın sayısı kadar beklesin.'], i: YER('@0:işi')},
    's2-hemen': {c: ['Sonundaki parantez işi hemen çalıştırıyor. Zamanlayıcıya bir fonksiyon ver, iş onun içinde dursun.'], i: YER('@0:fonksiyon')},
    's2-tablo': {c: ['Bu, çizelgenin tamamı, içinde tek bir sayı yok. Döngünün elindeki satıra sor.'], i: YER('@0:satıra')},
    's2-nokta': {c: ['Satırda yalnız işin adı yazıyor, bir yazı. Yazı çalışmaz. Adı köşeli paranteze koy, iş kutusundan bul.'], i: YER('@0:köşeli')},
    's2-dongu': {c: ['İş çalıştığında sayaç çoktan sona varmış, orada satır yok. Baştaki döngüyü kullan, o her satırı ayrı tutar.'], i: YER('@0:baştaki')},
    's2-tirnakli': {c: ['Tırnak yüzünden, adı ad olan birini arıyor. Kutunun adını tırnaksız yaz.'], i: YER('@0:kutunun')},
    's2-nesne': {c: ['Bu emir oyuncunun kendisini değil, adını ister. Beklemeden önce adını sakla, onunla ara.'], i: YER('@0:adını')},
    's2-saniye': {c: ['Çok geç geliyor. Çizelgedeki sayılar zaten tick, çarpmaya gerek yok.'], i: YER('@0:çarpmaya')},
    's2-sabit': {c: ['Üçü de aynı anda beklemede. Sabit sayı yerine, satırın kendi sayısını yaz.'], i: YER('@0:satırın')},
    's2-ifsiz': {c: ['Sıralama tamam! Ama oyuncu çıkınca kutu boş geliyor. İşten önce sor, oyuncu bulundu mu?'], i: YER('@0:işten')},
    's2-cik': {c: ['Sıralama harika! Kalan tek şey, çıkan oyuncu. Adını sakla, zamanı gelince adıyla bul, yoksa hiçbir şey yapma.'], i: YER('@0:adıyla')},
    's2-ipucu': {c: ['Havai fişekteki gibi. Döngünün içinde, satırın sayısı kadar bekleyen bir zamanlayıcı kur.'], i: [['@0:döngünün', 'fare', '24:CIZELGE']]},
    's2-ipucu2': {c: ['Döngüden önce adı sakla. İçeride oyuncuyu adıyla bul. Bulduysan işi çalıştır.'], i: [['@0:adı', 'fare', '22:oynat']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, duzen: 'esit', c: [
      ['İşi zamanlayıcıya veriyorum.', null, 0.2], ['Adını saklıyorum.', null, 0.2], ['Zamanı gelince adıyla buluyorum. Varsa çalışsın.', null, 0.2], ['Hazırlık, vuruş, toparlanma!', null, 0.2],
    ], i: [['@0:zamanlayıcıya', 'degistir', 26, 'ISLER[satir.is](c, p);', `${ZAMANLA()}\n${IK}{\n${IK3}${EGER}\n${IK}});`], ['@1:adını', 'ekle', 23, '    var ad = p.getName();\n'], ['@2:adıyla', 'ekle', 29, IK3 + OYUNCU + '\n'], CAL('@3'), OY_('@3:vuruş')]},
    // ---- 3. Ağırlık ----
    's3-dogru': {c: ['Ağır kalktı, bir anda indi! Kılıç aynı kılıç. Onu ağırlaştıran, yalnız üç sayı.'], i: [KUT]},
    's3-bos': {c: ['Üç işin de içi boş, beden kımıldamıyor. İlkinden başla, hazır pozunu on tickte ver.'], i: YER('@0:ilkinden')},
    's3-tirnak': {c: ['Tırnak içinde yalnız bir yazı var, poz yok. Pozu, poz kutusunun içinden al, tırnaksız.'], i: YER('@0:pozu')},
    's3-poz': {c: ['Bu adda tek başına bir kutu yok. Pozlar büyük harfli poz kutusunun içinde. Başına onu yaz, araya nokta koy.'], i: YER('@0:başına')},
    's3-kime': {c: ['Pozu olaya verdin, onun kolu yok. İlk sıraya oyuncuyu koy.'], i: YER('@0:ilk')},
    's3-suresiz': {c: ['Süre yazmadın, kol bir anda yer değiştirdi. Sona, geçişin kaç tick süreceğini ekle.'], i: YER('@0:sona')},
    's3-ters': {c: ['Yerleri karışmış. Hazırlıkta kılıç yukarıda, vuruşta aşağıda olmalı.'], i: YER('@0:hazırlıkta')},
    's3-hazyok': {c: ['Kılıç hiç kalkmadan indi. İlk iş boş kalmış, oraya hazır pozunu koy.'], i: YER('@0:ilk')},
    's3-uzun': {c: ['Kılıç tepeye varamadan vuruş geldi, yarı yoldan döndü. Kaldırma on tick sürsün.'], i: YER('@0:kaldırma')},
    's3-vuryok': {c: ['Kılıç güzel kalktı, ama havada kaldı! Vuruş işine inik pozunu koy, üç tick.'], i: YER('@0:vuruş')},
    's3-vuryavas': {c: ['Kılıç iniyor, ama tüy gibi süzülüyor. Vuruş bir anda olsun, üç tick.'], i: YER('@0:vuruş')},
    's3-sifir': {c: ['Kol bir anda yer değiştirdi, yolu kimse görmedi. En hızlı geçiş bile üç tick sürsün.'], i: YER('@0:en')},
    's3-topyok': {c: ['Vuruş harika! Ama karakter yerde donup kaldı. Son işe düz pozunu koy, on iki tick.'], i: YER('@0:son')},
    's3-topuzun': {c: ['Doğrulma çok uzun sürüyor, kol hâlâ aşağıda. On iki tick yeter.'], i: YER('@0:on')},
    's3-ipucu': {c: ['Selamdaki satırın aynısı. Kime, hangi poz, kaç tick. Bu kez oyuncu, işin parantezinden geliyor.'], i: [['@0:hangi', 'fare', '9:{'], GOR('@0:kaç')]},
    's3-ipucu2': {c: ['İlk satırın pozu hazır, süresi on. İkincisi inik ve üç. Sonuncusu düz ve on iki.'], i: [['@0:ilk', 'fare', '8:hazirlan'], ['@0:ikincisi', 'fare', '11:vur'], ['@0:sonuncusu', 'fare', '14:toparlan']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, duzen: 'esit', c: [
      ['Hazırlık on tick, ağır.', null, 0.2], ['Vuruş üç, bir anda.', null, 0.2], ['Toparlanma on iki, yorgun.', null, 0.2], ['Kalk, in, doğrul!', null, 0.3],
    ], i: [['@0:on', 'ekle', 9, IK + H3[0]], ['@1:üç', 'ekle', 13, IK + V3[0]], ['@2:on', 'ekle', 17, IK + T3[0]], CAL('@3'), OY_('@3:in')]},
    // ---- 4. Etki değince ----
    's4-dogru': {c: ['Kılıç değdi, ses, toz ve hasar birlikte geldi! Rakip artık neden vurulduğunu görüyor.'], i: [KUT, OY_('@0:rakip')]},
    's4-bos': {c: ['Etki hâlâ hazırlıkta, kılıç daha kalkarken vuruyor. O satırı oradan çıkar.'], i: YER('@0:o')},
    's4-virgul': {c: ['Çizelgede iki satırın arasında virgül eksik. Üstteki satırın sonuna koy.'], i: YER('@0:üstteki')},
    's4-virgul2': {c: ['Kutudaki iki işin arasında virgül eksik. Biten işin süslü parantezinden sonra koy.'], i: YER('@0:biten')},
    's4-tirnak': {c: ['İşin adı bir yazıdır. Onu da ötekiler gibi tırnağa al.'], i: YER('@0:tırnağa')},
    's4-ad': {c: ['Çizelgedeki ad, kutuda bulunamadı. İkisi harfi harfine aynı olmalı, görevdeki gibi g ile yaz.'].map((x) => [x, x.replace(' g ', ' ge ')]), i: YER('@0:ikisi')},
    's4-isyok': {c: ['Çizelge yeni işi çağırıyor, ama kutuda böyle bir iş yok. Aynı adla ekle, etki içinde olsun.'], i: YER('@0:aynı')},
    's4-parantez': {c: ['Etki, kimin için olduğunu bilmiyor. Parantezine olayı ve oyuncuyu koy, ötekiler gibi.'], i: YER('@0:parantezine')},
    's4-iki': {c: ['Yeni satır tamam! Ama eskisi de duruyor, zombiler iki kez vuruluyor. Hazırlıktakini sil.'], i: YER('@0:hazırlıktakini')},
    's4-vurda': {c: ['Biraz daha geç. O tickte kılıç inmeye yeni başlıyor, üç tick sonra değecek. Etkiye kendi satırını ver.'], i: YER('@0:etkiye')},
    's4-oniki': {c: ['Kılıç o anda hâlâ havada. On ikide iniş başlar, üç tick sürer. Kaçta değer?'], i: YER('@0:kaçta')},
    's4-gec': {c: ['Kılıç çoktan yerde, etki geride kaldı. On beşinci ticke al.'], i: YER('@0:on')},
    's4-isbos': {c: ['Yeni iş çağrılıyor, ama içi boş. Etkiyi oraya koy.'], i: YER('@0:etkiyi')},
    's4-satiryok': {c: ['İş kutuda hazır, ama kimse çağırmıyor. Çizelgeye on beşinci tick için satırını ekle.'], i: YER('@0:çizelgeye')},
    's4-etkiyok': {c: ['Etki hazırlıktan çıktı, güzel. Şimdi yeni evi lazım. Çizelgeye on beşinci tick için bir satır ekle.'], i: YER('@0:çizelgeye')},
    's4-ipucu': {c: ['Alkıştaki gibi iki yer değişecek. Çizelgeye bir satır, iş kutusuna aynı adla bir iş.'], i: [['@0:çizelgeye', 'fare', '3:12'], ['@0:kutusuna', 'fare', '16:}']]},
    's4-ipucu2': {c: ['Yeni iş, ötekilerle aynı biçimde. İçinde tek satır var, etki. Önündeki ve ardındaki işten virgülle ayır.'], i: [['@0:ötekilerle', 'fare', '13:vur']]},
    's4-goster': {gosteri: true, kod: B4, ortam: O4, duzen: 'esit', c: [
      ['Etkiyi hazırlıktan çıkarıyorum.', null, 0.2], ['Çizelgeye on beşinci tick.', null, 0.2], ['Kutuya da aynı adla işi. Etki burada.', null, 0.3], ['Kalktı, indi, bum!', null, 0.3],
    ], i: [['@0:hazırlıktan', 'isaret', '11:etki(c, p);', '@0:çıkarıyorum-4'], ['@0:çıkarıyorum', 'kod', B4.filter((x, i) => i !== 10)], ['@1:on', 'ekle', 3, `    ${DORT[2]},`], ['@2:kutuya', 'ekle', 16, `    degdi: function (c, p)\n    {\n${IK}${etki}\n    },`], CAL('@3'), OY_('@3:indi')]},
    // ---- 5. Hazırlık neden var ----
    's5-dogru': {c: ['Evet! Görmediğin vuruştan kaçamazsın, haksızlık gibi gelir. O bekleyiş, vuruşu ağır da gösterir.']},
    's5-hesap': {c: ['Bu hesap bir tickten kısa sürer. Hazırlık sunucu için değil. Balyozun kalktığını gören tavuk ne yapmıştı?']},
    's5-kisa': {c: ['Daha kısa da olur, vuruş üç tickte iniyor. Bu bir oyun kararı. Uzun hazırlık kimin işine yarıyor?']},
    's5-ipucu': {c: ['Kendini zombinin yerine koy. Karşında bir kılıç kalkıyor. Ne yapmak istersin?']},
    // ---- 6. Sarsıntı ----
    's6-dogru': {c: ['Yer titredi, bakışın yine aynı yerde! Oyuncu o sırada başını çevirse bile elinden alınmıyor.'], i: [KUT]},
    's6-bos': {c: ['Beş sapmanın beşi de aşağı. Bakış yere yapıştı kaldı. Araya eksi sayılar koy.'], i: YER('@0:araya')},
    's6-virgul': {c: ['Bir virgül eksik, eksi işareti çıkarma oldu. Sayıların arasına virgül koy.'], i: YER('@0:sayıların')},
    's6-artieksi': {c: ['Hepsi artı, bakış hep aynı yana gidiyor. Bir artı, bir eksi yaz.'], i: YER('@0:bir')},
    's6-tekyan': {c: ['Artı eksi var, toplam da güzel. Ama bakış öbür yana hiç geçmedi. İkinci sapma, ilkinden büyük olsun.'], i: YER('@0:ikinci')},
    's6-buyuk': {c: ['Bu kadarı mide bulandırır! Hiçbir sapma beşi geçmesin.'], i: YER('@0:hiçbir')},
    's6-az': {c: ['Sarsıntı o kadar küçük ki, kimse fark etmez. Üç, dört derecelik sapmalar dene.'], i: YER('@0:üç')},
    's6-toplam': {c: ['Sarsıntı güzel, ama bakış biraz kaydı. Sayıları topla, sonuncusunu sıfır edecek gibi değiştir.'], i: YER('@0:sonuncusunu')},
    's6-geri': {c: ['Oyuncu o arada başını çevirdi, sen geri çektin. Bakışı baştan saklama, her adımda yeniden oku.'], i: YER('@0:bakışı')},
    's6-kac': {c: ['Bakış iki yana da gitti! Ama az sallandı. En az dört sapma yaz, toplamı yine sıfır olsun.'], i: YER('@0:dört')},
    's6-ipucu': {c: ['Üçle başla, sonra eksi beş, sonra dört. Bakış bir aşağı, bir yukarı gider.'], i: [['@0:üçle', 'fare', '1:4']]},
    's6-ipucu2': {c: ['Üç, eksi beş, dört, eksi üç. Toplamı eksi bir. Son sapma ne olsun ki sıfır etsin?'], i: [['@0:son', 'fare', '1:4]']]},
    's6-goster': {gosteri: true, kod: B6, ortam: O6, duzen: 'esit', c: [
      ['Üç aşağı, beş yukarı, dört aşağı, üç yukarı, bir aşağı.', null, 0.2], ['Topla, sıfır. Sallandı, yerine döndü!', null, 0.3],
    ], i: [['@0', 'degistir', 1, '4, 4, 4, 4, 4', '3, -5, 4, -3, 1'], CAL('@1:sıfır'), OY_('@1:sallandı')]},
    // ---- 7. Yer sarsma ----
    's7-dogru': {c: ['Ağırlaştı, vurdu, yeri sarstı, hızını geri aldı! Üst üste bassan da bir kez vuruyor.'], i: [KUT, OY_('@0:üst')]},
    's7-bos': {c: ['Dört iş de boş. İlkinden başla, yavaşlat ve kılıcı kaldır.'], i: YER('@0:ilkinden')},
    's7-ad': {c: ['Bu adda bir ayar yok, oyun da hata vermiyor. Yürüme hızının tam adı görev kutusunda, noktasıyla birlikte.'], i: [...YER('@0'), GOR('@0:görev')]},
    's7-deger': {c: ['Bu sayı hızın kendisi değil, hıza eklenen parçadır. Yavaşlatmak için eksi olsun, görevdeki gibi.'], i: YER('@0:eksi')},
    's7-yavasyok': {c: ['Hazırlıkta hız aynı kaldı. İlk işin içine yavaşlatma satırını da ekle.'], i: YER('@0:ilk')},
    's7-st': {c: ['Defterin kısa adı başka bir fonksiyonda duruyor, burada yok. Deftere oyuncudan ulaş.'], i: YER('@0:deftere')},
    's7-erken': {c: ['Hız vuruşla birlikte geri geldi, bedel ödenmedi. O satırı toparlanmaya taşı.'], i: YER('@0:o')},
    's7-hizkaldi': {c: ['Yetenek bitti, ama yürüyüş hâlâ ağır. Aldığını geri ver, toparlanmada hız ekini sil.'], i: YER('@0:toparlanmada')},
    's7-erkenetki': {c: ['Etki ya da sarsıntı erken geldi. İkisi de, kılıç değdiği anın işinde olsun.'], i: YER('@0:ikisi')},
    's7-etkiyok': {c: ['Kılıç indi, kimseye bir şey olmadı. Değme işinin içinde etkiyi çağır.'], i: YER('@0:değme')},
    's7-sarskim': {c: ['Sarsıntı oyuncunun kendisini aldı, tanımadı. Ona adını ver.'], i: YER('@0:adını')},
    's7-sarsyok': {c: ['Zombiler vuruldu, ama yer kıpırdamadı. Etkinin altında sarsıntıyı da çağır.'], i: YER('@0:etkinin')},
    's7-pozyok': {c: ['Yavaşlıyor, ama kılıç yerinde. Hazırlığa hazır pozunu da koy, on tick.'], i: YER('@0:hazırlığa')},
    's7-inmedi': {c: ['Kılıç havada kaldı. Vuruş işine inik pozunu koy, üç tick.'], i: YER('@0:vuruş')},
    's7-duzyok': {c: ['Yetenek bitti, karakter hâlâ eğik. Toparlanmaya düz pozunu ekle, on iki tick.'], i: YER('@0:toparlanmaya')},
    's7-sifir': {c: ['Sıfır yazınca kayıt yine duruyor, kilit ona bakıyor. Sıfırlama, kaydı bütünüyle sil.'], i: YER('@0:kaydı')},
    's7-kilit': {c: ['Bir kez çalıştı, sonra kapı kapalı kaldı. Soyunma kabini gibi. Toparlanmada yetenek kaydını sil.'], i: YER('@0:toparlanmada')},
    's7-kilitsiz': {c: ['Üç kez basınca üç yetenek üst üste bindi. Baştaki kilit silinmiş, başa al ve onu yerinde bırak.'], i: YER('@0:baştaki')},
    's7-ipucu': {c: ['Kendi yazdıklarını hatırla. Üç poz satırı üçüncü adımda, etki dördüncüde. Hız satırının iki yarısı görev kutusunda.'], i: [GOR('@0:hız')]},
    's7-ipucu2': {c: ['Toparlanma üç satır. Düz poz, hız ekini kaldır, yetenek kaydını sil. İksirdeki gibi.'], i: [['@0:toparlanma', 'fare', '18:toparlan']]},
    's7-goster': {gosteri: true, kod: B7, ortam: O7, duzen: 'esit', c: [
      ['Yavaşlat, kılıcı kaldır.', null, 0.2], ['Vuruşta indir.', null, 0.2], ['Değince etki, altında sarsıntı.', null, 0.2], ['Toparlanırken doğrult, hızı ver, kilidi aç.', null, 0.2], ['Bum! Sonra eski halime döndüm.', null, 0.3],
    ], i: [['@0', 'ekle', 10, IC(IC(I7.hazirlan)).join('\n')], ['@1', 'ekle', 15, IK + V3[0]], ['@2', 'ekle', 19, IC(IC(I7.degdi)).join('\n')], ['@3', 'ekle', 24, IC(IC(I7.toparlan)).join('\n')], CAL('@4'), OY_('@4:sonra')]},
    // ---- 8. İptal jetonu ----
    's8-dogru': {c: ['Hazırlıkta vurulan yetenek söndü, eski satırları da sustu! İstersen kılıç havadayken zombiyi üstüne sal.'], i: [KUT, ['@0:zombiyi', 'fare', 'panel:hasarAl']]},
    's8-bos': {c: ['Hazırlıkta yara aldın, vuruş yine geldi. İlk parça şu. Her satır çalışmadan önce jetona baksın.'], i: YER('@0:her')},
    's8-kim': {c: ['Bırakma işi oyuncuyu ister, sen olayı verdin. Parantezine oyuncuyu koy.'], i: YER('@0:parantezine')},
    's8-disarda': {c: ['Soruyu yetenek başlarken soruyorsun, o anda jeton hep doğru çıkar. Onu zamanlayıcının içine al.'], i: YER('@0:zamanlayıcının')},
    's8-ters': {c: ['Koşul ters. Jeton tutmayan satır çalışıyor, tutan susuyor. Aynıysa çalışsın.'], i: YER('@0:aynıysa')},
    's8-esit': {c: ['Koşul ters. Hazırlıktayken çıkıp gidiyorsun. Yetenek kaydı bir değilse çık.'], i: YER('@0:yetenek')},
    's8-has': {c: ['Bir adım kaldı! Yeni yetenek başlayınca kayıt yine dolu, eski satır da kendini geçerli sanıyor. Jetona bak.'], i: YER('@0:jetona')},
    's8-iptalyok': {c: ['Satırlar jetona bakıyor, güzel! Ama jetonu değiştiren yok. Yaralanınca artır ve bırak.'], i: YER('@0:yaralanınca')},
    's8-artmadi': {c: ['Bıraktın, ama eski satırların jetonu hâlâ geçerli. Bırakmadan önce jetonu bir artır.'], i: YER('@0:jetonu#2')},
    's8-sormuyor': {c: ['Jeton artıyor, ama satırlar ona bakmıyor. Çalışmadan önce sor, defterdeki jeton hâlâ benimki mi?'], i: YER('@0:çalışmadan')},
    's8-birakyok': {c: ['Vuruş iptal oldu! Ama kol havada, yürüyüş ağır kaldı. Jetondan sonra bırakma işini çağır.'], i: YER('@0:jetondan')},
    's8-iki': {c: ['Kılıç inerken gelen yara, yeteneği yine bozdu. Kayıt hep bir kalıyor. Vuruş başlayınca iki yap.'], i: YER('@0:vuruş')},
    's8-bolum': {c: ['Kılıç inmeye başlamıştı, yine de bozdun. Yalnız hazırlıkta bozulsun, kayıt bir değilse çık.'], i: YER('@0:yalnız')},
    's8-ipucu': {c: ['Roketteki sorunun aynısı. Oyuncu yoksa ya da jetonu tutmuyorsa çık. Sonra işi çalıştır.'], i: [['@0:oyuncu', 'fare', '46:if (o)']]},
    's8-ipucu2': {c: ['Yaralanmada üç satır var. Kayıt bir değilse çık. Jetonu bir artır. Bırak. Vuruş işine de kaydı iki yapan satır.'], i: [['@0:üç', 'fare', '54:st'], ['@0:vuruş', 'fare', '14:vur']]},
    's8-goster': {gosteri: true, kod: B8, ortam: O8, duzen: 'esit', c: [
      ['Satır artık soruyor. Jeton tutmuyorsa sus.', null, 0.2], ['Vuruş başlayınca, kayıt iki.', null, 0.2], ['Yara alınca, hazırlıkta değilsem dokunma. Hazırlıktaysam jetonu artır, bırak.', null, 0.2], ['Vurdu, doğruldu. Hazırlıkta yara alsaydım, susup kalırdı.', null, 0.3],
    ], i: [['@0:soruyor', 'degistir', 46, 'if (o) ' + IS_, `${SOR}\n\n${IK3}${IS_}`], ['@1:kayıt', 'ekle', 15, IK + IKI], ['@2:yara', 'ekle', 57, IC(['', HAZIRLIKTA]).join('\n')], ['@2:jetonu', 'ekle', 59, IC(['', ARTIR, BIR]).join('\n')], CAL('@3'), OY_('@3:doğruldu')]},
    's9-dogru': {c: ['Bu yetenek artık senin dünyanda da yer sarsıyor. Harikasın!'], i: [['@0', 'kutla', 'gorev']]},
  },
  dene: DENE,
}));
