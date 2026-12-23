// 112. ders: havada görüntü (displayMorph) ve kamera sahnesi (Aperture). Yazı as, yalnız sahibine göster, tek çağrıyla uzun tut, girene ad göster, kamerayı uçurup oyuncuyu koltuğuna geri oturt, her çıkışı tek kapanıştan geçir, bakan figür. Benzetme: sinema ve koltuk, fısıltı, postacı, vestiyer, nöbet değişimi. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\bNPC['’]?/g, 'en pi si'], [/\bmorph['’]?/g, 'morf'], [/\bMorph['’]?/g, 'Morf'], [/\bBillboard\b/g, 'bilbord'], [/\breturn\b/g, 'ritörn'], [/\bnull\b/g, 'nal'], [/\btick/g, 'tik'], [/\bstate/g, 'steyt'], [/\breset\b/g, 'riset'], [/\bmain\b/g, 'meyn'], [/\bAperture\b/g, 'Aperçur'], [/\byaw\b/g, 'yov'], [/\bCamera Editor\b/g, 'kemıra editör']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], KAP = (bas, ...ic) => [bas, '{', ...IC(ic), '});'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f));
const YAZI = (yazi, ek = '') => `var yazi = mappet.createMorph('{Name:"label",Label:"${yazi}"${ek}}');`, KART_ = (yazi, renk = '') => `var yazi = mappet.createMorph('{Name:"label",Billboard:1b,${renk}Label:"${yazi}"}');`, AS = (sure, son = '', d = 'c.getWorld()', yer = '0.5, 66, 3.5') => `${d}.displayMorph(yazi, ${sure}, ${yer}${son});`, KIM = 'var p = c.getSubject();', BEKLE = (n, c2 = 'c2') => `c.scheduleScript(${n}, function (${c2})`;
// 1: üç saniyelik yazı
const K1 = (y, s, ...son) => F('main(c)', y, '', s, ...son), KK = 'KARANLIK KALE', DON = ',Billboard:1b', B1 = K1(YAZI(KK), AS(3)), C1 = K1(YAZI(KK, DON), AS(60));
// 2: yalnız ona
const AD2 = KART_(`Hoş geldin ' + p.getName() + '`), HEP = 'Java.from(c.getServer().getAllPlayers()).forEach(function (p)', OZ = ', 0, 0, 64, p';
const K2 = (son, ...once) => F('main(c)', 'var dunya = c.getWorld();', '', ...KAP(HEP, AD2, '', ...once, AS(100, son, 'dunya'))), B2 = K2(''), C2 = K2(OZ);
// 4: uzun kalsın
const SUR = KART_('Surlara çıkmak yasak'), TEKRAR = (n = 0) => ['', ...KAP(BEKLE(n), 'tabela(c2);')], MAIN4 = F('main(c)', 'tabela(c);');
const K4 = (sure, ...son) => ALT(F('tabela(c)', SUR, '', AS(sure), ...son), MAIN4), B4 = K4(2, ...TEKRAR()), C4 = K4('60 * 20');
// 5: girene ad
const ALTIN = KART_(KK, 'Color:16763904,'), SENIN = '// Burası senin', BAK5 = 'if (st.has("kale_yazi")) return;', YAZ5 = 'st.setNumber("kale_yazi", 1);', SUR5 = (n = 3) => `st.setExpiry("kale_yazi", ${n});`, AS5 = (son = OZ, sure = 60, yer = '0.5, 66.5, 3.5') => AS(sure, son, 'c.getWorld()', yer);
const K5 = (...ic) => ALT(F('girdi(c)', KIM, 'var st = p.getStates();', ALTIN, '', ...ic), F('main(c)', 'girdi(c);')), B5 = K5(SENIN), C5 = K5(BAK5, '', YAZ5, SUR5(), '', AS5());
// 6: kamerayı uçur
const SURE = 'var SURE = 120;', YER = 'var yer = p.getPosition();', YON = 'var yon = p.getRotations();', KIP = 'var kip = p.getGameMode();', IZLE = 'p.setGameMode(3);', OYNAT = 'p.playScene("kale_turu");', YERI = 'p.setPosition(yer.x, yer.y, yer.z);', YONU = 'p.setRotations(yon.x, yon.y, yon.z);', KIPI = 'p.setGameMode(kip);';
const K6 = (...ic) => ALT([SURE], F('main(c)', KIM, ...ic)), B6 = K6('', OYNAT);
/** 6. adımın main'i, parçaları değişebilir */
const M6 = ({sakla = [YER, YON, KIP], izle = [IZLE], oynat = [OYNAT], t = 'SURE + 2', geri = [YERI, YONU, KIPI]} = {}) => K6(...sakla, '', ...izle, ...oynat, ...(geri.length ? ['', ...KAP(BEKLE(t), ...geri)] : [])), C6 = M6();
// 7: atlayan ve çıkan
const ST = 'var st = p.getStates();', YOK7 = 'if (!st.has("sahne")) return;', ESKI7 = 'var eski = JSON.parse(st.getString("sahne"));', SIL7 = 'st.reset("sahne");', DUR7 = 'p.stopScene();', GERI7 = ['p.setPosition(eski.x, eski.y, eski.z);', 'p.setRotations(eski.egim, eski.yon, eski.yon);', 'p.setGameMode(eski.kip);'], BIT7 = 'if (kalan <= 0) bitir(p);', EGIL7 = 'if (kalan <= 0 || p.isSneaking()) bitir(p);', GIR7 = 'bitir(c.getSubject());';
const MAIN7 = F('main(c)', KIM, ST, 'var k = p.getPosition();', 'var y = p.getRotations();', '', 'if (st.has("sahne")) return;', '', 'st.setString("sahne", JSON.stringify({ x: k.x, y: k.y, z: k.z, egim: y.x, yon: y.y, kip: p.getGameMode() }));', '', IZLE, OYNAT, 'bekci(c, p.getName(), SURE);');
const BEKCI7 = (kosul) => F('bekci(c, ad, kalan)', ...KAP(BEKLE(2), 'var p = c2.getServer().getPlayer(ad);', '', 'if (!p || !p.getStates().has("sahne")) return;', '', kosul, 'else bekci(c2, ad, kalan - 3);'));
const K7 = (bitir, kosul, girdi) => ALT([SURE], F('bitir(p)', ...bitir), BEKCI7(kosul), F('girdi(c)', ...girdi), MAIN7), B7 = K7([ST, ESKI7, '', ...GERI7], BIT7, []);
/** 7. adım, parçaları değişebilir */
const M7 = ({bak = [YOK7, ''], sil = [SIL7], dur = [DUR7], kosul = EGIL7, gir = [GIR7]} = {}) => K7([ST, '', ...bak, ESKI7, '', ...sil, ...dur, ...GERI7], kosul, gir), C7 = M7();
// 8: gözü üstünde
const XZ = ['var X = 0.5;', 'var Z = 4;'], BEY = `var bey = mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/muhtar.png"}');`, GOS8 = (sure = 7, d = 'c2') => `${d}.getWorld().displayMorph(bey, ${sure}, X, 64, Z, yon(X, Z, p), 0, 64, null);`, KON = 'var k = p.getPosition();', ACI = (dx = '-(k.x - x)', dz = 'k.z - z') => `return Math.atan2(${dx}, ${dz}) * 180 / Math.PI;`, DON8 = 'for (var i = 0; i < 20; i++)';
const K8 = (yon, ...ic) => ALT(XZ, F('yon(x, z, p)', ...yon), F('main(c)', KIM, BEY, '', ...ic)), DONGU8 = (o = {}) => [o.don ?? DON8, '{', ...IC(KAP(BEKLE(o.t ?? 'i * 5'), GOS8(o.sure))), '}'], B8 = K8(['return 0;'], GOS8(100, 'c')), AC8 = [KON, '', ACI()], C8 = K8(AC8, ...DONGU8());
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 4: [B4, C4], 5: [B5, C5], 6: [B6, C6], 7: [B7, C7], 8: [B8, C8]};
// ---- Gösterilerin örnekleri ----
const O = (o = {}) => ({dunya: 'kale', ...o}), TUR = {sure: 120, kare: [[0, 0.5, 66, 0, 0, 0], [40, 0.5, 74, -5, 0, 36], [120, -9, 74, 13, -126.4, 34.1]]}, O6 = O({sahneler: {kale_turu: TUR}}), O5 = O({konum: [0.5, -6.5], bolgeler: [{yer: [0, 1], r: 2, giris: 'girdi'}], kontrol: ['yuru'], yerler: [['Bölgeye gir', 0.5, 0.5], ['Bölgeden çık', 0.5, -6.5, 0]]}), O8 = O({kontrol: ['yuru'], yerler: [['Sola yürü', 4.5, 0.5, 58], ['Sağa yürü', -3.5, 0.5, -58]]});
/** Kodda metnin geçtiği yer: "satır:metin" */
const AT = (kod, metin, n = 1) => { let k = -1; for (let i = 0; i < n; i++) k = kod.findIndex((x, j) => j > k && x.includes(metin)); if (k < 0) throw new Error('kodda yok: ' + metin); return `${k + 1}:${metin}`; }, NO = (kod, metin, n) => +AT(kod, metin, n).split(':')[0];
// Zil bozuk: süre ve arkadan bakış
const D1 = F('main(c)', YAZI('ZİL BOZUK'), '', AS(2, '', 'c.getWorld()', '0.5, 65.8, 2.2'));
// Ece'ye gizli not
const D2 = F('main(c)', 'var ece = c.getServer().getPlayer("Ece");', KART_('Kaan’a sürpriz var, sus!'), '', AS(80), KIM, 'p.send("Not yollandı");'), O2 = O({oyuncular: ['Ece', 'Kaan']});
// Mektup sayacı
const D4 = ALT(['var SAYI = 0;'], F('goster(c)', KART_('Kuyu kapalı'), '', AS(2), 'SAYI++;', 'c.getSubject().sendActionBar("§eMektup: " + SAYI);', 'if (SAYI < 60) c.scheduleScript(0, goster);'), F('main(c)', 'goster(c);')), D4B = ALT(['var SAYI = 0;'], F('goster(c)', KART_('Kuyu kapalı'), '', AS(100), 'SAYI++;', 'c.getSubject().sendActionBar("§aMektup: " + SAYI);'), F('main(c)', 'goster(c);'));
// Bağıran bekçi
const D5 = ALT(['var SOZ = ["Yeter artık!", "Kim o?", "Yine mi sen?"];'], F('main(c)', KIM, ST, 'var n = c.getServer().getStates().add("gelen", 1);', KART_(`' + SOZ[n % 3] + '`), '', AS(60, OZ))), O5B = O({defterGoster: true});
// Bahçe turu: yalnız yer
const BAHCE = {sure: 70, kare: [[0, 0.5, 65.62, 0.5, 0, 0], [35, 6, 71, -3, 40, 30], [70, 7, 71, 3, 150, 20]]}, D6 = ALT(['var TUR = 70;'], F('main(c)', KIM, '', 'p.playScene("bahce_turu");')), O6B = O({gorus: 1, sahneler: {bahce_turu: BAHCE}});
// Vestiyer
const D7 = ALT(F('ver(p)', ST, '', 'p.send("§aMontun: " + st.getString("mont"));'), F('main(c)', KIM, '', 'p.getStates().setString("mont", "kırmızı kaban");', '', 'ver(p);', 'ver(p);')), O7 = O({defterGoster: true}), O7K = O({kontrol: ['egil'], sahneler: {kale_turu: TUR}});
// Bakan muhafız
const D8 = ALT(['var X = -3.5;', 'var Z = 3.5;'], F('main(c)', 'var k = c.getSubject().getPosition();', `var bekci = mappet.createMorph('{Name:"blockbuster.fred",Skin:"b.a:fred/skins/muhafiz.png"}');`, 'var yaw = 0;', '', 'c.getWorld().displayMorph(bekci, 200, X, 64, Z, yaw, 0, 64, null);'));
// ---- Tahta: soldan sağa x azalır ----
const D_ = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; }, BOS = [...D_('air', -14, 64, -4, 14, 76, 24), ...D_('grass', -11, 63, -3, 11, 63, 16)];
/** Yazıyla resim: her harf bir yün rengi, soldan sağa. '.' boş */
const RESIM = (x, y, z, l, renk) => l.flatMap((s, j) => [...s].flatMap((h, i) => (h === '.' ? [] : [['wool', x + s.length - 1 - i, y + l.length - 1 - j, z, renk[h]]])));
const ASLANR = {o: 1, s: 4, k: 15, b: 0, p: 12, r: 14}, ASLAN = (agiz) => RESIM(-4, 66, 12, ['bbooooobb', 'bosssssob', 'bosksksob', 'bosspssob', agiz ? 'bosrrrsob' : 'bosssssob', 'bosrrrsob', 'bbooooobb'], ASLANR);
const SALON = [...BOS, ...D_('stonebrick', -9, 63, -3, 9, 63, 13), ...D_('wool', -9, 64, 13, 9, 74, 13, 15), ...D_('planks', -5, 65, 12, 5, 65, 12), ...D_('wool', -3, 64, 5, -3, 64, 5, 14), ...D_('wool', 3, 64, 5, 3, 64, 5, 14), ...D_('wool', 0, 64, 5, 0, 64, 5, 14)];
const B = (y, yazi, r, an, son, punto = 120) => { const b = '\u00a0'.repeat(Math.max(0, Math.round((1180 - yazi.length * 56) / 72))); return {t: 'buyuk', x: 0, w: 1920, y, yazi: b + yazi + b, punto, r, an, ...(son ? {son} : {})}; }, ALTA = (y, l, punto) => l.map(([yazi, r, an, son], i) => B(y, yazi, r, an, son ?? l[i + 1]?.[2], punto));
const KART = (x, y, w, yazi, r, an, son, punto = 60) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi].flat(), ...(son ? {son} : {})}), KAGIT = (x, y, w, baslik, isler, an, son, okuma) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(son ? {gizle: son} : {}), ...(okuma ? {okuma} : {})}), KUTU = (x, y, boy, ad, r, an, deger, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...o});
const DIK = [[0, 0.5, 0.5, 0, 1, 3.4]], OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, olcek: 0.62, ...o}), TOP = (an, x, y, z, n = 14, d = 0.4, ad = 'happyVillager') => [an, ad, x, y, z, n, d, 0], KOYLU = (x, z, ad, o) => ({tur: 'villager', x, z, yon: 180, ad, ...o}), BEN = (x, z, ad, o) => ({tur: 'player', x, z, yon: 180, ad, ...o});
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YERI_ = (z = '@0') => [[z, 'isaret', '$yer']], OY_ = (z) => [z, 'fare', 'oyun'], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], IK = '    ', IK2 = '        ';
/** Çalıştır düğmesine basar ama bekleyen işler yüzünden sözü dondurmaz */
const CAL = (z) => [[z, 'fare', 'calistir'], [z + '+16', 'sohbet']];
// ---- Denenecek yanlışlar ----
const IPU = [['ipucu']], CEKILDI7 = [...M7({bak: ['if (!st.has("sahne")) return;', '']}).slice(0, -1), IK + 'c.scheduleScript(SURE + 2, function () { p.setPosition(k.x, k.y, k.z); });', '}'];
const DENE = {
  1: [
    ['s1-bos', B1], ['s1-tick', K1(YAZI(KK, DON), AS(3))], ['s1-uzun', K1(YAZI(KK, DON), AS(3000))], ['s1-kisa', K1(YAZI(KK, DON), AS(30))], ['s1-kart', K1(YAZI(KK), AS(60))], ['s1-virgul', K1(YAZI(KK, ' Billboard:1b'), AS(60))], ['s1-kucuk', K1(YAZI(KK, ',billboard:1b'), AS(60))], ['s1-disarida', K1(YAZI(KK).replace("}')", "}', Billboard:1b)"), AS(60))],
    ['s1-esit', K1(YAZI(KK, ',Billboard=1b'), AS(60))], ['s1-bozuk', K1(YAZI(KK, DON).replace("1b}'", "1b'"), AS(60))], ['s1-icinde', K1(YAZI(KK + ',Billboard:1b'), AS(60))], ['s1-saniyeyazi', K1(YAZI(KK, DON), AS('"3s"'))],
    ['s1-ipucu', IPU], ['s1-ipucu2', IPU], ['s1-dogru', K1(YAZI(KK, DON), AS('3 * 20'))],
  ],
  2: [
    ['s2-bos', B2], ['s2-null', K2(', 0, 0, 64, null')], ['s2-yonsuz', K2(', 64, p')], ['s2-menzilsiz', K2(', 0, 0, p')], ['s2-adi', K2(', 0, 0, 64, p.getName()')], ['s2-hepsana', K2(', 0, 0, 64, c.getSubject()')], ['s2-yalnizsen', F('main(c)', 'var p = c.getSubject();', AD2, '', AS(100, OZ))], ['s2-eksik', K2(', 0, 0, 64')], ['s2-dar', K2(', 0, 0, 1, null')], ['s2-tirnak', K2(', 0, 0, 64, "p"')], ['s2-if', K2('', 'if (p.getName() !== c.getSubject().getName()) return;', '')], ['s2-kaydir', K2('').map((x) => x.replace('0.5, 66,', '0.5, 66 + Math.random(),'))],
    ['s2-ipucu', IPU], ['s2-ipucu2', IPU], ['s2-dogru', K2(', 180, 0, 100, p')],
  ],
  3: [['s3-figur', 1], ['s3-yorar', 2], ['s3-ipucu', IPU], ['s3-dogru', 0]],
  4: [
    ['s4-bos', B4], ['s4-tekrar', K4('60 * 20', ...TEKRAR())], ['s4-seyrek', K4(20, ...TEKRAR(19))], ['s4-saniye', K4(60)], ['s4-kisa', K4(2)], ['s4-ms', K4(60000)], ['s4-c2', K4('60 * 20', '', 'tabela(c2);')], ['s4-kendi', K4('60 * 20', '', 'tabela(c);')], ['s4-uzunara', K4('60 * 20', ...TEKRAR(1200))], ['s4-for', ALT(F('tabela(c)', SUR, '', 'for (var i = 0; i < 1200; i++) ' + AS(2)), MAIN4)], ['s4-cagirmadi', ALT(F('tabela(c)', SUR, '', AS('60 * 20')), F('main(c)', ''))],
    ['s4-ipucu', IPU], ['s4-ipucu2', IPU], ['s4-dogru', K4(1200)],
  ],
  5: [
    ['s5-bos', B5], ['s5-bekcisiz', K5(YAZ5, SUR5(), '', AS5())], ['s5-yazmadi', K5(BAK5, '', AS5())], ['s5-suresiz', K5(BAK5, '', YAZ5, '', AS5())], ['s5-tick', K5(BAK5, '', YAZ5, SUR5(60), '', AS5())], ['s5-herkes', K5(BAK5, '', YAZ5, SUR5(), '', AS5(''))], ['s5-ters', K5(BAK5.replace('(st', '(!st'), '', YAZ5, SUR5(), '', AS5())], ['s5-sonra', K5(YAZ5, SUR5(), '', BAK5, '', AS5())],
    ['s5-yer', K5(BAK5, '', YAZ5, SUR5(), '', AS5(OZ, 60, '0.5, 64, 0.5'))], ['s5-uzun', K5(BAK5, '', YAZ5, SUR5(), '', AS5(OZ, 600))], ['s5-kisa', K5(BAK5, '', YAZ5, SUR5(), '', AS5(OZ, 3))], ['s5-tirnak', K5(BAK5.replace(/"/g, ''), '', YAZ5, SUR5(), '', AS5())], ['s5-baskaad', K5(BAK5.replace('kale_yazi', 'kale'), '', YAZ5, SUR5(), '', AS5())], ['s5-gosterme', K5(BAK5, '', YAZ5, SUR5())], ['s5-yalniz', K5(AS5())], ['s5-bosif', K5('if (st.has("kale_yazi"))', '{', '}', '', YAZ5, SUR5(), '', AS5())], ['s5-main', ALT(B5.slice(0, B5.indexOf('function main(c)') - 1), F('main(c)', KIM, KART_(KK), AS5()))],
    ['s5-ipucu', IPU], ['s5-ipucu2', IPU], ['s5-dogru', K5('if (!st.has("kale_yazi"))', '{', ...IC([AS5(), YAZ5, SUR5()]), '}')],
  ],
  6: [
    ['s6-bos', B6], ['s6-modsuz', M6({sakla: [YER, YON], izle: [], geri: [YERI, YONU]})], ['s6-yonsuz', M6({sakla: [YER, KIP], geri: [YERI, KIPI]})], ['s6-sabit', M6({sakla: [YER, YON], geri: [YERI, YONU, 'p.setGameMode(0);']})], ['s6-erken', M6({t: '6'})], ['s6-hemen', K6(YER, YON, KIP, '', IZLE, OYNAT, '', YERI, YONU, KIPI)], ['s6-modkaldi', M6({geri: [YERI, YONU]})], ['s6-yersiz', M6({geri: [YONU, KIPI]})], ['s6-topla', M6({geri: []})],
    ['s6-kipsonra', M6({sakla: [YER, YON], izle: [IZLE, KIP]})], ['s6-yersonra', M6({sakla: [], izle: [IZLE], oynat: [OYNAT, YER, YON, KIP]})], ['s6-tam', M6({t: 'SURE'})], ['s6-gec', M6({t: 'SURE * 20'})], ['s6-karisik', M6({geri: [YERI, 'p.setRotations(yon.y, yon.x, yon.z);', KIPI]})], ['s6-oynatmadi', M6({oynat: []})], ['s6-nesne', M6({geri: ['p.setPosition(yer);', YONU, KIPI]})], ['s6-izle', M6({izle: []})], ['s6-sonizle', K6(YER, YON, KIP, '', OYNAT, '', ...KAP(BEKLE('SURE + 2'), YERI, YONU, IZLE))], ['s6-icsakla', K6('', IZLE, OYNAT, '', ...KAP(BEKLE('SURE + 2'), YER, YON, KIP, YERI, YONU, KIPI))], ['s6-icerde', M6({sakla: [YER, YON]})], ['s6-elle', M6({sakla: [YON, KIP], geri: ['p.setPosition(0.5, 64, 0.5);', YONU, KIPI]})],
    ['s6-ipucu', IPU], ['s6-ipucu2', IPU], ['s6-dogru', M6({sakla: ['var k = p.getPosition();', 'var y = p.getRotations();', 'var m = p.getGameMode();'], t: '122', geri: ['p.setGameMode(m);', 'p.setPosition(k.x, k.y, k.z);', 'p.setRotations(y.x, y.y, y.z);']})],
  ],
  7: [
    ['s7-bos', B7], ['s7-silmedi', M7({sil: []})], ['s7-durdurmadi', M7({dur: []})], ['s7-baksiz', M7({bak: []})], ['s7-egilmedi', M7({kosul: BIT7})], ['s7-girdisiz', M7({gir: []})], ['s7-once', K7([ST, '', YOK7, '', SIL7, ESKI7, '', DUR7, ...GERI7], EGIL7, [GIR7])], ['s7-ters', M7({bak: [YOK7.replace('!', ''), '']})], ['s7-parantez', M7({kosul: EGIL7.replace('()', '')})], ['s7-ve', M7({kosul: EGIL7.replace('||', '&&')})], ['s7-girdip', M7({gir: ['bitir(p);']})], ['s7-girdic', M7({gir: ['bitir(c);']})],
    ['s7-kapanis', M7({bak: [], sil: [], dur: []})], ['s7-ayri', M7({kosul: BIT7 + '\n        else if (p.isSneaking()) p.stopScene();'})], ['s7-bossil', M7({sil: ['st.setString("sahne", "");']})], ['s7-cekildi', CEKILDI7], ['s7-maingirdi', M7({gir: ['main(c);']})],
    ['s7-ipucu', IPU], ['s7-ipucu2', IPU], ['s7-ipucu3', IPU], ['s7-dogru', M7({bak: [], sil: [], dur: []}).join('\n').replace(ESKI7, `${ESKI7}\n\n    st.reset("sahne");\n    p.stopScene();`).replace(ST, `${ST}\n\n    if (!st.has("sahne")) return;`).split('\n')],
  ],
  8: [
    ['s8-bos', B8], ['s8-isaret', K8([KON, '', ACI('k.x - x')], ...DONGU8())], ['s8-derece', K8([KON, '', 'return Math.atan2(-(k.x - x), k.z - z);'], ...DONGU8())], ['s8-yersiz', K8([KON, '', ACI('-k.x', 'k.z')], ...DONGU8())], ['s8-yerdegis', K8([KON, '', ACI('k.z - z', '-(k.x - x)')], ...DONGU8())], ['s8-tersok', K8([KON, '', ACI('-(x - k.x)', 'z - k.z')], ...DONGU8())], ['s8-tek', K8(AC8, GOS8(100, 'c'))], ['s8-uzun', K8(AC8, ...DONGU8({sure: 100}))], ['s8-sik', K8(AC8, ...DONGU8({don: DON8.replace('20', '100'), t: 'i'}))], ['s8-ayni', K8(AC8, ...DONGU8({t: '5'}))], ['s8-pay', K8(AC8, ...DONGU8({sure: 4}))],
    ['s8-birkez', K8(AC8, 'var y = yon(X, Z, p);', '', DON8, '{', ...IC(KAP(BEKLE('i * 5'), GOS8().replace('yon(X, Z, p)', 'y'))), '}')], ['s8-donus', K8([KON, '', ACI().replace('return ', '')], ...DONGU8())], ['s8-yonsuz', K8(['return 0;'], ...DONGU8())], ['s8-hemen', K8(AC8, DON8, '{', ...IC([GOS8(7, 'c')]), '}')], ['s8-az', K8(AC8, ...DONGU8({don: DON8.replace('20', '10')}))], ['s8-dx', K8([KON, '', 'return Math.atan2(-dx, dz) * 180 / Math.PI;'], ...DONGU8())], ['s8-duzeksi', K8([KON, '', ACI('-k.x - x')], ...DONGU8())], ['s8-seyrek', K8(AC8, ...DONGU8({t: 'i * 20'}))], ['s8-konum', K8(['return Math.atan2(-(p.x - x), p.z - z) * 180 / Math.PI;'], ...DONGU8())],
    ['s8-ipucu', IPU], ['s8-ipucu2', IPU], ['s8-dogru', K8(['var dx = p.getPosition().x - x;', 'var dz = p.getPosition().z - z;', '', 'return Math.atan2(-dx, dz) * 180 / Math.PI;'], 'for (var t = 0; t < 100; t += 5)', '{', ...IC(KAP(BEKLE('t'), GOS8())), '}')],
  ],
};
export default ders(oku({
  slug: 'hologram-ve-kamera', no: 112, seviye: 'zor', baslik: 'Hologram ve kamera',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kod: C5, ortam: {...O5, konum: [0.5, 0.5]}, duzen: 'oyun', on: 0.9, art: 0.8, c: [
      'Kale kapısındayım. Ortada ne tabela var, ne varlık. Çalıştırıyorum.',
      ['Kalenin adı havada belirdi! Elle tutulmaz, yalnız bir görüntü.', null, 0.3],
      ['Çıkıp yeniden giriyorum. Bak, işte yine!', null, 0.9],
    ], i: [OY_('@0'), ...CAL('@0:çalıştırıyorum'), OY_('@1'), ['@2', 'panelbas', 'yer/1'], ['@2:giriyorum', 'panelbas', 'yer/0'], OY_('@2:bak'), ['@2:yine', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 6, kod: C6, ortam: O6, duzen: 'oyun', on: 0.4, art: 0.9, c: [
      'Şimdi de kameraya biniyorum. Tutunun, surların üstündeyiz!',
      ['Tur bitiyor. Hop! Aynı yerdeyim, aynı yöne bakıyorum.', null, 1.4],
      'İkisini de birazdan sen yazacaksın.',
    ], i: [...CAL('@0'), OY_('@0:tutunun'), ['@1:aynı#2', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O(), duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Bugüne kadar her görüntü bir varlığın üstündeydi. Bugün ortada kimse yokken göstereceğiz.',
      'Havaya yazı asacak, onu yalnız sahibine göstereceksin. Sonra kamerayı uçuracak, oyuncuyu eski yerine geri bırakacaksın.',
    ], perde: {gorsel: GIRIS(112, 'Zor', 'Hologram ve kamera', [['Havaya yazı as', '@1:havaya'], ['Yalnız sahibine göster', '@1:yalnız'], ['Kamerayı uçur', '@1:kamerayı'], ['Oyuncuyu yerine bırak', '@1:oyuncuyu']])}},
    // ---- 1: sinema ----
    {ad: 'sinema', kisim: 'anlat', bolum: 'Perdedeki aslan', gosteri: true, adim: 1, kod: B1, ortam: O(), duzen: 'tahta', on: 0.5, art: 1, c: [
      'Sinemadasın. Perdede bir aslan kükrüyor, ama seni ısıramaz. Sen de ona mısır atsan, içinden geçer.',
      'Çünkü o yalnız bir görüntü. Bugün havaya çizeceğin her şey de böyle.',
      'Film bitince ışıklar yanar, sen hâlâ aynı koltuktasın. Kamerayı uçururken bu söz çok işimize yarayacak.',
    ], perde: {gorsel: [
      OYUN(330, 30, 1260, 720, 'Sinema', {gizle: '@2:ışıklar', saat: 12100, bak: [[0, 0.5, -1.5, 0, -5, 3.6]], ek: [[0, [...SALON, ...ASLAN(0)]], ['@0:kükrüyor', ASLAN(1)], ['@0:ısıramaz', ASLAN(0)], ['@0:mısır', ASLAN(1)], ['@1', ASLAN(0)], ['@2', RESIM(-4, 66, 12, Array(7).fill('bbbbbbbbb'), {b: 0})]], canlilar: [{tur: 'player', x: 0.5, z: 4.2, yon: 0, ad: 'Sen', salla: ['@0:mısır', '@0:atsan', '@0:içinden']}, {tur: 'villager', x: 3.5, z: 4.2, yon: 0}, {tur: 'villager', x: -2.5, z: 4.2, yon: 0}], parcacik: [TOP('@0:atsan', 0.5, 67, 8, 12, 0.5, 'cloud'), TOP('@0:içinden', 0.5, 69, 12.6, 18, 0.7, 'cloud')]}),
      OYUN(330, 30, 1260, 720, 'Işıklar yandı', {goster: '@2:ışıklar', saat: 6000, bak: [[0, 0.5, -1.5, 0, -5, 3.6]], ek: [[0, [...SALON, ...RESIM(-4, 66, 12, Array(7).fill('bbbbbbbbb'), {b: 0})]]], canlilar: [{tur: 'player', x: 0.5, z: 4.2, yon: 0, ad: 'Sen', unlem: '@2:koltuktasın'}, {tur: 'villager', x: 3.5, z: 4.2, yon: 0}, {tur: 'villager', x: -2.5, z: 4.2, yon: 0}], parcacik: [TOP('@2:koltuktasın', 0.5, 66, 4.2, 20, 0.7)]}),
      ...ALTA(800, [['Perdede bir aslan', 'sari', 8], ['Isıramaz', 'yesil', '@0:ısıramaz'], ['Mısır içinden geçer', 'mavi', '@0:mısır'], ['Yalnız görüntü', 'sari', '@1'], ['Film bitti', 'mavi', '@2'], ['Hâlâ aynı koltuk', 'yesil', '@2:koltuktasın']], 130),
    ]}},
    {ad: 'zil', bolum: 'Havaya yazı as', gosteri: true, adim: 1, kod: D1, ortam: O(), duzen: 'esit', on: 0.5, art: 0.7, c: [
      'Kapıya bir not asıyorum, zil bozuk. Bu emir havaya çizer. Neyi, ne kadar, nerede.',
      ['İki yazmıştım. İki saniye değil, göz açıp kapayana kadar!', null, 0.3],
      ['Süre tick sayısıdır. Yirmi tick bir saniye. Beş saniye için yüz yazıyorum.', null, 0.2],
      ['İşte duruyor. Bir de arkasına geçelim.', null, 0.3],
      ['Ters! Ambulansın önündeki yazı gibi.', null, 0.5],
    ], i: [['@0:not', 'fare', AT(D1, 'mappet.createMorph')], ['@0:neyi', 'fare', AT(D1, 'yazi, 2')], ['@0:kadar', 'fare', AT(D1, '2, 0.5')], ['@0:nerede', 'fare', AT(D1, '0.5, 65.8')], ...CAL('@1'), OY_('@1:göz'), ['@2:yüz', 'degistir', NO(D1, 'displayMorph'), 'yazi, 2,', 'yazi, 100,'], ...CAL('@3'), ['@3:arkasına', 'kamera', {x: 0.5, z: 4.4, yon: 180, egim: 0}, 1.2], OY_('@4')]},
    {ad: 'zil2', gosteri: true, adim: 1, kod: D1.map((x) => x.replace('yazi, 2,', 'yazi, 100,')), ortam: O(), duzen: 'esit', on: 0.4, art: 1, c: [
      'Bir ayar ekliyorum. Artık yazı ayçiçeği gibi, hep bakana dönüyor.',
      ['Önden de düz, arkadan da düz.', null, 0.3],
    ], i: [['@0:ayar', 'arasina', 3, "}')", ',Billboard:1b'], ...CAL('@1'), ['@1:arkadan', 'kamera', {x: 0.5, z: 4.4, yon: 180, egim: 0}, 1.2], ['@1:düz#2', 'kutla', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: ['Sıra sende. Kalenin adı üç tick görünüp kayboluyor. Üç saniye dursun, her yönden de düz okunsun.'], i: [['@0:üç', 'fare', AT(B1, '3, 0.5')], ['@0:üç', 'isaret', AT(B1, 'c.getWorld()')], ['@0:yönden', 'fare', AT(B1, 'Label')]]},
    // ---- 2: fısıltı ----
    {ad: 'fisilti', bolum: 'Kulağına fısılda', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Bu emrin kısa hali megafon gibidir. O an yakında olan herkes görür, sonradan gelen kaçırır.',
      'Uzun hali ise kulağa fısıldar. Sona dört değer daha yazarsın.',
      'Dönüş ve eğim, yazının duruşu. Sonra kaç blok uzaktan görülsün. En sonda da, kim görsün.',
    ], perde: {gorsel: [
      OYUN(330, 30, 1260, 560, 'Kapı önü', {bak: DIK, ek: [[0, BOS]], canlilar: [BEN(0.5, 6.2, 'Sen', {salla: ['@0:megafon', '@0:herkes', '@1:kulağa']}), KOYLU(3.4, 5, 'Ece', {bit: '@0:görür'}), KOYLU(-2.4, 5, 'Kaan', {bit: '@0:görür'}), KOYLU(3.4, 5, 'Ece', {bas: '@0:görür', bit: '@1', unlem: 0}), KOYLU(-2.4, 5, 'Kaan', {bas: '@0:görür', bit: '@1', unlem: 0}), KOYLU(-7, 7, 'Can', {bas: '@0:sonradan', yol: [['@0:sonradan', -9, 8], ['@0:kaçırır', -5, 6.4]]}), KOYLU(3.4, 5, 'Ece', {bas: '@1', bit: '@1:fısıldar'}), KOYLU(3.4, 5, 'Ece', {bas: '@1:fısıldar', unlem: 0}), KOYLU(-2.4, 5, 'Kaan', {bas: '@1'})]}),
      ...ALTA(660, [['Kısa hali: megafon', 'sari', 8], ['Yakındaki herkes görür', 'yesil', '@0:herkes'], ['Sonradan gelen kaçırır', 'pembe', '@0:sonradan'], ['Uzun hali: fısıltı', 'mavi', '@1', '@2-4']], 120),
      {t: 'parcali', x: 330, y: 690, w: 1260, punto: 74, gir: '@2', goster: '@2', parcalar: [['..., '], ['0, 0', 'duruşu', '@2', 'mavi'], [', '], ['64', 'kaç blok', '@2:kaç', 'sari', 'ust'], [', '], ['ece', 'kim görsün', '@2:kim', 'yesil'], [')']]},
    ]}},
    {ad: 'gizli', gosteri: true, adim: 2, kod: D2, ortam: O2, duzen: 'esit', on: 0.5, art: 1, c: [
      'Kaan’a sürpriz yapacağız. Ece’ye gizli bir not yolluyorum.',
      ['Olmadı, megafonla bağırdım. Kaan da gördü!', null, 0.3],
      ['Sona duruşu, menzili, bir de Ece’yi ekliyorum.', null, 0.2],
      ['Yolladım. Benim ekranım bomboş, çünkü not yalnız Ece’de.', null, 0.3],
    ], i: [['@0:not', 'fare', AT(D2, 'Label')], ...CAL('@0:yolluyorum'), OY_('@1'), ['@2:duruşu', 'arasina', NO(D2, 'displayMorph'), ');', ', 0, 0, 64, ece'], ...CAL('@3'), OY_('@3:benim'), ['@3:ece', 'kutla', 'oyun']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [['Sıra sende. Çalıştırırsan üç ad üst üste biner. Her yazıyı yalnız adının sahibi görsün. Sahibi, p kutusunda.', 'Sıra sende. Çalıştırırsan üç ad üst üste biner. Her yazıyı yalnız adının sahibi görsün. Sahibi, pe kutusunda.']], i: [['@0:çalıştırırsan', 'fare', 'calistir'], ['@0:her', 'fare', AT(B2, 'dunya.displayMorph')], ['@0:her', 'isaret', AT(B2, 'dunya.displayMorph(yazi, 100')], ['@0:sahibi#2', 'fare', AT(B2, 'function (p)')]]},
    // ---- 3: görüntü mü ----
    {ad: 'soru', bolum: 'Görüntü mü, NPC mi?', soru: 3, duzen: 'soru', on: 0.4, c: ['Kale beyinin hayaleti kapıda belirecek. Görüntü mü olsun, NPC mi? Perdedeki aslanı düşün, farkı seç.']},
    // ---- 4: postacı ----
    {ad: 'postaci', bolum: 'Bir mektup yeter', gosteri: true, adim: 4, kod: B4, ortam: O(), duzen: 'tahta', on: 0.5, art: 1, c: [
      'Görüntü aslında bir mektuptur. İçinde, şunu şu kadar çiz yazar. Çizmek oyuncunun ekranına kalır.',
      'Şimdi bir postacı düşün. Aynı mektubu saniyede yirmi kez getiriyor! Kapıdan ayrılamazsın.',
      'Süreyi uzun yaz, tek mektup yetsin. Ama yollanan mektup geri alınmaz. Hep duracak tabelayı NPC yap, istediğin an silersin.',
    ], perde: {gorsel: [
      OYUN(330, 30, 820, 720, 'Kapın', {bak: [[0, 0.5, 0.2, 0, 3, 1.9]], ek: [[0, [...BOS, ...D_('planks', -4, 64, 9, 5, 67, 9), ...D_('air', 0, 64, 9, 1, 65, 9), ...D_('brick_block', -5, 68, 8, 6, 68, 9), ['chest', 3, 64, 7]]]], canlilar: [BEN(1, 7.6, 'Sen', {unlem: '@1:kapıdan'}), KOYLU(-1.4, 5.6, 'Postacı', {el: 'paper', yol: [[0, -5, 4.6], ['@0:mektuptur', -0.4, 6.4], ['@1', -0.4, 6.4], ['@1:postacı', -4, 5], ['@1:düşün', -0.4, 6.4], ['@1:aynı', -4, 5], ['@1:mektubu', -0.4, 6.4], ['@1:saniyede', -4, 5], ['@1:yirmi', -0.4, 6.4], ['@1:getiriyor', -4, 5], ['@1:kapıdan', -0.4, 6.4], ['@2', -0.4, 6.4], ['@2:tek', -0.4, 6.4], ['@2:yetsin', -5, 4.6]], salla: ['@0:mektuptur', '@1:düşün', '@1:mektubu', '@1:yirmi', '@1:kapıdan', '@2:tek']})]}),
      KAGIT(1180, 90, 410, 'Mektup', [['Şunu çiz', '@0:şunu'], ['Şu kadar', '@0:kadar']], 8, '@1-4'), KUTU(1220, 190, 330, 'mektup', 'pembe', '@1', [['@1', '1'], ['@1:düşün', '20'], ['@1:mektubu', '60'], ['@1:yirmi', '200'], ['@1:kapıdan', '1200'], ['@2:tek', '1']]),
      ...ALTA(800, [['Görüntü bir mektup', 'mavi', 8], ['Çizen: oyuncunun ekranı', 'yesil', '@0:çizmek'], ['Saniyede 20 mektup', 'pembe', '@1'], ['Uzun süre, tek mektup', 'yesil', '@2'], ['Geri alınmaz!', 'pembe', '@2:geri'], ['Hep duracaksa: NPC', 'sari', '@2:hep']], 120),
    ]}},
    {ad: 'sayac', gosteri: true, adim: 4, kod: D4, ortam: O(), duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bu script de o postacı gibi. Mektupları saysın diye sayaç koydum.',
      ['Üç saniyede altmış mektup! Üstelik tek oyuncuya.', null, 0.3],
      ['Tekrarı sildim, süreyi yüz yaptım. Beş saniyelik tabela, tek mektup.', null, 0.2],
    ], i: [['@0:postacı', 'isaret', AT(D4, 'if (SAYI < 60)'), '@0!'], ['@0:sayaç', 'fare', AT(D4, 'SAYI++')], ...CAL('@1'), OY_('@1:altmış'), ['@2', 'kod', D4B], ['@2:yüz', 'fare', AT(D4B, '100, 0.5')], ...CAL('@2:beş'), OY_('@2:tek'), ['@2:mektup', 'kutla', 'oyun']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: ['Sıra sende. Bu tabela her tick yeniden gidiyor ve hiç durmuyor. Tek çağrıyla, tam bir dakika dursun.'], i: [['@0:her', 'fare', AT(B4, 'c.scheduleScript')], ['@0:her', 'isaret', AT(B4, 'c.scheduleScript(0')], ['@0:tek', 'fare', AT(B4, '2, 0.5')]]},
    // ---- 5: gir çık ----
    {ad: 'bekci', bolum: 'Gir çık yapan çocuk', gosteri: true, adim: 5, kod: D5, ortam: O5B, duzen: 'esit', on: 0.5, art: 1, c: [
      'Kapıdaki bekçi her girene bağırıyor. Bir çocuk geldi, gir çık, gir çık!',
      ['Bağırışlar üst üste bindi, hiçbiri okunmuyor.', null, 0.4],
      ['Bekleme koyalım. Defterde kayıt varsa sus. Yoksa yaz, iki saniye sonra kendi silinsin.', null, 0.2],
      ['Yine gir çık, gir çık. Bir kez bağırdı, sustu.', null, 0.3],
    ], i: [...CAL('@0:geldi'), ['@0:çık', 'sohbet'], ['@0:çık#2', 'sohbet'], OY_('@1'), ['@2:kayıt', 'ekle', NO(D5, 'Billboard'), `\n${IK}if (st.has("zil")) return;`], ['@2:yaz', 'ekle', NO(D5, 'Billboard') + 2, `${IK}st.setNumber("zil", 1);\n${IK}st.setExpiry("zil", 2);`], ...CAL('@3'), ['@3:çık', 'sohbet'], ['@3:çık#2', 'sohbet'], ['@3:bir', 'isaret', 'defter', '@3!'], OY_('@3:bağırdı'), ['@3:sustu', 'kutla', 'oyun']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Yerdeki çerçeveye giren, kapının üstünde kalenin adını görsün. Yalnız giren!',
      'Kayıt varsa hiçbir şey yapma. Yoksa yaz, üç saniye sonra silinsin, sonra yazıyı göster. Yeri ve adı görevde yazıyor.',
    ], i: [OY_('@0:çerçeveye'), ['@0:giren', 'fare', AT(B5, SENIN)], ['@0:giren', 'isaret', AT(B5, SENIN)], GOR('@1:yeri')]},
    // ---- 6: koltuk ----
    {ad: 'ucus', bolum: 'Koltuğunu unutma', gosteri: true, adim: 6, kod: D6, ortam: O6B, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Kamera yolunu Aperture adlı mod kaydeder. Sen yalnız adını yazar, oynatırsın. Bahçe turu başlasın!',
      ['Uçuyoruz, manzara güzel. Bitti! Peki beni kim indirecek?', null, 0.3],
      ['Paldır küldür düştüm. Üstelik bambaşka bir yerdeyim.', null, 0.4],
    ], i: [['@0:adını', 'fare', AT(D6, 'bahce_turu')], ...CAL('@0:bahçe'), OY_('@1'), OY_('@2')]},
    {ad: 'bilet', gosteri: true, adim: 6, kod: D6, ortam: O6B, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Kamera uçarken oyuncu da onunla uçar, yani koltuğundan kalkar. Dönebilmesi için biletini sakla.',
      'Bilette üç şey yazar. Nerede duruyordu, nereye bakıyordu, hangi oyun modundaydı.',
      'Sonra izleyici moduna al, yani üç. Uçarken kimse vuramasın. Süre dolunca da bilettekileri geri ver.',
    ], perde: {gorsel: [
      OYUN(330, 30, 820, 720, 'Salon', {bak: DIK, ek: [[0, [...BOS, ...D_('stonebrick', -9, 63, -3, 9, 63, 13), ...[-3, 0, 3].flatMap((x) => D_('wool', x, 64, 8, x, 65, 8, 14))]], ['@0:koltuğundan', [['glowstone', 0, 63, 7]]]], canlilar: [BEN(0.5, 7.4, 'Sen', {bit: '@0:uçar'}), BEN(0.5, 7.4, 'Sen', {bas: '@0:uçar', bit: '@2:geri', y: 66.6, yol: [['@0:uçar', 0.5, 7.4], ['@0:biletini', -3, 6.6], ['@1:nerede', 3.6, 7], ['@1:hangi', -2, 6.4], ['@2:vuramasın', 3, 7], ['@2:geri', 0.5, 7.4]]}), BEN(0.5, 7.4, 'Sen', {bas: '@2:geri', unlem: '@2:ver'}), KOYLU(3.5, 7.4), KOYLU(-2.5, 7.4), {tur: 'zombie', x: -0.8, z: 5, yon: 180, bas: '@2', salla: ['@2:uçarken', '@2:kimse', '@2:vuramasın']}], parcacik: [TOP('@0:uçar', 0.5, 65, 7.4, 20, 0.4, 'cloud'), TOP('@2:geri', 0.5, 65, 7.4, 26, 0.6)]}),
      KAGIT(1180, 60, 410, 'Bilet', [['Yerin', '@1:nerede'], ['Yönün', '@1:nereye'], ['Modun', '@1:hangi']], '@0:biletini'), KUTU(1275, 520, 220, 'mod', 'sari', '@2', [['@2', '0'], ['@2:üç', '3'], ['@2:geri', '0']]),
      ...ALTA(800, [['Kamera uçar, sen de', 'mavi', 8], ['Biletini sakla', 'sari', '@0:dönebilmesi'], ['İzleyici: vurulmaz', 'mavi', '@2'], ['Bilettekiler geri', 'yesil', '@2:süre']], 130),
    ]}},
    {ad: 'ucus2', gosteri: true, adim: 6, kod: D6, ortam: {...O6B, sira: 2}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Yerimi bir kutuya alıyorum. Süreden iki tick sonra da geri veriyorum ki, son kare çoktan bitmiş olsun.',
      ['Uçuyorum, uçuyorum! Surların üstünden, ağaçların yanından geçiyorum.', null, 0.3],
      ['İndim, yerim doğru!', null, 0.2],
      ['Ama yüzüm başka yöne dönük. Yönü ve modu sana bıraktım.', null, 0.5],
    ], i: [['@0', 'ekle', NO(D6, 'getSubject'), IK + YER], ['@0:kutuya', 'ekle', NO(D6, 'p.playScene') + 1, IC(['', ...KAP(BEKLE('TUR + 2'), YERI)]).join('\n')], ...CAL('@1'), OY_('@1:uçuyorum'), OY_('@3:yüzüm')]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Yerini, yönünü ve modunu sakla. İzleyici moduna al, sonra oynat.',
      'Süreden iki tick sonra üçünü de geri ver. Yaratıcı moddaki oyuncu, yaratıcı kalsın.',
    ], i: [['@0:yerini', 'fare', AT(B6, 'getSubject')], ['@0:oynat', 'fare', AT(B6, OYNAT)], GOR('@1:süreden')]},
    // ---- 7: vestiyer ----
    {ad: 'vestiyer', bolum: 'Tek vestiyer', gosteri: true, adim: 7, kod: B7, ortam: O7K, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Sinemadan üç türlü çıkılır. Film biter, sıkılır çıkarsın, ya da elektrik kesilir. Montun ise hep aynı vestiyerdedir.',
      'Fişini verirsin, montunu alırsın, fiş yırtılır. İkinci kez istersen, görevli vermez.',
      'Oyunda vestiyer defterdir. Oyuncu ortada çıkıp gitse bile, eski hali orada bekler.',
    ], perde: {gorsel: [
      OYUN(330, 30, 820, 720, 'Vestiyer', {bak: [[0, 0.5, 0, 0, 5, 2.2]], ek: [[0, [...BOS, ...D_('planks', -8, 63, -3, 8, 63, 13), ...D_('stonebrick', -8, 64, 10, 8, 69, 10), ...D_('planks', -2, 64, 7, 3, 64, 7), ...[[-2, 11], [0, 14], [2, 13]].map(([x, m]) => ['wool', x, 66, 9, m]), ...D_('fence', -2, 67, 9, 2, 67, 9), ]], ['@1:montunu', [['air', 0, 66, 9]]], ['@2', [['wool', 0, 66, 9, 14]]]], canlilar: [KOYLU(0.5, 8.2, 'Görevli', {salla: ['@1:fişini', '@1:montunu', '@1:vermez']}), BEN(0.5, 5, 'Sen', {yon: 0, el: 'paper', bit: '@1:montunu', yol: [[0, -4, 3], ['@0:biter', 0.5, 5], ['@0:sıkılır', 4.4, 4], ['@0:elektrik', -3.6, 4.4], ['@0:montun', 0.5, 5.4], ['@1:montunu', 0.5, 5.4]]}), BEN(0.5, 5.4, 'Sen', {yon: 0, bas: '@1:montunu', bit: '@2', el: 'leather_chestplate', unlem: '@1:vermez'}), BEN(0.5, 5.4, 'Sen', {yon: 0, bas: '@2', bit: '@2:eski', yol: [['@2', 0.5, 5.4], ['@2:oyuncu', 0.5, 5.4], ['@2:bile', 9, 5]]})], parcacik: [TOP('@1:montunu', 0.5, 66, 7.4, 22, 0.6), TOP('@1:vermez', 0.5, 66.6, 7.4, 10, 0.5, 'angryVillager')]}),
      KUTU(1220, 130, 330, 'fiş', 'sari', '@0:montun', [['@0:montun', 'var'], ['@1:yırtılır', 'yok']], {gizle: '@2'}), KAGIT(1180, 90, 410, 'Defter', [['Yerin', '@2:defterdir'], ['Yönün', '@2:ortada'], ['Modun', '@2:gitse']], '@2:vestiyer'),
      ...ALTA(800, [['Üç çıkış', 'mavi', 8], ['Hep aynı vestiyer', 'yesil', '@0:montun'], ['Fiş yırtıldı', 'sari', '@1:yırtılır'], ['Fiş yok, mont yok', 'pembe', '@1:ikinci'], ['Vestiyer: defter', 'yesil', '@2', '@2:eski'], ['Eski halin bekliyor', 'mavi', '@2:eski']], 130),
    ]}},
    {ad: 'mont', gosteri: true, adim: 7, kod: D7, ortam: O7, duzen: 'esit', on: 0.5, art: 1, c: [
      'Montumu deftere yazdım. Vestiyere iki kez soruyorum.',
      ['İki mont verdi! Görevli fişe bakmıyor.', null, 0.3],
      ['Fiş yoksa dön. Montu verince de fişi yırt.', null, 0.2],
      ['Yine iki kez sordum. Tek mont!', null, 0.3],
    ], i: [['@0:montumu', 'fare', AT(D7, 'setString')], ...CAL('@0:soruyorum'), SOH('@1'), ['@2:yoksa', 'ekle', NO(D7, 'getStates'), `\n${IK}if (!st.has("mont")) return;`], ['@2:yırt', 'ekle', NO(D7, 'p.send') + 2, `${IK}st.reset("mont");`], ...CAL('@3'), SOH('@3:tek'), ['@3:mont', 'kutla', 'sohbet']]},
    {ad: 'dokun', gosteri: true, adim: 7, kod: B7, ortam: O7K, duzen: 'kod', c: ['Kale turuna dönelim. Bekçi yalnız sürenin dolmasını bekliyor. Eğileni de fark etsin istiyoruz. Hangi satır değişmeli, üstüne dokun.'], i: [['@0:bekçi', 'fare', AT(B7, 'function bekci')]],
      dokun: {dogru: [AT(B7, BIT7)], yakin: [AT(B7, 'else bekci'), AT(B7, 'if (!p ||'), AT(B7, 'c.scheduleScript'), AT(B7, 'function bekci')], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, üç eksik var. Kapanışa vestiyeri kur. Kayıt yoksa dön, varsa sahneyi durdur, kaydı sil.',
      'Bekçi, eğileni de fark etsin. Oyuna yeniden giren de yarım kalan sahneden aynı kapanışla çıksın.',
    ], i: [['@0:kapanışa', 'fare', AT(B7, 'function bitir')], ['@0:kapanışa', 'isaret', AT(B7, 'function bitir(p)'), '@1'], ['@1:bekçi', 'fare', AT(B7, BIT7)], ['@1:bekçi', 'isaret', AT(B7, BIT7), '@1:oyuna'], ['@1:yeniden', 'fare', AT(B7, 'function girdi')], ['@1:yeniden', 'isaret', AT(B7, 'function girdi(c)')]]},
    // ---- 8: gözü üstünde ----
    {ad: 'dalgin', bolum: 'Zor hali: gözü üstünde', gosteri: true, adim: 8, kod: D8, ortam: O8, duzen: 'esit', on: 0.5, art: 0.7, c: [
      'Duvardaki bazı tabloların gözü hep üstündedir. Şu muhafız ise bana hiç bakmıyor.',
      ['Yazı kendi dönüyordu, figür dönmez. Yönünü sen hesaplarsın.', null, 0.2],
    ], i: [...CAL('@0'), OY_('@0:muhafız'), ['@1:yönünü', 'fare', AT(D8, 'var yaw')], ['@1:yönünü', 'isaret', AT(D8, 'var yaw = 0;'), '@1!']]},
    {ad: 'kus', gosteri: true, adim: 8, kod: D8, ortam: O8, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Kuş bakışı bakalım. Muhafızdan bana bir ok çiziyorum. Yana dört, aşağı üç blok.',
      'Kendi yerimden onunkini çıkarınca bu iki sayı çıkar. Şu emir de onları açıya çevirir.',
      'Yana olanın başına eksi koy, çünkü dönüş öbür yana sayılır. Sonundaki çarpma ile bölme, sonucu dereceye çevirir.',
    ], perde: {gorsel: [
      OYUN(330, 30, 760, 720, 'Kuş bakışı', {bak: [[0, -1.5, 2, 0, 89, 7.6]], ek: [[0, BOS], ['@0:yana', D_('wool', -3, 63, 3, 0, 63, 3, 14)], ['@0:aşağı', D_('wool', 0, 63, 0, 0, 63, 2, 11)]], canlilar: [{tur: 'villager', x: -3.5, z: 3.5, yon: 0, bit: '@2:dereceye', ad: 'Muhafız'}, {tur: 'villager', x: -3.5, z: 3.5, yon: -127, bas: '@2:dereceye', ad: 'Muhafız'}, BEN(0.5, 0.5, 'Sen')]}),
      KUTU(1130, 150, 215, 'dx', 'pembe', '@0:yana', [['@0:dört', '4']]), KUTU(1375, 150, 215, 'dz', 'mavi', '@0:aşağı', [['@0:üç', '-3']]), KUTU(1252, 480, 215, 'yaw', 'yesil', '@1:açıya', [['@1:çevirir', '2.2'], ['@2:eksi', '-2.2'], ['@2:dereceye', '-127']]),
      ...ALTA(800, [['Bana doğru bir ok', 'sari', 8], ['Benim yerim eksi onunki', 'mavi', '@1', '@1:şu']], 120), KART(330, 800, 1260, 'atan2(dx, dz)', 'yesil', '@1:şu', '@2:eksi', 72), KART(330, 800, 1260, 'atan2(-dx, dz)', 'yesil', '@2:eksi', '@2:çarpma', 72), KART(330, 800, 1260, 'atan2(-dx, dz) * 180 / PI', 'yesil', '@2:çarpma', undefined, 72),
    ]}},
    {ad: 'baksana', gosteri: true, adim: 8, kod: D8, ortam: {...O8, sira: 2}, duzen: 'esit', on: 0.5, art: 0.8, c: [
      'Sıfırın yerine o hesabı yazıyorum. Çalıştırıyorum.',
      ['Baktı! Şimdi yürüyorum.', null, 0.3],
      ['Hâlâ eski yerime bakıyor. Mektup yollandı bir kere, açısı değişmez.', null, 0.6],
    ], i: [['@0:sıfırın', 'degistir', NO(D8, 'var yaw'), '0;', 'Math.atan2(-(k.x - X), k.z - Z) * 180 / Math.PI;'], ...CAL('@0:çalıştırıyorum'), OY_('@1'), ['@1:yürüyorum', 'panelbas', 'yer/0'], OY_('@2')]},
    {ad: 'nobet', gosteri: true, adim: 8, kod: D8, ortam: O8, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Çare, nöbet değişimi. Beş tickte bir, doğru yöne bakan yeni bir nöbetçi gelir.',
      'Eskisi ise yedi tick kalır. İki tick birlikte dururlar ki, mektup gecikirse yer boş kalmasın.',
    ], perde: {gorsel: [
      OYUN(330, 30, 1260, 640, 'Nöbet yeri', {bak: [[0, 0.5, 0.6, 0, 4, 1.9]], ek: [[0, [...BOS, ...D_('stonebrick', -6, 64, 9, 6, 67, 9), ...D_('gold_block', 0, 63, 6, 1, 63, 6)]]], canlilar: [KOYLU(0.5, 6.4, '1. nöbetçi', {bit: '@1:boş', yol: [[0, 0.5, 6.4], ['@1:dururlar', 0.5, 6.4], ['@1:boş', -7, 5]]}), KOYLU(1.4, 6.4, '2. nöbetçi', {bas: '@0:beş', yol: [['@0:beş', 7, 5], ['@0:gelir', 1.6, 6.4], ['@1:dururlar', 1.6, 6.4], ['@1:gecikirse', 0.5, 6.4]]})], parcacik: [TOP('@1:birlikte', 1, 66.4, 6, 20, 0.8)]}),
      ...ALTA(740, [['Nöbet değişimi', 'mavi', 8], ['5 tickte bir yenisi', 'sari', '@0:beş'], ['Eskisi 7 tick kalır', 'yesil', '@1'], ['2 tick birlikte', 'mavi', '@1:iki']], 140),
    ]}},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. Yön fonksiyonu, o noktadan oyuncuya bakan açıyı döndürsün.',
      'Sonra figürü yirmi kez göster. Beş tickte bir, yedişer tick. Bekletme sayısını döngüden al.',
    ], i: [['@0:yön', 'fare', AT(B8, 'return 0')], ['@0:yön', 'isaret', AT(B8, 'return 0;')], ['@1:figürü', 'fare', AT(B8, 'c.getWorld()')], ['@1:figürü', 'isaret', AT(B8, 'c.getWorld()')], GOR('@1:bekletme')]},
    // ---- Kendi oyununda ----
    {ad: 'sira9', bolum: 'Kendi oyununda yap', gorev: 9, duzen: 'soru', on: 0.4, c: [
      'Kendi oyununda Aperture kurulu olsun, yoksa sahne sessizce hiç oynamaz. Koddaki süre de sahneninkiyle aynı olsun.',
      'Yetkisiz bir hesapla da dene, ortasında çıkıp gir. Yaptıkça işaretle.',
    ], i: [['@0:kurulu', 'fare', 'madde-0'], ['@0:koddaki', 'fare', 'madde-1'], ['@1:yetkisiz', 'fare', 'madde-3'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kod: C7, ortam: O7K, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Görüntü bir mektuptur, yollar unutursun. Süresi tick, sahibi en sondaki değer.',
      'Kamera ise ödünçtür. Yerini, yönünü, modunu sakla. Oyuncu nereden çıkarsa çıksın, aynı kapanış geri versin.',
    ], perde: {gorsel: OZET([['Görüntü: yolla ve unut', '@0:mektuptur'], ['Süre tick, sahibi en sonda', '@0:süresi'], ['Yer, yön ve modu sakla', '@1:yerini'], ['Her çıkış, tek kapanış', '@1:oyuncu']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Kapıda adı yazıyor, kamera uçuyor, kale beyi gözünü senden ayırmıyor. Eline sağlık! Sıradaki derste binlerce bloğu, oyunu dondurmadan değiştireceksin.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos'},
      durum: [
        {hata: null, kod: "\\}'? *,? *Billboard", ad: 's1-disarida', yer: '~Billboard', yazi: 'Süslü ayracın içinde: ...,Billboard:1b}'}, {hata: null, neden: 'bir sayı bekliyordu', ad: 's1-saniyeyazi', yer: '~displayMorph'}, {neden: 'Havada yazı yok', kod: 'Billboard *=', ad: 's1-esit', yer: '~Billboard'}, {neden: 'Havada yazı yok', kod: '" +Billboard', ad: 's1-virgul', yer: '~Billboard'}, {neden: 'Havada yazı yok', ad: 's1-bozuk', yer: '~Label'},
        {neden: '55 tick', kod: 'yazi, *3 *,', yok: 'Billboard', ad: 's1-bos', yer: '~displayMorph'}, {neden: '55 tick', kod: 'yazi, *3 *,', ad: 's1-tick', yer: '~displayMorph'}, {neden: '55 tick', ad: 's1-kisa', yer: '~displayMorph'}, {neden: 'hâlâ duruyor', ad: 's1-uzun', yer: '~displayMorph'}, {neden: 'Yazı sabit', kod: 'Label:"[^"]*Billboard', ad: 's1-icinde', yer: '~Billboard'}, {neden: 'Yazı sabit', kod: 'billboard', ad: 's1-kucuk', yer: '~Label'}, {neden: 'Yazı sabit', ad: 's1-kart', yer: '~Label', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-bos'},
      durum: [
        {hata: null, kod: 'displayMorph\\([^\\n]*"p"', ad: 's2-tirnak', yer: '~displayMorph'}, {hata: null, kod: 'displayMorph\\([^\\n]*getName', ad: 's2-adi', yer: '~displayMorph'}, {hata: null, neden: 'bir sayı bekliyordu', kod: '3\\.5, *0, *0, *p *\\)', ad: 's2-menzilsiz', yer: '~displayMorph', yazi: 'Sıra: yön, eğim, menzil, oyuncu'}, {hata: null, neden: 'bir sayı bekliyordu', ad: 's2-yonsuz', yer: '~displayMorph', yazi: 'Sıra: yön, eğim, menzil, oyuncu'},
        {neden: '^Senin ekranında 3', kod: 'displayMorph\\([^\\n]*null', ad: 's2-null', yer: '~displayMorph'}, {neden: '^Senin ekranında 3', kod: 'displayMorph\\([^\\n]*getSubject', ad: 's2-hepsana', yer: '~displayMorph'}, {neden: '^Senin ekranında 3', kod: '3\\.5, *[\\d, ]+\\)', ad: 's2-eksik', yer: '~displayMorph', iyi: true}, {neden: '^Senin ekranında 3', kod: '66 *[+-]|\\+\\+|\\+=', ad: 's2-kaydir', yer: '~displayMorph'}, {neden: '^Senin ekranında 3', ad: 's2-bos', yer: '~displayMorph'},
        {neden: '^Senin ekranında 0', ad: 's2-dar', yer: '~displayMorph'}, {neden: 'hiçbir şey', ad: 's2-yalnizsen', yer: '~displayMorph', iyi: true}, {neden: 'şunu görüyor', ad: 's2-if', yer: '~displayMorph'},
      ],
    },
    3: {soru: ['s3-dogru', 's3-figur', 's3-yorar'], ipucu: ['s3-ipucu']},
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos'},
      durum: [
        {hata: null, neden: '"c2" is not defined', ad: 's4-c2', yer: '~tabela(c2)'}, {hata: null, neden: 'StackOverflow', ad: 's4-kendi', yer: '~displayMorph'}, {neden: 'kez çağrıldı', kod: '\\bfor *\\(|\\bwhile *\\(', ad: 's4-for', yer: '~displayMorph'}, {neden: 'displayMorph 0 kez', ad: 's4-cagirmadi', yer: '~function main'}, {neden: 'kez çağrıldı', kod: 'yazi, *(?:1200|60 *\\* *20|20 *\\* *60) *,', ad: 's4-tekrar', yer: '~scheduleScript', iyi: true}, {neden: 'kez çağrıldı', kod: 'yazi, *2 *,[\\s\\S]*scheduleScript\\( *0', ad: 's4-bos', yer: '~scheduleScript'}, {neden: 'kez çağrıldı', ad: 's4-seyrek', yer: '~scheduleScript'},
        {neden: '0 tabela', kod: 'yazi, *60 *,', ad: 's4-saniye', yer: '~displayMorph'}, {neden: '0 tabela', ad: 's4-kisa', yer: '~displayMorph', iyi: true}, {neden: 'hâlâ orada', kod: 'scheduleScript', ad: 's4-uzunara', yer: '~scheduleScript'}, {neden: 'hâlâ orada', ad: 's4-ms', yer: '~displayMorph'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos'},
      durum: [
        {hata: null, neden: '"kale_yazi" is not defined', ad: 's5-tirnak', yer: '~kale_yazi', yazi: 'Satırın adı bir yazıdır: "kale_yazi"'}, {neden: '^Bölgeye girince ekranda 0', kod: '! *st\\.has[^\\n]*\\) *\\{?\\s*return', ad: 's5-ters', yer: '~has('}, {neden: '^Bölgeye girince ekranda 0', kod: 'set(?:Number|String)[\\s\\S]*\\.has\\(', ad: 's5-sonra', yer: '~has('}, {neden: '^Bölgeye girince ekranda 0', kod: 'function main[\\s\\S]*displayMorph', ad: 's5-main', yer: '~displayMorph'}, {neden: '^Bölgeye girince ekranda 0', yok: 'displayMorph|set(?:Number|String)|\\.has\\(', ad: 's5-bos', yer: '~function girdi'}, {neden: '^Bölgeye girince ekranda 0', yok: 'displayMorph', ad: 's5-gosterme', yer: '~function girdi', iyi: true}, {neden: '^Bölgeye girince ekranda 0', ad: 's5-kisa', yer: '~displayMorph'},
        {neden: 'Ece\'nin ekranına', ad: 's5-herkes', yer: '~displayMorph', iyi: true}, {neden: 'kapının üstünde değil', ad: 's5-yer', yer: '~displayMorph', yazi: 'Yazının yeri: 0.5, 66.5, 3.5'}, {neden: '^Üst üste üç', yok: '\\.has\\(', kod: 'set(?:Number|String)', ad: 's5-bekcisiz', yer: '~setNumber', iyi: true}, {neden: '^Üst üste üç', yok: '\\.has\\(', ad: 's5-yalniz', yer: '~displayMorph', iyi: true}, {neden: '^Üst üste üç', yok: 'set(?:Number|String)', ad: 's5-yazmadi', yer: '~has(', iyi: true}, {neden: '^Üst üste üç', yok: 'return', ad: 's5-bosif', yer: '~has('}, {neden: '^Üst üste üç', ad: 's5-baskaad', yer: '~has('},
        {neden: 'yazı gelmedi', yok: 'setExpiry', ad: 's5-suresiz', yer: '~setNumber', iyi: true}, {neden: 'yazı gelmedi', ad: 's5-tick', yer: '~setExpiry'}, {neden: 'yazı hâlâ orada', ad: 's5-uzun', yer: '~displayMorph'},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos'},
      durum: [
        {hata: null, neden: 'bilgi ister', ad: 's6-nesne', yer: '~scheduleScript', yazi: 'Üç sayı ayrı ayrı: yer.x, yer.y, yer.z'}, {hata: null, neden: 'is not defined', ad: 's6-icerde', yer: '~scheduleScript'}, {neden: '^On tick sonra', ad: 's6-oynatmadi', yer: '~setGameMode(3)'}, {neden: 'sırasında mod 0', kod: 'setGameMode\\( *3', yok: 'scheduleScript', ad: 's6-hemen', yer: '~playScene', iyi: true}, {neden: 'sırasında mod 0', kod: 'scheduleScript[\\s\\S]*setGameMode\\( *3', ad: 's6-sonizle', yer: '~setGameMode(3)'}, {neden: 'sırasında mod 0', kod: 'setGameMode\\( *3', ad: 's6-erken', yer: '~scheduleScript'},
        {neden: 'sırasında mod 0', yok: 'setGameMode', kod: 'scheduleScript', ad: 's6-modsuz', yer: '~playScene', iyi: true}, {neden: 'sırasında mod 0', kod: 'scheduleScript', ad: 's6-izle', yer: '~playScene'}, {neden: 'sırasında mod 0', ad: 's6-bos', yer: '~playScene'},
        {neden: '^Oyuncu 3\\.5', kod: 'scheduleScript[\\s\\S]*getPosition', ad: 's6-icsakla', yer: '~getPosition'}, {neden: '^Oyuncu 3\\.5', kod: 'playScene[\\s\\S]*getPosition', ad: 's6-yersonra', yer: '~getPosition'}, {neden: '^Oyuncu 3\\.5', yok: 'scheduleScript', ad: 's6-topla', yer: '~playScene', iyi: true}, {neden: '^Oyuncu 3\\.5', kod: 'SURE *\\*|scheduleScript\\( *\\d{4,}', ad: 's6-gec', yer: '~scheduleScript'}, {neden: '^Oyuncu 3\\.5', yok: 'setPosition', ad: 's6-yersiz', yer: '~setRotations', iyi: true}, {neden: '^Oyuncu 3\\.5', kod: 'scheduleScript\\( *(?:SURE|\\d+) *,', ad: 's6-tam', yer: '~scheduleScript'}, {neden: '^Oyuncu 3\\.5', ad: 's6-elle', yer: '~setPosition'},
        {neden: '^Bakışı', yok: 'setRotations', ad: 's6-yonsuz', yer: '~setPosition', iyi: true}, {neden: '^Bakışı', ad: 's6-karisik', yer: '~setRotations'}, {neden: 'şimdi modu 3', kod: 'setGameMode\\( *3[\\s\\S]*getGameMode', ad: 's6-kipsonra', yer: '~getGameMode'}, {neden: 'şimdi modu 3', ad: 's6-modkaldi', yer: '~scheduleScript', iyi: true}, {neden: '^Yaratıcı', ad: 's6-sabit', yer: '~setGameMode(0', iyi: true},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2', 's7-ipucu3'], goster: 's7-goster', tani: {degismedi: 's7-bos'},
      durum: [
        {hata: null, neden: 'satırda hata', kod: 'bitir\\( *c2? *\\)', ad: 's7-girdic', yer: '~bitir(c)'}, {hata: null, neden: '\\bp is not defined|"p" is not defined', ad: 's7-girdip', yer: '~function girdi'}, {hata: null, neden: 'Invalid JSON', kod: '(?:reset|clear)\\([\\s\\S]*JSON\\.parse', ad: 's7-once', yer: '~st.reset'}, {hata: null, neden: 'Invalid JSON', kod: 'setString\\( *"sahne" *, *"" *\\)', ad: 's7-bossil', yer: '~setString("sahne", "")', yazi: 'Satırı silen emir: st.reset("sahne");'}, {hata: null, neden: 'Invalid JSON', ad: 's7-baksiz', yer: '~JSON.parse', iyi: true},
        {neden: '^Birinci seferde', ad: 's7-parantez', yer: '~isSneaking'}, {neden: '^Sahne bitti', kod: '&&', ad: 's7-ve', yer: '~&&'}, {neden: '^Sahne bitti', ad: 's7-ters', yer: '~has("sahne")'}, {neden: '^Sahne geçildi', ad: 's7-ayri', yer: '~isSneaking'}, {neden: '^İkinci seferde', yok: 'stopScene|reset|isSneaking|bitir\\(c', ad: 's7-bos', yer: '~function bitir'}, {neden: '^İkinci seferde', yok: 'stopScene|reset', ad: 's7-kapanis', yer: '~function bitir'}, {neden: '^İkinci seferde', ad: 's7-silmedi', yer: '~JSON.parse', iyi: true},
        {neden: 'eğildi ama', yok: 'isSneaking', ad: 's7-egilmedi', yer: '~kalan <= 0', iyi: true}, {neden: 'eğildi ama', ad: 's7-durdurmadi', yer: '~JSON.parse', iyi: true}, {neden: 'geri çekildi', ad: 's7-cekildi', yer: '~function bitir'}, {neden: '^Yeniden girdi', kod: 'girdi\\(c\\)\\s*\\{\\s*main', ad: 's7-maingirdi', yer: '~main(c);'}, {neden: '^Yeniden girdi', ad: 's7-girdisiz', yer: '~function girdi', iyi: true},
      ],
    },
    8: {
      dogru: ['s8-dogru'], ipucu: ['s8-ipucu', 's8-ipucu2'], goster: 's8-goster', tani: {degismedi: 's8-bos'},
      durum: [
        {hata: null, neden: '"d[xz]" is not defined', ad: 's8-dx', yer: '~atan2'}, {hata: null, neden: 'boş \\(undefined\\)', ad: 's8-donus', yer: '~atan2'}, {hata: null, neden: '"NaN"', ad: 's8-konum', yer: '~atan2', yazi: 'Yer ayrı alınır: var k = p.getPosition();'}, {neden: '^Figür görünmüyor', ad: 's8-ayni', yer: '~scheduleScript'},
        {neden: '^Oyuncu [\\d.-]+, [\\d.-]+ nok', kod: 'return 0;[\\s\\S]*\\b(?:for|while)\\b', ad: 's8-yonsuz', yer: '~return 0', iyi: true}, {neden: '^Oyuncu [\\d.-]+, [\\d.-]+ nok', kod: 'return 0;', ad: 's8-bos', yer: '~return 0'}, {neden: '^Oyuncu [\\d.-]+, [\\d.-]+ nok', yok: '180', ad: 's8-derece', yer: '~atan2'}, {neden: '^Oyuncu [\\d.-]+, [\\d.-]+ nok', kod: 'atan2\\([^,]*z', ad: 's8-yerdegis', yer: '~atan2'}, {neden: '^Oyuncu [\\d.-]+, [\\d.-]+ nok', kod: 'z *- *[\\w.()]+z\\b', ad: 's8-tersok', yer: '~atan2'}, {neden: '^Oyuncu [\\d.-]+, [\\d.-]+ nok', yok: '- *z\\b', ad: 's8-yersiz', yer: '~atan2'},
        {neden: '^Oyuncu [\\d.-]+, [\\d.-]+ nok', kod: 'atan2\\( *\\(?[^-,(][^,]*,', ad: 's8-isaret', yer: '~atan2'}, {neden: '^Oyuncu [\\d.-]+, [\\d.-]+ nok', ad: 's8-duzeksi', yer: '~atan2', yazi: 'Eksi, parantezin önünde: -(k.x - x)'}, {neden: '^Oyuncu öbür yana[\\s\\S]*999', ad: 's8-hemen', yer: '~displayMorph'}, {neden: '^Oyuncu öbür yana', kod: '\\bfor\\b|\\bwhile\\b', ad: 's8-birkez', yer: '~yon(X'}, {neden: '^Oyuncu öbür yana', ad: 's8-tek', yer: '~displayMorph', iyi: true},
        {neden: '^Beş saniyelik', ad: 's8-sik', yer: '~scheduleScript'}, {neden: '^100 tick doldu', ad: 's8-uzun', yer: '~displayMorph'}, {neden: 'tickte figür yok', kod: '\\* *(?!5\\b)\\d+ *,', ad: 's8-seyrek', yer: '~scheduleScript'}, {neden: 'tickte figür yok', kod: 'bey, *[0-4] *,', ad: 's8-pay', yer: '~displayMorph'}, {neden: 'tickte figür yok', ad: 's8-az', yer: '~for (', iyi: true},
      ],
    },
    9: {dogru: ['s9-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Bitirme kararı orada veriliyor. Süre dolduysa, ya da eğildiyse bitir.'], i: [['@0:karar', 'isaret', AT(B7, BIT7)]]},
    'dokun-yakin': {c: ['Doğru fonksiyondasın. Peki bitirme kararı hangi satırda veriliyor?'], i: [['@0:karar', 'odak', [NO(B7, 'if (!p ||'), NO(B7, BIT7), NO(B7, 'else bekci')]]]},
    'dokun-uzak': {c: ['Orası değil. Bekçi fonksiyonunun içine bak, sahneyi bitiren satırı ara.'], i: [['@0:bekçi', 'odak', [NO(B7, 'function bekci'), NO(B7, BIT7)]]]},
    // ---- 1. Yazı ----
    's1-dogru': {c: ['Üç saniye durdu, sonra kendi kendine silindi. Arkadan gelen de düz okur!'], i: [KUT]},
    's1-bos': {c: ['Yazı yine göz açıp kapayana kadar gitti. Üç saniye kaç tick eder?'], i: [...YERI_(), OY_('@0:yazı')]},
    's1-tick': {c: ['Artık bakana dönüyor. Ama üç tick, göz kırpmak kadar. Üç saniyeyi yirmiyle çarp.'], i: YERI_()},
    's1-kisa': {c: ['Yazı erken gitti. Bir saniye yirmi tick. Üç saniye ne eder?'], i: YERI_()},
    's1-uzun': {c: ['Yazı gitmek bilmiyor. Bu sayı milisaniye değil, tick. Üç saniye altmış tick eder.'], i: YERI_()},
    's1-kart': {c: ['Süre tamam! Yazı hâlâ sabit duruyor, arkadan ters okunur. Dönme ayarını da ekle.'], i: YERI_()},
    's1-kucuk': {c: ['Ayar içeride, ama Mappet onu tanımadı. Adını görevdekiyle harfi harfine karşılaştır.'], i: [...YERI_(), GOR('@0:adını')]},
    's1-virgul': {c: ['Yazı hiç çıkmadı, metin bozuldu. İki ayarın arasına bir virgül koy.'], i: YERI_()},
    's1-esit': {c: ['Yazı hiç çıkmadı. Bu metinde ad ile değerin arasına eşittir değil, iki nokta konur.'], i: YERI_()},
    's1-bozuk': {c: ['Yazı hiç çıkmadı, metin bozuk. Tırnakları ve süslü ayraçları tek tek say.'], i: YERI_()},
    's1-disarida': {c: ['Dönme ayarı süslü ayracın dışında kalmış. İçeri al, kapanan ayraçtan önce dursun.'], i: YERI_()},
    's1-icinde': {c: ['Ayarı yazının içine koydun, artık havada o da okunuyor. Kapanan tırnaktan sonraya al.'], i: YERI_()},
    's1-saniyeyazi': {c: ['Süre bir yazı değil, sayı olacak. Tırnakları kaldır, kaç tick olduğunu yaz.'], i: YERI_()},
    's1-ipucu': {c: ['Zil notunda iki şeyi değiştirmiştim. Biri süreydi, öteki ayçiçeği ayarı.'], i: [['@0:süreydi', 'fare', AT(B1, '3, 0.5')], ['@0:öteki', 'fare', AT(B1, 'Label')]]},
    's1-ipucu2': {c: ['Süre üç kere yirmi. Ayar da, yazıdan sonra bir virgülle gelir.'], i: [['@0:ayar', 'etiket', 'gorev', 'Label:"...",Billboard:1b}', 'sari', '@0+900']]},
    's1-goster': {gosteri: true, kod: B1, ortam: O(), duzen: 'esit', c: [['Dönme ayarını ekliyorum, süreyi altmış yapıyorum.', null, 0.2], ['Çalıştırdım. Bir, iki, üç, gitti!', null, 0.3]], i: [['@0:dönme', 'arasina', NO(B1, 'Label'), "}')", ',Billboard:1b'], ['@0:altmış', 'degistir', NO(B1, 'displayMorph'), 'yazi, 3,', 'yazi, 60,'], ...CAL('@1'), OY_('@1:bir')]},
    // ---- 2. Fısıltı ----
    's2-dogru': {c: ['Üç yazı var, ama ekranında yalnız seninki duruyor. Ece ile Kaan da kendi adını görüyor.'], i: [KUT]},
    's2-bos': {c: ['Üç ad da üst üste. Çünkü kısa hali herkese gösterir. Sona dört değer daha ekle.'], i: [...YERI_(), OY_('@0:üç')]},
    's2-null': {c: ['Boş değer, herkes görsün demek. Oraya yazının sahibini koy.'], i: YERI_()},
    's2-yonsuz': {c: ['Değerler sırasıyla okunur. Menzilden önce iki sayı daha var, dönüş ve eğim.'], i: YERI_()},
    's2-menzilsiz': {c: ['Bir değer eksik. Oyuncudan önce, kaç bloktan görüleceğini de yaz.'], i: YERI_()},
    's2-adi': {c: ['Adını değil, oyuncunun kendisini ver. O da bu fonksiyona gelen kutuda.'], i: YERI_()},
    's2-tirnak': {c: ['Tırnak içinde o yalnız bir harf. Kutunun kendisini vermek için tırnağı kaldır.'], i: YERI_()},
    's2-hepsana': {c: ['Üç yazı da sana geldi. Her turda sırası gelen oyuncuya gitsin.'], i: YERI_()},
    's2-eksik': {c: ['Az kaldı. En sona, yazıyı kimin göreceğini de ekle.'], i: YERI_()},
    's2-kaydir': {c: ['Yazılar ayrıldı, ama hâlâ üçünü de görüyorsun. Yerini değil, sahibini belirle.'], i: YERI_()},
    's2-dar': {c: ['Şimdi kimse göremiyor, menzil çok kısa. Altmış dört yeter, sona da oyuncuyu yaz.'], i: YERI_()},
    's2-yalnizsen': {c: ['Sen tamamsın! Ama Ece ile Kaan bomboş kapıya bakıyor. Döngü dursun, herkese kendi yazısı gitsin.'], i: YERI_()},
    's2-if': {c: ['Şimdi herkes aynı adı görüyor. Kimseyi eleme, her yazının sonuna sahibini yaz.'], i: YERI_()},
    's2-ipucu': {c: ['Ece’ye yolladığım notu hatırla. Yerden sonra duruş, menzil, bir de kim görsün.'], i: [['@0:yerden', 'fare', AT(B2, 'dunya.displayMorph')]]},
    's2-ipucu2': {c: ['Duruşa iki sıfır, menzile altmış dört. En sona da o turdaki oyuncu.'], i: [['@0:duruşa', 'etiket', 'gorev', '..., 0, 0, 64, p)', 'sari', '@0+900']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, duzen: 'esit', c: [['Yerden sonra duruş, menzil ve oyuncu.', null, 0.2], ['Çalıştırdım. Ekranımda yalnız ben varım!', null, 0.3]], i: [['@0:duruş', 'arasina', NO(B2, 'dunya.displayMorph'), ');', OZ], ...CAL('@1'), OY_('@1:ekranımda')]},
    // ---- 3. Görüntü mü ----
    's3-dogru': {c: ['Evet. Vuramazsın, tıklayamazsın, içinden geçersin. Beyimiz konuşacaksa, o zaman NPC gerekir.']},
    's3-figur': {c: ['Perdedeki aslan da yazı değildi. Her morph görüntü olabilir. Asıl fark, ona dokununca çıkar.']},
    's3-yorar': {c: ['Tam tersi. NPC her tick yaşar. Görüntü bir kez yollanır, çizmek oyuncunun ekranına kalır.']},
    's3-ipucu': {c: ['Perdedeki aslana mısır attın. Aynısını NPC’ye yapsan ne olurdu?']},
    // ---- 4. Tek mektup ----
    's4-dogru': {c: ['Bir mektup, bir dakika. Eskisi aynı sürede bin iki yüz tane yolluyordu!'], i: [KUT]},
    's4-bos': {c: ['Postacı hâlâ koşuyor, on saniyede iki yüz mektup. Tekrarı kaldır, süreyi uzat.'], i: YERI_()},
    's4-tekrar': {c: ['Süre doğru. Ama tekrar da duruyor, her tick bir dakikalık yeni tabela geliyor. Tekrarı sil.'], i: YERI_()},
    's4-seyrek': {c: ['Mektup azaldı, bitmedi. Hiç tekrar olmasın, tek gösterimin süresi bir dakika olsun.'], i: YERI_()},
    's4-saniye': {c: ['Altmış tick üç saniyedir. Bir dakika için, altmış saniyeyi yirmiyle çarp.'], i: YERI_()},
    's4-kisa': {c: ['Tekrar gitti, güzel. Şimdi süreyi tam bir dakikaya uzat.'], i: YERI_()},
    's4-ms': {c: ['Tabela bir dakikadan uzun duruyor. Altmış saniye, saniyede yirmi tick. İkisini çarp.'], i: YERI_()},
    's4-c2': {c: ['Tekrarı silerken bu satır kalmış. Onu da sil.'], i: YERI_()},
    's4-kendi': {c: ['Fonksiyon durmadan kendini çağırıyor. İçindeki o çağrıyı sil, bir kez göstermek yeter.'], i: YERI_()},
    's4-for': {c: ['Bütün mektuplar bir anda yola çıktı. Döngüye gerek yok, süreyi uzun yaz.'], i: YERI_()},
    's4-uzunara': {c: ['Bir dakika dolunca yenisi geliyor, tabela hiç gitmiyor. Tekrar satırlarını sil.'], i: YERI_()},
    's4-cagirmadi': {c: ['Tabelayı kuran fonksiyonu kimse çağırmıyor. main içindeki çağrı yerinde kalsın.'], i: YERI_()},
    's4-ipucu': {c: ['Yirmi tick bir saniye. Peki altmış saniye? Süre uzayınca, tekrar satırlarına da gerek kalmaz.'], i: [['@0:tekrar', 'fare', AT(B4, 'c.scheduleScript')]]},
    's4-ipucu2': {c: ['Süreye altmış çarpı yirmi yaz. Sonra bekletme satırını, içini ve kapanışını sil.'], i: [['@0:süreye', 'etiket', 'gorev', 'displayMorph(yazi, 60 * 20, ...)', 'sari', '@0+900']]},
    's4-goster': {gosteri: true, kod: B4, ortam: O({sira: 3}), duzen: 'esit', c: [['Süre altmış çarpı yirmi. Tekrar satırlarını siliyorum.', null, 0.2], ['Çalıştırdım. Tek çağrı, tam bir dakika.', null, 0.3]], i: [['@0', 'degistir', NO(B4, 'displayMorph'), 'yazi, 2,', 'yazi, 60 * 20,'], ['@0:tekrar', 'sec', NO(B4, 'c.scheduleScript'), NO(B4, 'c.scheduleScript') + 3], ['@0!', 'kod', C4], ...CAL('@1'), OY_('@1:tek')]},
    // ---- 5. Girene ad ----
    's5-dogru': {c: ['Kale kendini yalnız gelene tanıtıyor. Gir çık yapan da ekranı dolduramıyor!'], i: [KUT, ['@0:yapan', 'panelbas', 'yer/0']]},
    's5-bos': {c: ['Yazı hazır duruyor, ama hiç asılmadı. Bölgeye girince ekranda bir şey yok.'], i: YERI_()},
    's5-yalniz': {c: ['Yazı çıktı! Ama üç kez girince üst üste bindi. Kayıt varsa çık, yoksa kaydı yaz.'], i: YERI_()},
    's5-bekcisiz': {c: ['Kaydı yazıyorsun, ama kimse ona bakmıyor. En üste sor, varsa çık.'], i: YERI_()},
    's5-yazmadi': {c: ['Bekçi deftere bakıyor, ama kayıt yazan yok. Göstermeden önce kaydı da yaz.'], i: YERI_()},
    's5-bosif': {c: ['Kayıt var mı diye sordun, varsa ne yapacağını söylemedin. İçine return yaz.'], i: YERI_()},
    's5-baskaad': {c: ['Yazdığın kaydın adı ile sorduğun ad aynı mı? İkisini karşılaştır.'], i: YERI_()},
    's5-suresiz': {c: ['Bir kez çalıştı, bir daha hiç. Kayıt defterde kaldı. Üç saniye sonra kendi silinsin.'], i: YERI_()},
    's5-tick': {c: ['Kayıt çok geç siliniyor. Bu emrin süresi tick değil, saniye. Üç yaz.'], i: YERI_()},
    's5-herkes': {c: ['Sen girdin, Ece de gördü. Yazının sonuna yalnız gireni ekle.'], i: YERI_()},
    's5-ters': {c: ['Soru ters. Bekçi, kayıt yokken çıkıyor. Baştaki ünlemi kaldır.'], i: YERI_()},
    's5-sonra': {c: ['Bekçi, az önce yazdığın kaydı görüp çıktı. Soruyu kaydın üstüne taşı.'], i: YERI_()},
    's5-main': {c: ['Yazıyı main içine koydun. Bölge ise yalnız öteki fonksiyonu çağırır, oraya taşı.'], i: YERI_()},
    's5-gosterme': {c: ['Kayıt tamam. Şimdi yazıyı da göster, uzun haliyle.'], i: YERI_()},
    's5-kisa': {c: ['Yazı asıldı, ama görülmeden gitti. Süresi altmış tick olsun.'], i: YERI_()},
    's5-uzun': {c: ['Yazı fazla uzun kaldı. Altmış tick yeter, o da üç saniye eder.'], i: YERI_()},
    's5-yer': {c: ['Yazı çıktı, ama kapının üstünde değil. Yerini görevden aynen al.'], i: [...YERI_(), GOR('@0:yerini')]},
    's5-tirnak': {c: ['Satırın adı bir yazıdır. Tırnak içine al.'], i: YERI_()},
    's5-ipucu': {c: ['Bağıran bekçiyi hatırla. Kayıt varsa çık. Yoksa yaz, süresini ver, sonra göster.'], i: [['@0:kayıt', 'fare', AT(B5, SENIN)]]},
    's5-ipucu2': {c: ['İlk satır şu. Ardından iki kayıt satırı, en sona da gösterme gelir.'], i: [['@0:ilk', 'etiket', 'gorev', BAK5, 'sari', '@0+900']]},
    's5-goster': {gosteri: true, kod: B5, ortam: {...O5, konum: [0.5, 0.5], sira: 2}, duzen: 'esit', c: [['Kayıt varsa çık.', null, 0.2], ['Yoksa yaz, süresini üç saniye yap.', null, 0.2], ['Sonra yazıyı, yalnız girene göster.', null, 0.2], ['Çerçevenin içindeyim, çalıştırıyorum. İşte kalenin adı!', null, 0.9]], i: [['@0:varsa', 'degistir', NO(B5, SENIN), SENIN, BAK5], ['@1', 'ekle', NO(B5, SENIN), `\n${IK}${YAZ5}\n${IK}${SUR5()}`], ['@2', 'ekle', NO(B5, SENIN) + 3, `\n${IK}${AS5()}`], ...CAL('@3:çalıştırıyorum'), OY_('@3:işte')]},
    // ---- 6. Kamera ----
    's6-dogru': {c: ['Uçtu, döndü, koltuğuna oturdu! Yeri, yönü, modu, hepsi eskisi gibi.'], i: [KUT]},
    's6-bos': {c: ['Tur bitti, oyuncu bambaşka yerde kaldı. Üstelik uçarken vurulabilir. Biletini sakla, izleyici moduna al.'], i: [...YERI_(), OY_('@0:oyuncu')]},
    's6-modsuz': {c: ['Yeri ve yönü döndü! Yalnız uçarken hayatta kalma modundaydı, vurulabilir. Modu da sakla, izleyiciye al.'], i: YERI_()},
    's6-izle': {c: ['Modu sakladın, ama değiştirmedin. Oynatmadan önce izleyici moduna al, yani üç.'], i: YERI_()},
    's6-hemen': {c: ['Bilettekileri hemen geri verdin, tur daha yeni başlamıştı. Geri verme işi, süre dolana kadar beklesin.'], i: YERI_()},
    's6-erken': {c: ['Geri verme işi tur bitmeden çalıştı. Sahnenin süresini bekle, üstüne iki tick koy.'], i: YERI_()},
    's6-sonizle': {c: ['İzleyici moduna tur bittikten sonra aldın. Onu oynatmanın üstüne taşı, burada eski modu geri ver.'], i: YERI_()},
    's6-oynatmadi': {c: ['Bilet hazır, film yok. Oynatma satırı kaybolmuş, geri koy.'], i: YERI_()},
    's6-topla': {c: ['Hazırladın, oynattın. Şimdi süre dolunca toplayan işi de kur.'], i: YERI_()},
    's6-gec': {c: ['Oyuncu havada bekliyor, geri dönüş çok uzakta. Bu süre zaten tick, saniye gibi çarpma.'], i: YERI_()},
    's6-tam': {c: ['Az kaldı. Son kare, geri verdiğin yerin üstüne yazıyor. Süreye iki tick ekle.'], i: YERI_()},
    's6-yersiz': {c: ['Yönü ve modu döndü, yeri dönmedi. Onu da geri ver.'], i: YERI_()},
    's6-elle': {c: ['Oyuncu her zaman orada durmaz. Yeri elle yazma, sakladığın kutudan ver.'], i: YERI_()},
    's6-icsakla': {c: ['Bileti tur bittikten sonra yazdın, artık havadaki yeri saklıyor. Üç kutuyu en üste taşı.'], i: YERI_()},
    's6-yersonra': {c: ['Bileti kamera kalktıktan sonra yazdın. Üç kutuyu oynatmanın üstüne al.'], i: YERI_()},
    's6-yonsuz': {c: ['Yeri tamam. Ama kameranın son baktığı yöne dönük kaldı. Yönünü de sakla, geri ver.'], i: YERI_()},
    's6-karisik': {c: ['Yön döndü, ama sayılar karışık. Sırası eğim, dönüş, kafa. Yani x, y, z.'].map((x) => [x, x.replace('x, y, z', 'iks, ye, ze')]), i: YERI_()},
    's6-modkaldi': {c: ['Yerine döndü, ama hâlâ izleyici, hiçbir şeye dokunamaz. Eski modunu da geri ver.'], i: YERI_()},
    's6-kipsonra': {c: ['Modu değiştirdikten sonra sakladın, yani üçü sakladın. O satırı yukarı taşı.'], i: YERI_()},
    's6-sabit': {c: ['Hayatta kalan oyuncu tamam. Ama yaratıcı olan, modunu kaybetti. Sıfır yazma, eskisini sakla.'], i: YERI_()},
    's6-nesne': {c: ['Bu emir tek kutu değil, üç ayrı sayı ister. Kutunun içinden birer birer ver.'], i: YERI_()},
    's6-icerde': {c: ['Süre doldu, ama aradığı kutu yukarıda yok. Adları karşılaştır, eksik olanı sakla.'], i: YERI_()},
    's6-ipucu': {c: ['Üç iş var. Hazırla, oynat, topla. Hazırlarken üç kutu, bir de izleyici modu.'], i: [['@0:hazırla', 'fare', AT(B6, 'getSubject')], ['@0:oynat', 'fare', AT(B6, OYNAT)]]},
    's6-ipucu2': {c: ['Yönü ve modu alan emirler şunlar. Toplarken de, üçünün set ile başlayanını yaz.'], i: [['@0:yönü', 'etiket', 'gorev', 'p.getRotations()   p.getGameMode()', 'sari', '@0+900']]},
    's6-goster': {gosteri: true, kod: B6, ortam: {...O6, sira: 2}, duzen: 'esit', c: [['Yerini, yönünü, modunu saklıyorum. Sonra izleyici modu.', null, 0.2], ['Süre dolunca üçünü de geri veriyorum.', null, 0.2], ['Oynatıyorum. Surların üstünden, kapının ardından geçtim.', null, 1.8], ['Bak, yine aynı koltuktayım!', null, 0.5]], i: [['@0:yerini', 'ekle', NO(B6, 'getSubject'), IC([YER, YON, KIP]).join('\n')], ['@0:izleyici', 'ekle', NO(B6, 'getSubject') + 4, IK + IZLE], ['@1', 'ekle', NO(B6, OYNAT) + 4, IC(['', ...KAP(BEKLE('SURE + 2'), YERI, YONU, KIPI)]).join('\n')], ...CAL('@2'), OY_('@2:surların')]},
    // ---- 7. Vestiyer ----
    's7-dogru': {c: ['Süre dolsa da, eğilse de, oyundan çıksa da hep aynı kapıdan geçiyor. Bu profesyonel işi!'], i: [KUT]},
    's7-bos': {c: ['Tur bir kez oynadı, ikincisinde başlamadı. Çünkü kayıt silinmedi. Kapanıştan başla.'], i: YERI_()},
    's7-kapanis': {c: ['Orası tamam. Kapanış ise hâlâ ilk haliyle. Kayıt yoksa dönsün, varsa sahneyi durdursun, kaydı silsin.'], i: YERI_()},
    's7-silmedi': {c: ['Tur ikinci kez başlamadı, fiş yırtılmamış. Okuduktan sonra kaydı sil.'], i: YERI_()},
    's7-baksiz': {c: ['Kayıt yokken de okumaya kalktı, bozuk metin buldu. En üste sor, kayıt yoksa dön.'], i: YERI_()},
    's7-once': {c: ['Fişi yırttın, sonra montu istedin. Eski hali oku, kaydı ondan sonra sil.'], i: YERI_()},
    's7-durdurmadi': {c: ['Oyuncu eğildi, kapanış da çalıştı. Ama kamera uçmayı bırakmadı. Sahneyi durduran emri ekle.'], i: YERI_()},
    's7-egilmedi': {c: ['Oyuncu eğildi, bekçi fark etmedi. Süre dolduysa ya da eğildiyse diye sor.'], i: YERI_()},
    's7-parantez': {c: ['Tur başlamadan bitti. Eğildi mi emrinin sonunda iki parantez olmalı, yoksa cevap hep evet.'], i: YERI_()},
    's7-ve': {c: ['Şimdi ikisi birden olmadan bitmiyor. Biri yetsin istiyorsun, ve yerine ya da koy.'], i: YERI_()},
    's7-ters': {c: ['Kapanış, kayıt varken dönüp gidiyor. Sorunun başına bir ünlem koy.'], i: YERI_()},
    's7-ayri': {c: ['Eğilince kamera durdu, ama oyuncu havada kaldı. Kendin toplama, işi kapanışa ver.'], i: YERI_()},
    's7-cekildi': {c: ['Oyuncu yürüyüp gitmişti, kapanış onu geri çekti. İkinci kez çağrılırsa hiçbir şey yapmasın.'], i: YERI_()},
    's7-bossil': {c: ['Fişi yırtmadın, üstünü sildin. Kayıt hâlâ var sayılıyor, onu tümden kaldır.'], i: YERI_()},
    's7-girdisiz': {c: ['Çıkıp giren oyuncu izleyici modunda, havada kaldı. Girişte de aynı kapanışı çağır.'], i: YERI_()},
    's7-girdip': {c: ['Bu fonksiyonda öyle bir kutu yok. Giren oyuncuyu olaydan al.'], i: YERI_()},
    's7-girdic': {c: ['Kapanış oyuncuyu bekler, sen ona olayın tamamını verdin. İçinden oyuncuyu al.'], i: YERI_()},
    's7-maingirdi': {c: ['Bu, turu baştan başlatmaya çalışır. Sen yarım kalanı bitir.'], i: YERI_()},
    's7-ipucu': {c: ['Montu hatırla. Fiş yoksa dön, montu al, fişi yırt. Burada bir de kamerayı durdur.'], i: [['@0:fiş', 'fare', AT(B7, 'JSON.parse')]]},
    's7-ipucu2': {c: ['Kapanışa giren üç satır şunlar. Soru en üstte, öteki ikisi okuduktan sonra.'], i: [['@0:üç', 'etiket', 'gorev', 'st.has("sahne")   st.reset("sahne")   p.stopScene()', 'sari', '@0+900']]},
    's7-ipucu3': {c: ['Bekçiye, ya da eğildiyse diye ekle. Girişe de tek satır yeter, giren oyuncuyu kapanışa ver.'], i: [['@0:bekçiye', 'fare', AT(B7, 'kalan <= 0')], ['@0:tek', 'etiket', 'gorev', GIR7, 'sari', '@0+900']]},
    's7-goster': {gosteri: true, kod: B7, ortam: {...O7K, sira: 3}, duzen: 'esit', c: [['Kapanış. Kayıt yoksa dön.', null, 0.2], ['Okuduktan sonra kaydı sil, sahneyi durdur.', null, 0.2], ['Bekçi, eğilene de baksın.', null, 0.2], ['Giren oyuncu da aynı kapanıştan geçsin.', null, 0.2], ['Oynatıyorum, eğiliyorum. Tur bitti, yerimdeyim!', null, 0.3]], i: [
      ['@0:kayıt', 'ekle', NO(B7, ST), `\n${IK}${YOK7}\n`], ['@1', 'ekle', NO(B7, ESKI7) + 4, IC([SIL7, DUR7]).join('\n')], ['@2:eğilene', 'degistir', NO(C7, EGIL7), 'kalan <= 0', 'kalan <= 0 || p.isSneaking()'], ['@3:giren', 'ekle', NO(C7, 'function girdi') + 1, IK + GIR7], ...CAL('@4'), ['@4:eğiliyorum', 'panelbas', 'ayar/egil'], OY_('@4:tur'),
    ]},
    // ---- 8. Gözü üstünde ----
    's8-dogru': {c: ['Kale beyi gözünü senden ayırmıyor! İstersen bir daha çalıştırıp yürü, peşinden dönecek.'], i: [KUT, ['@0:çalıştırıp', 'fare', 'calistir'], ['@0:yürü', 'fare', 'panel:yer/0']]},
    's8-bos': {c: ['Bey duvara bakıyor, yönü hep sıfır. Yön fonksiyonunda, oyuncuya giden oku hesapla.'], i: [...YERI_(), OY_('@0:bey')]},
    's8-yonsuz': {c: ['Yenileme çalışıyor! Yönü ise hep sıfır. Şimdi açıyı hesapla.'], i: YERI_()},
    's8-tek': {c: ['Sana baktı! Ama yürüyünce eski yerine bakıyor. Beş tickte bir yeniden göster.'], i: YERI_()},
    's8-isaret': {c: ['Bey hep öbür yana dönüyor. Yana olan farkın başına bir eksi koy.'], i: YERI_()},
    's8-duzeksi': {c: ['Eksi, farkın tamamının önünde olmalı. Farkı parantez içine al.'], i: YERI_()},
    's8-derece': {c: ['Açı doğru, birimi yanlış. Dereceye çevir, yüz seksenle çarp, pi sayısına böl.'], i: YERI_()},
    's8-yersiz': {c: ['Oyuncunun yerini aldın, beyin yerini çıkarmadın. Ok, iki yerin farkıdır.'], i: YERI_()},
    's8-yerdegis': {c: ['İki sayının yeri karışmış. Yana olan fark başa, öteki sona gelir.'], i: YERI_()},
    's8-tersok': {c: ['Bey sana sırtını dönmüş. Ok ondan sana gitsin. Yani oyuncunun yeri eksi beyin yeri.'], i: YERI_()},
    's8-dx': {c: ['Bu adda bir kutu açmadın. Farkı bir kutuya koy, ya da doğrudan yerine yaz.'], i: YERI_()},
    's8-donus': {c: ['Açıyı hesapladın, geri vermedin. O satırın başına return koy.'], i: YERI_()},
    's8-konum': {c: ['Oyuncunun kendisinde bu sayılar yok, yerinin içinde var. Yerini alıp bir kutuya koy.'], i: YERI_()},
    's8-ayni': {c: ['Yirmi gösterim de aynı anda oldu. Bekleme, döngünün sayısıyla artsın.'], i: YERI_()},
    's8-hemen': {c: ['Döngü hepsini aynı tickte gösterdi, sonra bitti. Her biri sırasını beklesin.'], i: YERI_()},
    's8-birkez': {c: ['Yenileniyor, ama açı bir kez hesaplanmış. Açıyı her gösterimde yeniden sor.'], i: YERI_()},
    's8-sik': {c: ['Fazla mektup gidiyor. Yirmi gösterim, beş tickte bir. O kadarı yeter.'], i: YERI_()},
    's8-uzun': {c: ['Her gösterim çok uzun kalıyor, eski beyler üst üste duruyor. Yedi tick yeter.'], i: YERI_()},
    's8-seyrek': {c: ['Arada bey kayboluyor, çok seyrek yenileniyor. Beş tickte bir olsun.'], i: YERI_()},
    's8-pay': {c: ['Bey yanıp sönüyor. Eskisi, yenisi gelmeden gidiyor. Yedi tick kalsın.'], i: YERI_()},
    's8-az': {c: ['Bey yarı yolda kayboldu. Yüz tick için, beş tickte bir kaç gösterim gerekir?'], i: YERI_()},
    's8-ipucu': {c: ['İki parça var. Yön fonksiyonu muhafızdaki hesabı döndürsün. Gösterme satırı da döngünün içinde beklesin.'], i: [['@0:yön', 'fare', AT(B8, 'return 0')], ['@0:gösterme', 'fare', AT(B8, 'c.getWorld()')]]},
    's8-ipucu2': {c: ['Hesap şu. Döngüde bekleme, sayının beş katı. Süre de yedi.'], i: [['@0:hesap', 'etiket', 'gorev', 'Math.atan2(-(k.x - x), k.z - z) * 180 / Math.PI', 'sari', '@0+900']]},
    's8-goster': {gosteri: true, kod: B8, ortam: {...O8, sira: 3}, duzen: 'esit', c: [['Yerimi alıyorum, oku açıya çeviriyorum.', null, 0.2], ['Gösterme satırı döngüye giriyor. Beş tickte bir, yedişer tick.', null, 0.2], ['Çalıştırdım, yürüyorum. Gözü hep bende!', null, 0.3]], i: [['@0', 'degistir', NO(B8, 'return 0;'), 'return 0;', `${KON}\n\n${IK}${ACI()}`], ['@1', 'fare', `${NO(C8, 'var bey') + 2}:c.getWorld()`], ['@1:döngüye', 'kod', C8], ['@1:beş', 'fare', AT(C8, 'i * 5')], ['@1:yedişer', 'fare', AT(C8, 'bey, 7')], ...CAL('@2'), ['@2:yürüyorum', 'panelbas', 'yer/0'], OY_('@2:gözü')]},
    's9-dogru': {c: ['Artık kendi kalen de kendini tanıtıyor, misafirini gezdirip yerine bırakıyor. Eline sağlık!'], i: [['@0', 'kutla', 'gorev']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: DENE,
}));
