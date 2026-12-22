// 91. ders: duvar, menzil, azalan hasar. Çarpışma sorusu ve kapı numarası, uzaklığa göre pay, siper, üç yerde patlayan top, ödünç blok listesi. Gösterilerin örnekleri: önünü söyleyen değnek, kamp ateşi, kalpten ip, kırmızı halı. Biçim: ../OKU.md
import {GIRIS, OZET, UCLU, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\bhasCollision\b/g, 'hez kolijın'], [/\bisAir\b/g, 'iz eyr'], [/\bMath floor\b/g, 'met flor'], [/\bMath max\b/g, 'met maks'], [/\bJava\b/g, 'cava'], [/\bcontinue\b/g, 'kontinyu'], [/\breturn\b/g, 'ritörn'], [/\btick\b/g, 'tik']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f));
const ANA = F('main(c)', 'ates(c, c.getSubject());'), HZ = ['// ---- Hazır parçalar ----'];
const ATES = F('ates(c, p)', 'var k = p.getPosition();', '', 'ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), yol: 0 }, p);');
const ONCE = 'var once = { x: m.x, y: m.y, z: m.z };', YURU = ['m.x += m.yon.x;', 'm.y += m.yon.y;', 'm.z += m.yon.z;', 'm.yol++;'], KUR = 'c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });';
const DV = 'if (duvarMi(c, m.x, m.y, m.z))', IZC = 'iz(c, m);', DV2 = DV + ' return patla(c, once, atan, 4, 16);';
const ILERLE1 = F('ilerle(c, m, atan)', ONCE, '', ...YURU, '', ...BL(DV, 'c.send("§cDuvar: §7z " + Math.floor(m.z));', '', 'return efekt(c, once);'), '', IZC, 'if (m.yol < 24) ' + KUR), ILERLE2 = F('ilerle(c, m, atan)', ONCE, '', ...YURU, '', DV2, '', IZC, 'if (m.yol < 24) ' + KUR);
const FL = ['bx = Math.floor(x)', 'by = Math.floor(y)', 'bz = Math.floor(z)'], SOR = 'return w.getBlock(bx, by, bz).hasCollision(w, bx, by, bz);';
const DUV = (sor = SOR, fl = FL) => F('duvarMi(c, x, y, z)', 'var w = c.getWorld()' + (fl.length ? ',' : ';'), ...fl.map((x, i) => '    ' + x + (i < fl.length - 1 ? ',' : ';')), '', sor), DUVARMI = DUV();
const UZAK = ['/** Patlama noktasından varlığın gövdesine uzaklık. k: ayağının yeri. */', ...F('uzaklik(m, k)', 'return Math.sqrt(Math.pow(k.x - m.x, 2) + Math.pow(k.y + 1 - m.y, 2) + Math.pow(k.z - m.z, 2));')];
const PARCACIK = F('parcacik(c, ad, m, n, yayil)', 'c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);'), IZ = F('iz(c, m)', 'parcacik(c, "flame", m, 14, 0.1);', 'parcacik(c, "smoke", m, 2, 0.05);');
const EFEKT = F('efekt(c, m)', 'parcacik(c, "lava", m, 25, 0.4);', 'parcacik(c, "largesmoke", m, 15, 0.5);', 'c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 1, 1.2);'), SUS = [PARCACIK, IZ, EFEKT];
const K1 = (d) => ALT(d, ANA, HZ, ILERLE1, ATES, ...SUS), B1 = K1(F('duvarMi(c, x, y, z)', 'return !c.getWorld().getBlock(x, y, z).isAir();')), C1 = K1(DUVARMI);
const LIS = 'var l = c.getWorld().getEntities(m.x, m.y, m.z, yaricap);', DON = 'for (var i = 0; i < l.size(); i++)', AL = 'var v = l.get(i);', ATLA = 'if (v.isSame(atan) || !v.isLivingBase()) continue;', SIPER = 'if (!acikMi(c, m, v.getPosition())) continue;', PAY = 'var pay = 1 - uzaklik(m, v.getPosition()) / yaricap;', VUR = 'v.damageAs(atan, hasar * Math.max(0.25, pay));';
const PATLA = (...g) => F('patla(c, m, atan, yaricap, hasar)', 'efekt(c, m);', '', LIS, '', ...BL(DON, AL, '', ...g));
const K2 = (...g) => ALT(PATLA(ATLA, '', ...g), ANA, HZ, ILERLE2, ATES, DUVARMI, UZAK, ...SUS), B2 = K2('v.damageAs(atan, hasar);'), C2 = K2(PAY, '', VUR);
const ADIM = 'var adim = Math.ceil(uzaklik(m, k) * 4);', DON4 = 'for (var i = 1; i < adim; i++)', ORAN = 'var o = i / adim;', NOK = 'duvarMi(c, m.x + (k.x - m.x) * o, m.y + (k.y + 1 - m.y) * o, m.z + (k.z - m.z) * o)', EV = (n = NOK) => `if (${n}) return false;`;
const ACI = (g, {ad = ADIM, don = DON4, or = ORAN, son = ['', 'return true;']} = {}) => F('acikMi(c, m, k)', ad, '', ...BL(don, or, '', ...[g].flat()), ...son), ACIK = ACI(EV());
const TAM = [ATLA, '', SIPER, '', PAY, '', VUR];
const K4 = (a) => ALT(a, PATLA(...TAM), ANA, HZ, ILERLE2, ATES, DUVARMI, UZAK, ...SUS), B4 = K4(F('acikMi(c, m, k)', 'return true;')), C4 = K4(ACIK);
const CARPTI = F('carpti(c, m, atan)', 'var l = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);', '', ...BL(DON, 'if (!l.get(i).isSame(atan) && l.get(i).isLivingBase()) return l.get(i);'), '', 'return null;');
const CB = 'if (carpti(c, m, atan) || m.yol >= MENZIL) return patla(c, m, atan, 4, 16);', ILER = (o = {}) => { const g = {once: ONCE, yuru: YURU, dv: DV2, iz: IZC, cb: CB, kur: KUR, ...o}; return F('ilerle(c, m, atan)', g.once, '', ...g.yuru, '', ...[g.dv].flat(), '', g.iz, '', ...[g.cb].flat(), '', g.kur); };
const K5 = (il, pa) => ALT(['var MENZIL = 18;'], il, pa, ANA, HZ, ATES, DUVARMI, ACIK, CARPTI, UZAK, ...SUS), B5 = K5(F('ilerle(c, m, atan)', ''), F('patla(c, m, atan, yaricap, hasar)', 'efekt(c, m);', '')), C5 = K5(ILER(), PATLA(...TAM));
const KAR = F('kar(c, m)', 'parcacik(c, "snowballpoof", m, 30, 0.6);', 'c.getWorld().playSound("minecraft:block.glass.break", m.x, m.y, m.z, 1, 1.5);'), KIR = F('kir(c)', 'c.getWorld().setBlock(mappet.createBlockState("minecraft:planks", 0), 0, 63, 11);');
const SUMU = 'if (w.getBlock(x + dx, 63, z + dz).getBlockId() !== "minecraft:water") continue;', KOY = 'w.setBlock(buz, x + dx, 63, z + dz);', YAZ = 'yerler.push([x + dx, z + dz]);';
const BUZLA = (...g) => F('buzla(c, m)', 'var w = c.getWorld(),', '    buz = mappet.createBlockState("minecraft:ice", 0),', '    x = Math.floor(m.x),', '    z = Math.floor(m.z),', '    yerler = [];', '', 'kar(c, m);', '', ...BL('for (var dx = -3; dx <= 3; dx++)', ...BL('for (var dz = -3; dz <= 3; dz++)', ...g)), '', 'c.scheduleScript(200, function (c2) { coz(c2, yerler); });');
const SU = ['var w = c.getWorld(),', '    su = mappet.createBlockState("minecraft:water", 0);', ''], GEZ = (ic) => ['yerler.forEach(function (y)', '{', '    ' + ic, '});'], HALA = 'if (w.getBlock(y[0], 63, y[1]).getBlockId() === "minecraft:ice") w.setBlock(su, y[0], 63, y[1]);', COZ = (...g) => F('coz(c, yerler)', ...g);
const ILERLE6 = F('ilerle(c, m, atan)', ONCE, '', ...YURU, '', DV + ' return buzla(c, once);', '', IZC, '', 'if (carpti(c, m, atan) || m.yol >= MENZIL) return buzla(c, m);', '', KUR);
const K6 = (b, z) => ALT(['var MENZIL = 18;'], BUZLA(...b), COZ(...z), KIR, ANA, HZ, ILERLE6, ATES, DUVARMI, CARPTI, KAR, PARCACIK, IZ), B6 = K6([''], ['']), C6 = K6([SUMU, '', KOY, YAZ], [...SU, ...GEZ(HALA)]);
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 4: [B4, C4], 5: [B5, C5], 6: [B6, C6]};
// ---- Gösterilerin örnekleri ----
const D1 = F('main(c)', 'var w = c.getWorld(),', '    k = c.getSubject().getPosition(),', '    x = k.x,', '    y = k.y,', '    z = k.z + 1;', '', 'if (!w.getBlock(x, y, z).isAir()) c.send("§cDur, önün kapalı!");', 'else c.send("§aYürü, önün açık");');
const D2 = ALT(F('isit(c, ates, yaricap)', LIS.replaceAll('m.', 'ates.'), '', ...BL(DON, 'var v = l.get(i),', '    pay = 1;', '', 'c.send("§e" + v.getName() + " §f%" + Math.round(pay * 100) + " ısındı");')), F('main(c)', 'isit(c, { x: 0.5, y: 65, z: 6.5 }, 4);'), HZ, UZAK);
const D4 = ALT(F('ip(c, a, b)', ...BL('for (var i = 0; i <= 12; i++)', 'var o = i / 12,', '    x = a.x,', '    z = a.z;', '', 'kalp(c, x, a.y + 1, z);')), F('main(c)', 'ip(c, c.getSubject().getPosition(), { x: 3.5, y: 64, z: 8.5 });'), HZ, F('kalp(c, x, y, z)', 'c.getWorld().spawnParticles(mappet.getParticleType("heart"), true, x, y, z, 3, 0.05, 0.05, 0.05, 0);'), DUVARMI);
const HALIMI = 'if (w.getBlock(0, 64, z).getBlockId() === "minecraft:carpet") ', AL6 = 'w.setBlock(bos, 0, 64, z);';
const D6 = (liste, ic) => ALT(F('ser(c)', 'var w = c.getWorld(),', '    hali = mappet.createBlockState("minecraft:carpet", 14)' + (liste ? ',' : ';'), ...(liste ? ['    yerler = [];'] : []), '', ...BL('for (var z = 4; z <= 8; z++)', 'w.setBlock(hali, 0, 64, z);', ...(liste ? ['yerler.push(z);'] : [])), '', `c.scheduleScript(60, function (c2) { topla(c2${liste ? ', yerler' : ''}); });`), F(`topla(c${liste ? ', yerler' : ''})`, 'var w = c.getWorld(),', '    bos = mappet.createBlockState("minecraft:air", 0);', '', ...ic), F('elmas(c)', 'c.getWorld().setBlock(mappet.createBlockState("minecraft:diamond_block", 0), 0, 64, 6);'), F('main(c)', 'ser(c);'));
const D6A = D6(false, BL('for (var z = 1; z <= 12; z++)', HALIMI + AL6)), D6B = D6(true, ['yerler.forEach(function (z)', '{', '    ' + AL6, '});']);
const DOK = K5(ILER({dv: [DV, '    return patla(c, m, atan, 4, 16);']}), PATLA(...TAM));
// ---- Dünyalar: adımların ortam satırlarıyla aynı ----
const D3 = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const AT = (o = {}) => ({dunya: 'atis', tetik: 'sagtik', elde: 'blaze_rod', gorus: 1, yandan: true, taze: true, gercekHasar: true, hasarSayisi: true, varliklar: [], ...o}), ZOM = (x, z) => ['zombie', x, z, {yaw: 180}], DUVAR = (ad) => D3(ad, -3, 64, 12, 3, 66, 12), OT = [['grass', 0, 64, 6], ['tallgrass', 0, 65, 6]];
const O1 = AT({bloklar: [...OT, ...DUVAR('stonebrick')]}), O2 = AT({bloklar: DUVAR('stonebrick'), varliklar: [ZOM(1.7, 11), ZOM(-2.6, 10.4)]}), O4 = AT({bloklar: DUVAR('glass'), varliklar: [ZOM(1.7, 11), ZOM(1, 13.6)]}), O5 = AT({bloklar: [...OT, ...DUVAR('glass')], varliklar: [ZOM(1.7, 11), ZOM(-2.6, 10.4), ZOM(1, 13.6)]});
const O6 = AT({bloklar: [...D3('water', -3, 63, 9, 3, 63, 13), ...D3('stonebrick', -3, 64, 14, 3, 65, 14)], kontrol: [['sonra', 200, '10 sn geç'], ['fonk', 'kir', 'Buzu tahtayla değiştir']]});
const OS = AT({bloklar: DUVAR('glass'), varliklar: [ZOM(2.1, 11.2), ZOM(-2.6, 10.4), ZOM(1, 13.6)]}), OD = AT({bloklar: DUVAR('glass'), varliklar: [ZOM(2.1, 11.2)]});
const OC = AT({konum: [0.3, 8.5], bloklar: [['red_flower', 0, 64, 9], ['stonebrick', -1, 64, 12], ['stonebrick', -1, 65, 12]], kontrol: [['git', -0.4, 11.6, 'Taşın önüne geç']]}), OK_ = AT({bloklar: [['netherrack', 0, 63, 6], ['fire', 0, 64, 6]], oyuncular: [{ad: 'Ece', x: -0.5, z: 6.5, yaw: 90}, {ad: 'Kaan', x: 4.1, z: 6.5, yaw: 90}]});
const OI = AT({bloklar: D3('glass', 1, 64, 5, 3, 65, 5), oyuncular: [{ad: 'Ece', x: 3.5, z: 8.5, yaw: 160}]}), OH = AT({bloklar: D3('carpet', 0, 64, 10, 0, 64, 11, 11), kontrol: [['fonk', 'elmas', 'Elmas koy']]});
// ---- Tahta: yandan bakış, soldan sağa z artar ----
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), KUTU = (x, y, boy, ad, r, an, deger, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...o}), KART = (x, y, w, yazi, r, an, son, punto = 76) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi], ...(son ? {son} : {})});
const KAGIT = (x, y, w, baslik, isler, an, okuma, son) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(okuma ? {okuma} : {}), ...(son ? {gizle: son} : {})}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o}), ALTI = (l, y = 810, punto = 140) => l.map(([yazi, r, an, son]) => B(0, 1920, y, yazi, punto, r, an, son));
const ZA = (an, k) => { if (typeof an === 'number') return an + k; const m = /^(.*?)([+-]\d+)?$/.exec(an), t = +(m[2] ?? 0) + k; return t ? m[1] + (t > 0 ? '+' : '') + t : m[1]; }, YV = (n) => Math.round(n * 100) / 100, TOP = (an, x, y, z, n = 14, d = 0.1, ad = 'flame') => [an, ad, YV(x), YV(y), YV(z), n, d, 0];
/** Uçan top: z1'den z2'ye n adım; BUM: patlama; YAK: bir yerde yanıp duran alev */
const UC = (an, z1, z2, n, ara = 3, y = 65.3) => Array.from({length: n + 1}, (_, i) => TOP(ZA(an, i * ara), 0.5, y, z1 + (z2 - z1) * i / n)), BUM = (an, z, y = 65.2) => [TOP(an, 0.5, y, z, 24, 0.35, 'lava'), TOP(an, 0.5, y, z, 12, 0.3, 'cloud')], YAK = (an, kac, x, y, z, n = 12, d = 0.09, ad = 'flame') => Array.from({length: kac}, (_, i) => TOP(ZA(an, i * 18), x, y, z, n, d, ad));
const BOS = [...D3('air', -14, 64, -4, 14, 74, 24), ...D3('grass', -5, 63, -3, 6, 63, 14)], YAN = (z = 4.8, x = -5, y = 3.2, egim = 20) => [[0, x, z, -90, egim, y]], ZEMIN = (z1, z2, ad, m) => D3(ad, -1, 63, z1, 1, 63, z2, m), KUM = (z1, z2, ad = 'sand', m) => D3(ad, -2, 63, z1, 2, 63, z2, m), ORME = (z) => D3('stonebrick', -1, 64, z, 1, 66, z);
/** Dünyadaki noktanın tahtadaki yeri: [x, y] (parca/yerler.ts içindeki izdüşümün aynısı) */
const EKR = ([[, cx, cz, yon, egim = 4, goz = 1.62]], [x0, y0, w, h], x, y, z) => { const a = yon * Math.PI / 180, e = egim * Math.PI / 180, dx = x - cx, dy = y - 64 - goz, dz = z - cz, duz = dz * Math.cos(a) - dx * Math.sin(a), on = duz * Math.cos(e) - dy * Math.sin(e), t = Math.tan(35 * Math.PI / 180); return [x0 + (0.5 - (dx * Math.cos(a) + dz * Math.sin(a)) / (on * t * w / (h - 56)) / 2) * w, y0 + 56 + (0.5 - (duz * Math.sin(e) + dy * Math.cos(e)) / (on * t) / 2) * (h - 56)]; };
/** Varlıkların altına yazı */
const ALTINA = (bak, yer, l, punto, y) => l.map(([z, yazi, r, an, son]) => { const x = Math.round(EKR(bak, yer, 0.5, 64, z)[0]); return B(x - 150, 300, y, yazi, punto, r, an, son); });
const KAMP = [320, 40, 1280, 600], KB = YAN(5, -4.6, 2.7, 17), ATESI = [['netherrack', 0, 63, 1], ['fire', 0, 64, 1]], RENK = [...ZEMIN(0, 2, 'wool', 14), ...ZEMIN(3, 4, 'wool', 1), ...ZEMIN(5, 6, 'wool', 4), ...ZEMIN(7, 9, 'wool', 0)], KISI = (z, ad, o) => ({tur: 'player', ad, x: 0.5, z, yon: 180, ...o});
const SOKAK = [260, 40, 1400, 560], SB = [[0, 0, 11.8, 180, 6, 1.55]], EVLER = (boya = {}) => [-3, -2, -1, 0, 1, 2].flatMap((x, i) => [['planks', x, 64, 8], ['wool', x, 65, 8, boya[x] ?? (i % 2 ? 8 : 0)]]);
const SENI = () => ({tur: 'player', x: 0.5, z: 1, yon: 0, el: 'blaze_rod'}), SAN = (z, ad = 'oak_stairs') => [ad, 0, 64, z];
const HAM = 'return w.getBlock(x, y, z).hasCollision(w, x, y, z);', BUZT = [SUMU, '', KOY, YAZ], COZT = [...SU, ...GEZ(HALA)];
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], OY_ = (z) => [z, 'fare', 'oyun'], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], AT_ = (z) => [z, 'panelbas', 'tetik/sagtik'], BAS = (z, yol) => [z, 'panelbas', yol], CAL = (z) => [z, 'tikla', 'calistir'], IPU = [['ipucu']], IK = '        ';

export default ders(oku({
  slug: 'duvar-ve-menzil', no: 91, seviye: 'zor', baslik: 'Duvar ve menzil',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kod: C5, ortam: OS, duzen: 'oyun', on: 0.9, art: 0.8, c: [
      'Ateş topum artık duvarı tanıyor. Karşıda camdan bir duvar, çevresinde üç zombi var. Atıyorum!',
      ['Camda patladı! Yakındaki ağır yaralı, kenardaki hafif atlattı. Camın arkasındaki ise kılını kıpırdatmadı.', null, 0.3],
    ], i: [OY_('@0:karşıda'), AT_('@0:atıyorum'), ['@1:camda', 'kutla', 'oyun'], OY_('@1:arkasındaki')]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 6, kod: C6, ortam: O6, duzen: 'oyun', on: 0.5, art: 1, c: [
      'Bu da buz hali. Havuza atıyorum.',
      ['Su bir anda dondu! On saniye sonra da kendi kendine çözülüyor. İkisini de bugün sen yazacaksın.', null, 0.5],
    ], i: [AT_('@0:atıyorum'), ['@1:dondu', 'kutla', 'oyun'], BAS('@1:saniye', 'sonra/200'), OY_('@1:çözülüyor')]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste top kime değdiğini öğrendi. Bir eksiği kaldı, duvarın içinden geçip gidiyor.',
      'Bugün duvarda duracak, yakını çok uzağı az yakacak, siperdekine dokunmayacak. En sonunda da bir havuzu donduracak.',
    ], perde: {gorsel: GIRIS(91, 'Zor', 'Duvar ve menzil', [['Ot mu, duvar mı?', '@1:duvarda'], ['Yakına çok, uzağa az', '@1:yakını'], ['Siperdeki kurtulur', '@1:siperdekine'], ['Donan havuz', '@1:havuzu']])}},
    // ---- 1: duvar mı, ot mu ----
    {ad: 'ebe', kisim: 'anlat', bolum: 'Ot mu, duvar mı?', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Körebedeki ebeyi hatırla, gözü bağlı yürüyor. Eli ota değdi, aralar geçer. Eli duvara değdi, işte orada durur.',
      'Ot da duvar da hava değil. Ama yolu kesen yalnız biri.',
      'Topun yanlış soruyu soruyor, burası hava mı diyor. Doğru soru şu, içinden geçilir mi?',
    ], perde: {gorsel: [
      OYUN(330, 40, 1260, 690, 'Ebenin yolu', {bak: YAN(4.4, -4.6, 3, 19), ek: [[0, [...BOS, ...KUM(-1, 11), ...D3('tallgrass', -1, 64, 3, 1, 64, 5), ...D3('tallgrass', 0, 65, 3, 0, 65, 5), ...ORME(8)]], ['@0:ota', KUM(3, 5, 'wool', 5)], ['@0:duvara', KUM(6, 8, 'wool', 14)], ['@1', [...KUM(3, 5, 'wool', 4), ...KUM(6, 8, 'wool', 4)]], ['@1:kesen', KUM(3, 5)], ['@1:biri', KUM(6, 8, 'wool', 14)], ['@2', KUM(3, 8)], ['@2:hava', KUM(3, 5, 'wool', 14)], ['@2:doğru', KUM(3, 5)], ['@2:geçilir', [...KUM(3, 5, 'wool', 5), ...KUM(6, 8, 'wool', 14)]]],
        canlilar: [{tur: 'player', ad: 'Ebe', x: 0.5, z: 0.5, yon: 0, yol: [[8, 0.5, 0.5], ['@0:ota', 0.5, 2.7], ['@0:geçer', 0.5, 6.2], ['@0:duvara', 0.5, 7.4]], salla: ['@0:ota', '@0:duvara', '@1:kesen'], bit: '@2'}, {tur: 'player', ad: 'Sen', x: 0.5, z: 0.8, yon: 0, el: 'blaze_rod', bas: '@2', salla: ['@2:topun']}],
        parcacik: [TOP('@0:duvara', 0.5, 65.6, 7.6, 10, 0.3, 'cloud'), ...UC('@2:topun', 1.6, 2.8, 5, 4), ...BUM('@2:burası', 3, 65.2), ...UC('@2:doğru', 1.6, 7.6, 14, 3), ...BUM(ZA('@2:doğru', 45), 7.7, 65.4)]}),
      ...ALTI([['Ota değdi: geçer', 'yesil', 8, '@0:duvara'], ['Duvara değdi: durur', 'pembe', '@0:duvara', '@1'], ['İkisi de hava değil', 'sari', '@1', '@2']]), KART(410, 810, 1100, 'isAir()  // hava mı?', 'pembe', '@2', '@2:doğru', 82), KART(250, 810, 1420, 'hasCollision()  // geçilir mi?', 'yesil', '@2:doğru', undefined, 70),
    ]}},
    {ad: 'otta', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'esit', on: 0.4, art: 0.8, c: [
      'Oyunda görelim. Önümde bir ot öbeği, onun arkasında taş duvar var. Atıyorum.',
      ['Top otta takıldı kaldı! Duvar on ikinci blokta, ama o altıda durdu.', null, 0.4],
    ], i: [['@0:ot', 'fare', 'oyun'], CAL('@0:atıyorum'), OY_('@1:top'), SOH('@1:duvar'), ['@1:duvar', 'isaret', 'sohbet', '@1!'], ['@1:altıda', 'fare', '3:isAir']]},
    {ad: 'sokak', kisim: 'anlat', bolum: 'Yan kapıyı çalma', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Bir tuzak daha var. Sokakta her evin bir numarası olur. Top bir buçuktaysa, bir numaralı evin üstündedir.',
      'Sıfırın öbür yanı karışık. Eksi bir buçuk, eksi iki numaralı evdir. Java ise küsuratı atar, eksi bire gider. Yan kapıyı çaldı!',
      'Math floor hep aşağı yuvarlar. Eksi bir buçuğun aşağısı, eksi iki. Doğru kapı.',
    ], perde: {gorsel: [
      OYUN(...SOKAK, 'Bloklar sokağı', {bak: SB, olcek: 0.6, ek: [[0, [...BOS, ...EVLER()]], ['@0:üstündedir', EVLER({1: 5})], ['@1', EVLER()], ['@1:iki', EVLER({[-2]: 4})], ['@1:bire', EVLER({[-2]: 4, [-1]: 14})], ['@2:math', EVLER()], ['@2:iki', EVLER({[-2]: 5})]],
        parcacik: [...YAK('@0:buçuktaysa', 7, 1.5, 66.35, 9, 16, 0.1), ...YAK('@1:eksi', 14, -1.5, 66.35, 9, 16, 0.1), TOP('@1:kapıyı', -0.5, 66.2, 9.2, 10, 0.3, 'angryVillager'), ...YAK('@2:eksi', 7, -1.5, 66.35, 9, 16, 0.1), TOP('@2:doğru', -1.5, 66.2, 9.2, 14, 0.4, 'happyVillager')]}),
      ...[-3, -2, -1, 0, 1, 2].map((n) => { const x = Math.round(EKR(SB, SOKAK, n + 0.5, 64.5, 9)[0]); return B(x - 100, 200, 606, String(n), 90, undefined, 4); }),
      ...ALTI([['Her bloğun bir numarası var', 'mavi', 8, '@0:top'], ['1.5 noktası: 1 numara', 'yesil', '@0:top', '@1:eksi'], ['-1.5 noktası: -2 numara', 'sari', '@1:eksi', '@1:java'], ['Java: -1, yan kapı!', 'pembe', '@1:java', '@2']], 790, 130), KART(300, 780, 1320, 'Math.floor(-1.5)  // -2', 'yesil', '@2', undefined, 82),
    ]}},
    {ad: 'cicek', gosteri: true, adim: 1, kod: D1, ortam: OC, duzen: 'esit', on: 0.5, art: 1.4, c: [
      'Bu değnek önüm açık mı diye söylüyor. Karşımda bir çiçek var, deniyorum.',
      ['Dur diyor, küçücük bir çiçek için! Soruyu değiştiriyorum. hasCollision, yani çarpışması var mı? Dünyayı ve üç sayıyı ister.', null, 0.3],
      ['Şimdi yürü dedi. İlerideki taşın önüne geçiyorum.', null, 0.2],
      ['Yine yürü diyor, burnumu çarpacağım!', null, 0.8],
      ['Eksi taraftayım, yan kapıya sormuş. Aşağı yuvarlıyorum. İşte, dur dedi!', null, 0.2],
    ], i: [['@0:çiçek', 'fare', 'oyun'], CAL('@0:deniyorum'), SOH('@1:dur'), ['@1:değiştiriyorum', 'degistir', 9, '!w.getBlock(x, y, z).isAir()', 'w.getBlock(x, y, z).hasCollision(w, x, y, z)'], CAL('@2:şimdi'), SOH('@2:yürü'), BAS('@2:ilerideki', 'git/-0.4/11.6'), CAL('@3:yine'), SOH('@3:yürü'), ['@4:eksi', 'fare', '5:k.x'], ['@4:aşağı', 'degistir', 5, 'k.x', 'Math.floor(k.x)'], CAL('@4:işte'), ['@4:dedi', 'kutla', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende, topun duvar sorusunu düzelt. Üç sayıyı da aşağı yuvarla, sonra o bloğun çarpışması var mı diye sor.',
      'Top otun içinden geçsin, sohbette on iki yazsın.',
    ], i: [['@0:duvar', 'isaret', '3:return !c.getWorld()'], ['@0:üç', 'fare', '1:x, y, z'], ['@0:çarpışması', 'fare', '3:isAir'], OY_('@1:top'), GOR('@1:sohbette')]},
    // ---- 2: yakına çok, uzağa az ----
    {ad: 'kamp', bolum: 'Kamp ateşi', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Kamp ateşi yanıyor. Dibindeki terliyor, ortadaki ısınıyor, uçtaki üşüyor.',
      'Topun patlaması ise zil gibi. Duyan herkese aynı, on altı can!',
      'Payı bulalım. Uzaklığı yarıçapa böl, birden çıkar. Dibinde bir, yarı yolda yarım, kenarda sıfır.',
    ], perde: {gorsel: [
      OYUN(...KAMP, 'Kamp ateşi', {bak: KB, olcek: 0.7, ek: [[0, [...BOS, ...ATESI]], ['@0:dibindeki', ZEMIN(2, 3, 'wool', 14)], ['@0:ortadaki', ZEMIN(4, 6, 'wool', 1)], ['@0:uçtaki', ZEMIN(7, 9, 'wool', 3)], ['@1', ZEMIN(2, 9, 'wool', 14)], ['@2:uzaklığı', [...ZEMIN(2, 3, 'wool', 14), ...ZEMIN(4, 6, 'wool', 1), ...ZEMIN(7, 9, 'wool', 3)]]],
        canlilar: [KISI(2.9, 'Ece', {salla: ['@0:dibindeki', '@1:duyan', '@2:dibinde']}), KISI(5.4, 'Can', {salla: ['@0:ortadaki', '@1:duyan', '@2:yarı#2']}), KISI(8.2, 'Kaan', {salla: ['@0:uçtaki', '@1:duyan', '@2:kenarda']})],
        parcacik: [...YAK(4, 8, 0.5, 64.6, 1.5, 18, 0.25), ...BUM('@1', 1.5, 65), ...['@1:zil', '@1:duyan'].flatMap((z) => [TOP(z, 0.5, 65.4, 1.5, 16, 0.5, 'note')])]}),
      ...ALTINA(KB, KAMP, [[2.9, '16', 'pembe', '@1:duyan', '@2-4'], [5.4, '16', 'pembe', '@1:duyan', '@2-4'], [8.2, '16', 'pembe', '@1:duyan', '@2-4'], [2.9, '1', 'yesil', '@2:dibinde'], [5.4, '0.5', 'sari', '@2:yarı#2'], [8.2, '0', 'mavi', '@2:kenarda']], 100, 645),
      ...ALTI([['Yakına çok, uzağa az', 'turuncu', 8, '@1'], ['Zil: herkese aynı', 'pembe', '@1', '@2']], 820, 130), KART(310, 820, 1300, 'pay = 1 - uzaklik / yaricap', 'yesil', '@2', undefined, 74),
    ]}},
    {ad: 'isit', gosteri: true, adim: 2, kod: D2, ortam: OK_, duzen: 'esit', on: 0.5, art: 1, c: [
      'Bu ateş, kimi ne kadar ısıttığını yazıyor. Ece dibinde, Kaan en uçta. Bakalım.',
      ['İkisi de yüzde yüz ısınmış! Payı yazıyorum. Bir, eksi uzaklık bölü yarıçap.', null, 0.3],
      ['Şimdi Ece yetmiş beş, Kaan on. Adil, ama on o kadar az ki Kaan farkına bile varmaz.', null, 0.2],
      ['Bir taban koyuyorum, en az dörtte bir. Math max, iki sayıdan büyüğünü verir.', null, 0.2],
      ['İşte, Kaan da yirmi beş oldu!', null, 0.2],
    ], i: [['@0:ece', 'fare', 'oyun'], CAL('@0:bakalım'), SOH('@1:ikisi'), ['@1:payı', 'degistir', 8, 'pay = 1;', 'pay = 1 - uzaklik(ates, v.getPosition()) / yaricap;'], CAL('@2:şimdi'), SOH('@2:kaan'), ['@3:taban', 'ekle', 8, '\n' + IK + 'pay = Math.max(0.25, pay);'], ['@3:büyüğünü', 'fare', '10:Math.max'], CAL('@4:işte'), SOH('@4:kaan'), ['@4:oldu', 'kutla', 'oyun']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Patlama herkese on altı veriyor. Her varlığın payını bul, en az dörtte bir olsun, hasarı onunla çarp.',
      'Uzaklığı ölçen fonksiyon aşağıda hazır. Ona patlama noktasını ve varlığın yerini ver.',
    ], i: [['@0:patlama', 'isaret', '13:v.damageAs(atan, hasar);', '@1'], ['@0:payını', 'fare', '13:hasar'], GOR('@1:uzaklığı'), ['@1:patlama', 'fare', '1:m, atan'], ['@1:varlığın', 'fare', '9:v = l.get']]},
    {ad: 'soru', soru: 3, duzen: 'soru', c: ['Hızlı bir hesap. Yarıçap dört blok, zombi patlamadan üç blok uzakta. Hasarın ne kadarını alır?']},
    // ---- 4: siper ----
    {ad: 'siper', bolum: 'Ateşi görmeyen ısınmaz', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Kamp ateşine dön. Araya bir duvar girerse, ateş iki adım ötende olsa da ısınmazsın.',
      'Top bunu bilmiyor. Yalnız uzaklığa bakıyor, duvarın arkasındakini de yakıyor.',
      'Çare, ateşten ona doğru küçük adımlarla yürümek. Her adımda sor, burası duvar mı? Bir tanesi bile duvarsa, arkası siperdir.',
    ], perde: {gorsel: [
      OYUN(330, 40, 1260, 690, 'Kamp ateşi', {bak: YAN(4, -4.6, 3, 19), olcek: 0.7, ek: [[0, [...BOS, ...ATESI]], ['@0:duvar', ORME(4)], ['@0:ısınmazsın', ZEMIN(5, 8, 'wool', 3)], ['@1:yakıyor', ZEMIN(5, 8, 'wool', 14)], ['@2', ZEMIN(5, 8, 'grass')], ['@2:arkası', ZEMIN(5, 8, 'wool', 5)]],
        canlilar: [KISI(6.4, 'Can', {salla: ['@0:ateşine', '@1:yakıyor', '@2:siperdir']})],
        parcacik: [...YAK(4, 20, 0.5, 64.6, 1.5, 18, 0.25), ...BUM('@1:top', 1.6, 65), ...BUM('@1:yakıyor', 6.2, 65.2), ...['@2:küçük', '@2:her', '@2:sor', '@2:burası'].flatMap((z, i) => YAK(z, 5 - i, 0.5, 65.4, 2.2 + i * 0.5, 10, 0.04, 'endRod')), ...YAK('@2:duvarsa', 3, 0.5, 65.4, 3.85, 26, 0.16), TOP('@2:arkası', 0.5, 66, 6.2, 14, 0.4, 'happyVillager')]}),
      ...ALTI([['Araya duvar girdi: ısınmaz', 'mavi', 8, '@1'], ['Top: iki blok uzakta, yak!', 'pembe', '@1', '@2'], ['Adım adım sor: duvar mı?', 'sari', '@2', '@2:bir'], ['Bir duvar yeter: siper', 'yesil', '@2:bir']], 800, 130),
    ]}},
    {ad: 'cetvel', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Peki yoldaki noktayı nasıl bulursun? İkiden ona gidiyorsun, fark sekiz. Yolun yarısında dört eklersin, altıdasın.',
      'Yani başlangıç, artı fark çarpı oran. Oran sıfırdan bire yürürken, sen de baştan hedefe yürürsün.',
    ], perde: {gorsel: [
      OYUN(120, 40, 1060, 690, 'Yol', {bak: [[0, -6.2, 6.4, -90, 19, 3.6]], olcek: 0.7, ek: [[0, [...BOS, ...ZEMIN(2, 2, 'wool', 11), ...ZEMIN(10, 10, 'wool', 14)]], ['@0:yarısında', ZEMIN(6, 6, 'wool', 4)]],
        canlilar: [{tur: 'player', ad: 'Sen', x: 0.5, z: 2.5, yon: 0, yol: [['@0:ona', 2.5 - 2, 2.5], ['@0:yarısında', 0.5, 6.5], ['@1:oran', 0.5, 6.5], ['@1:oran+16', 0.5, 2.5], ['@1:sıfırdan', 0.5, 2.5], ['@1!', 0.5, 10.5]]}]}),
      KUTU(1290, 70, 260, 'oran', 'sari', 8, [[8, '0'], ['@0:yarısında', '0.5'], ['@1:oran+16', '0'], ['@1:bire', '0.25'], ['@1:sen', '0.5'], ['@1:hedefe', '1']]), KUTU(1290, 410, 260, 'yer', 'mavi', 8, [[8, '2'], ['@0:yarısında', '6'], ['@1:oran+16', '2'], ['@1:bire', '4'], ['@1:sen', '6'], ['@1:hedefe', '10']]),
      B(0, 1920, 810, '2 ile 10 arası: fark 8', 130, 'mavi', 8, '@0:yolun'), KART(290, 810, 1340, '2 + (10 - 2) * 0.5  // 6', 'sari', '@0:yolun', '@1', 82), KART(290, 810, 1340, 'baslangic + fark * oran', 'yesil', '@1', undefined, 84),
    ]}},
    {ad: 'ip', gosteri: true, adim: 4, kod: D4, ortam: OI, duzen: 'esit', on: 0.4, art: 1, c: [
      'Benden Ece\'ye kalplerden bir ip çekiyorum. Olmadı, on üç kalp de üstümde kaldı!',
      ['Başlangıca, farkın orana düşen parçasını ekliyorum. İki eksende de aynı hesap.', null, 0.3],
      ['İşte ip! Ama camın içinden geçti gitti. Her noktada soruyorum, duvarsa ip kopsun.', null, 0.3],
      ['Cama gelince koptu. Bir duvar yetti!', null, 0.3],
    ], i: [CAL('@0:çekiyorum'), OY_('@0:olmadı'), ['@1:başlangıca', 'degistir', 6, 'a.x', 'a.x + (b.x - a.x) * o'], ['@1:iki', 'degistir', 7, 'a.z', 'a.z + (b.z - a.z) * o'], CAL('@2:işte'), OY_('@2:camın'), ['@2:her', 'ekle', 8, IK + 'if (duvarMi(c, x, a.y + 1, z)) return c.send("§cİp duvara takıldı");\n'], CAL('@3:cama'), SOH('@3:koptu'), ['@3:yetti', 'kutla', 'oyun']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Patlamadan varlığa giden yolu yürü. Bir yerde duvar varsa hayır de, yol bitince evet.',
      'Yolu çeyrek blokluk adımlara böl, yani adım sayısı, uzaklık çarpı dört. Hedefin ayağı değil gövdesi, bir blok yukarısı.',
    ], i: [['@0:patlamadan', 'fare', '1:m, k'], ['@0:hayır', 'isaret', '3:return true;', '@1'], GOR('@1:hedefin'), OY_('@1:gövdesi')]},
    // ---- 5: patlayan ateş topu ----
    {ad: 'ucyer', bolum: 'Patlayan ateş topu', gosteri: true, adim: 5, kod: B5, ortam: O5, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Şimdi parçalar birleşiyor. Top üç yerde patlar. Duvara gelince, duvarın önünde. Birine değince, olduğu yerde. Menzili bitince, havada.',
      'Menzil, topun gidebileceği en uzun yoldur. Bizimki on sekiz blok.',
    ], perde: {gorsel: UCLU([
      ['Duvar', 'Bir adım önünde', 4, {bak: YAN(), olcek: 0.6, ek: [[0, [...BOS, ...ORME(8)]]], canlilar: [SENI()], parcacik: [...UC('@0:duvara', 2, 7.2, 12), ...BUM(ZA('@0:duvara', 38), 7.3, 65.3)]}],
      ['Hedef', 'Değdiği yerde', '@0:birine', {bak: YAN(), olcek: 0.6, ek: [[0, BOS]], canlilar: [SENI(), {tur: 'zombie', x: 0.5, z: 7, yon: 180}], parcacik: [...UC('@0:birine', 2, 6.2, 10), ...BUM(ZA('@0:birine', 32), 6.4, 65.3)]}],
      ['Menzil', 'Yolu bitince', '@0:menzili', {bak: YAN(), olcek: 0.6, ek: [[0, BOS]], canlilar: [SENI()], parcacik: [...UC('@0:menzili', 2, 8, 14, 2), ...BUM(ZA('@0:menzili', 30), 8.2, 65.3), ...UC('@1', 2, 8, 14), ...BUM(ZA('@1', 44), 8.2, 65.3)]}],
    ], 150)}},
    {ad: 'icinde', gosteri: true, adim: 5, kod: DOK, ortam: OD, duzen: 'esit', on: 0.5, art: 0.8, c: [
      'Bu top bitmiş gibi duruyor. Camın dibinde bir zombi var, atıyorum.',
      ['Patladı, ama dibindeki zombiye hiçbir şey olmadı!', null, 0.4],
    ], i: [OY_('@0:zombi'), CAL('@0:atıyorum'), OY_('@1:dibindeki')]},
    {ad: 'dokun', bolum: 'Suçlu satır', gosteri: true, adim: 5, kod: DOK, ortam: OD, duzen: 'kod', c: ['Top camın tam içinde patlamış, o yüzden her yanda duvar görüyor. Suçlu satır hangisi? Üstüne dokun.'], i: [['@0', 'fare', '3:function']],
      dokun: {dogru: ['13:return patla(c, m, atan'], yakin: ['12:if (duvarMi(c, m.x', '5:var once'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende, iki fonksiyon da boş. İlki topu bir adım yürütür. Duvar, hedef ya da menzil çıkarsa patlatır, çıkmazsa sonraki tick\'e geçer.',
      'İkincisi çevredekileri gezer. Atanı, cansızı ve siperdekini atlar, kalana payı kadar hasar verir.',
      'Yarıçap dört, hasar on altı olsun.',
    ], i: [['@0:ilki', 'isaret', '3:function ilerle(c, m, atan)', '@1'], ['@0:menzil', 'fare', '1:MENZIL'], ['@1:ikincisi', 'isaret', '8:function patla(c, m, atan', '@2'], GOR('@1:siperdekini'), ['@2:yarıçap', 'fare', '8:yaricap']]},
    // ---- 6: buz topu ----
    {ad: 'sandalye', bolum: 'Zor hali: buz topu', gosteri: true, adim: 6, kod: B6, ortam: O6, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Düğün var, komşudan üç sandalye ödünç aldın. Geri verirken bütün salonu toplarsan, kendi sandalyen de gider!',
      'O yüzden ne aldıysan yerini kâğıda yaz. Akşam yalnız kâğıttakiler geri döner.',
      'Peki birinin yerinde artık bir çiçek duruyorsa? Ona dokunma. Vermeden önce bak, hâlâ sandalye mi?',
    ], perde: {gorsel: [
      OYUN(140, 40, 1050, 690, 'Salon', {bak: YAN(4.6, -4.2, 2.8, 20), olcek: 0.7, ek: [[0, [...BOS, ...D3('planks', -3, 63, -1, 3, 63, 11), SAN(1, 'quartz_stairs')]], ['@0:üç', [SAN(4)]], ['@0:üç+10', [SAN(6)]], ['@0:üç+20', [SAN(8)]], ['@0:bütün', [SAN(4, 'air'), SAN(6, 'air'), SAN(8, 'air')]], ['@0:kendi', [SAN(1, 'air')]], ['@1', [SAN(1, 'quartz_stairs'), SAN(4), SAN(6), SAN(8)]], ['@1:yalnız', [SAN(4, 'air')]], ['@1:kâğıttakiler', [SAN(6, 'air')]], ['@1:geri', [SAN(8, 'air')]], ['@2', [SAN(4), SAN(6), SAN(8)]], ['@2:çiçek', [SAN(6, 'red_flower')]], ['@2:vermeden', [SAN(4, 'air')]], ['@2:hâlâ', [SAN(8, 'air')]]],
        canlilar: [{tur: 'player', ad: 'Sen', x: 2.4, z: 2.6, yon: 90, salla: ['@0:üç', '@0:bütün', '@1:yalnız', '@2:vermeden']}],
        parcacik: [...[4, 6, 8].map((z) => TOP('@0:bütün', 0.5, 64.6, z + 0.5, 8, 0.3, 'cloud')), TOP('@0:kendi', 0.5, 64.8, 1.5, 10, 0.4, 'angryVillager'), TOP('@1:yalnız', 0.5, 64.6, 4.5, 8, 0.3, 'cloud'), TOP('@1:kâğıttakiler', 0.5, 64.6, 6.5, 8, 0.3, 'cloud'), TOP('@1:geri', 0.5, 64.6, 8.5, 8, 0.3, 'cloud'), TOP('@2:dokunma', 0.5, 64.9, 6.5, 12, 0.35, 'happyVillager'), TOP('@2:vermeden', 0.5, 64.6, 4.5, 8, 0.3, 'cloud'), TOP('@2:hâlâ', 0.5, 64.6, 8.5, 8, 0.3, 'cloud')]}),
      KAGIT(1270, 90, 500, 'Ödünç', [['4. sıra', '@1:yerini'], ['6. sıra', '@1:kâğıda'], ['8. sıra', '@1:yaz']], 8, [[1, '@1:yalnız'], [2, '@1:kâğıttakiler'], [3, '@1:geri'], [1, '@2'], [2, '@2:çiçek'], [3, '@2:hâlâ']]),
      ...ALTI([['Üç ödünç, biri senin', 'mavi', 8, '@0:bütün'], ['Hepsini topladı!', 'pembe', '@0:bütün', '@1'], ['Ne aldıysan yaz', 'sari', '@1', '@1:akşam'], ['Yalnız listedekiler', 'yesil', '@1:akşam', '@2'], ['Hâlâ sandalye mi?', 'turuncu', '@2']]),
    ]}},
    {ad: 'hali', gosteri: true, adim: 6, kod: D6A, ortam: OH, duzen: 'esit', on: 0.5, art: 1, c: [
      'Yola kırmızı halı seriyorum, üç saniye sonra toplanacak. Uçtaki mavi halı ise benim.',
      ['Topladı, ama mavi halım da gitti! Kod, gördüğü her halıyı alıyor.', null, 0.6],
      ['Serdiğim her yeri listeye yazıyorum. Toplarken yalnız o listeyi geziyorum.', null, 0.2],
      ['Araya biri elmas koyarsa? Silmeden önce soruyorum, hâlâ halı mı?', null, 0.3],
      ['Seriyorum, elması da koyuyorum. Halı gitti, elmasla mavi halım yerinde!', null, 0.2],
    ], i: [CAL('@0:seriyorum'), OY_('@0:uçtaki'), OY_('@1:mavi'), ['@1:gördüğü', 'fare', '21:minecraft:carpet'], ['@2:listeye', 'ekle', 8, IK + 'yerler.push(z);'], ['@2:toplarken', 'kod', D6B], ['@2:yalnız', 'isaret', '21:yerler.forEach(function (z)', '@2!'], ['@3:silmeden', 'arasina', 23, AL6, HALIMI], CAL('@4:seriyorum'), BAS('@4:elması', 'fonk/elmas'), OY_('@4:halı'), ['@4:yerinde', 'kutla', 'oyun']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. Döngüde su olan yeri bul, buza çevir, yerini listeye yaz. Suyun yüzeyi altmış üçte.',
      'Çözerken listeyi gez, hâlâ buz olan yeri suya döndür.',
      'Atınca iki düğmeyi de dene. Buzun yerine tahta koy, on saniye geç. Tahta yerinde kalmalı.',
    ], i: [['@0:döngüde', 'isaret', '15:for (var dz = -3; dz <= 3; dz++)', '@1'], ['@0:listeye', 'fare', '9:yerler'], ['@1:çözerken', 'isaret', '24:function coz(c, yerler)', '@2'], ['@2:tahta', 'fare', 'panel:fonk/kir'], ['@2:saniye', 'fare', 'panel:sonra/200']]},
    // ---- Kendi oyununda ----
    {ad: 'sira7', bolum: 'Kendi oyununda yap', gorev: 7, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi dünyana geç. İki fonksiyonu ateş topu scriptine koy, otların arasından ve eksi koordinatta at.',
      'Sonra bir zombi duvarın önüne, biri arkasına. Arkadaki hiç yanmamalı. Yaptıkça işaretle.',
    ], i: [['@0:iki', 'fare', 'madde-0'], ['@0:otların', 'fare', 'madde-1'], ['@0:eksi', 'fare', 'madde-2'], ['@1:zombi', 'fare', 'madde-3'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 5, kod: C5, ortam: OS, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Bloğa hava mı diye değil, geçilir mi diye sor. Top duvarın önünde, bir önceki yerinde patlar.',
      'Yakına çok, uzağa az, siperdekine hiç. Geçici değiştirdiğin her şeyin de listesini tut.',
    ], perde: {gorsel: OZET([['Math.floor, sonra hasCollision', '@0:bloğa'], ['Patlama bir önceki yerde', '@0:duvarın'], ['1 - uzaklık / yarıçap, tabanıyla', '@1:yakına'], ['Siper için araya sen bak', '@1:siperdekine'], ['Ödünç aldığını listeye yaz', '@1:geçici']], 66)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Topun artık duvarı da siperi de biliyor. Eline sağlık! Peki ya hedef kendini korursa? Sıradaki derste kalkanın ve zırhın içine gireceksin.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos'},
      durum: [
        {kod: '! *c\\.getWorld\\(\\)\\.getBlock\\(x, y, z\\)\\.isAir', ad: 's1-bos', yer: '~isAir'}, {hata: null, kod: '\\bc\\.getBlock', ad: 's1-kimde', yer: '~c.getBlock', yazi: 'Blok dünyadadır: w.getBlock(...)'}, {hata: null, kod: '= *floor\\(', ad: 's1-math', yer: '~floor(', yazi: 'Yuvarlama Math içinde: Math.floor(x)'}, {hata: null, kod: 'hasCollision\\( *(?:\\)|b?x\\b)', ad: 's1-dort', yer: '~hasCollision', yazi: 'Dört şey ister: hasCollision(w, bx, by, bz)'},
        {hata: null, kod: 'hasCollision\\( *c *,', ad: 's1-dunya', yer: '~hasCollision', yazi: 'Önce dünya: hasCollision(w, bx, by, bz)'}, {kod: 'hasCollision(?!\\s*\\()', ad: 's1-parantez', yer: '~hasCollision'}, {kod: 'isAir', ad: 's1-hava', yer: '~isAir', iyi: true}, {kod: 'return *! *w', ad: 's1-ters', yer: '~return !'}, {kod: '\\n *w\\.getBlock\\([^\\n]*hasCollision', ad: 's1-donmedi', yer: '~hasCollision'}, {kod: 'Math\\.(?:round|ceil)', ad: 's1-yukari', yer: '~Math.'}, {kod: 'Math\\.floor\\( *x *\\)[\\s\\S]*Math\\.floor\\( *x *\\)', ad: 's1-kopya', yer: '~by'},
        {kod: 'Math\\.floor[\\s\\S]*getBlock\\( *x *,', ad: 's1-ham', yer: '~getBlock(x', iyi: true}, {neden: '^x -1\\.5', kod: 'parseInt|trunc|\\| *0', ad: 's1-kusur', yer: '~parseInt'}, {neden: '^x -1\\.5', ad: 's1-yuvarla', yer: '~getBlock', iyi: true}, {neden: '^\\(-4\\.5', ad: 's1-yarim', yer: '~getBlock', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-bos'},
      durum: [
        {kod: 'damageAs\\(atan, *hasar\\)', yok: 'uzaklik\\(m, v', ad: 's2-bos', yer: '~v.damageAs'}, {hata: null, kod: 'uzaklik\\( *m *, *v *\\)', ad: 's2-yer', yer: '~uzaklik(m, v)', yazi: 'Varlığın yeri: v.getPosition()'}, {hata: null, kod: 'uzaklik\\( *v', ad: 's2-iki', yer: '~uzaklik(v', yazi: 'İki yer ister: uzaklik(m, v.getPosition())'}, {hata: null, neden: '"getPosition" from undefined|"v" tanımsız', ad: 's2-erken', yer: '~var pay', yazi: 'v döngünün içinde doluyor'}, {kod: 'uzaklik\\(m, atan', ad: 's2-kimin', yer: '~atan.getPosition'},
        {kod: 'v\\.damageAs\\([\\s\\S]*v\\.damageAs\\(', ad: 's2-cift', yer: '~v.damageAs(atan, hasar);'}, {kod: 'Math\\.min', ad: 's2-min', yer: '~Math.min'}, {kod: '\\( *1 *- *uzaklik[^;\\n]*\\) */', ad: 's2-parantez', yer: '~(1 - '}, {kod: '\\* *yaricap', ad: 's2-carpi', yer: '~* yaricap'}, {kod: 'hasar *- *uzaklik', ad: 's2-cikar', yer: '~hasar - '}, {kod: 'pay *= *uzaklik', ad: 's2-ters', yer: '~var pay'}, {kod: 'damageAs\\(atan, *hasar\\)', ad: 's2-kullan', yer: '~v.damageAs', iyi: true},
        {kod: 'hasar *\\+', ad: 's2-topla', yer: '~hasar +'}, {kod: 'damageAs\\(atan, *(?:Math|pay)[^\\n]*', yok: 'hasar *\\*|\\* *hasar', ad: 's2-kucuk', yer: '~v.damageAs'}, {kod: 'Math\\.max\\( *(?:0?\\.(?!25)|[1-9])', ad: 's2-dortte', yer: '~Math.max'}, {neden: '^Kenardaki[^\\n]*Giden: 0\\.0', ad: 's2-atladi', yer: '~pay <'}, {neden: '^Kenardaki', ad: 's2-taban', yer: '~v.damageAs', iyi: true}, {hata: null, neden: 'Zamanlanmış işte', ad: 'icerde'},
      ],
    },
    3: {soru: ['s3-ters', 's3-dogru', 's3-hic'], ipucu: ['s3-ipucu']},
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos'},
      durum: [
        {kod: 'acikMi\\(c, m, k\\)\\s*\\{\\s*return true;\\s*\\}', ad: 's4-bos', yer: '~return true'}, {hata: null, kod: 'duvarMi\\( *m\\.', ad: 's4-c', yer: '~duvarMi(m', yazi: 'İlk sırada c var: duvarMi(c, ...)'}, {kod: 'return *! *duvarMi', ad: 's4-erken', yer: '~return !duvarMi'}, {kod: 'return false;\\s*(?:\\}\\s*)?(?:else\\s*(?:\\{\\s*)?)?return true;\\s*\\}\\s*\\}', ad: 's4-erken', yer: '~return true'}, {kod: '! *duvarMi', ad: 's4-ters', yer: '~!duvarMi'}, {kod: 'duvarMi\\([^\\n]*return true', ad: 's4-cevap', yer: '~return true'}, {kod: '\\bbreak\\b', ad: 's4-kir', yer: '~break'},
        {neden: '^Camın arkasındaki', kod: 'm\\.x - k\\.x', ad: 's4-geri', yer: '~m.x - k.x'}, {kod: 'duvarMi\\(c, *k\\.x *,', ad: 's4-hedef', yer: '~duvarMi(c, k.x'}, {kod: 'k\\.y *- *1', ad: 's4-yeralti', yer: '~k.y - 1'}, {kod: 'uzaklik\\(m, k\\) */', ad: 's4-bol', yer: '~uzaklik(m, k)'}, {kod: 'adim */ *i', ad: 's4-oran', yer: '~adim / i'}, {kod: '\\(k\\.x - m\\.x\\) *[,)]', ad: 's4-oransiz', yer: '~k.x - m.x'}, {kod: 'duvarMi\\(c, *\\(k\\.x', ad: 's4-bas', yer: '~duvarMi(c, (k'}, {kod: 'm\\.x \\+ k\\.x', ad: 's4-fark', yer: '~m.x + k.x'}, {kod: 'k\\.x - m\\.x\\) *\\*[^\\n]*k\\.x - m\\.x', ad: 's4-eksen', yer: '~m.z +'},
        {yok: 'return true', ad: 's4-son', yer: '~function acikMi', iyi: true}, {neden: '^Alçak taş', ad: 's4-govde', yer: '~duvarMi(c, m.x', iyi: true}, {neden: '^Köylü yukarıda|^Patlamanın hemen', ad: 's4-boy', yer: '~duvarMi(c, m.x', iyi: true}, {hata: null, neden: 'Zamanlanmış işte', ad: 'icerde'}, {neden: '^Camın arkasındaki', ad: 's4-yol', yer: '~duvarMi('},
        {neden: '^Yol direğin', ad: 's4-seyrek', yer: '~uzaklik(m, k)'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos'},
      durum: [
        {kod: 'ilerle\\(c, m, atan\\)\\s*\\{\\s*\\}[\\s\\S]*efekt\\(c, m\\);\\s*\\}\\s*function main', ad: 's5-bos', yer: '~function ilerle'}, {kod: 'ilerle\\(c, m, atan\\)\\s*\\{\\s*\\}', ad: 's5-ilerle', yer: '~function ilerle', iyi: true}, {hata: null, kod: 'scheduleScript\\([^,\\n]*, *ilerle *\\)', ad: 's5-kayitsiz', yer: '~scheduleScript', yazi: 'Kaydı da taşı: function (c2) { ilerle(c2, m, atan); }'}, {hata: null, neden: 'Zamanlanmış işte', ad: 'icerde'}, {kod: 'once *= *m *;', ad: 's5-ayni', yer: '~once = m'}, {kod: '\\+=[\\s\\S]*var once', ad: 's5-gec', yer: '~var once'}, {neden: ' 0 kez', yok: 'scheduleScript', ad: 's5-durdu', yer: '~function ilerle', iyi: true},
        {neden: ' [2-9] kez|yoluna devam|Birden çok|döngüsü sürüyor', kod: '(?:\\)|\\n) *patla\\(c, (?:once|m), atan', ad: 's5-don', yer: '~) patla(c'}, {kod: 'duvarMi\\(c, m\\.x, m\\.y, m\\.z\\)\\)[^;]*patla\\(c, m,', ad: 's5-icinde', yer: '~duvarMi(c, m.x, m.y, m.z)'}, {kod: 'efekt\\(c, m\\);\\s*\\}\\s*function main', ad: 's5-patla', yer: '~efekt(c, m)', iyi: true}, {yok: 'duvarMi\\(c, m\\.x, m\\.y', ad: 's5-duvar', yer: '~iz(c, m)', iyi: true},
        {neden: '^Yakındaki 16\\.0, uzaktaki 16', ad: 's5-pay', yer: '~v.damageAs', iyi: true}, {neden: '^Yakındaki', yok: 'Math\\.max', ad: 's5-taban', yer: '~v.damageAs', iyi: true}, {neden: '^Yakındaki', kod: 'm\\.z \\+=', ad: 's5-sayi', yer: '~patla(c, once'}, {neden: '^Camın arkasındaki', ad: 's5-siper', yer: '~var v = l.get', iyi: true}, {neden: '^Yoldaki|^Top menzili', kod: '&& *m\\.yol', ad: 's5-ve', yer: '~&& m.yol'}, {neden: '^Yoldaki', ad: 's5-hedef', yer: '~MENZIL) return', iyi: true},
        {neden: '^Top menzili', yok: 'yol *(?:\\+\\+|\\+=|= *m)|\\+\\+ *m\\.yol', ad: 's5-say', yer: '~m.z +=', iyi: true}, {neden: '^Top menzili', ad: 's5-menzil', yer: '~carpti(c, m, atan))', iyi: true}, {neden: '^Duvarın dibinden', ad: 's5-atan', yer: '~isLivingBase()) continue', iyi: true}, {neden: '^Top uçarken', ad: 's5-iz', yer: '~m.yol++', iyi: true}, {neden: '^Doğuya', ad: 's5-eksen', yer: '~m.z +=', iyi: true}, {neden: '^Atan patlamanın', ad: 's5-atla', yer: '~) return;', iyi: true},
        {neden: '^Köylü hasar aldı ama', ad: 's5-sahipsiz', yer: '~v.damage('}, {neden: '^Top beş tickte', ad: 's5-birden', yer: '~function ilerle', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos'},
      durum: [
        {kod: 'dz\\+\\+\\)\\s*\\{\\s*\\}', ad: 's6-bos', yer: '~for (var dz'}, {hata: null, kod: 'setBlock\\( *(?:x|dx|y\\[)', ad: 's6-sira', yer: '~setBlock(', yazi: 'Blok ilk sırada: w.setBlock(buz, x + dx, 63, z + dz)'}, {hata: null, kod: 'push\\( *[^\\[\\s][^\\[\\]\\n]*,', ad: 's6-ikili', yer: '~yerler.push', yazi: 'İkisi tek eleman olsun: yerler.push([x + dx, z + dz])'}, {hata: null, neden: '\\b(?:buz|su)"? is not defined', ad: 's6-su', yer: '~setBlock(', yazi: 'coz içinde su bloğunu hazırla'}, {hata: null, neden: 'Zamanlanmış işte', ad: 'icerde'},
        {kod: 'getBlockId\\(\\) *[!=]==? *"(?!minecraft:)', ad: 's6-tamad', yer: '~getBlockId() ', yazi: 'Tam adı: minecraft: ile başlar'}, {kod: '=== *"minecraft:water" *\\) *continue', ad: 's6-ters', yer: '~continue'}, {kod: 'Math\\.floor\\(m\\.y\\)', ad: 's6-yuzey', yer: '~Math.floor(m.y)'}, {kod: 'getBlock\\( *dx', ad: 's6-nokta', yer: '~getBlock(dx'}, {neden: '^Havuzda 0', ad: 's6-koy', yer: '~yerler.push', iyi: true}, {neden: '^Havuz 35', ad: 's6-toprak', yer: '~w.setBlock(buz', iyi: true}, {kod: 'push\\(\\[ *dx', ad: 's6-goreli', yer: '~push([dx'},
        {neden: '^On saniye', kod: 'coz\\(c, yerler\\)\\s*\\{\\s*\\}', ad: 's6-coz', yer: '~function coz', iyi: true}, {neden: '^On saniye', yok: 'push\\(', ad: 's6-liste', yer: '~w.setBlock(buz', iyi: true}, {neden: '^On saniye', kod: '=== *"minecraft:water" *\\) *(?:\\{\\s*)?w\\.setBlock\\(su', ad: 's6-hangi', yer: '~setBlock(su'}, {neden: '^On saniye', ad: 's6-hepsi', yer: '~setBlock(su'}, {neden: '^Biri buzu', ad: 's6-tahta', yer: '~setBlock(su', iyi: true}, {neden: '^x 13', ad: 's6-tara', yer: '~function coz'},
      ],
    },
    7: {dogru: ['s7-dogru']},
  },
  tepki: {
    'icerde': {c: ['Top havadayken bir satır hata verdi. Kırmızı yazıda hangi satır olduğu yazıyor, oraya bak.'], i: [GOR('@0:kırmızı')]},
    'dokun-dogru': {c: ['Evet! Top camın içine girmiş, orada patlıyor. Bir önceki yerini versek, camın önünde patlardı.'], i: [['@0:top', 'isaret', '13:return patla(c, m', '@0:bir'], ['@0:bir', 'etiket', '13:return patla(c, m', 'once', 'yesil']]},
    'dokun-yakin': {c: ['Yaklaştın, bu satır işini doğru yapıyor. Peki patlamaya hangi yer veriliyor?'], i: [['@0:peki', 'odak', [12, 13]]]},
    'dokun-uzak': {c: ['Orası değil. Duvarı bulduğu yere bak. Patlama nerede oluyor?'], i: [['@0:duvarı', 'odak', [12, 13]]]},
    // ---- 1. Duvar mı, ot mu ----
    's1-dogru': {c: ['Otun içinden geçti, taşta durdu! Eksi tarafta da doğru kapıyı çalıyor.'], i: [KUT, SOH('@0:taşta')]},
    's1-bos': {c: ['Top yine otta takıldı. Hava mı diye değil, çarpışması var mı diye sor.'], i: YER('@0:hava')},
    's1-kimde': {c: ['Bloklar olayın içinde değil, dünyada durur. Dünyayı bir kutuya al, bloğu ondan iste.'], i: YER('@0:bloğu')},
    's1-math': {c: ['Aşağı yuvarlama tek başına tanınmıyor. Başına Math ve nokta koy.'].map((x) => [x, x.replace('Math', 'met')]), i: YER('@0:nokta')},
    's1-dort': {c: ['Bu soru dört şey ister. Başta dünya, sonra üç sayı.'], i: YER('@0:dört')},
    's1-parantez': {c: ['Soruyu parantezsiz yazınca cevap hep evet çıkar, top elinde patlar. Dört bilgiyi parantez içinde ver.'], i: YER('@0:dört')},
    's1-hava': {c: ['Yuvarlama tamam. Ama ot hâlâ yolu kesiyor, çünkü soru hâlâ hava mı. Çarpışmasını sor.'], i: YER('@0:çarpışmasını')},
    's1-ters': {c: ['Cevap ters dönmüş, top havayı duvar sanıyor. Baştaki ünlemi sil, çarpışma varsa evet demek yeter.'], i: YER('@0:baştaki')},
    's1-donmedi': {c: ['Soruyu sordun ama cevabı geri vermedin, top taşın içinden geçti. Satırın başına return yaz.'], i: YER('@0:satırın')},
    's1-yukari': {c: ['Bu emir yukarı da yuvarlıyor, top bir blok erken duruyor. Hep aşağı yuvarlayanı kullan.'], i: YER('@0:hep')},
    's1-kopya': {c: ['Kopyalarken aynı sayı kalmış. Her kutu kendi sayısını yuvarlasın.'], i: YER('@0:her')},
    's1-ham': {c: ['Yuvarladığın sayılar kutularda duruyor, ama kullanan yok. Bloğu ve çarpışmayı o kutularla sor.'], i: YER('@0:bloğu')},
    's1-kusur': {c: ['Bu yol küsuratı atıyor. Eksi bir buçuk, eksi bir oldu, yan kapı! Aşağı yuvarlayanı kullan.'], i: YER('@0:aşağı')},
    's1-yuvarla': {c: ['Ot geçildi! Ama sıfırın eksi tarafında yan kapıya soruyor. Üç sayıyı da aşağı yuvarla.'], i: YER('@0:üç')},
    's1-yarim': {c: ['Neredeyse tamam. Üç sayıdan biri hâlâ yuvarlanmamış, üçüne de bak.'], i: YER('@0:üç')},
    's1-dunya': {c: ['İlk sıraya olayı koydun, oysa çarpışma dünyaya sorulur. Dünyanın durduğu kutuyu yaz.'], i: YER('@0:dünyanın')},
    's1-ipucu': {c: ['Değnekteki satırı hatırla. Dünyayı kutuya al, üç sayıyı yuvarla, sonra çarpışmayı sor.'], i: [['@0:dünyayı', 'fare', '3:c.getWorld']]},
    's1-ipucu2': {c: ['Yuvarladığın sayıları yeni kutulara koy. Hem bloğu alırken hem sorarken o kutuları kullan.'], i: [['@0:yuvarladığın', 'fare', '1:x, y, z']]},
    's1-goster': {gosteri: true, kod: B1, ortam: O1, duzen: 'esit', c: [
      ['Dünyayı kutuya alıyorum, üç sayıyı aşağı yuvarlıyorum.', null, 0.2], ['O bloğun çarpışması var mı? Cevabını veriyorum.', null, 0.2], ['Atıyorum. Otu geçti, duvarda durdu!', null, 0.3],
    ], i: [['@0:dünyayı', 'degistir', 3, 'return !c.getWorld().getBlock(x, y, z).isAir();', 'var w = c.getWorld(),\n        ' + FL.join(',\n        ') + ';'], ['@1:çarpışması', 'ekle', 6, '\n    ' + SOR], CAL('@2'), SOH('@2:duvarda')]},
    // ---- 2. Yakına çok, uzağa az ----
    's2-dogru': {c: ['Dibindeki ağır yaralı, kenardaki hafif atlattı. İşte bu gerçek bir patlama!'], i: [KUT, OY_('@0:kenardaki')]},
    's2-bos': {c: ['İkisinden de on altı gitti, zil gibi. Vurmadan önce her birinin payını hesapla.'], i: YER('@0:vurmadan')},
    's2-yer': {c: ['Uzaklık iki yer ister. Varlığın kendisini değil, yerini ver.'], i: YER('@0:varlığın')},
    's2-iki': {c: ['Uzaklık iki yerin arasıdır, burada tek yer var. Başa patlama noktasını koy.'], i: YER('@0:başa')},
    's2-erken': {c: ['Payı döngüden önce sordun, o sırada elinde varlık yok. Döngünün içine, atlamanın altına al.'], i: YER('@0:döngünün')},
    's2-kimin': {c: ['Atanın uzaklığını ölçtün. Herkese kendi uzaklığına göre pay düşsün.'], i: YER('@0:herkese')},
    's2-cift': {c: ['İki hasar satırı var, eskisi herkese on altı vermeye devam ediyor. Onu sil.'], i: YER('@0:eskisi')},
    's2-min': {c: ['Bu, iki sayıdan küçüğünü seçer, kimse dörtte birden fazla alamaz. Büyüğünü seçen emri yaz.'], i: YER('@0:büyüğünü')},
    's2-parantez': {c: ['Parantez erken kapanmış. Sırası şöyle olsun. Uzaklığı yarıçapa böl, sonucu birden çıkar.'], i: YER('@0:uzaklığı')},
    's2-carpi': {c: ['Yarıçapla çarpınca pay eksiye düştü, herkes tabanda kaldı. Uzaklığı yarıçapa böl.'], i: YER('@0:uzaklığı')},
    's2-cikar': {c: ['Yalnız birkaç can eksildi, uzaktaki hâlâ çok alıyor. Uzaklığı yarıçapa bölüp bir oran bul, hasarı onunla çarp.'], i: YER('@0:uzaklığı')},
    's2-ters': {c: ['Tersine döndü, uzaktaki daha çok yanıyor. Bulduğun oranı birden çıkar.'], i: [OY_('@0'), ...YER('@0:bulduğun')]},
    's2-kullan': {c: ['Payı buldun, güzel. Ama hasar satırı onu kullanmıyor. Hasarı payla çarp.'], i: YER('@0:hasarı')},
    's2-topla': {c: ['Payı hasara ekledin, herkes on altıdan fazla aldı. Eklemek yerine çarp.'], i: YER('@0:eklemek')},
    's2-kucuk': {c: ['Herkesten bir canın azı gitti. Pay yalnız bir oran, onu hasarla çarp.'], i: YER('@0:onu')},
    's2-dortte': {c: ['Taban başka bir sayı olmuş. En az dörtte bir, yani sıfır virgül yirmi beş.'], i: YER('@0:en')},
    's2-atladi': {c: ['Payı küçük olanı hiç vurmadın. Atlamak yerine, payını dörtte bire yükselt.'], i: YER('@0:atlamak')},
    's2-taban': {c: ['Pay doğru, yakına çok gidiyor. Ama kenardakine neredeyse hiç kalmadı. En az dörtte bir ver.'], i: YER('@0:en')},
    's2-ipucu': {c: ['Kamp ateşindeki satırı hatırla. Bir, eksi uzaklık bölü yarıçap. Vurmadan hemen önce hesapla.'], i: [['@0:vurmadan', 'fare', '13:v.damageAs']]},
    's2-ipucu2': {c: ['Hasarı payla çarp. Payın yanına tabanı da koy, Math max ikisinden büyüğünü verir.'], i: [['@0:hasarı', 'fare', '13:hasar']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, duzen: 'esit', c: [
      ['Vurmadan önce payını buluyorum. Bir, eksi uzaklık bölü yarıçap.', null, 0.2], ['Hasarı payla çarpıyorum, en az dörtte bir.', null, 0.2], ['Atıyorum. Birine çok, ötekine az!', null, 0.3],
    ], i: [['@0:vurmadan', 'ekle', 12, IK + PAY + '\n'], ['@1:hasarı', 'degistir', 15, 'atan, hasar', 'atan, hasar * Math.max(0.25, pay)'], CAL('@2'), OY_('@2:birine')]},
    // ---- 3. Payı hesapla ----
    's3-dogru': {c: ['Evet! Yolun dörtte üçü gitmiş, dörtte biri kalmış. On altının dörtte biri, dört can.']},
    's3-ters': {c: ['Dörtte üç, gittiği yol. Uzaklaştıkça hasar artmasın, bunu birden çıkar.']},
    's3-hic': {c: ['Üç blok hâlâ yarıçapın içinde. Tam kenarda bile bir taban vardı, hatırla.']},
    's3-ipucu': {c: ['Uzaklığı yarıçapa böl, üç bölü dört. Sonra birden çıkar.']},
    // ---- 4. Duvarın arkası ----
    's4-dogru': {c: ['Camın önündeki yandı, arkasındaki kılını kıpırdatmadı. Duvar artık gerçek bir siper!'], i: [KUT, OY_('@0:arkasındaki')]},
    's4-bos': {c: ['Fonksiyon hep evet diyor, camın arkasındaki de yanıyor. Yolu adım adım yürüyen bir döngü kur.'], i: YER('@0:yolu')},
    's4-c': {c: ['Duvar sorusunun ilk sırası olayındır. Üç sayıdan önce onu da ver.'], i: YER('@0:üç')},
    's4-erken': {c: ['İlk adımda karar verip dönüyorsun, yolun gerisine bakan yok. Duvarsa hayır de. Evet demeyi döngünün dışına bırak.'], i: YER('@0:evet')},
    's4-ters': {c: ['Soru ters, duvar olmayan yerde hayır diyorsun. Ünlemi sil.'], i: YER('@0:ünlemi')},
    's4-cevap': {c: ['Cevaplar yer değiştirmiş. Duvar çıkarsa yol kapalıdır, hayır de. Sona gelirse evet.'], i: YER('@0:duvar')},
    's4-kir': {c: ['Döngü durdu, ama sonra yine evet dendi. Duvarı bulunca döngüden çıkma, doğrudan hayır dön.'], i: YER('@0:doğrudan')},
    's4-hedef': {c: ['Yalnız hedefin durduğu yere bakıyorsun, orada duvar yok. Aradaki noktaya bak, oranla birlikte yürüsün.'], i: YER('@0:aradaki')},
    's4-yeralti': {c: ['Bir çıkarınca yerin altına bakıyorsun, orası hep dolu. Gövde bir blok yukarıda, bir ekle.'], i: YER('@0:gövde')},
    's4-bol': {c: ['Bölünce tek adım kaldı, döngü hiç dönmedi. Çeyrek blokluk adım için dörtle çarp.'], i: YER('@0:çeyrek')},
    's4-oran': {c: ['Oran ters. Kaçıncı adımdaysan, onu toplam adıma böl. Sıfırdan bire doğru büyür.'], i: YER('@0:kaçıncı')},
    's4-geri': {c: ['Fark ters alınmış, hedeften uzağa yürüyorsun. Hedeften başlangıcı çıkar.'], i: YER('@0:hedeften#2')},
    's4-oransiz': {c: ['Farkın tamamını ekliyorsun, hep hedefe bakıyorsun. Farkı oranla çarp.'], i: YER('@0:farkı')},
    's4-bas': {c: ['Farkı buldun, ama başlangıç yok. Patlamanın yerinden başlayıp üstüne ekle.'], i: YER('@0:patlamanın')},
    's4-fark': {c: ['Hedefin yerini çarpıyorsun, nokta uzağa savruluyor. Çarpılacak olan, hedefle başlangıcın farkı.'], i: YER('@0:çarpılacak')},
    's4-eksen': {c: ['İki eksende de aynı fark yazılı. Her eksen kendi farkını kullansın.'], i: YER('@0:her')},
    's4-son': {c: ['Şimdi de kimse yanmıyor. Yol bitince evet demeyi unutmuşsun, döngünün altına yaz.'], i: YER('@0:yol')},
    's4-govde': {c: ['Alçak bir taş, gövdesi görünen birini korudu. Ayağına bakıyorsun. Hedefin yüksekliğine bir ekle.'], i: YER('@0:hedefin')},
    's4-boy': {c: ['Yükseklik yolda değişmiyor. O da patlamadan gövdeye doğru, oranla birlikte yürüsün.'], i: YER('@0:oranla')},
    's4-yol': {c: ['Camın arkasındaki hâlâ yanıyor, noktalar camdan geçmiyor. Başlangıç, artı fark çarpı oran. Üç eksene de bak.'], i: YER('@0:başlangıç')},
    's4-seyrek': {c: ['Adımların çok büyük, köşedeki direğin üstünden atladın. Uzaklığı dörtle çarp, çeyrek blokluk adımlar olsun.'], i: YER('@0:uzaklığı')},
    's4-ipucu': {c: ['Kalpten ipi hatırla. Bir döngü, içinde oran, sonra o noktada duvar sorusu.'], i: [['@0:döngü', 'fare', '1:m, k']]},
    's4-ipucu2': {c: ['Duvarsa döngünün içinde hayır de. Evet, döngü bittikten sonra. Yükseklikte hedefe bir eklemeyi unutma.'], i: [['@0:evet', 'fare', '3:return true']]},
    's4-goster': {gosteri: true, kod: B4, ortam: O4, duzen: 'esit', c: [
      ['Yolu çeyrek bloklara bölüyorum, her adımda oranı buluyorum.', null, 0.2], ['Aradaki noktada duvar varsa, hayır.', null, 0.2], ['Atıyorum. Öndeki yandı, arkadaki sağlam!', null, 0.3],
    ], i: [['@0:yolu', 'ekle', 2, '    ' + ADIM + '\n'], ['@0:her', 'ekle', 4, '    ' + DON4 + '\n    {\n' + IK + ORAN + '\n    }\n'], ['@1:aradaki', 'ekle', 7, '\n' + IK + EV()], CAL('@2'), OY_('@2:arkadaki')]},
    // ---- 5. Patlayan ateş topu ----
    's5-dogru': {c: ['Duvarı, hedefi, menzili ve siperi bilen bir ateş topu. Bu top artık bitti!'], i: [KUT, OY_('@0:siperi')]},
    's5-bos': {c: ['İki fonksiyon da boş, top elinden çıkmıyor. İlkiyle başla. Eski yerini sakla, sonra bir adım yürüt.'], i: YER('@0:ilkiyle')},
    's5-ilerle': {c: ['Patlama hazır, ama onu taşıyan top yürümüyor. İlk fonksiyonu doldur.'], i: YER('@0:ilk')},
    's5-kayitsiz': {c: ['Sonraki tick\'e yalnız fonksiyonun adı gitti, topun kaydı yolda kaldı. Bir sarmalayıcı yaz, kaydı ve atanı da ver.'], i: YER('@0:bir')},
    's5-ayni': {c: ['Bu bir kopya değil, aynı kayda ikinci bir ad. Top yürüyünce o da yürür. Üç sayıyı yeni bir kayda kopyala.'], i: YER('@0:üç')},
    's5-gec': {c: ['Eski yeri, yürüdükten sonra sakladın. O artık yeni yer! Saklama satırını en başa al.'], i: YER('@0:saklama')},
    's5-durdu': {c: ['Top tek adım atıp kaldı. En sona, sonraki tick\'te yeniden yürütecek işi bırak.'], i: YER('@0:sonraki')},
    's5-don': {c: ['Patladı, ama fonksiyon devam etti, top yoluna gitti. Patlatan satırın başına return koy.'], i: YER('@0:patlatan')},
    's5-icinde': {c: ['Top duvarın içinde patladı, her yanı duvar, kimse yanmadı. Bir önceki yerini ver.'], i: YER('@0:bir')},
    's5-patla': {c: ['Top yürüyor ve patlıyor, harika! Ama kimsenin canı yanmıyor. Sıra ikinci fonksiyonda, çevredekileri gez.'], i: YER('@0:sıra')},
    's5-duvar': {c: ['Top yürüyor. Ama duvarı sormuyor, camın içinden geçiyor. Yürüdükten hemen sonra sor.'], i: YER('@0:yürüdükten')},
    's5-pay': {c: ['Herkese on altı gitti, zil gibi. İkinci adımdaki payı hatırla, hasarı onunla çarp.'], i: YER('@0:hasarı')},
    's5-taban': {c: ['Kenardakine çok az kaldı. Payın bir tabanı olsun, en az dörtte bir.'], i: YER('@0:payın')},
    's5-sayi': {c: ['Hasarlar tutmuyor. Yarıçap dört, hasar on altı mı? Bir de pay satırına bak.'], i: YER('@0:yarıçap')},
    's5-siper': {c: ['Camın arkasındaki yandı. Payı hesaplamadan önce, yol açık mı diye sor. Değilse atla.'], i: YER('@0:payı')},
    's5-ve': {c: ['İki koşulu birden bekliyorsun. Hedef ya da menzil, biri yetsin.'], i: YER('@0:biri')},
    's5-hedef': {c: ['Top köylünün içinden geçip gitti. Birine değdi mi diye de sor, değdiyse olduğu yerde patlasın.'], i: YER('@0:birine')},
    's5-say': {c: ['Menzil hiç dolmuyor, çünkü yolu sayan yok. Her adımda topun yoluna bir ekle.'], i: YER('@0:her')},
    's5-menzil': {c: ['Boşa giden top hiç patlamadı. Yolu menzile ulaşınca da patlasın.'], i: YER('@0:yolu')},
    's5-atan': {c: ['Duvarın dibinden atınca kendi topun seni de yaktı. Atanı da atla.'], i: YER('@0:atanı')},
    's5-iz': {c: ['Top görünmeden uçuyor. Her adımda izini çiz.'], i: YER('@0:her')},
    's5-eksen': {c: ['Düz atınca oldu, yukarı ve yana atınca olmadı. Üç eksen de yürüsün.'], i: YER('@0:üç')},
    's5-atla': {c: ['Birini atlarken bütün aramayı bitirdin, sıradakiler unutuldu. return yerine continue yaz.'], i: YER('@0:return')},
    's5-sahipsiz': {c: ['Hasar isimsiz kaldı, öldürsen de sana sayılmaz. Atanın adını taşıyan emri kullan.'], i: YER('@0:atanın')},
    's5-birden': {c: ['Top bütün yolu bir anda gitti, kimse uçtuğunu görmedi. Kendini hemen çağırma, sonraki tick\'e bırak.'], i: YER('@0:kendini')},
    's5-ipucu': {c: ['İlk fonksiyonun sırası şöyle. Eski yeri sakla, yürüt, duvarı sor, iz çiz. Hedefi ve menzili sor, sonraki tick\'e geç.'], i: [['@0:ilk', 'fare', '3:ilerle']]},
    's5-ipucu2': {c: ['İkincisini zaten yazdın. Gez, atanı ve cansızı atla, siperi sor, payı bul, vur.'], i: [['@0:gez', 'fare', '8:patla']]},
    's5-goster': {gosteri: true, kod: B5, ortam: O5, duzen: 'esit', c: [
      ['Eski yerini saklıyorum, topu bir adım yürütüyorum.', null, 0.2], ['Duvarsa eski yerinde patlat. İzini çiz. Birine değdiyse ya da menzili bittiyse, orada patlat.', null, 0.3], ['Hiçbiri değilse, sonraki tick\'e.', null, 0.3], ['Patlama da çevresini geziyor. Atanı ve siperdekini atla, payı bul, vur.', null, 0.3], ['Atıyorum!', null, 0.3],
    ], i: [['@0:eski', 'yaz', 5, '    ' + ONCE], ['@0:topu', 'ekle', 5, '\n' + IC(YURU).join('\n')], ['@1:duvarsa', 'ekle', 10, '\n    ' + DV2], ['@1:izini', 'ekle', 12, '\n    ' + IZC], ['@1:birine', 'ekle', 14, '\n    ' + CB], ['@2:sonraki', 'ekle', 16, '\n    ' + KUR], ['@3:patlama', 'yaz', 24, '    ' + LIS], ['@3:çevresini', 'ekle', 24, '\n    ' + DON + '\n    {\n' + IK + AL + '\n    }'], ['@3:atanı', 'ekle', 28, '\n' + IK + ATLA + '\n\n' + IK + SIPER], ['@3:payı', 'ekle', 32, '\n' + IK + PAY + '\n\n' + IK + VUR], CAL('@4'), ['@4!', 'kutla', 'oyun']]},
    // ---- 6. Buz topu ----
    's6-dogru': {c: ['Havuz dondu! Şimdi buzun yerine tahta koyuyorum, on saniye ileri sarıyorum.', ['Buz çözüldü, tahta yerinde. Ödünç aldığını geri verdin, başkasınınkine dokunmadın!', null, 0.4]], i: [KUT, BAS('@0:tahta', 'fonk/kir'), BAS('@0:ileri', 'sonra/200'), OY_('@1:tahta')]},
    's6-bos': {c: ['Döngü boş dönüyor, su hâlâ su. Döngünün içinde bak, orası su değilse atla.'], i: YER('@0:döngünün')},
    's6-sira': {c: ['Bu emir ilk sırada bloğu ister. Buzu ya da suyu başa al, sonra yerini yaz.'], i: YER('@0:ilk')},
    's6-ikili': {c: ['İki sayı listeye ayrı ayrı girdi. Köşeli parantezle ikisini tek yer yap.'], i: YER('@0:köşeli')},
    's6-su': {c: ['Burada bu adda bir blok yok. Çözen fonksiyonun başında su bloğunu hazırla, onu koy.'], i: YER('@0:çözen')},
    's6-tamad': {c: ['Blok adı kısa kalmış, hiçbir zaman eşit çıkmaz. Tam adın başında minecraft ve iki nokta var.'].map((x) => [x, x.replace('minecraft', 'maynkraft')]), i: YER('@0:tam')},
    's6-ters': {c: ['Koşul ters, suyu atlayıp çimeni dondurdun. Su olmayanı atla.'], i: [OY_('@0:çimeni'), ...YER('@0:su')]},
    's6-yuzey': {c: ['Top yerden yüksekte patlıyor, orada su yok. Suyun yüzeyi altmış üç, sayıyı doğrudan yaz.'], i: YER('@0:sayıyı')},
    's6-nokta': {c: ['Sıfır noktasının çevresine bakıyorsun, havuz orada değil. Topun düştüğü yeri de ekle.'], i: YER('@0:topun')},
    's6-koy': {c: ['Yeri buldun, ama buz koyan yok. Listeye yazmadan önce, oraya buzu koy.'], i: YER('@0:listeye')},
    's6-toprak': {c: ['Havuzla birlikte çimenler de dondu. Orası su değilse atla.'], i: [OY_('@0:çimenler'), ...YER('@0:orası')]},
    's6-goreli': {c: ['Listeye yalnız kaydırmayı yazdın, çözerken yeri bulamıyor. Topun düştüğü yerle toplayıp yaz.'], i: YER('@0:topun')},
    's6-coz': {c: ['Havuz dondu, harika! Ama on saniye geçti, hâlâ buz. Çözen fonksiyonda listeyi gez, suyu geri koy.'], i: YER('@0:çözen')},
    's6-liste': {c: ['Buz geldi ama liste boş, çözülecek yer bilinmiyor. Buzu koyduğun yeri listeye ekle.'], i: YER('@0:buzu')},
    's6-hangi': {c: ['Çözerken yine suya bakıyorsun. Orada artık buz olmalı, buzsa suyu koy.'], i: YER('@0:orada')},
    's6-hepsi': {c: ['Buzun hepsi çözülmedi. Listedeki her yeri tek tek gez, buzsa suyu koy.'], i: YER('@0:listedeki')},
    's6-tahta': {c: ['Buz çözülüyor! Ama araya konan tahtayı da sildin. Suyu koymadan önce, hâlâ buz mu diye bak.'], i: YER('@0:suyu')},
    's6-tara': {c: ['Bu havuzda oldu, başka yerdekinde olmadı. Sabit yerleri değil, listedeki yerleri gez.'], i: YER('@0:listedeki')},
    's6-ipucu': {c: ['Döngüde üç satır var. Su değilse atla, buzu koy, yerini yaz. Üçünde de topun düştüğü yere kaydırmayı ekle.'], i: [['@0:döngüde', 'fare', '15:for']]},
    's6-ipucu2': {c: ['Çözerken su bloğunu hazırla, listeyi gez. Her yer iki sayıdır, ilki sağ sol, ikincisi ileri geri.'], i: [['@0:çözerken', 'fare', '24:coz']]},
    's6-goster': {gosteri: true, kod: B6, ortam: O6, duzen: 'esit', c: [
      ['Su değilse atlıyorum. Buzu koyuyorum, yerini listeye yazıyorum.', null, 0.2], ['Çözerken su bloğunu hazırlıyorum.', null, 0.3], ['Listeyi geziyorum. Hâlâ buz mu? O zaman su.', null, 0.3], ['Atıyorum. Dondu! Bir tahta koyuyorum, on saniye sarıyorum.', null, 0.3], ['Buzlar su oldu, tahta duruyor.', null, 0.3],
    ], i: [['@0:su', 'yaz', 17, IK + '    ' + SUMU], ['@0:buzu', 'ekle', 17, '\n' + IK + '    ' + KOY], ['@0:yerini', 'ekle', 19, IK + '    ' + YAZ], ['@1:çözerken', 'yaz', 29, IC(SU.slice(0, 2)).join('\n')], ['@2:listeyi', 'ekle', 30, '\n    yerler.forEach(function (y)\n    {\n    });'], ['@2:hâlâ', 'ekle', 33, IK + HALA], CAL('@3'), BAS('@3:tahta', 'fonk/kir'), BAS('@3:saniye', 'sonra/200'), OY_('@4:tahta')]},
    's7-dogru': {c: ['Bu top artık senin dünyanda da duvarı biliyor. Harikasın!'], i: [['@0', 'kutla', 'gorev']]},
  },
  dene: {
    1: [
      ['s1-bos', B1], ['s1-kimde', K1(DUV(SOR.replace('w.get', 'c.get')))], ['s1-math', K1(DUV(SOR, FL.map((x) => x.replace('Math.', ''))))], ['s1-dort', K1(DUV(SOR.replace('(w, bx', '(bx')))], ['s1-parantez', K1(DUV(SOR.replace('(w, bx, by, bz)', '')))], ['s1-hava', K1(DUV('return !w.getBlock(bx, by, bz).isAir();'))], ['s1-ters', K1(DUV(SOR.replace('return ', 'return !')))], ['s1-donmedi', K1(DUV(SOR.replace('return ', '')))], ['s1-yukari', K1(DUV(SOR, FL.map((x) => x.replace('floor', 'round'))))], ['s1-kopya', K1(DUV(SOR, FL.map((x) => x.replace(/\([xyz]\)/, '(x)'))))],
      ['s1-ham', K1(DUV(HAM))], ['s1-kusur', K1(DUV(SOR, FL.map((x) => x.replace('Math.floor', 'parseInt'))))], ['s1-yuvarla', K1(DUV(HAM, []))], ['s1-yarim', K1(DUV(HAM.replaceAll('x, ', 'bx, '), [FL[0]]))], ['s1-dunya', K1(DUV(SOR.replace('(w, bx', '(c, bx')))], ['s1-ipucu', IPU], ['s1-ipucu2', IPU],
      ['s1-dogru', K1(F('duvarMi(c, x, y, z)', 'x = Math.floor(x);', 'y = Math.floor(y);', 'z = Math.floor(z);', '', 'return c.getWorld().getBlock(x, y, z).hasCollision(c.getWorld(), x, y, z);'))],
    ],
    2: [
      ['s2-bos', B2], ['s2-yer', K2(PAY.replace('v.getPosition()', 'v'), '', VUR)], ['s2-iki', K2(PAY.replace('(m, v', '(v'), '', VUR)], ['s2-erken', ALT(F('patla(c, m, atan, yaricap, hasar)', 'efekt(c, m);', '', LIS, PAY, '', ...BL(DON, AL, '', ATLA, '', VUR)), ANA, HZ, ILERLE2, ATES, DUVARMI, UZAK, ...SUS)], ['s2-kimin', K2(PAY.replace('v.get', 'atan.get'), '', VUR)], ['s2-cift', K2(PAY, '', VUR, 'v.damageAs(atan, hasar);')], ['s2-min', K2(PAY, '', VUR.replace('max', 'min'))], ['s2-parantez', K2('var pay = (1 - uzaklik(m, v.getPosition())) / yaricap;', '', VUR)], ['s2-carpi', K2(PAY.replace('/ yar', '* yar'), '', VUR)],
      ['s2-cikar', K2('v.damageAs(atan, hasar - uzaklik(m, v.getPosition()));')], ['s2-ters', K2(PAY.replace('1 - ', ''), '', VUR)], ['s2-kullan', K2(PAY, '', 'v.damageAs(atan, hasar);')], ['s2-topla', K2(PAY, '', VUR.replace('hasar *', 'hasar +'))], ['s2-kucuk', K2(PAY, '', VUR.replace('hasar * ', ''))], ['s2-dortte', K2(PAY, '', VUR.replace('0.25', '0.5'))], ['s2-atladi', K2(PAY, '', 'if (pay < 0.25) continue;', '', 'v.damageAs(atan, hasar * pay);')], ['s2-taban', K2(PAY, '', 'v.damageAs(atan, hasar * pay);')], ['icerde', K2(PAY.replace('(m, ', '(top, '), '', VUR)], ['s2-ipucu', IPU], ['s2-ipucu2', IPU],
      ['s2-dogru', K2(PAY, '', 'v.damageAs(atan, Math.max(hasar / 4, hasar * pay));')],
    ],
    3: [['s3-ters', 0], ['s3-hic', 2], ['s3-ipucu', IPU], ['s3-dogru', 1]],
    4: [
      ['s4-bos', B4], ['s4-c', K4(ACI(EV(NOK.replace('(c, ', '('))))], ['s4-erken', K4(ACI(`return !${NOK};`))], ['s4-ters', K4(ACI(EV('!' + NOK)))], ['s4-cevap', K4(ACI(EV().replace('return false', 'return true'), {son: ['', 'return false;']}))], ['s4-kir', K4(ACI(EV().replace('return false', 'break')))], ['s4-hedef', K4(ACI(EV('duvarMi(c, k.x, k.y + 1, k.z)')))], ['s4-yeralti', K4(ACI(EV(NOK.replace('k.y + 1', 'k.y - 1'))))], ['s4-bol', K4(ACI(EV(), {ad: ADIM.replace('* 4', '/ 4')}))], ['s4-oran', K4(ACI(EV(), {or: 'var o = adim / i;'}))],
      ['s4-geri', K4(ACI(EV('duvarMi(c, m.x + (m.x - k.x) * o, m.y + (m.y - k.y - 1) * o, m.z + (m.z - k.z) * o)')))], ['s4-oransiz', K4(ACI(EV(NOK.replaceAll(' * o', ''))))], ['s4-bas', K4(ACI(EV('duvarMi(c, (k.x - m.x) * o, (k.y + 1 - m.y) * o, (k.z - m.z) * o)')))], ['s4-fark', K4(ACI(EV('duvarMi(c, m.x + k.x * o, m.y + (k.y + 1) * o, m.z + k.z * o)')))], ['s4-eksen', K4(ACI(EV(NOK.replace('k.z - m.z', 'k.x - m.x'))))], ['s4-son', K4(ACI(EV(), {son: []}))], ['s4-govde', K4(ACI(EV(NOK.replace('k.y + 1', 'k.y'))))], ['s4-boy', K4(ACI(EV(NOK.replace(' + (k.y + 1 - m.y) * o', ''))))], ['icerde', K4(ACI(EV(NOK.replaceAll('k.', 'v.'))))], ['s4-yol', K4(ACI(EV(), {don: 'for (var i = adim; i < adim; i++)'}))], ['s4-seyrek', K4(ACI(EV(), {ad: ADIM.replace(' * 4', '')}))], ['s4-ipucu', IPU], ['s4-ipucu2', IPU],
      ['s4-dogru', K4(ACI(EV('duvarMi(c, k.x + (m.x - k.x) * o, k.y + 1 + (m.y - k.y - 1) * o, k.z + (m.z - k.z) * o)')))],
    ],
    5: [
      ['s5-bos', B5], ['s5-ilerle', K5(F('ilerle(c, m, atan)', ''), PATLA(...TAM))], ['s5-kayitsiz', K5(ILER({kur: 'c.scheduleScript(0, ilerle);'}), PATLA(...TAM))], ['icerde', K5(ILER(), PATLA(...TAM.map((x) => x.replace('uzaklik(m', 'uzaklik(top'))))], ['s5-ayni', K5(ILER({once: 'var once = m;'}), PATLA(...TAM))], ['s5-gec', K5(ILER({once: YURU[0], yuru: [...YURU.slice(1), ONCE]}), PATLA(...TAM))], ['s5-durdu', K5(ILER({kur: ''}), PATLA(...TAM))], ['s5-don', K5(ILER({dv: DV2.replace('return ', '')}), PATLA(...TAM))], ['s5-icinde', K5(ILER({dv: DV2.replace('once', 'm')}), PATLA(...TAM))], ['s5-patla', K5(ILER(), F('patla(c, m, atan, yaricap, hasar)', 'efekt(c, m);', ''))], ['s5-duvar', K5(ILER({dv: ''}), PATLA(...TAM))],
      ['s5-pay', K5(ILER(), PATLA(ATLA, '', SIPER, '', 'v.damageAs(atan, hasar);'))], ['s5-taban', K5(ILER(), PATLA(ATLA, '', SIPER, '', PAY, '', 'v.damageAs(atan, hasar * pay);'))], ['s5-sayi', K5(ILER({dv: DV2.replace('4, 16', '3, 10')}), PATLA(...TAM))], ['s5-siper', K5(ILER(), PATLA(ATLA, '', PAY, '', VUR))], ['s5-ve', K5(ILER({cb: CB.replace('||', '&&')}), PATLA(...TAM))], ['s5-hedef', K5(ILER({cb: CB.replace('carpti(c, m, atan) || ', '')}), PATLA(...TAM))], ['s5-say', K5(ILER({yuru: YURU.slice(0, 3)}), PATLA(...TAM))], ['s5-menzil', K5(ILER({cb: CB.replace(' || m.yol >= MENZIL', '')}), PATLA(...TAM))], ['s5-atan', K5(ILER(), PATLA('if (!v.isLivingBase()) continue;', ...TAM.slice(1)))], ['s5-iz', K5(ILER({iz: ''}), PATLA(...TAM))], ['s5-eksen', K5(ILER({yuru: YURU.slice(2)}), PATLA(...TAM))], ['s5-atla', K5(ILER(), PATLA(...TAM.map((x) => x.replace('continue', 'return'))))], ['s5-sahipsiz', K5(ILER(), PATLA(...TAM.map((x) => x.replace('damageAs(atan, ', 'damage('))))], ['s5-birden', K5(ILER({kur: 'ilerle(c, m, atan);'}), PATLA(...TAM))], ['s5-ipucu', IPU], ['s5-ipucu2', IPU],
      ['s5-dogru', K5(ILER({cb: ['if (carpti(c, m, atan)) return patla(c, m, atan, 4, 16);', 'if (m.yol >= MENZIL) return patla(c, m, atan, 4, 16);']}), PATLA(...TAM))],
    ],
    6: [
      ['s6-bos', B6], ['s6-sira', K6([SUMU, '', 'w.setBlock(x + dx, 63, z + dz, buz);', YAZ], COZT)], ['s6-ikili', K6([SUMU, '', KOY, 'yerler.push(x + dx, z + dz);'], COZT)], ['s6-su', K6(BUZT, [SU[0].replace(',', ';'), '', ...GEZ(HALA)])], ['icerde', K6(BUZT.map((x) => x.replace('w.set', 'dunya.set')), COZT)], ['s6-tamad', K6([SUMU.replace('minecraft:', ''), '', KOY, YAZ], COZT)], ['s6-ters', K6([SUMU.replace('!==', '==='), '', KOY, YAZ], COZT)], ['s6-yuzey', K6(BUZT.map((x) => x.replace('63', 'Math.floor(m.y)')), COZT)], ['s6-nokta', K6([SUMU, '', KOY, YAZ].map((x) => x.replace('x + dx', 'dx').replace('z + dz', 'dz')), COZT)], ['s6-koy', K6([SUMU, '', YAZ], COZT)], ['s6-toprak', K6([KOY, YAZ], COZT)],
      ['s6-goreli', K6([SUMU, '', KOY, 'yerler.push([dx, dz]);'], COZT)], ['s6-coz', K6(BUZT, [''])], ['s6-liste', K6([SUMU, '', KOY], COZT)], ['s6-hangi', K6(BUZT, [...SU, ...GEZ(HALA.replace('minecraft:ice', 'minecraft:water'))])], ['s6-hepsi', K6(BUZT, [...SU, 'var y = yerler[0];', '', HALA])], ['s6-tahta', K6(BUZT, [...SU, ...GEZ('w.setBlock(su, y[0], 63, y[1]);')])], ['s6-tara', K6(BUZT, [...SU, ...BL('for (var x = -3; x <= 3; x++)', ...BL('for (var z = 9; z <= 13; z++)', 'if (w.getBlock(x, 63, z).getBlockId() === "minecraft:ice") w.setBlock(su, x, 63, z);'))])], ['s6-ipucu', IPU], ['s6-ipucu2', IPU],
      ['s6-dogru', K6(BL('if (w.getBlock(x + dx, 63, z + dz).getBlockId() === "minecraft:water")', KOY, YAZ), [...SU, ...BL('for (var i = 0; i < yerler.length; i++)', 'var y = yerler[i];', '', HALA)])],
    ],
  },
}));
