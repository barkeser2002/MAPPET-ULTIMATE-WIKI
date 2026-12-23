// 111. ders: poz ve animasyon. Bütün uzuvları yaz, yumuşak geç, uzvu sabitle, selam tablosu, nefes döngüsü, kılıcın anı, doğru el. Benzetme: ipli kukla, dört koşucu, usta ile çırak, nöbet değişimi, sihirbaz, iki ok. Gösterilerin kişileri: demirci, tüccar, çoban. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\bNPC['’]?/g, 'en pi si'], [/Blockbuster/g, 'Blokbastır'], [/morph['’]?/g, 'morf'], [/Morph['’]?/g, 'Morf'], [/\btick/g, 'tik'], [/\breturn\b/g, 'ritörn'], [/\bpozVer\b/g, 'poz ver'], [/\bF bir\b/g, 'fe bir'], [/\bAnimation\b/g, 'Enimeyşın']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], KAP = (bas, ...ic) => [bas, '{', ...IC(ic), '});'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f));
const HZ = ['// ---- Buradan aşağısı hazır ----'], YERT = ['var YER = {', '    anchor: [0, 16, 0], body: [0, 8, 0], head: [0, 8, 0], right_arm: [-6, -2, 0], left_arm: [6, -2, 0], right_leg: [-2, -12, 0], left_leg: [2, -12, 0],', '    outer: [0, 4, 0], bodywear: [0, -6, 0], right_armwear: [0, -4, 0], left_armwear: [0, -4, 0], right_legwear: [0, -6, 0], left_legwear: [0, -6, 0]', '};'];
const F3 = F('f3(l)', 'return "[" + l[0] + "f," + l[1] + "f," + l[2] + "f]";'), VERI = 'var veri = mappet.toNBT(v.getMorph());', KOY = 'veri.setCompound("CustomPose", mappet.createCompound(pozNbt(acilar)));', GIY = 'v.setMorph(mappet.createMorph(veri));', CAN = (ic = '{Animates:1b,Duration:" + sure + ",Interp:3}', ad = 'Animation') => `veri.setCompound("${ad}", mappet.createCompound("${ic}"));`;
/** Bir uzvu yazan satır: aci, uzvun açısı; sabit, sona eklenen */
const PUSH = (aci = 'acilar[uzuv] || [0, 0, 0]', son = ' + "}"') => `parca.push(uzuv + ":{P:" + f3(YER[uzuv]) + ",R:" + f3(${aci})${son});`, EK = '(acilar[uzuv] ? ",F:1b" : "")', DONG = 'for (var uzuv in YER)', DONGA = 'for (var uzuv in acilar)';
const NBT = (dongu, bas = '{') => F('pozNbt(acilar)', 'var parca = [];', '', ...dongu, '', `return "${bas}Size:[0.6f,1.8f,0.6f],Poses:{" + parca.join(",") + "}}";`), NBTD = NBT(BL(DONG, PUSH())), NBTF = NBT(BL(DONG, PUSH(undefined, ` + ${EK} + "}"`)));
const PV = F('pozVer(v, acilar)', VERI, '', KOY, GIY), PVS = F('pozVer(v, acilar, sure)', VERI, '', KOY, CAN(), GIY), ARAC = [YERT, F3, NBTF, PVS], NPC = 'var npc = c.getSubject();';
// 1: ilk poz
const K1 = (dongu, aci = '{ right_arm: [-150, 0, 0] }') => ALT(NBT(dongu), F('main(c)', `pozVer(c.getSubject(), ${aci});`), HZ, YERT, F3, PV), B1 = K1(BL(DONGA, PUSH('acilar[uzuv]'))), C1 = K1(BL(DONG, PUSH()));
// 2: yumuşak geçiş
const NOT2 = '// Animation alanını burada ekle', MAIN2 = (aci = '{ right_arm: [-150, 0, 0] }', sure = ', 10') => F('main(c)', `pozVer(c.getSubject(), ${aci}${sure});`), K2 = (ic, ana = MAIN2()) => ALT(F('pozVer(v, acilar, sure)', VERI, '', KOY, ...ic, '', GIY), ana, HZ, YERT, F3, NBTD), B2 = K2(['', NOT2]), C2 = K2([CAN()]);
// 3: yürürken
const SAB = 'var sabit = acilar[uzuv] ? ",F:1b" : "";', K3 = (ic, bas) => ALT(NBT(BL(DONG, ...ic), bas), F('main(c)', 'pozVer(c.getSubject(), { right_arm: [-90, 0, 0] }, 8);'), HZ, YERT, F3, PVS), B3 = K3([PUSH()]), C3 = K3([SAB, '', PUSH(undefined, ' + sabit + "}"')]);
// 4: selam
const KARE = (t, sure, poz, ek = '') => `{ t: ${t}, sure: ${sure}, poz: ${poz}${ek} }`, TAB = (ad, l) => [`var ${ad} = [`, ...l.map((x, i) => `    ${x}${i < l.length - 1 ? ',' : ''}`), '];'], EL4 = 'right_arm: [-150, 0, 20]', BAS4 = 'head: [20, 0, 0]';
const OYNAT = (...ic) => F('oynat(c, v, kareler)', ...KAP('kareler.forEach(function (k)', ...KAP('c.scheduleScript(k.t, function (c2)', 'pozVer(v, k.poz, k.sure);', ...ic))), K4 = (l) => ALT(TAB('SELAM', l), OYNAT(), F('main(c)', 'oynat(c, c.getSubject(), SELAM);'), HZ, ...ARAC);
const S1 = KARE(0, 20, `{ ${EL4} }`), S2 = KARE(6, 10, '{}'), T1 = KARE(0, 8, `{ ${EL4} }`), T2 = KARE(10, 6, `{ ${EL4}, ${BAS4} }`), T3 = KARE(24, 10, '{}'), B4 = K4([S1, S2]), C4 = K4([T1, T2, T3]);
// 6: nefes
const AL6 = '{ sure: 25, poz: { body: [4, 0, 0], right_arm: [3, 0, 6], left_arm: [3, 0, -6] } }', VER6 = '{ sure: 25, poz: {} }', KUR6 = ['var k = NEFES[i % NEFES.length];', '', 'pozVer(npc, k.poz, k.sure);', ''], NOT6 = '// Bu kare bitince sıradakini çağır', SIRA6 = (t = 'k.sure', ic = 'nefes(c2, npc, i + 1);') => KAP(`c.scheduleScript(${t}, function (c2)`, ic), KILIT = (ad) => [`if (npc.getStates().has("${ad}")) return;`, '', `npc.getStates().setNumber("${ad}", 1);`];
const K6 = (l, son, bas = KUR6) => ALT(TAB('NEFES', l), F('nefes(c, npc, i)', ...bas, ...son), F('main(c)', NPC, '', ...KILIT('nefes'), 'nefes(c, npc, 0);'), HZ, ...ARAC), B6 = K6([AL6], [NOT6]), C6 = K6([AL6, VER6], SIRA6());
// 7: kılıç
const CEK = [KARE(0, 7, '{ right_arm: [-30, -45, 0], body: [0, 12, 0] }'), KARE(8, 6, '{ right_arm: [-95, 0, 0] }', ', is: "kilic"')], KILIC = F('kilic(c, v)', 'var k = v.getPosition();', '', 'v.setMainItem(mappet.createItem("minecraft:iron_sword"));', 'c.getWorld().playSound("minecraft:item.armor.equip_iron", k.x, k.y, k.z, 1, 1.2);');
const IS7 = 'if (k.is === "kilic") kilic(c2, v);', ANA7 = ['oynat(c, c.getSubject(), CEK);'], ESKI7 = [NPC, '', 'kilic(c, npc);', 'oynat(c, npc, CEK);'], K7 = (ic, ana = ANA7, tab = CEK) => ALT(TAB('CEK', tab), KILIC, OYNAT(...ic), F('main(c)', ...ana), HZ, ...ARAC), B7 = K7([], ESKI7), C7 = K7(['', IS7]);
// 8: doğru el
const KIM8 = ['var n = npc.getPosition();', 'var k = p.getPosition();'], A8 = 'var a = npc.getYaw() * Math.PI / 180;', YAN8 = 'var yan = (k.x - n.x) * -Math.cos(a) + (k.z - n.z) * -Math.sin(a);', DON8 = 'return yan > 0 ? "right_arm" : "left_arm";';
const K8 = (...ic) => ALT(F('hangiKol(npc, p)', ...ic), F('main(c)', NPC, 'var kol = hangiKol(npc, c.getObject());', 'var poz = {};', '', 'poz[kol] = [-150, 0, kol === "right_arm" ? 20 : -20];', '', 'pozVer(npc, poz, 8);', '', ...KAP('c.scheduleScript(25, function (c2)', 'pozVer(npc, {}, 10);')), HZ, ...ARAC), B8 = K8(...KIM8, '', 'return "right_arm";'), C8 = K8(...KIM8, A8, YAN8, '', DON8);
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 3: [B3, C3], 4: [B4, C4], 6: [B6, C6], 7: [B7, C7], 8: [B8, C8]};
// ---- Gösterilerin örnekleri ----
const KISI = (npc, ad, skin = npc, ek) => ({npc, x: 0.5, z: 3.2, ad, morph: `{Name:"blockbuster.fred",Skin:"b.a:fred/skins/${skin}.png"}`, ...ek}), O = (kisi, o = {}) => ({tetik: 'npc', kontrol: ['npcTik'], npcler: [kisi], ...o}), MUH = KISI('muhafiz', '§eMuhafız'), DEM = KISI('demirci', '§6Demirci'), TUC = KISI('tuccar', '§bTüccar'), COB = KISI('coban', '§aÇoban', 'koylu');
const OM = O(MUH), OMT = {taze: 'kod', ...OM}, KENDI = (skin, o) => ({gorus: 2, morph: `{Name:"blockbuster.fred",Skin:"b.a:fred/skins/${skin}.png"}`, kontrol: ['yuru'], yerler: [['İleri yürü', 0.5, 12.5], ['Geri yürü', 0.5, 0.5]], ...o}), O3 = KENDI('muhafiz'), O8 = O({...MUH, bak: false}, {kontrol: ['npcTik', 'yuru'], yerler: [['Bir yanına geç', 3.5, 2.2, 72], ['Öbür yanına geç', -2.5, 2.2, -72]]});
/** Kodda metnin geçtiği yer: "satır:metin" */
const AT = (kod, metin, n = 1) => { let k = -1; for (let i = 0; i < n; i++) k = kod.findIndex((x, j) => j > k && x.includes(metin)); if (k < 0) throw new Error('kodda yok: ' + metin); return `${k + 1}:${metin}`; }, NO = (kod, metin, n) => +AT(kod, metin, n).split(':')[0];
// Demirci: evet, hayır, dur
const EVET = 'head: [30, 0, 0]', HAYIR = 'head: [0, 40, 0]', DURSUN = 'right_arm: [-90, 0, 0]', D1 = ALT(F('main(c)', `pozVer(c.getSubject(), { ${EVET} });`), HZ, YERT, F3, NBTD, PV), OD = O(DEM);
// Tüccar müşteri çağırıyor
const CAG = '{ left_arm: [-150, 0, -20] }', D2 = ALT(F('main(c)', NPC, 'var veri = mappet.toNBT(npc.getMorph());', '', `veri.setCompound("CustomPose", mappet.createCompound(pozNbt(${CAG})));`, '', 'npc.setMorph(mappet.createMorph(veri));'), HZ, YERT, F3, NBTD), GEC2 = 'veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:40,Interp:0}"));', O2 = O(TUC, {taze: 'kod'});
// Meşaleyle yürüyen demirci
const D3 = ALT(NBT(BL(DONG, PUSH())), F('main(c)', 'pozVer(c.getSubject(), { right_arm: [-70, 0, 0] }, 8);'), HZ, YERT, F3, PVS), OY3 = KENDI('demirci', {elde: 'torch'}), SONU = ' + "}");', HEPS = ' + ",F:1b}");', TEK3 = ' + (uzuv === "right_arm" ? ",F:1b" : "") + "}");';
// Demirci: dur, ocak sıcak
const TB = (ad, l, ...ic) => ALT(TAB(ad, l), OYNAT(...ic)), D4 = ALT(TB('DUR', [KARE(0, 30, `{ ${DURSUN} }`), KARE(10, 6, `{ ${HAYIR} }`), KARE(30, 10, '{}')]), F('main(c)', 'oynat(c, c.getSubject(), DUR);'), HZ, ...ARAC);
// Uyuklayan çoban
const D6 = ALT(TAB('UYKU', ['{ sure: 30, poz: { head: [40, 0, 0] } }', '{ sure: 8, poz: {} }']), F('uyukla(c, npc, i)', 'var k = UYKU[i % UYKU.length];', '', 'pozVer(npc, k.poz, k.sure);'), F('main(c)', NPC, '', ...KILIT('uyku'), 'uyukla(c, npc, 0);'), HZ, ...ARAC), CAG6 = KAP('c.scheduleScript(k.sure, function (c2)', 'uyukla(c2, npc, i + 1);'), O6 = O(COB, {taze: 'kod'});
// Tüccar torbadan elma çıkarıyor
const ELMA = 'mappet.createItem("minecraft:apple")', D7 = (ana, ...ic) => ALT(TB('SUN', [KARE(0, 14, '{ right_arm: [25, -40, 0], body: [0, 20, 0] }'), KARE(16, 10, '{ right_arm: [-80, 0, 0] }', ', el: "minecraft:apple"')], ...ic), F('main(c)', NPC, '', ...ana, 'oynat(c, npc, SUN);'), HZ, ...ARAC), D7A = D7([`npc.setMainItem(${ELMA});`]), D7B = D7([]), EL7 = 'if (k.el) v.setMainItem(mappet.createItem(k.el));', O7 = O(TUC, {taze: 'kod'});
// Demirci: önümde mi, arkamda mı
const D8 = ALT(F('nerede(npc, p)', ...KIM8, A8, '', 'return "önümde";'), F('main(c)', NPC, 'var yer = nerede(npc, c.getObject());', '', 'c.getObject().send("§6Demirci: §fBiri " + yer + "!");', '', 'if (yer === "arkamda") pozVer(npc, { right_arm: [-170, 0, 25], left_arm: [-170, 0, -25] }, 4);'), HZ, ...ARAC), ILERI = 'var ileri = (k.x - n.x) * -Math.sin(a) + (k.z - n.z) * Math.cos(a);', O8D = O({...DEM, bak: false}, {kontrol: ['npcTik', 'yuru'], yerler: [['Yanından geç', 3, 4.2, 90], ['Arkasına geç', 0.5, 6.6, 180]]});
const DURDUR = (an, kod) => [[an, 'kod', F('main(c)', '')], [an, 'sohbet'], [an, 'kod', kod]];
// ---- Tahta: soldan sağa x azalır ----
const D_ = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; }, BOS = [...D_('air', -16, 64, -4, 16, 78, 24), ...D_('grass', -13, 63, -4, 13, 63, 18)];
const ZA = (an, k) => { if (typeof an === 'number') return an + k; const m = /^(@[^+]*?)(?:\+(\d+))?$/.exec(an), t = +(m[2] ?? 0) + k; return t ? `${m[1]}+${t}` : m[1]; };
/** Kukla sahnesi: arkada siyah perde, yanlarda kırmızı perde, üstte iplerin bağlandığı kiriş */
const TAVAN = 76, SAHNE = [...BOS, ...D_('wool', -9, 64, 10, 9, 78, 10, 9), ...D_('planks', -9, 64, 7, 9, 64, 9), ...[-9, -8, 8, 9].flatMap((x) => D_('wool', x, 65, 9, x, 78, 9, 14)), ...D_('planks', -7, TAVAN, 8, 7, TAVAN, 8)];
/** İpli kuklanın blokları. x: yana kayma; sag, sol: kolun açısı (0 aşağıda, 90 yanda, 150 havada); bas: 1 eğik; bacak: 0 iki ayak yerde, 1 ve 2 biri havada; civi: bağlı ipler; ip: false ipsiz */
const KUKLA = ({x = 0, sag = 0, sol = 0, bas = 0, bacak = 0, civi = '', ip = true} = {}) => {
  const m = new Map(), koy = (ad, i, y, r, z = 8) => m.set(`${i + x},${y},${z}`, [ad, i + x, y, z, ...(r === undefined ? [] : [r])]), kol = (s, a, ad) => { const t = a * Math.PI / 180; let e = [2, 70]; for (let r = 0; r <= 2.6; r += 0.4) { e = [2 + Math.round(r * Math.sin(t)), 70 - Math.round(r * Math.cos(t))]; koy('wool', s * e[0], e[1], 4); } koy('stained_hardened_clay', s * e[0], e[1], 0); if (ip) for (let y = Math.max(e[1], e[0] === 2 ? 70 : 0) + 1; y < TAVAN; y++) koy('fence', s * e[0], y); if (civi.includes(ad)) koy('gold_block', s * e[0], TAVAN); };
  for (const [i, k] of [[1, 1], [-1, 2]]) for (let y = bacak === k ? 66 : 65; y < 68; y++) koy('wool', i, y, y === (bacak === k ? 66 : 65) ? 15 : 11);
  for (let i = -1; i < 2; i++) for (let y = 68; y < 71; y++) koy('wool', i, y, i || y !== 69 ? 4 : 14);
  for (let i = -1; i < 2; i++) for (let y = 71; y < 74; y++) koy('stained_hardened_clay', i, y, 0);
  for (let i = -1; i < 2; i++) { koy('wool', i, 73, 1); if (bas) koy('wool', i, 72, 1); } for (const i of [-1, 1]) koy('wool', i, bas ? 71 : 72, 15); if (!bas) koy('wool', 0, 71, 14);
  if (ip) for (let y = 74; y < TAVAN; y++) koy('fence', 0, y); if (civi.includes('b')) koy('gold_block', 0, TAVAN);
  kol(1, sag, 'g'); kol(-1, sol, 'l');
  if (civi.includes('a')) for (const i of [1, -1]) koy('gold_block', i, TAVAN);
  return m;
};
/** Yere yığılmış kukla: yalnız sağ kol ipinde asılı kalır */
const YIGIN = () => { const m = new Map(), koy = (ad, x, y, r, z = 8) => m.set(`${x},${y},${z}`, [ad, x, y, z, ...(r === undefined ? [] : [r])]); for (const x of [-1, 0, 1]) for (const y of [65, 66]) koy('wool', x, y, 4); for (const x of [-4, -3, -2]) for (const y of [65, 66, 67]) koy('stained_hardened_clay', x, y, 0); for (const x of [-4, -3, -2]) koy('wool', x, 65, 1); koy('wool', -4, 67, 15); koy('wool', -2, 67, 15); koy('wool', 0, 67, 11); koy('wool', 1, 67, 11); koy('wool', 2, 65, 11); koy('wool', 3, 65, 11); koy('wool', -5, 65, 4); koy('wool', -6, 65, 4); for (const [x, y] of [[2, 70], [3, 71]]) koy('wool', x, y, 4); koy('stained_hardened_clay', 3, 72, 0); for (let y = 73; y < TAVAN; y++) koy('fence', 3, y); return m; };
/** [[zaman, kukla]] → yalnız değişen bloklar */
const OYNA3 = (kare) => { let o = new Map(); return kare.map(([an, k]) => { const y = k instanceof Map ? k : KUKLA(k), l = [...[...o.values()].filter(([, x, b, z]) => !y.has(`${x},${b},${z}`)).map(([, x, b, z]) => (b === TAVAN ? ['planks', x, b, z] : ['air', x, b, z])), ...y.values()]; o = y; return [an, l]; }); };
const ONDEN = [[0, 0.5, -1, 0, -1, 6.3]], TOP = (an, x, y, z, n = 14, d = 0.4, ad = 'happyVillager') => [an, ad, x, y, z, n, d, 0], OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, olcek: 0.62, ...o});
const TIYATRO = (kare, o = {}, x = 330, w = 1260, h = 700) => OYUN(x, 30, w, h, 'Kukla tiyatrosu', {bak: ONDEN, ...o, ek: [[0, SAHNE], ...OYNA3(kare)]});
/** Kol yavaşça bir açıdan ötekine: [zaman, durum] kareleri */
const DON = (an, ad, l, o = {}, ara = 5) => l.map((a, i) => [ZA(an, i * ara), {...o, [ad]: a}]);
const GENIS = (s) => { const b = '\u00a0'.repeat(Math.max(0, Math.round((1180 - s.length * 56) / 72))); return b + s + b; }, B = (y, yazi, r, an, son, punto = 130) => ({t: 'buyuk', x: 0, w: 1920, y, yazi: GENIS(yazi), punto, r, an, ...(son ? {son} : {})}), ALTA = (y, l, punto) => l.map(([yazi, r, an, son], i) => B(y, yazi, r, an, son ?? l[i + 1]?.[2], punto));
const KART = (x, y, w, yazi, r, an, son, punto = 60) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi].flat(), ...(son ? {son} : {})}), KAGIT = (x, y, w, baslik, isler, an, son, okuma) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(son ? {gizle: son} : {}), ...(okuma ? {okuma} : {})}), KUTU = (x, y, boy, ad, r, an, deger, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...o});
const KOYLU = (x, z, ad, o) => ({tur: 'villager', x, z, yon: 180, ad, ...o}), BEN = (x, z, ad, o) => ({tur: 'player', x, z, yon: 180, ad, ...o});
/** Dört koşucu: aynı yol, aynı süre, başka eğri. git: [zaman, yön] */
const EGRI = [(x) => x, (x) => x * x, (x) => 1 - (1 - x) ** 2, (x) => (x < 0.5 ? 2 * x * x : 1 - 2 * (1 - x) ** 2)], KOSU = (git, sure = 96, S = 4.5, E = -3.5) => EGRI.map((e, i) => [[0, S, 2.5 + i * 2], ...git.flatMap(([an, y]) => Array.from({length: 13}, (_, k) => { const q = e(k / 12); return [ZA(an, Math.round(k * sure / 12)), Math.round((y > 0 ? S + (E - S) * q : E + (S - E) * q) * 100) / 100, 2.5 + i * 2]; }))]);
/** Yerdeki iki ok: mavi onun sağına, kırmızı ondan sana (y: 1 sağında, -1 solunda) */
const MAVIOK = [...D_('wool', 1, 63, 7, 5, 63, 7, 11), ...D_('wool', 4, 63, 6, 4, 63, 8, 11), ...D_('wool', 3, 63, 5, 3, 63, 9, 11)];
const KIRMIZIOK = (y, tur = 'wool') => [[1, 5], [2, 4], [3, 3], [4, 2], [3, 2], [2, 2], [4, 3], [4, 4]].map(([x, z]) => [tur, x * y, 63, z, ...(tur === 'wool' ? [14] : [])]);
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z = '@0') => [[z, 'isaret', '$yer']], OY_ = (z) => [z, 'fare', 'oyun'], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], BAS = (z, npc = 'muhafiz') => [z, 'panelbas', 'npcTik/' + npc], CAL = (z) => [z, 'tikla', 'calistir'], IK = '    ', IK2 = '        ';
// ---- Denenecek yanlışlar ----
const IPU = [['ipucu']];
const C1P = (aci, son) => K1(BL(DONG, PUSH(aci, son))), C2A = (x, ic) => K2([x], ic), C3P = (...ic) => K3(ic), SABP = (s) => PUSH(undefined, s), S7K = (kare, ic = []) => K7(['', kare], ANA7, ic.length ? ic : undefined);
/** 8. adım: iki okun çarpımı */
const Y8 = (yan = YAN8, don = DON8, a = A8) => K8(...KIM8, a, yan, '', don);
const DENE = {
  1: [
    ['s1-bos', B1], ['s1-ifli', K1(BL(DONG, 'if (acilar[uzuv]) ' + PUSH('acilar[uzuv]')))], ['s1-aci', C1P('acilar[uzuv]')], ['s1-dis', C1P('acilar[uzuv]) || [0, 0, 0]').map((x) => x.replace('[0, 0, 0]) + "}"', '[0, 0, 0] + "}"'))], ['s1-harfsiz', C1P().map((x) => x.replace('f3(acilar[uzuv] || [0, 0, 0]) + "}"', '[" + (acilar[uzuv] || [0, 0, 0]) + "]}"').replace(',R:" + [', ',R:['))],
    ['s1-ters', C1P('[0, 0, 0] || acilar[uzuv]')], ['s1-elle', K1(BL(DONGA, PUSH('acilar[uzuv]')), '{ right_arm: [-150, 0, 0], left_arm: [0, 0, 0], head: [0, 0, 0], body: [0, 0, 0], anchor: [0, 0, 0], right_leg: [0, 0, 0], left_leg: [0, 0, 0] }')], ['s1-hepsi', C1P('acilar[uzuv] || [-150, 0, 0]')], ['s1-olcu', K1(BL(DONG, PUSH()), '{ right_arm: [-90, 0, 0] }')], ['s1-ipucu', IPU], ['s1-ipucu2', IPU],
    ['s1-dogru', K1(BL(DONG, 'var aci = acilar[uzuv];', '', 'if (!aci) aci = [0, 0, 0];', '', PUSH('aci')))],
  ],
  2: [
    ['s2-bos', B2], ['s2-ad', C2A(CAN('Animation:{Animates:1b,Duration:" + sure + ",Interp:3}'))], ['s2-icice', C2A(CAN('{Animation:{Animates:1b,Duration:" + sure + ",Interp:3}}'))], ['s2-metin', C2A('veri.setCompound("Animation", "{Animates:1b,Duration:" + sure + ",Interp:3}");')], ['s2-yazi', C2A('veri.setString("Animation", "{Animates:1b,Duration:" + sure + ",Interp:3}");')], ['s2-mappet', C2A(CAN().replace('mappet.', ''))],
    ['s2-sonra', ALT(F('pozVer(v, acilar, sure)', VERI, '', KOY, GIY, '', CAN()), C2.slice(C2.indexOf('function main(c)')))], ['s2-kucuk', C2A(CAN(undefined, 'animation'))], ['s2-acik', C2A(CAN('{Duration:" + sure + ",Interp:3}'))], ['s2-tirnak', C2A('veri.setCompound("Animation", mappet.createCompound("{Animates:1b,Duration:sure,Interp:3}"));')], ['s2-egri', C2A(CAN('{Animates:1b,Duration:" + sure + "}'))], ['s2-uzun', C2A(CAN(), MAIN2(undefined, ', 40'))], ['s2-kisa', C2A(CAN(), MAIN2(undefined, ', 2'))], ['s2-ipucu', IPU], ['s2-ipucu2', IPU],
    ['s2-dogru', K2(['', 'var gecis = "{Animates:1b,Duration:" + sure + ",Interp:3}";', '', 'veri.setCompound("Animation", mappet.createCompound(gecis));'])],
  ],
  3: [
    ['s3-bos', B3], ['s3-hepsi', C3P(PUSH(undefined, ' + ",F:1b}"'))], ['s3-disarida', K3([PUSH()], '{F:1b,')], ['s3-kapali', C3P(SAB, '', PUSH(undefined, ' + "}" + sabit'))], ['s3-virgul', C3P(SAB.replace(',F', 'F'), '', SABP(' + sabit + "}"'))], ['s3-ters', C3P('var sabit = acilar[uzuv] ? "" : ",F:1b";', '', SABP(' + sabit + "}"'))], ['s3-eklemedi', C3P(SAB, '', PUSH())], ['s3-has', C3P(SAB.replace('acilar[uzuv]', 'acilar.has(uzuv)'), '', SABP(' + sabit + "}"'))], ['s3-acik', C3P(PUSH(undefined, ' + sabit + "}"'))], ['s3-parantez', C3P(PUSH(undefined, ' + acilar[uzuv] ? ",F:1b" : "" + "}"'))], ['s3-ipucu', IPU], ['s3-ipucu2', IPU],
    ['s3-dogru', C3P(PUSH(undefined, ` + ${EK} + "}"`))],
  ],
  4: [
    ['s4-bos', B4], ['s4-virgul', C4.map((x) => (x.includes('t: 0') ? x.slice(0, -1) : x))], ['s4-kesik', K4([KARE(0, 20, `{ ${EL4} }`), KARE(10, 20, `{ ${EL4}, ${BAS4} }`), KARE(20, 10, '{}')])], ['s4-kolyok', K4([T1, KARE(10, 6, `{ ${BAS4} }`), T3])], ['s4-basyok', K4([T1, T3])], ['s4-donmuyor', K4([T1, T2])], ['s4-gec', K4([T1, T2, KARE(40, 10, '{}')])], ['s4-sifir', K4([KARE(0, 0, `{ ${EL4} }`), T2, T3])],
    ['s4-az', K4([T1, T2.replace('[20,', '[10,'), T3])], ['s4-alcak', K4([T1, T2, T3].map((x) => x.replace('-150', '-90')))], ['s4-arti', K4([T1, T2, T3].map((x) => x.replace('-150', '150')))], ['s4-baskesik', K4([T1, KARE(10, 20, `{ ${EL4}, ${BAS4} }`), KARE(18, 10, '{}')])], ['s4-hizli', K4([KARE(0, 3, `{ ${EL4} }`), T2, T3])], ['s4-basgeri', K4([T1, T2.replace('[20,', '[-20,'), T3])], ['s4-ipucu', IPU], ['s4-ipucu2', IPU],
    ['s4-dogru', K4([KARE(0, 10, `{ ${EL4} }`), KARE(12, 8, `{ ${EL4}, ${BAS4} }`), KARE(28, 12, '{}')])],
  ],
  5: [['s5-tick', 1], ['s5-dur', 2], ['s5-ipucu', IPU], ['s5-dogru', 0]],
  6: [
    ['s6-bos', B6], ['s6-virgul', C6.map((x) => (x === '    ' + AL6 + ',' ? x.slice(0, -1) : x))], ['s6-tekkare', K6([AL6], SIRA6())], ['s6-cagirmadi', K6([AL6, VER6], [NOT6])], ['s6-hemen', K6([AL6, VER6], ['c.scheduleScript(k.sure, nefes(c, npc, i + 1));'])], ['s6-dogrudan', K6([AL6, VER6], ['nefes(c, npc, i + 1);'])], ['s6-ayni', K6([AL6, VER6], SIRA6(undefined, 'nefes(c2, npc, i);'))], ['s6-artir', K6([AL6, VER6], SIRA6(undefined, 'nefes(c2, npc, i++);'))], ['s6-npcyok', K6([AL6, VER6], SIRA6(undefined, 'nefes(c2, i + 1);'))],
    ['s6-kisa', K6([AL6, '{ sure: 1, poz: {} }'], SIRA6())], ['s6-erken', K6([AL6, VER6], SIRA6('5'))], ['s6-saniye', K6([AL6, VER6], SIRA6('k.sure * 20'))], ['s6-tablo', K6([AL6, VER6], SIRA6('NEFES.sure'))], ['s6-numara', K6([AL6, VER6], SIRA6(undefined, 'nefes(c2, npc);'))], ['s6-suresiz', K6([AL6, '{ poz: {} }'], SIRA6())], ['s6-yavas', K6([AL6, '{ sure: 60, poz: {} }'], SIRA6())], ['s6-ipucu', IPU], ['s6-ipucu2', IPU],
    ['s6-dogru', K6([AL6, VER6], ['var sonraki = i + 1;', '', ...SIRA6('k.sure', 'nefes(c2, npc, sonraki);')])],
  ],
  7: [
    ['s7-bos', B7], ['s7-ikisi', K7(['', IS7], ESKI7)], ['s7-herkare', S7K('kilic(c2, v);')], ['s7-disarida', ALT(TAB('CEK', CEK), KILIC, F('oynat(c, v, kareler)', ...KAP('kareler.forEach(function (k)', ...KAP('c.scheduleScript(k.t, function (c2)', 'pozVer(v, k.poz, k.sure);'), '', 'if (k.is === "kilic") kilic(c, v);')), F('main(c)', ...ANA7), HZ, ...ARAC)], ['s7-silindi', K7([])], ['s7-esittir', S7K('if (k.is = "kilic") kilic(c2, v);')], ['s7-tirnak', S7K('if (k.is === kilic) kilic(c2, v);')], ['s7-ad', S7K('if (k.is === "kılıç") kilic(c2, v);')],
    ['s7-npc', S7K('if (k.is === "kilic") kilic(c2, npc);')], ['s7-ses', ALT(TAB('CEK', CEK), F('kilic(c, v)', 'v.setMainItem(mappet.createItem("minecraft:iron_sword"));'), OYNAT('', IS7), F('main(c)', NPC, 'var k = npc.getPosition();', '', 'c.getWorld().playSound("minecraft:item.armor.equip_iron", k.x, k.y, k.z, 1, 1.2);', 'oynat(c, npc, CEK);'), HZ, ...ARAC)], ['s7-gec', K7([], [NPC, '', 'oynat(c, npc, CEK);', 'c.scheduleScript(20, function (c2) { kilic(c2, npc); });'])], ['s7-cagirmadi', S7K('if (k.is === "kilic") kilic;')], ['s7-hangi', S7K('if (is === "kilic") kilic(c2, v);')], ['s7-bilgisiz', S7K('if (k.is === "kilic") kilic();')], ['s7-ipucu', IPU], ['s7-ipucu2', IPU],
    ['s7-dogru', S7K('if (k.is) kilic(c2, v);')],
  ],
  8: [
    ['s8-bos', B8], ['s8-iks', K8(...KIM8, '', 'return k.x > n.x ? "right_arm" : "left_arm";')], ['s8-radyan', Y8(undefined, undefined, 'var a = npc.getYaw();')], ['s8-ters', Y8('var yan = (n.x - k.x) * -Math.cos(a) + (n.z - k.z) * -Math.sin(a);')], ['s8-kollar', Y8(undefined, 'return yan > 0 ? "left_arm" : "right_arm";')], ['s8-eksisiz', Y8('var yan = (k.x - n.x) * Math.cos(a) + (k.z - n.z) * Math.sin(a);')], ['s8-ileri', Y8('var yan = (k.x - n.x) * -Math.sin(a) + (k.z - n.z) * Math.cos(a);')], ['s8-cikarma', Y8('var yan = (k.x - n.x) * -Math.cos(a) - (k.z - n.z) * -Math.sin(a);')],
    ['s8-hesap', Y8('var yan = (k.x - n.x) * -Math.cos(a) + (k.z - n.z) * Math.sin(a);')], ['s8-oyuncu', Y8(undefined, undefined, A8.replace('npc', 'p'))], ['s8-donmedi', Y8(undefined, 'yan > 0 ? "right_arm" : "left_arm";')], ['s8-tirnak', Y8(undefined, 'return yan > 0 ? right_arm : left_arm;')], ['s8-hepsag', Y8(undefined, 'return "right_arm";')], ['s8-hepsol', K8(...KIM8, '', 'return "left_arm";')], ['s8-carpma', Y8('var yan = (k.x - n.x) - Math.cos(a) + (k.z - n.z) - Math.sin(a);')], ['s8-aci', Y8(undefined, undefined, '')], ['s8-ipucu', IPU], ['s8-ipucu2', IPU],
    ['s8-dogru', K8(...KIM8, A8, 'var sagX = -Math.cos(a);', 'var sagZ = -Math.sin(a);', 'var yan = (k.x - n.x) * sagX + (k.z - n.z) * sagZ;', '', ...BL('if (yan > 0)', 'return "right_arm";'), '', 'return "left_arm";')],
  ],
};

export default ders(oku({
  slug: 'poz-ve-animasyon', no: 111, seviye: 'zor', baslik: 'Poz ve animasyon',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 4, kod: C4, ortam: OM, duzen: 'oyun', on: 0.9, art: 0.8, c: [
      'Bu muhafız bütün gün kazık gibi durur. Selam verelim, bakalım ne yapacak.',
      ['El kalktı, baş eğildi, el indi! Bu selamı üç satırlık bir tablo oynattı.', null, 0.9],
    ], i: [OY_('@0:muhafız'), BAS('@0:selam'), OY_('@0:bakalım'), ['@1:indi', 'kutla', 'oyun'], BAS('@1:üç')]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 7, kod: C7, ortam: OM, duzen: 'oyun', on: 0.5, art: 0.9, c: [
      'Şimdi bir gürültü duydu. Eli beline gitti, kılıç çıktı!',
      'Ses de onunla geldi. Hepsini bugün sen oynatacaksın.',
    ], i: [BAS('@0:gürültü'), OY_('@0:eli'), ['@0:kılıç', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: D1, ortam: OD, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste köylünün boyunu, rengini değiştirdin. Kolları ise hep kendi bildiğini yaptı.',
      'Bugün onları sen döndüreceksin. Poz vereceksin, yumuşak geçeceksin, selamı tabloya yazacak, kılıcı tam anında çekeceksin.',
    ], perde: {gorsel: GIRIS(111, 'Zor', 'Poz ve animasyon', [['Kola ve başa poz ver', '@1:poz'], ['Pozlar arasında yumuşak geç', '@1:yumuşak'], ['Selamı tabloya yaz', '@1:selamı'], ['Kılıcı tam anında çek', '@1:kılıcı']])}},
    // ---- 1: ilk poz ----
    {ad: 'kukla', kisim: 'anlat', bolum: 'İpli kukla', gosteri: true, adim: 1, kod: D1, ortam: OD, duzen: 'tahta', on: 0.5, art: 1, c: [
      'İpli bir kukla düşün. Bu ipi çekersin, kolu kalkar. Öbürünü çekersin, öbür kolu. Ortadakini bırak, başı eğilir.',
      'Blockbuster modelleri de böyledir. Baş, gövde, kollar, bacaklar. Her uzvun bir yeri, bir de açısı vardır.',
      'Kukla durursa poz olur. Pozları art arda geçersen canlanır!',
    ], perde: {gorsel: [
      TIYATRO([[0, {}], ...DON('@0:çekersin', 'sag', [40, 80, 120, 150]), ...DON('@0:çekersin#2', 'sol', [40, 80, 120, 150], {sag: 150}), ['@0:başı', {sag: 150, sol: 150, bas: 1}], ['@1', {sag: 20, sol: 20}], ['@1:baş', {bas: 1}], ['@1:gövde', {}], ['@1:kollar', {sag: 90, sol: 90}], ['@1:bacaklar', {bacak: 1}], ['@2', {sag: 90, sol: 30}],
        ...[[150, 40, 1], [90, 90, 2], [40, 150, 1], [90, 90, 2], [150, 40, 1], [90, 90, 2], [40, 150, 1], [150, 150, 0]].map(([a, b, c], i) => [ZA('@2:pozları', i * 9), {sag: a, sol: b, bacak: c}])], {parcacik: [TOP('@2:canlanır', 0.5, 73, 7, 30, 2)]}),
      ...ALTA(780, [['Bu ipi çek', 'mavi', 8], ['Öbür kolu', 'mavi', '@0:öbürünü'], ['Baş eğildi', 'sari', '@0:ortadakini'], ['Her uzuv: yeri ve açısı', 'yesil', '@1'], ['Durursa poz', 'mavi', '@2'], ['Art arda: animasyon', 'pembe', '@2:pozları']], 130),
    ]}},
    {ad: 'evet', gosteri: true, adim: 1, kod: D1, ortam: OD, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Demircinin başına üç açı yazdım. İlk sayı öne eğer. Otuz derece, tıklıyorum. Evet diyor!',
      ['İkinci sayı sağa sola döndürür. Bu kez hayır diyor.', null, 0.2],
      ['Kolda eksi sayı, öne ve yukarı kaldırır. Eksi doksan. Dur, ocak sıcak!', null, 0.2],
    ], i: [['@0:başına', 'fare', AT(D1, 'head: [30')], ['@0:ilk', 'isaret', AT(D1, '30'), '@0:tıklıyorum'], BAS('@0:tıklıyorum', 'demirci'), OY_('@0:evet'), ['@1:sağa', 'degistir', NO(D1, EVET), '[30, 0, 0]', '[0, 40, 0]'], BAS('@1:kez', 'demirci'), OY_('@1:hayır'), ['@2:eksi', 'degistir', NO(D1, EVET), HAYIR, DURSUN], BAS('@2:doksan', 'demirci'), OY_('@2:ocak')]},
    {ad: 'ipler', gosteri: true, adim: 1, kod: D1, ortam: OD, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Bir tuzak var. Yeni pozda bütün ipler senin elindedir. Yalnız kolun ipini tutarsan, ötekileri bırakırsın.',
      'Yığıldı kaldı! Yazmadığın uzuv, ayaktaki yerini unutur, sıfır noktasına düşer.',
      'O yüzden her uzvu yazarız. Dönmeyenin açısı sıfırdır, ama yeri yine yazar.',
    ], perde: {gorsel: [
      TIYATRO([[0, {}], ...DON('@0:kolun', 'sag', [50, 100, 150]), ['@0:bırakırsın', YIGIN()], ['@2', {sag: 150}], ['@2:açısı', {sag: 150, sol: 0}]], {parcacik: [TOP('@0:bırakırsın', 0.5, 66, 7, 40, 1.6, 'cloud'), TOP('@2', 0.5, 70, 7, 24, 1.6)], bak: [[0, 1, -1, 0, -1, 6.3]]}, 290, 900),
      KAGIT(1210, 90, 400, 'Poz', [['Sağ kol', '@0:kolun']], 8, '@2-6'), KAGIT(1210, 90, 400, 'Poz', [['Sağ kol', '@2'], ['Sol kol: 0', '@2:her'], ['Baş: 0', '@2:uzvu'], ['Gövde: 0', '@2:yazarız'], ['Bacaklar: 0', '@2:dönmeyenin']], '@2'),
      ...ALTA(780, [['Bütün ipler sende', 'mavi', 8], ['Yalnız birini tuttun', 'sari', '@0:yalnız'], ['Ötekiler düştü', 'pembe', '@0:bırakırsın'], ['Yazmadığın: 0, 0, 0', 'pembe', '@1:yazmadığın'], ['Her uzvu yaz', 'yesil', '@2']], 130),
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Muhafıza tıkla, dağıldığını gör. Döngü yalnız verdiğin kolu yazıyor. Yer tablosundaki her uzvu yazsın, açısı verilmeyen sıfır olsun.',
    ], i: [OY_('@0:muhafıza'), ['@0:döngü', 'fare', AT(B1, DONGA)], ['@0:döngü', 'isaret', AT(B1, DONGA)], GOR('@0:açısı')]},
    // ---- 2: yumuşak geçiş ----
    {ad: 'robot', bolum: 'Yumuşak geç', gosteri: true, adim: 2, kod: D2, ortam: O2, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Tüccar müşteri çağıracak. Tıklıyorum. Pat, kolu bir anda havada. Robot gibi!',
      ['Aradaki yolu oyuna bırakıyorum. Animasyon açık, süre kırk tick, eğri sıfır.', null, 0.2],
      ['Tıkladım. Artık yolu görüyoruz, ama hep aynı hızda. Vinç gibi kalkıyor.', null, 0.2],
    ], i: [OY_('@0:tüccar'), BAS('@0:tıklıyorum', 'tuccar'), OY_('@0:kolu'), ['@1:oyuna', 'ekle', NO(D2, 'CustomPose'), IK + GEC2], ['@1:süre', 'isaret', `${NO(D2, 'CustomPose') + 1}:veri.setCompound("Animation"`, '@1!'], BAS('@2', 'tuccar'), OY_('@2:yolu')]},
    {ad: 'kosu', gosteri: true, adim: 2, kod: D2, ortam: O2, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Eğri, yolun nasıl alınacağıdır. Dördü aynı anda çıkar, aynı anda varır. Sıfır hep aynı hızda gider.',
      'Bir, yavaş başlar, hızla çarpar. Vuruş böyledir. İki tersi, fırlar ve yavaşlar.',
      'Üç ise yavaş kalkar, yavaş durur. Selam da nefes de böyledir.',
    ], perde: {gorsel: [
      OYUN(290, 80, 880, 650, 'Koşu pisti', {bak: [[0, 0.5, -1.4, 0, 27, 4.4]], ek: [[0, [...BOS, ...[2, 4, 6, 8].flatMap((z) => D_('sand', -4, 63, z, 4, 63, z)), ...[-5, 5].flatMap((x) => D_('wool', x, 63, 1, x, 63, 9, 0))]]], canlilar: KOSU([['@0:aynı', 1], ['@1', -1], ['@2', 1]]).map((yol, i) => ({tur: ['chicken', 'pig', 'wolf', 'villager'][i], x: yol[0][1], z: yol[0][2], yon: 180, yol})), parcacik: [TOP('@1:çarpar+20', 4.6, 64.6, 4.5, 20, 0.4, 'cloud'), TOP('@2:durur+14', -3.6, 65, 8.5, 14, 0.5)]}),
      ...[['0: tavuk', 'mavi'], ['1: domuz', 'pembe'], ['2: kurt', 'sari'], ['3: köylü', 'yesil']].map(([y, k], i) => KART(1205, 100 + i * 158, 385, y, k, 8 + i * 5, undefined, 56)),
      ...ALTA(790, [['Aynı yol, aynı süre', 'mavi', 8], ['0: hep aynı hız', 'mavi', '@0:sıfır'], ['1: vuruş gibi', 'pembe', '@1'], ['2: fırlar, yavaşlar', 'sari', '@1:iki'], ['3: selam ve nefes', 'yesil', '@2']], 124),
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: ['Sıra sende. Muhafızın eli de pat diye kalkıyor. Verisine geçiş alanını ekle. Süre kutudan gelsin, eğri üç olsun. Biçimi görev kutusunda.'], i: [OY_('@0:muhafızın'), ['@0:verisine', 'fare', AT(B2, NOT2)], ['@0:verisine', 'isaret', AT(B2, NOT2)], GOR('@0:biçimi')]},
    // ---- 3: sabit uzuv ----
    {ad: 'civi', bolum: 'İpi çiviye bağla', gosteri: true, adim: 3, kod: D3, ortam: OY3, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Kuklayı yürütürsen havadaki kolu da oynar. Oyun da yürürken kolları sallar, pozunun üstüne ekler.',
      'O kolun ipini bir çiviye bağla. Kol artık kımıldamaz, bacaklar yine serbest.',
      'Peki hepsini bağlarsan? Kukla yürüyemez, buz üstünde kayar gibi gider!',
    ], perde: {gorsel: [
      TIYATRO([[0, {x: 4, sag: 90}], ...Array.from({length: 16}, (_, i) => [ZA('@0:yürütürsen', i * 11), {x: 4 - Math.floor(i / 2), sag: [90, 50, 20, 60][i % 4], sol: [0, 30, 40, 10][i % 4], bacak: 1 + i % 2}]), ['@1', {x: 4, sag: 90}], ['@1:çiviye', {x: 4, sag: 90, civi: 'g'}], ...Array.from({length: 12}, (_, i) => [ZA('@1:kol', i * 11), {x: 4 - Math.floor(i * 0.7), sag: 90, sol: [0, 30, 40, 10][i % 4], bacak: 1 + i % 2, civi: 'g'}]), ['@2', {x: 4, sag: 90, civi: 'glba'}], ...Array.from({length: 9}, (_, i) => [ZA('@2:yürüyemez', i * 9), {x: 4 - i, sag: 90, civi: 'glba'}])], {parcacik: [TOP('@1:çiviye', 8.5, 76, 7.4, 16, 0.4)]}),
      ...ALTA(780, [['Yürüyünce kol da oynar', 'mavi', 8], ['Pozunun üstüne eklenir', 'sari', '@0:oyun'], ['Kolun ipi çivide', 'yesil', '@1'], ['Bacaklar serbest', 'yesil', '@1:bacaklar'], ['Hepsi çivide: kayıyor', 'pembe', '@2']], 130),
    ]}},
    {ad: 'mesale', gosteri: true, adim: 3, kod: D3, ortam: OY3, duzen: 'esit', on: 0.5, art: 1.4, c: [
      'Elimde meşale, kolum önde. Yürüyorum. Bak, kolum sallanıp duruyor!',
      ['Her uzvun sonuna F bir ekliyorum, bu çividir.', null, 0.6],
      ['Yürüyorum. Kolum durdu, ama bacaklarım da! Buzda kayıyorum.', null, 0.2],
      ['O zaman yalnız sağ kola ekleyeyim.', null, 0.4],
      ['İşte oldu! Ateş yerinde, bacaklar serbest.', null, 0.2],
    ], i: [CAL('@0:meşale'), ['@0:yürüyorum', 'panelbas', 'yer/0'], OY_('@0:bak'), ['@1:sonuna', 'degistir', NO(D3, 'parca.push'), SONU, HEPS], CAL('@1:çividir'), ['@2', 'panelbas', 'yer/1'], OY_('@2:kolum'), ['@3:yalnız', 'degistir', NO(D3, 'parca.push'), HEPS, TEK3], CAL('@3:ekleyeyim'), ['@4', 'panelbas', 'yer/0'], OY_('@4:ateş')]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: ['Sıra sende. Bu kez kolun adını yazma. Hangi uzva açı verildiyse çivi ona çakılsın, ötekiler serbest kalsın. Sonra yürü ve koluna bak.'], i: [['@0:hangi', 'fare', AT(B3, 'parca.push')], ['@0:hangi', 'isaret', AT(B3, 'parca.push(uzuv')], ['@0:yürü', 'fare', 'panel:yer/0']]},
    // ---- 4: selam tablosu ----
    {ad: 'usta', bolum: 'Usta çizer, çırak doldurur', gosteri: true, adim: 4, kod: D4, ortam: OD, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Çizgi filmde usta yalnız önemli resimleri çizer, aradakileri çırak doldurur. Usta sensin, çırak da oyun.',
      'Senin çizdiğin, anahtar karedir. Hangi tickte başlar, kaç tick sürer, hangi poza gider?',
      'Kalkış yirmi tick, ama iniş altıda başlıyor. Kol yarı yoldan döner! Bir kare, sonraki başlamadan bitmeli.',
    ], perde: {gorsel: [
      TIYATRO([[0, {}], ['@0:usta', {sag: 150}], ['@0:resimleri', {sag: 150, bas: 1}], ['@0:çizer', {}], ...DON('@0:aradakileri', 'sag', [20, 45, 70, 95, 120, 150], {}, 7), ['@1', {}], ...DON('@1:anahtar', 'sag', [30, 70, 110, 150]), ['@2', {}], ...DON('@2:kalkış', 'sag', [15, 30, 45], {}, 12), ...DON('@2:yarı', 'sag', [25, 0], {}, 6), ...DON('@2:bir', 'sag', [40, 80, 120, 150], {}, 6), ...DON('@2:bitmeli', 'sag', [90, 30, 0], {sag: 0}, 8)], {bak: [[0, 0.5, 0.5, 0, -1, 6.6]], parcacik: [TOP('@2:yarı', 4, 70, 7, 12, 0.5, 'angryVillager')]}, 330, 1260, 540),
      ...ALTA(640, [['Usta: önemli resimler', 'mavi', 8, '@0:aradakileri'], ['Çırak: aradakiler', 'yesil', '@0:aradakileri', '@1']], 130),
      {t: 'parcali', x: 330, y: 610, w: 1260, punto: 58, gir: '@1', goster: '@1', gizle: '@2-6', parcalar: [['{ '], ['t: 0', 'ne zaman', '@1:başlar', 'sari'], [', '], ['sure: 8', 'kaç tick', '@1:sürer', 'yesil'], [', '], ['poz: {...}', 'hangi poz', '@1:poza', 'pembe'], [' }']]},
      KART(330, 600, 1000, 'Kalk: 20 tick', 'mavi', '@2', '@2:bir-4', 64), KART(630, 760, 640, 'İn: 6. tickte', 'pembe', '@2:iniş', '@2:bir-4', 64), KART(330, 600, 480, 'Kalk: 8', 'yesil', '@2:bir', undefined, 64), KART(850, 760, 640, 'İn: 10. tickte', 'yesil', '@2:sonraki', undefined, 64),
    ]}},
    {ad: 'dur', gosteri: true, adim: 4, kod: D4, ortam: {...OD, sira: 2}, duzen: 'esit', on: 0.5, art: 1.3, c: [
      'Demirci kolunu uzatıp başını çevirecek, yani dur diyecek. Tıklıyorum.',
      ['Kol daha uzanmadan indi! İlk kare otuz tick sürüyor, ikincisi onda başlıyor. Sekiz yapıyorum.', null, 0.5],
      ['Bu kez uzandı. Ama başını çevirirken kol yine düştü! Çünkü her kare tam bir pozdur, yazmadığın iner.', null, 0.3],
      ['İkinci kareye kolu da yazıyorum.', null, 0.2],
      ['Tıkladım. İşte, dur dedi!', null, 0.1],
    ], i: [['@0:uzatıp', 'fare', AT(D4, DURSUN)], ['@0:çevirecek', 'fare', AT(D4, HAYIR)], BAS('@0:tıklıyorum', 'demirci'), OY_('@0:tıklıyorum+26'), ['@1:otuz', 'fare', AT(D4, 'sure: 30')], ['@1:onda', 'fare', AT(D4, 't: 10')], ['@1:sekiz', 'degistir', NO(D4, 'sure: 30'), 'sure: 30', 'sure: 8'], BAS('@2', 'demirci'), OY_('@2:uzandı'), ['@2:yazmadığın', 'isaret', AT(D4, HAYIR), '@3'], ['@3:kolu', 'arasina', NO(D4, HAYIR), HAYIR, DURSUN + ', '], BAS('@4', 'demirci'), OY_('@4:işte'), ['@4:dedi', 'kutla', 'oyun']]},
    {ad: 'dokun', gosteri: true, adim: 4, kod: B4, ortam: OM, duzen: 'kod', c: ['Muhafızın selamında da aynı kusur var. Hangi karenin süresi, sonraki kare gelmeden dolmuyor? Üstüne dokun.'], i: [['@0', 'fare', AT(B4, 'var SELAM')]],
      dokun: {dogru: [AT(B4, '{ t: 0, sure: 20')], yakin: [AT(B4, '{ t: 6, sure: 10')], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: ['Sıra sende. Üç kare yaz. El tam kalksın. El havadayken baş yirmi derece eğilsin. Kırk tick dolmadan her şey ilk haline dönsün.'], i: [['@0:kare', 'fare', AT(B4, 't: 0')], ['@0:kalksın', 'isaret', AT(B4, 'sure: 20')], GOR('@0:baş'), ['@0:ilk', 'fare', AT(B4, 't: 6')]]},
    // ---- 5: döngünün iki ucu ----
    {ad: 'soru', bolum: 'Başa sararken', soru: 5, duzen: 'soru', on: 0.4, c: ['Muhafız nöbette hiç durmadan nefes alacak. Hareket bitince başa sarıyor. Sence ilk pozla son poz neden aynı olmalı?']},
    // ---- 6: nefes ----
    {ad: 'nobet', bolum: 'Nöbette nefes', gosteri: true, adim: 6, kod: D6, ortam: O6, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Nefes iki karedir. Göğüs kalkar, iner, yeniden kalkar.',
      'Nöbet değişimi gibi. Süresi dolan, sıradakini uyandırır. O da ötekini. Kimse uyandırmazsa nöbet biter.',
      'Sıra numarası hep büyür, ama kare iki tane. Yüzde işareti bölümden kalanı verir. İki yeniden sıfır olur, üç de bir.',
    ], perde: {gorsel: [
      OYUN(290, 80, 880, 650, 'Nöbet yeri', {saat: 12200, bak: [[0, 0.5, 1.1, 0, 6, 2.1]], ek: [[0, [...BOS, ...D_('stonebrick', -6, 64, 8, 7, 68, 8), ...[-6, -4, -2, 0, 2, 4, 6].map((x) => ['stonebrick', x, 69, 8]), ...D_('wool', 1, 64, 3, 2, 64, 3, 11), ...D_('wool', -2, 64, 3, -1, 64, 3, 14), ['glowstone', 4, 66, 7], ['glowstone', -4, 66, 7]]]],
        canlilar: (() => { const S = [[0, 0], ['@0:iner', 1], ['@0:kalkar#2', 0], ['@1:uyandırır', 1], ['@1:ötekini', 0], ['@1:kimse', 2], ['@2', 0], ['@2:büyür', 1], ['@2:iki#2', 0], ['@2:üç', 1]], X = [2, -1], Y = ['Kalk', 'İn']; return S.flatMap(([an, k], i) => X.map((x, j) => ({tur: 'player', x, z: 4.6, yon: 180, bas: an, ...(S[i + 1] ? {bit: S[i + 1][0]} : {}), ...(j === k ? {ad: Y[j], el: 'iron_sword', salla: [an, ZA(an, 10)]} : {ad: 'Zzz', y: 63.1})}))); })(), parcacik: [...['@0:iner', '@1:uyandırır', '@2:büyür', '@2:üç'].map((z) => TOP(z, -1, 66.2, 4.4, 12, 0.4)), ...['@0:kalkar#2', '@1:ötekini', '@2', '@2:iki#2'].map((z) => TOP(z, 2, 66.2, 4.4, 12, 0.4))]}),
      KART(1205, 150, 385, '0: kalk', 'mavi', 8, '@2-6', 60), KART(1205, 340, 385, '1: in', 'pembe', 13, '@2-6', 60), KUTU(1270, 0, 240, 'i', 'mavi', '@2', [['@2', '0'], ['@2:büyür', '1'], ['@2:iki#2', '2'], ['@2:üç', '3']]), KUTU(1270, 385, 240, 'i % 2', 'yesil', '@2:yüzde', [['@2:yüzde', '1'], ['@2:sıfır', '0'], ['@2:üç', '1']]),
      ...ALTA(790, [['İki kare: kalk, in', 'mavi', 8], ['Süresi dolan uyandırır', 'sari', '@1'], ['Uyandıran yok: biter', 'pembe', '@1:kimse'], ['Sıra büyür, kare iki', 'mavi', '@2'], ['Kalan: hep 0 ya da 1', 'yesil', '@2:yüzde']], 124),
    ]}},
    {ad: 'uyku', gosteri: true, adim: 6, kod: D6, ortam: O6, duzen: 'esit', on: 0.5, art: 1, c: [
      'Çoban nöbette uyukluyor. Başı ağır ağır düşecek, birden kalkacak. Tıklıyorum.',
      ['Düştü, kaldı. Uyudu gitti! Çünkü ikinci kareyi çağıran yok.', null, 1.2],
      ['Karenin süresi kadar bekliyorum. Sonra fonksiyon, sonraki numarayla kendini çağırıyor.', null, 0.2],
      ['Tıkladım. Düşüyor, kalktı! Yine düşüyor. Çoban, koyunlar kaçıyor!', null, 0.2],
    ], i: [['@0:ağır', 'fare', AT(D6, 'sure: 30')], ['@0:birden', 'fare', AT(D6, 'sure: 8')], BAS('@0:tıklıyorum', 'coban'), OY_('@1:düştü'), ['@1:çağıran', 'fare', AT(D6, 'pozVer(npc, k.poz')], ['@2:süresi', 'ekle', NO(D6, 'pozVer(npc, k.poz'), '\n' + IC(CAG6).join('\n')], ['@2:numarayla', 'isaret', `${NO(D6, 'pozVer(npc, k.poz') + 4}:i + 1`, '@3'], BAS('@3', 'coban'), OY_('@3:düşüyor'), ...DURDUR('@3!+20', D6)]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Tabloda yalnız nefes alma var. Altına verme karesini ekle, yirmi beş tick, boş poz.',
      'Sonra kare bitince sıradakini çağır. Defterdeki kayıt hazır, iki tıklamada iki nefes başlamasın diye.',
    ], i: [['@0:tabloda', 'fare', AT(B6, 'sure: 25')], ['@0:altına', 'isaret', AT(B6, '{ sure: 25'), '@1'], ['@1:sıradakini', 'fare', AT(B6, NOT6)], ['@1:sıradakini', 'isaret', AT(B6, NOT6)], ['@1:defterdeki', 'fare', AT(B6, 'if (npc.getStates()')]]},
    // ---- 7: kılıcın anı ----
    {ad: 'sihir', bolum: 'Kılıcı tam anında çek', gosteri: true, adim: 7, kod: D7A, ortam: O7, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Sihirbaz elini şapkaya sokar, tavuğu çıkarır. Alkış! Ama tavuk, el daha şapkaya varmadan görünse?',
      'Numara bozulurdu. Eşya, ses, parçacık, hepsi tek ana bağlıdır.',
      'O an tabloda yazıyor, bir karenin başlangıcı. İşi o karenin yanına koy, süreyle birlikte kaysın.',
    ], perde: {gorsel: [
      OYUN(330, 30, 1260, 700, 'Sihirbaz', {bak: [[0, 0.4, 1.4, 0, 3, 2.3]], ek: [[0, [...BOS, ...D_('wool', -7, 63, 3, 7, 63, 9, 14), ...D_('wool', -7, 64, 9, 7, 70, 9, 10), ['planks', 0, 64, 5], ['wool', 0, 65, 5, 15]]]], canlilar: [KOYLU(1.75, 5.4, 'Sihirbaz', {yon: 215, salla: ['@0:elini', '@0:şapkaya', '@0:çıkarır', '@1:eşya', '@1:ses', '@2:başlangıcı', '@2:işi']}), {tur: 'chicken', x: 0.5, z: 5.5, y: 66, yon: 180, bas: '@0:çıkarır', bit: '@0:ama'}, {tur: 'chicken', x: 0.5, z: 5.5, y: 66, yon: 180, bas: '@0:tavuk', bit: '@1'}, {tur: 'chicken', x: 0.5, z: 5.5, y: 66, yon: 180, bas: '@2:başlangıcı'}, {tur: 'villager', x: -2.1, z: 5, yon: 130, ad: 'Seyirci', unlem: '@0:görünse', bit: '@1'}, {tur: 'villager', x: -2.1, z: 5, yon: 130, ad: 'Seyirci', bas: '@1', salla: ['@2:başlangıcı', '@2:başlangıcı+12', '@2:işi']}],
        parcacik: [TOP('@0:çıkarır', 0.5, 66.6, 5.2, 24, 0.5, 'cloud'), TOP('@0:alkış', 0.5, 67, 5, 24, 1), TOP('@2:başlangıcı', 0.5, 66.6, 5.2, 24, 0.5, 'cloud'), TOP('@2:birlikte', 0.5, 67, 5, 30, 1.2)]}),
      ...ALTA(780, [['El girdi, tavuk çıktı', 'yesil', 8], ['El daha varmadan?', 'pembe', '@0:ama'], ['Eşya, ses, parçacık', 'sari', '@1'], ['Hepsi tek bir anda', 'mavi', '@1:hepsi'], ['O an: karenin başı', 'yesil', '@2'], ['Süre değişse de birlikte', 'mavi', '@2:süreyle']], 130),
    ]}},
    {ad: 'elma', gosteri: true, adim: 7, kod: D7A, ortam: O7, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Tüccar torbasından elma çıkarıp uzatacak. Tıklıyorum. Elma, el daha torbaya varmadan elinde!',
      ['Elmayı ana fonksiyondan alıyorum. Tabloda adı zaten yazıyor. Başlayan karenin eşyası varsa, eline o an versin.', null, 0.2],
      ['Tıkladım. El torbaya girdi, elma çıktı. Buyur, afiyet olsun!', null, 0.2],
    ], i: [OY_('@0:tüccar'), BAS('@0:tıklıyorum', 'tuccar'), OY_('@0:elma#2'), ['@1:ana', 'fare', AT(D7A, 'npc.setMainItem')], ['@1:alıyorum', 'kod', D7B], ['@1:adı', 'fare', AT(D7B, 'el: "minecraft')], ['@1:başlayan', 'ekle', NO(D7B, 'pozVer(v, k.poz'), '\n' + IK2 + IK + EL7], BAS('@2', 'tuccar'), OY_('@2:torbaya'), ['@2:afiyet', 'kutla', 'oyun']]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: ['Sıra sende. Muhafızın kılıcı da erken geliyor. Kılıç işini ana fonksiyondan çıkar. Üstünde kılıç yazan kare başlarken çalışsın.'], i: [['@0:erken', 'fare', AT(B7, '    kilic(c, npc);')], ['@0:erken', 'isaret', AT(B7, 'kilic(c, npc);'), '@0:üstünde'], ['@0:üstünde', 'fare', AT(B7, 'is: "kilic"')], ['@0:başlarken', 'isaret', AT(B7, 'pozVer(v, k.poz')]]},
    // ---- 8: doğru el ----
    {ad: 'oklar', bolum: 'Zor hali: doğru elle selam', gosteri: true, adim: 8, kod: D8, ortam: O8D, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Yukarıdan bakalım. Sen muhafızın yanındasın. Hangi elini kaldırsın?',
      'İki ok çiz. Mavi, onun sağını gösterir. Kırmızı, ondan sana gelir. Aynı yana bakıyorlarsa sonuç artı.',
      'Öbür yanına geçtin. Kırmızı döndü, oklar artık ters yana bakıyor. Sonuç eksi, demek ki solundasın.',
    ], perde: {gorsel: [
      OYUN(290, 80, 1000, 650, 'Yukarıdan', {bak: [[0, 0.5, 0.6, 0, 58, 7.4]], ek: [[0, BOS], ['@1:mavi', MAVIOK], ['@1:kırmızı', KIRMIZIOK(1)], ['@2', KIRMIZIOK(1, 'grass')], ['@2:kırmızı', KIRMIZIOK(-1)]],
        canlilar: [{...KOYLU(0.5, 7.5, 'Muhafız', {el: 'iron_sword'})}, BEN(5.2, 2, 'Sen', {yon: 0, yol: [[0, 5.2, 2], ['@2', 5.2, 2], ['@2:geçtin+12', -4.2, 2]]})], parcacik: [TOP('@1:artı', 0.5, 66.5, 7, 20, 0.8), TOP('@2:eksi', 0.5, 66.5, 7, 14, 0.6, 'cloud')]}),
      KUTU(1332, 190, 262, 'sonuç', 'sari', 8, [[8, '?'], ['@1:artı', '+'], ['@2', '?'], ['@2:eksi', '−']]),
      ...ALTA(790, [['Hangi eli kaldırsın?', 'mavi', 8], ['Mavi: onun sağı', 'mavi', '@1:mavi'], ['Kırmızı: ondan sana', 'pembe', '@1:kırmızı'], ['Aynı yana: artı, sağ', 'yesil', '@1:aynı'], ['Ters yana: eksi, sol', 'pembe', '@2']], 124),
    ]}},
    {ad: 'arkamda', gosteri: true, adim: 8, kod: D8, ortam: O8D, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Aynı hesap ön ile arkayı da ayırır. Demircinin arkasına dolanıyorum. Tıklıyorum, hâlâ önümde diyor!',
      ['Bakışını gösteren ok ile bana gelen oku çarpıp topluyorum. Artıysa önünde, eksiyse arkasındayım.', null, 0.2],
      ['Şimdi. Arkamda! Zavallı, nasıl da irkildi.', null, 0.2],
    ], i: [['@0', 'panelbas', 'yer/0'], ['@0:arkasına', 'panelbas', 'yer/1'], BAS('@0:tıklıyorum', 'demirci'), SOH('@0:önümde'), ['@1:gösteren', 'ekle', NO(D8, A8), IK + ILERI], ['@1:artıysa', 'degistir', NO(D8, A8) + 3, 'return "önümde";', 'return ileri > 0 ? "önümde" : "arkamda";'], BAS('@2', 'demirci'), OY_('@2:zavallı')]},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. Onun sağını gösteren oku görevin üstüne yazdım. Açıyı radyana çevirmeyi unutma.',
      'O oku, muhafızdan sana gelen okla çarpıp topla. Artıysa sağ kol, eksiyse sol kol dönsün.',
    ], i: [['@0:onun', 'fare', 'gorev'], ['@0:görevin', 'etiket', 'gorev', 'sağ ok: x = -Math.cos(a), z = -Math.sin(a)', 'mavi', '@1+1800'], ['@0:açıyı', 'isaret', AT(B8, KIM8[1]), '@1'], ['@1:artıysa', 'fare', AT(B8, 'return "right_arm"')], ['@1:artıysa', 'isaret', AT(B8, 'return "right_arm"')]]},
    // ---- Kendi oyununda ----
    {ad: 'sira9', bolum: 'Kendi oyununda yap', gorev: 9, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi oyununda dene. Senin modelinin uzuv yerleri başka olabilir. Tahmin etme, morph metninden oku.',
      'Beğendiğin pozları tek tabloda topla. Bir arkadaşın da uzaktan baksın. Yaptıkça işaretle.',
    ], i: [['@0:modelinin', 'fare', 'madde-0'], ['@1:pozları', 'fare', 'madde-2'], ['@1:arkadaşın', 'fare', 'madde-3'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 8, kod: C8, ortam: O8, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Pozda her uzuv yazılır, aradaki yolu oyun doldurur. Çivilediğin uzuv sallanmaz.',
      'Bir kare, sonraki başlamadan biter. Eşya ve ses de karenin anına bağlanır.',
    ], perde: {gorsel: OZET([['Pozda her uzvu yaz', '@0:pozda'], ['Yolu oyun doldurur, F:1b sabitler', '@0:aradaki'], ['Kare, sonraki gelmeden bitsin', '@1:kare'], ['Eşya ve ses karenin anında', '@1:eşya']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Muhafızın artık selam veriyor, nefes alıyor, kılıç çekiyor. Eline sağlık! Sıradaki derste havaya yazı asacak, kamerayı da oyuncudan alacaksın.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos', bostirnak: null},
      durum: [
        {hata: null, neden: '"0" from undefined', kod: 'acilar\\[uzuv\\] *\\) *\\|\\|', ad: 's1-dis', yer: '~parca.push', yazi: 'Yedek, f3 parantezinin içinde: f3(acilar[uzuv] || [0, 0, 0])'}, {hata: null, neden: '"0" from undefined', ad: 's1-aci', yer: '~parca.push', yazi: 'Açı yoksa yedeği: acilar[uzuv] || [0, 0, 0]'},
        {neden: '^Baş ve gövde', kod: 'in YER\\)[\\s\\S]*if *\\( *acilar\\[', ad: 's1-ifli', yer: '~if (acilar'}, {neden: '^Baş ve gövde', ad: 's1-bos', yer: '~for ('}, {neden: '^Sol kol ya da bacak|outer ya da', ad: 's1-elle', yer: '~for (', iyi: true},
        {neden: 'açısı 0, 0, 0', kod: '\\[0, *0, *0\\] *\\|\\|', ad: 's1-ters', yer: '~|| acilar'}, {neden: 'açısı 0, 0, 0', ad: 's1-harfsiz', yer: '~parca.push', iyi: true}, {neden: '^Sağ kolun açısı', ad: 's1-olcu', yer: '~pozVer(c'}, {neden: '^Sol kol da döndü', ad: 's1-hepsi', yer: '~parca.push'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-bos', bostirnak: null},
      durum: [
        {hata: null, neden: '"createCompound" is not defined', ad: 's2-mappet', yer: '~"Animation"', yazi: 'Emrin tamamı: mappet.createCompound("{...}")'}, {neden: 'geçiş yok', kod: 'createCompound\\( *"Animation:', ad: 's2-ad', yer: '~"Animation:', yazi: 'Ad dışarıda, süslü parantez içeride: setCompound("Animation", createCompound("{...}"))'}, {neden: 'geçiş yok', kod: 'createCompound\\( *"\\{ *Animation:', ad: 's2-icice', yer: '~{Animation:', yazi: 'Ad bir kez yazılır: createCompound("{Animates:1b,...}")'},
        {hata: null, kod: 'setCompound\\( *"Animation" *, *"', ad: 's2-metin', yer: '~"Animation"', yazi: 'Metin önce veri olur: mappet.createCompound("{...}")'}, {kod: 'setString\\( *"Animation"', ad: 's2-yazi', yer: '~setString', yazi: 'Alan bir veri kutusudur: veri.setCompound("Animation", mappet.createCompound("{...}"));'}, {neden: 'geçiş yok', kod: 'setMorph\\([\\s\\S]*"Animation"', ad: 's2-sonra', yer: '~"Animation"'}, {neden: 'geçiş yok', kod: 'Duration: *sure', ad: 's2-tirnak', yer: '~Duration:sure', yazi: 'Kutu tırnağın dışında: "...Duration:" + sure + ",Interp:3}"'},
        {neden: 'geçiş yok', kod: '"Animation"', yok: 'Animates', ad: 's2-acik', yer: '~"Animation"', iyi: true}, {neden: 'geçiş yok', kod: '\\}, *[0-4]\\)', ad: 's2-kisa', yer: '~pozVer(c'}, {neden: 'geçiş yok', kod: 'Animates', ad: 's2-kucuk', yer: '~Animates'}, {neden: 'geçiş yok', ad: 's2-bos', yer: '~setMorph('}, {neden: '^İlk tickte|hızlanmadı', ad: 's2-egri', yer: '~Animates', iyi: true}, {neden: 'yarı yolda|^On iki', ad: 's2-uzun', yer: '~pozVer(c'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-bos', bostirnak: null},
      durum: [
        {hata: null, kod: 'acilar\\.has', ad: 's3-has', yer: '~acilar.has', yazi: 'Tabloya köşeli parantezle bakılır: acilar[uzuv] ? ... : ...'}, {hata: null, neden: 'is not defined', ad: 's3-acik', yer: '~parca.push', yazi: 'Kutu, kullanılmadan üstünde doldurulur: var sabit = ...'},
        {neden: 'F:1b yok|\\d derecede', kod: 'return "\\{F:1b', ad: 's3-disarida', yer: '~return "{F'}, {neden: '^Sağ kol \\d', kod: '\\+ *acilar\\[uzuv\\] *\\?', ad: 's3-parantez', yer: '~parca.push', yazi: 'Soru işaretli kısmın tamamı parantezde: + (acilar[uzuv] ? ... : ...) + "}"'}, {neden: '^Sağ kol \\d|F:1b yok', kod: '"F:1b', ad: 's3-virgul', yer: '~"F:1b', yazi: 'Alanların arasında virgül: ",F:1b"'}, {neden: 'F:1b yok', kod: '\\? *"" *: *",? *F:', ad: 's3-ters', yer: '~? ""'},
        {neden: 'F:1b yok', kod: '"\\}" *\\+ *(?:sabit|\\()', ad: 's3-kapali', yer: '~parca.push', yazi: 'Çivi, süslü parantez kapanmadan yazılır: ... + sabit + "}"'}, {neden: 'F:1b yok', kod: 'var \\w+ = [^\\n]*F:1b', ad: 's3-eklemedi', yer: '~parca.push', iyi: true}, {neden: 'F:1b yok', ad: 's3-bos', yer: '~parca.push'}, {neden: 'sabitlendi', ad: 's3-hepsi', yer: '~F:1b', iyi: true},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos', bostirnak: null},
      durum: [
        {hata: true, kod: '\\}\\s*\\n\\s*\\{ *t:', ad: 's4-virgul', yer: '~{ t: 0', yazi: 'Satırların arasına virgül: { t: 0, ... },'}, {neden: '^El en çok', kod: 't: 0, sure: 20,[^\\n]*\\n *\\{ t: 6,', ad: 's4-bos', yer: '~{ t: 0'}, {neden: '^El en çok', kod: 'poz: *\\{[^}]*right_arm: *\\[ *\\d', ad: 's4-arti', yer: '~right_arm: ['}, {neden: '^El en çok', kod: 'poz: *\\{[^}]*right_arm: *\\[ *-(?!1[45]\\d)', ad: 's4-alcak', yer: '~right_arm: ['}, {neden: '^El en çok', ad: 's4-kesik', yer: '~{ t: 0'},
        {neden: '^Baş hiç', kod: 'poz: *\\{[^}]*head: *\\[ *-', ad: 's4-basgeri', yer: '~head: ['}, {neden: '^Baş hiç', kod: 'poz: *\\{[^}]*head: *\\[ *(?:\\d|1[0-4]) *,', ad: 's4-az', yer: '~head: ['}, {neden: '^Baş hiç', kod: 'poz: *\\{[^}]*head: *\\[', ad: 's4-baskesik', yer: '~head: ['}, {neden: '^Baş hiç', ad: 's4-basyok', yer: '~{ t: 0', iyi: true}, {neden: '^Baş eğildiğinde', ad: 's4-kolyok', yer: '~head: [', iyi: true},
        {neden: '^Kırk ikinci', kod: 'poz: *\\{ *\\}', ad: 's4-gec', yer: '~poz: {}', iyi: true}, {neden: '^Kırk ikinci', ad: 's4-donmuyor', yer: '~head: [', iyi: true}, {neden: '^Bir tickte', kod: 'sure: *0', ad: 's4-sifir', yer: '~sure: 0'}, {neden: '^Bir tickte', ad: 's4-hizli', yer: '~{ t: 0'},
      ],
    },
    5: {soru: ['s5-dogru', 's5-tick', 's5-dur'], ipucu: ['s5-ipucu']},
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos', bostirnak: null},
      durum: [
        {hata: true, kod: '\\}\\s*\\n\\s*\\{ *sure:', ad: 's6-virgul', yer: '~{ sure: 25', yazi: 'İki satırın arasına virgül: { sure: 25, ... },'}, {hata: null, kod: 'scheduleScript\\([^\\n]*, *nefes\\(', ad: 's6-hemen', yer: '~scheduleScript', yazi: 'Bekleyen iş bir fonksiyondur: function (c2) { nefes(...); }'}, {hata: null, yok: 'scheduleScript', kod: '(?<!function )nefes\\([^\\n)]*i *\\+', ad: 's6-dogrudan', yer: '~i + 1', yazi: 'Araya bekletme girer: c.scheduleScript(k.sure, function (c2) { ... });'},
        {hata: null, neden: 'scheduleScript burada bir sayı', kod: 'scheduleScript\\( *NEFES', ad: 's6-tablo', yer: '~scheduleScript', yazi: 'Elindeki karenin süresi: k.sure'}, {hata: null, neden: 'scheduleScript burada bir sayı', ad: 's6-suresiz', yer: '~poz: {}', yazi: 'Her karenin bir süresi olur: { sure: 25, poz: {} }'}, {hata: null, neden: '"poz" from undefined', kod: 'nefes\\( *c2? *, *i', ad: 's6-npcyok', yer: '~nefes(c2', yazi: 'Sırası: nefes(c2, npc, i + 1)'}, {hata: null, neden: '"poz" from undefined', ad: 's6-numara', yer: '~nefes(c2', yazi: 'Üçüncü bilgi sıra numarası: nefes(c2, npc, i + 1)'},
        {neden: 'hiç yükselmedi', ad: 's6-erken', yer: '~scheduleScript', iyi: true}, {neden: 'zıplıyor', ad: 's6-kisa', yer: '~poz: {}', iyi: true}, {neden: '^Göğüs yükseldi', yok: 'scheduleScript', kod: 'poz: *\\{ *\\}', ad: 's6-cagirmadi', yer: '~pozVer(npc', iyi: true}, {neden: '^Göğüs yükseldi', kod: 'scheduleScript\\([^\\n,]*\\*', ad: 's6-saniye', yer: '~scheduleScript'}, {neden: '^Göğüs yükseldi', kod: '(?<!function )nefes\\([^\\n)]*, *i *\\)', ad: 's6-ayni', yer: '~nefes(c2'}, {neden: '^Göğüs yükseldi', kod: 'nefes\\([^\\n)]*i\\+\\+ *\\)', ad: 's6-artir', yer: '~i++', yazi: 'Bir sonraki numara: i + 1'},
        {neden: '^Göğüs yükseldi', kod: 'scheduleScript', yok: 'poz: *\\{ *\\}', ad: 's6-tekkare', yer: '~{ sure: 25', iyi: true}, {neden: '^Göğüs yükseldi', yok: 'scheduleScript', ad: 's6-bos', yer: '~pozVer(npc'}, {neden: 'nefes aldı', ad: 's6-yavas', yer: '~poz: {}', iyi: true},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-bos', bostirnak: null},
      durum: [
        {hata: null, neden: '"npc" is not defined', ad: 's7-npc', yer: '~, npc);', yazi: 'Bu fonksiyonda muhafızın adı v: kilic(c2, v);'}, {hata: null, neden: '"is" is not defined', ad: 's7-hangi', yer: '~if (is', yazi: 'İş, karenin içinde yazar: k.is'}, {hata: null, neden: 'from undefined', kod: 'kilic\\( *c?2? *\\)', ad: 's7-bilgisiz', yer: '~kilic(', yazi: 'İki bilgi ister: kilic(c2, v);'},
        {neden: 'tıklar tıklamaz', kod: 'k\\.is[\\s\\S]*kilic\\( *c *, *npc *\\)', ad: 's7-ikisi', yer: '~kilic(c, npc)', iyi: true}, {neden: 'tıklar tıklamaz', kod: 'k\\.is', ad: 's7-disarida', yer: '~k.is'}, {neden: 'tıklar tıklamaz', ad: 's7-bos', yer: '~kilic(c, npc)'}, {neden: 'Beşinci tickte el', kod: 'k\\.is *= *"', ad: 's7-esittir', yer: '~k.is = ', yazi: 'Sormak için üç eşittir: k.is === "kilic"'}, {neden: 'Beşinci tickte el', ad: 's7-herkare', yer: '~pozVer(v, k.poz', iyi: true},
        {neden: 'hiç gelmedi', kod: 'k\\.is *={2,3} *kilic', ad: 's7-tirnak', yer: '~k.is', yazi: 'İşin adı bir yazıdır: k.is === "kilic"'}, {neden: 'hiç gelmedi', kod: 'k\\.is *={2,3} *"(?!kilic")', ad: 's7-ad', yer: '~k.is'}, {neden: 'hiç gelmedi', kod: 'kilic *;', ad: 's7-cagirmadi', yer: '~kilic;', yazi: 'Fonksiyon parantezle çalışır: kilic(c2, v);'}, {neden: 'hiç gelmedi', ad: 's7-silindi', yer: '~pozVer(v, k.poz', iyi: true}, {neden: '^Ses ', ad: 's7-ses', yer: '~playSound', iyi: true}, {neden: '^Kılıç \\d+', ad: 's7-gec', yer: '~kilic(c2'},
      ],
    },
    8: {
      dogru: ['s8-dogru'], ipucu: ['s8-ipucu', 's8-ipucu2'], goster: 's8-goster', tani: {degismedi: 's8-bos', bostirnak: null},
      durum: [
        {hata: null, neden: '_arm" is not defined', ad: 's8-tirnak', yer: '~return', yazi: 'Uzvun adı bir yazıdır: "right_arm"'}, {hata: null, neden: '"a" is not defined', ad: 's8-aci', yer: '~Math.cos', yazi: 'Açı kutusu eksik: var a = npc.getYaw() * Math.PI / 180;'}, {neden: 'hiçbir ya da iki', ad: 's8-donmedi', yer: '~yan > 0'}, {kod: 'p\\.getYaw', ad: 's8-oyuncu', yer: '~p.getYaw'}, {neden: 'kolunu kaldırdı', yok: 'getYaw', kod: '[<>]', ad: 's8-iks', yer: '~return'}, {neden: 'kolunu kaldırdı', yok: 'getYaw|return "right_arm"', ad: 's8-hepsol', yer: '~return'}, {neden: 'kolunu kaldırdı', yok: 'getYaw', ad: 's8-bos', yer: '~return "right'},
        {neden: 'kolunu kaldırdı', yok: 'Math\\.PI|3\\.14|toRadians', ad: 's8-radyan', yer: '~getYaw', iyi: true}, {neden: 'kolunu kaldırdı', yok: '"left_arm"', ad: 's8-hepsag', yer: '~return', iyi: true}, {kod: 'n\\.x *- *k\\.x', ad: 's8-ters', yer: '~n.x - k.x'}, {neden: 'kolunu kaldırdı', kod: '> *0 *\\? *"left|< *0 *\\? *"right', ad: 's8-kollar', yer: '~"left_arm"', iyi: true}, {neden: 'kolunu kaldırdı', kod: '\\) *-? *Math\\.cos[^\\n]*\\) *- *Math\\.sin', ad: 's8-carpma', yer: '~Math.cos(a)', yazi: 'İki okun sayıları çarpılır: dx * sagX + dz * sagZ'},
        {neden: 'kolunu kaldırdı', kod: '\\* *-? *Math\\.sin\\(a\\)[^\\n]*Math\\.cos', ad: 's8-ileri', yer: '~Math.sin'}, {neden: 'doğusundasın, yani sağında[\\s\\S]*batısındasın', yok: '- *Math\\.cos', ad: 's8-eksisiz', yer: '~Math.cos(a)', yazi: 'Sağ ok: -Math.cos(a) ve -Math.sin(a)'}, {neden: 'kolunu kaldırdı', kod: 'cos\\(a\\) *- *\\(', ad: 's8-cikarma', yer: '~Math.cos(a) - '}, {neden: 'kolunu kaldırdı', ad: 's8-hesap', yer: '~Math.cos(a)'},
      ],
    },
    9: {dogru: ['s9-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Yirmi tick sürecek, ama altıncı tickte iniş başlıyor. Kol yolun başından dönüyor.'], i: [['@0:yirmi', 'isaret', AT(B4, 'sure: 20')]]},
    'dokun-yakin': {c: ['Yaklaştın, bu kare ötekinin yolunu kesiyor. Yarıda kalan hangisi?'], i: [['@0:yarıda', 'odak', [1, 2, 3, 4]]]},
    'dokun-uzak': {c: ['Orası değil. En üstteki tabloya bak, süreyle sonraki başlangıcı karşılaştır.'], i: [['@0:tabloya', 'odak', [1, 2, 3, 4]]]},
    // ---- 1. İlk poz ----
    's1-dogru': {c: ['Kolu havada, geri kalanı yerli yerinde! On üç uzvun on üçü de yazıldı.'], i: [KUT]},
    's1-bos': {c: ['Muhafız yine dağıldı. Döngü yalnız açı verilen uzuvları geziyor. Yer tablosunu gezsin.'], i: [...YER(), OY_('@0:muhafız')]},
    's1-ifli': {c: ['Doğru tabloyu geziyorsun, ama açısı olmayanı atlıyorsun. Onu da yaz, açısı sıfır olsun.'], i: YER()},
    's1-aci': {c: ['Bütün uzuvları geziyorsun, güzel. Ama çoğunun açısı verilmemiş, kutu boş geliyor. Boşsa yerine üç sıfır koy.'], i: YER()},
    's1-dis': {c: ['Yedek sıfırlar parantezin dışında kalmış, yetişemiyor. Onları içeri al, açının hemen yanına.'], i: YER()},
    's1-elle': {c: ['Muhafız toparlandı! Ama hâlâ yazmadığın parçalar var, saçı ve ceketi mesela. Elle sayma, yer tablosunu gez.'], i: YER()},
    's1-ters': {c: ['Üç sıfır başta durunca hep o seçilir, kol kalkmaz. Verilen açı başta olsun, sıfırlar sonda.'], i: YER()},
    's1-harfsiz': {c: ['Uzuvlar yerinde, ama kol kalkmadı. Açılarda f harfi yok, oyun okuyamadı. Yerdeki gibi, hazır fonksiyondan geçir.'].map((x) => [x, x.replace(' f ', ' fe ')]), i: YER()},
    's1-olcu': {c: ['Uzuvların hepsi tamam. Yalnız kolun açısı değişmiş, baştaki gibi eksi yüz elli olsun.'], i: YER()},
    's1-hepsi': {c: ['Açısı verilmeyen de kolunu kaldırdı. Onların payına üç sıfır düşsün.'], i: YER()},
    's1-ipucu': {c: ['Kuklayı hatırla, bütün ipler elinde olmalı. Döngü, verdiğin açıları değil, bütün uzuvların durduğu tabloyu gezsin.'], i: [['@0:döngü', 'isaret', AT(B1, DONGA)]]},
    's1-ipucu2': {c: ['Döngüde yer tablosunu yaz. Açının yanına da yedeğini koy, yoksa üç sıfır.'], i: [['@0:döngüde', 'etiket', 'gorev', 'for (var uzuv in YER)  ve  acilar[uzuv] || [0, 0, 0]', 'sari', '@0+900']]},
    's1-goster': {gosteri: true, kod: B1, ortam: OMT, duzen: 'esit', c: [['Döngü yer tablosunu gezsin.', null, 0.2], ['Açısı verilmeyen üç sıfır alsın.', null, 0.2], ['Tıkladım. Kolu kalktı, dağılmadı!', null, 0.3]], i: [['@0:yer', 'degistir', NO(B1, DONGA), 'in acilar', 'in YER'], ['@1:üç', 'degistir', NO(B1, 'parca.push'), 'acilar[uzuv]', 'acilar[uzuv] || [0, 0, 0]'], BAS('@2'), OY_('@2:kolu')]},
    // ---- 2. Yumuşak geçiş ----
    's2-dogru': {c: ['Kol süzülerek kalktı! Aradaki dokuz pozu sen yazmadın, oyun doldurdu.'], i: [KUT]},
    's2-bos': {c: ['Kol yine bir anda havada. Verinin içine geçiş alanını koy, tam o not satırının yerine.'], i: YER()},
    's2-mappet': {c: ['Veri yapan emir Mappet’indir. Başına mappet yaz, sonra nokta koy.'], i: YER()},
    's2-ad': {c: ['Alanın adını metnin içine de yazmışsın. Ad zaten başta söylendi, içeride yalnız süslü parantez kalsın.'], i: YER()},
    's2-icice': {c: ['Alan iç içe girmiş, oyun içtekini görmüyor. Metin doğrudan ayarlarla başlasın.'], i: YER()},
    's2-metin': {c: ['Elindeki yalnız bir metin. Onu önce veriye çevir, üstteki satırda olduğu gibi.'], i: YER()},
    's2-yazi': {c: ['Alana bir yazı koydun, oyun orada veri arıyor. Üstteki satırın emrini kullan.'], i: YER()},
    's2-sonra': {c: ['Muhafız morph’u giydikten sonra yazdın, geç kaldı. Geçişi, giydirme satırının üstüne al.'], i: YER()},
    's2-kucuk': {c: ['Alan orada, ama oyun onu tanımadı. Adlar görev kutusundakiyle harfi harfine aynı mı? Hepsi büyük harfle başlar.'], i: YER()},
    's2-acik': {c: ['Süre de eğri de tamam, ama geçiş kapalı duruyor. Açan ayarı da ekle, görev kutusunun ilk ayarı.'], i: YER()},
    's2-tirnak': {c: ['Süre tırnağın içinde kaldı, oyun onu sayı değil kelime sandı. Tırnağı kapat, artıyla kutuyu ekle.'], i: YER()},
    's2-egri': {c: ['Geçiş var! Ama selam yavaş başlayıp yavaş bitmeli. Eğri üç olsun.'], i: YER()},
    's2-kisa': {c: ['Süre çok kısa, göz yetişemiyor. Kol on tickte kalksın.'], i: YER()},
    's2-uzun': {c: ['Kol yola çıktı, ama çok ağır. Süre on tick olsun.'], i: YER()},
    's2-ipucu': {c: ['Üstteki satırın aynısını yazacaksın, başka adla. Alanın adı ve içindeki üç ayar görev kutusunda.'], i: [['@0:üstteki', 'isaret', AT(B2, 'veri.setCompound("CustomPose"')]]},
    's2-ipucu2': {c: ['Sayının yerine süre kutusunu koyarken tırnağı kapat, artıyla ekle, yeniden aç.'], i: [['@0:tırnağı', 'etiket', 'gorev', '"{Animates:1b,Duration:" + sure + ",Interp:3}"', 'sari', '@0+900']]},
    's2-goster': {gosteri: true, kod: B2, ortam: OMT, duzen: 'esit', c: [['Geçiş alanını ekliyorum. Süre kutudan, eğri üç.', null, 0.2], ['Tıkladım. Nasıl da süzüldü!', null, 0.3]], i: [['@0:geçiş', 'ekle', NO(B2, 'veri.setCompound("CustomPose"'), IK + CAN()], ['@0:üç', 'kod', C2], BAS('@1'), OY_('@1:nasıl')]},
    // ---- 3. Sabit uzuv ----
    's3-dogru': {c: ['Kolun taş gibi duruyor, bacakların yürüyor! Yalnız açı verdiğin uzuv çivilendi.'], i: [KUT]},
    's3-bos': {c: ['Yürürken kolun hâlâ sallanıyor. Açısı verilen uzvun sonuna çiviyi ekle.'], i: YER()},
    's3-hepsi': {c: ['Kol sabit, ama bacaklar da çivilendi, buzda kayıyorsun. Çiviyi yalnız açısı verilen uzva çak.'], i: YER()},
    's3-disarida': {c: ['Çiviyi bütün pozun başına yazdın, orada kimse bakmaz. Uzvun kendi süslü parantezinin içine koy.'], i: YER()},
    's3-kapali': {c: ['Süslü parantez kapandıktan sonra ekledin, dışarıda kaldı. Kapanan paranteze gelmeden ekle.'], i: YER()},
    's3-virgul': {c: ['Çivi, önündeki açıya yapıştı. Araya bir virgül gerek, tırnağın içinde en başa koy.'], i: YER()},
    's3-ters': {c: ['Ters çakıldı! Kol boşta, geri kalan her yer çivili. İki tarafın yerini değiştir.'], i: YER()},
    's3-eklemedi': {c: ['Çiviyi hazırladın, ama uzuv satırına eklemedin. Kapanan süslü parantezden hemen önce kutuyu yaz.'], i: YER()},
    's3-has': {c: ['Bu tabloda o emir yok. Köşeli parantezle bak, içi boş mu dolu mu, bu yeter.'], i: YER()},
    's3-acik': {c: ['Bu kutuyu kullanıyorsun, ama hiç doldurmamışsın. Üst satırda ona bir değer ver.'], i: YER()},
    's3-parantez': {c: ['Artı işareti soruyu kaptı, metin bozuldu. Soru işaretli kısmın tamamını parantez içine al.'], i: YER()},
    's3-ipucu': {c: ['Açı verildiyse çivi yazısı, verilmediyse boş yazı. Bunu bir kutuda hazırla, uzuv satırına ekle.'], i: [['@0:bunu', 'fare', AT(B3, 'parca.push')]]},
    's3-ipucu2': {c: ['Kutuyu şöyle doldur. Sonra kapanan süslü parantezden hemen önce artıyla ekle.'], i: [['@0:kutuyu', 'etiket', 'gorev', 'var sabit = acilar[uzuv] ? ",F:1b" : "";', 'sari', '@0+900']]},
    's3-goster': {gosteri: true, kod: B3, ortam: {...O3, taze: 'kod'}, duzen: 'esit', c: [['Açısı varsa çivi, yoksa boş yazı.', null, 0.2], ['Uzvun sonuna ekliyorum.', null, 0.2], ['Yürüyorum. Kolum yerinde duruyor!', null, 0.3]], i: [['@0:çivi', 'ekle', NO(B3, 'parca.push') - 1, IK2 + SAB + '\n'], ['@1:sonuna', 'degistir', NO(B3, 'parca.push') + 2, '[0, 0, 0]) + "}"', '[0, 0, 0]) + sabit + "}"'], CAL('@2'), ['@2:yürüyorum+20', 'panelbas', 'yer/0'], OY_('@2:kolum+20')]},
    // ---- 4. Selam ----
    's4-dogru': {c: ['İşte selam! Üç satır yazdın, otuz kareyi oyun çizdi. Sayılarla oyna, kendi selamını bul.'], i: [KUT]},
    's4-bos': {c: ['Muhafızın eli kalkmadan indi. İlk kare yirmi tick sürüyor, ikincisi altıda başlıyor. Süresini kısalt.'], i: YER()},
    's4-virgul': {c: ['İki karenin arasında virgül eksik. Üstteki satırın sonuna koy.'], i: YER()},
    's4-arti': {c: ['Kol öne değil, arkaya gitti. Yukarı kalkması için sayı eksi olmalı.'], i: YER()},
    's4-alcak': {c: ['El kalkıyor, ama başa varmıyor. Açı eksi yüz elli olsun.'], i: YER()},
    's4-kesik': {c: ['El tam kalkamadan yeni kare geldi. Başlangıçla süreyi topla, sonraki karenin başlangıcını geçmesin.'], i: YER()},
    's4-basgeri': {c: ['Baş arkaya gitti, gökyüzüne bakıyor. Öne eğilmesi için sayı artı olsun.'], i: YER()},
    's4-az': {c: ['Baş kımıldadı, ama belli bile olmadı. Yirmi derece eğilsin.'], i: YER()},
    's4-baskesik': {c: ['Baş eğilirken sıradaki kare geldi, yarıda kaldı. Bu karenin süresini kısalt ya da sonrakini geciktir.'], i: YER()},
    's4-basyok': {c: ['El tamam! Şimdi araya bir kare daha koy, el havadayken baş eğilsin.'], i: YER()},
    's4-kolyok': {c: ['Baş eğildi, ama el aynı anda indi. Her kare tam bir pozdur. Bu kareye kolu da yaz.'], i: YER()},
    's4-donmuyor': {c: ['Selam güzel, ama muhafız öyle dondu kaldı. Sona boş pozlu bir kare ekle, her şey insin.'], i: YER()},
    's4-gec': {c: ['İniş var, ama geç kaldı. Kırkıncı tick gelmeden bitsin, daha erken başlat.'], i: YER()},
    's4-sifir': {c: ['Süre sıfır olunca kol ışınlandı. Sekiz tick ver, süzülerek kalksın.'], i: YER()},
    's4-hizli': {c: ['Kol o kadar hızlı ki sıçradı. Süresini biraz uzat, sekiz tick iyidir.'], i: YER()},
    's4-ipucu': {c: ['İlk kare sekiz tick sürsün, ikincisi onuncu tickte başlasın. İniş de yirmi dördü bekleyebilir.'], i: [['@0:ilk', 'fare', AT(B4, 'sure: 20')]]},
    's4-ipucu2': {c: ['İkinci kare hem kolu hem başı yazar. Yazmadığın uzuv iner, unutma.'], i: [['@0:hem', 'etiket', 'gorev', '{ t: 10, sure: 6, poz: { right_arm: ..., head: [20, 0, 0] } }', 'sari', '@0+900']]},
    's4-goster': {gosteri: true, kod: B4, ortam: OMT, duzen: 'esit', c: [['El sekiz tickte kalksın.', null, 0.2], ['Onda baş eğilsin, kol da yazılı. Yirmi dörtte hepsi insin.', null, 0.2], ['Tıkladım. Aleyküm selam!', null, 0.3]], i: [['@0:sekiz', 'degistir', NO(B4, 'sure: 20'), 'sure: 20', 'sure: 8'], ['@1:baş', 'degistir', NO(B4, 't: 6'), S2, `${T2},\n    ${T3}`], BAS('@2'), OY_('@2:aleyküm')]},
    // ---- 5. Döngünün uçları ----
    's5-dogru': {c: ['Evet! Son poz ilk poza eşitse, başa sarma anını kimse göremez. Değilse her turda bir seğirme olur.']},
    's5-tick': {c: ['Hesap değişmez, ikisinde de aynı iş yapılır. Bunu bilgisayar değil, muhafıza bakan biri fark eder. Ne görür?']},
    's5-dur': {c: ['Döngü pozlara bakmaz, uçlar farklı olsa da döner. Peki o zaman nasıl görünür?']},
    's5-ipucu': {c: ['Muhafız öne eğikken hareket bitti diyelim. Baştaki poz ise dimdik. Tam o anda ne görürsün?']},
    // ---- 6. Nefes ----
    's6-dogru': {c: ['Nefes alıyor, veriyor, hiç durmuyor! Artık heykel değil, nöbetçi.'], i: [KUT]},
    's6-bos': {c: ['Göğsü bir kez kalktı, öyle kaldı. Bir verme karesi ekle, sonra sıradaki kareyi çağır.'], i: YER()},
    's6-virgul': {c: ['Tabloda iki satırın arasında virgül eksik. Üstteki satırın sonuna koy.'], i: YER()},
    's6-hemen': {c: ['Fonksiyonu beklemeden, hemen çağırdın. O da kendini çağırdı, hiç bitmedi. Zamanlayıcıya, içinde çağrı olan bir fonksiyon ver.'], i: YER()},
    's6-dogrudan': {c: ['Fonksiyon kendini hiç beklemeden çağırıyor, sonu gelmedi. Araya karenin süresi kadar bekletme koy.'], i: YER()},
    's6-tablo': {c: ['Bu, tablonun tamamı, içinde tek bir süre yok. Elindeki karenin süresini kullan.'], i: YER()},
    's6-suresiz': {c: ['Verme karesinin süresi yazmıyor. Yirmi beş tick ver.'], i: YER()},
    's6-npcyok': {c: ['Çağırırken muhafızı unuttun, sıra numarası onun yerine geçti. Ortaya en pi si kutusunu koy.', ].map((x) => [x.replace('en pi si', 'npc'), x]), i: YER()},
    's6-numara': {c: ['Çağırdın, ama kaçıncı kare olduğunu söylemedin. Sona, numaranın bir fazlasını yaz.'], i: YER()},
    's6-erken': {c: ['Döngü dönüyor! Ama yeni kare erken geliyor, göğüs kalkmaya vakit bulamıyor. Karenin kendi süresi kadar beklet.'], i: YER()},
    's6-kisa': {c: ['Nefes alıyor, sonra göğsü pat diye düşüyor. Verme de yirmi beş tick sürsün.'], i: YER()},
    's6-cagirmadi': {c: ['İkinci kare tabloda hazır, ama onu çağıran yok. Kare bitince fonksiyon kendini çağırsın.'], i: YER()},
    's6-saniye': {c: ['Süre zaten tick, yirmiyle çarpınca nefes yirmi beş saniye bekliyor. Çarpmayı kaldır.'], i: YER()},
    's6-ayni': {c: ['Hep aynı numarayı çağırıyorsun, muhafız hep nefes alıyor. Numaraya bir ekle.'], i: YER()},
    's6-artir': {c: ['İki artı sonda olunca, eski numara gider, artış sonra olur. Doğrudan numara artı bir yaz.'], i: YER()},
    's6-tekkare': {c: ['Döngü dönüyor, güzel. Ama tabloda tek kare var, hep nefes alıyor. Bir de verme karesi ekle.'], i: YER()},
    's6-yavas': {c: ['Nefes alıp veriyor, ama uyur gibi. Verme karesi de yirmi beş tick olsun.'], i: YER()},
    's6-ipucu': {c: ['Nöbet değişimini hatırla. Süresi dolan, sıradakini uyandırır. Yani o kadar bekle, sonra kendini çağır.'], i: [['@0:bekle', 'isaret', AT(B6, NOT6)]]},
    's6-ipucu2': {c: ['Bekleyen işin içinde tek satır var. Fonksiyonun kendisi, sıra numarasının bir fazlasıyla.'], i: [['@0:tek', 'etiket', 'gorev', 'c.scheduleScript(k.sure, function (c2) { nefes(c2, npc, i + 1); });', 'sari', '@0+900']]},
    's6-goster': {gosteri: true, kod: B6, ortam: {...OMT}, duzen: 'esit', c: [['Verme karesi, yirmi beş tick, boş poz.', null, 0.2], ['Süresi kadar bekle, sonra sıradakini çağır.', null, 0.2], ['Tıkladım. Göğsü kalkıyor, iniyor.', null, 0.3]], i: [['@0:verme', 'yaz', NO(B6, 'sure: 25'), `,\n    ${VER6}`], ['@1:bekle', 'degistir', NO(B6, NOT6) + 1, NOT6, SIRA6().join('\n' + IK)], BAS('@2'), OY_('@2:göğsü'), ...DURDUR('@2!+50', C6)]},
    // ---- 7. Kılıç ----
    's7-dogru': {c: ['El kınına vardı, kılıç göründü, ses de aynı anda! Süreyi değiştir istersen, üçü birlikte kayar.'], i: [KUT]},
    's7-bos': {c: ['Kılıç yine hemen elinde. Ana fonksiyondaki o satırı kaldır, işi karenin başladığı yere taşı.'], i: YER()},
    's7-ikisi': {c: ['Yeni satır tam yerinde! Ama eskisi de duruyor, kılıç yine baştan geliyor. Ana fonksiyondakini sil.'], i: YER()},
    's7-disarida': {c: ['Soru doğru, yeri değil. Bekletmenin dışında kaldığı için hemen çalışıyor. İçeriye, poz satırının altına al.'], i: YER()},
    's7-herkare': {c: ['Yeri doğru! Ama her karede çalışıyor, ilkinde bile. Karenin işi kılıç mı, onu sor.'], i: YER()},
    's7-esittir': {c: ['Tek eşittir sormaz, yazar. Her kareye kılıç yazdın. Üç eşittir koy.'], i: YER()},
    's7-tirnak': {c: ['Karedeki iş bir yazı, sen onu fonksiyonla karşılaştırdın. Adı tırnak içine al.'], i: YER()},
    's7-ad': {c: ['Karedeki adla seninki uymuyor, o yüzden hiç tutmadı. Tablodan harfi harfine kopyala.'], i: YER()},
    's7-cagirmadi': {c: ['Fonksiyonun adını yazdın, ama çalıştırmadın. Sonuna parantez aç, bilgilerini ver.'], i: YER()},
    's7-silindi': {c: ['Ana fonksiyondan çıktı, güzel. Şimdi yeni yerine koy, karenin başladığı anda çalışsın.'], i: YER()},
    's7-npc': {c: ['Bu fonksiyonda muhafızın adı başka. Parantezinde ne yazıyorsa onu ver.'], i: YER()},
    's7-hangi': {c: ['İş, karenin içinde yazar. Önüne karenin adını ve bir nokta koy.'], i: YER()},
    's7-bilgisiz': {c: ['Kılıç kime verilecek, belli değil. Parantezine olayı ve muhafızı koy.'], i: YER()},
    's7-ses': {c: ['Kılıç tam anında! Ama ses erken çaldı. O da kılıcın yanında dursun, aynı fonksiyonda.'], i: YER()},
    's7-gec': {c: ['Kılıç geldi, ama el çoktan havadaydı. Süreyi elle yazma, karenin kendi anına bağla.'], i: YER()},
    's7-ipucu': {c: ['Elma nereye konmuştu? Poz satırının altına. Orada karenin işini sor, kılıçsa çek.'], i: [['@0:altına', 'isaret', AT(B7, 'pozVer(v, k.poz')]]},
    's7-ipucu2': {c: ['Poz satırının altına bunu yaz. Ana fonksiyondaki kılıç satırını da sil.'], i: [['@0:bunu', 'etiket', 'gorev', 'if (k.is === "kilic") kilic(c2, v);', 'sari', '@0+900']]},
    's7-goster': {gosteri: true, kod: B7, ortam: OMT, duzen: 'esit', c: [['Kılıç işini ana fonksiyondan alıyorum.', null, 0.2], ['Karenin işi kılıçsa, tam o anda çeksin.', null, 0.2], ['Tıkladım. Şak, kılıç elinde!', null, 0.3]], i: [['@0:ana', 'isaret', AT(B7, 'kilic(c, npc);'), '@0:alıyorum-4'], ['@0:alıyorum', 'kod', K7([])], ['@1:kılıçsa', 'ekle', NO(B7, 'pozVer(v, k.poz'), '\n' + IK2 + IK + IS7], BAS('@2'), OY_('@2:şak')]},
    // ---- 8. Doğru el ----
    's8-dogru': {c: ['Hangi yana geçsen, sana yakın elini kaldırıyor! Muhafız nereye bakarsa baksın, hesap tutuyor.'], i: [KUT]},
    's8-bos': {c: ['Hep sağ elini kaldırıyor, sen solundayken bile. Onun sağını gösteren oku kur, sana gelen okla çarp, topla.'], i: YER()},
    's8-iks': {c: ['Kuzeye bakarken tutuyor. Ama muhafız arkasını dönünce sağı da solu da yer değiştirir. Hesaba baktığı yön girsin.'], i: YER()},
    's8-radyan': {c: ['Hesap doğru kurulmuş! Ama yön derece geliyor, kosinüs radyan ister. Pi ile çarp, yüz seksene böl.'], i: YER()},
    's8-ters': {c: ['Eller yer değiştirmiş, çünkü ok senden muhafıza gidiyor. Senin yerinden onunkini çıkar.'], i: YER()},
    's8-kollar': {c: ['Hesap tamam, kolların yeri karışmış. Artı çıkınca sağ, eksi çıkınca sol.'], i: YER()},
    's8-eksisiz': {c: ['Bu ok onun solunu gösteriyor. Sağını göstermesi için ikisinin de başına eksi koy.'], i: YER()},
    's8-ileri': {c: ['Bu, demircideki ön oku. Önünü arkanı söyler, sağını solunu değil. Sağ okta sıra kosinüsle başlar.'], i: YER()},
    's8-cikarma': {c: ['İki çarpımı birbirinden çıkarmışsın. Aralarına artı koy.'], i: YER()},
    's8-hesap': {c: ['Bazı yönlerde tutuyor, bazılarında şaşıyor. Sağ okun iki eksisi de yerinde mi? Görevin üstündekiyle karşılaştır.'], i: [...YER(), ['@0:görevin', 'etiket', 'gorev', 'sağ ok: x = -Math.cos(a), z = -Math.sin(a)', 'mavi', '@0+900']]},
    's8-carpma': {c: ['Okları çarpman gerekirken çıkarmışsın. Farkın ardından yıldız koy, eksi ondan sonra gelsin.'], i: YER()},
    's8-oyuncu': {c: ['Kendi yönünü okudun. Sağ ve sol, muhafızın baktığı yöne göre değişir. Onun yönünü al.'], i: YER()},
    's8-donmedi': {c: ['Kolu seçtin, ama geri vermedin. O satırın başına return koy.'], i: YER()},
    's8-tirnak': {c: ['Uzvun adı bir yazıdır. İkisini de tırnak içine al.'], i: YER()},
    's8-hepsag': {c: ['Hesabı kurdun, sonucuna bakmadın. Artıysa sağ kolu, değilse sol kolu döndür.'], i: YER()},
    's8-hepsol': {c: ['Bu kez hep sol eli kalkıyor. Ezbere değil, iki okun çarpımına göre seçsin.'], i: YER()},
    's8-aci': {c: ['Açı kutusu boş, hiç doldurmamışsın. Muhafızın yönünü al, radyana çevir, oraya koy.'], i: YER()},
    's8-ipucu': {c: ['Demirciyi hatırla. Aynı üç satır, yalnız ok başka. Orada ön oku vardı, burada sağ oku.'], i: [['@0:sağ', 'etiket', 'gorev', 'sağ ok: x = -Math.cos(a), z = -Math.sin(a)', 'mavi', '@0+900'], ['@0:üç', 'fare', AT(B8, KIM8[1])]]},
    's8-ipucu2': {c: ['Açıyı kur. İki farkı okun iki sayısıyla çarp, topla. Sonra artı mı diye sor.'], i: [['@0:farkı', 'etiket', 'gorev', 'var yan = (k.x - n.x) * -Math.cos(a) + (k.z - n.z) * -Math.sin(a);', 'sari', '@0+900']]},
    's8-goster': {gosteri: true, kod: B8, ortam: {...O8, taze: 'kod'}, duzen: 'esit', c: [['Yönünü radyana çeviriyorum. Sonra iki oku çarpıp topluyorum.', null, 0.2], ['Artıysa sağ, değilse sol.', null, 0.2], ['Bir yanına geçtim, tıkladım. Sağ el!', null, 0.3], ['Öbür yanındayım. Sol el!', null, 0.5]], i: [['@0:yönünü', 'ekle', NO(B8, KIM8[1]), IK + A8], ['@0:çarpıp', 'ekle', NO(B8, KIM8[1]) + 1, IK + YAN8], ['@1:artıysa', 'degistir', NO(B8, 'return "right_arm"') + 2, 'return "right_arm";', DON8], ['@2', 'panelbas', 'yer/0'], BAS('@2:tıkladım+20'), OY_('@2:sağ+20'), ['@3', 'panelbas', 'yer/1'], BAS('@3:sol+10'), OY_('@3:el!+30')]},
    // ---- 9. Kendi oyununda ----
    's9-dogru': {c: ['Artık kendi dünyandaki heykellerin de canlandı. Eline sağlık!']},
  },
  dene: DENE,
}));
