// 79. ders: /mp profile. Dolu sunucuda ölç, listeyi oku, en pahalı işi düzelt, yeniden ölç. Sahne: elektrik faturası, liman, kümes, damlayan musluk. Biçim: ../OKU.md (panel adımları)
import {GIRIS, OZET, S, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const TEK = (h) => new RegExp(`(?<![\\p{L}\\p{N}_])${h}(?![\\p{L}\\p{N}_])`, 'gu');
const SOZ = [[/\btick/g, 'tik'], [TEK('profile'), 'profayl'], [TEK('mp'), 'em pi'], [TEK('start'), 'sıtart'], [TEK('load'), 'loud'], [TEK('slow'), 'slov'], [TEK('main'), 'meyn']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
const ic = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'], BL = (sart, ...s) => [sart, '{', ...ic(s), '}'], DEG = (l, ...d) => l.map((x) => d.reduce((a, [e, y]) => a.replace(e, () => y), x));
// ---- Kurulum parçaları ----
const TT = (ad, siklik = 1) => ({tur: 'script', siklik, ad, fonksiyon: '', satirici: false, kod: ''}), DS = (id, degil) => ({tur: 'state', degil, veya: false, id, kiyas: '==', deger: 1, metin: '', hedef: 'global'});
const BOLGE = (ad, giris, kosul, bx, bz, o) => ({id: 'region', ad, x: 0, y: 64, z: 8, gecilir: true, varlik: true, etkin: {kip: 'kosul', ifade: '', bloklar: kosul.map((k, i) => DS(k, i > 0))}, gecikme: 0, siklik: 1, giris: [TT(giris)], cikis: [], tik: [], durumYaz: false, durum: '', hedef: 'global', eklemeli: true, birKez: false, sekiller: [{tur: 'box', x: 0, y: 1, z: 0, bx, by: 4, bz}], ...o});
/** Bir alandaki blokları sayıp sunucunun defterine yazan script. ust: baştaki kutular, dongu: [x, z, y] sınırları */
const SAYAN = (ust, blok, defter, [bx, bz, y]) => [...ust, '', ...F('main(c)', 'var d = c.getWorld(),', '    n = 0,', '    x,', '    y,', '    z;', '', ...BL(`for (x = X; x < X + ${bx}; x++)`, ...BL(`for (z = Z; z < Z + ${bz}; z++)`, ...BL(`for (${y}; y++)`, `if (d.getBlock(x, y, z).getBlockId() === "minecraft:${blok}") n++;`))), '', `c.getServer().getStates().setNumber("${defter}", n);`)];
// ---- Adımların kurulumu (ders dosyasıyla birebir) ----
const YUN = (x, z, boy, yuk, y = 60) => SAYAN([`var X = ${x},`, `    Z = ${z},`, `    BOY = ${boy},`, `    YUKSEK = ${yuk};`], 'wool', 'tezgah', ['BOY', 'BOY', `y = ${y}; y < ${y} + YUKSEK`]);
const SELAM = (yazi) => F('main(c)', 'var p = c.getSubject();', '', 'if (!p.isPlayer()) return;', '', `p.sendActionBar("${yazi}");`), SOHBET = F('main(c)', 'var p = c.getSubject();', '', 'p.getStates().add("mesaj", 1);');
const PAZAR = (tezgah, o) => ({...S({karsila: SELAM('§ePazara hoş geldin'), tezgah, sohbet: SOHBET}), settings: {server_tick: [TT('tezgah', 300)], player_chat: [TT('sohbet')]}, blocks: [BOLGE('Pazar', 'karsila', ['pazar_acik', 'bakim', 'savas'], 8, 7)], npcs: {ayla: {durumlar: {default: {morph: '{Name:"minecraft:villager"}', yenilmez: true}}}}, canlilar: [{npc: 'ayla', x: 4.5, z: 2.5}], kalabalikYeri: [0.5, 7.5], ...o});
const T6 = YUN(-20, -12, 40, 14), C6 = YUN(-20, -12, 40, 3, 64), K1 = PAZAR(YUN(-10, -2, 20, 6)), K5 = PAZAR(T6), K6 = PAZAR(T6, {profil: {yavas: 50}, araclar: ['bul']});
const AGIL = F('main(c)', 'var l = c.getServer().getAllPlayers(),', '    i,', '    j,', '    n,', '    v,', '    pos;', '', ...BL('for (i = 0; i < l.length; i++)', 'n = 0;', 'pos = l[i].getPosition();', 'v = c.getWorld().getEntities(pos.x, pos.y, pos.z, 12);', '', ...BL('for (j = 0; j < v.length; j++)', 'if (v[j].getEntityId() === "minecraft:cow") n++;'), '', 'l[i].sendActionBar("§aYakında " + n + " inek");'));
const SAAT = F('main(c)', 'c.getServer().getStates().add("acik_saniye", 1);'), EUST = ['var X = -20,', '    Z = -12,', '    BOY = 40;'], EKIN = SAYAN(EUST, 'wheat', 'ekin', ['BOY', 'BOY', 'y = 60; y < 74']);
/** Ekin scripti dilim dilim. Değiştirilebilen yerler: dilim boyu, bitince yazan satır, y sınırı */
const DILIMLI = (dilim = 8, y = 'y = 60; y < 74') => ['var X = -20,', '    Z = -12,', '    BOY = 40,', `    DILIM = ${dilim};`, '', ...F('main(c)', 'say(c, 0, 0);'), '', ...F('say(c, ilk, n)', 'var d = c.getWorld(),', '    son = Math.min(ilk + DILIM, BOY),', '    x,', '    y,', '    z;', '',
  ...BL('for (x = X + ilk; x < X + son; x++)', ...BL('for (z = Z; z < Z + BOY; z++)', ...BL(`for (${y}; y++)`, 'if (d.getBlock(x, y, z).getBlockId() === "minecraft:wheat") n++;'))), '', ...BL('if (son === BOY)', 'c.getServer().getStates().setNumber("ekin", n);', 'return;'), '', 'c.scheduleScript(1, function (olay)', '{', '    say(olay, son, n);', '});')];
const C7 = DILIMLI(), K7 = {araclar: ['ayar', 'bul'], betik: {saat: {benzersiz: false}}, ...S({agil: AGIL, saat: SAAT, ekin: EKIN}), settings: {server_tick: [TT('agil'), TT('saat', 20), TT('ekin', 300)]}, kalabalikYeri: [0.5, 7.5]};
export const KURULUM = {1: K1, 5: K5, 6: K6, 7: K7};
// ---- Gösteri: liman. Uzun gemi scripti, on satırlık fener, kandil sayacı, zil ----
const GEMI = ['var ROTA = ["Karaca Adası", "Tuz Koyu", "Eski Fener"],', '    YUK = { "Karaca Adası": "odun", "Tuz Koyu": "tuz", "Eski Fener": "yağ" };', '', ...F('siradaki(d)', 'var i = d.getNumber("sefer") % ROTA.length;', '', 'return ROTA[i];'), '', ...F('saat(c)', 'var t = (c.getWorld().getTime() + 6000) % 24000;', '', 'return Math.floor(t / 1000);'), '',
  ...F('haber(c, yazi)', 'var l = c.getServer().getAllPlayers();', '', 'for (var i = 0; i < l.length; i++) l[i].send(yazi);'), '', ...F('main(c)', 'var d = c.getServer().getStates(),', '    ada = siradaki(d),', '    s = saat(c);', '', ...BL('if (s < 6 || s > 21)', 'haber(c, "§7Gemi bağlı, sabahı bekliyor");', '', 'return;'), '',
    ...BL('if (d.getNumber("denizde") === 1)', 'd.setNumber("denizde", 0);', 'd.add("sefer", 1);', 'haber(c, "§bGemi döndü: " + YUK[ada]);'), ...BL('else', 'd.setNumber("denizde", 1);', 'haber(c, "§bGemi kalktı: " + ada);'))];
const FENER = F('main(c)', 'var l = c.getServer().getAllPlayers();', '', ...BL('for (var i = 0; i < l.length; i++)', 'var p = l[i].getPosition(),', '    v = c.getWorld().getEntities(p.x, p.y, p.z, 10);', '', 'l[i].sendActionBar("§eFener yanıyor, yakında " + v.length);'));
const KANDIL = SAYAN(['var X = -20,', '    Z = -12,', '    EN = 40,', '    BOY = 40;'], 'glowstone', 'kandil', ['EN', 'BOY', 'y = 60; y < 74']), ZIL = F('main(c)', '// Ding dong', 'c.getServer().getStates().add("zil", 1);');
const DOLU = (b, x0, x1, y0, y1, z0, z1, m) => { const l = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) l.push(m === undefined ? [b, x, y, z] : [b, x, y, z, m]); return l; };
const LIMAN = [...DOLU('water', -9, 9, 63, 63, 7, 17), ...DOLU('planks', -1, 1, 63, 63, 7, 15), ...[8, 11, 14].flatMap((z) => [['fence', -1, 64, z], ['glowstone', -1, 65, z], ['fence', 1, 64, z], ['glowstone', 1, 65, z]]), ...DOLU('log', 4, 6, 63, 63, 9, 13), ...DOLU('log', 5, 5, 64, 67, 11, 11), ...DOLU('wool', 4, 6, 65, 67, 12, 12, 0), ...DOLU('stonebrick', -6, -5, 64, 68, 9, 10), ...DOLU('sea_lantern', -6, -5, 69, 69, 9, 10)];
const LO = {bloklar: LIMAN, varliklar: [['villager', -3, 5], ['villager', 3.4, 5.4], ['chicken', 6, 4]], konum: [0.5, -2.5]}, L1 = {...LO, kontrol: ['kalabalik:11', 'ilerlet', 'sohbet']}, L6 = {...LO, kontrol: ['ilerlet', 'sohbet']}, KY = {kalabalikYeri: [0.5, 3.5]};
const KF = {...S({gemi: GEMI, fener: FENER}), settings: {server_tick: [TT('gemi', 300), TT('fener')]}, ...KY}, KK = {...S({kandil: KANDIL}), settings: {server_tick: [TT('kandil', 300)]}, profil: {yavas: 50}, araclar: ['bul']}, KZ = {...S({zil: ZIL}), settings: {server_tick: [TT('zil', 20)]}, betik: {zil: {benzersiz: false}}, araclar: ['ayar', 'bul']};
// ---- Gösteri: kümes. Bölge her tick bütün tavuklara da bakıyor ----
const RAST = (() => { let s = 7; return () => (s = (s * 1103 + 12345) % 1048573) / 1048573; })(), TAVUK = Array.from({length: 46}, () => ['chicken', -5.6 + RAST() * 12, 4 + RAST() * 9]).map(([t, x, z]) => [t, +(Math.abs(x - 0.5) < 1.6 && z < 11 ? x + (x < 0.5 ? -2 : 2) : x).toFixed(1), +z.toFixed(1)]);
const CIT = [...DOLU('fence', -7, 7, 64, 64, 14, 14), ...DOLU('fence', -7, -7, 64, 64, 2, 14), ...DOLU('fence', 7, 7, 64, 64, 2, 14), ...DOLU('fence', -7, -2, 64, 64, 2, 2), ...DOLU('fence', 2, 7, 64, 64, 2, 2), ['hay_block', -5, 64, 12], ['hay_block', -4, 64, 12], ['hay_block', -5, 65, 12], ['hay_block', 5, 64, 12]];
const KU = {...S({bekci: SELAM('§eKümese hoş geldin'), yem: SAYAN(['var X = -10,', '    Z = -2,', '    EN = 20,', '    BOY = 20;'], 'hay_block', 'yem', ['EN', 'BOY', 'y = 60; y < 74'])}), settings: {server_tick: [TT('yem', 300)]}, blocks: [BOLGE('Kümes', 'bekci', ['kumes_acik', 'bakim'], 7, 6)], kalabalikYeri: [0.5, 7.5]};
const KO = {kontrol: ['kalabalik:11', 'ilerlet', 'sohbet', 'yuru'], yerler: [['Kümese gir', 0.5, 5.5], ['Dışarı çık', 0.5, -3.5]], bloklar: CIT, varliklar: TAVUK, sunucuDefter: {kumes_acik: 1}, konum: [0.5, -3.5]};
// "Göster" sahnelerinin dünyası: adımdaki pazar ve çiftlik
const SURU = (n, turler, x, z) => Array.from({length: n}, (_, i) => [turler[i % turler.length], +(x + RAST() * 11).toFixed(1), +(z + RAST() * 10).toFixed(1)]), OP = {kontrol: ['kalabalik:11', 'ilerlet', 'sohbet'], sunucuDefter: {pazar_acik: 1}, konum: [0.5, -3.5]}, O1 = {...OP, varliklar: SURU(48, ['sheep', 'pig', 'chicken', 'cow', 'chicken'], -6, 3)};
const O6 = {...OP, kontrol: ['ilerlet', 'sohbet'], varliklar: [], bloklar: [[-9, 14], [5, 11]].flatMap(([x, m]) => [...DOLU('planks', x, x + 2, 64, 64, 4, 4), ['log', x, 65, 4], ['log', x + 2, 65, 4], ...DOLU('wool', x, x + 2, 66, 66, 4, 4, m)])}, O7 = {...OP, sunucuDefter: {}, konum: [0.5, -1.5], varliklar: SURU(14, ['cow', 'sheep', 'cow', 'pig'], 2, 3), bloklar: DOLU('wheat', -7, -3, 64, 64, 4, 8, 7)};
// ---- Tahta ----
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 4, ...o}), KIM = (tur, x, z, o) => ({tur, x, z, yon: 180, ...o});
const MUTFAK = [...DOLU('air', -8, 8, 64, 68, 1, 9), ...DOLU('planks', -6, 6, 63, 63, 2, 9), ...DOLU('quartz_block', -6, 6, 64, 67, 10, 10), ...DOLU('quartz_block', 3, 4, 64, 66, 9, 9), ['furnace', -2, 64, 9, 2], ['hopper', -3, 64, 9], ['stone_slab', -4, 64, 9], ['glass', 0, 65, 10], ['glass', -1, 65, 10]];
const MUSLUK = [...DOLU('air', -8, 8, 64, 69, 1, 10), ...DOLU('stonebrick', -4, 4, 64, 68, 9, 9), ['iron_bars', 0, 67, 8], ['cauldron', 0, 64, 8]], TASTI = [...DOLU('water', -1, 1, 63, 63, 6, 7), ['water', -1, 63, 8], ['water', 1, 63, 8]];
/** Donma sahnesi: herkes yürür, kova devrilince kıpırdamaz, sonra bir anda ileri atlar */
const DONAN = (tur, a, b, c, d, e) => ({tur, x: a[0], z: a[1], yon: 180, yol: [['@0', ...a], ['@0!', ...b], ['@1:nadir', ...b], ['@1:devrilen', ...c], ['@1:donar', ...c], ['@1:donar+5', ...d], ['@2', ...d], ['@2:hızlı', ...e]]});
// ---- Kısa yollar ----
/** Ölçüm tablosunun satırı (n: 1'den) ve sütunu. Tablonun data-p değeri yok, satır biçimiyle bulunur */
const TAB = (n, sutun) => `panel:-"], .prf tr:nth-child(${n + 1})${sutun ? ` td:nth-child(${sutun})` : ''}, [data-p="-`;
const ST = '/mp profile start 60', TOP = (x = '5') => '/mp profile top ' + x, OLC = (z) => [z, 'sohbetyaz', ST], SAR = (z) => [z, 'panelbas', 'ilerlet'], LISTE = (z, x) => [z, 'sohbetyaz', TOP(x)], /** Üçü arka arkaya. Düğme basışı 0,6 sn önceden yola çıkar, komut yazılmadan sarmasın diye araya zaman konur */ OLCUM = (z, x) => [OLC(z), SAR(z + '+26'), LISTE(z + '+28', x)], GIRSIN = (z) => [z, 'panelbas', 'kalabalik'], AC = (z, bolum) => [[z, 'panelbas', 'panelAc'], [z, 'panelbas', 'bolum/' + bolum]];
const IS = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], KOMUT = (z, yazi) => [[z, 'fare', 'sohbetKutusu'], [z, 'etiket', 'sohbetKutusu', yazi, 'sari', '@0+900']], ED = (z) => [[z, 'fare', 'editor']], BAK = (z, n = 1) => [[z, 'fare', TAB(n)], [z, 'isaret', TAB(n)]];
const ACIK = {acik: true}, SON = {kod: '^$'}, YAP = (r) => ({yapti: r}), A5 = [{kod: '"varlik":false'}, {kod: '"gecikme":[\\d.]+,"siklik":(?!1,)[\\d.]+,"giris"'}], D6 = {yok: 'YUKSEK = 14|y = 60; y < 60 \\+ YUKSEK'}, A7 = {yok: '"siklik":1,"ad":"agil"'}, S7 = {yok: '"saat":\\{"benzersiz":false'};
const kod = (l) => ['kod', l], b = (...l) => l.map((x) => ['bas', x]), yaz = (p, m) => ['yaz', p, m], IPU = ['ipucu'], KAPAT = ['bas', 'kapat'], PAC = ['bas', 'panelAc'], KD = ['bas', 'kaydet'], SOH = (x) => ['sohbet', x], KAL = ['bas', 'kalabalik'], ILER = ['bas', 'ilerlet'];
const BOL5 = (alan, deger, ...ek) => [PAC, ...b('bolum/regions'), yaz('alan/' + alan, deger), ...ek, KAPAT], T6D = (...a) => [kod(YUN(...a)), KD], TIK7 = (n, deger) => [PAC, ...b('bolum/settings', 'kayit/server_tick', 'tetik/server_tick', 'blok/' + n), yaz('alan/siklik', deger), ...b('bitti'), KAPAT];

export default ders(oku({
  slug: 'profil-cikar', no: 79, seviye: 'zor', baslik: 'Ölç, sonra düzelt',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kurulum: KU, ortam: KO, duzen: 'oyun', on: 0.9, art: 0.9, c: [
      'Akşam herkes girdi, sunucu ağırlaştı. Sebebini bilmiyorum, o yüzden ona soruyorum.',
      ['Bir dakikayı ileri sarıp listeyi istiyorum.', null, 0.2],
      ['En yorucu iş en üstte. Kümesin bölgesi!', null, 0.3],
    ], i: [GIRSIN('@0:herkes'), OLC('@0:sebebini'), SAR('@1:dakikayı'), LISTE('@1:listeyi'), ...BAK('@2:en')]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 5, kurulum: KU, ortam: KO, duzen: 'oyun', on: 0.3, art: 1, c: [
      'Tek bir ayarını değiştiriyorum. Saniyede yirmi kez değil, bir kez baksın.',
      ['Aynı ölçümü bir daha yapıyorum.', null, 0.2],
      ['On kattan fazla hafifledi. Tahmin etmedim, ölçtüm!', null, 0.3],
    ], i: [...AC('@0:tek', 'regions'), ['@0:yirmi', 'panelyaz', 'alan/siklik', '20', 1], ['@0:bir#2', 'panelkapat'], ...OLCUM('@1:aynı'), ...BAK('@2:on', 4), ['@2:ölçtüm', 'kutla', TAB(4)]]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: KF, ortam: L1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste büyük işi ticklere yaydın. Peki hangi işin büyük olduğunu nereden bileceksin?',
      'Sunucuya ölçtüreceksin. Listeyi okuyacak, en pahalı işi bulup düzelteceksin. Sonra bir daha ölçeceksin.',
    ], perde: {gorsel: GIRIS(79, 'Zor', 'Ölç, sonra düzelt', [['Dolu sunucuda ölçmek', '@1:ölçtüreceksin'], ['Listeyi okumak', '@1:listeyi'], ['En pahalı işi düzeltmek', '@1:pahalı'], ['Yeniden ölçmek', '@1:ölçeceksin']])}},
    {ad: 'fatura', kisim: 'anlat', bolum: 'Elektrik faturası', gosteri: true, adim: 1, kurulum: KF, ortam: L1, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Elektrik faturan kabarık geldi. Hangi alet yakıyor? Herkes gürültülü süpürgeyi gösterir.',
      'Oysa süpürge haftada bir saat çalışır. Mutfaktaki eski buzdolabı ise hiç ses çıkarmadan, gece gündüz.',
      'Faturanın çoğu onunmuş! Dinleyerek bulamazdın, sayaca bakman gerekirdi.',
      'Sunucu da böyledir. Suçlu diye en uzun scripti gösterirler. Asıl yoran çoğu zaman başka bir iştir.',
    ], perde: {gorsel: [
      OYUN(90, 60, 1000, 640, 'Mutfak', {bak: [[0, 0.5, 2.2, 0, 6], ['@1:mutfaktaki', 0.5, 2.2, 0, 6], ['@1:buzdolabı', 2.4, 3.4, -8, 4]], ek: [[0, MUTFAK]], canlilar: [KIM('villager', -3, 6, {ad: 'Süpürge', bit: '@1:mutfaktaki', yol: [[0, -3, 6], ['@0:hangi', 1.6, 5.6], ['@0:gürültülü', -2.6, 6.4], ['@0:gösterir', 2, 5.4], ['@1', -1.6, 6]]}), KIM('villager', 3.6, 7.6, {ad: 'Buzdolabı'})],
        parcacik: ['@0:elektrik', '@0:hangi', '@0:yakıyor', '@0:gürültülü', '@0:süpürgeyi', '@0:gösterir', '@1'].map((z, i) => [z, 'cloud', [-2, 0, 1, -1, -2, 0, 1][i], 64.4, 5.8, 14, 0.7, 0.05]), sohbet: [['@0:gürültülü', '§fSüpürge: VIIIN!'], ['@1:hiç', '§7Buzdolabı: ...']]}),
      {t: 'kagit', x: 1150, y: 90, w: 690, baslik: 'Elektrik faturası', gir: '@0:faturan', goster: '@0:faturan', gizle: '@3-4', isler: [['Süpürge, 1 saat: 5', '@1:bir'], ['Dolap, 168 saat: 95', '@1:gece']], okuma: [[2, '@2']]},
      B(0, 1920, 800, 'Gürültülü olan mı?', 130, 'sari', '@0:hangi', '@1:mutfaktaki-4'), B(0, 1920, 800, 'Sessiz sedasız, gece gündüz', 120, 'mavi', '@1:mutfaktaki', '@2-4'), B(0, 1920, 800, 'Sayaca bak!', 150, 'yesil', '@2', '@3-4'), B(0, 1920, 800, 'Sunucu da böyledir', 120, 'pembe', '@3', '@3:uzun-4'),
      B(1150, 700, 200, 'gemi', 110, 'sari', '@3:uzun', undefined, {alt: '49 satır', altAn: '@3:gösterirler'}), B(1150, 700, 480, 'fener', 110, 'yesil', '@3:asıl', undefined, {alt: '12 satır', altAn: '@3:asıl+8'}), B(1150, 700, 800, 'Uzun olan değil!', 88, 'pembe', '@3:başka'),
    ]}},
    // ---- 1: ölçüm ----
    {ad: 'suphe', kisim: 'anlat', bolum: 'Limanda şüphe', gosteri: true, adim: 1, kurulum: KF, panel: 'scripts/gemi', ortam: L1, duzen: 'esit', on: 0.5, art: 0.6, c: [
      'Bizim limanın sunucusu da ağırlaşmış. Herkes gemi scriptini suçluyor, çünkü o upuzun.',
      'Fener ise on iki satır. Kimse ona bakmıyor bile.',
    ], i: [['@0:gemi', 'fare', 'panel:kayit/gemi'], ['@0:suçluyor', 'fare', 'editor'], ['@1:fener', 'panelbas', 'kayit/fener'], ['@1:kimse', 'fare', 'editor']]},
    {ad: 'yalniz', kisim: 'anlat', bolum: 'Ölçümü başlat', gosteri: true, adim: 1, kurulum: KF, ortam: L1, duzen: 'oyun', on: 0.3, art: 0.8, c: [
      'Tahmin etmeyelim, ölçelim. Bu komut altmış saniye sayar, sonra kendi durur.',
      ['Beklemeyelim, bir dakikayı ileri sarıyorum. Şimdi listeyi istiyorum, yalnız scriptler gelsin.', null, 0.2],
      ['Fener üstte! Ama süresi küçücük. Rahatlayalım mı?', null, 0.3],
    ], i: [['@0', 'panelkapat'], OLC('@0:ölçelim'), SAR('@1:bir'), LISTE('@1:şimdi', '5 script'), ...BAK('@2:fener'), ['@2:küçücük', 'fare', TAB(1, 4)]]},
    {ad: 'dolu', kisim: 'anlat', bolum: 'Boş sunucuda ölçme', gosteri: true, adim: 1, kurulum: KF, ortam: L1, duzen: 'oyun', on: 0.3, art: 1, c: [
      'Hayır, çünkü limanda yalnızdım. Fener her oyuncuya ayrı ayrı bakıyor. On bir kişi daha girsin.',
      ['Aynı ölçüm, bir dakika daha.', null, 0.2],
      ['On iki katına çıktı! Eski ölçüm yan sütunda duruyor.', null, 0.3],
      'Boş sunucuda ölçersen sorun saklanır. Akşam herkes girince geri gelir.',
    ], i: [GIRSIN('@0:on'), ...OLCUM('@1:aynı', '5 script'), ['@2:on', 'fare', TAB(1, 4)], ['@2:on', 'isaret', TAB(1, 4), '@2!'], ['@2:eski', 'fare', TAB(1, 5)], ['@2:eski', 'isaret', TAB(1, 5), '@2!'], ['@3', 'fare', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Burası bir pazar, o da ağırlaşmış. On bir oyuncu girsin, altmış saniyelik ölçümü başlat.',
      'Bir dakika ilerlet, sonra listenin ilk beş satırını yazdır. En üstte ne var?',
    ], i: [...IS('@0:on', 'kalabalik'), ['@0:altmış', 'fare', 'sohbetKutusu'], ['@0:altmış', 'etiket', 'sohbetKutusu', ST, 'sari', '@1'], ['@1:bir', 'fare', 'panel:ilerlet'], ['@1:sonra', 'fare', 'sohbetKutusu'], ['@1:sonra', 'etiket', 'sohbetKutusu', TOP(), 'yesil', '@1!']]},
    // ---- 2: bir satır ----
    {ad: 'satir', bolum: 'Bir satırı oku', gosteri: true, adim: 1, kurulum: KF, ortam: L1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Listedeki her satır altı soruya cevap verir. Bu ne tür bir iş? Adı ne?',
      'Kaç kez çalıştı? Hepsi birden ne kadar sürdü? Liste buna göre dizilir.',
      'Bir seferi genelde ne kadar? Bir de en kötü seferi. O sayı elliyi geçerse, sunucu o tick takılmıştır.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 260, y: 130, w: 1400, punto: 100, gir: 4, parcalar: [['script', 'türü', '@0:tür', 'mavi'], [' '], ['fener:main', 'adı', '@0:adı', 'sari', 'ust']]},
      {t: 'parcali', x: 210, y: 462, w: 1500, punto: 84, gir: '@1', goster: '@1', parcalar: [['1199 çağrı', 'kaç kez', '@1:kaç', 'yesil'], [', '], ['toplam 889 ms', 'hepsi birden', '@1:hepsi', 'pembe', 'ust']]},
      {t: 'parcali', x: 160, y: 790, w: 1600, punto: 84, gir: '@2', goster: '@2', parcalar: [['ortalama 0.74', 'bir seferi', '@2:bir', 'mor'], [', '], ['en uzun 1.33', 'en kötü seferi', '@2:kötü', 'turuncu', 'ust']]},
    ]}},
    {ad: 'icice', bolum: 'Süreler iç içe', gosteri: true, adim: 1, kurulum: KF, ortam: L1, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Bir tuzak var, süreler iç içedir. Hediyeyi kutusuyla tartarsan, kutunun kilosunda hediye de vardır.',
      'Tetikleyici o kutudur, içindeki hediye de script. İki satırı toplarsan aynı işi iki kez sayarsın.',
    ], perde: {gorsel: [
      OYUN(90, 90, 860, 860, 'Kargo', {bak: [[0, 0.5, 2.4, 0, 14, 2]], ek: [[0, [['iron_bars', 0, 64, 6], ...DOLU('air', -1, 1, 64, 66, 5, 7), ['stone_slab', 0, 64, 6], ['chest', 0, 65, 6, 2]]], ['@0:hediye', [['wool', 0, 65, 6, 14]]], ['@1', [['chest', 0, 65, 6, 2]]], ['@1:hediye', [['wool', 0, 65, 6, 14]]]], canlilar: [KIM('villager', 2.8, 7, {ad: 'Tartıcı', salla: ['@0:tartarsan', '@1:kutudur', '@1:toplarsan']})], parcacik: [['@0:hediye', 'happyVillager', 0.5, 66, 6.5, 20, 0.5, 0.1]]}),
      B(990, 860, 120, 'Kutu: 5 kilo', 100, 'sari', '@0:kutusuyla', '@1-4'), B(990, 860, 400, 'Hediye: 4 kilo', 100, 'pembe', '@0:kutunun', '@1-4'), B(990, 860, 690, '9 değil, 5!', 140, 'yesil', '@0:vardır', '@1-4'),
      B(990, 860, 100, 'trigger', 96, 'sari', '@1', undefined, {alt: '973 ms', altAn: '@1:kutudur'}), B(990, 860, 390, 'script', 96, 'pembe', '@1:içindeki', undefined, {alt: '889 ms', altAn: '@1:script'}), B(990, 860, 710, '1862 değil, 973!', 100, 'yesil', '@1:toplarsan'),
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'soru', c: ['Sıra sende. Pazarın birinci satırı altı parçaya ayrıldı. Her parçayı anlamının altına taşı.']},
    // ---- 3: küçük ama birinci ----
    {ad: 'musluk', bolum: 'Damlayan musluk', gosteri: true, adim: 1, kurulum: KF, ortam: L1, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Şimdi damlayan bir musluk düşün. Tek bir damla nedir ki, der geçersin.',
      'Ama durmadan damlar. Sabah kalkarsın, kova taşmış!',
    ], perde: {gorsel: [
      OYUN(90, 60, 1000, 800, 'Banyo', {bak: [[0, 0.5, 4.4, 0, 10, 2]], saat: 6000, ek: [[0, MUSLUK], ['@1:taşmış', TASTI]], canlilar: [KIM('villager', 2.6, 6.6, {yon: 120, unlem: '@1:taşmış'})],
        parcacik: ['@0:damlayan', '@0:düşün', '@0:tek', '@0:damla', '@0:der', '@1', '@1+8', '@1:durmadan', '@1:durmadan+8', '@1:damlar', '@1:damlar+8', '@1:sabah', '@1:sabah+8', '@1:kova', '@1:taşmış', '@1:taşmış+6'].map((z, i) => [z, 'splash', 0.5, i < 14 ? 66.6 : 65.2, 8, i < 14 ? 16 : 60, i < 14 ? 0.05 : 0.7, 0.06])}),
      {t: 'kutu', x: 1290, y: 150, boy: 420, ad: 'damla', r: 'mavi', gir: 8, deger: [['@0:tek', '1'], ['@1', '60'], ['@1:durmadan', '900'], ['@1:damlar', '9000'], ['@1:sabah', '96000']]}, B(1130, 740, 850, 'Bir şey olmaz', 90, 'sari', '@0:nedir', '@1-4'), B(1130, 740, 850, 'Kova taştı!', 110, 'pembe', '@1:taşmış'),
    ]}},
    {ad: 'soru', soru: 3, duzen: 'soru', on: 0.4, c: ['Bu listede ortalaması minicik olan iş birinci. Koskoca iş ise ikinci. Sence neden?']},
    // ---- 4: iki çeşit yavaşlık ----
    {ad: 'iki', bolum: 'İki çeşit yavaşlık', gosteri: true, adim: 1, kurulum: KF, ortam: L1, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Demek yavaşlık iki çeşit. Birincisi sık ve ucuz, yani damlayan musluk. Toplamı büyür, sunucu hep yorgun döner.',
      'İkincisi nadir ve pahalı, yani devrilen kova. En uzunu büyüktür. Arada bir herkes donar, sonra ileri zıplar.',
      'İkisi de değilse dokunma. Hızlı işi hızlandırmak yalnız yeni hata getirir.',
    ], perde: {gorsel: [
      OYUN(90, 60, 1100, 700, 'Köy', {gir: 2, bak: [[0, 0.5, 0.6, 0, 4]], ek: [[0, [64, 65, 66].map((y) => ['air', 2, y, 4])]], canlilar: [DONAN('villager', [5.4, 7.6], [4.4, 7.4], [2.4, 7], [-1.6, 6.8], [-4, 6.6]), DONAN('sheep', [-5.4, 9.4], [-4.6, 9.2], [-3, 8.8], [1.4, 8.2], [4, 8]), DONAN('chicken', [-1, 5.4], [-0.4, 5.6], [0.6, 5.8], [3, 5.2], [1.4, 4.8])]}),
      {t: 'kutu', x: 1300, y: 90, boy: 380, ad: 'toplam', r: 'pembe', gir: '@0:toplamı', goster: '@0:toplamı', gizle: '@1-4', deger: [['@0:toplamı', '3200'], ['@0:büyür', '9600']]}, {t: 'kutu', x: 1300, y: 90, boy: 380, ad: 'en uzun', r: 'turuncu', gir: '@1:en', goster: '@1:en', gizle: '@2-4', deger: [['@1:en', '1.9'], ['@1:büyüktür', '210']]}, {t: 'kutu', x: 1300, y: 90, boy: 380, ad: 'ikisi de', r: 'yesil', gir: '@2', goster: '@2', deger: [['@2', 'küçük']]},
      B(0, 1920, 830, 'İki çeşit yavaşlık', 130, 'mavi', 6, '@0:sık-4'), B(0, 1920, 830, 'Sık ve ucuz: damlayan musluk', 110, 'pembe', '@0:sık', '@1-4'), B(0, 1920, 830, 'Nadir ve pahalı: devrilen kova', 110, 'turuncu', '@1', '@2-4'), B(0, 1920, 830, 'Dokunma!', 150, 'yesil', '@2:dokunma'),
    ]}},
    {ad: 'sira4', gorev: 4, duzen: 'soru', c: ['Sıra sende. Bir arkadaşının listesinden beş satır var. Hangisi ilk iş, hangisi ikinci, hangisine hiç dokunmazsın?']},
    // ---- 5: bölge ----
    {ad: 'bekci', bolum: 'Kapıdaki bekçi', gosteri: true, adim: 5, kurulum: KU, ortam: KO, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Pazarda birinci sırada bir bölge vardı. Bölgeyi kapıdaki bekçi gibi düşün.',
      'Saniyede yirmi kez herkesi yokluyor. Tavuğa bile soruyor, sen oyuncu musun diye!',
      'İki ayarı var. Varlıkları kontrol et kapanınca yalnız oyunculara bakar.',
      'Güncelleme sıklığı yirmi olunca da, saniyede bir kez bakar.',
    ], perde: {gorsel: [
      OYUN(90, 50, 1100, 740, 'Kümes', {bak: [[0, 0.5, 1.2, 0, 8, 1.9]], ek: [[0, [...DOLU('air', -8, 8, 64, 68, 2, 9), ...DOLU('fence', -7, 7, 64, 64, 10, 10), ['hay_block', 4, 64, 9], ['hay_block', 5, 64, 9], ['hay_block', 5, 65, 9]]]], canlilar: [KIM('villager', 2.8, 5.4, {ad: 'Bekçi', el: 'book', yon: 120, salla: ['@0:bekçi', '@1', '@1:kez', '@1:yokluyor', '@1:bile', '@1:sen', '@3:bir']}), ...[[-0.4, 5.4], [-2, 6.6], [0.8, 7.2], [-3.6, 5.6], [-1.2, 8.2], [2, 8.4]].map(([x, z], i) => KIM('chicken', x, z, {yol: [[0, x, z], ['@1', x + 0.5, z - 0.2], ['@2', x - 0.4, z + 0.3], ['@3', x + 0.3, z]], ...(i < 3 ? {unlem: ['@1:yirmi', '@1:herkesi', '@1:tavuğa'][i]} : {})}))],
        sohbet: [['@1:herkesi', '§eBekçi: §fSen oyuncu musun?'], ['@1:tavuğa', '§7Tavuk: §fGıt gıdak!'], ['@2:yalnız', '§eBekçi: §fTavuklar geçsin.']]}),
      {t: 'kutu', x: 1310, y: 90, boy: 380, ad: 'soru', r: 'pembe', gir: '@1', goster: '@1', gizle: '@2-4', deger: [['@1', '58'], ['@1:yokluyor', '580'], ['@1:soruyor', '1160']], not: 'saniyede'}, {t: 'kutu', x: 1310, y: 90, boy: 380, ad: 'soru', r: 'yesil', gir: '@2', goster: '@2', deger: [['@2', '1160'], ['@2:yalnız', '240'], ['@3:bir', '12']], not: 'saniyede'},
      B(0, 1920, 850, 'Bölge: kapıdaki bekçi', 120, 'sari', '@0:bölgeyi', '@1-4'), B(0, 1920, 850, 'Saniyede yirmi kez, herkese', 110, 'pembe', '@1', '@2-4'), B(0, 1920, 850, 'Varlıkları kontrol et: kapalı', 104, 'mavi', '@2:varlıkları', '@3-4'), B(0, 1920, 850, 'Güncelleme sıklığı: 20', 120, 'yesil', '@3'),
    ]}},
    {ad: 'bozma', gosteri: true, adim: 5, kurulum: KU, ortam: {...KO, sira: 2}, duzen: 'oyun', on: 0.4, art: 1.6, c: [
      'Yalnız dikkat et, hız için işi bozma. Kümese bin iki yüz yazıyorum, yani dakikada bir baksın.',
      ['Liste tertemiz çıkar. Ama içeri giriyorum, karşılayan yok! Bekçi beni bir dakika sonra görecek.', null, 0.2],
      ['Dışarı çıkıyorum, bu kez yirmi yazıyorum.', null, 0.2],
      ['Yeniden giriyorum. İşte, hemen karşılandım!', null, 0.3],
    ], i: [...AC('@0:hız', 'regions'), ['@0:bin', 'panelyaz', 'alan/siklik', '1200', 1], ['@0:dakikada', 'panelkapat'], ['@1:içeri', 'panelbas', 'yer/0'], ['@1:karşılayan', 'fare', 'hotbar'], ['@2', 'panelbas', 'yer/1'], ...AC('@2:bu', 'regions'), ['@2:yirmi', 'panelyaz', 'alan/siklik', '20', 4], ['@2:yazıyorum', 'panelkapat'], ['@3', 'panelbas', 'yer/0'], ['@3:karşılandım+8', 'kutla', 'oyun'], ['@3:karşılandım+10', 'etiket', 'hotbar', 'Hoş geldin!', 'yesil', '@3!+60']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Pazar bölgesinin yükünü düşür. On iki kişiyle, on saniyelik ölçümde kırk milisaniyenin altına insin.',
      'Giren yine en geç iki saniyede karşılansın. Sonra dolu pazarda yeniden ölç, iki sütunu karşılaştır.',
    ], i: [...IS('@0:pazar', 'panelAc'), ['@1:dolu', 'fare', 'panel:kalabalik'], ['@1:ölç', 'fare', 'sohbetKutusu']]},
    // ---- 6: nadir ama pahalı ----
    {ad: 'gunluk', bolum: 'Arada bir donuyor', gosteri: true, adim: 6, kurulum: KK, ortam: L6, duzen: 'oyun', on: 0.5, art: 0.8, c: [
      'Şimdi devrilen kova. Limandakiler, arada bir donuyoruz diyor. Başında beklemen gerekmez.',
      ['Elli milisaniyeyi geçen her işi Mappet günlüğe yazar. Bir dakika sarıp Loglar bölümünü açıyorum.', null, 0.2],
      ['İşte, sarı satırlar. Kandil scripti, yüz milisaniye dolayında. Bir tickin hakkı elliydi!', null, 0.3],
    ], i: [['@0:limandakiler', 'fare', 'oyun'], SAR('@1:bir'), ...AC('@1:loglar', 'logs'), ['@2:kandil', 'panelyaz', 'log/ara', 'kandil'], ['@2:yüz', 'fare', 'panel:log/ara']]},
    {ad: 'daralt', gosteri: true, adim: 6, kurulum: KK, panel: 'scripts/kandil', ortam: {...L6, sira: 2}, duzen: 'esit', on: 0.4, art: 1, c: [
      'Bu script iskeledeki kandilleri sayıyor. Ama kırka kırk bir alanda, on dört kat boyunca bakıyor. Yirmi iki bin blok!',
      'Daha seyrek çalışsa da olmaz, dakikada bir donmak da donmaktır. İşin kendisi küçülecek. İskele üç blok eninde, yalnız oraya baksın.',
      ['Kaydedip ölçüyorum.', null, 0.3],
      ['En uzun seferi yirmi milisaniyeye indi. Kimse fark etmez artık!', null, 0.3],
    ], i: [['@0:kandilleri', 'fare', '20:glowstone'], ['@0:kırka', 'odak', [1, 2, 3, 4]], ['@0:dört', 'fare', '18:y = 60'], ['@1:işin', 'odak', null], ['@1:iskele', 'degistir', 1, '-20', '-1'], ['@1:üç', 'degistir', 3, '40', '3'], ['@2', 'panelbas', 'kaydet'], ['@2', 'panelkapat'], ...OLCUM('@2:kaydedip', '5 script'), ['@3:en', 'fare', TAB(1, 6)], ['@3:en', 'isaret', TAB(1, 6), '@3!'], ['@3:kimse', 'kutla', 'oyun']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Tezgah scripti pazardaki yünleri sayıyor, bir seferi yüz milisaniye. Elli milisaniyenin altına indir.',
      'Yünler yalnız altmış dört, altmış beş ve altmış altıncı katta. Sayı doğru kalsın, yine on beş saniyede bir yenilensin. Bitince yeniden ölç.',
    ], i: [...IS('@0:tezgah', 'panelAc'), ['@1:yünler', 'etiket', 'oyun', 'yünler: y = 64, 65, 66', 'yesil', '@1!']]},
    // ---- 7: üç yavaş iş ----
    {ad: 'kitap', bolum: 'Hep baştan yüklenen', gosteri: true, adim: 7, kurulum: KZ, ortam: L1, duzen: 'oyun', on: 0.5, art: 0.8, c: [
      'Son bir suçlu daha var. Bu liman zili saniyede bir çalışıyor, içinde tek bir iş var. Bir ölçelim.',
      ['Listeye bak, beş yüz milisaniye! Altındaki satırda da load yazıyor. Yani script saniyede bir, her seferinde baştan yüklenmiş.', null, 0.3],
      'Her siparişte yemek kitabını baştan okuyan aşçı gibi. Oysa bir kez okusa yeter.',
    ], i: [OLC('@0:liman'), SAR('@0:içinde'), LISTE('@0:ölçelim', '5 script'), ...BAK('@1:beş'), ...BAK('@1:altındaki', 2)]},
    {ad: 'benzersiz', gosteri: true, adim: 7, kurulum: KZ, ortam: L1, duzen: 'oyun', on: 0.3, art: 1, c: [
      'Zil scriptini açıyorum. Altta Benzersiz kutusu kapalı kalmış. Açıyorum, artık yüklenen hali saklanacak.',
      ['Yeniden ölçüyorum.', null, 0.2],
      ['Yükleme satırı gitti, zil de bir milisaniyeye indi!', null, 0.3],
    ], i: [...AC('@0:zil', 'scripts'), ['@0:benzersiz', 'fare', 'panel:ayar/benzersiz'], ['@0:açıyorum#2', 'panelbas', 'ayar/benzersiz'], ['@0:saklanacak', 'panelkapat'], ...OLCUM('@1', '5 script'), ...BAK('@2:yükleme'), ['@2:indi', 'kutla', TAB(1)]]},
    {ad: 'sira7', bolum: 'Zor hali: üç yavaş iş', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, işin tamamı. Bu çiftlikte üç yavaş iş var. Biri gereksiz sık çalışıyor, biri hep baştan yükleniyor, biri tek seferde ağır.',
      'İnek yazısı kesilmesin, saniye sayacı her saniye artsın, bütün tarla sayılsın. Birini düzelt, ölç, sonra ötekine geç.',
    ], i: [...IS('@0:üç', 'kalabalik'), ['@1:inek', 'fare', 'hotbar'], ['@1:birini', 'fare', 'panel:panelAc'], ['@1:ölç', 'fare', 'sohbetKutusu']]},
    // ---- 8: kendi sunucun ----
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi sunucunda. Ölçüm hiçbir şeyi bozmaz. Kalabalık bir saatte dene, bitirdikçe işaretle.',
    ], i: [['@0', 'panelkapat'], ['@0:kalabalık', 'fare', 'madde-0'], ['@0:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 1, kurulum: KF, ortam: L1, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Tahmin etme, dolu sunucuda ölç.',
      'Toplam büyükse iş çok sık yapılıyordur. En uzun büyükse tek seferi ağırdır.',
      'Satırları toplama, süreler iç içedir.',
      'En üsttekini düzelt, işini bozma, yeniden ölç. Kanıtın ikinci listedir.',
    ], perde: {gorsel: OZET([['Dolu sunucuda ölç', '@0:tahmin'], ['Toplam büyük: çok sık', '@1'], ['En uzun büyük: tek seferi ağır', '@1:en'], ['Satırları toplama', '@2'], ['Düzelt, yeniden ölç', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık sunucu ağırlaşınca kimse birbirini suçlamayacak, sen listeyi açacaksın. Eline sağlık! Sıradaki derste güvenlik başlıyor. Oyuncudan gelene neden körü körüne güvenmeyeceğini göreceksin.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [{ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k1-kalabalik', bitti: YAP('^kalabalik:')}, {ad: 'k1-start', bitti: YAP('^komut:/?mp profile start(?: \\d+)?$')}, {ad: 'k1-top', bitti: SON}],
      durum: [
        {sohbet: 'geçerli bir sayı değil', ad: 's1-sayi'}, {sohbet: 'Bilinmeyen sözcük', ad: 's1-sozcuk'}, {sohbet: 'Kayıt yok|çalışmıyor', ad: 's1-once'}, {neden: '^Önce ölçümü', sohbet: 'komut|kullanım', ad: 's1-komut'}, {neden: '^Önce ölçümü', ad: 's1-basla', iyi: true},
        {neden: '^Tabloyu daha', ad: 's1-top', iyi: true}, {neden: '^Tabloyu yazdırdın', sohbet: 'satır gösteriliyor', ad: 's1-bos'}, {neden: '^Tabloyu yazdırdın', sohbet: 'için başladı|ölçümü başladı', ad: 's1-top', iyi: true}, {neden: '^Tabloyu yazdırdın', ad: 's1-doldu', iyi: true}, {neden: '^Dolu sunucuda', sohbet: 'ölçümü sürüyor', ad: 's1-erken', iyi: true}, {neden: '^Dolu sunucuda', ad: 's1-kisa'},
      ],
    },
    2: {dogru: ['s2-dogru'], ipucu: ['s2-ipucu'], tasi: {0: 's2-tur', 1: 's2-yer', 2: 's2-cagri', 3: 's2-toplam', 4: 's2-ortalama', 5: 's2-uzun'}},
    3: {soru: ['s3-dogru', 's3-kucuk', 's3-tur', 's3-yanlis'], ipucu: ['s3-ipucu']},
    4: {dogru: ['s4-dogru'], ipucu: ['s4-ipucu'], tasi: {0: 's4-bolge', 1: 's4-sayac', 2: 's4-sohbet', 3: 's4-tetik', 4: 's4-selam'}},
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false,
      kilavuz: [{ad: 'k-panel', bitti: [ACIK, ...A5]}, {ad: 'k5-bolum', bitti: [{panel: 'alan/siklik'}, ...A5]}, {ad: 'k5-ayar', bitti: A5}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k5-kalabalik', bitti: YAP('^kalabalik:')}, {ad: 'k5-olc', bitti: SON}],
      durum: [
        {kod: '"gecikme":[\\d.]+,"siklik":(?:-|0)', ad: 's5-ters'}, {neden: '^12 oyuncuyla', kod: '"varlik":true[\\s\\S]*"gecikme":[\\d.]+,"siklik":1,', ad: 's5-ayni', iyi: true}, {neden: '^12 oyuncuyla', ad: 's5-az', iyi: true}, {neden: '^Pazara giren', kod: '"giris":\\[\\]', ad: 's5-giris'}, {neden: '^Pazara giren', kod: '"gecikme":[1-9]', ad: 's5-gecikme'},
        {neden: '^Pazara giren', kod: '"siklik":(?:4[1-9]|[5-9]\\d|\\d{3,}),"giris"', ad: 's5-seyrek'}, {neden: '^Pazara giren', ad: 's5-karsila'}, {neden: '^pazar_acik 0', ad: 's5-kosul'}, {neden: '^Düzeltmeyi', ad: 's5-olc', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], goster: 's6-goster', baska: false, kod: {tezgah: C6.join('\n')}, tani: {hata: 's6-hata'},
      kilavuz: [{ad: 'k-panel', bitti: [ACIK, D6]}, {ad: 'k6-ac', bitti: [{panel: 'bul'}, D6]}, {ad: 'k6-yaz', bitti: D6}, {ad: 'k6-kaydet', bitti: {acik: false}}, {ad: 'k6-olc', bitti: SON}],
      durum: [
        {neden: 'en uzun çağrısı', kod: 'YUKSEK = 14;[\\s\\S]*y = 60; y < 60 \\+ YUKSEK', ad: 's6-ayni', iyi: true}, {neden: 'en uzun çağrısı', ad: 's6-cok', iyi: true}, {neden: 'hiç çalışmadı', kod: '"siklik":(?!300,)\\d+,"ad":"tezgah"', ad: 's6-seyrek'}, {neden: 'hiç çalışmadı', ad: 's6-tetik'},
        {neden: '^Pazarda 11', kod: 'BOY = (?!40\\b)\\d|var X = (?!-20\\b)| {4}Z = (?!-12\\b)', ad: 's6-boy'}, {neden: '^Pazarda 11', kod: 'y = 6[0-3];', ad: 's6-alcak'}, {neden: '^Pazarda 11', kod: 'y = 6[5-9];', ad: 's6-altkat'}, {neden: '^Pazarda 11', kod: 'YUKSEK = [12];[\\s\\S]*y = 64;', ad: 's6-ustkat'}, {neden: '^Pazarda 11', ad: 's6-sayi'}, {neden: '^Bir yün', ad: 's6-yenile'}, {neden: '^31 saniyede', ad: 's6-seyrek'}, {neden: '^Düzeltmeyi', ad: 's6-olc', iyi: true},
      ],
    },
    7: {
      dogru: ['s7-dogru'], goster: 's7-goster', baska: false, kod: {ekin: C7.join('\n'), agil: AGIL.join('\n'), saat: SAAT.join('\n')}, tani: {hata: 's7-hata'},
      kilavuz: [
        {ad: 'k7-panel', bitti: [ACIK, A7]}, {ad: 'k7-ayarlar', bitti: [{panel: 'tetik/server_tick'}, {panel: 'alan/siklik'}, A7]}, {ad: 'k7-tetik', bitti: [{panel: 'alan/siklik'}, A7]}, {ad: 'k7-siklik', bitti: A7},
        {ad: 'k7-script', bitti: [{panel: 'kayit/saat'}, S7]}, {ad: 'k7-saat', bitti: [{panel: 'ayar/benzersiz'}, S7]}, {ad: 'k7-kutu', bitti: S7}, {ad: 'k7-ekin', bitti: {kod: 'scheduleScript'}}, {ad: 'k7-son', bitti: SON},
      ],
      durum: [
        {neden: '^agil scripti 12', kod: '"saat":\\{"benzersiz":false[\\s\\S]*"siklik":1,"ad":"agil"', yok: 'scheduleScript', ad: 's7-basla', iyi: true}, {neden: '^agil scripti 12', kod: '"siklik":1,"ad":"agil"', ad: 's7-agil', iyi: true}, {neden: '^agil scripti 12', ad: 's7-agilaz', iyi: true}, {neden: 'inek yazısı 0 kez', ad: 's7-sustu'}, {neden: 'inek yazısı', ad: 's7-kesik'},
        {neden: '^saat scripti', kod: '"siklik":(?!20,)\\d+,"ad":"saat"', ad: 's7-saatseyrek'}, {neden: '^saat scripti', ad: 's7-saat', iyi: true}, {neden: 'acik_saniye', ad: 's7-sayac'}, {neden: '^ekin scriptinin', yok: 'scheduleScript', ad: 's7-ekin', iyi: true}, {neden: '^ekin scriptinin', ad: 's7-dilim'}, {neden: '^ekin scripti 31', ad: 's7-ekinseyrek'},
        {neden: 'ekin = null', ad: 's7-bitmedi'}, {neden: '^Tarlanın', kod: 'scheduleScript[\\s\\S]*', yok: 'y = 6[1-9]|y < (?:6\\d|7[0-3])\\b', ad: 's7-eksik'}, {neden: '^Tarlanın', ad: 's7-dar'},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    'k-panel': {c: ['Panel kapalı. Oyunun altındaki düğmeyle aç.'], i: IS('@0:düğmeyle', 'panelAc')},
    'k-kapat': {c: ['Paneli kapat, değişikliğin kendisi kaydolur. Sırada ölçüm var.'], i: IS('@0:kapat', 'kapat')},
    // ---- 1. Ölçüm ----
    's1-dogru': {c: ['On iki oyuncu, altmış saniye. En üstte bir bölge var, script bile değil! Bunu tahmin eder miydin?'], i: [['@0:en', 'kutla', TAB(1)], ...BAK('@0:en')]},
    's1-basla': {c: ['Ölçüm daha başlamadı. Sohbet kutusuna mp profile start altmış yaz.'], i: KOMUT('@0:kutusuna', ST)},
    's1-once': {c: ['Liste boş geldi, çünkü ölçüm hiç başlamadı. İlk komut start, yanına da altmış yaz.'], i: KOMUT('@0:ilk', ST)},
    's1-komut': {c: ['Oyun bu komutu tanımadı. Harflerine bir bak, tam böyle olacak.'], i: KOMUT('@0:tam', ST)},
    's1-sayi': {c: ['Süreyi yalnız rakamla yaz. Saniye sözcüğü gerekmez, altmış yeter.'], i: KOMUT('@0:altmış', ST)},
    's1-sozcuk': {c: ['Bu komutun sonundaki sözcüğü oyun bilmiyor. Yalnız kaç satır istediğini yaz.'], i: KOMUT('@0:satır', TOP())},
    's1-top': {c: ['Sayaç çalışıyor! Oyuncular içerideyse bir dakika ilerlet, sonra top beş yaz.'], i: [...IS('@0:ilerlet', 'ilerlet'), ...KOMUT('@0:top', TOP())]},
    's1-bos': {c: ['Liste geldi ama pazarda yalnız sen vardın, sorun saklandı. On bir oyuncu girsin, sonra ölçümü baştan yap.'], i: IS('@0:on', 'kalabalik')},
    's1-doldu': {c: ['Eski liste işe yaramaz, boş pazarda çıkmıştı. Oyuncular içerideyken ölçümü baştan başlat.'], i: KOMUT('@0:ölçümü', ST)},
    's1-erken': {c: ['Süre daha dolmadı, bu liste yarım. Bir dakika ilerlet, sonra listeyi yeniden iste.'], i: IS('@0:ilerlet', 'ilerlet')},
    's1-kisa': {c: ['Bu ölçüm çok kısa sürmüş. Baştan başlat, bir dakika ilerlet, sonra listeyi iste.'], i: [...KOMUT('@0:baştan', ST), ...IS('@0:ilerlet', 'ilerlet')]},
    'k1-kalabalik': {c: ['Pazar bomboş, böyle ölçülmez. On bir oyuncu girsin düğmesine bas.'], i: IS('@0:on', 'kalabalik')},
    'k1-start': {c: ['Pazar doldu. Şimdi sohbet kutusuna mp profile start altmış yaz.'], i: KOMUT('@0:kutusuna', ST)},
    'k1-top': {c: ['Oyuncular girmeden başlattıysan, ölçümü baştan başlat. Bir dakika ilerlet, sonra sohbete mp profile top beş yaz.'], i: [...IS('@0:ilerlet', 'ilerlet'), ...KOMUT('@0:sohbete', TOP())]},
    's1-goster': {gosteri: true, kurulum: K1, ortam: O1, duzen: 'oyun', c: [
      ['On bir oyuncuyu içeri alıyorum, altmış saniyelik ölçümü başlatıyorum.', null, 0.2], ['Bir dakika ilerletip ilk beş satırı istiyorum.', null, 0.2], ['En üstte pazarın bölgesi!', null, 0.3],
    ], i: [GIRSIN('@0'), OLC('@0:altmış'), SAR('@1'), LISTE('@1:ilk'), ...BAK('@2')]},
    // ---- 2. Satırın parçaları ----
    's2-dogru': {c: ['Altı parça, altı cevap. Artık her satırı böyle okursun!'], i: [['@0', 'kutla', 'metin']]},
    's2-ipucu': {c: ['Parçanın içindeki sözcüğe bak. Toplam, ortalama, en uzun, hepsi kendini anlatıyor.']},
    's2-tur': {c: ['Tick, süre değil burada. Satırın başındaki sözcük hep aynı şeyi söylüyordu. Fenerde orada script yazıyordu.']},
    's2-yer': {c: ['Region, bölge demek. Yanındaki üç sayı da bloğun koordinatı. Bu, hangi soruya cevap?'].map((x) => [x, x.replace('Region', 'Ricın')])},
    's2-cagri': {c: ['Altmış saniyede her tick bir kez olunca bin iki yüz eder. Neyi saymış?']},
    's2-toplam': {c: ['Bu, tek bir seferin süresi değil. Bin iki yüz çalışmanın hepsi üst üste konmuş.']},
    's2-ortalama': {c: ['Yarım milisaniye kadar. Toplamı çalışma sayısına bölünce çıkan sayı bu.']},
    's2-uzun': {c: ['Bin iki yüz çalışmanın içinden yalnız biri bu kadar sürmüş. Nasıl bir seferdi o?']},
    // ---- 3. Soru ----
    's3-dogru': {c: ['Doğru! Saniyede bin altı yüz damla, bir dakikada dokuz bin altı yüz milisaniye eder.']},
    's3-kucuk': {c: ['Liste ortalamaya göre dizilmiyor. İki satırın toplamına bir bak.']},
    's3-tur': {c: ['Türün sırası yoktur, bir script de birinci olabilirdi. Çağrı sayılarını karşılaştır.']},
    's3-yanlis': {c: ['Tek bir damla sorun olmazdı. Ama kaç damla düşmüş, çağrı sayısına bak.']},
    's3-ipucu': {c: ['Musluğu hatırla. Çağrı sayısını ortalamayla çarp, ne çıkıyor?']},
    // ---- 4. Önce hangisi ----
    's4-dogru': {c: ['Sırayı tahminin değil, liste belirledi. Arkadaşın artık nereden başlayacağını biliyor!'], i: [['@0', 'kutla', 'metin']]},
    's4-ipucu': {c: ['İlk olarak toplamlara bak. Sonra kendine sor, bu satır bir başkasının kutusu mu?']},
    's4-bolge': {c: ['Bu satırın toplamı ötekilerin hepsinden büyük. Nereden başlardın?']},
    's4-sayac': {c: ['Toplamı üç bin milisaniye, dokunmamak olmaz. Ama listede üstünde olanlar da var.']},
    's4-sohbet': {c: ['Bir dakikada altmış milisaniye. Bu, dakikanın binde biri. Uğraşmaya değer mi?']},
    's4-tetik': {c: ['Hediyeyi kutusuyla tartmıştık. Hemen altındaki satırla sayıları neredeyse aynı, neden?']},
    's4-selam': {c: ['Toplamı da en uzunu da küçük. Oyuncu on katına çıksa yine altta kalır.']},
    // ---- 5. Bölge ----
    's5-dogru': {c: ['Bölge hafifledi, giren yine hemen karşılanıyor. İkinci liste de kanıtın!'], i: [['@0', 'kutla', 'oyun']]},
    's5-ayni': {c: ['Bölge hâlâ her tick, tavuğa bile bakıyor. Paneli açıp Bölgeler bölümünden o iki ayarı bul.'], i: IS('@0:paneli', 'panelAc')},
    's5-ters': {c: ['Bu sayı, kaç tickte bir bakacağıdır. Küçülürse daha sık bakar. Büyüt, yirmi yazarsan saniyede bir olur.'], i: IS('@0:sayı', 'alan/siklik')},
    's5-az': {c: ['Azaldı ama yetmedi. Sıklığı biraz daha büyüt, ya da varlıkları kontrol etmesini kapat.'], i: IS('@0:sıklığı', 'alan/siklik')},
    's5-seyrek': {c: ['Bölge ucuz, ama artık çok seyrek bakıyor. Giren iki saniyede karşılanmalı, yani en çok kırk tick.'], i: IS('@0:seyrek', 'alan/siklik')},
    's5-gecikme': {c: ['Tetikleme gecikmesi karşılamayı geciktiriyor. Onu yine sıfır yap, senin işin güncelleme sıklığıyla.'], i: IS('@0:tetikleme', 'alan/gecikme')},
    's5-giris': {c: ['Giriş listesi boşalmış, artık kimse karşılanmıyor. Karsila scriptini oraya geri ekle.'], i: IS('@0:giriş', 'alan/giris')},
    's5-karsila': {c: ['Bölge ucuz, ama giren artık karşılanmıyor. Şekli ve giriş listesi eskisi gibi dursun.'], i: IS('@0:giriş', 'alan/giris')},
    's5-kosul': {c: ['Koşulu silince kapalı pazarda da karşılıyor. Yoran koşul değil, ona kaç kez bakıldığı. Koşulları geri koy.'], i: IS('@0:koşulları', 'alan/etkin')},
    's5-olc': {c: ['Ayar tamam! Şimdi kanıtla. Oyuncular içerideyken altmış saniyelik ölçümü yeniden yap.'], i: [...IS('@0:oyuncular', 'kalabalik'), ...KOMUT('@0:ölçümü', ST)]},
    'k5-bolum': {c: ['Soldaki listeden Bölgeler bölümüne gir.'], i: IS('@0:bölgeler', 'bolum/regions')},
    'k5-ayar': {c: ['Güncelleme sıklığına yirmi yaz, ya da varlıkları kontrol et kutusunu kapat. İkisi birden de olur.'], i: [...IS('@0:güncelleme', 'alan/siklik'), ['@0:varlıkları', 'fare', 'panel:alan/varlik']]},
    'k5-kalabalik': {c: ['Boş pazarda ölçmeyelim. On bir oyuncu girsin.'], i: IS('@0:on', 'kalabalik')},
    'k5-olc': {c: ['Sohbete start altmış yaz, bir dakika ilerlet, sonra top beş yaz.'], i: [...KOMUT('@0:sohbete', ST), ...IS('@0:ilerlet', 'ilerlet')]},
    's5-goster': {gosteri: true, kurulum: K5, ortam: O1, duzen: 'oyun', c: [
      ['Pazar bölgesinde varlıkları kontrol etmesini kapatıyorum, sıklığa da yirmi yazıyorum.', null, 0.2], ['Oyuncular girsin. Aynı ölçümü yapıyorum.', null, 0.3], ['Bölge ilk beşte bile yok! Saniyede bir bakması, karşılamaya yetiyor.', null, 0.3],
    ], i: [...AC('@0', 'regions'), ['@0:varlıkları', 'panelbas', 'alan/varlik'], ['@0:sıklığa', 'panelyaz', 'alan/siklik', '20', 1], ['@0:yazıyorum', 'panelkapat'], GIRSIN('@1'), ...OLCUM('@1:aynı'), ['@2', 'fare', TAB(1)], ['@2:yetiyor', 'kutla', 'oyun']]},
    // ---- 6. Tezgah ----
    's6-dogru': {c: ['Takılma bitti! Sıklığa dokunmadın, işin kendisini küçülttün. Sayı da hâlâ doğru.'], i: [['@0', 'kutla', 'oyun']]},
    's6-ayni': {c: ['Script hâlâ on dört kat geziyor. Yünler kaç katta duruyordu? Paneli açıp döngünün sınırlarına bak.'], i: IS('@0:paneli', 'panelAc')},
    's6-cok': {c: ['Azaldı, ama elliyi hâlâ geçiyor. Üç kat yeter, altmış dört ile altmış altı arası.'], i: ED('@0:üç')},
    's6-seyrek': {c: ['Seyrek çalışınca donma azalmaz, yalnız geç gelir. Sıklığı üç yüze geri al, işin kendisini küçült.'], i: IS('@0:sıklığı', 'bolum/settings')},
    's6-tetik': {c: ['Tezgah scripti artık hiç çalışmıyor. Sunucu ayarlarındaki tetikleyici yerinde mi, bir bak.'], i: IS('@0:sunucu', 'bolum/settings')},
    's6-boy': {c: ['Hızlandı, ama pazarın kenarındaki yünler sayılmadı. En ve boy eskisi gibi kalsın, yalnız yüksekliği daralt.'], i: ED('@0:yüksekliği')},
    's6-alcak': {c: ['Döngü altmıştan başlıyor, ama yünlerin hepsine yetişmiyor. Başlangıcı da yünlerin ilk katına taşı.'], i: ED('@0:başlangıcı')},
    's6-altkat': {c: ['En alttaki yünler sayılmadı. Yün altmış dördüncü katta başlıyor, döngü de oradan başlasın.'], i: ED('@0:döngü')},
    's6-ustkat': {c: ['En üst kat dışarıda kaldı. Altmış dörtten başlayınca üç kat gerekir.'], i: ED('@0:üç')},
    's6-sayi': {c: ['Hızlandı, ama sayı tutmuyor. Pazarın her köşesi ve üç katın hepsi sayılsın.'], i: ED('@0:üç')},
    's6-yenile': {c: ['Yün kaldırılınca sayı yenilenmiyor. Script on beş saniyede bir baştan saysın.'], i: ED('@0:baştan')},
    's6-hata': {c: ['Script takıldı. İşaretlediğim satıra bak, yalnız sayıları değiştirmen yeterliydi.'], i: [['@0', 'isaret', '$yer']]},
    'k6-ac': {c: ['Scriptler bölümünde tezgah scriptini aç.'], i: [...IS('@0:scriptler', 'bolum/scripts'), ['@0:tezgah', 'fare', 'panel:kayit/tezgah']]},
    'k6-yaz': {c: ['Yükseklik döngüsü altmıştan başlayıp on dört kat çıkıyor. Altmış dörtten başlat, yüksekliği de üç yap.'], i: [['@0:yükseklik', 'isaret', '18:'], ['@0:yükseklik', 'fare', '18:'], ['@0:yüksekliği', 'fare', '4:'], ['@0:yüksekliği', 'isaret', '4:']]},
    'k6-kaydet': {c: ['Kaydet düğmesine bas, sunucu yeni hali alsın. Sonra paneli kapat.'], i: IS('@0:kaydet', 'kaydet')},
    's6-olc': {c: ['Kod tamam! Şimdi kanıtla. Paneli kapat, altmış saniyelik ölçümü yeniden yap.'], i: IS('@0:paneli', 'kapat')},
    'k6-olc': {c: ['Sohbete start altmış yaz, bir dakika ilerlet, sonra top beş script yaz.'], i: [...KOMUT('@0:sohbete', ST), ...IS('@0:ilerlet', 'ilerlet')]},
    's6-goster': {gosteri: true, kurulum: K6, ortam: O6, panel: 'scripts/tezgah', c: [
      ['Yükseklik üç olacak, döngü de altmış dörtten başlayacak.', null, 0.2], ['Kaydedip ölçüyorum.', null, 0.3], ['En uzun seferi ellinin altında!', null, 0.3],
    ], i: [['@0:yükseklik', 'degistir', 4, '14', '3'], ['@0:döngü', 'degistir', 18, 'y = 60; y < 60', 'y = 64; y < 64'], ['@1', 'panelbas', 'kaydet'], ['@1', 'panelkapat'], ...OLCUM('@1:ölçüyorum', '5 script'), ['@2', 'fare', TAB(1, 6)], ['@2', 'isaret', TAB(1, 6)]]},
    // ---- 7. Çiftlik ----
    's7-dogru': {c: ['Üçü de yavaştı, üçü de ayrı sebepten. Nereye bakacağını liste söyledi, çözümü sen buldun!'], i: [['@0', 'kutla', 'oyun']]},
    's7-basla': {c: ['Çiftliği ölç, listeyi oku. Çağrı sayısı en çok olan script hangisi? Bu kadar sık çalışması gerekiyor mu?'], i: KOMUT('@0:listeyi', TOP('10'))},
    's7-agil': {c: ['İnek yazısı hâlâ her tick gönderiliyor. Ekranda üç saniye duruyor zaten, sıklığını büyüt.'], i: IS('@0:sıklığını', 'bolum/settings')},
    's7-agilaz': {c: ['İnek yazısı azaldı ama daha ucuzlar. Saniyede bir yeter, yani yirmi.'], i: IS('@0:saniyede', 'alan/siklik')},
    's7-kesik': {c: ['Ucuzladı, ama yazı ekranda kesiliyor. Üç saniyede kayboluyor, ondan sık gelsin. Yirmi iyi bir sayı.'], i: IS('@0:yirmi', 'bolum/settings')},
    's7-sustu': {c: ['İnek yazısı on saniyede bir kez bile gelmedi. Tetikleyicisi yerinde dursun, sıklığı da yirmi olsun.'], i: IS('@0:tetikleyicisi', 'bolum/settings')},
    's7-saat': {c: ['Sık çalışan tamam! Şimdi listede load yazan satıra bak. Saat scripti her seferinde baştan yükleniyor, ayarını düzelt.'], i: IS('@0:saat', 'bolum/scripts')},
    's7-saatseyrek': {c: ['Seyrek çalışınca saniye sayacı geri kalıyor, yükleme de sürüyor. Sıklığı yirmide bırak, Benzersiz kutusuna bak.'], i: IS('@0:sıklığı', 'bolum/settings')},
    's7-sayac': {c: ['Saniye sayacı artık her saniye artmıyor. Saat tetikleyicisinin sıklığı yirmi olmalı.'], i: IS('@0:sıklığı', 'bolum/settings')},
    's7-ekin': {c: ['İki iş bitti, kaldı biri! Ekin tek seferde yüz milisaniye. Tarla küçülmüyor, işi ticklere yay.'], i: IS('@0:ekin', 'bolum/scripts')},
    's7-dilim': {c: ['Bölmüşsün, güzel. Ama dilim hâlâ büyük, elliyi geçiyor. Her tickte sekiz sütun yeter.'], i: ED('@0:dilim')},
    's7-ekinseyrek': {c: ['Ekin artık çok seyrek çalışıyor, donma da yalnız geç gelir. Sıklığı üç yüze geri al, işi böl.'], i: IS('@0:sıklığı', 'bolum/settings')},
    's7-bitmedi': {c: ['Deftere hiç sayı yazılmadı. Script hata vermiyorsa, son dilimden sonra yazan satıra bak.'], i: ED('@0:son')},
    's7-eksik': {c: ['Toplam tutmuyor. Dilimler arasında sayı elden ele geçsin, hiçbir sütun atlanmasın, iki kez de sayılmasın.'], i: ED('@0:sayı')},
    's7-dar': {c: ['Bu tarla gerçekten on dört kat yüksek, daraltınca ekinler kaçtı. Alanı bırak, işi ticklere yay.'], i: ED('@0:alanı')},
    's7-hata': {c: ['Script takıldı. İşaretlediğim satıra bak, parantezler ve adlar yerinde mi?'], i: [['@0', 'isaret', '$yer']]},
    'k7-panel': {c: ['İnek yazısı her tick çalışıyor. Paneli aç, sıklığını birlikte bulalım.'], i: IS('@0:paneli', 'panelAc')},
    'k7-ayarlar': {c: ['Sunucu ayarlarına gir, listeden sunucu tik satırını seç.'], i: [...IS('@0:sunucu', 'bolum/settings'), ['@0:listeden', 'fare', 'panel:kayit/server_tick']]},
    'k7-tetik': {c: ['Tetikleyicileri düzenle düğmesine bas. İlk satır agil scripti.'], i: IS('@0:tetikleyicileri', 'tetik/server_tick')},
    'k7-siklik': {c: ['Agil seçiliyken sıklığa yirmi yaz. Yazı saniyede bir gelir, ekranda hiç kesilmez.'], i: IS('@0:sıklığa', 'alan/siklik')},
    'k7-script': {c: ['Sırada baştan yüklenen script var. Panelde Scriptler bölümüne geç.'], i: [['@0:panelde', 'fare', 'panel:panelAc'], ...IS('@0:scriptler', 'bolum/scripts')]},
    'k7-saat': {c: ['Listeden saat scriptini aç.'], i: IS('@0:saat', 'kayit/saat')},
    'k7-kutu': {c: ['Saat scripti açıkken alttaki Benzersiz kutusunu işaretle.'], i: [['@0:saat', 'fare', 'panel:kayit/saat'], ...IS('@0:benzersiz', 'ayar/benzersiz')]},
    'k7-ekin': {c: ['Ekin scripti kaldı. Her tickte sekiz sütun say, kalanı bir tick sonraya kur. Toplam bitince deftere yaz.'], i: IS('@0:ekin', 'kayit/ekin')},
    'k7-son': {c: ['Üçüne de dokundun. Kaydet, sonra yeniden ölç. Listede hâlâ sırıtan var mı?'], i: IS('@0:kaydet', 'kaydet')},
    's7-goster': {gosteri: true, kurulum: K7, ortam: O7, panel: 'settings/server_tick', c: [
      ['Agil her tick çalışıyordu, saniyede bire indiriyorum.', null, 0.2], ['Saat hep baştan yükleniyordu. Benzersiz kutusunu işaretliyorum.', null, 0.3],
      ['Ekin ağır, onu geçen dersteki gibi bölüyorum. Her tickte sekiz sütun sayıyor, kalanı sonraki ticke kuruyor, bitince deftere yazıyor.', null, 0.3], ['Üç yavaş iş, üç ayrı çare!', null, 0.3],
    ], i: [['@0', 'panelbas', 'tetik/server_tick'], ['@0:saniyede', 'panelyaz', 'alan/siklik', '20', 1], ['@0:indiriyorum', 'panelbas', 'bitti'], ['@1', 'panelbas', 'bolum/scripts'], ['@1:hep', 'panelbas', 'kayit/saat'], ['@1:benzersiz', 'panelbas', 'ayar/benzersiz'], ['@2', 'panelbas', 'kayit/ekin'], ['@2:geçen', 'kod', C7], ['@2:sekiz', 'odak', [4, 14]], ['@2:kalanı', 'odak', [36, 37, 38, 39]], ['@2:bitince', 'odak', [30, 31, 32, 33, 34]], ['@3', 'odak', null], ['@3', 'panelbas', 'kaydet'], ['@3:çare', 'kutla', 'oyun']]},
    's8-dogru': {c: ['Artık elinde kendi sunucunun ilk ve son listesi var. En güzel kanıt bu!'], i: [['@0', 'kutla', 'metin']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['k1-kalabalik', [IPU]], ['s1-komut', [SOH('/mp profil start 60')]], ['s1-sozcuk', [SOH('/mp profile top beş')]], ['s1-once', [SOH(TOP())]], ['s1-basla', [SOH('merhaba')]], ['s1-sayi', [SOH('/mp profile start altmış')]], ['s1-bos', [SOH(ST), ILER, SOH(TOP())]], ['s1-doldu', [KAL]], ['s1-top', [SOH(ST)]], ['k1-top', [IPU]], ['s1-erken', [SOH(TOP())]],
      ['s1-kisa', [SOH('/mp profile start 10'), ILER, SOH(TOP())]], ['k1-start', [['bas', 'bastan'], KAL, IPU]], ['s1-dogru', [SOH(ST), ILER, SOH(TOP())]],
    ],
    2: [['s2-ipucu', [IPU]], ...[['tur', 2], ['yer', 1], ['cagri', 4], ['toplam', 5], ['ortalama', 6], ['uzun', 4]].map(([a, k], i) => ['s2-' + a, [['tasi', i + 1, k]]]), ['s2-dogru', [1, 2, 3, 4, 5, 6].map((x) => ['tasi', x, x])]],
    3: [['s3-ipucu', [IPU]], ['s3-kucuk', 1], ['s3-tur', 2], ['s3-yanlis', 3], ['s3-dogru', 0]],
    4: [['s4-ipucu', [IPU]], ['s4-bolge', [['tasi', 1, 2]]], ['s4-sayac', [['tasi', 2, 1]]], ['s4-sohbet', [['tasi', 3, 1]]], ['s4-tetik', [['tasi', 4, 1]]], ['s4-selam', [['tasi', 5, 2]]], ['s4-dogru', [1, 2, 3, 2, 3].map((k, i) => ['tasi', i + 1, k]).map(([t, x], i) => [t, x, [1, 2, 3, 2, 3][i]])]],
    5: [
      ['k-panel', [IPU]], ['s5-ayni', [SOH(ST)]], ['k5-bolum', [PAC, ...b('bolum/scripts'), IPU]], ['k5-ayar', [...b('bolum/regions'), IPU]], ['s5-ters', [yaz('alan/siklik', '0'), KAPAT]], ['s5-az', BOL5('siklik', '2')], ['s5-seyrek', BOL5('siklik', '200')], ['s5-gecikme', BOL5('siklik', '20', yaz('alan/gecikme', '80'))],
      ['s5-karsila', BOL5('gecikme', '0', yaz('sekil/0/bx', '1'))], ['s5-giris', [PAC, ...b('bolum/regions'), yaz('sekil/0/bx', '8'), ...b('alan/giris', 'blok/0', 'kaldir', 'bitti'), KAPAT]], ['s5-kosul', [['bas', 'bastan'], ...BOL5('siklik', '20', ...b('alan/etkin', 'blok/0', 'kaldir', 'bitti'))]], ['s5-olc', [['bas', 'bastan'], ...BOL5('siklik', '20')]], ['k-kapat', [PAC, IPU]], ['k5-kalabalik', [KAPAT, IPU]], ['k5-olc', [KAL, IPU]], ['s5-dogru', [SOH(ST), ILER, SOH(TOP())]],
    ],
    6: [
      ['k-panel', [IPU]], ['k6-ac', [PAC, IPU]], ['k6-yaz', [...b('bolum/scripts', 'kayit/tezgah'), IPU]], ['s6-ayni', [KAPAT, SOH(ST)]], ['s6-cok', [PAC, ...T6D(-20, -12, 40, 10)]], ['s6-alcak', T6D(-20, -12, 40, 6)], ['s6-altkat', T6D(-20, -12, 40, 3, 65)], ['s6-ustkat', T6D(-20, -12, 40, 2, 64)], ['s6-boy', T6D(-20, -12, 20, 3, 64)],
      ['s6-sayi', [kod(DEG(C6, ['x < X + BOY', 'x < X + BOY - 20'])), KD]], ['s6-yenile', [kod(DEG(C6, ['main(c)', 'main(c) { if (!c.getServer().getStates().has("tezgah")) say(c); } function say(c)'])), KD]], ['s6-hata', [kod(DEG(C6, ['YUKSEK = 3', 'YUKSEK = '])), KD]],
      ['s6-seyrek', [kod(T6), ...b('bolum/settings', 'kayit/server_tick', 'tetik/server_tick', 'blok/0'), yaz('alan/siklik', '1200'), ...b('bitti'), KAPAT]], ['s6-tetik', [PAC, ...b('bolum/settings', 'tetik/server_tick', 'blok/0', 'kaldir', 'bitti'), KAPAT]], ['k6-kaydet', [['bas', 'bastan'], PAC, ...b('bolum/scripts', 'kayit/tezgah'), kod(C6), IPU]], ['s6-olc', [KD]], ['k6-olc', [KAPAT, IPU]], ['s6-dogru', [SOH(ST), ILER, SOH(TOP())]],
    ],
    7: [
      ['k7-panel', [IPU]], ['s7-basla', [SOH(TOP('10'))]], ['k7-ayarlar', [PAC, IPU]], ['k7-tetik', [...b('bolum/settings', 'kayit/server_tick'), IPU]], ['k7-siklik', [...b('tetik/server_tick', 'blok/0'), IPU]], ['s7-agilaz', [yaz('alan/siklik', '2'), ...b('bitti'), KAPAT]], ['s7-kesik', TIK7(0, '100')], ['s7-sustu', [PAC, ...b('bolum/settings', 'kayit/server_tick', 'tetik/server_tick', 'blok/0', 'kaldir', 'bitti'), KAPAT]], ['s7-saat', [['bas', 'bastan'], ...TIK7(0, '20')]],
      ['k7-script', [IPU]], ['s7-saatseyrek', TIK7(1, '60')], ['k7-saat', [PAC, ...b('bolum/scripts'), IPU]], ['k7-kutu', [...b('kayit/saat'), IPU]], ['s7-sayac', [...b('ayar/benzersiz'), KAPAT]], ['s7-ekin', TIK7(1, '20')], ['k7-ekin', [IPU]], ['s7-agil', TIK7(0, '1')], ['s7-ekinseyrek', [...TIK7(2, '1200'), ...TIK7(0, '20')]],
      ['s7-dilim', [PAC, ...b('bolum/scripts', 'kayit/ekin'), kod(DILIMLI(30)), KD, KAPAT, ...TIK7(2, '300')]], ['s7-bitmedi', [PAC, ...b('bolum/scripts', 'kayit/ekin'), kod(DEG(C7, ['son === BOY', 'son > BOY'])), KD]], ['s7-eksik', [kod(DEG(C7, ['olay, son, n', 'olay, son, 0'])), KD]], ['s7-dar', [kod(DILIMLI(8, 'y = 64; y < 67')), KD]], ['s7-hata', [kod(DEG(C7, ['DILIM = 8', 'DILIM = '])), ...b('calistir')]], ['k7-son', [kod(C7), IPU]], ['s7-dogru', [KD]],
    ],
  },
}));
