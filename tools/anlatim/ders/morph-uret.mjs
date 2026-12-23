// 110. ders: koddan morph üretmek. Künyeyi oku, alan değiştir, renkli cam koy, bozuk metni yakala, öfkelendir ve eski halini fotoğraftan geri ver, on adımda kızart. Benzetme: kostümün künyesi, fotoğraf, terzi, ayna. Gösterilerin kişileri: muhafız, demirci, tüccar. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\bNPC['’]?/g, 'en pi si'], [/Blockbuster/g, 'Blokbastır'], [/morph['’]?/g, 'morf'], [/Morph['’]?/g, 'Morf'], [/\bScale['’]?/g, 'Skeyl'], [/\bSkin['’]?/g, 'Skin'], [/\breturn\b/g, 'ritörn'], [/\btrue\b/g, 'tru'], [/\bfalse\b/g, 'fols'], [/\bwarning\b/g, 'vorning'], [/\btick/g, 'tik'], [/\bhas\b/g, 'hez'], [/\bstringify\b/g, 'stringifay'], [/\bgetMorph\b/g, 'getmorf'], [/\bcreateMorph\b/g, 'kriyeyt morf'], [/\beski state/g, 'eski steyt'], [/\bstate/g, 'steyt']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], KAP = (bas, ...ic) => [bas, '{', ...IC(ic), '});'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f));
const NPC = 'var npc = c.getSubject();', KIM = 'var p = c.getObject();', VERI = 'var veri = mappet.toNBT(npc.getMorph());', YAP = 'mappet.createMorph(veri)', GIY = `npc.setMorph(${YAP});`, BUYU = 'veri.setFloat("Scale", 1.4);', FOTO = 'var metin = mappet.toNBT(npc.getMorph()).stringify();', BEKLE = (n) => `c.scheduleScript(${n}, function (c2)`;
// 1: künyeyi oku
const K1 = (...ic) => ALT(F('boyu(veri)', ...ic), F('main(c)', NPC, KIM, VERI, '', 'p.send("Model: " + veri.getString("Name"));', 'p.send("Boy: " + boyu(veri));', 'p.send("§7" + veri.stringify());')), OKU1 = 'return veri.getFloat("Scale");', VAR1 = 'return veri.has("Scale") ? veri.getFloat("Scale") : 1;', B1 = K1(OKU1), C1 = K1(VAR1);
// 2: değiştir, geri giydir
const K2 = (...son) => F('main(c)', NPC, VERI, '', BUYU, ...son), B2 = K2(), C2 = K2(GIY);
// 3: boya
const NOT3 = '// Parçayı listeye ekle, listeyi Skin alanına koy', EKLE3 = 'liste.addCompound(parca);', TAK3 = 'veri.setList("Skin", liste);', YENI = ['var parca = mappet.createCompound();', 'var liste = mappet.createList();'], PARCA = (r = 'renk | 0') => ['parca.setString("Path", veri.getString("Skin"));', `parca.setInt("Color", ${r});`];
const K3 = (...ic) => ALT(F('boya(veri, renk)', ...YENI, '', ...PARCA(), '', ...ic), F('main(c)', NPC, VERI, '', 'boya(veri, 0xffff6b6b);', GIY)), B3 = K3(NOT3), C3 = K3(EKLE3, TAK3);
// 5: bozuk metin
const BAYRAM = (v = '') => ['// Bu metinde bir virgül eksik', `var BAYRAMLIK = '{Name:"blockbuster.fred"${v} Skin:"b.a:fred/skins/tuccar.png"}';`], AL5 = 'var m = mappet.createMorph(metin);', LOG5 = 'mappet.getLogger().warning("Morph metni okunmadı: " + metin);';
const K5 = (ic, bas = BAYRAM()) => ALT(bas, F('giydir(npc, metin)', ...ic), F('main(c)', 'if (giydir(c.getSubject(), BAYRAMLIK)) c.getObject().send("Köylü giyindi");', 'else c.getObject().send("Köylü bayramlığını bulamadı");')), KONTROL5 = BL('if (!m)', LOG5, 'return false;'), B5I = ['npc.setMorph(mappet.createMorph(metin));', '', 'return true;'], B5 = K5(B5I), C5I = [AL5, '', ...KONTROL5, '', 'npc.setMorph(m);', '', 'return true;'], C5 = K5(C5I);
// 6: öfkelenen köylü
const BOYA = F('boya(veri, renk)', ...YENI, '', ...PARCA(), EKLE3, TAK3), OFKELI = F('ofkeliHal(metin)', 'var veri = mappet.createCompound(metin);', '', BUYU, 'boya(veri, 0xffff6b6b);', '', `return ${YAP};`), SES = 'c.getWorld().playSound("minecraft:entity.villager.no", yer.x, yer.y, yer.z, 1, 0.7);', YER_ = 'var yer = npc.getPosition();', DEFTER = 'var defter = npc.getStates();', VARSA = 'if (defter.has("eski")) return;', YAZ6 = 'defter.setString("eski", metin);', KIZ = 'npc.setMorph(ofkeliHal(metin));', GERI = 'npc.setMorph(mappet.createMorph(metin));', SIL6 = 'defter.reset("eski");', AYNA = 'var eski = npc.getMorph();';
const K6 = (...ic) => ALT(BOYA, OFKELI, F('main(c)', ...ic)), B6 = K6(NPC, YER_, AYNA, '', 'npc.setMorph(ofkeliHal(mappet.toNBT(eski).stringify()));', SES, '', ...KAP(BEKLE(100), 'npc.setMorph(eski);'));
/** 6. adımın main'i, parçaları değişebilir */
const M6 = ({bekci = [VARSA, ''], foto = [FOTO, ''], yaz = [YAZ6], giy = [KIZ], t = 100, geri = [GERI, SIL6]} = {}) => K6(NPC, YER_, DEFTER, '', ...bekci, ...foto, ...yaz, ...giy, SES, ...(geri.length ? ['', ...KAP(BEKLE(t), ...geri)] : [])), C6 = M6();
// 7: yavaş yavaş
const RENK7 = F('renk(k)', 'var solan = Math.round(255 - 148 * k);', '', 'return 0xffff0000 | solan << 8 | solan;'), BOYALI = F('boyali(metin, r)', 'var veri = mappet.createCompound(metin);', ...YENI, '', ...PARCA('r'), EKLE3, TAK3, '', `return ${YAP};`), HEMEN7 = 'npc.setMorph(boyali(metin, renk(1)));';
const ADIM7 = (t = 'i * 2', k = 'i / 10', p = 'c, npc, metin, i') => F(`adim(${p})`, ...KAP(BEKLE(t), `npc.setMorph(boyali(metin, renk(${k})));`)), DON7 = 'for (var i = 1; i <= 10; i++)', CAG7 = 'adim(c, npc, metin, i);';
const K7 = (adim, ...is) => ALT(RENK7, BOYALI, ...(adim ? [adim] : []), F('main(c)', NPC, DEFTER, '', VARSA, '', FOTO, '', YAZ6, '', ...is, '', ...KAP(BEKLE(120), GERI, SIL6))), B7 = K7(null, HEMEN7), C7 = K7(ADIM7(), `${DON7} ${CAG7}`);
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 3: [B3, C3], 5: [B5, C5], 6: [B6, C6], 7: [B7, C7]};
// ---- Gösterilerin örnekleri ----
const FRED = (skin, ek = '') => `{Name:"blockbuster.fred",Skin:"b.a:fred/skins/${skin}.png"${ek}}`, KISI = (npc, ad, skin = npc, ek = '', x = 0.5) => ({npc, x, z: 4.5, ad, morph: FRED(skin, ek)});
const O = (l, o = {}) => ({tetik: 'npc', kontrol: ['npcTik'], npcler: l, ...o}), COBAN = O([KISI('koylu', '§aÇoban')]), COBANT = {taze: 'kod', ...COBAN}, MUH = KISI('muhafiz', '§eMuhafız'), DEM = KISI('demirci', '§6Demirci');
/** Kodda metnin geçtiği yer: "satır:metin" */
const AT = (kod, metin, n = 1) => { let k = -1; for (let i = 0; i < n; i++) k = kod.findIndex((x, j) => j > k && x.includes(metin)); if (k < 0) throw new Error('kodda yok: ' + metin); return `${k + 1}:${metin}`; }, NO = (kod, metin, n) => +AT(kod, metin, n).split(':')[0];
// Duruş: künyede yalnız olağan dışı olan yazar
const DUR = 'return veri.getString("Pose");', DURV = 'veri.has("Pose") ? veri.getString("Pose") : "olağan"', D1 = ALT(F('durus(veri)', DUR), F('main(c)', NPC, KIM, VERI, '', 'p.send("§7" + veri.stringify());', 'p.send("Duruşu: " + durus(veri));')), O1 = O([KISI('muhafiz', '§eMuhafız', 'muhafiz', ',Pose:"kilic_havada"', 1.9), {...DEM, x: -0.9}]);
// Kıyafet değiştirme
const D2 = F('main(c)', NPC, KIM, VERI, '', 'veri.setString("Skin", "b.a:fred/skins/demirci.png");', 'p.send("Fotoğrafta: " + veri.getString("Skin"));'), O2 = O([MUH], {taze: 'kod'});
// Üşüyen demirci
const D3 = ALT(F('usut(veri)', 'var buz = mappet.createCompound();', 'var katlar = mappet.createList();', '', 'buz.setString("Path", veri.getString("Skin"));', 'buz.setInt("Color", 0xff6fb4ff | 0);'), F('main(c)', NPC, VERI, '', 'usut(veri);', GIY)), O3 = O([DEM], {taze: 'kod'});
// Görünmez muhafız: metinde bir tırnak eksik
const D5 = ['// Sonda bir tırnak eksik', `var ONLUK = '{Name:"blockbuster.fred",Skin:"b.a:fred/skins/demirci.png}';`, '', ...F('main(c)', NPC, KIM, 'var m = mappet.createMorph(ONLUK);', '', 'npc.setMorph(m);')], O5 = O([MUH], {taze: 'kod'});
// Utangaç demirci: ayna ile fotoğraf
const D6 = F('main(c)', NPC, AYNA, 'var veri = mappet.toNBT(eski);', '', 'veri.setFloat("Scale", 0.6);', GIY, '', ...KAP(BEKLE(40), 'npc.setMorph(eski);')), O6 = O([DEM], {taze: 'kod'});
// Şişen demirci: döngü ile kat kat
const SISIR = ['// ---- Buradan aşağısı hazır ----', ...F('sisir(metin, boy)', 'var veri = mappet.createCompound(metin);', '', 'veri.setFloat("Scale", boy);', '', `return ${YAP};`)], D7M = (...ic) => F('main(c)', NPC, FOTO, '', ...ic), D7 = ALT(D7M(...BL('for (var i = 1; i <= 5; i++)', ...KAP(BEKLE('i * 10'), 'npc.setMorph(sisir(metin, 1 + i * 0.2));'))), SISIR);
const D7B = ALT(F('kat(c, npc, metin, i)', ...KAP(BEKLE('i * 10'), 'npc.setMorph(sisir(metin, 1 + i * 0.2));')), D7M('for (var i = 1; i <= 5; i++) kat(c, npc, metin, i);'), SISIR), O7 = O([DEM], {taze: 'kod'});
// ---- Tahta: soldan sağa x azalır ----
const D_ = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; }, BOS = [...D_('air', -14, 64, -4, 14, 76, 24), ...D_('grass', -11, 63, -3, 11, 63, 16)];
/** Bloktan yüz: 5 geniş, 5 yüksek. ten: [blok, renk] */
const YUZ = (x, y, z, {sac = 12, biyik, ten = ['stained_hardened_clay', 0]} = {}) => { const T = (i, j) => [ten[0], x + i, y + j, z, ten[1]], l = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) l.push(T(i, j)); return [...l, ...[1, 2, 3].map((i) => ['wool', x + i, y, z, biyik ? 15 : i === 2 ? 14 : -1]).filter((b) => b[4] >= 0), ['stained_hardened_clay', x + 2, y + 1, z, 12], ['wool', x + 1, y + 2, z, 15], ['wool', x + 3, y + 2, z, 15], ...(sac === null ? [] : [[0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [0, 3], [4, 3], [0, 2], [4, 2]].map(([i, j]) => ['wool', x + i, y + j, z, sac]))]; };
/** Yüzün çevresine çerçeve */
const CER = (x, y, z, ad, m) => [...D_(ad, x - 1, y - 1, z, x + 5, y - 1, z, m), ...D_(ad, x - 1, y + 5, z, x + 5, y + 5, z, m), ...D_(ad, x - 1, y, z, x - 1, y + 4, z, m), ...D_(ad, x + 5, y, z, x + 5, y + 4, z, m)];
const GOVDE = (x, z, m) => D_('wool', x, 64, z, x + 4, 65, z, m), DIK = [[0, 0.5, 0.5, 0, 1, 3.4]];
const GENIS = (s) => { const b = '\u00a0'.repeat(Math.max(0, Math.round((1180 - s.length * 56) / 72))); return b + s + b; }, B = (y, yazi, r, an, son, punto = 130) => ({t: 'buyuk', x: 0, w: 1920, y, yazi: GENIS(yazi), punto, r, an, ...(son ? {son} : {})}), ALTA = (y, l, punto) => l.map(([yazi, r, an, son], i) => B(y, yazi, r, an, son ?? l[i + 1]?.[2], punto));
const KART = (x, y, w, yazi, r, an, son, punto = 60) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi].flat(), ...(son ? {son} : {})}), KAGIT = (x, y, w, baslik, isler, an, son, okuma) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(son ? {gizle: son} : {}), ...(okuma ? {okuma} : {})}), KUTU = (x, y, boy, ad, r, an, deger, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...o});
const OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, olcek: 0.62, ...o}), TOP = (an, x, y, z, n = 14, d = 0.4, ad = 'happyVillager') => [an, ad, x, y, z, n, d, 0], KOYLU = (x, z, ad, o) => ({tur: 'villager', x, z, yon: 180, ad, ...o}), BEN = (x, z, ad, o) => ({tur: 'player', x, z, yon: 180, ad, ...o});
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z = '@0') => [[z, 'isaret', '$yer']], OY_ = (z) => [z, 'fare', 'oyun'], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], BAS = (z, npc = 'koylu') => [z, 'panelbas', 'npcTik/' + npc], CAL = (z) => [z, 'tikla', 'calistir'], IK = '    ', IK2 = '        ';
// ---- Denenecek yanlışlar ----
const IPU = [['ipucu']];
const RET1 = (x) => K1(`return ${x};`), S3 = (...ic) => K3(...ic), B5M = (o) => K5([AL5, '', ...BL('if (!m)', ...o), '', 'npc.setMorph(m);', '', 'return true;']);
const D7K = (t, k) => K7(ADIM7(t, k), `${DON7} ${CAG7}`), IC7 = (...ic) => BL(DON7, ...KAP(BEKLE('i * 2'), ...ic));
const DENE = {
  1: [
    ['s1-bos', B1], ['s1-tirnak', RET1('veri.has(Scale) ? veri.getFloat("Scale") : 1')], ['s1-ters', RET1('veri.has("Scale") ? 1 : veri.getFloat("Scale")')], ['s1-harf', RET1('veri.has("scale") ? veri.getFloat("Scale") : 1')], ['s1-null', RET1('veri.getFloat("Scale") === null ? 1 : veri.getFloat("Scale")')], ['s1-kisayol', B1.map((x) => x.replace('"Boy: " + boyu(veri)', '"Boy: 1"'))], ['s1-hepbir', RET1('1')], ['s1-tam', RET1('veri.has("Scale") ? veri.getInt("Scale") : 1')],
    ['s1-donus', K1('veri.has("Scale") ? veri.getFloat("Scale") : 1;')], ['s1-evet', RET1('veri.has("Scale")')], ['s1-kim', RET1('has("Scale") ? veri.getFloat("Scale") : 1')], ['s1-ipucu', IPU], ['s1-ipucu2', IPU],
    ['s1-dogru', K1('if (!veri.has("Scale")) return 1;', '', OKU1)],
  ],
  2: [
    ['s2-bos', B2], ['s2-veri', K2('npc.setMorph(veri);')], ['s2-metin', K2('npc.setMorph(veri.stringify());')], ['s2-mappet', K2(GIY.replace('mappet.', ''))], ['s2-giymedi', K2(`var m = ${YAP};`)], ['s2-eski', K2('npc.setMorph(npc.getMorph());')], ['s2-terzi', K2('npc.setMorph(mappet.createMorph(npc.getMorph()));')], ['s2-bastan', F('main(c)', NPC, '', 'npc.setMorph(mappet.createMorph(\'{Name:"blockbuster.fred",Scale:1.4f}\'));')],
    ['s2-virgul', C2.map((x) => x.replace('1.4', '1,4'))], ['s2-olcu', C2.map((x) => x.replace('1.4', '14'))], ['s2-carp', C2.map((x) => x.replace('1.4', 'veri.getFloat("Scale") * 1.4'))], ['s2-kime', K2(GIY.replace('npc.setMorph', 'c.getObject().setMorph'))], ['s2-sira', F('main(c)', NPC, VERI, '', GIY, BUYU)], ['s2-ipucu', IPU], ['s2-ipucu2', IPU],
    ['s2-dogru', K2(`var m = ${YAP};`, '', 'if (m) npc.setMorph(m);')],
  ],
  3: [
    ['s3-bos', B3], ['s3-add', S3('liste.add(parca);', TAK3)], ['s3-set', S3(EKLE3, 'veri.set("Skin", liste);')], ['s3-kutu', S3(EKLE3, 'veri.setCompound("Skin", liste);')], ['s3-takmadi', S3(EKLE3)], ['s3-bosliste', S3(TAK3)], ['s3-cam', S3('veri.setInt("Color", renk | 0);')], ['s3-ad', S3(EKLE3, TAK3.replace('Skin', 'skin'))], ['s3-tirnak', S3(EKLE3, 'veri.setList("Skin", "liste");')], ['s3-parcakendi', S3('veri.setCompound("Skin", parca);')], ['s3-kendisi', S3('liste.addCompound(veri);', TAK3)], ['s3-parcaya', S3(EKLE3, 'parca.setList("Skin", liste);')], ['s3-ipucu', IPU], ['s3-ipucu2', IPU],
    ['s3-dogru', S3(TAK3, EKLE3)],
  ],
  4: [['s4-yok', 0], ['s4-zaten', 2], ['s4-ipucu', IPU], ['s4-dogru', 1]],
  5: [
    ['s5-bos', B5], ['s5-virgul', K5(B5I, BAYRAM(','))], ['s5-try', K5([...BL('try', 'npc.setMorph(mappet.createMorph(metin));', 'return true;'), ...BL('catch (e)', LOG5, 'return false;')])], ['s5-sonra', K5([AL5, '', 'npc.setMorph(m);', '', ...KONTROL5, '', 'return true;'])], ['s5-ters', K5(C5I.map((x) => x.replace('(!m)', '(m)')))], ['s5-metin', K5(C5I.map((x) => x.replace('(!m)', '(!metin)')))], ['s5-donus', B5M([LOG5])], ['s5-atlar', K5([AL5, '', 'if (m) npc.setMorph(m);', `else ${LOG5}`, '', 'return true;'])], ['s5-gunluk', B5M(['return false;'])],
    ['s5-seviye', B5M([LOG5.replace('warning', 'info'), 'return false;'])], ['s5-sohbet', B5M(['c.send("Morph metni okunmadı");', 'return false;'])], ['s5-logger', B5M([LOG5.replace('mappet.', ''), 'return false;'])], ['s5-truesiz', K5(C5I.slice(0, -2))], ['s5-giymez', K5(C5I.filter((x) => x !== 'npc.setMorph(m);'))], ['s5-yazi', B5M([LOG5, 'return "false";'])], ['s5-ipucu', IPU], ['s5-ipucu2', IPU],
    ['s5-dogru', K5([AL5, '', ...BL('if (m)', 'npc.setMorph(m);', 'return true;'), '', LOG5, '', 'return false;'])],
  ],
  6: [
    ['s6-bos', B6], ['s6-ayna', M6({foto: [FOTO, AYNA, ''], geri: ['npc.setMorph(eski);', SIL6]})], ['s6-aynayaz', M6({foto: [AYNA, FOTO, ''], yaz: ['defter.setString("eski", eski);'], geri: ['npc.setMorph(mappet.createMorph(defter.getString("eski")));', SIL6]})], ['s6-metinver', M6({geri: ['npc.setMorph(metin);', SIL6]})], ['s6-kilitsiz', M6({bekci: []})], ['s6-kilitters', M6({bekci: [VARSA.replace('(defter', '(!defter'), '']})], ['s6-kilitsonra', M6({bekci: [], yaz: [YAZ6, VARSA]})], ['s6-kayitsiz', M6({yaz: []})],
    ['s6-silinmedi', M6({geri: [GERI]})], ['s6-null', M6({geri: ['npc.setMorph(null);', SIL6]})], ['s6-erken', M6({t: 5})], ['s6-gec', M6({t: 1000})], ['s6-donmuyor', M6({geri: []})], ['s6-kizmadi', M6({giy: []})], ['s6-ofkeliver', M6({giy: ['ofkeliHal(metin);']})], ['s6-sonra', M6({bekci: [VARSA, '', KIZ.replace('metin', 'mappet.toNBT(npc.getMorph()).stringify()'), ''], giy: []})], ['s6-ipucu', IPU], ['s6-ipucu2', IPU],
    ['s6-dogru', M6({geri: ['npc.setMorph(mappet.createMorph(defter.getString("eski")));', SIL6]})],
  ],
  7: [
    ['s7-bos', B7], ['s7-dongu', K7(null, ...IC7('npc.setMorph(boyali(metin, renk(i / 10)));'))], ['s7-hemenkaldi', K7(ADIM7(), HEMEN7, '', `${DON7} ${CAG7}`)], ['s7-beklemez', K7(null, ...BL(DON7, 'npc.setMorph(boyali(metin, renk(i / 10)));'))], ['s7-hizli', D7K('i')], ['s7-agir', D7K('i * 20')], ['s7-aynian', D7K('2')], ['s7-onsuz', D7K('i * 2', 'i')], ['s7-dokuz', K7(ADIM7(), `${DON7.replace('<=', '<')} ${CAG7}`)], ['s7-ters', D7K('i * 2', '1 - i / 10')],
    ['s7-ustune', K7(F('adim(c, npc, i)', ...KAP(BEKLE('i * 2'), 'npc.setMorph(boyali(mappet.toNBT(npc.getMorph()).stringify(), renk(i / 10)));')), `${DON7} adim(c, npc, i);`)], ['s7-cagirmadi', K7(ADIM7())], ['s7-metinsiz', K7(ADIM7(undefined, undefined, 'c, npc, i'), `${DON7} adim(c, npc, i);`)], ['s7-ipucu', IPU], ['s7-ipucu2', IPU],
    ['s7-dogru', K7(null, 'var katlar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];', '', ...KAP('katlar.forEach(function (i)', ...KAP(BEKLE('i * 2'), 'npc.setMorph(boyali(metin, renk(i / 10)));')))],
  ],
};

export default ders(oku({
  slug: 'morph-uret', no: 110, seviye: 'zor', baslik: 'Koddan morph üret',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 6, kod: C6, ortam: COBANT, duzen: 'oyun', on: 0.9, art: 0.8, c: [
      'Köyün en sakin adamı bu çoban. Bakalım bir dokununca ne olacak?',
      ['Büyüdü, kıpkırmızı oldu, bana homurdanıyor! Sakin ol çoban, sayıyorum.', null, 0.3],
      ['Beş saniye doldu. Eski hali aynen geri geldi.', null, 1.1],
    ], i: [OY_('@0:çoban'), BAS('@0:dokununca'), OY_('@1'), ['@2:eski', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 7, kod: C7, ortam: COBAN, duzen: 'oyun', on: 0.5, art: 0.9, c: [
      'Bir de ağır ağır kızaranı var. Pembeleşti, kızardı, işte patladı!',
      'Panele hiç girmedik. Boyunu da rengini de kod değiştirdi. Şimdi sen yapacaksın.',
    ], i: [BAS('@0:ağır'), OY_('@0:pembeleşti'), OY_('@1:boyunu')]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: COBAN, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Daha önce hazır kostümler giydirdin. Bugün kostümün kendisini koddan değiştireceğiz.',
      'Künyesini okuyacak, boyunu ve rengini değiştireceksin. Bozuk metni yakalayacak, eski halini de aynen geri vereceksin.',
    ], perde: {gorsel: GIRIS(110, 'Zor', 'Koddan morph üret', [['Künyeyi oku', '@1:künyesini'], ['Boyunu ve rengini değiştir', '@1:boyunu'], ['Bozuk metni yakala', '@1:bozuk'], ['Eski halini aynen geri ver', '@1:eski']])}},
    // ---- 1: künye ----
    {ad: 'kunye', kisim: 'anlat', bolum: 'Kostümün künyesi', gosteri: true, adim: 1, kod: B1, ortam: COBAN, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Her kostümün bir künyesi vardır. Modeli, skini, boyu, rengi orada yazar.',
      'Ama künye yalnız olağan dışı olanı yazar. Dönercinin fişi gibi. Acısız yazar, boy yazmaz. Yani normal boy.',
      'Boy yazmıyor diye sana sıfır santim döner vermezler. Kod ise verir! Yazmayan sayıyı sıfır okur, hata da çıkmaz.',
    ], perde: {gorsel: [
      OYUN(310, 40, 810, 640, 'Dönerci', {bak: [[0, 0.5, 0.6, 0, 5, 1.8]], ek: [[0, [...BOS, ...D_('planks', -4, 63, 8, 5, 63, 10), ...D_('brick_block', -4, 64, 10, 5, 68, 10)]], ['@1', [...D_('planks', -2, 64, 5, 3, 64, 5), ['lit_furnace', 3, 64, 9], ['lit_furnace', 3, 65, 9], ['hay_block', -2, 65, 5]]]], canlilar: [KOYLU(0.5, 4.8, 'Çoban', {bit: '@1', salla: ['@0:modeli', '@0:rengi']}), KOYLU(1.2, 6.6, 'Dönerci', {bas: '@1', el: 'bread', salla: ['@1:dönercinin', '@1:acısız', '@2:döner'], unlem: '@2:sıfır'}), BEN(-1.4, 3.6, 'Sen', {bas: '@1', yon: 20})], parcacik: [TOP('@1:fişi', 3.5, 66.4, 8.4, 12, 0.3, 'cloud'), TOP('@2:vermezler', 1.2, 66.6, 6.4, 10, 0.4, 'angryVillager')]}),
      KAGIT(1150, 70, 430, 'Künye', [['Model: fred', '@0:modeli'], ['Skin: koylu', '@0:skini']], 8, '@1-4'), KAGIT(1150, 70, 430, 'Fiş', [['Et döner', '@1:fişi'], ['Acısız', '@1:acısız']], '@1:dönercinin'), KUTU(1262, 440, 205, 'boy', 'pembe', '@2', [['@2:yazmıyor', '?'], ['@2:kod', '0']]),
      ...ALTA(780, [['Kostümün künyesi', 'mavi', 8], ['Yalnız olağan dışı olan', 'sari', '@1'], ['Boy yazmıyor: normal boy', 'yesil', '@1:boy'], ['Boyu 0 santim mi?', 'pembe', '@2'], ['Kod: yazmıyorsa 0', 'pembe', '@2:kod']], 120),
    ]}},
    {ad: 'durus', gosteri: true, adim: 1, kod: D1, ortam: O1, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Şu emir künyenin fotoğrafını çeker. Muhafızın kılıcı havada. Tıklıyorum, künyesinde duruşu da yazıyor.',
      ['Demirciye tıklıyorum. Duruşu bomboş! Olağan duruyor, o yüzden öyle bir satır yok.', null, 0.2],
      ['O halde sorarım. Bu satır var mı? Varsa oku, yoksa olağan de.', null, 0.2],
      ['Demirciye bir daha. Olağan!', null, 0.2],
    ], i: [['@0:fotoğrafını', 'fare', AT(D1, 'mappet.toNBT')], ['@0:fotoğrafını', 'isaret', AT(D1, 'mappet.toNBT(npc.getMorph())'), '@0:muhafızın'], OY_('@0:kılıcı'), BAS('@0:tıklıyorum', 'muhafiz'), SOH('@0:duruşu'), BAS('@1:tıklıyorum', 'demirci'), SOH('@1:bomboş'), ['@2:var', 'degistir', 3, 'veri.getString("Pose")', DURV], BAS('@3', 'demirci'), SOH('@3:olağan')]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: ['Sıra sende. Çobanın boyu künyesinde yazmıyor, sohbette sıfır çıkıyor. Boy yazmıyorsa bir döndür.'], i: [['@0:boyu', 'fare', AT(B1, 'veri.getFloat')], ['@0:boyu', 'isaret', AT(B1, OKU1)], GOR('@0:yazmıyorsa')]},
    // ---- 2: fotoğraf ve terzi ----
    {ad: 'biyik', bolum: 'Fotoğrafa bıyık çizmek', gosteri: true, adim: 2, kod: B2, ortam: COBANT, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Elindeki yalnız bir fotoğraf. Fotoğrafına bıyık çizsen, adamın kendi bıyığı çıkar mı? Çıkmaz.',
      'Fotoğrafı terziye götürürsün. Terzi ona bakıp yeni bir kostüm diker. Sen de adama giydirirsin.',
      'Kodda da üç iş var. Fotoğrafı değiştir, yeni kostümü diktir, giydir.',
    ], perde: {gorsel: [
      OYUN(330, 30, 1260, 700, 'Atölye', {bak: DIK, ek: [[0, [...BOS, ...GOVDE(3, 9, 5), ...YUZ(3, 66, 9), ...CER(-6, 65, 9, 'planks'), ...YUZ(-6, 65, 9)]], ['@0:bıyık', YUZ(-6, 65, 9, {biyik: 1})], ['@1:giydirirsin', YUZ(3, 66, 9, {biyik: 1})]],
        canlilar: [KOYLU(0.6, 6.4, 'Terzi', {bas: '@1', yol: [['@1', -2.6, 6.4], ['@1:terzi', -2.6, 6.4], ['@1:diker', 0.6, 6.4], ['@1:giydirirsin-6', 2.4, 6.4]], salla: ['@1:bakıp', '@1:yeni', '@1:diker', '@1:giydirirsin']})], parcacik: [TOP('@0:bıyık', -3.5, 65.5, 8.6, 20, 1, 'cloud'), TOP('@1:giydirirsin', 5.5, 67, 8.6, 30, 1.6)]}),
      ...ALTA(790, [['Solda adam, sağda fotoğrafı', 'mavi', 8], ['Adamın bıyığı çıkmadı', 'pembe', '@0:çıkar'], ['Terzi yeni kostüm diker', 'sari', '@1'], ['Adama giydirdin', 'yesil', '@1:giydirirsin', '@2']], 120),
      KART(330, 790, 610, 'createMorph(veri)', 'sari', '@2:yeni', undefined, 54), KART(980, 790, 610, 'npc.setMorph(m)', 'yesil', '@2:giydir', undefined, 54),
    ]}},
    {ad: 'terzi', gosteri: true, adim: 2, kod: D2, ortam: O2, duzen: 'esit', on: 0.5, art: 1, c: [
      'Muhafıza demirci önlüğü giydireceğim. Fotoğraftaki skini değiştirdim. Tıklıyorum.',
      ['Fotoğrafta demirci yazıyor, muhafız ise hâlâ muhafız.', null, 0.2],
      ['Fotoğrafı terziye veriyorum. Dönen kostümü de giydiriyorum.', null, 0.2],
      ['Tıkladım. Hayırlı olsun usta!', null, 0.2],
    ], i: [['@0:skini', 'fare', AT(D2, 'veri.setString')], BAS('@0:tıklıyorum', 'muhafiz'), SOH('@1:fotoğrafta'), OY_('@1:muhafız'), ['@2:terziye', 'ekle', NO(D2, 'p.send'), '\n    var m = mappet.createMorph(veri);'], ['@2:dönen', 'ekle', NO(D2, 'p.send') + 2, '    npc.setMorph(m);'], BAS('@3', 'muhafiz'), OY_('@3:hayırlı'), ['@3:usta', 'kutla', 'oyun']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: ['Sıra sende. Çobanın boyu fotoğrafta bir nokta dört oldu, kendisi ise aynı boyda. Fotoğraftan yeni kostümü diktir, çobana giydir.'], i: [['@0:fotoğrafta', 'fare', AT(B2, 'veri.setFloat')], ['@0:fotoğrafta', 'isaret', AT(B2, BUYU)], GOR('@0:diktir')]},
    // ---- 3: renkli cam ----
    {ad: 'cam', bolum: 'Önüne renkli cam koy', gosteri: true, adim: 3, kod: B3, ortam: COBAN, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Köylüyü boyamak, önüne renkli cam koymak gibidir. Kırmızı camda kızarır, mavide üşür. Beyazda hiç değişmez.',
      'Skin alanı bir adresti. Oraya şimdi bir liste koyacağız. Listede tek parça var. Resmin yolu ve camın rengi.',
      'Renk sayısı, kutusuna sığmayacak kadar büyüktür. Sondaki sıfırlı işlem onu katlar, sığdırır. Renk aynı kalır.',
    ], perde: {gorsel: [
      OYUN(330, 30, 1260, 620, 'Camcı', {gizle: '@1-6', bak: [[0, 0.5, 0.6, 0, 3, 1.7]], ek: [[0, BOS], ...[['@0:kırmızı', 3, 14], ['@0:mavide', 0, 11], ['@0:beyazda', -3, 0]].map(([an, x, m]) => [an, D_('stained_glass', x, 64, 4, x, 65, 4, m)])], canlilar: [3.5, 0.5, -2.5].map((x, i) => KOYLU(x, 5.4, undefined, {salla: [['@0:kızarır', '@0:üşür', '@0:değişmez'][i]]})), parcacik: [TOP('@0:üşür', 0.5, 66.4, 5.2, 14, 0.4, 'snowballpoof')]}),
      ...ALTA(740, [['Önüne renkli cam', 'mavi', 8], ['Kırmızı cam: kızardı', 'pembe', '@0:kırmızı'], ['Mavi cam: üşüdü', 'mavi', '@0:mavide'], ['Beyaz cam: aynı köylü', 'yesil', '@0:beyazda', '@1-4']], 130),
      {t: 'parcali', x: 270, y: 120, w: 1380, punto: 52, gir: '@1', goster: '@1', parcalar: [['Skin:'], ['[', 'liste', '@1:liste', 'mavi', 'ust'], ['{'], ['Path:"koylu.png"', 'resmin yolu', '@1:yolu', 'yesil'], [','], ['Color:-38037', 'camın rengi', '@1:camın', 'pembe'], ['}]']]},
      KUTU(540, 725, 250, 'Color', 'pembe', '@2', [['@2:sayısı', '4294929259'], ['@2:katlar', '-38037']]), ...ALTA(475, [['4294929259 sığmaz', 'pembe', '@2:sığmayacak'], ['Aynı renk, sığan sayı', 'yesil', '@2:katlar']], 84), KART(850, 820, 520, 'renk | 0', 'sari', '@2:sıfırlı', undefined, 76),
    ]}},
    {ad: 'usu', gosteri: true, adim: 3, kod: D3, ortam: O3, duzen: 'esit', on: 0.5, art: 1, c: [
      'Demirciyi üşüteceğim. Parçaya resmin yolunu ve buz mavisini koydum.',
      ['Parçayı listeye ekliyorum. Liste de Skin alanına giriyor, adresin yerine.', null, 0.2],
      ['Tıklıyorum. Buz gibi oldu, ocağın başına koş!', null, 0.2],
    ], i: [['@0:yolunu', 'fare', AT(D3, 'buz.setString')], ['@0:mavisini', 'fare', AT(D3, 'buz.setInt')], ['@1:listeye', 'ekle', 7, '\n    katlar.addCompound(buz);'], ['@1:skin', 'ekle', 9, '    veri.setList("Skin", katlar);'], BAS('@2', 'demirci'), OY_('@2:buz'), ['@2:koş', 'kutla', 'oyun']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: ['Sıra sende. Çobanın kırmızı parçası hazır, listesi de boş duruyor. Parçayı listeye ekle, listeyi Skin alanına koy.'], i: [['@0:parçası', 'fare', AT(B3, 'parca.setInt')], ['@0:listesi', 'fare', AT(B3, 'var liste')], ['@0:parçayı', 'isaret', AT(B3, NOT3)]]},
    // ---- 4: neden önce ----
    {ad: 'soru', bolum: 'Neden önce saklarsın?', soru: 4, duzen: 'soru', on: 0.4, c: ['Çobanı öfkelendirmeyi biliyorsun. Peki sakinleşince eski haline nasıl dönecek? Bir düşün, neden önce saklarsın?']},
    // ---- 5: görünmez köylü ----
    {ad: 'hayalet', bolum: 'Görünmez köylü', gosteri: true, adim: 5, kod: B5, ortam: COBAN, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Metni elle yazarken bir virgül kaçtı. Terzi bozuk tariften kostüm dikmez. Hata da vermez, elin boş döner.',
      'O boşu oyuncuya giydirirsen, kostümün altından insan çıkar. NPC’nin altında ise kimse yoktur. Köylü görünmez olur!',
    ], perde: {gorsel: [
      OYUN(330, 30, 1260, 660, 'Köy meydanı', {bak: [[0, 0.5, 0.4, 0, 4, 1.8]], ek: [[0, BOS]], canlilar: [KOYLU(0.5, 5, 'Terzi', {bit: '@1', salla: ['@0:terzi', '@0:dikmez', '@0:boş']}), BEN(-2.4, 4, 'Sen', {bit: '@1', yon: 40, el: 'paper', yol: [[0, -4, 4], ['@0:metni', -4, 4], ['@0:terzi', -1.4, 4.6]]}),
        {tur: 'wolf', x: 2.4, z: 5, yon: 180, ad: 'Oyuncu', bas: '@1', bit: '@1:altından'}, BEN(2.4, 5, 'Oyuncu', {bas: '@1:altından', salla: ['@1:insan']}), KOYLU(-1.4, 5, 'NPC', {bas: '@1', bit: '@1:kimse'})], parcacik: [TOP('@0:boş', 0.5, 65.6, 4.6, 10, 0.3, 'cloud'), TOP('@1:altından', 2.4, 65, 5, 26, 0.5, 'cloud'), TOP('@1:kimse', -1.4, 65, 5, 26, 0.5, 'cloud')]}),
      ...ALTA(780, [['Bir virgül kaçtı', 'sari', 8], ['Terzi: bunu dikemem', 'pembe', '@0:terzi'], ['Elin boş döndü: null', 'pembe', '@0:elin'], ['Oyuncu: altında insan var', 'yesil', '@1'], ['NPC: altında kimse yok', 'pembe', '@1:npc']], 120),
    ]}},
    {ad: 'gorunmez', gosteri: true, adim: 5, kod: D5, ortam: O5, duzen: 'esit', on: 0.5, art: 1, c: [
      'Muhafıza yine önlük veriyorum, ama metinde bir tırnak eksik. Tıklıyorum.',
      ['Nereye gitti bu? Adı havada duruyor, kendisi yok!', null, 0.4],
      ['Terziden döneni kutuya almıştım. Doluysa giydiriyorum, boşsa haber veriyorum.', null, 0.2],
      ['Bir daha. Muhafız yerinde, kusur da belli.', null, 0.2],
    ], i: [['@0:tırnak', 'fare', '2:png'], BAS('@0:tıklıyorum', 'muhafiz'), OY_('@1:nereye'), ['@2:doluysa', 'degistir', NO(D5, 'npc.setMorph'), 'npc.setMorph(m);', 'if (m) npc.setMorph(m);'], ['@2:boşsa', 'ekle', NO(D5, 'npc.setMorph'), '    else p.send("§eTerzi: bunu dikemem");'], BAS('@3', 'muhafiz'), OY_('@3:muhafız'), SOH('@3:kusur')]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Kostüm boş döndüyse köylüye dokunma, günlüğe uyarı yaz, false döndür. Dolu döndüyse giydir, true döndür.',
      'Uyarıyı oyuncu değil, sunucunun sahibi okur. O yüzden sohbete değil, Mappet’in günlüğüne yazarız. Metni düzeltme, kusur orada dursun.',
    ], i: [['@0:kostüm', 'fare', AT(B5, 'npc.setMorph')], ['@0:kostüm', 'isaret', AT(B5, 'npc.setMorph(mappet.createMorph(metin));')], ['@1:günlüğüne', 'fare', 'gorev'], ['@1:günlüğüne', 'etiket', 'gorev', 'mappet.getLogger().warning("...")', 'sari', '@1+1800']]},
    // ---- 6: ayna ve fotoğraf ----
    {ad: 'utangac', bolum: 'Ayna mı, fotoğraf mı?', gosteri: true, adim: 6, kod: D6, ortam: O6, duzen: 'esit', on: 0.5, art: 1, c: [
      'Demirci çok utangaç. Dokununca küçülüyor, iki saniye sonra eski boyuna dönecek. Eskisini de sakladım.',
      ['Tıkladım, küçüldü. Bir, iki. Hâlâ küçük! Oysa eskisini giydirdim.', null, 0.3],
    ], i: [OY_('@0:demirci'), ['@0:eskisini', 'fare', AT(D6, 'var eski')], ['@0:eskisini', 'isaret', AT(D6, AYNA), '@0!'], BAS('@1', 'demirci'), OY_('@1:küçüldü'), ['@1:oysa', 'fare', AT(D6, 'npc.setMorph(eski)')]]},
    {ad: 'ayna', gosteri: true, adim: 6, kod: D6, ortam: O6, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Berbere gideceksin, eski halini saklamak istiyorsun. Aynayı mı saklarsın, fotoğrafı mı?',
      'Saçlar kesildi. Aynada yeni halin var! Fotoğrafta ise saçların yerinde.',
      'Üstündeki morph’u alan emir aynadır, hep şimdiki hali gösterir. Künyenin metni ise fotoğraftır, bir daha değişmez.',
    ], perde: {gorsel: [
      OYUN(330, 30, 1260, 700, 'Berber', {bak: DIK, ek: [[0, [...BOS, ...CER(2, 65, 9, 'quartz_block'), ...YUZ(2, 65, 9), ...CER(-6, 65, 9, 'planks'), ...YUZ(-6, 65, 9)]], ['@1:kesildi', YUZ(2, 65, 9, {sac: null})]],
        canlilar: [KOYLU(0.4, 6.4, 'Berber', {salla: ['@0:berbere', '@1', '@1:kesildi']})], parcacik: [TOP('@1:kesildi', 4.5, 69, 8.6, 30, 1.2, 'cloud'), TOP('@1:fotoğrafta', -3.5, 69, 8.6, 14, 1), TOP('@2:fotoğraftır', -3.5, 67, 8.6, 24, 1.6)]}),
      ...ALTA(790, [['Solda ayna, sağda fotoğraf', 'mavi', 8], ['Ayna: yeni halin', 'pembe', '@1'], ['Fotoğraf: eski halin', 'yesil', '@1:fotoğrafta', '@2']], 120),
      KART(330, 790, 610, 'npc.getMorph()', 'pembe', '@2:üstündeki', undefined, 54), KART(980, 790, 610, 'veri.stringify()', 'yesil', '@2:künyenin', undefined, 54),
    ]}},
    {ad: 'utangac2', gosteri: true, adim: 6, kod: D6, ortam: {...O6, sira: 2}, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Daha boyu değişmeden, künyeyi metne çevirip saklıyorum. İşte fotoğraf.',
      ['Dönüşte de o metinden yepyeni bir kostüm diktiriyorum.', null, 0.2],
      ['Tıkladım, küçüldü. Bir, iki. Büyüdü!', null, 0.2],
    ], i: [['@0:metne', 'ekle', NO(D6, 'mappet.toNBT'), '    var foto = veri.stringify();'], ['@1:metinden', 'degistir', NO(D6, 'npc.setMorph(eski)') + 1, 'eski', 'mappet.createMorph(foto)'], BAS('@2', 'demirci'), OY_('@2:küçüldü'), ['@2:büyüdü', 'kutla', 'oyun']]},
    {ad: 'dokun', gosteri: true, adim: 6, kod: B6, ortam: COBANT, duzen: 'kod', c: ['Çobanın kodunda da aynı kusur var. Fotoğraf yerine aynayı saklayan satır hangisi? Üstüne dokun.'], i: [['@0', 'fare', AT(B6, 'function main')]],
      dokun: {dogru: [AT(B6, AYNA)], yakin: [AT(B6, 'npc.setMorph(eski);'), AT(B6, 'npc.setMorph(ofkeliHal')], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende, hepsi bir arada. Çoban zaten öfkeliyse çık. Yoksa eski diye öfkeli hali saklarsın. Defterdeki eski kaydı sana bunu söyler.',
      'Sonra metni sakla, öfkelendir. Yüz tick dolunca metinden kostüm diktir, giydir, kaydı sil. Boyayan ve öfkelendiren fonksiyonlar yukarıda hazır.',
    ], i: [['@0:öfkeliyse', 'fare', AT(B6, 'var yer')], GOR('@0:defterdeki'), ['@1:metni', 'isaret', AT(B6, AYNA), '@1:yüz'], ['@1:yüz', 'isaret', AT(B6, 'npc.setMorph(eski);')], ['@1:öfkelendiren', 'fare', AT(B6, 'function ofkeliHal')]]},
    // ---- 7: kat kat ----
    {ad: 'defter', bolum: 'Zor hali: ağır ağır kızar', gosteri: true, adim: 7, kod: B7, ortam: COBAN, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Defterin köşesine on resim çiz, sayfaları hızla çevir. Resim canlanır! Öfke de on küçük renkle akar.',
      'Ama her sayfayı temiz resimden çiz. Boyalı resmin Skin alanında adres değil, liste vardır. Üstüne boyarsan yolu bulamaz, skini kaybedersin.',
    ], perde: {gorsel: [
      OYUN(330, 30, 860, 700, 'Defter', {bak: [[0, 0.5, 1.2, 0, 1, 3.4]], ek: [[0, [...BOS, ...CER(-2, 65, 8, 'wool', 0), ...YUZ(-2, 65, 8)]], ...[['@0:hızla', 'stained_hardened_clay', 0], ['@0:canlanır', 'stained_hardened_clay', 6], ['@0:öfke', 'wool', 6], ['@0:on#2', 'stained_hardened_clay', 14], ['@0:akar', 'wool', 14], ['@1', 'stained_hardened_clay', 0], ['@1:boyalı', 'wool', 14]].map(([an, ad, m]) => [an, YUZ(-2, 65, 8, {ten: [ad, m]})]), ['@1:kaybedersin', D_('air', -2, 65, 8, 2, 69, 8)]], canlilar: [], parcacik: [TOP('@0:akar', 0.5, 69, 7.4, 16, 1.4, 'angryVillager'), TOP('@1:kaybedersin', 0.5, 67, 7.6, 30, 1.4, 'cloud')]}),
      KAGIT(1230, 90, 400, 'Sayfa', [['Temiz metin', '@1:temiz'], ['Rengini koy', '@1:temiz+14'], ['Giydir', '@1:temiz+28']], '@1'), KUTU(1290, 170, 300, 'renk', 'pembe', 8, [[8, '0'], ['@0:canlanır', '0.3'], ['@0:öfke', '0.5'], ['@0:on#2', '0.8'], ['@0:akar', '1']], {gizle: '@1-6'}),
      ...ALTA(790, [['On resim, tek akış', 'mavi', 8], ['Hızla çevirince canlanır', 'sari', '@0:hızla'], ['Her sayfa temiz resimden', 'yesil', '@1'], ['Üstüne boyarsan', 'sari', '@1:boyalı'], ['Skin kayboldu', 'pembe', '@1:kaybedersin']], 120),
    ]}},
    {ad: 'balon', gosteri: true, adim: 7, kod: D7, ortam: O7, duzen: 'esit', on: 0.5, art: 1, c: [
      'Demirciyi beş adımda balon gibi şişireceğim. Tıklıyorum.',
      ['Pat! Ağır ağır değil, bir anda şişti. Bekleyen işler çalışınca döngü çoktan bitmişti, hepsi aynı son sayıyı gördü.', null, 0.5],
      ['Bekletmeyi ayrı bir fonksiyona alıyorum. Sayı ona bilgi olarak gidince, her iş kendi sayısını saklar.', null, 0.2],
      ['Şimdi. Bir, iki, üç, dört, beş. İşte balon!', null, 0.2],
    ], i: [['@0:beş', 'fare', AT(D7, 'i <= 5')], BAS('@0:tıklıyorum', 'demirci'), OY_('@1:pat'), ['@1:hepsi', 'fare', AT(D7, '1 + i')], ['@2', 'kod', D7B], ['@2:bekletmeyi', 'isaret', AT(D7B, 'function kat(c, npc, metin, i)'), '@2:sayı'], ['@2:bilgi', 'isaret', AT(D7B, 'kat(c, npc, metin, i);'), '@2!'], BAS('@3', 'demirci'), OY_('@3:iki'), ['@3:balon', 'kutla', 'oyun']]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. Kırmızıyı bir anda giydiren satırı kaldır. Yerine on iş bekletmeye girsin.',
      'İki tickte bir, onda bir daha kızarsın. Renk fonksiyonu hazır. Sıfır verirsen beyaz, bir verirsen kırmızı.',
    ], i: [['@0:kırmızıyı', 'fare', AT(B7, HEMEN7)], ['@0:kırmızıyı', 'isaret', AT(B7, HEMEN7)], GOR('@1'), ['@1:renk', 'fare', AT(B7, 'function renk')]]},
    // ---- Kendi oyununda ----
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi NPC’nle dene. Blockbuster modeli giysin, kurt gibi canlıların boyu ve rengi değişmez.',
      'Menüden boyunu değiştirip künyeyi yeniden yazdır. Hangi satırın eklendiğini kendin görürsün. Yaptıkça işaretle.',
    ], i: [['@0:dene', 'fare', 'madde-0'], ['@1:menüden', 'fare', 'madde-1'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kod: C7, ortam: COBAN, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Künyenin fotoğrafını al, değiştir, yeni kostümü diktir, giydir.',
      'Yazmayan satırı sor, boş dönen kostümü giydirme. Eski hali de aynadan değil, metinden geri ver.',
    ], perde: {gorsel: OZET([['Al, değiştir, diktir, giydir', '@0:künyenin'], ['Satır yoksa önce sor', '@1:yazmayan'], ['Boş kostüm: görünmez köylü', '@1:boş'], ['Eskisini metin olarak sakla', '@1:eski']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Köylünün boyu da rengi de artık senin elinde. Eline sağlık! Kolları ve başı ise hâlâ kendi bildiğini yapıyor. Sıradaki derste onları tek tek döndüreceksin.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos'},
      durum: [
        {hata: null, kod: 'has\\( *Scale', ad: 's1-tirnak', yer: '~has(', yazi: 'Alanın adı bir yazıdır: veri.has("Scale")'}, {hata: null, neden: '"has" is not defined', ad: 's1-kim', yer: '~has(', yazi: 'Fotoğrafa sorulur: veri.has("Scale")'}, {kod: 'getInt\\( *"Scale|parseInt|Math\\.(?:round|floor)', ad: 's1-tam', yer: '~"Scale"'}, {neden: 'yazdı[\\s\\S]*için 1 döndü', kod: '\\.has\\(', ad: 's1-ters', yer: '~has('},
        {neden: 'için undefined döndü', kod: 'return 1', ad: 's1-yarim', yer: '~has(', iyi: true}, {neden: 'undefined', ad: 's1-donus', yer: '~"Scale"'}, {neden: '"Boy: (?:false|true)"', ad: 's1-evet', yer: '~has('}, {neden: '"Boy: 0"', kod: 'null|undefined|isNaN|typeof', ad: 's1-null', yer: '~getFloat'}, {neden: '"Boy: 0"', ad: 's1-bos', yer: '~getFloat("Scale")'},
        {neden: 'boyu 0 döndürdü|Scale alanı olmayan', ad: 's1-kisayol', yer: '~getFloat("Scale")', iyi: true}, {neden: 'için 1 döndü', yok: '\\.has\\(', ad: 's1-hepbir', yer: '~return', iyi: true}, {neden: 'için 1 döndü', ad: 's1-harf', yer: '~has('},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-bos'},
      durum: [
        {hata: null, neden: 'ScriptNBTCompound cannot', ad: 's2-veri', yer: '~setMorph', yazi: 'Araya terzi girer: npc.setMorph(mappet.createMorph(veri));'}, {hata: null, neden: '"createMorph" is not defined', ad: 's2-mappet', yer: '~createMorph', yazi: 'Emrin tamamı: mappet.createMorph(veri)'}, {hata: null, neden: 'method setMorph with', ad: 's2-metin', yer: '~setMorph', yazi: 'Metin de önce morph olur: mappet.createMorph(...)'}, {hata: null, neden: 'setFloat', kod: 'Scale" *, *\\d+ *, *\\d', ad: 's2-virgul', yer: '~setFloat', yazi: 'Ondalık sayı noktayla: 1.4'}, {hata: null, neden: '^Köylü görünmez', ad: 's2-terzi', yer: '~createMorph'},
        {neden: '^Skin değişti', ad: 's2-bastan', yer: '~createMorph'}, {neden: 'boyu 1 kat', kod: 'getFloat\\([^)]*\\) *\\*', ad: 's2-carp', yer: '~getFloat'}, {neden: 'boyu 1 kat', kod: '(?:getObject\\(\\)|\\bp)\\.setMorph', ad: 's2-kime', yer: '~.setMorph'}, {neden: 'boyu 1 kat', kod: 'setMorph\\( *npc\\.getMorph', ad: 's2-eski', yer: '~setMorph'}, {neden: 'boyu 1 kat', kod: 'setMorph\\([\\s\\S]*setFloat', ad: 's2-sira', yer: '~setMorph'},
        {neden: 'boyu 1 kat', kod: 'createMorph\\(', yok: 'setMorph', ad: 's2-giymedi', yer: '~createMorph', iyi: true}, {neden: 'boyu 1 kat', ad: 's2-bos', yer: '~setFloat'}, {neden: 'boyu [\\d.]+ kat|ikinci tıklamada', ad: 's2-olcu', yer: '~setFloat'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-bos'},
      durum: [
        {hata: null, kod: 'addCompound\\( *(?:veri|liste) *\\)', ad: 's3-kendisi', yer: '~addCompound'}, {hata: null, kod: 'liste\\.(?!addCompound)\\w+\\(', ad: 's3-add', yer: '~liste.', yazi: 'Listeye veri ekleyen emir: liste.addCompound(parca);'}, {hata: null, kod: 'setList\\( *"Skin" *, *"', ad: 's3-tirnak', yer: '~setList', yazi: 'Kutunun adı tırnaksız: veri.setList("Skin", liste);'}, {hata: null, kod: 'veri\\.(?:set|add|put|addList|setTag)\\( *"', ad: 's3-set', yer: '~"Skin", liste', yazi: 'Liste koyan emir: veri.setList("Skin", liste);'}, {hata: null, kod: 'setCompound\\( *"Skin" *, *liste', ad: 's3-kutu', yer: '~setCompound', yazi: 'Liste koyan emir: veri.setList("Skin", liste);'},
        {kod: 'parca\\.setList', ad: 's3-parcaya', yer: '~parca.setList'}, {neden: 'rengi değişmedi', kod: 'veri\\.setInt\\( *"Color"', ad: 's3-cam', yer: '~veri.setInt'}, {neden: 'Skin:\\[\\]', ad: 's3-bosliste', yer: '~setList', iyi: true}, {neden: 'Skin:"[^"]*",\\w+:\\[', ad: 's3-ad', yer: '~setList'}, {neden: 'rengi değişmedi', kod: 'addCompound', yok: 'setList', ad: 's3-takmadi', yer: '~addCompound', iyi: true}, {neden: 'rengi değişmedi', ad: 's3-bos', yer: '~parca.setInt'},
        {neden: 'parçanın kendisi kondu', ad: 's3-parcakendi', yer: '~setCompound', yazi: 'Önce listeye: liste.addCompound(parca); sonra listeyi koy', iyi: true}, {neden: 'kırmızı değil', ad: 's3-renk', yer: '~boya(veri, 0'},
      ],
    },
    4: {soru: ['s4-yok', 's4-dogru', 's4-zaten'], ipucu: ['s4-ipucu']},
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos'},
      durum: [
        {hata: null, kod: '[^.\\w]getLogger', ad: 's5-logger', yer: '~getLogger', yazi: 'Günlük Mappet’indir: mappet.getLogger().warning(...)'}, {hata: null, kod: 'giydir\\(npc, metin\\)\\s*\\{(?:(?!function main)[\\s\\S])*\\b(?:c|p)\\.(?:send|getObject)', ad: 's5-sohbet', yer: '~.send'}, {kod: '\\btry\\b', ad: 's5-try', yer: '~try'}, {kod: 'if *\\( *!? *metin', ad: 's5-metin', yer: '~metin)'}, {neden: 'görünmez oldu[\\s\\S]*\\nSağlam metin köylüye', kod: 'if *\\( *m *\\)', ad: 's5-ters', yer: '~if (m)'},
        {neden: 'görünmez oldu', kod: 'setMorph\\( *m *\\)[\\s\\S]*if *\\( *!', ad: 's5-sonra', yer: '~setMorph'}, {neden: 'görünmez oldu', kod: 'fred", *Skin', yok: 'if *\\( *!', ad: 's5-virgul', yer: '~BAYRAMLIK ='}, {neden: 'görünmez oldu', kod: 'if *\\( *!', ad: 's5-donus', yer: '~if (!', iyi: true}, {neden: 'görünmez oldu', ad: 's5-bos', yer: '~createMorph'},
        {neden: 'yazısını döndürdü', ad: 's5-yazi', yer: '~return "'}, {neden: 'false beklenirdi', kod: 'return *"false"', ad: 's5-yazi', yer: '~"false"'}, {neden: 'false beklenirdi', ad: 's5-atlar', yer: '~return', iyi: true}, {neden: 'uyarı yazılmadı', kod: 'getLogger', ad: 's5-seviye', yer: '~getLogger', yazi: 'Uyarı yazan: mappet.getLogger().warning(...)'}, {neden: 'uyarı yazılmadı', ad: 's5-gunluk', yer: '~return false', iyi: true}, {neden: 'giydirilmedi', ad: 's5-giymez', yer: '~return true'}, {neden: 'true beklenirdi', ad: 's5-truesiz', yer: '~setMorph', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos'},
      durum: [
        {hata: null, neden: 'Zamanlanmış işte', kod: 'setMorph\\( *metin *\\)', ad: 's6-metinver', yer: '~setMorph(metin)', yazi: 'Metin önce morph olur: mappet.createMorph(metin)'}, {hata: null, neden: 'Zamanlanmış işte', ad: 's6-icerde', yer: '~scheduleScript'}, {hata: null, kod: 'setString\\( *"eski" *, *(?:eski|npc\\.getMorph\\(\\)) *\\)', ad: 's6-aynayaz', yer: '~setString("eski"'}, {neden: 'boyu 1 kat', kod: 'if *\\( *![^\\n]*has\\([^\\n]*\\) *\\{?\\s*return', ad: 's6-kilitters', yer: '~has('}, {neden: 'boyu 1 kat', kod: 'set(?:String|Number)\\( *["\'](?!Path|Skin)[\\s\\S]*\\.has\\(', ad: 's6-kilitsonra', yer: '~has('},
        {neden: 'dolmadan|boyu 1 kat', kod: 'scheduleScript\\( *\\d{1,2} *,', ad: 's6-erken', yer: '~scheduleScript'}, {neden: 'boyu 1 kat', kod: '\\n *ofkeliHal\\(', ad: 's6-ofkeliver', yer: '~    ofkeliHal('}, {neden: 'boyu 1 kat', ad: 's6-kizmadi', yer: '~function main'}, {neden: 'görünmez oldu', kod: 'setMorph\\( *null', ad: 's6-null', yer: '~setMorph(null'}, {hata: null, neden: 'görünmez oldu', ad: 's6-terzi', yer: '~createMorph(eski'},
        {neden: 'aynı değil', yok: 'scheduleScript', ad: 's6-donmuyor', yer: '~setMorph(ofkeliHal', iyi: true}, {neden: 'aynı değil', kod: 'scheduleScript\\( *(?!100\\b)\\d{3,}', ad: 's6-gec', yer: '~scheduleScript'}, {neden: 'aynı değil', kod: 'setMorph\\( *eski *\\)', yok: '"eski"', ad: 's6-bos', yer: '~npc.getMorph()'}, {neden: 'aynı değil', kod: 'setMorph\\( *eski *\\)', ad: 's6-ayna', yer: '~setMorph(eski)'}, {neden: 'aynı değil', kod: 'setMorph\\( *ofkeliHal[\\s\\S]*stringify\\(\\) *;', ad: 's6-sonra', yer: '~setMorph(ofkeliHal'}, {neden: 'aynı değil', ad: 's6-donmedi', yer: '~scheduleScript', iyi: true},
        {neden: 'sakinleşemedi', yok: 'set(?:String|Number)\\( *["\'](?!Path|Skin)', ad: 's6-kayitsiz', yer: '~has(', iyi: true}, {neden: 'sakinleşemedi', ad: 's6-kilitsiz', yer: '~function main', iyi: true}, {neden: 'ikinci kez', ad: 's6-silinmedi', yer: '~createMorph(metin)', iyi: true},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-bos'},
      durum: [
        {hata: null, neden: 'Zamanlanmış işte[\\s\\S]*(?:metin|npc|i) is not defined', ad: 's7-metinsiz', yer: '~adim('}, {neden: 'skin kayboldu', ad: 's7-ustune', yer: '~boyali(mappet'}, {neden: 'zıpladı', kod: 'renk\\(1\\)', ad: 's7-hemenkaldi', yer: '~renk(1)', iyi: true}, {neden: 'zıpladı', ad: 's7-ters', yer: '~renk(1 -'}, {neden: 'kez değişti', kod: 'for *\\([^\\n]*\\)\\s*\\{?\\s*c\\.scheduleScript', ad: 's7-dongu', yer: '~scheduleScript(i'},
        {neden: 'kez değişti', kod: 'for *\\([^\\n]*\\)\\s*\\{?\\s*npc\\.setMorph', ad: 's7-beklemez', yer: '~renk(i'}, {neden: 'kez değişti', kod: 'renk\\( *i *\\)', ad: 's7-onsuz', yer: '~renk(i)'}, {neden: 'yalnız 0 kez', kod: 'function adim', ad: 's7-cagirmadi', yer: '~function adim', iyi: true}, {neden: 'yalnız 0 kez', ad: 's7-bos', yer: '~renk(1)'}, {neden: 'kez değişti', kod: 'scheduleScript\\( *\\d+ *, *function \\(c2\\)\\s*\\{\\s*npc\\.setMorph\\(boyali', ad: 's7-aynian', yer: '~scheduleScript('},
        {neden: 'kez değişti|^Bir saniye', kod: 'i *\\* *(?!2\\b)\\d', ad: 's7-agir', yer: '~scheduleScript(i'}, {neden: '^Bir saniye', ad: 's7-dokuz', yer: '~for (', iyi: true}, {neden: '^Yarım saniye', ad: 's7-hizli', yer: '~scheduleScript(i'},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Adı eski, ama hep şimdiki hali gösteriyor. Çoban öfkelenince o da öfkeleniyor.'], i: [['@0:adı', 'isaret', AT(B6, AYNA)]]},
    'dokun-yakin': {c: ['Yaklaştın, bu satır kutuyu yalnız kullanıyor. Kutu nerede doldu?'], i: [['@0:kutu', 'odak', [NO(B6, 'var yer'), NO(B6, 'var eski'), NO(B6, 'var eski') + 1]]]},
    'dokun-uzak': {c: ['Orası değil. Üstündeki morph’u alan emir hangi satırdaydı?'], i: [['@0:üstündeki', 'odak', [NO(B6, 'var yer'), NO(B6, 'var eski'), NO(B6, 'var eski') + 1]]]},
    // ---- 1. Künye ----
    's1-dogru': {c: ['Sohbette bir yazıyor. Yazmayan alanı sıfır sanmadın, önce sordun!'], i: [['@0', 'kutla', 'sohbet']]},
    's1-bos': {c: ['Boy hâlâ sıfır çıkıyor. Künyede boy satırı var mı, önce onu sor.'], i: [...YER(), SOH('@0:sıfır')]},
    's1-tirnak': {c: ['Scale burada bir kutu değil, alanın adı. Tırnak içine al.'], i: YER()},
    's1-kim': {c: ['Soruyu kime sorduğun belli değil. Başına veri yaz, sonra nokta koy.'], i: YER()},
    's1-ters': {c: ['Cevapların yeri karışmış. Satır varsa boyu oku, yoksa bir döndür.'], i: YER()},
    's1-harf': {c: ['Bir buçuk kat boyundaki de bir çıktı. Sorduğun ad, künyedekiyle harfi harfine aynı mı? Büyük harfle başlar.'], i: YER()},
    's1-null': {c: ['Olmayan sayı alanı boş değil, sıfır okunur. O yüzden boş mu diye değil, satır var mı diye sor.'], i: YER()},
    's1-kisayol': {c: ['Sohbete bir yazmışsın, ama boyu fonksiyonu hâlâ sıfır diyor. Cevabı orada düzelt. Satır var mı diye sor, yoksa bir döndür.'], i: YER()},
    's1-hepbir': {c: ['Çoban tamam. Ama dev gibi biri gelse, ona da bir der. Boyu yazıyorsa, yazanı döndür.'], i: YER()},
    's1-tam': {c: ['Boy bir buçuk olabilir. Tam sayı olarak okursan yarımı düşer, ondalıklı oku.'], i: YER()},
    's1-donus': {c: ['Boyu hesapladın, ama geri vermedin. O satırın başına return koy.'], i: YER()},
    's1-yarim': {c: ['Boy yazmayanda tamam. Şimdi yazıyorsa okuyup döndüren satırı da ekle.'], i: YER()},
    's1-evet': {c: ['Bu soru yalnız var ya da yok der. Varsa boyu, yoksa biri döndür.'], i: YER()},
    's1-ipucu': {c: ['Muhafızın duruşunu hatırla. Satır var mı? Varsa oku, yoksa olağanı söyle. Boyun olağanı birdir.'], i: [['@0:satır', 'fare', AT(B1, 'veri.getFloat')]]},
    's1-ipucu2': {c: ['Tek satır yeter. Soru işaretinden sonra yazan boy, iki noktadan sonra bir.'], i: [['@0:tek', 'etiket', 'gorev', 'veri.has("Scale") ? ... : 1', 'sari', '@0+900']]},
    's1-goster': {gosteri: true, kod: B1, ortam: COBAN, duzen: 'esit', c: [['Boy satırı varsa oku, yoksa bir de.', null, 0.2], ['Çobana tıklıyorum. Boyu bir!', null, 0.3]], i: [['@0:varsa', 'degistir', 3, 'veri.getFloat("Scale")', 'veri.has("Scale") ? veri.getFloat("Scale") : 1'], BAS('@1'), SOH('@1:boyu')]},
    // ---- 2. Terzi ----
    's2-dogru': {c: ['Çoban uzadı, kıyafeti aynı kaldı! Künyede tek bir satır değişti.'], i: [KUT]},
    's2-bos': {c: ['Çobanın boyu değişmedi, çünkü yalnız fotoğrafı değiştirdin. Yeni kostümü diktir, çobana giydir.'], i: [...YER(), OY_('@0:çobanın')]},
    's2-veri': {c: ['Çobana kostüm yerine fotoğrafı giydirdin. Araya terziyi koy, fotoğraftan morph yapsın.'], i: YER()},
    's2-metin': {c: ['Metin de kostüm değildir. Onu önce terziye ver, dönen morph’u giydir.'], i: YER()},
    's2-mappet': {c: ['Terzi Mappet’in yanında çalışır. Başına mappet yaz, sonra nokta koy.'], i: YER()},
    's2-giymedi': {c: ['Kostüm dikildi, ama askıda kaldı. Onu çobana giydiren emri de yaz.'], i: YER()},
    's2-eski': {c: ['Çobana üstündeki eski kostümü yeniden giydirdin. Değiştirdiğin fotoğraftan yenisini diktir.'], i: YER()},
    's2-terzi': {c: ['Çoban görünmez oldu, terzi boş döndü. Ona kostümü değil, değiştirdiğin veri kutusunu ver.'], i: YER()},
    's2-bastan': {c: ['Boyu tamam, ama kıyafeti gitti. Künyeyi baştan yazma, var olanı değiştir.'], i: YER()},
    's2-virgul': {c: ['Kodda ondalık sayı noktayla yazılır. Virgül koyunca iki ayrı sayı oldu.'], i: YER()},
    's2-olcu': {c: ['Boyu değişti, ama ölçü başka. Bir nokta dört olsun.'], i: YER()},
    's2-carp': {c: ['Boyu künyede yazmıyor, sıfır okundu. Neyle çarparsan çarp sıfır kalır. Sayıyı doğrudan yaz.'], i: YER()},
    's2-kime': {c: ['Bak, bu kez sen değiştin! Kostümü çobana, yani npc kutusundakine giydir.', ].map((x) => [x, x.replace('npc', 'en pi si')]), i: [...YER(), OY_('@0:sen')]},
    's2-sira': {c: ['Kostüm dikildikten sonra boyu değiştirdin. Boy satırı üstte, giydirme altta olsun.'], i: YER()},
    's2-ipucu': {c: ['Fotoğraf değişti bile. Geriye iki iş kaldı, terziye ver ve dönen kostümü giydir.'], i: [['@0:fotoğraf', 'isaret', AT(B2, BUYU)]]},
    's2-ipucu2': {c: ['Muhafızda iki satıra yazmıştım. İkisini iç içe tek satırda da yazabilirsin.'], i: [['@0:iki', 'etiket', 'gorev', 'npc.setMorph(mappet.createMorph(veri))', 'sari', '@0+900']]},
    's2-goster': {gosteri: true, kod: B2, ortam: COBANT, duzen: 'esit', c: [['Fotoğrafı terziye verip dönen kostümü giydiriyorum.', null, 0.2], ['Tıkladım. Çoban uzadı!', null, 0.3]], i: [['@0:terziye', 'ekle', NO(B2, BUYU), IK + GIY], BAS('@1'), OY_('@1:çoban')]},
    // ---- 3. Cam ----
    's3-dogru': {c: ['Kıpkırmızı bir çoban! Kıyafetinin çizgileri de duruyor, yalnız önünde cam var.'], i: [KUT]},
    's3-bos': {c: ['Çobanın rengi değişmedi. Kırmızı parça hazır, ama kimse onu listeye koymadı.'], i: YER()},
    's3-add': {c: ['Listenin böyle bir emri yok. Veri ekleyen emrin adında Compound geçer.', ].map((x) => [x, x.replace('Compound', 'kompaund')]), i: YER()},
    's3-set': {c: ['Alana liste koyan emrin adı başka. Sonunda List yazar.'], i: YER()},
    's3-kutu': {c: ['Elindeki bir liste, sen onu tek parça diye koydun. Liste koyan emri kullan.'], i: YER()},
    's3-parcakendi': {c: ['Parçayı tek başına koydun. Oyun orada bir liste bekler, tek parçayı okumaz. Önce parçayı listeye ekle, sonra listeyi koy.'], i: YER()},
    's3-tirnak': {c: ['Tırnak içinde yalnız bir yazı var. Listenin kendisini ver, tırnaksız.'], i: YER()},
    's3-kendisi': {c: ['Listeye künyenin kendisini koydun, iç içe dönüp durdu. Yalnız kırmızı parçayı ekle.'], i: YER()},
    's3-parcaya': {c: ['Listeyi parçanın içine koydun. O, künyenin Skin alanına girecek.'], i: YER()},
    's3-takmadi': {c: ['Parça listeye girdi. Şimdi o listeyi künyenin Skin alanına koy.'], i: YER()},
    's3-bosliste': {c: ['Skin alanına boş bir liste kondu, yolu da gitti. Parçayı listeye eklemeyi unutma.'], i: YER()},
    's3-cam': {c: ['Rengi künyenin üstüne yazdın, orada kimse okumaz. Renk, resmin yoluyla birlikte parçanın içinde durur.'], i: YER()},
    's3-ad': {c: ['Liste künyeye girdi, ama başka bir adla. Alanın adı büyük harfle başlar, Skin.'], i: YER()},
    's3-renk': {c: ['Boya tuttu, ama kırmızı değil. Alttaki renk sayısını ilk haline getir.'], i: YER()},
    's3-ipucu': {c: ['Üşüyen demircide iki satır yazmıştım. Parça listeye, liste de Skin alanına.'], i: [['@0:parça', 'fare', AT(B3, 'var parca')], ['@0:liste', 'fare', AT(B3, 'var liste')]]},
    's3-ipucu2': {c: ['Listeye ekleyen emir addCompound. Alana liste koyan emir setList.'].map((x) => [x, x.replace('addCompound', 'ed kompaund').replace('setList', 'set list')]), i: [['@0:listeye', 'etiket', 'gorev', 'addCompound(parca)  ve  setList("Skin", liste)', 'sari', '@0+900']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O([KISI('koylu', '§aÇoban')], {taze: 'kod'}), duzen: 'esit', c: [['Parça listeye, liste de Skin alanına.', null, 0.2], ['Tıkladım. Kıpkırmızı oldu!', null, 0.3]], i: [['@0:listeye', 'degistir', NO(B3, NOT3), NOT3, `${EKLE3}\n${IK}${TAK3}`], BAS('@1'), OY_('@1:kıpkırmızı')]},
    // ---- 4. Neden önce ----
    's4-dogru': {c: ['Evet. NPC tek bir kostüm taşır, eskisini kimse hatırlamaz. Hatırlamak sana düşer.']},
    's4-yok': {c: ['Az önce boyadın, çoban hiç yerinden kayboldu mu? Kostüm değişince eskisine ne oluyor, onu düşün.']},
    's4-zaten': {c: ['Keşke saklasaydı. Paneldeki geri alma düğmesi, scriptlerin yaptığını bilmez.']},
    's4-ipucu': {c: ['Çobanı boyadıktan sonra ona, eskiden nasıldın diye sorsan, ne cevap verir?']},
    // ---- 5. Bozuk metin ----
    's5-dogru': {c: ['Bozuk metin köylüye hiç ulaşmadı. Çoban yerinde, kusur da günlükte yazıyor!'], i: [KUT]},
    's5-bos': {c: ['Çoban görünmez oldu, adı havada kaldı. Kostümü giydirmeden bir kutuya al, boş mu diye bak.'], i: [...YER(), OY_('@0:çoban')]},
    's5-virgul': {c: ['Bu metni düzelttin, çoban da giyindi. Ama yarın başka bir metin bozulur. Boş dönen kostümü giydir fonksiyonu yakalasın.'], i: YER()},
    's5-try': {c: ['Yakalayacak hata yok. Bozuk metin hata vermez, sessizce boş döner. Dönen kutuya bak.'], i: YER()},
    's5-sonra': {c: ['Boş mu diye baktın, ama giydirdikten sonra. Kontrolü giydirme satırının üstüne al.'], i: YER()},
    's5-ters': {c: ['Soru ters olmuş. Kutu doluysa duruyor, boşsa giydiriyor. Başına bir ünlem koy.'], i: YER()},
    's5-metin': {c: ['Metin dolu, yalnız bozuk. Metne değil, terziden dönen kutuya bak.'], i: YER()},
    's5-donus': {c: ['Uyarı yazıldı, ama fonksiyon durmadı, boşu yine giydirdi. Uyarının altında false döndürüp çık.'], i: YER()},
    's5-atlar': {c: ['Çoban yerinde kaldı. Ama bozuk metinde de oldu dedin. O durumda false döndür.'], i: YER()},
    's5-gunluk': {c: ['Çoban güvende. Yalnız kimse nedenini bilmiyor, false döndürmeden günlüğe bir uyarı yaz.'], i: YER()},
    's5-seviye': {c: ['Günlüğe yazdın, ama uyarı olarak değil. Emrin adı warning olsun.'], i: YER()},
    's5-sohbet': {c: ['Bu fonksiyonun elinde oyuncu yok, sohbete yazamaz. Kusuru Mappet’in günlüğüne yaz.'], i: YER()},
    's5-logger': {c: ['Günlük Mappet’indir. Başına mappet yaz, sonra nokta koy.'], i: YER()},
    's5-giymez': {c: ['Bozuk metni yakaladın. Ama sağlam olanı da giydirmiyor, sona giydiren satırı koy.'], i: YER()},
    's5-truesiz': {c: ['Her şey tamam, bir cevap eksik. Giydirdikten sonra true döndür.'], i: YER()},
    's5-yazi': {c: ['Tırnak içinde o bir yazı, yazılar da hep doğru sayılır. false kelimesini tırnaksız yaz.'], i: YER()},
    's5-ipucu': {c: ['Terziden döneni önce bir kutuya al. Kutu boşsa uyar ve çık. Giydirme en sona kalsın.'], i: [['@0:terziden', 'fare', AT(B5, 'npc.setMorph')]]},
    's5-ipucu2': {c: ['Kutu boşsa iki satır var. Biri günlüğe uyarı, öteki false döndürmek.'], i: [['@0:kutu', 'etiket', 'gorev', 'if (!m) { ...warning(...); return false; }', 'sari', '@0+900']]},
    's5-goster': {gosteri: true, kod: B5, ortam: O([KISI('koylu', '§aÇoban')], {taze: 'kod'}), duzen: 'esit', c: [['Terziden döneni kutuya alıyorum.', null, 0.2], ['Boşsa günlüğe yaz, false döndür. Doluysa giydir.', null, 0.2], ['Tıkladım. Çoban yerinde, bayramlık yok.', null, 0.3]], i: [['@0:kutuya', 'degistir', NO(B5, 'npc.setMorph'), 'npc.setMorph(mappet.createMorph(metin));', AL5], ['@1:boşsa', 'ekle', NO(B5, 'npc.setMorph'), IC(['', ...KONTROL5, '', 'npc.setMorph(m);']).join('\n')], BAS('@2'), OY_('@2:çoban'), SOH('@2:bayramlık')]},
    // ---- 6. Öfke ----
    's6-dogru': {c: ['Öfkelendi, sayıldı, sakinleşti! Kaç kez dokunurlarsa dokunsunlar, eski hali güvende.'], i: [KUT]},
    's6-bos': {c: ['Çoban öfkeli kaldı. Eski kutusunda hâlâ ayna var, fotoğraf yok. Künyenin metnini sakla.'], i: [...YER(), OY_('@0:çoban')]},
    's6-ayna': {c: ['Metni sakladın, ama dönüşte yine aynayı giydirdin. Metinden yeni bir kostüm diktir.'], i: YER()},
    's6-aynayaz': {c: ['Deftere kostümün kendisi yazılmaz, metni yazılır. Oraya metin kutusunu koy.'], i: YER()},
    's6-metinver': {c: ['Süre doldu, çobana metni giydirmeye çalıştın. Araya terziyi koy.'], i: YER()},
    's6-terzi': {c: ['Çoban görünmez oldu, terzi boş döndü. Ona aynayı değil, sakladığın metni ver.'], i: YER()},
    's6-icerde': {c: ['Süre doldu, bekleyen iş hata verdi. İçindeki kutu adlarını yukarıdakilerle karşılaştır.'], i: YER()},
    's6-kilitsiz': {c: ['Tek dokunuşta tamam! Öfkeliyken bir daha dokununca hep öfkeli kaldı. En başa bekçi koy, kayıt varsa çıksın.'], i: YER()},
    's6-kilitters': {c: ['Ünlem işi ters çevirdi, bekçi kayıt yokken de kapatıyor. Ünlemi kaldır.'], i: YER()},
    's6-kilitsonra': {c: ['Bekçi az önce yazdığın kaydı görüp durdu. Onu, kaydeden satırın üstüne taşı.'], i: YER()},
    's6-kayitsiz': {c: ['Bekçi var, ama defterde bakacağı kayıt yok. Öfkelendirmeden eski satırına metni yaz.'], i: YER()},
    's6-silinmedi': {c: ['Bir kez öfkelendi, sonra bir daha hiç. Kayıt defterde kalmış, sakinleşince sil.'], i: YER()},
    's6-null': {c: ['Süre dolunca çoban yok oldu. Onun altında insan yok, metinden eski kostümünü geri ver.'], i: YER()},
    's6-erken': {c: ['Çok çabuk sakinleşti. Beş saniye, yüz tick eder.'], i: YER()},
    's6-gec': {c: ['Sakinleşmesi çok uzun sürüyor. Beş saniye, yüz tick eder.'], i: YER()},
    's6-donmuyor': {c: ['Öfke tamam. Şimdi yüz tick sonra sakinleştiren işi de kur.'], i: YER()},
    's6-donmedi': {c: ['Süre kuruldu, ama dolunca kostüm geri gelmiyor. İçinde metinden diktirip giydir.'], i: YER()},
    's6-kizmadi': {c: ['Çoban hiç öfkelenmedi. Öfkeli hali hazırlayan fonksiyonun verdiğini ona giydir.'], i: YER()},
    's6-ofkeliver': {c: ['Öfkeli kostüm dikildi, ama kimse giymedi. O satırı giydiren emrin içine al.'], i: YER()},
    's6-sonra': {c: ['Fotoğrafı öfkelendikten sonra çektin, eski diye öfkeli hali saklandı. Onu giydirmeden önceye al.'], i: YER()},
    's6-ipucu': {c: ['Sırayla beş iş var. Kayıt varsa çık, metni al, deftere yaz, öfkelendir, yüz tick sonra geri ver.'], i: [['@0:kayıt', 'fare', AT(B6, 'var eski')], ['@0:yüz', 'fare', AT(B6, 'c.scheduleScript')]]},
    's6-ipucu2': {c: ['Aynanın yerine şu metni koy. Dönüşte de ondan yeni kostüm diktir, sonra kaydı sil.'], i: [['@0:metni', 'etiket', 'gorev', 'mappet.toNBT(npc.getMorph()).stringify()', 'sari', '@0+900'], ['@0:aynanın', 'isaret', AT(B6, AYNA)], ['@0:dönüşte', 'fare', AT(B6, 'npc.setMorph(eski)')]]},
    's6-goster': {gosteri: true, kod: B6, ortam: COBANT, duzen: 'esit', c: [['Aynayı kaldırıyorum, defteri açıyorum. Kayıt varsa çık, yoksa fotoğraf çek.', null, 0.2], ['Metni deftere yaz, sonra öfkelendir.', null, 0.2], ['Süre dolunca metinden diktir, kaydı sil.', null, 0.2], ['Tıkladım. Öfkelendi, birazdan da sakinleşecek.', null, 0.3]], i: [
      ['@0:defteri', 'degistir', NO(B6, AYNA), AYNA, DEFTER], ['@0:kayıt', 'ekle', NO(B6, AYNA), IC(['', VARSA, '', FOTO]).join('\n')], ['@1', 'degistir', NO(B6, AYNA) + 6, 'npc.setMorph(ofkeliHal(mappet.toNBT(eski).stringify()));', `${YAZ6}\n${IK}${KIZ}`], ['@2:metinden', 'degistir', NO(C6, GERI), 'npc.setMorph(eski);', `${GERI}\n${IK2}${SIL6}`], BAS('@3'), OY_('@3:öfkelendi'),
    ]},
    // ---- 7. Kat kat ----
    's7-dogru': {c: ['Pembe, kırmızı, kıpkırmızı! On küçük değişiklik, göze tek bir akış gibi geldi.'], i: [KUT]},
    's7-bos': {c: ['Kırmızı yine bir anda geldi. O satırın yerine on iş bekletmeye girsin.'], i: YER()},
    's7-dongu': {c: ['Balondaki tuzak. On iş de döngünün son sayısını gördü. Bekletmeyi ayrı bir fonksiyona al, sayıyı ona ver.'], i: YER()},
    's7-hemenkaldi': {c: ['Ağır ağır kızarıyor, ama başta bir an kıpkırmızı oluyor. Hemen giydiren eski satırı sil.'], i: YER()},
    's7-beklemez': {c: ['On renk de aynı anda giydirildi, yalnız sonuncusu göründü. Her biri kendi tickini beklesin.'], i: YER()},
    's7-hizli': {c: ['Geçiş iki kat hızlı bitti. İşlerin arası iki tick olsun, sayıyı ikiyle çarp.'], i: YER()},
    's7-agir': {c: ['Geçiş çok ağır, köylü kızaramadan sakinleşiyor. Sayıyı yalnız ikiyle çarp.'], i: YER()},
    's7-aynian': {c: ['On iş de aynı tickte çalışıyor. Bekleme süresi, işin sırasına göre artsın.'], i: YER()},
    's7-onsuz': {c: ['Renk fonksiyonu sıfır ile bir arasını bilir, sen ona on verdin. Sayıyı ona böl.'], i: YER()},
    's7-dokuz': {c: ['Son renk eksik, tam kırmızı gelmedi. Döngü onu da saysın.'], i: YER()},
    's7-ters': {c: ['Çoban kırmızıdan beyaza gidiyor. İlk iş en açık, son iş en kırmızı olsun.'], i: YER()},
    's7-ustune': {c: ['Boyalı resmin üstüne boyadın, yolu bulunamadı, skin gitti. Her işte baştaki temiz metni kullan.'], i: YER()},
    's7-cagirmadi': {c: ['Fonksiyon hazır, ama onu çağıran yok. Aşağıda birden ona kadar sayıp çağır.'], i: YER()},
    's7-metinsiz': {c: ['Yeni fonksiyon, öteki fonksiyonun kutularını görmez. Eksik olanı ona bilgi olarak ver.'], i: YER()},
    's7-ipucu': {c: ['Birden ona kadar say. Her sayı için bekle, sonra o sayının rengini giydir. Bekletme ayrı bir fonksiyonda olsun.'], i: [['@0:birden', 'fare', AT(B7, HEMEN7)]]},
    's7-ipucu2': {c: ['Bekleme, sayının iki katı. Renk, sayının onda biri. Fonksiyona dört bilgi gider.'], i: [['@0:bekleme', 'etiket', 'gorev', 'adim(c, npc, metin, i):  i * 2,  renk(i / 10)', 'sari', '@0+900']]},
    's7-goster': {gosteri: true, kod: B7, ortam: O([KISI('koylu', '§aÇoban')], {taze: 'kod'}), duzen: 'esit', c: [['Bekletmeyi yapan fonksiyonu yazıyorum. Kendi sayısını saklayacak.', null, 0.2], ['Bir anda kızartan satırın yerine de döngü.', null, 0.2], ['Tıkladım. Pembe, kırmızı, kıpkırmızı!', null, 0.3]], i: [['@0:fonksiyonu', 'ekle', NO(B7, 'function main') - 2, ['', ...ADIM7()].join('\n')], ['@1:döngü', 'degistir', NO(C7, DON7), HEMEN7, `${DON7} ${CAG7}`], BAS('@2'), OY_('@2:pembe')]},
    's8-dogru': {c: ['Artık kendi dünyandaki köylüler de öfkelenip sakinleşiyor. Eline sağlık!'], i: [['@0', 'kutla', 'gorev']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: DENE,
}));
