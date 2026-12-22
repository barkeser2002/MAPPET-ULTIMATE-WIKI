// 72. ders: bozuk kayıt. Kenara koymak, nesne mi diye bakmak, bir önceki sağlam kopya. Sahneler: kütüphane çırağı, dağcının kancası. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const ic = (l) => l.map((x) => (x ? '    ' + x : x)), DEG = (dizi, a, b) => dizi.map((x) => x.replace(a, b));
const F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'], BLOK = (bas, ...s) => [bas, '{', ...ic(s), '}'], NAL = (x) => [x, x.replace(/null/g, 'nal')];
const YENI = '{ seviye: 1, altin: 0 }', OZNE = ['var p = c.getSubject(),', '    profil = profilOku(p);', '', 'profil.altin += 10;'], SOYLE = 'p.send("Seviye " + profil.seviye + ", altın " + profil.altin);';
// ---- 1. adım: kenara koy ----
const COZ = 'return JSON.parse(yazi);', KENAR = 's.setString("profil_bozuk", yazi);', KAYIT = 'mappet.getLogger().error("Bozuk profil: " + p.getName() + " (" + e.message + ")");', DON = `return ${YENI};`;
const K1 = (...l) => [...F('profilOku(p)', 'var s = p.getStates(),', '    yazi = s.getString("profil");', '', `if (!yazi) return ${YENI};`, '', ...l), '', ...F('main(c)', ...OZNE, 'p.getStates().setString("profil", JSON.stringify(profil));', SOYLE)];
const TUT = (...l) => K1(...BLOK('try', COZ), ...BLOK('catch (e)', ...l)), B1 = K1(COZ), C1 = TUT(KENAR, KAYIT, '', DON);
const O1 = {defterGoster: true, defter: {profil: '{"seviye":42,"altin":900'}}, OS = {defterGoster: true, defter: {profil: '{"seviye":42'}};
// ---- 3. adım: son sağlam kopya ----
const COZUMLE = F('cozumle(yazi)', ...BLOK('try', 'var k = JSON.parse(yazi);', '', 'return k && typeof k === "object" ? k : null;'), ...BLOK('catch (e)', 'return null;'));
const ASIL = 'cozumle(s.getString("profil"))', ONCEKI = 'cozumle(s.getString("profil_onceki"))', YAZ = 's.setString("profil", JSON.stringify(profil));', KOPYA = 'if (cozumle(eski)) s.setString("profil_onceki", eski);', ESKI = ['var s = p.getStates(),', '    eski = s.getString("profil");', ''];
const K3 = (oku, yaz) => [...COZUMLE, '', ...F('profilOku(p)', 'var s = p.getStates();', '', ...oku), '', ...F('profilYaz(p, profil)', ...yaz), '', ...F('main(c)', ...OZNE, 'profilYaz(p, profil);', SOYLE)];
const HAZIRYAZ = ['p.getStates().setString("profil", JSON.stringify(profil));'], OKU3 = [`return ${ASIL} || ${ONCEKI} || ${YENI};`], B3 = K3([`return ${ASIL};`], HAZIRYAZ), C3 = K3(OKU3, [...ESKI, KOPYA, '', YAZ]);
const O3 = {defterGoster: true, defter: {profil: '{"seviye":42', profil_onceki: '{"seviye":41,"altin":850}'}};
// ---- Örnekler: elma çantası, tek sayılık kayıt, sırası karışık yedek ----
const CANTA = (...l) => [...F('cantaOku(p)', 'var s = p.getStates(),', '    yazi = s.getString("canta");', '', ...l), '', ...F('main(c)', 'var p = c.getSubject(),', '    canta = cantaOku(p);', '', 'canta.elma++;', 'p.getStates().setString("canta", JSON.stringify(canta));', 'p.send("§aElma: §f" + canta.elma);')];
const HAM = CANTA(COZ), BOS = CANTA(...BLOK('try', COZ), ...BLOK('catch (e)', 'return { elma: 0 };')), OC = {defterGoster: true, defter: {canta: '{"elma":640'}}, OC2 = {...OC, sira: 2}; // aynı ortam yeniden kurulmaz, sira dünyayı baştan başlatır
const BES = [...F('oku(yazi)', ...BLOK('try', 'var k = JSON.parse(yazi);', '', 'return k;'), ...BLOK('catch (e)', 'return { altin: 0 };')), '', ...F('main(c)', 'var kayit = oku("5");', '', 'c.getSubject().send("Altın: " + (kayit.altin + 10));')];
const TEK = F('main(c)', 'var p = c.getSubject(),', '    s = p.getStates(),', '    eski = s.getString("canta"),', '    canta = JSON.parse(eski);', '', 'canta.elma++;', '', 's.setString("canta", JSON.stringify(canta));', 'p.send("§aElma: §f" + canta.elma);'), OT = {defterGoster: true, defter: {canta: '{"elma":640}'}};
const TERS = F('main(c)', 'var p = c.getSubject(),', '    s = p.getStates();', '', "s.setString(\"canta\", '{\"elma\":641}');", 's.setString("canta_onceki", s.getString("canta"));', 'p.send("§aKaydettim.");');
// ---- Tahta: kütüphane (ocak x 4..5, sandık x -3) ----
const KUTU3 = (blok, [x1, x2], [y1, y2], [z1, z2]) => { const l = [], [id, ...ek] = [blok].flat(); for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([id, x, y, z, ...ek]); return l; };
const KITAPLIK = [...KUTU3('air', [-9, 10], [64, 72], [0, 12]), ...KUTU3('planks', [-8, 9], [63, 63], [2, 10]), ...KUTU3('bookshelf', [-8, 9], [64, 68], [9, 9]), ...KUTU3('quartz_block', [-1, 2], [64, 68], [9, 9]), ...KUTU3('brick_block', [3, 6], [64, 68], [8, 8]), ...KUTU3('lava', [4, 5], [64, 65], [8, 8]), ['chest', -3, 64, 8], ['chest', -4, 64, 8], ['glowstone', -2, 68, 8], ['glowstone', 2, 68, 8]];
const CIRAK = (bas, bit, yol, el, ek = {}) => ({tur: 'villager', x: yol[0][1], z: yol[0][2], yon: 180, bas, bit, yol, el, ...ek});
const ATES = (an, k) => ['flame', 'lava', 'smoke'].map((ad, i) => [`${an}+${k + i * 5}`, ad, 5, 65.4, 7.8, 30, 0.5, 0.1]);
// ---- Tahta: dağcı. Basamaklar sağa doğru yükselir ----
const BASAMAK = [[4, 64], [2, 66], [0, 68], [-2, 70]], KAYA = [...KUTU3('air', [-9, 10], [64, 76], [0, 14]), ...KUTU3('stone', [-7, 9], [64, 73], [9, 9]), ...BASAMAK.slice(1).flatMap(([x, y]) => KUTU3('stonebrick', [x, x], [y - 1, y - 1], [7, 8]))];
const KANCA = (i, blok) => [[blok, BASAMAK[i][0] - 1, BASAMAK[i][1] + 1, 8]];
const DUR = (i, bas, bit, ek = {}) => ({tur: 'villager', x: BASAMAK[i][0] + 0.5, z: 7.4, y: BASAMAK[i][1], yon: 180, bas, bit, ...ek});
/** Bir basamaktan ötekine: iki karede bir yeni yer */
const ZIPLA = (a, b, an, n = 6, tepe = 1) => Array.from({length: n}, (_, i) => { const t = (i + 0.5) / n, [x1, y1] = BASAMAK[a], [x2, y2] = BASAMAK[b]; return {tur: 'villager', x: x1 + (x2 - x1) * t + 0.5, z: 7.4, y: y1 + (y2 - y1) * t + 4 * tepe * t * (1 - t), yon: 180, bas: `${an}+${i * 2}`, bit: `${an}+${i * 2 + 2}`}; });

export default ders({
  slug: 'bozuk-kayit', no: 72, seviye: 'zor', baslik: 'Bozuk kayıt',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kod: C1, ortam: OS, duzen: 'esit', on: 0.9, art: 0.9, c: [
      'Bu oyuncu kırk ikinci seviyede, ama kaydının sonu kopmuş. Kod bunu okuyamaz.',
      ['Çalıştırıyorum. Oyun devam ediyor, kopuk yazı da ayrı bir sayfada duruyor. Hiçbir şey silinmedi!', null, 0.2],
    ], i: [['@0:kaydının', 'isaret', 'defter', '@0:kopmuş'], ['@0:kopmuş', 'etiket', 'defter', 'sonda } yok', 'pembe', '@1:oyun'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:devam', 'fare', 'sohbet'], ['@1:ayrı', 'isaret', 'defter', '@son'], ['@1:hiçbir', 'kutla', 'defter']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'esit', on: 0.3, art: 0.9, c: [
      ['Daha iyisi de var. Kayıt bozuksa kod bir önceki sağlam kopyaya dönüyor. Kırk birinci seviye, sekiz yüz altmış altın!', null, 0.2],
    ], i: [['@0:sağlam', 'isaret', 'defter', '@0:kırk'], ['@0:dönüyor', 'tikla', 'calistir'], ['@0:sekiz', 'fare', 'sohbet'], ['@0:altmış', 'kutla', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste eski kaydı bugünkü biçime taşıdın. Peki kayıt hiç okunmuyorsa?',
      'Bugün bozuk kaydı kenara koyacaksın, okunan şeyin gerçekten kayıt olduğuna bakacaksın, bir de yedeğe döneceksin.',
    ], perde: {gorsel: GIRIS(72, 'Zor', 'Bozuk kayıt', [['Bozuk kaydı kenara koy', '@1:kenara'], ['Bu gerçekten bir kayıt mı?', '@1:okunan'], ['Son sağlam kopyaya dön', '@1:yedeğe']])}},
    {ad: 'kopuk', kisim: 'anlat', bolum: 'Kopuk bir kayıt', gosteri: true, adim: 1, kod: HAM, ortam: OC, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bu oyuncu altı ayda altı yüz kırk elma toplamış. Biri kaydı elle düzeltirken sondaki süslü parantezi silmiş.',
      ['Çalıştırıyorum. Kırmızı hata! Tek işaret yüzünden oyuncu artık hiç oynayamıyor.', null, 0.3],
    ], i: [['@0:altı#2', 'isaret', 'defter', '@0:sondaki'], ['@0:sondaki', 'etiket', 'defter', 'sonda } yok', 'pembe', '@1:kırmızı'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:kırmızı', 'fare', 'hata'], ['@1:tek', 'odak', [6]]]},
    {ad: 'boscanta', kisim: 'anlat', gosteri: true, adim: 1, kod: HAM, ortam: OC, duzen: 'esit', on: 0.4, art: 1.1, c: [
      ['Akla ilk gelen çözüm şu. Okuyamadıysam boş çantayla başlarım.', null, 0.3],
      ['Çalıştırıyorum. Hata gitti, ne güzel! Ama deftere bak.', null, 0.3],
      'Altı yüz kırk elmanın yerinde tek elma yazıyor. Boş çanta eski yazının üstüne yazıldı, geri dönüş yok.',
    ], i: [
      ['@0:okuyamadıysam', 'ekle', 5, '    try\n    {'], ['@0:okuyamadıysam', 'arasina', 8, 'return', '    '], ['@0:boş', 'ekle', 8, '    }\n    catch (e)\n    {\n        return { elma: 0 };\n    }'],
      ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:hata', 'fare', 'sohbet'], ['@1:deftere', 'etiket', 'defter', 'eskisi gitti!', 'pembe', '@2:boş'], ['@2:boş', 'odak', [12]], ['@2:üstüne', 'fare', '22:setString'],
    ]},
    {ad: 'cirak', kisim: 'anlat', bolum: 'İki çırak', gosteri: true, adim: 1, kod: HAM, ortam: OC, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Kütüphaneye yeni bir çırak gelmiş. Okuyamadığı defteri ocağa atıyor, rafa boş bir defter koyuyor.',
      'Raflar tertemiz! Ama yaktığı defterin yalnız son sayfası ıslanmıştı.',
      'İkinci çırak üç iş yapıyor. Islak defteri sandığa kaldırıyor, ustasına haber veriyor, sonra boş defterle devam ediyor.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 40, w: 1740, h: 740, ad: 'Kütüphane', gir: 2, bak: [[0, 1, 2.2, 0, 6, 1.9]], ek: [[0, KITAPLIK]], canlilar: [
        CIRAK(0, '@0:ocağa+14', [[0, 1, 5.6], ['@0:okuyamadığı', 1, 5.6], ['@0:ocağa', 4.6, 6.8]], 'book'), CIRAK('@0:ocağa+14', '@1:yaktığı-4', [['@0:ocağa+14', 4.6, 6.8], ['@0:rafa', 4.6, 6.8], ['@0:koyuyor', 1, 5.6]], undefined, {salla: ['@0:koyuyor']}),
        CIRAK('@1:yaktığı-4', '@2', [['@1:yaktığı-4', 1, 5.6], ['@1:yaktığı+20', 1, 5.6]], undefined, {unlem: '@1:yaktığı'}), CIRAK('@2', '@2:kaldırıyor+12', [['@2', 1, 5.6], ['@2:ıslak', 1, 5.6], ['@2:sandığa+8', -2.6, 6.6]], 'book', {}), CIRAK('@2:kaldırıyor+12', '@2:boş', [['@2:kaldırıyor+12', -2.6, 6.6], ['@2:haber', 0, 5.4]], 'paper', {salla: ['@2:haber', '@2:veriyor']}), CIRAK('@2:boş', undefined, [['@2:boş', 0, 5.4], ['@2:devam', 1.2, 5.2]], 'book'),
      ], parcacik: [...ATES('@0:ocağa', 14), ...ATES('@0:ocağa', 34), ['@2:kaldırıyor', 'happyVillager', -2.5, 65.2, 7.6, 24, 0.5, 0.1], ['@2:haber', 'note', 0, 66.2, 5.2, 10, 0.4, 0.1]]},
      ...[['Yeni çırak', 6, '@0:okuyamadığı', 'mavi'], ['Okunmadı mı? Ocağa!', '@0:okuyamadığı', '@1:yaktığı', 'pembe'], ['İçinde altı aylık emek vardı', '@1:yaktığı', '@2', 'sari'], ['İkinci çırak', '@2', '@2:ıslak', 'mavi'], ['1. Kenara koy', '@2:ıslak', '@2:ustasına', 'yesil'], ['2. Günlüğe yaz', '@2:ustasına', '@2:sonra', 'yesil'], ['3. Boş kayıtla devam et', '@2:sonra', undefined, 'yesil']].map(([yazi, an, son, r]) => ({t: 'buyuk', x: 90, w: 1740, y: 830, yazi, punto: 124, r, an, son})),
    ]}},
    {ad: 'kenar', kisim: 'anlat', bolum: 'Kenara koy', gosteri: true, adim: 1, kod: BOS, ortam: OC2, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Aynısını kodda yapalım. Yakalayan bloğun başında, ham yazıyı başka bir sayfaya kopyalıyorum.', null, 0.3],
      ['Çalıştırıyorum. Oyuncu yine sıfırdan başladı, ama altı yüz kırk elma sandıkta duruyor.', null, 0.3],
      'Yarın sen gelirsin, eksik parantezi koyarsın, hepsini geri verirsin.',
    ], i: [
      ['@0:yakalayan', 'fare', '10:catch'], ['@0:ham', 'ekle', 11, '        s.setString("canta_bozuk", yazi);'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:sıfırdan', 'fare', 'sohbet'], ['@1:sandıkta', 'etiket', 'defter', 'eski yazı güvende', 'yesil', '@son'], ['@2:hepsini', 'kutla', 'defter'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Ham yazıyı profil bozuk sayfasına kopyala, günlüğe de hata olarak yaz.',
      'Sonra birinci seviye ve sıfır altınla devam et. Okunan sağlam kayda ise hiç dokunma.',
    ], i: [['@0:ham', 'fare', '4:yazi'], ['@0:kopyala', 'fare', 'gorev'], ['@0:hata', 'isaret', '8:' + COZ], ['@1:birinci', 'fare', '6:return']]},
    // ---- Okunuyor ama kayıt değil ----
    {ad: 'soru', soru: 2, duzen: 'soru', bolum: 'Bozuk ama okunuyor', c: [NAL('Bir tuzak daha. Kayıtta yalnız null yazsa ya da yalnız beş yazsa, okuma hata vermez. Peki altını istediğin satırda ne olur?')]},
    {ad: 'zarf', kisim: 'anlat', gosteri: true, adim: 1, kod: BES, ortam: {}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Deneyelim. Kayıt yerine yalnız beş var. Ekrana NaN geldi, yakalayan blok ise hiç çalışmadı.', 'Deneyelim. Kayıt yerine yalnız beş var. Ekrana nan geldi, yakalayan blok ise hiç çalışmadı.', 0.2],
      'Çünkü yazımı kusursuz. Zarf düzgün kapanmış, ama içinden mektup yerine market fişi çıktı!',
      ['Zarfı açınca içine de bakıyorum. Nesne değilse hatayı kendim fırlatıyorum.', null, 0.3],
      ['Çalıştırıyorum. Aynı blok onu da yakaladı, on altın.', null, 0.2],
    ], i: [
      ['@0:beş', 'fare', '17:"5"'], ['@0:beş', 'tikla', 'calistir'], ['@0:geldi', 'fare', 'sohbet'], ['@0:yakalayan', 'odak', [9, 10, 11, 12]], ['@1', 'odak', null], ['@1:yazımı', 'fare', '5:JSON.parse'], ['@1:market', 'etiket', '17:"5"', 'kayıt değil!', 'pembe', '@2'],
      ['@2:içine', 'yaz', 6, '        if (!k || typeof k !== "object")\n            throw new Error("kayıt değil");\n'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:yakaladı', 'fare', 'sohbet'], ['@3:on', 'kutla', 'sohbet'],
    ]},
    // ---- Son sağlam kopya ----
    {ad: 'dagci', kisim: 'anlat', bolum: 'Alttaki kanca', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Sıfırdan başlamak yine de acı. Dağcıya bakalım. Yukarı çıkarken yeni kancasını takar, ama bir alttakini sökmez.',
      'Üstteki kanca koptu! Dağcı yalnız bir basamak düştü, yere kadar değil.',
      'Kayıtta alttaki kanca, bir önceki sağlam kopyadır. Asıl kayıt bozulursa altı ay yerine on dakika kaybedersin.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 40, w: 1740, h: 760, ad: 'Dağ', gir: 2, bak: [[0, 1.5, 0.4, 0, 3, 4.4]], ek: [[0, KAYA], ['@0:yukarı+14', KANCA(1, 'glowstone')], ['@0:yeni+14', KANCA(2, 'glowstone')], ['@0:bir+14', KANCA(3, 'glowstone')], ['@1:koptu', [...KANCA(3, 'air'), ...KUTU3('air', [-2, -2], [69, 69], [7, 8])]]],
        canlilar: [DUR(0, 0, '@0:yukarı'), ...ZIPLA(0, 1, '@0:yukarı'), DUR(1, '@0:yukarı+12', '@0:yeni'), ...ZIPLA(1, 2, '@0:yeni'), DUR(2, '@0:yeni+12', '@0:bir'), ...ZIPLA(2, 3, '@0:bir'), DUR(3, '@0:bir+12', '@1:koptu+4'), ...ZIPLA(3, 2, '@1:koptu+4'.replace('+4', ''), 6, 0.4).map((v, i) => ({...v, bas: `@1:koptu+${4 + i * 2}`, bit: `@1:koptu+${6 + i * 2}`})), DUR(2, '@1:koptu+16', undefined, {unlem: '@1:düştü'})],
        parcacik: [['@1:koptu', 'crit', -1.5, 70.5, 7.2, 30, 0.5, 0.2], ['@1:koptu', 'smoke', -1.5, 69.6, 7.2, 30, 0.6, 0.1], ['@1:koptu+16', 'cloud', 0.5, 68.2, 7.2, 20, 0.5, 0.05], ['@2:alttaki', 'happyVillager', 0.5, 69.4, 7.4, 24, 0.5, 0.1]]},
      ...[['Hep sıfırdan mı?', 6, '@0:dağcıya', 'pembe'], ['Dağcı nasıl tırmanır?', '@0:dağcıya', '@0:yeni', 'mavi'], ['Alttaki kancayı sökme', '@0:yeni', '@1', 'mavi'], ['Kanca koptu!', '@1:koptu', '@1:yalnız', 'pembe'], ['Yalnız bir basamak!', '@1:yalnız', '@2', 'yesil'], ['Alttaki kanca: profil_onceki', '@2', '@2:altı', 'sari'], ['6 ay yerine 10 dakika', '@2:altı', undefined, 'yesil']].map(([yazi, an, son, r]) => ({t: 'buyuk', x: 90, w: 1740, y: 850, yazi, punto: 124, r, an, son})),
    ]}},
    {ad: 'yedek', kisim: 'anlat', gosteri: true, adim: 3, kod: TEK, ortam: OT, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Bu kod her çalışmada bir elma ekliyor. Eski yazı şimdilik eski kutusunda duruyor.', null, 0.2],
      ['Yenisini yazmadan hemen üste bir satır koyuyorum. Eski yazı, önceki sayfasına gidiyor.', null, 0.3],
      ['Bir kez çalıştırdım. Bir kez daha.', null, 0.2],
      'Deftere bak. İkinci sayfa hep bir adım geriden geliyor. İşte alttaki kanca!',
    ], i: [
      ['@0:elma', 'fare', '8:elma++'], ['@0:eski', 'fare', '5:eski'], ['@0:eski', 'isaret', '5:eski = s.getString("canta")', '@1'], ['@1:hemen', 'ekle', 9, '    s.setString("canta_onceki", eski);'], ['@2:bir', 'tikla', 'calistir'], ['@2:daha', 'tikla', 'calistir'], ['@3:deftere', 'isaret', 'defter', '@3:geriden'], ['@3:geriden', 'etiket', 'defter', 'bir adım geride', 'yesil', '@son'], ['@3:alttaki', 'kutla', 'defter'],
    ]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 3, kod: TERS, ortam: OT, duzen: 'kod', c: ['Küçük bir deneme. Bu kodda iki sayfa hep aynı çıkıyor, yedek işe yaramıyor. Hangi satır bir üste geçmeli? Üstüne dokun.'],
      dokun: {dogru: ['7:s.setString("canta_onceki", s.getString("canta"));'], yakin: ["6:s.setString(\"canta\", '{\"elma\":641}');"], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'tuzak', kisim: 'anlat', bolum: 'Kopyalamadan sor', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.5, art: 1.1, c: [
      'Bir de şu an var. Asıl kayıt bozuk, yedek sağlam, sen yeni kaydı yazacaksın.',
      'Hiç sormadan kopyalarsan bozuk yazı yedeğin üstüne biner. İki kanca birden gider!',
      'O yüzden bir soru sor. Eldeki yazı sağlam mı? Sağlamsa kopyala, değilse yedeğe dokunma.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 330, y: 80, boy: 480, ad: 'profil', r: 'mavi', gir: 4, deger: [['@0:asıl', 'bozuk']]}, {t: 'kutu', x: 1110, y: 80, boy: 480, ad: 'profil_onceki', r: 'yesil', gir: 8, deger: [['@0:yedek', 'sağlam'], ['@1:biner', 'bozuk'], ['@2', 'sağlam']]},
      ...[['Şimdi yeni kayıt yazılacak', '@0:sen', '@1', undefined], ['Sormadan kopyaladın', '@1', '@1:iki', 'pembe'], ['İkisi de gitti!', '@1:iki', '@2', 'pembe'], ['Eldeki yazı sağlam mı?', '@2:eldeki', '@2:sağlamsa', 'sari'], ['Sağlamsa kopyala', '@2:sağlamsa', '@2:değilse', 'yesil'], ['Değilse yedeğe dokunma', '@2:değilse', undefined, 'yesil']].map(([yazi, an, son, r]) => ({t: 'buyuk', y: 840, yazi, punto: 124, r, an, son})),
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      NAL('Sıra sende. Hazır duran çözümle fonksiyonu, yazı sağlamsa kaydı veriyor, değilse null.'),
      'Okurken asıl kaydı dene, olmazsa öncekini, o da olmazsa varsayılanı.',
      'Yazarken de eldeki eski yazı sağlamsa onu öncekine kopyala, sonra yenisini yaz.',
    ], i: [['@0:çözümle', 'fare', '1:cozumle'], ['@0:sağlamsa', 'fare', '7:k : null'], ['@1:asıl', 'fare', '19:return'], ['@1:asıl', 'isaret', '19:return ' + ASIL + ';'], ['@2:yazarken', 'fare', '24:setString']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Bozuk kaydı kenara koy, üstüne yazma.',
      'Okunan her şey kayıt değildir, nesne mi diye bak.',
      'Yazarken bir önceki sağlam kopyayı tut.',
      'Bunlar günlük kazalar için. Büyük yangın için sunucunun kendi yedeğini de almayı unutma.',
    ], perde: {gorsel: OZET([['Bozuğu kenara koy, üstüne yazma.', '@0:bozuk'], ['Okudun. Peki nesne mi?', '@1'], ['Son sağlam kopyayı tut.', '@2'], ['Yangın için sunucu yedeği.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık kopuk bir parantez kimsenin altı ayını götüremez. Eline sağlık! Sıradaki derste kayıtları defterden çıkarıp scriptin kendi çekmecesine koyacaksın.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', baska: false, tani: {degismedi: 's1-ayni', eksik: 's1-izle', hicsohbet: 's1-izle'},
      durum: [
        {hata: null, kod: 'parse\\(\\s*yazi\\s*\\+', ad: 's1-tamir', yer: '~JSON.parse'}, {hata: null, yok: '\\btry\\b', ad: 's1-ayni', yer: '~JSON.parse'}, {hata: null, kod: '\\btry\\b', yok: '\\bcatch\\b', ad: 's1-catchsiz', yer: '~try'}, {hata: null, kod: 'mappet\\s*\\.\\s*error|getLogger\\s*\\.', ad: 's1-cagri', yer: '~mappet.', yazi: 'mappet.getLogger().error("...")'},
        {hata: null, kod: 'catch\\s*\\(\\w+\\)\\s*\\{[^}]*return[^;]*;\\s*(s\\.|mappet|p\\.)', ad: 's1-gec', yer: '~catch', yazi: 'return satırının altı hiç çalışmaz.'}, {hata: null, kod: 'catch\\s*\\(\\w+\\)\\s*\\{', yok: 'catch\\s*\\(\\w+\\)\\s*\\{[^}]*return', ad: 's1-donmez', yer: '~catch'},
        {neden: 'gereksiz yedek', kod: '"profil_bozuk"[\\s\\S]*parse\\(', ad: 's1-hep', yer: '~profil_bozuk'}, {neden: 'eski yazı yok', kod: '"profil_bozuk"', ad: 's1-hamdegil', yer: '~profil_bozuk', yazi: 'Ham yazı, yazi kutusunda duruyor.'}, {neden: 'eski yazı yok', kod: 'catch[\\s\\S]*setString\\([^)]*yazi', ad: 's1-sayfa', yer: '~, yazi)', yazi: 'Sayfanın adı: profil_bozuk'}, {neden: 'eski yazı yok', ad: 's1-silindi', yer: '~catch'},
        {neden: 'error kaydı yok', kod: '\\.(warning|info|debug)\\(', ad: 's1-duzey', yer: '~getLogger', yazi: 'Bu bir hata: error'}, {neden: 'error kaydı yok', kod: '\\.error\\(', ad: 's1-izle', yer: '~getLogger'}, {neden: 'error kaydı yok', ad: 's1-gunluk', yer: '~profil_bozuk', iyi: true}, {neden: 'yazdı', ad: 's1-deger', yer: '~catch', yazi: YENI},
      ],
    },
    2: {dogru: ['s2-dogru'], soru: ['s2-olmaz', 's2-dogru', 's2-sifir']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni', eksik: 's3-izle', hicsohbet: 's3-izle'},
      durum: [
        {hata: null, yok: 'profil_onceki', ad: 's3-ayni', yer: '~return cozumle('}, {hata: null, kod: 'parse\\(\\s*s\\.getString', ad: 's3-json', yer: '~JSON.parse(s', yazi: 'cozumle hata vermez, null döndürür.'}, {hata: null, kod: 'setString\\(\\s*"profil_onceki"\\s*,\\s*(cozumle\\(|profil\\s*\\))', ad: 's3-nesne', yer: '~setString("profil_onceki"', yazi: 'Sayfaya yazı konur: eski'},
        {hata: null, yok: 'function profilOku[\\s\\S]*"profil_onceki"[\\s\\S]*function profilYaz', ad: 's3-okumadin', yer: '~return cozumle(', iyi: true}, {hata: null, yok: 'setString\\(\\s*"profil_onceki"', ad: 's3-yazmadin', yer: '~setString("profil"', iyi: true}, {hata: null, yok: 'seviye:\\s*1', ad: 's3-varsayilan', yer: '~return cozumle(', yazi: 'Sona: || ' + YENI, iyi: true},
        {neden: 'Yedek sayfasında artık', ad: 's3-bozukyedek', yer: '~setString("profil_onceki"'}, {hata: null, kod: 'setString\\(\\s*"profil"\\s*,[\\s\\S]*setString\\(\\s*"profil_onceki"', ad: 's3-gec', yer: '~setString("profil_onceki"'}, {hata: null, kod: 'setString\\(\\s*"profil_onceki"\\s*,\\s*JSON\\.stringify\\(\\s*profil', ad: 's3-yeni', yer: '~setString("profil_onceki"'}, {hata: null, kod: 'return cozumle\\([^|]*"profil_onceki"', ad: 's3-ters', yer: '~return cozumle('}, {neden: 'yazdı', ad: 's3-deger', yer: '~return cozumle('},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Yenisi yazıldıktan sonra kopyalarsan, kopyaladığın şey de yenisidir. Kopya hep önden gider.'], i: [['@0:yenisi', 'fare', '6:s.setString']]},
    'dokun-yakin': {c: ['Bu satır yeni kaydı yazıyor. Ondan önce, eskisini saklayan satırın çalışması gerek. O hangisi?'], i: [['@0:eskisini', 'odak', [7]]]},
    'dokun-uzak': {c: ['Orası değil. Deftere yazan iki satır var, onların sırasına bak.'], i: [['@0:iki', 'odak', [6, 7]]]},
    // 1: kenara koy
    's1-dogru': {c: ['Okunamayan yazı artık kenara gidiyor, günlüğe haber düşüyor, oyuncu da oynuyor. Defterde kırk ikiyi göremiyorsan önceki denemen onu silmişti. Dünyayı sıfırla, bir daha çalıştır.'], i: [['@0', 'kutla', 'sohbet'], ['@0:kenara', 'isaret', 'defter']]},
    's1-ayni': {c: ['Kayıt okunamadı, script o satırda durdu. Okuyan satırı bir sigortanın içine al.'], i: [['@0:okuyan', 'isaret', '$yer']]},
    's1-tamir': {c: ['Parantezi kendin takmışsın, zekice! Ama yarın kayıt başka yerinden kopar. Eklediğini sil, okunamayan yazıyı kenara koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-catchsiz': {c: ['Sigorta var, ama hatayı eline alan yok. Altına yakalayan bloğu da yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-cagri': {c: ['Günlüğü eline almadan yazamazsın. Araya günlüğü getiren emri koy, parantezleriyle.'], i: [['@0', 'isaret', '$yer']]},
    's1-gec': {c: ['Fonksiyon varsayılanı verip hemen çıkıyor, altındaki satırlara sıra gelmiyor. Onları yukarı al.'], i: [['@0:onları', 'isaret', '$yer']]},
    's1-donmez': {c: ['Yakalayan blok bir kayıt vermiyor, altını eklenecek kimse yok. Blok, birinci seviyelik kaydı döndürsün.'], i: [['@0:blok#2', 'isaret', '$yer']]},
    's1-hep': {c: ['Şimdi sağlam kayıtta da kenara kopya gidiyor. Kopyalayan satırı yakalayan bloğun içine taşı.'], i: [['@0:kopyalayan', 'isaret', '$yer']]},
    's1-hamdegil': {c: ['Kenara başka bir şey koymuşsun. Defterden okuduğun ham yazıyı, olduğu gibi kopyala.'], i: [['@0', 'isaret', '$yer'], ['@0:defterden', 'fare', '4:yazi']]},
    's1-sayfa': {c: ['Yazı kenarda, ama sayfanın adı başka. Görevdeki adı harfi harfine yaz.'], i: [['@0:sayfanın', 'isaret', '$yer'], ['@0:görevdeki', 'fare', 'gorev']]},
    's1-silindi': {c: ['Oyuncu oynuyor, ama deftere bak. Kırk ikinci seviye gitti, birinci seviye geldi. Döndürmeden önce ham yazıyı kopyala.'], i: [['@0:deftere', 'isaret', 'defter'], ['@0:döndürmeden', 'isaret', '$yer']]},
    's1-duzey': {c: ['Günlükte, ama başka düzeyde. Bir oyuncunun kaydı bozuldu, bunu hata olarak yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-gunluk': {c: ['Yazı güvende! Ama bunu senden başka bilen yok. Altına, günlüğe hata yazan bir satır koy.'], i: [['@0:altına', 'isaret', '$yer']]},
    's1-deger': {c: ['Yazı güvende, varsayılan kayıt ise başka. Birinci seviye, sıfır altın olsun.'], i: [['@0:varsayılan', 'isaret', '$yer'], ['@0:birinci', 'fare', '6:return']]},
    's1-izle': {c: ['Okunamayan kayıtta üç iş var, her biri bir kez. Kopyala, günlüğe yaz, varsayılanı ver.'], i: [['@0:üç', 'isaret', '$yer'], ['@0:kopyala', 'fare', 'gorev']]},
    's1-ipucu': {c: ['Yalnız okuyan satır sigortaya girecek. Geri kalan işler yakalayan blokta.'], i: [['@0:okuyan', 'fare', '8:return']]},
    's1-ipucu2': {c: ['Yakalayan blokta sıra şöyle. Ham yazıyı kopyala, günlüğe hata yaz, en sonda varsayılan kaydı döndür.'], i: [['@0:ham', 'fare', '4:yazi'], ['@0:varsayılan', 'fare', '6:return']]},
    's1-goster': {gosteri: true, kod: B1, ortam: O1, duzen: 'esit', c: [
      ['Okuyan satırı sigortaya alıyorum.', null, 0.2], ['Yakalayan blokta ilk iş, ham yazıyı kopyalamak.', null, 0.2], ['Sonra günlüğe hata.', null, 0.2], ['En sonda varsayılan kayıt.', null, 0.2], ['Çalıştırıyorum. Oyun sürüyor, eski yazı kenarda!', null, 0.2],
    ], i: [['@0:satırı', 'ekle', 7, '    try\n    {'], ['@0:satırı', 'arasina', 10, 'return', '    '], ['@1:yakalayan', 'ekle', 10, '    }\n    catch (e)\n    {\n        ' + KENAR], ['@2:günlüğe', 'ekle', 14, '        ' + KAYIT], ['@3:varsayılan', 'ekle', 15, '\n        ' + DON + '\n    }'], ['@4:çalıştırıyorum', 'tikla', 'calistir'], ['@4:oyun', 'fare', 'sohbet'], ['@4:eski', 'kutla', 'defter']]},
    // 2: okunuyor ama kayıt değil
    's2-olmaz': {c: ['Okuma yalnız yazım kurallarına bakar. Beş, kusursuz bir yazımdır. Ama içinde altın var mı?']},
    's2-dogru': {c: [NAL('Evet. Biri kırmızı hatayla durur, öteki sessizce saçmalar. İkincisi daha sinsi, çünkü o saçma sayı deftere yazılır.')]},
    's2-sifir': {c: ['Keşke öyle olsa! Olmayan alan sıfır değildir, tanımsızdır. Tanımsıza on eklersen ne çıkar?']},
    // 3: son sağlam kopya
    's3-dogru': {c: ['Kayıt bozulunca artık yedeğe dönüyor. Üstelik her yazışta bir önceki sağlam kopya saklanıyor. Dağcı artık yere düşmez!'], i: [['@0', 'kutla', 'sohbet'], ['@0:sağlam', 'isaret', 'defter']]},
    's3-ayni': {c: ['Asıl kayıt bozuk, okuma eli boş döndü. O zaman ikinci sayfaya, önceki kopyaya bak.'], i: [['@0:ikinci', 'isaret', 'defter'], ['@0:önceki', 'isaret', '$yer']]},
    's3-json': {c: ['Bu okuma, boş ya da bozuk sayfada hata fırlatır. Yerine hazır duran çözümle fonksiyonunu kullan.'], i: [['@0', 'isaret', '$yer'], ['@0:çözümle', 'fare', '1:cozumle']]},
    's3-nesne': {c: ['Sayfaya nesneyi koyunca içine anlamsız bir yazı düşer. Defterden aldığın eski yazıyı olduğu gibi kopyala.'], i: [['@0:eski', 'isaret', '$yer']]},
    's3-okumadin': {c: ['Yedeği yazıyorsun, güzel. Ama okurken ona hiç bakmıyorsun. Asıl kayıt olmazsa sıra önceki sayfada.'], i: [['@0:okurken', 'isaret', '$yer']]},
    's3-yazmadin': {c: ['Yedeğe dönüyor, harika! Ama o yedeği kim yazacak? Yeni kaydı yazmadan eskisini önceki sayfaya kopyala.'], i: [['@0', 'fare', 'sohbet'], ['@0:yeni', 'isaret', '$yer']]},
    's3-varsayilan': {c: ['Yeni gelen oyuncunun iki sayfası da boştur, ona ne vereceksin? Sona varsayılan kaydı ekle.'], i: [['@0:sona', 'isaret', '$yer']]},
    's3-bozukyedek': {c: ['Bozuk yazıyı sağlam yedeğin üstüne koydun, iki kanca birden gitti. Kopyalamadan, eski yazı sağlam mı diye sor.'], i: [['@0:kopyalamadan', 'isaret', '$yer']]},
    's3-gec': {c: ['Yeni kaydı yazdıktan sonra kopyalıyorsun. O zaman yedek de yenisi olur. Kopyalayan satırı üste al.'], i: [['@0:kopyalayan', 'isaret', '$yer']]},
    's3-yeni': {c: ['Yedeğe yeni kaydı koymuşsun, iki sayfa aynı oldu. Yazmadan önce defterde duran eski yazıyı kopyala.'], i: [['@0:yedeğe', 'isaret', '$yer']]},
    's3-ters': {c: ['İlk olarak yedeği okuyorsun, oyuncu hep bir adım geride kalır. Asıl kayıt başa gelsin.'], i: [['@0:asıl', 'isaret', '$yer']]},
    's3-deger': {c: ['Sıra doğru mu, bir bak. Asıl kayıt, sonra önceki, en sonda birinci seviye ve sıfır altın.'], i: [['@0', 'isaret', '$yer']]},
    's3-izle': {c: ['Defterdeki iki sayfayı izle. Her çalıştırmada ikinci sayfa, birincinin bir önceki hali olmalı.'], i: [['@0:iki', 'isaret', 'defter'], ['@0:ikinci', 'isaret', '$yer']]},
    's3-ipucu': {c: ['Okuma tek satır olabilir. Üç cevabı, araya ya da işareti koyarak yan yana diz.'], i: [['@0:okuma', 'fare', '19:return']]},
    's3-ipucu2': {c: ['Yazarken üç iş var. Eski yazıyı al, sağlamsa önceki sayfaya kopyala, sonra yenisini yaz.'], i: [['@0:yazarken', 'fare', '22:profilYaz'], ['@0:yenisini', 'fare', '24:setString']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, duzen: 'esit', c: [
      ['Asıl kayıt yoksa önceki, o da yoksa varsayılan.', null, 0.3], ['Yazmaya geçiyorum. Defterdeki eski yazıyı alıyorum.', null, 0.3], ['Sağlamsa önceki sayfaya kopyalıyorum, sonra yenisini yazıyorum.', null, 0.3], ['Çalıştırıyorum. Kırk birinci seviyeye döndü! Yedek de yerinde.', null, 0.2],
    ], i: [
      ['@0:asıl', 'arasina', 19, ';', ` || ${ONCEKI} || ${YENI}`], ['@1:defterdeki', 'ekle', 23, ic(ESKI).join('\n')], ['@2:sağlamsa', 'ekle', 26, '    ' + KOPYA + '\n'], ['@2:yenisini', 'degistir', 29, 'p.getStates()', 's'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:kırk', 'fare', 'sohbet'], ['@3:yedek', 'kutla', 'defter'],
    ]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-tamir', DEG(C1, 'parse(yazi)', 'parse(yazi + "}")')], ['s1-catchsiz', K1(...BLOK('try', COZ))], ['s1-cagri', TUT(KENAR, 'mappet.error("Bozuk");', DON)], ['s1-gec', TUT(DON, KENAR, KAYIT)], ['s1-donmez', TUT(KENAR, KAYIT)], ['s1-hep', K1(KENAR, '', ...BLOK('try', COZ), ...BLOK('catch (e)', KAYIT, DON))], ['s1-hamdegil', TUT('s.setString("profil_bozuk", e.message);', KAYIT, DON)],
      ['s1-sayfa', TUT('s.setString("profil_yedek", yazi);', KAYIT, DON)], ['s1-silindi', TUT(DON)], ['s1-duzey', TUT(KENAR, KAYIT.replace('.error(', '.info('), DON)], ['s1-gunluk', TUT(KENAR, DON)], ['s1-deger', TUT(KENAR, KAYIT, 'return { seviye: 42, altin: 900 };')], ['s1-izle', TUT(KENAR, KAYIT, KAYIT, DON)], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [['s2-olmaz', 0], ['s2-sifir', 2], ['s2-dogru', 1]],
    3: [
      ['s3-ayni', B3], ['s3-json', K3([`return ${ASIL} || JSON.parse(s.getString("profil_onceki"));`], HAZIRYAZ)], ['s3-nesne', K3(OKU3, [...ESKI, 's.setString("profil_onceki", cozumle(eski));', YAZ])], ['s3-okumadin', K3([`return ${ASIL} || ${YENI};`], [...ESKI, KOPYA, YAZ])], ['s3-yazmadin', K3(OKU3, HAZIRYAZ)], ['s3-varsayilan', K3([`return ${ASIL} || ${ONCEKI};`], [...ESKI, KOPYA, YAZ])],
      ['s3-bozukyedek', K3(OKU3, [...ESKI, 's.setString("profil_onceki", eski);', YAZ])], ['s3-gec', K3(OKU3, ['var s = p.getStates();', '', YAZ, 's.setString("profil_onceki", s.getString("profil"));'])], ['s3-yeni', K3(OKU3, ['var s = p.getStates();', '', 's.setString("profil_onceki", JSON.stringify(profil));', YAZ])], ['s3-ters', K3([`return ${ONCEKI} || ${ASIL} || ${YENI};`], [...ESKI, KOPYA, YAZ])], ['s3-deger', K3([OKU3[0].replace('seviye: 1, altin: 0', 'seviye: 1, altin: 50')], [...ESKI, KOPYA, YAZ])],
      ['s3-izle', K3(OKU3, [...ESKI, 'if (cozumle(eski) && !s.has("profil_onceki")) s.setString("profil_onceki", eski);', '', YAZ])], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
