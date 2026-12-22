// 85. ders: durum ve geçiş. Karışan bayraklar, tek hal, tek geçiş fonksiyonu, giriş ve çıkış işi, kendi çıkışını kuran hal, kilit. Gösterilerin örneği: yaya ışığı. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\bmain\b/g, 'meyn'], [/\btrue\b/g, 'tru'], [/\bfalse\b/g, 'fols']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], DEG = (l, a, b) => l.map((x) => x.replace(a, () => b));
const HZ = ['', '// ---- Hazır parçalar ----', ''];
const CIZ = F('ciz(c, sira)', 'var w = c.getWorld(),', '    cubuk = mappet.createBlockState("minecraft:iron_bars", 0);', '', 'for (var x = -1; x <= 1; x++)', '{', '    for (var y = 0; y < 3; y++)', '    {', '        if (y < sira) w.removeBlock(x, 64 + y, 5);', '        else w.setBlock(cubuk, x, 64 + y, 5);', '    }', '}');
// 1: üç bayrak
const YAZ1 = 'c.send("açık: " + acik + ", açılıyor: " + aciliyor + ", kapanıyor: " + kapaniyor);';
const DAL1 = (basla, sira, is) => ['{', '    ' + basla, '    ciz(c, 1);', `    c.scheduleScript(20, function (c2) { ${is} ciz(c2, ${sira}); });`, '}'];
const K1 = (yaz, sart = 'if (acik || aciliyor)') => ['var acik = false,', '    aciliyor = false,', '    kapaniyor = false;', '', ...F('yazdir(c)', ...[yaz].flat()), '', ...F('main(c)', sart, ...DAL1('kapaniyor = true;', 0, 'kapaniyor = false; acik = false;'), 'else', ...DAL1('aciliyor = true;', 3, 'aciliyor = false; acik = true;'), '', 'yazdir(c);'), ...HZ, ...CIZ];
const B1 = K1(''), C1 = K1(YAZ1);
// Ortak parçalar
const SIRA = 'var SIRA = { kapali: 0, aciliyor: 1, acik: 3, kapaniyor: 1 };', HAL = (ilk = 'kapali') => F('hal(c)', `return c.getServer().getStates().getString("kapi") || "${ilk}";`);
const KOY = 'c.getServer().getStates().setString("kapi", yeni);', HABER = 'c.send("§7Kapı: " + yeni);', CIZDIR = 'ciz(c, SIRA[yeni]);', UC = [KOY, HABER, CIZDIR];
// 4: tek kutu, tek kapı
const ANA4 = ['if (hal(c) === "kapali") gec(c, "aciliyor");', 'else if (hal(c) === "aciliyor") gec(c, "acik");', 'else if (hal(c) === "acik") gec(c, "kapaniyor");', 'else gec(c, "kapali");'];
const K4 = (gec, main = ANA4) => [SIRA, '', ...HAL(), '', ...F('gec(c, yeni)', ...gec), '', ...F('main(c)', ...main), ...HZ, ...CIZ], B4 = K4(['']), C4 = K4(UC);
// 5: giriş ve çıkış işi
const T5 = [SIRA, 'var SONRAKI = { kapali: "aciliyor", aciliyor: "acik", acik: "kapaniyor", kapaniyor: "kapali" };', '', 'var GIRIS = {', '    aciliyor: function (c) { ses(c, "block.piston.extend", 0.7); },', '    acik: function (c) { ses(c, "block.note.chime", 1.4); },', '    kapali: function (c) { ses(c, "block.iron_door.close", 0.6); }', '};', '', 'var CIKIS = {', '    acik: function (c) { c.send("§eKapı iniyor, altından çekil!"); }', '};', ''];
const SES5 = ['', ...F('ses(c, ad, perde)', 'c.getWorld().playSound("minecraft:" + ad, 0.5, 65, 5.5, 1, perde);')], ESKI = 'var eski = hal(c);', CIK5 = 'if (CIKIS[eski]) CIKIS[eski](c);', GIR5 = 'if (GIRIS[yeni]) GIRIS[yeni](c);';
const K5 = (...gec) => [...T5, ...HAL(), '', ...F('gec(c, yeni)', ...gec), '', ...F('main(c)', 'gec(c, SONRAKI[hal(c)]);'), ...HZ, ...CIZ, ...SES5], G5 = (cik, gir) => [ESKI, '', ...(cik ? [cik, ''] : []), ...UC, ...(gir ? ['', gir] : [])], B5 = K5(...G5()), C5 = K5(...G5(CIK5, GIR5));
// 6: süreli haller
const SURE = 'var SURE = { aciliyor: 20, acik: 60, kapaniyor: 20 };', SON6 = 'var SONRAKI = { aciliyor: "acik", acik: "kapaniyor", kapaniyor: "kapali" };', DUR6 = 'if (!SURE[yeni]) return;', KUR6 = 'c.scheduleScript(SURE[yeni], function (c2) { gec(c2, SONRAKI[yeni]); });', ANA6 = 'if (hal(c) === "kapali") gec(c, "aciliyor");';
const GEC6 = (dur = DUR6, kur = KUR6, uc = UC) => [...uc, ...(dur ? ['', dur] : []), ...(kur ? ['', kur] : [])];
const K6 = (gec, main) => [SIRA, SURE, SON6, '', ...HAL(), '', ...F('gec(c, yeni)', ...gec), '', ...F('main(c)', main), ...HZ, ...CIZ], B6 = K6([''], ''), C6 = K6(GEC6(), ANA6);
// 7: kilit
const ANAHTAR = ['', ...F('anahtarVar(p)', 'return p.getMainItem().getItem().getId() === "minecraft:tripwire_hook";')], P7 = ['var p = c.getSubject(),', '    h = hal(c);', ''];
const KILITLI = 'if (!anahtarVar(p)) return p.send("§cKapı kilitli. Anahtarı eline al.");', AC7 = 'gec(c, "aciliyor");', KAPALI = 'gec(c, p.isSneaking() && anahtarVar(p) ? "kilitli" : "aciliyor");';
const DAL7 = (kilit = [KILITLI, '', AC7], kapali = [KAPALI], son = 'else if (h === "kapali")') => [...P7, 'if (h === "kilitli")', '{', ...IC(kilit), '}', son, '{', ...IC(kapali), '}'];
const K7 = (main, ilk = 'kilitli', ust = []) => [SIRA.replace('{ ', '{ kilitli: 0, '), SURE, SON6, ...ust, '', ...HAL(ilk), '', ...F('gec(c, yeni)', ...GEC6()), '', ...F('main(c)', ...main), ...HZ, ...CIZ, ...ANAHTAR];
const B7 = K7(['var p = c.getSubject();', '', ANA6], 'kapali'), C7 = K7(DAL7());
export const KONTROL = {1: [B1, C1], 4: [B4, C4], 5: [B5, C5], 6: [B6, C6], 7: [B7, C7]};
// ---- Gösterilerin örneği: yaya ışığı ----
const LAMBA = F('lamba(c, y, renk)', 'var yun = mappet.createBlockState("minecraft:wool", renk);', '', 'c.getWorld().setBlock(yun, 0, y, 5);'), BOYA = F('boya(c, renk)', 'lamba(c, 66, renk === "kirmizi" ? 14 : 7);', 'lamba(c, 65, renk === "sari" ? 4 : 7);', 'lamba(c, 64, renk === "yesil" ? 5 : 7);');
const IHAL = F('hal(c)', 'return c.getServer().getStates().getString("isik") || "kirmizi";'), IKOY = 'c.getServer().getStates().setString("isik", yeni);', IHAB = 'c.send("§7Işık: " + yeni);', IBOYA = 'boya(c, yeni);', IHZ = [...HZ, ...BOYA, '', ...LAMBA];
const D1 = ['var kirmizi = true,', '    yesil = false;', '', ...F('main(c)', 'yesil = true;', '', 'lamba(c, 66, kirmizi ? 14 : 7);', 'lamba(c, 64, yesil ? 5 : 7);'), ...HZ, ...LAMBA];
const D4 = [...IHAL, '', ...F('yak(c, yeni)', ''), '', ...F('main(c)', 'if (hal(c) === "kirmizi") yak(c, "yesil");', 'else if (hal(c) === "yesil") yak(c, "sari");', 'else yak(c, "kirmizi");'), ...IHZ];
const D5Y = (...ara) => ['var SONRAKI = { kirmizi: "yesil", yesil: "sari", sari: "kirmizi" };', '', 'var CIKIS = {', '    yesil: function (c) { c.send("§eDikkat, ışık değişiyor!"); }', '};', '', ...IHAL, '', ...F('yak(c, yeni)', ESKI, '', ...ara, IKOY, IHAB, IBOYA), '', ...F('main(c)', 'yak(c, SONRAKI[hal(c)]);'), ...IHZ];
const D5 = D5Y(), D5B = D5Y('CIKIS[eski](c);', '');
const IUST = ['var SURE = { yesil: 40, sari: 20 };', 'var SONRAKI = { yesil: "sari", sari: "kirmizi" };', '', ...IHAL, ''], D6 = [...IUST, ...F('yak(c, yeni)', IKOY, IBOYA), '', ...F('main(c)', 'yak(c, "yesil");'), ...IHZ];
const ACELE = ['c.scheduleScript(SURE[yeni],', '    yak(c, SONRAKI[yeni]));'], D6B = [...IUST, ...F('yak(c, yeni)', IKOY, IBOYA, '', DUR6, '', ...ACELE), '', ...F('main(c)', 'yak(c, "yesil");'), ...IHZ];
const D7 = [...IUST, ...F('yak(c, yeni)', IKOY, IBOYA, '', DUR6, '', 'c.scheduleScript(SURE[yeni], function (c2) { yak(c2, SONRAKI[yeni]); });'), '', ...F('main(c)', ...P7, 'if (h === "kirmizi") yak(c, "yesil");'), ...IHZ];
// ---- Dünyalar ----
const D3 = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const DIREK = (x, z, k, s, y) => [...D3('concrete', x - 1, 64, z, x - 1, 66, z, 15), ...D3('concrete', x + 1, 64, z, x + 1, 66, z, 15), ...D3('concrete', x - 1, 67, z, x + 1, 67, z, 15), ['wool', x, 66, z, k ? 14 : 7], ['wool', x, 65, z, s ? 4 : 7], ['wool', x, 64, z, y ? 5 : 7]];
const YOL = [...D3('concrete', -7, 63, 2, 8, 63, 3, 7), ...[-6, -4, -2, 0, 2, 4, 6].flatMap((x) => D3('quartz_block', x, 63, 2, x, 63, 3))];
const DUGME = (...ek) => [['fonk', 'main', 'Düğmeye bas'], ...ek], ISIK = (o = {}) => ({bloklar: [...YOL, ...DIREK(0, 5, 1, 0, 0)], defterGoster: true, kontrol: DUGME(), varliklar: [['villager', 3.4, 5.6], ['pig', -3.4, 5.8], ['sheep', 5.8, 8.6], ['chicken', -5, 4.6]], ...o});
const KALE = (o = {}) => ({dunya: 'kale', defterGoster: true, kontrol: [['fonk', 'main', 'Kapı düğmesine bas']], varliklar: [['villager', 2.2, 9.2], ['pig', -2.4, 8.2], ['chicken', 3.4, 7.2]], ...o});
const KILIT = {esyalar: [{id: 'tripwire_hook', ad: '§6Kale Anahtarı'}], secili: 1, kontrol: [['fonk', 'main', 'Kapı düğmesine bas'], ['el', 0, 'Anahtarı eline al'], ['el', 1, 'Elini boşalt'], 'egil']};
// ---- Tahta ----
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), KUTU = (x, y, boy, ad, r, an, deger, son, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...(son ? {gizle: son} : {}), ...o});
const KAGIT = (x, y, w, baslik, isler, an, okuma, son) => ({t: 'kagit', x, y, w, baslik, isler, gir: an, goster: an, ...(okuma ? {okuma} : {}), ...(son ? {gizle: son} : {})}), OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o});
const KIM = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o}), KART = (x, y, w, yazi, r, an, son, punto = 76) => ({t: 'kod', x, y, w, punto, r, an, satirlar: [yazi], ...(son ? {son} : {})});
/** Tahtadaki kale kapısı: n sıra çubuk kalkmış */
const KAPI = (n) => [-1, 0, 1].flatMap((x) => [0, 1, 2].map((y) => [y < n ? 'air' : 'iron_bars', x, 64 + y, 9])), KBAK = [[0, 0.5, 3, 0, 1]], GEZ = (l) => l.map(([an, n]) => [an, KAPI(n)]);
/** Büyük trafik ışığı: her lamba 2 x 2 */
const LMB = (y, m) => D3('wool', 0, y, 8, 1, y + 1, 8, m), BUYUK = (ne) => [...LMB(68, ne === 'kirmizi' ? 14 : 7), ...LMB(66, ne === 'sari' ? 4 : 7), ...LMB(64, ne === 'yesil' ? 5 : 7)];
const SAHNE = [...D3('air', -14, 64, 0, 14, 74, 24), ...D3('concrete', -1, 64, 8, -1, 70, 8, 15), ...D3('concrete', 2, 64, 8, 2, 70, 8, 15), ...D3('concrete', 0, 70, 8, 1, 70, 8, 15), ...D3('concrete', -9, 63, 4, 10, 63, 6, 7), ...[-8, -6, -4, -2, 0, 2, 4, 6, 8].flatMap((x) => D3('quartz_block', x, 63, 4, x, 63, 6))];
const BOS = D3('air', -14, 64, 0, 14, 74, 24);
// ---- Sınıf ----
const SINIF = [...BOS, ...D3('planks', -6, 63, 4, 7, 63, 9), ...D3('quartz_block', -6, 64, 10, 7, 68, 10), ...D3('concrete', -2, 65, 10, 3, 67, 10, 13), ...D3('bookshelf', -5, 64, 9, -4, 65, 9), ...D3('planks', 5, 64, 9, 5, 64, 9), ['cake', 5, 65, 9]], LAMP = (y) => D3(y ? 'glowstone' : 'coal_block', 0, 68, 9, 1, 68, 9);
// ---- Fırın ----
const FIRIN = [...BOS, ...D3('planks', -5, 63, 4, 6, 63, 9), ...D3('brick_block', -5, 64, 10, 6, 68, 10), ...D3('furnace', 0, 64, 8, 1, 65, 8), ...D3('planks', 3, 64, 8, 4, 64, 8), ...D3('hay_block', -4, 64, 8, -3, 64, 8), ['hay_block', -4, 65, 8]];
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], GOR = (z) => [z, 'fare', 'gorev'], SOH = (z) => [z, 'fare', 'sohbet'], DEFT = (z) => [z, 'fare', 'defter'], BAS = (z) => [z, 'panelbas', 'fonk/main'], IPU = [['ipucu']];
const HALLER = ['kapali', 'aciliyor', 'acik', 'kapaniyor'];

export default ders(oku({
  slug: 'durum-ve-gecis', no: 85, seviye: 'zor', baslik: 'Durum ve geçiş',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 6, kod: C6, ortam: KALE(), duzen: 'oyun', on: 0.9, art: 0.7, c: [
      'Bu kale kapısının tek bir düğmesi var. Basıyorum.',
      'Kapı daha açılırken bir daha, bir daha basıyorum. Hiç karışmıyor.',
      ['Açıldı, bekledi, kendiliğinden indi. Bu makineyi sen kuracaksın.', null, 0.3],
    ], i: [BAS('@0:basıyorum'), BAS('@1:bir'), BAS('@1:bir#2'), BAS('@1:basıyorum'), ['@2:bekledi', 'fare', 'oyun'], ['@2:makineyi', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 7, kod: C7, ortam: KALE({...KILIT, kontrol: [...KILIT.kontrol, ['git', 0.5, 8.6, 'Kapıdan geç']]}), duzen: 'oyun', on: 0.4, art: 1.2, c: [
      'Bir de kilidi var. Elim boş, kapı beni almıyor.',
      ['Anahtarı elime alıp yeniden basıyorum. Buyur, geç!', null, 0.3],
    ], i: [BAS('@0:elim'), SOH('@0:almıyor'), ['@1:anahtarı', 'panelbas', 'el/0'], BAS('@1:basıyorum'), ['@1:geç', 'panelbas', 'git/0.5/8.6']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: KALE(), duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste sunucunun anahtarlarını dağıttın. Bugün yeni bir bölüm açılıyor, durum makinesi.',
      'Karışan bayrakları yakalayacak, hepsini tek hale indireceğiz. Sonra kapıya kendi saatini ve kilidini takacağız.',
    ], perde: {gorsel: GIRIS(85, 'Zor', 'Durum ve geçiş', [['Karışan bayrakları yakalamak', '@1:karışan'], ['Hepsini tek hale indirmek', '@1:tek'], ['Kendi kendine işleyen kapı', '@1:saatini'], ['Bayrak açmadan kilit', '@1:kilidini']])}},
    // ---- 1: bayraklar ----
    {ad: 'isik', kisim: 'anlat', bolum: 'Trafik ışığı', gosteri: true, adim: 1, kod: B1, ortam: KALE(), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Trafik ışığını düşün. Kırmızı yanar, yeşil yanar, sarı yanar.',
      'Kırmızıyla yeşilin birlikte yandığını hiç görmedin.',
      'Çünkü içinde üç ayrı düğme yok. Tek bir bilgi var, şu an hangi renkteyim?',
    ], perde: {gorsel: [
      OYUN(330, 40, 780, 690, 'Yol ağzı', {bak: [[0, 1, 0.4, 0, -4, 2.2]], ek: [[0, [...SAHNE, ...BUYUK('')]], ['@0:kırmızı', BUYUK('kirmizi')], ['@0:yeşil', BUYUK('yesil')], ['@0:sarı', BUYUK('sari')], ['@1', BUYUK('kirmizi')], ['@2:şu', BUYUK('yesil')], ['@2:hangi', BUYUK('sari')]],
        canlilar: [{tur: 'pig', x: 7, z: 5.4, yol: [[0, 7, 5.4], ['@0:yeşil', 6.4, 5.4], ['@0:sarı+20', -5.4, 5.4]], yon: 90}, {tur: 'villager', x: -6.4, z: 5, yon: -90, yol: [['@2:tek', -6.4, 5], ['@2:şu', -5.4, 5], ['@2:hangi', 4.2, 5]], salla: ['@1:birlikte']}, {tur: 'chicken', x: 5.4, z: 6.8, yon: 150}]}),
      ...[['Kırmızı', 'pembe', '@0:kırmızı', '@0:yeşil'], ['Yeşil', 'yesil', '@0:yeşil', '@0:sarı'], ['Sarı', 'sari', '@0:sarı', '@1'], ['Hep tek renk', 'mavi', '@1', '@2-4']].map(([yazi, r, an, son]) => B(330, 780, 755, yazi, 116, r, an, son)), B(330, 780, 755, 'Işık', 116, undefined, 6, '@0:kırmızı'),
      KUTU(1220, 260, 370, 'renk', 'mavi', '@2', [['@2:tek', 'kirmizi'], ['@2:şu', 'yesil'], ['@2:hangi', 'sari']]), B(0, 1920, 800, 'Şu an hangi renk?', 150, 'sari', '@2:şu'),
    ]}},
    {ad: 'bayrak', kisim: 'anlat', bolum: 'Üç kutu karışınca', gosteri: true, adim: 1, kod: D1, ortam: ISIK({defterGoster: false}), duzen: 'esit', on: 0.4, art: 0.8, c: [
      'Bu yaya ışığını bayraklarla yazdım. Bayrak, yalnız evet ya da hayır tutan kutudur.',
      ['Düğmeye basıyorum. Yeşil yandı, ama kırmızı da yanıyor!', null, 0.2],
      ['Hatayı tahmin etmek yerine kutuları konuşturuyorum. Ad tırnağın içinde, kutu dışında.', null, 0.3],
      ['Bir daha basıyorum. İkisi de true. İşte suçüstü yakaladım.', null, 0.2],
    ], i: [['@0:bayraklarla', 'fare', '1:kirmizi'], ['@0:evet', 'fare', '2:yesil'], BAS('@1:basıyorum'), ['@1:kırmızı', 'fare', 'oyun'], ['@2:kutuları', 'ekle', 9, '    c.send("kırmızı: " + kirmizi + ", yeşil: " + yesil);'], ['@2:ad', 'fare', '10:"kırmızı: "'], ['@2:kutu#2', 'fare', '10:kirmizi'], BAS('@3:basıyorum'), SOH('@3:ikisi'), ['@3:ikisi', 'isaret', 'sohbet', '@3!']]},
    {ad: 'bozuk', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: KALE({defterGoster: false}), duzen: 'oyun', on: 0.4, art: 0.6, c: [
      'Kale kapısında bu bayraklardan üç tane var. Düğmeye basıyorum, açılırken bir daha basıyorum.',
      ['Açıldı, sonra çat diye kapandı! Kapının aklı karıştı.', null, 0.6],
    ], i: [['@0:üç', 'fare', 'oyun'], BAS('@0:basıyorum'), BAS('@0:daha'), ['@1:çat', 'fare', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Yazdıran fonksiyonun içi boş. Tek satır yaz, üç bayrak da adını ve değerini söylesin.',
      'Sonra çalıştır ve kapı açılırken düğmeye bir daha bas.',
    ], i: [['@0:yazdıran', 'fare', '5:yazdir'], ['@0:yazdıran', 'isaret', '5:function yazdir(c)'], ['@0:üç', 'fare', '1:acik'], ['@0:adını', 'fare', 'gorev'], ['@1:düğmeye', 'fare', 'panel:fonk/main']]},
    {ad: 'yakala', gosteri: true, adim: 1, kod: C1, ortam: KALE({defterGoster: false, sira: 2}), duzen: 'oyun', on: 0.4, art: 0.9, c: [
      'Şimdi suçüstü yapalım. Basıyorum, hemen bir daha.',
      ['Son satırı oku. Açılıyor true, kapanıyor da true. Bir kapı ikisini birden yapamaz, ama iki ayrı kutu buna izin veriyor.', null, 0.2],
    ], i: [BAS('@0:basıyorum'), BAS('@0:hemen'), SOH('@1:son'), ['@1:son', 'isaret', 'sohbet', '@1:bir']]},
    // ---- 2: kaç hal ----
    {ad: 'kombi', bolum: 'Kaç hal var?', gosteri: true, adim: 1, kod: C1, ortam: KALE(), duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Bir lambanın iki hali var, yanık ya da sönük.',
      'İki lambayı yan yana koy. İkisi de sönük, yalnız kırmızı, yalnız yeşil, ikisi birden. Etti dört!',
      'Her yeni bayrak hal sayısını ikiye katlar. Çoğu da işte bunun gibi saçmadır.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1740, 740, 'Lambalar', {bak: [[0, 0.5, 1.2, 0, 2], ['@1', 0.5, 1.2, 0, 2], ['@1:yan', 0.5, -1.6, 0, 2]], ek: [[0, [...BOS, ...D3('concrete', -1, 64, 6, -1, 66, 6, 15), ...D3('concrete', 1, 64, 6, 1, 66, 6, 15), ['concrete', 0, 66, 6, 15], ['wool', 0, 65, 6, 7], ['wool', 0, 64, 6, 7]]], ['@0:yanık', [['wool', 0, 65, 6, 14]]], ['@0:sönük', [['wool', 0, 65, 6, 7]]], ['@1', D3('air', -1, 64, 6, 1, 67, 6)],
        ...[[6, 7, 7, '@1:ikisi'], [2, 14, 7, '@1:yalnız'], [-2, 7, 5, '@1:yalnız#2'], [-6, 14, 5, '@1:ikisi#2']].map(([x, k, y, an]) => [an, [...D3('concrete', x - 1, 64, 6, x - 1, 66, 6, 15), ...D3('concrete', x + 1, 64, 6, x + 1, 66, 6, 15), ['concrete', x, 66, 6, 15], ['wool', x, 65, 6, k], ['wool', x, 64, 6, y]]])],
        parcacik: [['@1:ikisi#2', 'angryVillager', -5.5, 67.4, 5.8, 8, 0.6, 0.1], ['@2:saçmadır', 'angryVillager', -5.5, 67.4, 5.8, 10, 0.6, 0.1]]}),
      ...[['1 bayrak: 2 hal', 'mavi', 6, '@1'], ['2 bayrak: kaç hal eder?', 'mavi', '@1', '@1:etti'], ['2 bayrak: 2 × 2 = 4 hal', 'yesil', '@1:etti', '@2'], ['Her bayrak ikiye katlar', 'sari', '@2', '@2:çoğu'], ['Çoğu bunun gibi saçma', 'pembe', '@2:çoğu']].map(([yazi, r, an, son]) => B(90, 1740, 830, yazi, 124, r, an, son)),
    ]}},
    {ad: 'soru', soru: 2, duzen: 'soru', c: ['Diyelim kapıya dördüncü bir bayrak eklendi, kilitli. Dört bayrak yan yana gelince kapı kaç değişik hale girebilir?']},
    // ---- 3: dört kutu ----
    {ad: 'dort', bolum: 'Dört kutu çiz', gosteri: true, adim: 1, kod: C1, ortam: KALE(), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Bayrakları atıyoruz. Bir kâğıt al, kapının bütün hayatını çiz.',
      'Kapalı, açılıyor, açık, kapanıyor.',
      'Kapı her an bunların yalnız birindedir. Buna durum denir, kısaca hal. Birinden ötekine atlamaya da geçiş.',
    ], perde: {gorsel: [
      OYUN(230, 60, 830, 569, 'Kale kapısı', {yer: 'kale', bak: KBAK, ek: [[0, KAPI(0)], ...GEZ([['@1:açılıyor', 1], ['@1:açık', 3], ['@1:kapanıyor', 1], ['@2', 0], ['@2:birinden', 1], ['@2:atlamaya', 3], ['@2:geçiş', 1]])]}),
      KAGIT(1110, 70, 590, 'Kapının halleri', HALLER.map((h, i) => [h, `@1:${['kapalı', 'açılıyor', 'açık', 'kapanıyor'][i]}`]), '@0:kâğıt', [[1, '@1:kapalı'], [2, '@1:açılıyor'], [3, '@1:açık'], [4, '@1:kapanıyor'], [1, '@2'], [2, '@2:birinden'], [3, '@2:atlamaya'], [4, '@2:geçiş']]),
      B(0, 1920, 780, 'Bayraklar çöpe', 148, 'pembe', 6, '@0:kâğıt'), B(0, 1920, 780, 'Her an yalnız biri', 165, 'mavi', '@2', '@2:durum'), B(0, 1920, 780, 'Kutu: durum (hal)', 165, 'yesil', '@2:durum', '@2:birinden'), B(0, 1920, 780, 'Kutudan kutuya: geçiş', 134, 'turuncu', '@2:birinden'),
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'soru', c: ['Sıra sende. Beş cümle var. Kapı o anda hangi halin içindeyse, cümleyi o kutuya taşı.'], i: [['@0:beş', 'fare', 'parca-0'], ['@0:kutuya', 'fare', 'kutu-0']]},
    // ---- 4: tek kutu, tek kapı ----
    {ad: 'nobetci', bolum: 'Kalem tek kişide', gosteri: true, adim: 4, kod: B4, ortam: KALE(), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Kapı kimsenin değil, herkesin. O yüzden hali sunucu defterinde duruyor, tek satır.',
      'Kalemi de tek kişiye veriyoruz, geçiş fonksiyonuna. Hali yalnız o değiştirir, her seferinde de yüksek sesle söyler.',
      'Kapı bir gün saçmalarsa, soracağın tek kişi var.',
    ], perde: {gorsel: [
      OYUN(240, 60, 940, 616, 'Kale kapısı', {yer: 'kale', bak: [[0, 0.5, 2.2, 0, 2]], ek: [[0, KAPI(0)], ...GEZ([['@1:değiştirir', 1], ['@1:söyler', 3]])], sohbet: [['@1:değiştirir', '§7Kapı: aciliyor'], ['@1:söyler', '§7Kapı: acik']],
        canlilar: [KIM('gec', 2.6, 6.6, {el: 'feather', bas: '@1:kalemi', salla: ['@1:değiştirir', '@1:söyler'], unlem: '@2:tek'}), KIM('Ada', -2.4, 6.4, {yon: 200, unlem: '@2:saçmalarsa', bit: '@2:soracağın'}), KIM('Ada', -2.4, 6.4, {yon: -90, bas: '@2:soracağın', salla: ['@2:soracağın+6']})]}),
      KUTU(1270, 240, 370, 'kapi', 'sari', '@0:sunucu', [['@0:tek', 'kapali'], ['@1:değiştirir', 'aciliyor'], ['@1:söyler', 'acik']]),
      B(0, 1920, 820, 'Hal sunucu defterinde, tek satır', 112, 'sari', '@0:sunucu', '@1'), B(0, 1920, 820, 'Defteri yalnız gec değiştirir', 118, 'yesil', '@1', '@2'), B(0, 1920, 820, 'Bir sorun mu var? Ona sor', 134, 'mavi', '@2'),
    ]}},
    {ad: 'tek', gosteri: true, adim: 4, kod: D4, ortam: ISIK(), duzen: 'esit', on: 0.4, art: 0.9, c: [
      'Yaya ışığının bayraklarını attım. Işığın hali artık defterde tek bir satır.',
      ['Boş duran fonksiyona üç iş yazıyorum. Yeni rengi deftere koy, haber ver, lambaları boya.', null, 0.2],
      ['Basıyorum. Yeşil, sarı, kırmızı. İkisi birden yanmıyor, çünkü artık yanamaz.', null, 0.2],
      'Ana fonksiyon deftere hiç dokunmadı. Yalnız geçişi çağırdı.',
    ], i: [['@0:hali', 'fare', '3:getStates'], ['@1:deftere', 'yaz', 8, '    ' + IKOY], ['@1:haber', 'ekle', 8, '    ' + IHAB], ['@1:lambaları', 'ekle', 9, '    ' + IBOYA], BAS('@2:basıyorum'), BAS('@2:sarı'), BAS('@2:kırmızı'), DEFT('@2:ikisi'), ['@2:artık', 'kutla', 'oyun'], ['@3:ana', 'fare', '13:main'], ['@3:geçişi', 'isaret', '15:yak(c, "yesil")', '@3!']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Kapının geçiş fonksiyonu boş. Yeni hali sunucu defterine yaz, sohbete haber ver, sonra kapıyı çiz.',
      'Hangi halde kaç sıra çubuk kalkacağını en üstteki tablo biliyor.',
    ], i: [['@0:geçiş', 'fare', '8:gec'], ['@0:geçiş', 'isaret', '8:function gec(c, yeni)'], ['@0:sunucu', 'fare', 'defter'], ['@1:tablo', 'fare', '1:SIRA'], ['@1:tablo', 'isaret', '1:var SIRA']]},
    // ---- 5: giriş ve çıkış işi ----
    {ad: 'sinif', bolum: 'Girerken ve çıkarken', gosteri: true, adim: 5, kod: B5, ortam: KALE(), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Sınıfa girerken selam verirsin. Çıkarken ışığı kapatırsın.',
      'Seni kimin çağırdığı önemli değil. Kapıdan geçiyor olman yeter.',
      'Hallerin de böyle işleri olur. Eski halin çıkış işi, değişiklik, yeni halin giriş işi. Hep bu sırayla.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1740, 740, 'Sınıf', {gizle: '@2-4', bak: [[0, 1, 2.6, 0, 1, 2.2]], ek: [[0, [...SINIF, ...LAMP(1)]], ['@0:kapatırsın', LAMP(0)], ['@1', LAMP(1)], ['@1:geçiyor', LAMP(0)]],
        canlilar: [KIM('', 6.6, 7, {ad: undefined, bit: '@1', yol: [[0, 6.6, 7], ['@0:selam', 1.4, 7], ['@0:çıkarken', 1.4, 7], ['@1', -7.4, 7]], salla: ['@0:selam', '@0:selam+10', '@0:kapatırsın']}), {tur: 'pig', x: 6.6, z: 6.6, yon: 90, bas: '@1', yol: [['@1', 6.6, 6.6], ['@1:önemli', 1, 6.6], ['@1:geçiyor', 0.4, 6.6], ['@2', -7, 6.6]]}]}),
      B(90, 1740, 830, 'Sınıfın kapısı', 124, 'mavi', 6, '@0:selam'), B(90, 1740, 830, 'Giriş işi: selam ver', 124, 'yesil', '@0:selam', '@0:çıkarken'), B(90, 1740, 830, 'Çıkış işi: ışığı kapat', 124, 'turuncu', '@0:çıkarken', '@1'), B(90, 1740, 830, 'Kim geçerse geçsin', 124, 'mavi', '@1', '@2-4'),
      KAGIT(250, 170, 840, 'Bir geçişin sırası', [['Eski halin çıkış işi', '@2:böyle'], ['Hali değiştir', '@2:işleri'], ['Yeni halin giriş işi', '@2:olur']], '@2', [[1, '@2:eski'], [2, '@2:değişiklik'], [3, '@2:yeni']]),
      KUTU(1170, 190, 400, 'kapi', 'sari', '@2', [['@2+6', 'acik'], ['@2:değişiklik', 'kapaniyor']]), B(0, 1820, 820, 'Çıkış, değişiklik, giriş', 140, 'yesil', '@2:hep'),
    ]}},
    {ad: 'canli5', gosteri: true, adim: 5, kod: D5, ortam: ISIK(), duzen: 'esit', on: 0.4, art: 0.9, c: [
      'Yeşilin çıkış işi yayaları uyarmak. Onu defter değişmeden çağırıyorum, çünkü eski renk sonra kaybolur.',
      ['Basıyorum. Hata! Kırmızının çıkış işi yok, olmayan bir işi çağırdım.', null, 0.3],
    ], i: [['@0:çıkış', 'fare', '4:yesil'], ['@0:çağırıyorum', 'ekle', 15, '    CIKIS[eski](c);\n'], BAS('@1'), ['@1:hata', 'fare', 'hata'], ['@1:kırmızının', 'fare', '4:yesil']]},
    {ad: 'canli5b', gosteri: true, adim: 5, kod: D5B, ortam: ISIK({sira: 2}), duzen: 'esit', on: 0.3, art: 0.9, c: [
      ['Var mı diye soruyorum. Yoksa sessizce geçilsin.', null, 0.2],
      ['Yeşil yandı. Bir daha basıyorum, işte uyarı! Yeşilden çıkarken geldi.', null, 0.3],
      'Giriş işi de aynı kalıptır. O, yeni hale bakar ve en sonda durur.',
    ], i: [['@0:var', 'fare', '16:CIKIS'], ['@0:var', 'arasina', 16, 'CIKIS[eski](c)', 'if (CIKIS[eski]) '], BAS('@1'), BAS('@1:basıyorum'), SOH('@1:işte'), ['@1:uyarı', 'kutla', 'oyun'], ['@2:giriş', 'fare', '20:boya'], ['@2:sonda', 'isaret', '20:boya(c, yeni);', '@2!']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Kapının sesleri ve uyarısı iki tabloda hazır, ama onları çağıran yok.',
      'Defter değişmeden eski halin çıkış işini, en sonda yeni halin giriş işini çalıştır. İkisinde de var mı diye sor.',
    ], i: [['@0:sesleri', 'fare', '4:GIRIS'], ['@0:uyarısı', 'fare', '10:CIKIS'], ['@1:eski', 'fare', '21:eski'], ['@1:eski', 'isaret', '21:var eski = hal(c);'], ['@1:sonda', 'fare', '25:ciz']]},
    // ---- 6: süreli haller ----
    {ad: 'firin', bolum: 'Kendi saatini kuran hal', gosteri: true, adim: 6, kod: B6, ortam: KALE(), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Ekmeği fırına koyarken zamanlayıcıyı da kurarsın. Zil çalınca ekmek çıkar, başında beklemezsin.',
      'Kapının üç hali de böyle. Hale girerken kendi çıkışını kurar, süre dolunca sıradakine geçer.',
      'Yalnız kapalı halin süresi yok. O, birisi düğmeye basana kadar bekler.',
    ], perde: {gorsel: [
      OYUN(90, 40, 1740, 740, 'Fırın', {gizle: '@1-4', bak: [[0, 1, 2.8, 0, 3, 1.9]], ek: [[0, FIRIN]], canlilar: [{tur: 'villager', x: 2.6, z: 6.9, yon: 60, el: 'wheat', bit: '@0:zamanlayıcıyı', salla: ['@0:fırına', '@0:fırına+10']}, {tur: 'villager', x: 2.6, z: 6.9, yon: 180, bas: '@0:zamanlayıcıyı', bit: '@0:zil', yol: [['@0:zamanlayıcıyı', 2.6, 6.9], ['@0:zil', 4.6, 6]], el: 'clock'}, {tur: 'villager', x: 3.2, z: 6.4, yon: 180, bas: '@0:zil', el: 'bread', salla: ['@0:zil', '@0:çıkar']}],
        parcacik: [['@0:fırına', 'flame', 1, 65.4, 7.8, 20, 0.3, 0.02], ['@0:zamanlayıcıyı', 'smoke', 1, 66.4, 7.8, 30, 0.3, 0.03], ['@0:zil', 'happyVillager', 1, 66, 7.4, 30, 0.6, 0.1]]}),
      B(90, 1740, 830, 'Zamanlayıcıyı kur, işine bak', 116, 'turuncu', 6, '@0:zil'), B(90, 1740, 830, 'Zil çaldı, ekmek hazır', 116, 'yesil', '@0:zil', '@1-4'),
      OYUN(230, 60, 830, 569, 'Kale kapısı', {goster: '@1', yer: 'kale', bak: KBAK, ek: [[0, KAPI(0)], ...GEZ([['@1:girerken', 1], ['@1:çıkışını', 3], ['@1:dolunca', 1], ['@1:geçer', 0]])]}),
      KAGIT(1110, 70, 590, 'Her halin süresi', [['kapali: yok', '@1'], ['aciliyor: 1 saniye', '@1'], ['acik: 3 saniye', '@1'], ['kapaniyor: 1 saniye', '@1']], '@1', [[2, '@1:girerken'], [3, '@1:çıkışını'], [4, '@1:dolunca'], [1, '@1:geçer']]),
      B(0, 1920, 780, 'Girerken çıkışını kurar', 134, 'yesil', '@1:girerken', '@2'), B(0, 1920, 780, 'Kapalı: düğmeyi bekler', 134, 'sari', '@2'),
    ]}},
    {ad: 'canli6', gosteri: true, adim: 6, kod: D6, ortam: ISIK(), duzen: 'esit', on: 0.4, art: 0.9, c: [
      'Yaya ışığı da kendi kendine dönsün istiyorum. Süreler ve sıradaki renkler iki tabloda hazır.',
      ['Rengi yaktıktan sonra soruyorum. Süresi yoksa burada dur. Varsa, süre dolunca sıradaki rengi yak.', null, 0.2],
      ['Bir kez basıp elimi çekiyorum. Yeşil yandı.', null, 0.2],
      ['Sarı, sonra kırmızı. Gerisini ışık kendisi yaptı!', null, 1],
    ], i: [['@0:süreler', 'fare', '1:SURE'], ['@0:sıradaki', 'fare', '2:SONRAKI'], ['@1:soruyorum', 'ekle', 12, '\n    ' + DUR6 + '\n\n    c.scheduleScript(SURE[yeni], function (c2) { yak(c2, SONRAKI[yeni]); });'], BAS('@2:basıp'), ['@2:yeşil', 'fare', 'oyun'], ['@3:gerisini', 'kutla', 'oyun']]},
    {ad: 'acele', gosteri: true, adim: 6, kod: D6B, ortam: ISIK({defterGoster: false}), duzen: 'kod', c: ['Küçük bir tuzak. Bu kodda düğmeye basınca yeşil hiç görünmüyor, ışık anında kırmızıya dönüyor. Acele eden yer neresi? Üstüne dokun.'],
      dokun: {dogru: ['17:yak(c, SONRAKI[yeni])'], yakin: ['14:' + DUR6, '16:c.scheduleScript', '16:SURE[yeni]'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende, kapıyı baştan yazıyorsun. Geçiş fonksiyonu hali yazsın, haber versin, çizsin. Süresi varsa sıradaki hale geçişi de kursun.',
      'Düğmenin işi ise tek bir itme. Kapı yalnız kapalıyken açılmaya başlasın.',
    ], i: [['@0:geçiş', 'fare', '10:gec'], ['@0:geçiş', 'isaret', '10:function gec(c, yeni)'], ['@0:süresi', 'fare', '2:SURE'], ['@0:sıradaki', 'fare', '3:SONRAKI'], ['@1:düğmenin', 'fare', '15:main'], ['@1:düğmenin', 'isaret', '15:function main(c)']]},
    // ---- 7: kilit ----
    {ad: 'kilit', bolum: 'Zor hali: kilit', gosteri: true, adim: 7, kod: B7, ortam: KALE(KILIT), duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Kapıya kilit geliyor. İlk akla gelen, kilitli diye yeni bir kutu açmak.',
      'Dur! O zaman kapı hem açık hem kilitli olabilir. Attığımız bayrak geri geldi.',
      'Kilit de bir haldir, beşinci hal. Anahtarla basınca kapı açılır. Kapalıyken eğilip anahtarla basınca kilitlenir.',
    ], perde: {gorsel: [
      KUTU(330, 150, 440, 'kapi', 'sari', 4, [[10, 'acik']], '@2-4'), KUTU(1150, 150, 440, 'kilitli', 'pembe', '@0:kilitli', [['@0:yeni', 'true']], '@2-4'), B(0, 1920, 830, 'Yeni bir bayrak?', 120, 'turuncu', '@0:kilitli', '@1'), B(0, 1920, 830, 'Hem açık hem kilitli?', 120, 'pembe', '@1', '@2-4'),
      ...[['kilitli', 'anahtarla →', 'aciliyor', 'yesil', '@2:anahtarla'], ['kapali', 'yalnız basınca →', 'aciliyor', 'mavi', '@2:kapalıyken'], ['kapali', 'eğil + anahtar →', 'kilitli', 'pembe', '@2:eğilip']].flatMap(([a, ok, b, r, an], i) => [KART(150, 330 + i * 220, 480, a, r, an), B(640, 640, 355 + i * 220, ok, 70, r, an), KART(1290, 330 + i * 220, 480, b, r, an)]),
      B(0, 1920, 110, 'Beşinci hal: kilitli', 120, 'sari', '@2'),
    ]}},
    {ad: 'canli7', gosteri: true, adim: 7, kod: D7, ortam: ISIK({kontrol: DUGME('egil')}), duzen: 'esit', on: 0.4, art: 0.9, c: [
      'Yaya ışığına da yeni bir hal ekliyorum, bozuk. Bayrak yok, yalnız yeni bir soru var. Bozuksa haber ver ve çık.',
      ['Kırmızıdan artık iki yol var. Eğilerek basan ışığı bozar, düz basan yeşil yakar.', null, 0.2],
      ['Eğilip basıyorum, söndü. Doğrulup bir daha basıyorum. Cevap veriyor, ama yanmıyor.', null, 0.3],
    ], i: [['@0:bozuk', 'fare', '24:kirmizi'], ['@0:yeni#2', 'ekle', 23, '    if (h === "bozuk") return p.send("§cIşık bozuk. Usta bekleniyor.");'], ['@1:iki', 'degistir', 25, '"yesil"', 'p.isSneaking() ? "bozuk" : "yesil"'], ['@2', 'panelbas', 'ayar/egil'], BAS('@2:basıyorum'), ['@2:doğrulup', 'panelbas', 'ayar/egil'], BAS('@2:daha'), SOH('@2:cevap')]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Kapı ilk kurulduğunda kilitli olsun. Anahtarı olan açsın, olmayan neden açılmadığını öğrensin.',
      'Kapalı kapıya eğilip anahtarla basılırsa kilitlensin. Anahtara bakan fonksiyon en altta hazır.',
    ], i: [['@0:ilk', 'fare', '7:kapali'], ['@0:ilk', 'isaret', '7:"kapali"'], ['@0:anahtarı', 'fare', 'panel:el/0'], ['@1:kapalı', 'fare', '25:hal'], ['@1:hazır', 'fare', 'gorev']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kod: C7, ortam: KALE(KILIT), duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Bayrak çoğaldıkça saçma haller de çoğalır, tek bir hal hepsini yok eder.',
      'Hali tek fonksiyon değiştirir ve söyler.',
      'Çıkış işi eskiye, giriş işi yeniye bakar.',
      'Süreli hal kendi çıkışını kurar.',
      'Yeni kural mı geldi? Bayrak değil, hal ekle.',
    ], perde: {gorsel: OZET([['Bayrak yığını değil, tek hal', '@0:tek'], ['Hali yalnız gec değiştirir', '@1'], ['Çıkış işi eskinin, giriş işi yeninin', '@2'], ['Süreli hal çıkışını kendi kurar', '@3'], ['Yeni kural: yeni hal', '@4']], 66)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Kapın artık bir durum makinesi, eline sağlık! Sıradaki derste aynısını bir muhafıza yapacağız. O, gördüğüne göre hal değiştirecek.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos', hicsohbet: 's1-bos', eksik: 's1-bicim'},
      durum: [
        {hata: true, kod: '\\bp\\.send', ad: 's1-p', yer: '~p.send', yazi: 'Bu fonksiyonda p yok, c var: c.send(...)'}, {hata: true, kod: '"[^"\\n]*"\\s+(?:acik|aciliyor|kapaniyor)\\b|\\+ *(?:acik|aciliyor|kapaniyor)\\s+"', ad: 's1-arti', yer: '~.send(', yazi: 'Her parçanın arasına artı: "açık: " + acik + ", açılıyor: " + ...'},
        {kod: 'yazdir\\(c\\)\\s*\\{[^}]*send\\([^}]*send\\(', ad: 's1-ayri', yer: '~.send('}, {kod: '(?:açık|açılıyor|kapanıyor): (?:true|false)', ad: 's1-elle', yer: '~: false'}, {sohbet: '(?:açık|açılıyor|kapanıyor): *(?:acik|aciliyor|kapaniyor)', ad: 's1-tirnak', yer: '~.send('}, {sohbet: '^(?:true|false)', ad: 's1-adsiz', yer: '~.send('},
        {neden: '^Beklenen', yok: 'yazdir\\(c\\)\\s*\\{[^}]*kapaniyor', ad: 's1-eksik', yer: '~.send(', iyi: true}, {neden: '^Beklenen', yok: 'yazdir\\(c\\)\\s*\\{[^}]*\\baciliyor', ad: 's1-eksik', yer: '~.send(', iyi: true}, {neden: '^Kapı açılırken', ad: 's1-duzeltti', yer: '~if (', iyi: true},
      ],
    },
    2: {soru: ['s2-dort', 's2-sekiz', 's2-dogru'], ipucu: ['s2-ipucu']},
    3: {dogru: ['s3-dogru'], tasi: {0: 's3-dugme', 1: 's3-tavan', 2: 's3-gecilir', 3: 's3-iner', 4: 's3-yere'}},
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos', hicsohbet: 's4-haber', eksik: 's4-defter'},
      durum: [
        {kod: 'gec\\(c, yeni\\)\\s*\\{\\s*\\}', ad: 's4-bos'}, {hata: true, kod: '\\bc\\.getStates', ad: 's4-olay', yer: '~c.getStates', yazi: 'Defter olayın değil, sunucunun: c.getServer().getStates()'}, {hata: true, kod: 'setString\\(\\s*kapi', ad: 's4-tirnak', yer: '~setString(', yazi: 'Satırın adı bir yazı, tırnak ister: "kapi"'}, {hata: null, kod: 'ciz\\(\\s*SIRA', ad: 's4-kime', yer: '~ciz(SIRA', yazi: 'Çizen fonksiyon iki şey ister: ciz(c, SIRA[yeni])'}, {hata: null, kod: 'ciz\\(c, *SIRA\\(', ad: 's4-koseli', yer: '~ciz(c, SIRA', yazi: 'Tabloya köşeli parantezle bakılır: SIRA[yeni]'},
        {hata: null, kod: 'setNumber', ad: 's4-sayi', yer: '~setNumber', yazi: 'Hal bir yazı: setString("kapi", yeni)'}, {kod: 'getSubject\\(\\)\\.getStates|\\bp\\.getStates', ad: 's4-oyuncu', yer: '~setString'}, {neden: 'şu an "yeni"', ad: 's4-yeni', yer: '~"yeni"'}, {kod: 'setString\\(\\s*"(?!kapi")', ad: 's4-ad', yer: '~setString'}, {neden: '^[2-4]\\. basıştan', ad: 's4-sabit', yer: '~setString'},
        {neden: '^1\\. basıştan', yok: 'setString', ad: 's4-defter', yer: '~function gec', iyi: true}, {neden: '^Geçişten sonra', ad: 's4-haber', yer: '~setString', iyi: true}, {kod: 'SIRA\\.yeni', ad: 's4-koseli', yer: '~SIRA.yeni'}, {neden: '^aciliyor halinde', kod: 'ciz\\(c, *"?yeni', ad: 's4-sira', yer: '~ciz(c, '}, {neden: '^aciliyor halinde', yok: 'ciz\\(c,(?! *sira\\))', ad: 's4-ciz', yer: '~setString', iyi: true}, {neden: '^Kodda', ad: 's4-iki', yer: '~function main', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-bos', eksik: 's5-bos'},
      durum: [
        {hata: null, kod: '(?:CIKIS|GIRIS)\\.(?:eski|yeni)', ad: 's5-nokta', yer: '~S.', yazi: 'Kutudaki adla bakmak için köşeli parantez: CIKIS[eski]'}, {hata: null, kod: '\\[(?:eski|yeni)\\]\\(\\s*\\)', ad: 's5-olay', yer: '~]()', yazi: 'İşin eline olayı ver: CIKIS[eski](c)'}, {hata: true, kod: 'CIKIS\\[eski\\]\\(c\\)', yok: 'if *\\( *CIKIS|CIKIS\\[eski\\] *&&', ad: 's5-yoksa', yer: '~CIKIS[eski]', yazi: 'Kapalı halin çıkış işi yok. Sor, sonra çağır: if (CIKIS[eski]) ...'},
        {neden: 'satırda hata', kod: 'GIRIS\\[yeni\\]\\(c\\)', yok: 'if *\\( *GIRIS|GIRIS\\[yeni\\] *&&', ad: 's5-girisyok', yer: '~GIRIS[yeni]'}, {kod: 'setString\\([\\s\\S]*var eski', ad: 's5-gec', yer: '~var eski'}, {kod: 'GIRIS\\[eski', ad: 's5-giriseski', yer: '~GIRIS[eski'}, {kod: 'CIKIS\\[yeni', ad: 's5-cikisyeni', yer: '~CIKIS[yeni'}, {kod: '(?:CIKIS\\[eski\\]|GIRIS\\[yeni\\]) *;', ad: 's5-cagir', yer: '~];'},
        {neden: '^Kapı inmeye', yok: 'CIKIS\\[', ad: 's5-yarimcikis', yer: '~var eski', iyi: true}, {neden: 'haline girildi', kod: 'CIKIS\\[', yok: 'GIRIS\\[', ad: 's5-yarimgiris', yer: '~ciz(c, SIRA', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos', hicsohbet: 's6-mainbos', eksik: 's6-suresiz'},
      durum: [
        {kod: 'gec\\(c, yeni\\)\\s*\\{\\s*\\}[\\s\\S]*main\\(c\\)\\s*\\{\\s*\\}', ad: 's6-bos'}, {hata: null, kod: 'scheduleScript\\([^,\\n]*, *gec *\\)', ad: 's6-nereye', yer: '~scheduleScript', yazi: 'Hangi hale geçeceğini de söyle: function (c2) { gec(c2, SONRAKI[yeni]); }'}, {kod: 'if *\\( *SURE\\[yeni\\] *\\) *(?:\\{\\s*)?return', ad: 's6-ters', yer: '~if (SURE'}, {hata: null, kod: 'scheduleScript\\([^,\\n]*, *gec\\(', ad: 's6-hemen', yer: '~scheduleScript', yazi: 'Sonraya bırakmak için sar: function (c2) { gec(c2, SONRAKI[yeni]); }'}, {hata: null, kod: 'scheduleScript', yok: 'if *\\( *!? *SURE', ad: 's6-durmaz', yer: '~scheduleScript', yazi: 'Kapalı halin süresi yok. Zamanlamadan önce sor: if (!SURE[yeni]) return;'},
        {neden: 'hiçbir hal', kod: 'gec\\(c, *"aciliyor"', yok: 'setString', ad: 's6-gecbos', yer: '~function gec', iyi: true}, {neden: 'hiçbir hal', kod: 'gec\\(c, *"aciliyor"', ad: 's6-kosul', yer: '~if ('}, {neden: 'hiçbir hal', ad: 's6-mainbos', yer: '~function main', iyi: true}, {neden: '^Bir buçuk[^\\n]*"aciliyor"', yok: 'scheduleScript', ad: 's6-suresiz', yer: '~ciz(c, SIRA', iyi: true}, {neden: '^Bir buçuk[^\\n]*"aciliyor"', ad: 's6-ayni', yer: '~scheduleScript'},
        {neden: '11 kez daha[^\\n]*, 0 kez', ad: 's6-haber', yer: '~setString', iyi: true}, {neden: '11 kez daha', ad: 's6-kosulsuz', yer: '~function main', iyi: true}, {neden: 'çubuklar yerinde', ad: 's6-ciz', yer: '~setString', iyi: true},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-ilk', hicsohbet: 's7-mesaj', eksik: 's7-mesaj'},
      durum: [
        {hata: null, kod: 'anahtarVar\\(\\s*\\)', ad: 's7-kimin', yer: '~anahtarVar()', yazi: 'Kimin eline bakılacak? anahtarVar(p)'}, ...['anahtarVar', 'isSneaking'].map((x) => ({hata: null, kod: x + '(?!\\s*\\()', ad: 's7-parantez', yer: '~' + x, yazi: 'Çağırmak için parantez ister: anahtarVar(p), p.isSneaking()'})), {hata: null, kod: '\\bkilitli *= *(?:true|false|!)', ad: 's7-bayrak', yer: '~kilitli = '}, {kod: '\\|\\| *"kapali"', ad: 's7-ilk', yer: '~|| "kapali"'},
        {neden: '^Elinde anahtar olmayan', kod: 'if *\\( *anahtarVar\\(p\\) *\\)\\s*\\{?\\s*(?:return +)?[pc]\\.send', ad: 's7-ters', yer: '~if (anahtarVar'}, {neden: '^Elinde anahtar olmayan', ad: 's7-mesaj', yer: '~function main', iyi: true}, {neden: '^Anahtar yokken', ad: 's7-durmadi', yer: '~Kapı kilitli', iyi: true}, {neden: '^Elinde anahtarla basan', ad: 's7-acmiyor', yer: '~"kilitli")', iyi: true}, {neden: 'eğilerek ve anahtarla', ad: 's7-kilitle', yer: '~"kapali")', iyi: true},
        {neden: 'eğilmeden basıldı[^\\n]*"kilitli"', ad: 's7-yalnizanahtar', yer: '~"kilitli" :'}, {neden: 'eğilmeden basıldı', ad: 's7-acilmaz', yer: '~"kapali")', iyi: true}, {neden: '^Kapı açıkken', ad: 's7-acikken', yer: '~else', iyi: true}, {neden: 'eğilerek ama', ad: 's7-yalnizegil', yer: '~isSneaking', iyi: true},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Orada fonksiyon hemen çağrılıyor, sonraya kalan bir şey yok. Bir fonksiyonun içine sararsan zamanı gelene kadar bekler.'], i: [['@0:hemen', 'fare', '17:yak(c'], ['@0:sararsan', 'etiket', '17:yak(c, SONRAKI[yeni])', 'function (c2) { ... }', 'yesil']]},
    'dokun-yakin': {c: ['Çok yaklaştın. Zamanlayan emir sağlam, ama eline verilen iş acele ediyor. O iş nerede?'], i: [['@0:eline', 'odak', [16, 17]]]},
    'dokun-uzak': {c: ['Orası değil. Zamanlama satırına bak. Sonraya kalması gereken iş, orada daha okunurken çalışıyor.'], i: [['@0:zamanlama', 'odak', [16, 17]]]},
    // ---- 1. Bayraklar ----
    's1-dogru': {c: ['Üç kutu da konuştu! Gel, hatayı birlikte yakalayalım.'], i: [KUT, SOH('@0:konuştu')]},
    's1-bos': {c: ['Yazdıran fonksiyondan ses çıkmadı. İçine tek satırlık bir gönderme yaz.'], i: [['@0:yazdıran', 'fare', '5:yazdir'], ['@0:içine', 'isaret', '5:function yazdir(c)']]},
    's1-p': {c: ['Bu fonksiyona oyuncu gelmiyor, yalnız olay geliyor. Mesajı olaydan gönder, başına c yaz.'].map((x) => [x, x.replace(' c ', ' ce ')]), i: YER('@0:mesajı')},
    's1-arti': {c: ['Yazıyla kutunun arasında bir artı eksik. Her iki parçanın arasına artı koy.'], i: YER('@0')},
    's1-ayri': {c: ['Üçü de konuşuyor, ama ayrı ayrı satırlarda. Yan yana görmek için hepsini tek satırda topla.'], i: [SOH('@0'), ...YER('@0:hepsini')]},
    's1-elle': {c: ['Değerleri elinle yazmışsın, kapı değişse de onlar değişmez. Tırnağı kapat, artıyla kutunun kendisini ekle.'], i: YER('@0:tırnağı')},
    's1-tirnak': {c: ['Kutuların adı geldi, değeri gelmedi. Tırnak içindeki her şey olduğu gibi yazılır. Kutuyu dışarı al, artıyla ekle.'], i: [SOH('@0'), ...YER('@0:kutuyu')]},
    's1-adsiz': {c: ['Değer geldi, ama hangi kutunun olduğu belli değil. Her birinin önüne tırnak içinde adını yaz.'], i: [SOH('@0'), ...YER('@0:her')]},
    's1-eksik': {c: ['Güzel, konuşmaya başladı. Ama hatayı görmek için üç bayrak da aynı satırda olmalı. Kalanları ekle.'], i: [SOH('@0'), ...YER('@0:kalanları')]},
    's1-duzeltti': {c: ['Kapıyı düzeltmişsin, aklına sağlık! Ama şimdi hatayı görmek istiyoruz. Başa al, yalnız yazdıran fonksiyonu doldur.'], i: [['@0:başa', 'fare', 'basaal']]},
    's1-bicim': {c: ['Satır geldi, ama görevdekine benzemiyor. Adı, iki nokta, bir boşluk, sonra kutu. Virgülle ayır.'], i: [SOH('@0'), GOR('@0:görevdekine')]},
    's1-ipucu': {c: ['Bir tanesiyle başla. Tırnak içinde açık, iki nokta. Sonra artı, sonra kutunun adı.'], i: [['@0:kutunun', 'fare', '1:acik']]},
    's1-ipucu2': {c: ['Aynı kalıbı üç kez ekle. Yazı, artı, kutu. Aradaki virgül de bir sonraki yazının içinde dursun.'], i: [GOR('@0:virgül')]},
    's1-goster': {gosteri: true, kod: B1, ortam: KALE({defterGoster: false}), duzen: 'esit', c: [
      ['Üç adı da tek satıra diziyorum. Adlar tırnağın içinde, kutular dışında.', null, 0.2], ['Basıyorum, açılırken bir daha. İkinci satırda iki true yan yana!', null, 0.3],
    ], i: [['@0:tek', 'yaz', 7, '    ' + YAZ1], BAS('@1'), BAS('@1:açılırken'), SOH('@1:ikinci')]},
    // ---- 2. Kaç hal ----
    's2-dogru': {c: ['Evet, on altı! Bunların dördü beşi işe yarar. Kalanı saçma, ama kodun hepsinde ne yapacağını bilmek zorunda.']},
    's2-dort': {c: ['Bayraklar birbirini tanımaz, ikisi üçü aynı anda yanabilir. İki lamba kaç hal etmişti, oradan devam et.']},
    's2-sekiz': {c: ['Toplamıyoruz, katlıyoruz. Bir bayrak iki, iki bayrak dört. Üçüncüde kaç eder, dördüncüde kaç?']},
    's2-ipucu': {c: ['Her bayrakta ikiye katla. İki, dört, sonra?']},
    // ---- 3. Dört kutu ----
    's3-dogru': {c: ['Kapının bütün hayatı dört kutuya sığdı! Kod yazmadan bu kâğıdı çizmek, işin yarısıdır.']},
    's3-dugme': {c: ['Bu kapı daha açılmaya başlamamış, düğmeyi bekliyor. O an ne halde?']},
    's3-tavan': {c: ['Açık olmak, cümlenin vardığı yer. Sen bir saniye öncesine bak. Kapı o sırada ne yapıyor?']},
    's3-gecilir': {c: ['Altından geçmek için bütün çubuklar kalkmış olmalı. Bu hangi hal?']},
    's3-iner': {c: ['İnmek, cümlenin vardığı yer. Kapı o üç saniyeyi hangi halde bekleyerek geçirdi?']},
    's3-yere': {c: ['Yere oturmak, cümlenin sonu. Kapı oturmadan hemen önce ne yapıyordu?']},
    // ---- 4. Tek kutu, tek kapı ----
    's4-dogru': {c: ['Tek hal, tek kalem! Üç kez daha basıyorum.', ['Açık, kapanıyor, kapalı. Her adımı da kendisi söylüyor.', null, 0.2]], i: [KUT, BAS('@0:üç'), BAS('@0:daha'), BAS('@1'), DEFT('@1:kapanıyor'), SOH('@1:kendisi')]},
    's4-bos': {c: ['Geçiş fonksiyonunun içi boş, kapı yerinden kıpırdamıyor. İlk iş, yeni hali sunucu defterine yazmak.'], i: [['@0:içi', 'isaret', '8:function gec(c, yeni)'], DEFT('@0:sunucu')]},
    's4-olay': {c: ['Olayın kendi defteri yok. Ondan sunucuyu iste, defteri sunucudan al.'], i: YER('@0')},
    's4-tirnak': {c: ['Defterdeki satırın adı bir yazıdır, tırnak ister. Yoksa Mappet onu bir kutu sanıyor.'], i: YER('@0')},
    's4-kime': {c: ['Çizen fonksiyon iki şey bekliyor, olay ve sıra sayısı. Başa olayı da ekle.'], i: YER('@0')},
    's4-koseli': {c: ['Tabloda kutudaki adla aramak için köşeli parantez kullanırsın. Noktayla yazarsan yeni adında bir satır arar, öyle bir satır yok.'], i: YER('@0:köşeli')},
    's4-sayi': {c: ['Hal bir sayı değil, bir yazı. Deftere yazı koyan emri kullan.'], i: YER('@0')},
    's4-oyuncu': {c: ['Bunu oyuncunun defterine yazdın. Kapı herkesin, hali de sunucunun defterinde durmalı.'], i: [...YER('@0'), DEFT('@0:sunucunun')]},
    's4-yeni': {c: ['Defterde yeni sözcüğünün kendisi yazıyor. Tırnakları kaldır, kutunun içindeki hal gitsin.'], i: [DEFT('@0'), ...YER('@0:tırnakları')]},
    's4-ad': {c: ['Başka adlı bir satıra yazıyorsun, okuyan ise kapı satırına bakıyor. İki yerde de aynı ad olsun.'], i: [...YER('@0'), ['@0:okuyan', 'fare', '5:"kapi"']]},
    's4-sabit': {c: ['İlk geçiş oldu, sonra kapı takıldı. Hep aynı hal yazılıyor. Oraya fonksiyona gelen yeni hali koy.'], i: [DEFT('@0:takıldı'), ...YER('@0:oraya')]},
    's4-defter': {c: ['Fonksiyon çalışıyor, ama defterdeki hal değişmedi. O değişmezse kapı hep ilk adımda kalır. Yeni hali yaz.'], i: [DEFT('@0:defterdeki'), ...YER('@0:yeni')]},
    's4-haber': {c: ['Hal değişiyor, güzel. Ama kimsenin haberi yok. Altına, yeni hali söyleyen bir mesaj ekle.'], i: [DEFT('@0:hal'), ...YER('@0:altına')]},
    's4-sira': {c: ['Çizen fonksiyon bir sayı ister, sen halin adını verdin. Kaç sıra kalkacağını en üstteki tablodan al.'], i: [...YER('@0'), ['@0:tablodan', 'fare', '1:SIRA']]},
    's4-ciz': {c: ['Defter doğru, haber de geldi. Ama çubuklar yerinde duruyor. Son iş, kapıyı yeni hale göre çizmek.'], i: [['@0:çubuklar', 'fare', 'oyun'], ...YER('@0:son')]},
    's4-iki': {c: ['Her şey çalışıyor! Ama deftere iki ayrı yerden yazılıyor. Kalem tek kişide kalsın, fazla olanı sil.'], i: YER('@0:iki')},
    's4-ipucu': {c: ['Kapı herkesin. Olaydan sunucuyu, sunucudan defteri iste, kapı satırına yeni hali koy.'], i: [['@0:kapı#2', 'fare', '5:"kapi"']]},
    's4-ipucu2': {c: ['Üç satır yeter. Biri deftere yazar, biri haber verir, biri çizer. Çizen, sayıyı tablodan köşeli parantezle alır.'], i: [['@0:tablodan', 'fare', '1:SIRA']]},
    's4-goster': {gosteri: true, kod: B4, ortam: KALE(), duzen: 'esit', c: [
      ['Hali deftere yazıyorum, haber veriyorum, tablodaki sayıyla çiziyorum.', null, 0.2], ['Basıyorum. Açılıyor, sonra açık. Defter de onunla değişiyor.', null, 0.3],
    ], i: [['@0:deftere', 'yaz', 10, '    ' + KOY], ['@0:haber', 'ekle', 10, '    ' + HABER], ['@0:tablodaki', 'ekle', 11, '    ' + CIZDIR], BAS('@1'), BAS('@1:sonra'), DEFT('@1:defter')]},
    // ---- 5. Giriş ve çıkış ----
    's5-dogru': {c: ['Piston sesini duydun mu? Giriş işi o. İki kez daha basıyorum.', ['İşte uyarı! Açık halden çıkarken kendiliğinden geldi.', null, 0.3]], i: [KUT, BAS('@0:iki'), BAS('@0:basıyorum'), SOH('@1')]},
    's5-bos': {c: ['Kapı işliyor, ama ses de uyarı da yok. İki tablo hazır, onları çağıran iki satırı ekle.'], i: [['@0:tablo', 'fare', '4:GIRIS'], ['@0:çağıran', 'isaret', '21:var eski = hal(c);']]},
    's5-nokta': {c: ['Noktayla yazınca tabloda gerçekten o adda bir satır arar. Kutunun içindeki adla aramak için köşeli parantez koy.'], i: YER('@0:köşeli')},
    's5-olay': {c: ['İşi çağırdın, ama eline olayı vermedin. Ses de mesaj da onunla çıkıyor. Parantezin içine ekle.'], i: YER('@0:parantezin')},
    's5-yoksa': {c: ['Kapalı halin çıkış işi yok. Olmayan işi çağırınca script durdu. Çağırmadan önce var mı diye sor.'], i: YER('@0')},
    's5-girisyok': {c: ['İlk basışta çalıştı. Ama kapanıyor halinin giriş işi yok, üçüncü basışta script durur. Burada da var mı diye sor.'], i: YER('@0:burada')},
    's5-gec': {c: ['Eski hali, defter değiştikten sonra okuyorsun. O zaman eski de yeni oluyor. O satırı en üste geri al.'], i: YER('@0')},
    's5-giriseski': {c: ['Giriş işi, girilen hale bakmalı. Sen çıktığın hale baktın. Köşeli parantezin içine yeniyi koy.'], i: YER('@0:köşeli')},
    's5-cikisyeni': {c: ['Uyarı, kapı daha açılırken geldi. Çıkış işi, çıktığın eski hale bakmalı.'], i: [SOH('@0'), ...YER('@0:çıkış')]},
    's5-cagir': {c: ['İşi tabloda buldun, ama çalıştırmadın. Sonuna parantez aç, içine olayı ver.'], i: YER('@0:sonuna')},
    's5-yarimcikis': {c: ['Sesler geldi! Çıkış işi kaldı. Onu eski hali okuduğun satırın altına, defter değişmeden yaz.'], i: YER('@0:eski')},
    's5-yarimgiris': {c: ['Çıkış işi tamam! Şimdi giriş işi. Çizimin altına, yeni halin adıyla aynı kalıbı yaz.'], i: YER('@0:çizimin')},
    's5-ipucu': {c: ['Tabloda eski halin bir işi varsa, onu olayla çağır. Hepsi tek satıra sığar.'], i: [['@0:tabloda', 'fare', '10:CIKIS']]},
    's5-ipucu2': {c: ['Aynı kalıbı en sona, giriş tablosu ve yeni hal ile bir daha yaz.'], i: [['@0:giriş', 'fare', '4:GIRIS']]},
    's5-goster': {gosteri: true, kod: B5, ortam: KALE(), duzen: 'esit', c: [
      ['Defter değişmeden, eski halin çıkış işi. Varsa çalışır.', null, 0.2], ['En sonda da yeni halin giriş işi.', null, 0.2], ['Üç kez basıyorum. Üçüncüde uyarı geldi!', null, 0.3],
    ], i: [['@0:eski', 'ekle', 22, '    ' + CIK5 + '\n'], ['@1:yeni', 'ekle', 27, '\n    ' + GIR5], BAS('@2'), BAS('@2:basıyorum'), BAS('@2:üçüncüde'), SOH('@2:uyarı')]},
    // ---- 6. Süreli haller ----
    's6-dogru': {c: ['Bir turu kendi başına tamamladı! Şimdi düğmeye üst üste basıyorum.', ['Umursamıyor bile. Turunu bitirmeden yenisine başlamıyor.', null, 0.2]], i: [KUT, BAS('@0:düğmeye'), BAS('@0:üst'), BAS('@0:basıyorum'), ['@1', 'fare', 'oyun'], SOH('@1:turunu')]},
    's6-bos': {c: ['İki fonksiyonun da içi boş. Geçişten başla, geçen adımda yazdığın üç satır burada da aynı.'], i: [['@0:geçişten', 'isaret', '10:function gec(c, yeni)']]},
    's6-hemen': {c: ['Geçiş, süreyi beklemeden hemen çalıştı, bütün haller bir anda geçti. Onu bir fonksiyonun içine sar, öyle ver.'], i: YER('@0:onu')},
    's6-nereye': {c: ['Süre dolunca geçiş çağrılacak, ama hangi hale geçeceğini bilmiyor. Küçük bir fonksiyonun içinde, sıradaki halle birlikte çağır.'], i: YER('@0:küçük')},
    's6-ters': {c: ['Soru ters dönmüş. Süresi olan hal burada çıkıyor, saati hiç kurulmuyor. Başına bir ünlem koy.'], i: YER('@0')},
    's6-durmaz': {c: ['Kapalı halin süresi yok, orada zamanlanacak bir şey de yok. Zamanlamadan önce süresi var mı diye sor, yoksa çık.'], i: YER('@0:zamanlamadan')},
    's6-gecbos': {c: ['Düğme ilk itmeyi verdi. Ama geçiş fonksiyonunun içi boş, kapı duymuyor. Hali orada yaz, söyle, çiz.'], i: YER('@0:geçiş')},
    's6-mainbos': {c: ['Düğmeye basıldı, ama kapı kıpırdamadı. Ana fonksiyonda, kapı kapalıysa açılmaya başlat.'], i: YER('@0:ana')},
    's6-kosul': {c: ['Koşul hiç tutmuyor, kapı ilk adımı atamıyor. Kapının o anki halini, hal fonksiyonuna sor.'], i: [...YER('@0'), ['@0:hal', 'fare', '5:hal']]},
    's6-suresiz': {c: ['İlk geçiş oldu! Ama kapı açılırken kaldı, onu ileri iten yok. Süresi dolunca sıradaki hale geçmesini kur.'], i: YER('@0:süresi')},
    's6-ayni': {c: ['Süre doldu, ama kapı yine aynı hale geçti. Sıradaki halin adını tablodan al.'], i: [...YER('@0'), ['@0:tablodan', 'fare', '3:SONRAKI']]},
    's6-haber': {c: ['Kapı kusursuz dönüyor, ama sessiz. Her geçişte yeni hali sohbete yazdır.'], i: [SOH('@0:sessiz'), ...YER('@0:yeni')]},
    's6-kosulsuz': {c: ['Tur dönüyor! Ama her basış yeni bir tur daha başlatıyor. Düğme yalnız kapı kapalıyken itsin.'], i: YER('@0:düğme')},
    's6-ciz': {c: ['Defterde haller dönüyor, çubuklar ise yerinde duruyor. Geçişte kapıyı da çiz.'], i: [['@0:çubuklar', 'fare', 'oyun'], ...YER('@0:geçişte')]},
    's6-ipucu': {c: ['Geçişin sırası şöyle. Yaz, söyle, çiz. Süresi yoksa çık, varsa sıradakini zamanla.'], i: [['@0:süresi', 'fare', '2:SURE']]},
    's6-ipucu2': {c: ['Zamanlayan emir iki şey ister, kaç tick ve bir fonksiyon. O fonksiyonun içinde sıradaki hale geçersin.'].map((x) => [x, x.replace('tick', 'tik')]), i: [['@0:sıradaki', 'fare', '3:SONRAKI']]},
    's6-goster': {gosteri: true, kod: B6, ortam: KALE(), duzen: 'esit', c: [
      ['Bildiğin üç satır. Süresi yoksa çık. Varsa sıradaki hale geçişi zamanla.', null, 0.2], ['Ana fonksiyonda tek soru var. Kapı kapalı mı?', null, 0.2], ['Basıyorum. Açılıyor, bekliyor, iniyor.', null, 0.3],
    ], i: [['@0:üç', 'yaz', 12, '    ' + KOY], ['@0:üç', 'ekle', 12, IC([HABER, CIZDIR]).join('\n')], ['@0:süresi', 'ekle', 14, '\n    ' + DUR6], ['@0:sıradaki', 'ekle', 16, '\n    ' + KUR6], ['@1:tek', 'yaz', 23, '    ' + ANA6], BAS('@2'), ['@2:açılıyor', 'fare', 'oyun'], DEFT('@2:bekliyor')]},
    // ---- 7. Kilit ----
    's7-dogru': {c: ['Kapı kilitli! Anahtarı eline alıp bir daha basıyorum.', ['Açıldı! Beşinci hal geldi, tek bir bayrak bile eklemedin.', null, 0.3]], i: [KUT, SOH('@0:kilitli'), ['@0:anahtarı', 'panelbas', 'el/0'], BAS('@0:basıyorum'), ['@1', 'kutla', 'oyun'], DEFT('@1:hal')]},
    's7-ilk': {c: ['Kapı hâlâ kilitsiz başlıyor. Hali okuyan fonksiyonun sonundaki ilk değeri kilitli yap.'], i: [['@0:hali', 'fare', '7:kapali'], ['@0:sonundaki', 'isaret', '7:"kapali"']]},
    's7-kimin': {c: ['Anahtara bakan fonksiyon, kimin eline bakacağını bilmiyor. Parantezin içine oyuncuyu koy.'], i: YER('@0:parantezin')},
    's7-parantez': {c: ['Bir soru, parantezi olmadan yazılmış. Öyle olunca cevap hep evet çıkar. Sonuna parantezini koy.'], i: YER('@0:sonuna')},
    's7-bayrak': {c: ['Bak, attığımız bayrak geri geldi. Kilit ayrı bir kutu değil, kapının beşinci hali. O kutuyu sil, geçiş fonksiyonuyla kilitli hale geç.'], i: YER('@0:o')},
    's7-ters': {c: ['Koşul ters dönmüş, anahtarı olana kilitli diyorsun. Başına bir ünlem koy, anahtarı olmayana denk gelsin.'], i: YER('@0:başına')},
    's7-mesaj': {c: ['Kapı kilitli başladı. Ama anahtarı olmayan basınca hiç cevap almıyor. Kilitli halde ona neden açılmadığını söyle.'], i: YER('@0:kilitli#2')},
    's7-durmadi': {c: ['Mesaj gitti, ama kapı yine de açıldı. Mesajı gönderdiğin yerde fonksiyondan çık.'], i: [DEFT('@0:kapı'), ...YER('@0:mesajı')]},
    's7-acmiyor': {c: ['Kilit sağlam, hatta fazla sağlam. Anahtarı olana da açılmıyor. Kilitli halde anahtar varsa açılmaya geçir.'], i: YER('@0:kilitli')},
    's7-kilitle': {c: ['Anahtar kapıyı açıyor, güzel. Şimdi tersi. Kapalı kapıya eğilip anahtarla basan, onu kilitlesin.'], i: YER('@0:kapalı')},
    's7-yalnizanahtar': {c: ['Eğilmeden basınca da kilitlendi. Anahtar tek başına yetmesin, oyuncu eğiliyor mu diye de sor.'], i: YER('@0:oyuncu')},
    's7-acilmaz': {c: ['Kapalı kapı düz basınca açılmıyor. Kapalı halin iki çıkışı var, biri kilit, öteki açılmak.'], i: YER('@0:kapalı#2')},
    's7-acikken': {c: ['Kapı açıkken basınca da bir şeyler oluyor. Son dal her hale uyuyor. Orada yalnız kapalı mı diye sor.'], i: YER('@0:son')},
    's7-yalnizegil': {c: ['Eğilen herkes kapıyı kilitliyor, elinde anahtar olmasa bile. İki koşulu ve ile bağla.'], i: YER('@0:iki')},
    's7-ipucu': {c: ['Hali bir kutuya al, sonra sor. Kilitliyse, anahtarı olmayana mesaj gönder ve çık. Olanın kapısı açılsın.'], i: [['@0:hali', 'fare', '23:var p']]},
    's7-ipucu2': {c: ['Kapalı halde tek satır yeter. Eğiliyor ve anahtarı varsa kilitli, yoksa açılıyor.'], i: [['@0:kapalı', 'fare', '25:kapali']]},
    's7-goster': {gosteri: true, kod: B7, ortam: KALE(KILIT), duzen: 'esit', c: [
      ['Kapı kilitli başlasın. Hali de bir kutuya alıyorum.', null, 0.2], ['Kilitliyse, anahtarı olmayana söyle ve çık. Olana aç.', null, 0.2], ['Kapalıysa, eğilen ve anahtarı olan kilitler. Ötekiler açar.', null, 0.2], ['Elim boş, kilitli. Anahtarla basıyorum, açıldı!', null, 0.3],
    ], i: [['@0:kilitli', 'degistir', 7, '"kapali"', '"kilitli"'], ['@0:hali', 'degistir', 23, 'c.getSubject();', 'c.getSubject(),\n        h = hal(c);'], ['@1:kilitliyse', 'degistir', 26, ANA6, DAL7().slice(3, 9).join('\n    ').replace(/\n {4}\n/g, '\n\n')], ['@2:kapalıysa', 'ekle', 31, IC(DAL7().slice(9)).join('\n')], BAS('@3'), ['@3:anahtarla', 'panelbas', 'el/0'], BAS('@3:basıyorum'), ['@3:açıldı', 'fare', 'oyun']]},
  },
  dene: {
    1: [
      ['s1-bos', B1], ['s1-p', K1(YAZ1.replace('c.send', 'p.send'))], ['s1-arti', K1('c.send("açık: " acik + ", açılıyor: " + aciliyor + ", kapanıyor: " + kapaniyor);')], ['s1-ayri', K1(['c.send("açık: " + acik);', 'c.send("açılıyor: " + aciliyor);', 'c.send("kapanıyor: " + kapaniyor);'])], ['s1-elle', K1('c.send("açık: false, açılıyor: true, kapanıyor: false");')], ['s1-tirnak', K1('c.send("açık: acik, açılıyor: aciliyor, kapanıyor: kapaniyor");')],
      ['s1-adsiz', K1('c.send(acik + ", " + aciliyor + ", " + kapaniyor);')], ['s1-eksik', K1('c.send("açık: " + acik);')], ['s1-duzeltti', K1(YAZ1, 'if (aciliyor) c.send("bekle");\nelse if (acik)')], ['s1-bicim', K1('c.send("açık = " + acik + " açılıyor = " + aciliyor + " kapanıyor = " + kapaniyor);')], ['s1-ipucu', IPU], ['s1-ipucu2', IPU],
      ['s1-dogru', K1(['var yazi = "açık: " + acik;', '', 'yazi += ", açılıyor: " + aciliyor + ", kapanıyor: " + kapaniyor;', 'c.send(yazi);'])],
    ],
    2: [['s2-dort', 0], ['s2-sekiz', 1], ['s2-ipucu', IPU], ['s2-dogru', 2]],
    3: [['tasi-ipucu', IPU], ['s3-dugme', [['tasi', 1, 2]]], ['s3-tavan', [['tasi', 2, 3]]], ['s3-gecilir', [['tasi', 3, 2]]], ['s3-iner', [['tasi', 4, 4]]], ['s3-yere', [['tasi', 5, 1]]], ['s3-dogru', [[1, 1], [2, 2], [3, 3], [4, 3], [5, 4]].map((x) => ['tasi', ...x])]],
    4: [
      ['s4-bos', B4], ['s4-olay', K4([KOY.replace('.getServer()', ''), HABER, CIZDIR])], ['s4-tirnak', K4([KOY.replace('"kapi"', 'kapi'), HABER, CIZDIR])], ['s4-kime', K4([KOY, HABER, 'ciz(SIRA[yeni]);'])], ['s4-sayi', K4([KOY.replace('setString', 'setNumber'), HABER, CIZDIR])], ['s4-oyuncu', K4([KOY.replace('getServer', 'getSubject'), HABER, CIZDIR])], ['s4-yeni', K4([KOY.replace(', yeni', ', "yeni"'), HABER, CIZDIR])],
      ['s4-ad', K4([KOY.replace('"kapi"', '"hal"'), HABER, CIZDIR])], ['s4-sabit', K4([KOY.replace(', yeni', ', "aciliyor"'), HABER, CIZDIR])], ['s4-defter', K4([HABER, CIZDIR])], ['s4-haber', K4([KOY, CIZDIR])], ['s4-koseli', K4([KOY, HABER, 'ciz(c, SIRA.yeni);'])], ['s4-sira', K4([KOY, HABER, 'ciz(c, yeni);'])], ['s4-ciz', K4([KOY, HABER])], ['s4-iki', K4(UC, ['var d = c.getServer().getStates();', '', 'if (hal(c) === "kapali") d.setString("kapi", "aciliyor");', ...ANA4].slice(0, 2).concat(['if (!d.has("kapi")) d.setString("kapi", "kapali");', '', ...ANA4]))],
      ['s4-ipucu', IPU], ['s4-ipucu2', IPU], ['s4-dogru', K4(['var d = c.getServer().getStates(),', '    eski = hal(c);', '', 'd.setString("kapi", yeni);', CIZDIR, 'c.send("§7Kapı: " + eski + ", sonra " + yeni);'])],
    ],
    5: [
      ['s5-bos', B5], ['s5-nokta', K5(...G5('if (CIKIS.eski) CIKIS.eski(c);', 'if (GIRIS.yeni) GIRIS.yeni(c);'))], ['s5-olay', K5(...G5('if (CIKIS[eski]) CIKIS[eski]();', 'if (GIRIS[yeni]) GIRIS[yeni]();'))], ['s5-yoksa', K5(...G5('CIKIS[eski](c);', 'GIRIS[yeni](c);'))], ['s5-girisyok', K5(...G5(CIK5, 'GIRIS[yeni](c);'))], ['s5-gec', K5(KOY, ESKI, '', CIK5, HABER, CIZDIR, GIR5)], ['s5-giriseski', K5(...G5(CIK5, GIR5.replaceAll('yeni', 'eski')))], ['s5-cikisyeni', K5(...G5(CIK5.replaceAll('eski', 'yeni'), GIR5))],
      ['s5-cagir', K5(...G5('if (CIKIS[eski]) CIKIS[eski];', GIR5))], ['s5-yarimcikis', K5(...G5(null, GIR5))], ['s5-yarimgiris', K5(...G5(CIK5))], ['s5-ipucu', IPU], ['s5-ipucu2', IPU], ['s5-dogru', K5(...G5('var is = CIKIS[eski];\n    if (is) is(c);', 'if (yeni in GIRIS) GIRIS[yeni](c);'))],
    ],
    6: [
      ['s6-bos', B6], ['s6-hemen', K6(GEC6(DUR6, 'c.scheduleScript(SURE[yeni], gec(c, SONRAKI[yeni]));'), ANA6)], ['s6-nereye', K6(GEC6(DUR6, 'c.scheduleScript(SURE[yeni], gec);'), ANA6)], ['s6-ters', K6(GEC6('if (SURE[yeni]) return;'), ANA6)], ['s6-durmaz', K6(GEC6(null), ANA6)], ['s6-gecbos', K6([''], ANA6)], ['s6-kosul', K6(GEC6(), 'if (c.kapi === "kapali") gec(c, "aciliyor");')], ['s6-mainbos', K6(GEC6(), '')], ['s6-suresiz', K6(GEC6(null, null), ANA6)], ['s6-ayni', K6(GEC6(DUR6, KUR6.replace('SONRAKI[yeni]', 'yeni')), ANA6)],
      ['s6-haber', K6(GEC6(DUR6, KUR6, [KOY, CIZDIR]), ANA6)], ['s6-kosulsuz', K6(GEC6(), 'gec(c, "aciliyor");')], ['s6-ciz', K6(GEC6(DUR6, KUR6, [KOY, HABER]), ANA6)], ['s6-ipucu', IPU], ['s6-ipucu2', IPU], ['s6-dogru', K6([...UC, '', 'if (SURE[yeni]) c.scheduleScript(SURE[yeni], function (c2) { gec(c2, SONRAKI[hal(c2)]); });'], ANA6)],
    ],
    7: [
      ['s7-ilk', B7], ['s7-kimin', K7(DAL7([KILITLI.replace('(p)', '()'), '', AC7]))], ['s7-parantez', K7(DAL7(undefined, [KAPALI.replace('isSneaking()', 'isSneaking')]))], ['s7-bayrak', K7([...P7, 'if (p.isSneaking() && anahtarVar(p)) { kilitli = !kilitli; return; }', 'if (kilitli && !anahtarVar(p)) return p.send("Kapı kilitli");', ANA6], 'kapali', ['var kilitli = true;'])], ['s7-ters', K7(DAL7([KILITLI.replace('!', ''), '', AC7]))],
      ['s7-mesaj', K7(DAL7(['if (anahtarVar(p)) ' + AC7]))], ['s7-durmadi', K7(DAL7([KILITLI.replace('return ', ''), '', AC7]))], ['s7-acmiyor', K7(DAL7([KILITLI]))], ['s7-kilitle', K7(DAL7(undefined, [AC7]))], ['s7-yalnizanahtar', K7(DAL7(undefined, [KAPALI.replace('p.isSneaking() && ', '')]))], ['s7-acilmaz', K7(DAL7(undefined, ['if (p.isSneaking() && anahtarVar(p)) gec(c, "kilitli");']))],
      ['s7-acikken', K7(DAL7(undefined, undefined, 'else'))], ['s7-yalnizegil', K7(DAL7(undefined, [KAPALI.replace(' && anahtarVar(p)', '')]))], ['s7-ipucu', IPU], ['s7-ipucu2', IPU], ['s7-dogru', K7([...P7, 'if (h === "kilitli" && !anahtarVar(p)) p.send("Kapı kilitli");', 'else if (h === "kilitli") gec(c, "aciliyor");', 'else if (h === "kapali" && p.isSneaking() && anahtarVar(p)) gec(c, "kilitli");', 'else if (h === "kapali") gec(c, "aciliyor");'])],
    ],
  },
}));
