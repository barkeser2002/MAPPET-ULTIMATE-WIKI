// 114. ders: ışın izleme. Gözden çıkan ışın, üç cevap, boş ışının tuzağı, çarptığı yüz, adım adım kendi ışının, duvara çeken kanca, açıya göre nişan. Gösterilerin örnekleri: dürbün, çiçek asası, sarı not, altın arayan gözlük, kement, bekçi gözü. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\bray trace\b/gi, 'rey treys'], [/\brayTraceBlock\b/g, 'rey treys blok'], [/\brayTrace\b/g, 'rey treys'], [/\bisBlock\b/g, 'iz blok'], [/\bisEntity\b/g, 'iz entiti'], [/\bisMissed\b/g, 'iz mist'], [/\bgetBlock\b/g, 'get blok'], [/\bhasCollision\b/g, 'hez kolijın'], [/\bsetMotion\b/g, 'set moşın'], [/\bMath floor\b/g, 'met flor'], [/\breturn\b/g, 'ritörn'], [/\btick\b/gi, 'tik']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f)), VAR = (...l) => l.map((x, i) => (i ? '    ' : 'var ') + x + (i < l.length - 1 ? ',' : ';'));
const P = 'p = c.getSubject()', BSOR = 'if (iz.isBlock())', BYER = 'var v = iz.getBlock();';
// 1: neye bakıyorsun
const BYAZ = 'p.send("Blok: " + c.getWorld().getBlock(v.x, v.y, v.z).getBlockId());', VSOR = 'else if (iz.isEntity())', VYAZ = 'p.send("Varlık: " + iz.getEntity().getEntityId());', BOSYAZ = 'p.send("Menzilde bir şey yok.");';
const K1 = (...dal) => F('main(c)', ...VAR(P, 'iz = p.rayTrace(32)'), '', ...BL(BSOR, BYER, '', BYAZ), ...dal), VDAL = BL(VSOR, VYAZ), EDAL = BL('else', BOSYAZ), B1 = K1(), C1 = K1(...VDAL, ...EDAL);
// 2: boş ışın
const BAKYAZ = 'p.send("§7Bir bloğa bak.");', KOY2 = 'c.getWorld().setBlock(altin, v.x, v.y, v.z);', KAPI2 = (kosul = '!iz.isBlock()', ...ic) => [...BL(`if (${kosul})`, ...(ic.length ? ic : [BAKYAZ, 'return;'])), ''];
const K2 = (...ic) => F('main(c)', ...VAR(P, 'iz = p.rayTrace(12)', 'altin = mappet.createBlockState("minecraft:gold_block", 0)'), '', ...ic), B2 = K2(BYER, '', KOY2), C2 = K2(...KAPI2(), BYER, '', KOY2);
// 3: hangi yüz
const GERI = (e, s = ' - ', k = '0.01') => `n.${e}${s}yon.${e} * ${k}`, ONU = (l) => F('onundeki(p, iz)', ...VAR('n = iz.getHitPosition()', 'yon = p.getLook()'), '', 'return {', ...['x', 'y', 'z'].map((e, i) => `    ${e}: Math.floor(${l[i]})${i < 2 ? ',' : ''}`), '};');
const HAM3 = ['n.x', 'n.y', 'n.z'], DUZ3 = ['x', 'y', 'z'].map((e) => GERI(e)), UST = 'if (o.y > v.y) yuz = "üst";', ALTY = 'if (o.y < v.y) yuz = "alt";', KOY3 = 'c.getWorld().setBlock(isik, o.x, o.y, o.z);', YUZYAZ = 'p.send("Yüz: " + yuz);';
const ANA3 = (yuz, ...son) => F('main(c)', ...VAR(P, 'iz = p.rayTraceBlock(16)', 'isik = mappet.createBlockState("minecraft:glowstone", 0)'), '', 'if (!iz.isBlock()) return;', '', ...VAR('v = iz.getBlock()', 'o = onundeki(p, iz)', ...(yuz ? ['yuz = "yan"'] : [])), '', ...son);
const SON3 = [UST, ALTY, '', KOY3, YUZYAZ], K3 = (l = DUZ3, son = SON3, yuz = true) => ALT(ONU(l), ANA3(yuz, ...son)), B3 = K3(HAM3, [KOY3], false), C3 = K3();
// 5: kendi ışının
const HAVA = '!dunya.getBlock(x, y, z).isAir()', CARP = 'dunya.getBlock(x, y, z).hasCollision(dunya, x, y, z)', DONGU = 'for (var u = 0; u < menzil; u += 0.25)';
const NOKTA = VAR('x = Math.floor(k.x + yon.x * u)', 'y = Math.floor(k.y + p.getEyeHeight() + yon.y * u)', 'z = Math.floor(k.z + yon.z * u)').map((x) => x), ONCE5 = 'onu = { x: x, y: y, z: z };';
const ISIN = (kosul = CARP, {nokta = NOKTA, son = 'return null;', dongu = DONGU} = {}) => F('bakilanBlok(c, p, menzil)', ...VAR('k = p.getPosition()', 'yon = p.getLook()', 'dunya = c.getWorld()', 'onu = null'), '', ...BL(dongu, ...nokta, '', ...BL(`if (${kosul})`, 'return { x: x, y: y, z: z, onu: onu };'), '', ONCE5), '', son);
const YAZ5 = 'p.send(c.getWorld().getBlock(b.x, b.y, b.z).getBlockId() + ", z = " + b.z);', YOK5 = 'p.send("Menzilde duvar yok.");', BOS5 = (kosul = '!b', ...ic) => [...BL(`if (${kosul})`, ...(ic.length ? ic : [YOK5, 'return;'])), ''];
const K5 = (isin = ISIN(), ...ic) => ALT(isin, F('main(c)', ...VAR(P, 'b = bakilanBlok(c, p, 24)'), '', ...(ic.length ? ic : [...BOS5(), YAZ5]))), B5 = K5(ISIN(HAVA), YAZ5), C5 = K5();
// 6: kancalı ok
const UST6 = ['var MENZIL = 24,', '    HIZ = 0.8,', '    EN_COK = 60;'], IP = F('ip(c, p, h)', ...VAR('k = p.getPosition()', 'tur = mappet.getParticleType("crit")'), '', ...BL('for (var i = 0; i <= 20; i++)', 'var o = i / 20;', '', 'c.getWorld().spawnParticles(tur, true, k.x + (h.x - k.x) * o, k.y + 1 + (h.y - k.y) * o, k.z + (h.z - k.z) * o, 1, 0, 0, 0, 0);'));
const ANA6 = F('main(c)', ...VAR(P, 'blok = bakilanBlok(c, p, MENZIL)'), '', ...BL('if (!blok || !blok.onu)', 'p.send("§7Kanca boşa gitti.");', 'return;'), '', 'cek(c, p, { x: blok.onu.x + 0.5, y: blok.onu.y, z: blok.onu.z + 0.5 }, EN_COK);');
const FARK = VAR('k = p.getPosition()', 'dx = h.x - k.x', 'dy = h.y - k.y', 'dz = h.z - k.z', 'uzak = Math.sqrt(dx * dx + dy * dy + dz * dz)'), DUR6 = 'if (uzak < 1.2 || kalan <= 0) return;', IT6 = 'p.setMotion(dx / uzak * HIZ, dy / uzak * HIZ, dz / uzak * HIZ);', IPC = 'ip(c, p, h);', KUR6 = 'c.scheduleScript(0, function (c2) { cek(c2, p, h, kalan - 1); });';
const K6 = (...ic) => ALT(UST6, ISIN(), IP, F('cek(c, p, h, kalan)', ...ic), ANA6), CEK = (o = {}) => { const g = {fark: FARK, dur: DUR6, it: IT6, ip: IPC, kur: KUR6, ...o}; return [...g.fark, '', ...[g.dur].flat(), '', ...[g.it].flat(), g.ip, '', ...[g.kur].flat()]; }, B6 = K6(IPC), C6 = K6(...CEK());
// 7: huni
const UST7 = ['var MENZIL = 20,', '    ACI = 15;'], ACIF = F('aci(p, e)', ...VAR('k = p.getPosition()', 'yon = p.getLook()', 'h = e.getPosition()', 'dx = h.x - k.x', 'dy = h.y + 1 - k.y - p.getEyeHeight()', 'dz = h.z - k.z', 'uzak = Math.sqrt(dx * dx + dy * dy + dz * dz)', 'ortak = (dx * yon.x + dy * yon.y + dz * yon.z) / uzak'), '', 'return Math.acos(Math.max(-1, Math.min(1, ortak))) * 180 / Math.PI;');
const ISIN7 = 'c.getWorld().rayTraceBlock(k.x, k.y + p.getEyeHeight(), k.z, h.x, h.y + 1, h.z)', GOR7 = (son = `return ${ISIN7}.isMissed();`) => F('gorunuyor(c, p, e)', ...VAR('k = p.getPosition()', 'h = e.getPosition()'), '', son);
const ATLA7 = 'if (e.isSame(p) || !e.isLivingBase()) continue;', ACI7 = 'var a = aci(p, e);', SEC7 = ['enAz = a;', 'secilen = e;'], SOR7 = 'if (a < enAz && gorunuyor(c, p, e))', LISTE7 = 'liste = c.getWorld().getEntities(k.x, k.y, k.z, MENZIL)', DON7 = 'for (var i = 0; i < liste.size(); i++)';
const HEDEF = (ust, ...ic) => F('hedefBul(c, p)', ...VAR('k = p.getPosition()', LISTE7), '', ...VAR(...ust), '', ...BL(DON7, 'var e = liste.get(i);', '', ATLA7, '', ...ic), '', 'return secilen;');
const ANA7 = F('main(c)', ...VAR(P, 'e = hedefBul(c, p)'), '', ...BL('if (!e)', 'p.send("§7Hedef yok.");', 'return;'), '', ...VAR('k = p.getPosition()', 'h = e.getPosition()'), '', 'p.send("Kanca: " + e.getEntityId());', 'e.setMotion((k.x - h.x) * 0.2, 0.4, (k.z - h.z) * 0.2);');
const EN7 = ['secilen = null', 'enAz = ACI'], K7 = (gor = GOR7(), ust = EN7, ...ic) => ALT(UST7, ACIF, gor, HEDEF(ust, ...(ic.length ? ic : [ACI7, '', ...BL(SOR7, ...SEC7)])), ANA7), B7 = K7(GOR7('return true;'), ['secilen = null'], 'secilen = e;'), C7 = K7();
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 3: [B3, C3], 5: [B5, C5], 6: [B6, C6], 7: [B7, C7]};
// ---- Gösterilerin örnekleri ----
const D1 = (...dal) => F('main(c)', ...VAR(P, 'iz = p.rayTrace(32)'), '', ...BL('if (iz.isEntity())', 'p.send("§dGördüm: " + iz.getEntity().getName());'), ...dal);
const D2 = (...bas) => F('main(c)', ...VAR(P, 'iz = p.rayTrace(10)', 'cicek = mappet.createBlockState("minecraft:red_flower", 0)'), '', ...bas, BYER, '', 'c.getWorld().setBlock(cicek, v.x, v.y + 1, v.z);');
const D3 = F('main(c)', ...VAR(P, 'iz = p.rayTraceBlock(16)', 'sari = mappet.createBlockState("minecraft:wool", 4)'), '', 'if (!iz.isBlock()) return;', '', ...VAR('n = iz.getHitPosition()', 'yon = p.getLook()', 'z = Math.floor(n.z)'), '', 'c.getWorld().setBlock(sari, Math.floor(n.x), Math.floor(n.y), z);');
const D5 = ALT(F('altinBul(c, p, menzil)', ...VAR('k = p.getPosition()', 'yon = p.getLook()', 'dunya = c.getWorld()'), '', ...BL(DONGU, ...NOKTA, '', `if (${HAVA}) return { uzak: u, blok: dunya.getBlock(x, y, z) };`), '', 'return null;'), F('main(c)', 'var b = altinBul(c, c.getSubject(), 20);', '', 'c.send("§e" + b.blok.getBlockId() + " §f" + b.uzak + " blok ötede");')), ALTIN = 'dunya.getBlock(x, y, z).getBlockId() === "minecraft:gold_block"';
const D6 = (...ek) => ALT(F('cek(c, domuz, kalan)', ...VAR('k = domuz.getPosition()', 'h = c.getSubject().getPosition()', 'dx = h.x - k.x', 'dz = h.z - k.z', 'uzak = Math.sqrt(dx * dx + dz * dz)'), '', ...ek.slice(0, 2), 'domuz.setMotion(dx / uzak * 0.4, 0, dz / uzak * 0.4);', ...ek.slice(2)), F('main(c)', 'var iz = c.getSubject().rayTrace(20);', '', 'if (iz.isEntity()) cek(c, iz.getEntity(), 60);'));
const D6D = 'if (uzak < 2 || kalan <= 0) return;', D6K = 'c.scheduleScript(0, function (c2) { cek(c2, domuz, kalan - 1); });', D6A = D6(), D6B = D6(D6D, '', '', D6K);
const D7 = ALT(F('main(c)', ...VAR(P, 'k = p.getPosition()', 'yakin = c.getWorld().getEntities(k.x, k.y, k.z, 20)'), '', ...BL('for (var i = 0; i < yakin.size(); i++)', ...VAR('v = yakin.get(i)', 'h = v.getPosition()'), '', 'if (v.isSame(p)) continue;', '', 'c.send("§e" + v.getName() + ": §f" + Math.round(aci(p, v)) + " derece");')), ['// ---- Hazır parçalar ----'], ACIF);
// ---- Dünyalar ----
const DT = (ad, x1, y1, z1, x2, y2, z2, m) => [ad, x1, y1, z1, x2, y2, z2, ...(m === undefined ? [] : [m])], AT = (elde, doldur, o = {}) => ({tetik: 'sagtik', elde, yaw: 0.01, doldur, ...o});
const YON = (...l) => l.map(([y, e, ad]) => ['bak', y, e, ad]), DUVAR = (z, y2 = 67) => DT('stonebrick', -2, 64, z, 2, y2, z), CIMEN = [DT('grass', -2, 64, 4, 2, 64, 4), DT('tallgrass', -2, 65, 4, 2, 65, 4, 1)];
const OA1 = AT('blaze_rod', [DUVAR(8)], {varliklar: [['zombie', 4.5, 6.5]]}), OA2 = AT('blaze_rod', [DUVAR(8)], {pitch: -35, varliklar: [['zombie', 4.5, 6.5]]}), OA3 = AT('glowstone', [DUVAR(7)]), OA5 = AT('blaze_rod', [DUVAR(9, 68), ...CIMEN]), OA6 = AT('arrow', [DUVAR(12, 71), ...CIMEN], {pitch: -14}), OA7 = AT('arrow', [DT('stonebrick', -5, 64, 7, -4, 67, 7)], {varliklar: [['zombie', 1.6, 9.5], ['cow', -0.1, 5], ['skeleton', -4.5, 9.5]]});
const ALI = (x, z) => ['villager', x, z, {isim: 'Ali', ad: 'Ali', yaw: 180}];
const OS = AT('arrow', [DT('stonebrick', -2, 64, 14, 2, 72, 14), DT('quartz_block', -14, 64, 10, -14, 76, 16)], {pitch: -18, gorus: 1, yandan: true, kontrol: YON([0, -18, 'Karşıdaki kuleye bak'], [90, -12, 'Yandaki kuleye bak'])}), OS7 = AT('arrow', [DT('stonebrick', -5, 64, 7, -4, 67, 7)], {varliklar: [['zombie', 1.4, 9.5], ['skeleton', -4.5, 9.5]], kontrol: YON([-0.5, 2, 'Zombinin yanına bak'], [27, 2, 'İskelete bak'])});
const OD1 = AT('stick', [DUVAR(8)], {varliklar: [ALI(0.5, 5.5)], kontrol: YON([0, 2, "Ali'ye bak"], [0, -50, 'Göğe bak'], [15, 0, 'Duvara bak'])}), OD2 = AT('blaze_rod', [DT('stonebrick', -4, 64, 8, -2, 66, 8)], {pitch: 24, varliklar: [ALI(2.6, 5.4)], kontrol: YON([0, 24, 'Çimene bak'], [0, -28, 'Göğe bak'], [-22.5, 4, "Ali'ye bak"])}), OD3 = AT('paper', [DUVAR(6)], {varliklar: [], konum: [2.2, 2.2], yaw: 22, kontrol: YON([22, 0, 'Duvara bak'], [8, 0, 'Biraz soluna bak'])});
const OD5 = AT('blaze_rod', [DUVAR(6, 66), DT('gold_block', -1, 64, 10, 1, 66, 10)], {varliklar: [], kontrol: YON([0, 0, 'Duvara bak'], [0, -50, 'Göğe bak'])}), OD6 = AT('stick', [], {varliklar: [['pig', 0.5, 9.5]], pitch: 7, kontrol: YON([0, 7, 'Domuza bak'])}), OD7 = AT('stick', [DT('stonebrick', -4, 64, 5, -3, 66, 5)], {varliklar: [], kontrol: YON([0, 0, "Ece'ye bak"]), oyuncular: [{ad: 'Ece', x: 0.2, z: 7.5, yaw: 180}, {ad: 'Can', x: 3.2, z: 7, yaw: 180}, {ad: 'Kaan', x: -4.2, z: 8, yaw: 180}]});
// ---- Tahta: yandan bakış, soldan sağa z artar ----
const B3D = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), KUTU = (x, y, boy, ad, r, an, deger, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...o}), KART = (x, y, w, yazi, r, an, son, punto = 76) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi].flat(), ...(son ? {son} : {})});
const OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, olcek: 0.7, ...o}), ALTI = (l, y = 800, punto = 130) => l.map(([yazi, r, an, son]) => B(0, 1920, y, yazi, punto, r, an, son));
const ZA = (an, k) => { if (typeof an === 'number') return an + k; const m = /^(.*?)([+-]\d+)?$/.exec(an), t = +(m[2] ?? 0) + k; return t ? m[1] + (t > 0 ? '+' : '') + t : m[1]; }, YV = (n) => Math.round(n * 100) / 100, TOP = (an, x, y, z, n = 14, d = 0.1, ad = 'flame') => [an, ad, YV(x), YV(y), YV(z), n, d, 0];
/** Işın: a noktasından b noktasına kırmızı noktalar, kac kez yenilenir; ilkinde uzayarak gelir */
const ISIK = (an, kac, a, b, ad = 'reddust', sik = 0.3) => { const u = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.round(u / sik)), l = []; for (let j = 0; j < kac; j++) for (let i = 0; i <= n; i++) l.push(TOP(ZA(an, j * 20 + (j ? 0 : Math.round(i * 10 / n))), a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, a[2] + (b[2] - a[2]) * i / n, 2, 0.01, ad)); return l; };
const BOS = [...B3D('air', -14, 64, -4, 14, 78, 24), ...B3D('grass', -5, 63, -3, 6, 63, 14)], YAN = (z = 4.8, x = -5, y = 3.2, egim = 20) => [[0, x, z, -90, egim, y]], KUM = (z1, z2, ad = 'sand', m) => B3D(ad, -1, 63, z1, 1, 63, z2, m), ORME = (z, y2 = 66, ad = 'stonebrick') => B3D(ad, -1, 64, z, 1, y2, z), SEN = (o) => ({tur: 'player', ad: 'Sen', x: 0.5, z: 1.2, yon: 0, ...o}), EL = [0.5, 65.3, 1.9];
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], OY_ = (z) => [z, 'fare', 'oyun'], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], AT_ = (z) => [z, 'panelbas', 'tetik/sagtik'], BAS = (z, yol) => [z, 'panelbas', yol], CAL = (z) => [z, 'tikla', 'calistir'], IPU = [['ipucu']], IK = '        ';
/** Kayık: her adımda [an, z] noktasına süzülür; bir anda gidiş ve başa dönüş de aynı yolla */
const BOT = (l, ilk) => { let z = ilk; const yol = [[2, 0.5, ilk + 0.5]], ek = []; for (const [an, h, sn = 8] of l) { yol.push([an, 0.5, z + 0.5], [ZA(an, sn), 0.5, h + 0.5]); ek.push([ZA(an, sn >> 1), [['water', 0, 63, z], ['planks', 0, 63, h]]]); z = h; } return {yol, ek}; };
const KAYIK = BOT([['@0:çekip', 2], ['@0:her', 3], ['@0:biraz', 4], ['@0:daha', 5], ['@0:çekersin', 6], ['@1', 1, 1], ['@1:anda', 12, 10], ['@1:uzaklığa', 1, 1], ['@1:hız', 2], ['@1:hep#2', 3], ['@1:aynı', 4], ['@1:kalsın', 5]], 1);
const IPU6 = (an, kac, z) => ISIK(an, kac, [0.5, 65.2, z + 0.6], [0.5, 65.2, 8.8], 'crit', 0.4);
const HALAT = [
  OYUN(90, 40, 1240, 700, 'İskele', {bak: YAN(5.4, -5, 3.4, 20), ek: [[0, [...BOS, ...B3D('water', -4, 63, -3, 5, 63, 14), ...B3D('planks', -1, 63, 8, 2, 63, 9), ...B3D('log', 0, 64, 9, 0, 65, 9), ['planks', 0, 63, 1]]], ...KAYIK.ek, ['@2', [['cobblestone', 0, 63, 6], ['cobblestone', 0, 64, 6]]]],
    canlilar: [{tur: 'player', ad: 'Sen', x: 0.5, z: 1.5, yon: 0, yol: KAYIK.yol, salla: ['@0:attın', '@0:çekip', '@0:her', '@0:daha', '@1:anda', '@1:hız', '@1:aynı', '@2:kaç', '@2:baştan']}],
    parcacik: [...IPU6('@0:attın', 2, 1), ...IPU6('@0:çekip', 2, 2), ...IPU6('@0:her', 1, 3), ...IPU6('@0:biraz', 1, 4), ...IPU6('@0:daha', 1, 5), ...IPU6('@0:çekersin', 2, 6), ...IPU6('@1', 2, 1), TOP('@1:iskeleyi', 0.5, 65, 9, 24, 0.4, 'cloud'), TOP('@1:geçersin', 0.5, 65, 12, 14, 0.5, 'splash'), ...IPU6('@1:uzaklığa', 1, 1), ...IPU6('@1:hız', 1, 2), ...IPU6('@1:hep#2', 1, 3), ...IPU6('@1:aynı', 1, 4), ...IPU6('@1:kalsın', 1, 5), ...IPU6('@2', 5, 5), TOP('@2:takılabilir', 0.5, 65, 6, 10, 0.3, 'angryVillager'), TOP('@2:bırak', 0.5, 65.2, 5.6, 12, 0.4, 'happyVillager')]}),
  KUTU(1375, 40, 270, 'uzak', 'mavi', 8, [[8, '8'], ['@0:çekip', '7'], ['@0:her', '6'], ['@0:biraz', '5'], ['@0:daha', '4'], ['@0:çekersin', '3'], ['@1', '8'], ['@1:hız', '7'], ['@1:hep#2', '6'], ['@1:aynı', '5'], ['@1:kalsın', '4']]), KUTU(1375, 455, 270, 'kalan', 'sari', '@2', [['@2:takılabilir', '3'], ['@2:kaç', '2'], ['@2:sayı', '1'], ['@2:bitince', '0']]),
  ...ALTI([['Her an biraz çek', 'yesil', 8, '@1'], ['Hepsi bir anda: deldi geçti!', 'pembe', '@1', '@1:o'], ['Sayı bitince bırak', 'mavi', '@2']], 830), KART(310, 830, 1300, 'dx / uzak * HIZ', 'sari', '@1:o', '@2', 86),
];
/** El fenerinin yere düşen ışığı: huninin içindeki yerler */
const HUNI = (() => { const l = []; for (let z = 2; z <= 11; z++) for (let x = -4; x <= 5; x++) if (Math.abs(x) <= (z - 1) * 0.36 + 0.2) l.push(['wool', x, 63, z, 4]); return l; })(), FB = [[0, -6.6, 5.4, -90, 42, 6.4]];
const FENER = [
  OYUN(90, 40, 1240, 700, 'El feneri', {bak: FB, saat: 12350, ek: [[0, BOS], ['@0:huni', HUNI]],
    canlilar: [SEN({z: 0.9, el: 'torch', salla: ['@0:el', '@1:nişan', '@2']}), {tur: 'zombie', x: 0.8, z: 9.6, yon: 180, yol: [[2, -2.6, 9.6], ['@0:incecik', 3.6, 9.6], ['@0:çizgi#1', 0.8, 9.6]], salla: ['@1:zombi', '@1:zombidir']}, {tur: 'cow', x: -0.9, z: 5, yon: 150, bas: '@1:inek'}],
    parcacik: [...ISIK('@0:incecik', 5, EL, [0.5, 65, 11]), ...ISIK('@1:inek', 3, EL, [-0.8, 65, 4.8]), ...ISIK('@1:zombi', 3, EL, [0.8, 65, 9.3], 'endRod'), TOP('@1:zombidir', 0.8, 66, 9.6, 14, 0.4, 'happyVillager'), ...ISIK('@2', 2, EL, [-0.8, 65, 4.8]), ...ISIK('@2:açı', 4, EL, [0.8, 65, 9.3], 'endRod')]}),
  KUTU(1375, 40, 270, 'inek', 'turuncu', '@1:inek', [['@1:kenarda', '22°']]), KUTU(1375, 455, 270, 'zombi', 'yesil', '@1:zombi', [['@1:tam', '2°']]),
  ...ALTI([['İncecik çizgi: zor', 'pembe', 8, '@0:çizgi#2'], ['El feneri: huni gibi açılır', 'sari', '@0:çizgi#2', '@1:inek'], ['Ortadaki kazanır', 'yesil', '@1:inek', '@2'], ['Küçük açı kazanır', 'yesil', '@2']], 830),
];

export default ders(oku({
  slug: 'isin-izle', no: 114, seviye: 'zor', baslik: 'Işın izleme',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 6, kod: C6, ortam: OS, duzen: 'oyun', on: 0.9, art: 1, c: [
      'Elimde bir ok var. Karşıdaki kuleye bakıp sağ tıklıyorum.',
      ['Kanca saplandı, ip gerildi, ben de uçtum! Nereye bakarsam oraya.', null, 0.3],
    ], i: [BAS('@0:karşıdaki', 'bak/0/-18'), AT_('@0:sağ'), BAS('@1:nereye', 'bak/90/-12'), AT_('@1:bakarsam+14'), ['@1!', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 7, kod: C7, ortam: OS7, duzen: 'oyun', on: 0.5, art: 1, c: [
      'Nişanım tam tutmasa da olur. Zombinin biraz yanına bakıyorum, kanca yine onu çekiyor.',
      ['Duvarın arkasındaki iskelete ise dokunmuyor. Hepsini bugün sen yazacaksın.', null, 0.3],
    ], i: [BAS('@0:biraz', 'bak/-0.5/2'), AT_('@0:kanca'), BAS('@1:duvarın', 'bak/27/2'), AT_('@1:dokunmuyor')]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: OA1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste blokları toplu yönettin. Bugün gözünden bir ışın çıkacak.',
      'Işın neye çarptığını söyleyecek, boşa gideni ayıracak, hangi yüze değdiğini bulacak. En sonunda da seni duvara çekecek.',
    ], perde: {gorsel: GIRIS(114, 'Zor', 'Işın izleme', [['Neye bakıyorum?', '@1:neye'], ['Boşa giden ışın', '@1:boşa'], ['Hangi yüze değdi?', '@1:hangi'], ['Kancalı ok', '@1:duvara']])}},
    // ---- 1: neye bakıyorsun ----
    {ad: 'metre', kisim: 'anlat', bolum: 'Lazerli metre', gosteri: true, adim: 1, kod: B1, ortam: OA1, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Usta odayı lazerli metreyle ölçer. Düğmeye basar, ışık dümdüz gider, ilk çarptığı yerde durur.',
      'Duvara değerse duvarı söyler. Araya kedi girerse kediyi. Kapıdan dışarı tutarsa, hiçbir şey.',
      'Mappet\'teki adı ray trace, yani ışın izleme. Üç cevabı var. Blok, varlık ya da boş.',
    ], perde: {gorsel: [
      OYUN(330, 40, 1260, 690, 'Ustanın odası', {bak: YAN(4.6, -4.4, 2.9, 17), ek: [[0, [...BOS, ...B3D('planks', -1, 63, -1, 1, 63, 9), ...ORME(8, 66, 'quartz_block')]], ['@1:kapıdan', B3D('air', -1, 64, 8, 1, 66, 8)], ['@2:blok', ORME(8, 66, 'quartz_block')], ['@2:varlık', B3D('air', -1, 64, 8, 1, 66, 8)]],
        canlilar: [SEN({ad: 'Usta', el: 'blaze_rod', salla: ['@0:düğmeye', '@1', '@1:kapıdan', '@2:blok', '@2:varlık', '@2:boş']}), {tur: 'ocelot', ad: 'Kedi', x: 0.5, z: 5.2, yon: 100, bas: '@1:araya', bit: '@1:kapıdan', yol: [['@1:araya', 3.4, 5.2], ['@1:kedi', 0.5, 5.2]]}, {tur: 'ocelot', ad: 'Kedi', x: 0.5, z: 5.2, yon: 100, bas: '@2:varlık', bit: '@2:boş'}],
        parcacik: [...ISIK('@0:düğmeye', 6, EL, [0.5, 65.3, 7.9]), ...ISIK('@1', 2, EL, [0.5, 65.3, 7.9]), ...ISIK('@1:kedi', 3, [0.5, 65.1, 1.9], [0.5, 64.6, 4.6]), ...ISIK('@1:kapıdan', 4, EL, [0.5, 65.3, 12]), ...ISIK('@2:blok', 1, EL, [0.5, 65.3, 7.9]), ...ISIK('@2:varlık', 1, EL, [0.5, 64.6, 4.6]), ...ISIK('@2:boş', 3, EL, [0.5, 65.3, 12])]}),
      ...ALTI([['İlk çarptığı yerde durur', 'pembe', 8, '@1'], ['Işın duvara değdi', 'yesil', '@1', '@1:araya'], ['Araya kedi girdi', 'turuncu', '@1:araya', '@1:kapıdan'], ['Dışarıda hiçbir şey', 'mavi', '@1:kapıdan', '@2'], ['ray trace: ışın izleme', 'sari', '@2', '@2:üç']]),
      KART(90, 810, 560, 'isBlock()', 'yesil', '@2:üç', undefined, 74), KART(680, 810, 560, 'isEntity()', 'turuncu', '@2:varlık', undefined, 74), KART(1270, 810, 560, 'isMissed()', 'mavi', '@2:boş', undefined, 74),
    ]}},
    {ad: 'durbun', kisim: 'anlat', gosteri: true, adim: 1, kod: D1(), ortam: OD1, duzen: 'esit', on: 0.4, art: 1, c: [
      'Bu değnek, kime baktığımı söylüyor. Ali\'ye tutuyorum. Işın kırmızı yandı, adı geldi.',
      ['Şimdi göğe. Hiç ses yok! Bozuk mu, boş mu, belli değil.', null, 0.3],
      ['Bir dal ekliyorum. Boşa gittiyse gökyüzü desin. Geriye ne kalır? Yalnız blok.', null, 0.2],
      ['Gökyüzü! Bir de duvara bakıyorum. Artık üç cevabın üçü de karşılandı.', null, 0.2],
    ], i: [BAS('@0:kime', 'bak/0/2'), CAL('@0:tutuyorum'), SOH('@0:adı'), BAS('@1:göğe', 'bak/0/-50'), AT_('@1:göğe+26'), ['@2:boşa', 'ekle', 9, '    else if (iz.isMissed())\n    {\n        p.send("§bGökyüzü");\n    }'], ['@2:yalnız', 'ekle', 13, '    else p.send("§7Bir blok");'], CAL('@3:gökyüzü'), BAS('@3:duvara', 'bak/15/0'), AT_('@3:duvara+26'), SOH('@3:üçü')]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu ışın yalnız bloğu söylüyor. Zombide kimliğini, boşlukta da menzilde bir şey yok yaz.',
      'Oyunu sürükleyip başını çevir. Duvara, zombiye ve göğe bakıp dene.',
    ], i: [['@0:bloğu', 'fare', '6:iz.isBlock'], ['@0:zombide', 'isaret', '11:}', '@1'], GOR('@0:kimliğini'), OY_('@1:oyunu')]},
    // ---- 2: boş ışın ----
    {ad: 'havada', bolum: 'Boş ışının tuzağı', gosteri: true, adim: 2, kod: D2(), ortam: OD2, duzen: 'esit', on: 0.5, art: 1, c: [
      'Bu da çiçek asası. Baktığım bloğun üstüne çiçek dikiyor. Çimende güzel çalıştı.',
      ['Göğe bakıyorum. Havada çiçek açtı! Üstelik hiç hata yok.', null, 0.3],
    ], i: [BAS('@0:asası', 'bak/0/24'), CAL('@0:çiçek#2'), OY_('@0:çimende'), BAS('@1:göğe', 'bak/0/-28'), AT_('@1:göğe+26'), OY_('@1:havada')]},
    {ad: 'kuyu', gosteri: true, adim: 2, kod: B2, ortam: OA2, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Derin bir kuyuya ip sarkıttın. İp bitti, dibe değmedi. Ama ipin ucu yine de bir yerde, boşlukta sallanıyor.',
      'Işın da öyle. Boşa gitse bile getBlock bir yer söyler. Menzilin sonundaki havayı.',
      'Zombiye çarpınca da, zombinin içindeki havayı. O yüzden yeri okumadan sor. Bu bir blok mu?',
    ], perde: {gorsel: [
      OYUN(480, 40, 960, 700, 'Kuyu', {bak: [[0, -6.4, 4.5, -90, 6, 6]], ek: [[0, [...BOS, ...B3D('stonebrick', -1, 64, 1, 2, 71, 2), ...B3D('stonebrick', -1, 64, 6, 2, 71, 7), ...B3D('stonebrick', 2, 64, 3, 2, 71, 5), ...B3D('water', 0, 64, 3, 1, 64, 5)]], ...[71, 70, 69, 68, 67].map((y, i) => [ZA('@0:sarkıttın', i * 9), [['fence', 0, y, 4]]])],
        canlilar: [SEN({z: 2.4, y: 72, salla: ['@0:kuyuya', '@0:sarkıttın', '@1:ışın', '@2:sor']})],
        parcacik: [...['@0:değmedi', '@0:sallanıyor', '@1:söyler', '@1:havayı', '@2:havayı'].flatMap((z) => [TOP(z, 0.5, 66.7, 4.5, 26, 0.22, 'totem')]), TOP('@2:blok', 0.5, 65.2, 4.5, 24, 0.3, 'splash')]}),
      ...ALTI([['İp bitti, dibe değmedi', 'mavi', 8, '@0:ama'], ['Ucu yine de bir yerde', 'sari', '@0:ama', '@1:boşa']], 810), KART(190, 810, 1540, 'iz.getBlock()  // hava bile olur', 'pembe', '@1:boşa', '@2:o', 70), KART(410, 810, 1100, 'if (iz.isBlock())', 'yesil', '@2:o', undefined, 86),
    ]}},
    {ad: 'dik', gosteri: true, adim: 2, kod: D2(), ortam: OD2, duzen: 'esit', on: 0.4, art: 1, c: [
      'Asaya bir soru ekliyorum. Boşa gittiyse hiçbir şey yapma. Göğe baktım, çiçek yok.',
      ['Bir de Ali\'ye bakayım. Kafasında çiçek açtı! Işın boş değildi, ama blok da değildi.', null, 0.3],
      ['Demek doğru soru tek. Blok değilse dön. Bu kez Ali kurtuldu!', null, 0.2],
    ], i: [['@0:ekliyorum', 'ekle', 6, '    if (iz.isMissed()) return;\n'], BAS('@0:göğe', 'bak/0/-28'), AT_('@0:göğe+26'), BAS('@1:ali\'ye', 'bak/-22.5/4'), AT_('@1:bakayım'), OY_('@1:kafasında'), ['@2:doğru', 'degistir', 7, 'iz.isMissed()', '!iz.isBlock()'], AT_('@2:bu'), ['@2:kurtuldu', 'kutla', 'oyun']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Bu asa baktığını altına çeviriyor, havayı bile. Yalnız gerçek bir bloğu çevirsin.',
      'Değilse bir bloğa bak yazsın ve dönsün. Göğe, zombiye ve duvara bakıp dene.',
    ], i: [['@0:altına', 'fare', '9:setBlock'], ['@0:yalnız', 'isaret', '7:var v = iz.getBlock();', '@1'], GOR('@1:bir'), OY_('@1:göğe')]},
    // ---- 3: hangi yüz ----
    {ad: 'dolap', bolum: 'Hangi yüz?', gosteri: true, adim: 3, kod: B3, ortam: OA3, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Buzdolabına bir not yapıştır. Kâğıt dolabın içine girmez, sana bakan yüzünde kalır. Kanca da öyle saplanmalı.',
      'Ama ışının değdiği nokta tam yüzeyde, iki bloğun sınırındadır. Yuvarlayınca dolabın içine düşebilir.',
      'Çare, noktadan gözüne doğru bir parmak geri gelmek. Artık öndeki bloktasın.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1240, 700, 'Mutfak', {bak: YAN(5, -4.2, 2.8, 17), ek: [[0, [...BOS, ...B3D('planks', -2, 63, -2, 2, 63, 11), ...B3D('quartz_block', 0, 64, 7, 1, 66, 7)]], ['@0:kâğıt', [['wool', 0, 65, 6, 4]]], ['@1', [['air', 0, 65, 6]]], ['@1:içine', [['wool', 0, 65, 7, 4]]], ['@2', [['quartz_block', 0, 65, 7]]], ['@2:artık', [['wool', 0, 65, 6, 4]]]],
        canlilar: [SEN({z: 2.6, el: 'paper', salla: ['@0:yapıştır', '@1:ışının', '@2:geri']})],
        parcacik: [...ISIK('@1:ışının', 5, [0.4, 65.5, 3.2], [0.4, 65.5, 6.95]), ...['@1:tam', '@1:sınırındadır'].map((z) => TOP(z, 0.2, 65.5, 6.9, 14, 0.1, 'totem')), ...ISIK('@2:noktadan', 3, [0.4, 65.5, 6.95], [0.4, 65.5, 5.6], 'endRod')]}),
      KUTU(1375, 40, 270, 'nokta', 'sari', '@1:değdiği', [['@1:değdiği', '7.00'], ['@2:geri', '6.99']]), KUTU(1375, 455, 270, 'blok', 'mavi', '@1:yuvarlayınca', [['@1:yuvarlayınca', '7'], ['@2:artık', '6']]),
      ...ALTI([['Not, sana bakan yüzde', 'yesil', 8, '@1'], ['Nokta tam sınırda', 'sari', '@1', '@1:yuvarlayınca'], ['Yuvarladım: içeride!', 'pembe', '@1:yuvarlayınca', '@2']], 830), KART(260, 830, 1400, 'Math.floor(n.z - yon.z * 0.01)', 'yesil', '@2', undefined, 72),
    ]}},
    {ad: 'not', gosteri: true, adim: 3, kod: D3, ortam: OD3, duzen: 'esit', on: 0.4, art: 1, c: [
      'Duvara sarı bir not asıyorum. Hop, duvarın içine girdi, taşı da yuttu!',
      ['Noktadan, bakışın yüzde birini çıkarıyorum. İşte bir parmak geri.', null, 0.2],
      ['Şimdi yanına bir tane daha. Bu kez önünde duruyor!', null, 0.2],
      ['Notun yeriyle taşın yerini karşılaştırınca yüz de çıkar. Benimki daha küçük, demek kuzey yüzü.', null, 0.2],
    ], i: [BAS('@0', 'bak/22/0'), CAL('@0:asıyorum'), OY_('@0:duvarın'), ['@1:bakışın', 'degistir', 11, 'n.z', 'n.z - yon.z * 0.01'], BAS('@2', 'bak/8/0'), CAL('@2:bir'), OY_('@2:önünde'), ['@3:karşılaştırınca', 'ekle', 13, '\n    if (z < iz.getBlock().z) c.send("§eKuzey yüzü");'], CAL('@3:benimki'), SOH('@3:kuzey')]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Işık taşı duvarın içine giriyor. Bu fonksiyonda üç ekseni de sıfır virgül sıfır bir kadar geri getir.',
      'Sonra yüzü yaz. Öndeki blok bakılandan yukarıdaysa üst, aşağıdaysa alt, aynıysa yan.',
    ], i: [['@0:fonksiyonda', 'isaret', '1:function onundeki(p, iz)', '@1'], ['@0:üç', 'fare', '7:n.x'], GOR('@1:yüzü'), ['@1:öndeki', 'fare', '22:o = onundeki'], ['@1:bakılandan', 'fare', '21:v = iz']]},
    // ---- 4: çimen ----
    {ad: 'soru', bolum: 'Çimen neden durdurdu?', soru: 4, duzen: 'soru', c: ['Ormanda kancanı ağaca attın. Ama script, uzun çimen diyor! Oysa çimenin içinden yürüyüp geçersin. Işın orada neden durdu?']},
    // ---- 5: kendi ışının ----
    {ad: 'yuru', bolum: 'Kendi ışının', gosteri: true, adim: 5, kod: B5, ortam: OA5, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Hazır ışının kuralı değişmez. Ama ışını kendin yürütürsen, neyin keseceğini sen seçersin.',
      'Gözünden çık, çeyrek blok git, sor. İçinden geçilir mi? Çimen, geç. Yine git, yine sor. Taş, dur!',
      'Bir hediyesi de var. Durmadan önceki adım, duvarın önündeki boş bloktur.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1240, 700, 'Işın yürüyor', {bak: YAN(4.8, -4.4, 2.9, 18), ek: [[0, [...BOS, ...KUM(-1, 11), ...B3D('grass', 0, 64, 4, 0, 64, 4), ['tallgrass', 0, 65, 4, 1], ...ORME(8)]], ['@1:çimen', KUM(4, 4, 'wool', 5)], ['@1:taş', KUM(8, 8, 'wool', 14)], ['@2:durmadan', KUM(7, 7, 'wool', 4)]],
        canlilar: [SEN({el: 'blaze_rod', salla: ['@0:kendin', '@1']})],
        parcacik: [...ISIK('@0', 3, EL, [0.5, 65.3, 4]), ...[['@1:gözünden', 1.9], ['@1:çeyrek', 2.4], ['@1:sor', 2.9], ['@1:içinden', 3.4], ['@1:geçilir', 3.9], ['@1:çimen', 4.5], ['@1:geç#2', 5.1], ['@1:yine', 5.7], ['@1:git#2', 6.3], ['@1:yine#2', 6.9], ['@1:sor#2', 7.4], ['@1:taş', 7.9]].map(([z, x]) => TOP(z, 0.5, 65.5, x, 16, 0.06, 'totem')), TOP('@1:dur', 0.5, 65.5, 7.8, 14, 0.25, 'lava'), ...['@2:önceki', '@2:önündeki', '@2:boş'].map((z) => TOP(z, 0.5, 65.5, 7.4, 20, 0.2, 'totem'))]}),
      KUTU(1375, 40, 270, 'yol', 'sari', '@1:gözünden', [['@1:gözünden', '0'], ['@1:çeyrek', '0.25'], ['@1:sor', '0.5'], ['@1:geçilir', '0.75'], ['@1:çimen', '2.5'], ['@1:yine', '4'], ['@1:git#2', '5'], ['@1:taş', '6']]), KUTU(1375, 455, 270, 'önceki', 'mavi', '@2', [['@2:durmadan', 'z 7']]),
      ...ALTI([['Hazır ışın: çimende durur', 'pembe', 8, '@0:ama'], ['Neyin keseceğini sen seç', 'yesil', '@0:ama', '@1:içinden'], ['Önceki adım: duvarın önü', 'mavi', '@2']], 830), KART(290, 830, 1400, 'hasCollision()  // geçilir mi?', 'sari', '@1:içinden', '@2', 72),
    ]}},
    {ad: 'gozluk', gosteri: true, adim: 5, kod: D5, ortam: OD5, duzen: 'esit', on: 0.4, art: 1, c: [
      'Ben altın bulan bir gözlük yapıyorum. Altın duvarın arkasında, ama ışın taşta takıldı.',
      ['Kuralı değiştiriyorum. Hava değilse diye değil, altınsa diye dursun.', null, 0.2],
      ['Taşın içinden geçti, altını buldu! Peki altın yoksa? Göğe bakıyorum.', null, 0.3],
      ['Kırmızı bir hata. Fonksiyon boş döndü, boşun içinden bir şey okunmaz. Boşsa dön diyorum, düzeldi.', null, 0.3],
    ], i: [BAS('@0:gözlük', 'bak/0/0'), CAL('@0:altın#2'), SOH('@0:taşta'), ['@1:hava', 'degistir', 13, HAVA, ALTIN], CAL('@2:taşın'), SOH('@2:altını'), BAS('@2:göğe', 'bak/0/-50'), AT_('@2:bakıyorum'), ['@3:boş', 'fare', '23:b.blok'], ['@3:boşsa', 'ekle', 21, '\n    if (!b) return c.send("§7Altın yok");'], AT_('@3:düzeldi'), SOH('@3:düzeldi+26')]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Bu ışın çimene takılıyor. Yalnız çarpışması olan blokta dursun, hasCollision ile sor.',
      'Boşa bakınca da hata vermesin, menzilde duvar yok yazsın.',
    ], i: [OY_('@0:çimene'), ['@0:yalnız', 'isaret', '14:if (!dunya', '@1'], GOR('@0:hasCollision'), ['@1:boşa', 'fare', '28:b = bakilan'], GOR('@1:menzilde')]},
    // ---- 6: kancalı ok ----
    {ad: 'halat', bolum: 'Kancalı ok', gosteri: true, adim: 6, kod: B6, ortam: OA6, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Kayıktasın, iskeleye bir halat attın. Bir kez çekip bırakırsan kayık yolda durur. Her an biraz daha çekersin.',
      'Halatın hepsini bir anda çekersen, iskeleyi delip geçersin! O yüzden farkı uzaklığa böl, hız hep aynı kalsın.',
      'Bir de kayık bir yere takılabilir. Kaç kez çekeceğini baştan say. Sayı bitince bırak.',
    ], perde: {gorsel: HALAT}},
    {ad: 'kement', gosteri: true, adim: 6, kod: D6A, ortam: OD6, duzen: 'esit', on: 0.4, art: 1, c: [
      'Ben kementle domuz çekiyorum. Bir itiş verdim. Azıcık geldi, durdu.',
      ['Altına sonraki tick\'i kuruyorum, kalanı bir eksilterek. Yanıma geldiyse ya da sayı bittiyse dursun.', null, 0.2],
      ['Bir daha atıyorum. Domuz koşa koşa geldi, dibimde de durdu!', null, 0.2],
    ], i: [BAS('@0', 'bak/0/7'), CAL('@0:çekiyorum'), OY_('@0:azıcık'), ['@1:altına', 'ekle', 9, '\n    ' + D6K], ['@1:yanıma', 'ekle', 8, '    ' + D6D + '\n'], CAL('@2:atıyorum'), OY_('@2:domuz'), ['@2:dibimde', 'kutla', 'oyun']]},
    {ad: 'dokun', bolum: 'Takılan domuz', gosteri: true, adim: 6, kod: D6B, ortam: OD6, duzen: 'kod', c: ['Küçük bir soru. Domuz çite takıldı, yanıma hiç gelemiyor. Onu sonsuza kadar çekmemi önleyen satır hangisi? Üstüne dokun.'], i: [['@0', 'fare', '1:function']],
      dokun: {dogru: ['9:' + D6D], yakin: ['13:' + D6K, '20:if (iz.isEntity())'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Işın, ip ve hedef hazır, yalnız çekme işi boş. Farkları ve uzaklığı bul.',
      'Hedefe varınca ya da kalan bitince dur. Değilse bir itiş ver, ipi çiz, sonraki tick\'te yeniden çek.',
    ], i: [['@0:yalnız', 'isaret', '42:function cek(c, p, h, kalan)', '@1'], ['@0:farkları', 'fare', '42:h, kalan'], GOR('@1:hedefe'), ['@1:itiş', 'fare', '44:ip(c']]},
    // ---- 7: huni ----
    {ad: 'fener', bolum: 'Zor hali: huni', gosteri: true, adim: 7, kod: B7, ortam: OA7, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Kaçan bir zombiyi incecik bir çizgiyle vurmak zor. Çizgi yerine el feneri düşün, ışığı huni gibi açılır.',
      'Işıkta iki kişi var. İnek yakında, ama kenarda. Zombi uzakta, ama tam ortada. Nişan aldığın, zombidir.',
      'Yani uzaklığa değil, açıya bak. Açı küçüldükçe nişan yaklaşır.',
    ], perde: {gorsel: FENER}},
    {ad: 'gozcu', gosteri: true, adim: 7, kod: D7, ortam: OD7, duzen: 'esit', on: 0.4, art: 1.1, c: [
      'Bu gözcü, arkadaşlarımın açısını söylüyor. Ece tam karşımda, açısı küçücük. Kaan\'ı da saydı, oysa o duvarın arkasında!',
      ['Gözümden her birinin göğsüne bir ışın çekiyorum. Boşa gitmediyse araya duvar girmiş, onu atla.', null, 0.2],
      ['Bu kez boş ışın iyi haber, yol açık demek. Kaan listeden düştü!', null, 0.2],
    ], i: [BAS('@0:gözcü', 'bak/0/0'), CAL('@0:söylüyor'), SOH('@0:ece'), OY_('@0:duvarın'), ['@1:gözümden', 'ekle', 12, '\n' + IK + 'var isin = c.getWorld().rayTraceBlock(k.x, k.y + 1.62, k.z, h.x, h.y + 1, h.z);'], ['@1:boşa', 'ekle', 14, IK + 'if (!isin.isMissed()) continue;'], CAL('@2:bu'), SOH('@2:kaan'), ['@2:düştü', 'kutla', 'oyun']]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. Görünme sorusu hep evet diyor. Gözünden göğsüne ışın çek, boşa gittiyse evet desin.',
      'Sonra seçimi düzelt. Pazardaki en ucuz domates gibi, en küçük açıyı aklında tut. On beş dereceyle başla.',
    ], i: [['@0:görünme', 'isaret', '18:function gorunuyor(c, p, e)', '@1'], ['@0:evet', 'fare', '23:return true'], ['@1:seçimi', 'isaret', '39:secilen = e;'], ['@1:beş', 'fare', '2:ACI']]},
    // ---- Kendi oyununda ----
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi dünyana geç. Işını bir eşyaya bağla, çimene, suya ve meşaleye bak.',
      'Sonra kancayı yüksek bir duvara at, hızını değiştir. Bitirdikçe işaretle.',
    ], i: [['@0:ışını', 'fare', 'madde-0'], ['@1:hızını', 'fare', 'madde-1'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kod: C6, ortam: OS, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Yeri okumadan önce, blok mu diye sor. Yüz için gözüne doğru bir parmak geri gel.',
      'Çimeni geçecek ışını kendin yürüt. İyi nişan da açıya bakar, sonra araya duvar girmiş mi diye sorar.',
    ], perde: {gorsel: OZET([['isBlock(), sonra getBlock()', '@0:yeri'], ['Yüz: bir parmak geri', '@0:yüz'], ['Kendi ışını, kendi kuralın', '@1:çimeni'], ['Nişan: açı, sonra görüş', '@1:nişan']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık baktığın yere uçuyorsun, eline sağlık! Sıradaki derste çok daha uzağa gideceksin. Bambaşka bir boyuta, hem de dönüş biletiyle.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', hicsohbet: 's1-ayni', eksik: 's1-varlik'},
      durum: [
        {yok: 'isEntity|isMissed|else|getEntity', ad: 's1-ayni', yer: '~iz.isBlock'}, {hata: null, kod: 'is(?:Entity|Missed)(?!\\s*\\()', ad: 's1-parantez', yer: '~iz.is', yazi: 'Soru parantez ister: iz.isEntity()'}, {kod: 'getBlockId\\(\\)\\);\\s*(?:else\\s+)?if\\s*\\(iz\\.isEntity', ad: 's1-icerde', yer: '~iz.isEntity'}, {hata: null, neden: 'minecraft:air', ad: 's1-hava', yer: '~getBlockId'}, {hata: null, kod: 'getEntity\\(\\)\\s*\\)|getEntity\\(\\)\\.getName', ad: 's1-kimlik', yer: '~iz.getEntity()', yazi: 'Kimlik: iz.getEntity().getEntityId()'},
        {hata: null, neden: 'satırda hata', kod: 'getEntity\\(\\)\\.getEntityId', yok: 'isEntity', ad: 's1-iki', yer: '~getEntityId'}, {neden: '^Zombiye', yok: 'isEntity', ad: 's1-varlik', yer: '~else', iyi: true}, {neden: '^Göğe', yok: 'else\\s*(?:\\{|p\\.)|isMissed', ad: 's1-bos', yer: '~isEntity', iyi: true}, {neden: '^Göğe', ad: 's1-metin', yer: '~else', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', hicsohbet: 's2-ayni', eksik: 's2-ayni'},
      durum: [
        {hata: null, kod: 'is(?:Block|Missed)(?!\\s*\\()', ad: 's2-parantez', yer: '~iz.is', yazi: 'Soru parantez ister: iz.isBlock()'}, {kod: 'setBlock\\([\\s\\S]*is(?:Block|Missed)\\(', ad: 's2-gec', yer: '~iz.is'}, {neden: '^Bakılan taş', ad: 's2-ters', yer: '~if ('}, {neden: '^Göğe', kod: 'null|!\\s*v\\b', ad: 's2-null', yer: '~if ('},
        {neden: '^Göğe', kod: '!\\s*iz\\.isBlock\\(|isMissed\\(', yok: '\\breturn\\b|else', ad: 's2-return', yer: '~p.send', iyi: true}, {neden: '^Zombiye', ad: 's2-zombi', yer: '~if (', iyi: true}, {neden: '^(?:"Bir bloğa|Zombide)', kod: 'p\\.send', ad: 's2-metin', yer: '~p.send', iyi: true}, {neden: '^"Bir bloğa', ad: 's2-mesaj', yer: '~if (', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', hicsohbet: 's3-ayni', eksik: 's3-ayni'},
      durum: [
        {kod: 'floor\\(n\\.x\\),\\s*y: Math\\.floor\\(n\\.y\\),\\s*z: Math\\.floor\\(n\\.z\\)', ad: 's3-ayni', yer: '~Math.floor(n.x)'}, {kod: 'n\\.\\w\\s*\\+\\s*yon', ad: 's3-arti', yer: '~n.x +'}, {kod: 'Math\\.floor\\(\\s*n\\.\\w\\s*\\)\\s*-', ad: 's3-disarida', yer: '~Math.floor(n.x)'}, {kod: 'n\\.\\w\\s*-\\s*0?\\.0', ad: 's3-yonsuz', yer: '~n.x -'}, {kod: 'n\\.\\w\\s*-\\s*yon\\.\\w\\s*\\)', ad: 's3-koca', yer: '~yon.x)'}, {kod: 'x: *v\\.x|v\\.y\\s*\\+\\s*1', ad: 's3-tahmin', yer: '~return {'},
        {neden: '^(?:Işık taşı duvardaki|Çimen bloğunun|Doğudaki|Duvara arkadan|Tavana bakınca ışık)', kod: 'n\\.\\w\\s*-\\s*yon', ad: 's3-eksen', yer: '~Math.floor(n.', iyi: true}, {neden: 'önünden bakınca "Yüz', yok: 'Yüz', ad: 's3-yuz', yer: '~setBlock(isik', iyi: true}, {neden: '"Yüz', kod: 'n\\.y\\s*[<>]|HitPosition\\(\\)\\.y', ad: 's3-nokta', yer: '~yuz'}, {neden: '^Yere bakınca "Yüz', yok: 'o\\.y\\s*[<>]|v\\.y', ad: 's3-karsi', yer: '~Yüz', iyi: true}, {neden: '^Yere bakınca "Yüz', ad: 's3-ters', yer: '~o.y'}, {neden: '^Tavana bakınca "Yüz', ad: 's3-alt', yer: '~o.y', iyi: true}, {neden: '"Yüz', ad: 's3-yazi', yer: '~Yüz', iyi: true},
      ],
    },
    4: {soru: ['s4-dogru', 's4-carpisma', 's4-varlik'], ipucu: ['s4-ipucu']},
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-ayni', hicsohbet: 's5-ayni', eksik: 's5-ayni'},
      durum: [
        {hata: null, kod: 'isAir', yok: 'if\\s*\\(\\s*(?:!\\s*)?b\\b|hasCollision', ad: 's5-ayni', yer: '~isAir'}, {hata: null, kod: 'rayTrace', ad: 's5-hazir', yer: '~rayTrace'}, {hata: null, kod: 'hasCollision(?!\\s*\\()', ad: 's5-parantez', yer: '~hasCollision', yazi: 'Dört şey ister: hasCollision(dunya, x, y, z)'}, {hata: null, kod: 'hasCollision\\(\\s*(?:\\)|x\\b)', ad: 's5-dort', yer: '~hasCollision', yazi: 'Dört şey ister: hasCollision(dunya, x, y, z)'}, {hata: null, kod: '!\\s*dunya\\.getBlock\\([^)]*\\)\\.hasCollision', ad: 's5-ters', yer: '~!dunya'},
        {hata: null, neden: '^Işın hâlâ|^Çimenin', yok: 'hasCollision', ad: 's5-kural', yer: '~if (', iyi: true}, {hata: null, neden: 'null', kod: 'if\\s*\\(\\s*(?:!\\s*b\\b|b\\s*===?\\s*null)', ad: 's5-return', yer: '~p.send', iyi: true}, {hata: null, neden: 'null', ad: 's5-bos', yer: '~b.x', iyi: true}, {neden: '^Göğe', ad: 's5-mesaj', yer: '~if (!b', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-ayni', hicsohbet: 's6-eksen', eksik: 's6-eksen'},
      durum: [
        {kod: 'cek\\(c, p, h, kalan\\)\\s*\\{\\s*ip\\(c, p, h\\);\\s*\\}', ad: 's6-ayni', yer: '~function cek'}, {hata: null, kod: 'scheduleScript\\([^,\\n]*,\\s*cek\\s*\\(', ad: 's6-hemen', yer: '~scheduleScript', yazi: 'Sonraya bırakmak için sar: function (c2) { cek(c2, p, h, kalan - 1); }'}, {hata: null, kod: 'cek\\(c, p, h, kalan\\)\\s*\\{[\\s\\S]*[^{]\\s+cek\\(c, *p, *h, *kalan', yok: 'scheduleScript', ad: 's6-hemen', yer: '~kalan - 1'}, {kod: 'k\\.x\\s*-\\s*h\\.x', yok: 'dx = h\\.x', ad: 's6-ters', yer: '~k.x - h.x'}, {kod: 'setMotion\\(\\s*dx\\s*(?:,|\\*)', ad: 's6-bolme', yer: '~setMotion'}, {kod: 'uzak\\s*=\\s*dx\\s*\\*', ad: 's6-karekok', yer: '~uzak = dx'},
        {kod: '&&\\s*kalan', ad: 's6-ve', yer: '~&& kalan'}, {yok: 'setMotion|addMotion', ad: 's6-itis', yer: '~function cek', iyi: true}, {neden: '^Oyuncu kancanın', yok: 'scheduleScript', ad: 's6-tek', yer: '~setMotion', iyi: true}, {neden: 'hâlâ çekiliyor', kod: 'cek\\(\\w+, *p, *h(?:, *kalan)?\\s*\\);', ad: 's6-azalmaz', yer: '~, kalan);'}, {neden: 'hâlâ çekiliyor', ad: 's6-kalan', yer: '~function cek', iyi: true}, {neden: '^Oyuncu kancaya vardıktan', ad: 's6-yakin', yer: '~function cek', iyi: true}, {neden: '^(?:Oyuncu kancanın|Doğudaki)', ad: 's6-eksen', yer: '~setMotion'},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-ayni', hicsohbet: 's7-ayni', eksik: 's7-uzak'},
      durum: [
        {kod: 'return true', yok: 'aci\\(p, *e\\)[\\s\\S]*aci\\(p, *e\\)', ad: 's7-ayni', yer: '~return true'}, {kod: 'rayTraceBlock\\([^;]*isBlock\\(\\)', yok: '!\\s*c\\.getWorld', ad: 's7-ters', yer: '~isBlock'}, {kod: 'rayTraceBlock\\([^;]*\\)\\s*;', yok: 'isMissed|isBlock', ad: 's7-cevap', yer: '~rayTraceBlock'}, {kod: 'isMissed\\(\\)', yok: 'return[^;]*isMissed|return\\s+\\w+\\s*;\\s*\\}\\s*function hedefBul', ad: 's7-don', yer: '~rayTraceBlock'}, {kod: 'a\\s*>\\s*enAz|enAz\\s*<\\s*a', ad: 's7-buyuk', yer: '~enAz'},
        {neden: '^Hedeflerin hiçbiri', kod: 'enAz', ad: 's7-huni', yer: '~enAz ='}, {neden: 'minecraft:cow', kod: 'uzak\\s*<', ad: 's7-uzak', yer: '~uzak <'}, {neden: 'minecraft:cow', kod: '<\\s*enAz', yok: 'enAz\\s*=\\s*(?:a\\s*;|aci\\()', ad: 's7-guncelle', yer: '~enAz', iyi: true}, {neden: 'minecraft:cow', ad: 's7-uzak', yer: '~secilen = e'}, {neden: '^İnek', kod: 'getEntityId|rayTraceBlock', yok: 'aci\\(p, *e\\)[\\s\\S]*aci\\(p, *e\\)', ad: 's7-sec', yer: '~secilen = e', iyi: true}, {neden: '^İskelet', kod: 'return true', ad: 's7-evet', yer: '~return true', iyi: true}, {neden: '^İskelet', ad: 's7-sormaz', yer: '~enAz)', iyi: true}, {neden: '^İnek', ad: 's7-isin', yer: '~rayTraceBlock'},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Sayı sıfıra inince ip bırakılıyor. Köşeye takılan oyuncuyu da işte bu kurtarır.'], i: [['@0:sayı', 'etiket', '9:kalan <= 0', 'sayı bitti', 'yesil']]},
    'dokun-yakin': {c: ['Yaklaştın, bu satır yeniden çektiriyor. Peki, artık yeter diyen hangisi?'], i: [['@0:peki', 'odak', [9, 13]]]},
    'dokun-uzak': {c: ['Orası değil. Çekmeden önce soru soran bir satır var. Onu ara.'], i: [['@0:soru', 'odak', [7, 9, 11]]]},
    // ---- 1. Neye bakıyorsun ----
    's1-dogru': {c: ['Üç cevap, üç dal! Bu ışın artık neye bakarsan onu söylüyor.'], i: [KUT, AT_('@0:bu'), SOH('@0:söylüyor')]},
    's1-ayni': {c: ['Bu ışın hâlâ yalnız bloğu tanıyor. Bloğun dalı kapanınca altına, varlık mı diye soran bir dal ekle.'], i: YER('@0:bloğun')},
    's1-parantez': {c: ['Sorunun sonunda parantez yok. Öyle olunca cevap hep evet çıkar. Aç ve kapat.'], i: YER('@0:sonunda')},
    's1-icerde': {c: ['Varlık sorusu blok dalının içinde kalmış. Blok ise varlık olamaz, oraya hiç girmez. Dalın dışına al.'], i: YER('@0:dalın')},
    's1-hava': {c: ['Göğe bakınca blok dedi, hem de hava! Boş ışını ayırmamışsın. Bloğu yazmadan önce blok mu diye sor.'], i: YER('@0:bloğu')},
    's1-kimlik': {c: ['Zombiyi buldun! Ama görev adını değil, kimliğini istiyor. Kimliği veren emri kullan.'], i: YER('@0:kimliği')},
    's1-iki': {c: ['Blok değilse varlıktır, dedin. Ama göğe bakınca ikisi de yok, kod boşa takıldı. Varlığı da sor.'], i: YER('@0:varlığı')},
    's1-varlik': {c: ['Gökyüzü tamam! Ama zombiye de bir şey yok diyor. Araya, varlık mı diye soran bir dal koy.'], i: YER('@0:araya')},
    's1-bos': {c: ['Zombi tamam! Göğe bakınca ise ses yok. En sona, ikisi de değilse diyen dalı ekle.'], i: [OY_('@0:göğe'), ...YER('@0:sona')]},
    's1-metin': {c: ['Üç dal da yerinde. Yalnız boşluk yazısı görevdekinden farklı. Oradan bakıp aynısını yaz.'], i: [GOR('@0:oradan'), ...YER('@0:aynısını')]},
    's1-ipucu': {c: ['Dürbündeki gibi. Değilse, varlık mı? O dalda varlığın kendisini al, kimliğini iste.'], i: [['@0:değilse', 'fare', '11:}'], ['@0:değilse', 'isaret', '11:}']]},
    's1-ipucu2': {c: ['Üçüncü dala soru gerekmez. Blok da varlık da değilse ışın boşa gitmiştir.'], i: [['@0:üçüncü', 'fare', '11:}']]},
    's1-goster': {gosteri: true, art: 1.2, kod: B1, ortam: {...OA1, kontrol: YON([-33.7, 4, 'Zombiye bak'], [0, -50, 'Göğe bak'])}, duzen: 'esit', c: [
      ['Blok değilse, varlık mı diye soruyorum. Öyleyse kimliğini yaz.', null, 0.2], ['O da değilse, menzilde bir şey yok.', null, 0.2], ['Zombiye bakıyorum, sonra göğe. İkisi de doğru!', null, 0.2],
    ], i: [['@0:varlık', 'ekle', 11, IC(BL(VSOR)).slice(0, 2).join('\n') + '\n' + IK + VYAZ + '\n    }'], ['@1:o', 'ekle', 15, '    else\n    {\n' + IK + BOSYAZ + '\n    }'], BAS('@2:zombiye', 'bak/-33.7/4'), CAL('@2:bakıyorum+10'), BAS('@2:göğe', 'bak/0/-50'), AT_('@2:ikisi'), SOH('@2!')]},
    // ---- 2. Boş ışın ----
    's2-dogru': {c: ['Taş altın oldu, havaya ve zombiye dokunmadı. Artık boş ışın seni kandıramaz.'], i: [KUT, OY_('@0:havaya')]},
    's2-ayni': {c: ['Göğe bakınca havada altın beliriyor. Yeri okumadan önce, blok mu diye sor. Değilse dön.'], i: [OY_('@0:havada'), ...YER('@0:yeri'), ['@0:yeri', 'fare', '7:var v']]},
    's2-parantez': {c: ['Sorunun sonunda parantez eksik, o yüzden hiçbir şeyi durdurmuyor. Aç ve kapat.'], i: YER('@0:sonunda')},
    's2-gec': {c: ['Soru doğru, ama geç kaldı. Altın çoktan kondu. Soruyu, yeri okuyan satırın üstüne al.'], i: YER('@0:soruyu')},
    's2-ters': {c: ['Bu kez duvar da altın olmuyor. Koşul ters duruyor, blok değilse dönmeli.'], i: YER('@0:koşul')},
    's2-null': {c: ['Yer boş mu diye baktın. Ama boş ışın da bir yer söyler, havayı! Işının kendisine sor, blok mu?'], i: YER('@0:ışının')},
    's2-return': {c: ['Mesaj geldi, ama kod yoluna devam etti ve altını koydu. Mesajın altına return yaz.'], i: YER('@0:mesajın')},
    's2-zombi': {c: ['Gökyüzü tamam! Ama zombide ışın boşa gitmedi, blok da bulmadı. Boş mu diye değil, blok mu diye sor.'], i: [OY_('@0:zombide'), ...YER('@0:boş#2')]},
    's2-metin': {c: ['Blok konmuyor, harika. Yalnız yazı görevdekinden farklı. Oradan bakıp aynısını yaz.'], i: [GOR('@0:oradan'), ...YER('@0:aynısını')]},
    's2-mesaj': {c: ['Havaya altın konmuyor, güzel! Oyuncu da nedenini bilsin. Dönmeden önce, bir bloğa bak yaz.'], i: YER('@0:dönmeden')},
    's2-ipucu': {c: ['Çiçek asasındaki soruyu hatırla. Işın bloğa çarpmadıysa dön. Yeri okuyan satırın üstüne koy.'], i: [['@0:yeri', 'fare', '7:var v'], ['@0:yeri', 'isaret', '7:var v = iz.getBlock();']]},
    's2-ipucu2': {c: ['Ünlem, değilse demek. Süslü parantezin içinde iki iş olsun. Mesajı yaz, sonra dön.'], i: [GOR('@0:mesajı')]},
    's2-goster': {gosteri: true, art: 1.2, kod: B2, ortam: {...OA2, kontrol: YON([0, -35, 'Göğe bak'], [0, -2, 'Duvara bak'])}, duzen: 'esit', c: [
      ['Yeri okumadan önce soruyorum. Blok değilse mesajı yaz ve dön.', null, 0.2], ['Göğe bakıyorum, altın yok. Duvara bakıyorum, altın!', null, 0.2],
    ], i: [['@0:soruyorum', 'ekle', 6, IC(KAPI2()).join('\n')], BAS('@1', 'bak/0/-35'), CAL('@1:altın'), BAS('@1:duvara', 'bak/0/-2'), AT_('@1:duvara+26'), OY_('@1!')]},
    // ---- 3. Hangi yüz ----
    's3-dogru': {c: ['Işık taşı hep baktığın yüzün önünde, yüzün adı da doğru. Kancanın saplanacağı yer tam orası!'], i: [KUT, OY_('@0:önünde')]},
    's3-ayni': {c: ['Işık taşı hâlâ duvarın içinde. Noktadan, bakışın yüzde birini çıkar. Üç satırda da.'], i: [OY_('@0:duvarın'), ...YER('@0:noktadan')]},
    's3-arti': {c: ['Artıyla daha derine girdin, bloğun içine. Göze doğru gelmek için eksi yaz.'], i: YER('@0:eksi')},
    's3-disarida': {c: ['Çıkarma, yuvarlamanın dışında kalmış. Nokta zaten yuvarlandıktan sonra geri gelmenin faydası yok. Parantezin içine al.'], i: YER('@0:parantezin')},
    's3-yonsuz': {c: ['Hep aynı yana kaydırdın. Duvara arkadan bakınca bu ters düşer. Bakışın yönüyle çarp.'], i: YER('@0:bakışın')},
    's3-koca': {c: ['Bir parmak değil, koca bir blok geri geldin. Bakışı sıfır virgül sıfır birle çarp.'], i: YER('@0:bakışı')},
    's3-tahmin': {c: ['Bir üsttekini seçtin. Yere bakınca tutar, duvarda tutmaz. Işının değdiği noktadan yola çık.'], i: YER('@0:ışının')},
    's3-eksen': {c: ['Çok yaklaştın. Üç eksenden biri hâlâ yerinde duruyor. Üçünü de geri getir, her biri kendi harfiyle.'], i: YER('@0:üçünü')},
    's3-yuz': {c: ['Işık taşı tam yerinde! Geriye yüzün adı kaldı. Öndeki bloğun yüksekliğini bakılan blokla karşılaştır ve yaz.'], i: [OY_('@0:yerinde'), ...YER('@0:öndeki')]},
    's3-nokta': {c: ['Değdiği noktanın yüksekliğine baktın, o hep küsuratlı. Öndeki bloğun yüksekliğini kullan.'], i: YER('@0:öndeki')},
    's3-karsi': {c: ['Duvarda doğru, ama yere ve tavana bakınca da yan diyor. Öndeki blok yukarıda mı, aşağıda mı, sor.'], i: YER('@0:öndeki')},
    's3-ters': {c: ['Üst ile alt yer değiştirmiş ya da biri eksik. Öndeki blok daha yukarıdaysa, üst yüze bakıyorsun.'], i: YER('@0:öndeki')},
    's3-alt': {c: ['Üst ve yan tamam! Bir de tavan var. Öndeki blok bakılandan aşağıdaysa, alt yaz.'], i: YER('@0:öndeki')},
    's3-yazi': {c: ['Hesap doğru görünüyor, yazı görevdekinden biraz farklı. İki noktasına kadar aynısını yaz.'], i: [GOR('@0:görevdekinden'), ...YER('@0:iki')]},
    's3-ipucu': {c: ['Nottaki satırın aynısı, bu kez üç eksende. Noktadan, bakış çarpı sıfır virgül sıfır biri çıkar.'], i: [['@0:üç', 'fare', '7:n.x'], ['@0:üç', 'isaret', '7:Math.floor(n.x)']]},
    's3-ipucu2': {c: ['Yüz için bir kutu aç, içine yan yaz. Yukarıdaysa üst, aşağıdaysa alt olarak değiştir. Sonunda gönder.'], i: [['@0:kutu', 'fare', '22:o = onundeki']]},
    's3-goster': {gosteri: true, art: 1.2, kod: B3, ortam: {...OA3, kontrol: YON([0, 0, 'Duvara bak'], [0, 45, 'Yere bak'])}, duzen: 'esit', c: [
      ['Üç ekseni de gözüme doğru bir parmak geri getiriyorum.', null, 0.2], ['Yüz, baştan yan olsun. Yukarıdaysa üst, aşağıdaysa alt.', null, 0.2], ['Duvara bakıp çalıştırıyorum, yan. Yere bakıyorum, üst!', null, 0.2],
    ], i: [['@0', 'degistir', 7, 'n.x', DUZ3[0]], ['@0:gözüme', 'degistir', 8, 'n.y', DUZ3[1]], ['@0:parmak', 'degistir', 9, 'n.z', DUZ3[2]], ['@1:yan', 'degistir', 22, 'iz);', 'iz),\n        yuz = "yan";'], ['@1:yukarıdaysa', 'ekle', 24, '    ' + UST + '\n    ' + ALTY + '\n'], ['@1:alt', 'ekle', 28, '    ' + YUZYAZ], BAS('@2:duvara', 'bak/0/0'), CAL('@2:çalıştırıyorum'), SOH('@2:yan'), BAS('@2:yere', 'bak/0/45'), AT_('@2:yere+26')]},
    // ---- 4. Çimen ----
    's4-dogru': {c: ['Evet! Nişan alınca çerçevesi çıkan her blok ışını keser. Çimen de, çiçek de, meşale de.']},
    's4-carpisma': {c: ['Çarpışması olsaydı içinden geçemezdin. Işın başka bir şeye bakıyor. Nişan alınca çimenin çevresinde ne çıkar?']},
    's4-varlik': {c: ['Çimen de bir bloktur, o yüzden blok mu sorusuna evet der. Işın, nişan alabildiğin her şeyde durur mu?']},
    's4-ipucu': {c: ['Çimene nişan alınca çevresinde ince bir çerçeve çıkar. Demek onu seçebiliyorsun.']},
    // ---- 5. Kendi ışının ----
    's5-dogru': {c: ['Çimeni geçti, duvarı buldu! Bu tıklamada en çok doksan altı kez sordu. Her tick\'te yapacaksan menzili kıs.'], i: [KUT, SOH('@0:duvarı')]},
    's5-ayni': {c: ['Işın hâlâ çimende duruyor, çünkü hava olmayan her şeyde kesiliyor. Çarpışması var mı diye sor.'], i: [SOH('@0:çimende'), ...YER('@0:çarpışması')]},
    's5-hazir': {c: ['Hazır ışın çimende yine durur, kuralı değişmez. Yürüyen döngü kalsın, yalnız içindeki soruyu değiştir.'], i: YER('@0:hazır')},
    's5-parantez': {c: ['Soruyu parantezsiz yazınca cevap hep evet çıkar, ışın gözünde durur. Dört bilgiyi parantezle ver.'], i: YER('@0:dört')},
    's5-dort': {c: ['Bu soru dört şey ister. Başta dünya, sonra üç sayı.'], i: YER('@0:başta')},
    's5-ters': {c: ['Soru ters dönmüş, ışın havada duruyor. Baştaki ünlemi sil. Çarpışması varsa dursun.'], i: YER('@0:baştaki')},
    's5-kural': {c: ['Boşluk artık hata vermiyor, güzel. Ama ışın hâlâ çimende. Hava mı diye değil, çarpışması var mı diye sor.'], i: YER('@0:hava')},
    's5-return': {c: ['Mesaj yazıldı, ama kod devam edip boş kutuyu açmaya kalktı. Mesajın altına return yaz.'], i: YER('@0:mesajın')},
    's5-bos': {c: ['Çimen geçildi! Ama göğe bakınca hata çıkıyor. Fonksiyon boş döndüyse mesajı yaz ve dön.'], i: YER('@0:fonksiyon')},
    's5-mesaj': {c: ['Hata yok, güzel. Bir de oyuncuya söyle, menzilde duvar yok. Yazı görevdekiyle aynı olsun.'], i: [GOR('@0:yazı'), ...YER('@0:oyuncuya')]},
    's5-ipucu': {c: ['Yürüyen döngüdeki soruyu değiştir. Bloğun çarpışmasını sor, ona dünyayı ve üç sayıyı ver.'], i: [['@0:soruyu', 'fare', '14:isAir'], ['@0:soruyu', 'isaret', '14:if (' + HAVA + ')']]},
    's5-ipucu2': {c: ['Gözlükteki gibi. Fonksiyondan boş geldiyse, yazıyı gönder ve dön. Kullanan satırdan önce.'], i: [['@0:kullanan', 'fare', '30:b.x'], ['@0:kullanan', 'isaret', '30:' + YAZ5]]},
    's5-goster': {gosteri: true, art: 1.2, kod: B5, ortam: {...OA5, kontrol: YON([0, 0, 'Duvara bak'], [0, -50, 'Göğe bak'])}, duzen: 'esit', c: [
      ['Hava mı diye değil, çarpışması var mı diye soruyorum.', null, 0.2], ['Boş döndüyse mesajı yaz ve dön.', null, 0.2], ['Duvara bakıyorum. Çimeni geçti, duvarı buldu! Göğe de bakıyorum, hata yok.', null, 0.2],
    ], i: [['@0:çarpışması', 'degistir', 14, HAVA, CARP], ['@1', 'ekle', 29, IC(BOS5()).join('\n')], BAS('@2:duvara', 'bak/0/0'), CAL('@2:çimeni'), SOH('@2:duvarı'), BAS('@2:göğe', 'bak/0/-50'), AT_('@2:göğe+26')]},
    // ---- 6. Kancalı ok ----
    's6-dogru': {c: ['Kanca saplandı, uçuyorsun! Işın, yüz ve hareket tek bir okta birleşti.'], i: [KUT, OY_('@0:uçuyorsun')]},
    's6-ayni': {c: ['İp çiziliyor, ama çeken yok. Oyuncunun yerinden hedefe farkları bul, bir itiş ver.'], i: [OY_('@0:çeken'), ...YER('@0:oyuncunun')]},
    's6-hemen': {c: ['Fonksiyonu hemen çağırdın, araya hiç zaman girmedi. Onu sonraki tick için küçük bir fonksiyona sar.'], i: YER('@0:sonraki')},
    's6-ters': {c: ['Kanca seni duvara değil, geriye itiyor. Hedef eksi başlangıç. Hedeften oyuncunun yerini çıkar.'], i: YER('@0:hedeften')},
    's6-bolme': {c: ['Uzaklık kadar itince tek tick\'te duvarı deldin! Her farkı uzaklığa böl, sonra hızla çarp.'], i: YER('@0:her')},
    's6-karekok': {c: ['Uzaklık çok büyük çıkıyor, itiş de küçücük kalıyor. Kareleri topladıktan sonra karekökünü al.'], i: YER('@0:karekökünü')},
    's6-ve': {c: ['Durmak için ikisini birden bekliyorsun. Varmak ya da sayının bitmesi, biri yetsin.'], i: YER('@0:biri')},
    's6-itis': {c: ['Hesaplar yerinde, ama iten bir emir yok. İpi çizmeden önce oyuncuya hareket ver.'], i: YER('@0:oyuncuya')},
    's6-tek': {c: ['Bir itiş verdin, yolda söndü. Halatı her an biraz daha çek. Sonraki tick\'te kendini yeniden çağır.'], i: YER('@0:sonraki')},
    's6-azalmaz': {c: ['Kalan hiç azalmıyor, takılan oyuncu sonsuza kadar çekilir. Yeniden çağırırken bir eksiğini ver.'], i: YER('@0:yeniden')},
    's6-kalan': {c: ['Uçuyorsun! Ama köşeye takılan oyuncu hiç bırakılmıyor. Kalan bittiyse de dur.'], i: YER('@0:kalan')},
    's6-yakin': {c: ['Vardın, ama kanca hâlâ çekiyor, duvarda titriyorsun. Bir nokta iki bloktan yakınsan dur.'], i: YER('@0:yakınsan')},
    's6-eksen': {c: ['Bir yöne çekiyor, öteki yöne çekmiyor. Üç farkın üçü de hesapta ve itişte olsun, her biri kendi harfiyle.'], i: YER('@0:üç')},
    's6-ipucu': {c: ['Hedef eksi oyuncunun yeri, üç eksende. Uzaklık, karelerinin toplamının karekökü. İtiş, farkı uzaklığa böl, hızla çarp.'], i: [['@0:üç', 'fare', '42:h, kalan'], ['@0:hızla', 'fare', '2:HIZ']]},
    's6-ipucu2': {c: ['Sona, sonraki tick\'te kendini çağıran satırı koy, kalanı bir eksilterek. Yakınsa ya da kalan bittiyse, itmeden dön.'], i: [['@0:sona', 'fare', '44:ip(c']]},
    's6-goster': {gosteri: true, art: 1.2, kod: B6, ortam: {...OA6, kontrol: YON([0, -14, 'Duvara bak'])}, duzen: 'esit', c: [
      ['Farkları ve uzaklığı buluyorum. Yakınsa ya da kalan bittiyse, dön.', null, 0.2], ['Hep aynı hızla bir itiş. Altına da, sonraki tick\'te yeniden çek.', null, 0.3], ['Duvara bakıp atıyorum. Uçtum!', null, 0.3],
    ], i: [['@0:farkları', 'ekle', 43, IC(FARK).join('\n')], ['@0:yakınsa', 'ekle', 48, '\n    ' + DUR6 + '\n'], ['@1:hızla', 'ekle', 51, '    ' + IT6], ['@1:altına', 'ekle', 53, '\n    ' + KUR6], BAS('@2:duvara', 'bak/0/-14'), CAL('@2:atıyorum'), OY_('@2:uçtum')]},
    // ---- 7. Huni ----
    's7-dogru': {c: ['Ortadakini seçti, duvarın arkasındakine dokunmadı. İyi bir nişan böyle hissettirir!'], i: [KUT, SOH('@0:ortadakini')]},
    's7-ayni': {c: ['Listedeki sonuncu seçiliyor, duvarın arkasında bile olsa. Görünme sorusuyla başla, gözden göğse bir ışın çek.'], i: [SOH('@0:sonuncu'), ...YER('@0:görünme')]},
    's7-ters': {c: ['Cevap ters. Işın bloğa çarptıysa araya duvar girmiştir. Boşa gittiyse görünüyor demektir.'], i: YER('@0:boşa')},
    's7-cevap': {c: ['Işının kendisini geri verdin, o da hep evet sayılır. Sonuna, boşa gitti mi sorusunu ekle.'], i: YER('@0:sonuna')},
    's7-don': {c: ['Işına sordun, ama cevabı geri vermedin. Bu yüzden kimse görünmüyor. Satırın başına return yaz.'], i: YER('@0:satırın')},
    's7-buyuk': {c: ['Büyük açıyı arıyorsun, yani nişandan en uzağı. Küçüktür işaretine çevir.'], i: YER('@0:küçüktür')},
    's7-huni': {c: ['En yakını buluyorsun, ama huninin dışındakini de alıyor. En az kutusu on beş dereceyle başlasın.'], i: YER('@0:kutusu')},
    's7-guncelle': {c: ['Açıyı soruyorsun, ama aklındaki sayı hiç değişmiyor, sonuncu kazanıyor. Seçince en azı da bu açı yap.'], i: YER('@0:seçince')},
    's7-uzak': {c: ['İnek yakın diye kazandı, oysa nişan zombide. Uzaklıkları değil, açıları karşılaştır.'], i: [OY_('@0:inek'), ...YER('@0:açıları')]},
    's7-sec': {c: ['Işın hazır, güzel! Sıra seçimde. Her birinin açısını hesapla, aklındakinden küçükse ve görünüyorsa seç.'], i: YER('@0:açısını')},
    's7-evet': {c: ['Seçim doğru! Ama görünme sorusu hep evet diyor, duvar arkası da seçiliyor. Oraya ışını yaz.'], i: YER('@0:oraya')},
    's7-sormaz': {c: ['Açılar doğru, ama görünüyor mu diye soran yok. Koşula, ve görünüyorsa diye ekle.'], i: YER('@0:koşula')},
    's7-isin': {c: ['Görünen zombi seçilmiyor. Işın gözünden çıkıp göğsüne varsın. Ayaktan bir blok yukarı, yer araya girmesin.'], i: YER('@0:gözünden')},
    's7-ipucu': {c: ['Dünyanın ışını altı sayı ister. Gözünün yeri, sonra göğsünün yeri. Sonunda, boşa gitti mi diye sor.'], i: [['@0:dünyanın', 'fare', '23:return'], ['@0:dünyanın', 'isaret', '23:return true;']]},
    's7-ipucu2': {c: ['İkinci bir kutu aç, en az. İçinde sınır açısı olsun. Döngüde açı daha küçükse ve görünüyorsa, ikisini de değiştir.'], i: [['@0:kutu', 'fare', '31:secilen'], ['@0:döngüde', 'fare', '39:secilen']]},
    's7-goster': {gosteri: true, art: 1.2, kod: B7, ortam: {...OA7, kontrol: YON([-3, 3.5, 'Zombinin yanına bak'])}, duzen: 'esit', c: [
      ['Gözümden göğsüne bir ışın. Boşa gittiyse görünüyor.', null, 0.2], ['En küçük açıyı aklımda tutuyorum, on beşle başlıyorum.', null, 0.2], ['Açısı daha küçükse ve görünüyorsa, onu seç.', null, 0.2], ['Zombinin yanına bakıyorum. Onu çekti!', null, 0.3],
    ], i: [['@0:gözümden', 'degistir', 23, 'true', ISIN7 + '.isMissed()'], ['@1:aklımda', 'degistir', 31, 'null;', 'null,\n        enAz = ACI;'], ['@2:açısı', 'kod', K7(GOR7(), EN7, ACI7, '', ...BL(SOR7))], ['@2:seç', 'ekle', 43, IK + '    enAz = a;\n' + IK + '    secilen = e;'], BAS('@3:zombinin', 'bak/-3/3.5'), CAL('@3:bakıyorum'), OY_('@3:onu')]},
    's8-dogru': {c: ['Kancan artık kendi dünyanda da çalışıyor. Yüksek duvarlardan korkmana gerek kalmadı!'], i: [['@0', 'kutla', 'metin']]},
  },
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-parantez', K1(...BL('else if (iz.isEntity)', VYAZ), ...EDAL)], ['s1-icerde', F('main(c)', ...VAR(P, 'iz = p.rayTrace(32)'), '', ...BL(BSOR, BYER, '', BYAZ, '', ...BL('if (iz.isEntity())', VYAZ)), ...EDAL)], ['s1-hava', F('main(c)', ...VAR(P, 'iz = p.rayTrace(32)'), '', ...BL('if (iz.isEntity())', VYAZ, 'return;'), '', BYER, '', BYAZ)],
      ['s1-kimlik', K1(...BL(VSOR, 'p.send("Varlık: " + iz.getEntity().getName());'), ...EDAL)], ['s1-iki', K1(...BL('else', VYAZ))], ['s1-varlik', K1(...EDAL)], ['s1-bos', K1(...VDAL)], ['s1-metin', K1(...VDAL, ...BL('else', 'p.send("Boş");'))], ['s1-ipucu', IPU], ['s1-ipucu2', IPU],
      ['s1-dogru', F('main(c)', ...VAR(P, 'iz = p.rayTrace(32)'), '', ...BL('if (iz.isMissed())', BOSYAZ, 'return;'), '', ...BL('if (iz.isEntity())', VYAZ, 'return;'), '', BYER, '', BYAZ)],
    ],
    2: [
      ['s2-ayni', B2], ['s2-parantez', K2(...KAPI2('!iz.isBlock'), BYER, '', KOY2)], ['s2-gec', K2(BYER, '', KOY2, '', ...KAPI2())], ['s2-ters', K2(...KAPI2('iz.isBlock()'), BYER, '', KOY2)], ['s2-null', K2(BYER, '', ...KAPI2('v === null'), KOY2)], ['s2-return', K2(...KAPI2('!iz.isBlock()', BAKYAZ), BYER, '', KOY2)], ['s2-zombi', K2(...KAPI2('iz.isMissed()'), BYER, '', KOY2)], ['s2-metin', K2(...KAPI2('!iz.isBlock()', 'p.send("Olmaz");', 'return;'), BYER, '', KOY2)], ['s2-mesaj', K2('if (!iz.isBlock()) return;', '', BYER, '', KOY2)], ['s2-ipucu', IPU], ['s2-ipucu2', IPU],
      ['s2-dogru', K2(...BL(BSOR, BYER, '', KOY2), 'else ' + BAKYAZ)],
    ],
    3: [
      ['s3-ayni', B3], ['s3-arti', K3(DUZ3.map((x) => x.replace(' - ', ' + ')))], ['s3-disarida', ALT(ONU(HAM3).map((x) => x.replace(/floor\(n\.(\w)\)/, 'floor(n.$1) - yon.$1 * 0.01')), ANA3(true, ...SON3))], ['s3-yonsuz', K3(HAM3.map((x) => x + ' - 0.01'))], ['s3-koca', K3(['x', 'y', 'z'].map((e) => `n.${e} - yon.${e}`))], ['s3-tahmin', ALT(F('onundeki(p, iz)', 'var v = iz.getBlock();', '', 'return { x: v.x, y: v.y + 1, z: v.z };'), ANA3(true, ...SON3))], ['s3-eksen', K3([HAM3[0], HAM3[1], DUZ3[2]])],
      ['s3-yuz', K3(DUZ3, [KOY3], false)], ['s3-nokta', K3(DUZ3, [UST.replace('o.y', 'iz.getHitPosition().y'), ALTY.replace('o.y', 'iz.getHitPosition().y'), '', KOY3, YUZYAZ])], ['s3-karsi', K3(DUZ3, [KOY3, 'p.send("Yüz: yan");'], false)], ['s3-ters', K3(DUZ3, [UST.replace('>', '<'), ALTY.replace('<', '>'), '', KOY3, YUZYAZ])], ['s3-alt', K3(DUZ3, [UST, '', KOY3, YUZYAZ])], ['s3-yazi', K3(DUZ3, [UST, ALTY, '', KOY3, 'p.send("Yüz " + yuz);'])], ['s3-ipucu', IPU], ['s3-ipucu2', IPU],
      ['s3-dogru', K3(['x', 'y', 'z'].map((e) => GERI(e, ' - ', '0.05')), ['if (o.y > v.y) yuz = "üst";', 'else if (o.y < v.y) yuz = "alt";', '', KOY3, YUZYAZ])],
    ],
    4: [['s4-carpisma', 1], ['s4-varlik', 2], ['s4-ipucu', IPU], ['s4-dogru', 0]],
    5: [
      ['s5-ayni', B5], ['s5-hazir', F('main(c)', ...VAR(P, 'iz = p.rayTraceBlock(24)'), '', ...BOS5('!iz.isBlock()'), 'var b = iz.getBlock();', '', YAZ5)], ['s5-parantez', K5(ISIN(CARP.replace('(dunya, x, y, z)', '')))], ['s5-dort', K5(ISIN(CARP.replace('(dunya, x', '(x')))], ['s5-ters', K5(ISIN('!' + CARP))], ['s5-kural', K5(ISIN(HAVA))], ['s5-return', K5(ISIN(), ...BOS5('!b', YOK5), YAZ5)], ['s5-bos', K5(ISIN(), YAZ5)], ['s5-mesaj', K5(ISIN(), 'if (!b) return;', '', YAZ5)], ['s5-ipucu', IPU], ['s5-ipucu2', IPU],
      ['s5-dogru', K5(ISIN(), 'if (b === null) p.send("Menzilde duvar yok.");', 'else ' + YAZ5)],
    ],
    6: [
      ['s6-ayni', B6], ['s6-hemen', K6(...CEK({kur: 'c.scheduleScript(0, cek(c, p, h, kalan - 1));'}))], ['s6-ters', K6(...CEK({fark: FARK.map((x) => x.replace(/h\.(\w) - k\.\w/, 'k.$1 - h.$1'))}))], ['s6-bolme', K6(...CEK({it: 'p.setMotion(dx, dy, dz);'}))], ['s6-karekok', K6(...CEK({fark: FARK.map((x) => x.replace(/Math\.sqrt\((.*)\)/, '$1'))}))], ['s6-ve', K6(...CEK({dur: DUR6.replace('||', '&&')}))], ['s6-itis', K6(...CEK({it: ''}))],
      ['s6-tek', K6(...CEK({kur: ''}))], ['s6-azalmaz', K6(...CEK({kur: KUR6.replace('kalan - 1', 'kalan')}))], ['s6-kalan', K6(...CEK({dur: 'if (uzak < 1.2) return;'}))], ['s6-yakin', K6(...CEK({dur: 'if (kalan <= 0) return;'}))], ['s6-eksen', K6(...CEK({it: IT6.replace('dx / uzak * HIZ', '0')}))], ['s6-ipucu', IPU], ['s6-ipucu2', IPU],
      ['s6-dogru', K6(...CEK({dur: ['if (uzak < 1.2) return;', 'if (kalan <= 0) return;'], it: ['var g = HIZ / uzak;', '', 'p.setMotion(dx * g, dy * g, dz * g);']}))],
    ],
    7: [
      ['s7-ayni', B7], ['s7-ters', K7(GOR7(`return ${ISIN7}.isBlock();`))], ['s7-cevap', K7(GOR7(`return ${ISIN7};`))], ['s7-don', K7(GOR7(`${ISIN7}.isMissed();`))], ['s7-buyuk', K7(GOR7(), EN7, ACI7, '', ...BL(SOR7.replace('<', '>'), ...SEC7))], ['s7-huni', K7(GOR7(), ['secilen = null', 'enAz = 999'], ACI7, '', ...BL(SOR7, ...SEC7))], ['s7-guncelle', K7(GOR7(), EN7, ACI7, '', ...BL(SOR7, SEC7[1]))],
      ['s7-uzak', K7(GOR7(), ['secilen = null', 'enAz = MENZIL'], 'var h = e.getPosition(),', '    uzak = Math.sqrt(Math.pow(h.x - k.x, 2) + Math.pow(h.z - k.z, 2));', '', ...BL('if (aci(p, e) < ACI && uzak < enAz && gorunuyor(c, p, e))', 'enAz = uzak;', 'secilen = e;'))], ['s7-sec', K7(GOR7(), ['secilen = null'], 'secilen = e;')], ['s7-evet', K7(GOR7('return true;'))], ['s7-sormaz', K7(GOR7(), EN7, ACI7, '', ...BL('if (a < enAz)', ...SEC7))], ['s7-isin', K7(GOR7(`return ${ISIN7.replace('h.y + 1', 'h.y - 1')}.isMissed();`))], ['s7-ipucu', IPU], ['s7-ipucu2', IPU],
      ['s7-dogru', K7(GOR7().slice(0, 5).concat(['    return !' + ISIN7 + '.isBlock();', '}']), EN7, 'if (!gorunuyor(c, p, e)) continue;', '', ACI7, '', ...BL('if (a < enAz)', ...SEC7))],
    ],
  },
}));
