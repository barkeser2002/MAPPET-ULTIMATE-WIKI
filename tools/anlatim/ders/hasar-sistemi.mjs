// 92. ders: hasar olayı. Hasarın iki kapısı, üç vuruşluk kalkan, dokunulmazlık, kendini tetikleyen hasar, arkadan vuruş. Gösterilerin örnekleri: alarm, paraşüt, iki yumruk, dikenli zırh, iki kat kılıç. Biçim: ../OKU.md
import {GIRIS, OZET, UCLU, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\bfinally\b/g, 'faynıli'], [/\btrue\b/g, 'tıru'], [/\bfalse\b/g, 'fols'], [/\bmain\b/g, 'meyn'], [/\bnull\b/g, 'nal'], [/\breturn\b/g, 'ritörn'], [/\bdamageAs\b/g, 'demıc ez'], [/\btick\b/g, 'tik'], [/\bcal\b/g, 'çal']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f));
const SONRA = (...ic) => { const l = BL('c.scheduleScript(11, function (c2)', ...ic); l[l.length - 1] = '});'; return l; };
// 1: panel
const YAZDIR = F('yazdir(c, ad)', 'var vuran = c.getObject(),', '    n = Number(c.getValue("damage")).toFixed(1);', '', 'c.send(ad + ": §f" + n + " §7" + c.getValue("damageType") + ", vuran: " + (vuran ? vuran.getName() : "yok"));');
const GOZCU = ALT(F('saldiri(c)', 'yazdir(c, "§eSaldırı");'), F('hasar(c)', 'yazdir(c, "§cHasar");'), YAZDIR).join('\n') + '\n', KUR1 = {scripts: {gozcu: GOZCU}, settings: {}};
const KALARM = {scripts: {alarm: F('cal(c)', 'c.send("§cAlarm! §f" + c.getSubject().getName() + " vuruldu");').join('\n') + '\n'}, settings: {}};
// 3: kalkan
const P = 'var p = c.getSubject();', OYUNCU = 'if (!p.isPlayer()) return;', KAL = 'var kalkan = p.getStates().getNumber("kalkan");', BITTI = 'if (kalkan <= 0) return;', IPTAL = 'c.cancel();', AZALT = 'p.getStates().setNumber("kalkan", kalkan - 1);', YAZ3 = 'p.sendActionBar("§bKalkan: " + (kalkan - 1));';
const K3 = (...g) => ALT(F('saldiri(c)', ...g), F('main(c)', 'c.getSubject().getStates().setNumber("kalkan", 3);', 'c.getSubject().sendActionBar("§bKalkan: 3");')), B3 = K3(''), C3 = K3(P, '', OYUNCU, '', KAL, '', BITTI, '', IPTAL, AZALT, YAZ3);
// 4: ek hasar
const V4 = ['var v = c.getSubject(),', '    p = c.getObject();', ''], VURAN = 'if (!p || !p.isPlayer()) return;', ANA4 = F('main(c)', 'c.send("§6Alevli kılıç hazır. Zombiye vur.");'), EK = 'v.damageAs(p, 3);';
const K4 = (...g) => ALT(F('hasar(c)', ...V4, VURAN, '', ...g), ANA4), B4 = K4(EK), C4 = K4(...SONRA(EK));
// 6: kilit
const KILIT = 'var kilit = false;', KVURAN = 'if (kilit || !p || !p.isPlayer()) return;', KAPA = 'kilit = true;', AC = 'kilit = false;', DENE = (is, ...son) => [...BL('try', is), ...BL('finally', ...son)];
const K6 = (soru, ...g) => ALT([KILIT], F('hasar(c)', ...V4, soru, '', ...g), ANA4), B6 = K6(VURAN, ...SONRA(EK)), C6 = K6(KVURAN, ...SONRA(KAPA, '', ...DENE(EK, AC)));
// 7: arkadan
const SORU7 = 'if (kilit || !p || !p.isPlayer() || !arkadan(v, p)) return;', IKI = 'v.damageAs(p, c.getValue("damage") * 2);', YAZ7 = 'p.sendActionBar("§6§lARKADAN!");', BAK7 = ['var a = v.getLook(),', '    b = p.getLook();', ''], TOPLA = 'return a.x * b.x + a.z * b.z > 0.5;';
const SAL7 = (soru = SORU7, ara = [IPTAL, KAPA, '', ...DENE(IKI, AC), ''], son = [YAZ7]) => [...V4, soru, '', ...ara, ...son], ARK7 = [...BAK7, TOPLA];
const K7 = (s = SAL7(), a = ARK7) => ALT([KILIT], F('saldiri(c)', ...s), F('arkadan(v, p)', ...a), F('main(c)', 'c.send("§7İki zombi: biri sana bakıyor, biri bakmıyor.");')), B7 = K7([''], ['']), C7 = K7();
export const KONTROL = {3: [B3, C3], 4: [B4, C4], 6: [B6, C6], 7: [B7, C7]};
// ---- Gösterilerin örnekleri ----
const DUR = ALT(F('dur(c)', IPTAL), F('main(c)', 'c.send("§bDurdurucu hazır.");'));
const D3 = ALT(F('dustu(c)', 'var p = c.getSubject(),', '    hak = p.getStates().getNumber("parasut");', '', 'if (hak <= 0) return;'), F('main(c)', 'c.getSubject().getStates().setNumber("parasut", 2);', 'c.send("§bİki paraşütün var.");'));
const D3P = ALT(F('dustu(c)', 'var p = c.getSubject(),', '    hak = p.getStates().getNumber("parasut");', '', 'if (hak <= 0) return;', '', IPTAL, 'p.getStates().setNumber("parasut", hak - 1);'), F('main(c)', 'c.getSubject().getStates().setNumber("parasut", 2);'));
const KPAR = {scripts: {parasut: D3P.join('\n') + '\n'}, settings: {entity_attacked: [{tur: 'script', siklik: 1, ad: 'parasut', fonksiyon: 'dustu', satirici: false, kod: ''}]}};
const ONUMDE = F('onumdeki(c, p)', 'var k = p.getPosition(),', '    yakin = c.getWorld().getEntities(k.x, k.y + 1, k.z + 2.5, 1.5);', '', 'return yakin.get(0);');
const D4 = ALT(F('main(c)', 'var p = c.getSubject(),', '    v = onumdeki(c, p);', '', 'v.damageAs(p, 4);', 'v.damageAs(p, 4);'), ['// ---- Hazır parçalar ----'], ONUMDE);
const D6 = ALT(F('diken(c)', 'var yiyen = c.getSubject(),', '    vuran = c.getObject();', '', 'if (!vuran) return;', '', ...SONRA('vuran.damageAs(yiyen, 1);')), F('main(c)', 'c.send("§aDikenli zırhı giydin.");'));
const D6B = ALT(['var benim = false;'], F('diken(c)', 'var yiyen = c.getSubject(),', '    vuran = c.getObject();', '', 'if (benim || !vuran) return;', '', ...SONRA('benim = true;', '', ...DENE('vuran.damageAs(yiyen, 1);', 'benim = false;'))), F('main(c)', 'c.send("§aDikenli zırhı giydin.");'));
const D7 = ALT(F('ikiKat(c)', ...V4, 'if (!p) return;', '', IPTAL, IKI), F('main(c)', 'c.send("§dHer vuruş iki kat.");')), D7B = ALT([KILIT], F('ikiKat(c)', ...V4, 'if (kilit || !p) return;', '', IPTAL, KAPA, IKI, AC), F('main(c)', 'c.send("§dHer vuruş iki kat.");'));
const D7S = ALT(F('toplam(v, p)', ...BAK7, 'return a.x * b.x + a.z * b.z;'), F('main(c)', 'var p = c.getSubject(),', '    l = c.getWorld().getEntities(0.5, 65, 3.2, 3);', '', ...BL('for (var i = 0; i < l.size(); i++)', 'var v = l.get(i);', '', 'if (!v.isSame(p)) c.send("§e" + v.getName() + ": §f" + Math.round(toplam(v, p)));')));
const DOKUN = ALT([KILIT], F('yak(v, p)', KAPA, EK, '', 'if (v.getHp() <= 0) return;', '', AC), F('hasar(c)', ...V4, KVURAN, '', ...SONRA('yak(v, p);')));
// ---- Dünyalar: adımların ortam satırlarıyla aynı ----
const W = {dunya: 'meydan', gercekHasar: true, hasarSayisi: true}, ZOM = (can = 20) => [['zombie', 0.5, 3.2, {can, yaw: 180}]], SALDIR = ['saldir', 'zombie', 4, 'Zombi vursun'], VURB = ['vurAd', 'zombie', 'Zombiye vur'], DUS = ['acit', 'fall', 5, 'Yüksekten düş'];
const O1 = {...W, kip: 0, zirh: ['iron_helmet', 'iron_chestplate', 'iron_leggings', 'iron_boots'], kontrol: [SALDIR, DUS], varliklar: ZOM()}, O3 = {...W, taze: true, olaylar: {entity_attacked: 'saldiri'}, kontrol: [SALDIR, VURB], varliklar: ZOM()};
const OPAR1 = {...W, kontrol: [DUS, VURB], varliklar: ZOM()};
const KIL = {...W, taze: true, elde: 'stone_sword'}, O4 = {...KIL, olaylar: {entity_damaged: 'hasar'}, kontrol: [VURB], varliklar: ZOM(60)}, O6 = {...O4, kontrol: [VURB, ['sonra', 100, '5 sn geç']]};
const IKISI = [['zombie', -0.6, 3.2, {can: 40, yaw: 180, ad: 'Nöbetçi', etiket: 'Nöbetçi'}], ['zombie', 1.6, 3.2, {can: 40, yaw: 0.1, ad: 'Dalgın', etiket: 'Dalgın'}]], NOB = 'vurAd/Nöbetçi', DAL = 'vurAd/Dalgın';
const O7 = {...KIL, olaylar: {entity_attacked: 'saldiri'}, kontrol: [['vurAd', 'Nöbetçi', 'Yüzü dönük olana vur'], ['vurAd', 'Dalgın', 'Sırtı dönük olana vur']], varliklar: IKISI};
const ODUR = (olay) => ({...KIL, olaylar: {[olay]: 'dur'}, kontrol: [VURB], varliklar: ZOM()}), OPAR = {...W, taze: true, olaylar: {entity_attacked: 'dustu'}, kontrol: [DUS, VURB], varliklar: ZOM()};
const OYUM = {...W, taze: true, varliklar: ZOM(60)}, ODIK = {...W, taze: true, olaylar: {entity_damaged: 'diken'}, kontrol: [SALDIR], varliklar: ZOM()}, OKAT = {...KIL, olaylar: {entity_attacked: 'ikiKat'}, kontrol: [VURB], varliklar: ZOM(40)}, OSAY = {...W, taze: true, kontrol: [['bak', 90, 4, 'Yana dön']], varliklar: IKISI};
// ---- Tahta ----
const D3B = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), KUTU = (x, y, boy, ad, r, an, deger, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...o}), KART = (x, y, w, yazi, r, an, son, punto = 76) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi], ...(son ? {son} : {})});
const KAGIT = (x, y, w, baslik, isler, an, okuma) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(okuma ? {okuma} : {})}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o});
const ZA = (an, k) => { if (typeof an === 'number') return an + k; const [z, e = 0] = an.split('+'), t = +e + k; return t ? `${z}+${t}` : z; }, YV = (n) => Math.round(n * 100) / 100, TOP = (an, x, y, z, n = 14, d = 0.1, ad = 'flame') => [an, ad, YV(x), YV(y), YV(z), n, d, 0];
const ALTI = (l, y = 800, punto = 140) => l.map(([yazi, r, an, son]) => B(0, 1920, y, yazi, punto, r, an, son));
const BOS = [...D3B('air', -14, 64, -4, 14, 74, 24), ...D3B('grass', -9, 63, -3, 9, 63, 16)], ON = [[0, 0.5, 1.4, 0, 3, 1.7]];
/** İki kapı ekranda yan yana: solda önde mavi, sağda arkada kırmızı. Yol soldan sağa uzaklaşarak gider */
const KEMER = (x, z, m) => [...D3B('wool', x, 64, z, x, 66, z, m), ...D3B('wool', x + 4, 64, z, x + 4, 66, z, m), ...D3B('wool', x, 67, z, x + 4, 67, z, m)], KAPILAR = [...BOS, ...KEMER(2, 4, 11), ...KEMER(-6, 8, 14)], KAM = [[0, 0.5, -2.9, 0, 9, 2.9]], KAMU = [[0, 0.5, -4.2, 0, 9, 3.1]];
/** Alev yolu: noktalar [x, z]; her adımda bir öbek alev */
const YOL = (an, l, {adim = 4, n = 34, d = 0.16, y = 65.3, bol = 5} = {}) => l.slice(1).flatMap(([x, z], i) => Array.from({length: bol}, (_, k) => TOP(ZA(an, (i * bol + k) * adim), l[i][0] + (x - l[i][0]) * k / bol, y, l[i][1] + (z - l[i][1]) * k / bol, n, d)));
/** Bakış okları: sen (arkada) ve zombi; yandan görünür. y: zombinin yönü */
const YAN = [[0, 4.9, 3.9, 90, 15, 2.6]], BAKIS = (y, salla) => [{tur: 'player', x: 0.5, z: 2.4, yon: 0, ad: 'Sen', ...(salla ? {salla: [salla]} : {})}, {tur: 'zombie', x: 0.5, z: 5.2, yon: y, ad: 'Zombi'}], OKLAR = (y) => [...D3B('wool', 0, 63, 3, 0, 63, 3, 11), ...(y === 0 ? D3B('wool', 0, 63, 6, 0, 63, 7, 1) : y === 180 ? D3B('wool', 0, 63, 4, 0, 63, 4, 1) : D3B('wool', 1, 63, 5, 2, 63, 5, 1))];
// ---- Kısa yollar ----
const GERI = [{x: 0.5, z: -1.3, yon: 0, egim: 4}, 0.8], KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], OY_ = (z) => [z, 'fare', 'oyun'], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], BAS = (z, ...yol) => yol.map((y) => [z, 'panelbas', y]), CAL = (z) => [z, 'tikla', 'calistir'], IPU = [['ipucu']];
const IS = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], VUR = 'vurAd/zombie', SLD = 'saldir/zombie/4', DUSB = 'acit/fall/5', GEC = 'sonra/100';
const AC_P = ['bas', 'panelAc'], KAPAT = ['bas', 'kapat'], BIT = ['bas', 'bitti'], BAS_ = ['bas', 'bastan'], SEC = ['sec', 'alan/ad', 'gozcu'], FN = (m) => ['yaz', 'alan/fonksiyon', m], B_ = (...l) => l.map((x) => ['bas', x]), BG = (o) => [...B_('kayit/' + o, 'tetik/' + o, 'blok+', 'tur/script'), SEC];
/** Koddaki bir parçayı değiştirir; yanlış örnekleri kurmak için */
const DG = (l, a, b) => { const k = l.join('\n'); if (!k.includes(a)) throw new Error('DG: yok ' + a); return k.replace(a, () => b).split('\n'); };
const AT = '"entity_attacked":\\[[^\\]]*', DM = '"entity_damaged":\\[[^\\]]*', FS = '"fonksiyon":"saldiri"', FH = '"fonksiyon":"hasar"';

export default ders(oku({
  slug: 'hasar-sistemi', no: 92, seviye: 'zor', baslik: 'Hasar olayı',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'oyun', on: 0.9, art: 0.9, c: [
      'Zombi karşımda, ben yerimden kıpırdamıyorum. Vursun bakalım.',
      ['Bir, iki, üç. Üçünü de görünmez bir kalkan yuttu!', null, 0.7],
      ['Dördüncüde kalkan bitti, canım gitti. Bu kalkanı sen yapacaksın.', null, 0.4],
    ], i: [CAL('@0:karşımda'), OY_('@0:vursun'), ...BAS('@1:bir', SLD), ...BAS('@1:iki', SLD), ...BAS('@1:üç', SLD), ['@1:yuttu', 'kutla', 'oyun'], ...BAS('@2:dördüncüde+14', SLD), OY_('@2:canım')]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 7, kod: C7, ortam: O7, duzen: 'oyun', on: 0.5, art: 1, c: [
      'Şimdi kılıç bende. Bu zombi bana bakıyor. Vuruyorum, beş.',
      ['Bunun sırtı dönük. On! Arkadan vuran iki kat vurur.', null, 0.4],
    ], i: [['@0', 'kamera', ...GERI], CAL('@0:kılıç'), ...BAS('@0:vuruyorum', NOB), ...BAS('@1:dönük', DAL), ['@1:on', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: KUR1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste topun duvarda durdu. Bugün vuruşun tam içine giriyoruz.',
      'Hasarın iki kapısını tanıyacak, kalkan yapacak, kaybolan bir hasarı bulacak, en sonunda da arkadan vuracaksın.',
    ], perde: {gorsel: GIRIS(92, 'Zor', 'Hasar olayı', [['Hasarın iki kapısı', '@1:hasarın'], ['Üç vuruşluk kalkan', '@1:kalkan'], ['Kaybolan ek hasar', '@1:kaybolan'], ['Arkadan iki kat', '@1:arkadan']])}},
    // ---- 1: iki kapı ----
    {ad: 'konser', kisim: 'anlat', bolum: 'Hasarın iki kapısı', gosteri: true, adim: 1, kurulum: KUR1, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Bir konsere gidiyorsun. Bahçe kapısında biletine bakarlar, salon kapısında montunu alırlar.',
      'Bahçe kapısından dönen, hiç gelmemiş gibidir.',
      'Salon kapısından dönen ise bahçeyi geçmiştir. Ayakkabısı çoktan çamur oldu!',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 700, 'Konser yeri', {bak: KAM, canlilar: [
        {tur: 'villager', x: 1.6, z: 3.3, yon: 160, salla: ['@0:biletine', '@1:dönen']}, {tur: 'villager', x: -0.9, z: 7.4, yon: 160, salla: ['@0:montunu', '@2:dönen']},
        {tur: 'player', ad: 'Can', x: 4.2, z: 1, yon: 0, bit: '@2', yol: [['@0', 4.4, 0.6], ['@0:bahçe', 4.3, 3], ['@1:dönen', 4.3, 3], ['@1!', 5.4, -0.6]]},
        {tur: 'player', ad: 'Ece', x: 4.4, z: 3, yon: 0, bas: '@2', yol: [['@2', 4.4, 3.4], ['@2:dönen', -3.2, 7.2], ['@2:bahçeyi', -3.2, 7.2], ['@2!', 0.6, 5.6]]}],
        ek: [[0, [...KAPILAR, ...D3B('fence', 7, 64, 4, 12, 64, 4), ...D3B('fence', -12, 64, 4, 1, 64, 4), ...D3B('quartz_block', -1, 64, 8, 4, 67, 8), ...D3B('quartz_block', -13, 64, 8, -7, 67, 8), ...D3B('dirt', -5, 63, 5, 5, 63, 7), ...D3B('wool', -5, 63, 9, -3, 63, 14, 14)]]]}),
      ...ALTI([['Bahçe kapısı, salon kapısı', 'mavi', 8, '@1'], ['Bahçeden döndü: hiç gelmedi', 'mavi', '@1', '@2'], ['Salondan döndü: bahçeyi geçti', 'pembe', '@2']], 800, 124),
    ]}},
    {ad: 'iki', kisim: 'anlat', gosteri: true, adim: 1, kurulum: KUR1, ortam: O1, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Vuruşun da iki kapısı var. Birincisinin adı, saldırıya uğradı. Vuruş gelir gelmez çalışır, sayı hamdır.',
      'Sonra zırh sayıyı küçültür.',
      'İkinci kapının adı, hasar aldı. Can gitmeden hemen önce çalışır, kalan sayıyı görür.',
    ], perde: {gorsel: [
      OYUN(250, 40, 1020, 700, 'Vuruşun yolu', {bak: KAM, canlilar: [{tur: 'zombie', ad: 'Zombi', x: 4.9, z: 1.6, yon: 10, salla: ['@0:vuruşun', '@0:birincisinin']}, {tur: 'player', ad: 'Sen', x: -3.5, z: 10, yon: 160}],
        ek: [[0, KAPILAR], ['@1:zırh', D3B('iron_block', 0, 64, 6, 1, 64, 6)]],
        parcacik: [...YOL('@0:birincisinin', [[4.6, 2.6], [4.5, 4]]), ...YOL('@0:adı', [[4.5, 4], [4.5, 4.3]], {adim: 13, bol: 15, n: 44, d: 0.34}), ...YOL('@1', [[4.4, 4.4], [1.4, 5.4]], {bol: 7}), TOP('@1:sayıyı', 0.5, 65.6, 5.6, 40, 0.4, 'crit'), ...YOL('@2', [[0.4, 6.2], [-3.5, 7.8]], {n: 9, d: 0.07, bol: 8}), ...YOL('@2:hasar', [[-3.5, 8], [-3.5, 8.3]], {n: 24, d: 0.22, adim: 13, bol: 9}), TOP('@2:can', -3.5, 65.4, 9.6, 22, 0.3, 'lava')]}),
      KUTU(1320, 190, 350, 'hasar', 'sari', 4, [['@0:hamdır', '4'], ['@1:küçültür', '1.9']]),
      ...ALTI([['Tek vuruş, iki kapıdan geçer', 'sari', 8, '@0:birincisinin'], ['1. Saldırıya uğradı: ham sayı', 'mavi', '@0:birincisinin', '@1'], ['Zırh sayıyı küçülttü', 'turuncu', '@1', '@2'], ['2. Hasar aldı: kalan sayı', 'pembe', '@2']], 800, 124),
    ]}},
    {ad: 'alarm', kisim: 'anlat', bolum: 'Olaya bağla', gosteri: true, adim: 1, kurulum: KALARM, ortam: O1, duzen: 'esit', on: 0.5, art: 1, c: [
      'Biri vurulunca çalan bir alarm kuralım. Sunucu ayarlarını açıyorum, hasar aldı olayını seçiyorum.',
      ['Tetikleyicilere script ekliyorum, alarmı seçip bitiriyorum.', null, 0.2],
      ['Zombi vursun. Kırmızı hata! Fonksiyon kutusunu boş bıraktım, o da main adında birini aradı.', null, 0.2],
      ['Geri dönüyorum. Bu scriptteki fonksiyonun adı cal, elimle yazıyorum.', null, 0.2],
      ['Bir daha vursun. Alarm çaldı!', null, 0.3],
    ], i: [...BAS('@0:sunucu', 'panelAc', 'bolum/settings'), ...BAS('@0:hasar', 'kayit/entity_damaged'), ...BAS('@1', 'tetik/entity_damaged', 'blok+', 'tur/script'), ['@1:alarmı', 'panelsec', 'alan/ad', 'alarm'], ...BAS('@1:bitiriyorum', 'bitti'), ['@2', 'panelkapat'], ...BAS('@2:vursun', SLD), SOH('@2:kırmızı'),
      ...BAS('@3', 'panelAc', 'bolum/settings', 'kayit/entity_damaged', 'tetik/entity_damaged', 'blok/0'), ['@3:elimle', 'panelyaz', 'alan/fonksiyon', 'cal'], ...BAS('@3!', 'bitti'), ['@4', 'panelkapat'], ...BAS('@4:vursun', SLD), SOH('@4:alarm'), ['@4:çaldı', 'kutla', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Gözcü scriptinde iki fonksiyon hazır. Saldırıyı ilk kapıya bağla, hasarı ikincisine.',
      'Sonra zombi vursun, bir de yüksekten düş. Sayıları karşılaştır.',
    ], i: [GOR('@0:gözcü'), ['@0:saldırıyı', 'fare', 'panel:panelAc'], ['@0:saldırıyı', 'isaret', 'panel:panelAc'], ['@1:zombi', 'fare', 'panel:' + SLD], ['@1:yüksekten', 'fare', 'panel:' + DUSB]]},
    // ---- 2: hangi kapı ----
    {ad: 'dur1', bolum: 'Hangi kapıda dur?', gosteri: true, adim: 3, kod: DUR, ortam: ODUR('entity_attacked'), duzen: 'esit', on: 0.5, art: 0.8, c: [
      'İki kapıda da dur diyebilirsin. Bu script vuruşu iptal ediyor, birinci kapıya bağlı. Vuruyorum.',
      ['Zombi kımıldamadı bile. Sanki hiç vurmadım.', null, 0.3],
    ], i: [CAL('@0:script'), ['@0:iptal', 'fare', '3:c.cancel'], ...BAS('@0:vuruyorum', VUR), OY_('@1:zombi'), ...BAS('@1:hiç', VUR)]},
    {ad: 'dur2', gosteri: true, adim: 3, kod: DUR, ortam: ODUR('entity_damaged'), duzen: 'esit', on: 0.3, art: 1, c: [
      'Aynı script, bu kez ikinci kapıda. Vuruyorum.',
      ['Canı gitmedi, ama kızardı ve geriye uçtu! Bahçeyi geçmişti çünkü.', null, 0.3],
    ], i: [CAL('@0:script'), ...BAS('@0:vuruyorum', VUR), OY_('@1:canı')]},
    {ad: 'yol', gosteri: true, adim: 1, kurulum: KUR1, ortam: O1, duzen: 'tahta', on: 0.5, art: 1, c: [
      'İki kapının arasında iki soru daha var. Oyuncu yaratıcı modda mı? Az önce vuruldu da kısa süre korunuyor mu?',
      'Birine evet çıkarsa vuruş orada biter. Zırha da, ikinci kapıya da hiç varmaz.',
    ], perde: {gorsel: [
      OYUN(110, 110, 960, 800, 'Vuruşun yolu', {bak: KAMU, canlilar: [{tur: 'zombie', ad: 'Zombi', x: 4.6, z: 1.4, yon: 10, salla: ['@0:iki#2', '@1']}, {tur: 'player', ad: 'Sen', x: -3.5, z: 10, yon: 160}],
        ek: [[0, KAPILAR], ['@0:oyuncu', D3B('glass', 0, 64, 6, 1, 66, 6)], ['@0:az', D3B('stained_glass', 0, 64, 6, 1, 66, 6, 3)]],
        parcacik: [...YOL('@1', [[4.5, 2.6], [4.4, 4.2], [1.3, 5.3]], {bol: 6}), TOP(ZA('@1', 50), 1, 65.4, 5.4, 40, 0.4, 'crit'), TOP(ZA('@1', 54), 1, 65.4, 5.2, 20, 0.3, 'cloud')]}),
      KAGIT(1140, 110, 660, 'Vuruşun yolu', [['Saldırıya uğradı', 4], ['Yaratıcı modda mı?', '@0:oyuncu'], ['Korunuyor mu?', '@0:az'], ['Zırh', '@1:zırha'], ['Hasar aldı', '@1:ikinci'], ['Can', '@1:hiç']], 2, [[1, 8], [2, '@0:oyuncu'], [3, '@0:az']]),
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'soru', c: ['Altı cümle var. Her birini ait olduğu kapıya taşı. Yolu sırayla düşün, kapı hangi anda çalışıyor?'], i: [['@0:altı', 'fare', 'parca-0'], ['@0:kapıya', 'fare', 'kutu-0'], ['@0:sırayla', 'fare', 'kutu-1']]},
    // ---- 3: kalkan ----
    {ad: 'jeton', bolum: 'Üç vuruşluk kalkan', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Kalkanı üç jeton gibi düşün. Her vuruş bir jeton yer, sana hiç dokunmaz.',
      'Jeton bitince vuruş normal işler. Olmayan jetonu harcarsan borca girersin, kutuya eksi bir yazılır.',
      'O yüzden ilk iş sormak. Jeton var mı? Varsa durdur, sonra harca.',
    ], perde: {gorsel: [
      OYUN(250, 40, 980, 700, 'Üç jeton', {bak: [[0, 0.5, 0.9, 0, 7, 1.9]], canlilar: [{tur: 'zombie', ad: 'Zombi', x: -1.4, z: 4.8, yon: -90, salla: ['@0:vuruş', '@0:yer', '@0:sana', '@1:işler', '@1:harcarsan']}, {tur: 'player', ad: 'Sen', x: 2.4, z: 4.8, yon: 90}],
        ek: [[0, [...BOS, ...D3B('gold_block', 0, 64, 4, 0, 66, 4)]], ['@0:vuruş', [['air', 0, 66, 4]]], ['@0:yer', [['air', 0, 65, 4]]], ['@0:sana', [['air', 0, 64, 4]]], ['@2:var', [['gold_block', 0, 64, 4]]], ['@2:harca', [['air', 0, 64, 4]]]],
        parcacik: [['@0:vuruş', 66.5], ['@0:yer', 65.5], ['@0:sana', 64.5], ['@2:harca', 64.5]].map(([z, y]) => TOP(z, 0.5, y, 4.2, 40, 0.4, 'crit')).concat(['@1:işler', '@1:harcarsan'].map((z) => TOP(z, 2.2, 65.3, 4.4, 26, 0.3, 'lava')))}),
      KUTU(1280, 190, 370, 'kalkan', 'sari', 6, [[8, '3'], ['@0:vuruş', '2'], ['@0:yer', '1'], ['@0:sana', '0'], ['@1:eksi', '-1'], ['@2', '1'], ['@2:harca', '0']]),
      ...ALTI([['Her vuruş bir jeton yer', 'sari', 8, '@1'], ['Jeton bitti, vuruş işledi', 'mavi', '@1', '@1:borca'], ['Olmayanı harcadın: borç', 'pembe', '@1:borca', '@2'], ['Sor, durdur, sonra harca', 'yesil', '@2']], 800, 124),
    ]}},
    {ad: 'parasut', gosteri: true, adim: 3, kod: D3, ortam: OPAR, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Ben iki paraşüt yapayım. Hakkım kaldıysa, düşmeyi iptal ediyorum.',
      ['Düşüyorum. Bir, iki, üç! Hiç bitmiyor, çünkü kimse saymıyor.', null, 0.2],
      ['Durdurduktan sonra hakkı bir azaltıyorum.', null, 0.2],
      ['Yine düşüyorum. Bir, iki. Üçüncüsü acıttı!', null, 0.2],
    ], i: [['@0:kaldıysa', 'fare', '6:hak <= 0'], ['@0:iptal', 'ekle', 6, '\n    ' + IPTAL], CAL('@0!'), ...BAS('@1:bir', DUSB), ...BAS('@1:iki', DUSB), ...BAS('@1:üç', DUSB), OY_('@1:bitmiyor'), ['@2:azaltıyorum', 'ekle', 8, '    p.getStates().setNumber("parasut", hak - 1);'], CAL('@2!'), ...BAS('@3:bir', DUSB), ...BAS('@3:iki', DUSB), ...BAS('@3:üçüncüsü', DUSB), OY_('@3:acıttı')]},
    {ad: 'defter', gosteri: true, adim: 1, kurulum: KPAR, ortam: OPAR1, duzen: 'esit', on: 0.4, art: 1, c: [
      'Aynı scripti sunucuya bağladım. Bu olay herkes için çalışır, bir de zombiye vurayım.',
      ['Kırmızı hata! Zombinin defteri yok, script orada durdu.', null, 0.2],
      ['Scriptin en başında soruyorum. Oyuncu değilse, dokunmadan çık.', null, 0.2],
      ['Bir daha vuruyorum. Hata gelmedi!', null, 0.2],
    ], i: [...BAS('@0:vurayım', VUR), SOH('@1:kırmızı'), ...BAS('@1:script', 'panelAc', 'bolum/scripts', 'kayit/parasut'), ['@2:soruyorum', 'ekle', 2, '    if (!c.getSubject().isPlayer()) return;\n'], ['@2!', 'panelkapat'], ...BAS('@3:vuruyorum', VUR), SOH('@3:hata'), ['@3:gelmedi', 'kutla', 'oyun']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Vurulan oyuncuysa ve kalkanı kaldıysa vuruşu iptal et, kalkanı bir azalt, kalanı ekranda göster.',
      'Çalıştırınca kalkan açılır. Dört kez zombi vursun, bir kez de sen vur.',
    ], i: [['@0:vurulan', 'isaret', '1:function saldiri(c)'], GOR('@0:kalanı'), ['@1:kalkan', 'fare', '8:kalkan'], ['@1:zombi', 'fare', 'panel:' + SLD], ['@1:sen', 'fare', 'panel:' + VUR]]},
    // ---- 4: kaybolan hasar ----
    {ad: 'gri', bolum: 'Kaybolan hasar', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Alevli bir kılıcım var. Her vuruşa üç de ateş ekliyor. Vuruyorum.',
      ['Kılıç beşe yakın vurdu, ateş ise gri bir yazıyla geldi. Sayılmadı! Üstelik hata da yok, sessizce kayboldu.', null, 0.3],
    ], i: [CAL('@0:kılıcım'), ['@0:üç', 'fare', '8:v.damageAs'], ...BAS('@0:vuruyorum', VUR), OY_('@1:kılıç'), ...BAS('@1:ateş', VUR), ...BAS('@1:sayılmadı', VUR), ['@1:sessizce', 'fare', '8:v.damageAs']]},
    {ad: 'fanus', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Yeni vurulan varlık, yarım saniyeliğine cam bir fanusa girer. Buna dokunulmazlık denir.',
      'O sırada gelen eşit ya da küçük hasar camdan seker. Büyüğün de yalnız farkı geçer.',
      'Cam on tick sonra kalkar. On birincide vurursan, üç de işler.',
    ], perde: {gorsel: [
      OYUN(250, 40, 980, 700, 'Cam fanus', {bak: [[0, 0.5, 0.9, 0, 4, 1.9]], canlilar: [{tur: 'zombie', ad: 'Zombi', x: 0.5, z: 5.5, yon: 180}],
        ek: [[0, BOS], ['@0:cam', [...D3B('stained_glass', -1, 64, 4, 1, 66, 4, 3), ...D3B('stained_glass', -1, 64, 5, -1, 66, 6, 3), ...D3B('stained_glass', 1, 64, 5, 1, 66, 6, 3), ...D3B('stained_glass', -1, 67, 4, 1, 67, 6, 3)]], ['@2:kalkar', D3B('air', -1, 64, 4, 1, 67, 6)]],
        parcacik: [TOP('@0:vurulan', 0.5, 65.2, 5, 24, 0.35, 'crit'), ...['@1:küçük', '@1:hasar'].flatMap((z) => [TOP(z, 0.5, 65.4, 3.4, 16, 0.12), TOP(ZA(z, 8), 0.5, 65.4, 3.8, 24, 0.4, 'cloud')]), TOP('@1:büyüğün', 0.5, 65.4, 3.2, 40, 0.3), TOP('@1:farkı', 0.5, 65.3, 4.9, 12, 0.15, 'lava'), TOP('@2:vurursan', 0.5, 65.4, 4, 18, 0.15), TOP('@2:işler', 0.5, 65.3, 5, 26, 0.35, 'lava')]}),
      KUTU(1280, 190, 370, 'tick', 'mavi', '@0:cam', [['@0:cam', '0'], ['@1', '3'], ['@1:hasar', '5'], ['@1:büyüğün', '7'], ['@2:on', '10'], ['@2:birincide', '11']]),
      ...ALTI([['Vuruldu, cam fanus indi', 'mavi', '@0:cam', '@0:buna'], ['Adı: dokunulmazlık süresi', 'mavi', '@0:buna', '@1'], ['Eşit ve küçük hasar seker', 'pembe', '@1', '@1:büyüğün'], ['8 gelse, yalnız farkı 3 geçer', 'sari', '@1:büyüğün', '@2'], ['11 tick bekledi, işledi', 'yesil', '@2']], 800, 124),
    ]}},
    {ad: 'yumruk', gosteri: true, adim: 4, kod: D4, ortam: OYUM, duzen: 'esit', on: 0.5, art: 1, c: [
      'Kılıcı bırakıp iki yumruk atıyorum. Sağ dört, sol dört. İkincisi sayılmadı.',
      ['Sol yumruğu beş tick sonraya alıyorum. Yine gri, erken davrandım.', null, 0.2],
      ['On bir yapıyorum. İkisi de işledi!', null, 0.2],
    ], i: [CAL('@0:atıyorum'), OY_('@0:ikincisi'), ['@1:sol', 'degistir', 7, 'v.damageAs(p, 4);', SONRA('v.damageAs(p, 4);').map((x, i) => (i ? '    ' + x : x)).join('\n').replace('11', '5')], CAL('@1:alıyorum'), OY_('@1:gri'), ['@2:on', 'degistir', 7, '5', '11'], CAL('@2:yapıyorum'), OY_('@2:ikisi'), ['@2:işledi', 'kutla', 'oyun']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Kılıcın ateşi on bir tick sonra yaksın.',
      'Çalıştır, zombiye bir kez vur, sonra elini çekip bekle. Garip bir şey göreceksin.',
    ], i: [['@0:ateşi', 'fare', '8:v.damageAs'], ['@0:ateşi', 'isaret', '8:v.damageAs(p, 3);'], ['@1:zombiye', 'fare', 'panel:' + VUR], OY_('@1:bekle')]},
    {ad: 'soru', soru: 5, duzen: 'soru', c: ['Kısa bir soru. Kılıç beş, ateş üç, ikisi aynı anda geldi. Zombinin canından yalnız beş gitti. Üçe ne oldu?']},
    // ---- 6: kendini tetikleyen ----
    {ad: 'zincir', bolum: 'Kendine cevap veren hasar', gosteri: true, adim: 6, kod: B6, ortam: O6, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Şimdi o garip şeye bakalım. Zombiye bir kez vuruyorum ve elimi çekiyorum.',
      ['Ateş yaktı. Bir daha yaktı. Bir daha! Vuran yok, ama zombi durmadan yanıyor.', null, 0.4],
    ], i: [CAL('@0:garip'), ...BAS('@0:vuruyorum', VUR), OY_('@1:ateş')]},
    {ad: 'yanki', gosteri: true, adim: 6, kod: B6, ortam: O6, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Dağa karşı bağırdın, heey! Dağdan bir ses geldi, heey! Biri var sandın, ona da cevap verdin.',
      'Akşama kadar bağırıştınız. Oysa duyduğun, kendi yankındı.',
      'Ateş hasarı da bir hasardır, olay onu da duyar. Çare, kendi sesini tanımak. Bu benim, buna cevap verme.',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 700, 'Dağın karşısında', {bak: [[0, 1.2, -0.4, 14, 4, 2.2]], canlilar: [{tur: 'player', ad: 'Sen', x: 3.4, z: 5.6, yon: -80, salla: ['@0:heey', '@0:cevap', '@1:bağırıştınız', '@2:tanımak']}],
        ek: [[0, [...BOS, ...D3B('stone', -9, 64, 6, -6, 72, 12), ...D3B('stone', -5, 64, 7, -4, 69, 12), ...D3B('stone', -3, 64, 8, -3, 66, 12), ...D3B('snow', -9, 73, 6, -6, 73, 12)]]],
        parcacik: [['@0:heey', 1], ['@0:ses', -1], ['@0:cevap', 1], ['@1', -1], ['@1:kadar', 1], ['@1:oysa', -1], ['@2', -1], ['@2:tanımak', -1]].flatMap(([z, y]) => Array.from({length: 6}, (_, i) => TOP(ZA(z, i * 4), y > 0 ? 2.6 - i * 0.9 : -1.9 + i * 0.9, 66 + (i % 2) * 0.3, 6, 5, 0.12, 'note')))}),
      ...ALTI([['Heey!', 'mavi', '@0:heey', '@0:dağdan'], ['...heey!', 'mor', '@0:dağdan', '@0:biri'], ['Heey! Kim var orada?', 'mavi', '@0:biri', '@1'], ['Kendi yankın', 'pembe', '@1', '@2'], ['Bu benim sesim', 'yesil', '@2']], 800, 150),
    ]}},
    {ad: 'diken', gosteri: true, adim: 6, kod: D6, ortam: ODIK, duzen: 'esit', on: 0.5, art: 0.8, c: [
      'Dikenli bir zırh giydim. Bana vurana, yarım saniye sonra diken batıyor. Zombi vursun.',
      ['Ona battı, bana battı, yine ona battı. Tenis maçına döndü!', null, 0.4],
    ], i: [CAL('@0:zırh'), ...BAS('@0:zombi', SLD), OY_('@1:ona')]},
    {ad: 'diken2', gosteri: true, adim: 6, kod: D6, ortam: {...ODIK, sira: 2}, duzen: 'esit', on: 0.3, art: 1, c: [
      'Tepeye bir kutu koyuyorum, adı benim. Diken batarken true olacak, bitince false.',
      ['Olay önce kutuya bakıyor. Hasar benimse susuyor.', 'Olay ilk iş kutuya bakıyor. Hasar benimse susuyor.', 0.1],
      'finally, vuruş hata verse bile çalışır. Kutu true kalmaz.',
      ['Bir daha vursun. Diken bir kez battı, maç bitti!', null, 0.3],
    ], i: [['@0:tepeye', 'kod', D6B], ['@0:kutu', 'isaret', '1:var benim = false;', '@0:diken'], ['@0:true', 'isaret', '12:benim = true;', '@0:bitince'], ['@0:false', 'isaret', '20:benim = false;', '@1'], ['@1:kutuya', 'isaret', '8:benim', '@2'], ['@1:benimse', 'fare', '8:return'], ['@2', 'isaret', '18:finally', '@2!'], CAL('@2!'), ...BAS('@3:vursun', SLD), OY_('@3:diken'), ['@3:bitti', 'kutla', 'oyun']]},
    {ad: 'dokun', bolum: 'Küçük bir soru', gosteri: true, adim: 6, kod: DOKUN, ortam: O6, duzen: 'kod', c: ['Küçük bir soru. Bu kılıç ilk zombiyi yakıp öldürdü, sonra bir daha hiç ateş çıkarmadı. Kilidi takılı bırakan satır hangisi? Üstüne dokun.'], i: [['@0', 'fare', '3:function']],
      dokun: {dogru: ['8:if (v.getHp() <= 0) return;'], yakin: ['5:kilit = true;', '10:kilit = false;', '1:var kilit'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Tepede kilit kutusu hazır. Ateş yakarken true olsun, bitince false. Kutu true iken fonksiyon hiçbir şey yapmasın.',
      'Çalıştır, bir kez vur, sonra beş saniye geç. Yalnız iki sayı çıksın.',
    ], i: [['@0:tepede', 'isaret', '1:var kilit = false;', '@0:ateş'], ['@0:ateş', 'isaret', '12:v.damageAs(p, 3);', '@0:kutu'], ['@0:fonksiyon', 'isaret', '8:if (!p'], ['@1:vur', 'fare', 'panel:' + VUR], ['@1:beş', 'fare', 'panel:' + GEC]]},
    // ---- 7: arkadan vuruş ----
    {ad: 'zarf', bolum: 'Zor hali: arkadan vuruş', gosteri: true, adim: 7, kod: B7, ortam: O7, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Postacı sana mühürlü bir zarf getirdi, içinde beş yazıyor. Açıp on yapamazsın, Mappet buna izin vermez.',
      'Ama zarfı geri çevirebilirsin. Yerine kendi zarfını verirsin, içine de on yazarsın.',
    ], perde: {gorsel: [
      OYUN(250, 40, 980, 700, 'Kapının önü', {bak: ON, canlilar: [{tur: 'villager', ad: 'Postacı', x: 0.5, z: 5.2, yon: 180, el: 'paper', bit: '@1:geri', yol: [[0, 4.5, 8], ['@0:mühürlü', 0.5, 5]], salla: ['@0:getirdi']}, {tur: 'villager', ad: 'Postacı', x: 0.5, z: 5, yon: 0, bas: '@1:geri', el: 'paper', yol: [['@1:geri', 0.5, 5], ['@1:kendi', -4.5, 10]]}, {tur: 'player', ad: 'Sen', x: 0.5, z: 5, yon: 0, bas: '@1:kendi', el: 'paper', salla: ['@1:verirsin', '@1:yazarsın']}],
        ek: [[0, BOS]], parcacik: [TOP('@0:yapamazsın', 0.5, 66, 4.4, 10, 0.4, 'angryVillager'), TOP('@1:geri', 0.5, 65.5, 4.4, 14, 0.3, 'cloud'), TOP('@1:yazarsın', 0.5, 65.6, 4.6, 14, 0.4, 'crit')]}),
      KUTU(1280, 190, 370, 'zarf', 'turuncu', 4, [['@0:beş', '5'], ['@1:on', '10']]),
      ...ALTI([['Mühürlü zarf: içinde 5 yazıyor', 'turuncu', 8, '@0:açıp'], ['Açıp değiştiremezsin', 'pembe', '@0:açıp', '@1']], 800, 124), KART(360, 800, 1200, 'c.cancel();', 'mavi', '@1', '@1:yerine', 90), KART(360, 800, 1200, 'v.damageAs(p, 10);', 'yesil', '@1:yerine', undefined, 90),
    ]}},
    {ad: 'katlan', gosteri: true, adim: 7, kod: D7, ortam: OKAT, duzen: 'esit', on: 0.5, art: 1, c: [
      'Burada her vuruş iki kat olsun istedim. İptal ediyor, iki katını veriyor. Kilit koymadım, vuruyorum.',
      ['Tek vuruşta yok oldu! Beş, on, yirmi, kırk. Verdiğim her hasar yeniden ikiye katlandı.', null, 0.2],
      ['Kilidi koydum. Bir daha vuruyorum. Bu kez on, orada durdu.', null, 0.3],
    ], i: [CAL('@0:burada'), ['@0:iptal', 'fare', '8:c.cancel'], ['@0:iki#2', 'fare', '9:v.damageAs'], ...BAS('@0:vuruyorum', VUR), OY_('@1:tek'), ['@1!', 'kod', D7B], ['@2', 'isaret', '11:kilit = true;', '@2:orada'], CAL('@2:bir'), ...BAS('@2:vuruyorum', VUR), OY_('@2:orada')]},
    {ad: 'oklar', gosteri: true, adim: 7, kod: B7, ortam: O7, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Peki arkadan olduğumu nasıl anlarım? Arkasındaysam, ikimiz de aynı yöne bakıyoruzdur.',
      'İki bakışı eksen eksen çarpıp topla. Aynı yönde bir çıkar, biri yana dönmüşse sıfır, yüz yüzeyse eksi bir.',
    ], perde: {gorsel: [
      OYUN(310, 40, 1300, 720, 'İkisi de aynı yöne bakıyor', {gizle: '@1', bak: YAN, canlilar: BAKIS(0, '@0:arkasındaysam'), ek: [[0, BOS], ['@0:aynı', OKLAR(0)]]}), B(0, 1920, 810, 'Aynı yöne bakıyoruz', 130, 'yesil', '@0:aynı', '@1'),
      KART(360, 30, 1200, 'a.x * b.x + a.z * b.z', 'mavi', '@1', undefined, 72),
      ...UCLU([['Aynı yön', '1', '@1:bir', 0], ['Yana dönük', '0', '@1:sıfır', -90], ['Yüz yüze', '-1', '@1:eksi', 180]].map(([ad, n, an, y]) => [ad, n, an, {bak: YAN, goster: '@1', canlilar: BAKIS(y), ek: [[0, [...BOS, ...OKLAR(y)]]]}]), 230).map((g) => (g.t === 'buyuk' ? {...g, y: 800, punto: 170, r: g.x < 200 ? 'yesil' : g.x < 800 ? 'sari' : 'pembe'} : g)),
    ]}},
    {ad: 'olc', gosteri: true, adim: 7, kod: D7S, ortam: OSAY, duzen: 'esit', on: 0.5, art: 1, c: [
      'Ölçelim. Dalgın sırtını dönmüş, toplam bir. Nöbetçi bana bakıyor, eksi bir.',
      ['Yana dönüp yine ölçüyorum. İkisi de sıfır. Demek toplam yarımdan büyükse, arkadayım.', null, 0.2],
    ], i: [CAL('@0:ölçelim'), SOH('@0:dalgın'), ...BAS('@1:yana', 'bak/90/4'), CAL('@1:ölçüyorum'), SOH('@1:ikisi'), ['@1:toplam', 'fare', '6:return a.x']]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. Arkadan fonksiyonu, bu toplam sıfır buçuktan büyükse true versin.',
      'Saldırı fonksiyonu kilide ve arkadan mı diye baksın. Vuruşu iptal etsin, kilitleyip iki katını versin, ekrana arkadan yazsın.',
      'Sonra iki zombiye de birer kez vur.',
    ], i: [['@0:arkadan', 'isaret', '8:function arkadan(v, p)', '@1'], GOR('@0:sıfır'), ['@1', 'isaret', '3:function saldiri(c)'], GOR('@1:ekrana'), ['@2:iki', 'fare', 'panel:' + NOB], ['@2:birer', 'fare', 'panel:' + DAL]]},
    // ---- Kendi oyununda ----
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi dünyana geç. Kalkanı saldırıya uğradı olayına bağla, hayatta kalma modunda bir zombiye vurdur.',
      'Zombi kendi kendine ölüyorsa kilit eksiktir. Yaptıkça işaretle.',
    ], i: [['@0:kalkanı', 'fare', 'madde-0'], ['@0:hayatta', 'fare', 'madde-1'], ['@1:zombi', 'fare', 'madde-3'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kod: C7, ortam: O7, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Birinci kapıda iptal, hiç olmamış demektir. İkincisinde yalnız can gitmez.',
      'Olay her varlık için çalışır. Vurulan oyuncu mu, vuran var mı, ikisini de sor.',
      'Ek hasarı on bir tick sonraya bırak.',
      'Hasar olayında hasar veriyorsan, kilidini de koy.',
    ], perde: {gorsel: OZET([['1. kapı: vuruş. 2. kapı: can.', '@0:birinci'], ['Kim vuruldu, kim vurdu? Sor.', '@1:vurulan'], ['Ek hasar: 11 tick sonra', '@2'], ['Hasar veren olaya kilit', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Ateş topun var, kalkanın var, kılıcın var. Eline sağlık! Sıradaki derste hepsini klavyenin tuşlarına bağlayacaksın.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false, kod: {gozcu: GOZCU},
      kilavuz: [
        {ad: 'k-panel', bitti: [{acik: true}, {kod: AT + FS + '.*' + DM + FH}, {kod: DM + FH + '.*' + AT + FS}]}, {ad: 'k1-ayar', bitti: [{panel: 'kayit/entity_attacked'}, {panel: 'blok+'}, {panel: 'alan/ad'}]},
        {ad: 'k1-saldiri', bitti: [{panel: 'tetik/entity_attacked'}, {panel: 'blok+'}, {panel: 'alan/ad'}, {kod: AT + FS}]}, {ad: 'k1-tetik', bitti: [{panel: 'blok+'}, {panel: 'alan/ad'}, {kod: AT + FS}]}, {ad: 'k1-ekle', bitti: [{panel: 'alan/ad'}, {kod: '"entity_attacked":\\[\\{'}]}, {ad: 'k1-ad', bitti: {kod: AT + '"ad":"gozcu"'}}, {ad: 'k1-fonk', bitti: {kod: AT + FS}},
        {ad: 'k1-hasar', bitti: [{panel: 'tetik/entity_damaged'}, {kod: '"entity_damaged":\\[\\{'}]}, {ad: 'k1-hasar2', bitti: {kod: DM + FH}},
      ],
      durum: [
        {kod: '"tur":"script"[^}]*"ad":""', ad: 's1-secilmedi'}, {kod: AT + FH + '.*' + DM + FS + '|' + DM + FS + '.*' + AT + FH, ad: 's1-ters'}, {kod: '"entity_[a-z]+":\\[[^\\]]*"fonksiyon":"(?:saldiri|hasar)"[^\\]]*"fonksiyon":"(?:saldiri|hasar)"', ad: 's1-ikisi'}, {kod: AT + FS + '.*' + DM + FS + '|' + DM + FS + '.*' + AT + FS, ad: 's1-ayni'},
        {neden: 'scriptinde', kod: '"fonksiyon":"[^"]*[ıİ]', ad: 's1-harf'}, {neden: 'scriptinde', kod: '"fonksiyon":""', ad: 's1-main'}, {neden: 'scriptinde', ad: 's1-fonk'}, {kod: AT + FH, ad: 's1-yerhasar'}, {kod: DM + FS, ad: 's1-yersaldiri'},
        {kod: '"settings":\\{(?:.*,)?"(?!entity_attacked|entity_damaged)[a-z]+_[a-z_]+":\\[\\{', ad: 's1-olay'}, {kod: AT + FS, ad: 's1-ikinci', iyi: true}, {kod: DM + FH, ad: 's1-birinci', iyi: true},
      ],
    },
    2: {dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], tasi: {0: 's2-ham', 1: 's2-gecen', 2: 's2-savrulma', 3: 's2-can', 4: 's2-yaratici', 5: 's2-esit'}},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-bos'},
      durum: [
        {kod: 'function saldiri\\(c\\)\\s*\\{\\s*\\}', ad: 's3-bos', yer: '~function saldiri'}, {hata: null, kod: 'p\\.cancel', ad: 's3-kimin', yer: '~p.cancel'}, {kod: 'c\\.cancel(?!\\s*\\()', ad: 's3-parantez', yer: '~c.cancel'}, {neden: 'satırda hata', yok: 'isPlayer', ad: 's3-defter', yer: '~getStates'}, {neden: 'satırda hata', kod: 'getStates[\\s\\S]*isPlayer', ad: 's3-gec', yer: '~isPlayer'}, {kod: 'if\\s*\\(\\s*p\\.isPlayer\\(\\)\\s*\\)\\s*return', ad: 's3-ters', yer: '~isPlayer'}, {neden: 'satırda hata', ad: 's3-icerde'},
        {kod: 'p\\s*=\\s*c\\.getObject', ad: 's3-nesne', yer: '~getObject'}, {kod: 'if\\s*\\(\\s*(?:kalkan|p\\.getStates\\(\\)\\.getNumber\\("kalkan"\\))\\s*>=?\\s*[01]\\s*\\)\\s*return', ad: 's3-kosul', yer: '~return;'}, {kod: 'getNumber\\("(?!kalkan")', ad: 's3-anahtar', yer: '~getNumber'},
        {neden: 'defterde -', ad: 's3-eksi', yer: '~setNumber("kalkan", kalkan'}, {neden: 'Kalkan açıkken', yok: 'cancel', ad: 's3-iptal', yer: '~setNumber("kalkan", kalkan'}, {neden: 'Dördüncü vuruş', yok: 'kalkan\\s*(?:<|>|===?|!)|!\\s*kalkan', kod: 'setNumber\\("kalkan",\\s*kalkan\\s*-|\\.add\\("kalkan"', ad: 's3-eksi', yer: '~setNumber("kalkan", kalkan'}, {neden: 'Dördüncü vuruş', yok: 'kalkan\\s*(?:<|>|===?|!)|!\\s*kalkan', ad: 's3-sonsuz', yer: '~cancel'}, {neden: 'defterde 3 yazıyor', kod: 'kalkan\\s*(?:=\\s*kalkan\\s*-|--|-=)', ad: 's3-kutu', yer: '~kalkan ='}, {neden: 'defterde 3 yazıyor', ad: 's3-saymadi', yer: '~cancel'},
        {neden: 'Kalkan açıkken', ad: 's3-girdi', yer: '~cancel'}, {neden: 'ekranda kalan', kod: 'p\\.send\\s*\\(', ad: 's3-sohbet', yer: '~p.send'}, {neden: 'ekranda kalan', kod: 'function saldiri[\\s\\S]*\\+\\s*kalkan\\s*-\\s*1\\s*\\)[\\s\\S]*function main', ad: 's3-nan', yer: '~+ kalkan - 1'}, {neden: 'ekranda kalan', kod: 'function saldiri[\\s\\S]*sendActionBar[\\s\\S]*function main', ad: 's3-eski', yer: '~sendActionBar'}, {neden: 'ekranda kalan', ad: 's3-yazi', yer: '~setNumber("kalkan", kalkan'},
        {neden: 'Üç vuruştan sonra', ad: 's3-azalt', yer: '~setNumber("kalkan", kalkan'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos'},
      durum: [
        {kod: 'isPlayer\\(\\)\\) return;\\s*v\\.damageAs\\(p, 3\\);', ad: 's4-bos', yer: '~v.damageAs'}, {hata: null, kod: 'setTimeout', ad: 's4-timeout', yer: '~setTimeout'}, {hata: null, kod: '(?:^|[^.\\w])scheduleScript', ad: 's4-kimin', yer: '~scheduleScript'}, {hata: null, kod: 'scheduleScript\\s*\\(\\s*\\d+\\s*,\\s*v\\.damage', ad: 's4-cagri', yer: '~scheduleScript'}, {neden: 'satırda hata', ad: 's4-icerde'},
        {kod: 'p\\.damageAs\\s*\\(\\s*v', ad: 's4-ters', yer: '~p.damageAs'}, {kod: 'scheduleScript', yok: 'damage(?:As)?\\s*\\(', ad: 's4-yok', yer: '~scheduleScript'}, {neden: 'sayılmadı', kod: 'scheduleScript\\s*\\(\\s*\\d\\s*,', ad: 's4-erken', yer: '~scheduleScript'}, {neden: 'sayılmadı', kod: 'scheduleScript\\s*\\(\\s*\\d\\d', ad: 's4-gec', yer: '~scheduleScript'},
        {neden: 'sayılmadı', yok: 'scheduleScript', ad: 's4-sekti', yer: '~damageAs'}, {neden: '3 civarı|İlk anda', yok: 'scheduleScript', ad: 's4-buyuk', yer: '~damageAs'}, {neden: '3 civarı', ad: 's4-uc', yer: '~damageAs'},
      ],
    },
    5: {soru: ['s5-zirh', 's5-dogru', 's5-engel'], ipucu: ['s5-ipucu']},
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos'},
      durum: [
        {yok: 'kilit\\s*===?\\s*true|kilit\\s*=\\s*true|if[^\\n]*kilit|damageType', neden: 'yeniden tetikliyor', ad: 's6-bos', yer: '~v.damageAs'}, {neden: 'satırda hata', ad: 's4-icerde'}, {kod: '[^=!]\\bkilit\\s*===?\\s*(?:true|false)\\s*;', ad: 's6-esit', yer: '~kilit =='}, {kod: 'function hasar[\\s\\S]*var\\s+kilit', ad: 's6-icerde', yer: '~    var kilit'}, {kod: 'if\\s*\\(\\s*!\\s*kilit', ad: 's6-ters', yer: '~!kilit'}, {kod: 'kilit\\s*&&', ad: 's6-ve', yer: '~kilit &&'},
        {neden: 'yeniden tetikliyor', yok: 'if\\s*\\([^\\n]*kilit', ad: 's6-bakmadi', yer: '~if (!p'}, {neden: 'yeniden tetikliyor', yok: 'kilit\\s*=\\s*true', ad: 's6-yakmadi', yer: '~v.damageAs'}, {neden: 'yeniden tetikliyor', kod: 'kilit\\s*=\\s*true[\\s\\S]*kilit\\s*=\\s*false[\\s\\S]*scheduleScript|scheduleScript[\\s\\S]*\\}\\);[\\s\\S]*kilit\\s*=\\s*false', ad: 's6-disarida', yer: '~kilit = true'}, {neden: 'yeniden tetikliyor', kod: 'damageAs[\\s\\S]*kilit\\s*=\\s*true', ad: 's6-sonra', yer: '~kilit = true'},
        {neden: 'yeniden tetikliyor', ad: 's6-acik', yer: '~v.damageAs'}, {neden: 'hiç gelmedi', ad: 's6-gelmedi', yer: '~v.damageAs'}, {neden: 'Kilit açılmamış', ad: 's6-acmadi', yer: '~kilit = true'},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-bos'},
      durum: [
        {kod: 'saldiri\\(c\\)\\s*\\{\\s*\\}\\s*function arkadan\\(v, p\\)\\s*\\{\\s*\\}', ad: 's7-bos', yer: '~function arkadan'}, {hata: null, kod: 'v\\.sendActionBar', ad: 's7-kime', yer: '~v.sendActionBar'}, {kod: 'setValue\\s*\\(', ad: 's7-deger', yer: '~setValue'}, {neden: 'satırda hata', ad: 's4-icerde'}, {kod: 'function arkadan\\(v, p\\)\\s*\\{\\s*\\}', ad: 's7-arkadanbos', yer: '~function arkadan'}, {kod: 'function saldiri\\(c\\)\\s*\\{\\s*\\}', ad: 's7-saldiribos', yer: '~function saldiri', iyi: true}, {kod: 'function arkadan(?:(?!function main)(?!return)[\\s\\S])*function main', ad: 's7-donmedi', yer: '~a.x * b.x'}, {kod: 'p\\.damageAs\\s*\\(', ad: 's7-kendine', yer: '~p.damageAs'},
        {neden: 'yeniden tetikledi', ad: 's7-kilitsiz', yer: '~if (!p'}, {neden: 'Sana bakan', kod: 'Math\\.abs', ad: 's7-mutlak', yer: '~Math.abs'}, {neden: 'Sana bakan', ad: 's7-ters', yer: '~a.x * b.x'}, {neden: 'iptal edilmedi', kod: 'arkadan\\(v, p\\)\\)', yok: 'cancel', ad: 's7-iptalsiz', yer: '~kilit = true'},
        {neden: 'can gitti. 10 olmalı', kod: 'damageAs', ad: 's7-kat', yer: '~damageAs'}, {neden: 'can gitti. 10 olmalı', ad: 's7-vermedi', yer: '~cancel'}, {neden: 'batıya|yana bakıyordu', yok: 'a\\.x[\\s\\S]*a\\.z|a\\.z[\\s\\S]*a\\.x', ad: 's7-eksen', yer: '~return a.'}, {neden: 'üçüncü vuruş', kod: 'kilit\\s*=\\s*true', yok: 'kilit\\s*=\\s*false\\s*;[\\s\\S]*kilit\\s*=\\s*false', ad: 's7-acilmadi', yer: '~kilit = true'}, {neden: 'batıya|üçüncü vuruş', ad: 's7-dar', yer: '~return a.x'}, {neden: '65 derece|yana bakıyordu', ad: 's7-esik', yer: '~return a.x'},
        {neden: 'ekranda', ad: 's7-yazi', yer: '~damageAs'},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Zombi ölünce fonksiyon burada çıkıyor, kilit true kalıyor. finally içine yazsaydık, bu dönüşte bile false olurdu.'], i: [['@0:burada', 'isaret', '8:if (v.getHp() <= 0) return;']]},
    'dokun-yakin': {c: ['Bu satır işini doğru yapıyor. Zombi ölünce, son satıra hiç varılmıyor. Yolu kesen hangisi?'], i: [['@0:son', 'odak', [5, 6, 7, 8, 9, 10]]]},
    'dokun-uzak': {c: ['Orası değil. Yak fonksiyonuna bak. Kilit true oluyor, ama false satırına her zaman varılıyor mu?'], i: [['@0:fonksiyonuna', 'odak', [5, 6, 7, 8, 9, 10]]]},
    // ---- 1. Bağlama ----
    'k-panel': {c: ['Oyunun altındaki düğmeyle paneli aç.'], i: IS('@0:düğmeyle', 'panelAc')},
    'k1-ayar': {c: ['Soldaki listeden sunucu ayarları bölümünü aç.'], i: IS('@0:sunucu', 'bolum/settings')},
    'k1-saldiri': {c: ['Olayların arasından saldırıya uğradı satırını seç.'], i: IS('@0:saldırıya', 'kayit/entity_attacked')},
    'k1-tetik': {c: ['Şimdi tetikleyicileri düzenle düğmesine bas.'], i: IS('@0:tetikleyicileri', 'tetik/entity_attacked')},
    'k1-ekle': {c: ['Listeye bir script tetikleyicisi ekle.'], i: [...IS('@0:ekle', 'blok+'), ['@0:ekle', 'fare', 'panel:tur/script']]},
    'k1-ad': {c: ['Script kutusundan gözcüyü seç.'], i: IS('@0:kutusundan', 'alan/ad')},
    'k1-fonk': {c: ['Fonksiyon kutusuna, Türkçe harf olmadan, saldiri yaz. Sonra tamam de.'].map((x) => [x, x.replace('saldiri', 'saldırı')]), i: IS('@0:kutusuna', 'alan/fonksiyon')},
    'k1-hasar': {c: ['Birinci kapı tamam. Şimdi hasar aldı olayını seç.'], i: IS('@0:hasar', 'kayit/entity_damaged')},
    'k1-hasar2': {c: ['Ona da gözcü scriptini ekle, bu kez fonksiyonu hasar olsun.'], i: [...IS('@0:ekle', 'tetik/entity_damaged'), ['@0:fonksiyonu', 'fare', 'panel:alan/fonksiyon']]},
    's1-dogru': {c: ['İki kapı da çalışıyor! Zombi dört vuruyor, zırhtan bir virgül dokuz geçiyor.', ['Düşünce sayı değişmiyor, zırh düşmeye karışmaz. Vuran da yok yazıyor.', null, 0.4]], i: [['@0', 'panelkapat'], ...BAS('@0:zombi', SLD), SOH('@0:zırhtan'), ...BAS('@1', DUSB), SOH('@1:zırh')]},
    's1-secilmedi': {c: ['Tetikleyici eklendi, ama içi boş. Onu aç, script kutusundan gözcüyü seç.'], i: [['@0:onu', 'fare', 'panel:blok/0'], ['@0:script', 'fare', 'panel:alan/ad']]},
    's1-ters': {c: ['İkisi yer değiştirmiş. Saldırıya uğradı olayına saldiri, hasar aldı olayına hasar yaz.'].map((x) => [x, x.replace('saldiri,', 'saldırı,')]), i: IS('@0:saldırıya', 'kayit/entity_attacked')},
    's1-ikisi': {c: ['İki fonksiyon da aynı kapıda duruyor. Birini oradan kaldır, öteki olaya taşı.'], i: [['@0:kapıda', 'fare', 'panel:bolum/settings'], ['@0:öteki', 'fare', 'panel:kayit/entity_attacked']]},
    's1-ayni': {c: ['İki kapıya da aynı fonksiyonu bağladın. Hasar aldı olayındaki, hasar olsun.'], i: IS('@0:hasar', 'kayit/entity_damaged')},
    's1-harf': {c: ['Fonksiyon adında Türkçe harf olmaz. Scriptte noktalı i ile yazılı, aynısını yaz.'], i: [['@0:aynısını', 'fare', 'panel:alan/fonksiyon']]},
    's1-main': {c: ['Fonksiyon kutusu boş kalınca main aranır, bu scriptte ise main yok. Fonksiyonun adını elinle yaz.'], i: [['@0:adını', 'fare', 'panel:alan/fonksiyon']]},
    's1-fonk': {c: ['Bu adda bir fonksiyon yok. Scriptte iki ad var, saldiri ve hasar. Birebir aynısını yaz.'].map((x) => [x, x.replace('saldiri', 'saldırı')]), i: [['@0:birebir', 'fare', 'panel:alan/fonksiyon']]},
    's1-yerhasar': {c: ['Birinci kapıya hasar fonksiyonunu koydun. Orası saldırının yeri, hasar ikinci kapıya gidecek.'], i: IS('@0:ikinci', 'kayit/entity_damaged')},
    's1-yersaldiri': {c: ['İkinci kapıya saldırı fonksiyonunu koydun. Orası hasarın yeri, saldırı birinci kapıya gidecek.'], i: IS('@0:birinci', 'kayit/entity_attacked')},
    's1-olay': {c: ['Bu başka bir olay, vuruşta çalışmaz. Varlık diye başlayanlara bak. Biri saldırıya uğradı, biri hasar aldı.'], i: IS('@0:varlık', 'kayit/entity_attacked')},
    's1-ikinci': {c: ['Birinci kapı hazır! Şimdi aynısını hasar aldı olayına yap, fonksiyonu hasar.'], i: IS('@0:hasar', 'kayit/entity_damaged')},
    's1-birinci': {c: ['İkinci kapı hazır! Kalan, saldırıya uğradı olayı. Fonksiyonu saldiri.'].map((x) => [x, x.replace('saldiri.', 'saldırı.')]), i: IS('@0:saldırıya', 'kayit/entity_attacked')},
    's1-goster': {gosteri: true, kurulum: KUR1, ortam: O1, duzen: 'esit', c: [
      ['Sunucu ayarlarında saldırıya uğradı olayına gözcüyü ekliyorum, fonksiyonu saldırı.', null, 0.2], ['Hasar aldı olayına da aynısı, fonksiyonu hasar.', null, 0.3], ['Zombi vursun. İşte iki sayı!', null, 0.3],
    ], i: [...BAS('@0', 'panelAc', 'bolum/settings', 'kayit/entity_attacked', 'tetik/entity_attacked', 'blok+', 'tur/script'), ['@0:gözcüyü', 'panelsec', 'alan/ad', 'gozcu'], ['@0:fonksiyonu', 'panelyaz', 'alan/fonksiyon', 'saldiri'], ...BAS('@0!', 'bitti'),
      ...BAS('@1', 'kayit/entity_damaged', 'tetik/entity_damaged', 'blok+', 'tur/script'), ['@1:aynısı', 'panelsec', 'alan/ad', 'gozcu'], ['@1:fonksiyonu', 'panelyaz', 'alan/fonksiyon', 'hasar'], ...BAS('@1!', 'bitti'), ['@2', 'panelkapat'], ...BAS('@2:vursun', SLD), SOH('@2:işte')]},
    // ---- 2. Hangi kapı ----
    's2-dogru': {c: ['Hepsi yerinde! Artık kapını bilerek seçersin. Hiç olmasın mı, yoksa yalnız can mı gitmesin?']},
    's2-ham': {c: ['Zırhtan önceki sayı bu. Zırh yolun neresindeydi, hangi kapı ondan önce geliyor?']},
    's2-gecen': {c: ['Sayı zırhtan geçmiş. O kapıya varana kadar zırh işini bitirmiş olmalı.']},
    's2-savrulma': {c: ['Zombiye iki kez vurmuştum. Birinde kımıldamamıştı bile. O hangi kapıydı?']},
    's2-can': {c: ['Zombi geriye uçmuştu ama canı gitmemişti. Bahçeyi geçmiş olan hangisiydi?']},
    's2-yaratici': {c: ['Yaratıcı mod sorusu iki kapının arasında soruluyor. Hangi kapı o sorudan önce çalışır?']},
    's2-esit': {c: ['Korunan varlıkta eşit vuruş yolda elenir. Öyleyse hangi kapıya hiç varamaz?']},
    's2-ipucu': {c: ['Konseri düşün. Bahçe kapısı her şeyden önce gelir, salon kapısı en sonda.']},
    's2-ipucu2': {c: ['Yolun sırası şöyle. Saldırıya uğradı, yaratıcı mod, koruma, zırh, hasar aldı, can.']},
    // ---- 3. Kalkan ----
    's3-icerde': {c: ['Vuruş gelince bir satır hata verdi. Kırmızı yazıda satırı yazıyor, oraya bak.'], i: [GOR('@0:kırmızı')]},
    's3-dogru': {c: ['Kalkanın çalışıyor! Bak, zombi dört kez vuruyor.', ['Üçü camdan yansıdı, dördüncüsü geçti. Zombi ise kalkansız.', null, 1]], i: [KUT, ...BAS('@0:zombi', SLD, SLD, SLD, SLD), OY_('@1:üçü')]},
    's3-bos': {c: ['Çalıştırınca kalkan üç oluyor, ama vuruş geldiğinde ona bakan yok. Saldırı fonksiyonunun içini doldur.'], i: [['@0:saldırı', 'isaret', '1:function saldiri(c)']]},
    's3-kimin': {c: ['İptal edilen oyuncu değil, olay. Emri c üzerinden ver.'].map((x) => [x, x.replace(' c ', ' ce ')]), i: YER('@0:emri')},
    's3-parantez': {c: ['İptal emrinin sonunda parantez yok, emir hiç çalışmadı. Sonuna aç kapa parantez koy.'], i: YER('@0:sonuna')},
    's3-defter': {c: ['Zombiye vurunca hata çıktı. Olay zombi için de çalışır, zombinin defteri yok. En başta oyuncu mu diye sor.'], i: YER('@0:zombinin')},
    's3-gec': {c: ['Doğru soruyu soruyorsun, ama geç. Deftere bakmadan önce oyuncu mu diye sor, o satırı yukarı al.'], i: YER('@0:satırı')},
    's3-ters': {c: ['Oyuncuysa çıkıyorsun, kalkan sana hiç çalışmıyor. Oyuncu değilse çık, başına ünlem koy.'], i: YER('@0:başına')},
    's3-nesne': {c: ['Bu kutuda vuran var, yani zombi. Kalkan vurulanındır, onu özneden al.'], i: YER('@0:vurulanındır')},
    's3-kosul': {c: ['Kalkan varken çıkıyorsun, tam tersi olsun. Sıfırsa ya da altındaysa çık.'], i: YER('@0:sıfırsa')},
    's3-anahtar': {c: ['Defterde bu adda bir satır yok, cevap hep sıfır geliyor. Alttaki fonksiyonla aynı adı yaz, kalkan, küçük harfle.'], i: YER('@0:aynı')},
    's3-eksi': {c: ['Kalkan bittiği hâlde azaltmaya devam ettin, borca girdi. İlk iş sor, sıfırsa çık, sonra azalt.'], i: YER('@0:azalt')},
    's3-iptal': {c: ['Kalkan azalıyor, ama vuruş yine de geçiyor. Azaltmadan önce olayı iptal et.'], i: YER('@0:azaltmadan')},
    's3-sonsuz': {c: ['Kalkan hiç bitmiyor, dördüncü vuruşu da yuttu. İptalden önce sor, kalkan sıfırsa çık.'], i: YER('@0:iptalden')},
    's3-kutu': {c: ['Kutudaki sayıyı azalttın, defterdeki ise hâlâ üç. Yeni sayıyı deftere de yaz.'], i: YER('@0:yeni')},
    's3-saymadi': {c: ['Vuruşlar duruyor, ama kalkan hiç azalmıyor. İptalden sonra deftere bir eksiğini yaz.'], i: YER('@0:iptalden')},
    's3-sohbet': {c: ['Kalanı sohbete yazdın. Görev ekranın altını istiyor, oraya yazan emri kullan.'], i: [...YER('@0:oraya'), GOR('@0:görev')]},
    's3-nan': {c: ['Yazıdan bir çıkarılmaz, ekranda sayı yerine tuhaf bir söz çıktı. Eksi bir kısmını parantez içine al.'], i: YER('@0:parantez')},
    's3-eski': {c: ['Yazı çıkıyor, ama sayı eski. İlk vuruştan sonra iki yazmalı, azalmış hâlini göster.'], i: YER('@0:azalmış')},
    's3-yazi': {c: ['Kalkan tam çalışıyor! Kalan tek şey, kaç vuruş kaldığını ekranın altına yazmak.'], i: YER('@0:kaç')},
    's3-azalt': {c: ['Üç vuruş sonunda defterde sıfır olmalı. Her vuruş bir jeton eksiltsin.'], i: YER('@0:her')},
    's3-girdi': {c: ['Kalkan açık, ama vuruş içeri girdi. İptal satırına gerçekten varılıyor mu, koşullarına bak.'], i: YER('@0:iptal')},
    's3-ipucu': {c: ['Paraşütle aynı sıra. Oyuncu mu, hakkı var mı, iptal et, azalt, yaz.'], i: [['@0:oyuncu', 'fare', '1:saldiri']]},
    's3-ipucu2': {c: ['Kalkan, oyuncunun defterinde duruyor. Alttaki fonksiyon onu nasıl yazıyor, bak. Okurken de aynı adı kullan.'], i: [['@0:alttaki', 'fare', '8:getStates']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, duzen: 'esit', c: [
      ['Vurulanı alıyorum. Oyuncu değilse çık.', null, 0.2], ['Kalkanı okuyorum. Kalmadıysa yine çık, vuruş işlesin.', null, 0.3], ['Vuruşu durdur, kalkanı bir azalt, kalanı yaz.', null, 0.3], ['Zombi vursun. Kalkan iki, bir, sıfır!', null, 0.3],
    ], i: [['@0:vurulanı', 'yaz', 3, '    ' + P], ['@0:oyuncu', 'ekle', 3, '\n    ' + OYUNCU], ['@1:kalkanı', 'ekle', 5, '\n    ' + KAL], ['@1:kalmadıysa', 'ekle', 7, '\n    ' + BITTI], ['@2:vuruşu', 'ekle', 9, '\n    ' + IPTAL], ['@2:kalkanı', 'ekle', 11, '    ' + AZALT], ['@2:kalanı', 'ekle', 12, '    ' + YAZ3], CAL('@3'), ...BAS('@3:iki', SLD, SLD, SLD), OY_('@3:sıfır')]},
    // ---- 4. Ek hasar ----
    's4-icerde': {c: ['Vuruş gelince bir satır hata verdi. Kırmızı yazıda satırı yazıyor, oraya bak.'], i: [GOR('@0:kırmızı')]},
    's4-dogru': {c: ['Bak, vuruyorum.', ['Önce kılıç, yarım saniye sonra ateş. İkisi de işledi!', 'İlk kılıç, yarım saniye sonra ateş. İkisi de işledi!', 0.4]], i: [KUT, ...BAS('@0:vuruyorum', VUR), OY_('@1:kılıç')]},
    's4-bos': {c: ['Ateş hâlâ kılıçla aynı anda geliyor, camdan sekti. Hasar satırını on bir tick sonraya al.'], i: [['@0:hasar', 'isaret', '8:v.damageAs(p, 3);']]},
    's4-timeout': {c: ['Bu emir internet sayfalarında var, Mappet onu tanımaz. Burada işi c ile zamanlarsın, süre de tick olur.'].map((x) => [x, x.replace(' c ', ' ce ')]), i: YER('@0:burada')},
    's4-kimin': {c: ['Zamanlayan emrin başı eksik kalmış. Başına c ve nokta koy.'].map((x) => [x, x.replace(' c ', ' ce ')]), i: YER('@0:başına')},
    's4-cagri': {c: ['Hasarı hemen verip sonucunu zamanlamışsın. İşi bir fonksiyonun içine koy, o zaman bekler.'], i: YER('@0:işi')},
    's4-ters': {c: ['Ateş sana döndü! Noktanın solunda hasarı yiyen durur, vuran parantezin içinde.'], i: YER('@0:noktanın')},
    's4-yok': {c: ['Zamanlanan işin içi boş. On bir tick sonra ne olacak? Hasar satırını içine koy.'], i: YER('@0:hasar')},
    's4-erken': {c: ['Cam daha kalkmadan vurdun, yine sekti. On bir tick bekle.'], i: YER('@0:on')},
    's4-gec': {c: ['Ateş çok geç geliyor, vuruşla ilgisi kalmadı. Süreyi on bir yap.'], i: YER('@0:süreyi')},
    's4-buyuk': {c: ['Sayıyı büyütünce yalnız farkı geçer, istediğin üç değil. Üç kalsın, ama on bir tick sonra gelsin.'], i: YER('@0:üç#2')},
    's4-sekti': {c: ['Bu sayı da kılıcın beşinden küçük, cam onu da sektirdi. Sayıyı değil, zamanı değiştir.'], i: YER('@0:zamanı')},
    's4-uc': {c: ['Zamanlama tamam! Ateşin sayısı ise üç olmalı.'], i: YER('@0:sayısı')},
    's4-ipucu': {c: ['Sol yumruğu nasıl beklettiğimi hatırla. Hasar satırı, zamanlanan bir fonksiyonun içine giriyor.'], i: [['@0:hasar', 'fare', '8:v.damageAs']]},
    's4-ipucu2': {c: ['İki parça gerekiyor. Süre on bir, sonra virgül, sonra içinde hasar satırı olan bir fonksiyon.'], i: [['@0:hasar', 'fare', '8:v.damageAs']]},
    's4-goster': {gosteri: true, kod: B4, ortam: O4, duzen: 'esit', c: [
      ['Hasar satırını zamanlanan işin içine alıyorum. Süre on bir.', null, 0.4], ['Vuruyorum. Kılıç, sonra ateş!', null, 0.3],
    ], i: [['@0:hasar', 'degistir', 8, EK, SONRA(EK).map((x, i) => (i ? '    ' + x : x)).join('\n')], CAL('@1'), ...BAS('@1:vuruyorum+12', VUR), OY_('@1:ateş')]},
    // ---- 5. Soru ----
    's5-dogru': {c: ['Evet, cam fanus! Üç, beşten küçük olduğu için sekti. Aynı anda sekiz verseydin, üçü işlerdi.']},
    's5-zirh': {c: ['Zırh azaltır, ama hepsini yutmaz. Hem aynı üç, biraz bekleyince işlemişti. Değişen neydi?']},
    's5-engel': {c: ['Mappet engellemiyor, olayın içinde hasar verilir. Birazdan fazla bile verildiğini göreceksin. Zombi o an neyin içindeydi?']},
    's5-ipucu': {c: ['İki yumruğu hatırla. İkincisini bekletince ne değişmişti?']},
    // ---- 6. Kilit ----
    's6-dogru': {c: ['Bir vuruyorum, sonra beş saniye geçiriyorum.', ['Bir kılıç, bir ateş, sonra sessizlik. Kendi hasarını artık tanıyorsun!', null, 0.8]], i: [KUT, ...BAS('@0:vuruyorum', VUR), ...BAS('@0:geçiriyorum', GEC), OY_('@1:bir')]},
    's6-bos': {c: ['Kilit kutusu duruyor, ama kullanan yok. Ateş yine kendine ateş ekliyor. Hasarın iki yanına true ve false yaz.'], i: [['@0:hasarın', 'isaret', '12:v.damageAs(p, 3);']]},
    's6-esit': {c: ['İki eşittir soru sorar, kutuyu değiştirmez. Koymak için tek eşittir yaz.'], i: YER('@0:koymak')},
    's6-icerde': {c: ['Kutuyu fonksiyonun içinde kurunca her olay yeni bir kutu açar, eskisini görmez. Tepedeki yetiyor, bunu sil.'], i: YER('@0:bunu')},
    's6-ters': {c: ['Ünlem fazla. Kilit yokken çıkıyorsun, ateş hiç yanmıyor. Kilit varken çıksın.'], i: YER('@0:kilit#2')},
    's6-ve': {c: ['Ve yazınca iki şart birden aranır, kilit tek başına yetmiyor. Araya veya koy.'], i: YER('@0:araya')},
    's6-bakmadi': {c: ['Kutuyu değiştiriyorsun, ama ona bakan yok. İlk koşula kilidi de ekle, kilit varsa çıksın.'], i: YER('@0:ilk')},
    's6-yakmadi': {c: ['Koşul kilide bakıyor, güzel. Ama kilit hiç true olmuyor. Hasardan hemen önce true yap.'], i: YER('@0:hasardan')},
    's6-disarida': {c: ['Kilit, hasar gelmeden görevini bitirdi bile. İki satırı da zamanlanan işin içine al, hasarın iki yanına.'], i: YER('@0:satırı')},
    's6-sonra': {c: ['Kilit geç kalıyor, hasar çoktan gitti. Kilitleme satırı hasarın üstünde olsun.'], i: YER('@0:kilitleme')},
    's6-acik': {c: ['Zincir hâlâ sürüyor. Hasar verilirken kilit true mu, koşul da ona bakıyor mu?'], i: YER('@0:hasar')},
    's6-acmadi': {c: ['İlk vuruş tamam, ikincide ateş yok. Kilit true kaldı. Hasardan sonra false yap, yeri finally.'], i: YER('@0:hasardan')},
    's6-gelmedi': {c: ['Zincir koptu, ama ateş de gelmiyor. Hasar satırı yerinde mi, bir bak.'], i: YER('@0:hasar')},
    's6-ipucu': {c: ['Dikenli zırhla aynı. Koşula kilidi ekle. İçeride true, hasar, false.'], i: [['@0:koşula', 'fare', '8:if (!p'], ['@0:hasar', 'fare', '12:v.damageAs']]},
    's6-ipucu2': {c: ['Koşulun başına kilit ve veya işareti gelecek. Hasarı try içine al, false satırı finally içinde dursun.'].map((x) => [x, x.replace('try', 'tıray')]), i: [['@0:koşulun', 'fare', '8:if (!p'], ['@0:hasarı', 'fare', '12:v.damageAs']]},
    's6-goster': {gosteri: true, kod: B6, ortam: O6, duzen: 'esit', c: [
      ['İlk soru artık kilide de bakıyor.', null, 0.2], ['Hasardan önce true. Sonrasında, ne olursa olsun, false.', null, 0.3], ['Vuruyorum. Bir kılıç, bir ateş, hepsi bu!', null, 0.3],
    ], i: [['@0:kilide', 'degistir', 8, 'if (!p', 'if (kilit || !p'], ['@1:hasardan', 'degistir', 12, EK, [KAPA, '', ...DENE(EK, AC)].map((x, i) => (i && x ? '        ' + x : x)).join('\n')], CAL('@2'), ...BAS('@2:vuruyorum', VUR), OY_('@2:ateş')]},
    // ---- 7. Arkadan ----
    's7-dogru': {c: ['Yüzü dönük olana vuruyorum, beş. Sırtı dönük olana, on!', ['Sayıyı değiştiremediğin yerde, vuruşun kendisini değiştirdin.', null, 0.3]], i: [KUT, ['@0', 'kamera', ...GERI], ...BAS('@0:vuruyorum', NOB), ...BAS('@0:sırtı', DAL), OY_('@1:sayıyı')]},
    's7-bos': {c: ['İki fonksiyon da boş, kılıç hep aynı vuruyor. Kolayından başla, arkadan fonksiyonu iki bakışı çarpıp toplasın.'], i: [['@0:arkadan', 'isaret', '8:function arkadan(v, p)']]},
    's7-kime': {c: ['Zombinin ekranı yok, yazıyı görecek olan sensin. Emri oyuncuya ver.'], i: YER('@0:emri')},
    's7-deger': {c: ['Bu, scriptteki kopyayı değiştirir, vuruşun kendisi mühürlü. İptal et, iki katını kendin ver.'], i: YER('@0:iptal')},
    's7-arkadanbos': {c: ['Saldırı yazılmış, ama arkadan fonksiyonu boş, cevap vermiyor. İki bakışı al, çarpıp topla, yarımdan büyük mü söyle.'], i: YER('@0:arkadan')},
    's7-saldiribos': {c: ['Arkadan sorusu hazır! Şimdi saldırı fonksiyonunda onu kullan. İptal et, iki katını ver.'], i: YER('@0:saldırı')},
    's7-donmedi': {c: ['Hesap yapılıyor, ama cevap geri gelmiyor. Satırın başına return koy.'], i: YER('@0:başına')},
    's7-kendine': {c: ['Hasar sana döndü! Noktanın solunda vurulan durur, vuran parantezin içinde.'], i: YER('@0:noktanın')},
    's7-kilitsiz': {c: ['Zombi bir vuruşta eridi. Verdiğin hasar da ikiye katlandı, sonra o da. İlk koşula kilidi ekle.'], i: YER('@0:ilk')},
    's7-mutlak': {c: ['Eksi işaretini atınca yüz yüze de arkadan sayılıyor. Toplamı olduğu gibi bırak.'], i: YER('@0:toplamı')},
    's7-ters': {c: ['Sana bakan zombi iki kat yedi. Aynı yöne bakarken toplam bire yaklaşır, sıfır buçuktan büyük olanı iste.'], i: YER('@0:sıfır')},
    's7-iptalsiz': {c: ['Can doğru gidiyor, ama zombi iki kez vurulmuş sayıldı. Gelen vuruşu ilk iş iptal et.'], i: YER('@0:gelen')},
    's7-kat': {c: ['Vuruşu değiştirdin, ama on etmedi. Gelen hasarı ikiyle çarpıp ver.'], i: YER('@0:gelen')},
    's7-vermedi': {c: ['Arkadan vuruş on götürmüyor. İptal ettiğin vuruşun yerine, iki katını sen ver.'], i: YER('@0:yerine')},
    's7-eksen': {c: ['Bir yöne bakarken oldu, yana dönünce şaştı. İki ekseni de çarp, sonra topla.'], i: YER('@0:iki')},
    's7-acilmadi': {c: ['İlk arkadan vuruş oldu, sonrakiler olmadı. Kilit true kaldı, hasardan sonra false yap.'], i: YER('@0:kilit')},
    's7-dar': {c: ['Tam arkasında oluyor, biraz çaprazdayken olmuyor. Sınırı sıfır buçuğa indir.'], i: YER('@0:sınırı')},
    's7-esik': {c: ['Yandan vuruş da arkadan sayıldı. Sınır sıfır buçuk olsun, toplam onu geçsin.'], i: YER('@0:sınır')},
    's7-yazi': {c: ['İki kat işliyor! Kalan tek şey, ekranın altına büyük harfle arkadan yazmak.'], i: [...YER('@0:kalan'), GOR('@0:ekranın')]},
    's7-ipucu': {c: ['Arkadan fonksiyonu az önce ölçtüğüm toplam. Tek fark, sonuna sıfır buçuktan büyük mü sorusunu ekle.'], i: [['@0:arkadan', 'fare', '8:arkadan']]},
    's7-ipucu2': {c: ['Saldırıda sıra şöyle. Kilit, vuran ve arkadan sorusu. İptal, kilitle, iki katını ver, kilidi kaldır, yaz.'], i: [['@0:saldırıda', 'fare', '3:saldiri']]},
    's7-goster': {gosteri: true, kod: B7, ortam: O7, duzen: 'esit', c: [
      ['İki bakışı alıyorum, çarpıp topluyorum. Yarımdan büyükse arkadayım.', null, 0.3], ['Saldırıda soruyorum. Kilit varsa, vuran oyuncu değilse ya da arkada değilsem, çık.', null, 0.4], ['Vuruşu iptal et, kilitle, iki katını ver, kilidi kaldır.', null, 0.4], ['Ekrana da yazıyorum. Sırtı dönük olana, on!', null, 0.3],
    ], i: [['@0:iki', 'yaz', 10, IC(BAK7).join('\n').trimEnd()], ['@0:çarpıp', 'ekle', 11, '\n    ' + TOPLA], ['@1:saldırıda', 'yaz', 5, IC(V4).join('\n').trimEnd()], ['@1:kilit', 'ekle', 6, '\n    ' + SORU7], ['@2:vuruşu', 'ekle', 8, '\n    ' + IPTAL], ['@2:kilitle', 'ekle', 10, '    ' + KAPA], ['@2:iki', 'ekle', 11, '\n' + IC(DENE(IKI, AC)).join('\n')], ['@3:ekrana', 'ekle', 20, '\n    ' + YAZ7], CAL('@3:yazıyorum'), ...BAS('@3:sırtı', DAL), OY_('@3:on')]},
    's8-dogru': {c: ['Artık vuruşun içini biliyorsun, sunucunda da çalışıyor. Harikasın!'], i: [['@0', 'kutla', 'gorev']]},
  },
  dene: {
    1: [
      ['k-panel', IPU], ['k1-ayar', [AC_P, ...B_('bolum/scripts'), ...IPU]], ['k1-saldiri', [...B_('bolum/settings'), ...IPU]], ['k1-tetik', [...B_('kayit/entity_attacked'), ...IPU]], ['k1-ekle', [...B_('tetik/entity_attacked'), ...IPU]], ['k1-ad', [...B_('blok+', 'tur/script'), ...IPU]], ['s1-secilmedi', [BIT, KAPAT]],
      ['s1-main', [AC_P, ...B_('tetik/entity_attacked', 'blok/0'), SEC, BIT, KAPAT]], ['s1-harf', [AC_P, ...B_('tetik/entity_attacked', 'blok/0'), FN('saldırı'), BIT, KAPAT]], ['s1-fonk', [AC_P, ...B_('tetik/entity_attacked', 'blok/0'), FN('vurus'), BIT, KAPAT]], ['k1-fonk', [AC_P, ...B_('tetik/entity_attacked', 'blok/0'), ...IPU]], ['s1-ikinci', [FN('saldiri'), BIT, KAPAT]],
      ['k1-hasar', [AC_P, ...IPU]], ['k1-hasar2', [...BG('entity_damaged'), ...IPU]], ['s1-ayni', [FN('saldiri'), BIT, KAPAT]],
      ['s1-ikisi', [BAS_, AC_P, ...B_('bolum/settings'), ...BG('entity_attacked'), FN('saldiri'), BIT, ...B_('tetik/entity_attacked', 'blok+', 'tur/script'), SEC, FN('hasar'), BIT, KAPAT]], ['s1-ters', [BAS_, AC_P, ...B_('bolum/settings'), ...BG('entity_attacked'), FN('hasar'), BIT, ...BG('entity_damaged'), FN('saldiri'), BIT, KAPAT]],
      ['s1-yerhasar', [BAS_, AC_P, ...B_('bolum/settings'), ...BG('entity_attacked'), FN('hasar'), BIT, KAPAT]], ['s1-yersaldiri', [BAS_, AC_P, ...B_('bolum/settings'), ...BG('entity_damaged'), FN('saldiri'), BIT, KAPAT]], ['s1-olay', [BAS_, AC_P, ...B_('bolum/settings'), ...BG('entity_death'), FN('saldiri'), BIT, KAPAT]],
      ['s1-birinci', [BAS_, AC_P, ...B_('bolum/settings'), ...BG('entity_damaged'), FN('hasar'), BIT, KAPAT]], ['s1-dogru', [AC_P, ...BG('entity_attacked'), FN('saldiri'), BIT]],
    ],
    2: [['s2-ipucu', IPU], ['s2-ham', [['tasi', 1, 2]]], ['s2-gecen', [['tasi', 2, 1]]], ['s2-savrulma', [['tasi', 3, 2]]], ['s2-can', [['tasi', 4, 1]]], ['s2-yaratici', [['tasi', 5, 2]]], ['s2-esit', [['tasi', 6, 1]]], ['s2-dogru', [1, 2, 1, 2, 1, 2].map((k, i) => ['tasi', i + 1, k])]],
    3: [
      ['s3-ipucu', IPU], ['s3-bos', B3], ['s3-kimin', DG(C3, IPTAL, 'p.cancel();')], ['s3-parantez', DG(C3, IPTAL, 'c.cancel;')], ['s3-defter', DG(C3, OYUNCU, '')], ['s3-gec', K3(P, KAL, '', OYUNCU, BITTI, '', IPTAL, AZALT, YAZ3)], ['s3-ters', DG(C3, '!p.is', 'p.is')], ['s3-icerde', DG(C3, 'p.sendActionBar', 'p.sendActionbar')],
      ['s3-nesne', DG(C3, P, 'var p = c.getObject();')], ['s3-kosul', DG(C3, '<= 0', '> 0')], ['s3-anahtar', DG(C3, 'getNumber("kalkan")', 'getNumber("kalkanim")')], ['s3-eksi', DG(C3, BITTI, '')], ['s3-iptal', DG(C3, IPTAL, '')], ['s3-sonsuz', K3(P, '', OYUNCU, '', IPTAL)], ['s3-kutu', DG(C3, AZALT, 'kalkan = kalkan - 1;')], ['s3-saymadi', K3(P, '', OYUNCU, '', KAL, '', BITTI, '', IPTAL)],
      ['s3-sohbet', DG(C3, YAZ3, YAZ3.replace('sendActionBar', 'send'))], ['s3-nan', DG(C3, YAZ3, 'p.sendActionBar("Kalkan: " + kalkan - 1);')], ['s3-eski', DG(C3, YAZ3, 'p.sendActionBar("Kalkan: " + kalkan);')], ['s3-yazi', DG(C3, YAZ3, '')], ['s3-azalt', DG(C3, AZALT, AZALT.replace('- 1', '+ 1'))], ['s3-girdi', DG(C3, '<= 0', '<= 3')],
      ['s3-dogru', K3(P, '', OYUNCU, '', KAL, '', 'if (kalkan < 1) return;', '', IPTAL, 'p.sendActionBar("Kalkan: " + p.getStates().add("kalkan", -1));')],
    ],
    4: [
      ['s4-ipucu', IPU], ['s4-bos', B4], ['s4-timeout', K4('setTimeout(function () { v.damageAs(p, 3); }, 550);')], ['s4-kimin', DG(C4, 'c.schedule', 'schedule')], ['s4-cagri', K4('c.scheduleScript(11, v.damageAs(p, 3));')], ['s4-icerde', DG(C4, 'v.damageAs', 'v.damageas')], ['s4-ters', DG(C4, EK, 'p.damageAs(v, 3);')],
      ['s4-yok', DG(C4, EK, 'c2.send("alev");')], ['s4-erken', DG(C4, '(11', '(3')], ['s4-gec', DG(C4, '(11', '(20')], ['s4-sekti', K4('v.damageAs(p, 4);')], ['s4-buyuk', K4('v.damageAs(p, 8);')], ['s4-uc', DG(C4, 'p, 3', 'p, 6')], ['s4-dogru', C6],
    ],
    5: [['s5-zirh', 0], ['s5-engel', 2], ['s5-ipucu', IPU], ['s5-dogru', 1]],
    6: [
      ['s6-ipucu', IPU], ['s6-bos', B6], ['s4-icerde', DG(C6, 'v.damageAs', 'v.damageas')], ['s6-esit', DG(C6, KAPA, 'kilit == true;')], ['s6-icerde', K6(KVURAN, KILIT, ...SONRA(KAPA, EK, AC))], ['s6-ters', DG(C6, '(kilit', '(!kilit')], ['s6-ve', DG(C6, KVURAN, 'if (kilit && (!p || !p.isPlayer())) return;')], ['s6-bakmadi', DG(C6, KVURAN, VURAN)], ['s6-yakmadi', K6(KVURAN, ...SONRA(EK))],
      ['s6-disarida', K6(KVURAN, KAPA, ...SONRA(EK), AC)], ['s6-sonra', K6(KVURAN, ...SONRA(EK, KAPA, AC))], ['s6-acik', K6(KVURAN, ...SONRA(KAPA, AC, EK))], ['s6-acmadi', K6(KVURAN, ...SONRA(KAPA, EK))], ['s6-gelmedi', K6(KVURAN, ...SONRA(KAPA, AC))], ['s6-dogru', K6(VURAN, 'if (String(c.getValue("damageType")) !== "player") return;', '', ...SONRA(EK))],
    ],
    7: [
      ['s7-ipucu', IPU], ['s7-bos', B7], ['s7-kime', DG(C7, 'p.sendAction', 'v.sendAction')], ['s7-deger', DG(C7, IPTAL, 'c.setValue("damage", 10);')], ['s4-icerde', DG(C7, 'v.getLook', 'v.getlook')], ['s7-arkadanbos', K7(SAL7(), [''])], ['s7-saldiribos', K7([''], ARK7)], ['s7-donmedi', DG(C7, 'return a.x', 'a.x')], ['s7-kendine', DG(C7, 'v.damageAs(p', 'p.damageAs(v')], ['s7-kilitsiz', DG(C7, 'kilit || ', '')],
      ['s7-mutlak', DG(C7, TOPLA, 'return Math.abs(a.x * b.x + a.z * b.z) > 0.5;')], ['s7-ters', DG(C7, '> 0.5', '< 0.5')], ['s7-iptalsiz', DG(C7, IPTAL, '')], ['s7-kat', DG(C7, ' * 2', '')], ['s7-vermedi', K7(SAL7(SORU7, [IPTAL], []))], ['s7-eksen', DG(C7, 'a.x * b.x + ', '')], ['s7-acilmadi', DG(C7, '        ' + AC, '')], ['s7-dar', DG(C7, '> 0.5', '> 0.9')], ['s7-esik', DG(C7, '> 0.5', '> 0')], ['s7-yazi', DG(C7, YAZ7, '')],
      ['s7-dogru', K7(SAL7('if (kilit || !p || !p.isPlayer()) return;\n    if (!arkadan(v, p)) return;', [IPTAL, KAPA, IKI, AC], ['p.sendActionBar("ARKADAN!");']).flatMap((x) => x.split('\n').map((y, i) => (i ? y.trim() : y))), [...BAK7, 'return b.z * a.z + b.x * a.x > 0.5;'])],
    ],
  },
}));
