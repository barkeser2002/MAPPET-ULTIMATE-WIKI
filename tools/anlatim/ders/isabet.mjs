// 90. ders: isabet. Merminin değdiği varlığı bulmak, atanı ve dostu ayıklamak, sahipli hasar, itme, herkese bir vuruş, kafadan vuruş. Gösterilerin örnekleri: selam değneği, yumruk, bayram şekeri, "bizden mi", çelme. Biçim: ../OKU.md
import {GIRIS, OZET, UCLU, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\bisSame\b/g, 'iz seym'], [/\bcontinue\b/g, 'kontinyu'], [/\breturn\b/g, 'ritörn'], [/\bnull\b/g, 'nal'], [/\bdamageAs\b/g, 'demıc ez'], [/\bdamage\b/g, 'demıc'], [/\bindexOf\b/g, 'indeks of'], [/\bisLivingBase\b/g, 'iz living beys'], [/\btick\b/g, 'tik']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f));
const ANA = F('main(c)', 'ates(c, c.getSubject());'), HZ = ['// ---- Hazır parçalar ----'];
const ATES = (ek = '') => F('ates(c, p)', 'var k = p.getPosition();', '', `ilerle(c, { x: k.x, y: k.y + p.getEyeHeight(), z: k.z, yon: p.getLook(), omur: 20${ek} }, p);`);
const YURU = ['m.x += m.yon.x;', 'm.y += m.yon.y;', 'm.z += m.yon.z;', 'm.omur--;', '', 'iz(c, m);'], BITTI = 'if (m.omur <= 0) return son(c, m);', KUR = 'c.scheduleScript(0, function (c2) { ilerle(c2, m, atan); });';
const ILERLE = F('ilerle(c, m, atan)', ...YURU, '', 'var v = carpti(c, m, atan);', '', 'if (v) return isabet(c, m, v, atan);', BITTI, '', KUR), ILERLE4 = F('ilerle(c, m, atan)', ...YURU, 'tara(c, m, atan);', '', BITTI, '', KUR);
const PARCACIK = F('parcacik(c, ad, m, n, yayil)', 'c.getWorld().spawnParticles(mappet.getParticleType(ad), true, m.x, m.y, m.z, n, yayil, yayil, yayil, 0.01);'), IZ = F('iz(c, m)', 'parcacik(c, "flame", m, 14, 0.1);', 'parcacik(c, "smoke", m, 2, 0.05);');
const SON = F('son(c, m)', 'parcacik(c, "largesmoke", m, 15, 0.2);', 'c.getWorld().playSound("minecraft:block.fire.extinguish", m.x, m.y, m.z, 0.6, 1.5);'), PATLA = F('patla(c, m)', 'parcacik(c, "lava", m, 20, 0.3);', 'c.getWorld().playSound("minecraft:entity.generic.explode", m.x, m.y, m.z, 0.8, 1.4);');
const SUS = [PARCACIK, IZ, SON, PATLA];
const YAKIN = 'var yakin = c.getWorld().getEntities(m.x, m.y, m.z, 1.5);', DON = 'for (var i = 0; i < yakin.size(); i++)', AL = 'var v = yakin.get(i);', ATLA = 'if (v.isSame(atan) || !v.isLivingBase()) continue;';
/** Çarpma fonksiyonu: g döngünün içi, ek: [döngü satırı, sonu] */
const CARP = (g, {don = DON, son = ['', 'return null;']} = {}) => F('carpti(c, m, atan)', YAKIN, '', ...BL(don, ...g), ...son), CARPTI = CARP([AL, '', ATLA, '', 'return v;']);
// 1: kime değdi
const K1 = (carp) => ALT(carp, ANA, HZ, ATES(), ILERLE, F('isabet(c, m, v, atan)', 'patla(c, m);', 'c.send("§cDeğdi: §f" + v.getName());'), ...SUS), B1 = K1(F('carpti(c, m, atan)', YAKIN, '', 'return yakin.size() > 0 ? yakin.get(0) : null;')), C1 = K1(CARPTI);
// 2: sahipli hasar ve itme
const OLDU = F('oldu(c)', 'var vuran = c.getObject();', '', 'if (vuran) c.send("§6" + vuran.getName() + " §fbir " + c.getSubject().getName() + " indirdi");', 'else c.send("§7" + c.getSubject().getName() + " öldü, kimin yaptığı belli değil");');
const PT = 'patla(c, m);', IT = 'v.addMotion(m.yon.x * 0.3, 0.15, m.yon.z * 0.3);', DA = (n) => `v.damageAs(atan, ${n});`, IS = (...g) => F('isabet(c, m, v, atan)', ...g);
const K2 = (...g) => ALT(IS(...g), ANA, HZ, ATES(), ILERLE, CARPTI, OLDU, ...SUS), B2 = K2(PT, 'v.damage(8);'), C2 = K2(PT, DA(8), IT);
// 4: herkese bir kez
const VUR = 'isabet(c, m, v, atan);', KIMLIK = 'var kim = String(v.getUniqueId());', VARSA = 'if (m.vurulan.indexOf(kim) >= 0) continue;', EKLE = 'm.vurulan.push(kim);';
const K4 = (...g) => ALT(F('tara(c, m, atan)', YAKIN, '', ...BL(DON, AL, '', ATLA, '', ...g)), ANA, HZ, ATES(', vurulan: []'), ILERLE4, IS(PT, DA(5), IT), ...SUS), B4 = K4(VUR), C4 = K4(KIMLIK, '', VARSA, '', EKLE, VUR);
// 5: dost
const H1 = 'if (v.isSame(atan) || !v.isLivingBase()) return false;', H2 = 'if (!v.isPlayer()) return true;', H3 = 'var takim = v.getStates().getString("takim");', H4 = 'return !takim || takim !== atan.getStates().getString("takim");';
const HEDEF = [H1, H2, '', H3, '', H4], CARP5 = [YAKIN, '', ...BL(DON, 'if (hedefMi(yakin.get(i), atan)) return yakin.get(i);'), '', 'return null;'], VUR5 = [PT, DA(6), IT];
const K5 = (h = HEDEF, ca = CARP5, v = VUR5) => ALT(F('hedefMi(v, atan)', ...h), F('carpti(c, m, atan)', ...ca), IS(...v), ANA, HZ, ATES(), ILERLE, ...SUS), B5 = K5([''], [''], ['']), C5 = K5();
// 6: kafadan
const KAFA = 'var kafa = m.y > v.getPosition().y + v.getEyeHeight() - 0.25;', KD = 'v.damageAs(atan, kafa ? 12 : 6);', KY = 'atan.sendActionBar("§6§lKAFADAN!");', KS = 'atan.playSound("minecraft:entity.experience_orb.pickup", m.x, m.y, m.z, 1, 1.6);';
const K6 = (...g) => ALT(IS(...g), ANA, HZ, ATES(), ILERLE, CARPTI, ...SUS), B6 = K6(...VUR5), C6 = K6(KAFA, '', PT, KD, IT, '', 'if (!kafa) return;', '', KY, KS);
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 4: [B4, C4], 5: [B5, C5], 6: [B6, C6]};
// ---- Gösterilerin örnekleri ----
const SELAM = (...g) => ALT(F('ilkKoylu(c, p)', 'var k = p.getPosition(),', '    yakin = c.getWorld().getEntities(k.x, k.y, k.z, 5);', '', ...g), F('main(c)', 'var kim = ilkKoylu(c, c.getSubject());', '', 'if (kim) c.send("§aSelam " + kim.getName() + "!");', 'else c.send("§7Burada köylü yok");')), D1 = SELAM('return yakin.get(0);');
const ONUMDE = F('onumdeki(c, p)', 'var k = p.getPosition(),', '    yon = p.getLook(),', '    yakin = c.getWorld().getEntities(k.x + yon.x * 2, k.y + 1, k.z + yon.z * 2, 1.5);', '', ...BL(DON, AL, '', 'if (!v.isSame(p) && v.isLivingBase()) return v;'), '', 'return null;');
const D2 = ALT(F('yumruk(p, v)', 'v.damage(10);'), F('main(c)', 'var p = c.getSubject(),', '    v = onumdeki(c, p);', '', 'if (v) yumruk(p, v);'), HZ, ONUMDE, OLDU);
const D4 = ALT(F('dagit(c, m)', 'var yakin = c.getWorld().getEntities(0.5, 65, 5.5, 3);', '', ...BL(DON, AL, '', 'if (!v.isPlayer()) continue;', '', 'c.send("§d" + v.getName() + " bir şeker aldı");'), '', 'if (--m.tur > 0) c.scheduleScript(9, function (c2) { dagit(c2, m); });'), F('main(c)', 'dagit(c, { tur: 4, alan: [] });'));
const D5 = ALT(F('dostMu(v, p)', 'return v.getStates().getString("takim") === p.getStates().getString("takim");'), F('main(c)', 'var p = c.getSubject(),', '    k = p.getPosition(),', '    yakin = c.getWorld().getEntities(k.x, k.y, k.z, 6);', '', ...BL(DON, AL, '', 'if (!v.isSame(p) && dostMu(v, p)) c.send("§a" + v.getName() + " bizden!");')));
const D6 = K6(PT, DA(6));
const DOKUN = K1(CARP([AL, '', 'if (v.isSame(atan))', '    return null;', '', 'if (v.isLivingBase())', '    return v;']));
// ---- Dünyalar: adımların ortam satırlarıyla aynı ----
const AT = (varliklar, o = {}) => ({dunya: 'atis', tetik: 'sagtik', elde: 'blaze_rod', gorus: 1, yandan: true, taze: true, gercekHasar: true, hasarSayisi: true, varliklar, ...o}), ZOM = (z, o = {}) => ['zombie', 0.5, z, {yaw: 180, ...o}], OLAY = {ad: 'Oyuncu', olaylar: {entity_death: 'oldu'}};
const O1 = AT([['item', 0.5, 5.5, {esyasi: 'bone'}], ZOM(10.5)]), O2 = AT([ZOM(10.5, {can: 12})], OLAY), O4 = AT([ZOM(6.5), ZOM(10.5), ZOM(14.5)]), O5 = AT([ZOM(10.5)], {defter: {takim: 'mavi'}, oyuncular: [{ad: 'Ece', x: 0.9, z: 5.5, yaw: 0, defterde: {takim: 'mavi'}}]});
const BAK = (n) => [['bak', 0, 0, 'Kafaya nişan al'], ['bak', 0, n, n > 9 ? 'Ayağa nişan al' : 'Gövdeye nişan al']], O6 = AT([ZOM(8.5, {can: 60})], {kontrol: BAK(7)}), OC = AT([['skeleton', 0.5, 6.5, {can: 40, yaw: 180}]], {kontrol: BAK(14)});
const OS = AT([['chicken', -0.8, 2.8], ['pig', 1.9, 3.6], ['villager', 0.5, 4.6, {isim: 'Ali', ad: 'Ali', yaw: 180}]]), OY = AT([['skeleton', 0.5, 2.9, {can: 10, yaw: 180}]], OLAY), OD = AT([['cow', 2.6, 7.5]], {oyuncular: [{ad: 'Ece', x: -0.6, z: 5, yaw: 180}, {ad: 'Kaan', x: 1.6, z: 5.4, yaw: 180}]}), OB = AT([['cow', -1.6, 4.4]], {oyuncular: [{ad: 'Kaan', x: 1.6, z: 3.6, yaw: 180}]});
// ---- Tahta: yandan bakış, soldan sağa z artar ----
const D3 = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), KUTU = (x, y, boy, ad, r, an, deger, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...o}), KART = (x, y, w, yazi, r, an, son, punto = 76) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi], ...(son ? {son} : {})});
const KAGIT = (x, y, w, baslik, isler, an, okuma, son) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(okuma ? {okuma} : {}), ...(son ? {gizle: son} : {})}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o});
const ZA = (an, k) => { if (typeof an === 'number') return an + k; const [z, e = 0] = an.split('+'), t = +e + k; return t ? `${z}+${t}` : z; }, YV = (n) => Math.round(n * 100) / 100, TOP = (an, x, y, z, n = 14, d = 0.1, ad = 'flame') => [an, ad, YV(x), YV(y), YV(z), n, d, 0];
/** Uçan top: z1'den z2'ye n adım */
const UC = (an, z1, z2, n, ara = 3, y = 65.3) => Array.from({length: n + 1}, (_, i) => TOP(ZA(an, i * ara), 0.5, y, z1 + (z2 - z1) * i / n)), BUM = (an, z, y = 65.2) => [TOP(an, 0.5, y, z, 24, 0.35, 'lava'), TOP(an, 0.5, y, z, 12, 0.3, 'cloud')];
const BOS = [...D3('air', -14, 64, -4, 14, 74, 24), ...D3('grass', -5, 63, -3, 6, 63, 14)], YAN = (z = 4.8, x = -5, y = 3.2, egim = 20) => [[0, x, z, -90, egim, y]], KARE = (z, ad, m) => D3(ad, -1, 63, z - 1, 1, 63, z + 1, m), SEN = (o) => ({tur: 'player', x: 0.5, z: 1.5, yon: 0, ...o}), ON = [[0, 0.5, 1.4, 0, 3, 1.7]];
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], OY_ = (z) => [z, 'fare', 'oyun'], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], AT_ = (z) => [z, 'panelbas', 'tetik/sagtik'], BAS = (z, yol) => [z, 'panelbas', yol], CAL = (z) => [z, 'tikla', 'calistir'], IPU = [['ipucu']], IK = '        ';

export default ders(oku({
  slug: 'isabet', no: 90, seviye: 'zor', baslik: 'İsabet',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 6, kod: C6, ortam: O6, duzen: 'oyun', on: 0.9, art: 0.8, c: [
      'Ateş topum artık kör değil. Zombinin gözüne nişan alıp atıyorum.',
      ['Kafadan! On iki can birden gitti, zombi de geriye uçtu.', null, 0.2],
      ['Şimdi gövdesine. Bu kez altı. Top, nereye değdiğini biliyor.', null, 0.3],
    ], i: [AT_('@0:atıyorum'), ['@1:kafadan', 'kutla', 'oyun'], BAS('@2', 'bak/0/7'), AT_('@2:gövdesine+14'), OY_('@2:top')]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 5, kod: C5, ortam: O5, duzen: 'oyun', on: 0.5, art: 1, c: [
      'Üstelik dostunu tanıyor. Ece tam önümde duruyor, atıyorum.',
      ['Ona dokunmadı, arkadaki zombiyi buldu! Bu aklı topa sen vereceksin.', null, 0.3],
    ], i: [OY_('@0:ece'), AT_('@0:atıyorum'), ['@1:arkadaki', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste topu uçurdun. Ama top kördü, herkesin içinden geçip gidiyordu.',
      'Bugün kime değdiğini bulacak, hasara sahip yazacak, kimseyi iki kez vurmayacak ve dostunu tanıyacak.',
    ], perde: {gorsel: GIRIS(90, 'Zor', 'İsabet', [['Kime değdi?', '@1:kime'], ['Hasarın sahibi', '@1:hasara'], ['Herkese tek vuruş', '@1:kimseyi'], ['Dostuna dokunmayan top', '@1:dostunu']])}},
    // ---- 1: kime değdi ----
    {ad: 'korebe', kisim: 'anlat', bolum: 'Körebe oynayan top', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Körebe oynuyorsun, gözün bağlı. Her adımda kollarını açıp yokluyorsun. Yakınımda kim var?',
      'Top da tam böyle ilerliyor. Her tick, çevresindeki bir buçuk bloğu yokluyor.',
      'Peki ilk adımda eline kim geliyor? Sen! Çünkü top daha yanından yeni çıkıyor.',
      'Sonra yerdeki kemik, en sonda da zombi. Bize gereken yalnız sonuncusu.',
    ], perde: {gorsel: [
      OYUN(330, 40, 820, 690, 'Topun yolu', {bak: YAN(), canlilar: [SEN({ad: 'Sen', salla: ['@2:sen']}), {tur: 'item', el: 'bone', ad: 'Kemik', x: 0.5, z: 5, yon: 0}, {tur: 'zombie', x: 0.5, z: 8.5, yon: 180, ad: 'Zombi', salla: ['@3:zombi']}],
        ek: [[0, BOS], ['@0:kollarını', KARE(1, 'wool', 4)], ['@1', KARE(1, 'grass')], ['@2', KARE(1, 'wool', 14)], ['@3', KARE(1, 'grass')], ['@3:kemik', KARE(4, 'wool', 1)], ['@3:zombi', [...KARE(4, 'grass'), ...KARE(8, 'wool', 5)]]],
        parcacik: [...UC('@1:top', 2.2, 7.6, 16, 5), ...[0, 20, 40, 60].map((k) => TOP(ZA('@2:ilk', k), 0.5, 65.3, 2.4)), TOP('@3:kemik', 0.5, 65.1, 5), TOP('@3:zombi', 0.5, 65.4, 7.7), ...BUM('@3:gereken', 8, 65.4)]}),
      KAGIT(1175, 90, 430, 'Liste', [['Sen', '@2:sen'], ['Kemik', '@3:kemik'], ['Zombi', '@3:zombi']], 8, [[1, '@2:sen'], [2, '@3:kemik'], [3, '@3:zombi']]),
      ...[['Yakınımda kim var?', 'mavi', 8, '@1'], ['Her tick 1,5 blok', 'sari', '@1', '@2'], ['İlk bulduğu: sen!', 'pembe', '@2', '@3'], ['Kemik de listede', 'turuncu', '@3', '@3:zombi'], ['Bize gereken: zombi', 'yesil', '@3:zombi']].map(([y, r, an, son]) => B(0, 1920, 800, y, 150, r, an, son)),
    ]}},
    {ad: 'bozuk1', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'esit', on: 0.4, art: 0.8, c: [
      'Bu fonksiyon listenin ilkini veriyor. Çalıştırıyorum.',
      ['Bum! Top daha elimdeyken patladı. Değdiği kişi de ben çıktım.', null, 0.2],
    ], i: [['@0:listenin', 'fare', '5:yakin.get(0)'], CAL('@0:çalıştırıyorum'), OY_('@1:top'), SOH('@1:değdiği'), ['@1:değdiği', 'isaret', 'sohbet', '@1!']]},
    {ad: 'selam', kisim: 'anlat', bolum: 'Atla ya da al', gosteri: true, adim: 1, kod: D1, ortam: OS, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Aynı huyu bir selam değneğinde düzeltelim. Yakındaki köylüye selam verecek, ama o da listenin ilkini seçiyor.',
      ['Selam, ben! Kendi kendime selam verdim.', null, 0.3],
      ['Listeyi tek tek gezdiriyorum. Sıradaki köylü değilse continue, yani bunu atla, ötekine geç.', null, 0.2],
      'Atlanmayan ilk kişi aradığımdır, onu veriyorum. Liste biterse kimse yok demektir.',
      ['Bir daha. Selam Ali! Tavuğu da domuzu da atladı.', null, 0.3],
    ], i: [['@0:listenin', 'fare', '6:yakin.get(0)'], CAL('@0:seçiyor'), SOH('@1:kendi'), ['@2:listeyi', 'degistir', 6, 'return yakin.get(0);', DON + '\n    {\n        ' + AL + '\n    }'], ['@2:sıradaki', 'ekle', 8, '\n' + IK + 'if (v.getEntityId() !== "minecraft:villager") continue;'], ['@3:onu', 'ekle', 10, '\n' + IK + 'return v;'], ['@3:kimse', 'ekle', 13, '\n    return null;'], CAL('@4:bir'), ['@4:selam', 'kutla', 'oyun'], SOH('@4:tavuğu')]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Listeyi gez, atanı ve canlı olmayanı atla, kalan ilk varlığı ver.',
      'Atanı tanımak için isSame kullan. Eşittir işareti kutulara bakar, isSame ise kutunun içindeki kişiye.',
    ], i: [['@0:listeyi', 'isaret', '5:return yakin.size()'], ['@0:atanı', 'fare', '1:atan'], GOR('@0:kalan'), ['@1:atanı', 'fare', '1:atan']]},
    {ad: 'dokun', bolum: 'Küçük bir soru', gosteri: true, adim: 1, kod: DOKUN, ortam: O1, duzen: 'kod', c: ['Küçük bir soru. Bu kod uzaktaki zombiyi vuruyor, dibindekini ise hiç görmüyor. Aramayı erken bitiren satır hangisi? Üstüne dokun.'], i: [['@0', 'fare', '1:function']],
      dokun: {dogru: ['10:return null;'], yakin: ['9:if (v.isSame(atan))', '13:return v;'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    // ---- 2: hasarın sahibi ----
    {ad: 'hediye', bolum: 'İsimsiz hediye', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Doğum gününde kapına bir hediye bırakılmış, üstünde isim yok. Kime teşekkür edeceksin?',
      'damage de böyle isimsizdir. Zombi ölür, ama kimin indirdiği hiçbir yere yazılmaz.',
      'damageAs, hasara isim kartını takar. Görev de, ölüm mesajı da o karta bakar.',
    ], perde: {gorsel: [
      OYUN(320, 40, 750, 690, 'Kapının önü', {bak: ON, canlilar: [{tur: 'villager', x: -1.2, z: 5.6, yon: 200, salla: ['@0:kime'], bit: '@1'}, {tur: 'zombie', x: 0.5, z: 5.2, yon: 180, bas: '@1', bit: '@1:ölür'}, {tur: 'zombie', x: 0.5, z: 5.2, yon: 180, bas: '@2', bit: '@2:takar'}],
        ek: [[0, BOS], ['@0:hediye', [['wool', 0, 64, 5, 14], ['wool', 0, 65, 5, 4]]], ['@1', D3('air', 0, 64, 5, 0, 65, 5)]], parcacik: [TOP('@0:hediye', 0.5, 65, 5.2, 12, 0.5, 'cloud'), ...['@1:ölür', '@2:takar'].flatMap((z) => [TOP(z, 0.5, 65, 5, 24, 0.4, 'lava'), TOP(z, 0.5, 65, 5, 16, 0.4, 'cloud')])]}),
      KUTU(1130, 190, 400, 'kimden', 'sari', '@0:üstünde', [['@0:üstünde', '?'], ['@2:isim', 'Sen']]),
      B(0, 1920, 790, 'Kapıda bir hediye!', 150, 'mavi', 8, '@0:üstünde'), B(0, 1920, 790, 'İsim yok. Kimden?', 150, 'pembe', '@0:üstünde', '@1'), KART(360, 800, 1200, 'v.damage(8); // kimden?', 'pembe', '@1', '@2', 82), KART(360, 800, 1200, 'v.damageAs(atan, 8);', 'yesil', '@2', undefined, 86),
    ]}},
    {ad: 'yumruk', gosteri: true, adim: 2, kod: D2, ortam: OY, duzen: 'esit', on: 0.5, art: 1, c: [
      'Önümde zayıf bir iskelet var. Yumruğu isimsiz atıyorum.',
      ['Düştü, ama kimin yaptığı belli değil.', null, 0.2],
      ['Kartı takıyorum. Noktanın solunda yumruğu yiyen durur. Parantezin içinde vuran, sonra kaç can.', null, 0.1],
      ['Bir daha. İşte, adım yazıyor!', null, 0.2],
      ['Vuruş hissedilsin diye itme de ekliyorum. Baktığım yöne, biraz da yukarı.', null, 0.2],
      ['Güle güle iskelet!', null, 0.3],
    ], i: [['@0:yumruğu', 'fare', '3:v.damage'], CAL('@0:atıyorum'), SOH('@1:kimin'), ['@2:kartı', 'degistir', 3, 'damage(10)', 'damageAs(p, 10)'], ['@2:yumruğu', 'fare', '3:v.damageAs'], ['@2:vuran', 'fare', '3:p, 10'], CAL('@3:bir'), SOH('@3:adım'), ['@3:adım', 'isaret', 'sohbet', '@4'], ['@4:itme', 'ekle', 3, '    v.addMotion(p.getLook().x * 0.2, 0.2, p.getLook().z * 0.2);'], ['@4:biraz', 'degistir', 3, '10', '4'], CAL('@4:yukarı+8'), ['@5', 'kutla', 'oyun']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. İsimsiz hasarı atanın adına çevir, altına da itmeyi ekle.',
      'İtme topun yönünde olsun. İki yönü sıfır virgül üçle çarp, yukarısı sıfır virgül on beş.',
      'Çalıştırınca ilk top gider. İkincisini sağ tıkla atarsın, zombi onda düşer.',
    ], i: [['@0:isimsiz', 'fare', '4:v.damage'], ['@0:isimsiz', 'isaret', '4:v.damage(8);', '@1'], GOR('@1:iki'), ['@2:sağ', 'fare', 'panel:tetik/sagtik']]},
    {ad: 'soru', soru: 3, duzen: 'soru', c: ['Şimdi düşün. Bir oyuncunun öldürme görevi var ve zombiyi ateş topuyla indirdi. Ama scriptte isimsiz hasar yazıyor. Görev sayacı artar mı?']},
    // ---- 4: herkese bir kez ----
    {ad: 'bozuk4', bolum: 'Delip geçen top', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'oyun', on: 0.5, art: 0.8, c: [
      'Bu top durmuyor, yolundaki herkesi delip geçiyor. Üç zombi var, üç patlama bekliyorum. Say bakalım!',
      ['Tam on iki oldu! Top yanlarından geçerken her tick aynı zombiyi yeniden buldu.', null, 0.2],
      'Canları bir kez azaldı, çünkü yeni vurulan kısa süre korunur. Ama itme de patlama da üst üste bindi.',
    ], i: [OY_('@0:üç'), CAL('@0:say'), OY_('@1:top'), CAL('@2'), OY_('@2:yeni')]},
    {ad: 'bayram', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Bayramda kapını çalan her çocuğa bir şeker veriyorsun. Ama uyanık Can, her seferinde başka şapkayla geliyor!',
      'Şapkaya bakarsan üç ayrı çocuk sanırsın. Mappet de böyle. Her aramada aynı zombiyi sana yeni bir kutuda verir.',
      'Değişmeyen şey kimlik numarasıdır. Numarayı kâğıda yaz. Kâğıtta varsa, bu sefer şeker yok.',
    ], perde: {gorsel: [
      OYUN(275, 40, 800, 690, 'Kapının önü', {bak: [[0, 0.5, 1.6, 0, -2, 1.6]], canlilar: [{tur: 'player', ad: 'Can', x: 0.5, z: 5.5, yon: 180, salla: ['@0:kapını', '@1:aynı', '@2:kâğıtta']}],
        ek: [[0, BOS], ['@0:uyanık', [['wool', 0, 66, 5, 14]]], ['@0:başka', [['wool', 0, 66, 5, 11]]], ['@0:geliyor', [['wool', 0, 66, 5, 4]]], ['@1:üç', [['wool', 0, 66, 5, 14]]], ['@1:ayrı', [['wool', 0, 66, 5, 11]]], ['@1:sanırsın', [['wool', 0, 66, 5, 4]]], ['@1:aynı', [['wool', 0, 66, 5, 5]]], ['@1:yeni', [['wool', 0, 66, 5, 10]]], ['@2:kâğıtta', [['wool', 0, 66, 5, 1]]]],
        parcacik: [...['@0:uyanık', '@0:başka', '@0:geliyor', '@1:aynı', '@1:yeni', '@2:kâğıtta'].map((z) => TOP(z, 0.5, 66.5, 5, 12, 0.4, 'cloud')), TOP('@2:şeker', 0.5, 66.2, 5, 10, 0.5, 'angryVillager')]}),
      KAGIT(1110, 90, 535, 'Şeker alanlar', [['Kırmızı şapka', '@0:uyanık'], ['Mavi şapka', '@0:başka'], ['Sarı şapka', '@0:geliyor']], 8, undefined, '@2-3'), KAGIT(1110, 90, 535, 'Şeker alanlar', [['Kimlik 4821', '@2:numarayı']], '@2', [[1, '@2:kâğıtta']]),
      ...[['Her çocuğa bir şeker', 'mavi', 8, '@0:uyanık'], ['Üç şapka, üç şeker', 'pembe', '@0:uyanık', '@1:mappet'], ['Her aramada yeni kutu', 'sari', '@1:mappet', '@2'], ['Kimlik hep aynı', 'yesil', '@2', '@2:kâğıtta'], ['Listede var, atla', 'mavi', '@2:kâğıtta']].map(([y, r, an, son]) => B(0, 1920, 800, y, 150, r, an, son)),
    ]}},
    {ad: 'seker', gosteri: true, adim: 4, kod: D4, ortam: OD, duzen: 'esit', on: 0.5, art: 1, c: [
      'Şekeri kodla dağıtalım. Bu döngü dört tur atıyor, her turda çevredeki oyunculara bakıyor.',
      ['Ece dört şeker kaptı, Kaan da dört!', null, 0.3],
      ['Turun cebinde boş bir liste var. Kimliği yazıya çevirip alıyorum. Listede varsa atlıyorum, yoksa ekliyorum.', null, 0.2],
      'indexOf, listedeki sırasını söyler. Bulamazsa eksi bir der. Yani sıfır ya da daha büyükse, listede var.',
      ['Bir daha. Herkese tek şeker!', null, 0.2],
    ], i: [CAL('@0:dört'), SOH('@1:ece'), ['@2:cebinde', 'fare', '19:alan'], ['@2:kimliği', 'ekle', 10, IK + KIMLIK + '\n'], ['@2:listede', 'ekle', 12, IK + 'if (m.alan.indexOf(kim) >= 0) continue;\n'], ['@2:yoksa', 'ekle', 14, IK + 'm.alan.push(kim);'], ['@3', 'fare', '13:indexOf'], ['@3:sıfır', 'fare', '13:>= 0'], CAL('@4:bir'), SOH('@4:herkese'), ['@4:tek', 'kutla', 'oyun']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Topun cebinde vurulanlar adında boş bir liste var. Aynı zombiyi ikinci kez vurmasın.',
      'Kimliğini al, listedeyse atla, değilse ekle ve vur. Sonunda üç zombi, üç patlama!',
    ], i: [GOR('@0:vurulanlar'), ['@0:aynı', 'fare', '11:isabet'], ['@1:kimliğini', 'isaret', '11:isabet(c, m, v, atan);'], OY_('@1:üç')]},
    // ---- 5: dost ----
    {ad: 'forma', bolum: 'Aynı forma', gosteri: true, adim: 5, kod: B5, ortam: O5, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Halı sahada pası kime atarsın? Seninle aynı formayı giyene.',
      'Sahaya bir inek girdi. Ona forma sorulmaz, oyuncu bile değil!',
      'İki kişi de formasız geldiyse? İkisi de boş, yani aynı görünür. Ama bu onları takım arkadaşı yapmaz.',
    ], perde: {gorsel: UCLU([
      ['Aynı forma', 'Dost', 4, {bak: ON, canlilar: [{tur: 'player', x: 1.6, z: 5.5, yon: 180, ad: 'Sen'}, {tur: 'player', x: -0.6, z: 5.5, yon: 180, ad: 'Ece', salla: ['@0:aynı']}], ek: [[0, BOS], ['@0:aynı', [...D3('wool', 1, 63, 5, 1, 63, 5, 11), ...D3('wool', -1, 63, 5, -1, 63, 5, 11), ['wool', 1, 66, 5, 11], ['wool', -1, 66, 5, 11]]]]}],
      ['İnek', 'Ona sorulmaz', '@1', {bak: ON, canlilar: [{tur: 'cow', x: 0.5, z: 5, yon: 150, yol: [['@1', 3, 6.4], ['@1:girdi', 0.5, 5]]}], ek: [[0, BOS]], parcacik: [TOP('@1:sorulmaz', 0.5, 65.8, 4.6, 8, 0.4, 'angryVillager')]}],
      ['Formasız', 'Dost sayılmaz', '@2', {bak: ON, canlilar: [{tur: 'player', x: 1.6, z: 5.5, yon: 180, ad: 'Kaan'}, {tur: 'player', x: -0.6, z: 5.5, yon: 180, ad: 'Ali', salla: ['@2:aynı']}], ek: [[0, BOS]], parcacik: [TOP('@2:yapmaz', 0.5, 66, 5.2, 8, 0.5, 'angryVillager')]}],
    ], 150)}},
    {ad: 'bizden', gosteri: true, adim: 5, kod: D5, ortam: OB, duzen: 'esit', on: 0.5, art: 1, c: [
      'Bu fonksiyon, yanımdaki benimle aynı takımda mı diye bakıyor. Deniyorum.',
      ['Kaan bizden dedi, sonra ineğe gelince durdu. İneğin defteri yok ki.', null, 0.2],
      ['Demek ki ilk soru şu. Oyuncu değilse, bizden de değil.', null, 0.1],
      ['Hata gitti. Ama dur, Kaan da ben de takımsızız! Boş, boşa eşit çıktı.', null, 0.2],
      ['Takımı boş olana da hayır diyorum. Artık kimse kendiliğinden dost sayılmıyor.', null, 0.2],
    ], i: [['@0:aynı', 'fare', '3:getString'], CAL('@0:deniyorum'), SOH('@1:kaan'), ['@1:ineğin', 'fare', '3:v.getStates'], ['@2:oyuncu', 'ekle', 2, '    if (!v.isPlayer()) return false;\n'], CAL('@3'), SOH('@3:kaan'), ['@3:boş', 'fare', '5:==='], ['@4:takımı', 'ekle', 3, '    if (!v.getStates().getString("takim")) return false;'], CAL('@4:artık'), SOH('@4:dost')]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende, bu kez üç fonksiyon da boş. İlki soruya cevap verir, bu bir hedef mi?',
      'Atan ve cansızlar hedef değil. Oyuncu olmayan hedef. Takımı boş ya da seninkinden farklı oyuncu da hedef.',
      'İkincisi ilk hedefi verir. Üçüncüsü patlatır, altı can götürür, ikinci adımdaki gibi iter. Ece ateş hattında, dikkat!',
    ], i: [['@0:ilki', 'isaret', '1:function hedefMi(v, atan)', '@1'], GOR('@1:oyuncu'), ['@2:ikincisi', 'isaret', '6:function carpti(c, m, atan)', '@2:üçüncüsü'], ['@2:üçüncüsü', 'isaret', '11:function isabet(c, m, v, atan)'], OY_('@2:ece')]},
    // ---- 6: kafadan ----
    {ad: 'boy', bolum: 'Kafa nerede?', gosteri: true, adim: 6, kod: B6, ortam: O6, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Kafadan vurmak için kafanın nerede olduğunu bilmek gerek. Sabit bir çizgi çeksek?',
      'Zombide tutar. Ama örümceğin gözü diz hizasında, çizgi üstünden geçip gider.',
      'O yüzden herkese kendi göz boyunu sor. Ayağının yüksekliğine ekle, işte kafası orada.',
    ], perde: {gorsel: [
      OYUN(320, 40, 930, 690, 'Göz hizası', {bak: [[0, 0.5, 1.2, 0, 4, 1.7]], canlilar: [{tur: 'zombie', x: 2.4, z: 5.5, yon: 180, salla: ['@1:zombide']}, {tur: 'spider', x: -1.4, z: 5.5, yon: 180}], ek: [[0, BOS], ['@0:sabit', D3('wool', -5, 65, 8, 6, 65, 8, 14)], ['@2', D3('air', -5, 65, 8, 6, 65, 8)]],
        parcacik: [0, 18, 36, 54, 72, 90].flatMap((k) => [TOP(ZA('@2:kendi', k), 2.4, 65.74, 4.9, 8, 0.12), TOP(ZA('@2:kendi', k), -1.4, 64.65, 4.4, 8, 0.12)])}),
      KUTU(1300, 60, 280, 'zombi', 'yesil', '@1', [['@1:zombide', '1,74']]), KUTU(1300, 400, 280, 'örümcek', 'mor', '@1:ama', [['@1:örümceğin', '0,65']]),
      ...[['Kafa nerede?', 'mavi', 8, '@0:sabit'], ['Sabit çizgi?', 'sari', '@0:sabit', '@1:ama'], ['Örümceği kaçırır', 'pembe', '@1:ama', '@2'], ['Ayak + göz boyu', 'yesil', '@2']].map(([y, r, an, son]) => B(0, 1920, 800, y, 150, r, an, son)),
    ]}},
    {ad: 'celme', gosteri: true, adim: 6, kod: D6, ortam: OC, duzen: 'esit', on: 0.5, art: 1, c: [
      'Aynı ölçüyü tersten deneyelim, ayakla. Top, ayağın en çok yarım blok üstündeyse bu bir çelmedir.',
      ['Çelme az acıtsın, üç can. Değilse yine altı. Çelmeyse ekrana da yazsın.', null, 0.2],
      ['Ayağına nişan alıyorum ve atıyorum.', null, 0.2],
      ['Çelme! Yalnız üç can gitti.', null, 0.2],
    ], i: [['@0:top', 'ekle', 2, '    var ayak = m.y < v.getPosition().y + 0.5;\n'], ['@0:çelmedir', 'fare', '3:m.y'], ['@1:üç', 'degistir', 6, '6', 'ayak ? 3 : 6'], ['@1:ekrana', 'ekle', 6, '    if (ayak) atan.sendActionBar("§e§lÇELME!");'], BAS('@2:nişan', 'bak/0/14'), AT_('@2:atıyorum'), ['@3', 'kutla', 'oyun'], OY_('@3:yalnız')]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. Gözün yeri, ayağın yüksekliği artı göz boyu. Top onun en çok çeyrek blok altındaysa kafadır.',
      'Kafaya on iki, gövdeye altı. Kafaysa atanın ekranına büyük harfle kafadan yazsın.',
      'İki düğmeyle nişanını değiştir, ikisini de dene.',
    ], i: [GOR('@0:gözün'), ['@1:gövdeye', 'fare', '4:6'], GOR('@1:kafaysa'), ['@2:düğmeyle', 'fare', 'panel:bak/0/0'], ['@2:nişanını', 'fare', 'panel:bak/0/7']]},
    // ---- Kendi oyununda ----
    {ad: 'sira7', bolum: 'Kendi oyununda yap', gorev: 7, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi dünyana geç. Üç fonksiyonu geçen dersteki ateş topu scriptine koy, bir zombi çağır ve vur.',
      'Top elinde patlarsa, atanı eleyen satıra bak. Yaptıkça işaretle.',
    ], i: [['@0:üç', 'fare', 'madde-0'], ['@0:zombi', 'fare', 'madde-1'], ['@1:elinde', 'fare', 'madde-2'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kod: C6, ortam: O6, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Her adımda çevrene sor, sonra ayıkla.',
      'Aynı kişi mi diye kutuya değil, kimliğe bak. Hasarın bir sahibi olsun. Delip geçen top da vurduklarını cebinde taşısın.',
    ], perde: {gorsel: OZET([['Çevrene sor, sonra ayıkla', '@0:çevrene'], ['Aynı mı? isSame, getUniqueId', '@1:kimliğe'], ['damageAs hasara sahip verir', '@1:sahibi'], ['Vurulanlar topun cebinde', '@1:delip']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Artık topun dostunu da düşmanını da tanıyor. Eline sağlık! Tek eksiği kaldı, duvarın içinden geçiyor. Sıradaki derste duvarda patlayacak.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos'},
      durum: [
        {kod: 'yakin\\.get\\(0\\) : null', ad: 's1-bos', yer: '~yakin.get(0)'}, {hata: null, kod: 'isSame\\(\\s*\\)', ad: 's1-kimle', yer: '~isSame', yazi: 'Kiminle karşılaştırılacak? v.isSame(atan)'}, {hata: null, kod: 'isLiving\\(', ad: 's1-canli', yer: '~isLiving(', yazi: 'Sorunun tam adı: isLivingBase()'}, {hata: true, kod: '<= *yakin\\.', ad: 's1-tasma', yer: '~<= yakin', yazi: 'Son sıra, sayının bir eksiği: i < yakin.size()'},
        {kod: 'isLivingBase(?!\\s*\\()', ad: 's1-parantez', yer: '~isLivingBase'}, {kod: '\\bv *[=!]==? *atan|atan *[=!]==? *v\\b', ad: 's1-esit', yer: '~atan', yazi: 'İki kutu eşit çıkmaz: v.isSame(atan)'}, {kod: 'if *\\( *v\\.isSame\\(atan\\) *&&[^\\n]*continue', ad: 's1-ve', yer: '~&&'}, {kod: '! *v\\.isSame\\(atan\\)[^\\n]*continue', ad: 's1-ters', yer: '~continue'}, {kod: 'isSame[^\\n]*return null', ad: 's1-erken', yer: '~return null'},
        {neden: '^Zombinin yanındaki', ad: 's1-erken', yer: '~return null'}, {neden: 'Yazan: "Değdi: Oyuncu', ad: 's1-kendin', yer: '~yakin.get(i)', iyi: true}, {neden: '^Top yolda duran eşyaya', ad: 's1-esya', yer: '~isSame', iyi: true}, {neden: 'Yazan: "hiçbir', ad: 's1-vermedi', yer: '~continue', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-sahipsiz'},
      durum: [
        {hata: null, kod: 'damageAs\\(\\s*\\d*\\s*\\)|damageAs\\(\\s*\\d+ *, *atan', ad: 's2-sira', yer: '~damageAs', yazi: 'Vuran, sonra can: v.damageAs(atan, 8)'}, {kod: 'damageAs\\( *v\\b', yok: 'atan\\.damageAs', ad: 's2-kendi', yer: '~damageAs'}, {kod: 'atan\\.damageAs', ad: 's2-solda', yer: '~atan.damageAs'}, {hata: null, kod: 'addMotion\\((?:[^\\n]*[^.\\w])?yon\\.', ad: 's2-yon', yer: '~addMotion', yazi: 'Yön topun kaydında: m.yon.x'}, {hata: null, kod: 'addMotion\\([^\\n]*m\\.yon *[*,)]', ad: 's2-sayi', yer: '~addMotion', yazi: 'Yönün parçası gerekir: m.yon.x ve m.yon.z'},
        {kod: 'v\\.damage\\([\\s\\S]*damageAs\\(', ad: 's2-ikisi', yer: '~v.damage('}, {kod: 'v\\.damage\\(', ad: 's2-sahipsiz', yer: '~v.damage('}, {kod: 'atan\\.addMotion', ad: 's2-atanit', yer: '~atan.addMotion'}, {kod: 'setMotion', ad: 's2-set', yer: '~setMotion'}, {kod: 'damageAs\\(atan, *[1-6](?:\\.\\d+)? *\\)', ad: 's2-az', yer: '~damageAs'}, {kod: 'addMotion\\([^,\\n]*,[^,\\n]*[1-9][^,\\n.]*,', yok: 'addMotion\\([^,\\n]*, *0?\\.', ad: 's2-yukari', yer: '~addMotion'},
        {kod: 'addMotion\\( *m\\.yon\\.z', ad: 's2-capraz', yer: '~addMotion'}, {kod: 'addMotion\\( *-', ad: 's2-geri', yer: '~addMotion'}, {kod: 'addMotion[\\s\\S]*damageAs\\(', neden: 'geri gitti', ad: 's2-sonra', yer: '~addMotion'}, {neden: 'geri gitti', yok: 'addMotion', ad: 's2-itme', yer: '~damageAs', iyi: true}, {neden: 'geri gitti', ad: 's2-zayif', yer: '~addMotion'}, {neden: '^Çapraz[^\\n]* [6-9]\\.', ad: 's2-guclu', yer: '~addMotion'}, {neden: '^Çapraz', ad: 's2-sabit', yer: '~addMotion'}, {hata: null, neden: 'Zamanlanmış işte', ad: 'icerde'},
        {neden: '^Top zombiyi', ad: 's2-yukari', yer: '~addMotion'}, {neden: '^İlk top yalnız', ad: 's2-az', yer: '~damageAs'},
      ],
    },
    3: {soru: ['s3-artar', 's3-dogru', 's3-zirh'], ipucu: ['s3-ipucu']},
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos'},
      durum: [
        {neden: 'patlama oldu', yok: 'vurulan\\.|getUniqueId', ad: 's4-bos', yer: '~isabet(c, m, v'}, {hata: null, kod: 'var vurulan\\b', ad: 's4-genel', yer: '~var vurulan'}, {hata: null, kod: '[^.\\w]vurulan\\.(?:indexOf|push)', ad: 's4-cep', yer: '~(vurulan.', yazi: 'Liste topun kaydında: m.vurulan'}, {kod: 'getUniqueId(?!\\s*\\()', ad: 's4-parantez', yer: '~getUniqueId'}, {kod: 'm\\.vurulan *= *\\[', ad: 's4-bosalt', yer: '~m.vurulan ='}, {kod: 'getEntityId|getName', ad: 's4-tur', yer: '~v.get'}, {kod: '(?:push|indexOf)\\( *v *\\)|var \\w+ *= *v *;', ad: 's4-kutu', yer: '~v'},
        {kod: 'indexOf[^\\n]*(?:return|break)', ad: 's4-cikis', yer: '~indexOf'}, {kod: 'vurulan\\.length', yok: 'indexOf', ad: 's4-dolu', yer: '~.length'}, {neden: 'patlama oldu', kod: 'push\\([\\s\\S]*if *\\([^\\n]*indexOf', ad: 's4-once', yer: '~push'}, {kod: 'indexOf\\([^\\n]*\\) *(?:< *0|===? *-1)[^\\n]*continue', ad: 's4-ters', yer: '~indexOf'}, {kod: 'if *\\( *m\\.vurulan\\.indexOf\\([^\\n]*\\) *\\) *continue', yok: '[<>=]=* *-?\\d+ *\\) *continue', ad: 's4-eksibir', yer: '~indexOf', yazi: 'Listede yoksa -1 gelir. Varsa: >= 0'}, {kod: 'indexOf\\([^\\n]*\\) *(?:>|===?) *0', ad: 's4-sifir', yer: '~indexOf', yazi: 'İlk sıranın numarası 0: >= 0'},
        {neden: 'patlama oldu', kod: 'indexOf', yok: 'push\\(', ad: 's4-yazmadi', yer: '~indexOf', iyi: true}, {neden: 'patlama oldu', kod: 'push\\(', yok: 'indexOf', ad: 's4-sormadi', yer: '~push', iyi: true}, {neden: ' 0 patlama', ad: 's4-vurmadi', yer: '~push', iyi: true}, {neden: 'patlama oldu', ad: 's4-kosulsuz', yer: '~isabet(c, m, v'}, {hata: null, neden: 'Zamanlanmış işte', ad: 'icerde'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos'},
      durum: [
        {kod: 'hedefMi\\(v, atan\\)\\s*\\{\\s*\\}[\\s\\S]*carpti\\(c, m, atan\\)\\s*\\{\\s*\\}[\\s\\S]*isabet\\(c, m, v, atan\\)\\s*\\{\\s*\\}', ad: 's5-bos', yer: '~function hedefMi'}, {kod: 'hedefMi\\(v, atan\\)\\s*\\{\\s*\\}', ad: 's5-hedefbos', yer: '~function hedefMi', iyi: true}, {kod: 'carpti\\(c, m, atan\\)\\s*\\{\\s*\\}', ad: 's5-carptibos', yer: '~function carpti', iyi: true}, {kod: 'isabet\\(c, m, v, atan\\)\\s*\\{\\s*\\}', ad: 's5-isabetbos', yer: '~function isabet', iyi: true},
        {hata: null, kod: 'c\\.getServer', ad: 's5-olay', yer: '~c.getServer', yazi: 'Takım oyuncunun kendi defterinde: v.getStates()'}, {hata: null, neden: 'getString', yok: 'isPlayer\\(\\)', ad: 's5-defter', yer: '~v.getStates', yazi: 'Oyuncu olmayanın defteri yok. Defterden önce: if (!v.isPlayer()) return true;'}, {hata: null, neden: 'Zamanlanmış işte', ad: 'icerde'}, {kod: 'yakin\\.get\\(0\\)', ad: 's5-ilk', yer: '~yakin.get(0)'}, {kod: '! *v\\.isPlayer\\(\\) *\\) *(?:\\{\\s*)?return false', ad: 's5-zombi', yer: '~isPlayer'}, {kod: 'v\\.damage\\(', ad: 's5-sahipsiz', yer: '~v.damage('},
        {neden: '^Ece aynı takımda', kod: 'takim *===? *(?!"")', ad: 's5-ters', yer: '~takim ==='}, {neden: '^Ece aynı takımda', ad: 's5-takim', yer: '~function hedefMi', iyi: true}, {neden: '^Ece kırmızı', ad: 's5-herkes', yer: '~isPlayer'}, {neden: '^İkinizin de', yok: 'isSame', ad: 's5-atan', yer: '~isLivingBase'}, {neden: '^İkinizin de', ad: 's5-bostakim', yer: '~!== atan', iyi: true}, {neden: '^Zombinin canı yalnız', ad: 's5-az', yer: '~damageAs'}, {neden: '^Zombi hasar almadı', yok: 'damageAs', ad: 's5-hasar', yer: '~patla(c, m)', iyi: true}, {neden: '^Zombi hasar almadı', yok: 'isLivingBase', ad: 's5-cansiz', yer: '~isSame'},
        {neden: '^Zombi hasar almadı', ad: 's5-vermedi', yer: '~function carpti'}, {neden: '^Top değdiği yerde', ad: 's5-patla', yer: '~function isabet', iyi: true}, {neden: 'savrul|^Çapraz', ad: 's5-itme', yer: '~damageAs', iyi: true},
        {neden: '^Zombi yalnız', ad: 's5-itme', yer: '~damageAs', iyi: true}, {neden: '^Dostun zombinin yanındayken', ad: 's5-otekiler', yer: '~return null'}, {neden: '^Dostun zombinin yanındaydı', ad: 's5-takim', yer: '~function hedefMi', iyi: true}, {neden: '^(?:Yolun|Top) 1\\.\\d blok', ad: 's5-yaricap', yer: '~getEntities'}, {neden: '^Top zombiyi', ad: 's5-yukari', yer: '~addMotion'},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos'},
      durum: [
        {yok: 'm\\.y *[<>]|getEyeHeight\\(\\)[^;\\n]*[<>] *m\\.y', neden: '^Göz hizasından', ad: 's6-bos', yer: '~v.damageAs'}, {hata: null, kod: 'v\\.sendActionBar', ad: 's6-kime', yer: '~sendActionBar', yazi: 'Yazıyı atan görecek: atan.sendActionBar(...)'}, {neden: '^Göz hizasından', kod: 'damageAs\\([\\s\\S]*damageAs\\(', ad: 's6-iki', yer: '~if (kafa) v.damageAs'}, {kod: 'v\\.getHeight', ad: 's6-boy', yer: '~getHeight'}, {kod: 'v\\.getPosition\\(\\) *\\+', ad: 's6-y', yer: '~getPosition() +'}, {neden: '^Göz hizasından', kod: 'm\\.y *<|\\? *6 *: *12', ad: 's6-ters', yer: '~kafa'}, {neden: '^Gövdeye değen', kod: 'v\\.getEyeHeight', yok: 'v\\.getPosition\\(\\)\\.y', ad: 's6-ayak', yer: '~v.getEyeHeight'},
        {neden: '^Gövdeye değen top 0', ad: 's6-govde', yer: '~12', iyi: true}, {neden: '^Gövdeye değen', yok: '\\? *12', ad: 's6-hep', yer: '~12'}, {neden: '^Gövdeye değen', ad: 's6-goz', yer: '~var kafa'}, {neden: '^Göz hizasından', yok: '- *0?\\.25', ad: 's6-ceyrek', yer: '~getEyeHeight'}, {neden: '^Göz hizasından', ad: 's6-hasar', yer: '~damageAs', iyi: true}, {neden: '^Örümce', ad: 's6-sabit', yer: '~var kafa'}, {neden: '^Kafadan vuruldu', ad: 's6-yazi', yer: '~addMotion', iyi: true}, {neden: '^Gövdeye değdi', ad: 's6-hepyazi', yer: '~sendActionBar', iyi: true}, {hata: null, neden: 'Zamanlanmış işte', ad: 'icerde'},
      ],
    },
    7: {dogru: ['s7-dogru']},
  },
  tepki: {
    'icerde': {c: ['Top havadayken bir satır hata verdi. Kırmızı yazıda hangi satır olduğu yazıyor, oraya bak.'], i: [GOR('@0:kırmızı')]},
    'dokun-dogru': {c: ['Evet! Listede başta sen varsın. Bu satır orada eve dönüyor, sıradakilere hiç bakmıyor. Atlamak için continue yazılır.'], i: [['@0:bu', 'isaret', '10:return null;', '@0:atlamak'], ['@0:atlamak', 'etiket', '10:return null;', 'continue;', 'yesil']]},
    'dokun-yakin': {c: ['Yaklaştın, bu satır işini doğru yapıyor. Hangi satır, daha zombiye bakmadan aramayı bitiriyor?'], i: [['@0:hangi', 'odak', [9, 13]]]},
    'dokun-uzak': {c: ['Orası değil. Döngünün içine bak. Listede sana gelince ne oluyor?'], i: [['@0:döngünün', 'odak', [9, 13]]]},
    // ---- 1. Kime değdi ----
    's1-dogru': {c: ['Seni atladı, kemiği atladı, zombiyi buldu! Topun artık gözü var.'], i: [KUT, SOH('@0:zombiyi')]},
    's1-bos': {c: ['Top yine elinde patladı. İlkini vermek yerine, listeyi baştan sona gez.'], i: YER('@0:ilkini')},
    's1-kimle': {c: ['Kiminle aynı olduğunu soruyorsun? Parantezin içine atanı yaz.'], i: YER('@0:parantezin')},
    's1-canli': {c: ['Canlı mı sorusunun adı biraz daha uzun. Sonuna Base ekle.'].map((x) => [x, x.replace('Base', 'beys')]), i: YER('@0:sonuna')},
    's1-tasma': {c: ['Döngü listenin bir adım dışına taştı. Sıra sıfırdan başlar, o yüzden sayıdan küçükken dönsün.'], i: YER('@0:sayıdan')},
    's1-parantez': {c: ['Soruyu parantezsiz yazınca cevap hep evet çıkar, kemik de canlı sayılır. Sonuna parantezini koy.'], i: YER('@0:sonuna')},
    's1-esit': {c: ['Seni yine tanımadı. Her arama yeni bir kutu verir, iki kutu eşit çıkmaz. Kişiyi isSame ile sor.'], i: YER('@0:kişiyi')},
    's1-ve': {c: ['Hem atan hem cansız olan yok, o yüzden kimse atlanmadı. İkisinden biri yetsin, araya veya koy.'], i: YER('@0:araya')},
    's1-ters': {c: ['Koşul ters dönmüş, aradığını atlıyorsun. Atlanacak olan, atan ya da canlı olmayan.'], i: YER('@0:atlanacak')},
    's1-erken': {c: ['Zombinin yanında bir eşya olunca top onu görmedi. Döngünün içinde boş dönmek aramayı bitirir. Atlamak için continue yaz, boş dönüşü en sona koy.'], i: YER('@0:atlamak')},
    's1-kendin': {c: ['Listeyi geziyorsun, güzel. Ama ilk gelen yine sensin. Atanı da atla.'], i: [SOH('@0:ama'), ...YER('@0:atanı')]},
    's1-esya': {c: ['Top elinden çıktı! Bu kez yerdeki kemiğe takıldı. Canlı olmayanı da atla.'], i: [OY_('@0:yerdeki'), ...YER('@0:canlı')]},
    's1-vermedi': {c: ['Top herkesin içinden geçti, çünkü bulduğunu vermiyor. Atlamadan sonra, kalan varlığı döndür.'], i: YER('@0:kalan')},
    's1-ipucu': {c: ['Selam değneğini hatırla. Döngüyü kur, sıradakini kutuya al, işine yaramıyorsa atla.'], i: [['@0:döngüyü', 'fare', '3:yakin']]},
    's1-ipucu2': {c: ['İki soru veya ile bağlanır. Bu atan mı, yoksa canlı değil mi? Birine evet diyorsan continue.'], i: [['@0:atan', 'fare', '1:atan']]},
    's1-goster': {gosteri: true, kod: B1, ortam: O1, duzen: 'esit', c: [
      ['Listeyi geziyorum, kimse çıkmazsa boş dönüyor.', null, 0.2], ['Atansa ya da canlı değilse atla. Kalanı ver.', null, 0.2], ['Çalıştırıyorum. Kemiği geçti, zombiyi buldu!', null, 0.3],
    ], i: [['@0:listeyi', 'degistir', 5, 'return yakin.size() > 0 ? yakin.get(0) : null;', DON + '\n    {\n        ' + AL + '\n    }\n\n    return null;'], ['@1:atansa', 'ekle', 7, '\n' + IK + ATLA], ['@1:kalanı', 'ekle', 9, '\n' + IK + 'return v;'], CAL('@2'), SOH('@2:zombiyi')]},
    // ---- 2. Hasarın sahibi ----
    's2-dogru': {c: ['Hasar senin adına, itme topun yönünde! İkinci topu da atıyorum.', ['İşte, zombiyi kimin indirdiği yazıyor.', null, 0.4]], i: [KUT, AT_('@0:ikinci'), SOH('@1:kimin')]},
    's2-sahipsiz': {c: ['Zombi düşüyor, ama hasar hâlâ isimsiz. İsim kartını takan emre çevir, içine atanı koy.'], i: [SOH('@0'), ...YER('@0:isim')]},
    's2-sira': {c: ['Bu emir iki şey ister, sırası da önemli. Vuran kişi, sonra kaç can.'], i: YER('@0')},
    's2-kendi': {c: ['Zombi kendi kendini vurmuş görünüyor! Parantezin içine zombiyi değil, atanı koy.'], i: [SOH('@0'), ...YER('@0:parantezin')]},
    's2-solda': {c: ['Yerleri karışmış, topun hasarı sana geliyor. Noktanın solunda hasarı yiyen durur, vuran parantezin içinde.'], i: YER('@0:noktanın')},
    's2-yon': {c: ['Yön adında tek başına bir kutu yok. Yön, topun kaydında duruyor. Başına topu yaz.'], i: YER('@0:başına')},
    's2-sayi': {c: ['Yönün kendisi sayı değil, içinde üç sayı var. İtme için ikisini ayrı ayrı al.'], i: YER('@0:ikisini')},
    's2-ikisi': {c: ['İki hasar üst üste bindi. Zombiyi önce isimsiz olan yaraladı, korunduğu için ötekisi sayılmadı. İsimsiz satırı sil.'], i: YER('@0:isimsiz#2')},
    's2-atanit': {c: ['İtme sana uygulandı, geriye giden sen oldun. Vurulan varlığı it.'], i: YER('@0:vurulan')},
    's2-set': {c: ['Bu emir eski hareketi siliyor, hasarın savurması da gitti. Üstüne ekleyen emri kullan.'], i: YER('@0:üstüne')},
    's2-az': {c: ['Hasar senin adına, ama az geldi. İki topta düşmedi. Sekiz yap.'], i: YER('@0:sekiz')},
    's2-yukari': {c: ['Zombi roket gibi havalandı, ikinci top altından geçti. Yukarı itme küçük olsun, sıfır virgül on beş.'], i: YER('@0:yukarı')},
    's2-capraz': {c: ['İki yönün yeri değişmiş, zombi yana kayıyor. Sırası şöyle, sağ sol, yukarı, ileri geri.'], i: YER('@0:sırası')},
    's2-geri': {c: ['Zombi sana doğru geldi. Eksi işaretini kaldır, topun gittiği yöne savrulsun.'], i: YER('@0:eksi')},
    's2-sonra': {c: ['İtme hasardan önce gelince bir kısmı kayboluyor. Hasarı üste, itmeyi altına al.'], i: YER('@0:hasarı')},
    's2-itme': {c: ['Hasar artık senin adına! Zombi az geriledi, bu hasarın kendi savurması. Altına itmeyi de ekle.'], i: [OY_('@0:zombi'), ...YER('@0:altına')]},
    's2-zayif': {c: ['İtme var, ama zor hissediliyor. Yönü sıfır virgül üçle çarp.'], i: YER('@0:yönü')},
    's2-guclu': {c: ['Çapraz atınca zombi çok uzağa uçtu. Yönü sıfır virgül üçle çarp, yumuşasın.'], i: YER('@0:yönü')},
    's2-sabit': {c: ['Düz atınca oldu, çapraz atınca zombi hâlâ düz gidiyor. Sabit sayı yerine topun yönünü kullan.'], i: YER('@0:sabit')},
    's2-ipucu': {c: ['Yumruktaki satırı hatırla. Vuran kişi bu kez atan, can da sekiz.'], i: [['@0:atan', 'fare', '1:atan']]},
    's2-ipucu2': {c: ['İtme emri üç sayı ister. Topun iki yönü sıfır virgül üçle çarpılır, ortadaki yukarısıdır.'], i: [GOR('@0:topun')]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, duzen: 'esit', c: [
      ['Hasara atanın adını yazıyorum.', null, 0.2], ['Altına itme. Topun yönünde, biraz da yukarı.', null, 0.2], ['Bir top. Şimdi bir daha.', null, 0.2], ['Düştü, adım da yazıldı!', null, 0.3],
    ], i: [['@0:atanın', 'degistir', 4, 'damage(8)', 'damageAs(atan, 8)'], ['@1:itme', 'ekle', 4, '    ' + IT], CAL('@2'), AT_('@2:daha'), SOH('@3:adım')]},
    // ---- 3. Neden damageAs ----
    's3-dogru': {c: ['Evet! Görev, ölümün arkasındaki isme bakar. İsim yoksa sayaç yerinde kalır.']},
    's3-artar': {c: ['Zombi öldü, bu doğru. Ama kapıdaki hediyeyi düşün, üstünde isim yoktu. Görev kime sayacak?']},
    's3-zirh': {c: ['Tam tersi, isimsiz hasar zırha hiç bakmaz. Asıl soru şu, bu ölümün sahibi kim?']},
    's3-ipucu': {c: ['Yumruk atınca sohbette ne yazmıştı? Kimin yaptığı belli mi?']},
    // ---- 4. Herkese bir kez ----
    's4-dogru': {c: ['Üç zombi, üç patlama! Her top kendi listesini cebinde taşıyor.'], i: [KUT]},
    's4-bos': {c: ['Yine on iki patlama. Vurmadan önce sor, bu zombi listede var mı?'], i: YER('@0:vurmadan')},
    's4-genel': {c: ['Listeyi en tepeye koyunca bütün toplar onu paylaşır, ikinci top kimseye vurmaz. Her topun kendi cebindeki listeyi kullan.'], i: YER('@0')},
    's4-cep': {c: ['Bu adda bir kutu yok. Liste topun cebinde, başına topu yaz.'], i: YER('@0:başına')},
    's4-parantez': {c: ['Kimliği sormadın, sorunun kendisini aldın. Bütün zombilerde aynı çıkar. Sonuna parantezini koy.'], i: YER('@0:sonuna')},
    's4-bosalt': {c: ['Listeyi her adımda boşaltıyorsun, top kimi vurduğunu unutuyor. O satırı sil, liste zaten boş doğuyor.'], i: YER('@0:o')},
    's4-tur': {c: ['Üç zombinin de türü ve adı aynı, top hepsini tek kişi sandı. Her birinde farklı olan kimlik numarasını al.'], i: YER('@0:her')},
    's4-kutu': {c: ['Listeye kutuyu koydun. Sonraki adımda aynı zombi yeni bir kutuda gelir, liste onu tanımaz. Kimlik numarasını yaz.'], i: YER('@0:kimlik')},
    's4-cikis': {c: ['Vurduğunu görünce aramayı bitiriyorsun, yanındaki zombi kaçıyor. Yalnız onu atla, continue yaz.'], i: YER('@0:yalnız')},
    's4-dolu': {c: ['Listede biri varsa herkesi atlıyorsun, tek zombi vuruldu. Doluluğa değil, bu zombi içinde mi diye bak.'], i: YER('@0:doluluğa')},
    's4-once': {c: ['Listeye yazıp sonra soruyorsun, cevap hep var çıkıyor. İlk işin sormak olsun, sonra yaz.'], i: YER('@0:ilk')},
    's4-ters': {c: ['Koşul ters, listede olmayanı atlıyorsun. Atlanacak olan, listede bulunan.'], i: YER('@0:atlanacak')},
    's4-eksibir': {c: ['Listede yoksa cevap eksi bir. Bilgisayar onu da evet sayar. Sıfırdan küçük değilse atla.'], i: YER('@0:sıfırdan')},
    's4-sifir': {c: ['Listede ilk sıranın numarası sıfırdır. Koşulun bir kısmını kaçırıyor. Sıfır ve üstü, hepsi listede var demek.'], i: YER('@0:sıfır')},
    's4-yazmadi': {c: ['Listeye bakıyorsun, ama içi hep boş. Vurduğunun kimliğini listeye ekle.'], i: YER('@0:vurduğunun')},
    's4-sormadi': {c: ['Listeye yazıyorsun, güzel. Ama kimse o listeye bakmıyor. Vurmadan önce, listede var mı diye sor.'], i: YER('@0:vurmadan')},
    's4-vurmadi': {c: ['Liste doluyor, ama hiç patlama yok. Vuruş satırı silinmiş, onu en alta geri koy.'], i: YER('@0:onu')},
    's4-kosulsuz': {c: ['Listeyi doğru tutuyorsun, ama vuruş koşula bağlı değil. Listede varsa vuruşa hiç gelmesin.'], i: YER('@0:vuruş')},
    's4-ipucu': {c: ['Şeker listesiyle aynı üç satır. Kimliği al, listedeyse atla, değilse ekle.'], i: [['@0:kimliği', 'fare', '7:var v']]},
    's4-ipucu2': {c: ['Üçü de vuruş satırının üstüne gelir. Liste topun cebinde, yani başında m ve nokta var.'].map((x) => [x, x.replace(' m ', ' me ')]), i: [['@0:vuruş', 'fare', '11:isabet']]},
    's4-goster': {gosteri: true, kod: B4, ortam: O4, duzen: 'esit', c: [
      ['Kimliğini alıyorum. Listede varsa atla.', null, 0.2], ['Yoksa listeye ekle, sonra vur.', null, 0.2], ['Sayalım. Bir, iki, üç!', null, 0.3],
    ], i: [['@0:kimliğini', 'ekle', 10, IK + KIMLIK + '\n'], ['@0:listede', 'ekle', 12, IK + VARSA + '\n'], ['@1:listeye', 'ekle', 14, IK + EKLE], CAL('@2'), OY_('@2:bir')]},
    // ---- 5. Dost ----
    's5-dogru': {c: ['Ece kımıldamadı bile, zombi savruldu! Kural tek yerde, bütün toplar ona uyar.'], i: [KUT, ['@0:kural', 'fare', '1:hedefMi']]},
    's5-bos': {c: ['Üç fonksiyon da boş, top kimseyi görmüyor. İlkiyle başla. Atansa ya da cansızsa, hedef değil.'], i: YER('@0:ilkiyle')},
    's5-hedefbos': {c: ['Arama hazır, ama kimin hedef olduğunu söyleyen yok. İlk fonksiyonu doldur.'], i: YER('@0:ilk')},
    's5-carptibos': {c: ['Hedef kuralın hazır. Şimdi ikinci fonksiyon. Listeyi gez, kuralın evet dediği ilk varlığı ver.'], i: YER('@0:ikinci')},
    's5-isabetbos': {c: ['Top hedefini buluyor, ama değince bir şey olmuyor. Üçüncü fonksiyonda patlat, hasar ver, it.'], i: YER('@0:üçüncü')},
    's5-olay': {c: ['Bu fonksiyona olay gelmiyor, gerek de yok. Takım, oyuncunun kendi defterinde yazıyor.'], i: YER('@0:takım')},
    's5-defter': {c: ['Zombiye gelince durdu. Zombinin defteri yok. Deftere bakmadan önce oyuncu mu diye sor.'], i: YER('@0:deftere')},
    's5-ilk': {c: ['Yine listenin ilkini veriyorsun, o da sensin. Listeyi gez, her birini kurala sor.'], i: YER('@0:listeyi')},
    's5-zombi': {c: ['Zombi oyuncu değil, onu hedef dışı bıraktın. Oyuncu olmayan her canlı hedeftir, cevabı evet yap.'], i: YER('@0:cevabı')},
    's5-sahipsiz': {c: ['Hasar isimsiz kalmış. Atanın adını taşıyan emri kullan, zombi de biraz savrulur.'], i: YER('@0:atanın')},
    's5-ters': {c: ['Ece dostun, ama top ona vurdu. Koşul ters. Takımı seninkiyle aynı değilse hedeftir.'], i: [OY_('@0'), ...YER('@0:takımı')]},
    's5-takim': {c: ['Top Ece\'ye değdi! Oyuncuysa takımını oku, seninkiyle aynıysa hedef sayma.'], i: [OY_('@0'), ...YER('@0:oyuncuysa')]},
    's5-herkes': {c: ['Ece artık güvende. Ama karşı takımdan biri gelse ona da dokunmuyor. Takımı farklıysa evet de.'], i: YER('@0:takımı')},
    's5-atan': {c: ['Ece güvende, ama sen değilsin. Takımın olmasa top seni vururdu. Atanı en başta ele.'], i: YER('@0:atanı')},
    's5-bostakim': {c: ['Çok az kaldı! İki oyuncunun da takımı yoksa, boş boşa eşit çıkıyor. Takımı boş olan da hedef sayılsın.'], i: YER('@0:takımı')},
    's5-az': {c: ['Zombi yaralandı, ama hasar altı değil. Sayıyı görevdeki gibi yap.'], i: YER('@0:sayıyı')},
    's5-hasar': {c: ['Top doğru yere değdi, ama can götürmedi. Atanın adına altı hasar ver.'], i: YER('@0:atanın')},
    's5-cansiz': {c: ['Yerdeki bir eşya topu durdurdu. Canlı olmayan da hedef değildir, ilk satıra ekle.'], i: YER('@0:canlı')},
    's5-vermedi': {c: ['Top zombiyi görmeden geçti. İki fonksiyon da cevabını döndürüyor mu, bir bak.'], i: YER('@0:iki')},
    's5-patla': {c: ['Vuruş çalışıyor, ama sessiz sedasız. Üçüncü fonksiyonun başına patlamayı koy.'], i: YER('@0:üçüncü')},
    's5-itme': {c: ['Hasar tamam! Kalan tek şey itme. Onu da ikinci adımdaki gibi, topun yönünde ver.'], i: YER('@0:onu')},
    's5-otekiler': {c: ['Dostunu geçti, ama yanındaki zombiyi de geçti. İlki hedef değilse sıradakine bak. Boş dönüş, döngünün altına gelsin.'], i: YER('@0:boş')},
    's5-yaricap': {c: ['Top, zombiye doğru uzaklıkta değmiyor. Yakın saymak için bir buçuk blok yaz, ne eksik ne fazla.'], i: YER('@0:bir')},
    's5-yukari': {c: ['Zombi roket gibi havalandı. Yukarı itme küçük olsun, sıfır virgül on beş.'], i: YER('@0:yukarı')},
    's5-ipucu': {c: ['İlk fonksiyonda sırayla sor. Atan ya da cansız mı, hayır. Oyuncu değil mi, evet. En sonda takıma bak.'], i: [['@0:ilk', 'fare', '1:hedefMi']]},
    's5-ipucu2': {c: ['Öteki ikisini zaten yazdın. Birinci adımdaki döngü, ikinci adımdaki hasar ve itme. Döngüde yalnız kuralı çağır.'], i: [['@0:döngü', 'fare', '6:carpti'], ['@0:hasar', 'fare', '11:isabet'], ['@0:kuralı', 'fare', '1:hedefMi']]},
    's5-goster': {gosteri: true, kod: B5, ortam: O5, duzen: 'esit', c: [
      ['Atan ve cansız hedef değil. Oyuncu olmayan hedef.', null, 0.2], ['Takımı boşsa ya da benimkinden farklıysa, o da hedef.', null, 0.3], ['İkincisi kuralın evet dediği ilk varlığı veriyor.', null, 0.3], ['Üçüncüsü patlatıyor, vuruyor, itiyor.', null, 0.3], ['Atıyorum. Ece yerinde, zombi uçtu!', null, 0.3],
    ], i: [['@0:atan', 'yaz', 3, '    ' + H1], ['@0:oyuncu', 'ekle', 3, '    ' + H2], ['@1:takımı', 'ekle', 4, '\n    ' + H3], ['@1:farklıysa', 'ekle', 6, '\n    ' + H4], ['@2:ikincisi', 'yaz', 13, '    ' + CARP5[0]], ['@2:kuralın', 'ekle', 13, IC(CARP5.slice(1)).join('\n')], ['@3:patlatıyor', 'yaz', 25, '    ' + PT], ['@3:vuruyor', 'ekle', 25, IC([DA(6), IT]).join('\n')], CAL('@4'), OY_('@4:ece'), ['@4:uçtu', 'kutla', 'oyun']]},
    // ---- 6. Kafadan ----
    's6-dogru': {c: ['Kafadan! Şimdi gövdesine atıyorum.', ['Altı. Her varlığın kendi gözüne bakıyorsun, örümcekte bile tutar.', null, 0.4]], i: [KUT, BAS('@0:şimdi', 'bak/0/7'), AT_('@0:atıyorum'), OY_('@1')]},
    's6-bos': {c: ['Göze de gelse altı can gidiyor. En üste soruyu koy, top göz hizasında mı?'], i: YER('@0:en')},
    's6-kime': {c: ['Ekrana yazma işi oyuncunundur, zombi yapamaz. Yazıyı görecek olan atan.'], i: YER('@0:yazıyı')},
    's6-iki': {c: ['Ek hasar kayboldu. Yeni vurulan kısa süre korunur, ikinci hasar sayılmaz. Tek seferde ver, kafaysa on iki, değilse altı.'], i: YER('@0:tek')},
    's6-boy': {c: ['Bu, varlığın bütün boyu. Bize gözünün yüksekliği lazım, göz boyunu soran emri kullan.'], i: YER('@0:göz')},
    's6-y': {c: ['Yerin tamamını topladın, içinde üç sayı var. Yalnız yüksekliğini al, sonuna nokta y yaz.'].map((x) => [x, x.replace('nokta y ', 'nokta ye ')]), i: YER('@0:yalnız')},
    's6-ters': {c: ['Ters oldu, kafa az, gövde çok acıtıyor. Top göz hizasının üstündeyse kafa, kafaysa on iki.'], i: YER('@0:top')},
    's6-ayak': {c: ['Gövde de kafa sayıldı. Göz boyu ayaktan ölçülür, yerin dibinden değil. Ayağının yüksekliğini de ekle.'], i: YER('@0:ayağının')},
    's6-govde': {c: ['Kafa on iki, harika. Ama gövdeye değince hiç can gitmiyor. Orada da altı ver.'], i: YER('@0:orada')},
    's6-hep': {c: ['Soruyu sordun, ama cevabına bakmıyorsun. Her vuruş on iki. Kafaysa on iki, değilse altı olsun.'], i: YER('@0:kafaysa')},
    's6-goz': {c: ['Gövdeye değen top da kafa sayıldı, çizgi çok aşağıda. Ayağının yüksekliğine göz boyunu ekle.'], i: YER('@0:ayağının')},
    's6-ceyrek': {c: ['Çok yaklaştın. Top gözün biraz altından geçti, yine de kafadır. Çizgiyi çeyrek blok aşağı al.'], i: YER('@0:çizgiyi')},
    's6-hasar': {c: ['Kafayı buldun, ama hasar hep altı. Kafaysa on iki ver.'], i: YER('@0:kafaysa')},
    's6-sabit': {c: ['Zombide oldu, örümcekte olmadı. Onun gözü çok alçakta. Yüksekliği vurulan varlığın kendisine sor.'], i: YER('@0:yüksekliği')},
    's6-yazi': {c: ['On iki can gitti! Ama atanın haberi yok. Kafaysa ekranına kafadan yaz.'], i: [...YER('@0:kafaysa'), GOR('@0:ekranına')]},
    's6-hepyazi': {c: ['Gövdeye değince de kafadan yazıyor. Yazıyı koşula bağla, yalnız kafaysa çıksın.'], i: YER('@0:yazıyı')},
    's6-ipucu': {c: ['Çelmedeki satırı hatırla. Bu kez büyüktür, ayağın yüksekliği artı göz boyu, eksi çeyrek.'], i: [['@0:ayağın', 'fare', '3:patla']]},
    's6-ipucu2': {c: ['Hasarı tek satırda seç. Kafa mı, soru işareti, on iki, iki nokta, altı.'], i: [['@0:hasarı', 'fare', '4:v.damageAs']]},
    's6-goster': {gosteri: true, kod: B6, ortam: O6, duzen: 'esit', c: [
      ['En üste soru. Top, gözünün çeyrek blok altından yukarıda mı?', null, 0.2], ['Kafaysa on iki, değilse altı.', null, 0.2], ['Kafa değilse burada bitir. Kafaysa yaz, bir de ses çal.', null, 0.3], ['Göze atıyorum. Kafadan!', null, 0.3],
    ], i: [['@0:soru', 'ekle', 2, '    ' + KAFA + '\n'], ['@1:kafaysa', 'degistir', 6, 'atan, 6', 'atan, kafa ? 12 : 6'], ['@2:kafa', 'ekle', 7, '\n    if (!kafa) return;'], ['@2:kafaysa', 'ekle', 9, '\n    ' + KY + '\n    ' + KS], CAL('@3'), ['@3:kafadan', 'kutla', 'oyun']]},
    's7-dogru': {c: ['Bu top artık senin dünyanda da uçuyor. Harikasın!'], i: [['@0', 'kutla', 'gorev']]},
  },
  dene: {
    1: [
      ['s1-bos', B1], ['s1-kimle', K1(CARP([AL, '', ATLA.replace('(atan)', '()'), '', 'return v;']))], ['s1-canli', K1(CARP([AL, '', ATLA.replace('LivingBase', 'Living'), '', 'return v;']))], ['s1-tasma', K1(CARP([AL, '', ATLA, '', 'return v;'], {don: DON.replace('<', '<=')}))], ['s1-parantez', K1(CARP([AL, '', ATLA.replace('Base()', 'Base'), '', 'return v;']))], ['s1-esit', K1(CARP([AL, '', ATLA.replace('v.isSame(atan)', 'v === atan'), '', 'return v;']))],
      ['s1-ve', K1(CARP([AL, '', ATLA.replace('||', '&&'), '', 'return v;']))], ['s1-ters', K1(CARP([AL, '', 'if (!v.isSame(atan) && v.isLivingBase()) continue;', '', 'return v;']))], ['s1-erken', K1(CARP([AL, '', ATLA.replace('continue', 'return null'), '', 'return v;']))], ['s1-kendin', K1(CARP([AL, '', 'if (!v.isLivingBase()) continue;', '', 'return v;']))], ['s1-esya', K1(CARP([AL, '', 'if (v.isSame(atan)) continue;', '', 'return v;']))], ['s1-vermedi', K1(CARP([AL, '', ATLA]))], ['s1-ipucu', IPU], ['s1-ipucu2', IPU],
      ['s1-dogru', K1(CARP([AL, '', 'if (!v.isSame(atan) && v.isLivingBase()) return v;']))],
    ],
    2: [
      ['s2-sahipsiz', B2], ['s2-sira', K2(PT, 'v.damageAs(8, atan);', IT)], ['s2-kendi', K2(PT, 'v.damageAs(v, 8);', IT)], ['s2-solda', K2(PT, 'atan.damageAs(v, 8);', IT)], ['s2-yon', K2(PT, DA(8), 'v.addMotion(yon.x * 0.3, 0.15, yon.z * 0.3);')], ['s2-sayi', K2(PT, DA(8), 'v.addMotion(m.yon * 0.3, 0.15, m.yon * 0.3);')], ['s2-ikisi', K2(PT, 'v.damage(8);', DA(8), IT)], ['s2-atanit', K2(PT, DA(8), IT.replace('v.', 'atan.'))], ['s2-set', K2(PT, DA(8), IT.replace('add', 'set'))], ['s2-az', K2(PT, DA(3), IT)],
      ['s2-yukari', K2(PT, DA(8), IT.replace('0.15', '1'))], ['s2-capraz', K2(PT, DA(8), 'v.addMotion(m.yon.z * 0.3, 0.15, m.yon.x * 0.3);')], ['s2-geri', K2(PT, DA(8), 'v.addMotion(-m.yon.x * 0.3, 0.15, -m.yon.z * 0.3);')], ['s2-sonra', K2(PT, IT, DA(8))], ['s2-itme', K2(PT, DA(8))], ['s2-zayif', K2(PT, DA(8), IT.replaceAll('0.3', '0.03'))], ['s2-guclu', K2(PT, DA(8), IT.replaceAll(' * 0.3', ''))], ['s2-sabit', K2(PT, DA(8), 'v.addMotion(0, 0.15, 0.3);')], ['icerde', K2(PT, DA(8), IT.replaceAll('m.yon', 'top.yon'))], ['s2-ipucu', IPU], ['s2-ipucu2', IPU],
      ['s2-dogru', K2(DA(8), IT, PT)],
    ],
    3: [['s3-artar', 0], ['s3-zirh', 2], ['s3-ipucu', IPU], ['s3-dogru', 1]],
    4: [
      ['s4-bos', B4], ['s4-genel', ['var vurulan = [];', '', ...K4(KIMLIK, '', VARSA.replace('m.', ''), '', EKLE.replace('m.', ''), VUR)]], ['s4-cep', K4(KIMLIK, '', VARSA.replace('m.', ''), '', EKLE.replace('m.', ''), VUR)], ['s4-parantez', K4('var kim = String(v.getUniqueId);', '', VARSA, '', EKLE, VUR)], ['s4-bosalt', K4('m.vurulan = [];', '', KIMLIK, '', VARSA, '', EKLE, VUR)], ['s4-tur', K4('var kim = v.getEntityId();', '', VARSA, '', EKLE, VUR)], ['s4-kutu', K4('if (m.vurulan.indexOf(v) >= 0) continue;', '', 'm.vurulan.push(v);', VUR)],
      ['s4-cikis', K4(KIMLIK, '', VARSA.replace('continue', 'return'), '', EKLE, VUR)], ['s4-dolu', K4(KIMLIK, '', 'if (m.vurulan.length) continue;', '', EKLE, VUR)], ['s4-once', K4(KIMLIK, '', EKLE, VARSA, '', VUR)], ['s4-ters', K4(KIMLIK, '', VARSA.replace('>= 0', '< 0'), '', EKLE, VUR)], ['s4-eksibir', K4(KIMLIK, '', VARSA.replace(' >= 0', ''), '', EKLE, VUR)], ['s4-sifir', K4(KIMLIK, '', VARSA.replace('>= 0', '> 0'), '', EKLE, VUR)], ['s4-yazmadi', K4(KIMLIK, '', VARSA, '', VUR)], ['s4-sormadi', K4(KIMLIK, '', EKLE, VUR)], ['s4-vurmadi', K4(KIMLIK, '', VARSA, '', EKLE)], ['s4-kosulsuz', K4(KIMLIK, '', 'if (m.vurulan.indexOf(kim) < 0) m.vurulan.push(kim);', VUR)], ['icerde', K4(KIMLIK, '', VARSA.replace('m.', 'top.'), '', EKLE, VUR)], ['s4-ipucu', IPU], ['s4-ipucu2', IPU],
      ['s4-dogru', K4(KIMLIK, '', ...BL('if (m.vurulan.indexOf(kim) < 0)', EKLE, VUR))],
    ],
    5: [
      ['s5-bos', B5], ['s5-hedefbos', K5([''])], ['s5-carptibos', K5(HEDEF, [''], [''])], ['s5-isabetbos', K5(HEDEF, CARP5, [''])], ['s5-olay', K5([H1, H2, '', H3.replace('v.', 'c.getServer().'), '', H4])], ['s5-defter', K5([H1, '', H3, '', H4])], ['s5-ilk', K5(HEDEF, [YAKIN, '', 'return yakin.get(0);'])], ['s5-zombi', K5([H1, H2.replace('true', 'false'), '', H3, '', H4])], ['s5-sahipsiz', K5(HEDEF, CARP5, [PT, 'v.damage(6);', IT])], ['s5-ters', K5([H1, H2, '', H3, '', H4.replace('!==', '===')])], ['s5-takim', K5([H1, '', 'return true;'])],
      ['s5-herkes', K5([H1, H2, '', 'return false;'])], ['s5-atan', K5([H1.replace('v.isSame(atan) || ', ''), H2, '', H3, '', H4])], ['s5-bostakim', K5([H1, H2, '', H3, '', H4.replace('!takim || ', '')])], ['s5-az', K5(HEDEF, CARP5, [PT, DA(3), IT])], ['s5-hasar', K5(HEDEF, CARP5, [PT, IT])], ['s5-cansiz', K5([H1.replace(' || !v.isLivingBase()', ''), H2, '', H3, '', H4])], ['s5-vermedi', K5(HEDEF, [YAKIN, '', ...BL(DON, 'if (hedefMi(yakin.get(i), atan)) yakin.get(i);'), '', 'return null;'])], ['s5-patla', K5(HEDEF, CARP5, [DA(6), IT])], ['s5-itme', K5(HEDEF, CARP5, [PT, DA(6)])], ['icerde', K5(HEDEF, CARP5, [PT, DA(6), IT.replaceAll('m.yon', 'top.yon')])], ['s5-otekiler', K5(HEDEF, [YAKIN, '', DON, '{', '    if (hedefMi(yakin.get(i), atan)) return yakin.get(i);', '    return null;', '}', '', 'return null;'])], ['s5-yaricap', K5(HEDEF, CARP5.map((x) => x.replace('1.5)', '2.5)')))], ['s5-yukari', K5(HEDEF, CARP5, [PT, DA(6), IT.replace('0.15', '0.6')])], ['s5-ipucu', IPU], ['s5-ipucu2', IPU],
      ['s5-dogru', K5([H1, H2, '', 'var a = v.getStates().getString("takim"),', '    b = atan.getStates().getString("takim");', '', 'return a === "" || a !== b;'])],
    ],
    6: [
      ['s6-bos', B6], ['s6-kime', K6(KAFA, '', PT, KD, IT, '', 'if (kafa) ' + KY.replace('atan', 'v'))], ['s6-iki', K6(KAFA, '', PT, DA(6), 'if (kafa) ' + DA(6), IT, '', 'if (kafa) ' + KY)], ['s6-boy', K6(KAFA.replace('EyeHeight', 'Height'), '', PT, KD, IT, '', 'if (kafa) ' + KY)], ['s6-y', K6(KAFA.replace('.y + v.get', ' + v.get'), '', PT, KD, IT, '', 'if (kafa) ' + KY)], ['s6-ters', K6(KAFA.replace('>', '<'), '', PT, KD, IT, '', 'if (kafa) ' + KY)], ['s6-ayak', K6('var kafa = m.y > v.getEyeHeight() - 0.25;', '', PT, KD, IT, '', 'if (kafa) ' + KY)], ['s6-govde', K6(KAFA, '', PT, 'if (kafa) ' + DA(12), IT, '', 'if (kafa) ' + KY)],
      ['s6-hep', K6(KAFA, '', PT, DA(12), IT, '', 'if (kafa) ' + KY)], ['s6-goz', K6('var kafa = m.y > v.getPosition().y - 0.25;', '', PT, KD, IT, '', 'if (kafa) ' + KY)], ['s6-ceyrek', K6(KAFA.replace(' - 0.25', ''), '', PT, KD, IT, '', 'if (kafa) ' + KY)], ['s6-hasar', K6(KAFA, '', PT, DA(6), IT, '', 'if (kafa) ' + KY)], ['s6-sabit', K6('var kafa = m.y > 65.4;', '', PT, KD, IT, '', 'if (kafa) ' + KY)], ['s6-yazi', K6(KAFA, '', PT, KD, IT)], ['s6-hepyazi', K6(KAFA, '', PT, KD, IT, KY)], ['icerde', K6(KAFA.replace('m.y', 'top.y'), '', PT, KD, IT)], ['s6-ipucu', IPU], ['s6-ipucu2', IPU],
      ['s6-dogru', K6('var goz = v.getPosition().y + v.getEyeHeight(),', '    kafa = m.y > goz - 0.25;', '', PT, IT, '', ...BL('if (kafa)', DA(12), KY), 'else ' + DA(6))],
    ],
  },
}));
