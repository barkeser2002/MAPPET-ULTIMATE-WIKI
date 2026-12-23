// 117. ders: dış servise bağlan. Kapıdan izin, cevap sonra gelir, kötü haber de cevaptır, defterden ver, boss duyurusu. Benzetme: kapı görevlisi, postacı ve not, dört zarf, tek ağ, fırıncının rafı. Gösterilerin örneği: kasabanın hava durumu. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const TEK = (h) => new RegExp(`(?<![\\p{L}\\p{N}_])${h}(?![\\p{L}\\p{N}_])`, 'gu');
const SOZ = [['application json', 'aplikeyşın ceyson'], ['JSON parse', 'ceyson pars'], ['JSON', 'ceyson'], ['undefined', 'andifaynd'], ['McLib', 'mek lib'], ['https', 'heteteepees'], ['stringify', 'stringifay'], ['try', 'tıray'], ['catch', 'keç'], ['main', 'meyn'], ['return', 'ritörn'], ['if', 'if'], ['odul', 'ödül'], ['c', 'ce'], ['tick', 'tik'], ['c2', 'ce iki'], ['st', 'es te'], ['false', 'fols'], ['gunun_odulu', 'günün ödülü'], ['warning', 'vorning'],  ['content', 'kontent']].map(([a, b]) => [TEK(a), b]);
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'];
/** Cevabı bir fonksiyona alan istek */
const IST = (bas, ...ic) => [`${bas}function (cevap, c2)`, '{', ...IC(ic), '});'], SITE = 'https://kasaba.example.com/', GET = (...ic) => IST(`c.httpGet("${SITE}odul.json", `, ...ic), GETA = (...ic) => IST('c.httpGet(ADRES, ', ...ic);
const ODUL = '"§aGünün ödülü: §f"', ACO = 'JSON.parse(cevap.getBody()).odul', FIRLAT = 'if (!cevap.isOk()) throw cevap.getError() || cevap.getStatus();', LOG = (m, d = 'warning') => `mappet.getLogger().${d}(${m});`, GUNLUK = LOG('"Günün ödülü alınamadı: " + e'), OGREN = 'p.send("§eÖdül bugün öğrenilemedi.");', KIM = 'var p = c2.getSubject();';
// 2: cevap sonra gelir
const YAZ2 = (c) => `${c}.getSubject().send(${ODUL} + odul);`, AL2 = `var odul = ${ACO};`, B2 = F('main(c)', 'var odul;', '', ...GET(`odul = ${ACO};`), '', YAZ2('c')), C2 = F('main(c)', ...GET(AL2, '', YAZ2('c2')));
// 3: kötü haber
const VER3 = `p.send(${ODUL} + ${ACO});`, K3 = (...ic) => F('main(c)', ...GET(...ic)), B3 = K3('var p = c2.getSubject(),', `    odul = ${ACO};`, '', `p.send(${ODUL} + odul);`), D3 = (dene, yakala) => K3(KIM, '', ...BL('try', ...dene), ...BL('catch (e)', ...yakala)), C3 = D3([FIRLAT, '', VER3], [GUNLUK, OGREN]);
// 5: günün ödülü
const EKMEK = '"minecraft:bread"', MESAJ5 = 'p.send("§aGünün ödülü çantanda.");', VER5 = 'p.giveItem(mappet.createItem(odul, 1));', YER5 = 'c2.getServer().getStates().setString("gunun_odulu", odul);', TUR5 = 'if (typeof odul !== "string") throw "odul satırı yok";';
const K5 = (yenile, main) => [`var ADRES = "${SITE}odul.json";`, '', ...F('yenile(c)', ...yenile), '', ...F('main(c)', ...main)], ESKI5 = GETA('var p = c2.getSubject(),', `    odul = ${ACO};`, '', VER5, MESAJ5), OKU5 = (son = ` || ${EKMEK}`) => ['var p = c.getSubject(),', `    odul = c.getServer().getStates().getString("gunun_odulu")${son};`, '', VER5, MESAJ5];
const Y5 = (dene, yakala = [GUNLUK]) => GETA(...BL('try', ...dene), ...BL('catch (e)', ...yakala)), D5 = [FIRLAT, '', AL2, '', TUR5, '', YER5], B5 = K5([], ESKI5), C5 = K5(Y5(D5), OKU5());
// 6: boss duyurusu
const ANA6 = F('main(c)', 'var boss = c.getSubject(),', '    p = c.getObject();', '', 'if (!p || !p.isPlayer()) return;', '', 'duyur(c, p.getName() + " bossu devirdi: " + boss.getName());', 'p.giveItem(mappet.createItem("minecraft:diamond", 5));', 'p.send("§6Boss düştü, ödülün çantanda.");'), K6 = (ic, ana = ANA6) => [...F('duyur(c, yazi)', ...ic), '', ...ana];
const POST = (adres, govde, ...ic) => IST(`c.httpPost(${adres}, ${govde}, "application/json", `, ...ic), GIZLI = `"${SITE}duyuru/7f3a"`, ELLE = `'{"content": "' + yazi + '"}'`, PAKET = 'JSON.stringify({ content: yazi })', GITMEDI = `if (!cevap.isOk()) ${LOG('"Duyuru gitmedi: " + (cevap.getError() || cevap.getStatus())')}`;
const UST6 = (adres = 'st.getString("gizli.duyuru")', st = 'c.getServer().getStates()') => [`var st = ${st},`, `    adres = ${adres},`, '    simdi = Date.now();'], ERKEN = 'if (!adres || simdi - st.getNumber("duyuru.son") < 60000) return;', SAAT = 'st.setNumber("duyuru.son", simdi);', TUT6 = BL('catch (e)', LOG('"Duyuru yollanamadı: " + e'));
const D6 = (ust, ara, post, tut = TUT6) => K6([...ust, '', ...ara, '', ...(tut ? [...BL('try', ...post), ...tut] : post)]), YOLLA = POST('adres', PAKET, GITMEDI), B6 = K6(POST(GIZLI, ELLE)), C6 = D6(UST6(), [ERKEN, '', SAAT], YOLLA);
export const KONTROL = {2: [B2, C2], 3: [B3, C3], 5: [B5, C5], 6: [B6, C6]};
// ---- Dünyalar ----
const URL_ = SITE + 'odul.json', WEB = (cevap, izin = 'kasaba.example.com') => ({...(izin === null ? {} : {izin}), cevap}), ELMAS = {[URL_]: {govde: {odul: 'minecraft:diamond'}}}, KANAL = 'https://kasaba.example.com/duyuru/7f3a';
const O1 = {kip: 0, konum: [0.5, 0.5], kontrol: ['mclib', 'f6'], http: WEB(ELMAS, null)}, O2 = {konum: [0.5, 0.5], http: WEB(ELMAS)}, O3 = {...O2, kontrol: ['web']}, O5 = {konum: [0.5, 0.5], kontrol: ['fonk:yenile:Listeyi yenile', 'web'], defterGoster: true, http: WEB(ELMAS)};
const O6 = {konum: [0.5, 0.5], tetik: 'oldur', varliklar: [['zombie', 0.5, 4, {ad: 'Kara "Pençe"'}], ['zombie', 2.5, 4, {ad: 'Buz Dişi'}], ['zombie', -1.5, 4, {ad: 'Kök Kıran'}]], kontrol: ['web'], defterGoster: true, sunucuDefter: {'gizli.duyuru': KANAL}, http: WEB({[KANAL]: {durum: 204}})};
const M = (l) => l.join('\n') + '\n', KUR1 = (izin = '') => ({ayar: {http_allowed_hosts: izin}, scripts: {odul: M(F('main(c)', ...GET('c2.getSubject().send("§aSitenin cevabı: §f" + cevap.getBody());')))}});
// ---- Gösterilerin örneği: kasabanın hava durumu ----
const HAVA = 'https://hava.example.com/', ALH = (dosya, ...ic) => IST(`c.httpGet("${HAVA}${dosya}", `, ...ic), HJ = 'JSON.parse(cevap.getBody()).hava', HWEB = (izin = 'hava.example.com') => WEB({[HAVA + 'bugun.txt']: {govde: 'Öğleden sonra yağmur var'}, [HAVA + 'hava.json']: {govde: {hava: 'yağmurlu'}}, [HAVA + 'bakim.json']: {govde: {not: 'Yarın açarız'}}}, izin), OH = (o = {}) => ({konum: [0.5, 0.5], http: HWEB(), ...o});
const HKUR = {ayar: {http_allowed_hosts: ''}, scripts: {hava: M(F('main(c)', ...ALH('bugun.txt', 'c2.getSubject().send("§bHava: §f" + cevap.getBody());')))}}, OH1 = {kip: 0, konum: [0.5, 0.5], kontrol: ['mclib', 'f6'], http: HWEB(null)};
const D2 = F('main(c)', 'c.getSubject().send("§7Mektubu attım.");', '', ...ALH('hava.json', 'c2.getSubject().send("§aCevap: §f" + cevap.getBody());'), '', 'c.getSubject().send("§7Çay içiyorum.");');
const D3Z = F('main(c)', ...ALH('hava.json', KIM, '', 'p.send("§eDurum: §f" + cevap.getStatus());', 'p.send("§eSebep: §f" + cevap.getError());', 'p.send("§eHava: §f" + ' + HJ + ');'));
const HSEND = `p.send("§bHava: §f" + ${HJ});`, D3Y = F('main(c)', ...ALH('hava.json', KIM, '', HSEND)), D3S = F('main(c)', ...ALH('hava.json', KIM, '', ...BL('try', FIRLAT, '', HSEND), ...BL('catch (e)', LOG('"Hava alınamadı: " + e'), 'p.send("§eHavayı bilmiyorum, şemsiyeni al.");')));
const D3S1 = F('main(c)', ...ALH('hava.json', KIM, '', ...BL('try', FIRLAT, '', HSEND), ...BL('catch (e)', LOG('"Hava alınamadı: " + e'))));
const HTUR = 'if (typeof hava !== "string") throw "hava satırı yok";', D5H = (dosya, ...ara) => [`var ADRES = "${HAVA}${dosya}";`, '', ...F('yenile(c)', ...GETA(...BL('try', `var hava = ${HJ};`, ...ara, '', 'c2.getServer().getStates().setString("hava", hava);'), ...BL('catch (e)', LOG('"Hava alınamadı: " + e')))), '', ...F('main(c)', 'var hava = c.getServer().getStates().getString("hava");', '', 'c.getSubject().send("§bHava: §f" + hava);')], OH5 = OH({kontrol: ['fonk:yenile:Listeyi yenile'], defterGoster: true});
const D6C = F('main(c)', 'var st = c.getServer().getStates(),', '    simdi = Date.now();', '', 'c.send("§6DAN! §fBoss düştü.");'), D6E = ['', 'if (simdi - st.getNumber("can.son") < 60000) return;', '', 'st.setNumber("can.son", simdi);'], OH6 = {konum: [0.5, 0.5], kontrol: ['fonk:main:Çanı çal'], defterGoster: true, varliklar: []};
/** Kodda metnin geçtiği yer: "satır:metin" */
const AT = (kod, metin, n = 1) => { let k = -1; for (let i = 0; i < n; i++) k = kod.findIndex((x, j) => j > k && x.includes(metin)); if (k < 0) throw new Error('kodda yok: ' + metin); return `${k + 1}:${metin}`; }, NO = (kod, metin, n) => +AT(kod, metin, n).split(':')[0];
// ---- Tahta. x artı sol, x eksi sağ taraftır ----
const KUP = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([ad, x, y, z, ...(m === undefined ? [] : [m])]); return l; };
const TEMIZ = KUP('air', -12, 64, 1, 12, 74, 14), KISI = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o}), TOP = (an, ad, x, y, z, n = 14, d = 0.4, h = 0.05) => [an, ad, x, y, z, n, d, h];
const OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 4, bak: [[0, 0.5, 0.6, 0, 1]], ...o}), B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), ALTI = (l, y = 890, punto = 110) => l.map(([yazi, r, an, son], i) => B(0, 1920, y, yazi, punto, r, an, son ?? (l[i + 1] ? l[i + 1][2] + '-4' : undefined)));
const KUTU = (x, y, boy, ad, r, an, deger, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...o}), KOD = (x, y, w, punto, r, an, son, ...satirlar) => ({t: 'kod', x, y, w, punto, r, an, ...(son ? {son} : {}), satirlar});
/** Düşen canlı: her karede biraz daha aşağıda */
const DUS = (v, an, y1, y2, son) => { const l = []; let y = y1, h = 0, k = 0; while (y > y2) { h += 0.09; const s = Math.max(y2, y - h * 2); l.push({...v, y, bas: `${an}+${k}`, bit: `${an}+${k + 2}`}); y = s; k += 2; } l.push({...v, y: y2, bas: `${an}+${k}`, ...(son ? {bit: son} : {})}); return l; };
// Kale kapısı ve görevli
const KALE = [...TEMIZ, ...KUP('stonebrick', -9, 64, 9, 9, 68, 10), ...[-9, -7, -5, -3, 3, 5, 7, 9].map((x) => ['stonebrick', x, 69, 9]), ...KUP('air', -1, 64, 9, 1, 66, 10), ...KUP('iron_bars', -1, 64, 9, 1, 66, 9), ...KUP('gravel', -1, 63, 1, 1, 63, 14), ['glowstone', -3, 67, 9], ['glowstone', 3, 67, 9], ['wool', -4, 66, 9, 14], ['wool', -4, 65, 9, 14], ['wool', 4, 66, 9, 14], ['wool', 4, 65, 9, 14]];
const KAPI = [
  OYUN(210, 40, 1500, 800, 'Dışarıya açılan kapı', {gizle: '@2-4', ek: [[0, KALE]], parcacik: [TOP('@1:çıkamaz', 'angryVillager', 2.6, 66.2, 6.6, 8, 0.3, 0.1), TOP('@1:kaçıramaz', 'angryVillager', 2.6, 66.2, 6.6, 8, 0.3, 0.1)],
    canlilar: [KISI('Görevli', 2.6, 7.4, {bit: '@0:liste', unlem: '@0:görevli'}), KISI('Görevli', 2.6, 7.4, {bas: '@0:liste', el: 'paper', yol: [['@0:liste', 2.6, 7.4], ['@1:liste', 2.6, 7.4], ['@1:kimse', 0.6, 7]], salla: ['@0:liste', '@0:liste+12', '@1:çıkamaz', '@1:kaçıramaz']}),
      {tur: 'zombie', ad: 'Yabancı script', x: -6.5, z: 4.6, yon: 0, el: 'book', bas: '@1:indirdiğin-10', yol: [['@1:indirdiğin-10', -7.5, 4.4], ['@1:oyuncularının', -0.4, 5.4], ['@1:dışarı', -0.4, 5.4], ['@1:kaçıramaz+20', -5.5, 3.6]]}]}),
  ...ALTI([['Dışarıya açılan bir kapı', 'sari', 4], ['Görevlinin elinde bir liste', 'mavi', '@0:görevli'], ['Liste boş: kimse çıkamaz', 'pembe', '@1'], ['Bilgi dışarı kaçmaz', 'yesil', '@1:kaçıramaz', '@2-4']]),
  {t: 'parcali', x: 160, y: 330, w: 1600, punto: 72, gir: '@2', goster: '@2', parcalar: [['https://'], ['hava.example.com', 'görevlinin baktığı yer', '@2:ortasına', 'yesil'], ['/bugun.txt']]}, B(0, 1920, 760, 'Yalnız sitenin adı', 140, 'yesil', '@2:sitenin'),
];
// Posta kutusu, bahçe, karşıda site
const BUZ = (x, z, ad = 'ice') => [[ad, x, 64, z], [ad, x, 65, z]], BAHCE = [...TEMIZ, ...KUP('dirt', 3, 63, 7, 8, 63, 9), ...KUP('wheat', 3, 64, 7, 8, 64, 9, 7), ...KUP('fence', 2, 64, 10, 9, 64, 10), ['fence', 0, 64, 7], ['chest', 0, 65, 7, 2], ...KUP('gravel', -12, 63, 5, 1, 63, 6), ...KUP('quartz_block', -10, 64, 9, -5, 68, 11), ...KUP('glass', -9, 66, 9, -6, 67, 9), ...KUP('air', -8, 64, 9, -7, 65, 9), ...KUP('concrete', -10, 69, 9, -5, 69, 11, 11)], IKI_ = [...BUZ(1, 6), ...BUZ(-5, 6), ...BUZ(5, 5)];
const MEKTUP = [
  OYUN(210, 40, 1500, 800, 'Posta', {ek: [[0, BAHCE], ['@1:donar', IKI_], ['@2', IKI_.map(([, x, y, z]) => ['air', x, y, z])]], parcacik: [TOP('@1:donar', 'snowballpoof', 1.5, 65, 5.8, 30, 0.6, 0.08), TOP('@1:donar', 'snowballpoof', -4.5, 65, 5.8, 30, 0.6, 0.08), TOP('@1:donar', 'snowballpoof', 5.5, 65, 4.8, 30, 0.6, 0.08), TOP('@2', 'cloud', 1.5, 65, 5.8, 20, 0.5), TOP('@2', 'cloud', -4.5, 65, 5.8, 20, 0.5), TOP('@0:bahçene+24', 'happyVillager', 5, 65, 6.6, 12, 0.6, 0.05)],
    canlilar: [KISI('Site', -7, 8.4), {tur: 'pig', x: 5.5, z: 5.5, yon: 150, yol: [[0, 7, 4], ['@0:postacıya', 5.4, 4.6], ['@1', 6.4, 5], ['@1:donar', 5.5, 5.5]]},
      KISI('Sen', 1.4, 5.6, {el: 'paper', bit: '@0:postacıya'}), KISI('Sen', 1.4, 5.6, {bas: '@0:postacıya', bit: '@2:not', yol: [['@0:sen', 1.4, 5.6], ['@0:bahçene+12', 4, 6.2], ['@1', 4, 6.2], ['@1:beklersen', 1.5, 6.4]], salla: ['@0:postacıya', '@0:bahçene+22', '@0:bahçene+34', '@0:bahçene+46', '@2:verirsin']}), KISI('Sen', 1.5, 6, {bas: '@2:not', el: 'paper', bit: '@2:verirsin'}), KISI('Sen', 1.5, 6, {bas: '@2:verirsin', yol: [['@2:cevap', 1.5, 6], ['@2:yap', 4, 6.2]]}),
      KISI('Postacı', -0.8, 5.4, {bit: '@0:postacıya'}), KISI('Postacı', -0.8, 5.4, {bas: '@0:postacıya', bit: '@2:verirsin', el: 'paper', yol: [['@0:yola', -0.8, 5.4], ['@0:sen', -5.5, 5.6], ['@1', -5.5, 5.6], ['@1:donar', -4.5, 6.4], ['@2', -4.5, 6.4], ['@2:not', -0.4, 5.6]]}), KISI('Postacı', -0.4, 5.6, {bas: '@2:verirsin', el: 'book', unlem: '@2:cevap', yol: [['@2:gelince', -0.4, 5.6], ['@2:yap+10', -5, 6]]})]}),
  ...ALTI([['İstek bir mektuptur', 'sari', 4], ['Postacı yolda, sen bahçende', 'yesil', '@0:yola'], ['Kutunun başında beklersen', 'turuncu', '@1'], ['Bütün sunucu donar!', 'pembe', '@1:bütün'], ['Not: cevap gelince şunu yap', 'mavi', '@2', '@2:parantezdeki-4']]), KOD(310, 862, 1300, 78, 'sari', '@2:parantezdeki', undefined, 'function (cevap, c2) { }'),
];
// Zarflar: duvar boyu bir zarf. muhur: ortadaki mühür, ic: açılınca görünen
const ZARF = (muhur, ic) => { const l = []; ['gWWWWWWWg', 'WgWWWWWgW', 'WWgWWWgWW', 'WWWgSgWWW', 'WWWWSWWWW', 'WWWWWWWWW'].forEach((s, r) => [...s].forEach((h, i) => l.push(['wool', 4 - i, 69 - r, 9, h === 'g' ? 8 : h === 'S' ? muhur : 0]))); return ic ? l.map((b, i) => (ic(b[1], b[2], i) ?? b)) : l; };
const ELMASLI = (x, y) => (Math.abs(x) + Math.abs(y - 66.5) <= 2 ? ['diamond_block', x, y, 9] : undefined), YOK = (x, y) => (Math.abs(x) === Math.abs(y - 66.5) + 0.5 && Math.abs(x) <= 3 ? ['wool', x, y, 9, 14] : undefined), BOSZ = (x, y) => ['wool', x, y, 9, Math.abs(x) === 4 || y === 64 || y === 69 ? 8 : 15], BOZUK = (x, y, i) => (i * 7 % 5 < 3 && Math.abs(x) < 4 ? ['wool', x, y, 9, [5, 10, 2, 13, 4][i * 3 % 5]] : undefined);
const ZOYUN = [[0, [...TEMIZ, ...KUP('planks', -9, 63, 1, 9, 63, 10), ...ZARF(5)]], ['@0:sayfa', ZARF(5, ELMASLI)], ['@1', ZARF(1)], ['@1:böyle', ZARF(1, YOK)], ['@2', ZARF(7)], ['@2:bomboş', ZARF(7, BOSZ)], ['@3', ZARF(5)], ['@3:bozuk', ZARF(5, BOZUK)]];
const ZARFLAR = [
  OYUN(60, 40, 1060, 760, 'Dört zarf', {bak: [[0, -0.6, 0.6, 0, -3]], ek: ZOYUN, canlilar: [KISI('Postacı', -5.6, 7, {el: 'paper', yol: [[0, -8, 5], ['@0:zarfla', -5.4, 7]], salla: ['@0:sayfa', '@1:böyle', '@2:bomboş', '@3:bozuk']})], parcacik: [TOP('@0:sayfa', 'happyVillager', 0.5, 66.5, 8.4, 24, 2, 0.1), TOP('@1:böyle', 'cloud', 0.5, 66.5, 8.4, 24, 1.6, 0.1), TOP('@2:bomboş', 'smoke', 0.5, 66.5, 8.4, 24, 1.6, 0.05), TOP('@3:bozuk', 'explode', 0.5, 66.5, 8.4, 24, 1.8, 0.05)]}),
  KUTU(1200, 150, 270, 'durum', 'sari', '@0:sayfa', [['@0:durum', '200'], ['@1', '?'], ['@1:durum', '404'], ['@2', '?'], ['@2:durum', '0'], ['@3', '?'], ['@3:durum', '200']]), KUTU(1560, 150, 270, 'isOk()', 'yesil', '@0:sayfa', [['@0:iki', 'true'], ['@1', '?'], ['@1:durum+10', 'false'], ['@2', '?'], ['@2:durum+10', 'false'], ['@3', '?'], ['@3:durum+10', 'true']]), KUTU(1380, 610, 270, 'getError()', 'pembe', '@0:sayfa', [['@0:iki+6', 'boş'], ['@1', '?'], ['@1:durum+20', 'boş'], ['@2', '?'], ['@2:sebebi', 'dolu'], ['@3', '?'], ['@3:durum+20', 'boş']]),
  ...ALTI([['Dört türlü zarf', 'sari', 4], ['Sayfa geldi', 'yesil', '@0:sayfa'], ['Böyle bir sayfa yok', 'turuncu', '@1'], ['Site kapalı', 'pembe', '@2'], ['İçi bozuk!', 'mor', '@3:dördüncüsü']], 850, 120).map((k) => ({...k, x: 0, w: 1180})),
];
// Sirk
const CADIR = [...TEMIZ, ...KUP('sand', -12, 63, 1, 12, 63, 12), ...Array.from({length: 23}, (_, i) => KUP('wool', i - 11, 64, 13, i - 11, 74, 13, i % 4 < 2 ? 14 : 0)).flat(), ...[-6, 6].flatMap((x) => [...KUP('log', x, 64, 8, x, 68, 8), ...KUP('planks', x - 1, 69, 7, x + 1, 69, 9)]), ...KUP('carpet', -4, 70, 8, 4, 70, 8, 4), ...KUP('web', -4, 65, 7, 4, 65, 9), ...[-5, 5].flatMap((x) => KUP('fence', x, 64, 7, x, 65, 7))];
const CAMBAZ = (ad, tur, bas, dus, x1, x2, son, o) => { const v = {tur, ad, x: x2, z: 8.5, yon: 180}; return [{...v, y: 70, bas, bit: dus, yol: [[bas, x1, 8.5], [dus, x2, 8.5]], ...o}, ...DUS(v, dus, 70, 65.2, son)]; };
const AG = [
  OYUN(210, 40, 1500, 800, 'Sirk', {bak: [[0, 0.5, 0.2, 0, -4, 2.6]], ek: [[0, CADIR]], canlilar: [...CAMBAZ('Cambaz', 'villager', 0, '@0:düşerse', 5.6, 0.5, '@1-4'), ...CAMBAZ('Bozuk yazı', 'zombie', '@1', '@1:düşer', 5.6, 1.8), KISI('Sen', -6.4, 8.5, {y: 70, bas: '@1', salla: ['@1:fırlatırsın', '@1:fırlatırsın+8']}), ...CAMBAZ('Kötü zarf', 'skeleton', '@1:kötü', '@1:fırlatırsın', -4.4, -2.4)],
    parcacik: [TOP('@0:tutar', 'happyVillager', 0.5, 66.5, 8, 18, 0.6), TOP('@1:düşer+16', 'cloud', 1.8, 66, 8, 14, 0.5), TOP('@1:fırlatırsın+16', 'cloud', -2.4, 66, 8, 14, 0.5), TOP('@2:günlüğe', 'enchantmenttable', 1.8, 66.5, 7.6, 20, 0.6), TOP('@2:oyuncuya', 'note', -2.4, 66.8, 7.6, 10, 0.6)]}),
  ...ALTI([['Altta tek bir ağ', 'sari', 4], ['Bozuk yazı kendi düşer', 'pembe', '@1'], ['Kötü zarfı sen fırlat', 'turuncu', '@1:kötü'], ['Sebep günlüğe', 'mavi', '@2'], ['Haber oyuncuya', 'yesil', '@2:oyuncuya']]),
];
// Fırın ve değirmen
const RAF = (...l) => l.map((x) => ['hay_block', x, 66, 8]), RSIL = (...l) => l.map((x) => ['air', x, 66, 8]);
const FIRIN = [...TEMIZ, ...KUP('planks', 1, 63, 4, 9, 63, 11), ...KUP('brick_block', 1, 64, 11, 9, 68, 11), ...KUP('brick_block', 9, 64, 7, 9, 68, 11), ['lit_furnace', 8, 64, 10, 2], ['lit_furnace', 8, 65, 10, 2], ...KUP('planks', 3, 64, 8, 6, 65, 8), ['glowstone', 2, 67, 10], ['glowstone', 7, 67, 10], ...KUP('gravel', -9, 63, 5, 0, 63, 6), ...KUP('cobblestone', -9, 64, 9, -5, 70, 11), ...KUP('air', -7, 64, 9, -7, 65, 9), ...[-3, -2, -1, 1, 2, 3].flatMap((i) => [['wool', -7 + i, 69 + i > 72 ? 72 : 69 + i, 8, 0], ['wool', -7 + i, 69 - i, 8, 0]]), ['log', -7, 69, 8]];
const RAFTA = [
  OYUN(210, 40, 1500, 800, 'Fırıncı ve değirmen', {bak: [[0, 0.5, -0.8, 0, -3, 2]], ek: [[0, FIRIN], ['@0:dizer', RAF(3, 4, 5, 6)], ['@0:alır', RSIL(6)], ['@1', [...KUP('iron_bars', -7, 64, 9, -7, 65, 9), ...KUP('wool', -8, 66, 9, -6, 66, 9, 14)]], ['@1:hiç', RSIL(5)]],
    parcacik: [TOP('@0:dizer', 'happyVillager', 4.8, 67, 7.4, 18, 0.9), TOP('@1:kapalıysa', 'angryVillager', -6.5, 66.5, 7.4, 8, 0.4), TOP('@2:defteri', 'enchantmenttable', 4.8, 67, 7.4, 30, 1, 0.1), TOP('@3:birincisi', 'angryVillager', -5, 66.5, 5.4, 16, 1.4)],
    canlilar: [KISI('Müşteri', 6.6, 5.4, {bit: '@0:sabah', yon: 30, yol: [[0, 9, 3.4], ['@0:müşteri', 6.4, 5.6], ['@0:koşmaz', 6.4, 5.6], ['@0:sabah', 9.6, 3.4]]}), KISI('Fırıncı', 2.4, 7, {bit: '@0:gider', unlem: '@0:değirmene', yol: [[0, 2.4, 7], ['@0:müşteri', 4.6, 6], ['@0:sabah', 4.6, 6], ['@0:gider', 1, 6]]}), KISI('Fırıncı', 1, 6, {bas: '@0:gider', bit: '@0:dizer', yol: [['@0:gider', 1, 6], ['@0:ekmeği-6', -5.6, 6.4], ['@0:dizer', 4.8, 6.6]], el: 'wheat'}), KISI('Fırıncı', 2.4, 7, {bas: '@0:dizer', yol: [['@0:dizer', 4.8, 6.6], ['@0:müşteri#2', 2.4, 7], ['@2:yenileyen', 2.4, 7], ['@2:gider', -5.4, 6.4], ['@3', -5.4, 6.4], ['@3+20', 2.4, 7]], salla: ['@1:kapalıysa', '@2:defteri']}),
      KISI('Müşteri', 6.6, 4.6, {bas: '@0:rafa', bit: '@0:alır', yol: [['@0:rafa', 9.2, 3.4], ['@0:alır', 6.4, 6.4]], yon: 0}), KISI('Müşteri', 6.4, 6.4, {bas: '@0:alır', bit: '@1:rafı', el: 'bread', yol: [['@0:alır', 6.4, 6.4], ['@1:rafı', 9.6, 3.2]]}), KISI('Müşteri', 6, 6.4, {bas: '@1:dünkü', bit: '@1:hiç', yon: 0, yol: [['@1:dünkü', 8.6, 3.4], ['@1:hiç', 5.6, 6.4]]}), KISI('Müşteri', 5.6, 6.4, {bas: '@1:hiç', bit: '@3', el: 'bread', yol: [['@1:hiç', 5.6, 6.4], ['@2', 7.6, 5]]}),
      ...Array.from({length: 11}, (_, i) => ({tur: 'villager', x: 0, z: 5, yon: 0, bas: '@3', ...(i === 10 ? {ad: 'On birinci', unlem: '@3:birincisi'} : {}), yol: [[`@3+${i * 3}`, 7.4 - i % 3 * 0.8, 3.4 + i % 2 * 0.8], [`@3:isteğini+${i * 3}`, i === 10 ? -0.6 : -8.6 + i % 5 * 1.5, i === 10 ? 4.6 : 5 + (i > 4 ? 1.6 : 0)]]}))]}),
  ...ALTI([['Herkes için değirmene koşulmaz', 'turuncu', 4], ['Rafa dizer, müşteri raftan alır', 'yesil', '@0:sabah'], ['Değirmen kapalı', 'pembe', '@1'], ['Raftaki dünkü ekmek durur', 'sari', '@1:rafı'], ['Senin rafın: sunucunun defteri', 'mavi', '@2'], ['yenile: siteye gider', 'turuncu', '@2:yenileyen'], ['main: yalnız deftere bakar', 'yesil', '@2:veren'], ['Aynı anda en çok 10 istek', 'pembe', '@3']]),
];
// Boss duyurusunun üç kusuru
const KUSUR = [
  KOD(310, 60, 1300, 84, 'sari', 4, '@1-4', 'try', '{', '    c.httpPost(...);', '}', 'catch (e) { ... }'), B(0, 1920, 850, 'Haber gitmese de 5 elmas', 120, 'yesil', '@0:gitmezse', '@1-4'),
  {t: 'duzelt', x: 160, y: 110, w: 1600, punto: 74, baslik: 'Adı tırnaklı bir boss', yanlis: '{"content":"Kara "Pençe""}', dogru: '{"content":"Kara \\"Pençe\\""}', an: '@1', goster: '@1', duzelt: '@1:bozmaz'}, B(0, 1920, 560, 'Tırnak yazıyı ikiye böldü', 120, 'pembe', '@1:tırnak', '@1:stringify-4'), B(0, 1920, 560, 'JSON.stringify({ content: yazi })', 84, 'yesil', '@1:bozmaz', '@2-4', {kod: true}),
  {t: 'duzelt', x: 160, y: 620, w: 1600, punto: 58, baslik: 'Gizli adres', yanlis: 'adres = "https://kanal..."', dogru: 'adres = st.getString("gizli.duyuru")', an: '@2', goster: '@2', duzelt: '@2:defterinden'},
];
// ---- Kısa yollar ----
const CAL = (z) => [z, 'tikla', 'calistir'], ZK = (z, k) => { const m = /^(.*?)([+-]\d+)?$/.exec(z), t = +(m[2] ?? 0) + k; return t ? m[1] + (t > 0 ? '+' : '') + t : m[1]; }, CALZ = (z) => [[z, 'fare', 'calistir'], [ZK(z, 16), 'sohbet']], BAS = (z, ...l) => l.map((x) => [z, 'panelbas', x]), YAZ = (z, yol, m) => [z, 'panelyaz', yol, m], IS = (z, ...l) => [...l.map((y) => [z, 'fare', 'panel:' + y]), [z, 'isaret', 'panel:' + l[l.length - 1]]], KUT = ['@0', 'kutla', 'oyun'];
const Y = (z) => [z, 'isaret', '$yer'], GRV = (z) => [z, 'fare', 'gorev'], SOH = (z) => [z, 'fare', 'sohbet'], DEFT = (z) => [z, 'fare', 'defter'], IK = '    ', IK2 = IK + IK, IK3 = IK2 + IK;
// ---- 1. adım: listeye yazılanlar. Kılavuzun başında da dururlar: script hatası aynı kalınca motor susar, kılavuzdaki sıra değişince konuşur ----
const IZ = '"http_allowed_hosts":"', DOLU = IZ + '[^"]', TAMAM = IZ + '\\s*[kK]asaba\\.example\\.com\\s*"', LISTEHATA = [['s1-https', IZ + '[^"]*https?:'], ['s1-sayfa', IZ + '[^"]*/'], ['s1-yildiz', IZ + '\\s*\\*\\s*"'], ['s1-yildizalt', IZ + '[^"]*\\*\\.kasaba']];
/** Yazarken ara durak sayılan başlangıçlar: '', 'k', 'ka'... */
const ONEK = (ad) => Array.from({length: ad.length + 1}, (_, i) => ad.slice(0, i).replace(/[.]/g, '\\.').replace('k', '[kK]')).reverse().join('|');
// ---- Gerçek sayfada denenen durumlar (dene/cevap.cjs) ----
const IPU = [['ipucu']], DEG = (l, a, b) => l.map((x) => x.replace(a, () => b)), HOST = 'alan/http_allowed_hosts', b_ = (...l) => l.map((x) => ['bas', x]), LISTE = (m) => [...b_('mclibAc'), ['yaz', HOST, m], ...b_('kapat', 'f6')];
const ISOK3 = (...ic) => BL('if (!cevap.isOk())', ...ic), GUN3 = LOG('"Günün ödülü alınamadı: " + (cevap.getError() || cevap.getStatus())');
const DENE = {
  1: [
    ['k1-dene', IPU], ['s1-dene', [...b_('kapat', 'mclibAc'), ['yaz', HOST, 'kasaba.example.com'], ...b_('kapat')]], ['k1-yeniden', IPU], ['s1-kapali', [...b_('mclibAc'), ['yaz', HOST, ''], ...b_('kapat')]], ['k1-kapat', b_('panelAc', 'calistir')], ['k1-mclib', [...b_('kapat'), ...IPU]], ['k1-yaz', [...b_('mclibAc'), ...IPU]],
    ['s1-https', [['yaz', HOST, 'https://kasaba.example.com'], ...b_('kapat', 'f6')]], ['s1-sayfa', LISTE('kasaba.example.com/odul.json')], ['s1-yildiz', LISTE('*')], ['s1-yildizalt', LISTE('*.kasaba.example.com')], ['s1-genis', LISTE('*.example.com')], ['s1-fazla', LISTE('kasaba.example.com, hava.example.com')], ['s1-ad', LISTE('kasaba.exmple.com')],
    ['s1-yeniden', LISTE('kasaba.example.com').slice(0, -1)], ['s1-dogru', b_('f6')],
  ],
  2: [
    ['s2-ayni', B2], ['s2-dongu', F('main(c)', 'var odul = null;', '', ...GET(`odul = ${ACO};`), '', 'while (odul === null)', '{', '}', '', YAZ2('c'))], ['s2-bekle', F('main(c)', 'var odul;', '', ...GET(`odul = ${ACO};`), '', 'c.scheduleScript(20, function (c2)', '{', '    ' + YAZ2('c2'), '});')],
    ['s2-parantez', [...F('cevapGeldi(cevap, c2)', AL2, '', YAZ2('c2')), '', ...F('main(c)', `c.httpGet("${SITE}odul.json", cevapGeldi());`)]], ['s2-dondur', F('main(c)', ...DEG(GET(`return ${ACO};`), 'c.httpGet', 'var odul = c.httpGet'), '', YAZ2('c'))], ['s2-ikisi', F('main(c)', 'var odul;', '', ...GET(`odul = ${ACO};`, YAZ2('c2')), '', YAZ2('c'))],
    ['s2-c2', F('main(c)', 'var odul;', '', ...GET(`odul = ${ACO};`), '', YAZ2('c2'))], ['s2-odulyok', F('main(c)', ...GET(AL2), '', YAZ2('c'))], ['s2-govde', F('main(c)', ...GET('var odul = JSON.parse(cevap).odul;', '', YAZ2('c2')))], ['s2-coz', F('main(c)', ...GET('var odul = cevap.getBody().odul;', '', YAZ2('c2')))], ['s2-elle', F('main(c)', 'c.getSubject().send("§aGünün ödülü: §fminecraft:diamond");')], ['s2-sus', F('main(c)', ...GET(AL2))],
    ['s2-ipucu', IPU], ['s2-ipucu2', IPU], ['s2-dogru', C2],
  ],
  3: [
    ['s3-ayni', B3], ['s3-sebep0', K3(KIM, '', ...BL('if (cevap.getError())', LOG('"Günün ödülü alınamadı: " + cevap.getError()'), OGREN, 'return;'), '', VER3)], ['s3-disarida', F('main(c)', 'var p = c.getSubject();', '', ...BL('try', ...GET(VER3)), ...BL('catch (e)', GUNLUK, OGREN))], ['s3-isok', D3([VER3], [GUNLUK, OGREN])],
    ['s3-catchsiz', K3(KIM, '', ...BL('try', FIRLAT, '', VER3))], ['s3-ters', D3([FIRLAT.replace('!', ''), '', VER3], [GUNLUK, OGREN])], ['s3-parantez', D3([FIRLAT.replace('isOk()', 'isOk'), '', VER3], [GUNLUK, OGREN])], ['s3-bozuk', K3(KIM, '', ...ISOK3(GUN3, OGREN, 'return;'), '', VER3)], ['s3-bos', D3([FIRLAT, '', VER3], [])],
    ['s3-gunluk', D3([FIRLAT, '', VER3], [OGREN])], ['s3-duzey', D3([FIRLAT, '', VER3], [GUNLUK.replace('warning', 'error'), OGREN])], ['s3-sus', D3([FIRLAT, '', VER3], [GUNLUK])], ['s3-cumle', D3([FIRLAT, '', VER3], [GUNLUK, 'p.send("§eÖdül yok.");'])], ['s3-cagri', D3([FIRLAT, '', VER3], [GUNLUK.replace('getLogger().', ''), OGREN])],
    ['s3-sebep', D3(['if (!cevap.isOk()) throw cevap.isOk();', '', VER3], [GUNLUK, OGREN])], ['s3-yalnizhata', D3(['if (!cevap.isOk()) throw cevap.getError();', '', VER3], [GUNLUK, OGREN])], ['s3-hepsi', D3([FIRLAT, '', VER3, OGREN], [GUNLUK, OGREN])], ['s3-ipucu', IPU], ['s3-ipucu2', IPU], ['s3-dogru', D3([...BL('if (cevap.isOk())', VER3, 'return;'), 'throw cevap.getStatus() + " " + cevap.getError();'], [GUNLUK, OGREN])],
  ],
  4: [['s4-goremez', 0], ['s4-ipucu', IPU], ['s4-eskir', 1], ['s4-dogru', 2]],
  5: [
    ['s5-ayni', B5], ['s5-yenile', K5([], OKU5())], ['s5-main', K5(Y5(D5), ESKI5)], ['s5-ekmekyaz', K5(GETA(`var odul = ${EKMEK};`, '', `if (cevap.isOk()) odul = ${ACO} || odul;`, '', YER5), OKU5())], ['s5-korumasiz', K5(GETA(AL2, '', YER5), OKU5())], ['s5-yedeksiz', K5(Y5(D5), OKU5(''))], ['s5-isok', K5(Y5(D5.slice(2)), OKU5())],
    ['s5-tur', K5(Y5([...D5.slice(0, 4), YER5]), OKU5())], ['s5-gunluk', K5(Y5(D5, []), OKU5())], ['s5-kimin', K5(Y5(DEG(D5, 'c2.getServer()', 'c2.getSubject()')), OKU5())], ['s5-ad', K5(Y5(DEG(D5, '"gunun_odulu"', '"günün_ödülü"')), OKU5())], ['s5-sirasi', K5(Y5([FIRLAT, '', AL2, '', YER5, '', TUR5]), OKU5())], ['s5-yazmadi', K5(Y5(D5.slice(0, 5)), OKU5())],
    ['s5-hemen', K5([...Y5([FIRLAT, '', `odul = ${ACO};`]), '', YER5.replace('c2', 'c')], OKU5())], ['s5-ipucu', IPU], ['s5-ipucu2', IPU], ['s5-ipucu3', IPU], ['s5-dogru', K5(GETA('var odul = null;', '', `try { if (cevap.isOk()) odul = ${ACO}; } catch (e) { }`, '', ...BL('if (typeof odul === "string")', YER5), ...BL('else', LOG('"Ödül okunamadı, durum " + cevap.getStatus()'))), OKU5())],
  ],
  6: [
    ['s6-ayni', B6], ['s6-json', D6(UST6(), [ERKEN, '', SAAT], POST('adres', ELLE, GITMEDI))], ['s6-content', D6(UST6(), [ERKEN, '', SAAT], POST('adres', 'JSON.stringify({ mesaj: yazi })', GITMEDI))], ['s6-adres', D6(UST6(GIZLI), [ERKEN, '', SAAT], YOLLA)], ['s6-try', D6(UST6(), [ERKEN, '', SAAT], YOLLA, null)], ['s6-surekli', D6(UST6(), ['if (!adres) return;'], YOLLA)],
    ['s6-gec', D6(UST6(), [ERKEN], POST('adres', PAKET, `if (cevap.isOk()) c2.getServer().getStates().setNumber("duyuru.son", simdi);`, 'else ' + GITMEDI.replace('if (!cevap.isOk()) ', '')))], ['s6-yazmadi', D6(UST6(), [ERKEN], YOLLA)], ['s6-kimin', D6(UST6('c.getServer().getStates().getString("gizli.duyuru")', 'c.getSubject().getStates()'), [ERKEN, '', SAAT], YOLLA)], ['s6-milis', D6(UST6(), [ERKEN.replace('60000', '60'), '', SAAT], YOLLA)],
    ['s6-birdaha', D6(UST6(), ['if (!adres || st.has("duyuru.son")) return;', '', SAAT], YOLLA)], ['s6-ters', D6(UST6(), [ERKEN.replace('<', '>'), '', SAAT], YOLLA)], ['s6-satir', D6(UST6('st.getString("gizli_duyuru")'), [ERKEN, '', SAAT], YOLLA)], ['s6-sira', D6(UST6(), [SAAT, '', ERKEN], YOLLA)], ['s6-tur', D6(UST6(), [ERKEN, '', SAAT], DEG(YOLLA, 'application/json', 'text/plain'))], ['s6-st', K6([...POST('st.getString("gizli.duyuru")', PAKET, GITMEDI)])],
    ['s6-ipucu', IPU], ['s6-ipucu2', IPU], ['s6-ipucu3', IPU], ['s6-dogru', D6(UST6(), ['if (!adres) return;', 'if (simdi < st.getNumber("duyuru.son") + 60000) return;', SAAT], POST('adres', PAKET), BL('catch (e)', LOG('"Duyuru: " + e')))],
  ],
};

export default ders(oku({
  slug: 'http-ile-baglan', no: 117, seviye: 'zor', baslik: 'Dış servise bağlan',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kod: C5, ortam: O5, duzen: 'oyun', on: 0.9, art: 1, c: [
      'Listeyi yeniliyorum. Site bugünün ödülünü söyledi, elmas.',
      ['Ödülümü istiyorum. Anında çantamda, beklemek yok.', null, 0.3],
      ['Şimdi siteyi kapatıyorum ve yeniden istiyorum. Site çöktü, ödül yine geldi!', null, 0.3],
    ], i: [...BAS('@0', 'fonk/yenile'), DEFT('@0:ödülünü'), CAL('@1'), ['@1:çantamda', 'fare', 'hotbar'], ...BAS('@2:kapatıyorum', 'web'), CAL('@2:yeniden'), ['@2:ödül', 'fare', 'hotbar'], ['@2:geldi', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 6, kod: C6, ortam: O6, duzen: 'oyun', on: 0.4, art: 1.2, c: [
      'Boss düştü, ödülüm geldi. Haber de sohbet kanalına yola çıktı.',
      ['Bir boss daha. Ödül yine var, ama kanal ikinci kez çalmıyor.', null, 0.3],
    ], i: [...BAS('@0', 'tetik/oldur'), SOH('@0:haber'), ...BAS('@1', 'tetik/oldur'), ['@1:ödül', 'fare', 'hotbar'], SOH('@1:kanal'), ['@1!', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: HKUR, ortam: OH1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Bugün scriptin dış dünyayla konuşacak. Bir sayfadan bilgi alacak, bir kanala haber yollayacak.',
      'Kapıdan izin alacak, cevabı geldiğinde kullanacak, kötü haberi yakalayacak, site çökse de oyunu sürdüreceksin.',
    ], perde: {gorsel: GIRIS(117, 'Zor', 'Dış servise bağlan', [['Kapıdan izin almak', '@1:kapıdan'], ['Cevabı geldiğinde kullanmak', '@1:cevabı'], ['Kötü haberi yakalamak', '@1:kötü'], ['Site çökse de oyunu sürdürmek', '@1:site']])}},
    // ---- 1: izin ----
    {ad: 'kapi', kisim: 'anlat', bolum: 'Kapıdan izin', gosteri: true, adim: 1, kurulum: HKUR, ortam: OH1, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Mappet’in dışarıya açılan bir kapısı var. Önünde bir görevli durur, elinde de bir liste.',
      'Liste baştan boştur, kimse çıkamaz. Böylece indirdiğin yabancı bir script, oyuncularının bilgisini dışarı kaçıramaz.',
      'Görevli adresin yalnız ortasına bakar, yani sitenin adına.',
    ], perde: {gorsel: KAPI}},
    {ad: 'izin', kisim: 'anlat', gosteri: true, adim: 1, kurulum: HKUR, ortam: OH1, panel: 'scripts/hava', duzen: 'oyun', on: 0.5, art: 1.2, c: [
      'Bu script, kasabamın hava durumu sayfasını okuyor. Çalıştırıyorum. Kırmızı hata, liste boş diyor.',
      ['O liste Mappet panelinde değil, McLib panelinde. Oyunda sıfır tuşuyla açılır.', null, 0.2],
      ['Kutuya yalnız sitenin adını yazıyorum. Başında https, sonunda sayfa adı yok.', null, 0.2],
      ['Kapatıp son scripti yeniden çalıştırıyorum. Öğleden sonra yağmur varmış!', null, 0.4],
    ], i: [['@0', 'fare', 'editor'], ...BAS('@0:çalıştırıyorum', 'calistir'), ['@0:kırmızı', 'fare', 'hata'], ['@0!', 'panelkapat'], ...BAS('@1:mclib', 'mclibAc'), ['@1:oyunda', 'fare', `panel:${HOST}`], YAZ('@2:kutuya', HOST, 'hava.example.com'), ['@2:başında', 'isaret', `panel:${HOST}`, '@2!'], ['@3', 'panelkapat'], ...BAS('@3:yeniden', 'f6'), SOH('@3:öğleden'), ['@3:yağmur', 'kutla', 'sohbet']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu script günün ödülünü soruyor. Çalıştır, hatayı oku.',
      'Sonra kapıyı yalnız kasaba sitesine aç ve scripti yeniden çalıştır.',
    ], i: [['@0:çalıştır', 'fare', 'panel:calistir'], GRV('@1:kasaba')]},
    // ---- 2: cevap sonra gelir ----
    {ad: 'mektup', bolum: 'Cevap sonra gelir', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.4, art: 1, c: [
      'İstek bir mektuptur. Postacıya verirsin, o yola çıkar, sen bahçene dönersin.',
      'Kutunun başında beklersen script bitmez. Script bitmeyince bütün sunucu donar, postacı da.',
      'O yüzden postacıya bir not verirsin. Cevap gelince şunu yap. O not, parantezdeki fonksiyondur.',
    ], perde: {gorsel: MEKTUP}},
    {ad: 'sirali', gosteri: true, adim: 2, kod: D2, ortam: OH({http: WEB({[HAVA + 'hava.json']: {gecikme: 40, govde: {hava: 'yağmurlu'}}}, 'hava.example.com')}), duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Kodda üç mesajım var. Mektubu attım, cevap, çay içiyorum. Koddaki sıra bu.',
      ['Çalıştırıyorum. Çayımı içtim, cevap en son geldi! Not, alttaki satırdan bile sonra çalıştı.', null, 0.3],
      ['Gelen yazı süslü parantezli. Onu nesneye çeviriyorum, içinden havayı alıyorum. Yağmurlu!', null, 0.5],
    ], i: [['@0:mektubu', 'fare', AT(D2, 'c.getSubject().send("§7Mek')], ['@0:cevap', 'fare', AT(D2, 'c2.getSubject()')], ['@0:çay', 'fare', AT(D2, 'c.getSubject().send("§7Çay')], ...CALZ('@1'), SOH('@1:cevap'), ['@1:not', 'isaret', AT(D2, 'c2.getSubject()'), '@1!'], SOH('@2'), ['@2:nesneye', 'degistir', NO(D2, 'getBody'), 'cevap.getBody()', HJ], ...CALZ('@2:alıyorum'), ['@2:yağmurlu', 'fare', 'sohbet']]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'kod', c: ['Küçük bir deneme. Bu kodda hangi satır en son çalışır? Üstüne dokun.'],
      dokun: {dogru: [AT(B2, 'odul = JSON.parse')], yakin: [AT(B2, 'c.getSubject().send')], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Ödülün adı sohbete doğru yazılsın, cevap geç gelse bile.',
      'Cevabı isteyen her satırın yeri, notun içidir.',
    ], i: [['@0:sohbete', 'fare', AT(B2, 'c.getSubject().send')], ['@1:notun', 'fare', AT(B2, 'odul = JSON.parse')]]},
    // ---- 3: kötü haber ----
    {ad: 'dortzarf', bolum: 'Dört türlü zarf', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.4, art: 1.1, c: [
      'Postacı her zaman döner, ama dört türlü zarfla. İlki güzel. Sayfa geldi, durum iki yüz.',
      'İkincisi, böyle bir sayfa yok. Durum dört yüz dört.',
      'Üçüncüsü bomboş. Site kapalı, durum sıfır. Sebebi hata bölümünde yazar.',
      'Dördüncüsü sinsi. Durum iki yüz, ama içinden bozuk bir yazı çıkar.',
    ], perde: {gorsel: ZARFLAR}},
    {ad: 'zarflar', gosteri: true, adim: 3, kod: D3Z, ortam: OH({kontrol: ['web']}), duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Hava sayfasına durumu, sebebi ve havayı soruyorum. İki yüz, yağmurlu.',
      ['Siteyi kapatıyorum. Durum sıfır, sebep de yazıyor. Ama hava satırı hata verdi.', null, 0.4],
      ['Siteyi açıp olmayan bir sayfa istiyorum. Dört yüz dört. Sebep boş, çünkü site cevap verdi.', null, 0.4],
    ], i: [['@0:durumu', 'fare', AT(D3Z, 'getStatus')], ...CALZ('@0:havayı-8'), SOH('@0:iki'), ...BAS('@1:kapatıyorum', 'web'), ...CALZ('@1:kapatıyorum+26'), SOH('@1:sebep'), ['@1:hava', 'isaret', AT(D3Z, 'JSON.parse'), '@1!'], ...BAS('@2:açıp', 'web'), ['@2:olmayan', 'degistir', NO(D3Z, 'httpGet'), 'hava.json', 'yok.json'], ...CALZ('@2:istiyorum+10'), SOH('@2:sebep')]},
    {ad: 'ag', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Sirkte cambazın altında tek bir ağ vardır. Nereden düşerse düşsün, onu tutar.',
      'Bozuk yazı kendiliğinden düşer. Kötü zarfı da ağa sen fırlatırsın.',
      'Ağda iki iş var. Sebebi günlüğe yaz, oyuncuya da haber ver.',
    ], perde: {gorsel: AG}},
    {ad: 'yakala', gosteri: true, adim: 3, kod: D3Y, ortam: OH({kontrol: ['web'], sira: 2}), duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Hava satırını ağın üstüne alıyorum. Zarf iyi değilse, sebebi fırlatıyorum.',
      ['Altındaki catch, düşen her şeyi tutar. Sebep günlüğe, haber oyuncuya.', null, 0.2],
      ['Siteyi kapatıp çalıştırıyorum. Hava satırı bu kez hata vermedi, şemsiyeni al diyor!', null, 0.4],
    ], i: [['@0:satırını', 'yaz', 6, `\n${IK2}try\n${IK2}{`], ['@0:satırını', 'arasina', 9, 'p.send', IK], ['@0:alıyorum', 'yaz', 8, `\n${IK3}${FIRLAT}\n`], ['@1:catch', 'ekle', 11, `${IK2}}\n${IK2}catch (e)\n${IK2}{\n${IK2}}`], ['@1:sebep', 'kod', D3S1], ['@1:sebep', 'odak', [15]], ['@1:haber', 'kod', D3S], ['@1:haber', 'odak', [16]], ['@2', 'odak', null], ...BAS('@2:kapatıp', 'web'), ...CALZ('@2:kapatıp+26'), SOH('@2:hata'), ['@2:şemsiyeni', 'kutla', 'sohbet']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Ödül hangi sebeple okunamazsa okunamasın, oyuncu görevdeki cümleyi görsün, sebep de günlüğe yazılsın.',
    ], i: [['@0:ödül', 'fare', AT(B3, 'JSON.parse')], GRV('@0:görevdeki')]},
    // ---- 4: soru ----
    {ad: 'soru', soru: 4, bolum: 'Gizli adres', duzen: 'soru', on: 0.4, c: [
      'Kısa bir soru. Bazı adresler anahtar gibidir, bilen herkes o kanala yazar. Sen adresi scriptin içine yazdın, scripti de arkadaşına verdin. Sorun ne?',
    ]},
    // ---- 5: defterden ver ----
    {ad: 'firin', bolum: 'Rafa diz', gosteri: true, adim: 5, kod: B5, ortam: O5, duzen: 'tahta', on: 0.4, art: 1.1, c: [
      'Fırıncı, her müşteri için değirmene koşmaz. Sabah gider, ekmeği rafa dizer. Müşteri raftan alır.',
      'Değirmen kapalıysa rafı boşaltmaz. Dünkü ekmek, hiç yoktan iyidir.',
      'Senin rafın, sunucunun defteri. Yenileyen siteye gider, veren yalnız deftere bakar.',
      'Herkes kendi isteğini atsaydı, on birincisi hata verirdi.',
    ], perde: {gorsel: RAFTA}},
    {ad: 'defter', gosteri: true, adim: 5, kod: D5H('hava.json'), ortam: OH5, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Hava da öyle. Listeyi yeniliyorum, yağmurlu deftere yazıldı. Artık soran herkes cevabı anında alıyor.',
      ['Site bugün başka bir yazı yollasın, içinde hava satırı olmasın. Yeniliyorum. Defterde undefined yazıyor!', null, 0.3],
    ], i: [...BAS('@0:yeniliyorum', 'fonk/yenile'), DEFT('@0:deftere'), CAL('@0:soran'), SOH('@0:anında'), ['@1:başka', 'degistir', 1, 'hava.json', 'bakim.json'], ...BAS('@1:yeniliyorum', 'fonk/yenile'), DEFT('@1:defterde'), ['@1:undefined', 'isaret', 'defter', '@son']]},
    {ad: 'defter2', gosteri: true, adim: 5, kod: D5H('bakim.json'), ortam: {...OH5, sunucuDefter: {hava: 'yağmurlu'}, sira: 2}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Defter düzeldi, araya bir soru koyuyorum. Gelen, gerçekten bir yazı mı? Değilse fırlat.',
      ['Aynı bozuk sayfayı yeniden istiyorum. Defter yerinde duruyor, uyarı da günlükte.', null, 0.3],
      ['Oku, denetle, en son yaz.', null, 0.2],
    ], i: [DEFT('@0'), ['@0:soru', 'ekle', 9, `\n${IK3}${HTUR}`], ...BAS('@1:yeniden', 'fonk/yenile'), DEFT('@1:defter'), SOH('@1:uyarı'), ['@2:oku', 'odak', [9]], ['@2:denetle', 'odak', [11]], ['@2:yaz', 'odak', [13]]]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. yenile, yalnız sağlam cevapta deftere yazsın, değilse günlüğe uyarı bıraksın.',
      'main siteye hiç gitmesin. Defterdeki ödülden bir tane versin, defter boşsa ekmek versin.',
    ], i: [['@0:yenile', 'fare', AT(B5, 'function yenile')], GRV('@0:deftere'), ['@1:main', 'fare', AT(B5, 'function main')], GRV('@1:ekmek')]},
    // ---- 6: boss duyurusu ----
    {ad: 'boss', bolum: 'Zor hali: boss düştü', gosteri: true, adim: 6, kod: B6, ortam: {...O6, http: {...O6.http, izin: ''}, sira: 1}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Şimdi ters yön. Boss ölünce kanala haber gidiyor. Ama bugün kapıda izin yok.',
      ['Bossu devirdim. Duyuru satırı hata verdi, altındakiler hiç çalışmadı. Elmasım gelmedi!', null, 0.3],
    ], i: [['@0:kanala', 'fare', AT(B6, 'c.httpPost(')], ...BAS('@1', 'tetik/oldur'), ['@1:hata', 'fare', AT(B6, 'c.httpPost(')], ['@1:altındakiler', 'odak', [NO(B6, 'p.giveItem'), NO(B6, 'p.send')]], ['@1:elmasım', 'fare', 'hotbar']]},
    {ad: 'kusurlar', gosteri: true, adim: 6, kod: B6, ortam: O6, duzen: 'tahta', on: 0.4, art: 1.2, c: [
      'Haberi ağın içinden yolla. Gitmezse gitmesin, elmas yine gelsin.',
      'Bossun adında tırnak varsa, elle yazdığın JSON bozulur. stringify bozmaz.',
      'Gizli adresi scripte yazma, sunucunun defterinden oku.',
    ], perde: {gorsel: KUSUR}},
    {ad: 'can', gosteri: true, adim: 6, kod: D6C, ortam: OH6, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Son iş. Üç boss peş peşe düşerse kanal üç kez çalar. Dan, dan, dan!',
      ['Çalınca saati deftere yazıyorum. Üstünden altmış bin milisaniye, yani bir dakika geçmediyse, dönüyorum.', null, 0.2],
      ['Yine üç kez basıyorum. Tek dan! Saati mektuptan önce yaz. Yoksa peş peşe düşen boss, eski saati görür.', null, 0.3],
    ], i: [...BAS('@0:peş', 'fonk/main'), ...BAS('@0:düşerse', 'fonk/main'), ...BAS('@0:çalar', 'fonk/main'), ['@1:saati', 'ekle', 4, '\n    st.setNumber("can.son", simdi);'], ['@1:altmış', 'ekle', 4, '\n    if (simdi - st.getNumber("can.son") < 60000) return;'], ...BAS('@2', 'fonk/main', 'fonk/main', 'fonk/main'), SOH('@2:tek'), ['@2:saati', 'isaret', '8:st.setNumber', '@son']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende, duyur fonksiyonunu düzelt. Adres defterden gelsin, JSON’u stringify yazsın, dakikada en çok bir duyuru gitsin.',
      'Duyuru gitmese de oyuncu beş elmasını alsın.',
    ], i: [['@0:duyur', 'fare', AT(B6, 'function duyur')], ['@0:adres', 'fare', AT(B6, '"https:')], ['@1:elmasını', 'fare', AT(B6, 'p.giveItem')]]},
    // ---- 7: kendi oyunun ----
    {ad: 'sira7', bolum: 'Kendi oyununda yap', gorev: 7, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi oyununda, beş kısa iş. Yaptıkça işaretle. İlk iş, sitenin adını izin listesine yazmak.',
    ], i: [['@0:kendi', 'fare', 'madde-0'], ['@0:ilk', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kod: C6, ortam: O6, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. İstek mektuptur, cevap fonksiyona sonra gelir.',
      'Kullanmadan önce üç soru. Zarf iyi mi, yazı sağlam mı, beklediğin satır içinde mi?',
      'Oyuncu siteyi beklemez. Site deftere, oyuncu defterden.',
      'Gizli adres scriptte durmaz, izin listesi dar kalır.',
    ], perde: {gorsel: OZET([['Cevap, fonksiyona sonra gelir', '@0:cevap'], ['isOk(), JSON.parse, beklenen satır', '@1:zarf'], ['Site deftere, oyuncu defterden', '@2'], ['Gizli adres defterde, liste dar', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Sunucun artık dışarıyla konuşuyor, site çökse de oyun sürüyor. Eline sağlık! Sıradaki derste, yedek almayı ve bozulan bir günü geri almayı göreceğiz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [
        ...LISTEHATA.map(([ad, kod]) => ({ad, bitti: {yok: kod}})), {ad: 's1-ad', bitti: {kod: '"http_allowed_hosts":"\\s*(?:' + ONEK('kasaba.example.com') + '|' + ONEK('https://') + '|\\*[^"]*|[^"]*[/,][^"]*)"'}},
        {ad: 'k1-dene', bitti: [{yapti: '^(calistir|f6):odul'}, {kod: DOLU}]}, {ad: 'k1-kapat', bitti: [{acik: false}, {panel: HOST}, {kod: DOLU}]}, {ad: 'k1-mclib', bitti: [{panel: HOST}, {kod: TAMAM}]}, {ad: 'k1-yaz', bitti: {kod: TAMAM}}, {ad: 'k1-yeniden', bitti: {kod: '^$'}},
      ],
      durum: [
        ...[...LISTEHATA, ['s1-genis', IZ + '[^"]*\\*'], ['s1-fazla', IZ + '[^"]*,\\s*[^"\\s]']].flatMap(([ad, kod]) => [{hata: null, kod, ad}, {hata: 'oyunda', kod, ad}]),
        ...[null, 'oyunda'].flatMap((hata) => [{hata, neden: 'is not in scripts\\.http_allowed_hosts', ad: 's1-ad'}, {hata, neden: 'http_allowed_hosts is empty', ad: 's1-kapali'}]),
        {neden: '^Scriptler bölümünde', kod: '"http_allowed_hosts":"kasaba', ad: 's1-dene', iyi: true}, {neden: 'ondan önce çalışmış', ad: 's1-yeniden', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', hicsohbet: 's2-sus', eksik: 's2-sus', sonsuz: 's2-dongu', bostirnak: null},
      durum: [
        {hata: null, kod: '\\b(?:while|do)\\b', ad: 's2-dongu', yer: '~while'}, {hata: null, kod: 'cevapGeldi\\(\\)|httpGet\\([^\\n]*,\\s*\\w+\\([^)]*\\)\\s*\\)', ad: 's2-parantez', yer: '~httpGet(', yazi: 'Fonksiyonun yalnız adını ver: cevapGeldi. Parantez onu hemen çalıştırır.'},
        {hata: null, neden: 'c2 is not', ad: 's2-c2', yer: '~c2.getSubject()', yazi: 'c2 yalnız cevabın fonksiyonunda yaşar. Bu satırı oraya taşı.'}, {hata: null, neden: 'odul is not', ad: 's2-odulyok', yer: '~+ odul', yazi: 'odul kutusu notun içinde kaldı. Gönderme satırını da oraya taşı.'}, {hata: null, neden: 'Invalid JSON', ad: 's2-govde', yer: '~JSON.parse', yazi: 'Mektubun kendisini değil, içindeki yazıyı çevir: cevap.getBody()'},
        {kod: 'scheduleScript', ad: 's2-bekle', yer: '~scheduleScript'}, {kod: '=\\s*c\\.httpGet', ad: 's2-dondur', yer: '~httpGet'}, {yok: 'httpGet', ad: 's2-elle', yer: '~send('}, {neden: 'getirme|öncesinde bir de undefined|Cevap gelmeden undefined', ad: 's2-ikisi', yer: '~c.getSubject().send'}, {neden: 'Şimdi undefined', yok: 'JSON\\.parse', ad: 's2-coz', yer: '~getBody()'}, {neden: 'Şimdi undefined', ad: 's2-ayni', yer: '~send('}, {neden: '^Sohbete sitedeki', ad: 's2-sus', yer: '~JSON.parse', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', hicsohbet: 's3-bos', eksik: 's3-bos'},
      durum: [
        {hata: null, kod: '\\btry\\b', yok: '\\bcatch\\b', ad: 's3-catchsiz', yer: '~try', yazi: 'try tek başına durmaz. Süslü parantezi kapat, altına catch (e) { ... } ekle.'}, {hata: null, kod: 'try\\s*\\{\\s*c\\.httpGet', ad: 's3-disarida', yer: '~try'}, {hata: null, neden: 'warning is not', ad: 's3-cagri', yer: '~mappet.', yazi: 'Günlük araya girer: mappet.getLogger().warning(...)'}, {hata: null, kod: 'isOk(?!\\s*\\()', ad: 's3-parantez', yer: '~isOk', yazi: 'Sormak için parantez ister: cevap.isOk()'},
        {hata: null, kod: 'if\\s*\\(\\s*cevap\\.isOk\\(\\)\\s*\\)\\s*\\{?\\s*throw', ad: 's3-ters', yer: '~if (cevap.isOk', yazi: 'Zarf iyi değilse fırlat. Başına ünlem: if (!cevap.isOk())'}, {hata: null, neden: 'Durum 404', yok: 'try|isOk|getError|getStatus', ad: 's3-ayni', yer: '~JSON.parse'}, {hata: null, neden: 'Durum 404', yok: 'isOk|getStatus', kod: 'getError', ad: 's3-sebep0', yer: '~getError()'}, {hata: null, neden: 'Durum 404', ad: 's3-isok', yer: '~JSON.parse', iyi: true}, {hata: null, neden: 'Invalid JSON', ad: 's3-bozuk', yer: '~JSON.parse', iyi: true},
        {neden: 'görmeli|haber almalı', kod: 'catch[\\s\\S]*\\.send\\(', ad: 's3-cumle', yer: '~catch', yazi: 'Yazı tam böyle: Ödül bugün öğrenilemedi.'}, {neden: 'görmeli|haber almalı', yok: 'getLogger', ad: 's3-bos', yer: '~catch'}, {neden: 'görmeli|haber almalı', ad: 's3-sus', yer: '~catch', iyi: true},
        {neden: '^Sebep günlüğe', kod: 'getLogger', ad: 's3-duzey', yer: '~getLogger', yazi: 'Görev uyarı düzeyini istiyor: getLogger().warning(...)'}, {neden: '^Sebep günlüğe', ad: 's3-gunluk', yer: '~catch', iyi: true}, {neden: 'günlükte "', ad: 's3-sebep', yer: '~getLogger'}, {neden: '404 yazmıyor', ad: 's3-yalnizhata', yer: '~getError()'}, {neden: '^Site cevap verdiğinde', ad: 's3-hepsi', yer: '~JSON.parse'},
      ],
    },
    4: {soru: ['s4-goremez', 's4-eskir', 's4-dogru'], ipucu: ['s4-ipucu']},
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2', 's5-ipucu3'], goster: 's5-goster', tani: {degismedi: 's5-ayni', hicsohbet: 's5-main', eksik: 's5-yazmadi'},
      durum: [
        {hata: null, neden: 'odul is not', ad: 's5-hemen', yer: '~odul)', yazi: 'odul kutusu yalnız cevabın içinde yaşar. Deftere yazan satırı oraya al.'}, {neden: '^main bir web|\\nmain bir web', yok: 'function yenile\\(c\\)\\s*\\{\\s*\\w', ad: 's5-ayni', yer: '~function yenile'}, {neden: 'main bir web', ad: 's5-main', yer: '~function main', iyi: true}, {neden: '^Defterde', yok: 'function yenile\\(c\\)\\s*\\{\\s*[\\w/]', ad: 's5-yenile', yer: '~function yenile', iyi: true},
        {neden: '^Defterde', yok: 'setString', ad: 's5-yazmadi', yer: '~JSON.parse', iyi: true}, {neden: '^Defterde', kod: 'getSubject\\(\\)\\.getStates\\(\\)\\.setString', ad: 's5-kimin', yer: '~setString'}, {neden: '^Defterde', ad: 's5-ad', yer: '~setString', yazi: 'Yazan da okuyan da aynı adı kullanmalı: "gunun_odulu"'}, {hata: null, neden: 'Invalid JSON', ad: 's5-korumasiz', yer: '~JSON.parse', iyi: true}, {neden: 'defter boştu', ad: 's5-yedeksiz', yer: '~getString(', iyi: true},
        {neden: '^İlk okumada', kod: '=\\s*"minecraft:bread"\\s*;', ad: 's5-ekmekyaz', yer: '~= "minecraft:bread"'}, {neden: '^İlk okumada', kod: 'setString[\\s\\S]*(?:typeof|throw "|!odul)', ad: 's5-sirasi', yer: '~setString'}, {neden: '^İlk okumada', ad: 's5-tur', yer: '~setString', iyi: true}, {neden: 'gövdesindeki yazı', ad: 's5-isok', yer: '~JSON.parse', iyi: true}, {neden: 'uyarı yazılmadı', ad: 's5-gunluk', yer: '~catch', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2', 's6-ipucu3'], goster: 's6-goster', tani: {degismedi: 's6-ayni', hicsohbet: 's6-satir', eksik: 's6-surekli'},
      durum: [
        {hata: null, neden: '"?st"? is not', ad: 's6-st', yer: '~st.getString', yazi: 'st kutusu yok: var st = c.getServer().getStates();'}, {hata: null, neden: 'getNumber', kod: 'getSubject\\(\\)\\.getStates', ad: 's6-kimin', yer: '~getSubject().getStates', yazi: 'c.getSubject() burada ölen boss. Defter sunucuda: c.getServer().getStates()'}, {hata: null, neden: 'bozuk JSON', yok: 'stringify|getStates|try', ad: 's6-ayni', yer: '~c.httpPost'}, {hata: null, neden: 'bozuk JSON', ad: 's6-json', yer: '~\'{"content'}, {neden: '^content satırında', ad: 's6-content', yer: '~stringify'}, {neden: '^Tür ', ad: 's6-tur', yer: '~httpPost', yazi: 'Üçüncü bilgi mektubun türü: "application/json"'},
        {hata: null, neden: 'siteye 0', kod: 'getNumber\\([^\\n]*>\\s*\\d|>\\s*60000', ad: 's6-ters', yer: '~getNumber', yazi: 'Bir dakikadan az geçtiyse dönmeli: < 60000'}, {hata: null, neden: 'siteye 0', kod: 'setNumber\\("duyuru\\.son"[\\s\\S]*getNumber\\("duyuru\\.son"', ad: 's6-sira', yer: '~setNumber'}, {hata: null, neden: 'siteye 0', ad: 's6-satir', yer: '~getString'},
        {neden: 'duyuru gitti\\.', kod: 'function\\s*\\(cevap[\\s\\S]*setNumber', ad: 's6-gec', yer: '~setNumber'}, {neden: 'duyuru gitti\\.', kod: 'getNumber', yok: 'setNumber', ad: 's6-yazmadi', yer: '~getNumber', iyi: true}, {neden: 'duyuru gitti\\.', kod: 'getNumber[\\s\\S]*setNumber', ad: 's6-milis', yer: '~getNumber', yazi: 'Bir dakika 60000 milisaniyedir.'}, {neden: 'duyuru gitti\\.', ad: 's6-surekli', yer: '~httpPost', iyi: true}, {neden: '^Bir dakikadan', ad: 's6-birdaha', yer: '~duyuru.son'},
        {hata: null, neden: 'request refused', ad: 's6-try', yer: '~httpPost', yazi: 'İstek o satırda hata verirse altı çalışmaz. httpPost satırını try içine al.', iyi: true}, {neden: 'web adresi duruyor', ad: 's6-adres', yer: '~https:', iyi: true},
      ],
    },
    7: {dogru: ['s7-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Kodda yukarıda duruyor, ama cevap gelene kadar bekliyor.'], i: [['@0:yukarıda', 'isaret', AT(B2, 'odul = JSON.parse')]]},
    'dokun-yakin': {c: ['En altta yazıyor, ama mektubu beklemez, hemen çalışır. Cevap gelince çalışan satır hangisi?'], i: [['@0:cevap', 'odak', [5, 6, 7, 8]]]},
    'dokun-uzak': {c: ['O satır hemen çalışıp biter. Cevabın gelmesini bekleyen satırı ara.'], i: [['@0:bekleyen', 'odak', [5, 6, 7, 8]]]},
    // ---- 1. İzin ----
    'k1-dene': {c: ['odul scripti açık duruyor. Altındaki Çalıştır düğmesine bas, hatayı gör.'], i: IS('@0:düğmesine', 'calistir')},
    'k1-kapat': {c: ['Hatayı gördün. İzin listesi başka bir panelde, bu paneli kapat.'], i: IS('@0:kapat', 'kapat')},
    'k1-mclib': {c: ['Oyunun altındaki McLib paneli düğmesine bas.'], i: IS('@0:düğmesine', 'mclibAc')},
    'k1-yaz': {c: ['Adresler kutusuna sitenin adını yaz. Kasaba, nokta, example, nokta, com.'].map((x) => [x, 'Adresler kutusuna sitenin adını yaz. Kasaba, nokta, egzampıl, nokta, kom.']), i: [...IS('@0:kutusuna', HOST)]},
    'k1-yeniden': {c: ['Adres tamam! Açık panel varsa kapat, sonra odul scriptini çalıştır.'], i: [['@0:kapat', 'fare', 'panel:kapat'], ['@0:scriptini', 'fare', 'panel:f6']]},
    's1-dogru': {c: ['Kapı yalnız bir siteye açık. Scriptin artık cevabını alıyor!'], i: [['@0', 'kutla', 'oyun'], SOH('@0:cevabını')]},
    's1-kapali': {c: ['İzin listesi boş, görevli kimseyi çıkarmıyor. O liste McLib panelinde. Bu paneli kapat, onu aç.'], i: [['@0', 'fare', 'hata'], ['@0:kapat', 'fare', 'panel:kapat']]},
    's1-https': {c: ['Görevli yalnız sitenin adını tanır. Baştaki https kısmını, iki eğik çizgiyle birlikte sil.'], i: IS('@0:baştaki', HOST)},
    's1-sayfa': {c: ['Sonunda sayfa adı kalmış. Eğik çizgiyi ve ardını sil, yalnız sitenin adı kalsın.'], i: IS('@0:sil', HOST)},
    's1-yildiz': {c: ['Tek başına yıldız bir ad sayılmaz, kapı hâlâ kapalı. Onun yerine sitenin tam adını yaz.'], i: IS('@0:sitenin', HOST)},
    's1-yildizalt': {c: ['Yıldızlı ad yalnız alt sitelere izin verir, sitenin kendisi dışarıda kalır. Yıldızı ve noktasını sil.'], i: IS('@0:sil', HOST)},
    's1-genis': {c: ['Bu yıldız çalışır, ama kapıyı başka sitelere de açar. Yerine kasaba sitesinin tam adını yaz.'], i: IS('@0:yerine', HOST)},
    's1-fazla': {c: ['Listede birden çok ad var. Bu iş için yalnız kasaba sitesi yeter, ötekini sil.'], i: IS('@0:ötekini', HOST)},
    's1-ad': {c: ['Listedeki ad, scriptin gittiği siteyle aynı değil. Görevdeki adla harf harf karşılaştır.'], i: [...IS('@0:listedeki', HOST), GRV('@0:görevdeki')]},
    's1-yeniden': {c: ['Liste tamam! Ama script izinden önce çalışmıştı, cevap daha gelmedi. Paneli kapat, scripti bir daha çalıştır.'], i: [['@0:kapat', 'fare', 'panel:kapat'], ['@0:çalıştır', 'fare', 'panel:f6']]},
    's1-dene': {c: ['Liste tamam! Geriye odul scriptini çalıştırmak kaldı. Paneli aç ve çalıştır.'], i: IS('@0:paneli', 'panelAc')},
    's1-goster': {gosteri: true, kurulum: KUR1(), ortam: O1, panel: 'scripts/odul', duzen: 'oyun', c: [
      ['Çalıştırıyorum. Hata, listenin boş olduğunu söylüyor.', null, 0.3], ['McLib panelindeki kutuya, yalnız sitenin adını yazıyorum.', null, 0.2], ['Kapatıp yeniden çalıştırıyorum. Cevap geldi!', null, 0.5],
    ], i: [...BAS('@0', 'calistir'), ['@0:hata', 'fare', 'hata'], ['@0!', 'panelkapat'], ...BAS('@1', 'mclibAc'), YAZ('@1:kutuya', HOST, 'kasaba.example.com'), ['@2', 'panelkapat'], ...BAS('@2:yeniden', 'f6'), SOH('@2:cevap')]},
    // ---- 2. Cevap sonra gelir ----
    's2-dogru': {c: ['Cevabı geldiği yerde kullandın. Oyun bir an bile durmadı!'], i: [KUT, SOH('@0:cevabı')]},
    's2-ayni': {c: ['undefined yazıyor, çünkü mektup daha yolda. Gönderme satırını notun içine taşı.'], i: [Y('@0:gönderme'), ['@0:notun', 'fare', AT(B2, 'odul = JSON.parse')]]},
    's2-dongu': {c: ['Döngü kutunun başında bekliyor. Script bitmeyince cevap gelemez, sunucu donar. Döngüyü sil, mesajı notun içine yaz.'], i: [Y('@0')]},
    's2-bekle': {c: ['Yirmi tick bekledin, ama cevap bu kez yetmiş tick sonra geldi. Süre tutma, mesajı notun içine yaz.'], i: [Y('@0')]},
    's2-parantez': {c: ['Sonuna parantez koyunca fonksiyon hemen çalışır, cevap daha gelmemiştir. Yalnız adını ver, parantezi sil.'], i: [Y('@0')]},
    's2-dondur': {c: ['İstek satırı cevabı geri vermez, hemen geçip gider. Cevap yalnız nota gelir. Mesajı notun içine yaz.'], i: [Y('@0')]},
    's2-ikisi': {c: ['Ödül geldi, güzel! Ama alttaki satır hâlâ boş kutuyu yazıyor. Onu sil.'], i: [Y('@0:alttaki')]},
    's2-c2': {c: ['c2 yalnız notun içinde yaşar. Bu satırı da notun içine taşı.'], i: [Y('@0')]},
    's2-odulyok': {c: ['Ödül kutusu notun içinde kaldı, buradan görünmez. Gönderme satırını onun yanına taşı.'], i: [Y('@0')]},
    's2-govde': {c: ['Mektubun kendisini çevirmeye çalışıyorsun. Cevaptan içindeki yazıyı iste, sonra çevir.'], i: [Y('@0')]},
    's2-coz': {c: ['Gelen daha düz bir yazı, içinden ödül alınmaz. Onu JSON parse ile nesneye çevir.'], i: [Y('@0')]},
    's2-elle': {c: ['Elle yazılan ödül yarın eskir, sitedeki ise değişir. Adı siteden gelen cevaptan al.'], i: [Y('@0')]},
    's2-sus': {c: ['Cevap geldi, ama sohbete yazan yok. Notun içine gönderme satırını ekle.'], i: [Y('@0')]},
    's2-ipucu': {c: ['İki satırı buluştur. Ödülü alan satırla sohbete yazan satır, aynı süslü parantezin içinde dursun.'], i: [['@0:ödülü', 'fare', AT(B2, 'odul = JSON.parse')], ['@0:sohbete', 'fare', AT(B2, 'c.getSubject().send')]]},
    's2-ipucu2': {c: ['Notun içinde oyuncuyu c2’den al. Ödül kutusunu da orada aç, yukarıdaki boş kutuya gerek kalmaz.'], i: [['@0:oyuncuyu', 'fare', AT(B2, 'c.getSubject().send')], ['@0:yukarıdaki', 'fare', AT(B2, 'var odul;')]]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, c: [
      ['Gönderme satırını alıp notun içine koyuyorum. Oyuncu c2’den geliyor.', null, 0.2], ['Ödül kutusunu da içeride açıyorum, yukarıdaki boş kutu gitti.', null, 0.2], ['Çalıştırıyorum. Bugünün ödülü elmas!', null, 0.6],
    ], i: [['@0', 'fare', AT(B2, 'c.getSubject().send')], ['@0:alıp', 'kod', [...B2.slice(0, 8), '}']], ['@0:notun', 'ekle', 7, '\n' + IK2 + YAZ2('c2')], ['@1:içeride', 'kod', C2], ['@1:içeride', 'odak', [5]], ...CALZ('@2'), ['@2:elmas', 'fare', 'sohbet']]},
    // ---- 3. Kötü haber ----
    's3-dogru': {c: ['Dört zarfın dördünde de oyuncu ne olduğunu biliyor, sebep de günlükte!'], i: [KUT]},
    's3-ayni': {c: ['Site kapanınca script hata veriyor, oyuncu hiçbir şey görmüyor. Notun içini try ve catch ile sar.'], i: [Y('@0:notun')]},
    's3-catchsiz': {c: ['Ağ yarım kaldı. try’ın süslü parantezini kapat, altına catch ekle.'], i: [Y('@0')]},
    's3-disarida': {c: ['Ağ, mektubu verirken açık. Cevap geldiğinde çoktan toplanmış oluyor. try’ı notun içine al.'], i: [Y('@0')]},
    's3-cagri': {c: ['Uyarı Mappet’e değil, onun günlüğüne yazılır. Araya günlüğü isteyen emri koy.'], i: [Y('@0')]},
    's3-parantez': {c: ['Soruyu yazdın ama sormadın. Zarfı soran emrin sonuna aç kapa parantez koy.'], i: [Y('@0')]},
    's3-ters': {c: ['Şart ters duruyor, iyi zarfı fırlatıyor. Başına bir ünlem koy.'], i: [Y('@0')]},
    's3-sebep0': {c: ['Olmayan sayfada hata yazısı boştur, çünkü site cevap vermiştir. Hata var mı diye değil, zarf iyi mi diye sor.'], i: [Y('@0')]},
    's3-isok': {c: ['Bozuk yazıyı ağ tutuyor, güzel! Ama olmayan sayfadan undefined geldi. try’ın başında, zarf iyi değilse fırlat.'], i: [Y('@0:zarf')]},
    's3-bozuk': {c: ['Üç zarf tamam! Dördüncüde durum iyi, yazı bozuk. Çeviren satırı da try içine al.'], i: [Y('@0:çeviren')]},
    's3-cumle': {c: ['Oyuncuya haber gidiyor, yalnız cümle farklı. Görevdeki yazıyı harfi harfine kullan.'], i: [Y('@0'), GRV('@0:görevdeki')]},
    's3-bos': {c: ['Ağ düşeni tuttu, ama kimseye söylemedi. catch içine iki satır yaz. Sebep günlüğe, haber oyuncuya.'], i: [Y('@0:catch')]},
    's3-sus': {c: ['Sebep günlükte, güzel! Oyuncu ise hâlâ bekliyor. catch içinde ona görevdeki cümleyi yaz.'], i: [Y('@0:catch'), GRV('@0:görevdeki')]},
    's3-duzey': {c: ['Günlüğe yazdın, ama başka bir düzeyde. Görev uyarı istiyor, emrin adını warning yap.'], i: [Y('@0')]},
    's3-gunluk': {c: ['Oyuncu haberini alıyor! Sen ise sebebi bilmiyorsun. catch içinde günlüğe bir uyarı bırak.'], i: [Y('@0:catch')]},
    's3-sebep': {c: ['Günlükteki yazı sebebi anlatmıyor. Fırlatırken hata yazısını ver, o boşsa durum sayısını.'], i: [Y('@0')]},
    's3-yalnizhata': {c: ['Olmayan sayfada hata yazısı boş, günlükte bir şey okunmuyor. Yanına veya koyup durum sayısını yaz.'], i: [Y('@0')]},
    's3-hepsi': {c: ['Ödül yazıldı, ardından öğrenilemedi de dedi. O cümle yalnız catch içinde kalsın.'], i: [Y('@0')]},
    's3-ipucu': {c: ['try’ın ilk satırı zarfı sorar. İyi değilse fırlat. Hata yazısını, o boşsa durum sayısını.'], i: [GRV('@0')]},
    's3-ipucu2': {c: ['catch içinde iki satır var. Biri sebebi günlüğe, öteki görevdeki cümleyi oyuncuya yazar.'], i: [GRV('@0:görevdeki')]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, c: [
      ['Ödülü ağın üstüne alıyorum. Zarf iyi değilse sebebi fırlatıyorum.', null, 0.2], ['Altına catch. Sebep günlüğe, haber oyuncuya.', null, 0.2], ['Siteyi kapatıp çalıştırıyorum. Hata yok, haber var!', null, 0.6],
    ], i: [['@0', 'degistir', 5, 'getSubject(),', 'getSubject();'], ['@0', 'degistir', 6, IK3 + 'odul = ' + ACO + ';', ''], ['@0:ağın', 'yaz', 7, `${IK2}try\n${IK2}{\n${IK3}${FIRLAT}\n`], ['@0:sebebi', 'arasina', 11, 'p.send', IK], ['@0:sebebi', 'degistir', 11, '+ odul', '+ ' + ACO], ['@1', 'ekle', 11, `${IK2}}\n${IK2}catch (e)\n${IK2}{\n${IK3}${GUNLUK}\n${IK3}${OGREN}\n${IK2}}`], ...BAS('@2:kapatıp', 'web'), ...CALZ('@2:kapatıp+26'), SOH('@2:haber')]},
    // ---- 4. Soru ----
    's4-goremez': {c: ['Oyuncular göremez, orası doğru. Peki scripti açan arkadaşın ne görür?']},
    's4-eskir': {c: ['Keşke eskiseydi! Sen değiştirene kadar çalışır. Peki onu öğrenen biri ne yapabilir?']},
    's4-dogru': {c: ['Evet! Adresi bir kez sunucu konsolundan deftere yaz, script oradan okusun. Paylaşınca adres sende kalır.']},
    's4-ipucu': {c: ['Adres bir anahtar. Scripti verince anahtar kimin eline geçiyor?']},
    // ---- 5. Günün ödülü ----
    's5-dogru': {c: ['Oyuncu hiç beklemiyor. Site çökse bile ödülü rafta hazır!'], i: [KUT]},
    's5-ayni': {c: ['main her basışta siteye gidiyor. yenile ile başla. Siteyi o okusun, ödülü deftere yazsın.'], i: [['@0:yenile', 'isaret', AT(B5, 'function yenile')]]},
    's5-yenile': {c: ['main defterden okuyor, güzel! Ama deftere yazan yok. yenile siteyi okusun, ödülü yazsın.'], i: [Y('@0:yenile')]},
    's5-main': {c: ['yenile işini yapıyor! Ama main hâlâ siteye gidiyor. Ödülü defterden okusun, defter boşsa ekmek versin.'], i: [Y('@0:main')]},
    's5-ekmekyaz': {c: ['Site çökünce deftere ekmek yazıldı, dünkü elmas silindi. Kötü cevapta deftere hiç dokunma.'], i: [Y('@0'), DEFT('@0:deftere#2')]},
    's5-korumasiz': {c: ['Deftere yazıyorsun, güzel! Ama kötü cevap scripti düşürüyor. Notun içini try ve catch ile sar.'], i: [Y('@0:notun')]},
    's5-yedeksiz': {c: ['Defter ilk gün boştur, oyuncu eli boş döndü. Okuduğun ödülün yanına veya koy, ekmeği yaz.'], i: [Y('@0:okuduğun')]},
    's5-isok': {c: ['Site dört yüz dört dedi, içindeki yazı yine de ödül sayıldı. try’ın başında zarfı sor.'], i: [Y('@0:zarfı')]},
    's5-tur': {c: ['İçinde odul satırı olmayan bir cevap geldi, dünkü elmas silindi. Deftere yazmadan, gelen bir yazı mı diye sor.'], i: [Y('@0:deftere')]},
    's5-gunluk': {c: ['Defter korunuyor, güzel! Ama sebebini kimse bilmiyor. catch içinde günlüğe bir uyarı bırak.'], i: [Y('@0:catch')]},
    's5-kimin': {c: ['Ödül, oyuncunun kendi defterine yazıldı. Günün ödülü herkesin, onu sunucunun defterine yaz.'], i: [Y('@0'), DEFT('@0:sunucunun')]},
    's5-ad': {c: ['Deftere yazılıyor, ama okurken bulunmuyor. İki yerde de aynı adı kullan. gunun_odulu.'], i: [Y('@0'), GRV('@0:aynı')]},
    's5-sirasi': {c: ['Soru doğru ama geç geldi, deftere çoktan yazılmış. Yazan satırı en sona al.'], i: [Y('@0')]},
    's5-yazmadi': {c: ['Siteyi okudun, ödül elinde! Şimdi onu sunucunun defterine yaz.'], i: [Y('@0')]},
    's5-hemen': {c: ['Deftere yazan satır, cevap gelmeden çalışıyor. Onu notun içine, en sona al.'], i: [Y('@0')]},
    's5-ipucu': {c: ['İşi ikiye böl. yenile siteyi okur, deftere yazar. main yalnız defteri okur, eşyayı verir.'], i: [['@0:yenile', 'fare', AT(B5, 'function yenile')], ['@0:main', 'fare', 'editor']]},
    's5-ipucu2': {c: ['yenile içinde sıra şöyle. Zarf iyi mi, çevir, gelen bir yazı mı, en son deftere yaz.'], i: [['@0:yenile', 'fare', AT(B5, 'function yenile')], GRV('@0:deftere')]},
    's5-ipucu3': {c: ['main içinde defterdeki ödülü al. Yanına veya koyup ekmeği yazarsan, boş defterde ekmek gelir.'], i: [['@0:ödülü', 'fare', 'editor'], GRV('@0:ekmeği')]},
    's5-goster': {gosteri: true, kod: B5, ortam: O5, c: [
      ['main siteye gitmeyi bırakıyor. Defterden okuyor, defter boşsa ekmek veriyor.', null, 0.2], ['yenile siteye soruyor. Zarf iyi mi, gelen bir yazı mı? En son deftere yazıyor.', null, 0.2], ['Kötü cevabın sebebi de günlüğe düşüyor.', null, 0.2], ['Listeyi yeniliyorum, çalıştırıyorum. Elmas anında çantada!', null, 0.5],
    ], i: [['@0:bırakıyor', 'kod', K5([], OKU5())], ['@0:defterden', 'odak', [NO(K5([], OKU5()), 'getString')]], ['@1:soruyor', 'kod', K5(Y5([FIRLAT, '', AL2], []), OKU5())], ['@1:zarf', 'odak', [NO(C5, 'isOk')]], ['@1:gelen', 'kod', K5(Y5(D5.slice(0, 5), []), OKU5())], ['@1:gelen', 'odak', [NO(C5, 'typeof')]], ['@1:deftere', 'kod', K5(Y5(D5, []), OKU5())], ['@1:deftere', 'odak', [NO(C5, 'setString')]], ['@2:günlüğe', 'kod', C5], ['@2:günlüğe', 'odak', [NO(C5, 'warning')]], ['@3', 'odak', null], ...BAS('@3', 'fonk/yenile'), CAL('@3:çalıştırıyorum'), ['@3:elmas', 'fare', 'hotbar']]},
    // ---- 6. Boss duyurusu ----
    's6-dogru': {c: ['Kanal dakikada bir haber alıyor, elmas her durumda çantada, adres de yalnız sende!'], i: [KUT]},
    's6-ayni': {c: ['Bossun adındaki tırnak yazıyı bozdu. Dört kusur var, bununla başla. Gövdeyi stringify yazsın.'], i: [['@0:tırnak', 'isaret', AT(B6, '\'{"content"')]]},
    's6-json': {c: ['Bossun adındaki tırnak, elle yazdığın JSON’u bozuyor. Süslü parantezli bir nesne ver, yazıya stringify çevirsin.'], i: [Y('@0')]},
    's6-content': {c: ['Yazı sağlam gitti! Ama kanal, content adlı satırı arıyor. Nesnenin içindeki adı content yap.'], i: [Y('@0:nesnenin')]},
    's6-adres': {c: ['Çok güzel çalışıyor! Geriye adres kaldı, hâlâ scriptin içinde. Onu sunucunun defterinden oku.'], i: [Y('@0:adres'), DEFT('@0:defterinden')]},
    's6-try': {c: ['Kapı izin vermeyince istek satırı hata verdi, elmaslar da gelmedi. O satırı try içine al.'], i: [Y('@0')]},
    's6-surekli': {c: ['Üç boss, üç duyuru. Son duyurunun saatini deftere yaz, bir dakika geçmediyse dön.'], i: [Y('@0'), DEFT('@0:deftere')]},
    's6-gec': {c: ['Saat, cevap gelince yazılıyor. O arada ikinci boss da düştü ve haberi gitti. Saati istekten önce yaz.'], i: [Y('@0')]},
    's6-yazmadi': {c: ['Saate bakıyorsun, ama yazan yok. Defterde hep sıfır. İstekten önce yeni saati yaz.'], i: [Y('@0')]},
    's6-kimin': {c: ['Burada olayın sahibi oyuncu değil, ölen boss. Onun defteri yok. Sunucunun defterini iste.'], i: [Y('@0')]},
    's6-milis': {c: ['Bekleme kısa kaldı. Saat milisaniye sayar. Bir dakika, altmış bin milisaniyedir.'], i: [Y('@0')]},
    's6-birdaha': {c: ['İlk duyurudan sonra kanal hep susuyor. Saat yazılı mı diye değil, üstünden ne kadar geçti diye sor.'], i: [Y('@0')]},
    's6-ters': {c: ['Şart ters duruyor, ilk duyuru bile gitmiyor. Az zaman geçtiyse dönmeli, işareti çevir.'], i: [Y('@0')]},
    's6-satir': {c: ['Duyuru hiç gitmedi, adres boş gelmiş olabilir. Okuduğun adı defterdekiyle harf harf karşılaştır.'], i: [Y('@0'), DEFT('@0:defterdekiyle')]},
    's6-sira': {c: ['Yeni saati yazıp sonra ona bakıyorsun, fark hep sıfır çıkıyor. Bak, sonra yaz.'], i: [Y('@0')]},
    's6-tur': {c: ['Mektup gitti, ama türü başka. Kanal JSON bekliyor, türü application json olsun.'], i: [Y('@0')]},
    's6-st': {c: ['st adında bir kutu açılmamış. Fonksiyonun ilk satırında, sunucunun defterini ona koy.'], i: [Y('@0')]},
    's6-ipucu': {c: ['Başta üç kutu aç. Sunucunun defteri, içindeki gizli adres, şimdiki saat.'], i: [DEFT('@0:defteri'), GRV('@0:gizli')]},
    's6-ipucu2': {c: ['Adres boşsa, ya da son duyurudan beri bir dakika geçmediyse dön. Sonra yeni saati yaz.'], i: [GRV('@0:son')]},
    's6-ipucu3': {c: ['İstek satırını try içine al. catch günlüğe uyarı yazsın, ama adresi oraya yazmasın.'], i: [['@0:istek', 'fare', AT(B6, 'c.httpPost(')]]},
    's6-goster': {gosteri: true, kod: B6, ortam: O6, c: [
      ['Üç kutu açıyorum. Sunucunun defteri, gizli adres, şimdiki saat.', null, 0.2], ['Adres yoksa ya da bir dakika geçmediyse dönüyorum. Geçtiyse yeni saati yazıyorum.', null, 0.2], ['Gövdeyi stringify yazıyor, istek ağın içinde. Gitmezse sebep günlükte.', null, 0.2], ['Boss düştü. Haber yola çıktı, beş elmas çantada!', null, 0.5],
    ], i: [['@0:açıyorum', 'kod', K6([...UST6(), '', ...POST('adres', ELLE)])], ['@0:sunucunun', 'odak', [3]], ['@0:gizli', 'odak', [4]], ['@0:şimdiki', 'odak', [5]], ['@1:adres', 'kod', K6([...UST6(), '', ERKEN, '', SAAT, '', ...POST('adres', ELLE)])], ['@1:adres', 'odak', [7]], ['@1:yeni', 'odak', [9]], ['@2:gövdeyi', 'kod', D6(UST6(), [ERKEN, '', SAAT], POST('adres', PAKET))], ['@2:gövdeyi', 'odak', [NO(C6, 'stringify')]], ['@2:gitmezse', 'kod', C6], ['@2:gitmezse', 'odak', [NO(C6, 'Duyuru gitmedi'), NO(C6, 'yollanamadı')]], ['@3', 'odak', null], ...BAS('@3', 'tetik/oldur'), SOH('@3:haber'), ['@3:elmas', 'fare', 'hotbar']]},
    // ---- 7. Kendi oyunun ----
    's7-dogru': {c: ['Kendi sunucun da artık dışarıyla konuşuyor, kapısı da dar. Çok iyi iş!'], i: [['@0', 'kutla', 'metin']]},
  },
  // Her denemeden önce dünya sıfırlanır: peş peşe çalıştırmalar açık istekleri biriktirir, onuncudan sonra istek reddedilir
  dene: Object.fromEntries(Object.entries(DENE).map(([n, l]) => [n, l.map(([ad, k]) => [ad, Array.isArray(k) && typeof k[0] === 'string' ? [['bas', 'sifirla'], ['kod', k], ['calistir']] : k])])),
}));
