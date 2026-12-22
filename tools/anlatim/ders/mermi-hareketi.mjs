// 89. ders: mermi hareketi. Gözden çıkan atış, tick tick yürüyen kayıt, parçalı adım, atış başına kayıt, yerçekimi. Gösterilerin örneği: kalp balonu ve havaya atılan para. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki "tick" sözcüğünün okunuşu */
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = (o ?? t).replace(/tick/g, 'tik').replace(/Tick/g, 'Tik'); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], HZ = ['', '// ---- Hazır parçalar ----', ''];
const SAC = (ad, yer, son) => `c.getWorld().spawnParticles(mappet.getParticleType(${ad}), true, ${yer}, ${son});`, CIZ = F('ciz(c, m)', SAC('"flame"', 'm.x, m.y, m.z', '12, 0.08, 0.08, 0.08, 0.01')), ANA = F('main(c)', 'ates(c, c.getSubject());');
const YOL = 'yon: p.getLook()', M = (ek, y = 'k.y + p.getEyeHeight()', x = 'k.x', z = 'k.z') => `m = { x: ${x}, y: ${y}, z: ${z}${ek ? ', ' + ek : ''} };`;
// 1: gözden çıkar
const K1 = (x, y, z) => [...ANA, '', ...F('ates(c, p)', 'var k = p.getPosition(),', '    yon = p.getLook(),', '    ' + M('', y, x, z), '', 'ciz(c, m);'), '', ...CIZ];
const GOZ = 'p.getEyeHeight()', B1 = K1('k.x', 'k.y', 'k.z'), C1 = K1('k.x + yon.x', `k.y + ${GOZ} + yon.y`, 'k.z + yon.z');
// 2: her tick bir adım
const ATES2 = F('ates(c, p)', 'var k = p.getPosition(),', '    ' + M(`${YOL}, omur: 20`), '', 'ilerle(c, m);'), YURU = ['x', 'y', 'z'].map((e) => `m.${e} += m.yon.${e};`), KUR = 'c.scheduleScript(0, function (c2) { ilerle(c2, m); });', DEV = 'if (m.omur > 0) ' + KUR;
const K2 = (...ic) => [...ANA, '', ...ATES2, '', ...F('ilerle(c, m)', ...ic), '', ...CIZ], ADIM = [...YURU, '', 'ciz(c, m);', 'm.omur--;'], WH = ['while (m.omur > 0)', '{', ...IC(ADIM), '}'], B2 = K2(...WH), C2 = K2(...ADIM, '', DEV);
// 4: yolu parçala
const VUR = F('vur(c, m)', 'c.send("§aHedefe değdi!");', SAC('"lava"', 'm.x, m.y, m.z', '25, 0.3, 0.3, 0.3, 0.05'), 'c.getWorld().playSound("minecraft:entity.arrow.hit", m.x, m.y, m.z, 1, 1);');
const HEDEF = ['/** Mermi hedef tahtasının içindeyse true. */', ...F('hedefte(c, m)', 'return c.getWorld().getBlock(Math.floor(m.x), Math.floor(m.y), Math.floor(m.z)).getBlockId() === "minecraft:wool";')];
const K4 = (ic, hiz = 2) => [`var HIZ = ${hiz},`, '    PARCA = 4;', '', ...F('ilerle(c, m)', ...ic), '', ...ANA, ...HZ, ...ATES2, '', ...CIZ, '', ...HEDEF, '', ...VUR];
const YUR4 = (bol = ' / PARCA', l = 'xyz') => [...'xyz'].map((e) => `m.${e} += m.yon.${e} * HIZ${l.includes(e) ? bol : ''};`), BAK4 = 'if (hedefte(c, m)) return vur(c, m);', SON4 = ['', 'm.omur--;', DEV], FOR = 'for (var i = 0; i < PARCA; i++)', DON = (bas, ...ic) => [bas, '{', ...IC(ic), '}'];
const B4 = K4([...YUR4(''), '', 'ciz(c, m);', BAK4, ...SON4]), C4 = K4([...DON(FOR, ...YUR4(), '', 'ciz(c, m);', BAK4), ...SON4]);
// 5: ateş topu
const SUS = [...F('parcacik(c, ad, m, n, yayil)', SAC('ad', 'm.x, m.y, m.z', 'n, yayil, yayil, yayil, 0.01')), '', ...F('iz(c, m)', 'parcacik(c, "flame", m, 14, 0.1);', 'parcacik(c, "smoke", m, 2, 0.05);'), '', ...F('son(c, m)', 'parcacik(c, "largesmoke", m, 15, 0.2);', 'c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);')];
const K5 = (ates, ilerle, ust = [], par = 'ilerle(c, m)') => [...ust, ...F('ates(c, p)', ...ates), '', ...F(par, ...ilerle), '', ...ANA, ...HZ, ...SUS];
const SES5 = 'c.getWorld().playSound("minecraft:entity.blaze.shoot", m.x, m.y, m.z, 1, 1.2);', A5 = (m = M(`${YOL}, omur: 20`), ...ek) => ['var k = p.getPosition(),', '    ' + m, '', ...(ek.length ? ek : [SES5, 'ilerle(c, m);'])], BIT = 'if (m.omur <= 0) return son(c, m);', I5 = (bit = [BIT, ''], kur = [KUR], yuru = YURU, iz = ['iz(c, m);', '']) => [...yuru, 'm.omur--;', '', ...iz, ...bit, ...kur];
const B5 = K5([''], ['']), C5 = K5(A5(), I5());
// 6: yerçekimi
const K6 = (cek, bit, cekim = 0.04) => [`var CEKIM = ${cekim};`, '', ...F('ates(c, p)', 'var k = p.getPosition(),', '    yon = p.getLook(),', '    ' + M('hiz: { x: yon.x, y: yon.y, z: yon.z }, omur: 60'), '', 'ilerle(c, m);'), '', ...F('ilerle(c, m)', ...['x', 'y', 'z'].map((e) => `m.${e} += m.hiz.${e};`), '', ...(cek ? [cek] : []), 'm.omur--;', '', 'iz(c, m);', '', ...[bit].flat(), '', KUR), '', ...ANA, ...HZ, ...SUS];
const CEK = 'm.hiz.y -= CEKIM;', YER6 = 'if (m.y < 64 || m.omur <= 0) return son(c, m);', B6 = K6(null, BIT), C6 = K6(CEK, YER6);
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 4: [B4, C4], 5: [B5, C5], 6: [B6, C6]};
// ---- Gösterilerin örnekleri: kalp, kalp balonu, para ----
const KALP = [...HZ, ...F('kalp(c, b)', SAC('"heart"', 'b.x, b.y, b.z', '4, 0.12, 0.12, 0.12, 0'))];
const D1 = [...F('main(c)', 'var p = c.getSubject(),', '    k = p.getPosition(),', '    yon = p.getLook();', '', 'kalp(c, k.x, k.y, k.z);'), ...HZ, ...F('kalp(c, x, y, z)', SAC('"heart"', 'x, y, z', '6, 0.12, 0.12, 0.12, 0'))];
const BKUR = 'if (b.omur > 0)\n        c.scheduleScript(0, function (c2) { yuksel(c2, b); });', BADIM = ['b.y += 0.2;', 'kalp(c, b);', 'b.omur--;'], BALON = (...ic) => [...F('main(c)', 'var k = c.getSubject().getPosition(),', '    b = { x: k.x, y: k.y, z: k.z + 5, omur: 30 };', '', 'yuksel(c, b);'), '', ...F('yuksel(c, b)', ...ic), ...KALP], D2 = BALON(...DON('while (b.omur > 0)', ...BADIM)), D2B = BALON(...BADIM);
const TAVAN = [...KALP, '', ...F('tavanda(c, b)', 'return !c.getWorld().getBlock(Math.floor(b.x), Math.floor(b.y), Math.floor(b.z)).isAir();'), '', ...F('patla(c, b)', 'c.send("§dTavana değdi!");', SAC('"lava"', 'b.x, b.y, b.z', '25, 0.3, 0.3, 0.3, 0.05'))];
const D4 = (...ic) => ['var HIZ = 3,', '    PARCA = 6;', '', ...F('yuksel(c, b)', ...ic, '', 'b.omur--;', ...BKUR.split('\n').map((x, i) => (i ? x.slice(4) : x))), '', ...F('main(c)', 'var k = c.getSubject().getPosition();', '', 'yuksel(c, { x: k.x, y: k.y, z: k.z + 5, omur: 4 });'), ...TAVAN], BY = ['kalp(c, b);', 'if (tavanda(c, b)) return patla(c, b);'], D4A = D4('b.y += HIZ;', ...BY), D4B = D4(...DON(FOR, 'b.y += HIZ / PARCA;', ...BY));
const IKI = ['', ...F('sol(c)', 'balon(c, 2);'), '', ...F('sag(c)', 'balon(c, -2);'), '', ...F('main(c)', 'sol(c);')], KAYIT = 'b = { x: k.x + x, y: k.y, z: k.z + 5, omur: 60 };';
const D5 = ['var b;', '', ...F('balon(c, x)', 'var k = c.getSubject().getPosition();', '', KAYIT, 'yuksel(c);'), '', ...F('yuksel(c)', 'b.y += 0.1;', 'kalp(c, b);', 'b.omur--;', '', 'if (b.omur > 0) c.scheduleScript(0, yuksel);'), ...IKI, ...KALP];
const D5B = [...F('balon(c, x)', 'var k = c.getSubject().getPosition(),', '    ' + KAYIT, '', 'yuksel(c, b);'), '', ...F('yuksel(c, b)', 'b.y += 0.1;', 'kalp(c, b);', 'b.omur--;', '', ...BKUR.split('\n').map((x, i) => (i ? x.slice(4) : x))), ...IKI, ...KALP];
const D6 = ['var CEKIM = 0.02;', '', ...F('main(c)', 'var k = c.getSubject().getPosition(),', '    para = { x: k.x, y: k.y + 1, z: k.z + 5, hiz: 0.4 };', '', 'ucur(c, para);'), '', ...F('ucur(c, para)', 'para.y += para.hiz;', 'parla(c, para);', '', 'if (para.y < 80)', '    c.scheduleScript(0, function (c2) { ucur(c2, para); });'), ...HZ, ...F('parla(c, para)', SAC('"totem"', 'para.x, para.y, para.z', '5, 0.08, 0.08, 0.08, 0'))];
// ---- Dünyalar ----
const HAYVAN = [['villager', 4.6, 9.5], ['pig', 5.4, 13], ['sheep', 6.4, 8], ['chicken', 4, 6.2]], AT = (o = {}) => ({dunya: 'atis', tetik: 'sagtik', elde: 'blaze_rod', gorus: 1, yandan: true, varliklar: HAYVAN, ...o}), IKIYER = [['git', 0.5, 0.5, 'Çizgide dur'], ['git', 0.5, 1.5, 'Bir blok ileri']], YAKIN = {konum: [0.5, 12.5], kontrol: [['git', 0.5, 12.5, 'Burada dur'], ['git', 0.5, 13.5, 'Bir blok ileri']]};
const D3 = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const TAVANLI = {bloklar: D3('wool', -1, 68, 4, 2, 68, 7, 3)};
// ---- Tahta: hareket sağa doğru, yani x azalarak ----
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), KUTU = (x, y, boy, ad, r, an, deger, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...o}), KART = (x, y, w, yazi, r, an, punto = 60) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi]});
const OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o}), ZA = (an, k) => { if (typeof an === 'number') return an + k; const [z, e = 0] = an.split('+'), t = +e + k; return t ? `${z}+${t}` : z; }, YV = (n) => Math.round(n * 100) / 100;
/** Bir yerde kac kez yenilenen alev; TOP: tek kare top */
const TOP = (an, x, y, z, n = 14, d = 0.1, ad = 'flame') => [an, ad, YV(x), YV(y), YV(z), n, d, 0], YAK = (an, kac, x, y, z, n = 10, d = 0.09, ad = 'flame') => Array.from({length: kac}, (_, i) => TOP(ZA(an, i * 18), x, y, z, n, d, ad));
const BOS = D3('air', -14, 64, 0, 14, 74, 24), BEN = {tur: 'player', x: 2.6, z: 5.5, yon: 90};
/** Defter: sayfa sayfa koşan köylü */
const SAYFA = 8, SX = (i) => 5 - i * 1.3, KOS = (an, ara) => Array.from({length: SAYFA}, (_, i) => ({tur: 'villager', x: SX(i), z: 6.4, yon: 90, bas: ZA(an, i * ara), bit: ZA(an, (i + 1) * ara)}));
/** Havaya atılan top: çıkış, bekleyiş, iniş */
const YAY = (cik, tepe, in_, n = 14) => { const Y = (t) => 64.8 + 4 * (1 - t * t), X = (t) => 0.5 - t * 2.2, l = []; for (let i = 0; i <= n; i++) l.push(TOP(ZA(cik, i * 2), X(-1 + i / n), Y(-1 + i / n), 6)); l.push(...YAK(tepe, 1, X(0), Y(0), 6)); for (let i = 0; i <= n; i++) l.push(TOP(ZA(in_, i * 2), X(i / n), Y(i / n), 6)); return l; };
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], OY = (z) => [z, 'fare', 'oyun'], SOH = (z) => [z, 'fare', 'sohbet'], AT_ = (z) => [z, 'panelbas', 'tetik/sagtik'], BAS = (z, yol) => [z, 'panelbas', yol], IPU = [['ipucu']];

export default ders(oku({
  slug: 'mermi-hareketi', no: 89, seviye: 'zor', baslik: 'Mermi hareketi',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kod: C5, ortam: AT(), duzen: 'oyun', on: 0.9, art: 0.8, c: [
      'Elimde bir alaz çubuğu var. Sağ tıklıyorum.',
      ['Ateş topu! Kıvılcım bırakarak yirmi blok uçtu, sonra söndü. Üst üste de atarım.', null, 0.3],
    ], i: [['@0:elimde', 'fare', 'hotbar'], AT_('@0:sağ'), AT_('@1:üst'), AT_('@1:üste'), AT_('@1:atarım'), ['@1!', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 6, kod: C6, ortam: AT({pitch: -38}), duzen: 'oyun', on: 0.5, art: 1.2, c: [
      'Bu da ağır olanı. Yukarı atıyorum, bir yay çizip yere iniyor. İkisini de sen yazacaksın.',
    ], i: [AT_('@0:atıyorum'), AT_('@0:ikisini')]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: AT(), duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Durum makinesi bitti. Bugün yeni bir bölüm açılıyor, yetenekler. İlk işimiz, uçan bir mermi.',
      'Mermiyi gözünden çıkaracak, tick tick yürütecek, hızlısına hedefi kaçırtmayacak, en sonunda da yere düşüreceğiz.',
    ], perde: {gorsel: GIRIS(89, 'Zor', 'Mermi hareketi', [['Gözünden çıkan atış', '@1:gözünden'], ['Her tick bir adım', '@1:tick'], ['Hedefi kaçırmayan hız', '@1:hızlısına'], ['Yere düşen top', '@1:yere']])}},
    // ---- 1: gözden çıkar ----
    {ad: 'ayak', kisim: 'anlat', bolum: 'Gözden çıkar', gosteri: true, adim: 1, kod: B1, ortam: AT({gorus: 0, pitch: 88}), duzen: 'esit', on: 0.4, art: 0.9, c: [
      'Kodda hazır bir atış var. Ayağıma bakıp çalıştırıyorum.',
      ['Alev ayaklarımın dibinde çıktı! Ateş topu değil, sanki elimden kibrit düştü.', null, 0.2],
    ], i: [['@0:hazır', 'fare', '10:m = {'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], AT_('@1:alev'), AT_('@1:sanki')]},
    {ad: 'goz', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: AT(), duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Çünkü oyuncunun yeri, ayağının yeridir. Bakış ise gözden çıkar.',
      'O yüzden üstüne göz boyunu ekliyoruz.',
      'Ama tam gözünün içinde doğan top, ekranını kapatır. Bakış, bir blok boyunda bir oktur. Onu da ekle, top bir adım önünde doğsun.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1010, 760, 'Yandan', {bak: [[0, 1.6, 2.2, 0, 3]], ek: [[0, BOS]], canlilar: [{...BEN, el: 'blaze_rod'}], parcacik: [...YAK(8, 10, 2.6, 64.15, 5.3), ...YAK('@1:göz', 9, 2.6, 65.62, 5.3), ...[1, 2, 3, 4, 5].flatMap((i) => YAK('@2:bakış', 11, 2.6 - i * 0.2, 65.62, 5.3, 1, 0, 'endRod')), ...YAK('@2:top#2', 5, 1.5, 65.62, 5.3)]}),
      KART(1150, 130, 690, 'k.y', 'pembe', '@0:ayağının', 52), KART(1150, 330, 690, '+ p.getEyeHeight()', 'yesil', '@1:göz', 52), KART(1150, 530, 690, '+ yon.y', 'mavi', '@2:bakış', 52),
      B(90, 1010, 840, 'Yer: ayağının yeri', 110, 'pembe', '@0:oyuncunun', '@1-8'), B(90, 1010, 840, 'Göz boyu: 1.62 blok', 110, 'yesil', '@1', '@2:bakış-8'), B(90, 1010, 840, 'Bakış: bir blokluk ok', 104, 'mavi', '@2:bakış'),
    ]}},
    {ad: 'kalp', kisim: 'anlat', gosteri: true, adim: 1, kod: D1, ortam: AT({kontrol: [['bak', -30, -14, 'Yana ve yukarı bak']]}), duzen: 'esit', on: 0.4, art: 0.9, c: [
      'Ben bir kalp göndereyim. Yüksekliğe göz boyunu ekliyorum. Sonra her eksene, bakışın üç katını.',
      ['Çalıştırıyorum. Kalp üç blok önümde, tam göz hizamda!', null, 0.2],
      ['Başımı çeviriyorum. Kalp de bakışımla birlikte geldi.', null, 0.2],
    ], i: [['@0:yüksekliğe', 'degistir', 7, 'k.y,', `k.y + ${GOZ},`], ['@0:sonra', 'degistir', 7, 'k.x,', 'k.x + yon.x * 3,'], ['@0:bakışın', 'degistir', 7, '), k.z)', ') + yon.y * 3, k.z + yon.z * 3)'], ['@1', 'tikla', 'calistir'], OY('@1:kalp'), BAS('@2:başımı', 'bak/-30/-14'), AT_('@2:kalp')]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu topu göz hizasına çıkar ve bakışın kadar, yani bir blok ileri al.',
      'Topun yeri bu satırda. Üç değeri de düzelteceksin.',
    ], i: [['@0:göz', 'fare', 'gorev'], ['@1:bu', 'fare', '10:k.x'], ['@1:bu', 'isaret', '10:m = { x: k.x, y: k.y, z: k.z };']]},
    // ---- 2: her tick bir adım ----
    {ad: 'lazer', bolum: 'Lazer değil, mermi', gosteri: true, adim: 2, kod: B2, ortam: AT(), duzen: 'esit', on: 0.4, art: 0.8, c: [
      'Sırada uçmak var. Bu döngü topu yirmi adım yürütüyor. Çalıştırıyorum, gözünü ayırma.',
      ['Uçan bir top gördün mü? Yirmi alev aynı anda yandı. Bu mermi değil, lazer.', null, 0.2],
    ], i: [['@0:döngü', 'fare', '16:while'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], OY('@1'), AT_('@1:yirmi'), ['@1:lazer', 'fare', '16:while']]},
    {ad: 'defter', gosteri: true, adim: 2, kod: B2, ortam: AT(), duzen: 'tahta', on: 0.4, art: 1.1, c: [
      'Defterinin kenarına adam çizip sayfaları hızla çevirdin mi? Her sayfada azıcık ilerler, sen koştuğunu sanırsın.',
      'Döngü bütün sayfaları aynı anda gösterdi. Bize her tickte tek bir sayfa lazım.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1740, 740, 'Defterin kenarı', {bak: [[0, 0.5, 1.4, 0, 3]], ek: [[0, BOS]], canlilar: [{tur: 'villager', x: SX(0), z: 6.4, yon: 90, bit: '@0:çizip'}, ...KOS('@0:çizip', 14), ...KOS(ZA('@0:çizip', 112), 7), {tur: 'villager', x: SX(7), z: 6.4, yon: 90, bas: ZA('@0:çizip', 168), bit: '@1:bütün'}, ...Array.from({length: SAYFA}, (_, i) => ({tur: 'villager', x: SX(i), z: 6.4, yon: 90, bas: '@1:bütün', bit: '@1:bize'})), ...KOS('@1:bize', 9), {tur: 'villager', x: SX(7), z: 6.4, yon: 90, bas: ZA('@1:bize', 72)}]}),
      ...Array.from({length: SAYFA}, (_, i) => B(90, 1740, 830, `${i + 1}. sayfa`, 130, 'mavi', ZA('@0:çizip', i * 14), ZA('@0:çizip', (i + 1) * 14 - 3))), B(90, 1740, 830, 'Adam çiz, sayfayı çevir', 120, 'mavi', 6, '@0:çizip-8'), B(90, 1740, 830, 'Koşuyor gibi!', 130, 'yesil', ZA('@0:çizip', 114), '@1'), B(90, 1740, 830, 'Hepsi aynı anda: lazer', 124, 'pembe', '@1:bütün', '@1:bize-8'), B(90, 1740, 830, 'Her tick bir sayfa: mermi', 124, 'yesil', '@1:bize'),
    ]}},
    {ad: 'kayit', gosteri: true, adim: 2, kod: B2, ortam: AT(), duzen: 'tahta', on: 0.4, art: 1, c: [
      'Merminin bütün bilgisi tek bir kayıtta durur. Yeri, yönü, bir de ömrü. Ömür, kaç adımı kaldığıdır.',
      'Her tick aynı iş. Bir adım at, ömründen bir düş. Ömrü kaldıysa, kaydı sonraki ticke gönder.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1020, 740, 'Her tick', {bak: [[0, 0.1, 1.8, 0, 3]], ek: [[0, BOS]], canlilar: [{...BEN, x: 3, z: 6}], parcacik: [...YAK('@0:yeri', 12, 2.1, 65.6, 5.8, 24, 0.14), ...['@1:adım', '@1:ömründen', '@1:ömrü', '@1:kaydı', '@1:ticke', '@1:gönder'].flatMap((z, i) => YAK(z, i === 5 ? 3 : 1, 1.3 - i * 0.8, 65.6, 5.8, 28, 0.15))]}),
      {t: 'kagit', x: 1170, y: 40, w: 650, baslik: 'Merminin kaydı', gir: 4, isler: [['yeri: x, y, z', '@0:yeri'], ['yönü: yon', '@0:yönü'], ['ömrü: omur', '@0:ömrü']], okuma: [[1, '@0:yeri'], [2, '@0:yönü'], [3, '@0:ömrü'], [1, '@1:adım'], [3, '@1:ömründen']]},
      KUTU(1345, 560, 330, 'omur', 'sari', '@0:ömür', [['@0:kaç', '20'], ['@1:ömründen', '19'], ['@1:ömrü', '18'], ['@1:kaydı', '17'], ['@1:ticke', '16'], ['@1:gönder', '15']]),
      B(90, 1020, 830, 'Kayıt: merminin çantası', 82, 'turuncu', 8, '@1-8'), B(90, 1020, 830, 'Yürü, say, gönder', 112, 'yesil', '@1'),
    ]}},
    {ad: 'balon', gosteri: true, adim: 2, kod: D2, ortam: AT(), duzen: 'esit', on: 0.4, art: 1, c: [
      'Göğe bir kalp balonu bırakalım. Döngüyü siliyorum, içindeki üç satır kalıyor. Bir çağrı, bir adım.',
      ['Altına soruyu yazıyorum. Ömrü kaldıysa sonraki tickte yine yüksel, aynı kayıtla.', null, 0.2],
      ['Bırakıyorum. Süzüle süzüle çıktı!', null, 0.2],
    ], i: [['@0:döngüyü', 'sec', 11, 12], ['@0:siliyorum+20', 'kod', D2B], ['@0:üç', 'odak', [11, 12, 13]], ['@1', 'odak', null], ['@1:soruyu', 'ekle', 13, '\n    ' + BKUR], ['@1!', 'fare', '15:if (b'], AT_('@2:bırakıyorum'), ['@2:süzüle', 'fare', 'oyun'], AT_('@2:çıktı')]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Bu döngüyü kaldır, fonksiyon bir çağrıda tek adım atsın.',
      'Ömrü kaldıysa sonraki tickte kendini yeniden çağırsın. Bekleme sıfır, yani hemen sıradaki tick.',
    ], i: [['@0:döngüyü', 'fare', '16:while'], ['@0:döngüyü', 'isaret', '16:while (m.omur > 0)'], ['@1:ömrü', 'fare', '23:m.omur']]},
    // ---- 3: ne kadar hızlı ----
    {ad: 'soru', bolum: 'Ne kadar hızlı?', soru: 3, duzen: 'soru', c: ['Topun her tick bir blok gidiyor. Sunucu da saniyede yirmi tick çalışıyor. Öyleyse top bir saniyede kaç blok gider?']},
    // ---- 4: hızlı mermi ----
    {ad: 'atla', bolum: 'Hedefi atlayan hız', gosteri: true, adim: 4, kod: B4, ortam: AT(YAKIN), duzen: 'oyun', on: 0.4, art: 0.8, c: [
      'Hızı iki katına çıkardım, tick başına iki blok. Karşıdaki tahtaya atıyorum.',
      ['İçinden geçip gitti! Bir blok ileriden atayım. Bu kez değdi.', null, 0.6],
      ['Aynı kod, aynı tahta. Oyuncular buna, bazen vurmuyor, der.', null, 0.3],
    ], i: [['@0:karşıdaki', 'fare', 'oyun'], AT_('@0:atıyorum'), AT_('@1:geçip'), BAS('@1:bir', 'git/0.5/13.5'), AT_('@1:atayım'), SOH('@1:değdi')]},
    {ad: 'tavuk', gosteri: true, adim: 4, kod: B4, ortam: AT({kontrol: IKIYER}), duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Bahçe kapısına bir kamera koydun, iki saniyede bir fotoğraf çekiyor. Tavuk ilk fotoğraftan sonra koştu, ikinciden önce kayboldu.',
      'Kameraya sorarsan, buradan tavuk filan geçmedi.',
    ], perde: {gorsel: [
      ...[[90, 40, 1080, 760, 'Bahçe kapısı', 4, [{tur: 'chicken', x: 5.6, z: 6.6, yon: 90, bas: '@0:tavuk', bit: '@0:kayboldu', yol: [['@0:tavuk', 5.6, 6.6], ['@0:kayboldu', -5.4, 6.6]]}]], [1230, 40, 600, 400, '1. fotoğraf', '@0:fotoğraf', []], [1230, 480, 600, 400, '2. fotoğraf', '@0:kayboldu', []]].map(([x, y, w, h, ad, an, canlilar]) => OYUN(x, y, w, h, ad, {goster: an, gir: an, bak: [[0, 0.5, 2, 0, 5]], ek: [[0, [...BOS, ...D3('fence', -7, 64, 8, -2, 64, 8), ...D3('fence', 3, 64, 8, 8, 64, 8), ...[-2, 3].flatMap((k) => [['fence', k, 65, 8], ['glowstone', k, 66, 8]]), ...D3('hay_block', 5, 64, 10, 6, 65, 10), ...D3('hay_block', -5, 64, 11, -4, 64, 11)]]], canlilar})),
      B(90, 1080, 850, '2 saniyede bir fotoğraf', 96, 'mavi', 8, '@0:tavuk-8'), B(90, 1080, 850, 'Tavuk arada geçti!', 112, 'turuncu', '@0:tavuk', '@1-8'), B(90, 1080, 850, 'İki fotoğraf da boş', 112, 'pembe', '@1'),
    ]}},
    {ad: 'durak', gosteri: true, adim: 4, kod: B4, ortam: AT({kontrol: IKIYER}), duzen: 'tahta', on: 0.4, art: 1, c: [
      'Mermi de her tick yalnız durduğu yere bakıyor. Yirmi buçukta tahta yok. Sonraki durak yirmi iki buçuk, tahtanın arkası.',
      'Çare, daha sık bakmak. İki blokluk yolu dörde böl. Yarım blok git, bak. Yine git, yine bak.',
      'Hepsi aynı tickin içinde olur. Hız değişmez.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1740, 700, 'Yandan', {bak: [[0, 2, 1.8, 0, 13], ['@1', 2, 1.8, 0, 13], ['@1:iki', 2.4, 2.8, 0, 13]], ek: [[0, [...BOS, ...D3('gravel', -9, 63, 6, 12, 63, 8), ...D3('wool', 1, 64, 7, 1, 67, 7, 14)]], ['@0:mermi', [['gold_block', 6, 63, 6]]], ['@0:durduğu', [['gold_block', 4, 63, 6]]], ['@0:yirmi', [['gold_block', 2, 63, 6]]], ['@0:sonraki', [['gold_block', 0, 63, 6]]], ['@1:iki', [['gravel', 6, 63, 6], ['gravel', 0, 63, 6]]]],
        parcacik: [...YAK('@0:mermi', 2, 6.5, 65.6, 6.4, 34, 0.15), ...YAK('@0:durduğu', 3, 4.5, 65.6, 6.4, 34, 0.15), ...YAK('@0:yirmi', 5, 2.5, 65.6, 6.4, 34, 0.15), ...YAK('@0:sonraki', 7, 0.5, 65.6, 6.4, 34, 0.15), ...YAK('@1:iki', 3, 4.5, 65.6, 6.4, 24, 0.09), ...[['@1:yarım', 4, 6], ['@1:bak#1', 3.5, 5], ['@1:yine', 3, 4], ['@1:yine#2', 2.5, 3]].flatMap(([z, x, n]) => YAK(z, n, x, 65.6, 6.4, 24, 0.07)),
          ...['@2', '@2:hız'].flatMap((z) => [...[4, 3.5, 3, 2.5].map((x, i) => TOP(ZA(z, i * 4), x, 65.6, 6.4, 30, 0.08)), TOP(ZA(z, 16), 2.1, 65.6, 6.4, 40, 0.25, 'lava')])]}),
      B(90, 1740, 790, 'Tahta 21 ile 22 arasında', 116, undefined, 8, '@0:yirmi-8'), B(90, 1740, 790, 'Durak 20.5: tahta yok', 124, 'mavi', '@0:yirmi', '@0:sonraki-8'), B(90, 1740, 790, 'Durak 22.5: tahta arkada kaldı', 112, 'pembe', '@0:sonraki', '@1-8'), B(90, 1740, 790, 'Daha sık bak', 124, 'yesil', '@1', '@1:iki-8'), B(90, 1740, 790, '2 blok = 4 × yarım blok', 124, 'yesil', '@1:iki', '@2-8'), B(90, 1740, 790, 'Dört kez baktı, hız aynı', 124, 'sari', '@2'),
    ]}},
    {ad: 'tavan', gosteri: true, adim: 4, kod: D4A, ortam: AT(TAVANLI), duzen: 'esit', on: 0.4, art: 1, c: [
      'Balonu da hızlandırdım, tick başına üç blok. Bırakıyorum, tavandan geçti.',
      ['Yolu altı parçaya bölüyorum. Her parçada yürü, çiz, tavana bak.', null, 0.3],
      ['Adımı da altıya böleceğim, yoksa altı kat hızlı giderdi.', null, 0.2],
      ['Bırakıyorum. Tavanda patladı!', null, 0.2],
    ], i: [['@0:üç', 'fare', '1:HIZ'], AT_('@0:bırakıyorum'), OY('@0:tavandan'), ['@1:yolu', 'ekle', 5, '    ' + FOR + '\n    {'], ['@1:tavana', 'ekle', 10, '    }'], ['@2:adımı', 'degistir', 8, 'HIZ;', 'HIZ / PARCA;'], ['@2:hızlı', 'kod', D4B], AT_('@3'), ['@3:tavanda', 'kutla', 'oyun'], SOH('@3:patladı')]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Yürüme, çizme ve bakma satırlarını, parça sayısı kadar dönen bir döngüye al. Adımı da parçaya böl.',
      'Ömür ile sonraki tick döngünün dışında kalsın. Bitince iki yerden de at.',
    ], i: [['@0:yürüme', 'fare', '6:m.x'], ['@0:bakma', 'fare', '11:hedefte'], ['@0:parça', 'fare', '2:PARCA'], ['@0:adımı', 'isaret', '6:m.x += m.yon.x * HIZ;'], ['@1:ömür', 'fare', '13:m.omur'], ['@1:iki', 'fare', 'panel:git/0.5/1.5']]},
    // ---- 5: ateş topu ----
    {ad: 'valiz', bolum: 'Ateş topu', gosteri: true, adim: 5, kod: B5, ortam: AT(), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Şimdi topun bütününü sen yazacaksın. Yalnız bir tuzak var. Yolculukta herkes kendi valizini taşır.',
      'Tek bir ortak valiz olsaydı, ikinci yolcu içindekini atıp kendi eşyasını koyardı.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1080, 760, 'Durak', {bak: [[0, 0.6, 2.7, 0, 5]], ek: [[0, [...BOS, ...D3('planks', -8, 63, 4, 9, 63, 9), ...D3('quartz_block', -8, 64, 10, 9, 67, 10), ...D3('concrete', -3, 65, 10, 4, 66, 10, 11)]], ['@1', [['chest', 0, 64, 6]]]],
        canlilar: [...[[2.6, 'apple', 10], [-1.4, 'bread', 24]].map(([x, el, gec], i) => ({tur: 'villager', ad: i ? 'Ece' : 'Can', x, z: 6.6, yon: 180, el, bit: '@1', yol: [[0, x + 6, 6.6], [gec + 50, x, 6.6]], salla: i ? ['@0:kendi'] : ['@0:herkes']})),
          {tur: 'villager', ad: 'Can', x: 2.6, z: 6.6, yon: 180, bas: '@1', bit: '@1:ikinci', el: 'apple', salla: ['@1:ortak']}, {tur: 'villager', ad: 'Can', x: 2.6, z: 6.6, yon: -120, bas: '@1:ikinci', unlem: '@1:atıp'}, {tur: 'villager', ad: 'Ece', x: -1.4, z: 6.6, yon: 180, bas: '@1', el: 'bread', salla: ['@1:atıp', '@1:koyardı']}]}),
      ...[[180, 'function ates(c, p)', 'turuncu', 6, '@0:herkes-8', 46], [340, 'function ilerle(c, m)', 'turuncu', '@0:bütününü', '@0:herkes-8', 46], [180, 'Can: elma', 'mavi', '@0:herkes', '@1-8', 72], [380, 'Ece: ekmek', 'pembe', '@0:kendi', '@1-8', 72]].map(([y, yazi, r, an, son, punto]) => ({...KART(1210, y, 640, yazi, r, an, punto), son})),
      KUTU(1320, 200, 420, 'valiz', 'sari', '@1:tek', [['@1:ortak', 'elma'], ['@1:kendi', 'ekmek']]),
      B(90, 1080, 850, 'Herkesin kendi valizi', 104, 'yesil', '@0:herkes', '@1-8'), B(90, 1080, 850, 'Top: senin kodun', 112, 'turuncu', 6, '@0:herkes-8'), B(90, 1080, 850, 'Tek valiz', 112, 'sari', '@1', '@1:ikinci-8'), B(90, 1080, 850, 'Elma nereye gitti?', 112, 'pembe', '@1:ikinci'),
    ]}},
    {ad: 'ortak', gosteri: true, adim: 5, kod: D5, ortam: AT({kontrol: [['fonk', 'sol', 'Sola balon'], ['fonk', 'sag', 'Sağa balon']]}), duzen: 'esit', on: 0.4, art: 1.4, c: [
      'Burada kayıt en tepede, tek bir kutu. Sola bir balon bırakıyorum, hemen ardından sağa.',
      ['Soldaki yarı yolda kayboldu! Sağdaki, onun kaydını ezdi.', null, 0.4],
      ['Kaydı fonksiyonun içine alıyorum, parantezden elden ele veriyorum. Sola, sağa. İkisi de yolunda!', null, 0.3],
    ], i: [['@0:tek', 'fare', '1:b;'], BAS('@0:balon', 'fonk/sol'), BAS('@0:ardından', 'fonk/sag'), OY('@1'), ['@1:sağdaki', 'isaret', '7:b = {', '@1!'], ['@2:içine', 'kod', D5B], ['@2:içine', 'isaret', '4:b = {', '@2:parantezden'], ['@2:parantezden', 'isaret', '6:yuksel(c, b)', '@2:sola'], BAS('@2:sola', 'fonk/sol'), BAS('@2:sağa', 'fonk/sag'), ['@2:yolunda', 'kutla', 'oyun']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende, ateş topu baştan sona senin. Atış fonksiyonu kaydı yapsın ve yürüyüşü başlatsın.',
      'Yürüyüş her tick bir blok gitsin, izini çizsin. Ömrü bitince de sönme işini çağırsın. Süsler aşağıda hazır.',
    ], i: [['@0:atış', 'fare', '1:ates'], ['@0:atış', 'isaret', '1:function ates(c, p)'], ['@1:yürüyüş', 'fare', '6:ilerle'], ['@1:yürüyüş', 'isaret', '6:function ilerle(c, m)'], ['@1:süsler', 'fare', '16:Hazır']]},
    // ---- 6: düşen top ----
    {ad: 'yay', bolum: 'Zor hali: düşen top', gosteri: true, adim: 6, kod: B6, ortam: AT(), duzen: 'tahta', on: 0.5, art: 1.2, c: [
      'Havaya bir top at. Çıkarken yavaşlar, tepede bir an durur, sonra gittikçe hızlanarak düşer.',
      'Demek ki yerçekimi yeri değil, hızı değiştirir. Her tick hızdan küçücük bir şey eksilir.',
      'Hız artıyken çıkar, sıfırda durur, eksiyken iner.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1080, 860, 'Havaya at', {bak: [[0, 0.6, 0.4, 0, -10]], ek: [[0, BOS]], canlilar: [{...BEN, x: 3.6, z: 6}], parcacik: [...YAK(6, 2, 2.7, 64.8, 6), ...YAY('@0:çıkarken', '@0:tepede', '@0:sonra'), ...['@1', '@1:yerçekimi', '@1:yeri', '@1:hızı', '@1:değiştirir', '@1:her', '@1:hızdan', '@1:küçücük', '@1:şey', '@1:eksilir'].flatMap((z, i) => YAK(z, i === 9 ? 2 : 1, 2.6 - i * 0.22, 68.9 - 4.1 * (1 - i / 9) ** 2, 6, 20, 0.1)), ...YAY('@2:artıyken', '@2:sıfırda', '@2:eksiyken')]}),
      KUTU(1300, 200, 440, 'hiz.y', 'mavi', 6, [['@0:çıkarken', '0.4'], ['@0:tepede', '0'], ['@0:sonra', '-0.4'], ['@1', '0.4'], ['@1:her', '0.36'], ['@1:küçücük', '0.32'], ['@1:eksilir', '0.28'], ['@2:sıfırda', '0'], ['@2:eksiyken', '-0.4']]),
      B(1180, 680, 870, 'yavaşlıyor', 110, 'yesil', '@0:çıkarken', '@0:tepede-6'), B(1180, 680, 870, 'duruyor', 110, 'sari', '@0:tepede', '@0:sonra-6'), B(1180, 680, 870, 'hızlanıyor', 110, 'pembe', '@0:sonra', '@1-6'), B(1180, 680, 870, 'değişen: hız', 96, 'mavi', '@1', '@1:hızdan-6'), B(1180, 680, 870, 'hız − çekim', 96, 'sari', '@1:hızdan', '@2-6'), B(1180, 680, 870, 'çıkıyor', 110, 'yesil', '@2:artıyken', '@2:sıfırda-6'), B(1180, 680, 870, 'tepede', 110, 'sari', '@2:sıfırda', '@2:eksiyken-6'), B(1180, 680, 870, 'düşüyor', 110, 'pembe', '@2:eksiyken'),
    ]}},
    {ad: 'para', gosteri: true, adim: 6, kod: D6, ortam: AT(), duzen: 'esit', on: 0.4, art: 1.1, c: [
      'Yazı tura atıyorum. Param göğe gitti, dönmüyor! Çünkü hızı hiç değişmiyor.',
      ['Her tick hızından çekimi eksiltiyorum. Yere değince de dursun.', null, 0.3],
      ['Bir daha atıyorum. Çıktı, yavaşladı, geri geldi!', null, 0.2],
    ], i: [AT_('@0:atıyorum'), OY('@0:param'), ['@0:hızı', 'fare', '13:para.hiz'], ['@1:hızından', 'ekle', 13, '    para.hiz -= CEKIM;'], ['@1:yere', 'degistir', 17, 'para.y < 80', 'para.y > 64'], AT_('@2:atıyorum'), OY('@2:çıktı'), ['@2!', 'kutla', 'oyun']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Bu kayıtta yön yerine hız var, her eksen için ayrı. Yukarı aşağı olanı, her tick çekim kadar azalt.',
      'Top yerin altına inince de sönsün. Yer, altmış dörtte.',
    ], i: [['@0:hız', 'fare', '15:m.hiz.y'], ['@0:yukarı', 'isaret', '15:m.y += m.hiz.y;'], ['@0:çekim', 'fare', '1:CEKIM'], ['@1:sönsün', 'fare', '22:m.omur'], ['@1:sönsün', 'isaret', '22:' + BIT]]},
    {ad: 'dokun', bolum: 'Ayda atsaydın', gosteri: true, adim: 6, kod: C6, ortam: AT(), duzen: 'kod', c: ['Küçük bir soru. Aynı topu ayda atsan, çok daha yavaş düşerdi. Hangi sayıyı küçültürdün? Üstüne dokun.'],
      dokun: {dogru: ['1:var CEKIM = 0.04;'], yakin: ['18:' + CEK, '15:m.y += m.hiz.y;'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'ay', gosteri: true, adim: 6, kod: C6, ortam: AT({sira: 2}), duzen: 'esit', on: 0.3, art: 1.1, c: [
      'Şimdi dünyadayız, atıyorum. Çabucak düştü.',
      ['Çekimi küçülttüm, artık aydayız. Süzüldükçe süzüldü!', null, 0.2],
    ], i: [AT_('@0:atıyorum'), OY('@0:çabucak'), ['@1:çekimi', 'degistir', 1, '0.04', '0.01'], AT_('@1:artık'), OY('@1:süzüldükçe'), ['@1!', 'kutla', 'oyun']]},
    // ---- 7: kendi oyununda ----
    {ad: 'sira7', bolum: 'Kendi oyununda yap', gorev: 7, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi dünyanda dene. Ateş topunu bir alaz çubuğuna bağla, sonra düz, yukarı ve çapraz at.',
      'En son ince bir duvara at. İçinden geçecek, şaşırma. Onu iki ders sonra çözeceğiz.',
    ], i: [['@0:ateş', 'fare', 'madde-0'], ['@0:ateş', 'isaret', 'madde-0'], ['@0:düz', 'fare', 'madde-2'], ['@1:duvara', 'fare', 'madde-4']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 5, kod: C5, ortam: AT(), duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Mermi bir kayıttır. Her tick bir adım atar, kendini yeniden kurar.',
      'Her atışın kendi kaydı olur.',
      'Hızlıysa yolu parçala, her parçada bak.',
      'Yerçekimi yerden değil, hızdan eksilir.',
    ], perde: {gorsel: OZET([['Mermi: yer, yön, ömür', '@0:mermi'], ['Her atışa kendi kaydı', '@1'], ['Hızlıysa parçala, her parçada bak', '@2'], ['Çekim hızdan eksilir', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık asandan ateş çıkıyor, eline sağlık! Ama top zombinin içinden geçip gidiyor. Sıradaki derste kime değdiğini bilecek, canını da yakacak.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-eksen'},
      durum: [
        {hata: true, kod: '(?:^|[^.\\w])getEyeHeight', ad: 's1-kimin', yer: '~getEyeHeight', yazi: 'Kimin göz boyu? p.getEyeHeight()'}, {hata: null, kod: 'getEyeHeight(?!\\s*\\()', ad: 's1-parantez', yer: '~getEyeHeight', yazi: 'Çağırmak için parantez ister: p.getEyeHeight()'},
        {kod: 'y:\\s*p\\.getEyeHeight\\(\\)(?![^,}]*k\\.y)', ad: 's1-yersiz', yer: '~p.getEyeHeight'}, {kod: 'k\\.[xyz]\\s*\\*', ad: 's1-carp', yer: '~m = {'}, {kod: '-\\s*yon\\.', ad: 's1-arka', yer: '~m = {'}, {kod: '[{,]\\s*[xz]:\\s*k\\.[xz]\\s*[+-]\\s*\\d', ad: 's1-sabit', yer: '~m = {'},
        {neden: '^Kıvılcımın yeri', ad: 's1-sayi', yer: '~m = {'},
        {neden: '^Düz bakınca', kod: 'getEyeHeight', yok: 'm = \\{[^}]*yon\\.', ad: 's1-yuzunde', yer: '~m = {', iyi: true}, {neden: '^Düz bakınca', kod: 'm = \\{[^}]*yon\\.', yok: 'getEyeHeight', ad: 's1-ayakta', yer: '~m = {', iyi: true}, {neden: '^Batıya', kod: 'm = \\{[^}]*getEyeHeight', yok: 'yon\\.y', ad: 's1-yukari', yer: '~m = {', iyi: true}, {kod: 'm = \\{[^}]*getEyeHeight', ad: 's1-eksen', yer: '~m = {', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-tek', sonsuz: 's2-omursuz'},
      durum: [
        {hata: null, kod: 'scheduleScript\\([^,\\n]*,\\s*ilerle\\s*\\(', ad: 'hemen', yer: '~scheduleScript', yazi: 'Sonraya bırakmak için sar: function (c2) { ilerle(c2, m); }'}, {hata: null, kod: 'scheduleScript\\([^,\\n]*,\\s*ilerle\\s*\\)|ilerle\\(\\s*c2?\\s*\\)', ad: 'kayitsiz', yer: '~scheduleScript', yazi: 'Kaydı da ver: function (c2) { ilerle(c2, m); }'}, {hata: null, kod: '(?:while|for)\\s*\\([\\s\\S]*scheduleScript', ad: 's2-ikisi', yer: '~while'},
        {hata: null, kod: 'scheduleScript[\\s\\S]*\\{\\s*(?:ates|main)\\(', ad: 's2-bastan', yer: '~scheduleScript'}, {hata: null, kod: 'ilerle\\(c, m\\)\\s*\\{', yok: 'omur\\s*--|--\\s*m\\.omur|omur\\s*-=|omur\\s*=\\s*m\\.omur\\s*-', ad: 's2-omursuz', yer: '~function ilerle'}, {hata: null, kod: 'ilerle\\(c, m\\)\\s*\\{[\\s\\S]*[^\\w]ilerle\\(c, m\\);', yok: 'scheduleScript|while', ad: 's2-beklemez', yer: '~function ilerle'},
        {kod: 'scheduleScript\\(\\s*[1-9]', ad: 's2-yavas', yer: '~scheduleScript'}, {neden: 'hâlâ gidiyor', ad: 's2-durmaz', yer: '~scheduleScript', iyi: true}, {neden: '^Yirmi adım', ad: 's2-bir', yer: '~omur >', iyi: true}, {neden: '^Top 1 noktada', yok: 'scheduleScript', ad: 's2-tek', yer: '~m.omur--', iyi: true}, {neden: '^Top', kod: 'scheduleScript', ad: 's2-kosul', yer: '~if ('},
      ],
    },
    3: {soru: ['s3-bir', 's3-dogru', 's3-sunucu'], ipucu: ['s3-ipucu']},
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-ayni', hicsohbet: 's4-ayni', eksik: 's4-ayni'},
      durum: [
        {hata: null, kod: '(?:for|while)\\s*\\([^{]*\\{[^}]*(?:scheduleScript|omur\\s*--)', ad: 's4-iceride', yer: '~m.omur--'}, {kod: 'for\\s*\\([^\\n]*\\)\\s*\\n?\\s*m\\.', ad: 's4-suslu', yer: '~for ('}, {kod: 'HIZ\\s*=(?!\\s*2\\b)', ad: 's4-hiz', yer: '~HIZ ='}, {kod: 'yon\\.\\w\\s*\\*[^;\\n]*\\*\\s*PARCA', ad: 's4-carp', yer: '~* PARCA'},
        {kod: '(?=[\\s\\S]*/\\s*PARCA)[\\s\\S]*yon\\.\\w\\s*\\*\\s*HIZ\\s*;', ad: 's4-eksen', yer: '~* HIZ;', iyi: true}, {kod: 'for\\s*\\(', yok: '/\\s*PARCA|0\\.5|/\\s*4', ad: 's4-bolme', yer: '~m.x +=', iyi: true}, {neden: 'Dört tickte', kod: '\\w\\s*=\\s*0\\s*;\\s*\\w+\\s*(?:<=|<(?!\\s*(?:PARCA|4)\\b))|=\\s*1\\s*;\\s*\\w+\\s*<\\s*PARCA', ad: 's4-tur', yer: '~for ('}, {neden: 'devam etti', ad: 's4-donmedi', yer: '~hedefte(c, m))'},
        {neden: 'içinden geçti', kod: 'for\\s*\\([\\s\\S]*\\}\\s*(?:ciz\\(c, m\\);\\s*)?if\\s*\\(hedefte', ad: 's4-disarida', yer: '~hedefte(c, m))'}, {neden: '^Dört tickte', kod: 'PARCA\\s*;', yok: 'for\\s*\\(|while', ad: 's4-dongusuz', yer: '~m.x +=', iyi: true}, {neden: 'içinden geçti', kod: '/\\s*PARCA', yok: 'for\\s*\\(|while', ad: 's4-dongusuz', yer: '~m.x +=', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos', eksik: 's5-iz', sonsuz: 's5-omursuz'},
      durum: [
        {hata: null, kod: 'scheduleScript\\([^,\\n]*,\\s*ilerle\\s*\\(', ad: 'hemen', yer: '~scheduleScript', yazi: 'Sonraya bırakmak için sar: function (c2) { ilerle(c2, m); }'}, {neden: '^İkinci', ad: 's5-ortak', yer: '~m = {'}, {hata: null, kod: 'scheduleScript\\([^,\\n]*,\\s*ilerle\\s*\\)|ilerle\\(\\s*c2?\\s*\\)', ad: 'kayitsiz', yer: '~ilerle', yazi: 'Kaydı da ver: function (c2) { ilerle(c2, m); }'},
        {kod: 'ates\\(c, p\\)\\s*\\{\\s*\\}\\s*function ilerle\\(c, m\\)\\s*\\{\\s*\\}', ad: 's5-bos'}, {neden: '^Top 0', kod: 'ilerle\\(c, m\\)\\s*\\{\\s*\\}', ad: 's5-yurumez', yer: '~function ilerle', iyi: true}, {neden: '^Top 0', kod: 'ates\\(c, p\\)\\s*\\{\\s*\\}', ad: 's5-atissiz', yer: '~function ates', iyi: true}, {neden: '^Top 0', yok: 'ates\\(c, p\\)\\s*\\{(?:(?!\\n\\})[\\s\\S])*ilerle\\(', ad: 's5-cagirmadi', yer: '~function ates', iyi: true}, {neden: '^Top 0', yok: 'ilerle\\(c, m\\)\\s*\\{(?:(?!\\n\\})[\\s\\S])*\\biz\\(', ad: 's5-iz', yer: '~function ilerle', iyi: true},
        {hata: null, kod: 'scheduleScript', yok: 'omur\\s*--|--\\s*m\\.omur|omur\\s*-=|omur\\s*=\\s*m\\.omur\\s*-', ad: 's5-omursuz', yer: '~function ilerle'}, {kod: 'omur:\\s*(?!20\\b)\\d', ad: 's5-omur', yer: '~omur:'}, {neden: '^Top 1 adımda', yok: 'scheduleScript', ad: 's5-tekadim', yer: '~function ilerle', iyi: true}, {neden: '^Top göz', ad: 's5-goz', yer: '~m = {', iyi: true}, {neden: '^30 derece', ad: 's5-yukari', yer: '~m.z +=', iyi: true},
        {neden: '^Top yirmi|birden çok|sürüyor', kod: '\\)\\s*\\{?\\s*son\\(c, m\\)', yok: 'return', ad: 's5-return', yer: '~son(c, m)', iyi: true}, {neden: '^Top yirmi blok gitmeliydi, (?:2[2-9]|[3-9]\\d)|sürüyor', ad: 's5-durmaz', yer: '~scheduleScript', iyi: true}, {neden: 'çağrılmadı', ad: 's5-son', yer: '~function ilerle', iyi: true}, {neden: '^Top yirmi', ad: 's5-yol', yer: '~m.z'},
        {neden: '^Top 10 tickte', ad: 's5-seyrek', yer: '~scheduleScript'},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-ayni', eksik: 's6-cekim'},
      durum: [
        {hata: null, kod: 'm\\.yon\\b', ad: 's6-yon', yer: '~m.yon', yazi: 'Bu kayıtta yon yok, hiz var: m.hiz.y'}, {kod: 'm\\.hiz\\s*-', ad: 's6-nokta', yer: '~m.hiz -'}, {kod: 'm\\.hiz\\.y\\s*(?:\\+=\\s*CEKIM|=\\s*m\\.hiz\\.y\\s*\\+)', ad: 's6-arti', yer: '~CEKIM;'}, {kod: 'm\\.hiz\\.y\\s*=\\s*-?\\s*CEKIM', ad: 's6-esit', yer: '~m.hiz.y ='}, {kod: 'm\\.y\\s*(?:-=\\s*CEKIM|=\\s*m\\.y\\s*-\\s*CEKIM)', ad: 's6-konum', yer: '~m.y -'},
        {kod: 'm\\.hiz\\.[xz]\\s*-=', ad: 's6-eksen', yer: '~-= CEKIM'}, {neden: '^Top düşmüyor', kod: 'm\\.y\\s*<', ad: 's6-cekim', yer: '~m.z +=', iyi: true}, {neden: 'içine girdi|yere değince', kod: 'm\\.y\\s*<=?\\s*64\\s*&&|&&\\s*m\\.y\\s*<', ad: 's6-ve', yer: '~&&'}, {neden: 'içine girdi|yere değince', kod: 'm\\.y\\s*<=?\\s*(?!64)\\d', ad: 's6-sayi', yer: '~m.y <'}, {neden: 'içine girdi|yere değince', kod: 'm\\.y\\s*<=?\\s*64', ad: 's6-bitmedi', yer: '~m.y <'}, {neden: 'içine girdi|yere değince', ad: 's6-yer', yer: '~if (m.omur', iyi: true},
      ],
    },
    7: {dogru: ['s7-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet, çekim! Tek bir sayı, bambaşka bir dünya. Gel, deneyelim.'], i: [['@0', 'kutla', 'editor']]},
    'dokun-yakin': {c: ['Çok yaklaştın, düşüren satır bu. Ama sayının kendisi başka yerde duruyor. En üste bak.'], i: [['@0:düşüren', 'odak', [18]], ['@0:üste', 'fare', '1:var']]},
    'dokun-uzak': {c: ['Orası değil. Düşüren, her tick hızdan eksilen sayı. Adı neydi?'], i: [['@0:eksilen', 'odak', [18]]]},
    // ---- Zamanlama hataları (2. ve 5. adım) ----
    'hemen': {c: ['Zamanlarken fonksiyonu hemen çağırdın, bütün adımlar aynı tickte bitti. Onu küçük bir fonksiyonun içine sar, öyle ver.'], i: YER('@0:küçük')},
    'kayitsiz': {c: ['Yürüyen fonksiyon çağrıldı, ama eline kayıt verilmedi. Kim nerede, bilmiyor. Olayın yanına kaydı da koy.'], i: YER('@0:kaydı')},
    // ---- 1. Gözden çıkar ----
    's1-dogru': {c: ['Tam göz hizanda! Bir daha atalım.', ['Başını nereye çevirirsen, top oradan çıkacak.', null, 0.2]], i: [KUT, AT_('@0:atalım'), OY('@1')]},
    's1-ayni': {c: ['Alev hâlâ ayağının dibinde. Yüksekliğe göz boyunu, üç eksene de bakışı ekle.'], i: [OY('@0:alev'), ['@0:yüksekliğe', 'fare', '10:k.y'], ['@0:yüksekliğe', 'isaret', '10:m = { x: k.x, y: k.y, z: k.z };']]},
    's1-kimin': {c: ['Göz boyunu istedin, ama kiminkini söylemedin. Başına oyuncuyu ve bir nokta koy.'], i: YER('@0:başına')},
    's1-parantez': {c: ['Göz boyunun sonunda parantez yok. Öyle olunca sayı değil, fonksiyonun kendisi eklenir. Aç ve kapat.'], i: YER('@0:sonunda')},
    's1-yersiz': {c: ['Göz boyunu yazdın, ama ayağın yüksekliği gitti. Top dünyanın dibinde doğdu. İkisini topla.'], i: YER('@0:ikisini')},
    's1-carp': {c: ['Çarpınca top dünyanın öbür ucuna gidiyor. Bakış bir adımdır, yerine artıyla eklenir.'], i: YER('@0:artıyla')},
    's1-arka': {c: ['Top arkanda doğdu. Eksi, bakışın tersine götürür. Onu artı yap.'], i: YER('@0:eksi')},
    's1-sabit': {c: ['Düz bakınca doğru çıkıyor, ama başını çevirince top gelmiyor. Sabit sayı yerine bakışın o eksendeki parçasını ekle.'], i: YER('@0:sabit')},
    's1-yuzunde': {c: ['Göz hizası tamam! Ama top yüzünün tam içinde. Üç eksene de bakışı ekle, bir blok ileri çıksın.'], i: [OY('@0:yüzünün'), ...YER('@0:üç')]},
    's1-ayakta': {c: ['Top öne çıktı, güzel. Ama hâlâ yerde sürünüyor. Yüksekliğe göz boyunu da ekle.'], i: [OY('@0:yerde'), ...YER('@0:yüksekliğe')]},
    's1-yukari': {c: ['Düz atışta doğru. Ama yukarı bakınca top yukarı gitmiyor. Bakışın yukarı parçasını da yüksekliğe ekle.'], i: YER('@0:bakışın')},
    's1-eksen': {c: ['Çok az kaldı. Eksenlerden birinde bakış eksik ya da harfi karışmış. Her eksen kendi parçasını alsın.'], i: YER('@0:eksenlerden')},
    's1-sayi': {c: ['Topun yeri sayı çıkmadı. Bir yerde parantez eksik ya da harf yanlış. Bakışın parçaları küçük harfle yazılır.'], i: YER('@0:parantez')},
    's1-ipucu': {c: ['Yüksekliği düzelt. Ayağın yüksekliği, artı oyuncunun göz boyu.'], i: [['@0:yüksekliği', 'fare', '10:k.y'], ['@0:yüksekliği', 'isaret', '10:y: k.y']]},
    's1-ipucu2': {c: ['Bakışın üç parçası var. Her birini kendi eksenine artıyla ekle. Kalpte üçle çarpmıştım, sen çarpma.'], i: [['@0:bakışın', 'fare', '9:yon']]},
    's1-goster': {gosteri: true, kod: B1, ortam: AT({varliklar: []}), duzen: 'esit', c: [
      ['Ayağın yüksekliğine göz boyunu ekliyorum, bakışın yukarı parçasını da.', null, 0.2], ['Öteki iki eksene de bakışı ekliyorum.', null, 0.2], ['Çalıştırıyorum. Göz hizamda, bir adım önümde!', null, 0.2],
    ], i: [['@0:göz', 'degistir', 10, 'k.y,', `k.y + ${GOZ} + yon.y,`], ['@1:öteki', 'degistir', 10, 'k.x,', 'k.x + yon.x,'], ['@1:bakışı', 'degistir', 10, 'k.z }', 'k.z + yon.z }'], ['@2', 'tikla', 'calistir'], OY('@2:göz')]},
    // ---- 2. Her tick bir adım ----
    's2-dogru': {c: ['Uçtu! Bir daha bakalım.', ['Her tick bir sayfa. Ömrü bitince de kendiliğinden durdu.', null, 0.2]], i: [KUT, AT_('@0:bakalım'), OY('@1')]},
    's2-ayni': {c: ['Hâlâ lazer. Döngü bütün adımları tek tickte bitiriyor. Onu kaldır, içindeki satırlar kalsın.'], i: [OY('@0:lazer'), ['@0:döngü', 'fare', '16:while'], ['@0:döngü', 'isaret', '16:while (m.omur > 0)']]},
    's2-ikisi': {c: ['Zamanlamayı ekledin, ama eski döngü de duruyor. Ona iş kalmadan bütün ömrü o bitiriyor. Döngüyü kaldır.'], i: YER('@0:eski')},
    's2-bastan': {c: ['Sonraki tickte yeni bir atış başlatıyorsun, top hep elinde doğuyor. Atışı değil, yürüyen fonksiyonu aynı kayıtla çağır.'], i: YER('@0:yürüyen')},
    's2-omursuz': {c: ['Ömür hiç azalmıyor, bu mermi sonsuza kadar uçar. Her adımda ömründen bir düş.'], i: YER('@0:her')},
    's2-beklemez': {c: ['Fonksiyon kendini hemen çağırıyor, araya hiç zaman girmiyor. Onu sonraki ticke zamanla.'], i: YER('@0:zamanla')},
    's2-yavas': {c: ['Top uçuyor, ama yarı hızda. Zamanlanmış işin içinde bir yazarsan araya boş bir tick girer. Sıfır yaz.'], i: YER('@0:sıfır')},
    's2-durmaz': {c: ['Uçuyor, ama hiç durmuyor. Ömrü bitse de yeni iş kuruluyor. Zamanlamadan önce ömrü kaldı mı diye sor.'], i: YER('@0:zamanlamadan')},
    's2-bir': {c: ['Neredeyse. Adım sayısı yirmi değil. Ömür sıfırdan büyükse sürsün, sıfır olunca dursun.'], i: YER('@0:ömür')},
    's2-tek': {c: ['Güzel, bir çağrı bir adım. Ama ikinci adımı attıran yok. En alta, ömrü kaldıysa sonraki tick için zamanla.'], i: YER('@0:alta')},
    's2-kosul': {c: ['Zamanlama hazır, ama sıra ona gelmiyor. Koşulu ters yazmış olabilirsin. Ömrü sıfırdan büyükse çağırsın.'], i: YER('@0:koşulu')},
    's2-ipucu': {c: ['Döngünün satırını ve iki süslü parantezini sil. İçindeki beş satır olduğu gibi kalsın.'], i: [['@0:döngünün', 'fare', '16:while'], ['@0:döngünün', 'isaret', '16:while (m.omur > 0)']]},
    's2-ipucu2': {c: ['Balondaki kalıbın aynısı. Ömür sıfırdan büyükse, sıfır tick sonrası için küçük bir fonksiyon ver. O da yürüyüşü aynı kayıtla çağırsın.'], i: [['@0:ömür', 'fare', '23:m.omur']]},
    's2-goster': {gosteri: true, kod: B2, ortam: AT({varliklar: []}), duzen: 'esit', c: [
      ['Döngüyü ve parantezlerini siliyorum.', null, 0.2], ['Altına, ömrü kaldıysa sonraki tickte yine yürüsün diyorum.', null, 0.2], ['Çalıştırıyorum. İşte uçan bir top!', null, 0.2],
    ], i: [['@0', 'sec', 16, 17], ['@0:siliyorum+16', 'kod', K2(...ADIM)], ['@1:altına', 'ekle', 21, '\n    ' + DEV], ['@1!', 'fare', '23:if ('], AT_('@2'), OY('@2:uçan')]},
    // ---- 3. Ne kadar hızlı ----
    's3-dogru': {c: ['Evet, yirmi blok! Koşan bir oyuncu altı bloğu bile bulamaz, bu toptan kaçamaz.']},
    's3-bir': {c: ['O, tek bir tickte gittiği yol. Bir saniyenin içinde kaç tick vardı?']},
    's3-sunucu': {c: ['Kasılan sunucuda biraz yavaşlar, doğru. Ama tick başına yol hep aynı. Sağlıklı sunucuda hesabı sen yap.']},
    's3-ipucu': {c: ['Tick başına bir blok, saniyede yirmi tick. İkisini çarp.']},
    // ---- 4. Hızlı mermi ----
    's4-dogru': {c: ['Tahta yakalandı! Bir blok ileriden de atıyorum.', ['Oradan da değdi. Artık bazen yok, hep var.', null, 0.3]], i: [KUT, BAS('@0:blok', 'git/0.5/1.5'), AT_('@0:atıyorum'), SOH('@1')]},
    's4-ayni': {c: ['Top hâlâ iki bloğu tek sıçrayışta geçiyor. Yürüme, çizme ve bakma satırlarını parça sayısı kadar dönen bir döngüye al.'], i: [OY('@0:top'), ['@0:yürüme', 'fare', '6:m.x'], ['@0:yürüme', 'isaret', '6:m.x += m.yon.x * HIZ;']]},
    's4-iceride': {c: ['Ömür ya da zamanlama döngünün içinde kalmış, her tick dört kez çalışıyor. İkisini de döngünün altına, dışarı al.'], i: YER('@0:ikisini')},
    's4-suslu': {c: ['Döngünün süslü parantezi yok, o yüzden yalnız ilk satır tekrar ediyor. Beş satırı da parantezin içine al.'], i: YER('@0:süslü')},
    's4-hiz': {c: ['Topu yavaşlattın, o zaman yakalar tabii. Ama biz hızlı kalsın istiyoruz. Hız iki olsun, yolu parçaya böl.'], i: YER('@0:hız')},
    's4-carp': {c: ['Parçayla çarpınca adım küçülmedi, büyüdü. Hızı parça sayısına böl.'], i: YER('@0:böl')},
    's4-eksen': {c: ['Yaklaştın. Eksenlerden biri hâlâ bütün adım atıyor, top yamuk gidiyor. Üç satırı da parçaya böl.'], i: YER('@0:biri')},
    's4-bolme': {c: ['Döngü tamam, ama her parçada koca adım atılıyor. Top dört kat hızlandı. Adımı parça sayısına böl.'], i: YER('@0:adımı')},
    's4-tur': {c: ['Döngünün tur sayısı parça sayısına eşit değil, tickte gidilen yol değişti. Sıfırdan başla, parça sayısından küçükken dön.'], i: YER('@0:döngünün')},
    's4-donmedi': {c: ['Tahtaya değdi, ama durmadı, yoluna gitti. Değdiği an vurma işiyle birlikte bütün fonksiyondan çık.'], i: YER('@0:değdiği')},
    's4-disarida': {c: ['Yürüyor, çiziyor, ama yalnız en sonda bakıyor. Yani yine tek fotoğraf. Bakma satırını döngünün içine al.'], i: YER('@0:bakma')},
    's4-dongusuz': {c: ['Adımı küçülttün, güzel. Ama tickte yalnız bir kez atıyorsun, top yavaşladı. Bu satırları döngüyle parça sayısı kadar tekrarla.'], i: YER('@0:bu')},
    's4-ipucu': {c: ['Tavan örneğindeki gibi. Döngü, yürüyen ilk satırdan başlasın, tahtaya bakan satırda bitsin.'], i: [['@0:yürüyen', 'fare', '6:m.x'], ['@0:bakan', 'fare', '11:hedefte'], ['@0:bakan', 'odak', [6, 7, 8, 10, 11]]]},
    's4-ipucu2': {c: ['Üç yürüme satırının sonuna, bölü parça sayısı ekle. Dört küçük adım, bir büyük adım eder.'], i: [['@0:üç', 'fare', '6:HIZ;'], ['@0:sayısı', 'fare', '2:PARCA']]},
    's4-goster': {gosteri: true, kod: B4, ortam: AT({varliklar: [], kontrol: IKIYER}), duzen: 'esit', c: [
      ['Yürüyen, çizen ve bakan satırları döngüye alıyorum.', null, 0.2], ['Üç adımı da parça sayısına bölüyorum.', null, 0.2], ['Çizgiden atıyorum. Değdi!', null, 0.2],
    ], i: [['@0', 'ekle', 5, '    ' + FOR + '\n    {'], ['@0:döngüye', 'ekle', 13, '    }'], ['@1', 'degistir', 8, 'HIZ;', 'HIZ / PARCA;'], ['@1:adımı', 'degistir', 9, 'HIZ;', 'HIZ / PARCA;'], ['@1:parça', 'degistir', 10, 'HIZ;', 'HIZ / PARCA;'], ['@1:bölüyorum', 'kod', C4], AT_('@2:atıyorum'), SOH('@2:değdi')]},
    // ---- 5. Ateş topu ----
    's5-dogru': {c: ['Kendi ateş topun! Bak, üst üste atıyorum.', ['Hiçbiri ötekine karışmadı. Her birinin kendi kaydı var.', null, 0.3]], i: [KUT, AT_('@0:bak'), AT_('@0:üst'), AT_('@0:atıyorum'), OY('@1')]},
    's5-bos': {c: ['İki fonksiyonun da içi boş. Atıştan başla. Yeri, yönü ve yirmi adımlık ömrü olan bir kayıt yap.'], i: [['@0:atıştan', 'fare', '1:ates'], ['@0:atıştan', 'isaret', '1:function ates(c, p)']]},
    's5-ortak': {c: ['İkinci atış, birincinin kaydını ezdi, ilk top havada kayboldu. Kaydı atış fonksiyonunun içinde yap ve parantezden ver.'], i: YER('@0:kaydı')},
    's5-yurumez': {c: ['Top yola çıktı, ama yürüyen fonksiyonun içi boş. Yürü, ömrü azalt, izini çiz.'], i: YER('@0:yürü')},
    's5-atissiz': {c: ['Yürüyüş hazır, güzel. Ama kimse topu atmıyor. Atış fonksiyonunda kaydı yap, sonra yürüyüşü başlat.'], i: YER('@0:atış')},
    's5-cagirmadi': {c: ['Kayıt hazır, ama top yola çıkmadı. Atış fonksiyonunun sonunda yürüyen fonksiyonu çağır.'], i: YER('@0:sonunda')},
    's5-iz': {c: ['Top uçuyor olabilir, ama göremiyoruz. Her adımda izini çizen hazır fonksiyonu çağır.'], i: YER('@0:izini')},
    's5-omursuz': {c: ['Ömür hiç azalmıyor, top sönmeyi bilmiyor. Her adımda ömründen bir düş.'], i: YER('@0:her')},
    's5-omur': {c: ['Ömür yirmi olmalı ki top yirmi blok gitsin. Kayıttaki sayıyı düzelt.'], i: YER('@0:kayıttaki')},
    's5-tekadim': {c: ['İlk adım atıldı! Ama arkası gelmedi. Ömrü bitmediyse sonraki tick için kendini yeniden kur.'], i: YER('@0:kendini')},
    's5-goz': {c: ['Uçuyor, ama yerden gidiyor. Kayıttaki yüksekliğe göz boyunu ekle.'], i: [OY('@0:yerden'), ...YER('@0:kayıttaki')]},
    's5-yukari': {c: ['Düz atış tamam. Ama yukarı atınca top yükselmiyor. Yüksekliği de her tick, bakışın yukarı parçası kadar artır.'], i: YER('@0:yüksekliği')},
    's5-return': {c: ['Söndü, ama durmadı. Sönme işini çağırdığın yerde fonksiyondan da çık, yoksa alttaki satır yeni iş kurar.'], i: YER('@0:sönme')},
    's5-durmaz': {c: ['Yirmi bloğu geçti, hâlâ uçuyor. Zamanlamadan önce sor, ömrü bittiyse sönme işini çağır ve çık.'], i: YER('@0:zamanlamadan')},
    's5-son': {c: ['Yirmi blok tamam, top durdu. Ama sessizce kayboldu. Ömrü bitince hazır sönme fonksiyonunu çağır.'], i: [OY('@0:durdu'), ...YER('@0:ömrü')]},
    's5-yol': {c: ['Top uçuyor, ama yirmi blok gitmiyor. Her tick üç eksende de bakış kadar ilerlesin, ne eksik ne fazla.'], i: YER('@0:her')},
    's5-seyrek': {c: ['Uçuyor, ama iki kat yavaş. İşin içinden kurarken bir yazınca, araya boş bir tick girer. Sıfır yaz.'], i: YER('@0:sıfır')},
    's5-ipucu': {c: ['Atış fonksiyonunda bir kayıt yap. Yer, göz boyu, bakış ve yirmi ömür. İkinci adımdaki satırın aynısı. Sonra yürüyüşü çağır.'], i: [['@0:atış', 'fare', '1:ates']]},
    's5-ipucu2': {c: ['Yürüyüşün sırası şöyle. Yürü, ömrü azalt, çiz. Bittiyse söndür ve çık, bitmediyse yeniden kur.'], i: [['@0:yürüyüşün', 'fare', '6:ilerle']]},
    's5-goster': {gosteri: true, kod: B5, ortam: AT({varliklar: []}), duzen: 'esit', c: [
      ['Atışta kaydı yapıyorum, çıkış sesini veriyorum, sonra yola çıkarıyorum.', null, 0.2], ['Yürüyüşte üç eksen, ömür ve iz.', null, 0.2], ['Ömrü bittiyse söndür ve çık. Bitmediyse yeniden kur.', null, 0.2], ['Atıyorum. Kıvılcım bırakarak gitti ve söndü!', null, 0.2],
    ], i: [['@0:kaydı', 'kod', K5(A5().slice(0, 2), [''])], ['@0:kaydı', 'odak', [3, 4]], ['@0:sesini', 'ekle', 4, '\n    ' + SES5 + '\n    ilerle(c, m);'], ['@1', 'odak', null], ['@1:üç', 'kod', K5(A5(), I5([], []).slice(0, -1))], ['@1:üç', 'odak', [12, 13, 14, 15, 17]], ['@2', 'odak', null], ['@2:söndür', 'ekle', 17, '\n    ' + BIT], ['@2:yeniden', 'ekle', 19, '\n    ' + KUR], ['@2!', 'fare', '21:c.sch'], AT_('@3'), OY('@3:kıvılcım')]},
    // ---- 6. Düşen top ----
    's6-dogru': {c: ['Tek bir küçük eksi, düz çizgiyi yay yaptı! Ok da, kar topu da, bomba da böyle uçar.'], i: [KUT, AT_('@0:ok')]},
    's6-ayni': {c: ['Top hâlâ dümdüz gidiyor. Yürüme satırlarının altında, yukarı aşağı hızdan her tick çekimi eksilt.'], i: [OY('@0:dümdüz'), ['@0:yürüme', 'fare', '16:m.z'], ['@0:yürüme', 'isaret', '15:m.y += m.hiz.y;']]},
    's6-yon': {c: ['Bu kayıtta yön yok, yerine hız geldi. Adını düzelt.'], i: YER('@0:adını')},
    's6-nokta': {c: ['Hız tek bir sayı değil, üç eksenli bir kayıt. Yalnız yukarı aşağı olanından eksilt.'], i: YER('@0:yalnız')},
    's6-arti': {c: ['Top göğe kaçtı! Çekimi ekledin, yukarı doğru hızlandı. Eklemek yerine eksilt.'], i: [OY('@0:göğe'), ...YER('@0:eksilt')]},
    's6-esit': {c: ['Hızı her tick aynı sayıya eşitledin, birikmiyor. Eski hızdan eksilt ki gittikçe büyüsün.'], i: YER('@0:eski')},
    's6-konum': {c: ['Top alçalıyor, ama hep aynı hızla, eğik bir çizgi gibi. Eksiyi yere değil, hıza uygula.'], i: [OY('@0:eğik'), ...YER('@0:eksiyi')]},
    's6-eksen': {c: ['Çekim yanlış yöne uygulandı. Yerçekimi yalnız yukarı aşağı çalışır, o eksenin hızından eksilt.'], i: YER('@0:yukarı')},
    's6-cekim': {c: ['Yere bakan koşul hazır. Ama top daha düşmüyor. Her tick, yukarı aşağı hızdan çekimi eksilt.'], i: [OY('@0:düşmüyor'), ...YER('@0:her')]},
    's6-ve': {c: ['Ve deyince ikisi birden olmalı. Oysa yere inmesi de yeter, ömrünün bitmesi de. Aralarına veya koy.'], i: YER('@0:veya')},
    's6-sayi': {c: ['Top yerin içine giriyor. Bu dünyada yer altmış dörtte, karşılaştırdığın sayıyı düzelt.'], i: YER('@0:karşılaştırdığın')},
    's6-bitmedi': {c: ['Yere değdiğini anladın, ama top orada bitmedi. Sönme işini çağırdığın yerde fonksiyondan da çık.'], i: YER('@0:sönme')},
    's6-yer': {c: ['Ne güzel düşüyor! Yalnız yerin içinden geçip gidiyor. Bitiş koşuluna, yerin altına inince de bitsin diye ekle.'], i: [OY('@0:güzel'), ...YER('@0:bitiş')]},
    's6-ipucu': {c: ['Param nasıl düştüyse öyle. Yürüyen üç satırın altına, yukarı aşağı hızdan çekimi eksilten bir satır yaz.'], i: [['@0:altına', 'fare', '16:m.z'], ['@0:çekimi', 'fare', '1:CEKIM']]},
    's6-ipucu2': {c: ['Bitiş satırında iki soru olsun. Yükseklik altmış dörtten küçük mü, veya ömür bitti mi?'], i: [['@0:bitiş', 'fare', '22:m.omur'], ['@0:bitiş', 'isaret', '22:' + BIT]]},
    's6-goster': {gosteri: true, kod: B6, ortam: AT({varliklar: [], pitch: -30}), duzen: 'esit', c: [
      ['Her tick, yukarı aşağı hızdan çekimi eksiltiyorum.', null, 0.2], ['Yerin altına inince de bitsin.', null, 0.2], ['Yukarı atıyorum. Çıktı, döndü, indi!', null, 0.2],
    ], i: [['@0:hızdan', 'ekle', 17, '    ' + CEK], ['@1', 'arasina', 23, 'm.omur', 'm.y < 64 || '], AT_('@2:atıyorum'), OY('@2:çıktı')]},
    's7-dogru': {c: ['Kendi dünyanda uçan bir ateş topun var. Büyücülük resmen başladı!'], i: [['@0', 'kutla', 'metin']]},
  },
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-kimin', K1('k.x + yon.x', 'k.y + getEyeHeight() + yon.y', 'k.z + yon.z')], ['s1-parantez', K1('k.x + yon.x', 'k.y + p.getEyeHeight + yon.y', 'k.z + yon.z')], ['s1-yersiz', K1('k.x + yon.x', 'p.getEyeHeight() + yon.y', 'k.z + yon.z')], ['s1-carp', K1('k.x * yon.x', `k.y + ${GOZ}`, 'k.z * yon.z')], ['s1-arka', K1('k.x - yon.x', `k.y + ${GOZ} - yon.y`, 'k.z - yon.z')], ['s1-sabit', K1('k.x', `k.y + ${GOZ} + yon.y`, 'k.z + 1')],
      ['s1-yuzunde', K1('k.x', `k.y + ${GOZ}`, 'k.z')], ['s1-ayakta', K1('k.x + yon.x', 'k.y + yon.y', 'k.z + yon.z')], ['s1-yukari', K1('k.x + yon.x', `k.y + ${GOZ}`, 'k.z + yon.z')], ['s1-eksen', K1('k.x', `k.y + ${GOZ} + yon.y`, 'k.z + yon.z')], ['s1-sayi', K1('k.x + yon.X', `k.y + ${GOZ} + yon.y`, 'k.z + yon.z')], ['s1-ipucu', IPU], ['s1-ipucu2', IPU], ['s1-dogru', K1('yon.x + k.x', 'k.y + 1.62 + yon.y', 'yon.z + k.z')],
    ],
    2: [
      ['s2-ayni', B2], ['hemen', K2(...ADIM, '', 'if (m.omur > 0) c.scheduleScript(0, ilerle(c, m));')], ['kayitsiz', K2(...ADIM, '', 'if (m.omur > 0) c.scheduleScript(0, ilerle);')], ['s2-ikisi', K2(...WH, '', DEV)], ['s2-bastan', K2(...ADIM, '', DEV.replace('ilerle(c2, m)', 'ates(c2, c2.getSubject())'))], ['s2-omursuz', K2(...ADIM.slice(0, -1), '', DEV)], ['s2-beklemez', K2(...ADIM, '', 'if (m.omur > 0) ilerle(c, m);')],
      ['s2-yavas', K2(...ADIM, '', DEV.replace('(0,', '(1,'))], ['s2-durmaz', K2(...ADIM, '', KUR)], ['s2-bir', K2(...ADIM, '', DEV.replace('> 0', '>= 0'))], ['s2-tek', K2(...ADIM)], ['s2-kosul', K2(...ADIM, '', DEV.replace('> 0', '< 0'))], ['s2-ipucu', IPU], ['s2-ipucu2', IPU], ['s2-dogru', K2(...ADIM.slice(0, -1), '', 'if (--m.omur <= 0) return;', KUR)],
    ],
    3: [['s3-bir', 0], ['s3-sunucu', 2], ['s3-ipucu', IPU], ['s3-dogru', 1]],
    4: [
      ['s4-ayni', B4], ['s4-iceride', K4([...DON(FOR, ...YUR4(), '', 'ciz(c, m);', BAK4, 'm.omur--;'), DEV])], ['s4-suslu', K4([FOR, ...YUR4(), '', 'ciz(c, m);', BAK4, ...SON4])], ['s4-hiz', K4([...YUR4(''), '', 'ciz(c, m);', BAK4, ...SON4], '0.5')], ['s4-carp', K4([...DON(FOR, ...YUR4(' * PARCA'), '', 'ciz(c, m);', BAK4), ...SON4])], ['s4-eksen', K4([...DON(FOR, ...YUR4(' / PARCA', 'xz'), '', 'ciz(c, m);', BAK4), ...SON4])],
      ['s4-bolme', K4([...DON(FOR, ...YUR4(''), '', 'ciz(c, m);', BAK4), ...SON4])], ['s4-tur', K4([...DON(FOR.replace('PARCA', 'HIZ'), ...YUR4(), '', 'ciz(c, m);', BAK4), ...SON4])], ['s4-donmedi', K4([...DON(FOR, ...YUR4(), '', 'ciz(c, m);', BAK4.replace('return ', '')), ...SON4])], ['s4-disarida', K4([...DON(FOR, ...YUR4(), '', 'ciz(c, m);'), '', BAK4, ...SON4])], ['s4-dongusuz', K4([...YUR4(), '', 'ciz(c, m);', BAK4, ...SON4])],
      ['s4-ipucu', IPU], ['s4-ipucu2', IPU], ['s4-dogru', K4(['var adim = HIZ / PARCA;', '', ...DON('for (var i = 1; i <= PARCA; i++)', ...['x', 'y', 'z'].map((e) => `m.${e} += m.yon.${e} * adim;`), 'ciz(c, m);', 'if (hedefte(c, m))', '{', '    vur(c, m);', '    return;', '}'), ...SON4])],
    ],
    5: [
      ['s5-bos', B5], ['hemen', K5(A5(), I5(undefined, ['c.scheduleScript(0, ilerle(c, m));']))], ['s5-ortak', K5(['var k = p.getPosition();', '', M(`${YOL}, omur: 20`), 'ilerle(c);'], I5(undefined, ['c.scheduleScript(0, ilerle);']), ['var m = {};', ''], 'ilerle(c)')], ['kayitsiz', K5(A5(), I5(undefined, ['c.scheduleScript(0, ilerle);']))], ['s5-yurumez', K5(A5(), [''])], ['s5-atissiz', K5([''], I5())], ['s5-cagirmadi', K5(A5(undefined, SES5), I5())], ['s5-iz', K5(A5(), I5(undefined, undefined, undefined, []))],
      ['s5-omursuz', K5(A5(), I5().filter((x) => x !== 'm.omur--;'))], ['s5-omur', K5(A5(M(`${YOL}, omur: 10`)), I5())], ['s5-tekadim', K5(A5(), I5(undefined, []))], ['s5-goz', K5(A5(M(`${YOL}, omur: 20`, 'k.y')), I5())], ['s5-yukari', K5(A5(), I5(undefined, undefined, [YURU[0], YURU[2]]))], ['s5-return', K5(A5(), I5([BIT.replace('return ', ''), '']))], ['s5-durmaz', K5(A5(), I5([]))], ['s5-son', K5(A5(), I5(['if (m.omur <= 0) return;', '']))], ['s5-yol', K5(A5(), I5(undefined, undefined, YURU.map((x) => x.replace(';', ' / 2;'))))],
      ['s5-seyrek', K5(A5(), I5(undefined, [KUR.replace('scheduleScript(0', 'scheduleScript(1')]))], ['s5-ipucu', IPU], ['s5-ipucu2', IPU], ['s5-dogru', K5(['var k = p.getPosition();', '', `ilerle(c, { x: k.x, y: k.y + 1.62, z: k.z, ${YOL}, omur: 20 });`], [...YURU, 'iz(c, m);', '', 'if (--m.omur > 0) ' + KUR, 'else son(c, m);'])],
    ],
    6: [
      ['s6-ayni', B6], ['s6-yon', K6('m.yon.y -= CEKIM;', YER6)], ['s6-nokta', K6('m.hiz -= CEKIM;', YER6)], ['s6-arti', K6('m.hiz.y += CEKIM;', YER6)], ['s6-esit', K6('m.hiz.y = -CEKIM;', YER6)], ['s6-konum', K6('m.y -= CEKIM;', YER6)], ['s6-eksen', K6('m.hiz.z -= CEKIM;', YER6)], ['s6-cekim', K6(null, YER6)], ['s6-ve', K6(CEK, YER6.replace('||', '&&'))], ['s6-sayi', K6(CEK, YER6.replace('64', '0'))], ['s6-bitmedi', K6(CEK, ['if (m.y < 64) son(c, m);', BIT])], ['s6-yer', K6(CEK, BIT)],
      ['s6-ipucu', IPU], ['s6-ipucu2', IPU], ['s6-dogru', K6('m.hiz.y = m.hiz.y - CEKIM;', ['if (m.y <= 64) return son(c, m);', BIT])],
    ],
  },
}));
