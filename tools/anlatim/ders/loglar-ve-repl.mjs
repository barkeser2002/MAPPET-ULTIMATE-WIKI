// 68. ders: loglar, REPL ve editörün araçları. Sahne: çiftliğin gece nöbetçisi, defteri (Loglar) ve telefonu (REPL). Biçim: ../OKU.md (panel adımları)
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const TEK = (h) => new RegExp(`(?<![\\p{L}\\p{N}_])${h}(?![\\p{L}\\p{N}_])`, 'gu');
const SOZ = [[/ERROR/g, 'eror'], [/WARNING/g, 'vorning'], [/INFO/g, 'info'], [/DEBUG/g, 'dibag'], [/REPL/g, 'repıl'], [/VS Code/g, 'vi es kod'], [TEK('null'), 'nal'], [TEK('return'), 'ritörn'], [/getPlayer/g, 'get pleyır'], [TEK('size'), 'sayz'], [TEK('sound'), 'saund'], [TEK('title'), 'taytıl'], [TEK('dts'), 'di ti es'], [/Ctrl/g, 'kontrol'], [/Enter/g, 'entır'], [/Shift/g, 'şift'], [/kapi_acik/g, 'kapı açık'], [TEK('altin'), 'altın'], [TEK('main'), 'meyn'], [TEK('Main'), 'Meyn'], [TEK('s'), 'se'], [TEK('c'), 'ce'], [TEK('p'), 'pe'], [TEK('mp'), 'em pi'], [/IScriptEvent/g, 'ay skript ivent'], [/reference/g, 'refırıns']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
const SC = (o) => Object.fromEntries(Object.entries(o).map(([a, l]) => [a, l.join('\n') + '\n'])), F = (bas, ...ic) => [`function ${bas}`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'], P = 'var p = c.getSubject();';
// ---- Adımların kodu (ders dosyasıyla birebir) ----
const MARKET3 = F('main(c)', 'var p = c.getSubject(),', '    altin = p.getStates().getNumber("altin");', '', 'if (altin < 5)', '{', '    p.send("§cAltının yetmiyor.");', '', '    return;', '}', '', 'p.getStates().add("altin", -5);', 'p.giveItem(mappet.createItem("minecraft:bread", 1));', 'mappet.getLogger().info("market: " + p.getName() + " ekmek aldı, kalan altın " + (altin - 5));');
const ESKI = 'eski.send("§eRekorun kırıldı! Yeni rekor " + puan + ".");', KAYIT = ['defter.setNumber("rekor", puan);', 'defter.setString("rekor_sahibi", p.getName());', 'p.send("§6Yeni rekor: " + puan);'];
const REKOR = (l = [ESKI, ...KAYIT], once = ['if (puan <= defter.getNumber("rekor")) return;']) => F('main(c)', 'var p = c.getSubject(),', '    sunucu = c.getServer(),', '    defter = sunucu.getStates(),', '    puan = p.getStates().getNumber("puan"),', '    eski = sunucu.getPlayer(defter.getString("rekor_sahibi"));', '', ...once, ...l), REKOR1 = REKOR(['if (eski) ' + ESKI, ...KAYIT]);
const KAPI = F('main(c)', 'var p = c.getSubject(),', '    acik = c.getServer().getStates().getString("zindan_kapisi");', '', 'if (acik === "acik")', '{', '    p.send("§aKapı açık, geç.");', '', '    return;', '}', '', 'p.send("§cKapı kilitli.");');
const MARKET6 = [
  ...F('main(c)', 'var p = c.getSubject(),', '    d = p.getStates(),', '    altin = d.getNumber("altin"),', '    altinci = d.getNumber("altinci_gun");', '', 'if (altin < 5)', '{', '    p.send("§cYetmiyor. Kesende " + altin + " altin var.");', '', '    return;', '}', '', 'd.add("altin", -5);', 'p.giveItem(mappet.createItem("minecraft:bread", 1));', 'yazdir(p);', '', 'if (altinci === 1) indirim(p);'), '',
  ...F('yazdir(p)', 'p.send("§aKalan altin: " + p.getStates().getNumber("altin"));'), '', ...F('indirim(p)', '// Altıncı gün gelenlere bir altın geri', 'p.getStates().add("altin", 1);', 'p.send("§eAltıncı gün: 1 altin geri verildi.");'), '', ...F('sat(c)', P, '', 'p.getStates().add("altin", 20);', 'yazdir(p);'),
];
const HEPSI = (l, a, b) => l.map((x) => x.replaceAll(a, b)), BIRI = (l, n) => l.map((x) => (n > 0 && x.includes('"altin"') ? (n--, x.replace('"altin"', '"para"')) : x));
const ZAFER = (...l) => F('main(c)', 'var p = c.getSubject(),', '    puan = p.getStates().getNumber("puan");', '', ...l), BUYUK = 'p.sendTitle("§6Kazandın!");', KUCUK = 'p.sendSubtitle("§7Puanın: " + puan);', YORUM = '// başlığın altına küçük harflerle puanı yaz', Z7 = ZAFER(BUYUK, YORUM), Z8 = ZAFER(BUYUK, KUCUK);
const REF = '/// <reference path="mappet.d.ts" />', PRM = '/** @param {IScriptEvent} c */', DTS = '/mp script dts';
const SOR = ['c.getServer().getAllPlayers().size()', 'c.getServer().getStates().getNumber("kapi_acik")', 's.getStates().getNumber("altin")'];
// ---- Adımların günlüğü ----
const LOG = (gun, l) => l.map(([s, duzey, yazi]) => ({saat: `${gun} ${s}`, duzey, yazi})), E = 'ERROR', W = 'WARNING', I = 'INFO', D = 'DEBUG', RH = "[Mappet Script] 'rekor' failed", RS = 'in main() at line 10: TypeError: null has no such function "send"';
const GECE = LOG('2026_03_14', [
  ['21:02:11', I, 'market: Ece ekmek aldı, kalan altın 14'], ['21:04:40', I, 'gunluk: Can günlük ödülünü aldı'], ['21:09:03', D, 'kapi: zindan kapısı soruldu, kapi_acik = 1'], ['21:15:27', W, 'market: stok azaldı, ekmek 6'], ['21:31:52', I, 'rekor: yeni rekor 120, Naz'], ['21:33:18', D, 'rekor: Ece bitirdi, puan 85'], ['21:36:20', E, 'kapi: anahtar sandığı yerinde yok (120, 64, -8)'],
  ['21:40:06', I, 'market: Ece ekmek aldı, kalan altın 9'], ['22:05:44', I, 'gunluk: Naz günlük ödülünü aldı'], ['22:18:30', W, 'market: stok azaldı, ekmek 5'], ['22:47:12', D, 'rekor: Can bitirdi, puan 134'], ['22:47:12', E, `${RH} ${RS}`], ['22:49:35', D, 'rekor: Can bitirdi, puan 151'], ['22:49:35', E, `${RH} ${RS}`], ['22:58:01', I, 'market: Can ekmek aldı, kalan altın 21'],
  ['23:01:20', D, 'rekor: Ece bitirdi, puan 140'], ['23:01:20', E, `${RH} ${RS}`], ['23:12:49', W, 'gunluk: Ece günlük ödülü iki kez istedi, verilmedi'], ['23:20:08', E, `${RH} 6 more times since the last line; latest ${RS}`], ['23:41:55', I, 'market: Ece ekmek aldı, kalan altın 4'],
]);
// ---- Kurulumlar ve dünyalar (adımların başı) ----
const K1 = {log: GECE, scripts: {}}, K3 = {log: GECE, scripts: SC({market: MARKET3, rekor: REKOR()}), araclar: ['bul']}, K4 = {scripts: SC({kapi: KAPI}), araclar: ['repl']}, K6 = {scripts: SC({market: MARKET6}), araclar: ['bul']}, K7 = {scripts: SC({zafer: Z7}), araclar: ['belge', 'bul']}, K8 = {scripts: SC({zafer: Z8}), araclar: ['bul']};
export const KURULUM = {1: K1, 3: K3, 4: K4, 6: K6, 7: K7, 8: K8};
const FS = ['f6', 'sohbet'], O3 = {ad: 'Oyuncu', kontrol: FS, defter: {puan: 134, altin: 12}, sunucuDefter: {rekor: 120, rekor_sahibi: 'Naz'}, defterGoster: true}, O4 = {oyuncular: ['Ece', 'Can'], defter: {altin: 12}, sunucuDefter: {kapi_acik: 7}, kontrol: ['f6']}, O6 = {kontrol: ['f6'], defter: {para: 20}, defterGoster: true}, O7 = {kontrol: ['f6'], defter: {puan: 134}}, O8 = {kontrol: FS, defter: {puan: 134}};
// ---- Örnek: çiftlik. Kuyunun suyu sunucunun defterinde ----
const KUYU = (is = 'send') => F('main(c)', 'var p = c.getSubject(),', '    d = c.getServer().getStates();', '', 'd.add("su", -1);', `p.${is}("§bBir kova çektin. Kalan su: " + d.getNumber("su"));`), KH = "[Mappet Script] 'kuyu' failed in main() at line 7: TypeError: p.sned is not a function";
const CIFTLIK = LOG('2026_03_09', [
  ['20:05:11', I, 'kuyu: Kaan su çekti, kalan 46'], ['20:12:40', I, 'firin: 6 ekmek pişti'], ['20:31:02', D, 'ahir: 4 inek sayıldı'], ['20:48:19', W, 'ahir: yem azaldı, 4 balya'], ['21:07:55', I, 'kuyu: Kaan su çekti, kalan 45'], ['21:20:36', E, 'firin: odun bitti, ocak söndü'], ['21:52:46', D, 'kuyu: Ece kovayı indirdi'], ['21:52:47', E, KH],
  ['22:03:12', I, 'firin: 6 ekmek pişti'], ['22:14:08', D, 'kuyu: Can kovayı indirdi'], ['22:14:09', E, KH], ['22:40:33', W, 'ahir: yem azaldı, 3 balya'], ['23:02:27', I, 'firin: 6 ekmek pişti'], ['23:30:51', D, 'ahir: 4 inek sayıldı'],
]);
const KC = {log: CIFTLIK, scripts: SC({kuyu: KUYU('sned')}), araclar: ['repl', 'bul']}, KR = {scripts: SC({kuyu: KUYU()}), araclar: ['repl']}, OC = {kontrol: FS, sunucuDefter: {su: 43}, defterGoster: true}, OG = {kontrol: FS, sunucuDefter: {su: 43}}, SUSOR = 'c.getServer().getStates().getNumber("su")', SUYAZ = 'c.getServer().getStates().setNumber("su", 0)';
const CESME = (su = 'su') => F('main(c)', 'var p = c.getSubject(),', '    sunucu = c.getServer(),', '    d = sunucu.getStates();', '', `d.add("${su}", -1);`, 'p.send("§bBir bardak su içtin.");', `p.send("§7Kalan: " + d.getNumber("${su}"));`), KCES = {scripts: SC({cesme: CESME()}), araclar: ['bul']};
const ZIL = 'p.playStaticSound("minecraft:block.note.bell", 1, 1);', ZYOK = '// burada zil sesi çalsın', KZIL = {scripts: SC({kapi: F('main(c)', P, '', 'p.send("§eKapı çalıyor!");', ZYOK)}), araclar: ['belge', 'bul']};
// ---- Tahta ----
const KUP = (ad, x1, y1, z1, x2, y2, z2) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([ad, x, y, z]); return l; };
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 4, bak: [[0, 0.5, 1.6, 0, 6]], ...o}), KIM = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o}), KOD = (x, y, w, punto, r, an, son, ...satirlar) => ({t: 'kod', x, y, w, punto, r, an, ...(son ? {son} : {}), satirlar});
const HAYVAN = [KOY3[1], KOY3[2]], KUYUB = [...KUP('air', -8, 64, 1, 9, 68, 7), ...KUP('cobblestone', 2, 64, 4, 4, 64, 6), ['water', 3, 64, 5]], CIFT = [...KUYUB, ...KUP('planks', -5, 64, 9, 5, 66, 9), ...KUP('log', -2, 64, 9, -2, 66, 9), ...KUP('log', 2, 64, 9, 2, 66, 9), ['glowstone', -4, 66, 8], ['glowstone', 0, 66, 8], ['glowstone', 4, 66, 8]];
const EV = (x) => [...KUP('planks', x - 1, 64, 8, x + 1, 66, 8), ['air', x, 64, 8], ['air', x, 65, 8], ['wooden_door', x, 64, 8], ['wooden_door', x, 65, 8]], SOKAK = [...KUP('air', -9, 64, 0, 10, 68, 7), ...EV(-4), ...EV(0), ...EV(4)];
// ---- Kurulumun JSON yazısındaki yerler ----
const Q = '\\\\"', SARTLI = {kod: '(?<!\\w)eski *(?:\\)|!=|&&)'};
// ---- Kısa yollar ----
const IS = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], ED = (z) => [[z, 'fare', 'editor']], KUT = ['@0', 'kutla', 'oyun'], KOMUT = (z, yazi) => [[z, 'fare', 'sohbetKutusu'], [z, 'etiket', 'sohbetKutusu', yazi, 'sari', '@0+900']], ACIK = {acik: true}, SON = {kod: '^$'}, YAP = (r) => ({yapti: r}), SORU = (z, n) => [[z, 'fare', 'panel:repl/kod'], [z, 'etiket', 'panel:repl/kod', SOR[n], 'sari', '@0+900']];
const DUZEY = (z1, z2, z3) => [[z1, 'panelbas', 'log/INFO'], [z2, 'panelbas', 'log/WARNING'], [z3, 'panelbas', 'log/DEBUG']], REPL = (z, kod) => [[z, 'panelyaz', 'repl/kod', kod], [z, 'panelbas', 'repl/calistir']], KOS = (z) => [[z, 'panelkapat'], [z, 'panelbas', 'f6']];
const kod = (l) => ['kod', l], b = (...l) => l.map((x) => ['bas', x]), yaz = (p, m) => ['yaz', p, m], IPU = ['ipucu'], KAPAT = ['bas', 'kapat'], AC = ['bas', 'panelAc'], KD = ['bas', 'kaydet'], CAL = ['bas', 'calistir'], BAS = ['bas', 'bastan'], RSOR = (...l) => l.flatMap((x) => [yaz('repl/kod', x), ['bas', 'repl/calistir']]), ARA = (x) => yaz('log/ara', x), LV = (...l) => b(...l.map((x) => 'log/' + x));

export default ders(oku({
  slug: 'loglar-ve-repl', no: 68, seviye: 'zor', baslik: 'Loglar ve REPL',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kurulum: KC, panel: 'logs', ortam: OG, duzen: 'oyun', on: 0.9, art: 1, c: [
      'Gece bir oyuncu yazmış. Kuyu bozuldu demiş, o kadar.',
      ['Günlüğü süzüyorum. Suçlu kuyu scripti, yedinci satır!', null, 0.2],
      'Peki kuyuda şu an kaç kova su var? Bunu da sunucuya soruyorum.',
      ['Kırk üç. Hem dünü öğrendim hem şimdiyi, tek bir script yazmadan!', null, 0.3],
    ], i: [...DUZEY('@0:kuyu', '@0:kuyu', '@0:demiş'), ['@1:süzüyorum', 'panelyaz', 'log/ara', 'kuyu'], ['@2:peki', 'panelbas', 'bolum/scripts'], ['@2:kuyuda', 'panelbas', 'repl'], ...REPL('@2:sunucuya', SUSOR), ['@3', 'kutla', 'panel:repl/kod']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: KC, ortam: OG, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste kodunu beş soruyla sınadın. Yine de bir şey gözünden kaçar, hem de sen uyurken.',
      'Bugün dört aracın olacak. Günlüğü süzmek, hata satırını okumak, sunucuya canlı soru sormak ve editörün kısayolları.',
    ], perde: {gorsel: GIRIS(68, 'Zor', 'Loglar ve REPL', [['Günlüğü süzmek', '@1:günlüğü'], ['Hata satırını okumak', '@1:hata'], ['Sunucuya canlı soru sormak', '@1:sunucuya'], ['Editörün kısayolları', '@1:editörün']])}},
    // ---- 1: gece defteri ----
    {ad: 'nobet', kisim: 'anlat', bolum: 'Gece nöbetçisi', gosteri: true, adim: 1, kurulum: KC, ortam: {...OG, sunucuDefter: {su: 44}}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Sunucunun bir gece nöbetçisi var gibi düşün. Sen uyurken olan her şeyi saatiyle deftere yazıyor. O defterin adı Loglar.',
      'Nöbetçinin dört kalemi var. ERROR, bir iş bozuldu. WARNING, iş sürdü ama bir bak.',
      'INFO, olağan bilgi. DEBUG, yalnız hata ararken işine yarayan ayrıntı.',
    ], perde: {gorsel: [
      OYUN(90, 60, 900, 640, 'Çiftlik, gece', {saat: 18000, ek: [[0, CIFT]], bak: [[0, 0.6, 1.4, 0, 6]], canlilar: [KIM('Nöbetçi', 0.4, 5.4, {el: 'book', salla: ['@0:yazıyor', '@1:error', '@1:warn', '@2', '@2:debug']}), {tur: 'pig', x: -3, z: 6, yol: [[0, -4, 6], ['@1', -2, 5.6]]}]}),
      B(90, 900, 760, 'Loglar', 150, 'sari', '@0:loglar'),
      {t: 'kagit', x: 1050, y: 80, w: 780, baslik: 'Gece defteri', gir: '@0:sen', goster: '@0:sen', gizle: '@1-4', isler: [['21:07 su çekildi', '@0:olan'], ['21:20 ocak söndü', '@0:saatiyle'], ['21:52 kuyu bozuldu', '@0:deftere']]},
      ...[['ERROR', 'bir iş bozuldu', 'pembe', '@1:error'], ['WARNING', 'iş sürdü, bir bak', 'turuncu', '@1:warn'], ['INFO', 'olağan bilgi', 'yesil', '@2'], ['DEBUG', 'hata ararken ayrıntı', 'mavi', '@2:debug']].map(([yazi, alt, r, an], i) => B(1050, 780, 50 + i * 245, yazi, 104, r, an, undefined, {alt, altAn: an + '+8'})),
    ]}},
    {ad: 'suz', kisim: 'anlat', gosteri: true, adim: 1, kurulum: KC, panel: 'logs', ortam: OG, duzen: 'oyun', on: 0.5, art: 1, c: [
      'Bu, çiftliğin dün gecesi. Baştan sona okumuyorum, süzüyorum. Arama kutusuna kuyu yazıyorum.',
      ['Hâlâ kalabalık. Çünkü script sağlamken de yazıyor.', null, 0.2],
      'Adı siliyorum, yalnız ERROR kutusunu açık bırakıyorum. Satırlar silinmez, yalnız gizlenir.',
      ['Bu kez de fırının hatası araya girdi. Tek süzgeç yetmiyor.', null, 0.2],
      ['İkisini birden kullanıyorum. İşte, yalnız kuyunun hataları!', null, 0.2],
    ], i: [['@0:kuyu', 'panelyaz', 'log/ara', 'kuyu'], ['@2:siliyorum', 'panelyaz', 'log/ara', '', 4], ...DUZEY('@2:yalnız', '@2:kutusunu', '@2:açık'), ['@4:birden', 'panelyaz', 'log/ara', 'kuyu'], ['@4:işte', 'kutla', 'panel:log/ara']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu da senin sunucunun dün gecesi, yirmi satır. Rekor scripti bozulmuş.',
      'Listede yalnız onun ERROR satırları kalsın, dördü de görünsün.',
    ], i: [...IS('@1:error', 'log/ERROR'), ['@1:dördü', 'fare', 'panel:log/ara']]},
    // ---- 2: satırın parçaları ----
    {ad: 'parca', bolum: 'Satırı parçala', gosteri: true, adim: 1, kurulum: KC, ortam: OG, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Kalan satırlar İngilizce, ama kalıpları hep aynı. Bir kez parçala, sonra hepsini okursun.',
      'Başında saat var. Tırnak içinde scriptin adı. Sonra takılan fonksiyon, ardından satır numarası.',
      'En sonda da sebep. Burada, böyle bir emir yok diyor. Gördün mü, send ters yazılmış.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 220, y: 110, w: 1480, punto: 100, gir: 4, parcalar: [['21:52:47', 'ne zaman', '@1:saat', 'sari'], [' '], ["'kuyu'", 'hangi script', '@1:tırnak', 'mavi', 'ust'], [' failed']]},
      {t: 'parcali', x: 220, y: 432, w: 1480, punto: 100, gir: 10, parcalar: [['in '], ['main()', 'hangi fonksiyon', '@1:takılan', 'mor'], [' at '], ['line 7', 'nerede', '@1:satır', 'yesil', 'ust']]},
      {t: 'parcali', x: 220, y: 752, w: 1480, punto: 100, gir: 16, parcalar: [['p.sned', 'send olmalı', '@2:gördün', 'turuncu'], [' is not a function', 'neden', '@2:sebep', 'pembe', 'ust']]},
    ]}},
    {ad: 'sayi', gosteri: true, adim: 1, kurulum: KC, ortam: OG, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Bir de tuzak var. Aynı hata çok tekrarlanırsa Mappet defteri doldurmaz. İlk üçünü yazar, gerisini tek satırda toplar.',
      'Dört kez daha diyorsa, üç artı dört, yedi hata olmuştur. Satır sayısı, hata sayısı değildir.',
    ], perde: {gorsel: [
      ...['@0:aynı', '@0:tekrarlanırsa', '@0:doldurmaz'].map((an, i) => KOD(80, 60 + i * 180, 1220, 68, 'mavi', i ? an : 6, undefined, "'kuyu' failed at line 7")), KOD(80, 600, 1220, 68, 'pembe', '@0:gerisini', undefined, "'kuyu' failed 4 more times"),
      {t: 'kutu', x: 1400, y: 150, boy: 400, ad: 'hata', r: 'turuncu', gir: 6, deger: [[10, '1'], ['@0:tekrarlanırsa', '2'], ['@0:doldurmaz', '3'], ['@1:yedi', '7']]}, B(1290, 620, 730, '3 + 4 = 7', 110, 'mor', '@1:üç', '@1:satır-4'), B(0, 1920, 820, '4 satır, 7 hata', 150, 'yesil', '@1:satır'),
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'soru', c: ['Sıra sende. Rekor satırı altı parçaya bölündü. Her parça bir soruyu cevaplıyor, onu sorusunun altına taşı.']},
    // ---- 3: günlükten düzeltmeye ----
    {ad: 'yol', bolum: 'Günlükten düzeltmeye', gosteri: true, adim: 3, kurulum: KC, panel: 'scripts/kuyu', ortam: OG, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Adres elimde. Kuyuyu çalıştırıyorum, hata aynı satırda çıktı.', null, 0.2],
      'Oyunun içinden de sorabilirsin. Paneli kapatıp komutu yazıyorum. Son hatalar, satırlarıyla geldi.',
      ['Şimdi o satıra. Satıra git düğmesi, yedi, git. Kısayolu Ctrl ile G.', 'Şimdi o satıra. Satıra git düğmesi, yedi, git. Kısayolu kontrol ile ge.', 0.2],
      ['İki harfin yerini düzeltip çalıştırıyorum.', null, 0.2], ['Kuyu yine konuşuyor!', null, 0.3],
    ], i: [
      ['@0:çalıştırıyorum', 'panelbas', 'calistir'], ['@1:kapatıp', 'panelkapat'], ['@1:komutu', 'sohbetyaz', '/mp script errors kuyu'], ['@1:hatalar', 'fare', 'sohbet'], ['@2', 'panelbas', 'panelAc'], ['@2:git', 'panelbas', 'satir'], ['@2:yedi', 'panelyaz', 'satir/no', '7'], ['@2:git#2', 'panelbas', 'satir/git'], ['@2:kısayolu', 'panelbas', 'satir/kapat'],
      ['@3:harfin', 'degistir', 7, 'sned', 'send'], ['@3:çalıştırıyorum', 'panelbas', 'calistir'], ['@3!', 'panelkapat'], ['@4', 'fare', 'sohbet'], ['@4', 'kutla', 'oyun'],
    ]},
    {ad: 'posta', gosteri: true, adim: 3, kurulum: K3, ortam: O3, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Senin scriptindeki dert başka. Eski rekortmen Naz çevrimdışı. getPlayer da onu bulamayınca null, yani boş veriyor.',
      'Postacı gibi düşün. Naz’ın kapısını çalıyor, açan yok. Eve dönerse Ece ile Can da mektupsuz kalır. return tam bunu yapar.',
      'İyi postacı yalnız o mektubu atlar, yoluna devam eder. Kodda bu, o satırın başına konan bir şarttır.',
    ], perde: {gorsel: [
      OYUN(90, 50, 1740, 660, 'Sokak', {ek: [[0, SOKAK]], bak: [[0, 0.5, 2, 0, 3]], canlilar: [KIM('Ece', 1.6, 7, {salla: ['@2:devam']}), KIM('Can', 5.6, 7, {salla: ['@2:kodda']}), KIM('Postacı', -7, 5.4, {el: 'paper', yon: 90, bit: '@2-3', unlem: '@1:açan', yol: [['@0:naz', -7, 5.4], ['@0:getplayer', -3.5, 5.6], ['@1:dönerse', -3.5, 5.6], ['@1:return', -10, 5]]}), KIM('Postacı', -3.5, 5.6, {el: 'paper', bas: '@2-3', yol: [['@2:yoluna', 0.5, 5.6], ['@2:kodda', 4.4, 5.6]]})]}),
      B(0, 1920, 800, 'Naz evde yok', 130, 'sari', '@0:naz', '@0:getplayer-4'), KOD(240, 800, 1440, 90, 'mor', '@0:getplayer', '@1-4', 'getPlayer("Naz") → null'), B(0, 1920, 800, 'Kapıyı açan yok', 130, 'sari', '@1', '@1:dönerse-4'), B(0, 1920, 800, 'return: bütün tur biter', 130, 'pembe', '@1:dönerse', '@2-4'), KOD(150, 800, 1620, 90, 'yesil', '@2:kodda', undefined, 'if (dost) dost.send("...");'), B(0, 1920, 800, 'Yalnız o mektup atlanır', 130, 'yesil', '@2', '@2:kodda-4'),
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende, işin tamamı. Rekor scriptini aç ve çalıştır. Hatanın satırına git, düzelt.',
      'Eski rekortmen yokken de yeni rekor yazılsın. Çevrimiçiyse mesajını yine alsın.',
    ], i: [...IS('@0:rekor', 'bolum/scripts'), ['@1', 'fare', 'gorev']]},
    // ---- 4: REPL ----
    {ad: 'telefon', bolum: 'Sunucuya telefon', gosteri: true, adim: 4, kurulum: KR, ortam: OC, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Günlük dünü anlatır. Şimdiyi merak ediyorsan nöbetçiyi telefonla ararsın. O telefonun adı REPL.',
      'Bir satır yazarsın, sunucu hemen çalıştırıp cevabını verir.',
      'Ama nöbetçi emir de dinler, şakadan anlamaz. Kuyuyu boşalt dersen, gerçekten boşaltır!',
    ], perde: {gorsel: [
      OYUN(410, 50, 1100, 720, 'Çiftlik, şu an', {ek: [[0, CIFT], ['@2:gerçekten', [['air', 3, 64, 5], ['air', 3, 63, 5]]]], bak: [[0, 0.6, 1.4, 0, 6], ['@2-6', 0.6, 1.4, 0, 6], ['@2:nöbetçi', 2.6, 1.6, 0, 30, 3.2]], canlilar: [KIM('Nöbetçi', 0.6, 5.6, {salla: ['@0:ararsın', '@1:cevabını', '@2:boşaltır']})], parcacik: [['@2:gerçekten', 'splash', 3.5, 65, 5.5, 50, 0.5, 0.1]],
        sohbet: [['@1', '§7Sen: §fKuyuda kaç kova su var?'], ['@1:cevabını', '§aNöbetçi: §f43'], ['@2:kuyuyu', '§7Sen: §fKuyuyu boşalt.'], ['@2:boşaltır', '§cNöbetçi: §fBoşalttım.']]}),
      B(0, 1920, 850, 'Günlük: dün gece', 130, 'sari', 6, '@0:şimdiyi-3'), B(0, 1920, 850, 'REPL: şu an', 130, 'mavi', '@0:şimdiyi', '@2-4'), B(0, 1920, 850, 'Okuyan satır güvenli, yazan gerçek', 104, 'pembe', '@2'),
    ]}},
    {ad: 'repl', gosteri: true, adim: 4, kurulum: KR, panel: 'scripts/kuyu', ortam: OC, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['REPL düğmesine basıyorum. Kuyuda kaç kova su var? Sunucunun defterine soruyorum.', null, 0.2],
      ['Kırk üç. Üç kutu hazır bekler. c olay, mappet kendisi, s de sensin. Adımı soruyorum.', null, 0.2],
      ['Buraya kadar yalnız okudum. Şimdi yazıyorum, su sıfır olsun. Paneli kapatıp deftere bakalım.', null, 0.3],
      ['Kuyu herkes için kurudu! REPL deneme odası değil. Her satırdan önce sor. Okuyor mu, yazıyor mu?', null, 0.2],
    ], i: [['@0', 'panelbas', 'repl'], ...REPL('@0:sunucunun', SUSOR), ...REPL('@1:adımı', 's.getName()'), ...REPL('@2:yazıyorum', SUYAZ), ['@2:kapatıp', 'panelkapat'], ['@3', 'fare', 'defter'], ['@3', 'isaret', 'defter', '@3!']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. REPL’e üç soru sor. Kaç oyuncu çevrimiçi, kapi_acik kaç, senin altının kaç?',
      'Altın senin defterinde, kapı sunucunun defterinde. Yalnız oku, hiçbir değeri değiştirme.',
    ], i: [...IS('@0:repl', 'repl'), ['@1', 'fare', 'gorev']]},
    // ---- 5: son değer ----
    {ad: 'sondeger', bolum: 'Ekranda ne yazar?', gosteri: true, adim: 4, kurulum: KR, panel: 'scripts/kuyu', ortam: OG, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['İki satırı birden de yazabilirsin, Shift Enter alt satıra indirir. Canımı kutuya koyup yarısını istiyorum.', null, 0.2],
      ['On. Yalnız son satırın değeri geldi.', null, 0.2],
      ['Şimdi araya print koyuyorum. Bu kez yalnız yazdırdığım geldi, son değer gelmedi.', null, 0.2],
    ], i: [['@0', 'panelbas', 'repl'], ...REPL('@0:canımı', 'var can = s.getHp();\ncan / 2'), ['@1', 'fare', 'panel:repl/kod'], ...REPL('@2:print', 'print("can: " + can);\ncan / 2')]},
    {ad: 'soru', soru: 5, duzen: 'soru', c: ['Kısa bir soru. Bu iki satırda print yok, defterde puan yüz otuz dört. Ekranda ne görürsün?']},
    // ---- 6: bul ve değiştir ----
    {ad: 'sut', bolum: 'Bul ve değiştir', gosteri: true, adim: 6, kurulum: KCES, panel: 'scripts/cesme', ortam: {kontrol: ['f6'], sunucuDefter: {sut: 30}}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bu çeşme artık süt akıtsın. Defterdeki satırın adı su idi, sut olacak.',
      ['Bul ve değiştir, kısayolu Ctrl ile F. Su yazıyorum, beş eşleşme. Tümü!', 'Bul ve değiştir, kısayolu kontrol ile ef. Su yazıyorum, beş eşleşme. Tümü!', 0.2],
      ['Eyvah, sunucu sutnucu oldu! İçinde su geçen her sözcük değişti.', null, 0.3],
      ['Geri alıyorum. Bu kez tırnaklarıyla arıyorum. İki eşleşme. Şimdi tümü.', null, 0.2],
      'Ne kadar uzun ararsan, o kadar az yanlış yer değişir. Mesaj da sunucu da yerinde.',
    ], i: [
      ['@0:defterdeki', 'fare', '7:"su"'], ['@1', 'panelbas', 'bul'], ['@1:su', 'panelyaz', 'bul/ne', 'su'], ['@1:eşleşme', 'panelyaz', 'bul/yeni', 'sut'], ['@1:tümü', 'panelbas', 'bul/tumu'], ['@2', 'panelbas', 'bul/kapat'], ['@2:oldu', 'fare', '4:nucu'], ['@2:oldu', 'isaret', '4:', '@2!'],
      ['@3', 'kod', CESME()], ['@3:bu', 'panelbas', 'bul'], ['@3:tırnaklarıyla', 'panelyaz', 'bul/ne', '"su"'], ['@3:iki', 'panelyaz', 'bul/yeni', '"sut"'], ['@3:tümü', 'panelbas', 'bul/tumu'], ['@4', 'panelbas', 'bul/kapat'], ['@4:mesaj', 'fare', '8:su içtin'], ['@4:sunucu', 'fare', '4:sunucu'], ['@4:yerinde', 'kutla', 'editor'],
    ]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Marketteki para artık altin satırında değil, para satırında duruyor. Beş yerdeki adı birden değiştir.',
      'Mesajlar ve altıncı gün satırı aynı kalsın. Sonunda çalıştır.',
    ], i: [...IS('@0:beş', 'bul'), ['@1', 'fare', 'gorev'], ['@1:çalıştır', 'fare', 'panel:calistir']]},
    // ---- 7: belgeler ----
    {ad: 'belge', bolum: 'Adını bilmediğin emir', gosteri: true, adim: 7, kurulum: KZIL, panel: 'scripts/kapi', ortam: {kontrol: ['f6']}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Burada zil çalsın istiyorum, ama emrin adını unuttum. Ezberlemen gerekmez, sözlüğü var.',
      ['Script belgelerini açıyorum. Oyundaki açıklamalar İngilizcedir, o yüzden ses değil, sound diye arıyorum.', null, 0.2],
      ['Buldum!', null, 0.3],
    ], i: [['@0:zil', 'fare', '6:zil'], ['@1:belgelerini', 'panelbas', 'belge'], ['@1:sound', 'panelyaz', 'belge/ara', 'sound'], ['@2', 'kutla', 'panel:belge/ara'], ['@2!+20', 'panelbas', 'pencere/kapat']]},
    {ad: 'sozluk', gosteri: true, adim: 7, kurulum: KZIL, panel: 'scripts/kapi', ortam: {kontrol: ['f6']}, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Belgede iki yere bak. Üstteki başlık, emrin kimden isteneceğini söyler. Player, yani oyuncudan.',
      'Parantezin içi de ne vereceğini söyler. String bir yazı, double bir sayı demek.',
    ].map((x) => [x, x.replace('Player', 'Pleyır').replace('double', 'dabıl')]), perde: {gorsel: [
      {t: 'parcali', x: 260, y: 90, w: 1400, punto: 110, gir: 4, parcalar: [['IScript'], ['Player', 'kimden: oyuncudan', '@0:player', 'mavi']]},
      {t: 'parcali', x: 180, y: 440, w: 1560, punto: 84, gir: 10, parcalar: [['playStaticSound('], ['String event', 'bir yazı', '@1:string', 'sari'], [',']]}, {t: 'parcali', x: 180, y: 750, w: 1560, punto: 84, gir: 16, parcalar: [['double volume, double pitch', 'ikisi de sayı', '@1:double', 'mor'], [')']]},
    ]}},
    {ad: 'zil', gosteri: true, adim: 7, kurulum: KZIL, panel: 'scripts/kapi', ortam: {kontrol: ['f6']}, duzen: 'esit', on: 0.4, art: 1, c: [
      ['Yorumun yerine yazıyorum. Oyuncudan istiyorum. Zilin adı, sonra iki sayı.', null, 0.2], ['Çalıştırıyorum.', null, 0.2], ['Ding dong! Kapı çalıyor.', null, 0.4],
    ], i: [['@0', 'degistir', 6, ZYOK, ZIL], ...KOS('@1'), ['@2', 'fare', 'sohbet'], ['@2', 'kutla', 'oyun']]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Büyük başlığın altına, küçük harflerle puanı yazdır. Emrin adını belgelerde bul, title diye ara.',
    ], i: [['@0:altına', 'fare', '7://'], ...IS('@0:belgelerde', 'belge')]},
    // ---- 8: dışarıdaki editör ----
    {ad: 'mektup', bolum: 'Zor hali: dışarıdaki editör', gosteri: true, adim: 8, kurulum: K8, ortam: O8, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Script uzayınca oyunun editörü dar gelir. Dosyayı bilgisayarındaki VS Code ile de açabilirsin, ama o Mappet’i hiç tanımaz.',
      'Ona bir tanışma mektubu gerekir. Bütün emirlerin adı içinde yazar. Mektubu Mappet’in kendisi yazar, sen yalnız bir komut verirsin.',
      'Scriptin ilk satırına da mektubun adresini koyarsın. Üç bölü çizgisiyle. İki olursa sıradan bir not sanar.',
      'Bir de c kutusu var. Onun bir olay olduğunu, main satırının hemen üstünde söylersin.',
    ], perde: {gorsel: [
      OYUN(90, 30, 1740, 460, 'Tanışma', {gir: 4, bak: [[0, 0.5, 2.4, 0, 4]], canlilar: [...HAYVAN, KIM('VS Code', -1.3, 5.6, {yon: -100, unlem: '@0:tanımaz', bit: '@2-2'}), KIM('VS Code', -1.3, 5.6, {yon: -100, el: 'paper', bas: '@2-2', salla: ['@2', '@3']}), KIM('Mappet', 2.3, 5.6, {yon: 100, bit: '@1:mektubu#2'}), KIM('Mappet', 2.3, 5.6, {yon: 100, el: 'paper', bas: '@1:mektubu#2', bit: '@2-2', salla: ['@1:mektubu#2']}), KIM('Mappet', 2.3, 5.6, {yon: 100, bas: '@2-2'})]}),
      B(0, 1920, 620, 'Uzun script, dar editör', 130, 'mavi', '@0:uzayınca', '@0:mappet-4'), B(0, 1920, 620, 'Mappet mi? O kim?', 130, 'pembe', '@0:mappet', '@1:tanışma-4'), B(0, 1920, 620, 'mappet.d.ts', 150, 'yesil', '@1:tanışma', '@1:mektubu#2-4', {alt: 'tanışma mektubu', altAn: '@1:bütün'}), KOD(400, 660, 1120, 110, 'sari', '@1:mektubu#2', '@2-4', DTS),
      {t: 'parcali', x: 60, y: 610, w: 1800, punto: 68, gir: '@2', goster: '@2', parcalar: [['///', 'üç çizgi', '@2:üç', 'pembe'], [' <reference path='], ['"mappet.d.ts"', 'mektubun adresi', '@2:adresini', 'yesil', 'ust'], [' />']]},
      KOD(190, 890, 1540, 74, 'mavi', '@3:bir', undefined, PRM),
    ]}},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      'Sıra sende. Sohbete komutu yaz, mektup çıksın. Sonra zafer scriptinin en başına iki satırı ekle.',
      'İkisi de yorum, yani oyunda hiçbir şey değişmeyecek.',
    ], i: [['@0:sohbete', 'fare', 'sohbetKutusu'], ['@0:komutu', 'etiket', 'sohbetKutusu', DTS, 'sari', '@0:sonra'], ['@0:başına', 'fare', '1:function']]},
    // ---- 9: kendi oyunun ----
    {ad: 'sira9', bolum: 'Kendi oyununda yap', gorev: 9, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi deneme dünyanda, dört aracı da birer kez kullan. Bitirdikçe işaretle.',
    ], i: [['@0:dört', 'fare', 'madde-0'], ['@0:kullan', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 8, kurulum: K8, ortam: O8, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Günlüğü süz, sonra oku.',
      'Hata satırı sana adresi verir. Script, satır ve sebep.',
      'REPL canlı sunucudur. Okuyan satır güvenli, yazan satır gerçektir.',
      'Tümü demeden, aradığını tırnağıyla uzat. Emrin adını ezberleme, belgede ara.',
    ], perde: {gorsel: OZET([['Süz, sonra oku.', '@0:günlüğü'], ['Script, satır, sebep.', '@1'], ['REPL: okuyor mu, yazıyor mu?', '@2'], ['Tırnağıyla ara, sonra Tümü.', '@3'], ['Emrin adı belgede.', '@3:emrin']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık sabah sunucuya girince nereye bakacağını biliyorsun, eline sağlık! Bu akşam kendi günlüğünü bir kez süz. Belki seni bekleyen bir satır vardır.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [
        {ad: 'k-panel', bitti: ACIK}, {ad: 'k1-bolum', bitti: {panel: 'log/ara'}}, ...[['INFO', 'info'], ['WARNING', 'warning'], ['DEBUG', 'debug']].map(([d, ad]) => ({ad: 'k1-' + ad, bitti: [YAP(`^logsuz:\\{"duzey":\\[(?:(?!"${d}")[^\\]])*\\]`), YAP('"regex":true')]})), {ad: 'k1-ara', bitti: [YAP('"ara":"[Rr]eko'), YAP('"regex":true')]}, {ad: 'k1-son', bitti: SON},
      ],
      durum: [
        {neden: 'Henüz süzmedin', ad: 's1-suz', iyi: true}, {neden: '^Listede hâlâ (?![\\s\\S]*rekor dışında)', ad: 's1-ad', iyi: true}, {neden: 'İlki: INFO', ad: 's1-info', iyi: true}, {neden: 'İlki: WARNING', ad: 's1-warning', iyi: true}, {neden: 'İlki: DEBUG', ad: 's1-debug', iyi: true},
        {neden: 'hiçbir satır bırakmadı', ad: 's1-bos'}, {neden: 'rekor dışında', ad: 's1-kapi', iyi: true}, {neden: '4 hata satırı var', ad: 's1-az'},
      ],
    },
    2: {dogru: ['s2-dogru'], ipucu: ['s2-ipucu'], tasi: {0: 's2-ad', 1: 's2-main', 2: 's2-satir', 3: 's2-null', 4: 's2-saat', 5: 's2-kez'}},
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false, kod: {rekor: REKOR1.join('\n'), market: MARKET3.join('\n')}, tani: {hata: 's3-hata', bos: 's3-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: ACIK}, {ad: 'k3-bolum', bitti: {panel: 'kayit/rekor'}}, {ad: 'k3-ac', bitti: {panel: 'satir'}}, {ad: 'k3-calistir', bitti: [YAP('^(?:calistir|f6):rekor$'), SARTLI]}, {ad: 'k3-satir', bitti: [YAP('^satir:10$'), {panel: 'satir/no'}, SARTLI]}, {ad: 'k3-git', bitti: [YAP('^satir:10$'), SARTLI]}, {ad: 'k3-yaz', bitti: SARTLI}, {ad: 'k3-son', bitti: SON},
      ],
      durum: [
        {neden: 'rekor yazılmadı', kod: 'if *\\(eski[^)]*\\) *(?:\\\\n *)?\\{(?:[^}]|\\\\n)*setNumber', ad: 's3-suslu'}, {neden: 'rekor yazılmadı', ad: 's3-return'}, {neden: 'haberini almadı', ad: 's3-haber'}, {neden: 'mesajı ona gitmedi', kod: 'p\\.send\\(' + Q + '§eRekorun', ad: 's3-kime'}, {neden: 'mesajı ona gitmedi', ad: 's3-mesaj'}, {neden: '90 puan', ad: 's3-puan'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false,
      kilavuz: [
        {ad: 'k-panel', bitti: ACIK}, {ad: 'k4-repl', bitti: {panel: 'repl/kod'}}, {ad: 'k4-oyuncu', bitti: YAP('^repl:[\\s\\S]*getAllPlayers\\(\\)[\\s\\S]*(?:size\\(\\)|length)')}, {ad: 'k4-kapi', bitti: YAP('^repl:(?!s\\.)[\\s\\S]*["\']kapi_acik["\']')}, {ad: 'k4-altin', bitti: YAP('^repl:(?!c\\.getServer)[\\s\\S]*["\']altin["\']')}, {ad: 'k4-son', bitti: SON},
      ],
      durum: [
        {neden: 'değer yazdı', ad: 's4-yazdi'}, {neden: 'Son cevap: \\[ScriptPlayer', ad: 's4-size', iyi: true}, {neden: 'Son cevap: function', ad: 's4-parantez'}, {neden: 'Son cevap: [^\\n]*is not defined', ad: 's4-tanimadi'}, {neden: 'Son cevap: [^\\n]*is not a function', ad: 's4-emir'}, {neden: 'Son cevap: [^\\n]*\\(satır', ad: 's4-yazim'},
        {neden: 'Son cevap: (?:7|12)', ad: 's4-oyuncu', iyi: true}, {neden: 'arasında 3 yok', ad: 's4-uc'}, {neden: '^Sunucu defterindeki', ad: 's4-kapi', iyi: true}, {neden: '^Senin defterinde', ad: 's4-altin', iyi: true},
      ],
    },
    5: {soru: ['s5-dogru', 's5-hic', 's5-ikisi', 's5-hata'], ipucu: ['s5-ipucu']},
    6: {
      dogru: ['s6-dogru'], goster: 's6-goster', baska: false, kod: HEPSI(MARKET6, '"altin"', '"para"').join('\n'), tani: {taninmadi: 's6-tirnaksiz', hata: 's6-tirnaksiz'},
      kilavuz: [{ad: 'k-panel', bitti: ACIK}, {ad: 'k6-pencere', bitti: [{panel: 'bul/ne'}, {yok: Q + 'altin' + Q}]}, {ad: 'k6-yaz', bitti: {yok: Q + 'altin' + Q}}, {ad: 'k6-calistir', bitti: SON}],
      durum: [
        {kod: 'paraci_gun', ad: 's6-altinci'}, {kod: 'para (?:var|geri)|Kalan para', ad: 's6-mesaj'}, {neden: 'hâlâ "altin"', yok: Q + 'para' + Q, ad: 's6-basla', iyi: true}, {neden: 'hâlâ "altin"|altinci_gun 1 iken[\\s\\S]*hâlâ', ad: 's6-kalan', iyi: true}, {neden: 'Satıştan sonra 35', ad: 's6-ad'}, {neden: 'Oyuncuya yazan', ad: 's6-mesaj'},
      ],
    },
    7: {
      dogru: ['s7-dogru'], goster: 's7-goster', baska: false, kod: Z8.join('\n'), tani: {hata: 's7-hata'},
      kilavuz: [{ad: 'k-panel', bitti: ACIK}, {ad: 'k7-belge', bitti: [{panel: 'belge/ara'}, {kod: '[sS]ubtitle'}]}, {ad: 'k7-yaz', bitti: {kod: '[sS]ubtitle'}}, {ad: 'k7-calistir', bitti: SON}],
      durum: [
        {neden: 'envanter çubuğunun', ad: 's7-cubuk'}, {neden: 'İkinci sendTitle', ad: 's7-ikinci'}, {neden: 'bir şey yazılmadı', kod: '// *p\\.sendSubtitle', ad: 's7-yorum'}, {neden: 'bir şey yazılmadı', kod: 'p\\.send\\(', ad: 's7-sohbet'}, {neden: 'bir şey yazılmadı', ad: 's7-basla', iyi: true},
        {neden: 'içinde 134 yok', kod: 'sendSubtitle\\(' + Q + '[^)]*puan' + Q, ad: 's7-tirnak'}, {neden: 'içinde 134 yok', ad: 's7-puan'}, {neden: 'Büyük başlık gitmiş', ad: 's7-baslik'},
      ],
    },
    8: {
      dogru: ['s8-dogru'], goster: 's8-goster', baska: false, kod: [REF, PRM, ...Z8].join('\n'), tani: {hata: 's8-hata', taninmadi: 's8-hata', suslu: 's8-hata'},
      kilavuz: [{ad: 'k8-komut', bitti: YAP('^komut:/?mp script dts\\s*$')}, {ad: 'k-panel', bitti: ACIK}, {ad: 'k8-ref', bitti: {kod: '///[^\\\\]*reference'}}, {ad: 'k8-param', bitti: {kod: '@param'}}, {ad: 'k8-son', bitti: SON}],
      durum: [
        {neden: 'dosyayı yazdır', kod: 'reference', ad: 's8-once', iyi: true}, {neden: 'dosyayı yazdır', ad: 's8-komut', iyi: true}, {neden: 'ilk satırı şu: //(?!/)', ad: 's8-iki'}, {neden: 'ilk satırı şu: ///', ad: 's8-yazim'}, {neden: 'ilk satırı şu', kod: 'reference', ad: 's8-sira'}, {neden: 'ilk satırı şu', ad: 's8-ref', iyi: true},
        {neden: '^main satırının', kod: '//? *@param|/\\* *@param', ad: 's8-yildiz'}, {neden: '^main satırının', kod: '@param', ad: 's8-param'}, {neden: '^main satırının', ad: 's8-c', iyi: true}, {neden: 'artık puanı', ad: 's8-bozuk'},
      ],
    },
    9: {dogru: ['s9-dogru']},
  },
  tepki: {
    'k-panel': {c: ['Panel kapalı. Oyunun altındaki düğmeyle aç, kaldığın yerden sürdürelim.'], i: IS('@0:düğmeyle', 'panelAc')},
    // ---- 1. Günlüğü süz ----
    's1-dogru': {c: ['Yirmi satırdan dördü kaldı, dördü de aynı adresi gösteriyor. Rekor scripti, onuncu satır!'], i: [['@0', 'kutla', 'panel:log/ara']]},
    's1-suz': {c: ['Loglar bölümüne dön. Yirmi satırın hepsi duruyor, soldaki kutularla süzmeye başla.'], i: IS('@0:loglar', 'bolum/logs')},
    's1-ad': {c: ['Rekor satırları kaldı, ama sağlam olanlar da içinde. Soldan ERROR dışındaki kutuları kapat.'], i: IS('@0:soldan', 'log/DEBUG')},
    's1-info': {c: ['INFO satırları hâlâ listede, onlar olağan bilgi. INFO kutusunu kapat.'], i: IS('@0:kutusunu', 'log/INFO')},
    's1-warning': {c: ['Uyarılar kaldı. Onlar bozulan iş değil, WARNING kutusunu da kapat.'], i: IS('@0:kutusunu', 'log/WARNING')},
    's1-debug': {c: ['Azalıyor. DEBUG satırları hâlâ duruyor, o kutuyu da kapat.'], i: IS('@0:kutuyu', 'log/DEBUG')},
    's1-bos': {c: ['Liste bomboş kaldı. ERROR kutusu açık mı, arama kutusunda rekor doğru yazılmış mı, bir bak.'], i: [['@0:error', 'fare', 'panel:log/ERROR'], ...IS('@0:arama', 'log/ara')]},
    's1-kapi': {c: ['Yalnız hatalar kaldı, güzel. Ama içlerinden biri kapı scriptinin. Arama kutusuna rekor yaz.'], i: IS('@0:arama', 'log/ara')},
    's1-az': {c: ['Süzgecin fazla dar, hatalardan biri dışarıda kaldı. Aramaya yalnız rekor yaz.'], i: IS('@0:aramaya', 'log/ara')},
    'k1-bolum': {c: ['Soldaki listede Loglar bölümünü aç.'], i: IS('@0:loglar', 'bolum/logs')},
    'k1-info': {c: ['Solda dört kutu var. INFO kutusuna bas, olağan satırlar gizlensin.'], i: IS('@0:ınfo', 'log/INFO')},
    'k1-warning': {c: ['Şimdi WARNING kutusunu kapat.'], i: IS('@0:warn', 'log/WARNING')},
    'k1-debug': {c: ['Bir de DEBUG kutusunu kapat, yalnız hatalar kalsın.'], i: IS('@0:debug', 'log/DEBUG')},
    'k1-ara': {c: ['Üstteki arama kutusuna rekor yaz.'], i: IS('@0:arama', 'log/ara')},
    'k1-son': {c: ['Az kaldı. Soldaki dört kutudan yalnız ERROR açık olsun, aramada da yalnız rekor yazsın.'], i: [['@0:error', 'fare', 'panel:log/ERROR'], ...IS('@0:aramada', 'log/ara')]},
    's1-goster': {gosteri: true, kurulum: K1, panel: 'logs', duzen: 'oyun', c: [
      ['INFO, WARNING ve DEBUG kutularını kapatıyorum. Aramaya rekor yazıyorum.', null, 0.2], ['Yirmi satırdan dört tane kaldı!', null, 0.3],
    ], i: [...DUZEY('@0', '@0:warn', '@0:debug'), ['@0:rekor', 'panelyaz', 'log/ara', 'rekor'], ['@1', 'fare', 'panel:log/ara']]},
    // ---- 2. Parçaları taşı ----
    's2-dogru': {c: ['Altı parça, altı cevap. Artık hangi scriptin satırı gelirse gelsin okursun!'], i: [['@0', 'kutla', 'metin']]},
    's2-ipucu': {c: ['Parçayı sesli oku, sonra kendine sor. Bu bir ad mı, bir sayı mı, bir sebep mi?']},
    's2-ad': {c: ['Tırnak içinde bir ad bu. Aynısı panelin hangi listesinde vardı?']},
    's2-main': {c: ['Sonunda parantezler var. Kodda sonuna parantez konan şey neydi?']},
    's2-satir': {c: ['Line, satır demek. Bu sayıyla editörde ne yaparsın?'].map((x) => [x, x.replace('Line', 'Layn')])},
    's2-null': {c: ['null, boş demek. Boş bir kutudan send istenmiş. Bu, bir yer ya da sayı değil.']},
    's2-saat': {c: ['Aralarında iki nokta olan üç sayı. Onu duvarda da görürsün.']},
    's2-kez': {c: ['More times, daha fazla kez demek. Buradaki altı neyi sayıyor?'].map((x) => [x, x.replace('More times', 'Mor taymz')])},
    // ---- 3. Rekor ----
    's3-dogru': {c: ['Naz yokken de rekor yazılıyor, evdeyse mesajını da alıyor. Günlük adresi verdi, sen düzelttin!'], i: [KUT]},
    's3-hata': {c: ['İşte günlükteki hata. Eski kutusu boş, çünkü Naz çevrimdışı. Onuncu satırdaki mesaj, yalnız o kutu doluysa gitsin.'], i: [['@0:onuncu', 'fare', '10:'], ['@0:onuncu', 'isaret', '10:']]},
    's3-return': {c: ['Hata sustu, ama rekor da yazılmadı. return bütün işi bitirdi, altındaki kayıtlara sıra gelmedi. Şart yalnız mesajı atlasın.'], i: ED('@0:şart')},
    's3-suslu': {c: ['Süslü parantezin içine kayıt satırları da girmiş. İçeride yalnız mesaj kalsın, ötekiler dışarı çıksın.'], i: ED('@0:dışarı')},
    's3-haber': {c: ['Rekor yazıldı, ama kıran oyuncu haber almadı. En sondaki mesaj satırı yerinde dursun.'], i: ED('@0:sondaki')},
    's3-kime': {c: ['Bu mesaj Naz’a gitmeliydi, şimdi rekoru kırana gidiyor. Onu eski kutusuna gönder, başına da şart koy.'], i: ED('@0:eski')},
    's3-mesaj': {c: ['Hata yok, ama Naz çevrimiçiyken de haber almıyor. Mesaj satırını silme, başına bir şart koy.'], i: ED('@0:mesaj')},
    's3-puan': {c: ['Şimdi düşük puan da rekor sayılıyor. Dokuzuncu satırdaki kontrolü geri getir.'], i: ED('@0:kontrolü')},
    'k3-bolum': {c: ['Adresi biliyorsun. Soldan Scriptler bölümüne geç.'], i: IS('@0:scriptler', 'bolum/scripts')},
    'k3-ac': {c: ['Listeden rekor scriptini seç.'], i: IS('@0:rekor', 'kayit/rekor')},
    'k3-calistir': {c: ['Rekor açıkken çalıştır düğmesine bas. Hata aynı satırda çıkacak mı?'], i: [['@0:rekor', 'fare', 'panel:kayit/rekor'], ...IS('@0:çalıştır', 'calistir')]},
    'k3-satir': {c: ['Editörün üstündeki satıra git düğmesine bas.'], i: IS('@0:satıra', 'satir')},
    'k3-git': {c: ['Kutuya on yaz ve git düğmesine bas.'], i: IS('@0:kutuya', 'satir/no')},
    'k3-yaz': {c: ['Onuncu satırdasın. Mesajın başına bir şart koy. Eski doluysa göndersin, boşsa yalnız bu satır atlansın.'], i: [['@0:mesajın', 'fare', '10:'], ['@0:şart', 'etiket', '10:', 'if (eski) ...', 'sari', '@0+900']]},
    'k3-son': {c: ['Şart yerinde. Şimdi çalıştır, bakalım rekor yazılacak mı.'], i: IS('@0:çalıştır', 'calistir')},
    's3-goster': {gosteri: true, kurulum: K3, panel: 'scripts/rekor', ortam: {...O3, defterGoster: false}, c: [
      ['Onuncu satıra gidiyorum. Başına tek satırlık bir şart koyuyorum. Eski doluysa gönder.', null, 0.2], 'Altındaki satırlara dokunmadım. Çalıştırıyorum.', ['Yeni rekor, yüz otuz dört!', null, 0.3],
    ], i: [['@0', 'panelbas', 'satir'], ['@0:satıra', 'panelyaz', 'satir/no', '10'], ['@0:gidiyorum', 'panelbas', 'satir/git'], ['@0:başına', 'panelbas', 'satir/kapat'], ['@0:şart', 'arasina', 10, 'eski.send', 'if (eski) '], ['@1:altındaki', 'oku', [11, 12, 13], 0.5], ...KOS('@1:çalıştırıyorum'), ['@2', 'fare', 'sohbet'], ['@2', 'kutla', 'oyun']]},
    // ---- 4. REPL ----
    's4-dogru': {c: ['Üç, yedi ve on iki. Üç soru, üç cevap, hiçbir şey de değişmedi!'], i: [['@0', 'kutla', 'panel:repl/kod']]},
    's4-yazdi': {c: ['Bir satırın okumadı, yazdı. Değer herkes için değişti. Baştan kur düğmesine bas, bu kez yalnız oku.'], i: IS('@0:baştan', 'bastan')},
    's4-size': {c: ['Oyuncuların hepsi listede. Sayılarını istiyorsan sonuna bir nokta, size ve parantez ekle.'], i: SORU('@0:sonuna', 0)},
    's4-parantez': {c: ['Emrin kendisi geldi, cevabı değil. Sonuna parantezleri koy ki çalışsın.'], i: IS('@0:parantezleri', 'repl/kod')},
    's4-tanimadi': {c: ['REPL bu adı tanımadı. Sunucuyu c’den iste, altini da tırnak içinde yaz.'].map((x) => [x.replace('altini', 'state adını'), x.replace('altini', 'steyt adını')]), i: IS('@0:sunucuyu', 'repl/kod')},
    's4-emir': {c: ['Böyle bir emir yok diyor. Büyük küçük harflerine bak, ya da kırmızı yazıdaki öneriyi dene.'], i: IS('@0:harflerine', 'repl/kod')},
    's4-yazim': {c: ['Satır yarım kalmış. Açılan her parantez ve tırnak kapansın, sonra yeniden gönder.'], i: IS('@0:parantez', 'repl/kod')},
    's4-oyuncu': {c: ['Bu cevap tamam. Şimdi sunucudan bütün oyuncuları iste, sonuna size ekle.'], i: SORU('@0:bütün', 0)},
    's4-uc': {c: ['Bir cevap geldi, ama üç kişiyi saymadı. Sunucudan bütün oyuncuları iste, sonuna size ekle.'], i: SORU('@0:bütün', 0)},
    's4-kapi': {c: ['Seninle birlikte üç kişi. Şimdi kapi_acik. O senin değil, sunucunun defterinde.'], i: SORU('@0:sunucunun', 1)},
    's4-altin': {c: ['Kapı yedi diyor. Son soru altın. O senin defterinde, s ile başla.'], i: SORU('@0:senin', 2)},
    'k4-repl': {c: ['Editörün üstündeki REPL düğmesine bas.'], i: IS('@0:repl', 'repl')},
    'k4-oyuncu': {c: ['İlk soru. Sunucudan bütün oyuncuları iste, sonuna size ekle ve Enter’a bas.'], i: SORU('@0:bütün', 0)},
    'k4-kapi': {c: ['Sıra kapıda. Sunucunun defterinden kapi_acik sayısını oku, ad tırnak içinde olsun.'], i: SORU('@0:sunucunun', 1)},
    'k4-altin': {c: ['Son soru senin altının. Oyuncu kutusu s, onun defterinden altin sayısını oku.'], i: SORU('@0:defterinden', 2)},
    'k4-son': {c: ['Cevapların arasında üç, yedi ve on iki olmalı. Hangisi yoksa o soruyu yeniden sor.'], i: IS('@0:soruyu', 'repl/kod')},
    's4-goster': {gosteri: true, kurulum: K4, panel: 'scripts/kapi', ortam: O4, c: [
      'REPL’i açıyorum. Bütün oyuncuları isteyip sayıyorum.', ['Üç kişi. Şimdi sunucunun defterinden kapıyı soruyorum.', null, 0.2], ['Yedi. Son olarak kendi defterimden altını.', null, 0.2], ['On iki! Üçü de yalnız okudu.', null, 0.2],
    ], i: [['@0', 'panelbas', 'repl'], ...REPL('@0:oyuncuları', SOR[0]), ...REPL('@1:kapıyı', SOR[1]), ...REPL('@2:kendi', SOR[2]), ['@3', 'kutla', 'panel:repl/kod']]},
    // ---- 5. Soru ----
    's5-dogru': {c: ['Doğru! print yoksa son satırın değeri yazılır. İlk satır yalnız kutuyu doldurdu.']},
    's5-hic': {c: ['Susmak scriptin huyudur. REPL cevap vermek için var, yazdırma yoksa ne gösteriyordu?']},
    's5-ikisi': {c: ['Az önce can ile denemiştik. İki satırdan kaçının değeri gelmişti?']},
    's5-hata': {c: ['print zorunlu değil, onsuz da cevap almıştık. Hangi satırın değeriydi o?']},
    's5-ipucu': {c: ['İkinci satır puanı ikiyle çarpıyor. REPL en son hangi satıra bakıyordu?']},
    // ---- 6. Bul ve değiştir ----
    's6-dogru': {c: ['Beş yer birden değişti, benzeyen üç yere dokunulmadı. Ekmek de on beş para bıraktı!'], i: [KUT]},
    's6-basla': {c: ['Market hâlâ eski satıra bakıyor, seni parasız sanıyor. Bul ve değiştir düğmesine bas.'], i: IS('@0:bul', 'bul')},
    's6-altinci': {c: ['Altıncı gün satırının adı da değişmiş. Baştan kur, bu kez aradığını iki yanındaki tırnaklarla yaz.'], i: IS('@0:baştan', 'bastan')},
    's6-mesaj': {c: ['Oyuncuya yazan mesajlar da değişmiş. Baştan kur, bu kez tırnaklarıyla birlikte ara.'], i: IS('@0:baştan', 'bastan')},
    's6-tirnaksiz': {c: ['Yeni ad tırnaksız kalmış, Mappet onu bir kutu sanıyor. Şununla değiştir kutusuna da tırnakları yaz.'], i: ED('@0:tırnaksız')},
    's6-kalan': {c: ['Bir kısmı değişti, ama eski ad hâlâ duruyor. Bir daha ara ve bu kez Tümü düğmesine bas.'], i: IS('@0:bir#2', 'bul')},
    's6-ad': {c: ['Eski ad gitti, ama yenisi defterdekiyle tutmuyor. Küçük harfle, boşluksuz para olmalı.'], i: ED('@0:küçük')},
    'k6-pencere': {c: ['Market açıkken Bul ve değiştir düğmesine bas.'], i: IS('@0:bul', 'bul')},
    'k6-yaz': {c: ['İlk kutuya tırnaklarıyla altin, ikinciye tırnaklarıyla para yaz. Sonra Tümü düğmesine bas.'], i: [['@0:ilk', 'fare', 'panel:bul/ne'], ['@0:ilk', 'etiket', 'panel:bul/ne', '"altin"', 'sari', '@0:ikinciye'], ['@0:ikinciye', 'fare', 'panel:bul/yeni'], ['@0:ikinciye', 'etiket', 'panel:bul/yeni', '"para"', 'sari', '@0:sonra'], ...IS('@0:tümü', 'bul/tumu')]},
    'k6-calistir': {c: ['Eski ad hiçbir yerde kalmadı. Şimdi çalıştır ve deftere bak.'], i: IS('@0:çalıştır', 'calistir')},
    's6-goster': {gosteri: true, kurulum: K6, panel: 'scripts/market', ortam: O6, c: [
      ['Tırnaklarıyla altin arıyorum, beş eşleşme. Yerine tırnaklarıyla para. Tümü!', null, 0.2], 'Mesajlar yerinde. Çalıştırıyorum.', ['Yirmi paradan on beş kaldı!', null, 0.3],
    ], i: [['@0', 'panelbas', 'bul'], ['@0:altin', 'panelyaz', 'bul/ne', '"altin"'], ['@0:yerine', 'panelyaz', 'bul/yeni', '"para"'], ['@0:tümü', 'panelbas', 'bul/tumu'], ['@1', 'panelbas', 'bul/kapat'], ['@1:yerinde', 'fare', '10:altin var'], ...KOS('@1:çalıştırıyorum'), ['@2', 'fare', 'defter'], ['@2', 'kutla', 'oyun']]},
    // ---- 7. Altyazı ----
    's7-dogru': {c: ['Başlık üstte, puan altında. Emrin adını ezberden değil, belgeden buldun!'], i: [KUT]},
    's7-basla': {c: ['Başlığın altı hâlâ boş. Script belgelerini aç ve title ara. Oradaki iki emirden hangisi alt satır için?'], i: IS('@0:belgelerini', 'belge')},
    's7-ikinci': {c: ['İkinci büyük başlık, birincinin yerine geçti. Alt satırın kendi emri var, belgede title ara.'], i: IS('@0:belgede', 'belge')},
    's7-cubuk': {c: ['Yazı geldi, ama eşya çubuğunun üstünde. Başlığın altı için başka bir emir var, belgede title ara.'], i: IS('@0:belgede', 'belge')},
    's7-yorum': {c: ['Doğru emri yazdın, ama satırın başında hâlâ iki bölü çizgisi var. Onları sil, yoksa Mappet atlar.'], i: [['@0:satırın', 'fare', '7://'], ['@0:satırın', 'isaret', '7:']]},
    's7-sohbet': {c: ['Bu yazı sohbete gitti. Ekranın ortasına, başlığın altına yazan emri belgede bul.'], i: IS('@0:belgede', 'belge')},
    's7-tirnak': {c: ['Ekranda sayı yerine puan sözcüğü çıktı. Tırnağı ondan önce kapat, sonra artı ile kutuyu ekle.'], i: ED('@0:tırnağı')},
    's7-puan': {c: ['Altyazı geldi, ama puan içinde değil. Yazının sonuna artı ile puan kutusunu ekle.'], i: ED('@0:sonuna')},
    's7-baslik': {c: ['Büyük başlık gitmiş. Altyazı tek başına görünmez, ikisi birlikte dursun.'], i: ED('@0:ikisi')},
    's7-hata': {c: ['Bu satırda takıldı. Emri p’den iste, parantezin içine de belgedeki tanımı değil, kendi yazını koy.'], i: ED('@0:emri')},
    'k7-belge': {c: ['Script belgeleri düğmesine bas ve title ara. Bulduğun emri yorum satırının yerine yaz.'], i: IS('@0:belgeleri', 'belge')},
    'k7-yaz': {c: ['Başlığın altındaki satır diyen emri bul. Pencereyi kapat, onu yorum satırının yerine yaz, içine puanı koy.'], i: IS('@0:pencereyi', 'pencere/kapat')},
    'k7-calistir': {c: ['Emir yerinde. Çalıştır ve oyun ekranına bak.'], i: IS('@0:çalıştır', 'calistir')},
    's7-goster': {gosteri: true, kurulum: K7, panel: 'scripts/zafer', ortam: O7, c: [
      ['Belgede title arıyorum. İki emir çıktı, ikincisi başlığın altındaki satır.', null, 0.2], ['Yorumun yerine yazıyorum, sonuna da puanı ekliyorum. Çalıştırıyorum.', null, 0.3], ['Kazandın, puanın yüz otuz dört!', null, 0.3],
    ], i: [['@0', 'panelbas', 'belge'], ['@0:title', 'panelyaz', 'belge/ara', 'title'], ['@1', 'panelbas', 'pencere/kapat'], ['@1:yorumun', 'degistir', 7, YORUM, KUCUK], ...KOS('@1:çalıştırıyorum'), ['@2', 'fare', 'oyun'], ['@2', 'kutla', 'oyun']]},
    // ---- 8. VS Code ----
    's8-dogru': {c: ['Mektup yazıldı, adresi ilk satırda. VS Code artık Mappet’in bütün emirlerini tanır!'], i: [KUT]},
    's8-once': {c: ['Satırları yazıyorsun, güzel. Ama mektup daha yok. Sohbete mp script dts yaz.'], i: KOMUT('@0:sohbete', DTS)},
    's8-komut': {c: ['İlk iş mektup. Oyunun altındaki sohbet kutusuna mp script dts yaz.'], i: KOMUT('@0:kutusuna', DTS)},
    's8-iki': {c: ['Başında iki çizgi kalmış, bu haliyle sıradan bir yorum. Bir bölü çizgisi daha ekle.'], i: [['@0:başında', 'fare', '1:'], ['@0:başında', 'isaret', '1:']]},
    's8-yazim': {c: ['Üç çizgi tamam, ama satırın gerisi tutmuyor. Dosyanın adı tırnak içinde olsun, sonda da bölü ve büyüktür dursun.'], i: [['@0:dosyanın', 'etiket', '1:', REF, 'sari', '@0+900']]},
    's8-sira': {c: ['Adres satırı en üstte değil, orada durmazsa okunmaz. Onu birinci satıra taşı.'], i: [['@0:birinci', 'fare', '1:'], ['@0:birinci', 'isaret', '1:']]},
    's8-ref': {c: ['Mektup hazır. Şimdi scriptin en üstüne, mektubun adresini koy.'], i: [['@0:üstüne', 'fare', '1:'], ['@0:üstüne', 'etiket', '1:', REF, 'sari', '@0+900']]},
    's8-yildiz': {c: ['Bu yorum VS Code’a görünmüyor. Bölüden sonra iki yıldızla başlat, sonda yıldız ve bölüyle kapat.'], i: [['@0:bölüden', 'etiket', '2:', PRM, 'sari', '@0+900']]},
    's8-param': {c: ['Neredeyse! Süslü parantezin içinde IScriptEvent, dışında c olmalı. Satır da main’in hemen üstünde dursun.'], i: [['@0:süslü', 'etiket', '2:', PRM, 'sari', '@0+900']]},
    's8-c': {c: ['Adres tamam. Sırada c kutusu var. Main satırının hemen üstüne onun bir olay olduğunu yaz.'], i: [['@0:üstüne', 'fare', '2:'], ['@0:olay', 'etiket', '2:', PRM, 'sari', '@0+900']]},
    's8-bozuk': {c: ['Script artık puanı göstermiyor. Eski satırlardan biri silinmiş olabilir, baştan kurup yalnız üste ekle.'], i: IS('@0:baştan', 'bastan')},
    's8-hata': {c: ['Eklediğin satır yorum sayılmadı, Mappet onu kod sandı. Başındaki ve sonundaki işaretleri tamamla.'], i: ED('@0:başındaki')},
    'k8-komut': {c: ['Oyunun altındaki sohbet kutusuna mp script dts yaz ve Enter’a bas.'], i: KOMUT('@0:kutusuna', DTS)},
    'k8-ref': {c: ['Zafer scriptinin en üstüne bir satır aç. Üç bölü çizgisi, sonra mektubun adresi.'], i: [['@0:üstüne', 'fare', '1:'], ['@0:üç', 'etiket', '1:', REF, 'sari', '@0+900']]},
    'k8-param': {c: ['Bir satır daha. Main’in hemen üstüne, c kutusunun bir olay olduğunu yaz.'], i: [['@0:üstüne', 'fare', '2:'], ['@0:olay', 'etiket', '2:', PRM, 'sari', '@0+900']]},
    'k8-son': {c: ['İki satır da yerinde görünüyor. Çalıştır, oyunda her şey eskisi gibi mi?'], i: IS('@0:çalıştır', 'calistir')},
    's8-goster': {gosteri: true, kurulum: K8, ortam: O8, c: [
      ['Sohbete komutu yazıyorum. Mektup yazıldı.', null, 0.2], ['Scripti açıyorum. En üste adresi, altına da c kutusunun ne olduğunu yazıyorum.', null, 0.2], ['Çalıştırıyorum. Oyunda hiçbir şey değişmedi, tam istediğimiz gibi!', null, 0.4],
    ], i: [['@0:komutu', 'sohbetyaz', DTS], ['@0:mektup', 'fare', 'sohbet'], ['@1', 'panelbas', 'panelAc'], ['@1:üste', 'arasina', 1, 'function', REF + '\n' + PRM + '\n'], ...KOS('@2'), ['@2:tam', 'kutla', 'oyun']]},
    's9-dogru': {c: ['Dört araç da elinde. Bundan sonra bozulan ne olursa olsun, ilk iş günlüğü süzmek!'], i: [['@0', 'kutla', 'metin']]},
  },
  dene: {
    1: [
      ['k1-info', [IPU]], ['k-panel', [KAPAT, IPU]], ['k1-bolum', [AC, ...b('bolum/scripts'), IPU]], ['s1-suz', [...b('+'), yaz('ad', 'x'), ...b('tamam')]], ['s1-debug', [...b('bolum/logs'), ...LV('INFO')]], ['k1-warning', [IPU]], ['k1-debug', [...LV('WARNING'), ...b('bolum/logs', 'bolum/logs', 'bolum/logs'), IPU]], ['s1-kapi', LV('DEBUG')], ['k1-ara', [IPU]],
      ['s1-bos', [ARA('recor')]], ['s1-az', [ARA('failed in')]], ['s1-info', [ARA(''), ...LV('INFO')]], ['s1-ad', [ARA('rekor')]], ['s1-warning', [ARA(''), ...LV('INFO', 'WARNING')]], ['k1-son', [IPU]], ['s1-dogru', [...LV('WARNING'), ARA('rekor')]],
    ],
    2: [['s2-ipucu', [IPU]], ...[['ad', 2], ['main', 3], ['satir', 5], ['null', 1], ['saat', 6], ['kez', 4]].map(([a, k], i) => ['s2-' + a, [['tasi', i + 1, k]]]), ['s2-dogru', [1, 2, 3, 4, 5, 6].map((x) => ['tasi', x, x])]],
    3: [
      ['k3-bolum', [IPU]], ['k-panel', [KAPAT, IPU]], ['k3-ac', [AC, ...b('bolum/scripts'), IPU]], ['k3-calistir', [...b('kayit/rekor'), IPU]], ['s3-hata', [CAL]], ['k3-satir', [IPU]], ['k3-git', [...b('satir'), IPU]], ['k3-yaz', [yaz('satir/no', '10'), ...b('satir/git'), IPU]],
      ['s3-return', [kod(REKOR(['if (!eski) return;', ESKI, ...KAYIT])), CAL]], ['s3-suslu', [kod(REKOR(['if (eski)', '{', '    ' + ESKI, ...KAYIT.slice(0, 2).map((x) => '    ' + x), '}', KAYIT[2]])), CAL]], ['s3-mesaj', [kod(REKOR(KAYIT)), CAL]], ['s3-kime', [kod(REKOR([ESKI.replace('eski', 'p'), ...KAYIT])), CAL]],
      ['s3-haber', [kod(REKOR(['if (eski) ' + ESKI, ...KAYIT.slice(0, 2)])), CAL]], ['s3-puan', [kod(REKOR(['if (eski) ' + ESKI, ...KAYIT], [])), CAL]], ['k3-son', [kod(REKOR1), IPU]], ['s3-dogru', [kod(REKOR(['if (eski !== null)', '{', '    ' + ESKI, '}', '', ...KAYIT])), CAL]],
    ],
    4: [
      ['k4-repl', [IPU]], ['k-panel', [KAPAT, IPU]], ['k4-oyuncu', [AC, ...b('repl'), IPU]], ['s4-oyuncu', RSOR(SOR[1])], ['s4-size', RSOR('c.getServer().getAllPlayers()')], ['s4-parantez', RSOR('c.getServer().getAllPlayers().size')], ['s4-tanimadi', RSOR('getServer().getAllPlayers().size()')], ['s4-emir', RSOR('c.getServer().getPlayers().size()')], ['s4-yazim', RSOR('c.getServer().getAllPlayers(')],
      ['s4-uc', RSOR('print("merhaba")')], ['s4-altin', RSOR(SOR[0])], ['s4-yazdi', RSOR('c.getServer().getStates().setNumber("kapi_acik", 1)')], ['s4-kapi', [BAS, ...RSOR(SOR[0])]], ['k4-kapi', [...RSOR('s.getStates().getNumber("kapi_acik")'), IPU]], ['k4-altin', [...RSOR('var d = c.getServer().getStates(); d.getNumber("kapi_acik")'), IPU]], ['k4-son', [...RSOR('s.getStates().getNumber("altin "); "altin"'), IPU]], ['s4-dogru', RSOR('print("altın: " + c.getSubject().getStates().getNumber("altin"))')],
    ],
    5: [['s5-hic', 1], ['s5-ikisi', 2], ['s5-hata', 3], ['s5-dogru', 0]],
    6: [
      ['k6-pencere', [IPU]], ['k-panel', [KAPAT, IPU]], ['s6-basla', [AC, CAL]], ['k6-yaz', [...b('bul'), IPU]], ['s6-kalan', [yaz('bul/ne', '"altin"'), yaz('bul/yeni', '"para"'), ...b('bul/bir', 'bul/bir'), CAL]], ['s6-tirnaksiz', [kod(HEPSI(MARKET6, '"altin"', 'para')), CAL]], ['s6-altinci', [kod(HEPSI(MARKET6, 'altin', 'para')), CAL]],
      ['s6-mesaj', [kod(HEPSI(MARKET6, /"altin"| altin(?= var|:| geri)/g, (x) => x.replace('altin', 'para'))), CAL]], ['s6-ad', [kod(HEPSI(MARKET6, '"altin"', '"Para"')), CAL]], ['k6-calistir', [kod(HEPSI(MARKET6, '"altin"', '"para"')), IPU]], ['s6-dogru', [CAL]],
    ],
    7: [
      ['k7-belge', [IPU]], ['k-panel', [KAPAT, IPU]], ['s7-basla', [AC, CAL]], ['k7-yaz', [...b('belge'), yaz('belge/ara', 'title'), IPU]], ['s7-ikinci', [...b('pencere/kapat'), kod(ZAFER(BUYUK, KUCUK.replace('Subt', 'T'))), CAL]], ['s7-cubuk', [kod(ZAFER(BUYUK, KUCUK.replace('Subtitle', 'ActionBar'))), CAL]], ['s7-yorum', [kod(ZAFER(BUYUK, '// ' + KUCUK)), CAL]], ['s7-sohbet', [kod(ZAFER(BUYUK, KUCUK.replace('Subtitle', ''))), CAL]],
      ['s7-tirnak', [kod(ZAFER(BUYUK, 'p.sendSubtitle("§7Puanın: puan");')), CAL]], ['s7-puan', [kod(ZAFER(BUYUK, 'p.sendSubtitle("§7Bravo");')), CAL]], ['s7-baslik', [kod(ZAFER(KUCUK)), CAL]], ['s7-hata', [kod(ZAFER(BUYUK, KUCUK.replace('p.', 'c.'))), CAL]], ['harf', [kod(ZAFER(BUYUK, KUCUK.replace('Subt', 'SubT'))), CAL]], ['k7-calistir', [kod(Z8), IPU]], ['s7-dogru', [kod(ZAFER(KUCUK, BUYUK)), CAL]],
    ],
    8: [
      ['k8-komut', [IPU]], ['s8-komut', [CAL]], ['s8-once', [kod([REF, ...Z8]), KD]], ['s8-c', [['sohbet', DTS]]], ['k8-param', [IPU]], ['s8-iki', [kod([REF.slice(1), PRM, ...Z8]), KD]], ['s8-yazim', [kod([REF.replace(' />', '>'), PRM, ...Z8]), KD]], ['s8-sira', [kod([PRM, REF, ...Z8]), KD]], ['s8-ref', [kod([PRM, ...Z8]), KD]], ['k8-ref', [IPU]],
      ['s8-yildiz', [kod([REF, '// @param {IScriptEvent} c', ...Z8]), KD]], ['s8-param', [kod([REF, PRM.replace(' c ', ' '), ...Z8]), KD]], ['s8-hata', [kod([REF, PRM.replace(' */', ''), ...Z8]), KD]], ['s8-bozuk', [kod([REF, PRM, ...ZAFER(BUYUK)]), KD]], ['k-panel', [KAPAT, IPU]], ['k8-son', [AC, kod([REF, PRM, ...Z8]), IPU]], ['s8-dogru', [KD]],
    ],
  },
}));
